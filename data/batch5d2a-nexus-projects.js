/**
 * Wave 5D.2A — Cisco Nexus 9000 / NX-OS Data Center Engineering
 * Architecture Assignments (#45–#52), Migration Projects (#15–#19), & Interview Panels (#89–#98)
 * Includes full EN base records plus Ukrainian (uk) and Polish (pl) localization overlays.
 * Strictly synthetic RFC 1918 / RFC 5737 lab documentation data; all outputs marked Simulated evidence (Device tested: 0).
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
  // ARCHITECTURE ASSIGNMENTS #45–#52
  // =========================================================================

  // #45: Small Enterprise DC Design
  regArch(
    {
      id: 'arch-nexus-small-dc',
      title: 'Capstone 45: Small Enterprise Data Center Design (Dual Nexus 93180YC-FX3 Core/ToR, Dual-Homed Servers & Perimeter Handoff)',
      roleFocus: 'Data Center Network Architect · Small DC Topology, OOB Management VRF, N+1 Power/Cooling & Border Routing',
      businessDrivers:
        'Design a resilient, cost-bounded small enterprise data center (`DC-SMALL-01`, 2 racks, 36 dual-homed physical servers + 4 firewall/WAN uplinks, 10G/25G server access, target 99.95% availability) replacing a single-switch L2 server room where every firmware patch or PSU failure caused full business downtime.',
      requirements: [
        'Platform & Physical Layer Sizing: Select a pair of Nexus 93180YC-FX3 switches (48×10G/25G SFP28 + 6×40G/100G QSFP28), specify matching front-to-back or back-to-front airflow (`N9K-C93180YC-FX3` port-side intake/exhaust alignment to hot/cold aisle), dual A+B power feeds, and DAC/AOC vs SMF optical media.',
        'vPC Server Access & Loop-Free L2 Core: Configure vPC domain (`domain 10`), dedicated `vrf management` peer-keepalive over `mgmt0` plus a backup L3 SVI/routed keepalive path, 2×100G QSFP28 peer-link, `peer-switch`, `peer-gateway`, `ip arp synchronize`, and `delay restore 150`.',
        'North-South Firewall & WAN Handoff: Terminate server VLAN gateways (SVIs + HSRPv2) on the Nexus pair and build L3 routed `/31` BGP/OSPF transit links (`no switchport`) to an Active/Passive perimeter NGFW pair without passing NGFW transit through the vPC peer-link.',
        'Deterministic OOB & Baseline Hardening: Isolate `mgmt0` inside `vrf management` with NTP, Syslog, TACACS+, RBAC, and `checkpoint` pre-change hygiene; size uplink oversubscription cleanly below 3:1.'
      ],
      constraints: [
        'Zero Single Point of Failure: Every server must dual-home across Leaf-A and Leaf-B using LACP `mode active`; no standalone single-attached production servers without documented orphan-port risk.',
        'Strict Evidence Honesty: All bandwidth ratios, failover timings, and CLI templates are marked Simulated evidence (Device tested: 0).',
        'No Catalyst StackWise/SVL Assumptions: Maintain independent NX-OS control planes and non-preemptive vPC role semantics.'
      ],
      deliverables: [
        '2-Rack HLD Diagram + Physical Port/Airflow/Power Matrix (A/B feeds, DAC/SMF BOM).',
        'VLAN, SVI/HSRP, vPC Consistency, and L3 Firewall Transit Addressing Sheet.',
        'Pre-Flight Verification & Abort/Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Hardware, Airflow, Power & Oversubscription Math', weight: 25, expectation: 'Aligns airflow direction to aisle cooling, dual A/B PDUs, SFP28/QSFP28 optics, and validates uplink oversubscription <= 3:1.' },
        { criterion: 'vPC Core Hygiene & OOB Isolation', weight: 25, expectation: 'Separates peer-keepalive into `vrf management`, builds 2×100G peer-link, enables `peer-switch`/`peer-gateway`/`ip arp synchronize`, and avoids Type-1 mismatches.' },
        { criterion: 'Clean L3 Perimeter Handoff & FHRP Design', weight: 25, expectation: 'Routes north-south traffic via `no switchport` L3 P2P links to NGFW with HSRPv2 + vPC dual-active forwarding.' },
        { criterion: 'Day-2 Validation, Abort Criteria & Defense Readiness', weight: 25, expectation: 'Provides measurable go-live tests, explicit abort thresholds, `checkpoint` rollback, and crisp architectural trade-off defense.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy two Nexus 93180YC-FX3 switches (`DC1-N9K-A` / `DC1-N9K-B`) across separate A/B power PDUs with matching hot/cold aisle airflow. Interconnect them via 2×100G QSFP28 (`Eth1/53-54`) as `Po1` vPC peer-link and `mgmt0` (`vrf management`) for UDP 3200 peer-keepalive (backed by an isolated out-of-band management switch). Dual-home 36 servers via 25G DAC/SMF LACP `mode active` port-channels (`36 × 25G = 900 Gbps` access edge vs `2 × 100G` peer-link and `2 × 100G` NGFW/WAN uplinks; steady-state north-south peak <= 80 Gbps → safe headroom). Host server SVIs with HSRPv2 + `peer-gateway` on both Nexus switches, and route north-south via dedicated `no switchport` `/31` eBGP links to the HA NGFW pair.',
        addressingMatrix: [
          'OOB Management (`vrf management`): `10.100.0.11/24` (`DC1-N9K-A mgmt0`), `10.100.0.12/24` (`DC1-N9K-B mgmt0`), GW `10.100.0.1`',
          'Server VLANs / SVIs (HSRPv2 VIP `.1`, Leaf-A `.2`, Leaf-B `.3`): `VLAN 110 App` `10.101.10.0/24`, `VLAN 120 DB` `10.101.20.0/24`, `VLAN 130 Mgmt-Inband` `10.101.30.0/24`',
          'L3 Transit to HA NGFW (`no switchport` `/31` eBGP `AS 65101` ↔ `AS 65100`): `10.101.254.0/31` (Leaf-A ↔ NGFW), `10.101.254.2/31` (Leaf-B ↔ NGFW)',
          'Oversubscription Check (Simulated): 36 × 25G = 900G host-facing; assuming 30% max burst concurrency (~270G) across 4×100G inter-rack/uplink capacity yields clean non-blocking operation for small enterprise workloads.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Validation Gate: Confirm `show vpc` reports `peer-adjacency formed ok`, zero Type-1/Type-2 consistency errors, and `show lacp neighbor` shows `P` on both Leaf-A and Leaf-B.\n' +
          '2. Failover Proof: Shutdown `Eth1/53-54` or reload Leaf-B in pre-prod burn-in; confirm <1s server LACP convergence and `delay restore` prevents premature SVI blackholing.\n' +
          '3. Abort & Rollback Criteria: Abort cutover if >1% packet loss persists >30s during single-leaf drain, if Type-1 consistency suspends production VLANs, or if NGFW BGP flaps. Rollback via `rollback running-config checkpoint pre-cutover` and revert physical server patch cords to legacy switch within 15 min.\n' +
          '4. Architecture Defense Qs: (a) Why separate `mgmt0` peer-keepalive from the vPC peer-link? (b) Why use `no switchport` `/31` links to the firewall instead of routing over a vPC SVI? (c) How do you justify two fixed 93180YC-FX3 switches instead of one modular Nexus 9504 chassis?'
      }
    },
    {
      title: 'Проєкт 45: Проєктування малого корпоративного ЦОД (пара Nexus 93180YC-FX3 Core/ToR, двоплечові сервери та периметр)',
      roleFocus: 'Архітектор мережі ЦОД · Топологія малого ЦОД, OOB VRF, живлення/охолодження N+1 та прикордонна маршрутизація',
      businessDrivers:
        'Спроєктувати відмовостійкий і економічно збалансований малий корпоративний ЦОД (`DC-SMALL-01`, 2 стійки, 36 фізичних серверів із подвійним підключенням + 4 аплінки до фаєрвола/WAN, доступ 10G/25G, цільова доступність 99.95%) на заміну одиночного L2-комутатора, де кожне оновлення ПЗ або відмова БЖ спричиняли повний простій.',
      requirements: [
        'Підбір платформи та фізичного рівня: обрати пару комутаторів Nexus 93180YC-FX3 (48×10G/25G SFP28 + 6×40G/100G QSFP28), узгодити напрямок повітряного потоку (`port-side intake/exhaust` до гарячого/холодного коридору), подвійне живлення A+B і кабелі DAC/AOC проти оптики SMF.',
        'vPC доступ серверів і L2 ядро без петель: налаштувати домен vPC (`domain 10`), виділений peer-keepalive у `vrf management` через `mgmt0` плюс резервний L3-шлях, peer-link 2×100G QSFP28, `peer-switch`, `peer-gateway`, `ip arp synchronize` і `delay restore 150`.',
        'Стик North-South із фаєрволом і WAN: завершити серверні VLAN-шлюзи (SVI + HSRPv2) на парі Nexus і побудувати маршрутизовані L3 `/31` лінки BGP/OSPF (`no switchport`) до пари Active/Passive NGFW, не пропускаючи транзит фаєрвола крізь peer-link vPC.',
        'Детермінований OOB та базовий захист: ізолювати `mgmt0` у `vrf management` із NTP, Syslog, TACACS+, RBAC та гігієною `checkpoint`; утримати коефіцієнт перепідписки нижче 3:1.'
      ],
      constraints: [
        'Жодної єдиної точки відмови: кожен сервер підключається до обох Leaf-A та Leaf-B через LACP `mode active`; жодних одиночних серверів без задокументованого ризику orphan-port.',
        'Чесність доказів: усі розрахунки смуги, таймінги перемикання та шаблони CLI позначені як Simulated evidence (Device tested: 0).',
        'Без припущень Catalyst StackWise/SVL: зберігати незалежні площини керування NX-OS і не-витісняючу логіку ролей vPC.'
      ],
      deliverables: [
        'Схема HLD на 2 стійки + матриця портів, повітряного потоку та живлення (лінії A/B, специфікація DAC/SMF).',
        'Таблиця адресації VLAN, SVI/HSRP, узгодженості vPC і L3-транзиту до фаєрвола.',
        'Чек-лист передзапускної перевірки та план переривання/відкату.'
      ],
      gradingRubric: [
        { criterion: 'Обладнання, охолодження, живлення та математика перепідписки', weight: 25, expectation: 'Узгоджує напрямок обдуву з коридорами ЦОД, подвійні PDU A/B, оптику SFP28/QSFP28 і підтверджує перепідписку <= 3:1.' },
        { criterion: 'Гігієна ядра vPC та ізоляція OOB', weight: 25, expectation: 'Виносить peer-keepalive у `vrf management`, будує peer-link 2×100G, вмикає `peer-switch`/`peer-gateway`/`ip arp synchronize` і виключає помилки Type-1.' },
        { criterion: 'Чистий L3-стик периметра та дизайн FHRP', weight: 25, expectation: 'Маршрутизує north-south через P2P-лінки `no switchport` `/31` на NGFW із HSRPv2 та локальною форвардинг-логікою vPC.' },
        { criterion: 'Перевірка Day-2, критерії зупинки та захист архітектури', weight: 25, expectation: 'Визначає вимірювані приймальні тести, пороги скасування, відкат через `checkpoint` і чіткі аргументи щодо компромісів.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути два комутатори Nexus 93180YC-FX3 (`DC1-N9K-A` / `DC1-N9K-B`) на окремих лініях живлення A/B з узгодженим обдувом гарячого/холодного коридору. Зʼєднати їх через 2×100G QSFP28 (`Eth1/53-54`) як peer-link `Po1` та `mgmt0` (`vrf management`) для peer-keepalive UDP 3200 через ізольований OOB-комутатор. Підключити 36 серверів двома лінками 25G DAC/SMF через LACP `mode active`, розмістити SVI з HSRPv2 + `peer-gateway` на обох комутаторах і налаштувати `/31` eBGP лінки `no switchport` до HA пари NGFW.',
        addressingMatrix: [
          'Керування OOB (`vrf management`): `10.100.0.11/24` (`DC1-N9K-A mgmt0`), `10.100.0.12/24` (`DC1-N9K-B mgmt0`), шлюз `10.100.0.1`',
          'Серверні VLAN / SVI (VIP HSRPv2 `.1`, Leaf-A `.2`, Leaf-B `.3`): `VLAN 110 App` `10.101.10.0/24`, `VLAN 120 DB` `10.101.20.0/24`, `VLAN 130 Mgmt-Inband` `10.101.30.0/24`',
          'L3-транзит до HA NGFW (`no switchport` `/31` eBGP `AS 65101` ↔ `AS 65100`): `10.101.254.0/31` (Leaf-A ↔ NGFW), `10.101.254.2/31` (Leaf-B ↔ NGFW)',
          'Перевірка перепідписки (Simulated): 36 × 25G = 900G доступу; за 30% пікової одночасності (~270G) аплінки 100G і peer-link забезпечують стабільну роботу без блокувань.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Етап перевірки: переконатися, що `show vpc` показує `peer-adjacency formed ok`, нуль розбіжностей Type-1/Type-2, а `show lacp neighbor` показує `P` на обох комутаторах.\n' +
          '2. Тест відмови: вимкнути `Eth1/53-54` або перезавантажити Leaf-B на стенді; підтвердити збіжність LACP <1с і роботу `delay restore` без втрати пакетів через порожні SVI.\n' +
          '3. Критерії зупинки та відкату: зупинити переключення при втраті >1% пакетів понад 30с під час виведення одного вузла, призупиненні VLAN через Type-1 або флапах BGP до NGFW. Відкат через `rollback running-config checkpoint pre-cutover` і повернення патч-кордів за 15 хв.\n' +
          '4. Питання захисту архітектури: (a) Навіщо відокремлювати peer-keepalive `mgmt0` від peer-link? (b) Чому варто використовувати `/31` `no switchport` до фаєрвола замість маршрутизації через vPC SVI? (c) Чому обрано два фіксовані 93180YC-FX3 замість модульного Nexus 9504?'
      }
    },
    {
      title: 'Projekt 45: Projekt małego korporacyjnego Data Center (para Nexus 93180YC-FX3 Core/ToR, serwery dual-homed i brzeg)',
      roleFocus: 'Architekt sieci Data Center · Topologia małego DC, OOB VRF, zasilanie/chłodzenie N+1 i routing brzegowy',
      businessDrivers:
        'Zaprojektuj odporne i racjonalne kosztowo małe centrum danych (`DC-SMALL-01`, 2 szafy, 36 serwerów fizycznych dual-homed + 4 łącza do zapory/WAN, dostęp 10G/25G, cel dostępności 99.95%), zastępując pojedynczy przełącznik L2, w którym każda aktualizacja lub awaria zasilacza zatrzymywała firmę.',
      requirements: [
        'Dobór sprzętu i warstwy fizycznej: wybierz parę przełączników Nexus 93180YC-FX3 (48×10G/25G SFP28 + 6×40G/100G QSFP28), dopasuj kierunek przepływu powietrza (`port-side intake/exhaust` do zimnego/gorącego korytarza), podwójne zasilanie A+B oraz okablowanie DAC/AOC i optykę SMF.',
        'Dostęp serwerów vPC i bezpętlowy rdzeń L2: skonfiguruj domenę vPC (`domain 10`), dedykowany peer-keepalive w `vrf management` przez `mgmt0` oraz zapasową trasę L3, peer-link 2×100G QSFP28, `peer-switch`, `peer-gateway`, `ip arp synchronize` i `delay restore 150`.',
        'Styk North-South z zaporą i WAN: zakończ bramy VLAN serwerów (SVI + HSRPv2) na parze Nexus i zbuduj trasowane łącza L3 `/31` BGP/OSPF (`no switchport`) do pary Active/Passive NGFW, bez kierowania tranzytu zapory przez peer-link vPC.',
        'Deterministyczny OOB i utwardzenie bazowe: odizoluj `mgmt0` w `vrf management` z NTP, Syslog, TACACS+, RBAC oraz higieną `checkpoint`; utrzymaj nadsubskrypcję poniżej 3:1.'
      ],
      constraints: [
        'Brak pojedynczego punktu awarii: każdy serwer musi być podłączony do Leaf-A i Leaf-B przez LACP `mode active`; brak pojedynczo podpiętych serwerów produkcyjnych bez opisanego ryzyka orphan-port.',
        'Rzetelność dowodów: wszystkie obliczenia pasma, czasy przełączenia i szablony CLI oznaczono jako Simulated evidence (Device tested: 0).',
        'Brak założeń Catalyst StackWise/SVL: zachowaj niezależne płaszczyzny sterowania NX-OS oraz niewywłaszczającą logikę ról vPC.'
      ],
      deliverables: [
        'Diagram HLD dla 2 szaf + macierz portów, przepływu powietrza i zasilania (tory A/B, zestawienie DAC/SMF).',
        'Arkusz adresacji VLAN, SVI/HSRP, spójności vPC i tranzytu L3 do zapory.',
        'Lista kontrolna wdrożenia oraz procedura przerwania i wycofania zmian.'
      ],
      gradingRubric: [
        { criterion: 'Sprzęt, chłodzenie, zasilanie i matematyka nadsubskrypcji', weight: 25, expectation: 'Dopasowuje przepływ powietrza do korytarzy DC, podwójne PDU A/B, optykę SFP28/QSFP28 i potwierdza nadsubskrypcję <= 3:1.' },
        { criterion: 'Higiena rdzenia vPC i izolacja OOB', weight: 25, expectation: 'Wydziela peer-keepalive do `vrf management`, buduje peer-link 2×100G, włącza `peer-switch`/`peer-gateway`/`ip arp synchronize` i eliminuje błędy Type-1.' },
        { criterion: 'Czysty styk L3 na brzegu i projekt FHRP', weight: 25, expectation: 'Trasuje ruch north-south przez łącza P2P `no switchport` `/31` do NGFW z HSRPv2 i lokalnym przekazywaniem vPC.' },
        { criterion: 'Walidacja Day-2, kryteria przerwania i obrona projektu', weight: 25, expectation: 'Dostarcza mierzalne testy odbiorowe, progi przerwania, wycofanie przez `checkpoint` oraz zwięzłe uzasadnienie kompromisów.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż parę Nexus 93180YC-FX3 (`DC1-N9K-A` / `DC1-N9K-B`) na osobnych torach zasilania A/B z jednolitym przepływem powietrza dla zimnego/gorącego korytarza. Połącz je przez 2×100G QSFP28 (`Eth1/53-54`) jako peer-link `Po1` oraz `mgmt0` (`vrf management`) dla peer-keepalive UDP 3200 przez odizolowany przełącznik OOB. Podłącz 36 serwerów łączami 25G DAC/SMF w LACP `mode active`, uruchom SVI z HSRPv2 + `peer-gateway` na obu przełącznikach i połącz je trasowanymi łączami `/31` eBGP `no switchport` z parą HA NGFW.',
        addressingMatrix: [
          'Zarządzanie OOB (`vrf management`): `10.100.0.11/24` (`DC1-N9K-A mgmt0`), `10.100.0.12/24` (`DC1-N9K-B mgmt0`), brama `10.100.0.1`',
          'Sieci serwerowe VLAN / SVI (VIP HSRPv2 `.1`, Leaf-A `.2`, Leaf-B `.3`): `VLAN 110 App` `10.101.10.0/24`, `VLAN 120 DB` `10.101.20.0/24`, `VLAN 130 Mgmt-Inband` `10.101.30.0/24`',
          'Tranzyt L3 do HA NGFW (`no switchport` `/31` eBGP `AS 65101` ↔ `AS 65100`): `10.101.254.0/31` (Leaf-A ↔ NGFW), `10.101.254.2/31` (Leaf-B ↔ NGFW)',
          'Weryfikacja nadsubskrypcji (Simulated): 36 × 25G = 900G od strony hostów; przy 30% szczytowej jednoczesności (~270G) łącza 100G zapewniają bezblokadową pracę.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Bramka walidacji: potwierdź, że `show vpc` zwraca `peer-adjacency formed ok`, zero niezgodności Type-1/Type-2, a `show lacp neighbor` pokazuje `P` na obu węzłach.\n' +
          '2. Test awarii: wyłącz `Eth1/53-54` lub przeładuj Leaf-B w środowisku testowym; potwierdź zbieżność LACP <1s i działanie `delay restore` bez czarnej dziury SVI.\n' +
          '3. Kryteria przerwania i wycofania: przerwij przełączenie przy stracie >1% pakietów ponad 30s podczas opróżniania jednego węzła, zawieszeniu VLAN przez Type-1 lub niestabilności BGP do NGFW. Wycofaj przez `rollback running-config checkpoint pre-cutover` i przywróć krosy w 15 min.\n' +
          '4. Pytania obrony architektury: (a) Dlaczego peer-keepalive `mgmt0` musi być oddzielony od peer-link? (b) Dlaczego `/31` `no switchport` do zapory jest bezpieczniejsze niż routing przez SVI vPC? (c) Dlaczego wybrano dwa stałe 93180YC-FX3 zamiast jednego modularnego Nexus 9504?'
      }
    }
  );

  // #46: Dual Nexus vPC Server Access Architecture
  regArch(
    {
      id: 'arch-nexus-vpc-access',
      title: 'Capstone 46: Dual Nexus vPC Server Access Architecture (Domain Hygiene, Consistency Control & Orphan Protection)',
      roleFocus: 'Senior Data Center Switching Architect · vPC Control/Data Plane Engineering, LACP & Failure Determinism',
      businessDrivers:
        'Standardize an enterprise pod template (`POD-VPC-02`, 80 dual-homed bare-metal/hypervisor nodes plus 6 legacy single-attached appliances across 2× N9K-C9336C-FX2 aggregation + 4× N9K-C93180YC-FX3 ToR pairs) eliminating STP blocked links, split-brain exposures, and unplanned Type-1 VLAN suspensions during routine port provisioning.',
      requirements: [
        'vPC Domain & Role Determinism: Define unique `domain <id>` numbering per ToR pair (preventing `system-mac` collisions when vPC pairs interconnect), explicit `role priority` (primary vs secondary) with non-preemptive behavior awareness, and `peer-switch` STP root parity (`spanning-tree vlan ... priority`).',
        'Peer-Link, Peer-Keepalive & Failure Isolation: Engineer 2×100G peer-link across distinct forwarding ASIC slices with Bridge Assurance (`spanning-tree port type network`), dedicated OOB `peer-keepalive` (`UDP 3200`, hold-timeout `5s`, interval `1000ms`), and exact behavior analysis for Peer-Link loss vs Keepalive loss vs Dual-Active.',
        'Consistency & Orphan-Port Discipline: Enforce `graceful consistency-check`, document exact Type-1 (total/per-VLAN suspension) vs Type-2 (syslog alert + silent drop risk, e.g., QoS/ACL/SVI MTU drift) matrices, and protect single-homed appliances with `vpc orphan-port suspend` vs `dual-active exclude interface-vlan`.',
        'Server LACP & Convergence Guards: Standardize `channel-group <id> mode active`, `lacp min-links`, `lacp rate fast` (or normal where NIC drivers dictate), `ip arp synchronize`, and `delay restore` / `delay restore interface-vlan` sequencing.'
      ],
      constraints: [
        'No Peer-Link Routing Transit: Never run IGP/BGP L3 peering across a vPC SVI that forces transit traffic over the peer-link unless explicitly justified with `layer3 peer-router` and verified platform support.',
        'Never Share Peer-Keepalive Over Peer-Link: Peer-keepalive must never traverse the vPC peer-link or data-plane VLANs carried on it.',
        'Simulated Evidence Rule: Label all failure-sequence tables and `show vpc` assertions Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Standardized NX-OS vPC Golden Template + Domain-ID / System-MAC Allocation Table.',
        'Failure-Mode Matrix (Keepalive Down, Peer-Link Down, Primary Reload, Dual-Active) + Type-1/Type-2 Audit Sheet.',
        'Server NIC Bonding Alignment & Orphan-Port Policy Guide.'
      ],
      gradingRubric: [
        { criterion: 'vPC Domain, System-MAC & Role Election Precision', weight: 25, expectation: 'Assigns unique domain IDs across interconnected pairs, explicit `role priority`, and `peer-switch` STP synchronization.' },
        { criterion: 'Peer-Link, Keepalive & Dual-Active Mechanics', weight: 25, expectation: 'Separates OOB keepalive, enables Bridge Assurance on peer-link, and accurately models secondary suspension vs `auto-recovery`.' },
        { criterion: 'Type-1/Type-2 Consistency & Orphan Port Safety', weight: 25, expectation: 'Prevents silent Type-2 blackholes via config automation/audit and applies `vpc orphan-port suspend` intentionally.' },
        { criterion: 'Convergence Sequencing, Rollback & Defense Q&A', weight: 25, expectation: 'Tunes `delay restore` + `ip arp synchronize`, defines change abort triggers, and defends vPC vs SVL trade-offs.' }
      ],
      referenceSolution: {
        hldSummary:
          'Build each pod pair with a distinct vPC domain ID (`11`–`14` for ToRs, `10` for aggregation) so generated vPC `system-mac` (`00:23:04:ee:be:<hex-domain>`) values never collide on shared LACP trunks. Configure `peer-keepalive` exclusively over `mgmt0` (`vrf management`) with a separate management switch, 2×100G `Po1` peer-link with `spanning-tree port type network`, `peer-switch`, `peer-gateway`, `ip arp synchronize`, `auto-recovery reload-delay 240`, and `delay restore 150`. Apply `vpc orphan-port suspend` on any unavoidable single-attached appliance port so peer-link loss drops the orphan instead of blackholing traffic.',
        addressingMatrix: [
          'vPC Domain Map: `Agg-Pair = Domain 10` (`system-mac ...0a`), `ToR-Pair-1 = Domain 11` (`...0b`), `ToR-Pair-2 = Domain 12` (`...0c`)',
          'Keepalive Links (`vrf management`): `10.100.1.11` ↔ `10.100.1.12` (Agg), `10.100.1.21` ↔ `10.100.1.22` (ToR-1); UDP port `3200`, interval `1000 ms`, timeout `5 s`',
          'Peer-Link Port-Channel (`Po1`): `Eth1/53` + `Eth1/54` (100G QSFP28), `switchport mode trunk`, `vpc peer-link`, `spanning-tree port type network`',
          'Timers & Convergence: `delay restore 150`, `delay restore interface-vlan 30`, `auto-recovery reload-delay 240`, `graceful consistency-check` enabled.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Consistency Audit: Run `show vpc consistency-parameters global` and `show vpc consistency-parameters interface Po<id>` on every bundle; verify 0 Type-1 and 0 Type-2 mismatches.\n' +
          '2. Orphan & Failure Simulation: Verify `show vpc orphan-ports` matches documented exceptions; pull peer-keepalive (expect 0 traffic impact + syslog warning), then restore before testing peer-link shut (expect secondary suspends member vPCs + orphan ports marked `orphan-port suspend`).\n' +
          '3. Abort & Rollback Criteria: Abort provisioning if `graceful consistency-check` fails or any existing `Po` drops below `min-links`. Rollback individual `Po` edits via `checkpoint` diff (`show diff rollback-patch checkpoint pre-vpc`).\n' +
          '4. Architecture Defense Qs: (a) What happens if Peer-Keepalive dies first and Peer-Link dies 5 minutes later? (b) Why does a Type-2 MTU mismatch NOT suspend the port-channel, and how can it silently break storage? (c) When is `layer3 peer-router` mandatory vs discouraged?'
      }
    },
    {
      title: 'Проєкт 46: Архітектура доступу серверів на парі Nexus vPC (гігієна домену, контроль узгодженості та захист orphan-портів)',
      roleFocus: 'Старший архітектор комутації ЦОД · Площини керування/даних vPC, LACP та детермінізм відмов',
      businessDrivers:
        'Стандартизувати корпоративний шаблон поду (`POD-VPC-02`, 80 двоплечових серверів/гіпервізорів та 6 старих пристроїв з одним підключенням на базі пари агрегації 2× N9K-C9336C-FX2 + 4 пар ToR N9K-C93180YC-FX3), усунувши заблоковані лінки STP, загрози split-brain і раптові призупинення VLAN через помилки Type-1.',
      requirements: [
        'Детермінізм домену та ролей vPC: призначити унікальні `domain <id>` на кожну пару ToR (для уникнення колізій `system-mac` при зʼєднанні пар vPC), явний `role priority` з урахуванням не-витісняючої логіки та паритет STP root через `peer-switch`.',
        'Peer-Link, Peer-Keepalive та ізоляція відмов: спроєктувати peer-link 2×100G на різних ASIC з Bridge Assurance (`spanning-tree port type network`), виділений OOB `peer-keepalive` (`UDP 3200`, timeout `5s`, interval `1000ms`) та змоделювати втрату Peer-Link проти втрати Keepalive проти Dual-Active.',
        'Дисципліна узгодженості та orphan-портів: увімкнути `graceful consistency-check`, задокументувати відмінності Type-1 (блокування порту/VLAN) від Type-2 (лише попередження в syslog із ризиком тихих втрат), застосувати `vpc orphan-port suspend` і `dual-active exclude interface-vlan`.',
        'LACP серверів і таймери збіжності: стандартизувати `channel-group <id> mode active`, `lacp min-links`, `ip arp synchronize` і послідовність `delay restore` / `delay restore interface-vlan`.'
      ],
      constraints: [
        'Жодного L3-транзиту через Peer-Link: не будувати піринг IGP/BGP поверх vPC SVI з транзитом через peer-link без явного `layer3 peer-router` та підтвердженої підтримки платформи.',
        'Заборона Keepalive поверх Peer-Link: peer-keepalive ніколи не повинен проходити через peer-link vPC або його робочі VLAN.',
        'Правило симуляції: усі таблиці відмов і перевірки `show vpc` позначати як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Стандартизований шаблон NX-OS vPC + таблиця виділення Domain-ID / System-MAC.',
        'Матриця сценаріїв відмови (Keepalive Down, Peer-Link Down, Primary Reload, Dual-Active) + аудит Type-1/Type-2.',
        'Настанова з узгодження серверного LACP та політики orphan-портів.'
      ],
      gradingRubric: [
        { criterion: 'Точність домену vPC, System-MAC і вибору ролей', weight: 25, expectation: 'Призначає унікальні ID доменів між суміжними парами, явний `role priority` та синхронізацію STP `peer-switch`.' },
        { criterion: 'Механіка Peer-Link, Keepalive і Dual-Active', weight: 25, expectation: 'Ізолює keepalive в OOB, вмикає Bridge Assurance на peer-link і точно описує призупинення secondary та `auto-recovery`.' },
        { criterion: 'Узгодженість Type-1/Type-2 та безпека orphan-портів', weight: 25, expectation: 'Запобігає тихим втратам Type-2 через аудит конфігів і свідомо застосовує `vpc orphan-port suspend`.' },
        { criterion: 'Послідовність збіжності, відкат і захист дизайну', weight: 25, expectation: 'Налаштовує `delay restore` + `ip arp synchronize`, задає пороги зупинки змін і аргументує vPC проти SVL.' }
      ],
      referenceSolution: {
        hldSummary:
          'Побудувати кожну пару поду з унікальним domain ID vPC (`11`–`14` для ToR, `10` для агрегації), щоб уникнути колізій `system-mac`. Налаштувати `peer-keepalive` виключно через `mgmt0` (`vrf management`) на окремому OOB-комутаторі, peer-link `Po1` 2×100G з `spanning-tree port type network`, `peer-switch`, `peer-gateway`, `ip arp synchronize`, `auto-recovery reload-delay 240` і `delay restore 150`. Застосувати `vpc orphan-port suspend` для одиночних пристроїв, щоб при втраті peer-link вони не перетворювалися на чорну діру.',
        addressingMatrix: [
          'Карта доменів vPC: `Agg-Pair = Domain 10` (`system-mac ...0a`), `ToR-Pair-1 = Domain 11` (`...0b`), `ToR-Pair-2 = Domain 12` (`...0c`)',
          'Лінки Keepalive (`vrf management`): `10.100.1.11` ↔ `10.100.1.12` (Agg), `10.100.1.21` ↔ `10.100.1.22` (ToR-1); UDP `3200`, інтервал `1000 ms`, таймаут `5 s`',
          'Peer-Link (`Po1`): `Eth1/53` + `Eth1/54` (100G QSFP28), `switchport mode trunk`, `vpc peer-link`, `spanning-tree port type network`',
          'Таймери збіжності: `delay restore 150`, `delay restore interface-vlan 30`, `auto-recovery reload-delay 240`, увімкнений `graceful consistency-check`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Аудит узгодженості: виконати `show vpc consistency-parameters global` і `show vpc consistency-parameters interface Po<id>` на кожному агрегаті; перевірити 0 розбіжностей Type-1 і Type-2.\n' +
          '2. Симуляція відмов: звірити `show vpc orphan-ports` з реєстром винятків; вимкнути keepalive (0 втрат трафіку + syslog), відновити, потім перевірити вимкнення peer-link (secondary блокує порти vPC та `orphan-port suspend`).\n' +
          '3. Критерії зупинки та відкату: зупинити зміну, якщо `graceful consistency-check` не спрацьовує або порт-канал падає нижче `min-links`. Відкат через `show diff rollback-patch checkpoint pre-vpc`.\n' +
          '4. Питання захисту: (a) Що станеться, якщо спочатку зникне Peer-Keepalive, а за 5 хв впаде Peer-Link? (b) Чому розбіжність MTU Type-2 не блокує порт-канал, але ламає сховище? (c) Коли `layer3 peer-router` обовʼязковий, а коли небажаний?'
      }
    },
    {
      title: 'Projekt 46: Architektura dostępu serwerów w oparciu o parę Nexus vPC (higiena domeny, kontrola spójności i ochrona portów orphan)',
      roleFocus: 'Starszy architekt przełączania Data Center · Płaszczyzna sterowania/danych vPC, LACP i determinizm awarii',
      businessDrivers:
        'Standaryzuj korporacyjny szablon podu (`POD-VPC-02`, 80 serwerów/hiperwizorów dual-homed oraz 6 starszych urządzeń single-attached na parze agregacji 2× N9K-C9336C-FX2 + 4 parach ToR N9K-C93180YC-FX3), eliminując blokowane łącza STP, ryzyko split-brain oraz nagłe zawieszenia VLAN przez błędy Type-1.',
      requirements: [
        'Determinizm domeny i ról vPC: przydziel unikalne `domain <id>` dla każdej pary ToR (zapobiegając kolizjom `system-mac` między połączonymi parami vPC), jawne `role priority` z uwzględnieniem braku wywłaszczenia oraz parytet STP root przez `peer-switch`.',
        'Peer-Link, Peer-Keepalive i izolacja awarii: zaprojektuj peer-link 2×100G na osobnych układach ASIC z Bridge Assurance (`spanning-tree port type network`), dedykowany OOB `peer-keepalive` (`UDP 3200`, timeout `5s`, interval `1000ms`) i przeanalizuj utratę Peer-Link vs Keepalive vs Dual-Active.',
        'Dyscyplina spójności i portów orphan: wymuś `graceful consistency-check`, opisz różnice Type-1 (zawieszenie portu/VLAN) vs Type-2 (alert syslog i ryzyko cichych strat) oraz chroń urządzenia pojedyncze przez `vpc orphan-port suspend` i `dual-active exclude interface-vlan`.',
        'LACP serwerów i strażniki zbieżności: ustandaryzuj `channel-group <id> mode active`, `lacp min-links`, `ip arp synchronize` oraz sekwencję `delay restore` / `delay restore interface-vlan`.'
      ],
      constraints: [
        'Brak tranzytu L3 przez Peer-Link: nie uruchamiaj sąsiedztwa IGP/BGP przez SVI vPC kierującego ruch tranzytowy przez peer-link bez jawnego `layer3 peer-router` i potwierdzonego wsparcia platformy.',
        'Nigdy nie kieruj Keepalive przez Peer-Link: peer-keepalive nie może przechodzić przez peer-link vPC ani jego robocze sieci VLAN.',
        'Zasada symulacji: wszystkie tabele awarii i weryfikacje `show vpc` oznacz jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Złoty szablon NX-OS vPC + tabela przydziału Domain-ID / System-MAC.',
        'Macierz awarii (Keepalive Down, Peer-Link Down, Primary Reload, Dual-Active) + arkusz audytu Type-1/Type-2.',
        'Przewodnik konfiguracji LACP na serwerach i polityki portów orphan.'
      ],
      gradingRubric: [
        { criterion: 'Precyzja domeny vPC, System-MAC i wyboru ról', weight: 25, expectation: 'Przydziela unikalne ID domen sąsiednim parom, jawne `role priority` i synchronizację STP `peer-switch`.' },
        { criterion: 'Mechanika Peer-Link, Keepalive i Dual-Active', weight: 25, expectation: 'Separuje keepalive w OOB, włącza Bridge Assurance na peer-link i poprawnie opisuje zawieszenie secondary oraz `auto-recovery`.' },
        { criterion: 'Spójność Type-1/Type-2 i bezpieczeństwo portów orphan', weight: 25, expectation: 'Eliminuje ciche straty Type-2 przez audyt konfiguracji i świadomie stosuje `vpc orphan-port suspend`.' },
        { criterion: 'Sekwencja zbieżności, wycofanie i obrona projektu', weight: 25, expectation: 'Dostraja `delay restore` + `ip arp synchronize`, definiuje progi przerwania zmian i broni wyboru vPC wobec SVL.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zbuduj każdą parę podu z unikalnym identyfikatorem domeny vPC (`11`–`14` dla ToR, `10` dla agregacji), aby wykluczyć kolizje `system-mac`. Skonfiguruj `peer-keepalive` wyłącznie przez `mgmt0` (`vrf management`) w osobnej sieci OOB, peer-link `Po1` 2×100G z `spanning-tree port type network`, `peer-switch`, `peer-gateway`, `ip arp synchronize`, `auto-recovery reload-delay 240` oraz `delay restore 150`. Stosuj `vpc orphan-port suspend` na niezbędnych portach pojedynczych.',
        addressingMatrix: [
          'Mapa domen vPC: `Agg-Pair = Domain 10` (`system-mac ...0a`), `ToR-Pair-1 = Domain 11` (`...0b`), `ToR-Pair-2 = Domain 12` (`...0c`)',
          'Łącza Keepalive (`vrf management`): `10.100.1.11` ↔ `10.100.1.12` (Agg), `10.100.1.21` ↔ `10.100.1.22` (ToR-1); UDP `3200`, interwał `1000 ms`, timeout `5 s`',
          'Peer-Link (`Po1`): `Eth1/53` + `Eth1/54` (100G QSFP28), `switchport mode trunk`, `vpc peer-link`, `spanning-tree port type network`',
          'Timery zbieżności: `delay restore 150`, `delay restore interface-vlan 30`, `auto-recovery reload-delay 240`, aktywny `graceful consistency-check`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Audyt spójności: uruchom `show vpc consistency-parameters global` oraz `show vpc consistency-parameters interface Po<id>` na każdym kanale; potwierdź 0 niezgodności Type-1 i Type-2.\n' +
          '2. Symulacja awarii: zweryfikuj `show vpc orphan-ports` z rejestrem wyjątków; odłącz keepalive (0 strat ruchu + wpis syslog), przywróć, a następnie wyłącz peer-link (secondary zawiesza vPC i porty `orphan-port suspend`).\n' +
          '3. Kryteria przerwania i wycofania: przerwij zmianę, gdy `graceful consistency-check` zawiedzie lub kanał spadnie poniżej `min-links`. Wycofaj zmiany przez `show diff rollback-patch checkpoint pre-vpc`.\n' +
          '4. Pytania obrony: (a) Co się stanie, gdy Peer-Keepalive padnie jako pierwszy, a 5 minut później padnie Peer-Link? (b) Dlaczego niezgodność MTU Type-2 nie zawiesza kanału, a psuje ruch storage? (c) Kiedy `layer3 peer-router` jest konieczny, a kiedy ryzykowny?'
      }
    }
  );

  // #47: Manufacturing Data Center Redundancy
  regArch(
    {
      id: 'arch-nexus-mfg-dc',
      title: 'Capstone 47: Manufacturing Dual-DC Redundancy (ERP/MES Continuity, Strict Change Windows & Zero Stretched STP)',
      roleFocus: 'Principal Industrial/DC Network Architect · Dual-DC Blast Radius, GIR Maintenance & MES/ERP Resilience',
      businessDrivers:
        'Architect network redundancy across two plant data halls (`MFG-DC-A` and `MFG-DC-B`, 400 m apart on campus fiber) hosting 24×7 ERP, MES, SCADA historian, and automated warehouse control systems where unplanned downtime costs >\$25k/hour and scheduled maintenance is capped at 2-hour Sunday windows.',
      requirements: [
        'Dual-DC Failure-Domain Isolation: Replace a dangerous legacy stretched-VLAN STP bridge between DC-A and DC-B with independent local vPC pods per hall interconnected exclusively via L3 routed DCI links (`OSPF Area 0` or `eBGP` ECMP + BFD) with zero cross-hall STP or FHRP extension.',
        'ERP/MES Application & Database Continuity: Route active-passive DB/MES cluster replication over diverse dark-fiber conduits (`Path-North` and `Path-South`) with deterministic prefix preference (`LOCAL_PREF` / OSPF cost) so failover occurs cleanly without asymmetric stateful firewall drops.',
        '2-Hour Window Maintenance Engineering (GIR): Design Graceful Insertion and Removal (`system mode maintenance`) workflows for individual Nexus 93180YC-FX3 / 9504 switches so one peer drains BGP/OSPF/vPC cleanly before EPLD or NX-OS patching within the 120-minute cap.',
        'Power, Environmental & Spares Readiness: Separate UPS A/B + fire zones, map optical power budgets over 400 m OS2 SMF (`100GBASE-LR4` / `25GBASE-LR`), and define cold-standby RMA restore steps (`checkpoint` + POAP/USB).'
      ],
      constraints: [
        'No Cross-Hall Layer-2 Stretching: Never bridge VLANs or HSRP groups between `MFG-DC-A` and `MFG-DC-B`; application high availability must rely on L3 VIPs, DNS/GSLB, or DB-native replication.',
        'Hard 2-Hour Maintenance Cap: Every software/hardware maintenance procedure must verify drain + rollback fits inside 120 minutes with a 45-minute abort point.',
        'Simulated Evidence: All fiber loss budgets, convergence measurements, and GIR logs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Dual-DC L3 Topology + Diverse Conduit & Optical Power Budget Sheet.',
        'ERP/MES Routing & Stateful Firewall Symmetry Plan (Normal vs DC-A Outage).',
        'GIR 120-Minute Maintenance Runbook + T+75m Abort/Rollback Procedure.'
      ],
      gradingRubric: [
        { criterion: 'Blast Radius Isolation & Zero L2 Stretch', weight: 25, expectation: 'Eliminates cross-DC STP/broadcast domains cleanly, enforcing L3 DCI with diverse fiber conduits.' },
        { criterion: 'ERP/MES Routing Determinism & FW Symmetry', weight: 25, expectation: 'Aligns BGP/OSPF path preference with stateful firewall active paths to avoid asymmetric drops during DC failover.' },
        { criterion: 'GIR Maintenance & 2-Hour Window Feasibility', weight: 25, expectation: 'Uses NX-OS GIR/drain sequencing, pre-stage image validation, and realistic T+75m abort gates.' },
        { criterion: 'Optical Budgets, Power Diversity & Defense Q&A', weight: 25, expectation: 'Verifies OS2 SMF Tx/Rx dBm margins, dual-UPS feeds, and defends L3 DCI against application-team L2 requests.' }
      ],
      referenceSolution: {
        hldSummary:
          'Operate `MFG-DC-A` and `MFG-DC-B` as two self-contained vPC pods (`Domain 21` in DC-A, `Domain 22` in DC-B) with completely disjoint server VLANs (`10.110.0.0/16` in DC-A, `10.111.0.0/16` in DC-B). Connect the halls over two physically diverse OS2 SMF conduits carrying `2×100GBASE-LR4` (or `25GBASE-LR`) L3 `/31` routed links running eBGP + BFD (`150 ms × 3`, tuned to avoid ISSU false flaps). Route ERP/MES client traffic through an active-standby NGFW cluster aligned to DC-A primary preference, shifting deterministically to DC-B on link/node loss. Enforce GIR (`system mode maintenance` custom profile) for all Sunday patches.',
        addressingMatrix: [
          'DC-A Local Pod (`Domain 21`): Server Subnets `10.110.10.0/24` (ERP), `10.110.20.0/24` (MES), `10.110.30.0/24` (DB-Rep); OOB `10.110.250.0/24`',
          'DC-B Local Pod (`Domain 22`): Server Subnets `10.111.10.0/24` (ERP-Standby), `10.111.20.0/24` (MES-Standby), `10.111.30.0/24` (DB-Rep); OOB `10.111.250.0/24`',
          'Diverse L3 DCI Links (`no switchport` `/31` eBGP `AS 65201` ↔ `AS 65202`): `10.119.0.0/31` (North Conduit), `10.119.0.2/31` (South Conduit)',
          '400 m OS2 SMF Optical Budget (Simulated): ~0.16 dB fiber loss + 2×0.5 dB patch connectors + 0.5 dB splice ≈ 1.7 dB total attenuation vs ~6–10 dB link budget on `100GBASE-LR4` / `25GBASE-LR`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Zero L2 Bleed Check: Confirm STP root bridges in DC-A and DC-B are strictly local (`show spanning-tree root`) and zero L2 BPDUs cross DCI ports.\n' +
          '2. Conduit Cut & ERP Failover Test: Shut `North Conduit` DCI link; verify BFD triggers BGP re-convergence onto `South Conduit` with zero MES session resets.\n' +
          '3. Abort & Rollback Criteria (120-Min Window): At `T+75 min`, if single-node GIR upgrade fails health checks (`show vpc`, `show bgp summary`, `show module`), immediately execute `no system mode maintenance` (or revert boot variable + `reload` to pre-upgrade NX-OS image and `checkpoint` config) to guarantee production parity before `T+120 min`.\n' +
          '4. Architecture Defense Qs: (a) How do you push back when the MES vendor demands stretched L2 VLANs across both halls? (b) Why does GIR reduce blast radius compared to manual `shutdown` of uplinks? (c) What happens if BFD timers are set too aggressively (e.g., 50 ms) without hardware offload?'
      }
    },
    {
      title: 'Проєкт 47: Відмовостійкість двох виробничих ЦОД (безперервність ERP/MES, жорсткі вікна змін і заборона розтягнутого STP)',
      roleFocus: 'Головний архітектор промислових мереж/ЦОД · Ізоляція відмов між ЦОД, обслуговування GIR та стійкість MES/ERP',
      businessDrivers:
        'Спроєктувати мережеву відмовостійкість між двома виробничими залами ЦОД (`MFG-DC-A` та `MFG-DC-B`, 400 м по кампусній оптиці), де працюють цілодобові ERP, MES, SCADA-архіви та автоматизований склад, а година простою коштує >\$25k при вікні обслуговування не більше 2 годин у неділю.',
      requirements: [
        'Ізоляція доменів відмов між двома ЦОД: замінити небезпечний розтягнутий L2 STP-міст між DC-A і DC-B на незалежні локальні поди vPC у кожному залі, зʼєднані виключно маршрутизованими L3 DCI-лінками (`OSPF Area 0` або `eBGP` ECMP + BFD) без розтягування STP чи FHRP.',
        'Безперервність кластерів ERP/MES і БД: пустити реплікацію active-passive по двох незалежних оптичних трасах (`Path-North` і `Path-South`) із детермінованим пріоритетом префіксів (`LOCAL_PREF` / вартість OSPF) без асиметричних дропів на фаєрволах.',
        'Інженерія вікна обслуговування 2 години (GIR): спроєктувати процедуру Graceful Insertion and Removal (`system mode maintenance`) для одиночних Nexus 93180YC-FX3 / 9504, щоб перед оновленням EPLD чи NX-OS трафік чисто сходив з вузла в межах 120-хвилинного ліміту.',
        'Живлення, середовище та готовність до RMA: розділити ДБЖ A/B та протипожежні зони, розрахувати оптичний бюджет на 400 м OS2 SMF (`100GBASE-LR4` / `25GBASE-LR`) і описати відновлення холодного резерву (`checkpoint` + POAP/USB).'
      ],
      constraints: [
        'Заборона L2-розтягування між залами: ніколи не зʼєднувати VLAN або групи HSRP між `MFG-DC-A` і `MFG-DC-B`; відмовостійкість застосунків має спиратися на L3 VIP, DNS/GSLB або реплікацію БД.',
        'Жорсткий ліміт 2 години: кожна процедура оновлення повинна вміщати виведення та відкат у 120 хвилин із точкою зупинки на 75-й хвилині.',
        'Simulated Evidence: усі бюджети загасання, таймінги збіжності та журнали GIR є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Топологія Dual-DC L3 + схема незалежних кабельних трас і оптичного бюджету.',
        'План маршрутизації ERP/MES і симетрії фаєрволів (штатний режим проти відмови DC-A).',
        'Runbook 120-хвилинного обслуговування через GIR + процедура зупинки/відкату на T+75 хв.'
      ],
      gradingRubric: [
        { criterion: 'Ізоляція радіуса відмов і відсутність L2-розтягування', weight: 25, expectation: 'Чисто прибирає міжзальний STP/broadcast і будує L3 DCI по різних оптичних трасах.' },
        { criterion: 'Детермінізм маршрутизації ERP/MES і симетрія FW', weight: 25, expectation: 'Узгоджує вибір маршрутів BGP/OSPF з активними шляхами stateful-фаєрвола при перемиканні ЦОД.' },
        { criterion: 'Обслуговування GIR і реальність 2-годинного вікна', weight: 25, expectation: 'Застосовує NX-OS GIR, попереднє завантаження образів і реалістичний рубіж зупинки T+75 хв.' },
        { criterion: 'Оптичний бюджет, рознесене живлення та захист рішення', weight: 25, expectation: 'Підтверджує запас Tx/Rx dBm на OS2 SMF, живлення від двох ДБЖ і аргументує L3 DCI перед командою застосунків.' }
      ],
      referenceSolution: {
        hldSummary:
          'Експлуатувати `MFG-DC-A` і `MFG-DC-B` як два автономні поди vPC (`Domain 21` у DC-A, `Domain 22` у DC-B) із повністю непересічними серверними підмережами (`10.110.0.0/16` у DC-A, `10.111.0.0/16` у DC-B). Зʼєднати зали двома фізично рознесеними трасами OS2 SMF із L3 `/31` лінками `2×100GBASE-LR4` під керуванням eBGP + BFD (`150 ms × 3`). Спрямовувати клієнтський трафік ERP/MES через кластер active-standby NGFW із детермінованим пріоритетом DC-A та використовувати GIR (`system mode maintenance`) для недільних робіт.',
        addressingMatrix: [
          'Локальний под DC-A (`Domain 21`): серверні підмережі `10.110.10.0/24` (ERP), `10.110.20.0/24` (MES), `10.110.30.0/24` (DB-Rep); OOB `10.110.250.0/24`',
          'Локальний под DC-B (`Domain 22`): серверні підмережі `10.111.10.0/24` (ERP-Standby), `10.111.20.0/24` (MES-Standby), `10.111.30.0/24` (DB-Rep); OOB `10.111.250.0/24`',
          'Рознесені L3 DCI-лінки (`no switchport` `/31` eBGP `AS 65201` ↔ `AS 65202`): `10.119.0.0/31` (Північна траса), `10.119.0.2/31` (Південна траса)',
          'Оптичний бюджет 400 м OS2 SMF (Simulated): ~0.16 дБ втрат волокна + 2×0.5 дБ патчі + 0.5 дБ зварки ≈ 1.7 дБ загалом проти запасу ~6–10 дБ на `100GBASE-LR4` / `25GBASE-LR`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Перевірка відсутності L2-перетікання: переконатися, що кореневі мости STP у DC-A та DC-B є локальними (`show spanning-tree root`) і BPDU не виходять на порти DCI.\n' +
          '2. Тест обриву траси та перемикання ERP: вимкнути `North Conduit`; підтвердити переключення BGP по BFD на `South Conduit` без розриву сесій MES.\n' +
          '3. Критерії зупинки та відкату (вікно 120 хв): на позначці `T+75 хв`, якщо вузол після GIR-оновлення не проходить перевірки (`show vpc`, `show bgp summary`, `show module`), негайно виконати `no system mode maintenance` (або повернути boot-змінну та перезавантажити попередній образ NX-OS із `checkpoint`) до `T+120 хв`.\n' +
          '4. Питання захисту: (a) Як аргументовано відмовити вендору MES у розтягуванні L2 VLAN між двома залами? (b) Чому GIR безпечніший за ручний `shutdown` аплінків? (c) Що станеться за надто агресивного BFD (50 мс) без апаратного розвантаження?'
      }
    },
    {
      title: 'Projekt 47: Redundancja dwóch przemysłowych Data Center (ciągłość ERP/MES, wąskie okna zmian i zakaz rozciągniętego STP)',
      roleFocus: 'Główny architekt sieci przemysłowych/DC · Izolacja awarii między DC, utrzymanie GIR i odporność MES/ERP',
      businessDrivers:
        'Zaprojektuj redundancję sieciową między dwiema halami Data Center zakładu (`MFG-DC-A` i `MFG-DC-B`, 400 m po światłowodzie kampusowym), utrzymującymi systemy 24×7 ERP, MES, archiwum SCADA i automatyczny magazyn, gdzie godzina przestoju kosztuje >\$25k, a okno serwisowe trwa maksymalnie 2 godziny w niedzielę.',
      requirements: [
        'Izolacja domen awarii Dual-DC: zastąp ryzykowny mostek STP rozciągnięty między DC-A i DC-B niezależnymi lokalnymi podami vPC w każdej hali, połączonymi wyłącznie trasowanymi łączami L3 DCI (`OSPF Area 0` lub `eBGP` ECMP + BFD) bez rozciągania STP i FHRP.',
        'Ciągłość aplikacji i baz ERP/MES: poprowadź replikację klastrów active-passive dwoma rozłącznymi trasami światłowodowymi (`Path-North` i `Path-South`) z deterministyczną preferencją tras (`LOCAL_PREF` / koszt OSPF), eliminując asymetryczne dropy na zaporach.',
        'Inżynieria 2-godzinnego okna serwisowego (GIR): zaplanuj procedury Graceful Insertion and Removal (`system mode maintenance`) dla pojedynczych przełączników Nexus 93180YC-FX3 / 9504, aby bezpiecznie opróżnić ruch przed aktualizacją EPLD/NX-OS w limicie 120 minut.',
        'Zasilanie, środowisko i gotowość RMA: rozdziel tory UPS A/B i strefy pożarowe, oblicz budżet mocy optycznej na 400 m OS2 SMF (`100GBASE-LR4` / `25GBASE-LR`) oraz opisz odtworzenie z zimnego zapasu (`checkpoint` + POAP/USB).'
      ],
      constraints: [
        'Zakaz rozciągania Layer-2 między halami: nigdy nie mostkuj sieci VLAN ani grup HSRP między `MFG-DC-A` i `MFG-DC-B`; HA aplikacji opiera się na L3 VIP, DNS/GSLB lub replikacji DB.',
        'Twardy limit 2 godzin: każda procedura serwisowa musi zmieścić opróżnienie i wycofanie zmian w 120 minutach z punktem przerwania w 75. minucie.',
        'Simulated Evidence: wszystkie budżety tłumienia, czasy zbieżności i logi GIR są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Topologia Dual-DC L3 + schemat rozłącznych tras kablowych i arkusz budżetu optycznego.',
        'Plan routingu ERP/MES i symetrii zapór stanowych (praca normalna vs awaria DC-A).',
        'Runbook 120-minutowego okna serwisowego GIR + procedura przerwania/wycofania T+75 min.'
      ],
      gradingRubric: [
        { criterion: 'Izolacja promienia awarii i brak rozciągniętego L2', weight: 25, expectation: 'Całkowicie usuwa międzyhalowe domeny STP/broadcast i buduje L3 DCI na rozłącznych trasach światłowodowych.' },
        { criterion: 'Determinizm routingu ERP/MES i symetria FW', weight: 25, expectation: 'Uzgodnia wybór ścieżek BGP/OSPF z aktywnymi ścieżkami zapory stanowej podczas przełączenia DC.' },
        { criterion: 'Serwis GIR i wykonalność okna 2-godzinnego', weight: 25, expectation: 'Wykorzystuje NX-OS GIR, wstępne wgrywanie obrazów i realistyczny próg przerwania T+75 min.' },
        { criterion: 'Budżety optyczne, dywersyfikacja zasilania i obrona', weight: 25, expectation: 'Weryfikuje margines dBm na OS2 SMF, podwójne zasilanie UPS i broni L3 DCI przed żądaniami L2 ze strony zespołu aplikacji.' }
      ],
      referenceSolution: {
        hldSummary:
          'Utrzymuj `MFG-DC-A` i `MFG-DC-B` jako dwa autonomiczne pody vPC (`Domain 21` w DC-A, `Domain 22` w DC-B) z rozłącznymi podsieciami serwerowymi (`10.110.0.0/16` w DC-A, `10.111.0.0/16` w DC-B). Połącz hale dwoma fizycznie rozdzielonymi kanałami OS2 SMF z trasowanymi łączami L3 `/31` `2×100GBASE-LR4` i eBGP + BFD (`150 ms × 3`). Kieruj ruch ERP/MES przez klaster active-standby NGFW z preferencją na DC-A i stosuj GIR (`system mode maintenance`) w oknach niedzielnych.',
        addressingMatrix: [
          'Lokalny pod DC-A (`Domain 21`): podsieci `10.110.10.0/24` (ERP), `10.110.20.0/24` (MES), `10.110.30.0/24` (DB-Rep); OOB `10.110.250.0/24`',
          'Lokalny pod DC-B (`Domain 22`): podsieci `10.111.10.0/24` (ERP-Standby), `10.111.20.0/24` (MES-Standby), `10.111.30.0/24` (DB-Rep); OOB `10.111.250.0/24`',
          'Rozłączne łącza L3 DCI (`no switchport` `/31` eBGP `AS 65201` ↔ `AS 65202`): `10.119.0.0/31` (Trasa Północna), `10.119.0.2/31` (Trasa Południowa)',
          'Budżet optyczny 400 m OS2 SMF (Simulated): ~0.16 dB tłumienia włókna + 2×0.5 dB złącza + 0.5 dB spawy ≈ 1.7 dB wobec budżetu ~6–10 dB dla `100GBASE-LR4` / `25GBASE-LR`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Test braku wycieku L2: potwierdź, że mosty korzeniowe STP w DC-A i DC-B są lokalne (`show spanning-tree root`) i żadne BPDU nie przechodzą przez DCI.\n' +
          '2. Test przerwania trasy i failover ERP: wyłącz `North Conduit`; potwierdź zbieżność BGP przez BFD na `South Conduit` bez zrywania sesji MES.\n' +
          '3. Kryteria przerwania i wycofania (okno 120 min): w minucie `T+75 min`, jeśli węzeł po aktualizacji GIR nie przechodzi kontroli (`show vpc`, `show bgp summary`, `show module`), wykonaj `no system mode maintenance` (lub przywróć zmienną boot i przeładuj poprzedni obraz NX-OS z `checkpoint`) przed `T+120 min`.\n' +
          '4. Pytania obrony: (a) Jak odeprzeć żądanie dostawcy MES dotyczące rozciągnięcia L2 VLAN między halami? (b) Dlaczego GIR zmniejsza promień awarii w porównaniu z ręcznym `shutdown` uplinków? (c) Czym grozi zbyt agresywne BFD (50 ms) bez odciążenia sprzętowego?'
      }
    }
  );

  // #48: Virtualization Cluster Network Architecture
  regArch(
    {
      id: 'arch-nexus-virt-cluster',
      title: 'Capstone 48: Virtualization Cluster Network Architecture (VMware ESXi + iSCSI/NFS Storage & Asymmetric Return Protection)',
      roleFocus: 'Senior DC Compute & Storage Network Architect · ESXi Teaming, iSCSI Multipathing, NFS/vPC & Jumbo Frames',
      businessDrivers:
        'Design the Nexus 93180YC-FX3 vPC ToR fabric for a 16-host VMware ESXi virtualization cluster (`CLUST-VIRT-01`, 2×25G + 2×25G NICs per host) running simultaneous VM production VLANs, vMotion, dual-fabric iSCSI block storage, and an HA NAS/NFS appliance without storage path timeouts or asymmetric vPC drops.',
      requirements: [
        'ESXi Host Teaming vs Nexus vPC Alignment: Map `vmnic0/vmnic1` (Prod + vMotion + Management) to a dual-chassis LACP `mode active` vPC (`Route Based on IP Hash` / VDS LACP) while explicitly keeping `vmnic2/vmnic3` for iSCSI VMkernel NICs on **independent non-vPC access VLANs** (Fabric-A on Leaf-A, Fabric-B on Leaf-B) for clean MPIO/round-robin without LACP port-binding conflicts.',
        'NFS / NAS Asymmetric Return & `peer-gateway`: Explain why NAS/NFS arrays or storage heads that ignore FHRP virtual MACs and reply directly to the physical router MAC cause peer-link hairpins or drops, and enforce `peer-gateway` (plus `peer-gateway exclude-vlan` where FHRP-aware protocols demand it).',
        'End-to-End Jumbo MTU 9000 Consistency: Enforce `mtu 9216` on Nexus physical ports/port-channels and `mtu 9000` on storage/vMotion SVIs, ensuring zero Type-2 silent MTU mismatches between Leaf-A and Leaf-B.',
        'Edge Port Fast-Convergence & Loop Protection: Configure `spanning-tree port type edge trunk` + `bpduguard enable` on ESXi host trunks while documenting why `port type edge` must never be set blindly on virtual switches running nested STP.'
      ],
      constraints: [
        'No LACP on iSCSI MPIO VMkernel Ports: Keep iSCSI Path-A and Path-B physically/logically isolated across Leaf-A and Leaf-B (`1:1` VMkernel-to-uplink binding) rather than bundling iSCSI ports inside a single LACP vPC.',
        'Strict Jumbo Consistency: Any MTU discrepancy across Leaf-A, Leaf-B, peer-link, or ESXi vSwitch is a release blocker.',
        'Simulated Evidence: All `vmkping` jumbo checks and storage path failover claims are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'ESXi vSwitch / VDS-to-Nexus Port-Mapping Diagram (Prod LACP vPC vs Isolated iSCSI A/B vs NFS).',
        'VLAN, SVI MTU, vPC Consistency & `peer-gateway` Configuration Matrix.',
        'Storage Path Failover Test Plan & Abort/Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'ESXi NIC Teaming vs vPC & iSCSI MPIO Separation', weight: 30, expectation: 'Properly pairs VDS LACP with vPC for VM/vMotion traffic while isolating iSCSI Path-A/Path-B as non-LACP single-path VLANs.' },
        { criterion: 'NFS Asymmetric Return & `peer-gateway` Engineering', weight: 25, expectation: 'Addresses storage appliance direct-MAC reply behavior via `peer-gateway` and explains peer-link loop-avoidance risk without it.' },
        { criterion: 'Jumbo Frame MTU Alignment & Type-2 Guardrails', weight: 25, expectation: 'Aligns 9216 physical / 9000 SVI / 9000 vSwitch MTU uniformly and audits Type-2 parameters between vPC peers.' },
        { criterion: 'Edge STP Hardening, Abort Gates & Defense Q&A', weight: 20, expectation: 'Applies `port type edge trunk` + BPDU Guard safely, sets storage I/O abort thresholds, and defends MPIO vs LACP cleanly.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy two Nexus 93180YC-FX3 ToR switches (`VIRT-LEAF-A` / `VIRT-LEAF-B`, vPC Domain 30). Connect each ESXi host’s `vmnic0/1` to a dual-homed LACP `mode active` vPC (`VDS` LACP enabled, `spanning-tree port type edge trunk` + `bpduguard`) carrying Management (`VLAN 10`), vMotion (`VLAN 20`, MTU 9000), and VM Production (`VLAN 30-39`), plus NFS (`VLAN 40`, MTU 9000) protected by `peer-gateway`. Connect `vmnic2` strictly to `VIRT-LEAF-A` (`VLAN 51 iSCSI-A`, non-vPC access/trunk) and `vmnic3` strictly to `VIRT-LEAF-B` (`VLAN 52 iSCSI-B`, non-vPC) so VMware MPIO binds one VMkernel per fabric with deterministic path failover.',
        addressingMatrix: [
          'ESXi Prod / Mgmt / vMotion (vPC LACP): `VLAN 10 Mgmt` `10.120.10.0/24` (MTU 1500), `VLAN 20 vMotion` `10.120.20.0/24` (MTU 9000), `VLAN 30 Prod-VMs` `10.120.30.0/24`',
          'NFS Storage (`VLAN 40`, vPC + `peer-gateway`): `10.120.40.0/24` (MTU 9000), SVIs on Leaf-A/B with HSRPv2 VIP `.1`',
          'Isolated iSCSI Fabrics (Non-vPC, Non-Routed L2 per Fabric): `VLAN 51 iSCSI-A` `10.120.51.0/24` (Leaf-A only, MTU 9000), `VLAN 52 iSCSI-B` `10.120.52.0/24` (Leaf-B only, MTU 9000)',
          'Physical MTU Baseline: `mtu 9216` on all 25G/100G Nexus ports & `Po1` peer-link; `mtu 9000` on SVIs `20/40` and ESXi VDS/VMkernel ports.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Jumbo End-to-End Proof: From ESXi VMkernel CLI run `vmkping -I vmk1 -s 8972 -d <target>` across both iSCSI-A/B and NFS VLANs; verify 0% loss and identical `mtu 9216` in `show vpc consistency-parameters`.\n' +
          '2. MPIO & vPC Failover Test: Place Leaf-A into maintenance / shut `vmnic2` uplink on canary host; confirm iSCSI transitions to Path-B within MPIO timeout (<5s) and NFS remains active via Leaf-B with `peer-gateway` hit counters.\n' +
          '3. Abort & Rollback Criteria: Abort cutover if storage latency spikes >20 ms, if `vmkping -s 8972 -d` drops, or if `show vpc orphan-ports` flags unexpected hosts. Rollback host port-channel/VDS config using ESXi VDS auto-rollback + NX-OS `checkpoint`.\n' +
          '4. Architecture Defense Qs: (a) Why is bundling iSCSI ports into LACP vPC an anti-pattern compared to isolated Fabric-A / Fabric-B VLANs? (b) How does `peer-gateway` prevent silent drops on an NFS head replying to the switch burn-in MAC? (c) Why do we configure `mtu 9216` on physical interfaces while setting `mtu 9000` on SVIs and hosts?'
      }
    },
    {
      title: 'Проєкт 48: Мережева архітектура кластера віртуалізації (VMware ESXi + сховища iSCSI/NFS і захист від асиметричного повернення)',
      roleFocus: 'Старший архітектор мереж обчислень і СЗД · Тімінг ESXi, багатошляховість iSCSI, NFS/vPC та Jumbo-кадри',
      businessDrivers:
        'Спроєктувати фабрику ToR на Nexus 93180YC-FX3 vPC для 16-вузлового кластера VMware ESXi (`CLUST-VIRT-01`, 2×25G + 2×25G NIC на хост), що одночасно обслуговує виробничі VLAN ВМ, vMotion, двофабричний блоковий доступ iSCSI та HA масив NAS/NFS без таймаутів сховища чи асиметричних дропів vPC.',
      requirements: [
        'Узгодження тімінгу ESXi та Nexus vPC: привʼязати `vmnic0/vmnic1` (Prod + vMotion + Mgmt) до двоплечового LACP `mode active` vPC (`Route Based on IP Hash` / VDS LACP), але залишити `vmnic2/vmnic3` для інтерфейсів VMkernel iSCSI у **незалежних non-vPC VLAN** (Fabric-A на Leaf-A, Fabric-B на Leaf-B) для чистого MPIO без конфліктів LACP.',
        'Асиметричне повернення NFS/NAS і `peer-gateway`: пояснити, чому масиви NAS/NFS, що ігнорують віртуальний MAC FHRP і відповідають на фізичний MAC маршрутизатора, спричиняють петлі чи дропи через peer-link, та увімкнути `peer-gateway` (плюс `peer-gateway exclude-vlan` де потрібно).',
        'Наскрізна узгодженість Jumbo MTU 9000: задати `mtu 9216` на фізичних портах/порт-каналах Nexus і `mtu 9000` на SVI сховища та vMotion без жодних тихих розбіжностей Type-2 між Leaf-A та Leaf-B.',
        'Швидка збіжність edge-портів і захист від петель: налаштувати `spanning-tree port type edge trunk` + `bpduguard enable` на транках до ESXi, пояснивши ризики для вкладених STP.'
      ],
      constraints: [
        'Заборона LACP для VMkernel-портів iSCSI: ізолювати Path-A і Path-B фізично/логічно між Leaf-A та Leaf-B (привʼязка `1:1`) замість обʼєднання iSCSI у LACP vPC.',
        'Сувора узгодженість Jumbo: будь-яка розбіжність MTU між Leaf-A, Leaf-B, peer-link або ESXi vSwitch блокує реліз.',
        'Simulated Evidence: усі перевірки `vmkping` jumbo та перемикання шляхів сховища є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема привʼязки портів ESXi vSwitch / VDS до Nexus (Prod LACP vPC проти ізольованих iSCSI A/B і NFS).',
        'Матриця VLAN, SVI MTU, узгодженості vPC та налаштувань `peer-gateway`.',
        'План тестування відмови шляхів сховища + runbook зупинки/відкату.'
      ],
      gradingRubric: [
        { criterion: 'Тімінг ESXi проти vPC і розділення iSCSI MPIO', weight: 30, expectation: 'Коректно поєднує VDS LACP з vPC для ВМ/vMotion і ізолює iSCSI Path-A/Path-B у окремих non-LACP VLAN.' },
        { criterion: 'Асиметричне повернення NFS та інженерія `peer-gateway`', weight: 25, expectation: 'Вирішує відповіді масиву на фізичний MAC через `peer-gateway` і пояснює ризик правила запобігання петлям peer-link.' },
        { criterion: 'Вирівнювання Jumbo MTU і контроль Type-2', weight: 25, expectation: 'Уніфікує MTU 9216 фізично / 9000 на SVI та vSwitch і перевіряє параметри Type-2 між вузлами vPC.' },
        { criterion: 'Захист edge-портів STP, критерії зупинки та захист дизайну', weight: 20, expectation: 'Безпечно застосовує `port type edge trunk` + BPDU Guard, задає пороги затримки СЗД і аргументує MPIO проти LACP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути пару ToR Nexus 93180YC-FX3 (`VIRT-LEAF-A` / `VIRT-LEAF-B`, vPC Domain 30). Підключити `vmnic0/1` кожного ESXi до vPC LACP `mode active` (VDS LACP, `spanning-tree port type edge trunk` + `bpduguard`) для Management (`VLAN 10`), vMotion (`VLAN 20`, MTU 9000), ВМ (`VLAN 30-39`) та NFS (`VLAN 40`, MTU 9000, захищений `peer-gateway`). Підключити `vmnic2` виключно до `VIRT-LEAF-A` (`VLAN 51 iSCSI-A`, non-vPC) і `vmnic3` до `VIRT-LEAF-B` (`VLAN 52 iSCSI-B`, non-vPC) для детермінованого MPIO.',
        addressingMatrix: [
          'ESXi Prod / Mgmt / vMotion (vPC LACP): `VLAN 10 Mgmt` `10.120.10.0/24` (MTU 1500), `VLAN 20 vMotion` `10.120.20.0/24` (MTU 9000), `VLAN 30 Prod-VMs` `10.120.30.0/24`',
          'Сховище NFS (`VLAN 40`, vPC + `peer-gateway`): `10.120.40.0/24` (MTU 9000), SVI на Leaf-A/B із VIP HSRPv2 `.1`',
          'Ізольовані фабрики iSCSI (Non-vPC, немаршрутизований L2): `VLAN 51 iSCSI-A` `10.120.51.0/24` (лише Leaf-A, MTU 9000), `VLAN 52 iSCSI-B` `10.120.52.0/24` (лише Leaf-B, MTU 9000)',
          'Базовий фізичний MTU: `mtu 9216` на всіх портах 25G/100G Nexus і peer-link `Po1`; `mtu 9000` на SVI `20/40` та VMkernel ESXi.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Наскрізний тест Jumbo: з CLI VMkernel ESXi виконати `vmkping -I vmk1 -s 8972 -d <target>` у VLAN iSCSI-A/B та NFS; підтвердити 0% втрат і однаковий `mtu 9216` у `show vpc consistency-parameters`.\n' +
          '2. Тест перемикання MPIO і vPC: вивести Leaf-A в обслуговування або вимкнути `vmnic2` на тестовому хості; підтвердити перехід iSCSI на Path-B (<5с) і роботу NFS через Leaf-B із `peer-gateway`.\n' +
          '3. Критерії зупинки та відкату: зупинити переключення при стрибку затримки СЗД >20 мс, втраті пакетів `vmkping -s 8972 -d` або появі несподіваних портів у `show vpc orphan-ports`. Відкат через ESXi VDS auto-rollback + NX-OS `checkpoint`.\n' +
          '4. Питання захисту: (a) Чому обʼєднання портів iSCSI у LACP vPC є антипатерном порівняно з ізольованими VLAN Fabric-A/Fabric-B? (b) Як `peer-gateway` запобігає тихим дропам, коли NFS відповідає на burn-in MAC комутатора? (c) Навіщо ставити `mtu 9216` на фізичних портах при `mtu 9000` на SVI?'
      }
    },
    {
      title: 'Projekt 48: Architektura sieci klastra wirtualizacji (VMware ESXi + pamięci iSCSI/NFS i ochrona przed ruchem asymetrycznym)',
      roleFocus: 'Starszy architekt sieci Compute & Storage DC · Teaming ESXi, wielościeżkowość iSCSI, NFS/vPC i ramki Jumbo',
      businessDrivers:
        'Zaprojektuj warstwę ToR na parze Nexus 93180YC-FX3 vPC dla 16-hostowego klastra VMware ESXi (`CLUST-VIRT-01`, 2×25G + 2×25G NIC na host), obsługującego jednocześnie sieci VLAN maszyn wirtualnych, vMotion, dwuścieżkowe iSCSI oraz macierz NAS/NFS HA bez przerw w pamięci masowej i asymetrycznych strat vPC.',
      requirements: [
        'Dopasowanie teamingów ESXi i Nexus vPC: przypisz `vmnic0/vmnic1` (Prod + vMotion + Mgmt) do vPC LACP `mode active` (`Route Based on IP Hash` / VDS LACP), natomiast `vmnic2/vmnic3` dla portów VMkernel iSCSI pozostaw w **niezależnych sieciach VLAN non-vPC** (Fabric-A na Leaf-A, Fabric-B na Leaf-B) dla czystego MPIO bez konfliktów LACP.',
        'Asymetryczny powrót NFS/NAS i `peer-gateway`: wyjaśnij, dlaczego macierze NAS/NFS ignorujące wirtualny MAC FHRP i odpowiadające na fizyczny MAC routera powodują ruch przez peer-link lub dropy, i wymuś `peer-gateway` (oraz `peer-gateway exclude-vlan` tam, gdzie to wymagane).',
        'Spójność Jumbo MTU 9000 end-to-end: ustaw `mtu 9216` na portach fizycznych/kanałach Nexus oraz `mtu 9000` na SVI pamięci masowej i vMotion bez cichych niezgodności Type-2 między Leaf-A i Leaf-B.',
        'Szybka zbieżność portów brzegowych i ochrona przed pętlami: skonfiguruj `spanning-tree port type edge trunk` + `bpduguard enable` na trunkach do ESXi, opisując ryzyko dla zagnieżdżonego STP.'
      ],
      constraints: [
        'Zakaz LACP na portach VMkernel iSCSI: utrzymuj Path-A i Path-B fizycznie i logicznie odseparowane między Leaf-A i Leaf-B (wiązanie `1:1`) zamiast łączenia iSCSI w jeden kanał LACP vPC.',
        'Ścisła spójność Jumbo: każda rozbieżność MTU między Leaf-A, Leaf-B, peer-link lub ESXi vSwitch blokuje wdrożenie.',
        'Simulated Evidence: wszystkie testy `vmkping` jumbo oraz czasy przełączenia ścieżek storage oznaczono jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Schemat mapowania portów ESXi vSwitch / VDS do Nexus (Prod LACP vPC vs odizolowane iSCSI A/B vs NFS).',
        'Macierz konfiguracji VLAN, SVI MTU, spójności vPC i `peer-gateway`.',
        'Plan testów przełączania ścieżek storage oraz procedura przerwania/wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Teaming ESXi vs vPC i separacja iSCSI MPIO', weight: 30, expectation: 'Poprawnie łączy VDS LACP z vPC dla VM/vMotion oraz izoluje iSCSI Path-A/Path-B w osobnych VLAN bez LACP.' },
        { criterion: 'Asymetryczny powrót NFS i inżynieria `peer-gateway`', weight: 25, expectation: 'Rozwiązuje problem odpowiedzi macierzy na fizyczny MAC przez `peer-gateway` i wyjaśnia ryzyko reguły zapobiegania pętlom peer-link.' },
        { criterion: 'Wyrównanie Jumbo MTU i kontrola Type-2', weight: 25, expectation: 'Ujednolica MTU 9216 fizycznie / 9000 na SVI i vSwitch oraz audytuje parametry Type-2 między partnerami vPC.' },
        { criterion: 'Utwardzenie brzegowe STP, bramki przerwania i obrona', weight: 20, expectation: 'Bezpiecznie stosuje `port type edge trunk` + BPDU Guard, określa progi opóźnień storage i broni MPIO wobec LACP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż parę ToR Nexus 93180YC-FX3 (`VIRT-LEAF-A` / `VIRT-LEAF-B`, vPC Domain 30). Podłącz `vmnic0/1` każdego hosta ESXi do vPC LACP `mode active` (VDS LACP, `spanning-tree port type edge trunk` + `bpduguard`) dla Management (`VLAN 10`), vMotion (`VLAN 20`, MTU 9000), VM (`VLAN 30-39`) oraz NFS (`VLAN 40`, MTU 9000 z `peer-gateway`). Podłącz `vmnic2` wyłącznie do `VIRT-LEAF-A` (`VLAN 51 iSCSI-A`, non-vPC) i `vmnic3` do `VIRT-LEAF-B` (`VLAN 52 iSCSI-B`, non-vPC) dla deterministycznego MPIO.',
        addressingMatrix: [
          'ESXi Prod / Mgmt / vMotion (vPC LACP): `VLAN 10 Mgmt` `10.120.10.0/24` (MTU 1500), `VLAN 20 vMotion` `10.120.20.0/24` (MTU 9000), `VLAN 30 Prod-VMs` `10.120.30.0/24`',
          'Pamięć NFS (`VLAN 40`, vPC + `peer-gateway`): `10.120.40.0/24` (MTU 9000), SVI na Leaf-A/B z VIP HSRPv2 `.1`',
          'Izolowane fabryki iSCSI (Non-vPC, nieroutowane L2): `VLAN 51 iSCSI-A` `10.120.51.0/24` (tylko Leaf-A, MTU 9000), `VLAN 52 iSCSI-B` `10.120.52.0/24` (tylko Leaf-B, MTU 9000)',
          'Baza fizyczna MTU: `mtu 9216` na wszystkich portach 25G/100G Nexus i peer-link `Po1`; `mtu 9000` na SVI `20/40` oraz VMkernel ESXi.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Test Jumbo end-to-end: z CLI VMkernel ESXi uruchom `vmkping -I vmk1 -s 8972 -d <target>` w VLAN iSCSI-A/B oraz NFS; potwierdź 0% strat i zgodne `mtu 9216` w `show vpc consistency-parameters`.\n' +
          '2. Test przełączania MPIO i vPC: wprowadź Leaf-A w utrzymanie lub wyłącz `vmnic2` na hoście testowym; potwierdź przejście iSCSI na Path-B (<5s) i działanie NFS przez Leaf-B z `peer-gateway`.\n' +
          '3. Kryteria przerwania i wycofania: przerwij przełączenie przy skoku opóźnień storage >20 ms, stracie pakietów `vmkping -s 8972 -d` lub niespodziewanych portach w `show vpc orphan-ports`. Wycofaj przez ESXi VDS auto-rollback + NX-OS `checkpoint`.\n' +
          '4. Pytania obrony: (a) Dlaczego łączenie portów iSCSI w LACP vPC jest antywzorcem wobec odizolowanych VLAN Fabric-A/Fabric-B? (b) Jak `peer-gateway` zapobiega cichym stratom, gdy NFS odpowiada na burn-in MAC przełącznika? (c) Dlaczego ustawiamy `mtu 9216` na portach fizycznych przy `mtu 9000` na SVI?'
      }
    }
  );

  // #49: High-Throughput Backup Network (100G/25G separation & microburst isolation)
  regArch(
    {
      id: 'arch-nexus-backup-net',
      title: 'Capstone 49: High-Throughput Backup & Replication Network (100G/25G Separation, Cloud Scale Buffers & Microburst Isolation)',
      roleFocus: 'Principal DC Performance & QoS Engineer · Cloud Scale ASIC Buffering, AFD/DPP, RS-FEC & Traffic Isolation',
      businessDrivers:
        'Design an isolated high-throughput backup and replication fabric (`BACKUP-NET-01`, 12 backup media servers at 2×25G + 2 deduplication target appliances at 2×100G) after nightly snapshot bursts caused 40 MB shared-buffer exhaustion and tail-drops on latency-sensitive production SQL/ERP ports sharing the same ToR leaf switches.',
      requirements: [
        'Physical & Logical Backup Separation: Separate backup media servers and deduplication targets onto dedicated `vrf backup` / isolated ToR leaf switches (`N9K-C93180YC-FX3` or `N9K-C9336C-FX2` 100G aggregation) or strict dedicated port-groups + QoS `type queuing` buffer carving so nightly elephant bursts never contend with Tier-1 ERP queues.',
        'Cloud Scale ASIC Buffer & Microburst Engineering: Explain Cloud Scale shared buffer architecture (`~40 MB` on FX/FX2/FX3 class platforms vs deep-buffer `-R` / N9500-R line cards), dynamic buffer thresholds (`q-limit`, `AFD` / `DPP` Approximate Fair Dropping), and why 100G-to-25G speed-step fan-in (`4:1` fan-in microbursts) triggers egress tail-drops.',
        'Optical FEC & L1 Integrity under Sustained Load: Specify `RS-FEC` (`Clause 91` for 100G / `Clause 108` for 25G) vs `FC-FEC` (`Clause 74`), verify DOM/DDM thermal margins at sustained 80%+ throughput, and monitor `show queuing interface`, `buffer-drops`, and `RX/TX pause` counters.',
        'Telemetry & Flow-Control Discipline: Configure gNMI streaming telemetry / microburst watermarks (`hardware profile buffer monitor`) and explicitly define why `priority-flow-control` (PFC) is avoided on standard TCP/NFS backup networks to prevent head-of-line pause storms.'
      ],
      constraints: [
        'Zero Production Queue Starvation: Production ERP/SQL traffic must retain guaranteed strict-priority/bandwidth protection and never share uncarved best-effort buffers with 100G→25G backup fan-in.',
        'No Unbounded PFC Pause Storms: Do not enable global PAUSE (`flowcontrol receive/send on`) or PFC on lossy TCP backup VLANs.',
        'Simulated Evidence: Buffer occupancy numbers, drop counters, and queuing templates are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Backup vs Production Topology & Fan-In Speed-Step Risk Matrix (100G ↔ 25G).',
        'NX-OS `type qos` / `type queuing` Policy & `vrf backup` Addressing Plan.',
        'Microburst Baseline Telemetry & Abort/Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: '100G/25G Isolation & Fan-In Microburst Analysis', weight: 30, expectation: 'Quantifies 100G-to-25G speed-step buffer pressure and physically or logically isolates backup elephant flows from prod.' },
        { criterion: 'Cloud Scale Buffer Architecture & AFD/DPP Tuning', weight: 25, expectation: 'Explains shared buffer limits accurately, differentiates `-FX` vs `-R` deep buffers, and uses queuing carving/AFD rather than blind flowcontrol.' },
        { criterion: '25G/100G FEC, Optics & L1 Sustained-Load Hygiene', weight: 25, expectation: 'Matches RS-FEC/FC-FEC clauses cleanly, checks DOM/temp/CRC under load, and tracks PCS/FEC corrected/uncorrected counters.' },
        { criterion: 'Telemetry Baselines, Abort Gates & Defense Q&A', weight: 20, expectation: 'Defines streaming buffer telemetry, clear rollback criteria, and defends why PFC/PAUSE harms TCP backup fabrics.' }
      ],
      referenceSolution: {
        hldSummary:
          'Separate backup/replication onto dedicated `N9K-C9336C-FX2` (or dedicated `N9K-C93180YC-FX3` leaf pair in `vrf backup`, Domain 40) connected via `100GBASE-SR4` / `PSM4` / `LR4` (with `Clause 91 RS-FEC`) to the dedup appliances and `25GBASE-SR` (`Clause 108 RS-FEC`) to media servers. Avoid mixing `100G` senders blasting simultaneous streams into `25G` receivers on shallow-buffer ports; where speed-stepping is unavoidable, apply NX-OS `type queuing` egress queue buffer limits and `AFD` / WRED ECN marking, leaving `flowcontrol` OFF. Monitor buffer peak occupancy via gNMI + `show hardware internal buffer info`.',
        addressingMatrix: [
          'Dedicated `vrf backup` Subnets: `VLAN 210 Backup-Media` `10.130.10.0/24` (25G), `VLAN 220 Dedup-Target` `10.130.20.0/24` (100G), `VLAN 230 Rep-WAN` `10.130.30.0/24`',
          'Inter-VRF / Prod Handoff (Controlled Policy): Backup proxies dual-NIC (`vrf default` client read-only or firewall-brokered `10.130.254.0/30` transit) — zero unrestricted L2 bridging.',
          'FEC & Optical Alignment: `100G` QSFP28 → `fec rs-fec` (Clause 91); `25G` SFP28 → `fec rs-fec` (Clause 108) or `fc-fec` (Clause 74) matched explicitly to server NIC firmware.',
          'Queuing Profile (Simulated): Reserve `Class-Prod` >= 40% min-bandwidth + bounded buffer share if any shared uplink remains; cap `Class-Backup` scavenger/bulk queue (`DSCP 8 / CS1`) with WRED/ECN.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Microburst Stress Proof: Run synthetic 100G→25G iperf3/backup window while polling `show queuing interface Eth1/1` and `show hardware internal buffer info` every 5s; confirm zero drops in `Class-Prod` queues.\n' +
          '2. FEC & DOM Thermal Check: After 2 hours at 75% backup load, inspect `show interface Eth1/x transceiver details` (temp < 65°C, Rx power within spec) and `show interface Eth1/x counters errors` (0 FCS/CRC, 0 FEC uncorrectable).\n' +
          '3. Abort & Rollback Criteria: Abort QoS/buffer policy cutover if `Class-Prod` egress drops exceed 0 packets/min or backup throughput falls >20% below SLA due to over-aggressive policing. Rollback via `no service-policy type queuing output ...` or `checkpoint` restore.\n' +
          '4. Architecture Defense Qs: (a) Why does a 100G sender feeding a 25G receiver overload a shared ~40 MB ASIC buffer even when average 5-minute SNMP utilization says 30%? (b) When do you need a deep-buffer Nexus `9500-R` / `9300-R` series instead of Cloud Scale `-FX3`? (c) Why is Ethernet PAUSE / PFC dangerous on standard TCP backup networks?'
      }
    },
    {
      title: 'Проєкт 49: Високопродуктивна мережа резервного копіювання (розділення 100G/25G, буфери Cloud Scale та ізоляція мікроберстів)',
      roleFocus: 'Головний інженер продуктивності та QoS ЦОД · Буферизація Cloud Scale ASIC, AFD/DPP, RS-FEC та ізоляція трафіку',
      businessDrivers:
        'Спроєктувати ізольовану високопродуктивну фабрику резервного копіювання та реплікації (`BACKUP-NET-01`, 12 медіа-серверів по 2×25G + 2 цільові СЗД дедуплікації по 2×100G) після того, як нічні сплески знімків вичерпували 40 МБ спільного буфера та викликали втрати пакетів на чутливих до затримок портах SQL/ERP.',
      requirements: [
        'Фізичне та логічне розділення резервного копіювання: винести медіа-сервери та СЗД дедуплікації у виділений `vrf backup` / окремі комутатори ToR (`N9K-C93180YC-FX3` або `N9K-C9336C-FX2` 100G) чи суворе виділення черг `type queuing`, щоб нічні elephant-потоки не конкурували з ERP рівня Tier-1.',
        'Інженерія буферів Cloud Scale ASIC і мікроберстів: пояснити архітектуру спільного буфера (`~40 MB` на платформах FX/FX2/FX3 проти глибоких буферів `-R` / N9500-R), динамічні пороги (`q-limit`, `AFD`/`DPP`), і чому перехід швидкості `100G -> 25G` (fan-in `4:1`) спричиняє tail-drop.',
        'Оптичний FEC і цілісність L1 під тривалим навантаженням: задати `RS-FEC` (`Clause 91` для 100G / `Clause 108` для 25G) проти `FC-FEC` (`Clause 74`), перевірити тепловий запас DOM/DDM при завантаженні >80% і моніторити `show queuing interface`, `buffer-drops` та `RX/TX pause`.',
        'Дисципліна телеметрії та керування потоком: налаштувати потокову телеметрію gNMI / водяні знаки буфера (`hardware profile buffer monitor`) та обґрунтувати, чому в TCP/NFS мережах резервного копіювання слід уникати `priority-flow-control` (PFC).'
      ],
      constraints: [
        'Нульове голодування черг продакшну: трафік ERP/SQL повинен мати гарантований захист смуги/пріоритету й не ділити нерозмежований буфер із fan-in потоками 100G→25G.',
        'Жодних лавин PFC PAUSE: не вмикати глобальний PAUSE (`flowcontrol receive/send on`) чи PFC на lossy TCP-мережах бекапів.',
        'Simulated Evidence: показники заповнення буфера, лічильники втрат і шаблони QoS є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Топологія розділення Backup vs Production + матриця ризиків перепаду швидкостей (100G ↔ 25G).',
        'План політик NX-OS `type qos` / `type queuing` та адресації `vrf backup`.',
        'Базові метрики мікроберстів і runbook зупинки/відкату.'
      ],
      gradingRubric: [
        { criterion: 'Ізоляція 100G/25G та аналіз мікроберстів fan-in', weight: 30, expectation: 'Кількісно оцінює тиск на буфер при 100G→25G і фізично або логічно ізолює потоки резервного копіювання.' },
        { criterion: 'Архітектура буферів Cloud Scale і тюнінг AFD/DPP', weight: 25, expectation: 'Точно описує ліміти спільного буфера, різницю `-FX` проти `-R` і налаштовує черги/AFD замість сліпого flowcontrol.' },
        { criterion: 'FEC 25G/100G, оптика та стабільність L1 під навантаженням', weight: 25, expectation: 'Коректно зіставляє Clause 91/108/74, перевіряє DOM/температуру/CRC і лічильники виправлених/невиправлених помилок FEC.' },
        { criterion: 'Базова телеметрія, критерії зупинки та захист рішення', weight: 20, expectation: 'Визначає gNMI-телеметрію буфера, чіткі умови відкату і пояснює шкоду PFC/PAUSE для TCP-бекапів.' }
      ],
      referenceSolution: {
        hldSummary:
          'Відокремити резервне копіювання на виділену пару `N9K-C9336C-FX2` (або окрему пару `N9K-C93180YC-FX3` у `vrf backup`, Domain 40) із `100GBASE-SR4`/`PSM4`/`LR4` (`Clause 91 RS-FEC`) до СЗД дедуплікації та `25GBASE-SR` (`Clause 108 RS-FEC`) до медіа-серверів. Уникати ситуацій, коли 100G-джерела одночасно заливають 25G-приймачі на портах із мілким буфером; де перепад швидкості неминучий, застосувати NX-OS `type queuing`, `AFD`/WRED ECN та вимкнути `flowcontrol`. Контролювати піки через gNMI та `show hardware internal buffer info`.',
        addressingMatrix: [
          'Виділені підмережі `vrf backup`: `VLAN 210 Backup-Media` `10.130.10.0/24` (25G), `VLAN 220 Dedup-Target` `10.130.20.0/24` (100G), `VLAN 230 Rep-WAN` `10.130.30.0/24`',
          'Контрольований стик із продакшном: подвійні NIC на проксі-серверах або транзит через фаєрвол `10.130.254.0/30` — без прямого L2-мосту.',
          'Узгодження FEC та оптики: `100G` QSFP28 → `fec rs-fec` (Clause 91); `25G` SFP28 → `fec rs-fec` (Clause 108) або `fc-fec` (Clause 74) згідно з прошивкою NIC.',
          'Профіль черг (Simulated): гарантувати `Class-Prod` >= 40% смуги на спільних лінках; обмежити `Class-Backup` (`DSCP 8 / CS1`) через WRED/ECN.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Стрес-тест мікроберстів: запустити навантаження 100G→25G і кожні 5 с знімати `show queuing interface Eth1/1` та `show hardware internal buffer info`; переконатися у 0 втрат у `Class-Prod`.\n' +
          '2. Тест FEC і температури DOM: після 2 годин навантаження 75% перевірити `show interface Eth1/x transceiver details` (temp < 65°C) та `counters errors` (0 FCS/CRC, 0 FEC uncorrectable).\n' +
          '3. Критерії зупинки та відкату: зупинити зміну QoS при появі дропів у `Class-Prod` >0 пакетів/хв або просіданні пропускної здатності бекапу >20% від SLA. Відкат через `no service-policy type queuing output ...` або `checkpoint`.\n' +
          '4. Питання захисту: (a) Чому потік 100G у приймач 25G переповнює буфер ~40 МБ, навіть якщо 5-хвилинний SNMP показує лише 30%? (b) Коли потрібні глибокобуферні Nexus `9500-R`/`9300-R` замість Cloud Scale `-FX3`? (c) Чому Ethernet PAUSE/PFC небезпечний для звичайного TCP-бекапу?'
      }
    },
    {
      title: 'Projekt 49: Sieć kopii zapasowych o dużej przepustowości (separacja 100G/25G, bufory Cloud Scale i izolacja mikroimpulsów)',
      roleFocus: 'Główny inżynier wydajności i QoS Data Center · Buforowanie Cloud Scale ASIC, AFD/DPP, RS-FEC i izolacja ruchu',
      businessDrivers:
        'Zaprojektuj odizolowaną sieć kopii zapasowych i replikacji o wysokiej przepustowości (`BACKUP-NET-01`, 12 serwerów media po 2×25G + 2 urządzenia deduplikacji po 2×100G), po tym jak nocne serie migawek wyczerpywały 40 MB współdzielonego bufora i powodowały odrzucanie pakietów na wrażliwych portach SQL/ERP.',
      requirements: [
        'Fizyczna i logiczna separacja kopii zapasowych: wydziel serwery media i macierze deduplikacji do dedykowanego `vrf backup` / osobnych przełączników ToR (`N9K-C93180YC-FX3` lub `N9K-C9336C-FX2` 100G) lub ścisłych kolejek `type queuing`, aby nocne przepływy nie wypierały ruchu ERP Tier-1.',
        'Inżynieria buforów Cloud Scale ASIC i mikroimpulsów: wyjaśnij architekturę bufora współdzielonego (`~40 MB` na platformach FX/FX2/FX3 vs głębokie bufory `-R` / N9500-R), progi dynamiczne (`q-limit`, `AFD`/`DPP`) oraz dlaczego zwężenie prędkości `100G -> 25G` (`4:1`) powoduje tail-drop.',
        'Optyczny FEC i integralność L1 pod ciągłym obciążeniem: dobierz `RS-FEC` (`Clause 91` dla 100G / `Clause 108` dla 25G) vs `FC-FEC` (`Clause 74`), zweryfikuj margines termiczny DOM/DDM przy obciążeniu >80% i monitoruj `show queuing interface`, `buffer-drops` oraz `RX/TX pause`.',
        'Dyscyplina telemetrii i sterowania przepływem: skonfiguruj telemetrię strumieniową gNMI / znaki wodne bufora (`hardware profile buffer monitor`) i uzasadnij unikanie `priority-flow-control` (PFC) w sieciach backupu TCP/NFS.'
      ],
      constraints: [
        'Zero głodzenia kolejek produkcyjnych: ruch ERP/SQL musi zachować gwarantowaną ochronę pasma/priorytetu i nie współdzielić nieograniczonego bufora z ruchem fan-in 100G→25G.',
        'Brak burz PAUSE PFC: nie włączaj globalnego PAUSE (`flowcontrol receive/send on`) ani PFC w stratnych sieciach backupowych TCP.',
        'Simulated Evidence: poziomy zajętości bufora, liczniki odrzuceń i szablony QoS oznaczono jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Topologia separacji Backup vs Production + macierz ryzyka redukcji prędkości (100G ↔ 25G).',
        'Plan polityk NX-OS `type qos` / `type queuing` i adresacji `vrf backup`.',
        'Metryki bazowe mikroimpulsów oraz runbook przerwania i wycofania zmian.'
      ],
      gradingRubric: [
        { criterion: 'Separacja 100G/25G i analiza mikroimpulsów fan-in', weight: 30, expectation: 'Ilościowo szacuje presję buforową przy 100G→25G i fizycznie lub logicznie izoluje strumienie kopii zapasowych.' },
        { criterion: 'Architektura buforów Cloud Scale i strojenie AFD/DPP', weight: 25, expectation: 'Dokładnie wyjaśnia limity bufora współdzielonego, różnice `-FX` vs `-R` oraz stosuje kolejki/AFD zamiast ślepego flowcontrol.' },
        { criterion: 'FEC 25G/100G, optyka i higiena L1 pod obciążeniem', weight: 25, expectation: 'Poprawnie dobiera Clause 91/108/74, sprawdza DOM/temperaturę/CRC oraz monitoruje liczniki skorygowanych/nieskorygowanych błędów FEC.' },
        { criterion: 'Telemetria bazowa, progi przerwania i obrona', weight: 20, expectation: 'Definiuje telemetrię buforową gNMI, jasne kryteria wycofania i broni rezygnacji z PFC/PAUSE w backupie TCP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wydziel ruch backupu na dedykowaną parę `N9K-C9336C-FX2` (lub osobną parę `N9K-C93180YC-FX3` w `vrf backup`, Domain 40) z łączami `100GBASE-SR4`/`PSM4`/`LR4` (`Clause 91 RS-FEC`) do urządzeń deduplikacji i `25GBASE-SR` (`Clause 108 RS-FEC`) do serwerów media. Unikaj zalewania odbiorników 25G przez nadajniki 100G na płytkich buforach; tam, gdzie zmiana prędkości jest nieunikniona, zastosuj kolejkowanie `type queuing`, `AFD`/WRED ECN i wyłącz `flowcontrol`. Monitoruj szczyty przez gNMI oraz `show hardware internal buffer info`.',
        addressingMatrix: [
          'Dedykowane podsieci `vrf backup`: `VLAN 210 Backup-Media` `10.130.10.0/24` (25G), `VLAN 220 Dedup-Target` `10.130.20.0/24` (100G), `VLAN 230 Rep-WAN` `10.130.30.0/24`',
          'Kontrolowany styk z produkcją: osobne karty NIC na serwerach proxy lub tranzyt przez zaporę `10.130.254.0/30` — bez mostkowania L2.',
          'Dopasowanie FEC i optyki: `100G` QSFP28 → `fec rs-fec` (Clause 91); `25G` SFP28 → `fec rs-fec` (Clause 108) lub `fc-fec` (Clause 74) zgodnie z firmware NIC.',
          'Profil kolejkowania (Simulated): zagwarantuj `Class-Prod` >= 40% pasma na łączach współdzielonych; ogranicz `Class-Backup` (`DSCP 8 / CS1`) przez WRED/ECN.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Test obciążeniowy mikroimpulsów: wygeneruj strumień 100G→25G i co 5 s odczytuj `show queuing interface Eth1/1` oraz `show hardware internal buffer info`; potwierdź 0 strat w `Class-Prod`.\n' +
          '2. Test FEC i termiki DOM: po 2 godzinach pracy przy 75% obciążenia sprawdź `show interface Eth1/x transceiver details` (temp < 65°C) oraz `counters errors` (0 FCS/CRC, 0 FEC uncorrectable).\n' +
          '3. Kryteria przerwania i wycofania: przerwij wdrożenie QoS przy stratach w `Class-Prod` >0 pakietów/min lub spadku przepustowości backupu >20% poniżej SLA. Wycofaj przez `no service-policy type queuing output ...` lub `checkpoint`.\n' +
          '4. Pytania obrony: (a) Dlaczego nadawca 100G kierujący ruch do odbiornika 25G przepełnia bufor ~40 MB, mimo że 5-minutowe SNMP pokazuje średnio 30%? (b) Kiedy potrzebna jest seria głębokobuforowa Nexus `9500-R`/`9300-R` zamiast Cloud Scale `-FX3`? (c) Dlaczego Ethernet PAUSE/PFC jest groźny w standardowej sieci backupowej TCP?'
      }
    }
  );

  // #50: Data Center Capacity Expansion (48x25G + Spine addition)
  regArch(
    {
      id: 'arch-nexus-capacity-exp',
      title: 'Capstone 50: Data Center Capacity Expansion (Adding 48×25G ToR Leaf Pairs, Spine Expansion & Breakout/Oversubscription Math)',
      roleFocus: 'Senior Data Center Capacity Architect · Clos Scaling, Breakout Lanes, Oversubscription & Zero-Drop Spine Insertion',
      businessDrivers:
        'Expand an active 2-spine / 4-leaf Nexus 9000 data center (`DC-EXP-01`, current spines `N9K-C9336C-FX2`) to accommodate 2 new high-density compute racks (4× `N9K-C93180YC-FX3`, 48×25G ports per leaf) plus adding 2 new Spine switches (`4-way Spine ECMP`) and 400G/100G breakout migration — without dropping existing production east-west flows.',
      requirements: [
        'Oversubscription & ECMP Scaling Math: Calculate exact host-facing vs uplink bandwidth per new 48×25G leaf (`48 × 25G = 1,200 Gbps` access vs `4 × 100G = 400 Gbps` to 4 Spines = `3:1` oversubscription; compare `6 × 100G` = `2:1` vs `4 × 40G` legacy mismatch) and enforce symmetric uplink counts across ALL leaves to prevent ECMP hash polarization and uneven spine congestion.',
        'Breakout Lane & ASIC Port-Mapping Constraints: Validate `interface breakout module 1 port <x> map 25g-4x` / `100g-4x` rules on QSFP28/QSFP-DD spine/leaf ports, MPO-12 Type-B polarity trunks, and port-group / ASIC speed-domain constraints (preventing adjacent port disablement surprises).',
        'Zero-Drop Spine Insertion & Routing Drain Sequence: Stage Spine-3 and Spine-4 in parallel using `interface breakout` / L3 `/31` P2P links (`OSPF`/`eBGP`), verify `maximum-paths 4`, validate MTU `9216` DF-bit pings before advertising prefixes, and drain Spine-1/2 links one-by-one if re-cabling breakouts.',
        'Power, Weight, Cooling & Rack-Unit Expansion Budget: Check PDU breaker headroom (`2 × 1100W` PSU draw per leaf/spine), front-to-back airflow uniformity, and optical transceiver inventory spares (`10%` N+1 spare optics).'
      ],
      constraints: [
        'Symmetric Spine-Leaf Wiring: Never leave one leaf connected to 2 Spines while new leaves connect to 4 Spines during steady state (breaks deterministic ECMP capacity).',
        'Pre-Validated Breakout Map: Every `interface breakout` port change requires verified hardware port-group compatibility (no unverified neighboring port assumptions).',
        'Simulated Evidence: All bandwidth matrices, MPO maps, and insertion steps are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '4-Spine × 8-Leaf Clos Scaling Matrix + Exact Oversubscription Worksheet (`3:1` vs `2:1`).',
        'QSFP28/QSFP-DD Breakout Port-Group & MPO Polarity Cabling Sheet.',
        'Non-Disruptive Spine-3/4 Insertion MOP + Abort/Rollback Gates.'
      ],
      gradingRubric: [
        { criterion: 'Clos Oversubscription & Symmetric ECMP Math', weight: 30, expectation: 'Computes `48×25G` vs `4×100G` (`3:1`) accurately, enforces uniform spine uplinks, and updates `maximum-paths`.' },
        { criterion: 'Breakout Lane Mapping & MPO-12 Polarity Accuracy', weight: 25, expectation: 'Handles `interface breakout` port-group side effects, Type-B MPO polarity, and RS-FEC alignment cleanly.' },
        { criterion: 'Zero-Drop Parallel Spine Insertion MOP', weight: 25, expectation: 'Brings Spine-3/4 online with verified MTU/OSPF/BGP health before shifting production traffic, avoiding packet blackholes.' },
        { criterion: 'Power/Thermal Headroom, Rollback & Defense Q&A', weight: 20, expectation: 'Budgets PSU/airflow/spares realistically, sets clear abort criteria, and explains why asymmetric spine links fail.' }
      ],
      referenceSolution: {
        hldSummary:
          'Add `Spine-3` and `Spine-4` (`N9K-C9336C-FX2`) into the spine rack with full-mesh `100G` (`QSFP28-100G-SR4` / `LR4`) uplinks to all existing 4 leaves and the 4 new `N9K-C93180YC-FX3` leaves (`8 leaves × 4 spines = 32×100G` fabric uplinks). Each new 48×25G leaf (`1.2 Tbps` access) connects `4×100G` (`400 Gbps` fabric) yielding a clean `3:1` oversubscription ratio (or `6×100G = 2:1` if leaving vPC peer-link on dedicated 100G/25G or moving to L3 Clos without peer-link). Stage Spine-3/4 routing adjacencies with elevated cost/route-map suppression until `ping <spine-ip> size 9188 df-bit` and `maximum-paths 4` pass, then equalize routing metrics.',
        addressingMatrix: [
          'Spine Loopbacks (`Loopback0 /32`): `10.140.0.1`–`.4` (Spines 1–4); Leaf Loopbacks: `10.140.0.11`–`.18` (Leaves 1–8)',
          'New P2P Underlay `/31` Subnets: `10.140.10.0/24` carved sequentially (`Leaf-n ↔ Spine-3` = `.2n/31`, `Leaf-n ↔ Spine-4` = `.128+2n/31`)',
          'Oversubscription Formula (Simulated): `Access = 48 × 25G = 1,200 Gbps`; `Uplinks = 4 × 100G = 400 Gbps` → `1200 / 400 = 3.0 : 1` (single-flow cap remains `25G` host / `100G` fabric).',
          'Breakout Check (Where 4×25G server/border breakouts used on 100G ports): `interface breakout module 1 port <n> map 25g-4x` using `MPO-12 Type-B` harness to `4×LC`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. ECMP & MTU Pre-Flight: On every leaf verify `show ip route <spine-lo>` displays 4 equal-cost next-hops (`maximum-paths 4`) and DF-bit jumbo pings (`mtu 9216`) pass across all 32 leaf-spine links.\n' +
          '2. Breakout & DOM Check: Verify `show interface status` confirms all 4 breakout lanes (`Eth1/x/1-4`) `connected` with `RS-FEC` active and zero polarity/Rx-LOS faults.\n' +
          '3. Abort & Rollback Criteria: Abort Spine-3/4 activation if any existing leaf drops existing BGP/OSPF adjacencies, if ECMP asymmetry >15% appears across links, or if PSU redundancy drops below N+1. Rollback by restoring elevated OSPF cost / BGP `AS_PATH` prepend or shutting new spine P2P interfaces (`<5 min`).\n' +
          '4. Architecture Defense Qs: (a) Why is connecting new 48×25G leaves to 4 Spines while leaving old leaves on 2 Spines dangerous for east-west traffic? (b) Why does a `48×25G` switch with `6×100G` uplinks still hit a `25G` single-flow ceiling? (c) What happens on NX-OS if you enter `interface breakout` on a port sharing an ASIC quad with live ports?'
      }
    },
    {
      title: 'Проєкт 50: Розширення ємності ЦОД (додавання пар ToR 48×25G, розширення Spine і розрахунки breakout/перепідписки)',
      roleFocus: 'Старший архітектор ємності ЦОД · Масштабування Clos, лінії breakout, перепідписка та безшовне додавання Spine',
      businessDrivers:
        'Розширити діючий ЦОД Nexus 9000 (`DC-EXP-01`, 2 Spine `N9K-C9336C-FX2` і 4 Leaf) для підключення 2 нових високощільних обчислювальних стійок (4× `N9K-C93180YC-FX3`, 48×25G портів на Leaf) із додаванням 2 нових комутаторів Spine (`4-way Spine ECMP`) і міграцією breakout 400G/100G без втрат робочого трафіку east-west.',
      requirements: [
        'Математика перепідписки та масштабування ECMP: обчислити точну смугу доступу проти аплінків на кожному новому Leaf 48×25G (`48 × 25G = 1 200 Гбіт/с` проти `4 × 100G = 400 Гбіт/с` до 4 Spine = `3:1`; порівняти з `6 × 100G = 2:1`) і забезпечити симетричну кількість аплінків на ВСІХ Leaf для уникнення поляризації ECMP.',
        'Обмеження breakout-ліній та порт-груп ASIC: перевірити правила `interface breakout module 1 port <x> map 25g-4x` / `100g-4x` на портах QSFP28/QSFP-DD, полярність кабелів MPO-12 Type-B і залежності швидкісних доменів сусідніх портів.',
        'Безшовне вставлення Spine і послідовність маршрутизації: розгорнути Spine-3 та Spine-4 паралельно через L3 `/31` P2P (`OSPF`/`eBGP`), перевірити `maximum-paths 4`, прогнати DF-bit пінги MTU `9216` до анонсу префіксів та обережно виводити старі лінки при переключенні breakout.',
        'Бюджет живлення, ваги, охолодження та запчастин: перевірити запас автоматів PDU (`2 × 1100W` PSU на вузол), однорідність обдуву та наявність `10%` резервних трансиверів N+1.'
      ],
      constraints: [
        'Симетрія кабелювання Spine-Leaf: ніколи не залишати старі Leaf на 2 Spine, а нові на 4 Spine у робочому режимі (це руйнує детерміновану ємність ECMP).',
        'Попередньо перевірена карта Breakout: кожна зміна `interface breakout` вимагає перевірки сумісності порт-групи обладнання.',
        'Simulated Evidence: усі матриці пропускної здатності, схеми MPO та кроки впровадження є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця масштабування Clos 4-Spine × 8-Leaf + таблиця розрахунку перепідписки (`3:1` проти `2:1`).',
        'Схема порт-груп breakout QSFP28/QSFP-DD і полярності MPO.',
        'План робіт (MOP) безшовного додавання Spine-3/4 + критерії зупинки/відкату.'
      ],
      gradingRubric: [
        { criterion: 'Математика перепідписки Clos і симетричного ECMP', weight: 30, expectation: 'Точно рахує `48×25G` проти `4×100G` (`3:1`), забезпечує однакові аплінки до Spine і оновлює `maximum-paths`.' },
        { criterion: 'Точність мапінгу Breakout і полярності MPO-12', weight: 25, expectation: 'Ураховує побічні ефекти порт-груп `interface breakout`, полярність MPO Type-B і узгодження RS-FEC.' },
        { criterion: 'Безшовна паралельна інтеграція Spine (MOP)', weight: 25, expectation: 'Піднімає Spine-3/4 із перевіркою MTU/OSPF/BGP до зрівнювання метрик робочого трафіку.' },
        { criterion: 'Запас живлення/охолодження, відкат і захист рішення', weight: 20, expectation: 'Реалістично оцінює PSU/обдув/ЗІП, задає чіткі пороги скасування і пояснює небезпеку асиметричних аплінків.' }
      ],
      referenceSolution: {
        hldSummary:
          'Встановити `Spine-3` та `Spine-4` (`N9K-C9336C-FX2`) з повнозвʼязними аплінками `100G` (`QSFP28-100G-SR4`/`LR4`) до всіх 4 існуючих і 4 нових Leaf `N9K-C93180YC-FX3` (`8 Leaf × 4 Spine = 32×100G`). Кожен новий Leaf 48×25G (`1.2 Тбіт/с` доступу) має `4×100G` (`400 Гбіт/с`), що дає перепідписку `3:1`. Підняти маршрутизацію на Spine-3/4 із підвищеною вартістю до проходження `ping <spine-ip> size 9188 df-bit` і `maximum-paths 4`, після чого вирівняти метрики.',
        addressingMatrix: [
          'Loopback0 `/32` Spine: `10.140.0.1`–`.4` (Spine 1–4); Leaf Loopback0: `10.140.0.11`–`.18` (Leaf 1–8)',
          'Нові P2P Underlay `/31`: `10.140.10.0/24` послідовно (`Leaf-n ↔ Spine-3` = `.2n/31`, `Leaf-n ↔ Spine-4` = `.128+2n/31`)',
          'Формула перепідписки (Simulated): `Доступ = 48 × 25G = 1 200 Гбіт/с`; `Аплінки = 4 × 100G = 400 Гбіт/с` → `3.0 : 1` (ліміт одного потоку лишається `25G` хост / `100G` фабрика).',
          'Перевірка Breakout (для 4×25G на портах 100G): `interface breakout module 1 port <n> map 25g-4x` через кабель `MPO-12 Type-B` на `4×LC`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передзапускна перевірка ECMP та MTU: на кожному Leaf `show ip route <spine-lo>` показує 4 рівнозначні шляхи (`maximum-paths 4`), а DF-bit пінг (`mtu 9216`) проходить на всіх 32 лінках.\n' +
          '2. Перевірка Breakout і DOM: `show interface status` показує всі 4 лінії (`Eth1/x/1-4`) у стані `connected` з активним `RS-FEC` і без помилок полярності/Rx-LOS.\n' +
          '3. Критерії зупинки та відкату: зупинити активацію Spine-3/4 при падінні існуючих сесій BGP/OSPF, дисбалансі ECMP >15% або втраті резерву PSU N+1. Відкат поверненням високої вартості OSPF / BGP prepending або вимкненням нових P2P портів (<5 хв).\n' +
          '4. Питання захисту: (a) Чому підключення нових Leaf до 4 Spine, а старих до 2 Spine небезпечне для трафіку east-west? (b) Чому комутатор `48×25G` з аплінками `6×100G` усе одно має ліміт одного потоку `25G`? (c) Що відбудеться на NX-OS після команди `interface breakout` на порту, що ділить ASIC-квад із робочими портами?'
      }
    },
    {
      title: 'Projekt 50: Rozbudowa pojemności Data Center (dodanie par ToR 48×25G, rozbudowa Spine i obliczenia breakout/nadsubskrypcji)',
      roleFocus: 'Starszy architekt pojemności Data Center · Skalowanie Clos, tory breakout, nadsubskrypcja i bezprzerwowe dodanie Spine',
      businessDrivers:
        'Rozbuduj czynne centrum danych Nexus 9000 (`DC-EXP-01`, 2 Spine `N9K-C9336C-FX2` i 4 Leaf) o 2 nowe szafy obliczeniowe wysokiej gęstości (4× `N9K-C93180YC-FX3`, 48×25G na Leaf), dodając 2 nowe przełączniki Spine (`4-way Spine ECMP`) i migrację breakout 400G/100G bez utraty bieżącego ruchu east-west.',
      requirements: [
        'Matematyka nadsubskrypcji i skalowania ECMP: oblicz dokładne pasmo dostępu względem uplinków na nowym Leaf 48×25G (`48 × 25G = 1 200 Gb/s` vs `4 × 100G = 400 Gb/s` do 4 Spine = `3:1`; porównaj z `6 × 100G = 2:1`) oraz wymuś symetryczną liczbę uplinków na WSZYSTKICH Leaf, unikając polaryzacji hashowania ECMP.',
        'Ograniczenia torów Breakout i grup portów ASIC: zweryfikuj reguły `interface breakout module 1 port <x> map 25g-4x` / `100g-4x` na portach QSFP28/QSFP-DD, polaryzację kabli MPO-12 Type-B oraz zależności domen prędkości sąsiednich portów.',
        'Bezprzerwowe dodanie Spine i kolejność routingu: przygotuj Spine-3 i Spine-4 równolegle z łączami L3 `/31` P2P (`OSPF`/`eBGP`), zweryfikuj `maximum-paths 4`, wykonaj testy DF-bit MTU `9216` przed rozgłoszeniem prefiksów i ostrożnie opróżniaj stare łącza przy przepinaniu breakout.',
        'Budżet zasilania, masy, chłodzenia i części zapasowych: sprawdź zapas obwodów PDU (`2 × 1100W` PSU na węzeł), jednolitość nawiewu oraz zapas `10%` wkładek optycznych N+1.'
      ],
      constraints: [
        'Symetria okablowania Spine-Leaf: nigdy nie zostawiaj starych Leaf na 2 Spine i nowych na 4 Spine w pracy ciągłej (łamie to deterministyczną pojemność ECMP).',
        'Wstępnie zweryfikowana mapa Breakout: każda zmiana `interface breakout` wymaga weryfikacji zgodności grupy portów sprzętu.',
        'Simulated Evidence: wszystkie macierze pasma, mapy MPO i kroki wdrożenia są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz skalowania Clos 4-Spine × 8-Leaf + arkusz obliczeń nadsubskrypcji (`3:1` vs `2:1`).',
        'Arkusz grup portów breakout QSFP28/QSFP-DD i polaryzacji MPO.',
        'Plan prac (MOP) bezprzerwowego włączenia Spine-3/4 + bramki przerwania/wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Matematyka nadsubskrypcji Clos i symetrycznego ECMP', weight: 30, expectation: 'Poprawnie wylicza `48×25G` vs `4×100G` (`3:1`), wymusza jednolite uplinki do Spine i aktualizuje `maximum-paths`.' },
        { criterion: 'Precyzja mapowania Breakout i polaryzacji MPO-12', weight: 25, expectation: 'Uwzględnia skutki uboczne grup portów `interface breakout`, polaryzację MPO Type-B i dopasowanie RS-FEC.' },
        { criterion: 'Bezprzerwowa równoległa integracja Spine (MOP)', weight: 25, expectation: 'Uruchamia Spine-3/4 z weryfikacją MTU/OSPF/BGP przed zrównaniem metryk ruchu produkcyjnego.' },
        { criterion: 'Zapas zasilania/chłodzenia, wycofanie i obrona', weight: 20, expectation: 'Realistycznie budżetuje PSU/przepływ powietrza/zapas, ustala jasne progi przerwania i wyjaśnia wady asymetrycznych uplinków.' }
      ],
      referenceSolution: {
        hldSummary:
          'Dodaj `Spine-3` i `Spine-4` (`N9K-C9336C-FX2`) w pełnej siatce `100G` (`QSFP28-100G-SR4`/`LR4`) do wszystkich 4 obecnych i 4 nowych Leaf `N9K-C93180YC-FX3` (`8 Leaf × 4 Spine = 32×100G`). Każdy nowy Leaf 48×25G (`1.2 Tb/s` dostępu) ma `4×100G` (`400 Gb/s`), co daje nadsubskrypcję `3:1`. Uruchom routing na Spine-3/4 z podniesionym kosztem do czasu zaliczenia `ping <spine-ip> size 9188 df-bit` i `maximum-paths 4`, a następnie wyrównaj metryki.',
        addressingMatrix: [
          'Loopback0 `/32` Spine: `10.140.0.1`–`.4` (Spine 1–4); Leaf Loopback0: `10.140.0.11`–`.18` (Leaf 1–8)',
          'Nowe podsieci P2P Underlay `/31`: `10.140.10.0/24` sekwencyjnie (`Leaf-n ↔ Spine-3` = `.2n/31`, `Leaf-n ↔ Spine-4` = `.128+2n/31`)',
          'Wzór nadsubskrypcji (Simulated): `Dostęp = 48 × 25G = 1 200 Gb/s`; `Uplinki = 4 × 100G = 400 Gb/s` → `3.0 : 1` (limit pojedynczego przepływu to nadal `25G` host / `100G` fabryka).',
          'Weryfikacja Breakout (dla 4×25G na portach 100G): `interface breakout module 1 port <n> map 25g-4x` z wiązką `MPO-12 Type-B` na `4×LC`.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrola wstępna ECMP i MTU: na każdym Leaf `show ip route <spine-lo>` pokazuje 4 równorzędne ścieżki (`maximum-paths 4`), a ping DF-bit (`mtu 9216`) przechodzi na wszystkich 32 łączach.\n' +
          '2. Weryfikacja Breakout i DOM: `show interface status` potwierdza wszystkie 4 tory (`Eth1/x/1-4`) jako `connected` z aktywnym `RS-FEC` i bez błędów polaryzacji/Rx-LOS.\n' +
          '3. Kryteria przerwania i wycofania: przerwij aktywację Spine-3/4 przy zerwaniu istniejących sesji BGP/OSPF, asymetrii ECMP >15% lub utracie redundancji PSU N+1. Wycofaj przez przywrócenie wyższego kosztu OSPF / BGP prepending lub wyłączenie nowych portów P2P (<5 min).\n' +
          '4. Pytania obrony: (a) Dlaczego podłączenie nowych Leaf do 4 Spine, a starych do 2 Spine zagraża ruchowi east-west? (b) Dlaczego przełącznik `48×25G` z uplinkami `6×100G` nadal ma limit pojedynczego strumienia `25G`? (c) Co dzieje się w NX-OS po wpisaniu `interface breakout` na porcie dzielącym układ ASIC z działającymi portami?'
      }
    }
  );

  // #51: Dual-Site Infrastructure Architecture (L3 DCI readiness / HSRP/routing boundaries)
  regArch(
    {
      id: 'arch-nexus-dual-site',
      title: 'Capstone 51: Dual-Site Infrastructure Architecture (L3 DCI Readiness, FHRP Boundaries & Symmetric Routing Control)',
      roleFocus: 'Principal Multi-Site DC Architect · L3 DCI Boundaries, HSRP Localization, BGP/OSPF Control & Firewall Symmetry',
      businessDrivers:
        'Architect a dual-site enterprise infrastructure (`SITE-WEST` and `SITE-EAST`, 35 km apart over leased DWDM dark fiber) replacing an unstable legacy L2-extended Metro-E topology where broadcast storms, split HSRP active routers, and cross-site traffic hairpins repeatedly destabilized both sites.',
      requirements: [
        'Strict L2/FHRP Boundary Containment: Eliminate cross-site stretched VLANs and cross-site HSRP; confine vPC and HSRPv2 strictly within each site (`SITE-WEST` Domain 51, `SITE-EAST` Domain 52) and terminate all cross-site traffic at L3 DCI border leaves (`N9K-C93180YC-FX3` / `N9K-C9336C-FX2`).',
        'L3 DCI Underlay & Routing Determinism: Build dual diverse `100GBASE-LR4` / `ER4` routed P2P `/31` links over DWDM (`AS 65501` ↔ `AS 65502` eBGP with BFD, or multi-area OSPF with summary boundaries), enforcing clean non-overlapping CIDR aggregates (`10.150.0.0/16` WEST, `10.151.0.0/16` EAST).',
        'North-South & East-West Stateful Firewall Symmetry: Prevent trombone/hairpin routing where a client enters WEST firewall, crosses DCI to EAST server, and returns via EAST firewall (dropped by state table!). Align BGP `LOCAL_PREF` / `MED` + site-specific `/24` vs `/16` egress controls.',
        'Disaster Recovery & Migration Readiness: Provide explicit IP-based failover mechanics (DNS/GSLB short TTL + BGP conditional advertisement) and prepare future VXLAN EVPN Multi-Site L2-on-demand only where genuinely justified without bringing back STP stretching.'
      ],
      constraints: [
        'Zero Cross-Site FHRP or STP Leakage: HSRP hello frames (`224.0.0.2` / `224.0.0.102`) and STP BPDUs must never cross the 35 km DCI.',
        'Symmetric Stateful Paths: Every cross-site flow traversing stateful NGFWs must enter and return through the identical firewall cluster or stateless L3 border.',
        'Simulated Evidence: All optical budgets, BGP policies, and failover timings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Dual-Site L3 DCI Architecture Diagram (FHRP/STP boundaries explicitly marked).',
        'Site-A/Site-B Non-Overlapping IP Plan, eBGP Route-Map Policy & Firewall Symmetry Matrix.',
        'DWDM 35 km Optical Budget + Disaster Failover & Abort/Rollback Checklist.'
      ],
      gradingRubric: [
        { criterion: 'L2/FHRP Boundary Isolation & Non-Overlapping IP Plan', weight: 25, expectation: 'Keeps vPC/HSRP/STP strictly local per site and assigns cleanly summarizable site CIDRs.' },
        { criterion: 'L3 DCI Routing Policy & BFD Convergence', weight: 25, expectation: 'Engineers eBGP/OSPF `/31` DCI links over diverse DWDM paths with clean prefix filtering and safe BFD timers.' },
        { criterion: 'Stateful Firewall Symmetry & Anti-Hairpin Engineering', weight: 30, expectation: 'Solves cross-site ingress/egress firewall asymmetry cleanly via deterministic BGP path selection or dedicated stateless DCI.' },
        { criterion: '35 km Optical Budget, DR Cutover & Defense Q&A', weight: 20, expectation: 'Verifies `100GBASE-ER4`/DWDM loss margin, GSLB/DR failover gates, and defends L3 DCI vs legacy stretched L2.' }
      ],
      referenceSolution: {
        hldSummary:
          'Partition `SITE-WEST` (`10.150.0.0/16`, `AS 65501`) and `SITE-EAST` (`10.151.0.0/16`, `AS 65502`) as independent vPC/L3 sites connected via two diverse 35 km DWDM `100G` routed `/31` eBGP DCI links (`no switchport`, BFD `200 ms × 3`). HSRP VIPs stay strictly inside each site’s local vPC pod. Route internal east-west DC-to-DC server subnets directly over stateless L3 DCI ACLs/borders (bypassing perimeter stateful hairpins) while north-south Internet/WAN traffic advertises site-specific `/24`s locally at each site’s NGFW with `/16` summary backup across DCI.',
        addressingMatrix: [
          '`SITE-WEST` (`AS 65501`, vPC Domain 51): Pod Summary `10.150.0.0/16`, Prod `10.150.10.0/24` (HSRPv2 local), Border Loopback `10.150.255.1/32`',
          '`SITE-EAST` (`AS 65502`, vPC Domain 52): Pod Summary `10.151.0.0/16`, Prod `10.151.10.0/24` (HSRPv2 local), Border Loopback `10.151.255.1/32`',
          'Diverse 35 km DCI Links (`no switchport` `/31`): `10.159.0.0/31` (DWDM-Span-A), `10.159.0.2/31` (DWDM-Span-B)',
          '35 km Optical Budget Check (Simulated): 35 km × 0.25 dB/km = 8.75 dB + ~2.5 dB connectors/patch ≈ 11.25 dB → exceeds `100GBASE-LR4` (10 km / ~6.3 dB budget) → requires `100GBASE-ER4` (up to 40 km) or amplified DWDM transponder.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Boundary Verification: Run `show hsrp brief` and `show spanning-tree` on border DCI ports; confirm zero FHRP/STP participation on DCI interfaces.\n' +
          '2. Symmetry & DCI Failover Test: Trace forward and return paths (`traceroute`) from WEST client to EAST app; fail `DWDM-Span-A` and verify BFD/eBGP shift to `DWDM-Span-B` without stateful NGFW drops.\n' +
          '3. Abort & Rollback Criteria: Abort cutover if cross-site RTT spikes >5 ms above baseline, if BGP leaks unintended `0.0.0.0/0` across DCI, or if stateful FW drops appear. Rollback via `route-map` prefix suppression + `checkpoint` restore (`<10 min`).\n' +
          '4. Architecture Defense Qs: (a) Why did `100GBASE-LR4` fail the 35 km optical power budget calculation? (b) How does advertising `/16` summary backups while keeping `/24` site-local prevent trombone firewall drops? (c) If one legacy app insists on live VM vMotion across sites, how do you isolate that exception without stretching all VLANs?'
      }
    },
    {
      title: 'Проєкт 51: Двомайданчикова архітектура інфраструктури (готовність до L3 DCI, межі HSRP та маршрутизації)',
      roleFocus: 'Головний архітектор мультисайтових ЦОД · Межі L3 DCI, локалізація HSRP, контроль BGP/OSPF та симетрія фаєрволів',
      businessDrivers:
        'Спроєктувати двомайданчикову корпоративну інфраструктуру (`SITE-WEST` і `SITE-EAST`, 35 км по орендованому темному волокну DWDM) на заміну нестабільної старої L2-розтягнутої топології Metro-E, де широкомовні шторми, подвійні активні HSRP та петлі трафіку регулярно порушували роботу обох майданчиків.',
      requirements: [
        'Суворе обмеження меж L2/FHRP: ліквідувати розтягнуті між майданчиками VLAN та HSRP; замкнути vPC і HSRPv2 суворо всередині кожного майданчика (`SITE-WEST` Domain 51, `SITE-EAST` Domain 52) та термінувати весь міжсайтовий трафік на прикордонних L3 DCI-комутаторах (`N9K-C93180YC-FX3` / `N9K-C9336C-FX2`).',
        'L3 DCI Underlay і детермінізм маршрутизації: побудувати подвійні незалежні маршрутизовані P2P `/31` лінки `100GBASE-LR4` / `ER4` поверх DWDM (`eBGP AS 65501` ↔ `AS 65502` із BFD або багаторівневий OSPF із межами сумаризації) та непересічні агрегати (`10.150.0.0/16` WEST, `10.151.0.0/16` EAST).',
        'Симетрія Stateful-фаєрволів North-South та East-West: усунути тромбонну маршрутизацію, коли запит входить через фаєрвол WEST, іде в EAST і повертається через фаєрвол EAST (блокування таблицею станів!). Узгодити `LOCAL_PREF`/`MED` і анонс `/24` проти `/16`.',
        'Готовність до аварійного відновлення (DR) та міграції: задати IP-механізми перемикання (DNS/GSLB з коротким TTL + умовний анонс BGP) і закласти базу для майбутнього VXLAN EVPN Multi-Site лише там, де L2 справді обґрунтований.'
      ],
      constraints: [
        'Нульовий витік FHRP або STP між сайтами: пакети hello HSRP (`224.0.0.2` / `224.0.0.102`) і BPDU STP ніколи не повинні виходити на 35-кілометровий DCI.',
        'Симетричні шляхи зі станом: кожен міжсайтовий потік крізь stateful NGFW повинен проходити туди й назад через ідентичний кластер або рухатися через безстановий L3-бордер.',
        'Simulated Evidence: усі оптичні бюджети, політики BGP та таймінги перемикання є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема архітектури Dual-Site L3 DCI (з явно позначеними межами FHRP/STP).',
        'Непересічний IP-план Site-A/Site-B, політика route-map eBGP та матриця симетрії фаєрволів.',
        'Оптичний бюджет DWDM 35 км + чек-лист перемикання DR і зупинки/відкату.'
      ],
      gradingRubric: [
        { criterion: 'Ізоляція меж L2/FHRP і непересічний IP-план', weight: 25, expectation: 'Утримує vPC/HSRP/STP строго локально та виділяє чисто сумаризовані CIDR на кожен сайт.' },
        { criterion: 'Політика маршрутизації L3 DCI та збіжність BFD', weight: 25, expectation: 'Проєктує `/31` лінки eBGP/OSPF по різних трасах DWDM із фільтрацією префіксів та безпечними таймерами BFD.' },
        { criterion: 'Симетрія Stateful-фаєрвола та усунення hairpin', weight: 30, expectation: 'Виключає міжсайтову асиметрію входу/виходу фаєрвола через детермінований вибір шляхів BGP або безстановий DCI.' },
        { criterion: 'Оптичний бюджет 35 км, DR-переключення та захист', weight: 20, expectation: 'Перевіряє запас `100GBASE-ER4`/DWDM, критерії перемикання GSLB/DR і аргументує L3 DCI проти розтягнутого L2.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розділити `SITE-WEST` (`10.150.0.0/16`, `AS 65501`) і `SITE-EAST` (`10.151.0.0/16`, `AS 65502`) як незалежні поди vPC/L3, зʼєднані двома рознесеними 35-км трасами DWDM `100G` `/31` eBGP (`no switchport`, BFD `200 ms × 3`). VIP-адреси HSRP залишаються виключно в локальному поді кожного майданчика. Внутрішній трафік DC-to-DC маршрутизується напряму через безстановий L3 DCI, тоді як north-south анонсує локальні `/24` через місцевий NGFW із резервним агрегатом `/16` через DCI.',
        addressingMatrix: [
          '`SITE-WEST` (`AS 65501`, vPC Domain 51): агрегат `10.150.0.0/16`, Prod `10.150.10.0/24` (локальний HSRPv2), Border Loopback `10.150.255.1/32`',
          '`SITE-EAST` (`AS 65502`, vPC Domain 52): агрегат `10.151.0.0/16`, Prod `10.151.10.0/24` (локальний HSRPv2), Border Loopback `10.151.255.1/32`',
          'Рознесені 35-км лінки DCI (`no switchport` `/31`): `10.159.0.0/31` (DWDM-Span-A), `10.159.0.2/31` (DWDM-Span-B)',
          'Перевірка оптичного бюджету 35 км (Simulated): 35 км × 0.25 дБ/км = 8.75 дБ + ~2.5 дБ патчі ≈ 11.25 дБ → перевищує `100GBASE-LR4` (10 км / ~6.3 дБ) → потрібен `100GBASE-ER4` (до 40 км) або підсилений транспондер DWDM.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Перевірка меж: виконати `show hsrp brief` і `show spanning-tree` на портах DCI; переконатися у відсутності FHRP/STP на інтерфейсах DCI.\n' +
          '2. Тест симетрії та відмови DCI: перевірити прямий і зворотний `traceroute` між WEST та EAST; вимкнути `DWDM-Span-A` і підтвердити перемикання BFD/eBGP на `DWDM-Span-B` без дропів stateful NGFW.\n' +
          '3. Критерії зупинки та відкату: зупинити переключення при зростанні RTT понад 5 мс від норми, витоку небажаного `0.0.0.0/0` через DCI або дропах фаєрвола. Відкат через фільтрацію `route-map` і відновлення `checkpoint` (<10 хв).\n' +
          '4. Питання захисту: (a) Чому `100GBASE-LR4` не пройшов розрахунок оптичного бюджету на 35 км? (b) Як анонс резервного `/16` за локальних `/24` запобігає тромбонним дропам фаєрвола? (c) Якщо одна стара програма вимагає живого vMotion ВМ між сайтами, як ізолювати виняток без розтягування всіх VLAN?'
      }
    },
    {
      title: 'Projekt 51: Architektura infrastruktury Dual-Site (gotowość do L3 DCI, granice HSRP i kontrola routingu)',
      roleFocus: 'Główny architekt DC Multi-Site · Granice L3 DCI, lokalizacja HSRP, kontrola BGP/OSPF i symetria zapór',
      businessDrivers:
        'Zaprojektuj dwulokalizacyjną infrastrukturę korporacyjną (`SITE-WEST` i `SITE-EAST`, oddalone o 35 km po dzierżawionym ciemnym włóknie DWDM), zastępując niestabilną topologię Metro-E z rozciągniętym L2, w której burze rozgłoszeniowe, podwójne aktywne HSRP i pętle ruchu zakłócały oba ośrodki.',
      requirements: [
        'Ścisła izolacja granic L2/FHRP: wyeliminuj rozciągnięte między lokalizacjami VLAN-y i HSRP; zamknij vPC i HSRPv2 lokalnie w każdej lokalizacji (`SITE-WEST` Domain 51, `SITE-EAST` Domain 52) oraz zakończ cały ruch międzyośrodkowy na przełącznikach brzegowych L3 DCI (`N9K-C93180YC-FX3` / `N9K-C9336C-FX2`).',
        'Warstwa spodnia L3 DCI i determinizm routingu: zbuduj dwa rozłączne trasowane łącza P2P `/31` `100GBASE-LR4` / `ER4` na DWDM (`eBGP AS 65501` ↔ `AS 65502` z BFD lub wieloobszarowy OSPF z granicami sumaryzacji) oraz niepokrywające się agregaty (`10.150.0.0/16` WEST, `10.151.0.0/16` EAST).',
        'Symetria zapór stanowych North-South i East-West: wyeliminuj routing „puzonowy” (hairpin), w którym ruch wchodzi przez zaporę WEST, przechodzi przez DCI do EAST i wraca przez zaporę EAST (odrzucenie przez tablicę sesji!). Dopasuj `LOCAL_PREF`/`MED` oraz lokalne rozgłaszanie `/24` vs `/16`.',
        'Gotowość do odtwarzania po awarii (DR) i migracji: zaplanuj przełączanie oparte na IP (DNS/GSLB z krótkim TTL + warunkowe rozgłaszanie BGP) i przygotuj grunt pod ewentualny VXLAN EVPN Multi-Site tylko dla ściśle uzasadnionych przypadków.'
      ],
      constraints: [
        'Zero wycieku FHRP lub STP między ośrodkami: pakiety hello HSRP (`224.0.0.2` / `224.0.0.102`) i ramki BPDU STP nie mogą opuszczać ośrodka przez 35-kilometrowe DCI.',
        'Symetryczne ścieżki stanowe: każdy przepływ między ośrodkami przez zaporę NGFW musi przechodzić w obie strony przez ten sam klaster lub omijać go bezstanowym łączem L3.',
        'Simulated Evidence: wszystkie budżety optyczne, polityki BGP i czasy przełączenia oznaczono jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram architektury Dual-Site L3 DCI (z jawnie zaznaczonymi granicami FHRP/STP).',
        'Rozłączny plan adresacji Site-A/Site-B, polityka route-map eBGP oraz macierz symetrii zapór.',
        'Budżet optyczny DWDM 35 km + lista kontrolna przełączenia DR i przerwania/wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Izolacja granic L2/FHRP i rozłączny plan adresacji', weight: 25, expectation: 'Utrzymuje vPC/HSRP/STP ściśle lokalnie i przydziela czytelnie sumaryzowane prefiksy CIDR dla każdego ośrodka.' },
        { criterion: 'Polityka routingu L3 DCI i zbieżność BFD', weight: 25, expectation: 'Projektuje łącza `/31` eBGP/OSPF po rozłącznych trasach DWDM z filtrowaniem prefiksów i bezpiecznymi timerami BFD.' },
        { criterion: 'Symetria zapory stanowej i eliminacja hairpin', weight: 30, expectation: 'Usuwa międzyośrodkową asymetrię ruchu przez deterministyczny wybór tras BGP lub bezstanowy border DCI.' },
        { criterion: 'Budżet optyczny 35 km, przełączenie DR i obrona', weight: 20, expectation: 'Weryfikuje margines `100GBASE-ER4`/DWDM, bramki GSLB/DR i broni L3 DCI przed rozciągniętym L2.' }
      ],
      referenceSolution: {
        hldSummary:
          'Podziel `SITE-WEST` (`10.150.0.0/16`, `AS 65501`) i `SITE-EAST` (`10.151.0.0/16`, `AS 65502`) na niezależne pody vPC/L3 połączone dwoma rozłącznymi łączami 35 km DWDM `100G` `/31` eBGP (`no switchport`, BFD `200 ms × 3`). Adresy VIP HSRP pozostają wyłącznie w lokalnym podzie każdego ośrodka. Wewnętrzny ruch serwerowy DC-do-DC idzie bezpośrednio przez bezstanowe L3 DCI, natomiast ruch north-south rozgłasza lokalne `/24` na zaporze ośrodka z zapasowym agregatem `/16` przez DCI.',
        addressingMatrix: [
          '`SITE-WEST` (`AS 65501`, vPC Domain 51): agregat `10.150.0.0/16`, Prod `10.150.10.0/24` (lokalny HSRPv2), Border Loopback `10.150.255.1/32`',
          '`SITE-EAST` (`AS 65502`, vPC Domain 52): agregat `10.151.0.0/16`, Prod `10.151.10.0/24` (lokalny HSRPv2), Border Loopback `10.151.255.1/32`',
          'Rozłączne łącza DCI 35 km (`no switchport` `/31`): `10.159.0.0/31` (DWDM-Span-A), `10.159.0.2/31` (DWDM-Span-B)',
          'Weryfikacja budżetu optycznego 35 km (Simulated): 35 km × 0.25 dB/km = 8.75 dB + ~2.5 dB złącza ≈ 11.25 dB → przekracza możliwości `100GBASE-LR4` (10 km / ~6.3 dB) → wymaga `100GBASE-ER4` (do 40 km) lub transpondera DWDM ze wzmacniaczem.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Weryfikacja granic: uruchom `show hsrp brief` i `show spanning-tree` na portach DCI; potwierdź brak udziału FHRP/STP na interfejsach DCI.\n' +
          '2. Test symetrii i awarii DCI: sprawdź `traceroute` w obie strony między WEST i EAST; wyłącz `DWDM-Span-A` i potwierdź przełączenie BFD/eBGP na `DWDM-Span-B` bez odrzuceń na NGFW.\n' +
          '3. Kryteria przerwania i wycofania: przerwij zmianę przy wzroście RTT >5 ms ponad bazę, wycieku `0.0.0.0/0` przez DCI lub dropach zapory. Wycofaj przez filtrowanie `route-map` i odtworzenie `checkpoint` (<10 min).\n' +
          '4. Pytania obrony: (a) Dlaczego `100GBASE-LR4` nie spełnił budżetu optycznego na 35 km? (b) Jak rozgłaszanie zapasowych `/16` przy lokalnych `/24` zapobiega dropom puzonowym zapory? (c) Jeśli jedna starsza aplikacja wymusza live vMotion VM między ośrodkami, jak odizolować wyjątek bez rozciągania wszystkich VLAN?'
      }
    }
  );

  // #52: Migration-Ready Routed Leaf-Spine Foundation (VXLAN/EVPN underlay readiness)
  regArch(
    {
      id: 'arch-nexus-leaf-spine-ready',
      title: 'Capstone 52: Migration-Ready Routed Leaf-Spine Foundation (VXLAN/EVPN Underlay Readiness, Loopbacks, MTU & TCAM Carving)',
      roleFocus: 'Principal DC Fabric Architect · VXLAN/EVPN Underlay Engineering, BGP/OSPF Clos, Anycast VTEP & TCAM Sizing',
      businessDrivers:
        'Design a greenfield 2-Spine / 6-Leaf Nexus 9000 Clos fabric (`FAB-READY-01`, `N9K-C9336C-FX2` Spines + `N9K-C93180YC-FX3` Leaves) running classic L3 routed uplinks + local vPC server pods on Day 1 while keeping every IP address, MTU budget, loopback, and ASIC TCAM template 100% ready for non-disruptive VXLAN BGP EVPN activation in Phase 2.',
      requirements: [
        'EVPN-Ready Underlay Addressing & ASN Strategy: Separate `Loopback0 /32` (Router-ID / BGP EVPN peering) from `Loopback1 /32` (future `nve1` VTEP source IP + shared Anycast secondary `/32` on vPC leaf pairs), allocate `/31` P2P underlay links (`no switchport`), and compare eBGP 2-byte/4-byte ASN underlay vs OSPF Area 0 + iBGP EVPN Spine Route-Reflectors.',
        'Jumbo MTU 9216 Overhead Headroom: Enforce `system jumbomtu 9216` and `mtu 9216` on all routed leaf-spine P2P interfaces and vPC peer-links on Day 1 (`1500 B` inner IP + `14 B` inner Eth + `4 B` dot1q + `8 B` VXLAN + `8 B` UDP + `20 B` outer IP + `14 B` outer Eth = `~1568 B`), avoiding reload-required MTU edits during Phase 2.',
        'Hardware TCAM & `system routing template` Readiness: Audit NX-OS forwarding table allocation (`show hardware access-list tcam region`), carve `arp-ether` / `ing-racl` / `vxlan` requirements cleanly upfront (noting reload requirements for TCAM region changes), and verify `-FX3` platform support for EVPN + vPC.',
        'Phase-1-to-Phase-2 Coexistence Plan: Define how Day-1 local SVIs/HSRP on each leaf pair transition cleanly to Phase-2 distributed Anycast Gateway (`fabric forwarding anycast-gateway-mac`) and `vn-segment` VNI mapping without re-cabling.'
      ],
      constraints: [
        'No Phase-2 Re-Cabling or Re-IPing: All Day-1 P2P `/31` links, Loopback0/1 `/32` prefixes, and `mtu 9216` settings must require zero physical or underlay IP changes when enabling `feature nv overlay` / `nv overlay evpn`.',
        'Explicit TCAM Reload Awareness: Document every command (`hardware access-list tcam region ...` or `system routing template-...`) that requires a switch reload so maintenance windows are planned accurately.',
        'Simulated Evidence: All VXLAN packet overhead math, TCAM carvings, and migration steps are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'EVPN-Ready Clos Underlay Diagram + ASN / Loopback0 / Loopback1 / `/31` Addressing Matrix.',
        'Day-1 vs Phase-2 Config Diff Plan (Anycast GW, `vn-segment`, TCAM region carving, MTU 9216).',
        'DF-Bit Underlay Verification & Phase-2 Abort/Rollback Checklist.'
      ],
      gradingRubric: [
        { criterion: 'Loopback0/1 Separation, `/31` Underlay & ASN Choice', weight: 30, expectation: 'Cleanly isolates Router-ID vs VTEP Anycast secondary IP, plans `/31` links, and compares OSPF+iBGP-RR vs eBGP cleanly.' },
        { criterion: 'VXLAN Overhead Math & Day-1 MTU 9216 Readiness', weight: 25, expectation: 'Accounts for ~50–68 B VXLAN encapsulation overhead and pre-configures `mtu 9216` on all P2P links.' },
        { criterion: 'Cloud Scale TCAM Carving & Platform Check', weight: 25, expectation: 'Identifies reload-impacting TCAM/template commands upfront (`arp-ether` / VXLAN regions) and verifies FX2/FX3 capability.' },
        { criterion: 'Phase-2 SVI-to-Anycast Cutover, Rollback & Defense Q&A', weight: 20, expectation: 'Charts non-disruptive SVI→EVPN migration, sets abort criteria, and defends Day-1 simplicity vs Day-2 EVPN agility.' }
      ],
      referenceSolution: {
        hldSummary:
          'Build `FAB-READY-01` with 2× `N9K-C9336C-FX2` Spines (`AS 65000` RR) and 6× `N9K-C93180YC-FX3` Leaves (3 vPC leaf pairs, `mtu 9216` across every P2P `/31` link and peer-link). Run OSPF Area 0 (`network point-to-point`) on the underlay to advertise `/32` `Loopback0` (BGP peering) and `/32` `Loopback1` (future `nve1` VTEP + shared secondary Anycast VTEP IP per vPC pair). Pre-verify `hardware access-list tcam region arp-ether 256` (if required by target NX-OS release for VXLAN ARP suppression) during Day-1 burn-in so Phase 2 requires zero hardware reloads or re-cabling.',
        addressingMatrix: [
          'Underlay `Loopback0 /32` (Router-ID & iBGP EVPN RR Peering): Spines `10.160.0.1`–`.2`; Leaves `10.160.0.11`–`.16`',
          'Future `nve1` `Loopback1 /32` (Primary + Anycast Secondary per vPC Pair): Leaf1/2 primary `.11/.12` + shared secondary `10.160.1.101/32`; Leaf3/4 `.13/.14` + `10.160.1.102/32`',
          'Underlay P2P `/31` Links (`no switchport`, `mtu 9216`, `ip ospf network point-to-point`): `10.160.10.0/24` (12 routed P2P links)',
          'VXLAN Encap Overhead Check (Simulated): `1500 B` payload + `50–54 B` outer Eth/IP/UDP/VXLAN (up to `68 B` with inner 802.1Q) → `mtu 9216` leaves >7,500 B margin for jumbo VMs.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Underlay Jumbo Mesh Test: Run `ping <remote-lo1> source <local-lo1> packet-size 9188 df-bit` across every leaf pair; verify 100% pass and zero IP fragmentation counters.\n' +
          '2. TCAM & Feature Audit: Check `show hardware access-list tcam region` during Day-1 burn-in before production servers attach so zero Phase-2 reloads are required.\n' +
          '3. Abort & Rollback Criteria (Phase-2 Activation): Abort `nv overlay evpn` activation on canary VLAN if Type-2 MAC/IP EVPN routes fail to sync across both vPC peers, if `nve1` fails to bind `Loopback1`, or if BUM multicast/ingress-replication loops appear. Rollback via `rollback running-config checkpoint pre-evpn` (`<5 min`).\n' +
          '4. Architecture Defense Qs: (a) Why must vPC leaf pairs share an identical secondary IP on `Loopback1` for `nve1`? (b) Why compare OSPF + iBGP EVPN Route-Reflector against pure eBGP multi-AS underlay? (c) Why do we carve TCAM and set `mtu 9216` on Day 1 even if EVPN is deferred to Phase 2?'
      }
    },
    {
      title: 'Проєкт 52: Готова до міграції маршрутизована основа Leaf-Spine (готовність underlay VXLAN/EVPN, Loopback, MTU та розподіл TCAM)',
      roleFocus: 'Головний архітектор фабрик ЦОД · Інженерія underlay VXLAN/EVPN, BGP/OSPF Clos, Anycast VTEP та підбір TCAM',
      businessDrivers:
        'Спроєктувати нову фабрику Clos на 2 Spine / 6 Leaf Nexus 9000 (`FAB-READY-01`, Spine `N9K-C9336C-FX2` + Leaf `N9K-C93180YC-FX3`), яка у Day 1 працює з класичними L3-аплінками та локальними подами vPC, але має 100% готову IP-адресацію, бюджет MTU, Loopback-інтерфейси й шаблони TCAM для безперебійної активації VXLAN BGP EVPN у Фазі 2.',
      requirements: [
        'Готова до EVPN адресація underlay і стратегія ASN: розділити `Loopback0 /32` (Router-ID / піринг BGP EVPN) і `Loopback1 /32` (майбутній `nve1` VTEP + спільний вторинний Anycast `/32` на парі vPC Leaf), виділити P2P `/31` (`no switchport`) і порівняти eBGP underlay проти OSPF Area 0 + iBGP EVPN Route-Reflectors.',
        'Запас Jumbo MTU 9216 під накладні витрати: задати `system jumbomtu 9216` і `mtu 9216` на всіх P2P-лінках leaf-spine і peer-link у Day 1 (`1500 B` внутрішній IP + `14 B` Eth + `4 B` dot1q + `8 B` VXLAN + `8 B` UDP + `20 B` зовнішній IP + `14 B` зовнішній Eth = `~1568 B`), уникнувши перезавантажень у Фазі 2.',
        'Готовність апаратного TCAM та `system routing template`: перевірити розподіл таблиць (`show hardware access-list tcam region`), заздалегідь нарізати `arp-ether` / `ing-racl` / `vxlan` (врахувавши вимоги перезавантаження) та підтвердити підтримку EVPN + vPC на `-FX3`.',
        'План переходу з Фази 1 у Фазу 2: визначити, як локальні SVI/HSRP на кожній парі Leaf переходять у розподілений Anycast Gateway (`fabric forwarding anycast-gateway-mac`) і `vn-segment` VNI без перекабелювання.'
      ],
      constraints: [
        'Жодного перекабелювання чи переадресації у Фазі 2: усі P2P `/31`, `Loopback0/1 /32` та `mtu 9216` із Day 1 мають працювати без змін при ввімкненні `feature nv overlay` / `nv overlay evpn`.',
        'Явне врахування перезавантажень TCAM: задокументувати кожну команду (`hardware access-list tcam region ...` або `system routing template-...`), що вимагає перезавантаження комутатора.',
        'Simulated Evidence: розрахунки заголовків VXLAN, розподіл TCAM і кроки міграції є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема underlay Clos із готовністю до EVPN + матриця ASN / Loopback0 / Loopback1 / `/31`.',
        'План порівняння конфігів Day-1 проти Phase-2 (Anycast GW, `vn-segment`, TCAM region carving, MTU 9216).',
        'Чек-лист перевірки underlay DF-bit та зупинки/відкату Фази 2.'
      ],
      gradingRubric: [
        { criterion: 'Розділення Loopback0/1, `/31` underlay і вибір ASN', weight: 30, expectation: 'Чисто розмежовує Router-ID і Anycast VTEP IP, планує `/31` та порівнює OSPF+iBGP-RR проти eBGP.' },
        { criterion: 'Математика інкапсуляції VXLAN і MTU 9216 у Day-1', weight: 25, expectation: 'Враховує ~50–68 B накладних витрат VXLAN і заздалегідь задає `mtu 9216` на всіх P2P-лінках.' },
        { criterion: 'Розподіл TCAM Cloud Scale і перевірка платформи', weight: 25, expectation: 'Виявляє команди, що потребують reload (`arp-ether` / VXLAN), і перевіряє можливості FX2/FX3.' },
        { criterion: 'Перехід SVI→Anycast у Фазі 2, відкат і захист дизайну', weight: 20, expectation: 'Прокладає безперебійну міграцію SVI→EVPN, задає критерії зупинки і обґрунтовує простоту Day-1 проти гнучкості Day-2.' }
      ],
      referenceSolution: {
        hldSummary:
          'Побудувати `FAB-READY-01` на 2× `N9K-C9336C-FX2` Spine (`AS 65000` RR) і 6× `N9K-C93180YC-FX3` Leaf (3 пари vPC, `mtu 9216` на кожному `/31` P2P-лінку і peer-link). Запустити OSPF Area 0 (`network point-to-point`) для анонсу `/32` `Loopback0` (піринг BGP) і `/32` `Loopback1` (майбутній `nve1` VTEP + спільний вторинний Anycast VTEP на пару vPC). Заздалегідь перевірити `hardware access-list tcam region arp-ether 256` під час запуску Day-1, щоб Фаза 2 не потребувала перезавантажень.',
        addressingMatrix: [
          'Underlay `Loopback0 /32` (Router-ID та iBGP EVPN RR): Spine `10.160.0.1`–`.2`; Leaf `10.160.0.11`–`.16`',
          'Майбутній `nve1` `Loopback1 /32` (Primary + Anycast Secondary на пару vPC): Leaf1/2 `.11/.12` + спільний `10.160.1.101/32`; Leaf3/4 `.13/.14` + `10.160.1.102/32`',
          'Underlay P2P `/31` (`no switchport`, `mtu 9216`, `ip ospf network point-to-point`): `10.160.10.0/24` (12 маршрутизованих P2P-лінків)',
          'Перевірка інкапсуляції VXLAN (Simulated): `1500 B` payload + `50–54 B` зовнішній Eth/IP/UDP/VXLAN (до `68 B` із внутрішнім 802.1Q) → `mtu 9216` лишає >7 500 B запасу.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Наскрізний тест Jumbo Underlay: виконати `ping <remote-lo1> source <local-lo1> packet-size 9188 df-bit` між усіма парами Leaf; підтвердити 100% успіх без фрагментації.\n' +
          '2. Аудит TCAM і функцій: перевірити `show hardware access-list tcam region` під час інсталяції Day-1 до підключення серверів.\n' +
          '3. Критерії зупинки та відкату (Фаза 2): зупинити активацію `nv overlay evpn` на пілотній VLAN, якщо маршрути Type-2 MAC/IP не синхронізуються між партнерами vPC, `nve1` не привʼязується до `Loopback1` або виникають петлі BUM. Відкат через `rollback running-config checkpoint pre-evpn` (<5 хв).\n' +
          '4. Питання захисту: (a) Навіщо парі vPC Leaf спільний ідентичний secondary IP на `Loopback1` для `nve1`? (b) Як порівняти OSPF + iBGP EVPN RR із чистим багато-AS eBGP? (c) Навіщо нарізати TCAM і ставити `mtu 9216` у Day 1, якщо EVPN відкладено до Фази 2?'
      }
    },
    {
      title: 'Projekt 52: Gotowa do migracji trasowana baza Leaf-Spine (gotowość underlay VXLAN/EVPN, Loopback, MTU i podział TCAM)',
      roleFocus: 'Główny architekt fabryk Data Center · Inżynieria underlay VXLAN/EVPN, BGP/OSPF Clos, Anycast VTEP i dobór TCAM',
      businessDrivers:
        'Zaprojektuj nową fabrykę Clos 2 Spine / 6 Leaf Nexus 9000 (`FAB-READY-01`, Spine `N9K-C9336C-FX2` + Leaf `N9K-C93180YC-FX3`), działającą w Day 1 na klasycznych trasowanych uplinkach L3 i lokalnych podach vPC, ale w 100% przygotowaną adresowo, pod kątem MTU, interfejsów Loopback i szablonów TCAM do bezprzerwowej aktywacji VXLAN BGP EVPN w Fazie 2.',
      requirements: [
        'Adresacja underlay gotowa pod EVPN i strategia ASN: rozdziel `Loopback0 /32` (Router-ID / sąsiedztwa BGP EVPN) od `Loopback1 /32` (przyszły VTEP `nve1` + wspólny wtórny adres Anycast `/32` na parze Leaf vPC), przydziel łącza P2P `/31` (`no switchport`) i porównaj eBGP underlay z OSPF Area 0 + iBGP EVPN Route-Reflectors.',
        'Zapas Jumbo MTU 9216 na narzut enkapsulacji: wymuś `system jumbomtu 9216` i `mtu 9216` na wszystkich łączach P2P leaf-spine i peer-linku już w Day 1 (`1500 B` wewnętrzny IP + `14 B` Eth + `4 B` dot1q + `8 B` VXLAN + `8 B` UDP + `20 B` zewnętrzny IP + `14 B` zewnętrzny Eth = `~1568 B`), eliminując konieczność restartów w Fazie 2.',
        'Gotowość sprzętowego TCAM i `system routing template`: zweryfikuj przydział tablic (`show hardware access-list tcam region`), zawczasu wydziel regiony `arp-ether` / `ing-racl` / `vxlan` (uwzględniając wymagane restarty) i potwierdź obsługę EVPN + vPC na `-FX3`.',
        'Plan przejścia z Fazy 1 do Fazy 2: określ, jak lokalne SVI/HSRP na każdej parze Leaf przechodzą w rozproszoną bramę Anycast Gateway (`fabric forwarding anycast-gateway-mac`) oraz mapowanie `vn-segment` VNI bez zmiany okablowania.'
      ],
      constraints: [
        'Zero zmian okablowania lub IP w Fazie 2: wszystkie łącza P2P `/31`, prefiksy `Loopback0/1 /32` i `mtu 9216` z Day 1 muszą działać bez modyfikacji po włączeniu `feature nv overlay` / `nv overlay evpn`.',
        'Jawna świadomość restartów TCAM: udokumentuj każdą komendę (`hardware access-list tcam region ...` lub `system routing template-...`) wymagającą restartu przełącznika.',
        'Simulated Evidence: obliczenia narzutu VXLAN, podziały TCAM i kroki migracji oznaczono jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram warstwy spodniej Clos gotowej pod EVPN + macierz adresacji ASN / Loopback0 / Loopback1 / `/31`.',
        'Plan różnic konfiguracji Day-1 vs Phase-2 (Anycast GW, `vn-segment`, podział regionów TCAM, MTU 9216).',
        'Lista kontrolna testów DF-bit underlay oraz przerwania/wycofania Fazy 2.'
      ],
      gradingRubric: [
        { criterion: 'Separacja Loopback0/1, `/31` underlay i wybór ASN', weight: 30, expectation: 'Czysto rozdziela Router-ID od Anycast VTEP IP, planuje `/31` i rzetelnie porównuje OSPF+iBGP-RR z eBGP.' },
        { criterion: 'Matematyka narzutu VXLAN i gotowość MTU 9216 w Day-1', weight: 25, expectation: 'Uwzględnia ~50–68 B narzutu enkapsulacji VXLAN i z góry ustawia `mtu 9216` na wszystkich łączach P2P.' },
        { criterion: 'Podział TCAM Cloud Scale i weryfikacja platformy', weight: 25, expectation: 'Wskazuje zawczasu komendy wymagające restartu (`arp-ether` / VXLAN) i sprawdza możliwości FX2/FX3.' },
        { criterion: 'Przejście SVI→Anycast w Fazie 2, wycofanie i obrona', weight: 20, expectation: 'Planuje bezprzerwową migrację SVI→EVPN, określa kryteria przerwania i broni prostoty Day-1 wobec elastyczności Day-2.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zbuduj `FAB-READY-01` z 2× `N9K-C9336C-FX2` Spine (`AS 65000` RR) i 6× `N9K-C93180YC-FX3` Leaf (3 pary vPC, `mtu 9216` na każdym łączu `/31` P2P i peer-linku). Uruchom OSPF Area 0 (`network point-to-point`), aby rozgłaszać `/32` `Loopback0` (sąsiedztwo BGP) oraz `/32` `Loopback1` (przyszły `nve1` VTEP + wspólny wtórny Anycast VTEP dla pary vPC). Zweryfikuj `hardware access-list tcam region arp-ether 256` podczas rozruchu Day-1, aby Faza 2 nie wymagała restartów.',
        addressingMatrix: [
          'Underlay `Loopback0 /32` (Router-ID i iBGP EVPN RR): Spine `10.160.0.1`–`.2`; Leaf `10.160.0.11`–`.16`',
          'Przyszły `nve1` `Loopback1 /32` (Primary + Anycast Secondary na parę vPC): Leaf1/2 `.11/.12` + wspólny `10.160.1.101/32`; Leaf3/4 `.13/.14` + `10.160.1.102/32`',
          'Łącza Underlay P2P `/31` (`no switchport`, `mtu 9216`, `ip ospf network point-to-point`): `10.160.10.0/24` (12 trasowanych łącz P2P)',
          'Kontrola narzutu VXLAN (Simulated): `1500 B` ładunku + `50–54 B` zewnętrznego Eth/IP/UDP/VXLAN (do `68 B` z wewnętrznym 802.1Q) → `mtu 9216` zostawia >7 500 B zapasu.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Test siatki Jumbo Underlay: wykonaj `ping <remote-lo1> source <local-lo1> packet-size 9188 df-bit` między wszystkimi parami Leaf; potwierdź 100% przejścia bez fragmentacji.\n' +
          '2. Audyt TCAM i funkcji: sprawdź `show hardware access-list tcam region` podczas wygrzewania Day-1 przed podłączeniem serwerów produkcyjnych.\n' +
          '3. Kryteria przerwania i wycofania (Faza 2): przerwij aktywację `nv overlay evpn` na pilotażowym VLAN-ie, jeśli trasy Type-2 MAC/IP nie synchronizują się między partnerami vPC, `nve1` nie wiąże `Loopback1` lub powstają pętle BUM. Wycofaj przez `rollback running-config checkpoint pre-evpn` (<5 min).\n' +
          '4. Pytania obrony: (a) Dlaczego pary Leaf vPC muszą dzielić identyczny adres wtórny na `Loopback1` dla `nve1`? (b) Jak porównać OSPF + iBGP EVPN RR z czystym wielo-AS eBGP? (c) Po co dzielić TCAM i ustawiać `mtu 9216` w Day 1, skoro EVPN odłożono do Fazy 2?'
      }
    }
  );

  // =========================================================================
  // MIGRATION PROJECTS #15–#19
  // =========================================================================

  // #15: Catalyst-based server room to Nexus 9000
  regMig(
    {
      id: 'mig-nexus-cat-to-nx',
      title: 'Catalyst Server Room (3850/4500/9300) → Nexus 9000 vPC Migration',
      sourcePlatform: 'Cisco Catalyst 4500-X VSS / Catalyst 3850/9300 StackWise (IOS-XE)',
      targetPlatform: 'Cisco Nexus 93180YC-FX3 vPC Pair (NX-OS 64-bit)',
      scopeAndRisk:
        'Migrate 28 dual-homed racks/servers and core L3 SVIs from an IOS-XE Catalyst StackWise/VSS server room onto an NX-OS Nexus 9000 vPC pair. Primary operational risks: IOS-XE-to-NX-OS syntax traps (`no shutdown` default on routed vs L2, `vlan` creation without `exit`, `channel-group mode active`), HSRP-to-vPC dual-active L3 migration collisions, and STP Root Bridge flipping back to the Catalyst stack across temporary bridge trunks.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Parallel Nexus vPC Staging & Temporary L2/L3 Coexistence Bridge',
          scope: 'NX-OS Burn-In, OOB Isolation, Controlled Inter-Switch Trunk',
          steps: [
            'Deploy Nexus 93180YC-FX3 pair with `vrf management` OOB `mgmt0`, 2×100G vPC `Po1` peer-link, `peer-switch`, `peer-gateway`, `ip arp synchronize`, and `delay restore 150`.',
            'Translate Catalyst VLANs, ACLs, and SVI gateways (`feature interface-vlan`, `feature hsrp`) with NX-OS `checkpoint pre-mig`; keep Nexus SVIs in `shutdown` initially.',
            'Connect a temporary LACP trunk (`Po99`, non-vPC or clean vPC-to-VSS) carrying active VLANs while forcing Catalyst VSS to stay temporary STP Root (`priority 4096`) and Nexus staged at `8192` until Wave 2 gateway cutover.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` healthy (`peer-adjacency formed ok`), zero Type-1/2 mismatches, and temporary trunk passes canary VLAN ping without STP TCN spikes.'
        },
        {
          wave: 'Wave 2',
          name: 'L3 Gateway (HSRP SVI) Cutover & Dual-Homed Server Re-Patching',
          scope: 'Gateway Swing + Per-Server LACP vPC Migration',
          steps: [
            'During weekend window, shut Catalyst SVIs, `no shutdown` Nexus SVIs (`HSRPv2` + `peer-gateway`), update STP priority on Nexus vPC (`peer-switch`) to `4096`, and verify upstream NGFW BGP/OSPF routes shift cleanly to Nexus.',
            'Migrate dual-homed servers one rack row at a time from Catalyst StackWise EtherChannel onto Nexus `Po<id>` (`channel-group <id> mode active` + `vpc <id>`) confirming `show lacp neighbor` shows `P` on both Nexus peers.',
            'Validate DHCP relay (`ip dhcp relay address`), server-to-DB latency, and north-south firewall reachability after every 6-server batch.'
          ],
          exitCriteria: '100% of server SVIs hosted on Nexus vPC; all server port-channels bundled `(P)` across both Nexus leaves with 0% packet loss.'
        },
        {
          wave: 'Wave 3',
          name: 'Bridge Removal, Catalyst Decommission & Hardening',
          scope: 'Legacy Cleanup & Operational Handover',
          steps: [
            'Confirm zero active MAC addresses or ARP entries remain on Catalyst 4500-X/3850 ports (`show mac address-table dynamic`).',
            'Gracefully shut and remove temporary `Po99` bridge trunk, enable `bpduguard` / `port type edge trunk` on all server ports, and take `checkpoint post-mig-golden`.',
            'Archive legacy Catalyst configs and complete NetBox/monitoring cutover.'
          ],
          exitCriteria: 'Legacy Catalyst pair safely powered down; single-leaf Nexus reboot simulation confirms <1s server LACP failover.'
        }
      ],
      verificationGates: [
        'Gate 1 (vPC Readiness): `show vpc` and `show vpc consistency-parameters global` pass with zero errors prior to connecting bridge trunk `Po99`.',
        'Gate 2 (Gateway Parity): Upstream firewall routing table points all server prefixes to Nexus `/31` transit with 0 duplicate HSRP active warnings.',
        'Gate 3 (LACP Convergence): Every migrated server confirms dual-member `P` state across Nexus-A and Nexus-B.'
      ],
      rollbackPlan:
        'Abort immediately if >1% packet loss exceeds 30s during Wave 2 SVI swing or if server LACP fails to bundle. Rollback: shut Nexus SVIs, `no shutdown` Catalyst SVIs (preserved intact), restore Catalyst STP priority `4096`, and re-patch affected servers back to marked Catalyst ports (`<20 min` RTO).',
      commonFailureTraps: [
        'Leaving Catalyst IOS-XE `channel-group mode on` or mismatched `lacp` mode when migrating to Nexus `mode active` vPCs.',
        'Forgetting `feature interface-vlan` / `feature hsrp` or assuming IOS-XE `ip helper-address` syntax works identically instead of NX-OS `ip dhcp relay address`.',
        'Leaving both Catalyst and Nexus SVIs active simultaneously on the bridge VLAN (duplicate gateway IP/MAC ARP war).'
      ]
    },
    {
      title: 'Серверна Catalyst (3850/4500/9300) → Міграція на Nexus 9000 vPC',
      sourcePlatform: 'Cisco Catalyst 4500-X VSS / Catalyst 3850/9300 StackWise (IOS-XE)',
      targetPlatform: 'Пара Cisco Nexus 93180YC-FX3 vPC (NX-OS 64-bit)',
      scopeAndRisk:
        'Перенести 28 двоплечових серверних стійок та ядро L3 SVI із серверної на базі Catalyst StackWise/VSS (IOS-XE) на пару Nexus 9000 vPC (NX-OS). Головні ризики: синтаксичні пастки переходу з IOS-XE на NX-OS, колізії шлюзів HSRP під час перемикання SVI та небажане перехоплення STP Root через тимчасовий міст.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Паралельна підготовка Nexus vPC і тимчасовий L2/L3 міст',
          scope: 'Стендова перевірка NX-OS, ізоляція OOB, контрольований транк',
          steps: [
            'Розгорнути пару Nexus 93180YC-FX3 з `vrf management` для `mgmt0`, peer-link 2×100G `Po1`, `peer-switch`, `peer-gateway`, `ip arp synchronize` і `delay restore 150`.',
            'Перенести VLAN, ACL і SVI (`feature interface-vlan`, `feature hsrp`), зафіксувати `checkpoint pre-mig`, залишивши нові SVI у стані `shutdown`.',
            'Підʼєднати тимчасовий LACP-транк `Po99`, утримуючи Catalyst VSS тимчасовим коренем STP (`priority 4096`), а Nexus на `8192` до хвилі перемикання шлюзів.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` у стані `peer-adjacency formed ok`, нуль помилок Type-1/2, тестовий пінг через транк проходить без шторму STP TCN.'
        },
        {
          wave: 'Wave 2',
          name: 'Перемикання L3-шлюзів (HSRP SVI) і переключення серверів',
          scope: 'Перенесення шлюзів + покрокова міграція серверного LACP vPC',
          steps: [
            'У вихідне вікно вимкнути SVI на Catalyst, виконати `no shutdown` на SVI Nexus (`HSRPv2` + `peer-gateway`), виставити STP `4096` на Nexus vPC і перевірити перехід маршрутів NGFW.',
            'Переключити сервери групами з Catalyst StackWise на Nexus `Po<id>` (`channel-group <id> mode active` + `vpc <id>`), перевіривши статус `P` у `show lacp neighbor` на обох Nexus.',
            'Перевірити `ip dhcp relay address`, затримку до БД і доступність через периметральний фаєрвол після кожних 6 серверів.'
          ],
          exitCriteria: '100% серверних SVI працюють на Nexus vPC; усі серверні порт-канали зібрані `(P)` на обох вузлах Nexus без втрат пакетів.'
        },
        {
          wave: 'Wave 3',
          name: 'Демонтаж моста, виведення Catalyst і закріплення',
          scope: 'Очищення та передача в експлуатацію',
          steps: [
            'Переконатися у відсутності активних MAC/ARP на портах Catalyst (`show mac address-table dynamic`).',
            'Вимкнути й демонтувати тимчасовий транк `Po99`, увімкнути `bpduguard` / `port type edge trunk` на серверних портах і зняти `checkpoint post-mig-golden`.',
            'Заархівувати старі конфіги Catalyst і оновити NetBox/моніторинг.'
          ],
          exitCriteria: 'Стару пару Catalyst безпечно вимкнено; тест перезавантаження одного Nexus підтверджує збіжність LACP <1с.'
        }
      ],
      verificationGates: [
        'Gate 1 (Готовність vPC): `show vpc` і `show vpc consistency-parameters global` без помилок до підключення транку `Po99`.',
        'Gate 2 (Паритет шлюзів): таблиця маршрутизації NGFW вказує всі префікси на `/31` лінки Nexus без дублювання HSRP.',
        'Gate 3 (Збіжність LACP): кожен перенесений сервер має стан `P` на обох Nexus-A і Nexus-B.'
      ],
      rollbackPlan:
        'Негайно зупинити роботи при втраті >1% пакетів понад 30 с під час перемикання SVI Wave 2 або незборі LACP. Відкат: вимкнути SVI на Nexus, увімкнути збережені SVI на Catalyst (`no shutdown`), повернути STP `4096` на Catalyst і перепатчувати сервери назад (<20 хв RTO).',
      commonFailureTraps: [
        'Залишення статичного `channel-group mode on` на Catalyst при переході до `mode active` LACP на Nexus vPC.',
        'Забуття `feature interface-vlan` / `feature hsrp` або спроба ввести IOS-XE `ip helper-address` замість NX-OS `ip dhcp relay address`.',
        'Одночасна активність SVI на Catalyst і Nexus у спільній VLAN через транк (конфлікт MAC/IP шлюзу).'
      ]
    },
    {
      title: 'Serwerownia Catalyst (3850/4500/9300) → Migracja do Nexus 9000 vPC',
      sourcePlatform: 'Cisco Catalyst 4500-X VSS / Catalyst 3850/9300 StackWise (IOS-XE)',
      targetPlatform: 'Para Cisco Nexus 93180YC-FX3 vPC (NX-OS 64-bit)',
      scopeAndRisk:
        'Przenieś 28 szaf/serwerów dual-homed oraz bramy L3 SVI z serwerowni opartej na Catalyst StackWise/VSS (IOS-XE) na parę Nexus 9000 vPC (NX-OS). Główne ryzyka: pułapki składniowe IOS-XE vs NX-OS, kolizje bram HSRP podczas przełączania SVI oraz niekontrolowana zmiana STP Root przez tymczasowy trunk.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Równoległe przygotowanie Nexus vPC i tymczasowy most L2/L3',
          scope: 'Wygrzewanie NX-OS, izolacja OOB, kontrolowany trunk międzysystemowy',
          steps: [
            'Wdróż parę Nexus 93180YC-FX3 z `vrf management` dla `mgmt0`, peer-linkiem 2×100G `Po1`, `peer-switch`, `peer-gateway`, `ip arp synchronize` oraz `delay restore 150`.',
            'Przenieś VLAN-y, ACL i SVI (`feature interface-vlan`, `feature hsrp`), zapisz `checkpoint pre-mig`, pozostawiając nowe SVI w stanie `shutdown`.',
            'Podepnij tymczasowy trunk LACP `Po99`, utrzymując Catalyst VSS jako tymczasowy korzeń STP (`priority 4096`), a Nexus na `8192` aż do fali przełączenia bram.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` zwraca `peer-adjacency formed ok`, zero błędów Type-1/2, test ping przez trunk przechodzi bez burzy STP TCN.'
        },
        {
          wave: 'Wave 2',
          name: 'Przełączenie bram L3 (HSRP SVI) i przepięcie serwerów',
          scope: 'Migracja bram + etapowe przepinanie serwerowych kanałów LACP vPC',
          steps: [
            'W oknie weekendowym wyłącz SVI na Catalyst, uruchom (`no shutdown`) SVI na Nexus (`HSRPv2` + `peer-gateway`), ustaw STP `4096` na Nexus vPC i zweryfikuj przejście tras na NGFW.',
            'Przepinaj serwery partiami z Catalyst StackWise na Nexus `Po<id>` (`channel-group <id> mode active` + `vpc <id>`), potwierdzając status `P` w `show lacp neighbor` na obu Nexusach.',
            'Sprawdź `ip dhcp relay address`, opóźnienia do baz danych i ruch przez zaporę po każdych 6 serwerach.'
          ],
          exitCriteria: '100% serwerowych SVI działa na Nexus vPC; wszystkie kanały serwerów są spięte `(P)` na obu węzłach Nexus przy 0% strat pakietów.'
        },
        {
          wave: 'Wave 3',
          name: 'Usunięcie mostu, wycofanie Catalyst i utwardzenie',
          scope: 'Porządki końcowe i przekazanie do operacji',
          steps: [
            'Potwierdź brak aktywnych adresów MAC/ARP na portach Catalyst (`show mac address-table dynamic`).',
            'Wyłącz i usuń tymczasowy trunk `Po99`, włącz `bpduguard` / `port type edge trunk` na portach serwerowych i zapisz `checkpoint post-mig-golden`.',
            'Zarchiwizuj konfiguracje Catalyst i zaktualizuj NetBox oraz monitoring.'
          ],
          exitCriteria: 'Stara para Catalyst bezpiecznie wyłączona; symulacja restartu jednego Nexusa potwierdza zbieżność LACP <1s.'
        }
      ],
      verificationGates: [
        'Gate 1 (Gotowość vPC): `show vpc` oraz `show vpc consistency-parameters global` bez błędów przed podłączeniem trunku `Po99`.',
        'Gate 2 (Parytet bram): tablica routingu zapory wskazuje wszystkie prefiksy na łącza `/31` Nexusa bez dublowania HSRP.',
        'Gate 3 (Zbieżność LACP): każdy zmigrowany serwer wykazuje stan `P` na obu węzłach Nexus-A i Nexus-B.'
      ],
      rollbackPlan:
        'Przerwij natychmiast, jeśli strata pakietów >1% utrzymuje się ponad 30s podczas przełączenia SVI Wave 2 lub kanał LACP się nie zestawia. Wycofanie: wyłącz SVI na Nexus, odblokuj (`no shutdown`) SVI na Catalyst, przywróć STP `4096` na Catalyst i przepnij krosy z powrotem (<20 min RTO).',
      commonFailureTraps: [
        'Pozostawienie statycznego `channel-group mode on` na Catalyst przy migracji do `mode active` LACP w Nexus vPC.',
        'Pominięcie `feature interface-vlan` / `feature hsrp` lub użycie składni IOS-XE `ip helper-address` zamiast NX-OS `ip dhcp relay address`.',
        'Jednoczesna aktywność SVI na Catalyst i Nexus w tym samym VLAN-ie na czas istnienia trunku (konflikt bramy ARP).'
      ]
    }
  );

  // #16: Legacy Nexus (2K/5K/7K) to Nexus 9000
  regMig(
    {
      id: 'mig-nexus-legacy-to-n9k',
      title: 'Legacy Nexus (2K FEX / 5K / 7K VDC) → Modern Nexus 9000 Clos/vPC Migration',
      sourcePlatform: 'Cisco Nexus 7000 (VDCs) + Nexus 5548UP + Nexus 2248TP FEX',
      targetPlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 vPC ToR & Spine-Leaf (NX-OS 64-bit)',
      scopeAndRisk:
        'Retire EOS/EOL Nexus 7000 VDCs, Nexus 5500, and host-facing Nexus 2000 FEX units (~320 server connections), transitioning to native ToR Nexus 9300 vPC pairs without FEX oversubscription or parent-switch reload coupling. Primary risks: FEX dual-homed vs single-homed vPC pinning traps, N7K multi-VDC routing leaks during coexistence, and copper/10G-to-25G physical re-cabling mismatches.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'N7K VDC Consolidation Audit & Parallel N9K Fabric Build',
          scope: 'VDC Mapping, Direct ToR Cabling Plan, L3 Transit',
          steps: [
            'Inventory all N7K VDCs (Core/Agg/OTV), N5K FEX port mappings (`show fex`, `show interface fex-fabric`), and single-homed FEX orphan servers.',
            'Install N93180YC-FX3 ToR pairs directly inside server racks (replacing FEX units in future waves) and link to N9336C-FX2 Spines/Agg with L3 `/31` eBGP/OSPF transit to the legacy N7K Core VDC.',
            'Eliminate deprecated FEX `fex pinning max-links` assumptions and pre-stage clean `Po<id>` LACP `mode active` vPC templates on N9K.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): N9K L3 transit adjacencies to N7K VDC `Full/Established`; zero FEX dependencies on target N9K fabric.'
        },
        {
          wave: 'Wave 2',
          name: 'FEX-to-ToR Rack Swingover & L3 Gateway Migration',
          scope: 'Rack-by-Rack FEX Replacement + SVI Swing',
          steps: [
            'During rack windows, migrate servers off N2K FEX 1G/10G ports onto pre-patched N93180YC-FX3 10G/25G ToR ports (converting legacy static/single-homed FEX ports into dual-homed LACP vPCs where server NICs allow).',
            'Migrate L3 SVIs/HSRP from N7K Aggregation VDC onto N9K Agg/Leaf pair (`shut` N7K SVI → `no shut` N9K SVI + `peer-gateway`), updating N7K core routing prefixes cleanly.',
            'Verify zero orphan-port blackholes (`show vpc orphan-ports`) and validate storage/app throughput gains from eliminating FEX fabric hairpinning.'
          ],
          exitCriteria: '100% of migrated racks served directly by native N9K ASIC ports; N2K FEX uplinks show zero active traffic.'
        },
        {
          wave: 'Wave 3',
          name: 'N2K/N5K/N7K Decommission & Telemetry Standardization',
          scope: 'Legacy Chassis Power-Down & NX-API/gNMI Onboard',
          steps: [
            'Verify empty MAC/ARP/BGP tables on N7K VDCs and N5K parents; power down decommissioned N2K FEX, N5K, and N7K chassis safely.',
            'Enable gNMI streaming telemetry, `nxapi` TLS, and standardized `checkpoint` archives on the N9K fleet.',
            'Update DC power/cooling inventory reflecting reduced chassis/FEX thermal load.'
          ],
          exitCriteria: 'Legacy N2K/N5K/N7K hardware removed; N9K fleet passes full N-1 redundancy test.'
        }
      ],
      verificationGates: [
        'Gate 1 (FEX Inventory Parity): 100% of N2K FEX `Eth10x/1/y` server ports mapped 1:1 to N9K target interfaces before Wave 2.',
        'Gate 2 (VDC Route Hygiene): Zero overlapping SVI gateways active simultaneously between N7K VDC and N9K.',
        'Gate 3 (Direct ASIC Forwarding): Confirm migrated servers forward locally on N9K without traversing legacy N5K/N7K hairpin links.'
      ],
      rollbackPlan:
        'Abort rack swingover if server NICs fail link-up on N9K optics/DACs or if N7K-to-N9K L3 routing drops return traffic. Rollback: keep N2K FEX chassis powered for 48 hours per rack; re-patch servers back to original N2K port numbers and restore N7K SVI `no shutdown` (`<30 min` per rack).',
      commonFailureTraps: [
        'Trying to carry forward legacy FEX active-active straight-through / dual-homed FEX hacks onto modern N9K designs instead of native ToR vPC.',
        'Overlooking N7K VDC-to-VDC external loop cables or hidden OTV/FabricPath dependencies during SVI migration.',
        'Reusing old undocumented 10G-SR/copper twinax cables that fail N9K DOM/FEC checks.'
      ]
    },
    {
      title: 'Застарілі Nexus (2K FEX / 5K / 7K VDC) → Міграція на сучасні Nexus 9000 Clos/vPC',
      sourcePlatform: 'Cisco Nexus 7000 (VDC) + Nexus 5548UP + Nexus 2248TP FEX',
      targetPlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 vPC ToR і Spine-Leaf (NX-OS 64-bit)',
      scopeAndRisk:
        'Вивести з експлуатації застарілі (EOS/EOL) Nexus 7000 VDC, Nexus 5500 та FEX Nexus 2000 (~320 серверних портів), перейшовши на нативні ToR пари Nexus 9300 vPC без перепідписки FEX і залежності від перезавантаження батьківського комутатора. Головні ризики: особливості FEX vPC, витоки маршрутів між N7K VDC та невідповідність оптики 10G/25G.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Аудит N7K VDC і паралельна побудова фабрики N9K',
          scope: 'Мапінг VDC, план прямого кабелювання ToR, L3-транзит',
          steps: [
            'Провести інвентаризацію всіх N7K VDC, мапінгів портів N5K FEX (`show fex`, `show interface fex-fabric`) і одиночних серверів на FEX.',
            'Встановити ToR-пари N93180YC-FX3 у стійки (на заміну FEX) і зʼєднати зі Spine/Agg N9336C-FX2 через L3 `/31` eBGP/OSPF транзит до старого ядра N7K VDC.',
            'Відмовитись від застарілих обмежень `fex pinning` і підготувати чисті шаблони LACP `mode active` vPC на N9K.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): L3-сусідства N9K↔N7K VDC у стані `Full/Established`; на новій фабриці N9K немає залежностей від FEX.'
        },
        {
          wave: 'Wave 2',
          name: 'Переключення стійок із FEX на ToR і міграція SVI',
          scope: 'Постійкова заміна FEX + перенесення L3-шлюзів',
          steps: [
            'У вікна по стійках переключити сервери з портів N2K FEX 1G/10G на підготовлені порти N93180YC-FX3 10G/25G (переводячи одиночні порти FEX у LACP vPC, де дозволяють NIC).',
            'Перенести L3 SVI/HSRP з N7K VDC на пару N9K (`shut` на N7K → `no shut` на N9K + `peer-gateway`) з чистим оновленням маршрутів ядра.',
            'Перевірити `show vpc orphan-ports` та зниження затримки сховища/застосунків завдяки відмові від hairpin крізь FEX.'
          ],
          exitCriteria: '100% мігрованих стійок працюють безпосередньо на нативних ASIC-портах N9K; аплінки N2K FEX не мають трафіку.'
        },
        {
          wave: 'Wave 3',
          name: 'Демонтаж N2K/N5K/N7K і стандартизація телеметрії',
          scope: 'Вимкнення старого обладнання та ввімкнення NX-API/gNMI',
          steps: [
            'Переконатися, що таблиці MAC/ARP/BGP на N7K VDC та N5K порожні; знеструмити виведені N2K FEX, N5K та шасі N7K.',
            'Увімкнути потокову телеметрію gNMI, `nxapi` TLS і стандартизовані архіви `checkpoint` на парку N9K.',
            'Оновити інвентар живлення й охолодження ЦОД.'
          ],
          exitCriteria: 'Старе обладнання N2K/N5K/N7K демонтовано; парк N9K проходить тест резервування N-1.'
        }
      ],
      verificationGates: [
        'Gate 1 (Точність інвентарю FEX): 100% портів `Eth10x/1/y` зіставлені 1:1 з цільовими інтерфейсами N9K до Wave 2.',
        'Gate 2 (Гігієна маршрутів VDC): жоден шлюз SVI не активний одночасно на N7K VDC і N9K.',
        'Gate 3 (Прямий форвардинг ASIC): мігровані сервери обмінюються даними локально на N9K без петлі через N5K/N7K.'
      ],
      rollbackPlan:
        'Зупинити переключення стійки, якщо NIC серверів не піднімаються на оптиці/DAC N9K або L3-маршрутизація N7K↔N9K втрачає зворотний трафік. Відкат: тримати N2K FEX під живленням 48 год на стійку; перепатчувати сервери назад у початкові порти N2K і виконати `no shutdown` SVI на N7K (<30 хв на стійку).',
      commonFailureTraps: [
        'Спроба перенести застарілі схеми FEX straight-through / dual-homed FEX на сучасні N9K замість нативного ToR vPC.',
        'Ігнорування між-VDC кабелів чи прихованих залежностей OTV/FabricPath на N7K під час перенесення SVI.',
        'Повторне використання старих недокументованих кабелів 10G-SR/twinax, які не проходять перевірки DOM/FEC на N9K.'
      ]
    },
    {
      title: 'Starsze Nexus (2K FEX / 5K / 7K VDC) → Migracja do nowoczesnych Nexus 9000 Clos/vPC',
      sourcePlatform: 'Cisco Nexus 7000 (VDC) + Nexus 5548UP + Nexus 2248TP FEX',
      targetPlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 vPC ToR i Spine-Leaf (NX-OS 64-bit)',
      scopeAndRisk:
        'Wycofaj przestarzałe (EOS/EOL) systemy Nexus 7000 VDC, Nexus 5500 i jednostki Nexus 2000 FEX (~320 połączeń serwerowych), przechodząc na natywne pary ToR Nexus 9300 vPC bez nadsubskrypcji FEX i sprzężonych restartów z przełącznikiem nadrzędnym. Główne ryzyka: pułapki FEX vPC, wycieki routingu między N7K VDC oraz niezgodność okablowania 10G/25G.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Audyt N7K VDC i równoległa budowa fabryki N9K',
          scope: 'Mapowanie VDC, plan bezpośredniego okablowania ToR, tranzyt L3',
          steps: [
            'Zinwentaryzuj wszystkie VDC na N7K, mapowania portów N5K FEX (`show fex`, `show interface fex-fabric`) oraz pojedyncze serwery na FEX.',
            'Zainstaluj pary ToR N93180YC-FX3 w szafach (w miejsce FEX) i połącz ze Spine/Agg N9336C-FX2 trasowanym tranzytem L3 `/31` eBGP/OSPF do starego rdzenia N7K VDC.',
            'Odrzuć przestarzałe założenia `fex pinning` i przygotuj czyste szablony LACP `mode active` vPC na N9K.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): sąsiedztwa L3 N9K↔N7K VDC w stanie `Full/Established`; zero zależności FEX w docelowej fabryce N9K.'
        },
        {
          wave: 'Wave 2',
          name: 'Przepięcie szaf z FEX na ToR i migracja bram SVI',
          scope: 'Wymiana FEX szafa po szafie + przeniesienie bram L3',
          steps: [
            'W oknach szafowych przełącz serwery z portów N2K FEX 1G/10G na przygotowane porty ToR N93180YC-FX3 10G/25G (zamieniając porty pojedyncze na LACP vPC tam, gdzie NIC na to pozwalają).',
            'Przenieś SVI/HSRP L3 z N7K VDC na parę N9K (`shut` na N7K → `no shut` na N9K + `peer-gateway`), aktualizując prefiksy routingu rdzenia.',
            'Zweryfikuj `show vpc orphan-ports` i spadek opóźnień storage/aplikacji po eliminacji pętli przez FEX.'
          ],
          exitCriteria: '100% zmigrowanych szaf obsługiwanych bezpośrednio przez natywne porty ASIC N9K; uplinki N2K FEX bez ruchu.'
        },
        {
          wave: 'Wave 3',
          name: 'Wycofanie N2K/N5K/N7K i standaryzacja telemetrii',
          scope: 'Wyłączenie starego sprzętu i wdrożenie NX-API/gNMI',
          steps: [
            'Potwierdź puste tablice MAC/ARP/BGP na N7K VDC i N5K; bezpiecznie wyłącz wycofane N2K FEX, N5K i chassis N7K.',
            'Włącz telemetrię strumieniową gNMI, `nxapi` TLS oraz standardowe archiwa `checkpoint` w flocie N9K.',
            'Zaktualizuj bilans zasilania i chłodzenia DC po redukcji sprzętu.'
          ],
          exitCriteria: 'Stary sprzęt N2K/N5K/N7K zdemontowany; flota N9K zalicza pełny test redundancji N-1.'
        }
      ],
      verificationGates: [
        'Gate 1 (Parytet inwentarza FEX): 100% portów `Eth10x/1/y` zmapowanych 1:1 na docelowe interfejsy N9K przed Wave 2.',
        'Gate 2 (Higiena tras VDC): żadna brama SVI nie jest aktywna jednocześnie na N7K VDC i N9K.',
        'Gate 3 (Bezpośrednie przekazywanie ASIC): zmigrowane serwery komunikują się lokalnie na N9K bez powrotu przez N5K/N7K.'
      ],
      rollbackPlan:
        'Przerwij przepięcie szafy, jeśli karty NIC nie podnoszą linku na optyce/DAC N9K lub routing L3 N7K↔N9K gubi ruch powrotny. Wycofanie: utrzymuj N2K FEX pod zasilaniem przez 48 godzin na szafę; przepnij serwery z powrotem do pierwotnych portów N2K i odblokuj SVI na N7K (<30 min na szafę).',
      commonFailureTraps: [
        'Próba przeniesienia starych obejść FEX straight-through / dual-homed FEX na nowoczesne N9K zamiast natywnego ToR vPC.',
        'Przeoczenie kabli między-VDC na N7K lub ukrytych zależności OTV/FabricPath podczas migracji SVI.',
        'Ponowne użycie starych, nieudokumentowanych kabli 10G-SR/twinax, które oblewają testy DOM/FEC na N9K.'
      ]
    }
  );

  // #17: Traditional STP server access to vPC
  regMig(
    {
      id: 'mig-nexus-stp-to-vpc',
      title: 'Traditional STP Active/Blocked Server Access → Nexus vPC Active/Active Migration',
      sourcePlatform: 'Classic Spanning-Tree Active/Blocked Access & Active-Standby Server NIC Teaming',
      targetPlatform: 'Nexus 9000 Dual-Chassis vPC Active/Active LACP (`mode active`)',
      scopeAndRisk:
        'Convert an existing Nexus/L2 pod running traditional STP (50% uplink bandwidth blocked in `BLK` state + active-standby OS NIC bonding) to full active-active vPC LACP multipathing. Primary risks: STP TCN storms when converting trunk ports to `vpc <id>`, asymmetric orphan-port loops when one NIC converts before the peer, and OS LACP mode mismatches (`active` vs `passive` vs `static`).',
      waves: [
        {
          wave: 'Wave 1',
          name: 'vPC Domain Foundation & Consistency Pre-Alignment',
          scope: 'Domain Bring-Up Without Touching Live Server Ports',
          steps: [
            'Establish `vrf management` peer-keepalive + 2×100G `vpc peer-link` (`Po1`) between Switch-A and Switch-B (`domain 15`, `peer-switch`, `peer-gateway`, `graceful consistency-check`).',
            'Audit `show vpc consistency-parameters global` and equalize all VLAN, STP mode (`rapid-pvst`), native VLAN, and MTU parameters across both switches BEFORE creating member `vpc <id>` ports.',
            'Prepare server OS NIC teams (Linux `802.3ad` / ESXi VDS LACP) staging script and verify fallback single-link behavior (`lacp suspend-individual` caveat check!).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` confirms `peer-adjacency formed ok`, zero Type-1/2 inconsistencies, and live server traffic remains undisturbed.'
        },
        {
          wave: 'Wave 2',
          name: 'Controlled Server-by-Server Conversion (Standby Link First)',
          scope: 'Zero-Downtime Per-Host Cutover to LACP vPC',
          steps: [
            'On a canary server, verify which NIC is currently Standby (`BLK`/inactive), shut its switch port on Switch-B, convert the port to `channel-group <id> mode active` + `vpc <id>` + `spanning-tree port type edge trunk`, and bring up Switch-B port.',
            'Switch server OS bonding from `active-backup` to `802.3ad` (`LACP`, `xmit_hash_policy=layer3+4`); verify `Po<id>` negotiates `P` on Switch-B while moving primary traffic off Switch-A.',
            'Convert Switch-A port to `channel-group <id> mode active` + `vpc <id>`; confirm both links show `P` in `show port-channel summary` and repeat per host.'
          ],
          exitCriteria: 'All target hosts show dual-member `(P)` LACP vPCs across Switch-A and Switch-B with zero STP TCN bursts.'
        },
        {
          wave: 'Wave 3',
          name: 'Orphan Audit, STP Guardrails & Hash Balance Verification',
          scope: 'Final Validation & Decommission of Legacy STP Blocks',
          steps: [
            'Run `show vpc orphan-ports` to confirm zero unintended single-homed production servers remain; apply `vpc orphan-port suspend` on any intentional single-attached legacy appliances.',
            'Verify LACP hashing symmetry (`show port-channel load-balance` + live interface Tx/Rx counters) to confirm polarization is absent.',
            'Save `checkpoint post-stp-to-vpc` and remove temporary migration scripts.'
          ],
          exitCriteria: '100% of dual-homed hosts utilize active/active vPC throughput; zero STP blocked uplink capacity remains.'
        }
      ],
      verificationGates: [
        'Gate 1 (Consistency Clean): Zero Type-1/Type-2 mismatches across Switch-A and Switch-B prior to Wave 2.',
        'Gate 2 (LACP `suspend-individual` Safety): Confirm PXE/unconfigured hosts behave predictably if `no lacp suspend-individual` is required during boot.',
        'Gate 3 (TCN Silence): `show spanning-tree detail` shows zero unexpected TCN spikes during server port-channel conversions.'
      ],
      rollbackPlan:
        'Abort per-host conversion if LACP fails to reach `P` within 30s after OS bonding flip. Rollback: revert OS bond to `active-backup`, `no channel-group` on affected switch ports, restore prior `switchport` template from `checkpoint pre-host-<id>` (`<5 min` per host).',
      commonFailureTraps: [
        'Enabling `channel-group mode active` on both switch ports while the server OS is still stuck in `active-backup` (breaks connectivity if `lacp suspend-individual` suspends both ports!).',
        'Forgetting `peer-switch`, causing STP priority discrepancy and brief convergence blackholes when primary/secondary roles shift.',
        'Creating mismatched `allowed vlan` lists across Switch-A and Switch-B triggering Type-1 suspension of the entire vPC.'
      ]
    },
    {
      title: 'Традиційний STP-доступ серверів → Міграція на активний/активний Nexus vPC',
      sourcePlatform: 'Класичний доступ STP Active/Blocked і активний/резервний тімінг NIC',
      targetPlatform: 'Двошасійний Nexus 9000 vPC Active/Active LACP (`mode active`)',
      scopeAndRisk:
        'Перевести діючий под із традиційного STP (50% смуги аплінків заблоковано в `BLK` + тімінг NIC `active-backup`) на повноцінний active-active vPC LACP. Головні ризики: шторми STP TCN при переведенні портів у `vpc <id>`, петлі/дропи при асиметричній конверсії одного NIC раніше за другий і невідповідність режимів LACP в ОС.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Фундамент домену vPC і попереднє вирівнювання параметрів',
          scope: 'Підняття домену без втручання в робочі порти серверів',
          steps: [
            'Налаштувати `vrf management` peer-keepalive + 2×100G `vpc peer-link` (`Po1`) між Switch-A та Switch-B (`domain 15`, `peer-switch`, `peer-gateway`, `graceful consistency-check`).',
            'Виконати `show vpc consistency-parameters global` і вирівняти всі VLAN, режим STP (`rapid-pvst`), native VLAN і MTU ДО створення серверних `vpc <id>`.',
            'Підготувати скрипти ОС серверів (Linux `802.3ad` / ESXi VDS LACP) і перевірити вплив `lacp suspend-individual`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` показує `peer-adjacency formed ok`, нуль розбіжностей Type-1/2, робочий трафік серверів не зачеплений.'
        },
        {
          wave: 'Wave 2',
          name: 'Почергова конверсія серверів (спочатку резервний лінк)',
          scope: 'Перехід кожного хоста на LACP vPC без простою',
          steps: [
            'На тестовому сервері визначити резервний NIC, вимкнути його порт на Switch-B, перевести порт у `channel-group <id> mode active` + `vpc <id>` + `spanning-tree port type edge trunk` і підняти порт.',
            'Перемкнути бонд ОС із `active-backup` на `802.3ad` (`LACP`, `layer3+4`); переконатися, що `Po<id>` піднявся в `(P)` на Switch-B.',
            'Конвертувати порт Switch-A у `channel-group <id> mode active` + `vpc <id>`; перевірити `(P)` на обох комутаторах у `show port-channel summary` і повторити для решти хостів.'
          ],
          exitCriteria: 'Усі цільові хости мають дводільні LACP vPC `(P)` на Switch-A та Switch-B без спалахів STP TCN.'
        },
        {
          wave: 'Wave 3',
          name: 'Аудит orphan-портів, захист STP і перевірка балансування',
          scope: 'Фінальна валідація та зняття застарілих блокувань STP',
          steps: [
            'Перевірити `show vpc orphan-ports`, щоб переконатися у відсутності незапланованих одиночних серверів; додати `vpc orphan-port suspend` де потрібно.',
            'Оцінити симетрію хешування LACP (`show port-channel load-balance` + лічильники Tx/Rx інтерфейсів).',
            'Зберегти `checkpoint post-stp-to-vpc` і прибрати тимчасові міграційні скрипти.'
          ],
          exitCriteria: '100% двоплечових хостів працюють у режимі active/active vPC; заблокованих STP аплінків немає.'
        }
      ],
      verificationGates: [
        'Gate 1 (Чиста узгодженість): нуль розбіжностей Type-1/Type-2 між Switch-A та Switch-B до Wave 2.',
        'Gate 2 (Безпека `lacp suspend-individual`): перевірено поведінку PXE-завантаження за потреби `no lacp suspend-individual`.',
        'Gate 3 (Тиша TCN): `show spanning-tree detail` без неочікуваних сплесків TCN під час переведення портів.'
      ],
      rollbackPlan:
        'Зупинити конверсію хоста, якщо LACP не переходить у `(P)` за 30 с після перемикання бонду ОС. Відкат: повернути ОС у `active-backup`, виконати `no channel-group` на зачеплених портах і відновити попередній профіль із `checkpoint pre-host-<id>` (<5 хв на хост).',
      commonFailureTraps: [
        'Увімкнення `channel-group mode active` на обох портах комутаторів, поки ОС усе ще в `active-backup` (при активному `lacp suspend-individual` обидва порти зависають!).',
        'Забуття `peer-switch`, що викликає розбіжність пріоритетів STP і короткі провали при зміні ролей.',
        'Різні списки `allowed vlan` на Switch-A і Switch-B, що запускають блокування Type-1 усього vPC.'
      ]
    },
    {
      title: 'Tradycyjny dostęp serwerowy STP Active/Blocked → Migracja do Nexus vPC Active/Active',
      sourcePlatform: 'Klasyczny dostęp STP Active/Blocked oraz teaming NIC Active-Standby',
      targetPlatform: 'Dwuprzełącznikowy Nexus 9000 vPC Active/Active LACP (`mode active`)',
      scopeAndRisk:
        'Przekształć działający pod z tradycyjnym STP (50% pasma uplinków zablokowane w stanie `BLK` + teaming NIC `active-backup`) w pełny multipathing active-active vPC LACP. Główne ryzyka: burze STP TCN przy konwersji portów do `vpc <id>`, czarne dziury przy niesynchronicznej konwersji jednego NIC oraz niezgodność trybu LACP w systemie operacyjnym.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Fundament domeny vPC i wstępne wyrównanie spójności',
          scope: 'Uruchomienie domeny bez ingerencji w działające porty serwerów',
          steps: [
            'Zestaw `vrf management` peer-keepalive + 2×100G `vpc peer-link` (`Po1`) między Switch-A i Switch-B (`domain 15`, `peer-switch`, `peer-gateway`, `graceful consistency-check`).',
            'Uruchom `show vpc consistency-parameters global` i wyrównaj wszystkie VLAN-y, tryb STP (`rapid-pvst`), native VLAN oraz MTU PRZED utworzeniem serwerowych `vpc <id>`.',
            'Przygotuj skrypty bondingu OS (Linux `802.3ad` / ESXi VDS LACP) i zweryfikuj zachowanie `lacp suspend-individual`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): `show vpc` zwraca `peer-adjacency formed ok`, zero niezgodności Type-1/2, bieżący ruch serwerów nienaruszony.'
        },
        {
          wave: 'Wave 2',
          name: 'Kontrolowana konwersja serwer po serwerze (najpierw łącze zapasowe)',
          scope: 'Bezprzerwowe przełączenie każdego hosta na LACP vPC',
          steps: [
            'Na hoście pilotażowym wskaż zapasową kartę NIC, wyłącz jej port na Switch-B, zmień go na `channel-group <id> mode active` + `vpc <id>` + `spanning-tree port type edge trunk` i podnieś port.',
            'Przełącz bonding OS z `active-backup` na `802.3ad` (`LACP`, `layer3+4`); potwierdź stan `(P)` dla `Po<id>` na Switch-B.',
            'Przekonwertuj port na Switch-A do `channel-group <id> mode active` + `vpc <id>`; potwierdź `(P)` po obu stronach w `show port-channel summary` i powtórz dla kolejnych hostów.'
          ],
          exitCriteria: 'Wszystkie docelowe hosty wykazują dwuportowe LACP vPC `(P)` na Switch-A i Switch-B przy zerowych skokach STP TCN.'
        },
        {
          wave: 'Wave 3',
          name: 'Audyt portów orphan, strażniki STP i weryfikacja hashowania',
          scope: 'Walidacja końcowa i usunięcie blokad STP',
          steps: [
            'Uruchom `show vpc orphan-ports`, aby wykluczyć niezamierzone serwery jednokablowe; zastosuj `vpc orphan-port suspend` tam, gdzie to celowe.',
            'Sprawdź symetrię hashowania LACP (`show port-channel load-balance` + liczniki Tx/Rx interfejsów).',
            'Zapisz `checkpoint post-stp-to-vpc` i usuń tymczasowe skrypty migracyjne.'
          ],
          exitCriteria: '100% hostów dual-homed korzysta z przepustowości active/active vPC; brak zablokowanych łączy STP.'
        }
      ],
      verificationGates: [
        'Gate 1 (Czysta spójność): zero niezgodności Type-1/Type-2 między Switch-A i Switch-B przed Wave 2.',
        'Gate 2 (Bezpieczeństwo `lacp suspend-individual`): sprawdzone zachowanie PXE przy ewentualnej potrzebie `no lacp suspend-individual`.',
        'Gate 3 (Cisza TCN): `show spanning-tree detail` bez nieoczekiwanych skoków TCN podczas konwersji portów.'
      ],
      rollbackPlan:
        'Przerwij konwersję hosta, jeśli LACP nie osiągnie `(P)` w ciągu 30 s po przełączeniu bondingu OS. Wycofanie: przywróć w OS `active-backup`, wykonaj `no channel-group` na przełączonych portach i odtwórz konfigurację z `checkpoint pre-host-<id>` (<5 min na host).',
      commonFailureTraps: [
        'Włączenie `channel-group mode active` na obu portach przełączników, gdy OS nadal działa w `active-backup` (z aktywnym `lacp suspend-individual` oba porty zostają zawieszone!).',
        'Pominięcie `peer-switch`, powodujące różnicę priorytetów STP i krótkie przerwy przy zmianie ról.',
        'Niezgodne listy `allowed vlan` między Switch-A i Switch-B wywołujące zawieszenie Type-1 całego vPC.'
      ]
    }
  );

  // #18: 10 Gbps server infrastructure to 25/100 Gbps
  regMig(
    {
      id: 'mig-nexus-10g-to-25g100g',
      title: '10 Gbps Server Infrastructure → 25G/100G SFP28/QSFP28 Optical & FEC Migration',
      sourcePlatform: '10GBASE-SR / 10G SFP+ Server Access + 40G QSFP+ Uplinks',
      targetPlatform: '25GBASE-SR/LR SFP28 Server Access + 100G QSFP28 Spine Uplinks (Nexus 93180YC-FX3 / 9336C-FX2)',
      scopeAndRisk:
        'Upgrade a 12-rack production server cluster from 10G SFP+ / 40G QSFP+ to 25G SFP28 / 100G QSFP28 across existing OM4 multimode and OS2 single-mode plant. Primary physical/L2 risks: FEC mismatches (`RS-FEC Clause 108` vs `FC-FEC Clause 74` vs `no fec`) causing `link-down` or high PCS errors even on lit fiber, OM4 25G distance limits (~70–100 m), QSFP28 40G→100G MPO-12 polarity/speed-group limits, and `speed 25000` port-channel member homogeneity rules.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Optical Plant Audit, DOM Baseline & FEC Matrix Alignment',
          scope: 'Fiber Reach, Transceiver Matrix & Port-Group Check',
          steps: [
            'Measure cable lengths and fiber grades across all 12 racks (verify OM4 <= 70–100 m for `25GBASE-SR`, or switch to `25GBASE-LR` OS2 SMF for longer EoR runs) and clean/inspect LC/MPO ferrules.',
            'Verify server NIC SFP28 compatibility (`25GBASE-SR` / `DAC`) and record exact server driver FEC default (`RS-FEC` vs `FC-FEC` / `Auto`) against Nexus `show interface capabilities`.',
            'Audit `40G`→`100G` spine uplinks for port-group speed locks and verify QSFP28 `Clause 91 RS-FEC` (`fec rs-fec`) readiness.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% of fiber paths pass optical margin & cleanliness inspection; FEC matrix signed off per NIC model.'
        },
        {
          wave: 'Wave 2',
          name: '100G Spine Uplink Upgrade & 25G Dual-Homed NIC Swap',
          scope: 'Drain-One-Uplink-at-a-Time + Dual-NIC Server Speed Step',
          steps: [
            'Upgrade Spine/Agg uplinks one ECMP/peer-link member at a time (`40G` → `100G` QSFP28, `fec rs-fec`), validating `show interface transceiver details` DOM and `0` PCS/CRC errors before shifting traffic.',
            'Because a single LACP `Po<id>` cannot mix `10G` and `25G` active members cleanly in heterogeneous state, stage a fresh 25G NIC/port pair (or drain Member-B, swap optic/port-channel to `25G` on a temporary/new `Po` or quick dual-swap window) per host.',
            'Verify `RS-FEC` alignment, `show interface counters errors`, and 25G throughput baseline per rack.'
          ],
          exitCriteria: 'All spine uplinks stable at 100G (`RS-FEC`) and migrated servers operating at 25G dual-homed vPC with zero FCS/PCS errors.'
        },
        {
          wave: 'Wave 3',
          name: 'Sustained-Load Burn-In, Microburst Check & Legacy Optic Retirement',
          scope: '24-Hour Stability & Inventory Closure',
          steps: [
            'Run 24-hour production soak monitoring DOM temperature, Rx optical power margin, FEC corrected/uncorrected block rates, and buffer drops.',
            'Decommission retired 10G SFP+ / 40G QSFP+ transceivers and update DCIM/NetBox fiber records.',
            'Snapshot `checkpoint post-25g-100g` golden state.'
          ],
          exitCriteria: '24h zero uncorrected FEC / CRC alerts; full 25G/100G optical plant baselined.'
        }
      ],
      verificationGates: [
        'Gate 1 (Fiber & Distance): Zero 25G-SR deployments over legacy OM2 or >100 m OM3/OM4 runs.',
        'Gate 2 (FEC Parity): `show interface Eth1/x` confirms identical operational FEC mode on both ends with zero `PCS` / `uncorrected` blocks.',
        'Gate 3 (Port-Channel Homogeneity): All members of each `Po<id>` run identical `25G` speed and `fec` settings.'
      ],
      rollbackPlan:
        'Abort rack migration if a 25G link shows `link not connected`, rising FEC uncorrected blocks, or DOM Rx below threshold after ferrule cleaning. Rollback: re-insert original 10G SFP+ transceiver, revert `speed 10000` / `fec off` from `checkpoint pre-25g`, and verify LACP re-bundle (`<10 min` per host).',
      commonFailureTraps: [
        'Leaving Nexus at `auto` FEC while a server NIC forces `Clause 74 FC-FEC` or `no fec` (link stays down or suffers massive silent packet loss!).',
        'Attempting to upgrade one member of a live 10G `Po<id>` to 25G while keeping the second member at 10G (speed mismatch suspends the new member!).',
        'Assuming legacy `40GBASE-SR4` OM3 runs automatically support `100GBASE-SR4` without checking tighter 100G attenuation/dispersion limits (~70 m OM3 vs 100 m OM4).'
      ]
    },
    {
      title: 'Серверна інфраструктура 10 Гбіт/с → Міграція на 25G/100G SFP28/QSFP28 (оптика та FEC)',
      sourcePlatform: 'Доступ серверів 10GBASE-SR / 10G SFP+ і аплінки 40G QSFP+',
      targetPlatform: 'Доступ 25GBASE-SR/LR SFP28 + аплінки 100G QSFP28 (Nexus 93180YC-FX3 / 9336C-FX2)',
      scopeAndRisk:
        'Оновити 12-стійковий серверний кластер із 10G SFP+ / 40G QSFP+ на 25G SFP28 / 100G QSFP28 на базі існуючих ліній OM4 і OS2. Головні ризики: розбіжності FEC (`RS-FEC Clause 108` проти `FC-FEC Clause 74` проти `no fec`), обмеження дальності OM4 для 25G (~70–100 м), полярність MPO-12/швидкісні групи при переході 40G→100G і правило однакової швидкості членів `Po<id>`.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Аудит оптики, базові показники DOM і матриця FEC',
          scope: 'Перевірка довжин кабелів, сумісності трансиверів і порт-груп',
          steps: [
            'Виміряти довжини та типи волокон у всіх 12 стійках (OM4 <= 70–100 м для `25GBASE-SR` або `25GBASE-LR` OS2 SMF для довших трас EoR) та очистити конектори LC/MPO.',
            'Звірити підтримку SFP28 на серверних NIC та типові налаштування FEC драйвера (`RS-FEC` / `FC-FEC` / `Auto`) з `show interface capabilities` на Nexus.',
            'Перевірити аплінки `40G`→`100G` щодо обмежень порт-груп і готовність `Clause 91 RS-FEC`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% оптичних трас проходять аудит бюджету і чистоти; матриця FEC затверджена для кожної моделі NIC.'
        },
        {
          wave: 'Wave 2',
          name: 'Оновлення аплінків 100G і переведення серверних NIC на 25G',
          scope: 'Почергова заміна аплінків + перехід серверів на 25G',
          steps: [
            'Оновлювати аплінки Spine/Agg по одному лінку ECMP/peer-link (`40G` → `100G` QSFP28, `fec rs-fec`), перевіряючи DOM (`show interface transceiver details`) і 0 помилок PCS/CRC.',
            'Оскільки один LACP `Po<id>` не може одночасно тримати активні порти `10G` і `25G`, підготувати нову пару портів 25G або виконати швидку парну заміну в сервісному вікні хоста.',
            'Перевірити узгодженість `RS-FEC`, `show interface counters errors` та базову пропускну здатність 25G на стійку.'
          ],
          exitCriteria: 'Усі аплінки стабільно працюють на 100G (`RS-FEC`), а мігровані сервери — на 25G двоплечовому vPC без помилок FCS/PCS.'
        },
        {
          wave: 'Wave 3',
          name: 'Добове тестування під навантаженням і виведення 10G/40G',
          scope: '24-годинна стабільність і закриття інвентарю',
          steps: [
            'Провести 24-годинний моніторинг температури DOM, запасу Rx потужності, виправлених/невиправлених блоків FEC та дропів буфера.',
            'Вивести застарілі трансивери 10G SFP+ / 40G QSFP+ та оновити DCIM/NetBox.',
            'Зафіксувати еталонний `checkpoint post-25g-100g`.'
          ],
          exitCriteria: 'За 24 год нуль невиправлених помилок FEC/CRC; оптична інфраструктура 25G/100G задокументована.'
        }
      ],
      verificationGates: [
        'Gate 1 (Волокно та відстань): жодного запуску 25G-SR по старому OM2 або трасах >100 м OM3/OM4.',
        'Gate 2 (Паритет FEC): `show interface Eth1/x` підтверджує однаковий режим FEC з обох боків без помилок `PCS`/`uncorrected`.',
        'Gate 3 (Однорідність Port-Channel): усі учасники кожного `Po<id>` працюють на однаковій швидкості `25G` та з ідентичним `fec`.'
      ],
      rollbackPlan:
        'Зупинити міграцію стійки, якщо лінк 25G лишається `not connected`, ростуть невиправлені помилки FEC або Rx падає нижче порогу після чищення конектора. Відкат: повернути трансивер 10G SFP+, відновити `speed 10000` / `fec off` із `checkpoint pre-25g` (<10 хв на хост).',
      commonFailureTraps: [
        'Залишення режиму `auto` FEC на Nexus, коли серверна карта жорстко вмикає `Clause 74 FC-FEC` або `no fec` (лінк не піднімається або тихо втрачає кадри!).',
        'Спроба оновити один порт живого 10G `Po<id>` до 25G, лишаючи другий на 10G (невідповідність швидкості одразу блокує новий порт!).',
        'Припущення, що старі траси `40GBASE-SR4` по OM3 автоматично підтримають `100GBASE-SR4` без перевірки жорсткіших лімітів (70 м OM3 проти 100 м OM4).'
      ]
    },
    {
      title: 'Infrastruktura serwerowa 10 Gb/s → Migracja na 25G/100G SFP28/QSFP28 (optyka i FEC)',
      sourcePlatform: 'Dostęp serwerów 10GBASE-SR / 10G SFP+ i uplinki 40G QSFP+',
      targetPlatform: 'Dostęp 25GBASE-SR/LR SFP28 + uplinki 100G QSFP28 (Nexus 93180YC-FX3 / 9336C-FX2)',
      scopeAndRisk:
        'Zmodernizuj 12-szafowy klaster serwerów z 10G SFP+ / 40G QSFP+ do 25G SFP28 / 100G QSFP28 w oparciu o istniejące okablowanie OM4 i OS2. Główne ryzyka warstwy L1/L2: niezgodność trybów FEC (`RS-FEC Clause 108` vs `FC-FEC Clause 74` vs `no fec`) powodująca brak linku lub błędy PCS, limity zasięgu OM4 dla 25G (~70–100 m), polaryzacja MPO-12/grupy portów przy przejściu 40G→100G oraz wymóg jednorodnej prędkości w `Po<id>`.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Audyt okablowania optycznego, baza DOM i macierz FEC',
          scope: 'Weryfikacja długości tras, zgodności wkładek i grup portów',
          steps: [
            'Zmierz długości i klasy włókien we wszystkich 12 szafach (OM4 <= 70–100 m dla `25GBASE-SR` lub `25GBASE-LR` OS2 SMF na dłuższych trasach EoR) i wyczyść złącza LC/MPO.',
            'Sprawdź zgodność kart NIC SFP28 oraz domyślny tryb FEC sterownika (`RS-FEC` / `FC-FEC` / `Auto`) z `show interface capabilities` na Nexusie.',
            'Zweryfikuj uplinki `40G`→`100G` pod kątem blokad grup portów i gotowości `Clause 91 RS-FEC`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% tras optycznych przechodzi audyt budżetu i czystości; macierz FEC zatwierdzona dla każdego modelu NIC.'
        },
        {
          wave: 'Wave 2',
          name: 'Aktualizacja uplinków 100G i przejście kart NIC na 25G',
          scope: 'Opróżnianie pojedynczych uplinków + przełączenie prędkości hostów',
          steps: [
            'Aktualizuj uplinki Spine/Agg pojedynczo (`40G` → `100G` QSFP28, `fec rs-fec`), weryfikując parametry DOM (`show interface transceiver details`) i 0 błędów PCS/CRC przed przełączeniem ruchu.',
            'Ponieważ jeden kanał LACP `Po<id>` nie może mieszać aktywnych członków `10G` i `25G`, przygotuj nową parę portów 25G lub wykonaj szybką podmianę obu stron w oknie serwisowym hosta.',
            'Potwierdź wyrównanie `RS-FEC`, `show interface counters errors` oraz bazową przepustowość 25G w szafie.'
          ],
          exitCriteria: 'Wszystkie uplinki stabilne na 100G (`RS-FEC`), a zmigrowane serwery działają w dual-homed vPC 25G bez błędów FCS/PCS.'
        },
        {
          wave: 'Wave 3',
          name: '24-godzinny test obciążeniowy i wycofanie wkładek 10G/40G',
          scope: 'Stabilność dobowa i zamknięcie inwentaryzacji',
          steps: [
            'Monitoruj przez 24 godziny temperaturę DOM, margines mocy Rx, liczniki skorygowanych/nieskorygowanych bloków FEC oraz odrzucenia bufora.',
            'Wycofaj zdemontowane wkładki 10G SFP+ / 40G QSFP+ i zaktualizuj dokumentację DCIM/NetBox.',
            'Zapisz złoty punkt odniesienia `checkpoint post-25g-100g`.'
          ],
          exitCriteria: 'Zero nieskorygowanych błędów FEC/CRC w ciągu 24h; pełna baza optyki 25G/100G.'
        }
      ],
      verificationGates: [
        'Gate 1 (Włókno i zasięg): zero wdrożeń 25G-SR na starszym OM2 lub trasach >100 m OM3/OM4.',
        'Gate 2 (Parytet FEC): `show interface Eth1/x` potwierdza identyczny tryb FEC po obu stronach bez błędów `PCS`/`uncorrected`.',
        'Gate 3 (Jednorodność Port-Channel): wszyscy członkowie każdego `Po<id>` pracują z tą samą prędkością `25G` i identycznym `fec`.'
      ],
      rollbackPlan:
        'Przerwij migrację szafy, jeśli łącze 25G wykazuje `link not connected`, rosnące błędy nieskorygowane FEC lub poziom Rx poniżej progu po czyszczeniu złączy. Wycofanie: włóż z powrotem wkładkę 10G SFP+, przywróć `speed 10000` / `fec off` z `checkpoint pre-25g` (<10 min na host).',
      commonFailureTraps: [
        'Pozostawienie `auto` FEC na Nexusie, gdy karta NIC serwera wymusza `Clause 74 FC-FEC` lub `no fec` (link nie wstaje lub cicho gubi ramki!).',
        'Próba podniesienia jednego członka działającego `Po<id>` 10G do 25G przy pozostawieniu drugiego na 10G (niezgodność prędkości natychmiast zawiesza nowy port!).',
        'Założenie, że stare trasy `40GBASE-SR4` po OM3 automatycznie obsłużą `100GBASE-SR4` bez sprawdzenia ostrzejszych limitów tłumienia (~70 m OM3 vs 100 m OM4).'
      ]
    }
  );

  // #19: Production NX-OS 64-bit lifecycle upgrade
  regMig(
    {
      id: 'mig-nexus-nxos-upgrade',
      title: 'Production NX-OS 64-Bit Lifecycle Upgrade (Image, EPLD, SMU & GIR Sequential vPC Drain)',
      sourcePlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 on Aging NX-OS 9.3(x) / 10.2(x) Release',
      targetPlatform: 'Recommended 64-Bit NX-OS 10.3(x)/10.4(x) (`nxos64-cs` / `nxos64-msll`) + Aligned EPLD',
      scopeAndRisk:
        'Execute a zero-outage lifecycle software upgrade across an active 12-switch Nexus 9000 Spine-Leaf / vPC data center to remediate PSIRT vulnerabilities and adopt unified 64-bit NX-OS images (`nxos64-cs` for Cloud Scale / `nxos64-msll` where applicable). Primary risks: blind reliance on ISSU where platform/feature eligibility fails, bootflash space exhaustion, skipping EPLD firmware compatibility, and reloading vPC Primary before Secondary settles.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Pre-Flight Health Audit, Image Verification & Compatibility Gates',
          scope: 'Checksums, Bootflash Space, ISSU Eligibility & Checkpoint',
          steps: [
            'Verify `show hardware`, `show module`, `show vpc`, `show bgp/ospf summary`, `show spanning-tree` health; clear unused old images on `bootflash:` so >= 2.5× free space exists.',
            'Copy target 64-bit NX-OS image (`nxos64-cs...bin`) and matching EPLD bundle (`n9000-epld...img`); verify SHA-512 checksums (`show file bootflash:... sha512sum`).',
            'Run non-committing `show install all impact nxos bootflash:<image>` to confirm BIOS/EPLD dependencies, ISSU vs disruptive reload flag, and save `checkpoint pre-upgrade` + off-box startup-config backup.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Checksums match vendor advisories; `show install all impact` shows zero unresolvable errors; OOB `mgmt0` console verified.'
        },
        {
          wave: 'Wave 2',
          name: 'Sequential Leaf/Spine Upgrade via GIR Drain (Secondary First)',
          scope: 'One Peer at a Time — Never Both vPC Peers Simultaneously',
          steps: [
            'Upgrade **vPC Secondary** (or Spine-2) first: engage GIR (`system mode maintenance` with BGP/OSPF/vPC drain profile), confirm traffic drains cleanly onto vPC Primary / Spine-1 with 0 packet loss.',
            'Execute `install all nxos bootflash:<image>` (and EPLD `install epld ...` if required in maintenance window), monitor console via OOB, and wait for full `delay restore` + `ip arp synchronize` completion.',
            'Disengage GIR (`no system mode maintenance`), verify `show vpc` + `show bgp/ospf summary` + `show version` parity for 15 minutes BEFORE touching **vPC Primary** (or Spine-1).'
          ],
          exitCriteria: '100% of peer-1 switches upgraded, healthy on target NX-OS 64-bit, and passing full dual-path traffic before peer-2 starts.'
        },
        {
          wave: 'Wave 3',
          name: 'Peer-2 Completion, Post-Upgrade Diff & Lifecycle Closure',
          scope: 'vPC Primary Upgrade + Config/State Parity Sign-Off',
          steps: [
            'Repeat Wave 2 GIR drain + `install all` on vPC Primary / Spine-1 devices one pair at a time.',
            'Run post-upgrade `show diff rollback-patch running-config checkpoint pre-upgrade` (confirm zero unexpected CLI loss across version jump) and verify telemetry/TACACS/Syslog.',
            'Archive golden `checkpoint post-upgrade-64bit` and update PSIRT compliance tracker.'
          ],
          exitCriteria: 'All 12 switches uniform on target 64-bit NX-OS + EPLD; zero config drift or hardware alarms.'
        }
      ],
      verificationGates: [
        'Gate 1 (Checksum & Space): SHA-512 verified and `bootflash:` free space >= target image + EPLD + 500 MB safety buffer.',
        'Gate 2 (Strict Serialization): vPC Peer-1 must hold `peer-adjacency formed ok` and stable routing for >= 15 min before Peer-2 begins.',
        'Gate 3 (Config Integrity): `show diff` against `checkpoint pre-upgrade` confirms zero lost ACLs, vPC commands, or BGP route-maps.'
      ],
      rollbackPlan:
        'Abort upgrade wave immediately if Peer-1 fails to rejoin vPC (`show vpc`), drops optical links, or shows critical syslog/module faults after 15 minutes. Keep Peer-2 on original release, drain Peer-1 via GIR (`system mode maintenance`), revert `boot nxos bootflash:<old-image>`, `reload`, and restore `checkpoint pre-upgrade` if config syntax regressed (`<25 min` RTO).',
      commonFailureTraps: [
        'Assuming `install all` will always perform zero-drop ISSU when vPC/EPLD/major-release jumps actually force a disruptive reload!',
        'Upgrading NX-OS while leaving major-version-incompatible EPLD firmware unpatched (causing silent ASIC/transceiver bugs months later).',
        'Starting vPC Primary upgrade while Secondary is still inside `delay restore` or missing ARP entries (`ip arp synchronize` incomplete).'
      ]
    },
    {
      title: 'Продуктивне оновлення NX-OS 64-bit (образ, EPLD, SMU та послідовний дренаж vPC через GIR)',
      sourcePlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 на застарілих NX-OS 9.3(x) / 10.2(x)',
      targetPlatform: 'Рекомендований 64-бітний NX-OS 10.3(x)/10.4(x) (`nxos64-cs` / `nxos64-msll`) + узгоджений EPLD',
      scopeAndRisk:
        'Виконати безперебійне оновлення ПЗ у діючому ЦОД з 12 комутаторів Nexus 9000 Spine-Leaf / vPC для закриття вразливостей PSIRT і переходу на єдині 64-бітні образи (`nxos64-cs` для Cloud Scale / `nxos64-msll`). Головні ризики: сліпа віра в ISSU без перевірки сумісності, брак місця на `bootflash:`, пропуск сумісного EPLD і перезавантаження vPC Primary до стабілізації Secondary.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Передзапускний аудит здоровʼя, перевірка образів і сумісності',
          scope: 'Контрольні суми, місце на bootflash, перевірка ISSU і checkpoint',
          steps: [
            'Перевірити `show hardware`, `show module`, `show vpc`, `show bgp/ospf summary`, `show spanning-tree`; очистити старі образи на `bootflash:` для запасу >= 2.5×.',
            'Завантажити 64-бітний образ NX-OS (`nxos64-cs...bin`) і пакет EPLD (`n9000-epld...img`); звірити SHA-512 (`show file bootflash:... sha512sum`).',
            'Запустити `show install all impact nxos bootflash:<image>` для перевірки залежностей BIOS/EPLD і прапорця ISSU/reload; зняти `checkpoint pre-upgrade` та офлайн-копію.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): контрольні суми збігаються; `show install all impact` без критичних помилок; OOB консоль `mgmt0` перевірена.'
        },
        {
          wave: 'Wave 2',
          name: 'Послідовне оновлення через дренаж GIR (спочатку Secondary)',
          scope: 'Один вузол за раз — ніколи обидва партнери vPC одночасно',
          steps: [
            'Оновити **vPC Secondary** (або Spine-2) першим: увімкнути GIR (`system mode maintenance` із профілем дренажу BGP/OSPF/vPC) і переконатися, що трафік перейшов на Primary без втрат.',
            'Виконати `install all nxos bootflash:<image>` (і `install epld ...`, якщо потрібно), контролювати консоль через OOB і дочекатися завершення `delay restore` + `ip arp synchronize`.',
            'Вимкнути GIR (`no system mode maintenance`), перевірити `show vpc` + `show bgp/ospf summary` + `show version` протягом 15 хв ДО переходу до **vPC Primary**.'
          ],
          exitCriteria: '100% вузлів першої черги оновлені, стабільні на 64-бітній NX-OS і пропускають трафік до початку робіт на парі.'
        },
        {
          wave: 'Wave 3',
          name: 'Завершення для Primary, звірка конфігів і закриття життєвого циклу',
          scope: 'Оновлення vPC Primary + перевірка ідентичності конфігурації',
          steps: [
            'Повторити дренаж GIR + `install all` для vPC Primary / Spine-1 по одній парі за раз.',
            'Виконати `show diff rollback-patch running-config checkpoint pre-upgrade` (переконатися у відсутності втрати CLI-рядків між релізами) та перевірити телеметрію/TACACS/Syslog.',
            'Зберегти еталонний `checkpoint post-upgrade-64bit` та оновити реєстр відповідності PSIRT.'
          ],
          exitCriteria: 'Усі 12 комутаторів на єдиному релізі 64-бітної NX-OS + EPLD без розбіжностей конфігурації.'
        }
      ],
      verificationGates: [
        'Gate 1 (Суми та місце): SHA-512 перевірено, на `bootflash:` вільно >= розмір образу + EPLD + 500 МБ резерву.',
        'Gate 2 (Сувора послідовність): Peer-1 має тримати `peer-adjacency formed ok` і стабільні маршрути >= 15 хв до старту Peer-2.',
        'Gate 3 (Цілісність конфігу): `show diff` проти `checkpoint pre-upgrade` підтверджує збереження всіх ACL, vPC і route-map.'
      ],
      rollbackPlan:
        'Негайно зупинити хвилю, якщо Peer-1 не повертається у vPC (`show vpc`), не піднімає оптику або видає критичні помилки модулів за 15 хв. Залишити Peer-2 на старому релізі, ізолювати Peer-1 через GIR (`system mode maintenance`), повернути `boot nxos bootflash:<old-image>`, виконати `reload` і відновити `checkpoint pre-upgrade` за потреби (<25 хв RTO).',
      commonFailureTraps: [
        'Очікування безперебійного ISSU від `install all`, коли стрибок vPC/EPLD або версії фактично вимагає перезавантаження!',
        'Оновлення NX-OS без оновлення несумісної версії EPLD (що спричиняє приховані збої ASIC або трансиверів через місяці).',
        'Початок оновлення vPC Primary, коли Secondary усе ще перебуває в `delay restore` або не завершив `ip arp synchronize`.'
      ]
    },
    {
      title: 'Produkcyjna aktualizacja cyklu życia NX-OS 64-bit (obraz, EPLD, SMU i sekwencyjne opróżnianie vPC przez GIR)',
      sourcePlatform: 'Cisco Nexus 93180YC-FX3 / 9336C-FX2 na starszych wersjach NX-OS 9.3(x) / 10.2(x)',
      targetPlatform: 'Zalecany 64-bitowy NX-OS 10.3(x)/10.4(x) (`nxos64-cs` / `nxos64-msll`) + dopasowane EPLD',
      scopeAndRisk:
        'Przeprowadź bezprzerwową aktualizację oprogramowania w czynnym centrum danych z 12 przełącznikami Nexus 9000 Spine-Leaf / vPC w celu usunięcia podatności PSIRT i przejścia na jednolite obrazy 64-bitowe (`nxos64-cs` dla Cloud Scale / `nxos64-msll`). Główne ryzyka: bezkrytyczne poleganie na ISSU bez sprawdzenia zgodności, brak miejsca w `bootflash:`, pominięcie aktualizacji EPLD oraz restart vPC Primary przed pełną stabilizacją Secondary.',
      waves: [
        {
          wave: 'Wave 1',
          name: 'Audyt zdrowia przed wdrożeniem, weryfikacja obrazów i zgodności',
          scope: 'Sumy kontrolne, miejsce w bootflash, test ISSU i checkpoint',
          steps: [
            'Sprawdź `show hardware`, `show module`, `show vpc`, `show bgp/ospf summary`, `show spanning-tree`; usuń nieużywane obrazy z `bootflash:`, zapewniając >= 2.5× wolnego miejsca.',
            'Wgraj docelowy 64-bitowy obraz NX-OS (`nxos64-cs...bin`) i paczkę EPLD (`n9000-epld...img`); zweryfikuj SHA-512 (`show file bootflash:... sha512sum`).',
            'Uruchom `show install all impact nxos bootflash:<image>`, aby potwierdzić zależności BIOS/EPLD i tryb ISSU/reload; zapisz `checkpoint pre-upgrade` oraz kopię poza urządzeniem.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): sumy kontrolne zgodne; `show install all impact` bez błędów krytycznych; konsola OOB `mgmt0` zweryfikowana.'
        },
        {
          wave: 'Wave 2',
          name: 'Sekwencyjna aktualizacja przez opróżnianie GIR (najpierw Secondary)',
          scope: 'Jeden węzeł naraz — nigdy oba przełączniki vPC jednocześnie',
          steps: [
            'Zaktualizuj najpierw **vPC Secondary** (lub Spine-2): włącz GIR (`system mode maintenance` z profilem opróżniania BGP/OSPF/vPC) i potwierdź bezstratne przejęcie ruchu przez Primary.',
            'Wykonaj `install all nxos bootflash:<image>` (oraz `install epld ...`, jeśli wymagane), obserwuj konsolę przez OOB i zaczekaj na pełne zakończenie `delay restore` + `ip arp synchronize`.',
            'Wyłącz GIR (`no system mode maintenance`), zweryfikuj `show vpc` + `show bgp/ospf summary` + `show version` przez 15 minut PRZED rozpoczęciem prac na **vPC Primary**.'
          ],
          exitCriteria: '100% węzłów pierwszej fali zaktualizowanych, stabilnych na 64-bitowym NX-OS i przenoszących ruch przed startem drugiego węzła.'
        },
        {
          wave: 'Wave 3',
          name: 'Dokończenie dla Primary, porównanie konfiguracji i zamknięcie cyklu',
          scope: 'Aktualizacja vPC Primary + kontrola spójności konfiguracji',
          steps: [
            'Powtórz procedurę GIR + `install all` na węzłach vPC Primary / Spine-1 para po parze.',
            'Wykonaj `show diff rollback-patch running-config checkpoint pre-upgrade` (potwierdź brak utraconych poleceń CLI po skoku wersji) i sprawdź telemetrię/TACACS/Syslog.',
            'Zapisz złoty `checkpoint post-upgrade-64bit` i zaktualizuj rejestr zgodności PSIRT.'
          ],
          exitCriteria: 'Wszystkie 12 przełączników na jednolitej wersji 64-bit NX-OS + EPLD bez dryfu konfiguracji.'
        }
      ],
      verificationGates: [
        'Gate 1 (Suma i przestrzeń): SHA-512 zweryfikowane, wolne miejsce `bootflash:` >= obraz + EPLD + 500 MB bufora bezpieczeństwa.',
        'Gate 2 (Ścisła sekwencyjność): Peer-1 musi utrzymywać `peer-adjacency formed ok` i stabilny routing >= 15 min przed startem Peer-2.',
        'Gate 3 (Integralność konfiguracji): `show diff` wobec `checkpoint pre-upgrade` potwierdza zachowanie wszystkich ACL, vPC i route-map.'
      ],
      rollbackPlan:
        'Przerwij falę aktualizacji natychmiast, jeśli Peer-1 nie wraca do vPC (`show vpc`), nie podnosi linków optycznych lub zgłasza błędy modułów po 15 min. Pozostaw Peer-2 na starej wersji, odizoluj Peer-1 przez GIR (`system mode maintenance`), przywróć `boot nxos bootflash:<old-image>`, wykonaj `reload` i odtwórz `checkpoint pre-upgrade` w razie regresji składni (<25 min RTO).',
      commonFailureTraps: [
        'Zakładanie bezprzerwowego ISSU po komendzie `install all`, podczas gdy skok vPC/EPLD lub wersji faktycznie wymusza pełny restart!',
        'Aktualizacja NX-OS z pozostawieniem niezgodnej wersji firmware EPLD (wywołuje ciche błędy ASIC lub optyki po miesiącach).',
        'Rozpoczęcie aktualizacji vPC Primary, gdy Secondary nadal znajduje się w `delay restore` lub nie ukończył `ip arp synchronize`.'
      ]
    }
  );

  // =========================================================================
  // INTERVIEW PANELS #89–#98 (4 distinct nx5d2a-* topics each)
  // =========================================================================

  // #89: NX-OS administration
  regPanel(
    {
      id: 'nexus-panel-89',
      title: 'Panel 89 · NX-OS Administration & Safe Change Hygiene',
      roleTarget: 'Senior NX-OS Systems Administrator',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-nxos-vs-ios-iosxe',
        'nx5d2a-nxos-mgmt0-vrf-oob',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery'
      ],
      brief:
        'Opening Question: Why does NX-OS isolate `mgmt0` inside `vrf management` and require explicit `feature` activation compared to IOS-XE?\n' +
        'Practical Scenario: An engineer coming from Catalyst IOS-XE edits a production Nexus 93180YC-FX3, enters `interface eth1/1` with `no switchport`, forgets `no shutdown`, loses management reachability after adding a static default route in `vrf default`, and wants to revert without a reboot.\n' +
        'Follow-up: Which exact checkpoint/diff workflow lets you audit and recover safely?\n' +
        'Challenging Objection: Why not just keep `copy running-config startup-config` + `reload` as our standard rollback method?',
      answer:
        'B1–B2 Summary: On NX-OS, `mgmt0` sits in `vrf management` so out-of-band access stays safe even if production routing breaks. Before any big edit, I save a `checkpoint` so I can compare differences with `show diff` and roll back cleanly without rebooting.\n' +
        'Senior Detail: NX-OS runs modular Linux-based processes where `feature` commands load only needed control-plane daemons, `mgmt0` cannot forward transit data-plane traffic and belongs exclusively to `vrf management`, and routed `no switchport` interfaces default to admin down unless configured otherwise (`system default switchport shutdown` nuances). Always run `checkpoint pre-change` before edits, inspect `show diff rollback-patch running-config checkpoint pre-change`, and recover via `rollback running-config checkpoint pre-change atomic` (or `config-session` / OOB console).\n' +
        'Common Mistakes: Putting default routes for `mgmt0` in the global table instead of `vrf context management`; assuming `reload` is fast or safe in a live DC; forgetting `copy running-config startup-config` after verification.\n' +
        'Senior Evaluation Rubric: 1 pt for OOB `vrf management` separation, 1 pt for IOS-XE vs NX-OS interface/feature defaults, 1 pt for `checkpoint` + `show diff` + `rollback`, 1 pt for rejecting reboot-based rollback.'
    },
    {
      title: 'Співбесіда 89 · Адміністрування NX-OS і безпечні зміни',
      roleTarget: 'Старший адміністратор систем NX-OS',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-nxos-vs-ios-iosxe',
        'nx5d2a-nxos-mgmt0-vrf-oob',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery'
      ],
      brief:
        'Вступне питання: Чому NX-OS ізолює `mgmt0` у `vrf management` і вимагає явного ввімкнення `feature` порівняно з IOS-XE?\n' +
        'Практичний сценарій: Інженер із досвідом Catalyst IOS-XE змінює робочий Nexus 93180YC-FX3, вводить `no switchport` на `eth1/1`, забуває `no shutdown`, втрачає доступ керування після додавання маршруту за замовчуванням у `vrf default` і хоче відкотитися без перезавантаження.\n' +
        'Уточнення: Який саме робочий процес із `checkpoint` і `show diff` дозволяє безпечно перевірити й відновити конфігурацію?\n' +
        'Гостре заперечення: Чому б просто не використовувати `copy running-config startup-config` + `reload` як стандартний відкат?',
      answer:
        'B1–B2 Відповідь: У NX-OS інтерфейс `mgmt0` працює в окремому `vrf management`, тому позасмуговий доступ зберігається, навіть якщо впаде основна маршрутизація. Перед зміною я створюю `checkpoint`, звіряю зміни через `show diff` і відкочую конфігурацію без перезавантаження.\n' +
        'Старший рівень: NX-OS має модульну архітектуру процесів, де `feature` запускає лише потрібні демони, `mgmt0` не маршрутизує транзитний трафік даних, а порти `no switchport` мають іншу типову поведінку стану (`system default switchport shutdown`). Потрібно знімати `checkpoint pre-change`, перевіряти `show diff rollback-patch running-config checkpoint pre-change` і відновлювати через `rollback running-config checkpoint pre-change atomic`.\n' +
        'Типові помилки: Додавання шлюзу для `mgmt0` у `vrf default` замість `vrf context management`; покладання на `reload` у продуктивному ЦОД; забуття зберегти конфіг після перевірки.\n' +
        'Критерії оцінювання: 1 бал за ізоляцію `vrf management`, 1 бал за відмінності NX-OS/IOS-XE, 1 бал за `checkpoint`/`show diff`/`rollback`, 1 бал за обґрунтовану відмову від відкату через `reload`.'
    },
    {
      title: 'Panel 89 · Administracja NX-OS i bezpieczne zmiany',
      roleTarget: 'Starszy administrator systemów NX-OS',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-nxos-vs-ios-iosxe',
        'nx5d2a-nxos-mgmt0-vrf-oob',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery'
      ],
      brief:
        'Pytanie otwierające: Dlaczego NX-OS izoluje `mgmt0` w `vrf management` i wymaga jawnej aktywacji `feature` w porównaniu z IOS-XE?\n' +
        'Scenariusz praktyczny: Inżynier przechodzący z Catalyst IOS-XE konfiguruje produkcyjny Nexus 93180YC-FX3, wpisuje `no switchport` na `eth1/1`, zapomina `no shutdown`, traci dostęp zarządzania po dodaniu trasy domyślnej w `vrf default` i musi cofnąć zmiany bez restartu.\n' +
        'Pytanie uzupełniające: Jaki dokładny schemat `checkpoint` i `show diff` pozwala bezpiecznie zweryfikować i przywrócić stan?\n' +
        'Trudna obiekcja: Dlaczego nie polegać po prostu na `copy running-config startup-config` + `reload` jako standardowym wycofaniu zmian?',
      answer:
        'B1–B2 Podsumowanie: W NX-OS port `mgmt0` znajduje się w `vrf management`, więc dostęp OOB działa nawet przy awarii routingu produkcyjnego. Przed zmianą zapisuję `checkpoint`, sprawdzam różnice przez `show diff` i wycofuję konfigurację bez restartu.\n' +
        'Szczegóły Senior: NX-OS uruchamia modularne procesy po włączeniu `feature`, `mgmt0` nie przekazuje ruchu tranzytowego danych, a porty `no switchport` różnią się stanem domyślnym (`system default switchport shutdown`). Zawsze wykonaj `checkpoint pre-change`, zweryfikuj `show diff rollback-patch running-config checkpoint pre-change` i cofnij przez `rollback running-config checkpoint pre-change atomic`.\n' +
        'Typowe błędy: Wpisywanie bramy dla `mgmt0` w tabeli globalnej zamiast `vrf context management`; traktowanie `reload` jako bezpiecznego wycofania w DC; brak zapisu po testach.\n' +
        'Kryteria oceny: 1 pkt za izolację `vrf management`, 1 pkt za różnice NX-OS/IOS-XE, 1 pkt za `checkpoint`/`show diff`/`rollback`, 1 pkt za odrzucenie wycofania przez `reload`.'
    }
  );

  // #90: Catalyst versus Nexus
  regPanel(
    {
      id: 'nexus-panel-90',
      title: 'Panel 90 · Catalyst (StackWise / SVL) vs Nexus (vPC / Clos)',
      roleTarget: 'Enterprise Campus & DC Migration Engineer',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-campus-vs-dc',
        'nx5d2a-hw-nexus-family-orientation',
        'nx5d2a-vpc-vs-svl',
        'nx5d2a-vpc-vs-physical-stack'
      ],
      brief:
        'Opening Question: Explain the fundamental control-plane difference between Catalyst 9500 StackWise Virtual (SVL) and Nexus 9300 vPC.\n' +
        'Practical Scenario: Management proposes buying Catalyst 9300 physical stacks for a 24×7 server room instead of two independent Nexus 93180YC-FX3 switches in vPC to save 15% on hardware cost.\n' +
        'Follow-up: How do upgrade blast radius, cut-through latency, and dual-active split-brain behavior differ?\n' +
        'Challenging Objection: Isn’t a single merged control plane in SVL simpler to configure and manage than maintaining two independent Nexus configs?',
      answer:
        'B1–B2 Summary: Catalyst StackWise and SVL share one control plane, so one bug or reload can affect both switches together. Nexus vPC keeps two separate control planes, which makes upgrades and fault isolation much safer for data center servers.\n' +
        'Senior Detail: Catalyst 9000 targets campus edge/aggregation (PoE, deep SD-Access/TrustSec, StackWise/SVL single-control-plane simplicity), whereas Nexus 9000 Cloud Scale ASICs optimize cut-through low latency, predictable east-west DC buffering, NX-OS programmability, and vPC dual-control-plane fault isolation. With vPC, patching Secondary then Primary keeps servers live on one switch, whereas a Catalyst stack upgrade or control-plane crash risks full-stack reload.\n' +
        'Common Mistakes: Claiming vPC merges switches into one logical router (it does NOT — L3 control planes remain separate!); overlooking that SVL requires identical release/DAD hygiene and shares a broader control-plane fate.\n' +
        'Senior Evaluation Rubric: 1 pt for merged vs split control plane, 1 pt for upgrade/fault blast radius, 1 pt for campus vs DC ASIC/feature fit, 1 pt for balanced rebuttal on config automation vs operational resilience.'
    },
    {
      title: 'Співбесіда 90 · Catalyst (StackWise / SVL) проти Nexus (vPC / Clos)',
      roleTarget: 'Інженер міграції корпоративного кампусу та ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-campus-vs-dc',
        'nx5d2a-hw-nexus-family-orientation',
        'nx5d2a-vpc-vs-svl',
        'nx5d2a-vpc-vs-physical-stack'
      ],
      brief:
        'Вступне питання: Поясніть фундаментальну різницю площини керування між Catalyst 9500 StackWise Virtual (SVL) і Nexus 9300 vPC.\n' +
        'Практичний сценарій: Керівництво пропонує купити фізичні стеки Catalyst 9300 у цілодобову серверну замість пари незалежних Nexus 93180YC-FX3 у vPC заради економії 15%.\n' +
        'Уточнення: Як відрізняються радіус ураження при оновленні, затримка cut-through і поведінка при split-brain?\n' +
        'Гостре заперечення: Хіба єдина площина керування в SVL не простіша в налаштуванні та підтримці, ніж два окремі конфіги Nexus?',
      answer:
        'B1–B2 Відповідь: Catalyst StackWise і SVL мають спільну площину керування, тому збій чи перезавантаження можуть зупинити обидва комутатори. Nexus vPC тримає дві незалежні площини керування, що робить оновлення й ізоляцію відмов значно безпечнішими для серверів.\n' +
        'Старший рівень: Catalyst 9000 створено для кампусу (PoE, SD-Access/TrustSec, простота єдиного керування), тоді як Cloud Scale ASIC у Nexus 9000 оптимізовано під низьку затримку cut-through, прогнозований east-west трафік і незалежні контрольні площини vPC. У vPC послідовне оновлення Secondary і потім Primary не перериває роботу серверів, а синхронізацію конфігів вирішує автоматизація (Ansible/Git).\n' +
        'Типові помилки: Твердження, що vPC обʼєднує два Nexus в один маршрутизатор (ні — L3 лишається розділеним!); недооцінка спільного ризику збою в одному стеку.\n' +
        'Критерії оцінювання: 1 бал за спільну проти розділеної площини керування, 1 бал за радіус ураження, 1 бал за призначення платформ, 1 бал за аргументовану відповідь про автоматизацію.'
    },
    {
      title: 'Panel 90 · Catalyst (StackWise / SVL) vs Nexus (vPC / Clos)',
      roleTarget: 'Inżynier migracji kampusu i Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-campus-vs-dc',
        'nx5d2a-hw-nexus-family-orientation',
        'nx5d2a-vpc-vs-svl',
        'nx5d2a-vpc-vs-physical-stack'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij zasadniczą różnicę płaszczyzny sterowania między Catalyst 9500 StackWise Virtual (SVL) a Nexus 9300 vPC.\n' +
        'Scenariusz praktyczny: Zarząd proponuje zakup fizycznych stosów Catalyst 9300 do serwerowni 24×7 zamiast pary niezależnych przełączników Nexus 93180YC-FX3 w vPC, aby zaoszczędzić 15% kosztów sprzętu.\n' +
        'Pytanie uzupełniające: Czym różnią się promień awarii przy aktualizacji, opóźnienie cut-through i zachowanie podczas split-brain?\n' +
        'Trudna obiekcja: Czy pojedyncza płaszczyzna sterowania w SVL nie jest prostsza w utrzymaniu niż dwie osobne konfiguracje Nexusa?',
      answer:
        'B1–B2 Podsumowanie: Catalyst StackWise i SVL mają wspólną płaszczyznę sterowania, więc błąd lub restart może dotknąć oba urządzenia naraz. Nexus vPC zachowuje dwie niezależne płaszczyzny sterowania, co zwiększa bezpieczeństwo aktualizacji i izolację awarii.\n' +
        'Szczegóły Senior: Catalyst 9000 projektowano pod kampus (PoE, SD-Access/TrustSec), natomiast układy Cloud Scale ASIC w Nexus 9000 zapewniają niskie opóźnienia cut-through, przewidywalne buforowanie east-west oraz izolację usterek vPC. W vPC sekwencyjna aktualizacja Secondary, a potem Primary utrzymuje serwery online, a spójność konfiguracji zapewnia automatyzacja (Git/Ansible).\n' +
        'Typowe błędy: Twierdzenie, że vPC scala przełączniki w jeden router (L3 pozostaje rozdzielone!); bagatelizowanie wspólnego punktu awarii stosu.\n' +
        'Kryteria oceny: 1 pkt za płaszczyznę wspólną vs rozdzieloną, 1 pkt za promień awarii, 1 pkt za dopasowanie platformy, 1 pkt za odpowiedź o automatyzacji i odporności.'
    }
  );

  // #91: vPC architecture
  regPanel(
    {
      id: 'nexus-panel-91',
      title: 'Panel 91 · vPC Domain Architecture, Peer-Link, Keepalive & Consistency',
      roleTarget: 'Data Center Switching Engineer',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-domain-architecture',
        'nx5d2a-vpc-peer-link-arch',
        'nx5d2a-vpc-peer-keepalive-arch',
        'nx5d2a-vpc-consistency-params'
      ],
      brief:
        'Opening Question: Walk through the exact roles of the vPC Peer-Link (CFSoE) versus the vPC Peer-Keepalive (UDP 3200).\n' +
        'Practical Scenario: You add `VLAN 140` to `Po10` on Nexus-A, forget to add it to `Po10` on Nexus-B, and half of a web cluster stops answering. Meanwhile, a junior engineer suggests running `peer-keepalive` over an SVI across the Peer-Link to save an OOB cable.\n' +
        'Follow-up: How do `graceful consistency-check` and Type-1 vs Type-2 checks behave here?\n' +
        'Challenging Objection: If the Peer-Link is already dual 100G redundant, why is sharing Peer-Keepalive over it still a critical design defect?',
      answer:
        'B1–B2 Summary: The Peer-Link carries live data, MAC sync, and control messages via CFSoE, while Peer-Keepalive only checks if the peer is alive over `mgmt0`. Never put Keepalive on the Peer-Link, because if the Peer-Link breaks, both switches would fail to detect the peer and cause split-brain.\n' +
        'Senior Detail: CFSoE over the Peer-Link synchronizes MAC tables, IGMP snooping, and vPC state, and forwards orphan/single-link traffic when needed. Keepalive (`UDP 3200`) must use an independent out-of-band path (`vrf management` or dedicated routed link) strictly to distinguish "peer dead" from "Peer-Link dead". Missing `VLAN 140` on one side triggers a per-VLAN Type-1 inconsistency: with `graceful consistency-check` enabled, only the secondary suspends `VLAN 140` on `Po10` instead of tearing down the whole port-channel.\n' +
        'Common Mistakes: Putting `peer-keepalive` across a VLAN riding the Peer-Link; confusing Type-1 (suspension) with Type-2 (syslog warning + silent drop risk); neglecting `domain <id>` uniqueness between back-to-back vPC pairs.\n' +
        'Senior Evaluation Rubric: 1 pt for CFSoE vs UDP 3200 separation, 1 pt for exact split-brain reason against sharing Keepalive, 1 pt for Type-1 + `graceful consistency-check` scope, 1 pt for `show vpc consistency-parameters` verification.'
    },
    {
      title: 'Співбесіда 91 · Архітектура vPC, Peer-Link, Keepalive та узгодженість',
      roleTarget: 'Інженер комутації ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-domain-architecture',
        'nx5d2a-vpc-peer-link-arch',
        'nx5d2a-vpc-peer-keepalive-arch',
        'nx5d2a-vpc-consistency-params'
      ],
      brief:
        'Вступне питання: Опишіть точні ролі vPC Peer-Link (CFSoE) проти vPC Peer-Keepalive (UDP 3200).\n' +
        'Практичний сценарій: Ви додали `VLAN 140` на `Po10` на Nexus-A, забули додати його на `Po10` на Nexus-B, і половина веб-кластера перестала відповідати. Водночас молодший інженер пропонує пустити `peer-keepalive` через SVI поверх Peer-Link, щоб зекономити OOB-кабель.\n' +
        'Уточнення: Як тут працюють `graceful consistency-check` і перевірки Type-1 проти Type-2?\n' +
        'Гостре заперечення: Якщо Peer-Link вже має резервування 2×100G, чому передавати Keepalive поверх нього все одно критично небезпечно?',
      answer:
        'B1–B2 Відповідь: Peer-Link передає робочий трафік, MAC-таблиці та службові дані CFSoE, а Peer-Keepalive лише перевіряє доступність сусіда через `mgmt0`. Не можна пускати Keepalive через Peer-Link, бо при падінні Peer-Link обидва комутатори втратять звʼязок і створять split-brain.\n' +
        'Старший рівень: CFSoE через Peer-Link синхронізує MAC, IGMP і стан vPC та пропускає трафік orphan-портів. Keepalive (`UDP 3200`) повинен іти окремим OOB-шляхом (`vrf management`), щоб точно розрізняти «сусід помер» і «впав Peer-Link». Відсутність `VLAN 140` на одному боці спричиняє по-VLAN-ну невідповідність Type-1: за увімкненого `graceful consistency-check` secondary блокує лише `VLAN 140` на `Po10`, а не весь порт-канал.\n' +
        'Типові помилки: Пуск `peer-keepalive` поверх VLAN на Peer-Link; плутання Type-1 (блокування) з Type-2 (лише syslog + ризик тихих втрат); колізія `domain <id>` між суміжними парами vPC.\n' +
        'Критерії оцінювання: 1 бал за розділення CFSoE і UDP 3200, 1 бал за пояснення split-brain, 1 бал за логіку Type-1 + `graceful consistency-check`, 1 бал за перевірку `show vpc consistency-parameters`.'
    },
    {
      title: 'Panel 91 · Architektura vPC, Peer-Link, Keepalive i spójność',
      roleTarget: 'Inżynier przełączania Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-domain-architecture',
        'nx5d2a-vpc-peer-link-arch',
        'nx5d2a-vpc-peer-keepalive-arch',
        'nx5d2a-vpc-consistency-params'
      ],
      brief:
        'Pytanie otwierające: Opisz dokładne role łącza vPC Peer-Link (CFSoE) oraz vPC Peer-Keepalive (UDP 3200).\n' +
        'Scenariusz praktyczny: Dodajesz `VLAN 140` do `Po10` na Nexus-A, zapominasz o `Po10` na Nexus-B i połowa klastra WWW przestaje odpowiadać. W tym samym czasie młodszy inżynier proponuje puścić `peer-keepalive` przez SVI na Peer-Link, aby oszczędzić kabel OOB.\n' +
        'Pytanie uzupełniające: Jak zachowują się tutaj `graceful consistency-check` oraz reguły Type-1 vs Type-2?\n' +
        'Trudna obiekcja: Skoro Peer-Link ma już redundancję 2×100G, dlaczego przesyłanie Keepalive po nim nadal jest krytycznym błędem?',
      answer:
        'B1–B2 Podsumowanie: Peer-Link przenosi ruch danych, synchronizację MAC i komunikaty CFSoE, a Peer-Keepalive sprawdza tylko, czy partner żyje przez `mgmt0`. Nie wolno puszczać Keepalive po Peer-Linku, bo jego awaria odetnie oba sygnały naraz i wywoła split-brain.\n' +
        'Szczegóły Senior: CFSoE przez Peer-Link synchronizuje tablice MAC, IGMP i stan vPC oraz przenosi ruch portów orphan. Keepalive (`UDP 3200`) musi korzystać z niezależnej ścieżki OOB (`vrf management`), aby odróżnić awarię samego Peer-Linku od zgonu partnera. Brak `VLAN 140` po jednej stronie wyzwala niezgodność Type-1: przy aktywnym `graceful consistency-check` węzeł secondary zawiesza tylko `VLAN 140` na `Po10`, zamiast wyłączać cały kanał.\n' +
        'Typowe błędy: Kierowanie `peer-keepalive` przez VLAN na Peer-Linku; mylenie Type-1 (zawieszenie) z Type-2 (ostrzeżenie syslog i ciche dropy); powielenie `domain <id>` między sąsiednimi parami vPC.\n' +
        'Kryteria oceny: 1 pkt za rozdział CFSoE i UDP 3200, 1 pkt za wyjaśnienie split-brain, 1 pkt za Type-1 + `graceful consistency-check`, 1 pkt za kontrolę `show vpc consistency-parameters`.'
    }
  );

  // #92: Advanced vPC failure behavior
  regPanel(
    {
      id: 'nexus-panel-92',
      title: 'Panel 92 · Advanced vPC Failure Behavior, Split-Brain & Reload Sequencing',
      roleTarget: 'Senior Data Center Switching Architect',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-peer-link-failure',
        'nx5d2a-vpc-peer-keepalive-failure',
        'nx5d2a-vpc-dual-active-split-brain',
        'nx5d2a-vpc-delay-restore'
      ],
      brief:
        'Opening Question: Contrast what happens immediately when ONLY Peer-Keepalive fails versus when ONLY Peer-Link fails (Keepalive still up).\n' +
        'Practical Scenario: During maintenance, Peer-Keepalive drops silently on `mgmt0` (no alert actioned). Two hours later, someone pulls the Peer-Link fibers. Later, after reloading the Primary, traffic blackholes for 20 seconds when it comes back online.\n' +
        'Follow-up: Why did Dual-Active occur in the first event, and what fixes the 20-second post-reload SVI blackhole?\n' +
        'Challenging Objection: Why not set `delay restore 0` so the reloaded switch brings up vPC member ports as fast as possible?',
      answer:
        'B1–B2 Summary: If only Peer-Keepalive fails, traffic keeps running normally with a warning. If only Peer-Link fails while Keepalive is up, the Secondary drops its vPC ports to prevent loops. If Keepalive fails first and then Peer-Link fails, both switches think the other is dead and create Dual-Active split-brain.\n' +
        'Senior Detail: When Keepalive is dead first, Peer-Link loss leaves the Secondary unable to verify the Primary is alive, so it promotes to Operational Primary -> Dual-Active (duplicate HSRP active, split MAC/L3 forwarding, severe drops). For the reload blackhole: if vPC member ports come up before OSPF/BGP uplinks and SVI ARP entries synchronize, servers hash traffic to a switch with no routing or ARP table -> blackhole! `delay restore` (e.g. `150s`) + `delay restore interface-vlan` + `ip arp synchronize` hold vPC ports down until underlay routing and ARP converge.\n' +
        'Common Mistakes: Ignoring a Peer-Keepalive down alarm ("no impact right now"); setting `delay restore 0` or too short for BGP/OSPF convergence; forgetting `auto-recovery` trade-offs.\n' +
        'Senior Evaluation Rubric: 1 pt for Keepalive-down vs Peer-Link-down contrast, 1 pt for failure-order Dual-Active mechanics, 1 pt for post-reload routing/ARP race condition, 1 pt for `delay restore` + `ip arp synchronize` defense.'
    },
    {
      title: 'Співбесіда 92 · Складна поведінка відмов vPC, Split-Brain і порядок відновлення',
      roleTarget: 'Старший архітектор комутації ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-peer-link-failure',
        'nx5d2a-vpc-peer-keepalive-failure',
        'nx5d2a-vpc-dual-active-split-brain',
        'nx5d2a-vpc-delay-restore'
      ],
      brief:
        'Вступне питання: Порівняйте, що відбувається негайно, коли зникає ЛИШЕ Peer-Keepalive, і коли падає ЛИШЕ Peer-Link (Keepalive живий).\n' +
        'Практичний сценарій: Під час робіт на `mgmt0` тихо зникає Peer-Keepalive. За дві години випадково висмикують волокна Peer-Link. Згодом після перезавантаження Primary трафік зникає на 20 секунд у момент повернення комутатора в роботу.\n' +
        'Уточнення: Чому в першому випадку виник Dual-Active, і що усуває 20-секундну чорну діру SVI після перезавантаження?\n' +
        'Гостре заперечення: Чому б не поставити `delay restore 0`, щоб перезавантажений комутатор підіймав порти vPC миттєво?',
      answer:
        'B1–B2 Відповідь: Якщо падає лише Keepalive, трафік не зупиняється, зʼявляється лише попередження. Якщо падає лише Peer-Link при живому Keepalive, Secondary блокує свої vPC-порти. Але якщо спершу впав Keepalive, а потім Peer-Link, обидва комутатори вважають сусіда мертвим і стають Dual-Active (split-brain).\n' +
        'Старший рівень: Втрата Keepalive перед втратою Peer-Link змушує Secondary піднятися до Operational Primary — виникає дублювання HSRP і розрив таблиць MAC/L3. Провал після перезавантаження спричиняє гонка: порти vPC піднімаються раніше, ніж сходяться OSPF/BGP та синхронізуються ARP через CFSoE. Таймер `delay restore` (напр., `150с`), `delay restore interface-vlan` та `ip arp synchronize` затримують увімкнення vPC до повної готовності L3/ARP.\n' +
        'Типові помилки: Ігнорування аварії Peer-Keepalive; встановлення `delay restore 0`; нерозуміння ролі порядку відмов.\n' +
        'Критерії оцінювання: 1 бал за порівняння Keepalive проти Peer-Link, 1 бал за механіку Dual-Active, 1 бал за гонку маршрутів/ARP при старті, 1 бал за захист `delay restore` + `ip arp synchronize`.'
    },
    {
      title: 'Panel 92 · Zaawansowane awarie vPC, Split-Brain i sekwencja powrotu',
      roleTarget: 'Starszy architekt przełączania Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-vpc-peer-link-failure',
        'nx5d2a-vpc-peer-keepalive-failure',
        'nx5d2a-vpc-dual-active-split-brain',
        'nx5d2a-vpc-delay-restore'
      ],
      brief:
        'Pytanie otwierające: Porównaj natychmiastowy skutek utraty WYŁĄCZNIE Peer-Keepalive wobec utraty WYŁĄCZNIE Peer-Linku (gdy Keepalive działa).\n' +
        'Scenariusz praktyczny: Podczas prac na `mgmt0` cicho zanika Peer-Keepalive. Dwie godziny później ktoś odpina światłowody Peer-Linku. Następnie, po restarcie Primary, ruch wpada w czarną dziurę na 20 sekund po powrocie przełącznika.\n' +
        'Pytanie uzupełniające: Dlaczego w pierwszym zdarzeniu doszło do Dual-Active i co usuwa 20-sekundową czarną dziurę SVI po restarcie?\n' +
        'Trudna obiekcja: Dlaczego nie ustawić `delay restore 0`, aby zrestartowany przełącznik podniósł porty vPC jak najszybciej?',
      answer:
        'B1–B2 Podsumowanie: Gdy pada sam Keepalive, ruch działa dalej i pojawia się tylko alert. Gdy pada sam Peer-Link przy działającym Keepalive, Secondary zawiesza swoje porty vPC. Gdy jednak najpierw padnie Keepalive, a potem Peer-Link, oba przełączniki uznają partnera za martwego i powstaje Dual-Active split-brain.\n' +
        'Szczegóły Senior: Brak Keepalive przed awarią Peer-Linku powoduje awans Secondary do Operational Primary — dublują się bramy HSRP i rozjeżdżają tablice MAC/L3. Czarna dziura po restarcie to wyścig: porty vPC wstają szybciej niż zbieżność OSPF/BGP i synchronizacja ARP. `delay restore` (np. `150s`), `delay restore interface-vlan` oraz `ip arp synchronize` wstrzymują porty vPC do pełnej gotowości warstwy L3 i ARP.\n' +
        'Typowe błędy: Lekceważenie alarmu Peer-Keepalive; ustawianie `delay restore 0`; pominięcie kolejności awarii.\n' +
        'Kryteria oceny: 1 pkt za porównanie Keepalive vs Peer-Link, 1 pkt za mechanikę Dual-Active, 1 pkt za wyścig routingu/ARP po restarcie, 1 pkt za obronę `delay restore` + `ip arp synchronize`.'
    }
  );

  // #93: Layer 2 and LACP troubleshooting
  regPanel(
    {
      id: 'nexus-panel-93',
      title: 'Panel 93 · Layer 2, Trunking & LACP Port-Channel Troubleshooting',
      roleTarget: 'Data Center Operations & L2 Escalation Engineer',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l2-lacp-port-channel',
        'nx5d2a-l2-port-channel-hashing',
        'nx5d2a-l2-native-allowed-mismatch',
        'nx5d2a-l2-tshoot-isolation'
      ],
      brief:
        'Opening Question: A dual-25G server LACP port-channel reports `50 Gbps` aggregate capacity, yet a single backup stream maxes out at `25 Gbps` while one member link stays nearly idle. Why?\n' +
        'Practical Scenario: Another host’s `Po22` shows member `Eth1/10` as `(P)` and `Eth1/11` as `(I)` (`individual`) or `(s)` (`suspended`), while `VLAN 50` works on one switch and fails on the other.\n' +
        'Follow-up: Walk through your exact NX-OS command sequence to isolate `(I)` / `(s)` and native/allowed VLAN mismatches.\n' +
        'Challenging Objection: Why not switch LACP to `channel-group 22 mode on` so the bundle never suspends a link?',
      answer:
        'B1–B2 Summary: One single TCP stream uses only one physical link in a port-channel because LACP hashes per flow, not per packet. An `(I)` or `(s)` state means LACP negotiation failed on that link, usually from cabling, missing server LACP, or a config mismatch.\n' +
        'Senior Detail: Port-channel load balancing hashes L2/L3/L4 headers (`port-channel load-balance src-dst ip-l4port`) to prevent packet reordering, capping any single flow to one member (`25G`). Check `show port-channel summary`, `show lacp neighbor`, and `show interface Eth1/11 switchport`: `(I)` signals peer is not sending LACPDUs (`suspend-individual` disabled or server still in static/unbonded state); `(s)` flags mismatched speed/duplex/VLAN/native VLAN (`spanning-tree` / `switchport trunk allowed vlan`). Never use `mode on` across vPC/server links because silent miswiring or split-brain creates catastrophic L2 loops.\n' +
        'Common Mistakes: Blaming Nexus hardware for single-flow `25G` limits; using `mode on` as a "quick fix"; ignoring native VLAN PVID mismatches (`CDP`/STP alerts).\n' +
        'Senior Evaluation Rubric: 1 pt for per-flow hashing vs packet spraying, 1 pt for `(I)` vs `(s)` diagnosis, 1 pt for trunk/native VLAN isolation CLI, 1 pt for rejecting `mode on` loop risk.'
    },
    {
      title: 'Співбесіда 93 · Пошук несправностей Layer 2, транків і LACP Port-Channel',
      roleTarget: 'Інженер експлуатації ЦОД та ескалації L2',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l2-lacp-port-channel',
        'nx5d2a-l2-port-channel-hashing',
        'nx5d2a-l2-native-allowed-mismatch',
        'nx5d2a-l2-tshoot-isolation'
      ],
      brief:
        'Вступне питання: Серверний LACP порт-канал 2×25G має сумарну смугу `50 Гбіт/с`, але один потік бекапу впирається у `25 Гбіт/с`, а другий лінк майже простоює. Чому?\n' +
        'Практичний сценарій: На іншому сервері в `Po22` порт `Eth1/10` має статус `(P)`, а `Eth1/11` — `(I)` (`individual`) або `(s)` (`suspended`), тоді як `VLAN 50` працює лише на одному комутаторі.\n' +
        'Уточнення: Назвіть точну послідовність команд NX-OS для діагностики `(I)` / `(s)` та розбіжностей native/allowed VLAN.\n' +
        'Гостре заперечення: Чому б не перемкнути LACP на статичний `channel-group 22 mode on`, щоб канал ніколи не блокував порт?',
      answer:
        'B1–B2 Відповідь: Один TCP-потік завжди йде одним фізичним лінком, бо хешування працює на рівні потоку, а не пакета. Статус `(I)` або `(s)` означає збій узгодження LACP через кабель, неналежні налаштування на сервері або розбіжність параметрів порту.\n' +
        'Старший рівень: Балансування порт-каналу хешує заголовки L2/L3/L4 (`src-dst ip-l4port`), щоб не порушувати порядок пакетів, тому один потік обмежений `25G`. Перевіряйте `show port-channel summary`, `show lacp neighbor` і `show interface Eth1/11 switchport`: `(I)` означає відсутність LACPDU від сусіда; `(s)` вказує на розбіжність швидкості/VLAN/native VLAN. Статичний `mode on` на vPC чи серверах небезпечний, бо при помилковому патчі чи розриві одразу утворює L2-петлю.\n' +
        'Типові помилки: Спроба виправити ліміт одного потоку `25G`; заміна LACP на `mode on`; ігнорування невідповідності native VLAN.\n' +
        'Критерії оцінювання: 1 бал за хешування по потоках, 1 бал за різницю `(I)` та `(s)`, 1 бал за діагностичні команди транку, 1 бал за аргументацію проти `mode on`.'
    },
    {
      title: 'Panel 93 · Diagnostyka Layer 2, trunków i kanałów LACP Port-Channel',
      roleTarget: 'Inżynier operacji Data Center i eskalacji L2',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l2-lacp-port-channel',
        'nx5d2a-l2-port-channel-hashing',
        'nx5d2a-l2-native-allowed-mismatch',
        'nx5d2a-l2-tshoot-isolation'
      ],
      brief:
        'Pytanie otwierające: Serwerowy kanał LACP 2×25G ma łączną przepustowość `50 Gb/s`, lecz pojedynczy strumień kopii zapasowej zatrzymuje się na `25 Gb/s`, podczas gdy drugie łącze jest niemal bezczynne. Dlaczego?\n' +
        'Scenariusz praktyczny: Na innym hoście `Po22` pokazuje port `Eth1/10` jako `(P)`, a `Eth1/11` jako `(I)` (`individual`) lub `(s)` (`suspended`), podczas gdy `VLAN 50` działa tylko po jednej stronie.\n' +
        'Pytanie uzupełniające: Podaj dokładną sekwencję komend NX-OS do izolacji stanów `(I)` / `(s)` oraz niezgodności native/allowed VLAN.\n' +
        'Trudna obiekcja: Dlaczego nie przestawić kanału na statyczne `channel-group 22 mode on`, żeby port nigdy nie został zawieszony?',
      answer:
        'B1–B2 Podsumowanie: Pojedynczy strumień TCP korzysta z jednego fizycznego łącza, bo hashowanie działa dla całego przepływu, aby zachować kolejność pakietów. Stan `(I)` lub `(s)` oznacza błąd negocjacji LACP po stronie serwera, kabla lub niezgodności konfiguracji.\n' +
        'Szczegóły Senior: Balansowanie port-channelu haszuje nagłówki L2/L3/L4 (`src-dst ip-l4port`), stąd pojedynczy przepływ ma limit `25G`. Sprawdź `show port-channel summary`, `show lacp neighbor` i `show interface Eth1/11 switchport`: `(I)` oznacza brak LACPDU od partnera; `(s)` sygnalizuje niezgodność prędkości, VLAN lub native VLAN. Tryb `mode on` na vPC/serwerach grozi natychmiastową pętlą L2 przy pomyłce kablowej.\n' +
        'Typowe błędy: Szukanie usterki sprzętu przy limicie `25G` dla jednego przepływu; zamiana LACP na `mode on`; pomijanie błędów native VLAN.\n' +
        'Kryteria oceny: 1 pkt za hashowanie per przepływ, 1 pkt za rozróżnienie `(I)` i `(s)`, 1 pkt za diagnostykę trunku, 1 pkt za odrzucenie `mode on`.'
    }
  );

  // #94: Data center routing
  regPanel(
    {
      id: 'nexus-panel-94',
      title: 'Panel 94 · Data Center Routing, BGP/OSPF Underlay & FHRP in vPC',
      roleTarget: 'Senior Data Center Routing Engineer',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l3-bgp-nxos',
        'nx5d2a-l3-ospf-nxos',
        'nx5d2a-l3-fhrp-in-vpc',
        'nx5d2a-l3-tshoot-underlay'
      ],
      brief:
        'Opening Question: Why do both Nexus switches in a vPC pair forward Layer-3 packets locally even though HSRPv2 designates one Active and one Standby control-plane router?\n' +
        'Practical Scenario: After connecting an upstream perimeter firewall over a vPC SVI instead of dedicated `no switchport` L3 P2P `/31` links, OSPF adjacencies drop intermittently and half of return flows traverse the vPC Peer-Link.\n' +
        'Follow-up: Explain why L3 routing over vPC is restricted, and how you verify RIB vs FIB vs hardware adjacency on NX-OS.\n' +
        'Challenging Objection: Can’t we just turn on `layer3 peer-router` everywhere and route over every vPC SVI without dedicated P2P links?',
      answer:
        'B1–B2 Summary: In vPC with HSRP, both switches forward server traffic locally so packets do not need to cross the Peer-Link. For dynamic routing to firewalls or cores, dedicated `no switchport` L3 P2P links are much cleaner and safer than routing over a vPC.\n' +
        'Senior Detail: Nexus vPC installs the HSRP virtual MAC in hardware on BOTH peers so each switch routes locally at line rate (`peer-gateway` handles hosts replying to physical MACs). By contrast, running OSPF/BGP across a vPC SVI triggers vPC loop-avoidance drops when packets cross the Peer-Link and then try to exit a local vPC member port. Even where `layer3 peer-router` exists on supported platforms/releases, dedicated `no switchport` `/31` P2P links with ECMP (`maximum-paths`) remain best practice. Verify forwarding cleanly across planes: `show ip route` (RIB), `show forwarding route` (FIB), and `show forwarding adjacency`.\n' +
        'Common Mistakes: Assuming HSRP Standby drops L3 data packets in vPC; building OSPF/BGP neighbors across a vPC SVI casually; skipping FIB/adjacency checks when RIB looks healthy.\n' +
        'Senior Evaluation Rubric: 1 pt for dual-active HSRP vPC forwarding, 1 pt for loop-avoidance risk in L3-over-vPC, 1 pt for `no switchport` `/31` ECMP design, 1 pt for RIB vs FIB vs adjacency commands.'
    },
    {
      title: 'Співбесіда 94 · Маршрутизація в ЦОД, BGP/OSPF Underlay та FHRP у vPC',
      roleTarget: 'Старший інженер маршрутизації ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l3-bgp-nxos',
        'nx5d2a-l3-ospf-nxos',
        'nx5d2a-l3-fhrp-in-vpc',
        'nx5d2a-l3-tshoot-underlay'
      ],
      brief:
        'Вступне питання: Чому обидва комутатори Nexus у парі vPC локально маршрутизують L3-пакети, попри те що HSRPv2 визначає одного Active і одного Standby?\n' +
        'Практичний сценарій: Після підключення периметрального фаєрвола через vPC SVI замість виділених L3 P2P `/31` лінків (`no switchport`) сусідства OSPF періодично рвуться, а половина зворотного трафіку ходить через Peer-Link.\n' +
        'Уточнення: Поясніть обмеження L3-маршрутизації поверх vPC і як перевірити RIB проти FIB та апаратних сусідств на NX-OS.\n' +
        'Гостре заперечення: Хіба ми не можемо просто увімкнути `layer3 peer-router` скрізь і будувати маршрутизацію поверх vPC SVI без окремих P2P-лінків?',
      answer:
        'B1–B2 Відповідь: У vPC з HSRP обидва комутатори локально маршрутизують трафік серверів, щоб пакети не йшли через Peer-Link. Для динамічної маршрутизації до фаєрволів чи ядра набагато безпечніше використовувати виділені L3 P2P лінки `no switchport`.\n' +
        'Старший рівень: У vPC віртуальний MAC HSRP прописується в апаратній таблиці ОБОХ вузлів, тому маршрутизація йде локально (`peer-gateway` покриває відповіді на фізичний MAC). Запуск OSPF/BGP поверх vPC SVI стикається з правилом запобігання петлям vPC (дроп пакетів, що прийшли через Peer-Link на вихід у локальний vPC-порт). Навіть за наявності `layer3 peer-router` на підтримуваних релізах стандартом залишаються `/31` P2P лінки + ECMP (`maximum-paths`). Перевірка: `show ip route` (RIB), `show forwarding route` (FIB), `show forwarding adjacency`.\n' +
        'Типові помилки: Думка, що HSRP Standby у vPC не маршрутизує; побудова OSPF/BGP поверх vPC SVI без розуміння обмежень; перевірка лише RIB без FIB.\n' +
        'Критерії оцінювання: 1 бал за активний/активний L3 у HSRP vPC, 1 бал за ризик правила петель vPC, 1 бал за дизайн `/31` `no switchport`, 1 бал за команди RIB/FIB/adjacency.'
    },
    {
      title: 'Panel 94 · Routing w Data Center, BGP/OSPF Underlay i FHRP w vPC',
      roleTarget: 'Starszy inżynier routingu Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-l3-bgp-nxos',
        'nx5d2a-l3-ospf-nxos',
        'nx5d2a-l3-fhrp-in-vpc',
        'nx5d2a-l3-tshoot-underlay'
      ],
      brief:
        'Pytanie otwierające: Dlaczego oba przełączniki Nexus w parze vPC lokalnie przekazują ruch L3, mimo że HSRPv2 wyznacza jednego Active i jednego Standby?\n' +
        'Scenariusz praktyczny: Po podpięciu zapory brzegowej przez SVI vPC zamiast dedykowanych łącz L3 P2P `/31` (`no switchport`), sąsiedztwa OSPF zrywają się okresowo, a połowa ruchu powrotnego idzie przez Peer-Link.\n' +
        'Pytanie uzupełniające: Wyjaśnij ograniczenia routingu L3 przez vPC oraz jak zweryfikować RIB vs FIB i przyległości sprzętowe w NX-OS.\n' +
        'Trudna obiekcja: Czy nie można po prostu włączyć `layer3 peer-router` wszędzie i rutować przez SVI vPC bez dedykowanych łącz P2P?',
      answer:
        'B1–B2 Podsumowanie: W vPC z HSRP oba przełączniki kierują ruch lokalnie, aby nie obciążać Peer-Linku. Do dynamicznego routingu z zaporami czy rdzeniem znacznie czystsze i bezpieczniejsze są osobne łącza L3 P2P `no switchport`.\n' +
        'Szczegóły Senior: Para vPC instaluje wirtualny MAC HSRP sprzętowo na OBU węzłach (`peer-gateway` obsługuje odpowiedzi na fizyczny MAC). Natomiast OSPF/BGP na SVI vPC naraża pakiety na regułę blokady pętli vPC (drop ruchu wychodzącego przez lokalny port vPC po przejściu przez Peer-Link). Nawet przy wspieranym `layer3 peer-router`, najlepszą praktyką pozostają łącza `/31` `no switchport` z ECMP (`maximum-paths`). Weryfikacja warstw: `show ip route` (RIB), `show forwarding route` (FIB) i `show forwarding adjacency`.\n' +
        'Typowe błędy: Założenie, że HSRP Standby nie rutuje w vPC; beztroskie zestawianie OSPF/BGP na SVI vPC; sprawdzanie samego RIB bez FIB.\n' +
        'Kryteria oceny: 1 pkt za L3 active/active w HSRP vPC, 1 pkt za regułę pętli vPC, 1 pkt za projekt `/31` `no switchport`, 1 pkt za komendy RIB/FIB/adjacency.'
    }
  );

  // #95: Hardware, optics and performance
  regPanel(
    {
      id: 'nexus-panel-95',
      title: 'Panel 95 · Cloud Scale ASICs, Buffers, Optics, FEC & L1 Diagnostics',
      roleTarget: 'Data Center Hardware & Physical-Layer Specialist',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-hw-cloudscale-asic-forwarding',
        'nx5d2a-hw-buffers-microbursts-afd',
        'nx5d2a-opt-fec-rs-fc',
        'nx5d2a-opt-l1-troubleshooting'
      ],
      brief:
        'Opening Question: Why can a `25G` or `100G` optical link show `connected` (`up/up`) yet silently corrupt TCP throughput or drop storage frames?\n' +
        'Practical Scenario: After plugging in new `25GBASE-SR` SFP28 optics, one server sees intermittent packet drops with low 5-minute SNMP utilization (~25%), while another new `25G` link refuses to come up until FEC is touched.\n' +
        'Follow-up: Separate microburst buffer drops from physical-layer FEC/PCS/CRC faults using exact NX-OS commands.\n' +
        'Challenging Objection: If average interface bandwidth is only 25%, why would we ever suspect microburst buffer exhaustion or need deep-buffer `-R` line cards?',
      answer:
        'B1–B2 Summary: A link can stay `up/up` while dirty fiber, weak optical power, or wrong FEC settings cause bit errors. Also, 5-minute SNMP averages hide sub-second microbursts that fill switch buffers and drop packets.\n' +
        'Senior Detail: Separate L1 optics from L2/ASIC congestion cleanly: (1) For L1, check `show interface Eth1/x transceiver details` (Tx/Rx dBm margin, temp), `show interface Eth1/x counters errors` (FCS/CRC, symbol/PCS), and `show interface Eth1/x` operational FEC (`Clause 108 RS-FEC` vs `Clause 74 FC-FEC` vs `off` — mismatch drops link or spikes errors). (2) For Cloud Scale ASIC microbursts (~40 MB shared buffer on FX/FX2/FX3), 100G→25G fan-in or synchronized storage bursts overflow egress queues in milliseconds despite low 5-min averages; verify with `show queuing interface Eth1/x` and `show hardware internal buffer info` (or AFD/DPP watermarks).\n' +
        'Common Mistakes: Trusting `up/up` status or 5-min SNMP graphs blindly; forgetting fiber ferrule cleaning; ignoring Cloud Scale shared-buffer vs `-R` deep-buffer boundaries.\n' +
        'Senior Evaluation Rubric: 1 pt for `up/up` != healthy L1 explanation, 1 pt for FEC clause mismatch diagnostics, 1 pt for microbursts vs SNMP averaging, 1 pt for exact DOM/error/queuing CLI verification.'
    },
    {
      title: 'Співбесіда 95 · Cloud Scale ASIC, буфери, оптика, FEC і діагностика L1',
      roleTarget: 'Спеціаліст з обладнання та фізичного рівня ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-hw-cloudscale-asic-forwarding',
        'nx5d2a-hw-buffers-microbursts-afd',
        'nx5d2a-opt-fec-rs-fc',
        'nx5d2a-opt-l1-troubleshooting'
      ],
      brief:
        'Вступне питання: Чому оптичний лінк `25G` або `100G` може показувати `connected` (`up/up`), але тихо псувати пропускну здатність TCP чи губити кадри сховища?\n' +
        'Практичний сценарій: Після встановлення нової оптики `25GBASE-SR` один сервер фіксує періодичні дропи при 5-хвилинному завантаженні SNMP лише ~25%, а інший новий лінк `25G` взагалі не піднімається до зміни FEC.\n' +
        'Уточнення: Як чітко розмежувати переповнення буфера мікроберстами та помилки L1 (FEC/PCS/CRC) за допомогою команд NX-OS?\n' +
        'Гостре заперечення: Якщо середнє завантаження порту всього 25%, навіщо взагалі підозрювати переповнення буфера чи глибокобуферні карти `-R`?',
      answer:
        'B1–B2 Відповідь: Лінк може бути `up/up`, але брудний конектор, слабкий сигнал чи неправильний FEC викликають бітові помилки. Крім того, 5-хвилинне усереднення SNMP приховує мілісекундні мікроберсти, які переповнюють буфери комутатора.\n' +
        'Старший рівень: Розділяйте L1 та перевантаження ASIC: (1) Для L1 дивіться `show interface Eth1/x transceiver details` (рівень Tx/Rx dBm), `show interface Eth1/x counters errors` (FCS/CRC, PCS) і фактичний FEC (`Clause 108 RS-FEC` проти `Clause 74 FC-FEC` проти `off`). (2) Для мікроберстів у спільному буфері ~40 МБ Cloud Scale (`FX/FX2/FX3`) вхід 100G→25G заповнює черги за мілісекунди попри низький середній SNMP; перевіряйте `show queuing interface Eth1/x` і `show hardware internal buffer info` (AFD/DPP).\n' +
        'Типові помилки: Сліпа довіра до `up/up` і 5-хвилинних графіків SNMP; пропуск чищення оптики; ігнорування різниці між Cloud Scale і глибокобуферними `-R`.\n' +
        'Критерії оцінювання: 1 бал за `up/up` != справний L1, 1 бал за діагностику FEC, 1 бал за мікроберсти проти SNMP, 1 бал за точні команди DOM/errors/queuing.'
    },
    {
      title: 'Panel 95 · Cloud Scale ASIC, bufory, optyka, FEC i diagnostyka L1',
      roleTarget: 'Specjalista ds. sprzętu i warstwy fizycznej Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-hw-cloudscale-asic-forwarding',
        'nx5d2a-hw-buffers-microbursts-afd',
        'nx5d2a-opt-fec-rs-fc',
        'nx5d2a-opt-l1-troubleshooting'
      ],
      brief:
        'Pytanie otwierające: Dlaczego łącze optyczne `25G` lub `100G` może pokazywać status `connected` (`up/up`), a mimo to po cichu niszczyć wydajność TCP lub gubić ramki storage?\n' +
        'Scenariusz praktyczny: Po montażu nowych wkładek `25GBASE-SR` jeden serwer notuje okresowe straty przy 5-minutowym użyciu SNMP na poziomie ~25%, a inne nowe łącze `25G` w ogóle nie wstaje do czasu zmiany FEC.\n' +
        'Pytanie uzupełniające: Jak precyzyjnie oddzielić dropy bufora od mikroimpulsów od błędów warstwy fizycznej FEC/PCS/CRC w NX-OS?\n' +
        'Trudna obiekcja: Skoro średnie obciążenie łącza to tylko 25%, po co w ogóle podejrzewać przepełnienie bufora albo karty głębokobuforowe `-R`?',
      answer:
        'B1–B2 Podsumowanie: Łącze może mieć status `up/up`, podczas gdy brudne złącze, słaba moc optyczna lub zły tryb FEC powodują błędy bitowe. Ponadto 5-minutowe średnie SNMP ukrywają milisekundowe mikroimpulsy przepełniające bufor.\n' +
        'Szczegóły Senior: Oddziel L1 od przeciążenia ASIC: (1) Dla L1 sprawdź `show interface Eth1/x transceiver details` (margines dBm Tx/Rx, temp.), `show interface Eth1/x counters errors` (FCS/CRC, PCS) oraz aktywny FEC (`Clause 108 RS-FEC` vs `Clause 74 FC-FEC` vs `off`). (2) Dla mikroimpulsów w współdzielonym buforze ~40 MB Cloud Scale (`FX/FX2/FX3`) zbieżność 100G→25G przepełnia kolejki w milisekundach mimo niskiej średniej SNMP; weryfikuj przez `show queuing interface Eth1/x` oraz `show hardware internal buffer info` (AFD/DPP).\n' +
        'Typowe błędy: Ślepa wiara w `up/up` i wykresy 5-minutowe SNMP; pomijanie czyszczenia złączy światłowodowych; ignorowanie różnic między Cloud Scale a głębokim buforem `-R`.\n' +
        'Kryteria oceny: 1 pkt za `up/up` != zdrowe L1, 1 pkt za diagnostykę niezgodności FEC, 1 pkt za mikroimpulsy vs SNMP, 1 pkt za komendy DOM/errors/queuing.'
    }
  );

  // #96: Production incident management
  regPanel(
    {
      id: 'nexus-panel-96',
      title: 'Panel 96 · Production Incident Management, GIR Maintenance & Blameless RCA',
      roleTarget: 'Principal Data Center Incident Commander',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-ops-prod-health-checks',
        'nx5d2a-ops-vpc-maint-gir',
        'nx5d2a-ops-congestion-perf-tshoot',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Opening Question: During a live P1 outage right after a vPC leaf maintenance window, the CTO asks for root cause immediately while 40% of ERP transactions are failing. What is your command priority?\n' +
        'Practical Scenario: A switch was brought back from maintenance without verifying `show vpc` and `show queuing` / CoPP posture; now hosts attached to it experience intermittent timeouts and high latency.\n' +
        'Follow-up: Walk through your multi-plane health triage (`L1` → `L2/vPC` → `L3` → `ASIC/CoPP`) and how GIR (`system mode maintenance`) prevents this during future changes.\n' +
        'Challenging Objection: Why spend time writing a blameless RCA and automated pre/post diff checks when the engineer who made the typo already promised to be more careful?',
      answer:
        'B1–B2 Summary: First priority in a P1 is restoring service—usually by isolating or rolling back the recent change—before deep root-cause debugging. Afterward, a blameless RCA builds automated checks so the same mistake cannot happen again.\n' +
        'Senior Detail: Declare blast radius, assign comms vs technical lead, and restore service immediately (e.g., engage GIR `system mode maintenance` to drain the suspect leaf cleanly onto its healthy vPC peer, or rollback `checkpoint`). Once stable, run multi-plane triage: L1 DOM/CRC, `show vpc` + consistency parameters, `show ip route`/`bgp summary`, and `show policy-map interface control-plane` (CoPP drops) + `show queuing interface`. A blameless RCA turns human slips into systemic guardrails (pre/post automated `show tech` diffs, mandatory GIR templates, explicit abort timers).\n' +
        'Common Mistakes: Debugging live for 45 minutes while production bleeds instead of draining/rolling back; blaming individuals in RCA instead of fixing missing guardrails.\n' +
        'Senior Evaluation Rubric: 1 pt for restore-first P1 discipline, 1 pt for multi-plane Nexus triage, 1 pt for GIR drain isolation, 1 pt for systemic blameless RCA guardrails.'
    },
    {
      title: 'Співбесіда 96 · Керування інцидентами в продакшні, GIR і беззвинувачувальний RCA',
      roleTarget: 'Головний керівник інцидентів ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-ops-prod-health-checks',
        'nx5d2a-ops-vpc-maint-gir',
        'nx5d2a-ops-congestion-perf-tshoot',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Вступне питання: Під час живого інциденту P1 одразу після обслуговування vPC-вузла CTO вимагає негайно назвати першопричину, поки 40% транзакцій ERP падають. Який ваш пріоритет дій?\n' +
        'Практичний сценарій: Комутатор повернули з обслуговування без перевірки `show vpc`, черг `show queuing` і CoPP; тепер підключені хости ловлять періодичні таймаути.\n' +
        'Уточнення: Опишіть багаторівневу діагностику (`L1` → `L2/vPC` → `L3` → `ASIC/CoPP`) та як GIR (`system mode maintenance`) запобігає цьому.\n' +
        'Гостре заперечення: Навіщо витрачати час на беззвинувачувальний RCA і автоматизовані перевірки, якщо інженер, який помилився, пообіцяв бути уважнішим?',
      answer:
        'B1–B2 Відповідь: Головний пріоритет при P1 — спочатку відновити сервіс через ізоляцію чи відкат останньої зміни, а вже потім шукати глибоку причину. Беззвинувачувальний RCA потрібен, щоб додати автоматичні запобіжники проти повторення помилки.\n' +
        'Старший рівень: Оцініть масштаб, розділіть ролі комунікації та діагностики і негайно виведіть підозрілий вузол через GIR (`system mode maintenance`) на справного vPC-партнера або виконайте відкат `checkpoint`. Далі перевірте площини: L1 DOM/CRC, `show vpc` + параметри узгодженості, `show ip route`/`bgp summary`, а також `show policy-map interface control-plane` (дропи CoPP) і `show queuing`. Результат RCA — системні барʼєри (pre/post diff скрипти, обовʼязкові шаблони GIR, чіткі таймери зупинки).\n' +
        'Типові помилки: Довгий пошук причини на живому продакшні замість дренажу/відкату; пошук винного в RCA замість усунення прогалини в процесі.\n' +
        'Критерії оцінювання: 1 бал за пріоритет відновлення сервісу, 1 бал за багаторівневу діагностику, 1 бал за дренаж GIR, 1 бал за системні запобіжники в RCA.'
    },
    {
      title: 'Panel 96 · Zarządzanie incydentami produkcyjnymi, GIR i bezwinowe RCA',
      roleTarget: 'Główny dowódca incydentów Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-ops-prod-health-checks',
        'nx5d2a-ops-vpc-maint-gir',
        'nx5d2a-ops-congestion-perf-tshoot',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Pytanie otwierające: Podczas awarii P1 tuż po oknie serwisowym węzła vPC, CTO natychmiast żąda wskazania przyczyny źródłowej, podczas gdy 40% transakcji ERP zawodzi. Jaki jest Twój priorytet?\n' +
        'Scenariusz praktyczny: Przełącznik przywrócono po serwisie bez weryfikacji `show vpc`, kolejek `show queuing` i CoPP; podpięte hosty notują teraz okresowe przerwy.\n' +
        'Pytanie uzupełniające: Przedstaw wielowarstwową diagnostykę (`L1` → `L2/vPC` → `L3` → `ASIC/CoPP`) oraz rolę GIR (`system mode maintenance`) w zapobieganiu takim zdarzeniom.\n' +
        'Trudna obiekcja: Po co pisać bezwinowe RCA i budować automatyczne kontrole diff, skoro inżynier, który popełnił literówkę, obiecał bardziej uważać?',
      answer:
        'B1–B2 Podsumowanie: W awarii P1 priorytetem jest przywrócenie usługi — przez izolację węzła lub wycofanie ostatniej zmiany — przed głęboką analizą przyczyny. Bezwinowe RCA tworzy automatyczne zabezpieczenia, aby błąd ludzki nie powtórzył się w przyszłości.\n' +
        'Szczegóły Senior: Określ zasięg awarii, rozdziel komunikację od diagnostyki i natychmiast opróżnij podejrzany przełącznik przez GIR (`system mode maintenance`) na zdrowego partnera vPC lub cofnij `checkpoint`. Po stabilizacji zbadaj warstwy: L1 DOM/CRC, `show vpc` + spójność, `show ip route`/`bgp summary`, a także `show policy-map interface control-plane` (CoPP) i `show queuing`. Wniosek z RCA to zabezpieczenia systemowe (automatyczne porównania pre/post, szablony GIR, progi przerwania).\n' +
        'Typowe błędy: Analiza na żywym organizmie przez 45 minut zamiast szybkiego wycofania; szukanie winnego zamiast naprawy procesu.\n' +
        'Kryteria oceny: 1 pkt za priorytet przywrócenia usługi, 1 pkt za diagnostykę wielowarstwową, 1 pkt za izolację GIR, 1 pkt za zabezpieczenia systemowe w RCA.'
    }
  );

  // #97: Architecture whiteboarding
  regPanel(
    {
      id: 'nexus-panel-97',
      title: 'Panel 97 · Data Center Architecture Whiteboarding (Clos, Oversubscription & L2/L3 Boundaries)',
      roleTarget: 'Principal Data Center Network Architect',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-spine-leaf-clos',
        'nx5d2a-arch-oversubscription-math',
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'nx5d2a-arch-enterprise-sizing'
      ],
      brief:
        'Opening Question: Whiteboard a 4-rack, 144-server (`25G` dual-homed) Nexus 9000 Spine-Leaf topology at `<= 3:1` oversubscription—where do you draw the L2 vs L3 boundary and why?\n' +
        'Practical Scenario: A legacy architect wants to place an L2 spanning-tree core across all 4 racks to support one application that claims it needs "any server on any VLAN anywhere", while another team asks for a 4-post Spine-Leaf Clos.\n' +
        'Follow-up: Show the exact leaf uplink count math (`100G` links to `N` spines) and justify where Border Leaves sit.\n' +
        'Challenging Objection: Isn’t Spine-Leaf Clos overkill for a 4-rack enterprise DC compared to a simple 2-switch collapsed core?',
      answer:
        'B1–B2 Summary: In a Spine-Leaf Clos fabric, every leaf connects equally to every spine so traffic always takes at most two hops with predictable latency. We keep Layer 2 inside each leaf pair (or EVPN overlay) and keep the spine-leaf fabric strictly Layer 3, sizing 100G uplinks to stay below 3:1 oversubscription.\n' +
        'Senior Detail: Math check: 144 servers / 4 racks = 36 servers/rack × 25G per leaf (`900 Gbps` access per leaf; or 48×25G = `1.2 Tbps` max). With `4×100G` (`400 Gbps`) uplinks across 2 or 4 Spines, oversubscription is `900/400 = 2.25:1` (`<= 3:1`). Terminate L2/HSRP locally at each vPC leaf pair (or migrate to VXLAN EVPN if cross-rack L2 mobility is truly mandatory—never stretch STP across racks!). Terminate north-south firewalls/WAN at dedicated Border Leaves so Spines remain pure high-speed L3 packet forwarders. For 4 racks today, a 2-leaf collapsed vPC core works ONLY if port count fits and zero growth is expected; Clos wins as soon as rack count or east-west scale grows.\n' +
        'Common Mistakes: Connecting servers or firewalls directly to Spines; letting STP stretch across racks; miscalculating per-leaf vs aggregate oversubscription.\n' +
        'Senior Evaluation Rubric: 1 pt for exact Clos uplink math, 1 pt for L2/L3 boundary containment, 1 pt for clean Border Leaf placement, 1 pt for honest small-DC collapsed-core vs Clos trade-off.'
    },
    {
      title: 'Співбесіда 97 · Архітектурна дошка ЦОД (Clos, перепідписка та межі L2/L3)',
      roleTarget: 'Головний архітектор мереж ЦОД',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-spine-leaf-clos',
        'nx5d2a-arch-oversubscription-math',
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'nx5d2a-arch-enterprise-sizing'
      ],
      brief:
        'Вступне питання: Спроєктуйте на дошці топологію Nexus 9000 Spine-Leaf для 4 стійок і 144 серверів (`25G` двоплечові) з перепідпискою `<= 3:1` — де проходить межа L2/L3 і чому?\n' +
        'Практичний сценарій: Старий архітектор хоче розтягнути L2 STP-ядро на всі 4 стійки заради однієї програми, тоді як інша команда вимагає фабрику Spine-Leaf Clos.\n' +
        'Уточнення: Покажіть точну математику аплінків `100G` до `N` Spine і обґрунтуйте розміщення Border Leaf.\n' +
        'Гостре заперечення: Хіба Spine-Leaf Clos не є надмірним для малого ЦОД на 4 стійки порівняно зі звичайним згорнутим ядром на 2 комутатори?',
      answer:
        'B1–B2 Відповідь: У фабриці Spine-Leaf кожен Leaf однаково підʼєднаний до кожного Spine, тому затримка завжди передбачувана. L2 залишаємо всередині пари Leaf (або в EVPN), а між Leaf і Spine будуємо чистий L3, підбираючи аплінки 100G для перепідписки нижче 3:1.\n' +
        'Старший рівень: Розрахунок: 144 сервери / 4 стійки = 36 серверів × 25G на Leaf (`900 Гбіт/с` доступу на Leaf). За `4×100G` (`400 Гбіт/с`) аплінків до 2 або 4 Spine перепідписка становить `900/400 = 2.25:1` (`<= 3:1`). L2/HSRP тримаємо локально на кожній парі Leaf vPC (або VXLAN EVPN за реальної потреби мобільності, але без розтягнутого STP!). Фаєрволи/WAN виносимо на Border Leaf, лишаючи Spine чистими L3-комутаторами. Згорнуте ядро з 2 комутаторів прийнятне лише за фіксованого малого масштабу без росту.\n' +
        'Типові помилки: Підключення серверів чи фаєрволів напряму в Spine; розтягування STP між стійками; помилки в математиці перепідписки.\n' +
        'Критерії оцінювання: 1 бал за точну математику аплінків Clos, 1 бал за межу L2/L3, 1 бал за Border Leaf, 1 бал за чесне порівняння зі згорнутим ядром.'
    },
    {
      title: 'Panel 97 · Projektowanie architektury DC na tablicy (Clos, nadsubskrypcja i granice L2/L3)',
      roleTarget: 'Główny architekt sieci Data Center',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-spine-leaf-clos',
        'nx5d2a-arch-oversubscription-math',
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'nx5d2a-arch-enterprise-sizing'
      ],
      brief:
        'Pytanie otwierające: Rozrysuj na tablicy topologię Nexus 9000 Spine-Leaf dla 4 szaf i 144 serwerów (`25G` dual-homed) z nadsubskrypcją `<= 3:1` — gdzie stawiasz granicę L2/L3 i dlaczego?\n' +
        'Scenariusz praktyczny: Tradycyjny architekt chce rozciągnąć rdzeń L2 STP na wszystkie 4 szafy dla jednej aplikacji, podczas gdy inny zespół naciska na architekturę Spine-Leaf Clos.\n' +
        'Pytanie uzupełniające: Pokaż dokładne wyliczenie uplinków `100G` do `N` Spine i uzasadnij umiejscowienie Border Leaf.\n' +
        'Trudna obiekcja: Czy Spine-Leaf Clos nie jest przerostem formy nad treścią dla 4-szafowego DC wobec prostego rdzenia z 2 przełączników?',
      answer:
        'B1–B2 Podsumowanie: W fabryce Spine-Leaf każdy Leaf łączy się równomiernie z każdym Spine, co daje przewidywalną liczbę przeskoków i opóźnienie. L2 zamykamy w parze Leaf (lub w EVPN), a warstwę między Leaf i Spine budujemy jako czyste L3 z nadsubskrypcją poniżej 3:1.\n' +
        'Szczegóły Senior: Matematyka: 144 serwery / 4 szafy = 36 serwerów × 25G na Leaf (`900 Gb/s` dostępu na Leaf). Przy `4×100G` (`400 Gb/s`) uplinków do 2 lub 4 Spine nadsubskrypcja wynosi `900/400 = 2.25:1` (`<= 3:1`). L2/HSRP trzymamy lokalnie na parach Leaf vPC (ewentualnie VXLAN EVPN przy realnym wymogu mobilności, nigdy rozciągnięty STP!). Zapory/WAN podłączamy do Border Leaf, zostawiając Spine jako czyste routery L3. Rdzeń zwinięty z 2 przełączników ma sens tylko przy sztywnym małym rozmiarze bez planu rozbudowy.\n' +
        'Typowe błędy: Podpinanie serwerów lub zapór bezpośrednio do Spine; rozciąganie STP między szafami; błędne wyliczenia nadsubskrypcji.\n' +
        'Kryteria oceny: 1 pkt za matematykę uplinków Clos, 1 pkt za granicę L2/L3, 1 pkt za Border Leaf, 1 pkt za uczciwe porównanie ze zwiniętym rdzeniem.'
    }
  );

  // #98: Senior Data Center Engineer final interview (cross-domain)
  regPanel(
    {
      id: 'nexus-panel-98',
      title: 'Panel 98 · Senior Data Center Engineer Final Cross-Domain Board',
      roleTarget: 'Senior Data Center Network Engineer (Final Cross-Domain Board)',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'nx5d2a-hw-tcam-tables-resource-limits',
        'nx5d2a-vpc-peer-gateway',
        'nx5d2a-ops-upgrade-planning'
      ],
      brief:
        'Opening Question: You inherit a dual-Nexus 93180YC-FX3 vPC pod hosting NAS storage, firewalls, and 50 VMs. Users report intermittent drops on NAS replies, TCAM alerts in syslog, and an overdue NX-OS PSIRT upgrade.\n' +
        'Practical Scenario: Walk the hiring board end-to-end through: (1) fixing asymmetric NAS drops (`peer-gateway`), (2) preventing silent TCAM exhaustion (`show hardware access-list tcam region`), and (3) executing a zero-outage 64-bit NX-OS upgrade within a strict maintenance window.\n' +
        'Follow-up: Which single pre-flight command catches reload-required TCAM or ISSU surprises BEFORE your change window opens?\n' +
        'Challenging Objection: If management gives you only 45 minutes total for both peers and refuses to allow GIR drain testing first, do you proceed?',
      answer:
        'B1–B2 Summary: First I enable `peer-gateway` so NAS traffic returning to a physical router MAC does not drop across the vPC Peer-Link. Next I audit TCAM limits before pushing new ACLs, and upgrade NX-OS one switch at a time using `install all impact` checks and GIR. If 45 minutes is unsafe for both peers and rollback, I honestly escalate and split the upgrade into two safe windows.\n' +
        'Senior Detail: (1) `peer-gateway` lets each vPC peer intercept L3 packets destined to the OTHER peer’s physical router MAC locally instead of traversing the Peer-Link and hitting vPC loop-avoidance drops (`peer-gateway exclude-vlan` for special FHRP-sensitive VLANs). (2) Audit `show hardware access-list tcam region` and `system routing template` upfront because TCAM carving or template shifts require reloads and exhausting ACL/ARP TCAM punts/drops flows silently. (3) Run `show install all impact nxos bootflash:<image>` + `checkpoint` + SHA-512 verification beforehand; upgrade Secondary first via GIR, verify `delay restore` + `show vpc` stability for 15 min, then Primary. Reject unsafe 45-min dual-peer windows transparently with quantified risk.\n' +
        'Common Mistakes: Enabling `peer-gateway` without understanding loop-avoidance; ignoring `show install all impact` reload warnings; bowing to impossible maintenance timelines without rollback margin.\n' +
        'Senior Evaluation Rubric: 1 pt for `peer-gateway` packet walk, 1 pt for TCAM/template reload awareness, 1 pt for `show install all impact` + sequential GIR upgrade, 1 pt for executive pushback on unsafe 45-min window.'
    },
    {
      title: 'Співбесіда 98 · Фінальна міждисциплінарна рада Senior Data Center Engineer',
      roleTarget: 'Старший мережевий інженер ЦОД (фінальна рада)',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'nx5d2a-hw-tcam-tables-resource-limits',
        'nx5d2a-vpc-peer-gateway',
        'nx5d2a-ops-upgrade-planning'
      ],
      brief:
        'Вступне питання: Ви приймаєте пару Nexus 93180YC-FX3 vPC зі сховищем NAS, фаєрволами й 50 ВМ. Користувачі скаржаться на переривання відповідей NAS, у syslog є попередження TCAM, а термін оновлення PSIRT NX-OS вже сплив.\n' +
        'Практичний сценарій: Проведіть комісію від початку до кінця через: (1) усунення асиметричних дропів NAS (`peer-gateway`), (2) запобігання вичерпанню TCAM (`show hardware access-list tcam region`) та (3) безперебійне оновлення 64-бітної NX-OS у жорстке вікно.\n' +
        'Уточнення: Яка команда до початку вікна показує приховані вимоги перезавантаження для TCAM або неможливість ISSU?\n' +
        'Гостре заперечення: Якщо керівництво дає лише 45 хвилин на ОБОХ партнерів vPC і забороняє попередній тест GIR, чи ви будете починати роботи?',
      answer:
        'B1–B2 Відповідь: Спочатку я ввімкну `peer-gateway`, щоб відповіді NAS на фізичний MAC маршрутизатора не губилися через Peer-Link. Потім перевірю ліміти TCAM до додавання ACL і оновлюватиму NX-OS по одному комутатору через `install all impact` і GIR. Якщо 45 хвилин не вистачає на безпечне оновлення обох вузлів і відкат, я чесно ескалую ризик і розділю роботи на два вікна.\n' +
        'Старший рівень: (1) `peer-gateway` дозволяє кожному вузлу vPC локально обробляти L3-кадри на фізичний MAC сусіда без переходу через Peer-Link і спрацювання правила петель vPC. (2) Перевіряйте `show hardware access-list tcam region` завчасно, бо перерозподіл TCAM вимагає перезавантаження, а переповнення викликає тихі дропи чи punt у CPU. (3) Перед вікном запускайте `show install all impact nxos bootflash:<image>`, звіряйте SHA-512 і знімайте `checkpoint`; оновлюйте спочатку Secondary через GIR і лише після 15 хв стабільності `delay restore` — Primary. Відмовляйтеся від небезпечного 45-хвилинного вікна з чіткою аргументацією ризику.\n' +
        'Типові помилки: Механічне ввімкнення `peer-gateway` без розуміння механіки; пропуск `show install all impact`; погодження на нереалістичне вікно без часу на відкат.\n' +
        'Критерії оцінювання: 1 бал за `peer-gateway`, 1 бал за TCAM і reload-умови, 1 бал за `show install all impact` + GIR, 1 бал за професійну аргументовану відмову від небезпечного вікна.'
    },
    {
      title: 'Panel 98 · Finałowa komisja międzyobszarowa Senior Data Center Engineer',
      roleTarget: 'Starszy inżynier sieci Data Center (komisja końcowa)',
      totalDurationMin: 11,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'nx5d2a-hw-tcam-tables-resource-limits',
        'nx5d2a-vpc-peer-gateway',
        'nx5d2a-ops-upgrade-planning'
      ],
      brief:
        'Pytanie otwierające: Przejmujesz pod z parą Nexus 93180YC-FX3 vPC obsługujący macierz NAS, zapory i 50 VM. Użytkownicy zgłaszają okresowe zrywy odpowiedzi NAS, w syslogu widać alarmy TCAM, a aktualizacja PSIRT NX-OS jest opóźniona.\n' +
        'Scenariusz praktyczny: Przeprowadź komisję przez: (1) usunięcie asymetrycznych dropów NAS (`peer-gateway`), (2) ochronę przed wyczerpaniem TCAM (`show hardware access-list tcam region`) oraz (3) bezprzerwową aktualizację 64-bitowego NX-OS w wąskim oknie serwisowym.\n' +
        'Pytanie uzupełniające: Która pojedyncza komenda przed oknem zmian wykrywa ukryte wymagania restartu dla TCAM lub brak ISSU?\n' +
        'Trudna obiekcja: Jeśli zarząd daje Ci tylko 45 minut łącznie na oba węzły vPC i zabrania wcześniejszego testu GIR, czy przystępujesz do prac?',
      answer:
        'B1–B2 Podsumowanie: Najpierw włączam `peer-gateway`, aby odpowiedzi NAS kierowane na fizyczny MAC routera nie przepadały na Peer-Linku. Następnie sprawdzam limity TCAM przed nowymi ACL i aktualizuję NX-OS po jednym przełączniku z użyciem `install all impact` i GIR. Jeśli 45 minut nie pozwala na bezpieczną aktualizację obu węzłów i wycofanie, otwarcie eskaluję ryzyko i dzielę zmianę na dwa okna.\n' +
        'Szczegóły Senior: (1) `peer-gateway` pozwala każdemu partnerowi vPC lokalnie obsłużyć pakiety L3 na fizyczny MAC drugiego węzła bez przejścia przez Peer-Link i blokady reguły pętli vPC. (2) Weryfikuj `show hardware access-list tcam region` zawczasu, bo zmiana podziału TCAM wymaga restartu, a przepełnienie wywołuje ciche odrzucenia lub obciążenie CPU. (3) Przed oknem uruchom `show install all impact nxos bootflash:<image>`, sprawdź SHA-512 i zapisz `checkpoint`; aktualizuj najpierw Secondary przez GIR i dopiero po 15 min stabilności po `delay restore` przejdź do Primary. Odrzucaj niebezpieczne 45-minutowe okna, przedstawiając konkretne ryzyko biznesowe.\n' +
        'Typowe błędy: Włączanie `peer-gateway` bez znajomości przyczyny; pomijanie `show install all impact`; zgoda na nierealny harmonogram bez rezerwy na wycofanie.\n' +
        'Kryteria oceny: 1 pkt za logikę `peer-gateway`, 1 pkt za świadomość TCAM/restartu, 1 pkt za `show install all impact` + GIR, 1 pkt za rzeczowy sprzeciw wobec niebezpiecznego okna.'
    }
  );
})();
