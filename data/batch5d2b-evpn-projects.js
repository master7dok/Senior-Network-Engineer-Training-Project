/**
 * Wave 5D.2B — VXLAN & BGP EVPN Expert Masterclass Projects
 * Architecture Assignments (#53–#62), Migration Projects (#20–#24), & Interview Panels (#99–#110)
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
  // ARCHITECTURE ASSIGNMENTS #53–#62
  // =========================================================================

  // #53: Small 2-spine, 4-leaf enterprise EVPN-VXLAN fabric
  regArch(
    {
      id: 'arch-evpn-small-2s4l',
      title: 'Capstone 53: Small 2-Spine, 4-Leaf Enterprise EVPN-VXLAN Fabric (OSPF vs eBGP Underlay, iBGP RR & Anycast GW)',
      roleFocus: 'Enterprise Data Center Architect · Compact Clos Sizing, Underlay Selection, L2/L3 VNI Allocation & Day-2 Operations',
      businessDrivers:
        'Design a greenfield 2-Spine (`9336C-FX2`) + 4-Leaf (`93180YC-FX3`) enterprise EVPN-VXLAN fabric (`DC-ENT-S1`) supporting 96 dual-homed 25G servers across 2 vPC Leaf pairs (4 racks), replacing an aging STP core that blocks 50% of inter-rack bandwidth and forces localized VLAN pinning.',
      requirements: [
        'Underlay Design & Alternative Trade-Off: Compare OSPF Area 0 point-to-point `/31` (`network point-to-point` + BFD) + iBGP EVPN Spine Route-Reflectors vs pure eBGP Underlay/Overlay; justify OSPF + iBGP RR for a 6-switch team prioritizing operational simplicity and predictable `next-hop` VTEP reachability.',
        'Deterministic Addressing, Loopbacks & Anycast VTEP: Assign separate `Loopback0` (BGP RID / IGP `/32`), `Loopback1` (`nve1` source-interface + secondary Anycast VTEP VIP for vPC pairs), and `/31` fabric uplinks (`4 × 100G` per leaf → `2 × 100G` to each spine, 1.5:1 host-to-fabric oversubscription at 50% concurrency).',
        'VXLAN Overlay, Anycast Gateway & BUM Policy: Map 4 production VLANs (`110–140`) to L2VNIs (`10110–10140`) inside two VRFs (`VRF-CORP` `L3VNI 50001`, `VRF-DEV` `L3VNI 50002`), enable `fabric forwarding anycast-gateway-mac` + `suppress-arp`, and select Ingress Replication vs ASM Multicast (`239.1.1.0/24`) with rationale.',
        'Implementation Staging, Pilot & Failure-Domain Control: Sequence underlay validation, EVPN RR peering, vPC Anycast VTEP bring-up, and canary rack validation before production workload cutover.'
      ],
      constraints: [
        'Strict MTU Hygiene: Enforce `mtu 9216` end-to-end across all spine/leaf fabric uplinks, vPC peer-links, and host trunks so 50-byte VXLAN headers never fragment.',
        'No Spine Data-Plane VTEP Termination: Spines act purely as IP transit + BGP EVPN Route Reflectors (`retain route-target all`), never hosting `nve1` or server ports.',
        'Evidence Integrity: All ECMP throughput, failover timings, and CLI verifications are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '2-Spine / 4-Leaf Clos HLD + Underlay vs Overlay Decision Matrix.',
        'IP `/31`, Loopback, VLAN-to-VNI, VRF-to-L3VNI, and RD/RT Allocation Table.',
        '4-Stage Rollout Plan with Prechecks, Canary Pilot, Abort Triggers, Rollback Limits & Defense Rubric.'
      ],
      gradingRubric: [
        { criterion: 'Underlay/Overlay Architecture & Alternative Rationale', weight: 25, expectation: 'Explicitly weighs OSPF+iBGP RR vs eBGP EVPN, separates `Loopback0`/`Loopback1`, and keeps spines VTEP-free.' },
        { criterion: 'VLAN/VNI/VRF/RD/RT & Anycast Gateway Precision', weight: 25, expectation: 'Maps L2VNI/L3VNI (`associate-vrf`), uniform `anycast-gateway-mac`, `suppress-arp`, and BUM replication consistently.' },
        { criterion: 'Capacity, Failure-Domain & MTU Calculations', weight: 25, expectation: 'Verifies 9216 MTU (50B VXLAN overhead margin), 2×100G spine failure impact (50% uplink loss), and oversubscription.' },
        { criterion: 'Staged Cutover, Abort Gates & Defense Readiness', weight: 25, expectation: 'Provides prechecks, 1-rack pilot, explicit abort thresholds, `checkpoint` rollback limits, and defense answers.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy `SPINE-01/02` (`9336C-FX2`) and `LEAF-01..04` (`93180YC-FX3`, paired as `vPC-1` and `vPC-2`). Choose OSPF Area 0 (`network point-to-point`, BFD `150ms×3`) over `/31` links (`mtu 9216`) + iBGP EVPN (`AS 65100`) with Spines as dual Route Reflectors (`cluster-id` per spine) instead of 2-AS eBGP to minimize ASN/next-hop-unchanged operational friction for a lean enterprise team. Use Ingress Replication (`ingress-replication protocol bgp`) for BUM in this 4-leaf footprint (avoiding PIM RP state) and reserve ASM multicast if leaf count exceeds 16. Configure uniform `fabric forwarding anycast-gateway-mac 0000.2222.3333`, `L3VNI 50001` (`VRF-CORP`), `L3VNI 50002` (`VRF-DEV`), and `ip arp suppress-cache` (with `hardware access-list tcam region arp-ether 256` carved first).',
        addressingMatrix: [
          'Underlay `/31` Links (`mtu 9216`, OSPF Area 0): `10.250.0.0/31`..`10.250.0.14/31` (2×100G per leaf to each spine = 400G fabric uplink per leaf)',
          'Loopbacks: `SPINE-01/02 Lo0` `10.250.250.1–2/32`; `LEAF-01..04 Lo0` `10.250.250.11–14/32`; `Lo1` PIP `10.250.251.11–14/32` + vPC VIP `10.250.251.101/32` (`LEAF-01/02`) & `.102/32` (`LEAF-03/04`)',
          'Overlay Mapping: `VLAN 110 App`→`L2VNI 10110` (`10.110.10.1/24`), `VLAN 120 DB`→`L2VNI 10120` (`10.110.20.1/24`) in `VRF-CORP` (`L3VNI 50001`, `VLAN 3901`); `VLAN 130 Dev`→`L2VNI 10130` (`10.120.10.1/24`) in `VRF-DEV` (`L3VNI 50002`, `VLAN 3902`)',
          'Capacity & Failure Domain (Simulated): 48 servers per vPC pair × 2×25G = 1.2T raw edge; 8×100G uplinks across the leaf pair = 800G fabric capacity (1.5:1 ratio); losing 1 Spine leaves 400G active across 4×100G links with zero STP reconvergence.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Carve TCAM `arp-ether 256` + reload; (S2) Verify `show ip ospf neighbors` FULL and `ping 10.250.250.14 df-bit packet-size 8972` across all `/31` paths; (S3) Confirm `show bgp l2vpn evpn summary` Established on both RRs; (S4) Bring up `nve1` + vPC Anycast VIP.\n' +
          '2. Pilot & Acceptance Tests: Pilot `VLAN 110` across `LEAF-01` and `LEAF-03` with synthetic VMs; verify Type-2 (`[2]:[0]:[48]:[MAC]:[32]:[IP]`) and Type-3 IMET routes in `show bgp l2vpn evpn`, and confirm cross-rack ping + spine reload failover <500ms.\n' +
          '3. Abort Criteria & Rollback Limitations: Abort if any leaf exhibits `nve1` peer down, MTU fragmentation on `df-bit`, or ARP suppression punt spike. Rollback via `checkpoint pre-evpn` per leaf; note TCAM `arp-ether` carving changes require switch reload to revert.\n' +
          '4. Defense Questions: (a) Why Ingress Replication over PIM ASM for 4 leaves? (b) Why must `Loopback1` carry both a unique PIP and shared vPC VIP? (c) What breaks if `fabric forwarding anycast-gateway-mac` differs on one leaf?'
      }
    },
    {
      title: 'Проєкт 53: Мала корпоративна фабрика EVPN-VXLAN (2 Spine, 4 Leaf: OSPF проти eBGP, iBGP RR і Anycast GW)',
      roleFocus: 'Архітектор корпоративних ЦОД · Розмірність компактного Clos, вибір underlay, розподіл L2/L3 VNI та експлуатація Day-2',
      businessDrivers:
        'Спроєктувати нову фабрику EVPN-VXLAN на 2 Spine (`9336C-FX2`) і 4 Leaf (`93180YC-FX3`) (`DC-ENT-S1`) для 96 двоплечових 25G-серверів у 2 парах vPC Leaf (4 стійки), замінюючи застаріле ядро STP, яке блокує 50% міжстійкової смуги й привʼязує VLAN до окремих стійок.',
      requirements: [
        'Дизайн underlay та порівняння альтернатив: порівняти OSPF Area 0 на `/31` (`network point-to-point` + BFD) + iBGP EVPN Spine RR із чистим eBGP Underlay/Overlay; обґрунтувати OSPF + iBGP RR для фабрики з 6 комутаторів заради простоти супроводу та прозорого `next-hop` VTEP.',
        'Детермінована адресація, Loopback-и та Anycast VTEP: виділити окремі `Loopback0` (BGP RID / IGP `/32`), `Loopback1` (`nve1` source-interface + вторинний Anycast VTEP VIP для пар vPC) і `/31` аплінки (`4 × 100G` на лист → `2 × 100G` на кожен spine, перепідписка 1.5:1 за 50% одночасності).',
        'Overlay VXLAN, Anycast Gateway та BUM: зіставити 4 робочі VLAN (`110–140`) з L2VNI (`10110–10140`) у двох VRF (`VRF-CORP` `L3VNI 50001`, `VRF-DEV` `L3VNI 50002`), увімкнути `fabric forwarding anycast-gateway-mac` + `suppress-arp` і обрати Ingress Replication проти ASM Multicast (`239.1.1.0/24`).',
        'Етапність впровадження, пілот і контроль доменів відмов: спланувати перевірку underlay, підняття EVPN RR, запуск vPC Anycast VTEP і пілотну стійку перед міграцією продуктивних сервісів.'
      ],
      constraints: [
        'Жорстка гігієна MTU: забезпечити `mtu 9216` наскрізно на всіх фабричних аплінках spine/leaf, peer-link vPC та серверних транках, щоб 50-байтовий заголовок VXLAN не фрагментувався.',
        'Жодних VTEP на Spine: комутатори Spine виконують лише IP-транзит і функції BGP EVPN Route Reflector (`retain route-target all`), без `nve1` і серверних портів.',
        'Чесність доказів: усі розрахунки ECMP, часи перемикання та виводи CLI позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD-схема 2-Spine / 4-Leaf Clos + матриця вибору Underlay проти Overlay.',
        'Таблиця адресації `/31`, Loopback, VLAN→VNI, VRF→L3VNI та RD/RT.',
        '4-етапний план впровадження з передперевірками, пілотом, критеріями зупинки, обмеженнями відкату та рубрикою захисту.'
      ],
      gradingRubric: [
        { criterion: 'Архітектура Underlay/Overlay і обґрунтування альтернатив', weight: 25, expectation: 'Аргументує OSPF+iBGP RR проти eBGP EVPN, розділяє `Loopback0`/`Loopback1` і тримає spine без VTEP.' },
        { criterion: 'Точність VLAN/VNI/VRF/RD/RT та Anycast Gateway', weight: 25, expectation: 'Узгоджено налаштовує L2VNI/L3VNI (`associate-vrf`), єдиний `anycast-gateway-mac`, `suppress-arp` та реплікацію BUM.' },
        { criterion: 'Розрахунки ємності, доменів відмов і MTU', weight: 25, expectation: 'Перевіряє `mtu 9216` (запас під 50B VXLAN), вплив втрати 1 Spine (50% аплінків) і перепідписку.' },
        { criterion: 'Поетапний запуск, критерії зупинки та захист', weight: 25, expectation: 'Містить передперевірки, пілот на 1 стійці, пороги аварійного припинення, обмеження `checkpoint` та відповіді захисту.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути `SPINE-01/02` (`9336C-FX2`) і `LEAF-01..04` (`93180YC-FX3`, пари `vPC-1` і `vPC-2`). Обрати OSPF Area 0 (`network point-to-point`, BFD `150ms×3`) по `/31` (`mtu 9216`) + iBGP EVPN (`AS 65100`) зі Spine як двома RR (`cluster-id` на кожному) замість 2-AS eBGP для спрощення експлуатації в малій команді. Застосувати Ingress Replication (`ingress-replication protocol bgp`) для BUM на 4 листи (без підтримки PIM RP), а перехід на ASM Multicast закласти при рості понад 16 листів. Увімкнути єдиний `fabric forwarding anycast-gateway-mac 0000.2222.3333`, `L3VNI 50001` (`VRF-CORP`), `L3VNI 50002` (`VRF-DEV`) і `ip arp suppress-cache` після нарізки TCAM `arp-ether 256`.',
        addressingMatrix: [
          'Лінки underlay `/31` (`mtu 9216`, OSPF Area 0): `10.250.0.0/31`..`10.250.0.14/31` (2×100G від кожного листа до кожного spine = 400G аплінків на лист)',
          'Loopback-и: `SPINE-01/02 Lo0` `10.250.250.1–2/32`; `LEAF-01..04 Lo0` `10.250.250.11–14/32`; `Lo1` PIP `10.250.251.11–14/32` + vPC VIP `10.250.251.101/32` (`LEAF-01/02`) і `.102/32` (`LEAF-03/04`)',
          'Відображення overlay: `VLAN 110 App`→`L2VNI 10110` (`10.110.10.1/24`), `VLAN 120 DB`→`L2VNI 10120` (`10.110.20.1/24`) у `VRF-CORP` (`L3VNI 50001`, `VLAN 3901`); `VLAN 130 Dev`→`L2VNI 10130` (`10.120.10.1/24`) у `VRF-DEV` (`L3VNI 50002`, `VLAN 3902`)',
          'Ємність і домен відмов (Simulated): 48 серверів на пару vPC × 2×25G = 1.2T краю; 8×100G аплінків на пару = 800G фабрики (1.5:1); відмова 1 Spine залишає 400G без жодної збіжності STP.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Перевірки та етапи: (S1) Нарізати TCAM `arp-ether 256` + reload; (S2) Перевірити `show ip ospf neighbors` FULL і `ping 10.250.250.14 df-bit packet-size 8972` по всіх `/31`; (S3) Підтвердити `show bgp l2vpn evpn summary` Established на обох RR; (S4) Підняти `nve1` + vPC Anycast VIP.\n' +
          '2. Пілот і приймальні тести: Запустити пілот `VLAN 110` між `LEAF-01` і `LEAF-03`; перевірити маршрути Type-2 (`[2]:[0]:[48]:[MAC]:[32]:[IP]`) та Type-3 IMET у `show bgp l2vpn evpn`, а також перемикання при перезавантаженні spine <500мс.\n' +
          '3. Критерії зупинки та обмеження відкату: Зупинити, якщо `nve1` не піднімає пірів, є фрагментація при `df-bit` або сплеск punt на ARP suppression. Відкат через `checkpoint pre-evpn` на кожному листі; зміна нарізки TCAM `arp-ether` вимагає перезавантаження.\n' +
          '4. Питання захисту: (a) Чому Ingress Replication кращий за PIM ASM для 4 листів? (b) Навіщо `Loopback1` одночасно має унікальний PIP і спільний vPC VIP? (c) Що зламається, якщо `fabric forwarding anycast-gateway-mac` відрізняється на одному з листів?'
      }
    },
    {
      title: 'Projekt 53: Mała korporacyjna fabryka EVPN-VXLAN (2 Spine, 4 Leaf: OSPF vs eBGP, iBGP RR i Anycast GW)',
      roleFocus: 'Architekt korporacyjnego Data Center · Dobór rozmiaru kompaktowego Clos, wybór underlay, alokacja L2/L3 VNI i operacje Day-2',
      businessDrivers:
        'Zaprojektuj nową fabrykę EVPN-VXLAN 2-Spine (`9336C-FX2`) + 4-Leaf (`93180YC-FX3`) (`DC-ENT-S1`) dla 96 dwuhomowanych serwerów 25G w 2 parach vPC Leaf (4 szafy), zastępując przestarzały rdzeń STP blokujący 50% pasma międzyszafowego i wymuszający lokalne przypinanie VLAN-ów.',
      requirements: [
        'Projekt underlay i analiza alternatyw: porównaj OSPF Area 0 na łączach `/31` (`network point-to-point` + BFD) + iBGP EVPN Spine RR z czystym eBGP Underlay/Overlay; uzasadnij OSPF + iBGP RR dla 6 przełączników ze względu na prostotę operacyjną i przewidywalny `next-hop` VTEP.',
        'Deterministyczna adresacja, Loopbacki i Anycast VTEP: rozdziel `Loopback0` (BGP RID / IGP `/32`), `Loopback1` (`nve1` source-interface + wtórny Anycast VTEP VIP dla par vPC) oraz łącza `/31` (`4 × 100G` na leaf → `2 × 100G` do każdego spine, nadsubskrypcja 1.5:1 przy 50% współbieżności).',
        'Overlay VXLAN, Anycast Gateway i polityka BUM: zmapuj 4 produkcyjne VLAN-y (`110–140`) na L2VNI (`10110–10140`) w dwóch VRF (`VRF-CORP` `L3VNI 50001`, `VRF-DEV` `L3VNI 50002`), włącz `fabric forwarding anycast-gateway-mac` + `suppress-arp` oraz wybierz Ingress Replication vs ASM Multicast (`239.1.1.0/24`).',
        'Etapowanie wdrożenia, pilotaż i kontrola domen awarii: zaplanuj walidację underlay, uruchomienie EVPN RR, zestawienie vPC Anycast VTEP i pilotaż na jednej szafie przed migracją produkcji.'
      ],
      constraints: [
        'Ścisła higiena MTU: wymuś `mtu 9216` end-to-end na wszystkich uplinkach spine/leaf, peer-linkach vPC i trunkach serwerowych, aby 50-bajtowy nagłówek VXLAN nigdy nie ulegał fragmentacji.',
        'Brak VTEP na Spine: przełączniki Spine pełnią wyłącznie rolę tranzytu IP oraz BGP EVPN Route Reflector (`retain route-target all`), bez `nve1` i portów serwerowych.',
        'Rzetelność dowodów: wszystkie wyliczenia ECMP, czasy przełączania i wyniki CLI są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram HLD 2-Spine / 4-Leaf Clos + macierz decyzji Underlay vs Overlay.',
        'Tabela adresacji `/31`, Loopback, VLAN→VNI, VRF→L3VNI oraz RD/RT.',
        '4-etapowy plan wdrożenia z kontrolami wstępnymi, pilotażem, progami przerwania, ograniczeniami wycofania i kryteriami obrony.'
      ],
      gradingRubric: [
        { criterion: 'Architektura Underlay/Overlay i uzasadnienie alternatyw', weight: 25, expectation: 'Porównuje OSPF+iBGP RR z eBGP EVPN, rozdziela `Loopback0`/`Loopback1` i utrzymuje spine bez VTEP.' },
        { criterion: 'Precyzja VLAN/VNI/VRF/RD/RT i Anycast Gateway', weight: 25, expectation: 'Spójnie mapuje L2VNI/L3VNI (`associate-vrf`), jednolity `anycast-gateway-mac`, `suppress-arp` oraz replikację BUM.' },
        { criterion: 'Obliczenia pojemności, domen awarii i MTU', weight: 25, expectation: 'Weryfikuje `mtu 9216` (zapas pod 50B VXLAN), wpływ utraty 1 Spine (50% uplinków) oraz nadsubskrypcję.' },
        { criterion: 'Etapowe uruchomienie, bramy przerwania i obrona', weight: 25, expectation: 'Zawiera kontrole wstępne, pilotaż 1 szafy, progi przerwania, ograniczenia `checkpoint` i odpowiedzi obronne.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż `SPINE-01/02` (`9336C-FX2`) i `LEAF-01..04` (`93180YC-FX3`, pary `vPC-1` i `vPC-2`). Wybierz OSPF Area 0 (`network point-to-point`, BFD `150ms×3`) na łączach `/31` (`mtu 9216`) + iBGP EVPN (`AS 65100`) ze Spine jako podwójnymi RR (`cluster-id` na każdym) zamiast 2-AS eBGP dla prostszego utrzymania. Zastosuj Ingress Replication (`ingress-replication protocol bgp`) dla BUM przy 4 leafach (bez stanu PIM RP), z przejściem na ASM Multicast powyżej 16 leafów. Ustaw jednolity `fabric forwarding anycast-gateway-mac 0000.2222.3333`, `L3VNI 50001` (`VRF-CORP`), `L3VNI 50002` (`VRF-DEV`) oraz `ip arp suppress-cache` po wydzieleniu TCAM `arp-ether 256`.',
        addressingMatrix: [
          'Łącza underlay `/31` (`mtu 9216`, OSPF Area 0): `10.250.0.0/31`..`10.250.0.14/31` (2×100G z każdego leafa do każdego spine = 400G uplinków na leaf)',
          'Loopbacki: `SPINE-01/02 Lo0` `10.250.250.1–2/32`; `LEAF-01..04 Lo0` `10.250.250.11–14/32`; `Lo1` PIP `10.250.251.11–14/32` + vPC VIP `10.250.251.101/32` (`LEAF-01/02`) i `.102/32` (`LEAF-03/04`)',
          'Mapowanie overlay: `VLAN 110 App`→`L2VNI 10110` (`10.110.10.1/24`), `VLAN 120 DB`→`L2VNI 10120` (`10.110.20.1/24`) w `VRF-CORP` (`L3VNI 50001`, `VLAN 3901`); `VLAN 130 Dev`→`L2VNI 10130` (`10.120.10.1/24`) w `VRF-DEV` (`L3VNI 50002`, `VLAN 3902`)',
          'Pojemność i domena awarii (Simulated): 48 serwerów na parę vPC × 2×25G = 1.2T brzegu; 8×100G uplinków na parę = 800G fabryki (1.5:1); utrata 1 Spine zostawia 400G aktywne bez rekonwergencji STP.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Wydziel TCAM `arp-ether 256` + reload; (S2) Zweryfikuj `show ip ospf neighbors` FULL oraz `ping 10.250.250.14 df-bit packet-size 8972` na wszystkich `/31`; (S3) Potwierdź `show bgp l2vpn evpn summary` Established na obu RR; (S4) Uruchom `nve1` + vPC Anycast VIP.\n' +
          '2. Pilotaż i testy akceptacyjne: Uruchom pilotaż `VLAN 110` między `LEAF-01` i `LEAF-03`; potwierdź trasy Type-2 (`[2]:[0]:[48]:[MAC]:[32]:[IP]`) oraz Type-3 IMET w `show bgp l2vpn evpn` i failover przy restarcie spine <500ms.\n' +
          '3. Kryteria przerwania i ograniczenia wycofania: Przerwij przy braku sąsiedztwa `nve1`, fragmentacji `df-bit` lub skoku punt ARP suppression. Wycofanie przez `checkpoint pre-evpn`; cofnięcie podziału TCAM `arp-ether` wymaga restartu.\n' +
          '4. Pytania obronne: (a) Dlaczego Ingress Replication zamiast PIM ASM przy 4 leafach? (b) Czemu `Loopback1` ma zarówno unikalny PIP, jak i wspólny vPC VIP? (c) Co przestanie działać, gdy `fabric forwarding anycast-gateway-mac` różni się na jednym leafie?'
      }
    }
  );

  // #54: Medium multi-tenant data center with L2VNI/L3VNI separation
  regArch(
    {
      id: 'arch-evpn-medium-multitenant',
      title: 'Capstone 54: Medium Multi-Tenant EVPN-VXLAN Data Center (Strict L2VNI/L3VNI Isolation, eBGP Fabric & ASM Multicast BUM)',
      roleFocus: 'Multi-Tenant DC Architect · Tenant VRF Isolation, RD/RT Governance, eBGP Underlay/Overlay & Multicast BUM Scaling',
      businessDrivers:
        'Architect a 4-Spine / 16-Leaf multi-tenant colocation/SaaS fabric (`DC-MT-02`) hosting 12 isolated business tenants with overlapping RFC 1918 subnets (`10.10.0.0/16` reused across tenants), strict L2/L3 isolation, and high BUM efficiency as leaf count scales toward 32.',
      requirements: [
        'eBGP-Only Underlay & Overlay Architecture: Design a 2-tier eBGP fabric (unique 4-byte or private 2-byte AS per Leaf `65201–65216`, shared Spine AS `65200`) vs OSPF+iBGP RR; enforce `retain route-target all` and `next-hop-unchanged` on Spines (`send-community extended`) so VTEP next-hops remain Leaf `Loopback1` IPs.',
        'Tenant Isolation via RD/RT & Overlapping IP Handling: Define strict per-tenant L3VNI (`50101–50112`), per-tenant L2VNIs (`10101–10199`), unique `rd auto` (`VTEP_IP:VLAN/VRF_ID`) to prevent overlapping-prefix BGP shadow masking, and deterministic `route-target both` / manual `AS:VNI` import-export policies.',
        'PIM ASM / Anycast RP Underlay for BUM Scaling: Build multicast underlay (`239.200.0.0/16`) with Anycast RP + MSDP (or PIM Anycast-RP `ip pim anycast-rp`) across `SPINE-01..04` vs Ingress Replication; group low-churn tenant L2VNIs cleanly onto shared mcast groups to stay within N9K hardware OIF/group limits.',
        'Tenant Onboarding Automation Readiness, Failure Isolation & Validation: Standardize repeatable tenant templates, tenant-scoped `vrf` verification, and non-disruptive per-tenant provisioning.'
      ],
      constraints: [
        'Zero Cross-Tenant Leakage: Overlapping `10.10.10.0/24` subnets across `TENANT-A` and `TENANT-B` must never collide in BGP EVPN tables or leak across VRFs.',
        'ECMP & BGP Path Preservation: Spines must never rewrite EVPN next-hop (`set ip next-hop unchanged` / `next-hop-unchanged`) and must configure `ebgp-multihop 2` (or `disable-connected-check`) if peering over loopbacks, or use direct `/31` underlay + loopback EVPN.',
        'Simulated Evidence: All BGP EVPN NLRI checks, RP failover tests, and tenant isolation matrices are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        '4-Spine / 16-Leaf Multi-Tenant Clos & Anycast-RP Multicast Topology.',
        'Tenant Schema (`VRF`, `L3VNI`, `L2VNI`, `RD`, `RT`, Multicast Group) supporting overlapping IPs.',
        'Tenant Onboarding Stage Gate, Pilot Tenant Test, Abort Criteria & Rollback Scope.'
      ],
      gradingRubric: [
        { criterion: 'eBGP EVPN Control-Plane Hygiene (`next-hop-unchanged`)', weight: 25, expectation: 'Properly separates Spine AS vs per-Leaf AS, keeps `next-hop-unchanged`, and enables `retain route-target all`.' },
        { criterion: 'Overlapping IP Isolation (RD vs RT Separation)', weight: 25, expectation: 'Proves unique RDs prevent Type-2/Type-5 route overwrite across tenants while RTs enforce strict VRF boundary.' },
        { criterion: 'Anycast-RP Multicast BUM & Scale Math', weight: 25, expectation: 'Designs Spine Anycast-RP (`ip pim anycast-rp`), maps multiple L2VNIs per multicast group, and justifies vs IR.' },
        { criterion: 'Staged Onboarding, Abort Gates & Defense Q&A', weight: 25, expectation: 'Provides clean tenant rollout gates, leak-check acceptance tests, and defends RD vs RT and eBGP vs iBGP choices.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy 4 Spines (`AS 65200`) and 16 Leaves (`AS 65201–65216`, each vPC pair sharing an AS or using unique per-leaf AS with `allowas-in` considerations—preferring unique per-leaf AS `65201–65216` with `ebgp-multihop` EVPN over `Lo0` after `/31` eBGP IPv4 underlay distributes `Lo0`/`Lo1`). Enable `next-hop-unchanged` and `retain route-target all` on Spines for `l2vpn evpn`. Run PIM Sparse-Mode + Spine Anycast-RP (`10.250.252.100/32` on `SPINE-01..04` with `ip pim anycast-rp`) mapping 12 tenants across 4 shared `239.200.1.1–4` groups to keep underlay `(S,G)` state compact. Isolate every tenant in its own VRF + L3VNI (`50101–50112`) with `rd auto` and `route-target both auto` (or explicit `65200:<VNI>`).',
        addressingMatrix: [
          'Underlay `/31` eBGP IPv4: `10.251.0.0/16` carved in `/31` P2P links (`4 × 100G` per leaf → 1 per spine); `Lo0` `10.251.250.1–4/32` (Spines), `.11–26/32` (Leaves); `Lo1` PIP `10.251.251.11–26/32` + vPC VIP `.101–108/32`',
          'Multicast Underlay: Anycast-RP `Lo99` `10.251.252.100/32` across `SPINE-01..04`; `239.200.1.1` (Tenants 1–3), `239.200.1.2` (Tenants 4–6), `239.200.1.3` (Tenants 7–9), `239.200.1.4` (Tenants 10–12)',
          'Overlapping Tenant Example: `TENANT-ALPHA` (`VRF-ALPHA`, `L3VNI 50101`, `L2VNI 10101`, `10.10.10.0/24`, `RT 65200:50101`) vs `TENANT-BETA` (`VRF-BETA`, `L3VNI 50102`, `L2VNI 10201`, `10.10.10.0/24`, `RT 65200:50102`)',
          'Scale Budget (Simulated): 16 leaves × 400G = 6.4T bisection capacity; 48 L2VNIs across 4 mcast groups limits PIM `(*,G)` / `(S,G)` footprint well under Nexus 9300 hardware tables.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Validate eBGP IPv4 `/31` underlay + `Lo0`/`Lo1` advertisements; (S2) Verify PIM neighbors + `show ip pim rp` resolves `10.251.252.100` to all 4 Spines; (S3) Bring up eBGP EVPN `Lo0` sessions with `next-hop-unchanged` verified; (S4) Onboard `TENANT-ALPHA` canary.\n' +
          '2. Pilot & Leak Tests: Deploy two overlapping `10.10.10.50/24` endpoints in `TENANT-ALPHA` and `TENANT-BETA`; confirm `show bgp l2vpn evpn` holds distinct RDs (`10.251.251.11:32868` vs `10.251.251.12:32968`), `ping vrf TENANT-ALPHA` fails to reach `TENANT-BETA`, and RP reboot converges BUM via remaining 3 Spines.\n' +
          '3. Abort & Rollback Limitations: Abort if Spine rewrites EVPN next-hop to Spine `Lo0` (breaks `nve1` VXLAN tunnel lookup) or if overlapping tenant routes enter the wrong VRF. Per-tenant rollback removes only that tenant VRF/NVE VNI without impacting existing tenants; shared underlay/RP changes require maintenance window.\n' +
          '4. Defense Questions: (a) Why do overlapping tenant prefixes require distinct RDs even if their RTs differ? (b) What happens on an eBGP Spine if `next-hop-unchanged` is omitted? (c) Why share multicast groups across L2VNIs instead of 1:1 per VNI at scale?'
      }
    },
    {
      title: 'Проєкт 54: Середній мультитенантний ЦОД EVPN-VXLAN (ізоляція L2VNI/L3VNI, фабрика eBGP і ASM Multicast BUM)',
      roleFocus: 'Архітектор мультитенантного ЦОД · Ізоляція VRF орендарів, керування RD/RT, eBGP Underlay/Overlay та масштабування Multicast BUM',
      businessDrivers:
        'Спроєктувати мультитенантну фабрику 4-Spine / 16-Leaf (`DC-MT-02`) для 12 ізольованих орендарів із перетинними підмережами RFC 1918 (`10.10.0.0/16` повторюється між орендарями), суворою ізоляцією L2/L3 і високою ефективністю BUM при зростанні до 32 листів.',
      requirements: [
        'Архітектура eBGP Underlay і Overlay: спроєктувати дворівневу фабрику eBGP (унікальна AS на Leaf `65201–65216`, спільна AS Spine `65200`) проти OSPF+iBGP RR; забезпечити `retain route-target all` і `next-hop-unchanged` на Spine (`send-community extended`), щоб `next-hop` залишалися IP `Loopback1` листів.',
        'Ізоляція орендарів через RD/RT і перетинні IP: визначити окремі L3VNI (`50101–50112`), L2VNI (`10101–10199`), унікальні `rd auto` для запобігання затиранню маршрутів із однаковими IP у BGP і політики `route-target` (`AS:VNI`).',
        'PIM ASM / Anycast RP для масштабування BUM: побудувати multicast underlay (`239.200.0.0/16`) із Anycast RP на `SPINE-01..04` (`ip pim anycast-rp`) проти Ingress Replication; згрупувати L2VNI у спільні mcast-групи для економії апаратних таблиць OIF.',
        'Готовність до автоматизації, ізоляція збоїв і перевірка: стандартизувати шаблони орендарів і безпечне додавання без впливу на активних клієнтів.'
      ],
      constraints: [
        'Нульовий витік між орендарями: однакові `10.10.10.0/24` у `TENANT-A` і `TENANT-B` ніколи не повинні перетинатися в таблицях BGP EVPN чи VRF.',
        'Збереження ECMP і Next-Hop: Spine не мають перезаписувати EVPN `next-hop` і повинні мати коректний multihop eBGP піринг поверх `Lo0`.',
        'Simulated Evidence: усі перевірки NLRI, тести відмови RP та матриці ізоляції позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Топологія 4-Spine / 16-Leaf Multi-Tenant Clos і Anycast-RP.',
        'Схема орендарів (`VRF`, `L3VNI`, `L2VNI`, `RD`, `RT`, Multicast Group) з підтримкою перетинних IP.',
        'Етапний допуск орендарів, пілот, критерії зупинки та межі відкату.'
      ],
      gradingRubric: [
        { criterion: 'Гігієна eBGP EVPN (`next-hop-unchanged`)', weight: 25, expectation: 'Правильно розділяє AS Spine/Leaf, утримує `next-hop-unchanged` та `retain route-target all`.' },
        { criterion: 'Ізоляція перетинних IP (розділення RD і RT)', weight: 25, expectation: 'Доводить, що унікальні RD запобігають перезапису Type-2/Type-5 у BGP, а RT контролюють імпорт у VRF.' },
        { criterion: 'Anycast-RP Multicast BUM та математика масштабу', weight: 25, expectation: 'Проєктує Anycast-RP на Spine (`ip pim anycast-rp`), групує L2VNI на mcast-групи та обґрунтовує вибір проти IR.' },
        { criterion: 'Поетапний запуск, зупинка та захист', weight: 25, expectation: 'Надає тести перевірки витоку, критерії аварійної зупинки й аргументацію RD vs RT та eBGP vs iBGP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 4 Spine (`AS 65200`) і 16 Leaf (`AS 65201–65216`) із `/31` eBGP IPv4 underlay для розповсюдження `Lo0`/`Lo1`, а потім мультихоп-піринг eBGP `l2vpn evpn` між `Lo0` листів і Spine з `next-hop-unchanged` та `retain route-target all`. Запустити PIM SM + Anycast-RP (`10.251.252.100/32` на `SPINE-01..04` через `ip pim anycast-rp`), розподіливши 12 орендарів по 4 групах `239.200.1.1–4`. Кожен орендар отримує власний VRF + L3VNI (`50101–50112`), `rd auto` та унікальні RT.',
        addressingMatrix: [
          'Underlay `/31` eBGP IPv4: `10.251.0.0/16` (`/31` P2P, `4 × 100G` на лист); `Lo0` `10.251.250.1–4/32` (Spine), `.11–26/32` (Leaf); `Lo1` PIP `10.251.251.11–26/32` + vPC VIP `.101–108/32`',
          'Multicast Underlay: Anycast-RP `Lo99` `10.251.252.100/32`; `239.200.1.1` (Орендарі 1–3), `239.200.1.2` (4–6), `239.200.1.3` (7–9), `239.200.1.4` (10–12)',
          'Перетинні IP: `TENANT-ALPHA` (`VRF-ALPHA`, `L3VNI 50101`, `L2VNI 10101`, `10.10.10.0/24`, `RT 65200:50101`) проти `TENANT-BETA` (`VRF-BETA`, `L3VNI 50102`, `L2VNI 10201`, `10.10.10.0/24`, `RT 65200:50102`)',
          'Бюджет масштабу (Simulated): 16 листів × 400G = 6.4T бісекційної смуги; 48 L2VNI у 4 групах тримають таблиці PIM значно нижче лімітів Nexus 9300.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Перевірити eBGP `/31` і доступність `Lo0`/`Lo1`; (S2) Перевірити PIM і `show ip pim rp` на `10.251.252.100`; (S3) Запустити eBGP EVPN з `next-hop-unchanged`; (S4) Підключити пілотного `TENANT-ALPHA`.\n' +
          '2. Пілот і тести ізоляції: Підняти `10.10.10.50/24` у `TENANT-ALPHA` і `TENANT-BETA`; переконатися в різних RD у `show bgp l2vpn evpn`, відсутності звʼязку між VRF і збереженні BUM при перезавантаженні одного RP.\n' +
          '3. Зупинка та обмеження відкату: Зупинити, якщо Spine перезаписує next-hop EVPN на свій `Lo0` або маршрут орендаря потрапляє в чужий VRF. Відкат орендаря видаляє лише його VRF/VNI; зміни спільного underlay/RP потребують вікна змін.\n' +
          '4. Питання захисту: (a) Чому перетинні префікси потребують різних RD навіть при різних RT? (b) Що зламається на eBGP Spine без `next-hop-unchanged`? (c) Навіщо ділити mcast-групи між L2VNI?'
      }
    },
    {
      title: 'Projekt 54: Średnie Data Center Multi-Tenant EVPN-VXLAN (izolacja L2VNI/L3VNI, fabryka eBGP i ASM Multicast BUM)',
      roleFocus: 'Architekt Data Center Multi-Tenant · Izolacja VRF najemców, zarządzanie RD/RT, eBGP Underlay/Overlay i skalowanie Multicast BUM',
      businessDrivers:
        'Zaprojektuj fabrykę multi-tenant 4-Spine / 16-Leaf (`DC-MT-02`) dla 12 izolowanych najemców z nakładającymi się podsieciami RFC 1918 (`10.10.0.0/16` powielane między najemcami), ścisłą izolacją L2/L3 i wysoką wydajnością BUM przy wzroście do 32 leafów.',
      requirements: [
        'Architektura eBGP Underlay i Overlay: zaprojektuj dwuwarstwową fabrykę eBGP (unikalne AS na Leaf `65201–65216`, wspólny AS Spine `65200`) vs OSPF+iBGP RR; wymuś `retain route-target all` i `next-hop-unchanged` na Spine (`send-community extended`), aby `next-hop` pozostały adresami `Loopback1` leafów.',
        'Izolacja najemców przez RD/RT i nakładające się adresy IP: zdefiniuj osobne L3VNI (`50101–50112`), L2VNI (`10101–10199`), unikalne `rd auto` zapobiegające nadpisywaniu tras o identycznych IP w BGP oraz deterministyczne polityki `route-target` (`AS:VNI`).',
        'PIM ASM / Anycast RP dla skalowania BUM: zbuduj multicast underlay (`239.200.0.0/16`) z Anycast RP na `SPINE-01..04` (`ip pim anycast-rp`) vs Ingress Replication; pogrupuj L2VNI we wspólne grupy mcast dla oszczędności tablic sprzętowych OIF.',
        'Gotowość do automatyzacji, izolacja awarii i walidacja: ustandaryzuj szablony najemców i bezprzerwowe wdrażanie nowych VRF.'
      ],
      constraints: [
        'Zero wycieków między najemcami: nakładające się `10.10.10.0/24` w `TENANT-A` i `TENANT-B` nie mogą nigdy kolidować w tablicach BGP EVPN ani VRF.',
        'Zachowanie ECMP i Next-Hop: Spine nie mogą nadpisywać EVPN `next-hop` i wymagają poprawnego eBGP multihop po `Lo0`.',
        'Simulated Evidence: wszystkie sprawdzenia NLRI, testy awarii RP oraz macierze izolacji są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Topologia 4-Spine / 16-Leaf Multi-Tenant Clos i Anycast-RP.',
        'Schemat najemców (`VRF`, `L3VNI`, `L2VNI`, `RD`, `RT`, Multicast Group) z obsługą kolizyjnych IP.',
        'Bramki wdrożenia najemcy, test pilotażowy, progi przerwania i zakres wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Higiena eBGP EVPN (`next-hop-unchanged`)', weight: 25, expectation: 'Poprawnie rozdziela AS Spine/Leaf, utrzymuje `next-hop-unchanged` i `retain route-target all`.' },
        { criterion: 'Izolacja nakładających się IP (rozdział RD i RT)', weight: 25, expectation: 'Dowodzi, że unikalne RD chronią przed nadpisaniem Type-2/Type-5 w BGP, a RT pilnują granic VRF.' },
        { criterion: 'Anycast-RP Multicast BUM i matematyka skali', weight: 25, expectation: 'Projektuje Anycast-RP na Spine (`ip pim anycast-rp`), grupuje L2VNI w grupy mcast i uzasadnia wybór vs IR.' },
        { criterion: 'Etapowe wdrażanie, progi przerwania i obrona', weight: 25, expectation: 'Dostarcza testy braku wycieków, kryteria przerwania oraz broni RD vs RT i eBGP vs iBGP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 4 Spine (`AS 65200`) i 16 Leaf (`AS 65201–65216`) z underlay `/31` eBGP IPv4 dystrybuującym `Lo0`/`Lo1`, a następnie sesjami multihop eBGP `l2vpn evpn` po `Lo0` z `next-hop-unchanged` i `retain route-target all` na Spine. Uruchom PIM SM + Anycast-RP (`10.251.252.100/32` na `SPINE-01..04` przez `ip pim anycast-rp`), dzieląc 12 najemców na 4 grupy `239.200.1.1–4`. Każdy najemca dostaje dedykowany VRF + L3VNI (`50101–50112`), `rd auto` i unikalne RT.',
        addressingMatrix: [
          'Underlay `/31` eBGP IPv4: `10.251.0.0/16` (`/31` P2P, `4 × 100G` na leaf); `Lo0` `10.251.250.1–4/32` (Spine), `.11–26/32` (Leaf); `Lo1` PIP `10.251.251.11–26/32` + vPC VIP `.101–108/32`',
          'Multicast Underlay: Anycast-RP `Lo99` `10.251.252.100/32`; `239.200.1.1` (Najemcy 1–3), `239.200.1.2` (4–6), `239.200.1.3` (7–9), `239.200.1.4` (10–12)',
          'Nakładające się IP: `TENANT-ALPHA` (`VRF-ALPHA`, `L3VNI 50101`, `L2VNI 10101`, `10.10.10.0/24`, `RT 65200:50101`) vs `TENANT-BETA` (`VRF-BETA`, `L3VNI 50102`, `L2VNI 10201`, `10.10.10.0/24`, `RT 65200:50102`)',
          'Budżet skali (Simulated): 16 leafów × 400G = 6.4T pojemności bisekcyjnej; 48 L2VNI na 4 grupach utrzymuje stan PIM poniżej limitów Nexus 9300.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Zweryfikuj eBGP `/31` i osiągalność `Lo0`/`Lo1`; (S2) Potwierdź PIM i `show ip pim rp` dla `10.251.252.100`; (S3) Uruchom eBGP EVPN z `next-hop-unchanged`; (S4) Wdróż pilotażowego `TENANT-ALPHA`.\n' +
          '2. Pilotaż i testy izolacji: Uruchom hosty `10.10.10.50/24` w `TENANT-ALPHA` i `TENANT-BETA`; sprawdź różne RD w `show bgp l2vpn evpn`, brak ruchu między VRF oraz ciągłość BUM po restarcie jednego RP.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij, jeśli Spine nadpisze EVPN next-hop swoim `Lo0` lub trasa najemcy trafi do obcego VRF. Wycofanie najemcy usuwa tylko jego VRF/VNI; zmiany wspólnego underlay/RP wymagają okna zmian.\n' +
          '4. Pytania obronne: (a) Dlaczego kolizyjne prefiksy wymagają unikalnych RD mimo różnych RT? (b) Co psuje brak `next-hop-unchanged` na eBGP Spine? (c) Czemu współdzielić grupy multicastowe między L2VNI?'
      }
    }
  );

  // #55: Manufacturing application & MES/SCADA segmentation fabric
  regArch(
    {
      id: 'arch-evpn-mfg-app-fabric',
      title: 'Capstone 55: Manufacturing Application & MES/SCADA Segmentation EVPN Fabric (OT/IT VRF Isolation & Deterministic Failover)',
      roleFocus: 'Industrial Data Center Architect · OT/IT Zone Separation, Border Firewall Chaining & Zero-Loss MES/SCADA Determinism',
      businessDrivers:
        'Design an EVPN-VXLAN plant data center fabric (`MFG-FAB-01`, 2 Spines + 6 Leaves) hosting mission-critical ERP, Manufacturing Execution Systems (MES), SCADA Historians, and AGV/PLC gateways where lateral movement from Corporate IT to OT Historians is prohibited by IEC 62443 / Purdue zoning.',
      requirements: [
        'Purdue / IEC 62443 VRF Segmentation: Separate workloads into `VRF-IT-CORP` (`L3VNI 51001`), `VRF-MES-APP` (`L3VNI 51002`), `VRF-OT-HISTORIAN` (`L3VNI 51003`), and `VRF-OT-DMZ` (`L3VNI 51004`), preventing direct EVPN route-leaking between `VRF-IT-CORP` and `VRF-OT-HISTORIAN`.',
        'Inter-VRF Firewall Enforcement vs Direct RT Leaking: Evaluate direct BGP RT route-leaking vs Border Leaf `VRF-lite` handoff through a stateful OT/IT NGFW cluster; justify mandatory stateful inspection between IT, MES, and OT zones despite added latency (~0.4 ms).',
        'Deterministic Multicast / L2 Handling for Industrial Telemetry: Protect `VRF-OT-HISTORIAN` against broadcast/unknown-unicast storms with Storm Control (`broadcast 5%`, `unknown-unicast 5%`), `ip arp suppress-cache`, and explicit `unknown-unicast` policy decisions.',
        '2-Hour Plant Window Readiness: Integrate NX-OS Graceful Insertion & Removal (GIR) + BFD timers tuned (`250ms×3`) to prevent false-positive MES database session drops during Sunday patches.'
      ],
      constraints: [
        'No Direct IT-to-OT L3 Leaking: Traffic from `VRF-IT-CORP` to `VRF-OT-HISTORIAN` or `VRF-MES-APP` must traverse the stateful NGFW cluster at the Border Leaf pair (`LEAF-BL-01/02`).',
        'Zero Uncontrolled PLC/SCADA Broadcast Flooding: Access leaf ports facing plant distribution uplinks must enforce BPDU Guard and storm-control thresholds.',
        'Simulated Evidence: All convergence numbers, GIR drain traces, and firewall policy paths are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Purdue-Aligned EVPN VRF & Border NGFW Traffic Matrix.',
        'L2VNI/L3VNI, Storm-Control & GIR Maintenance Profile Specification.',
        'Plant Cutover Plan (MES/SCADA Canary, Prechecks, Abort Triggers, Rollback Constraints).'
      ],
      gradingRubric: [
        { criterion: 'Purdue VRF Segmentation & Zero Illegal RT Leaking', weight: 25, expectation: 'Cleanly maps IT, MES, Historian, and OT-DMZ into separate VRFs/L3VNIs with zero direct IT↔OT RT leakage.' },
        { criterion: 'Border NGFW Chaining vs RT-Leaking Trade-Off', weight: 25, expectation: 'Routes inter-zone flows through Border Leaf `VRF-lite` to NGFW with symmetric return routing.' },
        { criterion: 'OT Storm-Control, ARP Suppression & BFD Tuning', weight: 25, expectation: 'Protects OT L2VNIs against BUM storms and tunes BFD (`250ms×3`) for deterministic stability.' },
        { criterion: 'Plant Change-Window Safety, Abort & Defense Q&A', weight: 25, expectation: 'Defines GIR drain steps, MES canary validation, strict abort gates, and justifies NGFW inspection latency.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy 2 Spines (`9336C-FX2`) + 4 Server Leaves + 2 Border Leaves (`93180YC-FX3` vPC pair) using OSPF Area 0 `/31` underlay and iBGP EVPN (`AS 65150`). Carve 4 isolated VRFs (`VRF-IT-CORP` `L3VNI 51001`, `VRF-MES-APP` `L3VNI 51002`, `VRF-OT-HISTORIAN` `L3VNI 51003`, `VRF-OT-DMZ` `L3VNI 51004`). Reject BGP RT route-leaking between IT and OT because Purdue Level 3/4 boundaries require L7 stateful/DPI inspection; instead, terminate each VRF via dedicated `VRF-lite` sub-interfaces (`802.1Q` over `/31` eBGP) on an Active/Standby NGFW cluster attached to `LEAF-BL-01/02`. Protect OT L2VNIs with `suppress-arp` and `storm-control` `5%` thresholds.',
        addressingMatrix: [
          '`VRF-IT-CORP` (`L3VNI 51001`, `VLAN 3911`): `VLAN 210 ERP-Web`→`L2VNI 10210` (`10.150.10.1/24`), `RT 65150:51001`',
          '`VRF-MES-APP` (`L3VNI 51002`, `VLAN 3912`): `VLAN 220 MES-Core`→`L2VNI 10220` (`10.151.20.1/24`), `VLAN 221 MES-DB`→`L2VNI 10221` (`10.151.21.1/24`)',
          '`VRF-OT-HISTORIAN` (`L3VNI 51003`, `VLAN 3913`): `VLAN 230 Historian`→`L2VNI 10230` (`10.152.30.1/24`), `VLAN 231 PLC-GW`→`L2VNI 10231` (`10.152.31.1/24`)',
          'Border `VRF-lite` NGFW Handoff (`LEAF-BL-01/02` ↔ NGFW): `10.159.1.0/31` (`IT`), `10.159.2.0/31` (`MES`), `10.159.3.0/31` (`OT-Hist`), `10.159.4.0/31` (`OT-DMZ`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Audit `route-target` tables to prove zero cross-VRF import; (S2) Validate `VRF-lite` eBGP sessions between `LEAF-BL-01/02` and NGFW per VRF; (S3) Apply `storm-control` and `suppress-arp` on OT leaf ports; (S4) Test GIR drain on `LEAF-02`.\n' +
          '2. Pilot & Acceptance Tests: Run canary MES-to-Historian replication through `VRF-MES-APP` → NGFW → `VRF-OT-HISTORIAN`; confirm `show bgp vrf VRF-OT-HISTORIAN` contains only OT routes + NGFW default/summary, and GIR maintenance drains traffic with 0 dropped historian writes.\n' +
          '3. Abort & Rollback Limitations: Abort if any `VRF-IT-CORP` route appears inside `VRF-OT-HISTORIAN`, if NGFW sees asymmetric half-open TCP drops, or if MES polling latency exceeds 5 ms. Rollback restores `checkpoint` on Border Leaves; live PLC-GW physical recabling requires scheduled line-stop window.\n' +
          '4. Defense Questions: (a) Why forbid RT route-leaking between IT and OT even when ACLs exist? (b) How do you prevent asymmetric routing when `LEAF-BL-01` and `LEAF-BL-02` both peer with an Active/Standby NGFW? (c) Why choose `250ms×3` BFD over `50ms×3` in an industrial plant?'
      }
    },
    {
      title: 'Проєкт 55: Виробнича фабрика EVPN для MES/SCADA (сегментація VRF OT/IT та детермінована відмовостійкість)',
      roleFocus: 'Архітектор промислових ЦОД · Розділення зон OT/IT, прикордонний ланцюг NGFW та детермінізм MES/SCADA',
      businessDrivers:
        'Спроєктувати фабрику EVPN-VXLAN для заводського ЦОД (`MFG-FAB-01`, 2 Spine + 6 Leaf), де працюють ERP, MES, SCADA-архіви та шлюзи ПЛК, а горизонтальний перехід з корпоративного IT до OT заборонений стандартом IEC 62443 / моделлю Пердью.',
      requirements: [
        'Сегментація VRF за IEC 62443 / Пердью: розділити навантаження на `VRF-IT-CORP` (`L3VNI 51001`), `VRF-MES-APP` (`L3VNI 51002`), `VRF-OT-HISTORIAN` (`L3VNI 51003`) і `VRF-OT-DMZ` (`L3VNI 51004`), виключивши прямий RT route-leaking між `VRF-IT-CORP` і `VRF-OT-HISTORIAN`.',
        'Інспекція через міжмережевий екран проти прямого RT-лікінгу: порівняти BGP RT route-leaking і вихід через `VRF-lite` на кластер NGFW; обґрунтувати обовʼязкову stateful-інспекцію між IT, MES і OT попри ~0.4 мс затримки.',
        'Захист промислової телеметрії від штормів BUM: захистити `VRF-OT-HISTORIAN` через Storm Control (`broadcast 5%`, `unknown-unicast 5%`), `ip arp suppress-cache` і контроль невідомого юнікасту.',
        'Готовність до 2-годинного вікна заводу: інтегрувати NX-OS GIR і таймери BFD (`250ms×3`) для стабільної роботи MES під час недільного обслуговування.'
      ],
      constraints: [
        'Заборона прямого L3-лікінгу IT↔OT: трафік з `VRF-IT-CORP` до `VRF-OT-HISTORIAN` або `VRF-MES-APP` обовʼязково проходить через NGFW на парі Border Leaf (`LEAF-BL-01/02`).',
        'Жодного неконтрольованого шторму на портах OT: порти доступу до цехових комутаторів повинні мати BPDU Guard і Storm Control.',
        'Simulated Evidence: усі таймінги, трасування GIR і таблиці маршрутів NGFW є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця VRF у стилі Пердью та стиків Border NGFW.',
        'Специфікація L2VNI/L3VNI, Storm Control та профілю GIR.',
        'План перемикання заводу (пілот MES/SCADA, передперевірки, зупинка, обмеження відкату).'
      ],
      gradingRubric: [
        { criterion: 'Сегментація VRF за Пердью і відсутність незаконного RT-лікінгу', weight: 25, expectation: 'Чітко розводить IT, MES, Historian та OT-DMZ по окремих VRF/L3VNI без витоку маршрутів IT↔OT.' },
        { criterion: 'Порівняння Border NGFW проти RT-лікінгу', weight: 25, expectation: 'Веде міжзонний трафік через `VRF-lite` на NGFW із симетричним зворотним маршрутом.' },
        { criterion: 'OT Storm-Control, ARP Suppression і налаштування BFD', weight: 25, expectation: 'Захищає OT L2VNI від BUM-штормів і вибирає стабільні таймери BFD (`250ms×3`).' },
        { criterion: 'Безпека вікон змін заводу, зупинка та захист', weight: 25, expectation: 'Описує GIR-дренаж, пілот MES, жорсткі пороги зупинки і захищає затримку NGFW.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 2 Spine (`9336C-FX2`) + 4 Server Leaf + 2 Border Leaf (`93180YC-FX3` vPC) на OSPF Area 0 `/31` і iBGP EVPN (`AS 65150`). Виділити 4 VRF (`VRF-IT-CORP` `L3VNI 51001`, `VRF-MES-APP` `L3VNI 51002`, `VRF-OT-HISTORIAN` `L3VNI 51003`, `VRF-OT-DMZ` `L3VNI 51004`). Заборонити прямий RT-лікінг між IT і OT через потребу L7/DPI-інспекції на межі рівнів Пердью; натомість вивести кожен VRF через підінтерфейси `VRF-lite` (`802.1Q` / `/31` eBGP) на Active/Standby NGFW на `LEAF-BL-01/02`. Увімкнути `suppress-arp` і `storm-control 5%` на OT.',
        addressingMatrix: [
          '`VRF-IT-CORP` (`L3VNI 51001`, `VLAN 3911`): `VLAN 210 ERP-Web`→`L2VNI 10210` (`10.150.10.1/24`), `RT 65150:51001`',
          '`VRF-MES-APP` (`L3VNI 51002`, `VLAN 3912`): `VLAN 220 MES-Core`→`L2VNI 10220` (`10.151.20.1/24`), `VLAN 221 MES-DB`→`L2VNI 10221` (`10.151.21.1/24`)',
          '`VRF-OT-HISTORIAN` (`L3VNI 51003`, `VLAN 3913`): `VLAN 230 Historian`→`L2VNI 10230` (`10.152.30.1/24`), `VLAN 231 PLC-GW`→`L2VNI 10231` (`10.152.31.1/24`)',
          'Стик Border `VRF-lite` ↔ NGFW: `10.159.1.0/31` (`IT`), `10.159.2.0/31` (`MES`), `10.159.3.0/31` (`OT-Hist`), `10.159.4.0/31` (`OT-DMZ`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Аудит `route-target` на відсутність крос-імпорту; (S2) Перевірка `VRF-lite` eBGP до NGFW у кожному VRF; (S3) Застосування `storm-control` і `suppress-arp`; (S4) Тест GIR-дренажу на `LEAF-02`.\n' +
          '2. Пілот і приймальні тести: Тестовий потік MES→Historian через `VRF-MES-APP` → NGFW → `VRF-OT-HISTORIAN`; підтвердити у `show bgp vrf VRF-OT-HISTORIAN` лише OT-префікси та маршрут NGFW без втрати записів при GIR.\n' +
          '3. Зупинка та обмеження відкату: Зупинити при появі маршруту `VRF-IT-CORP` у `VRF-OT-HISTORIAN`, асиметричних дропах NGFW або затримці опитування MES >5 мс. Відкат через `checkpoint` на Border Leaf; перекомутація шлюзів ПЛК потребує зупинки лінії.\n' +
          '4. Питання захисту: (a) Чому забороняється RT-лікінг IT↔OT навіть за наявності ACL? (b) Як уникнути асиметрії між `LEAF-BL-01/02` і Active/Standby NGFW? (c) Чому обрано BFD `250ms×3` замість `50ms×3`?'
      }
    },
    {
      title: 'Projekt 55: Przemysłowa fabryka EVPN dla MES/SCADA (segmentacja VRF OT/IT i deterministyczny failover)',
      roleFocus: 'Architekt Przemysłowego Data Center · Separacja stref OT/IT, inspekcja NGFW na granicy oraz determinizm MES/SCADA',
      businessDrivers:
        'Zaprojektuj fabrykę EVPN-VXLAN dla zakładowego DC (`MFG-FAB-01`, 2 Spine + 6 Leaf), obsługującą ERP, MES, archiwa SCADA i bramy PLC, gdzie ruch boczny z IT korporacyjnego do OT jest zabroniony przez IEC 62443 / model Purdue.',
      requirements: [
        'Segmentacja VRF wg IEC 62443 / Purdue: rozdziel obciążenia na `VRF-IT-CORP` (`L3VNI 51001`), `VRF-MES-APP` (`L3VNI 51002`), `VRF-OT-HISTORIAN` (`L3VNI 51003`) i `VRF-OT-DMZ` (`L3VNI 51004`), wykluczając bezpośredni RT route-leaking między `VRF-IT-CORP` a `VRF-OT-HISTORIAN`.',
        'Inspekcja przez zaporę brzegową vs RT route-leaking: porównaj BGP RT route-leaking ze stykiem `VRF-lite` przez stanowy klaster NGFW; uzasadnij obowiązkową inspekcję między IT, MES i OT mimo ~0.4 ms narzutu opóźnienia.',
        'Ochrona telemetrii przemysłowej przed burzami BUM: zabezpiecz `VRF-OT-HISTORIAN` przez Storm Control (`broadcast 5%`, `unknown-unicast 5%`), `ip arp suppress-cache` oraz jawną politykę unknown-unicast.',
        'Gotowość do 2-godzinnego okna zakładowego: włącz NX-OS GIR i dostrój BFD (`250ms×3`), aby uniknąć fałszywych zrzutów sesji baz MES podczas niedzielnych prac.'
      ],
      constraints: [
        'Zakaz bezpośredniego L3 leakingu IT↔OT: ruch z `VRF-IT-CORP` do `VRF-OT-HISTORIAN` lub `VRF-MES-APP` musi przechodzić przez NGFW na parze Border Leaf (`LEAF-BL-01/02`).',
        'Zero niekontrolowanych burz broadcastowych OT: porty do przełączników halowych muszą mieć BPDU Guard i progi Storm Control.',
        'Simulated Evidence: wszystkie czasy zbieżności, ślady GIR i trasy zapory są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz VRF zgodna z Purdue i stykami Border NGFW.',
        'Specyfikacja L2VNI/L3VNI, Storm Control oraz profilu utrzymania GIR.',
        'Plan przełączenia zakładu (pilotaż MES/SCADA, kontrole wstępne, progi przerwania, ograniczenia wycofania).'
      ],
      gradingRubric: [
        { criterion: 'Segmentacja VRF Purdue i brak nielegalnego RT leakingu', weight: 25, expectation: 'Rozdziela IT, MES, Historian i OT-DMZ do osobnych VRF/L3VNI bez bezpośredniego wycieku tras IT↔OT.' },
        { criterion: 'Inspekcja Border NGFW vs RT route-leaking', weight: 25, expectation: 'Kieruje ruch międzystrefowy przez `VRF-lite` do NGFW z symetryczną ścieżką powrotną.' },
        { criterion: 'OT Storm-Control, ARP Suppression i strojenie BFD', weight: 25, expectation: 'Chroni OT L2VNI przed burzami BUM i dobiera stabilne timery BFD (`250ms×3`).' },
        { criterion: 'Bezpieczeństwo okien zakładowych, przerwanie i obrona', weight: 25, expectation: 'Definiuje kroki drenażu GIR, pilotaż MES, twarde progi przerwania i broni opóźnienia NGFW.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 2 Spine (`9336C-FX2`) + 4 Server Leaf + 2 Border Leaf (`93180YC-FX3` vPC) z OSPF Area 0 `/31` i iBGP EVPN (`AS 65150`). Wydziel 4 VRF (`VRF-IT-CORP` `L3VNI 51001`, `VRF-MES-APP` `L3VNI 51002`, `VRF-OT-HISTORIAN` `L3VNI 51003`, `VRF-OT-DMZ` `L3VNI 51004`). Odrzuć bezpośredni RT route-leaking IT↔OT ze względu na wymóg inspekcji L7/DPI na granicy Purdue; zamiast tego wyprowadź każdy VRF przez podinterfejsy `VRF-lite` (`802.1Q` / `/31` eBGP) do klastra Active/Standby NGFW na `LEAF-BL-01/02`. Włącz `suppress-arp` i `storm-control 5%` dla OT.',
        addressingMatrix: [
          '`VRF-IT-CORP` (`L3VNI 51001`, `VLAN 3911`): `VLAN 210 ERP-Web`→`L2VNI 10210` (`10.150.10.1/24`), `RT 65150:51001`',
          '`VRF-MES-APP` (`L3VNI 51002`, `VLAN 3912`): `VLAN 220 MES-Core`→`L2VNI 10220` (`10.151.20.1/24`), `VLAN 221 MES-DB`→`L2VNI 10221` (`10.151.21.1/24`)',
          '`VRF-OT-HISTORIAN` (`L3VNI 51003`, `VLAN 3913`): `VLAN 230 Historian`→`L2VNI 10230` (`10.152.30.1/24`), `VLAN 231 PLC-GW`→`L2VNI 10231` (`10.152.31.1/24`)',
          'Styk Border `VRF-lite` ↔ NGFW: `10.159.1.0/31` (`IT`), `10.159.2.0/31` (`MES`), `10.159.3.0/31` (`OT-Hist`), `10.159.4.0/31` (`OT-DMZ`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Audyt `route-target` pod kątem braku cross-importu; (S2) Weryfikacja sesji `VRF-lite` eBGP do NGFW w każdym VRF; (S3) Włączenie `storm-control` i `suppress-arp`; (S4) Test drenażu GIR na `LEAF-02`.\n' +
          '2. Pilotaż i testy akceptacyjne: Przepływ testowy MES→Historian przez `VRF-MES-APP` → NGFW → `VRF-OT-HISTORIAN`; potwierdź w `show bgp vrf VRF-OT-HISTORIAN` tylko trasy OT + trasę NGFW oraz 0 utraconych zapisów przy GIR.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij, jeśli trasa `VRF-IT-CORP` pojawi się w `VRF-OT-HISTORIAN`, NGFW odrzuca ruch asymetryczny lub opóźnienie pollingu MES >5 ms. Wycofanie przez `checkpoint` na Border Leaf; przepinanie bram PLC wymaga postoju linii.\n' +
          '4. Pytania obronne: (a) Dlaczego zabraniać RT-leakingu IT↔OT mimo istnienia ACL? (b) Jak uniknąć asymetrii między `LEAF-BL-01/02` a Active/Standby NGFW? (c) Czemu BFD `250ms×3` zamiast `50ms×3`?'
      }
    }
  );

  // #56: VMware vSphere / Virtualization Cluster EVPN Architecture
  regArch(
    {
      id: 'arch-evpn-virtualization-cluster',
      title: 'Capstone 56: VMware vSphere / Virtualization Cluster EVPN Architecture (vMotion Mobility, Suppress-ARP & Silent Hosts)',
      roleFocus: 'Virtualization & EVPN Architect · Live VM Mobility Sequence, Duplicate MAC Protection, Silent-Host Reachability & NSX/vDS Integration',
      businessDrivers:
        'Design an EVPN-VXLAN fabric (`DC-VIRT-01`, 2 Spines + 8 Leaves) supporting a 48-host ESXi cluster running VMware vSphere vDS + vMotion across 4 racks, where VMs live-migrate dynamically between racks without dropping TCP flows, hitting ARP-suppression blackholes, or triggering false duplicate-MAC freezes.',
      requirements: [
        'vMotion & EVPN Mobility Sequence Engineering: Trace and configure Type-2 MAC/IP sequence increment (`encapsulation vxlan`, `mac-mobility` extended community) as a VM moves from `LEAF-01/02` to `LEAF-05/06`, ensuring fast MAC aging/withdrawal and zero stale L2 forwarding.',
        'ARP Suppression, TCAM Carving & GARP/RARP Handling: Enable `suppress-arp` on VM port-group L2VNIs (`10310–10340`) with `hardware access-list tcam region arp-ether 256`, verifying how ESXi RARP triggers Type-2 updates across remote VTEPs.',
        'Duplicate MAC Detection vs Legitimate vMotion Thresholds: Tune NX-OS `evpn` duplicate-MAC detection (`duplicate-detection max-moves` / `time` vs defaults `5 moves in 180s`) so rapid DRS vMotion rebalancing does not mistakenly freeze a VM MAC as permanently duplicate.',
        'Silent Host & Multi-NIC Teaming (vDS LACP vs Route-Based Originating Port): Compare LACP `mode active` (vPC to ESXi) against vDS active/active independent uplinks (`no port-channel`, independent MACs per pNIC vs `mac-pinning`), plus `arp-refresh` / silent-host probing (`system routing` / probe timers).'
      ],
      constraints: [
        'Zero VMNIC LACP Mismatch: ESXi vDS LACP LAGs must match Nexus vPC `mode active` on `LEAF-01/02`; standard vSwitches without LACP must NOT use `channel-group` on Nexus.',
        'Separate Dedicated vMotion & vSAN L2VNIs: Isolate vMotion (`VLAN 315` `L2VNI 10315`, `mtu 9000` guest / `9216` fabric) from Management/Prod VM traffic.',
        'Simulated Evidence: All vMotion convergence traces, Type-2 sequence increments, and silent-host checks are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'ESXi vDS ↔ Nexus vPC Teaming & EVPN Mobility Architecture Diagram.',
        'VMware L2VNI/L3VNI, `suppress-arp`, TCAM & Duplicate-Detection Tuning Profile.',
        'Live vMotion Canary Test Plan, Abort Triggers & Rollback Boundaries.'
      ],
      gradingRubric: [
        { criterion: 'Live vMotion Type-2 Sequence & Mobility Mechanics', weight: 25, expectation: 'Traces RARP → local Type-2 seq+1 → remote MAC withdrawal accurately.' },
        { criterion: 'ARP Suppression, TCAM & Silent-Host Mitigation', weight: 25, expectation: 'Carves `arp-ether` TCAM, handles GARP/RARP, and addresses silent-host Type-2 /32 timeout gaps.' },
        { criterion: 'vDS LACP vs Port-ID Teaming & Duplicate-MAC Policy', weight: 25, expectation: 'Matches vDS teaming to Nexus vPC correctly and avoids false duplicate-MAC lockouts during DRS storms.' },
        { criterion: 'vMotion Canary Testing, Abort Gates & Defense Q&A', weight: 25, expectation: 'Defines measurable vMotion ping-loss limits, rollback steps, and defends silent-host and vPC choices.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy 2 Spines (`9336C-FX2`) + 8 Leaves (`93180YC-FX3` in 4 vPC pairs) running OSPF Area 0 `/31` + iBGP EVPN (`AS 65160`). Connect each ESXi host via 2×25G SFP28 to its rack vPC pair using vDS LACP `mode active` (`ip-hash` / `src-dst-ip-port`), keeping Management (`VLAN 310`), vMotion (`VLAN 315`, `mtu 9000` VMkernel inside `9216` fabric), and Prod VMs (`VLAN 320–325`) in distinct L2VNIs. Enable `suppress-arp` (`arp-ether 256` carved), verify ESXi transmits RARP on vMotion completion to bump EVPN MAC Mobility sequence `0→1`, and configure ARP/ND stale-host refresh (`ip arp timeout` shorter than MAC aging or `fabric forwarding` gratuitous refresh) so silent passive VMs remain reachable.',
        addressingMatrix: [
          '`VRF-VIRT-PROD` (`L3VNI 52001`, `VLAN 3921`): `VLAN 320 App-VMs`→`L2VNI 10320` (`10.160.20.1/24`), `VLAN 321 DB-VMs`→`L2VNI 10321` (`10.160.21.1/24`)',
          'Underlay/Infra L2VNIs (L2-only or isolated `VRF-INFRA` `L3VNI 52002`): `VLAN 310 ESXi-Mgmt`→`L2VNI 10310` (`10.160.10.1/24`), `VLAN 315 vMotion`→`L2VNI 10315` (`10.160.15.1/24`, `mtu 9000` VMkernel)',
          'Mobility & Duplication Settings: Default `5 moves / 180s` retained for prod; DRS aggressive testing capped to avoid >4 moves/3min; `ip arp timeout 1500` < MAC age `1800s`',
          'vMotion Bandwidth Budget (Simulated): 2×25G LACP per ESXi host allows concurrent 25 Gbps vMotion bursts across racks over 4×100G leaf uplinks without starving prod VMs (QoS DSCP marking).'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Confirm `arp-ether` TCAM allocation across all 8 leaves; (S2) Verify ESXi vDS LACP `P` state on both vPC peers; (S3) Confirm vMotion `mtu 9000` ping with `df-bit` across racks; (S4) Enable `suppress-arp` per VM L2VNI.\n' +
          '2. Pilot & Mobility Tests: Live-vMotion 2 test VMs (`10.160.20.55` active ping, plus 1 silent VM idle >20 min) from `LEAF-01/02` to `LEAF-05/06`; verify `show bgp l2vpn evpn` increments `MAC Mobility:0x1`, old leaf flushes local MAC, and packet loss stays <=1 ICMP echo.\n' +
          '3. Abort & Rollback Limitations: Abort if vMotion triggers `EVPN-DUP-MAC` freeze (`show l2route evpn mac-ip all` frozen), if `suppress-arp` drops silent VM traffic, or if vDS LACP splits. Rollback disables `suppress-arp` per VNI cleanly; vDS LACP-to-Standard-Switch revert requires coordinated ESXi host maintenance mode.\n' +
          '4. Defense Questions: (a) How does EVPN differentiate a legitimate vMotion from a dual-active L2 loop? (b) Why does a silent host break when ARP aging exceeds MAC aging under `suppress-arp`? (c) When would you reject LACP on ESXi hosts in favor of Route Based on Originating Virtual Port?'
      }
    },
    {
      title: 'Проєкт 56: Мережа EVPN для кластера віртуалізації VMware vSphere (міграція vMotion, Suppress-ARP і тихі хости)',
      roleFocus: 'Архітектор віртуалізації та EVPN · Послідовність живої міграції VM, захист від дублювання MAC, тихі хости та інтеграція vDS',
      businessDrivers:
        'Спроєктувати фабрику EVPN-VXLAN (`DC-VIRT-01`, 2 Spine + 8 Leaf) для кластера з 48 хостів ESXi під VMware vSphere vDS + vMotion у 4 стійках, де ВМ вільно мігрують між стійками без обриву TCP-сесій, «чорних дір» ARP-suppression чи хибних блокувань duplicate-MAC.',
      requirements: [
        'Послідовність мобільності vMotion і EVPN: простежити й налаштувати інкремент Type-2 MAC/IP (`mac-mobility` extended community) при переїзді ВМ із `LEAF-01/02` на `LEAF-05/06` зі швидким очищенням старого MAC.',
        'ARP Suppression, нарізка TCAM і GARP/RARP: увімкнути `suppress-arp` на L2VNI порт-груп ВМ (`10310–10340`) з `hardware access-list tcam region arp-ether 256` та перевірити роль RARP від ESXi для оновлення віддалених VTEP.',
        'Пороги Duplicate MAC проти легітимного vMotion: перевірити параметри виявлення дублікатів (`5 переміщень за 180с`), щоб агресивний DRS не заморожував MAC ВМ як петлю.',
        'Тихі хости та тімінг NIC (vDS LACP проти Originating Port): порівняти LACP `mode active` (vPC до ESXi) з незалежними активними аплінками vDS без port-channel і забезпечити досяжність тихих ВМ.'
      ],
      constraints: [
        'Жодної невідповідності LACP на vmnic: LAG vDS ESXi має відповідати `mode active` на Nexus vPC; без LACP на Nexus не можна створювати `channel-group`.',
        'Окремі L2VNI для vMotion і vSAN: ізолювати vMotion (`VLAN 315` `L2VNI 10315`, `mtu 9000` на гостьовому рівні / `9216` у фабриці) від продакшн-трафіку ВМ.',
        'Simulated Evidence: усі траси vMotion, інкременти Type-2 і тести тихих хостів позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Схема інтеграції ESXi vDS ↔ Nexus vPC та мобільності EVPN.',
        'Профіль L2VNI/L3VNI, `suppress-arp`, TCAM і порогів Duplicate-Detection.',
        'План пілотного тесту vMotion, критерії зупинки та межі відкату.'
      ],
      gradingRubric: [
        { criterion: 'Механіка послідовності Type-2 під час живого vMotion', weight: 25, expectation: 'Точно описує ланцюжок RARP → локальний Type-2 seq+1 → відкликання старого MAC.' },
        { criterion: 'ARP Suppression, TCAM і захист тихих хостів', weight: 25, expectation: 'Нарізає `arp-ether` TCAM, враховує GARP/RARP і вирішує проблему старіння записів тихих хостів.' },
        { criterion: 'vDS LACP проти Port-ID і політика Duplicate-MAC', weight: 25, expectation: 'Коректно узгоджує тімінг vDS із Nexus vPC та запобігає хибним блокуванням при DRS.' },
        { criterion: 'Пілот vMotion, критерії зупинки та захист', weight: 25, expectation: 'Визначає допустимі втрати при vMotion, план відкату та аргументує вибір для тихих хостів і vPC.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 2 Spine (`9336C-FX2`) + 8 Leaf (`93180YC-FX3` у 4 парах vPC) на OSPF Area 0 `/31` + iBGP EVPN (`AS 65160`). Підключити хости ESXi 2×25G через vDS LACP `mode active`, розділивши Management (`VLAN 310`), vMotion (`VLAN 315`, `mtu 9000` у `9216` фабриці) і Prod VM (`VLAN 320–325`) у різних L2VNI. Увімкнути `suppress-arp` (`arp-ether 256`), підтвердити RARP при завершенні vMotion для інкременту `MAC Mobility` `0→1` і налаштувати `ip arp timeout 1500` менше за MAC aging `1800s` для тихих ВМ.',
        addressingMatrix: [
          '`VRF-VIRT-PROD` (`L3VNI 52001`, `VLAN 3921`): `VLAN 320 App-VMs`→`L2VNI 10320` (`10.160.20.1/24`), `VLAN 321 DB-VMs`→`L2VNI 10321` (`10.160.21.1/24`)',
          'Інфраструктурні L2VNI (`VRF-INFRA` `L3VNI 52002`): `VLAN 310 ESXi-Mgmt`→`L2VNI 10310` (`10.160.10.1/24`), `VLAN 315 vMotion`→`L2VNI 10315` (`10.160.15.1/24`, `mtu 9000`)',
          'Параметри мобільності: стандартні `5 moves / 180s`, обмеження шквалу DRS, `ip arp timeout 1500` < MAC aging `1800s`',
          'Бюджет vMotion (Simulated): 2×25G LACP на хост забезпечує сплески 25 Гбіт/с між стійками через 4×100G аплінки без голодування робочих ВМ.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Перевірити TCAM `arp-ether` на всіх 8 листах; (S2) Перевірити стан `P` LACP на vPC; (S3) Тест `mtu 9000 df-bit` для vMotion; (S4) Увімкнути `suppress-arp`.\n' +
          '2. Пілот і тести мобільності: Виконати vMotion 2 тестових ВМ (активний пінг і тиха ВМ після 20 хв простою) з `LEAF-01/02` на `LEAF-05/06`; підтвердити `MAC Mobility:0x1` у `show bgp l2vpn evpn` і втрату <=1 ICMP-пакета.\n' +
          '3. Зупинка та обмеження відкату: Зупинити при спрацюванні `EVPN-DUP-MAC` freeze, недоступності тихої ВМ або розпаді vDS LACP. Відключення `suppress-arp` робиться без перезавантаження; відкат LACP на стандартний vSwitch потребує режиму обслуговування хостів ESXi.\n' +
          '4. Питання захисту: (a) Як EVPN відрізняє легітимний vMotion від L2-петлі? (b) Чому тихий хост зникає при більшому ARP-таймауті за MAC aging у режимі `suppress-arp`? (c) Коли варто відмовитися від LACP на користь Port-ID?'
      }
    },
    {
      title: 'Projekt 56: Architektura EVPN dla klastra VMware vSphere (mobilność vMotion, Suppress-ARP i ciche hosty)',
      roleFocus: 'Architekt Wirtualizacji i EVPN · Sekwencja migracji live VM, ochrona przed duplikacją MAC, ciche hosty i integracja vDS',
      businessDrivers:
        'Zaprojektuj fabrykę EVPN-VXLAN (`DC-VIRT-01`, 2 Spine + 8 Leaf) dla klastra 48 hostów ESXi z VMware vSphere vDS + vMotion w 4 szafach, gdzie maszyny wirtualne migrują dynamicznie między szafami bez zrywania sesji TCP, czarnych dziur ARP-suppression i fałszywych blokad duplicate-MAC.',
      requirements: [
        'Sekwencja mobilności vMotion i EVPN: prześledź i skonfiguruj przyrost sekwencji Type-2 MAC/IP (`mac-mobility` extended community) przy migracji VM z `LEAF-01/02` na `LEAF-05/06` wraz z szybkim wycofaniem starego MAC.',
        'ARP Suppression, podział TCAM i obsługa GARP/RARP: włącz `suppress-arp` na L2VNI grup portów VM (`10310–10340`) z `hardware access-list tcam region arp-ether 256` i zweryfikuj, jak RARP z ESXi wyzwala aktualizacje Type-2 na zdalnych VTEP.',
        'Progi Duplicate MAC vs legalny vMotion: zweryfikuj progi wykrywania duplikatów (`5 ruchów w 180s`), aby gwałtowne równoważenie DRS nie zamroziło adresu MAC maszyny VM.',
        'Ciche hosty i teaming NIC (vDS LACP vs Originating Port): porównaj LACP `mode active` (vPC do ESXi) z niezależnymi uplinkami vDS bez port-channel oraz zapewnij osiągalność cichych maszyn VM.'
      ],
      constraints: [
        'Zero niezgodności LACP na vmnic: konfiguracja LAG vDS w ESXi musi odpowiadać `mode active` na Nexus vPC; bez LACP nie wolno tworzyć `channel-group` na Nexusie.',
        'Osobne L2VNI dla vMotion i vSAN: odizoluj vMotion (`VLAN 315` `L2VNI 10315`, `mtu 9000` VMkernel / `9216` w fabryce) od ruchu produkcyjnego VM.',
        'Simulated Evidence: wszystkie ślady vMotion, inkrementy Type-2 i testy cichych hostów są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram integracji ESXi vDS ↔ Nexus vPC oraz mobilności EVPN.',
        'Profil L2VNI/L3VNI, `suppress-arp`, TCAM i strojenia Duplicate-Detection.',
        'Plan testu pilotażowego vMotion, kryteria przerwania i granice wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Mechanika sekwencji Type-2 podczas live vMotion', weight: 25, expectation: 'Precyzyjnie opisuje łańcuch RARP → lokalny Type-2 seq+1 → wycofanie starego MAC.' },
        { criterion: 'ARP Suppression, TCAM i mitygacja cichych hostów', weight: 25, expectation: 'Wydziela TCAM `arp-ether`, uwzględnia GARP/RARP i rozwiązuje problem wygasania cichych hostów.' },
        { criterion: 'vDS LACP vs Port-ID oraz polityka Duplicate-MAC', weight: 25, expectation: 'Dopasowuje teaming vDS do Nexus vPC i zapobiega fałszywym blokadom przy burzach DRS.' },
        { criterion: 'Testy pilotażowe vMotion, progi przerwania i obrona', weight: 25, expectation: 'Określa dopuszczalną utratę pakietów, wycofanie i broni decyzji dot. cichych hostów oraz vPC.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 2 Spine (`9336C-FX2`) + 8 Leaf (`93180YC-FX3` w 4 parach vPC) z OSPF Area 0 `/31` + iBGP EVPN (`AS 65160`). Podłącz hosty ESXi 2×25G przez vDS LACP `mode active`, rozdzielając Management (`VLAN 310`), vMotion (`VLAN 315`, `mtu 9000` w fabryce `9216`) i Prod VM (`VLAN 320–325`) do osobnych L2VNI. Włącz `suppress-arp` (`arp-ether 256`), potwierdź wysyłkę RARP po vMotion dla przyrostu `MAC Mobility` `0→1` oraz ustaw `ip arp timeout 1500` krótszy niż MAC aging `1800s` dla cichych VM.',
        addressingMatrix: [
          '`VRF-VIRT-PROD` (`L3VNI 52001`, `VLAN 3921`): `VLAN 320 App-VMs`→`L2VNI 10320` (`10.160.20.1/24`), `VLAN 321 DB-VMs`→`L2VNI 10321` (`10.160.21.1/24`)',
          'Infrastrukturalne L2VNI (`VRF-INFRA` `L3VNI 52002`): `VLAN 310 ESXi-Mgmt`→`L2VNI 10310` (`10.160.10.1/24`), `VLAN 315 vMotion`→`L2VNI 10315` (`10.160.15.1/24`, `mtu 9000`)',
          'Ustawienia mobilności: domyślne `5 moves / 180s`, limit agresji DRS, `ip arp timeout 1500` < MAC aging `1800s`',
          'Budżet pasma vMotion (Simulated): 2×25G LACP na host ESXi obsługuje równoległe skoki 25 Gb/s między szafami przez 4×100G uplinki bez głodzenia VM produkcyjnych.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Potwierdź TCAM `arp-ether` na wszystkich 8 leafach; (S2) Sprawdź stan `P` LACP na vPC; (S3) Test `mtu 9000 df-bit` dla vMotion; (S4) Włącz `suppress-arp`.\n' +
          '2. Pilotaż i testy mobilności: Przeprowadź vMotion 2 testowych VM (aktywny ping oraz cicha VM po 20 min bezczynności) z `LEAF-01/02` na `LEAF-05/06`; potwierdź `MAC Mobility:0x1` w `show bgp l2vpn evpn` i stratę <=1 pakietu ICMP.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij przy zamrożeniu `EVPN-DUP-MAC`, zaniku ruchu cichej VM lub rozpadzie vDS LACP. Wyłączenie `suppress-arp` działa bez restartu; wycofanie LACP na standardowy vSwitch wymaga trybu serwisowego hostów ESXi.\n' +
          '4. Pytania obronne: (a) Jak EVPN odróżnia legalny vMotion od pętli L2? (b) Dlaczego cichy host znika, gdy timeout ARP przewyższa MAC aging przy `suppress-arp`? (c) Kiedy zrezygnować z LACP na rzecz Port-ID?'
      }
    }
  );

  // #57: Shared Services EVPN Architecture
  regArch(
    {
      id: 'arch-evpn-shared-services',
      title: 'Capstone 57: Shared Services EVPN Architecture (AD/DNS/Backup via RT Route-Leaking vs External Fusion Router)',
      roleFocus: 'EVPN Control-Plane & Services Architect · VRF Route-Leaking Mechanics, Overlapping IP Constraints & Fusion Firewall Trade-Offs',
      businessDrivers:
        'Design shared-services connectivity (`Active Directory`, `DNS/NTP`, `SIEM`, and `Enterprise Backup`) in a 10-VRF EVPN-VXLAN fabric (`DC-SHR-01`), ensuring isolated tenant/app VRFs reach centralized infrastructure without lateral tenant-to-tenant communication.',
      requirements: [
        'BGP RT Route-Leaking vs External Fusion Router/Firewall Trade-Off: Compare native NX-OS `vrf context` RT import/export leaking (`import`/`export` route-maps + `advertise l2vpn evpn`) against hair-pinning through an external Border Fusion Router or NGFW; justify native RT leaking for non-overlapping enterprise VRFs (`SIEM/DNS/Backup`) while keeping untrusted VRFs on external NGFW.',
        'Hub-and-Spoke RT Policy Engineering: Build strict Hub (`VRF-SHARED`, `L3VNI 53000`, `RT 65170:53000`) ↔ Spoke (`VRF-FINANCE`, `VRF-HR`, `VRF-ENG`) route-target filters using prefix-lists/route-maps so Spoke VRFs import ONLY `10.170.0.0/22` (Shared Services) and NEVER re-advertise or transit Spoke-to-Spoke traffic.',
        'Control-Plane & Data-Plane Mechanics of Leaked EVPN Type-5 Routes: Explain why `L3VNI` symmetric IRB swaps VNI labels correctly when `VRF-FINANCE` (`L3VNI 53001`) imports a Type-5 prefix originally exported by `VRF-SHARED` (`L3VNI 53000`), and verify the exact RMAC/L3VNI rewrite on ingress/egress VTEPs.',
        'Overlapping-IP Guardrail & Staged Deployment: Enforce non-overlapping `10.170.0.0/22` addressing for Shared Services and prohibit RT leaking for any VRF with overlapping customer subnets.'
      ],
      constraints: [
        'Zero Spoke-to-Spoke Transit: `VRF-FINANCE` must never learn `VRF-HR` prefixes via `VRF-SHARED` (Hub-and-Spoke import maps strictly enforced).',
        'No Overlapping Subnets in Shared-Leaked VRFs: Any tenant with overlapping RFC 1918 ranges must use NAT at an external fusion firewall instead of native RT leaking.',
        'Simulated Evidence: All BGP VPNv4/EVPN import tables, Type-5 RMAC bindings, and isolation pings are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Hub-and-Spoke RT Route-Leaking vs External Fusion Decision Matrix.',
        'Route-Target, Prefix-List & Route-Map Policy Specification (`VRF-SHARED` + 3 Spoke VRFs).',
        'Rollout Sequence, Cross-Spoke Isolation Test, Abort Criteria & Rollback Scope.'
      ],
      gradingRubric: [
        { criterion: 'RT Route-Leaking vs External Fusion Architecture Rationale', weight: 25, expectation: 'Distinguishes when wire-speed RT leaking is safe (non-overlapping infra) vs when external NGFW/NAT fusion is mandatory.' },
        { criterion: 'Hub-and-Spoke RT & Route-Map Precision', weight: 25, expectation: 'Applies `import`/`export` route-maps + prefix-lists so Spokes receive only Shared prefixes with zero Spoke↔Spoke leak.' },
        { criterion: 'EVPN Type-5 L3VNI & RMAC Forwarding Accuracy', weight: 25, expectation: 'Explains how ingress leaf encapsulates with egress VTEP `L3VNI 53000` + RMAC from imported Type-5 route.' },
        { criterion: 'Isolation Testing, Abort Thresholds & Defense Q&A', weight: 25, expectation: 'Includes cross-spoke negative tests, route-map abort gates, and sharp defense of overlapping-IP limits.' }
      ],
      referenceSolution: {
        hldSummary:
          'Implement native EVPN Hub-and-Spoke RT route-leaking on a 2-Spine / 6-Leaf NX-OS fabric (`AS 65170`) for non-overlapping enterprise VRFs (`VRF-FINANCE` `L3VNI 53001`, `VRF-HR` `L3VNI 53002`, `VRF-ENG` `L3VNI 53003`) accessing `VRF-SHARED` (`10.170.0.0/22`, `L3VNI 53000`). On every leaf hosting `VRF-SHARED`, export `RT 65170:53000` and import Spoke RTs filtered through `RM-ALLOW-SPOKES` (matching only `10.171.0.0/16`, `10.172.0.0/16`, `10.173.0.0/16`). On Spoke VRFs, import `RT 65170:53000` filtered through `RM-ONLY-SHARED` (`10.170.0.0/22` le 24) and export their own RT (`65170:53001–53003`) without exporting imported routes—guaranteeing zero Spoke-to-Spoke reachability while achieving line-rate Symmetric IRB (`L3VNI 53000` encapsulation toward Shared Services VTEP). Isolate untrusted external/overlapping tenants via Border NGFW fusion.',
        addressingMatrix: [
          '`VRF-SHARED` (`L3VNI 53000`, `RT 65170:53000`): `10.170.0.0/24` (AD/DNS), `10.170.1.0/24` (SIEM/NTP), `10.170.2.0/24` (Backup Media Servers)',
          '`VRF-FINANCE` (`L3VNI 53001`, `RT 65170:53001`): `10.171.10.0/24` (imports `10.170.0.0/22` via `RM-ONLY-SHARED`)',
          '`VRF-HR` (`L3VNI 53002`, `RT 65170:53002`): `10.172.10.0/24` (imports `10.170.0.0/22` via `RM-ONLY-SHARED`)',
          '`VRF-ENG` (`L3VNI 53003`, `RT 65170:53003`): `10.173.10.0/24` (imports `10.170.0.0/22` via `RM-ONLY-SHARED`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Verify disjoint IP blocks across all 4 VRFs in IPAM; (S2) Apply `RM-ONLY-SHARED` and `RM-ALLOW-SPOKES` before adding `route-target import` statements; (S3) Enable `VRF-SHARED` ↔ `VRF-FINANCE` canary leak first; (S4) Expand to `VRF-HR` and `VRF-ENG`.\n' +
          '2. Pilot & Negative Isolation Tests: From `VRF-FINANCE` (`10.171.10.10`), confirm DNS/AD reachability to `10.170.0.10`, verify `show ip route vrf VRF-FINANCE` displays `10.170.0.0/22` with `L3VNI 53000` / Shared VTEP RMAC, and verify `ping vrf VRF-FINANCE 10.172.10.10` fails with 0 `10.172.0.0/16` routes present.\n' +
          '3. Abort & Rollback Limitations: Abort immediately if any Spoke VRF learns another Spoke prefix (`10.172.x.x` inside `VRF-FINANCE`) or if backup throughput saturates Border NGFW inadvertently. Rollback removes `route-target import` lines cleanly per VRF without dropping intra-VRF traffic; migrating to NAT/NGFW later requires policy re-routing.\n' +
          '4. Defense Questions: (a) Why must `route-map` filters be attached BEFORE `route-target import`? (b) Which L3VNI is stamped into the VXLAN header when a `VRF-FINANCE` host sends traffic to `VRF-SHARED`? (c) Why does native RT leaking break for overlapping tenant IP addresses?'
      }
    },
    {
      title: 'Проєкт 57: Архітектура спільних сервісів EVPN (AD/DNS/Backup через RT Route-Leaking проти зовнішнього Fusion-маршрутизатора)',
      roleFocus: 'Архітектор площини керування EVPN і сервісів · Механіка VRF Route-Leaking, обмеження перетинних IP та компроміси Fusion-фаєрвола',
      businessDrivers:
        'Спроєктувати доступ до спільних сервісів (`Active Directory`, `DNS/NTP`, `SIEM`, `Enterprise Backup`) у фабриці EVPN-VXLAN з 10 VRF (`DC-SHR-01`), щоб ізольовані VRF отримували центральну інфраструктуру без горизонтального звʼязку між собою.',
      requirements: [
        'Порівняння BGP RT Route-Leaking і зовнішнього Fusion-маршрутизатора/NGFW: порівняти локальний імпорт/експорт RT у `vrf context` NX-OS із прогоном трафіку через зовнішній маршрутизатор або NGFW; обґрунтувати нативний RT-лікінг для неперетинних корпоративних VRF і залишити недовірені VRF за зовнішнім NGFW.',
        'Політика Hub-and-Spoke RT: побудувати жорсткі фільтри `route-target` (`route-map` + `prefix-list`) між Hub (`VRF-SHARED`, `L3VNI 53000`) і Spoke (`VRF-FINANCE`, `VRF-HR`, `VRF-ENG`), щоб Spoke імпортували ЛИШЕ `10.170.0.0/22` і не переоголошували маршрути інших Spoke.',
        'Механіка Type-5 для злитих (leaked) маршрутів: пояснити, як Symmetric IRB коректно підставляє `L3VNI 53000` та RMAC вихідного VTEP при доступі з `VRF-FINANCE` (`L3VNI 53001`) до `VRF-SHARED`.',
        'Запобіжник від перетинних IP і поетапний запуск: закріпити унікальність `10.170.0.0/22` та заборонити RT-лікінг для VRF із однаковими підмережами.'
      ],
      constraints: [
        'Нульовий транзит Spoke↔Spoke: `VRF-FINANCE` не повинен бачити префікси `VRF-HR` через `VRF-SHARED`.',
        'Жодних перетинних підмереж у VRF на RT-лікінгу: орендарі з однаковими RFC 1918 повинні проходити через NAT на зовнішньому фаєрволі.',
        'Simulated Evidence: усі таблиці імпорту BGP EVPN, привʼязки RMAC Type-5 і тести ізоляції є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця вибору Hub-and-Spoke RT Route-Leaking проти зовнішнього Fusion.',
        'Специфікація RT, `prefix-list` і `route-map` (`VRF-SHARED` + 3 Spoke VRF).',
        'Послідовність запуску, тест ізоляції Spoke↔Spoke, критерії зупинки та межі відкату.'
      ],
      gradingRubric: [
        { criterion: 'Аргументація RT Route-Leaking проти зовнішнього Fusion', weight: 25, expectation: 'Розрізняє випадки безпечного RT-лікінгу на швидкості лінії та обовʼязкового зовнішнього NGFW/NAT.' },
        { criterion: 'Точність Hub-and-Spoke RT і Route-Map', weight: 25, expectation: 'Застосовує `import`/`export` route-map + prefix-list так, що Spoke бачать лише Shared-префікси без витоку Spoke↔Spoke.' },
        { criterion: 'Розуміння Type-5 L3VNI та RMAC при лікінгу', weight: 25, expectation: 'Пояснює інкапсуляцію з `L3VNI 53000` і RMAC вихідного VTEP на підставі імпортованого Type-5.' },
        { criterion: 'Тести ізоляції, пороги зупинки та захист', weight: 25, expectation: 'Включає негативні тести між Spoke, запобіжники route-map і захист обмежень перетинних IP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Реалізувати нативний EVPN Hub-and-Spoke RT route-leaking на фабриці 2 Spine / 6 Leaf (`AS 65170`) для неперетинних корпоративних VRF (`VRF-FINANCE` `53001`, `VRF-HR` `53002`, `VRF-ENG` `53003`), що звертаються до `VRF-SHARED` (`10.170.0.0/22`, `L3VNI 53000`). У `VRF-SHARED` експортувати `RT 65170:53000` і імпортувати RT Spoke-ів крізь `RM-ALLOW-SPOKES`; у Spoke VRF імпортувати `RT 65170:53000` лише через `RM-ONLY-SHARED` (`10.170.0.0/22` le 24). Це дає лінійну швидкість Symmetric IRB (`L3VNI 53000`) без транзиту Spoke↔Spoke.',
        addressingMatrix: [
          '`VRF-SHARED` (`L3VNI 53000`, `RT 65170:53000`): `10.170.0.0/24` (AD/DNS), `10.170.1.0/24` (SIEM/NTP), `10.170.2.0/24` (Сервери резервного копіювання)',
          '`VRF-FINANCE` (`L3VNI 53001`, `RT 65170:53001`): `10.171.10.0/24` (імпорт `10.170.0.0/22` через `RM-ONLY-SHARED`)',
          '`VRF-HR` (`L3VNI 53002`, `RT 65170:53002`): `10.172.10.0/24` (імпорт `10.170.0.0/22` через `RM-ONLY-SHARED`)',
          '`VRF-ENG` (`L3VNI 53003`, `RT 65170:53003`): `10.173.10.0/24` (імпорт `10.170.0.0/22` через `RM-ONLY-SHARED`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Перевірити в IPAM відсутність перетину IP між 4 VRF; (S2) Створити `RM-ONLY-SHARED` і `RM-ALLOW-SPOKES` до додавання `route-target import`; (S3) Провести пілот на `VRF-FINANCE`; (S4) Підключити `VRF-HR` та `VRF-ENG`.\n' +
          '2. Пілот і негативні тести: Із `VRF-FINANCE` (`10.171.10.10`) перевірити AD/DNS `10.170.0.10`, пересвідчитися у `L3VNI 53000` в `show ip route vrf VRF-FINANCE` і підтвердити недоступність `10.172.10.10` (`VRF-HR`).\n' +
          '3. Зупинка та обмеження відкату: Зупинити негайно, якщо у `VRF-FINANCE` зʼявляється префікс іншого Spoke (`10.172.x.x`). Відкат прибирає `route-target import` без переривання внутрішнього трафіку VRF.\n' +
          '4. Питання захисту: (a) Чому `route-map` привʼязується ДО команди `route-target import`? (b) Який L3VNI ставиться у VXLAN-заголовок при русі пакета з `VRF-FINANCE` до `VRF-SHARED`? (c) Чому нативний RT-лікінг не працює для перетинних адрес орендарів?'
      }
    },
    {
      title: 'Projekt 57: Architektura Usług Wspólnych EVPN (AD/DNS/Backup przez RT Route-Leaking vs zewnętrzny Fusion Router)',
      roleFocus: 'Architekt Control-Plane EVPN i Usług · Mechanika VRF Route-Leaking, ograniczenia kolizji IP oraz kompromisy Fusion Firewall',
      businessDrivers:
        'Zaprojektuj dostęp do usług wspólnych (`Active Directory`, `DNS/NTP`, `SIEM`, `Enterprise Backup`) w fabryce EVPN-VXLAN z 10 VRF (`DC-SHR-01`), zapewniając izolowanym VRF łączność z infrastrukturą centralną bez ruchu bocznego między sobą.',
      requirements: [
        'Porównanie BGP RT Route-Leaking z zewnętrznym Fusion Routerem/NGFW: zestaw natywny import/eksport RT w `vrf context` NX-OS z przejściem przez zewnętrzny router Fusion lub NGFW; uzasadnij natywny RT leaking dla niekolizyjnych VRF korporacyjnych, utrzymując VRF niezaufane na zewnętrznym NGFW.',
        'Polityka Hub-and-Spoke RT: zbuduj ścisłe filtry `route-target` (`route-map` + `prefix-list`) między Hub (`VRF-SHARED`, `L3VNI 53000`) a Spoke (`VRF-FINANCE`, `VRF-HR`, `VRF-ENG`), aby Spoke importowały WYŁĄCZNIE `10.170.0.0/22` bez tranzytu między sobą.',
        'Mechanika Type-5 dla wyciekających tras: wyjaśnij, jak Symmetric IRB poprawnie podstawia `L3VNI 53000` i RMAC docelowego VTEP przy ruchu z `VRF-FINANCE` (`L3VNI 53001`) do `VRF-SHARED`.',
        'Zabezpieczenie przed kolizją IP i etapowanie: wymuś rozłączną adresację `10.170.0.0/22` i zakaż RT leakingu dla VRF z nakładającymi się podsieciami.'
      ],
      constraints: [
        'Zero tranzytu Spoke↔Spoke: `VRF-FINANCE` nie może nigdy nauczyć się prefiksów `VRF-HR` przez `VRF-SHARED`.',
        'Brak nakładających się podsieci w VRF z RT leakingiem: najemcy z kolizyjnym RFC 1918 muszą używać NAT na zewnętrznej zaporze Fusion.',
        'Simulated Evidence: wszystkie tabele importu BGP EVPN, powiązania RMAC Type-5 oraz testy izolacji są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz decyzji Hub-and-Spoke RT Route-Leaking vs zewnętrzny Fusion.',
        'Specyfikacja Route-Target, `prefix-list` i `route-map` (`VRF-SHARED` + 3 Spoke VRF).',
        'Sekwencja wdrożenia, test izolacji Spoke↔Spoke, kryteria przerwania i zakres wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Uzasadnienie RT Route-Leaking vs zewnętrzny Fusion', weight: 25, expectation: 'Rozróżnia, kiedy bezpieczny jest RT leaking z pełną prędkością łącza, a kiedy wymagany jest zewnętrzny NGFW/NAT.' },
        { criterion: 'Precyzja polityk Hub-and-Spoke RT i Route-Map', weight: 25, expectation: 'Stosuje `import`/`export` route-map + prefix-list, aby Spoke odbierały wyłącznie prefiksy Shared bez wycieku Spoke↔Spoke.' },
        { criterion: 'Zrozumienie Type-5 L3VNI i RMAC przy leakingu', weight: 25, expectation: 'Wyjaśnia enkapsulację z `L3VNI 53000` i RMAC wyjściowego VTEP na bazie zaimportowanej trasy Type-5.' },
        { criterion: 'Testy izolacji, progi przerwania i obrona', weight: 25, expectation: 'Zawiera negatywne testy między Spoke, bramki route-map i obronę ograniczeń dla kolizyjnych IP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż natywny EVPN Hub-and-Spoke RT route-leaking w fabryce 2 Spine / 6 Leaf (`AS 65170`) dla niekolizyjnych VRF (`VRF-FINANCE` `53001`, `VRF-HR` `53002`, `VRF-ENG` `53003`) sięgających do `VRF-SHARED` (`10.170.0.0/22`, `L3VNI 53000`). Na `VRF-SHARED` eksportuj `RT 65170:53000` i importuj RT Spoke-ów przez `RM-ALLOW-SPOKES`; na Spoke VRF importuj `RT 65170:53000` wyłącznie przez `RM-ONLY-SHARED` (`10.170.0.0/22` le 24). Daje to prędkość liniową Symmetric IRB (`L3VNI 53000`) bez tranzytu Spoke↔Spoke.',
        addressingMatrix: [
          '`VRF-SHARED` (`L3VNI 53000`, `RT 65170:53000`): `10.170.0.0/24` (AD/DNS), `10.170.1.0/24` (SIEM/NTP), `10.170.2.0/24` (Serwery Backup)',
          '`VRF-FINANCE` (`L3VNI 53001`, `RT 65170:53001`): `10.171.10.0/24` (import `10.170.0.0/22` przez `RM-ONLY-SHARED`)',
          '`VRF-HR` (`L3VNI 53002`, `RT 65170:53002`): `10.172.10.0/24` (import `10.170.0.0/22` przez `RM-ONLY-SHARED`)',
          '`VRF-ENG` (`L3VNI 53003`, `RT 65170:53003`): `10.173.10.0/24` (import `10.170.0.0/22` przez `RM-ONLY-SHARED`)'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Zweryfikuj w IPAM rozłączność IP między 4 VRF; (S2) Skonfiguruj `RM-ONLY-SHARED` i `RM-ALLOW-SPOKES` przed dodaniem `route-target import`; (S3) Uruchom pilotaż dla `VRF-FINANCE`; (S4) Rozszerz na `VRF-HR` i `VRF-ENG`.\n' +
          '2. Pilotaż i testy negatywne: Z `VRF-FINANCE` (`10.171.10.10`) potwierdź łączność AD/DNS `10.170.0.10`, sprawdź `L3VNI 53000` w `show ip route vrf VRF-FINANCE` i potwierdź brak osiągalności `10.172.10.10` (`VRF-HR`).\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij natychmiast, jeśli Spoke otrzyma prefiks innego Spoke (`10.172.x.x`). Wycofanie usuwa `route-target import` per VRF bez wpływu na ruch wewnątrz VRF.\n' +
          '4. Pytania obronne: (a) Dlaczego filtry `route-map` podpinamy PRZED `route-target import`? (b) Który L3VNI trafia do nagłówka VXLAN przy ruchu z `VRF-FINANCE` do `VRF-SHARED`? (c) Czemu natywny RT leaking zawodzi przy nakładających się adresach najemców?'
      }
    }
  );

  // #58: Internet & stateful NGFW cluster Border Leaf integration
  regArch(
    {
      id: 'arch-evpn-inet-firewall',
      title: 'Capstone 58: Internet & Stateful NGFW Cluster Border Leaf Integration (VRF-Lite vs Border Spine, ECMP Symmetry & Return Path)',
      roleFocus: 'Perimeter & EVPN Border Architect · Border Leaf Placement, Active/Standby vs Active/Active NGFW Symmetry & Type-5 Origination',
      businessDrivers:
        'Integrate a dual-ISP Internet edge and a stateful Active/Standby NGFW cluster into a 2-Spine / 10-Leaf EVPN-VXLAN fabric (`DC-EXT-01`), terminating `VRF-CORP`, `VRF-DMZ`, and `VRF-GUEST` without routing external traffic through Spine control-plane nodes or breaking stateful firewall session symmetry.',
      requirements: [
        'Border Leaf vs Border Spine Placement Rationale: Contrast dedicated `LEAF-BL-01/02` (`93180YC-FX3` vPC pair) against attaching NGFWs directly to `SPINE-01/02`; justify Border Leaves to protect Spine CPU/TCAM, keep Spine pure transit/RR, and support `VRF-lite` + vPC port-channels cleanly.',
        'VRF-Lite eBGP Handoff & EVPN Type-5 Origination: Configure per-VRF `802.1Q` sub-interfaces (or dedicated routed sub-interfaces `Eth1/47.x` + vPC transit VLANs carefully isolated from peer-link transit loops) running eBGP + BFD between `LEAF-BL-01/02` and NGFW, redistributing/originating `0.0.0.0/0` into EVPN Type-5 (`L3VNI`) via `advertise l2vpn evpn`.',
        'Stateful NGFW Symmetry & Return-Path Determinism: Solve the classic Border Leaf asymmetric return-path trap when `LEAF-BL-01` and `LEAF-BL-02` both advertise Type-5 `0.0.0.0/0` (ECMP from server leaves) to an Active/Standby NGFW cluster vs Active/Active firewall without state sync—preventing peer-link trombone or firewall state drops.',
        'Failover, Prechecks, Pilot & Rollback Gates: Test Active NGFW failover and single Border Leaf reload while holding TCP state intact.'
      ],
      constraints: [
        'Never Attach Firewalls to Spines: Spines carry zero external VRFs, zero `nve1`, and zero firewall peering.',
        'Zero Stateful Firewall Asymmetric Drop: Inbound and outbound packets of a TCP flow must hit the Active NGFW unit cleanly (or symmetric vPC L3 transit without peer-link loops).',
        'Simulated Evidence: All BGP Type-5 path selections, NGFW failover timings, and symmetry captures are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Border Leaf ↔ NGFW ↔ Dual-ISP Edge HLD & Traffic Flow Diagram.',
        'Per-VRF `VRF-lite` Sub-Interface, eBGP ASN, Type-5 Origination & Symmetry Matrix.',
        'Border Cutover Sequence, Pilot DMZ Validation, Abort Thresholds & Rollback Limits.'
      ],
      gradingRubric: [
        { criterion: 'Border Leaf vs Border Spine Engineering Defense', weight: 25, expectation: 'Protects Spine purity/scale and justifies dedicated Border Leaves for external VRF termination.' },
        { criterion: 'VRF-Lite eBGP & EVPN Type-5 (`0.0.0.0/0`) Origination', weight: 25, expectation: 'Properly originates external routes as Type-5 inside each VRF without leaking `VRF-DMZ` into `VRF-CORP`.' },
        { criterion: 'ECMP & Stateful NGFW Symmetry Enforcement', weight: 25, expectation: 'Prevents Border Leaf ECMP from splitting flows across Active/Standby NGFW paths or looping over vPC peer-link.' },
        { criterion: 'Staged Cutover, Abort Gates & Defense Q&A', weight: 25, expectation: 'Specifies canary `VRF-GUEST` rollout, failover checks, abort criteria, and rollback constraints.' }
      ],
      referenceSolution: {
        hldSummary:
          'Add dedicated Border Leaves `LEAF-BL-01/02` (`AS 65180` / iBGP EVPN clients of `SPINE-01/02`) rather than Border Spines so Spines stay stateless IP transit + RR. Connect `LEAF-BL-01/02` to an Active/Standby HA NGFW pair using L3 routed `no switchport` sub-interfaces (`Eth1/48.101` for `VRF-CORP`, `.102` for `VRF-DMZ`, `.103` for `VRF-GUEST`) rather than routing over vPC SVIs (avoiding Nexus vPC L3 transit caveats). Because the NGFW cluster is Active/Standby using a single active HA MAC/IP per sub-interface, connect NGFW HA ports via vPC to `LEAF-BL-01/02` or use `no switchport` L3 P2P links where only the Active NGFW holds the peering IP—meaning both `LEAF-BL-01` and `LEAF-BL-02` reach the SAME Active NGFW unit (preserving 100% stateful symmetry while still allowing server leaves to ECMP across both Border Leaves!). Originate `0.0.0.0/0` into EVPN Type-5 per VRF via `bgp` `address-family ipv4 unicast` + `advertise l2vpn evpn`.',
        addressingMatrix: [
          '`VRF-CORP` (`L3VNI 54001`): `LEAF-BL-01`↔Active NGFW `10.180.1.0/30` (`.1` BL1, `.2` BL2, `.3` NGFW HA VIP; or P2P `/31` to Active NGFW VIP `10.180.1.0/31` + `10.180.1.2/31`)',
          '`VRF-DMZ` (`L3VNI 54002`, `VLAN 410`): `10.181.10.0/24` (Public-facing VIPs behind NGFW NAT); Border `VRF-lite` `10.180.2.0/30`',
          '`VRF-GUEST` (`L3VNI 54003`, `VLAN 420`): `10.182.20.0/24`; Border `VRF-lite` `10.180.3.0/30`',
          'Return-Path Symmetry Check (Simulated): Server Leaf ECMP hashes flows across `LEAF-BL-01` and `LEAF-BL-02`; both forward to the Active NGFW node, and return packets from Active NGFW enter either Border Leaf to reach `L3VNI` destinations symmetrically.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Verify Spine RRs reflect Type-5 routes without altering next-hop; (S2) Bring up `VRF-GUEST` canary `VRF-lite` eBGP + `advertise l2vpn evpn`; (S3) Confirm Type-5 `0.0.0.0/0` appears on Server Leaves with ECMP to both `LEAF-BL-01` and `LEAF-BL-02`; (S4) Cut over `VRF-DMZ` and `VRF-CORP`.\n' +
          '2. Pilot & Failover Acceptance: Sustain an active HTTPS download from `VRF-DMZ` while triggering NGFW Active→Standby failover AND rebooting `LEAF-BL-01`; verify <1s interruption and 0 TCP SYN/ACK asymmetric drops on NGFW logs.\n' +
          '3. Abort & Rollback Limitations: Abort if `show bgp l2vpn evpn` lacks ECMP Type-5 next-hops, if NGFW logs `tcp-non-syn` drops during dual-Border-Leaf ECMP, or if ISP BGP flaps. Rollback shuts Border `VRF-lite` sub-interfaces to restore legacy core GW; active NAT translations on NGFW clear during physical recabling.\n' +
          '4. Defense Questions: (a) Why do Border Spines hurt reliability compared to Border Leaves? (b) Why does an Active/Active NGFW cluster without state sync break behind two Border Leaves? (c) Why prefer `no switchport` L3 links over routing across a vPC SVI to the firewall?'
      }
    },
    {
      title: 'Проєкт 58: Інтеграція Інтернету та кластера NGFW через Border Leaf (VRF-Lite проти Border Spine, симетрія ECMP)',
      roleFocus: 'Архітектор периметра та EVPN Border · Розміщення Border Leaf, симетрія Active/Standby проти Active/Active NGFW і генерація Type-5',
      businessDrivers:
        'Інтегрувати двоканальний вихід в Інтернет і кластер stateful NGFW (Active/Standby) у фабрику EVPN-VXLAN 2-Spine / 10-Leaf (`DC-EXT-01`) для обслуговування `VRF-CORP`, `VRF-DMZ` і `VRF-GUEST` без перевантаження Spine і без порушення симетрії сесій NGFW.',
      requirements: [
        'Порівняння Border Leaf і Border Spine: зіставити виділену пару `LEAF-BL-01/02` (`93180YC-FX3` vPC) із підключенням NGFW до `SPINE-01/02`; обґрунтувати Border Leaf для захисту CPU/TCAM Spine та чистої підтримки `VRF-lite`.',
        'Стик VRF-Lite eBGP і генерація EVPN Type-5: налаштувати по-VRF підінтерфейси (`Eth1/48.x`) з eBGP + BFD між `LEAF-BL-01/02` і NGFW, оголосивши `0.0.0.0/0` у Type-5 (`L3VNI`) через `advertise l2vpn evpn`.',
        'Симетрія Stateful NGFW і детермінований зворотний шлях: вирішити пастку асиметрії, коли `LEAF-BL-01` і `LEAF-BL-02` обидва оголошують `0.0.0.0/0` по ECMP на серверні листи, не допускаючи розщеплення сесій чи петель через vPC peer-link.',
        'Відмовостійкість, передперевірки, пілот і відкат: перевірити перемикання Active NGFW і перезавантаження одного Border Leaf без розриву TCP.'
      ],
      constraints: [
        'Жодних фаєрволів на Spine: комутатори Spine не містять зовнішніх VRF, `nve1` чи сесій до NGFW.',
        'Нульові асиметричні дропи NGFW: прямий і зворотний потоки TCP повинні потрапляти на активний вузол NGFW.',
        'Simulated Evidence: усі вибори маршрутів Type-5, часи failover NGFW і перевірки симетрії є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'HLD-схема Border Leaf ↔ NGFW ↔ Dual-ISP і матриця потоків трафіку.',
        'Матриця `VRF-lite`, ASN eBGP, генерації Type-5 і забезпечення симетрії.',
        'Послідовність перемикання периметра, пілот DMZ, пороги зупинки та межі відкату.'
      ],
      gradingRubric: [
        { criterion: 'Обґрунтування Border Leaf проти Border Spine', weight: 25, expectation: 'Захищає чистоту/масштаб Spine і аргументує виділені Border Leaf для зовнішніх VRF.' },
        { criterion: 'VRF-Lite eBGP і генерація EVPN Type-5 (`0.0.0.0/0`)', weight: 25, expectation: 'Коректно генерує зовнішні маршрути Type-5 у кожному VRF без змішування `VRF-DMZ` і `VRF-CORP`.' },
        { criterion: 'Дотримання ECMP і симетрії Stateful NGFW', weight: 25, expectation: 'Запобігає розщепленню потоків на NGFW і петлям через vPC peer-link при ECMP із двох Border Leaf.' },
        { criterion: 'Поетапне перемикання, зупинка та захист', weight: 25, expectation: 'Описує пілот `VRF-GUEST`, перевірки перемикання, критерії зупинки та обмеження відкату.' }
      ],
      referenceSolution: {
        hldSummary:
          'Використати виділені Border Leaf `LEAF-BL-01/02` замість Border Spine, щоб Spine залишалися легким IP-транзитом і RR. Підключити `LEAF-BL-01/02` до Active/Standby NGFW через L3 підінтерфейси `no switchport` (`Eth1/48.101–103` для `VRF-CORP`, `VRF-DMZ`, `VRF-GUEST`), уникаючи маршрутизації через vPC SVI. Оскільки активний NGFW один тримає HA VIP, обидва Border Leaf шлють ECMP-трафік на той самий активний вузол, зберігаючи 100% симетрію сесій, а `advertise l2vpn evpn` оголошує `0.0.0.0/0` як Type-5 у кожен VRF.',
        addressingMatrix: [
          '`VRF-CORP` (`L3VNI 54001`): `LEAF-BL-01/02` ↔ NGFW HA VIP `10.180.1.0/30` (`.1` BL1, `.2` BL2, `.3` NGFW VIP)',
          '`VRF-DMZ` (`L3VNI 54002`, `VLAN 410`): `10.181.10.0/24`; стик `VRF-lite` `10.180.2.0/30`',
          '`VRF-GUEST` (`L3VNI 54003`, `VLAN 420`): `10.182.20.0/24`; стик `VRF-lite` `10.180.3.0/30`',
          'Перевірка симетрії (Simulated): Серверні листи балансують ECMP між `LEAF-BL-01` і `LEAF-BL-02`, обидва спрямовують на активний NGFW, і зворотний трафік повертається симетрично.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Підтвердити збереження `next-hop` на Spine RR; (S2) Запустити пілот `VRF-GUEST` `VRF-lite` eBGP + `advertise l2vpn evpn`; (S3) Перевірити ECMP `0.0.0.0/0` на серверних листах; (S4) Переключити `VRF-DMZ` і `VRF-CORP`.\n' +
          '2. Пілот і тести відмови: Під час активного HTTPS-потоку у `VRF-DMZ` виконати failover NGFW і перезавантажити `LEAF-BL-01`; підтвердити <1с переривання та нуль дропів `tcp-non-syn`.\n' +
          '3. Зупинка та обмеження відкату: Зупинити за відсутності ECMP Type-5 або появи `tcp-non-syn` дропів. Відкат вимикає підінтерфейси `VRF-lite`; активні NAT-сесії скидаються при переключенні шлюзу.\n' +
          '4. Питання захисту: (a) Чому Border Spine погіршує надійність порівняно з Border Leaf? (b) Чому Active/Active NGFW без синхронізації станів ламається за двома Border Leaf? (c) Чому краще `no switchport` L3-лінки до фаєрвола, ніж маршрутизація через vPC SVI?'
      }
    },
    {
      title: 'Projekt 58: Integracja Internetu i klastra NGFW przez Border Leaf (VRF-Lite vs Border Spine, symetria ECMP)',
      roleFocus: 'Architekt Brzegu i Border EVPN · Umiejscowienie Border Leaf, symetria Active/Standby vs Active/Active NGFW i generacja Type-5',
      businessDrivers:
        'Zintegruj dwuoperatorski brzeg internetowy oraz stanowy klaster NGFW (Active/Standby) z fabryką EVPN-VXLAN 2-Spine / 10-Leaf (`DC-EXT-01`), obsługując `VRF-CORP`, `VRF-DMZ` i `VRF-GUEST` bez obciążania Spine i bez łamania symetrii sesji zapory.',
      requirements: [
        'Uzasadnienie Border Leaf vs Border Spine: zestaw dedykowaną parę `LEAF-BL-01/02` (`93180YC-FX3` vPC) z podpięciem NGFW do `SPINE-01/02`; uzasadnij Border Leaf dla ochrony CPU/TCAM Spine i czystego `VRF-lite`.',
        'Styk VRF-Lite eBGP i generacja EVPN Type-5: skonfiguruj podinterfejsy per VRF (`Eth1/48.x`) z eBGP + BFD między `LEAF-BL-01/02` a NGFW, rozgłaszając `0.0.0.0/0` jako EVPN Type-5 (`L3VNI`) przez `advertise l2vpn evpn`.',
        'Symetria Stateful NGFW i deterministyczny powrót: rozwiąż problem asymetrii, gdy `LEAF-BL-01` i `LEAF-BL-02` rozgłaszają `0.0.0.0/0` po ECMP do leafów serwerowych, unikając rozszczepienia sesji lub pętli przez vPC peer-link.',
        'Failover, kontrole wstępne, pilotaż i wycofanie: zweryfikuj przełączenie Active NGFW oraz restart jednego Border Leaf przy zachowaniu sesji TCP.'
      ],
      constraints: [
        'Zakaz podpinania zapór do Spine: Spine nie obsługują zewnętrznych VRF, `nve1` ani sesji BGP do NGFW.',
        'Zero asymetrycznych dropów na NGFW: ruch wychodzący i powrotny przepływu TCP musi trafiać na aktywną jednostkę NGFW.',
        'Simulated Evidence: wszystkie ścieżki Type-5, czasy przełączenia NGFW i testy symetrii są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Diagram HLD Border Leaf ↔ NGFW ↔ Dual-ISP oraz przepływów ruchu.',
        'Macierz podinterfejsów `VRF-lite`, ASN eBGP, Type-5 i reguł symetrii.',
        'Sekwencja przełączenia brzegu, pilotaż DMZ, progi przerwania i ograniczenia wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Obrona architektury Border Leaf vs Border Spine', weight: 25, expectation: 'Chroni czystość/skalę Spine i uzasadnia dedykowane Border Leaf dla styku zewnętrznego.' },
        { criterion: 'VRF-Lite eBGP i rozgłaszanie EVPN Type-5 (`0.0.0.0/0`)', weight: 25, expectation: 'Poprawnie generuje trasy Type-5 w każdym VRF bez mieszania `VRF-DMZ` i `VRF-CORP`.' },
        { criterion: 'ECMP i wymuszenie symetrii Stateful NGFW', weight: 25, expectation: 'Zapobiega rozszczepieniu sesji na Active/Standby NGFW oraz pętlom przez vPC peer-link.' },
        { criterion: 'Etapowe przełączenie, progi przerwania i obrona', weight: 25, expectation: 'Obejmuje pilotaż `VRF-GUEST`, testy failover, kryteria przerwania i granice wycofania.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż dedykowane Border Leaf `LEAF-BL-01/02` zamiast Border Spine, zachowując Spine jako czysty tranzyt IP + RR. Podepnij `LEAF-BL-01/02` do klastra Active/Standby NGFW przez routowane podinterfejsy `no switchport` (`Eth1/48.101–103` dla `VRF-CORP`, `VRF-DMZ`, `VRF-GUEST`), unikając routingu po vPC SVI. Ponieważ jeden aktywny NGFW utrzymuje HA VIP, oba Border Leaf kierują ruch ECMP na tę samą aktywną jednostkę, zachowując 100% symetrii sesji przy pełnym ECMP z leafów serwerowych.',
        addressingMatrix: [
          '`VRF-CORP` (`L3VNI 54001`): `LEAF-BL-01/02` ↔ NGFW HA VIP `10.180.1.0/30` (`.1` BL1, `.2` BL2, `.3` NGFW VIP)',
          '`VRF-DMZ` (`L3VNI 54002`, `VLAN 410`): `10.181.10.0/24`; styk `VRF-lite` `10.180.2.0/30`',
          '`VRF-GUEST` (`L3VNI 54003`, `VLAN 420`): `10.182.20.0/24`; styk `VRF-lite` `10.180.3.0/30`',
          'Test symetrii (Simulated): Leafy serwerowe robią ECMP między `LEAF-BL-01` i `LEAF-BL-02`, oba kierują do aktywnego NGFW, a powrót z NGFW wraca symetrycznie.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Potwierdź brak zmiany `next-hop` na Spine RR; (S2) Uruchom pilotaż `VRF-GUEST` `VRF-lite` eBGP + `advertise l2vpn evpn`; (S3) Zweryfikuj ECMP `0.0.0.0/0` na leafach; (S4) Przełącz `VRF-DMZ` i `VRF-CORP`.\n' +
          '2. Pilotaż i testy failover: Przy aktywnym pobieraniu HTTPS w `VRF-DMZ` wyzwól failover NGFW oraz przeładuj `LEAF-BL-01`; potwierdź przerwę <1s i 0 dropów `tcp-non-syn`.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij przy braku ECMP Type-5 lub dropach `tcp-non-syn`. Wycofanie wyłącza podinterfejsy `VRF-lite`; aktywne sesje NAT ulegają zresetowaniu przy przełączeniu bramy.\n' +
          '4. Pytania obronne: (a) Dlaczego Border Spine obniża niezawodność względem Border Leaf? (b) Czemu klaster Active/Active NGFW bez synchronizacji stanu psuje się za dwoma Border Leaf? (c) Dlaczego `no switchport` L3 jest lepsze niż routing po vPC SVI do zapory?'
      }
    }
  );

  // #59: High-Availability Server Connectivity
  regArch(
    {
      id: 'arch-evpn-ha-server-conn',
      title: 'Capstone 59: High-Availability Server Connectivity (vPC Anycast VTEP vs EVPN ESI-LAG, PIP/VIP/RMAC & Orphan Port Rules)',
      roleFocus: 'EVPN Multi-Homing & Redundancy Architect · vPC Anycast VTEP Internals, ESI-LAG Type-1/Type-4 Routes & Orphan-Port Failure Modes',
      businessDrivers:
        'Standardize dual-homed server attachment across a mixed Nexus 93180YC-FX3 / 93360YC-FX2 fabric (`DC-HA-01`, 120 bare-metal + hypervisor hosts), deciding where NX-OS vPC Anycast VTEP (`PIP`/`VIP`/`RMAC`) excels versus standards-based EVPN Multi-Homing (`ESI-LAG` / `Route Type 1 & 4`) and enforcing strict orphan-port safety.',
      requirements: [
        'vPC Anycast VTEP vs EVPN ESI-LAG Architectural Matrix: Compare Cisco NX-OS vPC Anycast VTEP (requires peer-link + peer-keepalive, uses shared Anycast VIP + unique PIP + derived vPC RMAC) against EVPN ESI-LAG (peer-link-free, uses 10-byte Ethernet Segment Identifier + Type-1 Ethernet A-D + Type-4 ES routes + Designated Forwarder election).',
        'PIP vs VIP vs RMAC & Orphan-Port Mechanics: Explain exactly why vPC leaves advertise Type-3 IMET and Type-5 IP-Prefix routes using PIP (`Primary IP`) while Type-2 host MACs use the shared Anycast VIP, and diagnose what breaks if an orphan single-attached server is placed on a vPC leaf whose peer-link drops (`vpc orphan-port suspend`).',
        'Split-Brain, BUM Duplication & Aliasing Behavior: Contrast vPC peer-link BUM forwarding suppression against EVPN ESI-LAG split-horizon (`ESI label`) + DF election for BUM traffic and ECMP aliasing via Type-1 per-EVI.',
        'Mixed-Deployment Migration & Operational Guardrails: Establish strict rules banning mixing vPC and ESI-LAG on the same leaf pair and auditing orphan ports before every firmware patch.'
      ],
      constraints: [
        'Platform & Topology Rule: On NX-OS, never combine vPC domain configuration with EVPN ESI-LAG multi-homing on the same leaf pair.',
        'Orphan-Port Policy: Production single-homed appliances MUST either dual-home via LACP or document `vpc orphan-port suspend` + failover impact.',
        'Simulated Evidence: All PIP/VIP/RMAC outputs, ESI DF elections, and orphan-port failover tests are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'vPC Anycast VTEP vs EVPN ESI-LAG Decision & Packet-Walk Matrix.',
        'PIP/VIP/RMAC Addressing & Orphan-Port Audit Standard.',
        'Failure-Matrix Verification Plan (Peer-Link Loss, Spine Loss, Orphan Blackhole) & Defense Rubric.'
      ],
      gradingRubric: [
        { criterion: 'vPC Anycast VTEP vs ESI-LAG Trade-Off Depth', weight: 25, expectation: 'Correctly contrasts peer-link/VIP/PIP/RMAC (vPC) against peer-link-free Type-1/Type-4/DF election (ESI-LAG).' },
        { criterion: 'PIP, VIP & RMAC Control-Plane Precision', weight: 25, expectation: 'Proves why Type-5/Type-3/orphan hosts need PIP while dual-homed Type-2 routes use Anycast VIP.' },
        { criterion: 'Orphan-Port & Split-Brain Failure Analysis', weight: 25, expectation: 'Diagnoses orphan-port blackholing on secondary vPC leaf and prescribes `vpc orphan-port suspend` / dual-homing.' },
        { criterion: 'Validation Matrix, Abort Criteria & Defense Q&A', weight: 25, expectation: 'Tests peer-link loss + uplink failure scenarios, sets clear abort rules, and defends platform standardization.' }
      ],
      referenceSolution: {
        hldSummary:
          'Standardize all Nexus 9300 server racks on NX-OS vPC Anycast VTEP (`Loopback1` primary PIP + secondary shared Anycast VIP) because NX-OS vPC provides mature ISSU/GIR, deterministic LACP dual-homing, and zero peer-link-less spine hairpinning during single-leaf uplink blackouts; reserve EVPN ESI-LAG for multi-vendor pods or peer-link-constrained topologies where 10-byte `ESI` + `Type-1`/`Type-4` + DF election are required. On vPC pairs, Type-2 MAC/IPs from dual-homed hosts resolve to the Anycast VIP, whereas Type-3 IMET, Type-5 external/subnet prefixes, and single-attached orphan MACs resolve to the leaf PIP (preventing remote VTEPs from hashing traffic to a peer that lost local reachability). Enforce `vpc orphan-port suspend` on any unavoidable single-attached appliance.',
        addressingMatrix: [
          'vPC Pair 1 (`LEAF-01` & `LEAF-02`, `domain 10`): `Lo1` PIP `10.250.251.11/32` (`LEAF-01`), `10.250.251.12/32` (`LEAF-02`), Secondary Anycast VIP `10.250.251.101/32` (`ip address 10.250.251.101/32 secondary`)',
          'vPC RMAC Derivation: Both vPC peers advertise identical derived vPC system MAC / RMAC (`nve` virtual RMAC) for VIP-anchored paths alongside unique local PIP RMACs for Type-5/PIP paths',
          'ESI-LAG Pod Alternative (`POD-MV`): `ESI 03aa.bbcc.0000.0001.0001` (`LACP` Type-0/3), Type-4 ES route (`DF` election via HRW/mod), Type-1 Ethernet A-D per-ES (`ESI label` split-horizon) + per-EVI (aliasing)',
          'Orphan Blackhole Guardrail (Simulated): If `LEAF-02` loses both Spine uplinks while peer-link stays up, `LEAF-02` withdraws VIP or keeps orphan path via peer-link; if peer-link fails + `LEAF-02` becomes vPC secondary operational down, `vpc orphan-port suspend` drops orphan NIC so server fails over to active link.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Audit all racks for orphan ports (`show vpc orphan-ports`); (S2) Confirm `Lo1` PIP + secondary VIP + `advertise-pip` enabled for Type-5/orphan reachability; (S3) Apply `vpc orphan-port suspend` on approved single-NIC appliances; (S4) Validate `show nve peers` shows both PIP and VIP.\n' +
          '2. Pilot & Failure-Matrix Tests: Simulate (a) `LEAF-02` fabric uplink isolation (`shut` spine links) and confirm Type-2 traffic redirects via vPC peer-link or VIP withdrawal; (b) peer-link + keepalive failure test confirming orphan port suspends cleanly instead of blackholing.\n' +
          '3. Abort & Rollback Limitations: Abort if `show bgp l2vpn evpn` advertises Type-5 routes with shared VIP instead of PIP (causes asymmetric/blackholed return when one vPC leaf lacks local route), or if dual-homed hosts miss LACP `P` state. Converting between vPC and ESI-LAG requires full rack re-provisioning (cannot coexist on same leaf pair).\n' +
          '4. Defense Questions: (a) Why must Type-5 routes and orphan hosts advertise PIP instead of Anycast VIP? (b) How does EVPN ESI-LAG prevent BUM duplication without a vPC peer-link? (c) What happens to a dual-attached active/standby server on a vPC secondary leaf if `vpc orphan-port suspend` is forgotten during peer-link isolation?'
      }
    },
    {
      title: 'Проєкт 59: Високодоступне підключення серверів (vPC Anycast VTEP проти EVPN ESI-LAG, PIP/VIP/RMAC і Orphan-порти)',
      roleFocus: 'Архітектор Multi-Homing і відмовостійкості EVPN · Внутрішня робота vPC Anycast VTEP, маршрути Type-1/Type-4 ESI-LAG та ризики orphan-портів',
      businessDrivers:
        'Стандартизувати підключення 120 серверів у фабриці Nexus 93180YC-FX3 / 93360YC-FX2 (`DC-HA-01`), визначивши, де оптимальний NX-OS vPC Anycast VTEP (`PIP`/`VIP`/`RMAC`), а де стандартний EVPN Multi-Homing (`ESI-LAG` / `Type-1 & Type-4`), і зафіксувати суворі правила для orphan-портів.',
      requirements: [
        'Матриця порівняння vPC Anycast VTEP і EVPN ESI-LAG: зіставити NX-OS vPC (peer-link + peer-keepalive, спільний Anycast VIP + унікальний PIP + vPC RMAC) з EVPN ESI-LAG (без peer-link, 10-байтний ESI + маршрути Type-1/Type-4 + вибір Designated Forwarder).',
        'Механіка PIP, VIP, RMAC та orphan-портів: пояснити, чому vPC-листи оголошують Type-3 IMET і Type-5 IP-Prefix через PIP, а Type-2 MAC двоплечових серверів через Anycast VIP, і що трапляється з одиночним сервером на vPC-листі при падінні peer-link (`vpc orphan-port suspend`).',
        'Split-Brain, дублювання BUM та Aliasing: порівняти придушення BUM через vPC peer-link зі split-horizon (`ESI label`) та DF-вибором у ESI-LAG, а також балансування ECMP aliasing через Type-1 per-EVI.',
        'Правила змішаних впроваджень: заборонити одночасне ввімкнення vPC і ESI-LAG на одній парі листів і запровадити аудит orphan-портів перед кожним оновленням.'
      ],
      constraints: [
        'Правило платформи: на NX-OS ніколи не поєднувати домен vPC та EVPN ESI-LAG на тій самій парі листів.',
        'Політика orphan-портів: одиночні промислові пристрої повинні бути підключені через LACP або мати `vpc orphan-port suspend`.',
        'Simulated Evidence: усі виводи PIP/VIP/RMAC, вибори DF і тести orphan-портів позначені як Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Матриця рішень і проходження пакетів: vPC Anycast VTEP проти EVPN ESI-LAG.',
        'Стандарт адресації PIP/VIP/RMAC та аудиту orphan-портів.',
        'План перевірки матриці відмов (втрата peer-link, втрата аплінків spine, чорна діра orphan) і рубрика захисту.'
      ],
      gradingRubric: [
        { criterion: 'Глибина порівняння vPC Anycast VTEP і ESI-LAG', weight: 25, expectation: 'Чітко розрізняє peer-link/VIP/PIP/RMAC (vPC) і Type-1/Type-4/DF без peer-link (ESI-LAG).' },
        { criterion: 'Точність площини керування PIP, VIP і RMAC', weight: 25, expectation: 'Доводить потребу PIP для Type-5/Type-3/orphan-хостів і Anycast VIP для двоплечових Type-2.' },
        { criterion: 'Аналіз відмов orphan-портів і split-brain', weight: 25, expectation: 'Виявляє «чорну діру» orphan-портів на вторинному vPC-листі та призначає `vpc orphan-port suspend`.' },
        { criterion: 'Матриця тестів, зупинка та захист', weight: 25, expectation: 'Тестує втрату peer-link і аплінків, задає критерії зупинки та захищає стандартизацію платформи.' }
      ],
      referenceSolution: {
        hldSummary:
          'Стандартизувати серверні стійки Nexus 9300 на NX-OS vPC Anycast VTEP (`Loopback1` основний PIP + вторинний спільний Anycast VIP), залишивши EVPN ESI-LAG для мультивендорних подів без peer-link. У vPC-парі Type-2 двоплечових хостів використовують Anycast VIP, тоді як Type-3 IMET, Type-5 зовнішні префікси та одиночні orphan-хости використовують PIP (`advertise-pip`), щоб віддалені VTEP не відправляли трафік на лист без локального маршруту. Застосувати `vpc orphan-port suspend` для будь-яких одиночних портів.',
        addressingMatrix: [
          'Пара vPC 1 (`LEAF-01` & `LEAF-02`, `domain 10`): `Lo1` PIP `10.250.251.11/32`, `.12/32`, Secondary Anycast VIP `10.250.251.101/32`',
          'vPC RMAC: обидва вузли оголошують ідентичний віртуальний vPC RMAC для VIP і власні RMAC для шляхів PIP/Type-5',
          'Альтернатива ESI-LAG: `ESI 03aa.bbcc.0000.0001.0001`, маршрут Type-4 (вибір DF), Type-1 per-ES (`ESI label` split-horizon) + per-EVI (aliasing)',
          'Захист orphan-портів (Simulated): при ізоляції peer-link вторинний vPC переводить порти з `vpc orphan-port suspend` у стан suspended, змушуючи сервер перейти на активну мережеву карту.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Аудит `show vpc orphan-ports`; (S2) Перевірка `Lo1` PIP + secondary VIP + `advertise-pip`; (S3) Увімкнення `vpc orphan-port suspend` на узгоджених портах; (S4) Перевірка `show nve peers`.\n' +
          '2. Пілот і матриця відмов: Зімітувати (a) ізоляцію аплінків spine на `LEAF-02`; (b) відмову peer-link + keepalive для підтвердження спрацювання `orphan-port suspend` без втрати звʼязку.\n' +
          '3. Зупинка та обмеження відкату: Зупинити, якщо Type-5 оголошуються зі спільним VIP замість PIP або LACP не збирається в `P`. Перехід між vPC і ESI-LAG вимагає повної переконфігурації стійки (не співіснують на одній парі).\n' +
          '4. Питання захисту: (a) Чому Type-5 та orphan-хости повинні оголошувати PIP замість Anycast VIP? (b) Як ESI-LAG уникає дублювання BUM без peer-link? (c) Що станеться з сервером active/standby на вторинному vPC без `vpc orphan-port suspend`?'
      }
    },
    {
      title: 'Projekt 59: Wysoka dostępność podłączenia serwerów (vPC Anycast VTEP vs EVPN ESI-LAG, PIP/VIP/RMAC i Orphan Ports)',
      roleFocus: 'Architekt Multi-Homing i Redundancji EVPN · Mechanika vPC Anycast VTEP, trasy Type-1/Type-4 ESI-LAG i reguły portów orphan',
      businessDrivers:
        'Ustandaryzuj podłączenie 120 serwerów w mieszanej fabryce Nexus 93180YC-FX3 / 93360YC-FX2 (`DC-HA-01`), rozstrzygając kiedy stosować NX-OS vPC Anycast VTEP (`PIP`/`VIP`/`RMAC`), a kiedy standardowy EVPN Multi-Homing (`ESI-LAG` / `Type-1 & Type-4`), wraz z rygorystycznymi zasadami dla portów orphan.',
      requirements: [
        'Macierz vPC Anycast VTEP vs EVPN ESI-LAG: porównaj NX-OS vPC (peer-link + peer-keepalive, wspólny Anycast VIP + unikalny PIP + vPC RMAC) z EVPN ESI-LAG (bez peer-link, 10-bajtowy ESI + trasy Type-1/Type-4 + elekcja Designated Forwarder).',
        'Mechanika PIP, VIP, RMAC i portów orphan: wyjaśnij, dlaczego leafy vPC rozgłaszają Type-3 IMET i Type-5 przez PIP, a hosty Type-2 przez Anycast VIP, oraz co się psuje dla pojedynczego serwera orphan przy awarii peer-link (`vpc orphan-port suspend`).',
        'Split-Brain, duplikacja BUM i Aliasing: porównaj tłumienie BUM przez vPC peer-link ze split-horizon (`ESI label`) i elekcją DF w ESI-LAG oraz aliasingiem ECMP przez Type-1 per-EVI.',
        'Zasady wdrożeń mieszanych: zakaż łączenia vPC i ESI-LAG na jednej parze leafów oraz wymuś audyt portów orphan przed każdą aktualizacją.'
      ],
      constraints: [
        'Zasada platformy: w NX-OS nigdy nie łącz konfiguracji domeny vPC z EVPN ESI-LAG na tej samej parze leafów.',
        'Polityka portów orphan: pojedynczo podłączone urządzenia produkcyjne muszą przejść na LACP lub posiadać `vpc orphan-port suspend`.',
        'Simulated Evidence: wszystkie wyjścia PIP/VIP/RMAC, elekcje DF i testy portów orphan są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Macierz decyzji i przepływu pakietów: vPC Anycast VTEP vs EVPN ESI-LAG.',
        'Standard adresacji PIP/VIP/RMAC oraz audytu portów orphan.',
        'Plan testów macierzy awarii (utrata peer-link, utrata uplinków spine, czarna dziura orphan) i kryteria obrony.'
      ],
      gradingRubric: [
        { criterion: 'Głębia porównania vPC Anycast VTEP vs ESI-LAG', weight: 25, expectation: 'Poprawnie zestawia peer-link/VIP/PIP/RMAC (vPC) z Type-1/Type-4/DF bez peer-link (ESI-LAG).' },
        { criterion: 'Precyzja Control-Plane dla PIP, VIP i RMAC', weight: 25, expectation: 'Dowodzi potrzeby PIP dla tras Type-5/Type-3/orphan i Anycast VIP dla dwuhomowanych Type-2.' },
        { criterion: 'Analiza awarii orphan-port i split-brain', weight: 25, expectation: 'Diagnozuje czarną dziurę na wtórnym leafie vPC i stosuje `vpc orphan-port suspend` / LACP.' },
        { criterion: 'Macierz walidacji, przerwanie i obrona', weight: 25, expectation: 'Testuje utratę peer-link i uplinków, określa progi przerwania i broni standaryzacji platformy.' }
      ],
      referenceSolution: {
        hldSummary:
          'Ustandaryzuj wszystkie szafy serwerowe Nexus 9300 na NX-OS vPC Anycast VTEP (`Loopback1` główny PIP + wtórny wspólny Anycast VIP), rezerwując EVPN ESI-LAG dla podów wielodostawców bez peer-linka. W parach vPC trasy Type-2 hostów dual-homed rozwiązują się na Anycast VIP, podczas gdy Type-3 IMET, Type-5 oraz pojedyncze hosty orphan używają PIP (`advertise-pip`), zapobiegając kierowaniu ruchu na leaf bez lokalnej ścieżki. Wymuś `vpc orphan-port suspend` na każdym nieuniknionym porcie pojedynczym.',
        addressingMatrix: [
          'Para vPC 1 (`LEAF-01` & `LEAF-02`, `domain 10`): `Lo1` PIP `10.250.251.11/32`, `.12/32`, Secondary Anycast VIP `10.250.251.101/32`',
          'vPC RMAC: oba węzły rozgłaszają identyczny wirtualny vPC RMAC dla VIP oraz własne RMAC dla ścieżek PIP/Type-5',
          'Alternatywa ESI-LAG: `ESI 03aa.bbcc.0000.0001.0001`, trasa Type-4 (elekcja DF), Type-1 per-ES (`ESI label` split-horizon) + per-EVI (aliasing)',
          'Ochrona portów orphan (Simulated): przy izolacji peer-link wtórny vPC zawiesza porty z `vpc orphan-port suspend`, wymuszając przełączenie karty sieciowej serwera.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Audyt `show vpc orphan-ports`; (S2) Potwierdź `Lo1` PIP + secondary VIP + `advertise-pip`; (S3) Włącz `vpc orphan-port suspend` na zatwierdzonych portach; (S4) Sprawdź `show nve peers`.\n' +
          '2. Pilotaż i macierz awarii: Zasymuluj (a) izolację uplinków spine na `LEAF-02`; (b) awarię peer-link + keepalive, potwierdzając czyste zawieszenie portu orphan bez czarnej dziury.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij, jeśli trasy Type-5 rozgłaszają się ze wspólnym VIP zamiast PIP lub LACP nie osiąga stanu `P`. Konwersja między vPC a ESI-LAG wymaga pełnej rekonfiguracji szafy (brak współistnienia na jednej parze).\n' +
          '4. Pytania obronne: (a) Dlaczego Type-5 i hosty orphan muszą rozgłaszać PIP zamiast Anycast VIP? (b) Jak ESI-LAG zapobiega duplikacji BUM bez vPC peer-link? (c) Co dzieje się z serwerem active/standby na wtórnym leafie vPC bez `vpc orphan-port suspend`?'
      }
    }
  );

  // #60: Distributed Anycast Gateway & Symmetric IRB Design Across Racks
  regArch(
    {
      id: 'arch-evpn-distributed-gw',
      title: 'Capstone 60: Distributed Anycast Gateway & Symmetric IRB Design Across Racks (L3VNI, RMAC & Sym vs Asym Trade-Offs)',
      roleFocus: 'EVPN Forwarding & IRB Architect · Distributed Anycast GW, Symmetric IRB Packet Walk, Asymmetric Scale Limits & SVI Consistency',
      businessDrivers:
        'Design optimal east-west Layer-3 inter-subnet routing across a 20-rack EVPN-VXLAN fabric (`DC-IRB-01`, 2 Spines + 20 Leaves) hosting 80 application subnets across 4 VRFs, eliminating centralized router tromboning while keeping leaf MAC/ARP tables bounded.',
      requirements: [
        'Symmetric IRB vs Asymmetric IRB Head-to-Head Rationale: Compare Asymmetric IRB (encapsulates into destination L2VNI directly at ingress leaf—forces every leaf to instantiate EVERY L2VNI and learn EVERY remote MAC/ARP across all 80 VLANs) against Symmetric IRB (routes to transit L3VNI + egress VTEP RMAC, decoupling L2VNI presence across racks).',
        'Distributed Anycast Gateway & Transit L3VNI Mechanics: Configure identical Anycast Gateway IP/MAC (`fabric forwarding mode anycast-gateway`) on SVI interfaces across leaves hosting a subnet, map each VRF to a dedicated transit L3VNI (`associate-vrf`, `mtu 9216`, `no ip redirects`), and trace exact inner/outer header fields during cross-rack routing.',
        'Hardware Scale, TCAM & Anycast GW Failure Prevention: Prevent asymmetric ARP blackholes when `anycast-gateway-mac` mismatches or when an L3VNI SVI lacks `no ip redirects` / `ip forward` consistency, and verify Nexus 9300 L2/L3 host scale headroom.',
        'Staged Subnets Onboarding, Packet-Walk Verification & Rollback Boundaries: Roll out VRF 1 first, validate Type-2 RT-MAC/L3VNI bindings, and define clean rollback.'
      ],
      constraints: [
        'Strict Symmetric IRB Only: Asymmetric IRB is prohibited because 20 racks cannot waste hardware MAC/ARP table space on remote-only VLANs.',
        'Uniform Anycast GW MAC: Every leaf in the fabric must share the exact same `fabric forwarding anycast-gateway-mac`.',
        'Simulated Evidence: All inner/outer VXLAN packet walks, `show l2route` RMAC tables, and east-west latency checks are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Symmetric vs Asymmetric IRB Scale & Packet-Walk Comparison Sheet.',
        '4-VRF Transit L3VNI + Distributed Anycast Gateway SVI Template.',
        'East-West Routing Acceptance Plan, Abort Triggers & Rollback Limitations.'
      ],
      gradingRubric: [
        { criterion: 'Symmetric vs Asymmetric IRB Engineering Justification', weight: 25, expectation: 'Quantifies MAC/ARP scale bloat of Asymmetric IRB vs transit L3VNI efficiency of Symmetric IRB.' },
        { criterion: 'Exact Packet Walk (Inner/Outer MAC, L3VNI, RMAC)', weight: 25, expectation: 'Traces ingress L3 lookup → L3VNI + remote VTEP RMAC → Spine IP transit → egress VRF lookup → local L2 delivery.' },
        { criterion: 'Anycast Gateway & L3VNI SVI Hygiene', weight: 25, expectation: 'Enforces identical `anycast-gateway-mac`, `associate-vrf`, `mtu 9216`, and `ip forward` / `no ip redirects` cleanly.' },
        { criterion: 'Acceptance Testing, Abort Criteria & Defense Q&A', weight: 25, expectation: 'Validates Type-2 L3VNI+RMAC extended communities, sets mismatch abort rules, and defends Asymmetric corner cases.' }
      ],
      referenceSolution: {
        hldSummary:
          'Implement Symmetric IRB across all 20 leaves (`AS 65190`) using 4 dedicated transit L3VNIs (`55001–55004`, one per VRF with `vn-segment` + `associate-vrf` on `nve1`). Unlike Asymmetric IRB—which forces every leaf to carry all 80 L2VNIs and all host MACs—Symmetric IRB requires an ingress leaf to instantiate only locally attached VLANs/L2VNIs plus the VRF transit L3VNI. Every leaf uses `fabric forwarding anycast-gateway-mac 0000.5555.6666` so VMs across all racks use the same virtual gateway MAC/IP locally. During east-west routing (`10.190.10.11` on `LEAF-01` → `10.190.20.22` on `LEAF-18`), `LEAF-01` routes locally in `VRF-1`, encapsulates with `VNI 55001` (`L3VNI`), outer DstIP `LEAF-18 VIP/PIP`, inner SrcMAC `LEAF-01 RMAC`, inner DstMAC `LEAF-18 RMAC` (learned from Type-2 extended communities), and `LEAF-18` decapsulates, strips `L3VNI 55001`, looks up `10.190.20.22` in `VRF-1`, and delivers locally.',
        addressingMatrix: [
          'Anycast Gateway Global Config: `fabric forwarding anycast-gateway-mac 0000.5555.6666` (identical across `LEAF-01..20`)',
          'Transit L3VNIs (`associate-vrf`): `VRF-APP1` (`VLAN 3951`→`L3VNI 55001`), `VRF-APP2` (`VLAN 3952`→`L3VNI 55002`), `VRF-DATA` (`VLAN 3953`→`L3VNI 55003`), `VRF-MGMT` (`VLAN 3954`→`L3VNI 55004`)',
          'Sample Symmetric IRB Subnets: `VLAN 510` (`L2VNI 10510`, `10.190.10.1/24` on `LEAF-01..04` ONLY) ↔ `VLAN 520` (`L2VNI 10520`, `10.190.20.1/24` on `LEAF-17..20` ONLY)',
          'Scale Gain (Simulated): Asymmetric IRB would force 80 L2VNIs × 20 leaves = 1,600 SVI/VLAN instantiations + full remote ARP tables; Symmetric IRB limits each leaf to ~8 local L2VNIs + 4 transit L3VNIs.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Verify identical `fabric forwarding anycast-gateway-mac` on all 20 leaves; (S2) Deploy `L3VNI 55001` (`associate-vrf`) across all leaves; (S3) Deploy `VLAN 510` on `LEAF-01/02` and `VLAN 520` on `LEAF-17/18` (without extending `VLAN 510` to `LEAF-17`!); (S4) Scale remaining 3 VRFs.\n' +
          '2. Pilot & Packet-Walk Acceptance: Confirm `show bgp l2vpn evpn` for `10.190.20.22` carries BOTH `RT:65190:10520` + `RT:65190:55001` and `Router MAC` of `LEAF-17/18`; verify `show ip route vrf VRF-APP1 10.190.20.22` points to `L3VNI 55001` and east-west ping succeeds with zero `VLAN 510` on `LEAF-17`.\n' +
          '3. Abort & Rollback Limitations: Abort if any leaf has mismatched `anycast-gateway-mac`, missing `Router MAC` extended community on Type-2 routes, or `L3VNI` missing `associate-vrf`. Rollback per VRF/VLAN removes `fabric forwarding mode anycast-gateway` and restores legacy core SVI; changing global `anycast-gateway-mac` mid-flight requires ARP flush.\n' +
          '4. Defense Questions: (a) Why does Symmetric IRB succeed even when the source leaf does NOT have the destination VLAN configured? (b) Which two Route Targets and extended communities accompany an EVPN Type-2 MAC+IP route in Symmetric IRB? (c) Is there ANY scenario where Asymmetric IRB is simpler or faster?'
      }
    },
    {
      title: 'Проєкт 60: Розподілений Anycast Gateway і Symmetric IRB між стійками (L3VNI, RMAC та порівняння Sym проти Asym)',
      roleFocus: 'Архітектор просування EVPN та IRB · Розподілений Anycast GW, розбір пакета Symmetric IRB, межі масштабу Asymmetric та узгодженість SVI',
      businessDrivers:
        'Спроєктувати оптимальну міжпідмережеву L3-маршрутизацію east-west у фабриці EVPN-VXLAN на 20 стійок (`DC-IRB-01`, 2 Spine + 20 Leaf) для 80 підмереж у 4 VRF, прибравши централізований тромбонінг і не роздуваючи таблиці MAC/ARP на листах.',
      requirements: [
        'Порівняння Symmetric IRB і Asymmetric IRB: зіставити Asymmetric IRB (змушує мати ВСІ 80 L2VNI та ВСІ віддалені MAC/ARP на кожному листі) із Symmetric IRB (маршрутизує у транзитний L3VNI + RMAC вихідного VTEP, розвʼязуючи присутність L2VNI між стійками).',
        'Механіка Distributed Anycast Gateway і транзитного L3VNI: налаштувати однаковий Anycast Gateway IP/MAC (`fabric forwarding mode anycast-gateway`) на SVI, привʼязати кожен VRF до транзитного L3VNI (`associate-vrf`, `mtu 9216`) і простежити поля заголовків пакета.',
        'Апаратне масштабування, TCAM і профілактика збоїв Anycast GW: виключити розбіжності `anycast-gateway-mac`, перевірити консистентність SVI L3VNI (`no ip redirects`) і запас хост-таблиць Nexus 9300.',
        'Поетапне додавання підмереж, перевірка пакета та межі відкату: спочатку запустити VRF 1, перевірити привʼязку Type-2 RMAC/L3VNI і визначити чистий відкат.'
      ],
      constraints: [
        'Тільки Symmetric IRB: Asymmetric IRB заборонений через надмірне споживання таблиць MAC/ARP на 20 стійках.',
        'Єдиний Anycast GW MAC: кожен лист фабрики повинен мати ідентичний `fabric forwarding anycast-gateway-mac`.',
        'Simulated Evidence: усі розбори заголовків VXLAN, таблиці `show l2route` RMAC і тести затримки є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Порівняльна таблиця масштабу й проходження пакета Symmetric проти Asymmetric IRB.',
        'Шаблон 4-VRF транзитного L3VNI та SVI Distributed Anycast Gateway.',
        'План приймальних тестів east-west, критерії зупинки та обмеження відкату.'
      ],
      gradingRubric: [
        { criterion: 'Інженерне обґрунтування Symmetric проти Asymmetric IRB', weight: 25, expectation: 'Кількісно показує роздуття MAC/ARP у Asymmetric IRB проти ефективності транзитного L3VNI у Symmetric.' },
        { criterion: 'Точний розбір пакета (внутрішній/зовнішній MAC, L3VNI, RMAC)', weight: 25, expectation: 'Прослідковує L3-пошук → L3VNI + RMAC віддаленого VTEP → IP-транзит Spine → локальну доставку L2.' },
        { criterion: 'Гігієна Anycast Gateway і SVI L3VNI', weight: 25, expectation: 'Гарантує єдиний `anycast-gateway-mac`, `associate-vrf`, `mtu 9216` і `no ip redirects`.' },
        { criterion: 'Приймальні тести, критерії зупинки та захист', weight: 25, expectation: 'Перевіряє Type-2 L3VNI+RMAC, задає правила зупинки при розбіжності MAC та розбирає крайні випадки Asymmetric.' }
      ],
      referenceSolution: {
        hldSummary:
          'Впровадити Symmetric IRB на всіх 20 листах (`AS 65190`) із 4 транзитними L3VNI (`55001–55004`, `associate-vrf` на `nve1`). На відміну від Asymmetric IRB, кожен лист тримає лише локально підключені L2VNI плюс 4 транзитні L3VNI. Усі листи використовують однаковий `fabric forwarding anycast-gateway-mac 0000.5555.6666`. При трафіку `10.190.10.11` (`LEAF-01`) → `10.190.20.22` (`LEAF-18`) вхідний лист маршрутизує пакет у `VRF-1`, інкапсулює з `L3VNI 55001` та внутрішнім DstMAC = `LEAF-18 RMAC`, а вихідний лист знімає заголовок і доставляє пакет локально у `VLAN 520`.',
        addressingMatrix: [
          'Глобальний Anycast Gateway: `fabric forwarding anycast-gateway-mac 0000.5555.6666` (ідентично на `LEAF-01..20`)',
          'Транзитні L3VNI (`associate-vrf`): `VRF-APP1` (`VLAN 3951`→`L3VNI 55001`), `VRF-APP2` (`3952`→`55002`), `VRF-DATA` (`3953`→`55003`), `VRF-MGMT` (`3954`→`55004`)',
          'Приклад підмереж Symmetric IRB: `VLAN 510` (`L2VNI 10510`, `10.190.10.1/24` ЛИШЕ на `LEAF-01..04`) ↔ `VLAN 520` (`L2VNI 10520`, `10.190.20.1/24` ЛИШЕ на `LEAF-17..20`)',
          'Виграш масштабу (Simulated): Asymmetric IRB потребував би 1 600 інстанцій VLAN/SVI і повних ARP-таблиць; Symmetric IRB обмежується ~8 локальними L2VNI + 4 L3VNI на лист.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Звірити `fabric forwarding anycast-gateway-mac` на всіх 20 листах; (S2) Розгорнути `L3VNI 55001`; (S3) Підняти `VLAN 510` на `LEAF-01/02` і `VLAN 520` на `LEAF-17/18` без розтягування VLAN 510; (S4) Додати інші 3 VRF.\n' +
          '2. Пілот і перевірка пакета: Переконатися, що Type-2 для `10.190.20.22` несе обидва `RT` (`10520` і `55001`) та `Router MAC` `LEAF-17/18`; перевірити `show ip route vrf VRF-APP1` на `L3VNI 55001` і пінг east-west.\n' +
          '3. Зупинка та обмеження відкату: Зупинити при розбіжності `anycast-gateway-mac`, відсутності `Router MAC` у Type-2 або забутому `associate-vrf`. Глобальна зміна `anycast-gateway-mac` у роботі вимагає скидання ARP-кешу.\n' +
          '4. Питання захисту: (a) Чому Symmetric IRB працює, навіть якщо на вхідному листі немає цільового VLAN? (b) Які два Route Target і extended community супроводжують маршрут Type-2 MAC+IP у Symmetric IRB? (c) Чи є випадки, де Asymmetric IRB простіший або швидший?'
      }
    },
    {
      title: 'Projekt 60: Rozproszony Anycast Gateway i Symmetric IRB między szafami (L3VNI, RMAC i porównanie Sym vs Asym)',
      roleFocus: 'Architekt Przekazywania EVPN i IRB · Rozproszony Anycast GW, analiza pakietu Symmetric IRB, limity skali Asymmetric i spójność SVI',
      businessDrivers:
        'Zaprojektuj optymalny routing L3 east-west między podsieciami w fabryce EVPN-VXLAN na 20 szaf (`DC-IRB-01`, 2 Spine + 20 Leaf) obsługującej 80 podsieci w 4 VRF, eliminując centralny tromboning przy utrzymaniu niskiego zużycia tablic MAC/ARP na leafach.',
      requirements: [
        'Porównanie Symmetric IRB vs Asymmetric IRB: zestaw Asymmetric IRB (wymusza obecność WSZYSTKICH 80 L2VNI i wszystkich zdalnych MAC/ARP na każdym leafie) z Symmetric IRB (trasuje do tranzytowego L3VNI + RMAC wyjściowego VTEP, rozdzielając obecność L2VNI między szafami).',
        'Mechanika Distributed Anycast Gateway i tranzytowego L3VNI: skonfiguruj identyczny Anycast Gateway IP/MAC (`fabric forwarding mode anycast-gateway`) na SVI, przypisz każdy VRF do dedykowanego L3VNI (`associate-vrf`, `mtu 9216`) i prześledź pola nagłówków pakietu.',
        'Skalowanie sprzętowe, TCAM i zapobieganie awariom Anycast GW: wyeliminuj rozbieżności `anycast-gateway-mac`, zweryfikuj spójność SVI L3VNI (`no ip redirects`) i zapas tablic hostów Nexus 9300.',
        'Etapowe wdrażanie podsieci, walidacja pakietu i granice wycofania: uruchom najpierw VRF 1, zweryfikuj powiązania Type-2 RMAC/L3VNI i zdefiniuj czyste wycofanie.'
      ],
      constraints: [
        'Wyłącznie Symmetric IRB: Asymmetric IRB jest zabroniony ze względu na rozrost tablic MAC/ARP w 20 szafach.',
        'Jednolity Anycast GW MAC: każdy leaf w fabryce musi mieć identyczny `fabric forwarding anycast-gateway-mac`.',
        'Simulated Evidence: wszystkie analizy pakietów VXLAN, tabele `show l2route` RMAC i testy opóźnień są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Porównanie skali i przepływu pakietów: Symmetric vs Asymmetric IRB.',
        'Szablon 4-VRF tranzytowego L3VNI i SVI Distributed Anycast Gateway.',
        'Plan akceptacji ruchu east-west, kryteria przerwania i ograniczenia wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Inżynierskie uzasadnienie Symmetric vs Asymmetric IRB', weight: 25, expectation: 'Ilościowo wykazuje rozrost MAC/ARP w Asymmetric IRB wobec efektywności tranzytowego L3VNI w Symmetric.' },
        { criterion: 'Dokładna analiza pakietu (wewnętrzny/zewnętrzny MAC, L3VNI, RMAC)', weight: 25, expectation: 'Śledzi lookup L3 → L3VNI + RMAC zdalnego VTEP → tranzyt IP Spine → lokalne dostarczenie L2.' },
        { criterion: 'Higiena Anycast Gateway i SVI L3VNI', weight: 25, expectation: 'Wymusza identyczny `anycast-gateway-mac`, `associate-vrf`, `mtu 9216` oraz `no ip redirects`.' },
        { criterion: 'Testy akceptacyjne, progi przerwania i obrona', weight: 25, expectation: 'Weryfikuje rozszerzone społeczności Type-2 L3VNI+RMAC, ustala progi przerwania i omawia wyjątki Asymmetric.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż Symmetric IRB na wszystkich 20 leafach (`AS 65190`) z 4 dedykowanymi L3VNI tranzytowymi (`55001–55004`, `associate-vrf` na `nve1`). W przeciwieństwie do Asymmetric IRB każdy leaf utrzymuje tylko lokalne L2VNI i 4 tranzytowe L3VNI. Wszystkie leafy używają identycznego `fabric forwarding anycast-gateway-mac 0000.5555.6666`. W ruchu `10.190.10.11` (`LEAF-01`) → `10.190.20.22` (`LEAF-18`) leaf wejściowy trasuje w `VRF-1`, enkapsuluje w `L3VNI 55001` z wewnętrznym DstMAC = `LEAF-18 RMAC`, a leaf wyjściowy dekapsuluje i dostarcza lokalnie w `VLAN 520`.',
        addressingMatrix: [
          'Globalny Anycast Gateway: `fabric forwarding anycast-gateway-mac 0000.5555.6666` (identyczny na `LEAF-01..20`)',
          'Tranzytowe L3VNI (`associate-vrf`): `VRF-APP1` (`VLAN 3951`→`L3VNI 55001`), `VRF-APP2` (`3952`→`55002`), `VRF-DATA` (`3953`→`55003`), `VRF-MGMT` (`3954`→`55004`)',
          'Przykładowe podsieci Symmetric IRB: `VLAN 510` (`L2VNI 10510`, `10.190.10.1/24` TYLKO na `LEAF-01..04`) ↔ `VLAN 520` (`L2VNI 10520`, `10.190.20.1/24` TYLKO na `LEAF-17..20`)',
          'Zysk skali (Simulated): Asymmetric IRB wymusiłby 1600 instancji VLAN/SVI i pełne tablice ARP; Symmetric IRB ogranicza leaf do ~8 lokalnych L2VNI + 4 L3VNI.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Zweryfikuj identyczny `fabric forwarding anycast-gateway-mac` na 20 leafach; (S2) Wdróż `L3VNI 55001`; (S3) Uruchom `VLAN 510` na `LEAF-01/02` i `VLAN 520` na `LEAF-17/18` bez rozciągania VLAN 510; (S4) Dodaj 3 pozostałe VRF.\n' +
          '2. Pilotaż i akceptacja pakietu: Sprawdź, że Type-2 dla `10.190.20.22` niesie oba `RT` (`10520` i `55001`) oraz `Router MAC` `LEAF-17/18`; zweryfikuj `show ip route vrf VRF-APP1` na `L3VNI 55001` i ping east-west.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij przy niezgodnym `anycast-gateway-mac`, braku `Router MAC` w Type-2 lub braku `associate-vrf`. Zmiana globalnego `anycast-gateway-mac` podczas pracy wymaga wyczyszczenia ARP.\n' +
          '4. Pytania obronne: (a) Dlaczego Symmetric IRB działa, mimo że leaf źródłowy nie ma skonfigurowanego VLAN-u docelowego? (b) Jakie dwa Route Target i extended community towarzyszą trasie Type-2 MAC+IP w Symmetric IRB? (c) Czy istnieje sytuacja, w której Asymmetric IRB jest prostszy lub szybszy?'
      }
    }
  );

  // #61: High-Throughput Backup & Storage Replication EVPN Fabric
  regArch(
    {
      id: 'arch-evpn-backup-throughput',
      title: 'Capstone 61: High-Throughput Backup & Storage Replication EVPN Fabric (9216 MTU, UDP Entropy & ECMP Tuning)',
      roleFocus: 'High-Performance Storage & EVPN Architect · Exact VXLAN Overhead Math, UDP Source-Port Entropy, Elephant-Flow ECMP & PMTUD Blackholes',
      businessDrivers:
        'Architect a dedicated high-throughput EVPN-VXLAN storage/backup replication fabric (`DC-STR-01`, 2× `9364C` Spines + 8× `9336C-FX2` 100G Leaves) carrying NVMe/TCP, iSCSI, and immutable backup streams (`100 Gbps` host NICs) where jumbo frame blackholes or UDP hash polarization immediately collapse backup windows.',
      requirements: [
        'Exact VXLAN Overhead & End-to-End 9216 MTU Engineering: Calculate exact byte overhead (`14B Outer Eth + 20B Outer IP + 8B UDP + 8B VXLAN = 50B`, or `54B` with outer `802.1Q`), enforce `system jumbomtu 9216` / `mtu 9216` on all fabric `/31` links + `nve1` paths, and keep inner host/storage MTU at `9000` (leaving `166B` margin against `9216`).',
        'UDP Source-Port Entropy & ECMP Elephant-Flow Distribution: Verify how Nexus 9000 Cloud Scale ASICs compute the VXLAN outer UDP source port (`49152–65535`) from inner L2/L3/L4 headers so multiple backup TCP streams spread evenly across `4 × 100G` spine links instead of polarizing onto one uplink; configure `ip load-sharing address source-destination port` on underlay.',
        'DF-Bit PMTUD Blackhole Elimination & QoS Buffer Protection: Diagnose why ICMP `Frag Needed` packets fail to reach hosts across silent underlay drops when `df-bit` jumbo frames hit an unconfigured `1500B` link, and isolate bursty backup replication from latency-sensitive control traffic via QoS queuing (`PFC`/ECN or strict priority for BGP/BFD).',
        'Staged Burn-In, Synthetic Jumbo Sweep (`df-bit`), Pilot & Rollback Gates: Prove full `8972`-byte ICMP payload (`+28B` IP/ICMP = `9000B` inner + `50B` VXLAN = `9050B` outer) traverses every ECMP spine hash path before storage cutover.'
      ],
      constraints: [
        'Zero Outer IP Fragmentation: Storage arrays must run `mtu 9000` inside `9216` fabric interfaces; VTEPs set outer DF bit or drop oversized unfragmentable frames.',
        'BGP/BFD Control-Plane Priority: Backup microbursts must never starve BGP EVPN or BFD keepalives across fabric uplinks.',
        'Simulated Evidence: All `df-bit` sweeps, ECMP port distribution counters, and QoS drop outputs are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Exact Byte-by-Byte VXLAN MTU Budget & Underlay/Overlay Verification Sheet.',
        'ECMP UDP Entropy, Underlay Load-Sharing & Control-Plane QoS Profile.',
        'Multi-Path `8972 df-bit` Acceptance Script, Abort Gates & Rollback Constraints.'
      ],
      gradingRubric: [
        { criterion: 'Exact VXLAN Overhead & 9216 MTU Math', weight: 25, expectation: 'Computes `50B`/`54B` overhead accurately, sizes inner `9000B` vs fabric `9216B`, and guards against `df-bit` PMTUD blackholes.' },
        { criterion: 'UDP Entropy & ECMP Hash Polarization Prevention', weight: 25, expectation: 'Explains inner-header UDP src-port hashing (`49152–65535`) and multi-stream distribution across 100G spine links.' },
        { criterion: 'Control-Plane QoS Protection & Congestion Hygiene', weight: 25, expectation: 'Protects BGP/BFD/OSPF control packets in priority queues during 100G backup saturation.' },
        { criterion: 'Multi-Path Burn-In, Abort Thresholds & Defense Q&A', weight: 25, expectation: 'Tests all ECMP paths with `df-bit`, enforces hard MTU abort thresholds, and defends NVMe/TCP single-flow limits.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy 2× `9364C` Spines and 8× `9336C-FX2` Leaves (`4 × 100G` uplinks per leaf → `2 × 100G` to each spine) using OSPF Area 0 `/31` (`mtu 9216`) + iBGP EVPN (`AS 65210`). Set `system jumbomtu 9216` globally and `mtu 9216` on all `/31` underlay ports, vPC peer-links, and host trunks, while capping storage/backup server NICs at `mtu 9000` (giving `9050B` outer VXLAN size, safely below `9216B`). Rely on Nexus 9000 inner-tuple hashing to generate varied VXLAN outer UDP source ports (`49152–65535`, dst `4789`), and mandate multi-stream backup jobs (`>= 8 TCP sockets` per target) because a single 5-tuple TCP elephant flow still hashes to one ECMP link (`100G` ceiling). Protect BGP/BFD (CS6) via strict-priority QoS queue so saturation never drops routing adjacencies.',
        addressingMatrix: [
          'MTU Budget: Inner Payload `8972B` + ICMP/IP `28B` = `9000B` Inner IP + `14B` Inner Eth + `50B` VXLAN (`14+20+8+8`) = `9064B` Outer Frame <= `9216B` Fabric MTU (`152B` headroom)',
          'Storage Overlay (`VRF-STORAGE` `L3VNI 56001`): `VLAN 610 Backup-Net`→`L2VNI 10610` (`10.210.10.1/24`), `VLAN 620 Repl-Net`→`L2VNI 10620` (`10.210.20.1/24`)',
          'Underlay `/31` ECMP (`mtu 9216`): `10.252.0.0/31`..`10.252.0.30/31`; `ip load-sharing address source-destination port`',
          'ECMP Capacity Check (Simulated): 4×100G uplinks per leaf = 400G; 8+ parallel backup TCP streams distribute across all 4×100G links within ±12% variance.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Verify `show interface | inc MTU` shows `9216` on every spine/leaf link; (S2) Apply QoS policy prioritizing CS6 control traffic; (S3) Sweep `ping <remote_VTEP> df-bit packet-size 9100` across all underlay paths; (S4) Run multi-stream backup pilot across `VLAN 610`.\n' +
          '2. Pilot & Acceptance Tests: Run 16-stream `iperf3` (`mtu 9000` payload) between `LEAF-01` and `LEAF-08`; inspect `show interface eth1/49-52` Rx/Tx rates to confirm balanced ECMP across both spines, zero `output discards` on CS6 queue, and zero `ICMP frag-needed` blackholes.\n' +
          '3. Abort & Rollback Limitations: Abort immediately if any single spine link drops `df-bit` `8972` frames (silent PMTUD blackhole), if BGP/BFD flaps under 90% load, or if single-stream polarization stalls backup throughput. Rollback lowers host NIC MTU to `1500` non-disruptively per host wave if a legacy path cannot carry `9216`.\n' +
          '4. Defense Questions: (a) Why does a single 100G NVMe/TCP socket still hit one 100G spine link even with VXLAN UDP entropy? (b) Why do standard `1500B` pings succeed across a broken jumbo fabric while backup jobs hang? (c) Calculate exact outer frame bytes for `9000B` inner IP over VXLAN.'
      }
    },
    {
      title: 'Проєкт 61: Високопродуктивна фабрика EVPN для резервного копіювання та реплікації СЗД (MTU 9216, ентропія UDP, ECMP)',
      roleFocus: 'Архітектор високопродуктивних СЗД та EVPN · Точна математика VXLAN MTU, ентропія UDP-порту, ECMP для elephant-потоків і чорні діри PMTUD',
      businessDrivers:
        'Спроєктувати високопродуктивну фабрику EVPN-VXLAN для реплікації СЗД і резервного копіювання (`DC-STR-01`, 2× `9364C` Spine + 8× `9336C-FX2` 100G Leaf) під NVMe/TCP, iSCSI та бекапи (`100G` NIC), де втрата jumbo-кадрів або поляризація хешу ECMP зривають вікно резервного копіювання.',
      requirements: [
        'Точний розрахунок VXLAN-накладень і наскрізний MTU 9216: обчислити `50B` (`54B` з тегом) заголовка, виставити `mtu 9216` на всіх фабричних `/31` лінках і тримати хости СЗД на `mtu 9000` із запасом.',
        'Ентропія UDP-порту джерела та розподіл ECMP: пояснити генерацію зовнішнього UDP source port (`49152–65535`) на ASIC Nexus 9000 із внутрішнього кортежу L2/L3/L4 для балансування багатопотокових бекапів по `4 × 100G` аплінках; увімкнути `ip load-sharing address source-destination port`.',
        'Усунення чорних дір PMTUD (`df-bit`) і захист QoS: діагностувати, чому бекапи зависають при одному неналаштованому `1500B` лінку, і захистити BGP/BFD у пріоритетній черзі QoS від мікросплесків СЗД.',
        'Навантажувальний тест `df-bit`, пілот і ворота відкату: довести проходження `8972`-байтного корисного навантаження (`df-bit`) через усі шляхи ECMP до перенесення СЗД.'
      ],
      constraints: [
        'Нульова зовнішня фрагментація: масиви працюють на `mtu 9000` всередині фабричних інтерфейсів `9216`.',
        'Пріоритет площини керування BGP/BFD: мікросплески трафіку не повинні скидати сусідства BGP EVPN чи BFD.',
        'Simulated Evidence: усі перевірки `df-bit`, лічильники балансування ECMP та профілі QoS є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Побайтовий розрахунок VXLAN MTU та лист перевірки underlay/overlay.',
        'Профіль ентропії UDP ECMP, балансування underlay і QoS площини керування.',
        'Багатошляховий тест `8972 df-bit`, критерії зупинки та обмеження відкату.'
      ],
      gradingRubric: [
        { criterion: 'Точна математика накладень VXLAN і MTU 9216', weight: 25, expectation: 'Точно рахує `50B`/`54B`, тримає внутрішній `9000B` у `9216B` і виключає чорні діри PMTUD.' },
        { criterion: 'Ентропія UDP і запобігання поляризації хешу ECMP', weight: 25, expectation: 'Пояснює хешування UDP src-port (`49152–65535`) і багатопотокове балансування по 100G лінках.' },
        { criterion: 'Захист QoS площини керування та перевантаження', weight: 25, expectation: 'Захищає пакети BGP/BFD/OSPF у пріоритетних чергах під час 100G-насичення.' },
        { criterion: 'Навантажувальний тест, пороги зупинки та захист', weight: 25, expectation: 'Перевіряє всі шляхи ECMP із `df-bit`, задає жорсткі пороги зупинки та пояснює ліміт одного сокета NVMe/TCP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Розгорнути 2× `9364C` Spine і 8× `9336C-FX2` Leaf (`4 × 100G` аплінки на лист) з OSPF Area 0 `/31` (`mtu 9216`) + iBGP EVPN (`AS 65210`). Задати `system jumbomtu 9216` і `mtu 9216` на всіх фабричних портах, обмеживши СЗД на `mtu 9000` (зовнішній кадр ~`9064B` <= `9216B`). Використати апаратну ентропію зовнішнього UDP source-port (`49152–65535`, dst `4789`) і вимагати `>= 8` паралельних TCP-потоків для бекапу, оскільки один TCP-потік завжди ляже на один 100G лінк. Захистити трафік CS6 (BGP/BFD) чергою строгого пріоритету.',
        addressingMatrix: [
          'Бюджет MTU: Корисне навантаження `8972B` + ICMP/IP `28B` = `9000B` внутрішній IP + `14B` внутрішній Eth + `50B` VXLAN = `9064B` зовнішній кадр <= `9216B`',
          'Overlay СЗД (`VRF-STORAGE` `L3VNI 56001`): `VLAN 610 Backup-Net`→`L2VNI 10610` (`10.210.10.1/24`), `VLAN 620 Repl-Net`→`L2VNI 10620` (`10.210.20.1/24`)',
          'Underlay `/31` ECMP (`mtu 9216`): `10.252.0.0/31`..`10.252.0.30/31`; `ip load-sharing address source-destination port`',
          'Перевірка ECMP (Simulated): 4×100G аплінки на лист; 16 потоків `iperf3` розподіляються по всіх 4×100G лінках із відхиленням ±12%.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Підтвердити `mtu 9216` на всіх портах spine/leaf; (S2) Увімкнути QoS-пріоритет CS6; (S3) Прогнати `ping df-bit packet-size 9100` в underlay; (S4) Провести пілот багатопотокового бекапу у `VLAN 610`.\n' +
          '2. Пілот і приймальні тести: Запустити 16 потоків (`mtu 9000`) між `LEAF-01` і `LEAF-08`; перевірити рівномірне навантаження на `Eth1/49-52`, нуль втрат CS6 і відсутність чорних дір PMTUD.\n' +
          '3. Зупинка та обмеження відкату: Зупинити, якщо бодай один шлях губить `df-bit 8972` або флапає BGP/BFD під 90% навантаженням. Зниження MTU до `1500` на хостах робиться без перевантаження фабрики, але скорочує пропускну здатність.\n' +
          '4. Питання захисту: (a) Чому один 100G-сокет NVMe/TCP все одно використовує лише один 100G-лінк попри ентропію UDP? (b) Чому звичайні 1500B пінги проходять, а великі бекапи зависають? (c) Порахуйте точний зовнішній розмір кадру для `9000B` IP поверх VXLAN.'
      }
    },
    {
      title: 'Projekt 61: Wysokowydajna fabryka EVPN do backupu i replikacji pamięci masowej (MTU 9216, entropia UDP, ECMP)',
      roleFocus: 'Architekt Wydajnych Pamięci Masowych i EVPN · Dokładna matematyka VXLAN MTU, entropia portu UDP, ECMP dla elephant-flows i czarne dziury PMTUD',
      businessDrivers:
        'Zaprojektuj dedykowaną fabrykę EVPN-VXLAN dla backupu i replikacji storage (`DC-STR-01`, 2× `9364C` Spine + 8× `9336C-FX2` 100G Leaf) dla NVMe/TCP, iSCSI i strumieni kopii zapasowych (`100G` NIC), gdzie czarne dziury jumbo frames lub polaryzacja hasha ECMP natychmiast niszczą okna backupowe.',
      requirements: [
        'Dokładny narzut VXLAN i MTU 9216 end-to-end: oblicz dokładny narzut `50B` (`54B` z tagiem), wymuś `mtu 9216` na wszystkich łączach `/31` fabryki i utrzymaj hosty storage na `mtu 9000` z zapasem.',
        'Entropia portu źródłowego UDP i dystrybucja ECMP: wyjaśnij wyliczanie zewnętrznego portu źródłowego UDP (`49152–65535`) na układach ASIC Nexus 9000 z wewnętrznych nagłówków L2/L3/L4 dla równomiernego rozkładu wielostrumieniowych kopii po `4 × 100G`; skonfiguruj `ip load-sharing address source-destination port`.',
        'Eliminacja czarnych dziur PMTUD (`df-bit`) i ochrona QoS: zdiagnozuj zawieszanie backupów przez pojedyncze łącze `1500B` i chroń ruch sterujący BGP/BFD w kolejce priorytetowej QoS podczas nasycenia 100G.',
        'Test wypalania `df-bit`, pilotaż i bramki wycofania: udowodnij przejście ładunku `8972B` (`df-bit`) przez wszystkie ścieżki ECMP przed migracją macierzy.'
      ],
      constraints: [
        'Zero fragmentacji zewnętrznej IP: macierze działają z `mtu 9000` wewnątrz interfejsów fabryki `9216`.',
        'Priorytet Control-Plane BGP/BFD: mikrowybuchy backupowe nie mogą głodzić sąsiedztw BGP EVPN ani BFD.',
        'Simulated Evidence: wszystkie testy `df-bit`, liczniki rozkładu ECMP oraz profile QoS są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Bajtowa kalkulacja budżetu VXLAN MTU i arkusz weryfikacji underlay/overlay.',
        'Profil entropii UDP ECMP, load-sharingu underlay oraz QoS Control-Plane.',
        'Skrypt akceptacyjny `8972 df-bit`, bramki przerwania i ograniczenia wycofania.'
      ],
      gradingRubric: [
        { criterion: 'Dokładna matematyka narzutu VXLAN i MTU 9216', weight: 25, expectation: 'Poprawnie wylicza `50B`/`54B`, dopasowuje wewnętrzne `9000B` do `9216B` i chroni przed czarnymi dziurami PMTUD.' },
        { criterion: 'Entropia UDP i zapobieganie polaryzacji ECMP', weight: 25, expectation: 'Wyjaśnia hashowanie portu źródłowego UDP (`49152–65535`) oraz rozkład wielostrumieniowy po łączach 100G.' },
        { criterion: 'Ochrona QoS Control-Plane i higiena przeciążeń', weight: 25, expectation: 'Chroni pakiety BGP/BFD/OSPF w kolejkach priorytetowych przy wysyceniu 100G.' },
        { criterion: 'Testy wielościeżkowe, progi przerwania i obrona', weight: 25, expectation: 'Testuje wszystkie ścieżki ECMP z `df-bit`, ustala progi przerwania i broni limitu pojedynczego gniazda NVMe/TCP.' }
      ],
      referenceSolution: {
        hldSummary:
          'Wdróż 2× `9364C` Spine i 8× `9336C-FX2` Leaf (`4 × 100G` uplinki na leaf) z OSPF Area 0 `/31` (`mtu 9216`) + iBGP EVPN (`AS 65210`). Ustaw `system jumbomtu 9216` i `mtu 9216` na wszystkich portach fabrycznych, ograniczając karty storage do `mtu 9000` (zewnętrzna ramka ~`9064B` <= `9216B`). Wykorzystaj sprzętową entropię zewnętrznego portu źródłowego UDP (`49152–65535`, dst `4789`) i wymagaj `>= 8` równoległych gniazd TCP dla zadań backupowych, gdyż pojedynczy przepływ 5-tuple nadal trafia w jeden uplink 100G. Chroń pakiety CS6 (BGP/BFD) ścisłą kolejką QoS.',
        addressingMatrix: [
          'Budżet MTU: Ładunek `8972B` + ICMP/IP `28B` = `9000B` wewnętrzne IP + `14B` wewnętrzny Eth + `50B` VXLAN = `9064B` ramka zewnętrzna <= `9216B`',
          'Overlay Storage (`VRF-STORAGE` `L3VNI 56001`): `VLAN 610 Backup-Net`→`L2VNI 10610` (`10.210.10.1/24`), `VLAN 620 Repl-Net`→`L2VNI 10620` (`10.210.20.1/24`)',
          'Underlay `/31` ECMP (`mtu 9216`): `10.252.0.0/31`..`10.252.0.30/31`; `ip load-sharing address source-destination port`',
          'Test ECMP (Simulated): 4×100G uplinki na leaf; 16 strumieni `iperf3` rozkłada się po wszystkich 4×100G łączach z rozrzutem ±12%.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Potwierdź `mtu 9216` na wszystkich portach spine/leaf; (S2) Włącz priorytet QoS CS6; (S3) Przetestuj `ping df-bit packet-size 9100` w underlay; (S4) Uruchom pilotaż wielostrumieniowego backupu w `VLAN 610`.\n' +
          '2. Pilotaż i testy akceptacyjne: Uruchom 16 strumieni (`mtu 9000`) między `LEAF-01` i `LEAF-08`; potwierdź równomierne obciążenie `Eth1/49-52`, zero odrzuceń CS6 i brak czarnych dziur PMTUD.\n' +
          '3. Przerwanie i ograniczenia wycofania: Przerwij natychmiast, jeśli którakolwiek ścieżka odrzuca `df-bit 8972` lub BGP/BFD flappuje przy 90% obciążenia. Obniżenie MTU hosta do `1500` jest bezprzerwowe per host, lecz obniża wydajność.\n' +
          '4. Pytania obronne: (a) Dlaczego pojedyncze gniazdo 100G NVMe/TCP nadal obciąża tylko jeden uplink 100G mimo entropii UDP? (b) Czemu zwykłe pingi `1500B` przechodzą, a kopie zapasowe wiszą? (c) Wylicz dokładny rozmiar ramki zewnętrznej dla `9000B` IP w VXLAN.'
      }
    }
  );

  // #62: Enterprise Single-Fabric EVPN Defense & Brownfield Migration Readiness
  regArch(
    {
      id: 'arch-evpn-enterprise-defense',
      title: 'Capstone 62: Enterprise Single-Fabric EVPN Defense & Brownfield Migration Readiness (Full HLD, Failure Matrix & Cutover Governance)',
      roleFocus: 'Principal Data Center Architect · Executive Design Defense, Multi-Domain Failure-Domain Synthesis & Brownfield Migration Governance',
      businessDrivers:
        'Present and defend a complete enterprise single-fabric EVPN-VXLAN architecture (`DC-CORP-MAIN`, 2 Spines + 12 Leaves including 2 Border Leaves) ready to absorb a 400-server legacy STP/HSRP data center over 3 phased waves without exceeding weekend SLA caps or creating irreversible rollback traps.',
      requirements: [
        'End-to-End Architecture Synthesis & Alternative Justification: Unify Underlay (`OSPF Area 0 /31` + `BFD` vs `eBGP`), Overlay (`iBGP EVPN RR` + `Symmetric IRB` + `Anycast GW`), BUM (`ASM Multicast Anycast-RP` vs `IR` threshold), Security (`Border Leaf VRF-lite NGFW` + selective `RT route-leaking`), and Server Attachment (`vPC Anycast VTEP` + `orphan-port suspend`).',
        'Brownfield Interworking & Legacy Coexistence Engineering: Design clean temporary L2/L3 migration gates (`Border/Migration Leaf` pair connecting to the legacy STP core with BPDU isolation, non-overlapping VNI/VLAN plan, and staged Anycast GW cutover without dual-gateway ARP wars).',
        '25-Case Failure-Domain Readiness Audit: Verify deterministic behavior under spine failure, leaf uplink isolation, vPC peer-link loss, NGFW failover, RP outage, and stale/silent host retention across all VRFs.',
        'Board-Level Cost, Licensing, Operational Automation & Governance Defense: Justify NX-OS Advantage/Premier EVPN licensing, POAP/Ansible configuration consistency, pre-change `checkpoint` discipline, and explicit T+90m abort authority.'
      ],
      constraints: [
        'Single Cohesive Fabric Standard: Zero ad-hoc per-rack deviations (consistent `anycast-gateway-mac`, uniform TCAM carving, standardized VNI numbering `10000+VLAN` / `50000+VRF`).',
        'Reversible Wave Boundaries: Every brownfield migration wave must retain a verified <20 min rollback path until the final bridge decommission gate.',
        'Simulated Evidence: All failure-matrix validations, convergence benchmarks, and board Q&A artifacts are Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Executive EVPN HLD Blueprint (Underlay, Overlay, IRB, BUM, Border, Redundancy).',
        'Brownfield Coexistence & 3-Wave Migration Readiness Gate Checklist.',
        'Failure-Domain Proof Matrix, T+90m Abort Protocol & Principal Architecture Defense Dossier.'
      ],
      gradingRubric: [
        { criterion: 'Cross-Domain EVPN Design Cohesion & Trade-Off Rigor', weight: 25, expectation: 'Harmonizes underlay, IRB, BUM, Border Leaf NGFW, and vPC Anycast VTEP with zero contradictions.' },
        { criterion: 'Brownfield Coexistence & Gateway Cutover Safety', weight: 25, expectation: 'Prevents STP root hijacks, dual-active HSRP/Anycast GW ARP collisions, and asymmetric legacy transit.' },
        { criterion: 'Failure-Domain Matrix & Licensing/TCAM Realism', weight: 25, expectation: 'Proves deterministic behavior across spine/leaf/peer-link/RP/NGFW failures plus NX-OS licensing & TCAM readiness.' },
        { criterion: 'Executive Defense, Abort Authority & Rollback Honesty', weight: 25, expectation: 'Defines hard abort triggers, honest rollback limits (e.g., TCAM reloads), and concise principal-level rationale.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deliver a standardized 2-Spine (`9336C-FX2`) + 10 Server Leaf + 2 Border Leaf (`93180YC-FX3` vPC pairs) fabric (`AS 65250`, OSPF Area 0 `/31` + iBGP EVPN RR, `mtu 9216`, `arp-ether 256`, `anycast-gateway-mac 0000.9999.0001`). Use Ingress Replication initially (<12 leaves) with ASM Multicast IP plan reserved in documentation if growth crosses 16 leaves. Route `VRF-CORP` (`57001`), `VRF-PCI` (`57002`), and `VRF-DMZ` (`57003`) via Border Leaf `VRF-lite` NGFW handoff while permitting controlled RT route-leaking strictly to `VRF-SHARED` (`57000`, AD/DNS/Backup) for non-PCI VRFs. Stage brownfield coexistence via a dedicated Migration vPC pair bridging L2 trunks temporarily while keeping legacy HSRP active until per-VLAN Anycast GW cutover waves.',
        addressingMatrix: [
          'Fabric Standard: `Lo0` `10.254.250.1–2` (Spines), `.11–22` (Leaves); `Lo1` PIP `10.254.251.11–22` + vPC VIP `.101–106`; Underlay `/31` `10.254.0.0/22`',
          'VRF & L3VNI Plan: `VRF-SHARED` (`57000`), `VRF-CORP` (`57001`), `VRF-PCI` (`57002` — zero RT leak), `VRF-DMZ` (`57003`)',
          'VNI Naming Standard: `L2VNI = 10000 + VLAN_ID` (`VLAN 110`→`10110`), `L3VNI = 57000 + VRF_IDX`',
          'Brownfield Readiness Gate (Simulated): 0 Type-1 vPC errors, 100% `df-bit 8972` underlay pass, 0 unexpected BGP next-hop rewrites, and verified `checkpoint` on all 14 switches.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Prechecks & Stages: (S1) Confirm NX-OS Advantage/EVPN licensing + `arp-ether` TCAM across all 12 leaves; (S2) Burn-in underlay/RR/NVE; (S3) Connect Migration Leaf bridge with `bpdufilter`/root-guard containment; (S4) Execute 3-wave VLAN+Anycast GW cutover.\n' +
          '2. Failure-Matrix Acceptance: Verify 6 core chaos drills in pre-prod: (1) Spine reload, (2) Leaf uplink shut, (3) vPC peer-link shut + orphan suspend, (4) NGFW Active failover, (5) vMotion Type-2 seq bump, (6) `df-bit` jumbo path sweep.\n' +
          '3. Abort & Rollback Limitations: Hard `T+90 min` abort if packet loss >0.5% persists >30s, if PCI VRF learns non-PCI internal routes, or if legacy-to-EVPN HSRP/Anycast GW dual-active ARP occurs. Rollback reverts Anycast SVI `shutdown` and re-enables legacy HSRP intact; TCAM/licensing reboots cannot be rolled back live without maintenance window.\n' +
          '4. Defense Questions: (a) Why keep `VRF-PCI` off RT route-leaking even though `VRF-CORP` uses it for AD/DNS? (b) How do you justify single-fabric EVPN TCO vs keeping a 3-tier Catalyst/Nexus vPC core? (c) Which failure mode in your 6 chaos drills has the longest recovery time and why?'
      }
    },
    {
      title: 'Проєкт 62: Захист єдиної корпоративної архітектури EVPN і готовність до міграції Brownfield',
      roleFocus: 'Головний архітектор ЦОД · Захист архітектури перед комісією, синтез матриці відмов і керування міграцією Brownfield',
      businessDrivers:
        'Представити й захистити повну архітектуру єдиної корпоративної фабрики EVPN-VXLAN (`DC-CORP-MAIN`, 2 Spine + 12 Leaf включно з 2 Border Leaf), готову прийняти 400 серверів зі старого ЦОД STP/HSRP за 3 хвилі без порушення вікон SLA та без незворотних пасток відкату.',
      requirements: [
        'Міждоменний синтез архітектури та обґрунтування: поєднати Underlay (`OSPF Area 0 /31` + `BFD` проти `eBGP`), Overlay (`iBGP EVPN RR` + `Symmetric IRB` + `Anycast GW`), BUM (`IR` проти `ASM`), безпеку (`Border Leaf VRF-lite NGFW` + вибірковий `RT route-leaking`) та підключення серверів (`vPC Anycast VTEP` + `orphan-port suspend`).',
        'Співіснування Brownfield і безпечний міст міграції: спроєктувати тимчасовий стик міграції (пара Migration/Border Leaf до старого STP-ядра із захистом BPDU, неперетинним планом VLAN/VNI і поетапним переходом HSRP → Anycast GW без конфлікту ARP).',
        'Аудит готовності за 25 сценаріями відмов: підтвердити детерміновану поведінку при відмові spine, ізоляції аплінка leaf, втраті vPC peer-link, failover NGFW та обслуговуванні тихих хостів.',
        'Захист бюджету, ліцензування, автоматизації та повноважень зупинки: обґрунтувати ліцензії NX-OS EVPN, консистентність POAP/Ansible, дисципліну `checkpoint` і рубіж скасування `T+90 хв`.'
      ],
      constraints: [
        'Єдиний стандарт фабрики: жодних локальних винятків на стійках (єдиний `anycast-gateway-mac`, однакова нарізка TCAM, схема VNI `10000+VLAN` / `50000+VRF`).',
        'Зворотність хвиль: кожна хвиля міграції зберігає перевірений відкат <20 хв до фінального демонтажу моста.',
        'Simulated Evidence: усі результати матриці відмов, таймінги збіжності та матеріали захисту є Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Виконавчий план EVPN HLD (Underlay, Overlay, IRB, BUM, Border, Redundancy).',
        'Чек-лист готовності до співіснування Brownfield і 3-хвильової міграції.',
        'Матриця доказів відмовостійкості, протокол зупинки `T+90 хв` і досьє головного архітектора.'
      ],
      gradingRubric: [
        { criterion: 'Цілісність міждоменного дизайну EVPN і строгість компромісів', weight: 25, expectation: 'Узгоджує underlay, IRB, BUM, Border Leaf NGFW і vPC Anycast VTEP без суперечностей.' },
        { criterion: 'Безпека співіснування Brownfield і перемикання шлюзів', weight: 25, expectation: 'Виключає перехоплення STP root, конфлікти ARP HSRP/Anycast GW та асиметричний транзит.' },
        { criterion: 'Матриця відмов і реалістичність ліцензій/TCAM', weight: 25, expectation: 'Доводить стійкість при відмовах spine/leaf/peer-link/NGFW та готовність ліцензій і TCAM NX-OS.' },
        { criterion: 'Захист перед керівництвом, право зупинки та чесність відкату', weight: 25, expectation: 'Задає чіткі тригери зупинки, чесні межі відкату (перезавантаження TCAM) і лаконічну аргументацію.' }
      ],
      referenceSolution: {
        hldSummary:
          'Побудувати стандартизовану фабрику 2-Spine (`9336C-FX2`) + 10 Server Leaf + 2 Border Leaf (`93180YC-FX3` vPC, `AS 65250`, OSPF Area 0 `/31` + iBGP EVPN RR, `mtu 9216`, `arp-ether 256`, `anycast-gateway-mac 0000.9999.0001`). На старті застосувати Ingress Replication (<12 листів) із зарезервованим планом ASM Multicast при рості понад 16 листів. Маршрутизувати `VRF-CORP` (`57001`), `VRF-PCI` (`57002`) і `VRF-DMZ` (`57003`) через Border Leaf `VRF-lite` на NGFW, дозволивши RT-лікінг до `VRF-SHARED` (`57000`) лише не-PCI VRF. Організувати Brownfield через міграційну пару vPC, тримаючи старий HSRP активним до хвилі перемикання конкретної VLAN.',
        addressingMatrix: [
          'Стандарт фабрики: `Lo0` `10.254.250.1–2` (Spine), `.11–22` (Leaf); `Lo1` PIP `10.254.251.11–22` + vPC VIP `.101–106`; Underlay `/31` `10.254.0.0/22`',
          'План VRF і L3VNI: `VRF-SHARED` (`57000`), `VRF-CORP` (`57001`), `VRF-PCI` (`57002` — без RT-лікінгу), `VRF-DMZ` (`57003`)',
          'Стандарт VNI: `L2VNI = 10000 + VLAN_ID`, `L3VNI = 57000 + VRF_IDX`',
          'Ворота готовності Brownfield (Simulated): 0 помилок Type-1 vPC, 100% проходження `df-bit 8972`, 0 перезаписів next-hop і збережені `checkpoint` на всіх 14 комутаторах.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Передперевірки та етапи: (S1) Перевірити ліцензії NX-OS Advantage/EVPN і TCAM `arp-ether` на всіх 12 листах; (S2) Випробувати underlay/RR/NVE; (S3) Підʼєднати міст Migration Leaf із захистом STP; (S4) Провести 3-хвильовий перехід VLAN + Anycast GW.\n' +
          '2. Перевірка матриці відмов: Прогнати 6 сценаріїв на стенді: перезавантаження Spine, згасання аплінка Leaf, обрив peer-link + orphan suspend, failover NGFW, інкремент vMotion Type-2 та jumbo `df-bit`.\n' +
          '3. Зупинка та обмеження відкату: Жорсткий рубіж `T+90 хв`, якщо втрата пакетів >0.5% триває >30с, `VRF-PCI` отримує зайві маршрути або виникає подвійний активний шлюз HSRP/Anycast. Зміни TCAM/ліцензій потребують перезавантаження.\n' +
          '4. Питання захисту: (a) Чому `VRF-PCI` ізольовано від RT-лікінгу, попри його використання у `VRF-CORP`? (b) Як обґрунтувати TCO єдиної фабрики EVPN проти збереження 3-рівневого ядра vPC? (c) Який сценарій із 6 тренувань має найдовший час відновлення і чому?'
      }
    },
    {
      title: 'Projekt 62: Obrona korporacyjnej architektury Single-Fabric EVPN i gotowość do migracji Brownfield',
      roleFocus: 'Główny Architekt Data Center · Obrona projektu przed komisją, synteza macierzy awarii i zarządzanie migracją Brownfield',
      businessDrivers:
        'Zaprezentuj i obroń kompletną architekturę korporacyjnej fabryki single-fabric EVPN-VXLAN (`DC-CORP-MAIN`, 2 Spine + 12 Leaf w tym 2 Border Leaf), gotową przejąć 400 serwerów ze starszego Data Center STP/HSRP w 3 falach bez przekroczenia okien SLA i bez pułapek braku wycofania.',
      requirements: [
        'Synteza między-domenowa i uzasadnienie alternatyw: połącz Underlay (`OSPF Area 0 /31` + `BFD` vs `eBGP`), Overlay (`iBGP EVPN RR` + `Symmetric IRB` + `Anycast GW`), BUM (`IR` vs `ASM`), bezpieczeństwo (`Border Leaf VRF-lite NGFW` + selektywny `RT route-leaking`) i podłączenie serwerów (`vPC Anycast VTEP` + `orphan-port suspend`).',
        'Współistnienie Brownfield i bezpieczny most migracyjny: zaprojektuj tymczasowe połączenie migracyjne (para Migration/Border Leaf do rdzenia STP z izolacją BPDU, bezkolizyjnym planem VLAN/VNI i etapowym przejściem HSRP → Anycast GW bez wojen ARP).',
        'Audyt gotowości 25 scenariuszy awarii: udowodnij deterministyczne zachowanie przy awarii spine, izolacji uplinku leaf, utracie vPC peer-link, przełączeniu NGFW i obsłudze cichych hostów.',
        'Obrona kosztów, licencjonowania, automatyzacji i prawa przerwania: uzasadnij licencje NX-OS EVPN, spójność POAP/Ansible, dyscyplinę `checkpoint` i twardą granicę przerwania `T+90 min`.'
      ],
      constraints: [
        'Jeden spójny standard fabryki: zero lokalnych odstępstw per szafa (identyczny `anycast-gateway-mac`, spójny podział TCAM, numeracja VNI `10000+VLAN` / `50000+VRF`).',
        'Odwracalność fal: każda fala migracji utrzymuje zweryfikowane wycofanie <20 min aż do końcowego demontażu mostu.',
        'Simulated Evidence: wszystkie testy macierzy awarii, czasy zbieżności i materiały obronne są oznaczone jako Simulated evidence (Device tested: 0).'
      ],
      deliverables: [
        'Zarządczy plan EVPN HLD (Underlay, Overlay, IRB, BUM, Border, Redundancja).',
        'Lista kontrolna współistnienia Brownfield i 3-falowej migracji.',
        'Macierz dowodów domen awarii, protokół przerwania `T+90 min` i dossier obrony architektonicznej.'
      ],
      gradingRubric: [
        { criterion: 'Spójność między-domenowa EVPN i rygor kompromisów', weight: 25, expectation: 'Harmonizuje underlay, IRB, BUM, Border Leaf NGFW i vPC Anycast VTEP bez sprzeczności.' },
        { criterion: 'Bezpieczeństwo współistnienia Brownfield i przełączania bram', weight: 25, expectation: 'Zapobiega przejęciu STP root, kolizjom ARP HSRP/Anycast GW i asymetrycznemu tranzytowi.' },
        { criterion: 'Macierz awarii i realizm licencji/TCAM', weight: 25, expectation: 'Dowodzi odporności na awarie spine/leaf/peer-link/NGFW oraz gotowości licencji i TCAM NX-OS.' },
        { criterion: 'Obrona zarządcza, prawo przerwania i uczciwość wycofania', weight: 25, expectation: 'Definiuje twarde progi przerwania, uczciwe granice wycofania (restarty TCAM) i zwięzłe uzasadnienia.' }
      ],
      referenceSolution: {
        hldSummary:
          'Zbuduj ustandaryzowaną fabrykę 2-Spine (`9336C-FX2`) + 10 Server Leaf + 2 Border Leaf (`93180YC-FX3` pary vPC, `AS 65250`, OSPF Area 0 `/31` + iBGP EVPN RR, `mtu 9216`, `arp-ether 256`, `anycast-gateway-mac 0000.9999.0001`). Startuj z Ingress Replication (<12 leafów) z zarezerwowanym planem ASM Multicast powyżej 16 leafów. Kieruj `VRF-CORP` (`57001`), `VRF-PCI` (`57002`) i `VRF-DMZ` (`57003`) przez Border Leaf `VRF-lite` do NGFW, zezwalając na RT route-leaking do `VRF-SHARED` (`57000`) wyłącznie dla VRF poza PCI. Współistnienie Brownfield oprzyj na migracyjnej parze vPC z utrzymaniem starego HSRP do momentu przełączenia danego VLAN-u.',
        addressingMatrix: [
          'Standard fabryki: `Lo0` `10.254.250.1–2` (Spine), `.11–22` (Leaf); `Lo1` PIP `10.254.251.11–22` + vPC VIP `.101–106`; Underlay `/31` `10.254.0.0/22`',
          'Plan VRF i L3VNI: `VRF-SHARED` (`57000`), `VRF-CORP` (`57001`), `VRF-PCI` (`57002` — bez RT leakingu), `VRF-DMZ` (`57003`)',
          'Standard VNI: `L2VNI = 10000 + VLAN_ID`, `L3VNI = 57000 + VRF_IDX`',
          'Bramka gotowości Brownfield (Simulated): 0 błędów Type-1 vPC, 100% przejścia `df-bit 8972`, 0 nadpisań next-hop i zapisane `checkpoint` na wszystkich 14 przełącznikach.'
        ],
        validationChecklist:
          '# Simulated evidence (Device tested: 0)\n' +
          '1. Kontrole i etapy: (S1) Potwierdź licencje NX-OS Advantage/EVPN i TCAM `arp-ether` na 12 leafach; (S2) Przetestuj underlay/RR/NVE; (S3) Podłącz most Migration Leaf z izolacją STP; (S4) Przeprowadź 3-falowe przejście VLAN + Anycast GW.\n' +
          '2. Akceptacja macierzy awarii: Zweryfikuj 6 ćwiczeń w pre-prod: restart Spine, odcięcie uplinku Leaf, utrata peer-link + orphan suspend, failover NGFW, przyrost sekwencji vMotion Type-2 oraz test jumbo `df-bit`.\n' +
          '3. Przerwanie i ograniczenia wycofania: Twarde przerwanie `T+90 min`, jeśli strata pakietów >0.5% trwa >30s, `VRF-PCI` uczy się obcych tras lub powstaje podwójna brama HSRP/Anycast. Zmiany TCAM/licencji wymagają restartów w oknie serwisowym.\n' +
          '4. Pytania obronne: (a) Dlaczego `VRF-PCI` jest wykluczony z RT route-leakingu mimo użycia go w `VRF-CORP`? (b) Jak uzasadnić TCO single-fabric EVPN względem utrzymania 3-warstwowego rdzenia vPC? (c) Który scenariusz z 6 testów ma najdłuższy czas odtwarzania i dlaczego?'
      }
    }
  );

  // =========================================================================
  // MIGRATION PROJECTS #20–#24
  // =========================================================================

  // #20: Traditional L2 Spanning-Tree core to routed Spine-Leaf
  regMig(
    {
      id: 'mig-evpn-l2-to-clos',
      title: 'Migration 20: Traditional L2 Spanning-Tree Core → Routed Spine-Leaf Clos Underlay',
      sourcePlatform: 'Legacy 2-Tier/3-Tier STP Core & Distribution Switches (Blocked Uplinks, Single Root Bridge)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spines + 93180YC-FX3 Leaves (Routed `/31` OSPF/eBGP ECMP Underlay)',
      scopeAndRisk:
        'Replace a spanning-tree-blocked L2 core (50% uplink capacity wasted in `BLK` state, broadcast domain spanning all racks) with an all-active routed `/31` ECMP Spine-Leaf underlay. Key operational risks: accidental L2 BPDU leakage across temporary migration trunks causing STP TCN storms or root hijack, asymmetric MTU (`1500` vs `9216`) causing silent jumbo drops, and premature decommissioning of legacy distribution trunks before L3 reachability converges.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dependency Sequencing)',
          name: 'STP Audit, Optical/MTU Verification & Parallel Underlay Staging',
          scope: 'Pre-Migration Baseline, Physical Burn-In & Isolated Clos Underlay',
          steps: [
            'Precheck Dependency Sequence: (1) Audit legacy `show spanning-tree root` and port-channel LACP modes; (2) Verify `mtu 9216` across all new Spine-Leaf `/31` links (`no switchport`, `medium p2p`) before enabling OSPF Area 0 (`network point-to-point`) or eBGP.',
            'Confirm ECMP reachability across all `Loopback0` and `Loopback1` `/32` addresses (`show ip route` shows 2+ equal-cost spine paths) with BFD (`150ms×3`) stable for 48 hours prior to touching legacy traffic.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% of `/31` links pass `ping <peer> df-bit packet-size 9100`, zero STP BPDUs on routed Clos ports, and full ECMP table symmetry.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Migration-Leaf L2/L3 Boundary Bridge & Non-Prod Rack Cutover',
          scope: 'Canary Rack Migration with Hard STP Containment',
          steps: [
            'Attach a single Migration vPC Leaf pair to the legacy STP core via an isolated LACP trunk (`Po90`) configured with `spanning-tree bpduguard` / `bpdufilter` policy per containment plan and `rootguard` on legacy core ports so the new Clos never becomes STP Root.',
            'Migrate 1 non-production rack (`VLAN 190` Sandbox) onto new Leaf ports, validate routed underlay pathing across Spines, and confirm zero TCN spikes in legacy core logs.'
          ],
          exitCriteria: 'Canary rack reaches legacy core and routed Clos peers with <1s failover during single Spine link shut and zero legacy STP topology changes.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Rack-by-Rack Server Re-Homing & Legacy STP Core Decommission',
          scope: 'Phased Rack Drain + Routed Cutover Acceptance',
          steps: [
            'Re-home dual-homed racks in batches of 2 racks per weekend window from legacy STP access/distribution switches onto new Leaf vPC pairs (`mode active`), verifying `show lacp neighbor` `(P)` on both leaves.',
            'Acceptance Tests: Shut 1 Spine (`SPINE-01`) during burn-in to prove ECMP drops traffic onto `SPINE-02` in <200ms (BFD) with zero STP recalculation; then remove `Po90` migration bridge cleanly.'
          ],
          exitCriteria: 'Legacy STP core holds zero live MAC entries; all racks forward east-west over routed ECMP paths with 0% blocked uplinks.'
        }
      ],
      verificationGates: [
        'Gate 1 (Underlay Integrity): Zero `BLK` STP ports on Spine-Leaf fabric uplinks (`no switchport` `/31` everywhere) and `df-bit 9100` pass across every spine path.',
        'Gate 2 (STP Containment): Legacy core logs zero `STP-ROOT-CHANGE` or `TCN` bursts when Migration Bridge `Po90` activates.',
        'Gate 3 (Defense Rubric): Candidate must score 4/4 on: (1) Why `/31` `network point-to-point` eliminates DR election lag, (2) How `rootguard`/BPDU containment stops legacy root hijack, (3) BFD vs IGP timer convergence trade-off, (4) Honest rollback window.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if legacy STP TCN rate exceeds 5/min, if `df-bit` jumbo sweep fails on any spine path, or if canary packet loss exceeds 0.5% for >20s. Rollback & Limitations: Revert physical server patch cords back to preserved legacy STP ports and shut `Po90` (<20 min RTO per 2-rack batch); once legacy distribution chassis are physically decommissioned in Wave 2 end-state, rollback to STP is no longer possible without re-racking.',
      commonFailureTraps: [
        'Leaving Clos Spine-Leaf links as L2 switchports instead of `no switchport` `/31` routed interfaces.',
        'Connecting a migration bridge trunk without `rootguard` on legacy distribution ports, letting a lower-MAC Nexus take STP Root and pull campus traffic through a 10G bridge.',
        'Ignoring OSPF `network point-to-point` on `/31` interfaces, triggering 40-second Wait/DR elections on every link flap.'
      ]
    },
    {
      title: 'Міграція 20: Традиційне L2-ядро Spanning-Tree → Маршрутизована фабрика Spine-Leaf Clos',
      sourcePlatform: 'Застаріле 2/3-рівневе ядро та розподіл STP (заблоковані аплінки, один Root Bridge)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spine + 93180YC-FX3 Leaf (маршрутизований `/31` OSPF/eBGP ECMP Underlay)',
      scopeAndRisk:
        'Замінити заблоковане STP L2-ядро (50% пропускної здатності у стані `BLK`) на повністю активну маршрутизовану `/31` ECMP-фабрику Spine-Leaf. Основні ризики: витік BPDU через тимчасовий міст міграції зі штормом TCN або перехопленням кореня STP, асиметрія MTU (`1500` проти `9216`) і передчасне відключення старих транків до стабілізації L3.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та залежності)',
          name: 'Аудит STP, перевірка оптики/MTU і паралельне тестування Underlay',
          scope: 'Базовий аудит, стендова перевірка та ізольований Clos Underlay',
          steps: [
            'Послідовність залежностей: (1) Перевірити `show spanning-tree root` і режими LACP у старій мережі; (2) Підтвердити `mtu 9216` на всіх нових `/31` лінках (`no switchport`, `medium p2p`) перед запуском OSPF Area 0 (`network point-to-point`) або eBGP.',
            'Переконатися в ECMP-досяжності всіх `Loopback0` і `Loopback1` `/32` зі стабільним BFD (`150ms×3`) протягом 48 годин до перемикання живого трафіку.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% `/31` проходять `ping df-bit packet-size 9100`, нуль BPDU на фабричних лінках і повна симетрія ECMP.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Міграційний міст L2/L3 і перенесення пілотної неробочої стійки',
          scope: 'Пілотна стійка із жорстким стримуванням STP',
          steps: [
            'Підʼєднати міграційну пару vPC Leaf до старого STP-ядра ізольованим транком (`Po90`) із `rootguard` на старих портах і контролем BPDU, щоб нова фабрика не перехопила STP Root.',
            'Перенести 1 тестову стійку (`VLAN 190`) на порти Leaf і перевірити відсутність сплесків TCN у логах старого ядра.'
          ],
          exitCriteria: 'Пілотна стійка має <1с перемикання при відключенні 1 лінка Spine і нуль змін топології STP.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймальні тести)',
          name: 'Постійкове перенесення серверів і виведення STP-ядра',
          scope: 'Хвильове перепідключення та фінальне приймання',
          steps: [
            'Перенести стійки парами у вихідні вікна на нові vPC Leaf (`mode active`), звіряючи статус `(P)` у `show lacp neighbor` на обох вузлах.',
            'Приймальні тести: вимкнути `SPINE-01` під час тесту для підтвердження переходу ECMP на `SPINE-02` за <200мс без перерахунку STP, після чого демонтувати міст `Po90`.'
          ],
          exitCriteria: 'На старому STP-ядрі немає активних MAC; 100% аплінків фабрики працюють в ECMP без блокувань.'
        }
      ],
      verificationGates: [
        'Gate 1 (Цілісність Underlay): нуль портів у `BLK` на фабричних аплінках і успішний тест `df-bit 9100`.',
        'Gate 2 (Стримування STP): відсутність `STP-ROOT-CHANGE` і штормів TCN при активації `Po90`.',
        'Gate 3 (Рубрика захисту): (1) Навіщо `/31` `network point-to-point`, (2) Як `rootguard` блокує перехоплення кореня, (3) Роль BFD проти таймерів IGP, (4) Чесне вікно відкату.'
      ],
      rollbackPlan:
        'Тригер зупинки: частота TCN >5/хв, провал тесту `df-bit` на будь-якому шляху Spine або втрата пакетів >0.5% понад 20с. Відкат і обмеження: повернути патч-корди на збережені порти старого STP і вимкнути `Po90` (RTO <20 хв на 2 стійки); після фізичного демонтажу старого ядра наприкінці Wave 2 повернення до STP неможливе.',
      commonFailureTraps: [
        'Залишення фабричних аплінків L2-портами замість `no switchport` `/31`.',
        'Підключення моста міграції без `rootguard` на старому розподілі, що провокує зміну STP Root.',
        'Ігнорування `network point-to-point` в OSPF на `/31`, що додає 40-секундну затримку вибору DR.'
      ]
    },
    {
      title: 'Migracja 20: Tradycyjny rdzeń L2 Spanning-Tree → Trasowana fabryka Spine-Leaf Clos',
      sourcePlatform: 'Starszy rdzeń/dystrybucja 2/3-warstwowa STP (zablokowane uplinki, pojedynczy Root Bridge)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spine + 93180YC-FX3 Leaf (trasowany `/31` OSPF/eBGP ECMP Underlay)',
      scopeAndRisk:
        'Zastąp blokowany przez STP rdzeń L2 (50% pasma w stanie `BLK`) w pełni aktywnym, trasowanym underlay `/31` ECMP Spine-Leaf. Główne ryzyka: wyciek BPDU przez tymczasowy trunk migracyjny powodujący burze TCN lub przejęcie STP Root, asymetria MTU (`1500` vs `9216`) oraz przedwczesne wyłączenie starych łącz przed pełną zbieżnością L3.',
      waves: [
        {
          wave: 'Wave 0 (Kontrole wstępne i zależności)',
          name: 'Audyt STP, weryfikacja optyki/MTU i równoległe wygrzewanie Underlay',
          scope: 'Linia bazowa, testy fizyczne i izolowany Clos Underlay',
          steps: [
            'Sekwencja zależności: (1) Zaudytuj `show spanning-tree root` oraz tryby LACP w starej sieci; (2) Wymuś `mtu 9216` na wszystkich nowych łączach `/31` (`no switchport`, `medium p2p`) przed uruchomieniem OSPF Area 0 (`network point-to-point`) lub eBGP.',
            'Potwierdź osiągalność ECMP wszystkich `/32` `Loopback0` i `Loopback1` ze stabilnym BFD (`150ms×3`) przez 48 godzin przed dotknięciem ruchu produkcyjnego.'
          ],
          exitCriteria: 'Simulated evidence (Device tested: 0): 100% łącz `/31` przechodzi `ping df-bit packet-size 9100`, zero BPDU na łączach fabryki i pełna symetria ECMP.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Most migracyjny L2/L3 Migration-Leaf i przepięcie szafy nieprodukcyjnej',
          scope: 'Szafa pilotażowa z twardą izolacją STP',
          steps: [
            'Podepnij migracyjną parę vPC Leaf do starego rdzenia STP przez izolowany trunk (`Po90`) z `rootguard` na starych portach i kontrolą BPDU, aby nowy Clos nie przejął roli STP Root.',
            'Przenieś 1 szafę testową (`VLAN 190`) na porty Leaf i potwierdź brak skoków TCN w logach starego rdzenia.'
          ],
          exitCriteria: 'Szafa pilotażowa osiąga failover <1s przy odłączeniu 1 łącza Spine i zero zmian topologii STP.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Przepinanie szaf partiami i wycofanie rdzenia STP',
          scope: 'Etapowe przepięcie szaf + akceptacja trasowanego rdzenia',
          steps: [
            'Przepinaj szafy partiami po 2 w oknach weekendowych na nowe pary vPC Leaf (`mode active`), weryfikując stan `(P)` w `show lacp neighbor` na obu leafach.',
            'Testy akceptacyjne: wyłącz `SPINE-01` w oknie testowym, potwierdzając przejęcie przez `SPINE-02` w <200ms (BFD) bez przeliczania STP, a następnie usuń most `Po90`.'
          ],
          exitCriteria: 'Stary rdzeń STP nie posiada aktywnych adresów MAC; 100% uplinków fabryki działa w ECMP bez blokad.'
        }
      ],
      verificationGates: [
        'Gate 1 (Spójność Underlay): zero portów `BLK` na uplinkach fabryki i pełny test `df-bit 9100`.',
        'Gate 2 (Kontrola STP): brak zdarzeń `STP-ROOT-CHANGE` i burz TCN po włączeniu `Po90`.',
        'Gate 3 (Kryteria obrony): (1) Czemu `/31` `network point-to-point` usuwa opóźnienie elekcji DR, (2) Jak `rootguard` chroni przed przejęciem STP Root, (3) BFD vs timery IGP, (4) Uczciwe okno wycofania.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: TCN >5/min, błąd testu `df-bit` na dowolnej ścieżce Spine lub strata pakietów >0.5% przez >20s. Wycofanie i ograniczenia: przepnij krosy z powrotem na zachowane porty STP i wyłącz `Po90` (RTO <20 min na partię 2 szaf); po fizycznej likwidacji starych przełączników pod koniec Wave 2 powrót do STP nie jest możliwy.',
      commonFailureTraps: [
        'Pozostawienie uplinków Spine-Leaf jako portów L2 zamiast `no switchport` `/31`.',
        'Podpięcie mostu migracyjnego bez `rootguard` na starej dystrybucji, co powoduje przejęcie roli STP Root.',
        'Pominięcie `network point-to-point` w OSPF na `/31`, skutkujące 40-sekundową elekcją DR przy każdym flappie.'
      ]
    }
  );

  // #21: VLAN-based segmentation to VXLAN L2VNI/L3VNI
  regMig(
    {
      id: 'mig-evpn-vlan-to-vxlan',
      title: 'Migration 21: Classic VLAN/VRF-Lite Segmentation → VXLAN L2VNI & L3VNI Fabric Overlay',
      sourcePlatform: 'Classic 802.1Q VLAN Trunks & Hop-by-Hop VRF-Lite Sub-Interfaces Across Distribution/Core',
      targetPlatform: 'EVPN-VXLAN L2VNI (`vn-segment`) + Tenant VRF/L3VNI (`associate-vrf`) Overlay',
      scopeAndRisk:
        'Replace rigid rack-bound 802.1Q VLAN trunks and hop-by-hop `VRF-lite` sub-interfaces (capped at 4094 VLANs and plagued by manual per-switch trunk pruning) with VXLAN L2VNIs (`10000+`) and VRF L3VNIs (`50000+`). Key risks: VLAN-to-VNI mapping collisions across leaves, missing `vn-segment` on a leaf causing silent `nve1` blackholes, and forgotten `system dot1q-tunnel` / `vni` scope mismatches.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dependency Sequencing)',
          name: 'VLAN/VRF Registry Audit, VNI Naming Standard & TCAM Prep',
          scope: 'Deterministic Mapping & Switch Hardware Readiness',
          steps: [
            'Dependency Order: (1) Inventory every active VLAN and `VRF-lite` instance; (2) Lock a deterministic schema (`L2VNI = 10000 + VLAN`, `L3VNI = 50000 + VRF_ID`); (3) Confirm `nv overlay evpn`, `vn-segment-vlan-based`, and `arp-ether` TCAM carving on all leaves.',
            'Pre-stage `vrf context` + `vni <L3VNI>` + `rd auto` + `route-target` on leaves before instantiating customer L2VNIs.'
          ],
          exitCriteria: 'Zero duplicate VNI allocations in IPAM/NetBox; `show nve vni` shows all L3VNIs UP (`CP` control-plane) across target leaves.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Single Tenant VRF (`VRF-QA`) + 2 L2VNIs Overlay Validation',
          scope: 'Canary VRF L2/L3 VNI Bring-Up & Cross-Rack Reachability',
          steps: [
            'Enable `vn-segment` on `VLAN 210/211` (`L2VNI 10210/10211`) in `VRF-QA` (`L3VNI 50010`), bind to `nve1` (`member vni 10210`, `member vni 50010 associate-vrf`), and migrate QA test VMs across 2 racks.',
            'Verify Type-2 MAC/IP and Type-3 IMET advertisement in `show bgp l2vpn evpn` without stretching `VLAN 210` over spine uplinks.'
          ],
          exitCriteria: 'QA servers in `VLAN 210` (Rack 1) and `VLAN 211` (Rack 4) communicate at wire speed via `L3VNI 50010` with zero `VRF-lite` sub-interfaces on spines.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Tenant VRF Batches, VRF-Lite Retirement & Consistency Audit',
          scope: 'Production Tenant Migration & Per-Leaf Parity Verification',
          steps: [
            'Migrate remaining application VLANs/VRFs in 3 scheduled waves, keeping legacy `VRF-lite` hops active only on the Border Leaf edge where external routers/firewalls terminate.',
            'Acceptance Tests: Audit `show nve vni` + `show bgp l2vpn evpn` across all leaves to confirm identical `vn-segment` bindings and zero cross-VRF prefix bleed.'
          ],
          exitCriteria: '100% internal rack-to-rack `VRF-lite` trunks retired; all tenant segmentation enforced natively by VXLAN L2VNI/L3VNI headers.'
        }
      ],
      verificationGates: [
        'Gate 1 (Binding Consistency): Every leaf hosting `VLAN X` maps it to the EXACT same `vn-segment` across the fabric.',
        'Gate 2 (L3VNI Association): `show nve vni` confirms every tenant L3VNI displays `Type: L3` and `VRF` bound (`associate-vrf`).',
        'Gate 3 (Defense Rubric): Candidate must explain: (1) Why VLAN IDs are locally significant per leaf while VNIs are fabric-global, (2) Why `L3VNI` needs its own dummy internal VLAN, (3) How VNI isolation scales past 4094 segments, (4) Rollback limits if local VLAN IDs were reused.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if any `member vni` enters `Down` state, if mismatched `vn-segment` causes cross-VLAN bleed, or if cross-VRF leakage appears. Rollback & Limitations: Remove `vn-segment` / `member vni` for the impacted wave and restore `VRF-lite` sub-interfaces from `checkpoint`; if two racks reused the same local `VLAN ID` for different VNIs in Wave 2, rolling back onto a shared L2 trunk requires VLAN renumbering first.',
      commonFailureTraps: [
        'Configuring different `vn-segment` numbers for the same logical L2 segment on two leaves (silent packet drop at egress VTEP).',
        'Forgetting `associate-vrf` under `interface nve1` for the L3VNI (L2 bridging works, cross-subnet L3 routing fails silently).',
        'Allocating a real host-facing VLAN ID as the dummy L3VNI SVI VLAN instead of reserving dedicated `3900–3999` internal transit VLANs.'
      ]
    },
    {
      title: 'Міграція 21: Класична сегментація VLAN/VRF-Lite → Overlay VXLAN L2VNI та L3VNI',
      sourcePlatform: 'Класичні транки 802.1Q VLAN та покрокові підінтерфейси VRF-Lite між розподілом і ядром',
      targetPlatform: 'EVPN-VXLAN L2VNI (`vn-segment`) + клієнтські VRF/L3VNI (`associate-vrf`)',
      scopeAndRisk:
        'Замінити жорсткі транки 802.1Q і ручні підінтерфейси `VRF-lite` на VXLAN L2VNI (`10000+`) та VRF L3VNI (`50000+`). Основні ризики: розбіжність відображення VLAN→VNI між листами, забутий `associate-vrf` на `nve1` (тихе зникнення L3-маршрутизації) і колізії службових транзитних VLAN для L3VNI.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та залежності)',
          name: 'Аудит VLAN/VRF, стандарт нумерації VNI і підготовка TCAM',
          scope: 'Детермінована схема і готовність апаратної платформи',
          steps: [
            'Послідовність залежностей: (1) Інвентаризувати всі VLAN і `VRF-lite`; (2) Закріпити правило (`L2VNI = 10000 + VLAN`, `L3VNI = 50000 + VRF_ID`); (3) Увімкнути `nv overlay evpn`, `vn-segment-vlan-based` і перевірити TCAM `arp-ether`.',
            'Попередньо створити `vrf context` + `vni <L3VNI>` + `rd auto` + `route-target` до перенесення користувацьких L2VNI.'
          ],
          exitCriteria: 'Нуль дублікатів VNI в IPAM; `show nve vni` показує всі L3VNI у стані UP (`CP`).'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Пілотний VRF (`VRF-QA`) + 2 L2VNI в Overlay',
          scope: 'Запуск тестового VRF та перевірка міжстійкового L2/L3',
          steps: [
            'Привʼязати `vn-segment` до `VLAN 210/211` (`L2VNI 10210/10211`) у `VRF-QA` (`L3VNI 50010`), додати в `nve1` (`associate-vrf`) і перенести тестові ВМ між 2 стійками.',
            'Перевірити Type-2 і Type-3 IMET у `show bgp l2vpn evpn` без протягування `VLAN 210` через аплінки Spine.'
          ],
          exitCriteria: 'Сервери `VLAN 210` і `VLAN 211` у різних стійках обмінюються трафіком через `L3VNI 50010` без `VRF-lite` на Spine.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймальні тести)',
          name: 'Хвильове перенесення VRF, демонтаж внутрішнього VRF-Lite і аудит',
          scope: 'Перехід продуктивних орендарів і звірка консистентності',
          steps: [
            'Перенести робочі VLAN/VRF у 3 хвилі, залишивши `VRF-lite` лише на Border Leaf для зовнішніх маршрутизаторів і фаєрволів.',
            'Приймальні тести: звірити `show nve vni` і `show bgp l2vpn evpn` на всіх листах на ідентичність `vn-segment` і відсутність витоків між VRF.'
          ],
          exitCriteria: '100% внутрішніх міжстійкових `VRF-lite` транків виведено; вся ізоляція працює через VXLAN L2VNI/L3VNI.'
        }
      ],
      verificationGates: [
        'Gate 1 (Узгодженість привʼязок): кожен лист із `VLAN X` має однаковий `vn-segment`.',
        'Gate 2 (Привʼязка L3VNI): `show nve vni` показує `Type: L3` і привʼязаний VRF (`associate-vrf`).',
        'Gate 3 (Рубрика захисту): (1) Чому VLAN локальний на листі, а VNI глобальний у фабриці, (2) Навіщо L3VNI власний службовий VLAN, (3) Масштабування понад 4094 сегментів, (4) Обмеження відкату при повторному використанні локальних VLAN ID.'
      ],
      rollbackPlan:
        'Тригер зупинки: перехід `member vni` у `Down`, розбіжність `vn-segment` або витік маршрутів між VRF. Відкат і обмеження: прибрати `vn-segment`/`member vni` для поточної хвилі й відновити `VRF-lite` із `checkpoint`; якщо в різних стійках уже повторно використали однаковий локальний VLAN ID для різних VNI, відкат на спільний L2-транк неможливий без перенумерації.',
      commonFailureTraps: [
        'Різні номери `vn-segment` для одного сегмента на різних листах.',
        'Забуття `associate-vrf` під `interface nve1` для L3VNI (L2 працює, L3 мовчки падає).',
        'Використання користувацького VLAN ID для транзитного SVI L3VNI замість зарезервованого діапазону `3900–3999`.'
      ]
    },
    {
      title: 'Migracja 21: Klasyczna segmentacja VLAN/VRF-Lite → Overlay VXLAN L2VNI i L3VNI',
      sourcePlatform: 'Klasyczne trunki 802.1Q VLAN i podinterfejsy VRF-Lite hop-by-hop między dystrybucją a rdzeniem',
      targetPlatform: 'EVPN-VXLAN L2VNI (`vn-segment`) + VRF/L3VNI najemców (`associate-vrf`)',
      scopeAndRisk:
        'Zastąp sztywne trunki 802.1Q i ręczne podinterfejsy `VRF-lite` nakładką VXLAN L2VNI (`10000+`) oraz VRF L3VNI (`50000+`). Główne ryzyka: niezgodne mapowanie VLAN→VNI między leafami, pominięcie `associate-vrf` na `nve1` (ciche czarne dziury L3) i kolizje technicznych VLAN-ów tranzytowych L3VNI.',
      waves: [
        {
          wave: 'Wave 0 (Kontrole wstępne i zależności)',
          name: 'Audyt VLAN/VRF, standard numeracji VNI i przygotowanie TCAM',
          scope: 'Deterministyczne mapowanie i gotowość sprzętowa leafów',
          steps: [
            'Kolejność zależności: (1) Zinwentaryzuj wszystkie VLAN-y i instancje `VRF-lite`; (2) Zatwierdź schemat (`L2VNI = 10000 + VLAN`, `L3VNI = 50000 + VRF_ID`); (3) Zweryfikuj `nv overlay evpn`, `vn-segment-vlan-based` i TCAM `arp-ether`.',
            'Wstępnie utwórz `vrf context` + `vni <L3VNI>` + `rd auto` + `route-target` przed konfiguracją L2VNI klientów.'
          ],
          exitCriteria: 'Zero duplikatów VNI w IPAM; `show nve vni` pokazuje wszystkie L3VNI w stanie UP (`CP`).'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Pilotażowy VRF (`VRF-QA`) + 2 L2VNI w Overlay',
          scope: 'Uruchomienie testowego VRF i łączności L2/L3 między szafami',
          steps: [
            'Skonfiguruj `vn-segment` dla `VLAN 210/211` (`L2VNI 10210/10211`) w `VRF-QA` (`L3VNI 50010`), podepnij pod `nve1` (`associate-vrf`) i zmigruj testowe VM w 2 szafach.',
            'Potwierdź trasy Type-2 oraz Type-3 IMET w `show bgp l2vpn evpn` bez rozciągania `VLAN 210` na uplinkach Spine.'
          ],
          exitCriteria: 'Serwery w `VLAN 210` i `VLAN 211` w różnych szafach komunikują się z pełną prędkością przez `L3VNI 50010` bez `VRF-lite` na Spine.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Partie produkcyjne VRF, wycofanie wewnętrznego VRF-Lite i audyt spójności',
          scope: 'Migracja najemców produkcyjnych i weryfikacja leafów',
          steps: [
            'Przenieś pozostałe VLAN-y i VRF w 3 falach, utrzymując `VRF-lite` wyłącznie na brzegu Border Leaf do zewnętrznych routerów/zapór.',
            'Testy akceptacyjne: zweryfikuj `show nve vni` i `show bgp l2vpn evpn` na wszystkich leafach pod kątem zgodności `vn-segment` i braku wycieków między VRF.'
          ],
          exitCriteria: '100% wewnętrznych trunków `VRF-lite` wycofanych; cała izolacja wymuszana przez nagłówki VXLAN L2VNI/L3VNI.'
        }
      ],
      verificationGates: [
        'Gate 1 (Spójność mapowania): każdy leaf obsługujący `VLAN X` przypisuje mu ten sam `vn-segment`.',
        'Gate 2 (Powiązanie L3VNI): `show nve vni` wykazuje `Type: L3` i przypięty VRF (`associate-vrf`).',
        'Gate 3 (Kryteria obrony): (1) Czemu VLAN ma znaczenie lokalne, a VNI globalne w fabryce, (2) Po co L3VNI potrzebuje własnego VLAN-u technicznego, (3) Skalowanie ponad 4094 segmentów, (4) Ograniczenia wycofania przy ponownym użyciu lokalnych VLAN ID.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: przejście `member vni` w `Down`, niezgodność `vn-segment` lub wyciek tras między VRF. Wycofanie i ograniczenia: usuń `vn-segment`/`member vni` dla bieżącej fali i przywróć `VRF-lite` z `checkpoint`; jeśli w różnych szafach wykorzystano już ten sam lokalny VLAN ID dla różnych VNI, powrót na wspólny trunk L2 wymaga najpierw renumeracji VLAN-ów.',
      commonFailureTraps: [
        'Różne numery `vn-segment` dla tego samego segmentu logicznego na dwóch leafach.',
        'Pominięcie `associate-vrf` pod `interface nve1` dla L3VNI (L2 działa, routing L3 ginie po cichu).',
        'Użycie produkcyjnego VLAN ID jako technicznego SVI dla L3VNI zamiast zarezerwowanej puli `3900–3999`.'
      ]
    }
  );

  // #22: Multicast Flood-and-Learn VXLAN to MP-BGP EVPN control plane
  regMig(
    {
      id: 'mig-evpn-floodlearn-to-evpn',
      title: 'Migration 22: Multicast Flood-and-Learn VXLAN → MP-BGP EVPN Control Plane (ARP Suppression & Host-Route Learning)',
      sourcePlatform: 'Data-Plane Flood-and-Learn VXLAN (`nve1` Multicast-Only, Zero BGP EVPN)',
      targetPlatform: 'MP-BGP EVPN Control-Plane VXLAN (`l2vpn evpn`, `host-reachability protocol bgp`, `suppress-arp`)',
      scopeAndRisk:
        'Upgrade an existing data-plane Flood-and-Learn VXLAN fabric (which relies on multicast flooding for all unknown unicast/ARP learning and lacks distributed L3 IRB) to an MP-BGP EVPN control plane. Critical hazards: NX-OS refuses mixing data-plane and BGP control-plane `host-reachability` arbitrarily per VNI without brief NVE churn; enabling `suppress-arp` before carving `arp-ether` TCAM causes silent ARP blackholes; legacy multicast groups must stay clean during Type-3 IMET transition.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dependency Sequencing)',
          name: 'TCAM Carving, Spine RR Bring-Up & BGP L2VPN EVPN Staging',
          scope: 'Control-Plane Readiness Before Touching `nve1`',
          steps: [
            'Dependency Order: (1) Carve `hardware access-list tcam region arp-ether 256` on leaves (rolling vPC reload one peer at a time via GIR); (2) Enable `nv overlay evpn` + `feature bgp` + `address-family l2vpn evpn` with Spines as RRs (`retain route-target all`).',
            'Verify all BGP EVPN sessions reach `Established` while `nve1` still operates in legacy Flood-and-Learn mode (zero data-plane impact).'
          ],
          exitCriteria: 'All leaves show `Established` on `show bgp l2vpn evpn summary` and `arp-ether 256` active across every vPC pair.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Canary VNI Cutover (`host-reachability protocol bgp` + `suppress-arp`)',
          scope: 'Single Non-Critical VNI Control-Plane Transition',
          steps: [
            'Enable `host-reachability protocol bgp` under `interface nve1` and add `evpn` `vni <L2VNI> l2` + `rd auto` + `route-target both auto` on canary `VNI 10410` across leaves.',
            'Verify Type-2 MAC/IP and Type-3 IMET population in `show bgp l2vpn evpn`, then enable `suppress-arp` on `VNI 10410` and test ARP resolution + VM mobility.'
          ],
          exitCriteria: '`show nve vni 10410` displays `CP` (Control Plane) mode; ARP broadcast count across spines drops >80% with zero silent-host reachability loss.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Remaining VNI Cutover, L3VNI IRB Activation & Legacy Flood Audit',
          scope: 'Full Fabric Control-Plane Migration & Verification',
          steps: [
            'Migrate remaining VNIs in scheduled batches, activating `suppress-arp` only after verifying `l2route` Type-2 sync for each batch.',
            'Acceptance Tests: Confirm `show nve peers` shows `LearnMode: CP`, trigger a synthetic duplicate MAC (`5 moves`) to verify EVPN duplicate-detection alerts fire cleanly, and verify unknown-unicast policy.'
          ],
          exitCriteria: '100% of VNIs operate under `host-reachability protocol bgp`; zero data-plane `DP` remote MAC learning remains.'
        }
      ],
      verificationGates: [
        'Gate 1 (TCAM & BGP Readiness): `arp-ether` carved and `l2vpn evpn` peering `Established` before touching `interface nve1`.',
        'Gate 2 (CP Mode Parity): `show nve peers` and `show nve vni` report `CP` (not `DP`) on every migrated VNI across all leaves.',
        'Gate 3 (Defense Rubric): Candidate must justify: (1) Why data-plane Flood-and-Learn fails to scale ARP and VM mobility, (2) Order of `host-reachability protocol bgp` vs `suppress-arp`, (3) Role of Type-3 IMET vs existing multicast groups, (4) Reload-dependent TCAM rollback limits.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if `suppress-arp` drops host ARP replies, if `nve1` flaps all peers upon switching `host-reachability`, or if `l2route` fails to sync Type-2 entries. Rollback & Limitations: Removing `suppress-arp` and `host-reachability protocol bgp` restores Flood-and-Learn (`DP`) mode per maintenance wave (`checkpoint`); however, reverting TCAM `arp-ether` carving requires switch reloads.',
      commonFailureTraps: [
        'Enabling `suppress-arp` on `nve1` before carving `arp-ether` TCAM (NX-OS rejects or silently fails ARP suppression hardware programming).',
        'Forgetting `send-community extended` on BGP EVPN neighbors, stripping Route Targets so leaves receive EVPN routes and drop them.',
        'Mixing `DP` Flood-and-Learn on one leaf and `CP` EVPN on another leaf for the same L2VNI (asymmetric MAC learning blackhole).'
      ]
    },
    {
      title: 'Міграція 22: VXLAN Flood-and-Learn (Multicast) → Площина керування MP-BGP EVPN (ARP Suppression)',
      sourcePlatform: 'VXLAN Flood-and-Learn у площині даних (`nve1` лише Multicast, без BGP EVPN)',
      targetPlatform: 'VXLAN із площиною керування MP-BGP EVPN (`l2vpn evpn`, `host-reachability protocol bgp`, `suppress-arp`)',
      scopeAndRisk:
        'Перевести діючу фабрику Flood-and-Learn VXLAN (де вивчення MAC і ARP залежить від флудингу multicast) на площину керування MP-BGP EVPN. Критичні ризики: перемикання `host-reachability` може короткочасно скидати пірів `nve1`; увімкнення `suppress-arp` без нарізки TCAM `arp-ether` ламає ARP; змішування режимів `DP` і `CP` на одному VNI створює чорні діри.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та залежності)',
          name: 'Нарізка TCAM, підняття Spine RR і підготовка BGP L2VPN EVPN',
          scope: 'Готовність площини керування до змін на `nve1`',
          steps: [
            'Послідовність залежностей: (1) Нарізати `hardware access-list tcam region arp-ether 256` (почергове перезавантаження пар vPC через GIR); (2) Увімкнути `nv overlay evpn`, `feature bgp` і `address-family l2vpn evpn` зі Spine RR (`retain route-target all`).',
            'Переконатися, що всі сесії BGP EVPN у стані `Established`, поки `nve1` усе ще працює у режимі Flood-and-Learn.'
          ],
          exitCriteria: 'Усі листи мають `Established` у `show bgp l2vpn evpn summary` та активну нарізку `arp-ether 256`.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Пілотний перехід VNI (`host-reachability protocol bgp` + `suppress-arp`)',
          scope: 'Переведення одного некритичного VNI на контроль EVPN',
          steps: [
            'Увімкнути `host-reachability protocol bgp` під `interface nve1` і додати `evpn vni 10410 l2` (`rd auto`, `route-target both auto`) на листах.',
            'Перевірити Type-2 MAC/IP і Type-3 IMET у `show bgp l2vpn evpn`, після чого увімкнути `suppress-arp` на `VNI 10410`.'
          ],
          exitCriteria: '`show nve vni 10410` показує режим `CP`; кількість ARP-броадкастів через Spine падає >80%.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймальні тести)',
          name: 'Переведення решти VNI, активація L3VNI та аудит режиму CP',
          scope: 'Повний перехід на площину керування EVPN',
          steps: [
            'Перевести решту VNI пакетами, вмикаючи `suppress-arp` лише після підтвердження синхронізації Type-2 у `l2route`.',
            'Приймальні тести: підтвердити `LearnMode: CP` у `show nve peers` і перевірити виявлення дублікатів MAC (`5 moves`).'
          ],
          exitCriteria: '100% VNI працюють у `host-reachability protocol bgp`; нуль `DP`-вивчення віддалених MAC.'
        }
      ],
      verificationGates: [
        'Gate 1 (Готовність TCAM і BGP): `arp-ether` нарізано та `l2vpn evpn` у `Established` до змін на `nve1`.',
        'Gate 2 (Паритет режиму CP): `show nve peers` і `show nve vni` показують `CP` на всіх листах.',
        'Gate 3 (Рубрика захисту): (1) Чому Flood-and-Learn не масштабує ARP і мобільність, (2) Порядок `host-reachability` і `suppress-arp`, (3) Роль Type-3 IMET, (4) Обмеження відкату TCAM через reload.'
      ],
      rollbackPlan:
        'Тригер зупинки: `suppress-arp` блокує ARP-відповіді, масовий флап `nve1` або несинхронізація `l2route`. Відкат і обмеження: видалення `suppress-arp` і `host-reachability protocol bgp` повертає `DP` Flood-and-Learn через `checkpoint`; скасування змін TCAM `arp-ether` потребує перезавантаження комутаторів.',
      commonFailureTraps: [
        'Увімкнення `suppress-arp` до нарізки TCAM `arp-ether`.',
        'Забуття `send-community extended` на сусідах BGP EVPN (маршрути приходять без RT і відкидаються).',
        'Змішування `DP` на одному листі та `CP` на іншому для одного L2VNI.'
      ]
    },
    {
      title: 'Migracja 22: Multicast Flood-and-Learn VXLAN → Płaszczyzna sterowania MP-BGP EVPN (ARP Suppression)',
      sourcePlatform: 'Data-Plane Flood-and-Learn VXLAN (`nve1` wyłącznie Multicast, brak BGP EVPN)',
      targetPlatform: 'VXLAN z płaszczyzną sterowania MP-BGP EVPN (`l2vpn evpn`, `host-reachability protocol bgp`, `suppress-arp`)',
      scopeAndRisk:
        'Zmodernizuj istniejącą fabrykę Flood-and-Learn VXLAN (opartą na zalewaniu multicastowym dla ARP i nieznanego unicastu) do płaszczyzny sterowania MP-BGP EVPN. Krytyczne zagrożenia: przełączenie `host-reachability` może wywołać krótkie przestrojenie `nve1`; włączenie `suppress-arp` przed podziałem TCAM `arp-ether` powoduje czarne dziury ARP; mieszanie trybu `DP` i `CP` na tym samym VNI zrywa naukę MAC.',
      waves: [
        {
          wave: 'Wave 0 (Kontrole wstępne i zależności)',
          name: 'Podział TCAM, uruchomienie Spine RR i przygotowanie BGP L2VPN EVPN',
          scope: 'Gotowość Control-Plane przed modyfikacją `nve1`',
          steps: [
            'Kolejność zależności: (1) Wydziel `hardware access-list tcam region arp-ether 256` na leafach (kroczący restart par vPC przez GIR); (2) Włącz `nv overlay evpn`, `feature bgp` i `address-family l2vpn evpn` ze Spine RR (`retain route-target all`).',
            'Potwierdź stan `Established` wszystkich sesji BGP EVPN, gdy `nve1` nadal pracuje w trybie Flood-and-Learn.'
          ],
          exitCriteria: 'Wszystkie leafy mają `Established` w `show bgp l2vpn evpn summary` oraz aktywny podział `arp-ether 256`.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Przełączenie pilotażowego VNI (`host-reachability protocol bgp` + `suppress-arp`)',
          scope: 'Migracja jednego niekrytycznego VNI pod kontrolę EVPN',
          steps: [
            'Włącz `host-reachability protocol bgp` pod `interface nve1` i dodaj `evpn vni 10410 l2` (`rd auto`, `route-target both auto`) na leafach.',
            'Zweryfikuj wpisy Type-2 MAC/IP i Type-3 IMET w `show bgp l2vpn evpn`, a następnie włącz `suppress-arp` na `VNI 10410`.'
          ],
          exitCriteria: '`show nve vni 10410` raportuje tryb `CP`; ruch ARP broadcast przez Spine spada o >80% bez utraty cichych hostów.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Migracja pozostałych VNI, aktywacja L3VNI i audyt trybu CP',
          scope: 'Pełne przejście na Control-Plane EVPN',
          steps: [
            'Migruj kolejne VNI partiami, włączając `suppress-arp` dopiero po potwierdzeniu synchronizacji Type-2 w `l2route`.',
            'Testy akceptacyjne: potwierdź `LearnMode: CP` w `show nve peers` i przetestuj alerty detekcji duplikatów MAC (`5 moves`).'
          ],
          exitCriteria: '100% VNI działa z `host-reachability protocol bgp`; zero zdalnej nauki MAC w trybie `DP`.'
        }
      ],
      verificationGates: [
        'Gate 1 (Gotowość TCAM i BGP): `arp-ether` wydzielone i `l2vpn evpn` w stanie `Established` przed zmianą `nve1`.',
        'Gate 2 (Parytet trybu CP): `show nve peers` i `show nve vni` wykazują `CP` na wszystkich leafach.',
        'Gate 3 (Kryteria obrony): (1) Dlaczego Flood-and-Learn nie skaluje ARP i mobilności, (2) Kolejność `host-reachability` vs `suppress-arp`, (3) Rola Type-3 IMET, (4) Ograniczenia wycofania TCAM wymagające restartu.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: `suppress-arp` wycina odpowiedzi ARP, `nve1` zrzuca wszystkich peerów lub `l2route` nie synchronizuje Type-2. Wycofanie i ograniczenia: usunięcie `suppress-arp` i `host-reachability protocol bgp` przywraca tryb `DP` Flood-and-Learn z `checkpoint`; cofnięcie podziału TCAM `arp-ether` wymaga restartu przełączników.',
      commonFailureTraps: [
        'Włączenie `suppress-arp` przed wydzieleniem TCAM `arp-ether`.',
        'Pominięcie `send-community extended` na sąsiadach BGP EVPN (trasy bez RT są odrzucane).',
        'Mieszanie `DP` na jednym leafie i `CP` na drugim dla tego samego L2VNI.'
      ]
    }
  );

  // #23: Centralized Core SVI/HSRP gateway to Distributed Anycast Gateway + Symmetric IRB
  regMig(
    {
      id: 'mig-evpn-centralized-to-dist-gw',
      title: 'Migration 23: Centralized Core SVI/HSRP Gateways → Distributed Anycast Gateway + Symmetric IRB',
      sourcePlatform: 'Centralized Core/Aggregation SVI + HSRPv2 Gateways (Tromboning East-West L3 Traffic)',
      targetPlatform: 'Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) + Symmetric IRB (`L3VNI`)',
      scopeAndRisk:
        'Decommission centralized HSRP SVIs on legacy core/aggregation switches and move default gateways directly onto every Nexus Leaf SVI via EVPN Distributed Anycast Gateway + Symmetric IRB. High-severity hazards: having BOTH legacy HSRP VIP and EVPN Anycast Gateway IP active on the same L2 segment simultaneously causes immediate ARP/MAC wars across the entire subnet; forgetting `no ip redirects` or mismatched `anycast-gateway-mac` breaks east-west routing.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dependency Sequencing)',
          name: 'HSRP Inventory, Transit L3VNI Staging & Shutdown Anycast SVI Prep',
          scope: 'Zero-Collision Gateway Pre-Staging',
          steps: [
            'Dependency Order: (1) Export every legacy HSRP SVI IP, mask, DHCP relay (`ip helper-address`), and inbound/outbound ACL; (2) Deploy global `fabric forwarding anycast-gateway-mac` and transit `L3VNI` (`associate-vrf`) across all leaves.',
            'Pre-configure new leaf Anycast Gateway SVIs (`fabric forwarding mode anycast-gateway`, `ip dhcp relay address`) in strict `shutdown` state and save `checkpoint pre-gw-cutover`.'
          ],
          exitCriteria: 'All transit L3VNIs UP (`CP`), DHCP relay targets reachable from leaves, and zero duplicate IP/ARP alerts (new SVIs still `shutdown`).'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Single-Subnet Atomic Gateway Swing (`VLAN 150` Dev/Test)',
          scope: 'Atomic `shut HSRP` → `no shut Anycast GW` + GARP Verification',
          steps: [
            'During change window, simultaneously `shutdown` the legacy Core HSRP SVI on both core peers AND run `no shutdown` on the Leaf Anycast Gateway SVIs for `VLAN 150` via pre-staged Ansible/NX-OS script.',
            'Verify legacy core withdraws `10.150.0.0/24` while Border/Leaves advertise Type-2/Type-5 routes, flush stale ARP on pilot hosts if needed, and confirm direct leaf-to-leaf Symmetric IRB pathing.'
          ],
          exitCriteria: 'Pilot subnet reaches local Anycast GW MAC (`0000.xxxx.xxxx`) with <2s cutover blip and zero east-west tromboning through legacy core.'
        },
        {
          wave: 'Wave 2 (Production Waves & Acceptance Tests)',
          name: 'Batched Production SVI Cutover & Border Return-Path Handover',
          scope: 'All Subnets Cut Over + East-West IRB Acceptance',
          steps: [
            'Cut over remaining production VLAN gateways in 3 logical application batches (`App`, `DB`, `DMZ`), retiring legacy core static/IGP subnet advertisements batch-by-batch.',
            'Acceptance Tests: Confirm `traceroute` between two subnets on different leaves shows 1 routed hop (ingress leaf → egress leaf via `L3VNI`) instead of detouring via legacy core.'
          ],
          exitCriteria: 'Zero HSRP SVIs remain active on legacy core; 100% of subnets route via Distributed Anycast Gateway + Symmetric IRB.'
        }
      ],
      verificationGates: [
        'Gate 1 (No Dual-Active GW): Never allow legacy HSRP SVI and EVPN Anycast SVI `no shutdown` simultaneously on the same bridged L2 segment.',
        'Gate 2 (Anycast MAC Uniformity): `show fabric forwarding` confirms identical virtual gateway MAC on 100% of leaves.',
        'Gate 3 (Defense Rubric): Candidate must justify: (1) Why HSRP/VRRP is eliminated in EVPN Anycast GW, (2) Why `ip dhcp relay` source/option-82 behavior changes when distributed on leaves, (3) How Symmetric IRB eliminates core tromboning, (4) Atomic rollback procedure.'
      ],
      rollbackPlan:
        'Abort Trigger: Immediate abort if dual-gateway ARP oscillation occurs, if DHCP renewals fail on migrated hosts, or if >2s outage persists past cutover step. Rollback & Limitations: Execute reverse atomic script (`shutdown` Leaf Anycast SVIs, `no shutdown` legacy HSRP SVIs, clear stale host/switch ARP); once legacy core L3 uplinks to Border/NGFW are removed in Wave 2 end-state, rollback requires restoring Border routing.',
      commonFailureTraps: [
        'Enabling Anycast Gateway SVIs before shutting down legacy HSRP SVIs on the bridged VLAN (ARP war between HSRP `0000.0c9f.fxxx` MAC and Anycast MAC).',
        'Forgetting to convert IOS `ip helper-address` to NX-OS `ip dhcp relay address` + `ip dhcp relay source-interface loopback` (breaking DHCP across VXLAN).',
        'Missing `no ip redirects` on Anycast SVIs or omitting `L3VNI` `associate-vrf` on one leaf.'
      ]
    },
    {
      title: 'Міграція 23: Централізовані шлюзи Core SVI/HSRP → Distributed Anycast Gateway + Symmetric IRB',
      sourcePlatform: 'Централізовані SVI + HSRPv2 шлюзи на ядрі/агрегації (тромбонінг east-west трафіку)',
      targetPlatform: 'Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) + Symmetric IRB (`L3VNI`)',
      scopeAndRisk:
        'Вивести централізовані HSRP SVI на старому ядрі й перенести шлюзи за замовчуванням безпосередньо на кожен Leaf через EVPN Distributed Anycast Gateway + Symmetric IRB. Критичні загрози: одночасна активність старого HSRP VIP і EVPN Anycast GW в одному L2-сегменті викликає негайну війну ARP/MAC; забутий `ip dhcp relay` або різний `anycast-gateway-mac` ламають мережу.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та залежності)',
          name: 'Інвентаризація HSRP, підготовка L3VNI і попереднє створення SVI у shutdown',
          scope: 'Безконфліктна підготовка шлюзів',
          steps: [
            'Послідовність залежностей: (1) Вивантажити всі IP/маски HSRP SVI, DHCP relay та ACL; (2) Розгорнути глобальний `fabric forwarding anycast-gateway-mac` і транзитний `L3VNI` (`associate-vrf`) на всіх листах.',
            'Заздалегідь створити нові Anycast SVI на листах у стані `shutdown` і зняти `checkpoint pre-gw-cutover`.'
          ],
          exitCriteria: 'Усі транзитні L3VNI у стані UP (`CP`), DHCP-сервери доступні з листів, конфліктів IP/ARP немає.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Атомарне перемикання шлюзу однієї підмережі (`VLAN 150` Dev/Test)',
          scope: 'Атомарний перехід `shut HSRP` → `no shut Anycast GW`',
          steps: [
            'У вікно змін одночасно виконати `shutdown` старого HSRP SVI на обох вузлах ядра та `no shutdown` Anycast GW SVI на листах для `VLAN 150`.',
            'Перевірити відкликання маршруту зі старого ядра, появу Type-2/Type-5 на листах і пряме маршрутування Symmetric IRB між стійками.'
          ],
          exitCriteria: 'Пілотна підмережа бачить Anycast GW MAC із перервою <2с і нульовим тромбонінгом через старе ядро.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі та приймальні тести)',
          name: 'Пакетне перемикання робочих SVI та здача маршрутизації периметра',
          scope: 'Перенесення всіх підмереж і приймання east-west IRB',
          steps: [
            'Перенести робочі шлюзи у 3 пакети (`App`, `DB`, `DMZ`), поетапно прибираючи старі анонси з ядра.',
            'Приймальні тести: `traceroute` між різними підмережами на різних листах має показувати 1 L3-стрибок через `L3VNI` замість обходу через ядро.'
          ],
          exitCriteria: 'На старому ядрі не залишилося активних HSRP SVI; 100% підмереж працюють на Distributed Anycast Gateway.'
        }
      ],
      verificationGates: [
        'Gate 1 (Заборона подвійного шлюзу): HSRP SVI та EVPN Anycast SVI ніколи не бувають у `no shutdown` одночасно в одному VLAN.',
        'Gate 2 (Єдність Anycast MAC): `show fabric forwarding` підтверджує однаковий віртуальний MAC на всіх листах.',
        'Gate 3 (Рубрика захисту): (1) Чому HSRP не потрібен в Anycast GW, (2) Особливості `ip dhcp relay` на розподілених листах, (3) Усунення тромбонінгу через Symmetric IRB, (4) Атомарний відкат.'
      ],
      rollbackPlan:
        'Тригер зупинки: осциляція ARP подвійного шлюзу, збої видачі DHCP або простій >2с. Відкат і обмеження: зворотний атомарний скрипт (`shutdown` Anycast SVI, `no shutdown` HSRP SVI, очищення ARP); після видалення старих L3-аплінків ядра в кінці Wave 2 потрібне відновлення периметрової маршрутизації.',
      commonFailureTraps: [
        'Увімкнення Anycast SVI до вимкнення старого HSRP SVI у спільному VLAN (війна ARP).',
        'Забуття перенести `ip helper-address` у синтаксис NX-OS `ip dhcp relay address` + `source-interface`.',
        'Пропуск `no ip redirects` або `associate-vrf` на одному з листів.'
      ]
    },
    {
      title: 'Migracja 23: Scentralizowane bramy Core SVI/HSRP → Distributed Anycast Gateway + Symmetric IRB',
      sourcePlatform: 'Scentralizowane bramy Core/Aggregation SVI + HSRPv2 (tromboning ruchu L3 east-west)',
      targetPlatform: 'Distributed Anycast Gateway (`fabric forwarding mode anycast-gateway`) + Symmetric IRB (`L3VNI`)',
      scopeAndRisk:
        'Wycofaj scentralizowane SVI HSRP na starym rdzeniu i przenieś bramy domyślne bezpośrednio na każdy Leaf przez EVPN Distributed Anycast Gateway + Symmetric IRB. Krytyczne zagrożenia: jednoczesna aktywność starego HSRP VIP i EVPN Anycast GW na tym samym segmencie L2 wywołuje natychmiastową wojnę ARP/MAC; pominięty `ip dhcp relay` lub niezgodny `anycast-gateway-mac` paraliżują podsieć.',
      waves: [
        {
          wave: 'Wave 0 (Kontrole wstępne i zależności)',
          name: 'Inwentaryzacja HSRP, przygotowanie L3VNI i staging SVI w stanie shutdown',
          scope: 'Bezkolizyjne przygotowanie bram',
          steps: [
            'Kolejność zależności: (1) Wyeksportuj wszystkie IP/maski HSRP SVI, DHCP relay i ACL; (2) Wdróż globalny `fabric forwarding anycast-gateway-mac` oraz tranzytowe `L3VNI` (`associate-vrf`) na wszystkich leafach.',
            'Wstępnie utwórz nowe Anycast SVI na leafach w stanie `shutdown` i zapisz `checkpoint pre-gw-cutover`.'
          ],
          exitCriteria: 'Wszystkie tranzytowe L3VNI w stanie UP (`CP`), serwery DHCP osiągalne z leafów i zero konfliktów IP/ARP.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Atomowe przełączenie bramy jednej podsieci (`VLAN 150` Dev/Test)',
          scope: 'Atomowe przejście `shut HSRP` → `no shut Anycast GW`',
          steps: [
            'W oknie zmian jednocześnie wykonaj `shutdown` starego HSRP SVI na obu rdzeniach oraz `no shutdown` Anycast GW SVI na leafach dla `VLAN 150`.',
            'Potwierdź wycofanie trasy ze starego rdzenia, pojawienie się Type-2/Type-5 na leafach oraz bezpośredni routing Symmetric IRB między szafami.'
          ],
          exitCriteria: 'Podsieć pilotażowa używa Anycast GW MAC z przerwą <2s i zero tromboningu przez stary rdzeń.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne i testy akceptacyjne)',
          name: 'Partiowe przełączenie produkcyjnych SVI i przekazanie powrotu na brzegu',
          scope: 'Przełączenie wszystkich podsieci + akceptacja east-west IRB',
          steps: [
            'Przenieś pozostałe bramy w 3 partiach (`App`, `DB`, `DMZ`), wycofując stare ogłoszenia podsieci z rdzenia.',
            'Testy akceptacyjne: `traceroute` między podsieciami na różnych leafach wykazuje 1 przeskok L3 przez `L3VNI` zamiast objazdu przez stary rdzeń.'
          ],
          exitCriteria: 'Zero aktywnych HSRP SVI na starym rdzeniu; 100% podsieci trasuje przez Distributed Anycast Gateway + Symmetric IRB.'
        }
      ],
      verificationGates: [
        'Gate 1 (Brak podwójnej bramy): nigdy nie dopuść do jednoczesnego `no shutdown` dla HSRP SVI i Anycast SVI w tym samym VLAN-ie.',
        'Gate 2 (Jednolitość Anycast MAC): `show fabric forwarding` potwierdza identyczny wirtualny MAC na 100% leafów.',
        'Gate 3 (Kryteria obrony): (1) Dlaczego EVPN Anycast GW eliminuje HSRP, (2) Zmiana zachowania `ip dhcp relay` na leafach, (3) Eliminacja tromboningu przez Symmetric IRB, (4) Atomowa procedura wycofania.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: oscylacja ARP podwójnej bramy, błędy odnowienia DHCP lub przerwa >2s. Wycofanie i ograniczenia: odwróć skrypt atomowy (`shutdown` Anycast SVI, `no shutdown` HSRP SVI, wyczyść ARP); po usunięciu starych uplinków L3 rdzenia na końcu Wave 2 wycofanie wymaga przywrócenia routingu brzegowego.',
      commonFailureTraps: [
        'Odblokowanie Anycast SVI przed wyłączeniem starego HSRP SVI na zmostkowanym VLAN-ie (wojna ARP).',
        'Pominięcie konwersji `ip helper-address` na NX-OS `ip dhcp relay address` + `source-interface`.',
        'Brak `no ip redirects` lub `associate-vrf` na jednym z leafów.'
      ]
    }
  );

  // #24: Traditional brownfield data center to Nexus 9000 EVPN fabric
  regMig(
    {
      id: 'mig-evpn-brownfield-dc-fabric',
      title: 'Migration 24: Traditional Brownfield Data Center → Nexus 9000 EVPN-VXLAN Fabric (Full Cutover Program)',
      sourcePlatform: 'Legacy Catalyst/Nexus 5K/7K STP+HSRP+FEX Brownfield DC (Dual-Homed & Orphan Servers)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spines + 93180YC-FX3 Leaves (Full EVPN-VXLAN + Border Leaf NGFW)',
      scopeAndRisk:
        'Execute an end-to-end brownfield transformation of a live 300-server enterprise data center—including legacy FEX orphan hosts, centralized NGFW handoff, and HSRP core SVIs—onto a Nexus 9000 EVPN-VXLAN fabric over 4 controlled maintenance windows. Top risks: orphan single-attached hosts silent-blackholing during FEX/vPC move, asymmetric NGFW return routing during dual-core/Border-Leaf coexistence, and unvalidated TCAM/MTU mismatches.',
      waves: [
        {
          wave: 'Wave 0 (Prechecks & Dependency Sequencing)',
          name: 'Orphan Audit, Greenfield EVPN Burn-In & Border Leaf Dual-Attach',
          scope: 'Inventory, Fabric Burn-In & Perimeter Coexistence',
          steps: [
            'Dependency Order: (1) Audit every FEX/single-NIC orphan device and convert or tag `vpc orphan-port suspend`; (2) Build and burn in 2-Spine + 8-Leaf + 2-Border-Leaf EVPN fabric (`mtu 9216`, `arp-ether 256`, OSPF+iBGP RR, `L3VNI`s); (3) Connect Border Leaves to existing HA NGFW cluster using new `/31` `VRF-lite` links while keeping legacy core NGFW links active with lower preference (`LOCAL_PREF` / longer AS-Path).',
            'Establish a controlled Migration vPC Trunk (`Po95`) with `rootguard` on legacy core and BPDU containment.'
          ],
          exitCriteria: 'Greenfield EVPN fabric passes 100% `df-bit` jumbo, RR peering, and NGFW `VRF-lite` BGP prechecks with zero production impact.'
        },
        {
          wave: 'Wave 1 (Pilot Wave)',
          name: 'Canary Workload Rack + Sandbox VRF End-to-End Cutover',
          scope: 'Full-Stack Pilot (Underlay + L2VNI/L3VNI + Anycast GW + NGFW Border)',
          steps: [
            'Re-patch 1 non-prod rack (`VLAN 180`) onto `LEAF-01/02`, execute atomic HSRP→Anycast GW swing for `VLAN 180`, and shift NGFW BGP preference for `10.180.0.0/24` onto `LEAF-BL-01/02`.',
            'Verify inbound/outbound Internet/WAN firewall sessions stay 100% symmetric and trigger single Spine + single Border Leaf failover drill.'
          ],
          exitCriteria: 'Pilot rack passes north-south NGFW failover and east-west Symmetric IRB tests with <1s recovery and zero orphan drops.'
        },
        {
          wave: 'Wave 2 (Production Waves)',
          name: 'Phased Server Re-Homing, Per-VLAN Gateway Swing & NGFW Route Cutover',
          scope: 'Batch Server Migration + Symmetric Return Handover',
          steps: [
            'Execute 2 production weekend waves: re-home server LACP bundles from legacy 5K/FEX onto Nexus 93180YC-FX3 vPC pairs (eliminating FEXs), followed by atomic HSRP→Anycast GW swings and shifting NGFW BGP `LOCAL_PREF` per subnet.',
            'Monitor NGFW `tcp-non-syn` drop counters and `show bgp l2vpn evpn` after each 20-server batch.'
          ],
          exitCriteria: 'All production workloads reside on Nexus 9000 EVPN leaves; NGFW routes 100% of migrated subnets symmetrically via `LEAF-BL-01/02`.'
        },
        {
          wave: 'Wave 3 (Decommission & Acceptance Tests)',
          name: 'Bridge `Po95` Removal, Legacy Core/FEX Power-Down & Golden Checkpoints',
          scope: 'Final Hardening & Acceptance Sign-Off',
          steps: [
            'Confirm zero active MAC/ARP entries on legacy 5K/7K/FEX switches, gracefully shut and decommission `Po95` bridge and legacy NGFW transit links.',
            'Acceptance Tests: Execute final chaos acceptance (Spine reload, Border Leaf reload, vMotion Type-2 test) and save `checkpoint post-brownfield-golden`.'
          ],
          exitCriteria: 'Legacy brownfield core powered down; full EVPN-VXLAN acceptance sign-off archived.'
        }
      ],
      verificationGates: [
        'Gate 1 (Coexistence Symmetry): While legacy core and Border Leaves coexist, `LOCAL_PREF` / longest-prefix ensures NGFW never receives from Border Leaf and replies to legacy core for the same subnet.',
        'Gate 2 (Orphan & FEX Safety): 100% of single-attached servers have documented `vpc orphan-port suspend` or dual-NIC LACP conversion.',
        'Gate 3 (Defense Rubric): Candidate must defend: (1) Why FEXs are retired instead of carried into EVPN leaves, (2) How NGFW route asymmetry is prevented per-subnet during Waves 1–2, (3) Hard `T+90m` abort gate, (4) Post-decommission rollback boundaries.'
      ],
      rollbackPlan:
        'Abort Trigger: `T+90 min` hard abort if NGFW logs asymmetric session drops >0.1%, if orphan hosts go unreachable, or if HSRP/Anycast GW dual-active occurs. Rollback & Limitations: Reverse NGFW `LOCAL_PREF`, run atomic Anycast→HSRP SVI revert, and re-patch affected servers back to preserved legacy 5K/FEX ports (<30 min RTO during Waves 1–2); once legacy 7K/5K/FEX hardware is powered down and un-racked in Wave 3, rollback requires full re-cabling.',
      commonFailureTraps: [
        'Migrating a subnet gateway to EVPN Anycast GW while leaving NGFW preferring the legacy core for return traffic (instant stateful firewall drop).',
        'Attempting to hang legacy Nexus 2K FEXs off new EVPN-VXLAN leaves with `suppress-arp` / `vPC` caveats.',
        'Un-patching dual-homed servers one NIC at a time across legacy and new fabrics without LACP alignment (split-brain MAC flapping).'
      ]
    },
    {
      title: 'Міграція 24: Традиційний Brownfield ЦОД → Фабрика Nexus 9000 EVPN-VXLAN (повна програма переходу)',
      sourcePlatform: 'Застарілий Brownfield ЦОД на Catalyst/Nexus 5K/7K STP+HSRP+FEX (двоплечові та orphan-сервери)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spine + 93180YC-FX3 Leaf (повна EVPN-VXLAN + Border Leaf NGFW)',
      scopeAndRisk:
        'Провести комплексну трансформацію діючого ЦОД на 300 серверів (із застарілими FEX, orphan-хостами, центральним NGFW та HSRP) на фабрику Nexus 9000 EVPN-VXLAN за 4 контрольовані вікна. Головні ризики: втрата orphan-хостів під час перенесення з FEX, асиметрія маршрутів NGFW під час співіснування двох ядер і неперевірені розбіжності TCAM/MTU.',
      waves: [
        {
          wave: 'Wave 0 (Передперевірки та залежності)',
          name: 'Аудит orphan-хостів, обкатка EVPN і подвійне підключення Border Leaf',
          scope: 'Інвентаризація, тестування фабрики і співіснування периметра',
          steps: [
            'Послідовність залежностей: (1) Виявити всі FEX/одиночні порти та підготувати `vpc orphan-port suspend` або LACP; (2) Розгорнути й протестувати фабрику EVPN (`mtu 9216`, `arp-ether 256`, OSPF+iBGP RR, `L3VNI`); (3) Підключити Border Leaf до NGFW новими `/31` `VRF-lite` лінками з нижчим пріоритетом, доки працює старе ядро.',
            'Підняти міграційний vPC транк (`Po95`) із `rootguard` на старому ядрі та ізоляцією BPDU.'
          ],
          exitCriteria: 'Нова фабрика проходить `df-bit` jumbo, RR і `VRF-lite` BGP без впливу на продакшн.'
        },
        {
          wave: 'Wave 1 (Пілотна хвиля)',
          name: 'Пілотна стійка + наскрізне перемикання тестового VRF',
          scope: 'Повний пілот (Underlay + L2VNI/L3VNI + Anycast GW + Border NGFW)',
          steps: [
            'Переключити 1 неробочу стійку (`VLAN 180`) на `LEAF-01/02`, атомарно перевести HSRP→Anycast GW і підняти пріоритет NGFW BGP на `LEAF-BL-01/02` для `10.180.0.0/24`.',
            'Перевірити симетрію сесій NGFW та відпрацювати відмову одного Spine й одного Border Leaf.'
          ],
          exitCriteria: 'Пілотна стійка проходить failover NGFW і Symmetric IRB із відновленням <1с.'
        },
        {
          wave: 'Wave 2 (Продуктивні хвилі)',
          name: 'Поетапне перенесення серверів, шлюзів і маршрутів NGFW',
          scope: 'Пакетна міграція серверів і перехід зворотних маршрутів',
          steps: [
            'У 2 вихідні вікна перенести сервери з 5K/FEX на vPC-пари 93180YC-FX3, атомарно перемкнути HSRP→Anycast GW і перевести `LOCAL_PREF` NGFW попідмережно.',
            'Контролювати лічильники `tcp-non-syn` на NGFW і `show bgp l2vpn evpn` після кожної партії з 20 серверів.'
          ],
          exitCriteria: 'Усі робочі навантаження працюють на Nexus 9000 EVPN; NGFW симетрично маршрутизує через `LEAF-BL-01/02`.'
        },
        {
          wave: 'Wave 3 (Демонтаж і приймальні тести)',
          name: 'Видалення моста `Po95`, вимкнення старого ядра/FEX і фінальні checkpoint',
          scope: 'Фінальне закріплення і здача в експлуатацію',
          steps: [
            'Перевірити відсутність MAC/ARP на старих 5K/7K/FEX, вимкнути міст `Po95` і старі лінки NGFW.',
            'Приймальні тести: виконати перезавантаження Spine, Border Leaf і тест vMotion Type-2, зберегти `checkpoint post-brownfield-golden`.'
          ],
          exitCriteria: 'Старий brownfield-ЦОД вимкнено; приймальні тести EVPN-VXLAN успішно підписано.'
        }
      ],
      verificationGates: [
        'Gate 1 (Симетрія співіснування): під час співіснування двох ядер `LOCAL_PREF` гарантує, що NGFW не приймає трафік з Border Leaf і не відповідає на старе ядро.',
        'Gate 2 (Безпека orphan і FEX): 100% одиночних серверів мають `vpc orphan-port suspend` або конвертовані в LACP.',
        'Gate 3 (Рубрика захисту): (1) Чому відмовляються від FEX на EVPN-листах, (2) Як уникається асиметрія NGFW у Wave 1–2, (3) Рубіж зупинки `T+90 хв`, (4) Межі відкату після демонтажу.'
      ],
      rollbackPlan:
        'Тригер зупинки: жорсткий рубіж `T+90 хв` при асиметричних дропах NGFW >0.1%, недоступності orphan-хостів або конфлікті HSRP/Anycast GW. Відкат і обмеження: повернути `LOCAL_PREF` NGFW, відкотити Anycast→HSRP SVI і перепатчувати сервери назад на 5K/FEX (RTO <30 хв під час Wave 1–2); після демонтажу старого обладнання у Wave 3 відкат потребує повторного монтажу.',
      commonFailureTraps: [
        'Перенесення шлюзу підмережі на Anycast GW, поки NGFW усе ще віддає зворотний трафік на старе ядро.',
        'Спроба залишити старі Nexus 2K FEX на нових EVPN-VXLAN листах.',
        'Перепідключення двоплечових серверів по одному кабелю без узгодження LACP (флап MAC між фабриками).'
      ]
    },
    {
      title: 'Migracja 24: Tradycyjne Brownfield Data Center → Fabryka Nexus 9000 EVPN-VXLAN (pełny program przejścia)',
      sourcePlatform: 'Starsze Brownfield DC na Catalyst/Nexus 5K/7K STP+HSRP+FEX (serwery dual-homed i orphan)',
      targetPlatform: 'Cisco Nexus 9336C-FX2 Spine + 93180YC-FX3 Leaf (pełne EVPN-VXLAN + Border Leaf NGFW)',
      scopeAndRisk:
        'Przeprowadź całościową transformację działającego DC na 300 serwerów (w tym hosty orphan na FEX, centralny NGFW i rdzeń HSRP) na fabrykę Nexus 9000 EVPN-VXLAN w 4 kontrolowanych oknach serwisowych. Główne ryzyka: czarne dziury hostów orphan podczas przenoszenia z FEX, asymetria powrotu na NGFW podczas współistnienia rdzeni oraz niezweryfikowane różnice TCAM/MTU.',
      waves: [
        {
          wave: 'Wave 0 (Kontrole wstępne i zależności)',
          name: 'Audyt hostów orphan, wygrzewanie EVPN i podwójne podpięcie Border Leaf',
          scope: 'Inwentaryzacja, testy fabryki i współistnienie brzegu',
          steps: [
            'Kolejność zależności: (1) Zaudytuj wszystkie porty FEX/pojedyncze i skonfiguruj `vpc orphan-port suspend` lub LACP; (2) Zbuduj i przetestuj fabrykę EVPN (`mtu 9216`, `arp-ether 256`, OSPF+iBGP RR, `L3VNI`); (3) Podepnij Border Leaf do klastra NGFW przez nowe `/31` `VRF-lite` z niższą preferencją na czas pracy starego rdzenia.',
            'Zestaw migracyjny trunk vPC (`Po95`) z `rootguard` na starym rdzeniu i izolacją BPDU.'
          ],
          exitCriteria: 'Nowa fabryka przechodzi testy `df-bit` jumbo, RR oraz `VRF-lite` BGP bez wpływu na produkcję.'
        },
        {
          wave: 'Wave 1 (Fala pilotażowa)',
          name: 'Szafa pilotażowa + pełne przełączenie testowego VRF',
          scope: 'Pełny pilotaż (Underlay + L2VNI/L3VNI + Anycast GW + Border NGFW)',
          steps: [
            'Przepnij 1 szafę nieprodukcyjną (`VLAN 180`) na `LEAF-01/02`, wykonaj atomowe przejście HSRP→Anycast GW i podnieś preferencję BGP NGFW na `LEAF-BL-01/02` dla `10.180.0.0/24`.',
            'Zweryfikuj pełną symetrię sesji NGFW oraz przeprowadź test awarii jednego Spine i jednego Border Leaf.'
          ],
          exitCriteria: 'Szafa pilotażowa przechodzi failover NGFW i testy Symmetric IRB z odtwarzaniem <1s.'
        },
        {
          wave: 'Wave 2 (Fale produkcyjne)',
          name: 'Etapowe przepinanie serwerów, bram SVI i tras NGFW',
          scope: 'Migracja serwerów partiami + przekazanie trasy powrotnej',
          steps: [
            'W 2 okna weekendowe przepnij pakiety LACP serwerów z 5K/FEX na pary vPC 93180YC-FX3, wykonuj atomowe przełączenia HSRP→Anycast GW i przesuwaj `LOCAL_PREF` na NGFW per podsieć.',
            'Monitoruj liczniki `tcp-non-syn` na NGFW oraz `show bgp l2vpn evpn` po każdej partii 20 serwerów.'
          ],
          exitCriteria: 'Wszystkie obciążenia produkcyjne działają na leafach Nexus 9000 EVPN; NGFW kieruje ruch symetrycznie przez `LEAF-BL-01/02`.'
        },
        {
          wave: 'Wave 3 (Likwidacja i testy akceptacyjne)',
          name: 'Demontaż mostu `Po95`, wyłączenie starego rdzenia/FEX i złote checkpointy',
          scope: 'Końcowe utwardzenie i odbiór',
          steps: [
            'Potwierdź brak wpisów MAC/ARP na starych 5K/7K/FEX, wyłącz most `Po95` oraz stare łącza tranzytowe NGFW.',
            'Testy akceptacyjne: przeprowadź testy restartu Spine, Border Leaf i vMotion Type-2, a następnie zapisz `checkpoint post-brownfield-golden`.'
          ],
          exitCriteria: 'Stare środowisko brownfield wyłączone; końcowe testy akceptacyjne EVPN-VXLAN podpisane.'
        }
      ],
      verificationGates: [
        'Gate 1 (Symetria współistnienia): podczas współistnienia rdzeni `LOCAL_PREF` gwarantuje, że NGFW nie odbiera z Border Leaf i nie odpowiada do starego rdzenia.',
        'Gate 2 (Bezpieczeństwo orphan i FEX): 100% serwerów pojedynczych ma `vpc orphan-port suspend` lub konwersję na LACP.',
        'Gate 3 (Kryteria obrony): (1) Dlaczego wycofujemy FEX zamiast przenosić na leafy EVPN, (2) Jak unikamy asymetrii NGFW w Wave 1–2, (3) Twardy próg przerwania `T+90 min`, (4) Granice wycofania po demontażu.'
      ],
      rollbackPlan:
        'Wyzwalacz przerwania: twardy próg `T+90 min` przy asymetrycznych dropach NGFW >0.1%, niedostępności hostów orphan lub konflikcie HSRP/Anycast GW. Wycofanie i ograniczenia: odwróć `LOCAL_PREF` na NGFW, wykonaj atomowy powrót Anycast→HSRP SVI i przepnij serwery na zachowane porty 5K/FEX (RTO <30 min w Wave 1–2); po wyłączeniu i demontażu 7K/5K/FEX w Wave 3 powrót wymaga ponownego okablowania.',
      commonFailureTraps: [
        'Przeniesienie bramy podsieci na Anycast GW, gdy NGFW wciąż wysyła ruch powrotny do starego rdzenia (natychmiastowy drop stanowy).',
        'Próba podpięcia starych Nexus 2K FEX pod nowe leafy EVPN-VXLAN.',
        'Przepinanie serwerów dual-homed po jednym kablu między fabrykami bez spójności LACP (flapping MAC).'
      ]
    }
  );

  // =========================================================================
  // INTERVIEW PANELS #99–#110
  // =========================================================================

  // #99: VXLAN fundamentals
  regPanel(
    {
      id: 'evpn-panel-99',
      title: 'Panel 99 · VXLAN Fundamentals & Underlay/Overlay Separation',
      roleTarget: 'Senior Data Center Network Engineer',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-vlan-vs-vni'
      ],
      brief:
        'Opening Question: Why do modern enterprise data centers replace Spanning-Tree L2 cores with VXLAN over a routed IP underlay, and what is the exact functional split between VXLAN and BGP EVPN?\n' +
        'Practical Scenario: A teammate claims "we only have 40 VLANs today, so VXLAN gives us zero benefit over vPC + STP, and anyway VXLAN itself handles MAC learning." How do you correct both claims concisely in a design review?\n' +
        'Follow-up: Why can two different racks reuse the same local VLAN ID 100 while mapping to completely separate VXLAN VNIs, or map VLAN 100 on both leaves to one shared VNI?\n' +
        'Challenging Objection: If we keep everything in a single VXLAN fabric, didn\'t we just move the STP blast radius into a bigger Layer-2 VNI?',
      answer:
        'B1–B2 Summary: STP blocks redundant links to prevent loops, wasting half our fabric bandwidth and creating large broadcast blast domains. VXLAN solves that by encapsulating Layer-2 Ethernet frames inside Layer-3 UDP packets across an all-active ECMP IP underlay, while BGP EVPN acts as the control plane that advertises MAC and IP reachability instead of relying purely on flooding.\n' +
        'Senior Detail: VXLAN is strictly the data-plane encapsulation (`UDP 4789`, 24-bit `VNI` scaling to ~16.7 million logical segments), whereas MP-BGP EVPN (`AFI 25 / SAFI 70`) is the control plane distributing host MAC/IP (`Type-2`), IMET (`Type-3`), and IP prefixes (`Type-5`). Even with 40 VLANs, VXLAN over a routed Clos unlocks full multi-path ECMP across all spine uplinks, decouples rack-local `VLAN IDs` (4094 switch-local significance) from fabric-global `VNIs`, and keeps STP localized strictly to access edge ports (`bpduguard`) rather than bridging spines.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify spine-leaf ports are routed (`show interface status` / `no switchport`), STP root stays local per leaf (`show spanning-tree vlan 100`), and `show nve vni` maps local `VLAN` to fabric `VNI` with `CP` control-plane mode.\n' +
        'Common Mistakes: Confusing VXLAN (encapsulation) with EVPN (control plane); assuming VXLAN eliminates STP inside an access rack (edge BPDUs/miswiring still need BPDU Guard); claiming VXLAN solves 4094 VLAN limits without realizing VLANs remain locally significant per leaf.\n' +
        'Senior Evaluation Rubric: 1 pt for STP blocking vs ECMP underlay rationale, 1 pt for exact VXLAN data-plane vs EVPN control-plane split, 1 pt for local VLAN vs global 24-bit VNI mapping, 1 pt for explaining how ARP suppression + localized STP bound the blast radius.'
    },
    {
      title: 'Співбесіда 99 · Основи VXLAN і розділення Underlay/Overlay',
      roleTarget: 'Старший інженер мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-vlan-vs-vni'
      ],
      brief:
        'Вступне питання: Чому сучасні ЦОД замінюють L2-ядра STP на VXLAN поверх маршрутизованого IP underlay і в чому точний розподіл ролей між VXLAN та BGP EVPN?\n' +
        'Практичний сценарій: Колега стверджує: «У нас лише 40 VLAN, тому VXLAN нічого не дає порівняно з vPC + STP, а сам VXLAN і так вивчає MAC-адреси». Як ви коректно заперечите обидві тези на ревʼю дизайну?\n' +
        'Уточнення: Чому дві стійки можуть використовувати однаковий локальний VLAN ID 100 для різних VNI, або навпаки — спільний VNI?\n' +
        'Гостре заперечення: Хіба єдина фабрика VXLAN не переносить той самий радіус відмови L2-домену просто в межі більшого L2VNI?',
      answer:
        'B1–B2 Відповідь: STP блокує резервні лінки, через що половина смуги простоює, а L2-шторми накривають усе ядро. VXLAN інкапсулює Ethernet у UDP-пакети поверх повністю активного ECMP IP underlay, а BGP EVPN слугує площиною керування для розповсюдження MAC/IP замість сліпого флудингу.\n' +
        'Старший рівень: VXLAN — це виключно інкапсуляція площини даних (`UDP 4789`, 24-бітний `VNI` до ~16.7 млн сегментів), тоді як MP-BGP EVPN (`AFI 25 / SAFI 70`) є площиною керування (`Type-2`, `Type-3`, `Type-5`). Навіть із 40 VLAN фабрика дає повне ECMP по всіх spine-аплінках, відвʼязує локальний `VLAN ID` комутатора від глобального `VNI` та ізолює STP виключно на портах доступу (`bpduguard`).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Переконатися, що порти spine-leaf є маршрутизованими (`no switchport`), `show spanning-tree` локальний, а `show nve vni` показує привʼязку `VLAN`→`VNI` у режимі `CP`.\n' +
        'Типові помилки: Плутанина VXLAN (data plane) і EVPN (control plane); ілюзія, що VXLAN прибирає потребу в BPDU Guard на портах серверів; нерозуміння локальної значущості VLAN ID на листі.\n' +
        'Критерії оцінювання: 1 бал за порівняння STP проти ECMP underlay, 1 бал за розділення VXLAN/EVPN, 1 бал за локальний VLAN проти 24-бітного VNI, 1 бал за пояснення обмеження радіуса відмови через `suppress-arp` і локалізацію STP.'
    },
    {
      title: 'Panel 99 · Podstawy VXLAN i rozdział Underlay/Overlay',
      roleTarget: 'Starszy Inżynier Sieci Data Center',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-arch-l2-stp-limitations',
        'evpn5d2b-arch-underlay-vs-overlay',
        'evpn5d2b-arch-vxlan-vs-evpn-split',
        'evpn5d2b-arch-vlan-vs-vni'
      ],
      brief:
        'Pytanie otwierające: Dlaczego nowoczesne Data Center zastępują rdzenie L2 STP nakładką VXLAN na trasowanym IP underlay i jaki jest dokładny podział ról między VXLAN a BGP EVPN?\n' +
        'Scenariusz praktyczny: Współpracownik twierdzi: „Mamy tylko 40 VLAN-ów, więc VXLAN nie daje żadnej przewagi nad vPC + STP, a zresztą sam VXLAN uczy się adresów MAC”. Jak skorygujesz oba twierdzenia na przeglądzie architektury?\n' +
        'Pytanie uzupełniające: Dlaczego dwie szafy mogą używać tego samego lokalnego VLAN ID 100 dla zupełnie różnych VNI albo mapować go do jednego wspólnego VNI?\n' +
        'Trudna obiekcja: Czy utrzymując wszystko w jednej fabryce VXLAN, nie przenieśliśmy po prostu promienia awarii STP do większego L2VNI?',
      answer:
        'B1–B2 Podsumowanie: STP blokuje nadmiarowe łącza, marnując połowę pasma i powiększając domeny broadcastowe. VXLAN rozwiązuje ten problem, zamykając ramki Ethernet w pakietach UDP po w pełni aktywnym ECMP IP underlay, podczas gdy BGP EVPN rozgłasza osiągalność MAC i IP zamiast polegać na zalewaniu.\n' +
        'Szczegóły Senior: VXLAN to wyłącznie enkapsulacja Data-Plane (`UDP 4789`, 24-bitowy `VNI` do ~16.7 mln segmentów), natomiast MP-BGP EVPN (`AFI 25 / SAFI 70`) stanowi Control-Plane (`Type-2`, `Type-3`, `Type-5`). Nawet przy 40 VLAN-ach fabryka daje pełny ECMP na wszystkich uplinkach spine, oddziela lokalny dla przełącznika `VLAN ID` od globalnego `VNI` oraz zamyka STP wyłącznie na portach brzegowych (`bpduguard`).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Potwierdź porty `no switchport` między spine i leaf, lokalny `show spanning-tree` oraz mapowanie `VLAN`→`VNI` w trybie `CP` w `show nve vni`.\n' +
        'Typowe błędy: Mylenie VXLAN (enkapsulacja) z EVPN (sterowanie); pomijanie BPDU Guard na portach dostępowych; przekonanie, że VXLAN usuwa lokalne znaczenie VLAN ID per leaf.\n' +
        'Kryteria oceny: 1 pkt za STP vs ECMP underlay, 1 pkt za podział VXLAN vs EVPN, 1 pkt za lokalny VLAN vs globalny VNI, 1 pkt za wyjaśnienie ograniczania domeny awarii przez `suppress-arp` i izolację STP.'
    }
  );

  // #100: Underlay design
  regPanel(
    {
      id: 'evpn-panel-100',
      title: 'Panel 100 · Routed Underlay Engineering (/31, Loopbacks, OSPF vs eBGP)',
      roleTarget: 'Data Center Infrastructure Architect',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-ul-p2p-31-addressing',
        'evpn5d2b-ul-loopback-vtep-rid',
        'evpn5d2b-ul-ospf-underlay',
        'evpn5d2b-ul-ebgp-underlay'
      ],
      brief:
        'Opening Question: Why should the EVPN underlay carry ONLY `/31` point-to-point links and `/32` loopbacks (`Loopback0` RID vs `Loopback1` VTEP), and never tenant server subnets?\n' +
        'Practical Scenario: A junior engineer builds a 4-Spine, 12-Leaf underlay using `/30` broadcast OSPF links without `network point-to-point`, and reuses `Loopback0` as both the BGP EVPN RID and the `nve1` VTEP source. During a spine link bounce, OSPF adjacency takes 40 seconds to recover.\n' +
        'Follow-up: When would you pick eBGP over OSPF Area 0 for the underlay, and what extra complexity does eBGP introduce?\n' +
        'Challenging Objection: Why waste two separate `/32` loopbacks (`Loopback0` and `Loopback1`) on every leaf instead of one loopback per switch?',
      answer:
        'B1–B2 Summary: The underlay only needs to connect switch loopbacks as fast and cleanly as possible; tenant subnets belong in the overlay so spine switches stay small and stateless. Using `/31` with `network point-to-point` avoids slow OSPF DR elections, and separating `Loopback0` from `Loopback1` keeps BGP control-plane identities independent from VTEP data-plane and vPC Anycast addresses.\n' +
        'Senior Detail: `/31` (`RFC 3021`) halves P2P IP waste compared to `/30`, and `ip ospf network point-to-point` skips the 40-second Wait timer and DR/BDR LSA overhead (Type-2 Network LSAs), enabling sub-second convergence with BFD. Separating `Loopback0` (BGP RID / IGP peering) from `Loopback1` (`nve1` VTEP PIP + secondary vPC Anycast VIP) prevents VTEP VIP conflicts across vPC peers and ensures a VTEP IP change never tears down BGP sessions. Choose OSPF Area 0 for small/medium single-site enterprise fabrics (simple ECMP, fast ops) and eBGP underlay when scaling multi-pod/multi-DC or standardizing on a single routing protocol across underlay and overlay—accepting ASN numbering and `next-hop-unchanged` discipline.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show ip ospf interface` confirms `Network Type POINT_TO_POINT` (no DR/BDR), `show ip route 10.250.251.11` shows equal-cost paths across all spines, and `show nve interface` binds `Loopback1`.\n' +
        'Common Mistakes: Leaving OSPF in default Broadcast mode on Ethernet links; leaking server VLANs into underlay OSPF; reusing `Loopback0` for vPC Anycast VIP (breaks unique BGP RIDs!).\n' +
        'Senior Evaluation Rubric: 1 pt for `/31` + `point-to-point` DR elimination, 1 pt for `Loopback0` vs `Loopback1` (PIP/VIP) separation, 1 pt for OSPF vs eBGP underlay trade-offs, 1 pt for zero tenant routes in underlay.'
    },
    {
      title: 'Співбесіда 100 · Проєктування маршрутизованого Underlay (/31, Loopback-и, OSPF проти eBGP)',
      roleTarget: 'Архітектор інфраструктури ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-ul-p2p-31-addressing',
        'evpn5d2b-ul-loopback-vtep-rid',
        'evpn5d2b-ul-ospf-underlay',
        'evpn5d2b-ul-ebgp-underlay'
      ],
      brief:
        'Вступне питання: Чому underlay EVPN повинен містити ЛИШЕ `/31` лінки точка-точка та `/32` loopback-и (`Loopback0` RID проти `Loopback1` VTEP), без жодних підмереж орендарів?\n' +
        'Практичний сценарій: Молодший інженер зібрав underlay 4-Spine / 12-Leaf на `/30` без `network point-to-point` і використав `Loopback0` одночасно як BGP RID та джерело `nve1` VTEP. При морганні лінка до spine сусідство OSPF відновлюється 40 секунд.\n' +
        'Уточнення: Коли ви оберете eBGP замість OSPF Area 0 для underlay і яку додаткову складність це приносить?\n' +
        'Гостре заперечення: Навіщо витрачати два окремі `/32` loopback-и (`Loopback0` і `Loopback1`) на кожному листі замість одного?',
      answer:
        'B1–B2 Відповідь: Underlay потрібен лише для звʼязності loopback-ів комутаторів, а підмережі орендарів живуть в overlay, щоб spine залишалися легкими. Формат `/31` із `network point-to-point` прибирає 40-секундні вибори DR в OSPF, а розділення `Loopback0` і `Loopback1` не дає змінам VTEP чи vPC VIP ламати сесії BGP.\n' +
        'Старший рівень: `/31` (`RFC 3021`) економить 50% адрес проти `/30`, а `ip ospf network point-to-point` виключає Wait-таймер 40с і Type-2 Network LSA. Окремий `Loopback1` необхідний на vPC-парах для поєднання унікального PIP і спільного вторинного Anycast VIP, тоді як `Loopback0` залишається унікальним BGP RID. OSPF Area 0 оптимальний для одного корпоративного ЦОД (простота), а eBGP underlay — для великих мульти-под середовищ (єдиний протокол, але потребує планування ASN і `next-hop-unchanged`).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show ip ospf interface` має показувати `POINT_TO_POINT`, `show ip route` — ECMP через усі spine, а `show nve interface` — `Loopback1`.\n' +
        'Типові помилки: Залишення Broadcast-режиму OSPF на Ethernet-лінках; анонс серверних VLAN в underlay; використання `Loopback0` під спільний vPC Anycast VIP.\n' +
        'Критерії оцінювання: 1 бал за `/31` + `point-to-point`, 1 бал за розділення `Loopback0`/`Loopback1`, 1 бал за OSPF проти eBGP, 1 бал за чистоту underlay від маршрутів орендарів.'
    },
    {
      title: 'Panel 100 · Inżynieria trasowanego Underlay (/31, Loopbacki, OSPF vs eBGP)',
      roleTarget: 'Architekt Infrastruktury Data Center',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-ul-p2p-31-addressing',
        'evpn5d2b-ul-loopback-vtep-rid',
        'evpn5d2b-ul-ospf-underlay',
        'evpn5d2b-ul-ebgp-underlay'
      ],
      brief:
        'Pytanie otwierające: Dlaczego underlay EVPN powinien przenosić WYŁĄCZNIE łącza `/31` punkt-punkt i `/32` loopbacki (`Loopback0` RID vs `Loopback1` VTEP), bez żadnych podsieci najemców?\n' +
        'Scenariusz praktyczny: Młodszy inżynier zestawił underlay 4-Spine / 12-Leaf na podsieciach `/30` bez `network point-to-point` oraz użył `Loopback0` zarówno jako BGP RID, jak i źródła `nve1` VTEP. Przy krótkim flappie łącza spine sąsiedztwo OSPF wraca dopiero po 40 sekundach.\n' +
        'Pytanie uzupełniające: Kiedy wybierzesz eBGP zamiast OSPF Area 0 w underlay i jaką dodatkową złożoność wprowadza eBGP?\n' +
        'Trudna obiekcja: Po co marnować dwa osobne `/32` loopbacki (`Loopback0` i `Loopback1`) na każdym leafie zamiast jednego?',
      answer:
        'B1–B2 Podsumowanie: Underlay służy wyłącznie do szybkiego łączenia loopbacków przełączników, a podsieci najemców żyją w overlay, dzięki czemu spine pozostają lekkie. Zastosowanie `/31` z `network point-to-point` eliminuje 40-sekundowe elekcje DR w OSPF, a rozdział `Loopback0` od `Loopback1` oddziela tożsamość BGP od adresu VTEP i vPC Anycast VIP.\n' +
        'Szczegóły Senior: `/31` (`RFC 3021`) oszczędza połowę przestrzeni względem `/30`, a `ip ospf network point-to-point` pomija 40-sekundowy timer Wait i LSA Type-2. Osobny `Loopback1` pozwala parze vPC utrzymywać unikalny PIP oraz wspólny wtórny Anycast VIP, nie narażając unikalnego BGP RID na `Loopback0`. OSPF Area 0 sprawdza się w mniejszych i średnich fabrykach (prostota), a eBGP underlay w dużych środowiskach multi-pod (jeden protokół, ale wymaga zarządzania ASN i `next-hop-unchanged`).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show ip ospf interface` musi pokazywać `POINT_TO_POINT`, `show ip route` równe ścieżki ECMP przez wszystkie spine, a `show nve interface` powiązanie z `Loopback1`.\n' +
        'Typowe błędy: Pozostawienie trybu Broadcast OSPF na łączach Ethernet; wstrzykiwanie VLAN-ów serwerowych do underlay; użycie `Loopback0` jako współdzielonego vPC Anycast VIP.\n' +
        'Kryteria oceny: 1 pkt za `/31` + `point-to-point`, 1 pkt za rozdział `Loopback0` vs `Loopback1`, 1 pkt za porównanie OSPF vs eBGP, 1 pkt za utrzymanie underlay wolnego od tras najemców.'
    }
  );

  // #101: VXLAN encapsulation
  regPanel(
    {
      id: 'evpn-panel-101',
      title: 'Panel 101 · VXLAN Encapsulation, UDP Entropy & Jumbo MTU Failure Modes',
      roleTarget: 'Data Center Network Troubleshooting Lead',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-dp-vxlan-header-vni',
        'evpn5d2b-dp-udp-entropy-port',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Opening Question: Walk through every byte added by VXLAN encapsulation and explain why `UDP 4789` uses a randomized outer source port.\n' +
        'Practical Scenario: After migrating an application cluster onto EVPN-VXLAN, small SSH and ICMP `1500B` pings succeed across racks, yet large database backups and TLS handshakes stall indefinitely. One spine port shows 0% utilization while another spine link runs at 95%.\n' +
        'Follow-up: Why did PMTUD fail to recover those stalled TCP transfers even though the hosts run modern Linux TCP stacks?\n' +
        'Challenging Objection: Why not just enable IP fragmentation on the VTEP `nve1` underlay instead of touching MTU on 100 switch interfaces?',
      answer:
        'B1–B2 Summary: VXLAN adds 50 bytes of header (`54` bytes with an outer VLAN tag), so if any underlay link stays at `1500` bytes while hosts send full-size packets with the Don\'t Fragment (`DF`) bit, large flows silently drop while small pings work. Meanwhile, VTEPs hash the inner packet headers into the outer UDP source port so ECMP spine links can balance traffic instead of overloading one uplink.\n' +
        'Senior Detail: VXLAN encapsulation prepends `14B Outer Eth + 20B Outer IP + 8B UDP + 8B VXLAN = 50B` (`54B` if outer `802.1Q`). Because VXLAN outer destination port is fixed (`4789`), spines hash ECMP across the 5-tuple using the varying outer UDP source port (`49152–65535`) derived by the ingress VTEP from the inner L2/L3/L4 flow. A single elephant backup stream still maps to ONE 5-tuple hash (explaining one 95% spine link), while silent MTU mismatch (`1500` vs `1550+` / `9216`) drops outer DF-flagged VXLAN frames at the underlay spine without returning an ICMP `Fragmentation Needed` message inside the tenant VRF—causing classic PMTUD blackholes.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Run `ping <remote_VTEP_Lo1> df-bit packet-size 1550` (or `8972`/`9100` for jumbo) across underlay paths and check `show interface | inc MTU` on every spine/leaf `/31` interface; check flow distribution across `Eth1/49-52`.\n' +
        'Common Mistakes: Guessing "around 64 bytes" instead of exact `50B` (`54B` tagged); blaming BGP EVPN when small pings pass and big TLS/SMB packets hang; suggesting VTEP fragmentation in hardware (kills throughput and violates RFC 7348).\n' +
        'Senior Evaluation Rubric: 1 pt for exact `50B`/`54B` VXLAN byte breakdown, 1 pt for outer UDP source-port ECMP entropy + single-flow elephant limit, 1 pt for `df-bit` PMTUD blackhole diagnosis, 1 pt for rejecting underlay fragmentation.'
    },
    {
      title: 'Співбесіда 101 · Інкапсуляція VXLAN, ентропія UDP та збої Jumbo MTU',
      roleTarget: 'Провідний інженер із діагностики мереж ЦОД',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-dp-vxlan-header-vni',
        'evpn5d2b-dp-udp-entropy-port',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Вступне питання: Розберіть побайтово накладні витрати інкапсуляції VXLAN і поясніть, навіщо для `UDP 4789` змінюється зовнішній порт джерела.\n' +
        'Практичний сценарій: Після міграції кластера на EVPN-VXLAN короткі SSH-сесії та пінги `1500B` працюють, але великі бекапи БД і TLS-рукостискання зависають. Один порт до spine завантажений на 95%, а інший простоює.\n' +
        'Уточнення: Чому PMTUD не зміг зменшити MSS і відновити ці TCP-потоки на сучасних серверах Linux?\n' +
        'Гостре заперечення: Чому б просто не ввімкнути фрагментацію IP в underlay замість зміни MTU на 100 портах?',
      answer:
        'B1–B2 Відповідь: VXLAN додає 50 байтів заголовків (`54` байти з тегом), тому за `1500`-байтного лінку в underlay великі пакети з бітом `DF` мовчки губляться, поки малі пінги проходять. Зовнішній UDP source-port варіюється на основі внутрішнього потоку для балансування ECMP, але один великий TCP-потік завжди йде одним лінком.\n' +
        'Старший рівень: Інкапсуляція додає `14B Outer Eth + 20B Outer IP + 8B UDP + 8B VXLAN = 50B` (`54B` із зовнішнім `802.1Q`). Оскільки порт призначення фіксований (`4789`), VTEP формує зовнішній UDP source port (`49152–65535`) із внутрішнього L2/L3/L4-кортежу для ECMP. Один потік бекапу має один 5-кортеж, тому навантажує один лінк spine, а вузьке місце MTU в underlay дропає зовнішній VXLAN-пакет із прапором `DF` без доставлення ICMP `Frag Needed` назад у клієнтський VRF (чорна діра PMTUD).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `ping <VTEP> df-bit packet-size 1550` (або `9100` для jumbo) та `show interface | inc MTU` на всіх `/31` лінках spine/leaf.\n' +
        'Типові помилки: Називати приблизні цифри замість точних `50B` (`54B`); шукати проблему в BGP, коли зависають великі TLS/SMB пакети; пропонувати фрагментацію на VTEP.\n' +
        'Критерії оцінювання: 1 бал за точний розбір `50B`/`54B`, 1 бал за ентропію UDP source-port і ліміт одного elephant-потоку, 1 бал за механіку чорної діри PMTUD, 1 бал за відмову від фрагментації VXLAN.'
    },
    {
      title: 'Panel 101 · Enkapsulacja VXLAN, entropia UDP i awarie Jumbo MTU',
      roleTarget: 'Główny Inżynier Rozwiązywania Problemów DC',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-dp-vxlan-header-vni',
        'evpn5d2b-dp-udp-entropy-port',
        'evpn5d2b-dp-exact-mtu-overhead',
        'evpn5d2b-dp-df-pmtud-blackholes'
      ],
      brief:
        'Pytanie otwierające: Wylicz bajt po bajcie narzut enkapsulacji VXLAN i wyjaśnij, dlaczego dla `UDP 4789` zmienia się zewnętrzny port źródłowy.\n' +
        'Scenariusz praktyczny: Po migracji klastra na EVPN-VXLAN krótkie sesje SSH i pingi działają, lecz duże kopie zapasowe baz i uzgadnianie TLS wiszą. Jeden port spine ma 95% utylizacji, a drugi 0%.\n' +
        'Pytanie uzupełniające: Dlaczego mechanizm PMTUD na nowoczesnym Linuksie nie wykrył niższego MTU i nie odblokował transmisji TCP?\n' +
        'Trudna obiekcja: Czemu po prostu nie włączyć fragmentacji IP na VTEP w underlay zamiast zmieniać MTU na 100 portach przełączników?',
      answer:
        'B1–B2 Podsumowanie: VXLAN dokłada 50 bajtów nagłówków (`54` z tagiem VLAN), więc jeśli choć jedno łącze w underlay ma `1500B`, duże ramki z bitem `DF` są po cichu odrzucane, podczas gdy małe pingi przechodzą. Zewnętrzny port źródłowy UDP zmienia się na bazie wewnętrznego ruchu dla ECMP, ale pojedynczy duży strumień zawsze trafia na jeden uplink.\n' +
        'Szczegóły Senior: Enkapsulacja dodaje `14B Outer Eth + 20B Outer IP + 8B UDP + 8B VXLAN = 50B` (`54B` z zewnętrznym `802.1Q`). Przy stałym porcie docelowym `4789` wejściowy VTEP wylicza zewnętrzny port źródłowy UDP (`49152–65535`) z wewnętrznej krotki L2/L3/L4 pod ECMP. Pojedynczy strumień backupu ma jedną krotkę (stąd 95% na jednym łączu spine), a zwężenie MTU w underlay odrzuca zewnętrzne ramki z bitem `DF`, nie dostarczając komunikatu ICMP `Frag Needed` do VRF najemcy (czarna dziura PMTUD).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Wykonaj `ping <VTEP> df-bit packet-size 1550` (lub `9100` dla jumbo) oraz sprawdź `show interface | inc MTU` na wszystkich łączach `/31`.\n' +
        'Typowe błędy: Zgadywanie narzutu zamiast dokładnych `50B` (`54B`); szukanie błędu w BGP przy wiszących dużych pakietach TLS/SMB; dopuszczanie fragmentacji na VTEP.\n' +
        'Kryteria oceny: 1 pkt za dokładny rozkład `50B`/`54B`, 1 pkt za entropię UDP source-port i limit pojedynczego przepływu, 1 pkt za diagnozę czarnej dziury PMTUD, 1 pkt za odrzucenie fragmentacji w underlay.'
    }
  );

  // #102: BGP EVPN control plane
  regPanel(
    {
      id: 'evpn-panel-102',
      title: 'Panel 102 · BGP EVPN Control Plane (AFI 25/SAFI 70, iBGP RR vs eBGP & Next-Hop Integrity)',
      roleTarget: 'Senior BGP / EVPN Control-Plane Engineer',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-mpbgp-afi25-safi70',
        'evpn5d2b-cp-ibgp-spine-rr',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-cp-received-vs-forwarding'
      ],
      brief:
        'Opening Question: Why does BGP EVPN (`AFI 25 / SAFI 70`) scale VXLAN fabrics cleanly, and what happens to `next-hop` attributes in an iBGP Spine Route-Reflector design versus an eBGP EVPN design?\n' +
        'Practical Scenario: You deploy a 2-Spine, 6-Leaf eBGP EVPN fabric. `show bgp l2vpn evpn summary` is Established on all leaves, and `show bgp l2vpn evpn` shows remote Type-2 routes—yet `show l2route evpn mac all` and `show mac address-table` stay empty and VMs cannot ping across racks.\n' +
        'Follow-up: Which exact Spine configuration omissions break `received` vs `forwarding` programming in that scenario?\n' +
        'Challenging Objection: Why would anyone use eBGP for EVPN if iBGP Spine Route Reflectors keep `next-hop` unchanged automatically?',
      answer:
        'B1–B2 Summary: MP-BGP EVPN uses `AFI 25 / SAFI 70` to carry MAC, IP, and VTEP reachability across leaves. In iBGP Route Reflector designs, Spines leave the BGP `next-hop` untouched, whereas in eBGP EVPN Spines overwrite the `next-hop` to themselves by default—which breaks VXLAN forwarding unless explicitly configured with `next-hop-unchanged` and `retain route-target all`.\n' +
        'Senior Detail: A leaf can receive an EVPN route in BGP (`show bgp l2vpn evpn`) yet fail to install it into forwarding (`l2route` / `nve1`) for three classic reasons: (1) On eBGP Spines, forgetting `set ip next-hop unchanged` (or `next-hop-unchanged`) rewrites the VTEP `next-hop` to the Spine `Lo0` (which has no `nve1` tunnel!), (2) Forgetting `retain route-target all` on Spines that have no local VRFs causes Spines to drop all EVPN routes before reflecting them, or (3) Omitting `send-community extended` strips Route Targets (`RT`) and Router MACs (`RMAC`), so receiving leaves cannot import routes into local EVI/VRFs. eBGP EVPN remains attractive in huge multi-pod/multi-vendor fabrics to share one protocol across underlay and overlay and isolate ASN failure domains.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Compare `show bgp l2vpn evpn` (inspect `Next Hop` = remote Leaf `Lo1` and `Extcommunity: RT:... RMAC:...`) against `show l2route evpn mac all` and `show nve peers`.\n' +
        'Common Mistakes: Checking only `show bgp l2vpn evpn summary` (`Established`) and assuming the control plane is healthy; forgetting `retain route-target all` on Spines without local tenant VRFs; omitting `send-community extended`.\n' +
        'Senior Evaluation Rubric: 1 pt for `AFI 25/SAFI 70` + `received` vs `forwarding` distinction, 1 pt for diagnosing Spine `next-hop-unchanged` rewrite failure, 1 pt for `retain route-target all` + `send-community extended`, 1 pt for iBGP RR vs eBGP EVPN rationale.'
    },
    {
      title: 'Співбесіда 102 · Площина керування BGP EVPN (AFI 25/SAFI 70, iBGP RR проти eBGP і Next-Hop)',
      roleTarget: 'Старший інженер BGP / EVPN Control-Plane',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-mpbgp-afi25-safi70',
        'evpn5d2b-cp-ibgp-spine-rr',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-cp-received-vs-forwarding'
      ],
      brief:
        'Вступне питання: Чому BGP EVPN (`AFI 25 / SAFI 70`) чисто масштабує фабрику VXLAN і що відбувається з атрибутом `next-hop` у дизайні iBGP Spine RR проти eBGP EVPN?\n' +
        'Практичний сценарій: Ви розгорнули фабрику eBGP EVPN (2 Spine, 6 Leaf). `show bgp l2vpn evpn summary` у стані Established, у `show bgp l2vpn evpn` видно віддалені Type-2, але `show l2route evpn mac all` порожній і ВМ між стійками не пінгуються.\n' +
        'Уточнення: Які саме пропущені команди на Spine зривають перехід маршрутів із `received` у `forwarding`?\n' +
        'Гостре заперечення: Навіщо взагалі використовувати eBGP для EVPN, якщо iBGP Spine RR автоматично не змінює `next-hop`?',
      answer:
        'B1–B2 Відповідь: MP-BGP EVPN (`AFI 25 / SAFI 70`) переносить MAC, IP та адреси VTEP між листами. У схемі iBGP RR Spine не змінюють `next-hop`, а в eBGP за замовчуванням підставляють себе, що ламає VXLAN, якщо не ввімкнути `next-hop-unchanged` і `retain route-target all`.\n' +
        'Старший рівень: Маршрут може бути прийнятий у BGP (`show bgp l2vpn evpn`), але не потрапити у `l2route` / площину просування з трьох причин: (1) без `next-hop-unchanged` eBGP Spine перезаписує `next-hop` на власний `Lo0` (де немає `nve1`), (2) без `retain route-target all` Spine без локальних VRF відкидають маршрути замість ретрансляції, (3) без `send-community extended` втрачаються `RT` і `RMAC`. eBGP EVPN обирають у великих мультивендорних або мульти-под фабриках для єдиного протоколу й ізоляції доменів ASN.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Звірити `Next Hop` і `Extcommunity` у `show bgp l2vpn evpn` із `show l2route evpn mac all` і `show nve peers`.\n' +
        'Типові помилки: Орієнтуватися лише на `Established` у `summary`; забувати `retain route-target all` на Spine без VRF; пропускати `send-community extended`.\n' +
        'Критерії оцінювання: 1 бал за `AFI 25/SAFI 70` і різницю `received`/`forwarding`, 1 бал за діагностику `next-hop-unchanged`, 1 бал за `retain route-target all` + `send-community extended`, 1 бал за порівняння iBGP RR і eBGP.'
    },
    {
      title: 'Panel 102 · Control-Plane BGP EVPN (AFI 25/SAFI 70, iBGP RR vs eBGP i integralność Next-Hop)',
      roleTarget: 'Starszy Inżynier Control-Plane BGP / EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-mpbgp-afi25-safi70',
        'evpn5d2b-cp-ibgp-spine-rr',
        'evpn5d2b-cp-ebgp-evpn-designs',
        'evpn5d2b-cp-received-vs-forwarding'
      ],
      brief:
        'Pytanie otwierające: Dlaczego BGP EVPN (`AFI 25 / SAFI 70`) czysto skaluje fabryki VXLAN i co dzieje się z atrybutem `next-hop` w projekcie iBGP Spine RR względem eBGP EVPN?\n' +
        'Scenariusz praktyczny: Wdrożyłeś fabrykę eBGP EVPN (2 Spine, 6 Leaf). `show bgp l2vpn evpn summary` wykazuje Established, `show bgp l2vpn evpn` widzi zdalne trasy Type-2, lecz `show l2route evpn mac all` jest puste i VM między szafami nie pingują.\n' +
        'Pytanie uzupełniające: Jakie braki w konfiguracji Spine blokują instalację tras z `received` do `forwarding` w takim scenariuszu?\n' +
        'Trudna obiekcja: Po co w ogóle stosować eBGP dla EVPN, skoro iBGP Spine RR zachowuje `next-hop` automatycznie?',
      answer:
        'B1–B2 Podsumowanie: MP-BGP EVPN (`AFI 25 / SAFI 70`) przenosi adresy MAC, IP oraz VTEP między leafami. W układzie iBGP RR przełączniki Spine pozostawiają `next-hop` bez zmian, natomiast w eBGP domyślnie podstawiają siebie, co psuje VXLAN bez jawnego `next-hop-unchanged` oraz `retain route-target all`.\n' +
        'Szczegóły Senior: Trasa w BGP może istnieć jako `received` (`show bgp l2vpn evpn`), ale nie wejść do `l2route` / Data-Plane z trzech powodów: (1) brak `next-hop-unchanged` na eBGP Spine nadpisuje `next-hop` na `Lo0` Spine (który nie ma `nve1`), (2) brak `retain route-target all` powoduje odrzucanie tras EVPN przez Spine bez lokalnych VRF, (3) pominięcie `send-community extended` ucina `RT` i `RMAC`. eBGP EVPN wybiera się w dużych fabrykach multi-pod/multi-vendor dla ujednolicenia protokołu i izolacji domen AS.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Porównaj `Next Hop` oraz `Extcommunity` w `show bgp l2vpn evpn` ze stanem `show l2route evpn mac all` i `show nve peers`.\n' +
        'Typowe błędy: Sprawdzanie wyłącznie `Established` w `summary`; pominięcie `retain route-target all` na Spine bez VRF; brak `send-community extended`.\n' +
        'Kryteria oceny: 1 pkt za `AFI 25/SAFI 70` i różnicę `received`/`forwarding`, 1 pkt za diagnozę `next-hop-unchanged`, 1 pkt za `retain route-target all` + `send-community extended`, 1 pkt za argumentację iBGP RR vs eBGP.'
    }
  );

  // #103: EVPN route types
  regPanel(
    {
      id: 'evpn-panel-103',
      title: 'Panel 103 · EVPN Route Types Deep-Dive (Type-2, Type-3 IMET & Type-5 IP-Prefix)',
      roleTarget: 'Senior EVPN Protocol Specialist',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-rt-route-types-applicability',
        'evpn5d2b-rt-type2-mac-ip-host',
        'evpn5d2b-rt-type3-imet',
        'evpn5d2b-rt-type5-ip-prefix'
      ],
      brief:
        'Opening Question: Map EVPN Route Types 2, 3, and 5 to their exact jobs in an NX-OS VXLAN fabric, and explain when a single host generates BOTH a MAC-only Type-2 and a MAC+IP Type-2 route.\n' +
        'Practical Scenario: You bring up Ingress Replication on a new L2VNI (`10110`) across 4 leaves. Hosts on `LEAF-01` and `LEAF-03` can ARP for each other\'s MACs, yet BUM traffic never floods via `nve1` when Ingress Replication is configured (`show nve peers` stays empty for `VNI 10110`)—even though Type-2 routes appear later. Or vice versa: `nve1` peers exist via Type-3, yet external `/24` prefixes from Border Leaf never appear in `VRF-CORP`.\n' +
        'Follow-up: Why can\'t we just advertise `/24` subnets with Type-2 instead of introducing Type-5 IP-Prefix routes?\n' +
        'Challenging Objection: If Type-2 already carries `/32` host IPs, why do we still need Type-5 inside the fabric at all?',
      answer:
        'B1–B2 Summary: Type-2 carries individual host MAC and `/32` IP reachability; Type-3 (IMET) builds the BUM replication list for Ingress Replication across VTEPs; Type-5 advertises summarized IP prefixes (like `0.0.0.0/0` or `/24` external networks) without tying them to a Layer-2 MAC/VLAN.\n' +
        'Senior Detail: A silent L2 frame populates a MAC-only Type-2 route (for bridging), while ARP/GARP on a Layer-3 SVI generates a MAC+IP Type-2 route carrying both the L2VNI and L3VNI Route Targets plus the VTEP `RMAC` for Symmetric IRB and ARP suppression. Type-3 IMET (`Inclusive Multicast Ethernet Tag`) is required by Ingress Replication to auto-discover every remote VTEP participating in an L2VNI (`show nve peers`). Type-5 (`IP Prefix Route`) decouples L3 prefixes (`0.0.0.0/0`, external WAN `/24`s, or summarized fabric subnets) from host MACs—impossible with Type-2 `/32` host entries—and encapsulates directly via the VRF `L3VNI`.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Filter `show bgp l2vpn evpn route-type 2`, `route-type 3`, and `route-type 5`; verify `show nve peers` populates via Type-3 IMET and `show ip route vrf <VRF>` installs Type-5 prefixes.\n' +
        'Common Mistakes: Thinking Type-3 IMET is used for unicast routing; forgetting `advertise l2vpn evpn` under BGP IPv4 VRF to generate Type-5 routes; confusing Type-2 `/32` host routes with Type-5 subnet prefixes.\n' +
        'Senior Evaluation Rubric: 1 pt for exact roles of Type-2/3/5, 1 pt for MAC-only vs MAC+IP Type-2 distinction, 1 pt for Type-3 IMET Ingress Replication peer discovery, 1 pt for why Type-5 is mandatory for external/summarized L3 prefixes.'
    },
    {
      title: 'Співбесіда 103 · Типи маршрутів EVPN (Type-2, Type-3 IMET і Type-5 IP-Prefix)',
      roleTarget: 'Старший спеціаліст із протоколів EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-rt-route-types-applicability',
        'evpn5d2b-rt-type2-mac-ip-host',
        'evpn5d2b-rt-type3-imet',
        'evpn5d2b-rt-type5-ip-prefix'
      ],
      brief:
        'Вступне питання: Зіставте типи маршрутів EVPN Type-2, Type-3 і Type-5 із їхніми точними функціями у фабриці NX-OS VXLAN і поясніть, коли один хост генерує і MAC-only Type-2, і MAC+IP Type-2.\n' +
        'Практичний сценарій: Ви піднімаєте Ingress Replication на новому L2VNI (`10110`), але `show nve peers` залишається порожнім для `VNI 10110` (немає Type-3), або навпаки — піри `nve1` є, але зовнішні префікси `/24` із Border Leaf не потрапляють у `VRF-CORP`.\n' +
        'Уточнення: Чому не можна оголошувати підмережі `/24` через Type-2 замість додавання Type-5 IP-Prefix?\n' +
        'Гостре заперечення: Якщо Type-2 вже несе `/32` IP хостів, навіщо взагалі потрібен Type-5 усередині фабрики?',
      answer:
        'B1–B2 Відповідь: Type-2 переносить MAC і `/32` IP окремих хостів; Type-3 (IMET) формує список VTEP для реплікації BUM у режимі Ingress Replication; Type-5 оголошує агреговані IP-префікси (`0.0.0.0/0`, зовнішні `/24`) без привʼязки до MAC чи L2 VLAN.\n' +
        'Старший рівень: Звичайний L2-кадр створює MAC-only Type-2, а ARP на L3 SVI — маршрут MAC+IP Type-2 із двома RT (L2VNI і L3VNI) та `RMAC` для Symmetric IRB і `suppress-arp`. Type-3 IMET потрібен для автовиявлення всіх віддалених VTEP на L2VNI (`show nve peers`) під Ingress Replication. Type-5 відвʼязує L3-префікси (зовнішні мережі, маршрути за замовчуванням, сумаризацію) від конкретних MAC-адрес і направляє їх прямо через `L3VNI` VRF.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `show bgp l2vpn evpn route-type 2 / 3 / 5`, переконатися в появі пірів у `show nve peers` (від Type-3) і префіксів у `show ip route vrf` (від Type-5).\n' +
        'Типові помилки: Вважати Type-3 маршрутом юнікасту; забувати `advertise l2vpn evpn` у BGP VRF для генерації Type-5; плутати `/32` Type-2 із префіксним Type-5.\n' +
        'Критерії оцінювання: 1 бал за ролі Type-2/3/5, 1 бал за MAC-only проти MAC+IP Type-2, 1 бал за Type-3 IMET у Ingress Replication, 1 бал за обґрунтування Type-5 для зовнішніх/сумарних L3-префіксів.'
    },
    {
      title: 'Panel 103 · Typy tras EVPN (Type-2, Type-3 IMET i Type-5 IP-Prefix)',
      roleTarget: 'Starszy Specjalista Protokołów EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-rt-route-types-applicability',
        'evpn5d2b-rt-type2-mac-ip-host',
        'evpn5d2b-rt-type3-imet',
        'evpn5d2b-rt-type5-ip-prefix'
      ],
      brief:
        'Pytanie otwierające: Przypisz typy tras EVPN Type-2, Type-3 i Type-5 do ich dokładnych ról w fabryce NX-OS VXLAN i wyjaśnij, kiedy jeden host generuje zarówno MAC-only Type-2, jak i MAC+IP Type-2.\n' +
        'Scenariusz praktyczny: Uruchamiasz Ingress Replication na nowym L2VNI (`10110`), lecz `show nve peers` pozostaje puste dla `VNI 10110` (brak Type-3), albo odwrotnie — peerowie `nve1` są obecni, ale zewnętrzne prefiksy `/24` z Border Leaf nie trafiają do `VRF-CORP`.\n' +
        'Pytanie uzupełniające: Dlaczego nie można rozgłaszać podsieci `/24` trasami Type-2 zamiast wprowadzać Type-5 IP-Prefix?\n' +
        'Trudna obiekcja: Skoro Type-2 przenosi już `/32` IP hostów, po co w ogóle potrzebny jest Type-5 wewnątrz fabryki?',
      answer:
        'B1–B2 Podsumowanie: Type-2 przenosi adresy MAC i `/32` IP pojedynczych hostów; Type-3 (IMET) buduje listę replikacji BUM dla Ingress Replication między VTEP-ami; Type-5 rozgłasza sumaryczne prefiksy IP (`0.0.0.0/0`, sieci zewnętrzne `/24`) bez wiązania ich z MAC czy VLAN-em L2.\n' +
        'Szczegóły Senior: Ruch czysto L2 tworzy MAC-only Type-2, natomiast ARP na L3 SVI generuje trasę MAC+IP Type-2 z dwoma RT (L2VNI i L3VNI) oraz `RMAC` dla Symmetric IRB i `suppress-arp`. Type-3 IMET jest niezbędny w Ingress Replication do automatycznego wykrywania zdalnych VTEP-ów na L2VNI (`show nve peers`). Type-5 uniezależnia prefiksy L3 (trasy zewnętrzne, domyślne, sumaryzacje) od adresów MAC i przekazuje je bezpośrednio przez `L3VNI` danego VRF.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Sprawdź `show bgp l2vpn evpn route-type 2 / 3 / 5`, obecność peerów w `show nve peers` (z Type-3) oraz prefiksów w `show ip route vrf` (z Type-5).\n' +
        'Typowe błędy: Mylenie Type-3 z routingiem unicast; brak `advertise l2vpn evpn` w BGP VRF dla generacji Type-5; mylenie tras hostowych `/32` Type-2 z prefiksami Type-5.\n' +
        'Kryteria oceny: 1 pkt za role Type-2/3/5, 1 pkt za rozróżnienie MAC-only vs MAC+IP Type-2, 1 pkt za Type-3 IMET w Ingress Replication, 1 pkt za uzasadnienie Type-5 dla prefiksów zewnętrznych i sumarycznych.'
    }
  );

  // #104: RD and RT
  regPanel(
    {
      id: 'evpn-panel-104',
      title: 'Panel 104 · Route Distinguishers (RD), Route Targets (RT) & NLRI Extended Communities',
      roleTarget: 'Multi-Tenant EVPN Policy Engineer',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-extended-communities',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-nlri-decoding'
      ],
      brief:
        'Opening Question: Clearly distinguish what a Route Distinguisher (`RD`) does versus what a Route Target (`RT`) does in MP-BGP EVPN, and list the key extended communities attached to an EVPN update.\n' +
        'Practical Scenario: Two tenants (`TENANT-A` and `TENANT-B`) reuse `10.10.10.0/24` (`L2VNI 10101` vs `10201`). Someone manually hardcodes the SAME RD (`65100:10`) on both VRFs/EVIs thinking "their Route Targets are different, so they stay isolated." What breaks on the Spine Route Reflector?\n' +
        'Follow-up: Walk through how to decode a Type-2 NLRI string like `[2]:[0]:[48]:[0050.5689.1111]:[32]:[10.10.10.50]` and what happens if `Router MAC` is missing.\n' +
        'Challenging Objection: Why doesn\'t `rd auto` just use the VNI number as the RD everywhere?',
      answer:
        'B1–B2 Summary: The `RD` makes an identical prefix unique inside BGP tables so two tenants can reuse the same IP without overwriting each other, while the `RT` is an extended community that controls which VRF or L2VNI imports that route. Using the same RD on two tenants causes the Spine Route Reflector to pick one best path and hide the other tenant\'s route completely.\n' +
        'Senior Detail: An EVPN route key is `RD + NLRI`; if `TENANT-A` and `TENANT-B` share `RD 65100:10`, BGP treats their `10.10.10.50` Type-2 (or `10.10.10.0/24` Type-5) routes as competing paths for the SAME prefix and drops the non-best path at the RR! That is why NX-OS `rd auto` generates `<VTEP_IP>:<L2VNI/VRF_ID>` (unique per switch and per instance, also preserving ECMP paths from dual-homed vPC/ESI leaves). Along with `RT`, EVPN attaches Extended Communities for `Encapsulation: VXLAN`, `Router MAC` (egress VTEP MAC for Symmetric IRB L3VNI forwarding), and `MAC Mobility` (sequence number). Without `Router MAC`, Symmetric IRB L3 forwarding fails.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Run `show bgp l2vpn evpn` to inspect `Route Distinguisher`, decode `[Type]:[ESI]:[EthTag]:[MACLen]:[MAC]:[IPLen]:[IP]`, and verify `Extcommunity: RT:... ENCAP:8 Router MAC:...`.\n' +
        'Common Mistakes: Claiming RD provides tenant security/isolation (RT provides import isolation; RD provides BGP uniqueness); reusing identical static RDs across leaves (breaks RR ECMP reflection); omitting `send-community extended`.\n' +
        'Senior Evaluation Rubric: 1 pt for RD uniqueness vs RT import/export control, 1 pt for Spine RR route-hiding diagnosis when RDs collide, 1 pt for NLRI decoding + `rd auto` per-VTEP ECMP benefit, 1 pt for `ENCAP:8` / `Router MAC` / `MAC Mobility` communities.'
    },
    {
      title: 'Співбесіда 104 · Route Distinguisher (RD), Route Target (RT) і декодування NLRI',
      roleTarget: 'Інженер політик мультитенантного EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-extended-communities',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-nlri-decoding'
      ],
      brief:
        'Вступне питання: Чітко розмежуйте роль Route Distinguisher (`RD`) і Route Target (`RT`) у MP-BGP EVPN та перелічіть ключові extended communities в оновленнях EVPN.\n' +
        'Практичний сценарій: Орендарі `TENANT-A` і `TENANT-B` використовують однакову мережу `10.10.10.0/24`. Хтось задав однаковий `RD 65100:10` обом, вважаючи, що різні `RT` усе одно їх ізолюють. Що зламається на Spine Route Reflector?\n' +
        'Уточнення: Розшифруйте рядок NLRI `[2]:[0]:[48]:[0050.5689.1111]:[32]:[10.10.10.50]` і поясніть наслідок відсутності `Router MAC`.\n' +
        'Гостре заперечення: Чому `rd auto` не використовує просто номер VNI як RD на всіх листах?',
      answer:
        'B1–B2 Відповідь: `RD` робить однакові префікси унікальними в таблиці BGP, щоб орендарі не перезаписували маршрути один одного, а `RT` визначає, у який VRF або L2VNI маршрут імпортується. Однаковий RD змушує Spine RR обрати лише один «найкращий» шлях і сховати маршрут іншого орендаря.\n' +
        'Старший рівень: Ключ маршруту EVPN — це `RD + NLRI`. За однакового `RD` BGP бачить маршрути двох орендарів як два шляхи до одного префікса і відкидає не-best маршрут на RR. Тому `rd auto` у NX-OS формує `<VTEP_IP>:<ID>`, гарантуючи унікальність і для різних орендарів, і для кількох шляхів ECMP від різних VTEP. Серед Extended Communities ключові: `RT`, `ENCAP:8 (VXLAN)`, `Router MAC` (для Symmetric IRB) та `MAC Mobility`.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): У `show bgp l2vpn evpn` перевірити `Route Distinguisher`, розшифрувати поля Type-2 `[Type]:[EthTag]:[MACLen]:[MAC]:[IPLen]:[IP]` та `Extcommunity: RT:... ENCAP:8 Router MAC:...`.\n' +
        'Типові помилки: Стверджувати, що RD відповідає за безпеку/ізоляцію замість RT; ставити однаковий статичний RD на всіх листах (вбиває ECMP на RR); забувати `send-community extended`.\n' +
        'Критерії оцінювання: 1 бал за розділення RD та RT, 1 бал за діагностику приховування маршрутів на RR, 1 бал за декодування NLRI й роль `rd auto` для ECMP, 1 бал за extended communities.'
    },
    {
      title: 'Panel 104 · Route Distinguisher (RD), Route Target (RT) i dekodowanie NLRI',
      roleTarget: 'Inżynier Polityk Multi-Tenant EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-cp-rd-vs-rt-separation',
        'evpn5d2b-cp-extended-communities',
        'evpn5d2b-cp-import-export-policy',
        'evpn5d2b-rt-nlri-decoding'
      ],
      brief:
        'Pytanie otwierające: Wyraźnie rozróżnij rolę Route Distinguisher (`RD`) i Route Target (`RT`) w MP-BGP EVPN oraz wymień kluczowe extended communities w aktualizacjach EVPN.\n' +
        'Scenariusz praktyczny: Najemcy `TENANT-A` i `TENANT-B` używają tej samej podsieci `10.10.10.0/24`. Ktoś ustawił identyczny `RD 65100:10` dla obu, sądząc że różne `RT` zapewniają izolację. Co zepsuje się na Spine Route Reflector?\n' +
        'Pytanie uzupełniające: Zdekoduj zapis NLRI `[2]:[0]:[48]:[0050.5689.1111]:[32]:[10.10.10.50]` i wskaż skutek braku `Router MAC`.\n' +
        'Trudna obiekcja: Dlaczego `rd auto` nie używa po prostu samego numeru VNI jako RD na wszystkich leafach?',
      answer:
        'B1–B2 Podsumowanie: `RD` czyni identyczny prefiks unikalnym w tablicy BGP, aby najemcy nie nadpisywali sobie tras, natomiast `RT` steruje tym, do którego VRF lub L2VNI trasa jest importowana. Ten sam RD na dwóch najemcach sprawia, że Spine RR wybiera jedną ścieżkę best-path i ukrywa drugiego najemcę.\n' +
        'Szczegóły Senior: Klucz trasy EVPN to `RD + NLRI`. Przy wspólnym `RD` BGP traktuje trasy obu najemców jako konkurencyjne ścieżki do tego samego prefiksu i wycina słabszą na RR. Dlatego `rd auto` w NX-OS generuje `<VTEP_IP>:<ID>`, zapewniając unikalność między najemcami oraz zachowując równoległe ścieżki ECMP z różnych VTEP-ów. Kluczowe Extended Communities to `RT`, `ENCAP:8 (VXLAN)`, `Router MAC` (dla Symmetric IRB) i `MAC Mobility`.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): W `show bgp l2vpn evpn` zweryfikuj `Route Distinguisher`, zdekoduj pola Type-2 `[Type]:[EthTag]:[MACLen]:[MAC]:[IPLen]:[IP]` oraz `Extcommunity: RT:... ENCAP:8 Router MAC:...`.\n' +
        'Typowe błędy: Twierdzenie, że RD izoluje najemców zamiast RT; ustawianie identycznego statycznego RD na leafach (psuło ECMP na RR); brak `send-community extended`.\n' +
        'Kryteria oceny: 1 pkt za rozdział RD vs RT, 1 pkt za diagnozę ukrywania tras na RR, 1 pkt za dekodowanie NLRI i korzyść `rd auto` dla ECMP, 1 pkt za extended communities.'
    }
  );

  // #105: Symmetric & Asymmetric IRB
  regPanel(
    {
      id: 'evpn-panel-105',
      title: 'Panel 105 · Distributed Anycast Gateway, Symmetric IRB & Asymmetric IRB',
      roleTarget: 'Senior EVPN Data-Plane & IRB Architect',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-l3vni-associate-vrf',
        'evpn5d2b-irb-distributed-anycast-gw',
        'evpn5d2b-irb-asymmetric-irb-mechanics',
        'evpn5d2b-irb-sym-vs-asym-head-to-head'
      ],
      brief:
        'Opening Question: Trace a packet from Host A (`10.10.10.11`, VLAN 10 on `LEAF-01`) to Host B (`10.10.20.22`, VLAN 20 on `LEAF-04`) using Symmetric IRB, assuming `LEAF-01` does NOT have VLAN 20 configured and `LEAF-04` does NOT have VLAN 10 configured.\n' +
        'Practical Scenario: You add a new tenant `VRF-FINANCE` (`L3VNI 50010`) across 8 leaves. Intra-VLAN traffic inside `VLAN 10` works across racks, and pings from Host A to its local Anycast Gateway (`10.10.10.1`) succeed—yet routing from `VLAN 10` (`LEAF-01`) to `VLAN 20` (`LEAF-04`) fails silently.\n' +
        'Follow-up: What are the top three Symmetric IRB misconfigurations to check immediately, and how does Asymmetric IRB differ?\n' +
        'Challenging Objection: Why does Symmetric IRB need a transit `L3VNI` (`associate-vrf`) and inner `Router MAC` rewrite when Asymmetric IRB only performs routing on the ingress leaf?',
      answer:
        'B1–B2 Summary: In Symmetric IRB, the ingress leaf routes the packet into the tenant VRF\'s shared transit `L3VNI`, swaps the inner MACs to the leaf Router MACs, and sends it to the egress leaf, which routes it locally into the destination VLAN. Because `LEAF-01` only needs local `VLAN 10` plus the transit `L3VNI`, leaves never have to store remote VLANs or remote MAC tables like Asymmetric IRB requires.\n' +
        'Senior Detail: Packet walk: (1) Host A ARPs `10.10.10.1` and receives `LEAF-01`\'s Distributed Anycast Gateway MAC (`fabric forwarding anycast-gateway-mac`); (2) `LEAF-01` performs a L3 lookup in `VRF-FINANCE` for `10.10.20.22/32`, finding `L3VNI 50010` + `LEAF-04`\'s VTEP IP + `LEAF-04 RMAC` (learned from Type-2 extended communities); (3) `LEAF-01` encapsulates with VNI `50010`, outer Src `LEAF-01 Lo1` → Dst `LEAF-04 Lo1`, inner SrcMAC `LEAF-01 RMAC` → DstMAC `LEAF-04 RMAC`; (4) `LEAF-04` decapsulates, sees `L3VNI 50010` + its own `RMAC`, routes inside `VRF-FINANCE`, and delivers L2 to Host B in `VLAN 20`. Asymmetric IRB skips the transit L3VNI by routing at ingress and bridging directly in destination `L2VNI 10020`, which forces EVERY leaf to configure EVERY VLAN/L2VNI and absorb massive MAC/ARP scale.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show nve vni` lists `50010` as `Type: L3` (`associate-vrf`), `show ip route vrf VRF-FINANCE 10.10.20.22` resolves via `50010` + `RMAC`, and `show fabric forwarding` shows identical `anycast-gateway-mac` on all leaves.\n' +
        'Common Mistakes: Forgetting `member vni 50010 associate-vrf` under `interface nve1`; missing `ip forward` / `vrf member` or `mtu 9216` on the L3VNI SVI (`VLAN 3901`); mismatched `fabric forwarding anycast-gateway-mac` on one leaf.\n' +
        'Senior Evaluation Rubric: 1 pt for exact Symmetric IRB packet walk (`L3VNI` + `RMAC`), 1 pt for `associate-vrf` + `anycast-gateway-mac` troubleshooting, 1 pt for Asymmetric IRB scale flaw (every VLAN on every leaf), 1 pt for decoupling L2VNI presence across racks.'
    },
    {
      title: 'Співбесіда 105 · Distributed Anycast Gateway, Symmetric IRB та Asymmetric IRB',
      roleTarget: 'Старший архітектор Data-Plane та IRB у EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-l3vni-associate-vrf',
        'evpn5d2b-irb-distributed-anycast-gw',
        'evpn5d2b-irb-asymmetric-irb-mechanics',
        'evpn5d2b-irb-sym-vs-asym-head-to-head'
      ],
      brief:
        'Вступне питання: Простежте рух пакета від Хоста A (`10.10.10.11`, VLAN 10 на `LEAF-01`) до Хоста B (`10.10.20.22`, VLAN 20 на `LEAF-04`) у Symmetric IRB, якщо на `LEAF-01` немає VLAN 20, а на `LEAF-04` немає VLAN 10.\n' +
        'Практичний сценарій: Ви додали `VRF-FINANCE` (`L3VNI 50010`) на 8 листів. Трафік усередині `VLAN 10` та пінг до локального Anycast Gateway (`10.10.10.1`) працюють, але маршрутизація з `VLAN 10` (`LEAF-01`) у `VLAN 20` (`LEAF-04`) мовчки провалюється.\n' +
        'Уточнення: Які три типові помилки конфігурації Symmetric IRB слід перевірити першими і чим відрізняється Asymmetric IRB?\n' +
        'Гостре заперечення: Навіщо Symmetric IRB потрібен транзитний `L3VNI` (`associate-vrf`) і підміна `Router MAC`, якщо Asymmetric IRB маршрутизує лише на вході?',
      answer:
        'B1–B2 Відповідь: У Symmetric IRB вхідний лист маршрутизує пакет у спільний транзитний `L3VNI` цього VRF, підміняє внутрішні MAC на Router MAC листів і шле пакет вихідному листу, який доставляє його локально в цільовий VLAN. Завдяки цьому `LEAF-01` не повинен тримати віддалені VLAN і чужі MAC-таблиці, як це змушує робити Asymmetric IRB.\n' +
        'Старший рівень: Проходження пакета: (1) Хост A шле пакет на локальний Anycast Gateway MAC `LEAF-01`; (2) `LEAF-01` знаходить `10.10.20.22/32` у `VRF-FINANCE` через `L3VNI 50010` і `LEAF-04 RMAC` із Type-2; (3) Інкапсулює із `VNI 50010`, внутрішнім SrcMAC = `LEAF-01 RMAC`, DstMAC = `LEAF-04 RMAC`; (4) `LEAF-04` декапсулює, виконує L3-пошук у `VRF-FINANCE` і віддає у `VLAN 20`. Asymmetric IRB інкапсулює одразу в цільовий `L2VNI 10020`, що змушує тримати ВСІ L2VNI та ВСІ MAC/ARP на кожному листі.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `Type: L3` (`associate-vrf`) у `show nve vni`, `L3VNI` + `RMAC` у `show ip route vrf VRF-FINANCE` та однаковий `anycast-gateway-mac` у `show fabric forwarding`.\n' +
        'Типові помилки: Забутий `member vni 50010 associate-vrf` у `nve1`; відсутній службовий SVI для L3VNI або `mtu 9216`; різний `anycast-gateway-mac` на одному з листів.\n' +
        'Критерії оцінювання: 1 бал за точний packet walk Symmetric IRB, 1 бал за діагностику `associate-vrf`/`anycast-gateway-mac`, 1 бал за проблему масштабування Asymmetric IRB, 1 бал за розвʼязання локальної присутності L2VNI.'
    },
    {
      title: 'Panel 105 · Distributed Anycast Gateway, Symmetric IRB i Asymmetric IRB',
      roleTarget: 'Starszy Architekt Data-Plane i IRB w EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-irb-l3vni-associate-vrf',
        'evpn5d2b-irb-distributed-anycast-gw',
        'evpn5d2b-irb-asymmetric-irb-mechanics',
        'evpn5d2b-irb-sym-vs-asym-head-to-head'
      ],
      brief:
        'Pytanie otwierające: Prześledź pakiet od Hosta A (`10.10.10.11`, VLAN 10 na `LEAF-01`) do Hosta B (`10.10.20.22`, VLAN 20 na `LEAF-04`) w Symmetric IRB, zakładając że `LEAF-01` NIE ma VLAN 20, a `LEAF-04` NIE ma VLAN 10.\n' +
        'Scenariusz praktyczny: Wdrażasz `VRF-FINANCE` (`L3VNI 50010`) na 8 leafach. Ruch wewnątrz `VLAN 10` oraz pingi do lokalnego Anycast Gateway (`10.10.10.1`) działają, lecz routing między `VLAN 10` (`LEAF-01`) a `VLAN 20` (`LEAF-04`) po cichu zawodzi.\n' +
        'Pytanie uzupełniające: Jakie trzy błędy konfiguracji Symmetric IRB sprawdzisz od razu i czym różni się Asymmetric IRB?\n' +
        'Trudna obiekcja: Dlaczego Symmetric IRB wymaga tranzytowego `L3VNI` (`associate-vrf`) i przepisania `Router MAC`, skoro Asymmetric IRB trasuje tylko na wejściu?',
      answer:
        'B1–B2 Podsumowanie: W Symmetric IRB leaf wejściowy trasuje pakiet do wspólnego tranzytowego `L3VNI` tego VRF, podmienia wewnętrzne adresy MAC na Router MAC leafów i wysyła do leafa wyjściowego, który trasuje go lokalnie do docelowego VLAN-u. Dzięki temu `LEAF-01` nie musi posiadać zdalnych VLAN-ów ani odległych tablic MAC, czego wymaga Asymmetric IRB.\n' +
        'Szczegóły Senior: Przepływ pakietu: (1) Host A wysyła ramkę na lokalny Anycast Gateway MAC na `LEAF-01`; (2) `LEAF-01` szuka `10.10.20.22/32` w `VRF-FINANCE`, znajdując `L3VNI 50010` oraz `LEAF-04 RMAC` z Route Type-2; (3) Enkapsuluje z `VNI 50010`, wewnętrznym SrcMAC = `LEAF-01 RMAC`, DstMAC = `LEAF-04 RMAC`; (4) `LEAF-04` dekapsuluje, sprawdza tablicę `VRF-FINANCE` i dostarcza do `VLAN 20`. Asymmetric IRB enkapsuluje od razu w docelowy `L2VNI 10020`, wymuszając obecność WSZYSTKICH L2VNI i pełnych tablic MAC/ARP na każdym leafie.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Zweryfikuj `Type: L3` (`associate-vrf`) w `show nve vni`, `L3VNI` + `RMAC` w `show ip route vrf VRF-FINANCE` oraz identyczny `anycast-gateway-mac` w `show fabric forwarding`.\n' +
        'Typowe błędy: Brak `member vni 50010 associate-vrf` na `nve1`; brak technicznego SVI dla L3VNI lub `mtu 9216`; niezgodny `anycast-gateway-mac` na jednym z leafów.\n' +
        'Kryteria oceny: 1 pkt za dokładny packet walk Symmetric IRB, 1 pkt za diagnostykę `associate-vrf`/`anycast-gateway-mac`, 1 pkt za ograniczenia skali Asymmetric IRB, 1 pkt za rozdzielenie obecności L2VNI między szafami.'
    }
  );

  // #106: ARP suppression & BUM
  regPanel(
    {
      id: 'evpn-panel-106',
      title: 'Panel 106 · BUM Replication (Ingress Replication vs Multicast) & ARP Suppression',
      roleTarget: 'Senior EVPN Fabric Operations Engineer',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-ingress-replication',
        'evpn5d2b-bum-multicast-underlay',
        'evpn5d2b-bum-arp-suppression',
        'evpn5d2b-bum-unknown-unicast-policies'
      ],
      brief:
        'Opening Question: Contrast Ingress Replication (`head-end replication`) against PIM ASM Multicast underlay for handling Broadcast, Unknown Unicast, and Multicast (`BUM`) traffic in EVPN-VXLAN, and explain how `suppress-arp` reduces spine BUM load.\n' +
        'Practical Scenario: You enable `suppress-arp` on a 12-leaf production fabric without checking switch hardware resources first. Immediately, NX-OS rejects the command on half the leaves or drops ARP traffic, while an unknown-unicast flood from a legacy clustering appliance spikes CPU/bandwidth across spines.\n' +
        'Follow-up: What TCAM prerequisite is required for `suppress-arp` on Nexus 9000, and when does `suppress-arp` still flood an ARP request to remote VTEPs?\n' +
        'Challenging Objection: If `suppress-arp` already eliminates ARP broadcasts across the fabric, why bother deploying PIM ASM multicast underlay at all?',
      answer:
        'B1–B2 Summary: Ingress Replication copies every BUM packet at the source leaf into individual unicast VXLAN tunnels to each peer, which is simple to configure on small fabrics but wastes uplink bandwidth as leaf count grows. Multicast underlay sends one copy to the spine and lets the underlay replicate efficiently, while `suppress-arp` lets the local leaf answer ARP requests directly from its BGP EVPN cache instead of flooding them.\n' +
        'Senior Detail: With `suppress-arp`, when Host A ARPs for Host B, the ingress leaf checks its local ARP suppression cache (populated by EVPN Type-2 MAC+IP routes) and proxies the ARP reply locally—dropping the broadcast before VXLAN encapsulation. However, if Host B\'s `/32` IP is NOT in the cache (e.g., silent host or initial boot), the leaf floods the ARP as BUM (`cache miss`). Nexus 9000 requires `hardware access-list tcam region arp-ether 256` (requiring switch reload) before enabling `suppress-arp`. Even with ARP suppressed, L2 application multicast, NetBIOS/DHCP broadcasts, and unknown unicast (`suppress-unknown-unicast` caveats) still traverse the BUM tree—making PIM ASM (`Anycast-RP`) essential above ~16–24 leaves.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show hardware access-list tcam region | inc arp-ether`, `show ip arp suppression-cache detail`, and `show nve vni <vni> detail` (`Mcast-Group` vs `Ingr-Repl` + `ARP-Suppression: Enabled`).\n' +
        'Common Mistakes: Enabling `suppress-arp` without carving `arp-ether` TCAM first; assuming `suppress-arp` stops ALL BUM traffic (non-ARP broadcast/multicast/unknown-unicast still floods); turning on `suppress-unknown-unicast` blindly and breaking passive appliances.\n' +
        'Senior Evaluation Rubric: 1 pt for IR vs Multicast underlay scaling trade-off, 1 pt for `arp-ether` TCAM + reload prerequisite, 1 pt for ARP suppression hit vs miss behavior, 1 pt for non-ARP BUM & unknown-unicast policies.'
    },
    {
      title: 'Співбесіда 106 · Реплікація BUM (Ingress Replication проти Multicast) і ARP Suppression',
      roleTarget: 'Старший інженер експлуатації фабрики EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-ingress-replication',
        'evpn5d2b-bum-multicast-underlay',
        'evpn5d2b-bum-arp-suppression',
        'evpn5d2b-bum-unknown-unicast-policies'
      ],
      brief:
        'Вступне питання: Порівняйте Ingress Replication і PIM ASM Multicast underlay для передачі трафіку BUM у EVPN-VXLAN та поясніть, як `suppress-arp` зменшує навантаження на Spine.\n' +
        'Практичний сценарій: Ви вмикаєте `suppress-arp` на 12-листовій фабриці без попередньої перевірки ресурсів комутаторів — частина листів відхиляє команду або ламає ARP, а невідомий юнікаст від старого кластера навантажує аплінки.\n' +
        'Уточнення: Яка попередня нарізка TCAM потрібна для `suppress-arp` на Nexus 9000 і коли `suppress-arp` усе ж флудить ARP-запит на віддалені VTEP?\n' +
        'Гостре заперечення: Якщо `suppress-arp` прибирає ARP-броадкасти з фабрики, навіщо взагалі налаштовувати PIM ASM multicast у underlay?',
      answer:
        'B1–B2 Відповідь: При Ingress Replication вхідний лист сам дублює кожен BUM-пакет кожному піру, що просто на малих фабриках, але перевантажує аплінки при зростанні. Multicast underlay передає одну копію до spine, а `suppress-arp` дозволяє листу відповідати на ARP локально зі свого кешу EVPN без флудингу.\n' +
        'Старший рівень: При `suppress-arp` лист шукає цільовий IP у таблиці придушення (наповненій із маршрутів Type-2 MAC+IP) і відповідає локально. При промаху кешу (`cache miss`, наприклад тихий або новий хост) лист флудить ARP через BUM. На Nexus 9000 спочатку потрібне `hardware access-list tcam region arp-ether 256` із перезавантаженням. Навіть із `suppress-arp` по фабриці все одно ходять L2 multicast, DHCP та unknown unicast, тому понад ~16–24 листи доцільний PIM ASM (`Anycast-RP`).\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `show hardware access-list tcam region | inc arp-ether`, `show ip arp suppression-cache detail` і `show nve vni <vni> detail`.\n' +
        'Типові помилки: Увімкнення `suppress-arp` без `arp-ether` TCAM; хибна думка, що `suppress-arp` зупиняє весь BUM; сліпе ввімкнення `suppress-unknown-unicast` для кластерів із пасивними нодами.\n' +
        'Критерії оцінювання: 1 бал за компроміс IR проти Multicast, 1 бал за `arp-ether` TCAM + reload, 1 бал за хіт/міс кешу ARP suppression, 1 бал за решту BUM і політику unknown-unicast.'
    },
    {
      title: 'Panel 106 · Replikacja BUM (Ingress Replication vs Multicast) i ARP Suppression',
      roleTarget: 'Starszy Inżynier Operacyjny Fabryki EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-ingress-replication',
        'evpn5d2b-bum-multicast-underlay',
        'evpn5d2b-bum-arp-suppression',
        'evpn5d2b-bum-unknown-unicast-policies'
      ],
      brief:
        'Pytanie otwierające: Porównaj Ingress Replication z PIM ASM Multicast underlay dla ruchu BUM w EVPN-VXLAN oraz wyjaśnij, jak `suppress-arp` ogranicza obciążenie Spine.\n' +
        'Scenariusz praktyczny: Włączasz `suppress-arp` na fabryce z 12 leafami bez wcześniejszej kontroli zasobów sprzętowych — część leafów odrzuca komendę lub psuje ARP, a zalew unknown-unicast ze starego klastra obciąża uplinki.\n' +
        'Pytanie uzupełniające: Jaki warunek TCAM jest wymagany dla `suppress-arp` na Nexus 9000 i kiedy `suppress-arp` nadal wysyła żądanie ARP jako flood do zdalnych VTEP?\n' +
        'Trudna obiekcja: Skoro `suppress-arp` eliminuje rozgłoszenia ARP w fabryce, po co w ogóle wdrażać multicast PIM ASM w underlay?',
      answer:
        'B1–B2 Podsumowanie: W Ingress Replication leaf źródłowy kopiuje każdy pakiet BUM w osobne tunele unicast do każdego peera, co jest proste w małej skali, lecz marnuje pasmo wraz ze wzrostem liczby leafów. Multicast underlay wysyła jedną kopię do spine, a `suppress-arp` pozwala leafowi odpowiedzieć na ARP lokalnie z pamięci podręcznej EVPN bez zalewania fabryki.\n' +
        'Szczegóły Senior: Przy `suppress-arp` leaf sprawdza lokalny cache zasilony trasami Type-2 MAC+IP i lokalnie generuje odpowiedź proxy ARP. Przy braku wpisu (`cache miss`, np. cichy lub nowy host) ARP jest zalewane przez drzewo BUM. Nexus 9000 wymaga najpierw `hardware access-list tcam region arp-ether 256` (z restartem). Mimo tłumienia ARP przez fabrykę nadal krążą inne pakiety BUM (L2 multicast, DHCP, unknown unicast), dlatego powyżej ~16–24 leafów wygrywa PIM ASM (`Anycast-RP`).\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Zweryfikuj `show hardware access-list tcam region | inc arp-ether`, `show ip arp suppression-cache detail` oraz `show nve vni <vni> detail`.\n' +
        'Typowe błędy: Włączenie `suppress-arp` bez wydzielenia TCAM `arp-ether`; zakładanie że `suppress-arp` blokuje cały ruch BUM; bezrefleksyjne włączenie `suppress-unknown-unicast` przy pasywnych urządzeniach.\n' +
        'Kryteria oceny: 1 pkt za skalowalność IR vs Multicast, 1 pkt za TCAM `arp-ether` + restart, 1 pkt za obsługę trafienia/pudła cache ARP, 1 pkt za pozostały ruch BUM i politykę unknown-unicast.'
    }
  );

  // #107: MAC mobility
  regPanel(
    {
      id: 'evpn-panel-107',
      title: 'Panel 107 · VM Live Mobility, Sequence Numbers & Duplicate MAC Freeze Protection',
      roleTarget: 'Virtualization & EVPN Mobility Specialist',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-control-vs-data-learning',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-bum-duplicate-detection',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Opening Question: Walk step-by-step through what happens in the EVPN control plane and data plane when a VM live-migrates (`vMotion`) from `LEAF-01` to `LEAF-05`, and contrast that against how EVPN detects a rogue L2 loop / duplicate MAC.\n' +
        'Practical Scenario: After an aggressive DRS rebalancing storm moves several VMs rapidly between two racks, one application VM permanently stops responding across the entire fabric even though it shows healthy inside ESXi. `show l2route evpn mac all` flags the VM\'s MAC as `Duplicate` / frozen.\n' +
        'Follow-up: What exact threshold triggered that freeze, how do you clear it safely, and when is the `Sticky` MAC mobility bit used?\n' +
        'Challenging Objection: Why shouldn\'t we just disable EVPN duplicate-MAC detection permanently so vMotion can never get frozen?',
      answer:
        'B1–B2 Summary: During a live `vMotion`, the destination hypervisor sends a RARP/GARP frame so the new leaf learns the MAC locally, increments the EVPN `MAC Mobility` sequence number by 1, and advertises it so the old leaf withdraws its stale route. If a MAC bounces back and forth too many times in a short window (default 5 moves in 180 seconds), NX-OS freezes it as a suspected L2 loop or duplicate-MAC conflict.\n' +
        'Senior Detail: Step-by-step mobility: (1) ESXi finishes vMotion on `LEAF-05` and emits a RARP packet; (2) `LEAF-05` learns the MAC on its local port, checks the existing Type-2 route from `LEAF-01` (`seq 0`), bumps the `MAC Mobility` extended community to `seq 1`, and advertises the updated Type-2; (3) `LEAF-01` sees `seq 1 > 0`, flushes its local MAC/ARP entry, and withdraws its old Type-2 route. By contrast, if two hosts share a duplicate MAC or an accidental loop bridges two ports, both leaves keep re-learning and incrementing sequence numbers; hitting NX-OS default `5 moves within 180 seconds` triggers `EVPN duplicate detection`, freezing the MAC locally (`recovery` auto-unfreezes only after 3 timers or stays permanently locked until manual `clear` / loop removal). The `Sticky` bit (`static` MAC mobility flag `0x01`) is reserved for pinned infrastructure/gateway MACs that must NEVER move away from a VTEP.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show bgp l2vpn evpn` for `MAC Mobility:0x1` (and `Sticky` flag), `show l2route evpn mac all` for `Prod: BGP/Local` vs `Dup` freeze state, and syslog `%L2RIB-4-MAC_MOVE_DUPLICATE`.\n' +
        'Common Mistakes: Disabling duplicate-MAC detection permanently (exposes the entire fabric to catastrophic control-plane BGP CPU churn during an accidental L2 loop); confusing legitimate RARP `seq+1` mobility with ARP suppression; forgetting to verify whether an actual duplicate MAC/loop caused the 5 moves.\n' +
        'Senior Evaluation Rubric: 1 pt for exact RARP → `seq+1` → withdrawal sequence, 1 pt for `5 moves / 180s` duplicate-detection threshold & recovery, 1 pt for `Sticky` bit purpose, 1 pt for explaining why disabling duplicate detection endangers BGP control-plane stability.'
    },
    {
      title: 'Співбесіда 107 · Жива мобільність ВМ, номери послідовностей і захист від дублювання MAC',
      roleTarget: 'Спеціаліст із віртуалізації та мобільності EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-control-vs-data-learning',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-bum-duplicate-detection',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Вступне питання: Опишіть покроково дії у площинах керування та даних EVPN при живій міграції ВМ (`vMotion`) з `LEAF-01` на `LEAF-05`, і поясніть, як EVPN відрізняє міграцію від петлі L2 або дубліката MAC.\n' +
        'Практичний сценарій: Після активного переміщення ВМ системою DRS одна робоча ВМ повністю втрачає мережу, хоча в ESXi усе гаразд. У `show l2route evpn mac all` її MAC позначено як `Duplicate` (заморожено).\n' +
        'Уточнення: Який саме поріг викликав блокування, як безпечно розблокувати MAC і для чого потрібен прапорець `Sticky`?\n' +
        'Гостре заперечення: Чому б просто не вимкнути виявлення дублікатів MAC назавжди, щоб DRS/vMotion ніколи не блокувалися?',
      answer:
        'B1–B2 Відповідь: Під час `vMotion` новий гіпервізор надсилає RARP/GARP, новий лист вивчає MAC локально, збільшує лічильник `MAC Mobility` на +1 і оголошує його, щоб старий лист видалив застарілий запис. Якщо ж MAC стрибає між листами надто часто (типово 5 переміщень за 180 секунд), NX-OS заморожує його як підозру на L2-петлю.\n' +
        'Старший рівень: Послідовність: (1) Після vMotion ESXi на `LEAF-05` шле RARP; (2) `LEAF-05` бачить попередній Type-2 від `LEAF-01` (`seq 0`), піднімає `MAC Mobility` до `seq 1` і оголошує Type-2; (3) `LEAF-01` приймає `seq 1 > 0`, очищає локальний MAC/ARP і відкликає старий маршрут. При L2-петлі або однаковому MAC на двох серверах обидва листи постійно перевивчають адресу, і за `5 переміщень за 180с` спрацьовує `duplicate detection`. Прапорець `Sticky` фіксує статичні інфраструктурні MAC на одному VTEP без права міграції.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `MAC Mobility` у `show bgp l2vpn evpn`, статус `Dup` у `show l2route evpn mac all` і повідомлення `%L2RIB-4-MAC_MOVE_DUPLICATE`.\n' +
        'Типові помилки: Назавжди вимикати duplicate detection (при петлі BGP отримає нескінченний шторм оновлень Type-2 на CPU); не розрізняти RARP і звичайний ARP; розблоковувати MAC без перевірки наявності петлі.\n' +
        'Критерії оцінювання: 1 бал за послідовність RARP → `seq+1` → відкликання, 1 бал за поріг `5/180с`, 1 бал за роль `Sticky`, 1 бал за захист CPU площини керування BGP від петель.'
    },
    {
      title: 'Panel 107 · Mobilność live VM, numery sekwencyjne i ochrona przed duplikacją MAC',
      roleTarget: 'Specjalista Wirtualizacji i Mobilności EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bum-control-vs-data-learning',
        'evpn5d2b-bum-vm-mobility-sequence',
        'evpn5d2b-bum-duplicate-detection',
        'evpn5d2b-rt-mac-mobility-sticky'
      ],
      brief:
        'Pytanie otwierające: Prześledź krok po kroku zachowanie Control-Plane i Data-Plane EVPN podczas migracji live VM (`vMotion`) z `LEAF-01` na `LEAF-05` oraz wyjaśnij, jak EVPN odróżnia ją od pętli L2 lub duplikatu MAC.\n' +
        'Scenariusz praktyczny: Po intensywnych migracjach DRS jedna produkcyjna VM traci całkowicie łączność w fabryce, mimo że w ESXi działa poprawnie. Polecenie `show l2route evpn mac all` oznacza jej MAC jako `Duplicate` (zamrożony).\n' +
        'Pytanie uzupełniające: Jaki dokładnie próg wyzwolił blokadę, jak bezpiecznie ją zdjąć i kiedy stosuje się flagę `Sticky`?\n' +
        'Trudna obiekcja: Dlaczego po prostu nie wyłączyć wykrywania duplikatów MAC na stałe, aby vMotion nigdy nie został zamrożony?',
      answer:
        'B1–B2 Podsumowanie: Podczas `vMotion` docelowy hiperwizor wysyła RARP/GARP, dzięki czemu nowy leaf uczy się MAC lokalnie, podbija numer sekwencyjny `MAC Mobility` o 1 i rozgłasza go, aby stary leaf wycofał nieaktualną trasę. Jeśli MAC przeskakuje zbyt często (domyślnie 5 ruchów w 180 sekund), NX-OS zamraża go jako podejrzenie pętli L2.\n' +
        'Szczegóły Senior: Sekwencja: (1) ESXi po vMotion na `LEAF-05` wysyła RARP; (2) `LEAF-05` widzi wcześniejszy Type-2 z `LEAF-01` (`seq 0`), podnosi `MAC Mobility` na `seq 1` i ogłasza nowy Type-2; (3) `LEAF-01` odbiera `seq 1 > 0`, czyści lokalny wpis MAC/ARP i wycofuje starą trasę. Przy pętli L2 lub duplikacie MAC oba leafy bez końca podbijają sekwencję, aż przekroczenie `5 ruchów w 180s` uruchamia zamrożenie `duplicate detection`. Flaga `Sticky` rezerwuje statyczne adresy MAC (np. bramy), które nie mogą migrować.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Sprawdź `MAC Mobility` w `show bgp l2vpn evpn`, stan `Dup` w `show l2route evpn mac all` oraz log `%L2RIB-4-MAC_MOVE_DUPLICATE`.\n' +
        'Typowe błędy: Trwałe wyłączanie detekcji duplikatów (w razie pętli L2 zalewa BGP EVPN i CPU przełączników); mylenie RARP ze zwykłym ARP; czyszczenie blokady bez weryfikacji pętli.\n' +
        'Kryteria oceny: 1 pkt za sekwencję RARP → `seq+1` → wycofanie, 1 pkt za próg `5/180s`, 1 pkt za znaczenie flagi `Sticky`, 1 pkt za ochronę Control-Plane BGP przed burzą pętli.'
    }
  );

  // #108: vPC & EVPN redundancy
  regPanel(
    {
      id: 'evpn-panel-108',
      title: 'Panel 108 · Multi-Homing Redundancy (vPC Anycast VTEP vs EVPN ESI-LAG, PIP/VIP/RMAC)',
      roleTarget: 'Principal Data Center Redundancy Architect',
      totalDurationMin: 13,
      topics: [
        'evpn5d2b-red-vpc-anycast-vtep',
        'evpn5d2b-red-pip-vip-rmac',
        'evpn5d2b-red-esi-lag-fundamentals',
        'evpn5d2b-red-arch-comparison-matrix'
      ],
      brief:
        'Opening Question: Contrast Cisco NX-OS vPC Anycast VTEP against standards-based EVPN Multi-Homing (`ESI-LAG`), and explain why a vPC leaf requires BOTH a unique `PIP` and a shared `Anycast VIP` on `Loopback1`.\n' +
        'Practical Scenario: On a vPC leaf pair (`LEAF-01` / `LEAF-02`), an engineer forgets `advertise-pip` (or configures Type-5 routes pointing to the shared Anycast VIP). `LEAF-02` then loses its external Border handoff—or has a single-attached orphan server—while remote leaves keep hashing traffic to `LEAF-02` via the Anycast VIP, dropping half of all flows.\n' +
        'Follow-up: How does EVPN ESI-LAG solve dual-homing without a vPC peer-link, and which two new EVPN route types does it introduce?\n' +
        'Challenging Objection: Since EVPN ESI-LAG removes the vPC peer-link completely, why do most Nexus 9000 deployments still prefer vPC Anycast VTEP?',
      answer:
        'B1–B2 Summary: vPC Anycast VTEP lets two leaves share a common Anycast VIP for dual-homed servers while keeping a unique Primary IP (`PIP`) for Type-3, Type-5, and single-attached orphan hosts. EVPN ESI-LAG removes the physical vPC peer-link by using `Type-1` and `Type-4` BGP routes with a shared 10-byte Ethernet Segment Identifier (`ESI`), though vPC remains popular on Nexus 9000 for operational maturity and local peer-link protection.\n' +
        'Senior Detail: On a vPC pair, dual-homed servers connected via LACP port-channel advertise Type-2 MAC/IPs with the shared Anycast `VIP` and derived virtual vPC `RMAC`, enabling active-active ECMP across both peers. However, Type-3 IMET, Type-5 external prefixes, and single-attached orphan servers are NOT necessarily reachable symmetrically through both peers—so they MUST use the leaf\'s unique `PIP` (`advertise-pip`) and unique PIP `RMAC`. Without `advertise-pip`, remote VTEPs assume `LEAF-02` can reach a prefix/orphan only held by `LEAF-01`. In contrast, EVPN ESI-LAG requires zero peer-link: leaves share an `ESI`, advertise `Type-1` Ethernet A-D (per-ES for `ESI label` split-horizon + per-EVI for ECMP aliasing) and `Type-4` Ethernet Segment routes to elect one Designated Forwarder (`DF`) for BUM traffic.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Verify `show nve interface` (`Primary IP` vs `Secondary IP`), `show bgp l2vpn evpn` next-hops (`VIP` for Type-2 dual-homed vs `PIP` for Type-5/orphan), and `show vpc orphan-ports`.\n' +
        'Common Mistakes: Advertising Type-5 or orphan hosts via Anycast VIP instead of PIP; omitting `vpc orphan-port suspend` on single-attached servers; trying to run vPC and ESI-LAG on the same NX-OS leaf pair.\n' +
        'Senior Evaluation Rubric: 1 pt for `PIP` vs `VIP` vs `RMAC` exact route-type mapping, 1 pt for diagnosing orphan/Type-5 blackhole without `advertise-pip`, 1 pt for ESI-LAG `Type-1` + `Type-4` + `DF` + split-horizon mechanics, 1 pt for pragmatic Nexus vPC vs ESI-LAG trade-offs.'
    },
    {
      title: 'Співбесіда 108 · Відмовостійке підключення (vPC Anycast VTEP проти EVPN ESI-LAG, PIP/VIP/RMAC)',
      roleTarget: 'Головний архітектор відмовостійкості ЦОД',
      totalDurationMin: 13,
      topics: [
        'evpn5d2b-red-vpc-anycast-vtep',
        'evpn5d2b-red-pip-vip-rmac',
        'evpn5d2b-red-esi-lag-fundamentals',
        'evpn5d2b-red-arch-comparison-matrix'
      ],
      brief:
        'Вступне питання: Порівняйте NX-OS vPC Anycast VTEP зі стандартним EVPN Multi-Homing (`ESI-LAG`) і поясніть, навіщо vPC-листу потрібні одночасно унікальний `PIP` і спільний `Anycast VIP` на `Loopback1`.\n' +
        'Практичний сценарій: На парі vPC (`LEAF-01`/`LEAF-02`) забули `advertise-pip`, тому маршрути Type-5 або одиночний orphan-сервер оголошуються зі спільним Anycast VIP. Коли `LEAF-02` втрачає локальний шлях, віддалені листи продовжують слати йому половину трафіку і пакети зникають.\n' +
        'Уточнення: Як EVPN ESI-LAG забезпечує подвійне підключення без peer-link vPC та які два нові типи маршрутів EVPN він додає?\n' +
        'Гостре заперечення: Якщо ESI-LAG повністю прибирає vPC peer-link, чому більшість інсталяцій Nexus 9000 усе ще обирають vPC Anycast VTEP?',
      answer:
        'B1–B2 Відповідь: vPC Anycast VTEP дозволяє двом листам мати спільний Anycast VIP для двоплечових серверів, але вимагає унікального `PIP` для Type-3, Type-5 та одиночних orphan-портів. EVPN ESI-LAG обходиться без peer-link через маршрути `Type-1` і `Type-4` зі спільним 10-байтним `ESI`, проте на Nexus 9000 vPC часто переважає завдяки зрілості та локальному захисту через peer-link.\n' +
        'Старший рівень: У vPC двоплечові Type-2 ідуть через Anycast `VIP` і спільний vPC `RMAC`, даючи активне балансування. Натомість Type-3 IMET, Type-5 зовнішні префікси та orphan-хости мають оголошуватися через унікальний `PIP` (`advertise-pip`) і локальний `RMAC`, інакше віддалені VTEP помилково слатимуть трафік на peer без локального маршруту. В EVPN ESI-LAG немає peer-link: листи зі спільним `ESI` обмінюються `Type-1` Ethernet A-D (per-ES для split-horizon і per-EVI для aliasing) та `Type-4` ES для вибору одного Designated Forwarder (`DF`) на BUM.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `Primary IP` і `Secondary IP` у `show nve interface`, next-hop у `show bgp l2vpn evpn` (VIP для Type-2, PIP для Type-5) і `show vpc orphan-ports`.\n' +
        'Типові помилки: Оголошення Type-5 чи orphan-портів через VIP; забуття `vpc orphan-port suspend`; спроба змішати vPC і ESI-LAG на одній парі NX-OS.\n' +
        'Критерії оцінювання: 1 бал за точний розподіл `PIP`/`VIP`/`RMAC`, 1 бал за діагностику чорної діри без `advertise-pip`, 1 бал за `Type-1`/`Type-4`/`DF` у ESI-LAG, 1 бал за зважене порівняння vPC і ESI-LAG.'
    },
    {
      title: 'Panel 108 · Redundancja Multi-Homing (vPC Anycast VTEP vs EVPN ESI-LAG, PIP/VIP/RMAC)',
      roleTarget: 'Główny Architekt Redundancji Data Center',
      totalDurationMin: 13,
      topics: [
        'evpn5d2b-red-vpc-anycast-vtep',
        'evpn5d2b-red-pip-vip-rmac',
        'evpn5d2b-red-esi-lag-fundamentals',
        'evpn5d2b-red-arch-comparison-matrix'
      ],
      brief:
        'Pytanie otwierające: Porównaj Cisco NX-OS vPC Anycast VTEP ze standardowym EVPN Multi-Homing (`ESI-LAG`) i wyjaśnij, dlaczego leaf vPC wymaga na `Loopback1` zarówno unikalnego `PIP`, jak i wspólnego `Anycast VIP`.\n' +
        'Scenariusz praktyczny: Na parze vPC (`LEAF-01`/`LEAF-02`) pominięto `advertise-pip`, więc trasy Type-5 lub pojedynczy serwer orphan rozgłaszają się ze wspólnym Anycast VIP. Gdy `LEAF-02` traci ścieżkę lokalną, zdalne leafy nadal wysyłają tam połowę ruchu.\n' +
        'Pytanie uzupełniające: Jak EVPN ESI-LAG realizuje dual-homing bez vPC peer-link i jakie dwa nowe typy tras EVPN wprowadza?\n' +
        'Trudna obiekcja: Skoro EVPN ESI-LAG całkowicie eliminuje vPC peer-link, dlaczego większość wdrożeń Nexus 9000 nadal wybiera vPC Anycast VTEP?',
      answer:
        'B1–B2 Podsumowanie: vPC Anycast VTEP pozwala dwóm leafom współdzielić Anycast VIP dla serwerów dual-homed, zachowując unikalny `PIP` dla tras Type-3, Type-5 i pojedynczych portów orphan. EVPN ESI-LAG rezygnuje z peer-linka dzięki trasom `Type-1` i `Type-4` ze wspólnym 10-bajtowym `ESI`, jednak na Nexus 9000 vPC wciąż dominuje dzięki dojrzałości i ochronie lokalnej przez peer-link.\n' +
        'Szczegóły Senior: W vPC trasy Type-2 z serwerów LACP używają wspólnego Anycast `VIP` oraz wirtualnego vPC `RMAC` dla pełnego ECMP. Natomiast Type-3 IMET, prefiksy Type-5 i hosty orphan muszą używać unikalnego `PIP` (`advertise-pip`) i lokalnego `RMAC`, aby zdalne VTEP-y nie kierowały ruchu na leaf bez lokalnego dostępu. W ESI-LAG brak peer-linka: leafy ze wspólnym `ESI` używają `Type-1` Ethernet A-D (per-ES dla split-horizon i per-EVI dla aliasingu) oraz `Type-4` ES do elekcji jednego Designated Forwarder (`DF`) dla ruchu BUM.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Zweryfikuj `Primary IP` vs `Secondary IP` w `show nve interface`, next-hopy w `show bgp l2vpn evpn` (VIP vs PIP) oraz `show vpc orphan-ports`.\n' +
        'Typowe błędy: Rozgłaszanie Type-5 lub orphanów z Anycast VIP; brak `vpc orphan-port suspend`; próba łączenia vPC i ESI-LAG na tej samej parze NX-OS.\n' +
        'Kryteria oceny: 1 pkt za dokładne role `PIP`/`VIP`/`RMAC`, 1 pkt za diagnozę czarnej dziury bez `advertise-pip`, 1 pkt za `Type-1`/`Type-4`/`DF` w ESI-LAG, 1 pkt za pragmatyczne porównanie vPC vs ESI-LAG.'
    }
  );

  // #109: Border Leaf & External Connectivity
  regPanel(
    {
      id: 'evpn-panel-109',
      title: 'Panel 109 · Border Leaf Design, VRF-Lite Handoff & Stateful NGFW Symmetry',
      roleTarget: 'EVPN Perimeter & Security Integration Architect',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Opening Question: Why do we terminate external WAN routers and stateful NGFW clusters on dedicated Border Leaves (`VRF-lite` + EVPN Type-5) rather than attaching them directly to the Spine switches?\n' +
        'Practical Scenario: You connect an Active/Active firewall pair (WITHOUT cross-chassis state synchronization, or with misconfigured ECMP return paths) to `LEAF-BL-01` and `LEAF-BL-02`. Server leaves see equal-cost Type-5 `0.0.0.0/0` from both Border Leaves. Half of all outbound TCP sessions fail right after the SYN-ACK.\n' +
        'Follow-up: How do you fix asymmetric return routing across `LEAF-BL-01/02` and a firewall cluster, and why is routing to a firewall over a vPC SVI risky on Nexus?\n' +
        'Challenging Objection: If we put everything behind an Active/Standby NGFW, don\'t we lose ECMP bandwidth across our two Border Leaves?',
      answer:
        'B1–B2 Summary: Spines must stay fast, simple IP transit and Route Reflectors; putting external VRFs, BGP policies, and firewalls on Border Leaves protects Spine stability and TCAM. With two Border Leaves, you must guarantee that both directions of a flow hit the same active firewall state table—otherwise the firewall drops return packets as non-SYN asymmetric traffic.\n' +
        'Senior Detail: Border Spines mix underlay transit with tenant VRFs, NVE tunnels, and complex external BGP filtering—creating massive blast radius if a border policy triggers a Spine reload or TCAM exhaustion. Dedicated Border Leaves (`LEAF-BL-01/02`) terminate external `VRF-lite` (`no switchport` L3 `/31` or `.1Q` sub-interfaces) and run `advertise l2vpn evpn` inside BGP IPv4 VRF to originate `Type-5` routes. To preserve stateful symmetry: (1) use an Active/Standby HA NGFW where both Border Leaves peer with the single active HA VIP (or active chassis), keeping fabric-side ECMP across BOTH `LEAF-BL-01` and `LEAF-BL-02` intact; OR (2) for Active/Active firewalls, use asymmetric `LOCAL_PREF` / MED pinning per VRF or firewall session-sync. Avoid routing over vPC SVIs to firewalls because NX-OS vPC loop-avoidance rules drop packets arriving on the peer-link and exiting a vPC member port.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Check `show bgp l2vpn evpn 0.0.0.0/0` shows Type-5 next-hops with Border Leaf `PIP`s, `show bgp vrf <VRF> summary` confirms `VRF-lite` eBGP to NGFW, and NGFW session logs show zero `tcp-non-syn` drops.\n' +
        'Common Mistakes: Attaching NGFWs to Spines; connecting independent Active/Active firewalls without state sync behind dual ECMP Border Leaves; peering BGP with an NGFW over a vPC SVI instead of `no switchport` L3 P2P links.\n' +
        'Senior Evaluation Rubric: 1 pt for Border Leaf vs Spine separation, 1 pt for `VRF-lite` + Type-5 `advertise l2vpn evpn`, 1 pt for diagnosing/fixing stateful NGFW asymmetry, 1 pt for avoiding vPC SVI firewall routing pitfalls.'
    },
    {
      title: 'Співбесіда 109 · Border Leaf, стик VRF-Lite і симетрія Stateful NGFW',
      roleTarget: 'Архітектор периметра та безпеки EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Вступне питання: Чому зовнішні маршрутизатори WAN і кластери stateful NGFW підключають до виділених Border Leaf (`VRF-lite` + EVPN Type-5), а не безпосередньо до Spine?\n' +
        'Практичний сценарій: До `LEAF-BL-01` і `LEAF-BL-02` підключили пару Active/Active фаєрволів без синхронізації сесій. Серверні листи бачать ECMP `0.0.0.0/0` Type-5 від обох Border Leaf, і половина TCP-сесій падає одразу після SYN-ACK.\n' +
        'Уточнення: Як забезпечити симетрію зворотного шляху через `LEAF-BL-01/02` і чим небезпечний піринг із фаєрволом поверх vPC SVI у NX-OS?\n' +
        'Гостре заперечення: Якщо поставити Active/Standby NGFW, хіба ми не втрачаємо ECMP між двома Border Leaf?',
      answer:
        'B1–B2 Відповідь: Spine мають залишатися простим IP-транзитом і RR, а зовнішні VRF, політики BGP і фаєрволи виносяться на Border Leaf для ізоляції ризиків і TCAM. За наявності двох Border Leaf обидва напрямки потоку повинні потрапляти в ту саму таблицю станів фаєрвола, інакше він відкине відповіді як асиметричні.\n' +
        'Старший рівень: Border Leaf ізолюють зовнішні `VRF-lite` підінтерфейси (`no switchport`) і генерують EVPN `Type-5` через `advertise l2vpn evpn`. За Active/Standby NGFW із єдиним активним HA VIP обидва `LEAF-BL-01` і `LEAF-BL-02` ведуть на той самий активний вузол, тому серверні листи зберігають повний ECMP через обидва Border Leaf без асиметрії на NGFW! При Active/Active без синхронізації станів доведеться розводити VRF через `LOCAL_PREF`/MED. Маршрутизація на NGFW через vPC SVI небезпечна через правило петлевого захисту vPC на peer-link.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): Перевірити `show bgp l2vpn evpn 0.0.0.0/0` (PIP обох Border Leaf), `show bgp vrf <VRF> summary` та лічильники `tcp-non-syn` на NGFW.\n' +
        'Типові помилки: Підключення фаєрволів до Spine; несинхронізовані Active/Active NGFW за двома ECMP Border Leaf; L3-піринг через vPC SVI замість `no switchport`.\n' +
        'Критерії оцінювання: 1 бал за розділення Border Leaf і Spine, 1 бал за `VRF-lite` + Type-5, 1 бал за вирішення симетрії NGFW при ECMP, 1 бал за ризики vPC SVI.'
    },
    {
      title: 'Panel 109 · Border Leaf, styk VRF-Lite i symetria Stateful NGFW',
      roleTarget: 'Architekt Brzegu i Bezpieczeństwa EVPN',
      totalDurationMin: 12,
      topics: [
        'evpn5d2b-bl-border-leaf-vs-spine',
        'evpn5d2b-bl-vrf-lite-ebgp-handoff',
        'evpn5d2b-bl-stateful-ngfw-integration',
        'evpn5d2b-bl-return-path-ecmp-symmetry'
      ],
      brief:
        'Pytanie otwierające: Dlaczego routery WAN i stanowe klastry NGFW podpinamy do dedykowanych Border Leaf (`VRF-lite` + EVPN Type-5) zamiast bezpośrednio do przełączników Spine?\n' +
        'Scenariusz praktyczny: Do `LEAF-BL-01` i `LEAF-BL-02` podłączono parę Active/Active zapór bez synchronizacji sesji. Leafy serwerowe widzą ECMP `0.0.0.0/0` Type-5 z obu Border Leaf i połowa połączeń TCP pada tuż po SYN-ACK.\n' +
        'Pytanie uzupełniające: Jak wymusić symetrię ścieżki powrotnej między `LEAF-BL-01/02` a klastrem zapór i czemu routing do zapory po vPC SVI w NX-OS jest ryzykowny?\n' +
        'Trudna obiekcja: Czy stosując zaporę Active/Standby, nie tracimy przepustowości ECMP przez oba Border Leafy?',
      answer:
        'B1–B2 Podsumowanie: Spine powinny pozostać prostym tranzytem IP i RR; wyniesienie zewnętrznych VRF, polityk BGP i zapór na Border Leaf chroni stabilność i TCAM warstwy Spine. Przy dwóch Border Leafach oba kierunki przepływu muszą trafiać na tę samą tablicę stanów zapory, w przeciwnym razie odrzuci ona ruch powrotny.\n' +
        'Szczegóły Senior: Border Leafy izolują podinterfejsy `VRF-lite` (`no switchport`) i generują EVPN `Type-5` przez `advertise l2vpn evpn`. W układzie Active/Standby NGFW z jednym aktywnym HA VIP oba węzły `LEAF-BL-01` i `LEAF-BL-02` kierują ruch do tej samej aktywnej zapory, zachowując pełny ECMP między leafami serwerowymi a Border Leafami przy 100% symetrii! Przy Active/Active bez synchronizacji stanu trzeba przypinać VRF przez `LOCAL_PREF`/MED. Routing po vPC SVI grozi odrzuceniem pakietów przez regułę ochrony przed pętlami vPC na peer-linku.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): Zweryfikuj `show bgp l2vpn evpn 0.0.0.0/0` (PIP obu Border Leaf), `show bgp vrf <VRF> summary` i brak dropów `tcp-non-syn` na NGFW.\n' +
        'Typowe błędy: Podpinanie zapór do Spine; niesynchronizowane Active/Active NGFW za dwoma ECMP Border Leaf; sesje BGP po vPC SVI zamiast `no switchport`.\n' +
        'Kryteria oceny: 1 pkt za rozdział Border Leaf vs Spine, 1 pkt za `VRF-lite` + Type-5, 1 pkt za zachowanie symetrii NGFW z ECMP, 1 pkt za pułapki vPC SVI.'
    }
  );

  // #110: Senior Data Center Architect final interview
  regPanel(
    {
      id: 'evpn-panel-110',
      title: 'Panel 110 · Principal EVPN-VXLAN Troubleshooting & Cross-Domain Defense Board',
      roleTarget: 'Principal Data Center Network Architect',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-red-25case-failure-matrix-p1',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-bum-stale-silent-hosts'
      ],
      brief:
        'Opening Question: You are paged for a multi-symptom P1 outage on a 2-Spine, 10-Leaf EVPN fabric: (1) passive backup/DR appliances reachable yesterday suddenly stop responding after 25 minutes idle (`suppress-arp` enabled), while (2) after a Border Leaf maintenance reload, external WAN traffic returns into the wrong leaf and drops.\n' +
        'Practical Scenario: Walk through your exact live triage tree separating Data-Plane (MTU/NVE/ECMP), Control-Plane (`BGP EVPN`/`l2route`/`Type-5`), IRB (`L3VNI`/`RMAC`), and Silent-Host ARP/MAC aging mismatches without guessing or blindly rebooting switches.\n' +
        'Follow-up: Why did the passive appliance break specifically after ~25 minutes, and what deterministic fix prevents stale/silent-host blackholes permanently?\n' +
        'Challenging Objection: Management asks why we shouldn\'t simply roll back the entire EVPN fabric to a flat STP + HSRP core because "at least everyone understood how to ping an HSRP VIP."',
      answer:
        'B1–B2 Summary: First, isolate whether the failure is underlay, EVPN control plane, IRB forwarding, or ARP/MAC timers—never guess. Passive silent hosts drop when a leaf\'s ARP entry ages out (`1500s`) faster than MAC aging or without active ARP refresh under `suppress-arp`, while Border outage triage checks whether Type-5 `PIP` next-hops and `VRF-lite` BGP sessions converged cleanly without stale routes.\n' +
        'Senior Detail: Triage sequence: (1) **Silent Host (~25 min)**: When a passive appliance transmits zero frames for >25 min (`1500s` default NX-OS ARP timer), its local leaf ages out the ARP entry and withdraws the Type-2 `/32` IP route while keeping or losing the MAC; remote leaves then receive an ARP miss or fail L3 Symmetric IRB lookup (`VRF` `/32` gone). Fix by tuning `ip arp timeout` + enabling NX-OS ARP refresh/probing (`hardware` / `ip arp` gratuitous refresh before expiry) and keeping `MAC aging > ARP timeout` or refreshing via monitoring probes. (2) **Border Outage Triage**: Check `show bgp vrf <VRF> summary`, `show bgp l2vpn evpn route-type 5` (verify `PIP` next-hop, not `VIP`), `show nve peers`, and NGFW `VRF-lite` symmetry; use GIR (`system mode maintenance`) before Border reloads so Type-5 routes withdraw gracefully prior to link down. (3) **STP Rollback Rejection**: Flat STP/HSRP wastes 50% of spine links, couples every rack into one broadcast blast radius, and stalls multi-rack scaling—whereas structured EVPN runbooks (`checkpoint`, `l2route`/`nve` triage) make EVPN strictly more deterministic.\n' +
        'Diagnostic Evidence (Simulated evidence, Device tested: 0): Run `show ip route vrf <VRF> <silent_ip>`, `show ip arp vrf <VRF> <silent_ip>`, `show bgp l2vpn evpn route-type 5`, `show l2route evpn mac-ip all`, and `show nve peers`.\n' +
        'Common Mistakes: Rebooting leaves during an EVPN outage without capturing `l2route`/BGP state; blaming VXLAN encapsulation when a silent host fails due to ARP/MAC timeout mismatch; omitting `GIR` drain on Border Leaf maintenance.\n' +
        'Senior Evaluation Rubric: 1 pt for structured Underlay→CP→IRB→Border triage tree, 1 pt for exact silent-host ARP/MAC timeout & Type-2 `/32` withdrawal diagnosis, 1 pt for Border Leaf Type-5 `PIP` + GIR triage, 1 pt for executive defense of EVPN over legacy STP/HSRP.'
    },
    {
      title: 'Співбесіда 110 · Фінальна комісія головного архітектора EVPN-VXLAN (діагностика P1 і захист)',
      roleTarget: 'Головний архітектор мереж ЦОД',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-red-25case-failure-matrix-p1',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-bum-stale-silent-hosts'
      ],
      brief:
        'Вступне питання: Вас викликали на аварію P1 у фабриці EVPN (2 Spine, 10 Leaf): (1) пасивні резервні сервери раптом зникають через ~25 хвилин простою при ввімкненому `suppress-arp`, а (2) після перезавантаження Border Leaf зовнішній WAN-трафік губиться на поверненні.\n' +
        'Практичний сценарій: Побудуйте чітке дерево діагностики в реальному часі (Underlay → BGP EVPN/`l2route`/Type-5 → IRB `L3VNI`/`RMAC` → таймери ARP/MAC для тихих хостів) без сліпого перезавантаження комутаторів.\n' +
        'Уточнення: Чому пасивний сервер зникає саме через ~25 хвилин і яке системне рішення усуває цю проблему?\n' +
        'Гостре заперечення: Керівництво питає, чому б не відкотитися назад на звичайний STP + HSRP, адже «там хоча б усі розуміли, як пінгувати HSRP VIP»?',
      answer:
        'B1–B2 Відповідь: Спочатку потрібно послідовно розділити проблему між underlay, площиною керування EVPN, маршрутизацією IRB і таймерами ARP/MAC. Тихі хости зникають, коли ARP-запис на листі старіє (~1500с) без оновлення, прибираючи `/32` Type-2, а проблеми на Border після робіт вказують на незавершений дренаж Type-5 `PIP` або розсинхронізацію `VRF-lite`.\n' +
        'Старший рівень: Дерево тріажу: (1) **Тихий хост (~25 хв)**: За стандартного таймера ARP `1500с` (~25 хв) пасивний хост не відповідає на ARP, лист видаляє ARP і відкликає маршрут Type-2 `/32`, ламаючи Symmetric IRB із віддалених листів. Рішення: синхронізувати таймери ARP/MAC, увімкнути оновлення/зондування ARP перед спливом таймаута або регулярне опитування моніторингом. (2) **Border Triage**: Звірити `show bgp l2vpn evpn route-type 5` (має бути `PIP`, не `VIP`), `show bgp vrf` і симетрію NGFW, а в майбутньому робити перезавантаження Border виключно через GIR (`system mode maintenance`). (3) **Захист від відкату до STP**: STP блокує 50% каналів і розтягує радіус відмов на весь ЦОД, тоді як стандартизовані процедури `checkpoint` і тріаж `l2route`/`nve` роблять EVPN передбачуванішим.\n' +
        'Діагностичні докази (Simulated evidence, Device tested: 0): `show ip route vrf <VRF> <ip>`, `show ip arp vrf <VRF> <ip>`, `show bgp l2vpn evpn route-type 5`, `show l2route evpn mac-ip all` і `show nve peers`.\n' +
        'Типові помилки: Сліпе перезавантаження листів без збору стану `l2route`/BGP; пошук проблеми в MTU для тихих хостів; ігнорування GIR на Border Leaf.\n' +
        'Критерії оцінювання: 1 бал за структурне дерево діагностики, 1 бал за пояснення `1500с` тихих хостів і Type-2 `/32`, 1 бал за тріаж Border Type-5 `PIP` + GIR, 1 бал за архітектурний захист EVPN проти STP.'
    },
    {
      title: 'Panel 110 · Komisja Główna Architekta EVPN-VXLAN (diagnostyka P1 i obrona architektury)',
      roleTarget: 'Główny Architekt Sieci Data Center',
      totalDurationMin: 14,
      topics: [
        'evpn5d2b-irb-symmetric-irb-mechanics',
        'evpn5d2b-red-25case-failure-matrix-p1',
        'evpn5d2b-bl-external-outage-triage',
        'evpn5d2b-bum-stale-silent-hosts'
      ],
      brief:
        'Pytanie otwierające: Zostajesz wezwany do awarii P1 w fabryce EVPN (2 Spine, 10 Leaf): (1) pasywne serwery backupowe znikają nagle po ~25 minutach bezczynności przy włączonym `suppress-arp`, a (2) po restarcie serwisowym Border Leaf ruch powrotny z WAN ginie na niewłaściwym leafie.\n' +
        'Scenariusz praktyczny: Przedstaw dokładne drzewo triażu na żywo (Underlay → BGP EVPN/`l2route`/Type-5 → IRB `L3VNI`/`RMAC` → timery ARP/MAC cichych hostów) bez ślepego restartowania przełączników.\n' +
        'Pytanie uzupełniające: Dlaczego pasywne urządzenie przestaje działać akurat po ~25 minutach i jakie trwałe rozwiązanie eliminuje czarne dziury cichych hostów?\n' +
        'Trudna obiekcja: Zarząd pyta, dlaczego po prostu nie wycofać całej fabryki EVPN do płaskiego STP + HSRP, bo „tam przynajmniej każdy umiał spingować VIP HSRP”?',
      answer:
        'B1–B2 Podsumowanie: Najpierw należy metodycznie oddzielić problemy underlay, Control-Plane EVPN, przekazywania IRB oraz timerów ARP/MAC. Ciche hosty znikają, gdy wpis ARP wygasa na leafie (~1500s) bez odświeżenia i usuwa trasę `/32` Type-2, natomiast problemy brzegowe po restarcie wynikają z braku drenażu GIR dla tras Type-5 `PIP` lub asymetrii `VRF-lite`.\n' +
        'Szczegóły Senior: Ścieżka triażu: (1) **Cichy host (~25 min)**: Domyślny timer ARP w NX-OS to `1500s` (~25 min); gdy cichy host nic nie nadaje, leaf usuwa wpis ARP i wycofuje trasę Type-2 `/32`, co przerywa Symmetric IRB ze zdalnych leafów. Rozwiązaniem jest dostrojenie timerów ARP/MAC, odświeżanie ARP przed wygaśnięciem lub cykliczne sondowanie z monitoringu. (2) **Triaż Border Leaf**: Sprawdź `show bgp l2vpn evpn route-type 5` (`PIP`, nie `VIP`), `show bgp vrf` oraz symetrię NGFW, a przyszłe prace wykonuj przez GIR (`system mode maintenance`). (3) **Obrona przed powrotem do STP**: Płaskie STP/HSRP marnuje 50% pasma uplinków i rozszerza promień awarii na całe DC, podczas gdy runbooki `checkpoint` i triaż `l2route`/`nve` czynią EVPN przewidywalnym.\n' +
        'Dowody diagnostyczne (Simulated evidence, Device tested: 0): `show ip route vrf <VRF> <ip>`, `show ip arp vrf <VRF> <ip>`, `show bgp l2vpn evpn route-type 5`, `show l2route evpn mac-ip all` oraz `show nve peers`.\n' +
        'Typowe błędy: Restartowanie leafów bez zebrania stanu `l2route`/BGP; szukanie błędu MTU dla cichych hostów; pomijanie GIR na Border Leaf.\n' +
        'Kryteria oceny: 1 pkt za uporządkowane drzewo diagnozy, 1 pkt za wyjaśnienie `1500s` cichych hostów i Type-2 `/32`, 1 pkt za triaż Border Type-5 `PIP` + GIR, 1 pkt za zarządczą obronę EVPN przed STP.'
    }
  );
})();
