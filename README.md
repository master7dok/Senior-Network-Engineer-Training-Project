# Senior Network Engineer Hub (2026–2027) — Technical & Operational Documentation

An offline-first, zero-build, multi-vendor interactive learning portal, 12-week study planner, and interview drill application for **Senior & Principal Network Engineers**.

Open `index.html` directly or use a static HTTP server. All **1,048 topics across all 12 domains** (including **Batch 5A Cisco Enterprise Campus, Catalyst 9200–9600 HW/ASICs, StackWise/SVL/DAD, L2/Optics/PoE/OT, IOS-XE Lifecycle & C9500 Capstone**, **Batch 5B Cisco Advanced Enterprise Routing Masterclass (Forwarding/CEF, OSPF, BGP, EIGRP, IS-IS, Redistribution, MPLS/SR, Multicast, QoS, IPv6, Routing HA)**, **Batch 5C.1 Enterprise Identity, Cisco ISE 3.4, 802.1X, IBNS 2.0, PKI, Profiling, TrustSec SXP/SGACL, MACsec & OT/ClearPass Migration**, **Batch 5C.2 Cisco Catalyst Center Expert Engineering Masterclass (HA/DR, 50-Site Hierarchy, Discovery/Inventory, REST APIs, SWIM, Assurance, PnP/Templates, Topology, NetBox/Aruba Integrations & Career Worksheets)**, **Kubernetes, Cilium & Network SRE**, and **Application & Security Services: F5 BIG-IP, Check Point R82, Zscaler/Netskope SSE, Infoblox/BlueCat DDI, Cloudflare/Akamai Edge, Enterprise PKI & E2E Scenarios A–D**) include complete **English (`en`), Ukrainian (`uk`), and Polish (`pl`)** overlays (`gaps: 0`, `0` Cyrillic in `pl`), a trilingual Cross-Vendor Technical Glossary (`#/academy/library/glossary`), automatic Prerequisites & Related-Topic cross-links, an interactive **155-scenario Troubleshooting-First Simulator** (`#/academy/tshoot`), **7 offline Cisco Calculators & STP Drill Hub** (`#/academy/cisco`), **8 offline Routing Simulators & Calculators** (`#/academy/routing`), **2 offline NAC Simulators (`10`-Step Policy Decision Simulator w/ Rule Shadowing + `12`-Scenario 802.1X Packet Flow Sequence Trainer) & `5` Policy Drills** (`#/academy/nac`), **5-tab offline Cisco Catalyst Center Workbench (`api`, `inventory`, `swim`, `topo`, `compliance`)** (`#/academy/catalyst-center`), **24 Architecture Assignments / 9 Migration Projects / 6 Config Reviews / 66 `python-test.cjs` offline Python suites (`71` `labs/` dirs incl. FRRouting Containerlab topologies, `183` downloadable files)** (`#/academy/projects`), and an interactive `14 × 5` Competency Readiness Matrix. CLI commands, configuration blocks, and protocol acronyms remain strictly canonical in English.

---

## Table of Contents

1. [Curriculum Scale & Verified Inventory](#1-curriculum-scale--verified-inventory)
2. [Technology Stack & Architectural Decisions](#2-technology-stack--architectural-decisions)
3. [Project Directory & File Hierarchy](#3-project-directory--file-hierarchy)
4. [Running, Accessing & Stopping the Project](#4-running-accessing--stopping-the-project)
5. [Application Architecture & Runtime Pipeline (`app.js`)](#5-application-architecture--runtime-pipeline-appjs)
6. [Data Contracts & Schemas (For Developers & AI Agents)](#6-data-contracts--schemas-for-developers--ai-agents)
7. [Multilingual Overlay System (`EN / UK / PL`)](#7-multilingual-overlay-system-en--uk--pl)
8. [Routing, Persistence & Keyboard Shortcuts](#8-routing-persistence--keyboard-shortcuts)
9. [Extending the Curriculum & Automated Validation](#9-extending-the-curriculum--automated-validation)

---

## 1. Curriculum Scale & Verified Inventory

See [INVENTORY.md](INVENTORY.md) for before-and-after counts, translation gaps and the reference review. Rebuild it with **node inventory.cjs**.

### Original modules before incident extensions

| Order | `vendor.id` | `shortCode` | Module Name | File | Categories | Subcategories | Topics |
| :---: | --- | --- | --- | --- | ---: | ---: | ---: |
| 1 | `core-engineering` | `CORE` | Core & Cross-Vendor Engineering (L2, OSPF/BGP/EVPN, Wi-Fi 1–8 & CSMA/CA, Optics, ZTNA, Automation, Cloud) | `data/core.js` | 9 | 22 | 27 |
| 2 | `cisco` | `CISCO` | Cisco Systems (IOS-XE 17.15, NX-OS 10.4 vPC/EVPN, CEF/CAM/TCAM, QoS/EIGRP/PBR, Catalyst SD-WAN, ISE 3.4, MDT) | `data/cisco.js` | 5 | 14 | 22 |
| 3 | `aruba` | `ARUBA` | HPE Aruba Networking (AOS-CX VSX/VSF, AOS-8/10 & Wi-Fi 7, Central, AirWave, ClearPass 6.12) | `data/aruba.js` | 4 | 12 | 14 |
| 4 | `palo-alto` | `PAN-OS` | Palo Alto Networks (7-Day PAN-OS Bootcamp, SP3, App-ID/Decryption, NAT, IPsec, HA, Panorama/SCM) | `data/paloalto.js` | 4 | 8 | 15 |
| 5 | `fortinet` | `FORTI` | Fortinet (FortiOS 7.4/7.6, SPU/NP7, SD-WAN/ADVPN, IPsec/ZTNA, FGCP HA, FortiManager) | `data/fortinet.js` | 3 | 5 | 7 |
| 6 | `juniper` | `JUNOS` | Juniper Networks (Junos OS, QFX/EX EVPN-VXLAN, MX BGP/OSPF, SRX HA/VPN, Mist AI/Marvis) | `data/juniper.js` | 5 | 7 | 10 |
| 7 | `arista` | `ARISTA` | Arista Networks (EOS Sysdb, MLAG/VARP, EVPN-VXLAN/BGP Unnumbered, CloudVision, eAPI/AVD) | `data/arista.js` | 5 | 7 | 10 |
| 8 | `extreme` | `EXTREME` | Extreme Networks (Universal HW, Switch Engine/EXOS, Fabric Engine/VOSS SPB, ExtremeCloud IQ) | `data/extreme.js` | 4 | 5 | 6 |

### Current Expanded Registry Totals (Through Batch 5C.2 Cisco Catalyst Center Expert Engineering Masterclass — Local Uncommitted Checkpoint)

- **12 Vendor / Domain Modules** (`8` vendor/core domains + `cloud`, `services`, `automation`, `cloud-native`): **152 categories**, **277 subcategories**, **1,048 deep-dive topics** (`core-engineering`: 70, `cisco`: 328, `aruba`: 54, `palo-alto`: 83, `fortinet`: 113, `juniper`: 65, `arista`: 60, `extreme`: 45, `cloud`: 45, `services`: 108, `automation`: 42, `cloud-native`: 35), **2,152 command, procedure and fixture blocks**, **2,889 topic interview Q&As** (`3,000+` prompts across all banks), **1,048 exercises**, **1,621 troubleshooting playbooks**, and **604 design briefs**.
- **Interactive Troubleshooting, Cisco, Routing, NAC & Catalyst Center Simulators, Projects & Career Modules**: **155** 4-stage branching **Troubleshooting-First Simulator** scenarios in EN/UK/PL (`#/academy/tshoot`), **7** interactive offline Cisco Calculators & STP Drill Hub (`#/academy/cisco` via `cisco-tools.js`), **8** interactive offline Routing Simulators & Calculators (`#/academy/routing` via `routing-tools.js`), **interactive NAC Policy Decision Simulator w/ Rule Reordering & Shadowing + 5 Policy Drills + 12-Scenario 802.1X Packet Flow Sequence Trainer** (`#/academy/nac` via `nac-tools.js`), **5-Tab Interactive Catalyst Center Workbench (`api`, `inventory`, `swim`, `topo`, `compliance`)** (`#/academy/catalyst-center` via `catc-tools.js`), **24** Architecture Assignments, **9** Migration Projects & **6** Flawed Config Reviews with nested UK/PL localization (`#/academy/projects`), **9** role-based interview tracks in EN/UK/PL (`window.ENGINEERING_ROLES`), **6** multi-register Senior English Leadership Phrasebook scenarios (`window.ENGLISH_LEADERSHIP_PHRASEBOOK`), interactive `14 × 5` Competency Readiness Matrix (`#competency-readiness-matrix`), **48** cross-vendor production incident extensions (`window.PHASE_CASES` with deep UK/PL overlays on all `40` `slice(8)` cases), **15** `PAN_ADVANCED_EXERCISES` (`#/academy/pan`), and **71** lab packages under `labs/` (`68` locally executed Python test suites: `66` in `python-test.cjs` + `ospf-mtu` + `phase3`, plus `labs/frr-proxmox-routing-labs/` Containerlab FRR 10.2 topologies explicitly marked `Requires Linux VM`).
- **12-Week Study Roadmap (`data/roadmap.js`)**: **86** mapped study items across 4 phases and 12 weeks (including all 5 Principal Cisco ENCOR topics in Weeks 2–4), with 100% EN/UK/PL parity.
- **Academy Practice Extensions**: **100** role-deck prompts (`ROLE_DECK`), **30** PAN-OS practice days (`PAN_PATH`), **12** weekly assignments (`WEEKS`), **63** five-round timed interview panels (`INTERVIEW_PANELS`), and **40** scored diagnostic quiz questions (`DIAGNOSTICS`).
- **Governance, Audit & Career Docs**: See `AGENTS.md`, `AI_HANDOFF.md`, `HANDOVER.md`, `CISCO_5A_PROGRESS.md`, `CISCO_5B_PROGRESS.md`, `CISCO_5C1_PROGRESS.md`, `CISCO_5C2_PROGRESS.md`, `CONTENT_QUALITY_REPORT.md`, `TECHNICAL_CORRECTIONS.md`, `TECHNICAL_SAMPLE_REVIEW.md`, `SOURCE_VERIFICATION.md`, `JOB_MARKET_ANALYSIS.md`, `CONTENT_GAPS.md`, `SERVICES_EXPANSION_BACKLOG.md`, `CISCO_EXPERT_BACKLOG.md`, `LAB_VALIDATION.md`, `TECHNICAL_REVIEW.md`, `ENCOR_COVERAGE.md`, `CAREER_GAP_ANALYSIS.md`, and `technical-verification.json`.

---

## 2. Technology Stack & Architectural Decisions

| Layer | Technology | Rationale |
| --- | --- | --- |
| **Markup** | Semantic **HTML5** (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<details>`, `<summary>`) | Native accessibility, keyboard navigation, skip link (`#skip-link`), `<meta name="color-scheme" content="dark light">`. |
| **Styling** | Vanilla **CSS3** (`styles.css`) | CSS Custom Properties for Dark (Cyber-NOC default), Light, and System themes (`prefers-color-scheme`), CSS Grid/Flexbox, responsive sidebar & table overflow wrapping. |
| **Application Logic** | Vanilla **ES6+ JavaScript** (`app.js`) | Zero external frameworks, zero npm runtime dependencies, zero build/transpile step. |
| **Module Loading** | Sequential `<script defer>` tags + global registries (`window.LEARNING_HUB`, `window.LEARNING_I18N`) | Eliminates `fetch()` and ES `import` CORS failures when opening `index.html` directly over `file://` in Chrome/Edge on Windows. |
| **State Persistence** | Browser `localStorage` | Persists theme, active language, completed topics, bookmarked topics, interview drill confidence state, sidebar toggle state, and last visited topic. |
| **Routing** | Client-side Hash Routing (`window.location.hash`) | Supports deep-linking and browser Back/Forward navigation over both `file://` and `http://` without server rewrite rules. |

---

## 3. Project Directory & File Hierarchy

```text
f:\Learning_Network_Engineer\
├── index.html                  # Application shell, Cyber-NOC favicons + ordered <script defer> imports
├── favicon.svg                 # Offline vector Cyber-NOC hexagon network favicon (dark/light aware)
├── favicon.ico                 # Offline 32x32 RGBA ICO fallback icon across all SPA routes
├── styles.css                  # Cyber-NOC Dark / Light / System themes, layout & components
├── app.js                      # Controller: state, i18n merge, search indexer, router, views
├── README.md                   # This technical & operational reference
└── data/
    ├── roadmap.js              # 4-phase, 12-week study plan -> window.LEARNING_HUB.roadmap
    ├── core.js                 # Core & Cross-Vendor module  -> window.LEARNING_HUB.vendors[]
    ├── cisco.js                # Cisco Systems module        -> window.LEARNING_HUB.vendors[]
    ├── aruba.js                # HPE Aruba module            -> window.LEARNING_HUB.vendors[]
    ├── paloalto.js             # Palo Alto Networks module   -> window.LEARNING_HUB.vendors[]
    ├── fortinet.js             # Fortinet module             -> window.LEARNING_HUB.vendors[]
    ├── juniper.js              # Juniper Networks module     -> window.LEARNING_HUB.vendors[]
    ├── arista.js               # Arista Networks module      -> window.LEARNING_HUB.vendors[]
    ├── extreme.js              # Extreme Networks module     -> window.LEARNING_HUB.vendors[]
    └── i18n/
        ├── ui.js               # UI chrome strings for 'en', 'uk', 'pl' -> window.LEARNING_I18N.ui
        ├── roadmap-uk.js       # Ukrainian roadmap overlay   -> window.LEARNING_I18N.uk.roadmap
        ├── roadmap-pl.js       # Polish roadmap overlay      -> window.LEARNING_I18N.pl.roadmap
        ├── core-uk.js          # Ukrainian overlay for 'core-engineering'
        ├── core-pl.js          # Polish overlay for 'core-engineering'
        ├── cisco-uk.js         # Ukrainian overlay for 'cisco'
        ├── cisco-pl.js         # Polish overlay for 'cisco'
        ├── aruba-uk.js         # Ukrainian overlay for 'aruba'
        ├── aruba-pl.js         # Polish overlay for 'aruba'
        ├── paloalto-uk.js      # Ukrainian overlay for 'palo-alto'
        ├── paloalto-pl.js      # Polish overlay for 'palo-alto'
        ├── fortinet-uk.js      # Ukrainian overlay for 'fortinet'
        ├── fortinet-pl.js      # Polish overlay for 'fortinet'
        ├── juniper-uk.js       # Ukrainian overlay for 'juniper'
        ├── juniper-pl.js       # Polish overlay for 'juniper'
        ├── arista-uk.js        # Ukrainian overlay for 'arista'
        ├── arista-pl.js        # Polish overlay for 'arista'
        ├── extreme-uk.js       # Ukrainian overlay for 'extreme'
        └── extreme-pl.js       # Polish overlay for 'extreme'
```

### Baseline `<script defer>` Load Order (`index.html`)

Because HTML `<script defer>` preserves document order and executes before `DOMContentLoaded`:
1. All 9 base `data/*.js` files load first (`roadmap.js`, `core.js`, `cisco.js`, `aruba.js`, `paloalto.js`, `fortinet.js`, `juniper.js`, `arista.js`, `extreme.js`).
2. `data/i18n/ui.js` initializes `window.LEARNING_I18N.ui`.
3. All 18 `data/i18n/*-uk.js` and `data/i18n/*-pl.js` files populate `window.LEARNING_I18N.uk` and `window.LEARNING_I18N.pl`.
4. `app.js` loads **last**, normalizes all modules, builds the multilingual search index and Q&A drill pool, binds events, and renders the active hash route.

---

## 4. Running, Accessing & Stopping the Project

This project is a **100% static client-side web application**. It has **no backend server, no database daemon, and no hardcoded IP/port**.

### Mode A: Direct Offline Execution (`file://`) — Recommended Default

No server process is started and no network ports are opened.

- **Start / Open:** Double-click `f:\Learning_Network_Engineer\index.html` or open it directly in Chrome/Edge:
  ```text
  file:///f:/Learning_Network_Engineer/index.html
  ```
- **IP / Port:** None (local filesystem `file://`).
- **Stop:** Simply close the browser tab/window.

---

### Mode B: Local Static HTTP Server (Optional — For Local Testing or LAN Sharing)

If you want to serve the portal over HTTP (e.g., for Playwright/browser testing, consistent origin `localStorage` across machines, or sharing on your local subnet), use any static HTTP server from `f:\Learning_Network_Engineer`:

#### 1. Python 3 (Loopback Only — Most Secure)
- **Start:**
  ```powershell
  cd f:\Learning_Network_Engineer
  python -m http.server 8080 --bind 127.0.0.1
  ```
- **Access URL / IP / Port:** `http://127.0.0.1:8080/` (IPv4 loopback `127.0.0.1`, port `8080`).
- **Stop:** Press `Ctrl + C` in the terminal window.

#### 2. Node.js Static Server (Loopback Only)
- **Start (no extra packages needed):**
  ```powershell
  node -e "const h=require('http'),f=require('fs'),p=require('path'),r='f:/Learning_Network_Engineer',m={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'application/javascript;charset=utf-8'};h.createServer((q,s)=>{const u=(q.url||'/').split('?')[0],fp=p.join(r,u==='/'?'index.html':u);if(!fp.startsWith(p.resolve(r))||!f.existsSync(fp)){s.writeHead(404);return s.end('Not found');}s.writeHead(200,{'Content-Type':m[p.extname(fp)]||'application/octet-stream'});f.createReadStream(fp).pipe(s);}).listen(8080,'127.0.0.1',()=>console.log('Serving on http://127.0.0.1:8080/'))"
  ```
- **Access URL / IP / Port:** `http://127.0.0.1:8080/`
- **Stop:** Press `Ctrl + C` in the terminal window.

#### 3. Expose on LAN (Optional — Accessible from Other Devices on Your Network)
- **Start:**
  ```powershell
  cd f:\Learning_Network_Engineer
  python -m http.server 8080 --bind 0.0.0.0
  ```
- **Access URL:** `http://<YOUR-LAN-IP>:8080/` (find `<YOUR-LAN-IP>` via `ipconfig`).
- **Stop:** Press `Ctrl + C` in the terminal window.

#### Force-Stopping a Background HTTP Server on Windows PowerShell
If a server was started in the background or a terminal was closed while leaving a port occupied:

```powershell
# Find which PID is listening on port 8080
Get-NetTCPConnection -LocalPort 8080 -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess

# Stop the process cleanly by PID
Stop-Process -Id <PID> -Force
```

*(Replace `8080` with whichever port you chose.)*

---

## 5. Application Architecture & Runtime Pipeline (`app.js`)

`app.js` is wrapped in an IIFE (`'use strict'`) and structured into clear functional blocks:

1. **State & Storage (`STORAGE_KEYS`, `state`, `dom`)**:
   - Reads initial preferences (`theme`, `lang`, `completed`, `bookmarks`, `drillStatus`, `lastTopicRoute`, `sidebarOpen`) from `localStorage` with `try/catch` protection.
2. **XSS-Safe Formatting & Sanitization**:
   - `escapeHtml(value)` — Neutralizes `&`, `<`, `>`, `"`, `'`.
   - `sanitizeUrl(url)` — Permits only `http:`, `https:`, and `#` links; neutralizes invalid/dangerous schemes.
3. **Localization Engine**:
   - `t(key, vars)` — Looks up UI strings in `window.LEARNING_I18N.ui[state.lang]`, falling back to `ui.en`.
   - `getLocalizedVendor()`, `getLocalizedCategory()`, `getLocalizedSubcategory()`, `getLocalizedTopic()`, `getLocalizedRoadmap()` — Merge `uk` or `pl` overlays onto English base objects while **never modifying `cliConfigs[].code`**.
   - `setLanguage(newLang)` — Persists `sne_hub_lang`, updates `<html lang>` and `<title>`, rebuilds `state.qaPool`, and re-renders the current view in place.
4. **Indexing & Search (`buildSearchFields`, `renderSearchResultsView`)**:
   - When indexing each topic, `buildSearchFields()` aggregates English + Ukrainian + Polish titles, tags, overviews, concepts, architecture, CLI titles/code, troubleshooting symptoms/causes, and Q&As so search works across all 3 languages regardless of which language is currently selected.
5. **View Renderers**:
   - `renderHomeView()` — Progress hero card + registry-driven domain cards.
   - `renderVendorHierarchyView()` → `renderVendorOverview()` → `renderCategoryView()` → `renderSubcategoryView()` → `renderTopicDeepDive()`.
   - `renderRoadmapView()` — 4-Phase, 12-Week interactive checklist synced with `state.completed`.
   - `renderDrillView()` — Active-recall flashcard deck filtered by vendor, difficulty, and status (`smart`, `all`, `review`).

---

## 6. Data Contracts & Schemas (For Developers & AI Agents)

### 6.1 Vendor Module Schema (`data/*.js`)

Every vendor file initializes and pushes to `window.LEARNING_HUB.vendors`:

```js
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };
window.LEARNING_HUB.vendors.push({
  id: 'vendor-slug',             // Unique kebab-case ID (e.g. 'palo-alto')
  name: 'Vendor Display Name',   // Kept in English across all UI languages
  shortCode: 'CODE',             // Short card badge (e.g. 'PAN-OS', 'CORE')
  icon: '🛡️',
  accentColor: '#fa582d',        // Hex accent for top card bar & pills
  tagline: 'Concise summary...',
  versionFocus: 'OS versions & year focus',
  estimatedHours: 42,            // Integer study hours
  officialDocs: [
    { label: 'Official Docs Title', url: 'https://...' }
  ],
  categories: [
    {
      id: 'category-slug',
      name: 'Category Name',
      icon: '🧱',
      summary: 'Category description...',
      subcategories: [
        {
          id: 'subcategory-slug',
          name: 'Subcategory Name',
          summary: 'Subcategory description...',
          topics: [
            {
              id: 'topic-slug',  // Unique within vendor/category/subcategory
              title: 'Topic Title',
              level: 'Senior',   // 'Senior' | 'Principal'
              studyTime: '90 min',
              tags: ['Tag1', 'Tag2'],
              overview: 'Paragraph supporting `inline code` and **bold**.',
              keyConcepts: [
                { term: 'Concept Name', detail: 'Technical explanation...' }
              ],
              architectureDetails: [
                'Bullet point string...',
                // OR { title: 'Sub-heading', detail: 'Explanation...' }
              ],
              cliConfigs: [
                {
                  title: 'Config or Verification Title',
                  platform: 'PAN-OS 11.2 CLI',
                  code: 'show session all\ntest security-policy-match ...'
                }
              ],
              comparisonTable: { // Optional
                title: 'Comparison Table Title',
                headers: ['Column A', 'Column B', 'Column C'],
                rows: [['Row 1 A', 'Row 1 B', 'Row 1 C']]
              },
              troubleshooting: [
                {
                  symptom: 'Observed failure mode...',
                  causes: ['Root cause 1', 'Root cause 2'],
                  resolution: ['Step 1', 'Step 2']
                }
              ],
              interviewQA: [
                {
                  q: 'Interview question?',
                  a: 'Model senior engineer answer...',
                  difficulty: 'Senior' // 'Senior' | 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab Title',
                objectives: ['Objective 1'],
                steps: ['Step 1', 'Step 2']
              },
              references: [
                { label: 'Official Guide', url: 'https://...' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
```

### 6.2 Study Roadmap Schema (`data/roadmap.js`)

```js
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };
window.LEARNING_HUB.roadmap = {
  title: '12-Week Senior Network Engineer Mastery Roadmap',
  subtitle: '...',
  totalWeeks: 12,
  weeklyHoursTarget: 16,
  phases: [
    {
      id: 'phase-1',
      name: 'Phase 1: Core Infrastructure...',
      weeksRange: 'Weeks 1–3',
      goal: '...',
      weeks: [
        {
          week: 1,
          title: 'Week Title',
          focus: 'Weekly focus summary',
          hours: 16,
          outcomes: ['Outcome 1', 'Outcome 2'],
          items: [
            {
              vendorId: 'core-engineering',
              categoryId: 'switching-l2',
              subcategoryId: 'stp-loop-protection',
              topicId: 'stp-rstp-mstp-deep-dive',
              label: 'Display label in roadmap checklist',
              estHours: 4
            }
          ]
        }
      ]
    }
  ]
};
```

---

## 7. Multilingual Overlay System (`EN / UK / PL`)

### Overlay Rules
- **Base Truth (`en`)**: Stored directly in `data/*.js`.
- **Localized Overlays (`uk`, `pl`)**: Stored in `data/i18n/<module>-uk.js` and `data/i18n/<module>-pl.js`.
- **CLI & Terminology Preservation Rule**:
  - `cliConfigs[].code` is **never** stored or overridden in i18n overlays; only `cliTitles` (an ordered array matching `cliConfigs`) is translated.
  - Vendor names, CLI commands (`show`, `configure`, `diagnose`, `test`), protocol names, and industry acronyms (`OSPF`, `BGP`, `VLAN`, `MLAG`, `VSX`, `vPC`, `CSMA/CA`, `CSMA/CD`, `MU-MIMO`, `OFDMA`, `MLO`, `CCA`, `NAV`, `EDCA`, `RTS/CTS`, `App-ID`, `U-Turn NAT`, `ClearPass`, `EVPN-VXLAN`, `DWDM`, `CWDM`, `gNMI`, `RESTCONF`) remain in English inside Ukrainian and Polish prose.

### Overlay Structure (`data/i18n/<vendor>-<lang>.js`)

```js
window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };
window.LEARNING_I18N.uk.vendors['vendor-id'] = {
  tagline: '...',
  versionFocus: '...',
  categories: {
    '<categoryId>': { name: '...', summary: '...' }
  },
  subcategories: {
    '<subcategoryId>': { name: '...', summary: '...' }
  },
  topics: {
    '<topicId>': {
      title: '...',
      overview: '...',
      keyConcepts: [{ term: '...', detail: '...' }],
      architectureDetails: ['...'], // Must match source string or { title, detail } shape
      cliTitles: ['...'],           // Ordered titles only; cliConfigs[].code is untouched
      comparisonTable: { title: '...', headers: [...], rows: [[...]] },
      troubleshooting: [{ symptom: '...', causes: [...], resolution: [...] }],
      interviewQA: [{ q: '...', a: '...' }],
      labExercise: { title: '...', objectives: [...], steps: [...] }
    }
  }
};
```

---

## 8. Routing, Persistence & Keyboard Shortcuts

### Hash Routes
| Hash | View |
| --- | --- |
| `#/home` (or empty) | Home dashboard with progress summary and registered domain cards |
| `#/roadmap` | Interactive 12-week, 4-phase study tracker |
| `#/drill` | Interview Drill flashcard deck |
| `#/vendor/<vendorId>` | Vendor overview + Category tiles + Left navigation tree |
| `#/vendor/<vendorId>/<categoryId>` | Category view + Subcategory tiles |
| `#/vendor/<vendorId>/<categoryId>/<subcategoryId>` | Subcategory view + Topic tiles |
| `#/vendor/<vendorId>/<categoryId>/<subcategoryId>/<topicId>` | Full Topic Deep-Dive view |

### `localStorage` Keys
| Key | Type | Purpose |
| --- | --- | --- |
| `sne_hub_theme` | `'dark' \| 'light' \| 'system'` | Active UI theme |
| `sne_hub_lang` | `'en' \| 'uk' \| 'pl'` | Active UI & content language |
| `sne_hub_completed` | JSON array of `topicKey` (`vendorId::topicId`) | Completed topic tracking (synced with Roadmap checkboxes) |
| `sne_hub_bookmarks` | JSON array of `topicKey` | Starred/bookmarked topics |
| `sne_hub_drill` | JSON object (`{ [qaKey]: 'gotIt' \| 'reviewAgain' }`) | Interview Drill recall tracking |
| `sne_hub_last_topic` | Hash route string | Resume button target on Home view |
| `sne_hub_sidebar_open` | `'true' \| 'false'` | Left navigation sidebar collapse state |

### Keyboard Shortcuts
- `/` (outside inputs) — Focus global search input
- `Esc` (inside search input) — Clear active search query

---

## 9. Extending the Curriculum & Automated Validation

### Adding a New Topic
1. Add the topic object to the target `data/<vendor>.js` file under `categories[].subcategories[].topics[]`.
2. Add corresponding localized entries under `topics['<topic-id>']` in `data/i18n/<vendor>-uk.js` and `data/i18n/<vendor>-pl.js`.
3. Optionally reference `{ vendorId, categoryId, subcategoryId, topicId, label, estHours }` in `data/roadmap.js` (plus `itemLabels` in `data/i18n/roadmap-uk.js` and `roadmap-pl.js`).
4. If adding a brand-new vendor or i18n file, include its `<script defer src="...">` tag in `index.html` before `app.js` and add its ID to `VENDOR_ORDER` in `app.js`.

### Validation

Run **node validate.cjs**, **node browser-test.cjs** and **node python-test.cjs**. Set PYTHON to your Python 3.11+ executable if python3 is unavailable. The Python suite executes the local offline examples, so review new snippets before running. The Chrome suite uses temporary profiles, local file and loopback HTTP.

The current load order is defined in index.html. Load data/cases.js before all data/expand-*.js files. Keep the first case ID in each category stable because it forms the category URL. Append questions to preserve saved drill indices. Register new references in reference-review.json only after review.

### Historical base-module check

The following older check covers only the original modules. It excludes the separate incident extensions.

```powershell
node -e "
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = 'f:/Learning_Network_Engineer';
const scripts = [
  'data/roadmap.js', 'data/core.js', 'data/cisco.js', 'data/aruba.js',
  'data/paloalto.js', 'data/fortinet.js', 'data/juniper.js', 'data/arista.js', 'data/extreme.js',
  'data/i18n/ui.js', 'data/i18n/roadmap-uk.js', 'data/i18n/roadmap-pl.js',
  'data/i18n/core-uk.js', 'data/i18n/core-pl.js', 'data/i18n/cisco-uk.js', 'data/i18n/cisco-pl.js',
  'data/i18n/aruba-uk.js', 'data/i18n/aruba-pl.js', 'data/i18n/paloalto-uk.js', 'data/i18n/paloalto-pl.js',
  'data/i18n/fortinet-uk.js', 'data/i18n/fortinet-pl.js', 'data/i18n/juniper-uk.js', 'data/i18n/juniper-pl.js',
  'data/i18n/arista-uk.js', 'data/i18n/arista-pl.js', 'data/i18n/extreme-uk.js', 'data/i18n/extreme-pl.js'
];
const ctx = {
  window: {
    LEARNING_HUB: { vendors: [], roadmap: null },
    LEARNING_I18N: { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } }
  },
  console
};
ctx.window.window = ctx.window;
new vm.Script(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), { filename: 'app.js' });
for (const f of scripts) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  new vm.Script(code, { filename: f });
  vm.runInNewContext(code, ctx, { filename: f });
}
const keys = new Set(); let err = 0;
for (const v of ctx.window.LEARNING_HUB.vendors) {
  for (const c of v.categories) for (const s of c.subcategories) for (const t of s.topics) {
    keys.add(v.id + '/' + c.id + '/' + s.id + '/' + t.id);
    for (const l of ['uk', 'pl']) {
      if (!ctx.window.LEARNING_I18N[l]?.vendors?.[v.id]?.topics?.[t.id]) {
        console.error('MISSING I18N:', l, v.id, t.id); err++;
      }
    }
  }
}
for (const p of ctx.window.LEARNING_HUB.roadmap.phases) for (const w of p.weeks) for (const i of w.items) {
  const k = i.vendorId + '/' + i.categoryId + '/' + i.subcategoryId + '/' + i.topicId;
  if (!keys.has(k)) { console.error('BROKEN ROADMAP:', k); err++; }
}
console.log('Validated topics:', keys.size, 'Errors:', err);
if (err) process.exit(1);
"
```

## Academy extension (2026-12-15)

Open index.html and select Academy. The linked inventory describes the vendor registry. Academy exercises are separate and do not inflate topic counts.

- #/academy/cases filters the integrated incident labs by domain, keyword, whiteboard prompt and completion. Choose Principal in Interview Drill for architecture rehearsal. The English override uses sne_drill_english. Academy progress and notes use sne_academy_v1.
- #/academy/role opens 100 English predictions across 14 days. For a one-week sprint pair days 1 and 8 through 7 and 14. A mock samples up to five matching cards without replacement. Each answer gets 90 seconds before automatic reveal. Ratings are manual. Scores 0 through 3 schedule review after 0, 1, 3 or 7 days. Weak scores below 2 stay immediately available.
- #/academy/pan extends the existing bootcamp with a 30-day practice sequence.
- #/academy/weeks provides 12 lab assignments including two capstones. The hours are planning budgets, not measured durations.
- #/academy/career shows evidence prompts, readiness and JSON transfer. Notes and history are plain local data. Keep exports private. Import into the same curriculum version. Local conflicts win. Browser storage varies by origin and file path. Export before moving.
- English practice content is shared across languages. Only the Academy navigation and topic note labels currently have Polish and Ukrainian variants.

Run node validate.cjs from the repository root for schema and inventory checks. Run node browser-test.cjs with Chrome installed (set CHROME to override its Windows path). The smoke test copies page assets into temporary storage and uses isolated browser profiles. Neither tool is required for studying. Keep role, day and week order stable because v1 practice records use positional indices.

## Practice library and exercise files

- Open Academy → Incident & design labs to filter by domain, completion or whiteboard exercise. Each weekly assignment includes related lessons, an assessment and a mock. The 30-day PAN practice track has two related lessons per day.
- Academy → Mock interviews has **57** timed panels (`31` baseline + `8` Batch 4 + `6` Batch 5A + `6` Batch 5B + `6` Batch 5C.1 Cisco Identity/NAC panels). Each starts with a three-minute briefing and includes four two-minute incident rounds. Use the visible self-assessment criteria. Academy → Diagnostic quiz scores a random ten or all forty questions against explicit keys. History is local to the browser.
- Search includes the Academy role deck, panels and study sequences. The home page retains six recent routes in sne_recent_routes. The English drill preference is independent of the UI language.
- Download examples directly from the lesson. [Linux isolated links](labs/linux/README.md) and [FRRouting dual-AS lab](labs/frr/README.md) have separate setup instructions. Device actions, shell fragments and cloud CLI examples require an authorized disposable environment. Expected output is illustrative unless a test is explicitly recorded.
- New curriculum categories and all `988 / 988` topic lessons are localized in English, Polish (`pl`), and Ukrainian (`uk`), with CLI blocks preserved in English (`0` Cyrillic in `pl`). See [the review inventory](INVENTORY.md) and [technical sample review](TECHNICAL_SAMPLE_REVIEW.md) for verified counts (`gaps: 0`).
- Reproducible English Knowledge Base exporter, interactive hub tests, and quality auditor in repository root:
  ```powershell
  node export-md.cjs                # Writes ./Senior_Network_Engineer_Knowledge_Base_EN.md (gitignored)
  node export-md.cjs --desktop        # Writes directly to Desktop for single-file offline study
  node content-quality-audit.cjs      # Audits 988 topics + Desktop MD parity -> CONTENT_QUALITY_REPORT.md/.json
  node content-quality-audit.test.cjs   # Executes 20 synthetic defect-detection & clean regression checks
  node cisco-tools.test.cjs           # Executes 15 boundary & negative tests covering Cisco calculators & STP grader
  node routing-tools.test.cjs         # Executes 38 tests covering BGP/OSPF/LPM/BFD/QoS/Redistribution simulators
  node nac-tools.test.cjs             # Executes 10 tests covering NAC Policy Simulator (shadowing) & 802.1X Flow Trainer
  ```
- Open `#/academy/library/glossary` for the 30-term Cross-Vendor Technical Glossary (EN/UK/PL), open `#/academy/tshoot` for the 4-stage interactive **Troubleshooting-First Simulator** (`125` EN/UK/PL branching scenarios), open `#/academy/cisco` for the **Cisco Expert Hub** (`7` offline calculators + interactive STP drill), open `#/academy/routing` for **8 Routing Simulators & Calculators**, open `#/academy/nac` for the **NAC Policy Decision Simulator & 802.1X Packet Flow Sequence Trainer**, open `#/academy/projects` for `19` Architecture Assignments, `9` Migration Projects, `6` Flawed Config Reviews & `51` `python-test.cjs` Python automation suites (`56` `labs/` directories total; nested UK/PL translations included), open `#/academy/pan` for Days `1–30` plus Extended Missions `31–45`, open `#/academy/career` for `9` EN/UK/PL role tracks + the **English Technical & Architecture Leadership Phrasebook** (`6` scenarios × 3 registers) + the `14 × 5` Competency Matrix, and use `#sec-related` on any topic page for prerequisite and cross-vendor navigation.
- Curriculum completion status: Batch 5A (`985d7e0`) completed Campus HW/ASIC/SVL/L2/PoE/Lifecycle (`cisco: 87 → 127`), Batch 5B (`9a7cbb4`) completed Enterprise Routing (`127 → 192`), and **Batch 5C.1** completes Enterprise Identity/ISE 3.4/802.1X/IBNS 2.0/PKI/Profiling/TrustSec/MACsec/ClearPass (`cisco: 192 → 268`, tracked in [CISCO_5C1_PROGRESS.md](CISCO_5C1_PROGRESS.md)), with **Batch 5C.2** remaining for Catalyst Center/SD-Access/SD-WAN UX 2.0/C9800/NX-OS/ACI ([CISCO_EXPERT_BACKLOG.md](CISCO_EXPERT_BACKLOG.md)) and Batch 6+ remaining for `services` ([SERVICES_EXPANSION_BACKLOG.md](SERVICES_EXPANSION_BACKLOG.md)).

- Open [Evidence reviews](index.html#/academy/evidence) to score six decisions, save handoff notes and revisit the linked incidents. Each of the five Cisco ENCOR lessons in weeks 2–4 includes a simulated trace. Explain your decision before expanding the answer.
- All **988** topic overlays across **12** domains are active in English (`en`), Polish (`pl`), and Ukrainian (`uk`) (`gaps: 0`, `cyrillicPl: 0`). Canonical CLI commands retain their original English syntax. Downloadable Python stdlib-only automation suites verified with `python3.15` span **56** directories under `labs/` (including [labs/nac-psn-capacity-planner/](labs/nac-psn-capacity-planner/README.md), [labs/nac-cert-eku-validator/](labs/nac-cert-eku-validator/README.md), [labs/nac-policy-consistency-checker/](labs/nac-policy-consistency-checker/README.md), [labs/nac-migration-readiness/](labs/nac-migration-readiness/README.md), [labs/rt-bgp-bestpath-auditor/](labs/rt-bgp-bestpath-auditor/README.md), [labs/cisco-svl-redundancy-validator/](labs/cisco-svl-redundancy-validator/README.md), [labs/f5-as3-policy-auditor/](labs/f5-as3-policy-auditor/README.md), [labs/pki-chain-crl-ocsp-auditor/](labs/pki-chain-crl-ocsp-auditor/README.md), and all `51` `python-test.cjs` suites documented in [LAB_VALIDATION.md](LAB_VALIDATION.md)).
