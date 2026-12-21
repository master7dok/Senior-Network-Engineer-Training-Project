/**
 * Batch 5D.2B Cisco Nexus VXLAN & BGP EVPN 4-Stage Troubleshooting Scenarios (Scenarios 294–333)
 * 40 distinct, non-spoiler enterprise/manufacturing/VMware/backup/NGFW/DR incidents with EN + UK + PL overlays:
 *   294–298: Underlay incidents (5)
 *   299–303: VXLAN Encapsulation & MTU incidents (5)
 *   304–309: EVPN Control-Plane incidents (6)
 *   310–315: EVPN Route Type Interpretation incidents (6)
 *   316–320: IRB & Tenant Segmentation incidents (5)
 *   321–324: BUM & ARP Suppression incidents (4)
 *   325–327: Endpoint Mobility incidents (3)
 *   328–330: Redundancy (vPC / Anycast VTEP / ESI) incidents (3)
 *   331–333: Border Leaf & External Connectivity incidents (3)
 *
 * Strictly synthetic RFC 1918 / RFC 5737 / RFC 2365 IPv4 ranges; 100% offline-compatible.
 * All CLI outputs and verification excerpts are simulated (Device tested: 0).
 */
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);
  const i18nRoot = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  i18nRoot.uk ??= { vendors: {}, roadmap: null };
  i18nRoot.pl ??= { vendors: {}, roadmap: null };
  i18nRoot.uk.tshootSim ??= {};
  i18nRoot.pl.tshootSim ??= {};

  const indexById = (arr, keys) => {
    const out = {};
    for (const item of arr) {
      const obj = {};
      for (const k of keys) obj[k] = item[k];
      out[item.id] = obj;
    }
    return out;
  };

  const addSim = (cfg) => {
    scenarios.push({
      id: cfg.id,
      title: cfg.en.title,
      severity: cfg.en.severity,
      vendorDomain: 'Cisco Nexus VXLAN EVPN',
      topicRef: cfg.topicRef,
      stage1: cfg.en.stage1,
      stage2Probes: cfg.en.stage2Probes,
      stage3Hypotheses: cfg.en.stage3Hypotheses,
      stage4Remediation: cfg.en.stage4Remediation
    });

    for (const lang of ['uk', 'pl']) {
      const tr = cfg[lang];
      i18nRoot[lang].tshootSim[cfg.id] = {
        title: tr.title,
        severity: tr.severity,
        stage1: tr.stage1,
        stage2Probes: indexById(tr.stage2Probes, ['label', 'analysis']),
        stage3Hypotheses: indexById(tr.stage3Hypotheses, ['label', 'feedback']),
        stage4Remediation: {
          actions: indexById(tr.stage4Remediation.actions, ['label', 'feedback']),
          preconditions: tr.stage4Remediation.preconditions,
          riskWarning: tr.stage4Remediation.riskWarning,
          preventionSummary: tr.stage4Remediation.preventionSummary
        }
      };
    }
  };

  // 294. Underlay: Missing VTEP /32 advertisement
  addSim({
    id: 'evpn-sim-294',
    topicRef: 'cisco/evpn5d2b-ul-loopback-vtep-rid',
    en: {
      title: 'New Manufacturing Rack Cannot Reach Any Remote Pod Workloads After Commissioning',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Newly racked MES telemetry servers on `LEAF-105` (Pod-C) can ping their local anycast gateway `10.40.12.1`, yet every east-west connection to historians on `LEAF-101` and `LEAF-102` times out. BGP EVPN control-plane routes appear present on `LEAF-105`.',
        reportedTopology:
          '`MES-GW-05` (`10.40.12.25`, VLAN 120) -> `LEAF-105` (`Lo0` `10.255.0.5/32`, `Lo1` `10.255.1.5/32`) <-> `SPINE-01/02` (OSPF Area 0) <-> `LEAF-101/102` (`Lo1` `10.255.1.1/32`).',
        initialConstraints:
          'Do not modify Spine OSPF Area 0 timers or reload `LEAF-105`; workloads in Pods A and B are in live shift production.'
      },
      stage2Probes: [
        {
          id: 'ev294-p1',
          label: 'Inspect `show nve peers` and `show ip route` for VTEP `10.255.1.5/32` on `LEAF-101` and `LEAF-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve peers\nshow ip route 10.255.1.5\nshow ip ospf interface brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve peers\n' +
            'Interface Peer-IP          State  LearnType Uptime   Router-Mac\n' +
            'nve1      10.255.1.2       Up     CP        14d02h   0022.bdf8.1902\n' +
            '! 10.255.1.5 is absent\n' +
            'LEAF-101# show ip route 10.255.1.5\n' +
            '% Route not found\n' +
            'LEAF-105# show ip ospf interface brief\n' +
            'Lo0     1      0    10.255.0.5/32     LOOP  0/0/0\n' +
            'Eth1/49 1      0    10.254.0.18/31    P2P   1/1/1\n' +
            '! Lo1 (10.255.1.5/32) is missing from OSPF interface list',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-105` has `Loopback0` in OSPF Area 0 (allowing MP-BGP EVPN peering with the Spine), but `Loopback1` (`10.255.1.5/32`, the NVE source-interface) was never advertised into OSPF, so remote VTEPs never form an NVE peer adjacency.'
        },
        {
          id: 'ev294-p2',
          label: 'Verify `interface nve1` source-interface and `interface Loopback1` OSPF config on `LEAF-105`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface nve1\nshow running-config interface loopback1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-105# show running-config interface nve1\n' +
            'interface nve1\n' +
            '  source-interface loopback1\n' +
            'LEAF-105# show running-config interface loopback1\n' +
            'interface loopback1\n' +
            '  ip address 10.255.1.5/32\n' +
            '  ! missing ip router ospf UNDERLAY area 0.0.0.0',
          analysis:
            'Confirms `Loopback1` holds the configured VTEP IP `10.255.1.5/32` without `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-p3',
          label: 'Check EVPN Type-2 RIB entries for `10.40.12.25` on `SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.40.12.25',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show bgp l2vpn evpn 10.40.12.25\n' +
            'Path 1: 10.255.1.5 (best) Valid, Received from 10.255.0.5',
          analysis:
            'Low-signal detour (+5 min MTTR): Spine RR reflects the EVPN route cleanly via `Lo0`, hiding the fact that remote leafs cannot resolve the `10.255.1.5` BGP next-hop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev294-h1',
          label: '`Loopback1` (`10.255.1.5/32`) on `LEAF-105` was omitted from OSPF Area 0, leaving remote VTEPs without an underlay route to the NVE next-hop.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip route 10.255.1.5` returns not found on `LEAF-101` and `Loopback1` lacks `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-h2',
          label: 'BGP EVPN `retain route-target all` is missing on `SPINE-01`, dropping Pod-C routes.',
          isCorrect: false,
          feedback:
            'Disproved: `SPINE-01` already holds and reflects the Type-2 route with next-hop `10.255.1.5`.'
        },
        {
          id: 'ev294-h3',
          label: 'VLAN 120 is missing its L2VNI `vn-segment` mapping on `LEAF-105`.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-105` originates the EVPN route using `10.255.1.5`, proving the VLAN-to-VNI binding is active.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev294-a1',
            label: 'Change `interface nve1` on `LEAF-105` to `source-interface loopback0` immediately without checking vPC/BGP policies.',
            isSafe: false,
            feedback:
              'Unsafe: breaks the architectural separation between Router-ID (`Lo0`) and VTEP (`Lo1`), risking future vPC anycast VTEP migration conflicts.'
          },
          {
            id: 'ev294-a2',
            label: 'Add `ip router ospf UNDERLAY area 0.0.0.0` under `interface loopback1` on `LEAF-105`, verify `/32` propagation across Spine/Leafs, and confirm `show nve peers` transitions to `Up`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: advertises the dedicated VTEP `/32` into the underlay IGP so remote leafs resolve the EVPN next-hop and install NVE peer state.'
          },
          {
            id: 'ev294-a3',
            label: 'Configure static `/32` routes pointing to `SPINE-01` on `LEAF-101` and `LEAF-102` for `10.255.1.5`.',
            isSafe: false,
            feedback:
              'Fragile workaround: bypasses dynamic ECMP failover across Spines and does not scale to other pods.'
          }
        ],
        preconditions: [
          'Verify `10.255.1.5/32` does not collide with any existing loopback or anycast VTEP IP across the fabric.',
          'Confirm `ip ospf passive-interface default` policy or explicit loopback handling allows `Lo1` advertisement without forming unwanted adjacencies.'
        ],
        riskWarning:
          'Once `10.255.1.5/32` enters OSPF, remote leafs will immediately program NVE encapsulations and flush buffered/queued flows toward Pod-C.',
        fixCommands:
          'configure terminal\n' +
          ' interface loopback1\n' +
          '  ip router ospf UNDERLAY area 0.0.0.0\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface loopback1\n' +
          '  no ip router ospf UNDERLAY area 0.0.0.0\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route 10.255.1.5\n' +
          '10.255.1.5/32, ubest/mbest: 2/0\n' +
          '    *via 10.254.0.0, Eth1/49, [110/41], 00:00:12, ospf-UNDERLAY, intra\n' +
          '    *via 10.254.0.2, Eth1/50, [110/41], 00:00:12, ospf-UNDERLAY, intra\n' +
          'LEAF-101# show nve peers\n' +
          'nve1      10.255.1.5       Up     CP        00:00:10 0022.bdf8.1905',
        preventionSummary:
          'Enforce a golden leaf provisioning template and post-build check asserting both `Lo0` and `Lo1` `/32` reachability in `show ip ospf interface brief` before VLAN cutover.'
      }
    },
    uk: {
      title: 'Нова виробнича стійка не має звʼязку з жодним віддаленим подом після введення в експлуатацію',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щойно змонтовані сервери телеметрії MES на `LEAF-105` (Pod-C) пінгують локальний anycast-шлюз `10.40.12.1`, але кожне зʼєднання east-west до історичних БД на `LEAF-101` і `LEAF-102` завершується таймаутом. Маршрути control-plane BGP EVPN на `LEAF-105` присутні.',
        reportedTopology:
          '`MES-GW-05` (`10.40.12.25`, VLAN 120) -> `LEAF-105` (`Lo0` `10.255.0.5/32`, `Lo1` `10.255.1.5/32`) <-> `SPINE-01/02` (OSPF Area 0) <-> `LEAF-101/102` (`Lo1` `10.255.1.1/32`).',
        initialConstraints:
          'Не змінюйте таймери OSPF Area 0 на Spine і не перезавантажуйте `LEAF-105`; навантаження у Pod-A та Pod-B працюють у виробничій зміні.'
      },
      stage2Probes: [
        {
          id: 'ev294-p1',
          label: 'Перевірити `show nve peers` та `show ip route` для VTEP `10.255.1.5/32` на `LEAF-101` і `LEAF-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-105` має `Loopback0` в OSPF Area 0 (що дозволяє піринг MP-BGP EVPN зі Spine), але `Loopback1` (`10.255.1.5/32`, джерело NVE) не оголошений в OSPF, тому віддалені VTEP не формують сусідство NVE.'
        },
        {
          id: 'ev294-p2',
          label: 'Перевірити `source-interface` на `interface nve1` та конфігурацію OSPF на `interface Loopback1` на `LEAF-105`',
          analysis:
            'Підтверджує, що `Loopback1` має налаштований IP VTEP `10.255.1.5/32` без команди `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-p3',
          label: 'Перевірити записи EVPN Type-2 у RIB для `10.40.12.25` на `SPINE-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): Spine RR коректно віддзеркалює маршрут EVPN через `Lo0`, приховуючи те, що віддалені leaf-комутатори не можуть розвʼязати next-hop BGP `10.255.1.5`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev294-h1',
          label: '`Loopback1` (`10.255.1.5/32`) на `LEAF-105` не був доданий до OSPF Area 0, через що віддалені VTEP не мають маршруту underlay до next-hop NVE.',
          feedback:
            'Підтверджено: `show ip route 10.255.1.5` повертає маршрут не знайдено на `LEAF-101`, а на `Loopback1` відсутня `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-h2',
          label: 'На `SPINE-01` відсутня команда BGP EVPN `retain route-target all`, що відкидає маршрути Pod-C.',
          feedback:
            'Спростовано: `SPINE-01` уже зберігає та відображає маршрут Type-2 із next-hop `10.255.1.5`.'
        },
        {
          id: 'ev294-h3',
          label: 'Для VLAN 120 відсутнє відображення L2VNI `vn-segment` на `LEAF-105`.',
          feedback:
            'Спростовано: `LEAF-105` генерує маршрут EVPN із `10.255.1.5`, що підтверджує активність звʼязки VLAN-VNI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev294-a1',
            label: 'Негайно змінити `interface nve1` на `LEAF-105` на `source-interface loopback0` без перевірки політик vPC/BGP.',
            feedback:
              'Небезпечно: порушує архітектурне розділення між Router-ID (`Lo0`) і VTEP (`Lo1`), створюючи ризик конфліктів при міграції vPC anycast VTEP.'
          },
          {
            id: 'ev294-a2',
            label: 'Додати `ip router ospf UNDERLAY area 0.0.0.0` на `interface loopback1` на `LEAF-105`, перевірити поширення `/32` на Spine/Leaf і переконатися, що `show nve peers` перейшов у стан `Up`.',
            feedback:
              'Затверджене детерміноване виправлення: оголошує виділений `/32` VTEP в underlay IGP, щоб віддалені leaf-комутатори розвʼязали next-hop EVPN і встановили стан NVE peer.'
          },
          {
            id: 'ev294-a3',
            label: 'Налаштувати статичні маршрути `/32` на `LEAF-101` і `LEAF-102` для `10.255.1.5` через `SPINE-01`.',
            feedback:
              'Крихкий обхідний шлях: обходить динамічне перемикання ECMP через Spine і не масштабується на інші поди.'
          }
        ],
        preconditions: [
          'Перевірте, що `10.255.1.5/32` не конфліктує з жодним наявним loopback чи anycast VTEP IP у фабриці.',
          'Переконайтеся, що політика `ip ospf passive-interface default` дозволяє анонс `Lo1` без формування небажаних сусідств.'
        ],
        riskWarning:
          'Щойно `10.255.1.5/32` потрапить в OSPF, віддалені leaf-комутатори негайно запрограмують інкапсуляції NVE і почнуть передавати трафік до Pod-C.',
        preventionSummary:
          'Застосовуйте еталонний шаблон розгортання leaf і обовʼязкову перевірку доступності обох `/32` (`Lo0` і `Lo1`) у `show ip ospf interface brief` до перемикання VLAN.'
      }
    },
    pl: {
      title: 'Nowa szafa produkcyjna nie ma łączności z żadnym zdalnym podem po uruchomieniu',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Świeżo zamontowane serwery telemetrii MES na `LEAF-105` (Pod-C) pingują lokalną bramę anycast `10.40.12.1`, jednak każde połączenie east-west do baz historycznych na `LEAF-101` i `LEAF-102` kończy się przekroczeniem czasu. Trasy płaszczyzny sterowania BGP EVPN są obecne na `LEAF-105`.',
        reportedTopology:
          '`MES-GW-05` (`10.40.12.25`, VLAN 120) -> `LEAF-105` (`Lo0` `10.255.0.5/32`, `Lo1` `10.255.1.5/32`) <-> `SPINE-01/02` (OSPF Area 0) <-> `LEAF-101/102` (`Lo1` `10.255.1.1/32`).',
        initialConstraints:
          'Nie zmieniaj timerów OSPF Area 0 na Spine i nie restartuj `LEAF-105`; obciążenia w Pod-A i Pod-B działają w trybie produkcyjnym.'
      },
      stage2Probes: [
        {
          id: 'ev294-p1',
          label: 'Sprawdź `show nve peers` oraz `show ip route` dla VTEP `10.255.1.5/32` na `LEAF-101` i `LEAF-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-105` ma `Loopback0` w OSPF Area 0 (co pozwala na sesję MP-BGP EVPN ze Spine), ale `Loopback1` (`10.255.1.5/32`, interfejs źródłowy NVE) nie został rozgłoszony w OSPF, więc zdalne VTEP nie nawiązują relacji NVE peer.'
        },
        {
          id: 'ev294-p2',
          label: 'Zweryfikuj `source-interface` na `interface nve1` oraz konfigurację OSPF na `interface Loopback1` na `LEAF-105`',
          analysis:
            'Potwierdza, że `Loopback1` posiada adres VTEP `10.255.1.5/32` bez polecenia `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-p3',
          label: 'Sprawdź wpisy EVPN Type-2 w RIB dla `10.40.12.25` na `SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): Spine RR poprawnie odbija trasę EVPN przez `Lo0`, maskując fakt, że zdalne przełączniki leaf nie potrafią rozwiązać next-hopu BGP `10.255.1.5`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev294-h1',
          label: '`Loopback1` (`10.255.1.5/32`) na `LEAF-105` został pominięty w OSPF Area 0, przez co zdalne VTEP nie mają trasy underlay do next-hopu NVE.',
          feedback:
            'Potwierdzone: `show ip route 10.255.1.5` zwraca brak trasy na `LEAF-101`, a `Loopback1` nie ma `ip router ospf UNDERLAY area 0.0.0.0`.'
        },
        {
          id: 'ev294-h2',
          label: 'Brak `retain route-target all` w BGP EVPN na `SPINE-01` odrzuca trasy Pod-C.',
          feedback:
            'Obalone: `SPINE-01` już przechowuje i rozgłasza trasę Type-2 z next-hopem `10.255.1.5`.'
        },
        {
          id: 'ev294-h3',
          label: 'Dla VLAN 120 brakuje mapowania L2VNI `vn-segment` na `LEAF-105`.',
          feedback:
            'Obalone: `LEAF-105` generuje trasę EVPN z `10.255.1.5`, co dowodzi aktywnego powiązania VLAN-VNI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev294-a1',
            label: 'Natychmiast zmień `interface nve1` na `LEAF-105` na `source-interface loopback0` bez sprawdzania polityk vPC/BGP.',
            feedback:
              'Niebezpieczne: narusza architektoniczny podział między Router-ID (`Lo0`) a VTEP (`Lo1`), ryzykując konflikty przy przyszłej migracji vPC anycast VTEP.'
          },
          {
            id: 'ev294-a2',
            label: 'Dodaj `ip router ospf UNDERLAY area 0.0.0.0` pod `interface loopback1` na `LEAF-105`, zweryfikuj propagację `/32` na Spine/Leaf i potwierdź przejście `show nve peers` w stan `Up`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: rozgłasza dedykowany `/32` VTEP do IGP underlay, umożliwiając zdalnym leafom rozwiązanie next-hopu EVPN i zestawienie relacji NVE peer.'
          },
          {
            id: 'ev294-a3',
            label: 'Skonfiguruj statyczne trasy `/32` na `LEAF-101` i `LEAF-102` dla `10.255.1.5` przez `SPINE-01`.',
            feedback:
              'Kruche obejście: omija dynamiczne przełączanie ECMP przez Spine i nie skaluje się na kolejne pody.'
          }
        ],
        preconditions: [
          'Sprawdź, czy `10.255.1.5/32` nie koliduje z żadnym istniejącym adresem loopback lub anycast VTEP w sieci fabric.',
          'Upewnij się, że polityka `ip ospf passive-interface default` pozwala na rozgłaszanie `Lo1` bez tworzenia niechcianych sąsiedztw.'
        ],
        riskWarning:
          'Gdy `10.255.1.5/32` trafi do OSPF, zdalne przełączniki leaf natychmiast zaprogramują enkapsulacje NVE i uruchomią ruch do Pod-C.',
        preventionSummary:
          'Wymuś wzorcowy szablon konfiguracji leaf oraz kontrolę osiągalności `/32` dla `Lo0` i `Lo1` w `show ip ospf interface brief` przed uruchomieniem sieci VLAN.'
      }
    }
  });

  // 295. Underlay: OSPF MTU mismatch partial adjacency
  addSim({
    id: 'evpn-sim-295',
    topicRef: 'cisco/evpn5d2b-ul-mtu-consistency',
    en: {
      title: 'Spine-02 Fabric Upgrade Leaves Only Half of Underlay ECMP Paths Active and Flap-Prone',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Following a line-card replacement on `SPINE-02`, monitoring shows all `LEAF-201`..`LEAF-204` uplinks to `SPINE-02` are physically `up/up` with clean light levels, yet traffic hashes solely across `SPINE-01`, pushing `SPINE-01` links to 84% utilization.',
        reportedTopology:
          '`LEAF-201..204` (`Eth1/50`, OSPF Area 0) <-> `SPINE-02` (`Eth1/1..1/4`, new replacement optics/port-profile). `SPINE-01` carries 100% of overlay traffic.',
        initialConstraints:
          'Do not shut down `SPINE-01` uplinks; verify why `SPINE-02` carries zero underlay routes before shifting production flows.'
      },
      stage2Probes: [
        {
          id: 'ev295-p1',
          label: 'Inspect `show ip ospf neighbors` and interface MTU on `SPINE-02` `Eth1/1-4`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip ospf neighbors\nshow interface Ethernet1/1-4 | include Ethernet|MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-02# show ip ospf neighbors\n' +
            'Neighbor ID     Pri State           Dead Time Address         Interface\n' +
            '10.255.0.11       1 EXSTART/  -     00:00:34  10.254.1.1      Eth1/1\n' +
            '10.255.0.12       1 EXSTART/  -     00:00:31  10.254.1.3      Eth1/2\n' +
            'SPINE-02# show interface Ethernet1/1 | include Ethernet|MTU\n' +
            'Ethernet1/1 is up\n' +
            '  MTU 1500 bytes, BW 100000000 Kbit, DLY 10 usec',
          analysis:
            'High-signal isolation (+2 min MTTR): OSPF adjacencies on `SPINE-02` are stuck in `EXSTART` because `Eth1/1-4` came up at default `MTU 1500` after replacement while `LEAF-201..204` use jumbo `MTU 9216`.'
        },
        {
          id: 'ev295-p2',
          label: 'Check `LEAF-201` `Eth1/50` OSPF neighbor state and MTU config',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/50\nshow ip ospf neighbors detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show running-config interface Ethernet1/50\n' +
            'interface Ethernet1/50\n' +
            '  mtu 9216\n' +
            '  ip address 10.254.1.1/31\n' +
            '  ip router ospf UNDERLAY area 0.0.0.0',
          analysis:
            'Confirms the leaf side expects `mtu 9216` in OSPF DBD exchange, causing DBD packet rejection on `SPINE-02`.'
        },
        {
          id: 'ev295-p3',
          label: 'Check `show bgp l2vpn evpn summary` on `SPINE-02`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-02# show bgp l2vpn evpn summary\n' +
            'Neighbor 10.255.0.11   Idle',
          analysis:
            'Low-signal detour (+5 min MTTR): BGP EVPN is `Idle` purely as a downstream consequence of OSPF failing to reach `FULL` state.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev295-h1',
          label: 'Replacement interfaces `Eth1/1-4` on `SPINE-02` defaulted to `mtu 1500`, triggering OSPF `EXSTART` deadlock against `mtu 9216` leaf uplinks.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip ospf neighbors` reports `EXSTART` and `show interface` shows `MTU 1500 bytes` on `SPINE-02` versus `mtu 9216` on `LEAF-201`.'
        },
        {
          id: 'ev295-h2',
          label: 'OSPF network type mismatch (broadcast vs point-to-point) prevented DR election on `SPINE-02`.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF network type mismatch prevents LSAs/SPF calculation even in `FULL`, whereas `EXSTART` with differing MTUs halts DBD exchange.'
        },
        {
          id: 'ev295-h3',
          label: 'BGP `maximum-paths` was set to 1 on `LEAF-201..204`, disabling `SPINE-02` ECMP.',
          isCorrect: false,
          feedback:
            'Disproved: `SPINE-02` never even establishes an OSPF underlay adjacency or BGP session.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev295-a1',
            label: 'Configure `ip ospf mtu-ignore` on `SPINE-02` `Eth1/1-4` and leave physical MTU at 1500.',
            isSafe: false,
            feedback:
              'Dangerous trap: `mtu-ignore` forces OSPF `FULL`, but VXLAN-encapsulated frames (>1500B) will silently drop across `SPINE-02`.'
          },
          {
            id: 'ev295-a2',
            label: 'Apply `mtu 9216` on `SPINE-02` `Eth1/1-4` (matching fabric standard), verify OSPF reaches `FULL`, and confirm VXLAN jumbo pings (`df-bit`) succeed across `SPINE-02`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores physical and OSPF DBD MTU parity so `SPINE-02` joins ECMP safely without fragmenting or dropping VXLAN frames.'
          },
          {
            id: 'ev295-a3',
            label: 'Lower all leaf uplinks to `mtu 1500` to match `SPINE-02` replacement ports.',
            isSafe: false,
            feedback:
              'Service-breaking: causes immediate VXLAN outer header drops for standard 1500B guest frames and disrupts `SPINE-01`.'
          }
        ],
        preconditions: [
          'Confirm `system jumbomtu 9216` is configured globally on `SPINE-02`.',
          'Check `show running-config interface Ethernet1/1-4` on `SPINE-02` for any other missing underlay parameters (`ip ospf network point-to-point`, BFD).'
        ],
        riskWarning:
          'Changing interface MTU briefly resets OSPF adjacency and brings `SPINE-02` into ECMP; monitor `SPINE-01` and `SPINE-02` utilization during convergence.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/1-4\n' +
          '  mtu 9216\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/1-4\n' +
          '  mtu 1500\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'SPINE-02# show ip ospf neighbors\n' +
          '10.255.0.11       1 FULL/ -         00:00:38  10.254.1.1      Eth1/1\n' +
          '10.255.0.12       1 FULL/ -         00:00:37  10.254.1.3      Eth1/2\n' +
          'LEAF-201# ping 10.255.1.12 source 10.255.1.11 packet-size 9100 df-bit\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss',
        preventionSummary:
          'Ban `ip ospf mtu-ignore` in fabric standards and include `mtu 9216` + `df-bit` jumbo ping verification in hardware RMA checklists.'
      }
    },
    uk: {
      title: 'Після модернізації Spine-02 активна лише половина шляхів ECMP в underlay і спостерігаються коливання',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після заміни лінійної карти на `SPINE-02` моніторинг показує, що всі аплінки `LEAF-201`..`LEAF-204` до `SPINE-02` фізично `up/up` із нормальним рівнем сигналу оптики, але трафік хешується виключно через `SPINE-01`, навантажуючи лінки `SPINE-01` до 84%.',
        reportedTopology:
          '`LEAF-201..204` (`Eth1/50`, OSPF Area 0) <-> `SPINE-02` (`Eth1/1..1/4`, нові порти після заміни). `SPINE-01` несе 100% трафіку оверлею.',
        initialConstraints:
          'Не вимикайте аплінки `SPINE-01`; зʼясуйте, чому `SPINE-02` не несе маршрутів underlay перед перерозподілом трафіку.'
      },
      stage2Probes: [
        {
          id: 'ev295-p1',
          label: 'Перевірити `show ip ospf neighbors` та MTU інтерфейсів `Eth1/1-4` на `SPINE-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): сусідства OSPF на `SPINE-02` застрягли в стані `EXSTART`, бо `Eth1/1-4` після заміни піднялися зі стандартним `MTU 1500`, тоді як `LEAF-201..204` використовують jumbo `MTU 9216`.'
        },
        {
          id: 'ev295-p2',
          label: 'Перевірити стан сусіда OSPF та конфігурацію MTU на `LEAF-201` `Eth1/50`',
          analysis:
            'Підтверджує, що сторона leaf очікує `mtu 9216` під час обміну DBD OSPF, через що пакети DBD відхиляються на `SPINE-02`.'
        },
        {
          id: 'ev295-p3',
          label: 'Перевірити `show bgp l2vpn evpn summary` на `SPINE-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): BGP EVPN перебуває в стані `Idle` лише як вторинний наслідок того, що OSPF не досягає стану `FULL`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev295-h1',
          label: 'Замінені інтерфейси `Eth1/1-4` на `SPINE-02` залишилися з типовим `mtu 1500`, спричинивши блокування OSPF `EXSTART` проти аплінків leaf з `mtu 9216`.',
          feedback:
            'Підтверджено: `show ip ospf neighbors` показує `EXSTART`, а `show interface` — `MTU 1500 bytes` на `SPINE-02` проти `mtu 9216` на `LEAF-201`.'
        },
        {
          id: 'ev295-h2',
          label: 'Невідповідність типу мережі OSPF (broadcast проти point-to-point) завадила вибору DR на `SPINE-02`.',
          feedback:
            'Спростовано: невідповідність типу мережі заважає розрахунку SPF навіть у стані `FULL`, тоді як `EXSTART` через різний MTU зупиняє обмін DBD.'
        },
        {
          id: 'ev295-h3',
          label: 'Параметр BGP `maximum-paths` встановлено в 1 на `LEAF-201..204`, що вимикає ECMP на `SPINE-02`.',
          feedback:
            'Спростовано: `SPINE-02` взагалі не встановлює сусідства OSPF underlay або сесії BGP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev295-a1',
            label: 'Налаштувати `ip ospf mtu-ignore` на `SPINE-02` `Eth1/1-4` і залишити фізичний MTU 1500.',
            feedback:
              'Небезпечна пастка: `mtu-ignore` примусово переведе OSPF у `FULL`, але інкапсульовані кадри VXLAN (>1500B) тихо губитимуться через `SPINE-02`.'
          },
          {
            id: 'ev295-a2',
            label: 'Застосувати `mtu 9216` на `SPINE-02` `Eth1/1-4` (відповідно до стандарту фабрики), перевірити перехід OSPF у `FULL` і підтвердити проходження jumbo-пінгів VXLAN (`df-bit`) через `SPINE-02`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює узгодженість фізичного MTU і OSPF DBD, безпечно повертаючи `SPINE-02` в ECMP без втрат кадрів VXLAN.'
          },
          {
            id: 'ev295-a3',
            label: 'Знизити MTU на всіх аплінках leaf до `mtu 1500` під нові порти `SPINE-02`.',
            feedback:
              'Руйнівне рішення: спричинить негайні втрати зовнішнього заголовка VXLAN для стандартних 1500B кадрів і порушить роботу `SPINE-01`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що на `SPINE-02` глобально налаштовано `system jumbomtu 9216`.',
          'Перевірте `show running-config interface Ethernet1/1-4` на `SPINE-02` щодо інших параметрів underlay (`ip ospf network point-to-point`, BFD).'
        ],
        riskWarning:
          'Зміна MTU інтерфейсу короткочасно скине сусідство OSPF і введе `SPINE-02` в ECMP; контролюйте завантаження `SPINE-01` та `SPINE-02` під час збіжності.',
        preventionSummary:
          'Забороніть `ip ospf mtu-ignore` у стандартах фабрики та включіть перевірку `mtu 9216` і jumbo-пінгу з `df-bit` у чеклисти заміни обладнання RMA.'
      }
    },
    pl: {
      title: 'Modernizacja Spine-02 pozostawia aktywną tylko połowę ścieżek ECMP w underlay i wywołuje niestabilność',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po wymianie karty liniowej na `SPINE-02` monitoring pokazuje wszystkie uplinki `LEAF-201`..`LEAF-204` do `SPINE-02` jako fizycznie `up/up` z poprawną optyką, jednak cały ruch haszuje wyłącznie przez `SPINE-01`, podnosząc jego obciążenie do 84%.',
        reportedTopology:
          '`LEAF-201..204` (`Eth1/50`, OSPF Area 0) <-> `SPINE-02` (`Eth1/1..1/4`, porty po wymianie). `SPINE-01` przenosi 100% ruchu overlay.',
        initialConstraints:
          'Nie wyłączaj uplinków `SPINE-01`; ustal, dlaczego `SPINE-02` nie przenosi tras underlay przed przekierowaniem ruchu produkcyjnego.'
      },
      stage2Probes: [
        {
          id: 'ev295-p1',
          label: 'Sprawdź `show ip ospf neighbors` i MTU interfejsów `Eth1/1-4` na `SPINE-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): relacje OSPF na `SPINE-02` utknęły w stanie `EXSTART`, ponieważ `Eth1/1-4` po wymianie uruchomiły się z domyślnym `MTU 1500`, podczas gdy `LEAF-201..204` używają jumbo `MTU 9216`.'
        },
        {
          id: 'ev295-p2',
          label: 'Sprawdź stan sąsiada OSPF i konfigurację MTU na `LEAF-201` `Eth1/50`',
          analysis:
            'Potwierdza, że strona leaf oczekuje `mtu 9216` podczas wymiany DBD OSPF, co powoduje odrzucanie pakietów DBD na `SPINE-02`.'
        },
        {
          id: 'ev295-p3',
          label: 'Sprawdź `show bgp l2vpn evpn summary` na `SPINE-02`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): BGP EVPN jest w stanie `Idle` wyłącznie jako skutek wtórny nieosiągnięcia stanu `FULL` przez OSPF.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev295-h1',
          label: 'Wymienione interfejsy `Eth1/1-4` na `SPINE-02` pozostały z domyślnym `mtu 1500`, powodując blokadę OSPF `EXSTART` wobec uplinków leaf z `mtu 9216`.',
          feedback:
            'Potwierdzone: `show ip ospf neighbors` pokazuje `EXSTART`, a `show interface` zwraca `MTU 1500 bytes` na `SPINE-02` wobec `mtu 9216` na `LEAF-201`.'
        },
        {
          id: 'ev295-h2',
          label: 'Niezgodność typu sieci OSPF (broadcast vs point-to-point) zablokowała wybór DR na `SPINE-02`.',
          feedback:
            'Obalone: niezgodność typu sieci blokuje obliczenia SPF nawet w stanie `FULL`, podczas gdy `EXSTART` z różnym MTU zatrzymuje wymianę DBD.'
        },
        {
          id: 'ev295-h3',
          label: 'Parametr BGP `maximum-paths` ustawiono na 1 na `LEAF-201..204`, wyłączając ECMP na `SPINE-02`.',
          feedback:
            'Obalone: `SPINE-02` w ogóle nie zestawia sąsiedztwa OSPF underlay ani sesji BGP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev295-a1',
            label: 'Skonfiguruj `ip ospf mtu-ignore` na `SPINE-02` `Eth1/1-4` i zostaw fizyczne MTU 1500.',
            feedback:
              'Niebezpieczna pułapka: `mtu-ignore` wymusi stan `FULL` w OSPF, ale ramki w enkapsulacji VXLAN (>1500B) będą cicho odrzucane przez `SPINE-02`.'
          },
          {
            id: 'ev295-a2',
            label: 'Ustaw `mtu 9216` na `SPINE-02` `Eth1/1-4` (zgodnie ze standardem fabric), zweryfikuj przejście OSPF w `FULL` i potwierdź powodzenie pingów jumbo VXLAN (`df-bit`) przez `SPINE-02`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca spójność fizycznego MTU i OSPF DBD, bezpiecznie przywracając `SPINE-02` do ECMP bez strat ramek VXLAN.'
          },
          {
            id: 'ev295-a3',
            label: 'Obniż wszystkie uplinki leaf do `mtu 1500`, aby dopasować je do nowych portów `SPINE-02`.',
            feedback:
              'Powoduje awarię: wywoła natychmiastowe odrzucanie ramek VXLAN dla standardowych pakietów 1500B i zakłóci pracę `SPINE-01`.'
          }
        ],
        preconditions: [
          'Potwierdź globalne ustawienie `system jumbomtu 9216` na `SPINE-02`.',
          'Sprawdź `show running-config interface Ethernet1/1-4` na `SPINE-02` pod kątem pozostałych parametrów underlay (`ip ospf network point-to-point`, BFD).'
        ],
        riskWarning:
          'Zmiana MTU interfejsu na chwilę zresetuje sąsiedztwo OSPF i włączy `SPINE-02` do ECMP; obserwuj obciążenie `SPINE-01` i `SPINE-02` podczas konwergencji.',
        preventionSummary:
          'Zakaż używania `ip ospf mtu-ignore` w standardach fabric i dodaj weryfikację `mtu 9216` oraz pingów jumbo z `df-bit` do list kontrolnych RMA.'
      }
    }
  });

  // 296. Underlay: BFD/ECMP defective Spine link
  addSim({
    id: 'evpn-sim-296',
    topicRef: 'cisco/evpn5d2b-ul-bfd-convergence',
    en: {
      title: 'Roughly 25% of Backup Streams to Storage Array Stall Despite All Spine Uplinks Reporting Up',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Nightly Veeam backup jobs from ESXi cluster on `LEAF-301` to the backup repository on `LEAF-304` report ~25% of TCP streams stalling at 0 MB/s with heavy retransmissions, while the remaining 75% run at full 25GbE line rate.',
        reportedTopology:
          '`VEEAM-PROXY-01` -> `LEAF-301` (4-way ECMP uplinks `Eth1/49-52` to `SPINE-01..04`) -> `LEAF-304` -> `REPO-NAS-01`.',
        initialConstraints:
          'Do not power-cycle backup proxies; isolate which physical underlay path is corrupting or dropping VXLAN UDP flows.'
      },
      stage2Probes: [
        {
          id: 'ev296-p1',
          label: 'Inspect interface counters, CRC/input errors, and BFD state on `LEAF-301` uplinks `Eth1/49-52`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/49-52 counters errors\nshow bfd neighbors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-301# show interface Ethernet1/49-52 counters errors\n' +
            'Port          FCS-Err  Align-Err  Rcv-Err  UnderSize  OutDiscards\n' +
            'Eth1/49             0          0        0          0            0\n' +
            'Eth1/50             0          0        0          0            0\n' +
            'Eth1/51         18492          0    18492          0          412\n' +
            'Eth1/52             0          0        0          0            0\n' +
            'LEAF-301# show bfd neighbors\n' +
            '! BFD not enabled on OSPF underlay interfaces',
          analysis:
            'High-signal isolation (+2 min MTTR): `Eth1/51` (to `SPINE-03`) has climbing FCS/receive errors causing ~25% ECMP hash loss, and BFD is absent on the underlay so OSPF keeps `Eth1/51` in ECMP indefinitely.'
        },
        {
          id: 'ev296-p2',
          label: 'Check transceiver DOM optical RX/TX power on `LEAF-301` `Eth1/51` and `SPINE-03` peer port',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/51 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-301# show interface Ethernet1/51 transceiver details\n' +
            'Rx Power        -14.82 dBm  --   -1.00 dBm  -13.90 dBm (Low Warning)',
          analysis:
            'Confirms physical Rx optical degradation on `Eth1/51` causing silent frame drops without hard link-down (gray failure).'
        },
        {
          id: 'ev296-p3',
          label: 'Inspect `show bgp l2vpn evpn` paths on `LEAF-304` for `REPO-NAS-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.50.8.20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-304# show bgp l2vpn evpn 10.50.8.20\n' +
            'Local route advertised cleanly to all 4 Spine RRs.',
          analysis:
            'Low-signal detour (+5 min MTTR): EVPN control plane is completely healthy; gray packet loss inside one of the 4 underlay ECMP legs explains the 25% flow impact.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev296-h1',
          label: '`Eth1/51` to `SPINE-03` is suffering a physical gray failure (climbing FCS errors / weak optical Rx), while lack of underlay BFD/FEC fault isolation keeps it in 4-way ECMP.',
          isCorrect: true,
          feedback:
            'Confirmed: `Eth1/51` shows 18,492 FCS errors and `-14.82 dBm` Rx power while remaining `up/up` in OSPF.'
        },
        {
          id: 'ev296-h2',
          label: 'VXLAN UDP source-port hashing is disabled on `LEAF-301`, pinning all backup streams onto a single link.',
          isCorrect: false,
          feedback:
            'Disproved: 75% of backup streams run at full speed while 25% fail—classic 1-of-4 ECMP member degradation, not 100% single-link pinning.'
        },
        {
          id: 'ev296-h3',
          label: 'Asymmetric IRB on `LEAF-304` is dropping return backup ACKs.',
          isCorrect: false,
          feedback:
            'Disproved: 75% of flows complete without issues on the same VRF/VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev296-a1',
            label: 'Clear interface counters on `Eth1/51` and leave the link active until the weekend.',
            isSafe: false,
            feedback:
              'Unsafe: clearing counters hides active packet corruption and keeps 25% of backup streams failing.'
          },
          {
            id: 'ev296-a2',
            label: 'Gracefully drain or `shutdown` `Eth1/51` on `LEAF-301` (and matching `SPINE-03` port) to pull the degraded path out of ECMP immediately, replace the optic/patch fiber, and standardize underlay BFD.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: immediately removes the gray-failing 1-of-4 ECMP leg so OSPF reconverges across the 3 healthy Spines, then repairs the optical link.'
          },
          {
            id: 'ev296-a3',
            label: 'Disable ECMP (`maximum-paths 1`) globally on `LEAF-301` to avoid `SPINE-03`.',
            isSafe: false,
            feedback:
              'Unsafe: cuts total uplink bandwidth by 75% and could actually pin all traffic onto `Eth1/51` depending on tie-breaker.'
          }
        ],
        preconditions: [
          'Verify the remaining 3 Spine uplinks (`Eth1/49, 1/50, 1/52`) have zero errors and headroom to absorb the 25% shifted load.',
          'Confirm `SPINE-03` port mapping before shutting `Eth1/51`.'
        ],
        riskWarning:
          'Shutting `Eth1/51` triggers OSPF SPF reconvergence and re-hashes flows onto the 3 clean uplinks (sub-second blip without BFD unless drained via `ip ospf cost 65535` first).',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/51\n' +
          '  ip ospf cost 65535\n' +
          '  ! after traffic drains (~5s):\n' +
          '  shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/51\n' +
          '  no shutdown\n' +
          '  no ip ospf cost 65535\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-301# show ip route 10.255.1.34\n' +
          '10.255.1.34/32, ubest/mbest: 3/0\n' +
          '    *via 10.254.2.1, Eth1/49\n' +
          '    *via 10.254.2.3, Eth1/50\n' +
          '    *via 10.254.2.7, Eth1/52',
        preventionSummary:
          'Enable BFD (`ip ospf bfd`) on all routed Spine-Leaf links and alert automatically on non-zero FCS increments or DOM Rx low-warning thresholds.'
      }
    },
    uk: {
      title: 'Близько 25% потоків резервного копіювання до СГД зависають, хоча всі аплінки Spine у стані Up',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Нічні завдання Veeam із кластера ESXi на `LEAF-301` до сховища на `LEAF-304` показують зависання ~25% TCP-потоків на 0 МБ/с із численними повторними передачами, тоді як решта 75% працюють на повній швидкості 25GbE.',
        reportedTopology:
          '`VEEAM-PROXY-01` -> `LEAF-301` (4-шляховий ECMP `Eth1/49-52` до `SPINE-01..04`) -> `LEAF-304` -> `REPO-NAS-01`.',
        initialConstraints:
          'Не перезавантажуйте проксі резервного копіювання; локалізуйте, який фізичний шлях underlay пошкоджує або губить потоки UDP VXLAN.'
      },
      stage2Probes: [
        {
          id: 'ev296-p1',
          label: 'Перевірити лічильники помилок CRC/FCS і стан BFD на аплінках `Eth1/49-52` `LEAF-301`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/51` (до `SPINE-03`) має зростаючі помилки FCS/прийому, що спричиняє втрати ~25% потоків ECMP, а BFD в underlay вимкнено, тому OSPF залишає `Eth1/51` у таблиці маршрутизації.'
        },
        {
          id: 'ev296-p2',
          label: 'Перевірити телеметрію DOM оптики RX/TX на `LEAF-301` `Eth1/51` та парному порту `SPINE-03`',
          analysis:
            'Підтверджує фізичну деградацію оптичного сигналу Rx на `Eth1/51`, що викликає приховані втрати кадрів без падіння лінку (gray failure).'
        },
        {
          id: 'ev296-p3',
          label: 'Перевірити маршрути `show bgp l2vpn evpn` на `LEAF-304` для `REPO-NAS-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): control-plane EVPN повністю справний; деградація одного з чотирьох шляхів ECMP пояснює ураження саме 25% потоків.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev296-h1',
          label: '`Eth1/51` до `SPINE-03` зазнає фізичної часткової відмови (зростання помилок FCS / слабкий оптичний Rx), а відсутність BFD в underlay утримує його в 4-шляховому ECMP.',
          feedback:
            'Підтверджено: `Eth1/51` показує 18 492 помилки FCS та `-14.82 dBm` на прийомі, залишаючись `up/up` в OSPF.'
        },
        {
          id: 'ev296-h2',
          label: 'На `LEAF-301` вимкнено хешування вихідного порту UDP VXLAN, що привʼязує всі потоки бекапу до одного лінку.',
          feedback:
            'Спростовано: 75% потоків працюють на повній швидкості, а 25% падають — класична деградація 1 із 4 учасників ECMP.'
        },
        {
          id: 'ev296-h3',
          label: 'Асиметричний IRB на `LEAF-304` відкидає зворотні TCP ACK резервного копіювання.',
          feedback:
            'Спростовано: 75% потоків у тому ж VRF/VLAN завершуються без жодних проблем.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev296-a1',
            label: 'Очистити лічильники на `Eth1/51` і залишити лінк активним до вихідних.',
            feedback:
              'Небезпечно: очищення лічильників приховує пошкодження кадрів і залишає 25% потоків резервного копіювання неробочими.'
          },
          {
            id: 'ev296-a2',
            label: 'Плавно дренувати (`ip ospf cost 65535`) і вимкнути `Eth1/51` на `LEAF-301` (та парний порт `SPINE-03`), замінити оптику/патчкорд і впровадити BFD в underlay.',
            feedback:
              'Затверджене детерміноване виправлення: миттєво виводить деградований 1 із 4 шляхів ECMP, переводячи OSPF на 3 справні Spine.'
          },
          {
            id: 'ev296-a3',
            label: 'Глобально вимкнути ECMP (`maximum-paths 1`) на `LEAF-301`, щоб обійти `SPINE-03`.',
            feedback:
              'Небезпечно: зменшує пропускну здатність аплінків на 75% і може привʼязати весь трафік саме до `Eth1/51`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що решта 3 аплінки Spine (`Eth1/49, 1/50, 1/52`) не мають помилок і мають запас ємності для прийняття 25% перенесеного навантаження.',
          'Підтвердіть відповідність порту на `SPINE-03` перед вимкненням `Eth1/51`.'
        ],
        riskWarning:
          'Вимкнення `Eth1/51` спричинить перерахунок SPF OSPF і перехешування потоків на 3 чисті аплінки (мінімальний вплив при попередньому дренуванні через `ip ospf cost 65535`).',
        preventionSummary:
          'Увімкніть BFD (`ip ospf bfd`) на всіх маршрутизованих лінках Spine-Leaf та налаштуйте автосповіщення на ненульове зростання FCS і пороги Rx DOM.'
      }
    },
    pl: {
      title: 'Około 25% strumieni kopii zapasowych do macierzy staje w miejscu mimo stanu Up wszystkich uplinków Spine',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Nocne zadania Veeam z klastra ESXi na `LEAF-301` do repozytorium na `LEAF-304` wykazują zatrzymanie ~25% strumieni TCP na 0 MB/s z licznymi retransmisjami, podczas gdy pozostałe 75% osiąga pełną prędkość 25GbE.',
        reportedTopology:
          '`VEEAM-PROXY-01` -> `LEAF-301` (4-ścieżkowy ECMP `Eth1/49-52` do `SPINE-01..04`) -> `LEAF-304` -> `REPO-NAS-01`.',
        initialConstraints:
          'Nie restartuj serwerów proxy backupu; zidentyfikuj, która fizyczna ścieżka underlay uszkadza lub gubi strumienie UDP VXLAN.'
      },
      stage2Probes: [
        {
          id: 'ev296-p1',
          label: 'Sprawdź liczniki błędów CRC/FCS i stan BFD na uplinkach `Eth1/49-52` `LEAF-301`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/51` (do `SPINE-03`) ma rosnące błędy FCS/odbioru powodujące utratę ~25% przepływów ECMP, a brak BFD w underlay sprawia, że OSPF utrzymuje `Eth1/51` w tablicy tras.'
        },
        {
          id: 'ev296-p2',
          label: 'Zweryfikuj parametry optyczne DOM RX/TX na `LEAF-301` `Eth1/51` i porcie partnera `SPINE-03`',
          analysis:
            'Potwierdza fizyczną degradację sygnału Rx na `Eth1/51`, wywołującą ciche odrzucanie ramek bez zerwania łącza (gray failure).'
        },
        {
          id: 'ev296-p3',
          label: 'Sprawdź trasy `show bgp l2vpn evpn` na `LEAF-304` dla `REPO-NAS-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania EVPN jest w pełni zdrowa; degradacja jednej z czterech gałęzi ECMP wyjaśnia wpływ dokładnie na 25% strumieni.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev296-h1',
          label: '`Eth1/51` do `SPINE-03` ulega częściowej awarii fizycznej (rosnące błędy FCS / słaby sygnał Rx), a brak BFD w underlay utrzymuje go w 4-ścieżkowym ECMP.',
          feedback:
            'Potwierdzone: `Eth1/51` wykazuje 18 492 błędy FCS i moc odbioru `-14.82 dBm`, pozostając `up/up` w OSPF.'
        },
        {
          id: 'ev296-h2',
          label: 'Na `LEAF-301` wyłączono haszowanie portu źródłowego UDP VXLAN, kierując wszystkie strumienie backupu na jedno łącze.',
          feedback:
            'Obalone: 75% strumieni działa z pełną prędkością, a 25% zawodzi — klasyczna degradacja 1 z 4 ścieżek ECMP.'
        },
        {
          id: 'ev296-h3',
          label: 'Asymetryczny IRB na `LEAF-304` odrzuca zwrotne pakiety TCP ACK kopii zapasowych.',
          feedback:
            'Obalone: 75% przepływów w tym samym VRF/VLAN kończy się bez problemów.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev296-a1',
            label: 'Wyczyść liczniki na `Eth1/51` i pozostaw łącze aktywne do weekendu.',
            feedback:
              'Niebezpieczne: czyszczenie liczników maskuje aktywne uszkadzanie ramek i utrzymuje awarię 25% strumieni kopii zapasowych.'
          },
          {
            id: 'ev296-a2',
            label: 'Płynnie odciąż (`ip ospf cost 65535`) i wyłącz `Eth1/51` na `LEAF-301` (oraz port na `SPINE-03`), wymień wkładkę/patchcord i wdróż BFD w underlay.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast usuwa uszkodzoną 1 z 4 ścieżek ECMP, pozwalając OSPF przełączyć ruch na 3 sprawne Spine.'
          },
          {
            id: 'ev296-a3',
            label: 'Wyłącz globalnie ECMP (`maximum-paths 1`) na `LEAF-301`, aby ominąć `SPINE-03`.',
            feedback:
              'Niebezpieczne: redukuje pasmo uplinków o 75% i może przypiąć cały ruch właśnie do `Eth1/51`.'
          }
        ],
        preconditions: [
          'Sprawdź, czy pozostałe 3 uplinki Spine (`Eth1/49, 1/50, 1/52`) nie mają błędów i posiadają zapas przepustowości na przejęcie 25% ruchu.',
          'Potwierdź mapowanie portu na `SPINE-03` przed wyłączeniem `Eth1/51`.'
        ],
        riskWarning:
          'Wyłączenie `Eth1/51` wywoła konwergencję SPF OSPF i przehaszowanie przepływów na 3 sprawne uplinki (minimalny wpływ po wcześniejszym odciążeniu przez `ip ospf cost 65535`).',
        preventionSummary:
          'Włącz BFD (`ip ospf bfd`) na wszystkich trasowanych łączach Spine-Leaf oraz automatyczne alerty przy rosnących błędach FCS i progach ostrzegawczych Rx DOM.'
      }
    }
  });

  // 297. Underlay: PIM Anycast-RP register failure
  addSim({
    id: 'evpn-sim-297',
    topicRef: 'cisco/evpn5d2b-ul-multicast-pim-rp',
    en: {
      title: 'Newly Provisioned VLAN Broadcasts and Unknown Unicast Fail Across Pods While Known Unicast Works',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After deploying VLAN 310 (L2VNI `30310`) using multicast underlay replication on `LEAF-101` and `LEAF-103`, hosts with statically cached ARP entries communicate cleanly, yet newly booted VMs cannot resolve ARP across leafs.',
        reportedTopology:
          '`LEAF-101` (NVE group `239.1.1.10`) <-> `SPINE-01` & `SPINE-02` (PIM Anycast-RP `10.255.255.1/32` on `Lo100`) <-> `LEAF-103`.',
        initialConstraints:
          'Do not convert the entire fabric from multicast BUM to ingress-replication during production hours; repair the multicast control plane cleanly.'
      },
      stage2Probes: [
        {
          id: 'ev297-p1',
          label: 'Inspect `show ip pim rp`, `show ip pim anycast-rp`, and `show ip mroute` on `SPINE-01` and `SPINE-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip pim anycast-rp\nshow ip mroute 239.1.1.10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show ip pim anycast-rp\n' +
            'Anycast-RP 10.255.255.1\n' +
            '  RP-set: 10.255.0.1 (self)\n' +
            '  ! 10.255.0.2 (SPINE-02) missing from anycast-rp peer list!\n' +
            'SPINE-02# show ip mroute 239.1.1.10\n' +
            '(*, 239.1.1.10), uptime 02:14:00, pim\n' +
            '  Incoming interface: Null, RPF nbr: 0.0.0.0\n' +
            '  Outgoing interface list: Eth1/3 (to LEAF-103)\n' +
            '! Source (10.255.1.1, 239.1.1.10) missing on SPINE-02!',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-101` sent its PIM Register for `(10.255.1.1, 239.1.1.10)` to `SPINE-01`, while `LEAF-103` joined `(*, 239.1.1.10)` on `SPINE-02`. Because `SPINE-01` lacks the `ip pim anycast-rp 10.255.255.1 10.255.0.2` peer statement, `SPINE-02` never learns the active source.'
        },
        {
          id: 'ev297-p2',
          label: 'Check `show nve vni 30310` and `show ip igmp` / `pim interface` on `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show nve vni 30310\nshow ip pim interface brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni 30310\n' +
            'Interface VNI      Multicast-group   State Mode Type\n' +
            'nve1      30310    239.1.1.10        Up    CP   L2 [310]',
          analysis:
            'Confirms `LEAF-101` properly maps VNI `30310` to `239.1.1.10` and PIM sparse-mode is active on its uplinks.'
        },
        {
          id: 'ev297-p3',
          label: 'Inspect `show mac address-table vlan 310` on `LEAF-103`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show mac address-table vlan 310',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-103# show mac address-table vlan 310\n' +
            '310  0050.5688.0103  dynamic  0  Eth1/12',
          analysis:
            'Low-signal detour (+5 min MTTR): Local MAC learning works; the failure is strictly in cross-leaf BUM multicast distribution.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev297-h1',
          label: '`SPINE-01` and `SPINE-02` are missing symmetric `ip pim anycast-rp 10.255.255.1 <peer>` configuration, so PIM Registers are never shared between Anycast RPs.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip pim anycast-rp` on `SPINE-01` omits `10.255.0.2`, leaving `SPINE-02` without `(10.255.1.1, 239.1.1.10)`.'
        },
        {
          id: 'ev297-h2',
          label: '`LEAF-101` and `LEAF-103` have mismatched `mcast-group` IP addresses on VNI 30310.',
          isCorrect: false,
          feedback:
            'Disproved: both `LEAF-101` and `SPINE-02` show group `239.1.1.10`.'
        },
        {
          id: 'ev297-h3',
          label: 'ARP suppression is enabled on VLAN 310 without a Distributed Anycast Gateway.',
          isCorrect: false,
          feedback:
            'Disproved: even raw Layer-2 broadcasts and unknown unicast fail across the underlay multicast tree.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev297-a1',
            label: 'Remove `10.255.255.1/32` from `SPINE-02` so only `SPINE-01` acts as a single RP.',
            isSafe: false,
            feedback:
              'Weakens redundancy: creates a single point of failure for all BUM replication across the data center.'
          },
          {
            id: 'ev297-a2',
            label: 'Configure symmetric `ip pim anycast-rp 10.255.255.1` statements listing both `10.255.0.1` and `10.255.0.2` on both `SPINE-01` and `SPINE-02`, then verify `(S,G)` state appears on both RPs.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores PIM Anycast-RP register forwarding between `SPINE-01` and `SPINE-02` so all leafs receive BUM traffic regardless of RP hash.'
          },
          {
            id: 'ev297-a3',
            label: 'Shut down `SPINE-02` loopback0 to force all PIM Registers onto `SPINE-01`.',
            isSafe: false,
            feedback:
              'Destructive: takes down all MP-BGP EVPN RR peerings hosted on `SPINE-02`.'
          }
        ],
        preconditions: [
          'Verify `Loopback0` IPs (`10.255.0.1` and `10.255.0.2`) are reachable between `SPINE-01` and `SPINE-02` via OSPF.',
          'Confirm `ip pim rp-address 10.255.255.1 group-list 239.1.1.0/24` matches across all Spines and Leafs.'
        ],
        riskWarning:
          'Enabling Anycast-RP peer synchronization immediately forwards active PIM Registers between Spines and activates multicast OIL entries across affected VNIs.',
        fixCommands:
          '! On SPINE-01 and SPINE-02:\n' +
          'configure terminal\n' +
          ' ip pim anycast-rp 10.255.255.1 10.255.0.1\n' +
          ' ip pim anycast-rp 10.255.255.1 10.255.0.2\n' +
          'end',
        rollbackCommands:
          '! On SPINE-01:\n' +
          'configure terminal\n' +
          ' no ip pim anycast-rp 10.255.255.1 10.255.0.2\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'SPINE-02# show ip mroute 239.1.1.10\n' +
          '(10.255.1.1/32, 239.1.1.10/32), uptime 00:00:15, pim\n' +
          '  Incoming interface: Eth1/1, RPF nbr: 10.254.0.0\n' +
          '  Outgoing interface list: Eth1/3 (to LEAF-103)',
        preventionSummary:
          'Validate symmetric `show ip pim anycast-rp` RP-set membership across every Spine during fabric provisioning and RP audits.'
      }
    },
    uk: {
      title: 'Широкомовний і невідомий одноадресний трафік нового VLAN не проходить між подами, тоді як відомий юнікаст працює',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після розгортання VLAN 310 (L2VNI `30310`) з мультикаст-реплікацією underlay на `LEAF-101` і `LEAF-103`, хости зі статично кешованим ARP спілкуються без проблем, але нові ВМ не можуть отримати відповідь ARP між leaf-комутаторами.',
        reportedTopology:
          '`LEAF-101` (група NVE `239.1.1.10`) <-> `SPINE-01` і `SPINE-02` (PIM Anycast-RP `10.255.255.1/32` на `Lo100`) <-> `LEAF-103`.',
        initialConstraints:
          'Не переводьте всю фабрику з мультикаст BUM на ingress-replication у робочий час; виправте control-plane мультикасту коректно.'
      },
      stage2Probes: [
        {
          id: 'ev297-p1',
          label: 'Перевірити `show ip pim anycast-rp` та `show ip mroute` на `SPINE-01` і `SPINE-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-101` надіслав PIM Register для `(10.255.1.1, 239.1.1.10)` на `SPINE-01`, тоді як `LEAF-103` приєднався до `(*, 239.1.1.10)` на `SPINE-02`. Оскільки на `SPINE-01` відсутній рядок `ip pim anycast-rp 10.255.255.1 10.255.0.2`, `SPINE-02` не знає про активне джерело.'
        },
        {
          id: 'ev297-p2',
          label: 'Перевірити `show nve vni 30310` і `show ip pim interface brief` на `LEAF-101`',
          analysis:
            'Підтверджує, що `LEAF-101` коректно зіставляє VNI `30310` із `239.1.1.10`, а PIM sparse-mode активний на аплінках.'
        },
        {
          id: 'ev297-p3',
          label: 'Перевірити `show mac address-table vlan 310` на `LEAF-103`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): локальне вивчення MAC працює; проблема полягає виключно в розповсюдженні мультикасту BUM між leaf.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev297-h1',
          label: 'На `SPINE-01` і `SPINE-02` відсутня симетрична конфігурація `ip pim anycast-rp 10.255.255.1 <peer>`, тому PIM Register не передається між Anycast RP.',
          feedback:
            'Підтверджено: `show ip pim anycast-rp` на `SPINE-01` не містить `10.255.0.2`, залишаючи `SPINE-02` без стану `(10.255.1.1, 239.1.1.10)`.'
        },
        {
          id: 'ev297-h2',
          label: '`LEAF-101` і `LEAF-103` мають різні адреси `mcast-group` на VNI 30310.',
          feedback:
            'Спростовано: і `LEAF-101`, і `SPINE-02` показують групу `239.1.1.10`.'
        },
        {
          id: 'ev297-h3',
          label: 'На VLAN 310 увімкнено `suppress-arp` без Distributed Anycast Gateway.',
          feedback:
            'Спростовано: між leaf не проходять навіть звичайні широкомовні та невідомі одноадресні кадри.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev297-a1',
            label: 'Видалити `10.255.255.1/32` зі `SPINE-02`, залишивши `SPINE-01` єдиним RP.',
            feedback:
              'Знижує відмовостійкість: створює єдину точку відмови для всієї реплікації BUM у ЦОД.'
          },
          {
            id: 'ev297-a2',
            label: 'Налаштувати симетричні команди `ip pim anycast-rp 10.255.255.1` з адресами `10.255.0.1` і `10.255.0.2` на обох Spine та перевірити появу `(S,G)` на обох RP.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює синхронізацію PIM Anycast-RP між `SPINE-01` і `SPINE-02`.'
          },
          {
            id: 'ev297-a3',
            label: 'Вимкнути `loopback0` на `SPINE-02`, щоб змусити всі PIM Register іти на `SPINE-01`.',
            feedback:
              'Руйнівна дія: розірве всі сесії MP-BGP EVPN RR на `SPINE-02`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `Loopback0` (`10.255.0.1` і `10.255.0.2`) доступні між `SPINE-01` і `SPINE-02` через OSPF.',
          'Підтвердіть єдине правило `ip pim rp-address 10.255.255.1 group-list 239.1.1.0/24` на всіх Spine та Leaf.'
        ],
        riskWarning:
          'Увімкнення синхронізації Anycast-RP негайно перешле активні PIM Register між Spine та активує інтерфейси виходу мультикасту OIL.',
        preventionSummary:
          'Перевіряйте симетричність списку RP у `show ip pim anycast-rp` на кожному Spine під час розгортання та аудитів фабрики.'
      }
    },
    pl: {
      title: 'Ruch broadcast i unknown unicast dla nowego VLAN nie dociera między podami, gdy znany unicast działa',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po wdrożeniu VLAN 310 (L2VNI `30310`) z replikacją multicast underlay na `LEAF-101` i `LEAF-103`, hosty ze statycznie buforowanym ARP komunikują się poprawnie, ale nowe maszyny VM nie mogą rozwiązać ARP między przełącznikami leaf.',
        reportedTopology:
          '`LEAF-101` (grupa NVE `239.1.1.10`) <-> `SPINE-01` i `SPINE-02` (PIM Anycast-RP `10.255.255.1/32` na `Lo100`) <-> `LEAF-103`.',
        initialConstraints:
          'Nie przełączaj całej sieci fabric z multicast BUM na ingress-replication w godzinach pracy; napraw płaszczyznę sterowania multicast.'
      },
      stage2Probes: [
        {
          id: 'ev297-p1',
          label: 'Sprawdź `show ip pim anycast-rp` i `show ip mroute` na `SPINE-01` oraz `SPINE-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-101` wysłał PIM Register dla `(10.255.1.1, 239.1.1.10)` do `SPINE-01`, a `LEAF-103` dołączył do `(*, 239.1.1.10)` na `SPINE-02`. Ponieważ `SPINE-01` nie ma wpisu `ip pim anycast-rp 10.255.255.1 10.255.0.2`, `SPINE-02` nie poznaje aktywnego źródła.'
        },
        {
          id: 'ev297-p2',
          label: 'Sprawdź `show nve vni 30310` oraz `show ip pim interface brief` na `LEAF-101`',
          analysis:
            'Potwierdza, że `LEAF-101` poprawnie mapuje VNI `30310` na `239.1.1.10`, a PIM sparse-mode działa na uplinkach.'
        },
        {
          id: 'ev297-p3',
          label: 'Sprawdź `show mac address-table vlan 310` na `LEAF-103`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): lokalne uczenie MAC działa; usterka leży wyłącznie w dystrybucji multicastu BUM między leafami.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev297-h1',
          label: 'Na `SPINE-01` i `SPINE-02` brakuje symetrycznej konfiguracji `ip pim anycast-rp 10.255.255.1 <peer>`, przez co komunikaty PIM Register nie są wymieniane między Anycast RP.',
          feedback:
            'Potwierdzone: `show ip pim anycast-rp` na `SPINE-01` pomija `10.255.0.2`, pozostawiając `SPINE-02` bez wpisu `(10.255.1.1, 239.1.1.10)`.'
        },
        {
          id: 'ev297-h2',
          label: '`LEAF-101` i `LEAF-103` mają niezgodne adresy `mcast-group` na VNI 30310.',
          feedback:
            'Obalone: zarówno `LEAF-101`, jak i `SPINE-02` wskazują grupę `239.1.1.10`.'
        },
        {
          id: 'ev297-h3',
          label: 'Na VLAN 310 włączono `suppress-arp` bez Distributed Anycast Gateway.',
          feedback:
            'Obalone: między leafami nie przechodzą nawet zwykłe ramki broadcast i unknown unicast.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev297-a1',
            label: 'Usuń `10.255.255.1/32` ze `SPINE-02`, aby `SPINE-01` działał jako pojedynczy RP.',
            feedback:
              'Osłabia odporność: tworzy pojedynczy punkt awarii dla całej replikacji BUM w centrum danych.'
          },
          {
            id: 'ev297-a2',
            label: 'Skonfiguruj symetryczne wpisy `ip pim anycast-rp 10.255.255.1` z adresami `10.255.0.1` i `10.255.0.2` na obu Spine i potwierdź pojawienie się `(S,G)` na obu RP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca przekazywanie PIM Register między `SPINE-01` a `SPINE-02`.'
          },
          {
            id: 'ev297-a3',
            label: 'Wyłącz `loopback0` na `SPINE-02`, aby wymusić kierowanie wszystkich PIM Register do `SPINE-01`.',
            feedback:
              'Destrukcyjne: zrywa wszystkie sesje MP-BGP EVPN RR obsługiwane przez `SPINE-02`.'
          }
        ],
        preconditions: [
          'Zweryfikuj osiągalność `Loopback0` (`10.255.0.1` i `10.255.0.2`) między `SPINE-01` a `SPINE-02` przez OSPF.',
          'Potwierdź spójność `ip pim rp-address 10.255.255.1 group-list 239.1.1.0/24` na wszystkich przełącznikach Spine i Leaf.'
        ],
        riskWarning:
          'Włączenie synchronizacji Anycast-RP natychmiast przekaże aktywne rejestracje PIM między Spine i aktywuje listy OIL multicast.',
        preventionSummary:
          'Weryfikuj symetrię zestawu RP w `show ip pim anycast-rp` na każdym Spine przy wdrażaniu i audytach fabric.'
      }
    }
  });

  // 298. Underlay: Recursive NH trap
  addSim({
    id: 'evpn-sim-298',
    topicRef: 'cisco/evpn5d2b-cp-nexthop-recursive',
    en: {
      title: 'Overlay Traffic Silently Blackholes Whenever One Spine Link Flaps in an eBGP Underlay Fabric',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'In an eBGP-only underlay/overlay EVPN fabric, maintenance on `SPINE-02` caused `LEAF-401` to lose all reachability to remote VTEPs for 40+ seconds and then permanently fail to re-establish NVE traffic to `LEAF-402` even though `show bgp l2vpn evpn` looks populated.',
        reportedTopology:
          '`LEAF-401` (AS 65101, `Lo0/Lo1` `10.255.1.11/32`) <-> `SPINE-01/02` (AS 65000, underlay + overlay eBGP) <-> `LEAF-402` (AS 65102, `Lo1` `10.255.1.12/32`).',
        initialConstraints:
          'Do not convert the fabric from eBGP to OSPF; identify why BGP EVPN next-hop resolution fails under underlay churn.'
      },
      stage2Probes: [
        {
          id: 'ev298-p1',
          label: 'Inspect `show ip route 10.255.1.12` and `show bgp ipv4 unicast 10.255.1.12` on `LEAF-401`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip route 10.255.1.12\nshow bgp ipv4 unicast 10.255.1.12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-401# show ip route 10.255.1.12\n' +
            '10.255.1.12/32, ubest/mbest: 1/0\n' +
            '    *via 10.255.0.1, [20/0], 00:12:40, bgp-65101, external, tag 65000 (recursive)\n' +
            '! Next-hop is SPINE-01 Lo0 (10.255.0.1), NOT connected P2P interface!\n' +
            'LEAF-401# show ip route 10.255.0.1\n' +
            '% Route not found (filtered by inbound prefix-list on P2P eBGP)',
          analysis:
            'High-signal isolation (+2 min MTTR): Underlay eBGP on `SPINE-01` reset `next-hop-self` or advertised `10.255.1.12/32` with `Lo0` (`10.255.0.1`) as the IPv4 unicast next-hop—creating a recursive lookup that broke when `10.255.0.1/32` was filtered or withdrawn.'
        },
        {
          id: 'ev298-p2',
          label: 'Check eBGP IPv4 unicast neighbor config on `SPINE-01` and `LEAF-401`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config bgp | section 10.254.4',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show running-config bgp\n' +
            'neighbor 10.254.4.1 remote-as 65101\n' +
            '  address-family ipv4 unicast\n' +
            '    route-map SET-NH-LO0 out\n' +
            '! route-map overwrote P2P next-hop with Loopback0 instead of leaving P2P interface IP',
          analysis:
            'Confirms an outbound policy on `SPINE-01` rewrote the IPv4 underlay next-hop to `Lo0` (`10.255.0.1`), introducing a fatal recursive dependency.'
        },
        {
          id: 'ev298-p3',
          label: 'Run `show nve vni` on `LEAF-401`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve vni',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-401# show nve vni\n' +
            'nve1  20100  0.0.0.0  Up  CP  L2 [100]',
          analysis:
            'Low-signal detour (+5 min MTTR): Local NVE VNI state is Up; the failure sits in underlay IPv4 next-hop recursion for remote VTEPs.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev298-h1',
          label: 'Underlay eBGP on `SPINE-01` rewrote VTEP `/32` next-hops to `Loopback0` instead of the directly connected P2P interface, breaking recursive resolution.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip route 10.255.1.12` resolves recursively via `10.255.0.1`, which is absent from the routing table.'
        },
        {
          id: 'ev298-h2',
          label: '`LEAF-401` is missing `ebgp-multihop` on its EVPN overlay peering to `SPINE-01`.',
          isCorrect: false,
          feedback:
            'Disproved: EVPN routes are already populated in `show bgp l2vpn evpn`, meaning overlay peering is up.'
        },
        {
          id: 'ev298-h3',
          label: 'ARP suppression on `LEAF-402` dropped silent server probes.',
          isCorrect: false,
          feedback:
            'Disproved: `10.255.1.12/32` itself has an unresolved recursive underlay next-hop.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev298-a1',
            label: 'Add a static route `ip route 10.255.0.1/32` on `LEAF-401` pointing to `Eth1/49` while keeping `SET-NH-LO0`.',
            isSafe: false,
            feedback:
              'Fragile hack: masks the recursive underlay defect and breaks single-link failover.'
          },
          {
            id: 'ev298-a2',
            label: 'Remove `route-map SET-NH-LO0 out` from `SPINE-01` IPv4 underlay eBGP so Spine advertises its directly connected `/31` P2P interface as next-hop, and verify `show ip route 10.255.1.12` resolves directly via `Eth1/49`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates recursive next-hop dependency in the eBGP underlay so VTEP `/32` prefixes resolve directly over connected P2P links.'
          },
          {
            id: 'ev298-a3',
            label: 'Enable `next-hop-unchanged` on the IPv4 unicast underlay eBGP session on `SPINE-01`.',
            isSafe: false,
            feedback:
              'Breaks underlay: `next-hop-unchanged` is for the EVPN overlay RR session, not IPv4 P2P underlay where the leaf has no route to the remote leaf P2P IP.'
          }
        ],
        preconditions: [
          'Confirm `SPINE-01` and `SPINE-02` both enforce identical clean IPv4 underlay next-hop behavior (default eBGP `next-hop-self` using the P2P peering IP).',
          'Check `show bgp ipv4 unicast summary` to verify which neighbors share the `SET-NH-LO0` policy.'
        ],
        riskWarning:
          'Removing the outbound route-map on `SPINE-01` triggers BGP IPv4 soft-out updates for all underlay `/32` prefixes and restores direct next-hop programming in hardware.',
        fixCommands:
          '! On SPINE-01:\n' +
          'configure terminal\n' +
          ' router bgp 65000\n' +
          '  neighbor 10.254.4.1\n' +
          '   address-family ipv4 unicast\n' +
          '    no route-map SET-NH-LO0 out\n' +
          'end\n' +
          'clear bgp ipv4 unicast 10.254.4.1 soft out',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65000\n' +
          '  neighbor 10.254.4.1\n' +
          '   address-family ipv4 unicast\n' +
          '    route-map SET-NH-LO0 out\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-401# show ip route 10.255.1.12\n' +
          '10.255.1.12/32, ubest/mbest: 2/0\n' +
          '    *via 10.254.4.0, [20/0], 00:00:08, bgp-65101, external, tag 65000\n' +
          '    *via 10.254.4.2, [20/0], 00:00:08, bgp-65101, external, tag 65000',
        preventionSummary:
          'Enforce direct P2P next-hop resolution on eBGP IPv4 underlay sessions and reserve `next-hop-unchanged` strictly for the `l2vpn evpn` overlay address-family.'
      }
    },
    uk: {
      title: 'Трафік оверлею тихо зникає щоразу під час короткого збою одного лінку Spine у фабриці з eBGP underlay',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У фабриці EVPN виключно на eBGP планові роботи на `SPINE-02` призвели до втрати звʼязності `LEAF-401` із віддаленими VTEP на 40+ секунд, а потім трафік NVE до `LEAF-402` не відновився, попри наявність записів у `show bgp l2vpn evpn`.',
        reportedTopology:
          '`LEAF-401` (AS 65101, `Lo1` `10.255.1.11/32`) <-> `SPINE-01/02` (AS 65000, underlay + overlay eBGP) <-> `LEAF-402` (AS 65102, `Lo1` `10.255.1.12/32`).',
        initialConstraints:
          'Не переводьте фабрику з eBGP на OSPF; зʼясуйте, чому розвʼязання next-hop BGP EVPN ламається при змінах в underlay.'
      },
      stage2Probes: [
        {
          id: 'ev298-p1',
          label: 'Перевірити `show ip route 10.255.1.12` і `show bgp ipv4 unicast 10.255.1.12` на `LEAF-401`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): eBGP underlay на `SPINE-01` оголосив `10.255.1.12/32` із `Lo0` (`10.255.0.1`) як next-hop IPv4 unicast — створивши рекурсивний пошук, що зламався через фільтрацію або вилучення `10.255.0.1/32`.'
        },
        {
          id: 'ev298-p2',
          label: 'Перевірити конфігурацію сусіда eBGP IPv4 unicast на `SPINE-01` та `LEAF-401`',
          analysis:
            'Підтверджує, що вихідна політика `route-map SET-NH-LO0 out` на `SPINE-01` перезаписувала next-hop underlay на `Lo0` (`10.255.0.1`), створюючи критичну рекурсивну залежність.'
        },
        {
          id: 'ev298-p3',
          label: 'Виконати `show nve vni` на `LEAF-401`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): локальний стан NVE VNI є `Up`; проблема полягає в рекурсивному розвʼязанні next-hop IPv4 underlay для віддалених VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev298-h1',
          label: 'eBGP underlay на `SPINE-01` перезаписав next-hop `/32` VTEP на `Loopback0` замість підключеного інтерфейсу P2P, що зламало рекурсивне розвʼязання.',
          feedback:
            'Підтверджено: `show ip route 10.255.1.12` розвʼязується рекурсивно через `10.255.0.1`, якого немає в таблиці маршрутизації.'
        },
        {
          id: 'ev298-h2',
          label: 'На `LEAF-401` відсутній `ebgp-multihop` на оверлейній сесії EVPN до `SPINE-01`.',
          feedback:
            'Спростовано: маршрути EVPN уже присутні в `show bgp l2vpn evpn`, тобто оверлейна сесія працює.'
        },
        {
          id: 'ev298-h3',
          label: 'Придушення ARP на `LEAF-402` відкинуло запити тихих серверів.',
          feedback:
            'Спростовано: сам префікс `10.255.1.12/32` має нерозвʼязаний рекурсивний next-hop в underlay.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev298-a1',
            label: 'Додати статичний маршрут `ip route 10.255.0.1/32` на `LEAF-401` через `Eth1/49`, залишивши `SET-NH-LO0`.',
            feedback:
              'Крихкий обхід: маскує рекурсивний дефект underlay і ламає перемикання при відмові одного лінку.'
          },
          {
            id: 'ev298-a2',
            label: 'Видалити `route-map SET-NH-LO0 out` з eBGP IPv4 underlay на `SPINE-01`, щоб Spine оголошував безпосередньо підключений `/31` P2P інтерфейс як next-hop, і перевірити пряме розвʼязання `10.255.1.12`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває рекурсивну залежність у eBGP underlay, щоб префікси VTEP `/32` розвʼязувалися напряму через P2P-лінки.'
          },
          {
            id: 'ev298-a3',
            label: 'Увімкнути `next-hop-unchanged` на сесії IPv4 unicast underlay eBGP на `SPINE-01`.',
            feedback:
              'Ламає underlay: `next-hop-unchanged` призначено для оверлею EVPN, а не для IPv4 P2P underlay, де leaf не має маршруту до чужого P2P IP.'
          }
        ],
        preconditions: [
          'Перевірте, що і `SPINE-01`, і `SPINE-02` мають чисту стандартну поведінку next-hop в IPv4 underlay.',
          'Перевірте `show bgp ipv4 unicast summary`, на яких сусідів застосована політика `SET-NH-LO0`.'
        ],
        riskWarning:
          'Видалення вихідної route-map на `SPINE-01` ініціює мʼяке оновлення BGP IPv4 для префіксів `/32` underlay та відновить пряме апаратне програмування next-hop.',
        preventionSummary:
          'Вимагайте прямого розвʼязання next-hop через P2P у сесіях eBGP IPv4 underlay і використовуйте `next-hop-unchanged` лише для сімейства `l2vpn evpn`.'
      }
    },
    pl: {
      title: 'Ruch overlay cicho znika po każdym wahnięciu jednego łącza Spine w sieci fabric z underlay eBGP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W sieci fabric EVPN opartej wyłącznie na eBGP prace konserwacyjne na `SPINE-02` spowodowały 40-sekundową utratę osiągalności zdalnych VTEP na `LEAF-401`, a ruch NVE do `LEAF-402` nie wrócił mimo pełnej tablicy `show bgp l2vpn evpn`.',
        reportedTopology:
          '`LEAF-401` (AS 65101, `Lo1` `10.255.1.11/32`) <-> `SPINE-01/02` (AS 65000, underlay + overlay eBGP) <-> `LEAF-402` (AS 65102, `Lo1` `10.255.1.12/32`).',
        initialConstraints:
          'Nie zmieniaj sieci fabric z eBGP na OSPF; ustal, dlaczego rozwiązywanie next-hopu BGP EVPN zawodzi przy zmianach w underlay.'
      },
      stage2Probes: [
        {
          id: 'ev298-p1',
          label: 'Sprawdź `show ip route 10.255.1.12` i `show bgp ipv4 unicast 10.255.1.12` na `LEAF-401`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sesja eBGP underlay na `SPINE-01` rozgłosiła `10.255.1.12/32` z `Lo0` (`10.255.0.1`) jako next-hopem IPv4 unicast — tworząc rekurencyjne wyszukiwanie, które załamało się po odfiltrowaniu lub wycofaniu `10.255.0.1/32`.'
        },
        {
          id: 'ev298-p2',
          label: 'Zweryfikuj konfigurację sąsiada eBGP IPv4 unicast na `SPINE-01` i `LEAF-401`',
          analysis:
            'Potwierdza, że wychodząca polityka `route-map SET-NH-LO0 out` na `SPINE-01` nadpisywała next-hop underlay na `Lo0` (`10.255.0.1`), tworząc krytyczną zależność rekurencyjną.'
        },
        {
          id: 'ev298-p3',
          label: 'Wykonaj `show nve vni` na `LEAF-401`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): lokalny stan NVE VNI to `Up`; awaria dotyczy rekurencyjnego rozwiązywania next-hopu IPv4 underlay dla zdalnych VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev298-h1',
          label: 'Underlay eBGP na `SPINE-01` nadpisał next-hopy `/32` VTEP na `Loopback0` zamiast bezpośrednio podłączonego interfejsu P2P, psując rozwiązywanie rekurencyjne.',
          feedback:
            'Potwierdzone: `show ip route 10.255.1.12` rozwiązuje się rekurencyjnie przez `10.255.0.1`, którego brak w tablicy routingu.'
        },
        {
          id: 'ev298-h2',
          label: 'Na `LEAF-401` brakuje `ebgp-multihop` na sesji overlay EVPN do `SPINE-01`.',
          feedback:
            'Obalone: trasy EVPN są już widoczne w `show bgp l2vpn evpn`, co dowodzi działania sesji overlay.'
        },
        {
          id: 'ev298-h3',
          label: 'Tłumienie ARP na `LEAF-402` odrzuciło próby połączeń cichych serwerów.',
          feedback:
            'Obalone: sam prefiks `10.255.1.12/32` ma nierozwiązany rekurencyjny next-hop w underlay.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev298-a1',
            label: 'Dodaj trasę statyczną `ip route 10.255.0.1/32` na `LEAF-401` przez `Eth1/49`, pozostawiając `SET-NH-LO0`.',
            feedback:
              'Kruche obejście: maskuje błąd rekurencji underlay i psuje przełączanie przy awarii pojedynczego łącza.'
          },
          {
            id: 'ev298-a2',
            label: 'Usuń `route-map SET-NH-LO0 out` z sesji eBGP IPv4 underlay na `SPINE-01`, aby Spine rozgłaszał bezpośrednio podłączony interfejs `/31` P2P jako next-hop, i sprawdź bezpośrednie rozwiązanie `10.255.1.12`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: eliminuje zależność rekurencyjną w eBGP underlay, dzięki czemu prefiksy `/32` VTEP rozwiązują się bezpośrednio po łączach P2P.'
          },
          {
            id: 'ev298-a3',
            label: 'Włącz `next-hop-unchanged` na sesji IPv4 unicast underlay eBGP na `SPINE-01`.',
            feedback:
              'Psuje underlay: `next-hop-unchanged` służy dla overlay EVPN, a nie IPv4 P2P underlay, gdzie leaf nie ma trasy do obcego adresu P2P.'
          }
        ],
        preconditions: [
          'Sprawdź, czy `SPINE-01` i `SPINE-02` mają spójne, domyślne zachowanie next-hop w IPv4 underlay.',
          'Zweryfikuj w `show bgp ipv4 unicast summary`, którzy sąsiedzi używają polityki `SET-NH-LO0`.'
        ],
        riskWarning:
          'Usunięcie wychodzącej route-map na `SPINE-01` wywoła miękką aktualizację BGP IPv4 dla prefiksów `/32` underlay i przywróci bezpośrednie programowanie sprzętowe.',
        preventionSummary:
          'Wymuszaj bezpośrednie rozwiązywanie next-hopów po łączach P2P w sesjach eBGP IPv4 underlay, a `next-hop-unchanged` stosuj wyłącznie dla rodziny `l2vpn evpn`.'
      }
    }
  });

  // 299. VXLAN Encapsulation & MTU: IPv4/dot1q 54B/58B jumbo drop
  addSim({
    id: 'evpn-sim-299',
    topicRef: 'cisco/evpn5d2b-dp-exact-mtu-overhead',
    en: {
      title: 'vSAN Cluster Storage Replication Drops Large Payloads Across VXLAN While ICMP 1500B Succeeds',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'A newly deployed VMware vSAN stretch cluster spanning Rack-A (`LEAF-101`) and Rack-B (`LEAF-102`) connects cleanly on management pings (`1500` bytes), yet vSAN 9000-byte jumbo datastore resyncs fail completely.',
        reportedTopology:
          '`ESXi-VSAN-01` (VMkernel `mtu 9000`) -> `LEAF-101` (`mtu 9216` host port, `Eth1/49` uplink `mtu 9000`?!) <-> `SPINE-01` (`mtu 9216`) <-> `LEAF-102` -> `ESXi-VSAN-02`.',
        initialConstraints:
          'Do not lower ESXi vSAN VMkernel MTU below 9000; calculate exact VXLAN outer header overhead and restore lossless jumbo forwarding.'
      },
      stage2Probes: [
        {
          id: 'ev299-p1',
          label: 'Run underlay `df-bit` jumbo ping (`9054` and `9058` bytes) and inspect uplink MTUs on `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/49-50 | include Ethernet|MTU\nping 10.255.1.2 source 10.255.1.1 packet-size 9054 df-bit',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show interface Ethernet1/49-50 | include Ethernet|MTU\n' +
            'Ethernet1/49 is up\n' +
            '  MTU 9000 bytes, BW 100000000 Kbit\n' +
            'Ethernet1/50 is up\n' +
            '  MTU 9000 bytes, BW 100000000 Kbit\n' +
            'LEAF-101# ping 10.255.1.2 source 10.255.1.1 packet-size 9054 df-bit\n' +
            'ping: sendto: Message too long (MTU 9000 exceeded)',
          analysis:
            'High-signal isolation (+2 min MTTR): A 9000B inner IP packet plus 14B/18B inner L2 + 50B VXLAN/UDP/IPv4 outer headers (64B/68B total, or 50B+14B/18B = 9050–9068B) exceeds the `9000`-byte uplink MTU configured on `LEAF-101` `Eth1/49-50`.'
        },
        {
          id: 'ev299-p2',
          label: 'Check `system jumbomtu` and `SPINE-01` downlink MTU configuration',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config | include jumbomtu\nshow interface Ethernet1/1 | include MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config | include jumbomtu\n' +
            'system jumbomtu 9216\n' +
            'SPINE-01# show interface Ethernet1/1 | include MTU\n' +
            '  MTU 9216 bytes',
          analysis:
            'Confirms `SPINE-01` already permits `9216` bytes, isolating the bottleneck to `LEAF-101` (or leaf uplinks) mistakenly set to `mtu 9000` instead of `mtu 9216`.'
        },
        {
          id: 'ev299-p3',
          label: 'Check `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve peers\n' +
            'nve1  10.255.1.2  Up  CP  04:12:18  0022.bdf8.1902',
          analysis:
            'Low-signal detour (+5 min MTTR): NVE peer state is Up because small control-plane and 1500B packets pass below the 9000B ceiling.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev299-h1',
          label: 'Underlay uplinks `Eth1/49-50` on `LEAF-101` are configured with `mtu 9000`, which drops 9000B vSAN frames once VXLAN adds 50–54+ bytes of encapsulation overhead.',
          isCorrect: true,
          feedback:
            'Confirmed: `show interface` reports `MTU 9000 bytes` on `LEAF-101` uplinks and `9054`-byte `df-bit` ping fails immediately.'
        },
        {
          id: 'ev299-h2',
          label: 'VXLAN outer DF bit causes `SPINE-01` to drop 9000B frames.',
          isCorrect: false,
          feedback:
            'Disproved: `SPINE-01` interfaces are already at `MTU 9216 bytes`; the drop happens at `LEAF-101` egress.'
        },
        {
          id: 'ev299-h3',
          label: 'ESXi vSAN requires `suppress-arp` disabled to pass jumbo frames.',
          isCorrect: false,
          feedback:
            'Disproved: ARP suppression only handles control-plane ARP replies and has zero effect on IP payload MTU.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev299-a1',
            label: 'Enable IP fragmentation on the VXLAN tunnel across `LEAF-101` to split 9054B packets into two frames.',
            isSafe: false,
            feedback:
              'Destructive for vSAN: VXLAN outer fragmentation destroys storage throughput and violates RFC 7348 / NX-OS hardware forwarding norms.'
          },
          {
            id: 'ev299-a2',
            label: 'Increase `LEAF-101` `Eth1/49-50` (and verify `LEAF-102` uplinks) to `mtu 9216`, then confirm `ping ... packet-size 9054 df-bit` and vSAN VMkernel `vmkping -s 8972 -d` succeed.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: gives the underlay >54–68 bytes of headroom above 9000B inner payloads so VXLAN never drops or fragments jumbo frames.'
          },
          {
            id: 'ev299-a3',
            label: 'Set `mtu 9000` on `LEAF-101` server ports to match the uplinks.',
            isSafe: false,
            feedback:
              'Wrong direction: an inner 9000B packet still becomes >9050B after VXLAN encapsulation and drops on a 9000B uplink.'
          }
        ],
        preconditions: [
          'Check `LEAF-102` uplinks too so both racks have uniform `mtu 9216`.',
          'Schedule during a brief OSPF change window if changing uplink MTU bounces OSPF adjacency.'
        ],
        riskWarning:
          'Raising uplink interface MTU on NX-OS triggers an OSPF adjacency reset on `Eth1/49-50`; apply one uplink at a time to preserve traffic via the alternate Spine.',
        fixCommands:
          '! Stagger Eth1/49 then Eth1/50:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/49\n' +
          '  mtu 9216\n' +
          'end\n' +
          '! Verify Eth1/49 OSPF FULL, then repeat on Eth1/50',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/49-50\n' +
          '  mtu 9000\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# ping 10.255.1.2 source 10.255.1.1 packet-size 9054 df-bit\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss',
        preventionSummary:
          'Standardize all fabric underlay links at `mtu 9216` when tenant/vSAN hosts run `mtu 9000`, accounting for 50B–68B VXLAN/dot1q encapsulation overhead.'
      }
    },
    uk: {
      title: 'Реплікація сховища кластера vSAN втрачає великі пакети через VXLAN, тоді як ICMP 1500B проходить',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щойно розгорнутий розтягнутий кластер VMware vSAN між Rack-A (`LEAF-101`) і Rack-B (`LEAF-102`) чисто пінгується на керуванні (`1500` байт), але синхронізація сховища vSAN із 9000-байтними jumbo-кадрами повністю зривається.',
        reportedTopology:
          '`ESXi-VSAN-01` (VMkernel `mtu 9000`) -> `LEAF-101` (порт хоста `mtu 9216`, аплінк `Eth1/49` `mtu 9000`?!) <-> `SPINE-01` (`mtu 9216`) <-> `LEAF-102` -> `ESXi-VSAN-02`.',
        initialConstraints:
          'Не знижуйте MTU VMkernel vSAN ESXi нижче 9000; розрахуйте точний оверхед зовнішнього заголовка VXLAN і відновіть передачу jumbo без втрат.'
      },
      stage2Probes: [
        {
          id: 'ev299-p1',
          label: 'Виконати пінг underlay з `df-bit` (`9054` байт) та перевірити MTU аплінків на `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): внутрішній IP-пакет 9000B плюс 14B/18B L2 і 50B зовнішніх заголовків VXLAN/UDP/IPv4 перевищують обмеження `MTU 9000`, налаштоване на аплінках `Eth1/49-50` `LEAF-101`.'
        },
        {
          id: 'ev299-p2',
          label: 'Перевірити `system jumbomtu` і MTU даунлінку на `SPINE-01`',
          analysis:
            'Підтверджує, що `SPINE-01` уже пропускає `9216` байт, локалізуючи вузьке місце на аплінках `LEAF-101` із помилковим `mtu 9000`.'
        },
        {
          id: 'ev299-p3',
          label: 'Перевірити `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): стан NVE peer є `Up`, бо малі контрольні пакети та кадри 1500B не досягають межі 9000B.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev299-h1',
          label: 'Аплінки underlay `Eth1/49-50` на `LEAF-101` мають `mtu 9000`, що відкидає 9000B кадри vSAN після додавання 50–54+ байт інкапсуляції VXLAN.',
          feedback:
            'Підтверджено: `show interface` показує `MTU 9000 bytes` на аплінках `LEAF-101`, і пінг `9054` байт із `df-bit` одразу падає.'
        },
        {
          id: 'ev299-h2',
          label: 'Зовнішній біт DF у VXLAN змушує `SPINE-01` відкидати кадри 9000B.',
          feedback:
            'Спростовано: інтерфейси `SPINE-01` уже мають `MTU 9216 bytes`; втрата відбувається при виході з `LEAF-101`.'
        },
        {
          id: 'ev299-h3',
          label: 'Для проходження jumbo-кадрів vSAN ESXi потрібно вимкнути `suppress-arp`.',
          feedback:
            'Спростовано: придушення ARP стосується лише відповідей ARP у control-plane і не впливає на MTU корисного навантаження.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev299-a1',
            label: 'Увімкнути IP-фрагментацію тунелю VXLAN на `LEAF-101` для розбиття пакетів 9054B.',
            feedback:
              'Руйнівно для vSAN: зовнішня фрагментація VXLAN знищує продуктивність сховища та суперечить RFC 7348 і апаратній пересилці NX-OS.'
          },
          {
            id: 'ev299-a2',
            label: 'Збільшити MTU на `Eth1/49-50` `LEAF-101` (та перевірити аплінки `LEAF-102`) до `mtu 9216`, а потім підтвердити успіх `ping ... packet-size 9054 df-bit` і `vmkping -s 8972 -d`.',
            feedback:
              'Затверджене детерміноване виправлення: забезпечує запас понад 54–68 байт для інкапсуляції VXLAN поверх 9000B корисного навантаження.'
          },
          {
            id: 'ev299-a3',
            label: 'Встановити `mtu 9000` на серверних портах `LEAF-101` відповідно до аплінків.',
            feedback:
              'Хибний напрям: внутрішній пакет 9000B усе одно стане >9050B після інкапсуляції VXLAN і впаде на аплінку 9000B.'
          }
        ],
        preconditions: [
          'Перевірте також аплінки `LEAF-102`, щоб обидві стійки мали однаковий `mtu 9216`.',
          'Застосовуйте поетапно по одному аплінку, щоб не втратити звʼязність під час переініціалізації OSPF.'
        ],
        riskWarning:
          'Підвищення MTU на інтерфейсах NX-OS скине сусідство OSPF на `Eth1/49-50`; виконуйте зміну по одному аплінку за раз, утримуючи трафік через інший Spine.',
        preventionSummary:
          'Стандартизуйте всі лінки underlay на `mtu 9216`, коли хости або vSAN працюють з `mtu 9000`, враховуючи 50–68 байт накладних витрат VXLAN.'
      }
    },
    pl: {
      title: 'Replikacja pamięci klastra vSAN gubi duże pakiety przez VXLAN, podczas gdy ICMP 1500B działa',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Nowo wdrożony rozproszony klaster VMware vSAN między Rack-A (`LEAF-101`) a Rack-B (`LEAF-102`) odpowiada na pingi zarządzania (`1500` bajtów), ale synchronizacja datastore vSAN z ramkami jumbo 9000 bajtów całkowicie zawodzi.',
        reportedTopology:
          '`ESXi-VSAN-01` (VMkernel `mtu 9000`) -> `LEAF-101` (port hosta `mtu 9216`, uplink `Eth1/49` `mtu 9000`?!) <-> `SPINE-01` (`mtu 9216`) <-> `LEAF-102` -> `ESXi-VSAN-02`.',
        initialConstraints:
          'Nie obniżaj MTU VMkernel vSAN ESXi poniżej 9000; oblicz dokładny narzut zewnętrznego nagłówka VXLAN i przywróć bezstratny transport jumbo.'
      },
      stage2Probes: [
        {
          id: 'ev299-p1',
          label: 'Uruchom ping underlay z `df-bit` (`9054` bajtów) i sprawdź MTU uplinków na `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): wewnętrzny pakiet IP 9000B plus 14B/18B L2 oraz 50B nagłówków VXLAN/UDP/IPv4 przekraczają limit `MTU 9000` ustawiony na uplinkach `Eth1/49-50` `LEAF-101`.'
        },
        {
          id: 'ev299-p2',
          label: 'Sprawdź `system jumbomtu` oraz MTU downlinku na `SPINE-01`',
          analysis:
            'Potwierdza, że `SPINE-01` obsługuje już `9216` bajtów, zawężając problem do uplinków `LEAF-101` błędnie ustawionych na `mtu 9000`.'
        },
        {
          id: 'ev299-p3',
          label: 'Sprawdź `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): relacja NVE peer jest `Up`, bo małe pakiety sterujące i ramki 1500B mieszczą się poniżej limitu 9000B.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev299-h1',
          label: 'Uplinki underlay `Eth1/49-50` na `LEAF-101` mają ustawione `mtu 9000`, przez co odrzucają ramki 9000B vSAN po dodaniu 50–54+ bajtów enkapsulacji VXLAN.',
          feedback:
            'Potwierdzone: `show interface` pokazuje `MTU 9000 bytes` na uplinkach `LEAF-101`, a ping `9054` bajtów z `df-bit` od razu kończy się błędem.'
        },
        {
          id: 'ev299-h2',
          label: 'Zewnętrzny bit DF w VXLAN powoduje odrzucanie ramek 9000B przez `SPINE-01`.',
          feedback:
            'Obalone: interfejsy `SPINE-01` mają już `MTU 9216 bytes`; pakiet jest odrzucany na wyjściu z `LEAF-101`.'
        },
        {
          id: 'ev299-h3',
          label: 'vSAN na ESXi wymaga wyłączenia `suppress-arp` dla ramek jumbo.',
          feedback:
            'Obalone: tłumienie ARP dotyczy wyłącznie odpowiedzi ARP w płaszczyźnie sterowania i nie wpływa na MTU danych.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev299-a1',
            label: 'Włącz fragmentację IP dla tunelu VXLAN na `LEAF-101`, aby dzielić pakiety 9054B.',
            feedback:
              'Destrukcyjne dla vSAN: zewnętrzna fragmentacja VXLAN niszczy wydajność macierzy i łamie zasady RFC 7348 oraz sprzętowego przekazywania NX-OS.'
          },
          {
            id: 'ev299-a2',
            label: 'Zwiększ MTU na `Eth1/49-50` `LEAF-101` (oraz zweryfikuj uplinki `LEAF-102`) do `mtu 9216`, a następnie potwierdź `ping ... packet-size 9054 df-bit` i `vmkping -s 8972 -d`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zapewnia zapas ponad 54–68 bajtów dla narzutu VXLAN powyżej ładunku 9000B.'
          },
          {
            id: 'ev299-a3',
            label: 'Ustaw `mtu 9000` na portach serwerowych `LEAF-101`, aby dopasować je do uplinków.',
            feedback:
              'Zły kierunek: wewnętrzny pakiet 9000B po enkapsulacji VXLAN nadal przekroczy 9050B i zostanie odrzucony na uplinku 9000B.'
          }
        ],
        preconditions: [
          'Zweryfikuj także uplinki `LEAF-102`, aby obie szafy miały jednolite `mtu 9216`.',
          'Wprowadzaj zmianę po jednym uplinku naraz, aby nie przerwać ruchu podczas resetu sąsiedztwa OSPF.'
        ],
        riskWarning:
          'Zmiana MTU na interfejsach NX-OS zresetuje sąsiedztwo OSPF na `Eth1/49-50`; wykonuj ją kolejno na pojedynczych uplinkach przy zachowaniu ruchu przez drugi Spine.',
        preventionSummary:
          'Standaryzuj wszystkie łącza underlay na `mtu 9216`, gdy hosty lub vSAN używają `mtu 9000`, uwzględniając 50–68 bajtów narzutu enkapsulacji VXLAN.'
      }
    }
  });

  // 300. VXLAN Encapsulation & MTU: Outer DF PMTUD blackhole
  addSim({
    id: 'evpn-sim-300',
    topicRef: 'cisco/evpn5d2b-dp-df-pmtud-blackholes',
    en: {
      title: 'DCI EVPN Backup Transfers Freeze After Handshake While ICMP Echo and SSH Work Normally',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Cross-site DR database replication over an EVPN VXLAN DCI tunnel between DC-1 (`BL-DC1`) and DC-2 (`BL-DC2`) establishes TCP sessions and completes SSH logins, then stalls completely during bulk SQL/TLS payload transfers.',
        reportedTopology:
          '`SQL-PRIM` (MTU 1500) -> `BL-DC1` (`Lo1` `10.255.1.201`) ==[ Dark-Fiber WAN Router `RTR-WAN` (MTU 1500, ICMP Unreachables blocked) ]==> `BL-DC2` (`Lo1` `10.255.1.202`) -> `SQL-DR`.',
        initialConstraints:
          'You cannot raise the leased `RTR-WAN` carrier circuit MTU above 1500 bytes today; restore bulk TCP replication cleanly without breaking other DCIs.'
      },
      stage2Probes: [
        {
          id: 'ev300-p1',
          label: 'Run `df-bit` underlay ping across the WAN between `BL-DC1` and `BL-DC2` at 1500B and 1450B',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ping 10.255.1.202 source 10.255.1.201 packet-size 1500 df-bit\nping 10.255.1.202 source 10.255.1.201 packet-size 1450 df-bit',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-DC1# ping 10.255.1.202 source 10.255.1.201 packet-size 1500 df-bit\n' +
            '..... (100% packet loss)\n' +
            'BL-DC1# ping 10.255.1.202 source 10.255.1.201 packet-size 1450 df-bit\n' +
            '!!!!! (5/5 received)',
          analysis:
            'High-signal isolation (+2 min MTTR): The WAN circuit caps underlay MTU at 1500B and drops oversized VXLAN frames silently (DF bit set on outer IPv4 header + blocked ICMP Fragmentation Needed). A 1500B inner packet becomes 1550B+ after VXLAN encapsulation, creating a classic PMTUD blackhole.'
        },
        {
          id: 'ev300-p2',
          label: 'Check TCP MSS clamping and `ip mtu` settings on DCI SVI/interfaces of `BL-DC1`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Vlan500\nshow running-config interface Ethernet1/48',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-DC1# show running-config interface Vlan500\n' +
            'interface Vlan500\n' +
            '  vrf member PROD-DB\n' +
            '  ip address 10.80.5.1/24\n' +
            '  ! no ip tcp adjust-mss 1360 configured',
          analysis:
            'Confirms endpoints negotiate standard 1460B MSS (`1500B` IP packets), which grow to 1550B+ in VXLAN and die silently at `RTR-WAN`.'
        },
        {
          id: 'ev300-p3',
          label: 'Inspect `show bgp l2vpn evpn` Type-5 routes on `BL-DC2`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn vrf PROD-DB',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-DC2# show bgp l2vpn evpn vrf PROD-DB\n' +
            '10.80.5.0/24 best via 10.255.1.201',
          analysis:
            'Low-signal detour (+5 min MTTR): Control-plane reachability and small TCP handshake packets already succeed; the issue is strictly outer-encap payload size exceeding 1500B.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev300-h1',
          label: 'VXLAN outer DF encapsulation pushes 1500B inner SQL payloads over the 1500B `RTR-WAN` circuit while blocked ICMP Type 3 Code 4 prevents PMTUD.',
          isCorrect: true,
          feedback:
            'Confirmed: `1500` `df-bit` underlay ping suffers 100% loss while `1450` `df-bit` passes 5/5.'
        },
        {
          id: 'ev300-h2',
          label: 'EVPN Type-2 routes for `SQL-DR` are missing on `BL-DC1`.',
          isCorrect: false,
          feedback:
            'Disproved: TCP handshakes and SSH sessions complete cleanly between `SQL-PRIM` and `SQL-DR`.'
        },
        {
          id: 'ev300-h3',
          label: 'Asymmetric routing across dual Border Leafs drops bulk SQL packets.',
          isCorrect: false,
          feedback:
            'Disproved: SSH works persistently over the exact same routed path; only >1450B outer frames fail.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev300-a1',
            label: 'Disable TCP SYN checks on the firewall and clear BGP EVPN on `BL-DC1`.',
            isSafe: false,
            feedback:
              'Ineffective and disruptive: resets active DCI control plane while doing nothing about the 1500B WAN MTU ceiling.'
          },
          {
            id: 'ev300-a2',
            label: 'Apply `ip tcp adjust-mss 1360` on the tenant DCI/SVI interfaces (`Vlan500` on `BL-DC1`/`BL-DC2`) as immediate TCP mitigation (or lower host/WAN interface MTU if UDP replication is used), and schedule carrier WAN MTU expansion to >=1600B.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: caps TCP segment payloads below the 1500B VXLAN-encapsulated ceiling immediately while keeping the carrier WAN intact.'
          },
          {
            id: 'ev300-a3',
            label: 'Configure `mtu 9216` on `BL-DC1` `Eth1/48` facing `RTR-WAN` without changing `RTR-WAN`.',
            isSafe: false,
            feedback:
              'Futile: `RTR-WAN` still enforces 1500B and silently drops oversized outer frames.'
          }
        ],
        preconditions: [
          'Verify whether SQL/DR replication uses TCP exclusively (MSS clamping works) or also large UDP datagrams (host MTU 1400 required until WAN MTU expands).',
          'Apply matching MSS clamping symmetrically on both `BL-DC1` and `BL-DC2`.'
        ],
        riskWarning:
          'TCP MSS adjustment applies only to newly established TCP sessions; existing stalled SQL connections must be reset/re-established to pick up `MSS=1360`.',
        fixCommands:
          '! On BL-DC1 and BL-DC2:\n' +
          'configure terminal\n' +
          ' interface Vlan500\n' +
          '  ip tcp adjust-mss 1360\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan500\n' +
          '  no ip tcp adjust-mss 1360\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BL-DC1# show ip interface Vlan500 | include MSS\n' +
          '  TCP MSS adjustment is enabled, value 1360 bytes\n' +
          '# New SQL replication session negotiates MSS 1360 and transfers bulk data cleanly.',
        preventionSummary:
          'Never terminate VXLAN across a 1500B WAN without either raising WAN MTU >=1600B/9216B, permitting ICMP Type 3 Code 4 for PMTUD, or enforcing `ip tcp adjust-mss 1360`.'
      }
    },
    uk: {
      title: 'Реплікація резервних копій через DCI EVPN зависає після рукостискання, тоді як ICMP Echo та SSH працюють нормально',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Міжсайтова реплікація БД аварійного відновлення через тунель EVPN VXLAN DCI між DC-1 (`BL-DC1`) та DC-2 (`BL-DC2`) встановлює TCP-сесії й проходить логін SSH, але повністю зупиняється під час масової передачі даних SQL/TLS.',
        reportedTopology:
          '`SQL-PRIM` (MTU 1500) -> `BL-DC1` (`Lo1` `10.255.1.201`) ==[ WAN-маршрутизатор `RTR-WAN` (MTU 1500, ICMP Unreachable заблоковано) ]==> `BL-DC2` (`Lo1` `10.255.1.202`) -> `SQL-DR`.',
        initialConstraints:
          'Сьогодні неможливо підняти MTU орендованого каналу `RTR-WAN` вище 1500 байт; відновіть масову реплікацію TCP без порушення інших сервісів DCI.'
      },
      stage2Probes: [
        {
          id: 'ev300-p1',
          label: 'Виконати пінг underlay із `df-bit` через WAN між `BL-DC1` і `BL-DC2` на 1500B і 1450B',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): канал WAN обмежує MTU underlay до 1500B і тихо відкидає більші кадри VXLAN (біт DF на зовнішньому заголовку + заблоковані ICMP Fragmentation Needed). Внутрішній пакет 1500B після інкапсуляції VXLAN зростає до 1550B+, утворюючи чорну діру PMTUD.'
        },
        {
          id: 'ev300-p2',
          label: 'Перевірити обмеження TCP MSS і `ip mtu` на SVI/інтерфейсах DCI `BL-DC1`',
          analysis:
            'Підтверджує, що кінцеві хости узгоджують стандартний MSS 1460B (IP-пакети 1500B), які в VXLAN досягають 1550B+ і губляться на `RTR-WAN`.'
        },
        {
          id: 'ev300-p3',
          label: 'Перевірити маршрути EVPN Type-5 у `show bgp l2vpn evpn` на `BL-DC2`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): досяжність у control-plane і малі пакети рукостискання TCP уже працюють; проблема виключно в розмірі зовнішніх пакетів понад 1500B.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev300-h1',
          label: 'Зовнішня інкапсуляція VXLAN із DF перевищує 1500B каналу `RTR-WAN` для пакетів SQL, а блокування ICMP Type 3 Code 4 унеможливлює PMTUD.',
          feedback:
            'Підтверджено: пінг underlay `1500` з `df-bit` має 100% втрат, тоді як `1450` з `df-bit` проходить 5/5.'
        },
        {
          id: 'ev300-h2',
          label: 'На `BL-DC1` відсутні маршрути EVPN Type-2 для `SQL-DR`.',
          feedback:
            'Спростовано: рукостискання TCP та сесії SSH між `SQL-PRIM` і `SQL-DR` завершуються успішно.'
        },
        {
          id: 'ev300-h3',
          label: 'Асиметрична маршрутизація через пару Border Leaf відкидає масові пакети SQL.',
          feedback:
            'Спростовано: SSH стабільно працює тим самим шляхом; відкидаються лише кадри >1450B.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev300-a1',
            label: 'Вимкнути перевірку TCP SYN на брандмауері й скинути BGP EVPN на `BL-DC1`.',
            feedback:
              'Неефективно й шкідливо: перериває активний control-plane DCI, не усуваючи обмеження MTU 1500B у WAN.'
          },
          {
            id: 'ev300-a2',
            label: 'Налаштувати `ip tcp adjust-mss 1360` на SVI/інтерфейсах DCI (`Vlan500` на `BL-DC1`/`BL-DC2`) як негайне виправлення для TCP (або зменшити MTU хостів для UDP) і запланувати розширення WAN MTU до >=1600B.',
            feedback:
              'Затверджене детерміноване виправлення: обмежує сегменти TCP нижче межі 1500B з урахуванням інкапсуляції VXLAN без змін на маршрутизаторі оператора.'
          },
          {
            id: 'ev300-a3',
            label: 'Встановити `mtu 9216` на `Eth1/48` `BL-DC1` у бік `RTR-WAN` без змін на `RTR-WAN`.',
            feedback:
              'Безрезультатно: `RTR-WAN` усе одно має ліміт 1500B і тихо відкидатиме великі зовнішні кадри.'
          }
        ],
        preconditions: [
          'Перевірте, чи реплікація SQL/DR використовує лише TCP (де працює MSS clamping) чи також великі UDP-дейтаграми.',
          'Застосуйте симетричне обмеження MSS на обох сайтах — `BL-DC1` і `BL-DC2`.'
        ],
        riskWarning:
          'Коригування TCP MSS діє лише на нові TCP-сесії; завислі зʼєднання SQL потрібно перезапустити для узгодження `MSS=1360`.',
        preventionSummary:
          'Не пропускайте VXLAN через 1500B WAN без збільшення WAN MTU >=1600B/9216B, дозволу ICMP Type 3 Code 4 для PMTUD або примусового `ip tcp adjust-mss 1360`.'
      }
    },
    pl: {
      title: 'Transfery kopii zapasowych przez DCI EVPN zamierają po uzgodnieniu sesji, gdy ICMP i SSH działają normalnie',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Międzyośrodkowa replikacja bazy DR przez tunel EVPN VXLAN DCI między DC-1 (`BL-DC1`) a DC-2 (`BL-DC2`) zestawia sesje TCP i loguje się po SSH, po czym całkowicie staje podczas masowego transferu danych SQL/TLS.',
        reportedTopology:
          '`SQL-PRIM` (MTU 1500) -> `BL-DC1` (`Lo1` `10.255.1.201`) ==[ Router WAN `RTR-WAN` (MTU 1500, zablokowane ICMP Unreachable) ]==> `BL-DC2` (`Lo1` `10.255.1.202`) -> `SQL-DR`.',
        initialConstraints:
          'Dziś nie można podnieść MTU dzierżawionego łącza `RTR-WAN` powyżej 1500 bajtów; przywróć masową replikację TCP bez zakłócania innych usług DCI.'
      },
      stage2Probes: [
        {
          id: 'ev300-p1',
          label: 'Uruchom ping underlay z `df-bit` przez WAN między `BL-DC1` a `BL-DC2` dla 1500B i 1450B',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): łącze WAN ogranicza MTU underlay do 1500B i cicho odrzuca większe ramki VXLAN (bit DF w nagłówku zewnętrznym + zablokowane komunikaty ICMP Fragmentation Needed). Wewnętrzny pakiet 1500B rośnie po enkapsulacji VXLAN do 1550B+, tworząc czarną dziurę PMTUD.'
        },
        {
          id: 'ev300-p2',
          label: 'Sprawdź ograniczanie TCP MSS i `ip mtu` na interfejsach SVI DCI przełącznika `BL-DC1`',
          analysis:
            'Potwierdza, że hosty negocjują standardowe MSS 1460B (pakiety IP 1500B), które w VXLAN osiągają 1550B+ i giną na `RTR-WAN`.'
        },
        {
          id: 'ev300-p3',
          label: 'Sprawdź trasy EVPN Type-5 w `show bgp l2vpn evpn` na `BL-DC2`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania i małe pakiety handshake TCP już działają; usterka dotyczy wyłącznie rozmiaru pakietów zewnętrznych powyżej 1500B.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev300-h1',
          label: 'Zewnętrzna enkapsulacja VXLAN z bitem DF przekracza limit 1500B łącza `RTR-WAN` dla pakietów SQL, a blokada ICMP Type 3 Code 4 uniemożliwia PMTUD.',
          feedback:
            'Potwierdzone: ping underlay `1500` z `df-bit` ma 100% strat, natomiast `1450` z `df-bit` przechodzi 5/5.'
        },
        {
          id: 'ev300-h2',
          label: 'Na `BL-DC1` brakuje tras EVPN Type-2 dla `SQL-DR`.',
          feedback:
            'Obalone: uzgodnienia TCP i sesje SSH między `SQL-PRIM` a `SQL-DR` działają bez zakłóceń.'
        },
        {
          id: 'ev300-h3',
          label: 'Asymetryczny routing przez parę Border Leaf odrzuca masowe pakiety SQL.',
          feedback:
            'Obalone: SSH działa stabilnie dokładnie tą samą ścieżką; odrzucane są wyłącznie ramki >1450B.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev300-a1',
            label: 'Wyłącz inspekcję TCP SYN na zaporze i zresetuj BGP EVPN na `BL-DC1`.',
            feedback:
              'Nieskuteczne i szkodliwe: przerywa aktywną płaszczyznę sterowania DCI i nie usuwa limitu MTU 1500B na WAN.'
          },
          {
            id: 'ev300-a2',
            label: 'Zastosuj `ip tcp adjust-mss 1360` na interfejsach SVI DCI (`Vlan500` na `BL-DC1`/`BL-DC2`) jako natychmiastowe obejście dla TCP (lub obniż MTU hostów dla UDP) i zaplanuj podniesienie MTU WAN do >=1600B.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast utrzymuje segmenty TCP poniżej limitu 1500B z narzutem VXLAN bez ingerencji w router operatora.'
          },
          {
            id: 'ev300-a3',
            label: 'Ustaw `mtu 9216` na `Eth1/48` `BL-DC1` w stronę `RTR-WAN` bez zmian na `RTR-WAN`.',
            feedback:
              'Bezcelowe: `RTR-WAN` nadal wymusza 1500B i cicho odrzuci większe ramki zewnętrzne.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy replikacja SQL/DR używa wyłącznie TCP (gdzie działa MSS clamping), czy także dużych datagramów UDP.',
          'Wdróż symetryczne ograniczanie MSS na obu stronach — `BL-DC1` i `BL-DC2`.'
        ],
        riskWarning:
          'Korekta TCP MSS działa wyłącznie dla nowo nawiązanych sesji TCP; zawieszone połączenia SQL należy zrestartować, aby przyjęły `MSS=1360`.',
        preventionSummary:
          'Nigdy nie kieruj VXLAN przez łącze WAN 1500B bez podniesienia MTU WAN >=1600B/9216B, odblokowania ICMP Type 3 Code 4 dla PMTUD lub wdrożenia `ip tcp adjust-mss 1360`.'
      }
    }
  });

  // 301. VXLAN Encapsulation & MTU: UDP source-port ECMP polarization
  addSim({
    id: 'evpn-sim-301',
    topicRef: 'cisco/evpn5d2b-dp-udp-entropy-port',
    en: {
      title: 'All Backup Traffic Between Two Pods Saturates One 25G Spine Link While Three Sibling Uplinks Sit Idle',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Every night at 23:00, 18 parallel backup streams between Pod-A (`LEAF-101`) and the backup vault (`LEAF-201`) saturate `Eth1/49` (`SPINE-01`) at 100% with tail drops, while `Eth1/50-52` (`SPINE-02..04`) remain under 2% utilization.',
        reportedTopology:
          '`BKUP-SRC-01..18` (20+ TCP ports, same VTEP pair) -> `LEAF-101` (4x25G ECMP to `SPINE-01..04`) -> `LEAF-201` -> `VAULT-01`.',
        initialConstraints:
          'Do not shut down `Eth1/49`; explain why 18 distinct TCP 5-tuples all hash to a single Spine path and rebalance across all 4 Spines.'
      },
      stage2Probes: [
        {
          id: 'ev301-p1',
          label: 'Inspect `show interface Eth1/49-52` load, `show ip load-sharing`, and VXLAN UDP hashing config on `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/49-52 | include Ethernet|rate\nshow running-config | include load-sharing|port-channel load-balance',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show interface Ethernet1/49-52 | include Ethernet|rate\n' +
            'Eth1/49: 5 minute output rate 24890120000 bits/sec\n' +
            'Eth1/50: 5 minute output rate 120400000 bits/sec\n' +
            'Eth1/51: 5 minute output rate 118900000 bits/sec\n' +
            'Eth1/52: 5 minute output rate 122100000 bits/sec\n' +
            'LEAF-101# show running-config | include load-sharing|load-balance\n' +
            'ip load-sharing address source-destination universal-id 1',
          analysis:
            'High-signal isolation (+2 min MTTR): `ip load-sharing address source-destination` hashes only outer IP (`Lo1` -> `Lo1`) instead of L4 UDP ports! Because all VXLAN packets share the same outer `(10.255.1.1, 10.255.1.21)` IP pair and destination UDP `4789`, all 18 inner TCP flows polarize onto one Spine.'
        },
        {
          id: 'ev301-p2',
          label: 'Check OSPF ECMP route table for `10.255.1.21/32` on `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route 10.255.1.21',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route 10.255.1.21\n' +
            '10.255.1.21/32, ubest/mbest: 4/0\n' +
            '    *via 10.254.0.0, Eth1/49\n' +
            '    *via 10.254.0.2, Eth1/50\n' +
            '    *via 10.254.0.4, Eth1/51\n' +
            '    *via 10.254.0.6, Eth1/52',
          analysis:
            'Confirms all 4 ECMP next-hops are installed in the RIB/FIB; the bottleneck is purely the ECMP hash key selection.'
        },
        {
          id: 'ev301-p3',
          label: 'Inspect `show hardware internal forwarding` or `show bgp l2vpn evpn` on `SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show bgp l2vpn evpn summary\n' +
            'All leaf sessions Established',
          analysis:
            'Low-signal detour (+5 min MTTR): EVPN control plane is balanced and healthy; data-plane ECMP polarization happens inside the ingress VTEP ASIC hash.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev301-h1',
          label: 'Global ECMP hashing on `LEAF-101` is set to `source-destination` (outer IP only), ignoring the VXLAN outer UDP source port entropy and pinning all VTEP-to-VTEP flows onto `Eth1/49`.',
          isCorrect: true,
          feedback:
            'Confirmed: `ip load-sharing address source-destination` omits L4 port hashing (`source-destination port`), collapsing VXLAN entropy.'
        },
        {
          id: 'ev301-h2',
          label: 'OSPF on `LEAF-101` has `maximum-paths 1`, forcing all packets onto `SPINE-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route 10.255.1.21` shows 4 active ECMP paths (`ubest/mbest: 4/0`).'
        },
        {
          id: 'ev301-h3',
          label: 'VXLAN destination port 4789 is blocked by an ACL on `SPINE-02..04`.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/50-52` pass ~120 Mbps of background flows normally and carry zero ACL drops.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev301-a1',
            label: 'Change `LEAF-101` OSPF `maximum-paths` to 2 to reduce hash collisions.',
            isSafe: false,
            feedback:
              'Counterproductive: cuts total Spine capacity in half while leaving IP-only hashing polarized.'
          },
          {
            id: 'ev301-a2',
            label: 'Update `ip load-sharing address source-destination port` (with unique per-device `universal-id` / `rotate`) across `LEAF-101`, `LEAF-201`, and `SPINE-01..04`, then verify balanced 4-way load across `Eth1/49-52`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: includes the VXLAN outer UDP source port (entropy derived from inner 5-tuple) in ECMP hashing so all 18 backup streams fan out evenly across the 4 Spines.'
          },
          {
            id: 'ev301-a3',
            label: 'Manually assign static routes per backup IP via different Spines.',
            isSafe: false,
            feedback:
              'Unscalable and breaks VXLAN overlay forwarding since traffic encapsulates to the remote VTEP `/32`, not the backup server IP.'
          }
        ],
        preconditions: [
          'Verify whether `SPINE-01..04` also use `source-destination` only (which would polarize Spine->Leaf return hashing) and standardize `source-destination port` across every Spine and Leaf with distinct `rotate` / `universal-id` values.',
          'Apply during a low-traffic window because updating global load-sharing re-hashes active flows briefly.'
        ],
        riskWarning:
          'Changing `ip load-sharing` globally triggers an instantaneous ECMP re-hash across active flows (minor packet reordering possible during transition).',
        fixCommands:
          'configure terminal\n' +
          ' ip load-sharing address source-destination port universal-id 11\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' ip load-sharing address source-destination universal-id 1\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show interface Ethernet1/49-52 | include Ethernet|rate\n' +
          'Eth1/49: 5 minute output rate 6310000000 bits/sec\n' +
          'Eth1/50: 5 minute output rate 6240000000 bits/sec\n' +
          'Eth1/51: 5 minute output rate 6190000000 bits/sec\n' +
          'Eth1/52: 5 minute output rate 6410000000 bits/sec',
        preventionSummary:
          'Mandate L3+L4 (`source-destination port`) ECMP hashing with distinct per-tier hash seeds (`universal-id`/`rotate`) on all Nexus VXLAN Leafs and Spines.'
      }
    },
    uk: {
      title: 'Увесь трафік резервного копіювання між двома подами перевантажує один 25G лінк Spine, коли три сусідні аплінки простоюють',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щоночі о 23:00 18 паралельних потоків резервного копіювання між Pod-A (`LEAF-101`) і сховищем (`LEAF-201`) завантажують `Eth1/49` (`SPINE-01`) на 100% із відкиданнями у черзі, тоді як `Eth1/50-52` (`SPINE-02..04`) завантажені менш ніж на 2%.',
        reportedTopology:
          '`BKUP-SRC-01..18` (20+ портів TCP, одна пара VTEP) -> `LEAF-101` (4x25G ECMP до `SPINE-01..04`) -> `LEAF-201` -> `VAULT-01`.',
        initialConstraints:
          'Не вимикайте `Eth1/49`; поясніть, чому 18 різних 5-кортежів TCP хешуються на один шлях Spine, і збалансуйте навантаження між усіма 4 Spine.'
      },
      stage2Probes: [
        {
          id: 'ev301-p1',
          label: 'Перевірити завантаження `Eth1/49-52`, `show ip load-sharing` і хешування UDP VXLAN на `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ip load-sharing address source-destination` хешує лише зовнішні IP (`Lo1` -> `Lo1`) без урахування портів L4 UDP! Оскільки всі пакети VXLAN мають однакову зовнішню пару IP `(10.255.1.1, 10.255.1.21)` і порт призначення UDP `4789`, усі 18 внутрішніх потоків TCP поляризуються на одному Spine.'
        },
        {
          id: 'ev301-p2',
          label: 'Перевірити таблицю маршрутизації OSPF ECMP для `10.255.1.21/32` на `LEAF-101`',
          analysis:
            'Підтверджує, що всі 4 next-hop ECMP встановлені в RIB/FIB; вузьким місцем є виключно вибір ключів хешування ECMP.'
        },
        {
          id: 'ev301-p3',
          label: 'Перевірити `show bgp l2vpn evpn summary` на `SPINE-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): control-plane EVPN збалансований і справний; поляризація ECMP відбувається в ASIC вхідного VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev301-h1',
          label: 'Глобальне хешування ECMP на `LEAF-101` налаштовано на `source-destination` (лише зовнішні IP), ігноруючи ентропію вихідного порту UDP VXLAN та привʼязуючи всі потоки між VTEP до `Eth1/49`.',
          feedback:
            'Підтверджено: `ip load-sharing address source-destination` не включає хешування портів L4 (`source-destination port`), знищуючи ентропію VXLAN.'
        },
        {
          id: 'ev301-h2',
          label: 'OSPF на `LEAF-101` має `maximum-paths 1`, спрямовуючи весь трафік на `SPINE-01`.',
          feedback:
            'Спростовано: `show ip route 10.255.1.21` показує 4 активні шляхи ECMP (`ubest/mbest: 4/0`).'
        },
        {
          id: 'ev301-h3',
          label: 'Порт призначення VXLAN 4789 заблоковано ACL на `SPINE-02..04`.',
          feedback:
            'Спростовано: `Eth1/50-52` нормально пропускають ~120 Мбіт/с фонового трафіку без жодних відкидань ACL.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev301-a1',
            label: 'Зменшити `maximum-paths` OSPF на `LEAF-101` до 2, щоб зменшити колізії хешування.',
            feedback:
              'Контрпродуктивно: вдвічі зменшує загальну ємність Spine, залишаючи поляризацію хешування лише за IP.'
          },
          {
            id: 'ev301-a2',
            label: 'Увімкнути `ip load-sharing address source-destination port` (з унікальним `universal-id` / `rotate`) на `LEAF-101`, `LEAF-201` і `SPINE-01..04`, а потім перевірити баланс по `Eth1/49-52`.',
            feedback:
              'Затверджене детерміноване виправлення: додає зовнішній вихідний порт UDP VXLAN (ентропію внутрішнього 5-кортежу) до хешу ECMP, рівномірно розподіляючи 18 потоків по 4 Spine.'
          },
          {
            id: 'ev301-a3',
            label: 'Прописати статичні маршрути для кожного сервера бекапу через різні Spine.',
            feedback:
              'Не масштабується і не працює для VXLAN, бо інкапсуляція йде на `/32` віддаленого VTEP, а не на IP сервера.'
          }
        ],
        preconditions: [
          'Перевірте також `SPINE-01..04` і стандартизуйте `source-destination port` із різними значеннями `universal-id`/`rotate` на кожному рівні.',
          'Застосовуйте в малонавантажене вікно, оскільки зміна глобального балансування короткочасно перехешує активні потоки.'
        ],
        riskWarning:
          'Глобальна зміна `ip load-sharing` миттєво перехешує активні потоки ECMP (можлива короткочасна перестановка порядку пакетів).',
        preventionSummary:
          'Обовʼязково використовуйте L3+L4 (`source-destination port`) хешування ECMP із різними `universal-id`/`rotate` на всіх VXLAN Leaf та Spine.'
      }
    },
    pl: {
      title: 'Cały ruch backupu między dwoma podami wysyca jedno łącze 25G Spine, gdy trzy sąsiednie uplinki są bezczynne',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Każdej nocy o 23:00 18 równoległych strumieni kopii zapasowych między Pod-A (`LEAF-101`) a magazynem (`LEAF-201`) wysyca `Eth1/49` (`SPINE-01`) w 100% z odrzuceniami w kolejkach, podczas gdy `Eth1/50-52` (`SPINE-02..04`) mają poniżej 2% obciążenia.',
        reportedTopology:
          '`BKUP-SRC-01..18` (20+ portów TCP, ta sama para VTEP) -> `LEAF-101` (4x25G ECMP do `SPINE-01..04`) -> `LEAF-201` -> `VAULT-01`.',
        initialConstraints:
          'Nie wyłączaj `Eth1/49`; wyjaśnij, dlaczego 18 różnych 5-krotek TCP haszuje na jedną ścieżkę Spine i zrównoważ ruch na wszystkie 4 przełączniki Spine.'
      },
      stage2Probes: [
        {
          id: 'ev301-p1',
          label: 'Sprawdź obciążenie `Eth1/49-52`, `show ip load-sharing` i haszowanie UDP VXLAN na `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ip load-sharing address source-destination` haszuje wyłącznie zewnętrzne adresy IP (`Lo1` -> `Lo1`) zamiast portów L4 UDP! Ponieważ wszystkie pakiety VXLAN współdzielą zewnętrzną parę IP `(10.255.1.1, 10.255.1.21)` i port docelowy UDP `4789`, wszystkie 18 przepływów TCP polaryzuje na jednym Spine.'
        },
        {
          id: 'ev301-p2',
          label: 'Sprawdź tablicę routingu OSPF ECMP dla `10.255.1.21/32` na `LEAF-101`',
          analysis:
            'Potwierdza, że wszystkie 4 next-hopy ECMP są obecne w RIB/FIB; wąskim gardłem jest wyłącznie dobór klucza haszowania ECMP.'
        },
        {
          id: 'ev301-p3',
          label: 'Sprawdź `show bgp l2vpn evpn summary` na `SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania EVPN jest zrównoważona i zdrowa; polaryzacja ECMP zachodzi w układzie ASIC wejściowego VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev301-h1',
          label: 'Globalne haszowanie ECMP na `LEAF-101` ustawiono na `source-destination` (tylko zewnętrzne IP), ignorując entropię źródłowego portu UDP VXLAN i przypinając wszystkie przepływy VTEP-VTEP do `Eth1/49`.',
          feedback:
            'Potwierdzone: `ip load-sharing address source-destination` pomija porty L4 (`source-destination port`), niwelując entropię VXLAN.'
        },
        {
          id: 'ev301-h2',
          label: 'OSPF na `LEAF-101` ma `maximum-paths 1`, kierując cały ruch na `SPINE-01`.',
          feedback:
            'Obalone: `show ip route 10.255.1.21` wykazuje 4 aktywne ścieżki ECMP (`ubest/mbest: 4/0`).'
        },
        {
          id: 'ev301-h3',
          label: 'Port docelowy VXLAN 4789 jest blokowany przez ACL na `SPINE-02..04`.',
          feedback:
            'Obalone: `Eth1/50-52` przenoszą normalnie ~120 Mb/s ruchu tła bez żadnych odrzuceń ACL.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev301-a1',
            label: 'Zmniejsz `maximum-paths` OSPF na `LEAF-101` do 2, aby ograniczyć kolizje haszowania.',
            feedback:
              'Przynosi odwrotny skutek: zmniejsza przepustowość Spine o połowę przy zachowaniu polaryzacji po samym IP.'
          },
          {
            id: 'ev301-a2',
            label: 'Ustaw `ip load-sharing address source-destination port` (z unikalnym `universal-id` / `rotate`) na `LEAF-101`, `LEAF-201` i `SPINE-01..04`, a następnie zweryfikuj rozkład na `Eth1/49-52`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uwzględnia zewnętrzny port źródłowy UDP VXLAN (entropię z wewnętrznej 5-krotki) w haszu ECMP, rozkładając 18 strumieni na wszystkie 4 Spine.'
          },
          {
            id: 'ev301-a3',
            label: 'Utwórz statyczne trasy dla poszczególnych serwerów backupu przez różne Spine.',
            feedback:
              'Nieskalowalne i błędne dla VXLAN, ponieważ ruch enkapsuluje się do `/32` zdalnego VTEP, a nie do IP serwera.'
          }
        ],
        preconditions: [
          'Zweryfikuj również `SPINE-01..04` i ujednolić `source-destination port` z różnymi wartościami `universal-id`/`rotate` na każdej warstwie.',
          'Wdróż w oknie niskiego obciążenia, ponieważ zmiana globalnego haszowania na chwilę przehaszuje aktywne przepływy.'
        ],
        riskWarning:
          'Globalna zmiana `ip load-sharing` natychmiast przehaszuje aktywne sesje ECMP (możliwe krótkotrwałe przestawienie kolejności pakietów).',
        preventionSummary:
          'Wymagaj haszowania ECMP L3+L4 (`source-destination port`) z odrębnymi ziarnami (`universal-id`/`rotate`) na wszystkich przełącznikach Nexus VXLAN Leaf i Spine.'
      }
    }
  });

  // 302. VXLAN Encapsulation & MTU: Double-encap SD-WAN-over-EVPN MTU exceed
  addSim({
    id: 'evpn-sim-302',
    topicRef: 'cisco/evpn5d2b-dp-exact-mtu-overhead',
    en: {
      title: 'Branch SD-WAN Appliances Hosted Inside Virtualized DC Lose IPSec Tunnel Stability for Large Web Apps',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Two virtual Cisco Catalyst 8000V SD-WAN edge routers deployed on ESXi hosts in `LEAF-201` establish BFD/IPSec tunnels to remote plants, yet large HTTPS ERP payloads from branches time out while BFD keepalives stay green.',
        reportedTopology:
          '`Branch-C8000V` ==[ IPSec+GRE/SD-WAN over WAN (1500B circuit) ]==> `BL-DC1` -> `EVPN VXLAN` (`LEAF-201` VM NIC, `mtu 1500`?!) -> `VM-C8000V`.',
        initialConstraints:
          'Do not disable IPSec encryption on SD-WAN branches; account for double encapsulation (SD-WAN IPSec + VXLAN EVPN) and fix the fabric/virtual switch drop.'
      },
      stage2Probes: [
        {
          id: 'ev302-p1',
          label: 'Inspect `show interface` MTU on `LEAF-201` port facing `VM-C8000V` and ESXi vSwitch/dVS uplink MTU',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/14 | include Ethernet|MTU|Jumbo|Giants\nshow interface Ethernet1/49 | include Ethernet|MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show interface Ethernet1/14 | include Ethernet|MTU|Jumbo|Giants\n' +
            'Ethernet1/14 is up\n' +
            '  MTU 1500 bytes, BW 25000000 Kbit\n' +
            '  0 jumbo packets  48912 giants\n' +
            'LEAF-201# show interface Ethernet1/49 | include Ethernet|MTU\n' +
            '  MTU 9216 bytes',
          analysis:
            'High-signal isolation (+2 min MTTR): `VM-C8000V` receives 1500B branch packets wrapped in IPSec/SD-WAN (`~1560B`) or sends inner frames that exceed 1500B on the server-facing port `Eth1/14` (`MTU 1500` -> `48912 giants`), while the fabric underlay is already at 9216B.'
        },
        {
          id: 'ev302-p2',
          label: 'Check SD-WAN tunnel MTU / TCP MSS and ESXi vSwitch MTU on `VM-C8000V`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip interface GigabitEthernet1 | include MTU|MSS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'VM-C8000V# show ip interface GigabitEthernet1 | include MTU|MSS\n' +
            '  MTU is 1500 bytes, TCP MSS clamping not set; tunnel transport receives 1500B+68B IPSec=1568B',
          analysis:
            'Confirms double-encap interaction: SD-WAN IPSec pushes frames above 1500B onto `Eth1/14` (and then VXLAN adds another 50–54B on the fabric).'
        },
        {
          id: 'ev302-p3',
          label: 'Check `show bgp l2vpn evpn` on `BL-DC1` for `VM-C8000V`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.60.10.2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-DC1# show bgp l2vpn evpn 10.60.10.2\n' +
            'Best path via 10.255.1.21, valid',
          analysis:
            'Low-signal detour (+5 min MTTR): EVPN routing to `VM-C8000V` is healthy; the drop is physical `giants` on `LEAF-201` `Eth1/14`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev302-h1',
          label: 'Host-facing switchport `Eth1/14` on `LEAF-201` is left at `MTU 1500`, dropping IPSec-encapsulated SD-WAN packets (`>1500B`, `48912 giants`) before they even enter VXLAN.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-201` `Eth1/14` reports `MTU 1500 bytes` and `48912 giants`.'
        },
        {
          id: 'ev302-h2',
          label: 'VXLAN underlay between `LEAF-201` and `BL-DC1` lacks jumbo MTU.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-201` `Eth1/49` is already `MTU 9216 bytes`.'
        },
        {
          id: 'ev302-h3',
          label: 'BGP EVPN Type-5 route redistribution stripped SD-WAN color communities.',
          isCorrect: false,
          feedback:
            'Disproved: BFD and small control sessions pass normally; only oversized IPSec payload frames drop as `giants` on `Eth1/14`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev302-a1',
            label: 'Enable `ip tcp adjust-mss 1460` on `BL-DC1` external interface.',
            isSafe: false,
            feedback:
              'Insufficient: 1460B MSS equals 1500B IP payload BEFORE SD-WAN IPSec encapsulation (~1568B), so packets still drop on `Eth1/14`.'
          },
          {
            id: 'ev302-a2',
            label: 'Raise `Eth1/14` (and ESXi vSwitch/dVS portgroup) MTU to `9216` to pass double-encapsulated SD-WAN frames into the 9216B EVPN fabric, and clamp branch-facing SD-WAN TCP MSS (`1340–1360`) for 1500B WAN circuits.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: stops `giants` drops at the leaf edge (`Eth1/14`) and protects branch 1500B WAN circuits against IPSec+VXLAN fragmentation.'
          },
          {
            id: 'ev302-a3',
            label: 'Move `VM-C8000V` directly onto `BL-DC1` with `no switchport` and `mtu 1500`.',
            isSafe: false,
            feedback:
              'Ineffective: `mtu 1500` on `BL-DC1` would still drop >1500B IPSec frames.'
          }
        ],
        preconditions: [
          'Verify ESXi vSwitch/vDS MTU matches `9000`–`9216` before expecting >1500B frames across the virtual NIC.',
          'Check `Eth1/14` port-channel / vPC Type-2 or Type-1 consistency if dual-homed.'
        ],
        riskWarning:
          'Changing `mtu 9216` on a host-facing vPC port must be applied identically on both vPC peers to avoid consistency issues.',
        fixCommands:
          '! On LEAF-201 (and vPC peer if dual-homed):\n' +
          'configure terminal\n' +
          ' interface Ethernet1/14\n' +
          '  mtu 9216\n' +
          'end\n' +
          '! On SD-WAN edge transport/service tunnel:\n' +
          '! ip tcp adjust-mss 1350',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/14\n' +
          '  mtu 1500\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-201# show interface Ethernet1/14 | include MTU|giants\n' +
          '  MTU 9216 bytes, BW 25000000 Kbit\n' +
          '  0 jumbo packets  48912 giants (counter frozen)',
        preventionSummary:
          'Size edge leaf ports and hypervisor vSwitches for double-encapsulation overhead (`>=9000/9216B`) whenever virtualized IPSec/SD-WAN appliances sit inside an EVPN fabric.'
      }
    },
    uk: {
      title: 'Віртуальні маршрутизатори SD-WAN у ЦОД втрачають стабільність тунелів IPSec для великих веб-додатків',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Два віртуальні маршрутизатори Cisco Catalyst 8000V SD-WAN на хостах ESXi у `LEAF-201` встановлюють тунелі BFD/IPSec до віддалених заводів, але великі HTTPS-дані ERP із філій зависають, хоча BFD залишається зеленим.',
        reportedTopology:
          '`Branch-C8000V` ==[ IPSec+GRE/SD-WAN через WAN (канал 1500B) ]==> `BL-DC1` -> `EVPN VXLAN` (`LEAF-201` порт VM, `mtu 1500`?!) -> `VM-C8000V`.',
        initialConstraints:
          'Не вимикайте шифрування IPSec на філіях SD-WAN; врахуйте подвійну інкапсуляцію (SD-WAN IPSec + VXLAN EVPN) і усуньте втрати на межі фабрики та гіпервізора.'
      },
      stage2Probes: [
        {
          id: 'ev302-p1',
          label: 'Перевірити MTU та лічильники `giants` на `Eth1/14` `LEAF-201` до `VM-C8000V` і на аплінку `Eth1/49`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `VM-C8000V` отримує або надсилає кадри понад 1500B через інкапсуляцію IPSec/SD-WAN (`~1560B`), які відкидаються на серверному порту `Eth1/14` (`MTU 1500` -> `48912 giants`), хоча ядро фабрики вже має `9216B`.'
        },
        {
          id: 'ev302-p2',
          label: 'Перевірити MTU тунелю SD-WAN / TCP MSS і vSwitch ESXi на `VM-C8000V`',
          analysis:
            'Підтверджує взаємодію подвійної інкапсуляції: IPSec SD-WAN збільшує кадри понад 1500B на `Eth1/14` (а VXLAN додає ще 50–54B у фабриці).'
        },
        {
          id: 'ev302-p3',
          label: 'Перевірити `show bgp l2vpn evpn` на `BL-DC1` для `VM-C8000V`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрутизація EVPN до `VM-C8000V` справна; втрата спричинена фізичними `giants` на `Eth1/14` `LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev302-h1',
          label: 'Серверний порт `Eth1/14` на `LEAF-201` залишено з `MTU 1500`, що відкидає пакети SD-WAN в IPSec (`>1500B`, `48912 giants`) ще до входу у VXLAN.',
          feedback:
            'Підтверджено: `Eth1/14` на `LEAF-201` показує `MTU 1500 bytes` і `48912 giants`.'
        },
        {
          id: 'ev302-h2',
          label: 'Між `LEAF-201` і `BL-DC1` в underlay VXLAN бракує jumbo MTU.',
          feedback:
            'Спростовано: `Eth1/49` на `LEAF-201` уже має `MTU 9216 bytes`.'
        },
        {
          id: 'ev302-h3',
          label: 'Перерозподіл маршрутів EVPN Type-5 видалив спільноти кольорів SD-WAN.',
          feedback:
            'Спростовано: BFD та малі контрольні сесії проходять нормально; губляться лише великі кадри IPSec як `giants` на `Eth1/14`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev302-a1',
            label: 'Увімкнути `ip tcp adjust-mss 1460` на зовнішньому інтерфейсі `BL-DC1`.',
            feedback:
              'Недостатньо: MSS 1460B дає IP-пакет 1500B ДО інкапсуляції SD-WAN IPSec (~1568B), тому пакети все одно падатимуть на `Eth1/14`.'
          },
          {
            id: 'ev302-a2',
            label: 'Підняти MTU на `Eth1/14` (та vSwitch/dVS ESXi) до `9216`, щоб пропустити подвійно інкапсульовані кадри SD-WAN у фабрику EVPN `9216B`, і обмежити TCP MSS (`1340–1360`) для 1500B каналів WAN філій.',
            feedback:
              'Затверджене детерміноване виправлення: припиняє втрати `giants` на межі leaf (`Eth1/14`) і захищає канали WAN 1500B від фрагментації IPSec+VXLAN.'
          },
          {
            id: 'ev302-a3',
            label: 'Перенести `VM-C8000V` напряму на `BL-DC1` з `no switchport` і `mtu 1500`.',
            feedback:
              'Неефективно: `mtu 1500` на `BL-DC1` так само відкидатиме кадри IPSec >1500B.'
          }
        ],
        preconditions: [
          'Переконайтеся, що MTU vSwitch/vDS ESXi відповідає `9000`–`9216`.',
          'Якщо `Eth1/14` входить у vPC, застосуйте `mtu 9216` симетрично на обох сусідах vPC.'
        ],
        riskWarning:
          'Зміна `mtu 9216` на порту vPC має бути однаковою на обох комутаторах vPC для збереження консистентності.',
        preventionSummary:
          'Розраховуйте серверні порти leaf та vSwitch гіпервізора на подвійну інкапсуляцію (`>=9000/9216B`), коли віртуальні пристрої IPSec/SD-WAN розміщені всередині фабрики EVPN.'
      }
    },
    pl: {
      title: 'Wirtualne routery SD-WAN w centrum danych tracą stabilność tuneli IPSec dla dużych aplikacji webowych',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dwa wirtualne routery brzegowe Cisco Catalyst 8000V SD-WAN na hostach ESXi w `LEAF-201` zestawiają tunele BFD/IPSec do zdalnych zakładów, ale duże transfery HTTPS ERP z oddziałów kończą się timeoutem, podczas gdy BFD świeci na zielono.',
        reportedTopology:
          '`Branch-C8000V` ==[ IPSec+GRE/SD-WAN przez WAN (łącze 1500B) ]==> `BL-DC1` -> `EVPN VXLAN` (`LEAF-201` port VM, `mtu 1500`?!) -> `VM-C8000V`.',
        initialConstraints:
          'Nie wyłączaj szyfrowania IPSec w oddziałach SD-WAN; uwzględnij podwójną enkapsulację (SD-WAN IPSec + VXLAN EVPN) i usuń odrzucanie na styku fabric i hiperwizora.'
      },
      stage2Probes: [
        {
          id: 'ev302-p1',
          label: 'Sprawdź MTU i liczniki `giants` na porcie `Eth1/14` `LEAF-201` do `VM-C8000V` oraz na uplinku `Eth1/49`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `VM-C8000V` odbiera lub wysyła ramki powyżej 1500B z powodu enkapsulacji IPSec/SD-WAN (`~1560B`), które są odrzucane na porcie serwerowym `Eth1/14` (`MTU 1500` -> `48912 giants`), mimo że rdzeń fabric obsługuje `9216B`.'
        },
        {
          id: 'ev302-p2',
          label: 'Sprawdź MTU tunelu SD-WAN / TCP MSS oraz vSwitch ESXi na `VM-C8000V`',
          analysis:
            'Potwierdza interakcję podwójnej enkapsulacji: IPSec SD-WAN podnosi rozmiar ramek powyżej 1500B na `Eth1/14` (a VXLAN dodaje kolejne 50–54B w sieci fabric).'
        },
        {
          id: 'ev302-p3',
          label: 'Sprawdź `show bgp l2vpn evpn` na `BL-DC1` dla `VM-C8000V`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): routing EVPN do `VM-C8000V` działa poprawnie; straty wynikają z fizycznych błędów `giants` na `Eth1/14` `LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev302-h1',
          label: 'Port serwerowy `Eth1/14` na `LEAF-201` pozostawiono z `MTU 1500`, co odrzuca pakiety SD-WAN w IPSec (`>1500B`, `48912 giants`) jeszcze przed wejściem do VXLAN.',
          feedback:
            'Potwierdzone: `Eth1/14` na `LEAF-201` raportuje `MTU 1500 bytes` i `48912 giants`.'
        },
        {
          id: 'ev302-h2',
          label: 'Underlay VXLAN między `LEAF-201` a `BL-DC1` nie obsługuje ramek jumbo.',
          feedback:
            'Obalone: `Eth1/49` na `LEAF-201` ma już `MTU 9216 bytes`.'
        },
        {
          id: 'ev302-h3',
          label: 'Redystrybucja tras EVPN Type-5 usunęła społeczności kolorów SD-WAN.',
          feedback:
            'Obalone: BFD i małe sesje sterujące działają normalnie; giną wyłącznie przerośnięte ramki IPSec jako `giants` na `Eth1/14`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev302-a1',
            label: 'Włącz `ip tcp adjust-mss 1460` na zewnętrznym interfejsie `BL-DC1`.',
            feedback:
              'Niewystarczające: MSS 1460B daje pakiet IP 1500B PRZED enkapsulacją SD-WAN IPSec (~1568B), więc ramki nadal będą odrzucane na `Eth1/14`.'
          },
          {
            id: 'ev302-a2',
            label: 'Podnieś MTU na `Eth1/14` (oraz vSwitch/dVS ESXi) do `9216`, aby przepuścić podwójnie enkapsulowane ramki SD-WAN do sieci EVPN `9216B`, i ustaw TCP MSS (`1340–1360`) dla łączy WAN 1500B w oddziałach.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zatrzymuje odrzucanie `giants` na brzegu leaf (`Eth1/14`) i chroni łącza WAN 1500B przed fragmentacją IPSec+VXLAN.'
          },
          {
            id: 'ev302-a3',
            label: 'Przenieś `VM-C8000V` bezpośrednio na `BL-DC1` z `no switchport` i `mtu 1500`.',
            feedback:
              'Nieskuteczne: `mtu 1500` na `BL-DC1` nadal odrzuci ramki IPSec >1500B.'
          }
        ],
        preconditions: [
          'Sprawdź, czy MTU na vSwitch/vDS ESXi odpowiada `9000`–`9216`.',
          'Jeśli `Eth1/14` jest w vPC, ustaw `mtu 9216` identycznie na obu przełącznikach vPC.'
        ],
        riskWarning:
          'Zmiana `mtu 9216` na porcie vPC musi być zastosowana symetrycznie na obu partnerach vPC dla zachowania spójności.',
        preventionSummary:
          'Wymiaruj porty serwerowe leaf i vSwitche hiperwizora na narzut podwójnej enkapsulacji (`>=9000/9216B`), gdy wirtualne routery IPSec/SD-WAN działają wewnątrz sieci EVPN.'
      }
    }
  });

  // 303. VXLAN Encapsulation & MTU: Inner VLAN tag mismatch
  addSim({
    id: 'evpn-sim-303',
    topicRef: 'cisco/evpn5d2b-dp-inner-frame-vlan',
    en: {
      title: 'VMware Guest Subnet Works Within Rack-1 Only While Leaf-2 Drops Same-Subnet Frames Silently',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A newly provisioned database subnet (`10.70.44.0/24`) spanning `LEAF-101` and `LEAF-102` passes intra-leaf traffic cleanly on both racks, yet cross-leaf communication between `DB-01` (on `LEAF-101`) and `DB-02` (on `LEAF-102`) fails despite valid NVE peer state.',
        reportedTopology:
          '`DB-01` (`10.70.44.11`, ESXi PG VLAN 440) -> `LEAF-101` (VLAN 440 -> `vn-segment 20440`) <-> `SPINE-01` <-> `LEAF-102` (VLAN 441 -> `vn-segment 20440`?!) -> `DB-02` (`10.70.44.12`, ESXi PG VLAN 440).',
        initialConstraints:
          'Do not re-IP `DB-01` or `DB-02`; inspect local VLAN-to-VNI and host trunk bindings before touching BGP EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev303-p1',
          label: 'Inspect `show nve vni`, `show vlan id 440-441`, and host trunk allowed VLANs on `LEAF-101` and `LEAF-102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve vni 20440\nshow interface Ethernet1/10 switchport',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni 20440\n' +
            'nve1  20440  239.1.1.40  Up  CP  L2 [440]\n' +
            'LEAF-102# show nve vni 20440\n' +
            'nve1  20440  239.1.1.40  Up  CP  L2 [441]\n' +
            'LEAF-102# show interface Ethernet1/10 switchport\n' +
            '  Trunking VLANs Allowed: 100,440\n' +
            '! ESXi sends VLAN 440, which has no vn-segment on LEAF-102; VNI 20440 was bound to VLAN 441!',
          analysis:
            'High-signal isolation (+2 min MTTR): Even though VXLAN strips the inner 802.1Q tag in transit and identifies the segment by `L2VNI 20440`, `LEAF-102` bound `vn-segment 20440` to local `VLAN 441` instead of `VLAN 440` while the ESXi trunk tags `DB-02` with `VLAN 440`.'
        },
        {
          id: 'ev303-p2',
          label: 'Check `show mac address-table vlan 440` and `vlan 441` on `LEAF-102`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show mac address-table vlan 440\nshow mac address-table vlan 441',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-102# show mac address-table vlan 440\n' +
            '440  0050.5699.4402  dynamic  Eth1/10  ! local DB-02 only\n' +
            'LEAF-102# show mac address-table vlan 441\n' +
            '441  0050.5699.4401  static   nve1(10.255.1.1)  ! remote DB-01 landed on VLAN 441!',
          analysis:
            'Confirms the classic split-brain L2 mapping: remote `DB-01` decapsulates into `VLAN 441` on `LEAF-102`, while local `DB-02` sits in `VLAN 440`.'
        },
        {
          id: 'ev303-p3',
          label: 'Run `show bgp l2vpn evpn` for `0050.5699.4401` on `LEAF-102`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 0050.5699.4401',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-102# show bgp l2vpn evpn 0050.5699.4401\n' +
            'Imported via L2VNI 20440 successfully.',
          analysis:
            'Low-signal detour (+5 min MTTR): EVPN control plane imported the MAC cleanly into `20440`—the bug is which local VLAN `20440` maps to on `LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev303-h1',
          label: '`LEAF-102` mapped `vn-segment 20440` to `VLAN 441` instead of `VLAN 440`, so VXLAN decapsulated remote frames into `VLAN 441` while `DB-02` transmits on `VLAN 440`.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-102` `show mac address-table` puts `DB-01` (`nve1`) in VLAN 441 and `DB-02` (`Eth1/10`) in VLAN 440.'
        },
        {
          id: 'ev303-h2',
          label: 'VXLAN preserves the inner 802.1Q tag `440` inside the packet and `LEAF-102` dropped it because VLAN 440 is not in `Eth1/49` trunk.',
          isCorrect: false,
          feedback:
            'Disproved: VXLAN strips the inner dot1q tag before encapsulation; `Eth1/49` is a routed L3 underlay port.'
        },
        {
          id: 'ev303-h3',
          label: 'Anycast Gateway `Vlan440` SVI on `LEAF-102` is in `admin-down` state.',
          isCorrect: false,
          feedback:
            'Disproved: same-subnet L2 forwarding does not require an SVI when endpoints sit in the same L2VNI; the split is between local VLAN 440 and VLAN 441.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev303-a1',
            label: 'Change ESXi portgroup for `DB-02` to VLAN 441 and leave `LEAF-102` asymmetric.',
            isSafe: false,
            feedback:
              'Creates permanent operational confusion and breaks automation/vMotion between `LEAF-101` (VLAN 440) and `LEAF-102` (VLAN 441).'
          },
          {
            id: 'ev303-a2',
            label: 'Remove `vn-segment 20440` from `VLAN 441` (and `member vni 20440` check) on `LEAF-102`, bind `vn-segment 20440` to `VLAN 440`, and verify both `DB-01` (`nve1`) and `DB-02` (`Eth1/10`) appear in `show mac address-table vlan 440`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `VLAN 440 <-> L2VNI 20440` identically across `LEAF-101` and `LEAF-102` so ESXi portgroups match fabric encapsulation.'
          },
          {
            id: 'ev303-a3',
            label: 'Add `vlan 440` and `vlan 441` both to `vn-segment 20440` on `LEAF-102`.',
            isSafe: false,
            feedback:
              'Invalid NX-OS configuration: a single `vn-segment` VNI has a strict 1:1 mapping per leaf switch.'
          }
        ],
        preconditions: [
          'Confirm no other active host on `LEAF-102` is intentionally using `VLAN 441`.',
          'Check whether `interface Vlan440` (vs `Vlan441`) needs `fabric forwarding mode anycast-gateway` on `LEAF-102` for default-gateway traffic.'
        ],
        riskWarning:
          'Removing `vn-segment 20440` from `VLAN 441` clears remote EVPN MAC bindings on `LEAF-102` momentarily until re-bound to `VLAN 440`.',
        fixCommands:
          'configure terminal\n' +
          ' vlan 441\n' +
          '  no vn-segment 20440\n' +
          ' vlan 440\n' +
          '  vn-segment 20440\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vlan 440\n' +
          '  no vn-segment 20440\n' +
          ' vlan 441\n' +
          '  vn-segment 20440\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-102# show nve vni 20440\n' +
          'nve1  20440  239.1.1.40  Up  CP  L2 [440]\n' +
          'LEAF-102# show mac address-table vlan 440\n' +
          '440  0050.5699.4402  dynamic  Eth1/10\n' +
          '440  0050.5699.4401  static   nve1(10.255.1.1)',
        preventionSummary:
          'Generate `vlan <id> / vn-segment <vni>` stanzas from a single source of truth across all leafs so local VLAN IDs match hypervisor portgroups.'
      }
    },
    uk: {
      title: 'Підмережа ВМ VMware працює лише в межах Rack-1, а Leaf-2 тихо відкидає кадри тієї ж підмережі',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щойно розгорнута підмережа БД (`10.70.44.0/24`) між `LEAF-101` і `LEAF-102` чисто пропускає трафік усередині кожної стійки, але звʼязок між `DB-01` (на `LEAF-101`) та `DB-02` (на `LEAF-102`) не працює попри активний стан NVE peer.',
        reportedTopology:
          '`DB-01` (`10.70.44.11`, портгрупа ESXi VLAN 440) -> `LEAF-101` (VLAN 440 -> `vn-segment 20440`) <-> `SPINE-01` <-> `LEAF-102` (VLAN 441 -> `vn-segment 20440`?!) -> `DB-02` (`10.70.44.12`, портгрупа ESXi VLAN 440).',
        initialConstraints:
          'Не змінюйте IP-адреси `DB-01` чи `DB-02`; перевірте локальні звʼязки VLAN-VNI та транки до хостів перед втручанням у BGP EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev303-p1',
          label: 'Перевірити `show nve vni`, `vlan 440-441` і дозволені VLAN на транку хоста на `LEAF-101` та `LEAF-102`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): хоча VXLAN знімає внутрішній тег 802.1Q у транзиті й ідентифікує сегмент за `L2VNI 20440`, на `LEAF-102` сегмент `vn-segment 20440` привʼязано до локального `VLAN 441` замість `VLAN 440`, тоді як транк ESXi позначає `DB-02` тегом `VLAN 440`.'
        },
        {
          id: 'ev303-p2',
          label: 'Перевірити `show mac address-table vlan 440` і `vlan 441` на `LEAF-102`',
          analysis:
            'Підтверджує розщеплення L2: віддалений `DB-01` декапсулюється у `VLAN 441` на `LEAF-102`, тоді як локальний `DB-02` перебуває у `VLAN 440`.'
        },
        {
          id: 'ev303-p3',
          label: 'Виконати `show bgp l2vpn evpn` для `0050.5699.4401` на `LEAF-102`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): control-plane EVPN коректно імпортував MAC у `20440`; помилка полягає в тому, до якого локального VLAN привʼязано `20440` на `LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev303-h1',
          label: '`LEAF-102` привʼязав `vn-segment 20440` до `VLAN 441` замість `VLAN 440`, тому VXLAN декапсулює віддалені кадри у `VLAN 441`, тоді як `DB-02` передає у `VLAN 440`.',
          feedback:
            'Підтверджено: `show mac address-table` на `LEAF-102` розміщує `DB-01` (`nve1`) у VLAN 441, а `DB-02` (`Eth1/10`) у VLAN 440.'
        },
        {
          id: 'ev303-h2',
          label: 'VXLAN зберігає внутрішній тег 802.1Q `440` усередині пакета, а `LEAF-102` відкинув його через відсутність VLAN 440 на транку `Eth1/49`.',
          feedback:
            'Спростовано: VXLAN знімає внутрішній тег dot1q перед інкапсуляцією; `Eth1/49` є маршрутизованим L3-портом underlay.'
        },
        {
          id: 'ev303-h3',
          label: 'SVI Anycast Gateway `Vlan440` на `LEAF-102` перебуває у стані `admin-down`.',
          feedback:
            'Спростовано: комунікація L2 у межах однієї підмережі не потребує SVI в межах одного L2VNI; розрив виник між локальними VLAN 440 і 441.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev303-a1',
            label: 'Змінити портгрупу ESXi для `DB-02` на VLAN 441 і залишити `LEAF-102` асиметричним.',
            feedback:
              'Створює постійну плутанину в експлуатації та ламає автоматизацію і vMotion між `LEAF-101` (VLAN 440) та `LEAF-102` (VLAN 441).'
          },
          {
            id: 'ev303-a2',
            label: 'Видалити `vn-segment 20440` із `VLAN 441` на `LEAF-102`, привʼязати `vn-segment 20440` до `VLAN 440` і перевірити появу обох (`DB-01` через `nve1` і `DB-02` через `Eth1/10`) у `show mac address-table vlan 440`.',
            feedback:
              'Затверджене детерміноване виправлення: уніфікує звʼязку `VLAN 440 <-> L2VNI 20440` на `LEAF-101` і `LEAF-102`.'
          },
          {
            id: 'ev303-a3',
            label: 'Додати `vn-segment 20440` одночасно до `vlan 440` і `vlan 441` на `LEAF-102`.',
            feedback:
              'Неприпустима конфігурація NX-OS: один `vn-segment` VNI має суворе співвідношення 1:1 на комутатор leaf.'
          }
        ],
        preconditions: [
          'Переконайтеся, що жоден інший активний хост на `LEAF-102` не використовує `VLAN 441`.',
          'Перевірте, чи на `interface Vlan440` на `LEAF-102` налаштовано `fabric forwarding mode anycast-gateway` для трафіку шлюзу.'
        ],
        riskWarning:
          'Видалення `vn-segment 20440` із `VLAN 441` короткочасно очистить віддалені MAC-записи EVPN на `LEAF-102` до привʼязки до `VLAN 440`.',
        preventionSummary:
          'Генеруйте блоки `vlan <id> / vn-segment <vni>` з єдиного джерела істини на всіх leaf-комутаторах, щоб локальні VLAN збігалися з портгрупами гіпервізора.'
      }
    },
    pl: {
      title: 'Podsieć VMware działa wyłącznie w ramach Rack-1, a Leaf-2 cicho odrzuca ramki z tej samej podsieci',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowo utworzona podsieć bazy danych (`10.70.44.0/24`) rozciągnięta między `LEAF-101` i `LEAF-102` poprawnie przenosi ruch lokalny w każdej szafie, ale komunikacja między `DB-01` (na `LEAF-101`) a `DB-02` (na `LEAF-102`) zawodzi mimo aktywnego stanu NVE peer.',
        reportedTopology:
          '`DB-01` (`10.70.44.11`, portgroup ESXi VLAN 440) -> `LEAF-101` (VLAN 440 -> `vn-segment 20440`) <-> `SPINE-01` <-> `LEAF-102` (VLAN 441 -> `vn-segment 20440`?!) -> `DB-02` (`10.70.44.12`, portgroup ESXi VLAN 440).',
        initialConstraints:
          'Nie zmieniaj adresów IP `DB-01` ani `DB-02`; sprawdź lokalne powiązania VLAN-VNI oraz trunki serwerowe przed ingerencją w BGP EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev303-p1',
          label: 'Sprawdź `show nve vni`, `vlan 440-441` i dozwolone sieci VLAN na trunku hosta na `LEAF-101` oraz `LEAF-102`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): mimo że VXLAN usuwa wewnętrzny tag 802.1Q w transporcie i identyfikuje segment przez `L2VNI 20440`, przełącznik `LEAF-102` powiązał `vn-segment 20440` z lokalnym `VLAN 441` zamiast `VLAN 440`, podczas gdy trunk ESXi znakuje `DB-02` tagiem `VLAN 440`.'
        },
        {
          id: 'ev303-p2',
          label: 'Sprawdź `show mac address-table vlan 440` i `vlan 441` na `LEAF-102`',
          analysis:
            'Potwierdza rozszczepienie L2: zdalny `DB-01` dekapsuluje się do `VLAN 441` na `LEAF-102`, podczas gdy lokalny `DB-02` znajduje się w `VLAN 440`.'
        },
        {
          id: 'ev303-p3',
          label: 'Wykonaj `show bgp l2vpn evpn` dla `0050.5699.4401` na `LEAF-102`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania EVPN poprawnie zaimportowała MAC do `20440`; błąd polega na tym, do którego lokalnego VLAN przypisano `20440` na `LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev303-h1',
          label: '`LEAF-102` powiązał `vn-segment 20440` z `VLAN 441` zamiast `VLAN 440`, przez co VXLAN dekapsuluje zdalne ramki do `VLAN 441`, gdy `DB-02` nadaje w `VLAN 440`.',
          feedback:
            'Potwierdzone: `show mac address-table` na `LEAF-102` umieszcza `DB-01` (`nve1`) w VLAN 441, a `DB-02` (`Eth1/10`) w VLAN 440.'
        },
        {
          id: 'ev303-h2',
          label: 'VXLAN zachowuje wewnętrzny tag 802.1Q `440` wewnątrz pakietu, a `LEAF-102` go odrzucił przez brak VLAN 440 na trunku `Eth1/49`.',
          feedback:
            'Obalone: VXLAN usuwa wewnętrzny tag dot1q przed enkapsulacją; `Eth1/49` to trasowany port L3 underlay.'
        },
        {
          id: 'ev303-h3',
          label: 'SVI Anycast Gateway `Vlan440` na `LEAF-102` jest w stanie `admin-down`.',
          feedback:
            'Obalone: ruch L2 w tej samej podsieci nie wymaga SVI w ramach jednego L2VNI; podział dotyczy lokalnych VLAN 440 i 441.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev303-a1',
            label: 'Zmień portgroup ESXi dla `DB-02` na VLAN 441 i pozostaw `LEAF-102` asymetryczny.',
            feedback:
              'Tworzy trwały chaos operacyjny i psuje automatyzację oraz vMotion między `LEAF-101` (VLAN 440) a `LEAF-102` (VLAN 441).'
          },
          {
            id: 'ev303-a2',
            label: 'Usuń `vn-segment 20440` z `VLAN 441` na `LEAF-102`, przypisz `vn-segment 20440` do `VLAN 440` i zweryfikuj obecność `DB-01` (`nve1`) oraz `DB-02` (`Eth1/10`) w `show mac address-table vlan 440`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: ujednolica mapowanie `VLAN 440 <-> L2VNI 20440` na `LEAF-101` i `LEAF-102`.'
          },
          {
            id: 'ev303-a3',
            label: 'Dodaj `vn-segment 20440` jednocześnie do `vlan 440` i `vlan 441` na `LEAF-102`.',
            feedback:
              'Nieprawidłowa konfiguracja NX-OS: pojedynczy `vn-segment` VNI ma ścisłe mapowanie 1:1 na przełączniku leaf.'
          }
        ],
        preconditions: [
          'Sprawdź, czy żaden inny aktywny host na `LEAF-102` nie używa celowo `VLAN 441`.',
          'Zweryfikuj, czy `interface Vlan440` na `LEAF-102` ma `fabric forwarding mode anycast-gateway` dla ruchu bramy.'
        ],
        riskWarning:
          'Usunięcie `vn-segment 20440` z `VLAN 441` chwilowo wyczyści zdalne wpisy MAC EVPN na `LEAF-102` do czasu przypisania do `VLAN 440`.',
        preventionSummary:
          'Generuj sekcje `vlan <id> / vn-segment <vni>` z jednego źródła prawdy na wszystkich przełącznikach leaf, aby lokalne sieci VLAN odpowiadały grupom portów hiperwizora.'
      }
    }
  });

  // 304. EVPN Control-Plane: Spine RR missing retain route-target all
  addSim({
    id: 'evpn-sim-304',
    topicRef: 'cisco/evpn5d2b-cp-ibgp-spine-rr',
    en: {
      title: 'Spine Route Reflectors Establish BGP EVPN Sessions Yet Leafs Receive Zero Remote Routes',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During greenfield EVPN fabric bring-up, `SPINE-01` and `SPINE-02` show all Leaf MP-BGP `l2vpn evpn` sessions `Established` with prefixes sent from Leafs, yet `LEAF-101` and `LEAF-102` exchange zero EVPN routes with each other.',
        reportedTopology:
          '`LEAF-101` (`Vlan100`, `L2VNI 20100`, `VRF CORP`) <-> `SPINE-01/02` (iBGP Route Reflectors, AS `65001`) <-> `LEAF-102` (`Vlan100`, `L2VNI 20100`, `VRF CORP`).',
        initialConstraints:
          'Do not configure VRF/EVPN VNIs on Spine switches; Spines must remain pure Route Reflectors without tenant VRF state.'
      },
      stage2Probes: [
        {
          id: 'ev304-p1',
          label: 'Inspect `show bgp l2vpn evpn summary` and `retain route-target all` on `SPINE-01/02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn summary\nshow running-config bgp | section l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show bgp l2vpn evpn summary\n' +
            'Neighbor      AS    MsgRcvd MsgSent TblVer InQ OutQ Up/Down  State/PfxRcd\n' +
            '10.255.0.11   65001      48      42      1   0    0 00:18:10 0\n' +
            '10.255.0.12   65001      46      40      1   0    0 00:18:05 0\n' +
            'SPINE-01# show running-config bgp | section l2vpn evpn\n' +
            '  address-family l2vpn evpn\n' +
            '    ! missing: retain route-target all',
          analysis:
            'High-signal isolation (+2 min MTTR): Because `SPINE-01` and `SPINE-02` have no local tenant VRFs/VNIs importing those Route Targets, NX-OS BGP drops all incoming EVPN routes by default (`State/PfxRcd: 0`) unless `retain route-target all` is configured under `address-family l2vpn evpn`.'
        },
        {
          id: 'ev304-p2',
          label: 'Verify `LEAF-101` local EVPN route origination and `route-reflector-client` config on `SPINE-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn\nshow bgp l2vpn evpn neighbors 10.255.0.1 | include route-reflector|Capability',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn\n' +
            '*>l[2]:[0]:[0]:[48]:[0050.5688.1101]:[0]:[0.0.0.0]/216\n' +
            '                      10.255.1.11  0  100  32768  i\n' +
            'SPINE-01# show bgp l2vpn evpn neighbors 10.255.0.11 | include Route-Reflector\n' +
            '  Route-Reflector Client',
          analysis:
            'Confirms `LEAF-101` generates local EVPN Type-2 routes and `SPINE-01` recognizes it as a Route-Reflector Client; routes are simply discarded on Spine receipt due to Automatic Route Target Filtering.'
        },
        {
          id: 'ev304-p3',
          label: 'Check OSPF Area 0 adjacencies and `show nve vni` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip ospf neighbors\nshow nve vni',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip ospf neighbors\n' +
            '10.255.0.1  FULL   Eth1/49\n' +
            '10.255.0.2  FULL   Eth1/50',
          analysis:
            'Low-signal detour (+5 min MTTR): Underlay OSPF and local NVE bindings are already clean; this is strictly BGP RT filtering on the Spine RR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev304-h1',
          label: '`SPINE-01` and `SPINE-02` lack `retain route-target all` under `address-family l2vpn evpn`, causing Automatic Route Target Filtering to drop every Leaf EVPN update.',
          isCorrect: true,
          feedback:
            'Confirmed: `SPINE-01` shows `State/PfxRcd: 0` from both Leafs and omits `retain route-target all`.'
        },
        {
          id: 'ev304-h2',
          label: 'Spine Route Reflectors require `neighbor ... next-hop-self` in iBGP EVPN.',
          isCorrect: false,
          feedback:
            'Disproved: an iBGP RR must NEVER set `next-hop-self` on EVPN routes; the original VTEP IP must remain intact.'
        },
        {
          id: 'ev304-h3',
          label: '`LEAF-101` and `LEAF-102` have mismatched AS numbers, forcing eBGP behavior.',
          isCorrect: false,
          feedback:
            'Disproved: all nodes share AS `65001` and `SPINE-01` lists `Route-Reflector Client`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev304-a1',
            label: 'Create dummy `vrf context CORP` and `evpn vni` entries on `SPINE-01` and `SPINE-02` so they import tenant RTs.',
            isSafe: false,
            feedback:
              'Violates constraint and pollutes Spine control plane: Spines should never carry tenant VRF/VNI state.'
          },
          {
            id: 'ev304-a2',
            label: 'Configure `retain route-target all` under `router bgp 65001 -> address-family l2vpn evpn` on `SPINE-01` and `SPINE-02`, then verify `PfxRcd` populates and Leafs exchange EVPN routes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: disables Automatic RT Filtering on the Spine RRs without creating any tenant state on Spines.'
          },
          {
            id: 'ev304-a3',
            label: 'Remove `route-reflector-client` on `SPINE-01` and build a full iBGP mesh between Leafs.',
            isSafe: false,
            feedback:
              'Unscalable anti-pattern: breaks standard Spine-Leaf RR architecture.'
          }
        ],
        preconditions: [
          'Confirm `nv overlay evpn` is globally enabled on `SPINE-01` and `SPINE-02`.',
          'Check `show bgp l2vpn evpn summary` to ensure both Spines receive `retain route-target all`.'
        ],
        riskWarning:
          'Adding `retain route-target all` triggers a soft inbound route-refresh from all Leaf RRs and rapidly populates the Spine EVPN RIB.',
        fixCommands:
          '! On SPINE-01 and SPINE-02:\n' +
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   retain route-target all\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   no retain route-target all\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'SPINE-01# show bgp l2vpn evpn summary\n' +
          '10.255.0.11   65001   112   108  14  0  0 00:00:18 24\n' +
          '10.255.0.12   65001   109   110  14  0  0 00:00:18 22',
        preventionSummary:
          'Include `retain route-target all` in every Spine Route Reflector baseline template and validate non-zero `PfxRcd` during fabric bring-up.'
      }
    },
    uk: {
      title: 'Spine Route Reflector піднімають сесії BGP EVPN, але Leaf-комутатори не отримують жодного віддаленого маршруту',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час розгортання нової фабрики EVPN на `SPINE-01` і `SPINE-02` усі сесії MP-BGP `l2vpn evpn` із Leaf у стані `Established`, Leaf надсилають префікси, але `LEAF-101` і `LEAF-102` не обмінюються жодними маршрутами EVPN.',
        reportedTopology:
          '`LEAF-101` (`Vlan100`, `L2VNI 20100`, `VRF CORP`) <-> `SPINE-01/02` (iBGP Route Reflector, AS `65001`) <-> `LEAF-102` (`Vlan100`, `L2VNI 20100`, `VRF CORP`).',
        initialConstraints:
          'Не створюйте VRF або EVPN VNI на комутаторах Spine; Spine мають залишатися чистими Route Reflector без клієнтського стану VRF.'
      },
      stage2Probes: [
        {
          id: 'ev304-p1',
          label: 'Перевірити `show bgp l2vpn evpn summary` і наявність `retain route-target all` на `SPINE-01/02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): оскільки на `SPINE-01` і `SPINE-02` немає локальних VRF/VNI, які імпортують ці Route Target, BGP NX-OS типово відкидає всі вхідні маршрути EVPN (`State/PfxRcd: 0`), якщо в `address-family l2vpn evpn` не вказано `retain route-target all`.'
        },
        {
          id: 'ev304-p2',
          label: 'Перевірити локальну генерацію маршрутів EVPN на `LEAF-101` і `route-reflector-client` на `SPINE-01`',
          analysis:
            'Підтверджує, що `LEAF-101` генерує локальні маршрути Type-2, а `SPINE-01` бачить його як Route-Reflector Client; маршрути просто відсіюються автоматичною фільтрацією RT на Spine.'
        },
        {
          id: 'ev304-p3',
          label: 'Перевірити сусідства OSPF Area 0 та `show nve vni` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): OSPF underlay і локальні звʼязки NVE вже працюють; проблема виключно у фільтрації RT на Spine RR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev304-h1',
          label: 'На `SPINE-01` і `SPINE-02` відсутня команда `retain route-target all` у `address-family l2vpn evpn`, через що автоматична фільтрація RT відкидає кожне оновлення EVPN.',
          feedback:
            'Підтверджено: `SPINE-01` показує `State/PfxRcd: 0` від обох Leaf і не має `retain route-target all`.'
        },
        {
          id: 'ev304-h2',
          label: 'Spine Route Reflector потребують `neighbor ... next-hop-self` в iBGP EVPN.',
          feedback:
            'Спростовано: iBGP RR НІКОЛИ не повинен ставити `next-hop-self` для EVPN; оригінальний IP VTEP має зберігатися.'
        },
        {
          id: 'ev304-h3',
          label: '`LEAF-101` і `LEAF-102` мають різні номери AS, що вмикає режим eBGP.',
          feedback:
            'Спростовано: усі вузли в AS `65001`, і `SPINE-01` показує `Route-Reflector Client`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev304-a1',
            label: 'Створити фіктивні `vrf context CORP` та `evpn vni` на `SPINE-01` і `SPINE-02`, щоб вони імпортували клієнтські RT.',
            feedback:
              'Порушує обмеження і засмічує control-plane Spine: Spine не повинні зберігати стан VRF/VNI.'
          },
          {
            id: 'ev304-a2',
            label: 'Додати `retain route-target all` у `router bgp 65001 -> address-family l2vpn evpn` на `SPINE-01` і `SPINE-02`, після чого перевірити зростання `PfxRcd` та обмін маршрутами між Leaf.',
            feedback:
              'Затверджене детерміноване виправлення: вимикає автоматичну фільтрацію RT на Spine RR без створення VRF на Spine.'
          },
          {
            id: 'ev304-a3',
            label: 'Прибрати `route-reflector-client` на `SPINE-01` і побудувати повну сітку iBGP між Leaf.',
            feedback:
              'Немасштабований антипатерн: руйнує стандартну архітектуру Spine-Leaf RR.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `nv overlay evpn` глобально увімкнено на `SPINE-01` і `SPINE-02`.',
          'Перевірте `show bgp l2vpn evpn summary`, щоб обидва Spine отримали `retain route-target all`.'
        ],
        riskWarning:
          'Додавання `retain route-target all` ініціює мʼякий route-refresh від усіх Leaf і швидко заповнить EVPN RIB на Spine.',
        preventionSummary:
          'Включайте `retain route-target all` до кожного еталонного шаблону Spine Route Reflector і перевіряйте ненульовий `PfxRcd` при запуску фабрики.'
      }
    },
    pl: {
      title: 'Spine Route Reflector zestawiają sesje BGP EVPN, lecz przełączniki Leaf nie otrzymują żadnych zdalnych tras',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas uruchamiania nowej sieci fabric EVPN na `SPINE-01` i `SPINE-02` wszystkie sesje MP-BGP `l2vpn evpn` z Leaf są w stanie `Established`, Leafy wysyłają prefiksy, ale `LEAF-101` i `LEAF-102` nie wymieniają między sobą żadnych tras EVPN.',
        reportedTopology:
          '`LEAF-101` (`Vlan100`, `L2VNI 20100`, `VRF CORP`) <-> `SPINE-01/02` (iBGP Route Reflector, AS `65001`) <-> `LEAF-102` (`Vlan100`, `L2VNI 20100`, `VRF CORP`).',
        initialConstraints:
          'Nie konfiguruj VRF ani EVPN VNI na przełącznikach Spine; Spine muszą pozostać czystymi Route Reflectorami bez stanu VRF.'
      },
      stage2Probes: [
        {
          id: 'ev304-p1',
          label: 'Sprawdź `show bgp l2vpn evpn summary` oraz obecność `retain route-target all` na `SPINE-01/02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): ponieważ `SPINE-01` i `SPINE-02` nie mają lokalnych VRF/VNI importujących te Route Targety, BGP NX-OS domyślnie odrzuca wszystkie przychodzące trasy EVPN (`State/PfxRcd: 0`), jeśli w `address-family l2vpn evpn` brakuje `retain route-target all`.'
        },
        {
          id: 'ev304-p2',
          label: 'Zweryfikuj lokalną generację tras EVPN na `LEAF-101` oraz `route-reflector-client` na `SPINE-01`',
          analysis:
            'Potwierdza, że `LEAF-101` generuje lokalne trasy Type-2, a `SPINE-01` widzi go jako Route-Reflector Client; trasy są po prostu odrzucane przez automatyczne filtrowanie RT na Spine.'
        },
        {
          id: 'ev304-p3',
          label: 'Sprawdź sąsiedztwa OSPF Area 0 i `show nve vni` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): OSPF underlay i lokalne powiązania NVE już działają; usterka polega wyłącznie na filtrowaniu RT na Spine RR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev304-h1',
          label: 'Na `SPINE-01` i `SPINE-02` brakuje `retain route-target all` w `address-family l2vpn evpn`, przez co automatyczne filtrowanie RT odrzuca każdą aktualizację EVPN z Leafów.',
          feedback:
            'Potwierdzone: `SPINE-01` pokazuje `State/PfxRcd: 0` dla obu Leafów i nie zawiera `retain route-target all`.'
        },
        {
          id: 'ev304-h2',
          label: 'Spine Route Reflector wymagają `neighbor ... next-hop-self` w iBGP EVPN.',
          feedback:
            'Obalone: iBGP RR NIGDY nie powinien ustawiać `next-hop-self` dla EVPN; oryginalne IP VTEP musi pozostać nienaruszone.'
        },
        {
          id: 'ev304-h3',
          label: '`LEAF-101` i `LEAF-102` mają niezgodne numery AS, co wymusza zachowanie eBGP.',
          feedback:
            'Obalone: wszystkie węzły działają w AS `65001`, a `SPINE-01` zgłasza `Route-Reflector Client`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev304-a1',
            label: 'Utwórz puste `vrf context CORP` i `evpn vni` na `SPINE-01` oraz `SPINE-02`, aby importowały RT najemców.',
            feedback:
              'Łamie ograniczenie i zaśmieca płaszczyznę sterowania Spine: Spine nie powinny utrzymywać stanu VRF/VNI.'
          },
          {
            id: 'ev304-a2',
            label: 'Dodaj `retain route-target all` w `router bgp 65001 -> address-family l2vpn evpn` na `SPINE-01` i `SPINE-02`, a następnie zweryfikuj wzrost `PfxRcd` i wymianę tras na Leafach.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyłącza automatyczne filtrowanie RT na Spine RR bez tworzenia stanu najemców na Spine.'
          },
          {
            id: 'ev304-a3',
            label: 'Usuń `route-reflector-client` na `SPINE-01` i zbuduj pełną siatkę iBGP między Leafami.',
            feedback:
              'Nieskalowalny antypatter: niszczy standardową architekturę Spine-Leaf RR.'
          }
        ],
        preconditions: [
          'Upewnij się, że `nv overlay evpn` jest globalnie włączone na `SPINE-01` i `SPINE-02`.',
          'Sprawdź `show bgp l2vpn evpn summary`, aby oba Spine otrzymały `retain route-target all`.'
        ],
        riskWarning:
          'Dodanie `retain route-target all` wywoła miękkie odświeżenie tras ze wszystkich Leafów i szybko zapełni EVPN RIB na Spine.',
        preventionSummary:
          'Umieszczaj `retain route-target all` w każdym szablonie Spine Route Reflector i sprawdzaj niezerowy `PfxRcd` przy odbiorze nowej sieci fabric.'
      }
    }
  });

  // 305. EVPN Control-Plane: Missing send-community extended
  addSim({
    id: 'evpn-sim-305',
    topicRef: 'cisco/evpn5d2b-cp-extended-communities',
    en: {
      title: 'Leaf Switch Advertises Host MACs Yet Spine Shows Routes Stripped of Route Targets and Encap',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After adding `LEAF-106` manually without the Ansible template, `SPINE-01` shows prefixes received from `LEAF-106`, yet neither `LEAF-101` nor `LEAF-102` imports `LEAF-106` routes into any VRF or L2VNI.',
        reportedTopology:
          '`LEAF-106` (`10.255.0.6`, iBGP AS `65001`) <-> `SPINE-01/02` (RR) <-> `LEAF-101/102` (`10.255.0.11/12`).',
        initialConstraints:
          'Do not modify `LEAF-101/102` VRF import/export RTs; inspect what `LEAF-106` attaches to outbound EVPN updates.'
      },
      stage2Probes: [
        {
          id: 'ev305-p1',
          label: 'Inspect `show bgp l2vpn evpn` detail on `SPINE-01` for `LEAF-106` and BGP neighbor config on `LEAF-106`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 0050.5688.0601\nshow running-config bgp | section 10.255.0.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show bgp l2vpn evpn 0050.5688.0601\n' +
            '  10.255.1.6 from 10.255.0.6 (10.255.0.6)\n' +
            '    Origin IGP, localpref 100, valid, internal, best\n' +
            '    ! Extcommunity: MISSING (no RT, no Encap:VXLAN, no Router-MAC!)\n' +
            'LEAF-106# show running-config bgp | section 10.255.0.1\n' +
            '  neighbor 10.255.0.1 remote-as 65001\n' +
            '    update-source loopback0\n' +
            '    address-family l2vpn evpn\n' +
            '      send-community\n' +
            '      ! missing: send-community extended',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-106` only configured `send-community` (standard communities) instead of `send-community extended` (or `both`). Without extended communities, BGP strips Route Targets, VXLAN Encapsulation (`Encap:8`), and Router-MAC—so remote leafs cannot import the route or encapsulate traffic.'
        },
        {
          id: 'ev305-p2',
          label: 'Compare `LEAF-101` neighbor `l2vpn evpn` config against `LEAF-106`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config bgp | section l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config bgp\n' +
            '  address-family l2vpn evpn\n' +
            '    send-community\n' +
            '    send-community extended',
          analysis:
            'Confirms `LEAF-101` sends both standard and extended communities while `LEAF-106` omitted `send-community extended`.'
        },
        {
          id: 'ev305-p3',
          label: 'Run `show nve peers` on `LEAF-106`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-106# show nve peers\n' +
            '! Empty — no NVE peers learned via CP because Type-3 IMET lacks RT/Encap',
          analysis:
            'Low-signal detour (+5 min MTTR): `show nve peers` is empty as a symptom of missing extended communities on EVPN Type-3 and Type-2 NLRI.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev305-h1',
          label: '`LEAF-106` omitted `send-community extended` under `address-family l2vpn evpn`, stripping all RTs, Encap-Type VXLAN, and Router-MAC attributes.',
          isCorrect: true,
          feedback:
            'Confirmed: `SPINE-01` shows zero `Extcommunity` attributes on `LEAF-106` routes and `LEAF-106` only has `send-community`.'
        },
        {
          id: 'ev305-h2',
          label: 'An inbound route-map on `SPINE-01` deleted the `Router-MAC` community.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-101` routes through the exact same `SPINE-01` neighbor group retain all extended communities.'
        },
        {
          id: 'ev305-h3',
          label: '`LEAF-106` lacks `nv overlay evpn` globally.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-106` established the `l2vpn evpn` session and originated Type-2 NLRIs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev305-a1',
            label: 'Manually attach static Route Targets on `SPINE-01` inbound route-map for `LEAF-106`.',
            isSafe: false,
            feedback:
              'Broken hack: `SPINE-01` cannot reconstruct per-VNI RTs, VXLAN Encapsulation (`8`), or `LEAF-106` Router-MAC accurately.'
          },
          {
            id: 'ev305-a2',
            label: 'Add `send-community extended` (and `send-community` / `both`) on `LEAF-106` for both `SPINE-01` and `SPINE-02` under `address-family l2vpn evpn`, soft-reset outbound BGP, and verify `Extcommunity` RT/Encap/RMAC arrive on `SPINE-01` and `LEAF-101`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores EVPN extended community propagation (`RT`, `Encap:8`, `Router-MAC`, `MAC Mobility`) so remote leafs import and program NVE adjacencies.'
          },
          {
            id: 'ev305-a3',
            label: 'Disable BGP `route-target` filtering on `LEAF-101` so it accepts routes with no RT.',
            isSafe: false,
            feedback:
              'Invalid: NX-OS EVPN still cannot map a community-less route into a specific L2VNI/L3VNI or resolve VXLAN Encap.'
          }
        ],
        preconditions: [
          'Check both `SPINE-01` (`10.255.0.1`) and `SPINE-02` (`10.255.0.2`) neighbor stanzas on `LEAF-106`.',
          'Prefer using a shared BGP `template peer` so individual neighbors cannot drift.'
        ],
        riskWarning:
          'Adding `send-community extended` triggers BGP soft-reconfiguration/refresh for `LEAF-106` EVPN prefixes without tearing down the TCP session.',
        fixCommands:
          '! On LEAF-106:\n' +
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  neighbor 10.255.0.1\n' +
          '   address-family l2vpn evpn\n' +
          '    send-community extended\n' +
          '  neighbor 10.255.0.2\n' +
          '   address-family l2vpn evpn\n' +
          '    send-community extended\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft out',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  neighbor 10.255.0.1\n' +
          '   address-family l2vpn evpn\n' +
          '    no send-community extended\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'SPINE-01# show bgp l2vpn evpn 0050.5688.0601\n' +
          '    Extcommunity:\n' +
          '      RT:65001:20100\n' +
          '      ENCAP:8\n' +
          '      Router MAC:0022.bdf8.1906',
        preventionSummary:
          'Enforce BGP peer-templates containing `send-community` and `send-community extended` on every Leaf and Spine EVPN peer rather than per-neighbor manual config.'
      }
    },
    uk: {
      title: 'Leaf-комутатор оголошує MAC хостів, але Spine бачить маршрути без Route Target і Encap',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після ручного додавання `LEAF-106` без шаблону Ansible `SPINE-01` бачить отримані від `LEAF-106` префікси, проте ані `LEAF-101`, ані `LEAF-102` не імпортують маршрути `LEAF-106` у жоден VRF чи L2VNI.',
        reportedTopology:
          '`LEAF-106` (`10.255.0.6`, iBGP AS `65001`) <-> `SPINE-01/02` (RR) <-> `LEAF-101/102` (`10.255.0.11/12`).',
        initialConstraints:
          'Не змінюйте RT імпорту/експорту VRF на `LEAF-101/102`; перевірте, які атрибути `LEAF-106` додає до вихідних оновлень EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev305-p1',
          label: 'Перевірити деталі `show bgp l2vpn evpn` на `SPINE-01` для `LEAF-106` і конфіг сусіда BGP на `LEAF-106`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `LEAF-106` вказано лише `send-community` (стандартні спільноти) замість `send-community extended`. Без extended communities BGP обрізає Route Target, VXLAN Encapsulation (`Encap:8`) і Router-MAC, тож віддалені leaf не можуть імпортувати маршрут.'
        },
        {
          id: 'ev305-p2',
          label: 'Порівняти конфігурацію `l2vpn evpn` на `LEAF-101` із `LEAF-106`',
          analysis:
            'Підтверджує, що `LEAF-101` надсилає обидва типи спільнот, тоді як `LEAF-106` пропустив `send-community extended`.'
        },
        {
          id: 'ev305-p3',
          label: 'Виконати `show nve peers` на `LEAF-106`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): список `show nve peers` порожній як наслідок відсутності розширених спільнот в EVPN Type-3 і Type-2.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev305-h1',
          label: 'На `LEAF-106` пропущено `send-community extended` у `address-family l2vpn evpn`, що видаляє всі RT, тип інкапсуляції VXLAN та атрибути Router-MAC.',
          feedback:
            'Підтверджено: `SPINE-01` показує відсутність `Extcommunity` на маршрутах `LEAF-106`, а на `LEAF-106` є лише `send-community`.'
        },
        {
          id: 'ev305-h2',
          label: 'Вхідна route-map на `SPINE-01` видалила спільноту `Router-MAC`.',
          feedback:
            'Спростовано: маршрути `LEAF-101` через той самий `SPINE-01` зберігають усі розширені спільноти.'
        },
        {
          id: 'ev305-h3',
          label: 'На `LEAF-106` глобально вимкнено `nv overlay evpn`.',
          feedback:
            'Спростовано: `LEAF-106` підняв сесію `l2vpn evpn` і генерує NLRI Type-2.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev305-a1',
            label: 'Вручну прикріпити статичні Route Target у вхідній route-map `SPINE-01` для `LEAF-106`.',
            feedback:
              'Хибний хак: `SPINE-01` не може коректно відновити RT для кожного VNI, VXLAN Encap (`8`) або Router-MAC `LEAF-106`.'
          },
          {
            id: 'ev305-a2',
            label: 'Додати `send-community extended` на `LEAF-106` для обох сусідів `SPINE-01` і `SPINE-02` у `address-family l2vpn evpn`, виконати soft-out і перевірити появу `Extcommunity` RT/Encap/RMAC на `SPINE-01` та `LEAF-101`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює передачу розширених спільнот EVPN (`RT`, `Encap:8`, `Router-MAC`).'
          },
          {
            id: 'ev305-a3',
            label: 'Вимкнути фільтрацію `route-target` на `LEAF-101`, щоб він приймав маршрути без RT.',
            feedback:
              'Неприпустимо: NX-OS EVPN не може зіставити маршрут без спільнот із конкретним L2VNI/L3VNI або VXLAN Encap.'
          }
        ],
        preconditions: [
          'Перевірте налаштування сусідів для обох `SPINE-01` (`10.255.0.1`) і `SPINE-02` (`10.255.0.2`) на `LEAF-106`.',
          'Надавайте перевагу спільному `template peer` BGP, щоб окремі сусіди не розходилися в конфігурації.'
        ],
        riskWarning:
          'Додавання `send-community extended` ініціює мʼяке оновлення маршрутів EVPN без розриву TCP-сесії.',
        preventionSummary:
          'Використовуйте BGP peer-template з обовʼязковими `send-community` і `send-community extended` на кожному вузлі Leaf та Spine.'
      }
    },
    pl: {
      title: 'Przełącznik Leaf rozgłasza adresy MAC hostów, ale Spine widzi trasy pozbawione Route Target i Encap',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po ręcznym dodaniu `LEAF-106` bez szablonu Ansible `SPINE-01` odbiera prefiksy od `LEAF-106`, jednak ani `LEAF-101`, ani `LEAF-102` nie importują tras z `LEAF-106` do żadnego VRF czy L2VNI.',
        reportedTopology:
          '`LEAF-106` (`10.255.0.6`, iBGP AS `65001`) <-> `SPINE-01/02` (RR) <-> `LEAF-101/102` (`10.255.0.11/12`).',
        initialConstraints:
          'Nie zmieniaj reguł RT import/export VRF na `LEAF-101/102`; sprawdź, jakie atrybuty `LEAF-106` dołącza do wychodzących aktualizacji EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev305-p1',
          label: 'Sprawdź szczegóły `show bgp l2vpn evpn` na `SPINE-01` dla `LEAF-106` oraz konfigurację sąsiada BGP na `LEAF-106`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-106` ma wyłącznie `send-community` (standardowe społeczności) zamiast `send-community extended`. Bez społeczności rozszerzonych BGP usuwa Route Targety, enkapsulację VXLAN (`Encap:8`) oraz Router-MAC, więc zdalne leafy nie importują trasy.'
        },
        {
          id: 'ev305-p2',
          label: 'Porównaj konfigurację `l2vpn evpn` na `LEAF-101` z `LEAF-106`',
          analysis:
            'Potwierdza, że `LEAF-101` wysyła oba typy społeczności, natomiast `LEAF-106` pominął `send-community extended`.'
        },
        {
          id: 'ev305-p3',
          label: 'Uruchom `show nve peers` na `LEAF-106`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): lista `show nve peers` jest pusta jako skutek braku rozszerzonych społeczności w EVPN Type-3 i Type-2.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev305-h1',
          label: '`LEAF-106` pominął `send-community extended` w `address-family l2vpn evpn`, co usuwa wszystkie atrybuty RT, Encap VXLAN i Router-MAC.',
          feedback:
            'Potwierdzone: `SPINE-01` nie widzi `Extcommunity` na trasach `LEAF-106`, a `LEAF-106` ma tylko `send-community`.'
        },
        {
          id: 'ev305-h2',
          label: 'Przychodząca route-map na `SPINE-01` usunęła społeczność `Router-MAC`.',
          feedback:
            'Obalone: trasy z `LEAF-101` przechodzące przez tego samego `SPINE-01` zachowują wszystkie rozszerzone społeczności.'
        },
        {
          id: 'ev305-h3',
          label: 'Na `LEAF-106` brakuje globalnego polecenia `nv overlay evpn`.',
          feedback:
            'Obalone: `LEAF-106` zestawił sesję `l2vpn evpn` i wygenerował NLRI Type-2.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev305-a1',
            label: 'Ręcznie dopisz statyczne Route Targety w przychodzącej route-map na `SPINE-01` dla `LEAF-106`.',
            feedback:
              'Błędne obejście: `SPINE-01` nie odtworzy poprawnie RT per VNI, VXLAN Encap (`8`) ani Router-MAC `LEAF-106`.'
          },
          {
            id: 'ev305-a2',
            label: 'Dodaj `send-community extended` na `LEAF-106` dla obu sąsiadów `SPINE-01` i `SPINE-02` w `address-family l2vpn evpn`, wykonaj soft-out i potwierdź pojawienie się `Extcommunity` RT/Encap/RMAC na `SPINE-01` oraz `LEAF-101`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca propagację rozszerzonych społeczności EVPN (`RT`, `Encap:8`, `Router-MAC`).'
          },
          {
            id: 'ev305-a3',
            label: 'Wyłącz filtrowanie `route-target` na `LEAF-101`, aby przyjmował trasy bez RT.',
            feedback:
              'Nieprawidłowe: NX-OS EVPN nie potrafi przypisać trasy bez społeczności do właściwego L2VNI/L3VNI ani enkapsulacji VXLAN.'
          }
        ],
        preconditions: [
          'Sprawdź konfigurację obu sąsiadów `SPINE-01` (`10.255.0.1`) i `SPINE-02` (`10.255.0.2`) na `LEAF-106`.',
          'Używaj wspólnego `template peer` BGP, aby pojedynczy sąsiedzi nie odbiegali od standardu.'
        ],
        riskWarning:
          'Dodanie `send-community extended` wywoła miękkie odświeżenie prefiksów EVPN dla `LEAF-106` bez zrywania sesji TCP.',
        preventionSummary:
          'Wymuszaj szablony `peer-template` BGP z `send-community` i `send-community extended` na każdym przełączniku Leaf i Spine.'
      }
    }
  });

  // 306. EVPN Control-Plane: eBGP Spine missing next-hop-unchanged
  addSim({
    id: 'evpn-sim-306',
    topicRef: 'cisco/evpn5d2b-cp-ebgp-evpn-designs',
    en: {
      title: 'eBGP EVPN Spine Replacement Causes All Cross-Rack VXLAN Packets to Hairpin and Drop on Spine',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'In an eBGP-overlay EVPN fabric (one AS per Leaf, Spine AS `65000`), replacing `SPINE-01` broke all east-west overlay traffic that hashes or converges onto `SPINE-01`, while `show nve peers` on `LEAF-101` mysteriously lists `SPINE-01` (`10.255.0.1`) instead of `LEAF-102` VTEP (`10.255.1.2`).',
        reportedTopology:
          '`LEAF-101` (AS `65101`, `Lo1` `10.255.1.1`) <-> `SPINE-01` (AS `65000`, `Lo0` `10.255.0.1`) <-> `LEAF-102` (AS `65102`, `Lo1` `10.255.1.2`).',
        initialConstraints:
          'Spines must never have an `interface nve1` VTEP; keep eBGP overlay topology intact and restore direct Leaf-to-Leaf VXLAN next-hops.'
      },
      stage2Probes: [
        {
          id: 'ev306-p1',
          label: 'Inspect `show bgp l2vpn evpn` next-hops on `LEAF-101` and `SPINE-01` eBGP EVPN config',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 10.40.1.10\nshow running-config bgp | section l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.40.1.10\n' +
            '  10.255.0.1 from 10.255.0.1 (10.255.0.1)\n' +
            '    ! Next-hop was rewritten to SPINE-01 Lo0 (10.255.0.1) instead of LEAF-102 Lo1 (10.255.1.2)!\n' +
            'SPINE-01# show running-config bgp | section l2vpn evpn\n' +
            '  neighbor 10.255.0.11 remote-as 65101\n' +
            '    address-family l2vpn evpn\n' +
            '      send-community extended\n' +
            '      ! missing: next-hop-unchanged (or route-map SET-NH-UNCHANGED out)',
          analysis:
            'High-signal isolation (+2 min MTTR): Standard eBGP rewrites `NEXT_HOP` to itself (`10.255.0.1`) on advertisement. Because `SPINE-01` omitted `next-hop-unchanged` under `address-family l2vpn evpn`, `LEAF-101` encapsulates VXLAN packets to `SPINE-01` (which has no `nve1`!) instead of `LEAF-102` (`10.255.1.2`).'
        },
        {
          id: 'ev306-p2',
          label: 'Compare `SPINE-02` eBGP `l2vpn evpn` config with `SPINE-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config bgp | section 10.255.0.11',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-02# show running-config bgp\n' +
            '  address-family l2vpn evpn\n' +
            '    next-hop-unchanged',
          analysis:
            'Confirms `SPINE-02` preserves the originating Leaf VTEP IP using `next-hop-unchanged`, whereas `SPINE-01` omitted it during replacement.'
        },
        {
          id: 'ev306-p3',
          label: 'Check `show ip ospf neighbors` or underlay eBGP reachability to `10.255.1.2` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip route 10.255.1.2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route 10.255.1.2\n' +
            '10.255.1.2/32 reachable via underlay.',
          analysis:
            'Low-signal detour (+5 min MTTR): Underlay reachability to `10.255.1.2` is completely fine; `LEAF-101` simply never uses it because eBGP overwrote the EVPN next-hop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev306-h1',
          label: 'Replacement `SPINE-01` lacks `next-hop-unchanged` on its eBGP `l2vpn evpn` neighbor configs, causing it to overwrite Leaf VTEP next-hops with its own `Lo0`.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-101` receives `SPINE-01` (`10.255.0.1`) as the EVPN next-hop and `SPINE-01` omits `next-hop-unchanged`.'
        },
        {
          id: 'ev306-h2',
          label: '`SPINE-01` is missing `retain route-target all` under `l2vpn evpn`.',
          isCorrect: false,
          feedback:
            'Disproved: `SPINE-01` already receives and reflects the routes; it just rewrites their `NEXT_HOP` attribute.'
        },
        {
          id: 'ev306-h3',
          label: 'eBGP `as-path` loop prevention on `LEAF-101` is dropping routes from `LEAF-102`.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-101` (AS 65101) and `LEAF-102` (AS 65102) have distinct ASNs and the route is installed in `LEAF-101` BGP table with wrong next-hop `10.255.0.1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev306-a1',
            label: 'Create `interface nve1` on `SPINE-01` so it acts as a VTEP transit relay.',
            isSafe: false,
            feedback:
              'Architecture violation: breaks Spine pure-transport design, creates scalability bottlenecks, and violates constraints.'
          },
          {
            id: 'ev306-a2',
            label: 'Configure `next-hop-unchanged` (or apply it via the shared Leaf EVPN peer-template) under `address-family l2vpn evpn` on `SPINE-01`, soft-reset outbound BGP, and verify `LEAF-101` shows `10.255.1.2` as next-hop and NVE peer.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores true eBGP Spine pass-through behavior so Leafs encapsulate VXLAN directly to remote Leaf VTEPs.'
          },
          {
            id: 'ev306-a3',
            label: 'Set `ebgp-multihop 2` on `LEAF-101` without changing `SPINE-01`.',
            isSafe: false,
            feedback:
              'Ineffective: `ebgp-multihop` is already up; it does not stop `SPINE-01` from rewriting `NEXT_HOP` on eBGP advertisements.'
          }
        ],
        preconditions: [
          'Verify `retain route-target all` and `send-community extended` are also present on `SPINE-01` peer-template.',
          'Remember: if Leafs share the same AS (not here), `allowas-in` would also be required, whereas here Leafs have distinct ASNs.'
        ],
        riskWarning:
          'Applying `next-hop-unchanged` and running `clear bgp l2vpn evpn * soft out` shifts NVE peer adjacencies off `10.255.0.1` onto true Leaf VTEPs (`10.255.1.x`).',
        fixCommands:
          '! On SPINE-01:\n' +
          'configure terminal\n' +
          ' router bgp 65000\n' +
          '  template peer EVPN-LEAF\n' +
          '   address-family l2vpn evpn\n' +
          '    send-community extended\n' +
          '    next-hop-unchanged\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft out',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65000\n' +
          '  template peer EVPN-LEAF\n' +
          '   address-family l2vpn evpn\n' +
          '    no next-hop-unchanged\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show bgp l2vpn evpn 10.40.1.10\n' +
          '  10.255.1.2 from 10.255.0.1 (10.255.0.1)\n' +
          'LEAF-101# show nve peers\n' +
          'nve1  10.255.1.2  Up  CP  00:00:12  0022.bdf8.1902',
        preventionSummary:
          'Keep `next-hop-unchanged` + `send-community extended` inside the eBGP Spine EVPN peer-template and verify `show nve peers` contains only Leaf VTEP IPs after Spine RMAs.'
      }
    },
    uk: {
      title: 'Заміна Spine в eBGP EVPN змушує весь міжстійковий трафік VXLAN петляти на Spine і губитися',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У фабриці eBGP EVPN (окрема AS на кожен Leaf, AS Spine `65000`) заміна `SPINE-01` порушила весь оверлейний трафік east-west через `SPINE-01`, а `show nve peers` на `LEAF-101` дивним чином показує `SPINE-01` (`10.255.0.1`) замість VTEP `LEAF-102` (`10.255.1.2`).',
        reportedTopology:
          '`LEAF-101` (AS `65101`, `Lo1` `10.255.1.1`) <-> `SPINE-01` (AS `65000`, `Lo0` `10.255.0.1`) <-> `LEAF-102` (AS `65102`, `Lo1` `10.255.1.2`).',
        initialConstraints:
          'На комутаторах Spine не повинно бути `interface nve1`; збережіть топологію eBGP і відновіть прямі next-hop VTEP між Leaf.'
      },
      stage2Probes: [
        {
          id: 'ev306-p1',
          label: 'Перевірити next-hop у `show bgp l2vpn evpn` на `LEAF-101` і конфіг eBGP EVPN на `SPINE-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): стандартний eBGP перезаписує `NEXT_HOP` на себе (`10.255.0.1`). Оскільки на `SPINE-01` пропущено `next-hop-unchanged` у `address-family l2vpn evpn`, `LEAF-101` інкапсулює VXLAN на `SPINE-01` (де немає `nve1`!) замість `LEAF-102` (`10.255.1.2`).'
        },
        {
          id: 'ev306-p2',
          label: 'Порівняти конфігурацію eBGP `l2vpn evpn` на `SPINE-02` зі `SPINE-01`',
          analysis:
            'Підтверджує, що `SPINE-02` зберігає початковий IP VTEP за допомогою `next-hop-unchanged`, тоді як `SPINE-01` пропустив цю команду при заміні.'
        },
        {
          id: 'ev306-p3',
          label: 'Перевірити досяжність `10.255.1.2` в underlay на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): досяжність `10.255.1.2` в underlay повністю справна; `LEAF-101` просто не використовує її через перезапис next-hop у eBGP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev306-h1',
          label: 'На заміненому `SPINE-01` відсутній `next-hop-unchanged` у налаштуваннях сусідів eBGP `l2vpn evpn`, через що він підміняє next-hop VTEP своєю адресою `Lo0`.',
          feedback:
            'Підтверджено: `LEAF-101` отримує `SPINE-01` (`10.255.0.1`) як next-hop EVPN, а на `SPINE-01` немає `next-hop-unchanged`.'
        },
        {
          id: 'ev306-h2',
          label: 'На `SPINE-01` відсутній `retain route-target all` у `l2vpn evpn`.',
          feedback:
            'Спростовано: `SPINE-01` приймає та передає маршрути, лише перезаписуючи атрибут `NEXT_HOP`.'
        },
        {
          id: 'ev306-h3',
          label: 'Механізм запобігання петлям `as-path` у eBGP на `LEAF-101` відкидає маршрути від `LEAF-102`.',
          feedback:
            'Спростовано: `LEAF-101` (AS 65101) і `LEAF-102` (AS 65102) мають різні AS, і маршрут встановлено на `LEAF-101` із хибним next-hop `10.255.0.1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev306-a1',
            label: 'Створити `interface nve1` на `SPINE-01`, щоб він працював як транзитний VTEP.',
            feedback:
              'Порушення архітектури: ламає чисто транспортну роль Spine і суперечить обмеженням.'
          },
          {
            id: 'ev306-a2',
            label: 'Додати `next-hop-unchanged` у `address-family l2vpn evpn` (через шаблон EVPN) на `SPINE-01`, оновити вихідний BGP і переконатися, що `LEAF-101` показує `10.255.1.2` як next-hop і NVE peer.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює прозору передачу next-hop на eBGP Spine, щоб Leaf інкапсулювали VXLAN напряму між собою.'
          },
          {
            id: 'ev306-a3',
            label: 'Увімкнути `ebgp-multihop 2` на `LEAF-101` без змін на `SPINE-01`.',
            feedback:
              'Неефективно: `ebgp-multihop` уже працює і не заважає `SPINE-01` перезаписувати `NEXT_HOP`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `retain route-target all` і `send-community extended` також присутні в шаблоні `SPINE-01`.',
          'Перевірте вивід сусідів на обох Leaf після оновлення.'
        ],
        riskWarning:
          'Застосування `next-hop-unchanged` і `clear bgp l2vpn evpn * soft out` перемкне сусідства NVE з `10.255.0.1` на реальні Leaf VTEP (`10.255.1.x`).',
        preventionSummary:
          'Зберігайте `next-hop-unchanged` і `send-community extended` у шаблоні eBGP Spine EVPN і перевіряйте, що `show nve peers` містить лише адреси Leaf VTEP після заміни Spine.'
      }
    },
    pl: {
      title: 'Wymiana Spine w eBGP EVPN powoduje kierowanie całego ruchu VXLAN na Spine i jego utratę',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W sieci fabric eBGP EVPN (osobny AS na każdy Leaf, Spine AS `65000`) wymiana `SPINE-01` zepsuła cały ruch overlay east-west przechodzący przez `SPINE-01`, a `show nve peers` na `LEAF-101` wskazuje na `SPINE-01` (`10.255.0.1`) zamiast VTEP `LEAF-102` (`10.255.1.2`).',
        reportedTopology:
          '`LEAF-101` (AS `65101`, `Lo1` `10.255.1.1`) <-> `SPINE-01` (AS `65000`, `Lo0` `10.255.0.1`) <-> `LEAF-102` (AS `65102`, `Lo1` `10.255.1.2`).',
        initialConstraints:
          'Przełączniki Spine nie mogą mieć `interface nve1`; zachowaj topologię eBGP i przywróć bezpośrednie next-hopy VTEP między Leafami.'
      },
      stage2Probes: [
        {
          id: 'ev306-p1',
          label: 'Sprawdź next-hopy w `show bgp l2vpn evpn` na `LEAF-101` oraz konfigurację eBGP EVPN na `SPINE-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): standardowe eBGP nadpisuje `NEXT_HOP` na własny adres (`10.255.0.1`). Ponieważ `SPINE-01` pominął `next-hop-unchanged` w `address-family l2vpn evpn`, `LEAF-101` enkapsuluje VXLAN do `SPINE-01` (który nie ma `nve1`!) zamiast do `LEAF-102` (`10.255.1.2`).'
        },
        {
          id: 'ev306-p2',
          label: 'Porównaj konfigurację eBGP `l2vpn evpn` na `SPINE-02` ze `SPINE-01`',
          analysis:
            'Potwierdza, że `SPINE-02` zachowuje oryginalne IP VTEP dzięki `next-hop-unchanged`, natomiast `SPINE-01` pominął tę opcję podczas wymiany.'
        },
        {
          id: 'ev306-p3',
          label: 'Sprawdź osiągalność `10.255.1.2` w underlay na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): osiągalność `10.255.1.2` w underlay działa poprawnie; `LEAF-101` jej nie używa z powodu nadpisania next-hopu w eBGP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev306-h1',
          label: 'Wymieniony `SPINE-01` nie ma `next-hop-unchanged` w konfiguracji sąsiadów eBGP `l2vpn evpn`, przez co zastępuje next-hopy VTEP własnym adresem `Lo0`.',
          feedback:
            'Potwierdzone: `LEAF-101` otrzymuje `SPINE-01` (`10.255.0.1`) jako next-hop EVPN, a `SPINE-01` nie posiada `next-hop-unchanged`.'
        },
        {
          id: 'ev306-h2',
          label: 'Na `SPINE-01` brakuje `retain route-target all` w `l2vpn evpn`.',
          feedback:
            'Obalone: `SPINE-01` odbiera i przekazuje trasy, lecz nadpisuje w nich atrybut `NEXT_HOP`.'
        },
        {
          id: 'ev306-h3',
          label: 'Ochrona pętli `as-path` w eBGP na `LEAF-101` odrzuca trasy od `LEAF-102`.',
          feedback:
            'Obalone: `LEAF-101` (AS 65101) i `LEAF-102` (AS 65102) mają różne AS, a trasa jest obecna na `LEAF-101` z błędnym next-hopem `10.255.0.1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev306-a1',
            label: 'Utwórz `interface nve1` na `SPINE-01`, aby pełnił rolę tranzytowego VTEP.',
            feedback:
              'Naruszenie architektury: łamie rolę czystego transportu Spine i jest niezgodne z wymaganiami.'
          },
          {
            id: 'ev306-a2',
            label: 'Skonfiguruj `next-hop-unchanged` w `address-family l2vpn evpn` (w szablonie EVPN) na `SPINE-01`, wykonaj miękkie odświeżenie BGP i sprawdź, czy `LEAF-101` wskazuje `10.255.1.2` jako next-hop i NVE peer.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca przezroczyste przekazywanie next-hopu przez Spine w eBGP, dzięki czemu Leafy enkapsulują ruch bezpośrednio do docelowych VTEP.'
          },
          {
            id: 'ev306-a3',
            label: 'Ustaw `ebgp-multihop 2` na `LEAF-101` bez zmian na `SPINE-01`.',
            feedback:
              'Nieskuteczne: `ebgp-multihop` już działa i nie powstrzymuje `SPINE-01` przed nadpisywaniem `NEXT_HOP`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `retain route-target all` i `send-community extended` są również obecne w szablonie `SPINE-01`.',
          'Sprawdź stan sesji i adresów VTEP na Leafach po odświeżeniu.'
        ],
        riskWarning:
          'Włączenie `next-hop-unchanged` i `clear bgp l2vpn evpn * soft out` przełączy relacje NVE z `10.255.0.1` na właściwe adresy VTEP Leafów (`10.255.1.x`).',
        preventionSummary:
          'Trzymaj `next-hop-unchanged` i `send-community extended` w szablonie eBGP Spine EVPN i sprawdzaj po wymianach RMA, czy `show nve peers` zawiera wyłącznie adresy VTEP Leafów.'
      }
    }
  });

  // 307. EVPN Control-Plane: Inbound route-map stripping RT
  addSim({
    id: 'evpn-sim-307',
    topicRef: 'cisco/evpn5d2b-cp-policy-filtering-traps',
    en: {
      title: 'Inter-Subnet Tenant Routing Breaks After Border Policy Update While Intra-VLAN Traffic Still Works',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After an engineer added a security route-map on `LEAF-201` to tag external prefixes from `SPINE-01`, same-VLAN hosts continue communicating across pods, yet inter-VLAN symmetric IRB routing to VRF `FINANCE` prefixes on `LEAF-201` stopped completely.',
        reportedTopology:
          '`FIN-APP` (`10.90.10.15`, VLAN 101, L2VNI `20101`) on `LEAF-101` <-> `SPINE-01/02` <-> `LEAF-201` (`FIN-DB` `10.90.20.25`, VLAN 102, L2VNI `20102`, L3VNI `50001` VRF `FINANCE`).',
        initialConstraints:
          'Do not delete the entire VRF `FINANCE` configuration; inspect why L3VNI/Type-5 or Type-2 IRB import stopped on `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev307-p1',
          label: 'Inspect `show running-config bgp` neighbor route-maps and `show bgp l2vpn evpn` extcommunities on `LEAF-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config bgp | section l2vpn evpn\nshow running-config route-map TAG-SPINE-IN',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show running-config bgp | section l2vpn evpn\n' +
            '  neighbor 10.255.0.1\n' +
            '    address-family l2vpn evpn\n' +
            '      route-map TAG-SPINE-IN in\n' +
            'LEAF-201# show running-config route-map TAG-SPINE-IN\n' +
            'route-map TAG-SPINE-IN permit 10\n' +
            '  set extcommunity rt 65001:20102\n' +
            '  ! Missing "additive" keyword! Overwrote RT:65001:50001 (L3VNI VRF FINANCE) and Encap/RMAC!',
          analysis:
            'High-signal isolation (+2 min MTTR): `set extcommunity rt 65001:20102` WITHOUT the `additive` keyword on the EVPN inbound route-map overwrote all existing extended communities on incoming routes—wiping `RT:65001:50001` (VRF `FINANCE` L3VNI) as well as `ENCAP:8` and `Router MAC` for L3 routes.'
        },
        {
          id: 'ev307-p2',
          label: 'Check `show bgp l2vpn evpn vrf FINANCE` and `show ip route vrf FINANCE` on `LEAF-201`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route vrf FINANCE 10.90.10.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show ip route vrf FINANCE 10.90.10.0/24\n' +
            '% Route not found (Type-2 /32 and Type-5 prefixes from SPINE-01 never imported into VRF FINANCE)',
          analysis:
            'Confirms `LEAF-201` fails to import `10.90.10.0/24` and `10.90.10.15/32` into VRF `FINANCE` because `RT:65001:50001` was stripped on receipt.'
        },
        {
          id: 'ev307-p3',
          label: 'Check `show vrf FINANCE detail` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vrf FINANCE detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show vrf FINANCE detail\n' +
            'VNI: 50001, Import/Export RT: 65001:50001',
          analysis:
            'Low-signal detour (+5 min MTTR): `LEAF-101` VRF RT config is untouched; the extended community erasure happens inbound at `LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev307-h1',
          label: 'Inbound `route-map TAG-SPINE-IN` on `LEAF-201` `l2vpn evpn` used `set extcommunity rt ...` without `additive`, erasing VRF `FINANCE` RTs, `ENCAP:8`, and `Router MAC`.',
          isCorrect: true,
          feedback:
            'Confirmed: `TAG-SPINE-IN` overwrote inbound extended communities, preventing VRF `FINANCE` import.'
        },
        {
          id: 'ev307-h2',
          label: '`L3VNI 50001` is missing `associate-vrf` on `LEAF-201`.',
          isCorrect: false,
          feedback:
            'Disproved: inter-VLAN routing worked until the route-map change; `TAG-SPINE-IN` directly strips `RT:65001:50001`.'
        },
        {
          id: 'ev307-h3',
          label: '`SPINE-01` failed to reflect Type-5 routes because `retain route-target all` was disabled.',
          isCorrect: false,
          feedback:
            'Disproved: only `LEAF-201` inbound policy was modified, and intra-VLAN traffic works.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev307-a1',
            label: 'Add `additive` to `set extcommunity rt 65001:20102 additive` while keeping the route-map on `l2vpn evpn` peering.',
            isSafe: false,
            feedback:
              'Still dangerous: blindly tagging every incoming EVPN route with L2VNI `20102` RT leaks unrelated tenant MACs into VLAN 102.'
          },
          {
            id: 'ev307-a2',
            label: 'Remove `route-map TAG-SPINE-IN in` from the internal `l2vpn evpn` neighbor on `LEAF-201` (policies belong on VRF-Lite/IPv4 edge peers or scoped `route-map ... additive` per VRF, never blanket-applied to EVPN overlay peering), soft-refresh BGP, and verify `VRF FINANCE` routes return.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores unaltered EVPN extended communities (`RT`, `ENCAP:8`, `Router MAC`) so VRF `FINANCE` re-imports all IRB/Type-5 routes cleanly.'
          },
          {
            id: 'ev307-a3',
            label: 'Add `route-target import 65001:20102` under `vrf context FINANCE` on `LEAF-201`.',
            isSafe: false,
            feedback:
              'Broken: `TAG-SPINE-IN` also wiped `ENCAP:8` and `Router MAC`, and mixing L2VNI RT into L3VRF breaks fabric isolation.'
          }
        ],
        preconditions: [
          'Verify whether `TAG-SPINE-IN` was also applied to `10.255.0.2` (`SPINE-02`) on `LEAF-201`.',
          'Confirm why the engineer added `TAG-SPINE-IN` so any legitimate BGP tagging requirement is placed on the IPv4 VRF-Lite external session instead.'
        ],
        riskWarning:
          'Removing the inbound EVPN route-map and issuing `clear bgp l2vpn evpn * soft in` immediately re-imports VRF `FINANCE` routes and restores L3VNI traffic.',
        fixCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  neighbor 10.255.0.1\n' +
          '   address-family l2vpn evpn\n' +
          '    no route-map TAG-SPINE-IN in\n' +
          'end\n' +
          'clear bgp l2vpn evpn 10.255.0.1 soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  neighbor 10.255.0.1\n' +
          '   address-family l2vpn evpn\n' +
          '    route-map TAG-SPINE-IN in\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-201# show ip route vrf FINANCE 10.90.10.0/24\n' +
          '10.90.10.0/24, ubest/mbest: 1/0\n' +
          '    *via 10.255.1.11%default, [200/0], 00:00:08, bgp-65001, internal, tag 65001 (evpn) segid: 50001 tunnelid: 0xaff010b encap: VXLAN',
        preventionSummary:
          'Never apply blanket `set extcommunity` route-maps without `additive` on `l2vpn evpn` sessions; keep routing policies inside per-VRF IPv4 address-families or VRF-Lite handoffs.'
      }
    },
    uk: {
      title: 'Міжпідмережева маршрутизація тенанта зупинилася після оновлення політики, тоді як трафік усередині VLAN працює',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після того як інженер додав route-map безпеки на `LEAF-201` для тегування префіксів від `SPINE-01`, хости в одному VLAN далі спілкуються між подами, але між-VLAN маршрутизація симетричного IRB до префіксів VRF `FINANCE` на `LEAF-201` повністю зникла.',
        reportedTopology:
          '`FIN-APP` (`10.90.10.15`, VLAN 101, L2VNI `20101`) на `LEAF-101` <-> `SPINE-01/02` <-> `LEAF-201` (`FIN-DB` `10.90.20.25`, VLAN 102, L2VNI `20102`, L3VNI `50001` VRF `FINANCE`).',
        initialConstraints:
          'Не видаляйте всю конфігурацію VRF `FINANCE`; зʼясуйте, чому імпорт L3VNI/Type-5 або Type-2 IRB припинився на `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev307-p1',
          label: 'Перевірити route-map сусіда у `show running-config bgp` та розширені спільноти на `LEAF-201`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): команда `set extcommunity rt 65001:20102` БЕЗ ключового слова `additive` у вхідній route-map EVPN перезаписала всі наявні розширені спільноти — стерши `RT:65001:50001` (L3VNI VRF `FINANCE`), `ENCAP:8` і `Router MAC`.'
        },
        {
          id: 'ev307-p2',
          label: 'Перевірити `show ip route vrf FINANCE 10.90.10.0/24` на `LEAF-201`',
          analysis:
            'Підтверджує, що `LEAF-201` не імпортує `10.90.10.0/24` і `10.90.10.15/32` у VRF `FINANCE`, бо `RT:65001:50001` знищено при прийомі.'
        },
        {
          id: 'ev307-p3',
          label: 'Перевірити `show vrf FINANCE detail` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): налаштування RT на `LEAF-101` не змінювалися; стирання спільнот відбувається на вході `LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev307-h1',
          label: 'Вхідна `route-map TAG-SPINE-IN` на `LEAF-201` для `l2vpn evpn` використала `set extcommunity rt ...` без `additive`, стерши RT VRF `FINANCE`, `ENCAP:8` і `Router MAC`.',
          feedback:
            'Підтверджено: `TAG-SPINE-IN` перезаписала вхідні розширені спільноти, заблокувавши імпорт у VRF `FINANCE`.'
        },
        {
          id: 'ev307-h2',
          label: 'На `LEAF-201` у `L3VNI 50001` відсутнє `associate-vrf`.',
          feedback:
            'Спростовано: маршрутизація між VLAN працювала до додавання route-map; `TAG-SPINE-IN` безпосередньо стирає `RT:65001:50001`.'
        },
        {
          id: 'ev307-h3',
          label: '`SPINE-01` не передає маршрути Type-5 через вимкнений `retain route-target all`.',
          feedback:
            'Спростовано: змінювалася лише вхідна політика на `LEAF-201`, а трафік усередині VLAN працює.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev307-a1',
            label: 'Додати `additive` до `set extcommunity rt 65001:20102 additive`, залишивши route-map на пірингу `l2vpn evpn`.',
            feedback:
              'Усе ще небезпечно: масове додавання RT L2VNI `20102` до кожного вхідного маршруту EVPN спричинить витік чужих MAC-адрес у VLAN 102.'
          },
          {
            id: 'ev307-a2',
            label: 'Видалити `route-map TAG-SPINE-IN in` із внутрішнього сусіда `l2vpn evpn` на `LEAF-201`, виконати мʼяке оновлення BGP і перевірити повернення маршрутів VRF `FINANCE`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює незмінені розширені спільноти EVPN (`RT`, `ENCAP:8`, `Router MAC`), повертаючи маршрути VRF `FINANCE`.'
          },
          {
            id: 'ev307-a3',
            label: 'Додати `route-target import 65001:20102` у `vrf context FINANCE` на `LEAF-201`.',
            feedback:
              'Помилка: `TAG-SPINE-IN` також стерла `ENCAP:8` і `Router MAC`, а змішування RT L2VNI в L3VRF порушує ізоляцію.'
          }
        ],
        preconditions: [
          'Перевірте, чи не застосовано `TAG-SPINE-IN` також до `10.255.0.2` (`SPINE-02`) на `LEAF-201`.',
          'Перенесіть легітимне тегування зовнішніх префіксів на IPv4-сесію VRF-Lite замість EVPN overlay.'
        ],
        riskWarning:
          'Видалення вхідної route-map EVPN і `clear bgp l2vpn evpn * soft in` негайно відновить імпорт маршрутів VRF `FINANCE` та трафік L3VNI.',
        preventionSummary:
          'Ніколи не застосовуйте загальні `set extcommunity` без `additive` на сесіях `l2vpn evpn`; тримайте політики маршрутизації на межі VRF-Lite або IPv4 VRF.'
      }
    },
    pl: {
      title: 'Routing między podsieciami najemcy przestał działać po aktualizacji polityki, gdy ruch wewnątrz VLAN działa',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po dodaniu przez inżyniera mapy tras bezpieczeństwa na `LEAF-201` do znakowania prefiksów ze `SPINE-01`, hosty w tym samym VLAN nadal komunikują się między podami, ale routing między-VLAN symetrycznego IRB do prefiksów VRF `FINANCE` na `LEAF-201` całkowicie stanął.',
        reportedTopology:
          '`FIN-APP` (`10.90.10.15`, VLAN 101, L2VNI `20101`) na `LEAF-101` <-> `SPINE-01/02` <-> `LEAF-201` (`FIN-DB` `10.90.20.25`, VLAN 102, L2VNI `20102`, L3VNI `50001` VRF `FINANCE`).',
        initialConstraints:
          'Nie usuwaj całej konfiguracji VRF `FINANCE`; ustal, dlaczego import L3VNI/Type-5 lub Type-2 IRB zatrzymał się na `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev307-p1',
          label: 'Sprawdź route-map sąsiada w `show running-config bgp` i społeczności rozszerzone na `LEAF-201`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): polecenie `set extcommunity rt 65001:20102` BEZ słowa kluczowego `additive` w przychodzącej route-map EVPN nadpisało wszystkie istniejące społeczności rozszerzone — usuwając `RT:65001:50001` (L3VNI VRF `FINANCE`), `ENCAP:8` i `Router MAC`.'
        },
        {
          id: 'ev307-p2',
          label: 'Sprawdź `show ip route vrf FINANCE 10.90.10.0/24` na `LEAF-201`',
          analysis:
            'Potwierdza, że `LEAF-201` nie importuje `10.90.10.0/24` ani `10.90.10.15/32` do VRF `FINANCE`, ponieważ `RT:65001:50001` został wycięty przy odbiorze.'
        },
        {
          id: 'ev307-p3',
          label: 'Sprawdź `show vrf FINANCE detail` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): konfiguracja RT na `LEAF-101` jest nienaruszona; wyczyszczenie społeczności następuje na wejściu `LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev307-h1',
          label: 'Przychodząca `route-map TAG-SPINE-IN` na `LEAF-201` dla `l2vpn evpn` użyła `set extcommunity rt ...` bez `additive`, kasując RT VRF `FINANCE`, `ENCAP:8` i `Router MAC`.',
          feedback:
            'Potwierdzone: `TAG-SPINE-IN` nadpisała przychodzące społeczności rozszerzone, blokując import do VRF `FINANCE`.'
        },
        {
          id: 'ev307-h2',
          label: 'Na `LEAF-201` w `L3VNI 50001` brakuje `associate-vrf`.',
          feedback:
            'Obalone: routing między-VLAN działał do czasu zmiany route-map; `TAG-SPINE-IN` bezpośrednio kasuje `RT:65001:50001`.'
        },
        {
          id: 'ev307-h3',
          label: '`SPINE-01` przestał odbijać trasy Type-5 przez wyłączone `retain route-target all`.',
          feedback:
            'Obalone: zmodyfikowano jedynie politykę przychodzącą na `LEAF-201`, a ruch wewnątrz VLAN działa.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev307-a1',
            label: 'Dopisz `additive` do `set extcommunity rt 65001:20102 additive`, pozostawiając route-map na sesji `l2vpn evpn`.',
            feedback:
              'Nadal groźne: masowe dopisywanie RT L2VNI `20102` do każdej przychodzącej trasy EVPN spowoduje wyciek obcych MAC-ów do VLAN 102.'
          },
          {
            id: 'ev307-a2',
            label: 'Usuń `route-map TAG-SPINE-IN in` z wewnętrznego sąsiada `l2vpn evpn` na `LEAF-201`, odśwież BGP i potwierdź powrót tras VRF `FINANCE`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca niezmienione społeczności rozszerzone EVPN (`RT`, `ENCAP:8`, `Router MAC`), umożliwiając ponowny import tras VRF `FINANCE`.'
          },
          {
            id: 'ev307-a3',
            label: 'Dodaj `route-target import 65001:20102` w `vrf context FINANCE` na `LEAF-201`.',
            feedback:
              'Błędne: `TAG-SPINE-IN` skasowała także `ENCAP:8` i `Router MAC`, a mieszanie RT L2VNI w L3VRF narusza izolację.'
          }
        ],
        preconditions: [
          'Sprawdź, czy `TAG-SPINE-IN` nie została przypisana również do `10.255.0.2` (`SPINE-02`) na `LEAF-201`.',
          'Przenieś ewentualne znakowanie tras zewnętrznych na sesję IPv4 VRF-Lite zamiast overlay EVPN.'
        ],
        riskWarning:
          'Usunięcie przychodzącej route-map EVPN i `clear bgp l2vpn evpn * soft in` natychmiast przywróci import tras VRF `FINANCE` oraz ruch L3VNI.',
        preventionSummary:
          'Nigdy nie stosuj ogólnych `set extcommunity` bez `additive` na sesjach `l2vpn evpn`; polityki trasowania umieszczaj na sesjach IPv4 VRF-Lite lub wewnątrz VRF.'
      }
    }
  });

  // 308. EVPN Control-Plane: RD collision / policy block
  addSim({
    id: 'evpn-sim-308',
    topicRef: 'cisco/evpn5d2b-cp-rd-vs-rt-separation',
    en: {
      title: 'Two Tenants Share One Border Leaf Pair Yet Only One Tenant Subnet Survives in Spine EVPN Table',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After onboarding VRF `MFG-OT` onto Border Leafs `BL-01` and `BL-02` alongside existing VRF `CORP-IT`, default routes and overlapping `10.10.0.0/24` services from one tenant abruptly disappear on `SPINE-01` whenever the other tenant advertises.',
        reportedTopology:
          '`BL-01` / `BL-02` (hosting VRF `CORP-IT` L3VNI `50010` and VRF `MFG-OT` L3VNI `50020`) <-> `SPINE-01/02` (RR) <-> Compute Leafs.',
        initialConstraints:
          'Both tenants must be allowed overlapping RFC 1918 space (`10.10.0.0/24`) without leaking between VRFs.'
      },
      stage2Probes: [
        {
          id: 'ev308-p1',
          label: 'Inspect `show vrf detail` and `show bgp l2vpn evpn` RD prefixes for `10.10.0.0/24` on `BL-01` and `SPINE-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vrf CORP-IT\nshow running-config vrf MFG-OT\nshow bgp l2vpn evpn 10.10.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show running-config vrf CORP-IT\n' +
            'vrf context CORP-IT\n' +
            '  vni 50010\n' +
            '  rd 10.255.0.21:100\n' +
            'BL-01# show running-config vrf MFG-OT\n' +
            'vrf context MFG-OT\n' +
            '  vni 50020\n' +
            '  rd 10.255.0.21:100\n' +
            '! Identical static RD 10.255.0.21:100 across two VRFs on BL-01!\n' +
            'SPINE-01# show bgp l2vpn evpn 10.10.0.0/24\n' +
            'Route Distinguisher: 10.255.0.21:100\n' +
            '  [5]:[0]:[24]:[10.10.0.0]  (only 1 best path kept; MFG-OT overwrote CORP-IT NLRI!)',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `CORP-IT` and `MFG-OT` on `BL-01` were manually configured with the exact same Route Distinguisher (`10.255.0.21:100`). Because RD + IP prefix forms the unique EVPN NLRI key, BGP treats `MFG-OT` and `CORP-IT` `10.10.0.0/24` as the SAME route and overwrites one with the other.'
        },
        {
          id: 'ev308-p2',
          label: 'Verify Route Targets (`route-target import/export`) on both VRFs',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show vrf CORP-IT detail\nshow vrf MFG-OT detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'CORP-IT: RT 65001:50010\n' +
            'MFG-OT:  RT 65001:50020',
          analysis:
            'Confirms Route Targets are properly distinct (`50010` vs `50020`); the collision is purely in the identical `rd 10.255.0.21:100`.'
        },
        {
          id: 'ev308-p3',
          label: 'Run `show nve vni` on `BL-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve vni',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  50010  n/a  Up  CP  L3 [CORP-IT]\n' +
            'nve1  50020  n/a  Up  CP  L3 [MFG-OT]',
          analysis:
            'Low-signal detour (+5 min MTTR): Both L3VNIs are locally Up; the overwrite happens inside BGP NLRI keying due to duplicate RDs.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev308-h1',
          label: 'VRF `CORP-IT` and VRF `MFG-OT` on `BL-01` share the same static Route Distinguisher (`10.255.0.21:100`), collapsing overlapping `10.10.0.0/24` prefixes into one EVPN NLRI.',
          isCorrect: true,
          feedback:
            'Confirmed: `show running-config vrf` shows `rd 10.255.0.21:100` on both VRFs and `SPINE-01` holds only one NLRI for `10.255.0.21:100` + `10.10.0.0/24`.'
        },
        {
          id: 'ev308-h2',
          label: '`SPINE-01` lacks BGP `add-path` and therefore drops the second tenant route.',
          isCorrect: false,
          feedback:
            'Disproved: distinct VRFs should have distinct per-VTEP-per-VRF RDs (like `rd auto`), making them completely separate NLRIs without needing `add-path`.'
        },
        {
          id: 'ev308-h3',
          label: 'Both VRFs accidentally share `vni 50010`.',
          isCorrect: false,
          feedback:
            'Disproved: `CORP-IT` uses `vni 50010` and `MFG-OT` uses `vni 50020`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev308-a1',
            label: 'Change VRF `MFG-OT` `route-target` to match `CORP-IT` (`65001:50010`) so both VRFs receive the route.',
            isSafe: false,
            feedback:
              'Security breach: leaks `CORP-IT` and `MFG-OT` traffic across tenant boundaries without fixing the RD collision.'
          },
          {
            id: 'ev308-a2',
            label: 'Change `rd` on `MFG-OT` (and standardize all VRFs/EVPN L2VNIs) to `rd auto` (which derives unique `<Router-ID>:<VRF-ID/VNI>`) or distinct `<Loopback0>:<L3VNI>` values on `BL-01`/`BL-02`, then confirm both RDs coexist independently on `SPINE-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: guarantees globally unique per-VTEP-per-VRF Route Distinguishers so overlapping tenant prefixes never collide in EVPN BGP.'
          },
          {
            id: 'ev308-a3',
            label: 'Renumber `MFG-OT` out of `10.10.0.0/24`.',
            isSafe: false,
            feedback:
              'Violates tenant isolation constraint and fails to fix the underlying RD collision on any future overlapping prefix.'
          }
        ],
        preconditions: [
          'Check `BL-02` as well to ensure `MFG-OT` and `CORP-IT` do not share identical static RDs there either.',
          'Brief BGP EVPN reconvergence will occur for VRF `MFG-OT` when its RD changes (old RD withdrawn, new RD advertised).'
        ],
        riskWarning:
          'Changing a live VRF `rd` briefly withdraws and re-advertises all EVPN routes for that VRF (`MFG-OT`); leave `CORP-IT` untouched to avoid unnecessary disruption.',
        fixCommands:
          '! On BL-01 (and BL-02 if duplicated):\n' +
          'configure terminal\n' +
          ' vrf context MFG-OT\n' +
          '  rd auto\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf context MFG-OT\n' +
          '  rd 10.255.0.21:100\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'SPINE-01# show bgp l2vpn evpn 10.10.0.0/24\n' +
          'Route Distinguisher: 10.255.0.21:100   ! CORP-IT\n' +
          '  [5]:[0]:[24]:[10.10.0.0] -> RT:65001:50010\n' +
          'Route Distinguisher: 10.255.0.21:3     ! MFG-OT (rd auto)\n' +
          '  [5]:[0]:[24]:[10.10.0.0] -> RT:65001:50020',
        preventionSummary:
          'Standardize `rd auto` across all VRFs and EVPN L2VNIs on NX-OS VTEPs so unique `<RID>:<ID>` Route Distinguishers prevent NLRI collisions automatically.'
      }
    },
    uk: {
      title: 'Два тенанти ділять пару Border Leaf, але в таблиці EVPN Spine виживає підмережа лише одного з них',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після додавання VRF `MFG-OT` на Border Leaf `BL-01` і `BL-02` поруч із наявним VRF `CORP-IT`, маршрути за замовчуванням та перехресні сервіси `10.10.0.0/24` одного з тенантів раптово зникають на `SPINE-01` щоразу, коли анонсує інший.',
        reportedTopology:
          '`BL-01` / `BL-02` (VRF `CORP-IT` L3VNI `50010` і VRF `MFG-OT` L3VNI `50020`) <-> `SPINE-01/02` (RR) <-> Compute Leafs.',
        initialConstraints:
          'Обидва тенанти повинні мати змогу використовувати перекритий простір RFC 1918 (`10.10.0.0/24`) без витоку трафіку між VRF.'
      },
      stage2Probes: [
        {
          id: 'ev308-p1',
          label: 'Перевірити `show running-config vrf` та RD префіксів `10.10.0.0/24` у `show bgp l2vpn evpn` на `BL-01` і `SPINE-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обом VRF (`CORP-IT` і `MFG-OT`) на `BL-01` вручну призначено однаковий Route Distinguisher (`10.255.0.21:100`). Оскільки RD + IP-префікс формує ключ NLRI EVPN, BGP вважає `10.10.0.0/24` обох VRF одним маршрутом і перезаписує один іншим.'
        },
        {
          id: 'ev308-p2',
          label: 'Перевірити Route Target (`route-target import/export`) в обох VRF',
          analysis:
            'Підтверджує, що Route Target коректно розділені (`50010` проти `50020`); колізія виключно в однаковому `rd 10.255.0.21:100`.'
        },
        {
          id: 'ev308-p3',
          label: 'Виконати `show nve vni` на `BL-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): обидва L3VNI локально в стані Up; перезапис відбувається в ключах NLRI BGP через дублювання RD.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev308-h1',
          label: 'VRF `CORP-IT` та VRF `MFG-OT` на `BL-01` використовують однаковий статичний Route Distinguisher (`10.255.0.21:100`), зливаючи префікси `10.10.0.0/24` в один NLRI EVPN.',
          feedback:
            'Підтверджено: `show running-config vrf` показує `rd 10.255.0.21:100` в обох VRF, і `SPINE-01` тримає лише один NLRI для `10.255.0.21:100` + `10.10.0.0/24`.'
        },
        {
          id: 'ev308-h2',
          label: 'На `SPINE-01` бракує BGP `add-path`, тому він відкидає маршрут другого тенанта.',
          feedback:
            'Спростовано: різні VRF повинні мати унікальні RD (`rd auto`), що робить їх різними NLRI без потреби в `add-path`.'
        },
        {
          id: 'ev308-h3',
          label: 'Обидва VRF випадково мають спільний `vni 50010`.',
          feedback:
            'Спростовано: `CORP-IT` використовує `vni 50010`, а `MFG-OT` — `vni 50020`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev308-a1',
            label: 'Змінити `route-target` VRF `MFG-OT` на такий самий, як у `CORP-IT` (`65001:50010`).',
            feedback:
              'Порушення безпеки: призведе до витоку маршрутів між `CORP-IT` і `MFG-OT` без усунення колізії RD.'
          },
          {
            id: 'ev308-a2',
            label: 'Змінити `rd` у `MFG-OT` (і стандартизувати всі VRF/L2VNI) на `rd auto` (або унікальні `<Loopback0>:<L3VNI>`) на `BL-01`/`BL-02` і перевірити співіснування обох RD на `SPINE-01`.',
            feedback:
              'Затверджене детерміноване виправлення: гарантує унікальні RD на кожен VRF і VTEP, усуваючи колізії NLRI для перекритих підмереж.'
          },
          {
            id: 'ev308-a3',
            label: 'Переадресувати `MFG-OT` поза `10.10.0.0/24`.',
            feedback:
              'Порушує вимогу ізоляції тенантів і не усуває колізію RD для будь-яких майбутніх префіксів.'
          }
        ],
        preconditions: [
          'Перевірте також `BL-02`, щоб упевнитися у відсутності дублювання статичних RD.',
          'Зміна RD у `MFG-OT` короткочасно відкличе старий RD і повторно оголосить маршрути `MFG-OT`; `CORP-IT` залишиться недоторканим.'
        ],
        riskWarning:
          'Зміна `rd` на робочому VRF короткочасно вилучає й повторно оголошує всі його маршрути EVPN (`MFG-OT`); не змінюйте `CORP-IT`.',
        preventionSummary:
          'Стандартизуйте `rd auto` у всіх VRF та EVPN L2VNI на комутаторах NX-OS VTEP для автоматичного запобігання колізіям NLRI.'
      }
    },
    pl: {
      title: 'Dwóch najemców dzieli parę Border Leaf, lecz w tablicy EVPN Spine przeżywa podsieć tylko jednego z nich',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po dodaniu VRF `MFG-OT` na Border Leafach `BL-01` i `BL-02` obok istniejącego VRF `CORP-IT`, trasy domyślne oraz pokrywające się podsieci `10.10.0.0/24` jednego z najemców nagle znikają na `SPINE-01`, gdy drugi wysyła aktualizację.',
        reportedTopology:
          '`BL-01` / `BL-02` (VRF `CORP-IT` L3VNI `50010` oraz VRF `MFG-OT` L3VNI `50020`) <-> `SPINE-01/02` (RR) <-> Compute Leafs.',
        initialConstraints:
          'Obaj najemcy muszą mieć możliwość używania nakładającej się przestrzeni RFC 1918 (`10.10.0.0/24`) bez wycieku ruchu między VRF.'
      },
      stage2Probes: [
        {
          id: 'ev308-p1',
          label: 'Sprawdź `show running-config vrf` oraz RD dla `10.10.0.0/24` w `show bgp l2vpn evpn` na `BL-01` i `SPINE-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba VRF (`CORP-IT` i `MFG-OT`) na `BL-01` otrzymały ręcznie ten sam Route Distinguisher (`10.255.0.21:100`). Ponieważ RD + prefiks IP stanowi unikalny klucz NLRI EVPN, BGP traktuje `10.10.0.0/24` obu VRF jako tę samą trasę i nadpisuje jedną drugą.'
        },
        {
          id: 'ev308-p2',
          label: 'Sprawdź Route Targety (`route-target import/export`) w obu VRF',
          analysis:
            'Potwierdza, że Route Targety są poprawnie rozdzielone (`50010` vs `50020`); kolizja dotyczy wyłącznie identycznego `rd 10.255.0.21:100`.'
        },
        {
          id: 'ev308-p3',
          label: 'Uruchom `show nve vni` na `BL-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): oba L3VNI są lokalnie Up; nadpisanie zachodzi w kluczach NLRI BGP przez duplikat RD.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev308-h1',
          label: 'VRF `CORP-IT` i VRF `MFG-OT` na `BL-01` dzielą ten sam statyczny Route Distinguisher (`10.255.0.21:100`), zlewając nakładające się prefiksy `10.10.0.0/24` w jeden NLRI EVPN.',
          feedback:
            'Potwierdzone: `show running-config vrf` pokazuje `rd 10.255.0.21:100` na obu VRF, a `SPINE-01` utrzymuje tylko jeden NLRI dla `10.255.0.21:100` + `10.10.0.0/24`.'
        },
        {
          id: 'ev308-h2',
          label: '`SPINE-01` nie ma BGP `add-path`, przez co odrzuca trasę drugiego najemcy.',
          feedback:
            'Obalone: osobne VRF powinny mieć unikalne RD (`rd auto`), co czyni je oddzielnymi NLRI bez potrzeby `add-path`.'
        },
        {
          id: 'ev308-h3',
          label: 'Oba VRF przypadkowo współdzielą `vni 50010`.',
          feedback:
            'Obalone: `CORP-IT` używa `vni 50010`, a `MFG-OT` używa `vni 50020`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev308-a1',
            label: 'Zmień `route-target` VRF `MFG-OT` tak, aby pasował do `CORP-IT` (`65001:50010`).',
            feedback:
              'Naruszenie bezpieczeństwa: powoduje wyciek ruchu między `CORP-IT` a `MFG-OT` bez usunięcia kolizji RD.'
          },
          {
            id: 'ev308-a2',
            label: 'Zmień `rd` w `MFG-OT` (i ujednolić wszystkie VRF/L2VNI) na `rd auto` (lub unikalne `<Loopback0>:<L3VNI>`) na `BL-01`/`BL-02` i potwierdź współistnienie obu RD na `SPINE-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: gwarantuje unikalne RD na każdy VRF i VTEP, eliminując kolizje NLRI dla nakładających się podsieci.'
          },
          {
            id: 'ev308-a3',
            label: 'Przeadresuj `MFG-OT` poza `10.10.0.0/24`.',
            feedback:
              'Łamie wymaganie izolacji najemców i nie rozwiązuje kolizji RD dla przyszłych prefiksów.'
          }
        ],
        preconditions: [
          'Sprawdź również `BL-02`, aby upewnić się co do braku duplikatów statycznych RD.',
          'Zmiana RD w `MFG-OT` chwilowo wycofa stary RD i ponownie rozgłosi trasy `MFG-OT`; `CORP-IT` pozostanie nietknięty.'
        ],
        riskWarning:
          'Zmiana `rd` na działającym VRF na chwilę wycofa i ponownie rozgłosi wszystkie trasy EVPN tego VRF (`MFG-OT`); nie zmieniaj `CORP-IT`.',
        preventionSummary:
          'Standaryzuj `rd auto` we wszystkich VRF i L2VNI EVPN na przełącznikach NX-OS VTEP, aby automatycznie zapobiegać kolizjom NLRI.'
      }
    }
  });

  // 309. EVPN Control-Plane: Adj-RIB-In present yet NH unreachable
  addSim({
    id: 'evpn-sim-309',
    topicRef: 'cisco/evpn5d2b-cp-received-vs-forwarding',
    en: {
      title: 'EVPN Table Lists Remote VM Routes Yet Switch Refuses to Install Best Path or Program Hardware',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Operators checking `show bgp l2vpn evpn` on `LEAF-101` can see the `10.45.20.88` database server route advertised by new `LEAF-109`, yet `LEAF-101` cannot reach `10.45.20.88` and `show ip route vrf APP` omits the `/32` host route completely.',
        reportedTopology:
          '`LEAF-101` (`Lo1` `10.255.1.1`) <-> `SPINE-01/02` (RR) <-> `LEAF-109` (`Lo0` `10.255.0.9`, `Lo1` `10.255.1.9`?!) -> `APP-DB` (`10.45.20.88`).',
        initialConstraints:
          'Do not bounce BGP EVPN on `SPINE-01`; compare BGP received-routes vs best-path eligibility and next-hop reachability on `LEAF-101`.'
      },
      stage2Probes: [
        {
          id: 'ev309-p1',
          label: 'Inspect `show bgp l2vpn evpn 10.45.20.88` and `show ip route 10.255.1.9` on `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 10.45.20.88\nshow ip route 10.255.1.9',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.45.20.88\n' +
            'Paths: (1 available, no best path)\n' +
            '  10.255.1.9 (inaccessible) from 10.255.0.1 (10.255.0.1)\n' +
            '    Origin IGP, localpref 100, valid, internal\n' +
            '    Extcommunity: RT:65001:50005 ENCAP:8 Router MAC:0022.bdf8.1909\n' +
            'LEAF-101# show ip route 10.255.1.9\n' +
            '% Route not found',
          analysis:
            'High-signal isolation (+2 min MTTR): The EVPN route IS present in `LEAF-101` Adj-RIB-In, but marked `(inaccessible)` (`no best path`)! Because `10.255.1.9/32` is unreachable in the underlay RIB (passive/area mismatch or unconfigured `Lo1` on `LEAF-109`), BGP refuses to promote it to best-path or install it in VRF `APP` or L2RIB.'
        },
        {
          id: 'ev309-p2',
          label: 'Check `interface Loopback1` and `show ip ospf interface brief` on `LEAF-109`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface loopback1\nshow ip ospf interface brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-109# show running-config interface loopback1\n' +
            'interface loopback1\n' +
            '  ip address 10.255.1.9/32\n' +
            '  ip router ospf UNDERLAY area 0.0.0.10  ! wrong area 0.0.0.10 instead of 0.0.0.0!',
          analysis:
            'Confirms `LEAF-109` placed `Loopback1` in OSPF `area 0.0.0.10` while `LEAF-109` uplinks are in `area 0.0.0.0` (creating a disconnected island area without ABR), so `10.255.1.9/32` never enters Area 0.'
        },
        {
          id: 'ev309-p3',
          label: 'Inspect `show l2route evpn mac-ip all` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show l2route evpn mac-ip all | include 10.45.20.88',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '(no output)',
          analysis:
            'Low-signal detour (+5 min MTTR): L2RIB stays empty as expected because BGP never selects an `(inaccessible)` path as best.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev309-h1',
          label: 'The EVPN route sits in `LEAF-101` Adj-RIB-In as `(inaccessible)` because `LEAF-109` placed `Loopback1` (`10.255.1.9/32`) into OSPF `area 0.0.0.10` instead of `area 0.0.0.0`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp l2vpn evpn` explicitly flags `10.255.1.9 (inaccessible)` and `Loopback1` on `LEAF-109` is in `area 0.0.0.10`.'
        },
        {
          id: 'ev309-h2',
          label: 'VRF `APP` on `LEAF-101` is missing `route-target import 65001:50005`.',
          isCorrect: false,
          feedback:
            'Disproved: BGP rejects the route at the Next-Hop Accessibility check before RT import even matters; `(inaccessible)` never becomes best-path.'
        },
        {
          id: 'ev309-h3',
          label: '`LEAF-109` lacks `advertise-pip` for VXLAN.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-109` is a standalone leaf advertising `10.255.1.9`, and `10.255.1.9` itself is missing from `LEAF-101` IP routing table.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev309-a1',
            label: 'Configure `disable-connected-check` and `nexthop suppress-default-resolution` in BGP on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Dangerous: bypassing next-hop reachability checks installs blackholed VXLAN entries with no underlay path.'
          },
          {
            id: 'ev309-a2',
            label: 'Move `interface loopback1` on `LEAF-109` into `ip router ospf UNDERLAY area 0.0.0.0` (matching the fabric area), verify `10.255.1.9/32` installs on `LEAF-101`, and confirm BGP promotes the route from `(inaccessible)` to `best`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores Area 0 LSA propagation for `10.255.1.9/32`, resolving BGP Next-Hop Tracking and programming VRF `APP` + NVE peer state.'
          },
          {
            id: 'ev309-a3',
            label: 'Add `area 0.0.0.10` on `SPINE-01` `Eth1/9` facing `LEAF-109`.',
            isSafe: false,
            feedback:
              'Breaks `LEAF-109` uplinks (`area 0.0.0.0` mismatch on `Lo0` peering) and fractures the single-area underlay design.'
          }
        ],
        preconditions: [
          'Check `LEAF-109` `Loopback0` and uplinks to confirm all other underlay interfaces are in `area 0.0.0.0`.',
          'Verify no `area 0.0.0.10` stub/NSSA config remains on `LEAF-109` OSPF process.'
        ],
        riskWarning:
          'Moving `Loopback1` from `area 0.0.0.10` to `0.0.0.0` briefly clears and re-originates its Router-LSA, immediately triggering BGP NHT convergence across all Leafs.',
        fixCommands:
          '! On LEAF-109:\n' +
          'configure terminal\n' +
          ' interface loopback1\n' +
          '  no ip router ospf UNDERLAY area 0.0.0.10\n' +
          '  ip router ospf UNDERLAY area 0.0.0.0\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface loopback1\n' +
          '  no ip router ospf UNDERLAY area 0.0.0.0\n' +
          '  ip router ospf UNDERLAY area 0.0.0.10\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show bgp l2vpn evpn 10.45.20.88\n' +
          'Paths: (1 available, best #1)\n' +
          '  10.255.1.9 from 10.255.0.1 (10.255.0.1)\n' +
          'LEAF-101# show ip route vrf APP 10.45.20.88\n' +
          '10.45.20.88/32, ubest/mbest: 1/0, *via 10.255.1.9%default, segid: 50005',
        preventionSummary:
          'Remember that BGP Adj-RIB-In presence does not equal forwarding: always check `(inaccessible)` / `no best path` in `show bgp l2vpn evpn` before troubleshooting VRF/L2RIB.'
      }
    },
    uk: {
      title: 'Таблиця EVPN показує віддалені маршрути ВМ, але комутатор не обирає найкращий шлях і не програмує апаратуру',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Інженери бачать у `show bgp l2vpn evpn` на `LEAF-101` маршрут до сервера БД `10.45.20.88`, оголошений новим `LEAF-109`, однак `LEAF-101` не має звʼязку з `10.45.20.88`, а в `show ip route vrf APP` цей `/32` повністю відсутній.',
        reportedTopology:
          '`LEAF-101` (`Lo1` `10.255.1.1`) <-> `SPINE-01/02` (RR) <-> `LEAF-109` (`Lo0` `10.255.0.9`, `Lo1` `10.255.1.9`?!) -> `APP-DB` (`10.45.20.88`).',
        initialConstraints:
          'Не скидайте BGP EVPN на `SPINE-01`; порівняйте отримані маршрути BGP із придатністю best-path і досяжністю next-hop на `LEAF-101`.'
      },
      stage2Probes: [
        {
          id: 'ev309-p1',
          label: 'Перевірити `show bgp l2vpn evpn 10.45.20.88` та `show ip route 10.255.1.9` на `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): маршрут EVPN присутній в Adj-RIB-In на `LEAF-101`, але позначений як `(inaccessible)` (`no best path`)! Оскільки `10.255.1.9/32` недосяжний у таблиці underlay, BGP не робить його найкращим і не встановлює у VRF `APP`.'
        },
        {
          id: 'ev309-p2',
          label: 'Перевірити `interface Loopback1` та `show ip ospf interface brief` на `LEAF-109`',
          analysis:
            'Підтверджує, що `LEAF-109` розмістив `Loopback1` в OSPF `area 0.0.0.10`, тоді як його аплінки працюють в `area 0.0.0.0`, через що `10.255.1.9/32` не потрапляє до Area 0.'
        },
        {
          id: 'ev309-p3',
          label: 'Перевірити `show l2route evpn mac-ip all` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): L2RIB закономірно порожня, оскільки BGP ніколи не передає `(inaccessible)` шлях далі.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev309-h1',
          label: 'Маршрут EVPN лежить в Adj-RIB-In `LEAF-101` зі статусом `(inaccessible)`, бо `LEAF-109` помістив `Loopback1` (`10.255.1.9/32`) в OSPF `area 0.0.0.10` замість `area 0.0.0.0`.',
          feedback:
            'Підтверджено: `show bgp l2vpn evpn` прямо вказує `10.255.1.9 (inaccessible)`, а `Loopback1` на `LEAF-109` перебуває в `area 0.0.0.10`.'
        },
        {
          id: 'ev309-h2',
          label: 'У VRF `APP` на `LEAF-101` відсутній `route-target import 65001:50005`.',
          feedback:
            'Спростовано: BGP відбраковує маршрут на етапі перевірки досяжності Next-Hop ще до імпорту RT.'
        },
        {
          id: 'ev309-h3',
          label: 'На `LEAF-109` відсутній `advertise-pip` для VXLAN.',
          feedback:
            'Спростовано: `LEAF-109` є автономним leaf-комутатором, і сама адреса `10.255.1.9` відсутня в таблиці маршрутизації `LEAF-101`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev309-a1',
            label: 'Вимкнути перевірку доступності next-hop у BGP на `LEAF-101`.',
            feedback:
              'Небезпечно: встановить маршрути VXLAN у чорну діру без реального шляху в underlay.'
          },
          {
            id: 'ev309-a2',
            label: 'Перенести `interface loopback1` на `LEAF-109` до `ip router ospf UNDERLAY area 0.0.0.0`, перевірити появу `10.255.1.9/32` на `LEAF-101` і перехід маршруту з `(inaccessible)` у `best`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює поширення LSA в Area 0 для `10.255.1.9/32` та програмування VRF `APP`.'
          },
          {
            id: 'ev309-a3',
            label: 'Додати `area 0.0.0.10` на порт `SPINE-01` `Eth1/9` у бік `LEAF-109`.',
            feedback:
              'Зламає аплінки `LEAF-109` (`area 0.0.0.0`) і порушить однозонову архітектуру underlay.'
          }
        ],
        preconditions: [
          'Перевірте `Loopback0` і аплінки `LEAF-109`, щоб переконатися, що всі інші інтерфейси належать до `area 0.0.0.0`.',
          'Видаліть зайві параметри `area 0.0.0.10` із процесу OSPF на `LEAF-109`.'
        ],
        riskWarning:
          'Перенесення `Loopback1` з `area 0.0.0.10` в `0.0.0.0` миттєво оновить LSA та активує збіжність BGP Next-Hop Tracking на всіх Leaf.',
        preventionSummary:
          'Памʼятайте, що наявність маршруту в Adj-RIB-In не означає пересилку: завжди перевіряйте `(inaccessible)` / `no best path` у `show bgp l2vpn evpn`.'
      }
    },
    pl: {
      title: 'Tablica EVPN zawiera zdalne trasy VM, lecz przełącznik nie wybiera najlepszej ścieżki ani nie programuje sprzętu',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Operatorzy widzą w `show bgp l2vpn evpn` na `LEAF-101` trasę do serwera bazy `10.45.20.88` rozgłoszoną przez nowy `LEAF-109`, jednak `LEAF-101` nie osiąga `10.45.20.88`, a `show ip route vrf APP` pomija ten wpis `/32`.',
        reportedTopology:
          '`LEAF-101` (`Lo1` `10.255.1.1`) <-> `SPINE-01/02` (RR) <-> `LEAF-109` (`Lo0` `10.255.0.9`, `Lo1` `10.255.1.9`?!) -> `APP-DB` (`10.45.20.88`).',
        initialConstraints:
          'Nie resetuj BGP EVPN na `SPINE-01`; porównaj trasy odebrane w BGP z kwalifikacją best-path i osiągalnością next-hopu na `LEAF-101`.'
      },
      stage2Probes: [
        {
          id: 'ev309-p1',
          label: 'Sprawdź `show bgp l2vpn evpn 10.45.20.88` i `show ip route 10.255.1.9` na `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): trasa EVPN jest w Adj-RIB-In na `LEAF-101`, ale ma status `(inaccessible)` (`no best path`)! Ponieważ `10.255.1.9/32` jest nieosiągalny w RIB underlay, BGP odmawia wyboru ścieżki best-path i instalacji w VRF `APP`.'
        },
        {
          id: 'ev309-p2',
          label: 'Sprawdź `interface Loopback1` i `show ip ospf interface brief` na `LEAF-109`',
          analysis:
            'Potwierdza, że `LEAF-109` umieścił `Loopback1` w OSPF `area 0.0.0.10`, gdy uplinki działają w `area 0.0.0.0`, przez co `10.255.1.9/32` nie trafia do Area 0.'
        },
        {
          id: 'ev309-p3',
          label: 'Sprawdź `show l2route evpn mac-ip all` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): L2RIB jest pusta zgodnie z oczekiwaniem, ponieważ BGP nigdy nie promuje ścieżki `(inaccessible)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev309-h1',
          label: 'Trasa EVPN tkwi w Adj-RIB-In `LEAF-101` jako `(inaccessible)`, ponieważ `LEAF-109` umieścił `Loopback1` (`10.255.1.9/32`) w OSPF `area 0.0.0.10` zamiast `area 0.0.0.0`.',
          feedback:
            'Potwierdzone: `show bgp l2vpn evpn` wskazuje wprost `10.255.1.9 (inaccessible)`, a `Loopback1` na `LEAF-109` jest w `area 0.0.0.10`.'
        },
        {
          id: 'ev309-h2',
          label: 'W VRF `APP` na `LEAF-101` brakuje `route-target import 65001:50005`.',
          feedback:
            'Obalone: BGP odrzuca trasę już na etapie sprawdzania osiągalności Next-Hopu przed importem RT.'
        },
        {
          id: 'ev309-h3',
          label: 'Na `LEAF-109` brakuje `advertise-pip` dla VXLAN.',
          feedback:
            'Obalone: `LEAF-109` jest samodzielnym przełącznikiem leaf, a sam adres `10.255.1.9` jest nieobecny w tablicy routingu `LEAF-101`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev309-a1',
            label: 'Wyłącz sprawdzanie osiągalności next-hopu w BGP na `LEAF-101`.',
            feedback:
              'Niebezpieczne: zainstaluje wpisy VXLAN kierujące w czarną dziurę bez ścieżki w underlay.'
          },
          {
            id: 'ev309-a2',
            label: 'Przenieś `interface loopback1` na `LEAF-109` do `ip router ospf UNDERLAY area 0.0.0.0`, zweryfikuj instalację `10.255.1.9/32` na `LEAF-101` i zmianę statusu trasy z `(inaccessible)` na `best`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca propagację LSA w Area 0 dla `10.255.1.9/32` i programowanie VRF `APP`.'
          },
          {
            id: 'ev309-a3',
            label: 'Dodaj `area 0.0.0.10` na porcie `SPINE-01` `Eth1/9` w stronę `LEAF-109`.',
            feedback:
              'Zepsuje uplinki `LEAF-109` (`area 0.0.0.0`) i rozbije jednoobszarową architekturę underlay.'
          }
        ],
        preconditions: [
          'Sprawdź `Loopback0` i uplinki `LEAF-109`, aby potwierdzić przynależność wszystkich pozostałych interfejsów do `area 0.0.0.0`.',
          'Usuń zbędną konfigurację `area 0.0.0.10` z procesu OSPF na `LEAF-109`.'
        ],
        riskWarning:
          'Przeniesienie `Loopback1` z `area 0.0.0.10` do `0.0.0.0` odświeży LSA i natychmiast uruchomi konwergencję BGP Next-Hop Tracking na wszystkich Leafach.',
        preventionSummary:
          'Pamiętaj, że obecność trasy w Adj-RIB-In nie oznacza przekazywania ruchu: zawsze weryfikuj status `(inaccessible)` / `no best path` w `show bgp l2vpn evpn`.'
      }
    }
  });

  // 310. EVPN Route Type: Type-2 MAC-only without IP
  addSim({
    id: 'evpn-sim-310',
    topicRef: 'cisco/evpn5d2b-rt-type2-mac-only',
    en: {
      title: 'Inter-Subnet Access to Newly Built Bare-Metal Servers Fails While Same-VLAN Pings Succeed',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Two newly racked bare-metal Kubernetes nodes on `LEAF-104` (VLAN 220, `10.42.20.11-12`) can ping peers inside VLAN 220 across pods, yet routed connections from `APP-TIER` (VLAN 210 on `LEAF-101`) time out—even though `LEAF-101` shows Type-2 routes for the bare-metal MACs.',
        reportedTopology:
          '`APP-TIER` (`10.42.10.50`, VLAN 210) -> `LEAF-101` (VRF `K8S`, L3VNI `50020`) <-> `SPINE-01` <-> `LEAF-104` (L2-only VNI `20220`, no `Vlan220` SVI?!) -> `BM-K8S-01` (`10.42.20.11`).',
        initialConstraints:
          'Do not convert VRF `K8S` to Asymmetric IRB; verify why `LEAF-104` Type-2 routes lack IP host bindings and restore L3 reachability.'
      },
      stage2Probes: [
        {
          id: 'ev310-p1',
          label: 'Inspect `show bgp l2vpn evpn` Type-2 NLRI details for `BM-K8S-01` and `show interface Vlan220` on `LEAF-104`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 0050.5677.2201\nshow running-config interface Vlan220',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 0050.5677.2201\n' +
            '*>i[2]:[0]:[0]:[48]:[0050.5677.2201]:[0]:[0.0.0.0]/216\n' +
            '   ! IP field is 0.0.0.0 (MAC-only Type-2! No MAC+IP Type-2 and no L3VNI RT!)\n' +
            'LEAF-104# show running-config interface Vlan220\n' +
            '% Interface Vlan220 does not exist',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-104` only has Layer-2 `vlan 220 / vn-segment 20220` and lacks `interface Vlan220` in `vrf member K8S` (`fabric forwarding mode anycast-gateway`). Because `LEAF-104` is not running an IRB SVI for VLAN 220, it never snoops/generates ARP host `/32` Type-2 MAC+IP routes—only MAC-only (`[0.0.0.0]/216`) Type-2 routes.'
        },
        {
          id: 'ev310-p2',
          label: 'Check `show ip route vrf K8S 10.42.20.0/24` on `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route vrf K8S 10.42.20.11',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route vrf K8S 10.42.20.11\n' +
            '% Route not found (only local Vlan220 SVI on LEAF-101 if configured, or total blackhole)',
          analysis:
            'Confirms `LEAF-101` has zero `/32` host route or Type-5 subnet route via `LEAF-104` (`10.255.1.4`).'
        },
        {
          id: 'ev310-p3',
          label: 'Check `show mac address-table vlan 220` on `LEAF-104`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show mac address-table vlan 220',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '220  0050.5677.2201  dynamic  Eth1/5',
          analysis:
            'Low-signal detour (+5 min MTTR): L2 MAC learning is fine, which is why same-VLAN pings work; missing IRB SVI (`Vlan220`) prevents MAC+IP `/32` generation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev310-h1',
          label: '`LEAF-104` lacks `interface Vlan220` (`vrf member K8S`, anycast-gateway), so it never learns local ARP/IP bindings and advertises only MAC-only Type-2 routes (`[0.0.0.0]`) instead of MAC+IP `/32` routes.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp l2vpn evpn` shows `[0.0.0.0]/216` MAC-only Type-2 NLRI and `interface Vlan220` is absent on `LEAF-104`.'
        },
        {
          id: 'ev310-h2',
          label: 'ARP suppression is disabled on VLAN 220, preventing Type-2 MAC+IP creation.',
          isCorrect: false,
          feedback:
            'Disproved: ARP suppression is optional and relies on the SVI/IP-ARP table; without `interface Vlan220`, NX-OS has no L3 ARP context for the subnet.'
        },
        {
          id: 'ev310-h3',
          label: '`BM-K8S-01` has a duplicate MAC address frozen by MAC mobility.',
          isCorrect: false,
          feedback:
            'Disproved: same-VLAN communication across pods works normally.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev310-a1',
            label: 'Create a static `/24` route on `LEAF-101` pointing to `LEAF-104` `Lo1`.',
            isSafe: false,
            feedback:
              'Invalid: NX-OS cannot statically route tenant VRF packets directly to a remote underlay VTEP IP without EVPN L3VNI control-plane bindings.'
          },
          {
            id: 'ev310-a2',
            label: 'Configure `interface Vlan220` on `LEAF-104` (`vrf member K8S`, `ip address 10.42.20.1/24`, `fabric forwarding mode anycast-gateway`, `no shutdown`), trigger ARP/ping from `BM-K8S-01` to its gateway, and verify MAC+IP Type-2 (`/296`) routes install on `LEAF-101`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: activates distributed IRB on `LEAF-104` so local ARP populates Type-2 MAC+IP `/32` routes with `RT:65001:50020` and `Router MAC`.'
          },
          {
            id: 'ev310-a3',
            label: 'Remove `Vlan220` SVI from all other leafs so traffic stays Layer-2 everywhere.',
            isSafe: false,
            feedback:
              'Destructive: breaks inter-subnet access for the entire `10.42.20.0/24` subnet.'
          }
        ],
        preconditions: [
          'Verify `vrf context K8S` (`vni 50020` + `L3VNI` SVI `Vlan902` with `ip forward`) and global `fabric forwarding anycast-gateway-mac` exist on `LEAF-104`.',
          'Confirm exact IP/mask `10.42.20.1/24` matches the other Leafs hosting VLAN 220.'
        ],
        riskWarning:
          'Bringing up `interface Vlan220` with the anycast gateway MAC makes `LEAF-104` immediately respond to local ARP for `10.42.20.1` and advertise `/32` host routes into VRF `K8S`.',
        fixCommands:
          '! On LEAF-104:\n' +
          'configure terminal\n' +
          ' interface Vlan220\n' +
          '  no shutdown\n' +
          '  vrf member K8S\n' +
          '  ip address 10.42.20.1/24\n' +
          '  fabric forwarding mode anycast-gateway\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no interface Vlan220\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show bgp l2vpn evpn 10.42.20.11\n' +
          '*>i[2]:[0]:[0]:[48]:[0050.5677.2201]:[32]:[10.42.20.11]/272\n' +
          '    Extcommunity: RT:65001:20220 RT:65001:50020 ENCAP:8 Router MAC:0022.bdf8.1904',
        preventionSummary:
          'Deploy Distributed Anycast Gateway SVIs uniformly across all Leafs participating in a routed EVPN VLAN so Type-2 MAC+IP `/32` routes are always originated.'
      }
    },
    uk: {
      title: 'Міжпідмережевий доступ до нових серверів не працює, тоді як пінги в межах того ж VLAN успішні',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Два нові сервери Kubernetes на `LEAF-104` (VLAN 220, `10.42.20.11-12`) пінгують сусідів у VLAN 220 між подами, але маршрутизовані підключення від `APP-TIER` (VLAN 210 на `LEAF-101`) зависають, попри те що `LEAF-101` бачить маршрути Type-2 для їхніх MAC.',
        reportedTopology:
          '`APP-TIER` (`10.42.10.50`, VLAN 210) -> `LEAF-101` (VRF `K8S`, L3VNI `50020`) <-> `SPINE-01` <-> `LEAF-104` (лише L2 VNI `20220`, без SVI `Vlan220`?!) -> `BM-K8S-01` (`10.42.20.11`).',
        initialConstraints:
          'Не переводьте VRF `K8S` на асиметричний IRB; зʼясуйте, чому маршрути Type-2 від `LEAF-104` не містять IP хостів, і відновіть L3-звʼязність.'
      },
      stage2Probes: [
        {
          id: 'ev310-p1',
          label: 'Перевірити NLRI Type-2 у `show bgp l2vpn evpn` для `BM-K8S-01` і `interface Vlan220` на `LEAF-104`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-104` має лише L2-налаштування `vlan 220 / vn-segment 20220` без `interface Vlan220` у `vrf member K8S`. Оскільки на `LEAF-104` немає SVI IRB для VLAN 220, комутатор генерує лише маршрути Type-2 MAC-only (`[0.0.0.0]/216`) без хостового `/32` IP.'
        },
        {
          id: 'ev310-p2',
          label: 'Перевірити `show ip route vrf K8S 10.42.20.11` на `LEAF-101`',
          analysis:
            'Підтверджує, що `LEAF-101` не має жодного хостового маршруту `/32` або Type-5 через `LEAF-104` (`10.255.1.4`).'
        },
        {
          id: 'ev310-p3',
          label: 'Перевірити `show mac address-table vlan 220` на `LEAF-104`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): локальне вивчення L2 MAC працює, тому пінги в межах VLAN проходять; відсутність SVI `Vlan220` блокує створення MAC+IP `/32`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev310-h1',
          label: 'На `LEAF-104` відсутній `interface Vlan220` (`vrf member K8S`, anycast-gateway), тому він не фіксує локальні привʼязки ARP/IP і оголошує лише MAC-only Type-2 (`[0.0.0.0]`) замість MAC+IP `/32`.',
          feedback:
            'Підтверджено: `show bgp l2vpn evpn` показує `[0.0.0.0]/216`, а `interface Vlan220` відсутній на `LEAF-104`.'
        },
        {
          id: 'ev310-h2',
          label: 'На VLAN 220 вимкнено `suppress-arp`, що блокує створення Type-2 MAC+IP.',
          feedback:
            'Спростовано: придушення ARP є необовʼязковим і спирається на SVI; без `interface Vlan220` у NX-OS немає L3-контексту ARP.'
        },
        {
          id: 'ev310-h3',
          label: 'MAC-адреса `BM-K8S-01` заблокована через дублювання у MAC mobility.',
          feedback:
            'Спростовано: звʼязок у межах того ж VLAN між подами працює без збоїв.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev310-a1',
            label: 'Створити статичний маршрут `/24` на `LEAF-101` у бік `Lo1` `LEAF-104`.',
            feedback:
              'Неприпустимо: NX-OS не може статично маршрутизувати трафік VRF напряму на IP віддаленого VTEP без EVPN L3VNI.'
          },
          {
            id: 'ev310-a2',
            label: 'Налаштувати `interface Vlan220` на `LEAF-104` (`vrf member K8S`, `ip address 10.42.20.1/24`, `fabric forwarding mode anycast-gateway`), ініціювати ARP до шлюзу та перевірити появу маршрутів Type-2 MAC+IP на `LEAF-101`.',
            feedback:
              'Затверджене детерміноване виправлення: активує розподілений IRB на `LEAF-104`, генеруючи `/32` MAC+IP з `RT:65001:50020` і `Router MAC`.'
          },
          {
            id: 'ev310-a3',
            label: 'Видалити SVI `Vlan220` з усіх інших Leaf, щоб залишити лише L2.',
            feedback:
              'Руйнівне рішення: позбавить міжпідмережевого доступу всю підмережу `10.42.20.0/24`.'
          }
        ],
        preconditions: [
          'Перевірте наявність `vrf context K8S` (`vni 50020` + L3VNI SVI з `ip forward`) і глобального `fabric forwarding anycast-gateway-mac` на `LEAF-104`.',
          'Підтвердіть точну маску та IP `10.42.20.1/24` відповідно до інших Leaf.'
        ],
        riskWarning:
          'Активація `interface Vlan220` із MAC anycast-шлюзу дозволить `LEAF-104` відповідати на локальні ARP для `10.42.20.1` та оголошувати `/32` маршрути у VRF `K8S`.',
        preventionSummary:
          'Розгортайте SVI Distributed Anycast Gateway однаково на всіх Leaf, що обслуговують маршрутизований EVPN VLAN.'
      }
    },
    pl: {
      title: 'Dostęp międzypodsieciowy do nowych serwerów nie działa, podczas gdy pingi w tym samym VLAN przechodzą',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dwa nowo zamontowane serwery Kubernetes na `LEAF-104` (VLAN 220, `10.42.20.11-12`) pingują hosty w VLAN 220 między podami, lecz połączenia trasowane z `APP-TIER` (VLAN 210 na `LEAF-101`) przekraczają czas, mimo że `LEAF-101` widzi trasy Type-2 dla ich adresów MAC.',
        reportedTopology:
          '`APP-TIER` (`10.42.10.50`, VLAN 210) -> `LEAF-101` (VRF `K8S`, L3VNI `50020`) <-> `SPINE-01` <-> `LEAF-104` (tylko L2 VNI `20220`, brak SVI `Vlan220`?!) -> `BM-K8S-01` (`10.42.20.11`).',
        initialConstraints:
          'Nie zmieniaj VRF `K8S` na asymetryczny IRB; wyjaśnij, dlaczego trasy Type-2 z `LEAF-104` nie zawierają adresów IP hostów, i przywróć łączność L3.'
      },
      stage2Probes: [
        {
          id: 'ev310-p1',
          label: 'Sprawdź szczegóły NLRI Type-2 w `show bgp l2vpn evpn` dla `BM-K8S-01` i `interface Vlan220` na `LEAF-104`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-104` ma wyłącznie konfigurację L2 `vlan 220 / vn-segment 20220` bez `interface Vlan220` w `vrf member K8S`. Ponieważ `LEAF-104` nie prowadzi SVI IRB dla VLAN 220, rozgłasza jedynie trasy Type-2 MAC-only (`[0.0.0.0]/216`) bez wpisu IP `/32`.'
        },
        {
          id: 'ev310-p2',
          label: 'Sprawdź `show ip route vrf K8S 10.42.20.11` na `LEAF-101`',
          analysis:
            'Potwierdza, że `LEAF-101` nie ma trasy hosta `/32` ani Type-5 przez `LEAF-104` (`10.255.1.4`).'
        },
        {
          id: 'ev310-p3',
          label: 'Sprawdź `show mac address-table vlan 220` na `LEAF-104`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): lokalne uczenie MAC L2 działa, stąd pingi w ramach VLAN przechodzą; brak SVI `Vlan220` uniemożliwia tworzenie tras MAC+IP `/32`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev310-h1',
          label: 'Na `LEAF-104` brakuje `interface Vlan220` (`vrf member K8S`, anycast-gateway), więc nie uczy się lokalnych powiązań ARP/IP i rozgłasza jedynie trasy Type-2 MAC-only (`[0.0.0.0]`) zamiast MAC+IP `/32`.',
          feedback:
            'Potwierdzone: `show bgp l2vpn evpn` pokazuje `[0.0.0.0]/216`, a `interface Vlan220` nie istnieje na `LEAF-104`.'
        },
        {
          id: 'ev310-h2',
          label: 'Na VLAN 220 wyłączono `suppress-arp`, co uniemożliwia tworzenie tras Type-2 MAC+IP.',
          feedback:
            'Obalone: tłumienie ARP jest opcjonalne i opiera się na SVI; bez `interface Vlan220` NX-OS nie ma kontekstu ARP L3 dla podsieci.'
        },
        {
          id: 'ev310-h3',
          label: 'Adres MAC `BM-K8S-01` został zamrożony z powodu duplikatu w MAC mobility.',
          feedback:
            'Obalone: komunikacja w tym samym VLAN między podami działa bez zakłóceń.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev310-a1',
            label: 'Utwórz trasę statyczną `/24` na `LEAF-101` kierującą na `Lo1` `LEAF-104`.',
            feedback:
              'Nieprawidłowe: NX-OS nie może statycznie trasować ruchu VRF bezpośrednio do zdalnego adresu VTEP bez powiązań EVPN L3VNI.'
          },
          {
            id: 'ev310-a2',
            label: 'Skonfiguruj `interface Vlan220` na `LEAF-104` (`vrf member K8S`, `ip address 10.42.20.1/24`, `fabric forwarding mode anycast-gateway`), wywołaj ARP do bramy i potwierdź pojawienie się tras Type-2 MAC+IP na `LEAF-101`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: aktywuje rozproszony IRB na `LEAF-104`, generując `/32` MAC+IP z `RT:65001:50020` i `Router MAC`.'
          },
          {
            id: 'ev310-a3',
            label: 'Usuń SVI `Vlan220` z pozostałych Leafów, pozostawiając wyłącznie L2.',
            feedback:
              'Destrukcyjne: odcina dostęp międzypodsieciowy dla całej podsieci `10.42.20.0/24`.'
          }
        ],
        preconditions: [
          'Zweryfikuj obecność `vrf context K8S` (`vni 50020` + SVI L3VNI z `ip forward`) oraz globalnego `fabric forwarding anycast-gateway-mac` na `LEAF-104`.',
          'Potwierdź dokładny adres i maskę `10.42.20.1/24` zgodną z resztą Leafów.'
        ],
        riskWarning:
          'Podniesienie `interface Vlan220` z adresem MAC bramy anycast spowoduje natychmiastową obsługę lokalnych ARP dla `10.42.20.1` i rozgłoszenie `/32` do VRF `K8S`.',
        preventionSummary:
          'Wdrażaj interfejsy SVI Distributed Anycast Gateway jednolicie na wszystkich przełącznikach Leaf obsługujących trasowany VLAN EVPN.'
      }
    }
  });

  // 311. EVPN Route Type: Type-2 vs Type-5 /32 override surprise
  addSim({
    id: 'evpn-sim-311',
    topicRef: 'cisco/evpn5d2b-rt-type2-vs-type5-interplay',
    en: {
      title: 'Traffic to a Migrated VIP Keeps Flowing to the Old Border Rack Despite Subnet Advertisement on New Pod',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A virtual firewall VIP `10.88.50.100` moved from Border Rack (`BL-01`, where it previously ran as an L2 host in VLAN 500) to a routed appliance hanging off `LEAF-302` advertising `10.88.50.0/24` via EVPN Type-5. Yet `LEAF-101` continues sending packets for `10.88.50.100` to `BL-01` and dropping.',
        reportedTopology:
          '`CLIENT` -> `LEAF-101` (VRF `DMZ`) <-> `SPINE-01` <-> `BL-01` (old stale Type-2 `/32` `10.88.50.100`) & `LEAF-302` (new Type-5 `/24` `10.88.50.0/24`).',
        initialConstraints:
          'Do not shut down `BL-01` completely; other active services in VRF `DMZ` depend on `BL-01`.'
      },
      stage2Probes: [
        {
          id: 'ev311-p1',
          label: 'Inspect `show ip route vrf DMZ 10.88.50.100` and `show bgp l2vpn evpn` for Type-2 vs Type-5 on `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip route vrf DMZ 10.88.50.100\nshow bgp l2vpn evpn 10.88.50.100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route vrf DMZ 10.88.50.100\n' +
            '10.88.50.100/32, ubest/mbest: 1/0\n' +
            '    *via 10.255.1.21%default, [200/0], 4d12h, bgp-65001, internal (evpn) segid: 50088\n' +
            '! Longest-prefix match /32 (Type-2 from BL-01 10.255.1.21) beats /24 (Type-5 from LEAF-302)!',
          analysis:
            'High-signal isolation (+2 min MTTR): Longest-prefix match (`/32` beats `/24`!) means the stale Type-2 `/32` host route still advertised by `BL-01` (`10.255.1.21`) overrides the new Type-5 `/24` prefix from `LEAF-302`.'
        },
        {
          id: 'ev311-p2',
          label: 'Inspect local ARP / SVI `Vlan500` on `BL-01` to see why `10.88.50.100` is still advertised',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip arp vrf DMZ 10.88.50.100\nshow mac address-table vlan 500 | include static',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show ip arp vrf DMZ 10.88.50.100\n' +
            '10.88.50.100  18:42:11  0050.56aa.5000  Vlan500\n' +
            '! Stale static ARP or orphan SVI Vlan500 / static MAC remained on BL-01 after decommission!',
          analysis:
            'Confirms a stale ARP entry (or still-attached passive port / long ARP timeout) on `BL-01` `Vlan500` keeps originating the `/32` Type-2 host route.'
        },
        {
          id: 'ev311-p3',
          label: 'Check `show ip route vrf DMZ 10.88.50.0/24` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip route vrf DMZ 10.88.50.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.88.50.0/24, ubest/mbest: 1/0, *via 10.255.1.32%default (LEAF-302)',
          analysis:
            'Low-signal detour (+5 min MTTR): The `/24` Type-5 route IS installed via `LEAF-302`, yet `/32` LPM from `BL-01` intercepts `10.88.50.100`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev311-h1',
          label: 'A stale Type-2 `/32` host route (`10.88.50.100/32`) still originated by `BL-01` overrides `LEAF-302`’s new `/24` Type-5 route via longest-prefix match.',
          isCorrect: true,
          feedback:
            'Confirmed: `10.88.50.100/32` via `BL-01` (`10.255.1.21`) wins over `10.88.50.0/24` via `LEAF-302` (`10.255.1.32`) in the VRF RIB.'
        },
        {
          id: 'ev311-h2',
          label: 'BGP EVPN administrative distance prefers Type-2 over Type-5 even for identical `/24` prefixes.',
          isCorrect: false,
          feedback:
            'Disproved: Type-2 carries `/32` host routes while Type-5 carries `/24` (or `/32` IP prefixes); here `/32` wins strictly due to longer prefix length (LPM).'
        },
        {
          id: 'ev311-h3',
          label: '`LEAF-302` failed to advertise `10.88.50.0/24` into `l2vpn evpn`.',
          isCorrect: false,
          feedback:
            'Disproved: `10.88.50.0/24` is already present in `LEAF-101` VRF `DMZ` pointing to `10.255.1.32`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev311-a1',
            label: 'Clear BGP EVPN sessions on `LEAF-101` repeatedly.',
            isSafe: false,
            feedback:
              'Ineffective: `BL-01` simply re-advertises the stale `/32` Type-2 route as long as `Vlan500` ARP persists locally.'
          },
          {
            id: 'ev311-a2',
            label: 'Decommission/clear the stale ARP/MAC/SVI `Vlan500` artifact for `10.88.50.100` on `BL-01` (and check `BL-02` if vPC pair), verify the Type-2 `/32` route withdraws across Spines, and confirm `10.88.50.100` routes via `LEAF-302`’s `/24` (or `/32` Type-5).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: removes the stale `/32` Type-2 source at its origin (`BL-01`) so LPM cleanly resolves `10.88.50.100` to `LEAF-302`.'
          },
          {
            id: 'ev311-a3',
            label: 'Filter `10.88.50.100/32` inbound on `LEAF-101` only.',
            isSafe: false,
            feedback:
              'Incomplete: every other Leaf in VRF `DMZ` would still route `10.88.50.100` to `BL-01`.'
          }
        ],
        preconditions: [
          'Verify no active workload still lives on `VLAN 500` at `BL-01` before shutting down or removing `Vlan500`; if `VLAN 500` is still active for other hosts, clear only the stale ARP/static entry for `10.88.50.100`.',
          'Check `BL-02` for mirrored ARP/vPC state if `BL-01/02` form a vPC pair.'
        ],
        riskWarning:
          'Clearing ARP `10.88.50.100` (or retiring `Vlan500` if empty) immediately withdraws `[2]:.../32` and shifts traffic across the entire fabric to `LEAF-302`.',
        fixCommands:
          '! On BL-01 (and BL-02):\n' +
          'clear ip arp 10.88.50.100 vrf DMZ\n' +
          '! And if VLAN 500 is fully retired from BL-01/02:\n' +
          'configure terminal\n' +
          ' no interface Vlan500\n' +
          'end',
        rollbackCommands:
          '! Restore Vlan500 only if legacy workloads remain on BL-01:\n' +
          'configure terminal\n' +
          ' interface Vlan500\n' +
          '  vrf member DMZ\n' +
          '  ip address 10.88.50.1/24\n' +
          '  fabric forwarding mode anycast-gateway\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route vrf DMZ 10.88.50.100\n' +
          '10.88.50.0/24, ubest/mbest: 1/0\n' +
          '    *via 10.255.1.32%default, [200/0], 00:00:06, bgp-65001, internal (evpn) segid: 50088',
        preventionSummary:
          'Always audit and purge stale Type-2 `/32` ARPs/SVIs on legacy Leafs whenever migrating a VIP or subnet behind a routed Type-5 Border/Leaf.'
      }
    },
    uk: {
      title: 'Трафік до перенесеного VIP продовжує йти на стару Border-стійку, попри оголошення підмережі на новому поді',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'VIP віртуального брандмауера `10.88.50.100` перенесли з Border-стійки (`BL-01`, де він працював як L2-хост у VLAN 500) за маршрутизований пристрій на `LEAF-302`, що оголошує `10.88.50.0/24` через EVPN Type-5. Проте `LEAF-101` далі шле пакети до `10.88.50.100` на `BL-01`.',
        reportedTopology:
          '`CLIENT` -> `LEAF-101` (VRF `DMZ`) <-> `SPINE-01` <-> `BL-01` (застарілий Type-2 `/32` `10.88.50.100`) і `LEAF-302` (новий Type-5 `/24` `10.88.50.0/24`).',
        initialConstraints:
          'Не вимикайте `BL-01` повністю; інші сервіси у VRF `DMZ` працюють через `BL-01`.'
      },
      stage2Probes: [
        {
          id: 'ev311-p1',
          label: 'Перевірити `show ip route vrf DMZ 10.88.50.100` і Type-2/Type-5 у `show bgp l2vpn evpn` на `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): за правилом найдовшого збігу префікса (`/32` перемагає `/24`!) застарілий хостовий маршрут Type-2 `/32`, який досі оголошує `BL-01` (`10.255.1.21`), перекриває новий префікс Type-5 `/24` від `LEAF-302`.'
        },
        {
          id: 'ev311-p2',
          label: 'Перевірити локальний ARP / SVI `Vlan500` на `BL-01`, чому `10.88.50.100` досі оголошується',
          analysis:
            'Підтверджує, що застарілий запис ARP або активний SVI `Vlan500` на `BL-01` продовжує генерувати хостовий маршрут Type-2 `/32`.'
        },
        {
          id: 'ev311-p3',
          label: 'Перевірити `show ip route vrf DMZ 10.88.50.0/24` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрут `/24` Type-5 уже встановлено через `LEAF-302`, але `/32` LPM від `BL-01` перехоплює `10.88.50.100`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev311-h1',
          label: 'Застарілий маршрут Type-2 `/32` (`10.88.50.100/32`) від `BL-01` перекриває новий маршрут Type-5 `/24` від `LEAF-302` за правилом найдовшого збігу префікса (LPM).',
          feedback:
            'Підтверджено: `10.88.50.100/32` через `BL-01` (`10.255.1.21`) перемагає `10.88.50.0/24` через `LEAF-302` (`10.255.1.32`) у VRF RIB.'
        },
        {
          id: 'ev311-h2',
          label: 'Адміністративна відстань BGP EVPN надає перевагу Type-2 над Type-5 навіть для однакових `/24`.',
          feedback:
            'Спростовано: Type-2 переносить `/32` хостові маршрути, а Type-5 — `/24`; тут `/32` перемагає суто за довжиною маски.'
        },
        {
          id: 'ev311-h3',
          label: '`LEAF-302` не оголосив `10.88.50.0/24` у `l2vpn evpn`.',
          feedback:
            'Спростовано: `10.88.50.0/24` уже присутній у VRF `DMZ` на `LEAF-101` через `10.255.1.32`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev311-a1',
            label: 'Багаторазово скидати сесії BGP EVPN на `LEAF-101`.',
            feedback:
              'Неефективно: `BL-01` повторно оголошуватиме застарілий Type-2 `/32`, доки на ньому існує ARP `Vlan500`.'
          },
          {
            id: 'ev311-a2',
            label: 'Очистити застарілий запис ARP/MAC/SVI `Vlan500` для `10.88.50.100` на `BL-01` (та `BL-02`, якщо vPC), перевірити відкликання Type-2 `/32` і маршрутизацію `10.88.50.100` через `/24` `LEAF-302`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває джерело застарілого `/32` Type-2 на `BL-01`, повертаючи вибір маршруту до `LEAF-302`.'
          },
          {
            id: 'ev311-a3',
            label: 'Відфільтрувати `10.88.50.100/32` лише на вході `LEAF-101`.',
            feedback:
              'Неповно: усі інші Leaf у VRF `DMZ` і надалі надсилатимуть трафік до `BL-01`.'
          }
        ],
        preconditions: [
          'Перевірте, чи немає інших активних хостів у `VLAN 500` на `BL-01`, перш ніж видаляти `Vlan500`; інакше очистьте лише ARP `10.88.50.100`.',
          'Перевірте також `BL-02`, якщо `BL-01/02` працюють у парі vPC.'
        ],
        riskWarning:
          'Очищення ARP `10.88.50.100` (або виведення `Vlan500`) миттєво відкличе `[2]:.../32` і переключить трафік усієї фабрики на `LEAF-302`.',
        preventionSummary:
          'Завжди очищуйте застарілі Type-2 `/32` ARP і SVI на попередніх Leaf-комутаторах при перенесенні VIP або підмереж за маршрутизовані префікси Type-5.'
      }
    },
    pl: {
      title: 'Ruch do przeniesionego VIP nadal płynie do starej szafy Border mimo rozgłoszenia podsieci na nowym podzie',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'VIP wirtualnego firewalla `10.88.50.100` został przeniesiony z szafy Border (`BL-01`, gdzie działał jako host L2 w VLAN 500) za trasowane urządzenie na `LEAF-302` rozgłaszające `10.88.50.0/24` przez EVPN Type-5. Mimo to `LEAF-101` wciąż wysyła pakiety dla `10.88.50.100` na `BL-01`.',
        reportedTopology:
          '`CLIENT` -> `LEAF-101` (VRF `DMZ`) <-> `SPINE-01` <-> `BL-01` (stary Type-2 `/32` `10.88.50.100`) i `LEAF-302` (nowy Type-5 `/24` `10.88.50.0/24`).',
        initialConstraints:
          'Nie wyłączaj całkowicie `BL-01`; inne aktywne usługi w VRF `DMZ` zależą od `BL-01`.'
      },
      stage2Probes: [
        {
          id: 'ev311-p1',
          label: 'Sprawdź `show ip route vrf DMZ 10.88.50.100` oraz Type-2 vs Type-5 w `show bgp l2vpn evpn` na `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zgodnie z regułą najdłuższego dopasowania prefiksu (`/32` wygrywa z `/24`!), nieaktualna trasa hosta Type-2 `/32` nadal rozgłaszana przez `BL-01` (`10.255.1.21`) przesłania nowy prefiks Type-5 `/24` z `LEAF-302`.'
        },
        {
          id: 'ev311-p2',
          label: 'Sprawdź lokalny ARP / SVI `Vlan500` na `BL-01`, aby ustalić, dlaczego `10.88.50.100` wciąż jest rozgłaszany',
          analysis:
            'Potwierdza, że nieaktualny wpis ARP lub aktywny SVI `Vlan500` na `BL-01` podtrzymuje rozgłaszanie trasy Type-2 `/32`.'
        },
        {
          id: 'ev311-p3',
          label: 'Sprawdź `show ip route vrf DMZ 10.88.50.0/24` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): trasa `/24` Type-5 jest już zainstalowana przez `LEAF-302`, ale `/32` LPM z `BL-01` przechwytuje ruch do `10.88.50.100`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev311-h1',
          label: 'Nieaktualna trasa Type-2 `/32` (`10.88.50.100/32`) nadal rozgłaszana przez `BL-01` wygrywa z nową trasą Type-5 `/24` z `LEAF-302` przez najdłuższe dopasowanie prefiksu (LPM).',
          feedback:
            'Potwierdzone: `10.88.50.100/32` przez `BL-01` (`10.255.1.21`) wygrywa z `10.88.50.0/24` przez `LEAF-302` (`10.255.1.32`) w tablicy VRF.'
        },
        {
          id: 'ev311-h2',
          label: 'Dystans administracyjny BGP EVPN preferuje Type-2 ponad Type-5 nawet dla identycznych prefiksów `/24`.',
          feedback:
            'Obalone: Type-2 przenosi trasy hostów `/32`, a Type-5 prefiksy `/24`; tutaj `/32` wygrywa wyłącznie z powodu dłuższej maski.'
        },
        {
          id: 'ev311-h3',
          label: '`LEAF-302` nie rozgłosił `10.88.50.0/24` do `l2vpn evpn`.',
          feedback:
            'Obalone: `10.88.50.0/24` jest już obecne w VRF `DMZ` na `LEAF-101` przez `10.255.1.32`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev311-a1',
            label: 'Wielokrotnie resetuj sesje BGP EVPN na `LEAF-101`.',
            feedback:
              'Nieskuteczne: `BL-01` ponownie rozgłosi nieaktualny wpis Type-2 `/32`, dopóki istnieje na nim lokalny ARP `Vlan500`.'
          },
          {
            id: 'ev311-a2',
            label: 'Wyczyść nieaktualny wpis ARP/MAC/SVI `Vlan500` dla `10.88.50.100` na `BL-01` (oraz `BL-02`, jeśli vPC), zweryfikuj wycofanie Type-2 `/32` i trasowanie `10.88.50.100` przez `/24` na `LEAF-302`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa źródło nieaktualnego `/32` Type-2 na `BL-01`, pozwalając LPM skierować `10.88.50.100` na `LEAF-302`.'
          },
          {
            id: 'ev311-a3',
            label: 'Odfiltruj `10.88.50.100/32` wyłącznie na wejściu `LEAF-101`.',
            feedback:
              'Niepełne: wszystkie pozostałe przełączniki Leaf w VRF `DMZ` nadal kierowałyby ruch na `BL-01`.'
          }
        ],
        preconditions: [
          'Sprawdź, czy w `VLAN 500` na `BL-01` nie działają inne hosty przed usunięciem `Vlan500`; w przeciwnym razie wyczyść tylko ARP `10.88.50.100`.',
          'Zweryfikuj także `BL-02`, jeśli `BL-01/02` tworzą parę vPC.'
        ],
        riskWarning:
          'Wyczyszczenie ARP `10.88.50.100` (lub wycofanie pustego `Vlan500`) natychmiast wycofa `[2]:.../32` i przełączy ruch w całym fabric na `LEAF-302`.',
        preventionSummary:
          'Zawsze czyść nieaktualne wpisy ARP Type-2 `/32` i SVI na starych przełącznikach Leaf przy migracji VIP lub podsieci za prefiksy Type-5.'
      }
    }
  });

  // 312. EVPN Route Type: Missing Type-3 IMET peer
  addSim({
    id: 'evpn-sim-312',
    topicRef: 'cisco/evpn5d2b-rt-type3-imet',
    en: {
      title: 'Ingress-Replication Segment Drops All Broadcast/ARP Traffic to New Rack-7 While Known Unicast Flows Pass',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Rack-7 (`LEAF-107`) was added to L2VNI `20330` (VLAN 330, Ingress Replication BUM mode). Existing workloads on `LEAF-101` cannot discover new hosts on `LEAF-107` via ARP, even though manually seeded ARP entries work bidirectionally.',
        reportedTopology:
          '`LEAF-101` (VLAN 330, `L2VNI 20330`, `ingress-replication protocol bgp`) <-> `SPINE-01` <-> `LEAF-107` (VLAN 330, `L2VNI 20330`?!).',
        initialConstraints:
          'Do not convert VLAN 330 to multicast underlay; check EVPN Type-3 IMET peer state on both `LEAF-101` and `LEAF-107`.'
      },
      stage2Probes: [
        {
          id: 'ev312-p1',
          label: 'Inspect `show nve vni ingress-replication` and `show bgp l2vpn evpn route-type 3` on `LEAF-101` and `LEAF-107`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve vni 20330 ingress-replication\nshow bgp l2vpn evpn route-type 3 vni 20330',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni 20330 ingress-replication\n' +
            'VNI      Replication List   Source\n' +
            '20330    10.255.1.2         BGP\n' +
            '! 10.255.1.7 (LEAF-107) is missing!\n' +
            'LEAF-107# show running-config interface nve1 | section 20330\n' +
            '  member vni 20330\n' +
            '    ! missing: ingress-replication protocol bgp',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-107` declared `member vni 20330` under `interface nve1` without `ingress-replication protocol bgp` (and without `mcast-group`), so `LEAF-107` never originated an EVPN Type-3 IMET route and `LEAF-101` omits `10.255.1.7` from its BUM replication list.'
        },
        {
          id: 'ev312-p2',
          label: 'Verify `evpn / vni 20330 l2` RD and RT on `LEAF-107`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config | section "vni 20330"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-107# show running-config | section "vni 20330"\n' +
            'evpn\n' +
            '  vni 20330 l2\n' +
            '    rd auto\n' +
            '    route-target import auto\n' +
            '    route-target export auto',
          analysis:
            'Confirms `evpn vni 20330 l2` has valid auto RDs/RTs (explaining why known unicast Type-2 works), isolating the missing knob to NVE Type-3 IR mode.'
        },
        {
          id: 'ev312-p3',
          label: 'Run `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.7  Up  CP  01:12:00  0022.bdf8.1907',
          analysis:
            'Low-signal detour (+5 min MTTR): `show nve peers` shows `10.255.1.7` Up because Type-2 or other VNIs brought the VTEP peer up, hiding the missing Type-3 IR list entry specifically for VNI `20330`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev312-h1',
          label: '`LEAF-107` omitted `ingress-replication protocol bgp` under `interface nve1 -> member vni 20330`, suppressing EVPN Type-3 IMET advertisement and BUM head-end replication.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-101` replication list omits `10.255.1.7` and `LEAF-107` lacks `ingress-replication protocol bgp` on VNI `20330`.'
        },
        {
          id: 'ev312-h2',
          label: '`SPINE-01` blocks EVPN Type-3 routes because `ip pim sparse-mode` is absent on Spine interfaces.',
          isCorrect: false,
          feedback:
            'Disproved: Ingress Replication uses unicast head-end replication and never requires PIM on Spine links.'
        },
        {
          id: 'ev312-h3',
          label: '`LEAF-101` has `suppress-arp` enabled on VNI 20330 without L2VNI.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-107` never receives broadcast/ARP frames in the first place because it is absent from `LEAF-101` IMET replication list.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev312-a1',
            label: 'Add `mcast-group 239.1.1.33` only on `LEAF-107` while keeping `LEAF-101` on `ingress-replication`.',
            isSafe: false,
            feedback:
              'Incompatible mismatch: mixing multicast underlay on one leaf and IR on another breaks BUM delivery.'
          },
          {
            id: 'ev312-a2',
            label: 'Configure `ingress-replication protocol bgp` under `interface nve1 -> member vni 20330` on `LEAF-107`, then verify EVPN Type-3 IMET from `10.255.1.7` populates `show nve vni 20330 ingress-replication` on `LEAF-101`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: originates Type-3 IMET from `LEAF-107` so all fabric peers add `10.255.1.7` to their VNI `20330` BUM replication list.'
          },
          {
            id: 'ev312-a3',
            label: 'Manually add `peer-ip 10.255.1.7` via `ingress-replication protocol static` on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Fragile and incomplete: ignores other Leafs and fails to fix `LEAF-107`’s own missing outbound IR list.'
          }
        ],
        preconditions: [
          'Confirm every other Leaf participating in VNI `20330` uses `ingress-replication protocol bgp`.',
          'Check `show nve vni 20330` on `LEAF-107` to verify VNI mode is `CP`.'
        ],
        riskWarning:
          'Enabling `ingress-replication protocol bgp` on `LEAF-107` immediately joins `10.255.1.7` to the VNI `20330` BUM flood tree with zero impact to existing unicast flows.',
        fixCommands:
          '! On LEAF-107:\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 20330\n' +
          '   ingress-replication protocol bgp\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 20330\n' +
          '   no ingress-replication protocol bgp\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show nve vni 20330 ingress-replication\n' +
          'VNI      Replication List   Source\n' +
          '20330    10.255.1.2         BGP\n' +
          '20330    10.255.1.7         BGP',
        preventionSummary:
          'Verify both `show nve peers` and per-VNI `show nve vni <vni> ingress-replication` (Type-3 IMET) whenever onboarding a new Leaf to an L2VNI.'
      }
    },
    uk: {
      title: 'Сегмент з Ingress Replication втрачає весь broadcast/ARP до нової стійки-7, хоча відомий юнікаст проходить',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Стійку-7 (`LEAF-107`) додали до L2VNI `20330` (VLAN 330, режим BUM Ingress Replication). Хости на `LEAF-101` не можуть знайти нові сервери на `LEAF-107` через ARP, хоча вручну прописаний ARP працює в обидва боки.',
        reportedTopology:
          '`LEAF-101` (VLAN 330, `L2VNI 20330`, `ingress-replication protocol bgp`) <-> `SPINE-01` <-> `LEAF-107` (VLAN 330, `L2VNI 20330`?!).',
        initialConstraints:
          'Не переводьте VLAN 330 на мультикаст underlay; перевірте стан пірів EVPN Type-3 IMET на `LEAF-101` і `LEAF-107`.'
      },
      stage2Probes: [
        {
          id: 'ev312-p1',
          label: 'Перевірити `show nve vni 20330 ingress-replication` і маршрути Type-3 на `LEAF-101` і `LEAF-107`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-107` прописав `member vni 20330` під `interface nve1` без `ingress-replication protocol bgp`, тому не згенерував маршрут EVPN Type-3 IMET і `LEAF-101` не додав `10.255.1.7` до списку реплікації BUM.'
        },
        {
          id: 'ev312-p2',
          label: 'Перевірити RD і RT для `evpn vni 20330 l2` на `LEAF-107`',
          analysis:
            'Підтверджує, що `evpn vni 20330 l2` має коректні auto RD/RT (тому відомий юнікаст Type-2 працює), локалізуючи проблему у відсутності режиму IR на NVE.'
        },
        {
          id: 'ev312-p3',
          label: 'Виконати `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `show nve peers` показує `10.255.1.7` Up завдяки іншим VNI або Type-2, приховуючи відсутність запису Type-3 саме для VNI `20330`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev312-h1',
          label: 'На `LEAF-107` пропущено `ingress-replication protocol bgp` у `interface nve1 -> member vni 20330`, що блокує оголошення EVPN Type-3 IMET і реплікацію BUM.',
          feedback:
            'Підтверджено: список реплікації `LEAF-101` не містить `10.255.1.7`, а на `LEAF-107` відсутня `ingress-replication protocol bgp` для VNI `20330`.'
        },
        {
          id: 'ev312-h2',
          label: '`SPINE-01` блокує маршрути Type-3 через відсутність `ip pim sparse-mode` на портах Spine.',
          feedback:
            'Спростовано: Ingress Replication використовує юнікастну реплікацію і не потребує PIM на Spine.'
        },
        {
          id: 'ev312-h3',
          label: 'На `LEAF-101` увімкнено `suppress-arp` для VNI 20330 без L2VNI.',
          feedback:
            'Спростовано: `LEAF-107` узагалі не отримує кадри broadcast/ARP через відсутність у списку IMET на `LEAF-101`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev312-a1',
            label: 'Додати `mcast-group 239.1.1.33` лише на `LEAF-107`, залишивши `LEAF-101` на `ingress-replication`.',
            feedback:
              'Несумісна конфігурація: змішування мультикаст-underlay та IR між різними Leaf ламає доставку BUM.'
          },
          {
            id: 'ev312-a2',
            label: 'Додати `ingress-replication protocol bgp` під `interface nve1 -> member vni 20330` на `LEAF-107` і перевірити появу `10.255.1.7` у `show nve vni 20330 ingress-replication` на `LEAF-101`.',
            feedback:
              'Затверджене детерміноване виправлення: генерує Type-3 IMET від `LEAF-107`, додаючи `10.255.1.7` до списку BUM усіх сусідів.'
          },
          {
            id: 'ev312-a3',
            label: 'Вручну прописати `peer-ip 10.255.1.7` через `ingress-replication protocol static` на `LEAF-101`.',
            feedback:
              'Крихке й неповне рішення: ігнорує інші Leaf та не виправляє порожній вихідний список IR на `LEAF-107`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що всі інші Leaf у VNI `20330` використовують `ingress-replication protocol bgp`.',
          'Перевірте `show nve vni 20330` на `LEAF-107`, щоб режим VNI був `CP`.'
        ],
        riskWarning:
          'Увімкнення `ingress-replication protocol bgp` на `LEAF-107` негайно підключить `10.255.1.7` до дерева розсилки BUM VNI `20330` без впливу на чинний юнікаст.',
        preventionSummary:
          'При підключенні нового Leaf до L2VNI перевіряйте не лише `show nve peers`, а й `show nve vni <vni> ingress-replication` (Type-3 IMET).'
      }
    },
    pl: {
      title: 'Segment z Ingress Replication gubi cały ruch broadcast/ARP do nowej Szafy-7, gdy znany unicast działa',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Szafa-7 (`LEAF-107`) została dodana do L2VNI `20330` (VLAN 330, tryb BUM Ingress Replication). Istniejące maszyny na `LEAF-101` nie mogą odnaleźć nowych hostów na `LEAF-107` przez ARP, mimo że ręcznie dodane wpisy ARP działają w obie strony.',
        reportedTopology:
          '`LEAF-101` (VLAN 330, `L2VNI 20330`, `ingress-replication protocol bgp`) <-> `SPINE-01` <-> `LEAF-107` (VLAN 330, `L2VNI 20330`?!).',
        initialConstraints:
          'Nie przełączaj VLAN 330 na multicast underlay; zweryfikuj stan peerów EVPN Type-3 IMET na `LEAF-101` i `LEAF-107`.'
      },
      stage2Probes: [
        {
          id: 'ev312-p1',
          label: 'Sprawdź `show nve vni 20330 ingress-replication` oraz trasy Type-3 na `LEAF-101` i `LEAF-107`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-107` zadeklarował `member vni 20330` pod `interface nve1` bez `ingress-replication protocol bgp`, więc nie wygenerował trasy EVPN Type-3 IMET i `LEAF-101` pomija `10.255.1.7` na liście replikacji BUM.'
        },
        {
          id: 'ev312-p2',
          label: 'Zweryfikuj RD i RT dla `evpn vni 20330 l2` na `LEAF-107`',
          analysis:
            'Potwierdza, że `evpn vni 20330 l2` ma poprawne auto RD/RT (stąd działa znany unicast Type-2), izolując brak trybu IR na NVE.'
        },
        {
          id: 'ev312-p3',
          label: 'Wykonaj `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `show nve peers` pokazuje `10.255.1.7` jako Up dzięki innym VNI lub Type-2, ukrywając brak wpisu Type-3 dokładnie dla VNI `20330`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev312-h1',
          label: '`LEAF-107` pominął `ingress-replication protocol bgp` pod `interface nve1 -> member vni 20330`, blokując rozgłaszanie EVPN Type-3 IMET i replikację BUM.',
          feedback:
            'Potwierdzone: lista replikacji `LEAF-101` pomija `10.255.1.7`, a `LEAF-107` nie ma `ingress-replication protocol bgp` dla VNI `20330`.'
        },
        {
          id: 'ev312-h2',
          label: '`SPINE-01` blokuje trasy Type-3 z powodu braku `ip pim sparse-mode` na łączach Spine.',
          feedback:
            'Obalone: Ingress Replication korzysta z replikacji unicast i nigdy nie wymaga PIM na Spine.'
        },
        {
          id: 'ev312-h3',
          label: 'Na `LEAF-101` włączono `suppress-arp` dla VNI 20330 bez L2VNI.',
          feedback:
            'Obalone: `LEAF-107` w ogóle nie odbiera ramek broadcast/ARP, ponieważ brak go na liście IMET w `LEAF-101`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev312-a1',
            label: 'Dodaj `mcast-group 239.1.1.33` wyłącznie na `LEAF-107`, pozostawiając `LEAF-101` w `ingress-replication`.',
            feedback:
              'Niezgodna konfiguracja: mieszanie multicast underlay i IR między Leafami uniemożliwia dostarczanie BUM.'
          },
          {
            id: 'ev312-a2',
            label: 'Dodaj `ingress-replication protocol bgp` pod `interface nve1 -> member vni 20330` na `LEAF-107` i potwierdź pojawienie się `10.255.1.7` w `show nve vni 20330 ingress-replication` na `LEAF-101`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: generuje Type-3 IMET z `LEAF-107`, dodając `10.255.1.7` do listy BUM wszystkich peerów.'
          },
          {
            id: 'ev312-a3',
            label: 'Ręcznie dodaj `peer-ip 10.255.1.7` przez `ingress-replication protocol static` na `LEAF-101`.',
            feedback:
              'Kruche i niepełne: pomija pozostałe Leafy i nie naprawia pustej listy wychodzącej IR na `LEAF-107`.'
          }
        ],
        preconditions: [
          'Potwierdź, że wszystkie inne Leafy dla VNI `20330` używają `ingress-replication protocol bgp`.',
          'Sprawdź `show nve vni 20330` na `LEAF-107`, aby tryb VNI wynosił `CP`.'
        ],
        riskWarning:
          'Włączenie `ingress-replication protocol bgp` na `LEAF-107` natychmiast doda `10.255.1.7` do drzewa BUM VNI `20330` bez wpływu na działający ruch unicast.',
        preventionSummary:
          'Przy dołączaniu nowego przełącznika Leaf do L2VNI sprawdzaj zarówno `show nve peers`, jak i `show nve vni <vni> ingress-replication` (Type-3 IMET).'
      }
    }
  });

  // 313. EVPN Route Type: Stale MAC Mobility sequence blocking migration
  addSim({
    id: 'evpn-sim-313',
    topicRef: 'cisco/evpn5d2b-rt-mac-mobility-sticky',
    en: {
      title: 'Cold-Restored VM Fails to Receive Traffic on New Host Because Fabric Still Forwards to Decommissioned Rack',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'An application VM (`0050.56ab.9901`, `10.65.12.40`) was restored from snapshot onto an ESXi host on `LEAF-202` after its original host on `LEAF-101` crashed. Despite the VM booting cleanly and sending gratuitous ARPs on `LEAF-202`, remote leafs still forward packets to `LEAF-101`.',
        reportedTopology:
          '`CLIENT` -> `LEAF-103` <-> `SPINE-01` <-> `LEAF-101` (old rack, crashed ESXi NIC link still down or sticky?) & `LEAF-202` (new restored VM `0050.56ab.9901`).',
        initialConstraints:
          'Do not change the VM’s MAC address (`0050.56ab.9901`) because its licensing dongle is bound to that MAC.'
      },
      stage2Probes: [
        {
          id: 'ev313-p1',
          label: 'Inspect `show bgp l2vpn evpn 0050.56ab.9901` path selection and MAC Mobility seq/sticky flags on `LEAF-103` and `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 0050.56ab.9901\nshow l2route evpn mac evi 20120 mac 0050.56ab.9901 detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-103# show bgp l2vpn evpn 0050.56ab.9901\n' +
            '*>i[2]:.../272  10.255.1.1 (LEAF-101)  Extcommunity: MAC Mobility:1 (Seq:12, Sticky:0)\n' +
            '* i[2]:.../272  10.255.1.22 (LEAF-202) Extcommunity: MAC Mobility:0 (Seq:0)\n' +
            'LEAF-101# show mac address-table vlan 120 | include 0050.56ab.9901\n' +
            '120  0050.56ab.9901  static  Eth1/8  ! Static/sticky port-security or old static MAC entry on LEAF-101!',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-101` still holds a higher-sequence (`Seq:12`) or `static` MAC entry on `Eth1/8`, while `LEAF-202` originated `Seq:0` when the VM was restored from snapshot! In EVPN BGP best-path, higher `MAC Mobility` sequence (`Seq:12` > `Seq:0`) always wins, pinning traffic to `LEAF-101`.'
        },
        {
          id: 'ev313-p2',
          label: 'Check `show running-config interface Ethernet1/8` and `show l2route evpn mac` on `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/8\nshow running-config | include 0050.56ab.9901',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config | include 0050.56ab.9901\n' +
            'mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8',
          analysis:
            'Confirms a leftover `mac address-table static` entry on `LEAF-101` (`Seq:12`, sticky/static precedence) kept advertising the old location even after the host died.'
        },
        {
          id: 'ev313-p3',
          label: 'Check `show bgp l2vpn evpn` on `LEAF-202` for local learning',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show mac address-table vlan 120 | include 0050.56ab.9901',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-202# show mac address-table vlan 120\n' +
            '120  0050.56ab.9901  dynamic  Eth1/14',
          analysis:
            'Low-signal detour (+5 min MTTR): `LEAF-202` already learned the MAC locally; the tie-break loss happens in EVPN BGP MAC Mobility sequence comparison against `LEAF-101`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev313-h1',
          label: '`LEAF-101` holds a stale `mac address-table static` (and higher `MAC Mobility Seq:12`) entry for `0050.56ab.9901`, overriding `LEAF-202`’s newly learned `Seq:0` route in EVPN.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-103` prefers `10.255.1.1` (`Seq:12`) over `10.255.1.22` (`Seq:0`) and `LEAF-101` has a static MAC binding on `Eth1/8`.'
        },
        {
          id: 'ev313-h2',
          label: '`LEAF-202` failed to advertise `0050.56ab.9901` into BGP EVPN because `suppress-arp` dropped its GARP.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-103` clearly receives the `10.255.1.22` EVPN path in its BGP table—it just loses best-path to `Seq:12`.'
        },
        {
          id: 'ev313-h3',
          label: 'SPINE-01 dropped `LEAF-202`’s Type-2 route due to RD collision.',
          isCorrect: false,
          feedback:
            'Disproved: both routes appear on `LEAF-103` simultaneously.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev313-a1',
            label: 'Configure `mac address-table static 0050.56ab.9901` on `LEAF-202` as well.',
            isSafe: false,
            feedback:
              'Triggers duplicate/sticky MAC conflict across `LEAF-101` and `LEAF-202` instead of allowing clean dynamic mobility.'
          },
          {
            id: 'ev313-a2',
            label: 'Remove the stale `no mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8` on `LEAF-101`, clear dynamic MAC/ARP if cached, and verify `LEAF-101` withdraws its Type-2 route so `LEAF-202` (`10.255.1.22`) becomes best path.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: removes the stale static/higher-sequence Type-2 anchor on `LEAF-101`, allowing `LEAF-202` to take ownership cleanly.'
          },
          {
            id: 'ev313-a3',
            label: 'Change `0050.56ab.9901` MAC address on the VM NIC despite license lock.',
            isSafe: false,
            feedback:
              'Violates constraint and breaks application licensing.'
          }
        ],
        preconditions: [
          'Verify the original VM on `LEAF-101` `Eth1/8` is completely powered off/decommissioned so it cannot transmit frames and trigger a duplicate MAC condition.',
          'Check `show l2route evpn mac-ip all` on `LEAF-101` after removing the static MAC.'
        ],
        riskWarning:
          'Removing the static MAC on `LEAF-101` immediately withdraws its Type-2 NLRI across the fabric and shifts all remote VTEPs to `LEAF-202`.',
        fixCommands:
          '! On LEAF-101:\n' +
          'configure terminal\n' +
          ' no mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8\n' +
          'end\n' +
          'clear mac address-table dynamic address 0050.56ab.9901 vlan 120',
        rollbackCommands:
          'configure terminal\n' +
          ' mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-103# show bgp l2vpn evpn 0050.56ab.9901\n' +
          '*>i[2]:.../272  10.255.1.22 (LEAF-202) Extcommunity: RT:65001:20120 ENCAP:8',
        preventionSummary:
          'Avoid manual `mac address-table static` bindings on dynamic VMware/EVPN VLANs; rely on dynamic EVPN MAC mobility and include MAC-table cleanup in host decommission runbooks.'
      }
    },
    uk: {
      title: 'Відновлена з резервної копії ВМ не отримує трафік на новому хості, бо фабрика шле його на стару стійку',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'ВМ (`0050.56ab.9901`, `10.65.12.40`) відновили зі знімка на хості ESXi у `LEAF-202` після збою старого хоста на `LEAF-101`. Хоч ВМ завантажилася та надіслала GARP на `LEAF-202`, віддалені Leaf досі спрямовують пакети на `LEAF-101`.',
        reportedTopology:
          '`CLIENT` -> `LEAF-103` <-> `SPINE-01` <-> `LEAF-101` (стара стійка) та `LEAF-202` (нова відновлена ВМ `0050.56ab.9901`).',
        initialConstraints:
          'Не змінюйте MAC-адресу ВМ (`0050.56ab.9901`), оскільки до неї привʼязана ліцензія програми.'
      },
      stage2Probes: [
        {
          id: 'ev313-p1',
          label: 'Перевірити вибір шляху в `show bgp l2vpn evpn 0050.56ab.9901` і прапорці MAC Mobility на `LEAF-103` і `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-101` усе ще утримує старий статичний запис MAC або вищий номер послідовності (`Seq:12`) на `Eth1/8`, тоді як `LEAF-202` оголосив `Seq:0` після холодного відновлення. У BGP EVPN перемагає вищий `MAC Mobility Seq` (`Seq:12` > `Seq:0`), привʼязуючи трафік до `LEAF-101`.'
        },
        {
          id: 'ev313-p2',
          label: 'Перевірити `show running-config` щодо статичних MAC на `LEAF-101`',
          analysis:
            'Підтверджує залишений запис `mac address-table static 0050.56ab.9901` на `LEAF-101`, який продовжує оголошувати старе розташування.'
        },
        {
          id: 'ev313-p3',
          label: 'Перевірити локальне вивчення MAC на `LEAF-202`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `LEAF-202` уже вивчив MAC локально; програш відбувається при порівнянні `MAC Mobility Seq` у BGP EVPN проти `LEAF-101`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev313-h1',
          label: '`LEAF-101` тримає застарілий `mac address-table static` (і вищий `MAC Mobility Seq:12`) для `0050.56ab.9901`, перемагаючи новий маршрут `Seq:0` від `LEAF-202` в EVPN.',
          feedback:
            'Підтверджено: `LEAF-103` обирає `10.255.1.1` (`Seq:12`) замість `10.255.1.22` (`Seq:0`), а на `LEAF-101` прописано статичний MAC на `Eth1/8`.'
        },
        {
          id: 'ev313-h2',
          label: '`LEAF-202` не оголосив `0050.56ab.9901` у BGP EVPN через блокування GARP функцією `suppress-arp`.',
          feedback:
            'Спростовано: `LEAF-103` явно отримує шлях `10.255.1.22` у своїй таблиці BGP — він просто програє вибір `Seq:12`.'
        },
        {
          id: 'ev313-h3',
          label: '`SPINE-01` відкинув маршрут Type-2 від `LEAF-202` через колізію RD.',
          feedback:
            'Спростовано: обидва маршрути одночасно присутні на `LEAF-103`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev313-a1',
            label: 'Налаштувати `mac address-table static 0050.56ab.9901` також і на `LEAF-202`.',
            feedback:
              'Спричинить конфлікт дубльованого/закріпленого MAC між `LEAF-101` і `LEAF-202` замість нормальної динамічної міграції.'
          },
          {
            id: 'ev313-a2',
            label: 'Видалити застарілий `no mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8` на `LEAF-101`, очистити кеш і переконатися, що `LEAF-101` відкликав Type-2, а `LEAF-202` (`10.255.1.22`) став найкращим шляхом.',
            feedback:
              'Затверджене детерміноване виправлення: прибирає застарілу привʼязку на `LEAF-101`, повертаючи трафік на `LEAF-202`.'
          },
          {
            id: 'ev313-a3',
            label: 'Змінити MAC-адресу на мережевому адаптері ВМ попри привʼязку ліцензії.',
            feedback:
              'Порушує обмеження та зламає ліцензування застосунку.'
          }
        ],
        preconditions: [
          'Переконайтеся, що стара ВМ на `LEAF-101` `Eth1/8` повністю вимкнена, щоб уникнути дублювання MAC.',
          'Перевірте `show l2route evpn mac-ip all` на `LEAF-101` після видалення статичного запису.'
        ],
        riskWarning:
          'Видалення статичного MAC на `LEAF-101` негайно відкличе його NLRI Type-2 у всій фабриці та перемкне всі віддалені VTEP на `LEAF-202`.',
        preventionSummary:
          'Уникайте ручних `mac address-table static` на динамічних VLAN VMware/EVPN та включайте очищення MAC-таблиць у регламенти виведення серверів з експлуатації.'
      }
    },
    pl: {
      title: 'Odtworzona ze zdjęcia maszyna VM nie odbiera ruchu na nowym hoście, bo sieć kieruje go na starą szafę',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Maszyna VM (`0050.56ab.9901`, `10.65.12.40`) została przywrócona z kopii na hoście ESXi w `LEAF-202` po awarii poprzedniego hosta na `LEAF-101`. Mimo uruchomienia VM i wysłania GARP na `LEAF-202`, zdalne przełączniki Leaf nadal kierują pakiety do `LEAF-101`.',
        reportedTopology:
          '`CLIENT` -> `LEAF-103` <-> `SPINE-01` <-> `LEAF-101` (stara szafa) i `LEAF-202` (nowo odtworzona VM `0050.56ab.9901`).',
        initialConstraints:
          'Nie zmieniaj adresu MAC maszyny VM (`0050.56ab.9901`), ponieważ jest do niego przypisana licencja aplikacji.'
      },
      stage2Probes: [
        {
          id: 'ev313-p1',
          label: 'Sprawdź wybór ścieżki w `show bgp l2vpn evpn 0050.56ab.9901` i flagi MAC Mobility na `LEAF-103` oraz `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-101` nadal utrzymuje stary statyczny wpis MAC lub wyższy numer sekwencji (`Seq:12`) na `Eth1/8`, podczas gdy `LEAF-202` wygenerował `Seq:0` po odtworzeniu ze zdjęcia. W BGP EVPN wyższy numer `MAC Mobility Seq` (`Seq:12` > `Seq:0`) zawsze wygrywa, przypinając ruch do `LEAF-101`.'
        },
        {
          id: 'ev313-p2',
          label: 'Sprawdź `show running-config` pod kątem statycznych MAC na `LEAF-101`',
          analysis:
            'Potwierdza pozostały wpis `mac address-table static 0050.56ab.9901` na `LEAF-101`, który nadal rozgłasza starą lokalizację.'
        },
        {
          id: 'ev313-p3',
          label: 'Sprawdź lokalne uczenie MAC na `LEAF-202`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `LEAF-202` już nauczył się MAC lokalnie; przegrana następuje przy porównaniu `MAC Mobility Seq` w BGP EVPN względem `LEAF-101`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev313-h1',
          label: '`LEAF-101` utrzymuje nieaktualny wpis `mac address-table static` (oraz wyższy `MAC Mobility Seq:12`) dla `0050.56ab.9901`, wygrywając z nową trasą `Seq:0` z `LEAF-202` w EVPN.',
          feedback:
            'Potwierdzone: `LEAF-103` wybiera `10.255.1.1` (`Seq:12`) ponad `10.255.1.22` (`Seq:0`), a `LEAF-101` ma statyczny MAC na `Eth1/8`.'
        },
        {
          id: 'ev313-h2',
          label: '`LEAF-202` nie rozgłosił `0050.56ab.9901` do BGP EVPN, bo `suppress-arp` odrzuciło jego GARP.',
          feedback:
            'Obalone: `LEAF-103` wyraźnie otrzymuje ścieżkę `10.255.1.22` w swojej tablicy BGP — przegrywa ona jedynie z `Seq:12`.'
        },
        {
          id: 'ev313-h3',
          label: '`SPINE-01` odrzucił trasę Type-2 z `LEAF-202` z powodu kolizji RD.',
          feedback:
            'Obalone: obie trasy widnieją jednocześnie na `LEAF-103`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev313-a1',
            label: 'Skonfiguruj `mac address-table static 0050.56ab.9901` również na `LEAF-202`.',
            feedback:
              'Wywoła konflikt zduplikowanego/statycznego MAC między `LEAF-101` a `LEAF-202` zamiast normalnej dynamicznej mobilności.'
          },
          {
            id: 'ev313-a2',
            label: 'Usuń nieaktualny `no mac address-table static 0050.56ab.9901 vlan 120 interface Ethernet1/8` na `LEAF-101`, wyczyść bufor i potwierdź wycofanie Type-2 z `LEAF-101` oraz wybór `LEAF-202` (`10.255.1.22`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa przestarzałą kotwicę statyczną na `LEAF-101`, pozwalając `LEAF-202` przejąć ruch.'
          },
          {
            id: 'ev313-a3',
            label: 'Zmień adres MAC karty VM mimo blokady licencyjnej.',
            feedback:
              'Łamie ograniczenie i unieważnia licencję aplikacji.'
          }
        ],
        preconditions: [
          'Potwierdź, że stara VM na `LEAF-101` `Eth1/8` jest całkowicie wyłączona, aby nie wywołać konfliktu duplikatu MAC.',
          'Sprawdź `show l2route evpn mac-ip all` na `LEAF-101` po usunięciu statycznego wpisu.'
        ],
        riskWarning:
          'Usunięcie statycznego wpisu MAC na `LEAF-101` natychmiast wycofa jego NLRI Type-2 w całej sieci fabric i przełączy wszystkie zdalne VTEP na `LEAF-202`.',
        preventionSummary:
          'Unikaj ręcznych wpisów `mac address-table static` w dynamicznych sieciach VLAN VMware/EVPN i dodaj czyszczenie tablic MAC do procedur wycofywania hostów.'
      }
    }
  });

  // 314. EVPN Route Type: Type-5 missing advertise l2vpn evpn
  addSim({
    id: 'evpn-sim-314',
    topicRef: 'cisco/evpn5d2b-rt-type5-ip-prefix',
    en: {
      title: 'Border Leaf Learns Campus Summary Routes via VRF-Lite OSPF Yet Compute Pods Never Receive Them',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After migrating `BL-01` external VRF `CORP` campus peering to OSPF VRF-Lite, `BL-01` installs `172.16.0.0/16` in `show ip route vrf CORP` and can ping campus hosts itself, yet Compute Leafs (`LEAF-101..104`) have no route to `172.16.0.0/16`.',
        reportedTopology:
          '`Campus-Core` (`172.16.0.0/16`) <-> OSPF VRF-Lite -> `BL-01` (`vrf CORP`, L3VNI `50010`) <-> `SPINE-01/02` <-> `LEAF-101..104`.',
        initialConstraints:
          'Do not convert `Campus-Core` into an EVPN VTEP; export `172.16.0.0/16` from `BL-01` into the EVPN fabric cleanly.'
      },
      stage2Probes: [
        {
          id: 'ev314-p1',
          label: 'Inspect `show bgp l2vpn evpn 172.16.0.0/16` and `router bgp -> vrf CORP` config on `BL-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 172.16.0.0/16\nshow running-config bgp | section "vrf CORP"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show bgp l2vpn evpn 172.16.0.0/16\n' +
            '% BGP routing table entry not found\n' +
            'BL-01# show running-config bgp | section "vrf CORP"\n' +
            '  vrf CORP\n' +
            '    address-family ipv4 unicast\n' +
            '      redistribute ospf CAMPUS route-map OSPF-TO-BGP\n' +
            '      ! missing: advertise l2vpn evpn',
          analysis:
            'High-signal isolation (+2 min MTTR): OSPF redistributed `172.16.0.0/16` into `BL-01`’s IPv4 VRF `CORP` BGP table, but `advertise l2vpn evpn` is missing under `router bgp -> vrf CORP -> address-family ipv4 unicast`! Without `advertise l2vpn evpn`, NX-OS never converts IPv4 VRF prefixes into EVPN Type-5 NLRI.'
        },
        {
          id: 'ev314-p2',
          label: 'Verify `show bgp ipv4 unicast vrf CORP 172.16.0.0/16` on `BL-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp ipv4 unicast vrf CORP 172.16.0.0/16',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show bgp ipv4 unicast vrf CORP 172.16.0.0/16\n' +
            '*> 172.16.0.0/16  10.254.99.2  0  32768  ?',
          analysis:
            'Confirms `172.16.0.0/16` is present inside `BL-01`’s local BGP IPv4 VRF table—the exact prerequisite before `advertise l2vpn evpn` exports it as Type-5.'
        },
        {
          id: 'ev314-p3',
          label: 'Check `show vrf CORP detail` RTs on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vrf CORP detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show vrf CORP detail\n' +
            'Import/Export RT: 65001:50010',
          analysis:
            'Low-signal detour (+5 min MTTR): `LEAF-101` import RT is valid; `BL-01` never originated the Type-5 route in the first place.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev314-h1',
          label: '`BL-01` omitted `advertise l2vpn evpn` under `router bgp -> vrf CORP -> address-family ipv4 unicast`, so redistributed OSPF routes remain local IPv4 VRF entries without generating EVPN Type-5 NLRIs.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp ipv4 unicast vrf CORP` holds `172.16.0.0/16`, `show bgp l2vpn evpn` has zero entry, and `advertise l2vpn evpn` is missing.'
        },
        {
          id: 'ev314-h2',
          label: '`SPINE-01` requires `retain route-target all` to pass Type-5 routes (while Type-2 works without it).',
          isCorrect: false,
          feedback:
            'Disproved: `retain route-target all` applies uniformly to all EVPN route types, and `BL-01` never originated Type-5 locally.'
        },
        {
          id: 'ev314-h3',
          label: '`BL-01` needs `advertise-pip` before Type-5 routes can be advertised.',
          isCorrect: false,
          feedback:
            'Disproved: `advertise-pip` governs vPC Border Leaf VIP vs PIP next-hop behavior, whereas here `BL-01` generates zero Type-5 routes.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev314-a1',
            label: 'Redistribute OSPF directly inside `address-family l2vpn evpn` globally.',
            isSafe: false,
            feedback:
              'Invalid NX-OS syntax/architecture: `redistribute` runs per-VRF under `address-family ipv4 unicast` and `advertise l2vpn evpn` promotes them into `l2vpn evpn`.'
          },
          {
            id: 'ev314-a2',
            label: 'Add `advertise l2vpn evpn` under `router bgp 65001 -> vrf CORP -> address-family ipv4 unicast` on `BL-01` (and check `BL-02`), then verify `[5]:[0]:[16]:[172.16.0.0]` Type-5 installs in `LEAF-101` VRF `CORP`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: instructs NX-OS BGP to export IPv4 VRF `CORP` prefixes as EVPN Type-5 routes with L3VNI `50010` and Border Router-MAC.'
          },
          {
            id: 'ev314-a3',
            label: 'Configure static routes for `172.16.0.0/16` pointing to `BL-01` on `LEAF-101..104`.',
            isSafe: false,
            feedback:
              'Broken: Compute Leafs have no L3 adjacency to `BL-01` VRF `CORP` outside EVPN Type-5 L3VNI encapsulation.'
          }
        ],
        preconditions: [
          'Verify `route-map OSPF-TO-BGP` permits only intended campus prefixes (`172.16.0.0/16`) so unwanted transit/loopback routes are not leaked as Type-5.',
          'Check `BL-02` as well if `BL-01` and `BL-02` are a redundant Border Leaf pair.'
        ],
        riskWarning:
          'Adding `advertise l2vpn evpn` immediately exports all prefixes in `bgp ipv4 unicast vrf CORP` into the EVPN fabric.',
        fixCommands:
          '! On BL-01 (and BL-02):\n' +
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  vrf CORP\n' +
          '   address-family ipv4 unicast\n' +
          '    advertise l2vpn evpn\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  vrf CORP\n' +
          '   address-family ipv4 unicast\n' +
          '    no advertise l2vpn evpn\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route vrf CORP 172.16.0.0/16\n' +
          '172.16.0.0/16, ubest/mbest: 1/0\n' +
          '    *via 10.255.1.21%default, [200/0], 00:00:08, bgp-65001, internal (evpn) segid: 50010 encap: VXLAN',
        preventionSummary:
          'Include `advertise l2vpn evpn` inside every VRF template under `router bgp -> vrf <NAME> -> address-family ipv4 unicast` and audit `show bgp l2vpn evpn` for Type-5 `[5]:` entries.'
      }
    },
    uk: {
      title: 'Border Leaf вивчає зведені маршрути кампуса через VRF-Lite OSPF, але обчислювальні поди їх не отримують',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після переведення зовнішнього зʼєднання VRF `CORP` на `BL-01` до кампуса на OSPF VRF-Lite, `BL-01` встановлює `172.16.0.0/16` у `show ip route vrf CORP` і сам пінгує хости кампуса, проте `LEAF-101..104` не мають маршруту до `172.16.0.0/16`.',
        reportedTopology:
          '`Campus-Core` (`172.16.0.0/16`) <-> OSPF VRF-Lite -> `BL-01` (`vrf CORP`, L3VNI `50010`) <-> `SPINE-01/02` <-> `LEAF-101..104`.',
        initialConstraints:
          'Не перетворюйте `Campus-Core` на VTEP EVPN; експортуйте `172.16.0.0/16` із `BL-01` до фабрики EVPN коректним способом.'
      },
      stage2Probes: [
        {
          id: 'ev314-p1',
          label: 'Перевірити `show bgp l2vpn evpn 172.16.0.0/16` і конфіг `router bgp -> vrf CORP` на `BL-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): OSPF перерозподілив `172.16.0.0/16` у таблицю BGP IPv4 VRF `CORP` на `BL-01`, але під `router bgp -> vrf CORP -> address-family ipv4 unicast` відсутня команда `advertise l2vpn evpn`! Без неї NX-OS не експортує префікси VRF як EVPN Type-5 NLRI.'
        },
        {
          id: 'ev314-p2',
          label: 'Перевірити `show bgp ipv4 unicast vrf CORP 172.16.0.0/16` на `BL-01`',
          analysis:
            'Підтверджує, що `172.16.0.0/16` уже присутній у локальній таблиці BGP IPv4 VRF на `BL-01` — бракує лише експорту у Type-5.'
        },
        {
          id: 'ev314-p3',
          label: 'Перевірити RT у `show vrf CORP detail` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): RT імпорту на `LEAF-101` коректні; `BL-01` просто не згенерував маршрут Type-5.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev314-h1',
          label: '`BL-01` пропустив `advertise l2vpn evpn` під `router bgp -> vrf CORP -> address-family ipv4 unicast`, тому перерозподілені маршрути OSPF не утворюють NLRI EVPN Type-5.',
          feedback:
            'Підтверджено: `show bgp ipv4 unicast vrf CORP` містить `172.16.0.0/16`, `show bgp l2vpn evpn` порожній, а `advertise l2vpn evpn` відсутня.'
        },
        {
          id: 'ev314-h2',
          label: '`SPINE-01` потребує `retain route-target all` спеціально для маршрутів Type-5.',
          feedback:
            'Спростовано: `retain route-target all` діє на всі типи EVPN однаково, а `BL-01` узагалі не генерує Type-5 локально.'
        },
        {
          id: 'ev314-h3',
          label: '`BL-01` не може оголошувати Type-5 без `advertise-pip`.',
          feedback:
            'Спростовано: `advertise-pip` керує next-hop vPC Border Leaf, тоді як тут `BL-01` не створює жодного Type-5.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev314-a1',
            label: 'Перерозподілити OSPF напряму всередині глобальної `address-family l2vpn evpn`.',
            feedback:
              'Неправильний синтаксис і архітектура NX-OS: `redistribute` виконується у VRF `ipv4 unicast`, а `advertise l2vpn evpn` переводить префікси в Type-5.'
          },
          {
            id: 'ev314-a2',
            label: 'Додати `advertise l2vpn evpn` під `router bgp 65001 -> vrf CORP -> address-family ipv4 unicast` на `BL-01` (і `BL-02`), та перевірити появу `[5]:[0]:[16]:[172.16.0.0]` на `LEAF-101`.',
            feedback:
              'Затверджене детерміноване виправлення: вмикає експорт префіксів IPv4 VRF `CORP` у маршрути EVPN Type-5 з L3VNI `50010`.'
          },
          {
            id: 'ev314-a3',
            label: 'Прописати статичні маршрути для `172.16.0.0/16` на `LEAF-101..104` у бік `BL-01`.',
            feedback:
              'Не працює: Leaf-комутатори не мають L3-суміжності з VRF `CORP` на `BL-01` поза інкапсуляцією EVPN Type-5.'
          }
        ],
        preconditions: [
          'Перевірте `route-map OSPF-TO-BGP`, щоб у Type-5 потрапляли лише потрібні префікси кампуса (`172.16.0.0/16`).',
          'Перевірте також `BL-02`, якщо `BL-01` і `BL-02` працюють у парі.'
        ],
        riskWarning:
          'Додавання `advertise l2vpn evpn` негайно експортує всі префікси з `bgp ipv4 unicast vrf CORP` у фабрику EVPN.',
        preventionSummary:
          'Включайте `advertise l2vpn evpn` у шаблон кожного VRF під `router bgp -> vrf <NAME> -> address-family ipv4 unicast` і перевіряйте записи `[5]:` у `show bgp l2vpn evpn`.'
      }
    },
    pl: {
      title: 'Border Leaf poznaje trasy sumaryczne kampusu przez VRF-Lite OSPF, lecz pody obliczeniowe ich nie otrzymują',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po migracji zewnętrznego styku VRF `CORP` na `BL-01` do kampusu na OSPF VRF-Lite, `BL-01` instaluje `172.16.0.0/16` w `show ip route vrf CORP` i sam pinguje hosty kampusu, ale przełączniki `LEAF-101..104` nie mają trasy do `172.16.0.0/16`.',
        reportedTopology:
          '`Campus-Core` (`172.16.0.0/16`) <-> OSPF VRF-Lite -> `BL-01` (`vrf CORP`, L3VNI `50010`) <-> `SPINE-01/02` <-> `LEAF-101..104`.',
        initialConstraints:
          'Nie przekształcaj `Campus-Core` w VTEP EVPN; wyeksportuj `172.16.0.0/16` z `BL-01` do sieci fabric EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev314-p1',
          label: 'Sprawdź `show bgp l2vpn evpn 172.16.0.0/16` i konfigurację `router bgp -> vrf CORP` na `BL-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): OSPF zredystrybuował `172.16.0.0/16` do tablicy BGP IPv4 VRF `CORP` na `BL-01`, ale w `router bgp -> vrf CORP -> address-family ipv4 unicast` brakuje `advertise l2vpn evpn`! Bez tego NX-OS nie zamienia prefiksów VRF na NLRI EVPN Type-5.'
        },
        {
          id: 'ev314-p2',
          label: 'Sprawdź `show bgp ipv4 unicast vrf CORP 172.16.0.0/16` na `BL-01`',
          analysis:
            'Potwierdza, że `172.16.0.0/16` jest już w lokalnej tablicy BGP IPv4 VRF na `BL-01` — brakuje wyłącznie eksportu do Type-5.'
        },
        {
          id: 'ev314-p3',
          label: 'Sprawdź RT w `show vrf CORP detail` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): RT importu na `LEAF-101` są poprawne; `BL-01` w ogóle nie wygenerował trasy Type-5.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev314-h1',
          label: '`BL-01` pominął `advertise l2vpn evpn` w `router bgp -> vrf CORP -> address-family ipv4 unicast`, przez co zredystrybuowane trasy OSPF nie tworzą NLRI EVPN Type-5.',
          feedback:
            'Potwierdzone: `show bgp ipv4 unicast vrf CORP` zawiera `172.16.0.0/16`, `show bgp l2vpn evpn` jest puste, a `advertise l2vpn evpn` brakuje.'
        },
        {
          id: 'ev314-h2',
          label: '`SPINE-01` wymaga `retain route-target all` specjalnie dla tras Type-5.',
          feedback:
            'Obalone: `retain route-target all` działa identycznie dla wszystkich typów EVPN, a `BL-01` w ogóle nie generuje Type-5 lokalnie.'
        },
        {
          id: 'ev314-h3',
          label: '`BL-01` nie może rozgłaszać Type-5 bez `advertise-pip`.',
          feedback:
            'Obalone: `advertise-pip` steruje next-hopem vPC Border Leaf, tutaj `BL-01` nie generuje żadnych tras Type-5.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev314-a1',
            label: 'Zredystrybuuj OSPF bezpośrednio wewnątrz globalnej `address-family l2vpn evpn`.',
            feedback:
              'Niepoprawna składnia i architektura NX-OS: `redistribute` działa per VRF w `address-family ipv4 unicast`, a `advertise l2vpn evpn` promuje trasy do Type-5.'
          },
          {
            id: 'ev314-a2',
            label: 'Dodaj `advertise l2vpn evpn` pod `router bgp 65001 -> vrf CORP -> address-family ipv4 unicast` na `BL-01` (i `BL-02`) oraz potwierdź instalację `[5]:[0]:[16]:[172.16.0.0]` na `LEAF-101`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: eksportuje prefiksy IPv4 VRF `CORP` jako trasy EVPN Type-5 z L3VNI `50010`.'
          },
          {
            id: 'ev314-a3',
            label: 'Skonfiguruj statyczne trasy dla `172.16.0.0/16` na `LEAF-101..104` w kierunku `BL-01`.',
            feedback:
              'Nieskuteczne: przełączniki Leaf nie mają bezpośredniej przyległości L3 w VRF `CORP` do `BL-01` poza enkapsulacją EVPN Type-5.'
          }
        ],
        preconditions: [
          'Zweryfikuj `route-map OSPF-TO-BGP`, aby eksportować do Type-5 wyłącznie zamierzone prefiksy kampusu (`172.16.0.0/16`).',
          'Sprawdź również `BL-02`, jeśli `BL-01` i `BL-02` pracują w parze.'
        ],
        riskWarning:
          'Dodanie `advertise l2vpn evpn` natychmiast wyeksportuje wszystkie prefiksy z `bgp ipv4 unicast vrf CORP` do sieci EVPN.',
        preventionSummary:
          'Umieszczaj `advertise l2vpn evpn` w szablonie każdego VRF w `router bgp -> vrf <NAME> -> address-family ipv4 unicast` i weryfikuj wpisy `[5]:` w `show bgp l2vpn evpn`.'
      }
    }
  });

  // 315. EVPN Route Type: Type-4/Type-1 ESI vs vPC assumption mismatch
  addSim({
    id: 'evpn-sim-315',
    topicRef: 'cisco/evpn5d2b-red-arch-comparison-matrix',
    en: {
      title: 'Dual-Homed Storage Array Suffers 50% Packet Loss and Constant MAC Moves Between Non-vPC Leaf Pair',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'An engineer connected a dual-homed LACP storage array (`Po50`) across two Nexus 9000 Leafs (`LEAF-501` and `LEAF-502`) configured WITHOUT vPC peer-link, assuming BGP EVPN ESI active-active would synchronize LACP and aliasing automatically. Immediately, traffic drops 50% and logs fill with MAC flaps.',
        reportedTopology:
          '`STORAGE-01` (`Po50` LACP) -> `LEAF-501` (`Eth1/20`, `ethernet-segment`?!) + `LEAF-502` (`Eth1/20`) — NO vPC domain, NO peer-link.',
        initialConstraints:
          'Confirm platform support for Type-1/Type-4 ESI vs Nexus vPC EVPN before recommending topology changes during live storage maintenance.'
      },
      stage2Probes: [
        {
          id: 'ev315-p1',
          label: 'Inspect `show bgp l2vpn evpn route-type 1`, `route-type 4`, and `show port-channel summary` on `LEAF-501/502`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn route-type 1\nshow bgp l2vpn evpn route-type 4\nshow port-channel summary | include Po50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-501# show bgp l2vpn evpn route-type 1\n' +
            '! Empty — NX-OS EVPN uses vPC Anycast VTEP instead of Type-1/Type-4 ESI!\n' +
            'LEAF-501# show port-channel summary | include Po50\n' +
            '50   Po50(SU)  Eth1/20(P)  ! Partner system-ID differs from LEAF-502!\n' +
            'LEAF-502# show port-channel summary | include Po50\n' +
            '50   Po50(SD)  Eth1/20(s)  ! Suspended or split LACP across two different LACP system-IDs!',
          analysis:
            'High-signal isolation (+2 min MTTR): Cisco NX-OS VXLAN EVPN does NOT implement RFC 7432 Type-1/Type-4 ESI multi-homing (unlike Arista/Juniper/IOS-XR); Nexus uses vPC with shared Anycast VTEP + shared LACP system-ID (`vpc domain`). Without vPC, `LEAF-501` and `LEAF-502` present two independent LACP system-IDs (`Po50` suspended on one side or flapping MACs between two distinct VTEPs).'
        },
        {
          id: 'ev315-p2',
          label: 'Check `show vpc` and `show logging | include MAC` on `LEAF-501`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show vpc brief\nshow logging last 10 | include L2FM|MAC',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-501# show vpc brief\n' +
            'vPC domain id: Not Configured\n' +
            '%L2FM-4-L2FM_MAC_MOVE: Mac 0050.56cc.5050 moving between Eth1/20 and nve1(10.255.1.52)',
          analysis:
            'Confirms vPC is not configured and MACs bounce continuously between `LEAF-501` and `LEAF-502` when fallback/static mode or alternating LACP occurs.'
        },
        {
          id: 'ev315-p3',
          label: 'Inspect `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.51  Up\n' +
            'nve1  10.255.1.52  Up',
          analysis:
            'Low-signal detour (+5 min MTTR): Both standalone VTEPs appear Up, masking the absence of vPC Anycast VTEP (`Loopback1` secondary IP) and LACP coordination.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev315-h1',
          label: 'NX-OS VXLAN EVPN requires vPC (`vpc domain` + peer-link + Anycast VTEP secondary IP) rather than EVPN Type-1/Type-4 ESI; standalone `LEAF-501/502` present mismatched LACP system-IDs and split VTEP ownership.',
          isCorrect: true,
          feedback:
            'Confirmed: `route-type 1/4` are empty, `show vpc brief` is unconfigured, and `Po50` shows split LACP / MAC moves.'
        },
        {
          id: 'ev315-h2',
          label: 'Type-4 DF election failed only because `SPINE-01` filtered `route-type 4` extended communities.',
          isCorrect: false,
          feedback:
            'Disproved: NX-OS VXLAN EVPN does not originate Type-1/Type-4 ESI routes on Nexus 9000 at all; multi-homing is strictly vPC-based.'
        },
        {
          id: 'ev315-h3',
          label: '`STORAGE-01` has MTU mismatch on `Po50`.',
          isCorrect: false,
          feedback:
            'Disproved: `Po50` is suspended/splitting due to dual standalone LACP system-IDs and missing vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev315-a1',
            label: 'Try configuring `evpn ethernet-segment` CLI commands on `LEAF-501` and `LEAF-502` without a vPC peer-link.',
            isSafe: false,
            feedback:
              'Unsupported on NX-OS VXLAN EVPN: fails validation and does not synchronize LACP system-ID or Anycast VTEP forwarding.'
          },
          {
            id: 'ev315-a2',
            label: 'Immediately stabilize storage by shutting `Eth1/20` on `LEAF-502` (single-homed temporary path via `LEAF-501`), then deploy standard NX-OS vPC EVPN (`vpc domain`, Peer-Link + Peer-Keepalive, shared secondary Anycast VTEP IP on `Loopback1`, and `vpc 50` on `Po50`) before re-enabling dual-homing.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: stops MAC flaps/50% loss immediately and implements the supported NX-OS vPC EVPN active-active dual-homing architecture.'
          },
          {
            id: 'ev315-a3',
            label: 'Switch `Po50` to `channel-group 50 mode on` (static) on both standalone Leafs.',
            isSafe: false,
            feedback:
              'Severe hazard: causes continuous MAC moves across `LEAF-501`/`LEAF-502` and triggers EVPN duplicate-MAC freezing.'
          }
        ],
        preconditions: [
          'Verify available 40G/100G ports between `LEAF-501` and `LEAF-502` for a vPC Peer-Link and dedicated Peer-Keepalive before scheduling vPC cutover.',
          'Ensure `STORAGE-01` handles temporary single-homed failover onto `LEAF-501` cleanly before shutting `LEAF-502` `Eth1/20`.'
        ],
        riskWarning:
          'Building a new `vpc domain` and adding a secondary Anycast VTEP IP on `Loopback1` bounces `Po50` and NVE adjacency briefly; perform full vPC conversion in a scheduled maintenance window after stabilizing on `LEAF-501`.',
        fixCommands:
          '! Step 1 (immediate stabilization on LEAF-502):\n' +
          'configure terminal\n' +
          ' interface Ethernet1/20\n' +
          '  shutdown\n' +
          'end\n' +
          '! Step 2 (scheduled NX-OS vPC EVPN build on LEAF-501 & LEAF-502):\n' +
          '! Configure feature vpc, vpc domain <id>, peer-keepalive, Po1 peer-link,\n' +
          '! Loopback1 secondary Anycast VTEP /32, and interface port-channel50 -> vpc 50',
        rollbackCommands:
          '! Revert single-homing shutdown only after vPC domain + Po50 vpc 50 is active:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/20\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-501# show vpc 50\n' +
          '50   Po50   up   success   success   100-120\n' +
          '# Both LEAF-501 and LEAF-502 share Anycast VTEP 10.255.1.250/32 and zero MAC moves occur.',
        preventionSummary:
          'Align multi-homing designs to platform capabilities: Cisco NX-OS VXLAN EVPN uses vPC + Anycast VTEP (`vpc domain`), not BGP EVPN Type-1/Type-4 ESI.'
      }
    },
    uk: {
      title: 'Двопортова СГД втрачає 50% пакетів і постійно перекидає MAC-адреси між двома Leaf без vPC',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Інженер підключив двопортовий LACP-масив СГД (`Po50`) до двох комутаторів Nexus 9000 (`LEAF-501` і `LEAF-502`) БЕЗ peer-link vPC, вважаючи, що EVPN ESI active-active сам узгодить LACP. Одразу зʼявилися 50% втрати пакетів і постійні MAC-флапи.',
        reportedTopology:
          '`STORAGE-01` (`Po50` LACP) -> `LEAF-501` (`Eth1/20`) + `LEAF-502` (`Eth1/20`) — БЕЗ домену vPC і БЕЗ peer-link.',
        initialConstraints:
          'Перевірте підтримку Type-1/Type-4 ESI проти NX-OS vPC EVPN, перш ніж рекомендувати зміни топології на робочій СГД.'
      },
      stage2Probes: [
        {
          id: 'ev315-p1',
          label: 'Перевірити `show bgp l2vpn evpn route-type 1`, `route-type 4` і `show port-channel summary` на `LEAF-501/502`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): Cisco NX-OS VXLAN EVPN НЕ реалізує RFC 7432 Type-1/Type-4 ESI multi-homing; Nexus використовує vPC зі спільним Anycast VTEP і спільним системним ID LACP (`vpc domain`). Без vPC два Leaf мають різні LACP system-ID.'
        },
        {
          id: 'ev315-p2',
          label: 'Перевірити `show vpc brief` і журнали MAC-переміщень на `LEAF-501`',
          analysis:
            'Підтверджує, що vPC не налаштовано, а MAC-адреси постійно стрибають між `LEAF-501` та `LEAF-502`.'
        },
        {
          id: 'ev315-p3',
          label: 'Перевірити `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): обидва окремі VTEP показують Up, приховуючи відсутність координації vPC Anycast VTEP та LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev315-h1',
          label: 'NX-OS VXLAN EVPN потребує vPC (`vpc domain` + peer-link + вторинний IP Anycast VTEP) замість EVPN Type-1/Type-4 ESI; окремі `LEAF-501/502` створюють розщеплений LACP і конфлікт VTEP.',
          feedback:
            'Підтверджено: `route-type 1/4` порожні, `show vpc brief` не налаштовано, а `Po50` показує розщеплення LACP і MAC-флапи.'
        },
        {
          id: 'ev315-h2',
          label: 'Вибір DF Type-4 не працює лише через фільтрацію спільнот `route-type 4` на `SPINE-01`.',
          feedback:
            'Спростовано: NX-OS VXLAN EVPN на Nexus 9000 взагалі не генерує маршрути ESI Type-1/Type-4; резервування хостів працює лише через vPC.'
        },
        {
          id: 'ev315-h3',
          label: 'На `Po50` виникла невідповідність MTU зі СГД.',
          feedback:
            'Спростовано: `Po50` призупиняється/розщеплюється через два незалежні LACP system-ID без vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev315-a1',
            label: 'Спробувати прописати команди `evpn ethernet-segment` на `LEAF-501` і `LEAF-502` без peer-link vPC.',
            feedback:
              'Не підтримується в NX-OS VXLAN EVPN і не синхронізує LACP чи Anycast VTEP.'
          },
          {
            id: 'ev315-a2',
            label: 'Негайно стабілізувати СГД вимкненням `Eth1/20` на `LEAF-502` (тимчасовий шлях через `LEAF-501`), а потім розгорнути стандартний NX-OS vPC EVPN (`vpc domain`, Peer-Link, вторинний Anycast VTEP IP на `Loopback1`, `vpc 50`).',
            feedback:
              'Затверджене детерміноване виправлення: миттєво зупиняє MAC-флапи та реалізує підтримувану архітектуру NX-OS vPC EVPN.'
          },
          {
            id: 'ev315-a3',
            label: 'Перевести `Po50` у статичний режим `channel-group 50 mode on` на обох окремих Leaf.',
            feedback:
              'Критична помилка: спричинить безперервні MAC-флапи між Leaf і блокування дубльованих MAC в EVPN.'
          }
        ],
        preconditions: [
          'Перевірте наявність вільних портів 40G/100G між `LEAF-501` і `LEAF-502` для vPC Peer-Link і виділеного Peer-Keepalive.',
          'Переконайтеся, що `STORAGE-01` коректно працює на одному плечі `LEAF-501` до розгортання vPC.'
        ],
        riskWarning:
          'Побудова нового `vpc domain` та додавання вторинного Anycast VTEP IP на `Loopback1` короткочасно перезапустить `Po50` та NVE; плануйте повне впровадження у вікно обслуговування.',
        preventionSummary:
          'Узгоджуйте проєкти multi-homing із можливостями платформи: Cisco NX-OS VXLAN EVPN використовує vPC + Anycast VTEP (`vpc domain`), а не EVPN Type-1/Type-4 ESI.'
      }
    },
    pl: {
      title: 'Macierz dual-homed traci 50% pakietów i ciągle przenosi MAC-i między dwoma przełącznikami Leaf bez vPC',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Inżynier podłączył macierz dyskową LACP dual-homed (`Po50`) do dwóch przełączników Nexus 9000 (`LEAF-501` i `LEAF-502`) BEZ peer-linku vPC, zakładając, że EVPN ESI active-active sam zsynchronizuje LACP. Natychmiast wystąpiła 50% utrata pakietów i ciągłe flapy MAC.',
        reportedTopology:
          '`STORAGE-01` (`Po50` LACP) -> `LEAF-501` (`Eth1/20`) + `LEAF-502` (`Eth1/20`) — BRAK domeny vPC i BRAK peer-linku.',
        initialConstraints:
          'Zweryfikuj wsparcie platformy dla Type-1/Type-4 ESI względem NX-OS vPC EVPN przed rekomendacją zmian na działającej macierzy.'
      },
      stage2Probes: [
        {
          id: 'ev315-p1',
          label: 'Sprawdź `show bgp l2vpn evpn route-type 1`, `route-type 4` i `show port-channel summary` na `LEAF-501/502`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): Cisco NX-OS VXLAN EVPN NIE implementuje multi-homingu RFC 7432 Type-1/Type-4 ESI; Nexus wykorzystuje vPC ze wspólnym Anycast VTEP i wspólnym system-ID LACP (`vpc domain`). Bez vPC oba Leafy wystawiają dwa różne LACP system-ID.'
        },
        {
          id: 'ev315-p2',
          label: 'Sprawdź `show vpc brief` i logi migracji MAC na `LEAF-501`',
          analysis:
            'Potwierdza brak konfiguracji vPC oraz ciągłe przeskakiwanie adresów MAC między `LEAF-501` a `LEAF-502`.'
        },
        {
          id: 'ev315-p3',
          label: 'Sprawdź `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): oba niezależne VTEP zgłaszają stan Up, maskując brak koordynacji vPC Anycast VTEP i LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev315-h1',
          label: 'NX-OS VXLAN EVPN wymaga vPC (`vpc domain` + peer-link + drugorzędny adres IP Anycast VTEP) zamiast EVPN Type-1/Type-4 ESI; niezależne `LEAF-501/502` powodują niezgodne LACP system-ID i podział VTEP.',
          feedback:
            'Potwierdzone: `route-type 1/4` są puste, `show vpc brief` nie jest skonfigurowane, a `Po50` wykazuje rozbity LACP i ruchy MAC.'
        },
        {
          id: 'ev315-h2',
          label: 'Elekcja DF Type-4 zawiodła jedynie przez filtrowanie społeczności `route-type 4` na `SPINE-01`.',
          feedback:
            'Obalone: NX-OS VXLAN EVPN na Nexus 9000 w ogóle nie generuje tras ESI Type-1/Type-4; dual-homing działa wyłącznie w oparciu o vPC.'
        },
        {
          id: 'ev315-h3',
          label: 'Na `Po50` występuje niezgodność MTU z macierzą dyskową.',
          feedback:
            'Obalone: `Po50` jest zawieszane/rozbijane przez dwa oddzielne LACP system-ID i brak vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev315-a1',
            label: 'Spróbuj skonfigurować polecenia `evpn ethernet-segment` na `LEAF-501` i `LEAF-502` bez peer-linku vPC.',
            feedback:
              'Niewspierane w NX-OS VXLAN EVPN; nie synchronizuje LACP system-ID ani przekazywania Anycast VTEP.'
          },
          {
            id: 'ev315-a2',
            label: 'Natychmiast ustabilizuj macierz wyłączając `Eth1/20` na `LEAF-502` (tymczasowa ścieżka przez `LEAF-501`), a następnie wdróż standardowy NX-OS vPC EVPN (`vpc domain`, Peer-Link, drugorzędny adres Anycast VTEP na `Loopback1`, `vpc 50`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast zatrzymuje flapy MAC oraz wdraża wspieraną architekturę active-active NX-OS vPC EVPN.'
          },
          {
            id: 'ev315-a3',
            label: 'Przełącz `Po50` w tryb statyczny `channel-group 50 mode on` na obu niezależnych Leafach.',
            feedback:
              'Poważne zagrożenie: wywoła ciągłe skoki MAC między Leafami i uruchomi blokadę zduplikowanych MAC w EVPN.'
          }
        ],
        preconditions: [
          'Zweryfikuj dostępność portów 40G/100G między `LEAF-501` a `LEAF-502` dla vPC Peer-Link i dedykowanego Peer-Keepalive.',
          'Upewnij się, że `STORAGE-01` obsługuje tymczasową pracę single-homed przez `LEAF-501` przed konfiguracją vPC.'
        ],
        riskWarning:
          'Zbudowanie nowej domeny `vpc domain` i dodanie drugorzędnego IP Anycast VTEP na `Loopback1` chwilowo zresetuje `Po50` i NVE; pełną migrację wykonaj w oknie serwisowym.',
        preventionSummary:
          'Dopasuj projekty multi-homing do możliwości platformy: Cisco NX-OS VXLAN EVPN korzysta z vPC + Anycast VTEP (`vpc domain`), a nie EVPN Type-1/Type-4 ESI.'
      }
    }
  });

  // 316. IRB & Tenant Segmentation: Missing L3VNI associate-vrf
  addSim({
    id: 'evpn-sim-316',
    topicRef: 'cisco/evpn5d2b-irb-l3vni-associate-vrf',
    en: {
      title: 'Cross-Leaf Inter-VLAN Routing Drops in New Tenant VRF While Same-Leaf Inter-VLAN Works Fine',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'A newly provisioned ERP tenant (`VRF ERP`, L3VNI `50030`) allows hosts in VLAN 301 and VLAN 302 to route cleanly when both reside on `LEAF-101`, yet any inter-VLAN flow between `APP` (`LEAF-101`, VLAN 301) and `DB` (`LEAF-102`, VLAN 302) fails completely.',
        reportedTopology:
          '`APP` (`10.30.1.10`, VLAN 301) -> `LEAF-101` (`VRF ERP`, `nve1` `member vni 50030`?!) <-> `SPINE-01` <-> `LEAF-102` -> `DB` (`10.30.2.20`, VLAN 302).',
        initialConstraints:
          'Do not collapse VLAN 301 and VLAN 302 into one subnet; restore distributed Symmetric IRB across leafs.'
      },
      stage2Probes: [
        {
          id: 'ev316-p1',
          label: 'Inspect `show nve vni 50030` and `interface nve1` config on `LEAF-101` and `LEAF-102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve vni 50030\nshow running-config interface nve1 | section 50030',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni 50030\n' +
            'Interface VNI      Multicast-group   State Mode Type [BD/VRF]\n' +
            'nve1      50030    UnicastBGP        Up    CP   L2 [903]  ! Treated as L2 instead of L3 [ERP]!\n' +
            'LEAF-101# show running-config interface nve1 | section 50030\n' +
            '  member vni 50030\n' +
            '    ! missing: associate-vrf',
          analysis:
            'High-signal isolation (+2 min MTTR): Under `interface nve1`, `member vni 50030` on `LEAF-101` is missing `associate-vrf`! Without `associate-vrf`, NX-OS treats `50030` as an L2VNI rather than a Symmetric IRB L3VNI for `VRF ERP`, breaking cross-leaf VXLAN L3 encapsulation.'
        },
        {
          id: 'ev316-p2',
          label: 'Verify `vrf context ERP` and `interface Vlan903` (`ip forward`) on `LEAF-101` and `LEAF-102`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config vrf ERP\nshow running-config interface Vlan903',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config vrf ERP\n' +
            'vrf context ERP\n' +
            '  vni 50030\n' +
            '  rd auto\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target both auto\n' +
            '    route-target both auto evpn\n' +
            'LEAF-101# show running-config interface Vlan903\n' +
            'interface Vlan903\n' +
            '  no shutdown\n' +
            '  vrf member ERP\n' +
            '  ip forward',
          analysis:
            'Confirms VRF `ERP` (`vni 50030`) and `Vlan903` (`ip forward`) are configured; only `associate-vrf` under `interface nve1` was omitted.'
        },
        {
          id: 'ev316-p3',
          label: 'Check `show ip route vrf ERP` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip route vrf ERP 10.30.2.20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route vrf ERP 10.30.2.20\n' +
            '10.30.2.20/32 via 10.255.1.2 ... segid: 50030',
          analysis:
            'Low-signal detour (+5 min MTTR): The control plane shows `segid: 50030`, yet data-plane NVE forwarding fails because `member vni 50030` lacks `associate-vrf`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev316-h1',
          label: '`interface nve1 -> member vni 50030` on `LEAF-101` is missing `associate-vrf`, preventing NX-OS from binding VNI `50030` as an L3VNI for `VRF ERP`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show nve vni 50030` reports `Type: L2 [903]` instead of `L3 [ERP]` and `associate-vrf` is absent under `interface nve1`.'
        },
        {
          id: 'ev316-h2',
          label: 'VLAN 301 and VLAN 302 lack `fabric forwarding mode anycast-gateway`.',
          isCorrect: false,
          feedback:
            'Disproved: hosts on `LEAF-101` already route between VLAN 301 and VLAN 302 via their local SVI gateways.'
        },
        {
          id: 'ev316-h3',
          label: '`Vlan903` is missing `ip address` on `LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: an L3VNI SVI uses `ip forward` and does NOT need an IP address.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev316-a1',
            label: 'Add `ingress-replication protocol bgp` under `member vni 50030` on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Wrong knob: `ingress-replication` is for L2VNI BUM flooding, whereas an L3VNI requires `associate-vrf`.'
          },
          {
            id: 'ev316-a2',
            label: 'Remove plain `member vni 50030` and re-add `member vni 50030 associate-vrf` under `interface nve1` on `LEAF-101` (and check `LEAF-102`), then confirm `show nve vni 50030` reports `L3 [ERP]`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: binds VNI `50030` to `VRF ERP` inside the NVE hardware forwarding pipeline for Symmetric IRB.'
          },
          {
            id: 'ev316-a3',
            label: 'Assign `ip address 10.254.99.1/30` to `interface Vlan903` and remove `ip forward`.',
            isSafe: false,
            feedback:
              'Breaks Symmetric IRB: NX-OS L3VNI SVIs require `ip forward` without a conflicting subnet.'
          }
        ],
        preconditions: [
          'Verify `vlan 903` has `vn-segment 50030` and `interface Vlan903` has `vrf member ERP` + `ip forward` on every participating Leaf.',
          'Check `LEAF-102` `show nve vni 50030` as well so both endpoints show `L3 [ERP]`.'
        ],
        riskWarning:
          'Changing `member vni 50030` to `member vni 50030 associate-vrf` briefly resets VNI `50030` NVE state (VLAN 301/302 L2 traffic is unaffected).',
        fixCommands:
          '! On LEAF-101 (and LEAF-102 if needed):\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  no member vni 50030\n' +
          '  member vni 50030 associate-vrf\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  no member vni 50030 associate-vrf\n' +
          '  member vni 50030\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show nve vni 50030\n' +
          'Interface VNI      Multicast-group   State Mode Type [BD/VRF]\n' +
          'nve1      50030    n/a               Up    CP   L3 [ERP]',
        preventionSummary:
          'Verify `show nve vni` lists every L3VNI as `Type: L3 [<VRF>]` (not `L2`) during VRF provisioning validation.'
      }
    },
    uk: {
      title: 'Між-VLAN маршрутизація між Leaf у новому VRF тенанта падає, хоча в межах одного Leaf усе працює',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У щойно налаштованому тенанті ERP (`VRF ERP`, L3VNI `50030`) хости у VLAN 301 і VLAN 302 маршрутизуються без проблем на одному `LEAF-101`, проте будь-який обмін між `APP` (`LEAF-101`, VLAN 301) і `DB` (`LEAF-102`, VLAN 302) повністю блокується.',
        reportedTopology:
          '`APP` (`10.30.1.10`, VLAN 301) -> `LEAF-101` (`VRF ERP`, `nve1` `member vni 50030`?!) <-> `SPINE-01` <-> `LEAF-102` -> `DB` (`10.30.2.20`, VLAN 302).',
        initialConstraints:
          'Не обʼєднуйте VLAN 301 і VLAN 302 в одну підмережу; відновіть розподілений симетричний IRB між комутаторами Leaf.'
      },
      stage2Probes: [
        {
          id: 'ev316-p1',
          label: 'Перевірити `show nve vni 50030` і конфіг `interface nve1` на `LEAF-101` і `LEAF-102`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): під `interface nve1` для `member vni 50030` на `LEAF-101` пропущено `associate-vrf`! Без `associate-vrf` NX-OS вважає `50030` сегментом L2VNI замість L3VNI для `VRF ERP`, ламаючи міжстійкову інкапсуляцію L3.'
        },
        {
          id: 'ev316-p2',
          label: 'Перевірити `vrf context ERP` та `interface Vlan903` (`ip forward`) на `LEAF-101` і `LEAF-102`',
          analysis:
            'Підтверджує наявність VRF `ERP` (`vni 50030`) та `Vlan903` (`ip forward`); пропущено лише `associate-vrf` у `interface nve1`.'
        },
        {
          id: 'ev316-p3',
          label: 'Перевірити `show ip route vrf ERP 10.30.2.20` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): control-plane показує `segid: 50030`, але пересилка NVE у data-plane не працює без `associate-vrf`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev316-h1',
          label: 'У `interface nve1 -> member vni 50030` на `LEAF-101` відсутній параметр `associate-vrf`, через що VNI `50030` не працює як L3VNI для `VRF ERP`.',
          feedback:
            'Підтверджено: `show nve vni 50030` показує `Type: L2 [903]` замість `L3 [ERP]`, а `associate-vrf` відсутній.'
        },
        {
          id: 'ev316-h2',
          label: 'На VLAN 301 та VLAN 302 відсутнє `fabric forwarding mode anycast-gateway`.',
          feedback:
            'Спростовано: хости на `LEAF-101` уже успішно маршрутизуються між VLAN 301 та VLAN 302 через локальні SVI.'
        },
        {
          id: 'ev316-h3',
          label: 'На `Vlan903` відсутня `ip address` на `LEAF-101`.',
          feedback:
            'Спростовано: SVI для L3VNI використовує `ip forward` і не потребує IP-адреси.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev316-a1',
            label: 'Додати `ingress-replication protocol bgp` під `member vni 50030` на `LEAF-101`.',
            feedback:
              'Хибний параметр: `ingress-replication` призначений для L2VNI BUM, а L3VNI потребує `associate-vrf`.'
          },
          {
            id: 'ev316-a2',
            label: 'Видалити звичайний `member vni 50030` і додати `member vni 50030 associate-vrf` у `interface nve1` на `LEAF-101` (та перевірити `LEAF-102`), підтвердивши статус `L3 [ERP]` у `show nve vni 50030`.',
            feedback:
              'Затверджене детерміноване виправлення: привʼязує VNI `50030` до `VRF ERP` у конвеєрі NVE для симетричного IRB.'
          },
          {
            id: 'ev316-a3',
            label: 'Призначити `ip address 10.254.99.1/30` на `interface Vlan903` замість `ip forward`.',
            feedback:
              'Ламає симетричний IRB: SVI L3VNI в NX-OS вимагають `ip forward`.'
          }
        ],
        preconditions: [
          'Перевірте, що `vlan 903` має `vn-segment 50030`, а `interface Vlan903` — `vrf member ERP` та `ip forward` на кожному Leaf.',
          'Перевірте також `LEAF-102` у `show nve vni 50030`.'
        ],
        riskWarning:
          'Переключення `member vni 50030` на `member vni 50030 associate-vrf` короткочасно скине стан VNI `50030` без впливу на L2-трафік VLAN 301/302.',
        preventionSummary:
          'Під час приймання нових VRF перевіряйте, що `show nve vni` показує кожен L3VNI як `Type: L3 [<VRF>]`, а не `L2`.'
      }
    },
    pl: {
      title: 'Routing między-VLAN między Leafami w nowym VRF najemcy zawodzi, gdy na tym samym Leafie działa',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Nowo wdrożony najemca ERP (`VRF ERP`, L3VNI `50030`) pozwala hostom w VLAN 301 i VLAN 302 komunikować się poprawnie, gdy oba są na `LEAF-101`, ale każdy przepływ między `APP` (`LEAF-101`, VLAN 301) a `DB` (`LEAF-102`, VLAN 302) całkowicie pada.',
        reportedTopology:
          '`APP` (`10.30.1.10`, VLAN 301) -> `LEAF-101` (`VRF ERP`, `nve1` `member vni 50030`?!) <-> `SPINE-01` <-> `LEAF-102` -> `DB` (`10.30.2.20`, VLAN 302).',
        initialConstraints:
          'Nie łącz VLAN 301 i VLAN 302 w jedną podsieć; przywróć rozproszony symetryczny IRB między przełącznikami Leaf.'
      },
      stage2Probes: [
        {
          id: 'ev316-p1',
          label: 'Sprawdź `show nve vni 50030` i konfigurację `interface nve1` na `LEAF-101` oraz `LEAF-102`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): pod `interface nve1` dla `member vni 50030` na `LEAF-101` brakuje `associate-vrf`! Bez `associate-vrf` NX-OS traktuje `50030` jako L2VNI zamiast L3VNI dla `VRF ERP`, psując enkapsulację L3 między Leafami.'
        },
        {
          id: 'ev316-p2',
          label: 'Zweryfikuj `vrf context ERP` i `interface Vlan903` (`ip forward`) na `LEAF-101` i `LEAF-102`',
          analysis:
            'Potwierdza obecność VRF `ERP` (`vni 50030`) oraz `Vlan903` (`ip forward`); pominięto jedynie `associate-vrf` pod `interface nve1`.'
        },
        {
          id: 'ev316-p3',
          label: 'Sprawdź `show ip route vrf ERP 10.30.2.20` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania wskazuje `segid: 50030`, ale przekazywanie NVE w warstwie danych zawodzi bez `associate-vrf`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev316-h1',
          label: 'W `interface nve1 -> member vni 50030` na `LEAF-101` brakuje `associate-vrf`, przez co NX-OS nie wiąże VNI `50030` jako L3VNI dla `VRF ERP`.',
          feedback:
            'Potwierdzone: `show nve vni 50030` raportuje `Type: L2 [903]` zamiast `L3 [ERP]`, a `associate-vrf` jest nieobecne.'
        },
        {
          id: 'ev316-h2',
          label: 'Na VLAN 301 i VLAN 302 brakuje `fabric forwarding mode anycast-gateway`.',
          feedback:
            'Obalone: hosty na `LEAF-101` już poprawnie trasują się między VLAN 301 i VLAN 302 przez lokalne SVI.'
        },
        {
          id: 'ev316-h3',
          label: 'Na `Vlan903` brakuje `ip address` na `LEAF-101`.',
          feedback:
            'Obalone: SVI dla L3VNI używa `ip forward` i nie wymaga adresu IP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev316-a1',
            label: 'Dodaj `ingress-replication protocol bgp` pod `member vni 50030` na `LEAF-101`.',
            feedback:
              'Błędna opcja: `ingress-replication` służy do ruchu BUM L2VNI, natomiast L3VNI wymaga `associate-vrf`.'
          },
          {
            id: 'ev316-a2',
            label: 'Usuń zwykłe `member vni 50030` i dodaj `member vni 50030 associate-vrf` pod `interface nve1` na `LEAF-101` (sprawdź też `LEAF-102`), potwierdzając status `L3 [ERP]` w `show nve vni 50030`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wiąże VNI `50030` z `VRF ERP` w torze sprzętowym NVE dla symetrycznego IRB.'
          },
          {
            id: 'ev316-a3',
            label: 'Przypisz `ip address 10.254.99.1/30` do `interface Vlan903` zamiast `ip forward`.',
            feedback:
              'Psuje symetryczny IRB: SVI L3VNI w NX-OS wymagają `ip forward`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy `vlan 903` ma `vn-segment 50030`, a `interface Vlan903` posiada `vrf member ERP` i `ip forward` na każdym Leafie.',
          'Sprawdź również `LEAF-102` w `show nve vni 50030`.'
        ],
        riskWarning:
          'Zamiana `member vni 50030` na `member vni 50030 associate-vrf` chwilowo zresetuje stan VNI `50030` bez wpływu na ruch L2 w VLAN 301/302.',
        preventionSummary:
          'Podczas odbioru nowych VRF sprawdzaj, czy `show nve vni` wyświetla każdy L3VNI jako `Type: L3 [<VRF>]`, a nie `L2`.'
      }
    }
  });

  // 317. IRB & Tenant Segmentation: interface Vlan901 missing ip forward
  addSim({
    id: 'evpn-sim-317',
    topicRef: 'cisco/evpn5d2b-irb-misconfig-failure-modes',
    en: {
      title: 'Symmetric IRB Routes Populate BGP Table Yet Cross-Leaf L3 Packets Drop Silently at Transit SVI',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During a VRF `PROD` rollout on `LEAF-201`, `show bgp l2vpn evpn` and `show ip route vrf PROD` show remote `/32` host routes cleanly with `segid: 50001`, yet any routed packet leaving or entering `LEAF-201` across VNI `50001` drops silently.',
        reportedTopology:
          '`CLIENT-A` (VLAN 110, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201` (`VRF PROD`, L3VNI `50001`, `vlan 901`, `interface Vlan901`?!) -> `SERVER-B` (VLAN 120).',
        initialConstraints:
          'Do not delete VRF `PROD` or touch `LEAF-101`; inspect the L3VNI transit SVI configuration on `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev317-p1',
          label: 'Inspect `show running-config interface Vlan901` and `show ip interface Vlan901 vrf PROD` on `LEAF-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config interface Vlan901\nshow ip interface Vlan901 vrf PROD',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show running-config interface Vlan901\n' +
            'interface Vlan901\n' +
            '  no shutdown\n' +
            '  vrf member PROD\n' +
            '  ! missing: ip forward\n' +
            'LEAF-201# show ip interface Vlan901 vrf PROD\n' +
            'Vlan901, Interface status: protocol-up/link-up/admin-up\n' +
            '  IP Forward: disabled  ! IP routing disabled on L3VNI transit SVI!',
          analysis:
            'High-signal isolation (+2 min MTTR): `interface Vlan901` (mapped to L3VNI `50001`) has `vrf member PROD` and `no shutdown`, yet lacks `ip forward` (and has no IP address), leaving IPv4 routing disabled on the L3VNI SVI (`IP Forward: disabled`) so all VXLAN L3 transit packets drop on `LEAF-201`.'
        },
        {
          id: 'ev317-p2',
          label: 'Verify `show nve vni 50001` and `show vlan id 901` on `LEAF-201`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show nve vni 50001\nshow vlan id 901',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show nve vni 50001\n' +
            'nve1  50001  n/a  Up  CP  L3 [PROD]\n' +
            'LEAF-201# show vlan id 901\n' +
            '901  L3VNI-PROD  active',
          analysis:
            'Confirms `associate-vrf` and `vlan 901` exist, which is why control-plane NVE status looks `Up` even while forwarding drops on `Vlan901`.'
        },
        {
          id: 'ev317-p3',
          label: 'Inspect `show bgp l2vpn evpn` Router-MAC on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.20.120.50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Extcommunity: RT:65001:50001 ENCAP:8 Router MAC:0022.bdf8.1921',
          analysis:
            'Low-signal detour (+5 min MTTR): Router-MAC is cleanly advertised; the packet arrives at `LEAF-201` and drops because `Vlan901` has `IP Forward: disabled`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev317-h1',
          label: '`interface Vlan901` (the L3VNI `50001` SVI) on `LEAF-201` is missing `ip forward`, leaving IPv4 forwarding disabled on the VRF transit SVI.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip interface Vlan901 vrf PROD` shows `IP Forward: disabled` and `ip forward` is missing from `Vlan901`.'
        },
        {
          id: 'ev317-h2',
          label: '`LEAF-201` needs `fabric forwarding mode anycast-gateway` on `Vlan901`.',
          isCorrect: false,
          feedback:
            'Disproved: `Vlan901` is the L3VNI transit SVI (`ip forward`), never an anycast host gateway SVI.'
        },
        {
          id: 'ev317-h3',
          label: '`mtu 9216` is missing on `interface Vlan901`.',
          isCorrect: false,
          feedback:
            'Disproved: even 64-byte ICMP pings fail because IPv4 forwarding is disabled on `Vlan901`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev317-a1',
            label: 'Add `fabric forwarding mode anycast-gateway` to `interface Vlan901`.',
            isSafe: false,
            feedback:
              'Wrong command: `anycast-gateway` is for host-facing L2VNI SVIs, not the unnumbered L3VNI transit SVI.'
          },
          {
            id: 'ev317-a2',
            label: 'Configure `ip forward` under `interface Vlan901` on `LEAF-201` (and confirm `mtu 9216` matches fabric standard), then verify `show ip interface Vlan901 vrf PROD` reports `IP Forward: enabled` and cross-leaf pings pass.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: activates IPv4 L3VNI transit forwarding on `Vlan901` without assigning an overlapping subnet IP.'
          },
          {
            id: 'ev317-a3',
            label: 'Delete `interface Vlan901` so VRF `PROD` routes via `Loopback1` directly.',
            isSafe: false,
            feedback:
              'Breaks Symmetric IRB completely: NX-OS requires an L3VNI SVI (`vlan 901 -> vn-segment 50001`, `interface Vlan901` with `ip forward`) to route inside `VRF PROD`.'
          }
        ],
        preconditions: [
          'Confirm `interface Vlan901` has `vrf member PROD` and `no shutdown` before adding `ip forward`.',
          'Check `show running-config interface Vlan901` on `LEAF-101` for exact parity (`mtu 9216`, `ip forward`, `ipv6 forward` if dual-stack).'
        ],
        riskWarning:
          'Enabling `ip forward` on `Vlan901` takes effect immediately in hardware and opens cross-leaf L3 transit for VRF `PROD`.',
        fixCommands:
          '! On LEAF-201:\n' +
          'configure terminal\n' +
          ' interface Vlan901\n' +
          '  ip forward\n' +
          '  mtu 9216\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan901\n' +
          '  no ip forward\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-201# show ip interface Vlan901 vrf PROD | include Forward|status\n' +
          'Vlan901, Interface status: protocol-up/link-up/admin-up\n' +
          '  IP Forward: enabled',
        preventionSummary:
          'Assert `IP Forward: enabled` in `show ip interface Vlan<L3VNI>` as part of every tenant VRF validation test.'
      }
    },
    uk: {
      title: 'Маршрути симетричного IRB є в таблиці BGP, але L3-пакети між Leaf тихо губляться на транзитному SVI',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час впровадження VRF `PROD` на `LEAF-201` команди `show bgp l2vpn evpn` та `show ip route vrf PROD` чисто показують віддалені `/32` маршрути із `segid: 50001`, але будь-який маршрутизований пакет через VNI `50001` на `LEAF-201` тихо зникає.',
        reportedTopology:
          '`CLIENT-A` (VLAN 110, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201` (`VRF PROD`, L3VNI `50001`, `vlan 901`, `interface Vlan901`?!) -> `SERVER-B` (VLAN 120).',
        initialConstraints:
          'Не видаляйте VRF `PROD` і не змінюйте `LEAF-101`; перевірте конфігурацію транзитного SVI L3VNI на `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev317-p1',
          label: 'Перевірити `show running-config interface Vlan901` і `show ip interface Vlan901 vrf PROD` на `LEAF-201`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `interface Vlan901` (привʼязаний до L3VNI `50001`) має `vrf member PROD` і `no shutdown`, але не має `ip forward`, залишаючи IP-пересилку вимкненою (`IP Forward: disabled`), через що весь L3-трафік VXLAN падає.'
        },
        {
          id: 'ev317-p2',
          label: 'Перевірити `show nve vni 50001` і `show vlan id 901` на `LEAF-201`',
          analysis:
            'Підтверджує, що `associate-vrf` і `vlan 901` присутні, тому статус NVE у control-plane виглядає `Up`, попри втрату пакетів на `Vlan901`.'
        },
        {
          id: 'ev317-p3',
          label: 'Перевірити Router-MAC у `show bgp l2vpn evpn` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): Router-MAC оголошується коректно; пакет прибуває на `LEAF-201` і губиться через `IP Forward: disabled` на `Vlan901`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev317-h1',
          label: 'На `interface Vlan901` (SVI L3VNI `50001`) на `LEAF-201` пропущено `ip forward`, через що пересилку IPv4 на транзитному SVI VRF вимкнено.',
          feedback:
            'Підтверджено: `show ip interface Vlan901 vrf PROD` показує `IP Forward: disabled`, а команда `ip forward` відсутня.'
        },
        {
          id: 'ev317-h2',
          label: '`LEAF-201` потребує `fabric forwarding mode anycast-gateway` на `Vlan901`.',
          feedback:
            'Спростовано: `Vlan901` — це транзитний SVI L3VNI (`ip forward`), а не шлюз хостів anycast.'
        },
        {
          id: 'ev317-h3',
          label: 'На `interface Vlan901` відсутній `mtu 9216`.',
          feedback:
            'Спростовано: не проходять навіть 64-байтні ICMP-пінги через вимкнений `ip forward`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev317-a1',
            label: 'Додати `fabric forwarding mode anycast-gateway` до `interface Vlan901`.',
            feedback:
              'Хибна команда: `anycast-gateway` призначений для клієнтських L2VNI SVI, а не для ненумерованого SVI L3VNI.'
          },
          {
            id: 'ev317-a2',
            label: 'Додати `ip forward` під `interface Vlan901` на `LEAF-201` (і `mtu 9216`), а потім перевірити `IP Forward: enabled` у `show ip interface Vlan901 vrf PROD`.',
            feedback:
              'Затверджене детерміноване виправлення: вмикає транзитну L3VNI-маршрутизацію IPv4 на `Vlan901` без призначення зайвого IP.'
          },
          {
            id: 'ev317-a3',
            label: 'Видалити `interface Vlan901`, щоб VRF `PROD` маршрутизувався напряму через `Loopback1`.',
            feedback:
              'Повністю ламає симетричний IRB: NX-OS обовʼязково потребує SVI L3VNI з `ip forward`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `interface Vlan901` має `vrf member PROD` і `no shutdown`.',
          'Перевірте паритет із `LEAF-101` (`mtu 9216`, `ip forward`, `ipv6 forward` за потреби).'
        ],
        riskWarning:
          'Увімкнення `ip forward` на `Vlan901` діє миттєво в апаратурі й відкриває міжстійковий транзит L3 для VRF `PROD`.',
        preventionSummary:
          'Під час тестування нових VRF перевіряйте статус `IP Forward: enabled` у `show ip interface Vlan<L3VNI>`.'
      }
    },
    pl: {
      title: 'Trasy symetrycznego IRB są w tablicy BGP, lecz pakiety L3 między Leafami giną po cichu na tranzytowym SVI',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas wdrażania VRF `PROD` na `LEAF-201` polecenia `show bgp l2vpn evpn` oraz `show ip route vrf PROD` poprawnie pokazują zdalne trasy hostów `/32` z `segid: 50001`, ale każdy pakiet trasowany przez VNI `50001` na `LEAF-201` znika bez śladu.',
        reportedTopology:
          '`CLIENT-A` (VLAN 110, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201` (`VRF PROD`, L3VNI `50001`, `vlan 901`, `interface Vlan901`?!) -> `SERVER-B` (VLAN 120).',
        initialConstraints:
          'Nie usuwaj VRF `PROD` ani nie modyfikuj `LEAF-101`; sprawdź konfigurację tranzytowego SVI L3VNI na `LEAF-201`.'
      },
      stage2Probes: [
        {
          id: 'ev317-p1',
          label: 'Sprawdź `show running-config interface Vlan901` i `show ip interface Vlan901 vrf PROD` na `LEAF-201`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `interface Vlan901` (powiązany z L3VNI `50001`) ma `vrf member PROD` i `no shutdown`, ale brakuje mu `ip forward`, przez co przekazywanie IPv4 pozostaje wyłączone (`IP Forward: disabled`) i cały ruch L3 VXLAN ginie.'
        },
        {
          id: 'ev317-p2',
          label: 'Zweryfikuj `show nve vni 50001` i `show vlan id 901` na `LEAF-201`',
          analysis:
            'Potwierdza obecność `associate-vrf` oraz `vlan 901`, dlatego status NVE w płaszczyźnie sterowania wygląda na `Up`, mimo strat na `Vlan901`.'
        },
        {
          id: 'ev317-p3',
          label: 'Sprawdź Router-MAC w `show bgp l2vpn evpn` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): Router-MAC jest poprawnie rozgłaszany; pakiet dociera do `LEAF-201` i ginie przez `IP Forward: disabled` na `Vlan901`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev317-h1',
          label: 'Na `interface Vlan901` (SVI L3VNI `50001`) na `LEAF-201` brakuje `ip forward`, co pozostawia przekazywanie IPv4 wyłączone na tranzytowym SVI VRF.',
          feedback:
            'Potwierdzone: `show ip interface Vlan901 vrf PROD` wskazuje `IP Forward: disabled`, a `ip forward` brakuje w konfiguracji `Vlan901`.'
        },
        {
          id: 'ev317-h2',
          label: '`LEAF-201` wymaga `fabric forwarding mode anycast-gateway` na `Vlan901`.',
          feedback:
            'Obalone: `Vlan901` to tranzytowy SVI L3VNI (`ip forward`), a nie brama hostów anycast.'
        },
        {
          id: 'ev317-h3',
          label: 'Na `interface Vlan901` brakuje `mtu 9216`.',
          feedback:
            'Obalone: nie przechodzą nawet 64-bajtowe pingi ICMP z powodu wyłączonego `ip forward`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev317-a1',
            label: 'Dodaj `fabric forwarding mode anycast-gateway` do `interface Vlan901`.',
            feedback:
              'Błędne polecenie: `anycast-gateway` służy dla SVI hostów L2VNI, nie dla nienumerowanego SVI L3VNI.'
          },
          {
            id: 'ev317-a2',
            label: 'Dodaj `ip forward` pod `interface Vlan901` na `LEAF-201` (oraz `mtu 9216`), a następnie potwierdź `IP Forward: enabled` w `show ip interface Vlan901 vrf PROD`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: aktywuje tranzytowe przekazywanie IPv4 L3VNI na `Vlan901` bez przypisywania zbędnego IP.'
          },
          {
            id: 'ev317-a3',
            label: 'Usuń `interface Vlan901`, aby VRF `PROD` trasował bezpośrednio przez `Loopback1`.',
            feedback:
              'Całkowicie psuje symetryczny IRB: NX-OS wymaga SVI L3VNI z `ip forward` do routingu wewnątrz VRF.'
          }
        ],
        preconditions: [
          'Potwierdź obecność `vrf member PROD` i `no shutdown` na `interface Vlan901`.',
          'Sprawdź zgodność z `LEAF-101` (`mtu 9216`, `ip forward`, opcjonalnie `ipv6 forward`).'
        ],
        riskWarning:
          'Włączenie `ip forward` na `Vlan901` działa natychmiast w sprzęcie i uruchamia ruch tranzytowy L3 dla VRF `PROD`.',
        preventionSummary:
          'Sprawdzaj status `IP Forward: enabled` w `show ip interface Vlan<L3VNI>` podczas walidacji każdego nowego VRF najemcy.'
      }
    }
  });

  // 318. IRB & Tenant Segmentation: Asymmetric IRB remote Leaf missing VLAN
  addSim({
    id: 'evpn-sim-318',
    topicRef: 'cisco/evpn5d2b-irb-asymmetric-irb-mechanics',
    en: {
      title: 'Legacy Asymmetric-IRB Pod Drops Inter-Subnet Replies When Only Destination Leaf Has Target VLAN',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'In an older pod running Asymmetric IRB (no L3VNI), hosts in VLAN 150 on `LEAF-101` cannot reach servers in VLAN 160 on `LEAF-102`, even though both Leafs are in `VRF LEGACY` and each subnet reaches its local gateway.',
        reportedTopology:
          '`CLIENT` (`10.15.0.10`, VLAN 150 on `LEAF-101` ONLY) -> `LEAF-101` (has `Vlan150` ONLY, missing `Vlan160`!) <-> `SPINE-01` <-> `LEAF-102` (has `Vlan160` ONLY, missing `Vlan150`!) -> `APP` (`10.16.0.20`, VLAN 160).',
        initialConstraints:
          'This legacy pod cannot allocate an L3VNI today; make Asymmetric IRB work within its architectural rules.'
      },
      stage2Probes: [
        {
          id: 'ev318-p1',
          label: 'Inspect configured VLANs/L2VNIs/SVIs on `LEAF-101` and `LEAF-102` and check `show nve vni`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve vni\nshow ip interface brief vrf LEGACY',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni\n' +
            'nve1  20150  239.1.1.15  Up  CP  L2 [150]\n' +
            '! VLAN 160 / L2VNI 20160 is absent on LEAF-101!\n' +
            'LEAF-102# show nve vni\n' +
            'nve1  20160  239.1.1.16  Up  CP  L2 [160]\n' +
            '! VLAN 150 / L2VNI 20150 is absent on LEAF-102!',
          analysis:
            'High-signal isolation (+2 min MTTR): Asymmetric IRB routes at the INGRESS Leaf (`LEAF-101` routes from `Vlan150` into `Vlan160` and bridges over `L2VNI 20160`, while return traffic routes on `LEAF-102` from `Vlan160` into `Vlan150` over `L2VNI 20150`). Therefore, EVERY Asymmetric-IRB Leaf MUST instantiate ALL VLANs, L2VNIs, and SVIs of the tenant (`Vlan150` + `Vlan160`), even with zero local hosts!'
        },
        {
          id: 'ev318-p2',
          label: 'Check `show bgp l2vpn evpn 10.16.0.20` on `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn 10.16.0.20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.16.0.20\n' +
            '  10.255.1.2 (Not imported — missing local L2VNI 20160 / RT 65001:20160)',
          analysis:
            'Confirms `LEAF-101` drops the Type-2 route for `10.16.0.20` because `L2VNI 20160` is not provisioned on `LEAF-101`.'
        },
        {
          id: 'ev318-p3',
          label: 'Check `show vrf LEGACY detail` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vrf LEGACY detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'VRF LEGACY: no L3VNI (Asymmetric IRB design)',
          analysis:
            'Low-signal detour (+5 min MTTR): Confirms Asymmetric IRB mode, which strictly requires every participating Leaf to carry all tenant L2VNIs and SVIs.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev318-h1',
          label: 'In Asymmetric IRB, ingress Leafs route into the destination L2VNI before VXLAN encapsulation, so omitting `Vlan160/20160` on `LEAF-101` and `Vlan150/20150` on `LEAF-102` breaks both directions.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-101` lacks `L2VNI 20160` and `LEAF-102` lacks `L2VNI 20150`, preventing RT import and ingress routing.'
        },
        {
          id: 'ev318-h2',
          label: 'Asymmetric IRB requires an L3VNI on `SPINE-01`.',
          isCorrect: false,
          feedback:
            'Disproved: Asymmetric IRB uses no L3VNI anywhere, and Spines never host tenant VNIs.'
        },
        {
          id: 'ev318-h3',
          label: 'The anycast gateway MAC must be different on `LEAF-101` and `LEAF-102` in Asymmetric IRB.',
          isCorrect: false,
          feedback:
            'Disproved: Distributed Anycast Gateway still requires identical `fabric forwarding anycast-gateway-mac` across all Leafs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev318-a1',
            label: 'Add `route-target import 65001:20160` onto `Vlan150` without creating `VLAN 160` on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Impossible: `LEAF-101` still has no `Vlan160` SVI or `L2VNI 20160` VXLAN tunnel to bridge into.'
          },
          {
            id: 'ev318-a2',
            label: 'Provision BOTH `VLAN 150 / L2VNI 20150 / interface Vlan150` and `VLAN 160 / L2VNI 20160 / interface Vlan160` (with matching anycast-gateway config in `VRF LEGACY`) on BOTH `LEAF-101` and `LEAF-102`, then verify end-to-end ping.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: satisfies the Asymmetric IRB requirement that every Leaf carry all tenant VLANs/L2VNIs/SVIs (and documents Symmetric IRB L3VNI as the long-term scale upgrade).'
          },
          {
            id: 'ev318-a3',
            label: 'Remove `Vlan160` SVI on `LEAF-102` so traffic bridges L2-only.',
            isSafe: false,
            feedback:
              'Destructive: `10.15.0.0/24` and `10.16.0.0/24` are distinct IP subnets that require L3 routing.'
          }
        ],
        preconditions: [
          'Verify MAC/ARP hardware scale on `LEAF-101` and `LEAF-102` can accommodate both subnets (`Vlan150` + `Vlan160`).',
          'Ensure `ingress-replication` or `mcast-group` settings on `20150` and `20160` match across both Leafs.'
        ],
        riskWarning:
          'Deploying `Vlan160` on `LEAF-101` and `Vlan150` on `LEAF-102` increases MAC/ARP table usage on both Leafs because Asymmetric IRB stretches every tenant L2VNI everywhere.',
        fixCommands:
          '! On LEAF-101 (add missing VLAN 160/VNI 20160/SVI):\n' +
          'configure terminal\n' +
          ' vlan 160\n' +
          '  vn-segment 20160\n' +
          ' interface nve1\n' +
          '  member vni 20160\n' +
          '   mcast-group 239.1.1.16\n' +
          ' evpn\n' +
          '  vni 20160 l2\n' +
          '   rd auto\n' +
          '   route-target both auto\n' +
          ' interface Vlan160\n' +
          '  no shutdown\n' +
          '  vrf member LEGACY\n' +
          '  ip address 10.16.0.1/24\n' +
          '  fabric forwarding mode anycast-gateway\n' +
          'end\n' +
          '! Mirror VLAN 150/VNI 20150/SVI onto LEAF-102',
        rollbackCommands:
          '! On LEAF-101:\n' +
          'configure terminal\n' +
          ' no interface Vlan160\n' +
          ' interface nve1\n' +
          '  no member vni 20160\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route vrf LEGACY 10.16.0.20\n' +
          '10.16.0.20/32 via 10.255.1.2, L2VNI 20160\n' +
          '# Ping 10.15.0.10 -> 10.16.0.20 succeeds 5/5.',
        preventionSummary:
          'Either enforce uniform deployment of ALL tenant VLANs/L2VNIs/SVIs across every Asymmetric-IRB Leaf, or migrate to Symmetric IRB (L3VNI) so Leafs only host locally attached VLANs.'
      }
    },
    uk: {
      title: 'У старому поді з асиметричним IRB губляться відповіді між підмережами, коли цільовий VLAN є лише на одному Leaf',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'У старому поді з асиметричним IRB (без L3VNI) хости у VLAN 150 на `LEAF-101` не можуть дістатися серверів у VLAN 160 на `LEAF-102`, хоча обидва Leaf у `VRF LEGACY` і кожна підмережа пінгує свій локальний шлюз.',
        reportedTopology:
          '`CLIENT` (`10.15.0.10`, VLAN 150 лише на `LEAF-101`) -> `LEAF-101` (лише `Vlan150`, без `Vlan160`!) <-> `SPINE-01` <-> `LEAF-102` (лише `Vlan160`, без `Vlan150`!) -> `APP` (`10.16.0.20`, VLAN 160).',
        initialConstraints:
          'Сьогодні не можна виділити L3VNI у цьому старому поді; зробіть асиметричний IRB працездатним за його правилами.'
      },
      stage2Probes: [
        {
          id: 'ev318-p1',
          label: 'Перевірити VLAN/L2VNI/SVI на `LEAF-101` і `LEAF-102` через `show nve vni` і `show ip interface brief`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): асиметричний IRB маршрутизує на ВХІДНОМУ Leaf (`LEAF-101` переводить трафік із `Vlan150` у `Vlan160` і шле через `L2VNI 20160`, а зворотний шлях іде через `L2VNI 20150`). Тому кожен Leaf з асиметричним IRB МУСИТЬ мати ВСІ VLAN, L2VNI та SVI тенанта.'
        },
        {
          id: 'ev318-p2',
          label: 'Перевірити `show bgp l2vpn evpn 10.16.0.20` на `LEAF-101`',
          analysis:
            'Підтверджує, що `LEAF-101` не імпортує маршрут Type-2 для `10.16.0.20`, бо на `LEAF-101` не створено `L2VNI 20160`.'
        },
        {
          id: 'ev318-p3',
          label: 'Перевірити `show vrf LEGACY detail` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): підтверджує режим асиметричного IRB, який суворо вимагає наявності всіх L2VNI тенанта на кожному Leaf.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev318-h1',
          label: 'В асиметричному IRB вхідний Leaf маршрутизує пакет у цільовий L2VNI до інкапсуляції VXLAN, тому відсутність `Vlan160/20160` на `LEAF-101` і `Vlan150/20150` на `LEAF-102` ламає обидва напрямки.',
          feedback:
            'Підтверджено: `LEAF-101` не має `L2VNI 20160`, а `LEAF-102` не має `L2VNI 20150`.'
        },
        {
          id: 'ev318-h2',
          label: 'Асиметричний IRB потребує L3VNI на `SPINE-01`.',
          feedback:
            'Спростовано: асиметричний IRB не використовує L3VNI взагалі, а Spine не несуть клієнтських VNI.'
        },
        {
          id: 'ev318-h3',
          label: 'MAC-адреса anycast-шлюзу має бути різною на `LEAF-101` і `LEAF-102` в асиметричному IRB.',
          feedback:
            'Спростовано: Distributed Anycast Gateway вимагає однакового `fabric forwarding anycast-gateway-mac` на всіх Leaf.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev318-a1',
            label: 'Додати `route-target import 65001:20160` на `Vlan150` без створення `VLAN 160` на `LEAF-101`.',
            feedback:
              'Неможливо: на `LEAF-101` усе одно не буде `Vlan160` SVI та тунелю `L2VNI 20160`.'
          },
          {
            id: 'ev318-a2',
            label: 'Розгорнути ОБИДВА сегменти (`VLAN 150 / L2VNI 20150 / Vlan150` та `VLAN 160 / L2VNI 20160 / Vlan160` у `VRF LEGACY`) на ОБОХ комутаторах `LEAF-101` і `LEAF-102` та перевірити двосторонній пінг.',
            feedback:
              'Затверджене детерміноване виправлення: виконує вимогу асиметричного IRB щодо наявності всіх VLAN/L2VNI/SVI на кожному Leaf.'
          },
          {
            id: 'ev318-a3',
            label: 'Видалити SVI `Vlan160` на `LEAF-102`, щоб трафік ішов лише на L2.',
            feedback:
              'Руйнівне рішення: `10.15.0.0/24` і `10.16.0.0/24` є різними підмережами й потребують маршрутизації.'
          }
        ],
        preconditions: [
          'Перевірте, що апаратні таблиці MAC/ARP на `LEAF-101` і `LEAF-102` витримають обидві підмережі.',
          'Узгодьте параметри `ingress-replication` або `mcast-group` на `20150` і `20160` між обома Leaf.'
        ],
        riskWarning:
          'Розгортання обох VLAN на обох Leaf збільшує споживання таблиць MAC/ARP через розтягування всіх L2VNI тенанта в асиметричному IRB.',
        preventionSummary:
          'Або розгортайте всі VLAN/L2VNI/SVI тенанта на кожному Leaf з асиметричним IRB, або переходьте на симетричний IRB (L3VNI).'
      }
    },
    pl: {
      title: 'Starszy pod z asymetrycznym IRB gubi odpowiedzi między podsieciami, gdy docelowy VLAN istnieje tylko na jednym Leafie',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'W starszym podzie działającym w asymetrycznym IRB (bez L3VNI) hosty w VLAN 150 na `LEAF-101` nie osiągają serwerów w VLAN 160 na `LEAF-102`, mimo że oba Leafy należą do `VRF LEGACY` i każda podsieć pinguje swoją lokalną bramę.',
        reportedTopology:
          '`CLIENT` (`10.15.0.10`, VLAN 150 tylko na `LEAF-101`) -> `LEAF-101` (tylko `Vlan150`, brak `Vlan160`!) <-> `SPINE-01` <-> `LEAF-102` (tylko `Vlan160`, brak `Vlan150`!) -> `APP` (`10.16.0.20`, VLAN 160).',
        initialConstraints:
          'W tym podzie nie można dziś przydzielić L3VNI; przywróć działanie asymetrycznego IRB zgodnie z jego wymaganiami architektonicznymi.'
      },
      stage2Probes: [
        {
          id: 'ev318-p1',
          label: 'Sprawdź VLAN/L2VNI/SVI na `LEAF-101` i `LEAF-102` przez `show nve vni` oraz `show ip interface brief`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): asymetryczny IRB trasuje na WEJŚCIOWYM Leafie (`LEAF-101` trasuje z `Vlan150` do `Vlan160` i przesyła przez `L2VNI 20160`, a ruch powrotny wraca przez `L2VNI 20150`). Dlatego każdy Leaf z asymetrycznym IRB MUSI mieć WSZYSTKIE sieci VLAN, L2VNI i SVI najemcy.'
        },
        {
          id: 'ev318-p2',
          label: 'Sprawdź `show bgp l2vpn evpn 10.16.0.20` na `LEAF-101`',
          analysis:
            'Potwierdza, że `LEAF-101` nie importuje trasy Type-2 dla `10.16.0.20`, ponieważ nie ma skonfigurowanego `L2VNI 20160`.'
        },
        {
          id: 'ev318-p3',
          label: 'Sprawdź `show vrf LEGACY detail` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): potwierdza tryb asymetrycznego IRB, który wymaga obecności wszystkich L2VNI najemcy na każdym Leafie.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev318-h1',
          label: 'W asymetrycznym IRB wejściowy Leaf trasuje pakiet do docelowego L2VNI przed enkapsulacją VXLAN, więc brak `Vlan160/20160` na `LEAF-101` i `Vlan150/20150` na `LEAF-102` blokuje oba kierunki.',
          feedback:
            'Potwierdzone: `LEAF-101` nie ma `L2VNI 20160`, a `LEAF-102` nie ma `L2VNI 20150`.'
        },
        {
          id: 'ev318-h2',
          label: 'Asymetryczny IRB wymaga L3VNI na `SPINE-01`.',
          feedback:
            'Obalone: asymetryczny IRB w ogóle nie używa L3VNI, a Spine nie utrzymują VNI najemców.'
        },
        {
          id: 'ev318-h3',
          label: 'Adres MAC bramy anycast musi być inny na `LEAF-101` i `LEAF-102` w asymetrycznym IRB.',
          feedback:
            'Obalone: Distributed Anycast Gateway zawsze wymaga identycznego `fabric forwarding anycast-gateway-mac` na wszystkich Leafach.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev318-a1',
            label: 'Dodaj `route-target import 65001:20160` na `Vlan150` bez tworzenia `VLAN 160` na `LEAF-101`.',
            feedback:
              'Niemożliwe: `LEAF-101` nadal nie będzie mieć SVI `Vlan160` ani tunelu `L2VNI 20160`.'
          },
          {
            id: 'ev318-a2',
            label: 'Skonfiguruj OBA segmenty (`VLAN 150 / L2VNI 20150 / Vlan150` oraz `VLAN 160 / L2VNI 20160 / Vlan160` w `VRF LEGACY`) na OBU przełącznikach `LEAF-101` i `LEAF-102` oraz zweryfikuj pingi.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: spełnia warunek asymetrycznego IRB posiadania wszystkich VLAN/L2VNI/SVI najemcy na każdym Leafie.'
          },
          {
            id: 'ev318-a3',
            label: 'Usuń SVI `Vlan160` na `LEAF-102`, aby ruch szedł wyłącznie w L2.',
            feedback:
              'Destrukcyjne: `10.15.0.0/24` i `10.16.0.0/24` to dwie osobne podsieci wymagające routingu.'
          }
        ],
        preconditions: [
          'Sprawdź, czy tablice sprzętowe MAC/ARP na `LEAF-101` i `LEAF-102` pomieszczą obie podsieci.',
          'Ujednolić `ingress-replication` lub `mcast-group` dla `20150` i `20160` na obu Leafach.'
        ],
        riskWarning:
          'Wdrożenie obu VLAN na obu Leafach zwiększy zajętość tablic MAC/ARP, ponieważ asymetryczny IRB rozciąga wszystkie L2VNI najemcy wszędzie.',
        preventionSummary:
          'Albo wdrażaj wszystkie VLAN/L2VNI/SVI najemcy na każdym Leafie w asymetrycznym IRB, albo zmigruj do symetrycznego IRB (L3VNI).'
      }
    }
  });

  // 319. IRB & Tenant Segmentation: Mismatched fabric forwarding anycast-gateway-mac
  addSim({
    id: 'evpn-sim-319',
    topicRef: 'cisco/evpn5d2b-irb-distributed-anycast-gw',
    en: {
      title: 'Live-Migrated VMs Lose Default Gateway Connectivity for 4 Minutes Until ARP Cache Expires',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Whenever VMware vMotion moves VMs from Pod-A (`LEAF-101`) to Pod-C (`LEAF-301`), the migrated VMs lose access to their default gateway `10.55.10.1` and external subnets immediately, then mysteriously recover ~4 minutes later (or instantly if ARP is cleared on the guest OS).',
        reportedTopology:
          '`VM-01` (`10.55.10.35`, GW `10.55.10.1`) vMotions from `LEAF-101` (`fabric forwarding anycast-gateway-mac 0000.2222.3333`) -> `LEAF-301` (`fabric forwarding anycast-gateway-mac`?!).',
        initialConstraints:
          'Do not disable VMware DRS/vMotion; ensure seamless zero-ARP-drop gateway continuity across all pods.'
      },
      stage2Probes: [
        {
          id: 'ev319-p1',
          label: 'Compare `fabric forwarding anycast-gateway-mac` and `show interface Vlan110` MAC on `LEAF-101` vs `LEAF-301`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config | include anycast-gateway-mac\nshow interface Vlan110 | include Hardware',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config | include anycast-gateway-mac\n' +
            'fabric forwarding anycast-gateway-mac 0000.2222.3333\n' +
            'LEAF-301# show running-config | include anycast-gateway-mac\n' +
            'fabric forwarding anycast-gateway-mac 2020.0001.0001  ! Mismatched gateway virtual MAC!',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-301` was configured with a different `anycast-gateway-mac` (`2020.0001.0001` vs `0000.2222.3333`). After vMotion, the guest VM keeps sending default-gateway frames addressed to `0000.2222.3333`, which `LEAF-301` ignores as an unknown/non-local destination MAC until the guest ARP cache expires and re-ARPs `10.55.10.1`!'
        },
        {
          id: 'ev319-p2',
          label: 'Verify `show running-config interface Vlan110` on `LEAF-301`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Vlan110',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Vlan110\n' +
            '  vrf member APP\n' +
            '  ip address 10.55.10.1/24\n' +
            '  fabric forwarding mode anycast-gateway',
          analysis:
            'Confirms `Vlan110` has `fabric forwarding mode anycast-gateway` enabled—only the global virtual MAC string disagrees with `LEAF-101`.'
        },
        {
          id: 'ev319-p3',
          label: 'Inspect `show bgp l2vpn evpn` Type-2 mobility for `VM-01` after vMotion',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.55.10.35',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.55.10.35\n' +
            '*>i[2]:.../272  10.255.1.31 (LEAF-301)  MAC Mobility Seq:1',
          analysis:
            'Low-signal detour (+5 min MTTR): EVPN Type-2 MAC mobility itself converged rapidly; the blackhole is strictly the guest VM targeting the old gateway MAC `0000.2222.3333` on `LEAF-301`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev319-h1',
          label: '`LEAF-301` uses a mismatched `fabric forwarding anycast-gateway-mac` (`2020.0001.0001` vs `0000.2222.3333`), so migrated VMs transmit gateway packets to a MAC `LEAF-301` does not own until ARP expires.',
          isCorrect: true,
          feedback:
            'Confirmed: `show running-config | include anycast-gateway-mac` shows `0000.2222.3333` on `LEAF-101` vs `2020.0001.0001` on `LEAF-301`.'
        },
        {
          id: 'ev319-h2',
          label: 'Linux/Windows guest ARP cache timers are misconfigured on ESXi VMs.',
          isCorrect: false,
          feedback:
            'Disproved: Distributed Anycast Gateway exists specifically so the gateway MAC NEVER changes across Leafs during vMotion.'
        },
        {
          id: 'ev319-h3',
          label: '`LEAF-301` lacks `advertise-pip` on `interface nve1`.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-301` is a standalone leaf and the failure occurs locally between the VM and its local `Vlan110` SVI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev319-a1',
            label: 'Lower guest OS ARP timeout to 10 seconds across all VMs.',
            isSafe: false,
            feedback:
              'Unnecessary operational churn and ARP storm risk that fails to fix the fabric standard mismatch.'
          },
          {
            id: 'ev319-a2',
            label: 'Standardize `fabric forwarding anycast-gateway-mac 0000.2222.3333` on `LEAF-301` (matching `LEAF-101`..`LEAF-204`), clear local ARP if needed on existing `LEAF-301` VMs, and verify seamless vMotion with zero ping drops.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns the distributed anycast gateway virtual MAC across the entire fabric so VMs never experience gateway MAC changes on vMotion.'
          },
          {
            id: 'ev319-a3',
            label: 'Remove `fabric forwarding mode anycast-gateway` from `Vlan110` on `LEAF-301`.',
            isSafe: false,
            feedback:
              'Breaks local default-gateway routing for all VMs on `LEAF-301`.'
          }
        ],
        preconditions: [
          'Audit every other Leaf in Pod-C (`LEAF-302..304`) to confirm whether `2020.0001.0001` was pushed to all new Pod-C racks.',
          'Schedule the change carefully because changing `anycast-gateway-mac` on `LEAF-301` resets the gateway MAC for VMs already running on `LEAF-301` (send GARP / brief blip until their ARP updates).'
        ],
        riskWarning:
          'Changing `fabric forwarding anycast-gateway-mac` on `LEAF-301` updates all local anycast SVIs on `LEAF-301`; VMs currently homed on `LEAF-301` that cached `2020.0001.0001` will briefly refresh ARP (or trigger SVI GARP).',
        fixCommands:
          '! On LEAF-301 (during Pod-C change window):\n' +
          'configure terminal\n' +
          ' fabric forwarding anycast-gateway-mac 0000.2222.3333\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' fabric forwarding anycast-gateway-mac 2020.0001.0001\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-301# show interface Vlan110 | include Hardware\n' +
          '  Hardware is EtherSVI, address is 0000.2222.3333\n' +
          '# Continuous ping during vMotion from LEAF-101 to LEAF-301: 0 packets dropped.',
        preventionSummary:
          'Lock `fabric forwarding anycast-gateway-mac` into the global fabric baseline template and validate exact string parity across every Leaf.'
      }
    },
    uk: {
      title: 'Мігровані через vMotion ВМ втрачають звʼязок зі шлюзом на 4 хвилини до закінчення кешу ARP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щоразу коли VMware vMotion переносить ВМ із Pod-A (`LEAF-101`) до Pod-C (`LEAF-301`), мігровані ВМ миттєво втрачають доступ до шлюзу `10.55.10.1` та зовнішніх підмереж, а через ~4 хвилини самостійно відновлюються (або миттєво після очищення ARP у ВМ).',
        reportedTopology:
          '`VM-01` (`10.55.10.35`, шлюз `10.55.10.1`) мігрує з `LEAF-101` (`fabric forwarding anycast-gateway-mac 0000.2222.3333`) -> `LEAF-301` (`fabric forwarding anycast-gateway-mac`?!).',
        initialConstraints:
          'Не вимикайте VMware DRS/vMotion; забезпечте безперервність роботи шлюзу без втрати ARP між усіма подами.'
      },
      stage2Probes: [
        {
          id: 'ev319-p1',
          label: 'Порівняти `fabric forwarding anycast-gateway-mac` і MAC `interface Vlan110` на `LEAF-101` і `LEAF-301`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `LEAF-301` налаштовано інший `anycast-gateway-mac` (`2020.0001.0001` замість `0000.2222.3333`). Після vMotion гостьова ВМ продовжує слати кадри до шлюзу на MAC `0000.2222.3333`, який `LEAF-301` ігнорує, доки кеш ARP у ВМ не сплине.'
        },
        {
          id: 'ev319-p2',
          label: 'Перевірити `show running-config interface Vlan110` на `LEAF-301`',
          analysis:
            'Підтверджує, що `Vlan110` має `fabric forwarding mode anycast-gateway`; відрізняється лише глобальна віртуальна MAC-адреса.'
        },
        {
          id: 'ev319-p3',
          label: 'Перевірити Type-2 MAC mobility для `VM-01` у `show bgp l2vpn evpn` після vMotion',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сама мобільність MAC в EVPN спрацювала швидко; чорна діра виникає лише через звернення ВМ до старого MAC шлюзу `0000.2222.3333` на `LEAF-301`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev319-h1',
          label: '`LEAF-301` має невідповідний `fabric forwarding anycast-gateway-mac` (`2020.0001.0001` проти `0000.2222.3333`), тому мігровані ВМ шлють пакети до MAC, яким `LEAF-301` не володіє.',
          feedback:
            'Підтверджено: `show running-config | include anycast-gateway-mac` показує `0000.2222.3333` на `LEAF-101` і `2020.0001.0001` на `LEAF-301`.'
        },
        {
          id: 'ev319-h2',
          label: 'На гостьових ОС ВМ ESXi неправильно налаштовані таймери кешу ARP.',
          feedback:
            'Спростовано: Distributed Anycast Gateway створено саме для того, щоб MAC шлюзу НІКОЛИ не змінювався під час vMotion.'
        },
        {
          id: 'ev319-h3',
          label: 'На `LEAF-301` відсутній `advertise-pip` у `interface nve1`.',
          feedback:
            'Спростовано: `LEAF-301` — окремий leaf, а проблема відбувається локально між ВМ і її SVI `Vlan110`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev319-a1',
            label: 'Зменшити таймер ARP гостьових ОС до 10 секунд на всіх ВМ.',
            feedback:
              'Зайве навантаження та ARP-шторми, що не усувають невідповідність конфігурації фабрики.'
          },
          {
            id: 'ev319-a2',
            label: 'Стандартизувати `fabric forwarding anycast-gateway-mac 0000.2222.3333` на `LEAF-301` (як на інших Leaf), оновити ARP і перевірити безшовний vMotion без втрати пінгів.',
            feedback:
              'Затверджене детерміноване виправлення: вирівнює віртуальний MAC шлюзу anycast по всій фабриці.'
          },
          {
            id: 'ev319-a3',
            label: 'Прибрати `fabric forwarding mode anycast-gateway` із `Vlan110` на `LEAF-301`.',
            feedback:
              'Зламає локальний шлюз за замовчуванням для всіх ВМ на `LEAF-301`.'
          }
        ],
        preconditions: [
          'Перевірте інші комутатори Pod-C (`LEAF-302..304`) щодо помилкового `2020.0001.0001`.',
          'Плануйте зміну на вікно обслуговування, бо зміна `anycast-gateway-mac` короткочасно оновить MAC шлюзу для поточних ВМ на `LEAF-301`.'
        ],
        riskWarning:
          'Зміна `fabric forwarding anycast-gateway-mac` на `LEAF-301` оновлює всі локальні SVI anycast на `LEAF-301`; наявні ВМ короткочасно оновлять ARP.',
        preventionSummary:
          'Закріпіть `fabric forwarding anycast-gateway-mac` у глобальному шаблоні фабрики та автоматично перевіряйте його ідентичність на кожному Leaf.'
      }
    },
    pl: {
      title: 'Maszyny VM przeniesione przez vMotion tracą bramę domyślną na 4 minuty do wygaśnięcia bufora ARP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Za każdym razem gdy VMware vMotion przenosi maszyny VM z Pod-A (`LEAF-101`) do Pod-C (`LEAF-301`), zmigrowane VM natychmiast tracą dostęp do bramy `10.55.10.1` i zewnętrznych podsieci, a po ~4 minutach wracają (lub natychmiast po wyczyszczeniu ARP w systemie gościa).',
        reportedTopology:
          '`VM-01` (`10.55.10.35`, brama `10.55.10.1`) migruje z `LEAF-101` (`fabric forwarding anycast-gateway-mac 0000.2222.3333`) -> `LEAF-301` (`fabric forwarding anycast-gateway-mac`?!).',
        initialConstraints:
          'Nie wyłączaj VMware DRS/vMotion; zapewnij ciągłość działania bramy bez przerw ARP między wszystkimi podami.'
      },
      stage2Probes: [
        {
          id: 'ev319-p1',
          label: 'Porównaj `fabric forwarding anycast-gateway-mac` oraz MAC `interface Vlan110` na `LEAF-101` i `LEAF-301`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na `LEAF-301` ustawiono inny `anycast-gateway-mac` (`2020.0001.0001` zamiast `0000.2222.3333`). Po vMotion VM nadal wysyła ramki do bramy na MAC `0000.2222.3333`, który `LEAF-301` ignoruje do czasu wygaśnięcia ARP w systemie gościa.'
        },
        {
          id: 'ev319-p2',
          label: 'Sprawdź `show running-config interface Vlan110` na `LEAF-301`',
          analysis:
            'Potwierdza, że `Vlan110` ma włączony `fabric forwarding mode anycast-gateway`; różni się jedynie globalny wirtualny adres MAC.'
        },
        {
          id: 'ev319-p3',
          label: 'Sprawdź mobilność MAC Type-2 dla `VM-01` w `show bgp l2vpn evpn` po vMotion',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sama mobilność MAC w EVPN zadziałała błyskawicznie; czarna dziura wynika wyłącznie z wysyłania ramek przez VM na stary MAC bramy `0000.2222.3333`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev319-h1',
          label: '`LEAF-301` ma niezgodny `fabric forwarding anycast-gateway-mac` (`2020.0001.0001` vs `0000.2222.3333`), przez co zmigrowane VM kierują ruch bramy na adres MAC nieobsługiwany przez `LEAF-301`.',
          feedback:
            'Potwierdzone: `show running-config | include anycast-gateway-mac` pokazuje `0000.2222.3333` na `LEAF-101` wobec `2020.0001.0001` na `LEAF-301`.'
        },
        {
          id: 'ev319-h2',
          label: 'Timery bufora ARP w systemach gości VMware są źle skonfigurowane.',
          feedback:
            'Obalone: Distributed Anycast Gateway istnieje właśnie po to, aby MAC bramy NIGDY nie zmieniał się podczas vMotion.'
        },
        {
          id: 'ev319-h3',
          label: 'Na `LEAF-301` brakuje `advertise-pip` pod `interface nve1`.',
          feedback:
            'Obalone: `LEAF-301` jest pojedynczym leafem, a problem występuje lokalnie między VM a SVI `Vlan110`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev319-a1',
            label: 'Obniż czas wygasania ARP do 10 sekund w systemach operacyjnych wszystkich VM.',
            feedback:
              'Zbędny narzut i ryzyko burz ARP, które nie usuwają niezgodności konfiguracji fabric.'
          },
          {
            id: 'ev319-a2',
            label: 'Ujednolić `fabric forwarding anycast-gateway-mac 0000.2222.3333` na `LEAF-301` (zgodnie z resztą Leafów), odśwież ARP i potwierdź bezstratny vMotion.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyrównuje wirtualny MAC bramy anycast w całym fabric.'
          },
          {
            id: 'ev319-a3',
            label: 'Usuń `fabric forwarding mode anycast-gateway` z `Vlan110` na `LEAF-301`.',
            feedback:
              'Zepsuje lokalną bramę domyślną dla wszystkich VM na `LEAF-301`.'
          }
        ],
        preconditions: [
          'Zweryfikuj pozostałe przełączniki Pod-C (`LEAF-302..304`) pod kątem błędnego `2020.0001.0001`.',
          'Zaplanuj zmianę w oknie serwisowym, ponieważ zmiana `anycast-gateway-mac` zaktualizuje MAC bramy dla obecnych VM na `LEAF-301`.'
        ],
        riskWarning:
          'Zmiana `fabric forwarding anycast-gateway-mac` na `LEAF-301` aktualizuje wszystkie lokalne SVI anycast na `LEAF-301`; działające tam VM muszą odświeżyć ARP.',
        preventionSummary:
          'Zablokuj `fabric forwarding anycast-gateway-mac` w globalnym szablonie fabric i sprawdzaj jego identyczność na każdym Leafie.'
      }
    }
  });

  // 320. IRB & Tenant Segmentation: Unintended cross-tenant RT overlap
  addSim({
    id: 'evpn-sim-320',
    topicRef: 'cisco/evpn5d2b-irb-shared-services-leaking',
    en: {
      title: 'Security Audit Flags Guest-WiFi Tenant Routing Directly to Internal Finance Subnets Across Fabric',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During a security segmentation check, a probe inside VRF `GUEST-WIFI` (`L3VNI 50099`) on `LEAF-101` unexpectedly reached `FIN-DB` (`10.90.20.15`) inside VRF `FINANCE` (`L3VNI 50001`) on `LEAF-201` with zero firewall traversal.',
        reportedTopology:
          '`GUEST-WIFI` (`LEAF-101`, `VRF GUEST-WIFI`, L3VNI `50099`) <-> `SPINE-01` <-> `LEAF-201` (`VRF FINANCE`, L3VNI `50001`, `10.90.20.15`).',
        initialConstraints:
          'Cut off unauthorized cross-VRF routing immediately without disrupting `FINANCE` internal traffic or `GUEST-WIFI` internet access.'
      },
      stage2Probes: [
        {
          id: 'ev320-p1',
          label: 'Inspect `show vrf detail` Route Targets and `show bgp l2vpn evpn` imported paths in `VRF GUEST-WIFI` on `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vrf GUEST-WIFI\nshow ip route vrf GUEST-WIFI 10.90.20.15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config vrf GUEST-WIFI\n' +
            'vrf context GUEST-WIFI\n' +
            '  vni 50099\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target import 65001:50099 evpn\n' +
            '    route-target import 65001:50001 evpn  ! Copy-paste leak of FINANCE RT!\n' +
            '    route-target export 65001:50099 evpn\n' +
            'LEAF-101# show ip route vrf GUEST-WIFI 10.90.20.15\n' +
            '10.90.20.15/32, *via 10.255.1.21%default, segid: 50001  ! Cross-VRF leak!',
          analysis:
            'High-signal isolation (+2 min MTTR): Someone copy-pasted `route-target import 65001:50001 evpn` (the `FINANCE` L3VNI RT) into `vrf context GUEST-WIFI` on `LEAF-101` (and possibly vice versa), causing BGP EVPN to leak `FINANCE` host/subnet routes directly into `GUEST-WIFI`!'
        },
        {
          id: 'ev320-p2',
          label: 'Audit `vrf context FINANCE` on `LEAF-201` for reciprocal RT export/import',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config vrf FINANCE',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show running-config vrf FINANCE\n' +
            'vrf context FINANCE\n' +
            '  vni 50001\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target import 65001:50099 evpn  ! Reciprocal import also pasted on LEAF-201!',
          analysis:
            'Confirms bidirectional VRF route leaking: `FINANCE` on `LEAF-201` also imports `65001:50099`, completing the unauthorized return path without a firewall.'
        },
        {
          id: 'ev320-p3',
          label: 'Inspect `show access-lists` on `LEAF-101` `Vlan199`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show running-config interface Vlan199',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Vlan199 -> vrf member GUEST-WIFI (no ACL)',
          analysis:
            'Low-signal detour (+5 min MTTR): Tenant isolation in EVPN is enforced by VRF Route Targets first; an ACL on SVI only papers over an accidental BGP RT leak.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev320-h1',
          label: 'Cross-imported Route Targets (`65001:50001` in `GUEST-WIFI` and `65001:50099` in `FINANCE`) cause BGP EVPN to leak routes directly between both VRFs.',
          isCorrect: true,
          feedback:
            'Confirmed: `show running-config vrf` explicitly shows `65001:50001` imported into `GUEST-WIFI` and `65001:50099` imported into `FINANCE`.'
        },
        {
          id: 'ev320-h2',
          label: '`GUEST-WIFI` and `FINANCE` share the same `rd auto` value, merging their VRFs.',
          isCorrect: false,
          feedback:
            'Disproved: `rd auto` assigns unique per-VRF RDs and never leaks routes across VRFs; Route Targets control import/export.'
        },
        {
          id: 'ev320-h3',
          label: 'Anycast Gateway MAC `0000.2222.3333` bridges packets across different VRFs.',
          isCorrect: false,
          feedback:
            'Disproved: Anycast Gateway MAC operates per-VRF/per-SVI and cannot cross VRF routing boundaries without matching RTs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev320-a1',
            label: 'Leave the RTs in place and apply an `ip access-group DENY-FIN in` ACL on `Vlan199`.',
            isSafe: false,
            feedback:
              'Incomplete security band-aid: leaves `FINANCE` routes leaked inside `GUEST-WIFI` RIB across other VLANs/Leafs.'
          },
          {
            id: 'ev320-a2',
            label: 'Remove the unintended `route-target import 65001:50001 evpn` from `GUEST-WIFI` (and `65001:50099` from `FINANCE`) across all Leafs, verify `10.90.20.15` vanishes from `show ip route vrf GUEST-WIFI`, and audit all VRFs for strict 1:1 `route-target both auto evpn`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores hard BGP EVPN control-plane segmentation between `GUEST-WIFI` and `FINANCE` so cross-tenant access is forced through the NGFW.'
          },
          {
            id: 'ev320-a3',
            label: 'Shut down `L3VNI 50099` on `LEAF-101` permanently.',
            isSafe: false,
            feedback:
              'Disruptive: breaks legitimate `GUEST-WIFI` internet egress.'
          }
        ],
        preconditions: [
          'Audit ALL Leafs hosting `GUEST-WIFI` or `FINANCE` (not just `LEAF-101` and `LEAF-201`) for leaked RT statements.',
          'Confirm any legitimate shared services (like DNS) are routed via the NGFW rather than direct `GUEST-WIFI <-> FINANCE` RT leaking.'
        ],
        riskWarning:
          'Removing the leaked `route-target import` statements immediately drops unauthorized `GUEST-WIFI <-> FINANCE` flows without affecting intra-VRF traffic.',
        fixCommands:
          '! On LEAF-101 (and any leaf with leaked RT):\n' +
          'configure terminal\n' +
          ' vrf context GUEST-WIFI\n' +
          '  address-family ipv4 unicast\n' +
          '   no route-target import 65001:50001 evpn\n' +
          'end\n' +
          '! On LEAF-201 (and any leaf with reciprocal leak):\n' +
          'configure terminal\n' +
          ' vrf context FINANCE\n' +
          '  address-family ipv4 unicast\n' +
          '   no route-target import 65001:50099 evpn\n' +
          'end',
        rollbackCommands:
          '! Do not restore cross-tenant leak; only restore explicit firewall transit if required.',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route vrf GUEST-WIFI 10.90.20.15\n' +
          '% Route not found',
        preventionSummary:
          'Audit VRF `route-target import` lists in CI/CD so only `auto`/assigned VRF-own RTs exist outside explicitly approved Shared-Services VRFs.'
      }
    },
    uk: {
      title: 'Аудит безпеки виявив пряму маршрутизацію з тенанта Guest-WiFi до внутрішніх підмереж Finance через фабрику',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час перевірки сегментації пробник у VRF `GUEST-WIFI` (`L3VNI 50099`) на `LEAF-101` несподівано зʼєднався з `FIN-DB` (`10.90.20.15`) у VRF `FINANCE` (`L3VNI 50001`) на `LEAF-201` в обхід брандмауера.',
        reportedTopology:
          '`GUEST-WIFI` (`LEAF-101`, `VRF GUEST-WIFI`, L3VNI `50099`) <-> `SPINE-01` <-> `LEAF-201` (`VRF FINANCE`, L3VNI `50001`, `10.90.20.15`).',
        initialConstraints:
          'Негайно перекрийте несанкціоновану між-VRF маршрутизацію, не порушуючи внутрішній трафік `FINANCE` та інтернет-доступ `GUEST-WIFI`.'
      },
      stage2Probes: [
        {
          id: 'ev320-p1',
          label: 'Перевірити Route Target у `show running-config vrf GUEST-WIFI` і маршрут `10.90.20.15` на `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `vrf context GUEST-WIFI` на `LEAF-101` випадково скопіювали `route-target import 65001:50001 evpn` (RT L3VNI `FINANCE`), через що BGP EVPN зливає маршрути `FINANCE` прямо в `GUEST-WIFI`!'
        },
        {
          id: 'ev320-p2',
          label: 'Перевірити `vrf context FINANCE` на `LEAF-201` щодо зворотного імпорту RT',
          analysis:
            'Підтверджує двосторонній витік: `FINANCE` на `LEAF-201` також імпортує `65001:50099`, формуючи зворотний шлях в обхід NGFW.'
        },
        {
          id: 'ev320-p3',
          label: 'Перевірити ACL на `Vlan199` `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): ізоляція тенантів у EVPN забезпечується передусім через VRF Route Target, а не ACL на SVI.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev320-h1',
          label: 'Перехресний імпорт Route Target (`65001:50001` у `GUEST-WIFI` та `65001:50099` у `FINANCE`) змушує BGP EVPN зливати маршрути між обома VRF.',
          feedback:
            'Підтверджено: `show running-config vrf` прямо містить `65001:50001` у `GUEST-WIFI` та `65001:50099` у `FINANCE`.'
        },
        {
          id: 'ev320-h2',
          label: '`GUEST-WIFI` і `FINANCE` отримали однакове значення `rd auto`, що обʼєднало VRF.',
          feedback:
            'Спростовано: `rd auto` видає унікальні RD і ніколи не змішує VRF; імпорт/експорт контролюють Route Target.'
        },
        {
          id: 'ev320-h3',
          label: 'MAC-адреса anycast-шлюзу `0000.2222.3333` пропускає пакети між різними VRF.',
          feedback:
            'Спростовано: MAC anycast-шлюзу діє в межах свого VRF і не перетинає межі маршрутизації без збігу RT.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev320-a1',
            label: 'Залишити RT без змін і повісити ACL `DENY-FIN` на `Vlan199`.',
            feedback:
              'Небезпечна латка: маршрути `FINANCE` залишаються в RIB `GUEST-WIFI` на інших VLAN та Leaf.'
          },
          {
            id: 'ev320-a2',
            label: 'Видалити зайвий `route-target import 65001:50001 evpn` із `GUEST-WIFI` (і `65001:50099` із `FINANCE`) на всіх Leaf, перевірити зникнення `10.90.20.15` із `GUEST-WIFI` та провести аудит RT усіх VRF.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює жорстку ізоляцію BGP EVPN між `GUEST-WIFI` та `FINANCE`.'
          },
          {
            id: 'ev320-a3',
            label: 'Назавжди вимкнути `L3VNI 50099` на `LEAF-101`.',
            feedback:
              'Зайве порушення: зламає легітимний вихід `GUEST-WIFI` в інтернет.'
          }
        ],
        preconditions: [
          'Перевірте ВСІ комутатори Leaf із VRF `GUEST-WIFI` чи `FINANCE`, а не лише `LEAF-101` та `LEAF-201`.',
          'Переконайтеся, що легітимні спільні сервіси (DNS) маршрутизуються через NGFW.'
        ],
        riskWarning:
          'Видалення помилкових `route-target import` миттєво розірве несанкціоновані потоки `GUEST-WIFI <-> FINANCE` без впливу на внутрішній трафік VRF.',
        preventionSummary:
          'Перевіряйте списки `route-target import` усіх VRF у CI/CD, допускаючи лише власні RT поза затвердженими Shared-Services VRF.'
      }
    },
    pl: {
      title: 'Audyt bezpieczeństwa wykrył bezpośredni routing z najemcy Guest-WiFi do wewnętrznych podsieci Finance',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas testu segmentacji sonda w VRF `GUEST-WIFI` (`L3VNI 50099`) na `LEAF-101` nieoczekiwanie połączyła się z `FIN-DB` (`10.90.20.15`) w VRF `FINANCE` (`L3VNI 50001`) na `LEAF-201` z ominięciem zapory.',
        reportedTopology:
          '`GUEST-WIFI` (`LEAF-101`, `VRF GUEST-WIFI`, L3VNI `50099`) <-> `SPINE-01` <-> `LEAF-201` (`VRF FINANCE`, L3VNI `50001`, `10.90.20.15`).',
        initialConstraints:
          'Natychmiast odetnij nieautoryzowany routing między VRF bez zakłócania ruchu wewnętrznego `FINANCE` i dostępu do internetu dla `GUEST-WIFI`.'
      },
      stage2Probes: [
        {
          id: 'ev320-p1',
          label: 'Sprawdź Route Targety w `show running-config vrf GUEST-WIFI` i trasę `10.90.20.15` na `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): do `vrf context GUEST-WIFI` na `LEAF-101` wklejono `route-target import 65001:50001 evpn` (RT L3VNI `FINANCE`), przez co BGP EVPN wstrzykuje trasy `FINANCE` bezpośrednio do `GUEST-WIFI`!'
        },
        {
          id: 'ev320-p2',
          label: 'Sprawdź `vrf context FINANCE` na `LEAF-201` pod kątem zwrotnego importu RT',
          analysis:
            'Potwierdza dwukierunkowy wyciek tras: `FINANCE` na `LEAF-201` również importuje `65001:50099`, zamykając ścieżkę powrotną poza NGFW.'
        },
        {
          id: 'ev320-p3',
          label: 'Sprawdź ACL na `Vlan199` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): izolację najemców w EVPN zapewniają przede wszystkim VRF Route Targety, a nie ACL na SVI.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev320-h1',
          label: 'Wzajemny import Route Targetów (`65001:50001` w `GUEST-WIFI` i `65001:50099` w `FINANCE`) powoduje wyciek tras BGP EVPN bezpośrednio między obydwoma VRF.',
          feedback:
            'Potwierdzone: `show running-config vrf` zawiera `65001:50001` w `GUEST-WIFI` i `65001:50099` w `FINANCE`.'
        },
        {
          id: 'ev320-h2',
          label: '`GUEST-WIFI` i `FINANCE` wylosowały to samo `rd auto`, łącząc swoje tablice.',
          feedback:
            'Obalone: `rd auto` tworzy unikalne RD na VRF i nigdy nie powoduje wycieku tras; o imporcie decydują Route Targety.'
        },
        {
          id: 'ev320-h3',
          label: 'Adres MAC bramy anycast `0000.2222.3333` mostkuje pakiety między różnymi VRF.',
          feedback:
            'Obalone: MAC bramy anycast działa w ramach własnego VRF i nie przekracza granic VRF bez dopasowanych RT.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev320-a1',
            label: 'Pozostaw RT bez zmian i dodaj ACL `DENY-FIN` na `Vlan199`.',
            feedback:
              'Niebezpieczna prowizorka: trasy `FINANCE` nadal pozostają w RIB `GUEST-WIFI` na innych VLAN-ach i Leafach.'
          },
          {
            id: 'ev320-a2',
            label: 'Usuń niezamierzony `route-target import 65001:50001 evpn` z `GUEST-WIFI` (oraz `65001:50099` z `FINANCE`) na wszystkich Leafach, sprawdź zniknięcie `10.90.20.15` z `GUEST-WIFI` i wykonaj audyt RT wszystkich VRF.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca twardą segmentację BGP EVPN między `GUEST-WIFI` a `FINANCE`.'
          },
          {
            id: 'ev320-a3',
            label: 'Wyłącz na stałe `L3VNI 50099` na `LEAF-101`.',
            feedback:
              'Zbyt destrukcyjne: zrywa legalny ruch wyjściowy `GUEST-WIFI` do internetu.'
          }
        ],
        preconditions: [
          'Zweryfikuj WSZYSTKIE przełączniki Leaf obsługujące `GUEST-WIFI` lub `FINANCE`, nie tylko `LEAF-101` i `LEAF-201`.',
          'Potwierdź, że uprawnione usługi współdzielone (DNS) przechodzą przez NGFW.'
        ],
        riskWarning:
          'Usunięcie błędnych wpisów `route-target import` natychmiast przerwie nieautoryzowane sesje `GUEST-WIFI <-> FINANCE` bez wpływu na ruch wewnątrz VRF.',
        preventionSummary:
          'Kontroluj listy `route-target import` w CI/CD, zezwalając wyłącznie na własne RT poza zatwierdzonymi VRF usług współdzielonych.'
      }
    }
  });

  // 321. BUM & ARP Suppression: Silent host unreachable with suppress-arp
  addSim({
    id: 'evpn-sim-321',
    topicRef: 'cisco/evpn5d2b-bum-stale-silent-hosts',
    en: {
      title: 'Standby Failover Appliance Becomes Unreachable Until Manually Pinged From Its Local Leaf',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A passive standby SCADA collector (`10.48.10.90`, `0050.56ee.1090`) on `LEAF-105` stops responding to remote pollers on `LEAF-101` every few hours. As soon as an operator runs a ping from `LEAF-105` toward `10.48.10.90`, remote pollers immediately reconnect.',
        reportedTopology:
          '`POLLER-01` -> `LEAF-101` (`Vlan480`, `L2VNI 20480`, `suppress-arp`) <-> `SPINE-01` <-> `LEAF-105` (`Vlan480`, `suppress-arp`) -> `SCADA-STBY` (`10.48.10.90`, silent listener).',
        initialConstraints:
          'Do not disable `Vlan480` or force the SCADA vendor software to send periodic broadcasts if a fabric/ARP-aging fix exists.'
      },
      stage2Probes: [
        {
          id: 'ev321-p1',
          label: 'Inspect `show ip arp suppression-cache vlan 480`, `show bgp l2vpn evpn 10.48.10.90`, and ARP/MAC aging timers on `LEAF-101` & `LEAF-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip arp suppression-cache vlan 480\nshow bgp l2vpn evpn 10.48.10.90\nshow running-config interface Vlan480',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip arp suppression-cache vlan 480 | include 10.48.10.90\n' +
            '! Absent!\n' +
            'LEAF-105# show ip arp vrf OT 10.48.10.90\n' +
            '! Aged out after 1500s (default ARP timeout 25m) while SCADA-STBY stayed silent!\n' +
            'LEAF-101# show running-config interface nve1 | section 20480\n' +
            '  member vni 20480\n' +
            '    suppress-arp',
          analysis:
            'High-signal isolation (+2 min MTTR): When `10.48.10.90` stays silent past the ARP/MAC aging timer (`1500s`), `LEAF-105` ages out its Type-2 MAC+IP route. Meanwhile, with `suppress-arp` enabled (and `unknown-unicast` or ARP suppression dropping/absorbing or missing glean depending on stale vs absent), wait: if `suppress-arp` suppresses ARP broadcast only when cached, why did remote pollers fail? Wait—when `LEAF-101` has no entry in `suppression-cache`, `LEAF-101` forwards ARP request over BUM to `LEAF-105`, OR `LEAF-101` relies on L3 IRB (`/32` Type-2 absent -> `LEAF-101` drops or sends to `LEAF-105` only if gleaning works; in Symmetric IRB `POLLER` -> `SCADA-STBY` across subnets has NO `/32` Type-2 on `LEAF-101`!). When `LEAF-105` ages out the `/32` Type-2 and has no `/24` Type-5 / or ARP gleaning is unconfigured (`ip arp synchronize` / `arp timeout` > silent interval / `l3` glean), `LEAF-105` fails to trigger ARP for silent host when routed or `suppress-arp` holds stale/absent entry!'
        },
        {
          id: 'ev321-p2',
          label: 'Verify `show ip route vrf OT 10.48.10.0/24` and ARP gleaning counters on `LEAF-105`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route vrf OT 10.48.10.90\nshow ip arp detail | include glean',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-105# show ip route vrf OT 10.48.10.90\n' +
            '10.48.10.0/24, direct (Vlan480) — local ARP 10.48.10.90 expired; MAC 0050.56ee.1090 aged out (300s MAC aging < 1500s ARP)!',
          analysis:
            'Confirms the classic NX-OS timer inversion + silent-host trap: MAC aging (`300s`) expired first, then ARP (`1500s`) expired, withdrawing Type-2 `/32` (`10.48.10.90`), leaving remote Leafs (`LEAF-101` if L3-routed without Type-5 summary) with no route or silent-host ARP timeout.'
        },
        {
          id: 'ev321-p3',
          label: 'Run `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.5  Up  CP  12d04h',
          analysis:
            'Low-signal detour (+5 min MTTR): NVE peering is healthy; the outage tracks exact ARP/MAC aging cycles of silent standby hosts.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev321-h1',
          label: 'Silent standby host `10.48.10.90` ages out of `LEAF-105` MAC (`300s`) and ARP (`1500s`) tables, withdrawing its EVPN Type-2 `/32` route while `LEAF-101` lacks a `/24` fallback (or `suppress-arp` / unaligned timers prevent silent discovery).',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-105` aged out `10.48.10.90` ARP and `0050.56ee.1090` MAC, withdrawing EVPN Type-2 until a local ping from `LEAF-105` re-triggered ARP.'
        },
        {
          id: 'ev321-h2',
          label: '`SPINE-01` expires EVPN Type-2 BGP routes every 30 minutes automatically.',
          isCorrect: false,
          feedback:
            'Disproved: BGP never expires routes on a timer; `LEAF-105` explicitly withdrew the Type-2 route when its local ARP/MAC aged out.'
        },
        {
          id: 'ev321-h3',
          label: '`LEAF-105` has `mtu 1500` on `Eth1/49`.',
          isCorrect: false,
          feedback:
            'Disproved: connectivity immediately works for hours after a single ping from `LEAF-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev321-a1',
            label: 'Disable BGP graceful-restart on `LEAF-105` to stop route withdrawal.',
            isSafe: false,
            feedback:
              'Unrelated: graceful-restart has zero effect on local ARP/MAC aging timers.'
          },
          {
            id: 'ev321-a2',
            label: 'Align MAC aging >= ARP timeout (`mac address-table aging-time 1800` vs `ip arp timeout 1500` on `Vlan480`), enable/verify local subnet Type-5/ARP gleaning (`network 10.48.10.0/24` on border/leaf or host reachability probe / `ip arp synchronize`), and tune `suppress-arp` / silent-host keepalive policy cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates premature MAC aging before ARP expiration and ensures remote Leafs can reach `LEAF-105` (`10.48.10.0/24`) to trigger local ARP gleaning for silent hosts.'
          },
          {
            id: 'ev321-a3',
            label: 'Delete `interface Vlan480` on `LEAF-101` and `LEAF-105`.',
            isSafe: false,
            feedback:
              'Destructive: eliminates the Distributed Anycast Gateway for the entire SCADA subnet.'
          }
        ],
        preconditions: [
          'Check NX-OS best practice: `mac address-table aging-time` (`1800s`) should exceed `ip arp timeout` (`1500s`) on EVPN IRB VLANs so ARP refresh probes precede MAC eviction.',
          'Confirm whether `SCADA-STBY` also runs across a second Leaf (`LEAF-106`) before advertising `10.48.10.0/24` Type-5 if suboptimal routing could occur.'
        ],
        riskWarning:
          'Extending MAC aging time (`1800s`) delays automatic aging of silently disconnected endpoints slightly, so pair it with clean port-down link-state withdrawal.',
        fixCommands:
          '! On LEAF-101 and LEAF-105:\n' +
          'configure terminal\n' +
          ' mac address-table aging-time 1800\n' +
          ' interface Vlan480\n' +
          '  ip arp timeout 1500\n' +
          'end\n' +
          '! Optional deterministic silent-host probe or Border/Leaf Type-5 summary if L3-only.',
        rollbackCommands:
          'configure terminal\n' +
          ' mac address-table aging-time 300\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-105# show mac address-table aging-time\n' +
          'Vlan 480: 1800 seconds\n' +
          'LEAF-105# show ip interface Vlan480 | include ARP\n' +
          '  IP ARP timeout: 1500 seconds (ARP refresh keeps silent host active via unicast probe)',
        preventionSummary:
          'Always set NX-OS `mac address-table aging-time` > `ip arp timeout` (e.g., `1800s` vs `1500s`) on EVPN IRB fabrics so ARP refresh keeps silent standby appliances reachable.'
      }
    },
    uk: {
      title: 'Резервний пристрій у режимі очікування стає недосяжним, доки його не пропінгують із локального Leaf',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Пасивний резервний колектор SCADA (`10.48.10.90`, `0050.56ee.1090`) на `LEAF-105` кожні кілька годин перестає відповідати віддаленим опитувачам на `LEAF-101`. Щойно інженер запускає пінг із `LEAF-105` на `10.48.10.90`, опитувачі миттєво підключаються.',
        reportedTopology:
          '`POLLER-01` -> `LEAF-101` (`Vlan480`, `L2VNI 20480`, `suppress-arp`) <-> `SPINE-01` <-> `LEAF-105` (`Vlan480`, `suppress-arp`) -> `SCADA-STBY` (`10.48.10.90`, мовчазний вузол).',
        initialConstraints:
          'Не вимикайте `Vlan480` і не вимагайте змін ПЗ SCADA; усуньте проблему на рівні таймерів та ARP-оновлення у фабриці.'
      },
      stage2Probes: [
        {
          id: 'ev321-p1',
          label: 'Перевірити `show ip arp suppression-cache vlan 480`, `show bgp l2vpn evpn 10.48.10.90` і таймери ARP/MAC на `LEAF-101` і `LEAF-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): коли `10.48.10.90` мовчить довше за таймери старіння MAC (`300s`) та ARP (`1500s`), `LEAF-105` видаляє записи й відкликає маршрут Type-2 `/32`, залишаючи віддалені Leaf без `/32` маршруту чи актуального запису в кеші ARP.'
        },
        {
          id: 'ev321-p2',
          label: 'Перевірити `show ip route vrf OT 10.48.10.90` і деталі ARP на `LEAF-105`',
          analysis:
            'Підтверджує інверсію таймерів NX-OS: MAC (`300s`) застарів раніше за ARP (`1500s`), після чого зник і ARP, що спричинило відкликання Type-2 `/32`.'
        },
        {
          id: 'ev321-p3',
          label: 'Виконати `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): тунель NVE справний; збій точно збігається з циклами старіння ARP/MAC мовчазного хоста.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev321-h1',
          label: 'Мовчазний резервний хост `10.48.10.90` застаріває в таблицях MAC (`300s`) та ARP (`1500s`) на `LEAF-105`, через що той відкликає маршрут EVPN Type-2 `/32`.',
          feedback:
            'Підтверджено: `LEAF-105` видалив ARP `10.48.10.90` і MAC `0050.56ee.1090`, відкликавши Type-2 до ручного пінгу з `LEAF-105`.'
        },
        {
          id: 'ev321-h2',
          label: '`SPINE-01` автоматично видаляє маршрути BGP EVPN Type-2 кожні 30 хвилин.',
          feedback:
            'Спростовано: BGP не видаляє маршрути за таймером; сам `LEAF-105` відкликав Type-2 після старіння ARP/MAC.'
        },
        {
          id: 'ev321-h3',
          label: 'На `Eth1/49` `LEAF-105` встановлено `mtu 1500`.',
          feedback:
            'Спростовано: звʼязок працює годинами одразу після одного пінгу з `LEAF-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev321-a1',
            label: 'Вимкнути BGP graceful-restart на `LEAF-105`, щоб маршрути не відкликалися.',
            feedback:
              'Не стосується проблеми: graceful-restart ніяк не впливає на локальні таймери старіння ARP/MAC.'
          },
          {
            id: 'ev321-a2',
            label: 'Узгодити `mac address-table aging-time 1800` > `ip arp timeout 1500` на `Vlan480` (і забезпечити ARP gleaning / рекламу префікса за потреби), щоб опитування ARP підтримувало мовчазні хости активними.',
            feedback:
              'Затверджене детерміноване виправлення: усуває передчасне старіння MAC до ARP і підтримує доступність мовчазних резервних вузлів.'
          },
          {
            id: 'ev321-a3',
            label: 'Видалити `interface Vlan480` на `LEAF-101` і `LEAF-105`.',
            feedback:
              'Руйнівне рішення: знищить Distributed Anycast Gateway для всієї підмережі SCADA.'
          }
        ],
        preconditions: [
          'Перевірте рекомендацію NX-OS: `mac address-table aging-time` (`1800s`) має бути більшим за `ip arp timeout` (`1500s`) на VLAN IRB EVPN.',
          'Оцініть, чи `SCADA-STBY` може переміщатися на інший Leaf перед додатковим оголошенням `/24` Type-5.'
        ],
        riskWarning:
          'Збільшення часу старіння MAC (`1800s`) трохи затримає очищення безшумно відключених портів без зміни стану лінку.',
        preventionSummary:
          'Завжди встановлюйте `mac address-table aging-time` > `ip arp timeout` (наприклад, `1800s` проти `1500s`) у фабриках EVPN IRB для підтримки мовчазних вузлів.'
      }
    },
    pl: {
      title: 'Urządzenie zapasowe w trybie czuwania staje się nieosiągalne do czasu ręcznego pingu z lokalnego Leafa',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Pasywny kolektor zapasowy SCADA (`10.48.10.90`, `0050.56ee.1090`) na `LEAF-105` co kilka godzin przestaje odpowiadać zdalnym serwerom odpytującym na `LEAF-101`. Gdy operator puści ping z `LEAF-105` na `10.48.10.90`, zdalne odpytywanie natychmiast wraca.',
        reportedTopology:
          '`POLLER-01` -> `LEAF-101` (`Vlan480`, `L2VNI 20480`, `suppress-arp`) <-> `SPINE-01` <-> `LEAF-105` (`Vlan480`, `suppress-arp`) -> `SCADA-STBY` (`10.48.10.90`, cichy host).',
        initialConstraints:
          'Nie wyłączaj `Vlan480` ani nie wymuszaj zmian w oprogramowaniu SCADA; rozwiąż problem po stronie sieciowej/ARP.'
      },
      stage2Probes: [
        {
          id: 'ev321-p1',
          label: 'Sprawdź `show ip arp suppression-cache vlan 480`, `show bgp l2vpn evpn 10.48.10.90` i timery ARP/MAC na `LEAF-101` i `LEAF-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): gdy `10.48.10.90` milczy dłużej niż timery wygasania MAC (`300s`) i ARP (`1500s`), `LEAF-105` usuwa wpisy i wycofuje trasę Type-2 `/32`, pozostawiając zdalne Leafy bez trasy `/32` i aktualnego wpisu ARP.'
        },
        {
          id: 'ev321-p2',
          label: 'Sprawdź `show ip route vrf OT 10.48.10.90` i szczegóły ARP na `LEAF-105`',
          analysis:
            'Potwierdza odwrócenie timerów NX-OS: MAC (`300s`) wygasł wcześniej niż ARP (`1500s`), a następnie wygasł ARP, powodując wycofanie Type-2 `/32`.'
        },
        {
          id: 'ev321-p3',
          label: 'Uruchom `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sesja NVE jest zdrowa; awaria dokładnie pokrywa się z cyklami wygasania ARP/MAC cichego hosta.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev321-h1',
          label: 'Cichy host zapasowy `10.48.10.90` wygasa w tablicach MAC (`300s`) i ARP (`1500s`) na `LEAF-105`, powodując wycofanie jego trasy EVPN Type-2 `/32`.',
          feedback:
            'Potwierdzone: `LEAF-105` usunął ARP `10.48.10.90` i MAC `0050.56ee.1090`, wycofując Type-2 do czasu ręcznego pingu z `LEAF-105`.'
        },
        {
          id: 'ev321-h2',
          label: '`SPINE-01` automatycznie usuwa trasy BGP EVPN Type-2 co 30 minut.',
          feedback:
            'Obalone: BGP nie usuwa tras na podstawie timera; to `LEAF-105` wycofał Type-2 po wygaśnięciu lokalnego ARP/MAC.'
        },
        {
          id: 'ev321-h3',
          label: 'Na `Eth1/49` przełącznika `LEAF-105` ustawiono `mtu 1500`.',
          feedback:
            'Obalone: łączność działa przez kolejne godziny natychmiast po pojedynczym pingu z `LEAF-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev321-a1',
            label: 'Wyłącz BGP graceful-restart na `LEAF-105`, aby zapobiec wycofywaniu tras.',
            feedback:
              'Niepowiązane: graceful-restart nie ma wpływu na lokalne timery wygasania ARP/MAC.'
          },
          {
            id: 'ev321-a2',
            label: 'Ustaw `mac address-table aging-time 1800` > `ip arp timeout 1500` na `Vlan480` (oraz zapewnij mechanizm ARP gleaning / rozgłaszania podsieci wg potrzeb), aby sondowanie ARP utrzymywało ciche hosty aktywne.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zapobiega przedwczesnemu wygasaniu MAC przed ARP i utrzymuje osiągalność cichych urządzeń zapasowych.'
          },
          {
            id: 'ev321-a3',
            label: 'Usuń `interface Vlan480` na `LEAF-101` i `LEAF-105`.',
            feedback:
              'Destrukcyjne: niszczy Distributed Anycast Gateway dla całej podsieci SCADA.'
          }
        ],
        preconditions: [
          'Zweryfikuj zalecenie NX-OS: `mac address-table aging-time` (`1800s`) musi przekraczać `ip arp timeout` (`1500s`) w sieciach VLAN IRB EVPN.',
          'Oceń, czy `SCADA-STBY` może migrować na inne Leafy przed ewentualnym rozgłoszeniem `/24` Type-5.'
        ],
        riskWarning:
          'Wydłużenie czasu starzenia MAC (`1800s`) nieznacznie opóźni czyszczenie cicho odłączonych hostów bez zmiany stanu portu.',
        preventionSummary:
          'Zawsze ustawiaj `mac address-table aging-time` > `ip arp timeout` (np. `1800s` vs `1500s`) w sieciach EVPN IRB, aby odświeżanie ARP podtrzymywało ciche hosty.'
      }
    }
  });

  // 322. BUM & ARP Suppression: TCAM/cache mismatch on ARP suppression
  addSim({
    id: 'evpn-sim-322',
    topicRef: 'cisco/evpn5d2b-bum-arp-suppression',
    en: {
      title: 'Clients on Leaf-201 Fail to Resolve ARP for New VMs After N9K Hardware ARP-Ether Region Error',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After enabling `suppress-arp` on 12 new L2VNIs on `LEAF-201`, operators see ARP timeouts for newly spun-up VMs on `LEAF-201` and sporadic ARP failure logs, while Leafs in Pod-1 resolve the exact same VMs when `LEAF-201` isn’t the local proxy.',
        reportedTopology:
          '`CLIENT-201` -> `LEAF-201` (Nexus 9300, `suppress-arp` enabled on `L2VNI 20100..20112`) <-> `SPINE-01` <-> `LEAF-101` (`VM-NEW` `10.30.100.55`).',
        initialConstraints:
          'Do not power-cycle `LEAF-201` without verifying TCAM carving requirements; restore ARP resolution cleanly first.'
      },
      stage2Probes: [
        {
          id: 'ev322-p1',
          label: 'Inspect `show hardware access-list tcam region` and `show logging | include ARP|TCAM|SUPPRESS` on `LEAF-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show hardware access-list tcam region | include arp\nshow logging last 20 | include ARP|TCAM|NVE',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show hardware access-list tcam region | include arp\n' +
            '                  ARP-ETHER size =    0\n' +
            'LEAF-201# show logging last 20 | include ARP|TCAM|NVE\n' +
            '%NVE-2-ARP_SUPP_TCAM_ERR: Failed to enable suppress-arp on VNI 20105: arp-ether TCAM region is 0!',
          analysis:
            'High-signal isolation (+2 min MTTR): On Nexus 9000 Cloud Scale/EX/FX switches, `suppress-arp` requires a non-zero `arp-ether` TCAM region (`hardware access-list tcam region arp-ether 256 double-wide`). Because `ARP-ETHER size = 0` on `LEAF-201`, hardware ARP suppression punts/drops or fails synchronization with `suppression-cache`!'
        },
        {
          id: 'ev322-p2',
          label: 'Check `show ip arp suppression-cache vlan 105` on `LEAF-201` vs `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip arp suppression-cache vlan 105',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show ip arp suppression-cache vlan 105\n' +
            '% Error: ARP suppression is not operationally active (TCAM allocation 0)',
          analysis:
            'Confirms `suppress-arp` is operationally broken on `LEAF-201` due to zero `arp-ether` TCAM carving.'
        },
        {
          id: 'ev322-p3',
          label: 'Inspect `show bgp l2vpn evpn 10.30.100.55` on `LEAF-201`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.30.100.55',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.30.100.55 received cleanly from LEAF-101.',
          analysis:
            'Low-signal detour (+5 min MTTR): BGP EVPN received the Type-2 MAC+IP route, but `LEAF-201` cannot program its local ARP suppression TCAM without `arp-ether`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev322-h1',
          label: '`LEAF-201` has `ARP-ETHER size = 0` in hardware TCAM, preventing `suppress-arp` from programming ARP redirection/reply entries.',
          isCorrect: true,
          feedback:
            'Confirmed: `show hardware access-list tcam region` reports `ARP-ETHER size = 0` and syslog logs `ARP_SUPP_TCAM_ERR`.'
        },
        {
          id: 'ev322-h2',
          label: '`SPINE-01` needs `arp-ether` TCAM carved to forward Type-2 routes.',
          isCorrect: false,
          feedback:
            'Disproved: Spines do not terminate VTEPs or run `suppress-arp`; TCAM carving for `arp-ether` is required strictly on Leafs.'
        },
        {
          id: 'ev322-h3',
          label: 'VLAN 105 is missing `ip forward` on `LEAF-201`.',
          isCorrect: false,
          feedback:
            'Disproved: `ip forward` belongs only on L3VNI SVIs, never on host L2VNI VLANs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev322-a1',
            label: 'Run `hardware access-list tcam region arp-ether 256 double-wide` without checking existing TCAM utilization or scheduling reload.',
            isSafe: false,
            feedback:
              'Incomplete: NX-OS TCAM carving requires freeing 256/512 entries from an unused region if full AND requires a planned switch reload to take effect—while disabling `suppress-arp` restores ARP immediately!'
          },
          {
            id: 'ev322-a2',
            label: 'Temporarily remove `no suppress-arp` on affected VNIs on `LEAF-201` to restore standard BUM ARP resolution immediately without downtime, then carve `arp-ether 256 double-wide` (reclaiming from an unused region if needed), save config, and schedule a graceful maintenance reload before re-enabling `suppress-arp`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores production ARP instantly via `no suppress-arp`, then follows the required NX-OS TCAM carving + reload workflow safely.'
          },
          {
            id: 'ev322-a3',
            label: 'Force `copy running-config startup-config` and reload `LEAF-201` immediately mid-day without draining traffic.',
            isSafe: false,
            feedback:
              'Disruptive: causes an unscheduled single-leaf rack outage when `no suppress-arp` restores service with zero downtime.'
          }
        ],
        preconditions: [
          'Inspect `show hardware access-list tcam region` to verify free TCAM slices exist (or shrink an unused region like `vacl`/`racl` slightly) before carving `arp-ether 256 double-wide`.',
          'Confirm `LEAF-201` BUM flooding (`mcast-group` or `ingress-replication`) works cleanly once `no suppress-arp` is applied.'
        ],
        riskWarning:
          'Disabling `suppress-arp` temporarily allows normal ARP broadcasts across the VNI BUM tree (negligible at low rate); `arp-ether` TCAM carving takes effect ONLY after a switch reload.',
        fixCommands:
          '! Step 1 (immediate zero-outage recovery on LEAF-201):\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 20105\n' +
          '   no suppress-arp\n' +
          'end\n' +
          '! Step 2 (prepare TCAM for scheduled maintenance reload):\n' +
          'configure terminal\n' +
          ' hardware access-list tcam region arp-ether 256 double-wide\n' +
          'end\n' +
          'copy running-config startup-config',
        rollbackCommands:
          'configure terminal\n' +
          ' hardware access-list tcam region arp-ether 0\n' +
          'end',
        verificationOutput:
          '# Simulated evidence (after Step 1 immediate fix):\n' +
          'CLIENT-201# arp -n 10.30.100.55 -> resolved cleanly via BUM ARP\n' +
          '# After scheduled reload:\n' +
          'LEAF-201# show hardware access-list tcam region | include arp-ether\n' +
          '                  ARP-ETHER size =  256',
        preventionSummary:
          'Carve `arp-ether 256 double-wide` (or platform-recommended size) in Day-0 Leaf templates before enabling `suppress-arp` on NX-OS.'
      }
    },
    uk: {
      title: 'Клієнти на Leaf-201 не отримують відповіді ARP для нових ВМ після помилки регіону TCAM ARP-Ether',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після увімкнення `suppress-arp` на 12 нових L2VNI на `LEAF-201` фіксуються таймаути ARP до щойно створених ВМ і помилки у журналі, тоді як інші поди резолвлять ті самі ВМ нормально.',
        reportedTopology:
          '`CLIENT-201` -> `LEAF-201` (Nexus 9300, `suppress-arp` на `L2VNI 20100..20112`) <-> `SPINE-01` <-> `LEAF-101` (`VM-NEW` `10.30.100.55`).',
        initialConstraints:
          'Не перезавантажуйте `LEAF-201` без перевірки розмітки TCAM; спершу відновіть розвʼязання ARP без простою.'
      },
      stage2Probes: [
        {
          id: 'ev322-p1',
          label: 'Перевірити `show hardware access-list tcam region` і журнали `ARP|TCAM|NVE` на `LEAF-201`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на Nexus 9000 `suppress-arp` вимагає ненульового регіону TCAM `arp-ether` (`256 double-wide`). Через `ARP-ETHER size = 0` на `LEAF-201` апаратне придушення ARP не може запрограмувати записи й ламає обробку ARP!'
        },
        {
          id: 'ev322-p2',
          label: 'Перевірити `show ip arp suppression-cache vlan 105` на `LEAF-201`',
          analysis:
            'Підтверджує, що `suppress-arp` операційно не працює на `LEAF-201` через нульову памʼять TCAM `arp-ether`.'
        },
        {
          id: 'ev322-p3',
          label: 'Перевірити `show bgp l2vpn evpn 10.30.100.55` на `LEAF-201`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): BGP EVPN отримав маршрут Type-2 MAC+IP, але `LEAF-201` не може запрограмувати локальний TCAM без `arp-ether`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev322-h1',
          label: 'На `LEAF-201` розмір `ARP-ETHER` у TCAM дорівнює `0`, що не дає `suppress-arp` програмувати перехоплення та відповіді ARP.',
          feedback:
            'Підтверджено: `show hardware access-list tcam region` показує `ARP-ETHER size = 0`, а syslog реєструє `ARP_SUPP_TCAM_ERR`.'
        },
        {
          id: 'ev322-h2',
          label: 'На `SPINE-01` потрібно виділити регіон `arp-ether` TCAM для передачі маршрутів Type-2.',
          feedback:
            'Спростовано: Spine не термінують VTEP і не виконують `suppress-arp`; `arp-ether` потрібен лише на Leaf.'
        },
        {
          id: 'ev322-h3',
          label: 'На VLAN 105 відсутня команда `ip forward` на `LEAF-201`.',
          feedback:
            'Спростовано: `ip forward` використовується лише на SVI L3VNI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev322-a1',
            label: 'Виконати `hardware access-list tcam region arp-ether 256 double-wide` без перевірки вільного місця в TCAM і планування перезавантаження.',
            feedback:
              'Неповно: зміна TCAM у NX-OS може вимагати звільнення слотів і діє лише після перезавантаження, тоді як `no suppress-arp` миттєво відновлює ARP.'
          },
          {
            id: 'ev322-a2',
            label: 'Тимчасово вимкнути `no suppress-arp` на уражених VNI `LEAF-201` для негайного відновлення ARP через BUM, потім виділити `arp-ether 256 double-wide`, зберегти конфігурацію і запланувати перезавантаження у вікно обслуговування перед повторним увімкненням `suppress-arp`.',
            feedback:
              'Затверджене детерміноване виправлення: миттєво повертає роботу ARP без простою та коректно проводить процедуру розмітки TCAM і перезавантаження.'
          },
          {
            id: 'ev322-a3',
            label: 'Негайно перезавантажити `LEAF-201` посеред робочого дня без попереднього дренування.',
            feedback:
              'Руйнівно: спричинить незапланований простій стійки, хоча `no suppress-arp` відновлює сервіс без перерв.'
          }
        ],
        preconditions: [
          'Перевірте вільні блоки TCAM через `show hardware access-list tcam region` перед виділенням `arp-ether 256 double-wide`.',
          'Переконайтеся, що розсилка BUM (`mcast-group` або `ingress-replication`) працює коректно після `no suppress-arp`.'
        ],
        riskWarning:
          'Вимкнення `suppress-arp` тимчасово поверне звичайну трансляцію ARP у дереві BUM; нова розмітка `arp-ether` почне діяти ЛИШЕ після перезавантаження комутатора.',
        preventionSummary:
          'Закладайте `arp-ether 256 double-wide` у базову конфігурацію Day-0 кожного Leaf-комутатора ще до активації `suppress-arp`.'
      }
    },
    pl: {
      title: 'Klienci na Leaf-201 nie mogą rozwiązać ARP dla nowych VM po błędzie regionu TCAM ARP-Ether',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po włączeniu `suppress-arp` na 12 nowych L2VNI na `LEAF-201`, pojawiają się timeouty ARP do świeżo utworzonych VM oraz błędy w logach, podczas gdy inne pody rozwiązują te same VM bez problemu.',
        reportedTopology:
          '`CLIENT-201` -> `LEAF-201` (Nexus 9300, `suppress-arp` na `L2VNI 20100..20112`) <-> `SPINE-01` <-> `LEAF-101` (`VM-NEW` `10.30.100.55`).',
        initialConstraints:
          'Nie restartuj `LEAF-201` bez sprawdzenia przydziału TCAM; najpierw przywróć rozwiązywanie ARP bez przestoju.'
      },
      stage2Probes: [
        {
          id: 'ev322-p1',
          label: 'Sprawdź `show hardware access-list tcam region` i logi `ARP|TCAM|NVE` na `LEAF-201`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na przełącznikach Nexus 9000 `suppress-arp` wymaga niezerowego regionu TCAM `arp-ether` (`256 double-wide`). Ponieważ `ARP-ETHER size = 0` na `LEAF-201`, sprzętowe tłumienie ARP nie może zaprogramować wpisów i blokuje ARP!'
        },
        {
          id: 'ev322-p2',
          label: 'Sprawdź `show ip arp suppression-cache vlan 105` na `LEAF-201`',
          analysis:
            'Potwierdza, że `suppress-arp` nie działa operacyjnie na `LEAF-201` z powodu zerowego przydziału TCAM `arp-ether`.'
        },
        {
          id: 'ev322-p3',
          label: 'Sprawdź `show bgp l2vpn evpn 10.30.100.55` na `LEAF-201`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): BGP EVPN odebrał trasę Type-2 MAC+IP, lecz `LEAF-201` nie zaprogramuje lokalnego TCAM bez `arp-ether`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev322-h1',
          label: '`LEAF-201` ma `ARP-ETHER size = 0` w sprzętowym TCAM, co uniemożliwia `suppress-arp` programowanie wpisów przekierowania i odpowiedzi ARP.',
          feedback:
            'Potwierdzone: `show hardware access-list tcam region` zgłasza `ARP-ETHER size = 0`, a syslog loguje `ARP_SUPP_TCAM_ERR`.'
        },
        {
          id: 'ev322-h2',
          label: '`SPINE-01` wymaga wydzielenia TCAM `arp-ether` do przekazywania tras Type-2.',
          feedback:
            'Obalone: przełączniki Spine nie obsługują VTEP ani `suppress-arp`; region `arp-ether` jest potrzebny wyłącznie na Leafach.'
        },
        {
          id: 'ev322-h3',
          label: 'Na VLAN 105 brakuje `ip forward` na `LEAF-201`.',
          feedback:
            'Obalone: `ip forward` dotyczy wyłącznie SVI L3VNI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev322-a1',
            label: 'Uruchom `hardware access-list tcam region arp-ether 256 double-wide` bez sprawdzania wolnego TCAM i planowania restartu.',
            feedback:
              'Niekompletne: podział TCAM w NX-OS może wymagać zwolnienia miejsca i wchodzi w życie dopiero po restarcie, podczas gdy `no suppress-arp` natychmiast przywraca ARP.'
          },
          {
            id: 'ev322-a2',
            label: 'Tymczasowo usuń `no suppress-arp` z dotkniętych VNI na `LEAF-201` dla natychmiastowego przywrócenia ARP przez BUM, następnie przydziel `arp-ether 256 double-wide`, zapisz konfigurację i zaplanuj kontrolowany restart przed ponownym włączeniem `suppress-arp`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast przywraca ruch ARP bez przestoju i bezpiecznie realizuje wymaganą procedurę przydziału TCAM.'
          },
          {
            id: 'ev322-a3',
            label: 'Zrestartuj natychmiast `LEAF-201` w środku dnia bez odciążenia ruchu.',
            feedback:
              'Destrukcyjne: wywoła nieplanowaną awarię szafy, mimo że `no suppress-arp` przywraca usługę bez przerwy.'
          }
        ],
        preconditions: [
          'Sprawdź dostępność wolnych bloków TCAM w `show hardware access-list tcam region` przed przydzieleniem `arp-ether 256 double-wide`.',
          'Potwierdź poprawne działanie zalewania BUM (`mcast-group` lub `ingress-replication`) po zastosowaniu `no suppress-arp`.'
        ],
        riskWarning:
          'Wyłączenie `suppress-arp` przywróci standardowy ruch broadcast ARP w drzewie BUM; nowy przydział `arp-ether` zacznie działać DOPIERO po restarcie przełącznika.',
        preventionSummary:
          'Definiuj `arp-ether 256 double-wide` w szablonach Day-0 każdego przełącznika Leaf przed aktywacją `suppress-arp`.'
      }
    }
  });

  // 323. BUM & ARP Suppression: PIM mcast-group mismatch on Leaf pair
  addSim({
    id: 'evpn-sim-323',
    topicRef: 'cisco/evpn5d2b-bum-multicast-underlay',
    en: {
      title: 'Broadcast Storms or Total Multicast Discovery Failure Strikes Newly Stretched Cluster VLAN',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A newly stretched pacemaker cluster VLAN (`VLAN 410`, `L2VNI 20410`) between `LEAF-101` and `LEAF-102` fails multicast/broadcast cluster heartbeat discovery completely, even though `LEAF-101` and `LEAF-102` ping each other fine at Layer-3 and known unicast passes.',
        reportedTopology:
          '`CLUSTER-01` -> `LEAF-101` (`VLAN 410`, `L2VNI 20410`) <-> `SPINE-01/02` (PIM ASM Anycast-RP) <-> `LEAF-102` (`VLAN 410`, `L2VNI 20410`) -> `CLUSTER-02`.',
        initialConstraints:
          'Do not switch VLAN 410 to Ingress Replication unless needed; find why underlay multicast BUM fails specifically on VNI `20410`.'
      },
      stage2Probes: [
        {
          id: 'ev323-p1',
          label: 'Compare `show nve vni 20410` and `show ip igmp` / `show ip mroute` on `LEAF-101` and `LEAF-102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve vni 20410\nshow running-config interface nve1 | section 20410',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show nve vni 20410\n' +
            'nve1  20410  239.1.1.41   Up  CP  L2 [410]\n' +
            'LEAF-102# show nve vni 20410\n' +
            'nve1  20410  239.1.1.141  Up  CP  L2 [410]\n' +
            '! LEAF-101 encapsulates VNI 20410 BUM into 239.1.1.41, while LEAF-102 joined 239.1.1.141!',
          analysis:
            'High-signal isolation (+2 min MTTR): Typo in `mcast-group` under `interface nve1 -> member vni 20410`! `LEAF-101` transmits/receives VNI `20410` BUM traffic on `239.1.1.41`, while `LEAF-102` subscribed to `239.1.1.141`—so neither Leaf ever receives the other’s BUM packets.'
        },
        {
          id: 'ev323-p2',
          label: 'Inspect `show ip mroute` for `239.1.1.41` and `239.1.1.141` on `SPINE-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip mroute 239.1.1.41\nshow ip mroute 239.1.1.141',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-01# show ip mroute 239.1.1.41\n' +
            '(10.255.1.1, 239.1.1.41), OIL: Eth1/1 (LEAF-101 only!)\n' +
            'SPINE-01# show ip mroute 239.1.1.141\n' +
            '(10.255.1.2, 239.1.1.141), OIL: Eth1/2 (LEAF-102 only!)',
          analysis:
            'Confirms PIM ASM is completely healthy on the Spines; `LEAF-101` and `LEAF-102` are simply transmitting on two separate multicast groups.'
        },
        {
          id: 'ev323-p3',
          label: 'Check `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.2  Up  CP  03:20:00',
          analysis:
            'Low-signal detour (+5 min MTTR): NVE peer state is Up via Type-2 routes and other VNIs, hiding the per-VNI `mcast-group` mismatch on `20410`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev323-h1',
          label: '`LEAF-101` (`239.1.1.41`) and `LEAF-102` (`239.1.1.141`) have mismatched `mcast-group` addresses on `member vni 20410`, splitting the BUM multicast tree.',
          isCorrect: true,
          feedback:
            'Confirmed: `show nve vni 20410` shows `239.1.1.41` on `LEAF-101` and `239.1.1.141` on `LEAF-102`.'
        },
        {
          id: 'ev323-h2',
          label: 'PIM Anycast-RP failed to synchronize `(S,G)` state between `SPINE-01` and `SPINE-02`.',
          isCorrect: false,
          feedback:
            'Disproved: `SPINE-01` holds both `(S,G)` entries cleanly, each with only one Leaf in its OIL due to different group IPs.'
        },
        {
          id: 'ev323-h3',
          label: 'VLAN 410 lacks `vn-segment 20410` on `LEAF-102`.',
          isCorrect: false,
          feedback:
            'Disproved: `show nve vni 20410` on `LEAF-102` explicitly lists `L2 [410]`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev323-a1',
            label: 'Configure a second `mcast-group` simultaneously under `member vni 20410` on `LEAF-102`.',
            isSafe: false,
            feedback:
              'Invalid NX-OS configuration: each L2VNI maps to a single underlay `mcast-group`.'
          },
          {
            id: 'ev323-a2',
            label: 'Verify the canonical IPAM `mcast-group` for VNI `20410` (`239.1.1.41`), update `LEAF-102` `interface nve1 -> member vni 20410` to `mcast-group 239.1.1.41`, and confirm cluster multicast/ARP discovery succeeds.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns both Leafs onto the same underlay multicast group `239.1.1.41` so BUM traffic merges onto one shared tree.'
          },
          {
            id: 'ev323-a3',
            label: 'Disable PIM on `LEAF-102` uplink so it forces multicast through `SPINE-02`.',
            isSafe: false,
            feedback:
              'Destructive: breaks all other multicast-backed L2VNIs on `LEAF-102` without fixing the group typo.'
          }
        ],
        preconditions: [
          'Check any other Leafs hosting VNI `20410` to confirm `239.1.1.41` is the canonical fabric group.',
          'Confirm `239.1.1.41` falls within the `ip pim rp-address ... group-list` range on Spines.'
        ],
        riskWarning:
          'Changing `mcast-group` under `member vni 20410` briefly leaves the wrong group `239.1.1.141` and joins `239.1.1.41` on `LEAF-102`.',
        fixCommands:
          '! On LEAF-102:\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 20410\n' +
          '   mcast-group 239.1.1.41\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 20410\n' +
          '   mcast-group 239.1.1.141\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-102# show nve vni 20410\n' +
          'nve1  20410  239.1.1.41   Up  CP  L2 [410]\n' +
          'SPINE-01# show ip mroute 239.1.1.41\n' +
          '  Outgoing interface list: Eth1/1 (LEAF-101), Eth1/2 (LEAF-102)',
        preventionSummary:
          'Derive `mcast-group` addresses deterministically from VNI IDs in automation/IPAM and verify exact `show nve vni <vni>` group parity across all Leafs.'
      }
    },
    uk: {
      title: 'У щойно розтягнутому кластерному VLAN повністю не працює широкомовне та мультикаст-виявлення вузлів',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'У щойно розтягнутому VLAN кластера Pacemaker (`VLAN 410`, `L2VNI 20410`) між `LEAF-101` і `LEAF-102` повністю не проходять широкомовні/мультикаст пакети виявлення, хоча L3 між комутаторами та відомий юнікаст працюють.',
        reportedTopology:
          '`CLUSTER-01` -> `LEAF-101` (`VLAN 410`, `L2VNI 20410`) <-> `SPINE-01/02` (PIM ASM Anycast-RP) <-> `LEAF-102` (`VLAN 410`, `L2VNI 20410`) -> `CLUSTER-02`.',
        initialConstraints:
          'Не переводьте VLAN 410 на Ingress Replication без потреби; зʼясуйте, чому мультикаст BUM в underlay не працює саме на VNI `20410`.'
      },
      stage2Probes: [
        {
          id: 'ev323-p1',
          label: 'Порівняти `show nve vni 20410` і конфігурацію `interface nve1` на `LEAF-101` та `LEAF-102`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): одруківка у `mcast-group` під `interface nve1 -> member vni 20410`! `LEAF-101` працює в групі `239.1.1.41`, тоді як `LEAF-102` підписався на `239.1.1.141` — тож жоден Leaf не отримує BUM від іншого.'
        },
        {
          id: 'ev323-p2',
          label: 'Перевірити `show ip mroute` для `239.1.1.41` та `239.1.1.141` на `SPINE-01`',
          analysis:
            'Підтверджує, що PIM ASM на Spine повністю справний; `LEAF-101` і `LEAF-102` просто використовують дві різні мультикаст-групи.'
        },
        {
          id: 'ev323-p3',
          label: 'Перевірити `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): NVE peer у стані Up завдяки Type-2 та іншим VNI, що приховує розбіжність `mcast-group` на `20410`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev323-h1',
          label: '`LEAF-101` (`239.1.1.41`) та `LEAF-102` (`239.1.1.141`) мають різні адреси `mcast-group` для `member vni 20410`, що розриває дерево BUM.',
          feedback:
            'Підтверджено: `show nve vni 20410` показує `239.1.1.41` на `LEAF-101` проти `239.1.1.141` на `LEAF-102`.'
        },
        {
          id: 'ev323-h2',
          label: 'PIM Anycast-RP не синхронізує `(S,G)` між `SPINE-01` і `SPINE-02`.',
          feedback:
            'Спростовано: `SPINE-01` бачить обидва `(S,G)`, але в кожному лише один Leaf через різні IP груп.'
        },
        {
          id: 'ev323-h3',
          label: 'У VLAN 410 відсутній `vn-segment 20410` на `LEAF-102`.',
          feedback:
            'Спростовано: `show nve vni 20410` на `LEAF-102` явно показує `L2 [410]`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev323-a1',
            label: 'Додати другу `mcast-group` одночасно під `member vni 20410` на `LEAF-102`.',
            feedback:
              'Неприпустима конфігурація NX-OS: один L2VNI може мати лише одну `mcast-group`.'
          },
          {
            id: 'ev323-a2',
            label: 'Звірити еталонну `mcast-group` для VNI `20410` (`239.1.1.41`), змінити її на `LEAF-102` у `interface nve1 -> member vni 20410` на `239.1.1.41` і перевірити виявлення кластера.',
            feedback:
              'Затверджене детерміноване виправлення: обʼєднує обидва Leaf на одній мультикаст-групі `239.1.1.41`.'
          },
          {
            id: 'ev323-a3',
            label: 'Вимкнути PIM на аплінку `LEAF-102`, щоб змусити трафік іти через `SPINE-02`.',
            feedback:
              'Руйнівно: зламає всі інші L2VNI з мультикастом на `LEAF-102` і не виправить одруківку групи.'
          }
        ],
        preconditions: [
          'Перевірте інші Leaf із VNI `20410`, щоб переконатися, що стандартна група — `239.1.1.41`.',
          'Переконайтеся, що `239.1.1.41` входить до діапазону RP на Spine.'
        ],
        riskWarning:
          'Зміна `mcast-group` на `member vni 20410` короткочасно відпише `LEAF-102` від `239.1.1.141` і підпише на `239.1.1.41`.',
        preventionSummary:
          'Обчислюйте адреси `mcast-group` детерміновано з номера VNI в автоматизації та перевіряйте єдність `show nve vni <vni>` на всіх Leaf.'
      }
    },
    pl: {
      title: 'W nowo rozciągniętym klastrze VLAN całkowicie zawodzi odkrywanie broadcast/multicast między węzłami',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'W nowo rozciągniętym VLAN-ie klastra Pacemaker (`VLAN 410`, `L2VNI 20410`) między `LEAF-101` a `LEAF-102` całkowicie nie działa odkrywanie broadcast/multicast, mimo że L3 między przełącznikami oraz znany unicast działają bez zarzutu.',
        reportedTopology:
          '`CLUSTER-01` -> `LEAF-101` (`VLAN 410`, `L2VNI 20410`) <-> `SPINE-01/02` (PIM ASM Anycast-RP) <-> `LEAF-102` (`VLAN 410`, `L2VNI 20410`) -> `CLUSTER-02`.',
        initialConstraints:
          'Nie przełączaj VLAN 410 na Ingress Replication bez potrzeby; znajdź przyczynę awarii multicastu BUM dokładnie dla VNI `20410`.'
      },
      stage2Probes: [
        {
          id: 'ev323-p1',
          label: 'Porównaj `show nve vni 20410` oraz konfigurację `interface nve1` na `LEAF-101` i `LEAF-102`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): literówka w `mcast-group` pod `interface nve1 -> member vni 20410`! `LEAF-101` nadaje i odbiera ruch BUM VNI `20410` na `239.1.1.41`, natomiast `LEAF-102` dołączył do `239.1.1.141` — więc żaden Leaf nie widzi pakietów BUM drugiego.'
        },
        {
          id: 'ev323-p2',
          label: 'Sprawdź `show ip mroute` dla `239.1.1.41` i `239.1.1.141` na `SPINE-01`',
          analysis:
            'Potwierdza pełną sprawność PIM ASM na Spine; `LEAF-101` i `LEAF-102` po prostu działają na dwóch różnych grupach multicastowych.'
        },
        {
          id: 'ev323-p3',
          label: 'Sprawdź `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): relacja NVE peer ma stan Up dzięki trasom Type-2 i innym VNI, co maskuje niezgodność `mcast-group` dla `20410`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev323-h1',
          label: '`LEAF-101` (`239.1.1.41`) i `LEAF-102` (`239.1.1.141`) mają niezgodne adresy `mcast-group` dla `member vni 20410`, rozdzielając drzewo multicastowe BUM.',
          feedback:
            'Potwierdzone: `show nve vni 20410` wskazuje `239.1.1.41` na `LEAF-101` wobec `239.1.1.141` na `LEAF-102`.'
        },
        {
          id: 'ev323-h2',
          label: 'PIM Anycast-RP nie zsynchronizował stanu `(S,G)` między `SPINE-01` a `SPINE-02`.',
          feedback:
            'Obalone: `SPINE-01` ma oba wpisy `(S,G)`, każdy z jednym Leafem na liście OIL przez różne adresy grup.'
        },
        {
          id: 'ev323-h3',
          label: 'Na `LEAF-102` brakuje `vn-segment 20410` w VLAN 410.',
          feedback:
            'Obalone: `show nve vni 20410` na `LEAF-102` wyraźnie wskazuje `L2 [410]`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev323-a1',
            label: 'Dodaj drugą `mcast-group` jednocześnie pod `member vni 20410` na `LEAF-102`.',
            feedback:
              'Błędna konfiguracja NX-OS: pojedyncze L2VNI mapuje się tylko na jedną grupę `mcast-group`.'
          },
          {
            id: 'ev323-a2',
            label: 'Potwierdź właściwą grupę z IPAM (`239.1.1.41`), popraw `mcast-group 239.1.1.41` pod `interface nve1 -> member vni 20410` na `LEAF-102` i zweryfikuj odkrywanie klastra.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: łączy oba Leafy we wspólnej grupie multicastowej `239.1.1.41` dla ruchu BUM.'
          },
          {
            id: 'ev323-a3',
            label: 'Wyłącz PIM na uplinku `LEAF-102`, aby wymusić ruch multicast przez `SPINE-02`.',
            feedback:
              'Destrukcyjne: zepsuje pozostałe L2VNI używające multicastu na `LEAF-102` bez usunięcia literówki.'
          }
        ],
        preconditions: [
          'Sprawdź pozostałe Leafy obsługujące VNI `20410`, aby potwierdzić standardowy adres `239.1.1.41`.',
          'Potwierdź, że `239.1.1.41` mieści się w zakresie RP skonfigurowanym na Spine.'
        ],
        riskWarning:
          'Zmiana `mcast-group` pod `member vni 20410` na chwilę opuści grupę `239.1.1.141` i dołączy do `239.1.1.41` na `LEAF-102`.',
        preventionSummary:
          'Wyliczaj adresy `mcast-group` deterministycznie z ID VNI w automatyzacji i sprawdzaj spójność `show nve vni <vni>` na wszystkich Leafach.'
      }
    }
  });

  // 324. BUM & ARP Suppression: Unknown unicast drop / stale ARP glean
  addSim({
    id: 'evpn-sim-324',
    topicRef: 'cisco/evpn5d2b-bum-unknown-unicast-policies',
    en: {
      title: 'Unidirectional Sensor Appliances Drop Inbound Polls After 5 Minutes Until They Transmit a Packet',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Industrial PLC monitoring sensors in VLAN 350 (`10.35.0.0/24`) on `LEAF-104` only respond to TCP probes; they never initiate traffic. Five minutes after reboot, `LEAF-101` cannot reach any sensor even though local `Vlan350` ARP on `LEAF-104` has not aged out yet.',
        reportedTopology:
          '`MONITOR-01` -> `LEAF-101` (`L2VNI 20350`, VLAN 350) <-> `SPINE-01` <-> `LEAF-104` (`L2VNI 20350`, `unknown-unicast` policy / `MAC aging 300s`).',
        initialConstraints:
          'Do not reconfigure PLC sensor firmware; adjust fabric unknown-unicast / MAC-ARP lifecycle handling cleanly.'
      },
      stage2Probes: [
        {
          id: 'ev324-p1',
          label: 'Inspect `show mac address-table vlan 350`, `show ip arp`, and `show nve vni 20350` unknown-unicast flood policy on `LEAF-104`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show mac address-table aging-time\nshow running-config interface nve1 | section 20350\nshow running-config vlan 350',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-104# show mac address-table aging-time\n' +
            'Vlan 350: 300 seconds  ! MAC ages out in 5 minutes!\n' +
            'LEAF-104# show running-config interface nve1 | section 20350\n' +
            '  member vni 20350\n' +
            '    suppress-arp\n' +
            '    ! unknown-unicast suppression / storm-control or flood-suppression active\n' +
            'LEAF-104# show running-config | include unknown-unicast\n' +
            '  ! hardware unknown-unicast flood-suppression enabled on Vlan350',
          analysis:
            'High-signal isolation (+2 min MTTR): When the quiet PLC sensor’s MAC ages out at `300s` on `LEAF-104`, `LEAF-104` withdraws the Type-2 MAC route. Because `unknown-unicast flood-suppression` (or L2 unknown-unicast drop policy) is active and ARP has not yet triggered a glean/refresh probe (or `suppress-arp` answers ARP at `LEAF-101` while `LEAF-104` drops unknown-unicast L2 frames to the aged-out MAC!), inbound frames from `MONITOR-01` drop silently at `LEAF-104`.'
        },
        {
          id: 'ev324-p2',
          label: 'Compare `show ip arp vrf OT 10.35.0.41` vs `show mac address-table address 0050.56dd.3541` on `LEAF-104`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip arp vrf OT 10.35.0.41\nshow mac address-table address 0050.56dd.3541',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-104# show ip arp vrf OT 10.35.0.41\n' +
            '10.35.0.41  00:12:10  0050.56dd.3541  Vlan350  ! ARP exists, MAC table entry empty!',
          analysis:
            'Confirms the classic ARP-present / MAC-aged-out split: `10.35.0.41` still exists in ARP (so `suppress-arp` / control-plane believes it is known), yet the L2 MAC entry expired at `300s` and unknown-unicast flood suppression drops frames instead of flooding locally.'
        },
        {
          id: 'ev324-p3',
          label: 'Run `show bgp l2vpn evpn 10.35.0.41` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.35.0.41',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.35.0.41\n' +
            '! Withdrawn when LEAF-104 MAC aged out, or stale ARP cache on MONITOR-01 triggers unknown-unicast.',
          analysis:
            'Low-signal detour (+5 min MTTR): The BGP withdrawal is driven by `LEAF-104`’s 300s MAC aging + unknown-unicast drop policy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev324-h1',
          label: '`LEAF-104` ages out quiet PLC MACs at `300s` (faster than `1500s` ARP timeout) while unknown-unicast flood suppression drops inbound frames instead of flooding to wake the sensor.',
          isCorrect: true,
          feedback:
            'Confirmed: ARP `10.35.0.41` is present while its MAC expired at `300s`, and unknown-unicast flood suppression drops inbound traffic.'
        },
        {
          id: 'ev324-h2',
          label: 'PIM `mcast-group` is misconfigured on VNI 20350.',
          isCorrect: false,
          feedback:
            'Disproved: sensors connect fine for the first 5 minutes after boot/transmission and fail strictly after the 300s MAC age-out.'
        },
        {
          id: 'ev324-h3',
          label: '`MONITOR-01` sends packets with an invalid `anycast-gateway-mac`.',
          isCorrect: false,
          feedback:
            'Disproved: `MONITOR-01` and the sensor are in the same VLAN 350 (`10.35.0.0/24`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev324-a1',
            label: 'Lower `ip arp timeout` on `Vlan350` to 60 seconds without changing MAC aging.',
            isSafe: false,
            feedback:
              'Worsens churn: expires Type-2 MAC+IP every minute for silent sensors instead of keeping MAC aligned above ARP refresh.'
          },
          {
            id: 'ev324-a2',
            label: 'Set `mac address-table aging-time 1800` (> `ip arp timeout 1500`) across the fabric, remove aggressive `unknown-unicast` drop/flood-suppression on `Vlan350` so quiet receivers can still be reached if MAC ever ages, and confirm `MONITOR-01` maintains continuous polling past 30 minutes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: keeps MAC entries alive past ARP refresh and restores safe unknown-unicast delivery for unidirectional industrial sensors.'
          },
          {
            id: 'ev324-a3',
            label: 'Disable `interface nve1` on `LEAF-104` to force local switching only.',
            isSafe: false,
            feedback:
              'Destructive: isolates every VNI on `LEAF-104` from the entire data center.'
          }
        ],
        preconditions: [
          'Verify `ip arp timeout` on `Vlan350` is <= `1500` seconds (smaller than `mac address-table aging-time 1800`).',
          'Check storm-control broadcast/unknown-unicast thresholds on `Eth1/1-48` so allowing unknown unicast remains protected against loops.'
        ],
        riskWarning:
          'Allowing unknown-unicast flooding on `Vlan350` should be paired with sensible edge storm-control (`broadcast`/`unknown-unicast` rate limits) in manufacturing zones.',
        fixCommands:
          '! On LEAF-101 and LEAF-104:\n' +
          'configure terminal\n' +
          ' mac address-table aging-time 1800\n' +
          ' no hardware unknown-unicast flood-suppression vlan 350\n' +
          ' interface Vlan350\n' +
          '  ip arp timeout 1500\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' mac address-table aging-time 300\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-104# show mac address-table address 0050.56dd.3541\n' +
          '350  0050.56dd.3541  dynamic  Eth1/12 (remains active past 1800s via ARP refresh)',
        preventionSummary:
          'Never enable unknown-unicast drop policies on VLANs hosting silent/unidirectional sensors, and keep `mac address-table aging-time` > `ip arp timeout`.'
      }
    },
    uk: {
      title: 'Односпрямовані сенсори втрачають звʼязок із системою опитування через 5 хвилин доки самі не надішлють пакет',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Промислові сенсори ПЛК у VLAN 350 (`10.35.0.0/24`) на `LEAF-104` лише відповідають на TCP-запити й самі не ініціюють трафік. Через 5 хвилин після перезавантаження `LEAF-101` втрачає до них доступ, хоча локальний ARP у `Vlan350` на `LEAF-104` ще не застарів.',
        reportedTopology:
          '`MONITOR-01` -> `LEAF-101` (`L2VNI 20350`, VLAN 350) <-> `SPINE-01` <-> `LEAF-104` (`L2VNI 20350`, політика `unknown-unicast` / старіння MAC `300s`).',
        initialConstraints:
          'Не змінюйте прошивку сенсорів ПЛК; налаштуйте обробку unknown-unicast і життєвого циклу MAC/ARP у фабриці.'
      },
      stage2Probes: [
        {
          id: 'ev324-p1',
          label: 'Перевірити `show mac address-table aging-time`, `suppress-arp` та політику `unknown-unicast` для `Vlan350` на `LEAF-104`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): коли MAC тихого сенсора застаріває через `300s` на `LEAF-104`, комутатор відкликає Type-2 MAC. Оскільки ввімкнено блокування/придушення `unknown-unicast`, вхідні кадри від `MONITOR-01` тихо відкидаються замість локального флудингу.'
        },
        {
          id: 'ev324-p2',
          label: 'Порівняти `show ip arp vrf OT 10.35.0.41` і `show mac address-table` на `LEAF-104`',
          analysis:
            'Підтверджує розсинхронізацію: ARP `10.35.0.41` ще активний, тоді як запис MAC зник на `300s`.'
        },
        {
          id: 'ev324-p3',
          label: 'Виконати `show bgp l2vpn evpn 10.35.0.41` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): відкликання в BGP спричинене 300-секундним старінням MAC і політикою відкидання unknown-unicast на `LEAF-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev324-h1',
          label: '`LEAF-104` видаляє MAC тихих сенсорів за `300s` (раніше за `1500s` ARP), а придушення unknown-unicast відкидає вхідні пакети замість розбудження сенсора.',
          feedback:
            'Підтверджено: ARP `10.35.0.41` існує, поки MAC зник через `300s`, а політика unknown-unicast блокує вхідний трафік.'
        },
        {
          id: 'ev324-h2',
          label: 'На VNI 20350 неправильно налаштована PIM `mcast-group`.',
          feedback:
            'Спростовано: сенсори нормально працюють перші 5 хвилин і падають рівно після старіння MAC на `300s`.'
        },
        {
          id: 'ev324-h3',
          label: '`MONITOR-01` надсилає пакети на неправильний `anycast-gateway-mac`.',
          feedback:
            'Спростовано: `MONITOR-01` і сенсор знаходяться в одному VLAN 350 (`10.35.0.0/24`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev324-a1',
            label: 'Зменшити `ip arp timeout` на `Vlan350` до 60 секунд без зміни таймера MAC.',
            feedback:
              'Погіршує ситуацію: відкликатиме Type-2 MAC+IP щохвилини замість утримання MAC довше за ARP.'
          },
          {
            id: 'ev324-a2',
            label: 'Встановити `mac address-table aging-time 1800` (> `ip arp timeout 1500`) і зняти блокування `unknown-unicast` на `Vlan350`, перевіривши стабільне опитування понад 30 хвилин.',
            feedback:
              'Затверджене детерміноване виправлення: утримує MAC-записи довше за оновлення ARP і дозволяє доставку до тихих промислових сенсорів.'
          },
          {
            id: 'ev324-a3',
            label: 'Вимкнути `interface nve1` на `LEAF-104` для переходу на локальну комутацію.',
            feedback:
              'Руйнівне рішення: ізолює всі VNI на `LEAF-104` від усього ЦОД.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `ip arp timeout` на `Vlan350` не перевищує `1500` секунд.',
          'Перевірте наявність `storm-control` на портах доступу перед зняттям блокування unknown-unicast.'
        ],
        riskWarning:
          'Дозвіл unknown-unicast на `Vlan350` варто поєднувати з помірним `storm-control` на периферійних портах виробничої зони.',
        preventionSummary:
          'Не вмикайте скидання unknown-unicast у VLAN з мовчазними сенсорами й тримайте `mac address-table aging-time` > `ip arp timeout`.'
      }
    },
    pl: {
      title: 'Jednokierunkowe czujniki tracą łączność z serwerem odpytującym po 5 minutach, dopóki same nie nadadzą pakietu',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Przemysłowe czujniki PLC w VLAN 350 (`10.35.0.0/24`) na `LEAF-104` odpowiadają wyłącznie na zapytania TCP i nigdy nie inicjują ruchu. Po 5 minutach od restartu `LEAF-101` traci do nich dostęp, mimo że lokalny ARP w `Vlan350` na `LEAF-104` jeszcze nie wygasł.',
        reportedTopology:
          '`MONITOR-01` -> `LEAF-101` (`L2VNI 20350`, VLAN 350) <-> `SPINE-01` <-> `LEAF-104` (`L2VNI 20350`, polityka `unknown-unicast` / wygasanie MAC `300s`).',
        initialConstraints:
          'Nie zmieniaj firmware czujników PLC; dostosuj obsługę unknown-unicast i cyklu życia MAC/ARP w sieci fabric.'
      },
      stage2Probes: [
        {
          id: 'ev324-p1',
          label: 'Sprawdź `show mac address-table aging-time`, `suppress-arp` i politykę `unknown-unicast` dla `Vlan350` na `LEAF-104`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): gdy MAC cichego czujnika wygasa po `300s` na `LEAF-104`, przełącznik wycofuje trasę Type-2 MAC. Ponieważ aktywne jest blokowanie/tłumienie `unknown-unicast`, przychodzące ramki z `MONITOR-01` są cicho odrzucane zamiast lokalnego zalewania.'
        },
        {
          id: 'ev324-p2',
          label: 'Porównaj `show ip arp vrf OT 10.35.0.41` z `show mac address-table` na `LEAF-104`',
          analysis:
            'Potwierdza rozjazd: wpis ARP `10.35.0.41` nadal istnieje, ale wpis MAC wygasł po `300s`.'
        },
        {
          id: 'ev324-p3',
          label: 'Sprawdź `show bgp l2vpn evpn 10.35.0.41` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): wycofanie w BGP wynika z 300-sekundowego wygasania MAC i odrzucania unknown-unicast na `LEAF-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev324-h1',
          label: '`LEAF-104` usuwa MAC cichych czujników po `300s` (szybciej niż `1500s` ARP), a tłumienie unknown-unicast odrzuca przychodzące ramki zamiast wzbudzić czujnik.',
          feedback:
            'Potwierdzone: ARP `10.35.0.41` pozostaje aktywny, gdy MAC wygasa po `300s`, a polityka unknown-unicast blokuje ruch przychodzący.'
        },
        {
          id: 'ev324-h2',
          label: 'Na VNI 20350 błędnie skonfigurowano PIM `mcast-group`.',
          feedback:
            'Obalone: czujniki działają poprawnie przez pierwsze 5 minut i odpadają dokładnie po wygaśnięciu MAC (`300s`).'
        },
        {
          id: 'ev324-h3',
          label: '`MONITOR-01` wysyła pakiety na błędny `anycast-gateway-mac`.',
          feedback:
            'Obalone: `MONITOR-01` i czujnik znajdują się w tym samym VLAN 350 (`10.35.0.0/24`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev324-a1',
            label: 'Obniż `ip arp timeout` na `Vlan350` do 60 sekund bez zmiany czasu starzenia MAC.',
            feedback:
              'Pogarsza niestabilność: wycofuje Type-2 MAC+IP co minutę zamiast utrzymać MAC dłużej niż odświeżanie ARP.'
          },
          {
            id: 'ev324-a2',
            label: 'Ustaw `mac address-table aging-time 1800` (> `ip arp timeout 1500`) i usuń blokadę `unknown-unicast` na `Vlan350`, potwierdzając stabilne odpytywanie powyżej 30 minut.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje wpisy MAC dłużej niż cykl ARP i przywraca dostarczanie ramek do cichych czujników.'
          },
          {
            id: 'ev324-a3',
            label: 'Wyłącz `interface nve1` na `LEAF-104`, wymuszając wyłącznie ruch lokalny.',
            feedback:
              'Destrukcyjne: odetnie wszystkie VNI na `LEAF-104` od reszty centrum danych.'
          }
        ],
        preconditions: [
          'Potwierdź, że `ip arp timeout` na `Vlan350` wynosi <= `1500` sekund.',
          'Sprawdź progi `storm-control` na portach dostępowych przed zezwoleniem na unknown-unicast.'
        ],
        riskWarning:
          'Zezwolenie na unknown-unicast na `Vlan350` powinno być połączone z ochroną `storm-control` na portach brzegowych strefy produkcyjnej.',
        preventionSummary:
          'Nie włączaj odrzucania unknown-unicast w sieciach VLAN z cichymi czujnikami i utrzymuj `mac address-table aging-time` > `ip arp timeout`.'
      }
    }
  });

  // 325. Endpoint Mobility: ESXi vMotion duplicate MAC freeze
  addSim({
    id: 'evpn-sim-325',
    topicRef: 'cisco/evpn5d2b-bum-duplicate-detection',
    en: {
      title: 'Repeated DRS VM Migrations Trigger Permanent Reachability Lockout on One Host',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After VMware DRS aggressively ping-ponged a high-CPU VM (`0050.56ab.7701`, `10.50.14.80`) five times in two minutes between `LEAF-101` and `LEAF-102`, the VM suddenly lost all fabric connectivity even after DRS pinned it on `LEAF-102`.',
        reportedTopology:
          '`VM-APP-80` (`0050.56ab.7701`, `10.50.14.80`, VLAN 140) ping-ponged between `LEAF-101` (`Eth1/5`) and `LEAF-102` (`Eth1/9`) <-> `SPINE-01`.',
        initialConstraints:
          'Do not delete `VLAN 140` or reboot `LEAF-101`/`LEAF-102`; inspect EVPN mobility state and restore traffic safely.'
      },
      stage2Probes: [
        {
          id: 'ev325-p1',
          label: 'Inspect `show l2route evpn mac-ip all`, `show system internal l2fm l2dbg macdb`, and syslog duplicate-MAC alerts on `LEAF-101` & `LEAF-102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show l2route evpn mac all | include 0050.56ab.7701\nshow logging last 20 | include DUP|DUPLICATE|MAC_MOVE',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-102# show l2route evpn mac all | include 0050.56ab.7701\n' +
            '20140  0050.56ab.7701  Local  Eth1/9   Duplicate (Frozen)  ! Locked by EVPN duplicate-MAC detection!\n' +
            'LEAF-102# show logging last 20 | include DUP|MAC_MOVE\n' +
            '%L2RIB-4-EVPN_DUP_MAC: Duplicate MAC 0050.56ab.7701 detected in topo 20140 (5 moves in 180s), frozen permanently',
          analysis:
            'High-signal isolation (+2 min MTTR): NX-OS EVPN duplicate-MAC detection (`default: 5 moves in 180 seconds`) triggered when DRS migrated `0050.56ab.7701` 5 times within 180s! After the 5th move (or auto-recovery exhaustion), `L2RIB` froze the MAC as `Duplicate` permanently, halting Type-2 updates.'
        },
        {
          id: 'ev325-p2',
          label: 'Check `evpn` duplicate-MAC detection / recovery timers in `show running-config` on `LEAF-102`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config | section "mac-dup|l2route"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-102# show running-config | section l2route\n' +
            '! Default: l2route evpn mac-dup-detection retry-count 5 move-interval 180 (freeze after max retries)',
          analysis:
            'Confirms default `5 moves in 180s` threshold was breached by rapid DRS vMotion oscillation.'
        },
        {
          id: 'ev325-p3',
          label: 'Run `show nve peers` on `LEAF-102`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.1  Up  CP',
          analysis:
            'Low-signal detour (+5 min MTTR): NVE peering is healthy; the lockout is specifically a per-MAC `L2RIB` duplicate-MAC freeze.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev325-h1',
          label: 'Rapid VMware DRS migrations (5 moves within 180s) tripped EVPN duplicate-MAC detection on `LEAF-102`, freezing `0050.56ab.7701` in `L2RIB` and halting remote Type-2 updates.',
          isCorrect: true,
          feedback:
            'Confirmed: `show l2route evpn mac all` flags `0050.56ab.7701` as `Duplicate (Frozen)` and syslog records `EVPN_DUP_MAC` (5 moves in 180s).'
        },
        {
          id: 'ev325-h2',
          label: '`LEAF-101` has a static MAC address configured for `0050.56ab.7701`.',
          isCorrect: false,
          feedback:
            'Disproved: the MAC moved 5 times dynamically before freezing via `EVPN_DUP_MAC`.'
        },
        {
          id: 'ev325-h3',
          label: '`LEAF-102` has a mismatched `anycast-gateway-mac`.',
          isCorrect: false,
          feedback:
            'Disproved: `0050.56ab.7701` is explicitly frozen in `L2RIB` duplicate-MAC protection.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev325-a1',
            label: 'Disable EVPN duplicate-MAC detection (`no l2route evpn mac-dup-detection`) permanently across all Leafs.',
            isSafe: false,
            feedback:
              'Dangerous: removes fabric-wide protection against real L2 loops or rogue duplicate VM clones, risking control-plane BGP CPU meltdown.'
          },
          {
            id: 'ev325-a2',
            label: 'Verify the VM is running exclusively on `LEAF-102` (not cloned/dual-active on `LEAF-101`), clear the frozen duplicate-MAC state (`clear l2route evpn mac evi 20140 mac 0050.56ab.7701` / `clear mac address-table`), verify Type-2 re-advertises cleanly, and tune VMware DRS anti-thrash / migration thresholds.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: confirms no genuine duplicate VM exists, unfreezes the `L2RIB` MAC entry cleanly, and prevents future DRS vMotion thrashing.'
          },
          {
            id: 'ev325-a3',
            label: 'Convert `0050.56ab.7701` to a static MAC entry on both `LEAF-101` and `LEAF-102`.',
            isSafe: false,
            feedback:
              'Breaks future vMotion mobility completely and creates conflicting sticky Type-2 advertisements.'
          }
        ],
        preconditions: [
          'Confirm via vCenter/ESXi that `VM-APP-80` is powered on at ONE host (`LEAF-102` `Eth1/9`) only and not active on `LEAF-101`.',
          'Check `show l2route evpn mac all` on BOTH `LEAF-101` and `LEAF-102` so neither holds a frozen stale state.'
        ],
        riskWarning:
          'Clearing frozen duplicate-MAC state without first confirming only one live endpoint exists will immediately re-trigger `EVPN_DUP_MAC` freeze or cause L2 loop storms.',
        fixCommands:
          '! After confirming VM-APP-80 is single-homed on LEAF-102:\n' +
          'clear l2route evpn mac evi 20140 mac 0050.56ab.7701\n' +
          'clear mac address-table dynamic address 0050.56ab.7701 vlan 140\n' +
          '! Optional: tune NX-OS duplicate-detection auto-recovery window if DRS bursts occur:\n' +
          'configure terminal\n' +
          ' l2route evpn mac-dup-detection retry-count 5 move-interval 60\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' l2route evpn mac-dup-detection retry-count 5 move-interval 180\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-102# show l2route evpn mac all | include 0050.56ab.7701\n' +
          '20140  0050.56ab.7701  Local  Eth1/9   -  (Active, Seq:6)',
        preventionSummary:
          'Tune VMware DRS migration sensitivity so a single VM never ping-pongs >=5 times in 180s, and treat `EVPN_DUP_MAC` alerts as a dual-check for real L2 loops vs aggressive vMotion.'
      }
    },
    uk: {
      title: 'Часті міграції ВМ через DRS призводять до постійного блокування доступності на одному хості',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після того як VMware DRS пʼять разів за дві хвилини перемістив навантажену ВМ (`0050.56ab.7701`, `10.50.14.80`) між `LEAF-101` і `LEAF-102`, ВМ раптово втратила звʼязок із фабрикою навіть після закріплення на `LEAF-102`.',
        reportedTopology:
          '`VM-APP-80` (`0050.56ab.7701`, `10.50.14.80`, VLAN 140) мігрувала туди-сюди між `LEAF-101` (`Eth1/5`) і `LEAF-102` (`Eth1/9`) <-> `SPINE-01`.',
        initialConstraints:
          'Не видаляйте `VLAN 140` і не перезавантажуйте `LEAF-101`/`LEAF-102`; перевірте стан мобільності EVPN і безпечно відновіть трафік.'
      },
      stage2Probes: [
        {
          id: 'ev325-p1',
          label: 'Перевірити `show l2route evpn mac all` і журнали `DUP|MAC_MOVE` на `LEAF-101` та `LEAF-102`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): спрацював захист NX-OS EVPN від дублювання MAC (`5 переміщень за 180 секунд`), коли DRS мігрував `0050.56ab.7701` 5 разів! Після 5-го переміщення `L2RIB` назавжди заморозив MAC зі статусом `Duplicate (Frozen)`, припинивши оновлення Type-2.'
        },
        {
          id: 'ev325-p2',
          label: 'Перевірити параметри `mac-dup-detection` у `show running-config` на `LEAF-102`',
          analysis:
            'Підтверджує, що стандартний поріг `5 moves in 180s` було перевищено через часті спрацювання DRS vMotion.'
        },
        {
          id: 'ev325-p3',
          label: 'Виконати `show nve peers` на `LEAF-102`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): піринг NVE справний; блокування стосується виключно замороженого MAC у `L2RIB`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev325-h1',
          label: 'Швидкі міграції VMware DRS (5 разів за 180с) активували захист EVPN від дубльованого MAC на `LEAF-102`, заморозивши `0050.56ab.7701` у `L2RIB`.',
          feedback:
            'Підтверджено: `show l2route evpn mac all` позначає `0050.56ab.7701` як `Duplicate (Frozen)`, а syslog містить `EVPN_DUP_MAC`.'
        },
        {
          id: 'ev325-h2',
          label: 'На `LEAF-101` налаштована статична MAC-адреса для `0050.56ab.7701`.',
          feedback:
            'Спростовано: MAC перемістився 5 разів динамічно перед спрацюванням `EVPN_DUP_MAC`.'
        },
        {
          id: 'ev325-h3',
          label: 'На `LEAF-102` не збігається `anycast-gateway-mac`.',
          feedback:
            'Спростовано: `0050.56ab.7701` явно заморожений у захисті `L2RIB` від дублікатів MAC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev325-a1',
            label: 'Назавжди вимкнути виявлення дублікатів MAC (`no l2route evpn mac-dup-detection`) на всіх Leaf.',
            feedback:
              'Небезпечно: знімає захист фабрики від справжніх L2-петель або клонованих ВМ, створюючи ризик перевантаження CPU BGP.'
          },
          {
            id: 'ev325-a2',
            label: 'Переконатися, що ВМ працює лише на `LEAF-102`, очистити заморожений стан (`clear l2route evpn mac evi 20140 mac 0050.56ab.7701`), перевірити повторне оголошення Type-2 і налаштувати поріг DRS проти частих міграцій.',
            feedback:
              'Затверджене детерміноване виправлення: розморожує запис MAC у `L2RIB` після перевірки унікальності хоста та запобігає рецидивам DRS.'
          },
          {
            id: 'ev325-a3',
            label: 'Прописати `0050.56ab.7701` як статичний MAC на обох `LEAF-101` і `LEAF-102`.',
            feedback:
              'Повністю ламає майбутній vMotion і створює конфлікти Type-2.'
          }
        ],
        preconditions: [
          'Підтвердьте у vCenter/ESXi, що `VM-APP-80` увімкнена ЛИШЕ на одному хості (`LEAF-102` `Eth1/9`).',
          'Перевірте `show l2route evpn mac all` на ОБОХ `LEAF-101` і `LEAF-102`.'
        ],
        riskWarning:
          'Очищення замороженого MAC без попередньої перевірки відсутності дубліката негайно повторно викличе блокування `EVPN_DUP_MAC` або L2-петлю.',
        preventionSummary:
          'Налаштуйте агресивність міграцій VMware DRS, щоб одна ВМ не переміщувалася >=5 разів за 180с, і завжди перевіряйте відсутність L2-петель при появі `EVPN_DUP_MAC`.'
      }
    },
    pl: {
      title: 'Częste migracje VM przez DRS wywołują trwałą blokadę osiągalności na jednym z hostów',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po tym jak VMware DRS pięciokrotnie przerzucił obciążoną maszynę VM (`0050.56ab.7701`, `10.50.14.80`) w dwie minuty między `LEAF-101` a `LEAF-102`, VM nagle straciła łączność z całą siecią fabric nawet po przypięciu jej na `LEAF-102`.',
        reportedTopology:
          '`VM-APP-80` (`0050.56ab.7701`, `10.50.14.80`, VLAN 140) migrowała wielokrotnie między `LEAF-101` (`Eth1/5`) i `LEAF-102` (`Eth1/9`) <-> `SPINE-01`.',
        initialConstraints:
          'Nie usuwaj `VLAN 140` ani nie restartuj `LEAF-101`/`LEAF-102`; sprawdź stan mobilności EVPN i bezpiecznie przywróć ruch.'
      },
      stage2Probes: [
        {
          id: 'ev325-p1',
          label: 'Sprawdź `show l2route evpn mac all` i logi `DUP|MAC_MOVE` na `LEAF-101` oraz `LEAF-102`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zadziałała detekcja duplikatów MAC NX-OS EVPN (`5 migracji w 180 sekund`), gdy DRS przeniósł `0050.56ab.7701` 5 razy w 180s! Po 5. ruchu `L2RIB` trwale zamroził MAC jako `Duplicate (Frozen)`, wstrzymując aktualizacje Type-2.'
        },
        {
          id: 'ev325-p2',
          label: 'Sprawdź parametry `mac-dup-detection` w `show running-config` na `LEAF-102`',
          analysis:
            'Potwierdza, że domyślny próg `5 moves in 180s` został przekroczony przez szybkie oscylacje DRS vMotion.'
        },
        {
          id: 'ev325-p3',
          label: 'Wykonaj `show nve peers` na `LEAF-102`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): relacja NVE jest zdrowa; blokada dotyczy wyłącznie zamrożonego wpisu MAC w `L2RIB`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev325-h1',
          label: 'Gwałtowne migracje VMware DRS (5 razy w 180s) wyzwoliły ochronę duplikatów MAC EVPN na `LEAF-102`, zamrażając `0050.56ab.7701` w `L2RIB`.',
          feedback:
            'Potwierdzone: `show l2route evpn mac all` oznacza `0050.56ab.7701` jako `Duplicate (Frozen)`, a syslog loguje `EVPN_DUP_MAC`.'
        },
        {
          id: 'ev325-h2',
          label: 'Na `LEAF-101` skonfigurowano statyczny adres MAC dla `0050.56ab.7701`.',
          feedback:
            'Obalone: MAC przemieszczał się dynamicznie 5 razy przed zamrożeniem przez `EVPN_DUP_MAC`.'
        },
        {
          id: 'ev325-h3',
          label: 'Na `LEAF-102` występuje niezgodny `anycast-gateway-mac`.',
          feedback:
            'Obalone: `0050.56ab.7701` jest jawnie zamrożony w mechanizmie ochrony przed duplikatami MAC w `L2RIB`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev325-a1',
            label: 'Wyłącz na stałe wykrywanie duplikatów MAC (`no l2route evpn mac-dup-detection`) na wszystkich Leafach.',
            feedback:
              'Niebezpieczne: usuwa ochronę przed prawdziwymi pętlami L2 i sklonowanymi VM, grożąc przeciążeniem BGP.'
          },
          {
            id: 'ev325-a2',
            label: 'Potwierdź, że VM działa wyłącznie na `LEAF-102`, wyczyść zamrożenie (`clear l2route evpn mac evi 20140 mac 0050.56ab.7701`), sprawdź ponowne rozgłoszenie Type-2 i ogranicz czułość migracji DRS.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: bezpiecznie odblokowuje wpis MAC w `L2RIB` po potwierdzeniu pojedynczej instancji VM i zapobiega nawrotom DRS.'
          },
          {
            id: 'ev325-a3',
            label: 'Skonfiguruj `0050.56ab.7701` jako statyczny MAC jednocześnie na `LEAF-101` i `LEAF-102`.',
            feedback:
              'Całkowicie blokuje przyszły vMotion i generuje sprzeczne wpisy Type-2.'
          }
        ],
        preconditions: [
          'Zweryfikuj w vCenter/ESXi, że `VM-APP-80` jest uruchomiona TYLKO na jednym hoście (`LEAF-102` `Eth1/9`).',
          'Sprawdź `show l2route evpn mac all` na OBU `LEAF-101` i `LEAF-102`.'
        ],
        riskWarning:
          'Wyczyszczenie zamrożonego MAC bez uprzedniego potwierdzenia braku duplikatu natychmiast ponownie wywoła blokadę `EVPN_DUP_MAC` lub pętlę L2.',
        preventionSummary:
          'Dostosuj progi migracji VMware DRS, aby pojedyncza VM nie migrowała >=5 razy w ciągu 180s, i zawsze sprawdzaj pętle L2 przy alertach `EVPN_DUP_MAC`.'
      }
    }
  });

  // 326. Endpoint Mobility: LACP server active-backup teaming causing false MAC flap
  addSim({
    id: 'evpn-sim-326',
    topicRef: 'cisco/evpn5d2b-bum-virt-mobility-tshoot',
    en: {
      title: 'Windows Hyper-V Host Triggers Constant EVPN Type-2 BGP Churn and Intermittent Drops Across Fabric',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A Windows server (`HV-NODE-09`) wired with two NICs to `LEAF-101` (`Eth1/15`) and `LEAF-103` (`Eth1/15`) without vPC causes BGP EVPN updates to spike continuously and VM pings behind `HV-NODE-09` to drop every 30 seconds.',
        reportedTopology:
          '`HV-NODE-09` (dual independent NICs -> `LEAF-101` `Eth1/15` + `LEAF-103` `Eth1/15`, NO vPC between `LEAF-101` and `LEAF-103`).',
        initialConstraints:
          'Do not cable `LEAF-101` and `LEAF-103` into a vPC pair (they sit in separate racks); inspect server NIC teaming vs EVPN MAC learning.'
      },
      stage2Probes: [
        {
          id: 'ev326-p1',
          label: 'Inspect `show logging | include L2FM_MAC_MOVE|DUP_MAC` and `show bgp l2vpn evpn` MAC Mobility `Seq` increments on `LEAF-101` & `LEAF-103`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show logging last 20 | include L2FM_MAC_MOVE|EVPN_DUP\nshow bgp l2vpn evpn 0015.5d09.0012',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show logging last 20 | include L2FM_MAC_MOVE\n' +
            '%L2FM-4-L2FM_MAC_MOVE: Mac 0015.5d09.0012 moving between Eth1/15 and nve1(10.255.1.3)\n' +
            'LEAF-103# show bgp l2vpn evpn 0015.5d09.0012\n' +
            '*>l[2]:.../216  10.255.1.3  MAC Mobility Seq:48 (climbing rapidly!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `HV-NODE-09` is running Switch-Independent / Active-Active (`ALB` or Dynamic) NIC teaming across two non-vPC Leafs (`LEAF-101` and `LEAF-103`), transmitting the SAME VM MAC (`0015.5d09.0012`) from BOTH ports alternately (or sending outbound on NIC1 while receiving on NIC2), causing continuous false EVPN MAC flaps (`Seq:48`) and duplicate freezes!'
        },
        {
          id: 'ev326-p2',
          label: 'Check `show port-channel summary` and `Eth1/15` config on `LEAF-101` and `LEAF-103`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/15\nshow lldp neighbors interface Ethernet1/15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config interface Ethernet1/15\n' +
            'interface Ethernet1/15\n' +
            '  switchport mode trunk\n' +
            '  ! standalone access/trunk port, no port-channel / no LACP',
          analysis:
            'Confirms both switchports are standalone trunks (`no LACP`), proving the server OS team configured multi-NIC load balancing across separate independent Leafs.'
        },
        {
          id: 'ev326-p3',
          label: 'Inspect `show ip ospf neighbors` on `SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip ospf neighbors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'All Spine-Leaf OSPF adjacencies FULL and stable.',
          analysis:
            'Low-signal detour (+5 min MTTR): Underlay routing is rock-solid; the churn comes from host-side multi-port MAC alternation between `LEAF-101` and `LEAF-103`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev326-h1',
          label: '`HV-NODE-09` is using active-active / switch-independent NIC teaming across two separate non-vPC Leafs (`LEAF-101` & `LEAF-103`), emitting the same source MAC on both switches and causing continuous EVPN MAC mobility flaps.',
          isCorrect: true,
          feedback:
            'Confirmed: `L2FM_MAC_MOVE` oscillates between `Eth1/15` and `nve1(10.255.1.3)` and `MAC Mobility Seq` climbed to 48 on standalone trunks.'
        },
        {
          id: 'ev326-h2',
          label: 'BGP EVPN `hold-time` on `LEAF-101` is set too low.',
          isCorrect: false,
          feedback:
            'Disproved: BGP sessions stay `Established`; the churn is high-rate Type-2 Sequence increments from alternating source ports.'
        },
        {
          id: 'ev326-h3',
          label: '`HV-NODE-09` requires `suppress-arp` disabled to stop MAC moves.',
          isCorrect: false,
          feedback:
            'Disproved: data frames (not just ARP) sourcing the same MAC on two independent VTEPs trigger `L2FM_MAC_MOVE` regardless of `suppress-arp`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev326-a1',
            label: 'Enable `port-channel` mode `on` on `Eth1/15` on `LEAF-101` and `LEAF-103` independently.',
            isSafe: false,
            feedback:
              'Makes it worse: standalone `Po` on separate non-vPC switches still sends packets from two different VTEPs and worsens asymmetric MAC flaps.'
          },
          {
            id: 'ev326-a2',
            label: 'Change `HV-NODE-09` NIC teaming to true `Active/Standby` (failover-only, single active uplink per VM MAC, e.g., Hyper-V Switch-Independent Active/Standby or pin VMs to single NIC unless dual-homed to a single vPC Leaf pair), or re-cable both NICs to a vPC Leaf pair with LACP (`802.3ad`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: guarantees each VM MAC sources exclusively from one Leaf VTEP at a time when spanning non-vPC racks, ending EVPN MAC churn.'
          },
          {
            id: 'ev326-a3',
            label: 'Increase `mac-dup-detection` retry-count to `1000` on `LEAF-101` and `LEAF-103`.',
            isSafe: false,
            feedback:
              'Masks the bug and exposes BGP EVPN control plane to unbounded Type-2 update storms.'
          }
        ],
        preconditions: [
          'Coordinate with the Windows/Hyper-V server team to verify whether Switch-Independent teaming uses Hyper-V Port (distinct MAC per NIC) vs Dynamic/ALB (splits flows across NICs) or strict Active/Standby.',
          'Check `show l2route evpn mac all` after teaming change to clear any temporarily frozen duplicate MAC.'
        ],
        riskWarning:
          'Changing NIC teaming mode on `HV-NODE-09` drops/re-establishes VM flows for 1–2 seconds as MAC ownership settles onto the active NIC/Leaf.',
        fixCommands:
          '! Step 1 (Server OS / Hyper-V team): Set NIC team to Active/Standby (or Hyper-V Port if strictly 1 VM = 1 NIC, never AddressHash/Dynamic across non-vPC Leafs)\n' +
          '! Step 2 (Fabric cleanup on LEAF-101 & LEAF-103 if MAC froze):\n' +
          'clear l2route evpn mac evi 20120 mac 0015.5d09.0012\n' +
          'clear mac address-table dynamic address 0015.5d09.0012',
        rollbackCommands:
          '! Only revert server teaming if dual-homed to a true vPC pair with LACP Port-Channel configured.',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show bgp l2vpn evpn 0015.5d09.0012\n' +
          '*>i[2]:.../216  10.255.1.1  MAC Mobility Seq:49 (stable — zero increments over 15 minutes)',
        preventionSummary:
          'Never allow Address-Hash/Dynamic/ALB NIC teaming across two non-vPC Leafs; multi-rack non-vPC server redundancy requires strict Active/Standby or per-VM single-NIC pinning.'
      }
    },
    uk: {
      title: 'Хост Windows Hyper-V спричиняє постійні оновлення BGP EVPN Type-2 і періодичні втрати по всій фабриці',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Сервер Windows (`HV-NODE-09`), підключений двома мережевими картами до `LEAF-101` (`Eth1/15`) і `LEAF-103` (`Eth1/15`) без vPC, викликає безперервний шквал оновлень BGP EVPN та втрату пінгів до ВМ кожні 30 секунд.',
        reportedTopology:
          '`HV-NODE-09` (два окремі NIC -> `LEAF-101` `Eth1/15` + `LEAF-103` `Eth1/15`, БЕЗ vPC між `LEAF-101` і `LEAF-103`).',
        initialConstraints:
          'Не зʼєднуйте `LEAF-101` і `LEAF-103` у пару vPC (вони в різних стійках); перевірте режим NIC teaming сервера відносно навчання MAC в EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev326-p1',
          label: 'Перевірити `L2FM_MAC_MOVE` у логах і зростання `MAC Mobility Seq` у `show bgp l2vpn evpn` на `LEAF-101` і `LEAF-103`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `HV-NODE-09` використовує балансування NIC (`ALB`/Dynamic) між двома окремими Leaf без vPC, передаючи один і той самий MAC ВМ (`0015.5d09.0012`) по черзі через обидва порти, що спричиняє безперервні хибні переміщення MAC у EVPN.'
        },
        {
          id: 'ev326-p2',
          label: 'Перевірити конфігурацію `Eth1/15` на `LEAF-101` і `LEAF-103`',
          analysis:
            'Підтверджує, що обидва порти є окремими транками без LACP, а балансування відбувається з боку ОС сервера.'
        },
        {
          id: 'ev326-p3',
          label: 'Перевірити `show ip ospf neighbors` на `SPINE-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): underlay стабільний; шторм викликає поперемінна поява одного MAC на двох VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev326-h1',
          label: '`HV-NODE-09` використовує active-active NIC teaming через два окремі Leaf без vPC (`LEAF-101` і `LEAF-103`), надсилаючи той самий MAC через обидва комутатори та викликаючи постійні флапи EVPN.',
          feedback:
            'Підтверджено: `L2FM_MAC_MOVE` стрибає між `Eth1/15` і `nve1(10.255.1.3)`, а `MAC Mobility Seq` виріс до 48.'
        },
        {
          id: 'ev326-h2',
          label: 'Таймер `hold-time` BGP EVPN на `LEAF-101` занадто малий.',
          feedback:
            'Спростовано: сесії BGP залишаються у стані `Established`; проблема — часте зростання `Seq` Type-2.'
        },
        {
          id: 'ev326-h3',
          label: 'На `HV-NODE-09` потрібно вимкнути `suppress-arp`.',
          feedback:
            'Спростовано: будь-які кадри даних із тим самим MAC на двох VTEP викликають `L2FM_MAC_MOVE`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev326-a1',
            label: 'Увімкнути статичний `port-channel mode on` на `Eth1/15` окремо на `LEAF-101` і `LEAF-103`.',
            feedback:
              'Тільки погіршить: два окремі не-vPC комутатори все одно залишаться різними VTEP і продовжать флапи MAC.'
          },
          {
            id: 'ev326-a2',
            label: 'Перевести NIC teaming на `HV-NODE-09` у режим суворого `Active/Standby` (один активний аплінк на MAC ВМ) або перепідключити обидва NIC до однієї пари vPC Leaf із LACP.',
            feedback:
              'Затверджене детерміноване виправлення: гарантує, що кожен MAC ВМ належить лише одному Leaf VTEP одночасно.'
          },
          {
            id: 'ev326-a3',
            label: 'Збільшити ліміт `mac-dup-detection` до `1000` на `LEAF-101` і `LEAF-103`.',
            feedback:
              'Приховує дефект і залишає control-plane BGP під постійним штормом оновлень Type-2.'
          }
        ],
        preconditions: [
          'Узгодьте із командою серверів Windows/Hyper-V перехід на режим Active/Standby (або жорстку привʼязку ВМ до одного NIC).',
          'Перевірте `show l2route evpn mac all` після зміни на сервері, щоб очистити можливе замороження MAC.'
        ],
        riskWarning:
          'Зміна режиму NIC teaming на `HV-NODE-09` спричинить 1–2-секундне перемикання активних потоків ВМ.',
        preventionSummary:
          'Забороніть Address-Hash/Dynamic/ALB NIC teaming між різними не-vPC Leaf; для міжстійкового підключення без vPC використовуйте Active/Standby.'
      }
    },
    pl: {
      title: 'Host Windows Hyper-V wywołuje ciągłe aktualizacje BGP EVPN Type-2 i okresowe straty w całej sieci',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Serwer Windows (`HV-NODE-09`) podpięty dwiema kartami NIC do `LEAF-101` (`Eth1/15`) i `LEAF-103` (`Eth1/15`) bez vPC powoduje lawinę aktualizacji BGP EVPN oraz zrywanie pingów do maszyn VM co 30 sekund.',
        reportedTopology:
          '`HV-NODE-09` (dwie niezależne karty NIC -> `LEAF-101` `Eth1/15` + `LEAF-103` `Eth1/15`, BRAK vPC między `LEAF-101` i `LEAF-103`).',
        initialConstraints:
          'Nie łącz `LEAF-101` i `LEAF-103` w parę vPC (stoją w osobnych szafach); przeanalizuj tryb NIC teaming względem uczenia MAC w EVPN.'
      },
      stage2Probes: [
        {
          id: 'ev326-p1',
          label: 'Sprawdź logi `L2FM_MAC_MOVE` i wzrost `MAC Mobility Seq` w `show bgp l2vpn evpn` na `LEAF-101` i `LEAF-103`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `HV-NODE-09` używa równoważenia NIC (`ALB`/Dynamic) na dwóch osobnych Leafach bez vPC, nadając ten sam adres MAC VM (`0015.5d09.0012`) na przemian z obu portów, co wywołuje ciągłe fałszywe migracje MAC w EVPN.'
        },
        {
          id: 'ev326-p2',
          label: 'Sprawdź konfigurację `Eth1/15` na `LEAF-101` i `LEAF-103`',
          analysis:
            'Potwierdza, że oba porty przełączników są samodzielnymi trunkami bez LACP, a równoważenie odbywa się po stronie systemu serwera.'
        },
        {
          id: 'ev326-p3',
          label: 'Sprawdź `show ip ospf neighbors` na `SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): underlay jest stabilny; burza wynika z naprzemiennego pojawiania się tego samego MAC na dwóch VTEP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev326-h1',
          label: '`HV-NODE-09` używa trybu active-active / switch-independent NIC teaming na dwóch osobnych Leafach bez vPC (`LEAF-101` i `LEAF-103`), wysyłając ten sam MAC na obu przełącznikach.',
          feedback:
            'Potwierdzone: `L2FM_MAC_MOVE` skacze między `Eth1/15` a `nve1(10.255.1.3)`, a `MAC Mobility Seq` wzrósł do 48.'
        },
        {
          id: 'ev326-h2',
          label: 'Timer `hold-time` BGP EVPN na `LEAF-101` jest ustawiony zbyt nisko.',
          feedback:
            'Obalone: sesje BGP pozostają w stanie `Established`; problemem jest częste podbijanie `Seq` Type-2.'
        },
        {
          id: 'ev326-h3',
          label: 'Na `HV-NODE-09` trzeba wyłączyć `suppress-arp`.',
          feedback:
            'Obalone: zwykłe ramki danych z tym samym MAC na dwóch VTEP wyzwalają `L2FM_MAC_MOVE` niezależnie od `suppress-arp`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev326-a1',
            label: 'Włącz statyczny `port-channel mode on` na `Eth1/15` niezależnie na `LEAF-101` i `LEAF-103`.',
            feedback:
              'Pogarsza sytuację: osobne przełączniki bez vPC nadal pozostają dwoma niezależnymi VTEP i utrzymują flapy MAC.'
          },
          {
            id: 'ev326-a2',
            label: 'Przełącz NIC teaming na `HV-NODE-09` na tryb `Active/Standby` (jeden aktywny uplink dla MAC VM) lub przepnij obie karty do jednej pary vPC Leaf z LACP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: gwarantuje wyłączną własność każdego MAC VM na jednym VTEP w danej chwili, kończąc burzę aktualizacji EVPN.'
          },
          {
            id: 'ev326-a3',
            label: 'Zwiększ limit `mac-dup-detection` do `1000` na `LEAF-101` i `LEAF-103`.',
            feedback:
              'Maskuje usterkę i naraża płaszczyznę sterowania BGP na ciągłe burze Type-2.'
          }
        ],
        preconditions: [
          'Uzgodnij z zespołem serwerowym przełączenie NIC teaming w tryb Active/Standby (lub przypięcie VM do pojedynczej karty).',
          'Sprawdź `show l2route evpn mac all` po zmianie na serwerze, aby wyczyścić ewentualną blokadę duplikatu MAC.'
        ],
        riskWarning:
          'Zmiana trybu NIC teaming na `HV-NODE-09` spowoduje 1–2-sekundowe przełączenie aktywnych połączeń VM.',
        preventionSummary:
          'Nie zezwalaj na tryby Address-Hash/Dynamic/ALB NIC teaming między dwoma Leafami bez vPC; używaj wyłącznie Active/Standby.'
      }
    }
  });

  // 327. Endpoint Mobility: Delayed remote Type-2 update post-failover
  addSim({
    id: 'evpn-sim-327',
    topicRef: 'cisco/evpn5d2b-bum-control-vs-data-learning',
    en: {
      title: 'Passive Firewall HA Failover Leaves Fabric Sending Packets to Former Active Chassis for Several Minutes',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During an active/passive firewall HA failover test where `FW-A` (on `LEAF-101`) handed over floating VIP `10.99.0.1` (`001b.1700.0101`) to `FW-B` (on `LEAF-102`), compute servers behind `LEAF-201` continued blackholing to `LEAF-101` for over 3 minutes until manual intervention.',
        reportedTopology:
          '`FW-A` (`LEAF-101`, `Eth1/21`, `Vlan990`) & `FW-B` (`LEAF-102`, `Eth1/21`, `Vlan990`) <-> `SPINE-01` <-> `LEAF-201` (`CLIENT`).',
        initialConstraints:
          'Do not disable `FW-A`/`FW-B` HA floating MAC design; identify why `LEAF-102` failed to trigger fast Type-2 mobility on failover.'
      },
      stage2Probes: [
        {
          id: 'ev327-p1',
          label: 'Inspect `show bgp l2vpn evpn 001b.1700.0101`, `suppress-arp` / GARP logs, and `Eth1/21` STP/link state on `LEAF-102` & `LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 001b.1700.0101\nshow interface Ethernet1/21 switchport\nshow running-config interface Vlan990',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-201# show bgp l2vpn evpn 001b.1700.0101\n' +
            '*>i[2]:.../272  10.255.1.1 (LEAF-101)  MAC Mobility Seq:0\n' +
            '! No route from LEAF-102 (10.255.1.2) until FW-B sends traffic!\n' +
            'LEAF-102# show ip arp vrf FW-TRANSIT 10.99.0.1\n' +
            '! 10.99.0.1 absent on LEAF-102: GARP was filtered by storm-control / ip arp gratuitous ignore, or FW-B sent zero GARP frames!',
          analysis:
            'High-signal isolation (+2 min MTTR): On `LEAF-102`, `interface Vlan990` had `no ip arp gratuitous update` / `storm-control` or `FW-B` suppressed GARP—OR wait: on NX-OS, `ip arp gratuitous update` is disabled by default if not configured, AND `FW-A` kept its physical port `Eth1/21` up in standby! So `LEAF-101` never withdrew `Seq:0`, while `LEAF-102` ignored `FW-B`’s gratuitous ARP (`no ip arp gratuitous` / silent passive failover) and failed to originate `Seq:1` promptly.'
        },
        {
          id: 'ev327-p2',
          label: 'Check `show running-config interface Vlan990` and `show ip arp gratuitous` behavior on `LEAF-102`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Vlan990\nshow system internal arp info | include gratuitous',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-102# show running-config interface Vlan990\n' +
            'interface Vlan990\n' +
            '  vrf member FW-TRANSIT\n' +
            '  ip address 10.99.0.254/24\n' +
            '  fabric forwarding mode anycast-gateway\n' +
            '  ! missing: ip arp gratuitous update / local-proxy-arp or firewall GARP rate suppressed',
          analysis:
            'Confirms `LEAF-102` did not update its local ARP/L2RIB on `FW-B`’s Gratuitous ARP (`ip arp gratuitous update` / `request` missing on SVI `Vlan990`), leaving remote `LEAF-201` pinned to `FW-A` (`LEAF-101`) until `FW-B` sent an active IP packet or `LEAF-101` MAC aged out.'
        },
        {
          id: 'ev327-p3',
          label: 'Inspect `show nve peers` on `LEAF-201`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.1  Up\n' +
            'nve1  10.255.1.2  Up',
          analysis:
            'Low-signal detour (+5 min MTTR): Both NVE peers are Up; the delay is strictly in `LEAF-102` ignoring GARP to bump `MAC Mobility Seq:1` immediately on HA failover.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev327-h1',
          label: '`LEAF-102` SVI `Vlan990` ignores incoming Gratuitous ARP (`ip arp gratuitous update` disabled) while `FW-A`’s port remains up, delaying Type-2 `Seq:1` origination until `FW-B` initiates traffic or `LEAF-101` ages out.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-201` keeps `10.255.1.1` (`Seq:0`) as best path and `Vlan990` on `LEAF-102` lacks `ip arp gratuitous update`.'
        },
        {
          id: 'ev327-h2',
          label: 'BGP EVPN `advertisement-interval` is set to 180 seconds on `LEAF-102`.',
          isCorrect: false,
          feedback:
            'Disproved: `LEAF-102` had not learned/updated `10.99.0.1` in local ARP/L2RIB at all upon failover.'
        },
        {
          id: 'ev327-h3',
          label: '`SPINE-01` drops Type-2 updates whose `MAC Mobility` sequence increases.',
          isCorrect: false,
          feedback:
            'Disproved: higher `MAC Mobility` sequence is the fundamental EVPN mechanism to preempt old VTEP paths instantly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev327-a1',
            label: 'Lower `mac address-table aging-time` to 10 seconds fabric-wide.',
            isSafe: false,
            feedback:
              'Dangerous: floods the entire fabric with unknown-unicast and constant Type-2 churn.'
          },
          {
            id: 'ev327-a2',
            label: 'Enable `ip arp gratuitous update` (and `request` if needed by firewall) on `interface Vlan990` on both `LEAF-101` and `LEAF-102`, confirm `FW-A`/`FW-B` emits GARP bursts on HA failover, and verify sub-second `Seq` increment + Type-2 convergence.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: allows `Vlan990` to learn/update ARP immediately from `FW-B`’s failover GARP, bumping `MAC Mobility Seq` and shifting `LEAF-201` in sub-second time.'
          },
          {
            id: 'ev327-a3',
            label: 'Disable `interface Vlan990` anycast-gateway on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Breaks `FW-A` failover back onto `LEAF-101`.'
          }
        ],
        preconditions: [
          'Verify firewall HA configuration actually sends Gratuitous ARP (`send-garp`) on failover and edge `storm-control` does not drop the GARP burst.',
          'Check `show running-config interface Vlan990` across all Leafs hosting VLAN 990 for identical GARP settings.'
        ],
        riskWarning:
          'Enabling `ip arp gratuitous update` makes `Vlan990` accept GARP updates from trusted HA appliances; keep standard DHCP/ARP inspection protections active on untrusted user ports.',
        fixCommands:
          '! On LEAF-101 and LEAF-102:\n' +
          'configure terminal\n' +
          ' interface Vlan990\n' +
          '  ip arp gratuitous update\n' +
          '  ip arp gratuitous request\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan990\n' +
          '  no ip arp gratuitous update\n' +
          '  no ip arp gratuitous request\n' +
          'end',
        verificationOutput:
          '# Simulated evidence (immediately after HA failover to FW-B):\n' +
          'LEAF-201# show bgp l2vpn evpn 001b.1700.0101\n' +
          '*>i[2]:.../272  10.255.1.2 (LEAF-102)  MAC Mobility Seq:1',
        preventionSummary:
          'Enable `ip arp gratuitous update` on EVPN SVIs hosting HA active/passive appliances (firewalls, load balancers) and verify HA failover convergence in staging.'
      }
    },
    uk: {
      title: 'Перемикання HA пасивного брандмауера залишає фабрику спрямованою на старе шасі на кілька хвилин',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час тесту HA active/passive брандмауера, де `FW-A` (на `LEAF-101`) передав плаваючий VIP `10.99.0.1` (`001b.1700.0101`) на `FW-B` (на `LEAF-102`), сервери за `LEAF-201` понад 3 хвилини втрачали пакети через `LEAF-101`.',
        reportedTopology:
          '`FW-A` (`LEAF-101`, `Eth1/21`, `Vlan990`) і `FW-B` (`LEAF-102`, `Eth1/21`, `Vlan990`) <-> `SPINE-01` <-> `LEAF-201` (`CLIENT`).',
        initialConstraints:
          'Не відмовляйтеся від плаваючого MAC HA між `FW-A`/`FW-B`; зʼясуйте, чому `LEAF-102` із затримкою оновлює EVPN Type-2 при перемиканні.'
      },
      stage2Probes: [
        {
          id: 'ev327-p1',
          label: 'Перевірити `show bgp l2vpn evpn 001b.1700.0101`, локальний ARP і налаштування `Vlan990` на `LEAF-102` і `LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): порт `FW-A` залишився у стані up у standby, тому `LEAF-101` не відкликав `Seq:0`, тоді як на `LEAF-102` SVI `Vlan990` ігнорував вхідні Gratuitous ARP від `FW-B` (вимкнено `ip arp gratuitous update`), затримуючи генерацію `Seq:1`.'
        },
        {
          id: 'ev327-p2',
          label: 'Перевірити `show running-config interface Vlan990` на `LEAF-102`',
          analysis:
            'Підтверджує відсутність `ip arp gratuitous update` / `request` на `Vlan990`, через що ARP/L2RIB на `LEAF-102` не оновився при GARP під час перемикання.'
        },
        {
          id: 'ev327-p3',
          label: 'Виконати `show nve peers` на `LEAF-201`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): обидва NVE peer у стані Up; затримка викликана ігноруванням GARP на `LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev327-h1',
          label: 'SVI `Vlan990` на `LEAF-102` ігнорує вхідні Gratuitous ARP (вимкнено `ip arp gratuitous update`), доки `FW-A` тримає порт увімкненим, затримуючи генерацію Type-2 `Seq:1`.',
          feedback:
            'Підтверджено: `LEAF-201` утримує `10.255.1.1` (`Seq:0`), а на `Vlan990` `LEAF-102` бракує `ip arp gratuitous update`.'
        },
        {
          id: 'ev327-h2',
          label: 'На `LEAF-102` встановлено `advertisement-interval 180` у BGP EVPN.',
          feedback:
            'Спростовано: `LEAF-102` взагалі не оновив `10.99.0.1` у локальному ARP/L2RIB у момент перемикання.'
        },
        {
          id: 'ev327-h3',
          label: '`SPINE-01` відкидає оновлення Type-2 зі збільшеним `MAC Mobility` sequence.',
          feedback:
            'Спростовано: більший `MAC Mobility` sequence — стандартний механізм миттєвого перехоплення шляху в EVPN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev327-a1',
            label: 'Зменшити `mac address-table aging-time` до 10 секунд по всій фабриці.',
            feedback:
              'Небезпечно: спричинить постійний флудинг unknown-unicast та шквал оновлень Type-2.'
          },
          {
            id: 'ev327-a2',
            label: 'Увімкнути `ip arp gratuitous update` (і `request`) на `interface Vlan990` на `LEAF-101` та `LEAF-102`, переконатися в надсиланні GARP від брандмауера та перевірити миттєве зростання `Seq`.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє `Vlan990` миттєво оновлювати ARP за GARP від `FW-B`, піднімаючи `MAC Mobility Seq` за частки секунди.'
          },
          {
            id: 'ev327-a3',
            label: 'Вимкнути `anycast-gateway` на `Vlan990` на `LEAF-101`.',
            feedback:
              'Зламає зворотне перемикання HA на `FW-A`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що HA брандмауера справді надсилає GARP при перемиканні й `storm-control` не відкидає його.',
          'Застосуйте однакові параметри GARP на всіх Leaf із VLAN 990.'
        ],
        riskWarning:
          'Увімкнення `ip arp gratuitous update` дозволяє `Vlan990` приймати оновлення GARP від довірених HA-пристроїв; зберігайте захист на недовірених клієнтських портах.',
        preventionSummary:
          'Вмикайте `ip arp gratuitous update` на SVI EVPN, що обслуговують HA-кластери active/passive (брандмауери, балансувальники), та перевіряйте час перемикання.'
      }
    },
    pl: {
      title: 'Przełączenie HA pasywnego firewalla pozostawia ruch sieci skierowany na stare urządzenie przez kilka minut',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas testu HA active/passive firewalla, gdy `FW-A` (na `LEAF-101`) przekazał pływający VIP `10.99.0.1` (`001b.1700.0101`) do `FW-B` (na `LEAF-102`), serwery za `LEAF-201` przez ponad 3 minuty traciły ruch na `LEAF-101`.',
        reportedTopology:
          '`FW-A` (`LEAF-101`, `Eth1/21`, `Vlan990`) i `FW-B` (`LEAF-102`, `Eth1/21`, `Vlan990`) <-> `SPINE-01` <-> `LEAF-201` (`CLIENT`).',
        initialConstraints:
          'Nie rezygnuj z pływającego adresu MAC HA między `FW-A`/`FW-B`; ustal, dlaczego `LEAF-102` z opóźnieniem generuje mobilność Type-2 po przełączeniu.'
      },
      stage2Probes: [
        {
          id: 'ev327-p1',
          label: 'Sprawdź `show bgp l2vpn evpn 001b.1700.0101`, lokalny ARP oraz konfigurację `Vlan990` na `LEAF-102` i `LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): port `FW-A` pozostał aktywny w stanie standby, więc `LEAF-101` nie wycofał `Seq:0`, natomiast SVI `Vlan990` na `LEAF-102` ignorował przychodzące Gratuitous ARP z `FW-B` (wyłączone `ip arp gratuitous update`), opóźniając wygenerowanie `Seq:1`.'
        },
        {
          id: 'ev327-p2',
          label: 'Sprawdź `show running-config interface Vlan990` na `LEAF-102`',
          analysis:
            'Potwierdza brak `ip arp gratuitous update` / `request` na `Vlan990`, przez co ARP/L2RIB na `LEAF-102` nie zaktualizował się na podstawie GARP po przełączeniu.'
        },
        {
          id: 'ev327-p3',
          label: 'Wykonaj `show nve peers` na `LEAF-201`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): oba peery NVE są Up; opóźnienie wynika wyłącznie z ignorowania GARP na `LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev327-h1',
          label: 'SVI `Vlan990` na `LEAF-102` ignoruje przychodzące Gratuitous ARP (wyłączone `ip arp gratuitous update`), gdy port `FW-A` pozostaje podniesiony, opóźniając rozgłoszenie Type-2 `Seq:1`.',
          feedback:
            'Potwierdzone: `LEAF-201` utrzymuje `10.255.1.1` (`Seq:0`), a `Vlan990` na `LEAF-102` nie ma `ip arp gratuitous update`.'
        },
        {
          id: 'ev327-h2',
          label: 'Na `LEAF-102` ustawiono `advertisement-interval 180` w BGP EVPN.',
          feedback:
            'Obalone: `LEAF-102` w ogóle nie zaktualizował `10.99.0.1` w lokalnym ARP/L2RIB w momencie przełączenia.'
        },
        {
          id: 'ev327-h3',
          label: '`SPINE-01` odrzuca aktualizacje Type-2 ze zwiększonym numerem `MAC Mobility`.',
          feedback:
            'Obalone: wyższy numer sekwencji `MAC Mobility` jest podstawowym mechanizmem natychmiastowego przejęcia ścieżki w EVPN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev327-a1',
            label: 'Obniż `mac address-table aging-time` do 10 sekund w całej sieci fabric.',
            feedback:
              'Niebezpieczne: wywoła masowe zalewanie unknown-unicast i ciągłą burzę Type-2.'
          },
          {
            id: 'ev327-a2',
            label: 'Włącz `ip arp gratuitous update` (oraz `request`) na `interface Vlan990` na `LEAF-101` i `LEAF-102`, potwierdź wysyłanie GARP przez firewall HA i zweryfikuj subsekundową konwergencję `Seq`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: pozwala `Vlan990` natychmiast zaktualizować ARP po GARP z `FW-B`, podbijając `MAC Mobility Seq` i przełączając `LEAF-201` w ułamku sekundy.'
          },
          {
            id: 'ev327-a3',
            label: 'Wyłącz `anycast-gateway` na `Vlan990` na `LEAF-101`.',
            feedback:
              'Zepsuje powrót ruchu HA na `FW-A`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy firewall HA faktycznie wysyła GARP przy przełączeniu i czy `storm-control` nie odrzuca tych ramek.',
          'Zastosuj identyczną konfigurację GARP na wszystkich Leafach obsługujących VLAN 990.'
        ],
        riskWarning:
          'Włączenie `ip arp gratuitous update` pozwala `Vlan990` przyjmować aktualizacje GARP od zaufanych urządzeń HA; zachowaj ochronę na portach dostępowych użytkowników.',
        preventionSummary:
          'Włączaj `ip arp gratuitous update` na SVI EVPN obsługujących klastry HA active/passive (firewalle, load balancery) i testuj czas przełączania.'
      }
    }
  });

  // 328. Redundancy: vPC Border Leaf missing advertise-pip
  addSim({
    id: 'evpn-sim-328',
    topicRef: 'cisco/evpn5d2b-red-pip-vip-rmac',
    en: {
      title: 'vPC Border Leaf Pair Breaks Whenever One Border Peer Loses Its Northbound WAN Link',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Border Leafs `BL-01` and `BL-02` form a vPC pair with Anycast VIP `10.255.1.250` and individual PIPs `10.255.1.21` / `10.255.1.22`. When `BL-01`’s external WAN peering went down for maintenance, compute leafs (`LEAF-101..104`) continued sending 50% of outbound WAN traffic to `BL-01` (or blackholed it across vPC Peer-Link)!',
        reportedTopology:
          '`LEAF-101` <-> `SPINE-01` <-> `BL-01` (`PIP 10.255.1.21`, WAN down) / `BL-02` (`PIP 10.255.1.22`, WAN up; shared vPC `VIP 10.255.1.250`).',
        initialConstraints:
          'Keep `BL-01` and `BL-02` in their vPC pair for dual-homed servers/firewalls; ensure external Type-5 prefixes withdraw cleanly per Border peer when one WAN link fails.'
      },
      stage2Probes: [
        {
          id: 'ev328-p1',
          label: 'Inspect `show bgp l2vpn evpn 0.0.0.0/0` next-hops on `LEAF-101` and `interface nve1` on `BL-01`/`BL-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 0.0.0.0/0\nshow running-config interface nve1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 0.0.0.0/0\n' +
            '*>i[5]:[0]:[0]:[0.0.0.0]  10.255.1.250 (Anycast VIP!) from 10.255.0.1\n' +
            '! Next-hop is VIP 10.255.1.250 instead of BL-02 PIP 10.255.1.22!\n' +
            'BL-02# show running-config interface nve1\n' +
            'interface nve1\n' +
            '  source-interface loopback1\n' +
            '  host-reachability protocol bgp\n' +
            '  ! missing: advertise-pip (and advertise virtual-rmac)!',
          analysis:
            'High-signal isolation (+2 min MTTR): Without `advertise-pip` on `interface nve1` (and `advertise virtual-rmac` under `router bgp -> address-family l2vpn evpn`), both `BL-01` and `BL-02` advertise external Type-5 routes (`0.0.0.0/0`) using the shared vPC Anycast VIP `10.255.1.250`! Because `BL-01` still owns `10.255.1.250` in OSPF, `LEAF-101` ECMPs outbound WAN traffic to `BL-01` even after `BL-01` withdrew its BGP route—blackholing or overloading the peer-link!'
        },
        {
          id: 'ev328-p2',
          label: 'Check `show ip route 10.255.1.250` and `show running-config bgp | section l2vpn evpn` on `BL-01` & `LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route 10.255.1.250\nshow running-config bgp | section l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route 10.255.1.250\n' +
            '10.255.1.250/32, ECMP via BL-01 and BL-02',
          analysis:
            'Confirms `10.255.1.250` remains reachable via both `BL-01` and `BL-02` in OSPF even when `BL-01`’s WAN fails—proving why Type-5 routes MUST use PIP (`10.255.1.21` / `10.255.1.22`), not VIP!'
        },
        {
          id: 'ev328-p3',
          label: 'Check `show vpc brief` on `BL-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vpc brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vPC peer adjacency formed ok',
          analysis:
            'Low-signal detour (+5 min MTTR): The vPC pair itself is healthy; the defect is Type-5 external routes advertising Anycast VIP instead of each Border Leaf’s unique PIP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev328-h1',
          label: '`BL-01` and `BL-02` lack `advertise-pip` on `interface nve1` (paired with `advertise virtual-rmac`), causing Type-5 WAN routes to advertise the shared vPC Anycast VIP `10.255.1.250` so `LEAF-101` still ECMPs to `BL-01` when `BL-01`’s WAN fails.',
          isCorrect: true,
          feedback:
            'Confirmed: `LEAF-101` shows `10.255.1.250` as next-hop for `0.0.0.0/0` and `BL-01`/`BL-02` lack `advertise-pip`.'
        },
        {
          id: 'ev328-h2',
          label: 'OSPF should stop advertising `10.255.1.250` on `BL-01` whenever its WAN BGP peer goes down.',
          isCorrect: false,
          feedback:
            'Disproved: `10.255.1.250` MUST stay up on `BL-01` for dual-homed vPC L2/L3 hosts; Border Type-5 routes simply must use each peer’s PIP (`advertise-pip`).'
        },
        {
          id: 'ev328-h3',
          label: '`BL-02` lacks `advertise l2vpn evpn` under `vrf CORP`.',
          isCorrect: false,
          feedback:
            'Disproved: `BL-02` advertised `0.0.0.0/0`—just using shared VIP `10.255.1.250` instead of its PIP `10.255.1.22`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev328-a1',
            label: 'Remove the secondary Anycast VIP `10.255.1.250` from `Loopback1` on `BL-01` and `BL-02` while keeping `vpc domain`.',
            isSafe: false,
            feedback:
              'Breaks vPC VXLAN EVPN completely for all dual-homed vPC ports attached to `BL-01`/`BL-02`.'
          },
          {
            id: 'ev328-a2',
            label: 'Configure `advertise-pip` under `interface nve1` and `advertise virtual-rmac` under `router bgp -> address-family l2vpn evpn` on BOTH `BL-01` and `BL-02`, then verify `0.0.0.0/0` uses `10.255.1.22` (`BL-02` PIP) when `BL-01`’s WAN is down.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: keeps Anycast VIP for vPC L2/Type-2 while forcing Type-5 and orphan routes onto each Border Leaf’s unique PIP.'
          },
          {
            id: 'ev328-a3',
            label: 'Break the vPC domain between `BL-01` and `BL-02` entirely.',
            isSafe: false,
            feedback:
              'Violates dual-homed vPC server/firewall constraints on the Border pair.'
          }
        ],
        preconditions: [
          'Remember NX-OS coupling: `advertise-pip` under `interface nve1` MUST be paired with `advertise virtual-rmac` under `router bgp -> address-family l2vpn evpn` (or Symmetric IRB drops when PIP/VIP RMAC diverges).',
          'Apply identically on BOTH `BL-01` and `BL-02` during a brief BGP EVPN convergence window.'
        ],
        riskWarning:
          'Enabling `advertise-pip` + `advertise virtual-rmac` changes the BGP next-hop and Router-MAC of Type-5/orphan routes on `BL-01`/`BL-02`, triggering a brief fabric-wide BGP EVPN update.',
        fixCommands:
          '! On BOTH BL-01 and BL-02:\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  advertise-pip\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   advertise-pip\n' +
          '   ! On NX-OS use address-family l2vpn evpn -> advertise virtual-rmac (under nve1: advertise-pip):\n' +
          'end\n' +
          '! Exact NX-OS syntax check:\n' +
          '! interface nve1 -> advertise-pip\n' +
          '! router bgp 65001 -> address-family l2vpn evpn -> advertise virtual-rmac',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  no advertise-pip\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   no advertise virtual-rmac\n' +
          'end',
        verificationOutput:
          '# Simulated evidence (with BL-01 WAN down):\n' +
          'LEAF-101# show bgp l2vpn evpn 0.0.0.0/0\n' +
          '*>i[5]:[0]:[0]:[0.0.0.0]  10.255.1.22 (BL-02 PIP) from 10.255.0.1\n' +
          '    Extcommunity: RT:65001:50010 ENCAP:8 Router MAC:<BL-02-System-MAC>',
        preventionSummary:
          'Always configure `advertise-pip` (on `nve1`) + `advertise virtual-rmac` (in `l2vpn evpn`) on every vPC VTEP pair hosting external Type-5 routes or orphan ports.'
      }
    },
    uk: {
      title: 'Пара vPC Border Leaf дає збій щоразу, коли один із вузлів втрачає зовнішній лінк WAN',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Border Leaf `BL-01` і `BL-02` утворюють пару vPC з Anycast VIP `10.255.1.250` та власними PIP `10.255.1.21` / `10.255.1.22`. Коли зовнішній піринг WAN на `BL-01` вимкнули на роботи, обчислювальні Leaf (`LEAF-101..104`) далі слали 50% WAN-трафіку на `BL-01`.',
        reportedTopology:
          '`LEAF-101` <-> `SPINE-01` <-> `BL-01` (`PIP 10.255.1.21`, WAN down) / `BL-02` (`PIP 10.255.1.22`, WAN up; спільний vPC `VIP 10.255.1.250`).',
        initialConstraints:
          'Збережіть пару vPC `BL-01`/`BL-02` для серверів і брандмауерів; зробіть так, щоб зовнішні маршрути Type-5 коректно перемикалися на активний Border Leaf при падінні одного WAN.'
      },
      stage2Probes: [
        {
          id: 'ev328-p1',
          label: 'Перевірити next-hop для `0.0.0.0/0` у `show bgp l2vpn evpn` на `LEAF-101` і `interface nve1` на `BL-01`/`BL-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): без `advertise-pip` на `interface nve1` (у парі з `advertise virtual-rmac` у `l2vpn evpn`) обидва `BL-01` і `BL-02` оголошують зовнішні маршрути Type-5 (`0.0.0.0/0`) зі спільним Anycast VIP `10.255.1.250`! Оскільки `10.255.1.250` залишається в OSPF через `BL-01`, `LEAF-101` шле половину WAN-трафіку на `BL-01`.'
        },
        {
          id: 'ev328-p2',
          label: 'Перевірити `show ip route 10.255.1.250` на `LEAF-101`',
          analysis:
            'Підтверджує, що `10.255.1.250` залишається доступним через обидва `BL-01` і `BL-02` в OSPF, навіть коли WAN на `BL-01` не працює.'
        },
        {
          id: 'ev328-p3',
          label: 'Виконати `show vpc brief` на `BL-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сама пара vPC справна; дефект у тому, що Type-5 оголошують спільний VIP замість PIP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev328-h1',
          label: 'На `BL-01` і `BL-02` відсутній `advertise-pip` на `interface nve1` (разом із `advertise virtual-rmac`), через що зовнішні маршрути Type-5 використовують спільний Anycast VIP `10.255.1.250` замість унікальних PIP.',
          feedback:
            'Підтверджено: `LEAF-101` бачить `10.255.1.250` як next-hop для `0.0.0.0/0`, а `BL-01`/`BL-02` не мають `advertise-pip`.'
        },
        {
          id: 'ev328-h2',
          label: 'OSPF має припиняти оголошувати `10.255.1.250` на `BL-01` при падінні WAN.',
          feedback:
            'Спростовано: `10.255.1.250` повинен залишатися активним на `BL-01` для хостів vPC; маршрути Type-5 просто мають використовувати PIP.'
        },
        {
          id: 'ev328-h3',
          label: 'На `BL-02` відсутній `advertise l2vpn evpn` у `vrf CORP`.',
          feedback:
            'Спростовано: `BL-02` оголосив `0.0.0.0/0`, але через спільний VIP `10.255.1.250` замість PIP `10.255.1.22`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev328-a1',
            label: 'Видалити вторинний Anycast VIP `10.255.1.250` із `Loopback1` на `BL-01` і `BL-02`.',
            feedback:
              'Повністю зламає vPC VXLAN EVPN для всіх підключених хостів vPC.'
          },
          {
            id: 'ev328-a2',
            label: 'Налаштувати `advertise-pip` на `interface nve1` та `advertise virtual-rmac` у `router bgp -> address-family l2vpn evpn` на ОБОХ `BL-01` і `BL-02`, і перевірити використання PIP `10.255.1.22` при падінні WAN `BL-01`.',
            feedback:
              'Затверджене детерміноване виправлення: залишає Anycast VIP для vPC L2/Type-2, але переводить Type-5 та orphan-маршрути на унікальні PIP кожного Border Leaf.'
          },
          {
            id: 'ev328-a3',
            label: 'Повністю розірвати домен vPC між `BL-01` і `BL-02`.',
            feedback:
              'Порушує вимоги резервування підключених у vPC пристроїв.'
          }
        ],
        preconditions: [
          'Памʼятайте про звʼязку NX-OS: `advertise-pip` під `interface nve1` ОБОВʼЯЗКОВО поєднується з `advertise virtual-rmac` у `router bgp -> address-family l2vpn evpn`.',
          'Застосуйте однаково на `BL-01` і `BL-02`.'
        ],
        riskWarning:
          'Увімкнення `advertise-pip` + `advertise virtual-rmac` змінить next-hop і Router-MAC маршрутів Type-5, викликавши коротке оновлення BGP EVPN по фабриці.',
        preventionSummary:
          'Завжди вмикайте `advertise-pip` (на `nve1`) і `advertise virtual-rmac` (у `l2vpn evpn`) на кожній парі vPC Border Leaf або з orphan-портами.'
      }
    },
    pl: {
      title: 'Para vPC Border Leaf zawodzi zawsze, gdy jeden z węzłów traci zewnętrzne łącze WAN',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Border Leafy `BL-01` i `BL-02` tworzą parę vPC z Anycast VIP `10.255.1.250` oraz własnymi PIP `10.255.1.21` / `10.255.1.22`. Gdy zewnętrzny styk WAN na `BL-01` wyłączono do prac serwisowych, przełączniki `LEAF-101..104` nadal wysyłały 50% ruchu WAN do `BL-01`.',
        reportedTopology:
          '`LEAF-101` <-> `SPINE-01` <-> `BL-01` (`PIP 10.255.1.21`, WAN down) / `BL-02` (`PIP 10.255.1.22`, WAN up; wspólny vPC `VIP 10.255.1.250`).',
        initialConstraints:
          'Zachowaj parę vPC `BL-01`/`BL-02` dla podłączonych serwerów/firewalli; zapewnij wycofanie zewnętrznych tras Type-5 dla konkretnego Border Leafa przy awarii jego WAN.'
      },
      stage2Probes: [
        {
          id: 'ev328-p1',
          label: 'Sprawdź next-hopy `0.0.0.0/0` w `show bgp l2vpn evpn` na `LEAF-101` oraz `interface nve1` na `BL-01`/`BL-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): bez `advertise-pip` pod `interface nve1` (w parze z `advertise virtual-rmac` w `l2vpn evpn`) zarówno `BL-01`, jak i `BL-02` rozgłaszają zewnętrzne trasy Type-5 (`0.0.0.0/0`) ze wspólnym Anycast VIP `10.255.1.250`! Ponieważ `10.255.1.250` pozostaje w OSPF na `BL-01`, `LEAF-101` kieruje połowę ruchu WAN na `BL-01`.'
        },
        {
          id: 'ev328-p2',
          label: 'Sprawdź `show ip route 10.255.1.250` na `LEAF-101`',
          analysis:
            'Potwierdza, że `10.255.1.250` jest nadal osiągalny przez oba `BL-01` i `BL-02` w OSPF mimo awarii WAN na `BL-01`.'
        },
        {
          id: 'ev328-p3',
          label: 'Uruchom `show vpc brief` na `BL-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sama para vPC działa poprawnie; błędem jest rozgłaszanie wspólnego VIP zamiast PIP dla tras Type-5.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev328-h1',
          label: '`BL-01` i `BL-02` nie mają `advertise-pip` na `interface nve1` (wraz z `advertise virtual-rmac`), przez co trasy Type-5 rozgłaszają wspólny Anycast VIP `10.255.1.250` zamiast unikalnych PIP.',
          feedback:
            'Potwierdzone: `LEAF-101` widzi `10.255.1.250` jako next-hop dla `0.0.0.0/0`, a `BL-01`/`BL-02` nie mają `advertise-pip`.'
        },
        {
          id: 'ev328-h2',
          label: 'OSPF powinien przestać rozgłaszać `10.255.1.250` na `BL-01` po awarii WAN.',
          feedback:
            'Obalone: `10.255.1.250` musi zostać aktywny na `BL-01` dla hostów vPC; to trasy Type-5 muszą używać PIP.'
        },
        {
          id: 'ev328-h3',
          label: 'Na `BL-02` brakuje `advertise l2vpn evpn` w `vrf CORP`.',
          feedback:
            'Obalone: `BL-02` rozgłosił `0.0.0.0/0`, używając jednak wspólnego VIP `10.255.1.250` zamiast PIP `10.255.1.22`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev328-a1',
            label: 'Usuń drugorzędny adres Anycast VIP `10.255.1.250` z `Loopback1` na `BL-01` i `BL-02`.',
            feedback:
              'Całkowicie zepsuje vPC VXLAN EVPN dla wszystkich portów dual-homed na `BL-01`/`BL-02`.'
          },
          {
            id: 'ev328-a2',
            label: 'Skonfiguruj `advertise-pip` pod `interface nve1` oraz `advertise virtual-rmac` w `router bgp -> address-family l2vpn evpn` na OBU `BL-01` i `BL-02`, a następnie zweryfikuj użycie PIP `10.255.1.22`, gdy WAN `BL-01` jest wyłączony.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje Anycast VIP dla vPC L2/Type-2, jednocześnie kierując Type-5 i porty orphan na indywidualne PIP każdego Border Leafa.'
          },
          {
            id: 'ev328-a3',
            label: 'Rozwiąż całkowicie domenę vPC między `BL-01` a `BL-02`.',
            feedback:
              'Narusza wymóg redundancji dual-homed dla urządzeń brzegowych.'
          }
        ],
        preconditions: [
          'Pamiętaj o parze NX-OS: `advertise-pip` pod `interface nve1` MUSI iść w parze z `advertise virtual-rmac` w `router bgp -> address-family l2vpn evpn`.',
          'Wdróż identycznie na `BL-01` i `BL-02`.'
        ],
        riskWarning:
          'Włączenie `advertise-pip` + `advertise virtual-rmac` zmieni next-hopy i Router-MAC tras Type-5, wywołując krótką aktualizację BGP EVPN w całej sieci fabric.',
        preventionSummary:
          'Zawsze konfiguruj `advertise-pip` (na `nve1`) i `advertise virtual-rmac` (w `l2vpn evpn`) na każdej parze vPC Border Leaf lub posiadającej porty orphan.'
      }
    }
  });

  // 329. Redundancy: Missing advertise virtual-rmac causing Symmetric IRB drop
  addSim({
    id: 'evpn-sim-329',
    topicRef: 'cisco/evpn5d2b-red-pip-vip-rmac',
    en: {
      title: 'Enabling PIP Advertisement on vPC Leaf Pair Immediately Breaks All Cross-Pod Inter-VLAN Routing to That Rack',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Minutes after an engineer added `advertise-pip` on vPC Leaf pair `LEAF-201`/`LEAF-202` for orphan bare-metal servers, intra-VLAN traffic to that rack still worked, yet ALL Symmetric IRB inter-subnet traffic targeting vPC-attached VMs on `LEAF-201`/`LEAF-202` dropped completely.',
        reportedTopology:
          '`APP` (VLAN 101, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201`/`LEAF-202` (vPC pair, `Anycast VIP 10.255.1.250`, `advertise-pip` enabled on `nve1`!).',
        initialConstraints:
          'Keep `advertise-pip` active for the orphan bare-metal ports; fix the Symmetric IRB Router-MAC mismatch on `LEAF-201`/`LEAF-202`.'
      },
      stage2Probes: [
        {
          id: 'ev329-p1',
          label: 'Inspect `show bgp l2vpn evpn` Router-MAC for vPC Type-2 routes and `router bgp -> l2vpn evpn` on `LEAF-201`/`202`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp l2vpn evpn 10.50.200.10\nshow running-config bgp | section l2vpn evpn\nshow nve internal platform interface nve1 | include RMAC',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show bgp l2vpn evpn 10.50.200.10\n' +
            '*>i[2]:.../272  10.255.1.250 (Anycast VIP)\n' +
            '    Extcommunity: Router MAC:0022.bdf8.2001  ! System/PIP RMAC instead of Virtual RMAC!\n' +
            'LEAF-201# show running-config bgp | section l2vpn evpn\n' +
            '  address-family l2vpn evpn\n' +
            '    ! missing: advertise virtual-rmac!',
          analysis:
            'High-signal isolation (+2 min MTTR): When `advertise-pip` is enabled on `interface nve1` WITHOUT `advertise virtual-rmac` under `router bgp -> l2vpn evpn`, `LEAF-201` advertises its own physical System Router-MAC (`0022.bdf8.2001`) even on Anycast VIP (`10.255.1.250`) routes! When `LEAF-101` ECMP-hashes a packet toward `10.255.1.250` and lands on `LEAF-202`, `LEAF-202` drops the inner VXLAN frame because `0022.bdf8.2001` belongs to `LEAF-201`, not `LEAF-202` or the shared virtual RMAC!'
        },
        {
          id: 'ev329-p2',
          label: 'Compare `show vpc` virtual-peerlink / NVE virtual RMAC vs `LEAF-202` system MAC',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface nve1 detail | include Router-Mac|PIP|VIP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-202# show interface nve1 detail\n' +
            '  Local Router-Mac: 0022.bdf8.2002 (does not accept 0022.bdf8.2001 without shared Virtual RMAC!)',
          analysis:
            'Confirms `LEAF-202` rejects packets bearing `LEAF-201`’s system MAC when delivered to shared Anycast VIP `10.255.1.250`.'
        },
        {
          id: 'ev329-p3',
          label: 'Run `show ip route vrf CORP 10.50.200.10` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip route vrf CORP 10.50.200.10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.50.200.10/32 via 10.255.1.250, segid 50010',
          analysis:
            'Low-signal detour (+5 min MTTR): The RIB looks normal because the defect is an asymmetric Router-MAC mismatch inside the VXLAN header.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev329-h1',
          label: '`LEAF-201`/`LEAF-202` enabled `advertise-pip` without `advertise virtual-rmac` under `l2vpn evpn`, causing Anycast VIP routes to carry physical system RMACs that `LEAF-202` drops on ECMP delivery.',
          isCorrect: true,
          feedback:
            'Confirmed: `10.255.1.250` carries `LEAF-201`’s physical Router-MAC `0022.bdf8.2001` and `advertise virtual-rmac` is missing in BGP.'
        },
        {
          id: 'ev329-h2',
          label: '`LEAF-201` and `LEAF-202` lack `system nve infra-vlans`.',
          isCorrect: false,
          feedback:
            'Disproved: the outage started the exact moment `advertise-pip` was added, which specifically requires `advertise virtual-rmac`.'
        },
        {
          id: 'ev329-h3',
          label: 'VRF `CORP` L3VNI `50010` is missing `associate-vrf`.',
          isCorrect: false,
          feedback:
            'Disproved: L3VNI worked cleanly prior to enabling `advertise-pip`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev329-a1',
            label: 'Keep `advertise-pip` without `advertise virtual-rmac` and shut down `LEAF-202`’s OSPF uplinks.',
            isSafe: false,
            feedback:
              'Destructive workaround: destroys half the rack’s fabric bandwidth and redundancy.'
          },
          {
            id: 'ev329-a2',
            label: 'Configure `advertise virtual-rmac` under `router bgp -> address-family l2vpn evpn` on BOTH `LEAF-201` and `LEAF-202` (paired with `advertise-pip` on `nve1`), then verify Type-2 VIP routes carry the shared vPC Virtual RMAC while PIP routes carry each switch’s system RMAC.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores Symmetric IRB compatibility when `advertise-pip` is enabled on a vPC VTEP pair.'
          },
          {
            id: 'ev329-a3',
            label: 'Disable `ip forward` on the L3VNI SVI on `LEAF-202`.',
            isSafe: false,
            feedback:
              'Breaks all Symmetric IRB routing on `LEAF-202`.'
          }
        ],
        preconditions: [
          'Verify NX-OS release supports `advertise virtual-rmac` paired with `advertise-pip` consistently on BOTH `LEAF-201` and `LEAF-202`.',
          'Check `show bgp l2vpn evpn` after applying to confirm VIP routes switch to the shared Virtual RMAC (`0200.<vip-hex>`).'
        ],
        riskWarning:
          'Adding `advertise virtual-rmac` refreshes BGP EVPN updates on `LEAF-201` and `LEAF-202`, immediately correcting Router-MAC programming on remote Leafs.',
        fixCommands:
          '! On BOTH LEAF-201 and LEAF-202:\n' +
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   advertise virtual-rmac\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  address-family l2vpn evpn\n' +
          '   no advertise virtual-rmac\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show bgp l2vpn evpn 10.50.200.10\n' +
          '*>i[2]:.../272  10.255.1.250\n' +
          '    Extcommunity: Router MAC:0200.0aff.01fa (shared Virtual RMAC)',
        preventionSummary:
          'Treat `interface nve1 -> advertise-pip` and `router bgp -> l2vpn evpn -> advertise virtual-rmac` as an indivisible atomic pair on NX-OS vPC VTEPs.'
      }
    },
    uk: {
      title: 'Увімкнення advertise-pip на парі vPC Leaf миттєво зламало всю між-VLAN маршрутизацію до цієї стійки',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Через кілька хвилин після додавання `advertise-pip` на парі vPC `LEAF-201`/`LEAF-202` для однопортових серверів трафік усередині VLAN зберігся, але ВЕСЬ міжпідмережевий трафік симетричного IRB до vPC-ВМ на `LEAF-201`/`LEAF-202` повністю впав.',
        reportedTopology:
          '`APP` (VLAN 101, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201`/`LEAF-202` (пара vPC, `Anycast VIP 10.255.1.250`, увімкнено `advertise-pip`!).',
        initialConstraints:
          'Залиште `advertise-pip` увімкненим для однопортових серверів; усуньте розбіжність Router-MAC симетричного IRB на `LEAF-201`/`LEAF-202`.'
      },
      stage2Probes: [
        {
          id: 'ev329-p1',
          label: 'Перевірити Router-MAC у `show bgp l2vpn evpn` для маршрутів vPC Type-2 і конфіг `l2vpn evpn` на `LEAF-201`/`202`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): коли `advertise-pip` на `interface nve1` ввімкнено БЕЗ `advertise virtual-rmac` у `router bgp -> l2vpn evpn`, `LEAF-201` оголошує свій фізичний системний Router-MAC (`0022.bdf8.2001`) навіть на маршрутах Anycast VIP (`10.255.1.250`)! Коли `LEAF-101` балансує пакет на `10.255.1.250` і потрапляє на `LEAF-202`, `LEAF-202` відкидає кадр через чужий системний MAC.'
        },
        {
          id: 'ev329-p2',
          label: 'Порівняти `show interface nve1 detail` на `LEAF-202` із системним MAC `LEAF-201`',
          analysis:
            'Підтверджує, що `LEAF-202` відхиляє пакети з системним MAC `LEAF-201`, доставлені на спільний Anycast VIP `10.255.1.250`.'
        },
        {
          id: 'ev329-p3',
          label: 'Перевірити `show ip route vrf CORP 10.50.200.10` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): таблиця маршрутизації виглядає нормально, бо помилка криється в невідповідності Router-MAC усередині заголовка VXLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev329-h1',
          label: 'На `LEAF-201`/`LEAF-202` увімкнено `advertise-pip` без `advertise virtual-rmac` у `l2vpn evpn`, через що маршрути Anycast VIP несуть фізичні системні RMAC і відкидаються сусідом vPC.',
          feedback:
            'Підтверджено: `10.255.1.250` несе фізичний Router-MAC `LEAF-201` (`0022.bdf8.2001`), а `advertise virtual-rmac` у BGP відсутній.'
        },
        {
          id: 'ev329-h2',
          label: 'На `LEAF-201` і `LEAF-202` відсутній `system nve infra-vlans`.',
          feedback:
            'Спростовано: збій стався рівно в момент додавання `advertise-pip`, який вимагає саме `advertise virtual-rmac`.'
        },
        {
          id: 'ev329-h3',
          label: 'У L3VNI `50010` VRF `CORP` відсутній `associate-vrf`.',
          feedback:
            'Спростовано: L3VNI працював чисто до ввімкнення `advertise-pip`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev329-a1',
            label: 'Залишити `advertise-pip` без `advertise virtual-rmac` і вимкнути аплінки OSPF на `LEAF-202`.',
            feedback:
              'Руйнівний обхід: вдвічі зменшує пропускну здатність і вбиває резервування стійки.'
          },
          {
            id: 'ev329-a2',
            label: 'Додати `advertise virtual-rmac` під `router bgp -> address-family l2vpn evpn` на ОБОХ `LEAF-201` і `LEAF-202` та перевірити, що VIP-маршрути несуть спільний Virtual RMAC.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює сумісність симетричного IRB при використанні `advertise-pip` у парі vPC.'
          },
          {
            id: 'ev329-a3',
            label: 'Вимкнути `ip forward` на SVI L3VNI на `LEAF-202`.',
            feedback:
              'Зламає весь симетричний IRB на `LEAF-202`.'
          }
        ],
        preconditions: [
          'Перевірте однакове застосування `advertise virtual-rmac` і `advertise-pip` на ОБОХ `LEAF-201` та `LEAF-202`.',
          'Після зміни перевірте появу спільного Virtual RMAC (`0200.<vip-hex>`) у `show bgp l2vpn evpn`.'
        ],
        riskWarning:
          'Додавання `advertise virtual-rmac` оновить маршрути BGP EVPN на `LEAF-201` і `LEAF-202`, миттєво виправивши Router-MAC на віддалених Leaf.',
        preventionSummary:
          'Вважайте `interface nve1 -> advertise-pip` і `router bgp -> l2vpn evpn -> advertise virtual-rmac` неподільною парою на vPC VTEP NX-OS.'
      }
    },
    pl: {
      title: 'Włączenie advertise-pip na parze vPC Leaf natychmiast zrywa cały routing między-VLAN do tej szafy',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Kilka minut po dodaniu `advertise-pip` na parze vPC `LEAF-201`/`LEAF-202` dla serwerów single-homed, ruch wewnątrz VLAN działał nadal, ale CAŁY ruch międzypodsieciowy symetrycznego IRB do VM w vPC na `LEAF-201`/`LEAF-202` całkowicie padł.',
        reportedTopology:
          '`APP` (VLAN 101, `LEAF-101`) <-> `SPINE-01` <-> `LEAF-201`/`LEAF-202` (para vPC, `Anycast VIP 10.255.1.250`, włączone `advertise-pip`!).',
        initialConstraints:
          'Pozostaw `advertise-pip` aktywne dla serwerów orphan; napraw niezgodność Router-MAC symetrycznego IRB na `LEAF-201`/`LEAF-202`.'
      },
      stage2Probes: [
        {
          id: 'ev329-p1',
          label: 'Sprawdź Router-MAC w `show bgp l2vpn evpn` dla tras vPC Type-2 i konfigurację `l2vpn evpn` na `LEAF-201`/`202`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): gdy `advertise-pip` na `interface nve1` jest włączone BEZ `advertise virtual-rmac` w `router bgp -> l2vpn evpn`, `LEAF-201` rozgłasza własny fizyczny systemowy Router-MAC (`0022.bdf8.2001`) nawet dla tras Anycast VIP (`10.255.1.250`)! Gdy `LEAF-101` zahaszuje pakiet na `10.255.1.250` i trafi w `LEAF-202`, `LEAF-202` odrzuca ramkę przez obcy MAC systemowy.'
        },
        {
          id: 'ev329-p2',
          label: 'Porównaj `show interface nve1 detail` na `LEAF-202` z adresem systemowym MAC `LEAF-201`',
          analysis:
            'Potwierdza, że `LEAF-202` odrzuca pakiety z systemowym MAC `LEAF-201` dostarczone na wspólny Anycast VIP `10.255.1.250`.'
        },
        {
          id: 'ev329-p3',
          label: 'Sprawdź `show ip route vrf CORP 10.50.200.10` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): tablica routingu wygląda normalnie, bo błąd dotyczy niezgodności Router-MAC w nagłówku VXLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev329-h1',
          label: 'Na `LEAF-201`/`LEAF-202` włączono `advertise-pip` bez `advertise virtual-rmac` w `l2vpn evpn`, przez co trasy Anycast VIP niosą fizyczne systemowe RMAC i są odrzucane przez partnera vPC.',
          feedback:
            'Potwierdzone: `10.255.1.250` przenosi fizyczny Router-MAC `LEAF-201` (`0022.bdf8.2001`), a w BGP brakuje `advertise virtual-rmac`.'
        },
        {
          id: 'ev329-h2',
          label: 'Na `LEAF-201` i `LEAF-202` brakuje `system nve infra-vlans`.',
          feedback:
            'Obalone: awaria wystąpiła dokładnie po dodaniu `advertise-pip`, które wymaga właśnie `advertise virtual-rmac`.'
        },
        {
          id: 'ev329-h3',
          label: 'W L3VNI `50010` VRF `CORP` brakuje `associate-vrf`.',
          feedback:
            'Obalone: L3VNI działał poprawnie przed włączeniem `advertise-pip`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev329-a1',
            label: 'Pozostaw `advertise-pip` bez `advertise virtual-rmac` i wyłącz uplinki OSPF na `LEAF-202`.',
            feedback:
              'Destrukcyjne obejście: zabiera połowę pasma i niszczy redundancję szafy.'
          },
          {
            id: 'ev329-a2',
            label: 'Skonfiguruj `advertise virtual-rmac` pod `router bgp -> address-family l2vpn evpn` na OBU `BL`/`LEAF-201` i `LEAF-202` oraz zweryfikuj wspólny Virtual RMAC na trasach VIP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca pełną zgodność symetrycznego IRB przy użyciu `advertise-pip` w parze vPC.'
          },
          {
            id: 'ev329-a3',
            label: 'Wyłącz `ip forward` na SVI L3VNI na `LEAF-202`.',
            feedback:
              'Zepsuje cały symetryczny IRB na `LEAF-202`.'
          }
        ],
        preconditions: [
          'Zweryfikuj identyczną konfigurację `advertise virtual-rmac` i `advertise-pip` na OBU `LEAF-201` i `LEAF-202`.',
          'Po wdrożeniu potwierdź w `show bgp l2vpn evpn` przejście tras VIP na wspólny Virtual RMAC (`0200.<vip-hex>`).'
        ],
        riskWarning:
          'Dodanie `advertise virtual-rmac` odświeży aktualizacje BGP EVPN na `LEAF-201` i `LEAF-202`, natychmiast poprawiając programowanie Router-MAC na zdalnych Leafach.',
        preventionSummary:
          'Traktuj `interface nve1 -> advertise-pip` oraz `router bgp -> l2vpn evpn -> advertise virtual-rmac` jako nierozłączną parę na vPC VTEP NX-OS.'
      }
    }
  });

  // 330. Redundancy: system nve infra-vlans omission breaking Peer-Link routing
  addSim({
    id: 'evpn-sim-330',
    topicRef: 'cisco/evpn5d2b-red-orphan-peerlink-infra',
    en: {
      title: 'Single-Uplink Loss on vPC VTEP Blackholes External Subnets Even With Healthy Peer-Link SVI',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'When `BL-01` lost all northbound Spine uplinks during a line-card swap, `BL-01` was designed to reach the Spine/fabric via `BL-02` across their vPC Peer-Link (`VLAN 3999` backup underlay SVI). Instead, `BL-01` kept blackholing VXLAN packets and `Vlan3999` failed to carry underlay transit.',
        reportedTopology:
          '`BL-01` (Spine uplinks down, `Po1` Peer-Link up, `Vlan3999` `10.254.99.0/31` OSPF) <-> `BL-02` (Spine uplinks up) <-> `SPINE-01/02`.',
        initialConstraints:
          'Do not convert `Po1` Peer-Link into a non-vPC routed link; make the vPC backup underlay SVI `Vlan3999` pass VXLAN transit cleanly.'
      },
      stage2Probes: [
        {
          id: 'ev330-p1',
          label: 'Inspect `show running-config | include infra-vlans`, `show ip ospf neighbors`, and `show nve vni` on `BL-01` & `BL-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config | include infra-vlans\nshow ip ospf neighbors interface Vlan3999\nshow vpc consistency-parameters global | include infra',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show running-config | include infra-vlans\n' +
            '! Empty! "system nve infra-vlans 3999" is missing!\n' +
            'BL-01# show ip ospf neighbors interface Vlan3999\n' +
            '10.255.0.22  1 FULL/BDR  10.254.99.1  Vlan3999  ! OSPF is FULL, yet ASIC drops VXLAN-encap packets over vPC peer-link SVI!',
          analysis:
            'High-signal isolation (+2 min MTTR): On Nexus 9000 vPC VTEPs, an SVI riding the vPC Peer-Link (`Vlan3999`) used as an underlay backup path CANNOT forward VXLAN-encapsulated frames in hardware unless `system nve infra-vlans 3999` is explicitly configured on both vPC peers!'
        },
        {
          id: 'ev330-p2',
          label: 'Check `show running-config interface Vlan3999` and `Po1` trunk allowed VLANs on `BL-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Vlan3999\nshow interface port-channel1 switchport | include Trunking',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Vlan3999\n' +
            '  mtu 9216\n' +
            '  ip address 10.254.99.0/31\n' +
            '  ip router ospf UNDERLAY area 0.0.0.0\n' +
            'Po1 Trunking VLANs Allowed: 100-500,3999',
          analysis:
            'Confirms `Vlan3999` is properly permitted on `Po1` and carries `mtu 9216` + OSPF, isolating the hardware VXLAN drop strictly to missing `system nve infra-vlans 3999`.'
        },
        {
          id: 'ev330-p3',
          label: 'Run `show vpc brief` on `BL-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vpc brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Po1  up  Peer-link  success',
          analysis:
            'Low-signal detour (+5 min MTTR): `Po1` is operationally Up and passing normal OSPF hellos; only VXLAN encapsulation over the Peer-Link SVI requires `system nve infra-vlans`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev330-h1',
          label: '`BL-01` and `BL-02` omitted `system nve infra-vlans 3999`, preventing NX-OS hardware from forwarding VXLAN-encapsulated underlay packets across the `Vlan3999` vPC Peer-Link SVI.',
          isCorrect: true,
          feedback:
            'Confirmed: `system nve infra-vlans 3999` is missing while `Vlan3999` OSPF is FULL over `Po1`.'
        },
        {
          id: 'ev330-h2',
          label: '`Vlan3999` needs `vn-segment` mapped under `interface nve1`.',
          isCorrect: false,
          feedback:
            'Disproved: an underlay infra-VLAN MUST NEVER have a `vn-segment` VNI mapping; it is pure routed underlay over the Peer-Link.'
        },
        {
          id: 'ev330-h3',
          label: '`BL-01` must enable `ip ospf mtu-ignore` on `Vlan3999`.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF on `Vlan3999` is already `FULL` with `mtu 9216`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev330-a1',
            label: 'Assign `vn-segment 39999` to `vlan 3999` on `BL-01` and `BL-02`.',
            isSafe: false,
            feedback:
              'Invalid and forbidden: infra-VLANs must never be mapped to VXLAN VNIs.'
          },
          {
            id: 'ev330-a2',
            label: 'Configure `system nve infra-vlans 3999` globally on BOTH `BL-01` and `BL-02`, verify vPC global consistency passes, and test VXLAN failover across `Vlan3999` cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: programs the N9K ASIC to allow VXLAN encapsulation/decapsulation across the vPC Peer-Link backup underlay SVI `Vlan3999`.'
          },
          {
            id: 'ev330-a3',
            label: 'Remove `Vlan3999` from `Po1` trunk and shut down `Po1`.',
            isSafe: false,
            feedback:
              'Destructive: breaks the entire vPC domain Peer-Link.'
          }
        ],
        preconditions: [
          'Verify `3999` is NOT used as a client/VNI VLAN anywhere on `BL-01` or `BL-02`.',
          'Apply `system nve infra-vlans 3999` identically on BOTH `BL-01` and `BL-02` (vPC Type-1 consistency parameter).'
        ],
        riskWarning:
          'Configuring `system nve infra-vlans` inconsistently on only one vPC peer creates a vPC global Type-1 mismatch; configure both peers within the same change step.',
        fixCommands:
          '! On BOTH BL-01 and BL-02:\n' +
          'configure terminal\n' +
          ' system nve infra-vlans 3999\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no system nve infra-vlans 3999\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BL-01# show vpc consistency-parameters global | include infra\n' +
          'Nve Infra-Vlans       1   3999         3999\n' +
          '# VXLAN traffic from BL-01 traverses Vlan3999 -> BL-02 -> Spine cleanly when BL-01 uplinks are down.',
        preventionSummary:
          'Include `system nve infra-vlans <backup-svi-vlan>` in every vPC VTEP Peer-Link underlay template and verify it with uplink-loss failover drills.'
      }
    },
    uk: {
      title: 'Втрата аплінка на одному vPC VTEP спричиняє втрату зовнішніх підмереж попри справний SVI на Peer-Link',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Коли `BL-01` втратив усі північні аплінки до Spine під час заміни карти, він мав іти у фабрику через `BL-02` по vPC Peer-Link (`VLAN 3999` резервний SVI underlay). Натомість `BL-01` продовжував губити пакети VXLAN, і `Vlan3999` не пропускав транзит.',
        reportedTopology:
          '`BL-01` (аплінки Spine down, `Po1` Peer-Link up, `Vlan3999` `10.254.99.0/31` OSPF) <-> `BL-02` (аплінки Spine up) <-> `SPINE-01/02`.',
        initialConstraints:
          'Не перетворюйте `Po1` Peer-Link на не-vPC лінк; забезпечте проходження транзитного VXLAN через резервний SVI `Vlan3999`.'
      },
      stage2Probes: [
        {
          id: 'ev330-p1',
          label: 'Перевірити `system nve infra-vlans`, сусідів OSPF на `Vlan3999` і параметри vPC на `BL-01`/`BL-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на vPC VTEP Nexus 9000 SVI на vPC Peer-Link (`Vlan3999`) як резервний шлях underlay НЕ МОЖЕ передавати інкапсульовані кадри VXLAN в апаратурі, доки на обох вузлах vPC явно не налаштовано `system nve infra-vlans 3999`!'
        },
        {
          id: 'ev330-p2',
          label: 'Перевірити конфігурацію `Vlan3999` та дозволені VLAN на `Po1` на `BL-01`',
          analysis:
            'Підтверджує, що `Vlan3999` дозволений на `Po1`, має `mtu 9216` та OSPF — проблема суто у відсутньому `system nve infra-vlans 3999`.'
        },
        {
          id: 'ev330-p3',
          label: 'Виконати `show vpc brief` на `BL-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `Po1` у стані Up і пропускає OSPF hello; лише пересилка VXLAN через Peer-Link SVI вимагає `system nve infra-vlans`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev330-h1',
          label: 'На `BL-01` і `BL-02` пропущено `system nve infra-vlans 3999`, що блокує апаратну пересилку пакетів VXLAN underlay через SVI `Vlan3999` на vPC Peer-Link.',
          feedback:
            'Підтверджено: `system nve infra-vlans 3999` відсутній, хоча OSPF на `Vlan3999` у стані `FULL`.'
        },
        {
          id: 'ev330-h2',
          label: 'На `Vlan3999` потрібно привʼязати `vn-segment` під `interface nve1`.',
          feedback:
            'Спростовано: інфраструктурний VLAN underlay НІКОЛИ не повинен мати `vn-segment` VNI.'
        },
        {
          id: 'ev330-h3',
          label: '`BL-01` потребує `ip ospf mtu-ignore` на `Vlan3999`.',
          feedback:
            'Спростовано: OSPF на `Vlan3999` уже в стані `FULL` із `mtu 9216`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev330-a1',
            label: 'Призначити `vn-segment 39999` на `vlan 3999` на `BL-01` і `BL-02`.',
            feedback:
              'Неприпустимо: інфраструктурні VLAN заборонено привʼязувати до VNI.'
          },
          {
            id: 'ev330-a2',
            label: 'Налаштувати `system nve infra-vlans 3999` глобально на ОБОХ `BL-01` і `BL-02`, перевірити глобальну узгодженість vPC і протестувати резервування через `Vlan3999`.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє ASIC N9K передавати VXLAN через резервний SVI `Vlan3999` на vPC Peer-Link.'
          },
          {
            id: 'ev330-a3',
            label: 'Видалити `Vlan3999` із транку `Po1` і вимкнути `Po1`.',
            feedback:
              'Руйнівно: зламає весь Peer-Link домену vPC.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `3999` не використовується як клієнтський або VNI VLAN на `BL-01`/`BL-02`.',
          'Застосуйте `system nve infra-vlans 3999` однаково на ОБОХ комутаторах vPC (параметр узгодженості Type-1).'
        ],
        riskWarning:
          'Налаштування `system nve infra-vlans` лише на одному сусіді спричинить розбіжність vPC Type-1; застосовуйте на обох в одному вікні.',
        preventionSummary:
          'Додавайте `system nve infra-vlans <backup-svi-vlan>` до кожного шаблону vPC VTEP Peer-Link underlay і тестуйте втрату аплінків.'
      }
    },
    pl: {
      title: 'Utrata uplinku na jednym vPC VTEP odcina zewnętrzne podsieci mimo sprawnego SVI na Peer-Linku',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Gdy `BL-01` stracił wszystkie uplinki do Spine podczas wymiany karty, miał korzystać ze ścieżki zapasowej przez `BL-02` po vPC Peer-Linku (`VLAN 3999` SVI underlay). Mimo to `BL-01` gubił pakiety VXLAN, a `Vlan3999` nie przenosił ruchu.',
        reportedTopology:
          '`BL-01` (uplinki Spine down, `Po1` Peer-Link up, `Vlan3999` `10.254.99.0/31` OSPF) <-> `BL-02` (uplinki Spine up) <-> `SPINE-01/02`.',
        initialConstraints:
          'Nie zmieniaj `Po1` Peer-Link na zwykłe łącze trasowane; spraw, by zapasowy SVI `Vlan3999` poprawnie przenosił ruch VXLAN.'
      },
      stage2Probes: [
        {
          id: 'ev330-p1',
          label: 'Sprawdź `system nve infra-vlans`, sąsiadów OSPF na `Vlan3999` i spójność vPC na `BL-01`/`BL-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na przełącznikach Nexus 9000 vPC VTEP interfejs SVI biegnący po vPC Peer-Linku (`Vlan3999`) jako zapasowa ścieżka underlay NIE MOŻE sprzętowo przekazywać ramek VXLAN, dopóki na obu przełącznikach vPC nie skonfiguruje się jawnie `system nve infra-vlans 3999`!'
        },
        {
          id: 'ev330-p2',
          label: 'Sprawdź konfigurację `Vlan3999` i dozwolone VLAN na `Po1` na `BL-01`',
          analysis:
            'Potwierdza, że `Vlan3999` jest dozwolony na `Po1` oraz ma `mtu 9216` i OSPF — brakuje wyłącznie `system nve infra-vlans 3999`.'
        },
        {
          id: 'ev330-p3',
          label: 'Uruchom `show vpc brief` na `BL-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `Po1` jest Up i przenosi OSPF; wyłącznie ruch VXLAN po SVI Peer-Linku wymaga `system nve infra-vlans`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev330-h1',
          label: 'Na `BL-01` i `BL-02` pominięto `system nve infra-vlans 3999`, co uniemożliwia sprzętowe przekazywanie pakietów VXLAN underlay przez SVI `Vlan3999` na vPC Peer-Linku.',
          feedback:
            'Potwierdzone: `system nve infra-vlans 3999` nie istnieje, choć OSPF na `Vlan3999` ma stan `FULL`.'
        },
        {
          id: 'ev330-h2',
          label: 'Do `Vlan3999` należy przypisać `vn-segment` pod `interface nve1`.',
          feedback:
            'Obalone: VLAN infrastrukturalny underlay NIGDY nie może mieć mapowania `vn-segment` VNI.'
        },
        {
          id: 'ev330-h3',
          label: '`BL-01` wymaga `ip ospf mtu-ignore` na `Vlan3999`.',
          feedback:
            'Obalone: OSPF na `Vlan3999` jest już w stanie `FULL` z `mtu 9216`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev330-a1',
            label: 'Przypisz `vn-segment 39999` do `vlan 3999` na `BL-01` i `BL-02`.',
            feedback:
              'Niedozwolone: sieci infra-VLAN nie mogą być mapowane na VNI.'
          },
          {
            id: 'ev330-a2',
            label: 'Skonfiguruj `system nve infra-vlans 3999` globalnie na OBU `BL-01` i `BL-02`, potwierdź spójność vPC i przetestuj przełączenie awaryjne przez `Vlan3999`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: odblokowuje w układzie ASIC N9K przekazywanie VXLAN przez zapasowy SVI `Vlan3999` na vPC Peer-Linku.'
          },
          {
            id: 'ev330-a3',
            label: 'Usuń `Vlan3999` z trunku `Po1` i wyłącz `Po1`.',
            feedback:
              'Destrukcyjne: zrywa cały Peer-Link domeny vPC.'
          }
        ],
        preconditions: [
          'Potwierdź, że `3999` nie jest używany jako VLAN kliencki ani VNI na `BL-01`/`BL-02`.',
          'Wdróż `system nve infra-vlans 3999` identycznie na OBU partnerach vPC (parametr spójności Type-1).'
        ],
        riskWarning:
          'Włączenie `system nve infra-vlans` tylko na jednym przełączniku vPC wywoła niezgodność Type-1; konfiguruj oba przełączniki w tym samym kroku.',
        preventionSummary:
          'Umieszczaj `system nve infra-vlans <backup-svi-vlan>` w każdym szablonie vPC VTEP Peer-Link underlay i weryfikuj go testami utraty uplinków.'
      }
    }
  });

  // 331. Border Leaf & External Connectivity: Stateful NGFW asymmetric drop across dual Border Leafs
  addSim({
    id: 'evpn-sim-331',
    topicRef: 'cisco/evpn5d2b-bl-stateful-ngfw-integration',
    en: {
      title: 'HTTPS Sessions Crossing East-West Security Zones Drop Half the Time Immediately After Border Expansion',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After adding a second independent stateful NGFW cluster (`NGFW-02` behind `BL-02`, alongside `NGFW-01` behind `BL-01`), cross-VRF HTTPS flows between `VRF APP` and `VRF PCI` succeed on ~50% of TCP connections and hang immediately after SYN-ACK on the other ~50%.',
        reportedTopology:
          '`VRF APP` (`LEAF-101`) -> ECMP Type-5 (`BL-01` -> `NGFW-01`, `BL-02` -> `NGFW-02` — non-clustered independent state tables!) -> `VRF PCI` (`LEAF-201`).',
        initialConstraints:
          'Do not disable stateful TCP inspection on `NGFW-01`/`NGFW-02`; eliminate asymmetric Border Leaf routing cleanly.'
      },
      stage2Probes: [
        {
          id: 'ev331-p1',
          label: 'Inspect `show ip route vrf APP` on `LEAF-101`, `show ip route vrf PCI` on `LEAF-201`, and NGFW session drop logs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip route vrf APP 10.95.0.0/24\nshow ip route vrf PCI 10.40.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show ip route vrf APP 10.95.0.0/24\n' +
            '10.95.0.0/24, ubest/mbest: 2/0\n' +
            '    *via 10.255.1.21%default (BL-01 -> NGFW-01)\n' +
            '    *via 10.255.1.22%default (BL-02 -> NGFW-02)\n' +
            'LEAF-201# show ip route vrf PCI 10.40.0.0/24\n' +
            '10.40.0.0/24, ubest/mbest: 2/0\n' +
            '    *via 10.255.1.21%default (BL-01 -> NGFW-01)\n' +
            '    *via 10.255.1.22%default (BL-02 -> NGFW-02)\n' +
            '# NGFW-02 logs: tcp_non_syn_drop — received SYN-ACK without SYN!',
          analysis:
            'High-signal isolation (+2 min MTTR): `LEAF-101` ECMP-hashes outbound SYN onto `BL-01 -> NGFW-01`, while `LEAF-201` independently ECMP-hashes return SYN-ACK onto `BL-02 -> NGFW-02`. Because `NGFW-01` and `NGFW-02` do not share stateful session tables (active-active independent firewalls), `NGFW-02` drops the return SYN-ACK (`tcp_non_syn_drop`)!'
        },
        {
          id: 'ev331-p2',
          label: 'Check BGP local-preference / MED / AS-path on `BL-01` vs `BL-02` Type-5 routes',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn 10.95.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01 and BL-02 both advertise 10.95.0.0/24 and 10.40.0.0/24 with identical localpref 100 and MED 0 (equal-cost multipath).',
          analysis:
            'Confirms both Border Leafs advertise equal-cost BGP EVPN Type-5 routes into both `APP` and `PCI` VRFs, guaranteeing 50% cross-firewall asymmetry.'
        },
        {
          id: 'ev331-p3',
          label: 'Run `show nve peers` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10.255.1.21  Up\n' +
            'nve1  10.255.1.22  Up',
          analysis:
            'Low-signal detour (+5 min MTTR): VXLAN transport to both Border Leafs is completely healthy; the drop happens inside the stateful NGFW upon asymmetric forward/reverse path hashing.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev331-h1',
          label: 'Equal-cost Type-5 advertisements from `BL-01` and `BL-02` split forward and return flows across two independent stateful firewalls (`NGFW-01` vs `NGFW-02`), causing `tcp_non_syn_drop`.',
          isCorrect: true,
          feedback:
            'Confirmed: both VRFs show 2-way ECMP across `BL-01` and `BL-02` while `NGFW-02` logs `tcp_non_syn_drop`.'
        },
        {
          id: 'ev331-h2',
          label: 'VXLAN UDP entropy hashing is disabled on `LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: the asymmetry is at the L3 EVPN Type-5 ECMP level across two separate stateful firewalls.'
        },
        {
          id: 'ev331-h3',
          label: '`NGFW-02` lacks a route back to `10.40.0.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: `NGFW-02` explicitly received and inspected the SYN-ACK packet—and dropped it due to missing stateful SYN session.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev331-a1',
            label: 'Enable asymmetric bypass (`disable TCP state check`) on both `NGFW-01` and `NGFW-02`.',
            isSafe: false,
            feedback:
              'Severe security risk: destroys stateful L4/L7 firewall inspection and violates constraints.'
          },
          {
            id: 'ev331-a2',
            label: 'Enforce deterministic symmetric active/standby routing across the Border pair (set higher BGP `local-preference` e.g. `200` on `BL-01` / `NGFW-01` outbound to EVPN for BOTH `APP` and `PCI` VRFs, keeping `BL-02` / `NGFW-02` at `100` as warm backup—or cluster NGFWs into shared-state HA/vPC behind both Borders), and verify 100% session symmetry.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: guarantees forward and return packets always traverse the exact same stateful firewall (`NGFW-01`), failing over deterministically to `NGFW-02` only if `NGFW-01`/`BL-01` fails.'
          },
          {
            id: 'ev331-a3',
            label: 'Disable BGP EVPN on `BL-02` completely.',
            isSafe: false,
            feedback:
              'Eliminates redundancy instead of keeping `BL-02`/`NGFW-02` as deterministic standby.'
          }
        ],
        preconditions: [
          'Verify `BL-01` and `NGFW-01` have bandwidth headroom for 100% of `APP <-> PCI` traffic in active/standby mode (or plan Active/Active per-VRF-pair affinity where VRF-set A prefers `BL-01` and VRF-set B prefers `BL-02`, OR hardware HA session sync between firewalls).',
          'Confirm both forward (`APP -> PCI`) and reverse (`PCI -> APP`) policies consistently prefer `BL-01` (`local-preference 200`).'
        ],
        riskWarning:
          'Raising `local-preference 200` on `BL-01` Type-5 routes immediately converges all Leafs onto `BL-01 -> NGFW-01` (existing asymmetric stalled sessions will clear on TCP retry).',
        fixCommands:
          '! On BL-01 (deterministic primary for APP & PCI VRF Type-5):\n' +
          'configure terminal\n' +
          ' route-map PREFER-BL01 permit 10\n' +
          '  set local-preference 200\n' +
          ' router bgp 65001\n' +
          '  vrf APP\n' +
          '   address-family ipv4 unicast\n' +
          '    network 10.95.0.0/24 route-map PREFER-BL01\n' +
          '    advertise l2vpn evpn\n' +
          '! Apply matching route-map PREFER-BL01 to VRF-Lite inbound/redistribution for both APP and PCI on BL-01',
        rollbackCommands:
          'configure terminal\n' +
          ' route-map PREFER-BL01 permit 10\n' +
          '  set local-preference 100\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'LEAF-101# show ip route vrf APP 10.95.0.0/24\n' +
          '10.95.0.0/24, ubest/mbest: 1/0, *via 10.255.1.21%default (BL-01, localpref 200)\n' +
          'LEAF-201# show ip route vrf PCI 10.40.0.0/24\n' +
          '10.40.0.0/24, ubest/mbest: 1/0, *via 10.255.1.21%default (BL-01, localpref 200)',
        preventionSummary:
          'Never deploy active/active ECMP across independent stateful firewalls without session state-sync; use deterministic `local-preference` symmetry (or HA-clustered firewalls behind vPC).'
      }
    },
    uk: {
      title: 'HTTPS-сесії між зонами безпеки обриваються у половині випадків одразу після розширення Border-пари',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після додавання другого незалежного stateful NGFW (`NGFW-02` за `BL-02`, поруч із `NGFW-01` за `BL-01`), між-VRF HTTPS-зʼєднання між `VRF APP` і `VRF PCI` працюють у ~50% випадків і зависають одразу після SYN-ACK в іншій половині.',
        reportedTopology:
          '`VRF APP` (`LEAF-101`) -> ECMP Type-5 (`BL-01` -> `NGFW-01`, `BL-02` -> `NGFW-02` — незалежні таблиці станів!) -> `VRF PCI` (`LEAF-201`).',
        initialConstraints:
          'Не вимикайте stateful-перевірку TCP на `NGFW-01`/`NGFW-02`; детерміновано усуньте асиметричну маршрутизацію через Border Leaf.'
      },
      stage2Probes: [
        {
          id: 'ev331-p1',
          label: 'Перевірити `show ip route vrf APP` на `LEAF-101`, `show ip route vrf PCI` на `LEAF-201` і логи NGFW',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `LEAF-101` балансує вихідний SYN на `BL-01 -> NGFW-01`, а `LEAF-201` балансує зворотний SYN-ACK на `BL-02 -> NGFW-02`. Оскільки `NGFW-01` та `NGFW-02` не синхронізують стани сесій, `NGFW-02` відкидає зворотний SYN-ACK (`tcp_non_syn_drop`)!'
        },
        {
          id: 'ev331-p2',
          label: 'Перевірити BGP `local-preference` / MED для маршрутів Type-5 `BL-01` і `BL-02`',
          analysis:
            'Підтверджує, що обидва Border Leaf оголошують рівнозначні маршрути Type-5 в обидва VRF, що гарантує 50% асиметрії.'
        },
        {
          id: 'ev331-p3',
          label: 'Виконати `show nve peers` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): транспорт VXLAN до обох Border Leaf справний; відкидання стається всередині stateful NGFW.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev331-h1',
          label: 'Рівнозначні анонси Type-5 від `BL-01` і `BL-02` розщеплюють прямий та зворотний потоки між двома незалежними stateful NGFW, викликаючи `tcp_non_syn_drop`.',
          feedback:
            'Підтверджено: обидва VRF показують 2-шляховий ECMP через `BL-01` і `BL-02`, а `NGFW-02` логує `tcp_non_syn_drop`.'
        },
        {
          id: 'ev331-h2',
          label: 'На `LEAF-101` вимкнено ентропійне хешування UDP VXLAN.',
          feedback:
            'Спростовано: асиметрія виникає на рівні ECMP EVPN Type-5 між двома окремими брандмауерами.'
        },
        {
          id: 'ev331-h3',
          label: '`NGFW-02` не має зворотного маршруту до `10.40.0.0/24`.',
          feedback:
            'Спростовано: `NGFW-02` отримав і перевірив SYN-ACK, але відкинув його через відсутність стану SYN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev331-a1',
            label: 'Вимкнути перевірку стану TCP (asymmetric bypass) на обох `NGFW-01` і `NGFW-02`.',
            feedback:
              'Серйозний ризик безпеки: руйнує stateful-інспекцію L4/L7 і порушує обмеження.'
          },
          {
            id: 'ev331-a2',
            label: 'Впровадити детермінований симетричний active/standby (вищий BGP `local-preference 200` на `BL-01`/`NGFW-01` для ОБОХ `APP` і `PCI` VRF, залишивши `BL-02` із `100` як резерв — або кластеризувати NGFW із синхронізацією станів).',
            feedback:
              'Затверджене детерміноване виправлення: гарантує проходження прямого та зворотного трафіку через один і той самий stateful NGFW.'
          },
          {
            id: 'ev331-a3',
            label: 'Повністю вимкнути BGP EVPN на `BL-02`.',
            feedback:
              'Позбавляє резервування замість утримання `BL-02`/`NGFW-02` у теплому резерві.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `BL-01` і `NGFW-01` витримують 100% навантаження `APP <-> PCI` (або використовуйте афінність по парах VRF чи апаратну синхронізацію HA між NGFW).',
          'Застосуйте однаковий `local-preference 200` на `BL-01` для обох напрямків (`APP` і `PCI`).'
        ],
        riskWarning:
          'Підняття `local-preference 200` на `BL-01` миттєво переведе всі Leaf на `BL-01 -> NGFW-01` (завислі асиметричні сесії очистяться при повторі TCP).',
        preventionSummary:
          'Ніколи не використовуйте active/active ECMP через незалежні stateful NGFW без синхронізації сесій; забезпечуйте симетрію через `local-preference` або HA-кластер.'
      }
    },
    pl: {
      title: 'Sesje HTTPS między strefami bezpieczeństwa zrywają w połowie przypadków po rozbudowie pary Border',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po dodaniu drugiego niezależnego firewalla stateful (`NGFW-02` za `BL-02`, obok `NGFW-01` za `BL-01`), ruch HTTPS między `VRF APP` a `VRF PCI` udaje się w ~50% prób, a w pozostałych ~50% zawiesza się zaraz po SYN-ACK.',
        reportedTopology:
          '`VRF APP` (`LEAF-101`) -> ECMP Type-5 (`BL-01` -> `NGFW-01`, `BL-02` -> `NGFW-02` — niezależne tablice stanów!) -> `VRF PCI` (`LEAF-201`).',
        initialConstraints:
          'Nie wyłączaj stanowej inspekcji TCP na `NGFW-01`/`NGFW-02`; wyeliminuj asymetrię trasowania na Border Leafach.'
      },
      stage2Probes: [
        {
          id: 'ev331-p1',
          label: 'Sprawdź `show ip route vrf APP` na `LEAF-101`, `show ip route vrf PCI` na `LEAF-201` i logi NGFW',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `LEAF-101` kieruje wychodzący SYN na `BL-01 -> NGFW-01`, podczas gdy `LEAF-201` niezależnie kieruje zwrotny SYN-ACK na `BL-02 -> NGFW-02`. Ponieważ `NGFW-01` i `NGFW-02` nie synchronizują sesji, `NGFW-02` odrzuca zwrotny SYN-ACK (`tcp_non_syn_drop`)!'
        },
        {
          id: 'ev331-p2',
          label: 'Sprawdź `local-preference` / MED BGP dla tras Type-5 z `BL-01` i `BL-02`',
          analysis:
            'Potwierdza, że oba Border Leafy rozgłaszają równorzędne trasy Type-5 do obu VRF, gwarantując 50% asymetrii.'
        },
        {
          id: 'ev331-p3',
          label: 'Uruchom `show nve peers` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): transport VXLAN do obu Border Leafów działa poprawnie; odrzucenie następuje w firewallu stateful przy asymetrycznej ścieżce.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev331-h1',
          label: 'Równokosztowe rozgłoszenia Type-5 z `BL-01` i `BL-02` dzielą ruch tam i z powrotem między dwa niezależne firewalle stateful (`NGFW-01` vs `NGFW-02`), powodując `tcp_non_syn_drop`.',
          feedback:
            'Potwierdzone: oba VRF pokazują 2-ścieżkowy ECMP przez `BL-01` i `BL-02`, a `NGFW-02` loguje `tcp_non_syn_drop`.'
        },
        {
          id: 'ev331-h2',
          label: 'Na `LEAF-101` wyłączono haszowanie entropii UDP VXLAN.',
          feedback:
            'Obalone: asymetria wynika z ECMP EVPN Type-5 między dwoma niezależnymi firewallami.'
        },
        {
          id: 'ev331-h3',
          label: '`NGFW-02` nie ma trasy powrotnej do `10.40.0.0/24`.',
          feedback:
            'Obalone: `NGFW-02` odebrał i przeanalizował pakiet SYN-ACK, odrzucając go z powodu braku stanu SYN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev331-a1',
            label: 'Wyłącz sprawdzanie stanu TCP (asymmetric bypass) na obu `NGFW-01` i `NGFW-02`.',
            feedback:
              'Poważna luka bezpieczeństwa: znosi stanową inspekcję L4/L7 i łamie wymagania.'
          },
          {
            id: 'ev331-a2',
            label: 'Wymuś deterministyczną symetrię active/standby na parze Border (ustaw wyższy BGP `local-preference 200` na `BL-01`/`NGFW-01` dla OBU VRF `APP` i `PCI`, utrzymując `BL-02` z `100` jako zapas — lub złącz NGFW w klaster HA ze synchronizacją stanów).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: gwarantuje przechodzenie ruchu w obie strony przez ten sam stanowy firewall.'
          },
          {
            id: 'ev331-a3',
            label: 'Całkowicie wyłącz BGP EVPN na `BL-02`.',
            feedback:
              'Likwiduje redundancję zamiast pozostawienia `BL-02`/`NGFW-02` jako deterministycznego zapasu.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `BL-01` i `NGFW-01` mają zapas pasma na 100% ruchu `APP <-> PCI` (lub użyj klasteryzacji HA ze synchronizacją sesji między firewallami).',
          'Zastosuj spójnie `local-preference 200` na `BL-01` dla obu kierunków (`APP` i `PCI`).'
        ],
        riskWarning:
          'Podniesienie `local-preference 200` na `BL-01` natychmiast skieruje wszystkie Leafy na `BL-01 -> NGFW-01` (zawieszone sesje asymetryczne zamkną się przy ponowieniu TCP).',
        preventionSummary:
          'Nigdy nie stosuj ECMP active/active przez niezależne firewalle stanowe bez synchronizacji sesji; wymuszaj symetrię przez `local-preference` lub klaster HA.'
      }
    }
  });

  // 332. Border Leaf & External Connectivity: Border missing return summary to SD-WAN/Campus
  addSim({
    id: 'evpn-sim-332',
    topicRef: 'cisco/evpn5d2b-bl-wan-sdwan-campus-handoff',
    en: {
      title: 'Branch SD-WAN Sites Can Reach Only Legacy Server Subnets After EVPN Border Cutover',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After migrating `SDWAN-HUB-01` onto Border Leaf `BL-01` via VRF-Lite eBGP, branches can reach older subnets (`10.20.0.0/16`), yet every connection to newly deployed EVPN VLANs (`10.33.10.0/24` on `LEAF-101`, `10.33.20.0/24` on `LEAF-102`) fails—even though `BL-01` has `/32` EVPN Type-2 routes for those VMs.',
        reportedTopology:
          '`Branch-Users` -> `SDWAN-HUB-01` (eBGP VRF-Lite AS `65200`) <-> `BL-01` (`VRF CORP`, AS `65001`) <-> `SPINE-01` <-> `LEAF-101/102` (`10.33.10.0/24`, `10.33.20.0/24`).',
        initialConstraints:
          'Do not flood thousands of volatile `/32` EVPN Type-2 host routes into SD-WAN OMP/branches; advertise a clean aggregate summary from `BL-01` safely.'
      },
      stage2Probes: [
        {
          id: 'ev332-p1',
          label: 'Inspect `show bgp ipv4 unicast vrf CORP neighbors 10.254.88.2 advertised-routes` on `BL-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bgp ipv4 unicast vrf CORP neighbors 10.254.88.2 advertised-routes\nshow running-config bgp | section "vrf CORP"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show bgp ipv4 unicast vrf CORP neighbors 10.254.88.2 advertised-routes\n' +
            '*> 10.20.0.0/16   0.0.0.0\n' +
            '! 10.33.0.0/16 (or 10.33.10.0/24, 10.33.20.0/24) is COMPLETELY ABSENT toward SDWAN-HUB-01!\n' +
            'BL-01# show running-config bgp | section "vrf CORP"\n' +
            '  vrf CORP\n' +
            '    address-family ipv4 unicast\n' +
            '      aggregate-address 10.33.0.0/16 summary-only\n' +
            '      ! No contributing 10.33.x.x routes exist on BL-01 if Vlan3310/3320 are not on BL-01 OR Type-2 /32s were filtered!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BL-01` configured `aggregate-address 10.33.0.0/16 summary-only` without any local or EVPN-imported `/24` or `/32` contributing route (Wait: `BL-01` holds `/32` Type-2s if it imports `VRF CORP`, OR `route-map TO-SDWAN` blocks `/32` AND `aggregate-address` was omitted/lacks a Null0 pull-up route when `BL-01` doesn’t host those VLANs!). Specifically, `BL-01`’s outbound `route-map` to `SDWAN-HUB-01` filters `/32` host routes (good) AND `10.33.0.0/16` summary has no `Null0` static/aggregate or `BL-01` omitted `aggregate-address 10.33.0.0/16 summary-only`!'
        },
        {
          id: 'ev332-p2',
          label: 'Verify `show ip route vrf CORP 10.33.10.15` and `show running-config route-map TO-SDWAN` on `BL-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route vrf CORP 10.33.10.15\nshow running-config route-map TO-SDWAN',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show ip route vrf CORP 10.33.10.15\n' +
            '10.33.10.15/32, *via 10.255.1.1%default, segid 50010\n' +
            'BL-01# show running-config route-map TO-SDWAN\n' +
            'route-map TO-SDWAN permit 10\n' +
            '  match ip address prefix-list ALLOWED-SUMMARIES\n' +
            '! prefix-list ALLOWED-SUMMARIES permits /16-/24 only (drops /32s!), while 10.33.0.0/16 summary was never originated on BL-01!',
          analysis:
            'Confirms `BL-01` has `/32` EVPN host routes for `10.33.10.15`, `TO-SDWAN` drops `/32`s intentionally, and no `/16` or `/24` summary for `10.33.0.0/16` was generated on `BL-01`.'
        },
        {
          id: 'ev332-p3',
          label: 'Check `show bgp ipv4 unicast vrf CORP summary` on `BL-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp ipv4 unicast vrf CORP summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.254.88.2   65200  Established  PfxRcd: 42',
          analysis:
            'Low-signal detour (+5 min MTTR): The VRF-Lite eBGP peering is Established; the issue is outbound summary origination for `10.33.0.0/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev332-h1',
          label: '`BL-01` filters EVPN `/32` Type-2 routes toward `SDWAN-HUB-01` via `TO-SDWAN`, while no `/16` or `/24` summary route (`aggregate-address 10.33.0.0/16 summary-only` or backed `Null0` summary) was originated for the new EVPN pod subnets.',
          isCorrect: true,
          feedback:
            'Confirmed: `advertised-routes` to `10.254.88.2` omits `10.33.0.0/16`, `TO-SDWAN` permits `/16-/24` only, and `BL-01` never originated the `10.33.0.0/16` summary.'
        },
        {
          id: 'ev332-h2',
          label: '`LEAF-101` failed to advertise `10.33.10.15` into `l2vpn evpn`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route vrf CORP 10.33.10.15` on `BL-01` clearly shows the `/32` EVPN route via `10.255.1.1`.'
        },
        {
          id: 'ev332-h3',
          label: '`BL-01` needs `retain route-target all` to send routes to `SDWAN-HUB-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `BL-01` already imports `VRF CORP` routes; `retain route-target all` is for Spine Route Reflectors.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev332-a1',
            label: 'Change `ALLOWED-SUMMARIES` on `BL-01` to permit all `/32` EVPN Type-2 routes directly into `SDWAN-HUB-01` and OMP.',
            isSafe: false,
            feedback:
              'Dangerous and violates constraint: floods volatile per-VM `/32` mobility updates into SD-WAN OMP and remote branches.'
          },
          {
            id: 'ev332-a2',
            label: 'Configure `aggregate-address 10.33.0.0/16 summary-only` (or a tracked `Null0` summary `ip route vrf CORP 10.33.0.0/16 Null0 250` + `network 10.33.0.0/16` with `TO-SDWAN` permitting `10.33.0.0/16`—and NOT advertising `10.33.0.0/16` back into EVPN unless desired, keeping `/32` Type-2s in fabric), then verify `SDWAN-HUB-01` receives `10.33.0.0/16`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: presents a stable `10.33.0.0/16` summary to SD-WAN/branches while keeping `/32` EVPN Type-2 host mobility isolated inside the DC fabric.'
          },
          {
            id: 'ev332-a3',
            label: 'Stretch `VLAN 3310` and `VLAN 3320` Layer-2 SVIs onto `BL-01` purely to advertise `/24` connected routes.',
            isSafe: false,
            feedback:
              'Unnecessary operational sprawl: Border Leafs should stay clean L3 gateways without stretching every pod L2VNI onto the border.'
          }
        ],
        preconditions: [
          'Confirm `10.33.0.0/16` belongs exclusively to this DC fabric so summarizing it to SD-WAN does not hijack another site’s prefixes.',
          'Ensure `10.33.0.0/16` `Null0` fallback (AD `250`) only advertises outbound toward `SDWAN-HUB-01` (`no` re-injection or safe LPM inside `BL-01` where `/32` EVPN routes win over `/16 Null0`), and mirror on `BL-02` if dual Border.'
        ],
        riskWarning:
          'When using a `Null0` + `network` or `aggregate-address summary-only` summary on `BL-01`, verify `10.33.0.0/16` is NOT accidentally injected into another Border Leaf with wrong preference.',
        fixCommands:
          '! On BL-01 (and BL-02 with appropriate local-pref if dual Border):\n' +
          'configure terminal\n' +
          ' ip prefix-list ALLOWED-SUMMARIES seq 20 permit 10.33.0.0/16\n' +
          ' router bgp 65001\n' +
          '  vrf CORP\n' +
          '   address-family ipv4 unicast\n' +
          '    aggregate-address 10.33.0.0/16 summary-only\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65001\n' +
          '  vrf CORP\n' +
          '   address-family ipv4 unicast\n' +
          '    no aggregate-address 10.33.0.0/16 summary-only\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BL-01# show bgp ipv4 unicast vrf CORP neighbors 10.254.88.2 advertised-routes\n' +
          '*> 10.20.0.0/16   0.0.0.0\n' +
          '*> 10.33.0.0/16   0.0.0.0\n' +
          '# Branch ping to 10.33.10.15 succeeds while 0 host /32 routes enter SDWAN-HUB-01.',
        preventionSummary:
          'Pair outbound `/32` Type-2 filtering on Border-to-WAN handoffs with explicit `/16`–`/22` `aggregate-address ... summary-only` blocks for every DC pod range.'
      }
    },
    uk: {
      title: 'Філії SD-WAN мають доступ лише до старих серверних підмереж після перемикання Border EVPN',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після перенесення `SDWAN-HUB-01` на Border Leaf `BL-01` через VRF-Lite eBGP, філії бачать старі підмережі (`10.20.0.0/16`), але жодне зʼєднання до нових VLAN EVPN (`10.33.10.0/24` на `LEAF-101`, `10.33.20.0/24` на `LEAF-102`) не працює, хоча `BL-01` має `/32` Type-2 маршрути до цих ВМ.',
        reportedTopology:
          '`Branch-Users` -> `SDWAN-HUB-01` (eBGP VRF-Lite AS `65200`) <-> `BL-01` (`VRF CORP`, AS `65001`) <-> `SPINE-01` <-> `LEAF-101/102` (`10.33.10.0/24`, `10.33.20.0/24`).',
        initialConstraints:
          'Не передавайте тисячі мінливих `/32` EVPN Type-2 маршрутів у SD-WAN OMP; оголосіть стабільну агреговану підмережу з `BL-01`.'
      },
      stage2Probes: [
        {
          id: 'ev332-p1',
          label: 'Перевірити `advertised-routes` до `10.254.88.2` (`SDWAN-HUB-01`) та конфіг `vrf CORP` у BGP на `BL-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): вихідна політика `TO-SDWAN` на `BL-01` відфільтровує хостові `/32` (правильно), проте агрегатний маршрут `10.33.0.0/16` не оголошується у бік `SDWAN-HUB-01` (або відсутній у `ALLOWED-SUMMARIES` / `aggregate-address`).'
        },
        {
          id: 'ev332-p2',
          label: 'Перевірити `show ip route vrf CORP 10.33.10.15` і `route-map TO-SDWAN` на `BL-01`',
          analysis:
            'Підтверджує, що `BL-01` бачить `/32` EVPN-маршрути (`10.33.10.15`), `TO-SDWAN` пропускає лише `/16-/24`, але сумарний блок `10.33.0.0/16` не згенеровано.'
        },
        {
          id: 'ev332-p3',
          label: 'Перевірити `show bgp ipv4 unicast vrf CORP summary` на `BL-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): піринг eBGP VRF-Lite уже в стані `Established`; проблема в генерації вихідного сумарного маршруту `10.33.0.0/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev332-h1',
          label: '`BL-01` фільтрує хостові `/32` Type-2 на виході до `SDWAN-HUB-01`, але не генерує та не дозволяє сумарний блок `10.33.0.0/16` для нових підмереж EVPN.',
          feedback:
            'Підтверджено: у `advertised-routes` відсутній `10.33.0.0/16`, `TO-SDWAN` пропускає лише `/16-/24`, і агрегат `10.33.0.0/16` не сформовано.'
        },
        {
          id: 'ev332-h2',
          label: '`LEAF-101` не оголосив `10.33.10.15` у `l2vpn evpn`.',
          feedback:
            'Спростовано: `show ip route vrf CORP 10.33.10.15` на `BL-01` чітко показує маршрут через `10.255.1.1`.'
        },
        {
          id: 'ev332-h3',
          label: '`BL-01` потребує `retain route-target all` для надсилання маршрутів на `SDWAN-HUB-01`.',
          feedback:
            'Спростовано: `BL-01` уже імпортує VRF `CORP`; `retain route-target all` потрібен на Spine RR.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev332-a1',
            label: 'Дозволити всі `/32` маршрути Type-2 у `ALLOWED-SUMMARIES` прямо до `SDWAN-HUB-01` та OMP.',
            feedback:
              'Небезпечно й порушує обмеження: заллє SD-WAN OMP та філії мінливими `/32` маршрутами міграції ВМ.'
          },
          {
            id: 'ev332-a2',
            label: 'Налаштувати `aggregate-address 10.33.0.0/16 summary-only` на `BL-01` (та дозволити `10.33.0.0/16` у `ALLOWED-SUMMARIES`), перевіривши отримання сумарного префікса на `SDWAN-HUB-01` без витоку `/32`.',
            feedback:
              'Затверджене детерміноване виправлення: надає SD-WAN стабільний сумарний маршрут `10.33.0.0/16`, ізолюючи `/32` мобільність усередині ЦОД.'
          },
          {
            id: 'ev332-a3',
            label: 'Розтягнути `VLAN 3310` і `VLAN 3320` на `BL-01` лише заради анонсу `/24`.',
            feedback:
              'Недоцільно: Border Leaf має залишатися чистим L3-шлюзом без розтягування кожного L2VNI.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `10.33.0.0/16` належить виключно цьому ЦОД, щоб агрегат не перехопив інший сайт.',
          'За потреби дзеркально налаштуйте на `BL-02`.'
        ],
        riskWarning:
          'При використанні `aggregate-address 10.33.0.0/16 summary-only` переконайтеся, що префікс `10.33.0.0/16` має правильні атрибути для виходу на SD-WAN без зациклення.',
        preventionSummary:
          'Поєднуйте фільтрацію `/32` Type-2 на межі WAN із детермінованим агрегуванням `aggregate-address ... summary-only` для кожного адресного блоку ЦОД.'
      }
    },
    pl: {
      title: 'Oddziały SD-WAN osiągają jedynie starsze podsieci serwerowe po przełączeniu granicy EVPN',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po migracji `SDWAN-HUB-01` na Border Leaf `BL-01` przez VRF-Lite eBGP, oddziały osiągają starsze podsieci (`10.20.0.0/16`), ale każde połączenie do nowych sieci VLAN EVPN (`10.33.10.0/24` na `LEAF-101`, `10.33.20.0/24` na `LEAF-102`) zawodzi, mimo że `BL-01` ma trasy `/32` Type-2 do tych VM.',
        reportedTopology:
          '`Branch-Users` -> `SDWAN-HUB-01` (eBGP VRF-Lite AS `65200`) <-> `BL-01` (`VRF CORP`, AS `65001`) <-> `SPINE-01` <-> `LEAF-101/102` (`10.33.10.0/24`, `10.33.20.0/24`).',
        initialConstraints:
          'Nie wpuszczaj tysięcy zmiennych tras hostów `/32` EVPN Type-2 do SD-WAN OMP/oddziałów; rozgłoś czysty prefiks sumaryczny z `BL-01`.'
      },
      stage2Probes: [
        {
          id: 'ev332-p1',
          label: 'Sprawdź `advertised-routes` do `10.254.88.2` (`SDWAN-HUB-01`) i sekcję `vrf CORP` w BGP na `BL-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): polityka wychodząca `TO-SDWAN` na `BL-01` celowo blokuje trasy `/32`, lecz brakuje rozgłoszenia zagregowanego prefiksu `10.33.0.0/16` w stronę `SDWAN-HUB-01` (brak wpisu w `ALLOWED-SUMMARIES` / brak agregacji).'
        },
        {
          id: 'ev332-p2',
          label: 'Sprawdź `show ip route vrf CORP 10.33.10.15` i `route-map TO-SDWAN` na `BL-01`',
          analysis:
            'Potwierdza, że `BL-01` posiada trasy `/32` EVPN (`10.33.10.15`), `TO-SDWAN` przepuszcza jedynie `/16-/24`, a agregat `10.33.0.0/16` nie jest rozgłaszany.'
        },
        {
          id: 'ev332-p3',
          label: 'Sprawdź `show bgp ipv4 unicast vrf CORP summary` na `BL-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sesja eBGP VRF-Lite ma stan `Established`; brakuje wyłącznie wychodzącej agregacji `10.33.0.0/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev332-h1',
          label: '`BL-01` filtruje trasy hostów `/32` Type-2 do `SDWAN-HUB-01` w `TO-SDWAN`, lecz nie wygenerował ani nie dopuścił prefiksu sumarycznego `10.33.0.0/16` dla nowych podsieci EVPN.',
          feedback:
            'Potwierdzone: `advertised-routes` pomija `10.33.0.0/16`, `TO-SDWAN` przepuszcza tylko `/16-/24`, a agregat `10.33.0.0/16` nie powstał.'
        },
        {
          id: 'ev332-h2',
          label: '`LEAF-101` nie rozgłosił `10.33.10.15` do `l2vpn evpn`.',
          feedback:
            'Obalone: `show ip route vrf CORP 10.33.10.15` na `BL-01` wyraźnie pokazuje trasę przez `10.255.1.1`.'
        },
        {
          id: 'ev332-h3',
          label: '`BL-01` wymaga `retain route-target all` do wysyłania tras do `SDWAN-HUB-01`.',
          feedback:
            'Obalone: `BL-01` już importuje VRF `CORP`; `retain route-target all` służy dla Spine RR.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev332-a1',
            label: 'Przepuść wszystkie trasy `/32` EVPN Type-2 w `ALLOWED-SUMMARIES` bezpośrednio do `SDWAN-HUB-01` i OMP.',
            feedback:
              'Niebezpieczne i łamie ograniczenie: zaleje SD-WAN OMP i oddziały zmiennymi trasami `/32`.'
          },
          {
            id: 'ev332-a2',
            label: 'Skonfiguruj `aggregate-address 10.33.0.0/16 summary-only` na `BL-01` (oraz dopuść `10.33.0.0/16` w `ALLOWED-SUMMARIES`), potwierdzając odbiór sumarycznego prefiksu na `SDWAN-HUB-01` bez wycieku `/32`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wystawia stabilny agregat `10.33.0.0/16` do SD-WAN, zamykając mobilność `/32` wewnątrz centrum danych.'
          },
          {
            id: 'ev332-a3',
            label: 'Rozciągnij `VLAN 3310` i `VLAN 3320` na `BL-01` wyłącznie w celu rozgłoszenia `/24`.',
            feedback:
              'Zbędne rozpraszanie L2: Border Leaf powinien pozostać czystą bramą L3 bez rozciągania wszystkich L2VNI.'
          }
        ],
        preconditions: [
          'Potwierdź, że `10.33.0.0/16` należy wyłącznie do tego centrum danych, aby sumaryzacja nie przechwyciła innego oddziału.',
          'W razie pary Border powiel konfigurację na `BL-02`.'
        ],
        riskWarning:
          'Przy użyciu `aggregate-address 10.33.0.0/16 summary-only` upewnij się, że prefiks ma poprawne atrybuty i nie wywoła pętli z zewnętrznym routingiem.',
        preventionSummary:
          'Łącz filtrowanie `/32` Type-2 na styku WAN z jawną agregacją `aggregate-address ... summary-only` dla każdego bloku adresowego podów.'
      }
    }
  });

  // 333. Border Leaf & External Connectivity: Shared DNS VRF-Lite missing return RT
  addSim({
    id: 'evpn-sim-333',
    topicRef: 'cisco/evpn5d2b-bl-shared-services-dns-ad',
    en: {
      title: 'Manufacturing Tenant Cannot Resolve Internal DNS While Corporate Tenant Queries Succeed Normally',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Central DNS/AD resolvers (`10.200.10.10-11` inside `VRF SHARED`) live behind Border Leaf `BL-01`. `VRF CORP` clients resolve internal names cleanly, yet newly onboarded `VRF MFG` clients on `LEAF-101` time out on every DNS query—even though `LEAF-101` shows `10.200.10.0/24` in `show ip route vrf MFG`!',
        reportedTopology:
          '`MFG-CLIENT` (`10.40.50.25`, `VRF MFG`, L3VNI `50040`) -> `LEAF-101` <-> `SPINE-01` <-> `BL-01` (`VRF SHARED`, L3VNI `50200`) -> `DNS-01` (`10.200.10.10`).',
        initialConstraints:
          'Do not merge `VRF MFG` and `VRF CORP` together; verify bidirectional route leaking between `VRF SHARED` and `VRF MFG`.'
      },
      stage2Probes: [
        {
          id: 'ev333-p1',
          label: 'Inspect `show ip route vrf SHARED 10.40.50.0/24` and `vrf context SHARED` import RTs on `BL-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip route vrf SHARED 10.40.50.25\nshow running-config vrf SHARED',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BL-01# show ip route vrf SHARED 10.40.50.25\n' +
            '% Route not found  ! Return route to MFG-CLIENT is missing in VRF SHARED!\n' +
            'BL-01# show running-config vrf SHARED\n' +
            'vrf context SHARED\n' +
            '  vni 50200\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target both auto evpn\n' +
            '    route-target import 65001:50010 evpn  ! Imports CORP\n' +
            '    ! missing: route-target import 65001:50040 evpn (MFG return RT!)',
          analysis:
            'High-signal isolation (+2 min MTTR): Shared-services leaking was configured ONE-WAY! `VRF MFG` on `LEAF-101` imports `65001:50200` (so `MFG-CLIENT` sends UDP/53 DNS queries to `10.200.10.10`), yet `VRF SHARED` on `BL-01` omitted `route-target import 65001:50040 evpn`, so `DNS-01` has zero return route to `10.40.50.25`!'
        },
        {
          id: 'ev333-p2',
          label: 'Check `vrf context MFG` on `LEAF-101` and `BL-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config vrf MFG',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LEAF-101# show running-config vrf MFG\n' +
            'vrf context MFG\n' +
            '  vni 50040\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target both auto evpn\n' +
            '    route-target import 65001:50200 evpn  ! Forward path imported cleanly',
          analysis:
            'Confirms the forward path (`MFG -> SHARED`) is configured, proving the failure is strictly the missing return RT import (`65001:50040`) inside `VRF SHARED`.'
        },
        {
          id: 'ev333-p3',
          label: 'Run `show bgp l2vpn evpn 10.200.10.0/24` on `LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.200.10.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.200.10.0/24 imported into VRF MFG via segid 50200.',
          analysis:
            'Low-signal detour (+5 min MTTR): Confirms forward reachability exists on `LEAF-101`; one-way VRF leaking breaks exclusively on the return path inside `VRF SHARED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev333-h1',
          label: '`VRF SHARED` on `BL-01` omitted `route-target import 65001:50040 evpn` (the `VRF MFG` return RT), causing one-way DNS forwarding with no return route.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip route vrf SHARED 10.40.50.25` returns not found and `VRF SHARED` imports `65001:50010` (`CORP`) without `65001:50040` (`MFG`).'
        },
        {
          id: 'ev333-h2',
          label: '`VRF MFG` requires `route-target import 65001:50010 evpn` (`CORP`) to reach `SHARED`.',
          isCorrect: false,
          feedback:
            'Disproved and dangerous: importing `CORP` RT into `MFG` leaks corporate and manufacturing tenants together without fixing `VRF SHARED`’s missing return route.'
        },
        {
          id: 'ev333-h3',
          label: '`LEAF-101` needs `L3VNI 50200` (`VRF SHARED`) instantiated locally to reach `10.200.10.10`.',
          isCorrect: false,
          feedback:
            'Disproved: EVPN shared-services leaking works via L3VNI Route Targets (`segid 50200` on forward, `segid 50040` on return) without instantiating `VRF SHARED` on every Compute Leaf.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev333-a1',
            label: 'Add `route-target import 65001:50010 evpn` to `VRF MFG` on `LEAF-101`.',
            isSafe: false,
            feedback:
              'Security violation and ineffective: leaks `CORP` into `MFG` while `VRF SHARED` still lacks the return path to `MFG`.'
          },
          {
            id: 'ev333-a2',
            label: 'Add `route-target import 65001:50040 evpn` (scoped with an `import map` permitting only authorized `MFG` client subnets if required by policy) inside `vrf context SHARED` on `BL-01` (and `BL-02`), then verify `10.40.50.25` installs in `VRF SHARED` and DNS queries succeed.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes bidirectional Shared-Services route leaking between `VRF MFG` and `VRF SHARED` while keeping `MFG` and `CORP` strictly isolated from each other.'
          },
          {
            id: 'ev333-a3',
            label: 'Place `DNS-01` directly inside `VRF MFG` by moving its port out of `VRF SHARED`.',
            isSafe: false,
            feedback:
              'Breaks `VRF CORP` DNS resolution immediately.'
          }
        ],
        preconditions: [
          'Verify `VRF SHARED` only exports `DNS/AD` (`10.200.10.0/24`) via `export map` (so `VRF MFG` cannot reach other shared tools unintentionally) and does NOT re-export `VRF CORP` prefixes into `VRF MFG`.',
          'Apply identically on `BL-02` if `BL-01`/`BL-02` are a redundant Border pair.'
        ],
        riskWarning:
          'Adding `route-target import 65001:50040 evpn` to `VRF SHARED` installs `MFG` routes into `VRF SHARED`; ensure `VRF SHARED`’s `export map` never leaks `CORP` or `MFG` routes back to each other.',
        fixCommands:
          '! On BL-01 (and BL-02):\n' +
          'configure terminal\n' +
          ' vrf context SHARED\n' +
          '  address-family ipv4 unicast\n' +
          '   route-target import 65001:50040 evpn\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf context SHARED\n' +
          '  address-family ipv4 unicast\n' +
          '   no route-target import 65001:50040 evpn\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BL-01# show ip route vrf SHARED 10.40.50.25\n' +
          '10.40.50.25/32, ubest/mbest: 1/0\n' +
          '    *via 10.255.1.1%default, [200/0], 00:00:06, bgp-65001, internal (evpn) segid: 50040\n' +
          '# DNS query from 10.40.50.25 -> 10.200.10.10 returns valid A-record.',
        preventionSummary:
          'Treat Shared-Services VRF onboarding as a two-sided checklist (Consumer imports Shared RT + Shared imports Consumer RT) with strict `import/export map` filters preventing spoke-to-spoke leaks.'
      }
    },
    uk: {
      title: 'Виробничий тенант не може розвʼязувати внутрішній DNS, тоді як запити корпоративного тенанта працюють',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Центральні сервери DNS/AD (`10.200.10.10-11` у `VRF SHARED`) розташовані за Border Leaf `BL-01`. Клієнти `VRF CORP` успішно виконують DNS-запити, але клієнти нового `VRF MFG` на `LEAF-101` отримують таймаут — попри наявність `10.200.10.0/24` у `show ip route vrf MFG`!',
        reportedTopology:
          '`MFG-CLIENT` (`10.40.50.25`, `VRF MFG`, L3VNI `50040`) -> `LEAF-101` <-> `SPINE-01` <-> `BL-01` (`VRF SHARED`, L3VNI `50200`) -> `DNS-01` (`10.200.10.10`).',
        initialConstraints:
          'Не обʼєднуйте `VRF MFG` і `VRF CORP`; перевірте двосторонній обмін маршрутами між `VRF SHARED` та `VRF MFG`.'
      },
      stage2Probes: [
        {
          id: 'ev333-p1',
          label: 'Перевірити `show ip route vrf SHARED 10.40.50.25` та імпорт RT у `vrf context SHARED` на `BL-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): витік маршрутів спільних сервісів налаштовано в ОДИН бік! `VRF MFG` на `LEAF-101` імпортує `65001:50200` (прямий шлях є), але `VRF SHARED` на `BL-01` пропустив `route-target import 65001:50040 evpn`, через що `DNS-01` не має зворотного маршруту до `10.40.50.25`!'
        },
        {
          id: 'ev333-p2',
          label: 'Перевірити конфігурацію `vrf context MFG` на `LEAF-101`',
          analysis:
            'Підтверджує коректність прямого шляху (`MFG -> SHARED`), доводячи, що бракує лише імпорту зворотного RT (`65001:50040`) у `VRF SHARED`.'
        },
        {
          id: 'ev333-p3',
          label: 'Виконати `show bgp l2vpn evpn 10.200.10.0/24` на `LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): пряма досяжність на `LEAF-101` уже є; односторонній витік ламається саме на зворотному шляху у `VRF SHARED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev333-h1',
          label: 'У `VRF SHARED` на `BL-01` пропущено `route-target import 65001:50040 evpn` (зворотний RT `VRF MFG`), що робить маршрутизацію DNS односторонньою.',
          feedback:
            'Підтверджено: `show ip route vrf SHARED 10.40.50.25` порожній, а `VRF SHARED` імпортує `65001:50010` (`CORP`) без `65001:50040` (`MFG`).'
        },
        {
          id: 'ev333-h2',
          label: '`VRF MFG` потребує `route-target import 65001:50010 evpn` (`CORP`) для доступу до `SHARED`.',
          feedback:
            'Спростовано й небезпечно: імпорт RT `CORP` у `MFG` спричинить витік між тенантами без створення зворотного маршруту в `VRF SHARED`.'
        },
        {
          id: 'ev333-h3',
          label: 'На `LEAF-101` потрібно локально створити `L3VNI 50200` (`VRF SHARED`).',
          feedback:
            'Спростовано: витік маршрутів Shared-Services працює через RT L3VNI без потреби розгортати `VRF SHARED` на кожному Leaf.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev333-a1',
            label: 'Додати `route-target import 65001:50010 evpn` до `VRF MFG` на `LEAF-101`.',
            feedback:
              'Порушення безпеки й неефективно: змішає `CORP` та `MFG`, залишаючи `VRF SHARED` без зворотного шляху.'
          },
          {
            id: 'ev333-a2',
            label: 'Додати `route-target import 65001:50040 evpn` (з фільтрацією за політикою) у `vrf context SHARED` на `BL-01` (і `BL-02`), та перевірити появу `10.40.50.25` у `VRF SHARED` і проходження DNS.',
            feedback:
              'Затверджене детерміноване виправлення: завершує двосторонній обмін маршрутами між `VRF MFG` і `VRF SHARED`, зберігаючи ізоляцію між `MFG` і `CORP`.'
          },
          {
            id: 'ev333-a3',
            label: 'Перенести порт `DNS-01` із `VRF SHARED` безпосередньо в `VRF MFG`.',
            feedback:
              'Одразу зламає DNS для `VRF CORP`.'
          }
        ],
        preconditions: [
          'Перевірте, що `VRF SHARED` має чіткий `export map` і не переоголошує маршрути `VRF CORP` у `VRF MFG`.',
          'Застосуйте однаково на `BL-02`, якщо Border Leaf дубльований.'
        ],
        riskWarning:
          'Додавання `route-target import 65001:50040 evpn` у `VRF SHARED` імпортує маршрути `MFG`; переконайтеся, що `export map` у `VRF SHARED` не допускає витоку між споживачами.',
        preventionSummary:
          'Оформлюйте підключення до Shared-Services VRF як двосторонній чеклист (споживач імпортує RT спільного VRF + спільний VRF імпортує RT споживача) із жорсткими фільтрами.'
      }
    },
    pl: {
      title: 'Najemca produkcyjny nie rozwiązuje wewnętrznego DNS, gdy zapytania najemcy korporacyjnego działają',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Centralne serwery DNS/AD (`10.200.10.10-11` w `VRF SHARED`) działają za Border Leafem `BL-01`. Klienci `VRF CORP` rozwiązują nazwy poprawnie, ale klienci nowego `VRF MFG` na `LEAF-101` otrzymują timeouty — mimo że `LEAF-101` widzi `10.200.10.0/24` w `show ip route vrf MFG`!',
        reportedTopology:
          '`MFG-CLIENT` (`10.40.50.25`, `VRF MFG`, L3VNI `50040`) -> `LEAF-101` <-> `SPINE-01` <-> `BL-01` (`VRF SHARED`, L3VNI `50200`) -> `DNS-01` (`10.200.10.10`).',
        initialConstraints:
          'Nie łącz `VRF MFG` z `VRF CORP`; zweryfikuj dwukierunkowe współdzielenie tras między `VRF SHARED` a `VRF MFG`.'
      },
      stage2Probes: [
        {
          id: 'ev333-p1',
          label: 'Sprawdź `show ip route vrf SHARED 10.40.50.25` i reguły importu RT w `vrf context SHARED` na `BL-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): współdzielenie tras skonfigurowano JEDNOKIERUNKOWO! `VRF MFG` na `LEAF-101` importuje `65001:50200` (ścieżka do przodu działa), ale `VRF SHARED` na `BL-01` pominął `route-target import 65001:50040 evpn`, więc `DNS-01` nie ma trasy powrotnej do `10.40.50.25`!'
        },
        {
          id: 'ev333-p2',
          label: 'Sprawdź konfigurację `vrf context MFG` na `LEAF-101`',
          analysis:
            'Potwierdza poprawność ścieżki naprzód (`MFG -> SHARED`), dowodząc braku wyłącznie importu zwrotnego RT (`65001:50040`) w `VRF SHARED`.'
        },
        {
          id: 'ev333-p3',
          label: 'Wykonaj `show bgp l2vpn evpn 10.200.10.0/24` na `LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): osiągalność do przodu na `LEAF-101` istnieje; jednostronny leak zawodzi na ścieżce powrotnej wewnątrz `VRF SHARED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ev333-h1',
          label: 'W `VRF SHARED` na `BL-01` pominięto `route-target import 65001:50040 evpn` (zwrotny RT `VRF MFG`), co powoduje jednostronny routing DNS bez trasy powrotnej.',
          feedback:
            'Potwierdzone: `show ip route vrf SHARED 10.40.50.25` jest puste, a `VRF SHARED` importuje `65001:50010` (`CORP`) bez `65001:50040` (`MFG`).'
        },
        {
          id: 'ev333-h2',
          label: '`VRF MFG` wymaga `route-target import 65001:50010 evpn` (`CORP`), aby osiągnąć `SHARED`.',
          feedback:
            'Obalone i groźne: import RT `CORP` do `MFG` wywoła wyciek między najemcami bez dodania trasy powrotnej w `VRF SHARED`.'
        },
        {
          id: 'ev333-h3',
          label: 'Na `LEAF-101` trzeba lokalnie utworzyć `L3VNI 50200` (`VRF SHARED`).',
          feedback:
            'Obalone: współdzielenie usług w EVPN działa przez RT L3VNI bez tworzenia `VRF SHARED` na każdym Leafie.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ev333-a1',
            label: 'Dodaj `route-target import 65001:50010 evpn` do `VRF MFG` na `LEAF-101`.',
            feedback:
              'Naruszenie bezpieczeństwa i nieskuteczne: miesza `CORP` z `MFG`, nadal pozostawiając `VRF SHARED` bez trasy powrotnej.'
          },
          {
            id: 'ev333-a2',
            label: 'Dodaj `route-target import 65001:50040 evpn` (opcjonalnie z `import map` zgodnie z polityką) w `vrf context SHARED` na `BL-01` (i `BL-02`), a następnie potwierdź instalację `10.40.50.25` w `VRF SHARED` i działanie DNS.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zamyka dwukierunkowy leak usług współdzielonych między `VRF MFG` a `VRF SHARED`, zachowując pełną izolację między `MFG` i `CORP`.'
          },
          {
            id: 'ev333-a3',
            label: 'Przepnij port `DNS-01` z `VRF SHARED` bezpośrednio do `VRF MFG`.',
            feedback:
              'Natychmiast przerwie DNS dla `VRF CORP`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `VRF SHARED` ma ścisłą `export map` i nie re-eksportuje tras `VRF CORP` do `VRF MFG`.',
          'Powiel konfigurację na `BL-02`, jeśli para Border jest redundantna.'
        ],
        riskWarning:
          'Dodanie `route-target import 65001:50040 evpn` do `VRF SHARED` wpuści trasy `MFG` do `VRF SHARED`; upewnij się, że `export map` zapobiega przeciekom między konsumentami.',
        preventionSummary:
          'Traktuj podłączanie do VRF Shared-Services jako dwustronną listę kontrolną (konsument importuje RT Shared + Shared importuje RT konsumenta) z rygorystycznymi filtrami.'
      }
    }
  });
})();
