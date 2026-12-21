/**
 * Wave 5D.2C — EVPN Multi-Site, DCI, Nexus Dashboard & NDFC Masterclass Projects
 * Architecture Assignments (#63–#72), Migration Projects (#25–#32), & Interview Panels (#111–#122)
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
  // ARCHITECTURE ASSIGNMENTS #63–#72
  // =========================================================================

  // #63: Two-Site Enterprise Data Center (DC-ALPHA <-> DC-BETA)
  regArch(
    {
      id: 'arch-ms-two-site-dc',
      title: 'Capstone 63: Two-Site Enterprise Data Center EVPN Multi-Site (`DC-ALPHA` ↔ `DC-BETA`)',
      roleFocus: 'Principal Data Center Architect · EVPN Multi-Site BGW Anycast VIP, ISN Underlay, Failure Domains & DCI Sizing',
      businessDrivers:
        'Interconnect EuroForge primary (`DC-ALPHA`, Frankfurt, Site-ID `65101`, 16 leaves) and partner (`DC-BETA`, Munich, Site-ID `65102`, 12 leaves) EVPN-VXLAN fabrics separated by 45 km (~1.2 ms RTT) to support cross-site workload mobility and L3 inter-site routing without merging both fabrics into one STP/BUM blast domain.',
      requirements: [
        'Multi-Site Architecture & Alternative Evaluation: Compare (a) stretched single-fabric spines across DCI, (b) legacy OTV/vPC L2 DCI, and (c) NX-OS EVPN Multi-Site with dedicated Border Gateways (`BGW`) + Inter-Site Network (`ISN`). Justify EVPN Multi-Site for independent site control planes, localized BUM replication, and clean fault isolation.',
        'BGW & ISN Control/Data Plane Addressing: Assign distinct `Site-ID` (`65101` / `65102`), site-local `Loopback0` (BGP RID) and `Loopback1` (site-internal VTEP), plus `Loopback100` (`multisite border-gateway` Anycast VIP shared across each site\'s BGW pair) and dedicated `ISN` routers (`AS 65199`) running eBGP IPv4 + eBGP EVPN (`next-hop-unchanged`) without acting as VTEPs.',
        'DCI Capacity, MTU & Tracking Hygiene: Size 2×100G links per BGW to dual ISN routers (400G site DCI; 200G surviving under N-1 ISN/DCI failure for 120G peak cross-site traffic), enforce `mtu 9216` end-to-end across BGW–ISN–BGW, and configure both `evpn multisite fabric-tracking` and `evpn multisite dci-tracking` with `delay-restore 300`.',
        'Prechecks, Abort Criteria & Rollback Boundary: Define deterministic pre-flight optical/MTU checks, single-VNI pilot verification, hard abort thresholds, and `checkpoint` rollback scope.'
      ],
      constraints: [
        'Zero Cross-Site Fabric Underlay Extension: Site-internal OSPF/iBGP EVPN sessions must NEVER cross the ISN; BGWs terminate site-internal EVPN and re-originate Multi-Site EVPN routes with `Loopback100` VIP next-hop.',
        'No Spine VTEP or ISN VTEP: `ISN-RTR-01/02` are pure IP transit + eBGP EVPN route-servers (`retain route-target all`), never instantiating `nve1`.',
        'Evidence Honesty: All ECMP throughput, RTT, and failover figures are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Two-Site EVPN Multi-Site HLD + Alternative DCI Trade-Off Matrix.',
        'Site-ID, Loopback0/1/100, `/31` ISN Link, L2VNI/L3VNI, and RD/RT Allocation Table.',
        '4-Stage Rollout, Precheck/Abort Gate Sheet & Architecture Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'EVPN Multi-Site Separation vs Alternative DCI Models', weight: 25, expectation: 'Clearly contrasts stretched Clos/OTV vs Multi-Site BGW+ISN and keeps site underlays strictly isolated.' },
        { criterion: 'BGW Anycast VIP, PIP & Tracking Determinism', weight: 25, expectation: 'Separates `Loopback1` PIP from `Loopback100` Anycast VIP, configures `dci-tracking`/`fabric-tracking`, and prevents BUM duplication.' },
        { criterion: 'DCI Capacity Math, MTU 9216 & Failure Domains', weight: 25, expectation: 'Models N-1 ISN/BGW survival (200G >= 120G peak), verifies `9216` MTU overhead, and maps BGW/ISN/DCI failure domains.' },
        { criterion: 'Prechecks, Abort Gates, Rollback & Defense Qs', weight: 25, expectation: 'Supplies measurable `df-bit` prechecks, explicit abort triggers, `checkpoint` rollback limits, and crisp defense answers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy two Nexus 9336C-FX2 BGWs per site (`ALPHA-BGW-01/02` in `AS 65101`, `BETA-BGW-01/02` in `AS 65102`) connected via `/31` `mtu 9216` links to two dedicated `ISN-RTR-01/02` (`AS 65199`). Reject stretched single-fabric spines (which couple both DCs into one OSPF/BGP failure domain and saturate DCI with intra-site BUM). Each BGW terminates site-local iBGP EVPN (`Loopback0`) and `nve1` (`Loopback1` PIP + `Loopback100` Multi-Site Anycast VIP) and establishes `ebgp-multihop 5` EVPN peering across the ISN with `rewrite-evpn-rt-asn` (or matching RT policy) and `next-hop-unchanged` on ISN route servers. Enable `evpn multisite fabric-tracking` on spine uplinks and `dci-tracking` on ISN uplinks with `delay-restore 300` so an isolated BGW withdraws `Loopback100` cleanly without blackholing BUM or unicast.',
        addressingMatrix: [
          'Site IDs & ASNs: `DC-ALPHA` Site-ID `65101` (`AS 65101`), `DC-BETA` Site-ID `65102` (`AS 65102`), `ISN-CORE` (`AS 65199`)',
          'BGW Loopbacks: `ALPHA-BGW-01/02 Lo0` `10.250.1.21–22/32`, `Lo100` VIP `10.250.252.101/32`; `BETA-BGW-01/02 Lo0` `10.250.2.21–22/32`, `Lo100` VIP `10.250.252.102/32`',
          'ISN `/31` Underlay (`mtu 9216`, BFD `150ms×3`): `10.250.240.0/31`..`.14/31` (`4 × 100G` per site = 400G total; N-1 ISN/DCI failure leaves 200G >= 120G peak)',
          'Overlay VNIs: Stretched `VLAN 210 App` (`L2VNI 20210`), `VLAN 220 Web` (`L2VNI 20220`), `VRF-CORP` (`L3VNI 50001`), `VRF-MFG` (`L3VNI 50002`, L3-only Type-5 stretch)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `ping <remote_Lo100> source-interface loopback100 df-bit packet-size 9100` across all ISN paths; confirm `show evpn multisite dci-links` and `fabric-links` are UP; pilot `L2VNI 20210` with two synthetic VMs and verify `show bgp l2vpn evpn` shows BGW `Loopback100` VIP as next-hop.\n' +
          '2. Failover Acceptance Tests: Shut all DCI links on `ALPHA-BGW-01`; verify `dci-tracking` brings down `nve1` Multi-Site state on `BGW-01` and traffic shifts to `ALPHA-BGW-02` in <1s without duplicate BUM.\n' +
          '3. Abort Criteria & Rollback: Abort if `df-bit 9100` fails, both BGWs lose DF election or flood BUM loops, or cross-site loss exceeds 0.2% for >15s. Rollback via `checkpoint pre-msite` on BGWs (`<5 min`); note `evpn multisite border-gateway` removal drops active cross-site sessions.\n' +
          '4. Defense Questions: (a) Why must `Loopback100` VIP differ from site-local `Loopback1` VTEP? (b) How does NX-OS prevent BUM loops when two BGWs per site receive remote multicast/IR packets? (c) What happens if `dci-tracking` is omitted and a BGW loses all ISN uplinks?'
      }
    },
    {
      title: 'Проєкт 63: Двомайданчиковий корпоративний ЦОД на EVPN Multi-Site (`DC-ALPHA` ↔ `DC-BETA`)',
      roleFocus: 'Головний архітектор ЦОД · EVPN Multi-Site BGW Anycast VIP, ISN Underlay, домени відмов і розрахунок DCI',
      businessDrivers:
        'Зʼєднати основний (`DC-ALPHA`, Франкфурт, Site-ID `65101`, 16 leaf) і партнерський (`DC-BETA`, Мюнхен, Site-ID `65102`, 12 leaf) ЦОД EuroForge на відстані 45 км (~1.2 мс RTT) для міграції навантажень і L3-маршрутизації без обʼєднання обох фабрик в єдиний домен STP/BUM.',
      requirements: [
        'Архітектура Multi-Site та оцінка альтернатив: порівняти (a) розтягнуті Spine-комутатори через DCI, (b) застарілий L2 OTV/vPC DCI та (c) NX-OS EVPN Multi-Site з виділеними Border Gateway (`BGW`) + `ISN`. Обґрунтувати EVPN Multi-Site для ізоляції площин керування й локалізації BUM.',
        'Адресація BGW і ISN: призначити унікальні `Site-ID` (`65101`/`65102`), локальні `Loopback0` і `Loopback1`, а також `Loopback100` (`multisite border-gateway` Anycast VIP пари BGW) і окремі маршрутизатори `ISN` (`AS 65199`) з eBGP IPv4 + EVPN (`next-hop-unchanged`) без VTEP.',
        'Ємність DCI, MTU та tracking: розрахувати по 2×100G на BGW (400G на сайт; 200G при відмові N-1 проти 120G піку), забезпечити `mtu 9216` наскрізно і налаштувати `evpn multisite fabric-tracking` та `dci-tracking` з `delay-restore 300`.',
        'Передперевірки, критерії зупинки та межі відкату: визначити оптичні/MTU-перевірки, пілот на 1 VNI, пороги аварійної зупинки й межі відкату через `checkpoint`.'
      ],
      constraints: [
        'Жодного розширення локального underlay через ISN: внутрішні сесії OSPF/iBGP EVPN залишаються всередині сайту; BGW термінують локальний EVPN і переоголошують маршрути через `Loopback100` VIP.',
        'Без VTEP на Spine і ISN: `ISN-RTR-01/02` працюють лише як IP-транзит і eBGP EVPN route-server (`retain route-target all`) без `nve1`.',
        'Чесність доказів: усі показники ECMP, RTT і збіжності позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD-схема EVPN Multi-Site + матриця порівняння альтернатив DCI.',
        'Таблиця Site-ID, Loopback0/1/100, `/31` ISN, L2VNI/L3VNI та RD/RT.',
        '4-етапний план впровадження, передперевірки, ворота зупинки й захист архітектури.'
      ],
      gradingRubric: [
        { criterion: 'Порівняння EVPN Multi-Site з альтернативами DCI', weight: 25, expectation: 'Чітко обґрунтовує вибір BGW+ISN проти розтягнутого Clos/OTV і тримає локальні underlay ізольованими.' },
        { criterion: 'Anycast VIP, PIP і детермінізм BGW tracking', weight: 25, expectation: 'Розділяє `Loopback1` PIP і `Loopback100` Anycast VIP, налаштовує `dci-tracking`/`fabric-tracking` без дублювання BUM.' },
        { criterion: 'Математика DCI, MTU 9216 і домени відмов', weight: 25, expectation: 'Підтверджує виживання N-1 (200G >= 120G), перевіряє бюджет `9216` MTU і моделює відмови BGW/ISN/DCI.' },
        { criterion: 'Передперевірки, критерії зупинки, відкат і захист', weight: 25, expectation: 'Надає тести `df-bit`, чіткі тригери зупинки, межі `checkpoint` та точні відповіді захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути по 2 Nexus 9336C-FX2 BGW на майданчик (`ALPHA-BGW-01/02` у `AS 65101`, `BETA-BGW-01/02` у `AS 65102`), підключені `/31` `mtu 9216` до `ISN-RTR-01/02` (`AS 65199`). Відкинути розтягнуті Spine, щоб не зʼєднувати домени OSPF/BGP і не ганяти локальний BUM через DCI. На BGW термінується локальний iBGP EVPN (`Loopback0`) і `nve1` (`Loopback1` PIP + `Loopback100` Anycast VIP), а через ISN піднімається `ebgp-multihop 5` EVPN із `next-hop-unchanged`. Увімкнути `fabric-tracking`, `dci-tracking` і `delay-restore 300`, щоб ізольований BGW миттєво відкликав `Loopback100`.',
        addressingMatrix: [
          'Site-ID та ASN: `DC-ALPHA` Site-ID `65101` (`AS 65101`), `DC-BETA` Site-ID `65102` (`AS 65102`), `ISN-CORE` (`AS 65199`)',
          'Loopback-и BGW: `ALPHA-BGW-01/02 Lo0` `10.250.1.21–22/32`, `Lo100` VIP `10.250.252.101/32`; `BETA-BGW-01/02 Lo0` `10.250.2.21–22/32`, `Lo100` VIP `10.250.252.102/32`',
          'ISN `/31` (`mtu 9216`, BFD `150ms×3`): `10.250.240.0/31`..`.14/31` (`4 × 100G` на сайт = 400G; при N-1 лишається 200G >= 120G пік)',
          'Overlay VNI: розтягнуті `VLAN 210 App` (`L2VNI 20210`), `VLAN 220 Web` (`L2VNI 20220`), `VRF-CORP` (`L3VNI 50001`), `VRF-MFG` (`L3VNI 50002`, лише L3 Type-5)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: `ping <remote_Lo100> source-interface loopback100 df-bit packet-size 9100` на всіх шляхах ISN; перевірити `show evpn multisite dci-links`/`fabric-links`; протестувати `L2VNI 20210` із 2 тестовими ВМ і переконатися, що next-hop у `show bgp l2vpn evpn` — це `Loopback100` VIP.\n' +
          '2. Приймальні тести відмов: вимкнути всі DCI-лінки на `ALPHA-BGW-01` і підтвердити перемикання на `ALPHA-BGW-02` за <1с без дублювання BUM.\n' +
          '3. Критерії зупинки та відкат: зупинка при провалі `df-bit 9100`, петлі BUM або втраті >0.2% понад 15с. Відкат через `checkpoint pre-msite` на BGW (<5 хв); зняття `border-gateway` перериває міжсайтові сесії.\n' +
          '4. Питання захисту: (a) Чому `Loopback100` VIP окремий від `Loopback1`? (b) Як BGW запобігають петлям BUM між сайтами? (c) Що зламається без `dci-tracking` при втраті всіх ISN-лінків?'
      }
    },
    {
      title: 'Projekt 63: Dwuośrodkowe Data Center na EVPN Multi-Site (`DC-ALPHA` ↔ `DC-BETA`)',
      roleFocus: 'Główny Architekt Data Center · EVPN Multi-Site BGW Anycast VIP, ISN Underlay, domeny awarii i wymiarowanie DCI',
      businessDrivers:
        'Połącz podstawowe (`DC-ALPHA`, Frankfurt, Site-ID `65101`, 16 leafów) i partnerskie (`DC-BETA`, Monachium, Site-ID `65102`, 12 leafów) fabryki EVPN-VXLAN firmy EuroForge oddalone o 45 km (~1.2 ms RTT), aby umożliwić mobilność wybranych obciążeń i routing L3 bez łączenia obu fabryk w jedną domenę STP/BUM.',
      requirements: [
        'Architektura Multi-Site i ocena alternatyw: porównaj (a) rozciągnięte Spine po DCI, (b) starsze L2 OTV/vPC DCI oraz (c) NX-OS EVPN Multi-Site z dedykowanymi Border Gateway (`BGW`) + `ISN`. Uzasadnij EVPN Multi-Site niezależnością Control-Plane i lokalizacją BUM.',
        'Adresacja BGW i ISN: przypisz odrębne `Site-ID` (`65101`/`65102`), lokalne `Loopback0` i `Loopback1`, `Loopback100` (`multisite border-gateway` Anycast VIP pary BGW) oraz routery `ISN` (`AS 65199`) z eBGP IPv4 + EVPN (`next-hop-unchanged`) bez VTEP.',
        'Pojemność DCI, MTU i tracking: zwymiaruj 2×100G na BGW (400G na ośrodek; 200G przy awarii N-1 wobec szczytu 120G), wymuś `mtu 9216` end-to-end oraz skonfiguruj `evpn multisite fabric-tracking` i `dci-tracking` z `delay-restore 300`.',
        'Kontrole wstępne, kryteria przerwania i granice wycofania: określ testy optyki/MTU, pilotaż 1 VNI, twarde progi przerwania i zakres wycofania `checkpoint`.'
      ],
      constraints: [
        'Brak rozciągania lokalnego underlay przez ISN: wewnętrzne sesje OSPF/iBGP EVPN pozostają w ośrodku; BGW terminują lokalny EVPN i reoryginują trasy z `Loopback100` VIP.',
        'Brak VTEP na Spine i ISN: `ISN-RTR-01/02` pełnią wyłącznie rolę tranzytu IP i serwerów tras eBGP EVPN (`retain route-target all`) bez `nve1`.',
        'Uczciwość dowodów: wszystkie wartości ECMP, RTT i czasy przełączania to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram HLD EVPN Multi-Site + macierz wyboru DCI.',
        'Tabela Site-ID, Loopback0/1/100, `/31` ISN, L2VNI/L3VNI oraz RD/RT.',
        '4-etapowy plan wdrożenia, bramki precheck/abort oraz obrona architektury.'
      ],
      gradingRubric: [
        { criterion: 'Porównanie EVPN Multi-Site z alternatywami DCI', weight: 25, expectation: 'Rzetelnie porównuje rozciągnięty Clos/OTV z BGW+ISN i izoluje lokalne underlay.' },
        { criterion: 'Anycast VIP, PIP i determinizm BGW tracking', weight: 25, expectation: 'Rozdziela `Loopback1` PIP i `Loopback100` Anycast VIP, konfiguruje `dci-tracking`/`fabric-tracking` bez duplikacji BUM.' },
        { criterion: 'Matematyka DCI, MTU 9216 i domeny awarii', weight: 25, expectation: 'Dowodzi przeżycia N-1 (200G >= 120G), weryfikuje narzut `9216` MTU i mapuje domeny awarii BGW/ISN/DCI.' },
        { criterion: 'Prechecki, bramki przerwania, rollback i obrona', weight: 25, expectation: 'Dostarcza testy `df-bit`, jawne progi przerwania, ograniczenia `checkpoint` i zwięzłe odpowiedzi obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż po 2 Nexus 9336C-FX2 BGW na ośrodek (`ALPHA-BGW-01/02` w `AS 65101`, `BETA-BGW-01/02` w `AS 65102`) spięte łączami `/31` `mtu 9216` do `ISN-RTR-01/02` (`AS 65199`). Odrzuć rozciągnięte Spine, by nie łączyć domen OSPF/BGP i nie wysyłać wewnątrzsiteowego BUM w DCI. BGW terminuje lokalny iBGP EVPN (`Loopback0`) i `nve1` (`Loopback1` PIP + `Loopback100` Anycast VIP) oraz zestawia `ebgp-multihop 5` EVPN z `next-hop-unchanged` przez ISN. Włącz `fabric-tracking`, `dci-tracking` i `delay-restore 300`, by odizolowany BGW wycofał `Loopback100` bez czarnych dziur.',
        addressingMatrix: [
          'Site-ID i ASN: `DC-ALPHA` Site-ID `65101` (`AS 65101`), `DC-BETA` Site-ID `65102` (`AS 65102`), `ISN-CORE` (`AS 65199`)',
          'Loopbacki BGW: `ALPHA-BGW-01/02 Lo0` `10.250.1.21–22/32`, `Lo100` VIP `10.250.252.101/32`; `BETA-BGW-01/02 Lo0` `10.250.2.21–22/32`, `Lo100` VIP `10.250.252.102/32`',
          'Łącza `/31` ISN (`mtu 9216`, BFD `150ms×3`): `10.250.240.0/31`..`.14/31` (`4 × 100G` na ośrodek = 400G; po awarii N-1 zostaje 200G >= 120G szczyt)',
          'Overlay VNI: rozciągnięte `VLAN 210 App` (`L2VNI 20210`), `VLAN 220 Web` (`L2VNI 20220`), `VRF-CORP` (`L3VNI 50001`), `VRF-MFG` (`L3VNI 50002`, wyłącznie L3 Type-5)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck i pilotaż: `ping <remote_Lo100> source-interface loopback100 df-bit packet-size 9100` przez każdą ścieżkę ISN; sprawdź `show evpn multisite dci-links`/`fabric-links`; przetestuj `L2VNI 20210` z dwoma VM, potwierdzając next-hop `Loopback100` VIP w `show bgp l2vpn evpn`.\n' +
          '2. Testy awarii: wyłącz wszystkie łącza DCI na `ALPHA-BGW-01`; zweryfikuj przełączenie na `ALPHA-BGW-02` w <1s bez duplikacji BUM.\n' +
          '3. Przerwanie i wycofanie: przerwij przy błędzie `df-bit 9100`, pętli BUM lub stracie >0.2% przez >15s. Wycofanie przez `checkpoint pre-msite` na BGW (<5 min); usunięcie `border-gateway` przerywa sesje między ośrodkami.\n' +
          '4. Pytania obrony: (a) Czemu `Loopback100` VIP musi różnić się od `Loopback1`? (b) Jak NX-OS blokuje pętle BUM między dwoma parami BGW? (c) Co się stanie bez `dci-tracking` przy utracie wszystkich łącz ISN?'
      }
    }
  );

  // #64: Industrial Manufacturing ERP/OT Business Continuity
  regArch(
    {
      id: 'arch-ms-mfg-business-continuity',
      title: 'Capstone 64: Industrial Manufacturing ERP/OT Business Continuity Across Multi-Site Fabrics',
      roleFocus: 'Industrial Network Architect · Selective L2 vs L3 VNI Stretch, Purdue OT Isolation & Deterministic Failover',
      businessDrivers:
        'EuroForge operates three automated stamping plants connecting MES/Historian collectors and SAP ERP workloads across `DC-ALPHA` (Primary ERP/MES) and `DC-BETA` (Secondary MES/Historian + Plant Ingestion). Plant PLC/SCADA rings must NEVER share an L2 broadcast domain across sites, while one ERP cluster heartbeat tier requires bounded L2 mobility.',
      requirements: [
        'Selective L2/L3 Multi-Site Policy: Stretch ONLY `VLAN 215 ERP-Heartbeat` (`L2VNI 20215`) across BGWs (`multisite ingress-replication` opt-in), while keeping all OT/MES subnets (`VRF-OT-HIST` `L3VNI 50010`, `VRF-ERP` `L3VNI 50003`) strictly L3-routed via `EVPN Type-5`.',
        'Alternative Architecture Comparison: Evaluate full L2 stretch of plant DMZ VLANs vs L3-routed Type-5 + bounded L2 opt-in vs legacy SD-WAN-only interconnection; quantify broadcast/ARP blast-radius reduction.',
        'OT Security & QoS Protection: Enforce `storm-control` (broadcast/unknown-unicast `2.0%`), `arp suppress-cache` on stretched `L2VNI 20215`, and strict NGFW zone inspection between `VRF-OT-HIST` and `VRF-ERP` without cross-site firewall tromboning.',
        'Capacity Math, Failure Domains & Continuity Gates: Model 18 Gbps ERP DB replication + 4 Gbps OPC-UA/Historian streams on 2×100G DCI (`N-1` ISN leaves 100G), plus prechecks, abort criteria, and rollback.'
      ],
      constraints: [
        'Zero OT L2 Bridging: No PLC, HMI, or Purdue Level-2/3 VLAN may be enabled for `multisite` L2VNI extension.',
        'Deterministic Recovery: ERP failover between `DC-ALPHA` and `DC-BETA` must complete within <10s network convergence without manual static route edits.',
        'Evidence Honesty: All bandwidth, storm-control, and failover metrics are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Selective L2VNI Opt-In vs L3-Only Type-5 VRF Matrix.',
        'ERP/OT Addressing, QoS/Storm-Control & NGFW Inspection Flow Diagram.',
        'Continuity Precheck, Abort Thresholds & Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Purdue/OT Blast-Radius Containment', weight: 30, expectation: 'Strictly isolates OT/MES to L3 Type-5 (`L3VNI 50010`) and restricts L2 stretch to a single bounded `L2VNI`.' },
        { criterion: 'Selective BGW Opt-In & BUM Controls', weight: 25, expectation: 'Configures `multisite ingress-replication` per-VNI only on `20215`, with `suppress-arp` and `storm-control`.' },
        { criterion: 'Capacity, Latency & Failure-Domain Modeling', weight: 25, expectation: 'Verifies 22 Gbps ERP/OT traffic fits `N-1` 100G DCI with DSCP priority for ERP heartbeat.' },
        { criterion: 'Prechecks, Abort Gates, Rollback & Defense', weight: 20, expectation: 'Includes pre-cutover Type-5 verification, abort on OT packet drop, `checkpoint` rollback, and defense Qs.' }
      ],
      referenceSolution: {
        hldSummary:
          'Keep `VRF-OT-HIST` (`L3VNI 50010`) and `VRF-ERP` (`L3VNI 50003`) routed exclusively via `EVPN Type-5` between `DC-ALPHA` and `DC-BETA` BGWs, blocking all plant/OT L2VNIs from `multisite` configuration (`no multisite ingress-replication` by default). Enable L2 Multi-Site ONLY on `L2VNI 20215` (`ERP-Heartbeat`) with `ip arp suppress-cache` and strict `storm-control` on leaf access ports. Prioritize ERP cluster heartbeats (`DSCP EF/CS4`) across `ISN-CORE` and terminate plant WAN links at site-local `Border Leaf` NGFWs so plant traffic never hairpins across DCI unless `DC-ALPHA` fails.',
        addressingMatrix: [
          'L3-Only VRFs (Type-5 over Multi-Site): `VRF-ERP` (`L3VNI 50003`, `DC-ALPHA` `10.30.0.0/16`, `DC-BETA` `10.31.0.0/16`); `VRF-OT-HIST` (`L3VNI 50010`, `DC-ALPHA` `10.40.0.0/16`, `DC-BETA` `10.41.0.0/16`)',
          'Bounded L2 Stretch: `VLAN 215` → `L2VNI 20215` (`10.30.215.0/24`, `suppress-arp`, `storm-control broadcast level 2.00`)',
          'DCI Capacity Check (Simulated): 18 Gbps ERP async DB + 4 Gbps OT Historian + 2 Gbps Heartbeat = 24 Gbps peak over 2×100G DCI (24% N-1 utilization; 76% headroom)',
          'BGW Selective Policy: `interface nve1` → `member vni 20215` (`multisite ingress-replication`), `member vni 50003 associate-vrf`, `member vni 50010 associate-vrf` (no OT L2VNIs added to Multi-Site)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Pilot: Verify `show nve vni` on BGWs lists ONLY `20215` as L2 Multi-Site and `50003`/`50010` as L3VNI; confirm `show bgp l2vpn evpn route-type 5` carries `10.40.0.0/16` and `10.41.0.0/16` without any Type-2 OT MACs.\n' +
          '2. Continuity Test: Simulate `DC-ALPHA` ERP primary stop; confirm `DC-BETA` Type-5 `/32` or VIP takeover and plant traffic reroute within <5s.\n' +
          '3. Abort & Rollback: Abort immediately if any OT Historian collector sees >100ms jitter spike, any Type-2 OT MAC leaks across BGW, or `storm-control` triggers on `20215`. Rollback via `no member vni 20215` on `nve1` Multi-Site or `checkpoint pre-ot-msite` (<3 min); note ERP cluster heartbeat requires re-homing to one site if L2 stretch is withdrawn.\n' +
          '4. Defense Questions: (a) Why forbid L2 stretch on OT/PLC subnets even if plant engineers ask for "easy IP retention"? (b) How do you verify in NX-OS that an L2VNI is NOT leaking across BGWs? (c) What happens if `storm-control` is omitted on a stretched heartbeat VLAN?'
      }
    },
    {
      title: 'Проєкт 64: Безперервність ERP/OT промислового виробництва в архітектурі EVPN Multi-Site',
      roleFocus: 'Архітектор промислових мереж · Вибіркове розтягнення L2 проти L3 VNI, ізоляція OT (Purdue) і детермінований failover',
      businessDrivers:
        'EuroForge експлуатує три штампувальні заводи, що передають дані MES/Historian і SAP ERP у `DC-ALPHA` (основний) і `DC-BETA` (резервний/партнерський). Мережі PLC/SCADA не можна обʼєднувати на L2 між майданчиками, тоді як одному сегменту кластерного heartbeat ERP потрібне обмежене розтягнення L2.',
      requirements: [
        'Вибіркова політика L2/L3 Multi-Site: розтягнути ЛИШЕ `VLAN 215 ERP-Heartbeat` (`L2VNI 20215`) через BGW, тоді як усі підмережі OT/MES (`VRF-OT-HIST` `L3VNI 50010`, `VRF-ERP` `L3VNI 50003`) маршрутизувати суто на L3 через `EVPN Type-5`.',
        'Порівняння альтернатив: оцінити повне L2-розтягнення заводських DMZ проти L3 Type-5 + точкового L2 opt-in; оцінити зменшення радіуса широкомовних штормів.',
        'Захист OT і QoS: увімкнути `storm-control` (`2.0%`), `arp suppress-cache` на `L2VNI 20215` і міжзонову інспекцію NGFW між `VRF-OT-HIST` та `VRF-ERP` без міжсайтового «тромбону» фаєрволів.',
        'Математика ємності, домени відмов і ворота безперервності: розрахувати 18 Gbps реплікації ERP + 4 Gbps OPC-UA/Historian на 2×100G DCI (`N-1` лишає 100G), передперевірки, зупинку та відкат.'
      ],
      constraints: [
        'Жодного L2-мосту для OT: жоден VLAN рівня PLC/HMI/Purdue L2-L3 не вмикається в `multisite` L2VNI.',
        'Детерміноване відновлення: перемикання ERP між `DC-ALPHA` і `DC-BETA` за <10с без ручного редагування статичних маршрутів.',
        'Чесність доказів: усі оцінки трафіку, `storm-control` і часу перемикання є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця вибіркового L2VNI opt-in проти L3-only Type-5 VRF.',
        'Схема адресації ERP/OT, QoS/Storm-Control і потоків через NGFW.',
        'Передперевірки безперервності, пороги зупинки й процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Стримування радіуса відмов OT/Purdue', weight: 30, expectation: 'Жорстко обмежує OT/MES до L3 Type-5 (`L3VNI 50010`) і залишає L2 лише для `L2VNI 20215`.' },
        { criterion: 'Вибірковий BGW opt-in і контроль BUM', weight: 25, expectation: 'Вмикає `multisite ingress-replication` лише на `20215`, із `suppress-arp` та `storm-control`.' },
        { criterion: 'Ємність, затримки та домени відмов', weight: 25, expectation: 'Доводить, що 22 Gbps ERP/OT вміщуються в `N-1` 100G DCI із пріоритетом DSCP для heartbeat.' },
        { criterion: 'Передперевірки, зупинка, відкат і захист', weight: 20, expectation: 'Включає перевірку Type-5 до запуску, стоп при втратах OT, `checkpoint` і питання захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Маршрутизувати `VRF-OT-HIST` (`L3VNI 50010`) та `VRF-ERP` (`L3VNI 50003`) між BGW виключно через `EVPN Type-5`, не додаючи жодних OT L2VNI в `multisite`. Розтягнути лише `L2VNI 20215` (`ERP-Heartbeat`) з `ip arp suppress-cache` і `storm-control`. Виділити DSCP `EF/CS4` для heartbeat через `ISN-CORE` і термінувати заводські канали на локальних NGFW Border Leaf.',
        addressingMatrix: [
          'L3-only VRF (Type-5): `VRF-ERP` (`L3VNI 50003`, `DC-ALPHA` `10.30.0.0/16`, `DC-BETA` `10.31.0.0/16`); `VRF-OT-HIST` (`L3VNI 50010`, `10.40.0.0/16` / `10.41.0.0/16`)',
          'Обмежений L2: `VLAN 215` → `L2VNI 20215` (`10.30.215.0/24`, `suppress-arp`, `storm-control broadcast level 2.00`)',
          'Ємність DCI (Simulated): 18 Gbps ERP + 4 Gbps Historian + 2 Gbps Heartbeat = 24 Gbps пік на 2×100G DCI (24% завантаження при N-1)',
          'Політика BGW: `member vni 20215` (`multisite ingress-replication`), `member vni 50003/50010 associate-vrf` (OT L2VNI виключені)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та пілот: перевірити `show nve vni` (лише `20215` у L2 Multi-Site, `50003`/`50010` у L3VNI) і `show bgp l2vpn evpn route-type 5` (без жодного Type-2 OT MAC).\n' +
          '2. Тест безперервності: зімітувати зупинку ERP у `DC-ALPHA` і підтвердити перехоплення на `DC-BETA` за <5с.\n' +
          '3. Зупинка і відкат: зупинка при джиттері OT >100мс, витоку Type-2 OT MAC або спрацюванні `storm-control`. Відкат через `checkpoint pre-ot-msite` (<3 хв); зняття L2-розтягу вимагає повернення heartbeat на один майданчик.\n' +
          '4. Питання захисту: (a) Чому забороняти L2-розтягнення для PLC/OT? (b) Як перевірити в NX-OS, що L2VNI не витікає через BGW? (c) Ризик відсутності `storm-control` на розтягнутому VLAN.'
      }
    },
    {
      title: 'Projekt 64: Ciągłość działania ERP/OT produkcji przemysłowej w EVPN Multi-Site',
      roleFocus: 'Architekt Sieci Przemysłowych · Selektywne rozciąganie L2 vs L3 VNI, izolacja OT (Purdue) i deterministyczny failover',
      businessDrivers:
        'EuroForge prowadzi trzy zakłady tłoczenia łączące kolektory MES/Historian oraz SAP ERP między `DC-ALPHA` (główny) a `DC-BETA` (zapasowy/partnerski). Sieci PLC/SCADA nie mogą współdzielić domeny L2 między ośrodkami, ale segment heartbeat klastra ERP wymaga ograniczonego rozciągnięcia L2.',
      requirements: [
        'Selektywna polityka L2/L3 Multi-Site: rozciągnij WYŁĄCZNIE `VLAN 215 ERP-Heartbeat` (`L2VNI 20215`) przez BGW, a wszystkie podsieci OT/MES (`VRF-OT-HIST` `L3VNI 50010`, `VRF-ERP` `L3VNI 50003`) trasuj wyłącznie w L3 przez `EVPN Type-5`.',
        'Porównanie alternatyw: oceń pełne rozciągnięcie L2 zakładowego DMZ vs L3 Type-5 + punktowy opt-in L2; oszacuj redukcję promienia awarii broadcastowej.',
        'Bezpieczeństwo OT i QoS: wymuś `storm-control` (`2.0%`), `arp suppress-cache` na `L2VNI 20215` oraz inspekcję NGFW między `VRF-OT-HIST` a `VRF-ERP` bez międzyośrodkowego trombonu firewalli.',
        'Matematyka pasma, domeny awarii i bramki ciągłości: zamodeluj 18 Gbps replikacji ERP + 4 Gbps OPC-UA/Historian na 2×100G DCI (`N-1` daje 100G), prechecki, abort i rollback.'
      ],
      constraints: [
        'Zero mostkowania L2 dla OT: żaden VLAN PLC/HMI/Purdue L2-L3 nie może zostać włączony w `multisite` L2VNI.',
        'Deterministyczny powrót: failover ERP między `DC-ALPHA` a `DC-BETA` w <10s bez ręcznej edycji tras statycznych.',
        'Uczciwość dowodów: wszystkie wartości ruchu, `storm-control` i przełączania to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz selektywnego L2VNI opt-in vs L3-only Type-5 VRF.',
        'Schemat adresacji ERP/OT, QoS/Storm-Control i przepływów przez NGFW.',
        'Runbook kontroli wstępnych, progów przerwania i wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Izolacja promienia awarii OT/Purdue', weight: 30, expectation: 'Zamyka OT/MES w L3 Type-5 (`L3VNI 50010`) i dopuszcza L2 wyłącznie dla `L2VNI 20215`.' },
        { criterion: 'Selektywny opt-in BGW i kontrola BUM', weight: 25, expectation: 'Włącza `multisite ingress-replication` tylko na `20215`, z `suppress-arp` i `storm-control`.' },
        { criterion: 'Pojemność, opóźnienia i domeny awarii', weight: 25, expectation: 'Wykazuje zmieszczenie 22 Gbps ERP/OT w `N-1` 100G DCI z priorytetem DSCP dla heartbeat.' },
        { criterion: 'Prechecki, bramki abort, rollback i obrona', weight: 20, expectation: 'Zawiera weryfikację Type-5 przed startem, abort przy stratach OT, `checkpoint` i pytania obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Trasuj `VRF-OT-HIST` (`L3VNI 50010`) oraz `VRF-ERP` (`L3VNI 50003`) między BGW wyłącznie przez `EVPN Type-5`, blokując wszelkie L2VNI OT w konfiguracji `multisite`. Rozciągnij w L2 jedynie `L2VNI 20215` (`ERP-Heartbeat`) z `ip arp suppress-cache` i `storm-control`. Nadaj DSCP `EF/CS4` dla heartbeat przez `ISN-CORE` i terminuj łącza zakładowe na lokalnych NGFW Border Leaf.',
        addressingMatrix: [
          'L3-only VRF (Type-5): `VRF-ERP` (`L3VNI 50003`, `DC-ALPHA` `10.30.0.0/16`, `DC-BETA` `10.31.0.0/16`); `VRF-OT-HIST` (`L3VNI 50010`, `10.40.0.0/16` / `10.41.0.0/16`)',
          'Ograniczone L2: `VLAN 215` → `L2VNI 20215` (`10.30.215.0/24`, `suppress-arp`, `storm-control broadcast level 2.00`)',
          'Pojemność DCI (Simulated): 18 Gbps ERP + 4 Gbps Historian + 2 Gbps Heartbeat = 24 Gbps szczyt na 2×100G DCI (24% przy N-1)',
          'Polityka BGW: `member vni 20215` (`multisite ingress-replication`), `member vni 50003/50010 associate-vrf` (bez OT L2VNI)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck i pilotaż: zweryfikuj `show nve vni` (tylko `20215` w L2 Multi-Site, `50003`/`50010` w L3VNI) oraz `show bgp l2vpn evpn route-type 5` (zero adresów Type-2 OT MAC).\n' +
          '2. Test ciągłości: zasymuluj zatrzymanie ERP w `DC-ALPHA` i potwierdź przejęcie przez `DC-BETA` w <5s.\n' +
          '3. Przerwanie i rollback: przerwij przy jitterze OT >100ms, wycieku Type-2 OT MAC lub zadziałaniu `storm-control`. Wycofanie przez `checkpoint pre-ot-msite` (<3 min); zdjęcie rozciągnięcia L2 wymaga skupienia heartbeat w jednym ośrodku.\n' +
          '4. Pytania obrony: (a) Czemu zakazywać rozciągania L2 dla PLC/OT? (b) Jak sprawdzić w NX-OS, czy L2VNI nie wycieka przez BGW? (c) Skutki braku `storm-control` na rozciągniętym VLAN-ie.'
      }
    }
  );

  // #65: Deterministic Active/Standby Primary-DR Architecture (DC-ALPHA <-> DR-GAMMA)
  regArch(
    {
      id: 'arch-ms-active-standby',
      title: 'Capstone 65: Deterministic Active/Standby Primary-DR Architecture (`DC-ALPHA` ↔ `DR-GAMMA`)',
      roleFocus: 'Disaster Recovery Architect · Primary/DR Route Determinism, Asymmetric Trombone Avoidance & RTO/RPO Alignment',
      businessDrivers:
        'Connect EuroForge primary `DC-ALPHA` (Frankfurt, Site-ID `65101`) to dedicated disaster recovery facility `DR-GAMMA` (Warsaw, Site-ID `65103`, 680 km, ~11 ms RTT) with strict Active/Standby behavior: 100% of production user traffic enters and stays in `DC-ALPHA` during normal operations, while `DR-GAMMA` stands ready for deterministic <15-minute RTO cutover.',
      requirements: [
        'Active/Standby Traffic Engineering vs Alternative Designs: Contrast Active/Active Anycast Border exit across 11 ms RTT (rejected—causes asymmetric firewall drops and DB-to-App WAN tromboning) against deterministic Primary/Standby Type-5 routing (`local-preference 200` / `MED 10` at `DC-ALPHA`, `local-preference 100` / `AS-Path prepend 65103 65103` at `DR-GAMMA`).',
        'Subnet & VNI Strategy for Primary/DR: Keep production subnets L3-separated (`Type-5` only for DR replication & standby summary) OR gate standby `L2VNI` activation behind scripted DR runbooks—explain why passive L2 stretch across 680 km adds unnecessary silent-host and ARP-aging failure modes.',
        'DCI Sizing, RTT & Failure Domains: Size 2×40G diverse DCI circuits (80G aggregate, 40G surviving N-1 for 16 Gbps storage replication + 12 Gbps DR failover burst), model BGP conditional withdrawal (`track` / `BFD`) on `DC-ALPHA` failure, and prevent split-brain DR promotion.',
        'DR Drill Prechecks, Abort Criteria & Rollback: Provide non-disruptive DR bubble-test gates, abort thresholds on production `DC-ALPHA` impact, and clean failback steps.'
      ],
      constraints: [
        'Zero Production Tromboning: No normal-state user or DB flow may traverse the 11 ms `DC-ALPHA` ↔ `DR-GAMMA` link except async replication and management telemetry.',
        'Honest RPO/RTO Boundary: Network BGP reconvergence (<5s) does NOT replace application/storage RPO verification (5 min async snapshot lag).',
        'Evidence Honesty: All RTT, replication throughput, and failover timings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Primary-DR Routing Determinism Policy (`AS-Path`, `MED`, `Local-Pref`, `Type-5` Summary) Table.',
        'Non-Disruptive DR Bubble-Test Topology & Failure-Domain Matrix.',
        'Precheck, Abort, Failover & Failback Validation Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Primary/DR Determinism & Trombone Prevention', weight: 30, expectation: 'Locks ingress/egress cleanly to `DC-ALPHA` via `Local-Pref`/`AS-Path`/`MED` and blocks unwanted active/active return asymmetry.' },
        { criterion: 'L3 Type-5 vs Unnecessary 680 km L2 Stretch', weight: 25, expectation: 'Justifies L3 Type-5 DR architecture over 680 km L2 stretch and addresses silent-host / storage-physics limits.' },
        { criterion: 'Capacity Math, Conditional Failover & Split-Brain Safety', weight: 25, expectation: 'Verifies 40G N-1 headroom over 28 Gbps peak and requires explicit quorum/gate before `DR-GAMMA` route promotion.' },
        { criterion: 'DR Drill Prechecks, Abort Gates & Defense Qs', weight: 20, expectation: 'Provides isolated DR bubble validation, abort triggers, failback order, and defense questions.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `DR-GAMMA` (`Site-ID 65103`, `AS 65103`) as an L3 Type-5 Multi-Site standby fabric over 2×40G diverse DCI links (`11 ms` RTT) to `ISN-CORE`. Do NOT stretch production L2VNIs across 680 km during steady state; instead run isolated `VRF-DR-REPL` (`L3VNI 50020`) for async storage replication and advertise `DR-GAMMA` production prefixes with `AS-Path` prepend (`65103 65103`) + `MED 500` toward WAN/Border while `DC-ALPHA` advertises normal metrics (`MED 10`). On verified `DC-ALPHA` declaration (or controlled DR test in an isolated `VRF-DR-TEST` bubble), promote `DR-GAMMA` Border route-map to `MED 10` without prepends (`<5s` BGP/Type-5 convergence).',
        addressingMatrix: [
          'Sites & ASNs: `DC-ALPHA` (`Site-ID 65101`, `AS 65101`), `DR-GAMMA` (`Site-ID 65103`, `AS 65103`), `GAMMA-BGW-01/02 Lo100` `10.250.252.103/32`',
          'Steady-State Routing Policy: `DC-ALPHA` Border advertises `10.10.0.0/16` (`MED 10`); `DR-GAMMA` Border advertises standby `10.10.0.0/16` (`AS-Path 65103 65103`, `MED 500`) or conditional route-map',
          'Replication & Failover Capacity (Simulated): `VRF-DR-REPL` (`L3VNI 50020`, `10.254.20.0/24`) carries 16 Gbps async replication; N-1 40G DCI handles 28 Gbps combined DR burst (70% load)',
          'Bubble Test Isolation: `VRF-DR-TEST` (`L3VNI 50099`) clones production VIPs inside `DR-GAMMA` behind NAT/test-client without leaking to WAN'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Bubble Test: Verify `show bgp ipv4 unicast` on WAN PE shows `DC-ALPHA` preferred with `DR-GAMMA` as valid backup (`MED 500`, prepended); run quarterly `VRF-DR-TEST` drill verifying zero route leak into `VRF-CORP`.\n' +
          '2. Failover Gate: Promote `DR-GAMMA` route-map only after storage/app team confirms snapshot RPO mount and `DC-ALPHA` Border is confirmed down (preventing split-brain).\n' +
          '3. Abort & Rollback: Abort DR drill immediately if any `VRF-CORP` route shifts toward `DR-GAMMA` during test or if replication RTT exceeds 18 ms. Rollback via `route-map DR-STANDBY` restore + `checkpoint pre-dr-drill` (<2 min); real failback after `DC-ALPHA` recovery requires storage reverse-resync BEFORE shifting BGP back.\n' +
          '4. Defense Questions: (a) Why is L3 Type-5 failover safer than 680 km L2 stretch for Active/Standby DR? (b) How do you prevent WAN users from hitting `DR-GAMMA` during normal ops? (c) Why must storage reverse-resync complete before BGP failback?'
      }
    },
    {
      title: 'Проєкт 65: Детермінована архітектура Active/Standby Primary-DR (`DC-ALPHA` ↔ `DR-GAMMA`)',
      roleFocus: 'Архітектор аварійного відновлення · Детермінізм маршрутів Primary/DR, уникнення «тромбону» і узгодження RTO/RPO',
      businessDrivers:
        'Зʼєднати основний ЦОД `DC-ALPHA` (Франкфурт, Site-ID `65101`) із резервним майданчиком `DR-GAMMA` (Варшава, Site-ID `65103`, 680 км, ~11 мс RTT) у строгому режимі Active/Standby: у нормі 100% трафіку обслуговується в `DC-ALPHA`, а `DR-GAMMA` готовий до детермінованого перемикання за RTO <15 хв.',
      requirements: [
        'Інженерія Active/Standby проти альтернатив: порівняти Active/Active Anycast Border через 11 мс RTT (відкинуто через асиметрію NGFW і WAN-«тромбон» БД) із детермінованим Primary/Standby Type-5 (`local-preference 200`/`MED 10` у `DC-ALPHA`, `AS-Path prepend` + `MED 500` у `DR-GAMMA`).',
        'Стратегія підмереж і VNI для DR: обґрунтувати L3 Type-5 для реплікації та резервного оголошення замість пасивного розтягнення L2 на 680 км (ризики старіння ARP і тихих хостів).',
        'Ємність DCI, RTT і домени відмов: розрахувати 2×40G DCI (80G всього, 40G при N-1 на 16 Gbps реплікації + 12 Gbps DR-піку), умовне перемикання та захист від split-brain.',
        'Передперевірки DR-навчань, зупинка та повернення: ізольований DR bubble-test, пороги зупинки при впливі на `DC-ALPHA` і послідовність зворотного повернення.'
      ],
      constraints: [
        'Жодного «тромбону» в нормі: робочий трафік не перетинає 11 мс канал `DC-ALPHA` ↔ `DR-GAMMA`, окрім асинхронної реплікації та телеметрії.',
        'Чесна межа RPO/RTO: збіжність BGP (<5с) не замінює перевірку RPO сховищ (5-хвилинний асинхронний лаг).',
        'Чесність доказів: усі RTT, смуга реплікації та часи перемикання — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Таблиця політик детермінізму Primary-DR (`AS-Path`, `MED`, `Local-Pref`, `Type-5`).',
        'Топологія ізольованого DR bubble-test і матриця доменів відмов.',
        'Runbook передперевірок, перемикання на DR і зворотного повернення.'
      ],
      gradingRubric: [
        { criterion: 'Детермінізм Primary/DR і захист від «тромбону»', weight: 30, expectation: 'Чітко фіксує вхід/вихід на `DC-ALPHA` через `Local-Pref`/`AS-Path`/`MED` без асиметрії.' },
        { criterion: 'L3 Type-5 проти зайвого 680 км L2-розтягнення', weight: 25, expectation: 'Обґрунтовує L3 Type-5 DR замість 680 км L2 та враховує фізику сховищ і тихих хостів.' },
        { criterion: 'Математика ємності та захист від split-brain', weight: 25, expectation: 'Підтверджує запас 40G N-1 над 28 Gbps і вимагає кворуму перед промоцією маршрутів `DR-GAMMA`.' },
        { criterion: 'Передперевірки навчань, зупинка та захист', weight: 20, expectation: 'Описує ізольований bubble-test, тригери зупинки, порядок failback та питання захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `DR-GAMMA` (`Site-ID 65103`, `AS 65103`) як резервну фабрику L3 Type-5 через 2×40G DCI (`11 мс` RTT). Не розтягувати робочі L2VNI на 680 км; використовувати `VRF-DR-REPL` (`L3VNI 50020`) для реплікації, а на Border `DR-GAMMA` анонсувати резервні префікси з `AS-Path 65103 65103` + `MED 500` проти `MED 10` у `DC-ALPHA`. Навчання проводити в ізольованому `VRF-DR-TEST` (`L3VNI 50099`).',
        addressingMatrix: [
          'Сайти й ASN: `DC-ALPHA` (`65101`), `DR-GAMMA` (`65103`), `GAMMA-BGW-01/02 Lo100` `10.250.252.103/32`',
          'Політика маршрутизації: `DC-ALPHA` `10.10.0.0/16` (`MED 10`); `DR-GAMMA` standby (`AS-Path 65103 65103`, `MED 500`)',
          'Ємність (Simulated): `VRF-DR-REPL` (`L3VNI 50020`) несе 16 Gbps; N-1 40G DCI витримує 28 Gbps DR-піку (70%)',
          'Ізоляція тесту: `VRF-DR-TEST` (`L3VNI 50099`) без витоку маршрутів у глобальний WAN'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки і тест: перевірити на WAN PE перевагу `DC-ALPHA` і резерв `DR-GAMMA` (`MED 500`); провести тест у `VRF-DR-TEST` без витоків у `VRF-CORP`.\n' +
          '2. Ворота перемикання: активувати `DR-GAMMA` лише після підтвердження монтування знімків сховища й ізоляції `DC-ALPHA`.\n' +
          '3. Зупинка і відкат: стоп при зсуві `VRF-CORP` у `DR-GAMMA` під час тесту або RTT >18 мс. Відкат через `checkpoint pre-dr-drill` (<2 хв); реальний failback можливий лише після зворотної ресинхронізації сховищ.\n' +
          '4. Питання захисту: (a) Чому L3 Type-5 безпечніший за 680 км L2 для Active/Standby DR? (b) Як не пустити користувачів на `DR-GAMMA` у штатному режимі? (c) Навіщо ресинхронізація СЗД перед failback BGP?'
      }
    },
    {
      title: 'Projekt 65: Deterministyczna architektura Active/Standby Primary-DR (`DC-ALPHA` ↔ `DR-GAMMA`)',
      roleFocus: 'Architekt Disaster Recovery · Determinizm tras Primary/DR, unikanie trombonu WAN i spójność RTO/RPO',
      businessDrivers:
        'Połącz główny ośrodek `DC-ALPHA` (Frankfurt, Site-ID `65101`) z ośrodkiem zapasowym `DR-GAMMA` (Warszawa, Site-ID `65103`, 680 km, ~11 ms RTT) w ścisłym trybie Active/Standby: w normalnej pracy 100% ruchu trafia do `DC-ALPHA`, a `DR-GAMMA` zapewnia deterministyczne przełączenie w RTO <15 min.',
      requirements: [
        'Inżynieria Active/Standby vs alternatywy: porównaj Active/Active Anycast Border przez 11 ms RTT (odrzucone przez dropy NGFW i trombon WAN) z deterministycznym Primary/Standby Type-5 (`local-preference 200`/`MED 10` w `DC-ALPHA`, `AS-Path prepend` + `MED 500` w `DR-GAMMA`).',
        'Strategia podsieci i VNI dla DR: uzasadnij L3 Type-5 dla replikacji i rozgłaszania zapasowego zamiast pasywnego rozciągania L2 na 680 km (ryzyka wygasania ARP i cichych hostów).',
        'Pojemność DCI, RTT i domeny awarii: zwymiaruj 2×40G DCI (80G łącznie, 40G przy N-1 dla 16 Gbps replikacji + 12 Gbps skoku DR), warunkowe wycofanie BGP i blokadę split-brain.',
        'Prechecki ćwiczeń DR, przerwanie i powrót: odizolowany test bąbelkowy DR, progi przerwania przy wpływie na `DC-ALPHA` i kolejność failback.'
      ],
      constraints: [
        'Zero trombonu w stanie normalnym: ruch produkcyjny nie przekracza łącza 11 ms poza replikacją asynchroniczną i telemetrią.',
        'Uczciwa granica RPO/RTO: zbieżność BGP (<5s) nie zastępuje weryfikacji RPO macierzy dyskowych (5 min lag).',
        'Uczciwość dowodów: wszystkie czasy RTT, pasmo i przełączanie to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Tabela polityk determinizmu Primary-DR (`AS-Path`, `MED`, `Local-Pref`, `Type-5`).',
        'Topologia testu bąbelkowego DR i macierz domen awarii.',
        'Runbook kontroli wstępnych, failover DR oraz failback.'
      ],
      gradingRubric: [
        { criterion: 'Determinizm Primary/DR i brak trombonu', weight: 30, expectation: 'Stabilizuje ruch w `DC-ALPHA` przez `Local-Pref`/`AS-Path`/`MED` bez asymetrii powrotnej.' },
        { criterion: 'L3 Type-5 vs zbędne rozciąganie L2 na 680 km', weight: 25, expectation: 'Uzasadnia L3 Type-5 DR i uwzględnia fizykę macierzy oraz ciche hosty.' },
        { criterion: 'Matematyka pasma i ochrona split-brain', weight: 25, expectation: 'Potwierdza zapas 40G N-1 wobec 28 Gbps i wymaga bramek kworum przed promocją tras `DR-GAMMA`.' },
        { criterion: 'Prechecki ćwiczeń, abort i pytania obrony', weight: 20, expectation: 'Dostarcza test bąbelkowy, wyzwalacze przerwania, kolejność failback i obronę.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `DR-GAMMA` (`Site-ID 65103`, `AS 65103`) jako zapasową fabrykę L3 Type-5 na 2×40G DCI (`11 ms` RTT). Nie rozciągaj produkcyjnych L2VNI na 680 km; użyj `VRF-DR-REPL` (`L3VNI 50020`) dla replikacji i ogłaszaj trasy zapasowe z `DR-GAMMA` z `AS-Path 65103 65103` + `MED 500` wobec `MED 10` w `DC-ALPHA`. Ćwiczenia wykonuj wyłącznie w izolowanym `VRF-DR-TEST` (`L3VNI 50099`).',
        addressingMatrix: [
          'Ośrodki i ASN: `DC-ALPHA` (`65101`), `DR-GAMMA` (`65103`), `GAMMA-BGW-01/02 Lo100` `10.250.252.103/32`',
          'Polityka routingu: `DC-ALPHA` `10.10.0.0/16` (`MED 10`); `DR-GAMMA` standby (`AS-Path 65103 65103`, `MED 500`)',
          'Pojemność (Simulated): `VRF-DR-REPL` (`L3VNI 50020`) 16 Gbps; N-1 40G DCI przenosi 28 Gbps szczytu DR (70%)',
          'Izolacja ćwiczeń: `VRF-DR-TEST` (`L3VNI 50099`) bez wycieku do produkcyjnego WAN'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck i test: potwierdź na WAN PE preferencję `DC-ALPHA` i zapas `DR-GAMMA` (`MED 500`); przeprowadź test w `VRF-DR-TEST` bez wycieku do `VRF-CORP`.\n' +
          '2. Bramka failover: promuj trasę `DR-GAMMA` dopiero po potwierdzeniu snapshotów storage i izolacji `DC-ALPHA`.\n' +
          '3. Przerwanie i rollback: przerwij przy przesunięciu `VRF-CORP` na `DR-GAMMA` podczas testu lub RTT >18 ms. Cofnięcie przez `checkpoint pre-dr-drill` (<2 min); realny failback wymaga pełnej resynchronizacji macierzy przed powrotem BGP.\n' +
          '4. Pytania obrony: (a) Czemu L3 Type-5 jest bezpieczniejsze niż L2 na 680 km? (b) Jak zablokować przedwczesne wejście ruchu na `DR-GAMMA`? (c) Dlaczego resynchronizacja storage poprzedza powrót BGP?'
      }
    }
  );

  // #66: Active/Active Stretched-Tier Application & Witness Architecture
  regArch(
    {
      id: 'arch-ms-active-active-app',
      title: 'Capstone 66: Active/Active Stretched-Tier Application & 3rd-Site Witness Architecture',
      roleFocus: 'Distributed Systems & DC Network Architect · Stretched L2 VIP Localization, Split-Brain Quorum & MAC-Move Stability',
      businessDrivers:
        'EuroForge customer portal and dispatch microservices must run Active/Active across `DC-ALPHA` (Site `65101`) and `DC-BETA` (Site `65102`, 1.2 ms RTT), requiring one stretched cluster/VIP subnet (`L2VNI 20220`) plus synchronous DB quorum arbitrated by a 3rd-site Witness (`SITE-WITNESS`, Munich Cloud/Branch edge, `10.250.253.10/32`).',
      requirements: [
        'Active/Active Ingress Optimization vs Alternative Designs: Compare GSLB DNS steering + local `/32` EVPN host-route injection vs global BGP Anycast VIP vs naive single-site NGFW ingress (rejected—forces 50% of traffic across DCI twice). Design deterministic local-site ingress & return.',
        'Third-Site Witness & Split-Brain Prevention: Place `SITE-WITNESS` on an independent WAN/SD-WAN path (`VRF-MGMT` / `VRF-WITNESS`) completely decoupled from the `DC-ALPHA`–`DC-BETA` DCI fiber so a full DCI cut never isolates both data centers with the witness simultaneously.',
        'Stretched Tier Controls & Capacity Math: Configure `L2VNI 20220` (`VLAN 220`, `suppress-arp`, `evpn multisite`), tune `mac-move` detection (`host-reachability` + `duplicate-detection` thresholds so legitimate vMotion doesn\'t freeze MACs while loops are blocked), and size 4×100G DCI for 90 Gbps east-west cluster + sync-DB traffic.',
        'Prechecks, Split-Brain Drill, Abort Triggers & Rollback: Validate witness independence, DCI-cut quorum behavior, abort criteria, and rollback boundaries.'
      ],
      constraints: [
        'Witness Independence: `SITE-WITNESS` must NEVER traverse `DC-ALPHA` to reach `DC-BETA` or vice versa—separate SRLG WAN paths required.',
        'Synchronous DB Latency Ceiling: Stretched DB tier must stay <= 2.0 ms RTT steady state; exceedances require async fallback.',
        'Evidence Honesty: All cluster RTT, MAC-move, and failover numbers are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Active/Active Ingress Localization + 3rd-Site Witness SRLG Diagram.',
        'BGW `L2VNI 20220`, `/32` Host-Route vs GSLB & Duplicate-MAC Policy Matrix.',
        'DCI-Cut Split-Brain Test Plan, Abort Thresholds & Rollback Boundaries.'
      ],
      gradingRubric: [
        { criterion: 'Ingress Localization & Anti-Trombone Design', weight: 25, expectation: 'Routes users to local-site instances via GSLB or `/32` Type-2/Type-5 host-routes without cross-DCI hairpins.' },
        { criterion: 'Witness Path Independence & Quorum Logic', weight: 30, expectation: 'Guarantees `SITE-WITNESS` uses independent WAN paths and resolves DCI-cut split-brain deterministically.' },
        { criterion: 'Stretched L2VNI Stability & Capacity Math', weight: 25, expectation: 'Balances `suppress-arp`, `mac-move` thresholds, and 90 Gbps sync-DB load on N-1 200G DCI.' },
        { criterion: 'Split-Brain Verification, Abort & Defense Qs', weight: 20, expectation: 'Provides live DCI-cut test protocol, abort triggers, `checkpoint` rollback, and defense questions.' }
      ],
      referenceSolution: {
        hldSummary:
          'Stretch `VLAN 220` (`L2VNI 20220`, `10.50.220.0/24`) across `DC-ALPHA` and `DC-BETA` BGWs with `ip arp suppress-cache` and `evpn multisite`. Steer external users to the nearest active site via GSLB + site-local NGFW SNAT (for shared external VIPs) or BGP `/32` Type-2/host-route advertisement for internal stretched workloads. Host `SITE-WITNESS` (`10.250.253.10/32`) in an independent regional branch/cloud PoP over dual WAN circuits so during a full `DC-ALPHA`↔`DC-BETA` DCI fiber cut, `DC-ALPHA` retains 2-of-3 quorum and stays Active while `DC-BETA` steps down cleanly instead of corrupting dual-write state.',
        addressingMatrix: [
          'Stretched Tier: `VLAN 220` → `L2VNI 20220` (`10.50.220.0/24`, Anycast GW `.1`), `VRF-PORTAL` (`L3VNI 50004`)',
          'Witness Path (`VRF-WITNESS`, `L3VNI 50030`): `SITE-WITNESS` `10.250.253.10/32` peered independently to `DC-ALPHA` (`10.250.1.0/24`) and `DC-BETA` (`10.250.2.0/24`) via separate MPLS/ISP WAN',
          'Capacity Math (Simulated): 60 Gbps sync-DB replication + 30 Gbps cross-site app east-west = 90 Gbps peak across 4×100G DCI (45% N-1 ISN load)',
          'MAC-Move Policy: Default NX-OS `5 moves in 180s` freeze verified against planned vMotion cadence (`<= 1 move/VM/hour`); `dci-tracking` withdraws isolated BGW VIP'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Witness Proof: `traceroute` from `SITE-WITNESS` to `DC-ALPHA` and `DC-BETA` confirms zero shared DCI path; verify `show bgp l2vpn evpn route-type 2` propagates `/32` host-routes cleanly.\n' +
          '2. DCI-Cut Split-Brain Test: Isolate `ISN-CORE` in pre-prod window; confirm `DC-ALPHA` + `SITE-WITNESS` hold 2/3 quorum, `DC-BETA` pauses writes, and zero MAC freeze alerts trigger.\n' +
          '3. Abort & Rollback: Abort if witness RTT exceeds 15 ms, if `duplicate-detection` freezes live app MACs, or if DCI cut yields dual-active writes. Rollback via `checkpoint pre-aa-tier` (<5 min) and pin cluster to `DC-ALPHA` only.\n' +
          '4. Defense Questions: (a) Why does a 2-site Active/Active cluster fail catastrophically without a 3rd-site witness? (b) How do `/32` host-routes or GSLB prevent cross-DCI ingress tromboning? (c) Why must `SITE-WITNESS` avoid transiting the DCI?'
      }
    },
    {
      title: 'Проєкт 66: Архітектура Active/Active із розтягнутим рівнем застосунків і свідком у 3-му майданчику',
      roleFocus: 'Архітектор розподілених систем і ЦОД · Локалізація вхідного трафіку, кворум проти split-brain і стабільність MAC-Move',
      businessDrivers:
        'Портал клієнтів і логістика EuroForge працюють у режимі Active/Active між `DC-ALPHA` (`65101`) та `DC-BETA` (`65102`, 1.2 мс RTT), вимагаючи розтягнутої кластерної підмережі (`L2VNI 20220`) та арбітражу синхронної БД через незалежний третій майданчик-свідок (`SITE-WITNESS`, `10.250.253.10/32`).',
      requirements: [
        'Оптимізація входу Active/Active проти альтернатив: порівняти GSLB + локальні `/32` host-route з єдиним NGFW в одному ЦОД (відкинуто через подвійний прогін через DCI) і забезпечити локальний вхід/вихід.',
        'Незалежний 3-й свідок і захист від split-brain: розмістити `SITE-WITNESS` на окремих каналах WAN (`VRF-WITNESS`), які ніколи не проходять через оптоволокно DCI між `DC-ALPHA` і `DC-BETA`.',
        'Контроль розтягнутого рівня та ємність: налаштувати `L2VNI 20220` (`suppress-arp`, `evpn multisite`), узгодити пороги `mac-move` / `duplicate-detection` і розрахувати 4×100G DCI під 90 Gbps трафіку кластера.',
        'Передперевірки, тест розриву DCI, критерії зупинки та відкат: перевірити незалежність шляхів свідка, сценарій втрати DCI, зупинку й межі відкату.'
      ],
      constraints: [
        'Незалежність свідка: трафік `SITE-WITNESS` не може транзитувати через `DC-ALPHA` до `DC-BETA` або навпаки — окремі SRLG WAN.',
        'Поріг RTT синхронної БД: <= 2.0 мс у штатному режимі; перевищення вимагає асинхронного фолбеку.',
        'Чесність доказів: усі RTT, події MAC-move і показники перемикання — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема локалізації вхідного трафіку + SRLG-незалежного 3-го свідка.',
        'Матриця `L2VNI 20220`, політики `/32` host-route/GSLB та `duplicate-detection`.',
        'План тесту розриву DCI (split-brain), пороги зупинки й межі відкату.'
      ],
      gradingRubric: [
        { criterion: 'Локалізація входу й уникнення «тромбону»', weight: 25, expectation: 'Направляє користувачів у найближчий ЦОД через GSLB або `/32` Type-2/Type-5 без зайвих перетинів DCI.' },
        { criterion: 'Незалежність шляхів свідка і логіка кворуму', weight: 30, expectation: 'Гарантує окремі WAN-траси до `SITE-WITNESS` і детерміноване розвʼязання split-brain.' },
        { criterion: 'Стабільність розтягнутого L2VNI та математика DCI', weight: 25, expectation: 'Узгоджує `suppress-arp`, пороги `mac-move` і 90 Gbps навантаження на N-1 200G DCI.' },
        { criterion: 'Тест split-brain, зупинка та захист', weight: 20, expectation: 'Описує перевірку розриву DCI, пороги зупинки, `checkpoint` і питання захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розтягнути `VLAN 220` (`L2VNI 20220`, `10.50.220.0/24`) через BGW `DC-ALPHA` і `DC-BETA` із `ip arp suppress-cache`. Направляти трафік у найближчий ЦОД через GSLB + локальний NGFW SNAT або BGP `/32` host-route. Розмістити `SITE-WITNESS` (`10.250.253.10/32`) на незалежних каналах WAN, щоб при повному обриві DCI `DC-ALPHA` зберіг кворум 2/3, а `DC-BETA` коректно перейшов у standby.',
        addressingMatrix: [
          'Розтягнутий рівень: `VLAN 220` → `L2VNI 20220` (`10.50.220.0/24`, Anycast GW `.1`), `VRF-PORTAL` (`L3VNI 50004`)',
          'Шлях свідка (`VRF-WITNESS`, `L3VNI 50030`): `SITE-WITNESS` `10.250.253.10/32` із незалежним WAN-пірингом до `DC-ALPHA` та `DC-BETA`',
          'Ємність (Simulated): 60 Gbps sync-DB + 30 Gbps app east-west = 90 Gbps на 4×100G DCI (45% при N-1)',
          'Політика MAC-Move: стандарт `5 moves / 180s` узгоджено з лімітом vMotion; `dci-tracking` ізолює VIP відключеного BGW'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `traceroute` від `SITE-WITNESS` до обох ЦОД підтверджує відсутність спільного DCI-сегмента.\n' +
          '2. Тест розриву DCI: ізолювати `ISN-CORE` у тесті; підтвердити кворум `DC-ALPHA` + `SITE-WITNESS` (2/3), зупинку записів у `DC-BETA` і нуль блокувань MAC.\n' +
          '3. Зупинка і відкат: стоп при RTT свідка >15 мс, заморожуванні робочих MAC або подвійному записі при тесті. Відкат `checkpoint pre-aa-tier` (<5 хв) із фіксацією кластера в `DC-ALPHA`.\n' +
          '4. Питання захисту: (a) Чому 2-сайтовий Active/Active кластер небезпечний без 3-го свідка? (b) Як `/32` host-route або GSLB прибирають «тромбон»? (c) Чому свідок не може йти через DCI?'
      }
    },
    {
      title: 'Projekt 66: Architektura Active/Active z rozciągniętą warstwą aplikacji i świadkiem w 3. ośrodku',
      roleFocus: 'Architekt Systemów Rozproszonych i DC · Lokalizacja ruchu wejściowego, kworum split-brain i stabilność MAC-Move',
      businessDrivers:
        'Portal klienta i dyspozytornia EuroForge działają w trybie Active/Active między `DC-ALPHA` (`65101`) i `DC-BETA` (`65102`, 1.2 ms RTT), wymagając jednej rozciągniętej podsieci klastra (`L2VNI 20220`) oraz arbitrażu synchronicznej bazy danych przez niezależny 3. ośrodek-świadka (`SITE-WITNESS`, `10.250.253.10/32`).',
      requirements: [
        'Optymalizacja ruchu wejściowego vs alternatywy: porównaj GSLB + lokalne trasy `/32` host-route z pojedynczym NGFW w jednym DC (odrzucone przez podwójny przebieg przez DCI) i zapewnij lokalne wejście/wyjście.',
        'Niezależny 3. świadek i ochrona split-brain: umieść `SITE-WITNESS` na odrębnych łączach WAN (`VRF-WITNESS`) bez jakiegokolwiek tranzytu przez światłowody DCI między `DC-ALPHA` a `DC-BETA`.',
        'Stabilność warstwy rozciągniętej i pojemność: skonfiguruj `L2VNI 20220` (`suppress-arp`, `evpn multisite`), dopasuj progi `mac-move` / `duplicate-detection` i zwymiaruj 4×100G DCI pod 90 Gbps ruchu klastra.',
        'Prechecki, test przecięcia DCI, przerwanie i wycofanie: sprawdź rozłączność ścieżek świadka, zachowanie kworum przy cięciu DCI, abort i rollback.'
      ],
      constraints: [
        'Rozłączność świadka: `SITE-WITNESS` nigdy nie może przechodzić przez `DC-ALPHA` do `DC-BETA` ani odwrotnie — odrębne SRLG WAN.',
        'Limit RTT bazy synchronicznej: <= 2.0 ms w stanie normalnym; przekroczenie wymusza tryb asynchroniczny.',
        'Uczciwość dowodów: wszystkie wartości RTT, MAC-move i czasy przełączania to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Schemat lokalizacji wejścia + rozłącznego SRLG świadka w 3. ośrodku.',
        'Macierz `L2VNI 20220`, `/32` host-route/GSLB oraz polityki `duplicate-detection`.',
        'Plan testu rozcięcia DCI (split-brain), progi przerwania i granice wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Lokalizacja wejścia i brak trombonu', weight: 25, expectation: 'Kieruje użytkowników do najbliższego DC przez GSLB lub `/32` Type-2/Type-5 bez zbędnych przebiegów DCI.' },
        { criterion: 'Niezależność ścieżek świadka i logika kworum', weight: 30, expectation: 'Gwarantuje odrębne trasy WAN do `SITE-WITNESS` i deterministyczne rozstrzygnięcie split-brain.' },
        { criterion: 'Stabilność rozciągniętego L2VNI i pasmo DCI', weight: 25, expectation: 'Spina `suppress-arp`, progi `mac-move` oraz 90 Gbps ruchu na N-1 200G DCI.' },
        { criterion: 'Test split-brain, abort i pytania obrony', weight: 20, expectation: 'Dostarcza procedurę testu cięcia DCI, wyzwalacze przerwania, `checkpoint` i obronę.' }
      ],
      referenceSolution: {
        hldSummary:
          'Rozciągnij `VLAN 220` (`L2VNI 20220`, `10.50.220.0/24`) przez BGW `DC-ALPHA` i `DC-BETA` z `ip arp suppress-cache`. Kieruj użytkowników lokalnie przez GSLB + lokalny NGFW SNAT lub trasy BGP `/32` host-route. Umieść `SITE-WITNESS` (`10.250.253.10/32`) w niezależnej lokalizacji przez osobne łącza WAN, aby przy pełnym przecięciu DCI `DC-ALPHA` utrzymało kworum 2/3, a `DC-BETA` czysto się wycofało.',
        addressingMatrix: [
          'Warstwa rozciągnięta: `VLAN 220` → `L2VNI 20220` (`10.50.220.0/24`, Anycast GW `.1`), `VRF-PORTAL` (`L3VNI 50004`)',
          'Ścieżka świadka (`VRF-WITNESS`, `L3VNI 50030`): `SITE-WITNESS` `10.250.253.10/32` z niezależnym WAN do `DC-ALPHA` i `DC-BETA`',
          'Pojemność (Simulated): 60 Gbps sync-DB + 30 Gbps app east-west = 90 Gbps na 4×100G DCI (45% obciążenia N-1)',
          'Polityka MAC-Move: próg `5 moves / 180s` dopasowany do vMotion; `dci-tracking` zdejmuje VIP odizolowanego BGW'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck: `traceroute` z `SITE-WITNESS` do obu DC potwierdza brak wspólnej ścieżki przez DCI.\n' +
          '2. Test cięcia DCI: odizoluj `ISN-CORE` w oknie testowym; potwierdź kworum `DC-ALPHA` + `SITE-WITNESS` (2/3), wstrzymanie zapisów w `DC-BETA` i zero zamrożeń MAC.\n' +
          '3. Przerwanie i wycofanie: przerwij przy RTT świadka >15 ms, zamrożeniu produkcyjnych MAC lub podwójnym zapisie. Cofnięcie `checkpoint pre-aa-tier` (<5 min) i przypięcie klastra do `DC-ALPHA`.\n' +
          '4. Pytania obrony: (a) Czemu klaster Active/Active bez 3. świadka grozi korupcją danych? (b) Jak `/32` host-route lub GSLB eliminują trombon DCI? (c) Dlaczego świadek nie może iść po DCI?'
      }
    }
  );

  // #67: Regional Cold/Warm DR Facility Over Asymmetric WAN/DCI
  regArch(
    {
      id: 'arch-ms-regional-dr-facility',
      title: 'Capstone 67: Regional Cold/Warm DR Facility Over Asymmetric WAN/DCI & Mixed MTU Links',
      roleFocus: 'WAN & Data Center Interconnect Architect · Asymmetric Link Policy, MTU Ceiling Engineering & Warm-DR Bring-Up',
      businessDrivers:
        'Connect EuroForge\'s compact warm-DR site `DR-GAMMA` (2-Spine, 4-Leaf, 2-BGW) to `ISN-CORE` over heterogeneous regional circuits: a 2×10G Carrier Ethernet link (`MTU 9216`) and a 1×25G legacy IP/MPLS VPN backup (`MTU 9000` ceiling, 14 ms RTT). Prevent silent jumbo blackholing and unequal-bandwidth ECMP congestion.',
      requirements: [
        'Asymmetric Circuit & ECMP Policy vs Alternative Designs: Explain why running equal-cost BGP multipath across 2×10G (`Carrier-Eth`) + 1×25G (`MPLS`) without policy saturates the 10G paths or creates out-of-order/MTU asymmetry. Design Active/Primary on 2×10G (`Local-Pref 200`) and Hot-Backup on 25G MPLS (`Local-Pref 100`)—or explicit `bandwidth`/UCMP only if verified.',
        'Mixed-MTU Engineering & VXLAN Overhead Budget: With a 50-byte VXLAN header (+ optional 32-byte MACsec) traversing a `9000`-byte MPLS backup ceiling, calculate the exact safe inner payload MTU (`8918`–`8950`) and implement `ip tcp adjust-mss` / `df-bit` validation so backup failover never silently drops encrypted or DB packets.',
        'Warm-DR L3 Type-5 Replication & Pre-Staged Runbooks: Keep `DR-GAMMA` in L3-only warm standby (`VRF-DR-REPL` + `VRF-CORP` standby), pre-stage tenant VRFs/SVIs via NDFC templates, and define cold-to-warm activation stages.',
        'Prechecks, Backup-Path Failover Drill, Abort Gates & Rollback: Verify `df-bit` ceilings on both paths, abort on silent blackholes, and document rollback limits.'
      ],
      constraints: [
        'Strict MTU Honesty: Never advertise or depend on `MTU 9216` end-to-end across a backup MPLS provider capped at `9000` bytes.',
        'No Blind ECMP Across Unequal Links: Equal-cost load sharing across different latency/MTU carriers is prohibited without deterministic policy.',
        'Evidence Honesty: All MTU sweeps, throughput ratios, and failover metrics are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Asymmetric DCI Routing & Mixed-MTU Overhead Budget Sheet.',
        'Warm-DR VRF Pre-Staging & MPLS Backup Failover Policy.',
        'MTU Sweep Prechecks, Abort Triggers & Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Asymmetric Carrier Routing & Anti-ECMP-Trap Rationale', weight: 30, expectation: 'Avoids unequal-MTU/latency ECMP hazards via deterministic `Local-Pref`/`MED` primary-backup steering.' },
        { criterion: 'Exact VXLAN + MPLS MTU Overhead Math', weight: 30, expectation: 'Computes 50B VXLAN (+ outer IP/UDP) against 9000B MPLS ceiling and enforces safe MSS/MTU limits.' },
        { criterion: 'Warm-DR Pre-Staging & Failure Domains', weight: 20, expectation: 'Keeps DR L3 Type-5 ready with zero unnecessary L2 stretch and models carrier failure cleanly.' },
        { criterion: 'Prechecks, Abort Gates, Rollback & Defense', weight: 20, expectation: 'Requires `df-bit` proof on backup path before sign-off, explicit abort thresholds, and defense answers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Steer primary `DR-GAMMA` DCI traffic over the `2 × 10G` Carrier Ethernet (`mtu 9216`, `Local-Pref 200`, `MED 10`) and keep the `1 × 25G` IP/MPLS circuit (`mtu 9000`, `Local-Pref 100`, `MED 500`) as a deterministic standby backup—avoiding mixed-MTU ECMP blackholes and asymmetric jitter. Cap inner host/replication TCP MSS (`1360`–`8860` per path profile; validated `df-bit 8900` across MPLS) so 50-byte VXLAN encapsulation (`8900 + 50 = 8950 <= 9000`) never fragments even on MPLS failover. Run L3 Type-5 only (`VRF-DR-REPL` + standby `VRF-CORP`) with pre-staged NDFC VRF templates.',
        addressingMatrix: [
          'Primary Carrier-Eth (`mtu 9216`, `Local-Pref 200`): `10.250.242.0/31`, `.2/31` (`2 × 10G = 20G`, carries 12 Gbps async DR steady state)',
          'Backup IP/MPLS (`mtu 9000`, `Local-Pref 100`, `MED 500`): `10.250.242.10/31` (`1 × 25G`, BFD `300ms×3` over carrier)',
          'MTU Overhead Proof: Inner `8900B` + `50B` VXLAN/UDP/IP = `8950B <= 9000B` MPLS ceiling (`50B` safety margin for MPLS label stack)',
          'Warm-DR Overlay: `VRF-DR-REPL` (`L3VNI 50020`), pre-staged standby `VRF-CORP` (`L3VNI 50001`) activated by DR BGP route-map'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks: Run `ping <alpha_Lo100> source loopback100 df-bit packet-size 8900` over the MPLS path (must pass 100%) and verify `df-bit 9100` fails only as expected on MPLS while passing on Carrier-Eth.\n' +
          '2. Failover Drill: Shut primary `2 × 10G` Carrier-Eth interfaces; confirm BGP + BFD shifts `VRF-DR-REPL` to `25G MPLS` in <1s with zero TCP session stalls.\n' +
          '3. Abort & Rollback: Abort if MPLS path drops `df-bit 8900` packets or if unequal ECMP appears in `show ip route`. Rollback via `checkpoint pre-dr-wan` (<3 min); reverting host MTU/MSS policies requires clearing long-lived replication TCP sessions.\n' +
          '4. Defense Questions: (a) Why is ECMP across `10G mtu 9216` and `25G mtu 9000` dangerous? (b) How do you calculate the safe VXLAN payload MTU over an MPLS DCI? (c) Why keep Warm-DR in L3 Type-5 instead of L2?'
      }
    },
    {
      title: 'Проєкт 67: Регіональний Cold/Warm DR через асиметричний WAN/DCI та лінки зі змішаним MTU',
      roleFocus: 'Архітектор WAN і DCI · Політика асиметричних каналів, розрахунок стелі MTU і запуск Warm-DR',
      businessDrivers:
        'Підключити компактний майданчик `DR-GAMMA` (2 Spine, 4 Leaf, 2 BGW) до `ISN-CORE` через різнорідні регіональні канали: 2×10G Carrier Ethernet (`MTU 9216`) та 1×25G резервний IP/MPLS VPN (`MTU 9000` стеля, 14 мс RTT), уникнувши «чорних дір» jumbo-кадрів і перекосу нерівномірного ECMP.',
      requirements: [
        'Політика асиметричних каналів проти ECMP: пояснити, чому рівноваговий ECMP по 2×10G + 1×25G із різним MTU/затримкою перевантажує 10G-лінки й ламає TCP; налаштувати Primary (`Local-Pref 200`) на Carrier-Eth і Hot-Backup (`Local-Pref 100`) на MPLS.',
        'Розрахунок змішаного MTU та бюджету VXLAN: за 50-байтового заголовка VXLAN на стелі MPLS `9000` обчислити безпечний внутрішній payload (`8900`–`8950`) і перевірити `ip tcp adjust-mss` / `df-bit`.',
        'Warm-DR на L3 Type-5 і шаблони: тримати `DR-GAMMA` у L3 standby (`VRF-DR-REPL` + підготовлений `VRF-CORP` у NDFC) без зайвого L2.',
        'Передперевірки, тест переходу на MPLS, зупинка та відкат: перевірити `df-bit` на обох трасах, задати пороги зупинки й межі відкату.'
      ],
      constraints: [
        'Чесність MTU: ніколи не покладатися на `MTU 9216` через резервний MPLS-канал зі стелею `9000`.',
        'Жодного сліпого ECMP по нерівних каналах без детермінованої політики.',
        'Чесність доказів: усі заміри `df-bit`, смуги і failover — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Таблиця асиметричної маршрутизації DCI та бюджету MTU.',
        'Політика перемикання на резервний MPLS і підготовки Warm-DR.',
        'Runbook `df-bit` перевірок, порогів зупинки та відкату.'
      ],
      gradingRubric: [
        { criterion: 'Асиметричний DCI й уникнення пастки ECMP', weight: 30, expectation: 'Усуває небезпечний ECMP різної затримки/MTU через `Local-Pref`/`MED` primary-backup.' },
        { criterion: 'Точна математика VXLAN + MPLS MTU', weight: 30, expectation: 'Рахує 50B VXLAN проти стелі `9000` і фіксує безпечні межі MSS/MTU.' },
        { criterion: 'Підготовка Warm-DR і домени відмов', weight: 20, expectation: 'Зберігає L3 Type-5 готовність без зайвого L2 і моделює втрату основного каналу.' },
        { criterion: 'Передперевірки, зупинка, відкат і захист', weight: 20, expectation: 'Вимагає `df-bit` на резерві до приймання, пороги зупинки і відповіді захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Спрямувати основний трафік `DR-GAMMA` через `2 × 10G` Carrier Ethernet (`mtu 9216`, `Local-Pref 200`), а `1 × 25G` IP/MPLS (`mtu 9000`, `Local-Pref 100`, `MED 500`) тримати як детермінований резерв. Обмежити внутрішній payload до `8900B` (`8900 + 50 = 8950 <= 9000`), щоб при переході на MPLS пакети VXLAN не фрагментувалися.',
        addressingMatrix: [
          'Основний Carrier-Eth (`mtu 9216`, `Local-Pref 200`): `10.250.242.0/31`, `.2/31` (`2 × 10G = 20G`)',
          'Резервний IP/MPLS (`mtu 9000`, `Local-Pref 100`): `10.250.242.10/31` (`1 × 25G`, BFD `300ms×3`)',
          'Бюджет MTU: `8900B` payload + `50B` VXLAN = `8950B <= 9000B` MPLS (50B запасу під мітки MPLS)',
          'Warm-DR Overlay: `VRF-DR-REPL` (`L3VNI 50020`), підготовлений `VRF-CORP` (`L3VNI 50001`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `ping <alpha_Lo100> source loopback100 df-bit packet-size 8900` через MPLS має проходити на 100%.\n' +
          '2. Тест перемикання: вимкнути `2 × 10G` Carrier-Eth і підтвердити перехід на `25G MPLS` за <1с без зависання TCP реплікації.\n' +
          '3. Зупинка і відкат: стоп при втраті `df-bit 8900` на MPLS або появі нерівного ECMP. Відкат через `checkpoint pre-dr-wan` (<3 хв); зміна MSS потребує перезапуску довгих TCP-сесій реплікації.\n' +
          '4. Питання захисту: (a) Чому небезпечний ECMP між `10G mtu 9216` і `25G mtu 9000`? (b) Як порахувати безпечний MTU для VXLAN поверх MPLS? (c) Навіщо тримати Warm-DR на L3 Type-5?'
      }
    },
    {
      title: 'Projekt 67: Regionalny ośrodek Cold/Warm DR na asymetrycznym WAN/DCI i łączach o różnym MTU',
      roleFocus: 'Architekt WAN i DCI · Polityka asymetrycznych łącz, budżet MTU i uruchomienie Warm-DR',
      businessDrivers:
        'Podłącz kompaktowy ośrodek `DR-GAMMA` (2 Spine, 4 Leaf, 2 BGW) do `ISN-CORE` przez zróżnicowane łącza regionalne: 2×10G Carrier Ethernet (`MTU 9216`) oraz zapasowy 1×25G IP/MPLS VPN (`MTU 9000` limit, 14 ms RTT), zapobiegając czarnym dziurom jumbo i przeciążeniom nierównego ECMP.',
      requirements: [
        'Polityka asymetrycznych łącz vs ECMP: wyjaśnij, czemu równokosztowy ECMP na 2×10G + 1×25G o różnym MTU/opóźnieniu zapycha łącza 10G; ustaw Primary (`Local-Pref 200`) na Carrier-Eth i Hot-Backup (`Local-Pref 100`) na MPLS.',
        'Inżynieria mieszanego MTU i narzutu VXLAN: przy 50-bajtowym nagłówku VXLAN na limicie MPLS `9000` wylicz bezpieczny payload (`8900`–`8950`) i zweryfikuj `ip tcp adjust-mss` / `df-bit`.',
        'Warm-DR na L3 Type-5 i pre-staging: utrzymuj `DR-GAMMA` w L3 standby (`VRF-DR-REPL` + szablony `VRF-CORP` w NDFC) bez zbędnego rozciągania L2.',
        'Prechecki, test przełączenia na MPLS, abort i rollback: przetestuj `df-bit` na obu ścieżkach, zdefiniuj progi przerwania i granice wycofania.'
      ],
      constraints: [
        'Uczciwość MTU: nigdy nie zakładaj `MTU 9216` na ścieżce zapasowej MPLS ograniczonej do `9000`.',
        'Zakaz ślepego ECMP po nierównych łączach bez deterministycznej polityki.',
        'Uczciwość dowodów: wszystkie pomiary `df-bit`, pasma i failover to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Tabela asymetrycznego routingu DCI i budżetu MTU.',
        'Polityka przełączania na zapas MPLS oraz pre-staging Warm-DR.',
        'Runbook testów `df-bit`, progów przerwania i wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Routing asymetryczny DCI i unikanie pułapki ECMP', weight: 30, expectation: 'Eliminuje ryzyko ECMP na łączach o różnym opóźnieniu/MTU przez `Local-Pref`/`MED`.' },
        { criterion: 'Dokładna matematyka MTU VXLAN + MPLS', weight: 30, expectation: 'Liczy 50B VXLAN wobec limitu `9000` i wymusza bezpieczne limity MSS/MTU.' },
        { criterion: 'Pre-staging Warm-DR i domeny awarii', weight: 20, expectation: 'Utrzymuje gotowość L3 Type-5 bez zbędnego L2 i modeluje awarię łącza głównego.' },
        { criterion: 'Prechecki, abort, rollback i obrona', weight: 20, expectation: 'Wymaga testu `df-bit` na zapasie przed odbiorem, progów abort i odpowiedzi obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Kieruj ruch główny `DR-GAMMA` przez `2 × 10G` Carrier Ethernet (`mtu 9216`, `Local-Pref 200`), a `1 × 25G` IP/MPLS (`mtu 9000`, `Local-Pref 100`, `MED 500`) zachowaj jako deterministyczny zapas. Ogranicz wewnętrzny payload do `8900B` (`8900 + 50 = 8950 <= 9000`), aby po przełączeniu na MPLS pakiety VXLAN nie ulegały fragmentacji.',
        addressingMatrix: [
          'Główny Carrier-Eth (`mtu 9216`, `Local-Pref 200`): `10.250.242.0/31`, `.2/31` (`2 × 10G = 20G`)',
          'Zapasowy IP/MPLS (`mtu 9000`, `Local-Pref 100`): `10.250.242.10/31` (`1 × 25G`, BFD `300ms×3`)',
          'Budżet MTU: `8900B` payload + `50B` VXLAN = `8950B <= 9000B` MPLS (50B marginesu na etykiety MPLS)',
          'Warm-DR Overlay: `VRF-DR-REPL` (`L3VNI 50020`), przygotowany `VRF-CORP` (`L3VNI 50001`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck: `ping <alpha_Lo100> source loopback100 df-bit packet-size 8900` przez MPLS musi przejść w 100%.\n' +
          '2. Test awarii: wyłącz `2 × 10G` Carrier-Eth i potwierdź przejście na `25G MPLS` w <1s bez zawieszenia sesji TCP replikacji.\n' +
          '3. Przerwanie i rollback: przerwij przy błędzie `df-bit 8900` na MPLS lub nierównym ECMP. Cofnięcie przez `checkpoint pre-dr-wan` (<3 min); zmiana MSS wymaga odświeżenia długich sesji TCP replikacji.\n' +
          '4. Pytania obrony: (a) Czemu ECMP na `10G mtu 9216` i `25G mtu 9000` jest groźny? (b) Jak wyliczyć bezpieczne MTU VXLAN na DCI MPLS? (c) Czemu utrzymywać Warm-DR w L3 Type-5?'
      }
    }
  );

  // #68: Dual-Carrier DCI Capacity, SRLG Path Diversity & Encryption Design
  regArch(
    {
      id: 'arch-ms-dci-capacity-diversity',
      title: 'Capstone 68: Dual-Carrier DCI Capacity, SRLG Path Diversity & Line-Rate Encryption Design',
      roleFocus: 'Optical & DCI Security Architect · SRLG Physical Diversity, MACsec/CloudSec Overhead & N-1 Capacity Sizing',
      businessDrivers:
        'EuroForge compliance (NIS2 / ISO 27001) mandates wire-speed cryptographic confidentiality on all inter-DC links between `DC-ALPHA` and `DC-BETA` with zero single fiber duct or carrier failure capable of severing connectivity. Peak cross-site replication and east-west traffic is 160 Gbps.',
      requirements: [
        'Encryption Architecture Trade-Off: Compare (a) router IPsec tunnels (rejected—CPU/tunnel-MTU bottleneck at 100G), (b) optical L1 DWDM encryption only, and (c) NX-OS hardware line-rate `MACsec` (`802.1AE` GCM-AES-XPN-256) on BGW↔ISN / `CloudSec` across ISN-to-ISN. Account for exact SecTAG + ICV byte overhead (`32B`–`40B`) inside the `9216` MTU budget.',
        'Strict SRLG & Dual-Carrier Sizing: Provision 2×100G on `Carrier-North` (`SRLG-101`, Northern rail duct) and 2×100G on `Carrier-South` (`SRLG-102`, Southern highway duct) across disjoint ISN routers (`ISN-RTR-01` North, `ISN-RTR-02` South) so losing an entire carrier leaves 200G active for 160G peak (80% utilization).',
        'Key Management, BFD & Hitless Key Rollover: Specify MKA (`MACsec Key Agreement`) primary/fallback CKN/CAK rotation without dropping BGP/BFD (`150ms×3`), and verify ECMP entropy across encrypted outer frames.',
        'Prechecks, Carrier-Cut Simulation, Abort Gates & Rollback: Verify zero shared manhole/conduit SRLGs, `df-bit` MTU with MACsec active, abort thresholds, and rollback.'
      ],
      constraints: [
        'Zero Shared Ducts or PoPs: `Carrier-North` and `Carrier-South` must have audited disjoint `SRLG` paths from building entry vaults (`MPOE-A` / `MPOE-B`).',
        'Line-Rate Zero-Packet-Drop Policy: Encryption must occur in hardware ASICs (`FX2`/`GX`), never software punt.',
        'Evidence Honesty: All encryption throughput, optical OSNR, and failover metrics are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Dual-Carrier SRLG & MPOE Entry Diversity Diagram.',
        'VXLAN + MACsec MTU Overhead & N-1 Capacity Calculation Sheet.',
        'MKA Key Rotation, Carrier-Failover Prechecks, Abort Gates & Rollback Plan.'
      ],
      gradingRubric: [
        { criterion: 'Hardware Encryption Choice & MTU Overhead Math', weight: 30, expectation: 'Selects ASIC `MACsec`/`CloudSec` over IPsec at 100G and verifies 9000 + 50 VXLAN + 32 MACsec <= 9216.' },
        { criterion: 'True SRLG Diversity & N-1 Capacity Sizing', weight: 30, expectation: 'Separates `MPOE-A`/`MPOE-B` and carriers onto disjoint `ISN` routers; proves 200G >= 160G peak on carrier loss.' },
        { criterion: 'MKA Key Rotation & BFD Stability', weight: 20, expectation: 'Specifies `must-secure` / dual-CKN hitless MKA rotation and hardware ECMP hashing.' },
        { criterion: 'Prechecks, Abort Gates, Rollback & Defense', weight: 20, expectation: 'Requires SRLG audit + `df-bit` post-MACsec proof, abort on CAK mismatch, and crisp defense answers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Terminate `Carrier-North` (`2 × 100G`, `SRLG-101`, `MPOE-A`) on `ISN-RTR-01` and `Carrier-South` (`2 × 100G`, `SRLG-102`, `MPOE-B`) on `ISN-RTR-02`, with dual BGWs cross-connected to both ISNs (`400G` aggregate; `200G` survives full carrier outage at 80% load for 160G peak). Enable hardware line-rate `802.1AE MACsec` (`GCM-AES-XPN-256`) on BGW–ISN and ISN–ISN 100G links (or `CloudSec` across untrusted carrier L2), retaining `9216` L2/L3 interface MTU so `9000B + 50B VXLAN + 32B MACsec = 9082B` clears cleanly. Use dual-key hitless MKA rollover (`primary-key` + `fallback-key`) and `BFD 150ms×3`.',
        addressingMatrix: [
          'Carrier-North (`SRLG-101`, `ISN-RTR-01`): `2 × 100G` (`10.250.244.0/31`, `.2/31`), MACsec `XPN-256`, `MPOE-A` entry',
          'Carrier-South (`SRLG-102`, `ISN-RTR-02`): `2 × 100G` (`10.250.244.10/31`, `.12/31`), MACsec `XPN-256`, `MPOE-B` entry',
          'MTU Budget: `9000B` inner + `50B` VXLAN + `32B` MACsec (`SecTAG` 16B + `ICV` 16B) = `9082B <= 9216B` (`134B` margin)',
          'N-1 Capacity Check (Simulated): 400G healthy (40% load at 160G peak) → 1 carrier cut leaves 200G (80% load, zero drop)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks: Confirm `show macsec mka session` is `Secured` with `AES-GCM-XPN-256`, `show macsec policy` uses `must-secure`, and `ping df-bit packet-size 9050` passes post-MACsec across all 4×100G DCI links.\n' +
          '2. Carrier-Cut Test: Shut `ISN-RTR-01` North circuits; verify traffic shifts to `Carrier-South` in <300ms (BFD) with zero packet drops at simulated 160G load.\n' +
          '3. Abort & Rollback: Abort if MKA session stays `Init` or `Pending`, if `MACsec` ICV errors increment, or if `df-bit` fails. Rollback via `checkpoint pre-macsec` (<2 min); temporarily dropping `must-secure` requires security waiver.\n' +
          '4. Defense Questions: (a) Why hardware `MACsec` instead of router IPsec at 100G DCI? (b) How can two "diverse" carriers still fail in the same fiber cut (SRLG/MPOE trap)? (c) How does MKA rotate keys without tearing down BGP?'
      }
    },
    {
      title: 'Проєкт 68: Двопровайдерна ємність DCI, рознесення SRLG і лінійне шифрування',
      roleFocus: 'Архітектор оптики та безпеки DCI · Фізична диверсифікація SRLG, накладні витрати MACsec/CloudSec і запас N-1',
      businessDrivers:
        'Вимоги NIS2 / ISO 27001 зобовʼязують шифрувати весь міжмайданчиковий трафік `DC-ALPHA` ↔ `DC-BETA` на швидкості лінії без жодного спільного кабельного каналу чи провайдера. Піковий трафік реплікації та east-west становить 160 Gbps.',
      requirements: [
        'Порівняння методів шифрування: оцінити (a) IPsec на маршрутизаторах (відкинуто через вузьке місце CPU/MTU на 100G), (b) лише оптичне L1-шифрування та (c) апаратний `MACsec` (`802.1AE` XPN-256) / `CloudSec` з урахуванням `32B`–`40B` SecTAG+ICV у бюджеті `9216` MTU.',
        'Сувора диверсифікація SRLG і провайдерів: завести 2×100G `Carrier-North` (`SRLG-101`, ввід `MPOE-A`) на `ISN-RTR-01` і 2×100G `Carrier-South` (`SRLG-102`, ввід `MPOE-B`) на `ISN-RTR-02`, щоб при втраті цілого провайдера лишалося 200G (80% для 160G піку).',
        'Керування ключами MKA та BFD: налаштувати безшовну ротацію ключів MKA (`primary`/`fallback`) без розриву BGP/BFD (`150ms×3`).',
        'Передперевірки, симуляція обриву провайдера, зупинка та відкат: аудит SRLG, `df-bit` поверх MACsec, пороги зупинки й відкат.'
      ],
      constraints: [
        'Нуль спільних колодязів або вводів: `Carrier-North` і `Carrier-South` мають підтверджені різні `SRLG` від `MPOE-A`/`MPOE-B`.',
        'Апаратне шифрування без втрат: шифрування лише в ASIC (`FX2`/`GX`), без софтверного punt.',
        'Чесність доказів: усі оцінки пропускної здатності, OSNR і failover — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Діаграма рознесення SRLG і вводів MPOE-A/MPOE-B.',
        'Розрахунок бюджету MTU (VXLAN + MACsec) і ємності N-1.',
        'План ротації ключів MKA, перевірки обриву провайдера, зупинки й відкату.'
      ],
      gradingRubric: [
        { criterion: 'Вибір апаратного шифрування та математика MTU', weight: 30, expectation: 'Обирає ASIC `MACsec`/`CloudSec` проти IPsec і доводить `9000 + 50 + 32 <= 9216`.' },
        { criterion: 'Реальна диверсифікація SRLG та запас N-1', weight: 30, expectation: 'Розділяє `MPOE-A`/`MPOE-B` і `ISN`, підтверджує 200G >= 160G при втраті провайдера.' },
        { criterion: 'Безшовна ротація MKA і стабільність BFD', weight: 20, expectation: 'Описує `must-secure` із подвійним CKN для ротації та апаратне хешування ECMP.' },
        { criterion: 'Передперевірки, зупинка, відкат і захист', weight: 20, expectation: 'Перевіряє SRLG + `df-bit` після MACsec, зупинку при помилках CAK і відповіді захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Завести `Carrier-North` (`2×100G`, `SRLG-101`, `MPOE-A`) на `ISN-RTR-01` і `Carrier-South` (`2×100G`, `SRLG-102`, `MPOE-B`) на `ISN-RTR-02` (400G разом; 200G при N-1 витримують 160G пік на 80%). Увімкнути апаратний `802.1AE MACsec` (`XPN-256`) з `mtu 9216` (`9000 + 50 VXLAN + 32 MACsec = 9082 <= 9216`), безшовною ротацією MKA і `BFD 150ms×3`.',
        addressingMatrix: [
          'Carrier-North (`SRLG-101`, `ISN-RTR-01`): `2 × 100G` (`10.250.244.0/31`, `.2/31`), `XPN-256`, `MPOE-A`',
          'Carrier-South (`SRLG-102`, `ISN-RTR-02`): `2 × 100G` (`10.250.244.10/31`, `.12/31`), `XPN-256`, `MPOE-B`',
          'Бюджет MTU: `9000B` + `50B` VXLAN + `32B` MACsec = `9082B <= 9216B` (134B запас)',
          'Запас N-1 (Simulated): 400G штатно (40%) → 200G при відмові провайдера (80% для 160G)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `show macsec mka session` у `Secured` (`XPN-256`), `must-secure`, `ping df-bit packet-size 9050` проходить на 4×100G.\n' +
          '2. Тест обриву провайдера: вимкнути `ISN-RTR-01` North; перемикання на `Carrier-South` за <300мс.\n' +
          '3. Зупинка і відкат: стоп при `Pending` MKA, помилках ICV або провалі `df-bit`. Відкат `checkpoint pre-macsec` (<2 хв); зняття `must-secure` потребує погодження безпеки.\n' +
          '4. Питання захисту: (a) Чому апаратний `MACsec` кращий за IPsec на 100G? (b) Як два «різні» провайдери падають від одного обриву кабелю (SRLG/MPOE)? (c) Як MKA оновлює ключі без падіння BGP?'
      }
    },
    {
      title: 'Projekt 68: Pojemność DCI dwóch operatorów, rozłączność SRLG i szyfrowanie liniowe',
      roleFocus: 'Architekt Optyki i Bezpieczeństwa DCI · Fizyczna dywersyfikacja SRLG, narzut MACsec/CloudSec i zapas N-1',
      businessDrivers:
        'Wymogi NIS2 / ISO 27001 narzucają szyfrowanie z prędkością linii na wszystkich łączach międzyośrodkowych `DC-ALPHA` ↔ `DC-BETA` bez pojedynczego wspólnego kanału kablowego czy operatora. Szczytowy ruch replikacji i east-west wynosi 160 Gbps.',
      requirements: [
        'Porównanie szyfrowania: oceń (a) IPsec na routerach (odrzucone przez wąskie gardło CPU/MTU przy 100G), (b) szyfrowanie optyczne L1 oraz (c) sprzętowy `MACsec` (`802.1AE` XPN-256) / `CloudSec` z wyliczeniem `32B`–`40B` SecTAG+ICV w budżecie `9216` MTU.',
        'Ścisłe SRLG i wymiarowanie dwóch operatorów: podłącz 2×100G `Carrier-North` (`SRLG-101`, wejście `MPOE-A`) do `ISN-RTR-01` i 2×100G `Carrier-South` (`SRLG-102`, wejście `MPOE-B`) do `ISN-RTR-02`, aby awaria całego operatora zostawiała 200G (80% obciążenia dla 160G szczytu).',
        'Zarządzanie kluczami MKA i BFD: zaprojektuj bezprzerwową rotację kluczy MKA (`primary`/`fallback`) bez zrywania BGP/BFD (`150ms×3`).',
        'Prechecki, symulacja cięcia operatora, abort i rollback: audyt SRLG, `df-bit` nad MACsec, progi przerwania i rollback.'
      ],
      constraints: [
        'Zero wspólnych studzienek czy wejść: `Carrier-North` i `Carrier-South` muszą mieć zaudytowane rozłączne `SRLG` od `MPOE-A`/`MPOE-B`.',
        'Szyfrowanie sprzętowe bez strat: wyłącznie w układach ASIC (`FX2`/`GX`), bez przełączania programowego.',
        'Uczciwość dowodów: wszystkie pomiary przepustowości, OSNR i failover to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram rozłączności SRLG i wejść MPOE-A/MPOE-B.',
        'Arkusz budżetu MTU (VXLAN + MACsec) i zapasu N-1.',
        'Plan rotacji MKA, testów awarii operatora, progów abort i wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Wybór szyfrowania sprzętowego i matematyka MTU', weight: 30, expectation: 'Wybiera ASIC `MACsec`/`CloudSec` zamiast IPsec i dowodzi `9000 + 50 + 32 <= 9216`.' },
        { criterion: 'Prawdziwe SRLG i wymiarowanie N-1', weight: 30, expectation: 'Rozdziela `MPOE-A`/`MPOE-B` i `ISN`, potwierdzając 200G >= 160G po utracie operatora.' },
        { criterion: 'Rotacja MKA i stabilność BFD', weight: 20, expectation: 'Określa `must-secure` z podwójnym CKN oraz sprzętowe haszowanie ECMP.' },
        { criterion: 'Prechecki, abort, rollback i obrona', weight: 20, expectation: 'Wymaga audytu SRLG + `df-bit` po MACsec, abort przy błędach CAK i obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zakończ `Carrier-North` (`2×100G`, `SRLG-101`, `MPOE-A`) na `ISN-RTR-01` i `Carrier-South` (`2×100G`, `SRLG-102`, `MPOE-B`) na `ISN-RTR-02` (400G łącznie; 200G przy N-1 przenosi 160G szczytu przy 80%). Włącz sprzętowy `802.1AE MACsec` (`XPN-256`) przy `mtu 9216` (`9000 + 50 VXLAN + 32 MACsec = 9082 <= 9216`), bezprzerwową rotację MKA i `BFD 150ms×3`.',
        addressingMatrix: [
          'Carrier-North (`SRLG-101`, `ISN-RTR-01`): `2 × 100G` (`10.250.244.0/31`, `.2/31`), `XPN-256`, `MPOE-A`',
          'Carrier-South (`SRLG-102`, `ISN-RTR-02`): `2 × 100G` (`10.250.244.10/31`, `.12/31`), `XPN-256`, `MPOE-B`',
          'Budżet MTU: `9000B` + `50B` VXLAN + `32B` MACsec = `9082B <= 9216B` (134B zapasu)',
          'Zapas N-1 (Simulated): 400G w normie (40%) → 200G przy awarii operatora (80% dla 160G)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck: `show macsec mka session` w stanie `Secured` (`XPN-256`), `must-secure`, `ping df-bit packet-size 9050` przechodzi na wszystkich 4×100G.\n' +
          '2. Test cięcia operatora: wyłącz `ISN-RTR-01` North; przełączenie na `Carrier-South` w <300ms.\n' +
          '3. Przerwanie i rollback: przerwij przy `Pending` MKA, błędach ICV lub błędzie `df-bit`. Cofnięcie `checkpoint pre-macsec` (<2 min); wyłączenie `must-secure` wymaga wyjątku bezpieczeństwa.\n' +
          '4. Pytania obrony: (a) Czemu sprzętowy `MACsec` bije IPsec przy 100G? (b) Jak dwóch „różnych” operatorów może paść przez jedno cięcie kabla (SRLG/MPOE)? (c) Jak MKA zmienia klucze bez zrywania BGP?'
      }
    }
  );

  // #69: Multi-Site Multi-Tenant Shared Services & Hub VRF Placement
  regArch(
    {
      id: 'arch-ms-multi-tenant-shared-svc',
      title: 'Capstone 69: Multi-Site Multi-Tenant Shared Services & Hub VRF Placement',
      roleFocus: 'Multi-Tenant EVPN Architect · Route-Target Leaking Hygiene, Anti-Transitive Filtering & Local-Site Preference',
      businessDrivers:
        'EuroForge hosts four strictly isolated tenant VRFs (`VRF-CORP`, `VRF-MFG`, `VRF-FINANCE`, `VRF-PARTNER`) across `DC-ALPHA` and `DC-BETA` that all require low-latency access to centralized `VRF-SHARED` (Infoblox DNS/DHCP, Active Directory, PKI, SIEM) deployed redundantly in both sites.',
      requirements: [
        'Shared-Services Architecture vs Alternative Models: Compare (a) duplicating shared servers into every VRF, (b) hairpinning all shared-service flows through perimeter NGFWs, and (c) Hub-and-Spoke `VRF-SHARED` (`L3VNI 50050`) EVPN Type-5 route-leaking with site-local preference (`MED`/`Local-Pref`) + strict prefix-list filtering.',
        'Transitive Leak Prevention: Design `export map` / `import map` Route-Target policies (`RT 65100:50050` for shared services vs per-tenant RTs) guaranteeing `VRF-FINANCE` and `VRF-PARTNER` NEVER reach each other through `VRF-SHARED` (neither directly nor via BGP re-advertisement).',
        'Local-Site Preference Over DCI: Ensure `DC-ALPHA` tenants hit `DC-ALPHA` DNS/AD (`10.200.1.0/24`) locally and `DC-BETA` tenants hit `DC-BETA` DNS/AD (`10.200.2.0/24`) locally, failing over across Multi-Site BGWs only when local shared-service nodes fail.',
        'Capacity Math, Failure Domains, Prechecks, Abort Gates & Rollback: Verify RIB/TCAM scale across 5 VRFs, test leak isolation, and set abort/rollback gates.'
      ],
      constraints: [
        'Zero Cross-Tenant Reachability: `VRF-FINANCE` ↔ `VRF-PARTNER` ping/TCP must fail 100% of the time unless explicitly brokering via an external firewall.',
        'No Unfiltered `route-target both`: Automatic symmetric RT import/export between `VRF-SHARED` and tenants without prefix-list/route-map filtering is forbidden.',
        'Evidence Honesty: All TCAM counts, traceroutes, and failover timings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Hub-and-Spoke `VRF-SHARED` Multi-Site RT Import/Export Matrix.',
        'Anti-Transitive Route-Map & Local-Site Preference Policy Design.',
        'Cross-Tenant Isolation Verification, Abort Criteria & Rollback Plan.'
      ],
      gradingRubric: [
        { criterion: 'Hub VRF Placement & Local-Site Affinity', weight: 25, expectation: 'Keeps shared-service traffic local per site via distinct site subnets/metrics and fails over cleanly across BGW.' },
        { criterion: 'Anti-Transitive RT Leaking Discipline', weight: 30, expectation: 'Uses `export map`/`import map` + distinct Hub RT so tenant A never learns tenant B routes via `VRF-SHARED`.' },
        { criterion: 'Capacity, TCAM Scale & Failure Domains', weight: 25, expectation: 'Calculates VRF route multiplication (4 tenants × shared prefixes) and models single-site shared-service loss.' },
        { criterion: 'Isolation Tests, Abort Gates & Defense Qs', weight: 20, expectation: 'Includes negative cross-tenant tests, abort on unintended route import, rollback, and defense Qs.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `VRF-SHARED` (`L3VNI 50050`) on leaves hosting shared infrastructure in both `DC-ALPHA` (`10.200.1.0/24`) and `DC-BETA` (`10.200.2.0/24`), plus a summary/anycast service tier (`10.200.10.0/24`) with lower `MED` (`10`) in the local site. Use EVPN `Type-5` Hub-and-Spoke RT leaking: `VRF-SHARED` exports ONLY `10.200.0.0/16` tagged with `RT 65100:50050` via an `export map` (never re-exporting learned tenant prefixes!), while each tenant VRF imports `RT 65100:50050` with a strict `import map` permitting only `10.200.0.0/16` and exports its own tenant subnet tagged with a Hub-inbound RT (`65100:50051`) that only `VRF-SHARED` imports.',
        addressingMatrix: [
          'Hub VRF: `VRF-SHARED` (`L3VNI 50050`, Export `RT 65100:50050` restricted to `10.200.0.0/16` only; Import `RT 65100:50051`)',
          'Tenant VRFs (`VRF-CORP 50001`, `VRF-MFG 50002`, `VRF-FINANCE 50005`, `VRF-PARTNER 50006`): Import `RT 65100:50050` (`prefix-list SHARED-ONLY`); Export own subnet with `RT 65100:50051` + own VRF RT',
          'Local Affinity: `DC-ALPHA` advertises `10.200.1.0/24` (`MED 10`) & `10.200.10.0/24` (`MED 10` locally, `MED 100` cross-site); `DC-BETA` mirrors `10.200.2.0/24`',
          'Scale Math (Simulated): ~400 tenant subnets + 40 shared prefixes × 4 tenant VRFs = ~2,000 IPv4 FIB entries per leaf (well inside 93180YC-FX3 TCAM limits)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Isolation Proof: `show ip route vrf VRF-FINANCE` must show ONLY `VRF-FINANCE` + `10.200.0.0/16` shared routes and ZERO `VRF-PARTNER` prefixes; `ping vrf VRF-FINANCE <partner_ip>` must fail 100%.\n' +
          '2. Local Affinity & Failover: `traceroute` from `DC-ALPHA` tenant reaches local `10.200.1.10` (0 DCI hops); shut local DNS node and confirm failover across BGW to `DC-BETA` in <2s.\n' +
          '3. Abort & Rollback: Abort immediately if any tenant VRF learns another tenant\'s prefix in `show bgp vrf` or if local traffic hairpins across DCI. Rollback via `checkpoint pre-shared-vrf` (<3 min); removing leaked RTs breaks shared DNS/AD reachability until restored.\n' +
          '4. Defense Questions: (a) How can naive VRF route leaking accidentally bridge `VRF-FINANCE` to `VRF-PARTNER`? (b) Why must `VRF-SHARED` use an `export map` filtering out learned tenant routes? (c) How do you keep shared-service traffic inside the local site?'
      }
    },
    {
      title: 'Проєкт 69: Багатомайданчикові спільні сервіси (Multi-Tenant Shared Services) і розміщення Hub VRF',
      roleFocus: 'Архітектор мультитенантного EVPN · Гігієна витоку Route-Target, блокування транзиту й локальна перевага',
      businessDrivers:
        'EuroForge обслуговує чотири ізольовані тенанти (`VRF-CORP`, `VRF-MFG`, `VRF-FINANCE`, `VRF-PARTNER`) у `DC-ALPHA` та `DC-BETA`, яким потрібен низьколатентний доступ до центрального `VRF-SHARED` (Infoblox DNS/DHCP, AD, PKI, SIEM), розгорнутого в обох ЦОД.',
      requirements: [
        'Модель Shared Services проти альтернатив: порівняти дублювання серверів у кожен VRF, транзит через периметровий NGFW і Hub-and-Spoke `VRF-SHARED` (`L3VNI 50050`) через `EVPN Type-5` із локальною перевагою.',
        'Запобігання транзитному витоку: побудувати `export map` / `import map` для Route-Target (`RT 65100:50050`), щоб `VRF-FINANCE` і `VRF-PARTNER` ніколи не побачили маршрути один одного через `VRF-SHARED`.',
        'Локальна перевага поверх DCI: забезпечити звернення клієнтів `DC-ALPHA` до локального `DC-ALPHA` DNS/AD (`10.200.1.0/24`) і перехід через BGW лише при відмові локальних вузлів.',
        'Ємність RIB/TCAM, тестування ізоляції, пороги зупинки й відкат.'
      ],
      constraints: [
        'Нуль міжтенантного транзиту: `VRF-FINANCE` ↔ `VRF-PARTNER` мають бути повністю недосяжні один для одного без явного фаєрволу.',
        'Заборона неконтрольованого `route-target both` без `prefix-list` / `route-map`.',
        'Чесність доказів: усі оцінки TCAM, traceroute і перемикання — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця імпорту/експорту RT для Hub-and-Spoke `VRF-SHARED`.',
        'Політика антитранзитного `route-map` і локальної переваги сайту.',
        'Тести міжтенантної ізоляції, критерії зупинки та план відкату.'
      ],
      gradingRubric: [
        { criterion: 'Розміщення Hub VRF і локальна спорідненість', weight: 25, expectation: 'Залишає трафік спільних сервісів усередині сайту і перемикає через BGW лише при відмові.' },
        { criterion: 'Дисципліна антитранзитного витоку RT', weight: 30, expectation: 'Використовує `export map`/`import map` і окремі Hub RT, щоб тенанти не вчили маршрути одне одного.' },
        { criterion: 'Масштабування TCAM і домени відмов', weight: 25, expectation: 'Рахує множення маршрутів у 5 VRF і моделює відмову вузлів спільних сервісів одного сайту.' },
        { criterion: 'Тести ізоляції, зупинка та захист', weight: 20, expectation: 'Містить негативні тести між тенантами, стоп при витоку префікса і питання захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `VRF-SHARED` (`L3VNI 50050`) в обох ЦОД (`10.200.1.0/24` у `DC-ALPHA`, `10.200.2.0/24` у `DC-BETA`) з локальним `MED 10`. Через `EVPN Type-5` `VRF-SHARED` експортує ТІЛЬКИ `10.200.0.0/16` із `RT 65100:50050` через `export map` (без реекспорту тенантів), а тенанти імпортують `RT 65100:50050` через `prefix-list` і експортують свої підмережі з вхідним RT `65100:50051` лише для `VRF-SHARED`.',
        addressingMatrix: [
          'Hub VRF: `VRF-SHARED` (`L3VNI 50050`, Export `RT 65100:50050` лише `10.200.0.0/16`; Import `RT 65100:50051`)',
          'Тенантні VRF (`50001`, `50002`, `50005`, `50006`): Import `RT 65100:50050` (`SHARED-ONLY`); Export свого префікса з `RT 65100:50051`',
          'Локальна перевага: `DC-ALPHA` `10.200.1.0/24` (`MED 10`), `DC-BETA` `10.200.2.0/24`',
          'Масштаб (Simulated): ~2,000 маршрутів FIB на leaf (вільно в межах TCAM 93180YC-FX3)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки й ізоляція: `show ip route vrf VRF-FINANCE` показує лише свої маршрути + `10.200.0.0/16`, нуль префіксів `VRF-PARTNER`.\n' +
          '2. Локальність і failover: `traceroute` із `DC-ALPHA` іде на локальний `10.200.1.10` (0 хопів DCI); при зупинці локального DNS перемикається на `DC-BETA` за <2с.\n' +
          '3. Зупинка і відкат: стоп при появі чужого тенантного префікса або DCI-петлі. Відкат через `checkpoint pre-shared-vrf` (<3 хв).\n' +
          '4. Питання захисту: (a) Як наївний route-leaking зʼєднує два ізольованих тенанти? (b) Навіщо `export map` на `VRF-SHARED`? (c) Як утримувати звернення до DNS/AD локально?'
      }
    },
    {
      title: 'Projekt 69: Usługi współdzielone Multi-Tenant w Multi-Site i umiejscowienie Hub VRF',
      roleFocus: 'Architekt Multi-Tenant EVPN · Higiena wycieku Route-Target, blokada tranzytu i lokalna preferencja',
      businessDrivers:
        'EuroForge utrzymuje cztery odizolowane VRF najemców (`VRF-CORP`, `VRF-MFG`, `VRF-FINANCE`, `VRF-PARTNER`) w `DC-ALPHA` i `DC-BETA`, które potrzebują niskoopóźnieniowego dostępu do wspólnego `VRF-SHARED` (DNS/DHCP Infoblox, AD, PKI, SIEM) działającego w obu ośrodkach.',
      requirements: [
        'Model Shared Services vs alternatywy: porównaj duplikację serwerów w każdym VRF, ruch przez NGFW brzegowy oraz Hub-and-Spoke `VRF-SHARED` (`L3VNI 50050`) z `EVPN Type-5` i preferencją lokalnego ośrodka.',
        'Blokada wycieku tranzytowego: zaprojektuj polityki `export map` / `import map` Route-Target (`RT 65100:50050`), aby `VRF-FINANCE` i `VRF-PARTNER` nigdy nie osiągały się nawzajem przez `VRF-SHARED`.',
        'Preferencja lokalna nad DCI: zapewnij ruch najemców `DC-ALPHA` do lokalnego DNS/AD (`10.200.1.0/24`), przełączając przez BGW dopiero po awarii lokalnej.',
        'Skala RIB/TCAM, testy izolacji, bramki abort i rollback.'
      ],
      constraints: [
        'Zero osiągalności między najemcami: `VRF-FINANCE` ↔ `VRF-PARTNER` muszą być w 100% odizolowane bez jawnego firewalla.',
        'Zakaz niefiltrowanego `route-target both` bez `prefix-list` / `route-map`.',
        'Uczciwość dowodów: wszystkie wartości TCAM, traceroute i przełączania to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz importu/eksportu RT dla Hub-and-Spoke `VRF-SHARED`.',
        'Polityka antytranzytowych `route-map` i preferencji lokalnej.',
        'Testy izolacji najemców, progi przerwania i plan wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Umiejscowienie Hub VRF i lokalna preferencja', weight: 25, expectation: 'Zatrzymuje ruch usług wspólnych lokalnie i przełącza przez BGW wyłącznie przy awarii.' },
        { criterion: 'Dyscyplina antytranzytowego wycieku RT', weight: 30, expectation: 'Stosuje `export map`/`import map` i rozdzielne Hub RT, blokując wzajemne poznawanie tras najemców.' },
        { criterion: 'Skala TCAM i domeny awarii', weight: 25, expectation: 'Liczy mnożenie wpisów FIB dla 5 VRF i modeluje awarię węzłów wspólnych w jednym DC.' },
        { criterion: 'Testy izolacji, abort i obrona', weight: 20, expectation: 'Zawiera negatywne testy między najemcami, abort przy wycieku prefiksu i pytania obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `VRF-SHARED` (`L3VNI 50050`) w obu ośrodkach (`10.200.1.0/24` w `DC-ALPHA`, `10.200.2.0/24` w `DC-BETA`) z lokalnym `MED 10`. Przez `EVPN Type-5` `VRF-SHARED` eksportuje WYŁĄCZNIE `10.200.0.0/16` z `RT 65100:50050` przez `export map` (bez reeksportu najemców), a każdy VRF najemcy importuje `RT 65100:50050` z `prefix-list` i eksportuje własne podsieci z RT `65100:50051` tylko dla `VRF-SHARED`.',
        addressingMatrix: [
          'Hub VRF: `VRF-SHARED` (`L3VNI 50050`, Export `RT 65100:50050` tylko `10.200.0.0/16`; Import `RT 65100:50051`)',
          'VRF najemców (`50001`, `50002`, `50005`, `50006`): Import `RT 65100:50050` (`SHARED-ONLY`); Export własnych tras z `RT 65100:50051`',
          'Lokalna preferencja: `DC-ALPHA` `10.200.1.0/24` (`MED 10`), `DC-BETA` `10.200.2.0/24`',
          'Skala (Simulated): ~2,000 wpisów FIB na leafie (bezpieczny zapas TCAM 93180YC-FX3)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck i izolacja: `show ip route vrf VRF-FINANCE` pokazuje wyłącznie własne trasy + `10.200.0.0/16`, zero prefiksów `VRF-PARTNER`.\n' +
          '2. Lokalność i failover: `traceroute` z `DC-ALPHA` trafia do lokalnego `10.200.1.10` (0 hopów DCI); po wyłączeniu lokalnego DNS przełącza na `DC-BETA` w <2s.\n' +
          '3. Przerwanie i rollback: przerwij przy pojawieniu się prefiksu obcego najemcy lub pętli DCI. Cofnięcie przez `checkpoint pre-shared-vrf` (<3 min).\n' +
          '4. Pytania obrony: (a) Jak naiwny route-leaking potrafi połączyć dwa izolowane VRF-y? (b) Po co `export map` na `VRF-SHARED`? (c) Jak utrzymać ruch DNS/AD w lokalnym ośrodku?'
      }
    }
  );

  // #70: Stateful Active/Passive NGFW Inspection Without Cross-Site Hairpin Loops
  regArch(
    {
      id: 'arch-ms-stateful-fw-integration',
      title: 'Capstone 70: Stateful Active/Passive NGFW Inspection Without Cross-Site Hairpin Loops',
      roleFocus: 'Data Center Security & Routing Architect · Stateful Flow Symmetry, Site-Local Border Exit & Anti-Hairpin Engineering',
      businessDrivers:
        'EuroForge operates independent Active/Passive NGFW HA pairs behind Border Leaves in both `DC-ALPHA` and `DC-BETA` to inspect North-South internet/WAN traffic and Inter-VRF East-West flows. Previously, symmetric Anycast Type-5 defaults caused requests exiting `DC-ALPHA` NGFW to return via `DC-BETA` NGFW—triggering instant `tcp-non-syn` drops and 45 km DCI hairpin loops.',
      requirements: [
        'Stateful Symmetry Architecture vs Alternative Designs: Contrast (a) stretching one firewall HA cluster across 45 km DCI (rejected—state-sync latency and split-brain hazard), (b) asymmetric ECMP exit across both sites (breaks stateful inspection), and (c) Site-Local Active/Passive NGFWs with deterministic ingress/egress binding.',
        'Preventing Cross-Site Egress/Return Asymmetry: Combine site-local `VRF-lite` default-route preference (`local-preference 200` on `DC-ALPHA` Border Leaves for `DC-ALPHA` leaves, `100` for remote site via `Type-5`), site-specific `/24` or `/32` Type-5 route steering, and site-local outbound `SNAT` on internet edge so return traffic hits the exact same NGFW.',
        'Inter-VRF Inspection Without DCI Tromboning: Route Inter-VRF (`VRF-PARTNER` ↔ `VRF-CORP`) through the local site\'s NGFW (`VRF-transit` `no switchport` `/31` eBGP) rather than bouncing to the remote site\'s firewall unless the local HA pair completely fails.',
        'Prechecks, Firewall Failover Verification, Abort Gates & Rollback: Prove zero `tcp-non-syn` drops, validate single-NGFW HA failover, and define abort/rollback gates.'
      ],
      constraints: [
        'Zero Cross-Site Stateful Split: A TCP session inspected by `ALPHA-NGFW` must never return through `BETA-NGFW` in steady state.',
        'No NGFW Peering Over vPC SVI: All Border-Leaf ↔ NGFW BGP sessions use dedicated `no switchport` `/31` routed links.',
        'Evidence Honesty: All firewall session tables, `tcp-non-syn` counters, and failover timings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Site-Local Stateful NGFW Flow & Anti-Hairpin Routing Diagram.',
        'Border-Leaf `VRF-lite` `/31` eBGP, `Local-Pref`/`MED` & SNAT Symmetry Matrix.',
        'Flow Symmetry Verification, Abort Criteria & Rollback Runbook.'
      ],
      gradingRubric: [
        { criterion: 'Rejection of Stretched NGFW Cluster & Asymmetry Root Cause', weight: 25, expectation: 'Explains why cross-DCI HA firewall clustering fails and why Multi-Site `Type-5` defaults cause `tcp-non-syn`.' },
        { criterion: 'Deterministic Local-Exit & Return-Path Binding', weight: 30, expectation: 'Uses `Local-Pref`/site-local defaults, site-specific prefixes/SNAT, and `no switchport` `/31` BGP handoffs.' },
        { criterion: 'Inter-VRF Anti-Trombone & Failure Domains', weight: 25, expectation: 'Keeps inter-VRF inspection local per site and handles full HA NGFW pair loss safely.' },
        { criterion: 'Verification, Abort Gates, Rollback & Defense', weight: 20, expectation: 'Checks NGFW session tables/`tcp-non-syn` counters, defines abort thresholds, and answers defense Qs.' }
      ],
      referenceSolution: {
        hldSummary:
          'Keep independent Active/Passive HA NGFW pairs in `DC-ALPHA` and `DC-BETA`, connected to local Border Leaves via `no switchport` `/31` eBGP `VRF-lite` links. Eliminate cross-site `Type-5` default-route ambiguity by setting `local-preference 200` on site-local `0.0.0.0/0` received from the local Border Leaf and `local-preference 100` on remote-site defaults learned across BGWs, plus distinct outbound NAT pools (`198.51.100.0/26` in `DC-ALPHA`, `198.51.100.64/26` in `DC-BETA`) and host-specific `/32` or site-scoped subnets for inbound VIPs so forward and return packets always traverse the same site NGFW.',
        addressingMatrix: [
          'Border-Leaf ↔ NGFW `/31` (`no switchport`, `VRF-lite`): `DC-ALPHA` `10.251.1.0/31`..`.6/31`; `DC-BETA` `10.251.2.0/31`..`.6/31`',
          'Site-Local Default Determinism: Local Border `0.0.0.0/0` `Type-5` (`Local-Pref 200`, `MED 10`) vs Cross-BGW `0.0.0.0/0` (`Local-Pref 100`, `MED 500`)',
          'Symmetric Return Binding: `DC-ALPHA` SNAT `198.51.100.0/26` (RFC 5737), `DC-BETA` SNAT `198.51.100.64/26`; internal VIPs pinned per-site via GSLB/Type-5',
          'Inter-VRF Inspection: `VRF-PARTNER` (`L3VNI 50006`) → Local NGFW → `VRF-CORP` (`L3VNI 50001`) with `Local-Pref 200` on local firewall transit'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Symmetry Proof: Confirm `show bgp l2vpn evpn 0.0.0.0/0` on `DC-ALPHA` leaves selects `ALPHA-BL` (`Local-Pref 200`), NOT `BGW` (`Local-Pref 100`); verify zero `tcp-non-syn` drops on both NGFW pairs during bi-directional HTTP/SQL tests.\n' +
          '2. HA & Site Failover Test: Trigger Active→Passive NGFW HA failover inside `DC-ALPHA` (<1s state preserved); then simulate total `ALPHA-NGFW` failure to prove `0.0.0.0/0` falls back cleanly via BGWs to `DC-BETA`.\n' +
          '3. Abort & Rollback: Abort immediately if NGFW `tcp-non-syn` or `asymmetric-route` drops exceed 0, or if `DC-ALPHA` leaves prefer remote BGW `0.0.0.0/0`. Rollback via `checkpoint pre-fw-sym` (<3 min).\n' +
          '4. Defense Questions: (a) Why do stretched Active/Passive or Active/Active NGFWs across 45 km DCI create fragile failure domains? (b) How does a stretched subnet cause `tcp-non-syn` drops behind two site NGFWs? (c) Why ban BGP peering to NGFWs over a vPC SVI?'
      }
    },
    {
      title: 'Проєкт 70: Інтеграція Active/Passive NGFW без міжсайтових петель та асиметричних дропів',
      roleFocus: 'Архітектор безпеки ЦОД і маршрутизації · Симетрія stateful-потоків, локальний вихід на Border і захист від «шпильок»',
      businessDrivers:
        'EuroForge використовує незалежні пари Active/Passive NGFW у `DC-ALPHA` і `DC-BETA` для інспекції North-South та Inter-VRF трафіку. Раніше симетричний Anycast Type-5 призводив до виходу трафіку через NGFW `DC-ALPHA` і повернення через NGFW `DC-BETA` — із миттєвим дропом `tcp-non-syn` і петлею через DCI.',
      requirements: [
        'Архітектура симетрії NGFW проти альтернатив: порівняти розтягнутий кластер NGFW через 45 км DCI (відкинуто через затримку state-sync і split-brain) із незалежними локальними парами NGFW.',
        'Усунення міжсайтової асиметрії: поєднати локальний пріоритет `0.0.0.0/0` (`local-preference 200` від локального Border проти `100` через BGW), локальний `SNAT` пул на сайт і маршрутизацію `/32` або сайт-специфічних префіксів.',
        'Інспекція Inter-VRF без «тромбону»: замикати `VRF-PARTNER` ↔ `VRF-CORP` через локальний NGFW (`/31` `no switchport` `VRF-lite` eBGP), переходячи на сусідній сайт лише при повній відмові локальної пари.',
        'Передперевірки, тест failover NGFW, зупинка та відкат: нуль дропів `tcp-non-syn`, тестування HA і чіткі межі відкату.'
      ],
      constraints: [
        'Жодного розщеплення stateful-сесії між сайтами в штатному режимі.',
        'Заборона BGP-пірингу NGFW поверх vPC SVI — лише виділені `no switchport` `/31` лінки.',
        'Чесність доказів: усі лічильники сесій, `tcp-non-syn` і часи перемикання — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема локальних потоків NGFW і захисту від міжсайтових петель.',
        'Матриця `VRF-lite` `/31` eBGP, `Local-Pref`/`MED` і пулів SNAT.',
        'План перевірки симетрії, пороги зупинки й процедура відкату.'
      ],
      gradingRubric: [
        { criterion: 'Відмова від розтягнутого кластера NGFW і діагноз асиметрії', weight: 25, expectation: 'Пояснює ризики розтягнутого state-sync і причину дропів `tcp-non-syn` у Multi-Site.' },
        { criterion: 'Детермінована привʼязка виходу й повернення', weight: 30, expectation: 'Застосовує `Local-Pref`, сайт-специфічний SNAT/префікси і `/31` `no switchport`.' },
        { criterion: 'Inter-VRF без «тромбону» і домени відмов', weight: 25, expectation: 'Тримає інспекцію локально й передбачає чистий фолбек при втраті всієї пари NGFW.' },
        { criterion: 'Верифікація, зупинка, відкат і захист', weight: 20, expectation: 'Контролює `tcp-non-syn`, визначає пороги зупинки і дає точні відповіді захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Зберегти незалежні Active/Passive NGFW у `DC-ALPHA` та `DC-BETA` на `/31` `no switchport` eBGP `VRF-lite` лінках. Надати локальному `0.0.0.0/0` `Local-Pref 200` проти `100` через BGW і призначити окремі пули SNAT (`198.51.100.0/26` у `DC-ALPHA`, `198.51.100.64/26` у `DC-BETA`), щоб прямий і зворотний трафік завжди проходив крізь один і той самий NGFW.',
        addressingMatrix: [
          'Border ↔ NGFW `/31` (`no switchport`, `VRF-lite`): `DC-ALPHA` `10.251.1.0/31`..`.6/31`; `DC-BETA` `10.251.2.0/31`..`.6/31`',
          'Детермінізм `0.0.0.0/0`: локальний Border (`Local-Pref 200`, `MED 10`) проти BGW (`Local-Pref 100`, `MED 500`)',
          'Симетрія повернення: `DC-ALPHA` SNAT `198.51.100.0/26` (RFC 5737), `DC-BETA` SNAT `198.51.100.64/26`',
          'Inter-VRF: `VRF-PARTNER` (`50006`) → локальний NGFW → `VRF-CORP` (`50001`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `show bgp l2vpn evpn 0.0.0.0/0` обирає локальний Border (`Local-Pref 200`); нуль дропів `tcp-non-syn` на NGFW.\n' +
          '2. Тести відмов: HA-перемикання всередині `ALPHA-NGFW` (<1с без втрати сесій) і повна втрата пари з переходом `0.0.0.0/0` через BGW на `DC-BETA`.\n' +
          '3. Зупинка і відкат: стоп при будь-якому `tcp-non-syn` або виборі віддаленого `0.0.0.0/0`. Відкат `checkpoint pre-fw-sym` (<3 хв).\n' +
          '4. Питання захисту: (a) Чому небезпечно розтягувати кластер NGFW на 45 км DCI? (b) Як розтягнута підмережа ламає stateful NGFW? (c) Чому заборонений BGP із NGFW поверх vPC SVI?'
      }
    },
    {
      title: 'Projekt 70: Integracja stanowych NGFW Active/Passive bez pętli międzyośrodkowych i asymetrii',
      roleFocus: 'Architekt Bezpieczeństwa i Routingu DC · Symetria sesji stanowych, lokalne wyjście Border i ochrona przed hairpinem',
      businessDrivers:
        'EuroForge utrzymuje niezależne pary HA Active/Passive NGFW za Border Leafami w `DC-ALPHA` i `DC-BETA` dla ruchu North-South i Inter-VRF. Wcześniej domyślne trasy Anycast Type-5 powodowały wyjście przez NGFW w `DC-ALPHA` i powrót przez `DC-BETA`, dając dropy `tcp-non-syn` oraz pętle po DCI.',
      requirements: [
        'Architektura symetrii NGFW vs alternatywy: porównaj rozciągnięty klaster NGFW przez 45 km DCI (odrzucony przez opóźnienie state-sync i split-brain) z niezależnymi parami lokalnymi.',
        'Eliminacja asymetrii międzyośrodkowej: połącz lokalny priorytet `0.0.0.0/0` (`local-preference 200` od lokalnego Border vs `100` przez BGW), lokalne pule `SNAT` na ośrodek oraz lokalizację VIP-ów.',
        'Inspekcja Inter-VRF bez trombonu: kieruj ruch `VRF-PARTNER` ↔ `VRF-CORP` przez lokalny NGFW (`/31` `no switchport` `VRF-lite` eBGP), przechodząc do drugiego DC tylko przy pełnej awarii lokalnej pary.',
        'Prechecki, testy failover NGFW, abort i rollback: zero dropów `tcp-non-syn`, test HA i granice wycofania.'
      ],
      constraints: [
        'Zero podziału sesji stanowych między ośrodkami w pracy normalnej.',
        'Zakaz sesji BGP NGFW po vPC SVI — wyłącznie dedykowane łącza `no switchport` `/31`.',
        'Uczciwość dowodów: wszystkie liczniki sesji, `tcp-non-syn` i czasy failover to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram lokalnych przepływów NGFW i blokady pętli DCI.',
        'Macierz `VRF-lite` `/31` eBGP, `Local-Pref`/`MED` i pul SNAT.',
        'Runbook weryfikacji symetrii, progów przerwania i wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Odrzucenie rozciągniętego klastra NGFW i diagnoza asymetrii', weight: 25, expectation: 'Wyjaśnia ryzyko rozciągniętego state-sync i źródło dropów `tcp-non-syn` w Multi-Site.' },
        { criterion: 'Deterministyczne wiązanie wyjścia i powrotu', weight: 30, expectation: 'Używa `Local-Pref`, lokalnego SNAT/prefiksów i `/31` `no switchport`.' },
        { criterion: 'Inter-VRF bez trombonu i domeny awarii', weight: 25, expectation: 'Zamyka inspekcję lokalnie i zapewnia czysty fallback przy utracie całej pary NGFW.' },
        { criterion: 'Weryfikacja, abort, rollback i obrona', weight: 20, expectation: 'Sprawdza liczniki `tcp-non-syn`, ustala progi przerwania i odpowiada na pytania obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Utrzymaj niezależne pary Active/Passive NGFW w `DC-ALPHA` i `DC-BETA` spięte łączami `/31` `no switchport` eBGP `VRF-lite`. Nadaj lokalnemu `0.0.0.0/0` `Local-Pref 200` wobec `100` przez BGW oraz przydziel osobne pule SNAT (`198.51.100.0/26` w `DC-ALPHA`, `198.51.100.64/26` w `DC-BETA`), aby ruch wychodzący i powrotny zawsze trafiał na ten sam NGFW.',
        addressingMatrix: [
          'Border ↔ NGFW `/31` (`no switchport`, `VRF-lite`): `DC-ALPHA` `10.251.1.0/31`..`.6/31`; `DC-BETA` `10.251.2.0/31`..`.6/31`',
          'Determinizm `0.0.0.0/0`: lokalny Border (`Local-Pref 200`, `MED 10`) vs BGW (`Local-Pref 100`, `MED 500`)',
          'Symetria powrotu: `DC-ALPHA` SNAT `198.51.100.0/26` (RFC 5737), `DC-BETA` SNAT `198.51.100.64/26`',
          'Inter-VRF: `VRF-PARTNER` (`50006`) → lokalny NGFW → `VRF-CORP` (`50001`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck: `show bgp l2vpn evpn 0.0.0.0/0` wybiera lokalny Border (`Local-Pref 200`); zero dropów `tcp-non-syn` na NGFW.\n' +
          '2. Testy awarii: przełączenie HA w `ALPHA-NGFW` (<1s bez zerwania sesji) oraz pełna utrata pary z przejściem `0.0.0.0/0` przez BGW do `DC-BETA`.\n' +
          '3. Przerwanie i rollback: przerwij przy jakimkolwiek dropie `tcp-non-syn` lub wyborze zdalnego `0.0.0.0/0`. Cofnięcie `checkpoint pre-fw-sym` (<3 min).\n' +
          '4. Pytania obrony: (a) Czemu klaster NGFW rozciągnięty na 45 km DCI jest kruchy? (b) Jak rozciągnięta podsieć wywołuje `tcp-non-syn`? (c) Dlaczego nie zestawiać BGP do NGFW po vPC SVI?'
      }
    }
  );

  // #71: Multi-Site Domain (MSD) Governance on 3-Node Nexus Dashboard Cluster
  regArch(
    {
      id: 'arch-ms-ndfc-managed-fabric',
      title: 'Capstone 71: Multi-Site Domain (MSD) Governance on 3-Node Nexus Dashboard Cluster',
      roleFocus: 'Fabric Automation & NDFC Architect · 3-Node ND Quorum, Easy_Fabric_MSD Intent, Drift Governance & RBAC',
      businessDrivers:
        'EuroForge manages 64 Nexus 9000 switches across `DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, and `ISN-CORE`. Manual CLI changes previously caused mismatched `anycast-gateway-mac`, BGW `delay-restore` drift, and VNI collisions. Architect centralized governance on a 3-node Cisco Nexus Dashboard (`ND 4.1+`) cluster running `NDFC 12.x`.',
      requirements: [
        'ND Cluster Sizing & Network Separation vs Alternative Designs: Contrast a 1-node ND appliance (SPOF, unsupported for production MSD) vs a 3-node ND HA quorum cluster (`2-of-3` active survival, `<= 10 ms` RTT intra-cluster, separate `Management` `mgmt0` OOB vs `Data` fabric interfaces).',
        'NDFC Fabric Hierarchy (`MSD` Composition): Organize child fabrics (`DC-ALPHA` `Easy_Fabric`, `DC-BETA` `Easy_Fabric`, `DR-GAMMA` `Easy_Fabric`, `ISN-CORE` `External_Fabric`) inside one `Easy_Fabric_MSD` parent, specifying which parameters are parent-governed (global VNI/VRF/RT pools, BGW Multi-Site policy) vs child-local (underlay `/31` OSPF/BGP, local leaf ports).',
        'Drift Detection, Preview-Before-Deploy & GitOps Audit: Enforce mandatory `Recalculate & Preview Config` change gates, `Config Compliance` polling without auto-remediation overwrites, RBAC role separation (`Operator` vs `Network-Admin`), and scheduled encrypted NDFC backups to off-box SFTP.',
        'Controller Failure-Domain & Rollback Boundaries: Prove switch data/control planes keep forwarding during ND cluster loss, define abort triggers on unexpected `Preview` diffs, and document rollback limits.'
      ],
      constraints: [
        'Zero Blind Auto-Remediation: NDFC must NEVER auto-push `Deploy` on drift detection without human `Preview Config` sign-off.',
        'Control vs Data Plane Independence: Losing all 3 ND nodes must NOT drop a single packet across the EVPN Multi-Site fabrics.',
        'Evidence Honesty: All cluster quorum timings, compliance diffs, and backup times are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '3-Node Nexus Dashboard (`ND-Mgmt` vs `ND-Data`) Cluster & MSD Hierarchy Blueprint.',
        'Parent-MSD vs Child-Fabric Parameter Ownership & RBAC Policy Table.',
        'Preview-Gate Workflow, Controller-Loss Drill, Abort Criteria & Rollback Plan.'
      ],
      gradingRubric: [
        { criterion: '3-Node ND Quorum, Mgmt/Data Split & Cluster Placement', weight: 25, expectation: 'Separates `ND-Mgmt` (OOB) and `ND-Data` (in-band/telemetry), enforces <=10ms quorum, and rejects 1-node prod.' },
        { criterion: 'MSD Parent vs Child Governance & Pool Ownership', weight: 30, expectation: 'Correctly maps global VNI/VRF/MSD BGW intent to parent `Easy_Fabric_MSD` and local underlay/access to child fabrics.' },
        { criterion: 'Drift Compliance, Preview Gate & RBAC Controls', weight: 25, expectation: 'Mandates `Preview Config` inspection, forbids blind auto-deploy, and separates RBAC duties + off-box backups.' },
        { criterion: 'Controller Failure Domains, Abort & Defense Qs', weight: 20, expectation: 'Proves forwarding survives ND outage, defines abort on destructive diff, and answers defense Qs.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a 3-node Nexus Dashboard (`ND 4.1+`) cluster (`ND-01/02/03`) across separate compute/PDU racks in `DC-ALPHA` (with encrypted backups replicated to `DC-BETA`), keeping `ND-Mgmt` on `vrf management` OOB and `ND-Data` on routed fabric telemetry subnets (`<= 10 ms` RTT, `2-of-3` Raft/etcd quorum). Inside `NDFC 12.x`, build `MSD-EUROFORGE` (`Easy_Fabric_MSD`) owning global `L2VNI`/`L3VNI` pools, `anycast-gateway-mac`, and BGW `ISN` peering automation (`External_Fabric` for `ISN-CORE`), while child `Easy_Fabric` objects own site-local `/31` underlays and leaf port profiles. Require `Recalculate & Preview` sign-off on every change and off-box SFTP config backups every 24h.',
        addressingMatrix: [
          'ND Cluster (`DC-ALPHA` OOB `ND-Mgmt`): `10.100.10.11–13/24` + VIP `10.100.10.10/24`; `ND-Data` Fabric Telemetry: `10.250.254.11–13/24` + VIP `.10/24`',
          'MSD Hierarchy: Parent `MSD-EUROFORGE` (`Easy_Fabric_MSD`) → Children `DC-ALPHA` (`Easy_Fabric`, `65101`), `DC-BETA` (`Easy_Fabric`, `65102`), `DR-GAMMA` (`Easy_Fabric`, `65103`), `ISN-CORE` (`External_Fabric`, `65199`)',
          'Global MSD Pools: `L2VNI 20000–29999`, `L3VNI 50000–50999`, `BGW VIPs 10.250.252.101–103/32` (zero cross-site collisions)',
          'Governance Gates: `Config Compliance` alert-only mode; `Preview Config` diff reviewed before `Deploy`; 24h encrypted NDFC DB backup'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Quorum: Verify 3/3 ND nodes `Healthy`, `ND-Mgmt` / `ND-Data` reachability, and `NDFC` Fabric Status `In-Sync` (zero unexpected pending lines in `Preview Config`).\n' +
          '2. Controller-Loss Drill: Shut down 1 ND node (`ND-03`) in a maintenance window; verify `2/3` quorum keeps NDFC UI/API operational and **0 packets drop** on all 64 switches (even if 2 nodes fail, data/BGP planes remain unaffected).\n' +
          '3. Abort & Rollback: Abort any `Deploy` immediately if `Preview Config` displays unexpected `no feature`, `shutdown`, or BGW/vPC rebuilds. Rollback via NDFC config history/rollback OR switch-local `checkpoint` (<5 min); note deleted NDFC DB intent without backup requires brownfield re-import.\n' +
          '4. Defense Questions: (a) What breaks vs what keeps working if all 3 Nexus Dashboard nodes go offline simultaneously? (b) Why must `ND-Mgmt` and `ND-Data` stay separated? (c) Why is `Preview Config` mandatory even in a "fully automated" MSD fabric?'
      }
    },
    {
      title: 'Проєкт 71: Керування Multi-Site Domain (MSD) на 3-вузловому кластері Nexus Dashboard',
      roleFocus: 'Архітектор автоматизації та NDFC · Кворум 3-вузлового ND, інтент Easy_Fabric_MSD, контроль дрейфу й RBAC',
      businessDrivers:
        'EuroForge керує 64 комутаторами Nexus 9000 у `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` та `ISN-CORE`. Ручний CLI раніше спричиняв дрейф `anycast-gateway-mac`, `delay-restore` і колізії VNI. Потрібно централізувати управління на 3-вузловому кластері Nexus Dashboard (`ND 4.1+`) з `NDFC 12.x`.',
      requirements: [
        'Розмірність ND і розділення мереж проти альтернатив: порівняти 1-вузловий ND (SPOF) із 3-вузловим кластером HA (`2-з-3` кворум, `<= 10 мс` RTT, окремі `ND-Mgmt` OOB і `ND-Data`).',
        'Ієрархія фабрик NDFC (`MSD`): обʼєднати дочірні `Easy_Fabric` (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) і `External_Fabric` (`ISN-CORE`) під батьківським `Easy_Fabric_MSD`, чітко розділивши глобальні та локальні параметри.',
        'Виявлення дрейфу, Preview і аудит: впровадити обовʼязковий gate `Recalculate & Preview Config`, моніторинг `Config Compliance` без сліпого автоперезапису, RBAC і щоденні бекапи NDFC на зовнішній SFTP.',
        'Домени відмов контролера й межі відкату: довести незалежність площини даних від ND, задати стоп-тригери на небезпечний diff і обмеження відкату.'
      ],
      constraints: [
        'Жодного сліпого Auto-Remediation без людської перевірки `Preview Config`.',
        'Незалежність Data/Control Plane: втрата всіх 3 вузлів ND не перериває жодного пакета у фабриках EVPN Multi-Site.',
        'Чесність доказів: усі таймінги кворуму, diff і бекапів — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема 3-вузлового кластера ND (`ND-Mgmt` проти `ND-Data`) та ієрархії MSD.',
        'Таблиця володіння параметрами Parent-MSD проти Child-Fabric і RBAC.',
        'Регламент Preview-Gate, тест втрати контролера, зупинка та план відкату.'
      ],
      gradingRubric: [
        { criterion: 'Кворум 3-вузлового ND і поділ Mgmt/Data', weight: 25, expectation: 'Розділяє OOB `ND-Mgmt` і `ND-Data`, вимагає <=10мс RTT та відкидає 1-вузловий прод.' },
        { criterion: 'Ієрархія MSD і володіння пулами VNI/RT', weight: 30, expectation: 'Правильно відносить глобальні VNI/VRF/BGW до `Easy_Fabric_MSD`, а `/31`/порти — до дочірніх фабрик.' },
        { criterion: 'Контроль дрейфу, Preview Gate та RBAC', weight: 25, expectation: 'Блокує авто-деплой без `Preview`, розділяє ролі RBAC і налаштовує зовнішній бекап.' },
        { criterion: 'Відмови контролера, зупинка та захист', weight: 20, expectation: 'Доводить виживання трафіку при падінні ND, дає тригери зупинки та питання захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 3-вузловий кластер `ND 4.1+` (`ND-01/02/03`) у різних стійках із резервуванням бекапів у `DC-BETA`, розділивши `ND-Mgmt` (`vrf management`) і `ND-Data` (`<= 10 мс` RTT, кворум `2-з-3`). У `NDFC 12.x` створити `MSD-EUROFORGE` (`Easy_Fabric_MSD`), що керує глобальними пулами VNI/VRF, `anycast-gateway-mac` і звʼязками BGW–`ISN-CORE` (`External_Fabric`), залишаючи `/31` underlay та порти доступу дочірнім `Easy_Fabric`.',
        addressingMatrix: [
          'Кластер ND (`ND-Mgmt` OOB): `10.100.10.11–13/24` + VIP `.10`; `ND-Data`: `10.250.254.11–13/24` + VIP `.10`',
          'Ієрархія MSD: Parent `MSD-EUROFORGE` → Children `DC-ALPHA` (`65101`), `DC-BETA` (`65102`), `DR-GAMMA` (`65103`), `ISN-CORE` (`External_Fabric`, `65199`)',
          'Глобальні пули MSD: `L2VNI 20000–29999`, `L3VNI 50000–50999`, `BGW VIP 10.250.252.101–103/32`',
          'Ворота керування: `Config Compliance` у режимі оповіщень; обовʼязковий `Preview Config`; 24-год бекап БД'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: 3/3 вузли ND `Healthy`, фабрики NDFC `In-Sync` без несподіваних змін у `Preview Config`.\n' +
          '2. Тест втрати контролера: зупинити `ND-03`; кворум `2/3` зберігає роботу NDFC і **0 втрат пакетів** на всіх 64 комутаторах.\n' +
          '3. Зупинка і відкат: негайна зупинка, якщо `Preview Config` містить несподівані `no feature`, `shutdown` або перебудову BGW/vPC. Відкат через історію NDFC або локальний `checkpoint` (<5 хв).\n' +
          '4. Питання захисту: (a) Що зупиниться, а що працюватиме далі при падінні всіх 3 вузлів ND? (b) Навіщо розділяти `ND-Mgmt` і `ND-Data`? (c) Навіщо `Preview Config` у повністю автоматизованій фабриці?'
      }
    },
    {
      title: 'Projekt 71: Zarządzanie Multi-Site Domain (MSD) na 3-węzłowym klastrze Nexus Dashboard',
      roleFocus: 'Architekt Automatyzacji i NDFC · Kworum 3-węzłowego ND, intencja Easy_Fabric_MSD, kontrola dryfu i RBAC',
      businessDrivers:
        'EuroForge zarządza 64 przełącznikami Nexus 9000 w `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` i `ISN-CORE`. Ręczne zmiany CLI powodowały wcześniej dryf `anycast-gateway-mac`, `delay-restore` oraz kolizje VNI. Zaprojektuj scentralizowane zarządzanie na 3-węzłowym klastrze `Nexus Dashboard 4.1+` z `NDFC 12.x`.',
      requirements: [
        'Wymiarowanie klastra ND i podział sieci vs alternatywy: porównaj 1-węzłowy ND (SPOF) z 3-węzłowym klastrem HA (`2-z-3` kworum, `<= 10 ms` RTT, rozdzielne `ND-Mgmt` OOB i `ND-Data`).',
        'Hierarchia fabryk NDFC (`MSD`): zepnij fabryki podrzędne `Easy_Fabric` (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) i `External_Fabric` (`ISN-CORE`) w jednym nadrzędnym `Easy_Fabric_MSD`, rozgraniczając własność parametrów globalnych i lokalnych.',
        'Wykrywanie dryfu, Preview i audyt: wymuś bramkę `Recalculate & Preview Config`, monitorowanie `Config Compliance` bez ślepego auto-nadpisywania, RBAC oraz szyfrowane kopie NDFC na zewnętrzny SFTP.',
        'Domeny awarii kontrolera i granice wycofania: wykaż przetrwanie Data/Control-Plane przy utracie ND, zdefiniuj wyzwalacze przerwania na groźny diff oraz ograniczenia wycofania.'
      ],
      constraints: [
        'Zero ślepego Auto-Remediation bez ludzkiej akceptacji `Preview Config`.',
        'Niezależność Data/Control-Plane: utrata wszystkich 3 węzłów ND nie może przerwać ani jednego pakietu w fabrykach EVPN Multi-Site.',
        'Uczciwość dowodów: wszystkie czasy kworum, diffy i kopie to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Schemat 3-węzłowego klastra ND (`ND-Mgmt` vs `ND-Data`) i hierarchii MSD.',
        'Tabela własności parametrów Parent-MSD vs Child-Fabric oraz RBAC.',
        'Regulamin bramki Preview, test utraty kontrolera, abort i plan wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Kworum 3-węzłowego ND i podział Mgmt/Data', weight: 25, expectation: 'Rozdziela OOB `ND-Mgmt` i `ND-Data`, wymaga <=10ms RTT i odrzuca 1-węzłową produkcję.' },
        { criterion: 'Hierarchia MSD i własność pul VNI/RT', weight: 30, expectation: 'Poprawnie przypisuje globalne pule VNI/VRF/BGW do `Easy_Fabric_MSD`, a `/31`/porty do fabryk podrzędnych.' },
        { criterion: 'Kontrola dryfu, bramka Preview i RBAC', weight: 25, expectation: 'Blokuje auto-deploy bez `Preview`, rozdziela role RBAC i konfiguruje kopie zewnętrzne.' },
        { criterion: 'Domeny awarii kontrolera, abort i obrona', weight: 20, expectation: 'Dowodzi przeżycia ruchu po awarii ND, określa progi przerwania i odpowiada na pytania obrony.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 3-węzłowy klaster `ND 4.1+` (`ND-01/02/03`) w osobnych szafach z replikacją kopii do `DC-BETA`, rozdzielając `ND-Mgmt` (`vrf management`) i `ND-Data` (`<= 10 ms` RTT, kworum `2-z-3`). W `NDFC 12.x` utwórz `MSD-EUROFORGE` (`Easy_Fabric_MSD`) zarządzający pulami VNI/VRF, `anycast-gateway-mac` i BGW–`ISN-CORE` (`External_Fabric`), zostawiając `/31` underlay i porty serwerowe fabrykom podrzędnym.',
        addressingMatrix: [
          'Klaster ND (`ND-Mgmt` OOB): `10.100.10.11–13/24` + VIP `.10`; `ND-Data`: `10.250.254.11–13/24` + VIP `.10`',
          'Hierarchia MSD: Parent `MSD-EUROFORGE` → Children `DC-ALPHA` (`65101`), `DC-BETA` (`65102`), `DR-GAMMA` (`65103`), `ISN-CORE` (`External_Fabric`, `65199`)',
          'Globalne pule MSD: `L2VNI 20000–29999`, `L3VNI 50000–50999`, `BGW VIP 10.250.252.101–103/32`',
          'Bramki zarządzania: `Config Compliance` tylko alerty; obowiązkowy `Preview Config`; kopia DB co 24h'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck: 3/3 węzły ND `Healthy`, fabryki NDFC `In-Sync` bez nieoczekiwanych różnic w `Preview Config`.\n' +
          '2. Test utraty kontrolera: zatrzymaj `ND-03`; kworum `2/3` utrzymuje NDFC i **0 strat pakietów** na wszystkich 64 przełącznikach.\n' +
          '3. Przerwanie i rollback: natychmiastowy abort, jeśli `Preview Config` zawiera niespodziewane `no feature`, `shutdown` lub przebudowę BGW/vPC. Wycofanie przez historię NDFC lub lokalny `checkpoint` (<5 min).\n' +
          '4. Pytania obrony: (a) Co przestaje działać, a co działa dalej po utracie wszystkich 3 węzłów ND? (b) Czemu rozdzielać `ND-Mgmt` i `ND-Data`? (c) Po co `Preview Config` w zautomatyzowanej fabryce?'
      }
    }
  );

  // #72: Principal Multi-Site Architecture Review & Executive Defense
  regArch(
    {
      id: 'arch-ms-senior-defense-capstone',
      title: 'Capstone 72: Principal Multi-Site Architecture Review & Executive Defense (EuroForge 3-Site Blueprint)',
      roleFocus: 'Principal Network Architect · End-to-End 3-Site Synthesis, CapEx/Risk Trade-Offs, Compliance & Executive Board Defense',
      businessDrivers:
        'Present and defend the complete EuroForge 3-site target architecture (`DC-ALPHA` 200 racks Primary, `DC-BETA` 120 racks Active/Active partner, `DR-GAMMA` 30 racks Warm DR) to the CTO, CISO, and VP of Infrastructure under a 99.99% SLA, EUR 1.8M network CapEx ceiling, NIS2 encryption mandate, and zero-downtime quarterly NX-OS patching requirement.',
      requirements: [
        'Unified 3-Site Reference Synthesis: Integrate `EVPN Multi-Site` (`BGW` + dual-`ISN` with `SRLG` + `MACsec`), selective L2 opt-in (`L2VNI 20215/20220` only) vs L3 `Type-5` (`VRF-OT-HIST`, `VRF-ERP`, `VRF-SHARED`), independent local Active/Passive NGFWs, 3rd-site Witness, and `3-node ND/NDFC MSD` governance.',
        'CapEx & Operational Simplicity Trade-Offs: Justify fixed 9336C-FX2/93180YC-FX3 Clos + 2-BGW per site over modular N9500 chassis everywhere, and explain why `DR-GAMMA` stays L3-only Warm DR rather than burning budget on 3-way synchronous L2 stretch.',
        'Lifecycle Maintenance & Compliance Proof: Embed `GIR` (`system mode maintenance`) staggered upgrade windows (`ISN` → `Spines` → `BGWs` → `Leaves`), `NDFC Preview` drift gates, and quarterly DR bubble drills.',
        'Honest Risk Register, Prechecks, Abort Criteria & Executive Defense: Explicitly document what the network CANNOT solve (e.g., distance physics on synchronous storage writes >2 ms, application split-brain without quorum, human error bypassing `Preview`) plus full defense Q&As.'
      ],
      constraints: [
        'Budget & Realism Discipline: Design must respect 3-site capacity math without gold-plating unneeded L2 stretch to `DR-GAMMA`.',
        'No Fabricated Guarantees: Never claim "zero-loss under any scenario"—state exact N-1 failure assumptions and honest RPO/RTO dependencies.',
        'Evidence Honesty: All SLA projections, capacity ratios, and test scenarios are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Executive 3-Site Target Architecture Blueprint & CapEx/Complexity Trade-Off Summary.',
        'Master Site-ID, ASN, Loopback, VNI, DCI & Security Matrix.',
        'Honest Risk Register, Quarterly GIR/DR Governance Cadence & Board Defense Brief.'
      ],
      gradingRubric: [
        { criterion: 'Cross-Domain Architectural Coherence (3 Sites)', weight: 30, expectation: 'Unifies Multi-Site BGW/ISN, selective L2/L3, NGFW symmetry, Shared VRF, Witness, and NDFC MSD with zero contradictions.' },
        { criterion: 'CapEx, Capacity Math & Honest Scope Boundaries', weight: 25, expectation: 'Balances N-1 400G/200G DCI sizing, avoids wasteful 3-site L2 stretch, and states storage/app physics limits honestly.' },
        { criterion: 'Operational Lifecycle, GIR & NIS2 Governance', weight: 25, expectation: 'Integrates hardware `MACsec`, `ND/NDFC` Preview-only compliance, and zero-outage `GIR` maintenance sequencing.' },
        { criterion: 'Executive Communication & Defense Readiness', weight: 20, expectation: 'Answers CTO/CISO objections concisely with clear risk ownership, abort triggers, and rollback limits.' }
      ],
      referenceSolution: {
        hldSummary:
          'Standardize on NX-OS EVPN Multi-Site across `DC-ALPHA` (`65101`), `DC-BETA` (`65102`), and `DR-GAMMA` (`65103`) interconnected by dual `ISN-CORE` routers (`65199`). `DC-ALPHA` and `DC-BETA` run 4×100G dual-carrier `SRLG`-diverse `MACsec XPN-256` DCI (`200G` N-1 survival) with selective L2 stretch (`20215`, `20220`), 3rd-site Witness quorum, site-local Active/Passive NGFWs (`no switchport` `/31`, `Local-Pref 200`), and `VRF-SHARED` anti-transitive leaking. `DR-GAMMA` connects via L3 Type-5 Warm DR over asymmetric primary/backup WAN (`8900B` MTU ceiling on MPLS backup). Governance runs on a 3-node `ND 4.1+ / NDFC 12.x` MSD cluster with mandatory `Preview Config` and `GIR` (`system mode maintenance`) lifecycle waves.',
        addressingMatrix: [
          'Master Site-IDs & VIPs: `DC-ALPHA` `65101` (`10.250.252.101/32`), `DC-BETA` `65102` (`10.250.252.102/32`), `DR-GAMMA` `65103` (`10.250.252.103/32`), `ISN-CORE` `AS 65199`',
          'Master VRF/VNI Plan: `L2VNI 20215` (ERP HB), `20220` (Portal Active/Active); L3-Only `VRF-CORP 50001`, `VRF-MFG 50002`, `VRF-ERP 50003`, `VRF-OT-HIST 50010`, `VRF-DR-REPL 50020`, `VRF-SHARED 50050`',
          'DCI & Encryption (Simulated): `ALPHA↔BETA` 4×100G `MACsec XPN-256` (`9082B <= 9216B`, 160G peak / 200G N-1); `ALPHA/BETA↔GAMMA` 2×10G Carrier-Eth + 1×25G MPLS backup (`8900B <= 9000B`)',
          'Lifecycle & DR Cadence: Quarterly `GIR` rolling upgrades (`ISN` → `Spines` → `BGWs` → `Leaves`); quarterly `VRF-DR-TEST` bubble drills'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Executive Prechecks: Verify NDFC `MSD-EUROFORGE` 100% `In-Sync`, dual-carrier SRLG audit signed, `MACsec` `Secured` on all 100G DCI, and zero `tcp-non-syn` drops on site NGFWs.\n' +
          '2. Annual Chaos Verification: Run scheduled 1-carrier cut (`ALPHA↔BETA`), 1-BGW `GIR` drain, 1-ND-node shutdown, and `VRF-DR-TEST` failover—all within SLA.\n' +
          '3. Abort & Rollback Discipline: Every change window carries explicit packet-loss (`>0.1%` / `>10s`), `Preview Config` diff, and `checkpoint` rollback gates; clearly communicate where rollback requires storage resync (DR) or switch reload (TCAM/EPLD).\n' +
          '4. Executive Defense Questions: (a) Why won\'t we stretch L2 all the way to `DR-GAMMA` for "universal active/active/active"? (b) If the CTO asks "does EVPN Multi-Site guarantee zero data loss if fiber breaks?", what is the honest answer? (c) How do `GIR`, `NDFC Preview`, and `SRLG` protect EuroForge from human-induced outages?'
      }
    },
    {
      title: 'Проєкт 72: Головне архітектурне ревʼю Multi-Site та захист перед керівництвом (EuroForge 3-Site)',
      roleFocus: 'Головний архітектор мереж · Комплексний синтез 3 майданчиків, баланс CapEx/ризиків, NIS2 і захист перед радою',
      businessDrivers:
        'Презентувати та захистити перед CTO, CISO і VP Infrastructure цільову 3-майданчикову архітектуру EuroForge (`DC-ALPHA` 200 стійок, `DC-BETA` 120 стійок Active/Active, `DR-GAMMA` 30 стійок Warm DR) із SLA 99.99%, лімітом CapEx EUR 1.8M, шифруванням NIS2 і безвідмовними квартальними оновленнями NX-OS.',
      requirements: [
        'Єдиний 3-сайтовий синтез: поєднати `EVPN Multi-Site` (`BGW` + подвійний `ISN` із `SRLG` + `MACsec`), вибірковий L2 (`20215`/`20220`) проти L3 `Type-5`, локальні Active/Passive NGFW, свідка в 3-му сайті й `ND/NDFC MSD`.',
        'Компроміси CapEx та складності: обґрунтувати фіксовані 9336C-FX2/93180YC-FX3 замість модульних N9500 усюди і пояснити, чому `DR-GAMMA` лишається L3 Warm DR.',
        'Життєвий цикл і комплаєнс: інтегрувати хвилі `GIR` (`ISN` → `Spines` → `BGWs` → `Leaves`), ворота `NDFC Preview` і квартальні DR-навчання у `VRF-DR-TEST`.',
        'Чесний реєстр ризиків, передперевірки, зупинка та захист: чітко окреслити межі мережі (фізика синхронного запису СЗД, кворум застосунків) та відповіді на питання керівництва.'
      ],
      constraints: [
        'Бюджетна та інженерна дисципліна: без зайвого L2-розтягнення до `DR-GAMMA`.',
        'Жодних вигаданих гарантій: чесно вказувати умови N-1 і залежності RPO/RTO.',
        'Чесність доказів: усі прогнози SLA, ємність і сценарії — Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Виконавчий план цільової 3-сайтової архітектури та баланс CapEx/ризиків.',
        'Зведена таблиця Site-ID, ASN, Loopback, VNI, DCI та безпеки.',
        'Чесний реєстр ризиків, календар GIR/DR і бриф захисту перед CTO/CISO.'
      ],
      gradingRubric: [
        { criterion: 'Крос-доменна цілісність 3-майданчикової архітектури', weight: 30, expectation: 'Повʼязує BGW/ISN, вибірковий L2/L3, симетрію NGFW, Shared VRF, свідка та NDFC MSD без суперечностей.' },
        { criterion: 'CapEx, ємність і чесні межі відповідальності мережі', weight: 25, expectation: 'Балансує N-1 DCI, відкидає зайвий 3-сайтовий L2 і чесно пояснює фізику СЗД/застосунків.' },
        { criterion: 'Життєвий цикл, GIR і вимоги NIS2', weight: 25, expectation: 'Поєднує `MACsec`, `ND/NDFC` Preview-only і безперервні хвилі `GIR`.' },
        { criterion: 'Комунікація з керівництвом і захист', weight: 20, expectation: 'Чітко відповідає на заперечення CTO/CISO з порогами зупинки й межами відкату.' }
      ],
      referenceSolution: {
        hldSummary:
          'Стандартизувати `DC-ALPHA` (`65101`), `DC-BETA` (`65102`) і `DR-GAMMA` (`65103`) на NX-OS EVPN Multi-Site через `ISN-CORE` (`65199`). Між `ALPHA` і `BETA` — 4×100G `SRLG`-різний `MACsec XPN-256` DCI (`200G` N-1), вибірковий L2 (`20215`, `20220`), 3-й свідок, локальні NGFW (`Local-Pref 200`) і `VRF-SHARED`. Для `DR-GAMMA` — L3 Type-5 Warm DR поверх асиметричного DCI (`8900B` стеля на MPLS). Керування — 3-вузловий `ND 4.1+ / NDFC 12.x` MSD з `Preview Config` і `GIR` хвилями.',
        addressingMatrix: [
          'Site-ID і VIP: `DC-ALPHA` `65101` (`10.250.252.101/32`), `DC-BETA` `65102` (`10.250.252.102/32`), `DR-GAMMA` `65103` (`10.250.252.103/32`), `ISN-CORE` `AS 65199`',
          'Зведений VRF/VNI: `L2VNI 20215`, `20220`; L3-Only `50001`, `50002`, `50003`, `50010`, `50020`, `50050`',
          'DCI і шифрування (Simulated): `ALPHA↔BETA` 4×100G `MACsec XPN-256` (`9082B <= 9216B`); `GAMMA` 2×10G Eth + 1×25G MPLS (`8900B <= 9000B`)',
          'Каденс експлуатації: квартальні `GIR` оновлення (`ISN` → `Spines` → `BGWs` → `Leaves`) і `VRF-DR-TEST`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки: `MSD-EUROFORGE` 100% `In-Sync`, аудит SRLG підписано, `MACsec` `Secured`, нуль `tcp-non-syn` на NGFW.\n' +
          '2. Щорічні хаос-тести: відключення 1 провайдера (`ALPHA↔BETA`), дренаж 1 BGW через `GIR`, зупинка 1 вузла ND і тест `VRF-DR-TEST`.\n' +
          '3. Дисципліна зупинки/відкату: жорсткі пороги втрат (`>0.1%` / `>10с`), `Preview Config` і `checkpoint`; чесне розмежування випадків, де потрібен ресинк СЗД або перезавантаження.\n' +
          '4. Питання керівництва: (a) Чому не розтягнути L2 і на `DR-GAMMA`? (b) Чи гарантує EVPN Multi-Site нульову втрату даних при обриві оптики? (c) Як `GIR`, `NDFC Preview` і `SRLG` знижують людський ризик?'
      }
    },
    {
      title: 'Projekt 72: Główny przegląd architektury Multi-Site i obrona przed zarządem (EuroForge 3-Site)',
      roleFocus: 'Główny Architekt Sieci · Synteza 3 ośrodków, kompromisy CapEx/ryzyka, NIS2 i obrona przed CTO/CISO',
      businessDrivers:
        'Zaprezentuj i obroń docelową architekturę 3 ośrodków EuroForge (`DC-ALPHA` 200 szaf Primary, `DC-BETA` 120 szaf Active/Active, `DR-GAMMA` 30 szaf Warm DR) przed CTO, CISO i VP Infrastructure przy SLA 99.99%, limicie CapEx 1.8 mln EUR, szyfrowaniu NIS2 oraz bezprzerwowych kwartalnych aktualizacjach NX-OS.',
      requirements: [
        'Spójna synteza 3 ośrodków: połącz `EVPN Multi-Site` (`BGW` + podwójny `ISN` z `SRLG` + `MACsec`), selektywny L2 (`20215`/`20220`) vs L3 `Type-5`, lokalne Active/Passive NGFW, 3. świadka oraz `ND/NDFC MSD`.',
        'Kompromisy CapEx i prostoty: uzasadnij stałe 9336C-FX2/93180YC-FX3 zamiast modularnych N9500 wszędzie i wyjaśnij, czemu `DR-GAMMA` pozostaje L3 Warm DR.',
        'Cykl życia i zgodność: wbuduj fale `GIR` (`ISN` → `Spines` → `BGWs` → `Leaves`), bramki `NDFC Preview` i kwartalne ćwiczenia `VRF-DR-TEST`.',
        'Uczciwy rejestr ryzyk, prechecki, abort i obrona przed zarządem: wskaż granice możliwości sieci (fizyka synchronicznego zapisu macierzy, kworum aplikacji) i przygotuj odpowiedzi obrony.'
      ],
      constraints: [
        'Dyscyplina budżetowa i inżynierska: brak zbędnego rozciągania L2 do `DR-GAMMA`.',
        'Zero fałszywych gwarancji: jawnie komunikuj założenia N-1 oraz zależności RPO/RTO.',
        'Uczciwość dowodów: wszystkie prognozy SLA, pasmo i scenariusze to Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Zarządczy blueprint docelowej architektury 3 ośrodków + bilans CapEx/złożoności.',
        'Zbiorcza tabela Site-ID, ASN, Loopback, VNI, DCI i bezpieczeństwa.',
        'Uczciwy rejestr ryzyk, harmonogram GIR/DR i brief obrony przed CTO/CISO.'
      ],
      gradingRubric: [
        { criterion: 'Spójność międzydomenowa 3 ośrodków', weight: 30, expectation: 'Łączy BGW/ISN, selektywny L2/L3, symetrię NGFW, Shared VRF, świadka i NDFC MSD bez sprzeczności.' },
        { criterion: 'CapEx, matematyka pasma i uczciwe granice sieci', weight: 25, expectation: 'Bilansuje N-1 DCI, unika zbędnego L2 w 3 ośrodkach i uczciwie opisuje ograniczenia storage/aplikacji.' },
        { criterion: 'Cykl życia, GIR i wymogi NIS2', weight: 25, expectation: 'Integruje sprzętowy `MACsec`, `ND/NDFC` Preview-only oraz bezprzerwowe fale `GIR`.' },
        { criterion: 'Komunikacja z zarządem i gotowość obrony', weight: 20, expectation: 'Zwięźle odpowiada na obiekcje CTO/CISO z progami przerwania i granicami wycofania.' }
      ],
      referenceSolution: {
        hldSummary:
          'Ujednolić `DC-ALPHA` (`65101`), `DC-BETA` (`65102`) i `DR-GAMMA` (`65103`) w NX-OS EVPN Multi-Site przez `ISN-CORE` (`65199`). Między `ALPHA` i `BETA` działa 4×100G rozłączny `SRLG` `MACsec XPN-256` DCI (`200G` N-1), selektywny L2 (`20215`, `20220`), 3. świadek, lokalne NGFW (`Local-Pref 200`) i `VRF-SHARED`. `DR-GAMMA` pracuje w L3 Type-5 Warm DR na łączach asymetrycznych (`8900B` na zapasie MPLS). Zarządzanie spina 3-węzłowy `ND 4.1+ / NDFC 12.x` MSD z bramkami `Preview Config` i falami `GIR`.',
        addressingMatrix: [
          'Site-ID i VIP: `DC-ALPHA` `65101` (`10.250.252.101/32`), `DC-BETA` `65102` (`10.250.252.102/32`), `DR-GAMMA` `65103` (`10.250.252.103/32`), `ISN-CORE` `AS 65199`',
          'Plan VRF/VNI: `L2VNI 20215`, `20220`; L3-Only `50001`, `50002`, `50003`, `50010`, `50020`, `50050`',
          'DCI i szyfrowanie (Simulated): `ALPHA↔BETA` 4×100G `MACsec XPN-256` (`9082B <= 9216B`); `GAMMA` 2×10G Eth + 1×25G MPLS (`8900B <= 9000B`)',
          'Rytm operacyjny: kwartalne aktualizacje `GIR` (`ISN` → `Spines` → `BGWs` → `Leaves`) i ćwiczenia `VRF-DR-TEST`'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Precheck zarządczy: `MSD-EUROFORGE` 100% `In-Sync`, audyt SRLG podpisany, `MACsec` `Secured`, zero dropów `tcp-non-syn` na NGFW.\n' +
          '2. Roczne testy chaosowe: odcięcie 1 operatora (`ALPHA↔BETA`), drenaż 1 BGW przez `GIR`, wyłączenie 1 węzła ND oraz test `VRF-DR-TEST`.\n' +
          '3. Dyscyplina przerwania i rollbacku: twarde progi strat (`>0.1%` / `>10s`), `Preview Config` i `checkpoint`; jawne wskazanie kiedy powrót wymaga resynchronizacji storage lub przeładowania.\n' +
          '4. Pytania zarządu: (a) Czemu nie rozciągamy L2 także do `DR-GAMMA`? (b) Czy EVPN Multi-Site gwarantuje zero utraty danych przy zerwaniu światłowodu? (c) Jak `GIR`, `NDFC Preview` i `SRLG` ograniczają ryzyko błędu ludzkiego?'
      }
    }
  );

  // =========================================================================
  // MIGRATION PROJECTS #25–#32
  // =========================================================================

  // #25: Two Independent NX-OS EVPN Fabrics -> EVPN Multi-Site
  regMig(
    {
      id: 'mig-ms-standalone-to-multisite',
      title: 'Migration 25: Two Independent NX-OS EVPN Fabrics → Unified EVPN Multi-Site',
      sourcePlatform: 'Two Standalone NX-OS EVPN Fabrics (`DC-ALPHA` AS 65101 & `DC-BETA` AS 65102, Overlapping Local VLANs, No DCI Overlay)',
      targetPlatform: 'EVPN Multi-Site Domain (`BGW-01/02` per Site + `ISN-CORE` AS 65199, Selective L2VNI/L3VNI Interconnect)',
      scopeAndRisk:
        'Connect two independently built NX-OS EVPN-VXLAN fabrics into one EVPN Multi-Site architecture without merging their site-internal IGP/iBGP underlays. Primary risks: VRF/L3VNI or L2VNI numbering collisions across sites, unintended stretch of site-local VLANs carrying conflicting gateways, `anycast-gateway-mac` mismatches on stretched L2VNIs, and missing `dci-tracking`/`fabric-tracking` causing BUM blackholes or loops.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Collision Audit)',
          name: 'VNI/VRF/RT Inventory Audit, Anycast MAC Alignment & ISN Staging',
          scope: 'Pre-Migration Reconciliation, ISN Underlay & BGW Loopback100 Prep',
          steps: [
            'Audit `VLAN`, `L2VNI`, `L3VNI`, `VRF`, and `anycast-gateway-mac` across `DC-ALPHA` and `DC-BETA`; resolve any VNI/VRF naming collisions and ensure `fabric forwarding anycast-gateway-mac` matches across both fabrics for any subnet planned to stretch.',
            'Deploy `ISN-RTR-01/02` (`AS 65199`) with `mtu 9216` `/31` links to `ALPHA-BGW-01/02` and `BETA-BGW-01/02`, assign `Loopback100` (`10.250.252.101/32` & `.102/32`), take `checkpoint pre-msite` on all BGWs, and pass `df-bit packet-size 9100` sweeps before enabling Multi-Site.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Zero VNI/RT collisions on stretched targets, matching `anycast-gateway-mac`, and 100% ISN `/31` + `Loopback100` `df-bit 9100` reachability.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'BGW Feature Activation, ISN eBGP EVPN & Single Test VRF/VNI Stretch',
          scope: 'Isolated Pilot (`VRF-TEST` + `L2VNI 20990`) with Tracking Validation',
          steps: [
            'Enable `evpn multisite border-gateway <site-id>` on BGWs with `evpn multisite fabric-tracking` (spine uplinks) and `evpn multisite dci-tracking` (ISN uplinks) plus `delay-restore 300`; establish eBGP EVPN (`next-hop-unchanged`) across `ISN-RTR-01/02`.',
            'Stretch ONLY pilot `VRF-TEST` (`L3VNI 50990`) and `L2VNI 20990`; verify Type-2, Type-3 IMET, and Type-5 routes rewrite next-hop to `Loopback100` VIPs across sites and confirm two pilot VMs ping/route with zero local-fabric disruption.'
          ],
          exitCriteria: 'Pilot VMs communicate L2/L3 across `DC-ALPHA` ↔ `DC-BETA` via `Loopback100` VIPs; single-BGW `dci-tracking` failure test converges in <1s without BUM duplication.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Production L3VNI / Selective L2VNI Onboarding & Failover Acceptance',
          scope: 'Phased VRF/VNI Cutover + Dual-Site Failover Sign-Off',
          steps: [
            'Add production `L3VNI` VRFs (`VRF-CORP`, `VRF-MFG`) first for L3 Type-5 reachability, followed by approved stretched `L2VNI`s (`20215`, `20220`) with `suppress-arp` enabled.',
            'Acceptance Tests: Verify `show evpn multisite dci-links`/`fabric-links`, execute controlled `ALPHA-BGW-01` DCI shut test (`<1s` shift to `ALPHA-BGW-02`), and confirm site-local VLANs remain non-stretched in `show nve vni`.'
          ],
          exitCriteria: 'All target VRFs/VNIs active across Multi-Site, zero cross-site IGP/iBGP bleed, and full N-1 BGW/ISN failover validated.'
        }
      ],
      verificationGates: [
        'Gate 1 (Collision & MTU Hygiene): Zero VNI/anycast-MAC conflicts and `df-bit 9100` verified end-to-end across `ISN-CORE`.',
        'Gate 2 (BGW Re-Origination): `show bgp l2vpn evpn` in `DC-BETA` shows `10.250.252.101/32` (`ALPHA` VIP) as next-hop for remote routes, never individual `DC-ALPHA` leaf PIPs.',
        'Gate 3 (Tracking Safety): Shutting all DCI links on one BGW cleanly triggers `dci-tracking` withdrawal without stranding BUM or unicast.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if any non-target local VLAN leaks across DCI, if `anycast-gateway-mac` mismatch drops ARP/IRB, or if pilot cross-site loss exceeds 0.2% for >15s. Rollback & Limitations: Remove `multisite` VNI members or apply `checkpoint pre-msite` on BGWs (<5 min) to return both fabrics to standalone operation; limitation—any VNI renumbering or subnet re-IPing executed during Wave 0 preparation cannot be reverted via switch checkpoint alone.',
      commonFailureTraps: [
        'Connecting `DC-ALPHA` and `DC-BETA` spines directly via OSPF/iBGP instead of terminating at BGWs, merging both failure domains.',
        'Forgetting to align `fabric forwarding anycast-gateway-mac` across previously independent fabrics before stretching an `L2VNI`.',
        'Omitting `next-hop-unchanged` on `ISN-RTR` eBGP EVPN sessions, causing the ISN router IP to become VTEP next-hop and blackhole VXLAN packets.'
      ]
    },
    {
      title: 'Міграція 25: Два незалежні ЦОД NX-OS EVPN → Єдиний EVPN Multi-Site',
      sourcePlatform: 'Дві автономні фабрики NX-OS EVPN (`DC-ALPHA` AS 65101 і `DC-BETA` AS 65102 без DCI overlay)',
      targetPlatform: 'Домен EVPN Multi-Site (`BGW-01/02` на сайт + `ISN-CORE` AS 65199, вибіркові L2VNI/L3VNI)',
      scopeAndRisk:
        'Обʼєднати дві незалежні фабрики EVPN-VXLAN у Multi-Site без злиття їхніх внутрішніх underlay IGP/iBGP. Основні ризики: колізії VRF/L3VNI/L2VNI, випадкове розтягнення локальних VLAN зі схожими шлюзами, різні `anycast-gateway-mac` і відсутність `dci-tracking`/`fabric-tracking`.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та аудит колізій)',
          name: 'Аудит VNI/VRF/RT, вирівнювання Anycast MAC і підготовка ISN',
          scope: 'Узгодження параметрів, ISN Underlay і `Loopback100` BGW',
          steps: [
            'Провести аудит `VLAN`, `L2VNI`, `L3VNI`, `VRF` і `anycast-gateway-mac` у `DC-ALPHA` та `DC-BETA`; усунути колізії та вирівняти `anycast-gateway-mac` для сегментів, що розтягуються.',
            'Розгорнути `ISN-RTR-01/02` (`AS 65199`) із `/31` `mtu 9216`, налаштувати `Loopback100`, зняти `checkpoint pre-msite` і пройти `df-bit packet-size 9100`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): нуль колізій VNI/RT, єдиний `anycast-gateway-mac` і 100% проходження `df-bit 9100` по ISN.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Активація BGW, eBGP EVPN через ISN і пілотний VRF/VNI',
          scope: 'Ізольований пілот (`VRF-TEST` + `L2VNI 20990`) із перевіркою tracking',
          steps: [
            'Увімкнути `evpn multisite border-gateway`, `fabric-tracking`, `dci-tracking` та `delay-restore 300`; підняти eBGP EVPN (`next-hop-unchanged`) на `ISN-RTR-01/02`.',
            'Розтягнути лише `VRF-TEST` (`50990`) та `L2VNI 20990`; перевірити, що next-hop у `show bgp l2vpn evpn` змінюється на `Loopback100` VIP.'
          ],
          exitCriteria: 'Пілотні ВМ обмінюються L2/L3 через `Loopback100` VIP; тест втрати DCI на одному BGW перемикається за <1с без дублювання BUM.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Підключення робочих L3VNI / вибіркових L2VNI і тестування відмов',
          scope: 'Хвильове ввімкнення та фінальна перевірка N-1',
          steps: [
            'Додати робочі L3VNI (`VRF-CORP`, `VRF-MFG`) для Type-5, потім затверджені `L2VNI` (`20215`, `20220`) із `suppress-arp`.',
            'Приймальні тести: перевірити `show evpn multisite dci-links`, відпрацювати shut DCI на `ALPHA-BGW-01` (`<1с`) і підтвердити ізоляцію нерозтягнутих VLAN.'
          ],
          exitCriteria: 'Цільові VRF/VNI активні в Multi-Site, нуль витоків локального IGP, повне підтвердження N-1.'
        }
      ],
      verificationGates: [
        'Gate 1 (Гігієна колізій і MTU): нуль конфліктів VNI/Anycast-MAC і `df-bit 9100` через `ISN-CORE`.',
        'Gate 2 (Реоригінація BGW): `DC-BETA` бачить `10.250.252.101/32` як next-hop, а не PIP листів `DC-ALPHA`.',
        'Gate 3 (Безпека tracking): втрата всіх DCI-лінків на одному BGW знімає його VIP без чорних дір.'
      ],
      rollbackPlan:
        'Тригер зупинки: витік локального VLAN у DCI, конфлікт `anycast-gateway-mac` або втрата >0.2% понад 15с. Відкат і обмеження: зняти `multisite` з VNI або відкотити `checkpoint pre-msite` на BGW (<5 хв); обмеження — перенумерація VNI чи переадресація підмереж з Wave 0 не відкочуються самим checkpoint комутатора.',
      commonFailureTraps: [
        'Пряме зʼєднання Spine двох ЦОД по OSPF/iBGP замість BGW, що обʼєднує домени відмов.',
        'Забутий різний `anycast-gateway-mac` на раніше незалежних фабриках.',
        'Відсутність `next-hop-unchanged` на `ISN-RTR`, через що ISN стає next-hop VTEP і дропає VXLAN.'
      ]
    },
    {
      title: 'Migracja 25: Dwie niezależne fabryki NX-OS EVPN → Wspólne EVPN Multi-Site',
      sourcePlatform: 'Dwie samodzielne fabryki NX-OS EVPN (`DC-ALPHA` AS 65101 i `DC-BETA` AS 65102 bez DCI overlay)',
      targetPlatform: 'Domena EVPN Multi-Site (`BGW-01/02` na ośrodek + `ISN-CORE` AS 65199, selektywne L2VNI/L3VNI)',
      scopeAndRisk:
        'Połącz dwie niezależne fabryki EVPN-VXLAN w jedno EVPN Multi-Site bez scalania wewnętrznych underlayów IGP/iBGP. Główne ryzyka: kolizje VRF/L3VNI/L2VNI, przypadkowe rozciągnięcie lokalnych VLAN-ów, rozbieżny `anycast-gateway-mac` oraz brak `dci-tracking`/`fabric-tracking`.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i audyt kolizji)',
          name: 'Audyt VNI/VRF/RT, ujednolicenie Anycast MAC i staging ISN',
          scope: 'Uzgodnienie przestrzeni, ISN Underlay i `Loopback100` BGW',
          steps: [
            'Zaudytuj `VLAN`, `L2VNI`, `L3VNI`, `VRF` i `anycast-gateway-mac` w `DC-ALPHA` i `DC-BETA`; usuń kolizje oraz ujednolić `anycast-gateway-mac` dla planowanych rozciągnięć.',
            'Wdróż `ISN-RTR-01/02` (`AS 65199`) z łączami `/31` `mtu 9216`, nadaj `Loopback100`, zapisz `checkpoint pre-msite` i przejdź testy `df-bit packet-size 9100`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): zero kolizji VNI/RT, zgodny `anycast-gateway-mac` i 100% `df-bit 9100` przez ISN.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Aktywacja BGW, eBGP EVPN przez ISN i pilotażowy VRF/VNI',
          scope: 'Izolowany pilotaż (`VRF-TEST` + `L2VNI 20990`) z testem tracking',
          steps: [
            'Włącz `evpn multisite border-gateway`, `fabric-tracking`, `dci-tracking` i `delay-restore 300`; zestaw eBGP EVPN (`next-hop-unchanged`) na `ISN-RTR-01/02`.',
            'Rozciągnij wyłącznie `VRF-TEST` (`50990`) i `L2VNI 20990`; potwierdź przepisywanie next-hopu na `Loopback100` VIP w `show bgp l2vpn evpn`.'
          ],
          exitCriteria: 'Pilotażowe VM komunikują się L2/L3 przez `Loopback100` VIP; test utraty DCI na jednym BGW przełącza w <1s bez duplikacji BUM.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Włączanie produkcyjnych L3VNI / wybranych L2VNI i odbiór N-1',
          scope: 'Etapowe dołączanie VRF/VNI i akceptacja failover',
          steps: [
            'Dodaj produkcyjne L3VNI (`VRF-CORP`, `VRF-MFG`) dla Type-5, następnie zatwierdzone `L2VNI` (`20215`, `20220`) z `suppress-arp`.',
            'Testy akceptacyjne: zweryfikuj `show evpn multisite dci-links`, wykonaj kontrolowane odcięcie DCI na `ALPHA-BGW-01` (`<1s`) i potwierdź izolację lokalnych VLAN-ów.'
          ],
          exitCriteria: 'Docelowe VRF/VNI aktywne w Multi-Site, zero wycieku lokalnego IGP, pełna akceptacja N-1.'
        }
      ],
      verificationGates: [
        'Gate 1 (Kolizje i MTU): zero konfliktów VNI/Anycast-MAC oraz zaliczony `df-bit 9100` przez `ISN-CORE`.',
        'Gate 2 (Reoryginacja BGW): `DC-BETA` widzi `10.250.252.101/32` jako next-hop zamiast PIP leafów `DC-ALPHA`.',
        'Gate 3 (Bezpieczeństwo tracking): odcięcie wszystkich łącz DCI na jednym BGW czysto wycofuje jego VIP.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: wyciek lokalnego VLAN-u w DCI, rozbieżność `anycast-gateway-mac` lub strata >0.2% przez >15s. Wycofanie i ograniczenia: usuń `multisite` z VNI lub przywróć `checkpoint pre-msite` na BGW (<5 min); ograniczenie — przenumerowanie VNI czy re-IP z Wave 0 nie cofa się samym checkpointem przełącznika.',
      commonFailureTraps: [
        'Bezpośrednie łączenie Spine obu DC po OSPF/iBGP zamiast BGW, scalające domeny awarii.',
        'Niezauważony różny `anycast-gateway-mac` w wcześniej osobnych fabrykach.',
        'Brak `next-hop-unchanged` na `ISN-RTR`, przez co router ISN staje się next-hopem VTEP i gubi ruch VXLAN.'
      ]
    }
  );

  // #26: Legacy Stretched L2 Dark-Fiber DCI -> Routed EVPN Multi-Site
  regMig(
    {
      id: 'mig-ms-l2-dci-to-routed-dci',
      title: 'Migration 26: Legacy Stretched L2 Dark-Fiber DCI → Routed EVPN Multi-Site',
      sourcePlatform: 'Legacy 802.1Q / vPC-Stretched Dark-Fiber L2 DCI Carrying 48 VLANs (Cross-Site STP & BUM Flood)',
      targetPlatform: 'Routed ISN Underlay (`mtu 9216`) + EVPN Multi-Site BGWs (40 VLANs Localized L3 Type-5 + 8 Bounded L2VNIs)',
      scopeAndRisk:
        'Eliminate a fragile L2-stretched dark-fiber DCI trunk where cross-site spanning-tree TCNs, ARP storms, and unknown-unicast floods affect both `DC-ALPHA` and `DC-BETA`. Risks: accidental dual-forwarding L2 loops if legacy trunk and BGW `L2VNI` carry the same VLAN simultaneously, STP root changes during drain, and breaking workloads whose owners assumed cross-site L2 was required when L3 suffices.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Workload Audit)',
          name: 'MAC Mobility Audit, L2-vs-L3 Classification & Parallel Routed ISN Prep',
          scope: 'Dependency Audit + Zero-Loop Isolation Prep',
          steps: [
            'Audit `show mac address-table` across the legacy L2 DCI trunk for 14 days to classify the 48 VLANs: 40 VLANs have zero cross-site MAC sharing (convert to site-local subnets + L3 Type-5), while 8 cluster/VIP VLANs genuinely require temporary or permanent `L2VNI` stretch.',
            'Provision parallel routed `/31` links (`mtu 9216`) to `ISN-RTR-01/02` (using dedicated dark-fiber wavelengths or phased ports without touching the live legacy L2 DCI trunk) and stage `BGW-01/02` with `rootguard` on legacy bridge ports.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Approved 40 L3 / 8 L2 classification matrix, routed ISN `df-bit 9100` pass, and zero VLAN overlap between legacy L2 trunk and Multi-Site `nve1`.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Hard-Cutover of 1 Pilot VLAN from Legacy L2 Trunk to BGW L2VNI',
          scope: 'Zero-Dual-Path VLAN Cutover (`VLAN 290` Non-Prod)',
          steps: [
            'Prune `VLAN 290` from the legacy L2 DCI trunk (`switchport trunk allowed vlan remove 290`) in a micro-window, immediately clearing any transient L2 path, and attach `L2VNI 20290` (`multisite ingress-replication` + `suppress-arp`) on `ALPHA/BETA-BGW`.',
            'Verify zero STP BPDUs cross between sites on `VLAN 290`, confirm ARP suppression caches remote hosts via BGP Type-2, and run synthetic packet-loss test across pilot VMs.'
          ],
          exitCriteria: 'Pilot `VLAN 290` operates with <5s cutover interruption, zero L2 loops, and 90%+ reduction in cross-site broadcast frames.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Batch VLAN Migration, Legacy L2 Trunk Shut & STP Containment Sign-Off',
          scope: 'Phased L2→L3/Multi-Site Cutover + Legacy Decommission',
          steps: [
            'Migrate the 40 localizable VLANs into site-distinct L3 subnets advertised via EVPN `Type-5`, and cut over the remaining 7 L2-dependent VLANs one-by-one (prune from legacy trunk → enable on Multi-Site BGW; NEVER active on both simultaneously).',
            'Acceptance Tests: Shut legacy L2 DCI trunk completely, trigger synthetic broadcast/STP TCN inside `DC-ALPHA`, and prove `DC-BETA` sees **0 BPDUs** and bounded BUM replication.'
          ],
          exitCriteria: 'Legacy L2 DCI trunk decommissioned, 0 cross-site STP BPDUs, and all 48 segments cleanly governed by EVPN Multi-Site.'
        }
      ],
      verificationGates: [
        'Gate 1 (No Dual-Path Loop): Automated pre-script verifies target VLAN is pruned from legacy L2 trunk BEFORE adding `multisite` to `nve1`.',
        'Gate 2 (STP Decoupling): `show spanning-tree vlan <id> detail` confirms independent root bridges per site with zero cross-DCI BPDU counters.',
        'Gate 3 (BUM Reduction): `show nve vni` + `show ip arp suppression-cache` confirm ARP flooding stopped across DCI.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if any MAC flap/loop spike (`>20/sec`), dual-path forwarding, or STP TCN surge occurs during VLAN transfer. Rollback & Limitations: Remove `L2VNI` `multisite` on BGW first, then restore VLAN onto legacy L2 trunk (`<3 min`); limitation—once the 40 localizable VLANs have re-addressed/split into L3-only site subnets and legacy trunk hardware is repurposed, reverting to flat L2 stretch requires re-provisioning trunk capacity and IP re-aggregation.',
      commonFailureTraps: [
        'Enabling an `L2VNI` across Multi-Site BEFORE pruning that same VLAN from the legacy L2 DCI trunk—instantly creating a massive L2 forwarding loop.',
        'Blindly stretching all 48 legacy VLANs into `L2VNI`s instead of converting the 40 non-stretched subnets to L3 Type-5.',
        'Leaving `arp suppress-cache` disabled on stretched `L2VNI`s, preserving legacy broadcast churn over DCI.'
      ]
    },
    {
      title: 'Міграція 26: Застарілий розтягнутий L2 Dark-Fiber DCI → Маршрутизований EVPN Multi-Site',
      sourcePlatform: 'Застарілий 802.1Q / vPC L2 DCI транк на 48 VLAN (міжсайтовий STP і шторми BUM)',
      targetPlatform: 'Маршрутизований ISN Underlay (`mtu 9216`) + BGW EVPN Multi-Site (40 L3 Type-5 + 8 обмежених L2VNI)',
      scopeAndRisk:
        'Ліквідувати крихкий розтягнутий L2-транк, де STP TCN і ARP-флудинг накривають обидва ЦОД. Ризики: миттєва L2-петля при одночасній роботі VLAN на старому транку й BGW `L2VNI`, зміна кореня STP і помилкова класифікація L2/L3 підмереж.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та аудит трафіку)',
          name: 'Аудит MAC, поділ на L2 проти L3 та підготовка маршрутизованого ISN',
          scope: 'Узгодження залежностей + захист від петель',
          steps: [
            'За 14 днів аудиту `show mac address-table` класифікувати 48 VLAN: 40 локалізуються на L3 Type-5, і лише 8 кластерних VLAN потребують `L2VNI`.',
            'Побудувати паралельні маршрутизовані `/31` (`mtu 9216`) до `ISN-RTR-01/02` без дотику до живого L2-транку та підготувати BGW.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): затверджена матриця 40 L3 / 8 L2, `df-bit 9100` по ISN і нуль перетину VLAN між транком та `nve1`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Жорстке перемикання 1 пілотного VLAN зі старого транку на BGW L2VNI',
          scope: 'Перехід без подвійного шляху (`VLAN 290` Test)',
          steps: [
            'Видалити `VLAN 290` зі старого L2-транку (`switchport trunk allowed vlan remove 290`) і одразу активувати `L2VNI 20290` (`multisite` + `suppress-arp`) на BGW.',
            'Переконатися у відсутності BPDU через DCI і роботі `suppress-arp` через BGP Type-2.'
          ],
          exitCriteria: 'Пілотний `VLAN 290` переходить за <5с без петель і зі зниженням міжсайтового broadcast >90%.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Хвильове перенесення VLAN, вимкнення L2-транку та приймання STP',
          scope: 'Поетапна міграція і демонтаж старого L2 DCI',
          steps: [
            'Перевести 40 підмереж на L3 Type-5, а решту 7 L2-VLAN перемкнути по одному (спочатку `remove` на старому транку, потім `multisite` на BGW).',
            'Приймальні тести: вимкнути старий L2 DCI, згенерувати TCN у `DC-ALPHA` і підтвердити **0 BPDU** у `DC-BETA`.'
          ],
          exitCriteria: 'Старий L2 DCI вимкнено, 0 міжсайтових BPDU, усі 48 сегментів під EVPN Multi-Site.'
        }
      ],
      verificationGates: [
        'Gate 1 (Нуль подвійних шляхів): перевірка, що VLAN знято зі старого транку ДО додавання в `nve1` `multisite`.',
        'Gate 2 (Розʼєднання STP): незалежні Root Bridge на сайтах і нуль лічильників BPDU через DCI.',
        'Gate 3 (Придушення BUM): `show ip arp suppression-cache` підтверджує зупинку ARP-флудингу.'
      ],
      rollbackPlan:
        'Тригер зупинки: сплеск MAC-флапів (`>20/с`), петля або шторм TCN. Відкат і обмеження: спочатку вимкнути `L2VNI multisite` на BGW, потім повернути VLAN на старий транк (<3 хв); після поділу 40 підмереж на L3-сайти повернення до плоского L2 неможливе без переадресації.',
      commonFailureTraps: [
        'Ввімкнення `L2VNI` на BGW до видалення VLAN зі старого L2 DCI — миттєва L2-петля.',
        'Сліпе розтягнення всіх 48 VLAN у `L2VNI` замість переведення 40 підмереж на L3 Type-5.',
        'Вимкнений `arp suppress-cache` на розтягнутих `L2VNI`.'
      ]
    },
    {
      title: 'Migracja 26: Rozciągnięty starszy L2 Dark-Fiber DCI → Trasowany EVPN Multi-Site',
      sourcePlatform: 'Starszy trunk 802.1Q / vPC L2 DCI dla 48 VLAN-ów (międzyośrodkowe STP i zalewanie BUM)',
      targetPlatform: 'Trasowany ISN Underlay (`mtu 9216`) + BGW EVPN Multi-Site (40 L3 Type-5 + 8 ograniczonych L2VNI)',
      scopeAndRisk:
        'Wyeliminuj kruchy rozciągnięty trunk L2 DCI, w którym burze STP TCN i zalewanie ARP dotykają oba DC. Ryzyka: natychmiastowa pętla L2 przy równoległej aktywności VLAN-u na starym trunku i BGW `L2VNI`, przełączenie korzenia STP oraz błędna klasyfikacja podsieci L2/L3.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i audyt ruchu)',
          name: 'Audyt MAC, klasyfikacja L2 vs L3 i przygotowanie trasowanego ISN',
          scope: 'Audyt zależności + ochrona przed pętlami',
          steps: [
            'Przez 14 dni audytuj `show mac address-table`, dzieląc 48 VLAN-ów: 40 przechodzi na lokalne L3 Type-5, a tylko 8 klastrowych wymaga `L2VNI`.',
            'Uruchom równoległe łącza trasowane `/31` (`mtu 9216`) do `ISN-RTR-01/02` bez ruszania żywego trunku L2 i przygotuj BGW.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): zatwierdzona macierz 40 L3 / 8 L2, test `df-bit 9100` przez ISN i zero nakładania VLAN-ów między trunkiem a `nve1`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Twarde przepięcie 1 pilotażowego VLAN-u ze starego trunku na BGW L2VNI',
          scope: 'Przejście bez podwójnej ścieżki (`VLAN 290` Test)',
          steps: [
            'Usuń `VLAN 290` ze starego trunku L2 (`switchport trunk allowed vlan remove 290`) i natychmiast włącz `L2VNI 20290` (`multisite` + `suppress-arp`) na BGW.',
            'Potwierdź brak BPDU przez DCI oraz działanie `suppress-arp` przez BGP Type-2.'
          ],
          exitCriteria: 'Pilotażowy `VLAN 290` przełącza się w <5s bez pętli i z redukcją broadcastu przez DCI >90%.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Migracja VLAN-ów falami, wyłączenie trunku L2 i odbiór izolacji STP',
          scope: 'Etapowe przejście i wycofanie starego L2 DCI',
          steps: [
            'Przenieś 40 podsieci na L3 Type-5, a pozostałe 7 VLAN-ów L2 przełączaj pojedynczo (najpierw `remove` na starym trunku, potem `multisite` na BGW).',
            'Testy akceptacyjne: wyłącz stary trunk L2 DCI, wywołaj TCN w `DC-ALPHA` i potwierdź **0 BPDU** w `DC-BETA`.'
          ],
          exitCriteria: 'Stary trunk L2 DCI wyłączony, 0 międzyośrodkowych BPDU, wszystkie 48 segmentów pod EVPN Multi-Site.'
        }
      ],
      verificationGates: [
        'Gate 1 (Brak podwójnej ścieżki): skrypt weryfikuje usunięcie VLAN-u ze starego trunku PRZED dodaniem do `nve1` `multisite`.',
        'Gate 2 (Rozdzielenie STP): niezależne Root Bridge w każdym ośrodku i zero liczników BPDU przez DCI.',
        'Gate 3 (Tłumienie BUM): `show ip arp suppression-cache` potwierdza zatrzymanie zalewania ARP.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: skok flapów MAC (`>20/s`), pętla lub burza TCN. Wycofanie i ograniczenia: najpierw wyłącz `L2VNI multisite` na BGW, potem przywróć VLAN na stary trunk (<3 min); po podziale 40 podsieci na L3 powrót do płaskiego L2 bez re-adresacji nie jest możliwy.',
      commonFailureTraps: [
        'Włączenie `L2VNI` na BGW przed zdjęciem VLAN-u ze starego trunku L2 DCI — natychmiastowa pętla L2.',
        'Bezmyślne rozciąganie wszystkich 48 VLAN-ów jako `L2VNI` zamiast konwersji 40 na L3 Type-5.',
        'Brak `arp suppress-cache` na rozciągniętych `L2VNI`.'
      ]
    }
  );

  // #27: Legacy Cisco DCNM Cluster -> NDFC 12.x / Unified Nexus Dashboard 4.1+
  regMig(
    {
      id: 'mig-ms-dcnm-to-ndfc-nd',
      title: 'Migration 27: Legacy Cisco DCNM 11.x Cluster → NDFC 12.x on Nexus Dashboard 4.1+',
      sourcePlatform: 'Legacy 2-Node Cisco DCNM 11.5 HA Pair (EoS, Custom Freeform CLI Policies, 38 Switches)',
      targetPlatform: '3-Node Nexus Dashboard 4.1+ Cluster Running NDFC 12.x (`Easy_Fabric_MSD` Governance)',
      scopeAndRisk:
        'Migrate management control of two production EVPN fabrics (`38` Nexus 9000 switches) from an end-of-support DCNM 11.5 cluster to a 3-node Nexus Dashboard (`ND 4.1+`) + `NDFC 12.x` cluster without disrupting switch data/control planes. Primary risks: deprecated DCNM freeform policies failing NDFC validation, NDFC `Recalculate & Deploy` generating destructive `no`/`shutdown` diffs during initial import, and premature DCNM teardown before backups/RBAC are proven.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Readiness Audit)',
          name: 'Parallel 3-Node ND Deployment, DCNM Backup & Policy Compatibility Audit',
          scope: 'Zero-Touch Parallel Staging & Pre-Migration Checkpoints',
          steps: [
            'Deploy the 3-node `ND 4.1+` cluster on fresh `ND-Mgmt` / `ND-Data` IPs (never reusing DCNM IPs until final cutover), install `NDFC 12.x`, and export a fresh DCNM 11.5 backup archive + per-switch `checkpoint pre-ndfc`.',
            'Run the Cisco DCNM-to-NDFC migration assessment tool against the DCNM backup to identify unsupported custom Python/freeform templates and map replacements into NDFC `switch_freeform` or native templates.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 3/3 ND nodes `Healthy`, 100% switch checkpoints saved, and zero unresolved unsupported DCNM policies.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'DCNM Backup Import into Isolated/Read-Only NDFC & Diff Elimination',
          scope: 'Non-Destructive Import + `Preview Config` Zero-Diff Gate',
          steps: [
            'Restore the DCNM fabric archive into NDFC in `Discovery / Read-Only` / staging verification first (with DCNM polling paused to avoid SSH lock contention) and import `DC-BETA` non-prod/pilot switches first.',
            'Execute `Recalculate Config` in NDFC and inspect **100% of `Preview Config` diffs**; adjust policy parameters/freeforms until `Preview` shows ZERO destructive removals (`no router bgp`, `no interface nve1`, `shutdown`).'
          ],
          exitCriteria: 'Pilot fabric `In-Sync` in NDFC with zero traffic interruption and zero destructive pending CLI lines.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Full MSD Cutover, DCNM Retirement & Off-Box Backup Validation',
          scope: 'Production Management Cutover + RBAC/Backup Sign-Off',
          steps: [
            'Import `DC-ALPHA` and `MSD` parent intent into NDFC, verify `In-Sync` compliance across all 38 switches, and migrate TACACS+/SSO RBAC roles and telemetry/Syslog targets.',
            'Acceptance Tests: Decommission legacy DCNM 11.5 VIP (keep frozen VM snapshot 14 days), push one harmless description/NTP test via `Preview → Deploy`, and restore a test NDFC backup verification.'
          ],
          exitCriteria: 'All 38 switches `In-Sync` under `ND 4.1+ / NDFC 12.x` MSD, DCNM retired cleanly, and automated SFTP backups verified.'
        }
      ],
      verificationGates: [
        'Gate 1 (Zero Destructive Diff): Mandatory human inspection of NDFC `Preview Config` shows 0 unexpected `no`/`shut`/BGP-reset commands before any `Deploy`.',
        'Gate 2 (Data-Plane Invariance): Switch BGP/NVE uptime and packet counters show zero resets during management handoff.',
        'Gate 3 (Backup & RBAC): Off-box encrypted NDFC backup completes and RBAC `Operator` vs `Admin` enforcement passes.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if NDFC `Preview Config` proposes tearing down `nve1`, `bgp`, `vpc`, or `port-channel` interfaces, or if 3-node ND quorum degrades during cutover. Rollback & Limitations: While switches have not received an NDFC `Deploy`, simply disable NDFC discovery and re-enable DCNM 11.5 (`<5 min`, zero traffic impact); once NDFC deploys altered template structures to switches, reverting to DCNM requires restoring switch `checkpoint pre-ndfc` + DCNM DB snapshot.',
      commonFailureTraps: [
        'Clicking `Recalculate & Deploy` immediately after DCNM import without reading `Preview Config`—causing NDFC to strip unmodeled brownfield CLI stanzas.',
        'Running DCNM and NDFC active polling simultaneously against the same switches, triggering AAA/SSH session exhaustion.',
        'Forgetting to convert custom DCNM freeform templates (such as TCAM carving or custom `route-map`s) before cutover.'
      ]
    },
    {
      title: 'Міграція 27: Застарілий кластер Cisco DCNM 11.x → NDFC 12.x на Nexus Dashboard 4.1+',
      sourcePlatform: 'Застаріла 2-вузлова пара Cisco DCNM 11.5 HA (EoS, кастомні freeform-політики, 38 комутаторів)',
      targetPlatform: '3-вузловий кластер Nexus Dashboard 4.1+ із NDFC 12.x (`Easy_Fabric_MSD`)',
      scopeAndRisk:
        'Перенести управління двома фабриками EVPN (38 комутаторів) із застарілого DCNM 11.5 на 3-вузловий `ND 4.1+` / `NDFC 12.x` без переривання трафіку. Ризики: непідтримувані freeform-шаблони DCNM, небезпечні видалення в `Recalculate & Deploy` під час імпорту та передчасне вимкнення DCNM.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та аудит сумісності)',
          name: 'Паралельне розгортання 3-вузлового ND, бекап DCNM і аудит шаблонів',
          scope: 'Паралельний стенд і зняття checkpoint-ів',
          steps: [
            'Розгорнути 3-вузловий `ND 4.1+` на нових IP `ND-Mgmt`/`ND-Data`, зняти бекап DCNM 11.5 і `checkpoint pre-ndfc` на кожному з 38 комутаторів.',
            'Прогнати утиліту оцінки міграції DCNM→NDFC і перенести кастомні freeform-політики в еквіваленти NDFC.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 3/3 вузли ND `Healthy`, усі checkpoint-и збережені, нуль нерозвʼязаних шаблонів.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Імпорт архіву DCNM у NDFC та усунення небезпечних diff',
          scope: 'Безпечний імпорт + ворота `Preview Config`',
          steps: [
            'Імпортувати архів DCNM у NDFC (призупинивши опитування DCNM), почати з пілотної частини `DC-BETA`.',
            'Запустити `Recalculate Config` і перевірити 100% `Preview Config`, доки diff не міститиме ЖОДНОГО `no router bgp`, `no interface nve1` чи `shutdown`.'
          ],
          exitCriteria: 'Пілотна фабрика `In-Sync` у NDFC з нулем скидів BGP/NVE.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Повний перехід MSD, виведення DCNM і тест бекапів',
          scope: 'Перемикання управління + перевірка RBAC і бекапів',
          steps: [
            'Імпортувати `DC-ALPHA` та `MSD` у NDFC, перевірити `In-Sync` на всіх 38 комутаторах і переключити RBAC/Syslog.',
            'Приймальні тести: вимкнути VIP DCNM (зберігши знімок ВМ на 14 днів), виконати тестовий `Preview → Deploy` і перевірити SFTP-бекап NDFC.'
          ],
          exitCriteria: 'Усі 38 комутаторів `In-Sync` у `ND 4.1+ / NDFC 12.x`, DCNM виведено, бекапи підтверджені.'
        }
      ],
      verificationGates: [
        'Gate 1 (Нуль деструктивного diff): ручна перевірка `Preview Config` показує 0 несподіваних `no`/`shut`.',
        'Gate 2 (Стабільність Data Plane): лічильники BGP/NVE не скидаються при переході управління.',
        'Gate 3 (Бекап і RBAC): шифрований SFTP-бекап і розмежування ролей RBAC працюють.'
      ],
      rollbackPlan:
        'Тригер зупинки: `Preview Config` пропонує видаляти `nve1`/`bgp`/`vpc` або падає кворум ND. Відкат і обмеження: до моменту `Deploy` достатньо зупинити NDFC і відновити опитування DCNM (<5 хв); після `Deploy` змінених шаблонів NDFC потрібен відкат комутаторів на `checkpoint pre-ndfc` + знімок БД DCNM.',
      commonFailureTraps: [
        'Натискання `Recalculate & Deploy` без читання `Preview Config` — видалення немодельованих CLI-блоків.',
        'Одночасне опитування комутаторів із DCNM і NDFC, що вичерпує SSH/AAA сесії.',
        'Втрата кастомних DCNM freeform-шаблонів (наприклад, TCAM чи `route-map`) перед імпортом.'
      ]
    },
    {
      title: 'Migracja 27: Klaster Cisco DCNM 11.x → NDFC 12.x na Nexus Dashboard 4.1+',
      sourcePlatform: 'Starsza 2-węzłowa para Cisco DCNM 11.5 HA (EoS, własne polityki freeform, 38 przełączników)',
      targetPlatform: '3-węzłowy klaster Nexus Dashboard 4.1+ z NDFC 12.x (`Easy_Fabric_MSD`)',
      scopeAndRisk:
        'Przenieś zarządzanie dwiema fabrykami EVPN (38 przełączników) ze wspieranego końcowo DCNM 11.5 na 3-węzłowy `ND 4.1+` / `NDFC 12.x` bez przerywania ruchu. Ryzyka: nieobsługiwane szablony freeform DCNM, destrukcyjne diffy `Recalculate & Deploy` podczas importu oraz zbyt wczesne wyłączenie DCNM.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i audyt zgodności)',
          name: 'Równoległe wdrożenie 3-węzłowego ND, kopia DCNM i audyt szablonów',
          scope: 'Równoległy staging + checkpointy przełączników',
          steps: [
            'Postaw 3-węzłowy `ND 4.1+` na nowych adresach `ND-Mgmt`/`ND-Data`, wykonaj backup DCNM 11.5 oraz `checkpoint pre-ndfc` na wszystkich 38 przełącznikach.',
            'Uruchom narzędzie oceny migracji DCNM→NDFC i zamapuj niestandardowe polityki freeform na szablony NDFC.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 3/3 węzły ND `Healthy`, zapisane checkpointy, zero nierozwiązanych polityk DCNM.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Import archiwum DCNM do NDFC i eliminacja groźnych różnic',
          scope: 'Bezpieczny import + bramka `Preview Config`',
          steps: [
            'Zaimportuj archiwum DCNM do NDFC (wstrzymując polling DCNM), zaczynając od pilotażu w `DC-BETA`.',
            'Uruchom `Recalculate Config` i przejrzyj 100% `Preview Config`, aż znikną wszelkie `no router bgp`, `no interface nve1` i `shutdown`.'
          ],
          exitCriteria: 'Fabryka pilotażowa `In-Sync` w NDFC z zerowym resetem BGP/NVE.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Pełne przejście MSD, wycofanie DCNM i test kopii zapasowych',
          scope: 'Przejęcie zarządzania + odbiór RBAC i kopii',
          steps: [
            'Zaimportuj `DC-ALPHA` i nadrzędne `MSD` do NDFC, sprawdź `In-Sync` na 38 przełącznikach oraz przepnij RBAC/Syslog.',
            'Testy akceptacyjne: wyłącz VIP DCNM (zachowaj snapshot VM na 14 dni), wykonaj testowy `Preview → Deploy` i zweryfikuj kopię SFTP NDFC.'
          ],
          exitCriteria: 'Wszystkie 38 przełączników `In-Sync` w `ND 4.1+ / NDFC 12.x`, DCNM wycofane, kopie zweryfikowane.'
        }
      ],
      verificationGates: [
        'Gate 1 (Zero destrukcyjnego diffu): ręczna weryfikacja `Preview Config` wykazuje 0 niespodziewanych `no`/`shut`.',
        'Gate 2 (Niezależność Data-Plane): czasy pracy BGP/NVE bez resetów podczas przejęcia zarządzania.',
        'Gate 3 (Kopia i RBAC): szyfrowana kopia SFTP i separacja ról RBAC zweryfikowane.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: `Preview Config` proponuje usuwanie `nve1`/`bgp`/`vpc` lub spada kworum ND. Wycofanie i ograniczenia: przed wykonaniem `Deploy` wystarczy zatrzymać NDFC i wznowić polling DCNM (<5 min); po wykonaniu `Deploy` zmienionych szablonów NDFC powrót wymaga `checkpoint pre-ndfc` na przełącznikach i snapshotu DB DCNM.',
      commonFailureTraps: [
        'Kliknięcie `Recalculate & Deploy` bez czytania `Preview Config` — wycięcie niemodelowanych bloków CLI.',
        'Równoległy polling DCNM i NDFC wyczerpujący sesje SSH/AAA.',
        'Pominięcie własnych szablonów freeform DCNM (np. TCAM lub `route-map`) przed importem.'
      ]
    }
  );

  // #28: Brownfield CLI-Managed NX-OS Fabrics -> NDFC Managed Discovery
  regMig(
    {
      id: 'mig-ms-brownfield-nxos-onboard',
      title: 'Migration 28: Brownfield CLI-Managed NX-OS Fabrics → NDFC Managed Discovery',
      sourcePlatform: 'Hand-Crafted CLI / Ansible-Managed NX-OS EVPN Fabrics (`32` Switches, Subtle Config Drift Across Leaves)',
      targetPlatform: 'NDFC 12.x `Easy_Fabric` + `Easy_Fabric_MSD` Managed Discovery (`In-Sync` Intent Governance)',
      scopeAndRisk:
        'Onboard brownfield CLI-built EVPN fabrics into NDFC without interrupting live servers or blindly overwriting working CLI policies. Because hand-crafted switches often have minor drift (inconsistent `delay-restore`, custom `route-map` names, legacy `NTP`/`Syslog` syntax), naive NDFC discovery followed by `Deploy` can flap BGP, vPC, or BGWs if drift is not harmonized first.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & CLI Drift Harmonization)',
          name: 'Brownfield Config Audit, Critical Drift Cleanup & Checkpoints',
          scope: 'Pre-Discovery Baseline + Non-Disruptive Alignment',
          steps: [
            'Run a read-only compliance script across all 32 switches to inventory `anycast-gateway-mac`, BGP ASN, Loopback numbering, `vPC` timers, and custom `route-map`/ACL/TCAM stanzas; harmonize non-disruptive syntax drift via CLI first.',
            'Save `checkpoint pre-ndfc-onboard` on every switch, create NDFC `Easy_Fabric` with **matching fabric settings** (ASN, underlay subnet mask `/31`, `OSPF` vs `eBGP`, `Loopback` IDs) and initially enable `Fabric Monitor Mode` (read-only).'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 32/32 checkpoints verified, fabric settings match brownfield reality 100%, and `Monitor Mode` discovers all links cleanly.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Canary Switch Import, Freeform Mapping & Zero-Diff Preview Gate',
          scope: '1 Non-Prod vPC Leaf Pair + `Recalculate` Dry-Run',
          steps: [
            'Switch NDFC from `Monitor Mode` to `Manage` on a single non-production leaf pair (or run `Import` with `Preview` only); map custom brownfield CLI blocks (`TCAM`, `QoS`, custom `route-map`) into NDFC `switch_freeform` policies.',
            'Run `Recalculate Config` repeatedly until NDFC `Preview Config` on the pilot pair shows only benign/approved standardization lines and zero interface/BGP resets.'
          ],
          exitCriteria: 'Pilot leaf pair reaches `In-Sync` status with 0 ms traffic loss and 100% preserved forwarding policies.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Phased Fabric-Wide Manage Transition & MSD Onboarding',
          scope: 'Staged `Preview → Deploy` + Continuous Compliance Audit',
          steps: [
            'Transition remaining spines, leaves, and BGWs in controlled batches (`Preview Config` peer-reviewed per batch before `Deploy`) and join both fabrics into `MSD`.',
            'Acceptance Tests: Introduce a simulated manual CLI description edit on 1 test port, confirm NDFC `Config Compliance` flags `Out-of-Sync` accurately, and remediate via `Preview → Deploy`.'
          ],
          exitCriteria: 'All 32 switches `In-Sync` under NDFC, drift detection verified, and zero unplanned control-plane flaps.'
        }
      ],
      verificationGates: [
        'Gate 1 (Parameter Parity): NDFC Fabric Settings (`Lo0`/`Lo1`/`Lo100`, `/31`, `anycast-gateway-mac`) match running brownfield switches before discovery.',
        'Gate 2 (Zero Destructive Diff): Every batch passes `Preview Config` peer-review with zero `no router`/`no nve`/`shut` surprises.',
        'Gate 3 (Freeform Preservation): Custom QoS, ACL, and TCAM stanzas remain intact in `show running-config` post-`Deploy`.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if `Preview Config` attempts to renumber `Loopback`s, change `anycast-gateway-mac`, or tear down `vPC`/`BGW` peering, or if any switch drops BGP during `Deploy`. Rollback & Limitations: While in `Monitor Mode` or before `Deploy`, delete the NDFC fabric object with zero switch impact; after `Deploy`, revert via switch `checkpoint pre-ndfc-onboard` (<5 min) and return fabric to `Monitor Mode`.',
      commonFailureTraps: [
        'Setting wrong `Underlay` or `Loopback` pool parameters in NDFC Fabric Settings before discovering brownfield switches.',
        'Skipping `Monitor Mode` and immediately running `Deploy` across 32 switches at once.',
        'Letting NDFC overwrite custom brownfield `route-map`s or `QoS` policies because they were not captured in `switch_freeform`.'
      ]
    },
    {
      title: 'Міграція 28: Brownfield CLI-фабрики NX-OS → Кероване виявлення в NDFC',
      sourcePlatform: 'Фабрики NX-OS EVPN під ручним CLI / Ansible (`32` комутатори з накопиченим дрейфом)',
      targetPlatform: 'Кероване виявлення в NDFC 12.x `Easy_Fabric` + `Easy_Fabric_MSD` (`In-Sync`)',
      scopeAndRisk:
        'Ввести існуючі brownfield-фабрики EVPN під управління NDFC без переривання живого трафіку й затирання робочих політик. Ризик: через розбіжності `delay-restore`, назв `route-map` або параметрів `Easy_Fabric` сліпий `Deploy` у NDFC може скинути BGP, vPC або BGW.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та вирівнювання дрейфу)',
          name: 'Аудит конфігів brownfield, вирівнювання критичного дрейфу та checkpoint',
          scope: 'Базова лінія + запуск у `Monitor Mode`',
          steps: [
            'Зібрати `anycast-gateway-mac`, ASN, діапазони Loopback, таймери vPC і кастомні `route-map`/TCAM на 32 комутаторах; усунути синтаксичний дрейф через CLI.',
            'Зберегти `checkpoint pre-ndfc-onboard`, налаштувати NDFC `Easy_Fabric` із точно такими самими параметрами й увімкнути `Fabric Monitor Mode`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 32/32 checkpoint-и збережені, налаштування NDFC на 100% збігаються з мережею, `Monitor Mode` бачить усі лінки.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Імпорт пілотної пари Leaf, мапінг freeform і нульовий diff у Preview',
          scope: '1 тестова пара vPC Leaf + сухий прогін `Recalculate`',
          steps: [
            'Перевести пілотну пару у `Manage`, перенести кастомні блоки (`TCAM`, `QoS`, `route-map`) у `switch_freeform` NDFC.',
            'Запускати `Recalculate Config`, доки `Preview Config` не міститиме жодних скидів інтерфейсів або BGP.'
          ],
          exitCriteria: 'Пілотна пара у статусі `In-Sync` із 0 мс втрат і збереженими політиками.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Поетапний перехід у `Manage` і підключення до MSD',
          scope: 'Контрольовані хвилі `Preview → Deploy` і тест дрейфу',
          steps: [
            'Перевести решту Spine, Leaf і BGW хвилями з перевіркою `Preview Config` у кожній хвилі та підʼєднати фабрики до `MSD`.',
            'Приймальні тести: внести тестову CLI-зміну опису на порту, зафіксувати `Out-of-Sync` у NDFC і вирівняти через `Preview → Deploy`.'
          ],
          exitCriteria: 'Усі 32 комутатори `In-Sync` у NDFC, детектор дрейфу перевірено, нуль незапланованих флапів.'
        }
      ],
      verificationGates: [
        'Gate 1 (Паритет параметрів): параметри `Easy_Fabric` точно відповідають brownfield-мережі до виявлення.',
        'Gate 2 (Нуль руйнівного diff): кожна хвиля проходить ревʼю `Preview Config` без `no router`/`no nve`/`shut`.',
        'Gate 3 (Збереження freeform): кастомні QoS, ACL і TCAM збережені після `Deploy`.'
      ],
      rollbackPlan:
        'Тригер зупинки: `Preview Config` намагається змінити `Loopback`, `anycast-gateway-mac` або скинути `vPC`/`BGW`. Відкат і обмеження: у `Monitor Mode` видалення обʼєкта фабрики з NDFC не впливає на комутатори; після `Deploy` відкат іде через `checkpoint pre-ndfc-onboard` (<5 хв) із поверненням у `Monitor Mode`.',
      commonFailureTraps: [
        'Невірні пули `Loopback` або налаштування `Underlay` у NDFC до імпорту brownfield.',
        'Пропуск `Monitor Mode` і сліпий `Deploy` одразу на 32 комутатори.',
        'Втрата кастомних `route-map` чи `QoS` через ігнорування `switch_freeform`.'
      ]
    },
    {
      title: 'Migracja 28: Fabryki NX-OS zarządzane z CLI (Brownfield) → Wykrywanie w NDFC',
      sourcePlatform: 'Fabryki NX-OS EVPN budowane ręcznie z CLI / Ansible (`32` przełączniki z dryfem)',
      targetPlatform: 'Zarządzane wykrywanie NDFC 12.x `Easy_Fabric` + `Easy_Fabric_MSD` (`In-Sync`)',
      scopeAndRisk:
        'Przejmij istniejące fabryki EVPN pod kontrolę NDFC bez przerywania ruchu serwerów i nadpisywania działających polityk CLI. Ryzyko: przez rozbieżny `delay-restore`, nazwy `route-map` lub błędne parametry `Easy_Fabric`, ślepy `Deploy` w NDFC może zresetować BGP, vPC lub BGW.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i wyrównanie dryfu CLI)',
          name: 'Audyt konfiguracji brownfield, usunięcie krytycznego dryfu i checkpointy',
          scope: 'Linia bazowa + start w `Monitor Mode`',
          steps: [
            'Zinwentaryzuj `anycast-gateway-mac`, ASN, pule Loopback, timery vPC oraz własne `route-map`/TCAM na 32 przełącznikach; wyrównaj dryf składniowy w CLI.',
            'Zapisz `checkpoint pre-ndfc-onboard`, ustaw NDFC `Easy_Fabric` z identycznymi parametrami i włącz na start `Fabric Monitor Mode`.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 32/32 checkpointy zapisane, ustawienia NDFC w 100% zgodne z siecią, `Monitor Mode` odkrywa wszystkie łącza.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Import pilotażowej pary Leaf, mapowanie freeform i bramka zerowego diffu',
          scope: '1 nieprodukcyjna para vPC Leaf + test `Recalculate`',
          steps: [
            'Przełącz parę pilotażową na `Manage`, przenieś własne bloki (`TCAM`, `QoS`, `route-map`) do `switch_freeform` w NDFC.',
            'Powtarzaj `Recalculate Config`, aż `Preview Config` nie pokaże żadnych resetów interfejsów ani BGP.'
          ],
          exitCriteria: 'Para pilotażowa osiąga `In-Sync` przy 0 ms strat i zachowaniu wszystkich polityk.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Etapowe przejście na `Manage` i włączenie do MSD',
          scope: 'Fale `Preview → Deploy` i test wykrywania dryfu',
          steps: [
            'Przejmij kolejne Spine, Leaf i BGW partiami (każda po przeglądzie `Preview Config`) oraz dołącz obie fabryki do `MSD`.',
            'Testy akceptacyjne: zmień ręcznie opis portu testowego w CLI, potwierdź alert `Out-of-Sync` w NDFC i przywróć stan przez `Preview → Deploy`.'
          ],
          exitCriteria: 'Wszystkie 32 przełączniki `In-Sync` w NDFC, detekcja dryfu zweryfikowana, zero nieplanowanych flapów.'
        }
      ],
      verificationGates: [
        'Gate 1 (Zgodność parametrów): ustawienia `Easy_Fabric` odpowiadają sieci brownfield przed wykryciem.',
        'Gate 2 (Zero groźnego diffu): każda partia przechodzi przegląd `Preview Config` bez `no router`/`no nve`/`shut`.',
        'Gate 3 (Zachowanie freeform): własne QoS, ACL i TCAM pozostają nienaruszone po `Deploy`.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: `Preview Config` próbuje zmieniać `Loopback`, `anycast-gateway-mac` lub rozrywać `vPC`/`BGW`. Wycofanie i ograniczenia: w `Monitor Mode` usunięcie fabryki z NDFC jest bezwpływowe; po `Deploy` cofnij przełączniki przez `checkpoint pre-ndfc-onboard` (<5 min) i wróć do `Monitor Mode`.',
      commonFailureTraps: [
        'Błędne pule `Loopback` lub ustawienia `Underlay` w NDFC przed odkryciem fabryki brownfield.',
        'Pominięcie `Monitor Mode` i natychmiastowy `Deploy` na 32 przełącznikach naraz.',
        'Nadpisanie własnych `route-map` lub `QoS` przez brak wpisów `switch_freeform`.'
      ]
    }
  );

  // #29: Border Gateway Hardware Refresh (Single-BGW Window Draining via GIR)
  regMig(
    {
      id: 'mig-ms-bgw-hardware-refresh',
      title: 'Migration 29: Border Gateway Hardware Refresh (Single-BGW Draining via GIR)',
      sourcePlatform: 'Aging Nexus 93180YC-EX BGW Pair (`ALPHA-BGW-01/02`, Approaching TCAM/Buffer Limits)',
      targetPlatform: 'Nexus 9336C-FX2 BGW Pair (`ALPHA-BGW-01N/02N`, 100G DCI Ready + GIR Maintenance Hygiene)',
      scopeAndRisk:
        'Replace both `DC-ALPHA` Border Gateways one-at-a-time without interrupting cross-site Multi-Site traffic. Because BGWs share the `Loopback100` Multi-Site Anycast VIP, bringing up a replacement BGW prematurely (before full fabric/ISN convergence) or pulling power without graceful BGP/GIR draining causes severe blackholing or BUM duplication.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Replacement Staging)',
          name: 'Off-Network Staging, Config Parity Diff & Optical Verification',
          scope: 'Pre-Cutover Burn-In + Exact VIP/Site-ID/Route-Map Parity',
          steps: [
            'Pre-stage `ALPHA-BGW-01N` (`9336C-FX2`) offline with identical NX-OS target release, `Site-ID 65101`, `Loopback0` (`10.250.1.21/32`), `Loopback1`, `Loopback100` (`10.250.252.101/32`), `delay-restore 300`, `fabric-tracking`, `dci-tracking`, and identical `route-map`s.',
            'Verify all `ISN` and `Spine` replacement optics/fibers via DOM/light levels with ports `admin shut` prior to the window, and save `checkpoint pre-bgw-swap` on `ALPHA-BGW-02` and peer ISN/Spines.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Config parity diff 100% clean, `Loopback100` VIP and `delay-restore 300` verified offline, and healthy optical budgets.'
        },
        {
          wave: 'Wave 1 (Pilot / First BGW Swap)',
          name: 'GIR Graceful Drain of `ALPHA-BGW-01` & Cutover to `ALPHA-BGW-01N`',
          scope: 'Zero-Drop Single-BGW Drain, Swap & `delay-restore` Bring-Up',
          steps: [
            'Execute GIR (`system mode maintenance`) on `ALPHA-BGW-01` to gracefully isolate BGP/OSPF/NVE and shift 100% of cross-site traffic onto `ALPHA-BGW-02` (`show evpn multisite dci-links` confirms active traffic on `BGW-02` only).',
            'Swap fiber trunks to `ALPHA-BGW-01N` (with `system mode maintenance` initially active!), verify OSPF/iBGP/ISN eBGP and `nve1` peer stability first, then execute `no system mode maintenance` so `delay-restore 300` safely gates Multi-Site VIP re-entry.'
          ],
          exitCriteria: 'Cross-site ping/app streams suffer <1s blip during GIR drain and 0% packet loss when `ALPHA-BGW-01N` restores after `delay-restore` timer.'
        },
        {
          wave: 'Wave 2 (Second BGW Swap & Acceptance Tests)',
          name: '72-Hour Soak, `ALPHA-BGW-02` → `02N` GIR Swap & Hardware Retirement',
          scope: 'Second Node Cutover + N-1 BGW Failover Acceptance',
          steps: [
            'After a 72-hour soak confirming zero errors on `ALPHA-BGW-01N`, repeat the exact GIR drain procedure (`system mode maintenance` → swap → verify underlay/BGP → `no system mode maintenance`) for `ALPHA-BGW-02` → `ALPHA-BGW-02N`.',
            'Acceptance Tests: Verify ECMP across both new `9336C-FX2` BGWs, confirm BUM DF re-election symmetry (`show bgp l2vpn evpn route-type 3`), and decommission legacy EX chassis.'
          ],
          exitCriteria: 'Both `9336C-FX2` BGWs active in ECMP across `ISN-CORE`, zero BUM duplication, and legacy EX hardware retired.'
        }
      ],
      verificationGates: [
        'Gate 1 (GIR Isolation): `ALPHA-BGW-01` shows `System Mode: Maintenance` and 0 active data traffic BEFORE disconnecting any fibers.',
        'Gate 2 (Pre-Restore Convergence): `ALPHA-BGW-01N` establishes full `OSPF` + `iBGP EVPN` + `ISN eBGP` BEFORE leaving maintenance mode.',
        'Gate 3 (DF & VIP Symmetry): Both new BGWs share `Loopback100` VIP with deterministic BUM DF assignment.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if `ALPHA-BGW-02` drops >0.2% traffic during `BGW-01` GIR drain, if `ALPHA-BGW-01N` fails `df-bit 9100` or BGP/EVPN bring-up, or if BUM duplication occurs. Rollback & Limitations: While `ALPHA-BGW-01` remains racked/powered off-path, move patch cords back to `ALPHA-BGW-01` and run `no system mode maintenance` (<10 min); limitation—if legacy EX hardware is already un-racked/wiped after Wave 2, rollback requires re-staging an equivalent BGW.',
      commonFailureTraps: [
        'Unplugging `ALPHA-BGW-01` without running GIR `system mode maintenance` first, causing hard BFD/BGP timeout drops.',
        'Bringing `ALPHA-BGW-01N` online with `Loopback100` advertised before `iBGP` Spine EVPN routes converge—blackholing cross-site traffic for `delay-restore` bypasses.',
        'Forgetting `delay-restore 300` or mismatching `Site-ID` on the replacement BGW.'
      ]
    },
    {
      title: 'Міграція 29: Заміна обладнання Border Gateway (поодинокий дренаж BGW через GIR)',
      sourcePlatform: 'Застаріла пара Border Gateway Nexus 93180YC-EX (`ALPHA-BGW-01/02`, межа TCAM/буферів)',
      targetPlatform: 'Пара Nexus 9336C-FX2 BGW (`ALPHA-BGW-01N/02N`, 100G DCI і гігієна GIR)',
      scopeAndRisk:
        'Поетапно замінити обидва BGW у `DC-ALPHA` без переривання міжсайтового трафіку. Оскільки BGW ділять спільний `Loopback100` Anycast VIP, передчасна поява нового BGW до повної збіжності EVPN або відключення кабелів без GIR провокує чорні діри або дублювання BUM.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та стендова підготовка)',
          name: 'Офлайн-підготовка, перевірка паритету конфігів та оптики',
          scope: 'Передміграційний прогін + повний паритет VIP/Site-ID',
          steps: [
            'Налаштувати `ALPHA-BGW-01N` (`9336C-FX2`) офлайн з тим самим `Site-ID 65101`, `Loopback0/1/100`, `delay-restore 300`, `fabric-tracking`, `dci-tracking` та ідентичними `route-map`.',
            'Перевірити оптику та зняти `checkpoint pre-bgw-swap` на `ALPHA-BGW-02`, Spine та ISN.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% паритет конфігурації, перевірений `Loopback100` і оптичний бюджет.'
        },
        {
          wave: 'Wave 1 (Пілот / Заміна першого BGW)',
          name: 'Дренаж GIR на `ALPHA-BGW-01` і перемикання на `ALPHA-BGW-01N`',
          scope: 'Кероване виведення одного BGW і запуск із `delay-restore`',
          steps: [
            'Активувати GIR (`system mode maintenance`) на `ALPHA-BGW-01`, перевівши 100% трафіку на `ALPHA-BGW-02`.',
            'Перепідключити оптоволокно на `ALPHA-BGW-01N` (спочатку в режимі `system mode maintenance`!), дочекатися підняття OSPF/iBGP/ISN eBGP, і лише потім виконати `no system mode maintenance`.'
          ],
          exitCriteria: 'Втрати <1с під час дренажу GIR та 0% втрат при поверненні `ALPHA-BGW-01N` після `delay-restore`.'
        },
        {
          wave: 'Wave 2 (Другий BGW і приймальні тести)',
          name: '72-год стабілізація, заміна `ALPHA-BGW-02` → `02N` і виведення EX',
          scope: 'Заміна другого вузла та приймання ECMP / DF',
          steps: [
            'Через 72 години стабільної роботи повторити процедуру GIR для `ALPHA-BGW-02` → `ALPHA-BGW-02N`.',
            'Приймальні тести: підтвердити ECMP по обох `9336C-FX2` і коректний розподіл BUM DF.'
          ],
          exitCriteria: 'Обидва `9336C-FX2` BGW працюють в ECMP, нуль дублів BUM, старі EX демонтовані.'
        }
      ],
      verificationGates: [
        'Gate 1 (Ізоляція GIR): `ALPHA-BGW-01` має `System Mode: Maintenance` і 0 трафіку ДО виймання патч-кордів.',
        'Gate 2 (Збіжність до виходу): OSPF + iBGP EVPN + ISN eBGP підняті ДО `no system mode maintenance`.',
        'Gate 3 (Симетрія VIP і DF): обидва нові BGW ділять `Loopback100` із чітким вибором DF.'
      ],
      rollbackPlan:
        'Тригер зупинки: втрата >0.2% на `ALPHA-BGW-02`, збій підняття BGP/`df-bit` на `01N` або дублі BUM. Відкат і обмеження: поки старий `BGW-01` збережений поруч, повернути патч-корди та зняти maintenance (<10 хв); після демонтажу шасі EX відкат потребує нового налаштування шасі.',
      commonFailureTraps: [
        'Відключення лінків `ALPHA-BGW-01` без GIR `system mode maintenance`.',
        'Оголошення `Loopback100` на новому BGW до збіжності внутрішнього iBGP EVPN.',
        'Забутий `delay-restore 300` або помилковий `Site-ID`.'
      ]
    },
    {
      title: 'Migracja 29: Wymiana sprzętowa Border Gateway (drenaż pojedynczego BGW przez GIR)',
      sourcePlatform: 'Starzejąca się para Border Gateway Nexus 93180YC-EX (`ALPHA-BGW-01/02`, limity TCAM/buforów)',
      targetPlatform: 'Para Nexus 9336C-FX2 BGW (`ALPHA-BGW-01N/02N`, 100G DCI i higiena GIR)',
      scopeAndRisk:
        'Wymień oba Border Gateway w `DC-ALPHA` pojedynczo bez przerywania ruchu międzyośrodkowego. Ponieważ BGW współdzielą `Loopback100` Anycast VIP, przedwczesne wystawienie nowego BGW przed zbieżnością EVPN lub odpięcie kabli bez GIR grozi czarnymi dziurami lub duplikacją BUM.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i staging sprzętowy)',
          name: 'Konfiguracja offline, porównanie parzystości i weryfikacja optyki',
          scope: 'Testy przed oknem + pełna zgodność VIP/Site-ID/Route-Map',
          steps: [
            'Przygotuj `ALPHA-BGW-01N` (`9336C-FX2`) offline z identycznym `Site-ID 65101`, `Loopback0/1/100`, `delay-restore 300`, `fabric-tracking`, `dci-tracking` i `route-map`.',
            'Zweryfikuj optykę i zapisz `checkpoint pre-bgw-swap` na `ALPHA-BGW-02`, Spine oraz ISN.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% zgodności konfiguracji, zweryfikowany `Loopback100` i budżet optyczny.'
        },
        {
          wave: 'Wave 1 (Pilotaż / Wymiana pierwszego BGW)',
          name: 'Drenaż GIR na `ALPHA-BGW-01` i przejście na `ALPHA-BGW-01N`',
          scope: 'Bezstratny drenaż pojedynczego BGW i powrót z `delay-restore`',
          steps: [
            'Uruchom GIR (`system mode maintenance`) na `ALPHA-BGW-01`, przenosząc 100% ruchu na `ALPHA-BGW-02`.',
            'Przepnij światłowody na `ALPHA-BGW-01N` (z aktywnym `system mode maintenance`!), potwierdź OSPF/iBGP/ISN eBGP, a dopiero potem wyłącz maintenance (`no system mode maintenance`).'
          ],
          exitCriteria: 'Wahnięcie <1s podczas drenażu GIR oraz 0% strat przy powrocie `ALPHA-BGW-01N` po timerze `delay-restore`.'
        },
        {
          wave: 'Wave 2 (Drugi BGW i testy akceptacyjne)',
          name: '72h wygrzewania, wymiana `ALPHA-BGW-02` → `02N` i wycofanie EX',
          scope: 'Wymiana drugiego węzła i akceptacja ECMP / DF',
          steps: [
            'Po 72h bezbłędnej pracy powtórz dokładnie drenaż GIR dla `ALPHA-BGW-02` → `ALPHA-BGW-02N`.',
            'Testy akceptacyjne: potwierdź ECMP na obu nowych `9336C-FX2` oraz symetrię elekcji DF dla BUM.'
          ],
          exitCriteria: 'Oba `9336C-FX2` BGW aktywne w ECMP, zero duplikacji BUM, stare EX wycofane.'
        }
      ],
      verificationGates: [
        'Gate 1 (Izolacja GIR): `ALPHA-BGW-01` ma `System Mode: Maintenance` i 0 ruchu PRZED rozpięciem światłowodów.',
        'Gate 2 (Zbieżność przed powrotem): OSPF + iBGP EVPN + ISN eBGP działają PRZED `no system mode maintenance`.',
        'Gate 3 (Symetria VIP i DF): oba nowe BGW dzielą `Loopback100` z deterministycznym DF.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: strata >0.2% na `ALPHA-BGW-02`, błąd `df-bit`/BGP na `01N` lub duplikacja BUM. Wycofanie i ograniczenia: dopóki stary `BGW-01` stoi obok, przepnij krosy z powrotem i wyłącz maintenance (<10 min); po demontażu EX powrót wymaga ponownego stagingu.',
      commonFailureTraps: [
        'Odpinanie światłowodów `ALPHA-BGW-01` bez wcześniejszego GIR `system mode maintenance`.',
        'Rozgłoszenie `Loopback100` na nowym BGW przed zbieżnością wewnętrznego iBGP EVPN.',
        'Pominięcie `delay-restore 300` lub literówka w `Site-ID`.'
      ]
    }
  );

  // #30: Live Carrier Ethernet DCI -> Dual-Carrier Coherent DWDM + IP/MPLS Migration
  regMig(
    {
      id: 'mig-ms-dci-carrier-migration',
      title: 'Migration 30: Live Single-Carrier Ethernet DCI → Dual-Carrier Coherent DWDM + IP/MPLS',
      sourcePlatform: 'Single-Provider 2×40G Carrier Ethernet DCI (`MTU 9100` Bottleneck, Single Duct SRLG)',
      targetPlatform: 'Dual-Carrier 4×100G DCI (`Carrier-North` Coherent DWDM + `Carrier-South` IP/MPLS, `MTU 9216`, `MACsec`)',
      scopeAndRisk:
        'Upgrade live DCI transport between `DC-ALPHA` and `DC-BETA` from an oversubscribed single-carrier 2×40G circuit (`MTU 9100` limit) to dual-carrier SRLG-diverse 4×100G links with `MACsec`. Critical risk: running ECMP simultaneously across legacy `MTU 9100` and new `MTU 9216` links causes erratic jumbo blackholing, and untuned BGP shifting can cause asymmetric latency jitter.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dark Burn-In)',
          name: 'Disjoint SRLG Verification, 72h Optical Burn-In & MACsec Pre-Test',
          scope: 'Isolated Carrier Acceptance Before Production BGP Exposure',
          steps: [
            'Audit `MPOE-A`/`MPOE-B` and carrier KMZ/SRLG paths; terminate `Carrier-North` (`2×100G`) on `ISN-RTR-01` and `Carrier-South` (`2×100G`) on `ISN-RTR-02` in an isolated test VRF (`VRF-DCI-BURN`).',
            'Run 72-hour Y.1564/RFC 2544 load + `ping df-bit packet-size 9150` + `MACsec XPN-256` MKA rollover tests across all 4×100G links with zero CRC/PCS/ICV errors.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 72h zero-error burn-in, `MACsec` `Secured`, and `df-bit 9150` 100% pass.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Shadow BGP Attachment & Single Non-Prod VRF Traffic Shift',
          scope: 'Controlled Policy Shift (`VRF-DEV` Only, No Mixed-MTU ECMP)',
          steps: [
            'Move `Carrier-North` and `Carrier-South` into the production ISN BGP underlay with `AS-Path` prepend / lower `Local-Pref` so legacy 40G still carries production while BGW `Loopback100` reachability appears as backup.',
            'Shift ONLY `VRF-DEV` (`L3VNI 50002`) onto the new 4×100G paths via `route-map` / `Local-Pref 250` (never sharing ECMP with the legacy `MTU 9100` 40G path!) and validate latency/throughput.'
          ],
          exitCriteria: '`VRF-DEV` passes 100G burst + `df-bit 9050` post-MACsec cleanly without affecting `VRF-CORP` on legacy 40G.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Atomic Production Shift, Legacy 40G Graceful Drain & Carrier Decommission',
          scope: 'Zero-Mixed-ECMP Shift + Dual-Carrier N-1 Acceptance',
          steps: [
            'Raise `Local-Pref` atomically on both `Carrier-North` and `Carrier-South` (`250`) while simultaneously lowering legacy 40G (`100` + `graceful-shutdown` community) so production EVPN shifts cleanly off `MTU 9100` onto `4×100G MTU 9216`.',
            'Acceptance Tests: Shut `Carrier-North` (`ISN-RTR-01`) during burn-in to prove `Carrier-South` carries full load in <300ms (BFD), then shut and disconnect legacy 40G Carrier Ethernet.'
          ],
          exitCriteria: '100% cross-site traffic runs encrypted over dual-carrier 4×100G, legacy 40G retired, and full carrier-cut resilience proven.'
        }
      ],
      verificationGates: [
        'Gate 1 (No Mixed-MTU ECMP): `show ip route <remote_Lo100>` NEVER shows 40G (`MTU 9100`) and 100G (`MTU 9216`) in the same ECMP group.',
        'Gate 2 (MACsec Line-Rate): `show macsec mka session` `Secured` on all 4×100G links with 0 ICV drops.',
        'Gate 3 (Carrier-Cut Proof): Live N-1 carrier shutdown shifts traffic in <300ms with zero session drops.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if `MACsec` MKA drops, PCS/CRC errors appear, mixed-MTU ECMP forms, or `df-bit` fails during Wave 1/2. Rollback & Limitations: Flip `Local-Pref` back to legacy 40G (`<60 sec`) while legacy circuit remains active; limitation—once legacy 40G Carrier Ethernet circuit is disconnected/cancelled after Wave 2, rollback to the old carrier is impossible without re-ordering circuits.',
      commonFailureTraps: [
        'Running ECMP simultaneously over legacy `40G MTU 9100` and new `100G MTU 9216`, causing random 50% jumbo drops.',
        'Trusting carrier sales claims of "path diversity" without auditing `MPOE-A`/`MPOE-B` building entry and manhole SRLGs.',
        'Enabling `MACsec` without adjusting `MTU 9216` clearance for the 32B SecTAG/ICV header.'
      ]
    },
    {
      title: 'Міграція 30: Єдиний Carrier Ethernet DCI → Двопровайдерний Coherent DWDM + IP/MPLS',
      sourcePlatform: 'Однопровайдерний 2×40G Carrier Ethernet DCI (`MTU 9100`, єдиний SRLG)',
      targetPlatform: 'Двопровайдерний 4×100G DCI (`Carrier-North` DWDM + `Carrier-South` IP/MPLS, `MTU 9216`, `MACsec`)',
      scopeAndRisk:
        'Перевести DCI між `DC-ALPHA` і `DC-BETA` із перевантаженого одного провайдера 2×40G (`MTU 9100`) на два диверсифіковані канали 4×100G із `MACsec`. Критичний ризик: одночасний ECMP між старим `MTU 9100` і новим `MTU 9216` провокує хаотичні дропи jumbo-пакетів.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та 72-год прогін)',
          name: 'Аудит SRLG, 72-годинний тест оптики й перевірка MACsec в ізоляції',
          scope: 'Приймання каналів до підключення до робочого BGP',
          steps: [
            'Перевірити `MPOE-A`/`MPOE-B` і траси SRLG; підключити `Carrier-North` (`2×100G`) на `ISN-RTR-01` і `Carrier-South` (`2×100G`) на `ISN-RTR-02` в ізольованому `VRF-DCI-BURN`.',
            'Виконати 72-год тест навантаження + `df-bit 9150` + ротацію ключів `MACsec XPN-256` без жодної помилки CRC/ICV.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 72 год без помилок, `MACsec Secured` і 100% `df-bit 9150`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Тіньове підключення BGP і переведення пілотного `VRF-DEV`',
          scope: 'Керований перехід без змішаного MTU ECMP',
          steps: [
            'Додати нові 4×100G у робочий ISN BGP із нижчим `Local-Pref`, щоб робочий трафік лишався на старому 40G.',
            'Перевести ЛИШЕ `VRF-DEV` (`50002`) на 4×100G (`Local-Pref 250`), не допускаючи ECMP зі старим 40G `MTU 9100`.'
          ],
          exitCriteria: '`VRF-DEV` стабільно працює поверх `MACsec` із проходженням `df-bit 9050`.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Атомарне перемикання продакшну, дренаж 40G і тест обриву провайдера',
          scope: 'Перехід на 4×100G + здача резервування N-1',
          steps: [
            'Атомарно підняти `Local-Pref 250` на нових каналах і опустити старий 40G (`graceful-shutdown`), переключивши весь EVPN-трафік.',
            'Приймальні тести: вимкнути `Carrier-North` для підтвердження переходу на `Carrier-South` за <300мс, після чого відключити старий 40G.'
          ],
          exitCriteria: '100% трафіку шифрується на 4×100G двох провайдерів, старий 40G виведено.'
        }
      ],
      verificationGates: [
        'Gate 1 (Нуль змішаного ECMP): `show ip route` ніколи не змішує `40G MTU 9100` і `100G MTU 9216`.',
        'Gate 2 (MACsec на повній швидкості): `Secured` на всіх 4×100G з 0 помилок ICV.',
        'Gate 3 (Стійкість до втрати провайдера): перемикання за <300мс без розриву сесій.'
      ],
      rollbackPlan:
        'Тригер зупинки: збій MKA `MACsec`, помилки CRC/ICV або змішаний ECMP. Відкат і обмеження: миттєво повернути `Local-Pref` на старий 40G (<60с), доки контракт не розірвано; після демонтажу 40G відкат до старого провайдера неможливий.',
      commonFailureTraps: [
        'Одночасний ECMP на старому `40G MTU 9100` і новому `100G MTU 9216`.',
        'Довіра словам провайдера без перевірки вводів `MPOE-A`/`MPOE-B` і колодязів SRLG.',
        'Ввімкнення `MACsec` без перевірки запасу `9216` MTU під 32B SecTAG/ICV.'
      ]
    },
    {
      title: 'Migracja 30: Pojedynczy Carrier Ethernet DCI → Dwóch operatorów Coherent DWDM + IP/MPLS',
      sourcePlatform: 'Pojedynczy operator 2×40G Carrier Ethernet DCI (`MTU 9100`, pojedyncze SRLG)',
      targetPlatform: 'Dwóch operatorów 4×100G DCI (`Carrier-North` DWDM + `Carrier-South` IP/MPLS, `MTU 9216`, `MACsec`)',
      scopeAndRisk:
        'Przenieś transmisję DCI między `DC-ALPHA` a `DC-BETA` z przeciążonego łącza jednego operatora 2×40G (`MTU 9100`) na rozłączne SRLG 4×100G z `MACsec`. Krytyczne ryzyko: równoczesny ECMP na starym `MTU 9100` i nowym `MTU 9216` powoduje losowe czarne dziury jumbo.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i 72h wygrzewania)',
          name: 'Audyt SRLG, 72-godzinny test optyki i walidacja MACsec w izolacji',
          scope: 'Odbiór nowych łączy przed wpięciem do produkcyjnego BGP',
          steps: [
            'Zweryfikuj wejścia `MPOE-A`/`MPOE-B` i trasy SRLG; podłącz `Carrier-North` (`2×100G`) do `ISN-RTR-01` i `Carrier-South` (`2×100G`) do `ISN-RTR-02` w izolowanym `VRF-DCI-BURN`.',
            'Przeprowadź 72h test Y.1564/RFC 2544 + `df-bit 9150` + rotację kluczy `MACsec XPN-256` bez błędów CRC/ICV.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 72h bez błędów, `MACsec Secured` i 100% `df-bit 9150`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Ciche wpięcie BGP i przełączenie pilotażowego `VRF-DEV`',
          scope: 'Kontrolowane przejście bez mieszanego ECMP MTU',
          steps: [
            'Wprowadź 4×100G do produkcyjnego ISN BGP z niższym `Local-Pref`, zostawiając produkcję na starym 40G.',
            'Przełącz WYŁĄCZNIE `VRF-DEV` (`50002`) na 4×100G (`Local-Pref 250`), nigdy nie łącząc ECMP ze starym 40G `MTU 9100`.'
          ],
          exitCriteria: '`VRF-DEV` stabilnie przenosi ruch nad `MACsec` z zaliczonym `df-bit 9050`.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Atomowe przejście produkcji, drenaż 40G i test cięcia operatora',
          scope: 'Przełączenie na 4×100G + akceptacja N-1',
          steps: [
            'Podnieś atomowo `Local-Pref 250` na nowych łączach i obniż stare 40G (`graceful-shutdown`), przenosząc cały ruch EVPN.',
            'Testy akceptacyjne: wyłącz `Carrier-North`, potwierdź przejęcie przez `Carrier-South` w <300ms, następnie wyłącz stare 40G.'
          ],
          exitCriteria: '100% ruchu szyfrowane na 4×100G u dwóch operatorów, stare 40G wyłączone.'
        }
      ],
      verificationGates: [
        'Gate 1 (Brak mieszanego ECMP): `show ip route` nigdy nie łączy `40G MTU 9100` i `100G MTU 9216`.',
        'Gate 2 (MACsec z prędkością linii): `Secured` na wszystkich 4×100G przy 0 błędów ICV.',
        'Gate 3 (Odporność na cięcie operatora): przełączenie w <300ms bez zrywania sesji.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: spadek MKA `MACsec`, błędy CRC/ICV lub mieszany ECMP. Wycofanie i ograniczenia: przywróć `Local-Pref` na stare 40G (<60s), dopóki łącze jest aktywne; po fizycznym wypięciu i rozwiązaniu umowy na 40G powrót nie jest możliwy.',
      commonFailureTraps: [
        'Jednoczesny ECMP przez stare `40G MTU 9100` i nowe `100G MTU 9216`.',
        'Wiara w deklaracje operatora bez audytu wejść `MPOE-A`/`MPOE-B` i studzienek SRLG.',
        'Włączenie `MACsec` bez sprawdzenia marginesu w `MTU 9216` dla 32B SecTAG/ICV.'
      ]
    }
  );

  // #31: Multi-Site Phased NX-OS Lifecycle Upgrade Campaign
  regMig(
    {
      id: 'mig-ms-nxos-upgrade-campaign',
      title: 'Migration 31: Multi-Site Phased NX-OS Lifecycle Upgrade Campaign (`ISN` → `Spines` → `BGWs` → `Leaves`)',
      sourcePlatform: '52 Nexus 9000 Switches Across `DC-ALPHA`, `DC-BETA`, and `ISN-CORE` on NX-OS `10.2(x)`',
      targetPlatform: 'Recommended NX-OS `10.3(x) / 10.4(x)` Release via NDFC Image Management & GIR Staggered Drains',
      scopeAndRisk:
        'Execute a zero-outage software lifecycle upgrade across an entire EVPN Multi-Site domain. Upgrading devices in the wrong dependency order (e.g., reloading both BGWs or both Spines simultaneously, or upgrading leaves before ISN/BGWs without checking EPLD/ISSU compatibility) causes cross-site blackholes or vPC Type-1/2 control-plane mismatches.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Image Staging)',
          name: 'PSIRT/EPLD Compatibility Matrix, NDFC Staging & Impact Pre-Flight',
          scope: 'Zero-Guessing Readiness + Golden Checkpoints',
          steps: [
            'Audit Cisco release notes, PSIRTs, and `EPLD` / `ISSU` eligibility per switch hardware (`9336C-FX2`, `93180YC-FX3`); stage NX-OS `.bin` + EPLD images onto `bootflash:` via NDFC and verify `md5sum` + free space (`>= 2 GB`).',
            'Run `show install all impact nxos bootflash:<img.bin>` and save `checkpoint pre-nxos-upg` + `show bgp l2vpn evpn summary` / `show vpc` / `show nve peers` baselines for all 52 switches.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 52/52 images checksum-verified, `install all impact` reviewed, and golden state snapshots archived.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Pilot `ISN-RTR-02`, `SPINE-02` & 1 Non-Prod Leaf Pair Using GIR Drain',
          scope: 'Dependency Order Proof + Hitless GIR Drain Validation',
          steps: [
            'Upgrade one standby/non-primary component per tier in a single pilot window using `GIR` (`system mode maintenance` → verify 0 traffic → `install all` → post-boot health + `no system mode maintenance`): `ISN-RTR-02`, then `DC-BETA SPINE-02`, then 1 non-prod vPC leaf.',
            'Compare post-upgrade `show bgp l2vpn evpn`, `show nve vni`, and `show vpc consistency-parameters` against Wave 0 baselines after a 24-hour soak.'
          ],
          exitCriteria: 'Pilot nodes run target NX-OS with 0 packet loss during GIR drain/restore and 100% baseline parity.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Strict Tiered Campaign (`ISN` → `Spines` → `BGWs` → `Leaves`) & Sign-Off',
          scope: 'One-Side-at-a-Time Rolling Windows + Final Compliance Audit',
          steps: [
            'Execute production waves strictly in order with 24h soak between redundancy halves: (1) `ISN-RTR-01` (`02` done); (2) Odd Spines → Even Spines; (3) `BGW-01` → `BGW-02` per site (via `GIR` + `delay-restore 300`); (4) vPC Leaf-A → Leaf-B pairs staggered.',
            'Acceptance Tests: Confirm NDFC Image Compliance 52/52 green, `show module` clean across all chassis, and execute one post-upgrade cross-site synthetic failover test.'
          ],
          exitCriteria: 'All 52 switches running target NX-OS `10.3(x)/10.4(x)`, zero unrecovered vPC/BGW errors, and baseline compliance signed off.'
        }
      ],
      verificationGates: [
        'Gate 1 (Strict Redundancy Lock): NEVER upgrade both `ISN`s, both `Spines`, both `BGW`s, or both `vPC` peers in the same maintenance window.',
        'Gate 2 (GIR Drain Gate): Target switch enters `system mode maintenance` and drains BGP/OSPF/NVE BEFORE `install all` starts.',
        'Gate 3 (Post-Boot Baseline Diff): BGP EVPN, NVE peers, vPC consistency, and DOM optical stats match pre-upgrade snapshot.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort of campaign if any upgraded node fails to rejoin `BGP EVPN`/`vPC`/`nve1` within 10 minutes, if `CRC`/ASIC errors appear, or if traffic loss exceeds 0.1%. Rollback & Limitations: Halt subsequent waves immediately (preserving healthy N-1 peer) and downgrade the single affected switch via `install all nxos <old.bin>` + `checkpoint pre-nxos-upg` during an isolation window; limitation—EPLD/BIOS firmware upgrades and major NX-OS config-schema jumps are NOT hitlessly reversible without a reload.',
      commonFailureTraps: [
        'Upgrading both vPC peers or both site BGWs inside the same change window—guaranteeing a full site/DCI outage.',
        'Starting `install all` on a BGW without `GIR` maintenance drain, causing hard BGP/BFD timeouts.',
        'Ignoring `bootflash:` free-space checks or EPLD requirements prior to the midnight window.'
      ]
    },
    {
      title: 'Міграція 31: Поетапна кампанія оновлення NX-OS у Multi-Site (`ISN` → `Spines` → `BGWs` → `Leaves`)',
      sourcePlatform: '52 комутатори Nexus 9000 у `DC-ALPHA`, `DC-BETA`, `ISN-CORE` на NX-OS `10.2(x)`',
      targetPlatform: 'Рекомендований реліз NX-OS `10.3(x) / 10.4(x)` через NDFC і дренажі GIR',
      scopeAndRisk:
        'Провести безперервне оновлення ПЗ у всьому домені EVPN Multi-Site. Порушення порядку залежностей або одночасне оновлення двох резервних вузлів (обидва BGW, обидва Spine чи обидва піри vPC) призводить до повної втрати звʼязку.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та підготовка образів)',
          name: 'Аудит PSIRT/EPLD, завантаження через NDFC і передпольотний аналіз',
          scope: 'Готовність без здогадок + базові знімки стану',
          steps: [
            'Перевірити сумісність EPLD/ISSU, завантажити образи на `bootflash:` через NDFC, звірити `md5sum` і вільне місце (`>= 2 GB`).',
            'Виконати `show install all impact` і зберегти `checkpoint pre-nxos-upg` + базові `show bgp l2vpn evpn`/`show vpc`/`show nve peers` на 52 комутаторах.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 52/52 образи перевірені за md5, `install all impact` чистий, знімки збережені.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Пілот: `ISN-RTR-02`, `SPINE-02` і 1 неробоча пара Leaf із GIR',
          scope: 'Перевірка порядку залежностей і безболісного GIR',
          steps: [
            'Оновити по одному вузлу в пілотному вікні через `GIR` (`system mode maintenance` → 0 трафіку → `install all` → `no system mode maintenance`).',
            'Після 24-год стабілізації звірити `evpn`, `nve` і `vpc` із базовими знімками Wave 0.'
          ],
          exitCriteria: 'Пілотні вузли працюють на цільовому NX-OS із 0 втрат і 100% збігом таблиць.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймання)',
          name: 'Сувора послідовність (`ISN` → `Spines` → `BGWs` → `Leaves`) і здача',
          scope: 'Рознесені вікна (по одній половині резерву) + аудит NDFC',
          steps: [
            'Оновлювати строго в порядку з 24-год паузою між половинами: (1) `ISN`; (2) парні/непарні `Spines`; (3) `BGW-01` → `BGW-02` (`GIR` + `delay-restore 300`); (4) пари `vPC Leaf` почергово.',
            'Приймальні тести: зелений статус 52/52 у NDFC і контрольний міжсайтовий тест failover.'
          ],
          exitCriteria: 'Усі 52 комутатори на `10.3(x)/10.4(x)`, нуль невиправлених помилок vPC/BGW.'
        }
      ],
      verificationGates: [
        'Gate 1 (Блокування резерву): НІКОЛИ не оновлювати обидва `ISN`, обидва `Spines`, обидва `BGW` чи обидва `vPC`-піри в одному вікні.',
        'Gate 2 (Дренаж GIR): вузол входить у `system mode maintenance` ДО старту `install all`.',
        'Gate 3 (Порівняння з базою): таблиці EVPN, NVE, vPC і DOM відповідають знімку Wave 0.'
      ],
      rollbackPlan:
        'Тригер зупинки: вузол не відновив EVPN/vPC/nve за 10 хв, зʼявилися помилки ASIC або втрати >0.1%. Відкат і обмеження: миттєво зупинити наступні хвилі й відкотити один проблемний комутатор (`install all <old.bin>` + `checkpoint`); оновлення EPLD/BIOS та зміни формату конфігу не відкочуються без перезавантаження.',
      commonFailureTraps: [
        'Одночасне оновлення двох пірів vPC або двох BGW в одному вікні.',
        'Запуск `install all` на BGW без попереднього дренажу `GIR`.',
        'Ігнорування вільного місця на `bootflash:` та вимог EPLD до нічного вікна.'
      ]
    },
    {
      title: 'Migracja 31: Etapowa kampania aktualizacji NX-OS w Multi-Site (`ISN` → `Spines` → `BGWs` → `Leaves`)',
      sourcePlatform: '52 przełączniki Nexus 9000 w `DC-ALPHA`, `DC-BETA`, `ISN-CORE` na NX-OS `10.2(x)`',
      targetPlatform: 'Docelowe wydanie NX-OS `10.3(x) / 10.4(x)` przez NDFC i drenaże GIR',
      scopeAndRisk:
        'Przeprowadź bezprzerwową kampanię aktualizacji oprogramowania w całej domenie EVPN Multi-Site. Błędna kolejność zależności lub równoczesna aktualizacja obu węzłów nadmiarowych (oba BGW, oba Spine lub oba peery vPC) powoduje pełną przerwę łączności.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i staging obrazów)',
          name: 'Macierz PSIRT/EPLD, dystrybucja przez NDFC i analiza impact',
          scope: 'Gotowość bez zgadywania + bazowe snapshoty stanu',
          steps: [
            'Sprawdź zgodność EPLD/ISSU, wgraj obrazy na `bootflash:` przez NDFC, zweryfikuj `md5sum` i wolne miejsce (`>= 2 GB`).',
            'Uruchom `show install all impact` oraz zapisz `checkpoint pre-nxos-upg` + bazowe `show bgp l2vpn evpn`/`show vpc`/`show nve peers` dla 52 przełączników.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 52/52 sumy kontrolne poprawne, `install all impact` czysty, snapshoty zapisane.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Pilotaż `ISN-RTR-02`, `SPINE-02` i 1 nieprodukcyjnej pary Leaf z GIR',
          scope: 'Dowód kolejności zależności i bezstratnego GIR',
          steps: [
            'Zaktualizuj pojedyncze węzły w oknie pilotażowym przez `GIR` (`system mode maintenance` → 0 ruchu → `install all` → `no system mode maintenance`).',
            'Po 24h wygrzewania porównaj `evpn`, `nve` i `vpc` z bazą z Wave 0.'
          ],
          exitCriteria: 'Węzły pilotażowe działają na docelowym NX-OS przy 0 strat i 100% zgodności tablic.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i odbiór)',
          name: 'Ścisła sekwencja (`ISN` → `Spines` → `BGWs` → `Leaves`) i odbiór',
          scope: 'Okna rozdzielone o 24h między połówkami redundancji + audyt NDFC',
          steps: [
            'Wykonuj aktualizacje ściśle w kolejności z 24h przerwą między połówkami: (1) `ISN`; (2) nieparzyste/parzyste `Spines`; (3) `BGW-01` → `BGW-02` (`GIR` + `delay-restore 300`); (4) pary `vPC Leaf` naprzemiennie.',
            'Testy akceptacyjne: 52/52 zielone w NDFC i kontrolny test failover między ośrodkami.'
          ],
          exitCriteria: 'Wszystkie 52 przełączniki na `10.3(x)/10.4(x)`, zero nienaprawionych błędów vPC/BGW.'
        }
      ],
      verificationGates: [
        'Gate 1 (Blokada redundancji): NIGDY nie aktualizuj obu `ISN`, obu `Spines`, obu `BGW` ani obu peerów `vPC` w jednym oknie.',
        'Gate 2 (Bramka GIR): węzeł wchodzi w `system mode maintenance` PRZED startem `install all`.',
        'Gate 3 (Porównanie z bazą): tablice EVPN, NVE, vPC i DOM zgadzają się ze stanem z Wave 0.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: węzeł nie wraca do `EVPN`/`vPC`/`nve1` w 10 min, błędy ASIC lub straty >0.1%. Wycofanie i ograniczenia: natychmiast wstrzymaj kolejne fale i cofnij pojedynczy przełącznik (`install all <old.bin>` + `checkpoint`); aktualizacje EPLD/BIOS oraz skoki schematu konfiguracji nie cofają się bez restartu.',
      commonFailureTraps: [
        'Aktualizacja obu peerów vPC lub obu BGW w tym samym oknie serwisowym.',
        'Uruchomienie `install all` na BGW bez wcześniejszego drenażu `GIR`.',
        'Pominięcie weryfikacji wolnego miejsca na `bootflash:` i wymogów EPLD przed nocnym oknem.'
      ]
    }
  );

  // #32: Regional Colocation Facility Decommission & Live Workload Relocation to DC-BETA
  regMig(
    {
      id: 'mig-ms-dc-relocation',
      title: 'Migration 32: Regional Colocation Facility Decommission & Workload Relocation to `DC-BETA`',
      sourcePlatform: 'Legacy Colocation Cage (`COLO-OLD`, 12 Racks, Flat L2/L3 Core, Lease Expiring in 6 Weeks)',
      targetPlatform: 'EVPN Multi-Site Fabric `DC-BETA` (`Site-ID 65102`, Automated Anycast GW + Localized NGFW)',
      scopeAndRisk:
        'Relocate production billing/logistics workloads from an expiring regional colocation cage (`COLO-OLD`) into `DC-BETA` over a 6-week migration schedule. Key risks: temporary L2 migration bridge causing STP root hijack or broadcast storms into `DC-BETA`, asymmetric return routing when half of a subnet sits in `COLO-OLD` and half in `DC-BETA`, and storage/database divergence blocking simple L2 rollback.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Controlled Migration Bridge)',
          name: 'Dependency Mapping, Isolated Migration-Leaf Bridge & VIP/NAT Prep',
          scope: 'Bounded L2/L3 Transit Bridge + Strict BPDU Containment',
          steps: [
            'Map all 12 racks at `COLO-OLD` into application dependency groups (stateless web, stateful app, DB clusters) and verify `DC-BETA` rack power, 25G ports, and NGFW policy rules are pre-staged.',
            'Connect dual 10G/25G migration trunks from `COLO-OLD` core to a dedicated Migration-Leaf vPC pair in `DC-BETA` with `rootguard` on `COLO-OLD`, `bpdufilter`/containment per migration plan, `storm-control 2%`, and `/31` routed L3 transit for already-split subnets.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): Migration bridge passes `df-bit`, zero STP TCNs in `COLO-OLD`, and `DC-BETA` target VLANs/VRFs staged.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Stateless Web Tier Relocation & Inbound VIP Localization',
          scope: '2 Non-Critical Apps Moved + North-South Symmetry Check',
          steps: [
            'Migrate 2 stateless web/API VMs from `COLO-OLD` to `DC-BETA` during maintenance window using temporary L2 bridge, keeping default gateway at `COLO-OLD` briefly while verifying NGFW/GSLB inbound reachability.',
            'Test cutover of one whole pilot subnet (`VLAN 310`) default gateway permanently from `COLO-OLD` HSRP to `DC-BETA` Anycast GW (`fabric forwarding anycast-gateway-mac`) and confirm zero asymmetric firewall drops.'
          ],
          exitCriteria: 'Pilot apps run cleanly inside `DC-BETA`, `VLAN 310` gateway cut over with <2s loss, and zero return-path tromboning.'
        },
        {
          wave: 'Wave 2 (Production Waves & Decommission)',
          name: 'Database/App Batch Waves, Gateway Flip, Bridge Removal & `COLO-OLD` Power-Down',
          scope: 'Final Workload Drain + Contract-Safe Decommission',
          steps: [
            'Relocate stateful app/DB waves per dependency group (using storage async replication + scheduled quiesce/cutover for DBs), flipping each subnet\'s gateway permanently to `DC-BETA` Anycast GW and updating BGP/GSLB ingress.',
            'Acceptance Tests: Confirm zero live MACs/flows on `COLO-OLD` for 72 hours, disconnect the temporary migration bridge, verify `DC-BETA` ↔ `DC-ALPHA` Multi-Site reachability, and sign off `COLO-OLD` power-down.'
          ],
          exitCriteria: '100% of workloads live in `DC-BETA`, temporary bridge removed, zero orphaned static routes, and `COLO-OLD` safely decommissioned.'
        }
      ],
      verificationGates: [
        'Gate 1 (Bridge Containment): `COLO-OLD` STP root remains unchanged and `storm-control` logs zero bursts.',
        'Gate 2 (Gateway Authority): No subnet runs active HSRP at `COLO-OLD` and active Anycast GW at `DC-BETA` simultaneously (prevents split-gateway ARP conflict).',
        'Gate 3 (72h Idle Drain): `COLO-OLD` interfaces show zero user/app packets for 72h before bridge removal.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if STP TCNs erupt across migration bridge, if split-gateway ARP conflicts occur, or if migrated DB latency exceeds app SLA. Rollback & Limitations: Stateless/app VMs can be moved back over the temporary bridge and gateway restored to `COLO-OLD` HSRP (<20 min per wave); limitation—once stateful databases accept production writes inside `DC-BETA` and `COLO-OLD` storage is stale, rollback requires database/storage reverse-replication rather than simple network rollback.',
      commonFailureTraps: [
        'Leaving `COLO-OLD` HSRP and `DC-BETA` EVPN Anycast Gateway active on the same VLAN simultaneously—causing intermittent ARP/MAC hijack.',
        'Building a migration trunk without `rootguard` or `storm-control`, allowing a `COLO-OLD` loop to flood `DC-BETA`.',
        'Ignoring North-South firewall symmetry while a subnet spans `COLO-OLD` and `DC-BETA`.'
      ]
    },
    {
      title: 'Міграція 32: Виведення регіонального Colocation і перенесення сервісів у `DC-BETA`',
      sourcePlatform: 'Застаріла клітка Colocation (`COLO-OLD`, 12 стійок, плоске L2/L3 ядро, завершення оренди за 6 тижнів)',
      targetPlatform: 'Фабрика EVPN Multi-Site `DC-BETA` (`Site-ID 65102`, Anycast GW і локальний NGFW)',
      scopeAndRisk:
        'Перенести робочі сервіси білінгу й логістики з майданчика `COLO-OLD` у `DC-BETA` за 6 тижнів. Основні ризики: тимчасовий міст міграції провокує перехоплення STP Root, одночасна робота HSRP у `COLO-OLD` і Anycast GW у `DC-BETA` спричиняє конфлікт шлюзів, а БД після запису не можна повернути простим L2-відкатом.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та контрольований міст)',
          name: 'Карта залежностей, ізольований Migration-Leaf міст і підготовка VIP/NGFW',
          scope: 'Обмежений транзит + жорсткий контроль STP/BPDU',
          steps: [
            'Розбити 12 стійок `COLO-OLD` на групи залежностей (web, app, DB) і підготувати стійки/порти/правила NGFW у `DC-BETA`.',
            'Зʼєднати `COLO-OLD` із парою Migration-Leaf у `DC-BETA` із `rootguard` на стороні `COLO-OLD`, `storm-control 2%` і `/31` маршрутизацією для вже розділених підмереж.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): міст проходить `df-bit`, нуль TCN у `COLO-OLD`, цільові VRF/VLAN готові.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Перенесення stateless web і локалізація вхідного VIP',
          scope: '2 некритичні сервіси + тест переключення шлюзу `VLAN 310`',
          steps: [
            'Перенести 2 stateless web-ВМ у `DC-BETA` через тимчасовий міст, перевіряючи доступ через NGFW/GSLB.',
            'Перемкнути шлюз пілотної `VLAN 310` із HSRP `COLO-OLD` на Anycast GW `DC-BETA` без одночасної активності обох.'
          ],
          exitCriteria: 'Пілот працює в `DC-BETA`, зміна шлюзу `VLAN 310` <2с без асиметрії NGFW.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та демонтаж)',
          name: 'Перенесення БД/застосунків, перемикання шлюзів і вимкнення `COLO-OLD`',
          scope: 'Повне переміщення + 72-год перевірка порожніх інтерфейсів',
          steps: [
            'Перенести хвилі БД/app через реплікацію СЗД і планові вікна, перемикаючи шлюзи підмереж на `DC-BETA` та оновлюючи BGP/GSLB.',
            'Приймальні тести: 72 години нульового трафіку на `COLO-OLD`, зняття моста міграції, перевірка звʼязку з `DC-ALPHA` і знеструмлення `COLO-OLD`.'
          ],
          exitCriteria: '100% навантажень у `DC-BETA`, тимчасовий міст прибрано, `COLO-OLD` безпечно виведено.'
        }
      ],
      verificationGates: [
        'Gate 1 (Стримування моста): корінь STP `COLO-OLD` не змінюється, `storm-control` не спрацьовує.',
        'Gate 2 (Єдиний шлюз): жоден VLAN не тримає одночасно активний HSRP `COLO-OLD` і Anycast GW `DC-BETA`.',
        'Gate 3 (72 год тиші): нуль робочих пакетів на `COLO-OLD` перед демонтажем моста.'
      ],
      rollbackPlan:
        'Тригер зупинки: шторм TCN, конфлікт шлюзів HSRP/Anycast або перевищення SLA затримок БД. Відкат і обмеження: stateless-ВМ повертаються через міст (<20 хв); після запису нових транзакцій БД у `DC-BETA` відкат потребує зворотної реплікації СЗД, а не простого L2-переміщення.',
      commonFailureTraps: [
        'Одночасно активні HSRP на `COLO-OLD` та EVPN Anycast GW на `DC-BETA` в одному VLAN.',
        'Міст міграції без `rootguard` і `storm-control`, що пропускає петлі у нову фабрику.',
        'Ігнорування симетрії NGFW під час розтягнення підмережі між двома майданчиками.'
      ]
    },
    {
      title: 'Migracja 32: Wycofanie regionalnego Colocation i przeniesienie obciążeń do `DC-BETA`',
      sourcePlatform: 'Starsza klatka Colocation (`COLO-OLD`, 12 szaf, płaski rdzeń L2/L3, wygasająca umowa za 6 tygodni)',
      targetPlatform: 'Fabryka EVPN Multi-Site `DC-BETA` (`Site-ID 65102`, Anycast GW i lokalny NGFW)',
      scopeAndRisk:
        'Przenieś produkcyjne systemy bilingowe i logistyczne z wygasającego kolokacyjnego `COLO-OLD` do `DC-BETA` w 6 tygodni. Ryzyka: tymczasowy most migracyjny powodujący przejęcie STP Root, jednoczesna praca HSRP w `COLO-OLD` i Anycast GW w `DC-BETA` (konflikt bram) oraz niemożność prostego cofnięcia baz po przyjęciu zapisów.',
      waves: [
        {
          wave: 'Wave 0 (Prechecki i kontrolowany most migracyjny)',
          name: 'Mapa zależności, izolowany most Migration-Leaf i staging VIP/NGFW',
          scope: 'Ograniczony tranzyt L2/L3 + twarda izolacja STP/BPDU',
          steps: [
            'Podziel 12 szaf `COLO-OLD` na grupy zależności (web, app, DB) oraz przygotuj zasilanie, porty 25G i reguły NGFW w `DC-BETA`.',
            'Zepnij `COLO-OLD` z dedykowaną parą Migration-Leaf w `DC-BETA` z `rootguard` po stronie `COLO-OLD`, `storm-control 2%` i tranzytem `/31` dla już rozdzielonych podsieci.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): most przechodzi `df-bit`, zero TCN w `COLO-OLD`, docelowe VRF/VLAN gotowe.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Relokacja bezstanowego web i lokalizacja VIP wejściowego',
          scope: '2 niekrytyczne aplikacje + test przełączenia bramy `VLAN 310`',
          steps: [
            'Przenieś 2 bezstanowe VM web/API do `DC-BETA` po tymczasowym moście, weryfikując wejście przez NGFW/GSLB.',
            'Przełącz na stałe bramę pilotażowego `VLAN 310` z HSRP `COLO-OLD` na Anycast GW `DC-BETA` bez jednoczesnej pracy obu bram.'
          ],
          exitCriteria: 'Pilotaż działa czysto w `DC-BETA`, zmiana bramy `VLAN 310` <2s bez asymetrii NGFW.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i likwidacja)',
          name: 'Fale DB/App, przełączenie bram, demontaż mostu i wyłączenie `COLO-OLD`',
          scope: 'Pełny drenaż obciążeń + bezpieczne odłączenie obiektu',
          steps: [
            'Przenieś grupy app/DB (replikacja macierzy + okno przełączenia), przestawiając bramy podsieci na Anycast GW `DC-BETA` oraz aktualizując BGP/GSLB.',
            'Testy akceptacyjne: 72h zerowego ruchu na `COLO-OLD`, usunięcie mostu migracyjnego, test łączności `DC-BETA` ↔ `DC-ALPHA` i wyłączenie zasilania `COLO-OLD`.'
          ],
          exitCriteria: '100% obciążeń działa w `DC-BETA`, most usunięty, zero osieroconych tras, `COLO-OLD` bezpiecznie wycofane.'
        }
      ],
      verificationGates: [
        'Gate 1 (Kontrola mostu): korzeń STP w `COLO-OLD` bez zmian, `storm-control` z zerowymi zdarzeniami.',
        'Gate 2 (Jedna brama): żaden VLAN nie ma naraz aktywnego HSRP `COLO-OLD` i Anycast GW `DC-BETA`.',
        'Gate 3 (72h ciszy): zero pakietów produkcyjnych w `COLO-OLD` przed odpięciem mostu.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: burza TCN na moście, konflikt bram HSRP/Anycast lub przekroczenie SLA opóźnień DB. Wycofanie i ograniczenia: bezstanowe VM wracają przez most (<20 min); po przyjęciu zapisów produkcyjnych przez DB w `DC-BETA` powrót wymaga odwrotnej replikacji storage zamiast prostego ruchu L2.',
      commonFailureTraps: [
        'Pozostawienie aktywnego HSRP `COLO-OLD` i Anycast GW `DC-BETA` w tym samym VLAN-ie naraz.',
        'Zbudowanie mostu migracyjnego bez `rootguard` lub `storm-control`.',
        'Pominięcie symetrii NGFW podczas rozciągania podsieci między dwiema lokalizacjami.'
      ]
    }
  );

  // =========================================================================
  // INTERVIEW PANELS #111–#122
  // =========================================================================

  // #111: DCI
  regPanel(
    {
      id: 'ms-panel-111',
      title: 'Panel 111 · Data Center Interconnect (DCI) Engineering, MTU & SRLG Diversity',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'nxos-msite',
        'arista-multisite-dci-mtu-planning',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Opening Question: Compare L2-stretched DCI (dark-fiber trunk / OTV), stretched single-fabric spines, and routed IP/ISN DCI for EVPN Multi-Site—and explain why MTU and SRLG physical path diversity break more DCI designs than BGP syntax.\n' +
        'Practical Scenario: A carrier promises "dual diverse 100G DCI circuits" between `DC-ALPHA` and `DC-BETA`, but your backup MPLS path caps MTU at `9000` while your primary DWDM path supports `9216` and MACsec adds `32` bytes. What breaks during failover?\n' +
        'Follow-up: How do you prove end-to-end VXLAN MTU clearance across an ISN without guessing?\n' +
        'Challenging Objection: Why not simply lower every server NIC inside both data centers to MTU 1350 so we never have to audit carrier MTU?',
      answer:
        'Concise Answer: Routed IP/ISN DCI isolates control planes and stops STP/BUM floods across sites. Every DCI link must clear inner payload + 50B VXLAN + any MACsec (`32B`) under `df-bit`, and carriers must have audited `SRLG` separation from building entry (`MPOE`) outward.\n' +
        'B1–B2 Simple English: A routed DCI keeps each data center independent so a loop or broadcast storm in one site cannot break the other site. Before go-live, we must check two physical things: first, that packets with VXLAN and encryption headers fit inside the smallest link MTU, and second, that our two carrier fibers really use different underground ducts and building entries.\n' +
        'Senior Detail: Stretched L2 trunks propagate STP TCNs and unknown-unicast storms, while stretching single-fabric spines merges both sites into one IGP/iBGP failure domain. Routed ISN DCI carries only outer IP/UDP VXLAN packets (`50B` overhead, plus `32B` for `802.1AE` MACsec = `82B` total). Mixing a `9216` primary DWDM path with a `9000` backup MPLS path in ECMP (or failing over to `9000` when hosts send `9000B` `DF=1` frames) silently blackholes jumbo replication because transit routers drop oversized VXLAN packets or ICMP Type-3 Code-4 never reaches inner hosts. Meanwhile, un-audited "diverse" carriers frequently share the same `MPOE` vault or highway bridge (`SRLG` collision).\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Run `ping <remote_Lo100> source loopback100 df-bit packet-size 9100` (and `8900` over MPLS backup), audit carrier KMZ/SRLG + `MPOE-A`/`MPOE-B` entry diagrams, and verify `show macsec mka session` + `show interface counters errors`.\n' +
        'Common Mistakes: Running ECMP across paths with unequal MTU (`9216` vs `9000`); trusting carrier marketing for path diversity without auditing building entry ducts; forgetting 32B MACsec overhead on top of 50B VXLAN; clamping all internal DC East-West storage traffic to 1350 MTU unnecessarily.\n' +
        'Evaluation Criteria: 1 pt for routed ISN vs stretched L2/spine comparison, 1 pt for exact 50B VXLAN + 32B MACsec MTU math, 1 pt for `SRLG`/`MPOE` diversity verification, 1 pt for rejecting blanket 1350 DC MTU in favor of scoped MSS/MTU engineering.'
    },
    {
      title: 'Співбесіда 111 · Інженерія DCI, бюджет MTU та диверсифікація SRLG',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'nxos-msite',
        'arista-multisite-dci-mtu-planning',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Вступне питання: Порівняйте розтягнутий L2 DCI, розтягнуті Spine-комутатори та маршрутизований IP/ISN DCI для EVPN Multi-Site і поясніть, чому MTU та фізична диверсифікація SRLG ламають більше проєктів, ніж синтаксис BGP.\n' +
        'Практичний сценарій: Провайдер обіцяє «два незалежні 100G DCI», але резервний MPLS має стелю MTU `9000` проти `9216` на основному DWDM, а MACsec додає `32` байти. Що зламається при переході на резерв?\n' +
        'Уточнення: Як на практиці довести проходження повного VXLAN MTU через ISN без здогадок?\n' +
        'Гостре заперечення: Чому б просто не знизити MTU на всіх серверах у двох ЦОД до 1350, щоб не перевіряти MTU операторів?',
      answer:
        'Стисла відповідь: Маршрутизований ISN DCI ізолює площини керування й блокує L2-шторми між майданчиками. Кожен лінк DCI має пропускати payload + 50B VXLAN + 32B MACsec із прапорцем `df-bit`, а два провайдери повинні мати перевірені різні `SRLG` від вводів `MPOE`.\n' +
        'Проста англійська (B1–B2): Routed DCI keeps each data center independent so a loop or broadcast storm in one site cannot break the other site. We must check that VXLAN + encryption headers fit inside the smallest link MTU and that both fibers use separate building entries and ducts.\n' +
        'Старший рівень: L2-транки переносять STP TCN, а розтягнуті Spine зливають обидва ЦОД в один домен відмов IGP/BGP. Через ISN ідуть лише зовнішні пакети VXLAN (`50B` + `32B` MACsec = `82B`). Змішування `9216` і `9000` в ECMP або перемикання на `9000` при `9000B DF=1` спричиняє «чорні діри» jumbo-кадрів. Без аудиту `MPOE-A`/`MPOE-B` і `SRLG` два провайдери часто лежать в одному колодязі.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `ping <remote_Lo100> source loopback100 df-bit packet-size 9100` (та `8900` по MPLS), аудит схем `SRLG`/`MPOE` і `show macsec mka session`.\n' +
        'Типові помилки: ECMP по каналах із різним MTU; довіра словам оператора без перевірки `SRLG`; забуті 32B MACsec; зниження MTU до 1350 для всього внутрішнього трафіку ЦОД.\n' +
        'Критерії оцінювання: 1 бал за порівняння варіантів DCI, 1 бал за математику 50B VXLAN + 32B MACsec, 1 бал за аудит `SRLG`/`MPOE`, 1 бал за аргументовану відмову від глобального 1350 MTU.'
    },
    {
      title: 'Panel 111 · Inżynieria DCI, budżet MTU i rozłączność SRLG',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'nxos-msite',
        'arista-multisite-dci-mtu-planning',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Pytanie otwierające: Porównaj rozciągnięty L2 DCI, rozciągnięte Spine oraz trasowany IP/ISN DCI dla EVPN Multi-Site i wyjaśnij, dlaczego MTU oraz fizyczne SRLG psują więcej projektów niż składnia BGP.\n' +
        'Scenariusz praktyczny: Operator obiecuje „dwa rozłączne łącza 100G DCI”, ale zapas MPLS ma limit MTU `9000` wobec `9216` na głównym DWDM, a MACsec dodaje `32` bajty. Co przestanie działać przy przełączeniu na zapas?\n' +
        'Pytanie uzupełniające: Jak udowodnić drożność pełnego MTU VXLAN przez ISN bez zgadywania?\n' +
        'Trudna obiekcja: Dlaczego po prostu nie obniżyć MTU na wszystkich serwerach w obu DC do 1350, żeby nie audytować MTU operatorów?',
      answer:
        'Zwięzła odpowiedź: Trasowany ISN DCI izoluje Control-Plane i zatrzymuje burze L2 między ośrodkami. Każde łącze DCI musi przenieść payload + 50B VXLAN + 32B MACsec z `df-bit`, a operatorzy muszą mieć zaudytowaną rozłączność `SRLG` od wejść `MPOE`.\n' +
        'Prosty angielski (B1–B2): Routed DCI keeps each data center independent so a loop or broadcast storm in one site cannot break the other site. We must check that VXLAN + encryption headers fit inside the smallest link MTU and that both fibers use separate building entries and ducts.\n' +
        'Szczegóły Senior: Trunki L2 przenoszą TCN STP, a rozciągnięte Spine łączą dwa DC w jedną domenę awarii IGP/BGP. Przez ISN przechodzą pakiety VXLAN (`50B` + `32B` MACsec = `82B`). Mieszanie `9216` i `9000` w ECMP lub przejście na `9000` przy ramkach `9000B DF=1` tworzy ciche czarne dziury jumbo. Bez audytu `MPOE-A`/`MPOE-B` i `SRLG` „różni” operatorzy często dzielą tę samą studzienkę.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `ping <remote_Lo100> source loopback100 df-bit packet-size 9100` (oraz `8900` przez MPLS), audyt tras `SRLG`/`MPOE` i `show macsec mka session`.\n' +
        'Typowe błędy: ECMP po łączach o różnym MTU; brak audytu `SRLG` w terenie; pominięcie 32B MACsec; zbędne cięcie MTU do 1350 wewnątrz fabryk DC.\n' +
        'Kryteria oceny: 1 pkt za porównanie modeli DCI, 1 pkt za matematykę 50B VXLAN + 32B MACsec, 1 pkt za audyt `SRLG`/`MPOE`, 1 pkt za obronę przed globalnym cięciem MTU do 1350.'
    }
  );

  // #112: L2 Extension Decisions
  regPanel(
    {
      id: 'ms-panel-112',
      title: 'Panel 112 · Layer-2 Extension Decisions, Application Truth & Bounded Mobility',
      roleTarget: 'Data Center Network Architect',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Opening Question: Why is "stretch Layer-2 everywhere across data centers for easy failover" an architectural anti-pattern, and what strict criteria justify extending an `L2VNI` across EVPN Multi-Site?\n' +
        'Practical Scenario: An ERP application owner demands stretching 18 production subnets (`10.30.0.0/16`) across `DC-ALPHA` and `DR-GAMMA` (680 km, 11 ms RTT) "so VMware vMotion or DR failover works without changing IPs." How do you challenge and resolve this request?\n' +
        'Follow-up: When an `L2VNI` IS legitimately stretched, what NX-OS controls stop broadcast floods and ping-ponging MAC moves from destabilizing both sites?\n' +
        'Challenging Objection: If EVPN Multi-Site supports `L2VNI` stretching natively, why shouldn\'t we enable `multisite ingress-replication` on every VNI by default?',
      answer:
        'Concise Answer: Stretched L2 couples broadcast domains, creates asymmetric ingress/egress firewall trombones, and hides real DR dependencies. Stretch `L2VNI` ONLY for bounded cluster heartbeats, migration bridges, or active/active VIP tiers under `<2 ms` RTT; default everything else to `L3 Type-5`.\n' +
        'B1–B2 Simple English: Extending Layer-2 across sites ties two data centers together for broadcast traffic, ARP issues, and asymmetric routing paths. We should only stretch Layer-2 when an application truly needs the same IP subnet in two places, like a cluster heartbeat or a temporary migration, and use Layer-3 routing everywhere else.\n' +
        'Senior Detail: Over 680 km (`11 ms` RTT), stretched L2 creates three hidden failures: (1) ingress/egress asymmetry across site firewalls (`tcp-non-syn` drops), (2) synchronous storage write-latency bottlenecks that break the app even if the IP stays the same, and (3) silent-host ARP aging (`1500s`) blackholing standby nodes. Use `L3 Type-5` with DNS/GSLB or BGP `/32` route updates for DR (`DR-GAMMA`), and reserve `multisite` L2 opt-in strictly per approved `L2VNI` with `ip arp suppress-cache`, `storm-control`, and MAC-mobility duplicate detection (`5 moves in 180s`).\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show nve vni` lists only approved L2VNIs under Multi-Site, `show ip arp suppression-cache vlan <id>` suppresses cross-site ARP flooding, and `show l2route evpn mac all` shows stable MAC sequence numbers.\n' +
        'Common Mistakes: Enabling Multi-Site L2 extension globally on all VLANs by default; stretching L2 across >5–10 ms DR WAN links without storage/NGFW analysis; forgetting `suppress-arp` and `storm-control` on stretched segments.\n' +
        'Evaluation Criteria: 1 pt for L2 stretch anti-pattern risks (BUM, NGFW asymmetry, storage physics), 1 pt for legitimate L2 opt-in criteria, 1 pt for `Type-5` + DNS/GSLB DR alternative, 1 pt for `suppress-arp`/`storm-control`/MAC-move protections.'
    },
    {
      title: 'Співбесіда 112 · Рішення щодо розтягнення L2, реальні вимоги застосунків і обмежена мобільність',
      roleTarget: 'Архітектор мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Вступне питання: Чому «розтягнути L2 всюди між ЦОД для легкого failover» є антипатерном, і які жорсткі критерії виправдовують розтягнення `L2VNI` у EVPN Multi-Site?\n' +
        'Практичний сценарій: Власник ERP вимагає розтягнути 18 робочих підмереж на `DR-GAMMA` (680 км, 11 мс RTT), «щоб переїзд працював без зміни IP». Як ви конструктивно заперечите й запропонуєте рішення?\n' +
        'Уточнення: Якщо `L2VNI` справді потрібно розтягнути, які механізми NX-OS захищають обидва ЦОД від флуду та MAC-пінг-понгу?\n' +
        'Гостре заперечення: Якщо EVPN Multi-Site підтримує L2VNI з коробки, чому б не вмикати `multisite` на кожному VNI за замовчуванням?',
      answer:
        'Стисла відповідь: Розтягнутий L2 зʼєднує широкомовні домени, створює асиметрію NGFW і маскує фізику СЗД. Розтягуйте `L2VNI` лише точково (кластерні heartbeat, тимчасова міграція або Active/Active VIP при `<2 мс` RTT); усе інше — на `L3 Type-5`.\n' +
        'Проста англійська (B1–B2): Extending Layer-2 across sites ties two data centers together for broadcast traffic, ARP issues, and asymmetric routing paths. We should only stretch Layer-2 when an application truly needs the same IP subnet in two places, and use Layer-3 routing everywhere else.\n' +
        'Старший рівень: На 680 км (11 мс) розтягнутий L2 ламає stateful NGFW (`tcp-non-syn`), впирається в затримку синхронного запису СЗД і страждає від старіння ARP (`1500с`). Для DR кращі `L3 Type-5` + DNS/GSLB, а точковий L2 opt-in вимагає `suppress-arp`, `storm-control` і контролю дублювання MAC.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show nve vni` (лише затверджені L2VNI в Multi-Site), `show ip arp suppression-cache` і `show l2route evpn mac all`.\n' +
        'Типові помилки: Увімкнення L2 `multisite` для всіх VLAN за замовчуванням; розтягнення L2 на 11+ мс DR без перевірки СЗД і NGFW; відсутність `suppress-arp` і `storm-control`.\n' +
        'Критерії оцінювання: 1 бал за ризики L2 (BUM, NGFW, фізика СЗД), 1 бал за критерії opt-in, 1 бал за альтернативу `Type-5` + DNS/GSLB, 1 бал за `suppress-arp`/MAC-move.'
    },
    {
      title: 'Panel 112 · Decyzje o rozciąganiu L2, wymagania aplikacji i ograniczona mobilność',
      roleTarget: 'Architekt Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-l2-vs-l3-boundaries',
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Pytanie otwierające: Dlaczego „rozciągajmy L2 wszędzie między DC dla łatwego failover” to antywzorzec i jakie ścisłe kryteria uzasadniają rozciągnięcie `L2VNI` w EVPN Multi-Site?\n' +
        'Scenariusz praktyczny: Właściciel ERP żąda rozciągnięcia 18 podsieci do `DR-GAMMA` (680 km, 11 ms RTT), „żeby migracja lub DR działały bez zmiany IP”. Jak merytorycznie odpowiesz i rozwiążesz ten temat?\n' +
        'Pytanie uzupełniające: Gdy `L2VNI` faktycznie musi być rozciągnięte, jakie mechanizmy NX-OS chronią oba ośrodki przed zalewaniem i ping-pongiem MAC?\n' +
        'Trudna obiekcja: Skoro EVPN Multi-Site obsługuje L2VNI natywnie, czemu nie włączać `multisite` na każdym VNI domyślnie?',
      answer:
        'Zwięzła odpowiedź: Rozciągnięte L2 skleja domeny broadcastowe, wywołuje asymetrię NGFW i maskuje fizykę macierzy. Rozciągaj `L2VNI` wyłącznie punktowo (heartbeat klastra, most migracyjny lub VIP Active/Active przy `<2 ms` RTT); domyślnie używaj `L3 Type-5`.\n' +
        'Prosty angielski (B1–B2): Extending Layer-2 across sites ties two data centers together for broadcast traffic, ARP issues, and asymmetric routing paths. We should only stretch Layer-2 when an application truly needs the same IP subnet in two places, and use Layer-3 routing everywhere else.\n' +
        'Szczegóły Senior: Na 680 km (11 ms) rozciągnięte L2 powoduje dropy `tcp-non-syn` na NGFW, zatyka zapis synchroniczny storage oraz cierpi na wygasanie ARP (`1500s`). Dla DR właściwe jest `L3 Type-5` + DNS/GSLB, a punktowy opt-in L2 wymaga `suppress-arp`, `storm-control` i detekcji duplikatów MAC.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show nve vni` (tylko zatwierdzone L2VNI), `show ip arp suppression-cache` i `show l2route evpn mac all`.\n' +
        'Typowe błędy: Domyślne rozciąganie wszystkich VLAN-ów; L2 na łączach DR >10 ms bez analizy macierzy/NGFW; brak `suppress-arp` i `storm-control`.\n' +
        'Kryteria oceny: 1 pkt za ryzyka L2 (BUM, NGFW, storage), 1 pkt za kryteria opt-in, 1 pkt za alternatywę `Type-5` + DNS/GSLB, 1 pkt za `suppress-arp`/MAC-move.'
    }
  );

  // #113: EVPN Multi-Site Architecture
  regPanel(
    {
      id: 'ms-panel-113',
      title: 'Panel 113 · EVPN Multi-Site Architecture (BGW + ISN vs Single-Fabric Stretch)',
      roleTarget: 'Principal Data Center Architect',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-bum-ingress-replication'
      ],
      brief:
        'Opening Question: Explain the core architectural difference between stretching one VXLAN EVPN fabric across two buildings versus building EVPN Multi-Site with Border Gateways (`BGW`) and an Inter-Site Network (`ISN`).\n' +
        'Practical Scenario: Your team has 2 sites, 14 leaves per site, and wants independent change windows in `DC-ALPHA` and `DC-BETA`. A junior engineer suggests extending OSPF Area 0 and Spine iBGP Route-Reflector peerings straight across the DCI fiber because "it uses fewer devices." Why do you reject that?\n' +
        'Follow-up: What role do `ISN` routers (`AS 65199`) play in the data plane versus control plane?\n' +
        'Challenging Objection: Doesn\'t terminating and re-encapsulating VXLAN on BGWs add unacceptable latency compared to direct leaf-to-leaf tunnels across sites?',
      answer:
        'Concise Answer: EVPN Multi-Site isolates each site\'s underlay, iBGP RR, and BUM multicast/IR domain behind `BGW`s, whereas stretching one fabric merges both sites into a single failure domain. BGWs add sub-10-microsecond ASIC re-encapsulation while cutting cross-site BUM and blast radius dramatically.\n' +
        'B1–B2 Simple English: In a single stretched fabric, one IGP or route-reflector problem can hurt both data centers at the same time, and every leaf talks directly to every remote leaf. With EVPN Multi-Site, Border Gateways sit at the edge of each site, keep local problems local, and summarize remote reachability across the ISN.\n' +
        'Senior Detail: Stretching OSPF/iBGP across DCI forces full-mesh NVE peer state (`O(N^2)` IMET tunnels across WAN), leaks local underlay flaps into the partner site, and prevents independent site ASNs/maintenance isolation. In EVPN Multi-Site, `ISN` routers are pure IP transit + eBGP EVPN route servers (`next-hop-unchanged`, `retain route-target all`, NO `nve1` VTEP). BGWs terminate site-internal VXLAN (`Loopback1` PIP) and re-encapsulate cross-site frames with `Loopback100` VIP in CloudScale ASIC hardware (`~1–5 microseconds`—negligible next to `1.2 ms` fiber RTT).\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Confirm `show ip ospf neighbors` on BGWs shows ONLY local spines (zero remote-site IGP neighbors), `show bgp l2vpn evpn summary` separates internal iBGP RRs from ISN eBGP peers, and `show nve peers` on leaves lists only local leaves + local BGW VIP/PIP.\n' +
        'Common Mistakes: Peering site OSPF or iBGP RR directly across DCI; configuring `nve1` on `ISN` routers; forgetting `next-hop-unchanged` on ISN eBGP EVPN sessions.\n' +
        'Evaluation Criteria: 1 pt for failure-domain/scaling comparison, 1 pt for independent underlay & NVE tunnel isolation, 1 pt for `ISN` pure IP + eBGP RS role, 1 pt for debunking ASIC re-encap latency myth.'
    },
    {
      title: 'Співбесіда 113 · Архітектура EVPN Multi-Site (BGW + ISN проти розтягнення однієї фабрики)',
      roleTarget: 'Головний архітектор ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-bum-ingress-replication'
      ],
      brief:
        'Вступне питання: Поясніть ключову різницю між розтягненням однієї фабрики VXLAN EVPN на дві будівлі та EVPN Multi-Site із Border Gateway (`BGW`) і `ISN`.\n' +
        'Практичний сценарій: Інженер пропонує продовжити OSPF Area 0 і сесії Spine iBGP RR напряму через DCI між двома ЦОД, бо «так менше пристроїв». Чому ви відхилите такий дизайн?\n' +
        'Уточнення: Яку роль відіграють маршрутизатори `ISN` (`AS 65199`) у площині даних проти площини керування?\n' +
        'Гостре заперечення: Хіба переінкапсуляція VXLAN на BGW не додає критичної затримки порівняно з прямими тунелями leaf-to-leaf?',
      answer:
        'Стисла відповідь: EVPN Multi-Site ізолює underlay, iBGP RR і домен BUM кожного сайту за `BGW`, тоді як єдина розтягнута фабрика обʼєднує обидва ЦОД в один домен відмов. Реінкапсуляція на ASIC BGW додає лічені мікросекунди.\n' +
        'Проста англійська (B1–B2): In a single stretched fabric, one IGP or route-reflector problem can hurt both data centers at the same time. With EVPN Multi-Site, Border Gateways sit at the edge of each site, keep local problems local, and exchange summarized remote reachability across the ISN.\n' +
        'Старший рівень: Прямий OSPF/iBGP через DCI створює міжсайтову повну сітку NVE-тунелів (`O(N^2)` IMET через WAN) і переносить локальні флапи між ЦОД. `ISN` у Multi-Site — це лише IP-транзит і eBGP EVPN route-server (`next-hop-unchanged`, без `nve1`). ASIC CloudScale на BGW переінкапсулює VXLAN за 1–5 мікросекунд (непомітно на фоні 1.2 мс оптики).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show ip ospf neighbors` на BGW (лише локальні Spine), `show nve peers` на листах (лише локальні листи і BGW).\n' +
        'Типові помилки: Розтягнення OSPF/iBGP через DCI; створення `nve1` на `ISN`; відсутність `next-hop-unchanged` на `ISN`.\n' +
        'Критерії оцінювання: 1 бал за порівняння доменів відмов, 1 бал за ізоляцію NVE/underlay, 1 бал за роль `ISN`, 1 бал за спростування міфу про затримку ASIC.'
    },
    {
      title: 'Panel 113 · Architektura EVPN Multi-Site (BGW + ISN vs rozciąganie jednej fabryki)',
      roleTarget: 'Główny Architekt Data Center',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-bum-ingress-replication'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij zasadniczą różnicę między rozciągnięciem jednej fabryki VXLAN EVPN na dwa budynki a EVPN Multi-Site z Border Gateway (`BGW`) oraz `ISN`.\n' +
        'Scenariusz praktyczny: Młodszy inżynier proponuje przedłużyć OSPF Area 0 i sesje Spine iBGP RR bezpośrednio przez łącze DCI, bo „wymaga mniej urządzeń”. Dlaczego odrzucasz ten pomysł?\n' +
        'Pytanie uzupełniające: Jaką rolę pełnią routery `ISN` (`AS 65199`) w Data-Plane względem Control-Plane?\n' +
        'Trudna obiekcja: Czy terminowanie i ponowna enkapsulacja VXLAN na BGW nie dodaje niedopuszczalnych opóźnień względem tuneli leaf-to-leaf?',
      answer:
        'Zwięzła odpowiedź: EVPN Multi-Site izoluje underlay, iBGP RR oraz domenę BUM każdego ośrodka za `BGW`, podczas gdy jedna rozciągnięta fabryka łączy oba DC w jedną domenę awarii. Re-enkapsulacja w ASIC BGW trwa zaledwie kilka mikrosekund.\n' +
        'Prosty angielski (B1–B2): In a single stretched fabric, one IGP or route-reflector problem can hurt both data centers at the same time. With EVPN Multi-Site, Border Gateways sit at the edge of each site, keep local problems local, and exchange summarized remote reachability across the ISN.\n' +
        'Szczegóły Senior: Przeniesienie OSPF/iBGP przez DCI wymusza pełną siatkę tuneli NVE między ośrodkami (`O(N^2)` IMET przez WAN) i przenosi awarie IGP między DC. Routery `ISN` to wyłącznie tranzyt IP + serwery tras eBGP EVPN (`next-hop-unchanged`, bez `nve1`). Układ ASIC CloudScale na BGW prze-enkapsulowuje VXLAN w 1–5 mikrosekund (pomijalne wobec 1.2 ms RTT światłowodu).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show ip ospf neighbors` na BGW (tylko lokalne Spine), `show nve peers` na leafach (tylko lokalne leafy i BGW).\n' +
        'Typowe błędy: Rozciąganie OSPF/iBGP przez DCI; uruchamianie `nve1` na `ISN`; brak `next-hop-unchanged` na `ISN`.\n' +
        'Kryteria oceny: 1 pkt za analizę domen awarii, 1 pkt za izolację tuneli NVE/underlay, 1 pkt za rolę `ISN`, 1 pkt za obalenie mitu opóźnienia ASIC.'
    }
  );

  // #114: Border Gateway Engineering
  regPanel(
    {
      id: 'ms-panel-114',
      title: 'Panel 114 · Border Gateway (BGW) Engineering: Anycast VIP, PIP & Tracking',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'vpc-anycast-vtep-border',
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Opening Question: Why does an NX-OS EVPN Multi-Site Border Gateway need THREE distinct loopbacks (`Loopback0` RID, `Loopback1` PIP/VTEP, and `Loopback100` Multi-Site Anycast VIP), and how do two BGWs in the same site avoid duplicating BUM frames?\n' +
        'Practical Scenario: `ALPHA-BGW-01` loses ALL its ISN uplinks while its internal Spine links stay up. Remote site `DC-BETA` continues hashing half of its traffic toward `10.250.252.101` (`DC-ALPHA` Anycast VIP) and `ALPHA-BGW-01` still advertises `/32` VIP into OSPF—dropping 50% of traffic! What configuration is missing?\n' +
        'Follow-up: Why is `delay-restore` critical on a BGW after a reload or link recovery?\n' +
        'Challenging Objection: Can\'t we just run `vPC` between `ALPHA-BGW-01` and `ALPHA-BGW-02` to simplify Multi-Site redundancy?',
      answer:
        'Concise Answer: `Loopback0` runs BGP/IGP identity, `Loopback1` (unique PIP) identifies the individual BGW inside site/Type-4 DF election, and `Loopback100` (shared Anycast VIP) provides active/active DCI redundancy across `BGW-01/02`. `dci-tracking` + `fabric-tracking` + `delay-restore` stop blackholes when one BGW loses DCI or Spine uplinks.\n' +
        'B1–B2 Simple English: Each BGW has a unique VTEP IP (`Loopback1`) for itself and a shared Multi-Site VIP (`Loopback100`) for active/active load sharing between sites. If a BGW loses all links to the ISN, `evpn multisite dci-tracking` shuts down its Multi-Site VIP and NVE tunnel state so all traffic goes cleanly to the healthy partner BGW.\n' +
        'Senior Detail: Two BGWs in Anycast BGW mode do NOT need vPC between them—they coordinate BUM Designated Forwarder (`DF`) election via `BGP Type-4` (Ethernet Segment routes derived from `Site-ID`) and `PIP` reachability. When `ALPHA-BGW-01` loses all `dci-tracking` interfaces, it automatically disables `Loopback100` (`VIP`) and withdraws Multi-Site `Type-3/Type-2/Type-5` reachability so `ISN` and local spines route 100% via `ALPHA-BGW-02`. Conversely, if all `fabric-tracking` spine links fail, it withdraws `Loopback100` from the ISN. After reboot, `delay-restore 300` waits for full OSPF/iBGP/ISN table convergence before advertising `Loopback100`.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show nve multisite dci-links`, and `show nve interface nve 1 detail` (`Multi-Site delay-restore` state).\n' +
        'Common Mistakes: Reusing `Loopback1` as the Multi-Site VIP; omitting `dci-tracking` or `fabric-tracking` on uplinks; forcing `vPC` onto Anycast BGWs unnecessarily; setting `delay-restore` too low (`<180s`).\n' +
        'Evaluation Criteria: 1 pt for exact `Lo0`/`Lo1`/`Lo100` separation, 1 pt for `dci-tracking` & `fabric-tracking` blackhole fix, 1 pt for `delay-restore` & `Type-4` DF BUM prevention, 1 pt for explaining Anycast BGW vs vPC BGW.'
    },
    {
      title: 'Співбесіда 114 · Інженерія Border Gateway (BGW): Anycast VIP, PIP і tracking',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'vpc-anycast-vtep-border',
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Вступне питання: Навіщо Border Gateway потрібні ТРИ окремі loopback-и (`Loopback0` RID, `Loopback1` PIP і `Loopback100` Multi-Site Anycast VIP) і як два BGW уникають дублювання BUM?\n' +
        'Практичний сценарій: `ALPHA-BGW-01` втратив УСІ лінки до ISN, але лінки до Spine активні. `DC-BETA` досі шле 50% трафіку на `Loopback100` VIP, і половина пакетів гине на `BGW-01`! Чого не вистачає в конфігурації?\n' +
        'Уточнення: Навіщо на BGW потрібен таймер `delay-restore` після перезавантаження?\n' +
        'Гостре заперечення: Чи не простіше обʼєднати `ALPHA-BGW-01` та `ALPHA-BGW-02` у `vPC`?',
      answer:
        'Стисла відповідь: `Loopback0` — ідентичність BGP/IGP, `Loopback1` (унікальний PIP) — ідентифікація вузла та вибір DF, `Loopback100` (спільний VIP) — активне резервування між сайтами. `dci-tracking`, `fabric-tracking` і `delay-restore` усувають чорні діри при частковій ізоляції BGW.\n' +
        'Проста англійська (B1–B2): Each BGW has a unique VTEP IP (`Loopback1`) for itself and a shared Multi-Site VIP (`Loopback100`) for active/active load sharing between sites. If a BGW loses all links to the ISN, `evpn multisite dci-tracking` withdraws its Multi-Site VIP so traffic goes cleanly to the partner BGW.\n' +
        'Старший рівень: Anycast BGW працюють без `vPC`, координуючи вибір DF для BUM через маршрути `Type-4` за `Site-ID`. При втраті всіх `dci-tracking` портів `ALPHA-BGW-01` знімає `Loopback100` VIP із локального IGP, а `delay-restore 300` не пускає VIP у мережу до повної збіжності BGP EVPN після перезавантаження.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show nve interface nve 1 detail`.\n' +
        'Типові помилки: Спроба використати `Loopback1` як VIP; відсутність `dci-tracking`/`fabric-tracking`; непотрібний `vPC` на Anycast BGW; замалий `delay-restore`.\n' +
        'Критерії оцінювання: 1 бал за `Lo0`/`Lo1`/`Lo100`, 1 бал за `dci-tracking`/`fabric-tracking`, 1 бал за `delay-restore` + `Type-4` DF, 1 бал за Anycast BGW проти vPC.'
    },
    {
      title: 'Panel 114 · Inżynieria Border Gateway (BGW): Anycast VIP, PIP i tracking',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'vpc-anycast-vtep-border',
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Pytanie otwierające: Dlaczego Border Gateway potrzebuje TRZECH osobnych loopbacków (`Loopback0` RID, `Loopback1` PIP i `Loopback100` Multi-Site Anycast VIP) oraz jak dwa BGW unikają duplikacji BUM?\n' +
        'Scenariusz praktyczny: `ALPHA-BGW-01` traci WSZYSTKIE uplinki do ISN, ale połączenia ze Spine działają. `DC-BETA` nadal kieruje 50% ruchu na `Loopback100` VIP i pakiety giną na `BGW-01`! Czego brakuje w konfiguracji?\n' +
        'Pytanie uzupełniające: Po co na BGW ustawia się timer `delay-restore` po restarcie?\n' +
        'Trudna obiekcja: Czy nie prościej spiąć `ALPHA-BGW-01` i `ALPHA-BGW-02` w parę `vPC`?',
      answer:
        'Zwięzła odpowiedź: `Loopback0` obsługuje BGP/IGP, `Loopback1` (unikalny PIP) identyfikuje pojedynczy BGW i elekcję DF, a `Loopback100` (wspólny VIP) zapewnia ruch Active/Active między ośrodkami. `dci-tracking`, `fabric-tracking` i `delay-restore` eliminują czarne dziury przy izolacji BGW.\n' +
        'Prosty angielski (B1–B2): Each BGW has a unique VTEP IP (`Loopback1`) for itself and a shared Multi-Site VIP (`Loopback100`) for active/active load sharing between sites. If a BGW loses all links to the ISN, `evpn multisite dci-tracking` withdraws its Multi-Site VIP so traffic goes cleanly to the partner BGW.\n' +
        'Szczegóły Senior: Anycast BGW nie potrzebują `vPC` — koordynują elekcję DF dla BUM przez trasy `Type-4` oparte o `Site-ID`. Utrata wszystkich portów `dci-tracking` wycofuje `Loopback100` VIP z lokalnego IGP, a `delay-restore 300` wstrzymuje rozgłaszanie VIP-a po restarcie do czasu pełnej zbieżności BGP EVPN.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show nve interface nve 1 detail`.\n' +
        'Typowe błędy: Użycie `Loopback1` jako VIP; brak `dci-tracking`/`fabric-tracking`; wymuszanie `vPC` na Anycast BGW; zbyt krótki `delay-restore`.\n' +
        'Kryteria oceny: 1 pkt za podział `Lo0`/`Lo1`/`Lo100`, 1 pkt za `dci-tracking`/`fabric-tracking`, 1 pkt za `delay-restore` + `Type-4` DF, 1 pkt za Anycast BGW vs vPC.'
    }
  );

  // #115: Route Propagation
  regPanel(
    {
      id: 'ms-panel-115',
      title: 'Panel 115 · Multi-Site EVPN Route Propagation: Type-2/3/4/5, Next-Hop & RT Rewriting',
      roleTarget: 'Senior Data Center Routing Engineer',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-type2-vs-type5-interplay',
        'evpn5d2b-ts-type5-import-rt-mismatch'
      ],
      brief:
        'Opening Question: Trace how an EVPN `Type-2` MAC/IP route and a `Type-5` IP-Prefix route learned on a leaf inside `DC-ALPHA` (`AS 65101`) travel across `ISN-CORE` (`AS 65199`) and get installed on a leaf in `DC-BETA` (`AS 65102`).\n' +
        'Practical Scenario: `DC-ALPHA` and `DC-BETA` use different BGP ASNs (`65101` vs `65102`) with `route-target auto` enabled on VRFs/L2VNIs. `ALPHA-BGW-01` advertises `VRF-CORP` Type-5 routes (`RT 65101:50001`), and `DC-BETA` receives them in `show bgp l2vpn evpn`—yet `show ip route vrf VRF-CORP` on `DC-BETA` is completely empty! Why?\n' +
        'Follow-up: Why do we need `route-target retain all` on `ISN-RTR-01/02`?\n' +
        'Challenging Objection: Why shouldn\'t we filter out `Type-2` `/32` host routes at the BGW and only send `/24` `Type-5` summaries for stretched subnets?',
      answer:
        'Concise Answer: BGWs terminate site-internal EVPN, rewrite the BGP next-hop to `Loopback100` VIP (and Router-MAC to BGW RMAC), and re-originate routes across ISN eBGP. With different site ASNs and `route-target auto`, `DC-BETA` drops `RT 65101:50001` unless `rewrite-evpn-rt-asn` or explicit matching RTs are configured.\n' +
        'B1–B2 Simple English: Inside each site, leaves point to local leaf VTEPs. Across the ISN, the BGW replaces the next-hop with its Multi-Site VIP (`Loopback100`) so remote sites send traffic to the BGW first. If both sites use different AS numbers with auto Route-Targets, you must enable `rewrite-evpn-rt-asn` or set matching manual RTs so the remote site imports the routes.\n' +
        'Senior Detail: On `ALPHA-BGW`, `show bgp l2vpn evpn` receives `LEAF-01` `Type-2/Type-5` (`NH: LEAF-01 Lo1`). Exporting across ISN eBGP rewrites `Next-Hop` to `10.250.252.101` (`Lo100` VIP) and `Router-MAC` extended community to `ALPHA-BGW` RMAC. `ISN-RTR-01/02` (which have NO VRFs/VNIs) MUST configure `retain route-target all` under `address-family l2vpn evpn` plus `next-hop-unchanged`—otherwise BGP RT constraint silently discards all EVPN NLRIs! Filtering `Type-2 /32` host routes on a stretched `L2VNI` breaks symmetric/optimal L2/L3 host lookup and `suppress-arp` for migrated VMs across both sites.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show bgp l2vpn evpn vrf VRF-CORP` (look for `No export/import match` or `RT:65101:50001` vs `65102:50001`), verify `rewrite-evpn-rt-asn` on ISN eBGP neighbors, and confirm `retain route-target all` on `ISN-RTR`.\n' +
        'Common Mistakes: Leaving `route-target auto` across differing site ASNs without `rewrite-evpn-rt-asn`; omitting `retain route-target all` on VRF-less `ISN` route servers; overwriting next-hop on `ISN-RTR`.\n' +
        'Evaluation Criteria: 1 pt for BGW next-hop + RMAC rewrite walk, 1 pt for `RT` ASN mismatch (`rewrite-evpn-rt-asn` / explicit RT), 1 pt for `ISN` `retain route-target all` + `next-hop-unchanged`, 1 pt for explaining why stretched subnets still need `Type-2`.'
    },
    {
      title: 'Співбесіда 115 · Поширення маршрутів Multi-Site: Type-2/3/4/5, Next-Hop і переписування RT',
      roleTarget: 'Старший інженер маршрутизації ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-type2-vs-type5-interplay',
        'evpn5d2b-ts-type5-import-rt-mismatch'
      ],
      brief:
        'Вступне питання: Простежте шлях маршрутів EVPN `Type-2` та `Type-5` від листа `DC-ALPHA` (`AS 65101`) через `ISN-CORE` (`AS 65199`) до таблиці маршрутизації листа `DC-BETA` (`AS 65102`).\n' +
        'Практичний сценарій: Два ЦОД мають різні ASN (`65101` і `65102`) із `route-target auto`. `DC-BETA` бачить маршрути `VRF-CORP` (`RT 65101:50001`) у `show bgp l2vpn evpn`, але `show ip route vrf VRF-CORP` порожній! Чому?\n' +
        'Уточнення: Навіщо на маршрутизаторах `ISN-RTR-01/02` команда `retain route-target all`?\n' +
        'Гостре заперечення: Чому б не фільтрувати `Type-2 /32` на BGW і не передавати через ISN лише агрегати `/24` `Type-5` для розтягнутих підмереж?',
      answer:
        'Стисла відповідь: BGW термінує локальний EVPN, переписує next-hop на `Loopback100` VIP і Router-MAC на власний RMAC. За різних ASN із `route-target auto` сусідній сайт відкидає `RT 65101:50001`, якщо не ввімкнути `rewrite-evpn-rt-asn` або явні однакові RT.\n' +
        'Проста англійська (B1–B2): Inside each site, leaves point to local leaf VTEPs. Across the ISN, the BGW replaces the next-hop with its Multi-Site VIP (`Loopback100`) so remote sites send traffic to the BGW first. With different ASNs and auto Route-Targets, you need `rewrite-evpn-rt-asn` or matching manual RTs.\n' +
        'Старший рівень: На `ISN-RTR` без локальних VRF/VNI команда `retain route-target all` обовʼязкова разом із `next-hop-unchanged`, інакше ISN викине всі EVPN NLRI. Фільтрація `Type-2 /32` у розтягнутій підмережі ламає `suppress-arp` та оптимальну маршрутизацію до переміщених ВМ.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show bgp l2vpn evpn vrf VRF-CORP` (звірити RT `65101:50001` проти `65102:50001`), перевірити `rewrite-evpn-rt-asn` і `retain route-target all` на `ISN`.\n' +
        'Типові помилки: `route-target auto` при різних ASN без `rewrite-evpn-rt-asn`; пропуск `retain route-target all` на `ISN`; зміна next-hop на `ISN`.\n' +
        'Критерії оцінювання: 1 бал за шлях Next-Hop/RMAC, 1 бал за діагноз RT ASN (`rewrite-evpn-rt-asn`), 1 бал за роль `retain route-target all` на `ISN`, 1 бал за роль `Type-2` у розтягнутих L2VNI.'
    },
    {
      title: 'Panel 115 · Propagacja tras w Multi-Site: Type-2/3/4/5, Next-Hop i przepisywanie RT',
      roleTarget: 'Starszy Inżynier Routingu Data Center',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-type2-vs-type5-interplay',
        'evpn5d2b-ts-type5-import-rt-mismatch'
      ],
      brief:
        'Pytanie otwierające: Prześledź drogę trasy EVPN `Type-2` i `Type-5` z leafa w `DC-ALPHA` (`AS 65101`) przez `ISN-CORE` (`AS 65199`) aż do tablicy VRF na leafie w `DC-BETA` (`AS 65102`).\n' +
        'Scenariusz praktyczny: Oba ośrodki mają różne ASN (`65101` vs `65102`) z `route-target auto`. `DC-BETA` widzi trasy `VRF-CORP` (`RT 65101:50001`) w `show bgp l2vpn evpn`, ale `show ip route vrf VRF-CORP` jest puste! Dlaczego?\n' +
        'Pytanie uzupełniające: Po co na routerach `ISN-RTR-01/02` wymagane jest `retain route-target all`?\n' +
        'Trudna obiekcja: Czemu nie wyfiltrować tras hostowych `Type-2 /32` na BGW i nie wysyłać przez ISN wyłącznie agregatów `/24` `Type-5` dla rozciągniętych podsieci?',
      answer:
        'Zwięzła odpowiedź: BGW terminuje lokalny EVPN, przepisuje next-hop na `Loopback100` VIP i Router-MAC na własny RMAC. Przy różnych ASN i `route-target auto` drugi ośrodek odrzuca `RT 65101:50001` bez `rewrite-evpn-rt-asn` lub jawnych spójnych RT.\n' +
        'Prosty angielski (B1–B2): Inside each site, leaves point to local leaf VTEPs. Across the ISN, the BGW replaces the next-hop with its Multi-Site VIP (`Loopback100`) so remote sites send traffic to the BGW first. With different ASNs and auto Route-Targets, you need `rewrite-evpn-rt-asn` or matching manual RTs.\n' +
        'Szczegóły Senior: Na bez-VRF-owych `ISN-RTR` komenda `retain route-target all` z `next-hop-unchanged` jest obowiązkowa — bez niej serwer tras porzuca wszystkie NLRI EVPN. Wycięcie `Type-2 /32` na rozciągniętym `L2VNI` psuje `suppress-arp` i precyzyjny ruch do przeniesionych VM.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show bgp l2vpn evpn vrf VRF-CORP` (porównanie RT `65101:50001` vs `65102:50001`), `rewrite-evpn-rt-asn` oraz `retain route-target all` na `ISN`.\n' +
        'Typowe błędy: `route-target auto` przy różnych ASN bez `rewrite-evpn-rt-asn`; brak `retain route-target all` na `ISN`; nadpisywanie next-hopu przez `ISN`.\n' +
        'Kryteria oceny: 1 pkt za reoryginację Next-Hop/RMAC, 1 pkt za diagnozę RT ASN (`rewrite-evpn-rt-asn`), 1 pkt za rolę `retain route-target all` na `ISN`, 1 pkt za znaczenie `Type-2` w rozciągniętych L2VNI.'
    }
  );

  // #116: Inter-Site Forwarding
  regPanel(
    {
      id: 'ms-panel-116',
      title: 'Panel 116 · Inter-Site Data-Plane Forwarding: Decap/Re-Encap, RMAC & L3VNI',
      roleTarget: 'Senior Data Center Packet-Path Specialist',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-rt-rmac-encap-communities',
        'evpn5d2b-dp-external-unknown-flows',
        'evpn5d2b-bl-default-route-type5'
      ],
      brief:
        'Opening Question: Walk packet-by-packet from `Host-A` (`10.10.10.11`, `VLAN 110`, `DC-ALPHA LEAF-01`) to `Host-B` (`10.20.20.22`, `VLAN 220`, `DC-BETA LEAF-05`) across an EVPN Multi-Site Symmetric IRB data plane—including every outer IP, VNI, and inner/outer MAC rewrite.\n' +
        'Practical Scenario: Control-plane BGP EVPN tables look 100% converged on both sites, yet inter-site L3 packets inside `VRF-CORP` drop silently at `BETA-BGW-01`, while intra-subnet L2 ping works! What data-plane/RMAC/L3VNI mismatch causes L3-only failure?\n' +
        'Follow-up: How does Ingress Replication handle cross-site BUM traffic without letting `BGW-01` and `BGW-02` loop frames back into `DC-ALPHA`?\n' +
        'Challenging Objection: Why does `L3VNI` (`50001`) have to match (or be cleanly translated) across sites if each site already has its own local `VRF-CORP`?',
      answer:
        'Concise Answer: `ALPHA LEAF-01` routes to `L3VNI 50001` (`ALPHA-BGW VIP` + BGW `RMAC`), `ALPHA-BGW` decapsulates and re-encapsulates with outer src=`10.250.252.101`, dst=`10.250.252.102`, `L3VNI 50001`, and `BETA-BGW` RMAC, and `BETA-BGW` re-encapsulates to `BETA LEAF-05`. L3-only failure with working L2 usually points to missing `L3VNI 50001` `associate-vrf` on `nve1` or stale/mismatched `Router-MAC`.\n' +
        'B1–B2 Simple English: For cross-site Layer-3 traffic, the packet travels in three VXLAN hops: local leaf to local BGW, local BGW across the ISN to remote BGW, and remote BGW to remote leaf. At each hop, the switch rewrites the outer VTEP IPs and the inner Router-MAC using the shared `L3VNI`. If `L3VNI` or `Router-MAC` is wrong on a BGW, Layer-3 packets drop even though Layer-2 traffic works.\n' +
        'Senior Detail: Step-by-step: (1) `LEAF-01` routes `10.10.10.11` → `10.20.20.22`, sets inner SMAC=`LEAF-01 Anycast-GW MAC`, inner DMAC=`ALPHA-BGW RMAC`, outer SIP=`LEAF-01 Lo1`, outer DIP=`ALPHA Lo100` VIP (`VNI 50001`). (2) `ALPHA-BGW` decapsulates, preserves `VNI 50001`, rewrites inner DMAC=`BETA-BGW RMAC`, outer SIP=`ALPHA Lo100`, outer DIP=`BETA Lo100`. (3) `BETA-BGW` re-encapsulates toward `LEAF-05 Lo1` with `LEAF-05 RMAC`. Missing `member vni 50001 associate-vrf` on `BETA-BGW nve1` or `vlan 3901` (`vn-segment 50001`) dropped silently kills L3 while leaving L2VNIs intact. Split-horizon on BGW prevents frames received from DCI/ISN from looping back to ISN, and `Type-4` DF rules block duplicate BUM injection.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show nve vni 50001` (`State: Up`, `Mode: CP`, `L3VNI`), `show interface nve1 detail` RMAC, `show ip route vrf VRF-CORP 10.20.20.22` (checks RMAC & next-hop), and `show forwarding distribution l2vpn` / ASIC drops.\n' +
        'Common Mistakes: Creating `VRF-CORP` on BGW without configuring `vlan <transit> vn-segment 50001` and `member vni 50001 associate-vrf` on `nve1`; forgetting `multisite` requires consistent L3VNI (or explicit NDFC MSD VNI alignment); overlooking `Router-MAC` mismatches on vPC/BGW.\n' +
        'Evaluation Criteria: 1 pt for exact 3-hop encap/decap/RMAC walk, 1 pt for `L3VNI`/`associate-vrf`/`RMAC` L3-only failure diagnosis, 1 pt for BGW split-horizon/DF BUM loop prevention, 1 pt for CLI verification commands.'
    },
    {
      title: 'Співбесіда 116 · Міжсайтове просування пакетів: Decap/Re-Encap, RMAC і L3VNI',
      roleTarget: 'Старший спеціаліст із Data Plane ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-rt-rmac-encap-communities',
        'evpn5d2b-dp-external-unknown-flows',
        'evpn5d2b-bl-default-route-type5'
      ],
      brief:
        'Вступне питання: Пройдіть побайтово шлях пакета від `Host-A` (`DC-ALPHA LEAF-01`) до `Host-B` у іншій підмережі (`DC-BETA LEAF-05`) через EVPN Multi-Site Symmetric IRB із усіма змінами зовнішніх IP, VNI та RMAC.\n' +
        'Практичний сценарій: BGP EVPN таблиці збіглися, L2-пінг у розтягнутому VLAN працює, але L3-пакети в `VRF-CORP` тихо гинуть на `BETA-BGW-01`! Що зламано в площині даних?\n' +
        'Уточнення: Як Ingress Replication передає міжсайтовий BUM без зациклення між `BGW-01` і `BGW-02`?\n' +
        'Гостре заперечення: Навіщо узгоджувати `L3VNI` (`50001`) між сайтами, якщо кожен ЦОД має свій локальний `VRF-CORP`?',
      answer:
        'Стисла відповідь: Пакет іде трьома хопами VXLAN (`LEAF-01` → `ALPHA-BGW` → `BETA-BGW` → `LEAF-05`) через `L3VNI 50001` із заміною `Router-MAC` на кожному етапі. Падіння лише L3 при робочому L2 майже завжди означає відсутній `member vni 50001 associate-vrf` (або транзитний VLAN) чи збій `RMAC`.\n' +
        'Проста англійська (B1–B2): For cross-site Layer-3 traffic, the packet travels in three VXLAN hops: local leaf to local BGW, local BGW across the ISN to remote BGW, and remote BGW to remote leaf. At each hop, the switch rewrites the outer VTEP IPs and the inner Router-MAC using the shared `L3VNI`.\n' +
        'Старший рівень: BGW розпаковує заголовок VXLAN, зберігає `L3VNI 50001`, замінює внутрішній DMAC на `RMAC` наступного хопу (`BETA-BGW`, потім `LEAF-05`) та зовнішні SIP/DIP (`Lo1` → `Lo100` → `Lo100` → `Lo1`). Split-horizon на BGW і вибір `Type-4` DF блокують повернення BUM назад у ISN.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show nve vni 50001` (`L3VNI`, `Up`), `show ip route vrf VRF-CORP` (перевірка `RMAC` і `L3VNI`), `show interface nve1 detail`.\n' +
        'Типові помилки: Створення VRF на BGW без `vn-segment 50001` і `associate-vrf`; неузгоджений `L3VNI` між сайтами; пропуск `RMAC` у діагностиці.\n' +
        'Критерії оцінювання: 1 бал за 3-хоповий розбір пакетів, 1 бал за діагностику `L3VNI`/`RMAC`, 1 бал за split-horizon/DF BUM, 1 бал за точні команди перевірки.'
    },
    {
      title: 'Panel 116 · Przekazywanie pakietów między ośrodkami: Decap/Re-Encap, RMAC i L3VNI',
      roleTarget: 'Starszy Specjalista Data-Plane DC',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-rt-rmac-encap-communities',
        'evpn5d2b-dp-external-unknown-flows',
        'evpn5d2b-bl-default-route-type5'
      ],
      brief:
        'Pytanie otwierające: Prześledź pakiet po pakiecie drogę z `Host-A` (`DC-ALPHA LEAF-01`) do `Host-B` w innej podsieci (`DC-BETA LEAF-05`) przez EVPN Multi-Site Symmetric IRB, podając zewnętrzne IP, VNI oraz przepisania RMAC.\n' +
        'Scenariusz praktyczny: Tablice BGP EVPN są zbieżne, ping L2 w rozciągniętym VLAN-ie działa, ale ruch L3 w `VRF-CORP` cicho ginie na `BETA-BGW-01`! Co jest zepsute w Data-Plane?\n' +
        'Pytanie uzupełniające: Jak Ingress Replication obsługuje międzyośrodkowy BUM bez pętli między `BGW-01` a `BGW-02`?\n' +
        'Trudna obiekcja: Czemu `L3VNI` (`50001`) musi być spójny między ośrodkami, skoro każdy ośrodek ma własny lokalny `VRF-CORP`?',
      answer:
        'Zwięzła odpowiedź: Pakiet przechodzi trzy skoki VXLAN (`LEAF-01` → `ALPHA-BGW` → `BETA-BGW` → `LEAF-05`) w `L3VNI 50001` z przepisaniem `Router-MAC` na każdym etapie. Awaria samego L3 przy działającym L2 wskazuje na brak `member vni 50001 associate-vrf` (lub tranzytowego VLAN-u) albo błędny `RMAC`.\n' +
        'Prosty angielski (B1–B2): For cross-site Layer-3 traffic, the packet travels in three VXLAN hops: local leaf to local BGW, local BGW across the ISN to remote BGW, and remote BGW to remote leaf. At each hop, the switch rewrites the outer VTEP IPs and the inner Router-MAC using the shared `L3VNI`.\n' +
        'Szczegóły Senior: BGW dekapsuluje VXLAN, zachowuje `L3VNI 50001`, nadpisuje wewnętrzny DMAC na `RMAC` kolejnego skoku (`BETA-BGW`, potem `LEAF-05`) oraz zewnętrzne SIP/DIP (`Lo1` → `Lo100` → `Lo100` → `Lo1`). Split-horizon na BGW i elekcja `Type-4` DF blokują powrót BUM do ISN.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show nve vni 50001` (`L3VNI`, `Up`), `show ip route vrf VRF-CORP` (weryfikacja `RMAC`), `show interface nve1 detail`.\n' +
        'Typowe błędy: Konfiguracja VRF na BGW bez `vn-segment 50001` i `associate-vrf`; niespójny `L3VNI` między DC; pomijanie `RMAC` w diagnostyce.\n' +
        'Kryteria oceny: 1 pkt za ścieżkę 3 skoków, 1 pkt za diagnozę `L3VNI`/`RMAC`, 1 pkt za split-horizon/DF BUM, 1 pkt za polecenia CLI.'
    }
  );

  // #117: Failure Domains
  regPanel(
    {
      id: 'ms-panel-117',
      title: 'Panel 117 · Multi-Site Failure Domains: DCI Cut, Spine Loss, Split-Brain & Witness Quorum',
      roleTarget: 'Principal Resilience Architect',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'evpn5d2b-arch-failure-domains',
        'evpn5d2b-ul-bfd-convergence',
        'evpn5d2b-cp-convergence-session-triage'
      ],
      brief:
        'Opening Question: Map the exact blast radius and automated recovery path for four distinct Multi-Site failures: (1) single Spine loss inside `DC-ALPHA`, (2) total `ALPHA-BGW-01` failure, (3) total `ISN-CORE` DCI cut between `DC-ALPHA` and `DC-BETA`, and (4) single `ISN` router loss.\n' +
        'Practical Scenario: During a full DCI fiber cut (`DC-ALPHA` ↔ `DC-BETA`), both data centers remain healthy internally—but an Active/Active database cluster running across a stretched `L2VNI` keeps writing on BOTH sides and corrupts data! How should the network + witness architecture prevent this?\n' +
        'Follow-up: Why can a partial `fabric-tracking` failure on a BGW be worse than a full BGW power loss if not configured properly?\n' +
        'Challenging Objection: Management asks: "If we have EVPN Multi-Site with dual BGWs and dual ISNs, why do we still need a 3rd-site Witness?"',
      answer:
        'Concise Answer: EVPN Multi-Site contains Spine, single-BGW, and single-ISN failures inside their respective tiers (`<1s` BFD/ECMP). However, a full DCI cut creates two healthy, disconnected islands; only an independent 3rd-site Witness over separate WAN paths gives an Active/Active cluster deterministic 2-of-3 quorum to avoid dual-write split-brain.\n' +
        'B1–B2 Simple English: Dual BGWs and dual ISN links protect against single hardware or link failures. If all DCI links between two data centers are cut at once, both sites stay alive locally—so an Active/Active application cannot tell whether the other site died or only the cable broke. A 3rd-site Witness on a separate WAN path breaks the tie safely.\n' +
        'Senior Detail: Failure matrix: (1) **Spine loss**: Leaf ECMP shifts across remaining Spines via BFD (`<200ms`), zero DCI impact. (2) **Single BGW loss**: `Type-4` DF re-elects partner BGW, `Loopback100` VIP traffic converges onto surviving BGW (`<1s`). (3) **Single ISN loss**: `N-1` carrier/ISN retains 50% DCI bandwidth with zero VIP withdrawal (`dci-tracking` triggers only when ALL DCI uplinks on a BGW drop). (4) **Full DCI cut**: `dci-tracking` isolates `Loopback100` on ALL BGWs in both sites so neither site blackholes local traffic, while intra-site fabrics continue uninterrupted—but Active/Active apps require an out-of-band `SITE-WITNESS` (`SRLG`-disjoint from DCI) so one side holds `2/3` quorum and the isolated side fences writes. Note: partial `fabric-tracking` loss where a BGW loses spine connectivity but keeps ISN links up would pull remote DCI traffic into a blackhole unless `fabric-tracking` withdraws `Loopback100` from the ISN.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show bfd neighbors`, and `traceroute` from `SITE-WITNESS` to confirm zero transit across DCI.\n' +
        'Common Mistakes: Assuming dual ISNs eliminate the need for application/cluster witness quorum; routing the 3rd-site Witness across the DCI itself; omitting `fabric-tracking` while only configuring `dci-tracking`.\n' +
        'Evaluation Criteria: 1 pt for accurate 4-failure blast-radius breakdown, 1 pt for DCI-cut split-brain + 3rd-site Witness SRLG independence, 1 pt for `fabric-tracking` partial-isolation insight, 1 pt for executive explanation of network vs application quorum.'
    },
    {
      title: 'Співбесіда 117 · Домени відмов Multi-Site: обрив DCI, втрата Spine, split-brain і кворум свідка',
      roleTarget: 'Головний архітектор відмовостійкості',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'evpn5d2b-arch-failure-domains',
        'evpn5d2b-ul-bfd-convergence',
        'evpn5d2b-cp-convergence-session-triage'
      ],
      brief:
        'Вступне питання: Окресліть радіус відмови та відновлення для 4 збоїв Multi-Site: (1) втрата Spine у `DC-ALPHA`, (2) падіння `ALPHA-BGW-01`, (3) повний обрив `ISN-CORE` DCI і (4) втрата одного маршрутизатора `ISN`.\n' +
        'Практичний сценарій: При повному обриві DCI обидва ЦОД живі всередині, але Active/Active кластер БД на розтягнутому `L2VNI` пише в обох сайтах і псує дані! Як мережа й свідок мають це блокувати?\n' +
        'Уточнення: Чому часткова втрата звʼязку BGW зі Spine небезпечніша за повне знеструмлення BGW без `fabric-tracking`?\n' +
        'Гостре заперечення: «Навіщо нам 3-й сайт-свідок, якщо в нас уже подвійні BGW і подвійні ISN?»',
      answer:
        'Стисла відповідь: Подвійні BGW і ISN утримують поодинокі відмови (`<1с` BFD/ECMP). Але повний обрив DCI створює два живі ізольовані острови — лише незалежний 3-й свідок на окремому WAN дає кластеру кворум `2-з-3` проти split-brain.\n' +
        'Проста англійська (B1–B2): Dual BGWs and dual ISN links protect against single hardware or link failures. If all DCI links are cut at once, both sites stay alive locally, so an Active/Active app needs a 3rd-site Witness on a separate WAN path to break the tie safely.\n' +
        'Старший рівень: При повному обриві DCI `dci-tracking` ізолює `Loopback100` на всіх BGW, але локальні фабрики працюють далі. Без `SITE-WITNESS` (на окремому SRLG WAN) обидві половини кластера вважають себе головними. Якщо BGW втратив усі лінки до Spine без `fabric-tracking`, він продовжить приймати трафік із ISN і кидати його в чорну діру.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show bfd neighbors` і `traceroute` від свідка.\n' +
        'Типові помилки: Віра, що подвійний ISN замінює кворум свідка; маршрут свідка через той самий DCI; ігнорування `fabric-tracking`.\n' +
        'Критерії оцінювання: 1 бал за 4 сценарії відмов, 1 бал за SRLG-незалежного свідка, 1 бал за `fabric-tracking`, 1 бал за межу між мережею та кворумом БД.'
    },
    {
      title: 'Panel 117 · Domeny awarii Multi-Site: cięcie DCI, utrata Spine, split-brain i kworum świadka',
      roleTarget: 'Główny Architekt Odporności',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-redundancy-failure-domains',
        'evpn5d2b-arch-failure-domains',
        'evpn5d2b-ul-bfd-convergence',
        'evpn5d2b-cp-convergence-session-triage'
      ],
      brief:
        'Pytanie otwierające: Określ promień awarii i ścieżkę powrotu dla 4 zdarzeń Multi-Site: (1) utrata Spine w `DC-ALPHA`, (2) awaria `ALPHA-BGW-01`, (3) pełne cięcie DCI `ISN-CORE` oraz (4) utrata jednego routera `ISN`.\n' +
        'Scenariusz praktyczny: Przy pełnym cięciu DCI oba DC żyją lokalnie, ale klaster DB Active/Active na rozciągniętym `L2VNI` zapisuje po obu stronach i niszczy dane! Jak sieć i świadek muszą temu zapobiec?\n' +
        'Pytanie uzupełniające: Dlaczego częściowa utrata połączeń BGW ze Spine bez `fabric-tracking` jest groźniejsza niż pełny zanik zasilania BGW?\n' +
        'Trudna obiekcja: Zarząd pyta: „Po co nam 3. ośrodek-świadek, skoro mamy podwójne BGW i podwójne ISN?”',
      answer:
        'Zwięzła odpowiedź: Podwójne BGW i ISN absorbują pojedyncze awarie (`<1s` BFD/ECMP). Pełne przecięcie DCI tworzy jednak dwie żywe, odcięte wyspy — dopiero niezależny 3. świadek na osobnym WAN daje klastrowi kworum `2-z-3` przeciw split-brain.\n' +
        'Prosty angielski (B1–B2): Dual BGWs and dual ISN links protect against single hardware or link failures. If all DCI links are cut at once, both sites stay alive locally, so an Active/Active app needs a 3rd-site Witness on a separate WAN path to break the tie safely.\n' +
        'Szczegóły Senior: Przy pełnym cięciu DCI `dci-tracking` wycofuje `Loopback100`, chroniąc ruch lokalny, ale obie połówki bazy potrzebują `SITE-WITNESS` (rozłącznego SRLG z DCI), aby jedna utrzymała kworum `2/3`, a druga wstrzymała zapis. Gdy BGW straci uplinki do Spine bez `fabric-tracking`, nadal przyciąga ruch z ISN w czarną dziurę.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show evpn multisite dci-links`, `show evpn multisite fabric-links`, `show bfd neighbors` oraz `traceroute` ze świadka.\n' +
        'Typowe błędy: Przekonanie, że podwójny ISN zastępuje kworum świadka; kierowanie świadka przez DCI; pomijanie `fabric-tracking`.\n' +
        'Kryteria oceny: 1 pkt za 4 scenariusze awarii, 1 pkt za świadka niezależnego SRLG, 1 pkt za `fabric-tracking`, 1 pkt za rozgraniczenie sieci i kworum aplikacji.'
    }
  );

  // #118: Nexus Dashboard & NDFC
  regPanel(
    {
      id: 'ms-panel-118',
      title: 'Panel 118 · Nexus Dashboard (ND) & NDFC Multi-Site Domain (MSD) Governance',
      roleTarget: 'Fabric Automation & NDFC Architect',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-nxos-nxapi-structured',
        'nx5d2a-arch-enterprise-sizing',
        'evpn5d2b-irb-tenant-vrf-architecture',
        'evpn5d2b-ts-ops-baselines-prepost'
      ],
      brief:
        'Opening Question: How does a 3-node Nexus Dashboard (`ND 4.1+`) + `NDFC 12.x` cluster manage an EVPN Multi-Site environment (`Easy_Fabric` + `External_Fabric` + `Easy_Fabric_MSD`), and what happens to switch traffic if all 3 ND nodes reboot simultaneously?\n' +
        'Practical Scenario: An engineer wants to deploy a 1-node Nexus Dashboard VM to save compute, put both `ND-Mgmt` and `ND-Data` on the same subnet, and configure NDFC to automatically push `Deploy` whenever drift is detected at 2 AM. What three serious architectural risks did they just introduce?\n' +
        'Follow-up: Which settings belong to the parent `Easy_Fabric_MSD` versus the child `Easy_Fabric` objects?\n' +
        'Challenging Objection: "If NDFC is down, we can\'t SSH into switches and change configs anyway—so isn\'t NDFC a single point of failure for network uptime?"',
      answer:
        'Concise Answer: NDFC is strictly a management/orchestration plane—if all 3 ND nodes fail, EVPN data and BGP control planes keep forwarding uninterrupted (`0` packet loss). A 3-node ND cluster (`2-of-3` quorum) separates `ND-Mgmt` (OOB) from `ND-Data`, governs global VNI/VRF/BGW intent in `Easy_Fabric_MSD`, and requires `Preview Config` before any `Deploy`.\n' +
        'B1–B2 Simple English: Nexus Dashboard and NDFC manage configuration and monitoring, not live packet forwarding. If NDFC goes offline, switches keep routing and forwarding normally, and engineers still have OOB SSH access for emergencies. In production we need 3 ND nodes for cluster quorum, separate management and data networks, and human review of `Preview Config` before deploying changes.\n' +
        'Senior Detail: Three risks in the scenario: (1) 1-node ND has zero HA/quorum—any host reboot kills automation and telemetry; (2) collapsing `ND-Mgmt` and `ND-Data` mixes OOB control with in-band fabric telemetry/APIs; (3) blind 2 AM auto-remediation can overwrite emergency CLI fixes or push unintended template diffs across 64 switches. Inside NDFC `MSD`, the **parent `Easy_Fabric_MSD`** owns global `L2VNI`/`L3VNI` pools, stretched VRF/Network attachments, `anycast-gateway-mac`, and BGW–`External_Fabric` (`ISN`) Multi-Site peering, whereas **child `Easy_Fabric`** objects own site-local ASNs, `/31` underlay IGP/BGP, `Loopback` pools, and local leaf port profiles.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify 3/3 ND nodes `Healthy`, `ND-Mgmt` vs `ND-Data` routing isolation, NDFC `Config Compliance` `In-Sync`, and off-box SFTP backup status.\n' +
        'Common Mistakes: Confusing controller downtime with data-plane outage; running 1-node ND in production; skipping `Preview Config` inspection during brownfield or MSD deployments.\n' +
        'Evaluation Criteria: 1 pt for control/data plane survival during ND outage, 1 pt for critiquing 1-node / flat network / blind auto-deploy, 1 pt for exact `MSD` parent vs child ownership, 1 pt for OOB emergency governance.'
    },
    {
      title: 'Співбесіда 118 · Керування Nexus Dashboard (ND) і NDFC Multi-Site Domain (MSD)',
      roleTarget: 'Архітектор автоматизації та NDFC',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-nxos-nxapi-structured',
        'nx5d2a-arch-enterprise-sizing',
        'evpn5d2b-irb-tenant-vrf-architecture',
        'evpn5d2b-ts-ops-baselines-prepost'
      ],
      brief:
        'Вступне питання: Як 3-вузловий кластер `ND 4.1+` + `NDFC 12.x` керує доменом EVPN Multi-Site (`Easy_Fabric` + `External_Fabric` + `Easy_Fabric_MSD`) і що станеться з трафіком при одночасному перезавантаженні всіх 3 вузлів ND?\n' +
        'Практичний сценарій: Інженер пропонує 1-вузловий ND в одній підмережі для `ND-Mgmt`/`ND-Data` та сліпий авто-`Deploy` при виявленні дрейфу о 2-й ночі. Назвіть три серйозні архітектурні ризики.\n' +
        'Уточнення: Якими параметрами керує батьківський `Easy_Fabric_MSD`, а якими — дочірні `Easy_Fabric`?\n' +
        'Гостре заперечення: «Якщо NDFC впаде, ми не зможемо змінювати мережу — тож чи не є NDFC єдиною точкою відмови?»',
      answer:
        'Стисла відповідь: NDFC — це площина керування: при падінні всіх 3 вузлів ND трафік і BGP EVPN працюють без жодної втрати пакетів. Продуктивний ND потребує 3 вузлів (кворум `2-з-3`), поділу `ND-Mgmt` / `ND-Data` і ручної перевірки `Preview Config` перед `Deploy`.\n' +
        'Проста англійська (B1–B2): Nexus Dashboard and NDFC manage configuration and monitoring, not live packet forwarding. If NDFC goes offline, switches keep routing and forwarding normally, and engineers still have OOB SSH access for emergencies.\n' +
        'Старший рівень: Три ризики: (1) 1-вузловий ND не має HA; (2) злиття `ND-Mgmt`/`ND-Data` змішує OOB і fabric-дані; (3) нічний авто-`Deploy` може знести аварійний CLI-фікс. У `MSD` батько керує глобальними пулами VNI/VRF, `anycast-gateway-mac` і BGW–ISN пірингом, а діти — локальним underlay `/31` і портами.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Статус 3/3 вузлів ND `Healthy`, `Config Compliance` `In-Sync` і резервні копії SFTP.\n' +
        'Типові помилки: Плутати відмову контролера з падінням трафіку; 1-вузловий ND у проді; пропуск `Preview Config`.\n' +
        'Критерії оцінювання: 1 бал за виживання трафіку без ND, 1 бал за критику 3 помилок дизайну, 1 бал за поділ `MSD` parent/child, 1 бал за OOB аварійний доступ.'
    },
    {
      title: 'Panel 118 · Zarządzanie Nexus Dashboard (ND) i NDFC Multi-Site Domain (MSD)',
      roleTarget: 'Architekt Automatyzacji i NDFC',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-nxos-nxapi-structured',
        'nx5d2a-arch-enterprise-sizing',
        'evpn5d2b-irb-tenant-vrf-architecture',
        'evpn5d2b-ts-ops-baselines-prepost'
      ],
      brief:
        'Pytanie otwierające: Jak 3-węzłowy klaster `ND 4.1+` + `NDFC 12.x` zarządza środowiskiem EVPN Multi-Site (`Easy_Fabric` + `External_Fabric` + `Easy_Fabric_MSD`) i co dzieje się z ruchem przy jednoczesnym restarcie wszystkich 3 węzłów ND?\n' +
        'Scenariusz praktyczny: Inżynier chce wdrożyć 1-węzłowy ND, połączyć `ND-Mgmt` i `ND-Data` w jednej podsieci oraz włączyć automatyczny `Deploy` przy każdym wykryciu dryfu o 2:00 w nocy. Jakie trzy poważne ryzyka wprowadza?\n' +
        'Pytanie uzupełniające: Które parametry należą do nadrzędnego `Easy_Fabric_MSD`, a które do podrzędnych `Easy_Fabric`?\n' +
        'Trudna obiekcja: „Gdy NDFC padnie, nie wypchniemy zmian — czy więc NDFC nie jest pojedynczym punktem awarii dla ciągłości sieci?”',
      answer:
        'Zwięzła odpowiedź: NDFC to wyłącznie warstwa zarządzania — przy awarii wszystkich 3 węzłów ND ruch Data-Plane i BGP EVPN działają bez przerw (`0` strat). Klaster produkcyjny wymaga 3 węzłów (kworum `2-z-3`), rozdziału `ND-Mgmt` / `ND-Data` oraz akceptacji `Preview Config` przed `Deploy`.\n' +
        'Prosty angielski (B1–B2): Nexus Dashboard and NDFC manage configuration and monitoring, not live packet forwarding. If NDFC goes offline, switches keep routing and forwarding normally, and engineers still have OOB SSH access for emergencies.\n' +
        'Szczegóły Senior: Trzy ryzyka: (1) 1-węzłowy ND to SPOF; (2) połączenie `ND-Mgmt`/`ND-Data` miesza OOB z ruchem fabryki; (3) ślepy nocny auto-`Deploy` może nadpisać pilny fix CLI. W `MSD` rodzic zarządza pulami VNI/VRF, `anycast-gateway-mac` i BGW–ISN, a fabryki podrzędne lokalnym underlayem `/31` i portami.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Status 3/3 węzłów ND `Healthy`, `Config Compliance` `In-Sync` i kopie SFTP.\n' +
        'Typowe błędy: Mylenie awarii kontrolera z przerwą w transmisji; 1-węzłowy ND na produkcji; pomijanie `Preview Config`.\n' +
        'Kryteria oceny: 1 pkt za przetrwanie ruchu bez ND, 1 pkt za wskazanie 3 błędów projektu, 1 pkt za podział `MSD` parent/child, 1 pkt za awaryjny dostęp OOB.'
    }
  );

  // #119: Configuration Drift & Automation
  regPanel(
    {
      id: 'ms-panel-119',
      title: 'Panel 119 · Configuration Drift, Brownfield Onboarding & Safe Automation Gates',
      roleTarget: 'Network Automation & Platform Engineer',
      totalDurationMin: 12,
      topics: [
        'cli-parser-drift',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery',
        'nx5d2a-ops-backup-downgrade-diff'
      ],
      brief:
        'Opening Question: Why is silent configuration drift across a 64-switch Multi-Site fabric so dangerous—and why is "blindly running NDFC `Recalculate & Deploy` or Ansible `--apply`" equally dangerous during brownfield onboarding?\n' +
        'Practical Scenario: You discover via `Config Compliance` that 6 leaves in `DC-BETA` have manual CLI `route-map` edits applied during a P1 incident three months ago, plus `LEAF-09` has a slightly different `delay-restore` timer. Walk through your exact remediation workflow without causing a second outage.\n' +
        'Follow-up: How do NX-OS `checkpoint` / `rollback running-config checkpoint` and `show diff rollback-patch` protect an automation pipeline?\n' +
        'Challenging Objection: "If we enforce GitOps + NDFC, shouldn\'t we lock out all switch CLI write access completely, even during a P1 emergency?"',
      answer:
        'Concise Answer: Silent drift causes unpredictable failover behavior (like mismatched `delay-restore` or `anycast-gateway-mac`), while blind overwrite strips undocumented P1 fixes. Always run read-only `Monitor/Compliance` first, inspect `Preview Config` / `show diff rollback-patch`, capture `checkpoint`, classify whether the CLI fix should be promoted into golden intent or safely removed, and deploy in batches.\n' +
        'B1–B2 Simple English: Configuration drift means the live switches no longer match our design templates. Before fixing drift automatically, we must check what changed and why—because an emergency CLI fix might still be protecting production traffic. We take a switch checkpoint, review the exact diff in `Preview Config`, update our templates if the fix is valid, and then deploy safely.\n' +
        'Senior Detail: Never treat all drift as "bad code to erase." Classify drift into: (1) **Dangerous divergence** (mismatched `anycast-gateway-mac`, `delay-restore`, `mtu 9216`, missing `dci-tracking`) → fix deliberately in a change window; (2) **Valid undocumented P1 workaround** (e.g., emergency `route-map` prefix filter or `storm-control` adjustment) → promote into NDFC `switch_freeform` / GitOps intent BEFORE running `Deploy`, or you will re-trigger the P1 outage! Use `checkpoint pre-change` + `show diff rollback-patch checkpoint pre-change` on NX-OS to verify exact rollback deltas. Keep break-glass OOB CLI access audited via TACACS+ rather than locking engineers out during a controller/network split.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Capture `checkpoint pre-remediate`, inspect `NDFC Preview Config` / `show diff rollback-patch`, verify `Out-of-Sync` clears to `In-Sync` cleanly, and confirm `TACACS+` accounting logs break-glass commands.\n' +
        'Common Mistakes: Pushing `Recalculate & Deploy` on brownfield switches without reading diffs; deleting emergency CLI `route-map`s without checking why they existed; removing break-glass OOB CLI access during P1s.\n' +
        'Evaluation Criteria: 1 pt for drift classification (harmful vs valid P1 fix), 1 pt for `Monitor` + `Preview Config` + `checkpoint` workflow, 1 pt for promoting valid workarounds into intent/freeform, 1 pt for audited break-glass OOB policy.'
    },
    {
      title: 'Співбесіда 119 · Дрейф конфігурації, brownfield-імпорт і безпечні ворота автоматизації',
      roleTarget: 'Інженер мережевої автоматизації',
      totalDurationMin: 12,
      topics: [
        'cli-parser-drift',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery',
        'nx5d2a-ops-backup-downgrade-diff'
      ],
      brief:
        'Вступне питання: Чому тихий дрейф конфігурації на 64 комутаторах Multi-Site небезпечний — і чому сліпий запуск `Recalculate & Deploy` у brownfield так само небезпечний?\n' +
        'Практичний сценарій: `Config Compliance` показує, що 6 листів у `DC-BETA` мають ручні правки `route-map` із P1-інциденту 3 місяці тому, а `LEAF-09` має інший `delay-restore`. Який ваш точний порядок вирівнювання?\n' +
        'Уточнення: Як `checkpoint` і `show diff rollback-patch` у NX-OS страхують пайплайн автоматизації?\n' +
        'Гостре заперечення: «Якщо ми впроваджуємо GitOps + NDFC, чи не варто взагалі заблокувати запис через CLI навіть під час P1?»',
      answer:
        'Стисла відповідь: Тихий дрейф ламає детермінізм відмов, а сліпе перезаписування може стерти живий аварійний фікс. Спочатку перегляньте `Preview Config` / `show diff`, зніміть `checkpoint`, класифікуйте кожну розбіжність (перенести валідний фікс у шаблон або виправити помилку) і розкочуйте хвилями.\n' +
        'Проста англійська (B1–B2): Configuration drift means the live switches no longer match our design templates. Before fixing drift automatically, we must check what changed and why—because an emergency CLI fix might still be protecting production traffic.\n' +
        'Старший рівень: Діліть дрейф на небезпечний розсинхрон (`anycast-gateway-mac`, `delay-restore`, `mtu 9216`) і валідний P1-воркераунд (`route-map`, `storm-control`), який треба спершу зафіксувати у `switch_freeform` / GitOps до `Deploy`. Для аварій залишайте break-glass OOB CLI з аудитом у TACACS+.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `checkpoint pre-remediate`, `NDFC Preview Config`, `show diff rollback-patch` та логи TACACS+.\n' +
        'Типові помилки: Сліпий `Deploy` на brownfield; стирання P1 `route-map` без зʼясування причини; повна заборона break-glass CLI.\n' +
        'Критерії оцінювання: 1 бал за класифікацію дрейфу, 1 бал за `Preview` + `checkpoint` процес, 1 бал за перенесення валідних фіксів у інтент, 1 бал за політику break-glass OOB.'
    },
    {
      title: 'Panel 119 · Dryf konfiguracji, onboarding brownfield i bezpieczne bramki automatyzacji',
      roleTarget: 'Inżynier Automatyzacji Sieciowej',
      totalDurationMin: 12,
      topics: [
        'cli-parser-drift',
        'nx5d2a-nxos-config-checkpoints',
        'nx5d2a-nxos-rollback-recovery',
        'nx5d2a-ops-backup-downgrade-diff'
      ],
      brief:
        'Pytanie otwierające: Dlaczego cichy dryf konfiguracji w 64-przełącznikowej fabryce Multi-Site jest groźny — i czemu ślepy `Recalculate & Deploy` w brownfieldzie jest równie niebezpieczny?\n' +
        'Scenariusz praktyczny: `Config Compliance` wykrywa na 6 leafach w `DC-BETA` ręczne poprawki `route-map` po incydencie P1 sprzed 3 miesięcy oraz inny `delay-restore` na `LEAF-09`. Jaki jest Twój dokładny plan naprawy?\n' +
        'Pytanie uzupełniające: Jak `checkpoint` i `show diff rollback-patch` w NX-OS zabezpieczają pipeline automatyzacji?\n' +
        'Trudna obiekcja: „Skoro mamy GitOps + NDFC, czy nie powinniśmy całkowicie zablokować zapisu z CLI nawet podczas awarii P1?”',
      answer:
        'Zwięzła odpowiedź: Cichy dryf niszczy przewidywalność awarii, a ślepe nadpisanie potrafi skasować działający fix z P1. Najpierw przejrzyj `Preview Config` / `show diff`, zapisz `checkpoint`, sklasyfikuj każdą różnicę (przenieś słuszny fix do szablonu lub popraw błąd) i wdrażaj partiami.\n' +
        'Prosty angielski (B1–B2): Configuration drift means the live switches no longer match our design templates. Before fixing drift automatically, we must check what changed and why—because an emergency CLI fix might still be protecting production traffic.\n' +
        'Szczegóły Senior: Podziel dryf na groźne rozbieżności (`anycast-gateway-mac`, `delay-restore`, `mtu 9216`) oraz potrzebne obejścia z P1 (`route-map`), które należy najpierw przenieść do `switch_freeform` / GitOps przed `Deploy`. Zostaw audytowany przez TACACS+ dostęp awaryjny break-glass OOB CLI.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `checkpoint pre-remediate`, `NDFC Preview Config`, `show diff rollback-patch` i logi TACACS+.\n' +
        'Typowe błędy: Ślepy `Deploy` w brownfieldzie; usunięcie `route-map` z P1 bez analizy; odebranie dostępu break-glass OOB CLI.\n' +
        'Kryteria oceny: 1 pkt za klasyfikację dryfu, 1 pkt za proces `Preview` + `checkpoint`, 1 pkt za przenoszenie słusznych fixów do intencji, 1 pkt za politykę break-glass OOB.'
    }
  );

  // #120: GIR & Lifecycle Maintenance
  regPanel(
    {
      id: 'ms-panel-120',
      title: 'Panel 120 · Graceful Insertion & Removal (GIR) & Multi-Site Lifecycle Upgrades',
      roleTarget: 'Principal Data Center Operations Engineer',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-ops-vpc-maint-gir',
        'evpn5d2b-ul-convergence-drain',
        'nx5d2a-ops-upgrade-planning',
        'nx5d2a-ops-issu-eligibility'
      ],
      brief:
        'Opening Question: Explain how NX-OS Graceful Insertion and Removal (`GIR`, `system mode maintenance`) drains a Border Gateway or Spine cleanly before maintenance, and why upgrade sequence order (`ISN` → `Spines` → `BGWs` → `Leaves`) matters in Multi-Site.\n' +
        'Practical Scenario: An engineer reloads `ALPHA-BGW-01` directly via `reload` without GIR. Traffic drops for 15 seconds while ISN and spines wait for BFD/BGP timers, and when `BGW-01` boots back up, cross-site packets drop for another 40 seconds! Explain both outages.\n' +
        'Follow-up: Why should you never rely blindly on ISSU (`In-Service Software Upgrade`) across EVPN Multi-Site BGWs without verifying EPLD/feature eligibility and fallback windows?\n' +
        'Challenging Objection: "We have dual spines and dual BGWs—why bother with GIR maintenance mode when BFD is already at 150ms×3?"',
      answer:
        'Concise Answer: `GIR` proactively withdraws BGP/OSPF/NVE/vPC cleanly *before* links drop (sub-millisecond shift vs reactive timer expiration), while `delay-restore 300` prevents a rebooted BGW from attracting `Loopback100` traffic before its internal iBGP EVPN table converges. Always upgrade `ISN` → `Spines` → `BGWs` → `Leaves`, one redundancy half at a time.\n' +
        'B1–B2 Simple English: When you reboot a switch without GIR, neighbors only notice after packets start dropping and timers expire. GIR gracefully tells routing neighbors and vPC peers to move traffic away first, before we reboot or replace hardware. On a BGW, `delay-restore` also makes the switch wait until all EVPN routes are learned before it accepts cross-site traffic again.\n' +
        'Senior Detail: Without `GIR`, `reload` kills ASIC forwarding before BGP graceful-shutdown/OSPF max-metric drains traffic, causing reactive blackholing across active flows. On boot recovery, if `delay-restore` is missing or too short (`<180s`), `ALPHA-BGW-01` brings `Loopback100` up in OSPF/ISN before receiving all `DC-ALPHA` iBGP EVPN routes—attracting and dropping remote traffic for 40+ seconds. Staggered `ISN` → `Spines` → `BGWs` → `Leaves` keeps transit/core tiers stabilized before edge leaves, and `show install all impact` checks whether ISSU is truly supported or silently forces a disruptive reload (e.g., EPLD/kernel jumps).\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show system mode`, `show maintenance profile maintenance-mode`, `show install all impact nxos <img.bin>`, and `show nve interface nve 1 detail` (`delay-restore` countdown).\n' +
        'Common Mistakes: Rebooting BGWs/Spines without `GIR`; missing/low `delay-restore` on BGWs; upgrading both redundancy peers in one window; assuming `ISSU` is always hitless without running `show install all impact`.\n' +
        'Evaluation Criteria: 1 pt for proactive `GIR` vs reactive `BFD` distinction, 1 pt for explaining the post-boot `delay-restore` 40s blackhole, 1 pt for `ISN`→`Spine`→`BGW`→`Leaf` staggering, 1 pt for `show install all impact` / ISSU realism.'
    },
    {
      title: 'Співбесіда 120 · GIR і життєвий цикл оновлень у Multi-Site',
      roleTarget: 'Головний інженер експлуатації ЦОД',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-ops-vpc-maint-gir',
        'evpn5d2b-ul-convergence-drain',
        'nx5d2a-ops-upgrade-planning',
        'nx5d2a-ops-issu-eligibility'
      ],
      brief:
        'Вступне питання: Поясніть, як NX-OS `GIR` (`system mode maintenance`) плавно дренує Border Gateway або Spine перед роботами, і чому в Multi-Site критичний порядок `ISN` → `Spines` → `BGWs` → `Leaves`.\n' +
        'Практичний сценарій: Інженер дав `reload` на `ALPHA-BGW-01` без GIR: трафік зник на 15с, а після повернення BGW пропав ще на 40с! Поясніть обидва провали.\n' +
        'Уточнення: Чому не можна сліпо покладатися на ISSU на BGW без перевірки EPLD і `show install all impact`?\n' +
        'Гостре заперечення: «У нас подвійні Spine і BGW з BFD 150ms×3 — навіщо взагалі витрачати час на GIR?»',
      answer:
        'Стисла відповідь: `GIR` заздалегідь виводить BGP/OSPF/NVE/vPC ДО розриву лінків (проактивний дренаж замість реактивної втрати пакетів по BFD), а `delay-restore 300` не дає BGW приймати трафік на `Loopback100` до повної збіжності EVPN після старту.\n' +
        'Проста англійська (B1–B2): When you reboot a switch without GIR, neighbors only notice after packets start dropping and timers expire. GIR gracefully moves traffic away first, and `delay-restore` makes a rebooted BGW wait until all EVPN routes are learned before accepting traffic again.\n' +
        'Старший рівень: Прямий `reload` обриває форвардинг до зняття маршрутів; при старті без достатнього `delay-restore` BGW анонсує `Loopback100` до завантаження iBGP EVPN і створює 40-сек чорну діру. `show install all impact` виявляє, коли ISSU неможливий через EPLD/ядро.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show system mode`, `show install all impact nxos <img.bin>`, `show nve interface nve 1 detail`.\n' +
        'Типові помилки: Ребут без `GIR`; відсутній/короткий `delay-restore`; оновлення обох половин резерву разом; сліпа віра в ISSU.\n' +
        'Критерії оцінювання: 1 бал за `GIR` проти реактивного BFD, 1 бал за діагноз `delay-restore`, 1 бал за порядок хвиль, 1 бал за реалістичну перевірку ISSU.'
    },
    {
      title: 'Panel 120 · GIR i cykl życia aktualizacji w Multi-Site',
      roleTarget: 'Główny Inżynier Operacji Data Center',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-ops-vpc-maint-gir',
        'evpn5d2b-ul-convergence-drain',
        'nx5d2a-ops-upgrade-planning',
        'nx5d2a-ops-issu-eligibility'
      ],
      brief:
        'Pytanie otwierające: Wyjaśnij, jak NX-OS `GIR` (`system mode maintenance`) płynnie drenuje Border Gateway lub Spine przed pracami oraz dlaczego w Multi-Site obowiązuje kolejność `ISN` → `Spines` → `BGWs` → `Leaves`.\n' +
        'Scenariusz praktyczny: Inżynier wykonuje `reload` na `ALPHA-BGW-01` bez GIR: ruch ginie na 15s, a po restarcie BGW zanika na kolejne 40s! Wyjaśnij obie awarie.\n' +
        'Pytanie uzupełniające: Dlaczego nie można ślepo ufać ISSU na BGW bez sprawdzenia EPLD i `show install all impact`?\n' +
        'Trudna obiekcja: „Mamy podwójne Spine i BGW z BFD 150ms×3 — po co w ogóle tracić czas na tryb GIR?”',
      answer:
        'Zwięzła odpowiedź: `GIR` proaktywnie wycofuje BGP/OSPF/NVE/vPC PRZED rozłączeniem łączy (zamiast reaktywnej utraty pakietów po BFD), a `delay-restore 300` powstrzymuje zrestartowany BGW przed przyjęciem ruchu na `Loopback100` do czasu pełnej zbieżności EVPN.\n' +
        'Prosty angielski (B1–B2): When you reboot a switch without GIR, neighbors only notice after packets start dropping and timers expire. GIR gracefully moves traffic away first, and `delay-restore` makes a rebooted BGW wait until all EVPN routes are learned before accepting traffic again.\n' +
        'Szczegóły Senior: Zwykły `reload` przerywa przekazywanie przed wycofaniem tras; przy starcie bez wystarczającego `delay-restore` BGW ogłasza `Loopback100` przed zapełnieniem iBGP EVPN i tworzy 40s czarną dziurę. `show install all impact` ujawnia, kiedy ISSU wymusi restart przez EPLD.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show system mode`, `show install all impact nxos <img.bin>`, `show nve interface nve 1 detail`.\n' +
        'Typowe błędy: Restart bez `GIR`; brak lub za niski `delay-restore`; aktualizacja obu połówek redundancji naraz; ślepa wiara w ISSU.\n' +
        'Kryteria oceny: 1 pkt za `GIR` vs reaktywne BFD, 1 pkt za diagnozę `delay-restore`, 1 pkt za kolejność fal, 1 pkt za weryfikację `show install all impact`.'
    }
  );

  // #121: Disaster Recovery & Business Continuity
  regPanel(
    {
      id: 'ms-panel-121',
      title: 'Panel 121 · Disaster Recovery, Business Continuity & Network vs Storage Reality',
      roleTarget: 'Disaster Recovery & Continuity Architect',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-server-virt-storage',
        'evpn5d2b-bl-wan-sdwan-campus-handoff',
        'evpn5d2b-bl-shared-services-dns-ad',
        'evpn5d2b-bum-arp-suppression'
      ],
      brief:
        'Opening Question: Design deterministic Primary-to-DR failover between `DC-ALPHA` (Primary) and `DR-GAMMA` (Warm DR, 680 km, 11 ms RTT) ensuring zero steady-state WAN tromboning and clean <15-minute RTO execution.\n' +
        'Practical Scenario: During a quarterly DR test, BGP reconverges to `DR-GAMMA` in 3 seconds, yet database connections hang and silent backup appliances never answer ARP! Identify the two separate failure layers (network vs storage/app).\n' +
        'Follow-up: How do you test DR quarterly inside `DR-GAMMA` without ever risking live `DC-ALPHA` production traffic?\n' +
        'Challenging Objection: Executives ask: "Why did we pay for EVPN Multi-Site if our database still has a 5-minute RPO and cannot fail over in zero seconds?"',
      answer:
        'Concise Answer: Network BGP failover (`<5s`) is only one piece of RTO/RPO: storage physics over 680 km (`11 ms` RTT) forces asynchronous replication (5-min RPO), and silent passive appliances under `suppress-arp` can fail if ARP ages out (`1500s`) without probing. Use `VRF-DR-TEST` isolated bubble drills and keep steady-state DR strictly L3 Type-5 with `AS-Path`/`MED` determinism.\n' +
        'B1–B2 Simple English: Fast network failover does not eliminate storage replication delay or application startup time. Over 680 km, synchronous disk writes are too slow for most databases, so the business uses asynchronous replication with a 5-minute RPO. We run DR routing on Layer-3 Type-5 with standby metrics, test safely inside an isolated test VRF, and explain RPO limits honestly to management.\n' +
        'Senior Detail: Keep `DR-GAMMA` L3-only (`Type-5` with `AS-Path` prepend + `MED 500` in steady state) so zero user traffic trombones over 11 ms WAN. The two failures in the scenario: (1) **Storage/DB**: BGP flipped before storage promoted snapshots/reverse-resync, or app relied on stale DNS TTL (`>60s`); (2) **Silent hosts**: passive appliances silent for `>1500s` expire from leaf ARP tables, withdrawing `Type-2 /32` under `suppress-arp` (mitigated via ARP refresh/monitoring probes or L3 Type-5 subnet failover). Quarterly `VRF-DR-TEST` clones DR VLANs into an isolated bubble VRF behind NAT/test clients with zero export into `VRF-CORP`.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify WAN PE shows `DC-ALPHA` preferred over `DR-GAMMA` (`MED 10` vs `500`), test `VRF-DR-TEST` isolation (`show bgp vrf VRF-CORP` shows zero test prefixes), and verify `show ip arp vrf` / monitoring probes for passive DR appliances.\n' +
        'Common Mistakes: Promising "zero RPO" over 680 km WAN; activating DR BGP routes before storage/DB snapshot promotion; running DR drills on live production VRFs; ignoring silent-host ARP timeouts.\n' +
        'Evaluation Criteria: 1 pt for steady-state `Local-Pref`/`AS-Path`/`MED` anti-trombone design, 1 pt for honest network vs storage/RPO physics explanation, 1 pt for silent-host ARP timeout triage, 1 pt for `VRF-DR-TEST` non-disruptive drill design.'
    },
    {
      title: 'Співбесіда 121 · Аварійне відновлення (DR), безперервність і реальність мережі проти СЗД',
      roleTarget: 'Архітектор DR та безперервності бізнесу',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-server-virt-storage',
        'evpn5d2b-bl-wan-sdwan-campus-handoff',
        'evpn5d2b-bl-shared-services-dns-ad',
        'evpn5d2b-bum-arp-suppression'
      ],
      brief:
        'Вступне питання: Спроєктуйте детерміноване перемикання Primary→DR між `DC-ALPHA` і `DR-GAMMA` (680 км, 11 мс RTT) без «тромбону» у штатному режимі та з RTO <15 хв.\n' +
        'Практичний сценарій: На тесті DR BGP перейшов на `DR-GAMMA` за 3с, але БД зависли, а тихі резервні хости не відповідають на ARP! Розділіть обидва шари збою.\n' +
        'Уточнення: Як проводити квартальні DR-навчання у `DR-GAMMA` без ризику для живого трафіку `DC-ALPHA`?\n' +
        'Гостре заперечення: «Навіщо ми купували EVPN Multi-Site, якщо БД все одно має RPO 5 хвилин і не перемикається за нуль секунд?»',
      answer:
        'Стисла відповідь: Швидка збіжність BGP (`<5с`) не скасовує фізику відстані: на 680 км (`11 мс`) синхронний запис СЗД гальмує БД, тому RPO = 5 хв задає асинхронна реплікація. У штатному режимі тримайте L3 Type-5 з `AS-Path`/`MED`, тестуйте в ізольованому `VRF-DR-TEST` і контролюйте ARP тихих хостів.\n' +
        'Проста англійська (B1–B2): Fast network failover does not eliminate storage replication delay or application startup time. Over 680 km, synchronous disk writes are too slow, so we use asynchronous replication with a 5-minute RPO and test safely inside an isolated test VRF.\n' +
        'Старший рівень: Причини зависання: (1) BGP перемкнувся до монтування/промоції знімків СЗД (або високий DNS TTL); (2) пасивні вузли через `1500с` тиші зникають із ARP при `suppress-arp` (потрібне зондування моніторингом). Квартальні навчання проходять у ізольованому `VRF-DR-TEST` без експорту в `VRF-CORP`.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевага `DC-ALPHA` на WAN PE (`MED 10` проти `500`), ізоляція `VRF-DR-TEST` і таблиця ARP пасивних вузлів.\n' +
        'Типові помилки: Обіцяти «нульовий RPO» на 680 км; перемикати BGP до готовності БД/СЗД; тестувати DR у робочому VRF; забувати про таймаут ARP тихих хостів.\n' +
        'Критерії оцінювання: 1 бал за анти-тромбон `AS-Path`/`MED`, 1 бал за чесну фізику СЗД/RPO, 1 бал за діагноз тихих хостів, 1 бал за безпечний `VRF-DR-TEST`.'
    },
    {
      title: 'Panel 121 · Disaster Recovery, ciągłość działania i realia sieci vs macierzy',
      roleTarget: 'Architekt DR i Ciągłości Działania',
      totalDurationMin: 12,
      topics: [
        'nx5d2a-arch-server-virt-storage',
        'evpn5d2b-bl-wan-sdwan-campus-handoff',
        'evpn5d2b-bl-shared-services-dns-ad',
        'evpn5d2b-bum-arp-suppression'
      ],
      brief:
        'Pytanie otwierające: Zaprojektuj deterministyczne przełączenie Primary→DR między `DC-ALPHA` a `DR-GAMMA` (680 km, 11 ms RTT) bez trombonu w normalnej pracy i z RTO <15 min.\n' +
        'Scenariusz praktyczny: Podczas testu DR BGP przełączyło ruch na `DR-GAMMA` w 3s, ale bazy wiszą, a ciche serwery backupowe nie odpowiadają na ARP! Rozdziel obie warstwy błędu.\n' +
        'Pytanie uzupełniające: Jak wykonywać kwartalne ćwiczenia DR w `DR-GAMMA` bez narażania żywego ruchu w `DC-ALPHA`?\n' +
        'Trudna obiekcja: Zarząd pyta: „Po co płaciliśmy za EVPN Multi-Site, skoro baza nadal ma 5-minutowe RPO i nie przełącza się w zero sekund?”',
      answer:
        'Zwięzła odpowiedź: Szybka zbieżność BGP (`<5s`) nie pokona fizyki dystansu: na 680 km (`11 ms`) zapis synchroniczny blokuje bazy, więc 5-min RPO wynika z replikacji asynchronicznej. W normie utrzymuj L3 Type-5 z `AS-Path`/`MED`, ćwicz w izolowanym `VRF-DR-TEST` i pilnuj ARP cichych hostów.\n' +
        'Prosty angielski (B1–B2): Fast network failover does not eliminate storage replication delay or application startup time. Over 680 km, synchronous disk writes are too slow, so we use asynchronous replication with a 5-minute RPO and test safely inside an isolated test VRF.\n' +
        'Szczegóły Senior: Przyczyny z scenariusza: (1) BGP przełączono przed promocją snapshotów storage (lub wysoki TTL DNS); (2) pasywne hosty po `1500s` ciszy wygasają z ARP przy `suppress-arp` (wymagają sondowania z monitoringu). Ćwiczenia kwartalne idą w `VRF-DR-TEST` bez wycieku do `VRF-CORP`.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Preferencja `DC-ALPHA` na WAN PE (`MED 10` vs `500`), izolacja `VRF-DR-TEST` i wpisy ARP cichych urządzeń.\n' +
        'Typowe błędy: Obiecywanie „zerowego RPO” na 680 km; przełączanie BGP przed gotowością macierzy; testy na produkcyjnym VRF; ignorowanie wygasania ARP.\n' +
        'Kryteria oceny: 1 pkt za anty-trombon `AS-Path`/`MED`, 1 pkt za uczciwą fizykę storage/RPO, 1 pkt za diagnozę cichych hostów, 1 pkt za bezpieczny `VRF-DR-TEST`.'
    }
  );

  // #122: Principal Data Center Architect Interview
  regPanel(
    {
      id: 'ms-panel-122',
      title: 'Panel 122 · Principal Multi-Site Architect Board: Cross-Domain Triage, Trade-Offs & Honest Defense',
      roleTarget: 'Principal Data Center Network Architect',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-ts-17layer-decision-tree',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Opening Question: You face a live Principal Board scenario across `DC-ALPHA` + `DC-BETA` (`EVPN Multi-Site`, `NDFC MSD`, dual-carrier `MACsec` DCI, local Active/Passive NGFWs): (1) after an NDFC `Deploy`, `VRF-PARTNER` and `VRF-FINANCE` begin reaching each other through `VRF-SHARED`, while (2) north-south sessions exiting `DC-ALPHA` NGFW suddenly drop `tcp-non-syn` when returning through `DC-BETA`.\n' +
        'Practical Scenario: Walk through your exact emergency containment, root-cause isolation, deterministic rollback, and permanent prevention plan—AND explain how you handle an executive board question on a topic where you have strong lab/RFC mastery rather than prior multi-year production ownership.\n' +
        'Follow-up: How do you communicate rollback limitations honestly when a change involves both network `checkpoint`s and stateful applications or databases?\n' +
        'Challenging Objection: A panelist pushes you: "Don\'t just tell us best practices—have you personally run 200-rack Multi-Site migrations, or are you theorizing?" How do you respond with executive credibility and zero fabrication?',
      answer:
        'Concise Answer: Contain the security leak first (withdraw `VRF-SHARED` transitive export / roll back to pre-change `checkpoint`), restore site-local NGFW default preference (`Local-Pref 200`) + NAT symmetry to stop `tcp-non-syn` drops, and root-cause why `Preview Config` missed the `export map` diff. In executive boards, NEVER fabricate or inflate job history—anchor credibility in exact protocol mechanics, verifiable lab/design evidence, explicit risk boundaries, and disciplined precheck/rollback engineering.\n' +
        'B1–B2 Simple English: First, stop the security leak and asymmetric firewall drops using verified checkpoints and local route preference. Second, fix the NDFC `export map` policy and `Preview Config` review process so it cannot happen again. In an interview, always be 100% honest about what you built in labs versus production—senior interviewers respect clear protocol mastery, structured troubleshooting, and honest risk ownership far more than exaggerated stories.\n' +
        'Senior Detail: (1) **Containment & RCA**: `VRF-FINANCE` ↔ `VRF-PARTNER` reachability indicates `VRF-SHARED` re-exported learned tenant routes without an `export map` restricting advertisement to `10.200.0.0/16` (`RT 65100:50050`); contain via `rollback running-config checkpoint` or `export map` isolation, then verify `show ip route vrf VRF-FINANCE`. Simultaneously, `tcp-non-syn` drops indicate `0.0.0.0/0` Type-5 preference or inbound VIP return symmetry broke across BGWs (`Local-Pref 200` on local Border `no switchport` `/31` eBGP + distinct site SNAT pools fixes return binding). (2) **Rollback Honesty**: State explicitly that `checkpoint` reverts switch forwarding in minutes, whereas post-cutover database writes or torn-down legacy circuits require storage resync or circuit reprovisioning. (3) **Zero-Fabrication Integrity**: If a board challenges prior scale experience, state clearly: "I have not led a 200-rack production cutover in that exact role; here is how I verify every failure domain in deterministic labs (`df-bit`, `dci-tracking`, `Preview Config`, `GIR`, `checkpoint`), where the physics and failure traps lie, and how I stage canary pilots with hard abort gates so scale risk is retired before production."\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show bgp l2vpn evpn vrf VRF-SHARED` (check RT export filtering), `show bgp l2vpn evpn 0.0.0.0/0` (local Border `Local-Pref 200`), NGFW `tcp-non-syn` drop counters (`0`), and `NDFC Preview Config` audit trail.\n' +
        'Common Mistakes: Leaving a cross-tenant VRF leak open while hunting for root cause; blaming NGFWs before checking Type-5 `Local-Pref`/SNAT symmetry; exaggerating or fabricating production job experience when challenged by senior panelists.\n' +
        'Evaluation Criteria: 1 pt for immediate containment & `VRF-SHARED` `export map` fix, 1 pt for NGFW `Local-Pref`/SNAT `tcp-non-syn` resolution, 1 pt for honest `checkpoint` vs stateful rollback limits, 1 pt for zero-fabrication executive credibility grounded in protocol & lab rigor.'
    },
    {
      title: 'Співбесіда 122 · Фінальна комісія головного архітектора Multi-Site: тріаж, компроміси й чесний захист',
      roleTarget: 'Головний архітектор мереж ЦОД',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-ts-17layer-decision-tree',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Вступне питання: Комісія моделює подвійний P1 у `DC-ALPHA` + `DC-BETA` (`EVPN Multi-Site`, `NDFC MSD`, `MACsec` DCI, локальні NGFW): (1) після `Deploy` у NDFC `VRF-PARTNER` і `VRF-FINANCE` бачать один одного через `VRF-SHARED`, а (2) трафік, що вийшов через `ALPHA-NGFW`, повертається через `BETA-NGFW` і гине з `tcp-non-syn`.\n' +
        'Практичний сценарій: Побудуйте кроки негайної локалізації, RCA, детермінованого відкату й запобігання — а також покажіть, як чесно відповідати на питання ради, коли ваша сильна база — глибока теорія RFC і лабораторна верифікація, без вигадування неіснуючого досвіду.\n' +
        'Уточнення: Як чесно пояснювати межі відкату, коли зміна зачіпає і мережеві `checkpoint`, і stateful БД/СЗД?\n' +
        'Гостре заперечення: Інтервʼюер тисне: «Не цитуйте теорію — ви особисто робили міграцію на 200 стійок чи просто теоретизуєте?» Як відповісти гідно та без жодної вигадки?',
      answer:
        'Стисла відповідь: Спершу негайно локалізуйте витік безпеки (`export map` у `VRF-SHARED` / `checkpoint`), поверніть локальну перевагу NGFW (`Local-Pref 200` + окремі SNAT-пули) для зупинки `tcp-non-syn` і зʼясуйте, чому `Preview Config` пропустив diff. На комісії НІКОЛИ не вигадуйте досвід — тримайте авторитет на точних механіках протоколів, лабораторних перевірках, чітких межах ризику й дисципліні пілотів та відкату.\n' +
        'Проста англійська (B1–B2): First, stop the security leak and asymmetric firewall drops using verified checkpoints and local route preference. Second, fix the NDFC `export map` policy and `Preview Config` review process. In an interview, always be 100% honest about what you built in labs versus production—senior interviewers respect clear protocol mastery and honest risk ownership far more than exaggerated stories.\n' +
        'Старший рівень: (1) Локалізація й RCA: транзит між тенантами означає відсутність `export map` (лише `10.200.0.0/16`) у `VRF-SHARED`; дроп `tcp-non-syn` вказує на втрату локального `Local-Pref 200` для `0.0.0.0/0` або помилку SNAT. (2) Чесність щодо відкату: `checkpoint` миттєво повертає комутатор, але не відмотає записи БД чи демонтовані канали. (3) Чесна позиція без вигадок: прямо скажіть, де був стендовий/архітектурний досвід, і одразу покажіть, як ви перевіряєте кожен домен відмов (`df-bit`, `dci-tracking`, `Preview`, `GIR`, пілот із порогами зупинки).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show bgp l2vpn evpn vrf VRF-SHARED`, `show bgp l2vpn evpn 0.0.0.0/0`, лічильники `tcp-non-syn` (`0`) та аудит `NDFC Preview Config`.\n' +
        'Типові помилки: Залишати міжтенантний витік відкритим під час пошуку RCA; звинувачувати NGFW до перевірки `Type-5`/SNAT; прикрашати чи вигадувати неіснуючий продакшн-досвід.\n' +
        'Критерії оцінювання: 1 бал за зупинку витоку й `export map`, 1 бал за фікс `tcp-non-syn`, 1 бал за чесні межі відкату, 1 бал за професійну чесність без вигадок.'
    },
    {
      title: 'Panel 122 · Komisja Główna Architekta Multi-Site: triaż, kompromisy i uczciwa obrona',
      roleTarget: 'Główny Architekt Sieci Data Center',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-ts-17layer-decision-tree',
        'nx5d2a-ops-incident-rca'
      ],
      brief:
        'Pytanie otwierające: Komisja zadaje scenariusz P1 w `DC-ALPHA` + `DC-BETA` (`EVPN Multi-Site`, `NDFC MSD`, `MACsec` DCI, lokalne NGFW): (1) po `Deploy` w NDFC `VRF-PARTNER` i `VRF-FINANCE` widzą się przez `VRF-SHARED`, a (2) ruch wychodzący przez `ALPHA-NGFW` wraca przez `BETA-NGFW` i ginie jako `tcp-non-syn`.\n' +
        'Scenariusz praktyczny: Przedstaw natychmiastowe opanowanie incydentu, RCA, deterministyczny rollback i zapobieganie — oraz pokaż, jak uczciwie odpowiedzieć zarządowi w obszarze, gdzie masz głęboką wiedzę RFC/labową zamiast zmyślania nieistniejącego stażu produkcyjnego.\n' +
        'Pytanie uzupełniające: Jak uczciwie komunikować ograniczenia rollbacku, gdy zmiana dotyka zarówno `checkpoint`ów sieci, jak i stanowych baz/macierzy?\n' +
        'Trudna obiekcja: Rekruter dociska: „Nie cytuj best practices — czy sam prowadziłeś migrację 200 szaf Multi-Site, czy tylko teoretyzujesz?” Jak odpowiesz z autorytetem i zerem konfabulacji?',
      answer:
        'Zwięzła odpowiedź: Najpierw odetnij wyciek bezpieczeństwa (`export map` w `VRF-SHARED` / `checkpoint`), przywróć lokalny priorytet NGFW (`Local-Pref 200` + osobne pule SNAT), aby zatrzymać dropy `tcp-non-syn`, i wyjaśnij czemu `Preview Config` przepuścił diff. Na komisji NIGDY nie zmyślaj doświadczenia — buduj wiarygodność na dokładnej mechanice protokołów, weryfikacji labowej, jasnych granicach ryzyka oraz dyscyplinie pilotaży i wycofania.\n' +
        'Prosty angielski (B1–B2): First, stop the security leak and asymmetric firewall drops using verified checkpoints and local route preference. Second, fix the NDFC `export map` policy and `Preview Config` review process. In an interview, always be 100% honest about what you built in labs versus production—senior interviewers respect clear protocol mastery and honest risk ownership far more than exaggerated stories.\n' +
        'Szczegóły Senior: (1) Opanowanie i RCA: ruch między najemcami oznacza brak `export map` (tylko `10.200.0.0/16`) w `VRF-SHARED`; dropy `tcp-non-syn` oznaczają utratę lokalnego `Local-Pref 200` dla `0.0.0.0/0` lub błąd SNAT. (2) Uczciwość rollbacku: `checkpoint` cofa przełącznik w minuty, ale nie cofnie zapisów DB ani rozłączonych łączy. (3) Zero konfabulacji: powiedz wprost, jaki był zakres Twojej praktyki, i natychmiast pokaż metodyczną weryfikację każdej domeny awarii (`df-bit`, `dci-tracking`, `Preview`, `GIR`, pilotaż z progami przerwania).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show bgp l2vpn evpn vrf VRF-SHARED`, `show bgp l2vpn evpn 0.0.0.0/0`, liczniki `tcp-non-syn` (`0`) oraz historia `NDFC Preview Config`.\n' +
        'Typowe błędy: Zostawianie wycieku między najemcami podczas szukania RCA; obwinianie NGFW przed sprawdzeniem `Type-5`/SNAT; koloryzowanie lub wymyślanie doświadczenia produkcyjnego przed komisją.\n' +
        'Kryteria oceny: 1 pkt za zatrzymanie wycieku i `export map`, 1 pkt za naprawę `tcp-non-syn`, 1 pkt za uczciwe granice rollbacku, 1 pkt za etyczną wiarygodność opartą na wiedzy protokołów i labach.'
    }
  );
})();
