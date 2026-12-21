/**
 * Wave 11 Part 2 (Batch 5D.3) — Cisco ACI Architecture, Migration & Interview Panels
 * Architecture Assignments (#73–#84), Migration Projects (#33–#40), & Interview Panels (#123–#137)
 * Includes full EN base records plus Ukrainian (uk) and Polish (pl) localization overlays.
 * Strictly synthetic RFC 1918 / RFC 5737 EuroForge lab documentation data; all outputs marked Simulated evidence (Device tested: 0).
 * 100% offline-safe (<script defer>, zero fetch/imports). CLI commands, config stanzas & technical acronyms stay in English.
 */
(() => {
  'use strict';

  const archList = (window.ARCHITECTURE_ASSIGNMENTS ??= []);
  const migList = (window.MIGRATION_PROJECTS ??= []);
  const panelList = (window.INTERVIEW_PANELS ??= []);

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };

  for (const lang of ['uk', 'pl']) {
    root[lang].academyProjects ??= {};
    root[lang].academyProjects.architectureAssignments ??= {};
    root[lang].academyProjects.migrationProjects ??= {};
    root[lang].interviewPanels ??= {};
  }

  const regArch = (en, uk, pl) => {
    archList.push(en);
    root.uk.academyProjects.architectureAssignments[en.id] = uk;
    root.pl.academyProjects.architectureAssignments[en.id] = pl;
  };

  const regMig = (en, uk, pl) => {
    migList.push(en);
    root.uk.academyProjects.migrationProjects[en.id] = uk;
    root.pl.academyProjects.migrationProjects[en.id] = pl;
  };

  const regPanel = (en, uk, pl) => {
    panelList.push(en);
    root.uk.interviewPanels[en.id] = uk;
    root.pl.interviewPanels[en.id] = pl;
  };

  // =========================================================================
  // ARCHITECTURE ASSIGNMENTS #73–#84 (Cisco ACI)
  // =========================================================================

  // #73: Small Enterprise Single-Pod ACI Fabric
  regArch(
    {
      id: 'arch-aci-small-fabric',
      title: 'Capstone 73: Small Enterprise Single-Pod Cisco ACI Fabric (`DC-ALPHA` Greenfield)',
      roleFocus: 'Network Architect · ACI Pod 1 Sizing, TEP/Infra VLAN Hygiene, APIC Quorum & Outage Resilience',
      businessDrivers:
        'Replace an aging collapsed-core Catalyst 4500X/3850 server pair in EuroForge `DC-ALPHA` (120 dual-homed physical/virtual workloads, 2 WAN uplinks) with a deterministic Single-Pod Cisco ACI fabric (`Pod 1`) capable of zero-STP East-West scaling, centralized policy auditability, and survivable data-plane forwarding during APIC maintenance.',
      requirements: [
        'Existing Architecture & Option Evaluation: Contrast (a) traditional STP/vPC 2-tier Catalyst core, (b) standalone NX-OS EVPN-VXLAN with CLI/Ansible, and (c) Single-Pod Cisco ACI (`3× APIC`, `2× Spine`, `4× Leaf`, `2× Border Leaf`). Justify ACI for policy-driven tenancy, unified `MIT` state, and integrated VMM/L3Out lifecycle.',
        'Object Model, TEP & Infra Addressing: Define immutable fabric bootstrap parameters—`Pod 1`, `TEP` pool `10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, and OOB management `10.250.0.11–.13/24` (`GW 10.250.0.1`)—while isolating `Infra VLAN 3967` strictly from server/hypervisor trunk pools.',
        'Security, Capacity & Failure Domains: Model 3-node APIC quorum (odd-number rule; survives 1 APIC loss with intact quorum, 2 APIC losses -> read-only UI while `Leaf`/`Spine` data plane continues forwarding), dual 100G leaf-to-spine uplinks (`400G` bisection per leaf pair), and `Pod 1` LLDP fabric discovery order.',
        'Phased Rollout, Prechecks, Abort Criteria & Rollback: Sequence Phase 1 (APIC cluster & LLDP spine/leaf registration), Phase 2 (OOB/NTP/DNS/AAA/CA trust), Pilot (`BD-DEV-201` synthetic ping), explicit abort thresholds, `configSnapshot` rollback scope, and business sign-off.'
      ],
      constraints: [
        'Immutable Bootstrap Parameters: `TEP` subnet (`10.0.0.0/16`) and `Infra VLAN` (`3967`) cannot be changed post-setup without wiping the entire fabric (`setup-clean-config.sh`).',
        'Zero-Collision VLAN Governance: `Infra VLAN 3967` must NEVER overlap `VP-PHYS-STATIC` (`101–120`), `VP-VMM-DYN` (`1100–1199`), or `VP-L3OUT-STATIC` (`3901–3910`).',
        'Evidence Honesty: All throughput, convergence, and APIC cluster outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Greenfield Single-Pod ACI HLD + Traditional vs NX-OS EVPN vs ACI Comparison Matrix.',
        'Fabric Bootstrap Sheet (`Pod ID`, `TEP`, `Infra VLAN`, `GIPo`, Node IDs `101–116`, OOB IPs) & Cabling Topology.',
        '4-Phase Commissioning Plan, Precheck/Abort Gate Table, Rollback Boundary & Executive Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'Bootstrap Immutability, TEP Sizing & Infra VLAN Isolation', weight: 25, expectation: 'Sizes `10.0.0.0/16` TEP cleanly, avoids VLAN 3967/1002-1005 collisions, and separates OOB from In-Band.' },
        { criterion: 'Clos Underlay, LLDP Discovery & APIC Quorum/Resilience', weight: 25, expectation: 'Explains Spine-First/Leaf-Next LLDP registration, IS-IS/COOP roles, and headless data-plane survival during APIC loss.' },
        { criterion: 'Capacity Math, Failure Domains & Dependency Hygiene', weight: 25, expectation: 'Validates 100G leaf-spine oversubscription, separates APIC vs Leaf/Spine blast radii, and orders NTP/DNS/AAA.' },
        { criterion: 'Pilot Gates, Abort Criteria, Rollback & Defense Qs', weight: 25, expectation: 'Supplies measurable prechecks, clear wipe-vs-snapshot rollback boundaries, and accurate defense answers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `APIC-ALPHA-01/02/03` (`10.250.0.11–.13/24`) dual-attached across `ALPHA-LEAF-101/102` (`Node 111/112`) and `103` (`Node 113`), connected via `ALPHA-SPINE-101/102` (`N9K-C9508`/`9332C`) to `ALPHA-LEAF-101..104` (`Node 111..114`) and `ALPHA-BL-105/106` (`Node 115/116`). Choose `10.0.0.0/16` TEP and `Infra VLAN 3967` (avoiding common dot1q ranges), enforce `NTP` + `TACACS+` + `CA` leaf-APIC trust before tenant provisioning, and keep `APIC` controllers out of the data path so existing IS-IS/COOP/iVXLAN forwarding survives even dual-APIC loss (though policy pushes freeze in read-only minority state).',
        addressingMatrix: [
          'Fabric Bootstrap: `Fabric Name: EuroForge-ACI`, `Pod 1`, `TEP Pool: 10.0.0.0/16`, `Infra VLAN: 3967`, `GIPo: 225.0.0.0/15`',
          'APIC Cluster & OOB: `APIC-ALPHA-01/02/03` `10.250.0.11/.12/.13/24` (GW `10.250.0.1`), `mgmt:oob` + `In-Band TEP` isolated',
          'Fabric Nodes: `ALPHA-SPINE-101/102` (`Node 101/102`), `ALPHA-LEAF-101..104` (`Node 111..114`), `ALPHA-BL-105/106` (`Node 115/116`)',
          'Uplink & VLAN Pools: `2 × 100G` per leaf to each spine (`400G/leaf`, <2:1 oversubscription); `VP-PHYS-STATIC 101-120`, `VP-VMM-DYN 1100-1199`, `VP-L3OUT-STATIC 3901-3910`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify optical DOM levels, `acidiag avread` (all 3 APICs `HEALTHY`, quorum `3/3`), `acidiag fnvread` (`active` on Nodes `101–116`), `NTP` stratum sync, and pilot two test hosts on `BD-DEV-201` across `Node 111` ↔ `Node 114`.\n' +
          '2. Post-Checks & Business Verification: Simulate single-APIC shutdown (`APIC-ALPHA-03` offline) + single-spine link cut; confirm zero pilot packet loss and read/write quorum remains on `APIC-01/02`.\n' +
          '3. Abort Criteria & Rollback: Abort commissioning immediately if `Infra VLAN` collides with existing trunk VLANs, APIC cluster splits (`split-brain`), or `NTP` drift >5s breaks X.509 leaf certificates. Rollback tenant/policy changes via `configSnapshot`; bootstrap (`TEP`/`Infra VLAN`) changes require full fabric wipe (`setup-clean-config.sh`) before workload cutover.\n' +
          '4. Defense Questions: (a) Why do existing endpoints keep forwarding if 2 of 3 APICs fail? (b) What breaks if `Infra VLAN 3967` is added to an `AEP` attached to user server ports? (c) Why must Leaf-Spine discovery follow LLDP order from APIC-connected leaf outward?'
      }
    },
    {
      title: 'Проєкт 73: Малий корпоративний Single-Pod Cisco ACI (`DC-ALPHA` Greenfield)',
      roleFocus: 'Мережевий архітектор · Сайзинг Pod 1, гігієна TEP/Infra VLAN, кворум APIC і відмовостійкість',
      businessDrivers:
        'Замінити застаріле згорнуте ядро Catalyst 4500X/3850 у `DC-ALPHA` EuroForge (120 фізичних/віртуальних серверів, 2 апланки WAN) на детерміновану фабрику Single-Pod Cisco ACI (`Pod 1`) без STP у East-West трафіку, з централізованим аудитом політик і безперервним data-plane під час робіт на APIC.',
      requirements: [
        'Поточна архітектура та оцінка альтернатив: порівняти (a) класичне 2-рівневе ядро STP/vPC, (b) автономний NX-OS EVPN-VXLAN і (c) Single-Pod ACI (`3× APIC`, `2× Spine`, `4× Leaf`, `2× Border Leaf`). Обґрунтувати вибір ACI єдиною моделлю `MIT` і життєвим циклом VMM/L3Out.',
        'Модель обʼєктів, TEP та Infra-адресація: зафіксувати незмінні параметри — `Pod 1`, пул `TEP` `10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, OOB `10.250.0.11–.13/24` (`GW 10.250.0.1`), ізолювавши `Infra VLAN 3967` від серверних пулів.',
        'Безпека, ємність і домени відмов: змоделювати кворум 3 APIC (виживає втрату 1 APIC із записом; при втраті 2 APIC UI стає read-only, але `Leaf`/`Spine` продовжують форвардинг), по `2×100G` на кожен Spine і порядок LLDP-виявлення.',
        'Етапи впровадження, передперевірки, критерії зупинки й відкат: Фаза 1 (реєстрація APIC/Leaf/Spine), Фаза 2 (OOB/NTP/AAA/CA), пілот `BD-DEV-201`, пороги зупинки, межі `configSnapshot` і бізнес-приймання.'
      ],
      constraints: [
        'Незмінні параметри bootstrap: пул `TEP` (`10.0.0.0/16`) та `Infra VLAN` (`3967`) не можна змінити без повного скидання фабрики (`setup-clean-config.sh`).',
        'Нуль колізій VLAN: `Infra VLAN 3967` ніколи не перетинається з `VP-PHYS-STATIC`, `VP-VMM-DYN` або `VP-L3OUT-STATIC`.',
        'Чесність доказів: усі показники пропускної здатності, збіжності та кворуму APIC позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD Single-Pod ACI + матриця порівняння Catalyst STP/vPC, NX-OS EVPN та ACI.',
        'Таблиця bootstrap (`Pod ID`, `TEP`, `Infra VLAN`, `GIPo`, Node `101–116`, OOB) і схема каблювання.',
        '4-етапний план запуску, таблиця воріт зупинки, межі відкату та захист архітектури.'
      ],
      gradingRubric: [
        { criterion: 'Незмінність bootstrap, розмір TEP та ізоляція Infra VLAN', weight: 25, expectation: 'Правильно закладає `10.0.0.0/16`, уникає колізій із `3967` і відокремлює OOB від In-Band.' },
        { criterion: 'Clos Underlay, LLDP-виявлення та кворум/стійкість APIC', weight: 25, expectation: 'Пояснює послідовність реєстрації, ролі IS-IS/COOP і виживання data-plane без кворуму APIC.' },
        { criterion: 'Математика ємності, домени відмов і залежності', weight: 25, expectation: 'Перевіряє підписку 100G-лінків, розділяє зони відмов APIC/Leaf/Spine і впорядковує NTP/DNS/AAA.' },
        { criterion: 'Пілотні ворота, зупинка, відкат і захист', weight: 25, expectation: 'Визначає вимірювані передперевірки, межу `configSnapshot` проти повного вайпу і точні відповіді.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `APIC-ALPHA-01/02/03` (`10.250.0.11–.13/24`) з підключенням до `Node 111/112` і `113`, пару `ALPHA-SPINE-101/102`, листи `111–114` і Border Leaf `115–116`. Зафіксувати `TEP 10.0.0.0/16` і `Infra VLAN 3967`, налаштувати `NTP`, `TACACS+` і CA-довіру до створення тенантів; APIC лишається поза трактом пакетів, тож IS-IS/COOP/iVXLAN працюють навіть при деградації кворуму.',
        addressingMatrix: [
          'Bootstrap фабрики: `EuroForge-ACI`, `Pod 1`, `TEP: 10.0.0.0/16`, `Infra VLAN: 3967`, `GIPo: 225.0.0.0/15`',
          'Кластер APIC і OOB: `APIC-ALPHA-01/02/03` `10.250.0.11/.12/.13/24` (GW `10.250.0.1`)',
          'Вузли: `ALPHA-SPINE-101/102` (`Node 101/102`), `ALPHA-LEAF-101..104` (`Node 111..114`), `ALPHA-BL-105/106` (`Node 115/116`)',
          'Апланки і VLAN-пули: `2 × 100G` на Spine; `VP-PHYS-STATIC 101-120`, `VP-VMM-DYN 1100-1199`, `VP-L3OUT-STATIC 3901-3910`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: оптика DOM, `acidiag avread` (`3/3 HEALTHY`), `acidiag fnvread` (`active` на `101–116`), синхронізація `NTP` і пілот двох хостів `BD-DEV-201` між `Node 111` і `114`.\n' +
          '2. Постперевірки: вимкнення `APIC-ALPHA-03` + обрив лінка одного Spine без втрати пакетів пілота.\n' +
          '3. Критерії зупинки та відкат: негайна зупинка при колізії `Infra VLAN`, split-brain APIC або розсинхронізації `NTP` >5с (ламає X.509 сертифікати листів). Відкат політик через `configSnapshot`; зміна `TEP`/`Infra VLAN` до запуску потребує повного очищення (`setup-clean-config.sh`).\n' +
          '4. Питання захисту: (a) Чому трафік іде при втраті 2 з 3 APIC? (b) Що буде, якщо `Infra VLAN 3967` потрапить у серверний `AEP`? (c) Чому LLDP-реєстрація йде послідовно від APIC назовні?'
      }
    },
    {
      title: 'Projekt 73: Mała fabryka korporacyjna Single-Pod Cisco ACI (`DC-ALPHA` Greenfield)',
      roleFocus: 'Architekt Sieci · Wymiarowanie Pod 1, higiena TEP/Infra VLAN, kworum APIC i odporność na awarie',
      businessDrivers:
        'Zastąp starzejącą się parę rdzenia Catalyst 4500X/3850 w `DC-ALPHA` EuroForge (120 obciążeń fizycznych/wirtualnych, 2 łącza WAN) deterministyczną fabryką Single-Pod Cisco ACI (`Pod 1`) bez STP w ruchu East-West, ze scentralizowanym audytem polityk oraz nieprzerwanym Data-Plane podczas prac na APIC.',
      requirements: [
        'Istniejąca architektura i ocena opcji: porównaj (a) klasyczny rdzeń 2-warstwowy STP/vPC, (b) samodzielny NX-OS EVPN-VXLAN oraz (c) Single-Pod ACI (`3× APIC`, `2× Spine`, `4× Leaf`, `2× Border Leaf`). Uzasadnij wybór ACI modelem `MIT` i integracją VMM/L3Out.',
        'Model obiektów, TEP i adresacja Infra: zdefiniuj niezmienne parametry — `Pod 1`, pula `TEP` `10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, OOB `10.250.0.11–.13/24` (`GW 10.250.0.1`), ściśle izolując `Infra VLAN 3967` od pul serwerowych.',
        'Bezpieczeństwo, pojemność i domeny awarii: zamodeluj kworum 3 APIC (przeżywa utratę 1 APIC; utrata 2 APIC przełącza UI w read-only przy działającym Data-Plane `Leaf`/`Spine`), `2×100G` do każdego Spine i kolejność odkrywania LLDP.',
        'Wdrożenie etapowe, prechecki, kryteria przerwania i wycofanie: Faza 1 (rejestracja APIC/Leaf/Spine), Faza 2 (OOB/NTP/AAA/CA), pilotaż `BD-DEV-201`, progi przerwania, zakres `configSnapshot` oraz odbiór biznesowy.'
      ],
      constraints: [
        'Niezmienne parametry bootstrap: pula `TEP` (`10.0.0.0/16`) i `Infra VLAN` (`3967`) nie podlegają zmianie bez wyczyszczenia całej fabryki (`setup-clean-config.sh`).',
        'Zero kolizji VLAN: `Infra VLAN 3967` nie może nigdy pokrywać się z `VP-PHYS-STATIC`, `VP-VMM-DYN` ani `VP-L3OUT-STATIC`.',
        'Uczciwość dowodów: wszystkie metryki przepustowości, konwergencji i kworum APIC to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD Single-Pod ACI + macierz porównawcza STP/vPC, NX-OS EVPN i ACI.',
        'Arkusz bootstrap (`Pod ID`, `TEP`, `Infra VLAN`, `GIPo`, Node `101–116`, OOB) i plan okablowania.',
        '4-fazowy plan uruchomienia, tabela progów przerwania, granice rollbacku i obrona.'
      ],
      gradingRubric: [
        { criterion: 'Niezmienność bootstrap, wymiarowanie TEP i izolacja Infra VLAN', weight: 25, expectation: 'Poprawnie dobiera `10.0.0.0/16`, unika kolizji z `3967` i oddziela OOB od In-Band.' },
        { criterion: 'Underlay Clos, LLDP discovery i kworum/odporność APIC', weight: 25, expectation: 'Wyjaśnia kolejność rejestracji, role IS-IS/COOP oraz przeżycie Data-Plane bez kworum APIC.' },
        { criterion: 'Matematyka pojemności, domeny awarii i zależności', weight: 25, expectation: 'Weryfikuje nadsubskrypcję 100G, rozdziela domeny awarii APIC/Leaf/Spine i porządkuje NTP/DNS/AAA.' },
        { criterion: 'Bramki pilotażu, przerwanie, wycofanie i obrona', weight: 25, expectation: 'Podaje mierzalne prechecki, granicę `configSnapshot` vs wipe i precyzyjne odpowiedzi.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `APIC-ALPHA-01/02/03` (`10.250.0.11–.13/24`) podłączone do `Node 111/112` i `113`, parę `ALPHA-SPINE-101/102`, leafy `111–114` oraz Border Leafy `115–116`. Zastosuj `TEP 10.0.0.0/16` i `Infra VLAN 3967`, uruchom `NTP`, `TACACS+` i zaufanie CA przed konfiguracją tenantów; kontrolery APIC stoją poza ścieżką danych, więc IS-IS/COOP/iVXLAN działają nawet przy utracie kworum.',
        addressingMatrix: [
          'Bootstrap fabryki: `EuroForge-ACI`, `Pod 1`, `TEP: 10.0.0.0/16`, `Infra VLAN: 3967`, `GIPo: 225.0.0.0/15`',
          'Klaster APIC i OOB: `APIC-ALPHA-01/02/03` `10.250.0.11/.12/.13/24` (GW `10.250.0.1`)',
          'Węzły: `ALPHA-SPINE-101/102` (`Node 101/102`), `ALPHA-LEAF-101..104` (`Node 111..114`), `ALPHA-BL-105/106` (`Node 115/116`)',
          'Uplinki i pule VLAN: `2 × 100G` do Spine; `VP-PHYS-STATIC 101-120`, `VP-VMM-DYN 1100-1199`, `VP-L3OUT-STATIC 3901-3910`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: optyka DOM, `acidiag avread` (`3/3 HEALTHY`), `acidiag fnvread` (`active` dla `101–116`), synchronizacja `NTP` oraz test dwóch hostów w `BD-DEV-201` między `Node 111` a `114`.\n' +
          '2. Testy po wdrożeniu: wyłączenie `APIC-ALPHA-03` + odcięcie jednego łącza Spine bez utraty pakietów pilotażu.\n' +
          '3. Kryteria przerwania i wycofanie: natychmiastowe przerwanie przy kolizji `Infra VLAN`, split-brain APIC lub dryfie `NTP` >5s (psuje certyfikaty X.509 leafów). Cofanie polityk przez `configSnapshot`; zmiana `TEP`/`Infra VLAN` przed migracją wymaga `setup-clean-config.sh`.\n' +
          '4. Pytania obrony: (a) Czemu ruch przeżywa utratę 2 z 3 APIC? (b) Co psuje dodanie `Infra VLAN 3967` do `AEP` serwerowego? (c) Dlaczego LLDP rejestruje węzły warstwowo od APIC?'
      }
    }
  );

  // #74: EuroForge Manufacturing Data Center
  regArch(
    {
      id: 'arch-aci-mfg-datacenter',
      title: 'Capstone 74: EuroForge Manufacturing Data Center (`DC-ALPHA` OT/MES & ERP Fabric)',
      roleFocus: 'Industrial & DC Network Architect · Low-Jitter Leaf Placement, MCP Loop Guard, OT Isolation & Deterministic Access',
      businessDrivers:
        'Consolidate EuroForge plant Manufacturing Execution System (`MES`), PLC historians, and real-time quality-vision servers alongside corporate ERP (`BD-ERP-104`, `10.104.1.1/24`) inside `DC-ALPHA`, guaranteeing deterministic sub-millisecond leaf switching, zero STP TCN propagation from factory floor switches, and strict OT-to-IT blast-radius containment.',
      requirements: [
        'Existing Plant DC & Architectural Trade-Offs: Contrast bridging legacy factory Catalyst 9200/9300 OT stacks straight into ACI Bridge Domains (`arp-flood=on` legacy mimic) vs routed L3 demarcation into `TEN-PRODUCTION` (`VRF-PROD`) + dedicated `VRF-OT-MFG` with `MCP` (`Miscabling Protocol`) and `BPDU Guard`.',
        'Access Policy Chain & Storm Governance: Map physical `SWP-LEAF-113` / `111–112` -> `IFP` -> `IPG-ACC-SINGLE` (`BPDU Guard`, `Storm Control 10%` broadcast/unknown-unicast) & `IPG-VPC-SRV-LACP` (`MCP Enabled`, `Link Level 25G/10G`), binding `EPG-ERP-MFG` (`vlan-104`) via `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`.',
        'Security, Capacity & Failure Domains: Isolate noisy SCADA/PLC telemetry from `BD-DB-103` (`10.103.1.1/24`) via enforced VRF contracts, size deterministic East-West bandwidth (`2×25G` vPC per MES cluster node), and contain fiber-cut or rogue-switch loops to a single port (`err-disable` via `BPDU Guard`/`MCP`).',
        'Cutover Phasing, Pilot & Safety Controls: Stage OT VLANs in a non-routed isolated pilot BD, enforce `MCP` global timer (`2s`) + `BPDU Filter` prohibitions, define hard abort criteria on CRC/storm spikes, and verify MES telemetry latency post-cutover.'
      ],
      constraints: [
        'Zero Factory STP Bleed: ACI leaves never participate in Spanning Tree; any downstream switch loop must trigger `BPDU Guard` or `MCP` (`pdu-per-sec` safety) rather than flooding `BD-ERP-104`.',
        'OT/IT Determinism: Real-time PLC/MES collectors may not share an unconstrained `unenforced` VRF with corporate user/dev workloads (`VRF-DEV`).',
        'Evidence Honesty: Latency, CRC, and failover measurements are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'OT/IT Convergence HLD + L2-Stretched vs Routed Demarcation Trade-Off Analysis.',
        'Complete Access Policy Matrix (`SWP` -> `IFP` -> `IPG` -> `AEP` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`) for `Node 111–114`.',
        'Loop-Containment Test Plan (`MCP`/`BPDU Guard`/`Storm Control`), Abort Thresholds & Rollback Playbook.'
      ],
      gradingRubric: [
        { criterion: 'OT/IT Segmentation & Demarcation Choice', weight: 25, expectation: 'Rejects blind L2 extension from factory floor into DC BDs; isolates `EPG-ERP-MFG` and `VRF-OT-MFG` cleanly.' },
        { criterion: 'Access Policy Chain & Loop Protection (MCP/BPDU)', weight: 25, expectation: 'Builds exact `SWP->IFP->IPG->AEP->Domain->Pool` chain with `MCP` (`mcpIfPol`), `BPDU Guard`, and `Storm Control`.' },
        { criterion: 'Jitter, Capacity & Port Failure Containment', weight: 25, expectation: 'Models 25G vPC port-channel hashing, leaf-local switching, and single-port fault isolation.' },
        { criterion: 'Prechecks, Abort Gates, Rollback & Defense Qs', weight: 25, expectation: 'Tests synthetic BPDU/loop quarantine, sets clear storm abort triggers, and defends `MCP` vs `STP` clearly.' }
      ],
      referenceSolution: {
        hldSummary:
          'Keep factory floor Catalyst 9200/9300 STP domains terminated at plant distribution L3 boundaries; connect DC-resident MES/ERP servers (`EPG-ERP-MFG`, `vlan-104`, `BD-ERP-104` `10.104.1.1/24` public) onto `ALPHA-LEAF-101/102` (`Node 111/112` vPC `IPG-VPC-SRV-LACP`) and `Node 113` (`IPG-ACC-SINGLE`). Enable global `MCP` (`mcpInstPol` with `loop-detect-mult 3`, `key` set) plus per-interface `BPDU Guard` (`bpduguard-enable`) and `Storm Control` (`10%`) on server-facing `IPG`s so a mispatched external switch or NIC bridge shuts the offending port within seconds without disturbing ERP database replication.',
        addressingMatrix: [
          'Bridge Domain & Subnet: `BD-ERP-104` (`10.104.1.1/24`, `public`, `unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`)',
          'EPG & Encap: `AP-ERP-3TIER / EPG-ERP-MFG` (`encap vlan-104`, `Node 111/112 Eth1/10-12` + `Node 113 Eth1/5`)',
          'Access Chain: `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `LLDP On`, `MCP Enabled`, `Storm 10%`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC (101-120)`',
          'Contracts: `EPG-ERP-MFG` <-> `EPG-DB` (`CON-ERP-TO-DB`, `TCP/5432`) & `EPG-ERP-MFG` <- `EXTEPG-PLANT-OT` (`TCP/4840` OPC-UA, `TCP/8443`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show mcp internal info global` (`Enabled`, `Action: Disable`), `show interface Eth1/5` (`BPDU Guard enabled`, `Storm Control 10%`), zero `CRC` errors, and pilot one MES collector on `Node 113 Eth1/5` (`vlan-104`).\n' +
          '2. Loop Containment Test: Inject a controlled test BPDU on an unused lab port mapped to `IPG-ACC-SINGLE`; confirm immediate `err-disabled` (`Fault F1426`/port down) while `EPG-ERP-MFG` production traffic continues at `0%` loss.\n' +
          '3. Abort Criteria & Rollback: Abort if `CRC`/input errors increment, `MCP` triggers false-positive port disables across valid `vPC` trunks, or MES polling RTT exceeds `5 ms`. Rollback by removing `fvRsPathAtt` static binding on the target leaf port and reverting legacy server gateway ARP (`<3 min`).\n' +
          '4. Defense Questions: (a) Why does ACI use `MCP` instead of running `RSTP` on leaf ports? (b) Why can `MCP` fail to catch a loop if a downstream switch strips untagged/VLAN-tagged `MCP` PDUs without an `AEP` VLAN? (c) What happens if `Storm Control` is set too low (`1%`) on a vMotion/storage port?'
      }
    },
    {
      title: 'Проєкт 74: Виробничий ЦОД EuroForge (`DC-ALPHA` фабрика OT/MES та ERP)',
      roleFocus: 'Архітектор промислових і ЦОД-мереж · Низький джитер, захист MCP, ізоляція OT та детермінований доступ',
      businessDrivers:
        'Консолідувати виробничі системи EuroForge (`MES`), історики PLC і сервери машинного зору поруч із корпоративним ERP (`BD-ERP-104`, `10.104.1.1/24`) у `DC-ALPHA`, забезпечивши субмілісекундну комутацію на leaf, нуль STP TCN від цехових комутаторів і жорстку ізоляцію OT від IT.',
      requirements: [
        'Поточна архітектура й компроміси: порівняти пряме прокидання L2 VLAN із цехових Catalyst 9200/9300 у Bridge Domain ACI проти маршрутизованого розмежування в `TEN-PRODUCTION` (`VRF-PROD`) + `VRF-OT-MFG` із `MCP` (`Miscabling Protocol`) і `BPDU Guard`.',
        'Ланцюг політик доступу й захист від штормів: побудувати `SWP-LEAF-113`/`111-112` -> `IFP` -> `IPG-ACC-SINGLE` (`BPDU Guard`, `Storm Control 10%`) та `IPG-VPC-SRV-LACP` (`MCP Enabled`, `25G/10G`), привʼязавши `EPG-ERP-MFG` (`vlan-104`).',
        'Безпека, ємність і домени відмов: ізолювати телеметрію SCADA/PLC від `BD-DB-103` контрактами, розрахувати `2×25G` vPC для кластера MES і обмежити петлі на одному порту (`err-disable`).',
        'Етапи, пілот і контроль безпеки: провести пілот без маршрутизації, увімкнути глобальний `MCP`, задати пороги зупинки при рості CRC/штормів і перевірити затримку MES після перемикання.'
      ],
      constraints: [
        'Жодного STP із цехів: листи ACI не беруть участі в Spanning Tree; будь-яка петля знизу має блокуватися `BPDU Guard` або `MCP`.',
        'Детермінізм OT/IT: колектори PLC/MES не можуть перебувати у вільному `unenforced` VRF разом із `VRF-DEV`.',
        'Чесність доказів: усі дані затримок, CRC і відмов позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD конвергенції OT/IT + аналіз L2-прокидання проти L3-межі.',
        'Повна матриця політик доступу (`SWP` -> `IFP` -> `IPG` -> `AEP` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`).',
        'План тестування петель (`MCP`/`BPDU Guard`/`Storm Control`), критерії зупинки й відкат.'
      ],
      gradingRubric: [
        { criterion: 'Сегментація OT/IT та вибір межі L3', weight: 25, expectation: 'Відхиляє сліпе L2-розширення з цеху; ізолює `EPG-ERP-MFG` і `VRF-OT-MFG`.' },
        { criterion: 'Ланцюг доступу й захист від петель (MCP/BPDU)', weight: 25, expectation: 'Точно будує `SWP->IFP->IPG->AEP->Domain->Pool` із `MCP`, `BPDU Guard` і `Storm Control`.' },
        { criterion: 'Джитер, ємність і локалізація відмов порту', weight: 25, expectation: 'Моделює хешування 25G vPC і миттєву ізоляцію петлі на одному порту.' },
        { criterion: 'Передперевірки, ворота зупинки, відкат і захист', weight: 25, expectation: 'Тестує синтетичний BPDU, задає пороги зупинки й обґрунтовує `MCP` проти `STP`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Залишити домени STP цехових Catalyst 9200/9300 за L3-межею розподілу; сервери MES/ERP (`EPG-ERP-MFG`, `vlan-104`, `BD-ERP-104` `10.104.1.1/24` public) підключити до `Node 111/112` (vPC `IPG-VPC-SRV-LACP`) і `Node 113` (`IPG-ACC-SINGLE`). Увімкнути глобальний `MCP` (`Action: Disable`), `BPDU Guard` і `Storm Control 10%`, щоб петля на зовнішньому порту миттєво гасила лише цей інтерфейс без впливу на реплікацію БД ERP.',
        addressingMatrix: [
          'Bridge Domain і підмережа: `BD-ERP-104` (`10.104.1.1/24`, `public`, `unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`)',
          'EPG та інкапсуляція: `AP-ERP-3TIER / EPG-ERP-MFG` (`vlan-104`, `Node 111/112 Eth1/10-12` + `Node 113 Eth1/5`)',
          'Ланцюг доступу: `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `LLDP On`, `MCP`, `Storm 10%`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`',
          'Контракти: `EPG-ERP-MFG` <-> `EPG-DB` (`TCP/5432`) і `EXTEPG-PLANT-OT` -> `EPG-ERP-MFG` (`TCP/4840`, `TCP/8443`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show mcp internal info global` (`Enabled`), `BPDU Guard` і `Storm Control 10%` на `Eth1/5`, нуль CRC і пілот одного колектора MES (`vlan-104`).\n' +
          '2. Тест ізоляції петлі: подати тестовий BPDU на вільний порт `IPG-ACC-SINGLE` і підтвердити миттєвий `err-disabled` без втрат на `EPG-ERP-MFG`.\n' +
          '3. Критерії зупинки та відкат: зупинка при рості CRC, хибному спрацюванні `MCP` на валідному `vPC` або затримці опитування MES >5 мс. Відкат — зняття `fvRsPathAtt` із порту та повернення ARP шлюзу (<3 хв).\n' +
          '4. Питання захисту: (a) Чому в ACI використовують `MCP` замість `RSTP`? (b) Як налаштувати `MCP`, якщо сусідній комутатор ріже теги без активного VLAN на `AEP`? (c) Чому `Storm Control 1%` небезпечний для портів міграції/сховищ?'
      }
    },
    {
      title: 'Projekt 74: Produkcyjne Data Center EuroForge (`DC-ALPHA` fabryka OT/MES i ERP)',
      roleFocus: 'Architekt Sieci Przemysłowych i DC · Niski jitter, ochrona MCP, izolacja OT i deterministyczny dostęp',
      businessDrivers:
        'Skonsoliduj zakładowe systemy `MES`, historyki PLC oraz serwery wizyjne kontroli jakości obok korporacyjnego ERP (`BD-ERP-104`, `10.104.1.1/24`) w `DC-ALPHA`, zapewniając submilisekundowe przełączanie na leafach, zero propagacji TCN STP z hali produkcyjnej i ścisłą izolację OT od IT.',
      requirements: [
        'Istniejąca architektura i kompromisy: porównaj bezpośrednie rozciąganie VLAN-ów L2 z zakładowych Catalyst 9200/9300 do Bridge Domainów ACI wobec granicy L3 w `TEN-PRODUCTION` (`VRF-PROD`) + `VRF-OT-MFG` z `MCP` (`Miscabling Protocol`) i `BPDU Guard`.',
        'Łańcuch polityk dostępu i kontrola burz: zamapuj `SWP-LEAF-113`/`111-112` -> `IFP` -> `IPG-ACC-SINGLE` (`BPDU Guard`, `Storm Control 10%`) i `IPG-VPC-SRV-LACP` (`MCP Enabled`, `25G/10G`), wiążąc `EPG-ERP-MFG` (`vlan-104`).',
        'Bezpieczeństwo, pojemność i domeny awarii: odseparuj ruch SCADA/PLC od `BD-DB-103` kontraktami, zwymiaruj `2×25G` vPC na węzeł MES i ogranicz pętle do pojedynczego portu (`err-disable`).',
        'Etapy wdrożenia, pilotaż i bezpieczeństwo: uruchom pilotaż w izolowanym BD, włącz globalny `MCP`, zdefiniuj progi przerwania przy błędach CRC/burzach i zweryfikuj opóźnienia MES po przełączeniu.'
      ],
      constraints: [
        'Zero wycieku STP z hali: leafy ACI nigdy nie uczestniczą w Spanning Tree; każda pętla poniżej musi uruchomić `BPDU Guard` lub `MCP`.',
        'Determinizm OT/IT: kolektory PLC/MES nie mogą dzielić otwartego `unenforced` VRF z `VRF-DEV`.',
        'Uczciwość dowodów: czasy opóźnień, CRC i testy awarii to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD konwergencji OT/IT + analiza L2-stretch vs granica L3.',
        'Pełna macierz polityk dostępu (`SWP` -> `IFP` -> `IPG` -> `AEP` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`).',
        'Plan testów pętli (`MCP`/`BPDU Guard`/`Storm Control`), progi przerwania i wycofanie.'
      ],
      gradingRubric: [
        { criterion: 'Segmentacja OT/IT i wybór granicy L3', weight: 25, expectation: 'Odrzuca ślepe rozciąganie L2 z hali; czysto izoluje `EPG-ERP-MFG` i `VRF-OT-MFG`.' },
        { criterion: 'Łańcuch dostępu i ochrona przed pętlami (MCP/BPDU)', weight: 25, expectation: 'Poprawnie buduje `SWP->IFP->IPG->AEP->Domain->Pool` z `MCP`, `BPDU Guard` i `Storm Control`.' },
        { criterion: 'Jitter, pojemność i izolacja awarii portu', weight: 25, expectation: 'Modeluje haszowanie 25G vPC i natychmiastową kwarantannę pętli na jednym porcie.' },
        { criterion: 'Prechecki, progi przerwania, wycofanie i obrona', weight: 25, expectation: 'Testuje syntetyczny BPDU, określa progi przerwania i broni `MCP` wobec `STP`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zakończ domeny STP zakładowych przełączników Catalyst 9200/9300 na granicy L3 dystrybucji; serwery MES/ERP (`EPG-ERP-MFG`, `vlan-104`, `BD-ERP-104` `10.104.1.1/24` public) podłącz do `Node 111/112` (vPC `IPG-VPC-SRV-LACP`) oraz `Node 113` (`IPG-ACC-SINGLE`). Włącz globalny `MCP` (`Action: Disable`), `BPDU Guard` i `Storm Control 10%`, aby pętla na porcie zewnętrznym odcięła wyłącznie jeden interfejs bez wpływu na replikację bazy ERP.',
        addressingMatrix: [
          'Bridge Domain i podsieć: `BD-ERP-104` (`10.104.1.1/24`, `public`, `unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`)',
          'EPG i enkapsulacja: `AP-ERP-3TIER / EPG-ERP-MFG` (`vlan-104`, `Node 111/112 Eth1/10-12` + `Node 113 Eth1/5`)',
          'Łańcuch dostępu: `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `LLDP On`, `MCP`, `Storm 10%`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`',
          'Kontrakty: `EPG-ERP-MFG` <-> `EPG-DB` (`TCP/5432`) oraz `EXTEPG-PLANT-OT` -> `EPG-ERP-MFG` (`TCP/4840`, `TCP/8443`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show mcp internal info global` (`Enabled`), `BPDU Guard` i `Storm Control 10%` na `Eth1/5`, zero CRC oraz pilotaż jednego kolektora MES (`vlan-104`).\n' +
          '2. Test izolacji pętli: wyślij testowy BPDU na wolny port `IPG-ACC-SINGLE` i potwierdź natychmiastowe `err-disabled` przy `0%` strat na `EPG-ERP-MFG`.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy wzroście CRC, fałszywym wyłączeniu portu `vPC` przez `MCP` lub opóźnieniu MES >5 ms. Wycofanie — usunięcie `fvRsPathAtt` z portu i przywrócenie bramy ARP (<3 min).\n' +
          '4. Pytania obrony: (a) Dlaczego ACI używa `MCP` zamiast `RSTP`? (b) Kiedy `MCP` nie wykryje pętli bez odpowiedniego VLAN na `AEP`? (c) Czemu `Storm Control 1%` grozi dławieniem vMotion lub storage?'
      }
    }
  );

  // #75: Three-Tier Enterprise Application
  regArch(
    {
      id: 'arch-aci-3tier-app',
      title: 'Capstone 75: Three-Tier Enterprise Application (`AP-ERP-3TIER` Web / App / DB Zero-Trust Policy)',
      roleFocus: 'ACI Security & Policy Architect · Contract Symmetry, Stateless Filter Reality & TCAM Zoning Budget',
      businessDrivers:
        'Decompose EuroForge monolithic ERP stack (currently all VMs and DB servers sharing one flat `/22` VLAN with zero intra-tier firewalling) into a deterministic Three-Tier ACI Application Profile (`AP-ERP-3TIER`) inside `TEN-PRODUCTION` / `VRF-PROD` (`Policy Control: Enforced`), blocking direct Web-to-DB lateral movement while keeping leaf TCAM utilization sustainable.',
      requirements: [
        'Existing Flat VLAN vs ACI Policy Options: Compare (a) one shared `BD` + `uSeg` EPGs, (b) separate BDs per tier (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) with `EPG-WEB` / `EPG-APP` / `EPG-DB`, and (c) `ESG` (`Endpoint Security Group`) selector-based policy (`DOC_RELEASE_DEPENDENT`).',
        'Object Model, BD Flags & Subnets: Assign `BD-WEB-101` (`10.101.1.1/24`, `public`), `BD-APP-102` (`10.102.1.1/24`, `private`), `BD-DB-103` (`10.103.1.1/24`, `private`) with `unicast-routing=on`, `unk-ucast=proxy`, and `arp-flood=off`, verifying `sclass` (`pcTag`) allocation.',
        'Contract Mechanics & Hardware TCAM Reality: Build `CON-WEB-TO-APP` (`TCP/8443`) and `CON-APP-TO-DB` (`TCP/5432`) with `context` scope, explicitly handling ACI `vzFilter` stateless vs `established` (TCP ACK/RST) return rules so DB replies succeed without opening `TCP/any` back to Web, and auditing `vzTaboo` / `vzAny` blast risks.',
        'Implementation Phases, Pilot & Rollback: Stage in `VRF-PROD` (`unenforced` discovery audit -> `policy-cam` baseline -> `enforced` cutover on synthetic 3-tier test triplet), define drop-counter abort thresholds (`actrlRule` hit `drop`), and validate deterministic rollback.'
      ],
      constraints: [
        'Strict Lateral Containment: `EPG-WEB` must have ZERO direct contract or `Preferred Group` reachability to `EPG-DB`.',
        'Stateless Filter Accuracy: Never teach or deploy stateful inspection expectations inside standard leaf `actrlRule` TCAM entries—either `apply-both-directions` + reverse `TCP established` (`tcpRules=est`) or an explicit Service Graph firewall is required.',
        'Evidence Honesty: `show zoning-rule` and `policy-cam` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '3-Tier `AP-ERP-3TIER` MIT Tree & Option Comparison (`Multi-BD` vs `uSeg` vs `ESG`).',
        'Contract/Filter Matrix (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry` directionality & `established` flags) + `BD` Flag Table.',
        'Phased Enforcement Plan (`unenforced` -> `enforced`), Pre/Post `zoning-rule` Verification & Rollback Procedure.'
      ],
      gradingRubric: [
        { criterion: 'BD/EPG vs uSeg/ESG Trade-Offs & Object Model', weight: 25, expectation: 'Correctly places `BD-WEB-101`, `BD-APP-102`, `BD-DB-103` with `public` vs `private` subnet scopes and `proxy`/`arp-flood=off`.' },
        { criterion: 'Contract Provider/Consumer & Stateless Filter Accuracy', weight: 25, expectation: 'Models `CON-WEB-TO-APP` (`8443`) and `CON-APP-TO-DB` (`5432`) with reverse `established` return rules and zero Web->DB path.' },
        { criterion: 'TCAM Zoning Budget, Scale & Failure Containment', weight: 25, expectation: 'Calculates zoning-rule expansion (`consumers × providers × entries`), avoids `any-to-any` TCAM bloat, and verifies `sclass` programming.' },
        { criterion: 'Enforced Transition Pilot, Abort & Defense Qs', weight: 25, expectation: 'Uses `unenforced`/contract-audit staging, checks `show zoning-rule` / `actrlRule` drops, and explains `apply-both` vs `one-way`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Create `BD-WEB-101` (`10.101.1.1/24`, `public`), `BD-APP-102` (`10.102.1.1/24`, `private`), and `BD-DB-103` (`10.103.1.1/24`, `private`) under `TEN-PRODUCTION / VRF-PROD` (`Enforced`). Map `EPG-WEB` (`vlan-101`), `EPG-APP` (`vlan-102`), and `EPG-DB` (`vlan-103`). Configure `CON-WEB-TO-APP` (`EPG-WEB` consumer -> `EPG-APP` provider, forward `dst-port 8443`, reverse filter `src-port 8443` + `tcpRules=est`) and `CON-APP-TO-DB` (`EPG-APP` consumer -> `EPG-DB` provider, forward `dst-port 5432`, reverse `src-port 5432` + `tcpRules=est`), keeping `Apply Both Directions` off when using asymmetric stateful-mimic reverse subjects so DB servers cannot initiate `SYN` sessions back to App or Web.',
        addressingMatrix: [
          'Web Tier: `BD-WEB-101` (`10.101.1.1/24`, `public`, `proxy`, `arp-flood=off`) -> `EPG-WEB` (`vlan-101`, `sclass 16386`)',
          'App Tier: `BD-APP-102` (`10.102.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-APP` (`vlan-102`, `sclass 16387`)',
          'DB Tier: `BD-DB-103` (`10.103.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-DB` (`vlan-103`, `sclass 16388`)',
          'Contracts: `CON-WEB-TO-APP` (`TCP/8443` + `est` return, `context` scope); `CON-APP-TO-DB` (`TCP/5432` + `est` return, `context` scope); `Web -> DB` explicitly omitted (`implicit deny`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show zoning-rule scope <VRF-PROD-vni>` on `Node 111–114` contains explicit `permit` rules for `16386->16387 (8443)` and `16387->16388 (5432)` plus `est` reverse rules, and zero permit between `16386` and `16388`.\n' +
          '2. Business Verification: Confirm Web->App `8443` and App->DB `5432` curl/psql checks pass while `nc -zv 10.103.1.20 5432` from `EPG-WEB` hits `implicit drop` counter on `Node 111`.\n' +
          '3. Abort Criteria & Rollback: Abort enforcement flip if critical monitoring/AD/backup flows hit `actrlRule` drops in shadow-audit (`unenforced` packet counters or NetFlow). Deterministic rollback: revert `VRF-PROD` temporarily to `unenforced` (or apply temporary `vzAny` emergency permit contract with change ticket) in `<30 sec`.\n' +
          '4. Defense Questions: (a) Why does a unidirectional filter without reverse `tcpRules=est` fail even for valid client-initiated HTTP/DB responses? (b) How does `apply-both-directions` accidentally let a compromised DB initiate `SYN` to `8443` on App? (c) When would you pick `ESG` over `BD-per-tier EPG` (`DOC_RELEASE_DEPENDENT`)?'
      }
    },
    {
      title: 'Проєкт 75: Трирівневий корпоративний застосунок (`AP-ERP-3TIER` Web / App / DB)',
      roleFocus: 'Архітектор безпеки й політик ACI · Симетрія контрактів, stateless-фільтри та бюджет TCAM',
      businessDrivers:
        'Розділити монолітний стек ERP EuroForge (нині всі ВМ і БД в одному плоскому VLAN `/22` без міжрівневої фільтрації) на детермінований профіль `AP-ERP-3TIER` у `TEN-PRODUCTION` / `VRF-PROD` (`Enforced`), заблокувавши прямий рух Web→DB і зберігши помірне споживання TCAM на листах.',
      requirements: [
        'Оцінка варіантів: порівняти (a) один спільний `BD` + `uSeg`, (b) окремі BD на рівень (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) з `EPG-WEB`/`APP`/`DB` та (c) селекторні `ESG` (`DOC_RELEASE_DEPENDENT`).',
        'Модель обʼєктів, прапорці BD та підмережі: задати `BD-WEB-101` (`10.101.1.1/24`, `public`), `BD-APP-102` (`10.102.1.1/24`, `private`), `BD-DB-103` (`10.103.1.1/24`, `private`) з `unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off` і виділенням `sclass` (`pcTag`).',
        'Механіка контрактів і реальність TCAM: створити `CON-WEB-TO-APP` (`TCP/8443`) і `CON-APP-TO-DB` (`TCP/5432`) у межах `context`, врахувавши stateless-природу `vzFilter` і зворотне правило `tcpRules=est` (без відкриття `SYN` назад), та перевірити ризик `vzAny`.',
        'Етапи впровадження, пілот і відкат: аудит у `unenforced`, базовий знімок `policy-cam`, перехід у `enforced` на тестовій трійці, пороги дропів `actrlRule` і швидкий відкат.'
      ],
      constraints: [
        'Жорстка латеральна ізоляція: `EPG-WEB` не має жодного прямого контракту або `Preferred Group` до `EPG-DB`.',
        'Точність stateless-фільтрів: стандартний лист у `actrlRule` TCAM не є stateful-файрволом — потрібні або асиметричні правила з `tcpRules=est`, або Service Graph NGFW.',
        'Чесність доказів: виводи `show zoning-rule` і `policy-cam` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Дерево MIT `AP-ERP-3TIER` + порівняння `Multi-BD` / `uSeg` / `ESG`.',
        'Матриця контрактів/фільтрів (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry` + `est`) і таблиця прапорців `BD`.',
        'План переходу `unenforced` -> `enforced`, верифікація `zoning-rule` та процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Компроміси BD/EPG проти uSeg/ESG та модель обʼєктів', weight: 25, expectation: 'Коректно налаштовує `BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `public`/`private` і `proxy`/`arp-flood=off`.' },
        { criterion: 'Семантика контрактів і точність stateless-фільтрів', weight: 25, expectation: 'Будує `CON-WEB-TO-APP` (`8443`) та `CON-APP-TO-DB` (`5432`) зі зворотним `tcpRules=est` і блокує Web→DB.' },
        { criterion: 'Бюджет TCAM, масштаб і локалізація відмов', weight: 25, expectation: 'Оцінює розростання правил (`consumers × providers × entries`) і контролює `sclass`.' },
        { criterion: 'Пілот переходу в Enforced, зупинка й захист', weight: 25, expectation: 'Використовує аудит у `unenforced`, перевіряє `show zoning-rule` і пояснює `apply-both` vs `one-way`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Створити `BD-WEB-101` (`public`), `BD-APP-102` (`private`) та `BD-DB-103` (`private`) у `TEN-PRODUCTION / VRF-PROD` (`Enforced`). Налаштувати `CON-WEB-TO-APP` (`TCP/8443` + зворотний `src-port 8443` із `tcpRules=est`) і `CON-APP-TO-DB` (`TCP/5432` + зворотний `src-port 5432` із `tcpRules=est`) без `Apply Both Directions`, щоб БД не могла ініціювати `SYN` до App чи Web.',
        addressingMatrix: [
          'Web: `BD-WEB-101` (`10.101.1.1/24`, `public`, `proxy`, `arp-flood=off`) -> `EPG-WEB` (`vlan-101`, `sclass 16386`)',
          'App: `BD-APP-102` (`10.102.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-APP` (`vlan-102`, `sclass 16387`)',
          'DB: `BD-DB-103` (`10.103.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-DB` (`vlan-103`, `sclass 16388`)',
          'Контракти: `CON-WEB-TO-APP` (`TCP/8443` + `est`), `CON-APP-TO-DB` (`TCP/5432` + `est`), `Web -> DB` відсутній (`implicit deny`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show zoning-rule scope <VRF-PROD-vni>` показує дозволи `16386->16387 (8443)` і `16387->16388 (5432)` плюс `est`, без правил між `16386` і `16388`.\n' +
          '2. Бізнес-перевірка: Web→App `8443` і App→DB `5432` працюють, а `Web -> 10.103.1.20:5432` падає в `implicit drop`.\n' +
          '3. Критерії зупинки та відкат: зупинка при появі дропів критичного моніторингу/AD в `actrlRule`. Миттєвий відкат (<30 с): перевести `VRF-PROD` в `unenforced` або прикріпити аварійний контракт `vzAny`.\n' +
          '4. Питання захисту: (a) Чому односторонній фільтр без `tcpRules=est` рве відповіді? (b) Як `apply-both-directions` дозволяє зламаній БД слати `SYN`? (c) Коли варто обрати `ESG` (`DOC_RELEASE_DEPENDENT`)?'
      }
    },
    {
      title: 'Projekt 75: Aplikacja trójwarstwowa (`AP-ERP-3TIER` Web / App / DB Zero-Trust)',
      roleFocus: 'Architekt Bezpieczeństwa i Polityk ACI · Symetria kontraktów, bezstanowe filtry i budżet TCAM',
      businessDrivers:
        'Rozbij monolityczny stos ERP EuroForge (obecnie wszystkie VM i bazy DB w jednym płaskim VLAN `/22` bez filtracji między warstwami) na deterministyczny profil `AP-ERP-3TIER` w `TEN-PRODUCTION` / `VRF-PROD` (`Enforced`), blokując ruch boczny Web→DB przy zachowaniu niskiego zużycia TCAM na leafach.',
      requirements: [
        'Ocena opcji: porównaj (a) jeden wspólny `BD` + `uSeg`, (b) osobne BD na warstwę (`BD-WEB-101`, `BD-APP-102`, `BD-DB-103`) z `EPG-WEB`/`APP`/`DB` oraz (c) selektorowe `ESG` (`DOC_RELEASE_DEPENDENT`).',
        'Model obiektów, flagi BD i podsieci: przypisz `BD-WEB-101` (`10.101.1.1/24`, `public`), `BD-APP-102` (`10.102.1.1/24`, `private`), `BD-DB-103` (`10.103.1.1/24`, `private`) z `unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off` i przydziałem `sclass` (`pcTag`).',
        'Mechanika kontraktów i bezstanowy TCAM: utwórz `CON-WEB-TO-APP` (`TCP/8443`) i `CON-APP-TO-DB` (`TCP/5432`) w zakresie `context`, uwzględniając bezstanowe reguły `vzFilter` z powrotem `tcpRules=est` (bez otwierania `SYN` w drugą stronę) i ryzyka `vzAny`.',
        'Etapy wdrożenia, pilotaż i wycofanie: audyt w `unenforced`, punkt odniesienia `policy-cam`, przełączenie na `enforced` na trójce pilotażowej, progi dropów `actrlRule` i szybki rollback.'
      ],
      constraints: [
        'Ścisła izolacja boczna: `EPG-WEB` nie ma żadnego bezpośredniego kontraktu ani `Preferred Group` do `EPG-DB`.',
        'Realizm bezstanowych filtrów: standardowy `actrlRule` w TCAM leafa nie śledzi stanu połączeń — konieczne są asymetryczne reguły z `tcpRules=est` lub Service Graph NGFW.',
        'Uczciwość dowodów: wyniki `show zoning-rule` i `policy-cam` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Drzewo MIT `AP-ERP-3TIER` + porównanie `Multi-BD` / `uSeg` / `ESG`.',
        'Macierz kontraktów/filtrów (`vzBrCP` -> `vzSubj` -> `vzFilter` -> `vzEntry` + `est`) i tabela flag `BD`.',
        'Plan przejścia `unenforced` -> `enforced`, weryfikacja `zoning-rule` oraz procedura wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Kompromisy BD/EPG vs uSeg/ESG i model obiektów', weight: 25, expectation: 'Poprawnie konfiguruje `BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `public`/`private` i `proxy`/`arp-flood=off`.' },
        { criterion: 'Semantyka kontraktów i bezstanowe filtry', weight: 25, expectation: 'Modeluje `CON-WEB-TO-APP` (`8443`) i `CON-APP-TO-DB` (`5432`) z powrotem `tcpRules=est` bez ścieżki Web→DB.' },
        { criterion: 'Budżet TCAM, skalowanie i kontrola awarii', weight: 25, expectation: 'Szacuje mnożenie reguł (`consumers × providers × entries`) i weryfikuje `sclass`.' },
        { criterion: 'Pilotaż Enforced, przerwanie i obrona', weight: 25, expectation: 'Stosuje etap `unenforced`, analizuje `show zoning-rule` i wyjaśnia `apply-both` vs `one-way`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Utwórz `BD-WEB-101` (`public`), `BD-APP-102` (`private`) i `BD-DB-103` (`private`) w `TEN-PRODUCTION / VRF-PROD` (`Enforced`). Skonfiguruj `CON-WEB-TO-APP` (`TCP/8443` + zwrot `src-port 8443` z `tcpRules=est`) oraz `CON-APP-TO-DB` (`TCP/5432` + zwrot `src-port 5432` z `tcpRules=est`) z wyłączonym `Apply Both Directions`, aby baza DB nie mogła inicjować `SYN` do warstw App ani Web.',
        addressingMatrix: [
          'Web: `BD-WEB-101` (`10.101.1.1/24`, `public`, `proxy`, `arp-flood=off`) -> `EPG-WEB` (`vlan-101`, `sclass 16386`)',
          'App: `BD-APP-102` (`10.102.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-APP` (`vlan-102`, `sclass 16387`)',
          'DB: `BD-DB-103` (`10.103.1.1/24`, `private`, `proxy`, `arp-flood=off`) -> `EPG-DB` (`vlan-103`, `sclass 16388`)',
          'Kontrakty: `CON-WEB-TO-APP` (`TCP/8443` + `est`), `CON-APP-TO-DB` (`TCP/5432` + `est`), brak `Web -> DB` (`implicit deny`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show zoning-rule scope <VRF-PROD-vni>` zawiera jawne reguły `16386->16387 (8443)` i `16387->16388 (5432)` z `est` oraz zero reguł między `16386` a `16388`.\n' +
          '2. Weryfikacja biznesowa: Web→App `8443` i App→DB `5432` działają, a `Web -> 10.103.1.20:5432` trafia w `implicit drop`.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy dropach monitoringu/AD w `actrlRule`. Szybkie wycofanie (<30 s): przełączenie `VRF-PROD` na `unenforced` lub tymczasowy kontrakt awaryjny `vzAny`.\n' +
          '4. Pytania obrony: (a) Czemu jednokierunkowy filtr bez `tcpRules=est` zrywa odpowiedzi? (b) Jak `apply-both-directions` pozwala przejętej bazie DB wysłać `SYN`? (c) Kiedy wybrać `ESG` (`DOC_RELEASE_DEPENDENT`)?'
      }
    }
  );

  // #76: Shared Services Tenant Architecture
  regArch(
    {
      id: 'arch-aci-shared-services',
      title: 'Capstone 76: Shared Services Architecture (`TEN-SHARED` vs `common` for DNS/AD/NTP)',
      roleFocus: 'ACI Multi-VRF Architect · Inter-VRF Route Leaking, Global Contracts & Transitive Leak Prevention',
      businessDrivers:
        'Provide centralized EuroForge Active Directory (`10.90.0.88`), DNS (`10.90.0.53`), and NTP/SIEM infrastructure to both `TEN-PRODUCTION` (`VRF-PROD`) and `TEN-DEVELOPMENT` (`VRF-DEV`) without allowing `TEN-DEVELOPMENT` workloads to transitively route into `TEN-PRODUCTION` or silently inherit `common` tenant blast radius.',
      requirements: [
        'Tenant Placement Trade-Off (`TEN-SHARED` vs `common`): Contrast (a) placing shared services in built-in `common/default` VRF, (b) placing shared services in `common` with a dedicated `VRF-SHARED`, and (c) isolating them in an explicit `TEN-SHARED` (`VRF-SHARED`) exported via `global`-scoped contracts. Recommend `TEN-SHARED` (or `common` + dedicated `VRF-SHARED` with explicit RBAC) to block accidental `common` inheritance.',
        'Inter-VRF Route-Leaking Mechanics: Configure `BD-SHARED-DNS-AD` (`10.90.0.1/24`) with `shared` + `public` flags (or subnet directly under Provider `EPG-SHARED-DNS-AD`), mark consumer subnets (`10.101.1.0/24`, `10.102.1.0/24`, `10.201.1.0/24`) with `shared` flag, and bind `CON-SHARED-DNS-AD` (`global` scope, `UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`) exported from `TEN-SHARED` and consumed via `vzRsConsIf` in `TEN-PRODUCTION` and `TEN-DEVELOPMENT`.',
        'Anti-Transit & TCAM Scoping: Verify that inter-VRF route leaking is strictly spoke-to-hub (`VRF-PROD <-> VRF-SHARED` and `VRF-DEV <-> VRF-SHARED`)—confirming zero `VRF-PROD <-> VRF-DEV` routes in leaf RIB (`show ip route vrf VRF-DEV`) and sizing `sclass` global-range (`< 16384`) reservations.',
        'Phased Cutover, Prechecks & Rollback: Stage `TEN-SHARED` pilot with `TEN-DEVELOPMENT` first, verify `actrlRule` + `ip route vrf` leak tables on `Node 111–114`, define abort criteria if `VRF-DEV` sees any `10.101–104` prefix, and document contract-interface rollback.'
      ],
      constraints: [
        'Zero Transitive VRF Bridging: `VRF-DEV` must never learn `10.101.0.0/16–10.104.0.0/16` via `VRF-SHARED`.',
        'Global `sclass` Discipline: Provider EPG (`EPG-SHARED-DNS-AD`) and exported shared-services contracts must use `global` scope (`vzBrCP` scope=`global`) and global `pcTag` allocation so zoning rules program correctly across VRFs.',
        'Evidence Honesty: All `show ip route vrf` and `show zoning-rule` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Shared Services Design Memo (`TEN-SHARED` vs `common/default` Risk Comparison).',
        'Inter-VRF Subnet Flag & Contract Export (`vzCPIf` / `vzRsConsIf`) Mapping Table.',
        'Spoke-Isolation Verification Checklist, Abort Thresholds & Defense Q&A.'
      ],
      gradingRubric: [
        { criterion: 'TEN-SHARED vs common Blast-Radius Rationale', weight: 25, expectation: 'Clearly explains why `common/default` risks unintentional cross-tenant visibility and why explicit `VRF-SHARED` + RBAC wins.' },
        { criterion: 'Inter-VRF Route Leak Flag & Contract Mechanics', weight: 25, expectation: 'Requires `shared` flag on BOTH provider and consumer subnets, `global` contract scope, and `vzCPIf` (`Contract Interface`) consumption.' },
        { criterion: 'Non-Transitive Routing & Global pcTag Awareness', weight: 25, expectation: 'Proves `VRF-DEV` learns only `10.90.0.0/24` (not `VRF-PROD`) and accounts for global `sclass` TCAM programming.' },
        { criterion: 'Pilot Staging, Abort Criteria, Rollback & Defense', weight: 25, expectation: 'Pilots `VRF-DEV` before `VRF-PROD`, tests negative `PROD<->DEV` ping, and provides crisp `vzRsConsIf` rollback.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `TEN-SHARED` containing `VRF-SHARED` (`Enforced`), `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared + public`), and `AP-CORE-SERVICES / EPG-SHARED-DNS-AD` (`10.90.0.53` DNS, `10.90.0.88` AD). Export `CON-SHARED-DNS-AD` (`scope: global`, `UDP/TCP 53`, `TCP 389/636`) to `TEN-PRODUCTION` and `TEN-DEVELOPMENT` as Contract Interfaces (`vzCPIf`), while setting the `shared` scope flag on consumer BD subnets (`10.101–104.1.1/24`, `10.201.1.1/24`). Because ACI leaks routes strictly between provider and consumer of the shared contract, `VRF-PROD` and `VRF-DEV` each learn `10.90.0.0/24`, `VRF-SHARED` learns both spoke subnets, and `VRF-PROD` vs `VRF-DEV` remain completely isolated.',
        addressingMatrix: [
          'Provider Tenant: `TEN-SHARED` / `VRF-SHARED` (`Enforced`) / `BD-SHARED-DNS-AD` (`10.90.0.1/24`, flags: `shared, public`)',
          'Provider EPG & Hosts: `AP-CORE-SERVICES / EPG-SHARED-DNS-AD` (`10.90.0.53` DNS, `10.90.0.88` AD, `global pcTag`)',
          'Exported Contract: `CON-SHARED-DNS-AD` (`scope: global`, `UDP/53, TCP/53, TCP/389, TCP/636`) -> `vzCPIf` imported as `vzRsConsIf` in `TEN-PRODUCTION` & `TEN-DEVELOPMENT`',
          'Consumer Subnets (`shared` flag required): `10.101–104.1.1/24` (`VRF-PROD`), `10.201.1.1/24` (`VRF-DEV`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` shows `10.90.0.0/24` via `VRF-SHARED` and ZERO `10.101.0.0/16–10.104.0.0/16` routes; verify `TEN-SHARED:VRF-SHARED` shows both `10.101–104` and `10.201` routes.\n' +
          '2. Business Verification: `EPG-DEV-APP` resolves DNS (`10.90.0.53`) and binds LDAPS (`10.90.0.88:636`) cleanly while `10.201.1.10 -> 10.101.1.10` fails.\n' +
          '3. Abort Criteria & Rollback: Abort immediately if any `VRF-PROD` prefix appears in `VRF-DEV` RIB or if AD/DNS queries fail across leaf nodes where provider/consumer EPGs are not co-located. Rollback: detach `vzRsConsIf` from `EPG-DEV-APP` / `EPG-WEB` (`<30 sec`).\n' +
          '4. Defense Questions: (a) Why do routes fail to leak if `shared` is enabled on `BD-SHARED-DNS-AD` but omitted on `BD-DEV-201`? (b) Why does `scope: context` silently fail for inter-VRF contracts? (c) What happens if two consumer VRFs share an overlapping `10.201.1.0/24` subnet when consuming `TEN-SHARED`?'
      }
    },
    {
      title: 'Проєкт 76: Архітектура спільних сервісів (`TEN-SHARED` проти `common` для DNS/AD/NTP)',
      roleFocus: 'Архітектор Multi-VRF ACI · Між-VRF маршрутизація (route leaking), глобальні контракти та анти-транзит',
      businessDrivers:
        'Надати централізовані сервіси EuroForge Active Directory (`10.90.0.88`), DNS (`10.90.0.53`) та NTP/SIEM одночасно для `TEN-PRODUCTION` (`VRF-PROD`) і `TEN-DEVELOPMENT` (`VRF-DEV`) без ризику транзитної маршрутизації між DEV та PROD або небажаного наслідування з тенанта `common`.',
      requirements: [
        'Вибір розміщення (`TEN-SHARED` проти `common`): порівняти (a) `common/default`, (b) `common` з окремим `VRF-SHARED` і (c) виділений `TEN-SHARED` (`VRF-SHARED`) з експортом контрактів `global`. Рекомендувати `TEN-SHARED` для чітких меж RBAC.',
        'Механіка inter-VRF route leaking: налаштувати `BD-SHARED-DNS-AD` (`10.90.0.1/24`) із прапорцями `shared + public`, виставити прапорець `shared` на підмережах споживачів (`10.101–104.1.1/24`, `10.201.1.1/24`) й експортувати `CON-SHARED-DNS-AD` (`global`, `53/389/636`) через `vzCPIf`/`vzRsConsIf`.',
        'Контроль анти-транзиту та TCAM: переконатися, що витік іде виключно зірка-до-хабу (`VRF-PROD <-> VRF-SHARED` та `VRF-DEV <-> VRF-SHARED`), а `VRF-DEV` не бачить жодного префікса `VRF-PROD`, і врахувати глобальні `sclass` (`< 16384`).',
        'Поетапне впровадження та відкат: пілот спершу на `TEN-DEVELOPMENT`, перевірка `show ip route vrf` на листах `111–114`, критерій зупинки при витоку префіксів та миттєве відʼєднання `vzRsConsIf`.'
      ],
      constraints: [
        'Нуль транзитного зʼєднання VRF: `VRF-DEV` не може вивчати `10.101.0.0/16–10.104.0.0/16` через `VRF-SHARED`.',
        'Дисципліна глобальних `sclass`: провайдерський EPG і контракт повинні мати область `global` для коректної генерації правил TCAM між VRF.',
        'Чесність доказів: усі виводи `show ip route vrf` і `show zoning-rule` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Архітектурна записка (`TEN-SHARED` проти `common/default`).',
        'Таблиця прапорців підмереж і експорту контрактів (`vzCPIf` / `vzRsConsIf`).',
        'Чекліст ізоляції променів, пороги зупинки та питання захисту.'
      ],
      gradingRubric: [
        { criterion: 'Аргументація вибору TEN-SHARED проти common', weight: 25, expectation: 'Пояснює небезпеку випадкового наслідування з `common/default` і перевагу явного `TEN-SHARED` + RBAC.' },
        { criterion: 'Прапорці route leaking та глобальні контракти', weight: 25, expectation: 'Вимагає прапорця `shared` з обох боків, scope `global` та інтерфейсу `vzCPIf`.' },
        { criterion: 'Нетранзитивна маршрутизація й глобальні pcTag', weight: 25, expectation: 'Доводить відсутність маршрутів `VRF-PROD` у `VRF-DEV` та пояснює глобальні `sclass`.' },
        { criterion: 'Пілот, зупинка, відкат і захист', weight: 25, expectation: 'Запускає пілот у `VRF-DEV` перед `VRF-PROD`, тестує блок `PROD<->DEV` і відкочує `vzRsConsIf`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `TEN-SHARED` (`VRF-SHARED` `Enforced`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`, `EPG-SHARED-DNS-AD` `10.90.0.53`/`.88`). Експортувати `CON-SHARED-DNS-AD` (`global`) через `vzCPIf` до `TEN-PRODUCTION` і `TEN-DEVELOPMENT` із прапорцем `shared` на споживацьких підмережах. Витік працює суворо між провайдером і споживачем, залишаючи `VRF-PROD` та `VRF-DEV` повністю ізольованими.',
        addressingMatrix: [
          'Провайдер: `TEN-SHARED` / `VRF-SHARED` (`Enforced`) / `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared, public`)',
          'Сервіси: `EPG-SHARED-DNS-AD` (`10.90.0.53` DNS, `10.90.0.88` AD, `global pcTag`)',
          'Контракт: `CON-SHARED-DNS-AD` (`scope: global`, `UDP/TCP 53`, `TCP 389/636`) -> `vzCPIf` -> `vzRsConsIf`',
          'Підмережі споживачів (`shared`): `10.101–104.1.1/24` (`VRF-PROD`), `10.201.1.1/24` (`VRF-DEV`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` містить `10.90.0.0/24` без жодного `10.101–104`.\n' +
          '2. Бізнес-перевірка: `EPG-DEV-APP` резолвить DNS `10.90.0.53` та проходить LDAPS `10.90.0.88:636`, а `10.201.1.10 -> 10.101.1.10` блокується.\n' +
          '3. Критерії зупинки та відкат: зупинка при появі префікса `VRF-PROD` у `VRF-DEV` або збої AD/DNS. Відкат — відʼєднання `vzRsConsIf` (<30 с).\n' +
          '4. Питання захисту: (a) Чому не працює витік, якщо `shared` стоїть лише на `BD-SHARED-DNS-AD`? (b) Чому `scope: context` не працює між VRF? (c) Що станеться при перетині IP двох споживачів (`10.201.1.0/24`)?'
      }
    },
    {
      title: 'Projekt 76: Architektura Usług Wspólnych (`TEN-SHARED` vs `common` dla DNS/AD/NTP)',
      roleFocus: 'Architekt Multi-VRF ACI · Route leaking między VRF, kontrakty globalne i zapobieganie tranzytowi',
      businessDrivers:
        'Udostępnij centralne usługi EuroForge Active Directory (`10.90.0.88`), DNS (`10.90.0.53`) i NTP/SIEM jednocześnie dla `TEN-PRODUCTION` (`VRF-PROD`) oraz `TEN-DEVELOPMENT` (`VRF-DEV`), uniemożliwiając ruch tranzytowy z DEV do PROD i przypadkowe dziedziczenie obiektów z tenanta `common`.',
      requirements: [
        'Wybór lokalizacji (`TEN-SHARED` vs `common`): porównaj (a) `common/default`, (b) `common` z osobnym `VRF-SHARED` oraz (c) dedykowany `TEN-SHARED` (`VRF-SHARED`) z eksportem kontraktów `global`. Zarekomenduj `TEN-SHARED` dla czystych granic RBAC.',
        'Mechanika inter-VRF route leaking: skonfiguruj `BD-SHARED-DNS-AD` (`10.90.0.1/24`) z flagami `shared + public`, dodaj flagę `shared` na podsieciach konsumentów (`10.101–104.1.1/24`, `10.201.1.1/24`) i wyeksportuj `CON-SHARED-DNS-AD` (`global`, `53/389/636`) przez `vzCPIf`/`vzRsConsIf`.',
        'Ochrona antytranzytowa i budżet TCAM: potwierdź wyciek tras wyłącznie w topologii hub-and-spoke (`VRF-PROD <-> VRF-SHARED` i `VRF-DEV <-> VRF-SHARED`) bez prefiksów PROD w `VRF-DEV` oraz uwzględnij globalne `sclass` (`< 16384`).',
        'Wdrożenie etapowe i wycofanie: pilotaż na `TEN-DEVELOPMENT`, audyt `show ip route vrf` na leafach `111–114`, próg przerwania przy wycieku tras i natychmiastowe odpięcie `vzRsConsIf`.'
      ],
      constraints: [
        'Zero mostkowania tranzytowego VRF: `VRF-DEV` nigdy nie może uczyć się `10.101.0.0/16–10.104.0.0/16` przez `VRF-SHARED`.',
        'Dyscyplina globalnych `sclass`: EPG dostawcy i kontrakt muszą mieć zakres `global`, aby TCAM poprawnie zaprogramował reguły między VRF.',
        'Uczciwość dowodów: wydruki `show ip route vrf` i `show zoning-rule` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Notatka architektoniczna (`TEN-SHARED` vs `common/default`).',
        'Tabela flag podsieci i eksportu kontraktów (`vzCPIf` / `vzRsConsIf`).',
        'Lista kontrolna izolacji, progi przerwania i obrona.'
      ],
      gradingRubric: [
        { criterion: 'Uzasadnienie TEN-SHARED vs common', weight: 25, expectation: 'Wyjaśnia ryzyko niezamierzonego dziedziczenia z `common/default` oraz przewagę jawnego `TEN-SHARED` + RBAC.' },
        { criterion: 'Flagi route leaking i kontrakty globalne', weight: 25, expectation: 'Wymaga flagi `shared` po obu stronach, zakresu `global` i interfejsu `vzCPIf`.' },
        { criterion: 'Brak tranzytu i świadomość globalnych pcTag', weight: 25, expectation: 'Dowodzi braku tras `VRF-PROD` w `VRF-DEV` i opisuje globalne `sclass`.' },
        { criterion: 'Pilotaż, przerwanie, wycofanie i obrona', weight: 25, expectation: 'Testuje `VRF-DEV` przed `VRF-PROD`, weryfikuje blokadę `PROD<->DEV` i cofa przez `vzRsConsIf`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `TEN-SHARED` (`VRF-SHARED` `Enforced`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`, `EPG-SHARED-DNS-AD` `10.90.0.53`/`.88`). Wyeksportuj `CON-SHARED-DNS-AD` (`global`) przez `vzCPIf` do `TEN-PRODUCTION` i `TEN-DEVELOPMENT` z flagą `shared` na podsieciach konsumentów. Trasy wyciekają wyłącznie między dostawcą a konsumentem kontraktu, utrzymując pełną izolację `VRF-PROD` i `VRF-DEV`.',
        addressingMatrix: [
          'Dostawca: `TEN-SHARED` / `VRF-SHARED` (`Enforced`) / `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared, public`)',
          'Usługi: `EPG-SHARED-DNS-AD` (`10.90.0.53` DNS, `10.90.0.88` AD, `global pcTag`)',
          'Kontrakt: `CON-SHARED-DNS-AD` (`scope: global`, `UDP/TCP 53`, `TCP 389/636`) -> `vzCPIf` -> `vzRsConsIf`',
          'Podsieci konsumentów (`shared`): `10.101–104.1.1/24` (`VRF-PROD`), `10.201.1.1/24` (`VRF-DEV`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show ip route vrf TEN-DEVELOPMENT:VRF-DEV` zawiera `10.90.0.0/24` bez żadnych tras `10.101–104`.\n' +
          '2. Weryfikacja biznesowa: `EPG-DEV-APP` odpytuje DNS `10.90.0.53` i LDAPS `10.90.0.88:636`, a ruch `10.201.1.10 -> 10.101.1.10` jest blokowany.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy pojawieniu się prefiksu `VRF-PROD` w `VRF-DEV` lub awarii DNS/AD. Wycofanie — odpięcie `vzRsConsIf` (<30 s).\n' +
          '4. Pytania obrony: (a) Czemu trasy nie wyciekają, jeśli `shared` jest tylko na `BD-SHARED-DNS-AD`? (b) Dlaczego `scope: context` nie zadziała między VRF? (c) Co się stanie przy nakładających się adresach `10.201.1.0/24` dwóch konsumentów?'
      }
    }
  );

  // #77: Multi-Tenant Segmentation
  regArch(
    {
      id: 'arch-aci-multi-tenant',
      title: 'Capstone 77: Multi-Tenant Segmentation (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED` + RBAC)',
      roleFocus: 'Enterprise ACI Governance Architect · Security Domains, Tenant vs VRF Boundaries, Overlapping IPs & Audit',
      businessDrivers:
        'Separate EuroForge Production ERP (`TEN-PRODUCTION`), Developer Sandbox (`TEN-DEVELOPMENT`, where devs occasionally clone RFC 1918 test IPs), and Core Infrastructure (`TEN-SHARED`) on one shared `DC-ALPHA` fabric, enforcing delegated RBAC administration so DevOps engineers can manage `TEN-DEVELOPMENT` without seeing or breaking `TEN-PRODUCTION` or physical `Fabric Access Policies`.',
      requirements: [
        'Multi-Tenant vs Multi-VRF Design Trade-Off: Compare (a) one monolithic tenant with 3 VRFs vs (b) 3 explicit tenants (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) mapped to distinct APIC `Security Domains` (`DOM-PROD`, `DOM-DEV`, `DOM-SHARED`) and TACACS+ AV-pair roles.',
        'Addressing, Overlapping IP Safety & Shared Access: Allocate non-overlapping production (`10.101–104.1.1/24`) and dev (`10.201.1.1/24`) subnets for standard operation while demonstrating how separate `fvCtx` VNIs safely contain cloned test `10.101.1.0/24` sandboxes ONLY if kept strictly non-leaked from `VRF-SHARED` and `L3OUT-WAN-BGP`.',
        'Domain Consumption & Blast-Radius Guardrails: Restrict `TEN-DEVELOPMENT` to consume only `PHYS-DOM-DEV` / `VMM-DOM-DEV` (preventing devs from binding ports on `ALPHA-BL-105/106` or stealing production VLAN `101–104`), and prohibit `vzAny` wildcard contracts in `TEN-PRODUCTION`.',
        'Rollout Phases, RBAC Audit, Abort & Rollback: Stage `Security Domains` + TACACS+ read-only dry run before granting `write` permissions to DevOps, validate cross-tenant fault isolation (`aaaModLR` audit logs), and define role-revocation rollback.'
      ],
      constraints: [
        'Strict RBAC Separation: `DOM-DEV` engineers must hold `read-only` or zero visibility into `TEN-PRODUCTION` and `infra`/`fabric` policies.',
        'Overlapping-IP Guardrail: Any cloned sandbox subnet overlapping `VRF-PROD` (`10.101–104`) must NEVER enable `shared` or `public` subnet scope.',
        'Evidence Honesty: All `aaaModLR`, RBAC token, and `zoning-rule` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Multi-Tenant Governance Blueprint (`Security Domains` + TACACS+ Role Matrix + Domain-to-Tenant Mapping).',
        'Tenant/VRF/VLAN/IP Isolation Matrix (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`).',
        'RBAC Dry-Run Verification Plan, Overlapping-IP Prevention Policy & Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'Tenant vs VRF Boundaries & Security Domain RBAC', weight: 25, expectation: 'Maps `DOM-PROD`/`DOM-DEV`/`DOM-SHARED` cleanly to TACACS+ roles and keeps `access`/`infra` restricted to NetOps.' },
        { criterion: 'VLAN Pool & Domain Delegation Safety', weight: 25, expectation: 'Separates `PHYS-DOM-DEV` (`vlan 201-250`) from `PHYS-DOM-PROD` (`vlan 101-120`) so DevOps cannot hijack prod VLANs.' },
        { criterion: 'Overlapping-IP & Shared-Services Containment', weight: 25, expectation: 'Explains `fvCtx` VXLAN VNI isolation and enforces `private`-only rule on any overlapping clone VRF.' },
        { criterion: 'Audit Logging, Abort Criteria & Rollback', weight: 25, expectation: 'Uses `aaaModLR` audit checks, blocks unauthorized domain bindings, and revokes TACACS+ write scope cleanly.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy three explicit tenants—`TEN-PRODUCTION` (`DOM-PROD`), `TEN-DEVELOPMENT` (`DOM-DEV`), and `TEN-SHARED` (`DOM-SHARED`)—with TACACS+ `cisco-av-pair` mapping NetOps to `all` + `admin` and DevOps strictly to `DOM-DEV` (`tenant-admin` limited to `TEN-DEVELOPMENT`). Bind `TEN-DEVELOPMENT` only to `PHYS-DOM-DEV` (`VP-DEV-201-250`) and `VMM-DOM-DEV` (`VP-VMM-DEV-1200-1249`), denying `TEN-DEVELOPMENT` access to `AEP-PROD-SERVERS` or `L3DOM-WAN-BGP`. Any cloned sandbox reusing prod IPs goes in an isolated `VRF-DEV-CLONE` with zero `shared`/`public` subnets and zero `L3Out` association.',
        addressingMatrix: [
          '`TEN-PRODUCTION` (`DOM-PROD`): `VRF-PROD` (`Enforced`), `10.101–104.1.1/24`, `PHYS-DOM-PROD` (`vlan 101-120`), `VMM-DOM-VMWARE` (`1100-1199`)',
          '`TEN-DEVELOPMENT` (`DOM-DEV`): `VRF-DEV` (`Enforced`), `10.201.1.1/24`, `PHYS-DOM-DEV` (`vlan 201-250`), `CON-SHARED-DNS-AD` consumer only',
          '`TEN-SHARED` (`DOM-SHARED`): `VRF-SHARED` (`Enforced`), `10.90.0.1/24` (`shared, public`), NetOps-owned',
          'RBAC Matrix: `NetOps -> all (admin)`, `DevOps -> DOM-DEV (tenant-admin)`, `SecOps -> all (read-all)`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Authenticate as a test `DevOps` TACACS+ user; confirm APIC REST `POST` to `uni/tn-TEN-PRODUCTION` returns `403 Forbidden` while `uni/tn-TEN-DEVELOPMENT/ap-AP-DEV-SANDBOX` succeeds.\n' +
          '2. Business Verification: Confirm `EPG-DEV-APP` (`vlan-201`) resolves DNS via `TEN-SHARED` while attempts by DevOps to attach `vlan-101` or `L3OUT-WAN-BGP` are rejected by Security Domain / VLAN pool bounds.\n' +
          '3. Abort Criteria & Rollback: Abort if `DevOps` role sees `TEN-PRODUCTION` write controls, if a VLAN pool overlaps across `DOM-DEV` and `DOM-PROD`, or if `VRF-DEV-CLONE` advertises duplicate IPs into `VRF-SHARED`. Rollback: strip `DOM-DEV` write role in TACACS+/APIC (`<1 min`) and revert via `configSnapshot`.\n' +
          '4. Defense Questions: (a) Why are `Security Domains` mandatory in addition to `Tenants` for real delegation? (b) What happens in ACI if two tenants bind the same `encap vlan-101` on the same physical interface without `per-port VLAN` (`Local Scope`)? (c) How do you prevent a DevOps engineer from deleting a shared `AEP`?'
      }
    },
    {
      title: 'Проєкт 77: Мультитенантна сегментація (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED` + RBAC)',
      roleFocus: 'Архітектор управління ACI · Security Domains, межі Tenant vs VRF, перетин IP та аудит',
      businessDrivers:
        'Розділити продакшн ERP EuroForge (`TEN-PRODUCTION`), пісочницю розробників (`TEN-DEVELOPMENT`, де інколи клонують тестові IP) і спільну інфраструктуру (`TEN-SHARED`) на спільній фабриці `DC-ALPHA` з делегуванням RBAC, щоб DevOps керували лише `TEN-DEVELOPMENT` без доступу до `TEN-PRODUCTION` або `Access Policies`.',
      requirements: [
        'Компроміс Multi-Tenant проти Multi-VRF: порівняти (a) один тенант із 3 VRF та (b) 3 окремі тенанти (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) зі своїми `Security Domains` (`DOM-PROD`, `DOM-DEV`, `DOM-SHARED`) і ролями TACACS+.',
        'Адресація, безпека перетину IP і спільний доступ: виділити неунікальні тестові клони в окремий `VRF-DEV-CLONE` без `shared`/`public` прапорців і без `L3Out`, залишивши стандартні `10.101–104` та `10.201` розділеними.',
        'Делегування доменів та обмеження радіусу ураження: дозволити `TEN-DEVELOPMENT` лише `PHYS-DOM-DEV`/`VMM-DOM-DEV` (заборонивши VLAN `101–104` і порти Border Leaf) і заборонити `vzAny` у `TEN-PRODUCTION`.',
        'Етапи запуску, аудит RBAC і відкат: тест TACACS+ у read-only перед наданням прав запису DevOps, перевірка журналу `aaaModLR` та швидке відкликання ролі.'
      ],
      constraints: [
        'Суворе розділення RBAC: інженери `DOM-DEV` не мають прав запису в `TEN-PRODUCTION` і `infra`/`fabric`.',
        'Запобіжник перетину IP: клоновані підмережі, що збігаються з `VRF-PROD`, ніколи не можуть мати `shared` чи `public` scope.',
        'Чесність доказів: усі виводи `aaaModLR`, TACACS+ та `zoning-rule` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Модель управління Multi-Tenant (`Security Domains` + матриця ролей TACACS+).',
        'Матриця ізоляції Tenant / VRF / VLAN / IP (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`).',
        'План тестування RBAC, політика перетину IP і захист архітектури.'
      ],
      gradingRubric: [
        { criterion: 'Межі Tenant vs VRF і Security Domain RBAC', weight: 25, expectation: 'Чітко привʼязує `DOM-PROD`/`DOM-DEV`/`DOM-SHARED` до TACACS+ і лишає `access`/`infra` за NetOps.' },
        { criterion: 'Безпека делегування VLAN-пулів і доменів', weight: 25, expectation: 'Відділяє `PHYS-DOM-DEV` (`201-250`) від `PHYS-DOM-PROD` (`101-120`), не даючи DevOps захопити робочі VLAN.' },
        { criterion: 'Ізоляція перетину IP і спільних сервісів', weight: 25, expectation: 'Пояснює ізоляцію VXLAN VNI у `fvCtx` і правило `private`-only для клонів.' },
        { criterion: 'Аудит, критерії зупинки та відкат', weight: 25, expectation: 'Використовує аудит `aaaModLR`, блокує несанкціоновані привʼязки й відкликає права TACACS+.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути три тенанти — `TEN-PRODUCTION` (`DOM-PROD`), `TEN-DEVELOPMENT` (`DOM-DEV`) і `TEN-SHARED` (`DOM-SHARED`) — із мапінгом TACACS+ `cisco-av-pair`, де DevOps отримує `tenant-admin` виключно в `DOM-DEV`. Привʼязати `TEN-DEVELOPMENT` тільки до `PHYS-DOM-DEV` (`201-250`) і `VMM-DOM-DEV`, закривши доступ до `AEP-PROD-SERVERS` і `L3DOM-WAN-BGP`. Клоновані IP-стенди ізолювати в `VRF-DEV-CLONE` без `shared`/`public` та без `L3Out`.',
        addressingMatrix: [
          '`TEN-PRODUCTION` (`DOM-PROD`): `VRF-PROD` (`Enforced`), `10.101–104.1.1/24`, `PHYS-DOM-PROD` (`101-120`)',
          '`TEN-DEVELOPMENT` (`DOM-DEV`): `VRF-DEV` (`Enforced`), `10.201.1.1/24`, `PHYS-DOM-DEV` (`201-250`)',
          '`TEN-SHARED` (`DOM-SHARED`): `VRF-SHARED` (`Enforced`), `10.90.0.1/24` (`shared, public`), власник NetOps',
          'RBAC: `NetOps -> all (admin)`, `DevOps -> DOM-DEV (tenant-admin)`, `SecOps -> all (read-all)`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: тестовий користувач `DevOps` отримує `403 Forbidden` при REST `POST` у `uni/tn-TEN-PRODUCTION`, але успішно працює в `TEN-DEVELOPMENT`.\n' +
          '2. Бізнес-перевірка: `EPG-DEV-APP` (`vlan-201`) має DNS через `TEN-SHARED`, а спроба привʼязати `vlan-101` блокується Security Domain.\n' +
          '3. Критерії зупинки та відкат: зупинка при появі прав запису DevOps у `TEN-PRODUCTION` чи перетині пулів VLAN. Відкат — зняття ролі `DOM-DEV` у TACACS+/APIC (<1 хв) і `configSnapshot`.\n' +
          '4. Питання захисту: (a) Навіщо потрібні `Security Domains` поверх `Tenants`? (b) Що станеться при привʼязці одного `vlan-101` різними тенантами на спільному порту без `Local Scope`? (c) Як захистити спільний `AEP` від видалення?'
      }
    },
    {
      title: 'Projekt 77: Segmentacja Multi-Tenant (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED` + RBAC)',
      roleFocus: 'Architekt Zarządzania ACI · Security Domains, granice Tenant vs VRF, nakładanie IP i audyt',
      businessDrivers:
        'Odseparuj produkcyjny ERP EuroForge (`TEN-PRODUCTION`), piaskownicę deweloperską (`TEN-DEVELOPMENT`, gdzie klonuje się testowe IP) oraz infrastrukturę wspólną (`TEN-SHARED`) na jednej fabryce `DC-ALPHA`, wdrażając delegowany RBAC tak, aby DevOps zarządzał tylko `TEN-DEVELOPMENT` bez wglądu w `TEN-PRODUCTION` i `Access Policies`.',
      requirements: [
        'Kompromis Multi-Tenant vs Multi-VRF: porównaj (a) jednego tenanta z 3 VRF oraz (b) 3 odrębnych tenantów (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) z własnymi `Security Domains` (`DOM-PROD`, `DOM-DEV`, `DOM-SHARED`) i rolami TACACS+.',
        'Adresacja, bezpieczeństwo nakładania IP i usługi wspólne: utrzymaj rozłączne `10.101–104` i `10.201`, a ewentualne sklonowane podsieci umieść w `VRF-DEV-CLONE` bez flag `shared`/`public` i bez `L3Out`.',
        'Delegacja domen i ograniczanie skutków awarii: ogranicz `TEN-DEVELOPMENT` do `PHYS-DOM-DEV`/`VMM-DOM-DEV` (blokując VLAN `101–104` i porty Border Leafów) oraz zakaż kontraktów `vzAny` w `TEN-PRODUCTION`.',
        'Fazy wdrożenia, audyt RBAC i wycofanie: test TACACS+ w trybie read-only przed nadaniem zapisu dla DevOps, audyt logów `aaaModLR` oraz szybkie odebranie uprawnień.'
      ],
      constraints: [
        'Ścisła separacja RBAC: inżynierowie `DOM-DEV` nie mogą mieć prawa zapisu w `TEN-PRODUCTION` ani `infra`/`fabric`.',
        'Bezpiecznik nakładających się IP: sklonowana podsieć kolidująca z `VRF-PROD` nie może nigdy mieć flagi `shared` ani `public`.',
        'Uczciwość dowodów: wydruki `aaaModLR`, TACACS+ i `zoning-rule` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Plan zarządzania Multi-Tenant (`Security Domains` + macierz ról TACACS+).',
        'Macierz izolacji Tenant / VRF / VLAN / IP (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`).',
        'Plan testów RBAC, polityka nakładania IP i brief obronny.'
      ],
      gradingRubric: [
        { criterion: 'Granice Tenant vs VRF i Security Domain RBAC', weight: 25, expectation: 'Precyzyjnie mapuje `DOM-PROD`/`DOM-DEV`/`DOM-SHARED` na role TACACS+ i zostawia `access`/`infra` dla NetOps.' },
        { criterion: 'Bezpieczeństwo delegacji pul VLAN i domen', weight: 25, expectation: 'Oddziela `PHYS-DOM-DEV` (`201-250`) od `PHYS-DOM-PROD` (`101-120`), blokując przejęcie produkcyjnych VLAN-ów.' },
        { criterion: 'Izolacja nakładających się IP i usług wspólnych', weight: 25, expectation: 'Wyjaśnia izolację VXLAN VNI w `fvCtx` i wymusza regułę `private`-only dla klonów.' },
        { criterion: 'Audyt, kryteria przerwania i wycofanie', weight: 25, expectation: 'Weryfikuje `aaaModLR`, blokuje nieuprawnione dowiązania i cofa uprawnienia TACACS+.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż trzech tenantów — `TEN-PRODUCTION` (`DOM-PROD`), `TEN-DEVELOPMENT` (`DOM-DEV`) i `TEN-SHARED` (`DOM-SHARED`) — z mapowaniem TACACS+ `cisco-av-pair`, dając DevOps rolę `tenant-admin` wyłącznie w `DOM-DEV`. Powiąż `TEN-DEVELOPMENT` tylko z `PHYS-DOM-DEV` (`201-250`) i `VMM-DOM-DEV`, blokując dostęp do `AEP-PROD-SERVERS` oraz `L3DOM-WAN-BGP`. Sklonowane adresy utrzymuj w `VRF-DEV-CLONE` bez `shared`/`public` i bez `L3Out`.',
        addressingMatrix: [
          '`TEN-PRODUCTION` (`DOM-PROD`): `VRF-PROD` (`Enforced`), `10.101–104.1.1/24`, `PHYS-DOM-PROD` (`101-120`)',
          '`TEN-DEVELOPMENT` (`DOM-DEV`): `VRF-DEV` (`Enforced`), `10.201.1.1/24`, `PHYS-DOM-DEV` (`201-250`)',
          '`TEN-SHARED` (`DOM-SHARED`): `VRF-SHARED` (`Enforced`), `10.90.0.1/24` (`shared, public`), własność NetOps',
          'RBAC: `NetOps -> all (admin)`, `DevOps -> DOM-DEV (tenant-admin)`, `SecOps -> all (read-all)`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: testowy użytkownik `DevOps` dostaje `403 Forbidden` przy REST `POST` na `uni/tn-TEN-PRODUCTION`, a operacje w `TEN-DEVELOPMENT` przechodzą.\n' +
          '2. Weryfikacja biznesowa: `EPG-DEV-APP` (`vlan-201`) korzysta z DNS w `TEN-SHARED`, a próba podpięcia `vlan-101` jest odrzucana przez Security Domain.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy wykryciu zapisu DevOps w `TEN-PRODUCTION` lub nakładaniu pul VLAN. Wycofanie — usunięcie roli `DOM-DEV` w TACACS+/APIC (<1 min) i `configSnapshot`.\n' +
          '4. Pytania obrony: (a) Po co `Security Domains` obok `Tenants`? (b) Co się dzieje przy użyciu `vlan-101` przez dwóch tenantów na wspólnym porcie bez `Local Scope`? (c) Jak zabezpieczyć wspólny `AEP` przed usunięciem?'
      }
    }
  );

  // #78: VMware vCenter VMM Integration
  regArch(
    {
      id: 'arch-aci-vmware-vmm',
      title: 'Capstone 78: VMware vCenter VMM Integration (`VMM-DOM-VMWARE` on `VCENTER-ALPHA-01`)',
      roleFocus: 'Compute-Network Integration Architect · VMM vs Physical Domain, Dynamic VLAN Pools & vMotion Mobility',
      businessDrivers:
        'Connect EuroForge `VCENTER-ALPHA-01` (`10.250.10.20`, 16 ESXi hosts dual-homed across `ALPHA-LEAF-101/102` and `103/104`) to Cisco ACI so app teams consume dynamic DVS port-groups (`EPG-APP`, `EPG-WEB`) automatically via vCenter while preserving vMotion resiliency and predictable behavior even if `VCENTER-ALPHA-01` reboots or loses API connectivity.',
      requirements: [
        'VMM vs Physical Domain Architecture Trade-Off: Contrast (a) `PHYS-DOM-PROD` static port-groups manually pre-provisioned in vCenter, (b) ACI `VMM-DOM-VMWARE` (`AVE`/DVS) with dynamic `VP-VMM-DYN` (`vlan 1100-1199`), and (c) hybrid critical-infra (`vCenter/Mgmt/vMotion` on `PHYS-DOM` + workload EPGs on `VMM-DOM`). Recommend the hybrid pattern so vCenter never depends on itself for its own bootstrapping!',
        'Access Policy Chain, Immediacy & Teaming Alignment: Map `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IFS-ESX-VPC` (`IPG-VPC-ESX-LACP`: `LACP Active` paired with vSphere DVS `Route based on IP hash` / LACP LAG, OR `mac-pinning` when LACP is unavailable), `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` -> `VP-VMM-DYN`, setting `Deployment Immediacy: Immediate` and `Resolution Immediacy: Immediate` (or `Pre-provision` for zero vMotion blip).',
        'Security, Capacity & Failure Modes: Isolate `vCenter`/`ESXi vmk0`/`vMotion` from tenant VMs, verify `100` dynamic VLANs (`1100-1199`) against leaf `per-leaf VLAN` scale, and document what happens during `vCenter` outage (data plane intact; new dynamic port-groups pause) and `vMotion` (`GARP`/`RARP` -> COOP update).',
        'Phased Rollout, Pilot & Rollback: Stage one non-prod ESXi cluster (`2` hosts) on a dedicated test DVS before touching production ESXi hosts, define LACP negotiation / LLDP adjacency abort gates, and document port-group fallback.'
      ],
      constraints: [
        'No Chicken-and-Egg Bootstrap Trap: `VCENTER-ALPHA-01` (`10.250.10.20`) and ESXi management `vmk0` must reside on `PHYS-DOM` static bindings, NEVER inside a `VMM-DOM` dynamic port-group managed by vCenter itself.',
        'LACP / DVS Symmetry: `IPG-VPC-ESX-LACP` (`LACP Active`) MUST match a DVS LACP LAG on ESXi; mixing `LACP Active` on ACI with `mac-pinning` / `Route based on originating virtual port` on ESXi causes `LACP` suspension or packet loss.',
        'Evidence Honesty: All `show lacp`, `DVS` port-group, and `COOP` vMotion outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Hybrid `VMM-DOM-VMWARE` + `PHYS-DOM` Bootstrap Architecture & Domain Comparison Matrix.',
        'ESXi Uplinks, Teaming (`LACP Active` vs `mac-pinning`), `Immediacy` & `VP-VMM-DYN` Specification Table.',
        '2-Host Pilot Cutover Plan, vMotion Test Evidence Checklist & Rollback Strategy.'
      ],
      gradingRubric: [
        { criterion: 'Hybrid VMM vs Physical Domain & Bootstrap Avoidance', weight: 25, expectation: 'Places `VCENTER-ALPHA-01` and ESXi `vmk0`/vMotion on `PHYS-DOM` and tenant VMs on `VMM-DOM-VMWARE`.' },
        { criterion: 'LACP / DVS Teaming Alignment & Immediacy Tuning', weight: 25, expectation: 'Correctly matches `LACP Active` to DVS LAG (or `mac-pinning` to non-LACP teaming) and justifies `Immediate`/`Pre-provision`.' },
        { criterion: 'Dynamic VLAN Pool Sizing & Failure Mode Analysis', weight: 25, expectation: 'Allocates `VP-VMM-DYN (1100-1199)`, analyzes vCenter API outage vs leaf `LLDP` loss, and traces `vMotion` COOP updates.' },
        { criterion: 'Pilot Staging, Abort Criteria, Rollback & Defense', weight: 25, expectation: 'Pilots 2 hosts on a test DVS, defines LACP/LLDP abort gates, and provides deterministic DVS rollback.' }
      ],
      referenceSolution: {
        hldSummary:
          'Implement a hybrid model: keep ESXi `vmk0` management, `vMotion`, `vSAN/NFS`, and `VCENTER-ALPHA-01` (`10.250.10.20`) on `PHYS-DOM-PROD` (`VP-PHYS-STATIC`), eliminating bootstrap circularity. Integrate APIC with `VCENTER-ALPHA-01` over OOB/Management via `VMM-DOM-VMWARE` (`AEP-VMWARE-ESX`, `VP-VMM-DYN` `vlan 1100-1199`), deploying an ACI-managed DVS onto `Node 111/112` and `113/104` (`IPG-VPC-ESX-LACP` with `LACP Active` + `LLDP On` matched to DVS LACP LAG). Set `Resolution Immediacy = Immediate` (or `Pre-provision` for zero first-packet vMotion delay) and `Deployment Immediacy = Immediate` on `EPG-APP`/`EPG-WEB` `fvRsDomAtt` bindings.',
        addressingMatrix: [
          'vCenter & Management (`PHYS-DOM-PROD`): `VCENTER-ALPHA-01` `10.250.10.20`, ESXi `vmk0` `10.250.10.21–36`, `vMotion` `10.250.11.0/24` (static `VP-PHYS-STATIC`)',
          'VMM Domain: `VMM-DOM-VMWARE` -> `AEP-VMWARE-ESX` -> `VP-VMM-DYN` (`vlan 1100-1199`, `Dynamic Allocation`)',
          'Access Chain: `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IFS-ESX-VPC` (`Eth1/20-21`) -> `IPG-VPC-ESX-LACP` (`LACP Active`, `LLDP Tx/Rx On`, `CDP Off`)',
          'VMM EPG Attachment: `EPG-APP` -> `VMM-DOM-VMWARE` (`Resolution: Immediate`, `Deployment: Immediate`, `Promiscuous: Disabled`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify APIC `compCtrlr` status is `online` with `VCENTER-ALPHA-01`, `LLDP` neighbors show exact `vmknic`/pNIC chassis IDs on `Eth1/20-21`, and `show lacp neighbor` shows `(SA)`/`(FA)` bundled on 2 pilot ESXi hosts.\n' +
          '2. Business Verification: Attach `EPG-APP` to `VMM-DOM-VMWARE`; verify APIC auto-creates DVS port-group `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` with dynamic `vlan-110x`, and run live `vMotion` between `Node 111/112` and `Node 113/114` with `<1` ping drop.\n' +
          '3. Abort Criteria & Rollback: Abort if `LLDP` fails to resolve ESXi host-to-leaf mapping (preventing `Resolution Immediacy: Immediate` from programming VLANs), if `LACP` suspends an uplink, or if `vMotion` drops >2 packets. Rollback: migrate pilot VM vNICs back to static `PHYS-DOM` port-group (`<2 min`) and detach `VMM-DOM-VMWARE` from `EPG-APP`.\n' +
          '4. Defense Questions: (a) Why does `Resolution Immediacy: On-Demand` fail silently if `LLDP`/`CDP` is disabled on the ESXi vSwitch? (b) What breaks if `VCENTER-ALPHA-01` itself lives inside a `VMM-DOM` port-group after a cold DC power loss? (c) Why should `mac-pinning` (`vPC` off or `mac-pinning` IPG) be used if the ESXi license is Standard vSwitch instead of Distributed Switch?'
      }
    },
    {
      title: 'Проєкт 78: Інтеграція VMware vCenter VMM (`VMM-DOM-VMWARE` на `VCENTER-ALPHA-01`)',
      roleFocus: 'Архітектор інтеграції обчислень і мережі · VMM vs Physical Domain, динамічні VLAN і vMotion',
      businessDrivers:
        'Інтегрувати `VCENTER-ALPHA-01` (`10.250.10.20`, 16 хостів ESXi на `Node 111/112` і `113/114`) з Cisco ACI, щоб порт-групи DVS для `EPG-APP`/`EPG-WEB` створювались автоматично без втрати керованості під час перезавантаження vCenter або міграцій vMotion.',
      requirements: [
        'Компроміс VMM проти Physical Domain: порівняти (a) статичний `PHYS-DOM-PROD`, (b) повний `VMM-DOM-VMWARE` (`VP-VMM-DYN` `1100-1199`) і (c) гібрид (`vCenter`/`vmk0`/`vMotion` у `PHYS-DOM`, ВМ навантажень у `VMM-DOM`). Рекомендувати гібрид, щоб уникнути циклічної залежності bootstrap.',
        'Ланцюг доступу, Immediacy та узгодження тімінгу: зібрати `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IPG-VPC-ESX-LACP` (`LACP Active` під DVS LACP LAG або `mac-pinning`), `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE`, обравши `Immediate` або `Pre-provision`.',
        'Безпека, ємність і сценарії відмов: ізолювати `vCenter`/`vmk0` від робочих ВМ, перевірити пул `100` VLAN (`1100-1199`) і розібрати вплив падіння `vCenter` (трафік іде, нові порт-групи на паузі) та оновлення COOP при `vMotion`.',
        'Етапи, пілот і відкат: пілот 2 хостів ESXi на тестовому DVS, ворота зупинки по LACP/LLDP і швидке повернення на статичні порт-групи.'
      ],
      constraints: [
        'Без циклічної пастки bootstrap: `VCENTER-ALPHA-01` і ESXi `vmk0` повинні сидіти на статичних привʼязках `PHYS-DOM`, ніколи в `VMM-DOM`.',
        'Симетрія LACP / DVS: `IPG-VPC-ESX-LACP` (`LACP Active`) вимагає LACP LAG на DVS; змішування з `mac-pinning` чи простим port-ID ламає трафік.',
        'Чесність доказів: усі виводи `show lacp`, DVS і `COOP` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Гібридна архітектура `VMM-DOM-VMWARE` + `PHYS-DOM` і порівняння доменів.',
        'Специфікація апланків ESXi, тімінгу, `Immediacy` та пулу `VP-VMM-DYN`.',
        'План пілоту на 2 хостах, чекліст `vMotion` та процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Гібридна модель VMM/PHYS та уникнення петлі bootstrap', weight: 25, expectation: 'Виносить `VCENTER-ALPHA-01` і `vmk0`/`vMotion` у `PHYS-DOM`, а робочі ВМ у `VMM-DOM-VMWARE`.' },
        { criterion: 'Узгодження LACP/DVS і налаштування Immediacy', weight: 25, expectation: 'Зіставляє `LACP Active` з DVS LAG (або `mac-pinning` без LACP) і обґрунтовує `Immediate`/`Pre-provision`.' },
        { criterion: 'Динамічний пул VLAN і аналіз відмов vCenter/LLDP', weight: 25, expectation: 'Планує `1100-1199`, аналізує втрату API vCenter vs втрату `LLDP` і trace `vMotion` COOP.' },
        { criterion: 'Пілот, критерії зупинки, відкат і захист', weight: 25, expectation: 'Пілотує 2 хости, фіксує ворота LACP/LLDP і забезпечує повернення на статичні порт-групи.' }
      ],
      referenceSolution: {
        hldSummary:
          'Використати гібрид: `vmk0`, `vMotion`, `vSAN/NFS` і `VCENTER-ALPHA-01` (`10.250.10.20`) тримати на `PHYS-DOM-PROD`. Підключити APIC до `VCENTER-ALPHA-01` через `VMM-DOM-VMWARE` (`AEP-VMWARE-ESX`, `VP-VMM-DYN` `1100-1199`) і розгорнути DVS із `IPG-VPC-ESX-LACP` (`LACP Active`, `LLDP On`) + `Immediate` (або `Pre-provision`).',
        addressingMatrix: [
          'vCenter/Mgmt (`PHYS-DOM-PROD`): `VCENTER-ALPHA-01` `10.250.10.20`, `vmk0` `10.250.10.21–36`, `vMotion` `10.250.11.0/24`',
          'VMM-домен: `VMM-DOM-VMWARE` -> `AEP-VMWARE-ESX` -> `VP-VMM-DYN` (`vlan 1100-1199`)',
          'Доступ: `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IFS-ESX-VPC` (`Eth1/20-21`) -> `IPG-VPC-ESX-LACP` (`LACP Active`, `LLDP On`)',
          'Привʼязка EPG: `EPG-APP` -> `VMM-DOM-VMWARE` (`Resolution: Immediate`, `Deployment: Immediate`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `compCtrlr` `online`, сусіди `LLDP` на `Eth1/20-21` видимі, `show lacp neighbor` у стані `(SA)`/`(FA)` на 2 пілотних хостах.\n' +
          '2. Бізнес-перевірка: APIC створює порт-групу DVS для `EPG-APP`, а живий `vMotion` між `Node 111/112` і `113/114` проходить із <1 втраченим пінгом.\n' +
          '3. Критерії зупинки та відкат: зупинка при збої `LLDP` або блокуванні порту `LACP`. Відкат — переведення vNIC ВМ назад на статичну порт-групу `PHYS-DOM` (<2 хв).\n' +
          '4. Питання захисту: (a) Чому `Resolution Immediacy: On-Demand` не працює без `LLDP`/`CDP`? (b) Що зламається після блекауту, якщо `VCENTER-ALPHA-01` у `VMM-DOM`? (c) Коли обирають `mac-pinning` замість `LACP`?'
      }
    },
    {
      title: 'Projekt 78: Integracja VMware vCenter VMM (`VMM-DOM-VMWARE` na `VCENTER-ALPHA-01`)',
      roleFocus: 'Architekt Integracji Compute-Network · VMM vs Physical Domain, dynamiczne VLAN-y i vMotion',
      businessDrivers:
        'Połącz `VCENTER-ALPHA-01` (`10.250.10.20`, 16 hostów ESXi podłączonych przez vPC do `Node 111/112` i `113/114`) z Cisco ACI, aby grupy portów DVS dla `EPG-APP`/`EPG-WEB` powstawały automatycznie bez utraty zarządzania przy restarcie vCenter i z zachowaniem płynności vMotion.',
      requirements: [
        'Kompromis VMM vs Physical Domain: porównaj (a) statyczny `PHYS-DOM-PROD`, (b) pełny `VMM-DOM-VMWARE` (`VP-VMM-DYN` `1100-1199`) oraz (c) model hybrydowy (`vCenter`/`vmk0`/`vMotion` w `PHYS-DOM`, maszyny robocze w `VMM-DOM`). Zarekomenduj hybrydę, aby uniknąć pętli bootstrap.',
        'Łańcuch dostępu, Immediacy i dopasowanie teamingu: zamapuj `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IPG-VPC-ESX-LACP` (`LACP Active` pod DVS LACP LAG lub `mac-pinning`), `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE`, dobierając `Immediate` lub `Pre-provision`.',
        'Bezpieczeństwo, pojemność i tryby awarii: odizoluj `vCenter`/`vmk0` od VM, zweryfikuj pulę `100` VLAN (`1100-1199`) i opisz skutki awarii `vCenter` (Data-Plane działa, nowe grupy portów wstrzymane) oraz aktualizację COOP przy `vMotion`.',
        'Wdrożenie etapowe, pilotaż i wycofanie: pilotaż 2 hostów ESXi na testowym DVS, bramki przerwania LACP/LLDP i szybki powrót do statycznych grup portów.'
      ],
      constraints: [
        'Brak pułapki bootstrap (jajko i kura): `VCENTER-ALPHA-01` i ESXi `vmk0` muszą używać statycznych wiązań `PHYS-DOM`, nigdy dynamicznego `VMM-DOM`.',
        'Symetria LACP / DVS: `IPG-VPC-ESX-LACP` (`LACP Active`) wymaga LACP LAG na DVS; mieszanie z `mac-pinning` lub zwykłym port-ID powoduje zawieszenie portów lub straty.',
        'Uczciwość dowodów: wydruki `show lacp`, DVS i `COOP` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Hybrydowa architektura `VMM-DOM-VMWARE` + `PHYS-DOM` oraz macierz porównawcza.',
        'Specyfikacja uplinków ESXi, teamingu, `Immediacy` i puli `VP-VMM-DYN`.',
        'Plan pilotażu na 2 hostach, lista kontrolna `vMotion` i plan wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Model hybrydowy VMM/PHYS i unikanie pętli bootstrap', weight: 25, expectation: 'Umieszcza `VCENTER-ALPHA-01` i `vmk0`/`vMotion` w `PHYS-DOM`, a VM produkcyjne w `VMM-DOM-VMWARE`.' },
        { criterion: 'Spójność LACP/DVS oraz dobór Immediacy', weight: 25, expectation: 'Dopasowuje `LACP Active` do DVS LAG (lub `mac-pinning` bez LACP) i uzasadnia `Immediate`/`Pre-provision`.' },
        { criterion: 'Dynamiczna pula VLAN i analiza awarii vCenter/LLDP', weight: 25, expectation: 'Planuje `1100-1199`, analizuje utratę API vCenter vs utratę `LLDP` oraz ruch `vMotion` COOP.' },
        { criterion: 'Pilotaż, kryteria przerwania, wycofanie i obrona', weight: 25, expectation: 'Pilotażuje 2 hosty, określa progi LACP/LLDP i zapewnia powrót do statycznych grup portów.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zastosuj model hybrydowy: `vmk0`, `vMotion`, `vSAN/NFS` i `VCENTER-ALPHA-01` (`10.250.10.20`) pozostają w `PHYS-DOM-PROD`. Zintegruj APIC z `VCENTER-ALPHA-01` przez `VMM-DOM-VMWARE` (`AEP-VMWARE-ESX`, `VP-VMM-DYN` `1100-1199`) i wdróż DVS z `IPG-VPC-ESX-LACP` (`LACP Active`, `LLDP On`) oraz `Immediate` (lub `Pre-provision`).',
        addressingMatrix: [
          'vCenter/Mgmt (`PHYS-DOM-PROD`): `VCENTER-ALPHA-01` `10.250.10.20`, `vmk0` `10.250.10.21–36`, `vMotion` `10.250.11.0/24`',
          'Domena VMM: `VMM-DOM-VMWARE` -> `AEP-VMWARE-ESX` -> `VP-VMM-DYN` (`vlan 1100-1199`)',
          'Dostęp: `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IFS-ESX-VPC` (`Eth1/20-21`) -> `IPG-VPC-ESX-LACP` (`LACP Active`, `LLDP On`)',
          'Podpięcie EPG: `EPG-APP` -> `VMM-DOM-VMWARE` (`Resolution: Immediate`, `Deployment: Immediate`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `compCtrlr` `online`, sąsiedzi `LLDP` widoczni na `Eth1/20-21`, `show lacp neighbor` w stanie `(SA)`/`(FA)` na 2 hostach pilotażowych.\n' +
          '2. Weryfikacja biznesowa: APIC tworzy grupę portów DVS dla `EPG-APP`, a `vMotion` między `Node 111/112` a `113/114` przechodzi z <1 utraconym pingiem.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy błędzie `LLDP` lub zawieszeniu portu `LACP`. Wycofanie — przeniesienie vNIC VM na statyczną grupę `PHYS-DOM` (<2 min).\n' +
          '4. Pytania obrony: (a) Czemu `Resolution Immediacy: On-Demand` zawodzi bez `LLDP`/`CDP`? (b) Co psuje się po zaniku zasilania, gdy `VCENTER-ALPHA-01` jest w `VMM-DOM`? (c) Kiedy wybrać `mac-pinning` zamiast `LACP`?'
      }
    }
  );

  // #79: Bare-Metal Linux & Dual-Homed Storage
  regArch(
    {
      id: 'arch-aci-baremetal-storage',
      title: 'Capstone 79: Bare-Metal Linux & Dual-Homed Storage (`IPG-VPC-SRV-LACP` & `MTU 9000` Design)',
      roleFocus: 'Storage & Physical Compute ACI Architect · vPC LACP, Untagged PXE vs Tagged DB, Silent Endpoint Retention',
      businessDrivers:
        'Attach high-IOPS EuroForge bare-metal PostgreSQL/ERP servers (`EPG-DB`, `vlan-103`, `BD-DB-103` `10.103.1.1/24`) and dual-controller NFS/iSCSI storage arrays onto `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10–15`), ensuring zero asymmetric storage pathing, deterministic PXE/kickstart provisioning (`untagged` vs `regular`), and zero silent-standby aging blackholes.',
      requirements: [
        'Storage & Bare-Metal Attachment Options: Compare (a) Active-Standby Linux bonding (`mode=1`) on independent leaf ports, (b) `802.3ad` LACP vPC (`IPG-VPC-SRV-LACP`) across `Node 111/112` for compute + air-gapped A/B multipathed iSCSI storage (`non-LACP`), and (c) Converged NFS over vPC (`MTU 9000`). Justify LACP vPC for compute/NFS and physically separated A/B leaf ports for multipathed iSCSI (`MPIO`).',
        'Access Policy Chain, PXE Boot & LACP Guardrails: Build `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IFS-SRV-VPC-10` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `Suspend Individual` disabled ONLY during PXE bootstrap or avoided via dedicated `untagged` PXE EPG + `Fast Timers`), `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` (`vlan 101-120`), explaining `regular` (802.1Q trunk) vs `untagged` (native VLAN) static bindings (`fvRsPathAtt`).',
        'MTU, Endpoint Retention & Silent Standby NICs: Configure `MTU 9000` across `L2 Interface`/System QoS/Storage BD, tune `fvEpRetPol` (`Local EP Aging` / `Bounce Entry`) + `arp-flood` / GARP for passive/standby storage IPs that stay silent >15 minutes (`900s` default local aging), and isolate `BD-STORAGE` (`private` subnet) from `L3OUT-WAN-BGP`.',
        'Phased Cutover, Pilot & Rollback: Stage 1 bare-metal DB node + 1 storage controller port pair, verify `show vpc`, `show lacp`, `MTU 9000 df-bit`, and simulated failover (`Node 111` port shut), define I/O latency/drop abort criteria, and document deterministic fallback.'
      ],
      constraints: [
        'Never Mix MPIO iSCSI into LACP: Multipathed iSCSI (`VLAN A` on `Node 111`, `VLAN B` on `Node 112`) requires independent non-vPC access ports and separate subnets/EPGs—never bond iSCSI A/B into one `vPC`.',
        'PXE `lacp-suspend-individual` Trap: If a server BIOS/PXE boot cannot speak LACP while `Suspend Individual` is enabled on `IPG-VPC-SRV-LACP`, PXE hangs unless `Suspend Individual` is disabled on the LACP policy (with `graceful-convergence`) or PXE uses a separate provisioning port.',
        'Evidence Honesty: All `show vpc`, `iostat`/latency, and `MTU 9000` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Bare-Metal Compute (vPC LACP) vs iSCSI MPIO (Air-Gapped) vs NFS (`MTU 9000`) Design Decision Matrix.',
        'Exact `fvRsPathAtt` Static Binding Sheet (`regular` vs `untagged`, `Node 111/112` vPC vs Single Port) & `fvEpRetPol` Table.',
        'Storage Failover Acceptance Checklist (`Node 111` reload/shut), Abort Thresholds & Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Compute vPC LACP vs Air-Gapped iSCSI MPIO Separation', weight: 25, expectation: 'Keeps compute/NFS on `IPG-VPC-SRV-LACP` and separates dual-fabric iSCSI MPIO onto independent A/B leaf ports.' },
        { criterion: 'PXE Untagging, Suspend-Individual & Static Binding Accuracy', weight: 25, expectation: 'Handles `regular` vs `untagged` (`802.1P` vs `untagged`) and `lacp-suspend-individual` PXE trap cleanly.' },
        { criterion: 'MTU 9000 Budget & Silent-Standby Endpoint Aging Fix', weight: 25, expectation: 'Aligns end-to-end `MTU 9000` (inside `9150`+ fabric MTU) and mitigates silent standby controller aging (`fvEpRetPol` / probes).' },
        { criterion: 'Failover Testing, Abort Criteria, Rollback & Defense', weight: 25, expectation: 'Validates single-leaf failover (`<1s` LACP reconvergence), defines storage timeout abort, and defends every design choice.' }
      ],
      referenceSolution: {
        hldSummary:
          'Connect bare-metal ERP PostgreSQL servers (`EPG-DB`, `vlan-103`, `10.103.1.1/24`) via `IPG-VPC-SRV-LACP` (`Node 111/112 Eth1/10`, `LACP Active`, `Fast Timers`, `Suspend Individual` disabled ONLY if BIOS PXE shares the vPC—otherwise keep enabled and isolate PXE on an out-of-band provisioning port) bound with `fvRsPathAtt` (`mode: regular` for tagged `vlan-103`, `untagged` if native PXE). Connect dual-controller NFS storage onto `Node 111/112` `vPC` (`BD-STORAGE-NFS`, `private`, `MTU 9000`) OR air-gapped iSCSI A/B on independent `Node 111` (`Path-A`) and `Node 112` (`Path-B`) non-vPC ports. Set `fvEpRetPol` aging + storage keepalives so passive controller IPs never disappear from leaf endpoint tables.',
        addressingMatrix: [
          'DB Bare-Metal vPC: `Node 111/112` `Eth1/10` (`IPG-VPC-SRV-LACP`) -> `EPG-DB` (`encap vlan-103`, `mode: regular`)',
          'NFS Storage vPC (`MTU 9000`): `Node 111/112` `Eth1/12-13` -> `BD-STORAGE-NFS` (`10.103.50.1/24`, `private`, `arp-flood=off`, `CON-DB-TO-NFS` `TCP/2049,111`)',
          'Air-Gapped iSCSI Option: `Node 111 Eth1/14` (`BD-ISCSI-A` `10.103.61.1/24`) & `Node 112 Eth1/14` (`BD-ISCSI-B` `10.103.62.1/24`), non-vPC `IPG-ACC-SINGLE`',
          'QoS/MTU: System Fabric `9216B` -> `BD-STORAGE-NFS` `9000B` -> Linux `bond0 mtu 9000`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show vpc extended` (`consistency status: success`, `peer-link` up), `show lacp counters` on `Eth1/10`, and run `ping -M do -s 8972 10.103.50.20` (`MTU 9000` verified) from pilot DB server.\n' +
          '2. Failover Verification: Shut `Node 111 Eth1/10` and `Eth1/12`; confirm `LACP` shifts all DB/NFS flows to `Node 112` in `<1s` with zero storage unmount, and verify passive storage VIP remains visible in `show endpoint ip 10.103.50.20`.\n' +
          '3. Abort Criteria & Rollback: Abort if `vPC` type-1 consistency fails, `df-bit 8972` drops packets, or storage read/write latency spikes `>15 ms`. Rollback: move `Eth1/10` back to legacy Nexus port-channel or drop `mode: untagged` conflict (`<3 min`).\n' +
          '4. Defense Questions: (a) Why does `lacp-suspend-individual` break PXE boot on a vPC port, and what is the safer operational alternative? (b) Why should MPIO iSCSI paths NEVER share a single vPC? (c) Why can an idle active/passive storage VIP suddenly become unreachable after 15 minutes in ACI?'
      }
    },
    {
      title: 'Проєкт 79: Фізичні сервери Linux і резервовані СЗД (`IPG-VPC-SRV-LACP` та `MTU 9000`)',
      roleFocus: 'Архітектор фізичних обчислень і СЗД в ACI · vPC LACP, untagged PXE та утримання тихих endpoint-ів',
      businessDrivers:
        'Підключити високопродуктивні сервери PostgreSQL/ERP EuroForge (`EPG-DB`, `vlan-103`, `10.103.1.1/24`) і двоконтролерні масиви NFS/iSCSI до `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10–15`) без асиметрії шляхів СЗД, із детермінованим PXE і захистом від старіння тихих standby-IP.',
      requirements: [
        'Варіанти підключення обчислень і СЗД: порівняти (a) active-standby бондінг (`mode=1`), (b) `802.3ad` LACP vPC (`IPG-VPC-SRV-LACP`) для серверів/NFS + фізично розділені не-vPC порти A/B для iSCSI MPIO, та (c) конвергентний NFS на `MTU 9000`.',
        'Ланцюг політик, PXE та LACP: налаштувати `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `Fast Timers`, облік `lacp-suspend-individual` при PXE), `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`, розрізняючи `regular` і `untagged` у `fvRsPathAtt`.',
        'MTU, утримання endpoint-ів і тихі резервні NIC: наскрізний `MTU 9000` для СЗД, налаштування `fvEpRetPol` і keepalive для пасивних контролерів, ізоляція `BD-STORAGE` (`private`) від `L3OUT-WAN-BGP`.',
        'Етапний запуск, пілот і відкат: тест 1 сервера БД і 1 пари портів СЗД, перевірка `show vpc`, `MTU 9000 df-bit`, відмова `Node 111`, критерії зупинки та план відкату.'
      ],
      constraints: [
        'Заборона змішування MPIO iSCSI у LACP: багатошляховий iSCSI (`Path A` на `Node 111`, `Path B` на `Node 112`) вимагає окремих не-vPC портів і різних підмереж/EPG.',
        'Пастка PXE `lacp-suspend-individual`: при ввімкненому `Suspend Individual` BIOS без LACP не завантажить PXE — потрібен окремий provisioning-порт або вимкнення опції.',
        'Чесність доказів: усі виводи `show vpc`, затримок і `MTU 9000` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця вибору: vPC LACP (Linux/NFS) проти повітряно-розділеного iSCSI MPIO.',
        'Таблиця статичних привʼязок `fvRsPathAtt` (`regular` vs `untagged`) і політики `fvEpRetPol`.',
        'Чекліст тестування відмови СЗД, пороги зупинки та процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Розділення Compute vPC LACP та iSCSI MPIO A/B', weight: 25, expectation: 'Тримає Linux/NFS на `IPG-VPC-SRV-LACP`, а iSCSI MPIO на незалежних портах `Node 111` і `Node 112`.' },
        { criterion: 'PXE untagged, Suspend-Individual і статичні привʼязки', weight: 25, expectation: 'Грамотно застосовує `regular`/`untagged` і вирішує пастку `lacp-suspend-individual`.' },
        { criterion: 'Бюджет MTU 9000 і захист тихих standby-IP', weight: 25, expectation: 'Узгоджує `MTU 9000` наскрізно й утримує пасивні контролери через `fvEpRetPol`/проби.' },
        { criterion: 'Тест відмов, критерії зупинки, відкат і захист', weight: 25, expectation: 'Перевіряє перемикання `<1с`, задає поріг затримок СЗД і чітко захищає рішення.' }
      ],
      referenceSolution: {
        hldSummary:
          'Підключити фізичні сервери PostgreSQL (`EPG-DB`, `vlan-103`) через `IPG-VPC-SRV-LACP` на `Node 111/112 Eth1/10` (`mode: regular`), а для PXE виділити окремий порт або керований `Suspend Individual`. Масив NFS підключити через `vPC` (`BD-STORAGE-NFS`, `MTU 9000`, `private`), а iSCSI — на роздільні не-vPC порти A/B на `Node 111` та `Node 112`. Налаштувати `fvEpRetPol` і періодичні проби для пасивного контролера.',
        addressingMatrix: [
          'DB vPC: `Node 111/112` `Eth1/10` (`IPG-VPC-SRV-LACP`) -> `EPG-DB` (`vlan-103`, `regular`)',
          'NFS vPC (`MTU 9000`): `Node 111/112` `Eth1/12-13` -> `BD-STORAGE-NFS` (`10.103.50.1/24`, `private`, `TCP/2049,111`)',
          'Опція iSCSI MPIO: `Node 111 Eth1/14` (`BD-ISCSI-A` `10.103.61.1/24`) та `Node 112 Eth1/14` (`BD-ISCSI-B` `10.103.62.1/24`)',
          'MTU: Фабрика `9216B` -> `BD-STORAGE-NFS` `9000B` -> Linux `bond0 mtu 9000`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show vpc extended` (`consistency: success`), `show lacp counters` і `ping -M do -s 8972 10.103.50.20` (`MTU 9000`).\n' +
          '2. Тест відмови: вимкнути `Node 111 Eth1/10` і `Eth1/12`; переконатися у збіжності LACP `<1с` без відвалу NFS і збереженні пасивного VIP у `show endpoint`.\n' +
          '3. Критерії зупинки та відкат: зупинка при помилці vPC consistency, втратах `8972 df-bit` або затримці СЗД >15 мс. Відкат — перемикання патчу на старий Nexus (<3 хв).\n' +
          '4. Питання захисту: (a) Чому `lacp-suspend-individual` зупиняє PXE і як це безпечно обійти? (b) Чому iSCSI MPIO не можна ставити у vPC? (c) Чому тихий standby-VIP СЗД зникає через 15 хвилин?'
      }
    },
    {
      title: 'Projekt 79: Serwery Bare-Metal Linux i macierze Storage (`IPG-VPC-SRV-LACP` i `MTU 9000`)',
      roleFocus: 'Architekt Compute i Storage w ACI · vPC LACP, untagged PXE oraz utrzymanie cichych endpointów',
      businessDrivers:
        'Podłącz wysokowydajne serwery bare-metal PostgreSQL/ERP EuroForge (`EPG-DB`, `vlan-103`, `10.103.1.1/24`) oraz dwukontrolerowe macierze NFS/iSCSI do `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/10–15`), gwarantując brak asymetrii ścieżek storage, deterministyczny boot PXE i brak wygasania cichych adresów standby.',
      requirements: [
        'Opcje podłączenia serwerów i storage: porównaj (a) bonding active-standby (`mode=1`), (b) `802.3ad` LACP vPC (`IPG-VPC-SRV-LACP`) dla compute/NFS oraz rozłączne porty non-vPC A/B dla iSCSI MPIO, i (c) konwergentny NFS na `MTU 9000`.',
        'Łańcuch dostępu, PXE i LACP: zbuduj `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IPG-VPC-SRV-LACP` (`LACP Active`, `Fast Timers`, obsługa `lacp-suspend-individual` przy PXE), `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`, rozróżniając `regular` i `untagged` w `fvRsPathAtt`.',
        'MTU, retencja endpointów i ciche NIC standby: utrzymaj spójne `MTU 9000`, skonfiguruj `fvEpRetPol` oraz sondy keepalive dla pasywnych kontrolerów i odizoluj `BD-STORAGE` (`private`) od `L3OUT-WAN-BGP`.',
        'Etapowe wdrożenie, pilotaż i wycofanie: pilotaż 1 serwera DB i 1 pary portów storage, testy `show vpc`, `MTU 9000 df-bit`, odcięcie `Node 111`, progi przerwania i wycofanie.'
      ],
      constraints: [
        'Zakaz łączenia iSCSI MPIO w LACP: wielościeżkowe iSCSI (`Path A` na `Node 111`, `Path B` na `Node 112`) wymaga niezależnych portów non-vPC oraz osobnych podsieci/EPG.',
        'Pułapka PXE `lacp-suspend-individual`: przy włączonym `Suspend Individual` BIOS bez LACP zawiesi PXE — użyj osobnego portu provisioningowego lub wyłącz tę flagę.',
        'Uczciwość dowodów: wydruki `show vpc`, opóźnienia i `MTU 9000` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz decyzji: vPC LACP (Linux/NFS) vs rozdzielone A/B iSCSI MPIO.',
        'Tabela wiązań `fvRsPathAtt` (`regular` vs `untagged`) oraz polityki `fvEpRetPol`.',
        'Lista testów awarii storage, progi przerwania i runbook wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Separacja Compute vPC LACP od iSCSI MPIO A/B', weight: 25, expectation: 'Utrzymuje Linux/NFS na `IPG-VPC-SRV-LACP`, a iSCSI MPIO na osobnych portach `Node 111` i `Node 112`.' },
        { criterion: 'PXE untagged, Suspend-Individual i poprawne wiązania', weight: 25, expectation: 'Poprawnie dobiera `regular`/`untagged` i rozwiązuje problem PXE z `lacp-suspend-individual`.' },
        { criterion: 'Budżet MTU 9000 i retencja cichych adresów standby', weight: 25, expectation: 'Wyrównuje `MTU 9000` end-to-end i utrzymuje pasywne kontrolery przez `fvEpRetPol`/sondy.' },
        { criterion: 'Testy failover, kryteria przerwania, wycofanie i obrona', weight: 25, expectation: 'Weryfikuje przełączenie `<1s`, określa limit latencji storage i precyzyjnie broni projektu.' }
      ],
      referenceSolution: {
        hldSummary:
          'Podłącz serwery bare-metal PostgreSQL (`EPG-DB`, `vlan-103`) przez `IPG-VPC-SRV-LACP` na `Node 111/112 Eth1/10` (`mode: regular`), wydzielając PXE na osobny port lub obsługując `Suspend Individual`. Macierz NFS podepnij przez `vPC` (`BD-STORAGE-NFS`, `MTU 9000`, `private`), a iSCSI na rozłączne porty non-vPC A/B na `Node 111` i `Node 112`. Skonfiguruj `fvEpRetPol` oraz sondy utrzymania dla pasywnego kontrolera.',
        addressingMatrix: [
          'DB vPC: `Node 111/112` `Eth1/10` (`IPG-VPC-SRV-LACP`) -> `EPG-DB` (`vlan-103`, `regular`)',
          'NFS vPC (`MTU 9000`): `Node 111/112` `Eth1/12-13` -> `BD-STORAGE-NFS` (`10.103.50.1/24`, `private`, `TCP/2049,111`)',
          'Opcja iSCSI MPIO: `Node 111 Eth1/14` (`BD-ISCSI-A` `10.103.61.1/24`) i `Node 112 Eth1/14` (`BD-ISCSI-B` `10.103.62.1/24`)',
          'MTU: Fabryka `9216B` -> `BD-STORAGE-NFS` `9000B` -> Linux `bond0 mtu 9000`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show vpc extended` (`consistency: success`), `show lacp counters` oraz `ping -M do -s 8972 10.103.50.20` (`MTU 9000`).\n' +
          '2. Test awarii: wyłącz `Node 111 Eth1/10` i `Eth1/12`; potwierdź przełączenie LACP `<1s` bez zerwania NFS oraz obecność pasywnego VIP w `show endpoint`.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy błędzie vPC consistency, stratach `8972 df-bit` lub latencji storage >15 ms. Wycofanie — przełączenie kabli na stary Nexus (<3 min).\n' +
          '4. Pytania obrony: (a) Czemu `lacp-suspend-individual` blokuje PXE i jak temu zapobiec? (b) Dlaczego iSCSI MPIO nie powinno iść po vPC? (c) Dlaczego cichy VIP macierzy standby znika po 15 minutach?'
      }
    }
  );

  // #80: Firewall Insertion (Service Graph PBR vs Routed)
  regArch(
    {
      id: 'arch-aci-firewall-services',
      title: 'Capstone 80: Firewall Insertion (`FW-ALPHA-HA` Service Graph PBR vs Conventional Routed)',
      roleFocus: 'ACI Security Insertion Architect · Un-Managed PBR (`vnsSvcRedirectPol`), Symmetry, Health Tracking & Hashing',
      businessDrivers:
        'Insert the EuroForge Active/Standby stateful firewall pair `FW-ALPHA-HA` (`10.10.250.10` VIP / `00:50:56:fa:01:10`) into both North-South (`EXTEPG-CORP-WAN` <-> `EPG-WEB`) and selective East-West (`EPG-ERP-MFG` <-> `EPG-DB`) inspection flows inside `DC-ALPHA` without creating trombone hairpins across legacy core switches or asymmetric TCP state drops.',
      requirements: [
        'Insertion Option Analysis: Compare (a) Managed ACI Service Graph (APIC device packages configuring FW), (b) Un-Managed Service Graph with Policy-Based Redirect (`PBR` `vnsSvcRedirectPol`), and (c) Conventional Routed `L3Out` Transit VRF Sandwich (`VRF-UNTRUST` -> `FW` -> `VRF-PROD`). Recommend **Un-Managed PBR** for surgical contract-based inspection (only selected flows hit FW) vs **Routed VRF Sandwich** when strict compliance mandates physical air-gap between untrusted and trusted VRFs.',
        'Object Model, Redirect Policy & Addressing: Model `vnsLDevVip` (`FW-ALPHA-HA`, Physical/Unmanaged), `vnsSvcRedirectPol` (`10.10.250.10`, `00:50:56:fa:01:10`, `Resilient Hashing` + `IP SLA` health tracking `vnsRedirectHealthGroup`), 1-arm vs 2-arm `BD-FW-TRANSIT` (`10.10.250.1/24`), and contract `vzSubj` attachment (`CON-WAN-TO-WEB-PBR`), keeping `Service BD` `unicast-routing=on` and `IP Data-Plane Learning=off` (`limitIpLearnToSubnets` / `ipDataPlaneLearning` hygiene for PBR VIPs).',
        'Symmetry, vPC Caveats & Capacity: Prevent `FW-ALPHA-HA` asymmetric `tcp-non-syn` drops by preserving identical consumer/provider contract subjects and symmetric hashing (`src-ip`, `dst-ip`, `protocol`), document `vPC`-attached PBR leaf caveats (`DOC_RELEASE_DEPENDENT` APIC/CloudScale FX3 behavior on `Node 111/112`), and size firewall inspection throughput (`2×25G` vPC, `40 Gbps` FW ceiling) so bulk DB backups bypass PBR via a separate non-redirected contract.',
        'Phased Cutover, Pilot, Abort & Rollback: Stage PBR on a synthetic test consumer/provider EPG pair with `IP SLA` fail-open vs fail-closed decision (`Anycast` / `Action on Down` explicitly documented), verify `show service redir info` + FW session table, set abort thresholds on `non-SYN` drops, and provide one-click subject-graph detachment rollback.'
      ],
      constraints: [
        'No Managed Device-Package Lock-In: EuroForge SecOps manages `FW-ALPHA-HA` policy natively via Panorama/FortiManager—use **Un-Managed** Service Graph (`mode: unmanaged`), never Managed mode.',
        'Bypass Bulk Backup Traffic: High-volume `EPG-DB` backup streams (`10.103.1.0/24`) must NOT traverse `FW-ALPHA-HA` PBR (`40G` stateful bottleneck); enforce explicit `TCP/5432` vs backup port separation.',
        'Evidence Honesty: All `show service redir` and FW session tables are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Firewall Insertion Decision Brief (Managed vs Un-Managed PBR vs Routed VRF Sandwich).',
        'Un-Managed 1-Arm/2-Arm PBR Object Map (`vnsLDevVip`, `vnsAbsGraph`, `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `BD-FW-TRANSIT`).',
        'Symmetry & Health-Check Verification Plan, `DOC_RELEASE_DEPENDENT` vPC Notes & Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Un-Managed PBR vs Routed Sandwich Trade-Offs', weight: 25, expectation: 'Clearly weighs surgical contract-based PBR against VRF-sandwich air-gap compliance and rejects Managed device packages.' },
        { criterion: 'PBR Object Model, Service BD Flags & IP SLA Tracking', weight: 25, expectation: 'Correctly configures `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `10.10.250.10` / `00:50:56:fa:01:10`, and Service BD learning rules.' },
        { criterion: 'Symmetric Hashing, vPC Caveats & Backup Bypass', weight: 25, expectation: 'Ensures forward/reverse PBR hit the same `FW-ALPHA-HA` active unit, notes `DOC_RELEASE_DEPENDENT` vPC PBR limits, and protects FW capacity.' },
        { criterion: 'Pilot Validation, Fail-Closed Choice, Abort & Rollback', weight: 25, expectation: 'Defends fail-closed vs fail-open per security zone, inspects `show service redir`, and rolls back by removing `vnsRsSubjGraphAtt`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `FW-ALPHA-HA` (`10.10.250.10`, `00:50:56:fa:01:10`) in a **1-Arm Un-Managed PBR** Service Graph attached to `CON-WAN-TO-WEB-PBR` (`EXTEPG-CORP-WAN` -> `EPG-WEB`) and `CON-MFG-TO-DB-PBR` (`EPG-ERP-MFG` -> `EPG-DB`), while keeping `VRF-UNTRUST` -> `FW` -> `VRF-PROD` Routed L3Out available for strict perimeter DMZ separation. Place `FW-ALPHA-HA` in `BD-FW-TRANSIT` (`10.10.250.1/24`, `unicast-routing=on`, `IP Data-Plane Learning=off` on the Service BD to prevent spoofing/flapping) over `Node 113/114` (or `vPC` with `DOC_RELEASE_DEPENDENT` APIC 5.2+/6.0 FX3 verification), bind `vnsRedirectHealthGroup` (`IP SLA` ICMP/TCP probe every `2s × 3`), and choose **Fail-Closed** (`Drop` on health failure) for WAN-to-Web while documenting symmetric 3-tuple hashing.',
        addressingMatrix: [
          'Service BD: `BD-FW-TRANSIT` (`10.10.250.1/24`, `private`, `IP Data-Plane Learning: disabled`, `ARP Flooding: enabled` for HA failover)',
          'Logical Device (`vnsLDevVip`): `FW-ALPHA-HA` (`Unmanaged`, `Single-Node` Active/Passive HA VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`)',
          'Redirect Policy (`vnsSvcRedirectPol`): `PBR-FW-ALPHA`, `destType: L3`, `hashing: sip-dip-proto`, `vnsRedirectHealthGroup: HG-FW-ICMP-2S`',
          'Contract Attachment: `CON-WAN-TO-WEB-PBR` -> `vzSubj` -> `vnsRsSubjGraphAtt` (`SG-FW-1ARM-PBR`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show service redir info` (`Operational State: enabled`, health `up` for `10.10.250.10`), confirm leaf `zoning-rule` shows `redirect(destGrp)` on `Node 115/116` and `111–114`, and test pilot `HTTP/443` flow appearing in `FW-ALPHA-HA` session table.\n' +
          '2. HA Failover Verification: Trigger `FW-ALPHA-HA` active-to-standby HA failover (`GARP` for `10.10.250.10` / `00:50:56:fa:01:10`); verify `vnsRedirectHealthGroup` stays `UP` and TCP flows resume in `<2s`.\n' +
          '3. Abort Criteria & Rollback: Abort immediately if `FW-ALPHA-HA` logs `tcp-non-syn` drops (asymmetric redirect), `show service redir` marks `10.10.250.10` `down` falsely, or CPU exceeds `75%`. Rollback: detach `vnsRsSubjGraphAtt` from `vzSubj` (traffic reverts to direct leaf contract permit in `<15s`—verify security approval before bypassing FW, or shut external `EXTEPG` if fail-closed required).\n' +
          '4. Defense Questions: (a) Why must `IP Data-Plane Learning` be disabled on a PBR `Service BD`? (b) Why does `vnsSvcRedirectPol` need `IP SLA` health tracking (`vnsRedirectHealthGroup`) instead of relying only on link state? (c) When is a conventional Routed `L3Out` VRF sandwich preferable to Service Graph PBR?'
      }
    },
    {
      title: 'Проєкт 80: Інтеграція фаєрволу (`FW-ALPHA-HA` Service Graph PBR проти Routed)',
      roleFocus: 'Архітектор безпеки ACI · Un-Managed PBR (`vnsSvcRedirectPol`), симетрія, моніторинг здоровʼя і хешування',
      businessDrivers:
        'Вбудувати Active/Standby кластер `FW-ALPHA-HA` (`10.10.250.10` VIP / `00:50:56:fa:01:10`) у потоки North-South (`EXTEPG-CORP-WAN` <-> `EPG-WEB`) та вибіркові East-West (`EPG-ERP-MFG` <-> `EPG-DB`) у `DC-ALPHA` без зайвого тромбону через старе ядро й без асиметричних дропів TCP.',
      requirements: [
        'Аналіз варіантів інтеграції: порівняти (a) Managed Service Graph, (b) Un-Managed Service Graph із `PBR` (`vnsSvcRedirectPol`) та (c) класичний Routed `L3Out` VRF-бутерброд (`VRF-UNTRUST` -> `FW` -> `VRF-PROD`). Рекомендувати Un-Managed PBR для вибіркової інспекції за контрактами.',
        'Модель обʼєктів PBR і адресація: налаштувати `vnsLDevVip` (`FW-ALPHA-HA`), `vnsSvcRedirectPol` (`10.10.250.10`, `00:50:56:fa:01:10`, симетричне хешування + `IP SLA` `vnsRedirectHealthGroup`), 1-arm `BD-FW-TRANSIT` (`10.10.250.1/24`) з вимкненим `IP Data-Plane Learning` та привʼязку до `vzSubj`.',
        'Симетрія, нюанси vPC та ємність: запобігти дропам `tcp-non-syn` симетричним хешем `sip-dip-proto`, зафіксувати `DOC_RELEASE_DEPENDENT` обмеження `vPC` PBR і виключити масові бекапи БД із PBR, щоб не перевантажити `40G` фаєрволу.',
        'Пілот, критерії зупинки та відкат: тест на парі EPG, вибір fail-closed для WAN, перевірка `show service redir info` і детерміноване зняття `vnsRsSubjGraphAtt`.'
      ],
      constraints: [
        'Без залежності від Managed Device Package: SecOps керує `FW-ALPHA-HA` напряму — використовувати виключно `mode: unmanaged`.',
        'Обхід важких бекапів: потоки резервного копіювання `EPG-DB` не повинні йти через `FW-ALPHA-HA` PBR.',
        'Чесність доказів: усі виводи `show service redir` і таблиці сесій FW є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Порівняльна записка (Managed vs Un-Managed PBR vs Routed VRF Sandwich).',
        'Мапа обʼєктів 1-Arm PBR (`vnsLDevVip`, `vnsAbsGraph`, `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `BD-FW-TRANSIT`).',
        'План тестування симетрії та HA, примітки `DOC_RELEASE_DEPENDENT` і процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Компроміс Un-Managed PBR проти Routed Sandwich', weight: 25, expectation: 'Чітко зважує вибірковий PBR проти жорсткого розриву VRF і відхиляє Managed-пакети.' },
        { criterion: 'Модель обʼєктів PBR, Service BD та IP SLA', weight: 25, expectation: 'Коректно задає `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `10.10.250.10` і вимкнення `IP Data-Plane Learning`.' },
        { criterion: 'Симетричне хешування, нюанси vPC і захист від бекапів', weight: 25, expectation: 'Забезпечує попадання прямого/зворотного трафіку на активний `FW-ALPHA-HA` і виводить бекапи з PBR.' },
        { criterion: 'Пілот, fail-closed, критерії зупинки та відкат', weight: 25, expectation: 'Обґрунтовує fail-closed, перевіряє `show service redir` і відкочує через `vnsRsSubjGraphAtt`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `FW-ALPHA-HA` (`10.10.250.10`, `00:50:56:fa:01:10`) у схемі 1-Arm Un-Managed PBR на контрактах `CON-WAN-TO-WEB-PBR` і `CON-MFG-TO-DB-PBR`. Помістити FW у `BD-FW-TRANSIT` (`10.10.250.1/24`, `IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`), привʼязати `vnsRedirectHealthGroup` (`IP SLA` кожні `2s×3`) і ввімкнути симетричне хешування `sip-dip-proto` з політикою Fail-Closed для зовнішнього трафіку.',
        addressingMatrix: [
          'Service BD: `BD-FW-TRANSIT` (`10.10.250.1/24`, `private`, `IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`)',
          'Логічний пристрій (`vnsLDevVip`): `FW-ALPHA-HA` (`Unmanaged`, VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`)',
          'Політика перенаправлення: `PBR-FW-ALPHA` (`L3`, `sip-dip-proto`, `HG-FW-ICMP-2S`)',
          'Контракт: `CON-WAN-TO-WEB-PBR` -> `vzSubj` -> `vnsRsSubjGraphAtt` (`SG-FW-1ARM-PBR`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show service redir info` (`enabled`, health `up`), правила `redirect` у `zoning-rule` і наявність тестової сесії `443` на `FW-ALPHA-HA`.\n' +
          '2. Перевірка HA-перемикання: перемкнути активну ноду `FW-ALPHA-HA` (`GARP`) і підтвердити утримання сесій за `<2с`.\n' +
          '3. Критерії зупинки та відкат: зупинка при дропах `tcp-non-syn`, хибному `down` у health-group або CPU FW >75%. Відкат — зняти `vnsRsSubjGraphAtt` (або закрити `EXTEPG`, якщо потрібен fail-closed).\n' +
          '4. Питання захисту: (a) Навіщо вимикати `IP Data-Plane Learning` на `Service BD`? (b) Чому недостатньо лише статусу фізичного лінка без `IP SLA`? (c) Коли класичний Routed VRF-бутерброд кращий за PBR?'
      }
    },
    {
      title: 'Projekt 80: Integracja Firewalla (`FW-ALPHA-HA` Service Graph PBR vs Routed)',
      roleFocus: 'Architekt Bezpieczeństwa ACI · Un-Managed PBR (`vnsSvcRedirectPol`), symetria, Health Tracking i haszowanie',
      businessDrivers:
        'Wstaw parę firewalli Active/Standby `FW-ALPHA-HA` (`10.10.250.10` VIP / `00:50:56:fa:01:10`) w ruch North-South (`EXTEPG-CORP-WAN` <-> `EPG-WEB`) i wybrane przepływy East-West (`EPG-ERP-MFG` <-> `EPG-DB`) w `DC-ALPHA` bez pętli hairpin przez stare przełączniki rdzenia i bez asymetrycznych dropów TCP.',
      requirements: [
        'Analiza opcji wstawienia: porównaj (a) Managed Service Graph, (b) Un-Managed Service Graph z `PBR` (`vnsSvcRedirectPol`) oraz (c) klasyczny Routed `L3Out` VRF Sandwich (`VRF-UNTRUST` -> `FW` -> `VRF-PROD`). Zarekomenduj Un-Managed PBR dla selektywnej inspekcji na kontraktach.',
        'Model obiektów PBR i adresacja: skonfiguruj `vnsLDevVip` (`FW-ALPHA-HA`), `vnsSvcRedirectPol` (`10.10.250.10`, `00:50:56:fa:01:10`, symetryczne haszowanie + `IP SLA` `vnsRedirectHealthGroup`), 1-arm `BD-FW-TRANSIT` (`10.10.250.1/24`) z wyłączonym `IP Data-Plane Learning` i podpięcie pod `vzSubj`.',
        'Symetria, niuanse vPC i wydajność: zapobiegaj dropom `tcp-non-syn` przez haszowanie `sip-dip-proto`, udokumentuj ograniczenia `vPC` PBR (`DOC_RELEASE_DEPENDENT`) i wyklucz masowe backupy DB z PBR ponad limit `40G` firewalla.',
        'Pilotaż, przerwanie i wycofanie: test na parze EPG, wybór fail-closed dla WAN, weryfikacja `show service redir info` oraz odpięcie `vnsRsSubjGraphAtt`.'
      ],
      constraints: [
        'Brak uzależnienia od Managed Device Package: SecOps zarządza `FW-ALPHA-HA` bezpośrednio — stosuj wyłącznie `mode: unmanaged`.',
        'Omijanie ciężkich backupów: ruch backupowy `EPG-DB` nie może przechodzić przez `FW-ALPHA-HA` PBR.',
        'Uczciwość dowodów: wydruki `show service redir` i tabele sesji FW to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Analiza opcji (Managed vs Un-Managed PBR vs Routed VRF Sandwich).',
        'Mapa obiektów 1-Arm PBR (`vnsLDevVip`, `vnsAbsGraph`, `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `BD-FW-TRANSIT`).',
        'Plan testów symetrii i HA, uwagi `DOC_RELEASE_DEPENDENT` oraz plan wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Kompromis Un-Managed PBR vs Routed Sandwich', weight: 25, expectation: 'Rzetelnie porównuje selektywny PBR z fizyczną separacją VRF i odrzuca pakiety Managed.' },
        { criterion: 'Model obiektów PBR, Service BD i IP SLA', weight: 25, expectation: 'Poprawnie definiuje `vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `10.10.250.10` oraz wyłączenie `IP Data-Plane Learning`.' },
        { criterion: 'Symetryczne haszowanie, uwagi vPC i ochrona przed backupem', weight: 25, expectation: 'Gwarantuje trafienie obu kierunków w aktywny `FW-ALPHA-HA` i odciąża FW od backupów.' },
        { criterion: 'Pilotaż, fail-closed, kryteria przerwania i wycofanie', weight: 25, expectation: 'Broni trybu fail-closed, sprawdza `show service redir` i cofa przez `vnsRsSubjGraphAtt`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `FW-ALPHA-HA` (`10.10.250.10`, `00:50:56:fa:01:10`) w modelu 1-Arm Un-Managed PBR dla kontraktów `CON-WAN-TO-WEB-PBR` i `CON-MFG-TO-DB-PBR`. Umieść firewall w `BD-FW-TRANSIT` (`10.10.250.1/24`, `IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`), podłącz `vnsRedirectHealthGroup` (`IP SLA` co `2s×3`) i ustaw symetryczne haszowanie `sip-dip-proto` w trybie Fail-Closed dla ruchu z WAN.',
        addressingMatrix: [
          'Service BD: `BD-FW-TRANSIT` (`10.10.250.1/24`, `private`, `IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`)',
          'Urządzenie logiczne (`vnsLDevVip`): `FW-ALPHA-HA` (`Unmanaged`, VIP `10.10.250.10`, MAC `00:50:56:fa:01:10`)',
          'Polityka przekierowania: `PBR-FW-ALPHA` (`L3`, `sip-dip-proto`, `HG-FW-ICMP-2S`)',
          'Kontrakt: `CON-WAN-TO-WEB-PBR` -> `vzSubj` -> `vnsRsSubjGraphAtt` (`SG-FW-1ARM-PBR`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show service redir info` (`enabled`, health `up`), reguły `redirect` w `zoning-rule` oraz widoczna testowa sesja `443` na `FW-ALPHA-HA`.\n' +
          '2. Test przełączenia HA: wymuś failover HA na `FW-ALPHA-HA` (`GARP`) i potwierdź wznowienie sesji w `<2s`.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy dropach `tcp-non-syn`, fałszywym `down` w health-group lub CPU FW >75%. Wycofanie — odpięcie `vnsRsSubjGraphAtt` (lub zamknięcie `EXTEPG` przy wymogu fail-closed).\n' +
          '4. Pytania obrony: (a) Dlaczego wyłącza się `IP Data-Plane Learning` na `Service BD`? (b) Czemu sam stan łącza nie wystarcza bez `IP SLA`? (c) Kiedy klasyczny Routed VRF Sandwich wygrywa z PBR?'
      }
    }
  );

  // #81: Redundant Dual Border Leaf L3Out
  regArch(
    {
      id: 'arch-aci-redundant-l3out',
      title: 'Capstone 81: Redundant Dual-Border-Leaf L3Out (`ALPHA-BL-105/106` eBGP + OSPF Hybrid)',
      roleFocus: 'ACI Edge & Routing Architect · L3Out Interface Types, ExtEPG Scope, Route Control & Anti-Transit',
      businessDrivers:
        'Provide fault-tolerant North-South routing between `TEN-PRODUCTION` (`VRF-PROD`) and dual corporate WAN routers `WAN-RTR-01/02` (`AS 65500`) across `ALPHA-BL-105` (`Node 115`) and `ALPHA-BL-106` (`Node 116`), plus an OSPF L3Out to legacy EuroForge campus distribution, guaranteeing zero external transit loops and sub-second `BFD` failover.',
      requirements: [
        'L3Out Physical/Logical Interface Design: Compare (a) Routed `L3` port (`no switchport`), (b) Routed Subinterface (`802.1Q`), and (c) SVI over `vPC` (only needed when peering with HSRP/VRRP or active-standby firewall clusters). Select **Routed Subinterfaces** (`vlan-3901/3902`) on `Eth1/47-48` (`IPG-L3OUT-WAN`, `MTU 9000`) to `WAN-RTR-01/02` (`AS 65500` <-> ACI `AS 65100`) with `BFD` (`150ms×3`).',
        'Object Model, BD Association & ExtEPG Classification: Build `L3OUT-WAN-BGP` (`Node 115/116` `Loopback` Router-IDs `10.250.254.115/32`, `.116/32`), bind `BD-WEB-101` (`10.101.1.1/24`, `public`) and `BD-ERP-104` (`10.104.1.1/24`, `public`) via `fvRsBDToOut`, and configure `EXTEPG-CORP-WAN` (`External Subnets for External EPG` `172.16.0.0/12`, `0.0.0.0/0` **Security Import** ONLY—never blindly mixing `Export`/`Route Control` scopes without route-maps).',
        'Route Control & Anti-Transit Prevention: Restrict outbound advertisement strictly to `10.101.1.0/24` and `10.104.1.0/24` (`Match Routing Policy` / `default-export`), keep `BD-APP-102` and `BD-DB-103` `private`, block `L3OUT-WAN-BGP` <-> `L3OUT-CAMPUS-OSPF` fabric transit via `Export Route Control` prefix-lists (or `transit` disabled), and verify `MP-BGP` fabric reflection (`Route Reflectors` on `ALPHA-SPINE-101/102`).',
        'Phased Cutover, Pilot, Abort & Rollback: Stage `Node 115` peering in `route-map` `deny` / high `AS-Path prepend` shadow mode before activating `Node 116` ECMP, test `Node 115` BFD shut failover, define blackhole/transit abort criteria, and document `l3extOut` rollback.'
      ],
      constraints: [
        'Spine BGP Route-Reflector Prerequisite: ACI `MP-BGP` (`AS 65100`) MUST have `Pod 1` Spines (`101/102`) configured as BGP Route Reflectors (`bgpInstPol`)—without Spine RRs, `Node 111–114` compute leaves NEVER learn external `L3Out` prefixes!',
        'No `0.0.0.0/0` Classification Collision: If `EXTEPG-CORP-WAN` uses `0.0.0.0/0` (`External Subnets`) alongside a more specific `EXTEPG-PARTNER` (`172.16.50.0/24`), verify longest-prefix `pcTag` zoning behavior and NEVER enable `Shared Route Control` / `Export` carelessly on `0.0.0.0/0`.',
        'Evidence Honesty: All `show bgp`, `show ip route vrf`, and `BFD` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Border Leaf `L3Out` Design HLD (Routed Subinterface vs SVI-over-vPC Decision Matrix + Spine RR Dependency).',
        'Border Leaf Addressing, Router-ID, `/31` Link, `ExtEPG` Flags & `Export/Import` Route-Map Table.',
        'Shadow-Cutover Plan, Failover Verification (`Node 115` shut) & Transit-Prevention Checklist.'
      ],
      gradingRubric: [
        { criterion: 'Interface Type Selection & Spine MP-BGP RR Prerequisite', weight: 25, expectation: 'Picks Routed Subinterface (explains SVI-over-vPC use case) and explicitly includes Spine `MP-BGP` Route Reflector config.' },
        { criterion: 'BD-to-L3Out Association & ExtEPG Flag Precision', weight: 25, expectation: 'Requires `public` BD subnet + `fvRsBDToOut` link, and separates `Import Security` from `Export/Import Route Control` flags.' },
        { criterion: 'Anti-Transit Route Control & Private Tier Isolation', weight: 25, expectation: 'Prevents `L3Out-to-L3Out` transit and keeps `BD-APP-102`/`BD-DB-103` `private`.' },
        { criterion: 'Shadow Cutover, BFD Failover, Abort & Defense', weight: 25, expectation: 'Stages via `AS-Path prepend`/shadow route-map, tests `Node 115` failover, and handles `0.0.0.0/0` LPM traps.' }
      ],
      referenceSolution: {
        hldSummary:
          'First enable `MP-BGP` Route Reflectors (`AS 65100`) on `ALPHA-SPINE-101/102`. Configure `L3OUT-WAN-BGP` across `ALPHA-BL-105` (`Node 115`, RID `10.250.254.115`) and `ALPHA-BL-106` (`Node 116`, RID `10.250.254.116`) using Routed Subinterfaces (`vlan-3901/3902`, `MTU 9000`, `BFD 150ms×3`) to `WAN-RTR-01/02` (`AS 65500`). Associate `BD-WEB-101` and `BD-ERP-104` (`public` subnets) via `fvRsBDToOut`, leave `BD-APP-102`/`BD-DB-103` `private`, apply an explicit `Export` route-map allowing only `10.101.1.0/24` and `10.104.1.0/24` (blocking transit to `L3OUT-CAMPUS-OSPF`), and attach `CON-WAN-TO-WEB` (`TCP/443`) to `EXTEPG-CORP-WAN`.',
        addressingMatrix: [
          'Spine RR & AS: `ALPHA-SPINE-101/102` (`bgpRRNodePEp`, `AS 65100`); `WAN-RTR-01/02` (`AS 65500`)',
          'Border Leaf RIDs & `/31` Links: `Node 115` `10.250.254.115/32`, `Eth1/47.3901` `10.250.253.0/31`; `Node 116` `10.250.254.116/32`, `Eth1/48.3902` `10.250.253.2/31`',
          'Access Chain: `SWP-BL-115-116` -> `IFP-BL-WAN` -> `IPG-L3OUT-WAN` (`MTU 9000`) -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC (3901-3910)`',
          'External EPG (`EXTEPG-CORP-WAN`): `172.16.0.0/12` (`Import Security`), `0.0.0.0/0` (`Import Security` only); Export Route-Map `RM-EXPORT-PROD` permits `10.101.1.0/24`, `10.104.1.0/24` only'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show bgp process vrf overlay-1` on `Node 111–116` shows Spine RRs `Established`; verify `L3OUT-WAN-BGP` `eBGP` + `BFD` `Up`; confirm `WAN-RTR-01` sees ONLY `10.101.1.0/24` and `10.104.1.0/24` (not `10.102`/`10.103` or OSPF campus routes).\n' +
          '2. Failover Verification: Shut `Node 115 Eth1/47`; confirm `BFD` triggers Border Leaf shift to `Node 116` in `<500ms` with zero `EPG-WEB` outage.\n' +
          '3. Abort Criteria & Rollback: Abort if `Node 111–114` compute leaves fail to receive `0.0.0.0/0` (missing Spine RR or missing `EXTEPG` contract), if `BD-DB-103` leaks externally, or if ACI becomes a transit path between WAN and Campus. Rollback: apply `route-map DENY-ALL` on `L3OUT-WAN-BGP` peers (`<15s`) to drain traffic back to legacy WAN core.\n' +
          '4. Defense Questions: (a) Why do Border Leaves show external BGP routes in `show bgp ipv4 unicast` while compute leaves show zero routes if Spine `MP-BGP` RR is missing? (b) Why does `BD-WEB-101` fail to advertise out `L3OUT-WAN-BGP` even when marked `public` if `fvRsBDToOut` is forgotten? (c) When MUST an `L3Out` use an SVI over `vPC` instead of Routed Subinterfaces?'
      }
    },
    {
      title: 'Проєкт 81: Резервований L3Out на двох Border Leaf (`ALPHA-BL-105/106` eBGP + OSPF)',
      roleFocus: 'Архітектор периметра ACI · Типи інтерфейсів L3Out, scope ExtEPG, керування маршрутами й анти-транзит',
      businessDrivers:
        'Забезпечити відмовостійку North-South маршрутизацію між `TEN-PRODUCTION` (`VRF-PROD`) і парою маршрутизаторів `WAN-RTR-01/02` (`AS 65500`) через `ALPHA-BL-105` (`Node 115`) і `ALPHA-BL-106` (`Node 116`), плюс резервний OSPF L3Out до кампусу без транзитних петель і з BFD-перемиканням за долі секунди.',
      requirements: [
        'Вибір типу інтерфейсів L3Out: порівняти (a) Routed `L3` port, (b) Routed Subinterface (`802.1Q`) та (c) SVI over `vPC` (лише для HSRP/VRRP чи active-standby FW). Обрати Routed Subinterface (`vlan-3901/3902`, `MTU 9000`, `BFD 150ms×3`).',
        'Модель обʼєктів, привʼязка BD і ExtEPG: налаштувати `L3OUT-WAN-BGP` (`RID 10.250.254.115`/`.116`), звʼязати `BD-WEB-101` і `BD-ERP-104` (`public`) через `fvRsBDToOut` та задати `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `0.0.0.0/0` лише `Import Security`).',
        'Керування маршрутами й анти-транзит: експортувати лише `10.101.1.0/24` і `10.104.1.0/24`, лишити `BD-APP-102`/`BD-DB-103` `private`, заблокувати транзит між `L3OUT-WAN-BGP` і `L3OUT-CAMPUS-OSPF` та перевірити `MP-BGP` Route Reflector на Spine `101/102`.',
        'Етапне перемикання, пілот і відкат: тіньовий запуск на `Node 115` із `AS-Path prepend`, тест обриву BFD на `Node 115`, критерії зупинки при транзиті та швидке гасіння `route-map`.'
      ],
      constraints: [
        'Обовʼязковий Spine BGP RR: без налаштування `ALPHA-SPINE-101/102` як `MP-BGP` Route Reflector листи `111–114` не отримають жодного зовнішнього маршруту з `L3Out`.',
        'Безпека класифікації `0.0.0.0/0`: не змішувати `Export`/`Route Control` прапорці на загальному `0.0.0.0/0` без route-map.',
        'Чесність доказів: усі виводи `show bgp`, `show ip route vrf` і `BFD` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD граничного L3Out (Routed Subinterface vs SVI-over-vPC + залежність Spine RR).',
        'Таблиця RID, `/31`, прапорців `ExtEPG` і політик `Export/Import`.',
        'План тіньового запуску, тест відмови `Node 115` і чекліст анти-транзиту.'
      ],
      gradingRubric: [
        { criterion: 'Вибір інтерфейсу та обовʼязковий Spine MP-BGP RR', weight: 25, expectation: 'Обирає Routed Subinterface і явно включає конфігурацію Spine Route Reflector.' },
        { criterion: 'Звʼязок BD-to-L3Out і точність прапорців ExtEPG', weight: 25, expectation: 'Перевіряє `public` + `fvRsBDToOut` і розділяє `Import Security` та `Route Control`.' },
        { criterion: 'Анти-транзитний контроль і приватність App/DB', weight: 25, expectation: 'Блокує транзит `L3Out-to-L3Out` і лишає `BD-APP-102`/`BD-DB-103` `private`.' },
        { criterion: 'Тіньовий запуск, BFD failover, зупинка й захист', weight: 25, expectation: 'Тестує `Node 115` shut, пояснює зникнення маршрутів на compute-листах і LPM `0.0.0.0/0`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Увімкнути `MP-BGP` Route Reflector (`AS 65100`) на `ALPHA-SPINE-101/102`. Налаштувати `L3OUT-WAN-BGP` на `Node 115/116` (`RID .115/.116`) через Routed Subinterface (`vlan-3901/3902`, `MTU 9000`, `BFD 150ms×3`) до `WAN-RTR-01/02` (`AS 65500`). Привʼязати `BD-WEB-101` і `BD-ERP-104` (`public`) через `fvRsBDToOut`, експортувати лише ці дві підмережі та захистити `EXTEPG-CORP-WAN` контрактом.',
        addressingMatrix: [
          'Spine RR та AS: `ALPHA-SPINE-101/102` (`AS 65100`), `WAN-RTR-01/02` (`AS 65500`)',
          'Border Leaf RID і `/31`: `Node 115` `10.250.254.115/32`, `10.250.253.0/31`; `Node 116` `10.250.254.116/32`, `10.250.253.2/31`',
          'Ланцюг доступу: `SWP-BL-115-116` -> `IFP-BL-WAN` -> `IPG-L3OUT-WAN` (`MTU 9000`) -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC`',
          'ExtEPG: `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `0.0.0.0/0` лише `Import Security`); Export-карта лише `10.101.1.0/24`, `10.104.1.0/24`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `show bgp process vrf overlay-1` (`Established` зі Spine RR), BFD `Up`, `WAN-RTR-01` отримує виключно `10.101.1.0/24` і `10.104.1.0/24`.\n' +
          '2. Тест відмови: вимкнути `Node 115 Eth1/47`; трафік перемикається на `Node 116` за `<500ms`.\n' +
          '3. Критерії зупинки та відкат: зупинка при відсутності маршрутів на `Node 111–114`, витоку `BD-DB-103` або транзиті WAN↔Campus. Відкат — `route-map DENY-ALL` на пірах (<15 с).\n' +
          '4. Питання захисту: (a) Чому Border Leaf бачить зовнішні маршрути, а compute-листи — ні без Spine RR? (b) Чому `BD-WEB-101` (`public`) не анонсується без `fvRsBDToOut`? (c) Коли потрібне SVI over `vPC` на L3Out?'
      }
    },
    {
      title: 'Projekt 81: Redundantny L3Out na dwóch Border Leafach (`ALPHA-BL-105/106` eBGP + OSPF)',
      roleFocus: 'Architekt Krawędzi ACI · Typy interfejsów L3Out, zakres ExtEPG, kontrola tras i anty-tranzyt',
      businessDrivers:
        'Zapewnij odporny na awarie routing North-South między `TEN-PRODUCTION` (`VRF-PROD`) a routerami WAN `WAN-RTR-01/02` (`AS 65500`) przez `ALPHA-BL-105` (`Node 115`) i `ALPHA-BL-106` (`Node 116`), wraz z zapasowym OSPF L3Out do kampusu bez pętli tranzytowych i z przełączeniem `BFD` poniżej sekundy.',
      requirements: [
        'Wybór interfejsów L3Out: porównaj (a) Routed `L3` port, (b) Routed Subinterface (`802.1Q`) oraz (c) SVI over `vPC` (tylko pod HSRP/VRRP lub klastry FW active-standby). Wybierz Routed Subinterface (`vlan-3901/3902`, `MTU 9000`, `BFD 150ms×3`).',
        'Model obiektów, powiązanie BD i ExtEPG: skonfiguruj `L3OUT-WAN-BGP` (`RID 10.250.254.115`/`.116`), podepnij `BD-WEB-101` i `BD-ERP-104` (`public`) przez `fvRsBDToOut` oraz zdefiniuj `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `0.0.0.0/0` tylko `Import Security`).',
        'Kontrola tras i anty-tranzyt: rozgłaszaj wyłącznie `10.101.1.0/24` i `10.104.1.0/24`, zostaw `BD-APP-102`/`BD-DB-103` jako `private`, zablokuj tranzyt między `L3OUT-WAN-BGP` a `L3OUT-CAMPUS-OSPF` oraz zweryfikuj Route Reflectory `MP-BGP` na Spine `101/102`.',
        'Etapowe przełączenie, pilotaż i wycofanie: uruchomienie w cieniu na `Node 115` z `AS-Path prepend`, test odcięcia BFD na `Node 115`, progi przerwania przy tranzycie oraz szybki `route-map` rollback.'
      ],
      constraints: [
        'Wymagany Spine BGP RR: bez konfiguracji `ALPHA-SPINE-101/102` jako Route Reflector `MP-BGP` leafy obliczeniowe `111–114` nigdy nie otrzymają tras zewnętrznych z `L3Out`.',
        'Bezpieczeństwo klasyfikacji `0.0.0.0/0`: nie łącz flag `Export`/`Route Control` na `0.0.0.0/0` bez ścisłej route-mapy.',
        'Uczciwość dowodów: wydruki `show bgp`, `show ip route vrf` i `BFD` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD brzegowego L3Out (Routed Subinterface vs SVI-over-vPC + zależność Spine RR).',
        'Tabela RID, `/31`, flag `ExtEPG` i polityk `Export/Import`.',
        'Plan wdrożenia w cieniu, test awarii `Node 115` i lista kontrolna anty-tranzytu.'
      ],
      gradingRubric: [
        { criterion: 'Dobór interfejsu i wymóg Spine MP-BGP RR', weight: 25, expectation: 'Wybiera Routed Subinterface i jawnie uwzględnia konfigurację Spine Route Reflector.' },
        { criterion: 'Powiązanie BD-to-L3Out i precyzja flag ExtEPG', weight: 25, expectation: 'Weryfikuje `public` + `fvRsBDToOut` i rozdziela `Import Security` od `Route Control`.' },
        { criterion: 'Kontrola anty-tranzytowa i prywatność App/DB', weight: 25, expectation: 'Blokuje tranzyt `L3Out-to-L3Out` i zachowuje `BD-APP-102`/`BD-DB-103` jako `private`.' },
        { criterion: 'Wdrożenie w cieniu, BFD failover, przerwanie i obrona', weight: 25, expectation: 'Testuje odcięcie `Node 115`, wyjaśnia brak tras na leafach bez RR i pułapki LPM `0.0.0.0/0`.' }
      ],
      referenceSolution: {
        hldSummary:
          'Włącz `MP-BGP` Route Reflector (`AS 65100`) na `ALPHA-SPINE-101/102`. Skonfiguruj `L3OUT-WAN-BGP` na `Node 115/116` (`RID .115/.116`) przez Routed Subinterface (`vlan-3901/3902`, `MTU 9000`, `BFD 150ms×3`) do `WAN-RTR-01/02` (`AS 65500`). Powiąż `BD-WEB-101` i `BD-ERP-104` (`public`) przez `fvRsBDToOut`, eksportuj wyłącznie te dwie podsieci i przypnij kontrakt do `EXTEPG-CORP-WAN`.',
        addressingMatrix: [
          'Spine RR i AS: `ALPHA-SPINE-101/102` (`AS 65100`), `WAN-RTR-01/02` (`AS 65500`)',
          'RID i `/31` Border Leafów: `Node 115` `10.250.254.115/32`, `10.250.253.0/31`; `Node 116` `10.250.254.116/32`, `10.250.253.2/31`',
          'Łańcuch dostępu: `SWP-BL-115-116` -> `IFP-BL-WAN` -> `IPG-L3OUT-WAN` (`MTU 9000`) -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC`',
          'ExtEPG: `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `0.0.0.0/0` tylko `Import Security`); Export route-map dopuszcza tylko `10.101.1.0/24`, `10.104.1.0/24`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `show bgp process vrf overlay-1` (`Established` ze Spine RR), BFD `Up`, `WAN-RTR-01` widzi wyłącznie `10.101.1.0/24` i `10.104.1.0/24`.\n' +
          '2. Test awarii: wyłącz `Node 115 Eth1/47`; ruch przechodzi na `Node 116` w `<500ms`.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy braku tras na `Node 111–114`, wycieku `BD-DB-103` lub tranzycie WAN↔Campus. Wycofanie — `route-map DENY-ALL` na peerach (<15 s).\n' +
          '4. Pytania obrony: (a) Czemu Border Leaf ma trasy zewnętrzne, a leafy obliczeniowe nie bez Spine RR? (b) Czemu `BD-WEB-101` (`public`) nie rozgłasza się bez `fvRsBDToOut`? (c) Kiedy na L3Out konieczne jest SVI over `vPC`?'
      }
    }
  );

  // #82: ACI Multi-Pod
  regArch(
    {
      id: 'arch-aci-multipod',
      title: 'Capstone 82: ACI Multi-Pod (`DC-ALPHA` Pod 1 ↔ `DC-BETA` Pod 2 across IPN PIM BiDir)',
      roleFocus: 'Multi-Pod ACI Architect · IPN OSPF/DHCP Relay/PIM BiDir, 9150B MTU, APIC Placement & Fault Coupling',
      businessDrivers:
        'Expand EuroForge single-policy ACI administration from `DC-ALPHA` (`Pod 1`) into metro partner `DC-BETA` (`Pod 2`, `18 km` / `0.9 ms` RTT) under ONE unified APIC cluster so stretched BDs/EPGs and vSphere clusters operate seamlessly across pods while keeping intra-pod leaf-spine underlays independent.',
      requirements: [
        'Multi-Pod vs Multi-Site vs Stretched-Fabric Options: Contrast (a) Single-Pod stretched spine links over dark fiber, (b) **ACI Multi-Pod** (single APIC cluster + `IPN` with OSPF/DHCP-Relay/PIM BiDir), and (c) ACI Multi-Site (`NDO` + independent APIC clusters). Justify Multi-Pod for unified policy/operational simplicity within metro RTT (`<= 50 ms`) while explicitly accepting shared APIC/Tenant fault domain.',
        'IPN Underlay, Addressing & Protocol Stack: Design `IPN-RTR-01/02` connecting `ALPHA-SPINE-101/102` and `BETA-SPINE-201/202` with `OSPF` (`Area 0`), `DHCP Relay` (for `Pod 2` `TEP 10.1.0.0/16` dynamic allocation from `Pod 1` APIC DHCP server), `PIM BiDir` (`Rendezvous Point` on `IPN` for `GIPo 225.0.0.0/15` BUM multicast), and strict `MTU 9150B` (or `9216B`) end-to-end (`iVXLAN + 50B` + `CoS/DSCP` preservation).',
        'APIC Placement, Quorum & Failure Domains: Place `APIC-ALPHA-01/02` in `Pod 1` and `APIC-ALPHA-03` in `Pod 2` (or `2+1` with standby/witness awareness), analyzing what breaks if `Pod 1 <-> Pod 2` IPN splits (`Pod 1` keeps `2/3` quorum read-write; isolated `Pod 2` APIC-03 enters minority read-only while `Pod 2` local data plane survives).',
        'Phased Bring-Up, Pilot, Abort & Rollback: Verify `IPN` `MTU 9150 df-bit` + `PIM BiDir` DF election + `DHCP Relay` BEFORE `Pod 2` Spine/Leaf discovery, pilot `Pod 2` registration + cross-pod `MP-BGP EVPN` Type-2/COOP sync, set abort gates on `GIPo` BUM loops or `IPN` RTT/loss, and document `Pod 2` decommission boundary.'
      ],
      constraints: [
        'Single Policy Fault Domain: Multi-Pod shares ONE APIC cluster and ONE MIT database—a tenant misconfiguration or bad contract pushed in `Pod 1` affects `Pod 2` simultaneously.',
        'Mandatory IPN Requirements: `PIM BiDir` (not PIM-SM!) for `GIPo 225.0.0.0/15`, `DHCP Relay` for `Infra VLAN 3967` / `Pod 2` TEP, and `MTU >= 9150B` across every IPN hop are non-negotiable.',
        'Evidence Honesty: All `PIM BiDir`, `MP-BGP EVPN`, and `MTU 9150` outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Multi-Pod vs Multi-Site Architectural Decision Matrix (RTT, Blast Radius, APIC Quorum).',
        'IPN Specification (`Pod 1 TEP 10.0.0.0/16`, `Pod 2 TEP 10.1.0.0/16`, `GIPo`, `RP`, `OSPF`, `DHCP Relay`, `MTU 9150+`, `Subinterfaces`).',
        'Pod 2 Commissioning Sequence, Split-Brain Failure Matrix & Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'Multi-Pod vs Multi-Site Justification & Blast Radius Honesty', weight: 25, expectation: 'Clearly weighs single-APIC simplicity against shared policy blast radius and metro RTT limits.' },
        { criterion: 'IPN Stack (OSPF + DHCP Relay + PIM BiDir + 9150B MTU)', weight: 25, expectation: 'Specifies `PIM BiDir` (not SM), `DHCP Relay` on IPN spine interfaces (`Infra VLAN`), `9150B+` MTU, and `TEP` pools (`10.0/16` vs `10.1/16`).' },
        { criterion: 'APIC Placement, Split-Brain Behavior & Spine MP-BGP EVPN', weight: 25, expectation: 'Models `2+1` APIC split (`Pod 1` R/W, `Pod 2` R/O + data-plane survival) and Spine-to-Spine `MP-BGP EVPN`.' },
        { criterion: 'Prechecks, Pilot Sequence, Abort Criteria & Defense', weight: 25, expectation: 'Tests `MTU 9150 df-bit`, `RP` DF election, and `Pod 2` discovery order with clear abort triggers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `Pod 1` (`DC-ALPHA`, `TEP 10.0.0.0/16`) and `Pod 2` (`DC-BETA`, `TEP 10.1.0.0/16`) bridged by redundant `IPN-RTR-01/02` running `OSPF` (`Area 0`), `DHCP Relay` on Spine-facing subinterfaces (`vlan-4` / `Infra`), `PIM BiDir` with redundant Phantom/Anycast RP for `225.0.0.0/15`, and `MTU 9216B` (`>=9150B` required). Spine pairs (`101/102` ↔ `201/202`) peer via `MP-BGP EVPN` + `IS-IS` over IPN to exchange endpoint MAC/IP COOP state across pods. Place `APIC-01/02` in `Pod 1` and `APIC-03` in `Pod 2`: during an IPN cut, `Pod 1` retains `2/3` quorum and `Pod 2` keeps forwarding local traffic undisturbed.',
        addressingMatrix: [
          'Pod TEPs: `Pod 1 (DC-ALPHA)` `10.0.0.0/16`; `Pod 2 (DC-BETA)` `10.1.0.0/16`; `Infra VLAN 3967`',
          'IPN Links (`MTU 9216B`): `ALPHA-SPINE-101/102` <-> `IPN-RTR-01/02` (`10.250.200.0/30..12/30`), `BETA-SPINE-201/202` <-> `IPN-RTR-01/02` (`10.250.201.0/30..12/30`)',
          'IPN Multicast & DHCP: `PIM BiDir` `GIPo 225.0.0.0/15` (`RP 10.250.200.254`), `DHCP Relay` -> `APIC Pod 1` TEP DHCP',
          'APIC Quorum (`2+1`): `APIC-01/02` in `Pod 1` (`10.250.0.11/.12`), `APIC-03` in `Pod 2` (`10.250.0.13` via L2/routed OOB)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `ping <ipn-peer> df-bit packet-size 9150`, `show ip pim rp` (`bidir` active on `IPN-RTR-01/02`), `Pod 2` Spines receive `10.1.0.x` TEPs via DHCP relay, and `MP-BGP EVPN` sessions establish between `ALPHA-SPINE` and `BETA-SPINE`.\n' +
          '2. Business Verification: Stretch `BD-APP-102` across `Pod 1` and `Pod 2` (with local `Pod 2` L3Out optimization option or `Pod 1` egress); verify cross-pod ping, ARP suppression/GIPo BUM delivery, and `IPN` split simulation (`Pod 2` local forwarding `0%` loss).\n' +
          '3. Abort Criteria & Rollback: Abort if `df-bit 9150` fails anywhere in IPN, `Pod 2` Spine/Leaf stays stuck in `Discovering` (`DHCP Relay` / `Infra` mismatch), or `PIM BiDir` duplicates BUM frames. Rollback: decommission `Pod 2` nodes and delete `Pod 2` fabric policy before migrating workloads.\n' +
          '4. Defense Questions: (a) Why does ACI Multi-Pod mandate `PIM BiDir` over `PIM-SM` for IPN multicast? (b) What fails if `MTU` on `IPN-RTR-01` is left at `9000` instead of `>= 9150`? (c) If `IPN` fails completely, why must you NOT turn on a temporary rogue APIC in `Pod 2`?'
      }
    },
    {
      title: 'Проєкт 82: ACI Multi-Pod (`DC-ALPHA` Pod 1 ↔ `DC-BETA` Pod 2 через IPN PIM BiDir)',
      roleFocus: 'Архітектор Multi-Pod ACI · IPN OSPF/DHCP Relay/PIM BiDir, MTU 9150B, розміщення APIC і домени відмов',
      businessDrivers:
        'Розширити єдине управління Cisco ACI з `DC-ALPHA` (`Pod 1`) на партнерський майданчик `DC-BETA` (`Pod 2`, `18 км` / `0.9 мс` RTT) під ОДНИМ кластером APIC для розтягнутих BD/EPG і кластерів vSphere зі збереженням незалежних локальних underlay.',
      requirements: [
        'Multi-Pod проти Multi-Site та розтягнутої фабрики: порівняти (a) розтягнуті Spine-лінки, (b) **ACI Multi-Pod** (один кластер APIC + `IPN`) і (c) Multi-Site (`NDO` + окремі APIC). Обґрунтувати Multi-Pod простотою єдиної політики в межах `<= 50 ms` RTT, чесно фіксуючи спільний домен відмов APIC/Tenant.',
        'IPN Underlay, адресація і стек протоколів: зʼєднати `ALPHA-SPINE-101/102` і `BETA-SPINE-201/202` через `IPN-RTR-01/02` (`OSPF Area 0`, `DHCP Relay` для видачі `TEP 10.1.0.0/16` в `Pod 2`, `PIM BiDir` для `GIPo 225.0.0.0/15`, і наскрізний `MTU 9150B`/`9216B`).',
        'Розміщення APIC, кворум і розрив IPN: схема `2+1` (`APIC-01/02` у `Pod 1`, `APIC-03` у `Pod 2`) — при розриві IPN `Pod 1` лишається `2/3` R/W, а `Pod 2` переходить у R/O із повним виживанням локального data-plane.',
        'Поетапний запуск, пілот, зупинка й відкат: перевірити `MTU 9150 df-bit`, DF-вибори `PIM BiDir` і `DHCP Relay` ДО реєстрації `Pod 2`, перевірити `MP-BGP EVPN` між Spine та описати процедуру виведення `Pod 2`.'
      ],
      constraints: [
        'Спільний домен відмов політик: Multi-Pod має єдиний кластер APIC і базу MIT — помилковий контракт у `Pod 1` миттєво діє в `Pod 2`.',
        'Обовʼязкові вимоги IPN: лише `PIM BiDir` (не PIM-SM!) для `225.0.0.0/15`, `DHCP Relay` на інтерфейсах до Spine і наскрізний `MTU >= 9150B`.',
        'Чесність доказів: усі виводи `PIM BiDir`, `MP-BGP EVPN` і `MTU 9150` є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця вибору Multi-Pod vs Multi-Site (RTT, радіус ураження, кворум APIC).',
        'Специфікація IPN (`Pod 1 10.0/16`, `Pod 2 10.1/16`, `GIPo`, `RP`, `OSPF`, `DHCP Relay`, `MTU 9150+`).',
        'Послідовність запуску Pod 2, матриця split-brain і захист архітектури.'
      ],
      gradingRubric: [
        { criterion: 'Обґрунтування Multi-Pod проти Multi-Site і чесний радіус ураження', weight: 25, expectation: 'Зважує простоту єдиного APIC проти спільного домену відмов політики й ліміту RTT.' },
        { criterion: 'Стек IPN (OSPF + DHCP Relay + PIM BiDir + 9150B MTU)', weight: 25, expectation: 'Задає `PIM BiDir` (не SM), `DHCP Relay` для `Pod 2` TEP, `9150B+` MTU і пули `10.0/16` vs `10.1/16`.' },
        { criterion: 'Розміщення APIC, split-brain і Spine MP-BGP EVPN', weight: 25, expectation: 'Моделює `2+1` APIC розрив (`Pod 1` R/W, `Pod 2` R/O + трафік іде) і `MP-BGP EVPN` між Spine.' },
        { criterion: 'Передперевірки, порядок запуску, зупинка й захист', weight: 25, expectation: 'Тестує `MTU 9150 df-bit`, `RP` DF і порядок discovery `Pod 2` з чіткими воротами зупинки.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `Pod 1` (`DC-ALPHA`, `TEP 10.0.0.0/16`) і `Pod 2` (`DC-BETA`, `TEP 10.1.0.0/16`) через резервовані `IPN-RTR-01/02` з `OSPF Area 0`, `DHCP Relay`, `PIM BiDir` (Anycast/Phantom RP для `225.0.0.0/15`) та `MTU 9216B` (`>=9150B`). Пари Spine (`101/102` ↔ `201/202`) піднімають `MP-BGP EVPN` для обміну COOP-станом. Кворум APIC `2+1` (`APIC-01/02` у `Pod 1`, `APIC-03` у `Pod 2`) зберігає роботу локального трафіку при розриві IPN.',
        addressingMatrix: [
          'TEP Pod-ів: `Pod 1` `10.0.0.0/16`; `Pod 2` `10.1.0.0/16`; `Infra VLAN 3967`',
          'Лінки IPN (`MTU 9216B`): `ALPHA-SPINE` <-> `IPN-RTR` (`10.250.200.0/30..12/30`), `BETA-SPINE` <-> `IPN-RTR` (`10.250.201.0/30..12/30`)',
          'Multicast і DHCP IPN: `PIM BiDir` `GIPo 225.0.0.0/15` (`RP 10.250.200.254`), `DHCP Relay` -> `APIC Pod 1`',
          'Кворум APIC (`2+1`): `APIC-01/02` у `Pod 1` (`10.250.0.11/.12`), `APIC-03` у `Pod 2` (`10.250.0.13`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `ping <ipn-peer> df-bit packet-size 9150`, `show ip pim rp` (`bidir`), видача `10.1.0.x` для `BETA-SPINE` через `DHCP Relay` і сесії `MP-BGP EVPN`.\n' +
          '2. Бізнес-перевірка: розтягнення `BD-APP-102` на `Pod 1` і `Pod 2`, перевірка міжподового пінгу, BUM і симуляція розриву IPN (`0%` втрат усередині `Pod 2`).\n' +
          '3. Критерії зупинки та відкат: зупинка при провалі `df-bit 9150`, зависанні `Pod 2` у `Discovering` або дублюванні BUM у `PIM BiDir`. Відкат — декомісія вузлів `Pod 2` до перенесення навантажень.\n' +
          '4. Питання захисту: (a) Чому Multi-Pod вимагає саме `PIM BiDir`, а не `PIM-SM`? (b) Що зламається при `MTU 9000` на `IPN-RTR-01`? (c) Чому не можна піднімати зайвий APIC у `Pod 2` при втраті IPN?'
      }
    },
    {
      title: 'Projekt 82: ACI Multi-Pod (`DC-ALPHA` Pod 1 ↔ `DC-BETA` Pod 2 przez IPN PIM BiDir)',
      roleFocus: 'Architekt Multi-Pod ACI · IPN OSPF/DHCP Relay/PIM BiDir, MTU 9150B, rozmieszczenie APIC i domeny awarii',
      businessDrivers:
        'Rozszerz jednolite zarządzanie Cisco ACI z `DC-ALPHA` (`Pod 1`) na partnerski ośrodek `DC-BETA` (`Pod 2`, `18 km` / `0.9 ms` RTT) pod JEDNYM klastrem APIC, umożliwiając rozciągnięte BD/EPG i klastry vSphere przy zachowaniu niezależnych lokalnych underlayów.',
      requirements: [
        'Porównanie Multi-Pod vs Multi-Site vs Stretched-Fabric: zestaw (a) rozciągnięte łącza Spine, (b) **ACI Multi-Pod** (jeden klaster APIC + `IPN`) oraz (c) Multi-Site (`NDO` + niezależne klastry APIC). Uzasadnij Multi-Pod prostotą jednej polityki w limicie `<= 50 ms` RTT, uczciwie akceptując wspólną domenę awarii APIC/Tenant.',
        'Underlay IPN, adresacja i stos protokołów: połącz `ALPHA-SPINE-101/102` i `BETA-SPINE-201/202` przez `IPN-RTR-01/02` (`OSPF Area 0`, `DHCP Relay` dla puli `TEP 10.1.0.0/16` w `Pod 2`, `PIM BiDir` dla `GIPo 225.0.0.0/15`, i spójne `MTU 9150B`/`9216B`).',
        'Rozmieszczenie APIC, kworum i podział IPN: układ `2+1` (`APIC-01/02` w `Pod 1`, `APIC-03` w `Pod 2`) — po przecięciu IPN `Pod 1` zachowuje kworum `2/3` R/W, a `Pod 2` przechodzi w R/O przy działającym lokalnym Data-Plane.',
        'Sekwencja uruchomienia, pilotaż, przerwanie i wycofanie: zweryfikuj `MTU 9150 df-bit`, elekcję DF `PIM BiDir` i `DHCP Relay` PRZED rejestracją `Pod 2`, przetestuj `MP-BGP EVPN` między Spine i określ granice wycofania `Pod 2`.'
      ],
      constraints: [
        'Wspólna domena awarii polityki: Multi-Pod dzieli jeden klaster APIC i jedną bazę MIT — błędny kontrakt w `Pod 1` wpływa natychmiast na `Pod 2`.',
        'Obowiązkowe wymogi IPN: wyłącznie `PIM BiDir` (nie PIM-SM!) dla `225.0.0.0/15`, `DHCP Relay` na interfejsach Spine i `MTU >= 9150B` na każdym skoku IPN.',
        'Uczciwość dowodów: wydruki `PIM BiDir`, `MP-BGP EVPN` i `MTU 9150` to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz decyzji Multi-Pod vs Multi-Site (RTT, promień rażenia, kworum APIC).',
        'Specyfikacja IPN (`Pod 1 10.0/16`, `Pod 2 10.1/16`, `GIPo`, `RP`, `OSPF`, `DHCP Relay`, `MTU 9150+`).',
        'Sekwencja włączenia Pod 2, macierz split-brain i brief obronny.'
      ],
      gradingRubric: [
        { criterion: 'Uzasadnienie Multi-Pod vs Multi-Site i uczciwy promień rażenia', weight: 25, expectation: 'Wyważa prostotę jednego APIC wobec wspólnej domeny awarii polityk i limitu RTT.' },
        { criterion: 'Stos IPN (OSPF + DHCP Relay + PIM BiDir + 9150B MTU)', weight: 25, expectation: 'Wymaga `PIM BiDir` (nie SM), `DHCP Relay` dla TEP `Pod 2`, `MTU 9150B+` i pul `10.0/16` vs `10.1/16`.' },
        { criterion: 'Rozmieszczenie APIC, split-brain i Spine MP-BGP EVPN', weight: 25, expectation: 'Modeluje podział `2+1` APIC (`Pod 1` R/W, `Pod 2` R/O + lokalny ruch działa) i `MP-BGP EVPN` między Spine.' },
        { criterion: 'Prechecki, kolejność uruchomienia, przerwanie i obrona', weight: 25, expectation: 'Testuje `MTU 9150 df-bit`, DF na `RP` i kolejność discovery `Pod 2` z jasnymi progami przerwania.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `Pod 1` (`DC-ALPHA`, `TEP 10.0.0.0/16`) i `Pod 2` (`DC-BETA`, `TEP 10.1.0.0/16`) połączone przez redundantne `IPN-RTR-01/02` z `OSPF Area 0`, `DHCP Relay`, `PIM BiDir` (Anycast/Phantom RP dla `225.0.0.0/15`) i `MTU 9216B` (`>=9150B`). Pary Spine (`101/102` ↔ `201/202`) zestawiają `MP-BGP EVPN` do wymiany stanu COOP. Kworum APIC `2+1` (`APIC-01/02` w `Pod 1`, `APIC-03` w `Pod 2`) utrzymuje ruch lokalny w `Pod 2` podczas awarii IPN.',
        addressingMatrix: [
          'Pule TEP Podów: `Pod 1` `10.0.0.0/16`; `Pod 2` `10.1.0.0/16`; `Infra VLAN 3967`',
          'Łącza IPN (`MTU 9216B`): `ALPHA-SPINE` <-> `IPN-RTR` (`10.250.200.0/30..12/30`), `BETA-SPINE` <-> `IPN-RTR` (`10.250.201.0/30..12/30`)',
          'Multicast i DHCP IPN: `PIM BiDir` `GIPo 225.0.0.0/15` (`RP 10.250.200.254`), `DHCP Relay` -> `APIC Pod 1`',
          'Kworum APIC (`2+1`): `APIC-01/02` w `Pod 1` (`10.250.0.11/.12`), `APIC-03` w `Pod 2` (`10.250.0.13`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: `ping <ipn-peer> df-bit packet-size 9150`, `show ip pim rp` (`bidir`), pobranie `10.1.0.x` przez `BETA-SPINE` z `DHCP Relay` oraz sesje `MP-BGP EVPN`.\n' +
          '2. Weryfikacja biznesowa: rozciągnięcie `BD-APP-102` na `Pod 1` i `Pod 2`, test pinga międzypodowego, BUM i symulacja przecięcia IPN (`0%` strat wewnątrz `Pod 2`).\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy błędzie `df-bit 9150`, utknięciu `Pod 2` w `Discovering` lub duplikacji BUM w `PIM BiDir`. Wycofanie — dekomisja węzłów `Pod 2` przed migracją obciążeń.\n' +
          '4. Pytania obrony: (a) Czemu Multi-Pod wymusza `PIM BiDir` zamiast `PIM-SM`? (b) Co psuje `MTU 9000` na `IPN-RTR-01`? (c) Dlaczego nie wolno dostawiać awaryjnego APIC w `Pod 2` przy awarii IPN?'
      }
    }
  );

  // #83: ACI Multi-Site ISN & NDO
  regArch(
    {
      id: 'arch-aci-multisite-ndo',
      title: 'Capstone 83: ACI Multi-Site ISN & NDO (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)',
      roleFocus: 'Principal Multi-Site ACI Architect · NDO 4.x Schemas, ISN Head-End Replication, O-UTEP/M-TEP & DR Sequencing',
      businessDrivers:
        'Interconnect three independent EuroForge ACI fabrics—`DC-ALPHA` (`Site 1`, `TEP 10.0.0.0/16`), `DC-BETA` (`Site 2`, `TEP 10.1.0.0/16`), and `DR-GAMMA` (`Site 3`, `TEP 10.2.0.0/16`)—separated by up to `680 km` (`~11 ms` RTT), isolating APIC fault domains per site while orchestrating selective stretched L2/L3 policies and deterministic DR failover via `NDO-CLUSTER-01` (`10.250.0.50`).',
      requirements: [
        'Multi-Site (`NDO` + `ISN`) vs Multi-Pod Architectural Choice: Justify why `680 km` + `3`-site fault isolation mandates **ACI Multi-Site** (3 independent APIC clusters, no shared `APIC` fate, `ISN` carrying pure IP/OSPF + `MP-BGP EVPN` spine-to-spine with **head-end replication**—zero `PIM BiDir` or `DHCP Relay` across WAN!).',
        'ISN, Spine VIPs & NDO Schema Object Model: Assign unique `Site-IDs` (`1`, `2`, `3`), `TEP` pools (`10.0/16`, `10.1/16`, `10.2/16`), Spine Multi-Site VIPs (`O-UTEP` Unicast / `M-TEP` Multicast/BUM Anycast on `ALPHA-SPINE`, `BETA-SPINE`, `GAMMA-SPINE`), `MTU 9150B+` (`df-bit`) across `ISN`, and `NDO-CLUSTER-01` (`10.250.0.50`) templates distinguishing **Stretched** (`TEN-PRODUCTION` `VRF-PROD` + `BD-WEB-101` L2/L3) vs **Site-Local** (`L3OUT-WAN-BGP` local ingress/egress per site, `BD-ERP-104` site-local) + `Shadow EPG` `pcTag` translation.',
        'Security, Capacity & DR Failover Sequencing: Model `NDO` schema blast radius (separate `Schema-Shared`, `Schema-Prod-Stretched`, `Schema-SiteLocal-DR`), prevent cross-site WAN tromboning (site-local `L3Out` default routes with `BGP` `AS-Path`/`MED` affinity), calculate head-end replication BUM fan-out over `ISN`, and sequence `DC-ALPHA` -> `DR-GAMMA` failover (`Storage Sync -> DNS/GSLB or BGP Prefix Shift -> Verify Contracts/Shadow pcTag`).',
        'Phased Bring-Up, Brownfield Import, Abort & Rollback: Sequence `NDO` site onboarding -> `ISN` `df-bit` + `MP-BGP EVPN` -> single stretched test schema (`VRF-DR-TEST`) -> production templates, define `NDO` `Deploy` abort gates (schema drift / `Shadow` translation failure), and explain `NDO` vs APIC rollback boundaries.'
      ],
      constraints: [
        'Independent Site Fate: An `APIC` upgrade failure or local loop in `DC-ALPHA` must NEVER destabilize `DC-BETA` or `DR-GAMMA` control planes.',
        'No WAN Multicast Dependency: `ISN` routers run ONLY unicast `OSPF` + `MTU 9150+` + `DSCP`; NEVER require `PIM BiDir` over `680 km` carrier WAN.',
        'Evidence Honesty: All `NDO` deploy states, `O-UTEP`/`M-TEP` routes, and DR failover timings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '3-Site ACI Multi-Site HLD (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN`, `NDO-CLUSTER-01`).',
        'Multi-Site Addressing & `NDO` Template Allocation Table (`Site-ID`, `TEP`, `O-UTEP`/`M-TEP`, Stretched vs Site-Local objects).',
        'DR Failover Sequencing Runbook, `NDO` Drift/Rollback Limits & Executive Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'Multi-Site Fault Isolation & ISN Simplicity (No PIM BiDir)', weight: 25, expectation: 'Contrasts Multi-Site vs Multi-Pod accurately, removes `PIM BiDir`/`DHCP Relay` from WAN, and uses head-end replication.' },
        { criterion: 'Spine O-UTEP/M-TEP VIPs, Shadow EPG & NDO Schema Split', weight: 25, expectation: 'Defines `O-UTEP` vs `M-TEP`, `Shadow` `pcTag` translation across sites, and clean Stretched vs Site-Local `NDO` templates.' },
        { criterion: 'Anti-Trombone L3Out, BUM Fan-Out & DR Sequencing', weight: 25, expectation: 'Avoids WAN tromboning via site-local `L3Out` preferences and orders Storage -> BGP/DNS -> Contract checks.' },
        { criterion: 'NDO Deploy Gates, Rollback Boundaries & Defense Qs', weight: 25, expectation: 'Audits `NDO` drift/import before `Deploy`, explains `NDO` state vs APIC snapshot limits, and defends every choice.' }
      ],
      referenceSolution: {
        hldSummary:
          'Operate three autonomous APIC clusters—`Site 1` (`DC-ALPHA`, `TEP 10.0.0.0/16`), `Site 2` (`DC-BETA`, `TEP 10.1.0.0/16`), and `Site 3` (`DR-GAMMA`, `TEP 10.2.0.0/16`)—orchestrated by `NDO-CLUSTER-01` (`10.250.0.50`). Spines at each site peer via `MP-BGP EVPN` across a unicast-only `OSPF` `ISN` (`MTU 9216B`, zero `PIM BiDir`) using `O-UTEP` (unicast Anycast VIP) and `M-TEP` (BUM head-end replication VIP). Split `NDO` schemas into `Schema-Core-Shared` (`TEN-SHARED`), `Schema-Prod-Core` (stretched `VRF-PROD` + selective `BD-WEB-101`/`BD-APP-102` with `L2 Stretch` enabled where needed), and site-local templates (`L3OUT-WAN-BGP` per site with local `AS-Path`/site-subnet attraction), ensuring `Shadow EPG` `pcTag` translation keeps contracts enforced across sites.',
        addressingMatrix: [
          'Sites & TEPs: `Site 1 (DC-ALPHA)` `10.0.0.0/16`, `Site 2 (DC-BETA)` `10.1.0.0/16`, `Site 3 (DR-GAMMA)` `10.2.0.0/16`',
          'Spine Multi-Site VIPs: `Site 1` `O-UTEP 10.250.251.1/32`, `M-TEP 10.250.251.11/32`; `Site 2` `.2/.12`; `Site 3` `.3/.13`',
          'NDO (`10.250.0.50`): `Template-Stretched-Prod` (`VRF-PROD`, `CON-WEB-TO-APP`) vs `Template-Site1/2/3-Local` (`L3OUT-WAN-BGP`, local `BD-ERP-104`)',
          'ISN Underlay: `OSPF Area 0`, `MTU 9216B` (`df-bit 9150`), `MP-BGP EVPN` `ebgp-multihop` Spine-to-Spine'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `NDO` connectivity to all 3 APIC clusters, `df-bit 9150` across `ISN` (`DC-ALPHA` <-> `DR-GAMMA`), `MP-BGP EVPN` Spine sessions `Established`, and deploy pilot `VRF-DR-TEST` confirming `Shadow EPG` `pcTag` translation + cross-site ping.\n' +
          '2. DR Failover Verification: Execute quarterly DR drill in `VRF-DR-TEST`: promote async storage snapshot (`5-min RPO` respected), shift `/24` BGP advertisement to `GAMMA-BL-305/306`, verify `O-UTEP` reachability and contract hits.\n' +
          '3. Abort Criteria & Rollback: Abort `NDO` `Deploy` if `Template` validation flags brownfield `MO` overwrite conflicts, `df-bit 9150` fails, or `Shadow EPG` contracts fail to program on remote sites. Rollback: revert to previous `NDO` template version (`Schema` rollback) + verify APIC `configSnapshot` consistency (note: already-replicated storage/DNS state requires app-team coordination).\n' +
          '4. Defense Questions: (a) Why are `O-UTEP` and `M-TEP` distinct Anycast VIPs on Multi-Site Spines? (b) How do `Shadow EPGs` preserve `VRF-PROD` security policy when source and destination endpoints live in different APIC clusters with different local `pcTag` numbers? (c) Why should you avoid stretching every `BD` across `680 km` to `DR-GAMMA`?'
      }
    },
    {
      title: 'Проєкт 83: ACI Multi-Site ISN і NDO (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)',
      roleFocus: 'Головний архітектор Multi-Site ACI · Схеми NDO 4.x, ISN Head-End Replication, O-UTEP/M-TEP і сценарій DR',
      businessDrivers:
        'Зʼєднати три незалежні фабрики ACI EuroForge — `DC-ALPHA` (`Site 1`, `10.0.0.0/16`), `DC-BETA` (`Site 2`, `10.1.0.0/16`) і `DR-GAMMA` (`Site 3`, `10.2.0.0/16`) на відстані до `680 км` (~11 мс RTT), ізолювавши домени відмов APIC на кожному майданчику й оркеструючи вибірково розтягнуті політики та DR через `NDO-CLUSTER-01` (`10.250.0.50`).',
      requirements: [
        'Вибір Multi-Site (`NDO` + `ISN`) проти Multi-Pod: обґрунтувати, чому `680 км` і 3-сайтова ізоляція вимагають Multi-Site (окремі кластери APIC, чистий IP `ISN` із `MP-BGP EVPN` і **head-end replication** без `PIM BiDir` чи `DHCP Relay` через WAN).',
        'ISN, VIP на Spine та модель схем NDO: призначити `Site-ID` (`1`, `2`, `3`), пули `TEP`, VIP-адреси `O-UTEP` і `M-TEP` на Spine, `MTU 9150B+` (`df-bit`) і розділити шаблони `NDO` на розтягнуті (`VRF-PROD`, `BD-WEB-101`) та локальні (`L3OUT-WAN-BGP` на сайт) із трансляцією `Shadow EPG` `pcTag`.',
        'Безпека, анти-тромбон і послідовність DR: запобігти петлям WAN через локальні `L3Out`, оцінити трафік head-end BUM у `ISN` і вибудувати порядок DR (`Storage Sync -> зсув BGP/DNS -> перевірка контрактів і Shadow pcTag`).',
        'Етапне впровадження, імпорт, зупинка й відкат: підключення сайтів до `NDO`, пілот у `VRF-DR-TEST`, пороги зупинки при конфлікті `Deploy` і межі відкату `NDO` проти APIC `configSnapshot`.'
      ],
      constraints: [
        'Незалежна доля сайтів: збій оновлення APIC або петля в `DC-ALPHA` не повинні впливати на control plane `DC-BETA` чи `DR-GAMMA`.',
        'Без залежності від WAN Multicast: на `ISN` працює лише unicast `OSPF` + `MTU 9150+`; жодного `PIM BiDir` на `680 км`.',
        'Чесність доказів: усі стани `NDO`, `O-UTEP`/`M-TEP` і таймінги DR є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD 3-сайтового ACI Multi-Site (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN`, `NDO-CLUSTER-01`).',
        'Таблиця адресації Multi-Site і шаблонів `NDO` (`Site-ID`, `TEP`, `O-UTEP`/`M-TEP`, Stretched vs Site-Local).',
        'Runbook послідовності DR, межі відкату `NDO` та захист архітектури.'
      ],
      gradingRubric: [
        { criterion: 'Ізоляція відмов Multi-Site і простота ISN (без PIM BiDir)', weight: 25, expectation: 'Відрізняє Multi-Site від Multi-Pod, прибирає `PIM BiDir` з WAN і застосовує head-end replication.' },
        { criterion: 'VIP O-UTEP/M-TEP, Shadow EPG і поділ схем NDO', weight: 25, expectation: 'Пояснює `O-UTEP` vs `M-TEP`, трансляцію `Shadow` `pcTag` і поділ Stretched vs Site-Local шаблонів.' },
        { criterion: 'Анти-тромбон L3Out, BUM fan-out і порядок DR', weight: 25, expectation: 'Запобігає тромбону локальним `L3Out` і вибудовує послідовність Storage -> BGP/DNS -> Contracts.' },
        { criterion: 'Ворота NDO Deploy, межі відкату й захист', weight: 25, expectation: 'Перевіряє дрейф до `Deploy`, пояснює межі відкату `NDO` та впевнено відповідає на запитання.' }
      ],
      referenceSolution: {
        hldSummary:
          'Запустити три автономні кластери APIC (`Site 1/2/3`, TEP `10.0/16`, `10.1/16`, `10.2/16`) під керуванням `NDO-CLUSTER-01` (`10.250.0.50`). Spine кожного сайту піднімають `MP-BGP EVPN` через unicast `ISN` (`OSPF`, `MTU 9216B`, без `PIM BiDir`) із `O-UTEP` та `M-TEP` VIP. Схеми `NDO` поділені на `Stretched` (`VRF-PROD`, вибіркові BD) і `Site-Local` (`L3OUT-WAN-BGP`), а `Shadow EPG` транслює `pcTag` для збереження контрактів.',
        addressingMatrix: [
          'Сайти й TEP: `Site 1` `10.0.0.0/16`, `Site 2` `10.1.0.0/16`, `Site 3` `10.2.0.0/16`',
          'Spine VIP: `Site 1` `O-UTEP 10.250.251.1`, `M-TEP 10.250.251.11`; `Site 2` `.2/.12`; `Site 3` `.3/.13`',
          'NDO (`10.250.0.50`): `Template-Stretched-Prod` vs `Template-Site1/2/3-Local` (`L3OUT-WAN-BGP`)',
          'ISN: `OSPF Area 0`, `MTU 9216B` (`df-bit 9150`), `MP-BGP EVPN` Spine-to-Spine'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: доступність 3 кластерів з `NDO`, `df-bit 9150` по `ISN`, `MP-BGP EVPN` `Established`, тест `VRF-DR-TEST` із трансляцією `Shadow EPG` `pcTag`.\n' +
          '2. Навчання DR: тест у `VRF-DR-TEST` — промоція snapshot СЗД (`5-хв RPO`), перемикання `/24` BGP на `GAMMA-BL-305/306`, перевірка контрактів.\n' +
          '3. Критерії зупинки та відкат: зупинка при конфлікті перезапису обʼєктів у `NDO`, провалі `9150` або збої `Shadow EPG`. Відкат до попередньої версії шаблону `NDO` + аудит APIC `configSnapshot`.\n' +
          '4. Питання захисту: (a) Навіщо розділяти `O-UTEP` і `M-TEP`? (b) Як `Shadow EPG` зберігає контракти між різними APIC? (c) Чому не варто розтягувати кожен `BD` на `680 км`?'
      }
    },
    {
      title: 'Projekt 83: ACI Multi-Site ISN i NDO (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`)',
      roleFocus: 'Główny Architekt Multi-Site ACI · Schematy NDO 4.x, ISN Head-End Replication, O-UTEP/M-TEP i sekwencja DR',
      businessDrivers:
        'Połącz trzy niezależne fabryki ACI EuroForge — `DC-ALPHA` (`Site 1`, `10.0.0.0/16`), `DC-BETA` (`Site 2`, `10.1.0.0/16`) i `DR-GAMMA` (`Site 3`, `10.2.0.0/16`) oddalone do `680 km` (~11 ms RTT), izolując domeny awarii APIC w każdym ośrodku przy centralnej orkiestracji wybranych polityk rozciągniętych i DR przez `NDO-CLUSTER-01` (`10.250.0.50`).',
      requirements: [
        'Wybór Multi-Site (`NDO` + `ISN`) vs Multi-Pod: uzasadnij, dlaczego `680 km` i izolacja 3 ośrodków wymagają Multi-Site (niezależne klastry APIC, czysty IP `ISN` z `MP-BGP EVPN` i **head-end replication** bez `PIM BiDir` ani `DHCP Relay` przez WAN).',
        'ISN, VIP-y Spine i model schematów NDO: przypisz `Site-ID` (`1`, `2`, `3`), pule `TEP`, VIP-y `O-UTEP` i `M-TEP` na Spine, `MTU 9150B+` (`df-bit`) oraz rozdziel szablony `NDO` na rozciągnięte (`VRF-PROD`, `BD-WEB-101`) i lokalne (`L3OUT-WAN-BGP` na ośrodek) z translacją `Shadow EPG` `pcTag`.',
        'Bezpieczeństwo, anty-trombon i sekwencjonowanie DR: eliminuj tromboning przez lokalne `L3Out`, oszacuj ruch head-end BUM w `ISN` i ustal kolejność DR (`Storage Sync -> przesunięcie BGP/DNS -> weryfikacja kontraktów i Shadow pcTag`).',
        'Wdrożenie etapowe, import brownfield, przerwanie i wycofanie: rejestracja klastrów w `NDO`, pilotaż w `VRF-DR-TEST`, progi przerwania przy konflikcie `Deploy` oraz granice wycofania `NDO` vs APIC `configSnapshot`.'
      ],
      constraints: [
        'Niezależność awarii ośrodków: błąd aktualizacji APIC lub pętla w `DC-ALPHA` nie może naruszyć Control-Plane w `DC-BETA` ani `DR-GAMMA`.',
        'Brak zależności od WAN Multicast: routery `ISN` obsługują wyłącznie unicast `OSPF` + `MTU 9150+`; bez `PIM BiDir` na `680 km`.',
        'Uczciwość dowodów: stany `NDO`, trasy `O-UTEP`/`M-TEP` i czasy DR to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD 3-ośrodkowego ACI Multi-Site (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN`, `NDO-CLUSTER-01`).',
        'Tabela adresacji Multi-Site i podziału szablonów `NDO` (`Site-ID`, `TEP`, `O-UTEP`/`M-TEP`, Stretched vs Site-Local).',
        'Runbook sekwencji DR, granice wycofania `NDO` i brief obronny.'
      ],
      gradingRubric: [
        { criterion: 'Izolacja awarii Multi-Site i prostota ISN (bez PIM BiDir)', weight: 25, expectation: 'Rzetelnie porównuje Multi-Site z Multi-Pod, usuwa `PIM BiDir` z WAN i stosuje head-end replication.' },
        { criterion: 'VIP-y O-UTEP/M-TEP, Shadow EPG i podział schematów NDO', weight: 25, expectation: 'Rozróżnia `O-UTEP` i `M-TEP`, wyjaśnia translację `Shadow` `pcTag` oraz podział Stretched vs Site-Local.' },
        { criterion: 'Anty-trombon L3Out, ruch BUM i kolejność DR', weight: 25, expectation: 'Zapobiega tromboningowi przez lokalne `L3Out` i układa kolejność Storage -> BGP/DNS -> Kontrakty.' },
        { criterion: 'Bramki NDO Deploy, granice wycofania i obrona', weight: 25, expectation: 'Weryfikuje dryf przed `Deploy`, wskazuje granice cofania `NDO` i broni każdej decyzji.' }
      ],
      referenceSolution: {
        hldSummary:
          'Utrzymaj trzy autonomiczne klastry APIC (`Site 1/2/3`, pule TEP `10.0/16`, `10.1/16`, `10.2/16`) zarządzane przez `NDO-CLUSTER-01` (`10.250.0.50`). Pary Spine zestawiają `MP-BGP EVPN` przez unicastowy `ISN` (`OSPF`, `MTU 9216B`, bez `PIM BiDir`) używając VIP-ów `O-UTEP` i `M-TEP`. Schematy `NDO` dzielą się na `Stretched` (`VRF-PROD`, wybrane BD) i `Site-Local` (`L3OUT-WAN-BGP`), a `Shadow EPG` tłumaczy `pcTag`, zachowując kontrakty między ośrodkami.',
        addressingMatrix: [
          'Ośrodki i TEP: `Site 1` `10.0.0.0/16`, `Site 2` `10.1.0.0/16`, `Site 3` `10.2.0.0/16`',
          'VIP-y Spine: `Site 1` `O-UTEP 10.250.251.1`, `M-TEP 10.250.251.11`; `Site 2` `.2/.12`; `Site 3` `.3/.13`',
          'NDO (`10.250.0.50`): `Template-Stretched-Prod` vs `Template-Site1/2/3-Local` (`L3OUT-WAN-BGP`)',
          'ISN: `OSPF Area 0`, `MTU 9216B` (`df-bit 9150`), `MP-BGP EVPN` Spine-to-Spine'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i pilotaż: łączność `NDO` z 3 klastrami, `df-bit 9150` przez `ISN`, sesje `MP-BGP EVPN` `Established` i test `VRF-DR-TEST` z translacją `Shadow EPG` `pcTag`.\n' +
          '2. Ćwiczenie DR: test w `VRF-DR-TEST` — promocja migawki storage (`RPO 5 min`), przełączenie prefiksów `/24` BGP na `GAMMA-BL-305/306` oraz test kontraktów.\n' +
          '3. Kryteria przerwania i wycofanie: przerwanie przy konflikcie nadpisania obiektów w `NDO`, błędzie `9150` lub awarii `Shadow EPG`. Wycofanie do poprzedniej wersji szablonu `NDO` + audyt `configSnapshot` APIC.\n' +
          '4. Pytania obrony: (a) Po co osobne VIP-y `O-UTEP` i `M-TEP`? (b) Jak `Shadow EPG` utrzymuje politykę między różnymi klastrami APIC? (c) Dlaczego nie wolno rozciągać każdego `BD` na `680 km`?'
      }
    }
  );

  // #84: Principal Architect Full Enterprise Defense
  regArch(
    {
      id: 'arch-aci-principal-defense',
      title: 'Capstone 84: Principal ACI Architect Full Enterprise Defense (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA`)',
      roleFocus: 'Principal Enterprise Network Architect · End-to-End Trade-Offs, Scale Math, Governance & Honest Board Defense',
      businessDrivers:
        'Present and defend the unified EuroForge enterprise Cisco ACI architecture to the CTO and Principal Architecture Review Board—combining `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `VCENTER-ALPHA-01` VMM, Bare-Metal Storage, `FW-ALPHA-HA` PBR, `L3OUT-WAN-BGP`, `NDO` Multi-Site, `AAA/RBAC`, and `maintMaintGrp` lifecycle operations with zero unverified claims.',
      requirements: [
        'Executive Trade-Off Synthesis: Defend why EuroForge runs **ACI Multi-Site (`NDO`)** between `DC-ALPHA`/`DC-BETA`/`DR-GAMMA` instead of one giant stretched Multi-Pod, why `VRF-PROD` uses `Enforced` + 3-tier BDs (`BD-WEB/APP/DB`), why `VCENTER-ALPHA-01` management stays on `PHYS-DOM` while workload VMs use `VMM-DOM-VMWARE`, and why bulk DB replication bypasses `FW-ALPHA-HA` PBR.',
        'End-to-End Scale, TCAM & Capacity Math: Audit leaf hardware budgets (`N9K-C93180YC-FX3`: local endpoints, `LPM` prefixes, `zoning-rule` TCAM consumption under `CON-*` + `PBR`, `100G` fabric bisection, `ISN` `400G` DCI capacity vs `120G` peak cross-site + DR sync), explicitly marking release-dependent `ESG` / `vPC PBR` constraints (`DOC_RELEASE_DEPENDENT`).',
        'Operational Governance, Lifecycle & Blast-Radius Control: Institute `configSnapshot` pre-change gates, `maintMaintGrp` `Odd/Even` GIR upgrade rings (`Node 111/113/115` vs `112/114/116`), `Security Domain` RBAC, `TAC` bundle readiness (`techsupport` + `acidbg`), and deterministic precheck/abort/rollback gates across every change class.',
        'Board Defense & Evidence Integrity: Answer four adversarial Principal Board challenges—including rollback limits across stateful databases/external WAN peers and zero-fabrication honesty when distinguishing lab/architecture mastery from untested live hardware claims.'
      ],
      constraints: [
        'Zero Unverified Fabric Claims: Every verification metric, failover SLA, and `moquery`/`zoning-rule` sample in the board deck must be explicitly tagged Simulated evidence (Device tested: 0).',
        'No Single-Point-of-Failure Upgrades: Even-numbered and odd-numbered leaves (`vPC` peers and `BL-105/106`) must NEVER share the same `maintMaintGrp` firmware ring.',
        'Release-Caveat Honesty: `ESG` vs `EPG` coexistence and `vPC` PBR hashing caveats must cite APIC `6.0(x)`/`5.2(x)` release validation (`DOC_RELEASE_DEPENDENT`).'
      ],
      deliverables: [
        'CTO-Ready End-to-End ACI Enterprise Architecture Deck (Topology, Tenancy, Edge, Services, Multi-Site).',
        'Hardware Scale & TCAM Capacity Worksheet (`FX3` Leaf Limits, Zoning Rule Budget, ISN Capacity, N-1 Survival).',
        'Enterprise Change Governance Matrix (`Snapshot`, `GIR`/`maintMaintGrp` Rings, Abort Gates, Board Q&A Defense).'
      ],
      gradingRubric: [
        { criterion: 'Cross-Domain Architectural Coherence & Trade-Off Defense', weight: 25, expectation: 'Unifies Access, Tenants, Contracts, PBR, L3Out, VMM, and NDO Multi-Site without internal contradictions.' },
        { criterion: 'Scale Math, TCAM Hygiene & DOC_RELEASE_DEPENDENT Precision', weight: 25, expectation: 'Accounts for TCAM zoning expansion, `40G` FW bottleneck avoidance, `ISN` N-1 sizing, and release caveats.' },
        { criterion: 'Lifecycle Governance (GIR Odd/Even, Snapshots, RBAC)', weight: 25, expectation: 'Separates `vPC`/BL pairs across `maintMaintGrp` rings and pairs `configSnapshot` with deterministic abort gates.' },
        { criterion: 'Adversarial Board Q&A & Zero-Fabrication Integrity', weight: 25, expectation: 'Handles stateful rollback limits and scale challenges with complete honesty and protocol depth.' }
      ],
      referenceSolution: {
        hldSummary:
          'EuroForge standardizes on three autonomous ACI fabrics (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) orchestrated by `NDO-CLUSTER-01` (`10.250.0.50`) across a unicast `ISN` (`MTU 9216B`, `O-UTEP`/`M-TEP`). Within `DC-ALPHA`, `APIC-ALPHA-01/02/03` enforce `DOM-PROD`/`DOM-DEV`/`DOM-SHARED` RBAC; `TEN-PRODUCTION` runs `VRF-PROD` (`Enforced`) with `AP-ERP-3TIER` stateless+`est` contracts, surgical 1-arm Un-Managed `FW-ALPHA-HA` PBR (bypassing bulk backups), hybrid `VMM-DOM-VMWARE` + `PHYS-DOM-PROD` bootstrap, and dual-BL `L3OUT-WAN-BGP` (`AS 65100` <-> `65500`) backed by Spine `MP-BGP` RRs. Upgrades execute in `Odd/Even` `maintMaintGrp` rings with pre-change `configSnapshot` and explicit abort gates.',
        addressingMatrix: [
          'Multi-Site Scope: `Site 1` (`10.0.0.0/16`), `Site 2` (`10.1.0.0/16`), `Site 3` (`10.2.0.0/16`), `NDO` `10.250.0.50`',
          'Tenants & VRFs: `TEN-PRODUCTION/VRF-PROD` (`10.101–104.1.1/24`), `TEN-DEVELOPMENT/VRF-DEV` (`10.201.1.1/24`), `TEN-SHARED/VRF-SHARED` (`10.90.0.1/24` `global`)',
          'Edge & Services: `ALPHA-BL-105/106` (`L3OUT-WAN-BGP` + `BFD`), `FW-ALPHA-HA` (`10.10.250.10` PBR), `VCENTER-ALPHA-01` (`10.250.10.20`)',
          'Lifecycle Rings: `MG-ODD` (`101, 111, 113, 115`) & `MG-EVEN` (`102, 112, 114, 116`); `APIC` staggered `1->2->3`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Architecture Gate: Verify `acidiag avread` (`3/3` healthy), `show zoning-rule` TCAM budget `<60%`, `Odd/Even` `maintMaintGrp` zero overlap, `NDO` zero schema drift, and `df-bit 9150` across `ISN`.\n' +
          '2. End-to-End Business Verification: Confirm Web(`101`)->App(`102`:8443)->DB(`103`:5432), `Web->DB` blocked, `EXTEPG-CORP-WAN->Web` hits `FW-ALPHA-HA` PBR, `DEV->SHARED` DNS/AD succeeds while `DEV->PROD` fails, and `DR-GAMMA` `VRF-DR-TEST` passes quarterly drill.\n' +
          '3. Abort Criteria & Rollback Honesty: Abort any fabric change if fault count spikes (`F0467`/`F1426`/crit), APIC quorum drops, or `actrlRule` drops hit prod flows. Rollback via `configSnapshot` restores ACI `MIT` policy in minutes, but **cannot** undo post-cutover database commits, torn-down WAN BGP circuits, or half-completed firmware downgrades without planned maintenance.\n' +
          '4. Board Defense Questions: (a) Why not run one giant 3-site Multi-Pod fabric instead of NDO Multi-Site? (b) How do you prevent a single engineer from taking down both `ALPHA-BL-105` and `106` during an APIC upgrade? (c) When challenged on live production scale vs lab verification, how do you demonstrate Principal-level rigor honestly?'
      }
    },
    {
      title: 'Проєкт 84: Фінальний захист головного архітектора ACI (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA`)',
      roleFocus: 'Головний архітектор корпоративних мереж · Наскрізні компроміси, розрахунок TCAM, управління й чесний захист',
      businessDrivers:
        'Представити й захистити перед CTO та Архітектурною радою єдину корпоративну архітектуру EuroForge Cisco ACI — обʼєднавши `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `VCENTER-ALPHA-01` VMM, фізичні СЗД, `FW-ALPHA-HA` PBR, `L3OUT-WAN-BGP`, `NDO` Multi-Site, `AAA/RBAC` та `maintMaintGrp` без жодних непідтверджених тверджень.',
      requirements: [
        'Синтез виконавчих компромісів: аргументувати `NDO` Multi-Site замість гігантського Multi-Pod, `Enforced` `VRF-PROD` із 3-рівневими BD, гібрид `PHYS-DOM` + `VMM-DOM` для `vCenter` і обхід PBR для важких бекапів БД.',
        'Наскрізна математика масштабу й TCAM: аудит ресурсів `N9K-C93180YC-FX3` (локальні endpoint-и, `LPM`, правила `zoning-rule` під `CON-*` і `PBR`, 100G-бісекція, `ISN` 400G проти 120G піку) з явним маркуванням `DOC_RELEASE_DEPENDENT` для `ESG`/`vPC PBR`.',
        'Операційне управління, життєвий цикл і радіус ураження: `configSnapshot` перед змінами, кільця `maintMaintGrp` `Odd/Even` (`111/113/115` проти `112/114/116`), RBAC `Security Domains` і готовність `techsupport`/`acidbg`.',
        'Захист перед радою та чесність доказів: відповіді на 4 жорсткі запитання ради, включно з межами відкату БД/WAN і абсолютною чесністю щодо меж лабораторної верифікації.'
      ],
      constraints: [
        'Нуль вигаданих тестів на живому залізі: кожен вимір відмовостійкості, SLA й `moquery` явно позначений як Simulated evidence (Device tested: 0).',
        'Жодних оновлень з єдиною точкою відмови: парні і непарні листи (`vPC` і `BL-105/106`) ніколи не входять в одну `maintMaintGrp`.',
        'Чесність щодо версій: сумісність `ESG` і `vPC PBR` посилається на перевірку матриці APIC `6.0(x)`/`5.2(x)` (`DOC_RELEASE_DEPENDENT`).'
      ],
      deliverables: [
        'Презентаційна архітектура для CTO (топологія, тенанти, периметр, сервіси, Multi-Site).',
        'Розрахункова відомість масштабу й TCAM (`FX3`, правила zoning, `ISN`, виживання N-1).',
        'Матриця змін (`Snapshot`, кільця `GIR`/`maintMaintGrp`, ворота зупинки, захист перед радою).'
      ],
      gradingRubric: [
        { criterion: 'Міждоменна цілісність архітектури й аргументація компромісів', weight: 25, expectation: 'Узгоджує Access, Tenants, Contracts, PBR, L3Out, VMM і NDO Multi-Site без суперечностей.' },
        { criterion: 'Математика TCAM, ємність і точність DOC_RELEASE_DEPENDENT', weight: 25, expectation: 'Рахує зростання правил TCAM, обходить вузьке місце FW `40G`, перевіряє N-1 `ISN` і нюанси релізів.' },
        { criterion: 'Управління життєвим циклом (GIR Odd/Even, Snapshot, RBAC)', weight: 25, expectation: 'Розділяє пари `vPC`/BL по кільцях `maintMaintGrp` і поєднує `configSnapshot` із чіткими порогами.' },
        { criterion: 'Складна оборона перед радою та нуль вигадок', weight: 25, expectation: 'Чесно пояснює межі відкату stateful-систем і не перебільшує живий продакшн-досвід.' }
      ],
      referenceSolution: {
        hldSummary:
          'EuroForge будує три автономні фабрики ACI (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) під керуванням `NDO-CLUSTER-01` (`10.250.0.50`) через unicast `ISN` (`MTU 9216B`, `O-UTEP`/`M-TEP`). У `DC-ALPHA` кластер `APIC-ALPHA-01/02/03` контролює `DOM-PROD`/`DEV`/`SHARED`; `VRF-PROD` (`Enforced`) використовує stateless+`est` контракти, вибірковий 1-arm PBR `FW-ALPHA-HA`, гібрид `VMM-DOM-VMWARE` + `PHYS-DOM` і резервований `L3OUT-WAN-BGP` зі Spine RR. Оновлення виконуються кільцями `Odd/Even` із попереднім `configSnapshot`.',
        addressingMatrix: [
          'Multi-Site: `Site 1` (`10.0.0.0/16`), `Site 2` (`10.1.0.0/16`), `Site 3` (`10.2.0.0/16`), `NDO` `10.250.0.50`',
          'Тенанти і VRF: `TEN-PRODUCTION/VRF-PROD`, `TEN-DEVELOPMENT/VRF-DEV`, `TEN-SHARED/VRF-SHARED` (`global`)',
          'Периметр і сервіси: `ALPHA-BL-105/106` (`L3OUT-WAN-BGP` + `BFD`), `FW-ALPHA-HA` (`10.10.250.10` PBR), `VCENTER-ALPHA-01` (`10.250.10.20`)',
          'Кільця оновлень: `MG-ODD` (`101, 111, 113, 115`) і `MG-EVEN` (`102, 112, 114, 116`); `APIC` по черзі `1->2->3`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `acidiag avread` (`3/3`), зайнятість TCAM `zoning-rule` <60%, відсутність перетину `Odd/Even`, нуль дрейфу в `NDO` і `df-bit 9150` по `ISN`.\n' +
          '2. Наскрізна бізнес-перевірка: `Web->App->DB` працює, `Web->DB` заблоковано, `WAN->Web` іде через PBR, `DEV->SHARED` працює без доступу до `PROD`, `DR-GAMMA` проходить тест `VRF-DR-TEST`.\n' +
          '3. Критерії зупинки та чесний відкат: зупинка при сплеску критичних фолтів, втраті кворуму APIC чи дропах `actrlRule`. `configSnapshot` повертає `MIT` політики за хвилини, але НЕ відкочує вже записані транзакції БД чи розірвані провайдерські канали.\n' +
          '4. Запитання ради: (a) Чому 3-сайтовий `NDO` Multi-Site кращий за єдиний Multi-Pod? (b) Як гарантувати, що оновлення не погасить обидва `BL-105/106` одночасно? (c) Як гідно й чесно відповідати раді щодо меж між лабораторною перевіркою та живим досвідом?'
      }
    },
    {
      title: 'Projekt 84: Obrona Główna Architekta ACI (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA`)',
      roleFocus: 'Główny Architekt Sieci Enterprise · Synteza kompromisów, budżet TCAM, ład zmian i uczciwa obrona',
      businessDrivers:
        'Zaprezentuj i obroń przed CTO oraz Radą Architektury spójną korporacyjną architekturę Cisco ACI EuroForge — łączącą `TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`, `VCENTER-ALPHA-01` VMM, Storage Bare-Metal, `FW-ALPHA-HA` PBR, `L3OUT-WAN-BGP`, `NDO` Multi-Site, `AAA/RBAC` i cykl życia `maintMaintGrp` bez jakichkolwiek niezweryfikowanych deklaracji.',
      requirements: [
        'Synteza kompromisów wykonawczych: obroń wybór `NDO` Multi-Site zamiast wielkiego Multi-Pod, `Enforced` `VRF-PROD` z 3-warstwowymi BD, hybrydy `PHYS-DOM` + `VMM-DOM` dla `vCenter` oraz omijania PBR przez masowe backupy DB.',
        'Matematyka skali i TCAM end-to-end: audyt limitów `N9K-C93180YC-FX3` (lokalne endpointy, `LPM`, reguły `zoning-rule` pod `CON-*` i `PBR`, bisekcja 100G, `ISN` 400G wobec szczytu 120G), z jawnym oznaczeniem `DOC_RELEASE_DEPENDENT` dla `ESG` / `vPC PBR`.',
        'Zarządzanie operacyjne, cykl życia i promień rażenia: `configSnapshot` przed każdą zmianą, pierścienie aktualizacji `maintMaintGrp` `Odd/Even` (`111/113/115` vs `112/114/116`), RBAC `Security Domains` i gotowość `techsupport`/`acidbg`.',
        'Obrona przed komisją i uczciwość dowodów: odpowiedzi na 4 trudne wyzwania Rady — w tym granice rollbacku dla stanowych baz/WAN oraz pełna uczciwość w oddzielaniu weryfikacji labowej od testów na żywym sprzęcie.'
      ],
      constraints: [
        'Zero zmyślonych testów sprzętowych: każda metryka wydajności, SLA i `moquery` jest jawnie oznaczona jako Simulated evidence (Device tested: 0).',
        'Brak aktualizacji z pojedynczym punktem awarii: parzyste i nieparzyste leafy (`vPC` i `BL-105/106`) nigdy nie dzielą tej samej grupy `maintMaintGrp`.',
        'Uczciwość wersji: kompatybilność `ESG` i haszowanie `vPC PBR` wymagają weryfikacji macierzy APIC `6.0(x)`/`5.2(x)` (`DOC_RELEASE_DEPENDENT`).'
      ],
      deliverables: [
        'Prezentacja architektury ACI dla CTO (topologia, tenanci, krawędź, usługi, Multi-Site).',
        'Arkusz skali i TCAM (`FX3`, budżet zoning-rule, `ISN`, przeżywalność N-1).',
        'Macierz ładu zmian (`Snapshot`, pierścienie `GIR`/`maintMaintGrp`, bramki przerwania, obrona przed Radą).'
      ],
      gradingRubric: [
        { criterion: 'Spójność międzydomenowa i obrona kompromisów', weight: 25, expectation: 'Łączy Access, Tenants, Contracts, PBR, L3Out, VMM i NDO Multi-Site bez sprzeczności.' },
        { criterion: 'Matematyka TCAM, pojemność i precyzja DOC_RELEASE_DEPENDENT', weight: 25, expectation: 'Liczy wzrost reguł TCAM, chroni gardło FW `40G`, weryfikuje N-1 `ISN` i niuanse wydań.' },
        { criterion: 'Ład cyklu życia (GIR Odd/Even, Snapshoty, RBAC)', weight: 25, expectation: 'Rozdziela pary `vPC`/BL między pierścienie `maintMaintGrp` i łączy `configSnapshot` z bramkami przerwania.' },
        { criterion: 'Trudna obrona przed Radą i zero konfabulacji', weight: 25, expectation: 'Uczciwie wskazuje granice wycofania systemów stanowych i nie koloryzuj doświadczenia produkcyjnego.' }
      ],
      referenceSolution: {
        hldSummary:
          'EuroForge utrzymuje trzy autonomiczne fabryki ACI (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) orkiestrowane przez `NDO-CLUSTER-01` (`10.250.0.50`) przez unicastowy `ISN` (`MTU 9216B`, `O-UTEP`/`M-TEP`). W `DC-ALPHA` klaster `APIC-ALPHA-01/02/03` egzekwuje `DOM-PROD`/`DEV`/`SHARED`; `VRF-PROD` (`Enforced`) używa kontraktów stateless+`est`, selektywnego 1-arm PBR `FW-ALPHA-HA`, hybrydy `VMM-DOM-VMWARE` + `PHYS-DOM` oraz redundantnego `L3OUT-WAN-BGP` ze Spine RR. Aktualizacje idą w pierścieniach `Odd/Even` po `configSnapshot`.',
        addressingMatrix: [
          'Multi-Site: `Site 1` (`10.0.0.0/16`), `Site 2` (`10.1.0.0/16`), `Site 3` (`10.2.0.0/16`), `NDO` `10.250.0.50`',
          'Tenanci i VRF: `TEN-PRODUCTION/VRF-PROD`, `TEN-DEVELOPMENT/VRF-DEV`, `TEN-SHARED/VRF-SHARED` (`global`)',
          'Krawędź i usługi: `ALPHA-BL-105/106` (`L3OUT-WAN-BGP` + `BFD`), `FW-ALPHA-HA` (`10.10.250.10` PBR), `VCENTER-ALPHA-01` (`10.250.10.20`)',
          'Pierścienie aktualizacji: `MG-ODD` (`101, 111, 113, 115`) i `MG-EVEN` (`102, 112, 114, 116`); `APIC` kolejno `1->2->3`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecki i bramka architektury: `acidiag avread` (`3/3`), zajętość TCAM `zoning-rule` <60%, brak nakładania `Odd/Even`, zero dryfu w `NDO` oraz `df-bit 9150` przez `ISN`.\n' +
          '2. Weryfikacja biznesowa end-to-end: `Web->App->DB` działa, `Web->DB` zablokowane, `WAN->Web` idzie przez PBR, `DEV->SHARED` działa przy izolacji od `PROD`, `DR-GAMMA` zalicza test `VRF-DR-TEST`.\n' +
          '3. Kryteria przerwania i uczciwość rollbacku: przerwanie przy skoku krytycznych faultów, utracie kworum APIC lub dropach `actrlRule`. `configSnapshot` przywraca polityki `MIT` w minuty, ale NIE cofa zapisów baz DB ani rozpiętych łączy WAN.\n' +
          '4. Pytania Rady: (a) Czemu 3-ośrodkowe `NDO` Multi-Site wygrywa z jednym Multi-Podem? (b) Jak uniemożliwić jednoczesne zgaszenie `BL-105` i `106` przy aktualizacji? (c) Jak profesjonalnie i bez zmyślania oddzielać weryfikację labową od doświadczenia na produkcji?'
      }
    }
  );

  // =========================================================================
  // MIGRATION PROJECTS #33–#40 (Cisco ACI)
  // =========================================================================

  // #33: Traditional Campus/DC VLANs to ACI
  regMig(
    {
      id: 'mig-aci-campus-vlans-to-aci',
      title: 'Migration 33: Traditional Campus/DC Catalyst VLANs → Cisco ACI Fabric',
      sourcePlatform: 'Legacy Catalyst 4500X / 9500 Core (`SVI` Gateways, `HSRP` + `RSTP`, `24` Flat Server VLANs)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`Pod 1`, Network-Centric Staging `BD`/`EPG` + `L3OUT-CAMPUS-OSPF` Gateway Cutover)',
      scopeAndRisk:
        'Migrate 24 legacy server VLANs from a Catalyst HSRP/RSTP core into EuroForge `DC-ALPHA` ACI (`Node 111–114`) without dual-active default gateways, STP TCN floods across the L2 interconnect bridge, or MAC-table blackholes during workload swing.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & L2 Bridge Staging)',
          name: 'VLAN/SVI Audit, MCP Loop Safety & Temporary L2 Extension',
          scope: 'Baseline Inventory, `configSnapshot` & Non-Routed `BD` Staging',
          steps: [
            'Inventory all 24 Catalyst SVIs (`IP`, `mask`, `HSRP VIP`, `DHCP helper`, `ACL`), reserve matching `VP-PHYS-STATIC` / `VP-LEGACY-MIG` IDs in ACI, and capture `configSnapshot` (`pre-campus-mig`).',
            'Configure ACI staging `BD`s initially with `unicast-routing=off`, `arp-flood=on`, and `unk-ucast=flood` (preserving legacy Catalyst HSRP as active gateway), and connect the temporary L2 migration trunk (`Node 113/114`) with `BPDU Filter` DISABLED and `MCP` enabled.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Zero VLAN ID collisions, `L2` bridge trunk shows zero STP/MCP loops, and legacy HSRP gateways remain sole L3 responders.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Single Non-Critical VLAN Gateway Cutover & Endpoint Verification',
          scope: 'Pilot `VLAN 201` (`BD-DEV-201`) Swing to ACI Anycast Gateway',
          steps: [
            'Physically/logically move pilot hosts in `VLAN 201` onto `Node 113` (`EPG-DEV-APP`), then atomically shut the legacy Catalyst `interface Vlan201` SVI + HSRP group while enabling `unicast-routing=on` and `10.201.1.1/24` on ACI `BD-DEV-201` (with `L3OUT-CAMPUS-OSPF` advertising `10.201.1.0/24` back to Catalyst core).',
            'Trigger `GARP` / `ping` sweep from ACI leaf so `COOP` updates `10.201.1.x` reachability across `Node 111–116` and Catalyst core updates its routing table via OSPF.'
          ],
          exitCriteria: 'Pilot hosts reach DNS/AD (`10.90.0.53`/`.88`) and campus clients via ACI Anycast Gateway with `<2s` cutover blip and zero duplicate-IP ARP alerts.'
        },
        {
          wave: 'Wave 2 (Production Waves & Decommission)',
          name: 'Batched Application VLAN Swing, Flooding Optimization & Trunk Removal',
          scope: 'Waves for `BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104` + Flood Tightening',
          steps: [
            'Swing production VLANs in maintenance batches (1–4 subnets per window), verifying `L3OUT-CAMPUS-OSPF` attracts return traffic cleanly as each legacy SVI is shut.',
            'Once 100% of hosts on a BD reside inside ACI, disconnect the temporary Catalyst L2 migration trunk, switch BD flags from migration mode (`arp-flood=on`, `unk-ucast=flood`) to optimal (`arp-flood=off`, `unk-ucast=proxy`), and verify `show endpoint` + ERP transactions.'
          ],
          exitCriteria: 'All 24 VLANs served by ACI Anycast Gateways, temporary L2 bridge decommissioned, and zero STP TCNs possible.'
        }
      ],
      verificationGates: [
        'Gate 1 (Single Gateway Rule): Legacy Catalyst `VlanX` SVI is `shutdown` BEFORE `BD-X` `unicast-routing=on` is committed (never dual-active gateway IP).',
        'Gate 2 (Return Routing Symmetry): Catalyst core routing table prefers ACI `L3OUT-CAMPUS-OSPF` `/24` immediately after SVI shutdown.',
        'Gate 3 (Post-Swing Cleanup): `arp-flood` and `unk-ucast=flood` disabled only after temporary L2 trunk removal.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if duplicate-MAC/IP flaps appear on the L2 bridge, `MCP` disables a bridge port, or campus-to-pilot loss exceeds `3s` post-SVI flip. Rollback: set ACI `BD` `unicast-routing=off` and `no shutdown` the legacy Catalyst `interface VlanX` SVI (<1 min); limitation—hosts already physically recabled to ACI leaves rely on the L2 bridge trunk until recabled back.',
      commonFailureTraps: [
        'Leaving Catalyst `HSRP` active while enabling `unicast-routing=on` with the same gateway IP on ACI `BD`, causing split-brain ARP poisoning.',
        'Enabling `unk-ucast=proxy` and `arp-flood=off` while silent legacy servers still sit behind the Catalyst L2 bridge trunk (ACI drops silent L2 frames!).',
        'Forgetting to advertise the migrated `/24` out `L3OUT-CAMPUS-OSPF` when shutting the legacy SVI, blackholing campus return traffic.'
      ]
    },
    {
      title: 'Міграція 33: Класичні VLAN Catalyst (кампус/ЦОД) → Фабрика Cisco ACI',
      sourcePlatform: 'Старе ядро Catalyst 4500X / 9500 (`SVI`, `HSRP` + `RSTP`, `24` плоских серверних VLAN)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`Pod 1`, поетапні `BD`/`EPG` + переведення шлюзів на `L3OUT-CAMPUS-OSPF`)',
      scopeAndRisk:
        'Перенести 24 серверні VLAN зі старого ядра Catalyst HSRP/RSTP у фабрику EuroForge `DC-ALPHA` ACI (`Node 111–114`) без дублювання активних шлюзів, петель STP через тимчасовий L2-міст і чорних дір MAC.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та L2-міст)',
          name: 'Аудит VLAN/SVI, безпека MCP і тимчасовий L2-транк',
          scope: 'Інвентаризація, `configSnapshot` і підготовка BD без маршрутизації',
          steps: [
            'Зібрати всі 24 Catalyst SVI (`IP`, `HSRP VIP`, `DHCP helper`, `ACL`), зарезервувати VLAN у `VP-PHYS-STATIC` і зняти `configSnapshot` (`pre-campus-mig`).',
            'Створити тимчасові `BD` в ACI з `unicast-routing=off`, `arp-flood=on`, `unk-ucast=flood` (шлюз лишається на Catalyst), піднявши L2-транк (`Node 113/114`) з увімкненим `MCP`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): нуль колізій VLAN, нуль петель на L2-містку, HSRP на Catalyst лишається єдиним шлюзом.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Перемикання шлюзу пілотного VLAN на Anycast Gateway ACI',
          scope: 'Пілот `VLAN 201` (`BD-DEV-201`)',
          steps: [
            'Перенести пілотні хости `VLAN 201` на `Node 113`, атомарно вимкнути Catalyst `interface Vlan201` та увімкнути `unicast-routing=on` (`10.201.1.1/24`) в ACI `BD-DEV-201` із анонсом у `L3OUT-CAMPUS-OSPF`.',
            'Ініціювати `GARP`/`ping` для оновлення `COOP` та маршрутизації OSPF до ядра кампусу.'
          ],
          exitCriteria: 'Пілотні хости доступні через Anycast Gateway ACI (`<2с` пауза) без алертів дублікату IP.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та демонтаж)',
          name: 'Хвильовий перенос BD, оптимізація flood і зняття мосту',
          scope: 'Хвилі для `BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104`',
          steps: [
            'Перевести робочі VLAN партіями по 1–4 підмережі у вікна змін, перевіряючи симетрію `L3OUT-CAMPUS-OSPF`.',
            'Після переносу 100% хостів розірвати L2-міст і перевести `BD` у режим `arp-flood=off`, `unk-ucast=proxy`.'
          ],
          exitCriteria: 'Усі 24 VLAN на шлюзах ACI, L2-міст демонтовано, бізнес-тести ERP пройдені.'
        }
      ],
      verificationGates: [
        'Gate 1 (Єдиний шлюз): Catalyst `VlanX` SVI у `shutdown` ДО ввімкнення `unicast-routing=on` в ACI.',
        'Gate 2 (Зворотний маршрут): Catalyst бачить `/24` через `L3OUT-CAMPUS-OSPF` одразу після зняття SVI.',
        'Gate 3 (Оптимізація): `arp-flood=off` і `unk-ucast=proxy` вмикаються лише після відʼєднання L2-транку.'
      ],
      rollbackPlan:
        'Тригер зупинки: флапінг MAC/IP на мосту, спрацювання `MCP` або втрата звʼязку >3с після зміни SVI. Відкат: вимкнути `unicast-routing` на ACI `BD` і виконати `no shutdown` Catalyst `interface VlanX` (<1 хв); обмеження — переключені фізично сервери лишаються на L2-містку до зворотного перепідключення.',
      commonFailureTraps: [
        'Одночасна робота HSRP на Catalyst і `unicast-routing=on` з тим самим IP у ACI (конфлікт ARP).',
        'Ввімкнення `unk-ucast=proxy` і `arp-flood=off`, поки мовчазні сервери ще сидять за L2-містком на Catalyst.',
        'Забутий анонс перенесеного `/24` у `L3OUT-CAMPUS-OSPF`, що створює чорну діру з боку кампусу.'
      ]
    },
    {
      title: 'Migracja 33: Tradycyjne VLAN-y Catalyst (kampus/DC) → Fabryka Cisco ACI',
      sourcePlatform: 'Stary rdzeń Catalyst 4500X / 9500 (`SVI`, `HSRP` + `RSTP`, `24` płaskie VLAN-y serwerowe)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`Pod 1`, etapowe `BD`/`EPG` + przełączenie bram na `L3OUT-CAMPUS-OSPF`)',
      scopeAndRisk:
        'Zmigruj 24 serwerowe VLAN-y ze starego rdzenia Catalyst HSRP/RSTP do fabryki EuroForge `DC-ALPHA` ACI (`Node 111–114`) bez zdublowanych aktywnych bram, pętli STP na tymczasowym moście L2 i czarnych dziur MAC.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i most L2)',
          name: 'Audyt VLAN/SVI, ochrona MCP i tymczasowy trunk L2',
          scope: 'Inwentaryzacja, `configSnapshot` i staging BD bez routingu',
          steps: [
            'Spisz wszystkie 24 SVI na Catalyst (`IP`, `HSRP VIP`, `DHCP helper`, `ACL`), zarezerwuj VLAN-y w `VP-PHYS-STATIC` i zapisz `configSnapshot` (`pre-campus-mig`).',
            'Skonfiguruj tymczasowe `BD` w ACI z `unicast-routing=off`, `arp-flood=on`, `unk-ucast=flood` (brama zostaje na Catalyst) oraz podepnij trunk L2 (`Node 113/114`) z aktywnym `MCP`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): zero kolizji VLAN, brak pętli na moście L2, HSRP na Catalyst pozostaje jedyną bramą.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Przełączenie bramy pilotażowego VLAN-u na Anycast Gateway ACI',
          scope: 'Pilotaż `VLAN 201` (`BD-DEV-201`)',
          steps: [
            'Przenieś hosty pilotażowe `VLAN 201` na `Node 113`, atomowo wyłącz `interface Vlan201` na Catalyst i włącz `unicast-routing=on` (`10.201.1.1/24`) w ACI `BD-DEV-201` z rozgłoszeniem do `L3OUT-CAMPUS-OSPF`.',
            'Wymuś `GARP`/`ping`, aby `COOP` i tablice OSPF rdzenia kampusu zaktualizowały osiągalność.'
          ],
          exitCriteria: 'Hosty pilotażowe korzystają z Anycast Gateway ACI (<2s przerwy) bez alertów duplikatu IP.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i demontaż)',
          name: 'Paczki produkcyjne BD, zacieśnienie floodingu i usunięcie mostu',
          scope: 'Fale dla `BD-WEB-101`, `BD-APP-102`, `BD-DB-103`, `BD-ERP-104`',
          steps: [
            'Przenoś kolejne VLAN-y w partiach po 1–4 podsieci na okno serwisowe, weryfikując routing zwrotny przez `L3OUT-CAMPUS-OSPF`.',
            'Po przeniesieniu 100% hostów odłącz tymczasowy trunk L2 i zmień flagi BD na `arp-flood=off`, `unk-ucast=proxy`.'
          ],
          exitCriteria: 'Wszystkie 24 VLAN-y na bramach ACI, most L2 zdemontowany, testy biznesowe ERP zaliczone.'
        }
      ],
      verificationGates: [
        'Gate 1 (Jedna brama): SVI `VlanX` na Catalyst w `shutdown` PRZED włączeniem `unicast-routing=on` w ACI.',
        'Gate 2 (Trasa powrotna): Rdzeń Catalyst widzi `/24` przez `L3OUT-CAMPUS-OSPF` natychmiast po wyłączeniu SVI.',
        'Gate 3 (Czyszczenie): `arp-flood=off` i `unk-ucast=proxy` włączane dopiero po odpięciu trunku L2.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: flapowanie MAC/IP na moście, zadziałanie `MCP` lub przerwa >3s po przełączeniu SVI. Wycofanie: ustaw `unicast-routing=off` na ACI `BD` i wykonaj `no shutdown` `interface VlanX` na Catalyst (<1 min); ograniczenie — serwery fizycznie przepięte do ACI korzystają z mostu L2 do czasu powrotnego przepięcia kabli.',
      commonFailureTraps: [
        'Równoległe działanie HSRP na Catalyst i `unicast-routing=on` z tym samym IP w ACI (zatrucie ARP).',
        'Włączenie `unk-ucast=proxy` i `arp-flood=off`, gdy ciche serwery nadal siedzą za mostem L2 na Catalyst.',
        'Pominięcie rozgłoszenia zmigrowanego `/24` przez `L3OUT-CAMPUS-OSPF`, odcinające powrót ruchu z kampusu.'
      ]
    }
  );

  // #34: Nexus vPC Server Access to ACI
  regMig(
    {
      id: 'mig-aci-nexus-vpc-to-aci',
      title: 'Migration 34: Legacy Nexus vPC Server Access → ACI Leaf vPC (`IPG-VPC-SRV-LACP`)',
      sourcePlatform: 'Legacy Nexus 5K/9K Standalone vPC Pair (`LACP Active`, Dual-Homed Linux & Storage Servers)',
      targetPlatform: 'Cisco ACI `Node 111/112` vPC (`IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`)',
      scopeAndRisk:
        'Re-home 40 dual-homed Linux/DB servers leg-by-leg from legacy Nexus vPC pairs to ACI `ALPHA-LEAF-101/102` (`Node 111/112`) during live operation (or minimal maintenance), avoiding LACP port-channel ID conflicts, dual-home split-brain between Nexus and ACI, and `lacp-suspend-individual` drops.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Access Chain Staging)',
          name: 'vPC Policy Pre-Provisioning & LACP Compatibility Check',
          scope: 'ACI `SWP`/`IFP`/`IPG-VPC-SRV-LACP` Build + Legacy Trunk Verification',
          steps: [
            'Verify Linux `bond0` (`802.3ad`, `lacp_rate=fast`, `xmit_hash_policy=layer3+4`), document exact tagged VLANs (`101–104`), and verify temporary inter-switch L2 link between legacy Nexus pair and `Node 113/114` is clean.',
            'Pre-stage `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP` (`LACP Active`, `Fast`, `LLDP On`, `MCP Enabled`), and `fvRsPathAtt` static bindings on `EPG-WEB`/`APP`/`DB` BEFORE moving any fiber.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Zero `F0467` unresolved-VLAN faults on pre-staged `vPC` profiles and `show vpc extended` healthy on `Node 111/112`.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Single-Server Swing-Leg Cutover (Leg B -> ACI -> Leg A)',
          scope: 'Pilot DB Standby Node (`10.103.1.22`) Re-Home',
          steps: [
            'Confirm Linux `bond0` carries healthy traffic on Leg A (legacy Nexus); shut Leg B on legacy Nexus, move Leg B fiber to `Node 112` (or single-port `vPC` member? NOTE: during split-fabric transition, temporarily use **non-LACP active-backup** OR scheduled 10-second `bond0` dual-leg move—NEVER connect one LACP `bond0` simultaneously to legacy Nexus vPC AND ACI vPC!).',
            'Move both Leg A and Leg B into `Node 111/112` `Eth1/10` simultaneously (or swing Leg B in `active-backup` first, verify ARP/reachability, then switch `bond0` back to `802.3ad` once Leg A moves to `Node 111`), and confirm `show lacp neighbor` shows both `(SA)`/`(FA)` members bundled.'
          ],
          exitCriteria: 'Pilot server `bond0` shows 2 active LACP slaves on `Node 111/112`, zero packet drops after cutover, and `show endpoint` learns MAC/IP on `vpc`.'
        },
        {
          wave: 'Wave 2 (Production Waves & Legacy Cleanup)',
          name: 'Batched Rack Re-Homing & Legacy Nexus Decommission',
          scope: 'Remaining 39 Dual-Homed Servers across `Node 111/112` & `113/114`',
          steps: [
            'Execute rack-by-rack swing in batches of 5 servers using pre-tested `IPG-VPC-SRV-LACP` port selectors; confirm `show vpc` consistency and `iostat`/app health after each batch.',
            'Decommission vacated legacy Nexus vPC port-channels, verify zero orphaned `fvRsPathAtt` bindings, and lock `configSnapshot` (`post-vpc-mig`).'
          ],
          exitCriteria: 'All 40 servers operational on ACI vPCs with balanced TX/RX hashing across `Node 111/112` and `113/114`.'
        }
      ],
      verificationGates: [
        'Gate 1 (No Split-LACP): One server `802.3ad` `bond0` is NEVER split across legacy Nexus vPC and ACI vPC simultaneously (different LACP System-IDs!).',
        'Gate 2 (vPC Consistency): `show vpc extended` on `Node 111/112` shows `success` for every migrated `IPG-VPC-SRV-LACP`.',
        'Gate 3 (Zero Faults): Zero `F0467`/`F1426`/LACP-suspend alerts across all migrated server ports.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort batch immediately if `LACP` suspends ports (`(I)` flag), `vPC` type-1 consistency fails, or DB cluster heartbeat drops `>2s`. Rollback: move both fibers back to pre-preserved legacy Nexus vPC ports (`no shut`) (<3 min); limitation—if Linux `bond0` was changed to `active-backup` for live swing, revert `/etc/netplan`/`nmcli` bonding mode as well.',
      commonFailureTraps: [
        'Moving one cable of an `802.3ad` LACP bond from Nexus vPC to ACI vPC while the other stays on Nexus—different LACP System-IDs cause immediate partner mismatch and total outage!',
        'Forgetting to create an `Explicit vPC Protection Group` (`fabricProtPol`) between `Node 111` and `112` before assigning `vPC` `IPG`s.',
        'Mismatching `regular` (tagged) vs `untagged` VLAN mode on `fvRsPathAtt` compared to the legacy Nexus `switchport trunk allowed/native vlan`.'
      ]
    },
    {
      title: 'Міграція 34: Серверний доступ Nexus vPC → ACI Leaf vPC (`IPG-VPC-SRV-LACP`)',
      sourcePlatform: 'Стара пара Nexus 5K/9K vPC (`LACP Active`, двопортові сервери Linux та СЗД)',
      targetPlatform: 'Cisco ACI `Node 111/112` vPC (`IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`)',
      scopeAndRisk:
        'Перенести 40 двопортових серверів Linux/БД зі старих пар Nexus vPC на `ALPHA-LEAF-101/102` (`Node 111/112`), уникаючи конфлікту LACP System-ID при розриві плечей між Nexus і ACI, неузгодженості vPC і блокувань `lacp-suspend-individual`.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та підготовка vPC)',
          name: 'Попереднє створення політик vPC і аудит LACP',
          scope: 'Налаштування `SWP`/`IFP`/`IPG-VPC-SRV-LACP` у ACI',
          steps: [
            'Перевірити на Linux `bond0` (`802.3ad`, `lacp_rate=fast`, теговані VLAN `101–104`) і справність містка L2.',
            'Заздалегідь створити `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP` (`LACP Active`, `MCP Enabled`) і привʼязки `fvRsPathAtt` до переключення патч-кордів.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): нуль фолтів `F0467` та валідний статус `show vpc extended` на `Node 111/112`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Переключення пілотного сервера без розриву LACP System-ID',
          scope: 'Пілотний резервний вузол БД (`10.103.1.22`)',
          steps: [
            'НІКОЛИ не підключати один `802.3ad` `bond0` одночасно до старого Nexus vPC та ACI vPC! Або перемикати обидва плеча у заплановане 10-с вікно, або тимчасово перевести `bond0` у `active-backup`, перенести Leg B на `Node 112`, потім Leg A на `Node 111` і повернути `802.3ad`.',
            'Переконатися в `show lacp neighbor` (`(SA)`/`(FA)` на обох плечах) і появі MAC/IP у `show endpoint` на `vpc`.'
          ],
          exitCriteria: 'Пілотний сервер працює на двох активних плечах LACP на `Node 111/112` без втрат.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та очищення)',
          name: 'Партійне переключення стійок і виведення старого Nexus',
          scope: 'Решта 39 серверів на `Node 111/112` і `113/114`',
          steps: [
            'Переносити сервери партіями по 5, контролюючи `show vpc` і здоровʼя застосунків після кожної групи.',
            'Вимкнути старі port-channel на Nexus і зберегти `configSnapshot` (`post-vpc-mig`).'
          ],
          exitCriteria: 'Усі 40 серверів збалансовані в ACI vPC з нулем фолтів `F0467`/`F1426`.'
        }
      ],
      verificationGates: [
        'Gate 1 (Без розриву LACP): `802.3ad` не ділиться між Nexus і ACI одночасно.',
        'Gate 2 (Узгодженість vPC): `show vpc extended` показує `success` для всіх `IPG-VPC-SRV-LACP`.',
        'Gate 3 (Чисті порти): нуль станів `(I)` suspend або помилок `F0467`/`F1426`.'
      ],
      rollbackPlan:
        'Тригер зупинки: перехід порту LACP у стан `(I)`, збій узгодженості `vPC` або втрата пульсу кластера БД >2с. Відкат: повернути обидва патч-корди на зарезервовані порти старого Nexus (<3 хв); обмеження — якщо `bond0` переводився в `active-backup`, слід повернути режим бондингу в ОС.',
      commonFailureTraps: [
        'Перенесення одного кабелю `802.3ad` в ACI, поки другий лишається в старому Nexus (різні LACP System-ID ламають звʼязок).',
        'Забутий `Explicit vPC Protection Group` (`fabricProtPol`) між `Node 111` і `112`.',
        'Плутанина `regular` проти `untagged` у `fvRsPathAtt` порівняно зі старим транком Nexus.'
      ]
    },
    {
      title: 'Migracja 34: Dostęp serwerowy Nexus vPC → ACI Leaf vPC (`IPG-VPC-SRV-LACP`)',
      sourcePlatform: 'Stara para Nexus 5K/9K vPC (`LACP Active`, dwuportowe serwery Linux i Storage)',
      targetPlatform: 'Cisco ACI `Node 111/112` vPC (`IPG-VPC-SRV-LACP`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`)',
      scopeAndRisk:
        'Przenieś 40 dwuportowych serwerów Linux/DB ze starych par Nexus vPC na `ALPHA-LEAF-101/102` (`Node 111/112`), unikając rozszczepienia LACP System-ID między Nexusem a ACI, niezgodności vPC i blokad `lacp-suspend-individual`.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i staging polityk vPC)',
          name: 'Wstępne utworzenie profili vPC i audyt LACP',
          scope: 'Budowa `SWP`/`IFP`/`IPG-VPC-SRV-LACP` w ACI',
          steps: [
            'Zweryfikuj na serwerach `bond0` (`802.3ad`, `lacp_rate=fast`, tagowane VLAN-y `101–104`) oraz drożność tymczasowego mostu L2.',
            'Utwórz zawczasu `SWP-LEAF-111-112`, `IFP-LEAF-111-112`, `IPG-VPC-SRV-LACP` (`LACP Active`, `MCP Enabled`) i wiązania `fvRsPathAtt` przed przepięciem włókien.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): zero błędów `F0467` i poprawny status `show vpc extended` na `Node 111/112`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Przepięcie serwera pilotażowego bez konfliktu LACP System-ID',
          scope: 'Pilotażowy węzeł zapasowy DB (`10.103.1.22`)',
          steps: [
            'NIGDY nie łącz jednego `802.3ad` `bond0` jednocześnie ze starym Nexus vPC i ACI vPC! Przepnij oba kable w 10-sekundowym oknie LUB przełącz tymczasowo `bond0` na `active-backup`, przenieś Leg B na `Node 112`, potem Leg A na `Node 111` i przywróć `802.3ad`.',
            'Potwierdź w `show lacp neighbor` stan `(SA)`/`(FA)` na obu nogach oraz wpis w `show endpoint` na `vpc`.'
          ],
          exitCriteria: 'Serwer pilotażowy ma oba aktywne ramiona LACP na `Node 111/112` bez strat pakietów.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i sprzątanie)',
          name: 'Partiowe przepięcia szaf i wygaszenie starego Nexusa',
          scope: 'Pozostałe 39 serwerów na `Node 111/112` i `113/114`',
          steps: [
            'Przepinaj serwery partiami po 5, sprawdzając spójność `show vpc` i kondycję aplikacji po każdej grupie.',
            'Wyłącz zwolnione port-channele na starym Nexusie i zapisz `configSnapshot` (`post-vpc-mig`).'
          ],
          exitCriteria: 'Wszystkie 40 serwerów w pełni zbalansowane na vPC ACI z zerem faultów `F0467`/`F1426`.'
        }
      ],
      verificationGates: [
        'Gate 1 (Zakaz dzielonego LACP): `802.3ad` nigdy nie jest rozpięty jednocześnie między Nexusem a ACI.',
        'Gate 2 (Spójność vPC): `show vpc extended` raportuje `success` dla każdego `IPG-VPC-SRV-LACP`.',
        'Gate 3 (Czyste porty): brak flag `(I)` suspend oraz błędów `F0467`/`F1426`.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: zawieszenie portu LACP `(I)`, błąd spójności `vPC` lub utrata heartbeat klastra DB >2s. Wycofanie: przepnij oba kable z powrotem na zachowane porty starego Nexusa (<3 min); ograniczenie — przy tymczasowym `active-backup` należy cofnąć także konfigurację `bond0` w OS.',
      commonFailureTraps: [
        'Przeniesienie jednego kabla `802.3ad` do ACI przy pozostawieniu drugiego na Nexusie (różne LACP System-ID zrywają ruch).',
        'Pominięcie `Explicit vPC Protection Group` (`fabricProtPol`) między `Node 111` i `112`.',
        'Niezgodność trybu `regular` vs `untagged` w `fvRsPathAtt` względem starego trunku Nexus.'
      ]
    }
  );

  // #35: NX-OS VXLAN EVPN Fabric to ACI Planning & Cutover
  regMig(
    {
      id: 'mig-aci-nxos-vxlan-to-aci',
      title: 'Migration 35: NX-OS VXLAN EVPN Fabric → Cisco ACI Planning & Cutover',
      sourcePlatform: 'Standalone NX-OS BGP EVPN-VXLAN Fabric (`L2VNI 20101–20104`, `L3VNI 50001`, Anycast GW)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`TEN-PRODUCTION`, `VRF-PROD`, `BD-WEB/APP/DB/ERP`, `L3OUT-WAN-BGP`)',
      scopeAndRisk:
        'Transition workloads from an existing NX-OS BGP EVPN-VXLAN fabric into Cisco ACI `DC-ALPHA` (`Pod 1`). Because NX-OS EVPN uses standard `MP-BGP EVPN` VXLAN while ACI uses proprietary `iVXLAN` + `COOP`/`sclass`, the two fabrics CANNOT share a single VXLAN underlay/control plane and must interconnect via clean L2/L3 handoffs (`L3Out` + selective L2 bridge) with `anycast-gateway` coordination.',
      waves: [
        {
          wave: 'Wave 0 (Object Mapping & Interconnect Design)',
          name: 'EVPN-to-ACI Construct Translation & Dual-Fabric Boundary',
          scope: 'VRF/VNI-to-BD/EPG Mapping & L3 Interconnect (`eBGP` + Selective L2)',
          steps: [
            'Map NX-OS `VRF-CORP` (`L3VNI 50001`) -> `TEN-PRODUCTION / VRF-PROD`, each NX-OS `L2VNI` (`VLAN 101–104`) -> ACI `BD-WEB-101..BD-ERP-104` + `EPG-*`, and NX-OS `route-target` / `router acl` rules -> ACI `vzBrCP` contracts (starting `VRF-PROD` in `unenforced` or pre-tested shadow contracts).',
            'Establish routed `L3Out` peering (`AS 65100` <-> NX-OS Border `AS 65200`) between `ALPHA-BL-105/106` and NX-OS Border Leaves for migrated `/24` prefixes, plus a controlled `L2` migration trunk (`MCP` enabled, `arp-flood=on`) ONLY for VLANs requiring per-VM gradual swing.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% construct translation reviewed, `eBGP` interconnect `Established`, and zero VTEP/VNI assumptions shared across fabrics.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Greenfield Subnet Swing & EVPN-to-ACI L3 Cutover',
          scope: 'Pilot `VLAN 201` (`TEN-DEVELOPMENT / BD-DEV-201`) Cutover',
          steps: [
            'Migrate pilot VMs onto ACI `Node 113/114`, remove `interface Vlan201` Anycast Gateway from ALL NX-OS VTEPs simultaneously (via Ansible/NDFC checkpoint), and enable `10.201.1.1/24` (`unicast-routing=on`, `public`) on ACI `BD-DEV-201`.',
            'Verify NX-OS EVPN withdraws Type-2/Type-5 `10.201.1.0/24` locally and learns `10.201.1.0/24` via `eBGP` from `ALPHA-BL-105/106`.'
          ],
          exitCriteria: 'NX-OS and ACI hosts exchange traffic cleanly across the `eBGP` handoff with zero stale NX-OS Anycast-GW capture.'
        },
        {
          wave: 'Wave 2 (Production Waves & Enforcement)',
          name: 'Batch Workload Swing, L2 Bridge Retirement & VRF Enforcement',
          scope: 'Waves for `BD-WEB-101`..`BD-ERP-104` -> Remove Bridge -> `Enforced` VRF',
          steps: [
            'Migrate production subnets in waves (preferring whole-subnet L3 swings where feasible, or L2-bridged batches followed by simultaneous NX-OS SVI removal + ACI GW activation).',
            'Decommission the inter-fabric L2 bridge trunk, tighten BD flags (`arp-flood=off`, `unk-ucast=proxy`), transition `VRF-PROD` to `Enforced`, and retire NX-OS leaves.'
          ],
          exitCriteria: 'All workloads native inside ACI `iVXLAN`, `L3OUT-WAN-BGP` direct to WAN, and NX-OS fabric decommissioned.'
        }
      ],
      verificationGates: [
        'Gate 1 (No VXLAN Underlay Mixing): Zero attempts to peer NX-OS `nve1` VTEPs directly with ACI `iVXLAN` `TEP 10.0.0.0/16`.',
        'Gate 2 (Atomic Anycast-GW Removal): NX-OS distributed `interface VlanX` is removed across ALL NX-OS VTEPs before ACI BD gateway activation.',
        'Gate 3 (Contract Readiness): All NX-OS inter-VLAN flows mapped to ACI contracts before switching `VRF-PROD` to `Enforced`.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort if NX-OS VTEPs retain stale Anycast-GW ARP responses, `eBGP` handoff loops `/24` prefixes, or `Enforced` contract audit drops production flows. Rollback: set ACI BD `unicast-routing=off` and restore NX-OS `checkpoint pre-aci-mig` on VTEPs (<3 min); limitation—already-moved VM state requires vMotion/recable back if L2 bridge is already torn down.',
      commonFailureTraps: [
        'Assuming Cisco ACI and NX-OS BGP EVPN can natively speak VXLAN/EVPN control plane directly between leaf VTEPs (they require an L3/L2 handoff at Border Leaves).',
        'Removing `interface VlanX` on only two NX-OS leaves while a third NX-OS VTEP still holds the Anycast Gateway MAC `0000.5e00...`, silently blackholing local traffic.',
        'Enabling ACI `VRF-PROD` `Enforced` mode during migration before capturing legacy east-west flows into contracts.'
      ]
    },
    {
      title: 'Міграція 35: Фабрика NX-OS VXLAN EVPN → Планування та перехід у Cisco ACI',
      sourcePlatform: 'Автономна фабрика NX-OS BGP EVPN-VXLAN (`L2VNI 20101–20104`, `L3VNI 50001`, Anycast GW)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`TEN-PRODUCTION`, `VRF-PROD`, `BD-WEB/APP/DB/ERP`, `L3OUT-WAN-BGP`)',
      scopeAndRisk:
        'Перенести навантаження з чинної фабрики NX-OS BGP EVPN-VXLAN у Cisco ACI `DC-ALPHA`. Оскільки NX-OS використовує стандартний `MP-BGP EVPN`, а ACI — внутрішній `iVXLAN` + `COOP`/`sclass`, їхні VTEP не стикуються напряму й вимагають чіткого L3/L2-стику на Border Leaf і синхронного зняття Anycast Gateway.',
      waves: [
        {
          wave: 'Wave 0 (Мапінг обʼєктів і стик фабрик)',
          name: 'Трансляція конструкцій EVPN → ACI та L3/L2-межа',
          scope: 'Мапінг VRF/VNI -> BD/EPG + стик `eBGP` на Border Leaf',
          steps: [
            'Зіставити NX-OS `VRF-CORP` -> `VRF-PROD`, `L2VNI` -> `BD-WEB/APP/DB/ERP` + `EPG-*`, а списки доступу перевести в контракти `vzBrCP` (починаючи з `unenforced` або тестових правил).',
            'Підняти `eBGP` стик (`AS 65100` <-> NX-OS `AS 65200`) на `ALPHA-BL-105/106` і тимчасовий L2-транк (`MCP` увімкнено, `arp-flood=on`) лише для VLAN з поетапним перенесенням.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): мапінг затверджено, `eBGP` стик `Established`, VTEP-и двох фабрик повністю ізольовані.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Перенесення пілотної підмережі та атомарне зняття Anycast GW',
          scope: 'Пілот `VLAN 201` (`TEN-DEVELOPMENT / BD-DEV-201`)',
          steps: [
            'Перенести пілотні ВМ на `Node 113/114`, синхронно прибрати `interface Vlan201` на УСІХ VTEP-листах NX-OS і ввімкнути `10.201.1.1/24` (`public`) в ACI `BD-DEV-201`.',
            'Перевірити, що NX-OS відкликав локальний Type-2/5 і отримує `10.201.1.0/24` по `eBGP` від `ALPHA-BL-105/106`.'
          ],
          exitCriteria: 'Хости NX-OS та ACI вільно обмінюються трафіком через `eBGP` без перехоплення старим Anycast GW.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та Enforced)',
          name: 'Хвильовий перенос, демонтаж L2-містка і ввімкнення Enforced',
          scope: 'Хвилі `BD-WEB-101`..`BD-ERP-104` -> чистка мосту -> `Enforced`',
          steps: [
            'Перевести робочі підмережі хвилями, знімаючи `interface VlanX` з усіх VTEP NX-OS перед ввімкненням шлюзу в ACI.',
            'Прибрати L2-місток, перевести `BD` у `arp-flood=off`/`unk-ucast=proxy`, увімкнути `VRF-PROD Enforced` і вивести старі листи NX-OS.'
          ],
          exitCriteria: 'Усі навантаження працюють нативно в `iVXLAN` ACI з активними контрактами.'
        }
      ],
      verificationGates: [
        'Gate 1 (Без змішування VXLAN): жодних спроб зʼєднати `nve1` NX-OS з `TEP 10.0.0.0/16` ACI.',
        'Gate 2 (Атомарне зняття шлюзу): `interface VlanX` видаляється на ВСІХ VTEP NX-OS до активації BD шлюзу.',
        'Gate 3 (Готовність контрактів): усі потоки задокументовані до ввімкнення `Enforced`.'
      ],
      rollbackPlan:
        'Тригер зупинки: старі VTEP відповідають на ARP Anycast GW, петля `/24` на `eBGP` або дропи в `Enforced`. Відкат: вимкнути `unicast-routing` на ACI `BD` і відновити `checkpoint pre-aci-mig` на VTEP NX-OS (<3 хв).',
      commonFailureTraps: [
        'Спроба напряму звʼязати VTEP NX-OS EVPN і ACI `iVXLAN` без стику на Border Leaf.',
        'Видалення `interface VlanX` лише на частині листів NX-OS, тоді як інший VTEP продовжує тримати Anycast MAC.',
        'Передчасний перехід у `VRF-PROD Enforced` без зібраної матриці контрактів.'
      ]
    },
    {
      title: 'Migracja 35: Fabryka NX-OS VXLAN EVPN → Planowanie i przejście do Cisco ACI',
      sourcePlatform: 'Samodzielna fabryka NX-OS BGP EVPN-VXLAN (`L2VNI 20101–20104`, `L3VNI 50001`, Anycast GW)',
      targetPlatform: 'Cisco ACI `DC-ALPHA` (`TEN-PRODUCTION`, `VRF-PROD`, `BD-WEB/APP/DB/ERP`, `L3OUT-WAN-BGP`)',
      scopeAndRisk:
        'Przenieś obciążenia z istniejącej fabryki NX-OS BGP EVPN-VXLAN do Cisco ACI `DC-ALPHA`. Ponieważ NX-OS używa standardowego `MP-BGP EVPN`, a ACI własnego `iVXLAN` + `COOP`/`sclass`, obie fabryki nie łączą VTEP-ów bezpośrednio i wymagają czystego styku L3/L2 na Border Leafach oraz atomowego zdjęcia Anycast Gateway.',
      waves: [
        {
          wave: 'Wave 0 (Mapowanie obiektów i styk fabryk)',
          name: 'Translacja konstrukcji EVPN → ACI oraz granica L3/L2',
          scope: 'Mapowanie VRF/VNI -> BD/EPG + styk `eBGP` na Border Leafach',
          steps: [
            'Zamapuj NX-OS `VRF-CORP` -> `VRF-PROD`, `L2VNI` -> `BD-WEB/APP/DB/ERP` + `EPG-*` oraz reguły ACL na kontrakty `vzBrCP` (zaczynając od `unenforced` lub testowych reguł).',
            'Zestaw styk `eBGP` (`AS 65100` <-> NX-OS `AS 65200`) na `ALPHA-BL-105/106` oraz tymczasowy trunk L2 (`MCP` aktywny, `arp-flood=on`) wyłącznie dla VLAN-ów migrowanych stopniowo.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): mapowanie zatwierdzone, styk `eBGP` `Established`, VTEP-y obu fabryk rozdzielone.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Przeniesienie podsieci pilotażowej i atomowe usunięcie Anycast GW',
          scope: 'Pilotaż `VLAN 201` (`TEN-DEVELOPMENT / BD-DEV-201`)',
          steps: [
            'Przenieś pilotażowe VM na `Node 113/114`, usuń synchronicznie `interface Vlan201` ze WSZYSTKICH VTEP-ów NX-OS i włącz `10.201.1.1/24` (`public`) w ACI `BD-DEV-201`.',
            'Potwierdź, że NX-OS wycofał lokalne trasy Type-2/5 i odbiera `10.201.1.0/24` po `eBGP` z `ALPHA-BL-105/106`.'
          ],
          exitCriteria: 'Hosty NX-OS i ACI komunikują się czysto przez styk `eBGP` bez przechwytywania przez stary Anycast GW.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i tryb Enforced)',
          name: 'Fale obciążeń, demontaż mostu L2 i przejście na Enforced',
          scope: 'Fale `BD-WEB-101`..`BD-ERP-104` -> zdjęcie mostu -> `Enforced`',
          steps: [
            'Migruj podsieci produkcyjne falami, usuwając `interface VlanX` z każdego VTEP-a NX-OS przed aktywacją bramy w ACI.',
            'Odłącz most L2, przestaw `BD` na `arp-flood=off`/`unk-ucast=proxy`, przełącz `VRF-PROD` na `Enforced` i wyłącz stare leafy NX-OS.'
          ],
          exitCriteria: 'Wszystkie obciążenia działają natywnie w `iVXLAN` ACI z egzekwowanymi kontraktami.'
        }
      ],
      verificationGates: [
        'Gate 1 (Zakaz mieszania VXLAN): zero prób łączenia `nve1` NX-OS z `TEP 10.0.0.0/16` ACI.',
        'Gate 2 (Atomowe zdjęcie bramy): `interface VlanX` usunięte na WSZYSTKICH VTEP-ach NX-OS przed aktywacją bramy BD.',
        'Gate 3 (Gotowość kontraktów): wszystkie przepływy zamapowane przed włączeniem `Enforced`.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: stare VTEP-y odpowiadają na ARP Anycast GW, pętla `/24` na `eBGP` lub dropy w `Enforced`. Wycofanie: wyłącz `unicast-routing` na ACI `BD` i przywróć `checkpoint pre-aci-mig` na VTEP-ach NX-OS (<3 min).',
      commonFailureTraps: [
        'Założenie, że VTEP-y NX-OS EVPN i ACI `iVXLAN` mogą bezpośrednio zestawić tunel VXLAN bez styku na Border Leafach.',
        'Usunięcie `interface VlanX` tylko z części leafów NX-OS, gdy inny VTEP nadal trzyma Anycast MAC.',
        'Zbyt wczesne włączenie `VRF-PROD Enforced` przed zmapowaniem kontraktów East-West.'
      ]
    }
  );

  // #36: VMware DVS Brownfield Onboarding
  regMig(
    {
      id: 'mig-aci-vmware-brownfield',
      title: 'Migration 36: VMware DVS Brownfield Onboarding → ACI `VMM-DOM-VMWARE` / Physical',
      sourcePlatform: 'Brownfield vSphere 8 DVS (`vCenter-ALPHA-01`, Static Port-Groups, No ACI VMM Integration)',
      targetPlatform: 'Hybrid ACI `PHYS-DOM-PROD` (`vCenter/vmk0/vMotion`) + `VMM-DOM-VMWARE` (`VP-VMM-DYN`, `IPG-VPC-ESX-LACP`)',
      scopeAndRisk:
        'Onboard an active 16-host ESXi cluster from a legacy non-ACI VMware DVS into Cisco ACI (`VMM-DOM-VMWARE`) without breaking `VCENTER-ALPHA-01` (`10.250.10.20`), `vMotion`, or live VM uplinks during DVS-to-DVS port migration.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Physical-Domain Stabilization)',
          name: 'Isolate ESXi Mgmt/vCenter on `PHYS-DOM` & Build Shadow ACI DVS',
          scope: 'Zero-Circular-Dependency Prep & New ACI `VMM-DOM-VMWARE` DVS Creation',
          steps: [
            'Verify all 16 ESXi hosts carry two redundant uplinks (`vmnic0` + `vmnic1`), migrate `VCENTER-ALPHA-01` and `vmk0`/`vMotion` onto static `PHYS-DOM-PROD` ports on `Node 111–114` first, and verify `LLDP` visibility on every ESXi pNIC.',
            'Create `VMM-DOM-VMWARE` (`VP-VMM-DYN 1100-1199`) in APIC so APIC instantiates a fresh ACI DVS (`DVS-ACI-ALPHA`) inside `VCENTER-ALPHA-01` alongside the brownfield DVS—NEVER overwrite the live brownfield DVS in-place.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `DVS-ACI-ALPHA` visible in vCenter (`compCtrlr online`), `vCenter`/`vmk0` safe on `PHYS-DOM-PROD`, and `VP-VMM-DYN` free of VLAN collisions.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: '2-Host Rolling Uplink Swing (1 Uplink Legacy + 1 Uplink ACI DVS)',
          scope: 'Pilot Cluster Hosts `ESXi-01` & `ESXi-02` (`Node 111/112` `Eth1/20-21`)',
          steps: [
            'Evacuate VMs off `ESXi-01` via DRS/vMotion onto remaining hosts (or swing one `vmnic` onto `DVS-ACI-ALPHA` using `mac-pinning` first, migrate VM vNICs to `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`, then swing second `vmnic` and transition `IPG-VPC-ESX-LACP` to `LACP Active` LAG if LACP is target).',
            'Validate `Resolution Immediacy: Immediate` (or `Pre-provision`) pushes dynamic `vlan-110x` onto `Node 111/112`, test `vMotion` between `ESXi-01` and `ESXi-02`, and verify zero packet drops.'
          ],
          exitCriteria: 'Pilot VMs run on `DVS-ACI-ALPHA` with live `vMotion` working in `<1` lost ping and `LACP`/`LLDP` clean.'
        },
        {
          wave: 'Wave 2 (Production Waves & Legacy DVS Retirement)',
          name: 'Host-by-Host DRS Rolling Migration & Legacy DVS Cleanup',
          scope: 'Remaining 14 ESXi Hosts -> Full `VMM-DOM-VMWARE` Operations',
          steps: [
            'Execute rolling 2-host maintenance windows using DRS evacuation (`ESXi-03..16`), moving uplinks and VM port-groups cleanly onto `DVS-ACI-ALPHA`.',
            'Retire the empty brownfield DVS, verify `compVm` inventory sync in APIC, and audit `VP-VMM-DYN` allocation.'
          ],
          exitCriteria: 'All 16 ESXi hosts converged on `DVS-ACI-ALPHA` + `PHYS-DOM-PROD` management with zero orphaned port-groups.'
        }
      ],
      verificationGates: [
        'Gate 1 (Parallel DVS Rule): `DVS-ACI-ALPHA` is built side-by-side; brownfield DVS is never converted in-place under live VMs.',
        'Gate 2 (LLDP & Immediacy): `show lldp neighbors` on `Eth1/20-21` matches exact ESXi `vmnic` IDs before VM swing.',
        'Gate 3 (vMotion Continuity): Live `vMotion` between `Node 111/112` and `Node 113/114` updates `COOP` with `<2` ping drops.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort host swing if `vCenter` loses `compCtrlr` sync, `LLDP` fails to map ESXi host ports, or `vMotion` drops `>2` packets. Rollback: vMotion VMs back to untouched hosts on the brownfield DVS (`<2 min`) and return `vmnic` uplinks to the legacy DVS.',
      commonFailureTraps: [
        'Moving `VCENTER-ALPHA-01` into `DVS-ACI-ALPHA` dynamic port-groups before stabilizing it on `PHYS-DOM-PROD`, stranding vCenter management during uplink swings.',
        'Enabling `LACP Active` on `IPG-VPC-ESX-LACP` while the ESXi host still has only one `vmnic` on the ACI DVS (`LACP` lag incomplete) without temporary `mac-pinning`.',
        'Overlapping `VP-VMM-DYN` (`1100-1199`) with existing brownfield static DVS VLANs.'
      ]
    },
    {
      title: 'Міграція 36: Brownfield VMware DVS → Інтеграція ACI `VMM-DOM-VMWARE` / Physical',
      sourcePlatform: 'Чинний vSphere 8 DVS (`VCENTER-ALPHA-01`, статичні порт-групи без ACI VMM)',
      targetPlatform: 'Гібрид ACI `PHYS-DOM-PROD` (`vCenter/vmk0/vMotion`) + `VMM-DOM-VMWARE` (`VP-VMM-DYN`, `IPG-VPC-ESX-LACP`)',
      scopeAndRisk:
        'Перевести активний кластер із 16 хостів ESXi зі старого DVS у Cisco ACI (`VMM-DOM-VMWARE`) без втрати доступу до `VCENTER-ALPHA-01` (`10.250.10.20`), `vMotion` чи робочих ВМ під час перемикання апланків DVS.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та стабілізація PHYS-DOM)',
          name: 'Фіксація vCenter/vmk0 у `PHYS-DOM` і створення паралельного ACI DVS',
          scope: 'Усунення циклічної залежності й створення `DVS-ACI-ALPHA`',
          steps: [
            'Винести `VCENTER-ALPHA-01`, `vmk0` і `vMotion` на статичні привʼязки `PHYS-DOM-PROD` та перевірити `LLDP` на всіх pNIC ESXi.',
            'Створити `VMM-DOM-VMWARE` (`VP-VMM-DYN 1100-1199`), розгорнувши паралельний `DVS-ACI-ALPHA` поруч зі старим DVS — НІКОЛИ не переписувати живий DVS на місці.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `DVS-ACI-ALPHA` видимий у vCenter (`online`), `vCenter`/`vmk0` стабільні на `PHYS-DOM-PROD`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Перемикання 2 пілотних хостів ESXi та перевірка vMotion',
          scope: 'Хости `ESXi-01` і `ESXi-02` (`Node 111/112` `Eth1/20-21`)',
          steps: [
            'Евакуювати ВМ через DRS (або перенести перший `vmnic` у режимі `mac-pinning`, перемкнути vNIC ВМ на порт-групу `DVS-ACI-ALPHA`, потім перенести другий `vmnic` і перейти на `LACP Active` LAG).',
            'Перевірити динамічну видачу `vlan-110x` на `Node 111/112` та живий `vMotion` між `ESXi-01` і `ESXi-02`.'
          ],
          exitCriteria: 'Пілотні ВМ працюють на `DVS-ACI-ALPHA`, `vMotion` проходить з `<1` втраченим пінгом.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та виведення старого DVS)',
          name: 'Почергова DRS-міграція решти 14 хостів і прибирання старого DVS',
          scope: 'Хости `ESXi-03..16` -> повна експлуатація `VMM-DOM-VMWARE`',
          steps: [
            'Партіями по 2 хости в режимі DRS maintenance перевести апланки і порт-групи на `DVS-ACI-ALPHA`.',
            'Видалити порожній старий DVS і перевірити інвентар `compVm` в APIC.'
          ],
          exitCriteria: 'Усі 16 хостів працюють на `DVS-ACI-ALPHA` + `PHYS-DOM-PROD` без сирітських порт-груп.'
        }
      ],
      verificationGates: [
        'Gate 1 (Паралельний DVS): `DVS-ACI-ALPHA` будується поруч, без перетворення живого DVS на місці.',
        'Gate 2 (LLDP і Immediacy): `show lldp neighbors` точно зіставляє `vmnic` до перенесення ВМ.',
        'Gate 3 (Безперервність vMotion): живий `vMotion` оновлює `COOP` із втратою `<2` пакетів.'
      ],
      rollbackPlan:
        'Тригер зупинки: втрата синхронізації `compCtrlr`, збій `LLDP` або >2 втрат при `vMotion`. Відкат: повернути ВМ через vMotion на сусідні хости старого DVS (<2 хв) і повернути `vmnic`.',
      commonFailureTraps: [
        'Перенесення `VCENTER-ALPHA-01` у динамічний `DVS-ACI-ALPHA` до закріплення на `PHYS-DOM-PROD`.',
        'Увімкнення `LACP Active` при перенесенні лише одного `vmnic` без тимчасового `mac-pinning`.',
        'Перетин пулу `VP-VMM-DYN` (`1100-1199`) зі статичними VLAN старого DVS.'
      ]
    },
    {
      title: 'Migracja 36: Brownfield VMware DVS → Wdrożenie ACI `VMM-DOM-VMWARE` / Physical',
      sourcePlatform: 'Istniejący vSphere 8 DVS (`VCENTER-ALPHA-01`, statyczne grupy portów bez integracji ACI VMM)',
      targetPlatform: 'Hybryda ACI `PHYS-DOM-PROD` (`vCenter/vmk0/vMotion`) + `VMM-DOM-VMWARE` (`VP-VMM-DYN`, `IPG-VPC-ESX-LACP`)',
      scopeAndRisk:
        'Przenieś aktywny klaster 16 hostów ESXi ze starego DVS VMware do Cisco ACI (`VMM-DOM-VMWARE`) bez utraty dostępności `VCENTER-ALPHA-01` (`10.250.10.20`), `vMotion` ani produkcyjnych VM podczas przepinania uplinków.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i stabilizacja PHYS-DOM)',
          name: 'Izolacja vCenter/vmk0 w `PHYS-DOM` i budowa równoległego DVS ACI',
          scope: 'Eliminacja pętli zależności i utworzenie `DVS-ACI-ALPHA`',
          steps: [
            'Przenieś `VCENTER-ALPHA-01`, `vmk0` i `vMotion` na statyczne wiązania `PHYS-DOM-PROD` oraz potwierdź widoczność `LLDP` na wszystkich pNIC ESXi.',
            'Utwórz `VMM-DOM-VMWARE` (`VP-VMM-DYN 1100-1199`), aby APIC wystawił nowy `DVS-ACI-ALPHA` obok starego DVS — NIGDY nie konwertuj produkcyjnego DVS w miejscu.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `DVS-ACI-ALPHA` widoczny w vCenter (`online`), `vCenter`/`vmk0` bezpieczne w `PHYS-DOM-PROD`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Przepięcie 2 hostów pilotażowych ESXi i test vMotion',
          scope: 'Hosty `ESXi-01` i `ESXi-02` (`Node 111/112` `Eth1/20-21`)',
          steps: [
            'Ewakuuj VM przez DRS (lub przepnij pierwszy `vmnic` w trybie `mac-pinning`, przenieś vNIC VM do grupy portów `DVS-ACI-ALPHA`, a po przepięciu drugiego `vmnic` przejdź na `LACP Active` LAG).',
            'Zweryfikuj dynamiczne programowanie `vlan-110x` na `Node 111/112` oraz żywy `vMotion` między `ESXi-01` a `ESXi-02`.'
          ],
          exitCriteria: 'Pilotażowe VM działają na `DVS-ACI-ALPHA`, `vMotion` przechodzi z `<1` utraconym pingiem.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i usunięcie starego DVS)',
          name: 'Krocząca migracja DRS pozostałych 14 hostów i sprzątanie',
          scope: 'Hosty `ESXi-03..16` -> pełna obsługa przez `VMM-DOM-VMWARE`',
          steps: [
            'Przeprowadź kroczące okna po 2 hosty w trybie DRS maintenance, przenosząc uplinki i grupy portów na `DVS-ACI-ALPHA`.',
            'Usuń pusty stary DVS i zweryfikuj synchronizację `compVm` w APIC.'
          ],
          exitCriteria: 'Wszystkie 16 hostów działa na `DVS-ACI-ALPHA` + `PHYS-DOM-PROD` bez osieroconych grup portów.'
        }
      ],
      verificationGates: [
        'Gate 1 (Równoległy DVS): `DVS-ACI-ALPHA` budowany obok, bez nadpisywania aktywnego DVS w miejscu.',
        'Gate 2 (LLDP i Immediacy): `show lldp neighbors` poprawnie mapuje `vmnic` przed przeniesieniem VM.',
        'Gate 3 (Ciągłość vMotion): żywy `vMotion` aktualizuje `COOP` z utratą `<2` pakietów.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: utrata synchronizacji `compCtrlr`, błąd `LLDP` lub >2 straty podczas `vMotion`. Wycofanie: przenieś VM przez vMotion z powrotem na hosty starego DVS (<2 min) i przywróć `vmnic`.',
      commonFailureTraps: [
        'Przeniesienie `VCENTER-ALPHA-01` do dynamicznego `DVS-ACI-ALPHA` przed zabezpieczeniem go w `PHYS-DOM-PROD`.',
        'Włączenie `LACP Active` przy przepinaniu tylko jednego `vmnic` bez tymczasowego `mac-pinning`.',
        'Nakładanie się puli `VP-VMM-DYN` (`1100-1199`) ze statycznymi VLAN-ami starego DVS.'
      ]
    }
  );

  // #37: Firewall Cutover to ACI PBR/L3Out
  regMig(
    {
      id: 'mig-aci-firewall-pbr-cutover',
      title: 'Migration 37: Inline Perimeter/East-West Firewall → ACI Service Graph PBR & L3Out Cutover',
      sourcePlatform: 'Inline Legacy Core-Sandwiched Firewall Pair (`FW-ALPHA-HA` Terminating VLAN SVIs Directly)',
      targetPlatform: 'ACI Un-Managed Service Graph PBR (`vnsSvcRedirectPol` `10.10.250.10`) + Direct `L3OUT-WAN-BGP` / BD Gateways',
      scopeAndRisk:
        'Move default-gateway and inspection duties off an inline legacy firewall sandwich onto ACI leaf Anycast Gateways (`BD-WEB-101`, `BD-ERP-104`) + selective `FW-ALPHA-HA` 1-arm PBR (`BD-FW-TRANSIT` `10.10.250.1/24`), avoiding asymmetric `tcp-non-syn` session drops, `IP Data-Plane Learning` MAC/IP flaps, and bulk backup congestion.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Shadow PBR Staging)',
          name: 'Firewall Policy Audit, Service BD Prep & Health Group Verification',
          scope: 'Shadow `BD-FW-TRANSIT` (`10.10.250.1/24`) + `vnsRedirectHealthGroup` Validation',
          steps: [
            'Audit all inline `FW-ALPHA-HA` rules and NAT entries, separating flows requiring stateful NGFW inspection (`WAN<->WEB`, `MFG<->DB`) from high-throughput bulk DB backups (`bypass PBR`).',
            'Deploy `BD-FW-TRANSIT` (`IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`), provision `FW-ALPHA-HA` 1-arm subinterface (`10.10.250.10`, `00:50:56:fa:01:10`) in a staging VRF, and verify `vnsRedirectHealthGroup` (`IP SLA`) reports `UP` in `show service redir info`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `BD-FW-TRANSIT` clean, `10.10.250.10` reachable with `UP` health check, and `configSnapshot` (`pre-pbr-mig`) captured.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Test EPG Pair PBR Activation & Asymmetric Drop Audit',
          scope: 'Synthetic Pilot `EPG-TEST-CLIENT` <-> `EPG-TEST-WEB` via `SG-FW-1ARM-PBR`',
          steps: [
            'Bind `SG-FW-1ARM-PBR` to a pilot contract (`CON-TEST-PBR`) with symmetric `sip-dip-proto` hashing (`Resilient Hashing`), generate TCP/HTTPS sessions, and verify packet arrival and return through `FW-ALPHA-HA` (`0` `tcp-non-syn` drops).',
            'Execute controlled `FW-ALPHA-HA` active-to-standby HA failover and confirm `GARP` + `vnsRedirectHealthGroup` keep sessions alive (`<2s`).'
          ],
          exitCriteria: 'Pilot traffic hits `FW-ALPHA-HA` bidirectionally with zero asymmetric drops and clean HA failover.'
        },
        {
          wave: 'Wave 2 (Production Waves & Inline Gateway Retirement)',
          name: 'Contract-by-Contract PBR Cutover & Legacy FW SVI Removal',
          scope: '`CON-WAN-TO-WEB-PBR` & `CON-MFG-TO-DB-PBR` Live Cutover',
          steps: [
            'Migrate North-South (`EXTEPG-CORP-WAN` -> `EPG-WEB`) and selective East-West (`EPG-ERP-MFG` -> `EPG-DB`) flows onto ACI Anycast Gateways + `SG-FW-1ARM-PBR`, decommissioning legacy inline FW gateway interfaces in matching waves.',
            'Confirm bulk DB backup flows use dedicated non-PBR contract/ports and verify `show service redir info` + FW CPU/session baselines.'
          ],
          exitCriteria: 'All targeted flows inspected via 1-arm PBR, bulk backups bypass FW bottleneck, and legacy inline firewall SVIs retired.'
        }
      ],
      verificationGates: [
        'Gate 1 (Service BD Hygiene): `IP Data-Plane Learning` is explicitly `disabled` on `BD-FW-TRANSIT` before attaching any live contract.',
        'Gate 2 (Symmetry Proof): `FW-ALPHA-HA` `tcp-non-syn` drop counter remains `0` across both `Node 115/116` and `Node 111–114`.',
        'Gate 3 (Health-Check Accuracy): `show service redir info` shows `10.10.250.10` `UP` via `vnsRedirectHealthGroup`, not static unmonitored redirect.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort immediately if `FW-ALPHA-HA` logs `tcp-non-syn` drops, `vnsRedirectHealthGroup` flaps `DOWN` under load, or FW CPU exceeds `75%`. Rollback: detach `vnsRsSubjGraphAtt` from `vzSubj` (or shut external `EXTEPG` if fail-closed policy prohibits uninspected traffic) and re-enable legacy inline FW gateway interface (<2 min); limitation—active TCP sessions through FW drop during state reset.',
      commonFailureTraps: [
        'Leaving `IP Data-Plane Learning` enabled on `BD-FW-TRANSIT`, causing leaf endpoint tables to flap or drop packets when `FW-ALPHA-HA` forwards routed packets with original client IPs.',
        'Using `Any` / `src-only` hashing instead of symmetric `sip-dip-proto` when redirecting across clustered/multi-arm firewalls.',
        'Forgetting to exclude bulk backup/vMotion subnets from PBR, saturating the `40G` stateful firewall inspection plane.'
      ]
    },
    {
      title: 'Міграція 37: Врізний периметральний/East-West фаєрвол → ACI Service Graph PBR та L3Out',
      sourcePlatform: 'Класичний врізний кластер фаєрволу (`FW-ALPHA-HA`, що напряму тримає SVI VLAN-ів)',
      targetPlatform: 'ACI Un-Managed Service Graph PBR (`vnsSvcRedirectPol` `10.10.250.10`) + прямі шлюзи `BD`/`L3OUT-WAN-BGP`',
      scopeAndRisk:
        'Перенести шлюзи за замовчуванням із врізного кластера фаєрволу на Anycast Gateway листів ACI (`BD-WEB-101`, `BD-ERP-104`) із вибірковою 1-arm інспекцією `FW-ALPHA-HA` PBR (`BD-FW-TRANSIT`), уникаючи асиметричних дропів `tcp-non-syn`, флапів навчання `IP Data-Plane Learning` і перевантаження FW масовими бекапами.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та тіньовий Service BD)',
          name: 'Аудит політик FW, підготовка `BD-FW-TRANSIT` і перевірка IP SLA',
          scope: 'Підготовка `10.10.250.1/24` та `vnsRedirectHealthGroup`',
          steps: [
            'Розділити правила `FW-ALPHA-HA`: відокремити потоки для інспекції (`WAN<->WEB`, `MFG<->DB`) від важких бекапів БД (`обхід PBR`).',
            'Створити `BD-FW-TRANSIT` (`IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`), перевірити 1-arm сабінтерфейс `10.10.250.10` та стан `UP` у `show service redir info`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `BD-FW-TRANSIT` чистий, `10.10.250.10` `UP` в `IP SLA`, `configSnapshot` знято.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Пілотна активація PBR і тест HA-перемикання',
          scope: 'Тестова пара `EPG-TEST-CLIENT` <-> `EPG-TEST-WEB`',
          steps: [
            'Привʼязати `SG-FW-1ARM-PBR` із симетричним хешем `sip-dip-proto`, перевірити двосторонні HTTPS-сесії на `FW-ALPHA-HA` (`0` дропів `tcp-non-syn`).',
            'Виконати контрольований failover `FW-ALPHA-HA` (`GARP`) і підтвердити збереження сесій (`<2с`).'
          ],
          exitCriteria: 'Пілотний трафік проходить через `FW-ALPHA-HA` симетрично з нулем асиметричних дропів.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та зняття врізних SVI)',
          name: 'Поконтрактне перемикання PBR і виведення старих шлюзів FW',
          scope: '`CON-WAN-TO-WEB-PBR` і `CON-MFG-TO-DB-PBR`',
          steps: [
            'Перевести North-South і вибрані East-West потоки на Anycast Gateway + `SG-FW-1ARM-PBR`, гасячи старі врізні SVI на фаєрволі.',
            'Підтвердити, що бекапи БД ідуть повз PBR і CPU FW у нормі.'
          ],
          exitCriteria: 'Цільові потоки інспектуються через 1-arm PBR, бекапи йдуть напряму, старі SVI FW зняті.'
        }
      ],
      verificationGates: [
        'Gate 1 (Гігієна Service BD): `IP Data-Plane Learning` вимкнено на `BD-FW-TRANSIT`.',
        'Gate 2 (Симетрія): лічильник `tcp-non-syn` на `FW-ALPHA-HA` дорівнює `0`.',
        'Gate 3 (Моніторинг здоровʼя): `show service redir info` показує `10.10.250.10` `UP` за `vnsRedirectHealthGroup`.'
      ],
      rollbackPlan:
        'Тригер зупинки: поява дропів `tcp-non-syn`, флап `vnsRedirectHealthGroup` або CPU FW >75%. Відкат: зняти `vnsRsSubjGraphAtt` із `vzSubj` (або закрити `EXTEPG` за вимогою fail-closed) і ввімкнути старі врізні SVI (<2 хв).',
      commonFailureTraps: [
        'Залишений увімкненим `IP Data-Plane Learning` на `BD-FW-TRANSIT`, через що листи плутають клієнтські IP на портах фаєрволу.',
        'Несиметричний алгоритм хешування замість `sip-dip-proto`.',
        'Потрапляння важких бекапів БД чи vMotion у PBR-контракт.'
      ]
    },
    {
      title: 'Migracja 37: Firewall inline (Perimeter/East-West) → ACI Service Graph PBR i L3Out',
      sourcePlatform: 'Klasyczny firewall inline (`FW-ALPHA-HA` utrzymujący bezpośrednio SVI VLAN-ów)',
      targetPlatform: 'ACI Un-Managed Service Graph PBR (`vnsSvcRedirectPol` `10.10.250.10`) + bramy `BD`/`L3OUT-WAN-BGP`',
      scopeAndRisk:
        'Przenieś funkcje bramy domyślnej i inspekcji ze starego firewalla inline na Anycast Gateway leafów ACI (`BD-WEB-101`, `BD-ERP-104`) z selektywnym 1-arm PBR `FW-ALPHA-HA` (`BD-FW-TRANSIT`), unikając asymetrycznych dropów `tcp-non-syn`, flapów `IP Data-Plane Learning` i przeciążenia FW backupami.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i staging Service BD)',
          name: 'Audyt reguł FW, konfiguracja `BD-FW-TRANSIT` i test IP SLA',
          scope: 'Przygotowanie `10.10.250.1/24` oraz `vnsRedirectHealthGroup`',
          steps: [
            'Podziel reguły `FW-ALPHA-HA`: oddziel ruch wymagający inspekcji (`WAN<->WEB`, `MFG<->DB`) od ciężkich backupów DB (`bypass PBR`).',
            'Utwórz `BD-FW-TRANSIT` (`IP Data-Plane Learning: disabled`, `ARP Flooding: enabled`), sprawdź podinterfejs 1-arm `10.10.250.10` i stan `UP` w `show service redir info`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `BD-FW-TRANSIT` gotowy, `10.10.250.10` `UP` w `IP SLA`, `configSnapshot` zapisany.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Pilotażowe uruchomienie PBR i test przełączenia HA',
          scope: 'Para testowa `EPG-TEST-CLIENT` <-> `EPG-TEST-WEB`',
          steps: [
            'Podepnij `SG-FW-1ARM-PBR` z symetrycznym haszowaniem `sip-dip-proto` i zweryfikuj dwukierunkowe sesje HTTPS na `FW-ALPHA-HA` (`0` dropów `tcp-non-syn`).',
            'Przeprowadź kontrolowany failover HA `FW-ALPHA-HA` (`GARP`), potwierdzając utrzymanie sesji (`<2s`).'
          ],
          exitCriteria: 'Ruch pilotażowy przechodzi symetrycznie przez `FW-ALPHA-HA` z zerem dropów asymetrycznych.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i usunięcie SVI inline)',
          name: 'Przełączenie kontraktów PBR i wyłączenie starych bram FW',
          scope: '`CON-WAN-TO-WEB-PBR` i `CON-MFG-TO-DB-PBR`',
          steps: [
            'Przenieś przepływy North-South i wybrane East-West na Anycast Gateway + `SG-FW-1ARM-PBR`, wyłączając stare interfejsy bramowe FW.',
            'Potwierdź ominięcie PBR przez backupy DB oraz stabilne CPU firewalla.'
          ],
          exitCriteria: 'Docelowe przepływy przechodzą przez 1-arm PBR, backupy omijają wąskie gardło, stare SVI FW wygaszone.'
        }
      ],
      verificationGates: [
        'Gate 1 (Higiena Service BD): `IP Data-Plane Learning` wyłączone na `BD-FW-TRANSIT`.',
        'Gate 2 (Symetria): licznik `tcp-non-syn` na `FW-ALPHA-HA` wynosi `0`.',
        'Gate 3 (Health-Check): `show service redir info` pokazuje `10.10.250.10` `UP` przez `vnsRedirectHealthGroup`.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: dropy `tcp-non-syn`, flapowanie `vnsRedirectHealthGroup` lub CPU FW >75%. Wycofanie: odepnij `vnsRsSubjGraphAtt` z `vzSubj` (lub zamknij `EXTEPG` przy wymogu fail-closed) i przywróć stary interfejs bramowy FW (<2 min).',
      commonFailureTraps: [
        'Pozostawienie włączonego `IP Data-Plane Learning` na `BD-FW-TRANSIT`, co powoduje flapy i dropy pakietów klientów na portach FW.',
        'Użycie niesymetrycznego haszowania zamiast `sip-dip-proto`.',
        'Objęcie ciężkich backupów DB lub vMotion kontraktem z przekierowaniem PBR.'
      ]
    }
  );

  // #38: External BGP WAN Connectivity into Border Leaf L3Out
  regMig(
    {
      id: 'mig-aci-external-bgp-to-l3out',
      title: 'Migration 38: Existing WAN Core eBGP Connectivity → ACI Border Leaf `L3OUT-WAN-BGP`',
      sourcePlatform: 'Legacy Catalyst/ASR Core Peering eBGP to `WAN-RTR-01/02` (`AS 65500`) + Static Edge Routes',
      targetPlatform: 'ACI Dual Border Leaf `ALPHA-BL-105/106` (`Node 115/116`, `L3OUT-WAN-BGP` `AS 65100` <-> `65500`, `BFD`)',
      scopeAndRisk:
        'Shift corporate WAN eBGP peering from legacy core routers directly onto `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`) without causing North-South blackholes (missing Spine `MP-BGP` RRs or missing `EXTEPG-CORP-WAN` contract), asymmetric L3Out pathing, or unintended WAN-to-Campus transit.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Spine RR Readiness)',
          name: 'Spine MP-BGP RR Verification, `L3OUT-WAN-BGP` Staging & Shadow BGP',
          scope: 'Infrastructure BGP RR Audit + `Node 115/116` `AS-Path Prepend` / `Deny-Export` Staging',
          steps: [
            'Confirm `ALPHA-SPINE-101/102` are active `MP-BGP` Route Reflectors (`AS 65100`) and every compute leaf (`Node 111–114`) peers cleanly in `overlay-1`.',
            'Deploy `L3OUT-WAN-BGP` (`Node 115` `10.250.253.0/31`, `Node 116` `.2/31`, `MTU 9000`, `BFD`), link `BD-WEB-101`/`BD-ERP-104` (`public`), configure `EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB`, and initially bring up `eBGP` with `Export` `AS-Path Prepend (×3)` + `Import` `Local-Pref 50` (shadow standby behind legacy WAN core).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `eBGP` + `BFD` `Up` on `Node 115/116`, compute leaves learn WAN prefixes at `LP 50`, and `0` live traffic shifts yet.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Canary `/24` Cutover (`BD-WEB-101`) & Classification Validation',
          scope: 'Single Prefix `10.101.1.0/24` Preference Flip to `ALPHA-BL-105`',
          steps: [
            'Remove `AS-Path Prepend` on `10.101.1.0/24` outbound from `Node 115` and raise `Import` `Local-Pref 200` for canary remote prefix `172.16.10.0/24` on `Node 115`; verify `10.101.1.0/24` traverses `ALPHA-BL-105` directly to `WAN-RTR-01`.',
            'Verify `EXTEPG-CORP-WAN` `sclass` classification and `CON-WAN-TO-WEB` `zoning-rule` hits on `Node 115` and `Node 111–114` (`0` transit leakage from `L3OUT-CAMPUS-OSPF`).'
          ],
          exitCriteria: 'Canary `/24` reaches corporate WAN directly through `ALPHA-BL-105` with zero `ExtEPG` drops or transit leakage.'
        },
        {
          wave: 'Wave 2 (Production Waves & Legacy Peering Decommission)',
          name: 'Dual-BL ECMP Activation, BFD Failover Test & Legacy WAN Drain',
          scope: 'Full `VRF-PROD` Cutover across `Node 115` + `Node 116`',
          steps: [
            'Promote `Node 116` (`ALPHA-BL-106`) to equal `Local-Pref 200` / zero prepend for active-active ECMP across `WAN-RTR-01/02`, then drain and shut legacy core eBGP sessions.',
            'Test `Node 115` `Eth1/47` shut (`BFD` failover to `Node 116` `<500ms`) and verify `WAN-RTR-01/02` see only `10.101.1.0/24` and `10.104.1.0/24`.'
          ],
          exitCriteria: 'Dual Border Leaf ECMP active, legacy WAN core peering retired, and strict prefix/anti-transit controls verified.'
        }
      ],
      verificationGates: [
        'Gate 1 (Compute Leaf RIB): `show ip route vrf TEN-PRODUCTION:VRF-PROD` on `Node 111–114` shows external WAN routes (proving Spine `MP-BGP` RR works).',
        'Gate 2 (Strict Export): `WAN-RTR-01` receives ONLY `10.101.1.0/24` and `10.104.1.0/24` (never `private` DB/App or transit OSPF routes).',
        'Gate 3 (ExtEPG Zoning): `EXTEPG-CORP-WAN` `pcTag` matches `CON-WAN-TO-WEB` on both `Node 115` and `Node 116`.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort if compute leaves miss WAN prefixes, `WAN-RTR-01` sees unauthorized transit/DB routes, or `CON-WAN-TO-WEB` drops valid traffic. Rollback: re-apply `AS-Path Prepend (×3)` + `Local-Pref 50` on `L3OUT-WAN-BGP` (or `shutdown` `L3OUT-WAN-BGP` peers) while legacy core eBGP remains staged (`<30s`).',
      commonFailureTraps: [
        'Configuring `L3OUT-WAN-BGP` on `Node 115/116` while forgetting Spine `MP-BGP` Route Reflectors (`Node 115/116` learn BGP routes, `Node 111–114` remain empty!).',
        'Forgetting `public` scope on `BD-WEB-101` or `fvRsBDToOut` association, causing zero ACI subnets to advertise to `WAN-RTR-01/02`.',
        'Checking `Import Route Control` on `0.0.0.0/0` inside `EXTEPG-CORP-WAN` without an import route-map, or enabling `Export` transit across two L3Outs.'
      ]
    },
    {
      title: 'Міграція 38: Чинний eBGP WAN-ядра → Border Leaf `L3OUT-WAN-BGP` у ACI',
      sourcePlatform: 'Старе ядро Catalyst/ASR з eBGP до `WAN-RTR-01/02` (`AS 65500`) та статичними маршрутами',
      targetPlatform: 'Пара Border Leaf ACI `ALPHA-BL-105/106` (`Node 115/116`, `L3OUT-WAN-BGP` `AS 65100` <-> `65500`, `BFD`)',
      scopeAndRisk:
        'Перенести зовнішній eBGP-піринг WAN із старого ядра напряму на `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`) без чорних дір через відсутній Spine `MP-BGP` RR або пропущений контракт `EXTEPG`, асиметрії та небажаного транзиту WAN↔кампус.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та тіньовий BGP)',
          name: 'Перевірка Spine RR і розгортання `L3OUT-WAN-BGP` у тіньовому режимі',
          scope: 'Аудит Spine RR + `AS-Path Prepend` / `Local-Pref 50` на `Node 115/116`',
          steps: [
            'Перевірити активність `ALPHA-SPINE-101/102` як `MP-BGP` Route Reflector (`AS 65100`) і сесії з `Node 111–114`.',
            'Підняти `L3OUT-WAN-BGP` (`Node 115/116`, `MTU 9000`, `BFD`), звʼязати `BD-WEB-101`/`BD-ERP-104` (`public`), створити `EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB` у тіньовому режимі (`AS-Path Prepend ×3`, `Local-Pref 50`).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `eBGP` + `BFD` `Up`, compute-листи бачать резервні маршрути (`LP 50`), трафік ще на старому ядрі.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Канарковий перехід `/24` (`BD-WEB-101`) та перевірка класифікації',
          scope: 'Префікс `10.101.1.0/24` через `ALPHA-BL-105`',
          steps: [
            'Зняти `AS-Path Prepend` для `10.101.1.0/24` на `Node 115` і підняти `Local-Pref 200` для тестового WAN-префікса `172.16.10.0/24`.',
            'Перевірити класифікацію `EXTEPG-CORP-WAN` `sclass` і лічильники `CON-WAN-TO-WEB` без транзитного витоку з `L3OUT-CAMPUS-OSPF`.'
          ],
          exitCriteria: 'Канарковий `/24` працює через `ALPHA-BL-105` із нулем дропів `ExtEPG` і без транзиту.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та виведення старого пірингу)',
          name: 'Активація ECMP на двох BL, тест BFD і гасіння старого ядра',
          scope: 'Повний перехід `VRF-PROD` на `Node 115` + `Node 116`',
          steps: [
            'Вирівняти `Local-Pref 200` і зняти prepend на `Node 116` для active-active ECMP, потім загасити eBGP на старому ядрі.',
            'Провести тест shut `Node 115 Eth1/47` (`BFD <500ms`) і перевірити чистоту таблиці на `WAN-RTR-01/02`.'
          ],
          exitCriteria: 'Працює ECMP на обох Border Leaf, старий WAN-піринг знято, анти-транзит підтверджено.'
        }
      ],
      verificationGates: [
        'Gate 1 (RIB на compute-листах): `Node 111–114` бачать маршрути WAN (доказ роботи Spine `MP-BGP` RR).',
        'Gate 2 (Жорсткий експорт): `WAN-RTR-01` отримує лише `10.101.1.0/24` і `10.104.1.0/24`.',
        'Gate 3 (Зони ExtEPG): `EXTEPG-CORP-WAN` працює однаково на `Node 115` і `116`.'
      ],
      rollbackPlan:
        'Тригер зупинки: compute-листи не отримують маршрути WAN, `WAN-RTR-01` бачить `private`/транзитні префікси або дропи контракту. Відкат: повернути `AS-Path Prepend (×3)` + `Local-Pref 50` (або вимкнути піри на `L3OUT-WAN-BGP`), повернувши трафік на старе ядро (<30 с).',
      commonFailureTraps: [
        'Забутий Spine `MP-BGP` Route Reflector (Border Leaf маршрути бачить, а `Node 111–114` — ні).',
        'Забутий прапорець `public` або звʼязок `fvRsBDToOut` на `BD-WEB-101`.',
        'Помилкові прапорці `Route Control` на `0.0.0.0/0` у `EXTEPG-CORP-WAN`.'
      ]
    },
    {
      title: 'Migracja 38: Istniejący eBGP rdzenia WAN → Border Leaf `L3OUT-WAN-BGP` w ACI',
      sourcePlatform: 'Stary rdzeń Catalyst/ASR z eBGP do `WAN-RTR-01/02` (`AS 65500`) i trasami statycznymi',
      targetPlatform: 'Para Border Leafów ACI `ALPHA-BL-105/106` (`Node 115/116`, `L3OUT-WAN-BGP` `AS 65100` <-> `65500`, `BFD`)',
      scopeAndRisk:
        'Przenieś zewnętrzny peering eBGP WAN ze starych routerów rdzenia bezpośrednio na `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`) bez czarnych dziur (brak Spine `MP-BGP` RR lub kontraktu `EXTEPG`), asymetrii i niezamierzonego tranzytu WAN↔kampus.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i BGP w cieniu)',
          name: 'Weryfikacja Spine RR oraz staging `L3OUT-WAN-BGP` w cieniu',
          scope: 'Audyt Spine RR + `AS-Path Prepend` / `Local-Pref 50` na `Node 115/116`',
          steps: [
            'Potwierdź, że `ALPHA-SPINE-101/102` działają jako Route Reflectory `MP-BGP` (`AS 65100`) dla `Node 111–114`.',
            'Wdróż `L3OUT-WAN-BGP` (`Node 115/116`, `MTU 9000`, `BFD`), powiąż `BD-WEB-101`/`BD-ERP-104` (`public`), skonfiguruj `EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB` w cieniu (`AS-Path Prepend ×3`, `Local-Pref 50`).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `eBGP` + `BFD` `Up`, leafy obliczeniowe widzą trasy zapasowe (`LP 50`), ruch nadal idzie przez stary rdzeń.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Kanarkowe przełączenie `/24` (`BD-WEB-101`) i audyt klasyfikacji',
          scope: 'Prefiks `10.101.1.0/24` przez `ALPHA-BL-105`',
          steps: [
            'Zdejmij `AS-Path Prepend` dla `10.101.1.0/24` na `Node 115` i podnieś `Local-Pref 200` dla testowego prefiksu WAN `172.16.10.0/24`.',
            'Zweryfikuj klasyfikację `sclass` w `EXTEPG-CORP-WAN` i trafienia `CON-WAN-TO-WEB` bez wycieku tranzytu z `L3OUT-CAMPUS-OSPF`.'
          ],
          exitCriteria: 'Kanarkowe `/24` działa przez `ALPHA-BL-105` z zerem dropów `ExtEPG` i brakiem tranzytu.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i wygaszenie starego peeringu)',
          name: 'Aktywacja ECMP na obu BL, test BFD i wyłączenie starego rdzenia',
          scope: 'Pełne przejście `VRF-PROD` na `Node 115` + `Node 116`',
          steps: [
            'Wyrównaj `Local-Pref 200` i zdejmij prepend na `Node 116` dla active-active ECMP, po czym wyłącz stare sesje eBGP na rdzeniu.',
            'Przetestuj odcięcie `Node 115 Eth1/47` (`BFD <500ms`) i potwierdź na `WAN-RTR-01/02` wyłącznie `10.101.1.0/24` oraz `10.104.1.0/24`.'
          ],
          exitCriteria: 'Aktywny ECMP na obu Border Leafach, stary peering WAN zamknięty, anty-tranzyt zweryfikowany.'
        }
      ],
      verificationGates: [
        'Gate 1 (RIB leafów obliczeniowych): `Node 111–114` otrzymują prefiksy WAN (dowód działania Spine `MP-BGP` RR).',
        'Gate 2 (Ścisły eksport): `WAN-RTR-01` dostaje wyłącznie `10.101.1.0/24` i `10.104.1.0/24`.',
        'Gate 3 (Strefy ExtEPG): `EXTEPG-CORP-WAN` klasyfikuje spójnie na `Node 115` i `116`.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: brak tras WAN na leafach obliczeniowych, wyciek tras `private`/tranzytowych na `WAN-RTR-01` lub dropy kontraktu. Wycofanie: przywróć `AS-Path Prepend (×3)` + `Local-Pref 50` (lub wyłącz peery na `L3OUT-WAN-BGP`), cofając ruch na stary rdzeń (<30 s).',
      commonFailureTraps: [
        'Pominięcie Spine `MP-BGP` Route Reflector (Border Leaf widzi trasy BGP, a `Node 111–114` pozostają puste).',
        'Brak flagi `public` lub powiązania `fvRsBDToOut` na `BD-WEB-101`.',
        'Błędne flagi `Route Control` na `0.0.0.0/0` w `EXTEPG-CORP-WAN`.'
      ]
    }
  );

  // #39: VLAN-Centric to Application-Centric + Enforced VRF
  regMig(
    {
      id: 'mig-aci-vlancentric-to-appcentric',
      title: 'Migration 39: VLAN-Centric Single-EPG & `unenforced` VRF → App-Centric Policy & `enforced` VRF',
      sourcePlatform: 'Day-1 ACI VLAN-Centric Deployment (`VRF-PROD` `unenforced`, 1 EPG per VLAN, Open Intra-VRF Traffic)',
      targetPlatform: 'Application-Centric Zero-Trust (`AP-ERP-3TIER`, `EPG-WEB/APP/DB/ERP-MFG`, `VRF-PROD` `enforced` + `PrefGrp`)',
      scopeAndRisk:
        'Harden a fast-migrated "VLAN-centric" ACI tenant (`unenforced` VRF where every VLAN EPG talks freely to every other EPG) into an application-centric `Enforced` policy model without blind-blackholing undocumented monitoring, backup, AD/DNS, or NTP flows.',
      waves: [
        {
          wave: 'Wave 0 (Flow Discovery & Contract Modeling)',
          name: 'NetFlow / `unenforced` Traffic Matrix Audit & Shadow Contract Build',
          scope: '30-Day Flow Baseline -> Explicit `vzBrCP` Definitions (Zero Drop Risk Yet)',
          steps: [
            'Export NetFlow / Tetration / firewall flow telemetry across `VRF-PROD` while still `unenforced`, cataloging every real port/protocol (`8443`, `5432`, `53`, `389/636`, `123`, `161`, backup agents).',
            'Decompose any shared monolith `EPG-LEGACY-MIX` via `uSeg` IP/MAC attributes (or `ESG` selectors where release-verified `DOC_RELEASE_DEPENDENT`) and pre-attach explicit contracts (`CON-WEB-TO-APP`, `CON-APP-TO-DB`, `CON-SHARED-DNS-AD` + `TCP established` return entries) while `VRF-PROD` remains `unenforced`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% observed production flows mapped to explicit contracts and `show zoning-rule` verified on `Node 111–116`.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Preferred-Group Staging (`PrefGrp`) & Single-App Isolation Test',
          scope: 'Exclude `AP-ERP-3TIER` (`EPG-WEB/APP/DB`) from `Preferred Group` First',
          steps: [
            'Instead of flipping the entire `VRF-PROD` straight from `unenforced` to `enforced` with zero safety net, enable `Preferred Group` (`vzAny` `prefGrMemb=include`) on legacy un-hardened EPGs, exclude ONLY `EPG-WEB`/`EPG-APP`/`EPG-DB`, and flip `VRF-PROD` to `Enforced`.',
            'Monitor `actrlRule` implicit-drop counters and `AP-ERP-3TIER` synthetic + live transactions for 48 hours; confirm `Web->DB` direct access drops while `Web->App->DB` and `DNS/AD` succeed.'
          ],
          exitCriteria: '`AP-ERP-3TIER` operates cleanly under strict `Enforced` contracts while remaining legacy EPGs stay protected from unintended outage inside `Preferred Group`.'
        },
        {
          wave: 'Wave 2 (Production Waves & Preferred-Group Retirement)',
          name: 'Incremental Exclusion of Remaining EPGs & Final Zero-Trust Lock',
          scope: 'Graduate Each Application Profile Out of `Preferred Group` -> `Excluded`',
          steps: [
            'Harden each remaining application (`EPG-ERP-MFG`, batch/reporting tiers) in weekly waves by removing `Preferred Group` membership only after its contracts pass telemetry review.',
            'Once `Preferred Group` is empty, disable `Preferred Group` on `VRF-PROD` and lock `configSnapshot` (`post-appcentric-enforced`).'
          ],
          exitCriteria: '`VRF-PROD` 100% `Enforced` with zero `Preferred Group` bypasses and clean `zoning-rule` TCAM budget.'
        }
      ],
      verificationGates: [
        'Gate 1 (Flow Completeness): Every active management/monitoring/AD/backup flow has a documented contract BEFORE `Preferred Group` exclusion.',
        'Gate 2 (Return-Traffic Rule): Every one-way filter includes explicit reverse `tcpRules=est` (or justified `apply-both-directions`) before enforcement.',
        'Gate 3 (Drop Telemetry): Zero unexpected `actrlRule` implicit drops on `EPG-WEB`/`APP`/`DB` across 48h soak.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort enforcement on any application wave if critical business flows, AD auth, or monitoring probes hit `actrlRule` implicit drops. Rollback: re-add the impacted EPG to `VRF-PROD` `Preferred Group` (`include`) OR revert `VRF-PROD` to `unenforced` (`<15 sec`, zero data-plane reload).',
      commonFailureTraps: [
        'Flipping `VRF-PROD` directly from `unenforced` to `enforced` across 30 EPGs in one shot without `Preferred Group` incremental graduation.',
        'Forgetting reverse `TCP established` filter entries when disabling `Apply Both Directions`, causing asymmetric return drops only visible after `Enforced` turns on.',
        'Leaving `Shared Services` (`CON-SHARED-DNS-AD`) at `context` scope instead of `global` scope during VRF hardening.'
      ]
    },
    {
      title: 'Міграція 39: VLAN-орієнтований single-EPG і `unenforced` VRF → App-орієнтована політика й `enforced` VRF',
      sourcePlatform: 'Початковий VLAN-орієнтований ACI (`VRF-PROD` `unenforced`, 1 EPG на VLAN, відкритий Intra-VRF трафік)',
      targetPlatform: 'App-орієнтована модель Zero-Trust (`AP-ERP-3TIER`, `EPG-WEB/APP/DB/ERP-MFG`, `VRF-PROD` `enforced` + `PrefGrp`)',
      scopeAndRisk:
        'Перевести швидко збудований VLAN-орієнтований тенант (`unenforced` VRF, де всі EPG бачать одне одного) на сувору прикладну модель `Enforced` без сліпого блокування моніторингу, бекапів, AD/DNS чи NTP.',
      waves: [
        {
          wave: 'Wave 0 (Виявлення потоків і моделювання контрактів)',
          name: 'Аудит NetFlow у `unenforced` та підготовка тіньових контрактів',
          scope: '30-денна телеметрія потоків -> явні `vzBrCP` (без ризику дропів)',
          steps: [
            'Зібрати потоки NetFlow у `VRF-PROD` (`8443`, `5432`, `53`, `389/636`, `123`, `161`, бекап-агенти).',
            'Розділити змішані EPG через `uSeg` або `ESG` (`DOC_RELEASE_DEPENDENT`) і наперед прикріпити контракти (`CON-WEB-TO-APP`, `CON-APP-TO-DB`, `CON-SHARED-DNS-AD` + зворотні `tcpRules=est`), поки `VRF-PROD` лишається в `unenforced`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% потоків покрито контрактами, `show zoning-rule` перевірено на `Node 111–116`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Поетапне ввімкнення `Enforced` через `Preferred Group`',
          scope: 'Вивести з `Preferred Group` лише `EPG-WEB/APP/DB`',
          steps: [
            'Замість різкого глобального блокування перевести старі EPG у `Preferred Group` (`include`), виключити (`exclude`) тільки `EPG-WEB`/`APP`/`DB` і перемкнути `VRF-PROD` в `Enforced`.',
            'Спостерігати за лічильниками `actrlRule` 48 годин: `Web->DB` дропається, а `Web->App->DB` та `DNS/AD` працюють чисто.'
          ],
          exitCriteria: '`AP-ERP-3TIER` працює під суворими контрактами `Enforced`, а решта систем не зачеплені завдяки `Preferred Group`.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та вимкнення Preferred Group)',
          name: 'Поступовий вивід решти EPG і фіксація Zero-Trust',
          scope: 'Переведення кожного EPG у `Excluded` -> вимкнення `Preferred Group`',
          steps: [
            'Щотижнево виводити з `Preferred Group` `EPG-ERP-MFG` та інші групи після перевірки їхніх контрактів.',
            'Коли група спорожніє, вимкнути `Preferred Group` на `VRF-PROD` і зняти `configSnapshot`.'
          ],
          exitCriteria: '`VRF-PROD` на 100% у `Enforced` без обхідних правил `Preferred Group`.'
        }
      ],
      verificationGates: [
        'Gate 1 (Повнота потоків): моніторинг, AD і бекапи мають контракти ДО виводу з `Preferred Group`.',
        'Gate 2 (Зворотний трафік): односторонні фільтри доповнені зворотним `tcpRules=est`.',
        'Gate 3 (Нуль хибних дропів): 48 годин без неочікуваних спрацювань `actrlRule`.'
      ],
      rollbackPlan:
        'Тригер зупинки: блокування бізнес-потоків, AD або моніторингу у `actrlRule`. Відкат: повернути проблемний EPG у `Preferred Group` (`include`) АБО перемкнути `VRF-PROD` назад в `unenforced` (<15 с без переривання data-plane).',
      commonFailureTraps: [
        'Різкий перехід із `unenforced` в `enforced` для 30 EPG одночасно без буфера `Preferred Group`.',
        'Забуті зворотні правила `tcpRules=est` при вимкненому `Apply Both Directions`.',
        'Залишення `scope: context` замість `global` на контрактах `TEN-SHARED`.'
      ]
    },
    {
      title: 'Migracja 39: Model VLAN-centric (single-EPG i `unenforced` VRF) → App-centric i `enforced` VRF',
      sourcePlatform: 'Wdrożenie dnia 1 VLAN-centric (`VRF-PROD` `unenforced`, 1 EPG na VLAN, otwarty ruch Intra-VRF)',
      targetPlatform: 'Polityka App-Centric Zero-Trust (`AP-ERP-3TIER`, `EPG-WEB/APP/DB/ERP-MFG`, `VRF-PROD` `enforced` + `PrefGrp`)',
      scopeAndRisk:
        'Utwardź szybko zmigrowanego tenanta VLAN-centric (`unenforced` VRF, gdzie każdy EPG rozmawia z każdym) do modelu App-Centric `Enforced` bez przypadkowego wycięcia nieudokumentowanego monitoringu, backupów, AD/DNS czy NTP.',
      waves: [
        {
          wave: 'Wave 0 (Odkrywanie przepływów i modelowanie kontraktów)',
          name: 'Audyt NetFlow w `unenforced` i budowa kontraktów w cieniu',
          scope: '30-dniowa telemetria przepływów -> jawne `vzBrCP` (zero ryzyka dropów)',
          steps: [
            'Zbierz statystyki NetFlow w `VRF-PROD` (`8443`, `5432`, `53`, `389/636`, `123`, `161`, agenty backupu).',
            'Rozbij mieszane EPG przez `uSeg` lub `ESG` (`DOC_RELEASE_DEPENDENT`) i podepnij kontrakty (`CON-WEB-TO-APP`, `CON-APP-TO-DB`, `CON-SHARED-DNS-AD` + zwrotne `tcpRules=est`), gdy `VRF-PROD` pozostaje w `unenforced`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% zaobserwowanych przepływów zamapowane na kontrakty, `show zoning-rule` zweryfikowane na `Node 111–116`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Stopniowe włączanie `Enforced` przez `Preferred Group`',
          scope: 'Wykluczenie wyłącznie `EPG-WEB/APP/DB` z `Preferred Group`',
          steps: [
            'Zamiast gwałtownego odcięcia wszystkich, umieść pozostałe EPG w `Preferred Group` (`include`), wyklucz (`exclude`) tylko `EPG-WEB`/`APP`/`DB` i przełącz `VRF-PROD` na `Enforced`.',
            'Obserwuj liczniki `actrlRule` przez 48h: ruch `Web->DB` wpada w drop, a `Web->App->DB` oraz `DNS/AD` działają bez zakłóceń.'
          ],
          exitCriteria: '`AP-ERP-3TIER` działa pod ścisłymi kontraktami `Enforced`, a reszta aplikacji pozostaje bezpieczna w `Preferred Group`.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i wyłączenie Preferred Group)',
          name: 'Kolejne wykluczenia EPG i domknięcie Zero-Trust',
          scope: 'Wyprowadzanie kolejnych aplikacji z `Preferred Group` -> `Excluded`',
          steps: [
            'Co tydzień wykluczaj kolejne aplikacje (`EPG-ERP-MFG` itd.) po potwierdzeniu kompletności kontraktów w telemetrii.',
            'Po opróżnieniu grupy wyłącz `Preferred Group` na `VRF-PROD` i zapisz `configSnapshot`.'
          ],
          exitCriteria: '`VRF-PROD` w 100% `Enforced` bez wyjątków `Preferred Group` i z czystym budżetem TCAM.'
        }
      ],
      verificationGates: [
        'Gate 1 (Kompletność przepływów): monitoring, AD i backupy mają kontrakty PRZED wykluczeniem z `Preferred Group`.',
        'Gate 2 (Reguły zwrotne): filtry jednokierunkowe mają jawne zwrotne `tcpRules=est`.',
        'Gate 3 (Telemetria dropów): 48h bez nieoczekiwanych trafień `actrlRule` drop.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: dropy krytycznego ruchu biznesowego, AD lub monitoringu w `actrlRule`. Wycofanie: przywróć EPG do `Preferred Group` (`include`) LUB cofnij `VRF-PROD` do `unenforced` (<15 s bez przeładowania Data-Plane).',
      commonFailureTraps: [
        'Przełączenie `VRF-PROD` z `unenforced` na `enforced` dla 30 EPG naraz bez bufora `Preferred Group`.',
        'Pominięcie zwrotnych wpisów `tcpRules=est` przy wyłączonym `Apply Both Directions`.',
        'Pozostawienie `scope: context` zamiast `global` na kontraktach z `TEN-SHARED`.'
      ]
    }
  );

  // #40: APIC & Leaf Hardware/Software Lifecycle Refresh
  regMig(
    {
      id: 'mig-aci-hw-sw-lifecycle-refresh',
      title: 'Migration 40: APIC & Leaf Hardware/Software Lifecycle Refresh (`maintMaintGrp` / GIR)',
      sourcePlatform: 'ACI `5.2(x)` Cluster + Aging First-Gen Leaves (`Node 113/114`) Approaching End-of-Support',
      targetPlatform: 'ACI `6.0(x)` Target Release + CloudScale `N9K-C93180YC-FX3` Leaf Replacement (`maintMaintGrp` Odd/Even)',
      scopeAndRisk:
        'Upgrade the 3-APIC cluster + Spine/Leaf firmware from `5.2(x)` to `6.0(x)` AND perform in-service hardware replacement of aging `Node 113/114` leaves onto `FX3` hardware—preventing APIC quorum loss, dual-vPC-peer simultaneous reload, `F0467`/CA certificate expiry failures, or `GIR` isolation stranding.',
      waves: [
        {
          wave: 'Wave 0 (Compatibility Matrix, Backup & Pre-Stage)',
          name: 'Cisco Upgrade Matrix Audit, CA Cert Health & `configSnapshot` Export',
          scope: 'Pre-Flight Validation, Image Staging & `Odd`/`Even` Maintenance Group Lock',
          steps: [
            'Verify direct-vs-two-hop upgrade path in Cisco ACI Upgrade/Downgrade Matrix (`5.2(x)` -> `6.0(x)`), check APIC disk space (`/data`, `/bootflash`), verify leaf-to-APIC CA certificate validity (`show running-config` / `pki` expiry), and export external encrypted `configSnapshot` + `techsupport`.',
            'Verify `maintMaintGrp` rings are strictly non-overlapping (`MG-ODD`: Spines `101`, Leaves `111, 113, 115`; `MG-EVEN`: Spines `102`, Leaves `112, 114, 116`) and pre-download firmware ISO/bins to APIC repository (`firmwareRepo`).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `acidiag avread` `3/3` healthy, zero critical faults, `Odd/Even` rings verified zero-overlap, and off-box `configSnapshot` saved.'
        },
        {
          wave: 'Wave 1 (APIC Rolling Upgrade + Odd/Even Leaf Software Upgrade)',
          name: 'APIC `1 -> 2 -> 3` Rolling Upgrade Followed by `MG-ODD` Then `MG-EVEN`',
          scope: 'Control Plane First -> Odd Fabric Switches -> Even Fabric Switches',
          steps: [
            'Upgrade `APIC-ALPHA-01`, wait for `acidiag avread` `3/3` healthy & cluster convergence (`dataLayer` synced), then `APIC-ALPHA-02`, then `APIC-ALPHA-03`—NEVER upgrade two APICs concurrently.',
            'Trigger `MG-ODD` (`Node 101, 111, 113, 115`) with `Graceful Maintenance` (`GIR` / `graceful` flag enabled so BGP/vPC drain before reload); verify LACP/BGP/traffic shift to `Even` peers cleanly and wait for `100%` health recovery before launching `MG-EVEN`.'
          ],
          exitCriteria: 'All 3 APICs and all Spines/Leaves running target `6.0(x)` release with zero sustained traffic loss across `vPC`/`L3Out`.'
        },
        {
          wave: 'Wave 2 (Leaf Hardware Swap & Decommission)',
          name: 'GIR-Driven `Node 113` -> `FX3` Swap Followed by `Node 114` Swap',
          scope: 'One vPC/Rack Peer at a Time Using Node-ID Replacement (`Remove & Re-Register` / Config Replay)',
          steps: [
            'Place `Node 113` into Graceful Insertion & Removal (`GIR` Maintenance Mode) to drain traffic onto `Node 114`, decommission `Node 113` (`Remove from Controller` ONLY after `GIR` drain verified), swap physical hardware to `N9K-C93180YC-FX3`, and register the new switch with exact `Node ID 113` so APIC pushes existing `SWP`/`IFP`/`vPC` policy.',
            'Verify `Node 113` `acidiag fnvread` `active`, `show vpc extended` `success`, and `LACP` bundled before repeating for `Node 114` in a separate window.'
          ],
          exitCriteria: 'Both `Node 113` and `Node 114` upgraded to `FX3` hardware on `6.0(x)` with zero policy drift and full `vPC` parity.'
        }
      ],
      verificationGates: [
        'Gate 1 (Quorum Integrity): Each APIC node returns `HEALTHY` and `Fully Fit` before starting the next APIC.',
        'Gate 2 (vPC/BL Isolation): `MG-ODD` and `MG-EVEN` NEVER share a `vPC` peer pair or both Border Leaves (`115/116`).',
        'Gate 3 (Post-Swap Parity): `show vpc extended` and `show bgp`/`show endpoint` match pre-upgrade baseline counts.'
      ],
      rollbackPlan:
        'Abort Trigger: Abort upgrade wave immediately if APIC fails to rejoin quorum within `25 min`, `MG-ODD` leaves fail to re-converge `LACP`/`vPC`/`L3Out`, or `6.0(x)` introduces critical fault floods. Rollback: pause remaining groups immediately; firmware downgrade requires Cisco TAC-verified downgrade path (`maintMaintGrp` downgrade target) while hardware swap rollback is re-inserting the preserved legacy `Node 113` switch before decommissioning its serial/config.',
      commonFailureTraps: [
        'Placing both `vPC` peers (`111` & `112`) or both Border Leaves (`115` & `116`) into the same `maintMaintGrp`, causing a total site outage during reload.',
        'Running `Remove from Controller` on a leaf while it is still carrying live single-homed or non-drained traffic instead of using `GIR` first.',
        'Ignoring APIC `/data` disk space or expired switch/APIC CA certificates before launching a `5.2 -> 6.0` upgrade.'
      ]
    },
    {
      title: 'Міграція 40: Оновлення апаратури й ПЗ APIC та Leaf (`maintMaintGrp` / GIR)',
      sourcePlatform: 'Кластер ACI `5.2(x)` + застарілі листи першого покоління (`Node 113/114`) перед EoS',
      targetPlatform: 'Цільовий реліз ACI `6.0(x)` + заміна листів на CloudScale `N9K-C93180YC-FX3` (`maintMaintGrp` Odd/Even)',
      scopeAndRisk:
        'Оновити прошивку кластера 3×APIC та Spine/Leaf з `5.2(x)` на `6.0(x)` і замінити апаратну платформу `Node 113/114` на `FX3` без втрати кворуму APIC, одночасного перезавантаження обох вузлів vPC, проблем із CA-сертифікатами чи зависання `GIR`.',
      waves: [
        {
          wave: 'Wave 0 (Матриця сумісності, бекап і підготовка)',
          name: 'Аудит матриці оновлення Cisco, сертифікатів CA та експорт `configSnapshot`',
          scope: 'Перевірка диска, сертифікатів, образів і кілець `Odd`/`Even`',
          steps: [
            'Перевірити шлях `5.2(x) -> 6.0(x)` у матриці сумісності Cisco, вільне місце APIC (`/data`), термін CA-сертифікатів і вивантажити шифрований `configSnapshot` + `techsupport` поза кластер.',
            'Зафіксувати неперетинні групи `maintMaintGrp` (`MG-ODD`: `101, 111, 113, 115`; `MG-EVEN`: `102, 112, 114, 116`) і завантажити образи в `firmwareRepo`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `acidiag avread` `3/3`, нуль критичних фолтів, `Odd/Even` не перетинаються, бекап збережено.'
        },
        {
          wave: 'Wave 1 (Почергове оновлення APIC + ПЗ Leaf Odd/Even)',
          name: 'APIC `1 -> 2 -> 3`, потім `MG-ODD`, далі `MG-EVEN` із Graceful Maintenance',
          scope: 'Control Plane -> непарні комутатори -> парні комутатори',
          steps: [
            'Оновлювати APIC строго по одному (`1 -> 2 -> 3`), очікуючи повного `HEALTHY` кворуму після кожного.',
            'Запустити `MG-ODD` із `Graceful Maintenance` (`GIR` злив BGP/vPC), перевірити перехід трафіку на `Even` і лише після 100% відновлення запускати `MG-EVEN`.'
          ],
          exitCriteria: 'Усі APIC і комутатори працюють на `6.0(x)` без переривань на `vPC`/`L3Out`.'
        },
        {
          wave: 'Wave 2 (Апаратна заміна Leaf на FX3)',
          name: 'Заміна `Node 113` -> `FX3` через `GIR`, потім `Node 114`',
          scope: 'Один вузол пари vPC за раз із збереженням `Node ID`',
          steps: [
            'Перевести `Node 113` у режим `GIR`, дочекатися зливу трафіку на `Node 114`, зняти `Node 113`, фізично встановити `N9K-C93180YC-FX3` і зареєструвати під тим самим `Node ID 113`.',
            'Перевірити `acidiag fnvread` (`active`), `show vpc extended` (`success`) і `LACP`, після чого повторити для `Node 114` в окреме вікно.'
          ],
          exitCriteria: 'Обидва листи `Node 113/114` оновлено до `FX3` на `6.0(x)` без дрейфу політик.'
        }
      ],
      verificationGates: [
        'Gate 1 (Цілісність кворуму): кожен APIC стає `HEALTHY` до старту наступного.',
        'Gate 2 (Ізоляція vPC/BL): `MG-ODD` і `MG-EVEN` ніколи не містять обох сусідів `vPC` чи `BL-105/106`.',
        'Gate 3 (Паритет після заміни): `show vpc extended`, `show bgp` та `show endpoint` відповідають базовому знімкові.'
      ],
      rollbackPlan:
        'Тригер зупинки: APIC не повертається в кворум за `25 хв`, листи `MG-ODD` не відновлюють `vPC`/`L3Out` або сплеск критичних фолтів. Відкат: негайно зупинити наступні групи; даунгрейд ПЗ — лише за узгодженим шляхом Cisco TAC, а відкат заміни заліза — повернення збереженого старого `Node 113` до остаточної утилізації.',
      commonFailureTraps: [
        'Додавання обох сусідів `vPC` (`111` і `112`) або обох Border Leaf (`115` і `116`) в одну `maintMaintGrp`.',
        'Видалення листа (`Remove from Controller`) без попереднього зливу трафіку через `GIR`.',
        'Ігнорування вільного місця `/data` або прострочених CA-сертифікатів перед оновленням `5.2 -> 6.0`.'
      ]
    },
    {
      title: 'Migracja 40: Odświeżenie sprzętu i oprogramowania APIC/Leaf (`maintMaintGrp` / GIR)',
      sourcePlatform: 'Klaster ACI `5.2(x)` + starzejące się leafy 1. generacji (`Node 113/114`) przed EoS',
      targetPlatform: 'Docelowe wydanie ACI `6.0(x)` + wymiana leafów na CloudScale `N9K-C93180YC-FX3` (`maintMaintGrp` Odd/Even)',
      scopeAndRisk:
        'Zaktualizuj klaster 3×APIC i przełączniki Spine/Leaf z `5.2(x)` do `6.0(x)` ORAZ wymień sprzętowo `Node 113/114` na `FX3` bez utraty kworum APIC, jednoczesnego restartu pary vPC, awarii certyfikatów CA ani zablokowania trybu `GIR`.',
      waves: [
        {
          wave: 'Wave 0 (Macierz kompatybilności, backup i staging)',
          name: 'Audyt macierzy Cisco, ważności certyfikatów CA i eksport `configSnapshot`',
          scope: 'Kontrola dysku, certyfikatów, obrazów i pierścieni `Odd`/`Even`',
          steps: [
            'Sprawdź ścieżkę `5.2(x) -> 6.0(x)` w macierzy Cisco, wolne miejsce na APIC (`/data`), datę wygaśnięcia certyfikatów CA i wyeksportuj zaszyfrowany `configSnapshot` + `techsupport` poza klaster.',
            'Upewnij się, że grupy `maintMaintGrp` są ściśle rozłączne (`MG-ODD`: `101, 111, 113, 115`; `MG-EVEN`: `102, 112, 114, 116`) i pobierz obrazy do `firmwareRepo`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `acidiag avread` `3/3`, zero krytycznych faultów, brak nakładania `Odd/Even`, backup poza klastrem.'
        },
        {
          wave: 'Wave 1 (Krocząca aktualizacja APIC + FW Leaf Odd/Even)',
          name: 'APIC `1 -> 2 -> 3`, następnie `MG-ODD`, potem `MG-EVEN` z Graceful Maintenance',
          scope: 'Control-Plane -> węzły nieparzyste -> węzły parzyste',
          steps: [
            'Aktualizuj APIC pojedynczo (`1 -> 2 -> 3`), czekając na pełne kworum `HEALTHY` po każdym węźle.',
            'Uruchom `MG-ODD` z `Graceful Maintenance` (`GIR` drenowanie BGP/vPC), zweryfikuj przejęcie ruchu przez `Even` i dopiero po 100% powrocie zdrowia uruchom `MG-EVEN`.'
          ],
          exitCriteria: 'Wszystkie APIC i przełączniki działają na `6.0(x)` bez przerw na `vPC`/`L3Out`.'
        },
        {
          wave: 'Wave 2 (Sprzętowa wymiana leafów na FX3)',
          name: 'Wymiana `Node 113` -> `FX3` przez `GIR`, następnie `Node 114`',
          scope: 'Jeden węzeł pary vPC naraz z zachowaniem `Node ID`',
          steps: [
            'Przełącz `Node 113` w tryb `GIR`, poczekaj na odpływ ruchu na `Node 114`, wycofaj `Node 113`, zamontuj `N9K-C93180YC-FX3` i zarejestruj pod tym samym `Node ID 113`.',
            'Zweryfikuj `acidiag fnvread` (`active`), `show vpc extended` (`success`) oraz `LACP` przed powtórzeniem procedury dla `Node 114` w osobnym oknie.'
          ],
          exitCriteria: 'Oba leafy `Node 113/114` wymienione na `FX3` w wersji `6.0(x)` bez dryfu polityk.'
        }
      ],
      verificationGates: [
        'Gate 1 (Integralność kworum): każdy APIC osiąga `HEALTHY` przed startem kolejnego.',
        'Gate 2 (Izolacja vPC/BL): `MG-ODD` i `MG-EVEN` nigdy nie obejmują obu partnerów `vPC` ani obu `BL-105/106`.',
        'Gate 3 (Parytet po wymianie): `show vpc extended`, `show bgp` i `show endpoint` zgodne z bazą sprzed prac.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: APIC nie wraca do kworum w `25 min`, leafy `MG-ODD` nie odbudowują `vPC`/`L3Out` lub pojawia się lawina faultów. Wycofanie: natychmiast wstrzymaj kolejne grupy; downgrade wymaga ścieżki potwierdzonej przez Cisco TAC, a cofnięcie wymiany sprzętu polega na ponownym podpięciu zachowanego starego `Node 113`.',
      commonFailureTraps: [
        'Umieszczenie obu partnerów `vPC` (`111` i `112`) lub obu Border Leafów (`115` i `116`) w jednej grupie `maintMaintGrp`.',
        'Usunięcie leafa (`Remove from Controller`) bez wcześniejszego drenowania ruchu przez `GIR`.',
        'Zignorowanie miejsca `/data` lub wygasających certyfikatów CA przed aktualizacją `5.2 -> 6.0`.'
      ]
    }
  );

  // =========================================================================
  // INTERVIEW PANELS #123–#137 (Cisco ACI — 15 Domains)
  // =========================================================================

  // #123: ACI Architecture
  regPanel(
    {
      id: 'aci-panel-123',
      title: 'Panel 123 · ACI Architecture, Clos Underlay & Headless Data-Plane Resilience',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-arch-principles-traditional-vs-aci',
        'aci5d3-arch-leaf-spine-clos',
        'aci5d3-arch-control-plane-isis-coop-bgp',
        'aci5d3-arch-apic-outage-resilience'
      ],
      brief:
        'Opening Question: Contrast traditional STP/vPC data center switching with Cisco ACI policy-based Clos forwarding—specifically explaining the roles of `IS-IS`, `COOP`, `MP-BGP`, and `iVXLAN`.\n' +
        'Practical Scenario: During a facility power event in `DC-ALPHA`, two of your three APIC controllers (`APIC-ALPHA-02/03`) go offline simultaneously while `APIC-ALPHA-01` remains isolated. Does production ERP traffic stop?\n' +
        'Follow-up: Why can `TEP` pool `10.0.0.0/16` and `Infra VLAN 3967` NEVER be changed casually once production is running?\n' +
        'Challenging Objection: "If two APICs are down and existing traffic keeps working, why don\'t we just run a 1-node APIC cluster to save rack space and licensing?"',
      answer:
        'Concise Answer: ACI separates the control/management plane (`APIC`) from leaf/spine `IS-IS`/`COOP`/`iVXLAN` forwarding. Existing traffic continues normally if 2 APICs fail (leaving the cluster read-only), whereas a 1-node APIC has zero quorum redundancy and loses all policy/VMM/recovery resilience.\n' +
        'B1–B2 Simple English: In Cisco ACI, the APIC controllers only manage policies—they do not forward user packets. If two APICs fail, existing server traffic keeps flowing across the switches, although we cannot push new changes until quorum returns. We still need three APICs so losing one server never breaks policy management or database sync.\n' +
        'Senior Detail: Underlay reachability between leaf/spine `TEP`s (`10.0.0.0/16`) runs `IS-IS` inside `overlay-1`; spine `COOP` stores all fabric endpoint-to-TEP mappings (`Oracle/Citizen` model); `MP-BGP` distributes external `L3Out` routes from Border Leaves via Spine Route Reflectors; `iVXLAN` carries `sclass` (`pcTag`) + `VNID` in the header. When 2 of 3 APICs fail, `APIC-01` drops into minority read-only (`dataLayer` locks writes to prevent split-brain), while `Leaf` and `Spine` ASICs continue forwarding existing endpoints and even learning local MAC/IPs.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `acidiag avread` (`HEALTHY` vs `READ-ONLY`), `acidiag fnvread` (`active`), `show isis adjacency vrf overlay-1`, and `show coop internal info repo ep`.\n' +
        'Common Mistakes: Believing APIC is in the data path; running a 2-node APIC cluster (no odd-number quorum); picking an `Infra VLAN` (`3967`) that overlaps customer server trunks.\n' +
        'Evaluation Criteria: 1 pt for `IS-IS`/`COOP`/`MP-BGP`/`iVXLAN` separation, 1 pt for accurate 2-of-3 APIC outage behavior, 1 pt for bootstrap immutability (`TEP`/`Infra VLAN`), 1 pt for rejecting 1-node/2-node APIC quorum.'
    },
    {
      title: 'Співбесіда 123 · Архітектура ACI, Clos Underlay і виживання data-plane без APIC',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'aci5d3-arch-principles-traditional-vs-aci',
        'aci5d3-arch-leaf-spine-clos',
        'aci5d3-arch-control-plane-isis-coop-bgp',
        'aci5d3-arch-apic-outage-resilience'
      ],
      brief:
        'Вступне питання: Порівняйте класичний STP/vPC із політико-орієнтованою фабрикою Cisco ACI Clos, чітко розмежувавши ролі `IS-IS`, `COOP`, `MP-BGP` та `iVXLAN`.\n' +
        'Практичний сценарій: Під час збою живлення в `DC-ALPHA` падають два з трьох контролерів (`APIC-ALPHA-02/03`). Чи зупиниться робочий трафік ERP?\n' +
        'Уточнення: Чому пул `TEP` `10.0.0.0/16` і `Infra VLAN 3967` не можна змінити після запуску фабрики?\n' +
        'Гостре заперечення: «Якщо при падінні двох APIC трафік іде, навіщо взагалі тримати 3 APIC замість 1 чи 2?»',
      answer:
        'Стисла відповідь: ACI відокремлює площину керування (`APIC`) від форвардингу на `Leaf`/`Spine` (`IS-IS`/`COOP`/`iVXLAN`). При втраті 2 APIC наявний трафік не переривається (кластер стає read-only), але 1 або 2 APIC не дають кворуму N-1 і ставлять під загрозу `MIT` та VMM-автоматизацію.\n' +
        'Проста англійська (B1–B2): In Cisco ACI, the APIC controllers only manage policies—they do not forward user packets. If two APICs fail, existing server traffic keeps flowing, although we cannot push new changes until quorum returns. We need three APICs so losing one server never breaks policy management.\n' +
        'Старший рівень: `IS-IS` в `overlay-1` будує звʼязність між `TEP`, `COOP` на Spine зберігає базу endpoint->TEP, `MP-BGP` (через Spine RR) розносить префікси `L3Out`, а `iVXLAN` переносить `sclass` (`pcTag`) і `VNID`. При втраті кворуму `APIC-01` блокує записи проти split-brain, тоді як ASIC комутаторів продовжують форвардинг.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `acidiag avread`, `acidiag fnvread`, `show isis adjacency vrf overlay-1`, `show coop internal info repo ep`.\n' +
        'Типові помилки: Вважати, що APIC комутує пакети; будувати кластер із 2 APIC (немає непарного кворуму); допускати перетин `Infra VLAN` із серверними пулами.\n' +
        'Критерії оцінювання: 1 бал за `IS-IS`/`COOP`/`MP-BGP`/`iVXLAN`, 1 бал за сценарій втрати 2 APIC, 1 бал за незмінність `TEP`/`Infra VLAN`, 1 бал за захист 3-вузлового кворуму.'
    },
    {
      title: 'Panel 123 · Architektura ACI, Underlay Clos i przeżycie Data-Plane bez APIC',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'aci5d3-arch-principles-traditional-vs-aci',
        'aci5d3-arch-leaf-spine-clos',
        'aci5d3-arch-control-plane-isis-coop-bgp',
        'aci5d3-arch-apic-outage-resilience'
      ],
      brief:
        'Pytanie otwierające: Porównaj tradycyjne przełączanie STP/vPC z fabryką Clos Cisco ACI — rozróżniając dokładnie role `IS-IS`, `COOP`, `MP-BGP` oraz `iVXLAN`.\n' +
        'Scenariusz praktyczny: Podczas awarii zasilania w `DC-ALPHA` padają dwa z trzech kontrolerów (`APIC-ALPHA-02/03`). Czy ruch produkcyjny ERP stanie?\n' +
        'Pytanie uzupełniające: Dlaczego puli `TEP` `10.0.0.0/16` oraz `Infra VLAN 3967` nie można zmienić bez przebudowy fabryki?\n' +
        'Trudna obiekcja: „Skoro przy awarii dwóch APIC ruch działa, po co utrzymywać 3 kontrolery zamiast 1 lub 2?”',
      answer:
        'Zwięzła odpowiedź: ACI oddziela płaszczyznę zarządzania (`APIC`) od przekazywania pakietów na `Leaf`/`Spine` (`IS-IS`/`COOP`/`iVXLAN`). Przy utracie 2 APIC istniejący ruch działa dalej (klaster przechodzi w read-only), ale 1 lub 2 APIC nie zapewniają kworum N-1 i narażają spójność `MIT` oraz VMM.\n' +
        'Prosty angielski (B1–B2): In Cisco ACI, the APIC controllers only manage policies—they do not forward user packets. If two APICs fail, existing server traffic keeps flowing, although we cannot push new changes until quorum returns. We need three APICs so losing one server never breaks policy management.\n' +
        'Szczegóły Senior: `IS-IS` w `overlay-1` spina adresy `TEP`, `COOP` na Spine przechowuje mapowania endpoint->TEP, `MP-BGP` (przez Spine RR) dystrybuuje trasy `L3Out`, a `iVXLAN` przenosi `sclass` (`pcTag`) i `VNID`. Brak kworum blokuje zapis na `APIC-01` przed split-brain, podczas gdy ASIC przełączników nadal kierują ruch.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `acidiag avread`, `acidiag fnvread`, `show isis adjacency vrf overlay-1`, `show coop internal info repo ep`.\n' +
        'Typowe błędy: Sądzenie, że APIC stoi w ścieżce danych; budowa klastra z 2 APIC; kolizja `Infra VLAN` z pulami serwerowymi.\n' +
        'Kryteria oceny: 1 pkt za `IS-IS`/`COOP`/`MP-BGP`/`iVXLAN`, 1 pkt za scenariusz utraty 2 APIC, 1 pkt za niezmienność `TEP`/`Infra VLAN`, 1 pkt za obronę kworum 3 węzłów.'
    }
  );

  // #124: APIC Management, OOB/In-Band, Certificates & Rollback
  regPanel(
    {
      id: 'aci-panel-124',
      title: 'Panel 124 · APIC Cluster Quorum, OOB vs In-Band Mgmt, Certificates & Rollback Reality',
      roleTarget: 'Senior ACI Operations & Infrastructure Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-cluster-architecture-quorum',
        'aci5d3-apic-oob-vs-inband-mgmt',
        'aci5d3-apic-certificates-apic-leaf-trust',
        'aci5d3-apic-rollback-limitations-atomic'
      ],
      brief:
        'Opening Question: Why does APIC cluster discovery/trust rely on X.509 certificates and `NTP` accuracy, and how do `OOB` vs `In-Band` management differ operationally?\n' +
        'Practical Scenario: An engineer replaces a failed leaf switch (`Node 114`) with a spare sitting in storage for 3 years (`2021` firmware/manufacturing cert), and `Node 114` stays stuck in `Inactive` / TLS handshake failure with `APIC-ALPHA-01`. What failed and how do you recover safely?\n' +
        'Follow-up: When you roll back a `configSnapshot` in ACI, is it truly an atomic all-or-nothing revert for active forwarding?\n' +
        'Challenging Objection: "Why bother configuring `In-Band` management on `Node 111–116` if every switch already has an `OOB` management cable?"',
      answer:
        'Concise Answer: APIC authenticates switches via mTLS using hardware/SUDI X.509 certificates and strict clock alignment (`NTP`). Old spares or expired certs fail TLS trust until `NTP`/cert compatibility is verified; `configSnapshot` restores `MIT` intent (not hardware firmware or live BGP session state atomically without transient drops).\n' +
        'B1–B2 Simple English: APIC uses security certificates and network time (`NTP`) to trust every switch in the fabric. If a spare switch has an expired certificate or wrong clock, it cannot join until we fix time or trust settings. Also, `OOB` management keeps access alive during fabric outages, while `In-Band` gives redundant reachability over the fabric itself.\n' +
        'Senior Detail: Expired `Cisco Manufacturing CA` / APIC SSL certificates (or `NTP` drift >years on fresh switches) break `ssl` policy-element registration (`acidiag fnvread` shows `inactive` / `cert` fault). Recovery checks `date` / `NTP` reachability, APIC `pki` CA chain / `Strict` vs permissive compatibility (`DOC_RELEASE_DEPENDENT` Cisco cert-expiry field notice workarounds), NEVER bypassing security arbitrarily. Meanwhile, `OOB` (`mgmt:oob`) reaches APIC CIMC/switch mgmt when `overlay-1` is broken, whereas `In-Band` (`BD-inb` inside `mgmt` tenant) gives `100G` redundant access if an OOB management switch fails. Finally, `configSnapshot` rollback compares XML/JSON `MIT` diffs—deleting/re-creating an `L3Out` or `VRF` drops active sessions during reprogram, and cannot revert firmware or fabric bootstrap (`TEP`/`Infra VLAN`).\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `acidiag fnvread`, `openssl x509` / APIC `pki` cert validity, `show ntp peer-status`, and `configRollback` dry-run diff.\n' +
        'Common Mistakes: Ignoring `NTP` before switch registration; relying solely on single-homed `OOB` management; assuming `configSnapshot` rolls back firmware or zero-loss active TCP flows.\n' +
        'Evaluation Criteria: 1 pt for `mTLS`/`NTP`/expired-cert diagnosis, 1 pt for `OOB` vs `In-Band` failure-domain complementarity, 1 pt for `configSnapshot` `MIT` vs data-plane/firmware rollback limits, 1 pt for safe recovery without insecure bypasses.'
    },
    {
      title: 'Співбесіда 124 · Кворум APIC, OOB проти In-Band, сертифікати та реалії відкату',
      roleTarget: 'Старший інженер експлуатації ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-cluster-architecture-quorum',
        'aci5d3-apic-oob-vs-inband-mgmt',
        'aci5d3-apic-certificates-apic-leaf-trust',
        'aci5d3-apic-rollback-limitations-atomic'
      ],
      brief:
        'Вступне питання: Чому реєстрація комутаторів на APIC залежить від X.509-сертифікатів і точного `NTP`, і чим операційно відрізняються `OOB` та `In-Band` управління?\n' +
        'Практичний сценарій: Інженер ставить запасний лист (`Node 114`), що лежав на складі 3 роки, і він зависає в `Inactive` через збій TLS-рукостискання з `APIC-ALPHA-01`. У чому причина й безпечне відновлення?\n' +
        'Уточнення: Чи є відкат `configSnapshot` в ACI справді атомарним і безвтратним для активних сесій?\n' +
        'Гостре заперечення: «Навіщо налаштовувати `In-Band` управління, якщо до кожного комутатора вже підведено `OOB`?»',
      answer:
        'Стисла відповідь: APIC автентифікує комутатори через mTLS (SUDI/X.509) і звіряє час `NTP`. Прострочений сертифікат або розсинхрон годинника зриває реєстрацію; `configSnapshot` повертає лише `MIT`-конфігурацію (із перепрограмуванням L3Out/VRF, але без відкату прошивки чи bootstrap).\n' +
        'Проста англійська (B1–B2): APIC uses security certificates and network time (`NTP`) to trust every switch in the fabric. If a spare switch has an expired certificate or wrong clock, it cannot join until we fix time or trust settings. `OOB` keeps access alive during fabric outages, while `In-Band` adds redundant paths over the fabric.\n' +
        'Старший рівень: Прострочений сертифікат або збитий `NTP` зривають mTLS (`acidiag fnvread` показує `inactive`). Перевіряють `NTP`, ланцюг `pki` та релізні вимоги (`DOC_RELEASE_DEPENDENT`). `OOB` рятує при падінні `overlay-1`, а `In-Band` рятує при падінні OOB-комутатора. `configSnapshot` накочує різницю `MIT`, тож видалення/створення `L3Out` рве активні сесії.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `acidiag fnvread`, перевірка `pki` сертифікатів, `show ntp peer-status`, diff перед `configRollback`.\n' +
        'Типові помилки: Ігнорування `NTP`; єдина точка відмови на одному OOB-комутаторі; очікування, що `configSnapshot` відкотить прошивку.\n' +
        'Критерії оцінювання: 1 бал за діагностику `mTLS`/`NTP`, 1 бал за `OOB`+`In-Band`, 1 бал за межі `configSnapshot`, 1 бал за безпечне відновлення.'
    },
    {
      title: 'Panel 124 · Kworum APIC, OOB vs In-Band, certyfikaty i realia rollbacku',
      roleTarget: 'Starszy Inżynier Operacyjny ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-cluster-architecture-quorum',
        'aci5d3-apic-oob-vs-inband-mgmt',
        'aci5d3-apic-certificates-apic-leaf-trust',
        'aci5d3-apic-rollback-limitations-atomic'
      ],
      brief:
        'Pytanie otwierające: Dlaczego zaufanie APIC-Leaf opiera się na certyfikatach X.509 i zegarze `NTP`, oraz czym różni się zarządzanie `OOB` od `In-Band`?\n' +
        'Scenariusz praktyczny: Inżynier montuje zapasowego leafa (`Node 114`) leżącego 3 lata w magazynie, a przełącznik utyka w stanie `Inactive` przez błąd TLS z `APIC-ALPHA-01`. Co zawiodło i jak to bezpiecznie naprawić?\n' +
        'Pytanie uzupełniające: Czy cofnięcie `configSnapshot` w ACI jest naprawdę atomowe i bezstratne dla działających sesji?\n' +
        'Trudna obiekcja: „Po co konfigurować zarządzanie `In-Band`, skoro każdy przełącznik ma podpięty kabel `OOB`?”',
      answer:
        'Zwięzła odpowiedź: APIC uwierzytelnia przełączniki przez mTLS (SUDI/X.509) i precyzyjny `NTP`. Wygasły certyfikat lub zły czas blokuje rejestrację; `configSnapshot` cofa jedynie intencję `MIT` (przeprogramowanie L3Out/VRF zrywa sesje, a firmware i bootstrap nie cofają się).\n' +
        'Prosty angielski (B1–B2): APIC uses security certificates and network time (`NTP`) to trust every switch in the fabric. If a spare switch has an expired certificate or wrong clock, it cannot join until we fix time or trust settings. `OOB` keeps access alive during fabric outages, while `In-Band` adds redundant paths over the fabric.\n' +
        'Szczegóły Senior: Zły czas `NTP` lub wygasły certyfikat przerywają mTLS (`acidiag fnvread`: `inactive`). Weryfikuje się `NTP`, łańcuch `pki` i noty wydania (`DOC_RELEASE_DEPENDENT`). `OOB` ratuje dostęp przy awarii `overlay-1`, a `In-Band` chroni przed awarią przełącznika OOB. `configSnapshot` wykonuje diff `MIT` i może chwilowo przerwać ruch przy rekonfiguracji `L3Out`.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `acidiag fnvread`, status `pki`, `show ntp peer-status`, podgląd różnic `configRollback`.\n' +
        'Typowe błędy: Brak `NTP` przed rejestracją; pojedynczy przełącznik OOB jako SPOF; wiara, że `configSnapshot` cofnie firmware.\n' +
        'Kryteria oceny: 1 pkt za diagnozę `mTLS`/`NTP`, 1 pkt za komplementarność `OOB`+`In-Band`, 1 pkt za granice `configSnapshot`, 1 pkt za bezpieczne odzyskanie.'
    }
  );

  // #125: MIT Object Model & REST API
  regPanel(
    {
      id: 'aci-panel-125',
      title: 'Panel 125 · ACI MIT Object Model (`DN`/`RN`), Visore & REST API Automation',
      roleTarget: 'ACI Automation & NetDevOps Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-mit-mo-dn-rn-tree',
        'aci5d3-apic-core-mo-classes-hierarchy',
        'aci5d3-apic-gui-to-api-visore',
        'aci5d3-apic-rest-api-fundamentals'
      ],
      brief:
        'Opening Question: Explain how the ACI Management Information Tree (`MIT`) organizes Managed Objects (`MO`), Distinguished Names (`DN`), Relative Names (`RN`), and relationship objects (`fvRs*`).\n' +
        'Practical Scenario: An automation script posts a `POST /api/node/mo/uni/tn-TEN-PRODUCTION/BD-WEB-101.json` payload with `"status": "deleted"` (or omits `"status": "modified"` when intending a small tweak) OR forgets a `fvRsCtx` child object. What breaks in the MIT?\n' +
        'Follow-up: How do you discover the exact APIC REST JSON payload for an unfamiliar GUI checkbox in 60 seconds without guessing?\n' +
        'Challenging Objection: "Why learn `MIT` `DN`s and `moquery` when Terraform/Ansible ACI modules abstract all the XML/JSON for us?"',
      answer:
        'Concise Answer: Every ACI construct is a typed `MO` addressed by a unique `DN` (`uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`). Relationship MOs (`fvRsCtx`, `fvRsBDToOut`) link logical objects; `API Inspector` + `Visore` expose exact payloads, while knowing `MIT` prevents destructive `status: deleted` or dangling-relation outages when Terraform/Ansible fails.\n' +
        'B1–B2 Simple English: Everything in Cisco ACI is stored as an object in a tree called the MIT, with a unique path called a DN. We can use built-in tools like API Inspector and Visore to see the exact API calls the GUI makes. Understanding this tree helps us write safe automation and quickly fix broken scripts.\n' +
        'Senior Detail: `DN` builds hierarchically from `RN`s (`uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`). `fvBD` requires child `fvRsCtx` (`tnFvCtxName`)—without it (or with a misspelled `tnFvCtxName`), `fvBD` raises a dependency fault and `EPG`s inside it fail to resolve a VRF `sclass`. In REST (`POST /api/mo/...`), posting `status="deleted"` removes the entire subtree, whereas posting a parent object without `"status": "modified"` or overwriting child collections carelessly can wipe unintended children depending on payload scope. `API Inspector` captures live GUI `POST` JSON; `Visore` (`https://<apic>/visore.html`) inspects live `MO` properties and `faultInst` children; `moquery -c fvAEPg` queries the same tree on CLI.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): `GET /api/class/fvBD.json?rsp-subtree=children`, `moquery -c fvRsCtx -f \'fv.RsCtx.tDn==""\'`, and `API Inspector` capture.\n' +
        'Common Mistakes: Misspelling `tnFvCtxName` in `fvRsCtx` (creates unresolved relation instead of failing loud); omitting pagination/filters on huge `/api/class` queries; blindly running Terraform without inspecting `MIT` state drift.\n' +
        'Evaluation Criteria: 1 pt for `MO`/`DN`/`RN`/`fvRs*` tree mastery, 1 pt for REST `status` / missing `fvRsCtx` impact, 1 pt for `API Inspector` + `Visore` workflow, 1 pt for defending `MIT` literacy under IaC.'
    },
    {
      title: 'Співбесіда 125 · Обʼєктна модель MIT (`DN`/`RN`), Visore та автоматизація REST API',
      roleTarget: 'Інженер автоматизації ACI / NetDevOps',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-mit-mo-dn-rn-tree',
        'aci5d3-apic-core-mo-classes-hierarchy',
        'aci5d3-apic-gui-to-api-visore',
        'aci5d3-apic-rest-api-fundamentals'
      ],
      brief:
        'Вступне питання: Поясніть, як дерево `MIT` у Cisco ACI організовує обʼєкти `MO`, `DN`, `RN` та звʼязки `fvRs*`.\n' +
        'Практичний сценарій: Скрипт надсилає `POST` на `BD-WEB-101.json` зі `"status": "deleted"` (або забуває дочірній `fvRsCtx` із точним `tnFvCtxName`). Що станеться в MIT?\n' +
        'Уточнення: Як за 60 секунд дізнатися точний JSON-пейлоад для незнайомого прапорця в GUI без вгадування?\n' +
        'Гостре заперечення: «Навіщо знати `MIT`, `DN` і `moquery`, якщо Terraform і Ansible ховають JSON за модулями?»',
      answer:
        'Стисла відповідь: Усі обʼєкти ACI — це типізовані `MO` з унікальним `DN`. Звʼязки `fvRsCtx`/`fvRsBDToOut` зʼєднують дерево; `API Inspector` і `Visore` дають точні пейлоади, а знання `MIT` рятує від руйнівного `status: deleted` і висячих звʼязків при збоях Terraform/Ansible.\n' +
        'Проста англійська (B1–B2): Everything in Cisco ACI is stored as an object in a tree called the MIT, with a unique path called a DN. Tools like API Inspector and Visore show the exact API calls the GUI makes, helping us write safe automation and debug broken scripts.\n' +
        'Старший рівень: `DN` складається з `RN` (`uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`). Помилка в `tnFvCtxName` у `fvRsCtx` створює нерозвʼязаний звʼязок і ламає VRF `sclass`. `status="deleted"` видаляє ціле піддерево. `API Inspector` перехоплює JSON із GUI, `Visore` показує живі `MO` й фолти, а `moquery` шукає по CLI.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `GET /api/class/fvBD.json?rsp-subtree=children`, `moquery -c fvRsCtx`, захоплення `API Inspector`.\n' +
        'Типові помилки: Описка в `tnFvCtxName`; запити `/api/class` без фільтрів на великій фабриці; сліпе застосування Terraform без розуміння `MIT`.\n' +
        'Критерії оцінювання: 1 бал за `MO`/`DN`/`RN`/`fvRs*`, 1 бал за наслідки REST `status`/відсутнього `fvRsCtx`, 1 бал за `API Inspector`+`Visore`, 1 бал за роль `MIT` у IaC.'
    },
    {
      title: 'Panel 125 · Model obiektowy MIT (`DN`/`RN`), Visore i automatyzacja REST API',
      roleTarget: 'Inżynier Automatyzacji ACI / NetDevOps',
      totalDurationMin: 12,
      topics: [
        'aci5d3-apic-mit-mo-dn-rn-tree',
        'aci5d3-apic-core-mo-classes-hierarchy',
        'aci5d3-apic-gui-to-api-visore',
        'aci5d3-apic-rest-api-fundamentals'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij, jak drzewo `MIT` w Cisco ACI organizuje obiekty `MO`, `DN`, `RN` oraz relacje `fvRs*`.\n' +
        'Scenariusz praktyczny: Skrypt wysyła `POST` na `BD-WEB-101.json` ze `"status": "deleted"` (lub pomija obiekt potomny `fvRsCtx` z poprawnym `tnFvCtxName`). Co psuje się w MIT?\n' +
        'Pytanie uzupełniające: Jak w 60 sekund poznać dokładny JSON API dla nieznanego pola wyboru w GUI bez zgadywania?\n' +
        'Trudna obiekcja: „Po co uczyć się `MIT`, `DN` i `moquery`, skoro moduły Terraform/Ansible ukrywają przed nami XML/JSON?”',
      answer:
        'Zwięzła odpowiedź: Każdy byt ACI to obiekt `MO` o unikalnym `DN`. Obiekty relacji `fvRsCtx`/`fvRsBDToOut` łączą drzewo; `API Inspector` i `Visore` ujawniają dokładne payloady, a znajomość `MIT` chroni przed destrukcyjnym `status: deleted` i wiszącymi relacjami przy błędach Terraform/Ansible.\n' +
        'Prosty angielski (B1–B2): Everything in Cisco ACI is stored as an object in a tree called the MIT, with a unique path called a DN. Tools like API Inspector and Visore show the exact API calls the GUI makes, helping us write safe automation and debug broken scripts.\n' +
        'Szczegóły Senior: `DN` buduje się z `RN` (`uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB`). Literówka w `tnFvCtxName` tworzy nierozwiązaną relację i blokuje `sclass` VRF. `status="deleted"` kasuje całe poddrzewo. `API Inspector` rejestruje JSON z GUI, `Visore` przegląda żywe `MO` i fault-y, a `moquery` przeszukuje drzewo z CLI.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `GET /api/class/fvBD.json?rsp-subtree=children`, `moquery -c fvRsCtx`, zrzut `API Inspector`.\n' +
        'Typowe błędy: Literówka w `tnFvCtxName`; pobieranie całych klas bez filtrów; bezkrytyczne uruchamianie Terraform bez znajomości `MIT`.\n' +
        'Kryteria oceny: 1 pkt za `MO`/`DN`/`RN`/`fvRs*`, 1 pkt za skutki REST `status`/braku `fvRsCtx`, 1 pkt za `API Inspector`+`Visore`, 1 pkt za obronę wiedzy `MIT` w IaC.'
    }
  );

  // #126: Access Policies & Fabric Attachment
  regPanel(
    {
      id: 'aci-panel-126',
      title: 'Panel 126 · Access Policy Chain, AEP/Domain/VLAN Pools, vPC & Infra VLAN Trap',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-acc-dependency-chain-overview',
        'aci5d3-acc-aep-domains-vlan-pools',
        'aci5d3-acc-lacp-vpc-domain-protection',
        'aci5d3-acc-aep-infrastructure-vlan-trap'
      ],
      brief:
        'Opening Question: Trace the complete ACI Fabric Access Policy dependency chain from `Switch Profile` to `VLAN Pool` and explain why every link in that chain must connect for traffic to enter an EPG.\n' +
        'Practical Scenario: You cable a new server into `Node 111/112` `Eth1/10`, link stays `UP`, `LACP` bundles `(SA)`, you statically bind `vlan-103` on `EPG-DB`, yet zero traffic passes and APIC raises `Fault F0467` (`invalid-path` / `missing-encap`). Where is the broken link?\n' +
        'Follow-up: What happens if an engineer checks "Enable Infrastructure VLAN" inside a server-facing `AEP` (`AEP-PROD-SERVERS`)?\n' +
        'Challenging Objection: "Why not just attach one giant VLAN Pool `1-4094` to one global `AEP` and one `Physical Domain` for every port on every leaf?"',
      answer:
        'Concise Answer: Traffic enters an EPG only when `SWP -> IFP -> IPG -> AEP -> Domain -> VLAN Pool` overlaps the exact `EPG -> Domain` and `fvRsPathAtt` encap. `F0467` means the `EPG` lacks the matching `Domain` or the `IPG`\'s `AEP` -> `Domain` -> `VLAN Pool` lacks `vlan-103`; enabling `Infra VLAN` on server `AEP` leaks `Infra VLAN 3967` out server ports!\n' +
        'B1–B2 Simple English: In ACI, physical ports and logical EPGs meet through a chain of policies: Switch Profile, Interface Profile, Policy Group, AEP, Domain, and VLAN Pool. If any step is missing or a VLAN is not in the pool, the port shows Fault F0467 and drops traffic. We separate VLAN pools and AEPs by role so tenants and server ports cannot overlap or expose the fabric internal VLAN.\n' +
        'Senior Detail: `SWP-LEAF-111-112` selects `Node 111/112` -> `IFP-LEAF-111-112` selects `Eth1/10` -> `IPG-VPC-SRV-LACP` binds `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC` (`101-120`). Meanwhile, `EPG-DB` must ALSO associate `PHYS-DOM-PROD` (`fvRsDomAtt`) plus static path `fvRsPathAtt` (`vlan-103`). Missing `fvRsDomAtt`, missing `103` in `VP-PHYS-STATIC`, or missing `PHYS-DOM-PROD` in `AEP-PROD-SERVERS` immediately raises `F0467` and leaves the VLAN undeployed on `Node 111/112`. Checking `Enable Infrastructure VLAN` on `AEP-PROD-SERVERS` extends internal `Infra VLAN 3967` onto server ports—only intended for `AVE`/VMM `OpFlex` uplinks—creating a security/DHCP-TEP exposure risk. Using one `1-4094` pool destroys multi-tenant RBAC, causes `overlapping-vlan` deployment conflicts across tenants, and exhausts leaf hardware VLAN/CAM limits.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'`, `show vlan extended` on `Node 111`, and `show vpc extended`.\n' +
        'Common Mistakes: Creating the `IPG` and `EPG` static path while forgetting `fvRsDomAtt` (`Domain` on the EPG); enabling `Infra VLAN` on physical server AEPs; overlapping `Static` and `Dynamic` VLAN pools.\n' +
        'Evaluation Criteria: 1 pt for exact 6-link access chain + EPG `Domain` link, 1 pt for `F0467` troubleshooting, 1 pt for `Infra VLAN` AEP trap, 1 pt for rejecting `1-4094` global pool.'
    },
    {
      title: 'Співбесіда 126 · Ланцюг політик доступу, AEP/Domain/VLAN Pool, vPC і пастка Infra VLAN',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'aci5d3-acc-dependency-chain-overview',
        'aci5d3-acc-aep-domains-vlan-pools',
        'aci5d3-acc-lacp-vpc-domain-protection',
        'aci5d3-acc-aep-infrastructure-vlan-trap'
      ],
      brief:
        'Вступне питання: Простежте повний ланцюг Fabric Access Policy від `Switch Profile` до `VLAN Pool` і поясніть, як він перетинається з EPG.\n' +
        'Практичний сценарій: Порти `Eth1/10` на `Node 111/112` піднялися, `LACP` зібраний `(SA)`, `vlan-103` привʼязаний до `EPG-DB`, але трафік не йде й APIC видає `Fault F0467`. Де розірвано ланцюг?\n' +
        'Уточнення: Що станеться, якщо на серверному `AEP-PROD-SERVERS` поставити галочку «Enable Infrastructure VLAN»?\n' +
        'Гостре заперечення: «Чому б не створити один великий `VLAN Pool 1-4094`, один `AEP` і один `Physical Domain` на всю фабрику?»',
      answer:
        'Стисла відповідь: Трафік потрапляє в EPG лише при збігу `SWP -> IFP -> IPG -> AEP -> Domain -> VLAN Pool` із `EPG -> Domain` і `fvRsPathAtt`. `F0467` означає розрив на `fvRsDomAtt`, `AEP->Domain` або відсутність `103` у пулі; галочка `Infra VLAN` на серверному `AEP` випускає `VLAN 3967` на серверні порти!\n' +
        'Проста англійська (B1–B2): In ACI, physical ports and logical EPGs meet through a chain of policies: Switch Profile, Interface Profile, Policy Group, AEP, Domain, and VLAN Pool. If any link is missing, Fault F0467 appears and traffic drops. Separate pools keep tenants isolated and protect internal fabric VLANs.\n' +
        'Старший рівень: `EPG-DB` повинен мати `PHYS-DOM-PROD` (`fvRsDomAtt`), а `VP-PHYS-STATIC` — містити `103`. Без цього `show vlan extended` на `Node 111` буде порожнім. Вмикання `Infra VLAN` в `AEP` потрібне лише для `OpFlex`/`AVE`, а на звичайних серверах розкриває внутрішній `TEP`/`3967`. Глобальний пул `1-4094` руйнує RBAC і призводить до колізій інкапсуляції.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'`, `show vlan extended` на `Node 111`, `show vpc extended`.\n' +
        'Типові помилки: Забутий `Domain` на `EPG`; `Infra VLAN` на фізичному серверному `AEP`; перетин `Static` і `Dynamic` пулів.\n' +
        'Критерії оцінювання: 1 бал за повний ланцюг, 1 бал за точний розбір `F0467`, 1 бал за пастку `Infra VLAN`, 1 бал за відмову від пулу `1-4094`.'
    },
    {
      title: 'Panel 126 · Łańcuch Access Policies, AEP/Domain/VLAN Pool, vPC i pułapka Infra VLAN',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'aci5d3-acc-dependency-chain-overview',
        'aci5d3-acc-aep-domains-vlan-pools',
        'aci5d3-acc-lacp-vpc-domain-protection',
        'aci5d3-acc-aep-infrastructure-vlan-trap'
      ],
      brief:
        'Pytanie otwierające: Prześledź cały łańcuch Access Policy od `Switch Profile` do `VLAN Pool` i wyjaśnij, jak spotyka się z EPG.\n' +
        'Scenariusz praktyczny: Porty `Eth1/10` na `Node 111/112` są `UP`, `LACP` spięty `(SA)`, `vlan-103` przypięty do `EPG-DB`, ale ruch nie przechodzi i APIC zgłasza `Fault F0467`. Gdzie pękł łańcuch?\n' +
        'Pytanie uzupełniające: Co się stanie, jeśli w serwerowym `AEP-PROD-SERVERS` zaznaczymy „Enable Infrastructure VLAN”?\n' +
        'Trudna obiekcja: „Dlaczego nie zrobić jednej wielkiej puli `VLAN 1-4094`, jednego `AEP` i jednej `Physical Domain` dla wszystkich portów w fabryce?”',
      answer:
        'Zwięzła odpowiedź: Ruch wchodzi do EPG dopiero po spięciu `SWP -> IFP -> IPG -> AEP -> Domain -> VLAN Pool` z `EPG -> Domain` i `fvRsPathAtt`. `F0467` oznacza brak `fvRsDomAtt`, brak domeny w `AEP` lub brak `103` w puli; zaznaczenie `Infra VLAN` na serwerowym `AEP` wypuszcza `VLAN 3967` na porty serwerów!\n' +
        'Prosty angielski (B1–B2): In ACI, physical ports and logical EPGs meet through a chain of policies: Switch Profile, Interface Profile, Policy Group, AEP, Domain, and VLAN Pool. If any link is missing, Fault F0467 appears and traffic drops. Separate pools keep tenants isolated and protect internal fabric VLANs.\n' +
        'Szczegóły Senior: `EPG-DB` musi mieć przypiętą `PHYS-DOM-PROD` (`fvRsDomAtt`), a `VP-PHYS-STATIC` musi zawierać `103` — inaczej `show vlan extended` na `Node 111` nie zaprogramuje VLAN-u. Flaga `Infra VLAN` służy wyłącznie dla `AVE`/`OpFlex`, a na portach fizycznych naraża wewnętrzny `TEP`/`3967`. Pula `1-4094` niszczy RBAC i powoduje konflikty enkapsulacji.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'`, `show vlan extended` na `Node 111`, `show vpc extended`.\n' +
        'Typowe błędy: Brak `Domain` na `EPG`; `Infra VLAN` na fizycznym `AEP`; nakładanie pul `Static` i `Dynamic`.\n' +
        'Kryteria oceny: 1 pkt za pełny łańcuch, 1 pkt za diagnozę `F0467`, 1 pkt za pułapkę `Infra VLAN`, 1 pkt za odrzucenie puli `1-4094`.'
    }
  );

  // #127: Tenants, VRFs & Shared Services Isolation
  regPanel(
    {
      id: 'aci-panel-127',
      title: 'Panel 127 · Tenants, VRFs, Shared Services (`TEN-SHARED` vs `common`) & OT Isolation',
      roleTarget: 'ACI Multi-Tenant & Security Architect',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-tenant-architecture-common-mgmt-infra',
        'aci5d3-ten-vrf-context-isolation-enforced',
        'aci5d3-ten-worked-shared-services-dns-ad',
        'aci5d3-ten-worked-dev-prod-ot-isolation'
      ],
      brief:
        'Opening Question: Explain the strict roles of built-in tenants (`common`, `mgmt`, `infra`) versus user tenants (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) and why `VRF` (`fvCtx`) is the true L3 routing/security boundary.\n' +
        'Practical Scenario: You export `CON-SHARED-DNS-AD` (`global` scope) from `TEN-SHARED` (`BD-SHARED-DNS-AD` `10.90.0.1/24` marked `shared + public`) to `TEN-DEVELOPMENT` (`EPG-DEV-APP`), yet `10.201.1.10` still cannot route to `10.90.0.53` and `show ip route vrf VRF-DEV` has no `10.90.0.0/24`. Why?\n' +
        'Follow-up: How do you guarantee `VRF-DEV` and `VRF-PROD` never transitively reach each other through `VRF-SHARED`?\n' +
        'Challenging Objection: "Why create `TEN-SHARED` at all instead of putting shared DNS/AD, `L3Out`, and all contracts into `common/default` so every tenant sees them automatically?"',
      answer:
        'Concise Answer: Inter-VRF route leaking requires BOTH the provider subnet (`BD-SHARED-DNS-AD` or Provider EPG subnet) AND the consumer subnet (`BD-DEV-201` `10.201.1.1/24`) to carry the `shared` scope flag, plus `global` contract export (`vzCPIf`/`vzRsConsIf`). Placing everything in `common/default` silently exposes objects to every tenant and risks unintended cross-tenant reachability.\n' +
        'B1–B2 Simple English: In ACI, VRFs keep routing tables separate. When two VRFs need shared DNS or Active Directory, we mark both subnets as `shared` and use a `global` contract. Putting everything inside `common` is dangerous because all tenants automatically inherit objects from `common`, making it easy to leak traffic by mistake.\n' +
        'Senior Detail: ACI programs inter-VRF leaked routes only between the specific consumer VRF and provider VRF linked by a `global` contract—when `shared` is missing on the consumer BD (`10.201.1.1/24`), `VRF-SHARED` lacks the return route to `VRF-DEV` and `VRF-DEV` fails to import `10.90.0.0/24`. Because leaking is strictly point-to-point between provider (`VRF-SHARED`) and each consumer (`VRF-PROD`, `VRF-DEV`), `VRF-DEV` never learns `VRF-PROD` prefixes (unless an `L3Out` transit/export leak is misconfigured). Using `TEN-SHARED` with `Security Domain` RBAC isolates shared-infra administration cleanly from `common/default`.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show ip route vrf TEN-DEVELOPMENT:VRF-DEV`, `show ip route vrf TEN-SHARED:VRF-SHARED`, and `moquery -c fvSubnet` checking `scope` (`shared,public` vs `private`).\n' +
        'Common Mistakes: Putting `shared` on provider BD only and forgetting consumer BD; using `context` contract scope across VRFs; dumping production L3Outs into `common/default`.\n' +
        'Evaluation Criteria: 1 pt for `common`/`mgmt`/`infra` vs user tenants, 1 pt for missing consumer `shared` flag diagnosis, 1 pt for non-transitive spoke-to-hub proof, 1 pt for rejecting `common/default` sprawl.'
    },
    {
      title: 'Співбесіда 127 · Тенанти, VRF, спільні сервіси (`TEN-SHARED` проти `common`) та ізоляція OT',
      roleTarget: 'Архітектор безпеки й Multi-Tenant ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-tenant-architecture-common-mgmt-infra',
        'aci5d3-ten-vrf-context-isolation-enforced',
        'aci5d3-ten-worked-shared-services-dns-ad',
        'aci5d3-ten-worked-dev-prod-ot-isolation'
      ],
      brief:
        'Вступне питання: Поясніть ролі системних тенантів (`common`, `mgmt`, `infra`) проти користувацьких (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) і чому `VRF` (`fvCtx`) є справжньою L3-межею.\n' +
        'Практичний сценарій: Ви експортували `CON-SHARED-DNS-AD` (`global`) з `TEN-SHARED` (`BD-SHARED-DNS-AD` із `shared + public`) у `TEN-DEVELOPMENT`, але в `show ip route vrf VRF-DEV` немає `10.90.0.0/24`. Чому?\n' +
        'Уточнення: Як гарантувати, що `VRF-DEV` та `VRF-PROD` ніколи не побачать одне одного транзитом через `VRF-SHARED`?\n' +
        'Гостре заперечення: «Навіщо окремий `TEN-SHARED`, якщо можна покласти DNS/AD і контракти у `common/default`?»',
      answer:
        'Стисла відповідь: Між-VRF витік маршрутів вимагає прапорця `shared` на ОБОХ підмережах — і провайдера (`BD-SHARED-DNS-AD`), і споживача (`BD-DEV-201`), плюс `global` контракт (`vzCPIf`/`vzRsConsIf`). Розміщення в `common/default` відкриває доступ усім тенантам і розмиває межі RBAC.\n' +
        'Проста англійська (B1–B2): In ACI, VRFs keep routing tables separate. For shared DNS or AD, we mark both subnets as `shared` and use a `global` contract. Putting everything in `common` is risky because all tenants automatically inherit objects from `common`.\n' +
        'Старший рівень: Без `shared` на `10.201.1.1/24` маршрути не імпортуються й не мають зворотного шляху з `VRF-SHARED`. Витік у ACI не є транзитним між двома споживачами одного провайдера, тож `VRF-DEV` і `VRF-PROD` лишаються ізольованими.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show ip route vrf TEN-DEVELOPMENT:VRF-DEV`, `show ip route vrf TEN-SHARED:VRF-SHARED`, `moquery -c fvSubnet` (`scope`).\n' +
        'Типові помилки: Прапорець `shared` лише на боці провайдера; `context` scope замість `global`; звалище конфігурацій у `common/default`.\n' +
        'Критерії оцінювання: 1 бал за системні vs користувацькі тенанти, 1 бал за діагностику прапорця `shared`, 1 бал за анти-транзит, 1 бал за аргументи проти `common/default`.'
    },
    {
      title: 'Panel 127 · Tenanci, VRF, usługi wspólne (`TEN-SHARED` vs `common`) i izolacja OT',
      roleTarget: 'Architekt Multi-Tenant i Bezpieczeństwa ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-tenant-architecture-common-mgmt-infra',
        'aci5d3-ten-vrf-context-isolation-enforced',
        'aci5d3-ten-worked-shared-services-dns-ad',
        'aci5d3-ten-worked-dev-prod-ot-isolation'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij role tenantów wbudowanych (`common`, `mgmt`, `infra`) wobec tenantów użytkowników (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) i rolę `VRF` (`fvCtx`) jako granicy L3.\n' +
        'Scenariusz praktyczny: Eksportujesz `CON-SHARED-DNS-AD` (`global`) z `TEN-SHARED` (`BD-SHARED-DNS-AD` z `shared + public`) do `TEN-DEVELOPMENT`, ale `show ip route vrf VRF-DEV` nadal nie ma `10.90.0.0/24`. Dlaczego?\n' +
        'Pytanie uzupełniające: Jak zagwarantować, że `VRF-DEV` i `VRF-PROD` nigdy nie zobaczą się tranzytem przez `VRF-SHARED`?\n' +
        'Trudna obiekcja: „Po co osobny `TEN-SHARED`, skoro można wrzucić DNS/AD i kontrakty do `common/default`, żeby każdy tenant miał je od razu?”',
      answer:
        'Zwięzła odpowiedź: Route leaking między VRF wymaga flagi `shared` po OBU stronach — na podsieci dostawcy (`BD-SHARED-DNS-AD`) i konsumenta (`BD-DEV-201`), oraz kontraktu `global` (`vzCPIf`/`vzRsConsIf`). Wrzucanie wszystkiego do `common/default` daje widoczność każdemu tenantowi i niszczy granice RBAC.\n' +
        'Prosty angielski (B1–B2): In ACI, VRFs keep routing tables separate. For shared DNS or AD, we mark both subnets as `shared` and use a `global` contract. Putting everything in `common` is risky because all tenants automatically inherit objects from `common`.\n' +
        'Szczegóły Senior: Brak flagi `shared` na `10.201.1.1/24` blokuje import tras i trasę powrotną w `VRF-SHARED`. Wyciek w ACI działa wyłącznie punkt-do-punktu między dostawcą a konsumentem, więc `VRF-DEV` i `VRF-PROD` nie mają ścieżki tranzytowej.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show ip route vrf TEN-DEVELOPMENT:VRF-DEV`, `show ip route vrf TEN-SHARED:VRF-SHARED`, `moquery -c fvSubnet` (`scope`).\n' +
        'Typowe błędy: Flaga `shared` tylko po stronie dostawcy; `scope: context` zamiast `global`; przeładowanie `common/default`.\n' +
        'Kryteria oceny: 1 pkt za tenanci wbudowani vs użytkownika, 1 pkt za diagnozę flagi `shared`, 1 pkt za dowód braku tranzytu, 1 pkt za odrzucenie `common/default`.'
    }
  );

  // #128: Bridge Domains, Subnets & ARP Behavior
  regPanel(
    {
      id: 'aci-panel-128',
      title: 'Panel 128 · Bridge Domains, L2 Unknown Unicast (`proxy` vs `flood`), ARP Flooding & Subnet Scopes',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-bridge-domain-architecture',
        'aci5d3-ten-bd-unicast-routing-unk-ucast',
        'aci5d3-ten-arp-flooding-garp-ep-retention',
        'aci5d3-ten-subnet-scope-private-public-shared'
      ],
      brief:
        'Opening Question: Explain how an ACI Bridge Domain (`fvBD`) decouples L2 flood domains from L3 subnets, and contrast `unk-ucast=proxy` vs `flood` and `arp-flood=off` vs `on`.\n' +
        'Practical Scenario: After migrating an active/standby database cluster into `BD-DB-103` (`unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`), clients suddenly lose reachability to the cluster VIP after failover (or after 15 minutes of idle standby silence). What caused it?\n' +
        'Follow-up: What changes if a Bridge Domain runs with `unicast-routing=off` (L2-only BD) while `arp-flood=off` is left configured?\n' +
        'Challenging Objection: "Why don\'t we just enable `arp-flood=on` and `unk-ucast=flood` on every Bridge Domain permanently so no silent host ever drops?"',
      answer:
        'Concise Answer: With `arp-flood=off` and `unk-ucast=proxy`, ACI relies on Spine `COOP` to know every endpoint; silent hosts that age out (`900s` local / `3600s` COOP) or clusters with non-standard failover fail unless `ARP Flooding` / `GARP` detection / active probing is tuned. With `unicast-routing=off`, ACI cannot glean IP->MAC from ARP, so `arp-flood` MUST be `on`!\n' +
        'B1–B2 Simple English: A Bridge Domain in ACI controls how broadcast and unknown traffic move across switches. In optimized mode (`proxy` and `arp-flood=off`), switches ask the spine database instead of flooding the network, which saves bandwidth. However, silent devices or L2-only Bridge Domains without routing need ARP flooding enabled so packets are not dropped.\n' +
        'Senior Detail: When `unicast-routing=on`, `arp-flood=off` turns leaves into ARP proxies using `COOP`, and `unk-ucast=proxy` forwards unknown destination MACs to the Spine proxy (`Anycast Proxy TEP`) instead of flooding `GIPo` multicast. If a standby DB VIP stays silent beyond endpoint retention (`fvEpRetPol`) or sends subtle non-standard failover frames without `GARP`-based EP move detection (`GARP based EP Move Detection` enabled on BD), `COOP` lacks the new leaf location and drops or blackholes frames. Leaving `arp-flood=off` on an L2-only BD (`unicast-routing=off`) completely breaks ARP because leaves do not populate IP tables without an SVI! Still, blanket flooding on every BD wastes `GIPo` BUM bandwidth and exposes workloads to broadcast storms.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `moquery -c fvBD` (`unicastRoute`, `unkMacUcastAct`, `arpFlood`, `epMoveDetectMode`), `show endpoint ip 10.103.1.20`, and `show coop internal info repo ep`.\n' +
        'Common Mistakes: Disabling `arp-flood` on an L2-only BD (`unicast-routing=off`); forgetting `GARP` EP move detection for HA VIPs; leaving migration `flood`/`arp-flood` enabled forever.\n' +
        'Evaluation Criteria: 1 pt for `proxy`/`arp-flood` mechanics, 1 pt for silent-VIP / `GARP` diagnosis, 1 pt for L2-only BD `arp-flood=off` trap, 1 pt for rejecting blanket permanent flooding.'
    },
    {
      title: 'Співбесіда 128 · Bridge Domain, Unknown Unicast (`proxy`/`flood`), ARP Flooding і прапорці підмереж',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-bridge-domain-architecture',
        'aci5d3-ten-bd-unicast-routing-unk-ucast',
        'aci5d3-ten-arp-flooding-garp-ep-retention',
        'aci5d3-ten-subnet-scope-private-public-shared'
      ],
      brief:
        'Вступне питання: Поясніть різницю між `unk-ucast=proxy` і `flood`, а також `arp-flood=off` і `on` у Bridge Domain (`fvBD`) ACI.\n' +
        'Практичний сценарій: Після перенесення кластера БД у `BD-DB-103` (`unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`) клієнти втрачають VIP після failover або через 15 хвилин тиші. У чому причина?\n' +
        'Уточнення: Що станеться у L2-only BD (`unicast-routing=off`), якщо лишити `arp-flood=off`?\n' +
        'Гостре заперечення: «Чому б не тримати `arp-flood=on` і `unk-ucast=flood` постійно на всіх BD, щоб тихі хости ніколи не губилися?»',
      answer:
        'Стисла відповідь: При `arp-flood=off` і `unk-ucast=proxy` ACI покладається на базу `COOP` Spine; тихий хост після старіння або кластер без `GARP`-детекції губиться. А в L2-only BD (`unicast-routing=off`) без `arp-flood=on` ARP взагалі не працює, бо лист не вивчає IP!\n' +
        'Проста англійська (B1–B2): A Bridge Domain controls how broadcast and unknown traffic move across switches. Optimized mode (`proxy` and `arp-flood=off`) asks the spine database instead of flooding, saving bandwidth. However, silent devices or L2-only Bridge Domains need ARP flooding enabled.\n' +
        'Старший рівень: За `unicast-routing=on` вимкнений `arp-flood` робить листи ARP-проксі на основі `COOP`, а `unk-ucast=proxy` шле невідомі MAC на Spine Proxy. Якщо VIP мовчить довше `fvEpRetPol` або не увімкнено `GARP based EP Move Detection`, `COOP` не знає нову позицію. У L2-only BD (`unicast-routing=off`) IP-таблиця не будується, тож `arp-flood=off` ламає ARP. Постійний же flood на всіх BD марнує `GIPo` BUM.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `moquery -c fvBD`, `show endpoint ip 10.103.1.20`, `show coop internal info repo ep`.\n' +
        'Типові помилки: `arp-flood=off` на L2-only BD; забутий `GARP` move detection для HA VIP; постійний flood без потреби.\n' +
        'Критерії оцінювання: 1 бал за `proxy`/`arp-flood`, 1 бал за діагностику тихого VIP/`GARP`, 1 бал за L2-only пастку, 1 бал за відмову від постійного flood.'
    },
    {
      title: 'Panel 128 · Bridge Domain, Unknown Unicast (`proxy`/`flood`), ARP Flooding i flagi podsieci',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-bridge-domain-architecture',
        'aci5d3-ten-bd-unicast-routing-unk-ucast',
        'aci5d3-ten-arp-flooding-garp-ep-retention',
        'aci5d3-ten-subnet-scope-private-public-shared'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij działanie `unk-ucast=proxy` vs `flood` oraz `arp-flood=off` vs `on` w Bridge Domain (`fvBD`) ACI.\n' +
        'Scenariusz praktyczny: Po migracji klastra DB do `BD-DB-103` (`unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`) klienci tracą dostęp do VIP-a po przełączeniu HA lub po 15 minutach ciszy. Co jest przyczyną?\n' +
        'Pytanie uzupełniające: Co zepsuje się w L2-only BD (`unicast-routing=off`), jeśli zostawimy `arp-flood=off`?\n' +
        'Trudna obiekcja: „Dlaczego nie ustawić `arp-flood=on` i `unk-ucast=flood` na stałe na wszystkich BD, żeby ciche hosty nigdy nie znikały?”',
      answer:
        'Zwięzła odpowiedź: Przy `arp-flood=off` i `unk-ucast=proxy` ACI opiera się na bazie `COOP` na Spine; cichy host po wygaśnięciu lub klaster bez detekcji `GARP` przestaje odpowiadać. Natomiast w L2-only BD (`unicast-routing=off`) ustawienie `arp-flood=off` całkowicie blokuje ARP, bo leaf nie uczy się IP!\n' +
        'Prosty angielski (B1–B2): A Bridge Domain controls how broadcast and unknown traffic move across switches. Optimized mode (`proxy` and `arp-flood=off`) asks the spine database instead of flooding, saving bandwidth. However, silent devices or L2-only Bridge Domains need ARP flooding enabled.\n' +
        'Szczegóły Senior: Przy `unicast-routing=on` wyłączony `arp-flood` zamienia leafy w ARP proxy oparte o `COOP`, a `unk-ucast=proxy` kieruje nieznane MAC na Spine Proxy. Gdy VIP milczy dłużej niż `fvEpRetPol` lub brakuje `GARP based EP Move Detection`, `COOP` gubi lokalizację. W L2-only BD (`unicast-routing=off`) brak SVI wyłącza naukę IP, więc `arp-flood=off` zabija ARP. Stały flooding na wszystkich BD marnuje pasmo `GIPo` BUM.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `moquery -c fvBD`, `show endpoint ip 10.103.1.20`, `show coop internal info repo ep`.\n' +
        'Typowe błędy: `arp-flood=off` na L2-only BD; brak `GARP` move detection dla HA VIP; zostawianie permanentnego floodingu.\n' +
        'Kryteria oceny: 1 pkt za mechanikę `proxy`/`arp-flood`, 1 pkt za diagnozę cichego VIP/`GARP`, 1 pkt za pułapkę L2-only BD, 1 pkt za odrzucenie stałego floodingu.'
    }
  );

  // #129: EPG Classification & ESG
  regPanel(
    {
      id: 'aci-panel-129',
      title: 'Panel 129 · EPG Classification, VLAN-vs-EPG Myth & ESG Evolution',
      roleTarget: 'ACI Policy & Segmentation Architect',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-application-profile-epg-classification',
        'aci5d3-ten-epg-vs-vlan-encap-myth',
        'aci5d3-ten-esg-endpoint-security-groups',
        'aci5d3-ten-worked-vlan-centric-vs-app-centric'
      ],
      brief:
        'Opening Question: Why is "an EPG equals a VLAN" a dangerous misconception in Cisco ACI, and how do `EPG`, `uSeg EPG`, and `ESG` (`Endpoint Security Group`) classify endpoints?\n' +
        'Practical Scenario: Two separate ports on `Node 111` (`Eth1/1` and `Eth1/2`) both carry `encap vlan-101`, or one server trunk carries `vlan-101` and `vlan-102` mapped into the same `EPG-WEB`. Does `vlan-101` automatically equal `BD-WEB-101`?\n' +
        'Follow-up: When does an `ESG` (`fvESg`) solve a scale problem that traditional `EPG`s struggle with, and what release/compatibility rule must you check first?\n' +
        'Challenging Objection: "We migrated 50 VLANs as 50 `1:1` VLAN-centric EPGs—why spend months refactoring into application-centric EPGs or ESGs?"',
      answer:
        'Concise Answer: An `EPG` is a security/policy group (`sclass`), while `vlan-X` is merely an ingress port classifier (`encap`). Multiple VLANs can map into one `EPG` (or per-port VLAN significance can separate the same VLAN ID across ports), and `ESG` decouples security selectors (`IP`/`Tag`/`VM`) from L2 Bridge Domains—subject to release coexistence limits (`DOC_RELEASE_DEPENDENT`).\n' +
        'B1–B2 Simple English: In ACI, a VLAN number is just a label on a switch port used to sort packets into an EPG security group. An EPG defines security rules, not the IP subnet or broadcast domain. ESGs go a step further by grouping endpoints using IP or tag selectors across multiple Bridge Domains.\n' +
        'Senior Detail: Policy enforcement in ACI keys off `sclass` (`pcTag`) derived at ingress from `(port, encap)`—or `(port, encap) + IP/MAC` for `uSeg`. Thus `vlan-101` on `Eth1/1` can map to `EPG-A` while `vlan-101` on `Eth1/2` (with `per-port VLAN` local scope) maps to `EPG-B`, OR `vlan-101` + `vlan-102` can share one `EPG` inside one `BD`. `ESG` (`fvESg`, introduced in APIC 5.0+, expanded in 5.2/6.0 `DOC_RELEASE_DEPENDENT`) allows VRF-wide security grouping by IP subnet, static endpoint, or tag across different BDs without forcing re-IPing—with explicit caveats on `ESG`-to-`EPG` contract/PBR mixing depending on exact APIC release. Refactoring out of 1:1 VLAN-centric EPGs shrinks `zoning-rule` TCAM explosion and enables true zero-trust lateral containment.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show vlan extended` (`PI` vs `BD` vs `EPG` `sclass`), `moquery -c fvRsPathAtt`, and `show zoning-rule`.\n' +
        'Common Mistakes: Treating `vlan-101` as globally identical to a Bridge Domain; deploying `ESG` + `EPG` in the same VRF without checking release compatibility (`DOC_RELEASE_DEPENDENT`); keeping monolithic `/22` VLANs with `unenforced` VRFs.\n' +
        'Evaluation Criteria: 1 pt for debunking `EPG == VLAN`, 1 pt for multi-VLAN/per-port classification mechanics, 1 pt for `ESG` benefits + `DOC_RELEASE_DEPENDENT` caution, 1 pt for app-centric TCAM/security rationale.'
    },
    {
      title: 'Співбесіда 129 · Класифікація EPG, міф «EPG = VLAN» та еволюція ESG',
      roleTarget: 'Архітектор політик і сегментації ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-application-profile-epg-classification',
        'aci5d3-ten-epg-vs-vlan-encap-myth',
        'aci5d3-ten-esg-endpoint-security-groups',
        'aci5d3-ten-worked-vlan-centric-vs-app-centric'
      ],
      brief:
        'Вступне питання: Чому твердження «EPG дорівнює VLAN» є шкідливим міфом у Cisco ACI, та як класифікують трафік `EPG`, `uSeg` і `ESG`?\n' +
        'Практичний сценарій: Два порти `Node 111` мають `vlan-101` або один порт несе `vlan-101` і `vlan-102` в один `EPG-WEB`. Чи дорівнює номер VLAN Bridge Domain-у?\n' +
        'Уточнення: Яку проблему масштабу вирішує `ESG` (`fvESg`) і яку сумісність слід перевірити за релізом (`DOC_RELEASE_DEPENDENT`)?\n' +
        'Гостре заперечення: «Ми вже перенесли 50 VLAN як 50 EPG 1:1 — навіщо рефакторити в app-centric чи ESG?»',
      answer:
        'Стисла відповідь: `EPG` — це група безпеки (`sclass`), а `vlan-X` — лише вхідний класифікатор порту. Кілька VLAN можуть іти в один `EPG` (або один VLAN на різних портах — у різні `EPG` через `per-port`), а `ESG` відвʼязує політики від `BD` із урахуванням версійних обмежень (`DOC_RELEASE_DEPENDENT`).\n' +
        'Проста англійська (B1–B2): In ACI, a VLAN number is just a port label used to sort packets into an EPG security group. An EPG defines security rules, not the broadcast domain. ESGs group endpoints by IP or tags across multiple Bridge Domains.\n' +
        'Старший рівень: Лист визначає `sclass` на вході за `(port, encap)` (або + IP/MAC для `uSeg`). `ESG` (`fvESg`, залежить від версії APIC `5.x/6.0`) дозволяє групувати endpoint-и за IP-селекторами в межах усього `VRF` незалежно від `BD`, але потребує перевірки співіснування `ESG`-з-`EPG` і `PBR`. Перехід до app-centric прибирає латеральні діри та зменшує витрату TCAM.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show vlan extended`, `moquery -c fvRsPathAtt`, `show zoning-rule`.\n' +
        'Типові помилки: Ототожнювати `vlan-101` із BD; вмикати `ESG` без перевірки матриці релізу (`DOC_RELEASE_DEPENDENT`); лишати плоскі `/22` без контрактів.\n' +
        'Критерії оцінювання: 1 бал за спростування `EPG == VLAN`, 1 бал за класифікацію `(port, encap)`, 1 бал за `ESG` і `DOC_RELEASE_DEPENDENT`, 1 бал за обґрунтування app-centric.'
    },
    {
      title: 'Panel 129 · Klasyfikacja EPG, mit „EPG = VLAN” i ewolucja ESG',
      roleTarget: 'Architekt Polityk i Segmentacji ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ten-application-profile-epg-classification',
        'aci5d3-ten-epg-vs-vlan-encap-myth',
        'aci5d3-ten-esg-endpoint-security-groups',
        'aci5d3-ten-worked-vlan-centric-vs-app-centric'
      ],
      brief:
        'Pytanie otwierające: Dlaczego „EPG to po prostu VLAN” jest błędnym mitem w Cisco ACI i jak klasyfikują ruch `EPG`, `uSeg` oraz `ESG`?\n' +
        'Scenariusz praktyczny: Dwa porty na `Node 111` mają `vlan-101` lub jeden trunk niesie `vlan-101` i `102` do jednego `EPG-WEB`. Czy numer VLAN równa się Bridge Domain?\n' +
        'Pytanie uzupełniające: Jaki problem skali rozwiązuje `ESG` (`fvESg`) i jakie ograniczenia wydań (`DOC_RELEASE_DEPENDENT`) trzeba sprawdzić?\n' +
        'Trudna obiekcja: „Zmigrowaliśmy już 50 VLAN-ów jako 50 EPG 1:1 — po co wydawać czas na refaktoryzację do app-centric lub ESG?”',
      answer:
        'Zwięzła odpowiedź: `EPG` to grupa bezpieczeństwa (`sclass`), a `vlan-X` to wyłącznie klasyfikator wejściowy portu. Wiele VLAN-ów może trafiać do jednego `EPG` (lub ten sam VLAN na osobnych portach do różnych `EPG` w trybie `per-port`), a `ESG` odłącza selektory bezpieczeństwa od `BD` z zastrzeżeniem wersji (`DOC_RELEASE_DEPENDENT`).\n' +
        'Prosty angielski (B1–B2): In ACI, a VLAN number is just a port label used to sort packets into an EPG security group. An EPG defines security rules, not the broadcast domain. ESGs group endpoints by IP or tags across multiple Bridge Domains.\n' +
        'Szczegóły Senior: Leaf wylicza `sclass` na wejściu z `(port, encap)` (lub + IP/MAC dla `uSeg`). `ESG` (`fvESg`, zależne od wydania APIC `5.x/6.0`) grupuje endpointy selektorami IP/tag w obrębie `VRF` ponad granicami `BD`, lecz wymaga sprawdzenia koegzystencji `ESG` z `EPG` i `PBR`. Przejście na app-centric odcina ruch boczny i ogranicza rozrost TCAM.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show vlan extended`, `moquery -c fvRsPathAtt`, `show zoning-rule`.\n' +
        'Typowe błędy: Utożsamianie `vlan-101` z BD; wdrażanie `ESG` bez sprawdzenia macierzy wersji (`DOC_RELEASE_DEPENDENT`); pozostawianie płaskich `/22` bez kontraktów.\n' +
        'Kryteria oceny: 1 pkt za obalenie `EPG == VLAN`, 1 pkt za klasyfikację `(port, encap)`, 1 pkt za `ESG` i `DOC_RELEASE_DEPENDENT`, 1 pkt za argumentację app-centric.'
    }
  );

  // #130: Contracts, Stateless Reality, vzAny & TCAM
  regPanel(
    {
      id: 'aci-panel-130',
      title: 'Panel 130 · Contracts, Stateless TCAM Reality, `vzAny` Blast Radius & Hardware Zoning',
      roleTarget: 'Senior ACI Security & Hardware Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-con-policy-enforcement-model',
        'aci5d3-con-stateless-vs-stateful-reality',
        'aci5d3-con-vzany-and-contract-scope',
        'aci5d3-con-hardware-zoning-tcam-programming'
      ],
      brief:
        'Opening Question: Why are standard ACI contract filters (`vzFilter`) NOT stateful firewalls, and how does `Apply Both Directions` vs reverse `tcpRules=est` (`established`) affect security?\n' +
        'Practical Scenario: An engineer configures `CON-APP-TO-DB` (`EPG-APP` consumer -> `EPG-DB` provider) with one unidirectional `TCP dst-port 5432` filter and disables `Apply Both Directions` to prevent DB-to-App initiation. Suddenly all PostgreSQL queries hang! Why?\n' +
        'Follow-up: How can `vzAny` both SAVE leaf TCAM and accidentally blow open a security hole if misapplied?\n' +
        'Challenging Objection: "Why worry about leaf `zoning-rule` TCAM consumption on modern `FX3` switches—can\'t we just permit every pairwise port explicitly between 40 EPGs?"',
      answer:
        'Concise Answer: Leaf ASIC `actrlRule` TCAM is stateless—disabling `Apply Both Directions` without adding a reverse `src-port 5432` + `tcpRules=est` filter drops DB return packets! `vzAny` collapses shared-utility rules (`consumers × 1`) saving massive TCAM, but putting an overly broad contract on `vzAny` permits any-to-any across the VRF.\n' +
        'B1–B2 Simple English: ACI switch hardware checks each packet against stateless rules—it does not remember open connections like a firewall. If you allow traffic one way without adding a reverse rule for reply packets (`established`), the connection hangs. Also, `vzAny` saves switch memory for common services, but must never be used to open all traffic blindly.\n' +
        'Senior Detail: With `Apply Both Directions` enabled, ACI generates forward (`src=App, dst=DB, dport=5432`) AND symmetric reverse (`src=DB, dst=App, sport=5432`), which still lets a compromised DB send `SYN` from ephemeral source port `5432` unless the reverse subject enforces `tcpRules=est` (`ACK/RST` only). Even then, UDP/ICMP remain stateless. Meanwhile, TCAM rules scale as `Consumers × Providers × FilterEntries × Directions` (or compressed via `Policy Compression`/Indirection). Attaching `CON-MONITORING` to `vzAny` (`provider` or `consumer`) avoids N×M bloat, whereas attaching `permit-any` to `vzAny` both-ways turns an `Enforced` VRF effectively wide open.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show zoning-rule scope <vrf-vni>`, `show system internal policy-mgr stats`, and `actrlRule` hit counters on `Node 111`.\n' +
        'Common Mistakes: Disabling `Apply Both Directions` without reverse `est` rules; assuming `vzFilter` tracks UDP state; putting `permit-ip-any` on `vzAny` as a quick fix.\n' +
        'Evaluation Criteria: 1 pt for stateless `actrlRule` + `est` explanation, 1 pt for diagnosing the hung `5432` return flow, 1 pt for `vzAny` TCAM saving vs blast risk, 1 pt for TCAM `C × P × F` scaling math.'
    },
    {
      title: 'Співбесіда 130 · Контракти, реальність stateless TCAM, `vzAny` і апаратне зонування',
      roleTarget: 'Старший інженер безпеки й заліза ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-con-policy-enforcement-model',
        'aci5d3-con-stateless-vs-stateful-reality',
        'aci5d3-con-vzany-and-contract-scope',
        'aci5d3-con-hardware-zoning-tcam-programming'
      ],
      brief:
        'Вступне питання: Чому стандартні фільтри контрактів (`vzFilter`) в ACI НЕ є stateful-файрволом, і яка різниця між `Apply Both Directions` та зворотним `tcpRules=est`?\n' +
        'Практичний сценарій: Інженер створює `CON-APP-TO-DB` з одностороннім фільтром `TCP dst-port 5432` і вимикає `Apply Both Directions`, щоб БД не ініціювала зʼєднань. Запити PostgreSQL зависають. Чому?\n' +
        'Уточнення: Як `vzAny` водночас економить TCAM і несе ризик масового відкриття VRF?\n' +
        'Гостре заперечення: «Навіщо рахувати TCAM `zoning-rule` на сучасних `FX3` — хіба не можна просто прописати повну матрицю портів між 40 EPG?»',
      answer:
        'Стисла відповідь: ASIC-таблиця `actrlRule` на листі є stateless — без зворотного фільтра `src-port 5432` + `tcpRules=est` відповіді БД дропаються! `vzAny` стискає спільні сервіси в 1 обʼєкт і рятує TCAM, але зайвий дозвіл на `vzAny` відкриває весь VRF.\n' +
        'Проста англійська (B1–B2): ACI switch hardware checks each packet against stateless rules—it does not remember open connections like a firewall. If you allow traffic one way without a reverse rule for reply packets (`established`), the connection hangs. `vzAny` saves switch memory for common services, but must be tightly scoped.\n' +
        'Старший рівень: `Apply Both Directions` дозволяє `DB -> App` із `sport=5432`, навіть з прапором `SYN`; чистий захист потребує окремого зворотного субʼєкта з `tcpRules=est` (`ACK/RST`), хоча UDP лишається stateless. Кількість правил росте як `Consumers × Providers × Entries`, тож для спільних сервісів використовують `vzAny` без `permit-any`.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show zoning-rule scope <vrf-vni>`, `show system internal policy-mgr stats`, лічильники `actrlRule`.\n' +
        'Типові помилки: Вимкнути `Apply Both Directions` без зворотного `est`; вважати UDP stateful; лікувати інцидент контрактом `permit-any` на `vzAny`.\n' +
        'Критерії оцінювання: 1 бал за stateless `actrlRule` + `est`, 1 бал за діагностику зниклої відповіді `5432`, 1 бал за `vzAny`, 1 бал за формулу `C × P × F` TCAM.'
    },
    {
      title: 'Panel 130 · Kontrakty, bezstanowy TCAM, `vzAny` i programowanie reguł w sprzęcie',
      roleTarget: 'Starszy Inżynier Bezpieczeństwa i Sprzętu ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-con-policy-enforcement-model',
        'aci5d3-con-stateless-vs-stateful-reality',
        'aci5d3-con-vzany-and-contract-scope',
        'aci5d3-con-hardware-zoning-tcam-programming'
      ],
      brief:
        'Pytanie otwierające: Dlaczego standardowe filtry kontraktów (`vzFilter`) w ACI NIE są firewallem stanowym i jak działa `Apply Both Directions` wobec zwrotnego `tcpRules=est`?\n' +
        'Scenariusz praktyczny: Inżynier konfiguruje `CON-APP-TO-DB` z jednokierunkowym filtrem `TCP dst-port 5432` i wyłącza `Apply Both Directions`, aby DB nie inicjowała połączeń. Zapytania PostgreSQL wiszą. Dlaczego?\n' +
        'Pytanie uzupełniające: Jak `vzAny` jednocześnie oszczędza pamięć TCAM i grozi szerokim otwarciem VRF?\n' +
        'Trudna obiekcja: „Po co liczyć zużycie TCAM `zoning-rule` na nowoczesnych przełącznikach `FX3` — nie możemy po prostu wpisać wszystkich par portów między 40 EPG?”',
      answer:
        'Zwięzła odpowiedź: Tablica `actrlRule` w ASIC leafa jest bezstanowa — wyłączenie `Apply Both Directions` bez zwrotnego filtra `src-port 5432` + `tcpRules=est` wycina odpowiedzi bazy DB! `vzAny` kompresuje wspólne usługi w jeden byt oszczędzając TCAM, lecz zbyt szeroki kontrakt na `vzAny` otwiera cały VRF.\n' +
        'Prosty angielski (B1–B2): ACI switch hardware checks each packet against stateless rules—it does not remember open connections like a firewall. If you allow traffic one way without a reverse rule for reply packets (`established`), the connection hangs. `vzAny` saves switch memory for common services, but must be tightly scoped.\n' +
        'Szczegóły Senior: `Apply Both Directions` dopuszcza nawet `SYN` z `sport=5432` od bazy DB; dokładniejsza polityka wymaga osobnego subjectu zwrotnego z `tcpRules=est` (`ACK/RST`), choć UDP nadal pozostaje bezstanowy. Reguły TCAM mnożą się jako `Consumers × Providers × Entries`, stąd rola `vzAny` dla usług wspólnych bez `permit-any`.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show zoning-rule scope <vrf-vni>`, `show system internal policy-mgr stats`, liczniki trafień `actrlRule`.\n' +
        'Typowe błędy: Wyłączenie `Apply Both Directions` bez reguły `est`; traktowanie UDP jako stanowego; szybka łatka `permit-any` na `vzAny`.\n' +
        'Kryteria oceny: 1 pkt za bezstanowy `actrlRule` + `est`, 1 pkt za diagnozę wiszącego zwrotu `5432`, 1 pkt za `vzAny`, 1 pkt za matematykę skalowania `C × P × F`.'
    }
  );

  // #131: Endpoint Learning, COOP & Forwarding
  regPanel(
    {
      id: 'aci-panel-131',
      title: 'Panel 131 · Endpoint Learning, Spine COOP, Rogue EP Loops & Anycast Gateway Hardware',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ep-local-learning-dataplane-vs-arp',
        'aci5d3-ep-remote-learning-coop-spines',
        'aci5d3-ep-movement-rogue-duplicate-ip',
        'aci5d3-ep-anycast-gw-sclass-hardware'
      ],
      brief:
        'Opening Question: Walk through how an ACI leaf learns a local endpoint vs a remote endpoint via `COOP`, and why `iVXLAN` carries `sclass` (`pcTag`) in every fabric-encapsulated packet.\n' +
        'Practical Scenario: Two servers in `BD-WEB-101` are mistakenly deployed with duplicate IP `10.101.1.50` on `Node 111` and `Node 114` (or a downstream loop bounces one MAC across two ports). Leaves begin raising `Rogue Endpoint` / `EP Move` alerts and dropping sessions. How does ACI handle it?\n' +
        'Follow-up: How does `Pervasive Anycast Gateway` work when `EPG-WEB` (`10.101.1.10` on `Node 111`) sends a packet to `EPG-APP` (`10.102.1.20` on `Node 114`)—which switch performs the L3 lookup and which switch enforces the contract?\n' +
        'Challenging Objection: "Why did Cisco create `COOP` on ACI Spines instead of letting every leaf flood/advertise every `/32` host MAC+IP in BGP EVPN like NX-OS?"',
      answer:
        'Concise Answer: Local leaves learn endpoints via data-plane/ARP gleaning (`EPM`) and register them to Spine `COOP` (`Citizen -> Oracle`); remote leaves learn on-demand via data-plane gleaning or Spine Proxy (`Anycast Proxy TEP`) rather than carrying every fabric MAC/IP in leaf hardware. `Rogue EP` detection quarantines flapping MAC/IPs (`epMoveDetect` / `rogueEp`) to protect `COOP`; routing + ingress `sclass` enforcement happen right at ingress `Node 111` (when destination `sclass` is known) or egress `Node 114`.\n' +
        'B1–B2 Simple English: In ACI, leaves send local host info up to the Spine COOP database so every leaf does not have to store every host in the data center. When two ports claim the same IP or MAC bounces too fast, ACI flags a Rogue Endpoint to stop loops and instability. Every leaf also shares the same default gateway IP and MAC so servers can route directly at their first leaf.\n' +
        'Senior Detail: Ingress `Node 111` performs routing (`BD-WEB-101` -> `BD-APP-102` inside `VRF-PROD`) because all leaves host the `Pervasive SVI` (`10.101.1.1`, `10.102.1.1`) with the same `Anycast MAC`. If `Node 111` already knows `10.102.1.20` (`remote leaf` + `dst sclass 16387`), `Node 111` enforces `CON-WEB-TO-APP` at ingress and encapsulates straight to `Node 114` TEP (`iVXLAN` `sclass=16386`, `Policy Applied` bit set); if `10.102.1.20` is unknown on `Node 111`, `Node 111` sends to the Spine `Anycast Proxy TEP` (`COOP` lookup -> forwarded to `Node 114` with `sclass=16386`, and `Node 114` applies the contract). `Rogue EP` (`rogueEpContPol`) quarantines hosts exceeding move thresholds (`e.g. 4 moves in 60s`), preventing `COOP` CPU thrashing.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): `show endpoint ip 10.101.1.50`, `show coop internal info repo ep`, `show system internal epm counters`, and `show zoning-rule` (`Policy Applied` flag trace).\n' +
        'Common Mistakes: Disabling `Rogue EP Control` permanently instead of finding the duplicate IP or L2 loop; thinking Spines enforce contracts; expecting every leaf `show endpoint` to list remote hosts that have never talked to that leaf.\n' +
        'Evaluation Criteria: 1 pt for `EPM` + `COOP` + `Spine Proxy` architecture, 1 pt for duplicate-IP/`Rogue EP` behavior, 1 pt for `Node 111` ingress routing + `sclass` (`Policy Applied` bit) walk, 1 pt for explaining `COOP` scale efficiency.'
    },
    {
      title: 'Співбесіда 131 · Вивчення endpoint-ів, COOP на Spine, Rogue EP і апаратний Anycast Gateway',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ep-local-learning-dataplane-vs-arp',
        'aci5d3-ep-remote-learning-coop-spines',
        'aci5d3-ep-movement-rogue-duplicate-ip',
        'aci5d3-ep-anycast-gw-sclass-hardware'
      ],
      brief:
        'Вступне питання: Опишіть, як лист ACI вивчає локальні та віддалені endpoint-и через `COOP`, і навіщо `iVXLAN` переносить `sclass` (`pcTag`) у кожному пакеті.\n' +
        'Практичний сценарій: Два сервери в `BD-WEB-101` отримали дубльований IP `10.101.1.50` на `Node 111` і `Node 114` (або петля ганяє MAC). Листи піднімають `Rogue Endpoint` і рвуть сесії. Як реагує ACI?\n' +
        'Уточнення: Коли `EPG-WEB` (`Node 111`) шле трафік до `EPG-APP` (`Node 114`), який комутатор робить L3-маршрутизацію, а який застосовує контракт?\n' +
        'Гостре заперечення: «Навіщо `COOP` на Spine в ACI, якщо NX-OS EVPN просто розсилає всі MAC/IP по BGP на кожен лист?»',
      answer:
        'Стисла відповідь: Локальний лист вивчає хост в `EPM` і реєструє в `COOP` Spine (`Citizen -> Oracle`), тож інші листи не зберігають зайвих записів до звернення. При дублі IP/петлі `Rogue EP` бере хост у карантин. L3-маршрутизація відбувається на вхідному листі (`Node 111`), а контракт застосовується на вході (якщо `dst sclass` відомий) або на вихідному `Node 114` через Spine Proxy.\n' +
        'Проста англійська (B1–B2): Leaves send local host info up to the Spine COOP database so every leaf does not have to store every host in the data center. When two ports claim the same IP or MAC bounces too fast, ACI flags a Rogue Endpoint to stop loops. Every leaf shares the same default gateway IP and MAC.\n' +
        'Старший рівень: Якщо `Node 111` знає `dst sclass` (`16387`), він перевіряє контракт на вході й ставить біт `Policy Applied` в `iVXLAN`. Якщо не знає — шле на Spine `Anycast Proxy TEP`, який переправляє пакет із `src sclass=16386` на `Node 114`, де й спрацьовує контракт. `Rogue EP Control` зупиняє шторм перереєстрацій `COOP`.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show endpoint ip 10.101.1.50`, `show coop internal info repo ep`, `show system internal epm counters`.\n' +
        'Типові помилки: Вимикати `Rogue EP` замість пошуку дубліката IP; думати, що Spine перевіряє контракти; чекати в `show endpoint` хостів, із якими лист не спілкувався.\n' +
        'Критерії оцінювання: 1 бал за `EPM`+`COOP`+`Spine Proxy`, 1 бал за `Rogue EP`/дубль IP, 1 бал за тракт маршрутизації + `Policy Applied`, 1 бал за масштабованість `COOP`.'
    },
    {
      title: 'Panel 131 · Nauka endpointów, COOP na Spine, Rogue EP i sprzętowy Anycast Gateway',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'aci5d3-ep-local-learning-dataplane-vs-arp',
        'aci5d3-ep-remote-learning-coop-spines',
        'aci5d3-ep-movement-rogue-duplicate-ip',
        'aci5d3-ep-anycast-gw-sclass-hardware'
      ],
      brief:
        'Pytanie otwierające: Opisz, jak leaf ACI uczy się lokalnych i zdalnych endpointów przez `COOP` oraz po co `iVXLAN` przenosi `sclass` (`pcTag`) w każdym pakiecie.\n' +
        'Scenariusz praktyczny: Dwa serwery w `BD-WEB-101` dostają ten sam IP `10.101.1.50` na `Node 111` i `Node 114` (lub pętla odbija MAC). Leafy zgłaszają `Rogue Endpoint` i zrywają sesje. Jak działa mechanizm ACI?\n' +
        'Pytanie uzupełniające: Gdy `EPG-WEB` (`Node 111`) wysyła ruch do `EPG-APP` (`Node 114`), który przełącznik wykonuje routing L3, a który egzekwuje kontrakt?\n' +
        'Trudna obiekcja: „Po co `COOP` na Spine w ACI, skoro NX-OS EVPN po prostu rozgłasza wszystkie MAC/IP w BGP na każdego leafa?”',
      answer:
        'Zwięzła odpowiedź: Leaf lokalny uczy się hosta w `EPM` i rejestruje w `COOP` na Spine (`Citizen -> Oracle`), dzięki czemu inne leafy nie muszą trzymać wszystkich wpisów na zapas. Przy duplikacie IP/pętli `Rogue EP` nakłada kwarantannę. Routing L3 zachodzi na leafie wejściowym (`Node 111`), a kontrakt na wejściu (gdy `dst sclass` jest znany) lub na wyjściu (`Node 114`) przez Spine Proxy.\n' +
        'Prosty angielski (B1–B2): Leaves send local host info up to the Spine COOP database so every leaf does not have to store every host in the data center. When two ports claim the same IP or MAC bounces too fast, ACI flags a Rogue Endpoint to stop loops. Every leaf shares the same default gateway IP and MAC.\n' +
        'Szczegóły Senior: Jeśli `Node 111` zna `dst sclass` (`16387`), sprawdza kontrakt na wejściu i ustawia bit `Policy Applied` w `iVXLAN`. Jeśli nie zna — wysyła do Spine `Anycast Proxy TEP`, który kieruje pakiet z `src sclass=16386` na `Node 114`, gdzie kontrakt jest egzekwowany. `Rogue EP Control` chroni `COOP` przed zalaniem aktualizacjami.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show endpoint ip 10.101.1.50`, `show coop internal info repo ep`, `show system internal epm counters`.\n' +
        'Typowe błędy: Wyłączanie `Rogue EP` zamiast znalezienia duplikatu IP; przypisywanie egzekucji kontraktów przełącznikom Spine; oczekiwanie zdalnych hostów w `show endpoint` bez wcześniejszego ruchu.\n' +
        'Kryteria oceny: 1 pkt za `EPM`+`COOP`+`Spine Proxy`, 1 pkt za `Rogue EP`/duplikat IP, 1 pkt za ścieżkę routingu + `Policy Applied`, 1 pkt za skalowalność `COOP`.'
    }
  );

  // #132: L3Out External Connectivity & Route Control
  regPanel(
    {
      id: 'aci-panel-132',
      title: 'Panel 132 · L3Out Architecture, ExtEPG Scopes, eBGP/BFD & Anti-Transit Route Control',
      roleTarget: 'ACI Edge & Routing Specialist',
      totalDurationMin: 12,
      topics: [
        'aci5d3-l3out-architecture-border-leaves',
        'aci5d3-l3out-extepg-classification-scopes',
        'aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd',
        'aci5d3-l3out-default-route-transit-prevention'
      ],
      brief:
        'Opening Question: Trace all dependencies required for internal `EPG-WEB` (`10.101.1.0/24`) to reach corporate WAN (`172.16.0.0/12`) across `L3OUT-WAN-BGP` (`ALPHA-BL-105/106`).\n' +
        'Practical Scenario: `L3OUT-WAN-BGP` shows `eBGP Established` on `ALPHA-BL-105`, `show ip route vrf VRF-PROD` on `Node 115` sees `172.16.0.0/12`, `BD-WEB-101` is marked `public`, AND `CON-WAN-TO-WEB` is applied—yet `WAN-RTR-01` receives ZERO `10.101.1.0/24` routes and `Node 111` compute leaf sees ZERO `172.16.0.0/12` routes. Name BOTH missing links!\n' +
        'Follow-up: Why is checking `Export Route Control` / `Shared Route Control` blindly on an `EXTEPG` `0.0.0.0/0` subnet hazardous?\n' +
        'Challenging Objection: "Why can\'t we just put `0.0.0.0/0` (`External Subnets for External EPG`) with `Permit Any` on `EXTEPG-CORP-WAN` so we never have to maintain prefix lists?"',
      answer:
        'Concise Answer: `WAN-RTR-01` gets zero ACI prefixes when `BD-WEB-101` is missing the `fvRsBDToOut` association to `L3OUT-WAN-BGP` (even if marked `public`!). Compute leaf `Node 111` gets zero WAN routes when `ALPHA-SPINE-101/102` are missing `MP-BGP` Route Reflector configuration (`bgpRRNodePEp`). Putting `0.0.0.0/0` with `Permit Any` or careless `Route Control` flags invites external L3Out-to-L3Out transit loops and longest-prefix `pcTag` conflicts.\n' +
        'B1–B2 Simple English: For an ACI L3Out to work end-to-end, two often-forgotten links are mandatory: first, the Bridge Domain must explicitly point to the L3Out (`fvRsBDToOut`) so internal subnets advertise out; second, the Spines must act as BGP Route Reflectors so Border Leaves can share external routes with compute leaves.\n' +
        'Senior Detail: Border Leaves run `eBGP` (`AS 65100` <-> `65500`) to `WAN-RTR-01/02` and re-originate those routes into fabric `MP-BGP` (`overlay-1`). Without `ALPHA-SPINE-101/102` configured as `Route Reflectors`, `Node 115/116` never propagate `172.16.0.0/12` to `Node 111–114`! Outbound, `BD-WEB-101` needs `public` subnet scope + `fvRsBDToOut` pointing to `L3OUT-WAN-BGP` (and matching `Export Route Control` if route-control is enforced). Inside `EXTEPG-CORP-WAN`, `External Subnets` (`Import Security`) only assigns `sclass` for contracts; adding `Export Route Control` on `0.0.0.0/0` can accidentally turn ACI into a transit core between `L3OUT-WAN-BGP` and `L3OUT-CAMPUS-OSPF`!\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): `show bgp process vrf overlay-1` (Spine RR peers), `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` (`Node 111` vs `115`), `moquery -c fvRsBDToOut`, and `moquery -c l3extSubnet`.\n' +
        'Common Mistakes: Forgetting Spine `MP-BGP` Route Reflectors; forgetting `fvRsBDToOut` on the BD; confusing `External Subnets` (`Import Security`) with `Import/Export Route Control`; leaking `0.0.0.0/0` transit.\n' +
        'Evaluation Criteria: 1 pt for diagnosing missing `fvRsBDToOut` (`BD -> L3Out`), 1 pt for diagnosing missing Spine `MP-BGP` RR, 1 pt for `Import Security` vs `Route Control` flag precision, 1 pt for anti-transit & LPM classification safety.'
    },
    {
      title: 'Співбесіда 132 · Архітектура L3Out, прапорці ExtEPG, eBGP/BFD та анти-транзит',
      roleTarget: 'Спеціаліст з периметра та маршрутизації ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-l3out-architecture-border-leaves',
        'aci5d3-l3out-extepg-classification-scopes',
        'aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd',
        'aci5d3-l3out-default-route-transit-prevention'
      ],
      brief:
        'Вступне питання: Простежте всі залежності, потрібні `EPG-WEB` (`10.101.1.0/24`) для звʼязку з WAN (`172.16.0.0/12`) через `L3OUT-WAN-BGP` (`ALPHA-BL-105/106`).\n' +
        'Практичний сценарій: `eBGP Established` на `Node 115`, `Node 115` бачить `172.16.0.0/12`, `BD-WEB-101` має прапорець `public` і контракт є — але `WAN-RTR-01` не отримує `10.101.1.0/24`, а `Node 111` не бачить `172.16.0.0/12`. Назвіть ОБИДВІ пропущені ланки!\n' +
        'Уточнення: Чому небезпечно бездумно ставити `Export Route Control` / `Shared Route Control` на `0.0.0.0/0` у `EXTEPG`?\n' +
        'Гостре заперечення: «Чому б не поставити `0.0.0.0/0` + `Permit Any` у `EXTEPG-CORP-WAN`, щоб не підтримувати списки префіксів?»',
      answer:
        'Стисла відповідь: `WAN-RTR-01` не отримує `10.101.1.0/24`, коли на `BD-WEB-101` забуто привʼязку `fvRsBDToOut` до `L3OUT-WAN-BGP`. А `Node 111` не бачить `172.16.0.0/12`, коли на `ALPHA-SPINE-101/102` не налаштовано `MP-BGP` Route Reflector! Недбалий `Export Route Control` на `0.0.0.0/0` відкриває транзит між двома L3Out.\n' +
        'Проста англійська (B1–B2): For an ACI L3Out to work end-to-end, two mandatory links are often missed: the Bridge Domain must explicitly link to the L3Out (`fvRsBDToOut`) to advertise internal subnets, and the Spines must act as BGP Route Reflectors so Border Leaves share external routes with compute leaves.\n' +
        'Старший рівень: Border Leaf передає зовнішні маршрути в `overlay-1` `MP-BGP` лише за наявності Spine `bgpRRNodePEp`. На вихід `BD-WEB-101` вимагає і `public`, і `fvRsBDToOut`. Прапорець `External Subnets` (`Import Security`) лише задає `sclass` для контрактів; додавання `Export Route Control` на `0.0.0.0/0` може перетворити фабрику на транзитний роутер.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show bgp process vrf overlay-1`, `show bgp ipv4 unicast vrf VRF-PROD` (`Node 111` vs `115`), `moquery -c fvRsBDToOut`.\n' +
        'Типові помилки: Забутий Spine `MP-BGP` RR; забутий `fvRsBDToOut`; плутанина між `Import Security` і `Route Control`.\n' +
        'Критерії оцінювання: 1 бал за `fvRsBDToOut`, 1 бал за Spine `MP-BGP` RR, 1 бал за різницю прапорців `ExtEPG`, 1 бал за захист від транзиту.'
    },
    {
      title: 'Panel 132 · Architektura L3Out, zakresy ExtEPG, eBGP/BFD i zapobieganie tranzytowi',
      roleTarget: 'Specjalista Krawędzi i Routingu ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-l3out-architecture-border-leaves',
        'aci5d3-l3out-extepg-classification-scopes',
        'aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd',
        'aci5d3-l3out-default-route-transit-prevention'
      ],
      brief:
        'Pytanie otwierające: Prześledź wszystkie zależności potrzebne, aby `EPG-WEB` (`10.101.1.0/24`) komunikował się z WAN (`172.16.0.0/12`) przez `L3OUT-WAN-BGP` (`ALPHA-BL-105/106`).\n' +
        'Scenariusz praktyczny: `eBGP Established` działa na `Node 115`, `Node 115` widzi `172.16.0.0/12`, `BD-WEB-101` ma flagę `public` i kontrakt jest podpięty — ale `WAN-RTR-01` nie dostaje `10.101.1.0/24`, a leaf `Node 111` nie widzi `172.16.0.0/12`. Wskaż OBA brakujące ogniwa!\n' +
        'Pytanie uzupełniające: Dlaczego bezmyślne zaznaczenie `Export Route Control` / `Shared Route Control` na `0.0.0.0/0` w `EXTEPG` jest groźne?\n' +
        'Trudna obiekcja: „Czemu nie wpisać `0.0.0.0/0` + `Permit Any` w `EXTEPG-CORP-WAN`, żeby nie utrzymywać list prefiksów?”',
      answer:
        'Zwięzła odpowiedź: `WAN-RTR-01` nie dostaje `10.101.1.0/24`, gdy w `BD-WEB-101` brakuje powiązania `fvRsBDToOut` z `L3OUT-WAN-BGP`. Natomiast `Node 111` nie widzi `172.16.0.0/12`, gdy `ALPHA-SPINE-101/102` nie mają roli Route Reflectora `MP-BGP`! Nieostrożne `Export Route Control` na `0.0.0.0/0` zamienia fabrykę w tranzyt między L3Outami.\n' +
        'Prosty angielski (B1–B2): For an ACI L3Out to work end-to-end, two mandatory links are often missed: the Bridge Domain must explicitly link to the L3Out (`fvRsBDToOut`) to advertise internal subnets, and the Spines must act as BGP Route Reflectors so Border Leaves share external routes with compute leaves.\n' +
        'Szczegóły Senior: Border Leaf rozgłasza trasy zewnętrzne do `overlay-1` `MP-BGP` wyłącznie przez Spine `bgpRRNodePEp`. Na wyjście `BD-WEB-101` wymaga zarówno `public`, jak i `fvRsBDToOut`. Flaga `External Subnets` (`Import Security`) służy jedynie klasyfikacji `sclass` dla kontraktów; dodanie `Export Route Control` dla `0.0.0.0/0` grozi niekontrolowanym tranzytem do innych L3Outów.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show bgp process vrf overlay-1`, `show bgp ipv4 unicast vrf VRF-PROD` (`Node 111` vs `115`), `moquery -c fvRsBDToOut`.\n' +
        'Typowe błędy: Brak Spine `MP-BGP` RR; brak `fvRsBDToOut`; mylenie `Import Security` z `Route Control`.\n' +
        'Kryteria oceny: 1 pkt za diagnozę braku `fvRsBDToOut`, 1 pkt za brak Spine `MP-BGP` RR, 1 pkt za rozróżnienie flag `ExtEPG`, 1 pkt za ochronę przed tranzytem.'
    }
  );

  // #133: Firewall Integration & Service Graph PBR
  regPanel(
    {
      id: 'aci-panel-133',
      title: 'Panel 133 · Stateful Firewall Integration, Service Graph PBR Symmetry & Health Tracking',
      roleTarget: 'ACI Security & Services Architect',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-firewall-routed-vs-service-graph',
        'aci5d3-svc-service-graph-pbr-mechanics',
        'aci5d3-svc-stateful-symmetry-pbr-clusters',
        'aci5d3-svc-palo-alto-fortinet-aci-patterns'
      ],
      brief:
        'Opening Question: Compare Un-Managed Service Graph PBR (`vnsSvcRedirectPol`) vs Conventional Routed `L3Out` Firewall Insertion (VRF Sandwich), and explain why Cisco recommends Un-Managed over Managed device packages in modern operations.\n' +
        'Practical Scenario: After enabling 1-Arm PBR to `FW-ALPHA-HA` (`10.10.250.10`), outbound client SYN hits the active firewall, the firewall routes it back toward ACI, and immediately `FW-ALPHA-HA` logs `tcp-non-syn` drops OR ACI drops return packets after HA failover. What are the top three causes?\n' +
        'Follow-up: Why MUST `IP Data-Plane Learning` be disabled on `BD-FW-TRANSIT` when using PBR?\n' +
        'Challenging Objection: "If `FW-ALPHA-HA` goes down, shouldn\'t PBR always fail-open (`bypass`) automatically so the business stays online?"',
      answer:
        'Concise Answer: Un-Managed PBR inserts firewalls selectively per contract without dual-VRF sprawl or APIC device-package lock-in. `tcp-non-syn` / HA drops stem from (1) asymmetric hashing across FW units, (2) missing `vnsRedirectHealthGroup` (`IP SLA`) or `GARP`/`ARP Flood` on `BD-FW-TRANSIT`, or (3) leaving `IP Data-Plane Learning` enabled on the Service BD! Fail-open vs fail-closed depends strictly on security compliance (`Fail-Closed` for untrusted WAN).\n' +
        'B1–B2 Simple English: Policy-Based Redirect (`PBR`) sends only selected contract traffic to a firewall, while a routed VRF sandwich sends all traffic between VRFs through the firewall. For PBR to work cleanly, we must disable IP Data-Plane Learning on the firewall transit Bridge Domain, use symmetric hashing, and monitor firewall health with IP SLA.\n' +
        'Senior Detail: On `BD-FW-TRANSIT` (`10.10.250.1/24`), `FW-ALPHA-HA` forwards packets bearing original client/server IPs (`10.101.1.x`, `172.16.x.x`)—if `IP Data-Plane Learning` stays enabled, the ACI leaf re-learns real workload IPs on the firewall port, causing endpoint-move/drop corruption! Furthermore, clustering/Active-Active firewalls require symmetric `sip-dip-proto` `Resilient Hashing` and matching forward/reverse PBR subjects, while Active/Standby HA pairs (`00:50:56:fa:01:10`) need `ARP Flooding` + `vnsRedirectHealthGroup` (`IP SLA`) so dead nodes leave the redirect pool. Whether to `Drop` (Fail-Closed) or `Bypass` (Fail-Open) on health failure is a risk-owner policy decision—never fail-open on external perimeter `EXTEPG-CORP-WAN`.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show service redir info`, `show zoning-rule` (`redirect` entries), `moquery -c fvBD` (`ipLearning`), and `FW-ALPHA-HA` `tcp-non-syn` counters.\n' +
        'Common Mistakes: Leaving `IP Data-Plane Learning` enabled on `BD-FW-TRANSIT`; omitting `IP SLA` health groups; using Managed device packages that fight SecOps Panorama/FortiManager; failing-open on perimeter WAN zones.\n' +
        'Evaluation Criteria: 1 pt for Un-Managed PBR vs Routed Sandwich, 1 pt for `IP Data-Plane Learning: disabled` explanation, 1 pt for symmetry/`IP SLA`/`GARP` triage, 1 pt for Fail-Closed vs Fail-Open governance.'
    },
    {
      title: 'Співбесіда 133 · Інтеграція фаєрволу, симетрія Service Graph PBR і моніторинг здоровʼя',
      roleTarget: 'Архітектор безпеки й сервісів ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-firewall-routed-vs-service-graph',
        'aci5d3-svc-service-graph-pbr-mechanics',
        'aci5d3-svc-stateful-symmetry-pbr-clusters',
        'aci5d3-svc-palo-alto-fortinet-aci-patterns'
      ],
      brief:
        'Вступне питання: Порівняйте Un-Managed Service Graph PBR із класичним Routed `L3Out` бутербродом VRF і поясніть, чому обирають Un-Managed замість Managed-пакетів.\n' +
        'Практичний сценарій: Після ввімкнення 1-Arm PBR на `FW-ALPHA-HA` (`10.10.250.10`) фаєрвол фіксує дропи `tcp-non-syn` або трафік зникає після failover HA. Назвіть 3 головні причини.\n' +
        'Уточнення: Чому на `BD-FW-TRANSIT` ОБОВʼЯЗКОВО вимикати `IP Data-Plane Learning`?\n' +
        'Гостре заперечення: «Якщо `FW-ALPHA-HA` впаде, хіба не краще завжди ставити fail-open (`bypass`), щоб бізнес не стояв?»',
      answer:
        'Стисла відповідь: Un-Managed PBR вибірково скеровує потоки без зайвих VRF і привʼязки до device package. Дропи `tcp-non-syn` / HA виникають через (1) несиметричне хешування, (2) відсутній `vnsRedirectHealthGroup` (`IP SLA`) або `ARP Flooding` при HA, або (3) увімкнений `IP Data-Plane Learning` на `BD-FW-TRANSIT`! Fail-open на периметрі WAN неприпустимий з міркувань безпеки.\n' +
        'Проста англійська (B1–B2): Policy-Based Redirect (`PBR`) sends only selected contract traffic to a firewall, while a routed VRF sandwich sends all traffic between VRFs through the firewall. For PBR to work cleanly, we must disable IP Data-Plane Learning on the firewall transit BD, use symmetric hashing, and monitor firewall health with IP SLA.\n' +
        'Старший рівень: Фаєрвол у PBR повертає пакети з реальними IP клієнтів/серверів — якщо `IP Data-Plane Learning` не вимкнено, лист ACI помилково переучує реальні IP на порт фаєрволу. Кластери вимагають `sip-dip-proto` хешування, а HA-пари — `IP SLA` та `ARP Flooding`. На периметрі `EXTEPG` при збої FW вмикають Fail-Closed.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show service redir info`, `show zoning-rule` (`redirect`), `moquery -c fvBD` (`ipLearning`), лічильники `tcp-non-syn`.\n' +
        'Типові помилки: Залишений `IP Data-Plane Learning` на `BD-FW-TRANSIT`; відсутній `IP SLA`; використання Managed-пакетів; fail-open на зовнішньому периметрі.\n' +
        'Критерії оцінювання: 1 бал за Un-Managed PBR vs Routed, 1 бал за `IP Data-Plane Learning`, 1 бал за симетрію/`IP SLA`/`GARP`, 1 бал за політику Fail-Closed.'
    },
    {
      title: 'Panel 133 · Integracja Firewalla, symetria Service Graph PBR i Health Tracking',
      roleTarget: 'Architekt Bezpieczeństwa i Usług ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-firewall-routed-vs-service-graph',
        'aci5d3-svc-service-graph-pbr-mechanics',
        'aci5d3-svc-stateful-symmetry-pbr-clusters',
        'aci5d3-svc-palo-alto-fortinet-aci-patterns'
      ],
      brief:
        'Pytanie otwierające: Porównaj Un-Managed Service Graph PBR z klasycznym Routed `L3Out` (kanapka VRF) i wyjaśnij przewagę trybu Un-Managed nad Managed device packages.\n' +
        'Scenariusz praktyczny: Po uruchomieniu 1-Arm PBR do `FW-ALPHA-HA` (`10.10.250.10`) firewall notuje dropy `tcp-non-syn` albo ruch ginie po przełączeniu HA. Wymień 3 główne przyczyny.\n' +
        'Pytanie uzupełniające: Dlaczego na `BD-FW-TRANSIT` TRZEBA wyłączyć `IP Data-Plane Learning`?\n' +
        'Trudna obiekcja: „Gdy `FW-ALPHA-HA` padnie, czy PBR nie powinien zawsze działać w trybie fail-open (`bypass`), żeby biznes nie stanął?”',
      answer:
        'Zwięzła odpowiedź: Un-Managed PBR kieruje wybrane kontrakty bez mnożenia VRF-ów i uzależnienia od device package. Dropy `tcp-non-syn` / HA wynikają z (1) niesymetrycznego haszowania, (2) braku `vnsRedirectHealthGroup` (`IP SLA`) lub `ARP Flooding` przy HA albo (3) włączonego `IP Data-Plane Learning` na `BD-FW-TRANSIT`! Na brzegu WAN fail-open łamie bezpieczeństwo — stosuje się Fail-Closed.\n' +
        'Prosty angielski (B1–B2): Policy-Based Redirect (`PBR`) sends only selected contract traffic to a firewall, while a routed VRF sandwich sends all traffic between VRFs through the firewall. For PBR to work cleanly, we must disable IP Data-Plane Learning on the firewall transit BD, use symmetric hashing, and monitor firewall health with IP SLA.\n' +
        'Szczegóły Senior: Firewall w PBR zwraca pakiety z oryginalnymi IP klientów/serwerów — jeśli `IP Data-Plane Learning` działa, leaf uczy się ich na porcie FW i psuje ruch. Klastry wymagają haszowania `sip-dip-proto`, a pary HA — `IP SLA` i `ARP Flooding`. Strefy zewnętrzne `EXTEPG` wymagają Fail-Closed.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show service redir info`, `show zoning-rule` (`redirect`), `moquery -c fvBD` (`ipLearning`), liczniki `tcp-non-syn`.\n' +
        'Typowe błędy: Włączone `IP Data-Plane Learning` na `BD-FW-TRANSIT`; brak `IP SLA`; użycie pakietów Managed; fail-open na strefie WAN.\n' +
        'Kryteria oceny: 1 pkt za Un-Managed PBR vs Routed, 1 pkt za `IP Data-Plane Learning`, 1 pkt za symetrię/`IP SLA`/`GARP`, 1 pkt za decyzję Fail-Closed.'
    }
  );

  // #134: VMware Integration & Mobility
  regPanel(
    {
      id: 'aci-panel-134',
      title: 'Panel 134 · VMware VMM Integration, Port-Group Immediacy, Teaming & vMotion',
      roleTarget: 'ACI Compute & Virtualization Engineer',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-vmware-vmm-domain-integration',
        'aci5d3-svc-vmm-vlan-portgroup-resolution',
        'aci5d3-svc-esxi-uplinks-teaming-mobility',
        'aci5d3-svc-phys-vs-vmm-domain-tradeoffs'
      ],
      brief:
        'Opening Question: Explain how APIC coordinates with `VCENTER-ALPHA-01` (`VMM-DOM-VMWARE` + `VP-VMM-DYN`) to push dynamic VLAN port-groups, and contrast `Resolution Immediacy`: `On-Demand`, `Immediate`, and `Pre-Provision`.\n' +
        'Practical Scenario: You attach `VMM-DOM-VMWARE` to `EPG-APP` with `Resolution Immediacy: Immediate`, APIC creates the port-group in vCenter, a VM is powered on inside it—yet `show vlan extended` on `Node 111` shows NO dynamic `vlan-110x` deployed on `Eth1/20`. What failed?\n' +
        'Follow-up: When an ESXi host migrates a VM via `vMotion` from `Node 111/112` to `Node 113/114`, what updates leaf and Spine `COOP` tables immediately?\n' +
        'Challenging Objection: "Why keep `VCENTER-ALPHA-01` and ESXi `vmk0` on `PHYS-DOM-PROD` instead of putting 100% of ESXi port-groups into `VMM-DOM-VMWARE`?"',
      answer:
        'Concise Answer: `On-Demand` pushes VLANs only when a VM powers on AND `LLDP`/`CDP` detects the host; `Immediate` pushes whenever `LLDP`/`CDP` sees the ESXi host; `Pre-Provision` pushes to all `AEP` ports regardless of `LLDP`. Missing `vlan-110x` under `Immediate` almost always means `LLDP`/`CDP` mismatch (disabled on DVS/IPG or mismatched vmnic discovery) or missing `AEP-VMWARE-ESX` link! Keeping `VCENTER-ALPHA-01` on `PHYS-DOM` prevents cold-boot circular dependency.\n' +
        'B1–B2 Simple English: With VMM integration, APIC automatically builds VMware DVS port-groups and assigns dynamic VLANs. In `Immediate` mode, ACI needs LLDP or CDP to see which ESXi host plugs into which leaf port before programming the VLAN. Also, we always keep vCenter itself on a static Physical Domain so a reboot never breaks vCenter\'s own network.\n' +
        'Senior Detail: `LLDP` must be enabled on BOTH `IPG-VPC-ESX-LACP` (`Tx/Rx`) AND the VMware DVS (`Listen/Advertise`) so APIC correlates `compHost` pNICs to `Node 111/112` `Eth1/20-21`—otherwise `On-Demand` and `Immediate` never trigger leaf `vlan-110x` programming (`Pre-Provision` bypasses LLDP at the cost of higher leaf VLAN consumption). During `vMotion`, ESXi emits `RARP`/gratuitous ARP frames on the destination `Node 113/114`, updating local `EPM` and Spine `COOP` (`bounce entry` clears old `Node 111/112` path). If `VCENTER-ALPHA-01` lived inside `VMM-DOM`, a full-rack power loss could prevent vCenter from coming up to manage the DVS.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show lldp neighbors` on `Eth1/20-21`, `moquery -c compHv` / `compRsAdj`, `show vlan extended`, and `show endpoint` post-vMotion.\n' +
        'Common Mistakes: Disabling LLDP/CDP while using `On-Demand` or `Immediate`; placing `VCENTER-ALPHA-01` inside a `VMM-DOM` port-group; mismatching `LACP Active` ACI IPG with non-LACP ESXi teaming.\n' +
        'Evaluation Criteria: 1 pt for `On-Demand`/`Immediate`/`Pre-Provision` accuracy, 1 pt for `LLDP`/`AEP` missing-VLAN diagnosis, 1 pt for `RARP`/`GARP` `vMotion` `COOP` sequence, 1 pt for `VCENTER-ALPHA-01` bootstrap separation.'
    },
    {
      title: 'Співбесіда 134 · Інтеграція VMware VMM, Immediacy порт-груп, тімінг і vMotion',
      roleTarget: 'Інженер віртуалізації й обчислень ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-vmware-vmm-domain-integration',
        'aci5d3-svc-vmm-vlan-portgroup-resolution',
        'aci5d3-svc-esxi-uplinks-teaming-mobility',
        'aci5d3-svc-phys-vs-vmm-domain-tradeoffs'
      ],
      brief:
        'Вступне питання: Поясніть взаємодію APIC із `VCENTER-ALPHA-01` (`VMM-DOM-VMWARE` + `VP-VMM-DYN`) та порівняйте `Resolution Immediacy`: `On-Demand`, `Immediate` і `Pre-Provision`.\n' +
        'Практичний сценарій: `EPG-APP` підключено до `VMM-DOM-VMWARE` (`Immediate`), порт-група у vCenter є, ВМ увімкнена — але `show vlan extended` на `Node 111` не показує `vlan-110x` на `Eth1/20`. Що зламалося?\n' +
        'Уточнення: Що миттєво оновлює `EPM` і `COOP` при живому `vMotion` ВМ із `Node 111/112` на `Node 113/114`?\n' +
        'Гостре заперечення: «Навіщо тримати `VCENTER-ALPHA-01` та ESXi `vmk0` у `PHYS-DOM-PROD`, а не перевести все 100% у `VMM-DOM-VMWARE`?»',
      answer:
        'Стисла відповідь: `On-Demand` і `Immediate` програмують VLAN лише коли `LLDP`/`CDP` бачить хост ESXi (`Pre-Provision` штовхає на всі порти `AEP`). Відсутній `vlan-110x` при `Immediate` майже завжди означає збій `LLDP`/`CDP` або відсутній звʼязок в `AEP-VMWARE-ESX`. `VCENTER-ALPHA-01` лишається у `PHYS-DOM`, щоб не втратити власну мережу після повного перезапуску.\n' +
        'Проста англійська (B1–B2): With VMM integration, APIC builds VMware DVS port-groups automatically. In `Immediate` mode, ACI needs LLDP or CDP to match each ESXi host to a leaf port before deploying the VLAN. We keep vCenter itself on a static Physical Domain so a cold reboot never breaks vCenter connectivity.\n' +
        'Старший рівень: `LLDP` має працювати з обох боків (`IPG-VPC-ESX-LACP` і VMware DVS), інакше APIC не зіставить `compHv` із `Eth1/20-21`. Під час `vMotion` ESXi шле `RARP`/`GARP` на `Node 113/114`, миттєво оновлюючи `EPM` і `COOP` (`bounce entry`).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show lldp neighbors`, `moquery -c compHv`, `show vlan extended`, `show endpoint` після `vMotion`.\n' +
        'Типові помилки: Вимкнений LLDP при `Immediate`/`On-Demand`; розміщення `VCENTER-ALPHA-01` у `VMM-DOM`; невідповідність `LACP` між IPG і DVS.\n' +
        'Критерії оцінювання: 1 бал за `On-Demand`/`Immediate`/`Pre-Provision`, 1 бал за діагноз `LLDP`/`AEP`, 1 бал за `RARP`/`COOP` при `vMotion`, 1 бал за `PHYS-DOM` для vCenter.'
    },
    {
      title: 'Panel 134 · Integracja VMware VMM, Immediacy grup portów, teaming i vMotion',
      roleTarget: 'Inżynier Wirtualizacji i Compute ACI',
      totalDurationMin: 12,
      topics: [
        'aci5d3-svc-vmware-vmm-domain-integration',
        'aci5d3-svc-vmm-vlan-portgroup-resolution',
        'aci5d3-svc-esxi-uplinks-teaming-mobility',
        'aci5d3-svc-phys-vs-vmm-domain-tradeoffs'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij współpracę APIC z `VCENTER-ALPHA-01` (`VMM-DOM-VMWARE` + `VP-VMM-DYN`) oraz porównaj `Resolution Immediacy`: `On-Demand`, `Immediate` i `Pre-Provision`.\n' +
        'Scenariusz praktyczny: `EPG-APP` ma przypiętą `VMM-DOM-VMWARE` (`Immediate`), grupa portów w vCenter istnieje, VM działa — lecz `show vlan extended` na `Node 111` nie ma `vlan-110x` na `Eth1/20`. Co zawiodło?\n' +
        'Pytanie uzupełniające: Co natychmiast aktualizuje tablice `EPM` i `COOP` podczas `vMotion` z `Node 111/112` na `Node 113/114`?\n' +
        'Trudna obiekcja: „Dlaczego zostawiać `VCENTER-ALPHA-01` i ESXi `vmk0` w `PHYS-DOM-PROD` zamiast wrzucić 100% grup portów ESXi do `VMM-DOM-VMWARE`?”',
      answer:
        'Zwięzła odpowiedź: `On-Demand` i `Immediate` programują VLAN dopiero wtedy, gdy `LLDP`/`CDP` wykryje hosta ESXi (`Pre-Provision` pcha na wszystkie porty `AEP`). Brak `vlan-110x` w trybie `Immediate` niemal zawsze oznacza brak sąsiedztwa `LLDP`/`CDP` lub brakujący link w `AEP-VMWARE-ESX`. `VCENTER-ALPHA-01` zostaje w `PHYS-DOM`, aby uniknąć blokady własnego startu po awarii zasilania.\n' +
        'Prosty angielski (B1–B2): With VMM integration, APIC builds VMware DVS port-groups automatically. In `Immediate` mode, ACI needs LLDP or CDP to match each ESXi host to a leaf port before deploying the VLAN. We keep vCenter itself on a static Physical Domain so a cold reboot never breaks vCenter connectivity.\n' +
        'Szczegóły Senior: `LLDP` musi być włączone po obu stronach (`IPG-VPC-ESX-LACP` i VMware DVS), inaczej APIC nie powiąże `compHv` z `Eth1/20-21`. Podczas `vMotion` ESXi wysyła `RARP`/`GARP` na `Node 113/114`, aktualizując lokalne `EPM` i `COOP` (`bounce entry`).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show lldp neighbors`, `moquery -c compHv`, `show vlan extended`, `show endpoint` po `vMotion`.\n' +
        'Typowe błędy: Wyłączone LLDP przy `Immediate`/`On-Demand`; umieszczenie `VCENTER-ALPHA-01` w `VMM-DOM`; rozjazd `LACP` między IPG a DVS.\n' +
        'Kryteria oceny: 1 pkt za `On-Demand`/`Immediate`/`Pre-Provision`, 1 pkt za diagnozę `LLDP`/`AEP`, 1 pkt za `RARP`/`COOP` przy `vMotion`, 1 pkt za separację bootstrapu vCenter.'
    }
  );

  // #135: Multi-Pod, Multi-Site & NDO
  regPanel(
    {
      id: 'aci-panel-135',
      title: 'Panel 135 · ACI Multi-Pod (`IPN`/`PIM BiDir`) vs Multi-Site (`ISN`/`NDO`) & DR Sequencing',
      roleTarget: 'Principal ACI Multi-Site Architect',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ms-singlepod-vs-multipod-vs-multisite',
        'aci5d3-ms-multipod-architecture-ipn',
        'aci5d3-ms-multisite-architecture-isn-ndo',
        'aci5d3-ms-disaster-recovery-failover-sequencing'
      ],
      brief:
        'Opening Question: Contrast **ACI Multi-Pod** and **ACI Multi-Site (`NDO`)** across APIC quorum, `IPN` vs `ISN` underlay protocols, BUM handling, and fault-domain boundaries.\n' +
        'Practical Scenario: EuroForge wants to add `DR-GAMMA` `680 km` away (`~11 ms` RTT) where carrier WAN circuits support `OSPF` + `MTU 9216B`, but the carrier refuses `PIM BiDir` multicast across the WAN. Can you run Multi-Pod, or must you run Multi-Site—and how do `O-UTEP`, `M-TEP`, and `Shadow EPG` work?\n' +
        'Follow-up: During a `DC-ALPHA` -> `DR-GAMMA` failover drill, why must storage replication promotion and DNS/BGP shifting stay strictly ordered?\n' +
        'Challenging Objection: "If `NDO` can orchestrate policies across all 3 sites, why not stretch every single Bridge Domain L2 across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` for effortless active-active everywhere?"',
      answer:
        'Concise Answer: **Multi-Pod** uses ONE APIC cluster + `IPN` requiring `OSPF` + `DHCP Relay` + `PIM BiDir` (`<= 50 ms` RTT, shared policy fault domain). **Multi-Site (`NDO`)** runs independent APIC clusters per site over a unicast-only `ISN` (`OSPF` + `MP-BGP EVPN`, head-end replication via `M-TEP`, `O-UTEP` unicast, `Shadow EPG` `pcTag` translation)—making Multi-Site mandatory when WAN blocks `PIM BiDir` or requires site fault isolation! Never stretch every BD across `680 km` because stretched BUM/ARP/egress tromboning degrades resiliency.\n' +
        'B1–B2 Simple English: Multi-Pod uses one APIC cluster across nearby buildings and needs PIM BiDir multicast in the IPN network. Multi-Site uses separate APIC clusters managed by NDO over a normal routed ISN without WAN multicast, keeping failures isolated to one site. We only stretch Layer 2 where strictly needed and coordinate storage, BGP, and DNS carefully during DR failover.\n' +
        'Senior Detail: Without `PIM BiDir` on carrier WAN, Multi-Pod cannot deliver `GIPo 225.0.0.0/15` BUM traffic (`Pod 2` Spine/Leaf discovery and flooding break). Multi-Site eliminates WAN multicast via Spine `M-TEP` head-end unicast replication and isolates `APIC` control planes (`Site 1/2/3`). Across sites, `NDO-CLUSTER-01` (`10.250.0.50`) deploys local `pcTag`s and creates `Shadow EPG` objects (`Shadow` `pcTag` translation inside `MP-BGP EVPN` / Spine hardware) so `VRF-PROD` contracts remain enforced across sites. DR failover sequences (1) quiesce/promote async storage (`5-min RPO` honesty), (2) shift site-local `L3OUT-WAN-BGP` prefixes / GSLB DNS to `DR-GAMMA` (`anti-trombone`), and (3) verify `Shadow` contract hits + silent standby ARP probes.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `df-bit 9150` across `ISN`, `show bgp l2vpn evpn` (`O-UTEP`/`M-TEP` Spine peers), `NDO` schema `Deploy` validation, and `VRF-DR-TEST` failover test logs.\n' +
        'Common Mistakes: Trying to run Multi-Pod without `PIM BiDir` or `DHCP Relay`; stretching all BDs `680 km` causing L2/egress tromboning; ignoring `NDO` template drift before `Deploy`; flipping BGP before storage promotion.\n' +
        'Evaluation Criteria: 1 pt for Multi-Pod (`IPN`/`PIM BiDir`/`1 APIC`) vs Multi-Site (`ISN`/`Head-End`/`NDO`) contrast, 1 pt for `O-UTEP`/`M-TEP`/`Shadow EPG` accuracy, 1 pt for Storage->BGP/DNS->Contract DR order, 1 pt for rejecting blanket `680 km` L2 stretch.'
    },
    {
      title: 'Співбесіда 135 · ACI Multi-Pod (`IPN`/`PIM BiDir`) проти Multi-Site (`ISN`/`NDO`) і сценарій DR',
      roleTarget: 'Головний архітектор Multi-Site ACI',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ms-singlepod-vs-multipod-vs-multisite',
        'aci5d3-ms-multipod-architecture-ipn',
        'aci5d3-ms-multisite-architecture-isn-ndo',
        'aci5d3-ms-disaster-recovery-failover-sequencing'
      ],
      brief:
        'Вступне питання: Порівняйте **ACI Multi-Pod** та **ACI Multi-Site (`NDO`)** за кворумом APIC, протоколами `IPN`/`ISN`, роботою з BUM і доменами відмов.\n' +
        'Практичний сценарій: EuroForge додає `DR-GAMMA` за `680 км`, де WAN пропускає `OSPF` і `MTU 9216B`, але оператор забороняє `PIM BiDir`. Чи підійде Multi-Pod, чи потрібен Multi-Site, і як працюють `O-UTEP`, `M-TEP` і `Shadow EPG`?\n' +
        'Уточнення: Чому при перемиканні DR `DC-ALPHA` -> `DR-GAMMA` порядок промоції СЗД і зсуву BGP/DNS суворо фіксований?\n' +
        'Гостре заперечення: «Якщо `NDO` керує всіма 3 сайтами, чому б не розтягнути L2 усіх Bridge Domain між ними для повного active-active?»',
      answer:
        'Стисла відповідь: **Multi-Pod** має ОДИН кластер APIC і `IPN` із обовʼязковим `PIM BiDir` + `DHCP Relay`. **Multi-Site (`NDO`)** дає незалежні кластери APIC на кожен сайт через чистий unicast `ISN` (`O-UTEP` unicast, `M-TEP` head-end replication для BUM, `Shadow EPG` для трансляції `pcTag`) — тож без `PIM BiDir` потрібен саме Multi-Site! Розтягнення всіх BD на `680 км` руйнує ізоляцію й провокує тромбон.\n' +
        'Проста англійська (B1–B2): Multi-Pod uses one APIC cluster across nearby sites and requires PIM BiDir multicast in the IPN. Multi-Site uses separate APIC clusters managed by NDO over a normal routed ISN without WAN multicast, keeping failures isolated. We stretch L2 only where needed and order storage, BGP, and DNS carefully in DR.\n' +
        'Старший рівень: Без `PIM BiDir` Multi-Pod не доставить `GIPo 225.0.0.0/15`. У Multi-Site `NDO-CLUSTER-01` (`10.250.0.50`) транслює контракти через `Shadow EPG` `pcTag`. Послідовність DR: (1) промоція репліки СЗД (`5-хв RPO`), (2) переключення `L3OUT-WAN-BGP`/GSLB без тромбону, (3) перевірка `Shadow` контрактів.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `df-bit 9150` по `ISN`, `show bgp l2vpn evpn` (`O-UTEP`/`M-TEP`), валідація `NDO Deploy`.\n' +
        'Типові помилки: Спроба Multi-Pod без `PIM BiDir`/`DHCP Relay`; глобальний L2-стретч на `680 км`; перемикання BGP до готовності СЗД.\n' +
        'Критерії оцінювання: 1 бал за Multi-Pod vs Multi-Site, 1 бал за `O-UTEP`/`M-TEP`/`Shadow EPG`, 1 бал за порядок DR, 1 бал за відмову від суцільного L2-стретчу.'
    },
    {
      title: 'Panel 135 · ACI Multi-Pod (`IPN`/`PIM BiDir`) vs Multi-Site (`ISN`/`NDO`) i sekwencja DR',
      roleTarget: 'Główny Architekt Multi-Site ACI',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ms-singlepod-vs-multipod-vs-multisite',
        'aci5d3-ms-multipod-architecture-ipn',
        'aci5d3-ms-multisite-architecture-isn-ndo',
        'aci5d3-ms-disaster-recovery-failover-sequencing'
      ],
      brief:
        'Pytanie otwierające: Porównaj **ACI Multi-Pod** i **ACI Multi-Site (`NDO`)** pod kątem kworum APIC, wymagań `IPN` vs `ISN`, obsługi BUM oraz domen awarii.\n' +
        'Scenariusz praktyczny: EuroForge dołącza `DR-GAMMA` odległe o `680 km`, gdzie WAN wspiera `OSPF` i `MTU 9216B`, ale operator blokuje `PIM BiDir`. Multi-Pod czy Multi-Site — i jak działają `O-UTEP`, `M-TEP` oraz `Shadow EPG`?\n' +
        'Pytanie uzupełniające: Dlaczego przy failoverze DR `DC-ALPHA` -> `DR-GAMMA` kolejność promocji macierzy i zmiany BGP/DNS musi być ściśle zachowana?\n' +
        'Trudna obiekcja: „Skoro `NDO` zarządza wszystkimi 3 ośrodkami, czemu nie rozciągnąć L2 każdego Bridge Domain między nimi dla łatwego active-active?”',
      answer:
        'Zwięzła odpowiedź: **Multi-Pod** to JEDEN klaster APIC i `IPN` wymagający `PIM BiDir` + `DHCP Relay`. **Multi-Site (`NDO`)** daje niezależne klastry APIC w każdym ośrodku przez czysto unicastowy `ISN` (`O-UTEP` unicast, `M-TEP` head-end replication dla BUM, `Shadow EPG` tłumaczący `pcTag`) — więc brak `PIM BiDir` wymusza Multi-Site! Rozciąganie wszystkich BD na `680 km` niszczy izolację i tworzy tromboning.\n' +
        'Prosty angielski (B1–B2): Multi-Pod uses one APIC cluster across nearby sites and requires PIM BiDir multicast in the IPN. Multi-Site uses separate APIC clusters managed by NDO over a normal routed ISN without WAN multicast, keeping failures isolated. We stretch L2 only where needed and order storage, BGP, and DNS carefully in DR.\n' +
        'Szczegóły Senior: Bez `PIM BiDir` Multi-Pod nie obsłuży multicastu `GIPo 225.0.0.0/15`. W Multi-Site `NDO-CLUSTER-01` (`10.250.0.50`) utrzymuje kontrakty przez `Shadow EPG` `pcTag`. Kolejność DR: (1) promocja storage (`RPO 5 min`), (2) przełączenie `L3OUT-WAN-BGP`/GSLB bez tromboningu, (3) weryfikacja kontraktów `Shadow`.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `df-bit 9150` przez `ISN`, `show bgp l2vpn evpn` (`O-UTEP`/`M-TEP`), walidacja `NDO Deploy`.\n' +
        'Typowe błędy: Próba Multi-Pod bez `PIM BiDir`/`DHCP Relay`; rozciąganie L2 wszystkich BD na `680 km`; przełączenie BGP przed promocją macierzy.\n' +
        'Kryteria oceny: 1 pkt za Multi-Pod vs Multi-Site, 1 pkt za `O-UTEP`/`M-TEP`/`Shadow EPG`, 1 pkt za kolejność DR, 1 pkt za odrzucenie pełnego rozciągania L2.'
    }
  );

  // #136: Troubleshooting & Incident Leadership
  regPanel(
    {
      id: 'aci-panel-136',
      title: 'Panel 136 · ACI Fault Lifecycle, Hardware/TCAM Triage, Routing/EP Triage & APIC Recovery',
      roleTarget: 'Senior ACI Incident Commander',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ops-fault-lifecycle-interpretation',
        'aci5d3-ops-interface-hardware-tcam-tshoot',
        'aci5d3-ops-endpoint-policy-routing-triage',
        'aci5d3-ops-apic-cluster-health-acidbg-recovery'
      ],
      brief:
        'Opening Question: Walk through the ACI fault lifecycle (`soaking` -> `raised` -> `retaining` -> `cleared`) and how you structure a P1 incident triage when users report "the app is unreachable inside ACI".\n' +
        'Practical Scenario: Immediately after deploying a large automated `Terraform` contract push, `EPG-WEB` -> `EPG-APP` drops silently, `APIC-ALPHA-02` reports `dataLayer` convergence issues, and `Node 111` raises a `TCAM` / `policy-mgr` deployment fault. How do you triage and contain the P1 in the first 10 minutes?\n' +
        'Follow-up: How do you separate a physical/interface drop, an endpoint-learning miss (`EPM`/`COOP`), a missing route (`MP-BGP`), and a contract `zoning-rule` drop using exact leaf CLI verification?\n' +
        'Challenging Objection: "Why inspect `leaf` ASIC/CLI state (`show zoning-rule`, `elam`, `ftriage`) at all—shouldn\'t APIC GUI Health Scores tell us everything?"',
      answer:
        'Concise Answer: Triage P1s cleanly in four layers: (1) Control plane (`acidiag avread` + recent `aaaModLR` / `configSnapshot` diff to contain bad Terraform push), (2) Interface/Access (`F0467`/`F1426`, `show vlan extended`), (3) Endpoint/Routing (`show endpoint`, `show ip route vrf`), and (4) Policy/TCAM (`show zoning-rule`, `actrlRule` drops, `show system internal policy-mgr stats`). APIC GUI Health Scores lag or miss hardware-only ASIC/TCAM exhaustions, making leaf CLI + `ftriage`/`elam` indispensable.\n' +
        'B1–B2 Simple English: During a major ACI outage, we check recent changes first, then verify ports, endpoint learning, routing tables, and contract rules in hardware. APIC Health Scores are useful, but they can miss hardware TCAM exhaustion or silent packet drops, so we always verify directly on the leaf switches.\n' +
        'Senior Detail: Fault lifecycle (`soaking` filters transient blips before `raised`; `retaining` holds cleared faults briefly for audit visibility) helps distinguish active causes (`flt*` `raised`) from historical noise. In the P1 scenario, check `aaaModLR` for the Terraform push, inspect `Node 111` TCAM capacity (`show system internal policy-mgr stats` / `show platform internal hal` or `policy-cam`), and roll back the offending contract/Terraform PR via `configSnapshot` (or PR revert) to restore TCAM headroom. If `APIC-ALPHA-02` shows `dataLayer` / `shard` divergence, inspect `acidiag avread` + `acidbg` cluster checks and involve Cisco TAC before destructive `acidiag db_reset` actions. Leaf `ftriage` / `elam` proves conclusively whether packets drop at ingress `sclass`, missing `COOP` route, or `actrlRule` implicit drop.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): `acidiag avread`, `moquery -c aaaModLR`, `show zoning-rule scope <vni>`, `show endpoint`, and `ftriage` / `elam` drop-reason output.\n' +
        'Common Mistakes: Rebooting APICs blindly during a data-plane drop; blaming endpoints before checking TCAM exhaustion faults; running destructive `acidiag` recovery commands without TAC escalation.\n' +
        'Evaluation Criteria: 1 pt for fault lifecycle (`soaking`/`raised`/`retaining`), 1 pt for 10-minute `aaaModLR`+TCAM containment, 1 pt for 4-layer CLI isolation (`port -> EPM -> RIB -> zoning-rule`), 1 pt for safe `APIC` shard/TAC discipline.'
    },
    {
      title: 'Співбесіда 136 · Життєвий цикл фолтів, тріаж заліза/TCAM, маршрутизації та відновлення APIC',
      roleTarget: 'Старший командир інцидентів ACI',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ops-fault-lifecycle-interpretation',
        'aci5d3-ops-interface-hardware-tcam-tshoot',
        'aci5d3-ops-endpoint-policy-routing-triage',
        'aci5d3-ops-apic-cluster-health-acidbg-recovery'
      ],
      brief:
        'Вступне питання: Опишіть життєвий цикл фолту в ACI (`soaking` -> `raised` -> `retaining` -> `cleared`) і структуру тріажу P1, коли «застосунок недоступний».\n' +
        'Практичний сценарій: Після великого автоматизованого `Terraform`-деплою контрактів зникає `EPG-WEB` -> `EPG-APP`, `APIC-ALPHA-02` показує розбіжність `dataLayer`, а `Node 111` видає фолт `TCAM`/`policy-mgr`. Ваші дії за перші 10 хвилин?\n' +
        'Уточнення: Як на CLI листа швидко розрізнити падіння порту, промах `EPM`/`COOP`, відсутній маршрут і дроп контракту `zoning-rule`?\n' +
        'Гостре заперечення: «Навіщо дивитися CLI листів (`show zoning-rule`, `ftriage`, `elam`), якщо в APIC є Health Scores?»',
      answer:
        'Стисла відповідь: Розбираємо P1 по 4 рівнях: (1) Control plane (`acidiag avread` + `aaaModLR` для локалізації поганого Terraform-деплою й відкату через `configSnapshot`), (2) Інтерфейси (`F0467`, `show vlan extended`), (3) Endpoint/RIB (`show endpoint`, `show ip route vrf`), (4) Політика/TCAM (`show zoning-rule`, `actrlRule`, `policy-mgr stats`). Health Scores не бачать переповнення TCAM чи тихих ASIC-дропів, тож CLI й `ftriage`/`elam` незамінні.\n' +
        'Проста англійська (B1–B2): During a major ACI outage, we check recent changes first, then verify ports, endpoint learning, routing tables, and contract rules in hardware. APIC Health Scores can miss hardware TCAM exhaustion or silent packet drops, so we always verify directly on the leaf switches.\n' +
        'Старший рівень: Фаза `soaking` відсіює короткі сплески, `retaining` тримає історію після `cleared`. При переповненні TCAM відкочуємо надмірний контракт/PR, а при проблемах шардування `dataLayer` на `APIC-ALPHA-02` діагностуємо `acidiag avread`/`acidbg` і залучаємо Cisco TAC перед будь-яким скиданням бази.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `acidiag avread`, `moquery -c aaaModLR`, `show zoning-rule`, `show endpoint`, `ftriage`/`elam`.\n' +
        'Типові помилки: Сліпий ребут APIC при проблемі data-plane; ігнорування TCAM-фолтів; руйнівні команди `acidiag` без TAC.\n' +
        'Критерії оцінювання: 1 бал за цикл фолтів, 1 бал за локалізацію Terraform+TCAM, 1 бал за 4-рівневий CLI-тріаж, 1 бал за безпечну роботу з кворумом APIC.'
    },
    {
      title: 'Panel 136 · Cykl życia faultów, triaż sprzętu/TCAM, routingu i odzyskiwanie APIC',
      roleTarget: 'Starszy Dowódca Incydentów ACI',
      totalDurationMin: 13,
      topics: [
        'aci5d3-ops-fault-lifecycle-interpretation',
        'aci5d3-ops-interface-hardware-tcam-tshoot',
        'aci5d3-ops-endpoint-policy-routing-triage',
        'aci5d3-ops-apic-cluster-health-acidbg-recovery'
      ],
      brief:
        'Pytanie otwierające: Opisz cykl życia faultu w ACI (`soaking` -> `raised` -> `retaining` -> `cleared`) oraz strukturę triażu P1 przy zgłoszeniu „aplikacja nie działa w ACI”.\n' +
        'Scenariusz praktyczny: Zaraz po dużym wdrożeniu kontraktów z `Terraform` ruch `EPG-WEB` -> `EPG-APP` cicho znika, `APIC-ALPHA-02` zgłasza problem konwergencji `dataLayer`, a `Node 111` podnosi fault `TCAM`/`policy-mgr`. Co robisz w pierwszych 10 minutach?\n' +
        'Pytanie uzupełniające: Jak na CLI leafa szybko odróżnić problem portu, brak wpisu `EPM`/`COOP`, brak trasy i drop kontraktu `zoning-rule`?\n' +
        'Trudna obiekcja: „Po co sprawdzać CLI leafów (`show zoning-rule`, `ftriage`, `elam`), skoro APIC GUI ma wskaźniki Health Scores?”',
      answer:
        'Zwięzła odpowiedź: P1 diagnozujemy w 4 warstwach: (1) Control-Plane (`acidiag avread` + `aaaModLR` i cofnięcie błędnego wdrożenia Terraform przez `configSnapshot`), (2) Porty/Dostęp (`F0467`, `show vlan extended`), (3) Endpointy/RIB (`show endpoint`, `show ip route vrf`), (4) Polityka/TCAM (`show zoning-rule`, `actrlRule`, `policy-mgr stats`). Health Scores nie widzą wyczerpania TCAM ani cichych dropów w ASIC, dlatego CLI i `ftriage`/`elam` są kluczowe.\n' +
        'Prosty angielski (B1–B2): During a major ACI outage, we check recent changes first, then verify ports, endpoint learning, routing tables, and contract rules in hardware. APIC Health Scores can miss hardware TCAM exhaustion or silent packet drops, so we always verify directly on the leaf switches.\n' +
        'Szczegóły Senior: Stan `soaking` tłumi krótkie wahania przed `raised`, a `retaining` utrzymuje wpis audytowy po `cleared`. Przy przepełnieniu TCAM wycofujemy nadmiarowy kontrakt, a przy rozbieżności shardów `dataLayer` na `APIC-ALPHA-02` sprawdzamy `acidiag avread`/`acidbg` i eskalujemy do Cisco TAC przed jakimkolwiek resetem bazy.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `acidiag avread`, `moquery -c aaaModLR`, `show zoning-rule`, `show endpoint`, `ftriage`/`elam`.\n' +
        'Typowe błędy: Ślepy restart APIC przy awarii Data-Plane; pomijanie faultów TCAM; destrukcyjne komendy `acidiag` bez konsultacji TAC.\n' +
        'Kryteria oceny: 1 pkt za cykl faultów, 1 pkt za opanowanie Terraform+TCAM, 1 pkt za 4-warstwowy triaż CLI, 1 pkt za dyscyplinę APIC/TAC.'
    }
  );

  // #137: Senior ACI Architect Final Interview
  regPanel(
    {
      id: 'aci-panel-137',
      title: 'Panel 137 · Senior ACI Architect Final Board: Fabric Choice, Silent Drops, L3Out Asymmetry & Honest Defense',
      roleTarget: 'Principal / Senior Cisco ACI Architect',
      totalDurationMin: 14,
      topics: [
        'aci5d3-arch-aci-vs-nxos-sda-catc',
        'aci5d3-con-troubleshooting-silent-drops',
        'aci5d3-l3out-tshoot-classification-asymmetry',
        'aci5d3-ops-change-control-tac-escalation'
      ],
      brief:
        'Opening Question: Sit before the EuroForge Principal Architecture Board: (1) justify when Cisco ACI beats NX-OS EVPN-VXLAN (and why Catalyst Center/SD-Access belongs in the campus, NOT the data center), AND (2) diagnose a dual P1 where `EXTEPG-CORP-WAN -> EPG-WEB` drops silently after adding an `L3OUT` + `PBR` rule.\n' +
        'Practical Scenario: External WAN traffic enters via `ALPHA-BL-105`, gets classified under a broad `0.0.0.0/0` `EXTEPG-DEFAULT` instead of `EXTEPG-CORP-WAN` (`172.16.0.0/12`), OR returns asymmetrically through `ALPHA-BL-106` causing `FW-ALPHA-HA` `tcp-non-syn` drops—while an executive asks whether you have personally deployed 100-leaf ACI upgrades in production.\n' +
        'Follow-up: How do you structure deterministic change control, `maintMaintGrp` blast containment, and Cisco TAC escalation bundles so risky ACI changes stay reversible?\n' +
        'Challenging Objection: "Give it to us straight—if you haven\'t personally led a 100-leaf production ACI refresh, why should we trust you as our Senior ACI Architect?"',
      answer:
        'Concise Answer: ACI wins in DCs needing unified policy tenancy, integrated VMM/PBR graphs, and centralized MIT auditability, whereas NX-OS EVPN fits CLI/multi-vendor open automation and SD-Access fits campus user mobility. Silent `L3Out` drops trace cleanly via `sclass` classification LPM (`show zoning-rule` + `l3extSubnet` overlap) and PBR return symmetry; executive credibility ALWAYS rests on zero-fabrication honesty paired with exact protocol mechanics, `configSnapshot` / `GIR` blast containment, and verifiable lab validation.\n' +
        'B1–B2 Simple English: Cisco ACI is built for data center tenancy and automated security policies, NX-OS EVPN fits open CLI-style fabrics, and Catalyst Center/SD-Access is for campus users. When external L3Out traffic drops silently, we check longest-prefix EPG classification and asymmetric firewall return paths on the Border Leaves. In a final interview, always stay 100% honest about what you verified in labs versus production—senior architects respect deep protocol mastery and disciplined change safety far more than exaggeration.\n' +
        'Senior Detail: (1) **Platform Fit**: `SD-Access` (`LISP`/`CTS`/`Catalyst Center`) solves campus dot1x/wireless mobility, NOT high-density DC `vPC`/`PBR`/`VMM` fabrics; `NX-OS EVPN` vs `ACI` turns on open standards/multi-vendor CLI vs turnkey `MIT`/`VMM`/`Service Graph` enforcement. (2) **Classification & Asymmetry Triage**: In ACI, `l3extSubnet` longest-prefix match assigns external `sclass`—overlapping `0.0.0.0/0` vs `172.16.0.0/12` across two L3Outs or VRFs can misclassify `pcTag` at `ALPHA-BL-105/106` (`show zoning-rule` + `vrf` `actrlRule` drops), while asymmetric `eBGP` ingress/egress around `FW-ALPHA-HA` triggers `tcp-non-syn` unless PBR symmetric hashing + local `L3Out` metric parity match. (3) **Change Control & TAC**: Every change pairs `configSnapshot`, `Odd/Even` `maintMaintGrp` + `GIR`, hard abort gates, and pre-gathered `techsupport` (`apic` + affected `leaf`). (4) **Zero-Fabrication Credibility**: State exact experience truthfully ("I have validated these topologies in deterministic lab/simulation models (`Device tested: 0`) rather than a 100-leaf live prod cluster; here is the exact `IS-IS`/`COOP`/`sclass`/`L3Out`/PBR physics, how I build canary pilots and `Odd/Even` `GIR` abort gates, and how we retire scale risk before touching live traffic").\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show zoning-rule scope <vrf-vni>`, `moquery -c l3extSubnet`, `FW-ALPHA-HA` `tcp-non-syn` counters, `configSnapshot` diff, and TAC `techsupport` bundle readiness.\n' +
        'Common Mistakes: Recommending SD-Access for DC server fabrics; ignoring `0.0.0.0/0` `l3extSubnet` LPM overlaps; bypassing `GIR`/`Odd-Even` maintenance rings; inflating or fabricating production war stories to appease a board.\n' +
        'Evaluation Criteria: 1 pt for `ACI` vs `NX-OS EVPN` vs `SD-Access` clarity, 1 pt for `l3extSubnet`/silent-drop + PBR asymmetry triage, 1 pt for `configSnapshot`/`GIR`/TAC governance, 1 pt for zero-fabrication integrity grounded in protocol rigor.'
    },
    {
      title: 'Співбесіда 137 · Фінальна комісія головного архітектора ACI: вибір фабрики, тихі дропи, асиметрія і чесність',
      roleTarget: 'Головний / старший архітектор Cisco ACI',
      totalDurationMin: 14,
      topics: [
        'aci5d3-arch-aci-vs-nxos-sda-catc',
        'aci5d3-con-troubleshooting-silent-drops',
        'aci5d3-l3out-tshoot-classification-asymmetry',
        'aci5d3-ops-change-control-tac-escalation'
      ],
      brief:
        'Вступне питання: Перед Радою архітекторів EuroForge: (1) обґрунтуйте вибір Cisco ACI проти NX-OS EVPN-VXLAN (і чому SD-Access/Catalyst Center належить кампусу, а не ЦОД), та (2) розберіть подвійний P1, коли трафік `EXTEPG-CORP-WAN -> EPG-WEB` тихо зникає після додавання `L3Out` + `PBR`.\n' +
        'Практичний сценарій: Зовнішній трафік через `ALPHA-BL-105` помилково класифікується під `0.0.0.0/0` або повертається через `ALPHA-BL-106`, викликаючи `tcp-non-syn` на `FW-ALPHA-HA` — а член правління питає, чи робили ви особисто оновлення 100-листових ACI у продакшені.\n' +
        'Уточнення: Як ви будуєте детермінований change control, кільця `maintMaintGrp` і збір пакетів для Cisco TAC?\n' +
        'Гостре заперечення: «Скажіть прямо — якщо ви не вели оновлення 100-листової фабрики на живому проді, чому ми маємо довірити вам роль Senior ACI Architect?»',
      answer:
        'Стисла відповідь: ACI виграє в ЦОД із високими вимогами до мультитенантних політик, VMM/PBR та єдиного `MIT`; NX-OS EVPN — для відкритого CLI/мультивендору; SD-Access — для кампусу. Тихі дропи `L3Out` локалізуються за LPM `l3extSubnet` (`sclass`/`show zoning-rule`) і симетрією PBR. На фінальній комісії НІКОЛИ не вигадуйте досвід — авторитет тримається на бездоганній механіці протоколів, дисципліні `configSnapshot`/`GIR` і чесній верифікації ризиків.\n' +
        'Проста англійська (B1–B2): Cisco ACI is built for data center tenancy and automated policies, NX-OS EVPN fits open CLI fabrics, and Catalyst Center/SD-Access is for campus users. For silent L3Out drops, we check longest-prefix EPG classification and firewall symmetry on Border Leaves. Always stay 100% honest about lab verification versus live production experience.\n' +
        'Старший рівень: `SD-Access` (`LISP`/`CTS`) розвʼязує кампусну мобільність, а не `vPC`/`PBR`/`VMM` у ЦОД. Конфлікти `0.0.0.0/0` vs `172.16.0.0/12` у `l3extSubnet` змінюють `pcTag` і спричиняють тихі дропи `actrlRule`, а асиметрія BL ламає `FW-ALPHA-HA` (`tcp-non-syn`). Управління змінами спирається на `configSnapshot`, `Odd/Even` `maintMaintGrp` + `GIR` і `techsupport`. Чесно називаючи межі стендової перевірки (`Device tested: 0`), архітектор доводить зрілість через точні тести відмов і нуль ілюзій.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show zoning-rule scope <vrf-vni>`, `moquery -c l3extSubnet`, лічильники `tcp-non-syn`, `configSnapshot` diff і `techsupport`.\n' +
        'Типові помилки: Пропонувати SD-Access у ЦОД; ігнорувати перетин LPM `0.0.0.0/0`; нехтувати `Odd/Even` `GIR`; вигадувати продакшн-історії перед радою.\n' +
        'Критерії оцінювання: 1 бал за `ACI`/`NX-OS`/`SD-Access`, 1 бал за тріаж `l3extSubnet`/PBR, 1 бал за `Snapshot`/`GIR`/TAC, 1 бал за етичну чесність без вигадок.'
    },
    {
      title: 'Panel 137 · Komisja Finałowa Architekta ACI: wybór fabryki, ciche dropy, asymetria i uczciwa obrona',
      roleTarget: 'Główny / Starszy Architekt Cisco ACI',
      totalDurationMin: 14,
      topics: [
        'aci5d3-arch-aci-vs-nxos-sda-catc',
        'aci5d3-con-troubleshooting-silent-drops',
        'aci5d3-l3out-tshoot-classification-asymmetry',
        'aci5d3-ops-change-control-tac-escalation'
      ],
      brief:
        'Pytanie otwierające: Przed Radą Architektury EuroForge: (1) uzasadnij, kiedy Cisco ACI wygrywa z NX-OS EVPN-VXLAN (i dlaczego Catalyst Center/SD-Access należy do kampusu, a nie DC), oraz (2) zdiagnozuj podwójny P1, w którym ruch `EXTEPG-CORP-WAN -> EPG-WEB` cicho znika po dodaniu `L3Out` + `PBR`.\n' +
        'Scenariusz praktyczny: Ruch WAN przez `ALPHA-BL-105` wpada błędnie w `0.0.0.0/0` zamiast `172.16.0.0/12` albo wraca asymetrycznie przez `ALPHA-BL-106`, wywołując dropy `tcp-non-syn` na `FW-ALPHA-HA` — a dyrektor pyta, czy sam prowadziłeś aktualizacje 100-leafowego ACI na produkcji.\n' +
        'Pytanie uzupełniające: Jak organizujesz deterministyczny change control, pierścienie `maintMaintGrp` i eskalację z paczkami Cisco TAC?\n' +
        'Trudna obiekcja: „Powiedz wprost — jeśli sam nie prowadziłeś aktualizacji 100-leafowej fabryki na żywej produkcji, czemu mamy zaufać Ci jako Starszemu Architektowi ACI?”',
      answer:
        'Zwięzła odpowiedź: ACI wygrywa w DC wymagających spójnej polityki najemców, integracji VMM/PBR i audytu `MIT`, NX-OS EVPN w otwartych fabrykach CLI, a SD-Access w kampusie. Ciche dropy `L3Out` diagnozujemy przez LPM `l3extSubnet` (`sclass`/`show zoning-rule`) i symetrię PBR. Na komisji NIGDY nie zmyślaj doświadczenia — wiarygodność opiera się na bezbłędnej mechanice protokołów, dyscyplinie `configSnapshot`/`GIR` i uczciwym zarządzaniu ryzykiem.\n' +
        'Prosty angielski (B1–B2): Cisco ACI is built for data center tenancy and automated policies, NX-OS EVPN fits open CLI fabrics, and Catalyst Center/SD-Access is for campus users. For silent L3Out drops, we check longest-prefix EPG classification and firewall symmetry on Border Leaves. Always stay 100% honest about lab verification versus live production experience.\n' +
        'Szczegóły Senior: `SD-Access` (`LISP`/`CTS`) rozwiązuje mobilność kampusową, a nie fabryki `vPC`/`PBR`/`VMM` w DC. Kolizja `0.0.0.0/0` vs `172.16.0.0/12` w `l3extSubnet` zmienia `pcTag` i wywołuje ciche dropy `actrlRule`, a asymetria Border Leafów zrywa `FW-ALPHA-HA` (`tcp-non-syn`). Ład zmian łączy `configSnapshot`, `Odd/Even` `maintMaintGrp` + `GIR` i `techsupport`. Uczciwe wskazanie granic testów labowych (`Device tested: 0`) przy pełnej biegłości w fizyce `IS-IS`/`COOP`/`sclass`/PBR i pilotażach kanarkowych buduje prawdziwy autorytet.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show zoning-rule scope <vrf-vni>`, `moquery -c l3extSubnet`, liczniki `tcp-non-syn`, diff `configSnapshot` oraz paczka `techsupport`.\n' +
        'Typowe błędy: Polecanie SD-Access do DC; ignorowanie nakładania LPM `0.0.0.0/0`; pomijanie pierścieni `Odd/Even` `GIR`; koloryzowanie doświadczenia przed komisją.\n' +
        'Kryteria oceny: 1 pkt za `ACI`/`NX-OS`/`SD-Access`, 1 pkt za triaż `l3extSubnet`/PBR, 1 pkt za `Snapshot`/`GIR`/TAC, 1 pkt za etyczną uczciwość bez konfabulacji.'
    }
  );
})();
