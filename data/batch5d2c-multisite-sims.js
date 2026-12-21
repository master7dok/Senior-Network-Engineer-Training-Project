/**
 * Batch 5D.2C Cisco Nexus EVPN Multi-Site & NDFC 4-Stage Troubleshooting Scenarios (Scenarios 334–373)
 * 40 distinct, non-spoiler EuroForge enterprise incidents with EN + UK + PL overlays:
 *   334–338: DCI transport incidents (5)
 *   339–345: Border Gateway incidents (7)
 *   346–351: EVPN Multi-Site control-plane incidents (6)
 *   352–356: Tenant forwarding incidents (5)
 *   357–361: NDFC intent & compliance incidents (5)
 *   362–365: Maintenance / GIR / ISSU incidents (4)
 *   366–369: Disaster recovery incidents (4)
 *   370–373: Cross-layer enterprise incidents where network is NOT root cause (4)
 *
 * Strictly synthetic RFC 1918 / RFC 5737 / RFC 6598 IPv4 ranges; 100% offline-compatible.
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
      vendorDomain: 'Cisco Nexus Multi-Site & NDFC',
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

  // 334. DCI Transport: Carrier-B underlay MTU clamping drops VXLAN jumbo frames
  addSim({
    id: 'ms-sim-334',
    en: {
      title: 'Inter-Site ERP Application Transfers Hang After Carrier-B Path Shift While Basic Pings Succeed',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Following a planned fiber splice on `DCI-CARRIER-A`, `TENANT-ERP` traffic between `DC-ALPHA` and `DC-BETA` shifted onto `DCI-CARRIER-B`. Operators report that small 64-byte ICMP pings and BGP EVPN sessions stay up, yet SQL queries and HTTPS payload transfers stall completely.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) -> `ALPHA-BGW-02` (`10.100.100.1`, `Eth1/2`) <-> `DCI-CARRIER-B` (Routed MPLS, `SRLG-FIBER-SOUTH`) <-> `BETA-BGW-02` (`10.200.100.1`, `Eth1/2`) -> `BETA-LEAF-201` (`10.110.0.42`).',
        initialConstraints:
          'Do not force traffic back onto `DCI-CARRIER-A` (still under carrier optical maintenance) and do not disable VXLAN DF-bit behavior globally.'
      },
      stage2Probes: [
        {
          id: 'ms334-p1',
          label: 'Run DF-bit jumbo ICMP sweep between `ALPHA-BGW-02` and `BETA-BGW-02` VIPs and check `Eth1/2` MTU',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ping 10.200.100.1 source 10.100.100.1 packet-size 1600 df-bit\nping 10.200.100.1 source 10.100.100.1 packet-size 1472 df-bit\nshow interface Ethernet1/2 | include Ethernet|MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-02# ping 10.200.100.1 source 10.100.100.1 packet-size 1600 df-bit\n' +
            'Request timed out\n' +
            'ALPHA-BGW-02# ping 10.200.100.1 source 10.100.100.1 packet-size 1472 df-bit\n' +
            '5 packets transmitted, 5 packets received, 0.00% packet loss\n' +
            'ALPHA-BGW-02# show interface Ethernet1/2 | include Ethernet|MTU\n' +
            'Ethernet1/2 is up\n' +
            '  MTU 9216 bytes, BW 100000000 Kbit, DLY 10 usec',
          analysis:
            'High-signal isolation (+2 min MTTR): Local `Eth1/2` is `MTU 9216`, yet `1600B` `df-bit` probes fail across `DCI-CARRIER-B` while `1472B` (`1500B` IP) succeeds—proving the MPLS transit path clamps MTU to `1500B` and silently drops VXLAN-encapsulated frames (outer IP+UDP+VXLAN adds 50–54 bytes).'
        },
        {
          id: 'ms334-p2',
          label: 'Inspect `show bgp l2vpn evpn` and `show nve peers` on `ALPHA-BGW-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn summary\nshow nve peers detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-02# show nve peers detail\n' +
            'Peer-IP: 10.200.100.1  State: Up  LearnType: CP  Peer-Type: Multi-Site-BGW',
          analysis:
            'Confirms EVPN control plane and NVE peer state are `Up` because small BGP TCP segments and control packets fit inside `1500B`.'
        },
        {
          id: 'ms334-p3',
          label: 'Clear ARP table on `ALPHA-LEAF-101` for `TENANT-ERP` (`VLAN 110`)',
          signal: 'low',
          mttrDeltaMin: 6,
          command: 'clear ip arp vrf TENANT-ERP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show ip arp vrf TENANT-ERP 10.110.0.42\n' +
            '10.110.0.42     00:02:14  0050.569a.1102  Vlan110',
          analysis:
            'Low-signal detour (+6 min MTTR): ARP resolves normally via EVPN Type-2; clearing ARP disrupts local traffic briefly without addressing data-plane frame drops.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms334-h1',
          label: '`DCI-CARRIER-B` MPLS underlay enforces a 1500-byte MTU ceiling, silently blackholing `df-bit` VXLAN-encapsulated tenant packets larger than ~1446 bytes.',
          isCorrect: true,
          feedback:
            'Confirmed: `1472B` `df-bit` passes while `1600B` `df-bit` times out across `DCI-CARRIER-B`, matching the exact symptom of small pings succeeding and full-MTU TCP/SQL stalling.'
        },
        {
          id: 'ms334-h2',
          label: '`ALPHA-BGW-02` is missing `L3VNI 50100` `associate-vrf` under `interface nve1`.',
          isCorrect: false,
          feedback:
            'Disproved: `show nve peers detail` is `Up` and small `1472B` frames cross `DCI-CARRIER-B`; a missing `associate-vrf` would fail all L3VNI traffic regardless of packet size.'
        },
        {
          id: 'ms334-h3',
          label: '`ISN-RS-01` failed to reflect Type-2 MAC/IP routes for `10.110.0.42` onto `ALPHA-BGW-02`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-LEAF-101` already holds the ARP entry for `10.110.0.42` and BGP EVPN sessions are healthy.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms334-a1',
            label: 'Lower `Eth1/2` MTU on `ALPHA-BGW-02` and `BETA-BGW-02` to `1500` to match `DCI-CARRIER-B`.',
            isSafe: false,
            feedback:
              'Dangerous: VXLAN encapsulation of a 1500B guest packet produces a ~1550B outer frame; setting BGW `Eth1/2` to 1500 still drops tenant payloads.'
          },
          {
            id: 'ms334-a2',
            label: 'Escalate to `DCI-CARRIER-B` to restore `9216B` MPLS pseudowire/L3VPN MTU, and apply temporary `ip tcp adjust-mss 1360` on `TENANT-ERP` external/SVI edges (or shift priority flows to `DR-GAMMA` via `CARRIER-A`) until `1600B+` `df-bit` passes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: addresses the carrier MTU bottleneck directly while providing an immediate MSS mitigation so ERP TCP sessions complete without blackholing.'
          },
          {
            id: 'ms334-a3',
            label: 'Shut down `BETA-BGW-02` `Eth1/2` and force all `DC-BETA` traffic over `Eth1/49` fabric links.',
            isSafe: false,
            feedback:
              'Service-breaking: `Eth1/49` connects to `BETA-SPINE-01`, not to `DC-ALPHA`; shutting `Eth1/2` severs `DCI-CARRIER-B` completely while `CARRIER-A` is down.'
          }
        ],
        preconditions: [
          'Capture `ping ... packet-size 1600 df-bit` and `traceroute` evidence with carrier circuit ID before opening P1 carrier ticket.',
          'Verify whether `TENANT-ERP` uses UDP jumbo workloads (e.g., NFS/SMB) that cannot benefit from TCP MSS clamping.'
        ],
        riskWarning:
          'Applying `ip tcp adjust-mss 1360` on SVIs affects only newly established TCP 3-way handshakes; existing stalled sockets must reconnect or time out.',
        fixCommands:
          '! Temporary TCP MSS mitigation on BGW / VRF SVI edge until Carrier-B restores MTU 9216\n' +
          'configure terminal\n' +
          ' interface Vlan110\n' +
          '  ip tcp adjust-mss 1360\n' +
          'end\n' +
          '! Carrier ticket: restore MPLS L3VPN/VPWS MTU >= 9216 on DCI-CARRIER-B',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan110\n' +
          '  no ip tcp adjust-mss 1360\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-02# ping 10.200.100.1 source 10.100.100.1 packet-size 9000 df-bit\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss\n' +
          'ALPHA-BGW-02# show ip bgp vrf TENANT-ERP summary | include 10.200\n' +
          '! ERP SQL & HTTPS sessions flowing at line rate without TCP retransmissions',
        preventionSummary:
          'Include automated nightly `ping <peer-vip> packet-size 9000 df-bit` synthetic probes across both `DCI-CARRIER-A` and `DCI-CARRIER-B` to catch silent carrier MTU regressions before failover.'
      }
    },
    uk: {
      title: 'Міжмайданчикові передачі ERP зависають після переходу на Carrier-B, хоча базові пінги проходять',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після планового зварювання оптики на `DCI-CARRIER-A` трафік `TENANT-ERP` між `DC-ALPHA` та `DC-BETA` перейшов на `DCI-CARRIER-B`. Оператори повідомляють, що короткі 64-байтні ICMP-пінги та сесії BGP EVPN активні, але SQL-запити й HTTPS-передачі повністю зависають.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) -> `ALPHA-BGW-02` (`10.100.100.1`, `Eth1/2`) <-> `DCI-CARRIER-B` (Routed MPLS, `SRLG-FIBER-SOUTH`) <-> `BETA-BGW-02` (`10.200.100.1`, `Eth1/2`) -> `BETA-LEAF-201` (`10.110.0.42`).',
        initialConstraints:
          'Не повертайте трафік на `DCI-CARRIER-A` (триває оптичне обслуговування оператора) і не змінюйте глобальну поведінку VXLAN `df-bit`.'
      },
      stage2Probes: [
        {
          id: 'ms334-p1',
          label: 'Виконати jumbo-пінг із `df-bit` між VIP `ALPHA-BGW-02` та `BETA-BGW-02` і перевірити MTU `Eth1/2`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): локальний `Eth1/2` має `MTU 9216`, але проба `1600B` із `df-bit` не проходить через `DCI-CARRIER-B`, тоді як `1472B` проходить — транзит MPLS обрізає MTU до `1500B` і тихо відкидає інкапсульовані кадри VXLAN.'
        },
        {
          id: 'ms334-p2',
          label: 'Перевірити `show bgp l2vpn evpn` та `show nve peers` на `ALPHA-BGW-02`',
          analysis:
            'Підтверджує, що control plane EVPN та сусід NVE у стані `Up`, оскільки малі TCP-сегменти BGP уміщуються в `1500B`.'
        },
        {
          id: 'ms334-p3',
          label: 'Очистити таблицю ARP на `ALPHA-LEAF-101` для `TENANT-ERP` (`VLAN 110`)',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): ARP розвʼязується нормально через EVPN Type-2; очищення ARP лише короткочасно заважає локальному трафіку.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms334-h1',
          label: 'Underlay MPLS у `DCI-CARRIER-B` обмежує MTU до 1500 байтів, тихо відкидаючи інкапсульовані в VXLAN пакети з `df-bit` понад ~1446 байтів.',
          feedback:
            'Підтверджено: `1472B` з `df-bit` проходить, а `1600B` із `df-bit` втрачається на `DCI-CARRIER-B`, що точно пояснює проходження малих пінгів і зависання повних TCP/SQL-потоків.'
        },
        {
          id: 'ms334-h2',
          label: 'На `ALPHA-BGW-02` відсутній `L3VNI 50100` `associate-vrf` під `interface nve1`.',
          feedback:
            'Спростовано: `show nve peers detail` у стані `Up`, і малі кадри `1472B` проходять через `DCI-CARRIER-B`.'
        },
        {
          id: 'ms334-h3',
          label: '`ISN-RS-01` не віддзеркалив маршрути Type-2 MAC/IP для `10.110.0.42` на `ALPHA-BGW-02`.',
          feedback:
            'Спростовано: `ALPHA-LEAF-101` вже має запис ARP для `10.110.0.42`, а сесії BGP EVPN здорові.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms334-a1',
            label: 'Знизити MTU `Eth1/2` на `ALPHA-BGW-02` і `BETA-BGW-02` до `1500` під `DCI-CARRIER-B`.',
            feedback:
              'Небезпечно: інкапсуляція VXLAN 1500-байтного пакета створює ~1550-байтний зовнішній кадр; зниження MTU на `Eth1/2` до 1500 все одно відкидатиме трафік клієнта.'
          },
          {
            id: 'ms334-a2',
            label: 'Ескалювати до `DCI-CARRIER-B` відновлення MTU `9216B` на MPLS і тимчасово застосувати `ip tcp adjust-mss 1360` на крайових SVI `TENANT-ERP`, доки не почнуть проходити проби `1600B+` із `df-bit`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває обмеження MTU у провайдера та дає негайне тимчасове помʼякшення MSS для завершення TCP-сесій ERP.'
          },
          {
            id: 'ms334-a3',
            label: 'Вимкнути `Eth1/2` на `BETA-BGW-02` і скерувати весь міжмайданчиковий трафік через інтерфейси фабрики `Eth1/49`.',
            feedback:
              'Руйнівне рішення: `Eth1/49` зʼєднується з `BETA-SPINE-01`, а не з `DC-ALPHA`; вимкнення `Eth1/2` повністю розірве `DCI-CARRIER-B`.'
          }
        ],
        preconditions: [
          'Збережіть вивід `ping ... packet-size 1600 df-bit` і `traceroute` з ID каналу перед відкриттям P1-тікета у провайдера.',
          'Перевірте, чи не використовує `TENANT-ERP` великі UDP-потоки (наприклад, NFS/SMB), на які не впливає обмеження TCP MSS.'
        ],
        riskWarning:
          'Команда `ip tcp adjust-mss 1360` на SVI діє лише на нові TCP-зʼєднання; уже завислі сокети мають перепідключитися або завершитися за таймаутом.',
        preventionSummary:
          'Додайте автоматичні нічні синтетичні перевірки `ping <peer-vip> packet-size 9000 df-bit` через обидва канали `DCI-CARRIER-A` та `DCI-CARRIER-B` для виявлення прихованої деградації MTU.'
      }
    },
    pl: {
      title: 'Międzylokalizacyjne transfery ERP zawieszają się po przełączeniu na Carrier-B mimo działających pingów',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po planowanym spawaniu światłowodu na `DCI-CARRIER-A` ruch `TENANT-ERP` między `DC-ALPHA` i `DC-BETA` przeszedł na `DCI-CARRIER-B`. Operatorzy zgłaszają, że małe 64-bajtowe pingi ICMP i sesje BGP EVPN działają, lecz zapytania SQL i transfery HTTPS całkowicie stają.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) -> `ALPHA-BGW-02` (`10.100.100.1`, `Eth1/2`) <-> `DCI-CARRIER-B` (Routed MPLS, `SRLG-FIBER-SOUTH`) <-> `BETA-BGW-02` (`10.200.100.1`, `Eth1/2`) -> `BETA-LEAF-201` (`10.110.0.42`).',
        initialConstraints:
          'Nie wymuszaj powrotu ruchu na `DCI-CARRIER-A` (trwa konserwacja optyczna operatora) i nie wyłączaj globalnie obsługi `df-bit` dla VXLAN.'
      },
      stage2Probes: [
        {
          id: 'ms334-p1',
          label: 'Wykonaj test ICMP jumbo z `df-bit` między VIP-ami `ALPHA-BGW-02` i `BETA-BGW-02` oraz sprawdź MTU `Eth1/2`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): lokalny `Eth1/2` ma `MTU 9216`, ale pakiet `1600B` z `df-bit` ginie na `DCI-CARRIER-B`, podczas gdy `1472B` przechodzi — tranzyt MPLS przycina MTU do `1500B` i cicho odrzuca ramki VXLAN.'
        },
        {
          id: 'ms334-p2',
          label: 'Sprawdź `show bgp l2vpn evpn` oraz `show nve peers` na `ALPHA-BGW-02`',
          analysis:
            'Potwierdza, że płaszczyzna sterowania EVPN i stan NVE peer są `Up`, ponieważ małe segmenty TCP BGP mieszczą się w `1500B`.'
        },
        {
          id: 'ms334-p3',
          label: 'Wyczyść tablicę ARP na `ALPHA-LEAF-101` dla `TENANT-ERP` (`VLAN 110`)',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): ARP rozwiązuje się poprawnie przez EVPN Type-2; czyszczenie ARP tylko chwilowo zakłóca ruch lokalny.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms334-h1',
          label: 'Underlay MPLS w `DCI-CARRIER-B` ogranicza MTU do 1500 bajtów, cicho odrzucając pakiety VXLAN z `df-bit` powyżej ~1446 bajtów.',
          feedback:
            'Potwierdzone: `1472B` z `df-bit` przechodzi, a `1600B` z `df-bit` wygasa na `DCI-CARRIER-B`, co dokładnie tłumaczy działanie małych pingów i zablokowanie pełnych sesji TCP/SQL.'
        },
        {
          id: 'ms334-h2',
          label: 'Na `ALPHA-BGW-02` brakuje `L3VNI 50100` `associate-vrf` pod `interface nve1`.',
          feedback:
            'Obalone: `show nve peers detail` jest `Up`, a małe ramki `1472B` przechodzą przez `DCI-CARRIER-B`.'
        },
        {
          id: 'ms334-h3',
          label: '`ISN-RS-01` nie rozgłosił tras Type-2 MAC/IP dla `10.110.0.42` do `ALPHA-BGW-02`.',
          feedback:
            'Obalone: `ALPHA-LEAF-101` posiada już wpis ARP dla `10.110.0.42`, a sesje BGP EVPN są zdrowe.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms334-a1',
            label: 'Obniż MTU na `Eth1/2` na `ALPHA-BGW-02` i `BETA-BGW-02` do `1500`, aby dopasować się do `DCI-CARRIER-B`.',
            feedback:
              'Niebezpieczne: enkapsulacja VXLAN pakietu 1500B tworzy ramkę ~1550B; ustawienie MTU 1500 na `Eth1/2` nadal będzie odrzucać ruch najemcy.'
          },
          {
            id: 'ms334-a2',
            label: 'Eskaluj do `DCI-CARRIER-B` przywrócenie MTU `9216B` w MPLS oraz tymczasowo zastosuj `ip tcp adjust-mss 1360` na SVI brzegowych `TENANT-ERP`, dopóki sondy `1600B+` z `df-bit` nie zaczną przechodzić.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: adresuje ograniczenie MTU u operatora oraz zapewnia natychmiastowe obejście MSS dla połączeń TCP ERP.'
          },
          {
            id: 'ms334-a3',
            label: 'Wyłącz `Eth1/2` na `BETA-BGW-02` i przekieruj cały ruch między lokalizacjami przez łącza fabric `Eth1/49`.',
            feedback:
              'Powoduje awarię: `Eth1/49` prowadzi do `BETA-SPINE-01`, a nie do `DC-ALPHA`; wyłączenie `Eth1/2` całkowicie odcina `DCI-CARRIER-B`.'
          }
        ],
        preconditions: [
          'Zabezpiecz wyniki `ping ... packet-size 1600 df-bit` i `traceroute` z ID łącza przed zgłoszeniem awarii P1 do operatora.',
          'Sprawdź, czy `TENANT-ERP` nie używa dużych przepływów UDP (np. NFS/SMB), których nie obejmuje TCP MSS clamping.'
        ],
        riskWarning:
          'Włączenie `ip tcp adjust-mss 1360` na interfejsach SVI dotyczy wyłącznie nowych sesji TCP; już zawieszone gniazda muszą się odnowić lub wygasnąć.',
        preventionSummary:
          'Wdróż automatyczne nocne sondy `ping <peer-vip> packet-size 9000 df-bit` na obu łączach `DCI-CARRIER-A` i `DCI-CARRIER-B`, aby wykrywać ciche regresje MTU przed przełączeniem.'
      }
    }
  });

  // 335. DCI Transport: SRLG diversity violation causes dual-circuit simultaneous outage
  addSim({
    id: 'ms-sim-335',
    en: {
      title: 'Both Primary and Backup DCI Circuits Drop Simultaneously During Scheduled Roadwork Near Munich',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During municipal civil works along the northern rail corridor, both `DCI-CARRIER-A` (configured as `SRLG-FIBER-NORTH`) and `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) lost optical/L2 carrier within 400 ms of each other, completely isolating `DC-ALPHA` from `DC-BETA` and `DR-GAMMA`.',
        reportedTopology:
          '`ALPHA-BGW-01` `Eth1/1` (`DCI-CARRIER-A`) + `ALPHA-BGW-02` `Eth1/2` (`DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'No physical fiber splice team can enter the active roadwork zone for 2 hours; establish how the two supposedly diverse circuits failed together and check alternate recovery options.'
      },
      stage2Probes: [
        {
          id: 'ms335-p1',
          label: 'Inspect `Eth1/1` and `Eth1/2` DOM/PCS link state, syslog timestamps, and carrier SRLG/KMZ path audit',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show logging last 20 | include Eth1/1|Eth1/2|BGP\nshow interface Ethernet1/1,Ethernet1/2 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '2026-09-14T10:12:04.112Z ALPHA-BGW-01 %ETHPORT-5-IF_DOWN_LINK_FAILURE: Interface Ethernet1/1 is down (Link failure)\n' +
            '2026-09-14T10:12:04.489Z ALPHA-BGW-02 %ETHPORT-5-IF_DOWN_LINK_FAILURE: Interface Ethernet1/2 is down (Link failure)\n' +
            'ALPHA-BGW-01# show interface Ethernet1/1 transceiver details\n' +
            '  Rx Power: -40.00 dBm (Loss of Signal)\n' +
            '! Carrier-B optical re-groom notice (ref 2026-07) moved tail duct to Munich-North Bridge conduit',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `Eth1/1` and `Eth1/2` suffered simultaneous optical Loss of Signal within 377 ms because `DCI-CARRIER-B` was silently re-groomed by the provider into the exact same northern conduit (`SRLG-FIBER-NORTH`) as `DCI-CARRIER-A`.'
        },
        {
          id: 'ms335-p2',
          label: 'Verify whether `DC-ALPHA` has an independent SD-WAN / MPLS branch WAN transit path to `DC-BETA` via `FW-ALPHA-HA`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route vrf TENANT-ERP 10.211.0.0/24\nshow bgp ipv4 unicast vrf TENANT-ERP summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show ip route vrf TENANT-ERP 10.211.0.0/24\n' +
            '% Route not found\n' +
            '! Emergency L3 WAN backup BGP session on FW-ALPHA-HA is administratively down (manual DR runbook)',
          analysis:
            'Confirms the out-of-band WAN backup path via `FW-ALPHA-HA` exists for L3 emergency failover while physical DCI fibers are cut.'
        },
        {
          id: 'ms335-p3',
          label: 'Restart `bgp 65100` process on `ALPHA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 8,
          command: 'restart bgp 65100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '% Cannot establish eBGP peerings: Ethernet1/1 down (No carrier)',
          analysis:
            'Low-signal detour (+8 min MTTR): Restarting BGP drops intra-fabric `FAB-ALPHA` EVPN sessions briefly while physical optical `Loss of Signal` remains unresolved.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms335-h1',
          label: 'A single physical conduit cut severed both `DCI-CARRIER-A` and `DCI-CARRIER-B` because the provider re-groomed `DCI-CARRIER-B` onto the shared northern duct, violating `SRLG-FIBER-NORTH` / `SRLG-FIBER-SOUTH` diversity.',
          isCorrect: true,
          feedback:
            'Confirmed: Both interfaces recorded optical `Loss of Signal` (`-40.00 dBm`) 377 ms apart during roadwork, matching the unnotified tail re-groom onto the northern bridge duct.'
        },
        {
          id: 'ms335-h2',
          label: 'An `ISN-RS-01` software crash dropped eBGP EVPN peering across both carriers.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-01` and `ALPHA-BGW-02` report physical `Loss of Signal` (`-40.00 dBm`), not BGP hold-timer expiration.'
        },
        {
          id: 'ms335-h3',
          label: 'A spanning-tree loop in `VLAN 110` caused `ALPHA-BGW-01/02` to err-disable both DCI uplinks.',
          isCorrect: false,
          feedback:
            'Disproved: DCI uplinks are L3 routed interfaces with optical LOS, not STP-blocked L2 trunks.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms335-a1',
            label: 'Force `no shutdown` and `speed 100000` on `ALPHA-BGW-01` `Eth1/1` and `ALPHA-BGW-02` `Eth1/2`.',
            isSafe: false,
            feedback:
              'Ineffective: `Loss of Signal` (`-40.00 dBm`) is a physical fiber cut; toggling port speed cannot restore optical light.'
          },
          {
            id: 'ms335-a2',
            label: 'Activate the pre-approved emergency L3 WAN bypass via `FW-ALPHA-HA` <-> `FW-BETA-HA` for critical `TENANT-ERP` L3 subnets, open dual-carrier SRLG breach escalation, and require physical KMZ/OTDR verification before closing.',
            isSafe: true,
            feedback:
              'Approved deterministic action: restores critical L3 ERP control traffic over the physically diverse WAN path while holding carriers accountable for SRLG separation.'
          },
          {
            id: 'ms335-a3',
            label: 'Move `Loopback100` VIPs onto `DC-ALPHA` management OOB switches and tunnel VXLAN over the OOB subnet.',
            isSafe: false,
            feedback:
              'Dangerous: OOB `10.99.0.0/24` is low-bandwidth management infrastructure; injecting production VXLAN will saturate `ND-CLUSTER-01` control.'
          }
        ],
        preconditions: [
          'Confirm `FW-ALPHA-HA` and `FW-BETA-HA` firewall policies permit only critical `TENANT-ERP` prefixes over the emergency WAN path.',
          'Verify `L2VNI 10110` stretched L2 workloads are cleanly fenced or shifted to `DC-BETA`/`DR-GAMMA` without split-brain.'
        ],
        riskWarning:
          'Emergency WAN bypass carries lower bandwidth and higher latency than 200G DWDM; restrict non-essential bulk replication until physical fibers are spliced.',
        fixCommands:
          '! On FW-ALPHA-HA / ALPHA-BGW-01 (pre-staged emergency L3 WAN transit)\n' +
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  vrf TENANT-ERP\n' +
          '   neighbor 10.100.250.2 remote-as 65090\n' +
          '    no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  vrf TENANT-ERP\n' +
          '   neighbor 10.100.250.2\n' +
          '    shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show ip route vrf TENANT-ERP 10.211.0.0/24\n' +
          '10.211.0.0/24, ubest/mbest: 1/0\n' +
          '    *via 10.100.250.2, [20/100], 00:00:18, bgp-65100, external',
        preventionSummary:
          'Require quarterly carrier KMZ/splice-map audits and contractual SLA penalties for unapproved SRLG co-routing across `SRLG-FIBER-NORTH` and `SRLG-FIBER-SOUTH`.'
      }
    },
    uk: {
      title: 'Основний і резервний канали DCI падають одночасно під час дорожніх робіт поблизу Мюнхена',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час муніципальних земляних робіт уздовж північного залізничного коридору обидва канали `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) і `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) втратили оптичний носій з інтервалом 400 мс, повністю ізолювавши `DC-ALPHA` від `DC-BETA` та `DR-GAMMA`.',
        reportedTopology:
          '`ALPHA-BGW-01` `Eth1/1` (`DCI-CARRIER-A`) + `ALPHA-BGW-02` `Eth1/2` (`DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Зварювальна бригада не може зайти в активну зону дорожніх робіт протягом 2 годин; зʼясуйте причину одночасної відмови нібито незалежних каналів і перевірте резервні шляхи відновлення.'
      },
      stage2Probes: [
        {
          id: 'ms335-p1',
          label: 'Перевірити стан лінків/DOM на `Eth1/1` та `Eth1/2`, мітки часу syslog і аудит траси SRLG/KMZ провайдера',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва порти `Eth1/1` і `Eth1/2` зафіксували оптичний `Loss of Signal` протягом 377 мс, оскільки оператор без попередження переклав канал `DCI-CARRIER-B` у ту саму північну кабелепрокладку (`SRLG-FIBER-NORTH`).'
        },
        {
          id: 'ms335-p2',
          label: 'Перевірити наявність незалежного аварійного WAN-транзиту до `DC-BETA` через `FW-ALPHA-HA`',
          analysis:
            'Підтверджує наявність позасмугового резервного маршруту WAN через `FW-ALPHA-HA` для екстреного L3-відновлення на час ремонту оптики.'
        },
        {
          id: 'ms335-p3',
          label: 'Перезапустити процес `bgp 65100` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+8 хв MTTR): перезапуск BGP короткочасно скидає внутрішні сесії EVPN у `FAB-ALPHA`, не вирішуючи фізичний `Loss of Signal`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms335-h1',
          label: 'Пошкодження одного кабельного каналу перерізало одночасно `DCI-CARRIER-A` і `DCI-CARRIER-B`, бо оператор переніс `DCI-CARRIER-B` у спільний північний колектор, порушивши розділення `SRLG-FIBER-NORTH` / `SRLG-FIBER-SOUTH`.',
          feedback:
            'Підтверджено: обидва інтерфейси зафіксували оптичний `Loss of Signal` (`-40.00 dBm`) з різницею 377 мс під час земляних робіт.'
        },
        {
          id: 'ms335-h2',
          label: 'Збій ПЗ на `ISN-RS-01` розірвав піринг eBGP EVPN на обох операторах.',
          feedback:
            'Спростовано: `ALPHA-BGW-01` і `ALPHA-BGW-02` фіксують фізичний `Loss of Signal` (`-40.00 dBm`), а не таймаут BGP.'
        },
        {
          id: 'ms335-h3',
          label: 'Петля STP у `VLAN 110` перевела обидва аплінки DCI в стан err-disable.',
          feedback:
            'Спростовано: аплінки DCI є маршрутизованими L3-інтерфейсами з оптичною втратою сигналу, а не L2-транками під STP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms335-a1',
            label: 'Примусово виконати `no shutdown` і `speed 100000` на `Eth1/1` (`ALPHA-BGW-01`) та `Eth1/2` (`ALPHA-BGW-02`).',
            feedback:
              'Неефективно: `Loss of Signal` (`-40.00 dBm`) означає фізичний розрив волокна; перемикання швидкості порту не поверне оптичний сигнал.'
          },
          {
            id: 'ms335-a2',
            label: 'Активувати заздалегідь узгоджений аварійний L3 WAN-обхід через `FW-ALPHA-HA` <-> `FW-BETA-HA` для критичних підмереж `TENANT-ERP`, відкрити ескалацію щодо порушення SRLG та вимагати перевірку KMZ/OTDR.',
            feedback:
              'Затверджена детермінована дія: відновлює критичний L3-трафік ERP фізично незалежним шляхом WAN і фіксує порушення SRLG провайдером.'
          },
          {
            id: 'ms335-a3',
            label: 'Перенести VIP `Loopback100` на комутатори OOB-управління `DC-ALPHA` і тунелювати VXLAN через підмережу OOB.',
            feedback:
              'Небезпечно: OOB `10.99.0.0/24` — низькопропускна мережа керування; запуск туди виробничого VXLAN перевантажить кластер `ND-CLUSTER-01`.'
          }
        ],
        preconditions: [
          'Перевірте, що політики `FW-ALPHA-HA` та `FW-BETA-HA` пропускають аварійним шляхом WAN лише критичні префікси `TENANT-ERP`.',
          'Переконайтеся, що розтягнуті навантаження `L2VNI 10110` ізольовані або переведені на `DC-BETA`/`DR-GAMMA` без split-brain.'
        ],
        riskWarning:
          'Аварійний обхід через WAN має меншу пропускну здатність і вищу затримку, ніж 200G DWDM; обмежте некритичну масову реплікацію до відновлення оптики.',
        preventionSummary:
          'Впровадьте щоквартальний аудит карт трас KMZ/зварювань операторів і договірні штрафи SLA за несанкціоноване суміщення трас `SRLG-FIBER-NORTH` і `SRLG-FIBER-SOUTH`.'
      }
    },
    pl: {
      title: 'Główne i zapasowe łącze DCI padają jednocześnie podczas robót drogowych pod Monachium',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas prac ziemnych wzdłuż północnego korytarza kolejowego oba łącza `DCI-CARRIER-A` (`SRLG-FIBER-NORTH`) oraz `DCI-CARRIER-B` (`SRLG-FIBER-SOUTH`) utraciły sygnał optyczny/L2 w odstępie 400 ms, całkowicie izolując `DC-ALPHA` od `DC-BETA` i `DR-GAMMA`.',
        reportedTopology:
          '`ALPHA-BGW-01` `Eth1/1` (`DCI-CARRIER-A`) + `ALPHA-BGW-02` `Eth1/2` (`DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Ekipa spawalnicza nie wejdzie w strefę robót przez 2 godziny; ustal, dlaczego dwa teoretycznie niezależne łącza padły razem i sprawdź opcje awaryjnego odzyskania łączności.'
      },
      stage2Probes: [
        {
          id: 'ms335-p1',
          label: 'Sprawdź stan DOM/PCS na `Eth1/1` i `Eth1/2`, znaczniki czasu syslog oraz audyt trasy SRLG/KMZ operatora',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba porty `Eth1/1` i `Eth1/2` zgłosiły optyczny `Loss of Signal` w ciągu 377 ms, ponieważ operator po cichu przeniósł trasę `DCI-CARRIER-B` do tego samego północnego kanału (`SRLG-FIBER-NORTH`).'
        },
        {
          id: 'ms335-p2',
          label: 'Sprawdź, czy `DC-ALPHA` ma niezależny awaryjny tranzyt WAN do `DC-BETA` przez `FW-ALPHA-HA`',
          analysis:
            'Potwierdza istnienie zapasowej ścieżki WAN przez `FW-ALPHA-HA` dla awaryjnego ruchu L3 na czas naprawy światłowodów.'
        },
        {
          id: 'ms335-p3',
          label: 'Zrestartuj proces `bgp 65100` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+8 min MTTR): restart BGP chwilowo przerywa sesje EVPN w `FAB-ALPHA`, nie usuwając fizycznego `Loss of Signal`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms335-h1',
          label: 'Przerwanie jednego kanału kablowego odcięło jednocześnie `DCI-CARRIER-A` i `DCI-CARRIER-B`, ponieważ operator przeniósł `DCI-CARRIER-B` do wspólnego kanału północnego, naruszając separację `SRLG-FIBER-NORTH` / `SRLG-FIBER-SOUTH`.',
          feedback:
            'Potwierdzone: oba interfejsy zarejestrowały optyczny `Loss of Signal` (`-40.00 dBm`) w odstępie 377 ms podczas prac ziemnych.'
        },
        {
          id: 'ms335-h2',
          label: 'Awaria oprogramowania `ISN-RS-01` zerwała sesje eBGP EVPN u obu operatorów.',
          feedback:
            'Obalone: `ALPHA-BGW-01` i `ALPHA-BGW-02` zgłaszają fizyczny `Loss of Signal` (`-40.00 dBm`), a nie wygaśnięcie BGP hold-timer.'
        },
        {
          id: 'ms335-h3',
          label: 'Pętla STP w `VLAN 110` spowodowała err-disable na obu uplinkach DCI.',
          feedback:
            'Obalone: uplinki DCI są interfejsami trasowanymi L3 z utratą światła, a nie trunkami L2 pod kontrolą STP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms335-a1',
            label: 'Wymuś `no shutdown` i `speed 100000` na `Eth1/1` (`ALPHA-BGW-01`) oraz `Eth1/2` (`ALPHA-BGW-02`).',
            feedback:
              'Nieskuteczne: `Loss of Signal` (`-40.00 dBm`) oznacza przerwanie włókna; zmiana prędkości portu nie przywróci sygnału optycznego.'
          },
          {
            id: 'ms335-a2',
            label: 'Aktywuj zatwierdzone awaryjne obejście L3 WAN przez `FW-ALPHA-HA` <-> `FW-BETA-HA` dla krytycznych podsieci `TENANT-ERP`, eskaluj naruszenie SRLG do operatorów i wymagaj weryfikacji KMZ/OTDR przed zamknięciem.',
            feedback:
              'Zatwierdzona deterministyczna akcja: przywraca krytyczny ruch L3 ERP fizycznie niezależną ścieżką WAN i egzekwuje rozdzielność SRLG.'
          },
          {
            id: 'ms335-a3',
            label: 'Przenieś VIP-y `Loopback100` na przełączniki OOB w `DC-ALPHA` i tuneluj VXLAN przez podsieć OOB.',
            feedback:
              'Niebezpieczne: OOB `10.99.0.0/24` to sieć zarządzania o niskiej przepustowości; puszczenie tam ruchu VXLAN wysyci klaster `ND-CLUSTER-01`.'
          }
        ],
        preconditions: [
          'Potwierdź, że polityki `FW-ALPHA-HA` i `FW-BETA-HA` dopuszczają na ścieżce awaryjnej WAN wyłącznie krytyczne prefiksy `TENANT-ERP`.',
          'Upewnij się, że rozciągnięte obciążenia `L2VNI 10110` są bezpiecznie odseparowane lub przełączone na `DC-BETA`/`DR-GAMMA` bez split-brain.'
        ],
        riskWarning:
          'Awaryjne obejście WAN ma niższą przepustowość i wyższe opóźnienie niż 200G DWDM; ogranicz masową replikację do czasu zespawania włókien.',
        preventionSummary:
          'Wprowadź kwartalne audyty map KMZ/muf u operatorów oraz kary SLA za nieuzgodnione współbieżne prowadzenie tras `SRLG-FIBER-NORTH` i `SRLG-FIBER-SOUTH`.'
      }
    }
  });

  // 336. DCI Transport: Optical FEC / CRC gray failure on DCI-CARRIER-A
  addSim({
    id: 'ms-sim-336',
    en: {
      title: 'Roughly Half of Inter-Site WMS Scanner Sessions Time Out Periodically With All DCI Links Up',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Warehouse scanners in `DC-BETA` (`TENANT-OT-WMS`, `10.220.0.0/24`) experience intermittent TCP stalls and 30–45% packet loss reaching ERP order queues in `DC-ALPHA` (`10.111.0.0/24`), while the other half of flows finish cleanly. Every BGP EVPN session and DCI port reports `up/up`.',
        reportedTopology:
          '`BETA-LEAF-202` -> `BETA-BGW-01/02` <-> `DCI-CARRIER-A` (`ALPHA-BGW-01` `Eth1/1`) & `DCI-CARRIER-B` (`ALPHA-BGW-02` `Eth1/2`) <-> `ALPHA-LEAF-101`.',
        initialConstraints:
          'Do not reload `ALPHA-BGW-01`; live MES shop-floor flows depend on `ALPHA-BGW-01` during shift hours.'
      },
      stage2Probes: [
        {
          id: 'ms336-p1',
          label: 'Inspect `Eth1/1` error counters, FEC uncorrectable blocks, and DOM Rx power on `ALPHA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/1 counters errors\nshow interface Ethernet1/1 transceiver details\nshow interface Ethernet1/1 fec',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show interface Ethernet1/1 counters errors\n' +
            'Port      FCS-Err   Align-Err   Rcv-Err   OutDiscards\n' +
            'Eth1/1      48912           0     48912             0\n' +
            'ALPHA-BGW-01# show interface Ethernet1/1 transceiver details\n' +
            '  Rx Power: -16.40 dBm  (Low Alarm threshold -14.00 dBm)\n' +
            'ALPHA-BGW-01# show interface Ethernet1/1 fec\n' +
            '  Uncorrectable Codewords: 31204 (climbing)',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-01` `Eth1/1` (`DCI-CARRIER-A`) is experiencing severe optical attenuation (`-16.40 dBm` Rx) with climbing RS-FEC uncorrectable codewords and `48,912` FCS errors—causing ~50% ECMP hash packet loss without bringing the physical link down.'
        },
        {
          id: 'ms336-p2',
          label: 'Verify `DCI-CARRIER-B` counters on `ALPHA-BGW-02` `Eth1/2` and check BFD status on `Eth1/1`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/2 counters errors\nshow bfd neighbors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-02# show interface Ethernet1/2 counters errors\n' +
            'Eth1/2          0           0         0             0\n' +
            'ALPHA-BGW-01# show bfd neighbors\n' +
            '! BFD timers 300ms x 3; enough small BFD frames pass between micro-bursts to hold session Up',
          analysis:
            'Confirms `DCI-CARRIER-B` is error-free while small BFD control packets intermittently survive `Eth1/1` degradation.'
        },
        {
          id: 'ms336-p3',
          label: 'Capture EVPN Type-5 routes for `10.220.0.0/24` on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show bgp l2vpn evpn 10.220.0.0/24 vrf TENANT-OT-WMS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show bgp l2vpn evpn 10.220.0.0/24\n' +
            'Path 1: 10.100.100.1 (best) Valid, RD 10.200.0.201:50200',
          analysis:
            'Low-signal detour (+5 min MTTR): Control-plane Type-5 routes are completely valid; the fault is purely physical/optical gray failure on `ALPHA-BGW-01` `Eth1/1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms336-h1',
          label: 'Optical degradation (`-16.40 dBm` Rx, climbing RS-FEC uncorrectable blocks and FCS errors) on `ALPHA-BGW-01` `Eth1/1` causes a gray failure across `DCI-CARRIER-A`, corrupting half the ECMP-hashed inter-site flows.',
          isCorrect: true,
          feedback:
            'Confirmed: `Eth1/1` shows `48,912` FCS errors and `31,204` uncorrectable FEC codewords with Rx power below low-alarm threshold, while `Eth1/2` (`DCI-CARRIER-B`) has zero errors.'
        },
        {
          id: 'ms336-h2',
          label: 'A duplicate `site-id` between `DC-ALPHA` and `DC-BETA` is triggering BGW split-horizon drops.',
          isCorrect: false,
          feedback:
            'Disproved: A duplicate `site-id` blocks all multi-site traffic symmetrically across all BGWs rather than generating physical FCS/FEC errors on one port.'
        },
        {
          id: 'ms336-h3',
          label: '`TENANT-OT-WMS` lacks `route-target import 65000:50100` for `TENANT-ERP`.',
          isCorrect: false,
          feedback:
            'Disproved: Half of the scanner sessions complete cleanly, proving inter-VRF policy/routing already permits bidirectional traffic.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms336-a1',
            label: 'Clear interface counters on `ALPHA-BGW-01` `Eth1/1` and monitor for 30 minutes before taking action.',
            isSafe: false,
            feedback:
              'Unacceptable delay: `48,912` FCS errors and `-16.40 dBm` Rx alarm indicate active hard packet corruption in live production.'
          },
          {
            id: 'ms336-a2',
            label: 'Gracefully drain `DCI-CARRIER-A` by shutting down `ALPHA-BGW-01` `Eth1/1` (verifying `dci-tracking` and `BETA-BGW-01` failover to `DCI-CARRIER-B`), then dispatch optics/patch-cord cleaning and carrier OTDR test.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: removes the gray-failing `Eth1/1` link cleanly so 100% of inter-site ECMP traffic moves onto clean `DCI-CARRIER-B` while optics/fiber are serviced.'
          },
          {
            id: 'ms336-a3',
            label: 'Disable RS-FEC (`fec off`) on `ALPHA-BGW-01` `Eth1/1` to stop FEC counter increments.',
            isSafe: false,
            feedback:
              'Catastrophic: 100G QSFP28 optics depend on FEC to correct baseline bit errors; disabling FEC will increase packet loss to near 100%.'
          }
        ],
        preconditions: [
          'Verify `DCI-CARRIER-B` (`ALPHA-BGW-02` `Eth1/2` and `BETA-BGW-02` `Eth1/2`) utilization has >50% headroom before draining `DCI-CARRIER-A`.',
          'Confirm `evpn multisite dci-tracking` is configured on `ALPHA-BGW-01` `Eth1/1`.'
        ],
        riskWarning:
          'Shutting down `ALPHA-BGW-01` `Eth1/1` removes `ALPHA-BGW-01` from DCI forwarding (`dci-tracking`); brief sub-second reconvergence will occur as `ALPHA-BGW-02` assumes 100% BGW role.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/1\n' +
          '  description DRAINED_OPTICAL_DEGRADATION_CARRIER_A\n' +
          '  shutdown\n' +
          'end',
        rollbackCommands:
          '! Only after optical Rx power >= -8.0 dBm and 0 FEC/FCS errors verified on loopback/soak test\n' +
          'configure terminal\n' +
          ' interface Ethernet1/1\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-02# show interface Ethernet1/2 counters errors\n' +
          'Eth1/2          0           0         0             0\n' +
          'BETA-LEAF-202# ping vrf TENANT-OT-WMS 10.111.0.21 source 10.220.0.15 count 100\n' +
          '100 packets transmitted, 100 packets received, 0.00% packet loss',
        preventionSummary:
          'Enable NX-OS EEM / NDFC telemetry alerts for optical Rx DOM `Low Warning` and `Uncorrectable FEC > 0` with automated link-drain runbooks before gray failures impact shift operations.'
      }
    },
    uk: {
      title: 'Близько половини міжмайданчикових сесій сканерів WMS періодично зависають, хоча всі порти DCI у стані Up',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Складські сканери в `DC-BETA` (`TENANT-OT-WMS`, `10.220.0.0/24`) зазнають періодичних зависань TCP і 30–45% втрат пакетів при зверненні до черг замовлень ERP у `DC-ALPHA` (`10.111.0.0/24`), тоді як інша половина потоків завершується чисто. Усі сесії BGP EVPN і порти DCI показують `up/up`.',
        reportedTopology:
          '`BETA-LEAF-202` -> `BETA-BGW-01/02` <-> `DCI-CARRIER-A` (`ALPHA-BGW-01` `Eth1/1`) & `DCI-CARRIER-B` (`ALPHA-BGW-02` `Eth1/2`) <-> `ALPHA-LEAF-101`.',
        initialConstraints:
          'Не перезавантажуйте `ALPHA-BGW-01`; виробничі потоки MES у цеху залежать від `ALPHA-BGW-01` протягом зміни.'
      },
      stage2Probes: [
        {
          id: 'ms336-p1',
          label: 'Перевірити лічильники помилок `Eth1/1`, невиправні блоки FEC і рівень оптичного сигналу DOM Rx на `ALPHA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): порт `Eth1/1` (`DCI-CARRIER-A`) має критичне згасання оптики (`-16.40 dBm` Rx), зростання невиправних блоків RS-FEC і `48,912` помилок FCS — це викликає ~50% втрат при ECMP-хешуванні без падіння фізичного лінка.'
        },
        {
          id: 'ms336-p2',
          label: 'Перевірити лічильники `DCI-CARRIER-B` на `ALPHA-BGW-02` `Eth1/2` та стан BFD на `Eth1/1`',
          analysis:
            'Підтверджує, що `DCI-CARRIER-B` працює без жодних помилок, а малі пакети BFD періодично проходять крізь деградацію `Eth1/1`, утримуючи сусідство.'
        },
        {
          id: 'ms336-p3',
          label: 'Переглянути маршрути EVPN Type-5 для `10.220.0.0/24` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрути Type-5 у control plane повністю коректні; збій є суто фізичною «сірою» деградацією оптики на `ALPHA-BGW-01` `Eth1/1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms336-h1',
          label: 'Оптична деградація (`-16.40 dBm` Rx, зростання невиправних блоків RS-FEC і помилок FCS) на `ALPHA-BGW-01` `Eth1/1` створює «сіру» відмову на `DCI-CARRIER-A`, пошкоджуючи половину потоків ECMP.',
          feedback:
            'Підтверджено: `Eth1/1` показує `48,912` помилок FCS і `31,204` невиправних кодових слів FEC із рівнем Rx нижче аварійного порога, тоді як на `Eth1/2` помилки відсутні.'
        },
        {
          id: 'ms336-h2',
          label: 'Дубльований `site-id` між `DC-ALPHA` та `DC-BETA` спричиняє відкидання через split-horizon BGW.',
          feedback:
            'Спростовано: дубльований `site-id` симетрично блокує весь трафік на всіх BGW, а не генерує фізичні помилки FCS/FEC на одному порту.'
        },
        {
          id: 'ms336-h3',
          label: 'У `TENANT-OT-WMS` відсутній `route-target import 65000:50100` для `TENANT-ERP`.',
          feedback:
            'Спростовано: половина сесій сканерів завершується успішно, що доводить коректність політик маршрутизації між VRF.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms336-a1',
            label: 'Очистити лічильники інтерфейсу `Eth1/1` на `ALPHA-BGW-01` та спостерігати 30 хвилин.',
            feedback:
              'Неприпустима затримка: `48,912` помилок FCS і аварія `-16.40 dBm` Rx свідчать про активну втрату пакетів у продакшені.'
          },
          {
            id: 'ms336-a2',
            label: 'Коректно вивести `DCI-CARRIER-A` з експлуатації вимкненням `Eth1/1` на `ALPHA-BGW-01` (перевіривши спрацювання `dci-tracking` і перехід на `DCI-CARRIER-B`), а потім виконати чистку оптики й тест OTDR.',
            feedback:
              'Затверджене детерміноване виправлення: чисто прибирає проблемний лінк `Eth1/1`, переводячи 100% міжмайданчикового трафіку на чистий `DCI-CARRIER-B`.'
          },
          {
            id: 'ms336-a3',
            label: 'Вимкнути RS-FEC (`fec off`) на `ALPHA-BGW-01` `Eth1/1`, щоб зупинити зростання лічильників FEC.',
            feedback:
              'Катастрофічно: оптика 100G QSFP28 покладається на FEC для виправлення базових бітових помилок; вимкнення FEC підніме втрати майже до 100%.'
          }
        ],
        preconditions: [
          'Перевірте, що на `DCI-CARRIER-B` (`Eth1/2` на `ALPHA-BGW-02` і `BETA-BGW-02`) є >50% запасу пропускної здатності перед вимкненням `DCI-CARRIER-A`.',
          'Переконайтеся, що на `ALPHA-BGW-01` `Eth1/1` увімкнено `evpn multisite dci-tracking`.'
        ],
        riskWarning:
          'Вимкнення `ALPHA-BGW-01` `Eth1/1` виведе `ALPHA-BGW-01` із пересилання DCI (`dci-tracking`); відбудеться субсекундна збіжність при переході 100% ролі BGW на `ALPHA-BGW-02`.',
        preventionSummary:
          'Увімкніть алерти телеметрії NX-OS EEM / NDFC для попереджень DOM Rx і `Uncorrectable FEC > 0` з автоматичними процедурами виведення лінка до впливу на виробництво.'
      }
    },
    pl: {
      title: 'Około połowy międzylokalizacyjnych sesji skanerów WMS zawiesza się okresowo mimo aktywnych łączy DCI',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Skanery magazynowe w `DC-BETA` (`TENANT-OT-WMS`, `10.220.0.0/24`) doświadczają przerywanych zawieszeń TCP i 30–45% utraty pakietów przy połączeniach z kolejkami ERP w `DC-ALPHA` (`10.111.0.0/24`), podczas gdy druga połowa sesji działa bezbłędnie. Wszystkie sesje BGP EVPN i porty DCI pokazują `up/up`.',
        reportedTopology:
          '`BETA-LEAF-202` -> `BETA-BGW-01/02` <-> `DCI-CARRIER-A` (`ALPHA-BGW-01` `Eth1/1`) & `DCI-CARRIER-B` (`ALPHA-BGW-02` `Eth1/2`) <-> `ALPHA-LEAF-101`.',
        initialConstraints:
          'Nie restartuj `ALPHA-BGW-01`; podczas zmiany produkcyjnej zależą od niego aktywne przepływy MES.'
      },
      stage2Probes: [
        {
          id: 'ms336-p1',
          label: 'Sprawdź liczniki błędów `Eth1/1`, nienaprawialne bloki FEC i moc Rx DOM na `ALPHA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): port `Eth1/1` (`DCI-CARRIER-A`) ma silne tłumienie optyczne (`-16.40 dBm` Rx), rosnące nienaprawialne bloki RS-FEC oraz `48,912` błędów FCS — powoduje to ~50% strat w haszowaniu ECMP bez zrywania fizycznego linku.'
        },
        {
          id: 'ms336-p2',
          label: 'Sprawdź liczniki `DCI-CARRIER-B` na `ALPHA-BGW-02` `Eth1/2` oraz stan BFD na `Eth1/1`',
          analysis:
            'Potwierdza bezbłędną pracę `DCI-CARRIER-B` oraz to, że małe pakiety BFD przechodzą pomiędzy seriami błędów na `Eth1/1`.'
        },
        {
          id: 'ms336-p3',
          label: 'Sprawdź trasy EVPN Type-5 dla `10.220.0.0/24` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): trasy Type-5 w płaszczyźnie sterowania są w pełni poprawne; usterka to czysto fizyczna cicha awaria optyczna na `ALPHA-BGW-01` `Eth1/1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms336-h1',
          label: 'Degradacja optyczna (`-16.40 dBm` Rx, rosnące nienaprawialne bloki RS-FEC i błędy FCS) na `ALPHA-BGW-01` `Eth1/1` wywołuje cichą awarię na `DCI-CARRIER-A`, niszcząc połowę przepływów ECMP.',
          feedback:
            'Potwierdzone: `Eth1/1` wykazuje `48,912` błędów FCS i `31,204` nienaprawialnych słów FEC przy mocy Rx poniżej progu alarmowego, podczas gdy `Eth1/2` ma zero błędów.'
        },
        {
          id: 'ms336-h2',
          label: 'Zduplikowany `site-id` między `DC-ALPHA` i `DC-BETA` powoduje odrzucenia split-horizon na BGW.',
          feedback:
            'Obalone: duplikat `site-id` blokuje ruch symetrycznie na wszystkich BGW, a nie generuje fizycznych błędów FCS/FEC na jednym porcie.'
        },
        {
          id: 'ms336-h3',
          label: 'W `TENANT-OT-WMS` brakuje `route-target import 65000:50100` dla `TENANT-ERP`.',
          feedback:
            'Obalone: połowa sesji skanerów kończy się poprawnie, co potwierdza prawidłowy routing między VRF.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms336-a1',
            label: 'Wyczyść liczniki interfejsu `Eth1/1` na `ALPHA-BGW-01` i obserwuj przez 30 minut.',
            feedback:
              'Niedopuszczalne opóźnienie: `48,912` błędów FCS i alarm `-16.40 dBm` Rx oznaczają ciągłą degradację ruchu produkcyjnego.'
          },
          {
            id: 'ms336-a2',
            label: 'Bezpiecznie odseparuj `DCI-CARRIER-A`, wyłączając `Eth1/1` na `ALPHA-BGW-01` (weryfikując zadziałanie `dci-tracking` i przejście na `DCI-CARRIER-B`), a następnie zleć czyszczenie optyki i test OTDR.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto usuwa wadliwe łącze `Eth1/1`, kierując 100% ruchu między lokalizacjami na czyste `DCI-CARRIER-B`.'
          },
          {
            id: 'ms336-a3',
            label: 'Wyłącz RS-FEC (`fec off`) na `ALPHA-BGW-01` `Eth1/1`, aby zatrzymać przyrost liczników FEC.',
            feedback:
              'Katastrofalne: optyka 100G QSFP28 wymaga FEC do korekcji bazowych błędów bitowych; wyłączenie FEC podniesie straty pakietów niemal do 100%.'
          }
        ],
        preconditions: [
          'Sprawdź, czy `DCI-CARRIER-B` (`Eth1/2` na `ALPHA-BGW-02` i `BETA-BGW-02`) ma >50% zapasu przepustowości przed wyłączeniem `DCI-CARRIER-A`.',
          'Potwierdź, że na `ALPHA-BGW-01` `Eth1/1` włączono `evpn multisite dci-tracking`.'
        ],
        riskWarning:
          'Wyłączenie `ALPHA-BGW-01` `Eth1/1` usunie `ALPHA-BGW-01` z przekazywania DCI (`dci-tracking`); nastąpi subsekundowa rekonwergencja podczas przejęcia pełnej roli BGW przez `ALPHA-BGW-02`.',
        preventionSummary:
          'Skonfiguruj alerty telemetrii NX-OS EEM / NDFC dla progów DOM Rx oraz `Uncorrectable FEC > 0` z procedurą automatycznego wycofania łącza przed wpływem na produkcję.'
      }
    }
  });

  // 337. DCI Transport: Asymmetric path latency spike & out-of-order TCP bursts on Carrier-B
  addSim({
    id: 'ms-sim-337',
    en: {
      title: 'Synchronous Database Mirroring Between DC-ALPHA and DC-BETA Throttles by 70% With Zero Link Errors',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Database replication in `TENANT-ERP` (`10.110.0.21` <-> `10.110.0.42`) dropped from 18 Gbps to 5.2 Gbps with heavy TCP out-of-order and duplicate-ACK retransmissions. Neither `DCI-CARRIER-A` nor `DCI-CARRIER-B` shows FCS errors, drops, or BGP flaps.',
        reportedTopology:
          '`ALPHA-BGW-01/02` (`10.100.100.1`) <-> `DCI-CARRIER-A` (expected `1.8 ms`) & `DCI-CARRIER-B` (expected `3.4 ms`) <-> `BETA-BGW-01/02` (`10.200.100.1`).',
        initialConstraints:
          'Do not break dual-BGW ECMP across `DC-ALPHA` and `DC-BETA` permanently without validating replication SLA.'
      },
      stage2Probes: [
        {
          id: 'ms337-p1',
          label: 'Measure per-circuit RTT independently on `ALPHA-BGW-01` (`DCI-CARRIER-A`) and `ALPHA-BGW-02` (`DCI-CARRIER-B`)',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ping 172.31.1.2 source 172.31.1.1 count 20\nping 172.31.2.2 source 172.31.2.1 count 20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# ping 172.31.1.2 source 172.31.1.1 count 20\n' +
            'round-trip min/avg/max = 3.51/3.62/3.74 ms (DCI-CARRIER-A healthy ~1.8ms one-way)\n' +
            'ALPHA-BGW-02# ping 172.31.2.2 source 172.31.2.1 count 20\n' +
            'round-trip min/avg/max = 46.80/48.12/54.90 ms (DCI-CARRIER-B rerouted via Frankfurt/Milan protection ring!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `DCI-CARRIER-B` experienced an internal carrier MPLS/OTN protection reroute jumping RTT from `6.8 ms` to `48.1 ms`, creating severe TCP latency skew against `3.6 ms` `DCI-CARRIER-A` whenever asymmetric forwarding/multipath splits packets or ACKs.'
        },
        {
          id: 'ms337-p2',
          label: 'Inspect `show ip bgp l2vpn evpn` ECMP multipath status on `ALPHA-BGW-01/02` and `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn 10.110.0.42\nshow ip route 10.200.100.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show ip route 10.200.100.1\n' +
            '  *via 172.31.1.2, [20/0], bgp-65100 (Carrier-A, 3.6ms RTT)\n' +
            'ALPHA-BGW-02# show ip route 10.200.100.1\n' +
            '  *via 172.31.2.2, [20/0], bgp-65100 (Carrier-B, 48.1ms RTT)\n' +
            '! ALPHA-LEAF-101 load-shares to both BGWs; return from DC-BETA hashes independently across both carriers',
          analysis:
            'Explains the 44 ms asymmetric RTT skew (`forward 1.8ms + return 24ms` vs `forward 24ms + return 1.8ms`) plus jitter causing out-of-order TCP SACK/retransmits.'
        },
        {
          id: 'ms337-p3',
          label: 'Check CPU and TCAM hardware resource utilization on `ALPHA-SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show processes cpu sort | head 10\nshow hardware access-list resource utilization',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-SPINE-01# show processes cpu sort | head 10\n' +
            'CPU utilization for five seconds: 6%/0%',
          analysis:
            'Low-signal detour (+5 min MTTR): Spine CPU and TCAM are idle; throughput loss is caused by carrier latency divergence.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms337-h1',
          label: '`DCI-CARRIER-B` underwent an internal MPLS/OTN protection reroute inflating RTT from ~6.8 ms to ~48.1 ms, introducing severe forward/return latency skew against `DCI-CARRIER-A` (3.6 ms) and throttling TCP replication windows.',
          isCorrect: true,
          feedback:
            'Confirmed: Per-circuit pings isolate `48.1 ms` RTT on `DCI-CARRIER-B` versus `3.6 ms` on `DCI-CARRIER-A` with zero interface errors.'
        },
        {
          id: 'ms337-h2',
          label: '`ALPHA-SPINE-01` is suffering microburst tail drops on `Eth1/49`.',
          isCorrect: false,
          feedback:
            'Disproved: Spine resources are healthy and interface error/discard counters are zero.'
        },
        {
          id: 'ms337-h3',
          label: 'NVE VXLAN source-port UDP entropy hashing is disabled on `ALPHA-LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: UDP entropy hashing distributes flows across spines, which is working; the delay occurs in `DCI-CARRIER-B` WAN transport.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms337-a1',
            label: 'Increase `BGP` hold timers on `ISN-RS-01/02` to 180 seconds.',
            isSafe: false,
            feedback:
              'Irrelevant: BGP control-plane sessions never flapped; hold timers have zero effect on TCP data-plane RTT skew.'
          },
          {
            id: 'ms337-a2',
            label: 'Depreference `DCI-CARRIER-B` symmetrically via `LOCAL_PREF` / `MED` policy (or temporarily weight `DCI-CARRIER-A` as primary for `10.200.100.1` & `10.100.100.1` VIPs) while keeping `CARRIER-B` warm standby, and request `CARRIER-B` path restoration.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates forward/return latency skew by steering active DB replication symmetrically over the 3.6 ms DWDM path without losing failover redundancy.'
          },
          {
            id: 'ms337-a3',
            label: 'Disable `ip load-sharing` on `ALPHA-LEAF-101` across the entire `FAB-ALPHA` fabric.',
            isSafe: false,
            feedback:
              'Disruptive: breaks intra-fabric spine ECMP for all tenants without fixing `DC-ALPHA <-> DC-BETA` carrier asymmetry.'
          }
        ],
        preconditions: [
          'Verify `DCI-CARRIER-A` (`200 Gbps`) has sufficient bandwidth headroom for 100% of active `ALPHA <-> BETA` flows.',
          'Apply the `LOCAL_PREF` / `MED` shift consistently on both `DC-ALPHA` and `DC-BETA` BGWs so forward and return traffic stay on `DCI-CARRIER-A`.'
        ],
        riskWarning:
          'Shifting active load symmetrically to `DCI-CARRIER-A` temporarily removes active/active DCI bandwidth doubling; monitor `Eth1/1` utilization until `CARRIER-B` restores its primary optical path.',
        fixCommands:
          '! On ALPHA-BGW-02 and BETA-BGW-02 (depreference Carrier-B symmetrically while keeping standby)\n' +
          'configure terminal\n' +
          ' route-map RM-CARRIER-B-IN permit 10\n' +
          '  set local-preference 90\n' +
          ' route-map RM-CARRIER-B-OUT permit 10\n' +
          '  set metric 200\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' route-map RM-CARRIER-B-IN permit 10\n' +
          '  no set local-preference 90\n' +
          ' route-map RM-CARRIER-B-OUT permit 10\n' +
          '  no set metric 200\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show ip bgp vrf TENANT-ERP 10.110.0.42\n' +
          '  *via 10.100.100.1 (resolved via ALPHA-BGW-01 / DCI-CARRIER-A, 3.6ms RTT)\n' +
          '! DB mirroring throughput restored to 18.4 Gbps with 0 out-of-order spikes',
        preventionSummary:
          'Track per-carrier RTT telemetry (`IP SLA` / `TWAMP`) against `DCI-CARRIER-A` and `DCI-CARRIER-B` with automatic latency-threshold alerts for synchronous replication SLAs.'
      }
    },
    uk: {
      title: 'Синхронна реплікація БД між DC-ALPHA і DC-BETA просідає на 70% при нульових помилках на портах',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Швидкість реплікації БД у `TENANT-ERP` (`10.110.0.21` <-> `10.110.0.42`) впала з 18 Гбіт/с до 5,2 Гбіт/с із масовими out-of-order та повторними передачами duplicate-ACK. Ані `DCI-CARRIER-A`, ані `DCI-CARRIER-B` не показують помилок FCS, втрат чи флапів BGP.',
        reportedTopology:
          '`ALPHA-BGW-01/02` (`10.100.100.1`) <-> `DCI-CARRIER-A` (очікувано `1.8 ms`) & `DCI-CARRIER-B` (очікувано `3.4 ms`) <-> `BETA-BGW-01/02` (`10.200.100.1`).',
        initialConstraints:
          'Не розривайте назавжди ECMP двох BGW між `DC-ALPHA` та `DC-BETA` без перевірки SLA реплікації.'
      },
      stage2Probes: [
        {
          id: 'ms337-p1',
          label: 'Виміряти RTT окремо по кожному каналу на `ALPHA-BGW-01` (`DCI-CARRIER-A`) та `ALPHA-BGW-02` (`DCI-CARRIER-B`)',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `DCI-CARRIER-B` спрацювало внутрішнє резервне перемикання MPLS/OTN, що підняло RTT із `6.8 ms` до `48.1 ms`, створивши різкий розкид затримки відносно `3.6 ms` на `DCI-CARRIER-A`.'
        },
        {
          id: 'ms337-p2',
          label: 'Перевірити стан ECMP multipath у `show ip bgp l2vpn evpn` на `ALPHA-BGW-01/02` та `ALPHA-LEAF-101`',
          analysis:
            'Пояснює асиметрію затримки в 44 мс (`прямо 1.8 мс + назад 24 мс`), що спричиняє невпорядковане прибуття сегментів TCP SACK.'
        },
        {
          id: 'ms337-p3',
          label: 'Перевірити завантаження CPU та ресурси TCAM на `ALPHA-SPINE-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): CPU та TCAM на Spine майже вільні; втрата пропускної здатності зумовлена розбіжністю затримок у транспорті оператора.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms337-h1',
          label: 'На `DCI-CARRIER-B` відбувся внутрішній захисний перемаршрут MPLS/OTN, що збільшило RTT з ~6.8 мс до ~48.1 мс і створило критичну асиметрію затримки відносно `DCI-CARRIER-A` (3.6 мс).',
          feedback:
            'Підтверджено: поканальні пінги ізолюють `48.1 ms` RTT на `DCI-CARRIER-B` проти `3.6 ms` на `DCI-CARRIER-A` без жодних помилок інтерфейсів.'
        },
        {
          id: 'ms337-h2',
          label: 'На `ALPHA-SPINE-01` `Eth1/49` виникають мікросплескові відкидання черг.',
          feedback:
            'Спростовано: ресурси Spine у нормі, а лічильники відкидань та помилок нульові.'
        },
        {
          id: 'ms337-h3',
          label: 'На `ALPHA-LEAF-101` вимкнено ентропійне хешування UDP-порту джерела для VXLAN.',
          feedback:
            'Спростовано: розподіл потоків на Spine працює; затримка виникає в транспортній мережі `DCI-CARRIER-B`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms337-a1',
            label: 'Збільшити таймери утримання BGP на `ISN-RS-01/02` до 180 секунд.',
            feedback:
              'Недоречно: сесії BGP не падали; таймери BGP не впливають на асиметрію RTT у площині даних TCP.'
          },
          {
            id: 'ms337-a2',
            label: 'Симетрично знизити пріоритет `DCI-CARRIER-B` через `LOCAL_PREF` / `MED` (залишивши його в теплому резерві), перевівши активний трафік на `DCI-CARRIER-A`, і вимагати у провайдера відновлення прямої траси.',
            feedback:
              'Затверджене детерміноване виправлення: усуває асиметрію затримки, симетрично спрямовуючи реплікацію БД через 3.6-мілісекундний шлях DWDM без втрати резерву.'
          },
          {
            id: 'ms337-a3',
            label: 'Вимкнути `ip load-sharing` на `ALPHA-LEAF-101` у всій фабриці `FAB-ALPHA`.',
            feedback:
              'Деструктивно: руйнує внутрішньофабричний ECMP на Spine для всіх тенантів без усунення асиметрії операторів.'
          }
        ],
        preconditions: [
          'Переконайтеся, що канал `DCI-CARRIER-A` (`200 Gbps`) має достатній запас ємності для 100% активних потоків `ALPHA <-> BETA`.',
          'Застосуйте зміну `LOCAL_PREF` / `MED` узгоджено на BGW у `DC-ALPHA` та `DC-BETA`, щоб прямий і зворотний трафік ішли через `DCI-CARRIER-A`.'
        ],
        riskWarning:
          'Симетричне переведення навантаження на `DCI-CARRIER-A` тимчасово прибирає подвоєння смуги active/active; контролюйте завантаження `Eth1/1`, доки `CARRIER-B` не відновить основну трасу.',
        preventionSummary:
          'Відстежуйте телеметрію RTT по кожному оператору (`IP SLA` / `TWAMP`) з автоматичними алертами порога затримки для SLA синхронної реплікації.'
      }
    },
    pl: {
      title: 'Synchroniczna replikacja baz między DC-ALPHA i DC-BETA spada o 70% przy braku błędów na portach',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Przepustowość replikacji baz danych w `TENANT-ERP` (`10.110.0.21` <-> `10.110.0.42`) spadła z 18 Gbps do 5,2 Gbps przy licznych pakietach out-of-order i retransmisjach duplicate-ACK. Ani `DCI-CARRIER-A`, ani `DCI-CARRIER-B` nie wykazują błędów FCS, odrzuceń ani flapów BGP.',
        reportedTopology:
          '`ALPHA-BGW-01/02` (`10.100.100.1`) <-> `DCI-CARRIER-A` (oczekiwane `1.8 ms`) & `DCI-CARRIER-B` (oczekiwane `3.4 ms`) <-> `BETA-BGW-01/02` (`10.200.100.1`).',
        initialConstraints:
          'Nie rozbijaj na stałe ECMP między BGW w `DC-ALPHA` i `DC-BETA` bez weryfikacji SLA replikacji.'
      },
      stage2Probes: [
        {
          id: 'ms337-p1',
          label: 'Zmierz RTT osobno na każdym łączu z `ALPHA-BGW-01` (`DCI-CARRIER-A`) i `ALPHA-BGW-02` (`DCI-CARRIER-B`)',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `DCI-CARRIER-B` zadziałało wewnętrzne przełączenie ochronne MPLS/OTN, podnosząc RTT z `6.8 ms` do `48.1 ms` i powodując ogromny rozrzut opóźnień wobec `3.6 ms` na `DCI-CARRIER-A`.'
        },
        {
          id: 'ms337-p2',
          label: 'Sprawdź stan wielościeżkowości ECMP w `show ip bgp l2vpn evpn` na `ALPHA-BGW-01/02` i `ALPHA-LEAF-101`',
          analysis:
            'Tłumaczy 44 ms asymetrii RTT (`tam 1.8 ms + powrót 24 ms`), powodującej nieuporządkowane pakiety TCP SACK i retransmisje.'
        },
        {
          id: 'ms337-p3',
          label: 'Sprawdź wykorzystanie CPU i TCAM na `ALPHA-SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): zasoby CPU i TCAM na Spine są niemal puste; spadek wydajności wynika z rozjazdu opóźnień u operatora.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms337-h1',
          label: 'W `DCI-CARRIER-B` nastąpiło wewnętrzne przełączenie ochronne MPLS/OTN zwiększające RTT z ~6.8 ms do ~48.1 ms, co wprowadza silną asymetrię opóźnień wobec `DCI-CARRIER-A` (3.6 ms) i dławi okno TCP.',
          feedback:
            'Potwierdzone: pingi per łącze izolują `48.1 ms` RTT na `DCI-CARRIER-B` wobec `3.6 ms` na `DCI-CARRIER-A` przy zerowych błędach interfejsów.'
        },
        {
          id: 'ms337-h2',
          label: 'Na `ALPHA-SPINE-01` `Eth1/49` występują odrzucenia z mikroburstów.',
          feedback:
            'Obalone: zasoby Spine są w normie, a liczniki błędów i odrzuceń wynoszą zero.'
        },
        {
          id: 'ms337-h3',
          label: 'Na `ALPHA-LEAF-101` wyłączono haszowanie entropii portu źródłowego UDP dla VXLAN.',
          feedback:
            'Obalone: rozkład ruchu na Spine działa; opóźnienie powstaje w transporcie WAN `DCI-CARRIER-B`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms337-a1',
            label: 'Zwiększ timer BGP hold na `ISN-RS-01/02` do 180 sekund.',
            feedback:
              'Bezcelowe: sesje BGP nie zrywały połączeń; timery BGP nie wpływają na asymetrię RTT w płaszczyźnie danych TCP.'
          },
          {
            id: 'ms337-a2',
            label: 'Symetrycznie obniż priorytet `DCI-CARRIER-B` przez `LOCAL_PREF` / `MED` (pozostawiając je jako ciepły zapas), kierując aktywny ruch symetrycznie na `DCI-CARRIER-A`, i zażądaj od operatora przywrócenia głównej trasy.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: eliminuje asymetrię opóźnień, kierując aktywną replikację baz przez 3.6-milisekundowe łącze DWDM bez utraty nadmiarowości.'
          },
          {
            id: 'ms337-a3',
            label: 'Wyłącz `ip load-sharing` na `ALPHA-LEAF-101` w całym fabric `FAB-ALPHA`.',
            feedback:
              'Destrukcyjne: niszczy wewnętrzny ECMP Spine dla wszystkich najemców, nie usuwając asymetrii łączy DCI.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `DCI-CARRIER-A` (`200 Gbps`) ma wystarczający zapas pasma dla 100% aktywnych przepływów `ALPHA <-> BETA`.',
          'Wdróż zmianę `LOCAL_PREF` / `MED` spójnie na BGW w `DC-ALPHA` i `DC-BETA`, aby ruch w obie strony trzymał się `DCI-CARRIER-A`.'
        ],
        riskWarning:
          'Symetryczne przeniesienie obciążenia na `DCI-CARRIER-A` tymczasowo znosi podwojenie pasma active/active; monitoruj utylizację `Eth1/1` do czasu naprawy trasy `CARRIER-B`.',
        preventionSummary:
          'Monitoruj telemetrię RTT per operator (`IP SLA` / `TWAMP`) z automatycznymi alertami przekroczenia progu opóźnień dla SLA replikacji synchronicznej.'
      }
    }
  });

  // 338. DCI Transport: Carrier QoS shaper policing VXLAN/BGP bursts during nightly backup
  addSim({
    id: 'ms-sim-338',
    en: {
      title: 'Every Night at 02:00 UTC eBGP EVPN Sessions Over Carrier-B Flap Repeatedly for 40 Minutes',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Precisely between 02:00 and 02:40 UTC nightly, `ALPHA-BGW-02` and `BETA-BGW-02` lose their eBGP `l2vpn evpn` sessions to `ISN-RS-01/02` via `DCI-CARRIER-B` with `Hold Timer Expired`. `DCI-CARRIER-A` remains rock solid all night.',
        reportedTopology:
          '`ALPHA-BGW-02` (`10.100.0.202`, `Eth1/2`) <-> `DCI-CARRIER-B` (`2 x 100 Gbps`, `SRLG-FIBER-SOUTH`) <-> `ISN-RS-01/02` & `BETA-BGW-02`. Nightly `TENANT-ERP` snapshot sync runs 02:00–02:45 UTC.',
        initialConstraints:
          'Do not cancel the 02:00 UTC ERP snapshot replication permanently; find why BGP control packets starve during bulk transfers.'
      },
      stage2Probes: [
        {
          id: 'ms338-p1',
          label: 'Inspect `Eth1/2` egress rate, QoS queue drops, and DSCP markings of BGP vs VXLAN traffic on `ALPHA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/2 | include rate|drop\nshow policy-map interface Ethernet1/2\nshow running-config interface Ethernet1/2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-02# show interface Ethernet1/2 | include rate|drop\n' +
            '  5 minute output rate 10.42 Gbps, 1210482 packets/sec\n' +
            '  0 output drops on local switch\n' +
            'ALPHA-BGW-02# show policy-map interface Ethernet1/2\n' +
            '! No egress QoS shaping/marking policy applied; Carrier-B circuit contracted at 10 Gbps CIR on MPLS sub-rate\n' +
            '! Bulk VXLAN outer packets inherit inner DSCP 0 (best-effort) AND BGP TCP control shares default class',
          analysis:
            'High-signal isolation (+2 min MTTR): Snapshot sync hits `10.42 Gbps` against `DCI-CARRIER-B`’s contracted `10 Gbps` carrier ingress policer; without local hierarchical QoS shaping (`10G`) + strict-priority `CS6` queuing for BGP/BFD on `ALPHA-BGW-02`, the carrier PE tail-drops BGP keepalives indiscriminately.'
        },
        {
          id: 'ms338-p2',
          label: 'Inspect BGP hold-timer logs and `show ip bgp neighbors` drop diagnostics on `ISN-RS-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn neighbors 10.100.0.202 | include Reset|Hold|Last',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ISN-RS-02# show bgp l2vpn evpn neighbors 10.100.0.202 | include Reset|Hold|Last\n' +
            '  Last reset 04:12:18, due to BGP Notification sent, hold time expired',
          analysis:
            'Confirms pure keepalive starvation (`hold time expired`) only during peak 02:00 UTC traffic bursts.'
        },
        {
          id: 'ms338-p3',
          label: 'Verify `DCI-CARRIER-A` optical TX/RX power at 02:15 UTC',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/1 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show interface Ethernet1/1 transceiver details\n' +
            '  Tx Power: -1.45 dBm  Rx Power: -3.20 dBm (Normal)',
          analysis:
            'Low-signal detour (+4 min MTTR): `DCI-CARRIER-A` has no errors or flaps; the congestion occurs strictly on `DCI-CARRIER-B`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms338-h1',
          label: 'Nightly snapshot replication exceeds `DCI-CARRIER-B`’s `10 Gbps` carrier CIR policer (`10.42 Gbps` offered on a `100G` physical port), causing the carrier PE to tail-drop unprioritized BGP keepalives and expire hold timers.',
          isCorrect: true,
          feedback:
            'Confirmed: Local switch shows 0 drops at `10.42 Gbps` because the physical NIC is 100G, while the carrier MPLS policer drops excess burst traffic including `CS6`/default-queued BGP keepalives.'
        },
        {
          id: 'ms338-h2',
          label: 'An automated cron job on `ND-CLUSTER-01` restarts BGP nightly at 02:00 UTC.',
          isCorrect: false,
          feedback:
            'Disproved: `ISN-RS-02` logs `hold time expired`, not `Admin shut/Peer closed the session`.'
        },
        {
          id: 'ms338-h3',
          label: '`ALPHA-BGW-02` `Eth1/2` suffers from `tx-pause` flow-control storm.',
          isCorrect: false,
          feedback:
            'Disproved: Local egress drops and pause frames are zero; packet loss happens downstream inside `DCI-CARRIER-B`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms338-a1',
            label: 'Disable BGP `graceful-restart` and lower BGP keepalive/hold timers to `1s / 3s` on `DCI-CARRIER-B`.',
            isSafe: false,
            feedback:
              'Makes outages worse: shortening hold timers to 3 seconds during unshaped carrier policing triggers constant rapid BGP flaps.'
          },
          {
            id: 'ms338-a2',
            label: 'Apply an egress hierarchical QoS shaping policy (`9.8 Gbps` ceiling matching CIR) on `ALPHA-BGW-02` / `BETA-BGW-02` `Eth1/2` with guaranteed/priority queue for BGP `CS6`/BFD, and ensure outer VXLAN/control DSCP preservation.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: prevents overshooting the carrier 10G policer while guaranteeing BGP keepalives never drop behind bulk snapshot VXLAN packets.'
          },
          {
            id: 'ms338-a3',
            label: 'Block all `TENANT-ERP` replication traffic permanently on `Eth1/2`.',
            isSafe: false,
            feedback:
              'Violates constraint: blocks required DR snapshot replication instead of enforcing proper QoS scheduling.'
          }
        ],
        preconditions: [
          'Confirm exact contracted CIR/PIR and DSCP queue mapping (`CS6` / `EF` / `AF`) in `DCI-CARRIER-B` SLA specification.',
          'Apply matching egress shaping and priority queuing symmetrically on both `ALPHA-BGW-02` and `BETA-BGW-02` `Eth1/2`.'
        ],
        riskWarning:
          'Attaching a service-policy to `Eth1/2` re-programs hardware queuing; test during off-peak window and verify `CS6` queue match counters increment for BGP/BFD.',
        fixCommands:
          'configure terminal\n' +
          ' class-map match-any CM-CTRL\n' +
          '  match dscp cs6\n' +
          ' policy-map PM-DCI-CARRIER-B-OUT\n' +
          '  class CM-CTRL\n' +
          '   priority level 1\n' +
          '   police cir 100 mbps\n' +
          '  class class-default\n' +
          '   shape average 9800 mbps\n' +
          ' interface Ethernet1/2\n' +
          '  service-policy output PM-DCI-CARRIER-B-OUT\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/2\n' +
          '  no service-policy output PM-DCI-CARRIER-B-OUT\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-02# show policy-map interface Ethernet1/2\n' +
          '  Class-map (qos-group): CM-CTRL (priority level 1)\n' +
          '    Transmitted: 18420 pkts, Dropped: 0 pkts\n' +
          '  Class-map (qos-group): class-default (shape 9800 mbps)\n' +
          '! 02:00-02:45 UTC snapshot window completed with 0 BGP EVPN resets',
        preventionSummary:
          'Whenever sub-rate MPLS circuits (`10G` CIR on `100G` ports) terminate on BGWs, mandate local egress shaping (`98%` CIR) and strict-priority `CS6` control-plane protection in NDFC DCI templates.'
      }
    },
    uk: {
      title: 'Щодня о 02:00 UTC сесії eBGP EVPN через Carrier-B циклічно падають протягом 40 хвилин',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щопівночі з 02:00 до 02:40 UTC на `ALPHA-BGW-02` і `BETA-BGW-02` падають сесії eBGP `l2vpn evpn` до `ISN-RS-01/02` через `DCI-CARRIER-B` із причиною `Hold Timer Expired`. Канал `DCI-CARRIER-A` стабільний всю ніч.',
        reportedTopology:
          '`ALPHA-BGW-02` (`10.100.0.202`, `Eth1/2`) <-> `DCI-CARRIER-B` (`2 x 100 Gbps`, `SRLG-FIBER-SOUTH`) <-> `ISN-RS-01/02` & `BETA-BGW-02`. Нічна синхронізація знімків `TENANT-ERP` триває 02:00–02:45 UTC.',
        initialConstraints:
          'Не скасовуйте нічну реплікацію знімків ERP о 02:00 UTC; зʼясуйте, чому пакети керування BGP голодують під час масової передачі.'
      },
      stage2Probes: [
        {
          id: 'ms338-p1',
          label: 'Перевірити швидкість виходу, дропи черг QoS та маркування DSCP на `Eth1/2` `ALPHA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): синхронізація знімків досягає `10.42 Gbps` проти контрактного полісера `10 Gbps` CIR у `DCI-CARRIER-B`; без локального шейпінгу (`10G`) і пріоритетної черги `CS6` для BGP/BFD маршрутизатор PE провайдера безрозбірно відкидає keepalive BGP.'
        },
        {
          id: 'ms338-p2',
          label: 'Перевірити логи таймера утримання BGP та причину скидання у `show ip bgp neighbors` на `ISN-RS-02`',
          analysis:
            'Підтверджує чисте голодування keepalive (`hold time expired`) виключно під час піків трафіку о 02:00 UTC.'
        },
        {
          id: 'ms338-p3',
          label: 'Перевірити оптичну потужність TX/RX на `DCI-CARRIER-A` о 02:15 UTC',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `DCI-CARRIER-A` працює без помилок; перевантаження виникає виключно на `DCI-CARRIER-B`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms338-h1',
          label: 'Нічна реплікація перевищує контрактний полісер `10 Gbps` CIR на `DCI-CARRIER-B` (`10.42 Gbps` на 100G-порту), через що PE оператора відкидає непріоритезовані keepalive BGP і зриває hold-таймери.',
          feedback:
            'Підтверджено: локальний комутатор не має втрат на `10.42 Gbps`, бо порт фізично 100G, а полісер оператора зрізає надлишок разом із пакетами BGP.'
        },
        {
          id: 'ms338-h2',
          label: 'Планувальник cron на `ND-CLUSTER-01` щоночі перезапускає BGP о 02:00 UTC.',
          feedback:
            'Спростовано: `ISN-RS-02` фіксує `hold time expired`, а не адміністративне закриття сесії.'
        },
        {
          id: 'ms338-h3',
          label: 'На `ALPHA-BGW-02` `Eth1/2` виникає шторм пауз керування потоком `tx-pause`.',
          feedback:
            'Спростовано: локальні вихідні втрати й кадри паузи нульові; втрата пакетів відбувається далі всередині `DCI-CARRIER-B`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms338-a1',
            label: 'Вимкнути `graceful-restart` BGP і зменшити таймери BGP до `1s / 3s` на `DCI-CARRIER-B`.',
            feedback:
              'Погіршує ситуацію: скорочення hold-таймера до 3 секунд під час полісингу оператора спричинить безперервні флапи BGP.'
          },
          {
            id: 'ms338-a2',
            label: 'Застосувати вихідну політику ієрархічного QoS-шейпінгу (`9.8 Gbps` під CIR) на `Eth1/2` `ALPHA-BGW-02` / `BETA-BGW-02` із пріоритетною чергою для BGP `CS6`/BFD і збереженням DSCP.',
            feedback:
              'Затверджене детерміноване виправлення: запобігає спрацюванню полісера 10G у провайдера та гарантує проходження keepalive BGP попереду масових пакетів VXLAN.'
          },
          {
            id: 'ms338-a3',
            label: 'Назавжди заблокувати весь трафік реплікації `TENANT-ERP` на `Eth1/2`.',
            feedback:
              'Порушує обмеження: блокує необхідну реплікацію знімків DR замість належного планування QoS.'
          }
        ],
        preconditions: [
          'Підтвердіть точні CIR/PIR та мапу черг DSCP (`CS6` / `EF` / `AF`) у контракті SLA з `DCI-CARRIER-B`.',
          'Застосуйте ідентичний вихідний шейпінг і пріоритетну чергу симетрично на `Eth1/2` обох вузлів `ALPHA-BGW-02` і `BETA-BGW-02`.'
        ],
        riskWarning:
          'Привʼязка `service-policy` до `Eth1/2` перепрограмує апаратні черги; протестуйте у вікно обслуговування та перевірте лічильники черги `CS6`.',
        preventionSummary:
          'Для всіх субшвидкісних каналів MPLS (`10G` CIR на портах `100G`) обовʼязково вимагайте локальний вихідний шейпінг (`98%` CIR) і пріоритет `CS6` у шаблонах NDFC DCI.'
      }
    },
    pl: {
      title: 'Każdej nocy o 02:00 UTC sesje eBGP EVPN przez Carrier-B zrywają się cyklicznie przez 40 minut',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dokładnie między 02:00 a 02:40 UTC każdej nocy `ALPHA-BGW-02` i `BETA-BGW-02` tracą sesje eBGP `l2vpn evpn` do `ISN-RS-01/02` przez `DCI-CARRIER-B` z komunikatem `Hold Timer Expired`. Łącze `DCI-CARRIER-A` działa stabilnie całą noc.',
        reportedTopology:
          '`ALPHA-BGW-02` (`10.100.0.202`, `Eth1/2`) <-> `DCI-CARRIER-B` (`2 x 100 Gbps`, `SRLG-FIBER-SOUTH`) <-> `ISN-RS-01/02` & `BETA-BGW-02`. Nocna synchronizacja migawek `TENANT-ERP` działa 02:00–02:45 UTC.',
        initialConstraints:
          'Nie anuluj na stałe nocnej replikacji migawek ERP o 02:00 UTC; ustal, dlaczego pakiety sterujące BGP głodują podczas masowych transferów.'
      },
      stage2Probes: [
        {
          id: 'ms338-p1',
          label: 'Sprawdź ruch wyjściowy `Eth1/2`, odrzucenia kolejek QoS i oznaczenia DSCP na `ALPHA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): synchronizacja migawek osiąga `10.42 Gbps` przy kontraktowym policerze `10 Gbps` CIR na `DCI-CARRIER-B`; bez lokalnego shapingu (`10G`) i kolejki priorytetowej `CS6` dla BGP/BFD, router PE operatora bezwzględnie odrzuca pakiety keepalive BGP.'
        },
        {
          id: 'ms338-p2',
          label: 'Sprawdź logi wygaśnięcia BGP oraz diagnostykę rozłączeń w `show ip bgp neighbors` na `ISN-RS-02`',
          analysis:
            'Potwierdza czyste zagłodzenie keepalive (`hold time expired`) wyłącznie w oknie szczytowego ruchu o 02:00 UTC.'
        },
        {
          id: 'ms338-p3',
          label: 'Sprawdź moc optyczną TX/RX na `DCI-CARRIER-A` o 02:15 UTC',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `DCI-CARRIER-A` nie wykazuje błędów ani przerw; przeciążenie zachodzi wyłącznie na `DCI-CARRIER-B`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms338-h1',
          label: 'Nocna replikacja przekracza kontraktowy policer `10 Gbps` CIR na `DCI-CARRIER-B` (`10.42 Gbps` na porcie 100G), przez co PE operatora odrzuca niepriorytetowe pakiety keepalive BGP i wygasza sesje.',
          feedback:
            'Potwierdzone: przełącznik lokalny nie ma strat przy `10.42 Gbps`, ponieważ port ma 100G, a policer operatora tnie nadmiar ruchu wraz z pakietami BGP.'
        },
        {
          id: 'ms338-h2',
          label: 'Zadanie cron na `ND-CLUSTER-01` restartuje BGP co noc o 02:00 UTC.',
          feedback:
            'Obalone: `ISN-RS-02` rejestruje `hold time expired`, a nie administracyjne zamknięcie sesji.'
        },
        {
          id: 'ms338-h3',
          label: 'Na `ALPHA-BGW-02` `Eth1/2` występuje burza ramek `tx-pause`.',
          feedback:
            'Obalone: lokalne odrzucenia wyjściowe i ramki pause wynoszą zero; straty zachodzą dalej wewnątrz `DCI-CARRIER-B`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms338-a1',
            label: 'Wyłącz `graceful-restart` BGP i skróć timery BGP do `1s / 3s` na `DCI-CARRIER-B`.',
            feedback:
              'Pogarsza awarię: skrócenie timera hold do 3 sekund podczas działania policera operatora wywoła ciągłe flapy BGP.'
          },
          {
            id: 'ms338-a2',
            label: 'Zastosuj wyjściową politykę hierarchicznego shapingu QoS (`9.8 Gbps` poniżej CIR) na `Eth1/2` w `ALPHA-BGW-02` / `BETA-BGW-02` z kolejką priorytetową dla BGP `CS6`/BFD oraz zachowaniem DSCP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zapobiega uruchomieniu policera 10G u operatora i gwarantuje priorytet dla keepalive BGP przed ruchem VXLAN.'
          },
          {
            id: 'ms338-a3',
            label: 'Zablokuj na stałe cały ruch replikacji `TENANT-ERP` na `Eth1/2`.',
            feedback:
              'Narusza wymaganie: blokuje wymaganą replikację migawek DR zamiast wdrożyć właściwy harmonogram QoS.'
          }
        ],
        preconditions: [
          'Potwierdź dokładne wartości CIR/PIR oraz mapowanie DSCP (`CS6` / `EF` / `AF`) w umowie SLA dla `DCI-CARRIER-B`.',
          'Zastosuj identyczny wyjściowy shaping i kolejkę priorytetową symetrycznie na `Eth1/2` w `ALPHA-BGW-02` i `BETA-BGW-02`.'
        ],
        riskWarning:
          'Przypisanie `service-policy` do `Eth1/2` przeprogramowuje kolejki sprzętowe; przetestuj poza godzinami szczytu i sprawdź liczniki kolejki `CS6`.',
        preventionSummary:
          'Dla wszystkich łączy MPLS poniżej prędkości portu (`10G` CIR na portach `100G`) wymuszaj lokalny wyjściowy shaping (`98%` CIR) i ochronę `CS6` w szablonach NDFC DCI.'
      }
    }
  });

  // 339. Border Gateway: Missing fabric-tracking causes silent blackhole on spine uplink loss
  addSim({
    id: 'ms-sim-339',
    en: {
      title: 'Single Spine Uplink Failure on ALPHA-BGW-01 Blackholes Half of Inbound Multi-Site Traffic',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After both `Eth1/49` and `Eth1/50` uplinks from `ALPHA-BGW-01` to `ALPHA-SPINE-01/02` flapped and `Eth1/49` stayed down due to a faulty optic, ~50% of `DC-BETA` and `DR-GAMMA` traffic into `DC-ALPHA` started blackholing silently—even though `ALPHA-BGW-02` has full spine connectivity.',
        reportedTopology:
          '`BETA-BGW-01/02` -> `DCI-CARRIER-A/B` -> `ALPHA-BGW-01` (`Lo100` `10.100.100.1/32`, `Eth1/49` down, `Eth1/50` down after optical swap) & `ALPHA-BGW-02` (`Eth1/49-50` up) -> `ALPHA-SPINE-01/02`.',
        initialConstraints:
          'Do not reload `ALPHA-BGW-01` yet; determine why `DCI-CARRIER-A` keeps delivering VXLAN packets to an isolated BGW.'
      },
      stage2Probes: [
        {
          id: 'ms339-p1',
          label: 'Inspect `show evpn multisite dci-tracking` / `fabric-tracking` and `show running-config interface Ethernet1/49-50` on `ALPHA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve multisite dci-links\nshow nve multisite fabric-links\nshow running-config interface Ethernet1/49-50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show nve multisite fabric-links\n' +
            '! Output empty: neither Ethernet1/49 nor Ethernet1/50 is configured with evpn multisite fabric-tracking!\n' +
            'ALPHA-BGW-01# show interface loopback100\n' +
            'loopback100 is up, line protocol is up (10.100.100.1/32)\n' +
            '! Without fabric-tracking, Lo100 stays Up and advertised to ISN even with 0 spine paths!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-01` has `evpn multisite fabric-tracking` omitted from both `Eth1/49` and `Eth1/50`. Even though all spine uplinks are down, `Loopback100` (`10.100.100.1/32`) stays `up` and continues attracting 50% of remote DCI traffic into an isolated BGW.'
        },
        {
          id: 'ms339-p2',
          label: 'Verify `show ip bgp l2vpn evpn` advertisement of `10.100.100.1/32` toward `ISN-RS-01` on `ALPHA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp ipv4 unicast neighbors 172.31.1.2 advertised-routes\nshow interface Ethernet1/49-50 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show interface Ethernet1/49-50 brief\n' +
            'Eth1/49       --      down    xcvrAbsent\n' +
            'Eth1/50       --      down    Link not connected\n' +
            'ALPHA-BGW-01# show bgp ipv4 unicast neighbors 172.31.1.2 advertised-routes\n' +
            '*> 10.100.100.1/32  0.0.0.0  0  32768 i',
          analysis:
            'Confirms `ALPHA-BGW-01` has ZERO fabric paths to `ALPHA-SPINE-01/02` yet continues advertising `10.100.100.1/32` to `ISN-RS-01`, attracting 50% of `DC-BETA` traffic into a dead end.'
        },
        {
          id: 'ms339-p3',
          label: 'Inspect `ALPHA-LEAF-101` `show nve peers` for `BETA-BGW` PIPs',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show nve peers\n' +
            'nve1  10.100.100.1  Up  CP  (BGW local anycast VIP)',
          analysis:
            'Low-signal detour (+5 min MTTR): Leaf NVE peers stay up via `ALPHA-BGW-02`; the blackhole happens on the inbound DCI path arriving at isolated `ALPHA-BGW-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms339-h1',
          label: '`evpn multisite fabric-tracking` was omitted from `ALPHA-BGW-01`’s active spine uplinks (or only an unrelated port was tracked), so `Loopback100` (`10.100.100.1/32`) remained `up` and advertised over DCI after losing all spine connectivity.',
          isCorrect: true,
          feedback:
            'Confirmed: Both `Eth1/49` and `Eth1/50` are down, yet `Loopback100` stays `up` and `10.100.100.1/32` is still advertised to `ISN-RS-01`, blackholing 50% of inbound traffic.'
        },
        {
          id: 'ms339-h2',
          label: '`DCI-CARRIER-A` failed to learn `10.200.100.1/32` from `DC-BETA`.',
          isCorrect: false,
          feedback:
            'Disproved: `DC-BETA` traffic is actively reaching `ALPHA-BGW-01` over `DCI-CARRIER-A`; the drop occurs inside `ALPHA-BGW-01` due to missing spine uplinks.'
        },
        {
          id: 'ms339-h3',
          label: '`ALPHA-BGW-02` lacks `dci-tracking` on `Eth1/2`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-02` has healthy spine and DCI connectivity and handles its 50% share normally.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms339-a1',
            label: 'Shut down `ALPHA-BGW-02` `Eth1/2` to force all traffic onto `ALPHA-BGW-01`.',
            isSafe: false,
            feedback:
              'Total outage: `ALPHA-BGW-01` has zero spine uplinks; shutting down `ALPHA-BGW-02` severs `DC-ALPHA` completely.'
          },
          {
            id: 'ms339-a2',
            label: 'Admin-shut `ALPHA-BGW-01` DCI interface `Eth1/1` (or `Loopback100`) immediately to withdraw `10.100.100.1/32` toward `ALPHA-BGW-01` and restore 100% flow via `ALPHA-BGW-02`, then add `evpn multisite fabric-tracking` to all spine uplinks (`Eth1/49-50`) before re-enabling.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: stops the blackhole immediately via `ALPHA-BGW-02` and permanently fixes `fabric-tracking` so `Loopback100` auto-withdraws if all spine links ever drop again.'
          },
          {
            id: 'ms339-a3',
            label: 'Configure a static route for `10.110.0.0/24` on `ALPHA-BGW-01` pointing out `Eth1/1` back to `ISN-RS-01`.',
            isSafe: false,
            feedback:
              'Routing loop: bounces `DC-BETA` packets back across the DCI toward `ISN-CORE` without reaching `DC-ALPHA` leaves.'
          }
        ],
        preconditions: [
          'Confirm `ALPHA-BGW-02` `Eth1/49-50` and `Eth1/2` (`DCI-CARRIER-B`) are healthy before draining `ALPHA-BGW-01` `Eth1/1`.',
          'Audit `ALPHA-BGW-02`, `BETA-BGW-01/02`, and `GAMMA-BGW-01/02` to verify every spine uplink carries `evpn multisite fabric-tracking`.'
        ],
        riskWarning:
          'Shutting `Eth1/1` on `ALPHA-BGW-01` triggers immediate BGP/DCI withdrawal to `ALPHA-BGW-02`; restore `Eth1/49-50` optics and `fabric-tracking` before bringing `Eth1/1` back online.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/1\n' +
          '  shutdown\n' +
          ' interface Ethernet1/49-50\n' +
          '  evpn multisite fabric-tracking\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/1\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show nve multisite fabric-links\n' +
          'Ethernet1/49    Down (tracked)\n' +
          'Ethernet1/50    Down (tracked)\n' +
          '! Loopback100 auto-brought down by Multi-Site tracking; 100% traffic flows cleanly via ALPHA-BGW-02',
        preventionSummary:
          'Enforce NDFC `MSD-EUROFORGE` compliance rules requiring `evpn multisite fabric-tracking` on 100% of BGW-to-Spine ports and `dci-tracking` on 100% of BGW-to-DCI ports.'
      }
    },
    uk: {
      title: 'Відмова аплінків Spine на ALPHA-BGW-01 спричиняє тиху «чорну діру» для половини вхідного міжмайданчикового трафіку',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після того як обидва аплінки `Eth1/49` і `Eth1/50` від `ALPHA-BGW-01` до `ALPHA-SPINE-01/02` впали через оптичні роботи, ~50% трафіку з `DC-BETA` та `DR-GAMMA` до `DC-ALPHA` почали тихо зникати, хоча `ALPHA-BGW-02` має повний звʼязок зі Spine.',
        reportedTopology:
          '`BETA-BGW-01/02` -> `DCI-CARRIER-A/B` -> `ALPHA-BGW-01` (`Lo100` `10.100.100.1/32`, `Eth1/49-50` down) & `ALPHA-BGW-02` (`Eth1/49-50` up) -> `ALPHA-SPINE-01/02`.',
        initialConstraints:
          'Не перезавантажуйте `ALPHA-BGW-01`; спершу зʼясуйте, чому `DCI-CARRIER-A` продовжує доставляти пакети VXLAN на ізольований BGW.'
      },
      stage2Probes: [
        {
          id: 'ms339-p1',
          label: 'Перевірити `show nve multisite fabric-links` та конфігурацію `Ethernet1/49-50` на `ALPHA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): через відсутність `evpn multisite fabric-tracking` на всіх активних аплінках до Spine інтерфейс `Loopback100` (`10.100.100.1/32`) залишився в стані `Up` і продовжив оголошуватися в ISN навіть після втрати всіх шляхів до фабрики.'
        },
        {
          id: 'ms339-p2',
          label: 'Перевірити анонси `10.100.100.1/32` у бік `ISN-RS-01` на `ALPHA-BGW-01`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-01` не має жодного шляху до `ALPHA-SPINE-01/02`, але продовжує анонсувати `10.100.100.1/32` на `ISN-RS-01`, притягуючи 50% трафіку `DC-BETA` у глухий кут.'
        },
        {
          id: 'ms339-p3',
          label: 'Переглянути `show nve peers` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): NVE-піри на Leaf залишаються активними через `ALPHA-BGW-02`; втрата виникає на вхідному трафіку DCI, що приходить на ізольований `ALPHA-BGW-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms339-h1',
          label: '`evpn multisite fabric-tracking` був пропущений на аплінках `ALPHA-BGW-01` до Spine, тому `Loopback100` (`10.100.100.1/32`) лишився `up` і далі оголошувався в DCI після повної втрати звʼязку зі Spine.',
          feedback:
            'Підтверджено: обидва `Eth1/49` та `Eth1/50` впали, але `Loopback100` залишається `up` і `10.100.100.1/32` оголошується в `ISN-RS-01`.'
        },
        {
          id: 'ms339-h2',
          label: '`DCI-CARRIER-A` не вивчив префікс `10.200.100.1/32` з `DC-BETA`.',
          feedback:
            'Спростовано: трафік `DC-BETA` активно доходить до `ALPHA-BGW-01` через `DCI-CARRIER-A`; відкидання відбувається на самому `ALPHA-BGW-01`.'
        },
        {
          id: 'ms339-h3',
          label: 'На `ALPHA-BGW-02` відсутній `dci-tracking` на `Eth1/2`.',
          feedback:
            'Спростовано: `ALPHA-BGW-02` має здорові звʼязки до Spine і DCI та нормально обробляє свої 50% трафіку.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms339-a1',
            label: 'Вимкнути `Eth1/2` на `ALPHA-BGW-02`, щоб скерувати весь трафік на `ALPHA-BGW-01`.',
            feedback:
              'Повний збій: `ALPHA-BGW-01` не має аплінків до Spine; вимкнення `ALPHA-BGW-02` повністю відріже `DC-ALPHA`.'
          },
          {
            id: 'ms339-a2',
            label: 'Негайно вимкнути DCI-інтерфейс `Eth1/1` (або `Loopback100`) на `ALPHA-BGW-01` для відкликання `10.100.100.1/32` та переведення 100% потоків на `ALPHA-BGW-02`, а потім додати `evpn multisite fabric-tracking` на `Eth1/49-50`.',
            feedback:
              'Затверджене детерміноване виправлення: негайно припиняє «чорну діру» через `ALPHA-BGW-02` і забезпечує автозняття `Loopback100` при майбутніх відмовах Spine.'
          },
          {
            id: 'ms339-a3',
            label: 'Налаштувати статичний маршрут для `10.110.0.0/24` на `ALPHA-BGW-01` назад у `Eth1/1` до `ISN-RS-01`.',
            feedback:
              'Петля маршрутизації: завертає пакети `DC-BETA` назад у DCI до `ISN-CORE`, так і не доставляючи їх до серверів `DC-ALPHA`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що порти `Eth1/49-50` і `Eth1/2` (`DCI-CARRIER-B`) на `ALPHA-BGW-02` здорові перед вимкненням `Eth1/1` на `ALPHA-BGW-01`.',
          'Перевірте `ALPHA-BGW-02`, `BETA-BGW-01/02` та `GAMMA-BGW-01/02`, щоб на всіх аплінках до Spine було `evpn multisite fabric-tracking`.'
        ],
        riskWarning:
          'Вимкнення `Eth1/1` на `ALPHA-BGW-01` негайно перемкне весь DCI-трафік на `ALPHA-BGW-02`; відновіть оптику `Eth1/49-50` і `fabric-tracking` перед поверненням `Eth1/1`.',
        preventionSummary:
          'Запровадьте правила відповідності NDFC `MSD-EUROFORGE`, які вимагають `evpn multisite fabric-tracking` на 100% портів BGW-Spine і `dci-tracking` на 100% портів BGW-DCI.'
      }
    },
    pl: {
      title: 'Awaria uplinków Spine na ALPHA-BGW-01 tworzy cichą czarną dziurę dla połowy ruchu przychodzącego',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po tym, jak oba uplinki `Eth1/49` i `Eth1/50` z `ALPHA-BGW-01` do `ALPHA-SPINE-01/02` padły podczas prac optycznych, ~50% ruchu z `DC-BETA` i `DR-GAMMA` do `DC-ALPHA` zaczęło znikać bez śladu, mimo że `ALPHA-BGW-02` ma pełną łączność ze Spine.',
        reportedTopology:
          '`BETA-BGW-01/02` -> `DCI-CARRIER-A/B` -> `ALPHA-BGW-01` (`Lo100` `10.100.100.1/32`, `Eth1/49-50` down) & `ALPHA-BGW-02` (`Eth1/49-50` up) -> `ALPHA-SPINE-01/02`.',
        initialConstraints:
          'Nie restartuj jeszcze `ALPHA-BGW-01`; ustal, dlaczego `DCI-CARRIER-A` wciąż dostarcza pakiety VXLAN do odizolowanego BGW.'
      },
      stage2Probes: [
        {
          id: 'ms339-p1',
          label: 'Sprawdź `show nve multisite fabric-links` oraz konfigurację `Ethernet1/49-50` na `ALPHA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): brak `evpn multisite fabric-tracking` na wszystkich aktywnych uplinkach Spine sprawił, że `Loopback100` (`10.100.100.1/32`) pozostał `Up` i rozgłaszany w ISN mimo całkowitej utraty połączeń z fabric.'
        },
        {
          id: 'ms339-p2',
          label: 'Zweryfikuj rozgłaszanie `10.100.100.1/32` do `ISN-RS-01` na `ALPHA-BGW-01`',
          analysis:
            'Potwierdza, że `ALPHA-BGW-01` ma zero ścieżek do `ALPHA-SPINE-01/02`, a mimo to wciąż ogłasza `10.100.100.1/32` do `ISN-RS-01`, przyciągając połowę ruchu z `DC-BETA` w ślepy zaułek.'
        },
        {
          id: 'ms339-p3',
          label: 'Sprawdź `show nve peers` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sesje NVE na Leafach działają przez `ALPHA-BGW-02`; problemem jest ruch przychodzący z DCI na odizolowany `ALPHA-BGW-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms339-h1',
          label: 'Pominięto `evpn multisite fabric-tracking` na uplinkach Spine `ALPHA-BGW-01`, przez co `Loopback100` (`10.100.100.1/32`) pozostał `up` i rozgłaszany po DCI mimo utraty wszystkich łączy do Spine.',
          feedback:
            'Potwierdzone: oba porty `Eth1/49` i `Eth1/50` są down, ale `Loopback100` pozostaje `up`, a `10.100.100.1/32` jest nadal ogłaszany do `ISN-RS-01`.'
        },
        {
          id: 'ms339-h2',
          label: '`DCI-CARRIER-A` nie nauczył się `10.200.100.1/32` z `DC-BETA`.',
          feedback:
            'Obalone: ruch z `DC-BETA` dociera do `ALPHA-BGW-01` przez `DCI-CARRIER-A`; odrzucenie następuje wewnątrz `ALPHA-BGW-01`.'
        },
        {
          id: 'ms339-h3',
          label: 'Na `ALPHA-BGW-02` brakuje `dci-tracking` na `Eth1/2`.',
          feedback:
            'Obalone: `ALPHA-BGW-02` ma sprawne połączenia ze Spine i DCI oraz obsługuje swoją połowę ruchu.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms339-a1',
            label: 'Wyłącz `Eth1/2` na `ALPHA-BGW-02`, aby wymusić cały ruch przez `ALPHA-BGW-01`.',
            feedback:
              'Całkowita awaria: `ALPHA-BGW-01` nie ma uplinków do Spine; wyłączenie `ALPHA-BGW-02` całkowicie odetnie `DC-ALPHA`.'
          },
          {
            id: 'ms339-a2',
            label: 'Wyłącz administracyjnie interfejs DCI `Eth1/1` (lub `Loopback100`) na `ALPHA-BGW-01`, aby wycofać `10.100.100.1/32` i przywrócić 100% ruchu przez `ALPHA-BGW-02`, a następnie dodaj `evpn multisite fabric-tracking` na `Eth1/49-50`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast usuwa czarną dziurę przez `ALPHA-BGW-02` i gwarantuje automatyczne wycofanie `Loopback100` przy przyszłych awariach Spine.'
          },
          {
            id: 'ms339-a3',
            label: 'Skonfiguruj statyczną trasę dla `10.110.0.0/24` na `ALPHA-BGW-01` z powrotem przez `Eth1/1` do `ISN-RS-01`.',
            feedback:
              'Pętla routingu: odsyła pakiety `DC-BETA` z powrotem przez DCI do `ISN-CORE` bez dotarcia do leafów `DC-ALPHA`.'
          }
        ],
        preconditions: [
          'Potwierdź sprawność `Eth1/49-50` i `Eth1/2` (`DCI-CARRIER-B`) na `ALPHA-BGW-02` przed wyłączeniem `Eth1/1` na `ALPHA-BGW-01`.',
          'Zweryfikuj na `ALPHA-BGW-02`, `BETA-BGW-01/02` i `GAMMA-BGW-01/02`, że każdy uplink Spine ma `evpn multisite fabric-tracking`.'
        ],
        riskWarning:
          'Wyłączenie `Eth1/1` na `ALPHA-BGW-01` natychmiast wycofa rozgłoszenia BGP/DCI na rzecz `ALPHA-BGW-02`; napraw optykę `Eth1/49-50` i `fabric-tracking` przed ponownym włączeniem `Eth1/1`.',
        preventionSummary:
          'Wymuś w NDFC `MSD-EUROFORGE` reguły zgodności nakazujące `evpn multisite fabric-tracking` na 100% portów BGW-Spine oraz `dci-tracking` na 100% portów BGW-DCI.'
      }
    }
  });

  // 340. Border Gateway: Missing dci-tracking breaks DF election / BUM forwarding on DCI link loss
  addSim({
    id: 'ms-sim-340',
    en: {
      title: 'Stretched VLAN 110 ARP Broadcasts Fail for Half the Hosts in DC-BETA After Carrier-B Maintenance',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'While `DCI-CARRIER-B` is shut down on `BETA-BGW-02` (`Eth1/2`) for carrier card maintenance, newly booted `TENANT-ERP` VMs on `DC-BETA` (`VLAN 110`) cannot resolve ARP for servers in `DC-ALPHA`. Existing L3 flows work via `BETA-BGW-01`, yet BUM/ARP floods fail intermittently.',
        reportedTopology:
          '`BETA-LEAF-201..204` -> `BETA-SPINE-01/02` -> `BETA-BGW-01` (`Eth1/1` up on `DCI-CARRIER-A`) & `BETA-BGW-02` (`Eth1/2` down, `Eth1/49-50` up).',
        initialConstraints:
          'Do not cancel the carrier maintenance on `BETA-BGW-02` `Eth1/2`; find why `BETA-BGW-02` still impacts stretched `VLAN 110` BUM forwarding.'
      },
      stage2Probes: [
        {
          id: 'ms340-p1',
          label: 'Inspect `show nve multisite dci-links`, `show evpn multisite df`, and `Eth1/2` config on `BETA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show nve multisite dci-links\nshow nve ethernet-segment\nshow running-config interface Ethernet1/2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-02# show nve multisite dci-links\n' +
            '! No DCI-tracked interfaces configured on BETA-BGW-02!\n' +
            'BETA-BGW-02# show nve ethernet-segment\n' +
            'ESI: 0300.0000.0000.0200.0309  DF-State: Active for VLAN 110 (L2VNI 10110)!\n' +
            '! BETA-BGW-02 remains Designated Forwarder for stretched VLAN 110 even with Eth1/2 DCI link down, blackholing BUM!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BETA-BGW-02` `Eth1/2` lacks `evpn multisite dci-tracking`. When `Eth1/2` went down, `BETA-BGW-02` failed to withdraw its Multi-Site DF candidacy or disable its `Loopback100` VIP cleanly, continuing to win DF for `VLAN 110` and dropping outbound BUM frames.'
        },
        {
          id: 'ms340-p2',
          label: 'Check `show bgp l2vpn evpn route-type 4` and `BETA-BGW-01` DF state for `L2VNI 10110`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn route-type 4\nshow nve multisite dci-links',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show nve multisite dci-links\n' +
            'Ethernet1/1  Up (tracked)\n' +
            'BETA-BGW-01# show nve ethernet-segment\n' +
            'ESI: 0300.0000.0000.0200.0309  DF-State: Non-DF for VLAN 110 (deferring to BETA-BGW-02)',
          analysis:
            'Confirms `BETA-BGW-01` properly defers `VLAN 110` BUM forwarding to `BETA-BGW-02` because `BETA-BGW-02` never signaled DCI isolation.'
        },
        {
          id: 'ms340-p3',
          label: 'Check `ip arp suppression` status on `BETA-LEAF-201` `Vlan110`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip arp suppression-cache vlan 110',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-LEAF-201# show ip arp suppression-cache vlan 110\n' +
            '! Newly booted remote targets not in local cache, requiring BUM ARP broadcast across DCI',
          analysis:
            'Low-signal detour (+5 min MTTR): ARP suppression normally falls back to BUM broadcast on cache miss, which fails solely due to `BETA-BGW-02` remaining stuck as DF.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms340-h1',
          label: '`BETA-BGW-02` `Eth1/2` is missing `evpn multisite dci-tracking`, so losing the DCI link did not trigger DF re-election to `BETA-BGW-01`, causing `BETA-BGW-02` to blackhole `VLAN 110` BUM/ARP traffic.',
          isCorrect: true,
          feedback:
            'Confirmed: `show nve multisite dci-links` is empty on `BETA-BGW-02` while `show nve ethernet-segment` shows `BETA-BGW-02` still `Active` DF for `VLAN 110`.'
        },
        {
          id: 'ms340-h2',
          label: '`L2VNI 10110` is missing `multisite ingress-replication` on `ALPHA-BGW-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-BGW-01` explicitly shows `Non-DF` deferring to `BETA-BGW-02` because `BETA-BGW-02` never relinquished DF status.'
        },
        {
          id: 'ms340-h3',
          label: 'Multicast underlay `239.x.x.x` PIM RP failed in `FAB-BETA`.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-BGW-02` is still receiving BUM inside `FAB-BETA` as DF; the failure occurs at the DCI boundary where `Eth1/2` is down.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms340-a1',
            label: 'Disable `arp suppression` on all `DC-BETA` and `DC-ALPHA` leaves.',
            isSafe: false,
            feedback:
              'Ineffective: disabling ARP suppression increases BUM flooding into `BETA-BGW-02`, which still drops every packet due to missing `dci-tracking`.'
          },
          {
            id: 'ms340-a2',
            label: 'Configure `evpn multisite dci-tracking` on `BETA-BGW-02` `Eth1/2` (and verify `BETA-BGW-01` `Eth1/1` + `ALPHA/GAMMA` BGWs) so `BETA-BGW-02` immediately transitions `Loopback100` down and yields DF for `VLAN 110` to `BETA-BGW-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores immediate DF failover to `BETA-BGW-01` during DCI maintenance or failures.'
          },
          {
            id: 'ms340-a3',
            label: 'Shut down `BETA-BGW-02` `Eth1/49` and `Eth1/50` permanently.',
            isSafe: false,
            feedback:
              'Heavy-handed workaround: unnecessarily isolates `BETA-BGW-02` from management/fabric telemetry instead of fixing `dci-tracking`.'
          }
        ],
        preconditions: [
          'Verify `BETA-BGW-01` `Eth1/1` (`DCI-CARRIER-A`) and `Eth1/49-50` are healthy and carrying `L2VNI 10110`.',
          'Check `show nve multisite dci-links` across all 6 BGWs (`ALPHA`, `BETA`, `GAMMA`) for parity.'
        ],
        riskWarning:
          'Adding `evpn multisite dci-tracking` on an already-down `Eth1/2` triggers immediate Multi-Site withdrawal and DF transfer to `BETA-BGW-01`.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/2\n' +
          '  evpn multisite dci-tracking\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/2\n' +
          '  no evpn multisite dci-tracking\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-02# show nve multisite dci-links\n' +
          'Ethernet1/2    Down (tracked)\n' +
          'BETA-BGW-01# show nve ethernet-segment\n' +
          'ESI: 0300.0000.0000.0200.0309  DF-State: Active for VLAN 110 (L2VNI 10110)\n' +
          '! Newly booted DC-BETA VMs resolve DC-ALPHA ARP immediately',
        preventionSummary:
          'Add automated pre-maintenance validation checks confirming `show nve multisite dci-links` lists every DCI port before shutting down any carrier circuit.'
      }
    },
    uk: {
      title: 'Широкомовні запити ARP у розтягнутому VLAN 110 відмовляють для половини хостів DC-BETA під час робіт на Carrier-B',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Поки канал `DCI-CARRIER-B` на `BETA-BGW-02` (`Eth1/2`) вимкнений для робіт на карті оператора, щойно запущені ВМ `TENANT-ERP` у `DC-BETA` (`VLAN 110`) не можуть розвʼязати ARP для серверів у `DC-ALPHA`. Наявні L3-потоки працюють через `BETA-BGW-01`, але BUM/ARP періодично пропадають.',
        reportedTopology:
          '`BETA-LEAF-201..204` -> `BETA-SPINE-01/02` -> `BETA-BGW-01` (`Eth1/1` up на `DCI-CARRIER-A`) & `BETA-BGW-02` (`Eth1/2` down, `Eth1/49-50` up).',
        initialConstraints:
          'Не скасовуйте роботи оператора на `BETA-BGW-02` `Eth1/2`; зʼясуйте, чому `BETA-BGW-02` досі впливає на BUM-трафік розтягнутого `VLAN 110`.'
      },
      stage2Probes: [
        {
          id: 'ms340-p1',
          label: 'Перевірити `show nve multisite dci-links`, `show evpn multisite df` і конфігурацію `Eth1/2` на `BETA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на порту `Eth1/2` `BETA-BGW-02` відсутнє `evpn multisite dci-tracking`. Після вимкнення `Eth1/2` вузол `BETA-BGW-02` не зняв свою кандидатуру DF у Multi-Site, продовжуючи залишатися активним DF для `VLAN 110` і губити вихідні BUM-кадри.'
        },
        {
          id: 'ms340-p2',
          label: 'Перевірити `show bgp l2vpn evpn route-type 4` і стан DF на `BETA-BGW-01` для `L2VNI 10110`',
          analysis:
            'Підтверджує, що `BETA-BGW-01` коректно поступається роллю DF для `VLAN 110` вузлу `BETA-BGW-02`, бо той не повідомив про втрату DCI.'
        },
        {
          id: 'ms340-p3',
          label: 'Перевірити стан `ip arp suppression` на `BETA-LEAF-201` `Vlan110`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): при відсутності запису в кеші ARP suppression переходить на BUM-розсилку через DCI, яка провалюється саме через застряглий DF на `BETA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms340-h1',
          label: 'На `BETA-BGW-02` `Eth1/2` відсутнє `evpn multisite dci-tracking`, тому втрата лінка DCI не запустила перевибори DF на користь `BETA-BGW-01`, і `BETA-BGW-02` відкидає BUM/ARP для `VLAN 110`.',
          feedback:
            'Підтверджено: `show nve multisite dci-links` на `BETA-BGW-02` порожній, тоді як `show nve ethernet-segment` показує `BETA-BGW-02` як `Active` DF для `VLAN 110`.'
        },
        {
          id: 'ms340-h2',
          label: 'Для `L2VNI 10110` відсутнє `multisite ingress-replication` на `ALPHA-BGW-01`.',
          feedback:
            'Спростовано: `BETA-BGW-01` прямо показує стан `Non-DF`, поступаючись `BETA-BGW-02`.'
        },
        {
          id: 'ms340-h3',
          label: 'У фабриці `FAB-BETA` відмовив PIM RP мультикаст-underlay `239.x.x.x`.',
          feedback:
            'Спростовано: `BETA-BGW-02` отримує BUM усередині `FAB-BETA` як DF; втрата відбувається на межі DCI, де вимкнено `Eth1/2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms340-a1',
            label: 'Вимкнути `arp suppression` на всіх leaf-комутаторах `DC-BETA` та `DC-ALPHA`.',
            feedback:
              'Неефективно: вимкнення ARP suppression лише збільшить обсяг BUM у бік `BETA-BGW-02`, який однаково відкидає пакети без `dci-tracking`.'
          },
          {
            id: 'ms340-a2',
            label: 'Налаштувати `evpn multisite dci-tracking` на `BETA-BGW-02` `Eth1/2` (і перевірити решту BGW), щоб `BETA-BGW-02` негайно опустив `Loopback100` і передав роль DF для `VLAN 110` на `BETA-BGW-01`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює миттєве перемикання ролі DF на `BETA-BGW-01` під час робіт чи відмов DCI.'
          },
          {
            id: 'ms340-a3',
            label: 'Назавжди вимкнути `Eth1/49` та `Eth1/50` на `BETA-BGW-02`.',
            feedback:
              'Грубий обхідний шлях: без потреби ізолює `BETA-BGW-02` від фабрики та телеметрії замість виправлення `dci-tracking`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що на `BETA-BGW-01` порти `Eth1/1` (`DCI-CARRIER-A`) та `Eth1/49-50` справні й обслуговують `L2VNI 10110`.',
          'Перевірте `show nve multisite dci-links` на всіх 6 BGW (`ALPHA`, `BETA`, `GAMMA`) для узгодженості.'
        ],
        riskWarning:
          'Додавання `evpn multisite dci-tracking` на вже вимкненому `Eth1/2` негайно викличе відкликання Multi-Site і передачу DF на `BETA-BGW-01`.',
        preventionSummary:
          'Додайте обовʼязкову передремонтну перевірку `show nve multisite dci-links`, яка підтверджує наявність кожного DCI-порту до вимкнення будь-якого каналу оператора.'
      }
    },
    pl: {
      title: 'Rozgłoszenia ARP dla rozciągniętego VLAN 110 nie działają dla połowy hostów DC-BETA podczas prac na Carrier-B',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas gdy `DCI-CARRIER-B` na `BETA-BGW-02` (`Eth1/2`) jest wyłączone z powodu konserwacji karty operatora, świeżo uruchomione maszyny `TENANT-ERP` w `DC-BETA` (`VLAN 110`) nie mogą rozwiązać ARP do serwerów w `DC-ALPHA`. Istniejący ruch L3 działa przez `BETA-BGW-01`, ale BUM/ARP giną.',
        reportedTopology:
          '`BETA-LEAF-201..204` -> `BETA-SPINE-01/02` -> `BETA-BGW-01` (`Eth1/1` up na `DCI-CARRIER-A`) & `BETA-BGW-02` (`Eth1/2` down, `Eth1/49-50` up).',
        initialConstraints:
          'Nie przerywaj prac operatora na `BETA-BGW-02` `Eth1/2`; ustal, dlaczego `BETA-BGW-02` wciąż zakłóca przekazywanie BUM w rozciągniętym `VLAN 110`.'
      },
      stage2Probes: [
        {
          id: 'ms340-p1',
          label: 'Sprawdź `show nve multisite dci-links`, `show evpn multisite df` i konfigurację `Eth1/2` na `BETA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na porcie `Eth1/2` `BETA-BGW-02` brakuje `evpn multisite dci-tracking`. Po wyłączeniu `Eth1/2` węzeł `BETA-BGW-02` nie wycofał kandydatury DF w Multi-Site, pozostając aktywnym DF dla `VLAN 110` i odrzucając wychodzący ruch BUM.'
        },
        {
          id: 'ms340-p2',
          label: 'Sprawdź `show bgp l2vpn evpn route-type 4` oraz stan DF na `BETA-BGW-01` dla `L2VNI 10110`',
          analysis:
            'Potwierdza, że `BETA-BGW-01` poprawnie ustępuje roli DF dla `VLAN 110` na rzecz `BETA-BGW-02`, ponieważ ten nie zgłosił izolacji DCI.'
        },
        {
          id: 'ms340-p3',
          label: 'Sprawdź stan `ip arp suppression` na `BETA-LEAF-201` `Vlan110`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): przy braku wpisu w cache ARP suppression przechodzi w rozgłaszanie BUM po DCI, które zawodzi właśnie przez zablokowanego DF na `BETA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms340-h1',
          label: 'Na `BETA-BGW-02` `Eth1/2` brakuje `evpn multisite dci-tracking`, przez co utrata łącza DCI nie wywołała reelekcji DF na `BETA-BGW-01`, powodując odrzucanie BUM/ARP dla `VLAN 110` na `BETA-BGW-02`.',
          feedback:
            'Potwierdzone: `show nve multisite dci-links` na `BETA-BGW-02` jest puste, podczas gdy `show nve ethernet-segment` wskazuje `BETA-BGW-02` jako `Active` DF dla `VLAN 110`.'
        },
        {
          id: 'ms340-h2',
          label: 'W `L2VNI 10110` brakuje `multisite ingress-replication` na `ALPHA-BGW-01`.',
          feedback:
            'Obalone: `BETA-BGW-01` wprost raportuje stan `Non-DF`, ustępując `BETA-BGW-02`.'
        },
        {
          id: 'ms340-h3',
          label: 'W `FAB-BETA` zawiódł PIM RP dla underlay multicast `239.x.x.x`.',
          feedback:
            'Obalone: `BETA-BGW-02` odbiera ruch BUM wewnątrz `FAB-BETA` jako DF; strata następuje na granicy DCI, gdzie wyłączono `Eth1/2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms340-a1',
            label: 'Wyłącz `arp suppression` na wszystkich przełącznikach leaf w `DC-BETA` i `DC-ALPHA`.',
            feedback:
              'Nieskuteczne: wyłączenie ARP suppression zwiększy jedynie ilość BUM kierowanego do `BETA-BGW-02`, który nadal odrzuca pakiety bez `dci-tracking`.'
          },
          {
            id: 'ms340-a2',
            label: 'Skonfiguruj `evpn multisite dci-tracking` na `BETA-BGW-02` `Eth1/2` (i zweryfikuj pozostałe BGW), aby `BETA-BGW-02` natychmiast opuścił `Loopback100` i oddał rolę DF dla `VLAN 110` do `BETA-BGW-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca natychmiastowe przełączenie roli DF na `BETA-BGW-01` podczas prac i awarii DCI.'
          },
          {
            id: 'ms340-a3',
            label: 'Wyłącz na stałe `Eth1/49` i `Eth1/50` na `BETA-BGW-02`.',
            feedback:
              'Toporne obejście: niepotrzebnie odcina `BETA-BGW-02` od sieci fabric i telemetrii zamiast naprawy `dci-tracking`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że na `BETA-BGW-01` porty `Eth1/1` (`DCI-CARRIER-A`) i `Eth1/49-50` są sprawne i obsługują `L2VNI 10110`.',
          'Sprawdź `show nve multisite dci-links` na wszystkich 6 BGW (`ALPHA`, `BETA`, `GAMMA`) pod kątem spójności.'
        ],
        riskWarning:
          'Dodanie `evpn multisite dci-tracking` na wyłączonym już `Eth1/2` natychmiast wywoła wycofanie Multi-Site i przekazanie DF do `BETA-BGW-01`.',
        preventionSummary:
          'Dodaj obowiązkową kontrolę przedpracową `show nve multisite dci-links`, potwierdzającą śledzenie każdego portu DCI przed wyłączeniem dowolnego łącza operatora.'
      }
    }
  });

  // 341. Border Gateway: Anycast Multi-Site VIP Loopback100 missing from underlay IGP/ISN advertisement
  addSim({
    id: 'ms-sim-341',
    en: {
      title: 'DR-GAMMA Workloads Establish EVPN Control-Plane Routes Yet Drop 100% of Data-Plane Flows to DC-ALPHA and DC-BETA',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After commissioning `DR-GAMMA`, `GAMMA-LEAF-301` receives all `TENANT-ERP` EVPN Type-2 and Type-5 prefixes from `DC-ALPHA` and `DC-BETA` in BGP, and `GAMMA-BGW-01/02` have established eBGP EVPN sessions with `ISN-RS-01/02`. However, every packet destined to remote sites drops at `GAMMA-LEAF-301` or never leaves `DC-ALPHA`/`DC-BETA` back to `DR-GAMMA`.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01` -> `GAMMA-BGW-01/02` (`Lo0` `10.230.0.201-.202/32`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Do not modify `DC-ALPHA` or `DC-BETA` production BGWs; isolate what breaks the Multi-Site VIP tunnel resolution for `DR-GAMMA`.'
      },
      stage2Probes: [
        {
          id: 'ms341-p1',
          label: 'Inspect `show ip route 10.230.100.1` on `ISN-RS-01`/`ALPHA-BGW-01` and `show running-config interface loopback100` on `GAMMA-BGW-01/02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BGW-01# show ip route 10.230.100.1\nALPHA-BGW-01# show nve peers\nGAMMA-BGW-01# show running-config router bgp 65300 | section address-family ipv4',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show ip route 10.230.100.1\n' +
            '% Route not found\n' +
            'ALPHA-BGW-01# show nve peers\n' +
            '! 10.230.100.1 is absent (only 10.200.100.1 Up)\n' +
            'GAMMA-BGW-01# show running-config router bgp 65300 | section address-family ipv4\n' +
            '  address-family ipv4 unicast\n' +
            '    ! missing network 10.230.100.1/32 (and missing OSPF Lo100 in FAB-GAMMA underlay!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `GAMMA-BGW-01/02` advertise EVPN routes with next-hop `10.230.100.1` (`Loopback100`), but `10.230.100.1/32` was never advertised into the ISN IPv4 underlay eBGP (nor `FAB-GAMMA` OSPF), so remote BGWs and `GAMMA-LEAF-301` cannot resolve the VXLAN tunnel endpoint.'
        },
        {
          id: 'ms341-p2',
          label: 'Check `show bgp l2vpn evpn 10.110.0.81` on `ALPHA-BGW-01` and `show ip route 10.230.100.1` on `GAMMA-LEAF-301`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn 10.110.0.81\nGAMMA-LEAF-301# show ip route 10.230.100.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn 10.110.0.81\n' +
            '  10.230.100.1 (inaccessible) from 172.31.0.11 (ISN-RS-01)\n' +
            'GAMMA-LEAF-301# show ip route 10.230.100.1\n' +
            '% Route not found',
          analysis:
            'Confirms EVPN routes arrive cleanly with next-hop `10.230.100.1` marked `(inaccessible)` on `ALPHA-BGW-01` and missing in `FAB-GAMMA` OSPF.'
        },
        {
          id: 'ms341-p3',
          label: 'Inspect `VRF TENANT-ERP` route targets on `GAMMA-LEAF-301`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show running-config vrf context TENANT-ERP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'route-target import 65000:50100 evpn\n' +
            'route-target export 65000:50100 evpn',
          analysis:
            'Low-signal detour (+5 min MTTR): Route targets are correct; EVPN routes are imported in BGP but remain unusable because the `10.230.100.1` underlay next-hop is unreachable.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms341-h1',
          label: '`GAMMA-BGW-01/02` failed to advertise `Loopback100` (`10.230.100.1/32`) into both `FAB-GAMMA` OSPF and ISN eBGP IPv4 unicast, leaving EVPN next-hops marked `inaccessible` and preventing NVE peer formation.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp l2vpn evpn 10.110.0.81` shows `10.230.100.1 (inaccessible)` on `ALPHA-BGW-01` and `show ip route 10.230.100.1` returns not found on both `ALPHA-BGW-01` and `GAMMA-LEAF-301`.'
        },
        {
          id: 'ms341-h2',
          label: '`ISN-RS-01` is rewriting EVPN next-hop to its own loopback `172.31.0.11`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-01` explicitly shows next-hop `10.230.100.1`, proving `ISN-RS-01` preserved the BGW VIP next-hop.'
        },
        {
          id: 'ms341-h3',
          label: '`GAMMA-BGW-01` is using `Loopback0` instead of `Loopback1` for internal NVE PIP.',
          isCorrect: false,
          feedback:
            'Disproved: Even if internal PIP were different, `Loopback100` (`10.230.100.1/32`) itself is completely absent from both OSPF and ISN IPv4 routing tables.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms341-a1',
            label: 'Change `interface nve1` on `GAMMA-BGW-01/02` to use `Loopback0` (`10.230.0.201`) as `multisite border-gateway interface`.',
            isSafe: false,
            feedback:
              'Breaks Multi-Site design: `Loopback0` is per-device unique, not an Anycast VIP (`10.230.100.1/32`); dual-BGW ECMP and symmetric DF/VIP failover will break.'
          },
          {
            id: 'ms341-a2',
            label: 'Advertise `Loopback100` (`10.230.100.1/32`) into `FAB-GAMMA` OSPF Area 0 and into ISN eBGP `address-family ipv4 unicast` (`network 10.230.100.1/32` with `RM-DCI-VIP-OUT` prefix-list) on `GAMMA-BGW-01/02`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: propagates the Anycast Multi-Site VIP `/32` to both internal leaves and remote BGWs so NVE tunnels and EVPN next-hops resolve cleanly.'
          },
          {
            id: 'ms341-a3',
            label: 'Enable `nexthop-self` on `ISN-RS-01/02` toward `ALPHA-BGW-01`.',
            isSafe: false,
            feedback:
              'Catastrophic: `ISN-RS-01` is a pure route server with no NVE interface; forcing next-hop-self breaks all Multi-Site VXLAN forwarding.'
          }
        ],
        preconditions: [
          'Confirm `Loopback100` (`10.230.100.1/32`) has `evpn multisite border-gateway` and identical IP on both `GAMMA-BGW-01` and `GAMMA-BGW-02`.',
          'Verify `RM-DCI-VIP-OUT` permits only `10.230.100.1/32` and `10.230.1.201-.202/32` (not internal `FAB-GAMMA` spine links) into ISN.'
        ],
        riskWarning:
          'Advertising `10.230.100.1/32` into OSPF and ISN immediately brings up `nve1` Multi-Site peers and installs EVPN Type-2/Type-5 hardware adjacency across all 3 sites.',
        fixCommands:
          'configure terminal\n' +
          ' interface loopback100\n' +
          '  ip router ospf UNDERLAY area 0.0.0.0\n' +
          ' router bgp 65300\n' +
          '  address-family ipv4 unicast\n' +
          '   network 10.230.100.1/32\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface loopback100\n' +
          '  no ip router ospf UNDERLAY area 0.0.0.0\n' +
          ' router bgp 65300\n' +
          '  address-family ipv4 unicast\n' +
          '   no network 10.230.100.1/32\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show ip route 10.230.100.1\n' +
          '10.230.100.1/32, ubest/mbest: 2/0, bgp-65100\n' +
          'ALPHA-BGW-01# show nve peers | include 10.230.100.1\n' +
          'nve1      10.230.100.1     Up     CP        00:00:14 0022.bdf8.3001',
        preventionSummary:
          'Include a post-commissioning `DR-GAMMA` readiness script checking `show ip route 10.230.100.1` on every spine, leaf, and remote BGW before onboarding tenants.'
      }
    },
    uk: {
      title: 'Навантаження DR-GAMMA отримують маршрути EVPN у control plane, але втрачають 100% пакетів до DC-ALPHA і DC-BETA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після введення в експлуатацію `DR-GAMMA` комутатор `GAMMA-LEAF-301` отримує всі префікси EVPN Type-2 і Type-5 `TENANT-ERP` із `DC-ALPHA` та `DC-BETA` у BGP, а `GAMMA-BGW-01/02` мають активні сесії eBGP EVPN з `ISN-RS-01/02`. Проте кожен пакет до віддалених майданчиків губиться.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01` -> `GAMMA-BGW-01/02` (`Lo0` `10.230.0.201-.202/32`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Не змінюйте налаштування виробничих BGW у `DC-ALPHA` або `DC-BETA`; ізолюйте причину неможливості побудови тунелю Multi-Site VIP для `DR-GAMMA`.'
      },
      stage2Probes: [
        {
          id: 'ms341-p1',
          label: 'Перевірити `show ip route 10.230.100.1` на `ALPHA-BGW-01` і конфігурацію `Lo100` / BGP IPv4 на `GAMMA-BGW-01/02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `GAMMA-BGW-01/02` оголошують маршрути EVPN із next-hop `10.230.100.1` (`Loopback100`), але сам `/32` префікс `10.230.100.1/32` не був оголошений ні в underlay eBGP ISN, ні в OSPF `FAB-GAMMA`.'
        },
        {
          id: 'ms341-p2',
          label: 'Перевірити `show bgp l2vpn evpn 10.110.0.81` на `ALPHA-BGW-01` і `show ip route 10.230.100.1` на `GAMMA-LEAF-301`',
          analysis:
            'Підтверджує, що маршрути EVPN надходять з next-hop `10.230.100.1` у статусі `(inaccessible)` на `ALPHA-BGW-01` і відсутні в OSPF `FAB-GAMMA`.'
        },
        {
          id: 'ms341-p3',
          label: 'Перевірити route-targets у `VRF TENANT-ERP` на `GAMMA-LEAF-301`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): route-targets налаштовані правильно; маршрути EVPN імпортуються в BGP, але не інсталюються через недосяжність next-hop `10.230.100.1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms341-h1',
          label: '`GAMMA-BGW-01/02` не оголосили `Loopback100` (`10.230.100.1/32`) ні в OSPF `FAB-GAMMA`, ні в eBGP IPv4 unicast до ISN, через що next-hop EVPN має статус `inaccessible` і NVE-піри не піднімаються.',
          feedback:
            'Підтверджено: `show bgp l2vpn evpn 10.110.0.81` показує `10.230.100.1 (inaccessible)` на `ALPHA-BGW-01`, а `show ip route 10.230.100.1` відсутній і на `ALPHA-BGW-01`, і на `GAMMA-LEAF-301`.'
        },
        {
          id: 'ms341-h2',
          label: '`ISN-RS-01` перезаписує next-hop EVPN на власний loopback `172.31.0.11`.',
          feedback:
            'Спростовано: `ALPHA-BGW-01` чітко показує next-hop `10.230.100.1`, що доводить збереження VIP-адреси сервером маршрутів `ISN-RS-01`.'
        },
        {
          id: 'ms341-h3',
          label: '`GAMMA-BGW-01` використовує `Loopback0` замість `Loopback1` для внутрішнього NVE PIP.',
          feedback:
            'Спростовано: сам `Loopback100` (`10.230.100.1/32`) повністю відсутній в обох таблицях маршрутизації (OSPF і ISN IPv4).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms341-a1',
            label: 'Перевести `interface nve1` на `GAMMA-BGW-01/02` на використання `Loopback0` (`10.230.0.201`) як `multisite border-gateway interface`.',
            feedback:
              'Ламає архітектуру Multi-Site: `Loopback0` унікальний для кожного пристрою, а не Anycast VIP (`10.230.100.1/32`); ECMP двох BGW і симетричне перемикання DF зламаються.'
          },
          {
            id: 'ms341-a2',
            label: 'Оголосити `Loopback100` (`10.230.100.1/32`) в OSPF Area 0 фабрики `FAB-GAMMA` та в eBGP `address-family ipv4 unicast` до ISN (`network 10.230.100.1/32` із фільтром `RM-DCI-VIP-OUT`) на `GAMMA-BGW-01/02`.',
            feedback:
              'Затверджене детерміноване виправлення: поширює Anycast Multi-Site VIP `/32` до локальних leaf-комутаторів і віддалених BGW, дозволяючи підняти NVE-тунелі.'
          },
          {
            id: 'ms341-a3',
            label: 'Увімкнути `nexthop-self` на `ISN-RS-01/02` у бік `ALPHA-BGW-01`.',
            feedback:
              'Катастрофічно: `ISN-RS-01` є чистим route server без інтерфейсу NVE; `nexthop-self` зруйнує всю пересилку VXLAN Multi-Site.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `Loopback100` (`10.230.100.1/32`) має ідентичний IP і налаштований для `evpn multisite border-gateway` на обох `GAMMA-BGW-01` і `GAMMA-BGW-02`.',
          'Перевірте, що `RM-DCI-VIP-OUT` пропускає в ISN лише `10.230.100.1/32` та `10.230.1.201-.202/32`, а не внутрішні підмережі Spine.'
        ],
        riskWarning:
          'Оголошення `10.230.100.1/32` в OSPF та ISN негайно підніме Multi-Site NVE-пірів і встановить маршрути EVPN Type-2/Type-5 на всіх трьох майданчиках.',
        preventionSummary:
          'Додайте скрипт перевірки готовності `DR-GAMMA`, що перевіряє `show ip route 10.230.100.1` на всіх Spine, Leaf і віддалених BGW до підключення тенантів.'
      }
    },
    pl: {
      title: 'Obciążenia w DR-GAMMA odbierają trasy EVPN w płaszczyźnie sterowania, ale tracą 100% ruchu do DC-ALPHA i DC-BETA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po uruchomieniu `DR-GAMMA` przełącznik `GAMMA-LEAF-301` otrzymuje wszystkie prefiksy EVPN Type-2 i Type-5 dla `TENANT-ERP` z `DC-ALPHA` i `DC-BETA` w BGP, a `GAMMA-BGW-01/02` mają aktywne sesje eBGP EVPN z `ISN-RS-01/02`. Mimo to każdy pakiet do zdalnych lokalizacji ginie.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01` -> `GAMMA-BGW-01/02` (`Lo0` `10.230.0.201-.202/32`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Nie modyfikuj produkcyjnych BGW w `DC-ALPHA` ani `DC-BETA`; zdiagnozuj, co blokuje rozwiązywanie tuneli Multi-Site VIP dla `DR-GAMMA`.'
      },
      stage2Probes: [
        {
          id: 'ms341-p1',
          label: 'Sprawdź `show ip route 10.230.100.1` na `ALPHA-BGW-01` oraz konfigurację `Lo100` / BGP IPv4 na `GAMMA-BGW-01/02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `GAMMA-BGW-01/02` rozgłaszają trasy EVPN z next-hopem `10.230.100.1` (`Loopback100`), ale sam prefiks `10.230.100.1/32` nigdy nie trafił do eBGP IPv4 underlay w ISN ani do OSPF w `FAB-GAMMA`.'
        },
        {
          id: 'ms341-p2',
          label: 'Sprawdź `show bgp l2vpn evpn 10.110.0.81` na `ALPHA-BGW-01` i `show ip route 10.230.100.1` na `GAMMA-LEAF-301`',
          analysis:
            'Potwierdza, że trasy EVPN docierają z next-hopem `10.230.100.1` oznaczonym jako `(inaccessible)` na `ALPHA-BGW-01` oraz brakuje go w OSPF `FAB-GAMMA`.'
        },
        {
          id: 'ms341-p3',
          label: 'Sprawdź route-targety w `VRF TENANT-ERP` na `GAMMA-LEAF-301`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): route-targety są poprawne; trasy EVPN importują się w BGP, lecz pozostają nieużywalne z powodu nieosiągalnego next-hopu `10.230.100.1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms341-h1',
          label: '`GAMMA-BGW-01/02` nie rozgłosiły `Loopback100` (`10.230.100.1/32`) ani w OSPF `FAB-GAMMA`, ani w eBGP IPv4 unicast do ISN, przez co next-hopy EVPN są `inaccessible` i tunele NVE nie wstają.',
          feedback:
            'Potwierdzone: `show bgp l2vpn evpn 10.110.0.81` pokazuje `10.230.100.1 (inaccessible)` na `ALPHA-BGW-01`, a `show ip route 10.230.100.1` zwraca brak trasy na `ALPHA-BGW-01` i `GAMMA-LEAF-301`.'
        },
        {
          id: 'ms341-h2',
          label: '`ISN-RS-01` nadpisuje next-hop EVPN swoim własnym adresem `172.31.0.11`.',
          feedback:
            'Obalone: `ALPHA-BGW-01` wyraźnie pokazuje next-hop `10.230.100.1`, co dowodzi zachowania VIP-a BGW przez `ISN-RS-01`.'
        },
        {
          id: 'ms341-h3',
          label: '`GAMMA-BGW-01` używa `Loopback0` zamiast `Loopback1` jako lokalnego PIP NVE.',
          feedback:
            'Obalone: sam `Loopback100` (`10.230.100.1/32`) całkowicie brakuje w obu tablicach routingu (OSPF i ISN IPv4).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms341-a1',
            label: 'Zmień `interface nve1` na `GAMMA-BGW-01/02`, aby używał `Loopback0` (`10.230.0.201`) jako `multisite border-gateway interface`.',
            feedback:
              'Niszczy architekturę Multi-Site: `Loopback0` jest unikatowy dla urządzenia, a nie Anycast VIP (`10.230.100.1/32`); ECMP między BGW i przełączanie DF przestaną działać.'
          },
          {
            id: 'ms341-a2',
            label: 'Rozgłoś `Loopback100` (`10.230.100.1/32`) w OSPF Area 0 dla `FAB-GAMMA` oraz w eBGP `address-family ipv4 unicast` do ISN (`network 10.230.100.1/32` z listą prefiksów `RM-DCI-VIP-OUT`) na `GAMMA-BGW-01/02`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: rozpropagowuje `/32` Anycast Multi-Site VIP do lokalnych leafów i zdalnych BGW, umożliwiając zestawienie tuneli NVE.'
          },
          {
            id: 'ms341-a3',
            label: 'Włącz `nexthop-self` na `ISN-RS-01/02` w stronę `ALPHA-BGW-01`.',
            feedback:
              'Katastrofalne: `ISN-RS-01` to czysty serwer tras bez interfejsu NVE; wymuszenie next-hop-self zepsuje całe przekazywanie VXLAN Multi-Site.'
          }
        ],
        preconditions: [
          'Potwierdź, że `Loopback100` (`10.230.100.1/32`) ma identyczny adres IP i `evpn multisite border-gateway` na `GAMMA-BGW-01` i `GAMMA-BGW-02`.',
          'Zweryfikuj, że `RM-DCI-VIP-OUT` przepuszcza do ISN tylko `10.230.100.1/32` oraz `10.230.1.201-.202/32`, a nie wewnętrzne łącza Spine.'
        ],
        riskWarning:
          'Rozgłoszenie `10.230.100.1/32` w OSPF i ISN natychmiast podniesie sesje NVE Multi-Site i zainstaluje trasy EVPN Type-2/Type-5 we wszystkich 3 lokalizacjach.',
        preventionSummary:
          'Dodaj skrypt weryfikacji gotowości `DR-GAMMA`, sprawdzający `show ip route 10.230.100.1` na każdym Spine, Leaf i zdalnym BGW przed wdrożeniem najemców.'
      }
    }
  });

  // 342. Border Gateway: Delay-restore mismatch causes BUM duplication / transient loop after reload
  addSim({
    id: 'ms-sim-342',
    en: {
      title: 'Rebooting ALPHA-BGW-01 Causes 90 Seconds of Duplicate BUM Frames and MAC Flaps in VLAN 110',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Whenever `ALPHA-BGW-01` reboots or recovers from maintenance, `TENANT-ERP` hosts on `VLAN 110` (`L2VNI 10110`) across `DC-ALPHA` and `DC-BETA` experience duplicate broadcast/ARP packets and MAC move warnings for roughly 90 seconds before stabilizing automatically.',
        reportedTopology:
          '`ALPHA-BGW-01` & `ALPHA-BGW-02` (`FAB-ALPHA`, `site-id 100`, `Lo100` `10.100.100.1/32`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Do not disable `VLAN 110` Multi-Site stretch or shut down `ALPHA-BGW-01` permanently; find why recovery induces transient dual-forwarding.'
      },
      stage2Probes: [
        {
          id: 'ms342-p1',
          label: 'Inspect `evpn multisite border-gateway` `delay-restore` timers and NVE/BGP boot sequence on `ALPHA-BGW-01` and `ALPHA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config | include multisite|delay-restore\nshow nve multisite dci-links\nshow logging last 30 | include NVE|EVPN|DF',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show running-config | include multisite|delay-restore\n' +
            'evpn multisite border-gateway 100\n' +
            '  delay-restore time 10\n' +
            'ALPHA-BGW-02# show running-config | include multisite|delay-restore\n' +
            'evpn multisite border-gateway 100\n' +
            '  delay-restore time 300\n' +
            '! BGP EVPN Type-4 DF convergence + fabric OSPF/BGP takes ~75s on ALPHA-BGW-01, while delay-restore expires at 10s!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-01` was configured with `delay-restore time 10` instead of the `300` second standard. Upon boot, `Loopback100` and NVE Multi-Site activate at 10 seconds before BGP EVPN Type-4 DF peering with `ALPHA-BGW-02` and `ISN-RS-01` settles, causing both BGWs to forward BUM simultaneously for ~90 seconds.'
        },
        {
          id: 'ms342-p2',
          label: 'Inspect `show l2rib internal mac-move` on `ALPHA-LEAF-101` during `ALPHA-BGW-01` recovery window',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show l2route evpn mac-ip all | head 15\nshow logging | include MAC_MOVE',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%L2FM-4-L2FM_MAC_MOVE: Mac 0050.569a.1102 in vlan 110 has moved between nve1(10.100.100.1) and Eth1/49',
          analysis:
            'Confirms transient dual-DF BUM flooding loops remote MAC learns briefly until BGP EVPN Type-4 settles DF election.'
        },
        {
          id: 'ms342-p3',
          label: 'Inspect `Loopback100` IP mask on `ALPHA-BGW-01` and `ALPHA-BGW-02`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface loopback100 | include Internet',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Internet Address is 10.100.100.1/32',
          analysis:
            'Low-signal detour (+4 min MTTR): Both BGWs share the exact `10.100.100.1/32` VIP; the issue is premature activation (`delay-restore time 10`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms342-h1',
          label: '`ALPHA-BGW-01` has `delay-restore time 10` (mismatched against `300s` standard on `ALPHA-BGW-02`), activating `Loopback100` and NVE Multi-Site before fabric/DCI BGP EVPN Type-4 DF election finishes.',
          isCorrect: true,
          feedback:
            'Confirmed: `delay-restore time 10` brings NVE Multi-Site online ~75–90 seconds before BGP EVPN Type-4 converges, causing dual-DF BUM forwarding.'
        },
        {
          id: 'ms342-h2',
          label: '`ALPHA-BGW-01` and `ALPHA-BGW-02` are running different `site-id` values.',
          isCorrect: false,
          feedback:
            'Disproved: Both run `evpn multisite border-gateway 100` and settle cleanly once BGP Type-4 converges.'
        },
        {
          id: 'ms342-h3',
          label: '`ALPHA-LEAF-101` vPC `peer-gateway` is disabled.',
          isCorrect: false,
          feedback:
            'Disproved: The duplicate BUM frames occur strictly across the BGW reload window between `DC-ALPHA` and `DC-BETA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms342-a1',
            label: 'Lower `delay-restore time 10` on `ALPHA-BGW-02` as well to match `ALPHA-BGW-01`.',
            isSafe: false,
            feedback:
              'Dangerous: causes BOTH BGWs to activate `Loopback100` prematurely before BGP EVPN/OSPF converges during any power-recovery event.'
          },
          {
            id: 'ms342-a2',
            label: 'Restore `delay-restore time 300` under `evpn multisite border-gateway 100` on `ALPHA-BGW-01` (matching `ALPHA-BGW-02` and `MSD-EUROFORGE` baseline) and verify during scheduled reboot.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: holds `Loopback100` and Multi-Site DF election down for 300s until underlay OSPF and overlay BGP EVPN Type-4 sessions fully stabilize.'
          },
          {
            id: 'ms342-a3',
            label: 'Add `storm-control broadcast level 1.00` on `ALPHA-BGW-01` `Eth1/1`.',
            isSafe: false,
            feedback:
              'Treats symptom blindly and risks dropping legitimate VXLAN UDP traffic on the L3 DCI interface.'
          }
        ],
        preconditions: [
          'Check `evpn multisite border-gateway` `delay-restore` across all 6 EuroForge BGWs (`ALPHA`, `BETA`, `GAMMA`) for uniform `300s` timing.',
          'Confirm `delay-restore` does not take effect retroactively on an already-up node; validate in next scheduled reload test.'
        ],
        riskWarning:
          'With `delay-restore time 300`, a rebooted BGW waits 5 minutes before joining Multi-Site forwarding; ensure its peer BGW carries full site traffic cleanly during that window.',
        fixCommands:
          'configure terminal\n' +
          ' evpn multisite border-gateway 100\n' +
          '  delay-restore time 300\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' evpn multisite border-gateway 100\n' +
          '  delay-restore time 10\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show nve multisite border-gateway detail\n' +
          '  Border-Gateway Site-ID: 100\n' +
          '  Delay-Restore Time: 300 sec (Status: Inactive)\n' +
          '! Post-reload test: 0 MAC_MOVE alerts and 0 duplicate ARP frames',
        preventionSummary:
          'Enforce `delay-restore time 300` (or fabric-calibrated BGP convergence + buffer) in NDFC `MSD-EUROFORGE` BGW policy templates.'
      }
    },
    uk: {
      title: 'Перезавантаження ALPHA-BGW-01 викликає 90 секунд дублювання BUM-кадрів і флапів MAC у VLAN 110',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щоразу, коли `ALPHA-BGW-01` перезавантажується після обслуговування, хости `TENANT-ERP` у `VLAN 110` (`L2VNI 10110`) між `DC-ALPHA` та `DC-BETA` отримують дублікати ARP/broadcast і попередження MAC move протягом ~90 секунд перед автоматичною стабілізацією.',
        reportedTopology:
          '`ALPHA-BGW-01` & `ALPHA-BGW-02` (`FAB-ALPHA`, `site-id 100`, `Lo100` `10.100.100.1/32`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Не вимикайте розтягнення `VLAN 110` між майданчиками і не виводьте `ALPHA-BGW-01` назавжди; зʼясуйте причину тимчасового подвійного пересилання.'
      },
      stage2Probes: [
        {
          id: 'ms342-p1',
          label: 'Перевірити таймери `delay-restore` у `evpn multisite border-gateway` та послідовність старту NVE/BGP на `ALPHA-BGW-01` і `ALPHA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `ALPHA-BGW-01` встановлено `delay-restore time 10` замість стандарту `300`. Після старту `Loopback100` і Multi-Site активуються через 10 секунд, доки BGP EVPN Type-4 ще не завершив узгодження DF з `ALPHA-BGW-02`, спричиняючи подвійну пересилку BUM.'
        },
        {
          id: 'ms342-p2',
          label: 'Перевірити повідомлення `MAC_MOVE` на `ALPHA-LEAF-101` під час відновлення `ALPHA-BGW-01`',
          analysis:
            'Підтверджує короткочасне дублювання BUM із тимчасовим перестрибуванням MAC до завершення вибору DF у BGP EVPN Type-4.'
        },
        {
          id: 'ms342-p3',
          label: 'Перевірити IP-маску `Loopback100` на `ALPHA-BGW-01` і `ALPHA-BGW-02`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): обидва BGW мають однаковий VIP `10.100.100.1/32`; причина саме в занадто малому `delay-restore time 10`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms342-h1',
          label: '`ALPHA-BGW-01` має `delay-restore time 10` (проти `300s` на `ALPHA-BGW-02`), що підіймає `Loopback100` і NVE Multi-Site до завершення вибору DF у BGP EVPN Type-4.',
          feedback:
            'Підтверджено: `delay-restore time 10` вмикає Multi-Site за ~75–90 секунд до збіжності BGP Type-4, викликаючи подвійну пересилку BUM.'
        },
        {
          id: 'ms342-h2',
          label: '`ALPHA-BGW-01` і `ALPHA-BGW-02` мають різні значення `site-id`.',
          feedback:
            'Спростовано: обидва працюють із `evpn multisite border-gateway 100` і стабілізуються після збіжності Type-4.'
        },
        {
          id: 'ms342-h3',
          label: 'На `ALPHA-LEAF-101` вимкнено vPC `peer-gateway`.',
          feedback:
            'Спростовано: дублікати BUM виникають виключно у вікні перезавантаження BGW між `DC-ALPHA` та `DC-BETA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms342-a1',
            label: 'Зменшити `delay-restore time 10` також і на `ALPHA-BGW-02`, щоб зрівняти з `ALPHA-BGW-01`.',
            feedback:
              'Небезпечно: обидва BGW почнуть передчасно підіймати `Loopback100` до повної збіжності OSPF та BGP EVPN.'
          },
          {
            id: 'ms342-a2',
            label: 'Повернути `delay-restore time 300` у `evpn multisite border-gateway 100` на `ALPHA-BGW-01` (відповідно до `ALPHA-BGW-02` і стандарту `MSD-EUROFORGE`) і перевірити під час планового перезапуску.',
            feedback:
              'Затверджене детерміноване виправлення: утримує `Loopback100` та участь у виборах DF протягом 300 с до повної стабілізації OSPF і BGP EVPN Type-4.'
          },
          {
            id: 'ms342-a3',
            label: 'Додати `storm-control broadcast level 1.00` на `Eth1/1` `ALPHA-BGW-01`.',
            feedback:
              'Лікує симптом наосліп і ризикує відкидати легітимний VXLAN UDP-трафік на L3 DCI.'
          }
        ],
        preconditions: [
          'Перевірте `delay-restore` у `evpn multisite border-gateway` на всіх 6 BGW EuroForge (`ALPHA`, `BETA`, `GAMMA`) для однакової конфігурації `300s`.',
          'Врахуйте, що зміна `delay-restore` на вже активному вузлі перевіряється під час наступного планового перезавантаження.'
        ],
        riskWarning:
          'Із `delay-restore time 300` перезавантажений BGW чекає 5 хвилин перед входом у Multi-Site; переконайтеся, що парний BGW витримує повне навантаження майданчика.',
        preventionSummary:
          'Закріпіть `delay-restore time 300` у шаблонах політик NDFC `MSD-EUROFORGE` для всіх Border Gateway.'
      }
    },
    pl: {
      title: 'Restart ALPHA-BGW-01 wywołuje 90 sekund duplikacji ramek BUM i flapów MAC w VLAN 110',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po każdym restarcie `ALPHA-BGW-01` po pracach serwisowych hosty `TENANT-ERP` w `VLAN 110` (`L2VNI 10110`) między `DC-ALPHA` a `DC-BETA` doświadczają duplikatów ARP/broadcast i ostrzeżeń MAC move przez ~90 sekund przed samoczynną stabilizacją.',
        reportedTopology:
          '`ALPHA-BGW-01` & `ALPHA-BGW-02` (`FAB-ALPHA`, `site-id 100`, `Lo100` `10.100.100.1/32`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Nie wyłączaj rozciągnięcia `VLAN 110` ani nie odstawiaj `ALPHA-BGW-01` na stałe; ustal przyczynę przejściowego podwójnego przekazywania.'
      },
      stage2Probes: [
        {
          id: 'ms342-p1',
          label: 'Sprawdź timery `delay-restore` w `evpn multisite border-gateway` oraz sekwencję startu NVE/BGP na `ALPHA-BGW-01` i `ALPHA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-BGW-01` ma ustawione `delay-restore time 10` zamiast standardu `300`. Po starcie `Loopback100` i Multi-Site wstają po 10 sekundach, zanim BGP EVPN Type-4 uzgodni DF z `ALPHA-BGW-02`, powodując podwójne rozsyłanie BUM.'
        },
        {
          id: 'ms342-p2',
          label: 'Sprawdź komunikaty `MAC_MOVE` na `ALPHA-LEAF-101` w oknie powrotu `ALPHA-BGW-01`',
          analysis:
            'Potwierdza przejściowe zalewanie BUM i przeskoki MAC do czasu zakończenia elekcji DF w BGP EVPN Type-4.'
        },
        {
          id: 'ms342-p3',
          label: 'Sprawdź maskę IP `Loopback100` na `ALPHA-BGW-01` i `ALPHA-BGW-02`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): oba BGW mają identyczny VIP `10.100.100.1/32`; przyczyną jest zbyt krótki `delay-restore time 10`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms342-h1',
          label: '`ALPHA-BGW-01` ma ustawione `delay-restore time 10` (wobec `300s` na `ALPHA-BGW-02`), aktywując `Loopback100` i NVE Multi-Site przed zakończeniem elekcji DF w BGP EVPN Type-4.',
          feedback:
            'Potwierdzone: `delay-restore time 10` włącza Multi-Site o ~75–90 sekund za wcześnie przed zbieżnością BGP Type-4.'
        },
        {
          id: 'ms342-h2',
          label: '`ALPHA-BGW-01` i `ALPHA-BGW-02` mają różne wartości `site-id`.',
          feedback:
            'Obalone: oba działają z `evpn multisite border-gateway 100` i stabilizują się po zbieżności Type-4.'
        },
        {
          id: 'ms342-h3',
          label: 'Na `ALPHA-LEAF-101` wyłączono vPC `peer-gateway`.',
          feedback:
            'Obalone: duplikaty BUM występują wyłącznie w oknie restartu BGW między `DC-ALPHA` a `DC-BETA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms342-a1',
            label: 'Obniż `delay-restore time 10` także na `ALPHA-BGW-02`, aby dopasować do `ALPHA-BGW-01`.',
            feedback:
              'Niebezpieczne: oba BGW będą przedwcześnie podnosić `Loopback100` przed zbieżnością OSPF i BGP EVPN.'
          },
          {
            id: 'ms342-a2',
            label: 'Przywróć `delay-restore time 300` pod `evpn multisite border-gateway 100` na `ALPHA-BGW-01` (zgodnie z `ALPHA-BGW-02` i bazą `MSD-EUROFORGE`) i zweryfikuj podczas planowanego restartu.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wstrzymuje `Loopback100` i elekcję DF przez 300 s do pełnej stabilizacji OSPF i BGP EVPN Type-4.'
          },
          {
            id: 'ms342-a3',
            label: 'Dodaj `storm-control broadcast level 1.00` na `Eth1/1` w `ALPHA-BGW-01`.',
            feedback:
              'Leczy objaw na ślepo i grozi odrzucaniem prawidłowego ruchu VXLAN UDP na porcie L3 DCI.'
          }
        ],
        preconditions: [
          'Sprawdź `delay-restore` w `evpn multisite border-gateway` na wszystkich 6 BGW EuroForge (`ALPHA`, `BETA`, `GAMMA`) pod kątem spójności `300s`.',
          'Uwzględnij, że zmiana `delay-restore` na działającym BGW wymaga weryfikacji przy kolejnym planowanym restarcie.'
        ],
        riskWarning:
          'Z `delay-restore time 300` zrestartowany BGW odczeka 5 minut przed wejściem do Multi-Site; upewnij się, że drugi BGW bezpiecznie przejmuje pełny ruch lokalizacji.',
        preventionSummary:
          'Wymuś `delay-restore time 300` w szablonach polityk NDFC `MSD-EUROFORGE` dla wszystkich Border Gateway.'
      }
    }
  });

  // 343. Border Gateway: Site-ID mismatch breaks split-horizon & DF election on BETA-BGW-02
  addSim({
    id: 'ms-sim-343',
    en: {
      title: 'Replacing BETA-BGW-02 Causes DC-BETA Hosts to Drop Stretched VLAN 110 Return Frames and Split DF',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Shortly after RMA replacement of `BETA-BGW-02`, hosts on `BETA-LEAF-201..204` (`VLAN 110`) lose intermittent connectivity to `DC-ALPHA` and `BETA-BGW-01` logs unexpected remote EVPN Type-4 Ethernet Segment conflicts for its own VIP `10.200.100.1`.',
        reportedTopology:
          '`BETA-BGW-01` (`site-id 200`, `Lo100` `10.200.100.1/32`) & `BETA-BGW-02` (replacement chassis, `Lo100` `10.200.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02` (`site-id 100`).',
        initialConstraints:
          'Do not shut down `BETA-BGW-01`; isolate why `BETA-BGW-02` conflicts with its own site partner.'
      },
      stage2Probes: [
        {
          id: 'ms343-p1',
          label: 'Inspect `show nve multisite border-gateway detail` and `show bgp l2vpn evpn route-type 4` on `BETA-BGW-01` and `BETA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show running-config | include border-gateway\nBETA-BGW-02# show running-config | include border-gateway\nBETA-BGW-01# show bgp l2vpn evpn route-type 4',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show running-config | include border-gateway\n' +
            'evpn multisite border-gateway 200\n' +
            'BETA-BGW-02# show running-config | include border-gateway\n' +
            'evpn multisite border-gateway 100   <-- Copied from DC-ALPHA template!\n' +
            'BETA-BGW-01# show bgp l2vpn evpn route-type 4\n' +
            '*>i[4]:[0]:[0300.0000.0000.0200.0309]:[32]:[10.200.100.1]/128\n' +
            '! BETA-BGW-02 derives a DC-ALPHA ESI (0100) while advertising VIP 10.200.100.1, breaking split-horizon & DF!',
          analysis:
            'High-signal isolation (+2 min MTTR): The replacement `BETA-BGW-02` was staged with `evpn multisite border-gateway 100` (`DC-ALPHA` site-id) instead of `200` (`DC-BETA`). Because Multi-Site ESI (`0300...<site-id>`) and split-horizon rely on matching `site-id` across site BGWs, `BETA-BGW-02` disagrees on ESIs/DF with `BETA-BGW-01` and creates `site-id 100` collisions with `DC-ALPHA`.'
        },
        {
          id: 'ms343-p2',
          label: 'Inspect `show nve peers` on `ALPHA-BGW-01` for `site-id` conflict alerts',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show logging last 20 | include SITE_ID|MULTISITE|ESI',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%NVE-3-MULTISITE_SITE_ID_MISMATCH: Site-ID 100 advertised by 10.200.1.202 conflicts with local site-id 100',
          analysis:
            'Confirms `ALPHA-BGW-01` detects `BETA-BGW-02` falsely claiming `site-id 100`, triggering Multi-Site split-horizon drops.'
        },
        {
          id: 'ms343-p3',
          label: 'Verify `BETA-LEAF-201` OSPF neighbor state toward `BETA-SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show ip ospf neighbors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.200.0.11  1  FULL/ -  Eth1/49\n' +
            '10.200.0.12  1  FULL/ -  Eth1/50',
          analysis:
            'Low-signal detour (+4 min MTTR): Underlay OSPF inside `FAB-BETA` is `FULL`; the conflict is in Multi-Site `site-id` configuration on `BETA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms343-h1',
          label: 'Replacement `BETA-BGW-02` was configured with `evpn multisite border-gateway 100` instead of `200`, creating ESI/DF mismatch against `BETA-BGW-01` and a `site-id 100` split-horizon collision with `DC-ALPHA`.',
          isCorrect: true,
          feedback:
            'Confirmed: `BETA-BGW-02` runs `border-gateway 100` while `BETA-BGW-01` runs `200`, and `ALPHA-BGW-01` explicitly logs `MULTISITE_SITE_ID_MISMATCH` for `site-id 100`.'
        },
        {
          id: 'ms343-h2',
          label: '`BETA-BGW-02` has the wrong BGP ASN `65100` on `ISN-RS-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-BGW-02` has active BGP peering and Type-4 routes in `FAB-BETA`; the mismatch is specifically `evpn multisite border-gateway 100` vs `200`.'
        },
        {
          id: 'ms343-h3',
          label: '`Loopback1` PIP `10.200.1.202` overlaps with `BETA-BGW-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `10.200.1.202` is unique to `BETA-BGW-02`; the collision log points explicitly to `Site-ID 100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms343-a1',
            label: 'Change `ALPHA-BGW-01/02` from `site-id 100` to `site-id 150` so `BETA-BGW-02` keeps `100`.',
            isSafe: false,
            feedback:
              'Breaks `FAB-ALPHA` and leaves `BETA-BGW-01` (`200`) and `BETA-BGW-02` (`100`) still mismatched.'
          },
          {
            id: 'ms343-a2',
            label: 'Gracefully isolate `BETA-BGW-02` (`Eth1/2` & `Eth1/49-50` shut or GIR maintenance), replace `evpn multisite border-gateway 100` with `evpn multisite border-gateway 200`, verify Type-4 ESI parity with `BETA-BGW-01`, and restore links.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `BETA-BGW-02` to `DC-BETA` `site-id 200` cleanly without causing transient MAC/ESI corruption during live forwarding.'
          },
          {
            id: 'ms343-a3',
            label: 'Disable EVPN Type-4 route-type filtering on `ISN-RS-01/02`.',
            isSafe: false,
            feedback:
              'Dangerous: suppressing Type-4 routes breaks Multi-Site DF election completely across all sites.'
          }
        ],
        preconditions: [
          'Verify `BETA-BGW-01` is healthy on `DCI-CARRIER-A` before draining `BETA-BGW-02`.',
          'Confirm all other `BETA-BGW-02` RMA parameters (`ASN 65200`, `Lo0 10.200.0.202`, `Lo1 10.200.1.202`, `Lo100 10.200.100.1`).'
        ],
        riskWarning:
          'Changing `evpn multisite border-gateway <site-id>` resets Multi-Site NVE ESI state on `BETA-BGW-02`; drain DCI/fabric ports first so `BETA-BGW-01` carries `DC-BETA` seamlessly.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/2\n' +
          '  shutdown\n' +
          ' no evpn multisite border-gateway 100\n' +
          ' evpn multisite border-gateway 200\n' +
          '  delay-restore time 300\n' +
          ' interface Ethernet1/2\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          '! No rollback to erroneous site-id 100; if maintenance aborts, keep Eth1/2 shutdown so BETA-BGW-01 handles 100% of DC-BETA\n' +
          'configure terminal\n' +
          ' interface Ethernet1/2\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-02# show nve multisite border-gateway detail\n' +
          '  Border-Gateway Site-ID: 200\n' +
          'BETA-BGW-01# show nve ethernet-segment | include 0300.0000.0000.0200\n' +
          '! Identical ESI across BETA-BGW-01 & BETA-BGW-02; 0 SITE_ID_MISMATCH logs on ALPHA-BGW-01',
        preventionSummary:
          'Deploy BGWs exclusively via `ND-CLUSTER-01` (`MSD-EUROFORGE`) RMA restore rather than manual CLI copy-paste from another site.'
      }
    },
    uk: {
      title: 'Заміна BETA-BGW-02 спричиняє втрату зворотних кадрів у розтягнутому VLAN 110 та розкол DF у DC-BETA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після заміни шасі `BETA-BGW-02` за RMA хости на `BETA-LEAF-201..204` (`VLAN 110`) зазнають періодичних обривів звʼязку з `DC-ALPHA`, а `BETA-BGW-01` фіксує конфлікти віддаленого сегмента EVPN Type-4 для власного VIP `10.200.100.1`.',
        reportedTopology:
          '`BETA-BGW-01` (`site-id 200`, `Lo100` `10.200.100.1/32`) & `BETA-BGW-02` (нове шасі, `Lo100` `10.200.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02` (`site-id 100`).',
        initialConstraints:
          'Не вимикайте `BETA-BGW-01`; зʼясуйте, чому новий `BETA-BGW-02` конфліктує зі своїм партнером у тому самому майданчику.'
      },
      stage2Probes: [
        {
          id: 'ms343-p1',
          label: 'Перевірити `evpn multisite border-gateway` і `show bgp l2vpn evpn route-type 4` на `BETA-BGW-01` та `BETA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): замінений `BETA-BGW-02` отримав конфігурацію `evpn multisite border-gateway 100` (ID майданчика `DC-ALPHA`) замість `200` (`DC-BETA`). Через це ESI та вибори DF розходяться з `BETA-BGW-01` і конфліктують із `DC-ALPHA`.'
        },
        {
          id: 'ms343-p2',
          label: 'Переглянути журнали конфліктів `site-id` на `ALPHA-BGW-01`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-01` фіксує помилковий `Site-ID 100` від `10.200.1.202`, що викликає відкидання через split-horizon.'
        },
        {
          id: 'ms343-p3',
          label: 'Перевірити стан OSPF сусідств `BETA-LEAF-201` до `BETA-SPINE-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): OSPF усередині `FAB-BETA` у стані `FULL`; помилка полягає у значенні `site-id` Multi-Site на `BETA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms343-h1',
          label: 'На заміненому `BETA-BGW-02` налаштовано `evpn multisite border-gateway 100` замість `200`, що руйнує узгодження ESI/DF з `BETA-BGW-01` і спричиняє колізію `site-id 100` з `DC-ALPHA`.',
          feedback:
            'Підтверджено: `BETA-BGW-02` має `border-gateway 100`, а `BETA-BGW-01` — `200`, і `ALPHA-BGW-01` логує `MULTISITE_SITE_ID_MISMATCH`.'
        },
        {
          id: 'ms343-h2',
          label: 'На `BETA-BGW-02` вказано неправильний BGP ASN `65100` до `ISN-RS-01`.',
          feedback:
            'Спростовано: `BETA-BGW-02` має активну сесію BGP та обмінюється маршрутами Type-4; конфлікт саме у `border-gateway 100` проти `200`.'
        },
        {
          id: 'ms343-h3',
          label: 'Адреса `Loopback1` PIP `10.200.1.202` перетинається з `BETA-BGW-01`.',
          feedback:
            'Спростовано: `10.200.1.202` є унікальною; повідомлення в логах прямо вказує на `Site-ID 100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms343-a1',
            label: 'Змінити `site-id` на `ALPHA-BGW-01/02` зі `100` на `150`, залишивши `100` на `BETA-BGW-02`.',
            feedback:
              'Ламає `FAB-ALPHA` і залишає розбіжність між `BETA-BGW-01` (`200`) та `BETA-BGW-02` (`100`).'
          },
          {
            id: 'ms343-a2',
            label: 'Коректно ізолювати `BETA-BGW-02` (вимкнувши `Eth1/2`), замінити `evpn multisite border-gateway 100` на `evpn multisite border-gateway 200`, перевірити збіг ESI Type-4 з `BETA-BGW-01` і повернути лінки.',
            feedback:
              'Затверджене детерміноване виправлення: чисто приводить `BETA-BGW-02` до `site-id 200` майданчика `DC-BETA` без тимчасової корупції ESI.'
          },
          {
            id: 'ms343-a3',
            label: 'Вимкнути фільтрацію маршрутів EVPN Type-4 на `ISN-RS-01/02`.',
            feedback:
              'Небезпечно: придушення Type-4 повністю зламає вибори DF між усіма майданчиками.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `BETA-BGW-01` стабільно працює на `DCI-CARRIER-A` перед виведенням `BETA-BGW-02`.',
          'Перевірте решту параметрів RMA на `BETA-BGW-02` (`ASN 65200`, `Lo0 10.200.0.202`, `Lo1 10.200.1.202`, `Lo100 10.200.100.1`).'
        ],
        riskWarning:
          'Зміна `evpn multisite border-gateway <site-id>` скидає стан Multi-Site NVE ESI на `BETA-BGW-02`; спочатку вимкніть DCI-інтерфейс, щоб `BETA-BGW-01` безперервно тримав трафік `DC-BETA`.',
        preventionSummary:
          'Виконуйте розгортання замінених BGW виключно через відновлення з `ND-CLUSTER-01` (`MSD-EUROFORGE`), а не ручним копіюванням CLI з іншого майданчика.'
      }
    },
    pl: {
      title: 'Wymiana BETA-BGW-02 powoduje straty pakietów powrotnych w rozciągniętym VLAN 110 i rozbicie DF w DC-BETA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Wkrótce po wymianie RMA `BETA-BGW-02` hosty na `BETA-LEAF-201..204` (`VLAN 110`) tracą przerywanie łączność z `DC-ALPHA`, a `BETA-BGW-01` loguje niespodziewane konflikty EVPN Type-4 dla własnego VIP-a `10.200.100.1`.',
        reportedTopology:
          '`BETA-BGW-01` (`site-id 200`, `Lo100` `10.200.100.1/32`) & `BETA-BGW-02` (nowa jednostka, `Lo100` `10.200.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02` (`site-id 100`).',
        initialConstraints:
          'Nie wyłączaj `BETA-BGW-01`; ustal, dlaczego wymieniony `BETA-BGW-02` koliduje ze swoim lokalnym partnerem.'
      },
      stage2Probes: [
        {
          id: 'ms343-p1',
          label: 'Sprawdź `evpn multisite border-gateway` oraz `show bgp l2vpn evpn route-type 4` na `BETA-BGW-01` i `BETA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): nowy `BETA-BGW-02` został skonfigurowany z `evpn multisite border-gateway 100` (ID z `DC-ALPHA`) zamiast `200` (`DC-BETA`). Rozbija to spójność ESI/DF z `BETA-BGW-01` i powoduje kolizje `site-id 100` z `DC-ALPHA`.'
        },
        {
          id: 'ms343-p2',
          label: 'Sprawdź logi konfliktów `site-id` na `ALPHA-BGW-01`',
          analysis:
            'Potwierdza wykrycie przez `ALPHA-BGW-01` fałszywego `Site-ID 100` z `10.200.1.202`, uruchamiające odrzucenia split-horizon.'
        },
        {
          id: 'ms343-p3',
          label: 'Sprawdź stan sąsiedztw OSPF `BETA-LEAF-201` do `BETA-SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): OSPF wewnątrz `FAB-BETA` ma stan `FULL`; błąd leży w `site-id` Multi-Site na `BETA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms343-h1',
          label: 'Wymieniony `BETA-BGW-02` ma skonfigurowane `evpn multisite border-gateway 100` zamiast `200`, co powoduje niezgodność ESI/DF z `BETA-BGW-01` i kolizję split-horizon `site-id 100` z `DC-ALPHA`.',
          feedback:
            'Potwierdzone: `BETA-BGW-02` działa z `border-gateway 100`, a `BETA-BGW-01` z `200`, zaś `ALPHA-BGW-01` loguje `MULTISITE_SITE_ID_MISMATCH`.'
        },
        {
          id: 'ms343-h2',
          label: '`BETA-BGW-02` ma błędny ASN BGP `65100` wobec `ISN-RS-01`.',
          feedback:
            'Obalone: `BETA-BGW-02` ma aktywną sesję BGP i trasy Type-4; niezgodność dotyczy konkretnie `border-gateway 100` vs `200`.'
        },
        {
          id: 'ms343-h3',
          label: 'Adres `Loopback1` PIP `10.200.1.202` nakłada się z `BETA-BGW-01`.',
          feedback:
            'Obalone: `10.200.1.202` jest unikatowy; log wprost wskazuje na konflikt `Site-ID 100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms343-a1',
            label: 'Zmień `site-id` na `ALPHA-BGW-01/02` ze `100` na `150`, aby `BETA-BGW-02` zachował `100`.',
            feedback:
              'Niszczy `FAB-ALPHA` i nadal pozostawia niezgodność między `BETA-BGW-01` (`200`) i `BETA-BGW-02` (`100`).'
          },
          {
            id: 'ms343-a2',
            label: 'Bezpiecznie odizoluj `BETA-BGW-02` (wyłączając `Eth1/2`), zmień `evpn multisite border-gateway 100` na `evpn multisite border-gateway 200`, zweryfikuj zgodność ESI Type-4 z `BETA-BGW-01` i przywróć łącza.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto ustawia `site-id 200` dla `DC-BETA` na `BETA-BGW-02` bez przejściowego uszkodzenia tablic ESI.'
          },
          {
            id: 'ms343-a3',
            label: 'Wyłącz filtrowanie tras EVPN Type-4 na `ISN-RS-01/02`.',
            feedback:
              'Niebezpieczne: blokowanie tras Type-4 całkowicie psuje elekcję DF między lokalizacjami.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `BETA-BGW-01` działa stabilnie na `DCI-CARRIER-A` przed odstawieniem `BETA-BGW-02`.',
          'Potwierdź pozostałe parametry RMA na `BETA-BGW-02` (`ASN 65200`, `Lo0 10.200.0.202`, `Lo1 10.200.1.202`, `Lo100 10.200.100.1`).'
        ],
        riskWarning:
          'Zmiana `evpn multisite border-gateway <site-id>` resetuje stan NVE Multi-Site ESI na `BETA-BGW-02`; wyłącz najpierw port DCI, aby `BETA-BGW-01` płynnie przejął ruch `DC-BETA`.',
        preventionSummary:
          'Wdrażaj wymienione BGW wyłącznie przez odtworzenie z `ND-CLUSTER-01` (`MSD-EUROFORGE`), zamiast ręcznego kopiowania CLI z innej lokalizacji.'
      }
    }
  });

  // 344. Border Gateway: Missing multisite ingress-replication on L2VNI 10110 on ALPHA-BGW-02
  addSim({
    id: 'ms-sim-344',
    en: {
      title: 'Stretched VLAN 110 Unknown-Unicast & ARP Discovery Drops When DF Hashes to ALPHA-BGW-02',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After `L2VNI 10110` (`VLAN 110`) was extended to a new cluster in `DC-ALPHA`, L3 routed flows work across both BGWs, yet Layer-2 BUM/ARP broadcasts from `DC-ALPHA` to `DC-BETA` fail completely whenever `ALPHA-BGW-02` is the Designated Forwarder, while working when `ALPHA-BGW-01` takes DF.',
        reportedTopology:
          '`ALPHA-LEAF-101..104` -> `ALPHA-BGW-01/02` (`L2VNI 10110`, `L3VNI 50100`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Do not convert `VLAN 110` to non-stretched L3-only; cluster heartbeat requires stretched L2.'
      },
      stage2Probes: [
        {
          id: 'ms344-p1',
          label: 'Compare `interface nve1` `member vni 10110` and `show nve vni 10110` on `ALPHA-BGW-01` vs `ALPHA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BGW-01# show running-config interface nve1 | section 10110\nALPHA-BGW-02# show running-config interface nve1 | section 10110\nALPHA-BGW-02# show nve multisite bgw-peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show running-config interface nve1 | section 10110\n' +
            '  member vni 10110\n' +
            '    suppress-arp\n' +
            '    multisite ingress-replication\n' +
            '    mcast-group 239.1.1.110\n' +
            'ALPHA-BGW-02# show running-config interface nve1 | section 10110\n' +
            '  member vni 10110\n' +
            '    suppress-arp\n' +
            '    mcast-group 239.1.1.110\n' +
            '    ! missing multisite ingress-replication!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-02` is missing `multisite ingress-replication` under `member vni 10110` on `interface nve1`, so it never originates Type-3 IMET routes over the DCI nor builds remote BGW replication heads for `L2VNI 10110` BUM traffic.'
        },
        {
          id: 'ms344-p2',
          label: 'Inspect EVPN Type-3 IMET routes for `L2VNI 10110` on `BETA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn route-type 3 | include 10110|10.100.100.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show bgp l2vpn evpn route-type 3\n' +
            '! Only received from ALPHA-BGW-01 PIP when advertised, or missing ALPHA-BGW-02 IR peer entry in show nve vni 10110 control',
          analysis:
            'Confirms `ALPHA-BGW-02` fails to establish Multi-Site IR peers for `L2VNI 10110`.'
        },
        {
          id: 'ms344-p3',
          label: 'Check `mcast-group 239.1.1.110` PIM RP status on `ALPHA-SPINE-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show ip pim rp',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'RP: 10.100.255.1, v2, group 239.1.1.0/24',
          analysis:
            'Low-signal detour (+4 min MTTR): Internal `FAB-ALPHA` multicast RP works normally; the DCI side requires `multisite ingress-replication` on `ALPHA-BGW-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms344-h1',
          label: '`ALPHA-BGW-02` lacks `multisite ingress-replication` under `interface nve1` `member vni 10110`, preventing BUM/ARP replication across the DCI whenever it serves as DF.',
          isCorrect: true,
          feedback:
            'Confirmed: `ALPHA-BGW-01` has `multisite ingress-replication` on `member vni 10110`, whereas `ALPHA-BGW-02` omits it.'
        },
        {
          id: 'ms344-h2',
          label: '`L3VNI 50100` requires `multisite ingress-replication` on `ALPHA-BGW-02`.',
          isCorrect: false,
          feedback:
            'Disproved: L3VNIs do not carry L2 BUM flooding and do not use `multisite ingress-replication`; only stretched L2VNIs (`10110`) require it.'
        },
        {
          id: 'ms344-h3',
          label: '`suppress-arp` must be removed from `ALPHA-BGW-02` so ARP floods across DCI.',
          isCorrect: false,
          feedback:
            'Disproved: Even with `suppress-arp` active, cache misses and unknown-unicast/cluster multicast require `multisite ingress-replication` to cross the DCI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms344-a1',
            label: 'Remove `multisite ingress-replication` from `ALPHA-BGW-01` `member vni 10110` to match `ALPHA-BGW-02`.',
            isSafe: false,
            feedback:
              'Breaks stretched `VLAN 110` completely on both BGWs.'
          },
          {
            id: 'ms344-a2',
            label: 'Configure `multisite ingress-replication` under `interface nve1` `member vni 10110` on `ALPHA-BGW-02` (preferring NDFC `MSD-EUROFORGE` deploy to keep intent synced), and verify Type-3 IMET and BUM replication.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: activates Multi-Site ingress replication for `L2VNI 10110` on `ALPHA-BGW-02` so BUM/ARP succeeds regardless of which BGW wins DF.'
          },
          {
            id: 'ms344-a3',
            label: 'Extend `FAB-ALPHA` underlay PIM ASM multicast `239.1.1.110` across `ISN-RS-01/02`.',
            isSafe: false,
            feedback:
              'Unsupported / fragile: EuroForge DCI uses `multisite ingress-replication` over routed ISN (`ASN 65099`) without inter-site PIM multicast.'
          }
        ],
        preconditions: [
          'Verify `BETA-BGW-01/02` and `GAMMA-BGW-01/02` also have `multisite ingress-replication` on `member vni 10110`.',
          'Check `ND-CLUSTER-01` `MSD-EUROFORGE` `Network` profile for `VLAN 110` so NDFC does not overwrite the fix.'
        ],
        riskWarning:
          'Adding `multisite ingress-replication` under `member vni 10110` establishes Type-3 IMET replication tunnels to remote BGW VIPs immediately.',
        fixCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 10110\n' +
          '   multisite ingress-replication\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 10110\n' +
          '   no multisite ingress-replication\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-02# show nve vni 10110\n' +
          '10110   110     Up    nve1  MS-IR (10.200.100.1, 10.230.100.1)\n' +
          '! Cluster heartbeat and ARP resolution across DC-ALPHA <-> DC-BETA succeed on both DF states',
        preventionSummary:
          'Ensure every stretched L2VNI in `MSD-EUROFORGE` is provisioned identically via NDFC `Multi-Site Overlay` rather than per-switch CLI.'
      }
    },
    uk: {
      title: 'Розповсюдження ARP та unknown-unicast у розтягнутому VLAN 110 падає, коли роль DF переходить до ALPHA-BGW-02',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після розширення `L2VNI 10110` (`VLAN 110`) на новий кластер у `DC-ALPHA` маршрутизовані потоки L3 працюють через обидва BGW, але широкомовні кадри L2 BUM/ARP з `DC-ALPHA` до `DC-BETA` повністю зникають щоразу, коли `ALPHA-BGW-02` є Designated Forwarder.',
        reportedTopology:
          '`ALPHA-LEAF-101..104` -> `ALPHA-BGW-01/02` (`L2VNI 10110`, `L3VNI 50100`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Не переводьте `VLAN 110` у локальний L3-only режим; heartbeat кластера вимагає розтягнутого L2.'
      },
      stage2Probes: [
        {
          id: 'ms344-p1',
          label: 'Порівняти секцію `member vni 10110` на `interface nve1` між `ALPHA-BGW-01` та `ALPHA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `ALPHA-BGW-02` відсутня команда `multisite ingress-replication` у `member vni 10110` на `interface nve1`, тому він не створює маршрути Type-3 IMET і не реплікує BUM через DCI.'
        },
        {
          id: 'ms344-p2',
          label: 'Перевірити маршрути EVPN Type-3 IMET для `L2VNI 10110` на `BETA-BGW-01`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-02` не формує Multi-Site IR-пірів для `L2VNI 10110`.'
        },
        {
          id: 'ms344-p3',
          label: 'Перевірити стан PIM RP для `mcast-group 239.1.1.110` на `ALPHA-SPINE-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): внутрішній мультикаст RP у `FAB-ALPHA` працює; для DCI на `ALPHA-BGW-02` потрібне `multisite ingress-replication`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms344-h1',
          label: 'На `ALPHA-BGW-02` відсутнє `multisite ingress-replication` під `interface nve1` `member vni 10110`, що блокує реплікацію BUM/ARP через DCI, коли він стає DF.',
          feedback:
            'Підтверджено: `ALPHA-BGW-01` має `multisite ingress-replication` для `member vni 10110`, а `ALPHA-BGW-02` — ні.'
        },
        {
          id: 'ms344-h2',
          label: 'Для `L3VNI 50100` потрібне `multisite ingress-replication` на `ALPHA-BGW-02`.',
          feedback:
            'Спростовано: L3VNI не переносять L2 BUM-трафік і не використовують `multisite ingress-replication`; це потрібно лише для розтягнутих L2VNI (`10110`).'
        },
        {
          id: 'ms344-h3',
          label: 'Потрібно видалити `suppress-arp` на `ALPHA-BGW-02`, щоб ARP проходив через DCI.',
          feedback:
            'Спростовано: навіть із `suppress-arp` промахи кешу й unknown-unicast потребують `multisite ingress-replication` для виходу в DCI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms344-a1',
            label: 'Видалити `multisite ingress-replication` з `ALPHA-BGW-01` `member vni 10110` для вирівнювання з `ALPHA-BGW-02`.',
            feedback:
              'Повністю зламає розтягнутий `VLAN 110` на обох BGW.'
          },
          {
            id: 'ms344-a2',
            label: 'Налаштувати `multisite ingress-replication` під `interface nve1` `member vni 10110` на `ALPHA-BGW-02` (бажано через `MSD-EUROFORGE` у NDFC) і перевірити Type-3 IMET та реплікацію BUM.',
            feedback:
              'Затверджене детерміноване виправлення: активує Multi-Site ingress replication для `L2VNI 10110` на `ALPHA-BGW-02`, забезпечуючи роботу BUM/ARP при будь-якому DF.'
          },
          {
            id: 'ms344-a3',
            label: 'Розтягнути мультикаст PIM ASM `239.1.1.110` з `FAB-ALPHA` через `ISN-RS-01/02`.',
            feedback:
              'Непідтримуване/крихке рішення: DCI EuroForge використовує `multisite ingress-replication` поверх маршрутизованого ISN (`ASN 65099`) без міжмайданчикового PIM.'
          }
        ],
        preconditions: [
          'Перевірте наявність `multisite ingress-replication` для `member vni 10110` на `BETA-BGW-01/02` та `GAMMA-BGW-01/02`.',
          'Перевірте профіль `Network` для `VLAN 110` у `ND-CLUSTER-01` `MSD-EUROFORGE`, щоб NDFC не перезаписав зміну.'
        ],
        riskWarning:
          'Додавання `multisite ingress-replication` під `member vni 10110` негайно створить тунелі реплікації Type-3 IMET до віддалених VIP BGW.',
        preventionSummary:
          'Розгортайте кожен розтягнутий L2VNI у `MSD-EUROFORGE` однаково через `Multi-Site Overlay` у NDFC замість точкових змін CLI.'
      }
    },
    pl: {
      title: 'Ruch ARP i unknown-unicast w rozciągniętym VLAN 110 ginie, gdy rolę DF przejmuje ALPHA-BGW-02',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po rozszerzeniu `L2VNI 10110` (`VLAN 110`) na nowy klaster w `DC-ALPHA` ruch L3 działa przez oba BGW, lecz rozgłoszenia L2 BUM/ARP z `DC-ALPHA` do `DC-BETA` zawodzą całkowicie za każdym razem, gdy `ALPHA-BGW-02` jest Designated Forwarderem.',
        reportedTopology:
          '`ALPHA-LEAF-101..104` -> `ALPHA-BGW-01/02` (`L2VNI 10110`, `L3VNI 50100`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Nie zmieniaj `VLAN 110` na tryb lokalny L3-only; heartbeat klastra wymaga rozciągniętej warstwy L2.'
      },
      stage2Probes: [
        {
          id: 'ms344-p1',
          label: 'Porównaj `member vni 10110` pod `interface nve1` między `ALPHA-BGW-01` i `ALPHA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na `ALPHA-BGW-02` brakuje `multisite ingress-replication` pod `member vni 10110` na `interface nve1`, przez co nie generuje tras Type-3 IMET ani nie replikuje BUM po DCI.'
        },
        {
          id: 'ms344-p2',
          label: 'Sprawdź trasy EVPN Type-3 IMET dla `L2VNI 10110` na `BETA-BGW-01`',
          analysis:
            'Potwierdza, że `ALPHA-BGW-02` nie tworzy relacji Multi-Site IR dla `L2VNI 10110`.'
        },
        {
          id: 'ms344-p3',
          label: 'Sprawdź stan PIM RP dla `mcast-group 239.1.1.110` na `ALPHA-SPINE-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): wewnętrzny multicast RP w `FAB-ALPHA` działa poprawnie; po stronie DCI `ALPHA-BGW-02` wymaga `multisite ingress-replication`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms344-h1',
          label: 'Na `ALPHA-BGW-02` brakuje `multisite ingress-replication` pod `interface nve1` `member vni 10110`, co blokuje replikację BUM/ARP przez DCI, gdy pełni rolę DF.',
          feedback:
            'Potwierdzone: `ALPHA-BGW-01` posiada `multisite ingress-replication` na `member vni 10110`, natomiast `ALPHA-BGW-02` go nie ma.'
        },
        {
          id: 'ms344-h2',
          label: '`L3VNI 50100` wymaga `multisite ingress-replication` na `ALPHA-BGW-02`.',
          feedback:
            'Obalone: L3VNI nie przenoszą ruchu BUM L2 i nie używają `multisite ingress-replication`; dotyczy to wyłącznie rozciągniętych L2VNI (`10110`).'
        },
        {
          id: 'ms344-h3',
          label: 'Należy usunąć `suppress-arp` z `ALPHA-BGW-02`, aby ARP przechodziło przez DCI.',
          feedback:
            'Obalone: nawet z `suppress-arp` chybienia w cache i ruch unknown-unicast wymagają `multisite ingress-replication` do przejścia przez DCI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms344-a1',
            label: 'Usuń `multisite ingress-replication` z `ALPHA-BGW-01` `member vni 10110`, aby dopasować do `ALPHA-BGW-02`.',
            feedback:
              'Całkowicie zepsuje rozciągnięty `VLAN 110` na obu BGW.'
          },
          {
            id: 'ms344-a2',
            label: 'Skonfiguruj `multisite ingress-replication` pod `interface nve1` `member vni 10110` na `ALPHA-BGW-02` (preferując wdrożenie przez `MSD-EUROFORGE` w NDFC) i zweryfikuj Type-3 IMET oraz replikację BUM.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: aktywuje replikację Multi-Site ingress dla `L2VNI 10110` na `ALPHA-BGW-02`, zapewniając działanie BUM/ARP niezależnie od aktualnego DF.'
          },
          {
            id: 'ms344-a3',
            label: 'Rozciągnij multicast PIM ASM `239.1.1.110` z `FAB-ALPHA` przez `ISN-RS-01/02`.',
            feedback:
              'Niewspierane/kruche: DCI EuroForge wykorzystuje `multisite ingress-replication` w trasowanym ISN (`ASN 65099`) bez międzyośrodkowego PIM.'
          }
        ],
        preconditions: [
          'Zweryfikuj obecność `multisite ingress-replication` na `member vni 10110` na `BETA-BGW-01/02` i `GAMMA-BGW-01/02`.',
          'Sprawdź profil `Network` dla `VLAN 110` w `ND-CLUSTER-01` `MSD-EUROFORGE`, aby NDFC nie nadpisał poprawki.'
        ],
        riskWarning:
          'Dodanie `multisite ingress-replication` pod `member vni 10110` natychmiast zestawi tunele replikacji Type-3 IMET do zdalnych VIP-ów BGW.',
        preventionSummary:
          'Wdrażaj każdy rozciągnięty L2VNI w `MSD-EUROFORGE` jednolicie przez `Multi-Site Overlay` w NDFC zamiast ręcznych zmian CLI.'
      }
    }
  });

  // 345. Border Gateway: Missing next-hop-unchanged on ISN-RS-01 breaks EVPN VXLAN tunnel formation
  addSim({
    id: 'ms-sim-345',
    en: {
      title: 'After ISN-RS-01 Software Upgrade, All Remote BGW Routes Appear Valid Yet Every NVE Multi-Site Peer Drops',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Immediately following an NX-OS/EOS maintenance upgrade on `ISN-RS-01` (`ASN 65099`), `ALPHA-BGW-01`, `BETA-BGW-01`, and `GAMMA-BGW-01` maintain `Established` eBGP EVPN sessions, yet inter-site `TENANT-ERP` and `TENANT-OT-WMS` traffic drops 100% and `show nve peers` shows zero remote VIPs.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Lo100` `10.100.100.1`) <-> `ISN-RS-01` (`172.31.0.11`, `ASN 65099`) <-> `BETA-BGW-01` (`Lo100` `10.200.100.1`). `ISN-RS-02` is offline for staggered upgrade.',
        initialConstraints:
          'Do not downgrade `ISN-RS-01` before inspecting its live BGP EVPN route-reflector/server policy; restoration SLA is 15 minutes.'
      },
      stage2Probes: [
        {
          id: 'ms345-p1',
          label: 'Inspect `show bgp l2vpn evpn` next-hop attribute on `ALPHA-BGW-01` and `ISN-RS-01` neighbor template',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn 10.220.0.0/24\nISN-RS-01# show running-config router bgp 65099 | section address-family l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn 10.220.0.0/24\n' +
            '  172.31.0.11 from 172.31.0.11 (ISN-RS-01)   <-- Next-Hop rewritten to ISN-RS-01 instead of 10.200.100.1!\n' +
            'ISN-RS-01# show running-config router bgp 65099 | section address-family l2vpn evpn\n' +
            '  address-family l2vpn evpn\n' +
            '    retain route-target all\n' +
            '    ! missing next-hop-unchanged on eBGP EVPN peer-group!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ISN-RS-01` is an eBGP route server (`ASN 65099`) without `next-hop-unchanged` in `address-family l2vpn evpn`, so by standard eBGP rules it rewrote EVPN next-hops to its own IP `172.31.0.11`. BGWs try to build `nve1` VXLAN tunnels to `172.31.0.11` (which has no VTEP), dropping 100% of inter-site traffic.'
        },
        {
          id: 'ms345-p2',
          label: 'Check `show nve peers` on `ALPHA-BGW-01` and `BETA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show nve peers\n' +
            'nve1  172.31.0.11   Down/No-RMAC   CP  ! Trying to encapsulate VXLAN to ISN-RS-01!',
          analysis:
            'Confirms `ALPHA-BGW-01` fails to establish Multi-Site NVE peers because the rewritten next-hop `172.31.0.11` has no Router-MAC or NVE termination.'
        },
        {
          id: 'ms345-p3',
          label: 'Check `show ip route 10.200.100.1` on `ALPHA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show ip route 10.200.100.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.200.100.1/32, ubest/mbest: 1/0, via 172.31.1.2, bgp-65100',
          analysis:
            'Low-signal detour (+4 min MTTR): The IPv4 underlay route to `10.200.100.1/32` is completely fine; EVPN routes simply stopped pointing to it.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms345-h1',
          label: '`ISN-RS-01` lost `next-hop-unchanged` on its eBGP `l2vpn evpn` sessions during the upgrade, overwriting remote BGW Anycast VIPs (`10.100.100.1`/`10.200.100.1`) with its own IP `172.31.0.11`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp l2vpn evpn 10.220.0.0/24` shows next-hop `172.31.0.11` instead of `10.200.100.1`, and `ISN-RS-01` lacks `next-hop-unchanged`.'
        },
        {
          id: 'ms345-h2',
          label: '`ISN-RS-01` dropped `retain route-target all`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-01` still receives the `10.220.0.0/24` route from `ISN-RS-01`, proving `retain route-target all` is intact.'
        },
        {
          id: 'ms345-h3',
          label: '`ALPHA-BGW-01` and `BETA-BGW-01` lack `ebgp-multihop 5`.',
          isCorrect: false,
          feedback:
            'Disproved: eBGP EVPN sessions are `Established` and exchanging NLRI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms345-a1',
            label: 'Create an `interface nve1` dummy loopback on `ISN-RS-01` so it accepts VXLAN.',
            isSafe: false,
            feedback:
              'Architecturally broken: `ISN-RS-01` is an external control-plane route server, not a VTEP or BGW.'
          },
          {
            id: 'ms345-a2',
            label: 'Restore `next-hop-unchanged` (or `set ip next-hop unchanged` in outbound EVPN route-map) under `address-family l2vpn evpn` for all BGW neighbors on `ISN-RS-01`, soft-clear eBGP EVPN outbound, and confirm NVE peers restore to `10.100.100.1`/`10.200.100.1`/`10.230.100.1`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores true BGW-to-BGW VXLAN next-hop preservation across the eBGP ISN route server.'
          },
          {
            id: 'ms345-a3',
            label: 'Change `ISN-RS-01` BGP ASN to `65100` to turn sessions into iBGP.',
            isSafe: false,
            feedback:
              'Catastrophic: `DC-ALPHA` (`65100`), `DC-BETA` (`65200`), and `DR-GAMMA` (`65300`) use distinct ASNs; changing ISN to `65100` breaks eBGP architecture.'
          }
        ],
        preconditions: [
          'Verify `ISN-RS-02` golden config also includes `next-hop-unchanged` before bringing it back online.',
          'Use `clear bgp l2vpn evpn * soft out` rather than hard BGP reset to avoid tearing down TCP sessions.'
        ],
        riskWarning:
          'Applying `next-hop-unchanged` and soft-refreshing updates all EVPN Type-2/3/5 paths across all 3 sites within seconds.',
        fixCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  template peer BGW-EVPN\n' +
          '   address-family l2vpn evpn\n' +
          '    send-community extended\n' +
          '    next-hop-unchanged\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft out',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  template peer BGW-EVPN\n' +
          '   address-family l2vpn evpn\n' +
          '    no next-hop-unchanged\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show bgp l2vpn evpn 10.220.0.0/24\n' +
          '  10.200.100.1 from 172.31.0.11 (ISN-RS-01)\n' +
          'ALPHA-BGW-01# show nve peers\n' +
          'nve1  10.200.100.1   Up   CP   00:00:09  0022.bdf8.2001\n' +
          'nve1  10.230.100.1   Up   CP   00:00:09  0022.bdf8.3001',
        preventionSummary:
          'Validate `next-hop-unchanged`, `retain route-target all`, and `send-community extended` in post-upgrade `ISN-RS` automated diff checks before restoring production peering.'
      }
    },
    uk: {
      title: 'Після оновлення ПЗ ISN-RS-01 усі маршрути віддалених BGW валідні, але всі NVE Multi-Site піри падають',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після планового оновлення ОС на `ISN-RS-01` (`ASN 65099`) маршрутизатори `ALPHA-BGW-01`, `BETA-BGW-01` і `GAMMA-BGW-01` тримають сесії eBGP EVPN у стані `Established`, але 100% міжмайданчикового трафіку `TENANT-ERP` і `TENANT-OT-WMS` губиться, а `show nve peers` не показує жодного віддаленого VIP.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Lo100` `10.100.100.1`) <-> `ISN-RS-01` (`172.31.0.11`, `ASN 65099`) <-> `BETA-BGW-01` (`Lo100` `10.200.100.1`). `ISN-RS-02` перебуває в плановому офлайні.',
        initialConstraints:
          'Не відкочуйте ПЗ `ISN-RS-01` до перевірки його політик route-server BGP EVPN; SLA відновлення становить 15 хвилин.'
      },
      stage2Probes: [
        {
          id: 'ms345-p1',
          label: 'Перевірити атрибут next-hop у `show bgp l2vpn evpn` на `ALPHA-BGW-01` і шаблон сусіда на `ISN-RS-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ISN-RS-01` як eBGP route server (`ASN 65099`) втратив `next-hop-unchanged` в `address-family l2vpn evpn`, тому за правилами eBGP перезаписав next-hop маршрутів EVPN на власну адресу `172.31.0.11`, на якій немає VTEP.'
        },
        {
          id: 'ms345-p2',
          label: 'Перевірити `show nve peers` на `ALPHA-BGW-01` і `BETA-BGW-01`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-01` намагається побудувати тунель VXLAN до `172.31.0.11`, який не має Router-MAC або NVE.'
        },
        {
          id: 'ms345-p3',
          label: 'Перевірити `show ip route 10.200.100.1` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): маршрут underlay IPv4 до `10.200.100.1/32` присутній; маршрути EVPN просто перестали на нього посилатися.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms345-h1',
          label: '`ISN-RS-01` під час оновлення втратив `next-hop-unchanged` на сесіях eBGP `l2vpn evpn`, перезаписавши Anycast VIP віддалених BGW (`10.100.100.1`/`10.200.100.1`) на власний IP `172.31.0.11`.',
          feedback:
            'Підтверджено: `show bgp l2vpn evpn 10.220.0.0/24` показує next-hop `172.31.0.11` замість `10.200.100.1`, а в `ISN-RS-01` відсутнє `next-hop-unchanged`.'
        },
        {
          id: 'ms345-h2',
          label: '`ISN-RS-01` втратив `retain route-target all`.',
          feedback:
            'Спростовано: `ALPHA-BGW-01` усе ще отримує префікс `10.220.0.0/24` від `ISN-RS-01`.'
        },
        {
          id: 'ms345-h3',
          label: 'На `ALPHA-BGW-01` і `BETA-BGW-01` відсутній `ebgp-multihop 5`.',
          feedback:
            'Спростовано: сесії eBGP EVPN перебувають у стані `Established` та обмінюються NLRI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms345-a1',
            label: 'Створити фіктивний `interface nve1` на `ISN-RS-01`, щоб він приймав VXLAN.',
            feedback:
              'Архітектурно хибно: `ISN-RS-01` — зовнішній сервер маршрутів control plane, а не VTEP чи BGW.'
          },
          {
            id: 'ms345-a2',
            label: 'Відновити `next-hop-unchanged` під `address-family l2vpn evpn` для всіх BGW-сусідів на `ISN-RS-01`, виконати `soft out` оновлення eBGP EVPN і перевірити відновлення NVE-пірів до `10.100.100.1`/`10.200.100.1`/`10.230.100.1`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює збереження next-hop BGW-to-BGW на eBGP route server ISN.'
          },
          {
            id: 'ms345-a3',
            label: 'Змінити BGP ASN на `ISN-RS-01` на `65100`, щоб зробити сесії iBGP.',
            feedback:
              'Катастрофічно: `DC-ALPHA` (`65100`), `DC-BETA` (`65200`) і `DR-GAMMA` (`65300`) мають окремі ASN; зміна ISN на `65100` зруйнує архітектуру eBGP.'
          }
        ],
        preconditions: [
          'Переконайтеся, що еталонна конфігурація `ISN-RS-02` також містить `next-hop-unchanged` перед поверненням його в роботу.',
          'Використовуйте `clear bgp l2vpn evpn * soft out` замість жорсткого скидання TCP-сесій BGP.'
        ],
        riskWarning:
          'Застосування `next-hop-unchanged` і мʼяке оновлення миттєво перепишуть усі шляхи EVPN Type-2/3/5 між усіма трьома майданчиками.',
        preventionSummary:
          'Перевіряйте `next-hop-unchanged`, `retain route-target all` і `send-community extended` автоматичним diff-аудитом після оновлення `ISN-RS`.'
      }
    },
    pl: {
      title: 'Po aktualizacji ISN-RS-01 wszystkie trasy zdalnych BGW są poprawne, ale wszystkie sesje NVE Multi-Site padają',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zaraz po aktualizacji systemu na `ISN-RS-01` (`ASN 65099`) węzły `ALPHA-BGW-01`, `BETA-BGW-01` i `GAMMA-BGW-01` utrzymują sesje eBGP EVPN w stanie `Established`, ale 100% ruchu `TENANT-ERP` i `TENANT-OT-WMS` między lokalizacjami ginie, a `show nve peers` nie pokazuje żadnego zdalnego VIP-a.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Lo100` `10.100.100.1`) <-> `ISN-RS-01` (`172.31.0.11`, `ASN 65099`) <-> `BETA-BGW-01` (`Lo100` `10.200.100.1`). `ISN-RS-02` jest wyłączony do aktualizacji.',
        initialConstraints:
          'Nie rób downgrade `ISN-RS-01` przed sprawdzeniem polityk serwera tras BGP EVPN; SLA naprawy wynosi 15 minut.'
      },
      stage2Probes: [
        {
          id: 'ms345-p1',
          label: 'Sprawdź atrybut next-hop w `show bgp l2vpn evpn` na `ALPHA-BGW-01` oraz szablon sąsiada na `ISN-RS-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ISN-RS-01` jako serwer tras eBGP (`ASN 65099`) utracił `next-hop-unchanged` w `address-family l2vpn evpn`, więc zgodnie z regułami eBGP nadpisał next-hop tras EVPN własnym IP `172.31.0.11`, gdzie nie ma VTEP.'
        },
        {
          id: 'ms345-p2',
          label: 'Sprawdź `show nve peers` na `ALPHA-BGW-01` i `BETA-BGW-01`',
          analysis:
            'Potwierdza, że `ALPHA-BGW-01` próbuje zestawiać tunel VXLAN do `172.31.0.11`, który nie posiada Router-MAC ani NVE.'
        },
        {
          id: 'ms345-p3',
          label: 'Sprawdź `show ip route 10.200.100.1` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): trasa IPv4 underlay do `10.200.100.1/32` jest w porządku; trasy EVPN po prostu przestały na nią wskazywać.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms345-h1',
          label: '`ISN-RS-01` utracił `next-hop-unchanged` na sesjach eBGP `l2vpn evpn` podczas aktualizacji, nadpisując Anycast VIP-y BGW (`10.100.100.1`/`10.200.100.1`) własnym adresem `172.31.0.11`.',
          feedback:
            'Potwierdzone: `show bgp l2vpn evpn 10.220.0.0/24` pokazuje next-hop `172.31.0.11` zamiast `10.200.100.1`, a na `ISN-RS-01` brakuje `next-hop-unchanged`.'
        },
        {
          id: 'ms345-h2',
          label: '`ISN-RS-01` utracił `retain route-target all`.',
          feedback:
            'Obalone: `ALPHA-BGW-01` wciąż odbiera trasę `10.220.0.0/24` z `ISN-RS-01`.'
        },
        {
          id: 'ms345-h3',
          label: 'Na `ALPHA-BGW-01` i `BETA-BGW-01` brakuje `ebgp-multihop 5`.',
          feedback:
            'Obalone: sesje eBGP EVPN są w stanie `Established` i wymieniają NLRI.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms345-a1',
            label: 'Utwórz fikcyjny `interface nve1` na `ISN-RS-01`, aby przyjmował VXLAN.',
            feedback:
              'Błąd architektoniczny: `ISN-RS-01` to zewnętrzny serwer tras płaszczyzny sterowania, a nie VTEP czy BGW.'
          },
          {
            id: 'ms345-a2',
            label: 'Przywróć `next-hop-unchanged` pod `address-family l2vpn evpn` dla wszystkich sąsiadów BGW na `ISN-RS-01`, wykonaj `soft out` odświeżenia eBGP EVPN i potwierdź powrót sesji NVE do `10.100.100.1`/`10.200.100.1`/`10.230.100.1`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca zachowanie oryginalnych next-hopów BGW na serwerze tras eBGP w ISN.'
          },
          {
            id: 'ms345-a3',
            label: 'Zmień ASN BGP na `ISN-RS-01` na `65100`, aby zamienić sesje w iBGP.',
            feedback:
              'Katastrofalne: `DC-ALPHA` (`65100`), `DC-BETA` (`65200`) i `DR-GAMMA` (`65300`) mają odrębne ASN; zmiana ISN na `65100` rozbije architekturę eBGP.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że docelowa konfiguracja `ISN-RS-02` również zawiera `next-hop-unchanged` przed ponownym włączeniem.',
          'Użyj `clear bgp l2vpn evpn * soft out` zamiast twardego resetu sesji TCP BGP.'
        ],
        riskWarning:
          'Włączenie `next-hop-unchanged` i miękkie odświeżenie natychmiast zaktualizuje wszystkie ścieżki EVPN Type-2/3/5 między wszystkimi 3 lokalizacjami.',
        preventionSummary:
          'Weryfikuj `next-hop-unchanged`, `retain route-target all` i `send-community extended` w automatycznym audycie diff po każdej aktualizacji `ISN-RS`.'
      }
    }
  });

  // 346. EVPN Multi-Site Control-Plane: Missing retain route-target all on ISN-RS-02
  addSim({
    id: 'ms-sim-346',
    en: {
      title: 'Switching Inter-Site Control Plane to ISN-RS-02 Leaves Every BGW With Zero Remote EVPN Routes',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During planned maintenance on `ISN-RS-01`, operators shifted EVPN peering reliance onto `ISN-RS-02` (`172.31.0.12`). All BGWs show `Established` eBGP `l2vpn evpn` sessions to `ISN-RS-02` with 0 prefixes received, causing an inter-site routing blackout for `TENANT-ERP` and `TENANT-OT-WMS`.',
        reportedTopology:
          '`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02` <-> `ISN-RS-02` (`ASN 65099`, `172.31.0.12`, no local tenant VRFs).',
        initialConstraints:
          'Do not instantiate tenant VRFs (`TENANT-ERP`/`TENANT-OT-WMS`) on `ISN-RS-02`; the ISN must remain tenant-agnostic.'
      },
      stage2Probes: [
        {
          id: 'ms346-p1',
          label: 'Inspect `show bgp l2vpn evpn summary` and `address-family l2vpn evpn` config on `ISN-RS-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ISN-RS-02# show bgp l2vpn evpn summary\nISN-RS-02# show running-config router bgp 65099 | section l2vpn evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ISN-RS-02# show bgp l2vpn evpn summary\n' +
            'Neighbor       AS    State/PfxRcd\n' +
            '10.100.0.201   65100        0\n' +
            '10.200.0.201   65200        0\n' +
            'ISN-RS-02# show running-config router bgp 65099 | section l2vpn evpn\n' +
            '  address-family l2vpn evpn\n' +
            '    ! missing retain route-target all!',
          analysis:
            'High-signal isolation (+2 min MTTR): Because `ISN-RS-02` has no local VRFs importing `65000:50100`/`65000:50200`/`65000:50900` and lacks `retain route-target all` under `address-family l2vpn evpn`, BGP Automatic Route Target Filtering silently discards every incoming EVPN NLRI from all BGWs.'
        },
        {
          id: 'ms346-p2',
          label: 'Verify `ALPHA-BGW-01` advertised EVPN routes toward `ISN-RS-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp l2vpn evpn neighbors 172.31.0.12 advertised-routes | head 10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.12 advertised-routes\n' +
            'Total number of paths: 184 (all Type-2, Type-3, Type-5 paths sent cleanly)',
          analysis:
            'Confirms `ALPHA-BGW-01` transmits all 184 EVPN paths, proving `ISN-RS-02` is dropping them on ingress due to missing `retain route-target all`.'
        },
        {
          id: 'ms346-p3',
          label: 'Inspect `route-target` settings in `vrf context TENANT-ERP` on `ALPHA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show running-config vrf context TENANT-ERP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'route-target both 65000:50100 evpn',
          analysis:
            'Low-signal detour (+5 min MTTR): BGW VRF route-targets are unchanged and valid; `ISN-RS-02` discards routes before ever reflecting them.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms346-h1',
          label: '`ISN-RS-02` lacks `retain route-target all` under `address-family l2vpn evpn`, causing BGP to discard all incoming EVPN routes because `ISN-RS-02` has no local tenant VRFs configured.',
          isCorrect: true,
          feedback:
            'Confirmed: `ALPHA-BGW-01` sends 184 EVPN paths, `ISN-RS-02` shows `PfxRcd: 0`, and `retain route-target all` is missing from `ISN-RS-02`.'
        },
        {
          id: 'ms346-h2',
          label: '`ISN-RS-02` lacks `route-reflector-client` on its eBGP sessions.',
          isCorrect: false,
          feedback:
            'Disproved: `route-reflector-client` applies to iBGP; `ISN-RS-02` runs eBGP (`ASN 65099`) toward site ASNs (`65100`, `65200`, `65300`) and requires `retain route-target all`.'
        },
        {
          id: 'ms346-h3',
          label: '`ALPHA-BGW-01` blocked outbound EVPN updates with an AS-path filter.',
          isCorrect: false,
          feedback:
            'Disproved: `advertised-routes` on `ALPHA-BGW-01` confirms 184 paths are transmitted to `172.31.0.12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms346-a1',
            label: 'Create `TENANT-ERP`, `TENANT-OT-WMS`, and `TENANT-SHARED` VRFs locally on `ISN-RS-02`.',
            isSafe: false,
            feedback:
              'Violates constraint and scales poorly: ISN route servers must remain tenant-agnostic without per-tenant VRF state.'
          },
          {
            id: 'ms346-a2',
            label: 'Configure `retain route-target all` under `router bgp 65099` -> `address-family l2vpn evpn` on `ISN-RS-02`, issue `clear bgp l2vpn evpn * soft in`, and verify all BGWs relearn remote EVPN paths.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: instructs `ISN-RS-02` to accept and reflect all EVPN NLRIs across sites without creating any tenant VRFs on the ISN.'
          },
          {
            id: 'ms346-a3',
            label: 'Enable `allowas-in` on `ISN-RS-02`.',
            isSafe: false,
            feedback:
              'Irrelevant: `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` use unique ASNs (`65100`, `65200`, `65300`); `PfxRcd: 0` is caused by RT filtering, not AS-path loop prevention.'
          }
        ],
        preconditions: [
          'Verify `next-hop-unchanged` and `send-community extended` are also present on `ISN-RS-02` BGW peer templates.',
          'Confirm `ISN-RS-01` and `ISN-RS-02` configs match before returning `ISN-RS-01` to maintenance.'
        ],
        riskWarning:
          'Issuing `clear bgp l2vpn evpn * soft in` triggers Route-Refresh across all 6 BGWs simultaneously; CPU will spike briefly for 1–2 seconds while relearning ~200–1000 paths.',
        fixCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  address-family l2vpn evpn\n' +
          '   retain route-target all\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  address-family l2vpn evpn\n' +
          '   no retain route-target all\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ISN-RS-02# show bgp l2vpn evpn summary\n' +
          'Neighbor       AS    State/PfxRcd\n' +
          '10.100.0.201   65100      184\n' +
          '10.200.0.201   65200      162\n' +
          '10.230.0.201   65300       48',
        preventionSummary:
          'Include a golden `ISN-RS-01/02` config-parity assertion (`retain route-target all`, `next-hop-unchanged`, `send-community extended`) before draining either route server.'
      }
    },
    uk: {
      title: 'Перемикання control plane на ISN-RS-02 залишає кожен BGW із нулем віддалених маршрутів EVPN',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час планового обслуговування `ISN-RS-01` оператори перевели піринг EVPN на `ISN-RS-02` (`172.31.0.12`). Усі BGW показують стан `Established` для сесій eBGP `l2vpn evpn` до `ISN-RS-02`, але отримують 0 префіксів, що паралізує міжмайданчикову маршрутизацію `TENANT-ERP` і `TENANT-OT-WMS`.',
        reportedTopology:
          '`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02` <-> `ISN-RS-02` (`ASN 65099`, `172.31.0.12`, без локальних VRF тенантів).',
        initialConstraints:
          'Не створюйте VRF тенантів (`TENANT-ERP`/`TENANT-OT-WMS`) на `ISN-RS-02`; ISN повинен залишатися прозорим для тенантів.'
      },
      stage2Probes: [
        {
          id: 'ms346-p1',
          label: 'Перевірити `show bgp l2vpn evpn summary` і секцію `address-family l2vpn evpn` на `ISN-RS-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): оскільки `ISN-RS-02` не має локальних VRF з імпортом `65000:50100`/`50200`/`50900` і не має `retain route-target all` у `address-family l2vpn evpn`, фільтрація Route Target тихо відкидає всі вхідні EVPN NLRI.'
        },
        {
          id: 'ms346-p2',
          label: 'Перевірити анонсовані маршрути EVPN від `ALPHA-BGW-01` до `ISN-RS-02`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-01` надсилає всі 184 шляхи EVPN, отже `ISN-RS-02` відкидає їх на вході через відсутній `retain route-target all`.'
        },
        {
          id: 'ms346-p3',
          label: 'Перевірити налаштування `route-target` у `vrf context TENANT-ERP` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): route-target у VRF на BGW правильні; `ISN-RS-02` відсіює маршрути ще до їхнього поширення.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms346-h1',
          label: 'На `ISN-RS-02` відсутній `retain route-target all` у `address-family l2vpn evpn`, тому BGP відкидає всі вхідні маршрути EVPN за відсутності локальних VRF тенантів.',
          feedback:
            'Підтверджено: `ALPHA-BGW-01` надсилає 184 шляхи EVPN, на `ISN-RS-02` `PfxRcd: 0`, і команда `retain route-target all` відсутня.'
        },
        {
          id: 'ms346-h2',
          label: 'На `ISN-RS-02` відсутнє `route-reflector-client` на сесіях eBGP.',
          feedback:
            'Спростовано: `route-reflector-client` стосується iBGP; `ISN-RS-02` працює по eBGP (`ASN 65099`) і потребує `retain route-target all`.'
        },
        {
          id: 'ms346-h3',
          label: '`ALPHA-BGW-01` заблокував вихідні оновлення EVPN фільтром AS-path.',
          feedback:
            'Спростовано: `advertised-routes` на `ALPHA-BGW-01` підтверджує передачу 184 шляхів на `172.31.0.12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms346-a1',
            label: 'Локально створити VRF `TENANT-ERP`, `TENANT-OT-WMS` та `TENANT-SHARED` на `ISN-RS-02`.',
            feedback:
              'Порушує обмеження і погано масштабується: сервери маршрутів ISN не повинні зберігати VRF кожного тенанта.'
          },
          {
            id: 'ms346-a2',
            label: 'Налаштувати `retain route-target all` у `router bgp 65099` -> `address-family l2vpn evpn` на `ISN-RS-02`, виконати `clear bgp l2vpn evpn * soft in` і переконатися в отриманні всіх шляхів.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє `ISN-RS-02` приймати та передавати всі EVPN NLRI між майданчиками без створення VRF тенантів.'
          },
          {
            id: 'ms346-a3',
            label: 'Увімкнути `allowas-in` на `ISN-RS-02`.',
            feedback:
              'Недоречно: `DC-ALPHA` (`65100`), `DC-BETA` (`65200`) і `DR-GAMMA` (`65300`) мають різні ASN; `PfxRcd: 0` спричинений фільтрацією RT.'
          }
        ],
        preconditions: [
          'Перевірте наявність `next-hop-unchanged` і `send-community extended` у шаблонах пірів BGW на `ISN-RS-02`.',
          'Переконайтеся в ідентичності конфігурацій `ISN-RS-01` та `ISN-RS-02` перед виведенням `ISN-RS-01` у сервіс.'
        ],
        riskWarning:
          'Команда `clear bgp l2vpn evpn * soft in` запустить Route-Refresh одночасно на всіх 6 BGW; CPU короткочасно зросте на 1–2 секунди під час перенавчання маршрутів.',
        preventionSummary:
          'Включіть автоматичну перевірку паритету `ISN-RS-01/02` (`retain route-target all`, `next-hop-unchanged`, `send-community extended`) до чеклиста перед виведенням будь-якого route server.'
      }
    },
    pl: {
      title: 'Przełączenie płaszczyzny sterowania na ISN-RS-02 pozostawia każdy BGW bez zdalnych tras EVPN',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas planowanych prac na `ISN-RS-01` operatorzy przełączyli zależność EVPN na `ISN-RS-02` (`172.31.0.12`). Wszystkie BGW utrzymują sesje eBGP `l2vpn evpn` w stanie `Established` z `ISN-RS-02`, lecz odbierają 0 prefiksów, paraliżując routing między lokalizacjami dla `TENANT-ERP` i `TENANT-OT-WMS`.',
        reportedTopology:
          '`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02` <-> `ISN-RS-02` (`ASN 65099`, `172.31.0.12`, brak lokalnych VRF najemców).',
        initialConstraints:
          'Nie twórz VRF najemców (`TENANT-ERP`/`TENANT-OT-WMS`) na `ISN-RS-02`; ISN musi pozostać niezależny od najemców.'
      },
      stage2Probes: [
        {
          id: 'ms346-p1',
          label: 'Sprawdź `show bgp l2vpn evpn summary` i sekcję `address-family l2vpn evpn` na `ISN-RS-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): ponieważ `ISN-RS-02` nie ma lokalnych VRF importujących `65000:50100`/`50200`/`50900` ani `retain route-target all` w `address-family l2vpn evpn`, automatyczne filtrowanie Route Target cicho odrzuca wszystkie przychodzące EVPN NLRI.'
        },
        {
          id: 'ms346-p2',
          label: 'Zweryfikuj trasy EVPN rozgłaszane przez `ALPHA-BGW-01` do `ISN-RS-02`',
          analysis:
            'Potwierdza, że `ALPHA-BGW-01` wysyła wszystkie 184 ścieżki EVPN, czyli `ISN-RS-02` odrzuca je na wejściu przez brak `retain route-target all`.'
        },
        {
          id: 'ms346-p3',
          label: 'Sprawdź `route-target` w `vrf context TENANT-ERP` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): route-targety VRF na BGW są poprawne; `ISN-RS-02` odrzuca trasy przed ich rozesłaniem.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms346-h1',
          label: 'Na `ISN-RS-02` brakuje `retain route-target all` w `address-family l2vpn evpn`, przez co BGP odrzuca wszystkie przychodzące trasy EVPN z powodu braku lokalnych VRF najemców.',
          feedback:
            'Potwierdzone: `ALPHA-BGW-01` wysyła 184 ścieżki EVPN, `ISN-RS-02` pokazuje `PfxRcd: 0`, a brakuje `retain route-target all`.'
        },
        {
          id: 'ms346-h2',
          label: 'Na `ISN-RS-02` brakuje `route-reflector-client` na sesjach eBGP.',
          feedback:
            'Obalone: `route-reflector-client` dotyczy iBGP; `ISN-RS-02` działa w eBGP (`ASN 65099`) i wymaga `retain route-target all`.'
        },
        {
          id: 'ms346-h3',
          label: '`ALPHA-BGW-01` zablokował wychodzące aktualizacje EVPN filtrem AS-path.',
          feedback:
            'Obalone: `advertised-routes` na `ALPHA-BGW-01` potwierdza wysłanie 184 ścieżek do `172.31.0.12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms346-a1',
            label: 'Utwórz lokalnie VRF-y `TENANT-ERP`, `TENANT-OT-WMS` i `TENANT-SHARED` na `ISN-RS-02`.',
            feedback:
              'Narusza ograniczenie i źle się skaluje: serwery tras ISN nie powinny utrzymywać stanu VRF najemców.'
          },
          {
            id: 'ms346-a2',
            label: 'Skonfiguruj `retain route-target all` pod `router bgp 65099` -> `address-family l2vpn evpn` na `ISN-RS-02`, wykonaj `clear bgp l2vpn evpn * soft in` i potwierdź odzyskanie ścieżek na wszystkich BGW.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: nakazuje `ISN-RS-02` przyjmować i przekazywać wszystkie EVPN NLRI bez tworzenia VRF najemców na ISN.'
          },
          {
            id: 'ms346-a3',
            label: 'Włącz `allowas-in` na `ISN-RS-02`.',
            feedback:
              'Bezcelowe: `DC-ALPHA` (`65100`), `DC-BETA` (`65200`) i `DR-GAMMA` (`65300`) mają unikatowe ASN; `PfxRcd: 0` wynika z filtrowania RT.'
          }
        ],
        preconditions: [
          'Zweryfikuj obecność `next-hop-unchanged` oraz `send-community extended` w szablonach BGW na `ISN-RS-02`.',
          'Potwierdź zgodność konfiguracji `ISN-RS-01` i `ISN-RS-02` przed wyłączeniem `ISN-RS-01` do prac.'
        ],
        riskWarning:
          'Polecenie `clear bgp l2vpn evpn * soft in` uruchomi Route-Refresh równocześnie na wszystkich 6 BGW; CPU wzrośnie na 1–2 sekundy podczas ponownej nauki tras.',
        preventionSummary:
          'Dodaj automatyczną weryfikację spójności `ISN-RS-01/02` (`retain route-target all`, `next-hop-unchanged`, `send-community extended`) przed wycofaniem któregokolwiek serwera tras.'
      }
    }
  });

  // 347. EVPN Multi-Site Control-Plane: Missing rewrite-evpn-rt-asn / manual RT mismatch on GAMMA-BGW
  addSim({
    id: 'ms-sim-347',
    en: {
      title: 'DR-GAMMA Receives DC-ALPHA Routes in BGP Table Yet Zero Prefixes Install in TENANT-ERP VRF',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'During pre-cutover validation in `DR-GAMMA`, `GAMMA-BGW-01` has `Established` eBGP EVPN sessions to `ISN-RS-01` and shows remote `TENANT-ERP` prefixes in `show bgp l2vpn evpn`, yet `show ip route vrf TENANT-ERP` on `GAMMA-BGW-01` and `GAMMA-LEAF-301` contains zero remote subnets.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`, `TENANT-ERP` `L3VNI 50100`) <-> `ISN-RS-01` (`ASN 65099`) <-> `GAMMA-BGW-01` (`ASN 65300`, `TENANT-ERP` `L3VNI 50100`) -> `GAMMA-LEAF-301`.',
        initialConstraints:
          'Do not change site BGP ASNs (`65100` / `65200` / `65300`); ensure `DR-GAMMA` conforms to the unified EuroForge RT policy.'
      },
      stage2Probes: [
        {
          id: 'ms347-p1',
          label: 'Inspect extended-community RTs on received `10.111.0.0/24` EVPN route and `vrf context TENANT-ERP` on `GAMMA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'GAMMA-BGW-01# show bgp l2vpn evpn 10.111.0.0/24\nGAMMA-BGW-01# show running-config vrf context TENANT-ERP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-BGW-01# show bgp l2vpn evpn 10.111.0.0/24\n' +
            '  Extended Community: RT:65000:50100 ENCAP:8 Router MAC:0022.bdf8.1001\n' +
            '  (Not imported into any local VRF)\n' +
            'GAMMA-BGW-01# show running-config vrf context TENANT-ERP\n' +
            '  vrf context TENANT-ERP\n' +
            '    vni 50100\n' +
            '    address-family ipv4 unicast\n' +
            '      route-target both auto evpn   <-- Evaluates to RT:65300:50100 instead of RT:65000:50100!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-01` and `BETA-BGW-01` export unified `RT:65000:50100`, whereas `GAMMA-BGW-01` (and `GAMMA-LEAF-301`) was configured with `route-target both auto evpn`, which derives `65300:50100` (`ASN 65300`) without `rewrite-evpn-rt-asn` or explicit `65000:50100` RT—causing VRF import to reject every remote route.'
        },
        {
          id: 'ms347-p2',
          label: 'Verify `show ip route 10.100.100.1` and `show nve peers` on `GAMMA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route 10.100.100.1\nshow nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.100.100.1/32, ubest/mbest: 2/0\n' +
            'nve1  10.100.100.1  Up  CP',
          analysis:
            'Confirms underlay and NVE tunnel reachability to `DC-ALPHA` VIP are healthy; the block is strictly RT mismatch during VRF import.'
        },
        {
          id: 'ms347-p3',
          label: 'Inspect `interface nve1` `member vni 50100 associate-vrf` on `GAMMA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show running-config interface nve1 | section 50100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'member vni 50100 associate-vrf',
          analysis:
            'Low-signal detour (+4 min MTTR): L3VNI 50100 is bound to `nve1`, but BGP never imports the prefixes into `vrf TENANT-ERP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms347-h1',
          label: '`DR-GAMMA` uses `route-target both auto evpn` (deriving `65300:50100`) instead of the unified `MSD-EUROFORGE` `route-target both 65000:50100 evpn`, so `RT:65000:50100` routes from `DC-ALPHA`/`DC-BETA` fail VRF import.',
          isCorrect: true,
          feedback:
            'Confirmed: Received routes carry `RT:65000:50100`, while `GAMMA-BGW-01` `vrf TENANT-ERP` is configured with `route-target both auto evpn` (`65300:50100`).'
        },
        {
          id: 'ms347-h2',
          label: '`GAMMA-BGW-01` is missing `rewrite-evpn-rt-asn` on `ISN-RS-01`, which would have translated `65000` into `65300`.',
          isCorrect: false,
          feedback:
            'Disproved: `rewrite-evpn-rt-asn` rewrites a neighbor’s *peer ASN* (`65100` -> `65300`), not the unified virtual ASN `65000:50100`.'
        },
        {
          id: 'ms347-h3',
          label: '`GAMMA-LEAF-301` needs `rd auto` changed to `10.100.100.1:50100`.',
          isCorrect: false,
          feedback:
            'Disproved: RD only provides uniqueness in BGP; VRF import/export decisions depend exclusively on Route Targets.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms347-a1',
            label: 'Change `DC-ALPHA` and `DC-BETA` `TENANT-ERP` VRFs to `route-target import 65300:50100 evpn`.',
            isSafe: false,
            feedback:
              'Fragile workaround: breaks the unified `65000:<L3VNI>` Multi-Site standard and forces per-site RT sprawl across all leaves.'
          },
          {
            id: 'ms347-a2',
            label: 'Update `vrf context TENANT-ERP` across `GAMMA-BGW-01/02` and `GAMMA-LEAF-301/302` (via `MSD-EUROFORGE` NDFC template) to `route-target both 65000:50100 evpn` (and remove `auto` mismatch), then verify VRF RIB installation.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `DR-GAMMA` to EuroForge’s unified Multi-Site Route Target `65000:50100` across all sites.'
          },
          {
            id: 'ms347-a3',
            label: 'Enable `retain route-target all` on `GAMMA-LEAF-301`.',
            isSafe: false,
            feedback:
              'Ineffective: `retain route-target all` keeps routes in the BGP EVPN table, not in the tenant VRF RIB (`show ip route vrf TENANT-ERP`).'
          }
        ],
        preconditions: [
          'Audit `TENANT-OT-WMS` (`65000:50200`) and `TENANT-SHARED` (`65000:50900`) on `DR-GAMMA` leaves/BGWs for the same `auto` RT mistake.',
          'Keep `route-target import 65300:50100 evpn` temporarily only if any intra-GAMMA legacy routes still carry `65300:50100` during the cutover.'
        ],
        riskWarning:
          'Removing `route-target both auto evpn` changes the exported RT on `DR-GAMMA` immediately; ensure `GAMMA-BGW` and `GAMMA-LEAF` switches update together.',
        fixCommands:
          'configure terminal\n' +
          ' vrf context TENANT-ERP\n' +
          '  address-family ipv4 unicast\n' +
          '   no route-target both auto evpn\n' +
          '   route-target both 65000:50100 evpn\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf context TENANT-ERP\n' +
          '  address-family ipv4 unicast\n' +
          '   no route-target both 65000:50100 evpn\n' +
          '   route-target both auto evpn\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'GAMMA-BGW-01# show ip route vrf TENANT-ERP 10.111.0.0/24\n' +
          '10.111.0.0/24, ubest/mbest: 2/0\n' +
          '    *via 10.100.100.1%default, [20/0], 00:00:08, bgp-65300, external, tag 65099 (evpn) segid: 50100',
        preventionSummary:
          'Standardize explicit Multi-Site RTs (`65000:<VNI>`) across `MSD-EUROFORGE` overlay templates rather than `auto` ASN-derived RTs when sites use distinct eBGP ASNs.'
      }
    },
    uk: {
      title: 'DR-GAMMA отримує маршрути DC-ALPHA у таблиці BGP, але нуль префіксів встановлюється у VRF TENANT-ERP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час перевірки перед перемиканням у `DR-GAMMA` маршрутизатор `GAMMA-BGW-01` має сесію eBGP EVPN `Established` з `ISN-RS-01` і бачить префікси `TENANT-ERP` у `show bgp l2vpn evpn`, проте `show ip route vrf TENANT-ERP` на `GAMMA-BGW-01` і `GAMMA-LEAF-301` містить нуль віддалених підмереж.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`, `TENANT-ERP` `L3VNI 50100`) <-> `ISN-RS-01` (`ASN 65099`) <-> `GAMMA-BGW-01` (`ASN 65300`, `TENANT-ERP` `L3VNI 50100`) -> `GAMMA-LEAF-301`.',
        initialConstraints:
          'Не змінюйте BGP ASN майданчиків (`65100` / `65200` / `65300`); приведіть `DR-GAMMA` до єдиної політики RT EuroForge.'
      },
      stage2Probes: [
        {
          id: 'ms347-p1',
          label: 'Перевірити RT у extended-community отриманого маршруту `10.111.0.0/24` та `vrf context TENANT-ERP` на `GAMMA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-BGW-01` і `BETA-BGW-01` експортують єдиний `RT:65000:50100`, тоді як на `GAMMA-BGW-01` (і `GAMMA-LEAF-301`) налаштовано `route-target both auto evpn`, що генерує `65300:50100` (`ASN 65300`) і відхиляє імпорт віддалених маршрутів.'
        },
        {
          id: 'ms347-p2',
          label: 'Перевірити `show ip route 10.100.100.1` та `show nve peers` на `GAMMA-BGW-01`',
          analysis:
            'Підтверджує справність underlay і тунелю NVE до VIP `DC-ALPHA`; блокування відбувається саме через розбіжність RT при імпорті у VRF.'
        },
        {
          id: 'ms347-p3',
          label: 'Перевірити `member vni 50100 associate-vrf` під `interface nve1` на `GAMMA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): L3VNI 50100 привʼязаний до `nve1`, але BGP не імпортує префікси у `vrf TENANT-ERP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms347-h1',
          label: '`DR-GAMMA` використовує `route-target both auto evpn` (`65300:50100`) замість єдиного `MSD-EUROFORGE` `route-target both 65000:50100 evpn`, тому маршрути `RT:65000:50100` не проходять імпорт у VRF.',
          feedback:
            'Підтверджено: отримані маршрути несуть `RT:65000:50100`, а на `GAMMA-BGW-01` у `vrf TENANT-ERP` стоїть `route-target both auto evpn` (`65300:50100`).'
        },
        {
          id: 'ms347-h2',
          label: 'На `GAMMA-BGW-01` бракує `rewrite-evpn-rt-asn` на `ISN-RS-01` для перекладу `65000` у `65300`.',
          feedback:
            'Спростовано: `rewrite-evpn-rt-asn` переписує *peer ASN* сусіда (`65100` -> `65300`), а не єдиний віртуальний ASN `65000:50100`.'
        },
        {
          id: 'ms347-h3',
          label: 'На `GAMMA-LEAF-301` потрібно змінити `rd auto` на `10.100.100.1:50100`.',
          feedback:
            'Спростовано: RD забезпечує лише унікальність префікса в BGP; імпорт у VRF керується виключно Route Targets.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms347-a1',
            label: 'Додати `route-target import 65300:50100 evpn` у VRF `TENANT-ERP` на `DC-ALPHA` та `DC-BETA`.',
            feedback:
              'Крихкий обхідний шлях: ламає єдиний стандарт `65000:<L3VNI>` і створює хаос із помайданчиковими RT.'
          },
          {
            id: 'ms347-a2',
            label: 'Оновити `vrf context TENANT-ERP` на `GAMMA-BGW-01/02` і `GAMMA-LEAF-301/302` (через шаблон NDFC `MSD-EUROFORGE`) на `route-target both 65000:50100 evpn` і перевірити інсталяцію маршрутів у VRF RIB.',
            feedback:
              'Затверджене детерміноване виправлення: приводить `DR-GAMMA` до єдиного міжмайданчикового Route Target `65000:50100`.'
          },
          {
            id: 'ms347-a3',
            label: 'Увімкнути `retain route-target all` на `GAMMA-LEAF-301`.',
            feedback:
              'Неефективно: `retain route-target all` зберігає маршрути в таблиці BGP EVPN, а не у VRF RIB (`show ip route vrf TENANT-ERP`).'
          }
        ],
        preconditions: [
          'Перевірте `TENANT-OT-WMS` (`65000:50200`) і `TENANT-SHARED` (`65000:50900`) на комутаторах `DR-GAMMA` на аналогічну помилку `auto` RT.',
          'Тимчасово залишайте `import 65300:50100` лише на час міграції, якщо в `DR-GAMMA` ще є локальні маршрути зі старим RT.'
        ],
        riskWarning:
          'Видалення `route-target both auto evpn` негайно змінить експортований RT у `DR-GAMMA`; оновіть `GAMMA-BGW` і `GAMMA-LEAF` узгоджено.',
        preventionSummary:
          'Стандартизуйте явні Multi-Site RT (`65000:<VNI>`) у шаблонах `MSD-EUROFORGE` замість `auto` RT на базі ASN при різних eBGP ASN майданчиків.'
      }
    },
    pl: {
      title: 'DR-GAMMA odbiera trasy DC-ALPHA w tabeli BGP, ale zero prefiksów trafia do VRF TENANT-ERP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas walidacji przed przełączeniem w `DR-GAMMA` węzeł `GAMMA-BGW-01` ma sesję eBGP EVPN `Established` z `ISN-RS-01` i widzi prefiksy `TENANT-ERP` w `show bgp l2vpn evpn`, jednak `show ip route vrf TENANT-ERP` na `GAMMA-BGW-01` i `GAMMA-LEAF-301` zawiera zero zdalnych podsieci.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`, `TENANT-ERP` `L3VNI 50100`) <-> `ISN-RS-01` (`ASN 65099`) <-> `GAMMA-BGW-01` (`ASN 65300`, `TENANT-ERP` `L3VNI 50100`) -> `GAMMA-LEAF-301`.',
        initialConstraints:
          'Nie zmieniaj ASN BGP lokalizacji (`65100` / `65200` / `65300`); dopasuj `DR-GAMMA` do jednolitej polityki RT EuroForge.'
      },
      stage2Probes: [
        {
          id: 'ms347-p1',
          label: 'Sprawdź RT w extended-community odebranej trasy `10.111.0.0/24` oraz `vrf context TENANT-ERP` na `GAMMA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-BGW-01` i `BETA-BGW-01` eksportują wspólny `RT:65000:50100`, natomiast `GAMMA-BGW-01` (i `GAMMA-LEAF-301`) ma `route-target both auto evpn`, co daje `65300:50100` (`ASN 65300`) i blokuje import zdalnych tras.'
        },
        {
          id: 'ms347-p2',
          label: 'Zweryfikuj `show ip route 10.100.100.1` i `show nve peers` na `GAMMA-BGW-01`',
          analysis:
            'Potwierdza poprawność underlay i tunelu NVE do VIP `DC-ALPHA`; blokada wynika wyłącznie z niezgodności RT podczas importu VRF.'
        },
        {
          id: 'ms347-p3',
          label: 'Sprawdź `member vni 50100 associate-vrf` pod `interface nve1` na `GAMMA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): L3VNI 50100 jest powiązany z `nve1`, ale BGP nie importuje prefiksów do `vrf TENANT-ERP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms347-h1',
          label: '`DR-GAMMA` używa `route-target both auto evpn` (`65300:50100`) zamiast jednolitego `MSD-EUROFORGE` `route-target both 65000:50100 evpn`, przez co trasy `RT:65000:50100` nie przechodzą importu VRF.',
          feedback:
            'Potwierdzone: odebrane trasy niosą `RT:65000:50100`, podczas gdy `GAMMA-BGW-01` w `vrf TENANT-ERP` ma `route-target both auto evpn` (`65300:50100`).'
        },
        {
          id: 'ms347-h2',
          label: 'Na `GAMMA-BGW-01` brakuje `rewrite-evpn-rt-asn` na `ISN-RS-01` do tłumaczenia `65000` na `65300`.',
          feedback:
            'Obalone: `rewrite-evpn-rt-asn` przepisuje *peer ASN* sąsiada (`65100` -> `65300`), a nie wspólny wirtualny ASN `65000:50100`.'
        },
        {
          id: 'ms347-h3',
          label: 'Na `GAMMA-LEAF-301` trzeba zmienić `rd auto` na `10.100.100.1:50100`.',
          feedback:
            'Obalone: RD zapewnia tylko unikalność w BGP; o imporcie do VRF decydują wyłącznie Route Targety.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms347-a1',
            label: 'Dodaj `route-target import 65300:50100 evpn` w VRF `TENANT-ERP` w `DC-ALPHA` i `DC-BETA`.',
            feedback:
              'Kruche obejście: łamie jednolity standard `65000:<L3VNI>` i powoduje rozrost reguł per lokalizacja.'
          },
          {
            id: 'ms347-a2',
            label: 'Zaktualizuj `vrf context TENANT-ERP` na `GAMMA-BGW-01/02` i `GAMMA-LEAF-301/302` (przez szablon NDFC `MSD-EUROFORGE`) na `route-target both 65000:50100 evpn` i zweryfikuj instalację w RIB VRF.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyrównuje `DR-GAMMA` do wspólnego Multi-Site Route Target `65000:50100` we wszystkich lokalizacjach.'
          },
          {
            id: 'ms347-a3',
            label: 'Włącz `retain route-target all` na `GAMMA-LEAF-301`.',
            feedback:
              'Nieskuteczne: `retain route-target all` utrzymuje trasy w tabeli BGP EVPN, a nie w VRF RIB (`show ip route vrf TENANT-ERP`).'
          }
        ],
        preconditions: [
          'Sprawdź `TENANT-OT-WMS` (`65000:50200`) i `TENANT-SHARED` (`65000:50900`) w `DR-GAMMA` pod kątem tego samego błędu `auto` RT.',
          'Zachowaj `import 65300:50100` tylko tymczasowo podczas przełączenia, jeśli lokalne trasy w `DR-GAMMA` używają jeszcze starego RT.'
        ],
        riskWarning:
          'Usunięcie `route-target both auto evpn` natychmiast zmienia eksportowany RT w `DR-GAMMA`; zaktualizuj jednocześnie `GAMMA-BGW` i `GAMMA-LEAF`.',
        preventionSummary:
          'Wymuś jawne Multi-Site RT (`65000:<VNI>`) w szablonach `MSD-EUROFORGE` zamiast `auto` RT przy różnych ASN eBGP w lokalizacjach.'
      }
    }
  });

  // 348. EVPN Multi-Site Control-Plane: Missing ebgp-multihop / update-source loopback0 keeps BGP Idle/Active
  addSim({
    id: 'ms-sim-348',
    en: {
      title: 'New Peering Session Between BETA-BGW-01 and ISN-RS-02 Never Leaves Active State Despite Clean Ping',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After provisioning a redundant loopback-to-loopback eBGP EVPN session from `BETA-BGW-01` (`Lo0` `10.200.0.201`) to `ISN-RS-02` (`172.31.0.12`), operators confirm `ping 172.31.0.12 source loopback0` succeeds with 0% loss, yet BGP stays permanently stuck in `Idle` / `Active`.',
        reportedTopology:
          '`BETA-BGW-01` (`Lo0` `10.200.0.201/32`, `Eth1/1` `172.31.1.5/31`) <-> `DCI-CARRIER-A` <-> `ISN-RS-02` (`172.31.0.12/32`, `ASN 65099`).',
        initialConstraints:
          'Do not tear down the existing `BETA-BGW-01` <-> `ISN-RS-01` session or switch peering to physical interface IPs.'
      },
      stage2Probes: [
        {
          id: 'ms348-p1',
          label: 'Inspect `show bgp l2vpn evpn neighbors 172.31.0.12` and neighbor config on `BETA-BGW-01` & `ISN-RS-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.12 | include state|hop|source|TTL\nBETA-BGW-01# show running-config router bgp 65200 | section 172.31.0.12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.12 | include state|hop|source|TTL\n' +
            '  BGP state = Idle (No valid route or external BGP peer not directly connected)\n' +
            '  External BGP peer might be up to 1 hop away (ebgp-multihop not configured!)\n' +
            'BETA-BGW-01# show running-config router bgp 65200 | section 172.31.0.12\n' +
            '  neighbor 172.31.0.12\n' +
            '    remote-as 65099\n' +
            '    update-source loopback0\n' +
            '    ! missing ebgp-multihop 5!',
          analysis:
            'High-signal isolation (+2 min MTTR): Loopback-to-loopback eBGP requires `ebgp-multihop` (typically `5`, matching `ISN-RS-02`). Without it, NX-OS enforces `TTL=1` and refuses to initiate TCP connections to non-directly-connected peer `172.31.0.12`.'
        },
        {
          id: 'ms348-p2',
          label: 'Verify `ISN-RS-02` side config for neighbor `10.200.0.201` and TCP port 179 ACLs',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ISN-RS-02# show running-config router bgp 65099 | section 10.200.0.201',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'neighbor 10.200.0.201\n' +
            '  remote-as 65200\n' +
            '  update-source loopback0\n' +
            '  ebgp-multihop 5',
          analysis:
            'Confirms `ISN-RS-02` already has `ebgp-multihop 5` and `update-source loopback0` configured; only `BETA-BGW-01` omitted `ebgp-multihop`.'
        },
        {
          id: 'ms348-p3',
          label: 'Check `show ip route 172.31.0.12` on `BETA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show ip route 172.31.0.12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '172.31.0.12/32, ubest/mbest: 1/0, via 172.31.1.4, bgp-65200',
          analysis:
            'Low-signal detour (+4 min MTTR): Underlay reachability to `172.31.0.12` exists (`ping` already proved this); eBGP blocked connection setup locally due to missing `ebgp-multihop`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms348-h1',
          label: '`BETA-BGW-01` is missing `ebgp-multihop` under `neighbor 172.31.0.12`, so NX-OS rejects non-connected loopback eBGP peering at `TTL=1`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show bgp l2vpn evpn neighbors 172.31.0.12` reports `external BGP peer not directly connected` and `ebgp-multihop` is absent on `BETA-BGW-01`.'
        },
        {
          id: 'ms348-h2',
          label: '`ISN-RS-02` is blocking TCP 179 with Control-Plane Policing (CoPP).',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-BGW-01` never even opens the TCP connection (`Idle: not directly connected`) because `ebgp-multihop` is missing.'
        },
        {
          id: 'ms348-h3',
          label: '`BETA-BGW-01` needs `update-source loopback100` for EVPN BGP peering.',
          isCorrect: false,
          feedback:
            'Disproved: Multi-Site BGW eBGP control-plane peering MUST use unique `Loopback0` (`10.200.0.201`), never shared Anycast `Loopback100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms348-a1',
            label: 'Change `update-source` on `BETA-BGW-01` to `Loopback100` (`10.200.100.1`).',
            isSafe: false,
            feedback:
              'Catastrophic: `Loopback100` is shared Anycast between `BETA-BGW-01` and `BETA-BGW-02`; TCP BGP sessions cannot terminate reliably on a shared Anycast IP.'
          },
          {
            id: 'ms348-a2',
            label: 'Add `ebgp-multihop 5` under `router bgp 65200` -> `neighbor 172.31.0.12` on `BETA-BGW-01`, verify `Established` state and prefix count parity with `ISN-RS-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: allows loopback-to-loopback eBGP TCP establishment (`TTL=5`) matching `ISN-RS-02` without altering healthy `ISN-RS-01` peering.'
          },
          {
            id: 'ms348-a3',
            label: 'Configure `disable-connected-check` only with `TTL 1` while leaving `ebgp-multihop` unset.',
            isSafe: false,
            feedback:
              'Fails across routed hops: `disable-connected-check` still sends `TTL=1`, which expires on the intermediate ISN hop before reaching `ISN-RS-02`.'
          }
        ],
        preconditions: [
          'Verify `BETA-BGW-01` `Loopback0` (`10.200.0.201/32`) is reachable from `ISN-RS-02` over the IPv4 underlay.',
          'Check `BETA-BGW-02`, `ALPHA-BGW-01/02`, and `GAMMA-BGW-01/02` for consistent `ebgp-multihop 5` on `ISN-RS-02`.'
        ],
        riskWarning:
          'Once `ebgp-multihop 5` is added, `BETA-BGW-01` immediately establishes `l2vpn evpn` peering with `ISN-RS-02` and exchanges full Multi-Site routes.',
        fixCommands:
          'configure terminal\n' +
          ' router bgp 65200\n' +
          '  neighbor 172.31.0.12\n' +
          '   ebgp-multihop 5\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65200\n' +
          '  neighbor 172.31.0.12\n' +
          '   no ebgp-multihop 5\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-01# show bgp l2vpn evpn summary | include 172.31.0.12\n' +
          '172.31.0.12  4  65099  184  190  0  0  00:00:24  394',
        preventionSummary:
          'Templatize ISN eBGP peer groups in NDFC `MSD-EUROFORGE` so `update-source loopback0` and `ebgp-multihop 5` are never separated.'
      }
    },
    uk: {
      title: 'Нова сесія пірингу між BETA-BGW-01 та ISN-RS-02 не виходить зі стану Active попри чистий пінг',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після налаштування резервної сесії eBGP EVPN між loopback-адресами `BETA-BGW-01` (`Lo0` `10.200.0.201`) та `ISN-RS-02` (`172.31.0.12`) команда `ping 172.31.0.12 source loopback0` проходить із 0% втрат, проте BGP назавжди застрягає в `Idle` / `Active`.',
        reportedTopology:
          '`BETA-BGW-01` (`Lo0` `10.200.0.201/32`, `Eth1/1` `172.31.1.5/31`) <-> `DCI-CARRIER-A` <-> `ISN-RS-02` (`172.31.0.12/32`, `ASN 65099`).',
        initialConstraints:
          'Не чіпайте наявну сесію `BETA-BGW-01` <-> `ISN-RS-01` і не переводьте піринг на фізичні IP інтерфейсів.'
      },
      stage2Probes: [
        {
          id: 'ms348-p1',
          label: 'Перевірити `show bgp l2vpn evpn neighbors 172.31.0.12` і конфігурацію сусіда на `BETA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): eBGP між loopback-інтерфейсами потребує `ebgp-multihop` (стандартно `5`, як на `ISN-RS-02`). Без нього NX-OS тримає `TTL=1` і блокує встановлення TCP до непрямо приєднаного сусіда `172.31.0.12`.'
        },
        {
          id: 'ms348-p2',
          label: 'Перевірити конфігурацію сусіда `10.200.0.201` на `ISN-RS-02`',
          analysis:
            'Підтверджує, що `ISN-RS-02` уже має `ebgp-multihop 5` і `update-source loopback0`; параметр пропущено лише на `BETA-BGW-01`.'
        },
        {
          id: 'ms348-p3',
          label: 'Перевірити `show ip route 172.31.0.12` на `BETA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): досяжність underlay до `172.31.0.12` є (це вже довів пінг); сесію локально блокує відсутність `ebgp-multihop`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms348-h1',
          label: 'На `BETA-BGW-01` під `neighbor 172.31.0.12` відсутній `ebgp-multihop`, тому NX-OS відхиляє піринг eBGP між loopback при `TTL=1`.',
          feedback:
            'Підтверджено: `show bgp l2vpn evpn neighbors 172.31.0.12` повідомляє про непряме підключення сусіда eBGP, і `ebgp-multihop` відсутній.'
        },
        {
          id: 'ms348-h2',
          label: '`ISN-RS-02` блокує порт TCP 179 політикою CoPP.',
          feedback:
            'Спростовано: `BETA-BGW-01` навіть не ініціює TCP-зʼєднання через відсутній `ebgp-multihop`.'
        },
        {
          id: 'ms348-h3',
          label: '`BETA-BGW-01` має використовувати `update-source loopback100` для EVPN BGP.',
          feedback:
            'Спростовано: керуючий піринг BGW завжди використовує унікальний `Loopback0` (`10.200.0.201`), а не спільний Anycast `Loopback100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms348-a1',
            label: 'Змінити `update-source` на `BETA-BGW-01` на `Loopback100` (`10.200.100.1`).',
            feedback:
              'Катастрофічно: `Loopback100` — спільний Anycast на обох `BETA-BGW`; TCP-сесії BGP не можуть стабільно завершуватися на спільній Anycast-адресі.'
          },
          {
            id: 'ms348-a2',
            label: 'Додати `ebgp-multihop 5` під `router bgp 65200` -> `neighbor 172.31.0.12` на `BETA-BGW-01`, перевірити стан `Established` і паритет кількості префіксів із `ISN-RS-01`.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє встановлення TCP eBGP між loopback (`TTL=5`) відповідно до `ISN-RS-02` без впливу на сесію з `ISN-RS-01`.'
          },
          {
            id: 'ms348-a3',
            label: 'Налаштувати лише `disable-connected-check` із `TTL 1` без `ebgp-multihop`.',
            feedback:
              'Не працює через маршрутизовані хопи: `disable-connected-check` усе одно відправляє `TTL=1`, який вичерпається на проміжному хопі ISN.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `Loopback0` (`10.200.0.201/32`) досяжний із `ISN-RS-02` в underlay IPv4.',
          'Перевірте узгодженість `ebgp-multihop 5` для `ISN-RS-02` на `BETA-BGW-02`, `ALPHA-BGW-01/02` та `GAMMA-BGW-01/02`.'
        ],
        riskWarning:
          'Щойно додасте `ebgp-multihop 5`, `BETA-BGW-01` негайно підніме сесію `l2vpn evpn` з `ISN-RS-02` та обміняється повними маршрутами Multi-Site.',
        preventionSummary:
          'Шаблонізуйте peer-групи eBGP до ISN у NDFC `MSD-EUROFORGE`, щоб `update-source loopback0` та `ebgp-multihop 5` завжди застосовувалися разом.'
      }
    },
    pl: {
      title: 'Nowa sesja peeringowa między BETA-BGW-01 i ISN-RS-02 nie wychodzi ze stanu Active mimo działającego pingu',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po skonfigurowaniu nadmiarowej sesji eBGP EVPN między interfejsami loopback `BETA-BGW-01` (`Lo0` `10.200.0.201`) i `ISN-RS-02` (`172.31.0.12`), `ping 172.31.0.12 source loopback0` przechodzi z 0% strat, ale BGP utknęło na stałe w stanie `Idle` / `Active`.',
        reportedTopology:
          '`BETA-BGW-01` (`Lo0` `10.200.0.201/32`, `Eth1/1` `172.31.1.5/31`) <-> `DCI-CARRIER-A` <-> `ISN-RS-02` (`172.31.0.12/32`, `ASN 65099`).',
        initialConstraints:
          'Nie zrywaj istniejącej sesji `BETA-BGW-01` <-> `ISN-RS-01` ani nie przełączaj peeringu na fizyczne adresy interfejsów.'
      },
      stage2Probes: [
        {
          id: 'ms348-p1',
          label: 'Sprawdź `show bgp l2vpn evpn neighbors 172.31.0.12` oraz konfigurację sąsiada na `BETA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): eBGP między interfejsami loopback wymaga `ebgp-multihop` (standardowo `5`, zgodnie z `ISN-RS-02`). Bez niego NX-OS wymusza `TTL=1` i odmawia nawiązania sesji TCP do niebezpośredniego sąsiada `172.31.0.12`.'
        },
        {
          id: 'ms348-p2',
          label: 'Zweryfikuj konfigurację sąsiada `10.200.0.201` po stronie `ISN-RS-02`',
          analysis:
            'Potwierdza, że `ISN-RS-02` ma już `ebgp-multihop 5` i `update-source loopback0`; opcję pominięto wyłącznie na `BETA-BGW-01`.'
        },
        {
          id: 'ms348-p3',
          label: 'Sprawdź `show ip route 172.31.0.12` na `BETA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): osiągalność underlay do `172.31.0.12` istnieje (co potwierdził ping); połączenie blokuje lokalny brak `ebgp-multihop`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms348-h1',
          label: 'Na `BETA-BGW-01` pod `neighbor 172.31.0.12` brakuje `ebgp-multihop`, przez co NX-OS odrzuca sesję eBGP między loopbackami przy `TTL=1`.',
          feedback:
            'Potwierdzone: `show bgp l2vpn evpn neighbors 172.31.0.12` wskazuje brak bezpośredniego połączenia sąsiada eBGP oraz brak `ebgp-multihop`.'
        },
        {
          id: 'ms348-h2',
          label: '`ISN-RS-02` blokuje TCP 179 przez Control-Plane Policing (CoPP).',
          feedback:
            'Obalone: `BETA-BGW-01` nawet nie otwiera połączenia TCP z powodu braku `ebgp-multihop`.'
        },
        {
          id: 'ms348-h3',
          label: '`BETA-BGW-01` wymaga `update-source loopback100` dla sesji EVPN BGP.',
          feedback:
            'Obalone: sterowanie eBGP BGW musi używać unikatowego `Loopback0` (`10.200.0.201`), a nigdy współdzielonego Anycast `Loopback100`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms348-a1',
            label: 'Zmień `update-source` na `BETA-BGW-01` na `Loopback100` (`10.200.100.1`).',
            feedback:
              'Katastrofalne: `Loopback100` to współdzielony Anycast między `BETA-BGW-01` i `BETA-BGW-02`; sesje TCP BGP nie mogą stabilnie działać na współdzielonym IP.'
          },
          {
            id: 'ms348-a2',
            label: 'Dodaj `ebgp-multihop 5` pod `router bgp 65200` -> `neighbor 172.31.0.12` na `BETA-BGW-01`, zweryfikuj stan `Established` oraz spójność liczby prefiksów z `ISN-RS-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: umożliwia zestawienie TCP eBGP między loopbackami (`TTL=5`) zgodnie z `ISN-RS-02` bez wpływu na sesję z `ISN-RS-01`.'
          },
          {
            id: 'ms348-a3',
            label: 'Skonfiguruj wyłącznie `disable-connected-check` z `TTL 1` bez `ebgp-multihop`.',
            feedback:
              'Nie działa przez przeskoki trasowane: `disable-connected-check` nadal wysyła `TTL=1`, który wygasa na pośrednim przeskoku w ISN.'
          }
        ],
        preconditions: [
          'Zweryfikuj osiągalność `Loopback0` (`10.200.0.201/32`) z `ISN-RS-02` w underlay IPv4.',
          'Sprawdź `BETA-BGW-02`, `ALPHA-BGW-01/02` i `GAMMA-BGW-01/02` pod kątem obecności `ebgp-multihop 5` dla `ISN-RS-02`.'
        ],
        riskWarning:
          'Po dodaniu `ebgp-multihop 5` węzeł `BETA-BGW-01` natychmiast zestawi sesję `l2vpn evpn` z `ISN-RS-02` i wymieni pełne trasy Multi-Site.',
        preventionSummary:
          'Użyj szablonów grup peerów ISN w NDFC `MSD-EUROFORGE`, aby `update-source loopback0` i `ebgp-multihop 5` były zawsze stosowane łącznie.'
      }
    }
  });

  // 349. EVPN Multi-Site Control-Plane: Missing send-community extended strips RTs and ENCAP:VXLAN
  addSim({
    id: 'ms-sim-349',
    en: {
      title: 'BETA-BGW-02 Receives Remote EVPN Prefixes From ISN-RS-02 Without Route Targets or VXLAN Encapsulation',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After an operator modified peer templates on `ISN-RS-02`, `BETA-BGW-02` shows incoming EVPN paths in `show bgp l2vpn evpn` when `ISN-RS-01` is isolated, yet zero routes import into `TENANT-ERP` or `TENANT-OT-WMS` and `show nve peers` remains empty.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`) -> `ISN-RS-02` (`ASN 65099`) -> `BETA-BGW-02` (`ASN 65200`). `retain route-target all` and `next-hop-unchanged` are verified on `ISN-RS-02`.',
        initialConstraints:
          'Do not modify `TENANT-ERP` or `TENANT-OT-WMS` VRFs on `BETA-BGW-02`; inspect why BGP Extended Communities disappear in transit.'
      },
      stage2Probes: [
        {
          id: 'ms349-p1',
          label: 'Inspect `show bgp l2vpn evpn` detail on `BETA-BGW-02` and `ISN-RS-02` neighbor `send-community` config',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-02# show bgp l2vpn evpn 10.111.0.0/24\nISN-RS-02# show running-config router bgp 65099 | section 10.200.0.202',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-02# show bgp l2vpn evpn 10.111.0.0/24\n' +
            '  10.100.100.1 from 172.31.0.12 (ISN-RS-02)\n' +
            '  ! No Extended Community attributes present (RT and ENCAP:VXLAN and Router-MAC stripped!)\n' +
            'ISN-RS-02# show running-config router bgp 65099 | section 10.200.0.202\n' +
            '  neighbor 10.200.0.202\n' +
            '    address-family l2vpn evpn\n' +
            '      next-hop-unchanged\n' +
            '      ! missing send-community extended (or send-community both)!',
          analysis:
            'High-signal isolation (+2 min MTTR): On `ISN-RS-02`, the neighbor block for `BETA-BGW-02` (`10.200.0.202`) omitted `send-community extended` (or `send-community both`). EVPN relies completely on Extended Communities for Route Targets (`RT:65000:50100`), Tunnel Encapsulation (`ENCAP:8`), and Router-MAC; stripping them renders every EVPN route unimportable.'
        },
        {
          id: 'ms349-p2',
          label: 'Compare `ISN-RS-02` `10.100.0.201` peer config and inspect `BETA-BGW-01` vs `BETA-BGW-02` RIBs',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ISN-RS-02# show running-config router bgp 65099 | section 10.100.0.201',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'neighbor 10.100.0.201\n' +
            '  address-family l2vpn evpn\n' +
            '    send-community extended\n' +
            '    next-hop-unchanged',
          analysis:
            'Confirms `send-community extended` is present on other BGW peers and accidentally omitted only on `10.200.0.202`.'
        },
        {
          id: 'ms349-p3',
          label: 'Check `BETA-BGW-02` `interface nve1` `host-reachability protocol bgp`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show running-config interface nve1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface nve1\n' +
            '  host-reachability protocol bgp',
          analysis:
            'Low-signal detour (+4 min MTTR): NVE control-plane protocol is enabled on `BETA-BGW-02`; the missing attributes were stripped upstream by `ISN-RS-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms349-h1',
          label: '`ISN-RS-02` lacks `send-community extended` (or `both`) toward `BETA-BGW-02` (`10.200.0.202`), stripping EVPN Route Targets, `ENCAP:VXLAN`, and Router-MAC extended communities in transit.',
          isCorrect: true,
          feedback:
            'Confirmed: `BETA-BGW-02` receives `10.111.0.0/24` with zero Extended Communities, and `ISN-RS-02` neighbor `10.200.0.202` lacks `send-community extended`.'
        },
        {
          id: 'ms349-h2',
          label: '`BETA-BGW-02` is running `send-community standard` only, blocking inbound extended communities.',
          isCorrect: false,
          feedback:
            'Disproved: `send-community` controls *outbound* propagation from a speaker; the stripping occurs outbound on `ISN-RS-02`.'
        },
        {
          id: 'ms349-h3',
          label: '`ALPHA-BGW-01` failed to attach `Router-MAC` to Type-5 routes.',
          isCorrect: false,
          feedback:
            'Disproved: `ISN-RS-02` logs Extended Communities from `ALPHA-BGW-01` cleanly before stripping them outbound toward `10.200.0.202`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms349-a1',
            label: 'Add `retain route-target all` on `BETA-BGW-02` instead of changing `ISN-RS-02`.',
            isSafe: false,
            feedback:
              'Ineffective: `retain route-target all` cannot recover Route Targets or Router-MACs already stripped by `ISN-RS-02`.'
          },
          {
            id: 'ms349-a2',
            label: 'Restore `send-community extended` (or `send-community both`) under `address-family l2vpn evpn` for `10.200.0.202` (and standardize via peer template) on `ISN-RS-02`, soft-refresh outbound, and verify `RT`, `ENCAP:8`, and `Router MAC` arrive on `BETA-BGW-02`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores full Extended Community propagation from `ISN-RS-02` so `BETA-BGW-02` imports all VRFs and learns remote Router-MACs.'
          },
          {
            id: 'ms349-a3',
            label: 'Configure an inbound `route-map` on `BETA-BGW-02` adding `set extcommunity rt 65000:50100` to every route from `ISN-RS-02`.',
            isSafe: false,
            feedback:
              'Dangerous: leaks all tenants (`OT-WMS`, `SHARED`) into `TENANT-ERP` and still lacks `ENCAP:8` and `Router MAC` needed for VXLAN forwarding.'
          }
        ],
        preconditions: [
          'Audit every BGW neighbor stanza on both `ISN-RS-01` and `ISN-RS-02` to verify `send-community extended` (or `both`) is inherited from a shared peer template.',
          'Use `clear bgp l2vpn evpn 10.200.0.202 soft out` for zero-flap re-advertisement.'
        ],
        riskWarning:
          'Once Extended Communities are restored, `BETA-BGW-02` will rapidly import all VRF prefixes and bring up remote NVE peers across `DC-ALPHA` and `DR-GAMMA`.',
        fixCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  neighbor 10.200.0.202\n' +
          '   address-family l2vpn evpn\n' +
          '    send-community extended\n' +
          'end\n' +
          'clear bgp l2vpn evpn 10.200.0.202 soft out',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65099\n' +
          '  neighbor 10.200.0.202\n' +
          '   address-family l2vpn evpn\n' +
          '    no send-community extended\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-02# show bgp l2vpn evpn 10.111.0.0/24\n' +
          '  10.100.100.1 from 172.31.0.12 (ISN-RS-02)\n' +
          '  Extended Community: RT:65000:50100 ENCAP:8 Router MAC:0022.bdf8.1001\n' +
          'BETA-BGW-02# show nve peers | include 10.100.100.1\n' +
          'nve1  10.100.100.1  Up  CP  00:00:11  0022.bdf8.1001',
        preventionSummary:
          'Disallow per-neighbor overrides on `ISN-RS-01/02`; enforce a single `BGW-EVPN` peer template carrying `send-community extended`, `next-hop-unchanged`, and `retain route-target all`.'
      }
    },
    uk: {
      title: 'BETA-BGW-02 отримує віддалені префікси EVPN від ISN-RS-02 без Route Target та інкапсуляції VXLAN',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після редагування шаблонів пірів на `ISN-RS-02` комутатор `BETA-BGW-02` бачить вхідні шляхи EVPN у `show bgp l2vpn evpn` під час ізоляції `ISN-RS-01`, але жоден маршрут не імпортується в `TENANT-ERP` або `TENANT-OT-WMS`, а `show nve peers` порожній.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`) -> `ISN-RS-02` (`ASN 65099`) -> `BETA-BGW-02` (`ASN 65200`). На `ISN-RS-02` уже підтверджено `retain route-target all` та `next-hop-unchanged`.',
        initialConstraints:
          'Не змінюйте VRF `TENANT-ERP` або `TENANT-OT-WMS` на `BETA-BGW-02`; зʼясуйте, чому зникають розширені спільноти BGP у транзиті.'
      },
      stage2Probes: [
        {
          id: 'ms349-p1',
          label: 'Перевірити деталі маршруту в `show bgp l2vpn evpn` на `BETA-BGW-02` і налаштування `send-community` на `ISN-RS-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у блоці сусіда `BETA-BGW-02` (`10.200.0.202`) на `ISN-RS-02` пропущено `send-community extended` (або `both`). Без цього відкидаються Route Target, `ENCAP:8` і `Router-MAC`, що робить маршрути EVPN непридатними для імпорту.'
        },
        {
          id: 'ms349-p2',
          label: 'Порівняти конфігурацію сусіда `10.100.0.201` на `ISN-RS-02`',
          analysis:
            'Підтверджує, що `send-community extended` присутній на інших пірах BGW і був помилково пропущений лише для `10.200.0.202`.'
        },
        {
          id: 'ms349-p3',
          label: 'Перевірити `host-reachability protocol bgp` на `interface nve1` `BETA-BGW-02`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): протокол NVE увімкнений на `BETA-BGW-02`; атрибути обрізалися вище за потоком на `ISN-RS-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms349-h1',
          label: 'На `ISN-RS-02` відсутній `send-community extended` (або `both`) у бік `BETA-BGW-02` (`10.200.0.202`), через що при передачі обрізаються RT, `ENCAP:VXLAN` і `Router-MAC`.',
          feedback:
            'Підтверджено: `BETA-BGW-02` отримує `10.111.0.0/24` без жодних Extended Communities, а на `ISN-RS-02` для `10.200.0.202` бракує `send-community extended`.'
        },
        {
          id: 'ms349-h2',
          label: 'На `BETA-BGW-02` увімкнено лише `send-community standard`, що блокує вхідні extended communities.',
          feedback:
            'Спростовано: `send-community` керує *вихідною* передачею; атрибути зрізаються на виході `ISN-RS-02`.'
        },
        {
          id: 'ms349-h3',
          label: '`ALPHA-BGW-01` не додав `Router-MAC` до маршрутів Type-5.',
          feedback:
            'Спростовано: `ISN-RS-02` отримує повні Extended Communities від `ALPHA-BGW-01` до їхнього обрізання на виході до `10.200.0.202`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms349-a1',
            label: 'Додати `retain route-target all` на `BETA-BGW-02` замість правки `ISN-RS-02`.',
            feedback:
              'Неефективно: `retain route-target all` не відновить RT чи Router-MAC, уже обрізані на `ISN-RS-02`.'
          },
          {
            id: 'ms349-a2',
            label: 'Повернути `send-community extended` (або `both`) під `address-family l2vpn evpn` для `10.200.0.202` на `ISN-RS-02`, виконати мʼяке оновлення на вихід і перевірити появу `RT`, `ENCAP:8` і `Router MAC` на `BETA-BGW-02`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює передачу всіх Extended Communities з `ISN-RS-02`, дозволяючи `BETA-BGW-02` імпортувати VRF і вивчити віддалені Router-MAC.'
          },
          {
            id: 'ms349-a3',
            label: 'Налаштувати вхідний `route-map` на `BETA-BGW-02`, що додає `set extcommunity rt 65000:50100` до всіх маршрутів з `ISN-RS-02`.',
            feedback:
              'Небезпечно: спричинить витік трафіку всіх тенантів у `TENANT-ERP` і все одно не відновить `ENCAP:8` та `Router MAC`.'
          }
        ],
        preconditions: [
          'Перевірте кожного сусіда BGW на `ISN-RS-01` і `ISN-RS-02`, щоб `send-community extended` успадковувався зі спільного шаблону.',
          'Використовуйте `clear bgp l2vpn evpn 10.200.0.202 soft out` для повторного анонсу без розриву сесії.'
        ],
        riskWarning:
          'Щойно Extended Communities відновляться, `BETA-BGW-02` миттєво імпортує всі префікси VRF і підніме віддалені NVE-піри з `DC-ALPHA` та `DR-GAMMA`.',
        preventionSummary:
          'Забороніть індивідуальні перевизначення на `ISN-RS-01/02`; використовуйте єдиний шаблон `BGW-EVPN` із `send-community extended`, `next-hop-unchanged` і `retain route-target all`.'
      }
    },
    pl: {
      title: 'BETA-BGW-02 odbiera zdalne prefiksy EVPN z ISN-RS-02 bez atrybutów Route Target i enkapsulacji VXLAN',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po modyfikacji szablonów na `ISN-RS-02` węzeł `BETA-BGW-02` widzi przychodzące ścieżki EVPN w `show bgp l2vpn evpn` przy odizolowanym `ISN-RS-01`, ale żadna trasa nie importuje się do `TENANT-ERP` ani `TENANT-OT-WMS`, a `show nve peers` pozostaje puste.',
        reportedTopology:
          '`ALPHA-BGW-01` (`ASN 65100`) -> `ISN-RS-02` (`ASN 65099`) -> `BETA-BGW-02` (`ASN 65200`). Na `ISN-RS-02` zweryfikowano już `retain route-target all` i `next-hop-unchanged`.',
        initialConstraints:
          'Nie zmieniaj konfiguracji VRF `TENANT-ERP` ani `TENANT-OT-WMS` na `BETA-BGW-02`; ustal, dlaczego atrybuty Extended Community znikają po drodze.'
      },
      stage2Probes: [
        {
          id: 'ms349-p1',
          label: 'Sprawdź szczegóły w `show bgp l2vpn evpn` na `BETA-BGW-02` oraz ustawienie `send-community` na `ISN-RS-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w sekcji sąsiada `BETA-BGW-02` (`10.200.0.202`) na `ISN-RS-02` pominięto `send-community extended` (lub `both`). Wycięcie Extended Communities pozbawia trasy EVPN znaczników RT, `ENCAP:8` oraz `Router-MAC`, uniemożliwiając import.'
        },
        {
          id: 'ms349-p2',
          label: 'Porównaj konfigurację sąsiada `10.100.0.201` na `ISN-RS-02`',
          analysis:
            'Potwierdza, że `send-community extended` istnieje u innych BGW i zostało pominięte wyłącznie dla `10.200.0.202`.'
        },
        {
          id: 'ms349-p3',
          label: 'Sprawdź `host-reachability protocol bgp` pod `interface nve1` na `BETA-BGW-02`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): protokół NVE działa na `BETA-BGW-02`; atrybuty zostały usunięte wyżej przez `ISN-RS-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms349-h1',
          label: 'Na `ISN-RS-02` brakuje `send-community extended` (lub `both`) w stronę `BETA-BGW-02` (`10.200.0.202`), przez co w tranzycie wycinane są RT, `ENCAP:VXLAN` i `Router-MAC`.',
          feedback:
            'Potwierdzone: `BETA-BGW-02` odbiera `10.111.0.0/24` bez Extended Communities, a sąsiad `10.200.0.202` na `ISN-RS-02` nie ma `send-community extended`.'
        },
        {
          id: 'ms349-h2',
          label: '`BETA-BGW-02` ma tylko `send-community standard`, co blokuje przychodzące extended communities.',
          feedback:
            'Obalone: `send-community` steruje wysyłką *wychodzącą*; atrybuty są wycinane po stronie wychodzącej `ISN-RS-02`.'
        },
        {
          id: 'ms349-h3',
          label: '`ALPHA-BGW-01` nie dołączył `Router-MAC` do tras Type-5.',
          feedback:
            'Obalone: `ISN-RS-02` odbiera poprawne Extended Communities z `ALPHA-BGW-01` zanim wytnie je przy wysyłce do `10.200.0.202`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms349-a1',
            label: 'Dodaj `retain route-target all` na `BETA-BGW-02` zamiast zmian na `ISN-RS-02`.',
            feedback:
              'Nieskuteczne: `retain route-target all` nie odzyska RT ani Router-MAC wyciętych już przez `ISN-RS-02`.'
          },
          {
            id: 'ms349-a2',
            label: 'Przywróć `send-community extended` (lub `both`) pod `address-family l2vpn evpn` dla `10.200.0.202` na `ISN-RS-02`, wykonaj miękkie odświeżenie wychodzące i potwierdź odbiór `RT`, `ENCAP:8` oraz `Router MAC` na `BETA-BGW-02`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca pełną propagację Extended Communities z `ISN-RS-02`, pozwalając `BETA-BGW-02` zaimportować VRF-y i poznać zdalne Router-MAC.'
          },
          {
            id: 'ms349-a3',
            label: 'Dodaj przychodzącą `route-map` na `BETA-BGW-02` dopisującą `set extcommunity rt 65000:50100` do każdej trasy z `ISN-RS-02`.',
            feedback:
              'Niebezpieczne: miesza ruch wszystkich najemców w `TENANT-ERP` i nadal nie przywraca `ENCAP:8` oraz `Router MAC`.'
          }
        ],
        preconditions: [
          'Sprawdź wszystkie sesje BGW na `ISN-RS-01` i `ISN-RS-02`, aby `send-community extended` pochodziło ze wspólnego szablonu.',
          'Użyj `clear bgp l2vpn evpn 10.200.0.202 soft out`, aby uniknąć zrywania sesji.'
        ],
        riskWarning:
          'Po przywróceniu Extended Communities `BETA-BGW-02` natychmiast zaimportuje wszystkie prefiksy VRF i zestawi zdalne sesje NVE z `DC-ALPHA` i `DR-GAMMA`.',
        preventionSummary:
          'Zablokuj nadpisania per-sąsiad na `ISN-RS-01/02`; wymuś jeden wspólny szablon `BGW-EVPN` zawierający `send-community extended`, `next-hop-unchanged` i `retain route-target all`.'
      }
    }
  });

  // 350. EVPN Multi-Site Control-Plane: Duplicate MAC mobility freeze across stretched VLAN 110
  addSim({
    id: 'ms-sim-350',
    en: {
      title: 'Stretched VLAN 110 Cluster VIP 10.110.0.50 Becomes Unreachable From Both Sites After Failover Test',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During an active-active cluster test across `DC-ALPHA` (`ALPHA-LEAF-101`) and `DC-BETA` (`BETA-LEAF-201`) in stretched `VLAN 110` (`L2VNI 10110`), traffic to cluster VIP `10.110.0.50` (`0050.5688.1042`) suddenly stopped across both sites and never recovered even after stopping the secondary node.',
        reportedTopology:
          '`CLUSTER-NODE-A` (`ALPHA-LEAF-101`, `VLAN 110`) & `CLUSTER-NODE-B` (`BETA-LEAF-201`, `VLAN 110`) sharing MAC `0050.5688.1042` across `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Do not clear the entire BGP EVPN table globally; isolate why `0050.5688.1042` remains frozen after `CLUSTER-NODE-B` was shut down.'
      },
      stage2Probes: [
        {
          id: 'ms350-p1',
          label: 'Inspect `show l2route evpn mac-ip` and `show bgp l2vpn evpn 0050.5688.1042` on `ALPHA-LEAF-101` and `BETA-LEAF-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show l2route evpn mac all | include 0050.5688.1042\nALPHA-LEAF-101# show bgp l2vpn evpn 0050.5688.1042\nALPHA-LEAF-101# show logging | include DUPLICATE|MMOVE',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show l2route evpn mac all | include 0050.5688.1042\n' +
            '110    0050.5688.1042  Local   Eth1/10   Seq:5  Flags: DupMac(Frozen)\n' +
            '%L2RIB-2-L2RIB_LOCAL_LEARNT_MAC_DUPLICATE: MAC 0050.5688.1042 in VLAN 110 frozen after 5 moves in 180s',
          analysis:
            'High-signal isolation (+2 min MTTR): Both cluster nodes answered ARP with the identical MAC `0050.5688.1042` from `DC-ALPHA` and `DC-BETA` simultaneously, tripping NX-OS EVPN MAC duplication detection (`5 moves in 180s`) and freezing `0050.5688.1042` permanently (`Flags: DupMac(Frozen)`) until cleared or auto-recovery expires.'
        },
        {
          id: 'ms350-p2',
          label: 'Check `CLUSTER-NODE-B` NIC/VIP state on `BETA-LEAF-201` `Eth1/12` and `evpn` duplicate timer config',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-LEAF-201# show mac address-table address 0050.5688.1042\nALPHA-LEAF-101# show running-config evpn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-LEAF-201# show mac address-table address 0050.5688.1042\n' +
            '! Local Eth1/12 cleared after NODE-B NIC shut down, yet DupMac freeze persists on ALPHA-LEAF-101\n' +
            'ALPHA-LEAF-101# show running-config evpn\n' +
            '  evpn\n' +
            '    ! default duplicate-mac detection freeze after 5 moves/180s (recover-timeout 0 / manual clear)',
          analysis:
            'Confirms the duplicate MAC source (`CLUSTER-NODE-B`) is already offline, leaving `ALPHA-LEAF-101` stuck in permanent `DupMac(Frozen)` state.'
        },
        {
          id: 'ms350-p3',
          label: 'Inspect `ALPHA-BGW-01` `show nve multisite dci-links`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show nve multisite dci-links',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Ethernet1/1  Up (tracked)',
          analysis:
            'Low-signal detour (+5 min MTTR): BGW DCI links are up; the blackhole is caused by EVPN duplicate-MAC suppression on `ALPHA-LEAF-101` / `BETA-LEAF-201`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms350-h1',
          label: 'Simultaneous active-active advertisement of MAC `0050.5688.1042` from both `DC-ALPHA` and `DC-BETA` triggered EVPN MAC duplication suppression (`5 moves in 180s`), leaving `0050.5688.1042` frozen in `DupMac(Frozen)` state.',
          isCorrect: true,
          feedback:
            'Confirmed: `show l2route evpn mac` displays `Flags: DupMac(Frozen)` and `L2RIB_LOCAL_LEARNT_MAC_DUPLICATE` after 5 rapid inter-site moves.'
        },
        {
          id: 'ms350-h2',
          label: '`ISN-RS-01` rejected Type-2 routes for `0050.5688.1042` because its sequence number exceeded 4.',
          isCorrect: false,
          feedback:
            'Disproved: Sequence numbers grow monotonically across valid vMotions; the freeze is enforced locally by L2RIB duplicate-MAC detection (`5 moves / 180s`).'
        },
        {
          id: 'ms350-h3',
          label: '`suppress-arp` on `VLAN 110` dropped the cluster GARP frame.',
          isCorrect: false,
          feedback:
            'Disproved: `suppress-arp` does not drop GARPs or freeze MAC tables with `DupMac(Frozen)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms350-a1',
            label: 'Clear the frozen MAC entry (`clear l2route evpn mac 0050.5688.1042` / `clear mac address-table`) ONLY after verifying `CLUSTER-NODE-B` is fenced/using a distinct virtual MAC per site, and move cross-site cluster VIPs to L3/DNS or distinct MACs.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: confirms the dual-site active-active MAC conflict is stopped before clearing the L2RIB freeze so it does not immediately re-trip.'
          },
          {
            id: 'ms350-a2',
            label: 'Disable EVPN duplicate-MAC detection globally (`mac-duplicate-detection disable`) across `FAB-ALPHA` and `FAB-BETA`.',
            isSafe: false,
            feedback:
              'Dangerous: disables protection against real L2 loops across the Multi-Site fabric, risking catastrophic inter-site BUM/control-plane meltdown.'
          },
          {
            id: 'ms350-a3',
            label: 'Reload `ALPHA-LEAF-101` while `CLUSTER-NODE-B` still owns `0050.5688.1042`.',
            isSafe: false,
            feedback:
              'Disruptive and pointless: leaves single-homed workloads offline and does not resolve dual-site MAC conflict.'
          }
        ],
        preconditions: [
          'Verify `CLUSTER-NODE-B` on `BETA-LEAF-201` has released `0050.5688.1042` (active-standby fencing or L3 ECMP VIP via BGP/DNS) before clearing the freeze.',
          'Check `show l2route evpn mac all` on both `ALPHA-LEAF-101` and `BETA-LEAF-201` to confirm freeze cleared cleanly.'
        ],
        riskWarning:
          'Clearing `DupMac(Frozen)` while both sites still source `0050.5688.1042` will immediately trigger another 5-move freeze within seconds.',
        fixCommands:
          '! Step 1: Verify NODE-B no longer sources 0050.5688.1042 on BETA-LEAF-201\n' +
          '! Step 2: Clear frozen MAC on affected leaf/BGW\n' +
          'clear l2route evpn mac 0050.5688.1042 vlan 110\n' +
          '! Step 3: Trigger GARP from active CLUSTER-NODE-A',
        rollbackCommands:
          '! No CLI rollback; if cluster still requires active-active across sites, re-architect to distinct MACs or L3 anycast/GSLB',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show l2route evpn mac all | include 0050.5688.1042\n' +
          '110    0050.5688.1042  Local   Eth1/10   Seq:6  Flags: None\n' +
          'BETA-LEAF-201# show l2route evpn mac all | include 0050.5688.1042\n' +
          '110    0050.5688.1042  BGP     10.200.100.1/10.100.100.1  Seq:6  Flags: None',
        preventionSummary:
          'Prohibit active-active identical virtual MACs across stretched L2VNIs; require L3 VIPs (`BGP`/`GSLB`) or site-unique clustering MACs in EuroForge design standards.'
      }
    },
    uk: {
      title: 'VIP кластера 10.110.0.50 у розтягнутому VLAN 110 стає недосяжним з обох майданчиків після тесту відмови',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час тестування active-active кластера між `DC-ALPHA` (`ALPHA-LEAF-101`) та `DC-BETA` (`BETA-LEAF-201`) у розтягнутому `VLAN 110` (`L2VNI 10110`) трафік до VIP `10.110.0.50` (`0050.5688.1042`) раптово зник на обох майданчиках і не відновився навіть після зупинки вторинного вузла.',
        reportedTopology:
          '`CLUSTER-NODE-A` (`ALPHA-LEAF-101`, `VLAN 110`) & `CLUSTER-NODE-B` (`BETA-LEAF-201`, `VLAN 110`) зі спільним MAC `0050.5688.1042` через `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Не очищуйте всю таблицю BGP EVPN глобально; зʼясуйте, чому `0050.5688.1042` лишається заблокованим після вимкнення `CLUSTER-NODE-B`.'
      },
      stage2Probes: [
        {
          id: 'ms350-p1',
          label: 'Перевірити `show l2route evpn mac all` і логи дублювання MAC на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва вузли кластера одночасно відповідали на ARP з ідентичним MAC `0050.5688.1042` із `DC-ALPHA` та `DC-BETA`, що активувало захист NX-OS EVPN (`5 переміщень за 180 с`) і заморозило MAC (`Flags: DupMac(Frozen)`).'
        },
        {
          id: 'ms350-p2',
          label: 'Перевірити таблицю MAC `BETA-LEAF-201` і конфігурацію `evpn` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що джерело дублювання (`CLUSTER-NODE-B`) уже вимкнене, але `ALPHA-LEAF-101` залишається в постійному стані `DupMac(Frozen)`.'
        },
        {
          id: 'ms350-p3',
          label: 'Перевірити `show nve multisite dci-links` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): лінки DCI на BGW підняті; блокування викликане захистом від дублювання MAC у EVPN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms350-h1',
          label: 'Одночасний анонс MAC `0050.5688.1042` з `DC-ALPHA` і `DC-BETA` активував захист EVPN від дублювання MAC (`5 переміщень за 180 с`), залишивши запис замороженим у `DupMac(Frozen)`.',
          feedback:
            'Підтверджено: `show l2route evpn mac` показує `Flags: DupMac(Frozen)` та повідомлення `L2RIB_LOCAL_LEARNT_MAC_DUPLICATE`.'
        },
        {
          id: 'ms350-h2',
          label: '`ISN-RS-01` відхилив маршрути Type-2 для `0050.5688.1042`, бо номер послідовності перевищив 4.',
          feedback:
            'Спростовано: номери послідовності можуть зростати необмежено; заморожування виконує локальний L2RIB за 5 переміщень за 180 с.'
        },
        {
          id: 'ms350-h3',
          label: 'Функція `suppress-arp` у `VLAN 110` відкинула GARP-кадр кластера.',
          feedback:
            'Спростовано: `suppress-arp` не встановлює прапорець `DupMac(Frozen)` у L2RIB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms350-a1',
            label: 'Очистити заморожений MAC (`clear l2route evpn mac 0050.5688.1042`) ЛИШЕ після підтвердження, що `CLUSTER-NODE-B` ізольований або використовує інший віртуальний MAC, і перевести міжмайданчикові кластери на L3/DNS.',
            feedback:
              'Затверджене детерміноване виправлення: гарантує усунення конфлікту MAC перед зняттям блокування L2RIB, щоб воно не спрацювало знову.'
          },
          {
            id: 'ms350-a2',
            label: 'Глобально вимкнути виявлення дублікатів MAC (`mac-duplicate-detection disable`) у `FAB-ALPHA` і `FAB-BETA`.',
            feedback:
              'Небезпечно: знімає захист від реальних петель L2 у всій фабриці Multi-Site, створюючи ризик шторму BUM.'
          },
          {
            id: 'ms350-a3',
            label: 'Перезавантажити `ALPHA-LEAF-101`, поки `CLUSTER-NODE-B` ще тримає `0050.5688.1042`.',
            feedback:
              'Деструктивно та безрезультатно: покладе локальні сервери й не усуне конфлікт MAC між майданчиками.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `CLUSTER-NODE-B` на `BETA-LEAF-201` звільнив `0050.5688.1042` перед зняттям заморожування.',
          'Перевірте `show l2route evpn mac all` на обох `ALPHA-LEAF-101` і `BETA-LEAF-201` після очищення.'
        ],
        riskWarning:
          'Очищення `DupMac(Frozen)`, поки обидва майданчики ще генерують `0050.5688.1042`, миттєво призведе до повторного блокування за лічені секунди.',
        preventionSummary:
          'Забороніть однакові віртуальні MAC у режимі active-active поверх розтягнутих L2VNI; вимагайте L3 VIP (`BGP`/`GSLB`) або унікальні MAC на кожному майданчику.'
      }
    },
    pl: {
      title: 'VIP klastra 10.110.0.50 w rozciągniętym VLAN 110 staje się nieosiągalny z obu lokalizacji po teście awarii',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas testu klastra active-active między `DC-ALPHA` (`ALPHA-LEAF-101`) i `DC-BETA` (`BETA-LEAF-201`) w rozciągniętym `VLAN 110` (`L2VNI 10110`) ruch do VIP `10.110.0.50` (`0050.5688.1042`) nagle zanikł w obu ośrodkach i nie wrócił nawet po wyłączeniu drugiego węzła.',
        reportedTopology:
          '`CLUSTER-NODE-A` (`ALPHA-LEAF-101`, `VLAN 110`) & `CLUSTER-NODE-B` (`BETA-LEAF-201`, `VLAN 110`) współdzielące MAC `0050.5688.1042` przez `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Nie czyść globalnie całej tablicy BGP EVPN; ustal, dlaczego `0050.5688.1042` pozostaje zamrożony po wyłączeniu `CLUSTER-NODE-B`.'
      },
      stage2Probes: [
        {
          id: 'ms350-p1',
          label: 'Sprawdź `show l2route evpn mac all` i logi duplikacji MAC na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba węzły klastra jednocześnie odpowiadały na ARP z tym samym MAC `0050.5688.1042` z `DC-ALPHA` i `DC-BETA`, uruchamiając detekcję duplikacji EVPN (`5 przeniesień w 180s`) i zamrażając adres (`Flags: DupMac(Frozen)`).'
        },
        {
          id: 'ms350-p2',
          label: 'Sprawdź tablicę MAC `BETA-LEAF-201` i konfigurację `evpn` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że źródło konfliktu (`CLUSTER-NODE-B`) jest już wyłączone, a `ALPHA-LEAF-101` pozostaje trwale w stanie `DupMac(Frozen)`.'
        },
        {
          id: 'ms350-p3',
          label: 'Sprawdź `show nve multisite dci-links` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): łącza DCI na BGW są aktywne; przyczyną jest blokada duplikatu MAC w EVPN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms350-h1',
          label: 'Jednoczesne rozgłaszanie MAC `0050.5688.1042` z `DC-ALPHA` i `DC-BETA` uruchomiło tłumienie duplikatów MAC w EVPN (`5 przeniesień w 180s`), pozostawiając wpis w stanie `DupMac(Frozen)`.',
          feedback:
            'Potwierdzone: `show l2route evpn mac` pokazuje `Flags: DupMac(Frozen)` i komunikat `L2RIB_LOCAL_LEARNT_MAC_DUPLICATE`.'
        },
        {
          id: 'ms350-h2',
          label: '`ISN-RS-01` odrzucił trasy Type-2 dla `0050.5688.1042`, bo numer sekwencyjny przekroczył 4.',
          feedback:
            'Obalone: numery sekwencyjne rosną przy legalnych vMotion; zamrożenie nakłada lokalny L2RIB po 5 ruchach w 180 s.'
        },
        {
          id: 'ms350-h3',
          label: '`suppress-arp` w `VLAN 110` odrzucił ramkę GARP klastra.',
          feedback:
            'Obalone: `suppress-arp` nie ustawia flagi `DupMac(Frozen)` w L2RIB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms350-a1',
            label: 'Wyczyść zamrożony wpis (`clear l2route evpn mac 0050.5688.1042`) DOPIERO po upewnieniu się, że `CLUSTER-NODE-B` został odseparowany lub używa osobnego MAC, i zmigruj VIP-y międzyośrodkowe na L3/DNS.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: eliminuje źródło konfliktu MAC przed zdjęciem blokady L2RIB, zapobiegając natychmiastowemu nawrotowi.'
          },
          {
            id: 'ms350-a2',
            label: 'Wyłącz globalnie wykrywanie duplikatów MAC (`mac-duplicate-detection disable`) w `FAB-ALPHA` i `FAB-BETA`.',
            feedback:
              'Niebezpieczne: znosi ochronę przed rzeczywistymi pętlami L2 w sieci Multi-Site, grożąc burzą BUM.'
          },
          {
            id: 'ms350-a3',
            label: 'Zrestartuj `ALPHA-LEAF-101`, gdy `CLUSTER-NODE-B` wciąż utrzymuje `0050.5688.1042`.',
            feedback:
              'Destrukcyjne i bezcelowe: odetnie lokalne serwery i nie usunie konfliktu MAC między ośrodkami.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `CLUSTER-NODE-B` na `BETA-LEAF-201` zwolnił `0050.5688.1042` przed zdjęciem blokady.',
          'Sprawdź `show l2route evpn mac all` na `ALPHA-LEAF-101` i `BETA-LEAF-201` po wyczyszczeniu.'
        ],
        riskWarning:
          'Wyczyszczenie `DupMac(Frozen)`, gdy oba ośrodki nadal wysyłają `0050.5688.1042`, wywoła kolejną blokadę po 5 ruchach w kilka sekund.',
        preventionSummary:
          'Zakaż współdzielenia identycznych wirtualnych MAC active-active nad rozciągniętymi L2VNI; wymagaj VIP-ów L3 (`BGP`/`GSLB`) lub unikatowych MAC per lokalizacja.'
      }
    }
  });

  // 351. EVPN Multi-Site Control-Plane: eBGP maximum-prefix limit tripped on ALPHA-BGW-01
  addSim({
    id: 'ms-sim-351',
    en: {
      title: 'ALPHA-BGW-01 Drops eBGP EVPN Peering to ISN-RS-01 Minutes After DR-GAMMA Routing Cutover',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Moments after a DR routing change in `DR-GAMMA` for `TENANT-ERP` (`L3VNI 50100`), `ALPHA-BGW-01`’s eBGP `l2vpn evpn` session to `ISN-RS-01` tore down and remains in `Idle (PfxCt)`, halting Multi-Site updates via `ISN-RS-01`.',
        reportedTopology:
          '`GAMMA-LEAF-301` -> `GAMMA-BGW-01` -> `ISN-RS-01` (`172.31.0.11`) -> `ALPHA-BGW-01` (`10.100.0.201`, `maximum-prefix 500`).',
        initialConstraints:
          'Do not blindly raise `maximum-prefix` to unlimited without finding what injected hundreds of unexpected prefixes into `L2VPN EVPN`.'
      },
      stage2Probes: [
        {
          id: 'ms351-p1',
          label: 'Inspect `show bgp l2vpn evpn neighbors 172.31.0.11` reset reason on `ALPHA-BGW-01` and Type-5 prefix count on `ISN-RS-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.11 | include Idle|Prefix|Notification\nISN-RS-01# show bgp l2vpn evpn summary\nISN-RS-01# show bgp l2vpn evpn route-type 5 | include 10.230.100.1 | count',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.11 | include Idle|Prefix|Notification\n' +
            '  BGP state = Idle (PfxCt)\n' +
            '  Last reset 00:04:12, due to BGP Notification sent, exceeding max-prefix limit (500)\n' +
            'ISN-RS-01# show bgp l2vpn evpn route-type 5 | include 10.230.100.1 | count\n' +
            '  412  ! DR-GAMMA suddenly injected 412 /32 static/connected host routes into TENANT-ERP!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BGW-01` tripped `maximum-prefix 500` (`Idle (PfxCt)`) because `DR-GAMMA` injected 412 unexpected `/32` Type-5 routes (e.g., `redistribute direct` without a route-map) into `TENANT-ERP`, pushing total Multi-Site EVPN routes past 500.'
        },
        {
          id: 'ms351-p2',
          label: 'Inspect `router bgp 65300` `vrf TENANT-ERP` redistribution config on `GAMMA-LEAF-301`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-LEAF-301# show running-config router bgp 65300 | section vrf TENANT-ERP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vrf TENANT-ERP\n' +
            '  address-family ipv4 unicast\n' +
            '    redistribute direct route-map RM-PERMIT-ALL   <-- Leaked all /32 host/PTP interfaces into Type-5!',
          analysis:
            'Confirms an unguarded `redistribute direct route-map RM-PERMIT-ALL` on `GAMMA-LEAF-301` flooded `/32` routes across the Multi-Site control plane.'
        },
        {
          id: 'ms351-p3',
          label: 'Verify physical `DCI-CARRIER-A` link counters on `ALPHA-BGW-01` `Eth1/1`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/1 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1  0  0  0  0',
          analysis:
            'Low-signal detour (+4 min MTTR): `DCI-CARRIER-A` optics are clean; BGP dropped via `Idle (PfxCt)` administrative protection.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms351-h1',
          label: 'An unfiltered `redistribute direct` on `GAMMA-LEAF-301` injected 412 `/32` Type-5 routes into `TENANT-ERP`, tripping `ALPHA-BGW-01`’s `maximum-prefix 500` threshold (`Idle (PfxCt)`).',
          isCorrect: true,
          feedback:
            'Confirmed: `ALPHA-BGW-01` logs `exceeding max-prefix limit (500)` (`Idle (PfxCt)`) while `ISN-RS-01` counts 412 Type-5 routes from `DR-GAMMA` (`redistribute direct route-map RM-PERMIT-ALL`).'
        },
        {
          id: 'ms351-h2',
          label: 'A DDoS attack from `DCI-CARRIER-A` spoofed BGP packets toward TCP 179.',
          isCorrect: false,
          feedback:
            'Disproved: `BGP Notification sent, exceeding max-prefix limit` comes from legitimate reflected EVPN prefixes inside the established session.'
        },
        {
          id: 'ms351-h3',
          label: '`ISN-RS-01` is sending duplicate copies of every `DC-BETA` route with unique RDs.',
          isCorrect: false,
          feedback:
            'Disproved: The prefix surge originates specifically from `DR-GAMMA` (`10.230.100.1`), totaling 412 Type-5 routes.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms351-a1',
            label: 'Remove `maximum-prefix` entirely from all BGWs and clear BGP.',
            isSafe: false,
            feedback:
              'Dangerous: removes critical control-plane blast-radius protection without stopping the `/32` route leak from `DR-GAMMA`.'
          },
          {
            id: 'ms351-a2',
            label: 'Replace `RM-PERMIT-ALL` on `GAMMA-LEAF-301` with a strict prefix-list / `route-tag` filter allowing only intended `TENANT-ERP` SVI/LAN subnets, confirm Type-5 count drops back to baseline, and clear `Idle (PfxCt)` (`clear bgp l2vpn evpn 172.31.0.11`) on `ALPHA-BGW-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: stops the rogue `/32` redistribution leak at the source in `DR-GAMMA` before cleanly recovering the protected `ALPHA-BGW-01` BGP session.'
          },
          {
            id: 'ms351-a3',
            label: 'Filter out all `DR-GAMMA` ASN `65300` routes permanently on `ALPHA-BGW-01`.',
            isSafe: false,
            feedback:
              'Breaks DR failover: prevents `ALPHA-BGW-01` from receiving legitimate `DR-GAMMA` subnets.'
          }
        ],
        preconditions: [
          'Check `ALPHA-BGW-02` and `BETA-BGW-01/02` `show bgp l2vpn evpn summary` to ensure they are not also near `maximum-prefix` shutdown.',
          'Consider adding `warning-only` or calibrated headroom (`2000` with `80%` threshold warning) alongside strict ingress/egress prefix filtering.'
        ],
        riskWarning:
          'Clearing `Idle (PfxCt)` before removing the rogue redistribution on `GAMMA-LEAF-301` will immediately re-trip the `500` prefix limit.',
        fixCommands:
          '! Step 1: On GAMMA-LEAF-301, constrain redistribution\n' +
          'configure terminal\n' +
          ' ip prefix-list PL-ERP-GAMMA permit 10.110.0.0/24\n' +
          ' ip prefix-list PL-ERP-GAMMA permit 10.231.0.0/24\n' +
          ' route-map RM-ERP-REDIST permit 10\n' +
          '  match ip address prefix-list PL-ERP-GAMMA\n' +
          ' router bgp 65300\n' +
          '  vrf TENANT-ERP\n' +
          '   address-family ipv4 unicast\n' +
          '    redistribute direct route-map RM-ERP-REDIST\n' +
          'end\n' +
          '! Step 2: On ALPHA-BGW-01, recover peer after verifying ISN count < 500\n' +
          'clear bgp l2vpn evpn 172.31.0.11',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65300\n' +
          '  vrf TENANT-ERP\n' +
          '   address-family ipv4 unicast\n' +
          '    redistribute direct route-map RM-PERMIT-ALL\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ISN-RS-01# show bgp l2vpn evpn route-type 5 | include 10.230.100.1 | count\n' +
          '  4\n' +
          'ALPHA-BGW-01# show bgp l2vpn evpn summary | include 172.31.0.11\n' +
          '172.31.0.11  4  65099  184  176  0  0  00:00:31  192',
        preventionSummary:
          'Ban `RM-PERMIT-ALL` redistribution in NDFC templates and apply explicit outbound Type-5 prefix-lists on BGWs alongside `maximum-prefix <limit> 80 restart 5`.'
      }
    },
    uk: {
      title: 'ALPHA-BGW-01 розриває піринг eBGP EVPN з ISN-RS-01 через хвилини після перемикання маршрутизації DR-GAMMA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після зміни маршрутизації в `DR-GAMMA` для `TENANT-ERP` (`L3VNI 50100`) сесія eBGP `l2vpn evpn` на `ALPHA-BGW-01` до `ISN-RS-01` впала і залишається в стані `Idle (PfxCt)`, зупинивши оновлення Multi-Site через `ISN-RS-01`.',
        reportedTopology:
          '`GAMMA-LEAF-301` -> `GAMMA-BGW-01` -> `ISN-RS-01` (`172.31.0.11`) -> `ALPHA-BGW-01` (`10.100.0.201`, `maximum-prefix 500`).',
        initialConstraints:
          'Не знімайте ліміт `maximum-prefix` наосліп, доки не зʼясуєте, що саме вкинуло сотні несподіваних префіксів у `L2VPN EVPN`.'
      },
      stage2Probes: [
        {
          id: 'ms351-p1',
          label: 'Перевірити причину скидання `show bgp l2vpn evpn neighbors 172.31.0.11` на `ALPHA-BGW-01` і кількість Type-5 на `ISN-RS-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-BGW-01` перевищив ліміт `maximum-prefix 500` (`Idle (PfxCt)`), оскільки `DR-GAMMA` інжектував 412 неочікуваних маршрутів `/32` Type-5 у `TENANT-ERP`.'
        },
        {
          id: 'ms351-p2',
          label: 'Перевірити конфігурацію редистрибуції у `vrf TENANT-ERP` на `GAMMA-LEAF-301`',
          analysis:
            'Підтверджує, що невідфільтрована команда `redistribute direct route-map RM-PERMIT-ALL` на `GAMMA-LEAF-301` затопила Multi-Site хост-маршрутами `/32`.'
        },
        {
          id: 'ms351-p3',
          label: 'Перевірити лічильники помилок фізичного порту `Eth1/1` (`DCI-CARRIER-A`) на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): оптика `DCI-CARRIER-A` чиста; BGP розірвав сесію адміністративним захистом `Idle (PfxCt)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms351-h1',
          label: 'Невідфільтрована `redistribute direct` на `GAMMA-LEAF-301` інжектувала 412 маршрутів `/32` Type-5 у `TENANT-ERP`, спрацювавши на ліміті `maximum-prefix 500` (`Idle (PfxCt)`) на `ALPHA-BGW-01`.',
          feedback:
            'Підтверджено: `ALPHA-BGW-01` логує `exceeding max-prefix limit (500)`, а `ISN-RS-01` показує 412 маршрутів Type-5 із `DR-GAMMA`.'
        },
        {
          id: 'ms351-h2',
          label: 'DDoS-атака через `DCI-CARRIER-A` підробляє BGP-пакети на порт TCP 179.',
          feedback:
            'Спростовано: `BGP Notification sent, exceeding max-prefix limit` викликана легітимними віддзеркаленими префіксами EVPN усередині активної сесії.'
        },
        {
          id: 'ms351-h3',
          label: '`ISN-RS-01` дублює кожен маршрут `DC-BETA` з різними RD.',
          feedback:
            'Спростовано: сплеск префіксів походить виключно з `DR-GAMMA` (`10.230.100.1`), даючи 412 маршрутів Type-5.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms351-a1',
            label: 'Повністю видалити `maximum-prefix` на всіх BGW і скинути BGP.',
            feedback:
              'Небезпечно: знімає захист від вибуху таблиць маршрутизації, не зупиняючи витік `/32` з `DR-GAMMA`.'
          },
          {
            id: 'ms351-a2',
            label: 'Замінити `RM-PERMIT-ALL` на `GAMMA-LEAF-301` суворим `prefix-list` лише для цільових підмереж `TENANT-ERP`, дочекатися падіння кількості Type-5 і зняти `Idle (PfxCt)` на `ALPHA-BGW-01`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває джерело витоку `/32` у `DR-GAMMA` перед безпечним відновленням захищеної сесії BGP.'
          },
          {
            id: 'ms351-a3',
            label: 'Назавжди заблокувати всі маршрути ASN `65300` (`DR-GAMMA`) на `ALPHA-BGW-01`.',
            feedback:
              'Ламає аварійне перемикання DR: `ALPHA-BGW-01` не зможе отримувати легітимні підмережі `DR-GAMMA`.'
          }
        ],
        preconditions: [
          'Перевірте `show bgp l2vpn evpn summary` на `ALPHA-BGW-02` і `BETA-BGW-01/02`, щоб переконатися, що вони також не близькі до вимкнення за `maximum-prefix`.',
          'Розгляньте використання `warning-only` або коректного запасу (`2000` із порогом `80%`) поряд із суворими фільтрами префіксів.'
        ],
        riskWarning:
          'Очищення `Idle (PfxCt)` до видалення помилкової редистрибуції на `GAMMA-LEAF-301` миттєво повторно перевищить ліміт `500`.',
        preventionSummary:
          'Забороніть `RM-PERMIT-ALL` у редистрибуції шаблонів NDFC і застосовуйте явні вихідні префікс-листи Type-5 на BGW разом із `maximum-prefix <limit> 80 restart 5`.'
      }
    },
    pl: {
      title: 'ALPHA-BGW-01 zrywa sesję eBGP EVPN do ISN-RS-01 kilka minut po przełączeniu routingu DR-GAMMA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Chwilę po zmianie routingu w `DR-GAMMA` dla `TENANT-ERP` (`L3VNI 50100`) sesja eBGP `l2vpn evpn` na `ALPHA-BGW-01` do `ISN-RS-01` zerwała się i tkwi w stanie `Idle (PfxCt)`, zatrzymując aktualizacje Multi-Site przez `ISN-RS-01`.',
        reportedTopology:
          '`GAMMA-LEAF-301` -> `GAMMA-BGW-01` -> `ISN-RS-01` (`172.31.0.11`) -> `ALPHA-BGW-01` (`10.100.0.201`, `maximum-prefix 500`).',
        initialConstraints:
          'Nie podnoś na ślepo `maximum-prefix` do nieskończoności bez znalezienia źródła setek niespodziewanych prefiksów w `L2VPN EVPN`.'
      },
      stage2Probes: [
        {
          id: 'ms351-p1',
          label: 'Sprawdź przyczynę resetu w `show bgp l2vpn evpn neighbors 172.31.0.11` na `ALPHA-BGW-01` i liczbę tras Type-5 na `ISN-RS-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-BGW-01` przekroczył limit `maximum-prefix 500` (`Idle (PfxCt)`), ponieważ `DR-GAMMA` wstrzyknęło 412 nieoczekiwanych tras `/32` Type-5 do `TENANT-ERP`.'
        },
        {
          id: 'ms351-p2',
          label: 'Sprawdź konfigurację redystrybucji w `vrf TENANT-ERP` na `GAMMA-LEAF-301`',
          analysis:
            'Potwierdza, że niefiltrowana komenda `redistribute direct route-map RM-PERMIT-ALL` na `GAMMA-LEAF-301` zalała sieć Multi-Site trasami `/32`.'
        },
        {
          id: 'ms351-p3',
          label: 'Sprawdź liczniki błędów fizycznych portu `Eth1/1` (`DCI-CARRIER-A`) na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): optyka `DCI-CARRIER-A` jest czysta; BGP zamknęło sesję przez mechanizm ochronny `Idle (PfxCt)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms351-h1',
          label: 'Niefiltrowane `redistribute direct` na `GAMMA-LEAF-301` wstrzyknęło 412 tras `/32` Type-5 do `TENANT-ERP`, przekraczając próg `maximum-prefix 500` (`Idle (PfxCt)`) na `ALPHA-BGW-01`.',
          feedback:
            'Potwierdzone: `ALPHA-BGW-01` raportuje `exceeding max-prefix limit (500)`, a `ISN-RS-01` zlicza 412 tras Type-5 z `DR-GAMMA`.'
        },
        {
          id: 'ms351-h2',
          label: 'Atak DDoS z `DCI-CARRIER-A` fałszuje pakiety BGP na port TCP 179.',
          feedback:
            'Obalone: `BGP Notification sent, exceeding max-prefix limit` pochodzi od legalnie odbitych prefiksów EVPN w ramach zestawionej sesji.'
        },
        {
          id: 'ms351-h3',
          label: '`ISN-RS-01` duplikuje każdą trasę `DC-BETA` z unikatowymi RD.',
          feedback:
            'Obalone: skok prefiksów pochodzi wyłącznie z `DR-GAMMA` (`10.230.100.1`), dając 412 tras Type-5.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms351-a1',
            label: 'Usuń całkowicie `maximum-prefix` na wszystkich BGW i zresetuj BGP.',
            feedback:
              'Niebezpieczne: wyłącza ochronę przed wyciekiem tablicy routingu bez zatrzymania powodzi `/32` z `DR-GAMMA`.'
          },
          {
            id: 'ms351-a2',
            label: 'Zastąp `RM-PERMIT-ALL` na `GAMMA-LEAF-301` ścisłą listą `prefix-list` tylko dla docelowych podsieci `TENANT-ERP`, potwierdź spadek liczby tras Type-5 i odblokuj `Idle (PfxCt)` na `ALPHA-BGW-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zatrzymuje wyciek `/32` u źródła w `DR-GAMMA` przed bezpiecznym odtworzeniem chronionej sesji BGP.'
          },
          {
            id: 'ms351-a3',
            label: 'Zablokuj na stałe wszystkie trasy ASN `65300` (`DR-GAMMA`) na `ALPHA-BGW-01`.',
            feedback:
              'Psuje przełączenie DR: uniemożliwia `ALPHA-BGW-01` odbieranie prawidłowych podsieci `DR-GAMMA`.'
          }
        ],
        preconditions: [
          'Sprawdź `show bgp l2vpn evpn summary` na `ALPHA-BGW-02` i `BETA-BGW-01/02`, czy także nie zbliżają się do limitu `maximum-prefix`.',
          'Rozważ ustawienie `warning-only` lub odpowiedniego marginesu (`2000` z ostrzeżeniem `80%`) obok ścisłego filtrowania prefiksów.'
        ],
        riskWarning:
          'Wyczyszczenie `Idle (PfxCt)` przed usunięciem błędnej redystrybucji na `GAMMA-LEAF-301` natychmiast ponownie wyzwoli limit `500`.',
        preventionSummary:
          'Zakaż używania `RM-PERMIT-ALL` przy redystrybucji w szablonach NDFC i stosuj jawne wychodzące prefix-listy Type-5 na BGW obok `maximum-prefix <limit> 80 restart 5`.'
      }
    }
  });

  // 352. Tenant Forwarding: Accidental L2 stretch on L3-only TENANT-OT-WMS causes cross-plant ARP/STP collisions
  addSim({
    id: 'ms-sim-352',
    en: {
      title: 'PLC Controllers in DC-ALPHA and DC-BETA Experience IP Conflicts After Warehouse VLAN Onboarding',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Ten minutes after provisioning a new OT PLC subnet in `DC-BETA` (`TENANT-OT-WMS`), shop-floor HMIs in `DC-ALPHA` (`10.120.0.10`) logged duplicate-IP ARP warnings and dropped connections to local PLCs—even though `DC-ALPHA` uses `10.120.0.0/24` and `DC-BETA` was designed to run isolated L2 (`10.220.0.0/24`).',
        reportedTopology:
          '`ALPHA-LEAF-102` (`VLAN 120`, `L2VNI 10120`) -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02` -> `BETA-LEAF-202` (`VLAN 220`, intended `L2VNI 10220`, `L3VNI 50200`).',
        initialConstraints:
          'Do not power off live shop-floor PLCs in `DC-ALPHA`; isolate why L2 frames or gateway MACs/ARPs are crossing between `DC-ALPHA` and `DC-BETA` in `TENANT-OT-WMS`.'
      },
      stage2Probes: [
        {
          id: 'ms352-p1',
          label: 'Inspect `interface nve1` L2VNI `10120` Multi-Site IR and `vlan 120/220` `vn-segment` on `BETA-BGW-01` and `BETA-LEAF-202`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show running-config interface nve1 | section 10120\nBETA-LEAF-202# show vlan id 120,220\nALPHA-LEAF-102# show l2route evpn mac-ip all | include 10.120.0',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show running-config interface nve1 | section 10120\n' +
            '  member vni 10120\n' +
            '    multisite ingress-replication   <-- L2VNI 10120 accidentally stretched across DCI!\n' +
            'BETA-LEAF-202# show vlan id 220\n' +
            '  VLAN 220 -> vn-segment 10120    <-- Mapped to ALPHA L2VNI 10120 instead of 10220!\n' +
            '! Overlapping OT device MAC/ARP or VRRP/gateway probes in L2VNI 10120 leak across plants!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BETA-LEAF-202` mapped `VLAN 220` to `L2VNI 10120` (instead of `10220`) AND `BETA-BGW-01` / `ALPHA-BGW-01` had `multisite ingress-replication` enabled on `10120`. This violated `TENANT-OT-WMS`’s L3-only inter-site architecture, bridging both plants’ OT broadcast domains into one L2 segment.'
        },
        {
          id: 'ms352-p2',
          label: 'Check `show bgp l2vpn evpn route-type 3` for `10120` on `ALPHA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn route-type 3 | include 10120',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '*> [3]:[0]:[32]:[10.200.100.1]/88  (L2VNI 10120 IMET from DC-BETA!)',
          analysis:
            'Confirms `DC-BETA` is advertising Type-3 IMET for `L2VNI 10120` across the DCI, merging `DC-ALPHA` and `DC-BETA` OT L2 domains.'
        },
        {
          id: 'ms352-p3',
          label: 'Inspect `TENANT-OT-WMS` `L3VNI 50200` `route-target` config on `ALPHA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show running-config vrf context TENANT-OT-WMS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vrf context TENANT-OT-WMS\n' +
            '  vni 50200\n' +
            '  route-target both 65000:50200 evpn',
          analysis:
            'Low-signal detour (+4 min MTTR): `L3VNI 50200` is configured properly for L3 inter-site routing; the unintended bridging comes from `L2VNI 10120` stretch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms352-h1',
          label: '`VLAN 220` in `DC-BETA` was bound to `L2VNI 10120` with `multisite ingress-replication` active on `L2VNI 10120`, unintentionally bridging `DC-ALPHA` and `DC-BETA` OT L2 domains in violation of L3-only isolation.',
          isCorrect: true,
          feedback:
            'Confirmed: `BETA-LEAF-202` maps `VLAN 220` to `vn-segment 10120` and both BGW pairs run `multisite ingress-replication` on `10120`, emitting Type-3 IMET across sites.'
        },
        {
          id: 'ms352-h2',
          label: '`L3VNI 50200` bridged L2 ARP frames between `10.120.0.0/24` and `10.220.0.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: L3VNIs only forward routed IP packets (Type-5 / Type-2 host /32) and never flood L2 ARP or broadcast frames.'
        },
        {
          id: 'ms352-h3',
          label: 'The duplicate-IP ARP alerts come from `FW-ALPHA-HA` proxy-ARP on `TENANT-SHARED`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-01` explicitly shows Type-3 IMET for `L2VNI 10120` coming from `10.200.100.1` (`DC-BETA`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms352-a1',
            label: 'Filter ARP broadcasts on `ALPHA-LEAF-102` `Eth1/10` with a MAC ACL.',
            isSafe: false,
            feedback:
              'Band-aid that breaks legitimate local PLC ARP while leaving `L2VNI 10120` illegally stretched across the DCI.'
          },
          {
            id: 'ms352-a2',
            label: 'Remove `multisite ingress-replication` from `L2VNI 10120` on all BGWs (`ALPHA`/`BETA`/`GAMMA`) immediately to sever the unintended L2 stretch, and re-provision `DC-BETA` `VLAN 220` onto its dedicated `L2VNI 10220` (routing inter-site strictly via `L3VNI 50200`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores strict L3-only inter-site isolation for `TENANT-OT-WMS` and isolates `VLAN 220` to `L2VNI 10220`.'
          },
          {
            id: 'ms352-a3',
            label: 'Renumber all `DC-ALPHA` PLCs from `10.120.0.0/24` to `10.121.0.0/24` live.',
            isSafe: false,
            feedback:
              'Massive outage to running manufacturing lines and fails to eliminate the illegal L2 stretch.'
          }
        ],
        preconditions: [
          'Verify `DC-BETA` `VLAN 220` hosts (`10.220.0.0/24`) are migrated cleanly to `vn-segment 10220` on `BETA-LEAF-201..204`.',
          'Confirm `TENANT-OT-WMS` inter-site L3 prefixes (`10.120.0.0/24` and `10.220.0.0/24`) continue advertising via `L3VNI 50200` Type-5 routes.'
        ],
        riskWarning:
          'Changing `vn-segment` on an active VLAN requires removing and re-attaching `Vlan220` briefly in `DC-BETA`; clear stale ARP/MAC caches on `DC-ALPHA` leaves after severing `multisite ingress-replication`.',
        fixCommands:
          '! On ALPHA-BGW-01/02 & BETA-BGW-01/02: disable L2 stretch on L2VNI 10120\n' +
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 10120\n' +
          '   no multisite ingress-replication\n' +
          'end\n' +
          '! On BETA-LEAF-202: assign VLAN 220 its dedicated L2VNI 10220\n' +
          'configure terminal\n' +
          ' vlan 220\n' +
          '  vn-segment 10220\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 10120\n' +
          '   multisite ingress-replication\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show bgp l2vpn evpn route-type 3 | include 10120\n' +
          '! 0 remote IMET routes from 10.200.100.1 for 10120\n' +
          'ALPHA-LEAF-102# show ip route vrf TENANT-OT-WMS 10.220.0.0/24\n' +
          '10.220.0.0/24, ubest/mbest: 2/0, *via 10.100.100.1%default, segid: 50200',
        preventionSummary:
          'Enforce `Multi-Site Overlay Extension = Disabled` on `TENANT-OT-WMS` L2 networks in `ND-CLUSTER-01` and maintain unique L2VNI allocation per site/VLAN.'
      }
    },
    uk: {
      title: 'Контролери ПЛК у DC-ALPHA та DC-BETA фіксують конфлікти IP після підключення складського VLAN',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Через 10 хвилин після запуску нової підмережі ПЛК OT у `DC-BETA` (`TENANT-OT-WMS`) панелі HMI у цеху `DC-ALPHA` (`10.120.0.10`) почали логувати дублікати IP в ARP і втрачати звʼязок із локальними ПЛК, хоча `DC-ALPHA` має `10.120.0.0/24`, а `DC-BETA` спроєктовано як ізольований L2 (`10.220.0.0/24`).',
        reportedTopology:
          '`ALPHA-LEAF-102` (`VLAN 120`, `L2VNI 10120`) -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02` -> `BETA-LEAF-202` (`VLAN 220`, плановий `L2VNI 10220`, `L3VNI 50200`).',
        initialConstraints:
          'Не вимикайте працюючі ПЛК у цеху `DC-ALPHA`; зʼясуйте, чому кадри L2 або ARP проникають між `DC-ALPHA` та `DC-BETA` у `TENANT-OT-WMS`.'
      },
      stage2Probes: [
        {
          id: 'ms352-p1',
          label: 'Перевірити `multisite ingress-replication` для `10120` на `BETA-BGW-01` і `vn-segment` `VLAN 220` на `BETA-LEAF-202`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `BETA-LEAF-202` мережу `VLAN 220` помилково привʼязали до `L2VNI 10120` замість `10220`, а на BGW увімкнули `multisite ingress-replication` для `10120`, обʼєднавши широкомовні домени OT двох заводів.'
        },
        {
          id: 'ms352-p2',
          label: 'Перевірити маршрути Type-3 IMET для `10120` на `ALPHA-BGW-01`',
          analysis:
            'Підтверджує, що `DC-BETA` оголошує Type-3 IMET для `L2VNI 10120` через DCI, зливаючи L2-домени OT.'
        },
        {
          id: 'ms352-p3',
          label: 'Перевірити конфігурацію `L3VNI 50200` у `TENANT-OT-WMS` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `L3VNI 50200` налаштований коректно для L3-маршрутизації; небажаний міст виникає саме через розтягнення `L2VNI 10120`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms352-h1',
          label: '`VLAN 220` у `DC-BETA` привʼязали до `L2VNI 10120` з активним `multisite ingress-replication`, ненавмисно зʼєднавши L2-домени OT у `DC-ALPHA` та `DC-BETA` всупереч архітектурі L3-only.',
          feedback:
            'Підтверджено: `BETA-LEAF-202` відображає `VLAN 220` на `vn-segment 10120`, а обидві пари BGW поширюють Type-3 IMET для `10120`.'
        },
        {
          id: 'ms352-h2',
          label: '`L3VNI 50200` перекидає L2 ARP-кадри між `10.120.0.0/24` та `10.220.0.0/24`.',
          feedback:
            'Спростовано: L3VNI передає лише маршрутизовані IP-пакети і ніколи не заливає L2 ARP або broadcast.'
        },
        {
          id: 'ms352-h3',
          label: 'Попередження про дублікати IP надходять від proxy-ARP на `FW-ALPHA-HA` у `TENANT-SHARED`.',
          feedback:
            'Спростовано: `ALPHA-BGW-01` прямо показує Type-3 IMET для `L2VNI 10120` від `10.200.100.1` (`DC-BETA`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms352-a1',
            label: 'Відфільтрувати ARP MAC-ACL-ом на `ALPHA-LEAF-102` `Eth1/10`.',
            feedback:
              'Тимчасова латка, яка зламає локальний ARP ПЛК і залишить `L2VNI 10120` розтягнутим через DCI.'
          },
          {
            id: 'ms352-a2',
            label: 'Негайно видалити `multisite ingress-replication` із `L2VNI 10120` на всіх BGW (`ALPHA`/`BETA`/`GAMMA`), перепризначити `VLAN 220` у `DC-BETA` на власний `L2VNI 10220` і маршрутизувати між майданчиками виключно через `L3VNI 50200`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює сувору L3-only міжмайданчикову ізоляцію для `TENANT-OT-WMS` і відокремлює `VLAN 220` у `L2VNI 10220`.'
          },
          {
            id: 'ms352-a3',
            label: 'Наживо переадресувати всі ПЛК `DC-ALPHA` з `10.120.0.0/24` на `10.121.0.0/24`.',
            feedback:
              'Масштабна зупинка виробничих ліній, яка не усуває нелегальне L2-розтягнення.'
          }
        ],
        preconditions: [
          'Переконайтеся, що хости `VLAN 220` (`10.220.0.0/24`) переведені на `vn-segment 10220` на всіх `BETA-LEAF-201..204`.',
          'Перевірте, що L3-префікси `10.120.0.0/24` та `10.220.0.0/24` продовжують анонсуватися через Type-5 у `L3VNI 50200`.'
        ],
        riskWarning:
          'Зміна `vn-segment` на активному VLAN потребує короткочасної перепривʼязки `Vlan220` у `DC-BETA`; очистьте застарілі кеші ARP/MAC на leaf-комутаторах `DC-ALPHA`.',
        preventionSummary:
          'Увімкніть `Multi-Site Overlay Extension = Disabled` для L2-мереж `TENANT-OT-WMS` у `ND-CLUSTER-01` і дотримуйтеся унікального виділення L2VNI для кожного майданчика.'
      }
    },
    pl: {
      title: 'Sterowniki PLC w DC-ALPHA i DC-BETA zgłaszają konflikty IP po dodaniu magazynowego VLAN-u',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Dziesięć minut po uruchomieniu nowej podsieci OT PLC w `DC-BETA` (`TENANT-OT-WMS`) panele HMI w `DC-ALPHA` (`10.120.0.10`) zaczęły logować ostrzeżenia duplikatów IP ARP i zrywać sesje z lokalnymi PLC — mimo że `DC-ALPHA` ma `10.120.0.0/24`, a `DC-BETA` miało działać jako izolowane L2 (`10.220.0.0/24`).',
        reportedTopology:
          '`ALPHA-LEAF-102` (`VLAN 120`, `L2VNI 10120`) -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02` -> `BETA-LEAF-202` (`VLAN 220`, docelowy `L2VNI 10220`, `L3VNI 50200`).',
        initialConstraints:
          'Nie wyłączaj pracujących PLC w hali `DC-ALPHA`; ustal, dlaczego ramki L2 lub ARP przechodzą między `DC-ALPHA` i `DC-BETA` w `TENANT-OT-WMS`.'
      },
      stage2Probes: [
        {
          id: 'ms352-p1',
          label: 'Sprawdź `multisite ingress-replication` dla `10120` na `BETA-BGW-01` oraz `vn-segment` dla `VLAN 220` na `BETA-LEAF-202`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BETA-LEAF-202` przypisał `VLAN 220` do `L2VNI 10120` zamiast `10220`, a BGW miały włączone `multisite ingress-replication` dla `10120`, łącząc domeny rozgłoszeniowe OT obu zakładów.'
        },
        {
          id: 'ms352-p2',
          label: 'Sprawdź trasy Type-3 IMET dla `10120` na `ALPHA-BGW-01`',
          analysis:
            'Potwierdza rozgłaszanie Type-3 IMET dla `L2VNI 10120` z `DC-BETA` przez DCI, łącząc domeny L2 OT.'
        },
        {
          id: 'ms352-p3',
          label: 'Sprawdź konfigurację `L3VNI 50200` w `TENANT-OT-WMS` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `L3VNI 50200` działa poprawnie dla routingu L3; niepożądany most wynika z rozciągnięcia `L2VNI 10120`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms352-h1',
          label: '`VLAN 220` w `DC-BETA` podpięto do `L2VNI 10120` z aktywnym `multisite ingress-replication`, nieumyślnie mostkując domeny L2 OT między `DC-ALPHA` i `DC-BETA` wbrew izolacji L3-only.',
          feedback:
            'Potwierdzone: `BETA-LEAF-202` mapuje `VLAN 220` na `vn-segment 10120`, a oba BGW rozsyłają Type-3 IMET dla `10120`.'
        },
        {
          id: 'ms352-h2',
          label: '`L3VNI 50200` mostkuje ramki L2 ARP między `10.120.0.0/24` a `10.220.0.0/24`.',
          feedback:
            'Obalone: L3VNI przekazuje tylko trasowane pakiety IP i nigdy nie zalewa L2 ARP ani broadcastu.'
        },
        {
          id: 'ms352-h3',
          label: 'Alerty duplikacji IP pochodzą z proxy-ARP na `FW-ALPHA-HA` w `TENANT-SHARED`.',
          feedback:
            'Obalone: `ALPHA-BGW-01` wprost pokazuje trasy Type-3 IMET dla `L2VNI 10120` z `10.200.100.1` (`DC-BETA`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms352-a1',
            label: 'Odfiltruj rozgłoszenia ARP za pomocą MAC ACL na `ALPHA-LEAF-102` `Eth1/10`.',
            feedback:
              'Prowizorka psująca lokalny ARP sterowników PLC i pozostawiająca nielegalne rozciągnięcie `L2VNI 10120`.'
          },
          {
            id: 'ms352-a2',
            label: 'Natychmiast usuń `multisite ingress-replication` z `L2VNI 10120` na wszystkich BGW (`ALPHA`/`BETA`/`GAMMA`), przepnij `VLAN 220` w `DC-BETA` na dedykowany `L2VNI 10220` i utrzymuj komunikację między zakładami wyłącznie przez `L3VNI 50200`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca ścisłą izolację L3-only dla `TENANT-OT-WMS` i wydziela `VLAN 220` do `L2VNI 10220`.'
          },
          {
            id: 'ms352-a3',
            label: 'Przeadresuj na żywo wszystkie PLC w `DC-ALPHA` z `10.120.0.0/24` na `10.121.0.0/24`.',
            feedback:
              'Ogromna awaria pracujących linii produkcyjnych, nieusuwająca niepożądanego mostu L2.'
          }
        ],
        preconditions: [
          'Zweryfikuj spójne przeniesienie hostów `VLAN 220` (`10.220.0.0/24`) na `vn-segment 10220` na wszystkich `BETA-LEAF-201..204`.',
          'Potwierdź, że prefiksy L3 `10.120.0.0/24` i `10.220.0.0/24` nadal rozgłaszają się przez Type-5 w `L3VNI 50200`.'
        ],
        riskWarning:
          'Zmiana `vn-segment` na aktywnym VLAN-ie wymaga chwilowego przeładowania powiązania `Vlan220` w `DC-BETA`; wyczyść stare wpisy ARP/MAC na leafach `DC-ALPHA`.',
        preventionSummary:
          'Wymuś `Multi-Site Overlay Extension = Disabled` dla sieci L2 `TENANT-OT-WMS` w `ND-CLUSTER-01` i stosuj unikatową numerację L2VNI per lokalizacja.'
      }
    }
  });

  // 353. Tenant Forwarding: One-way route leaking between TENANT-ERP and TENANT-SHARED
  addSim({
    id: 'ms-sim-353',
    en: {
      title: 'New DC-BETA ERP App Subnet 10.211.0.0/24 Cannot Reach Shared Active Directory in DC-ALPHA',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Workloads in `DC-ALPHA` (`10.111.0.0/24`, `TENANT-ERP`) authenticate cleanly against `DC-ALPHA` Shared Services DNS/AD (`10.250.10.25`, `TENANT-SHARED`). After provisioning `10.211.0.0/24` (`TENANT-ERP`) in `DC-BETA`, servers there have `10.250.10.0/24` in their VRF routing table, yet every DNS/LDAP request times out.',
        reportedTopology:
          '`BETA-LEAF-201` (`10.211.0.0/24`, `TENANT-ERP` `L3VNI 50100`) -> `BETA-BGW-01` <-> `ALPHA-BGW-01` <-> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED` `L3VNI 50900`).',
        initialConstraints:
          'Do not merge `TENANT-ERP` and `TENANT-SHARED` into a single VRF or leak `TENANT-OT-WMS` routes into `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms353-p1',
          label: 'Inspect `show ip route vrf TENANT-SHARED 10.211.0.0/24` and `export/import` route-maps on `ALPHA-BGW-01` and `ALPHA-LEAF-103`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-103# show ip route vrf TENANT-SHARED 10.211.0.0/24\nALPHA-LEAF-103# show ip route vrf TENANT-SHARED 10.111.0.0/24\nALPHA-LEAF-103# show running-config | section RM-SHARED-IMPORT|TENANT-SHARED',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-103# show ip route vrf TENANT-SHARED 10.111.0.0/24\n' +
            '10.111.0.0/24, ubest/mbest: 2/0, via 10.100.1.101 (evpn) segid: 50100\n' +
            'ALPHA-LEAF-103# show ip route vrf TENANT-SHARED 10.211.0.0/24\n' +
            '% Route not found\n' +
            'ALPHA-LEAF-103# show running-config | section RM-SHARED-IMPORT|TENANT-SHARED\n' +
            'vrf context TENANT-SHARED\n' +
            '  address-family ipv4 unicast\n' +
            '    import map RM-SHARED-IMPORT\n' +
            '    route-target import 65000:50100 evpn\n' +
            'ip prefix-list PL-ERP-CONSUMERS permit 10.110.0.0/24\n' +
            'ip prefix-list PL-ERP-CONSUMERS permit 10.111.0.0/24\n' +
            '! 10.211.0.0/24 was never added to PL-ERP-CONSUMERS!',
          analysis:
            'High-signal isolation (+2 min MTTR): `TENANT-ERP` imports `65000:50900` (`TENANT-SHARED`), so `10.211.0.0/24` learns `10.250.10.25` and sends DNS/LDAP packets forward. However, `TENANT-SHARED` uses `import map RM-SHARED-IMPORT` matching `PL-ERP-CONSUMERS`, which lacks `10.211.0.0/24`, dropping the return path.'
        },
        {
          id: 'ms353-p2',
          label: 'Verify `show ip route vrf TENANT-ERP 10.250.10.0/24` on `BETA-LEAF-201`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-LEAF-201# show ip route vrf TENANT-ERP 10.250.10.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.250.10.0/24, ubest/mbest: 2/0, via 10.200.100.1%default, segid: 50900',
          analysis:
            'Confirms the forward path from `DC-BETA` `TENANT-ERP` to `TENANT-SHARED` is present, pinning the blackhole strictly on the return route in `TENANT-SHARED`.'
        },
        {
          id: 'ms353-p3',
          label: 'Check `ISN-RS-01` EVPN table for `10.211.0.0/24`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ISN-RS-01# show bgp l2vpn evpn 10.211.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Path 1: 10.200.100.1 (best), RT:65000:50100',
          analysis:
            'Low-signal detour (+4 min MTTR): `10.211.0.0/24` propagates cleanly across the Multi-Site control plane; `TENANT-SHARED` simply rejects it at local VRF import.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms353-h1',
          label: 'Shared-services `import map RM-SHARED-IMPORT` (`PL-ERP-CONSUMERS`) in `vrf TENANT-SHARED` omits `10.211.0.0/24`, causing one-way leaking where `DC-BETA` reaches `10.250.10.25` forward but `TENANT-SHARED` has no return route.',
          isCorrect: true,
          feedback:
            'Confirmed: `10.111.0.0/24` is in `PL-ERP-CONSUMERS` and routes cleanly in `TENANT-SHARED`, while `10.211.0.0/24` is absent from `PL-ERP-CONSUMERS`.'
        },
        {
          id: 'ms353-h2',
          label: '`BETA-BGW-01` failed to advertise `10.211.0.0/24` with `RT:65000:50100`.',
          isCorrect: false,
          feedback:
            'Disproved: `ISN-RS-01` confirms `10.211.0.0/24` is advertised with `RT:65000:50100`.'
        },
        {
          id: 'ms353-h3',
          label: '`TENANT-SHARED` must have `Vlan211` created on `ALPHA-LEAF-103`.',
          isCorrect: false,
          feedback:
            'Disproved: EVPN VRF route leaking works purely over L3VNI (`50100` <-> `50900`) without extending consumer L2 VLANs onto `ALPHA-LEAF-103`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms353-a1',
            label: 'Remove `import map RM-SHARED-IMPORT` from `vrf TENANT-SHARED` completely.',
            isSafe: false,
            feedback:
              'Security risk: opens `TENANT-SHARED` to import every prefix exported by `65000:50100` without consumer prefix validation.'
          },
          {
            id: 'ms353-a2',
            label: 'Add `10.211.0.0/24` to `ip prefix-list PL-ERP-CONSUMERS` on `TENANT-SHARED` hosting leaves/BGWs (e.g., `ALPHA-LEAF-103/104` and `BETA-LEAF-203/204`), verify `10.211.0.0/24` installs in `vrf TENANT-SHARED` (`segid: 50100`), and test bidirectional AD/DNS from `DC-BETA`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes symmetric shared-services route leaking for `10.211.0.0/24` while preserving strict prefix-list consumer control.'
          },
          {
            id: 'ms353-a3',
            label: 'Move `10.211.0.0/24` out of `TENANT-ERP` and put it directly into `TENANT-SHARED`.',
            isSafe: false,
            feedback:
              'Breaks tenant isolation: exposes ERP application tier directly to every shared-services host and other tenants.'
          }
        ],
        preconditions: [
          'Verify `PL-SHARED-EXPORT` (or `export map`) in `TENANT-SHARED` does not inadvertently re-export `TENANT-ERP` prefixes into `TENANT-OT-WMS`.',
          'Update `PL-ERP-CONSUMERS` across all `TENANT-SHARED` leaves in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA` for consistency.'
        ],
        riskWarning:
          'Modifying `PL-ERP-CONSUMERS` immediately permits `10.211.0.0/24` into `TENANT-SHARED` FIB; double-check the exact `/24` mask so no broader supernet is leaked.',
        fixCommands:
          'configure terminal\n' +
          ' ip prefix-list PL-ERP-CONSUMERS permit 10.211.0.0/24\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no ip prefix-list PL-ERP-CONSUMERS permit 10.211.0.0/24\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show ip route vrf TENANT-SHARED 10.211.0.0/24\n' +
          '10.211.0.0/24, ubest/mbest: 2/0, via 10.100.100.1%default (evpn) segid: 50100\n' +
          '! DNS (UDP/53) and LDAP (TCP/389) from 10.211.0.15 to 10.250.10.25 succeed',
        preventionSummary:
          'Treat every new consumer subnet onboarding as a two-sided checklist: consumer VRF imports `TENANT-SHARED` AND `TENANT-SHARED` `PL-*-CONSUMERS` explicitly authorizes the consumer `/24`.'
      }
    },
    uk: {
      title: 'Нова підмережа ERP 10.211.0.0/24 у DC-BETA не має доступу до спільного Active Directory у DC-ALPHA',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Сервери `DC-ALPHA` (`10.111.0.0/24`, `TENANT-ERP`) без проблем проходять автентифікацію на спільному DNS/AD (`10.250.10.25`, `TENANT-SHARED`). Після запуску `10.211.0.0/24` (`TENANT-ERP`) у `DC-BETA` тамтешні сервери бачать `10.250.10.0/24` у таблиці VRF, але кожен запит DNS/LDAP завершується таймаутом.',
        reportedTopology:
          '`BETA-LEAF-201` (`10.211.0.0/24`, `TENANT-ERP` `L3VNI 50100`) -> `BETA-BGW-01` <-> `ALPHA-BGW-01` <-> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED` `L3VNI 50900`).',
        initialConstraints:
          'Не обʼєднуйте `TENANT-ERP` та `TENANT-SHARED` в один VRF і не допускайте витоку маршрутів `TENANT-OT-WMS` у `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms353-p1',
          label: 'Перевірити `show ip route vrf TENANT-SHARED 10.211.0.0/24` та `import map` на `ALPHA-LEAF-103`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `TENANT-ERP` імпортує `65000:50900`, тому пакети доходять до `10.250.10.25`. Але `TENANT-SHARED` використовує `import map RM-SHARED-IMPORT` із префікс-листом `PL-ERP-CONSUMERS`, куди не додали `10.211.0.0/24`, блокуючи зворотний маршрут.'
        },
        {
          id: 'ms353-p2',
          label: 'Перевірити `show ip route vrf TENANT-ERP 10.250.10.0/24` на `BETA-LEAF-201`',
          analysis:
            'Підтверджує наявність прямого маршруту з `DC-BETA` `TENANT-ERP` до `TENANT-SHARED`, локалізуючи розрив виключно на зворотному шляху.'
        },
        {
          id: 'ms353-p3',
          label: 'Перевірити таблицю EVPN на `ISN-RS-01` для `10.211.0.0/24`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `10.211.0.0/24` коректно поширюється між майданчиками; його відхиляє саме локальний імпорт у `TENANT-SHARED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms353-h1',
          label: 'Політика `import map RM-SHARED-IMPORT` (`PL-ERP-CONSUMERS`) у `vrf TENANT-SHARED` не містить `10.211.0.0/24`, спричиняючи односторонній маршрутний обмін без зворотного шляху.',
          feedback:
            'Підтверджено: `10.111.0.0/24` є у `PL-ERP-CONSUMERS` і маршрутизується, тоді як `10.211.0.0/24` відсутня.'
        },
        {
          id: 'ms353-h2',
          label: '`BETA-BGW-01` не анонсує `10.211.0.0/24` із `RT:65000:50100`.',
          feedback:
            'Спростовано: `ISN-RS-01` підтверджує анонс `10.211.0.0/24` із `RT:65000:50100`.'
        },
        {
          id: 'ms353-h3',
          label: 'Потрібно створити `Vlan211` у `TENANT-SHARED` на `ALPHA-LEAF-103`.',
          feedback:
            'Спростовано: між-VRF витік маршрутів у EVPN працює суто на рівні L3VNI без розтягування VLAN споживача.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms353-a1',
            label: 'Повністю прибрати `import map RM-SHARED-IMPORT` із `vrf TENANT-SHARED`.',
            feedback:
              'Ризик безпеки: відкриє `TENANT-SHARED` для імпорту будь-яких префіксів `65000:50100` без контролю.'
          },
          {
            id: 'ms353-a2',
            label: 'Додати `10.211.0.0/24` до `ip prefix-list PL-ERP-CONSUMERS` на вузлах, що обслуговують `TENANT-SHARED`, перевірити інсталяцію маршруту в `vrf TENANT-SHARED` (`segid: 50100`) і протестувати AD/DNS із `DC-BETA`.',
            feedback:
              'Затверджене детерміноване виправлення: замикає симетричний доступ до спільних сервісів для `10.211.0.0/24` зі збереженням контролю через `prefix-list`.'
          },
          {
            id: 'ms353-a3',
            label: 'Перенести `10.211.0.0/24` із `TENANT-ERP` безпосередньо до `TENANT-SHARED`.',
            feedback:
              'Порушує ізоляцію тенантів: відкриває рівень додатків ERP усім спільним сервісам та іншим тенантам.'
          }
        ],
        preconditions: [
          'Перевірте, що `export map` у `TENANT-SHARED` не переекспортує маршрути `TENANT-ERP` у `TENANT-OT-WMS`.',
          'Оновіть `PL-ERP-CONSUMERS` узгоджено на всіх leaf-комутаторах із `TENANT-SHARED` у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.'
        ],
        riskWarning:
          'Зміна `PL-ERP-CONSUMERS` миттєво дозволить `10.211.0.0/24` у FIB `TENANT-SHARED`; перевірте точну маску `/24`.',
        preventionSummary:
          'Використовуйте двосторонній чеклист підключення нових підмереж до спільних сервісів: імпорт у VRF споживача + дозвіл у `PL-*-CONSUMERS` на `TENANT-SHARED`.'
      }
    },
    pl: {
      title: 'Nowa podsieć ERP 10.211.0.0/24 w DC-BETA nie osiąga współdzielonego Active Directory w DC-ALPHA',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Serwery w `DC-ALPHA` (`10.111.0.0/24`, `TENANT-ERP`) uwierzytelniają się poprawnie w współdzielonym DNS/AD (`10.250.10.25`, `TENANT-SHARED`). Po uruchomieniu `10.211.0.0/24` (`TENANT-ERP`) w `DC-BETA` tamtejsze hosty widzą `10.250.10.0/24` w tabeli VRF, lecz każde żądanie DNS/LDAP wygasa.',
        reportedTopology:
          '`BETA-LEAF-201` (`10.211.0.0/24`, `TENANT-ERP` `L3VNI 50100`) -> `BETA-BGW-01` <-> `ALPHA-BGW-01` <-> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED` `L3VNI 50900`).',
        initialConstraints:
          'Nie łącz `TENANT-ERP` i `TENANT-SHARED` w jeden VRF ani nie dopuść do wycieku tras `TENANT-OT-WMS` do `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms353-p1',
          label: 'Sprawdź `show ip route vrf TENANT-SHARED 10.211.0.0/24` oraz `import map` na `ALPHA-LEAF-103`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `TENANT-ERP` importuje `65000:50900`, więc ruch wychodzi do `10.250.10.25`. Jednak `TENANT-SHARED` stosuje `import map RM-SHARED-IMPORT` z listą `PL-ERP-CONSUMERS`, w której zabrakło `10.211.0.0/24`, blokując trasę powrotną.'
        },
        {
          id: 'ms353-p2',
          label: 'Sprawdź `show ip route vrf TENANT-ERP 10.250.10.0/24` na `BETA-LEAF-201`',
          analysis:
            'Potwierdza obecność ścieżki w przód z `DC-BETA` `TENANT-ERP` do `TENANT-SHARED`, lokalizując brak wyłącznie na drodze powrotnej.'
        },
        {
          id: 'ms353-p3',
          label: 'Sprawdź tabelę EVPN na `ISN-RS-01` dla `10.211.0.0/24`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `10.211.0.0/24` rozgłasza się poprawnie między ośrodkami; jest odrzucane dopiero przy lokalnym imporcie do `TENANT-SHARED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms353-h1',
          label: 'Polityka `import map RM-SHARED-IMPORT` (`PL-ERP-CONSUMERS`) w `vrf TENANT-SHARED` pomija `10.211.0.0/24`, powodując jednostronny leak bez trasy powrotnej.',
          feedback:
            'Potwierdzone: `10.111.0.0/24` znajduje się w `PL-ERP-CONSUMERS` i działa, podczas gdy `10.211.0.0/24` tam nie ma.'
        },
        {
          id: 'ms353-h2',
          label: '`BETA-BGW-01` nie rozgłasza `10.211.0.0/24` z `RT:65000:50100`.',
          feedback:
            'Obalone: `ISN-RS-01` potwierdza ogłoszenie `10.211.0.0/24` z `RT:65000:50100`.'
        },
        {
          id: 'ms353-h3',
          label: 'Trzeba utworzyć `Vlan211` w `TENANT-SHARED` na `ALPHA-LEAF-103`.',
          feedback:
            'Obalone: współdzielenie usług w EVPN działa czysto w warstwie L3VNI bez przenoszenia VLAN-ów L2 konsumentów.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms353-a1',
            label: 'Usuń całkowicie `import map RM-SHARED-IMPORT` z `vrf TENANT-SHARED`.',
            feedback:
              'Ryzyko bezpieczeństwa: wpuści do `TENANT-SHARED` wszystkie prefiksy z `65000:50100` bez kontroli.'
          },
          {
            id: 'ms353-a2',
            label: 'Dopisz `10.211.0.0/24` do `ip prefix-list PL-ERP-CONSUMERS` na przełącznikach obsługujących `TENANT-SHARED`, zweryfikuj instalację trasy w `vrf TENANT-SHARED` (`segid: 50100`) i przetestuj AD/DNS z `DC-BETA`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zamyka dwukierunkowy leak usług współdzielonych dla `10.211.0.0/24` z zachowaniem ścisłej listy prefiksów.'
          },
          {
            id: 'ms353-a3',
            label: 'Przenieś `10.211.0.0/24` z `TENANT-ERP` bezpośrednio do `TENANT-SHARED`.',
            feedback:
              'Łamie izolację najemców: wystawia warstwę aplikacji ERP wszystkim usługom współdzielonym i innym najemcom.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `export map` w `TENANT-SHARED` nie re-eksportuje tras `TENANT-ERP` do `TENANT-OT-WMS`.',
          'Zaktualizuj `PL-ERP-CONSUMERS` spójnie na wszystkich leafach `TENANT-SHARED` w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.'
        ],
        riskWarning:
          'Zmiana `PL-ERP-CONSUMERS` natychmiast wpuszcza `10.211.0.0/24` do FIB `TENANT-SHARED`; zweryfikuj dokładną maskę `/24`.',
        preventionSummary:
          'Stosuj dwustronną listę kontrolną przy podłączaniu nowych podsieci do usług współdzielonych: import w VRF konsumenta oraz wpis na liście `PL-*-CONSUMERS` w `TENANT-SHARED`.'
      }
    }
  });

  // 354. Tenant Forwarding: Silent host ARP suppression miss across stretched VLAN 110
  addSim({
    id: 'ms-sim-354',
    en: {
      title: 'Passive Standby License Appliance in DC-BETA Remains Unreachable Until Manually Pinged From Its Local Gateway',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'An audit/license appliance (`10.110.0.99`) sitting silently in `DC-BETA` (`BETA-LEAF-203`, stretched `VLAN 110`, `L2VNI 10110`) never answers connection attempts initiated from `DC-ALPHA` (`10.110.0.21`) after its local ARP timer ages out—yet the moment an operator runs a local ping from `BETA-LEAF-203`, `DC-ALPHA` connectivity instantly resumes.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) <-> `ALPHA-BGW-01` <-> `BETA-BGW-01` <-> `BETA-LEAF-203` (`VLAN 110`, `suppress-arp`, `10.110.0.99`).',
        initialConstraints:
          'Do not disable `suppress-arp` fabric-wide without evaluating BUM scaling, and do not modify the third-party appliance firmware.'
      },
      stage2Probes: [
        {
          id: 'ms354-p1',
          label: 'Inspect `show ip arp suppression-cache vlan 110`, `show bgp l2vpn evpn 10.110.0.99`, and `interface nve1` `suppress-arp` / `unknown-unicast` settings',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show ip arp suppression-cache vlan 110 | include 10.110.0.99\nBETA-LEAF-203# show ip arp vrf TENANT-ERP 10.110.0.99\nBETA-LEAF-203# show running-config interface Vlan110\nALPHA-LEAF-101# show running-config interface nve1 | section 10110',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show ip arp suppression-cache vlan 110 | include 10.110.0.99\n' +
            '! Entry absent (aged out after 1500s; silent host never sends periodic GARP/traffic)\n' +
            'BETA-LEAF-203# show running-config interface Vlan110\n' +
            '  ip arp timeout 1500\n' +
            '  ! ip local-proxy-arp / proactive host tracking probe missing!\n' +
            '! Also on BETA-BGW-01/ALPHA-BGW-01: ARP suppression drops initial ARP request locally if configured with suppress-arp + storm/unknown drop, OR silent host fails to populate Type-2!',
          analysis:
            'High-signal isolation (+2 min MTTR): The passive appliance behaves as an EVPN silent host—when its `1500s` ARP entry expires on `BETA-LEAF-203`, `BETA-LEAF-203` withdraws its EVPN Type-2 IP-MAC route. Combined with `suppress-unknown-unicast` on `L2VNI 10110` and `suppress-arp`, remote leaves cannot discover or flood to `10.110.0.99` until `BETA-LEAF-203` proactively refreshes local ARP.'
        },
        {
          id: 'ms354-p2',
          label: 'Verify `show nve vni 10110` `Suppress-ARP` and `Unknown-Unicast` state on `ALPHA-BGW-01` and `BETA-LEAF-203`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-LEAF-203# show nve vni 10110 detail\nALPHA-LEAF-101# show bgp l2vpn evpn 10.110.0.99',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-LEAF-203# show nve vni 10110 detail\n' +
            '  Suppress-ARP: Enabled\n' +
            '  Unknown-Unicast: Suppress (suppress-unknown-unicast enabled on VNI 10110!)\n' +
            'ALPHA-LEAF-101# show bgp l2vpn evpn 10.110.0.99\n' +
            '! 0 paths until BETA-LEAF-203 local ARP refreshes',
          analysis:
            'Confirms `suppress-unknown-unicast` + ARP aging leaves no Type-2 route for `10.110.0.99`, and `ALPHA-LEAF-101` drops/fails to flood unknown-unicast or silent ARP until `BETA-LEAF-203` refreshes local ARP.'
        },
        {
          id: 'ms354-p3',
          label: 'Inspect `BETA-BGW-01` `DCI-CARRIER-A` link state',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/1 status',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1  connected  100G  full',
          analysis:
            'Low-signal detour (+4 min MTTR): DCI physical link is healthy; the issue is silent-host Type-2 aging combined with unknown-unicast suppression.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms354-h1',
          label: 'The passive appliance (`10.110.0.99`) ages out of `BETA-LEAF-203`’s ARP/MAC tables after 1500s (`no Type-2` route advertised) and `suppress-unknown-unicast` / ARP suppression blocks discovery until `BETA-LEAF-203` actively probes it.',
          isCorrect: true,
          feedback:
            'Confirmed: `10.110.0.99` disappears from EVPN Type-2 when silent, and `suppress-unknown-unicast` prevents flooding to silent endpoints until `BETA-LEAF-203` refreshes local ARP.'
        },
        {
          id: 'ms354-h2',
          label: '`ISN-RS-01` has a 1500-second BGP route-timeout on Type-2 routes.',
          isCorrect: false,
          feedback:
            'Disproved: BGP EVPN routes do not time out automatically; `BETA-LEAF-203` explicitly withdraws the Type-2 route when its local ARP cache expires.'
        },
        {
          id: 'ms354-h3',
          label: '`BETA-LEAF-203` has a duplicate IP conflict on `10.110.0.99`.',
          isCorrect: false,
          feedback:
            'Disproved: A single ping from `BETA-LEAF-203` immediately restores reachability cleanly with no MAC/IP conflict logs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms354-a1',
            label: 'Disable `suppress-unknown-unicast` on `L2VNI 10110` across all leaves/BGWs OR configure periodic ARP/IP SLA silent-host probing (`hardware profile` / `ip arp` keepalive / `sla` ping) on `BETA-LEAF-203` for `10.110.0.99`, keeping `suppress-arp` intact.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: keeps `suppress-arp` scaling intact while either probing the known silent host proactively or allowing unknown-unicast fallback to reach passive endpoints.'
          },
          {
            id: 'ms354-a2',
            label: 'Set `ip arp timeout 864000` (10 days) on every SVI across the entire EuroForge fabric.',
            isSafe: false,
            feedback:
              'Dangerous: stale ARP entries for moved/decommissioned VMs would persist for 10 days, causing phantom blackholes during vMotion or DR.'
          },
          {
            id: 'ms354-a3',
            label: 'Remove `TENANT-ERP` `Vlan110` from `BETA-LEAF-203` entirely.',
            isSafe: false,
            feedback:
              'Disconnects the license appliance completely.'
          }
        ],
        preconditions: [
          'Verify whether `suppress-unknown-unicast` was intentionally required on `L2VNI 10110` by security policy; if required, use proactive silent-host ARP/IP SLA probing or static MAC/ARP.',
          'Confirm `10.110.0.99` MAC address (`0050.569a.0099`) and port (`BETA-LEAF-203` `Eth1/14`) before adding static or probed entries.'
        ],
        riskWarning:
          'Disabling `suppress-unknown-unicast` allows unknown-unicast frames to flood across `L2VNI 10110` (still bounded by `suppress-arp`); prefer lightweight IP SLA / silent-host keepalive if strict flooding limits apply.',
        fixCommands:
          '! Option A (preferred when silent hosts are known): periodic lightweight ARP/ICMP keepalive on DC-BETA\n' +
          'configure terminal\n' +
          ' feature sla sender\n' +
          ' ip sla 110\n' +
          '  icmp-echo 10.110.0.99\n' +
          '  vrf TENANT-ERP\n' +
          '  frequency 300\n' +
          ' ip sla schedule 110 life forever start-time now\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no ip sla schedule 110\n' +
          ' no ip sla 110\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show bgp l2vpn evpn 10.110.0.99\n' +
          '*> [2]:[0]:[0]:[48]:[0050.569a.0099]:[32]:[10.110.0.99]/272 via 10.100.100.1/10.200.100.1\n' +
          '! Type-2 entry remains continuously refreshed across >2 hours idle window',
        preventionSummary:
          'Document silent/passive appliances in `VLAN 110` and enable proactive host tracking (`IP SLA` / `arp-refresh`) or evaluate `suppress-unknown-unicast` exceptions before deployment.'
      }
    },
    uk: {
      title: 'Пасивний резервний сервер ліцензій у DC-BETA недосяжний, доки його не пропінгують із локального шлюзу',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Пасивний сервер ліцензій (`10.110.0.99`) у `DC-BETA` (`BETA-LEAF-203`, розтягнутий `VLAN 110`, `L2VNI 10110`) перестає відповідати на зʼєднання з `DC-ALPHA` (`10.110.0.21`) після завершення таймера локального ARP — але щойно оператор запускає пінг із `BETA-LEAF-203`, звʼязок із `DC-ALPHA` миттєво відновлюється.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) <-> `ALPHA-BGW-01` <-> `BETA-BGW-01` <-> `BETA-LEAF-203` (`VLAN 110`, `suppress-arp`, `10.110.0.99`).',
        initialConstraints:
          'Не вимикайте `suppress-arp` глобально у фабриці без оцінки навантаження BUM і не змінюйте прошивку стороннього приладу.'
      },
      stage2Probes: [
        {
          id: 'ms354-p1',
          label: 'Перевірити `show ip arp suppression-cache vlan 110`, `show bgp l2vpn evpn 10.110.0.99` та налаштування `Vlan110` / `nve1`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): пасивний пристрій поводиться як типовий «тихий» хост EVPN — після спливу `1500s` таймера ARP на `BETA-LEAF-203` маршрут Type-2 відкликається, а пригнічення unknown-unicast блокує виявлення доки шлюз не оновить ARP.'
        },
        {
          id: 'ms354-p2',
          label: 'Перевірити `Suppress-ARP` та `Unknown-Unicast` у `show nve vni 10110 detail`',
          analysis:
            'Підтверджує, що `suppress-unknown-unicast` разом із старінням ARP залишає `10.110.0.99` без маршруту Type-2 і без доставки пакетів до локального оновлення ARP.'
        },
        {
          id: 'ms354-p3',
          label: 'Перевірити стан порту `Eth1/1` (`DCI-CARRIER-A`) на `BETA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): фізичний канал DCI справний; проблема полягає у витіканні Type-2 «тихого» хоста в поєднанні з `suppress-unknown-unicast`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms354-h1',
          label: 'Пасивний сервер (`10.110.0.99`) витікає з таблиць ARP/MAC на `BETA-LEAF-203` через 1500 с (відкликання Type-2), а `suppress-unknown-unicast` блокує доставку, доки `BETA-LEAF-203` сам не опитає хост.',
          feedback:
            'Підтверджено: `10.110.0.99` зникає з EVPN Type-2 при простої, а `suppress-unknown-unicast` зупиняє невідомий трафік до оновлення локального ARP.'
        },
        {
          id: 'ms354-h2',
          label: '`ISN-RS-01` має 1500-секундний тайм-аут BGP для маршрутів Type-2.',
          feedback:
            'Спростовано: маршрути BGP EVPN не витікають за часом самі по собі; їх відкликає `BETA-LEAF-203` після спливу локального ARP.'
        },
        {
          id: 'ms354-h3',
          label: 'На `BETA-LEAF-203` виник конфлікт дубльованого IP `10.110.0.99`.',
          feedback:
            'Спростовано: один пінг із `BETA-LEAF-203` миттєво й стабільно відновлює роботу без жодних логів конфлікту.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms354-a1',
            label: 'Налаштувати періодичне проактивне опитування (`IP SLA` / ARP keepalive) на `BETA-LEAF-203` для `10.110.0.99` (або вимкнути `suppress-unknown-unicast` на `10110`), зберігаючи `suppress-arp`.',
            feedback:
              'Затверджене детерміноване виправлення: зберігає масштабування `suppress-arp` і підтримує активний запис ARP/Type-2 для відомого пасивного вузла.'
          },
          {
            id: 'ms354-a2',
            label: 'Встановити `ip arp timeout 864000` (10 діб) на всіх SVI у всій фабриці EuroForge.',
            feedback:
              'Небезпечно: застарілі записи ARP для переміщених ВМ житимуть 10 діб, створюючи примарні «чорні діри» при vMotion чи DR.'
          },
          {
            id: 'ms354-a3',
            label: 'Повністю видалити `Vlan110` `TENANT-ERP` із `BETA-LEAF-203`.',
            feedback:
              'Повністю відключить сервер ліцензій.'
          }
        ],
        preconditions: [
          'Перевірте, чи вимагає політика безпеки `suppress-unknown-unicast` на `L2VNI 10110`; за наявності вимоги використовуйте `IP SLA` або статичні записи.',
          'Підтвердіть MAC-адресу (`0050.569a.0099`) та порт (`BETA-LEAF-203` `Eth1/14`) сервера.'
        ],
        riskWarning:
          'Вимкнення `suppress-unknown-unicast` дозволить заливку unknown-unicast у `L2VNI 10110`; для відомих пасивних вузлів краще легке опитування `IP SLA`.',
        preventionSummary:
          'Реєструйте пасивні/«тихі» пристрої в `VLAN 110` та вмикайте для них проактивне відстеження (`IP SLA` / `arp-refresh`) під час введення в експлуатацію.'
      }
    },
    pl: {
      title: 'Pasywny zapasowy serwer licencji w DC-BETA pozostaje nieosiągalny aż do lokalnego pingu z bramy',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Cichy serwer licencji (`10.110.0.99`) w `DC-BETA` (`BETA-LEAF-203`, rozciągnięty `VLAN 110`, `L2VNI 10110`) przestaje odpowiadać na połączenia z `DC-ALPHA` (`10.110.0.21`) po wygaśnięciu lokalnego wpisu ARP — lecz gdy operator puści lokalny ping z `BETA-LEAF-203`, łączność z `DC-ALPHA` wraca natychmiast.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.110.0.21`) <-> `ALPHA-BGW-01` <-> `BETA-BGW-01` <-> `BETA-LEAF-203` (`VLAN 110`, `suppress-arp`, `10.110.0.99`).',
        initialConstraints:
          'Nie wyłączaj `suppress-arp` globalnie w całym fabric bez analizy BUM i nie modyfikuj firmware zewnętrznego urządzenia.'
      },
      stage2Probes: [
        {
          id: 'ms354-p1',
          label: 'Sprawdź `show ip arp suppression-cache vlan 110`, `show bgp l2vpn evpn 10.110.0.99` oraz ustawienia `Vlan110` / `nve1`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): pasywne urządzenie jest klasycznym cichym hostem EVPN — po wygaśnięciu `1500s` timera ARP na `BETA-LEAF-203` trasa Type-2 znika, a tłumienie unknown-unicast blokuje ruch do czasu lokalnego odświeżenia ARP.'
        },
        {
          id: 'ms354-p2',
          label: 'Sprawdź stan `Suppress-ARP` i `Unknown-Unicast` w `show nve vni 10110 detail`',
          analysis:
            'Potwierdza, że `suppress-unknown-unicast` wraz z wygasaniem ARP pozbawia `10.110.0.99` trasy Type-2 do momentu odświeżenia ARP przez `BETA-LEAF-203`.'
        },
        {
          id: 'ms354-p3',
          label: 'Sprawdź stan łącza `Eth1/1` (`DCI-CARRIER-A`) na `BETA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): łącze fizyczne DCI jest sprawne; problem wynika z wygasania cichego hosta Type-2 w połączeniu z `suppress-unknown-unicast`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms354-h1',
          label: 'Pasywny serwer (`10.110.0.99`) wygasa w tablicach ARP/MAC na `BETA-LEAF-203` po 1500s (wycofanie Type-2), a `suppress-unknown-unicast` blokuje ruch, dopóki `BETA-LEAF-203` aktywnie go nie odpyta.',
          feedback:
            'Potwierdzone: `10.110.0.99` znika z EVPN Type-2 przy bezczynności, a `suppress-unknown-unicast` wstrzymuje odkrywanie do lokalnego odświeżenia ARP.'
        },
        {
          id: 'ms354-h2',
          label: '`ISN-RS-01` ma 1500-sekundowy timeout BGP dla tras Type-2.',
          feedback:
            'Obalone: trasy BGP EVPN nie wygasają samoczynnie po czasie; to `BETA-LEAF-203` wycofuje trasę Type-2 po wygaśnięciu lokalnego ARP.'
        },
        {
          id: 'ms354-h3',
          label: 'Na `BETA-LEAF-203` występuje konflikt duplikatu IP `10.110.0.99`.',
          feedback:
            'Obalone: pojedynczy ping z `BETA-LEAF-203` natychmiast przywraca ruch bez żadnych logów konfliktu.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms354-a1',
            label: 'Skonfiguruj cykliczne proaktywne odpytywanie (`IP SLA` / ARP keepalive) na `BETA-LEAF-203` dla `10.110.0.99` (lub wyłącz `suppress-unknown-unicast` na `10110`), zachowując `suppress-arp`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje korzyści `suppress-arp` i podtrzymuje ciągły wpis ARP/Type-2 dla znanego cichego hosta.'
          },
          {
            id: 'ms354-a2',
            label: 'Ustaw `ip arp timeout 864000` (10 dni) na wszystkich SVI w całym fabric EuroForge.',
            feedback:
              'Niebezpieczne: nieaktualne wpisy ARP po migracjach VM przetrwają 10 dni, tworząc czarne dziury przy vMotion lub DR.'
          },
          {
            id: 'ms354-a3',
            label: 'Usuń całkowicie `Vlan110` `TENANT-ERP` z `BETA-LEAF-203`.',
            feedback:
              'Odłączy całkowicie serwer licencji.'
          }
        ],
        preconditions: [
          'Sprawdź, czy polityka bezpieczeństwa wymaga `suppress-unknown-unicast` na `L2VNI 10110`; jeśli tak, użyj `IP SLA` lub statycznego wpisu.',
          'Potwierdź adres MAC (`0050.569a.0099`) i port (`BETA-LEAF-203` `Eth1/14`) urządzenia.'
        ],
        riskWarning:
          'Wyłączenie `suppress-unknown-unicast` pozwoli na zalewanie unknown-unicast w `L2VNI 10110`; dla znanych cichych hostów preferuj lekkie odpytywanie `IP SLA`.',
        preventionSummary:
          'Rejestruj pasywne urządzenia w `VLAN 110` i włączaj dla nich proaktywne sondy (`IP SLA` / `arp-refresh`) podczas wdrażania.'
      }
    }
  });

  // 355. Tenant Forwarding: Asymmetric inter-site stateful firewall drop (FW-ALPHA-HA vs FW-BETA-HA)
  addSim({
    id: 'ms-sim-355',
    en: {
      title: 'TCP Flows From DC-ALPHA ERP to DC-BETA WMS Drop After SYN-ACK While ICMP Pings Succeed Both Ways',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Following a firewall inspection policy update requiring `TENANT-ERP` (`10.111.0.0/24`) <-> `TENANT-OT-WMS` (`10.220.0.0/24`) inter-VRF traffic to pass through stateful security, ICMP pings succeed 100%, yet every TCP connection stalls after `SYN` -> `SYN-ACK`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.111.0.15`, `TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, active/passive, unsynced with BETA) -> `ALPHA-BGW-01` <-> `BETA-BGW-01` -> `BETA-LEAF-202` (`10.220.0.20`, `TENANT-OT-WMS`). Return route from `TENANT-OT-WMS` points to `FW-BETA-HA` (`10.200.250.0/30`).',
        initialConstraints:
          'Do not bypass firewall inspection between `TENANT-ERP` and `TENANT-OT-WMS`; resolve why TCP drops while ICMP passes.'
      },
      stage2Probes: [
        {
          id: 'ms355-p1',
          label: 'Trace forward/return paths and inspect session drop counters on `FW-ALPHA-HA` and `FW-BETA-HA`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# traceroute vrf TENANT-ERP 10.220.0.20\nBETA-LEAF-202# traceroute vrf TENANT-OT-WMS 10.111.0.15\nFW-BETA-HA> show session info | include asymmetric|non-syn|drop',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# traceroute vrf TENANT-ERP 10.220.0.20\n' +
            '  1 10.100.250.2 (FW-ALPHA-HA) -> 10.200.100.1 -> 10.220.0.20\n' +
            'BETA-LEAF-202# traceroute vrf TENANT-OT-WMS 10.111.0.15\n' +
            '  1 10.200.250.2 (FW-BETA-HA)  -> 10.100.100.1 -> 10.111.0.15\n' +
            'FW-BETA-HA> show counter global | match tcp_drop_non_syn\n' +
            'flow_tcp_non_syn_drop    14820  drop  (SYN-ACK from 10.220.0.20 lacks matching SYN state on FW-BETA-HA!)',
          analysis:
            'High-signal isolation (+2 min MTTR): Forward `SYN` passes through `FW-ALPHA-HA`, creating state only on `FW-ALPHA-HA` (which is NOT state-synced with `FW-BETA-HA`). The return `SYN-ACK` routes locally in `DC-BETA` via `FW-BETA-HA` (closer anycast firewall route), which has no prior `SYN` session and drops the packet with `flow_tcp_non_syn_drop`—while stateless ICMP echo/reply can pass if permitted.'
        },
        {
          id: 'ms355-p2',
          label: 'Inspect Type-5 `0.0.0.0/0` or inter-VRF summary BGP metrics advertised by `FW-ALPHA-HA` vs `FW-BETA-HA` into `TENANT-ERP` / `TENANT-OT-WMS`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn 10.220.0.0/24\nBETA-BGW-01# show bgp l2vpn evpn 10.111.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn 10.220.0.0/24 -> next-hop FW-ALPHA-HA (for ERP) & FW-BETA-HA (equal cost)\n' +
            'BETA-BGW-01# show bgp l2vpn evpn 10.111.0.0/24 -> prefers local IGP/BGW next-hop FW-BETA-HA!',
          analysis:
            'Confirms both firewalls advertise the same inter-VRF summary/prefix with identical preference, causing each site to exit via its local firewall asymmetrically.'
        },
        {
          id: 'ms355-p3',
          label: 'Verify `DCI-CARRIER-A` MTU on `ALPHA-BGW-01` `Eth1/1`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/1 | include MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'MTU 9216 bytes',
          analysis:
            'Low-signal detour (+4 min MTTR): MTU is `9216`; the failure is asymmetric TCP state mismatch across unsynced `FW-ALPHA-HA` and `FW-BETA-HA`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms355-h1',
          label: 'Forward traffic traverses `FW-ALPHA-HA` while return traffic routes via local `FW-BETA-HA`, which lacks `SYN` session state (unsynced clusters) and drops `SYN-ACK` as `non-SYN` TCP.',
          isCorrect: true,
          feedback:
            'Confirmed: Traceroutes show `FW-ALPHA-HA` forward and `FW-BETA-HA` return, and `FW-BETA-HA` logs `14,820` `flow_tcp_non_syn_drop` hits.'
        },
        {
          id: 'ms355-h2',
          label: '`FW-BETA-HA` security policy blocks TCP port 443 and 8080.',
          isCorrect: false,
          feedback:
            'Disproved: The drop counter is specifically `flow_tcp_non_syn_drop` (missing state for `SYN-ACK`), not `flow_policy_deny`.'
        },
        {
          id: 'ms355-h3',
          label: '`BETA-LEAF-202` is missing a route to `10.111.0.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-LEAF-202` routes `10.111.0.0/24` via `FW-BETA-HA` and ICMP replies succeed cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms355-a1',
            label: 'Disable stateful TCP `non-SYN` checks (`tcp-reject-non-syn no`) on both `FW-ALPHA-HA` and `FW-BETA-HA` permanently.',
            isSafe: false,
            feedback:
              'Major security vulnerability: allows blind TCP ACK/RST injection and bypasses stateful firewall inspection guarantees.'
          },
          {
            id: 'ms355-a2',
            label: 'Enforce deterministic symmetric firewall transit (either pin inter-VRF `ERP <-> OT-WMS` inspection onto a single designated active firewall site via BGP `LOCAL_PREF`/`MED` with failover, OR enable SNAT/active-active session sync across firewalls), and verify `flow_tcp_non_syn_drop` stops.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: guarantees forward `SYN` and return `SYN-ACK` traverse the exact same stateful firewall pair without weakening TCP security checks.'
          },
          {
            id: 'ms355-a3',
            label: 'Leak `TENANT-ERP` directly into `TENANT-OT-WMS` on `ALPHA-BGW-01`, bypassing both firewalls.',
            isSafe: false,
            feedback:
              'Violates constraint: removes required security inspection between corporate ERP and OT manufacturing.'
          }
        ],
        preconditions: [
          'Decide whether `FW-ALPHA-HA` is primary inspection anchor for `ERP <-> OT-WMS` (with `FW-BETA-HA` backup at lower `LOCAL_PREF`), or whether source NAT on the firewall transit interface is permitted by OT audit logs.',
          'Confirm both `TENANT-ERP` and `TENANT-OT-WMS` VRFs honor the identical `LOCAL_PREF` / `MED` tie-breaker on all leaves and BGWs.'
        ],
        riskWarning:
          'Shifting inter-VRF return paths to `FW-ALPHA-HA` briefly resets asymmetric half-open flows; monitor `FW-ALPHA-HA` CPU and session counts after cutover.',
        fixCommands:
          '! On FW-BETA-HA eBGP handoff toward BETA-BGW-01/02: depreference inter-VRF ERP/OT-WMS prefixes so DC-ALPHA FW-ALPHA-HA stays symmetric primary (backup only if FW-ALPHA-HA fails)\n' +
          'configure terminal\n' +
          ' route-map RM-FW-BETA-OUT permit 10\n' +
          '  set local-preference 80\n' +
          '  set as-path prepend 65200 65200\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' route-map RM-FW-BETA-OUT permit 10\n' +
          '  no set local-preference 80\n' +
          '  no set as-path prepend 65200 65200\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# traceroute vrf TENANT-ERP 10.220.0.20 -> via FW-ALPHA-HA (10.100.250.2)\n' +
          'BETA-LEAF-202# traceroute vrf TENANT-OT-WMS 10.111.0.15 -> via FW-ALPHA-HA (10.100.250.2)\n' +
          'FW-BETA-HA> show counter global | match tcp_drop_non_syn -> delta 0',
        preventionSummary:
          'Never deploy unsynchronized active/active firewalls across Multi-Site fabrics without deterministic `LOCAL_PREF`/SNAT pinning or multi-site state clustering.'
      }
    },
    uk: {
      title: 'TCP-потоки з DC-ALPHA ERP до DC-BETA WMS обриваються після SYN-ACK, хоча ICMP-пінги проходять в обидва боки',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після оновлення політики безпеки, що спрямовує між-VRF трафік `TENANT-ERP` (`10.111.0.0/24`) <-> `TENANT-OT-WMS` (`10.220.0.0/24`) через stateful міжмережеві екрани, ICMP-пінги проходять на 100%, проте кожне TCP-зʼєднання зависає після `SYN` -> `SYN-ACK`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.111.0.15`, `TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, без синхронізації стану з BETA) -> `ALPHA-BGW-01` <-> `BETA-BGW-01` -> `BETA-LEAF-202` (`10.220.0.20`, `TENANT-OT-WMS`). Зворотний маршрут іде через `FW-BETA-HA` (`10.200.250.0/30`).',
        initialConstraints:
          'Не обходьте перевірку міжмережевого екрана між `TENANT-ERP` і `TENANT-OT-WMS`; зʼясуйте, чому TCP падає, коли ICMP працює.'
      },
      stage2Probes: [
        {
          id: 'ms355-p1',
          label: 'Протрасувати прямий і зворотний шляхи та перевірити лічильники скидання сесій на `FW-ALPHA-HA` і `FW-BETA-HA`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): прямий `SYN` проходить через `FW-ALPHA-HA` і створює стан лише там (кластери не синхронізовані). Зворотний `SYN-ACK` у `DC-BETA` іде через локальний `FW-BETA-HA`, який не бачив `SYN` і відкидає пакет із лічильником `flow_tcp_non_syn_drop`.'
        },
        {
          id: 'ms355-p2',
          label: 'Перевірити метрики BGP між-VRF маршрутів від `FW-ALPHA-HA` і `FW-BETA-HA` на BGW',
          analysis:
            'Підтверджує, що обидва фаєрволи оголошують однакові префікси з рівним пріоритетом, через що кожен майданчик виходить через власний локальний екран асиметрично.'
        },
        {
          id: 'ms355-p3',
          label: 'Перевірити MTU `DCI-CARRIER-A` на `Eth1/1` `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): MTU становить `9216`; збій спричинений асиметричною втратою стану TCP між несинхронізованими `FW-ALPHA-HA` і `FW-BETA-HA`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms355-h1',
          label: 'Прямий трафік іде через `FW-ALPHA-HA`, а зворотний — через локальний `FW-BETA-HA`, який не має стану `SYN` (кластери не синхронізовані) і відкидає `SYN-ACK` як `non-SYN` TCP.',
          feedback:
            'Підтверджено: трасування показує `FW-ALPHA-HA` туди й `FW-BETA-HA` назад, а `FW-BETA-HA` фіксує `14,820` відкидань `flow_tcp_non_syn_drop`.'
        },
        {
          id: 'ms355-h2',
          label: 'Політика безпеки `FW-BETA-HA` блокує порти TCP 443 і 8080.',
          feedback:
            'Спростовано: лічильник відкидання — саме `flow_tcp_non_syn_drop` (відсутній стан сесії для `SYN-ACK`), а не `flow_policy_deny`.'
        },
        {
          id: 'ms355-h3',
          label: 'На `BETA-LEAF-202` відсутній маршрут до `10.111.0.0/24`.',
          feedback:
            'Спростовано: `BETA-LEAF-202` маршрутизує `10.111.0.0/24` через `FW-BETA-HA`, і відповіді ICMP проходять.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms355-a1',
            label: 'Вимкнути перевірку `non-SYN` TCP (`tcp-reject-non-syn no`) на обох `FW-ALPHA-HA` і `FW-BETA-HA`.',
            feedback:
              'Серйозна вразливість безпеки: відкриває сліпу інʼєкцію TCP ACK/RST і руйнує stateful-перевірку.'
          },
          {
            id: 'ms355-a2',
            label: 'Забезпечити детерміновану симетрію через фаєрвол (привʼязати інспекцію `ERP <-> OT-WMS` до одного основного майданчика через `LOCAL_PREF`/`MED` із резервом, або застосувати SNAT / синхронізацію сесій), перевіривши зупинку `flow_tcp_non_syn_drop`.',
            feedback:
              'Затверджене детерміноване виправлення: гарантує, що `SYN` і зворотний `SYN-ACK` проходять через одну й ту саму пару stateful фаєрволів.'
          },
          {
            id: 'ms355-a3',
            label: 'Зробити прямий витік `TENANT-ERP` у `TENANT-OT-WMS` на `ALPHA-BGW-01` в обхід обох фаєрволів.',
            feedback:
              'Порушує обмеження: знімає обовʼязкову інспекцію безпеки між корпоративним ERP і виробничим OT.'
          }
        ],
        preconditions: [
          'Визначте `FW-ALPHA-HA` основною точкою інспекції для `ERP <-> OT-WMS` (а `FW-BETA-HA` — резервною з нижчим `LOCAL_PREF`) або погодьте SNAT на транзиті фаєрвола.',
          'Переконайтеся, що обидва VRF `TENANT-ERP` і `TENANT-OT-WMS` поважають однаковий `LOCAL_PREF` / `MED`.'
        ],
        riskWarning:
          'Переведення зворотного шляху на `FW-ALPHA-HA` короткочасно скине напіввідкриті асиметричні потоки; контролюйте CPU і таблицю сесій `FW-ALPHA-HA`.',
        preventionSummary:
          'Ніколи не розгортайте несинхронізовані active/active міжмережеві екрани між майданчиками без детермінованої привʼязки `LOCAL_PREF`/SNAT або кластерної синхронізації сесій.'
      }
    },
    pl: {
      title: 'Przepływy TCP z DC-ALPHA ERP do DC-BETA WMS zrywają się po SYN-ACK mimo działających pingów ICMP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po zmianie polityki bezpieczeństwa kierującej ruch między VRF `TENANT-ERP` (`10.111.0.0/24`) <-> `TENANT-OT-WMS` (`10.220.0.0/24`) przez zapory stateful, pingi ICMP przechodzą w 100%, lecz każde połączenie TCP zatrzymuje się po `SYN` -> `SYN-ACK`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`10.111.0.15`, `TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, bez synchronizacji stanu z BETA) -> `ALPHA-BGW-01` <-> `BETA-BGW-01` -> `BETA-LEAF-202` (`10.220.0.20`, `TENANT-OT-WMS`). Trasa powrotna trafia na `FW-BETA-HA` (`10.200.250.0/30`).',
        initialConstraints:
          'Nie omijaj inspekcji zapór między `TENANT-ERP` i `TENANT-OT-WMS`; ustal, dlaczego TCP pada, podczas gdy ICMP działa.'
      },
      stage2Probes: [
        {
          id: 'ms355-p1',
          label: 'Wykonaj traceroute w obie strony oraz sprawdź liczniki odrzuceń sesji na `FW-ALPHA-HA` i `FW-BETA-HA`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): pakiet `SYN` przechodzi przez `FW-ALPHA-HA`, tworząc sesję tylko tam (brak synchronizacji z `FW-BETA-HA`). Powrotny `SYN-ACK` w `DC-BETA` wybiera lokalny `FW-BETA-HA`, który nie zna `SYN` i odrzuca go licznikiem `flow_tcp_non_syn_drop`.'
        },
        {
          id: 'ms355-p2',
          label: 'Sprawdź metryki BGP tras między-VRF z `FW-ALPHA-HA` i `FW-BETA-HA` na BGW',
          analysis:
            'Potwierdza, że obie zapory rozgłaszają te same prefiksy z równym priorytetem, przez co każda lokalizacja wychodzi przez własną zaporę asymetrycznie.'
        },
        {
          id: 'ms355-p3',
          label: 'Sprawdź MTU `DCI-CARRIER-A` na `Eth1/1` w `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): MTU wynosi `9216`; usterka wynika z asymetrii stanu TCP między niezsynchronizowanymi `FW-ALPHA-HA` i `FW-BETA-HA`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms355-h1',
          label: 'Ruch w przód przechodzi przez `FW-ALPHA-HA`, a powrotny wraca przez lokalny `FW-BETA-HA`, który nie ma stanu `SYN` (niezsynchronizowane klastry) i odrzuca `SYN-ACK` jako `non-SYN` TCP.',
          feedback:
            'Potwierdzone: traceroute pokazuje `FW-ALPHA-HA` w przód i `FW-BETA-HA` z powrotem, a `FW-BETA-HA` zlicza `14,820` odrzuceń `flow_tcp_non_syn_drop`.'
        },
        {
          id: 'ms355-h2',
          label: 'Polityka bezpieczeństwa `FW-BETA-HA` blokuje porty TCP 443 i 8080.',
          feedback:
            'Obalone: licznik to konkretnie `flow_tcp_non_syn_drop` (brak stanu dla `SYN-ACK`), a nie `flow_policy_deny`.'
        },
        {
          id: 'ms355-h3',
          label: 'Na `BETA-LEAF-202` brakuje trasy do `10.111.0.0/24`.',
          feedback:
            'Obalone: `BETA-LEAF-202` trasuje `10.111.0.0/24` przez `FW-BETA-HA` i odpowiedzi ICMP działają.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms355-a1',
            label: 'Wyłącz sprawdzanie `non-SYN` TCP (`tcp-reject-non-syn no`) na obu zaporach `FW-ALPHA-HA` i `FW-BETA-HA`.',
            feedback:
              'Poważna luka bezpieczeństwa: umożliwia ślepe wstrzykiwanie TCP ACK/RST i osłabia inspekcję stateful.'
          },
          {
            id: 'ms355-a2',
            label: 'Wymuś deterministyczną symetrię przejścia przez zaporę (przypnij inspekcję `ERP <-> OT-WMS` do jednej głównej zapory przez `LOCAL_PREF`/`MED` z zapasem lub zastosuj SNAT / synchronizację sesji) i potwierdź zatrzymanie `flow_tcp_non_syn_drop`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: gwarantuje, że `SYN` i powrotny `SYN-ACK` przechodzą przez tę samą parę zapór stateful.'
          },
          {
            id: 'ms355-a3',
            label: 'Skonfiguruj bezpośredni leak `TENANT-ERP` do `TENANT-OT-WMS` na `ALPHA-BGW-01` z pominięciem obu zapór.',
            feedback:
              'Narusza wymóg: znosi obowiązkową inspekcję bezpieczeństwa między korporacyjnym ERP a siecią produkcyjną OT.'
          }
        ],
        preconditions: [
          'Ustal `FW-ALPHA-HA` jako główną kotwicę inspekcji dla `ERP <-> OT-WMS` (a `FW-BETA-HA` jako zapas z niższym `LOCAL_PREF`) lub uzgodnij SNAT na tranzycie zapory.',
          'Upewnij się, że oba VRF `TENANT-ERP` i `TENANT-OT-WMS` respektują ten sam `LOCAL_PREF` / `MED`.'
        ],
        riskWarning:
          'Przełączenie ścieżki powrotnej na `FW-ALPHA-HA` chwilowo zresetuje półotwarte asymetryczne sesje; obserwuj CPU i tablicę sesji `FW-ALPHA-HA`.',
        preventionSummary:
          'Nigdy nie wdrażaj niezsynchronizowanych zapór active/active między ośrodkami bez deterministycznego przypięcia `LOCAL_PREF`/SNAT lub klastrowej synchronizacji sesji.'
      }
    }
  });

  // 356. Tenant Forwarding: Missing associate-vrf under interface nve1 for L3VNI 50100 on GAMMA-BGW-02
  addSim({
    id: 'ms-sim-356',
    en: {
      title: 'Half of DR-GAMMA TENANT-ERP Outbound Packets Disappear Silently Despite Valid VRF Routes',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During failover validation in `DR-GAMMA`, `GAMMA-LEAF-301` holds valid ECMP EVPN Type-5 routes to `10.111.0.0/24` (`DC-ALPHA`) via `GAMMA-BGW-01` and `GAMMA-BGW-02`. Roughly 50% of flows succeed cleanly while the other 50% time out with zero return traffic.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01/02` -> `GAMMA-BGW-01` & `GAMMA-BGW-02` (`TENANT-ERP`, `L3VNI 50100`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Do not shut down `GAMMA-BGW-02` permanently; isolate why one of the two DR BGWs fails to forward `TENANT-ERP` VXLAN frames.'
      },
      stage2Probes: [
        {
          id: 'ms356-p1',
          label: 'Inspect `show nve vni` and `show running-config interface nve1` on `GAMMA-BGW-01` vs `GAMMA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'GAMMA-BGW-01# show nve vni | include 50100\nGAMMA-BGW-02# show nve vni | include 50100\nGAMMA-BGW-02# show running-config interface nve1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-BGW-01# show nve vni | include 50100\n' +
            'nve1  50100   n/a   Up   CP   L3 [TENANT-ERP]\n' +
            'GAMMA-BGW-02# show nve vni | include 50100\n' +
            '! 50100 is ABSENT from show nve vni on GAMMA-BGW-02!\n' +
            'GAMMA-BGW-02# show running-config interface nve1\n' +
            'interface nve1\n' +
            '  member vni 10110\n' +
            '    multisite ingress-replication\n' +
            '  ! missing: member vni 50100 associate-vrf!',
          analysis:
            'High-signal isolation (+2 min MTTR): `GAMMA-BGW-02` has `vrf context TENANT-ERP` (`vni 50100`) and installs BGP Type-5 routes into the RIB, but `member vni 50100 associate-vrf` is missing under `interface nve1`. Without `associate-vrf`, `GAMMA-BGW-02` cannot encapsulate or decapsulate VXLAN L3VNI `50100` traffic, silently blackholing 50% of ECMP flows.'
        },
        {
          id: 'ms356-p2',
          label: 'Check `show ip route vrf TENANT-ERP 10.111.0.0/24` and `show vlan id 501` (L3VNI transit VLAN) on `GAMMA-BGW-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-BGW-02# show ip route vrf TENANT-ERP 10.111.0.0/24\nGAMMA-BGW-02# show vlan internal usage | include TENANT|50100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-BGW-02# show ip route vrf TENANT-ERP 10.111.0.0/24\n' +
            '10.111.0.0/24, ubest/mbest: 2/0, via 10.100.100.1%default (evpn) segid: 50100\n' +
            '! Control-plane RIB is populated, yet data-plane NVE lacks VNI 50100 mapping!',
          analysis:
            'Confirms the misleading symptom: BGP RIB looks valid (`segid: 50100`) while `interface nve1` drops data-plane packets because `member vni 50100 associate-vrf` is missing.'
        },
        {
          id: 'ms356-p3',
          label: 'Check `DCI-CARRIER-B` optical power on `GAMMA-BGW-02` `Eth1/2`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/2 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rx Power: -2.85 dBm (Normal)',
          analysis:
            'Low-signal detour (+4 min MTTR): `GAMMA-BGW-02` optics and underlay are healthy; L3VNI `50100` is simply unbound from `nve1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms356-h1',
          label: '`GAMMA-BGW-02` is missing `member vni 50100 associate-vrf` under `interface nve1`, so BGP populates `TENANT-ERP` RIB entries while NVE drops L3VNI `50100` VXLAN data packets.',
          isCorrect: true,
          feedback:
            'Confirmed: `show nve vni` omits `50100` on `GAMMA-BGW-02` and `interface nve1` lacks `member vni 50100 associate-vrf`.'
        },
        {
          id: 'ms356-h2',
          label: '`GAMMA-BGW-02` requires `multisite ingress-replication` on `member vni 50100`.',
          isCorrect: false,
          feedback:
            'Disproved: L3VNIs (`50100`) use `associate-vrf`, not `multisite ingress-replication` (which applies only to stretched L2VNIs).'
        },
        {
          id: 'ms356-h3',
          label: '`GAMMA-LEAF-301` lacks `L3VNI 50100` SVI `interface Vlan501`.',
          isCorrect: false,
          feedback:
            'Disproved: `GAMMA-BGW-01` forwards 50% of `GAMMA-LEAF-301`’s flows cleanly; the fault is isolated to `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms356-a1',
            label: 'Delete `vrf context TENANT-ERP` from `GAMMA-BGW-02` and leave only `GAMMA-BGW-01` routing `TENANT-ERP`.',
            isSafe: false,
            feedback:
              'Eliminates BGW redundancy for `DR-GAMMA` `TENANT-ERP` and leaves `GAMMA-BGW-02` advertising `Loopback100` (`10.230.100.1`) without `TENANT-ERP` forwarding.'
          },
          {
            id: 'ms356-a2',
            label: 'Confirm the L3VNI transit VLAN/SVI (`vlan 2501` / `vn-segment 50100` + `interface Vlan501` `vrf member TENANT-ERP` `ip forward`) matches `GAMMA-BGW-01`, and add `member vni 50100 associate-vrf` under `interface nve1` on `GAMMA-BGW-02`, then verify `show nve vni` shows `50100 Up`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: binds `L3VNI 50100` to `nve1` on `GAMMA-BGW-02` so symmetric L3 VXLAN encapsulation/decapsulation succeeds across both DR BGWs.'
          },
          {
            id: 'ms356-a3',
            label: 'Change `L3VNI 50100` to `50101` on `GAMMA-BGW-02` only.',
            isSafe: false,
            feedback:
              'Catastrophic: breaks VXLAN VNI symmetry with `GAMMA-BGW-01`, `ALPHA-BGW`, and `BETA-BGW` (`L3VNI 50100`).'
          }
        ],
        preconditions: [
          'Verify `vlan <l3-transit-vlan> vn-segment 50100` and `interface Vlan<l3-transit-vlan>` (`vrf member TENANT-ERP`, `ip forward`) are already present on `GAMMA-BGW-02` before adding `member vni 50100 associate-vrf`.',
          'Sync the VRF/NVE intent in `ND-CLUSTER-01` (`MSD-EUROFORGE`) so NDFC does not flag out-of-sync drift.'
        ],
        riskWarning:
          'Adding `member vni 50100 associate-vrf` brings L3VNI `50100` up in hardware immediately on `GAMMA-BGW-02`.',
        fixCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  member vni 50100 associate-vrf\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface nve1\n' +
          '  no member vni 50100 associate-vrf\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'GAMMA-BGW-02# show nve vni | include 50100\n' +
          'nve1  50100   2501  Up   CP   L3 [TENANT-ERP]\n' +
          'GAMMA-LEAF-301# ping vrf TENANT-ERP 10.111.0.15 source 10.110.0.81 count 100\n' +
          '100 packets transmitted, 100 packets received, 0.00% packet loss',
        preventionSummary:
          'Run `show nve vni` parity checks comparing primary and secondary BGW pairs in every site after NDFC VRF deployments.'
      }
    },
    uk: {
      title: 'Половина вихідного трафіку TENANT-ERP у DR-GAMMA тихо зникає попри валідні маршрути у VRF',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час тестів відмовостійкості в `DR-GAMMA` комутатор `GAMMA-LEAF-301` має валідні маршрути ECMP EVPN Type-5 до `10.111.0.0/24` (`DC-ALPHA`) через `GAMMA-BGW-01` і `GAMMA-BGW-02`. Близько 50% потоків працюють чисто, а решта 50% завершуються таймаутом.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01/02` -> `GAMMA-BGW-01` & `GAMMA-BGW-02` (`TENANT-ERP`, `L3VNI 50100`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Не вимикайте `GAMMA-BGW-02` назавжди; зʼясуйте, чому один із двох DR BGW не пересилає кадри VXLAN для `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms356-p1',
          label: 'Порівняти `show nve vni` та конфігурацію `interface nve1` між `GAMMA-BGW-01` та `GAMMA-BGW-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `GAMMA-BGW-02` має `vrf context TENANT-ERP` і додає маршрути Type-5 у RIB, але в `interface nve1` відсутнє `member vni 50100 associate-vrf`, тому вузол не інкапсулює і не декапсулює L3VNI `50100`.'
        },
        {
          id: 'ms356-p2',
          label: 'Перевірити `show ip route vrf TENANT-ERP 10.111.0.0/24` та транзитний VLAN L3VNI на `GAMMA-BGW-02`',
          analysis:
            'Підтверджує оманливий симптом: у RIB control plane запис присутній (`segid: 50100`), але `interface nve1` відкидає пакети через відсутній `associate-vrf`.'
        },
        {
          id: 'ms356-p3',
          label: 'Перевірити рівень оптики `DCI-CARRIER-B` на `GAMMA-BGW-02` `Eth1/2`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): оптика `GAMMA-BGW-02` і underlay справні; L3VNI `50100` просто не привʼязаний до `nve1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms356-h1',
          label: 'На `GAMMA-BGW-02` відсутнє `member vni 50100 associate-vrf` під `interface nve1`, тому BGP наповнює RIB `TENANT-ERP`, але NVE губить пакети VXLAN L3VNI `50100`.',
          feedback:
            'Підтверджено: `show nve vni` не містить `50100` на `GAMMA-BGW-02`, а під `interface nve1` немає `member vni 50100 associate-vrf`.'
        },
        {
          id: 'ms356-h2',
          label: 'На `GAMMA-BGW-02` потрібне `multisite ingress-replication` для `member vni 50100`.',
          feedback:
            'Спростовано: для L3VNI (`50100`) застосовується `associate-vrf`, а не `multisite ingress-replication`.'
        },
        {
          id: 'ms356-h3',
          label: 'На `GAMMA-LEAF-301` відсутній SVI `L3VNI 50100`.',
          feedback:
            'Спростовано: `GAMMA-BGW-01` успішно передає 50% потоків від `GAMMA-LEAF-301`; проблема суто на `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms356-a1',
            label: 'Видалити `vrf context TENANT-ERP` з `GAMMA-BGW-02` і залишити лише `GAMMA-BGW-01`.',
            feedback:
              'Знищує резервування BGW для `TENANT-ERP` у `DR-GAMMA`, а `GAMMA-BGW-02` далі анонсуватиме `Loopback100` без підтримки VRF.'
          },
          {
            id: 'ms356-a2',
            label: 'Перевірити наявність транзитного VLAN/SVI (`vn-segment 50100` і `ip forward`) на `GAMMA-BGW-02`, додати `member vni 50100 associate-vrf` під `interface nve1` і підтвердити статус `50100 Up` у `show nve vni`.',
            feedback:
              'Затверджене детерміноване виправлення: привʼязує `L3VNI 50100` до `nve1` на `GAMMA-BGW-02` для симетричної роботи обох BGW.'
          },
          {
            id: 'ms356-a3',
            label: 'Змінити `L3VNI 50100` на `50101` лише на `GAMMA-BGW-02`.',
            feedback:
              'Катастрофічно: порушує симетрію VXLAN VNI з `GAMMA-BGW-01`, `ALPHA-BGW` та `BETA-BGW`.'
          }
        ],
        preconditions: [
          'Перевірте наявність транзитного `vlan <id> vn-segment 50100` та `interface Vlan<id>` (`vrf member TENANT-ERP`, `ip forward`) на `GAMMA-BGW-02`.',
          'Синхронізуйте намір VRF/NVE у `ND-CLUSTER-01` (`MSD-EUROFORGE`), щоб уникнути розбіжності конфігурацій.'
        ],
        riskWarning:
          'Додавання `member vni 50100 associate-vrf` негайно активує L3VNI `50100` в апаратній таблиці `GAMMA-BGW-02`.',
        preventionSummary:
          'Виконуйте порівняння `show nve vni` між основним і резервним BGW у кожному майданчику після розгортання VRF у NDFC.'
      }
    },
    pl: {
      title: 'Połowa ruchu wychodzącego TENANT-ERP w DR-GAMMA cicho znika mimo poprawnych tras VRF',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas testów przełączenia w `DR-GAMMA` przełącznik `GAMMA-LEAF-301` ma poprawne trasy ECMP EVPN Type-5 do `10.111.0.0/24` (`DC-ALPHA`) przez `GAMMA-BGW-01` i `GAMMA-BGW-02`. Około 50% przepływów działa poprawnie, a drugie 50% wygasa bez ruchu powrotnego.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-SPINE-01/02` -> `GAMMA-BGW-01` & `GAMMA-BGW-02` (`TENANT-ERP`, `L3VNI 50100`, `Lo100` `10.230.100.1/32`) <-> `ISN-RS-01/02` <-> `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Nie wyłączaj `GAMMA-BGW-02` na stałe; ustal, dlaczego jeden z dwóch BGW w DR nie przekazuje ramek VXLAN dla `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms356-p1',
          label: 'Porównaj `show nve vni` oraz konfigurację `interface nve1` między `GAMMA-BGW-01` i `GAMMA-BGW-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `GAMMA-BGW-02` ma `vrf context TENANT-ERP` i instaluje trasy Type-5 w RIB, ale pod `interface nve1` brakuje `member vni 50100 associate-vrf`, więc nie enkapsuluje ani nie dekapsuluje ruchu L3VNI `50100`.'
        },
        {
          id: 'ms356-p2',
          label: 'Sprawdź `show ip route vrf TENANT-ERP 10.111.0.0/24` i tranzytowy VLAN L3VNI na `GAMMA-BGW-02`',
          analysis:
            'Potwierdza mylący objaw: w RIB płaszczyzny sterowania trasa istnieje (`segid: 50100`), ale `interface nve1` odrzuca pakiety danych z powodu braku `associate-vrf`.'
        },
        {
          id: 'ms356-p3',
          label: 'Sprawdź moc optyczną `DCI-CARRIER-B` na `GAMMA-BGW-02` `Eth1/2`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): optyka `GAMMA-BGW-02` i underlay są zdrowe; L3VNI `50100` nie jest po prostu powiązane z `nve1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms356-h1',
          label: 'Na `GAMMA-BGW-02` brakuje `member vni 50100 associate-vrf` pod `interface nve1`, przez co BGP wypełnia RIB `TENANT-ERP`, a NVE porzuca pakiety VXLAN L3VNI `50100`.',
          feedback:
            'Potwierdzone: `show nve vni` pomija `50100` na `GAMMA-BGW-02`, a pod `interface nve1` brak `member vni 50100 associate-vrf`.'
        },
        {
          id: 'ms356-h2',
          label: '`GAMMA-BGW-02` wymaga `multisite ingress-replication` na `member vni 50100`.',
          feedback:
            'Obalone: L3VNI (`50100`) używają `associate-vrf`, a nie `multisite ingress-replication`.'
        },
        {
          id: 'ms356-h3',
          label: 'Na `GAMMA-LEAF-301` brakuje SVI dla `L3VNI 50100`.',
          feedback:
            'Obalone: `GAMMA-BGW-01` przekazuje 50% ruchu z `GAMMA-LEAF-301` bez problemu; błąd leży na `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms356-a1',
            label: 'Usuń `vrf context TENANT-ERP` z `GAMMA-BGW-02` i pozostaw tylko `GAMMA-BGW-01`.',
            feedback:
              'Likwiduje nadmiarowość BGW dla `TENANT-ERP` w `DR-GAMMA`, a `GAMMA-BGW-02` wciąż rozgłaszałoby `Loopback100`.'
          },
          {
            id: 'ms356-a2',
            label: 'Potwierdź obecność tranzytowego VLAN/SVI (`vn-segment 50100` i `ip forward`) na `GAMMA-BGW-02`, dodaj `member vni 50100 associate-vrf` pod `interface nve1` i zweryfikuj `50100 Up` w `show nve vni`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wiąże `L3VNI 50100` z `nve1` na `GAMMA-BGW-02`, przywracając symetryczną obsługę VXLAN na obu BGW.'
          },
          {
            id: 'ms356-a3',
            label: 'Zmień `L3VNI 50100` na `50101` tylko na `GAMMA-BGW-02`.',
            feedback:
              'Katastrofalne: niszczy spójność VXLAN VNI względem `GAMMA-BGW-01`, `ALPHA-BGW` i `BETA-BGW`.'
          }
        ],
        preconditions: [
          'Zweryfikuj obecność tranzytowego `vlan <id> vn-segment 50100` oraz `interface Vlan<id>` (`vrf member TENANT-ERP`, `ip forward`) na `GAMMA-BGW-02`.',
          'Zsynchronizuj intencję VRF/NVE w `ND-CLUSTER-01` (`MSD-EUROFORGE`), aby NDFC nie zgłaszał dryftu.'
        ],
        riskWarning:
          'Dodanie `member vni 50100 associate-vrf` natychmiast uruchamia L3VNI `50100` w sprzęcie na `GAMMA-BGW-02`.',
        preventionSummary:
          'Wprowadź kontrolę porównawczą `show nve vni` między głównym i zapasowym BGW w każdym ośrodku po wdrożeniu VRF w NDFC.'
      }
    }
  });

  // 357. NDFC Intent & Compliance: Out-of-band CLI edit creates Out-of-Sync drift and deployment block
  addSim({
    id: 'ms-sim-357',
    en: {
      title: 'ND-CLUSTER-01 Blocks MSD-EUROFORGE Deployment With Out-of-Sync Compliance Drift on ALPHA-BGW-01',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'When attempting to push a new `TENANT-ERP` subnet from `ND-CLUSTER-01` (`MSD-EUROFORGE`), `ALPHA-BGW-01` turns `Out-of-Sync` in Fabric Overview and the config preview proposes deleting a custom `route-map RM-DCI-MED` added via SSH during last week’s carrier incident.',
        reportedTopology:
          '`ND-CLUSTER-01` (`10.99.0.11-.13`, `MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-BGW-01` (`10.100.0.201`).',
        initialConstraints:
          'Do not blindly hit `Deploy` (risking silent loss of the carrier MED emergency tuning) and do not leave `ND-CLUSTER-01` permanently out of sync.'
      },
      stage2Probes: [
        {
          id: 'ms357-p1',
          label: 'Inspect `ND-CLUSTER-01` Pending Config Diff (`Show Diff`) on `ALPHA-BGW-01` vs running-config',
          signal: 'high',
          mttrDeltaMin: 2,
          command: '# NDFC View -> Fabric FAB-ALPHA -> ALPHA-BGW-01 -> Config Status (Out-of-Sync) -> Pending Config Diff\nALPHA-BGW-01# show running-config | section RM-DCI-MED',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! NDFC Pending Diff for ALPHA-BGW-01:\n' +
            '- route-map RM-DCI-MED permit 10\n' +
            '-   set metric 50\n' +
            '- router bgp 65100 -> neighbor 172.31.1.2 -> route-map RM-DCI-MED out\n' +
            '+ router bgp 65100 -> neighbor 172.31.1.2 -> route-map MSD_DEFAULT_OUT out\n' +
            '! Out-of-band CLI edit bypassed NDFC intent database, so NDFC Recalculate proposes reverting it!',
          analysis:
            'High-signal isolation (+2 min MTTR): An emergency SSH edit attached `RM-DCI-MED` directly on `ALPHA-BGW-01` without updating NDFC policy/freeform intent. NDFC’s Configuration Compliance engine (`CC`) detects the drift (`Out-of-Sync`) and generates negative diff lines (`-`) to purge the unrecognized CLI on the next `Deploy`.'
        },
        {
          id: 'ms357-p2',
          label: 'Verify whether `RM-DCI-MED` is still operationally required for `DCI-CARRIER-A` traffic engineering',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp ipv4 unicast neighbors 172.31.1.2 advertised-routes | include 10.100.100.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '*> 10.100.100.1/32  metric 50  (Required by carrier ticket INC-4419 until fiber re-balance completes)',
          analysis:
            'Confirms `RM-DCI-MED` (`metric 50`) is still actively needed for `INC-4419` and must be preserved in NDFC intent rather than erased.'
        },
        {
          id: 'ms357-p3',
          label: 'Restart NDFC `config-compliance` pod on `ND-CLUSTER-01`',
          signal: 'low',
          mttrDeltaMin: 6,
          command: 'ndfc-cli# appctl status config-compliance',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'config-compliance: Running (Healthy)',
          analysis:
            'Low-signal detour (+6 min MTTR): The compliance engine is working as designed—flagging genuine running-vs-intent drift.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms357-h1',
          label: 'An out-of-band SSH edit added `RM-DCI-MED` to `ALPHA-BGW-01` outside `ND-CLUSTER-01`, causing NDFC compliance drift (`Out-of-Sync`) and proposing to erase `RM-DCI-MED` on `Deploy`.',
          isCorrect: true,
          feedback:
            'Confirmed: Pending Diff explicitly shows `- route-map RM-DCI-MED` because NDFC’s intent DB still holds `MSD_DEFAULT_OUT`.'
        },
        {
          id: 'ms357-h2',
          label: '`ND-CLUSTER-01` lost SSH reachability to `ALPHA-BGW-01` over OOB `10.99.0.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: NDFC successfully polled running-config and generated an exact line-by-line config diff.'
        },
        {
          id: 'ms357-h3',
          label: 'Nexus Dashboard `MSD-EUROFORGE` cannot deploy `TENANT-ERP` subnets to BGWs.',
          isCorrect: false,
          feedback:
            'Disproved: `MSD-EUROFORGE` handles `TENANT-ERP` deployments natively once device policy intent matches running state.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms357-a1',
            label: 'Click `Recalculate & Deploy` immediately to force NDFC to overwrite `ALPHA-BGW-01`.',
            isSafe: false,
            feedback:
              'Violates constraint: deletes `RM-DCI-MED` (`metric 50`) while `INC-4419` still requires it, triggering unintended DCI path shift.'
          },
          {
            id: 'ms357-a2',
            label: 'Capture the out-of-band `RM-DCI-MED` policy into NDFC via a clean `switch_freeform` / `route-map` policy attach on `ALPHA-BGW-01` (or `MSD-EUROFORGE` BGP policy), run `Recalculate Config` to confirm zero unintended `-` removals in Pending Diff, and then `Deploy` the new `TENANT-ERP` subnet.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: reconciles NDFC intent with the required live `RM-DCI-MED` state before safely deploying the new `TENANT-ERP` change.'
          },
          {
            id: 'ms357-a3',
            label: 'Disable Configuration Compliance (`CC`) checks across `FAB-ALPHA` and push `TENANT-ERP` via SSH.',
            isSafe: false,
            feedback:
              'Breaks single source of truth: guarantees future NDFC deployments will overwrite manual changes unpredictably.'
          }
        ],
        preconditions: [
          'Inspect every line of `Recalculate Config` -> `Preview` on `ALPHA-BGW-01` before clicking `Deploy`.',
          'Record ticket `INC-4419` expiry tag on the NDFC `RM-DCI-MED` policy so it is cleaned up cleanly once carrier work closes.'
        ],
        riskWarning:
          'When mixing `switch_freeform` with NDFC-managed BGP neighbors, ensure no duplicate `neighbor 172.31.1.2 route-map ... out` conflict triggers a deployment validation error.',
        fixCommands:
          '! Step 1: Model RM-DCI-MED inside NDFC Policy (Policies -> Add Policy -> route_map / bgp_neighbor_route_map or switch_freeform)\n' +
          '! Step 2: Recalculate & Preview on ALPHA-BGW-01 -> verify 0 deletions of RM-DCI-MED\n' +
          '! Step 3: Deploy TENANT-ERP subnet from MSD-EUROFORGE',
        rollbackCommands:
          '! If NDFC policy validation fails, remove newly added NDFC policy object; switch running-config remains untouched until Deploy succeeds',
        verificationOutput:
          '# Simulated evidence\n' +
          'ND-CLUSTER-01 -> FAB-ALPHA -> ALPHA-BGW-01: Config Status = In-Sync\n' +
          'ALPHA-BGW-01# show bgp ipv4 unicast neighbors 172.31.1.2 advertised-routes | include 10.100.100.1\n' +
          '*> 10.100.100.1/32  metric 50  (Preserved alongside new TENANT-ERP deployment)',
        preventionSummary:
          'Enforce a strict rule: any emergency CLI change on NDFC-managed switches must be reconciled into `ND-CLUSTER-01` intent within the same change window.'
      }
    },
    uk: {
      title: 'ND-CLUSTER-01 блокує розгортання в MSD-EUROFORGE через розбіжність конфігурації Out-of-Sync на ALPHA-BGW-01',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'При спробі додати нову підмережу `TENANT-ERP` через `ND-CLUSTER-01` (`MSD-EUROFORGE`) вузол `ALPHA-BGW-01` переходить у статус `Out-of-Sync`, а попередній перегляд конфігурації пропонує видалити кастомну `route-map RM-DCI-MED`, додану по SSH під час інциденту оператора минулого тижня.',
        reportedTopology:
          '`ND-CLUSTER-01` (`10.99.0.11-.13`, `MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-BGW-01` (`10.100.0.201`).',
        initialConstraints:
          'Не натискайте `Deploy` наосліп (щоб не знести налаштування MED оператора) і не залишайте `ND-CLUSTER-01` у постійному стані `Out-of-Sync`.'
      },
      stage2Probes: [
        {
          id: 'ms357-p1',
          label: 'Переглянути `Pending Config Diff` у `ND-CLUSTER-01` для `ALPHA-BGW-01` порівняно з `running-config`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): екстрена зміна по SSH додала `RM-DCI-MED` без відображення в намірах NDFC. Рушій відповідності NDFC фіксує дрейф (`Out-of-Sync`) і планує видалити нерозпізнані рядки (`-`) при наступному `Deploy`.'
        },
        {
          id: 'ms357-p2',
          label: 'Перевірити, чи досі потрібна `RM-DCI-MED` для інженерії трафіку `DCI-CARRIER-A`',
          analysis:
            'Підтверджує, що `RM-DCI-MED` (`metric 50`) досі активно використовується для тікета `INC-4419` і повинна бути збережена в намірах NDFC.'
        },
        {
          id: 'ms357-p3',
          label: 'Перезапустити службу `config-compliance` на `ND-CLUSTER-01`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): служба відповідності працює коректно, виявляючи реальну розбіжність між комутатором і БД намірів.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms357-h1',
          label: 'Позасмугова правка по SSH додала `RM-DCI-MED` на `ALPHA-BGW-01` в обхід `ND-CLUSTER-01`, викликавши `Out-of-Sync` і спробу NDFC видалити її при `Deploy`.',
          feedback:
            'Підтверджено: Pending Diff явно містить `- route-map RM-DCI-MED`, бо в БД намірів NDFC досі записана `MSD_DEFAULT_OUT`.'
        },
        {
          id: 'ms357-h2',
          label: '`ND-CLUSTER-01` втратив SSH-звʼязок із `ALPHA-BGW-01` у мережі OOB `10.99.0.0/24`.',
          feedback:
            'Спростовано: NDFC успішно зчитав конфігурацію та побудував точний посторінковий diff.'
        },
        {
          id: 'ms357-h3',
          label: 'Nexus Dashboard `MSD-EUROFORGE` не підтримує розгортання підмереж `TENANT-ERP` на BGW.',
          feedback:
            'Спростовано: `MSD-EUROFORGE` штатно розгортає `TENANT-ERP`, щойно намір пристрою узгоджено з реальним станом.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms357-a1',
            label: 'Негайно натиснути `Recalculate & Deploy`, щоб NDFC перезаписав `ALPHA-BGW-01`.',
            feedback:
              'Порушує обмеження: видалить `RM-DCI-MED` (`metric 50`), доки її потребує `INC-4419`, спричинивши небажане зміщення трафіку DCI.'
          },
          {
            id: 'ms357-a2',
            label: 'Перенести позасмугову політику `RM-DCI-MED` у намір NDFC (через політику BGP або `switch_freeform` для `ALPHA-BGW-01`), виконати `Recalculate Config`, переконатися у відсутності небажаних видалень у Diff і виконати `Deploy` нової підмережі `TENANT-ERP`.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує базу намірів NDFC із необхідною живою політикою `RM-DCI-MED` перед безпечним розгортанням `TENANT-ERP`.'
          },
          {
            id: 'ms357-a3',
            label: 'Вимкнути перевірку відповідності (`CC`) у `FAB-ALPHA` і розгорнути `TENANT-ERP` по SSH.',
            feedback:
              'Руйнує єдине джерело істини: наступні розгортання NDFC непередбачувано затруть ручні правки.'
          }
        ],
        preconditions: [
          'Перегляньте кожен рядок у `Recalculate Config` -> `Preview` для `ALPHA-BGW-01` перед натисканням `Deploy`.',
          'Позначте політику `RM-DCI-MED` номером тікета `INC-4419` для подальшого прибирання після завершення робіт оператора.'
        ],
        riskWarning:
          'При поєднанні `switch_freeform` і керованих NDFC сусідів BGP переконайтеся у відсутності дублювання `route-map ... out`, щоб не викликати помилку валідації.',
        preventionSummary:
          'Запровадьте суворе правило: будь-яка екстрена CLI-правка на керованих NDFC комутаторах має бути перенесена в наміри `ND-CLUSTER-01` у межах того самого вікна змін.'
      }
    },
    pl: {
      title: 'ND-CLUSTER-01 blokuje wdrożenie w MSD-EUROFORGE z powodu dryftu Out-of-Sync na ALPHA-BGW-01',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas próby wypchnięcia nowej podsieci `TENANT-ERP` z `ND-CLUSTER-01` (`MSD-EUROFORGE`), `ALPHA-BGW-01` przechodzi w stan `Out-of-Sync` w Fabric Overview, a podgląd konfiguracji proponuje usunięcie niestandardowej `route-map RM-DCI-MED` dodanej przez SSH podczas awarii u operatora w zeszłym tygodniu.',
        reportedTopology:
          '`ND-CLUSTER-01` (`10.99.0.11-.13`, `MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-BGW-01` (`10.100.0.201`).',
        initialConstraints:
          'Nie klikaj na ślepo `Deploy` (ryzykując skasowanie tuningu MED operatora) i nie pozostawiaj `ND-CLUSTER-01` trwale w stanie `Out-of-Sync`.'
      },
      stage2Probes: [
        {
          id: 'ms357-p1',
          label: 'Sprawdź `Pending Config Diff` w `ND-CLUSTER-01` dla `ALPHA-BGW-01` wobec `running-config`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): awaryjna zmiana przez SSH dodała `RM-DCI-MED` na `ALPHA-BGW-01` bez aktualizacji intencji w NDFC. Silnik zgodności wykrywa dryft (`Out-of-Sync`) i generuje usunięcia (`-`) przy kolejnym `Deploy`.'
        },
        {
          id: 'ms357-p2',
          label: 'Zweryfikuj, czy `RM-DCI-MED` jest nadal wymagana dla inżynierii ruchu `DCI-CARRIER-A`',
          analysis:
            'Potwierdza, że `RM-DCI-MED` (`metric 50`) jest wciąż aktywnie wymagana przez zgłoszenie `INC-4419` i musi pozostać zachowana w intencji NDFC.'
        },
        {
          id: 'ms357-p3',
          label: 'Zrestartuj usługę `config-compliance` na `ND-CLUSTER-01`',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): silnik zgodności działa prawidłowo, sygnalizując faktyczny rozjazd między przełącznikiem a bazą intencji.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms357-h1',
          label: 'Ręczna zmiana przez SSH dodała `RM-DCI-MED` na `ALPHA-BGW-01` poza `ND-CLUSTER-01`, wywołując `Out-of-Sync` i propozycję skasowania `RM-DCI-MED` przy `Deploy`.',
          feedback:
            'Potwierdzone: Pending Diff wyraźnie zawiera `- route-map RM-DCI-MED`, ponieważ baza intencji NDFC nadal zakłada `MSD_DEFAULT_OUT`.'
        },
        {
          id: 'ms357-h2',
          label: '`ND-CLUSTER-01` stracił dostęp SSH do `ALPHA-BGW-01` po sieci OOB `10.99.0.0/24`.',
          feedback:
            'Obalone: NDFC poprawnie odczytał running-config i wygenerował dokładny diff linia po linii.'
        },
        {
          id: 'ms357-h3',
          label: 'Nexus Dashboard `MSD-EUROFORGE` nie obsługuje wdrażania podsieci `TENANT-ERP` na BGW.',
          feedback:
            'Obalone: `MSD-EUROFORGE` wdraża `TENANT-ERP` natywnie, gdy tylko intencja urządzenia odpowiada stanowi rzeczywistemu.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms357-a1',
            label: 'Kliknij od razu `Recalculate & Deploy`, aby NDFC nadpisał `ALPHA-BGW-01`.',
            feedback:
              'Narusza ograniczenie: usuwa `RM-DCI-MED` (`metric 50`), gdy `INC-4419` wciąż jej wymaga, wywołując niepożądane przesunięcie ruchu DCI.'
          },
          {
            id: 'ms357-a2',
            label: 'Przenieś pozapasmową politykę `RM-DCI-MED` do intencji NDFC (przez politykę BGP lub `switch_freeform` na `ALPHA-BGW-01`), wykonaj `Recalculate Config`, upewnij się co do braku niechcianych usunięć w Diff i wykonaj `Deploy` nowej podsieci `TENANT-ERP`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uzgadnia bazę intencji NDFC z wymaganą regułą `RM-DCI-MED` przed bezpiecznym wdrożeniem `TENANT-ERP`.'
          },
          {
            id: 'ms357-a3',
            label: 'Wyłącz kontrolę zgodności (`CC`) w `FAB-ALPHA` i wdróż `TENANT-ERP` przez SSH.',
            feedback:
              'Niszczy jedno źródło prawdy: przyszłe wdrożenia NDFC w nieprzewidywalny sposób nadpiszą ręczne zmiany.'
          }
        ],
        preconditions: [
          'Przejrzyj każdą linię w `Recalculate Config` -> `Preview` dla `ALPHA-BGW-01` przed kliknięciem `Deploy`.',
          'Oznacz politykę `RM-DCI-MED` numerem zgłoszenia `INC-4419` do posprzątania po zakończeniu prac operatora.'
        ],
        riskWarning:
          'Przy łączeniu `switch_freeform` z sąsiadami BGP zarządzanymi przez NDFC upewnij się, że nie powstaje duplikat `route-map ... out` blokujący walidację wdrożenia.',
        preventionSummary:
          'Wymuś ścisłą zasadę: każda awaryjna zmiana CLI na przełącznikach zarządzanych przez NDFC musi zostać odwzorowana w intencji `ND-CLUSTER-01` w tym samym oknie zmiany.'
      }
    }
  });

  // 358. NDFC Intent & Compliance: Local Easy_Fabric attachment without MSD Multi-Site Overlay Extension
  addSim({
    id: 'ms-sim-358',
    en: {
      title: 'New Stretched Network VLAN 115 Works Inside DC-BETA Yet Never Appears on Any BGW or DC-ALPHA Switch',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'An automation engineer onboarded `VLAN 115` (`L2VNI 10115`, `10.115.0.0/24`) in `TENANT-ERP` on `ND-CLUSTER-01`. Hosts on `BETA-LEAF-201` and `BETA-LEAF-204` communicate locally across `FAB-BETA`, yet `BETA-BGW-01/02` and `ALPHA-BGW-01/02` never program `VNI 10115` and `DC-ALPHA` hosts cannot reach `10.115.0.0/24` at L2 or L3.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `MSD-EUROFORGE` -> `FAB-ALPHA` & `FAB-BETA` -> `BETA-LEAF-201/204` (`VLAN 115`), `BETA-BGW-01/02`, `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Do not push manual CLI onto BGWs outside NDFC; locate the intent gap in `ND-CLUSTER-01`.'
      },
      stage2Probes: [
        {
          id: 'ms358-p1',
          label: 'Inspect `MSD-EUROFORGE` Network `NET-ERP-115` attachment scope and `Multi-Site Overlay Extension` flag in `ND-CLUSTER-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: '# NDFC API / UI: MSD-EUROFORGE -> Networks -> NET-ERP-115 -> Edit / Attachments\n# Also check ALPHA-BGW-01 & BETA-BGW-01: show nve vni 10115',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'NDFC MSD-EUROFORGE -> Network NET-ERP-115:\n' +
            '  Parent Fabric Created Under: FAB-BETA (Child Fabric local network!) instead of MSD-EUROFORGE!\n' +
            '  BGW Attachments (BETA-BGW-01/02, ALPHA-BGW-01/02): Not Attached / Disabled\n' +
            'BETA-BGW-01# show nve vni 10115\n' +
            '! Empty (VNI 10115 not provisioned on BGWs; Type-5 / Type-3 never cross DCI)',
          analysis:
            'High-signal isolation (+2 min MTTR): The engineer created `NET-ERP-115` locally inside child fabric `FAB-BETA` (or left BGW `Multi-Site Overlay Extension` unchecked), so `ND-CLUSTER-01` never pushed `L2VNI 10115` / `10.115.0.0/24` to `BETA-BGW-01/02` or `FAB-ALPHA`.'
        },
        {
          id: 'ms358-p2',
          label: 'Inspect `BETA-LEAF-201` `show nve vni 10115` and `show bgp l2vpn evpn 10.115.0.0/24` on `BETA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-LEAF-201# show nve vni 10115\nBETA-BGW-01# show bgp l2vpn evpn 10.115.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-LEAF-201# show nve vni 10115\n' +
            'nve1  10115   115   Up   CP   L2 [239.1.1.115]\n' +
            'BETA-BGW-01# show bgp l2vpn evpn 10.115.0.0/24\n' +
            '! 10.115.0.0/24 SVI prefix missing on BGWs because NET-ERP-115 was never attached to BGW/MSD scope',
          analysis:
            'Confirms `BETA-LEAF-201` has `10115` locally up inside `FAB-BETA`, while `BETA-BGW-01` has neither `L2VNI 10115` nor Multi-Site Type-3/Type-5 propagation for `NET-ERP-115`.'
        },
        {
          id: 'ms358-p3',
          label: 'Verify `ISN-RS-01` `retain route-target all` configuration',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ISN-RS-01# show bgp l2vpn evpn summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'All 6 BGWs Established with healthy prefix counts',
          analysis:
            'Low-signal detour (+4 min MTTR): `ISN-RS-01` is healthy; `ND-CLUSTER-01` never deployed `NET-ERP-115` to the Multi-Site scope or BGWs.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms358-h1',
          label: '`NET-ERP-115` was created as a child-fabric (`FAB-BETA` local) network instead of at the `MSD-EUROFORGE` Multi-Site parent scope (with BGW `Multi-Site Overlay Extension`), so BGWs and `FAB-ALPHA` never received `L2VNI 10115` / `VLAN 115` intent.',
          isCorrect: true,
          feedback:
            'Confirmed: NDFC shows `NET-ERP-115` scoped under child `FAB-BETA` with zero BGW attachments, leaving `BETA-BGW-01/02` and `ALPHA-BGW-01/02` without `VNI 10115`.'
        },
        {
          id: 'ms358-h2',
          label: '`BETA-SPINE-01` blocked `L2VNI 10115` because `239.1.1.115` is outside RFC 2365.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-LEAF-201` and `BETA-LEAF-204` already forward `10115` cleanly across `BETA-SPINE-01`.'
        },
        {
          id: 'ms358-h3',
          label: '`ND-CLUSTER-01` refuses to deploy any VNI above `10110`.',
          isCorrect: false,
          feedback:
            'Disproved: NDFC supports 24-bit VNIs up to 16M (`10220` already runs in `FAB-BETA`); the issue is fabric scope (`FAB-BETA` vs `MSD-EUROFORGE`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms358-a1',
            label: 'Define `NET-ERP-115` (`VLAN 115`, `L2VNI 10115`, `10.115.0.0/24`) at the `MSD-EUROFORGE` Multi-Site Domain level (attaching `BETA-LEAF-201/204`, target `ALPHA-LEAF` ports, and BGWs with `Multi-Site Overlay Extension` enabled), then `Recalculate & Deploy` across `MSD-EUROFORGE`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: promotes `NET-ERP-115` to proper Multi-Site NDFC intent so `ALPHA-BGW`, `BETA-BGW`, and target leaves stay 100% consistent.'
          },
          {
            id: 'ms358-a2',
            label: 'SSH directly into `ALPHA-BGW-01/02` and `BETA-BGW-01/02` to configure `vlan 115` / `member vni 10115` manually.',
            isSafe: false,
            feedback:
              'Violates constraint and causes NDFC `Out-of-Sync` compliance drift that will be wiped on the next `MSD-EUROFORGE` deploy.'
          },
          {
            id: 'ms358-a3',
            label: 'Create a second duplicate `NET-ERP-115` inside child fabric `FAB-ALPHA` without linking `MSD-EUROFORGE`.',
            isSafe: false,
            feedback:
              'Incomplete: child-fabric-only networks still omit BGW `multisite ingress-replication` and `MSD` synchronization.'
          }
        ],
        preconditions: [
          'If `NET-ERP-115` already has active hosts on `BETA-LEAF-201/204`, detach/re-attach carefully during a brief change window or use NDFC MSD network import/migration workflow so `VLAN 115` is not bounced unnecessarily.',
          'Verify `L2VNI 10115` does not collide with existing VNIs across `FAB-ALPHA`, `FAB-BETA`, and `DR-GAMMA`.'
        ],
        riskWarning:
          'Deleting and recreating a child-fabric NDFC Network while ports are active temporarily removes `Vlan115` on `BETA-LEAF-201/204`; use MSD `Move/Import` or schedule a 5-minute maintenance window.',
        fixCommands:
          '! NDFC MSD-EUROFORGE Workflow:\n' +
          '! 1. MSD-EUROFORGE -> Networks -> Create/Promote NET-ERP-115 (VRF: TENANT-ERP, VLAN: 115, VNI: 10115, GW: 10.115.0.1/24)\n' +
          '! 2. Enable Multi-Site Overlay Extension -> Attach ALPHA-BGW-01/02, BETA-BGW-01/02, and target Leaf interfaces\n' +
          '! 3. Recalculate & Deploy from MSD-EUROFORGE',
        rollbackCommands:
          '! Detach NET-ERP-115 from ALPHA-BGW/BETA-BGW in MSD-EUROFORGE and Deploy if rollback of L2 stretch is required',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show nve vni 10115\n' +
          'nve1  10115   115   Up   CP   L2 [MS-IR: 10.200.100.1]\n' +
          'BETA-BGW-01# show nve vni 10115\n' +
          'nve1  10115   115   Up   CP   L2 [MS-IR: 10.100.100.1]',
        preventionSummary:
          'Disable ad-hoc Network creation inside child fabrics (`FAB-ALPHA`/`FAB-BETA`) for Multi-Site tenants; require all `TENANT-ERP` networks to originate from `MSD-EUROFORGE`.'
      }
    },
    uk: {
      title: 'Нова розтягнута мережа VLAN 115 працює в межах DC-BETA, але не зʼявляється на жодному BGW чи в DC-ALPHA',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Інженер автоматизації створив `VLAN 115` (`L2VNI 10115`, `10.115.0.0/24`) у `TENANT-ERP` на `ND-CLUSTER-01`. Хости на `BETA-LEAF-201` і `BETA-LEAF-204` звʼязуються всередині `FAB-BETA`, але `BETA-BGW-01/02` та `ALPHA-BGW-01/02` не мають `VNI 10115`, і вузли `DC-ALPHA` не бачать `10.115.0.0/24`.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `MSD-EUROFORGE` -> `FAB-ALPHA` & `FAB-BETA` -> `BETA-LEAF-201/204` (`VLAN 115`), `BETA-BGW-01/02`, `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Не вводьте ручний CLI на BGW в обхід NDFC; знайдіть прогалину в намірах `ND-CLUSTER-01`.'
      },
      stage2Probes: [
        {
          id: 'ms358-p1',
          label: 'Перевірити область привʼязки мережі `NET-ERP-115` і прапорець `Multi-Site Overlay Extension` у `ND-CLUSTER-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `NET-ERP-115` створили локально в дочірній фабриці `FAB-BETA` замість рівня `MSD-EUROFORGE` (без привʼязки BGW із `Multi-Site Overlay Extension`), тому BGW і `FAB-ALPHA` не отримали наміру `L2VNI 10115`.'
        },
        {
          id: 'ms358-p2',
          label: 'Перевірити `show nve vni 10115` на `BETA-LEAF-201` і `BETA-BGW-01`',
          analysis:
            'Підтверджує, що `BETA-LEAF-201` має активний `10115`, а на `BETA-BGW-01` VNI `10115` повністю відсутній через неповний Multi-Site шаблон.'
        },
        {
          id: 'ms358-p3',
          label: 'Перевірити `retain route-target all` на `ISN-RS-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `ISN-RS-01` здоровий; проблема в тому, що `ND-CLUSTER-01` взагалі не розгорнув `NET-ERP-115` на рівні Multi-Site.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms358-h1',
          label: 'Мережу `NET-ERP-115` створили на рівні дочірньої фабрики `FAB-BETA` замість батьківського домену `MSD-EUROFORGE` (з `Multi-Site Overlay Extension` на BGW), тому BGW і `FAB-ALPHA` не отримали `L2VNI 10115`.',
          feedback:
            'Підтверджено: NDFC показує `NET-ERP-115` у межах `FAB-BETA` без привʼязки до BGW, через що `BETA-BGW-01/02` та `ALPHA-BGW-01/02` не мають `VNI 10115`.'
        },
        {
          id: 'ms358-h2',
          label: '`BETA-SPINE-01` заблокував `L2VNI 10115`, бо адреса `239.1.1.115` виходить за межі RFC 2365.',
          feedback:
            'Спростовано: `BETA-LEAF-201` і `BETA-LEAF-204` вже вільно працюють із `10115` через `BETA-SPINE-01`.'
        },
        {
          id: 'ms358-h3',
          label: '`ND-CLUSTER-01` не підтримує розгортання VNI вищих за `10110`.',
          feedback:
            'Спростовано: NDFC підтримує 24-бітні VNI (`10220` уже працює у `FAB-BETA`); причина в області видимості (`FAB-BETA` проти `MSD-EUROFORGE`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms358-a1',
            label: 'Створити або перенести `NET-ERP-115` (`VLAN 115`, `L2VNI 10115`, `10.115.0.0/24`) на рівень `MSD-EUROFORGE`, увімкнути `Multi-Site Overlay Extension`, привʼязати BGW і цільові порти Leaf та виконати `Recalculate & Deploy`.',
            feedback:
              'Затверджене детерміноване виправлення: переносить `NET-ERP-115` у правильний Multi-Site намір NDFC для синхронного розгортання на BGW і обох фабриках.'
          },
          {
            id: 'ms358-a2',
            label: 'Зайти по SSH на `ALPHA-BGW-01/02` і `BETA-BGW-01/02` та вручну прописати `vlan 115` / `member vni 10115`.',
            feedback:
              'Порушує обмеження і спричиняє дрейф `Out-of-Sync` у NDFC, який буде затертий при наступному деплої.'
          },
          {
            id: 'ms358-a3',
            label: 'Створити окрему копію `NET-ERP-115` всередині дочірньої фабрики `FAB-ALPHA` без `MSD-EUROFORGE`.',
            feedback:
              'Неповноцінно: локальні мережі дочірніх фабрик не налаштовують `multisite ingress-replication` і синхронізацію BGW.'
          }
        ],
        preconditions: [
          'Якщо на `BETA-LEAF-201/204` вже є активні хости в `VLAN 115`, використовуйте процедуру імпорту/перенесення в MSD або вікно обслуговування, щоб не перервати трафік.',
          'Перевірте відсутність колізій `L2VNI 10115` у `FAB-ALPHA`, `FAB-BETA` та `DR-GAMMA`.'
        ],
        riskWarning:
          'Видалення й повторне створення мережі NDFC за активних портів тимчасово зніме `Vlan115` на `BETA-LEAF-201/204`; використовуйте імпорт у MSD або планове вікно.',
        preventionSummary:
          'Обмежте створення локальних мереж у дочірніх фабриках для Multi-Site тенантів; усі мережі `TENANT-ERP` мають створюватися в `MSD-EUROFORGE`.'
      }
    },
    pl: {
      title: 'Nowa rozciągnięta sieć VLAN 115 działa wewnątrz DC-BETA, lecz nie pojawia się na żadnym BGW ani w DC-ALPHA',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Inżynier automatyzacji utworzył `VLAN 115` (`L2VNI 10115`, `10.115.0.0/24`) w `TENANT-ERP` na `ND-CLUSTER-01`. Hosty na `BETA-LEAF-201` i `BETA-LEAF-204` komunikują się lokalnie w `FAB-BETA`, ale `BETA-BGW-01/02` i `ALPHA-BGW-01/02` nie mają `VNI 10115`, a `DC-ALPHA` nie osiąga `10.115.0.0/24`.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `MSD-EUROFORGE` -> `FAB-ALPHA` & `FAB-BETA` -> `BETA-LEAF-201/204` (`VLAN 115`), `BETA-BGW-01/02`, `ALPHA-BGW-01/02`.',
        initialConstraints:
          'Nie wprowadzaj ręcznego CLI na BGW poza NDFC; znajdź lukę intencji w `ND-CLUSTER-01`.'
      },
      stage2Probes: [
        {
          id: 'ms358-p1',
          label: 'Sprawdź zakres sieci `NET-ERP-115` i flagę `Multi-Site Overlay Extension` w `ND-CLUSTER-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sieć `NET-ERP-115` utworzono lokalnie w podrzędnym fabric `FAB-BETA` zamiast w domenie nadrzędnej `MSD-EUROFORGE` (lub bez `Multi-Site Overlay Extension` na BGW), więc BGW i `FAB-ALPHA` nigdy nie otrzymały intencji `L2VNI 10115`.'
        },
        {
          id: 'ms358-p2',
          label: 'Sprawdź `show nve vni 10115` na `BETA-LEAF-201` i `BETA-BGW-01`',
          analysis:
            'Potwierdza aktywne `10115` na `BETA-LEAF-201` i całkowity brak `VNI 10115` na `BETA-BGW-01`.'
        },
        {
          id: 'ms358-p3',
          label: 'Sprawdź konfigurację `retain route-target all` na `ISN-RS-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `ISN-RS-01` działa poprawnie; `ND-CLUSTER-01` w ogóle nie wdrożył `NET-ERP-115` w zakresie Multi-Site.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms358-h1',
          label: '`NET-ERP-115` utworzono jako sieć lokalną w `FAB-BETA` zamiast w nadrzędnym zakresie `MSD-EUROFORGE` (z `Multi-Site Overlay Extension` na BGW), przez co BGW i `FAB-ALPHA` nie dostały `L2VNI 10115`.',
          feedback:
            'Potwierdzone: NDFC pokazuje `NET-ERP-115` pod `FAB-BETA` bez załączników BGW, pozostawiając `BETA-BGW-01/02` i `ALPHA-BGW-01/02` bez `VNI 10115`.'
        },
        {
          id: 'ms358-h2',
          label: '`BETA-SPINE-01` zablokował `L2VNI 10115`, ponieważ `239.1.1.115` wykracza poza RFC 2365.',
          feedback:
            'Obalone: `BETA-LEAF-201` i `BETA-LEAF-204` już bez problemu przesyłają `10115` przez `BETA-SPINE-01`.'
        },
        {
          id: 'ms358-h3',
          label: '`ND-CLUSTER-01` nie pozwala wdrażać VNI wyższych niż `10110`.',
          feedback:
            'Obalone: NDFC obsługuje 24-bitowe VNI (`10220` już działa w `FAB-BETA`); problemem jest zakres (`FAB-BETA` vs `MSD-EUROFORGE`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms358-a1',
            label: 'Utwórz lub zmigruj `NET-ERP-115` (`VLAN 115`, `L2VNI 10115`, `10.115.0.0/24`) na poziom `MSD-EUROFORGE`, włącz `Multi-Site Overlay Extension`, podepnij BGW i docelowe porty Leaf oraz wykonaj `Recalculate & Deploy`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przenosi `NET-ERP-115` do właściwej intencji Multi-Site NDFC, zapewniając spójne wdrożenie na BGW i w obu fabricach.'
          },
          {
            id: 'ms358-a2',
            label: 'Zaloguj się przez SSH na `ALPHA-BGW-01/02` i `BETA-BGW-01/02` i ręcznie dopisz `vlan 115` / `member vni 10115`.',
            feedback:
              'Narusza wymaganie i tworzy dryft `Out-of-Sync` w NDFC, który zostanie skasowany przy kolejnym wdrożeniu.'
          },
          {
            id: 'ms358-a3',
            label: 'Utwórz drugą kopię `NET-ERP-115` wewnątrz `FAB-ALPHA` bez łączenia w `MSD-EUROFORGE`.',
            feedback:
              'Niekompletne: sieci lokalne w podrzędnych fabricach nadal pomijają `multisite ingress-replication` i synchronizację BGW.'
          }
        ],
        preconditions: [
          'Jeśli na `BETA-LEAF-201/204` pracują już hosty w `VLAN 115`, użyj procedury importu/migracji do MSD lub zaplanuj krótkie okno serwisowe.',
          'Zweryfikuj brak kolizji `L2VNI 10115` w `FAB-ALPHA`, `FAB-BETA` i `DR-GAMMA`.'
        ],
        riskWarning:
          'Usunięcie i ponowne utworzenie sieci NDFC przy aktywnych portach chwilowo zdejmie `Vlan115` z `BETA-LEAF-201/204`; użyj importu MSD lub okna serwisowego.',
        preventionSummary:
          'Zablokuj tworzenie sieci dla najemców Multi-Site w podrzędnych fabricach; wszystkie sieci `TENANT-ERP` muszą powstawać w `MSD-EUROFORGE`.'
      }
    }
  });

  // 359. NDFC Intent & Compliance: ND-CLUSTER-01 node 2 split-brain / Kafka degradation stalls Deploy while data plane is healthy
  addSim({
    id: 'ms-sim-359',
    en: {
      title: 'ND-CLUSTER-01 Stalls All Fabric Deployments and Telemetry Shows Stale Alarms After OOB Maintenance',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Following maintenance on the OOB management switch hosting `10.99.0.11-.13`, `ND-CLUSTER-01` UI marks half of `FAB-ALPHA` and `FAB-BETA` switches `Unreachable/Degraded`, and any `MSD-EUROFORGE` deployment freezes at `In-Progress 10%`. Yet production ERP and WMS data-plane pings and BGP sessions are reported healthy.',
        reportedTopology:
          '`ND-CLUSTER-01` (Nodes `10.99.0.11`, `10.99.0.12`, `10.99.0.13` in OOB `10.99.0.0/24` + Data network) -> `FAB-ALPHA`, `FAB-BETA`, `DR-GAMMA`.',
        initialConstraints:
          'Do not reboot all three `ND-CLUSTER-01` nodes simultaneously or touch production switches while controller state is degraded.'
      },
      stage2Probes: [
        {
          id: 'ms359-p1',
          label: 'Inspect `acs health` / `kubectl get pods` / cluster quorum status and inter-node reachability on `ND-CLUSTER-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'nd-node1# acs health\nnd-node1# ping 10.99.0.12 -c 5\nnd-node1# ping 10.99.0.13 -c 5',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nd-node1# acs health\n' +
            'Cluster Quorum: DEGRADED (2/3 nodes healthy; node-2 10.99.0.12 OOB Mgmt NIC dropped / Kafka ISR under-replicated!)\n' +
            'nd-node1# ping 10.99.0.12 -c 5 -> 100% packet loss\n' +
            'nd-node1# ping 10.99.0.13 -c 5 -> 0% packet loss\n' +
            '! NDFC Kafka/Cassandra write-quorum stalls Deploy jobs & switch polling while switch data plane stays unaffected!',
          analysis:
            'High-signal isolation (+2 min MTTR): Node 2 (`10.99.0.12`) lost its OOB/cluster interconnect during the OOB switch work, breaking 3-node Kafka/Cassandra partition leadership and putting `ND-CLUSTER-01` into degraded quorum (`2/3` with under-replicated partitions)—freezing NDFC UI telemetry and `Deploy` tasks without affecting NX-OS forwarding.'
        },
        {
          id: 'ms359-p2',
          label: 'Verify production data-plane health independently via SSH to `ALPHA-BGW-01` and `BETA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn summary\nALPHA-BGW-01# show nve peers',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp l2vpn evpn summary -> All neighbors Established\n' +
            'ALPHA-BGW-01# show nve peers -> 10.200.100.1 Up, 10.230.100.1 Up',
          analysis:
            'Confirms the NX-OS EVPN Multi-Site control and data planes are 100% healthy; this is strictly a controller-cluster (`ND-CLUSTER-01`) quorum outage.'
        },
        {
          id: 'ms359-p3',
          label: 'Run `Recalculate & Deploy` repeatedly from `ND-CLUSTER-01` GUI',
          signal: 'low',
          mttrDeltaMin: 6,
          command: '# NDFC GUI -> Retry Deploy',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Task queued behind stalled Kafka consumer group (Timeout waiting for broker ISR)',
          analysis:
            'Low-signal detour (+6 min MTTR): Retrying `Deploy` queues more stuck tasks into a degraded Kafka/Cassandra cluster.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms359-h1',
          label: 'OOB switch maintenance severed node 2 (`10.99.0.12`) from `ND-CLUSTER-01`, breaking Kafka/Cassandra partition replication and stalling NDFC telemetry and `Deploy` queues while the switch data plane stays healthy.',
          isCorrect: true,
          feedback:
            'Confirmed: `acs health` reports node 2 (`10.99.0.12`) unreachable and Kafka ISR under-replicated, while `ALPHA-BGW-01` BGP/NVE states are 100% healthy.'
        },
        {
          id: 'ms359-h2',
          label: '`ALPHA-BGW-01` and `BETA-BGW-01` lost EVPN Multi-Site peering and stopped answering NDFC.',
          isCorrect: false,
          feedback:
            'Disproved: Direct SSH checks on `ALPHA-BGW-01` confirm all EVPN BGP sessions and NVE peers are `Up`.'
        },
        {
          id: 'ms359-h3',
          label: 'Switch SSH credentials expired across all three fabrics simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: `10.99.0.12` fails ICMP at Layer 3 (`100% loss`) and `acs health` explicitly flags cluster quorum/Kafka degradation.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms359-a1',
            label: 'Force-delete the `ND-CLUSTER-01` Kafka PVC volumes on nodes 1 and 3.',
            isSafe: false,
            feedback:
              'Catastrophic data loss: destroys NDFC fabric intent and telemetry state across `MSD-EUROFORGE`.'
          },
          {
            id: 'ms359-a2',
            label: 'Restore node 2 (`10.99.0.12`) OOB/cluster port VLAN & link on the OOB switch, wait for `acs health` and Kafka/Cassandra ISR sync to return `Healthy (3/3)`, clear any hung `In-Progress` NDFC deploy locks, and run `Rediscover/Recalculate` before retrying.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores full 3-node `ND-CLUSTER-01` quorum cleanly without touching live NX-OS switches or losing intent state.'
          },
          {
            id: 'ms359-a3',
            label: 'Reload `ALPHA-SPINE-01` and `BETA-SPINE-01` to force switches to re-register with NDFC.',
            isSafe: false,
            feedback:
              'Destructive and useless: switches do not initiate NDFC registration, and reloading spines disrupts live production.'
          }
        ],
        preconditions: [
          'Verify OOB switch port for `ND-CLUSTER-01` node 2 (`10.99.0.12`) matches exact access/trunk VLAN and MTU of nodes 1 and 3.',
          'Hold all `MSD-EUROFORGE` deployments until `acs health` reports `Healthy` on every core service (Kafka, Cassandra, Mongo/Postgres, NDFC).'
        ],
        riskWarning:
          'Once `10.99.0.12` reconnects, allow 5–10 minutes for Kafka/Cassandra rebalancing before triggering `Recalculate & Deploy`; verify no half-applied stale job executes automatically.',
        fixCommands:
          '! Step 1: On OOB-SW-01, restore node-2 port VLAN/no shut -> verify ping 10.99.0.12\n' +
          '! Step 2: On ND-CLUSTER-01 node-1:\n' +
          'acs health\n' +
          '! Wait until all 3 nodes and Kafka/Cassandra report Healthy, then clear stalled task & Rediscover',
        rollbackCommands:
          '! No switch rollback needed; if node-2 hardware NIC failed, replace/migrate node-2 via Nexus Dashboard cluster node recovery procedure',
        verificationOutput:
          '# Simulated evidence\n' +
          'nd-node1# acs health\n' +
          'Cluster Quorum: HEALTHY (3/3 nodes ready; Kafka ISR synced; Cassandra UN/UN/UN)\n' +
          'NDFC UI: FAB-ALPHA, FAB-BETA, DR-GAMMA switches Reachable / In-Sync',
        preventionSummary:
          'Connect `ND-CLUSTER-01` nodes across redundant OOB switches (LACP/active-standby bonds) and separate control-plane controller alerts from data-plane fabric incident severity.'
      }
    },
    uk: {
      title: 'ND-CLUSTER-01 зупиняє всі розгортання фабрики та показує застарілі аварії після робіт у мережі OOB',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після обслуговування комутатора OOB-управління, до якого підключені `10.99.0.11-.13`, інтерфейс `ND-CLUSTER-01` позначає половину комутаторів `FAB-ALPHA` і `FAB-BETA` як `Unreachable/Degraded`, а будь-яке розгортання `MSD-EUROFORGE` зависає на `In-Progress 10%`. Проте виробничий трафік ERP/WMS і сесії BGP працюють стабільно.',
        reportedTopology:
          '`ND-CLUSTER-01` (вузли `10.99.0.11`, `10.99.0.12`, `10.99.0.13` у мережі OOB `10.99.0.0/24`) -> `FAB-ALPHA`, `FAB-BETA`, `DR-GAMMA`.',
        initialConstraints:
          'Не перезавантажуйте всі три вузли `ND-CLUSTER-01` одночасно та не чіпайте робочі комутатори, доки стан контролера деградований.'
      },
      stage2Probes: [
        {
          id: 'ms359-p1',
          label: 'Перевірити `acs health` / кворум кластера та міжвузлову звʼязність на `ND-CLUSTER-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): вузол 2 (`10.99.0.12`) втратив OOB-звʼязок під час робіт на OOB-комутаторі, що порушило кворум Kafka/Cassandra (2/3 з недореплікованими партиціями) й заморозило задачі `Deploy` без жодного впливу на data plane комутаторів.'
        },
        {
          id: 'ms359-p2',
          label: 'Незалежно перевірити стан data plane і BGP через SSH на `ALPHA-BGW-01` і `BETA-BGW-01`',
          analysis:
            'Підтверджує 100% справність площин керування та даних EVPN Multi-Site; проблема стосується виключно кворуму контролера `ND-CLUSTER-01`.'
        },
        {
          id: 'ms359-p3',
          label: 'Повторно запускати `Recalculate & Deploy` з GUI `ND-CLUSTER-01`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): повторні запуски лише накопичують завислі завдання у деградованій черзі Kafka/Cassandra.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms359-h1',
          label: 'Роботи на OOB-комутаторі ізолювали вузол 2 (`10.99.0.12`) від `ND-CLUSTER-01`, порушивши реплікацію Kafka/Cassandra та зупинивши черги `Deploy` і телеметрії при здоровому data plane.',
          feedback:
            'Підтверджено: `acs health` показує недосяжність `10.99.0.12` і деградацію Kafka ISR, тоді як BGP/NVE на `ALPHA-BGW-01` працюють штатно.'
        },
        {
          id: 'ms359-h2',
          label: '`ALPHA-BGW-01` і `BETA-BGW-01` втратили піринг EVPN Multi-Site і перестали відповідати NDFC.',
          feedback:
            'Спростовано: пряма перевірка по SSH на `ALPHA-BGW-01` підтверджує стан `Up` усіх сесій EVPN і NVE.'
        },
        {
          id: 'ms359-h3',
          label: 'На всіх трьох фабриках одночасно прострочилися облікові дані SSH комутаторів.',
          feedback:
            'Спростовано: `10.99.0.12` не відповідає навіть на ICMP (`100% втрат`), а `acs health` прямо вказує на втрату кворуму кластера.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms359-a1',
            label: 'Примусово видалити томи Kafka PVC на вузлах 1 і 3 `ND-CLUSTER-01`.',
            feedback:
              'Катастрофічна втрата даних: знищить базу намірів NDFC і стан телеметрії для всього `MSD-EUROFORGE`.'
          },
          {
            id: 'ms359-a2',
            label: 'Відновити VLAN/порт вузла 2 (`10.99.0.12`) на OOB-комутаторі, дочекатися статусу `Healthy (3/3)` у `acs health` та синхронізації Kafka/Cassandra, очистити завислі блокування `In-Progress` і виконати `Rediscover/Recalculate`.',
            feedback:
              'Затверджене детерміноване виправлення: чисто відновлює 3-вузловий кворум `ND-CLUSTER-01` без втручання в робочі комутатори NX-OS.'
          },
          {
            id: 'ms359-a3',
            label: 'Перезавантажити `ALPHA-SPINE-01` і `BETA-SPINE-01`, щоб комутатори повторно зареєструвалися в NDFC.',
            feedback:
              'Деструктивно та безглуздо: комутатори не ініціюють реєстрацію в NDFC, а перезапуск Spine покладе продакшн.'
          }
        ],
        preconditions: [
          'Перевірте, що OOB-порт вузла 2 (`10.99.0.12`) має точно ті самі VLAN і MTU, що й вузли 1 та 3.',
          'Утримуйтеся від будь-яких `Deploy` у `MSD-EUROFORGE`, доки `acs health` не покаже `Healthy` для Kafka, Cassandra і NDFC.'
        ],
        riskWarning:
          'Після повернення `10.99.0.12` дайте 5–10 хвилин на ребалансування Kafka/Cassandra перед запуском `Recalculate & Deploy` та переконайтеся, що старі завислі завдання не виконаються автоматично.',
        preventionSummary:
          'Підключайте вузли `ND-CLUSTER-01` через резервовані OOB-комутатори та розділяйте алерти контролера й інциденти data plane фабрики.'
      }
    },
    pl: {
      title: 'ND-CLUSTER-01 blokuje wszystkie wdrożenia fabric i pokazuje nieaktualne alarmy po pracach w sieci OOB',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po konserwacji przełącznika OOB obsługującego `10.99.0.11-.13`, interfejs `ND-CLUSTER-01` oznacza połowę przełączników `FAB-ALPHA` i `FAB-BETA` jako `Unreachable/Degraded`, a każde wdrożenie `MSD-EUROFORGE` zawiesza się na `In-Progress 10%`. Mimo to ruch produkcyjny ERP/WMS i sesje BGP są zdrowe.',
        reportedTopology:
          '`ND-CLUSTER-01` (węzły `10.99.0.11`, `10.99.0.12`, `10.99.0.13` w OOB `10.99.0.0/24`) -> `FAB-ALPHA`, `FAB-BETA`, `DR-GAMMA`.',
        initialConstraints:
          'Nie restartuj wszystkich trzech węzłów `ND-CLUSTER-01` naraz i nie dotykaj przełączników produkcyjnych przy zdegradowanym kontrolerze.'
      },
      stage2Probes: [
        {
          id: 'ms359-p1',
          label: 'Sprawdź `acs health` / kworum klastra oraz łączność między węzłami w `ND-CLUSTER-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): węzeł 2 (`10.99.0.12`) utracił połączenie OOB podczas prac na przełączniku OOB, zrywając kworum partycji Kafka/Cassandra (`2/3` z niedoreplikowanymi partycjami) i zatrzymując kolejki `Deploy` bez wpływu na data plane przełączników.'
        },
        {
          id: 'ms359-p2',
          label: 'Zweryfikuj niezależnie stan data plane i BGP przez SSH na `ALPHA-BGW-01` i `BETA-BGW-01`',
          analysis:
            'Potwierdza 100% sprawności płaszczyzny sterowania i danych EVPN Multi-Site; awaria dotyczy wyłącznie kworum klastra `ND-CLUSTER-01`.'
        },
        {
          id: 'ms359-p3',
          label: 'Ponawiaj wielokrotnie `Recalculate & Deploy` w GUI `ND-CLUSTER-01`',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): ponowne próby tylko dokładają zablokowane zadania do zdegradowanej kolejki Kafka/Cassandra.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms359-h1',
          label: 'Prace na przełączniku OOB odcięły węzeł 2 (`10.99.0.12`) od `ND-CLUSTER-01`, psując replikację Kafka/Cassandra i blokując telemetrię oraz kolejki `Deploy` przy sprawnym data plane.',
          feedback:
            'Potwierdzone: `acs health` wskazuje nieosiągalność `10.99.0.12` i degradację Kafka ISR, podczas gdy BGP/NVE na `ALPHA-BGW-01` są w pełni sprawne.'
        },
        {
          id: 'ms359-h2',
          label: '`ALPHA-BGW-01` i `BETA-BGW-01` utraciły peering EVPN Multi-Site i przestały odpowiadać NDFC.',
          feedback:
            'Obalone: bezpośrednia weryfikacja SSH na `ALPHA-BGW-01` potwierdza stan `Up` wszystkich sesji EVPN i NVE.'
        },
        {
          id: 'ms359-h3',
          label: 'Poświadczenia SSH przełączników wygasły jednocześnie we wszystkich trzech fabricach.',
          feedback:
            'Obalone: `10.99.0.12` ma `100%` strat nawet na ICMP, a `acs health` wprost raportuje utratę kworum klastra.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms359-a1',
            label: 'Usuń siłowo wolumeny Kafka PVC na węzłach 1 i 3 `ND-CLUSTER-01`.',
            feedback:
              'Katastrofalna utrata danych: niszczy bazę intencji NDFC i stan telemetrii dla całego `MSD-EUROFORGE`.'
          },
          {
            id: 'ms359-a2',
            label: 'Przywróć port/VLAN węzła 2 (`10.99.0.12`) na przełączniku OOB, poczekaj aż `acs health` oraz Kafka/Cassandra wrócą do `Healthy (3/3)`, wyczyść zawieszone blokady `In-Progress` i wykonaj `Rediscover/Recalculate`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto przywraca 3-węzłowe kworum `ND-CLUSTER-01` bez ingerencji w pracujące przełączniki NX-OS.'
          },
          {
            id: 'ms359-a3',
            label: 'Zrestartuj `ALPHA-SPINE-01` i `BETA-SPINE-01`, aby wymusić ponowną rejestrację w NDFC.',
            feedback:
              'Destrukcyjne i bezcelowe: przełączniki nie inicjują rejestracji w NDFC, a restart Spine przerwie produkcję.'
          }
        ],
        preconditions: [
          'Sprawdź, czy port OOB dla węzła 2 (`10.99.0.12`) ma identyczny VLAN i MTU jak węzły 1 i 3.',
          'Wstrzymaj wszystkie wdrożenia `MSD-EUROFORGE`, dopóki `acs health` nie wykaże `Healthy` dla Kafka, Cassandra i NDFC.'
        ],
        riskWarning:
          'Po powrocie `10.99.0.12` odczekaj 5–10 minut na rebalans Kafka/Cassandra przed `Recalculate & Deploy` i upewnij się, że stare zadania nie wykonają się samoczynnie.',
        preventionSummary:
          'Podłączaj węzły `ND-CLUSTER-01` do nadmiarowych przełączników OOB oraz rozdziel alerty kontrolera od incydentów płaszczyzny danych fabric.'
      }
    }
  });

  // 360. NDFC Intent & Compliance: Freeform interface Loopback100 clash blocks Easy_Fabric validation
  addSim({
    id: 'ms-sim-360',
    en: {
      title: 'NDFC Rejects GAMMA-BGW-01 Config Preview With Overlapping Loopback100 Policy Validation Error',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'When running `Recalculate & Deploy` on `FAB-GAMMA` inside `ND-CLUSTER-01`, `GAMMA-BGW-01` fails configuration generation with `NDFC Validation Error: Conflicting intent on interface loopback100`, blocking deployment of a new `TENANT-SHARED` prefix.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-GAMMA` -> `GAMMA-BGW-01` (`Lo100` `10.230.100.1/32`).',
        initialConstraints:
          'Do not delete `Loopback100` (`10.230.100.1/32`) from the live switch during active DR validation.'
      },
      stage2Probes: [
        {
          id: 'ms360-p1',
          label: 'Inspect `GAMMA-BGW-01` Policies list in `ND-CLUSTER-01` for `interface loopback100` owners',
          signal: 'high',
          mttrDeltaMin: 2,
          command: '# NDFC UI: FAB-GAMMA -> Switches -> GAMMA-BGW-01 -> Policies -> filter "loopback100" / "freeform"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Policy 1 (System Generated): int_multisite_loopback (Template: Easy_Fabric / MSD BGW) -> interface loopback100 ip address 10.230.100.1/32\n' +
            'Policy 2 (Manual): switch_freeform [ID 9812] -> interface loopback100 ip router ospf UNDERLAY area 0.0.0.0\n' +
            '! NDFC throws CLI conflict / duplicate section ownership between auto-generated int_multisite_loopback and switch_freeform!',
          analysis:
            'High-signal isolation (+2 min MTTR): An operator previously added a manual `switch_freeform` policy (`ID 9812`) defining `interface loopback100` to inject `ip router ospf UNDERLAY area 0.0.0.0`. Because NDFC’s `MSD` / `Easy_Fabric` template already owns `interface loopback100` via `int_multisite_loopback`, two NDFC policies collide on the same interface block.'
        },
        {
          id: 'ms360-p2',
          label: 'Inspect `show running-config interface loopback100` on `GAMMA-BGW-01` vs `GAMMA-BGW-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-BGW-01# show running-config interface loopback100\nGAMMA-BGW-02# show running-config interface loopback100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface loopback100\n' +
            '  ip address 10.230.100.1/32\n' +
            '  ip router ospf UNDERLAY area 0.0.0.0\n' +
            '! GAMMA-BGW-02 deploys cleanly using int_multisite_loopback OSPF policy flag without switch_freeform!',
          analysis:
            'Confirms `GAMMA-BGW-02` achieves the exact same running config natively through the `int_multisite_loopback` / `OSPF` policy without a conflicting `switch_freeform`.'
        },
        {
          id: 'ms360-p3',
          label: 'Restart `GAMMA-BGW-01` NX-API / DCNM SSH session cache',
          signal: 'low',
          mttrDeltaMin: 5,
          command: '# NDFC -> Rediscover Switch GAMMA-BGW-01',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rediscovery succeeded; Recalculate still throws Conflicting intent on interface loopback100',
          analysis:
            'Low-signal detour (+5 min MTTR): Rediscovery cannot resolve two NDFC policies fighting over `interface loopback100`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms360-h1',
          label: 'A manual `switch_freeform` policy (`ID 9812`) for `interface loopback100` collides with NDFC’s system-generated `int_multisite_loopback` policy on `GAMMA-BGW-01`, aborting config generation.',
          isCorrect: true,
          feedback:
            'Confirmed: `GAMMA-BGW-01` has both `int_multisite_loopback` and manual `switch_freeform` `[ID 9812]` declaring `interface loopback100`, whereas `GAMMA-BGW-02` uses native `int_multisite_loopback` cleanly.'
        },
        {
          id: 'ms360-h2',
          label: '`10.230.100.1/32` fails NDFC IP validation because it matches `GAMMA-BGW-02` `Loopback100`.',
          isCorrect: false,
          feedback:
            'Disproved: Anycast BGWs (`GAMMA-BGW-01` and `GAMMA-BGW-02`) intentionally share `10.230.100.1/32` in `MSD-EUROFORGE`.'
        },
        {
          id: 'ms360-h3',
          label: '`GAMMA-BGW-01` NX-OS version does not support `Loopback100` above ID 99.',
          isCorrect: false,
          feedback:
            'Disproved: `Loopback100` is already running on `GAMMA-BGW-01` and `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms360-a1',
            label: 'Delete the system-generated `int_multisite_loopback` policy and manage `Loopback100` only via `switch_freeform`.',
            isSafe: false,
            feedback:
              'Dangerous: breaks `MSD-EUROFORGE` Multi-Site automation tracking for `GAMMA-BGW-01` VIP.'
          },
          {
            id: 'ms360-a2',
            label: 'Ensure the native `int_multisite_loopback` / `Easy_Fabric` policy on `GAMMA-BGW-01` carries the required OSPF `UNDERLAY` Area `0.0.0.0` attributes (matching `GAMMA-BGW-02`), delete the redundant manual `switch_freeform` `[ID 9812]`, preview zero unintended `Loopback100` removal in `Recalculate`, and `Deploy`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the dual-policy collision cleanly while preserving `10.230.100.1/32` and OSPF advertisement uninterrupted on `GAMMA-BGW-01`.'
          },
          {
            id: 'ms360-a3',
            label: 'Rename `Loopback100` on `GAMMA-BGW-01` to `Loopback101`.',
            isSafe: false,
            feedback:
              'Unnecessary and violates the EuroForge standard (`Loopback100` across all 6 BGWs).'
          }
        ],
        preconditions: [
          'Inspect `Preview Config` after removing `switch_freeform` `[ID 9812]` to guarantee `no interface loopback100` or `no ip router ospf` does NOT appear in the generated diff.',
          'Verify `GAMMA-BGW-02` handles DR standby safely while deploying.'
        ],
        riskWarning:
          'Never delete a `switch_freeform` policy and hit `Deploy` without reading `Preview Config` first; confirm native `int_multisite_loopback` retains `ip router ospf UNDERLAY area 0.0.0.0`.',
        fixCommands:
          '! NDFC UI Workflow on GAMMA-BGW-01:\n' +
          '! 1. Verify int_multisite_loopback / fabric underlay policy includes OSPF Area 0 on Loopback100\n' +
          '! 2. Delete conflicting manual policy switch_freeform [ID 9812]\n' +
          '! 3. Recalculate Config -> Confirm Preview shows NO deletion of Loopback100 or OSPF -> Deploy',
        rollbackCommands:
          '! If Preview removes OSPF on Loopback100, do not Deploy; re-verify fabric OSPF Area 0 template parameter for BGW VIP loopback before deleting freeform',
        verificationOutput:
          '# Simulated evidence\n' +
          'ND-CLUSTER-01 -> FAB-GAMMA -> GAMMA-BGW-01: Config Status = In-Sync (0 Validation Errors)\n' +
          'GAMMA-BGW-01# show ip ospf interface loopback100 | include Area\n' +
          '  Process ID UNDERLAY VRF default, area 0.0.0.0',
        preventionSummary:
          'Require peer review on any `switch_freeform` NDFC policy and disallow freeform blocks targeting interfaces already managed by `Easy_Fabric` / `MSD` templates.'
      }
    },
    uk: {
      title: 'NDFC відхиляє перегляд конфігурації GAMMA-BGW-01 з помилкою конфлікту політики Loopback100',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Під час запуску `Recalculate & Deploy` для `FAB-GAMMA` у `ND-CLUSTER-01` вузол `GAMMA-BGW-01` падає на генерації конфігурації з помилкою `NDFC Validation Error: Conflicting intent on interface loopback100`, блокуючи розгортання нового префікса `TENANT-SHARED`.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-GAMMA` -> `GAMMA-BGW-01` (`Lo100` `10.230.100.1/32`).',
        initialConstraints:
          'Не видаляйте `Loopback100` (`10.230.100.1/32`) із живого комутатора під час активної перевірки DR.'
      },
      stage2Probes: [
        {
          id: 'ms360-p1',
          label: 'Перевірити список політик `GAMMA-BGW-01` у `ND-CLUSTER-01` на власників `interface loopback100`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): раніше оператор додав ручну політику `switch_freeform` (`ID 9812`) для `interface loopback100`, щоб прописати OSPF. Оскільки шаблон `int_multisite_loopback` NDFC уже володіє `interface loopback100`, дві політики конфліктують.'
        },
        {
          id: 'ms360-p2',
          label: 'Порівняти `show running-config interface loopback100` на `GAMMA-BGW-01` та `GAMMA-BGW-02`',
          analysis:
            'Підтверджує, що `GAMMA-BGW-02` формує ідентичну конфігурацію штатно через `int_multisite_loopback` без `switch_freeform`.'
        },
        {
          id: 'ms360-p3',
          label: 'Виконати `Rediscover Switch` для `GAMMA-BGW-01` у NDFC',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): повторне виявлення не усуває конфлікт між двома політиками NDFC на одному інтерфейсі.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms360-h1',
          label: 'Ручна політика `switch_freeform` (`ID 9812`) для `interface loopback100` конфліктує зі системно згенерованою `int_multisite_loopback` на `GAMMA-BGW-01`, зупиняючи генерацію конфігу.',
          feedback:
            'Підтверджено: `GAMMA-BGW-01` містить обидві політики (`int_multisite_loopback` і `switch_freeform` `[ID 9812]`) для `Loopback100`, тоді як `GAMMA-BGW-02` працює лише з нативною політикою.'
        },
        {
          id: 'ms360-h2',
          label: '`10.230.100.1/32` не проходить валідацію NDFC через збіг із `GAMMA-BGW-02` `Loopback100`.',
          feedback:
            'Спростовано: Anycast BGW (`GAMMA-BGW-01` і `GAMMA-BGW-02`) навмисно поділяють `10.230.100.1/32` у `MSD-EUROFORGE`.'
        },
        {
          id: 'ms360-h3',
          label: 'Версія NX-OS на `GAMMA-BGW-01` не підтримує `Loopback100` з номером понад 99.',
          feedback:
            'Спростовано: `Loopback100` уже активно працює на обох `GAMMA-BGW-01` та `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms360-a1',
            label: 'Видалити системну політику `int_multisite_loopback` і керувати `Loopback100` лише через `switch_freeform`.',
            feedback:
              'Небезпечно: руйнує автоматичне відстеження VIP Multi-Site у `MSD-EUROFORGE` для `GAMMA-BGW-01`.'
          },
          {
            id: 'ms360-a2',
            label: 'Переконатися, що штатна політика `int_multisite_loopback` / `Easy_Fabric` для `GAMMA-BGW-01` містить параметри OSPF `UNDERLAY` Area `0.0.0.0` (як на `GAMMA-BGW-02`), видалити дублюючий `switch_freeform` `[ID 9812]`, перевірити відсутність видалень у `Preview` і виконати `Deploy`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває конфлікт двох політик, не перериваючи `10.230.100.1/32` та анонс OSPF на `GAMMA-BGW-01`.'
          },
          {
            id: 'ms360-a3',
            label: 'Перейменувати `Loopback100` на `GAMMA-BGW-01` у `Loopback101`.',
            feedback:
              'Зайве і порушує стандарт EuroForge (`Loopback100` на всіх 6 BGW).'
          }
        ],
        preconditions: [
          'Обовʼязково перегляньте `Preview Config` після видалення `switch_freeform` `[ID 9812]`, щоб упевнитися у відсутності `no interface loopback100` чи `no ip router ospf`.',
          'Переконайтеся, що `GAMMA-BGW-02` готовий страхувати DR на час розгортання.'
        ],
        riskWarning:
          'Ніколи не видаляйте `switch_freeform` із негайним `Deploy` без перевірки `Preview Config`; переконайтеся, що `int_multisite_loopback` утримує `ip router ospf UNDERLAY area 0.0.0.0`.',
        preventionSummary:
          'Вимагайте ревʼю будь-якої політики `switch_freeform` у NDFC та забороняйте freeform-блоки для інтерфейсів, якими вже керують шаблони `Easy_Fabric` / `MSD`.'
      }
    },
    pl: {
      title: 'NDFC odrzuca podgląd konfiguracji GAMMA-BGW-01 z błędem walidacji nakładającej się polityki Loopback100',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Podczas uruchamiania `Recalculate & Deploy` dla `FAB-GAMMA` w `ND-CLUSTER-01`, `GAMMA-BGW-01` przerywa generowanie konfiguracji błędem `NDFC Validation Error: Conflicting intent on interface loopback100`, blokując wdrożenie nowego prefiksu `TENANT-SHARED`.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-GAMMA` -> `GAMMA-BGW-01` (`Lo100` `10.230.100.1/32`).',
        initialConstraints:
          'Nie usuwaj `Loopback100` (`10.230.100.1/32`) z działającego przełącznika podczas aktywnej walidacji DR.'
      },
      stage2Probes: [
        {
          id: 'ms360-p1',
          label: 'Sprawdź listę polityk `GAMMA-BGW-01` w `ND-CLUSTER-01` pod kątem właścicieli `interface loopback100`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): operator dodał wcześniej ręczną politykę `switch_freeform` (`ID 9812`) dla `interface loopback100`, aby dopisać OSPF. Ponieważ szablon `int_multisite_loopback` już zarządza `interface loopback100`, obie polityki kolidują.'
        },
        {
          id: 'ms360-p2',
          label: 'Porównaj `show running-config interface loopback100` na `GAMMA-BGW-01` i `GAMMA-BGW-02`',
          analysis:
            'Potwierdza, że `GAMMA-BGW-02` generuje identyczną konfigurację natywnie przez `int_multisite_loopback` bez `switch_freeform`.'
        },
        {
          id: 'ms360-p3',
          label: 'Wykonaj `Rediscover Switch` dla `GAMMA-BGW-01` w NDFC',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): ponowne wykrycie nie rozwiązuje konfliktu dwóch polityk NDFC na tym samym interfejsie.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms360-h1',
          label: 'Ręczna polityka `switch_freeform` (`ID 9812`) dla `interface loopback100` koliduje z systemową polityką `int_multisite_loopback` na `GAMMA-BGW-01`, przerywając walidację.',
          feedback:
            'Potwierdzone: `GAMMA-BGW-01` ma obie polityki (`int_multisite_loopback` i `switch_freeform` `[ID 9812]`) dla `Loopback100`, podczas gdy `GAMMA-BGW-02` używa wyłącznie natywnej polityki.'
        },
        {
          id: 'ms360-h2',
          label: '`10.230.100.1/32` nie przechodzi walidacji NDFC z powodu kolizji z `GAMMA-BGW-02` `Loopback100`.',
          feedback:
            'Obalone: Anycast BGW (`GAMMA-BGW-01` i `GAMMA-BGW-02`) celowo współdzielą `10.230.100.1/32` w `MSD-EUROFORGE`.'
        },
        {
          id: 'ms360-h3',
          label: 'Wersja NX-OS na `GAMMA-BGW-01` nie obsługuje `Loopback100` powyżej ID 99.',
          feedback:
            'Obalone: `Loopback100` działa już na obu węzłach `GAMMA-BGW-01` i `GAMMA-BGW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms360-a1',
            label: 'Usuń systemową politykę `int_multisite_loopback` i zarządzaj `Loopback100` wyłącznie przez `switch_freeform`.',
            feedback:
              'Niebezpieczne: psuje automatykę śledzenia VIP Multi-Site w `MSD-EUROFORGE` dla `GAMMA-BGW-01`.'
          },
          {
            id: 'ms360-a2',
            label: 'Upewnij się, że natywna polityka `int_multisite_loopback` / `Easy_Fabric` na `GAMMA-BGW-01` zawiera atrybuty OSPF `UNDERLAY` Area `0.0.0.0` (jak na `GAMMA-BGW-02`), usuń zbędny `switch_freeform` `[ID 9812]`, sprawdź brak usunięć w `Preview` i wykonaj `Deploy`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa kolizję polityk bez przerywania działania `10.230.100.1/32` i rozgłoszeń OSPF na `GAMMA-BGW-01`.'
          },
          {
            id: 'ms360-a3',
            label: 'Zmień nazwę `Loopback100` na `GAMMA-BGW-01` na `Loopback101`.',
            feedback:
              'Zbędne i łamie standard EuroForge (`Loopback100` na wszystkich 6 BGW).'
          }
        ],
        preconditions: [
          'Sprawdź `Preview Config` po usunięciu `switch_freeform` `[ID 9812]`, aby mieć pewność, że w diffie nie pojawia się `no interface loopback100` ani `no ip router ospf`.',
          'Zweryfikuj gotowość `GAMMA-BGW-02` jako zapasu podczas wdrożenia.'
        ],
        riskWarning:
          'Nigdy nie usuwaj `switch_freeform` z natychmiastowym `Deploy` bez obejrzenia `Preview Config`; potwierdź zachowanie `ip router ospf UNDERLAY area 0.0.0.0` przez `int_multisite_loopback`.',
        preventionSummary:
          'Wymagaj przeglądu parzystego dla każdej polityki `switch_freeform` w NDFC i zakaż tworzenia bloków freeform dla interfejsów zarządzanych już przez `Easy_Fabric` / `MSD`.'
      }
    }
  });

  // 361. NDFC Intent & Compliance: Saved-not-deployed network intent causes phantom routing absence
  addSim({
    id: 'ms-sim-361',
    en: {
      title: 'Operator Confirms New Subnet 10.250.30.0/24 in NDFC GUI Yet Switches Have Zero Knowledge of It',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'A junior engineer reports adding `NET-SHARED-295` (`10.250.30.0/24`, `VLAN 295`) under `TENANT-SHARED` in `ND-CLUSTER-01`, and sees the network listed in the `MSD-EUROFORGE` Networks table. However, workloads connected to `ALPHA-LEAF-104` `Eth1/20` have no link/SVI gateway `10.250.30.1` and `DC-BETA` sees no EVPN route.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-LEAF-104` (`Eth1/20`).',
        initialConstraints:
          'Do not recreate the network from scratch via CLI; inspect NDFC pending deployment and switch-attachment status first.'
      },
      stage2Probes: [
        {
          id: 'ms361-p1',
          label: 'Inspect `NET-SHARED-295` Deployment Status (`Pending` vs `Deployed`) and `Recalculate` pending diff in `ND-CLUSTER-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: '# NDFC UI: MSD-EUROFORGE -> Networks -> NET-SHARED-295 -> Network Attachments & Config Preview\nALPHA-LEAF-104# show running-config interface Vlan295',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'NDFC MSD-EUROFORGE -> NET-SHARED-295:\n' +
            '  Status: PENDING (Saved in NDFC intent database; Deploy button never executed!)\n' +
            '  ALPHA-LEAF-104 Eth1/20: Attached (Pending)  |  ALPHA-BGW-01/02: Attached (Pending)\n' +
            'ALPHA-LEAF-104# show running-config interface Vlan295\n' +
            '% Interface Vlan295 does not exist',
          analysis:
            'High-signal isolation (+2 min MTTR): The engineer clicked `Save` on the `NET-SHARED-295` creation and attachment wizard (saving intent into `ND-CLUSTER-01`’s database with status `PENDING`) without running `Deploy`, so zero NX-OS CLI was ever pushed to `ALPHA-LEAF-104` or BGWs.'
        },
        {
          id: 'ms361-p2',
          label: 'Check NDFC `Audit Log` / `Deployment History` for `NET-SHARED-295`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: '# NDFC UI: Operations -> Audit Log / Deployment History -> filter NET-SHARED-295',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10:04:12 UTC  Network_Create (NET-SHARED-295) -> Success (DB Save Only)\n' +
            '10:05:01 UTC  Network_Attach (ALPHA-LEAF-104 Eth1/20) -> Success (Pending Deploy)\n' +
            '! 0 Deploy jobs triggered after 10:05:01 UTC',
          analysis:
            'Confirms no deployment job was ever launched after saving attachments.'
        },
        {
          id: 'ms361-p3',
          label: 'Check `show bgp l2vpn evpn 10.250.30.0/24` on `ISN-RS-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ISN-RS-01# show bgp l2vpn evpn 10.250.30.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '% Network not in table',
          analysis:
            'Low-signal detour (+4 min MTTR): `ISN-RS-01` naturally has no route because `Vlan295` was never deployed onto `ALPHA-LEAF-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms361-h1',
          label: '`NET-SHARED-295` and its `ALPHA-LEAF-104` attachment were only saved in `ND-CLUSTER-01` (`PENDING` status) and never `Deploy`ed to the NX-OS switches.',
          isCorrect: true,
          feedback:
            'Confirmed: NDFC Audit Log shows DB Save + Attach (`Pending Deploy`) with zero Deploy jobs, and `Vlan295` does not exist on `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h2',
          label: '`ALPHA-LEAF-104` rejected `Vlan295` because `L3VNI 50900` reached a 1-VLAN limit.',
          isCorrect: false,
          feedback:
            'Disproved: No deployment attempt ever reached `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h3',
          label: '`ND-CLUSTER-01` RBAC automatically blocked `TENANT-SHARED` without logging.',
          isCorrect: false,
          feedback:
            'Disproved: The junior engineer had permission to create and attach `NET-SHARED-295` (both logged Success), and simply missed the `Deploy` step.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms361-a1',
            label: 'Click `Preview` on the `PENDING` `NET-SHARED-295` deployment in `MSD-EUROFORGE`, verify only the expected `VLAN 295` / `VNI` / `Vlan295` / `Eth1/20` stanzas appear (plus `TENANT-SHARED` export/import if needed), execute `Deploy`, and verify `10.250.30.1` + EVPN Type-5 propagation.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes the NDFC intent-to-device deployment safely after reviewing the generated CLI preview.'
          },
          {
            id: 'ms361-a2',
            label: 'Log into `ALPHA-LEAF-104` via SSH and configure `Vlan295` manually.',
            isSafe: false,
            feedback:
              'Violates constraint and leaves NDFC `PENDING` state unresolved, risking future drift.'
          },
          {
            id: 'ms361-a3',
            label: 'Delete `NET-SHARED-295` from `ND-CLUSTER-01` and force `Recalculate` across `FAB-ALPHA`.',
            isSafe: false,
            feedback:
              'Destructive: removes the requested shared-services subnet instead of deploying it.'
          }
        ],
        preconditions: [
          'Inspect `Preview Config` across `ALPHA-LEAF-104` and `ALPHA-BGW-01/02` to confirm no unrelated pending edits from other operators are bundled into the same `Deploy` batch.',
          'Verify `PL-SHARED-EXPORT` / consumer RT policies allow `10.250.30.0/24` where intended.'
        ],
        riskWarning:
          'Running a fabric-wide `Deploy` pushes *all* pending switch changes in that fabric; always inspect `Pending Config` per switch before approving.',
        fixCommands:
          '! NDFC UI: MSD-EUROFORGE -> Networks -> NET-SHARED-295 -> Actions -> Deploy\n' +
          '! Review Preview Config on ALPHA-LEAF-104 & BGWs -> Confirm Deploy',
        rollbackCommands:
          '! NDFC UI: Detach ALPHA-LEAF-104 Eth1/20 and BGWs from NET-SHARED-295 -> Deploy',
        verificationOutput:
          '# Simulated evidence\n' +
          'NDFC UI: NET-SHARED-295 Status = DEPLOYED\n' +
          'ALPHA-LEAF-104# show interface Vlan295 | include line protocol|Internet\n' +
          'Vlan295 is up, line protocol is up, Internet Address is 10.250.30.1/24',
        preventionSummary:
          'Include a post-change verification step in provisioning SOPs requiring both `NDFC Status = Deployed` AND `show interface Vlan<id>` check on the target leaf.'
      }
    },
    uk: {
      title: 'Оператор бачить нову підмережу 10.250.30.0/24 у GUI NDFC, але комутатори про неї нічого не знають',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Молодший інженер додав `NET-SHARED-295` (`10.250.30.0/24`, `VLAN 295`) у `TENANT-SHARED` на `ND-CLUSTER-01` і бачить мережу у списку `MSD-EUROFORGE`. Проте хости на `ALPHA-LEAF-104` `Eth1/20` не бачать шлюзу `10.250.30.1`, а `DC-BETA` не отримує маршруту EVPN.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-LEAF-104` (`Eth1/20`).',
        initialConstraints:
          'Не створюйте мережу заново через CLI; спершу перевірте статус очікування розгортання та привʼязки в NDFC.'
      },
      stage2Probes: [
        {
          id: 'ms361-p1',
          label: 'Перевірити статус розгортання `NET-SHARED-295` (`Pending` чи `Deployed`) і `Vlan295` на `ALPHA-LEAF-104`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): інженер натиснув `Save` у майстрі створення й привʼязки `NET-SHARED-295` (зберігши намір у БД `ND-CLUSTER-01` зі статусом `PENDING`), але так і не натиснув `Deploy`, тому на комутатори не пішло жодного рядка CLI.'
        },
        {
          id: 'ms361-p2',
          label: 'Переглянути `Audit Log` / `Deployment History` у NDFC для `NET-SHARED-295`',
          analysis:
            'Підтверджує, що після збереження привʼязки жодного завдання `Deploy` не запускалося.'
        },
        {
          id: 'ms361-p3',
          label: 'Перевірити `show bgp l2vpn evpn 10.250.30.0/24` на `ISN-RS-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `ISN-RS-01` природно не має маршруту, бо `Vlan295` ніколи не розгортався на `ALPHA-LEAF-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms361-h1',
          label: 'Мережа `NET-SHARED-295` та її привʼязка до `ALPHA-LEAF-104` були лише збережені в `ND-CLUSTER-01` (статус `PENDING`), але ніколи не виконано `Deploy` на комутатори NX-OS.',
          feedback:
            'Підтверджено: Audit Log NDFC містить лише DB Save + Attach (`Pending Deploy`) без жодного завдання Deploy, а `Vlan295` відсутній на `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h2',
          label: '`ALPHA-LEAF-104` відхилив `Vlan295` через ліміт в 1 VLAN для `L3VNI 50900`.',
          feedback:
            'Спростовано: жодна спроба розгортання взагалі не надходила на `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h3',
          label: 'Система RBAC `ND-CLUSTER-01` тихо заблокувала `TENANT-SHARED` без запису в журнал.',
          feedback:
            'Спростовано: інженер успішно створив і привʼязав `NET-SHARED-295` (обидві дії зафіксовані як Success) і просто пропустив крок `Deploy`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms361-a1',
            label: 'Натиснути `Preview` для очікуючого (`PENDING`) розгортання `NET-SHARED-295` у `MSD-EUROFORGE`, перевірити наявність лише очікуваних блоків `VLAN 295` / `Vlan295` / `Eth1/20`, виконати `Deploy` і перевірити `10.250.30.1`.',
            feedback:
              'Затверджене детерміноване виправлення: безпечно завершує розгортання наміру NDFC на пристрої після перевірки згенерованого CLI.'
          },
          {
            id: 'ms361-a2',
            label: 'Зайти по SSH на `ALPHA-LEAF-104` і прописати `Vlan295` вручну.',
            feedback:
              'Порушує обмеження і залишає стан `PENDING` у NDFC нерозвʼязаним.'
          },
          {
            id: 'ms361-a3',
            label: 'Видалити `NET-SHARED-295` із `ND-CLUSTER-01` і запустити `Recalculate` по всій `FAB-ALPHA`.',
            feedback:
              'Деструктивно: видалить потрібну підмережу спільних сервісів замість її розгортання.'
          }
        ],
        preconditions: [
          'Перегляньте `Preview Config` для `ALPHA-LEAF-104` і `ALPHA-BGW-01/02`, щоб переконатися, що в одному пакеті `Deploy` немає сторонніх незавершених правок інших операторів.',
          'Перевірте, чи дозволяють політики `PL-SHARED-EXPORT` / RT споживачів префікс `10.250.30.0/24` там, де потрібно.'
        ],
        riskWarning:
          'Загальнофабричний `Deploy` застосовує *всі* очікуючі зміни на комутаторах; завжди перевіряйте `Pending Config` перед підтвердженням.',
        preventionSummary:
          'Додайте до SOP розгортання обовʼязкову перевірку `NDFC Status = Deployed` разом із `show interface Vlan<id>` на цільовому leaf-комутаторі.'
      }
    },
    pl: {
      title: 'Operator widzi nową podsieć 10.250.30.0/24 w GUI NDFC, ale przełączniki nie mają o niej pojęcia',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Młodszy inżynier dodał `NET-SHARED-295` (`10.250.30.0/24`, `VLAN 295`) w `TENANT-SHARED` na `ND-CLUSTER-01` i widzi ją w tabeli Networks dla `MSD-EUROFORGE`. Jednak hosty na `ALPHA-LEAF-104` `Eth1/20` nie widzą bramy `10.250.30.1`, a `DC-BETA` nie ma trasy EVPN.',
        reportedTopology:
          '`ND-CLUSTER-01` (`MSD-EUROFORGE`) -> `FAB-ALPHA` -> `ALPHA-LEAF-104` (`Eth1/20`).',
        initialConstraints:
          'Nie twórz sieci od zera przez CLI; sprawdź najpierw status wdrożenia i podpięć w NDFC.'
      },
      stage2Probes: [
        {
          id: 'ms361-p1',
          label: 'Sprawdź status wdrożenia `NET-SHARED-295` (`Pending` vs `Deployed`) oraz `Vlan295` na `ALPHA-LEAF-104`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): inżynier kliknął `Save` w kreatorze `NET-SHARED-295` (zapisując intencję w bazie `ND-CLUSTER-01` ze statusem `PENDING`), lecz nie uruchomił `Deploy`, więc żaden wiersz CLI nie trafił na przełączniki.'
        },
        {
          id: 'ms361-p2',
          label: 'Sprawdź `Audit Log` / `Deployment History` w NDFC dla `NET-SHARED-295`',
          analysis:
            'Potwierdza, że po zapisaniu załączników nie uruchomiono żadnego zadania `Deploy`.'
        },
        {
          id: 'ms361-p3',
          label: 'Sprawdź `show bgp l2vpn evpn 10.250.30.0/24` na `ISN-RS-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `ISN-RS-01` naturalnie nie ma trasy, bo `Vlan295` nigdy nie został wdrożony na `ALPHA-LEAF-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms361-h1',
          label: '`NET-SHARED-295` oraz załącznik na `ALPHA-LEAF-104` zostały tylko zapisane w `ND-CLUSTER-01` (status `PENDING`), bez wykonania `Deploy` na przełączniki NX-OS.',
          feedback:
            'Potwierdzone: Audit Log NDFC pokazuje jedynie zapis do bazy + Attach (`Pending Deploy`) bez żadnego zadania Deploy, a `Vlan295` nie istnieje na `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h2',
          label: '`ALPHA-LEAF-104` odrzucił `Vlan295` z powodu limitu 1 VLAN-u na `L3VNI 50900`.',
          feedback:
            'Obalone: żadna próba wdrożenia nigdy nie dotarła do `ALPHA-LEAF-104`.'
        },
        {
          id: 'ms361-h3',
          label: 'System RBAC `ND-CLUSTER-01` po cichu zablokował `TENANT-SHARED` bez logowania.',
          feedback:
            'Obalone: inżynier miał uprawnienia do utworzenia i przypięcia `NET-SHARED-295` (oba logi Success) i po prostu pominął krok `Deploy`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms361-a1',
            label: 'Otwórz `Preview` dla oczekującego (`PENDING`) wdrożenia `NET-SHARED-295` w `MSD-EUROFORGE`, sprawdź obecność wyłącznie oczekiwanych sekcji `VLAN 295` / `Vlan295` / `Eth1/20`, uruchom `Deploy` i zweryfikuj `10.250.30.1`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: bezpiecznie finalizuje wdrożenie intencji NDFC na przełączniki po przeglądzie wygenerowanego CLI.'
          },
          {
            id: 'ms361-a2',
            label: 'Zaloguj się przez SSH na `ALPHA-LEAF-104` i dopisz `Vlan295` ręcznie.',
            feedback:
              'Narusza ograniczenie i pozostawia stan `PENDING` w NDFC nierozwiązany.'
          },
          {
            id: 'ms361-a3',
            label: 'Usuń `NET-SHARED-295` z `ND-CLUSTER-01` i wymuś `Recalculate` na całym `FAB-ALPHA`.',
            feedback:
              'Destrukcyjne: kasuje żądaną podsieć usług współdzielonych zamiast ją wdrożyć.'
          }
        ],
        preconditions: [
          'Przejrzyj `Preview Config` na `ALPHA-LEAF-104` i `ALPHA-BGW-01/02`, aby wykluczyć przypadkowe wdrożenie niepowiązanych oczekujących zmian innych operatorów.',
          'Sprawdź, czy polityki `PL-SHARED-EXPORT` / RT konsumentów zezwalają na `10.250.30.0/24` tam, gdzie trzeba.'
        ],
        riskWarning:
          'Wdrożenie na poziomie fabric wypycha *wszystkie* oczekujące zmiany na przełącznikach; zawsze zweryfikuj `Pending Config` przed zatwierdzeniem.',
        preventionSummary:
          'Dodaj do procedury wdrożeniowej wymóg sprawdzenia zarówno `NDFC Status = Deployed`, jak i `show interface Vlan<id>` na docelowym przełączniku leaf.'
      }
    }
  });

  // 362. Maintenance / GIR / ISSU: GIR system mode maintenance left active on ALPHA-BGW-01 after optical swap
  addSim({
    id: 'ms-sim-362',
    en: {
      title: 'ALPHA-BGW-02 Carries 100% of DC-ALPHA Multi-Site Load and Drops Bursts After ALPHA-BGW-01 Maintenance Closed',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Three hours after an optical maintenance window on `ALPHA-BGW-01` was marked complete, monitoring shows `ALPHA-BGW-02` carrying 100% of `DC-ALPHA` <-> `DC-BETA` traffic and experiencing microburst output drops, while `ALPHA-BGW-01` sits completely idle despite all interfaces reporting `up/up`.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1` up, `Eth1/49-50` up, `Lo100` `10.100.100.1`) & `ALPHA-BGW-02` (`Eth1/2` up, `Eth1/49-50` up) <-> `ISN-RS-01/02`.',
        initialConstraints:
          'Do not shut down `ALPHA-BGW-02`; inspect why `ALPHA-BGW-01` is avoided by both fabric spines and `ISN-RS-01/02`.'
      },
      stage2Probes: [
        {
          id: 'ms362-p1',
          label: 'Check `show system mode` / GIR maintenance status, `show ip ospf`, and `show bgp l2vpn evpn` isolate state on `ALPHA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BGW-01# show system mode\nALPHA-BGW-01# show maintenance profile\nALPHA-BGW-01# show bgp all summary | include isolate|Maint',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show system mode\n' +
            'System Mode: Maintenance   <-- GIR maintenance mode never exited!\n' +
            'ALPHA-BGW-01# show maintenance profile\n' +
            '  BGP Isolate: Enabled (AS-path/g-shut / Graceful Shutdown community advertised)\n' +
            '  OSPF Max-Metric Router-LSA: Active (metric 65535)\n' +
            '  NVE Multi-Site Loopback100: Admin-isolated / withdrawn',
          analysis:
            'High-signal isolation (+2 min MTTR): The engineer put `ALPHA-BGW-01` into Graceful Insertion and Removal (`GIR`) `system mode maintenance` before the optical swap and closed the change ticket without running `no system mode maintenance`. GIR keeps OSPF at max-metric `65535`, BGP isolated/graceful-shutdown, and `Loopback100` withdrawn—leaving `ALPHA-BGW-02` handling 100% of site traffic alone.'
        },
        {
          id: 'ms362-p2',
          label: 'Verify `ALPHA-BGW-01` `Eth1/1` optical DOM and `Eth1/49-50` OSPF neighbor state',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show interface Ethernet1/1 transceiver details\nALPHA-BGW-01# show ip ospf neighbors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1 Rx Power: -2.40 dBm (Healthy)\n' +
            'OSPF Neighbors: ALPHA-SPINE-01 FULL, ALPHA-SPINE-02 FULL (Stub/Max-Metric LSA active)',
          analysis:
            'Confirms the new optic on `Eth1/1` is completely healthy and ready to return to normal forwarding once GIR maintenance exits.'
        },
        {
          id: 'ms362-p3',
          label: 'Check `ALPHA-BGW-02` `Eth1/2` QoS queuing',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ALPHA-BGW-02# show policy-map interface Ethernet1/2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Output rate elevated due to carrying 2x site traffic alone',
          analysis:
            'Low-signal detour (+4 min MTTR): `ALPHA-BGW-02` is simply overloaded because `ALPHA-BGW-01` is still isolated in GIR maintenance mode.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms362-h1',
          label: '`ALPHA-BGW-01` was left in GIR `system mode maintenance` after the optical swap, keeping OSPF at max-metric, BGP isolated, and `Loopback100` withdrawn so `ALPHA-BGW-02` carries 100% of site load.',
          isCorrect: true,
          feedback:
            'Confirmed: `show system mode` explicitly reports `System Mode: Maintenance` with BGP Isolate and OSPF Max-Metric active.'
        },
        {
          id: 'ms362-h2',
          label: '`ALPHA-BGW-01` `Eth1/1` replacement SFP28 optic failed DOM checks.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/1` Rx power is `-2.40 dBm` (healthy) and physical interfaces are `up/up`.'
        },
        {
          id: 'ms362-h3',
          label: '`ISN-RS-01` configured `LOCAL_PREF 50` permanently on `ALPHA-BGW-01`.',
          isCorrect: false,
          feedback:
            'Disproved: The isolation comes directly from `ALPHA-BGW-01`’s active GIR maintenance profile.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms362-a1',
            label: 'Confirm `Eth1/1` (`DCI-CARRIER-A`) and `Eth1/49-50` counters show zero errors, exit GIR maintenance mode (`configure terminal` -> `no system mode maintenance`), and verify OSPF metric, BGP EVPN paths, and `Loopback100` ECMP restore across both BGWs.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: cleanly reverses GIR isolation so `ALPHA-BGW-01` resumes its 50% ECMP share and relieves `ALPHA-BGW-02`.'
          },
          {
            id: 'ms362-a2',
            label: 'Put `ALPHA-BGW-02` into `system mode maintenance` as well to balance them.',
            isSafe: false,
            feedback:
              'Total site outage: isolating both BGWs simultaneously severs `DC-ALPHA` from `DC-BETA` and `DR-GAMMA` completely.'
          },
          {
            id: 'ms362-a3',
            label: 'Remove `graceful-shutdown` community manually via route-map while leaving `system mode maintenance` active.',
            isSafe: false,
            feedback:
              'Incomplete and messy: OSPF max-metric `65535` and GIR NVE isolation remain active until `no system mode maintenance` is executed.'
          }
        ],
        preconditions: [
          'Verify `Eth1/1` optical power (`-2.40 dBm`), `Eth1/49-50` OSPF `FULL` state, and zero CRC errors on `ALPHA-BGW-01` before exiting GIR.',
          'Monitor `ALPHA-BGW-01` and `ALPHA-BGW-02` interface rates as `delay-restore` expires and ECMP rebalances.'
        ],
        riskWarning:
          'Exiting `system mode maintenance` triggers `delay-restore` (`300s` if configured) and re-introduces `ALPHA-BGW-01` into ECMP; watch for any transient reorder during the 1-second shift.',
        fixCommands:
          'configure terminal\n' +
          ' no system mode maintenance\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' system mode maintenance\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BGW-01# show system mode\n' +
          'System Mode: Normal\n' +
          'ALPHA-BGW-01# show interface Ethernet1/1 | include rate\n' +
          '  5 minute input rate 9.1 Gbps, output rate 8.8 Gbps (ECMP balanced with ALPHA-BGW-02)',
        preventionSummary:
          'Add an automated post-maintenance check (`show system mode == Normal`) and NDFC alert for switches remaining in `Maintenance` mode beyond the change window.'
      }
    },
    uk: {
      title: 'ALPHA-BGW-02 несе 100% міжмайданчикового навантаження DC-ALPHA і дропає піки після завершення робіт на ALPHA-BGW-01',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Через три години після закриття вікна заміни оптики на `ALPHA-BGW-01` моніторинг показує, що `ALPHA-BGW-02` обробляє 100% трафіку `DC-ALPHA` <-> `DC-BETA` і має мікросплескові втрати на виході, тоді як `ALPHA-BGW-01` повністю простоює, хоча всі порти у стані `up/up`.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1` up, `Eth1/49-50` up, `Lo100` `10.100.100.1`) & `ALPHA-BGW-02` (`Eth1/2` up, `Eth1/49-50` up) <-> `ISN-RS-01/02`.',
        initialConstraints:
          'Не вимикайте `ALPHA-BGW-02`; зʼясуйте, чому і Spine фабрики, і `ISN-RS-01/02` уникають `ALPHA-BGW-01`.'
      },
      stage2Probes: [
        {
          id: 'ms362-p1',
          label: 'Перевірити `show system mode`, профіль GIR та стан ізоляції BGP/OSPF на `ALPHA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): інженер перевів `ALPHA-BGW-01` у режим GIR `system mode maintenance` перед заміною оптики й закрив заявку, не виконавши `no system mode maintenance`. GIR утримує OSPF у max-metric `65535`, BGP в ізоляції та `Loopback100` виведеним.'
        },
        {
          id: 'ms362-p2',
          label: 'Перевірити оптику DOM на `Eth1/1` і стан сусідів OSPF на `Eth1/49-50` `ALPHA-BGW-01`',
          analysis:
            'Підтверджує, що нова оптика на `Eth1/1` абсолютно справна й готова до повернення в роботу після виходу з GIR.'
        },
        {
          id: 'ms362-p3',
          label: 'Перевірити черги QoS на `Eth1/2` `ALPHA-BGW-02`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `ALPHA-BGW-02` перевантажений лише тому, що `ALPHA-BGW-01` усе ще ізольований у режимі GIR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms362-h1',
          label: '`ALPHA-BGW-01` залишився в режимі GIR `system mode maintenance` після заміни оптики, тримаючи max-metric OSPF, ізоляцію BGP і вимкнений `Loopback100`, через що `ALPHA-BGW-02` тягне 100% трафіку.',
          feedback:
            'Підтверджено: `show system mode` прямо повідомляє `System Mode: Maintenance` з активними BGP Isolate і OSPF Max-Metric.'
        },
        {
          id: 'ms362-h2',
          label: 'Замінений оптичний модуль SFP28 на `ALPHA-BGW-01` `Eth1/1` не пройшов перевірку DOM.',
          feedback:
            'Спростовано: рівень Rx на `Eth1/1` становить `-2.40 dBm` (норма), а інтерфейси `up/up`.'
        },
        {
          id: 'ms362-h3',
          label: '`ISN-RS-01` назавжди закріпив `LOCAL_PREF 50` на `ALPHA-BGW-01`.',
          feedback:
            'Спростовано: ізоляція походить безпосередньо з активного профілю GIR на `ALPHA-BGW-01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms362-a1',
            label: 'Переконатися у відсутності помилок на `Eth1/1` (`DCI-CARRIER-A`) та `Eth1/49-50`, вийти з режиму обслуговування GIR (`no system mode maintenance`) і перевірити відновлення ECMP на обох BGW.',
            feedback:
              'Затверджене детерміноване виправлення: чисто знімає ізоляцію GIR, повертаючи `ALPHA-BGW-01` його 50% частку ECMP і розвантажуючи `ALPHA-BGW-02`.'
          },
          {
            id: 'ms362-a2',
            label: 'Також перевести `ALPHA-BGW-02` у `system mode maintenance` для балансу.',
            feedback:
              'Повний блекаут майданчика: ізоляція обох BGW одночасно відріже `DC-ALPHA` від `DC-BETA` та `DR-GAMMA`.'
          },
          {
            id: 'ms362-a3',
            label: 'Прибрати спільноту `graceful-shutdown` вручну через route-map, залишаючи `system mode maintenance` увімкненим.',
            feedback:
              'Неповноцінно й небезпечно: OSPF max-metric `65535` та ізоляція NVE GIR залишаться активними до виконання `no system mode maintenance`.'
          }
        ],
        preconditions: [
          'Перевірте оптичний рівень `Eth1/1` (`-2.40 dBm`), стан OSPF `FULL` на `Eth1/49-50` і нуль помилок CRC на `ALPHA-BGW-01` перед виходом із GIR.',
          'Спостерігайте за завантаженням обох BGW після завершення `delay-restore` і вирівнювання ECMP.'
        ],
        riskWarning:
          'Вихід із `system mode maintenance` запускає таймер `delay-restore` (300 с) і повертає `ALPHA-BGW-01` в ECMP; контролюйте короткочасне перерозподілення потоків.',
        preventionSummary:
          'Додайте автоматичну післяремонтну перевірку `show system mode == Normal` та алерт NDFC для комутаторів у режимі `Maintenance` понад вікно змін.'
      }
    },
    pl: {
      title: 'ALPHA-BGW-02 obsługuje 100% ruchu międzyośrodkowego DC-ALPHA i gubi pakiety po zamknięciu prac na ALPHA-BGW-01',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Trzy godziny po zamknięciu okna wymiany optyki na `ALPHA-BGW-01` monitoring pokazuje, że `ALPHA-BGW-02` przenosi 100% ruchu `DC-ALPHA` <-> `DC-BETA` i ma odrzucenia mikroburstów, podczas gdy `ALPHA-BGW-01` stoi bezczynnie mimo portów `up/up`.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1` up, `Eth1/49-50` up, `Lo100` `10.100.100.1`) & `ALPHA-BGW-02` (`Eth1/2` up, `Eth1/49-50` up) <-> `ISN-RS-01/02`.',
        initialConstraints:
          'Nie wyłączaj `ALPHA-BGW-02`; ustal, dlaczego zarówno Spine w fabric, jak i `ISN-RS-01/02` omijają `ALPHA-BGW-01`.'
      },
      stage2Probes: [
        {
          id: 'ms362-p1',
          label: 'Sprawdź `show system mode`, profil GIR i stan izolacji BGP/OSPF na `ALPHA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): inżynier wprowadził `ALPHA-BGW-01` w tryb GIR `system mode maintenance` przed wymianą optyki i zamknął zgłoszenie bez wykonania `no system mode maintenance`. GIR utrzymuje OSPF na max-metric `65535`, BGP w izolacji i wycofany `Loopback100`.'
        },
        {
          id: 'ms362-p2',
          label: 'Zweryfikuj DOM optyki na `Eth1/1` oraz stan sąsiadów OSPF na `Eth1/49-50` w `ALPHA-BGW-01`',
          analysis:
            'Potwierdza, że nowa optyka na `Eth1/1` jest w pełni sprawna i gotowa do powrotu do ruchu po wyjściu z GIR.'
        },
        {
          id: 'ms362-p3',
          label: 'Sprawdź kolejkowanie QoS na `Eth1/2` w `ALPHA-BGW-02`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `ALPHA-BGW-02` jest przeciążony wyłącznie dlatego, że `ALPHA-BGW-01` nadal tkwi w trybie serwisowym GIR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms362-h1',
          label: '`ALPHA-BGW-01` pozostawiono w trybie GIR `system mode maintenance` po wymianie optyki, utrzymując max-metric OSPF, izolację BGP i wycofany `Loopback100`, przez co `ALPHA-BGW-02` przejmuje 100% ruchu.',
          feedback:
            'Potwierdzone: `show system mode` wprost raportuje `System Mode: Maintenance` z aktywnym BGP Isolate i OSPF Max-Metric.'
        },
        {
          id: 'ms362-h2',
          label: 'Wymieniony moduł optyczny na `ALPHA-BGW-01` `Eth1/1` nie przeszedł kontroli DOM.',
          feedback:
            'Obalone: moc Rx na `Eth1/1` wynosi `-2.40 dBm` (norma), a porty są `up/up`.'
        },
        {
          id: 'ms362-h3',
          label: '`ISN-RS-01` ustawił na stałe `LOCAL_PREF 50` dla `ALPHA-BGW-01`.',
          feedback:
            'Obalone: izolacja wynika bezpośrednio z aktywnego profilu konserwacji GIR na `ALPHA-BGW-01`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms362-a1',
            label: 'Potwierdź brak błędów na `Eth1/1` (`DCI-CARRIER-A`) i `Eth1/49-50`, wyjdź z trybu serwisowego GIR (`no system mode maintenance`) i zweryfikuj przywrócenie ECMP na obu BGW.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto zdejmuje izolację GIR, przywracając `ALPHA-BGW-01` udział 50% w ECMP i odciążając `ALPHA-BGW-02`.'
          },
          {
            id: 'ms362-a2',
            label: 'Wprowadź `ALPHA-BGW-02` również w `system mode maintenance` dla równowagi.',
            feedback:
              'Całkowita awaria lokalizacji: jednoczesna izolacja obu BGW całkowicie odcina `DC-ALPHA` od `DC-BETA` i `DR-GAMMA`.'
          },
          {
            id: 'ms362-a3',
            label: 'Usuń ręcznie community `graceful-shutdown` przez route-map przy włączonym `system mode maintenance`.',
            feedback:
              'Niekompletne i błędne: OSPF max-metric `65535` i izolacja NVE GIR nadal będą aktywne do momentu wykonania `no system mode maintenance`.'
          }
        ],
        preconditions: [
          'Zweryfikuj moc optyczną `Eth1/1` (`-2.40 dBm`), stan OSPF `FULL` na `Eth1/49-50` i zero błędów CRC na `ALPHA-BGW-01` przed wyjściem z GIR.',
          'Monitoruj obciążenie obu BGW po wygaśnięciu `delay-restore` i wyrównaniu ECMP.'
        ],
        riskWarning:
          'Wyjście z `system mode maintenance` uruchamia `delay-restore` (300 s) i ponownie włącza `ALPHA-BGW-01` do ECMP; obserwuj krótką rekonwergencję przepływów.',
        preventionSummary:
          'Dodaj automatyczną kontrolę po pracach `show system mode == Normal` oraz alert NDFC dla przełączników pozostających w trybie `Maintenance` po oknie zmian.'
      }
    }
  });

  // 363. Maintenance / GIR / ISSU: Non-disruptive ISSU pre-check abort due to BFD / Multi-Site incompatibility on BGW
  addSim({
    id: 'ms-sim-363',
    en: {
      title: 'ND-CLUSTER-01 Aborts Non-Disruptive ISSU Upgrade on BETA-BGW-01 During Pre-Check Stage',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'During scheduled NX-OS security patching via `ND-CLUSTER-01` Image Management, `BETA-SPINE-01` upgraded cleanly, yet the ISSU workflow aborted on `BETA-BGW-01` before downloading the image to standby supervisor/kernel, leaving operators unsure whether forcing disruptive install is safe.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `FAB-BETA` -> `BETA-BGW-01` (Nexus 9300-FX3/GX2 BGW, `DCI-CARRIER-A`, `BFD` enabled on `Eth1/1` & `Eth1/49-50`) & `BETA-BGW-02` (Healthy).',
        initialConstraints:
          'Zero tenant traffic drop allowed; do not force `install all non-disruptive` blindly or override failed pre-checks without protecting traffic first.'
      },
      stage2Probes: [
        {
          id: 'ms363-p1',
          label: 'Run `show install all impact nxos ...` / inspect NDFC ISSU pre-check failure details on `BETA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin\nBETA-BGW-01# show running-config | include bfd|graceful-restart',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show install all impact nxos bootflash:nxos64-cs.10.4.3.F.bin\n' +
            'Pre-check FAILED: Non-disruptive ISSU not supported with active BFD on L3/EVPN Multi-Site BGW interfaces!\n' +
            'Also: Feature evpn multisite border-gateway + single-sup ToR requires GIR drain + disruptive reload (not hitless ISSU).',
          analysis:
            'High-signal isolation (+2 min MTTR): `BETA-BGW-01` is a single-supervisor ToR BGW running `BFD` and `evpn multisite border-gateway`, which fails NX-OS non-disruptive ISSU pre-checks (`BFD` timers expire during control-plane pause and Multi-Site BGW ToR upgrade requires GIR isolation + standard reload while `BETA-BGW-02` carries 100% of site traffic).'
        },
        {
          id: 'ms363-p2',
          label: 'Verify `BETA-BGW-02` and `DCI-CARRIER-B` readiness to absorb 100% of `DC-BETA` Multi-Site load',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-BGW-02# show nve multisite dci-links\nBETA-BGW-02# show interface Ethernet1/2 | include rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-02# show nve multisite dci-links -> Eth1/2 Up (tracked)\n' +
            'Eth1/2 5 minute rate: 11.4 Gbps / 100 Gbps (88% headroom available)',
          analysis:
            'Confirms `BETA-BGW-02` has full Multi-Site redundancy and 88% capacity headroom to carry `DC-BETA` cleanly while `BETA-BGW-01` upgrades via GIR.'
        },
        {
          id: 'ms363-p3',
          label: 'Check free bootflash space on `BETA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'dir bootflash: | include free',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '18421000000 bytes free (18.4 GB free)',
          analysis:
            'Low-signal detour (+4 min MTTR): Bootflash has plenty of free space; the abort comes from the unsupported non-disruptive ISSU + BFD/BGW check.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms363-h1',
          label: 'Non-disruptive ISSU pre-check failed because `BETA-BGW-01` runs active `BFD` and `evpn multisite border-gateway` on a single-supervisor ToR; BGW upgrades require GIR maintenance isolation onto `BETA-BGW-02` followed by a clean disruptive install.',
          isCorrect: true,
          feedback:
            'Confirmed: `show install all impact` explicitly rejects non-disruptive ISSU due to `BFD` and Multi-Site BGW ToR constraints.'
        },
        {
          id: 'ms363-h2',
          label: '`ND-CLUSTER-01` uploaded a corrupted `.bin` checksum to `BETA-BGW-01`.',
          isCorrect: false,
          feedback:
            'Disproved: The pre-check aborted cleanly with an explicit `BFD` / ISSU feature compatibility error, not an MD5/SHA256 mismatch.'
        },
        {
          id: 'ms363-h3',
          label: '`BETA-BGW-01` cannot upgrade because `ISN-RS-01` runs BGP `ASN 65099`.',
          isCorrect: false,
          feedback:
            'Disproved: External ISN ASN has zero bearing on local NX-OS ISSU pre-checks.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms363-a1',
            label: 'Force `install all` ignoring pre-check warnings directly on live `BETA-BGW-01` without draining.',
            isSafe: false,
            feedback:
              'Violates zero-drop constraint: reloading an un-drained BGW drops 50% of `DC-BETA` multi-site traffic until BGP/BFD hold timers expire.'
          },
          {
            id: 'ms363-a2',
            label: 'Verify `BETA-BGW-02` (`DCI-CARRIER-B`) health and headroom, place `BETA-BGW-01` into GIR `system mode maintenance` (waiting for traffic to drain cleanly onto `BETA-BGW-02`), perform standard `install all` upgrade on `BETA-BGW-01`, verify `Up` + `0` errors, and exit GIR (`no system mode maintenance`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: uses dual-BGW Multi-Site redundancy + GIR graceful drain to achieve zero-impact patching without relying on unsupported hitless ISSU.'
          },
          {
            id: 'ms363-a3',
            label: 'Remove `BFD` permanently from all EuroForge BGWs so hitless ISSU can be attempted.',
            isSafe: false,
            feedback:
              'Degrades production convergence speed and still leaves Multi-Site ToR BGW hitless ISSU unsupported/risky.'
          }
        ],
        preconditions: [
          'Verify `BETA-BGW-02` has zero errors on `Eth1/2` and `Eth1/49-50`, and confirm `show interface` rates drop near 0 on `BETA-BGW-01` after entering GIR.',
          'Confirm `BETA-BGW-01` `delay-restore time 300` before exiting GIR after reboot.'
        ],
        riskWarning:
          'Never upgrade both `BETA-BGW-01` and `BETA-BGW-02` in parallel; confirm `BETA-BGW-01` fully stabilizes in `Normal` mode before scheduling `BETA-BGW-02`.',
        fixCommands:
          '! Step 1: Drain BETA-BGW-01 gracefully via GIR\n' +
          'configure terminal\n' +
          ' system mode maintenance\n' +
          'end\n' +
          '! Step 2: Confirm traffic shifted to BETA-BGW-02, then run standard upgrade:\n' +
          'install all nxos bootflash:nxos64-cs.10.4.3.F.bin\n' +
          '! Step 3: Post-boot verification -> exit GIR:\n' +
          'configure terminal\n' +
          ' no system mode maintenance\n' +
          'end',
        rollbackCommands:
          '! If new NX-OS image fails post-boot checks while still in GIR maintenance, keep system mode maintenance active and boot previous golden image via boot variables',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-01# show version | include NXOS: version\n' +
          '  NXOS: version 10.4(3)F\n' +
          'BETA-BGW-01# show system mode -> Normal\n' +
          '! 0 packet drops recorded across DC-BETA <-> DC-ALPHA during staggered GIR upgrade',
        preventionSummary:
          'Configure NDFC Image Management maintenance policies to use `GIR Drain + Staggered Reload` (one BGW at a time) instead of non-disruptive ISSU on Multi-Site BGWs.'
      }
    },
    uk: {
      title: 'ND-CLUSTER-01 перериває неперервне оновлення ISSU на BETA-BGW-01 на етапі попередньої перевірки',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Під час планового встановлення патчів NX-OS через Image Management у `ND-CLUSTER-01` комутатор `BETA-SPINE-01` оновився без проблем, проте процес ISSU на `BETA-BGW-01` перервався до копіювання образу, і оператори вагаються, чи безпечно форсувати оновлення.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `FAB-BETA` -> `BETA-BGW-01` (ToR BGW, `DCI-CARRIER-A`, `BFD` на `Eth1/1` & `Eth1/49-50`) & `BETA-BGW-02` (справний).',
        initialConstraints:
          'Втрата трафіку тенантів неприпустима; не запускайте примусове оновлення наживо без попереднього захисту потоків.'
      },
      stage2Probes: [
        {
          id: 'ms363-p1',
          label: 'Виконати `show install all impact nxos ...` та перевірити причину збою pre-check ISSU на `BETA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `BETA-BGW-01` — односупервізорний ToR BGW з активним `BFD` та `evpn multisite border-gateway`, що не підтримує безперервне ISSU (таймери BFD вичерпаються під час паузи control plane; оновлення BGW потребує GIR-дренажу).'
        },
        {
          id: 'ms363-p2',
          label: 'Перевірити готовність `BETA-BGW-02` (`DCI-CARRIER-B`) прийняти 100% навантаження `DC-BETA`',
          analysis:
            'Підтверджує справність `BETA-BGW-02` і 88% вільного запасу пропускної здатності для обслуговування `DC-BETA` на час оновлення `BETA-BGW-01`.'
        },
        {
          id: 'ms363-p3',
          label: 'Перевірити вільне місце у `bootflash:` на `BETA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): вільного місця достатньо (18.4 GB); відмова зумовлена несумісністю ISSU з BFD/ToR BGW.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms363-h1',
          label: 'Попередня перевірка ISSU не пройшла, бо `BETA-BGW-01` має активний `BFD` та `evpn multisite border-gateway` на односупервізорному ToR; оновлення BGW потребує GIR-ізоляції на `BETA-BGW-02` і звичайного перезапуску.',
          feedback:
            'Підтверджено: `show install all impact` прямо відхиляє безперервне ISSU через `BFD` і роль Multi-Site BGW.'
        },
        {
          id: 'ms363-h2',
          label: '`ND-CLUSTER-01` завантажив на `BETA-BGW-01` файл `.bin` із пошкодженою контрольною сумою.',
          feedback:
            'Спростовано: pre-check завершився чітким повідомленням про непідтримуваність ISSU з `BFD`/BGW, а не помилкою контрольної суми.'
        },
        {
          id: 'ms363-h3',
          label: '`BETA-BGW-01` не може оновитися через те, що `ISN-RS-01` має BGP `ASN 65099`.',
          feedback:
            'Спростовано: зовнішній ASN ISN не має жодного стосунку до локальних перевірок ISSU в NX-OS.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms363-a1',
            label: 'Примусово запустити `install all` на `BETA-BGW-01`, ігноруючи попередження без виведення трафіку.',
            feedback:
              'Порушує обмеження нульових втрат: перезавантаження недренованого BGW покладе 50% міжмайданчикового трафіку `DC-BETA` до спливу таймерів BGP/BFD.'
          },
          {
            id: 'ms363-a2',
            label: 'Перевірити здоровʼя `BETA-BGW-02`, перевести `BETA-BGW-01` у GIR `system mode maintenance` (дочекавшись переходу трафіку на `BETA-BGW-02`), виконати стандартний `install all`, перевірити стан і вийти з GIR (`no system mode maintenance`).',
            feedback:
              'Затверджене детерміноване виправлення: використовує резервування пари BGW + GIR для безшовного оновлення без опори на непідтримуване ISSU.'
          },
          {
            id: 'ms363-a3',
            label: 'Назавжди вимкнути `BFD` на всіх BGW EuroForge, щоб спробувати ISSU.',
            feedback:
              'Погіршує швидкість збіжності в продакшені й усе одно залишає безперервне ISSU на ToR BGW непідтримуваним.'
          }
        ],
        preconditions: [
          'Перевірте нульові помилки на `Eth1/2` та `Eth1/49-50` `BETA-BGW-02` і спад трафіку на `BETA-BGW-01` майже до 0 після входу в GIR.',
          'Переконайтеся, що на `BETA-BGW-01` налаштовано `delay-restore time 300` перед виходом із GIR.'
        ],
        riskWarning:
          'Ніколи не оновлюйте `BETA-BGW-01` та `BETA-BGW-02` одночасно; дочекайтеся повної стабілізації `BETA-BGW-01` у режимі `Normal` перед початком робіт на `BETA-BGW-02`.',
        preventionSummary:
          'Налаштуйте профілі обслуговування Image Management у NDFC на `GIR Drain + поетапний перезапуск` (по одному BGW за раз) замість hitless ISSU на Multi-Site BGW.'
      }
    },
    pl: {
      title: 'ND-CLUSTER-01 przerywa bezprzerwową aktualizację ISSU na BETA-BGW-01 na etapie weryfikacji wstępnej',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Podczas planowanego łatania NX-OS przez Image Management w `ND-CLUSTER-01`, `BETA-SPINE-01` zaktualizował się czysto, ale proces ISSU na `BETA-BGW-01` przerwał się przed pobraniem obrazu, a operatorzy nie wiedzą, czy wymuszenie instalacji jest bezpieczne.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `FAB-BETA` -> `BETA-BGW-01` (ToR BGW, `DCI-CARRIER-A`, `BFD` na `Eth1/1` & `Eth1/49-50`) & `BETA-BGW-02` (sprawny).',
        initialConstraints:
          'Zero akceptowalnych strat ruchu najemców; nie wymuszaj aktualizacji na żywo bez wcześniejszego zabezpieczenia przepływów.'
      },
      stage2Probes: [
        {
          id: 'ms363-p1',
          label: 'Uruchom `show install all impact nxos ...` i sprawdź powód błędu pre-check ISSU na `BETA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BETA-BGW-01` to jednosuperwizorowy ToR BGW z aktywnym `BFD` i `evpn multisite border-gateway`, co nie wspiera bezprzerwowego ISSU (timery BFD wygasną podczas pauzy płaszczyzny sterowania; aktualizacja BGW wymaga drenażu GIR).'
        },
        {
          id: 'ms363-p2',
          label: 'Sprawdź gotowość `BETA-BGW-02` (`DCI-CARRIER-B`) do przejęcia 100% ruchu `DC-BETA`',
          analysis:
            'Potwierdza pełną sprawność `BETA-BGW-02` oraz 88% zapasu pasma na czas aktualizacji `BETA-BGW-01`.'
        },
        {
          id: 'ms363-p3',
          label: 'Sprawdź wolne miejsce w `bootflash:` na `BETA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): wolnego miejsca jest pod dostatkiem (18.4 GB); powodem przerwania jest brak wsparcia ISSU dla BFD/ToR BGW.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms363-h1',
          label: 'Test wstępny ISSU nie przeszedł, ponieważ `BETA-BGW-01` używa aktywnego `BFD` i `evpn multisite border-gateway` na jednosuperwizorowym ToR; aktualizacja BGW wymaga izolacji GIR na rzecz `BETA-BGW-02` i zwykłego restartu.',
          feedback:
            'Potwierdzone: `show install all impact` wprost odrzuca bezprzerwowe ISSU z powodu `BFD` i roli Multi-Site BGW.'
        },
        {
          id: 'ms363-h2',
          label: '`ND-CLUSTER-01` przesłał na `BETA-BGW-01` uszkodzony obraz `.bin` o błędnej sumie kontrolnej.',
          feedback:
            'Obalone: test zakończył się jawnym komunikatem o niezgodności ISSU z `BFD`/BGW, a nie błędem sumy MD5/SHA256.'
        },
        {
          id: 'ms363-h3',
          label: '`BETA-BGW-01` nie może się zaktualizować, bo `ISN-RS-01` ma `ASN 65099`.',
          feedback:
            'Obalone: zewnętrzny ASN w ISN nie ma żadnego wpływu na lokalne testy ISSU systemu NX-OS.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms363-a1',
            label: 'Wymuś `install all` na `BETA-BGW-01`, ignorując ostrzeżenia bez odprowadzenia ruchu.',
            feedback:
              'Narusza wymóg braku strat: restart niedrenowanego BGW zetnie 50% ruchu międzyośrodkowego `DC-BETA` do wygaśnięcia timerów BGP/BFD.'
          },
          {
            id: 'ms363-a2',
            label: 'Zweryfikuj sprawność `BETA-BGW-02`, wprowadź `BETA-BGW-01` w GIR `system mode maintenance` (czekając na pełny drenaż ruchu na `BETA-BGW-02`), wykonaj standardową instalację `install all`, potwierdź stan i wyjdź z GIR (`no system mode maintenance`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wykorzystuje nadmiarowość pary BGW oraz drenaż GIR dla bezprzerwowej aktualizacji bez polegania na niewspieranym ISSU.'
          },
          {
            id: 'ms363-a3',
            label: 'Wyłącz na stałe `BFD` na wszystkich BGW EuroForge, aby spróbować ISSU.',
            feedback:
              'Pogarsza czas konwergencji na produkcji i nadal pozostawia bezprzerwowe ISSU na ToR BGW niewspieranym.'
          }
        ],
        preconditions: [
          'Zweryfikuj brak błędów na `Eth1/2` i `Eth1/49-50` na `BETA-BGW-02` oraz spadek ruchu na `BETA-BGW-01` niemal do 0 po wejściu w GIR.',
          'Potwierdź `delay-restore time 300` na `BETA-BGW-01` przed wyjściem z GIR.'
        ],
        riskWarning:
          'Nigdy nie aktualizuj `BETA-BGW-01` i `BETA-BGW-02` równolegle; upewnij się, że `BETA-BGW-01` w pełni ustabilizował się w trybie `Normal` przed pracami na `BETA-BGW-02`.',
        preventionSummary:
          'Skonfiguruj polityki Image Management w NDFC na `GIR Drain + kaskadowy restart` (po jednym BGW naraz) zamiast hitless ISSU na Multi-Site BGW.'
      }
    }
  });

  // 364. Maintenance / GIR / ISSU: Controlled DCI drain via AS-path prepend fails due to higher LOCAL_PREF
  addSim({
    id: 'ms-sim-364',
    en: {
      title: 'AS-Path Prepend Drain on DCI-CARRIER-A Fails to Shift DC-BETA Traffic Away Before Circuit Maintenance',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Preparing for a planned `DCI-CARRIER-A` maintenance window, an operator applied `set as-path prepend 65100 65100 65100` outbound on `ALPHA-BGW-01` toward `DCI-CARRIER-A` to drain `DC-BETA` inbound traffic onto `DCI-CARRIER-B`. Traffic counters on `ALPHA-BGW-01` `Eth1/1` barely dropped.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1`, `DCI-CARRIER-A`) & `ALPHA-BGW-02` (`Eth1/2`, `DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` (`DCI-CARRIER-A` primary) & `BETA-BGW-02` (`DCI-CARRIER-B` secondary).',
        initialConstraints:
          'Do not pull the fiber or hard-shut `DCI-CARRIER-A` until traffic drains gracefully onto `DCI-CARRIER-B`.'
      },
      stage2Probes: [
        {
          id: 'ms364-p1',
          label: 'Inspect `show bgp ipv4 unicast 10.100.100.1` and ingress `route-map` `LOCAL_PREF` on `BETA-BGW-01` and `BETA-BGW-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show bgp ipv4 unicast 10.100.100.1\nBETA-BGW-01# show running-config | section RM-CARRIER-A-IN',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show bgp ipv4 unicast 10.100.100.1\n' +
            '  Path 1 (from DCI-CARRIER-A): AS-Path 65099 65100 65100 65100 65100, localpref 200 (best!)\n' +
            '  Path 2 (from BETA-BGW-02 / DCI-CARRIER-B): AS-Path 65099 65100, localpref 100\n' +
            '! BETA-BGW-01 sets local-preference 200 on DCI-CARRIER-A ingress, overriding AS_PATH length!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BETA-BGW-01` applies `local-preference 200` on routes learned over `DCI-CARRIER-A` (`RM-CARRIER-A-IN`) versus default `100` on `DCI-CARRIER-B`. Because BGP evaluates `LOCAL_PREF` strictly before `AS_PATH` length, prepending `65100` on `ALPHA-BGW-01` is completely ignored by `DC-BETA`.'
        },
        {
          id: 'ms364-p2',
          label: 'Check outbound traffic from `DC-ALPHA` toward `10.200.100.1` on `ALPHA-BGW-01` vs `ALPHA-BGW-02`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp ipv4 unicast 10.200.100.1\nALPHA-BGW-01# show interface Ethernet1/1 | include rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BGW-01# show bgp ipv4 unicast 10.200.100.1 -> localpref 200 via DCI-CARRIER-A\n' +
            'Eth1/1 5 minute input/output rate: 14.2 Gbps / 13.8 Gbps (neither direction drained!)',
          analysis:
            'Confirms `ALPHA-BGW-01` also retains `localpref 200` on `DCI-CARRIER-A` ingress, keeping both directions pinned to `DCI-CARRIER-A`.'
        },
        {
          id: 'ms364-p3',
          label: 'Clear BGP soft-out on `ALPHA-BGW-01` `Eth1/1` again',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'clear bgp ipv4 unicast * soft out',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'AS-path prepend already received by BETA-BGW-01; localpref 200 still wins',
          analysis:
            'Low-signal detour (+4 min MTTR): `BETA-BGW-01` already received the prepended AS-path; `LOCAL_PREF 200` overrides it deterministically.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms364-h1',
          label: '`RM-CARRIER-A-IN` sets `local-preference 200` on `DCI-CARRIER-A` routes (vs `100` on `DCI-CARRIER-B`); since BGP evaluates `LOCAL_PREF` before `AS_PATH`, outbound AS-path prepending from `ALPHA-BGW-01` cannot drain `DCI-CARRIER-A`.',
          isCorrect: true,
          feedback:
            'Confirmed: `BETA-BGW-01` displays `localpref 200` winning over `localpref 100` despite the `65100 65100 65100` prepend.'
        },
        {
          id: 'ms364-h2',
          label: '`ISN-RS-01` stripped the prepended `65100` ASNs before reflecting to `BETA-BGW-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-BGW-01` clearly displays `AS-Path 65099 65100 65100 65100 65100`.'
        },
        {
          id: 'ms364-h3',
          label: '`BETA-BGW-01` ignores `AS_PATH` because `bgp bestpath as-path ignore` is configured.',
          isCorrect: false,
          feedback:
            'Disproved: Standard BGP best-path selection always prefers higher `LOCAL_PREF` (`200 > 100`) before ever inspecting `AS_PATH`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms364-a1',
            label: 'Lower `DCI-CARRIER-A` ingress `local-preference` below `100` (e.g., `80` in `RM-CARRIER-A-IN`) or enable GIR `system mode maintenance` / BGP `graceful-shutdown` (`community 65535:0`) on the `DCI-CARRIER-A` BGWs (if `graceful-shutdown` lowers `LOCAL_PREF` to `0`) symmetrically on both `ALPHA` and `BETA` sides, verify `Eth1/1` rate drops to ~0, then proceed with maintenance.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: uses `LOCAL_PREF` (above `AS_PATH` in BGP decision order) or RFC 8326 `graceful-shutdown` to drain both directions cleanly onto `DCI-CARRIER-B`.'
          },
          {
            id: 'ms364-a2',
            label: 'Prepend `65100` ten times instead of three times.',
            isSafe: false,
            feedback:
              'Ineffective: any `AS_PATH` length still loses to `LOCAL_PREF 200` vs `100`.'
          },
          {
            id: 'ms364-a3',
            label: 'Admin-shut `ALPHA-BGW-01` `Eth1/1` immediately while it carries 14 Gbps.',
            isSafe: false,
            feedback:
              'Violates constraint: hard-shutting a 14 Gbps live interface causes packet loss during BGP/BFD convergence instead of graceful drain.'
          }
        ],
        preconditions: [
          'Verify `DCI-CARRIER-B` (`ALPHA-BGW-02` / `BETA-BGW-02`) has capacity headroom for 100% of inter-site traffic.',
          'Check `show bgp ipv4 unicast 10.100.100.1` and `10.200.100.1` to confirm `DCI-CARRIER-B` (`localpref 100`) becomes best path in both sites before shutting `Eth1/1`.'
        ],
        riskWarning:
          'Lowering `LOCAL_PREF` on `DCI-CARRIER-A` shifts all inter-site traffic onto `DCI-CARRIER-B` within ~1–2 seconds; monitor `DCI-CARRIER-B` utilization and latency.',
        fixCommands:
          '! On ALPHA-BGW-01 and BETA-BGW-01: drain Carrier-A symmetrically via LOCAL_PREF < 100\n' +
          'configure terminal\n' +
          ' route-map RM-CARRIER-A-IN permit 10\n' +
          '  set local-preference 80\n' +
          'end\n' +
          'clear bgp ipv4 unicast * soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' route-map RM-CARRIER-A-IN permit 10\n' +
          '  set local-preference 200\n' +
          'end\n' +
          'clear bgp ipv4 unicast * soft in',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-01# show bgp ipv4 unicast 10.100.100.1\n' +
          '  *>i10.100.100.1/32  via BETA-BGW-02 (DCI-CARRIER-B), localpref 100\n' +
          'ALPHA-BGW-01# show interface Ethernet1/1 | include rate -> input rate 12 Kbps, output rate 8 Kbps',
        preventionSummary:
          'Standardize RFC 8326 BGP `graceful-shutdown` (`LOCAL_PREF 0` matching) in `RM-CARRIER-*-IN` policies across all BGWs so maintenance drains never fail to override `LOCAL_PREF 200`.'
      }
    },
    uk: {
      title: 'AS-Path prepend на DCI-CARRIER-A не відводить трафік DC-BETA перед плановим обслуговуванням каналу',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Готуючись до вікна обслуговування `DCI-CARRIER-A`, оператор додав `set as-path prepend 65100 65100 65100` на виході `ALPHA-BGW-01` до `DCI-CARRIER-A`, щоб перевести трафік з `DC-BETA` на `DCI-CARRIER-B`. Проте лічильники `ALPHA-BGW-01` `Eth1/1` майже не змінилися.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1`, `DCI-CARRIER-A`) & `ALPHA-BGW-02` (`Eth1/2`, `DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` (`DCI-CARRIER-A` основний) & `BETA-BGW-02` (`DCI-CARRIER-B` резервний).',
        initialConstraints:
          'Не вимикайте `Eth1/1` жорстко, доки трафік плавно не перейде на `DCI-CARRIER-B`.'
      },
      stage2Probes: [
        {
          id: 'ms364-p1',
          label: 'Перевірити `show bgp ipv4 unicast 10.100.100.1` та вхідну `route-map` із `LOCAL_PREF` на `BETA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `BETA-BGW-01` встановлює `local-preference 200` для маршрутів із `DCI-CARRIER-A` (`RM-CARRIER-A-IN`) проти `100` на `DCI-CARRIER-B`. Оскільки BGP оцінює `LOCAL_PREF` строго перед довжиною `AS_PATH`, подовження AS-path ігнорується.'
        },
        {
          id: 'ms364-p2',
          label: 'Перевірити вихідний трафік із `DC-ALPHA` до `10.200.100.1` на `ALPHA-BGW-01`',
          analysis:
            'Підтверджує, що `ALPHA-BGW-01` також тримає `localpref 200` на вході `DCI-CARRIER-A`, утримуючи обидва напрямки на `DCI-CARRIER-A`.'
        },
        {
          id: 'ms364-p3',
          label: 'Повторити `clear bgp ipv4 unicast * soft out` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `BETA-BGW-01` уже отримав подовжений AS-path; виграє саме `LOCAL_PREF 200`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms364-h1',
          label: '`RM-CARRIER-A-IN` задає `local-preference 200` на маршрутах `DCI-CARRIER-A` (проти `100` на `DCI-CARRIER-B`); оскільки `LOCAL_PREF` передує `AS_PATH` у виборі шляху BGP, `as-path prepend` не може перевести трафік.',
          feedback:
            'Підтверджено: `BETA-BGW-01` показує перемогу `localpref 200` над `localpref 100` попри подовжений шлях `65100 65100 65100`.'
        },
        {
          id: 'ms364-h2',
          label: '`ISN-RS-01` вирізав додані `65100` із `AS_PATH` перед передачею на `BETA-BGW-01`.',
          feedback:
            'Спростовано: `BETA-BGW-01` чітко бачить `AS-Path 65099 65100 65100 65100 65100`.'
        },
        {
          id: 'ms364-h3',
          label: 'На `BETA-BGW-01` увімкнено `bgp bestpath as-path ignore`.',
          feedback:
            'Спростовано: стандартний алгоритм BGP завжди обирає вищий `LOCAL_PREF` (`200 > 100`) до перевірки `AS_PATH`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms364-a1',
            label: 'Знизити вхідний `local-preference` для `DCI-CARRIER-A` нижче `100` (напр., `80` у `RM-CARRIER-A-IN`) або застосувати `graceful-shutdown` (зі зниженням `LOCAL_PREF` до `0`) симетрично на `ALPHA` і `BETA`, переконатися, що трафік `Eth1/1` впав до ~0, і тоді почати роботи.',
            feedback:
              'Затверджене детерміноване виправлення: використовує `LOCAL_PREF` (вищий за пріоритетом від `AS_PATH`) або RFC 8326 `graceful-shutdown` для чистого переведення обох напрямків на `DCI-CARRIER-B`.'
          },
          {
            id: 'ms364-a2',
            label: 'Зробити `prepend 65100` десять разів замість трьох.',
            feedback:
              'Неефективно: будь-яка довжина `AS_PATH` програє порівнянню `LOCAL_PREF 200` проти `100`.'
          },
          {
            id: 'ms364-a3',
            label: 'Негайно вимкнути `ALPHA-BGW-01` `Eth1/1` командою `shutdown`, поки через нього йде 14 Гбіт/с.',
            feedback:
              'Порушує обмеження: жорстке вимкнення живого порту на 14 Гбіт/с спричинить втрату пакетів під час збіжності.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `DCI-CARRIER-B` має запас ємності для 100% міжмайданчикового трафіку.',
          'Перевірте `show bgp ipv4 unicast` для `10.100.100.1` і `10.200.100.1`, щоб переконатися у перемозі `DCI-CARRIER-B` (`localpref 100`) в обох майданчиках.'
        ],
        riskWarning:
          'Зниження `LOCAL_PREF` на `DCI-CARRIER-A` переведе весь міжмайданчиковий трафік на `DCI-CARRIER-B` за ~1–2 секунди; контролюйте завантаження та затримку `DCI-CARRIER-B`.',
        preventionSummary:
          'Стандартизуйте RFC 8326 BGP `graceful-shutdown` (`LOCAL_PREF 0`) у вхідних `route-map` усіх BGW, щоб ремонтне відведення трафіку гарантовано перекривало `LOCAL_PREF 200`.'
      }
    },
    pl: {
      title: 'AS-Path prepend na DCI-CARRIER-A nie przenosi ruchu DC-BETA przed planowaną konserwacją łącza',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Przygotowując okno serwisowe dla `DCI-CARRIER-A`, operator ustawił `set as-path prepend 65100 65100 65100` wychodząco na `ALPHA-BGW-01` w stronę `DCI-CARRIER-A`, aby przenieść ruch z `DC-BETA` na `DCI-CARRIER-B`. Ruch na `ALPHA-BGW-01` `Eth1/1` prawie nie spadł.',
        reportedTopology:
          '`ALPHA-BGW-01` (`Eth1/1`, `DCI-CARRIER-A`) & `ALPHA-BGW-02` (`Eth1/2`, `DCI-CARRIER-B`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` (`DCI-CARRIER-A` główny) & `BETA-BGW-02` (`DCI-CARRIER-B` zapas).',
        initialConstraints:
          'Nie wyłączaj twardo `Eth1/1`, dopóki ruch płynnie nie odpłynie na `DCI-CARRIER-B`.'
      },
      stage2Probes: [
        {
          id: 'ms364-p1',
          label: 'Sprawdź `show bgp ipv4 unicast 10.100.100.1` i przychodzącą `route-map` `LOCAL_PREF` na `BETA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BETA-BGW-01` ustawia `local-preference 200` dla tras z `DCI-CARRIER-A` (`RM-CARRIER-A-IN`) wobec `100` na `DCI-CARRIER-B`. Ponieważ BGP sprawdza `LOCAL_PREF` przed długością `AS_PATH`, wydłużenie AS-path jest ignorowane.'
        },
        {
          id: 'ms364-p2',
          label: 'Sprawdź ruch wychodzący z `DC-ALPHA` do `10.200.100.1` na `ALPHA-BGW-01`',
          analysis:
            'Potwierdza, że `ALPHA-BGW-01` również utrzymuje `localpref 200` na wejściu z `DCI-CARRIER-A`, trzymając oba kierunki na `DCI-CARRIER-A`.'
        },
        {
          id: 'ms364-p3',
          label: 'Powtórz `clear bgp ipv4 unicast * soft out` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `BETA-BGW-01` już otrzymał wydłużony AS-path; wygrywa `LOCAL_PREF 200`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms364-h1',
          label: '`RM-CARRIER-A-IN` ustawia `local-preference 200` na trasach `DCI-CARRIER-A` (wobec `100` na `DCI-CARRIER-B`); ponieważ `LOCAL_PREF` poprzedza `AS_PATH` w wyborze trasy BGP, prepend AS-path z `ALPHA-BGW-01` nie odprowadzi ruchu.',
          feedback:
            'Potwierdzone: `BETA-BGW-01` pokazuje wygraną `localpref 200` nad `localpref 100` mimo wydłużenia `65100 65100 65100`.'
        },
        {
          id: 'ms364-h2',
          label: '`ISN-RS-01` wyciął dopisane numery `65100` przed przekazaniem do `BETA-BGW-01`.',
          feedback:
            'Obalone: `BETA-BGW-01` wyraźnie wyświetla `AS-Path 65099 65100 65100 65100 65100`.'
        },
        {
          id: 'ms364-h3',
          label: 'Na `BETA-BGW-01` włączono `bgp bestpath as-path ignore`.',
          feedback:
            'Obalone: standardowy algorytm BGP zawsze wybiera wyższy `LOCAL_PREF` (`200 > 100`) przed sprawdzeniem `AS_PATH`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms364-a1',
            label: 'Obniż przychodzący `local-preference` dla `DCI-CARRIER-A` poniżej `100` (np. `80` w `RM-CARRIER-A-IN`) lub użyj `graceful-shutdown` (`LOCAL_PREF 0`) symetrycznie po stronach `ALPHA` i `BETA`, potwierdź spadek ruchu na `Eth1/1` niemal do 0, a następnie rozpocznij prace.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wykorzystuje `LOCAL_PREF` (nadrzędne nad `AS_PATH`) lub RFC 8326 `graceful-shutdown`, płynnie przenosząc oba kierunki na `DCI-CARRIER-B`.'
          },
          {
            id: 'ms364-a2',
            label: 'Zastosuj `prepend 65100` dziesięć razy zamiast trzech.',
            feedback:
              'Nieskuteczne: każda długość `AS_PATH` nadal przegrywa z `LOCAL_PREF 200` wobec `100`.'
          },
          {
            id: 'ms364-a3',
            label: 'Wyłącz od razu `ALPHA-BGW-01` `Eth1/1` komendą `shutdown`, gdy przenosi 14 Gbps.',
            feedback:
              'Narusza wymóg: twarde odcięcie aktywnego portu 14 Gbps wywoła straty pakietów w trakcie konwergencji.'
          }
        ],
        preconditions: [
          'Zweryfikuj zapas pasma na `DCI-CARRIER-B` dla 100% ruchu międzyośrodkowego.',
          'Sprawdź `show bgp ipv4 unicast` dla `10.100.100.1` i `10.200.100.1`, aby potwierdzić wybór `DCI-CARRIER-B` (`localpref 100`) po obu stronach.'
        ],
        riskWarning:
          'Obniżenie `LOCAL_PREF` na `DCI-CARRIER-A` przenosi cały ruch między lokalizacjami na `DCI-CARRIER-B` w ~1–2 sekundy; monitoruj utylizację i opóźnienia `DCI-CARRIER-B`.',
        preventionSummary:
          'Wdróż RFC 8326 BGP `graceful-shutdown` (`LOCAL_PREF 0`) w przychodzących `route-map` na wszystkich BGW, aby drenaż serwisowy zawsze przebijał `LOCAL_PREF 200`.'
      }
    }
  });

  // 365. Maintenance / GIR / ISSU: Leaf vPC delay restore < nve hold-down-time blackholes VLAN 110 after maintenance reboot
  addSim({
    id: 'ms-sim-365',
    en: {
      title: 'Rebooting ALPHA-LEAF-102 After Patching Blackholes Dual-Homed VLAN 110 Servers for Over 2 Minutes',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'When `ALPHA-LEAF-102` (vPC peer to `ALPHA-LEAF-101`) rebooted at the end of a maintenance patch, dual-homed `TENANT-ERP` servers on `VLAN 110` (`L2VNI 10110`) lost inbound traffic from `DC-BETA` for ~150 seconds after `ALPHA-LEAF-102`’s vPC port-channels came `up`, then recovered abruptly.',
        reportedTopology:
          '`ALPHA-LEAF-101` + `ALPHA-LEAF-102` (vPC Anycast VTEP `10.100.1.101`) -> `ALPHA-SPINE-01/02` -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Do not convert dual-homed servers to single-homed; find why vPC port-channel bring-up outpaced VXLAN NVE forwarding readiness.'
      },
      stage2Probes: [
        {
          id: 'ms365-p1',
          label: 'Compare vPC `delay restore` vs `interface nve1` `hold-down-time` on `ALPHA-LEAF-101` and `ALPHA-LEAF-102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-102# show running-config vpc\nALPHA-LEAF-102# show running-config interface nve1\nALPHA-LEAF-102# show nve interface nve1 detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-102# show running-config vpc\n' +
            '  vpc domain 101\n' +
            '    delay restore 30\n' +
            'ALPHA-LEAF-102# show running-config interface nve1\n' +
            '  interface nve1\n' +
            '    hold-down-time 180\n' +
            '! vPC member ports un-suspend at t=30s while nve1 Loopback1/NVE stays down until t=180s (150s blackhole)!',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-LEAF-102` has `vpc delay restore 30` and `nve1 hold-down-time 180`. After reboot, `ALPHA-LEAF-102` brings up vPC member ports toward servers at `t=30s` (so server LACP hashes 50% of traffic onto `ALPHA-LEAF-102`), while `interface nve1` stays suppressed for 180 seconds—creating a deterministic 150-second VXLAN blackhole!'
        },
        {
          id: 'ms365-p2',
          label: 'Inspect `ALPHA-LEAF-102` boot syslog timestamps for `VPC` vs `NVE` up events',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-102# show logging | include NVE_INTERFACE|VPC-2|PORT_CHANNEL',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '03:11:02Z %VPC-5-VPC_DELAY_RESTORE: vPC ports brought up (t+30s)\n' +
            '03:13:32Z %NVE-5-NVE_INTF_UP: Interface nve1 is up (t+180s)',
          analysis:
            'Proves the exact 150-second gap (`03:11:02Z` to `03:13:32Z`) matching the reported server outage duration.'
        },
        {
          id: 'ms365-p3',
          label: 'Inspect `ALPHA-BGW-01` `evpn multisite` `delay-restore` timer',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ALPHA-BGW-01# show nve multisite border-gateway detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Delay-Restore Time: 300 sec',
          analysis:
            'Low-signal detour (+4 min MTTR): BGW `delay-restore` is irrelevant because `ALPHA-BGW-01` did not reboot; `ALPHA-LEAF-102`’s vPC vs NVE hold-down ordering caused the outage.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms365-h1',
          label: '`ALPHA-LEAF-102` has `vpc delay restore 30` < `nve1 hold-down-time 180`, bringing server vPC ports online 150 seconds before `nve1` VXLAN encapsulation comes up.',
          isCorrect: true,
          feedback:
            'Confirmed: Syslog timestamps show vPC ports up at `t+30s` and `nve1` up at `t+180s`, matching the 150-second blackhole exactly.'
        },
        {
          id: 'ms365-h2',
          label: '`ALPHA-SPINE-01` OSPF SPF throttling delayed `ALPHA-LEAF-102` adjacency for 150 seconds.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF converges within seconds; `nve1` intentionally held itself down for `hold-down-time 180`.'
        },
        {
          id: 'ms365-h3',
          label: 'Server NIC LACP rate `slow` (30s) caused the 150-second delay.',
          isCorrect: false,
          feedback:
            'Disproved: LACP came up at `t+30s` and hashed traffic onto `ALPHA-LEAF-102` while `nve1` was still down.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms365-a1',
            label: 'Set `nve1 hold-down-time 0` while leaving `vpc delay restore 30`.',
            isSafe: false,
            feedback:
              'Dangerous: brings `nve1` up before BGP EVPN finishes converging all routes/MACs, dropping initial remote traffic.'
          },
          {
            id: 'ms365-a2',
            label: 'Calibrate `vpc delay restore` >= `nve1 hold-down-time` + safety margin (e.g., `delay restore 180` with `nve1 hold-down-time 120` or `delay restore 240` > `hold-down-time 180`) on both `ALPHA-LEAF-101` and `ALPHA-LEAF-102` (and across all vPC pairs), ensuring `nve1` and BGP EVPN are 100% ready before vPC member ports un-suspend.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: guarantees vPC peer (`ALPHA-LEAF-101`) carries 100% of server traffic cleanly until `ALPHA-LEAF-102`’s `nve1` VTEP and BGP EVPN RIB are fully active.'
          },
          {
            id: 'ms365-a3',
            label: 'Disable `vpc delay restore` (`no delay restore`) completely.',
            isSafe: false,
            feedback:
              'Makes outage worse: brings vPC member ports up at `t=0s` while both underlay OSPF and `nve1` are still down.'
          }
        ],
        preconditions: [
          'Verify `delay restore interface-vlan 10` (SVI restore) is also ordered consistently with `vpc delay restore` and `nve1 hold-down-time`.',
          'Apply identically to both peers in every vPC leaf pair across `FAB-ALPHA`, `FAB-BETA`, and `FAB-GAMMA`.'
        ],
        riskWarning:
          'Raising `vpc delay restore` to `240s` keeps server port-channel legs on the rebooted leaf down for 4 minutes post-boot; ensure the surviving vPC peer (`ALPHA-LEAF-101`) carries full traffic cleanly.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 101\n' +
          '  delay restore 240\n' +
          ' interface nve1\n' +
          '  hold-down-time 180\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 101\n' +
          '  delay restore 30\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-102# show logging | include NVE_INTF_UP|VPC_DELAY_RESTORE\n' +
          '04:03:00Z %NVE-5-NVE_INTF_UP: Interface nve1 is up (t+180s)\n' +
          '04:04:00Z %VPC-5-VPC_DELAY_RESTORE: vPC ports brought up (t+240s)\n' +
          '! 0 packets lost during next scheduled leaf reboot test',
        preventionSummary:
          'Enforce `vpc delay restore > nve hold-down-time` (`240s > 180s`) in `ND-CLUSTER-01` Easy_Fabric vPC leaf compliance templates.'
      }
    },
    uk: {
      title: 'Перезавантаження ALPHA-LEAF-102 після патчингу блокує сервери VLAN 110 із подвійним підключенням понад 2 хвилини',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Коли `ALPHA-LEAF-102` (vPC-партнер `ALPHA-LEAF-101`) перезавантажився після планового оновлення, сервери `TENANT-ERP` у `VLAN 110` (`L2VNI 10110`) втратили вхідний трафік із `DC-BETA` на ~150 секунд уже після підняття їхніх портів vPC, а потім раптово відновилися.',
        reportedTopology:
          '`ALPHA-LEAF-101` + `ALPHA-LEAF-102` (vPC Anycast VTEP `10.100.1.101`) -> `ALPHA-SPINE-01/02` -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Не перемикайте сервери на одиночне підключення; зʼясуйте, чому підняття портів vPC випередило готовність інкапсуляції VXLAN NVE.'
      },
      stage2Probes: [
        {
          id: 'ms365-p1',
          label: 'Порівняти `vpc delay restore` та `interface nve1` `hold-down-time` на `ALPHA-LEAF-101` і `ALPHA-LEAF-102`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-LEAF-102` має `vpc delay restore 30` і `nve1 hold-down-time 180`. Після старту порти vPC до серверів вмикаються на 30-й секунді (LACP забирає 50% трафіку), тоді як `interface nve1` заблокований до 180-ї секунди — створюючи 150-секундну «чорну діру» VXLAN.'
        },
        {
          id: 'ms365-p2',
          label: 'Перевірити часові мітки syslog завантаження `ALPHA-LEAF-102` для подій `VPC` та `NVE`',
          analysis:
            'Доводить точний розрив у 150 секунд (`03:11:02Z` до `03:13:32Z`), що збігається з тривалістю збою серверів.'
        },
        {
          id: 'ms365-p3',
          label: 'Перевірити таймер `delay-restore` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): `ALPHA-BGW-01` не перезавантажувався; причина полягає у порядку таймерів vPC і NVE на `ALPHA-LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms365-h1',
          label: 'На `ALPHA-LEAF-102` значення `vpc delay restore 30` менше за `nve1 hold-down-time 180`, тому серверні порти vPC активуються за 150 секунд до готовності `nve1`.',
          feedback:
            'Підтверджено: логи показують підняття портів vPC на `t+30s`, а `nve1` на `t+180s`, точно пояснюючи 150-секундну втрату пакетів.'
        },
        {
          id: 'ms365-h2',
          label: 'Обмеження SPF в OSPF на `ALPHA-SPINE-01` затримало сусідство `ALPHA-LEAF-102` на 150 секунд.',
          feedback:
            'Спростовано: OSPF збігається за секунди; `nve1` навмисно утримувався таймером `hold-down-time 180`.'
        },
        {
          id: 'ms365-h3',
          label: 'Повільний таймер LACP (`slow` 30с) на мережевих картах серверів спричинив 150-секундну паузу.',
          feedback:
            'Спростовано: LACP піднявся на `t+30s` і почав передавати трафік на `ALPHA-LEAF-102`, поки `nve1` ще лежав.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms365-a1',
            label: 'Встановити `nve1 hold-down-time 0`, залишивши `vpc delay restore 30`.',
            feedback:
              'Небезпечно: підніме `nve1` до завершення збіжності BGP EVPN, спричиняючи початкові втрати віддалених маршрутів.'
          },
          {
            id: 'ms365-a2',
            label: 'Узгодити `vpc delay restore` >= `nve1 hold-down-time` із запасом (наприклад, `delay restore 240` > `hold-down-time 180`) на обох `ALPHA-LEAF-101` і `ALPHA-LEAF-102` (і всіх парах vPC), щоб `nve1` та BGP EVPN були повністю готові до увімкнення портів vPC.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє партнеру `ALPHA-LEAF-101` обслуговувати 100% трафіку, доки `nve1` та EVPN RIB на `ALPHA-LEAF-102` повністю не піднімуться.'
          },
          {
            id: 'ms365-a3',
            label: 'Повністю вимкнути `vpc delay restore` (`no delay restore`).',
            feedback:
              'Погіршує збій: вмикає порти vPC на `t=0s`, коли ще лежать і OSPF, і `nve1`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `delay restore interface-vlan` також узгоджений із `vpc delay restore` та `nve1 hold-down-time`.',
          'Застосуйте однакові значення на обох комутаторах кожної пари vPC у `FAB-ALPHA`, `FAB-BETA` та `FAB-GAMMA`.'
        ],
        riskWarning:
          'Підняття `vpc delay restore` до `240s` утримує лінки перезавантаженого leaf вимкненими 4 хвилини після старту; переконайтеся, що живий партнер (`ALPHA-LEAF-101`) витримує повне навантаження.',
        preventionSummary:
          'Закріпіть правило `vpc delay restore > nve hold-down-time` (`240s > 180s`) у шаблонах відповідності `ND-CLUSTER-01` для vPC leaf-комутаторів.'
      }
    },
    pl: {
      title: 'Restart ALPHA-LEAF-102 po łataniu blokuje ruch do serwerów dual-homed w VLAN 110 na ponad 2 minuty',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Gdy `ALPHA-LEAF-102` (partner vPC dla `ALPHA-LEAF-101`) zrestartował się po aktualizacji, serwery `TENANT-ERP` w `VLAN 110` (`L2VNI 10110`) straciły ruch przychodzący z `DC-BETA` na ~150 sekund już po wstaniu portów vPC, po czym nagle odzyskały łączność.',
        reportedTopology:
          '`ALPHA-LEAF-101` + `ALPHA-LEAF-102` (vPC Anycast VTEP `10.100.1.101`) -> `ALPHA-SPINE-01/02` -> `ALPHA-BGW-01/02` <-> `BETA-BGW-01/02`.',
        initialConstraints:
          'Nie przepinaj serwerów na pojedyncze łącza; ustal, dlaczego aktywacja port-channeli vPC wyprzedziła gotowość enkapsulacji VXLAN NVE.'
      },
      stage2Probes: [
        {
          id: 'ms365-p1',
          label: 'Porównaj `vpc delay restore` i `interface nve1` `hold-down-time` na `ALPHA-LEAF-101` oraz `ALPHA-LEAF-102`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-LEAF-102` ma `vpc delay restore 30` i `nve1 hold-down-time 180`. Po restarcie porty vPC do serwerów podnoszą się w 30. sekundzie (LACP kieruje tam połowę ruchu), podczas gdy `interface nve1` jest wstrzymany do 180. sekundy — tworząc 150-sekundową czarną dziurę VXLAN.'
        },
        {
          id: 'ms365-p2',
          label: 'Sprawdź znaczniki czasu w syslogu startowym `ALPHA-LEAF-102` dla zdarzeń `VPC` i `NVE`',
          analysis:
            'Dowodzi dokładnej 150-sekundowej luki (`03:11:02Z` do `03:13:32Z`), odpowiadającej czasowi przerwy serwerów.'
        },
        {
          id: 'ms365-p3',
          label: 'Sprawdź timer `delay-restore` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): `ALPHA-BGW-01` nie był restartowany; winna jest kolejność timerów vPC i NVE na `ALPHA-LEAF-102`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms365-h1',
          label: 'Na `ALPHA-LEAF-102` wartość `vpc delay restore 30` jest mniejsza niż `nve1 hold-down-time 180`, co podnosi porty serwerowe vPC 150 sekund przed uruchomieniem `nve1`.',
          feedback:
            'Potwierdzone: syslog pokazuje porty vPC aktywne w `t+30s`, a `nve1` w `t+180s`, co dokładnie tłumaczy 150-sekundową czarną dziurę.'
        },
        {
          id: 'ms365-h2',
          label: 'Ograniczanie SPF w OSPF na `ALPHA-SPINE-01` opóźniło sąsiedztwo `ALPHA-LEAF-102` o 150 sekund.',
          feedback:
            'Obalone: OSPF zbiega w sekundy; `nve1` było celowo wstrzymane przez `hold-down-time 180`.'
        },
        {
          id: 'ms365-h3',
          label: 'Wolny tryb LACP (`slow` 30s) na kartach serwerów wywołał 150-sekundowe opóźnienie.',
          feedback:
            'Obalone: LACP wstał w `t+30s` i od razu kierował ruch do `ALPHA-LEAF-102`, gdy `nve1` jeszcze nie działało.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms365-a1',
            label: 'Ustaw `nve1 hold-down-time 0`, pozostawiając `vpc delay restore 30`.',
            feedback:
              'Niebezpieczne: podnosi `nve1` przed zakończeniem zbieżności BGP EVPN, gubiąc początkowy ruch zdalny.'
          },
          {
            id: 'ms365-a2',
            label: 'Ustaw `vpc delay restore` >= `nve1 hold-down-time` z zapasem (np. `delay restore 240` > `hold-down-time 180`) na obu `ALPHA-LEAF-101` i `ALPHA-LEAF-102` (oraz pozostałych parach vPC), aby `nve1` i BGP EVPN były w pełni gotowe przed odblokowaniem portów vPC.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: pozwala partnerowi `ALPHA-LEAF-101` obsłużyć 100% ruchu serwerów aż do pełnego uruchomienia `nve1` i tablicy EVPN na `ALPHA-LEAF-102`.'
          },
          {
            id: 'ms365-a3',
            label: 'Wyłącz całkowicie `vpc delay restore` (`no delay restore`).',
            feedback:
              'Pogarsza awarię: podnosi porty vPC w `t=0s`, gdy zarówno OSPF underlay, jak i `nve1` jeszcze nie działają.'
          }
        ],
        preconditions: [
          'Sprawdź spójność `delay restore interface-vlan` względem `vpc delay restore` oraz `nve1 hold-down-time`.',
          'Wdróż identyczne wartości na obu przełącznikach każdej pary vPC w `FAB-ALPHA`, `FAB-BETA` i `FAB-GAMMA`.'
        ],
        riskWarning:
          'Zwiększenie `vpc delay restore` do `240s` wstrzymuje odnogi vPC na zrestartowanym leafie przez 4 minuty po starcie; upewnij się, że drugi peer (`ALPHA-LEAF-101`) przeniesie pełny ruch.',
        preventionSummary:
          'Wymuś zasadę `vpc delay restore > nve hold-down-time` (`240s > 180s`) w szablonach zgodności `ND-CLUSTER-01` dla przełączników leaf vPC.'
      }
    }
  });

  // 366. Disaster Recovery: Cold-standby DR-GAMMA SVI Vlan110 down / L2VNI unattached until host port up (autostate / missing attachment)
  addSim({
    id: 'ms-sim-366',
    en: {
      title: 'Pre-Failover Health Checks Fail to Ping Anycast Gateway 10.110.0.1 in DR-GAMMA Before Workload Boot',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'During a cold-standby DR readiness drill in `DR-GAMMA`, engineers cannot reach the `TENANT-ERP` anycast gateway `10.110.0.1` on `GAMMA-LEAF-301` or see `L2VNI 10110` active on `GAMMA-LEAF-301`, even though `GAMMA-BGW-01/02` and `FAB-GAMMA` underlay OSPF/BGP are healthy.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `GAMMA-BGW-01/02` (`10.230.100.1`) -> `GAMMA-SPINE-01/02` -> `GAMMA-LEAF-301` (`VLAN 110`, all server host ports currently `shut` or `link-down` waiting for VM power-on).',
        initialConstraints:
          'Do not power on production ERP DR VMs before verifying `Vlan110` gateway readiness on `GAMMA-LEAF-301`.'
      },
      stage2Probes: [
        {
          id: 'ms366-p1',
          label: 'Inspect `show interface Vlan110`, `show nve vni 10110`, and `autostate` / `port-down` config on `GAMMA-LEAF-301`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'GAMMA-LEAF-301# show interface Vlan110\nGAMMA-LEAF-301# show running-config interface Vlan110\nGAMMA-LEAF-301# show nve vni 10110',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-LEAF-301# show interface Vlan110\n' +
            'Vlan110 is down (Autostate: No active L2 ports in VLAN 110)\n' +
            'GAMMA-LEAF-301# show running-config interface Vlan110\n' +
            'interface Vlan110\n' +
            '  vrf member TENANT-ERP\n' +
            '  ip address 10.110.0.1/24\n' +
            '  fabric forwarding mode anycast-gateway\n' +
            '  ! missing no autostate (and NDFC config-deploy on-demand / no active ports in VLAN 110!)\n' +
            'GAMMA-LEAF-301# show nve vni 10110\n' +
            'nve1  10110  110  Up  CP  L2',
          analysis:
            'High-signal isolation (+2 min MTTR): On NX-OS, `interface Vlan110` defaults to `autostate` enabled. Because cold-standby DR ESXi hosts on `GAMMA-LEAF-301` are powered off (`down`), `Vlan110` has zero active L2 ports and stays `down (Autostate)`—taking the `10.110.0.1` anycast gateway offline for pre-boot probes.'
        },
        {
          id: 'ms366-p2',
          label: 'Check `GAMMA-LEAF-301` host port link states (`Eth1/1-10`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-LEAF-301# show interface Ethernet1/1-10 status',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1-10  notconnect  110  auto  auto  (Cold-standby DR servers powered down)',
          analysis:
            'Confirms zero up ports in `VLAN 110`, triggering NX-OS SVI `autostate` down state.'
        },
        {
          id: 'ms366-p3',
          label: 'Inspect `GAMMA-BGW-01` `L2VNI 10110` `multisite ingress-replication`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'GAMMA-BGW-01# show nve vni 10110',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'nve1  10110  110  Up  CP  L2 [MS-IR: 10.100.100.1, 10.200.100.1]',
          analysis:
            'Low-signal detour (+4 min MTTR): `GAMMA-BGW-01` has `10110` up cleanly; the SVI down state is local `autostate` on `GAMMA-LEAF-301`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms366-h1',
          label: '`interface Vlan110` on `GAMMA-LEAF-301` has default SVI `autostate` enabled, keeping `10.110.0.1` `down` while all cold-standby host ports in `VLAN 110` are powered off.',
          isCorrect: true,
          feedback:
            'Confirmed: `show interface Vlan110` reports `down (Autostate: No active L2 ports in VLAN 110)` while `nve1` `10110` is `Up`.'
        },
        {
          id: 'ms366-h2',
          label: '`fabric forwarding anycast-gateway-mac` is missing on `GAMMA-LEAF-301`.',
          isCorrect: false,
          feedback:
            'Disproved: A missing anycast-gateway MAC logs `fabric forwarding` errors, whereas `Vlan110` is explicitly held down by `Autostate`.'
        },
        {
          id: 'ms366-h3',
          label: '`GAMMA-BGW-01` failed to advertise `10.110.0.0/24` into `ISN-RS-01`.',
          isCorrect: false,
          feedback:
            'Disproved: The issue is `Vlan110` local SVI line-protocol state on `GAMMA-LEAF-301`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms366-a1',
            label: 'Configure `no autostate` on `interface Vlan110` (via NDFC `MSD-EUROFORGE` SVI profile or `DR-GAMMA` leaf template) so the anycast gateway stays `up/up` independent of cold-standby host NIC link state, and verify `10.110.0.1` responds before VM boot.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: keeps `Vlan110` up and ready for DR health checks and rapid cold-standby VM power-on without spurious SVI flaps.'
          },
          {
            id: 'ms366-a2',
            label: 'Un-shut an unused test port and loop a fiber patch cable into `Eth1/48` on `GAMMA-LEAF-301` in `VLAN 110`.',
            isSafe: false,
            feedback:
              'Fragile physical hack: risks L2/STP anomalies and fails if `Eth1/48` is ever reclaimed.'
          },
          {
            id: 'ms366-a3',
            label: 'Delete `interface Vlan110` on `GAMMA-LEAF-301` and route `DR-GAMMA` hosts directly through `ALPHA-LEAF-101` over stretched L2.',
            isSafe: false,
            feedback:
              'Breaks DR autonomy: trombones `DR-GAMMA` default-gateway routing across the DCI back to `DC-ALPHA`, failing completely if `DC-ALPHA` is dead in a real disaster.'
          }
        ],
        preconditions: [
          'Confirm `no autostate` is supported in the `MSD-EUROFORGE` NDFC SVI template for `DR-GAMMA` leaves so NDFC does not mark `GAMMA-LEAF-301` `Out-of-Sync`.',
          'Note that even with `no autostate` up, `L2VNI` `VLAN 110` only needs `Vlan110` up—avoid advertising local host `/32` routes until VMs actually boot and send GARP.'
        ],
        riskWarning:
          'With `no autostate`, `Vlan110` stays `up` even if all downstream server uplinks fail; ensure host monitoring tracks ESXi vmnic link state separately rather than relying on SVI state.',
        fixCommands:
          'configure terminal\n' +
          ' interface Vlan110\n' +
          '  no autostate\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Vlan110\n' +
          '  autostate\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'GAMMA-LEAF-301# show interface Vlan110 | include line protocol|Internet\n' +
          'Vlan110 is up, line protocol is up, Internet Address is 10.110.0.1/24\n' +
          'GAMMA-LEAF-301# ping vrf TENANT-ERP 10.110.0.1 -> 0.00% packet loss',
        preventionSummary:
          'Enable `no autostate` on cold-standby DR anycast-gateway SVIs in `DR-GAMMA` NDFC templates so pre-cutover DR readiness tests succeed deterministically.'
      }
    },
    uk: {
      title: 'Передаварійні перевірки в DR-GAMMA не можуть пропінгувати anycast-шлюз 10.110.0.1 до запуску ВМ',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час навчань із готовності холодного резерву в `DR-GAMMA` інженери не можуть досягти anycast-шлюзу `10.110.0.1` (`TENANT-ERP`) на `GAMMA-LEAF-301`, хоча `GAMMA-BGW-01/02` і underlay `FAB-GAMMA` повністю справні.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `GAMMA-BGW-01/02` (`10.230.100.1`) -> `GAMMA-SPINE-01/02` -> `GAMMA-LEAF-301` (`VLAN 110`, усі серверні порти наразі вимкнені в очікуванні запуску ВМ).',
        initialConstraints:
          'Не вмикайте виробничі DR-ВМ ERP до підтвердження готовності шлюзу `Vlan110` на `GAMMA-LEAF-301`.'
      },
      stage2Probes: [
        {
          id: 'ms366-p1',
          label: 'Перевірити `show interface Vlan110`, `show nve vni 10110` та конфігурацію `Vlan110` на `GAMMA-LEAF-301`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у NX-OS `interface Vlan110` типово має увімкнений `autostate`. Оскільки хости холодного резерву на `GAMMA-LEAF-301` вимкнені, у `VLAN 110` немає жодного активного L2-порту, і SVI `Vlan110` тримається в стані `down (Autostate)`.'
        },
        {
          id: 'ms366-p2',
          label: 'Перевірити стан хостових портів `Eth1/1-10` на `GAMMA-LEAF-301`',
          analysis:
            'Підтверджує відсутність піднятих портів у `VLAN 110`, що переводить SVI у стан `down` через `autostate`.'
        },
        {
          id: 'ms366-p3',
          label: 'Перевірити `multisite ingress-replication` для `L2VNI 10110` на `GAMMA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): на `GAMMA-BGW-01` VNI `10110` працює; SVI опущений локальним `autostate` на `GAMMA-LEAF-301`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms366-h1',
          label: 'На `interface Vlan110` `GAMMA-LEAF-301` діє типовий `autostate`, що тримає `10.110.0.1` у стані `down`, доки всі хостові порти холодного резерву у `VLAN 110` вимкнені.',
          feedback:
            'Підтверджено: `show interface Vlan110` повідомляє `down (Autostate: No active L2 ports in VLAN 110)`, хоча `nve1` `10110` у стані `Up`.'
        },
        {
          id: 'ms366-h2',
          label: 'На `GAMMA-LEAF-301` відсутній `fabric forwarding anycast-gateway-mac`.',
          feedback:
            'Спростовано: за відсутності MAC-адреси зʼявляється помилка `fabric forwarding`, а тут SVI утримується саме через `Autostate`.'
        },
        {
          id: 'ms366-h3',
          label: '`GAMMA-BGW-01` не оголосив `10.110.0.0/24` у `ISN-RS-01`.',
          feedback:
            'Спростовано: проблема полягає в локальному стані SVI `Vlan110` на `GAMMA-LEAF-301`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms366-a1',
            label: 'Додати `no autostate` на `interface Vlan110` (через шаблон NDFC для `DR-GAMMA`), щоб anycast-шлюз лишався `up/up` незалежно від стану серверних портів холодного резерву, і перевірити пінг `10.110.0.1`.',
            feedback:
              'Затверджене детерміноване виправлення: тримає `Vlan110` піднятим для перевірок DR і швидкого запуску ВМ без коливань SVI.'
          },
          {
            id: 'ms366-a2',
            label: 'Увіткнути фізичну петлю-патчкорд у вільний порт `Eth1/48` у `VLAN 110` на `GAMMA-LEAF-301`.',
            feedback:
              'Небезпечний фізичний костиль: створює ризик L2/STP-аномалій і відмовить при використанні порту.'
          },
          {
            id: 'ms366-a3',
            label: 'Видалити `interface Vlan110` на `GAMMA-LEAF-301` і маршрутизувати хости `DR-GAMMA` через `ALPHA-LEAF-101` по розтягнутому L2.',
            feedback:
              'Знищує автономність DR: створює тромбонінг шлюзу через DCI до `DC-ALPHA`, що повністю зламається при реальній катастрофі в `DC-ALPHA`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `no autostate` відображено в шаблоні NDFC `MSD-EUROFORGE` для `DR-GAMMA`, щоб не виникло `Out-of-Sync`.',
          'Перевірте, що при `no autostate` маршрути хостів `/32` все одно не оголошуються, доки ВМ не завантажаться і не надішлють GARP.'
        ],
        riskWarning:
          'З `no autostate` інтерфейс `Vlan110` залишається `up` навіть при падінні всіх серверних лінків; моніторте стан портів ESXi окремо від SVI.',
        preventionSummary:
          'Вмикайте `no autostate` на anycast-шлюзах холодного резерву в шаблонах NDFC `DR-GAMMA` для детермінованих передпускових тестів DR.'
      }
    },
    pl: {
      title: 'Testy gotowości przed przełączeniem DR-GAMMA nie mogą spingować bramy anycast 10.110.0.1 przed startem VM',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas ćwiczeń gotowości cold-standby DR w `DR-GAMMA` inżynierowie nie mogą osiągnąć bramy anycast `10.110.0.1` (`TENANT-ERP`) na `GAMMA-LEAF-301`, mimo że `GAMMA-BGW-01/02` oraz underlay `FAB-GAMMA` są w pełni sprawne.',
        reportedTopology:
          '`ND-CLUSTER-01` -> `GAMMA-BGW-01/02` (`10.230.100.1`) -> `GAMMA-SPINE-01/02` -> `GAMMA-LEAF-301` (`VLAN 110`, wszystkie porty serwerowe wyłączone w oczekiwaniu na start VM).',
        initialConstraints:
          'Nie uruchamiaj produkcyjnych maszyn DR ERP przed potwierdzeniem gotowości bramy `Vlan110` na `GAMMA-LEAF-301`.'
      },
      stage2Probes: [
        {
          id: 'ms366-p1',
          label: 'Sprawdź `show interface Vlan110`, `show nve vni 10110` oraz konfigurację `Vlan110` na `GAMMA-LEAF-301`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w NX-OS `interface Vlan110` ma domyślnie włączony `autostate`. Ponieważ serwery cold-standby na `GAMMA-LEAF-301` są wyłączone, w `VLAN 110` nie ma aktywnego portu L2 i SVI pozostaje `down (Autostate)`.'
        },
        {
          id: 'ms366-p2',
          label: 'Sprawdź stany portów serwerowych `Eth1/1-10` na `GAMMA-LEAF-301`',
          analysis:
            'Potwierdza brak aktywnych portów w `VLAN 110`, co utrzymuje SVI w stanie `down` przez `autostate`.'
        },
        {
          id: 'ms366-p3',
          label: 'Sprawdź `multisite ingress-replication` dla `L2VNI 10110` na `GAMMA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): na `GAMMA-BGW-01` VNI `10110` działa; SVI jest wyłączone lokalnie przez `autostate` na `GAMMA-LEAF-301`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms366-h1',
          label: 'Na `interface Vlan110` w `GAMMA-LEAF-301` działa domyślny `autostate`, utrzymując `10.110.0.1` jako `down`, dopóki wszystkie porty cold-standby w `VLAN 110` są wyłączone.',
          feedback:
            'Potwierdzone: `show interface Vlan110` raportuje `down (Autostate: No active L2 ports in VLAN 110)`, podczas gdy `nve1` `10110` jest `Up`.'
        },
        {
          id: 'ms366-h2',
          label: 'Na `GAMMA-LEAF-301` brakuje `fabric forwarding anycast-gateway-mac`.',
          feedback:
            'Obalone: brak MAC-a anycast generuje błędy `fabric forwarding`, natomiast tu SVI trzyma wprost `Autostate`.'
        },
        {
          id: 'ms366-h3',
          label: '`GAMMA-BGW-01` nie rozgłosił `10.110.0.0/24` do `ISN-RS-01`.',
          feedback:
            'Obalone: problemem jest lokalny stan interfejsu SVI `Vlan110` na `GAMMA-LEAF-301`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms366-a1',
            label: 'Skonfiguruj `no autostate` na `interface Vlan110` (przez szablon NDFC dla `DR-GAMMA`), aby brama anycast była `up/up` niezależnie od stanu portów cold-standby, i zweryfikuj `10.110.0.1` przed startem VM.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje `Vlan110` aktywne dla testów gotowości DR i płynnego startu maszyn bez wahań SVI.'
          },
          {
            id: 'ms366-a2',
            label: 'Wepnij fizyczną pętlę patchcordem w wolny port `Eth1/48` w `VLAN 110` na `GAMMA-LEAF-301`.',
            feedback:
              'Ryzykowny prowizoryczny trik: grozi anomaliami L2/STP i zawiedzie po użyciu portu.'
          },
          {
            id: 'ms366-a3',
            label: 'Usuń `interface Vlan110` na `GAMMA-LEAF-301` i trasuj hosty `DR-GAMMA` przez `ALPHA-LEAF-101` po rozciągniętym L2.',
            feedback:
              'Niszczy autonomię DR: wymusza tromboning bramy domyślnej przez DCI do `DC-ALPHA`, co całkowicie padnie podczas prawdziwej katastrofy `DC-ALPHA`.'
          }
        ],
        preconditions: [
          'Potwierdź odwzorowanie `no autostate` w szablonie NDFC `MSD-EUROFORGE` dla `DR-GAMMA`, aby uniknąć statusu `Out-of-Sync`.',
          'Zauważ, że przy `no autostate` trasy `/32` hostów nadal nie pojawiają się aż do startu VM i wysłania GARP.'
        ],
        riskWarning:
          'Z `no autostate` interfejs `Vlan110` pozostaje `up` nawet przy awarii wszystkich łączy serwerowych; monitoruj porty ESXi niezależnie od SVI.',
        preventionSummary:
          'Włączaj `no autostate` na bramach anycast cold-standby w szablonach NDFC `DR-GAMMA`, aby testy gotowości DR przechodziły deterministycznie.'
      }
    }
  });

  // 367. Disaster Recovery: Stale zombie VM in DC-ALPHA keeps lower-seq Type-2 or competes during DR-GAMMA cutover
  addSim({
    id: 'ms-sim-367',
    en: {
      title: 'Users in DC-BETA Keep Hitting Degraded DC-ALPHA ERP Node After Failover Cutover to DR-GAMMA',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During an emergency `DC-ALPHA` -> `DR-GAMMA` failover of `TENANT-ERP` node `10.110.0.21` (`VLAN 110`, `L2VNI 10110`), `DR-GAMMA` booted the replicated VM at `10.110.0.21` on `GAMMA-LEAF-301`, yet `DC-BETA` clients intermittently reconnect to the hung `DC-ALPHA` copy and `ALPHA-BGW-01` still advertises `10.110.0.21`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`DC-ALPHA`, original VM `10.110.0.21`) <-> `ALPHA-BGW-01` <-> `ISN-RS-01` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` (`DR-GAMMA`, failover VM `10.110.0.21`, MAC `0050.569a.1121`).',
        initialConstraints:
          'Do not delete `VLAN 110` from `DC-ALPHA` globally because other ERP nodes still run there; resolve the `10.110.0.21` split-brain path.'
      },
      stage2Probes: [
        {
          id: 'ms367-p1',
          label: 'Inspect `show bgp l2vpn evpn 10.110.0.21` and `show l2route evpn mac-ip` sequence numbers across `ALPHA-LEAF-101`, `GAMMA-LEAF-301`, and `BETA-LEAF-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-LEAF-201# show bgp l2vpn evpn 10.110.0.21\nALPHA-LEAF-101# show mac address-table address 0050.569a.1121\nGAMMA-LEAF-301# show l2route evpn mac-ip all | include 10.110.0.21',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-LEAF-201# show bgp l2vpn evpn 10.110.0.21\n' +
            '  Path 1: 10.230.100.1 (DR-GAMMA)  ExtComm: MAC-Mobility Seq:2\n' +
            '  Path 2: 10.100.100.1 (DC-ALPHA)  ExtComm: MAC-Mobility Seq:3  <-- Zombie VM in DC-ALPHA sent ARP/keepalive AFTER DR-GAMMA booted!',
          analysis:
            'High-signal isolation (+2 min MTTR): The failed-over VM in `DC-ALPHA` was never powered off/fenced before `DR-GAMMA` started. When its hung OS sent a delayed ARP/heartbeat from `ALPHA-LEAF-101`, `ALPHA-LEAF-101` bumped its EVPN `MAC-Mobility` sequence number to `Seq:3` (beating `DR-GAMMA`’s `Seq:2`) and stole traffic back to the zombie VM in `DC-ALPHA`!'
        },
        {
          id: 'ms367-p2',
          label: 'Verify hypervisor power state / port status of the original VM on `ALPHA-LEAF-101` `Eth1/5`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show interface Ethernet1/5 status\nALPHA-LEAF-101# show ip arp vrf TENANT-ERP 10.110.0.21',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/5  connected  trunk  (ESXi host still powered on; zombie VM NIC active!)\n' +
            '10.110.0.21  00:00:19  0050.569a.1121  Vlan110',
          analysis:
            'Confirms the original VM in `DC-ALPHA` is still alive on the network (`Eth1/5`), actively generating ARP/frames and causing split-brain MAC mobility.'
        },
        {
          id: 'ms367-p3',
          label: 'Inspect `GAMMA-BGW-01` `evpn multisite dci-links`',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'GAMMA-BGW-01# show nve multisite dci-links',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1  Up (tracked)',
          analysis:
            'Low-signal detour (+4 min MTTR): `GAMMA-BGW-01` DCI links are up; `BETA-LEAF-201` chose `DC-ALPHA` purely because the zombie VM bumped `Seq:3` above `DR-GAMMA`’s `Seq:2`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms367-h1',
          label: 'The original VM in `DC-ALPHA` was not fenced/powered off before `DR-GAMMA` booted `10.110.0.21`, allowing the `DC-ALPHA` zombie VM to bump EVPN `MAC-Mobility` to `Seq:3` above `DR-GAMMA` (`Seq:2`) and hijack traffic.',
          isCorrect: true,
          feedback:
            'Confirmed: `BETA-LEAF-201` sees `Seq:3` from `DC-ALPHA` (`10.100.100.1`) beating `Seq:2` from `DR-GAMMA` (`10.230.100.1`), and `ALPHA-LEAF-101` still holds a live local ARP for `10.110.0.21`.'
        },
        {
          id: 'ms367-h2',
          label: '`ISN-RS-01` hardcodes `LOCAL_PREF 200` on all `DC-ALPHA` Type-2 routes.',
          isCorrect: false,
          feedback:
            'Disproved: EVPN MAC/IP selection prioritizes higher `MAC-Mobility` sequence number (`Seq:3 > Seq:2`) regardless of `LOCAL_PREF`.'
        },
        {
          id: 'ms367-h3',
          label: '`DR-GAMMA` `GAMMA-LEAF-301` failed to install `0050.569a.1121` locally.',
          isCorrect: false,
          feedback:
            'Disproved: `DR-GAMMA` cleanly advertised `Seq:2` before the `DC-ALPHA` zombie VM bumped `Seq:3`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms367-a1',
            label: 'Force-fence / power off (or disconnect vNIC / port-security isolate) the zombie VM in `DC-ALPHA` FIRST, clear stale local ARP/MAC for `10.110.0.21` on `ALPHA-LEAF-101` if needed, then send a GARP / re-trigger MAC learn on `DR-GAMMA` `GAMMA-LEAF-301` so `DR-GAMMA` advertises the winning `MAC-Mobility` sequence (`Seq:4`) across all sites.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the split-brain zombie source in `DC-ALPHA` and cleanly converges `Seq:4` onto `DR-GAMMA` across `DC-BETA` and `DC-ALPHA`.'
          },
          {
            id: 'ms367-a2',
            label: 'Configure `static` MAC `0050.569a.1121` on `GAMMA-LEAF-301` while leaving the `DC-ALPHA` VM powered on.',
            isSafe: false,
            feedback:
              'Dangerous split-brain: two active VMs with identical IP/MAC corrupt database transactions and trigger EVPN `DupMac(Frozen)` across both sites.'
          },
          {
            id: 'ms367-a3',
            label: 'Filter `0050.569a.1121` outbound on `ALPHA-BGW-01` while leaving the zombie VM running locally in `DC-ALPHA`.',
            isSafe: false,
            feedback:
              'Broken: local `DC-ALPHA` clients on `ALPHA-LEAF-101` will still hit the zombie VM instead of `DR-GAMMA`.'
          }
        ],
        preconditions: [
          'Verify VMware/KVM hypervisor confirmation that the `DC-ALPHA` VM vNIC is disconnected or guest OS powered off (STONITH fencing).',
          'Check `show l2route evpn mac all | include 0050.569a.1121` to ensure `DupMac(Frozen)` has not also tripped from repeated moves.'
        ],
        riskWarning:
          'Never trigger GARP in `DR-GAMMA` before fencing `DC-ALPHA`; bouncing between sites 5 times within 180s freezes `0050.569a.1121` fabric-wide.',
        fixCommands:
          '! Step 1: Power off / disconnect vNIC of zombie VM 10.110.0.21 in DC-ALPHA\n' +
          '! Step 2: On ALPHA-LEAF-101 verify MAC/ARP cleared:\n' +
          'clear ip arp vrf TENANT-ERP 10.110.0.21\n' +
          '! Step 3: On DR-GAMMA VM, send arping -U -I eth0 10.110.0.21 to refresh Type-2 Seq:4',
        rollbackCommands:
          '! Reverse DR failback requires fencing DR-GAMMA VM first before powering DC-ALPHA VM back on',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-LEAF-201# show bgp l2vpn evpn 10.110.0.21\n' +
          '  *> 10.230.100.1 (DR-GAMMA)  ExtComm: MAC-Mobility Seq:4\n' +
          '! 0 paths from DC-ALPHA; 100% of DC-BETA ERP traffic routes cleanly to DR-GAMMA',
        preventionSummary:
          'Enforce mandatory STONITH / vNIC-fencing pre-hooks in DR orchestration runbooks before powering on failover replicas in stretched `VLAN 110`.'
      }
    },
    uk: {
      title: 'Користувачі DC-BETA продовжують потрапляти на несправний вузол ERP у DC-ALPHA після перемикання на DR-GAMMA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час аварійного перемикання вузла `TENANT-ERP` `10.110.0.21` (`VLAN 110`, `L2VNI 10110`) із `DC-ALPHA` на `DR-GAMMA`, у `DR-GAMMA` запустили репліковану ВМ на `GAMMA-LEAF-301`, але клієнти `DC-BETA` періодично зʼєднуються із завислою копією в `DC-ALPHA`, а `ALPHA-BGW-01` досі анонсує `10.110.0.21`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`DC-ALPHA`, початкова ВМ `10.110.0.21`) <-> `ALPHA-BGW-01` <-> `ISN-RS-01` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` (`DR-GAMMA`, резервна ВМ `10.110.0.21`, MAC `0050.569a.1121`).',
        initialConstraints:
          'Не видаляйте `VLAN 110` з усього `DC-ALPHA`, бо там працюють інші вузли ERP; усуньте розщеплення маршруту `10.110.0.21`.'
      },
      stage2Probes: [
        {
          id: 'ms367-p1',
          label: 'Перевірити номери послідовностей `MAC-Mobility` у `show bgp l2vpn evpn 10.110.0.21` на `BETA-LEAF-201`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): початкова ВМ у `DC-ALPHA` не була вимкнена/ізольована перед стартом `DR-GAMMA`. Її зависла ОС надіслала запізнілий ARP із `ALPHA-LEAF-101`, піднявши `MAC-Mobility` до `Seq:3` (вище за `Seq:2` у `DR-GAMMA`) і перетягнувши трафік назад.'
        },
        {
          id: 'ms367-p2',
          label: 'Перевірити стан порту `Eth1/5` початкової ВМ і локального ARP на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що стара ВМ у `DC-ALPHA` досі жива в мережі на `Eth1/5` і генерує кадри split-brain.'
        },
        {
          id: 'ms367-p3',
          label: 'Перевірити `show nve multisite dci-links` на `GAMMA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): лінки DCI на `GAMMA-BGW-01` активні; `BETA-LEAF-201` обрав `DC-ALPHA` виключно через більший `Seq:3` зомбі-ВМ.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms367-h1',
          label: 'Початкова ВМ у `DC-ALPHA` не була вимкнена/ізольована до запуску `10.110.0.21` у `DR-GAMMA`, через що зомбі-ВМ підняла EVPN `MAC-Mobility` до `Seq:3` вище за `DR-GAMMA` (`Seq:2`).',
          feedback:
            'Підтверджено: `BETA-LEAF-201` бачить `Seq:3` із `DC-ALPHA` (`10.100.100.1`) проти `Seq:2` із `DR-GAMMA`, а `ALPHA-LEAF-101` досі тримає живий ARP.'
        },
        {
          id: 'ms367-h2',
          label: '`ISN-RS-01` жорстко задає `LOCAL_PREF 200` усім маршрутам Type-2 із `DC-ALPHA`.',
          feedback:
            'Спростовано: вибір EVPN MAC/IP завжди віддає перевагу більшому номеру `MAC-Mobility` (`Seq:3 > Seq:2`) незалежно від `LOCAL_PREF`.'
        },
        {
          id: 'ms367-h3',
          label: '`GAMMA-LEAF-301` не встановив `0050.569a.1121` локально.',
          feedback:
            'Спростовано: `DR-GAMMA` чисто анонсував `Seq:2` до перебиття записом `Seq:3` від зомбі-ВМ.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms367-a1',
            label: 'СПЕРШУ примусово вимкнути / відключити vNIC зомбі-ВМ у `DC-ALPHA`, очистити застарілий ARP для `10.110.0.21` на `ALPHA-LEAF-101`, а потім надіслати GARP із ВМ у `DR-GAMMA`, щоб `GAMMA-LEAF-301` оголосив переможний `Seq:4`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває джерело split-brain у `DC-ALPHA` і чисто зводить `Seq:4` на `DR-GAMMA` по всіх майданчиках.'
          },
          {
            id: 'ms367-a2',
            label: 'Прописати статичний MAC `0050.569a.1121` на `GAMMA-LEAF-301`, залишивши ВМ у `DC-ALPHA` увімкненою.',
            feedback:
              'Небезпечний split-brain: дві активні ВМ з однаковим IP/MAC пошкодять БД і спричинять `DupMac(Frozen)`.'
          },
          {
            id: 'ms367-a3',
            label: 'Заблокувати анонс `0050.569a.1121` на виході `ALPHA-BGW-01`, залишивши зомбі-ВМ працювати в `DC-ALPHA`.',
            feedback:
              'Не працює: локальні клієнти `DC-ALPHA` на `ALPHA-LEAF-101` усе одно потраплятимуть на зомбі-ВМ замість `DR-GAMMA`.'
          }
        ],
        preconditions: [
          'Отримайте підтвердження від гіпервізора про вимкнення живлення або відʼєднання vNIC старої ВМ у `DC-ALPHA` (STONITH).',
          'Перевірте `show l2route evpn mac all | include 0050.569a.1121`, щоб переконатися, що ще не спрацювало блокування `DupMac(Frozen)`.'
        ],
        riskWarning:
          'Ніколи не надсилайте GARP у `DR-GAMMA` до ізоляції `DC-ALPHA`; 5 перемикань за 180 с заморозять `0050.569a.1121` у всій фабриці.',
        preventionSummary:
          'Додайте обовʼязкові кроки STONITH / відʼєднання vNIC у сценарії оркестрації DR перед запуском реплік у розтягнутому `VLAN 110`.'
      }
    },
    pl: {
      title: 'Klienci DC-BETA wciąż trafiają na uszkodzony węzeł ERP w DC-ALPHA po przełączeniu awaryjnym do DR-GAMMA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas awaryjnego przełączenia węzła `TENANT-ERP` `10.110.0.21` (`VLAN 110`, `L2VNI 10110`) z `DC-ALPHA` do `DR-GAMMA`, replika w `DR-GAMMA` wystartowała na `GAMMA-LEAF-301`, ale klienci z `DC-BETA` nadal trafiają na zawieszoną kopię w `DC-ALPHA`, a `ALPHA-BGW-01` wciąż rozgłasza `10.110.0.21`.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`DC-ALPHA`, pierwotna VM `10.110.0.21`) <-> `ALPHA-BGW-01` <-> `ISN-RS-01` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` (`DR-GAMMA`, zapasowa VM `10.110.0.21`, MAC `0050.569a.1121`).',
        initialConstraints:
          'Nie usuwaj `VLAN 110` globalnie z `DC-ALPHA`, bo działają tam inne węzły ERP; usuń rozszczepienie ścieżki dla `10.110.0.21`.'
      },
      stage2Probes: [
        {
          id: 'ms367-p1',
          label: 'Sprawdź numery sekwencyjne `MAC-Mobility` w `show bgp l2vpn evpn 10.110.0.21` na `BETA-LEAF-201`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): pierwotna VM w `DC-ALPHA` nie została wyłączona przed startem `DR-GAMMA`. Jej zawieszony system wysłał opóźniony ARP z `ALPHA-LEAF-101`, podbijając `MAC-Mobility` do `Seq:3` (powyżej `Seq:2` z `DR-GAMMA`) i przechwytując ruch z powrotem.'
        },
        {
          id: 'ms367-p2',
          label: 'Sprawdź stan portu `Eth1/5` pierwotnej VM i lokalny ARP na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że stara VM w `DC-ALPHA` wciąż działa na `Eth1/5` i aktywnie generuje ramki split-brain.'
        },
        {
          id: 'ms367-p3',
          label: 'Sprawdź `show nve multisite dci-links` na `GAMMA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): łącza DCI na `GAMMA-BGW-01` działają; `BETA-LEAF-201` wybrał `DC-ALPHA` wyłącznie z powodu wyższego `Seq:3` z VM zombie.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms367-h1',
          label: 'Pierwotna VM w `DC-ALPHA` nie została odcięta przed startem `10.110.0.21` w `DR-GAMMA`, pozwalając VM zombie podbić EVPN `MAC-Mobility` do `Seq:3` powyżej `DR-GAMMA` (`Seq:2`).',
          feedback:
            'Potwierdzone: `BETA-LEAF-201` widzi `Seq:3` z `DC-ALPHA` (`10.100.100.1`) wygrywające z `Seq:2` z `DR-GAMMA`, a `ALPHA-LEAF-101` wciąż utrzymuje lokalny ARP.'
        },
        {
          id: 'ms367-h2',
          label: '`ISN-RS-01` wymusza `LOCAL_PREF 200` dla wszystkich tras Type-2 z `DC-ALPHA`.',
          feedback:
            'Obalone: wybór EVPN MAC/IP zawsze preferuje wyższy numer sekwencyjny `MAC-Mobility` (`Seq:3 > Seq:2`) niezależnie od `LOCAL_PREF`.'
        },
        {
          id: 'ms367-h3',
          label: '`GAMMA-LEAF-301` nie zainstalował lokalnie `0050.569a.1121`.',
          feedback:
            'Obalone: `DR-GAMMA` poprawnie rozgłosił `Seq:2`, zanim VM zombie w `DC-ALPHA` podbiła `Seq:3`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms367-a1',
            label: 'NAJPIERW odetnij/wyłącz (lub odepnij vNIC) VM zombie w `DC-ALPHA`, wyczyść stary wpis ARP dla `10.110.0.21` na `ALPHA-LEAF-101`, a następnie wyślij GARP z VM w `DR-GAMMA`, aby `GAMMA-LEAF-301` rozgłosił zwycięski `Seq:4`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa źródło split-brain w `DC-ALPHA` i czysto zbiega `Seq:4` na `DR-GAMMA` we wszystkich ośrodkach.'
          },
          {
            id: 'ms367-a2',
            label: 'Skonfiguruj statyczny MAC `0050.569a.1121` na `GAMMA-LEAF-301` przy włączonej VM w `DC-ALPHA`.',
            feedback:
              'Niebezpieczny split-brain: dwie aktywne VM z tym samym IP/MAC uszkodzą transakcje baz i wywołają `DupMac(Frozen)`.'
          },
          {
            id: 'ms367-a3',
            label: 'Odfiltruj `0050.569a.1121` wychodząco na `ALPHA-BGW-01`, zostawiając VM zombie aktywną w `DC-ALPHA`.',
            feedback:
              'Błędne: lokalni klienci `DC-ALPHA` na `ALPHA-LEAF-101` nadal będą trafiać do VM zombie zamiast do `DR-GAMMA`.'
          }
        ],
        preconditions: [
          'Uzyskaj potwierdzenie z hypervisora o wyłączeniu zasilania lub odpięciu vNIC starej VM w `DC-ALPHA` (STONITH).',
          'Sprawdź `show l2route evpn mac all | include 0050.569a.1121`, aby wykluczyć blokadę `DupMac(Frozen)`.'
        ],
        riskWarning:
          'Nigdy nie wysyłaj GARP w `DR-GAMMA` przed odcięciem `DC-ALPHA`; 5 przeskoków w 180s zamrozi `0050.569a.1121` w całym fabric.',
        preventionSummary:
          'Wymuś obowiązkowe kroki STONITH / odpięcia vNIC w skryptach orkiestracji DR przed uruchomieniem replik w rozciągniętym `VLAN 110`.'
      }
    }
  });

  // 368. Disaster Recovery: Egress default-route 0.0.0.0/0 Type-5 MED/LOCAL_PREF tromboning from DR-GAMMA via DC-BETA
  addSim({
    id: 'ms-sim-368',
    en: {
      title: 'DR-GAMMA Outbound WAN Traffic Trombones Through DC-BETA and Fails Stateful Inspection After Alpha Outage',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During a simulated `DC-ALPHA` total isolation drill, workloads running in `DR-GAMMA` (`TENANT-ERP`) try to reach external branch offices via `DR-GAMMA`’s local firewall, yet traceroutes show outbound packets crossing DCI to `DC-BETA` (`FW-BETA-HA`) where flows time out.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-BGW-01` (`10.230.100.1`) & `GAMMA-FW-HA` (DR standby firewall advertising `0.0.0.0/0` into `TENANT-ERP`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` -> `FW-BETA-HA`.',
        initialConstraints:
          'Keep `DR-GAMMA` internet/WAN egress local to `DR-GAMMA` when active, and do not delete `0.0.0.0/0` failover backup from `DC-BETA` completely.'
      },
      stage2Probes: [
        {
          id: 'ms368-p1',
          label: 'Inspect `show bgp l2vpn evpn 0.0.0.0/0` and `show ip route vrf TENANT-ERP 0.0.0.0/0` on `GAMMA-LEAF-301` and `GAMMA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'GAMMA-LEAF-301# show ip route vrf TENANT-ERP 0.0.0.0/0\nGAMMA-BGW-01# show bgp l2vpn evpn 0.0.0.0/0',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-LEAF-301# show ip route vrf TENANT-ERP 0.0.0.0/0\n' +
            '0.0.0.0/0, ubest/mbest: 2/0\n' +
            '    *via 10.230.100.1 (GAMMA-BGW), [20/10], bgp-65300 (pointing to BETA-BGW via EVPN Type-5!)\n' +
            'GAMMA-BGW-01# show bgp l2vpn evpn 0.0.0.0/0\n' +
            '  Path 1 (from BETA-BGW 10.200.100.1): localpref 200, weight 0 (BEST!)\n' +
            '  Path 2 (from GAMMA-FW-HA local):     localpref 100, weight 0\n' +
            '! GAMMA-BGW-01 imports remote 0.0.0.0/0 with localpref 200 (higher than local GAMMA-FW-HA 100)!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BETA-BGW-01` exports `0.0.0.0/0` into EVPN Type-5 with `localpref 200` (or `GAMMA-BGW-01` sets `localpref 100` on local `GAMMA-FW-HA`), causing `GAMMA-BGW-01` and `GAMMA-LEAF-301` to prefer `DC-BETA`’s remote default route across DCI over `DR-GAMMA`’s own local firewall (`localpref 100`), tromboning traffic into `FW-BETA-HA` (which lacks return routes/policy for `DR-GAMMA` DR egress).'
        },
        {
          id: 'ms368-p2',
          label: 'Inspect `GAMMA-FW-HA` eBGP session state and `route-map` toward `GAMMA-LEAF-301` / `GAMMA-BGW-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-BGW-01# show running-config router bgp 65300 | section GAMMA-FW',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'neighbor 10.230.250.2 remote-as 65390\n' +
            '  route-map RM-GAMMA-FW-IN in  (sets local-preference 100)',
          analysis:
            'Confirms `GAMMA-FW-HA` is up and advertising `0.0.0.0/0`, simply losing BGP `LOCAL_PREF` comparison against remote Type-5 (`200 > 100`).'
        },
        {
          id: 'ms368-p3',
          label: 'Check `GAMMA-BGW-01` `Eth1/1` optical counters',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'show interface Ethernet1/1 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/1  0  0  0  0',
          analysis:
            'Low-signal detour (+4 min MTTR): DCI optics are clean; the tromboning is pure BGP `LOCAL_PREF` best-path preference on `0.0.0.0/0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms368-h1',
          label: 'Remote `0.0.0.0/0` Type-5 from `DC-BETA` carries higher preference (`localpref 200` vs local `100` from `GAMMA-FW-HA`), causing `DR-GAMMA` to trombone outbound traffic across DCI to `FW-BETA-HA`.',
          isCorrect: true,
          feedback:
            'Confirmed: `GAMMA-BGW-01` explicitly shows `DC-BETA` `0.0.0.0/0` winning with `localpref 200` over local `GAMMA-FW-HA` `localpref 100`.'
        },
        {
          id: 'ms368-h2',
          label: '`GAMMA-FW-HA` is in `Idle` BGP state and not advertising `0.0.0.0/0`.',
          isCorrect: false,
          feedback:
            'Disproved: `Path 2` from `GAMMA-FW-HA` is present in `GAMMA-BGW-01` BGP table with `localpref 100`.'
        },
        {
          id: 'ms368-h3',
          label: '`ISN-RS-01` blocks local default routes inside `FAB-GAMMA`.',
          isCorrect: false,
          feedback:
            'Disproved: `ISN-RS-01` does not control intra-fabric leaf-to-firewall route selection inside `DR-GAMMA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms368-a1',
            label: 'Set higher `LOCAL_PREF` (e.g., `250`) on local site firewall `0.0.0.0/0` ingress inside each fabric (`RM-GAMMA-FW-IN` -> `250`, and filter/depreference remote `0.0.0.0/0` from DCI unless local firewall is down, preserving remote default strictly as backup), then verify `GAMMA-LEAF-301` exits via `GAMMA-FW-HA`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: ensures each site prefers its own local egress firewall (`localpref 250 > 200`) while keeping cross-site `0.0.0.0/0` as automatic DR backup if local WAN fails.'
          },
          {
            id: 'ms368-a2',
            label: 'Remove `route-target import 65000:50100 evpn` from `GAMMA-BGW-01` `TENANT-ERP`.',
            isSafe: false,
            feedback:
              'Breaks all `DR-GAMMA` <-> `DC-BETA` `TENANT-ERP` communication.'
          },
          {
            id: 'ms368-a3',
            label: 'Hardcode static `0.0.0.0/0` pointing to `GAMMA-FW-HA` on every leaf with `AD 1`, ignoring firewall health.',
            isSafe: false,
            feedback:
              'Dangerous: blackholes `DR-GAMMA` egress if `GAMMA-FW-HA` loses WAN connectivity instead of failing over cleanly to `DC-BETA`.'
          }
        ],
        preconditions: [
          'Confirm `GAMMA-FW-HA` WAN/internet uplink and branch routing policies are active before shifting `DR-GAMMA` egress locally.',
          'Apply the exact same local-egress-preferred (`localpref 250` local vs `<=100` remote Type-5 `0.0.0.0/0`) policy consistently in `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`.'
        ],
        riskWarning:
          'Shifting `0.0.0.0/0` from `FW-BETA-HA` to `GAMMA-FW-HA` resets active external TCP connections sourced from `DR-GAMMA`; schedule or verify stateful branch impact.',
        fixCommands:
          '! On GAMMA-BGW-01/02 (and GAMMA-LEAFs peering with GAMMA-FW-HA):\n' +
          'configure terminal\n' +
          ' route-map RM-GAMMA-FW-IN permit 10\n' +
          '  set local-preference 250\n' +
          ' ip prefix-list PL-DEFAULT-ONLY permit 0.0.0.0/0\n' +
          ' route-map RM-DCI-EVPN-IN permit 10\n' +
          '  match ip address prefix-list PL-DEFAULT-ONLY\n' +
          '  set local-preference 100\n' +
          ' route-map RM-DCI-EVPN-IN permit 20\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' route-map RM-GAMMA-FW-IN permit 10\n' +
          '  set local-preference 100\n' +
          'end\n' +
          'clear bgp l2vpn evpn * soft in',
        verificationOutput:
          '# Simulated evidence\n' +
          'GAMMA-LEAF-301# show ip route vrf TENANT-ERP 0.0.0.0/0\n' +
          '0.0.0.0/0, ubest/mbest: 2/0, *via 10.230.250.2 (GAMMA-FW-HA, localpref 250)\n' +
          '! Outbound WAN flows exit locally via GAMMA-FW-HA without DCI tromboning',
        preventionSummary:
          'Standardize `Site-Local Default Route Preference` (`localpref 250` local FW vs `localpref 100` remote DCI Type-5 `0.0.0.0/0`) across all EuroForge sites.'
      }
    },
    uk: {
      title: 'Вихідний WAN-трафік DR-GAMMA йде транзитом через DC-BETA і відкидається фаєрволом під час ізоляції Alpha',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час навчань із повної ізоляції `DC-ALPHA` навантаження у `DR-GAMMA` (`TENANT-ERP`) повинні виходити у філіальний WAN через локальний фаєрвол `DR-GAMMA`, але трасування показує вихід пакетів через DCI до `DC-BETA` (`FW-BETA-HA`), де зʼєднання обриваються.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-BGW-01` (`10.230.100.1`) & `GAMMA-FW-HA` (резервний фаєрвол DR, що анонсує `0.0.0.0/0` у `TENANT-ERP`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` -> `FW-BETA-HA`.',
        initialConstraints:
          'Тримайте вихід WAN/інтернет для `DR-GAMMA` локально на `DR-GAMMA`, але не видаляйте резервний `0.0.0.0/0` з `DC-BETA` повністю.'
      },
      stage2Probes: [
        {
          id: 'ms368-p1',
          label: 'Перевірити `show bgp l2vpn evpn 0.0.0.0/0` і `show ip route vrf TENANT-ERP 0.0.0.0/0` на `GAMMA-LEAF-301` та `GAMMA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): віддалений маршрут `0.0.0.0/0` Type-5 із `DC-BETA` надходить із `localpref 200` (вищим за `100` від локального `GAMMA-FW-HA`), тому `GAMMA-BGW-01` скеровує весь вихід через DCI у `FW-BETA-HA`.'
        },
        {
          id: 'ms368-p2',
          label: 'Перевірити стан сесії eBGP із `GAMMA-FW-HA` та вхідну `route-map` на `GAMMA-BGW-01`',
          analysis:
            'Підтверджує, що `GAMMA-FW-HA` активний і анонсує `0.0.0.0/0`, але програє порівняння `LOCAL_PREF` (`200 > 100`).'
        },
        {
          id: 'ms368-p3',
          label: 'Перевірити лічильники оптики `Eth1/1` на `GAMMA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): оптика DCI чиста; тромбонінг спричинений виключно політикою `LOCAL_PREF` у BGP для `0.0.0.0/0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms368-h1',
          label: 'Віддалений `0.0.0.0/0` Type-5 із `DC-BETA` має вищий пріоритет (`localpref 200` проти локального `100` від `GAMMA-FW-HA`), змушуючи `DR-GAMMA` гнати вихідний трафік через DCI на `FW-BETA-HA`.',
          feedback:
            'Підтверджено: `GAMMA-BGW-01` явно показує перемогу `DC-BETA` `0.0.0.0/0` із `localpref 200` над локальним `GAMMA-FW-HA` (`localpref 100`).'
        },
        {
          id: 'ms368-h2',
          label: '`GAMMA-FW-HA` перебуває в стані `Idle` і не анонсує `0.0.0.0/0`.',
          feedback:
            'Спростовано: `Path 2` від `GAMMA-FW-HA` присутній у таблиці BGP `GAMMA-BGW-01` із `localpref 100`.'
        },
        {
          id: 'ms368-h3',
          label: '`ISN-RS-01` блокує локальні маршрути за замовчуванням усередині `FAB-GAMMA`.',
          feedback:
            'Спростовано: `ISN-RS-01` не керує вибором локального маршруту до фаєрвола всередині `DR-GAMMA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms368-a1',
            label: 'Встановити вищий `LOCAL_PREF` (наприклад, `250`) на вхід локального `0.0.0.0/0` від фаєрвола в кожному майданчику (`RM-GAMMA-FW-IN` -> `250`, а віддалений `0.0.0.0/0` із DCI знизити до `100` як резерв), перевіривши вихід `GAMMA-LEAF-301` через `GAMMA-FW-HA`.',
            feedback:
              'Затверджене детерміноване виправлення: гарантує локальний вихід через власний фаєрвол (`250 > 100`), зберігаючи міжмайданчиковий `0.0.0.0/0` на випадок відмови локального WAN.'
          },
          {
            id: 'ms368-a2',
            label: 'Видалити `route-target import 65000:50100 evpn` у `TENANT-ERP` на `GAMMA-BGW-01`.',
            feedback:
              'Зламає весь міжмайданчиковий звʼязок `DR-GAMMA` <-> `DC-BETA` для `TENANT-ERP`.'
          },
          {
            id: 'ms368-a3',
            label: 'Прописати статичний `0.0.0.0/0` з `AD 1` на `GAMMA-FW-HA` на всіх leaf-комутаторах без динаміки BGP.',
            feedback:
              'Небезпечно: повністю покладе вихід `DR-GAMMA` при збої WAN на `GAMMA-FW-HA` замість автоматичного резервування через `DC-BETA`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що канали WAN/інтернету на `GAMMA-FW-HA` активні перед локалізацією виходу `DR-GAMMA`.',
          'Застосуйте однакову політику (`localpref 250` локальний фаєрвол проти `100` віддалений DCI `0.0.0.0/0`) у `DC-ALPHA`, `DC-BETA` та `DR-GAMMA`.'
        ],
        riskWarning:
          'Перемикання `0.0.0.0/0` із `FW-BETA-HA` на `GAMMA-FW-HA` скине поточні зовнішні TCP-сесії з `DR-GAMMA`; перевірте вплив на філіальні зʼєднання.',
        preventionSummary:
          'Стандартизуйте перевагу локального виходу (`localpref 250` локальний FW проти `100` віддалений DCI Type-5 `0.0.0.0/0`) у всіх майданчиках EuroForge.'
      }
    },
    pl: {
      title: 'Ruch wychodzący WAN z DR-GAMMA okrąża przez DC-BETA i ginie na inspekcji stateful podczas izolacji Alpha',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas ćwiczeń całkowitej izolacji `DC-ALPHA` obciążenia w `DR-GAMMA` (`TENANT-ERP`) powinny wychodzić do oddziałów przez lokalną zaporę `DR-GAMMA`, jednak traceroute pokazuje pakiety uciekające po DCI do `DC-BETA` (`FW-BETA-HA`), gdzie sesje wygasają.',
        reportedTopology:
          '`GAMMA-LEAF-301` (`10.110.0.81`) -> `GAMMA-BGW-01` (`10.230.100.1`) & `GAMMA-FW-HA` (zapora DR ogłaszająca `0.0.0.0/0` do `TENANT-ERP`) <-> `ISN-RS-01/02` <-> `BETA-BGW-01` -> `FW-BETA-HA`.',
        initialConstraints:
          'Utrzymuj wyjście WAN/internetowe `DR-GAMMA` lokalnie w `DR-GAMMA`, ale nie usuwaj całkowicie zapasowego `0.0.0.0/0` z `DC-BETA`.'
      },
      stage2Probes: [
        {
          id: 'ms368-p1',
          label: 'Sprawdź `show bgp l2vpn evpn 0.0.0.0/0` i `show ip route vrf TENANT-ERP 0.0.0.0/0` na `GAMMA-LEAF-301` oraz `GAMMA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zdalne `0.0.0.0/0` Type-5 z `DC-BETA` ma `localpref 200` (wyższe niż `100` z lokalnego `GAMMA-FW-HA`), przez co `GAMMA-BGW-01` kieruje ruch wychodzący przez DCI do `FW-BETA-HA`.'
        },
        {
          id: 'ms368-p2',
          label: 'Sprawdź sesję eBGP z `GAMMA-FW-HA` i przychodzącą `route-map` na `GAMMA-BGW-01`',
          analysis:
            'Potwierdza, że `GAMMA-FW-HA` działa i rozgłasza `0.0.0.0/0`, lecz przegrywa porównanie `LOCAL_PREF` (`200 > 100`).'
        },
        {
          id: 'ms368-p3',
          label: 'Sprawdź liczniki optyki `Eth1/1` na `GAMMA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): optyka DCI jest czysta; tromboning wynika wyłącznie z preferencji `LOCAL_PREF` BGP dla `0.0.0.0/0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms368-h1',
          label: 'Zdalna trasa `0.0.0.0/0` Type-5 z `DC-BETA` ma wyższy priorytet (`localpref 200` vs lokalne `100` z `GAMMA-FW-HA`), wymuszając tromboning ruchu wychodzącego `DR-GAMMA` przez DCI do `FW-BETA-HA`.',
          feedback:
            'Potwierdzone: `GAMMA-BGW-01` wprost pokazuje wygraną `DC-BETA` `0.0.0.0/0` z `localpref 200` nad lokalnym `GAMMA-FW-HA` (`localpref 100`).'
        },
        {
          id: 'ms368-h2',
          label: '`GAMMA-FW-HA` jest w stanie `Idle` i nie rozgłasza `0.0.0.0/0`.',
          feedback:
            'Obalone: `Path 2` z `GAMMA-FW-HA` widnieje w tabeli BGP `GAMMA-BGW-01` z `localpref 100`.'
        },
        {
          id: 'ms368-h3',
          label: '`ISN-RS-01` blokuje lokalne trasy domyślne wewnątrz `FAB-GAMMA`.',
          feedback:
            'Obalone: `ISN-RS-01` nie steruje wyborem lokalnej zapory wewnątrz `DR-GAMMA`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms368-a1',
            label: 'Ustaw wyższy `LOCAL_PREF` (np. `250`) na wejściu lokalnego `0.0.0.0/0` z zapory w każdym ośrodku (`RM-GAMMA-FW-IN` -> `250`, a zdalne `0.0.0.0/0` z DCI obniż do `100` jako zapas) i zweryfikuj wyjście `GAMMA-LEAF-301` przez `GAMMA-FW-HA`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wymusza preferencję lokalnej zapory (`250 > 100`), zachowując międzyośrodkowe `0.0.0.0/0` jako automatyczny zapas przy awarii lokalnego WAN.'
          },
          {
            id: 'ms368-a2',
            label: 'Usuń `route-target import 65000:50100 evpn` w `TENANT-ERP` na `GAMMA-BGW-01`.',
            feedback:
              'Zrywa całą komunikację `DR-GAMMA` <-> `DC-BETA` dla `TENANT-ERP`.'
          },
          {
            id: 'ms368-a3',
            label: 'Wpisz statyczną trasę `0.0.0.0/0` z `AD 1` do `GAMMA-FW-HA` na wszystkich leafach bez dynamiki BGP.',
            feedback:
              'Niebezpieczne: całkowicie odetnie wyjście `DR-GAMMA` w razie awarii WAN na `GAMMA-FW-HA` zamiast przełączenia na `DC-BETA`.'
          }
        ],
        preconditions: [
          'Zweryfikuj sprawność łącz WAN/internetowych `GAMMA-FW-HA` przed przełączeniem ruchu wychodzącego `DR-GAMMA` lokalnie.',
          'Zastosuj identyczną politykę (`localpref 250` lokalny FW vs `100` zdalne DCI `0.0.0.0/0`) spójnie w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`.'
        ],
        riskWarning:
          'Przełączenie `0.0.0.0/0` z `FW-BETA-HA` na `GAMMA-FW-HA` zresetuje aktywne zewnętrzne sesje TCP z `DR-GAMMA`; oceń wpływ na połączenia oddziałowe.',
        preventionSummary:
          'Standaryzuj preferencję lokalnego wyjścia (`localpref 250` lokalny FW vs `100` zdalny DCI Type-5 `0.0.0.0/0`) we wszystkich lokalizacjach EuroForge.'
      }
    }
  });

  // 369. Disaster Recovery: Post-DR failback leaves stale static/summary route 10.120.0.0/24 on GAMMA-BGW attracting DC-BETA OT-WMS traffic
  addSim({
    id: 'ms-sim-369',
    en: {
      title: 'After Failback From DR-GAMMA to DC-ALPHA, DC-BETA WMS Still Routes 10.120.0.0/24 Into DR-GAMMA',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Following completion of a DR failback drill moving `TENANT-OT-WMS` (`10.120.0.0/24`, `L3VNI 50200`) back to `DC-ALPHA`, `DC-ALPHA` local shop-floor works normally, yet `DC-BETA` (`10.220.0.0/24`) packets destined to `10.120.0.0/24` still route toward `DR-GAMMA` (`10.230.100.1`) and blackhole.',
        reportedTopology:
          '`BETA-LEAF-202` (`10.220.0.0/24`) -> `BETA-BGW-01` <-> `ISN-RS-01` <-> `ALPHA-BGW-01` (`10.120.0.0/24` live) & `GAMMA-BGW-01` (`10.230.100.1`, DR drill complete).',
        initialConstraints:
          'Do not shut down `GAMMA-BGW-01` completely because `TENANT-ERP` backup replication runs into `DR-GAMMA`.'
      },
      stage2Probes: [
        {
          id: 'ms369-p1',
          label: 'Inspect `show bgp l2vpn evpn 10.120.0.0/24` on `BETA-BGW-01` and `show ip route vrf TENANT-OT-WMS 10.120.0.0/24` on `GAMMA-BGW-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-BGW-01# show bgp l2vpn evpn 10.120.0.0/24\nGAMMA-BGW-01# show running-config vrf context TENANT-OT-WMS\nGAMMA-BGW-01# show running-config router bgp 65300 | section TENANT-OT-WMS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-BGW-01# show bgp l2vpn evpn 10.120.0.0/24\n' +
            '  Path 1 (10.230.100.1 DR-GAMMA):  Weight 0, LocalPref 100, Origin ? (incomplete, AS-path 65099 65300, BEST? Wait: Weight/MED/Router-ID or Static /24!)\n' +
            '  Path 2 (10.100.100.1 DC-ALPHA):  Origin IGP, AS-path 65099 65100, localpref 100 (or Path 1 has localpref 250 / static Null0!)\n' +
            'GAMMA-BGW-01# show running-config vrf context TENANT-OT-WMS\n' +
            '  ip route 10.120.0.0/24 Null0 tag 999  <-- Leftover DR swing static Null0 anchor!\n' +
            'GAMMA-BGW-01# show running-config router bgp 65300 | section TENANT-OT-WMS\n' +
            '  redistribute static route-map RM-DR-SWING (sets local-preference 250!)',
          analysis:
            'High-signal isolation (+2 min MTTR): During the DR test, an operator configured a temporary `ip route 10.120.0.0/24 Null0 tag 999` + `RM-DR-SWING` (`local-preference 250`) inside `TENANT-OT-WMS` on `GAMMA-BGW-01` to pull traffic to `DR-GAMMA`. After failing back to `DC-ALPHA`, the leftover `Null0` static route and `localpref 250` were never removed, causing `DC-BETA` to keep sending `10.120.0.0/24` into `DR-GAMMA`’s `Null0` blackhole!'
        },
        {
          id: 'ms369-p2',
          label: 'Verify `ALPHA-BGW-01` `10.120.0.0/24` EVPN Type-5 advertisement toward `ISN-RS-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BGW-01# show bgp l2vpn evpn neighbors 172.31.0.11 advertised-routes | include 10.120.0.0',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '*> 10.120.0.0/24  10.100.100.1  (Validly advertised from DC-ALPHA)',
          analysis:
            'Confirms `DC-ALPHA` already restored its legitimate `10.120.0.0/24` Type-5 advertisement, which simply loses BGP `LOCAL_PREF` tie-break (`250 > 100`) against `GAMMA-BGW-01`’s leftover DR static route.'
        },
        {
          id: 'ms369-p3',
          label: 'Check `BETA-LEAF-202` `Vlan220` ARP table',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'BETA-LEAF-202# show ip arp vrf TENANT-OT-WMS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Local 10.220.0.x entries healthy',
          analysis:
            'Low-signal detour (+4 min MTTR): `BETA-LEAF-202` local `10.220.0.0/24` ARP is clean; the remote blackhole is caused by `GAMMA-BGW-01`’s stale DR `Null0` route.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms369-h1',
          label: 'A leftover DR-drill static route `ip route 10.120.0.0/24 Null0` with `RM-DR-SWING` (`local-preference 250`) on `GAMMA-BGW-01` still outranks `DC-ALPHA`’s legitimate `10.120.0.0/24` (`localpref 100`), pulling `DC-BETA` traffic into `DR-GAMMA`’s `Null0` discard.',
          isCorrect: true,
          feedback:
            'Confirmed: `GAMMA-BGW-01` still holds `ip route 10.120.0.0/24 Null0 tag 999` redistributed with `local-preference 250`.'
        },
        {
          id: 'ms369-h2',
          label: '`ALPHA-BGW-01` is suppressing `10.120.0.0/24` because `L3VNI 50200` is down.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BGW-01` actively advertises `10.120.0.0/24` into `ISN-RS-01`, and local `DC-ALPHA` traffic works.'
        },
        {
          id: 'ms369-h3',
          label: '`BETA-BGW-01` cached a static ARP entry pointing `10.120.0.0/24` to `DR-GAMMA`.',
          isCorrect: false,
          feedback:
            'Disproved: `10.120.0.0/24` is a remote L3 Type-5 subnet routed via BGP EVPN (`LOCAL_PREF 250`), not a local ARP entry.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms369-a1',
            label: 'Remove the stale `ip route 10.120.0.0/24 Null0 tag 999` (and check `GAMMA-BGW-02` for any matching DR swing static route) inside `vrf context TENANT-OT-WMS`, verify `BETA-BGW-01` immediately selects `DC-ALPHA` (`10.100.100.1`), and confirm `10.220.0.0/24 <-> 10.120.0.0/24` connectivity.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: removes the leftover DR swing route cleanly so `DC-BETA` converges back onto `DC-ALPHA` without touching `TENANT-ERP` DR replication.'
          },
          {
            id: 'ms369-a2',
            label: 'Add `local-preference 300` permanently on `ALPHA-BGW-01` for `10.120.0.0/24` without removing `Null0` from `GAMMA-BGW-01`.',
            isSafe: false,
            feedback:
              'Dangerous trap: leaves the poisoned `Null0` static route armed on `GAMMA-BGW-01` (and breaks future legitimate DR failovers unless cleaned up).'
          },
          {
            id: 'ms369-a3',
            label: 'Reload `GAMMA-BGW-01` without saving config.',
            isSafe: false,
            feedback:
              'Disruptive and risky: `copy running startup` may already have saved the `Null0` route, plus reloading drops `TENANT-ERP` DR replication.'
          }
        ],
        preconditions: [
          'Verify `DC-ALPHA` `10.120.0.0/24` OT-WMS workloads are 100% live and `ALPHA-BGW-01/02` both advertise `10.120.0.0/24` cleanly.',
          'Audit both `GAMMA-BGW-01` and `GAMMA-BGW-02` (`show running-config | include Null0|tag 999`) for any other leftover DR swing anchors.'
        ],
        riskWarning:
          'Deleting `ip route 10.120.0.0/24 Null0` on `GAMMA-BGW-01` triggers immediate BGP Type-5 withdrawal; `BETA-BGW-01` will reconverge to `10.100.100.1` (`DC-ALPHA`) within 1 second.',
        fixCommands:
          'configure terminal\n' +
          ' vrf context TENANT-OT-WMS\n' +
          '  no ip route 10.120.0.0/24 Null0 tag 999\n' +
          'end',
        rollbackCommands:
          '! Only if emergency DR swing back to DR-GAMMA is immediately re-declared\n' +
          'configure terminal\n' +
          ' vrf context TENANT-OT-WMS\n' +
          '  ip route 10.120.0.0/24 Null0 tag 999\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-BGW-01# show bgp l2vpn evpn 10.120.0.0/24\n' +
          '  *> 10.100.100.1 (DC-ALPHA)  localpref 100\n' +
          'BETA-LEAF-202# ping vrf TENANT-OT-WMS 10.120.0.10 source 10.220.0.20\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss',
        preventionSummary:
          'Never leave manual `Null0` DR-swing static routes outside automated failback playbooks; require a post-failback `show ip route ... Null0` clean-slate audit across `DR-GAMMA` BGWs.'
      }
    },
    uk: {
      title: 'Після повернення з DR-GAMMA на DC-ALPHA система WMS у DC-BETA досі спрямовує 10.120.0.0/24 у DR-GAMMA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після завершення зворотного перемикання DR для `TENANT-OT-WMS` (`10.120.0.0/24`, `L3VNI 50200`) назад на `DC-ALPHA`, локальний цех у `DC-ALPHA` працює штатно, але пакети з `DC-BETA` (`10.220.0.0/24`) до `10.120.0.0/24` досі йдуть у `DR-GAMMA` (`10.230.100.1`) і зникають.',
        reportedTopology:
          '`BETA-LEAF-202` (`10.220.0.0/24`) -> `BETA-BGW-01` <-> `ISN-RS-01` <-> `ALPHA-BGW-01` (`10.120.0.0/24` активний) & `GAMMA-BGW-01` (`10.230.100.1`, навчання DR завершені).',
        initialConstraints:
          'Не вимикайте `GAMMA-BGW-01` повністю, бо в `DR-GAMMA` працює резервна реплікація `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms369-p1',
          label: 'Перевірити `show bgp l2vpn evpn 10.120.0.0/24` на `BETA-BGW-01` та конфіг `TENANT-OT-WMS` на `GAMMA-BGW-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): під час тесту DR на `GAMMA-BGW-01` додали тимчасовий статичний маршрут `ip route 10.120.0.0/24 Null0 tag 999` із редистрибуцією `local-preference 250`, який забули прибрати після повернення на `DC-ALPHA`. Це змушує `DC-BETA` скидати трафік `10.120.0.0/24` у `Null0` на `DR-GAMMA`.'
        },
        {
          id: 'ms369-p2',
          label: 'Перевірити анонс EVPN Type-5 для `10.120.0.0/24` від `ALPHA-BGW-01` до `ISN-RS-01`',
          analysis:
            'Підтверджує, що `DC-ALPHA` вже відновив коректний анонс `10.120.0.0/24`, але програє `LOCAL_PREF` (`250 > 100`) маршруту з `GAMMA-BGW-01`.'
        },
        {
          id: 'ms369-p3',
          label: 'Перевірити таблицю ARP для `Vlan220` на `BETA-LEAF-202`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): локальний ARP у `10.220.0.0/24` справний; віддалена «чорна діра» викликана забутим DR-маршрутом `Null0` на `GAMMA-BGW-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms369-h1',
          label: 'Залишковий статичний маршрут навчань DR `ip route 10.120.0.0/24 Null0` із `RM-DR-SWING` (`local-preference 250`) на `GAMMA-BGW-01` досі переважає легітимний маршрут `DC-ALPHA` (`localpref 100`), відправляючи трафік `DC-BETA` у `Null0` в `DR-GAMMA`.',
          feedback:
            'Підтверджено: `GAMMA-BGW-01` досі тримає `ip route 10.120.0.0/24 Null0 tag 999` із `local-preference 250`.'
        },
        {
          id: 'ms369-h2',
          label: '`ALPHA-BGW-01` пригнічує `10.120.0.0/24`, бо впав `L3VNI 50200`.',
          feedback:
            'Спростовано: `ALPHA-BGW-01` активно анонсує `10.120.0.0/24` в `ISN-RS-01`, а локальний трафік у `DC-ALPHA` працює.'
        },
        {
          id: 'ms369-h3',
          label: '`BETA-BGW-01` закешував статичний ARP для `10.120.0.0/24` на `DR-GAMMA`.',
          feedback:
            'Спростовано: `10.120.0.0/24` — віддалена L3-підмережа Type-5 у BGP EVPN (`LOCAL_PREF 250`), а не локальний запис ARP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms369-a1',
            label: 'Видалити застарілий `ip route 10.120.0.0/24 Null0 tag 999` на `GAMMA-BGW-01` (і перевірити `GAMMA-BGW-02`) у `vrf context TENANT-OT-WMS`, переконатися, що `BETA-BGW-01` перемкнувся на `DC-ALPHA` (`10.100.100.1`), і перевірити звʼязок.',
            feedback:
              'Затверджене детерміноване виправлення: чисто прибирає залишковий DR-маршрут, повертаючи `DC-BETA` на `DC-ALPHA` без впливу на `TENANT-ERP`.'
          },
          {
            id: 'ms369-a2',
            label: 'Додати постійний `local-preference 300` на `ALPHA-BGW-01` для `10.120.0.0/24`, не прибираючи `Null0` з `GAMMA-BGW-01`.',
            feedback:
              'Небезпечна пастка: залишає отруєний маршрут `Null0` на `GAMMA-BGW-01` і зламає майбутнє справжнє перемикання DR.'
          },
          {
            id: 'ms369-a3',
            label: 'Перезавантажити `GAMMA-BGW-01` без збереження конфігурації.',
            feedback:
              'Деструктивно й ризиковано: `Null0` міг уже бути збережений у `startup-config`, а перезавантаження перерве реплікацію `TENANT-ERP`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що навантаження `10.120.0.0/24` у `DC-ALPHA` повністю активні й обидва `ALPHA-BGW-01/02` анонсують префікс.',
          'Перевірте обидва `GAMMA-BGW-01` і `GAMMA-BGW-02` (`show running-config | include Null0|tag 999`) на інші залишкові маршрути DR.'
        ],
        riskWarning:
          'Видалення `ip route 10.120.0.0/24 Null0` на `GAMMA-BGW-01` миттєво відкличе маршрут Type-5; `BETA-BGW-01` повернеться до `10.100.100.1` (`DC-ALPHA`) за 1 секунду.',
        preventionSummary:
          'Ніколи не залишайте ручні маршрути `Null0` поза автоматизованими плейбуками повернення DR; обовʼязково проводьте аудит `show ip route ... Null0` після failback.'
      }
    },
    pl: {
      title: 'Po powrocie z DR-GAMMA do DC-ALPHA system WMS w DC-BETA wciąż kieruje 10.120.0.0/24 do DR-GAMMA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po zakończeniu testu powrotu (failback) `TENANT-OT-WMS` (`10.120.0.0/24`, `L3VNI 50200`) do `DC-ALPHA`, lokalna produkcja w `DC-ALPHA` działa poprawnie, lecz pakiety z `DC-BETA` (`10.220.0.0/24`) do `10.120.0.0/24` nadal kierują się do `DR-GAMMA` (`10.230.100.1`) i znikają.',
        reportedTopology:
          '`BETA-LEAF-202` (`10.220.0.0/24`) -> `BETA-BGW-01` <-> `ISN-RS-01` <-> `ALPHA-BGW-01` (`10.120.0.0/24` aktywne) & `GAMMA-BGW-01` (`10.230.100.1`, test DR zakończony).',
        initialConstraints:
          'Nie wyłączaj całkowicie `GAMMA-BGW-01`, ponieważ do `DR-GAMMA` trwa replikacja `TENANT-ERP`.'
      },
      stage2Probes: [
        {
          id: 'ms369-p1',
          label: 'Sprawdź `show bgp l2vpn evpn 10.120.0.0/24` na `BETA-BGW-01` oraz konfigurację `TENANT-OT-WMS` na `GAMMA-BGW-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): podczas testu DR na `GAMMA-BGW-01` dodano tymczasową trasę statyczną `ip route 10.120.0.0/24 Null0 tag 999` z redystrybucją `local-preference 250`, której nie usunięto po powrocie do `DC-ALPHA`. W efekcie `DC-BETA` nadal kieruje `10.120.0.0/24` w `Null0` w `DR-GAMMA`.'
        },
        {
          id: 'ms369-p2',
          label: 'Zweryfikuj rozgłaszanie EVPN Type-5 dla `10.120.0.0/24` z `ALPHA-BGW-01` do `ISN-RS-01`',
          analysis:
            'Potwierdza, że `DC-ALPHA` przywróciło już poprawne rozgłaszanie `10.120.0.0/24`, ale przegrywa w BGP `LOCAL_PREF` (`250 > 100`) z pozostałością na `GAMMA-BGW-01`.'
        },
        {
          id: 'ms369-p3',
          label: 'Sprawdź tablicę ARP dla `Vlan220` na `BETA-LEAF-202`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): lokalny ARP w `10.220.0.0/24` jest poprawny; czarna dziura pochodzi ze starej trasy `Null0` DR na `GAMMA-BGW-01`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms369-h1',
          label: 'Pozostała po teście DR trasa statyczna `ip route 10.120.0.0/24 Null0` z `RM-DR-SWING` (`local-preference 250`) na `GAMMA-BGW-01` wciąż przebija trasę z `DC-ALPHA` (`localpref 100`), wciągając ruch `DC-BETA` do `Null0` w `DR-GAMMA`.',
          feedback:
            'Potwierdzone: `GAMMA-BGW-01` wciąż ma `ip route 10.120.0.0/24 Null0 tag 999` redystrybuowane z `local-preference 250`.'
        },
        {
          id: 'ms369-h2',
          label: '`ALPHA-BGW-01` tłumi `10.120.0.0/24`, bo padło `L3VNI 50200`.',
          feedback:
            'Obalone: `ALPHA-BGW-01` aktywnie ogłasza `10.120.0.0/24` do `ISN-RS-01`, a lokalny ruch w `DC-ALPHA` działa.'
        },
        {
          id: 'ms369-h3',
          label: '`BETA-BGW-01` zapisał statyczny ARP kierujący `10.120.0.0/24` do `DR-GAMMA`.',
          feedback:
            'Obalone: `10.120.0.0/24` to zdalna podsieć L3 Type-5 w BGP EVPN (`LOCAL_PREF 250`), a nie wpis ARP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms369-a1',
            label: 'Usuń nieaktualną trasę `ip route 10.120.0.0/24 Null0 tag 999` na `GAMMA-BGW-01` (i sprawdź `GAMMA-BGW-02`) w `vrf context TENANT-OT-WMS`, potwierdź wybór `DC-ALPHA` (`10.100.100.1`) na `BETA-BGW-01` oraz przywrócenie łączności.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto usuwa pozostałą kotwicę DR, przywracając ruch z `DC-BETA` do `DC-ALPHA` bez wpływu na `TENANT-ERP`.'
          },
          {
            id: 'ms369-a2',
            label: 'Ustaw na stałe `local-preference 300` na `ALPHA-BGW-01` dla `10.120.0.0/24` bez usuwania `Null0` na `GAMMA-BGW-01`.',
            feedback:
              'Niebezpieczna pułapka: pozostawia zatrutą trasę `Null0` na `GAMMA-BGW-01` i zepsuje kolejne prawdziwe przełączenia DR.'
          },
          {
            id: 'ms369-a3',
            label: 'Zrestartuj `GAMMA-BGW-01` bez zapisywania konfiguracji.',
            feedback:
              'Destrukcyjne i ryzykowne: `Null0` mógł zostać już zapisany w `startup-config`, a restart zerwie replikację `TENANT-ERP`.'
          }
        ],
        preconditions: [
          'Potwierdź pełną gotowość obciążeń `10.120.0.0/24` w `DC-ALPHA` oraz rozgłaszanie prefiksu przez oba `ALPHA-BGW-01/02`.',
          'Przeszukaj `GAMMA-BGW-01` i `GAMMA-BGW-02` (`show running-config | include Null0|tag 999`) pod kątem innych pozostałości testów DR.'
        ],
        riskWarning:
          'Usunięcie `ip route 10.120.0.0/24 Null0` na `GAMMA-BGW-01` natychmiast wycofa trasę Type-5; `BETA-BGW-01` zbiegnie do `10.100.100.1` (`DC-ALPHA`) w ciągu 1 sekundy.',
        preventionSummary:
          'Nigdy nie zostawiaj ręcznych tras `Null0` poza zautomatyzowanymi skryptami powrotu DR; wymagaj audytu `show ip route ... Null0` po każdym failbacku.'
      }
    }
  });

  // 370. Cross-Layer (NOT Network): DNS TTL / JVM DNS cache keeps DC-BETA app connecting to old IP after DR failover
  addSim({
    id: 'ms-sim-370',
    en: {
      title: 'DC-BETA Billing Microservices Still Hit Retired DC-ALPHA DB IP 15 Minutes After DNS Failover Update',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After failing over the `erp-db.euroforge.internal` service from `DC-ALPHA` (`10.111.0.21`) to `DR-GAMMA` (`10.231.0.21`) and updating authoritative DNS in `TENANT-SHARED` (`10.250.10.25`) with a 30s TTL, `curl` from the `DC-BETA` app host shell resolves `10.231.0.21` and succeeds, yet the running Java billing application keeps failing connections toward `10.111.0.21`.',
        reportedTopology:
          '`BETA-APP-01` (`10.211.0.40`, Java 17 JVM on Linux, `TENANT-ERP`) -> `BETA-BGW-01` <-> `GAMMA-BGW-01` -> `GAMMA-DB-01` (`10.231.0.21`). DNS Server: `10.250.10.25` (`TENANT-SHARED`).',
        initialConstraints:
          'Do not inject bogus NAT/VIP hacks on BGWs for `10.111.0.21`; isolate why the Java service ignores the updated DNS record while `curl` works.'
      },
      stage2Probes: [
        {
          id: 'ms370-p1',
          label: 'Compare `dig` / `getent` from OS vs live JVM `ss -tnp` sockets & `java.security` `networkaddress.cache.ttl` on `BETA-APP-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'BETA-APP-01$ dig +short erp-db.euroforge.internal @10.250.10.25\nBETA-APP-01$ ss -tnp | grep java\nBETA-APP-01$ grep -i networkaddress.cache.ttl /usr/lib/jvm/java-17/conf/security/java.security',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BETA-APP-01$ dig +short erp-db.euroforge.internal @10.250.10.25\n' +
            '10.231.0.21  (TTL 30s)\n' +
            'BETA-APP-01$ ss -tnp | grep java\n' +
            'SYN-SENT 0 1 10.211.0.40:51942 10.111.0.21:5432  users:(("java",pid=4182))\n' +
            'BETA-APP-01$ grep -i networkaddress.cache.ttl /usr/lib/jvm/java-17/conf/security/java.security\n' +
            'networkaddress.cache.ttl=-1   <-- Hardened to cache DNS FOREVER when SecurityManager/legacy property was set!',
          analysis:
            'High-signal isolation (+2 min MTTR): The EVPN Multi-Site network and DNS (`10.250.10.25`) are 100% healthy (`10.231.0.21` resolves and connects cleanly from `curl`). Root cause is NOT network: `BETA-APP-01`’s JVM `java.security` sets `networkaddress.cache.ttl=-1` (infinite DNS caching inside the JVM process), locking the running Java process onto stale `10.111.0.21` indefinitely.'
        },
        {
          id: 'ms370-p2',
          label: 'Verify `BETA-LEAF-201` reachability to both `10.231.0.21` (`DR-GAMMA`) and `10.250.10.25` (`TENANT-SHARED`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'BETA-LEAF-201# show ip route vrf TENANT-ERP 10.231.0.0/24\nBETA-APP-01$ nc -zv 10.231.0.21 5432',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.231.0.0/24, ubest/mbest: 2/0, via 10.200.100.1%default (evpn)\n' +
            'Connection to 10.231.0.21 5432 port [tcp/postgresql] succeeded!',
          analysis:
            'Proves network reachability across `DC-BETA` <-> `DR-GAMMA` on TCP/5432 is completely healthy.'
        },
        {
          id: 'ms370-p3',
          label: 'Clear BGP EVPN table on `BETA-BGW-01`',
          signal: 'low',
          mttrDeltaMin: 7,
          command: 'clear bgp l2vpn evpn *',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BGP reconverged; Java billing app STILL sends SYN to 10.111.0.21',
          analysis:
            'Low-signal detour (+7 min MTTR): Resetting EVPN disrupts healthy multi-site sessions while the JVM continues caching `10.111.0.21` in application memory.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms370-h1',
          label: 'Not a network fault: the JVM on `BETA-APP-01` has `networkaddress.cache.ttl=-1` (infinite DNS cache), ignoring the 30s DNS update to `10.231.0.21` and continuing to target `10.111.0.21`.',
          isCorrect: true,
          feedback:
            'Confirmed: OS `dig` and `nc -zv 10.231.0.21 5432` succeed cleanly, whereas `ss -tnp` shows the `java` PID still opening sockets to `10.111.0.21` due to `networkaddress.cache.ttl=-1`.'
        },
        {
          id: 'ms370-h2',
          label: '`GAMMA-BGW-01` failed to advertise `10.231.0.0/24` into `TENANT-ERP` EVPN Type-5.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-LEAF-201` has `10.231.0.0/24` in RIB and `nc -zv 10.231.0.21 5432` connects immediately.'
        },
        {
          id: 'ms370-h3',
          label: '`TENANT-SHARED` DNS server `10.250.10.25` is serving stale records over `L3VNI 50900`.',
          isCorrect: false,
          feedback:
            'Disproved: `dig @10.250.10.25` returns `10.231.0.21` with `TTL 30s`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms370-a1',
            label: 'Configure an Anycast DNAT VIP on `BETA-BGW-01` translating `10.111.0.21` to `10.231.0.21`.',
            isSafe: false,
            feedback:
              'Violates constraint and creates hidden IP-translation technical debt across sites.'
          },
          {
            id: 'ms370-a2',
            label: 'Coordinate with the Application/Middleware owner to restart/roll the `BETA-APP-01` Java billing service immediately to flush its stale in-process DNS cache, and update `java.security` / JVM flags (`-Dsun.net.inetaddr.ttl=15`) so DNS TTL changes are honored automatically during future failovers.',
            isSafe: true,
            feedback:
              'Approved deterministic cross-layer fix: resolves the application-layer infinite DNS cache without introducing dangerous network NAT workarounds.'
          },
          {
            id: 'ms370-a3',
            label: 'Shut down `TENANT-SHARED` `L3VNI 50900` on `BETA-BGW-01` to force DNS re-query.',
            isSafe: false,
            feedback:
              'Outage-inducing: breaks AD/DNS/NTP for every `DC-BETA` workload and cannot flush a JVM cache set to `-1`.'
          }
        ],
        preconditions: [
          'Verify `BETA-APP-01` rolling restart order (if clustered behind a load balancer) so active HTTP requests drain cleanly.',
          'Confirm `-Dsun.net.inetaddr.ttl=15` (and `networkaddress.cache.negative.ttl=5`) aligns with application resilience standards.'
        ],
        riskWarning:
          'Restarting the Java billing service drops in-flight client transactions on `BETA-APP-01`; drain from load balancer pool before restart.',
        fixCommands:
          '! Application/OS Layer remediation on BETA-APP-01 (No network device CLI changes required):\n' +
          '# 1. Update JVM startup / java.security:\n' +
          'sed -i "s/networkaddress.cache.ttl=-1/networkaddress.cache.ttl=15/" /usr/lib/jvm/java-17/conf/security/java.security\n' +
          '# 2. Rolling restart billing service:\n' +
          'systemctl restart euroforge-billing.service',
        rollbackCommands:
          '# Revert java.security TTL override if legacy dependency requires longer caching:\n' +
          'sed -i "s/networkaddress.cache.ttl=15/networkaddress.cache.ttl=-1/" /usr/lib/jvm/java-17/conf/security/java.security',
        verificationOutput:
          '# Simulated evidence\n' +
          'BETA-APP-01$ ss -tnp | grep java\n' +
          'ESTAB  0  0  10.211.0.40:52018  10.231.0.21:5432  users:(("java",pid=6104))\n' +
          '! Billing microservices connected cleanly to DR-GAMMA DB with 0 network changes',
        preventionSummary:
          'Include JVM/OS DNS cache TTL compliance (`networkaddress.cache.ttl <= 30s`) in EuroForge DR GameDay readiness checklists alongside EVPN failover tests.'
      }
    },
    uk: {
      title: 'Мікросервіси білінгу DC-BETA продовжують звертатися до старого IP БД DC-ALPHA через 15 хв після оновлення DNS',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після перемикання БД `erp-db.euroforge.internal` з `DC-ALPHA` (`10.111.0.21`) у `DR-GAMMA` (`10.231.0.21`) та оновлення авторитетного DNS у `TENANT-SHARED` (`10.250.10.25`) із TTL 30 с, утиліта `curl` із консолі сервера `DC-BETA` розвʼязує `10.231.0.21` і працює, проте запущений Java-сервіс білінгу далі намагається підключатися до `10.111.0.21`.',
        reportedTopology:
          '`BETA-APP-01` (`10.211.0.40`, Java 17 JVM на Linux, `TENANT-ERP`) -> `BETA-BGW-01` <-> `GAMMA-BGW-01` -> `GAMMA-DB-01` (`10.231.0.21`). DNS: `10.250.10.25` (`TENANT-SHARED`).',
        initialConstraints:
          'Не налаштовуйте штучних NAT/VIP-підмін на BGW для `10.111.0.21`; зʼясуйте, чому Java-сервіс ігнорує оновлений DNS, коли `curl` працює.'
      },
      stage2Probes: [
        {
          id: 'ms370-p1',
          label: 'Порівняти `dig` з ОС, активні сокети JVM `ss -tnp` та параметр `networkaddress.cache.ttl` у `java.security` на `BETA-APP-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): мережа EVPN Multi-Site і DNS (`10.250.10.25`) повністю справні. Причина НЕ в мережі: JVM на `BETA-APP-01` має `networkaddress.cache.ttl=-1` (вічне кешування DNS усередині процесу Java), тому запущений процес тримається за старий `10.111.0.21`.'
        },
        {
          id: 'ms370-p2',
          label: 'Перевірити доступність `10.231.0.21` (`DR-GAMMA`) по TCP/5432 із `BETA-LEAF-201` і `BETA-APP-01`',
          analysis:
            'Доводить 100% справність міжмайданчикової мережі `DC-BETA` <-> `DR-GAMMA` на порту TCP/5432.'
        },
        {
          id: 'ms370-p3',
          label: 'Очистити таблицю BGP EVPN на `BETA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+7 хв MTTR): скидання EVPN порушує здорові сесії, а JVM однаково тримає `10.111.0.21` у власній памʼяті.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms370-h1',
          label: 'Причина не в мережі: JVM на `BETA-APP-01` має `networkaddress.cache.ttl=-1` (нескінченний кеш DNS), ігноруючи 30-секундне оновлення DNS до `10.231.0.21`.',
          feedback:
            'Підтверджено: `dig` і `nc -zv 10.231.0.21 5432` працюють чисто, тоді як `ss -tnp` показує сокети `java` до старого `10.111.0.21`.'
        },
        {
          id: 'ms370-h2',
          label: '`GAMMA-BGW-01` не оголосив `10.231.0.0/24` у EVPN Type-5 `TENANT-ERP`.',
          feedback:
            'Спростовано: `BETA-LEAF-201` має `10.231.0.0/24` у RIB, і `nc -zv 10.231.0.21 5432` зʼєднується миттєво.'
        },
        {
          id: 'ms370-h3',
          label: 'DNS-сервер `10.250.10.25` у `TENANT-SHARED` віддає застарілий запис через `L3VNI 50900`.',
          feedback:
            'Спростовано: `dig @10.250.10.25` повертає `10.231.0.21` із `TTL 30s`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms370-a1',
            label: 'Налаштувати Anycast DNAT VIP на `BETA-BGW-01` для підміни `10.111.0.21` на `10.231.0.21`.',
            feedback:
              'Порушує обмеження і створює небезпечний прихований технічний борг із трансляцією IP між майданчиками.'
          },
          {
            id: 'ms370-a2',
            label: 'Погодити з командою застосунку плановий перезапуск Java-сервісу білінгу на `BETA-APP-01` для скидання кешу DNS та виправити `java.security` (`networkaddress.cache.ttl=15`), щоб майбутні перемикання DNS працювали автоматично.',
            feedback:
              'Затверджене детерміноване міжрівневе виправлення: усуває вічний кеш DNS на рівні застосунку без шкідливих мережевих NAT-костилів.'
          },
          {
            id: 'ms370-a3',
            label: 'Вимкнути `L3VNI 50900` `TENANT-SHARED` на `BETA-BGW-01`, щоб змусити DNS перепитати.',
            feedback:
              'Спричинить аварію: покладе AD/DNS/NTP для всього `DC-BETA` і все одно не скине кеш JVM із TTL `-1`.'
          }
        ],
        preconditions: [
          'Перевірте порядок rolling-перезапуску `BETA-APP-01` (за балансувальником), щоб поточні HTTP-запити коректно завершилися.',
          'Узгодьте `-Dsun.net.inetaddr.ttl=15` зі стандартами стійкості команди розробки.'
        ],
        riskWarning:
          'Перезапуск Java-сервісу білінгу перерве активні транзакції на `BETA-APP-01`; виведіть вузол із пулу балансувальника перед рестартом.',
        preventionSummary:
          'Додайте перевірку `networkaddress.cache.ttl <= 30s` у чеклисти готовності до навчань DR GameDay поряд із тестами перемикання EVPN.'
      }
    },
    pl: {
      title: 'Mikroserwisy bilingowe w DC-BETA wciąż łączą się ze starym IP bazy DC-ALPHA 15 minut po zmianie DNS',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po przełączeniu bazy `erp-db.euroforge.internal` z `DC-ALPHA` (`10.111.0.21`) do `DR-GAMMA` (`10.231.0.21`) i aktualizacji DNS w `TENANT-SHARED` (`10.250.10.25`) z TTL 30s, `curl` z powłoki serwera w `DC-BETA` rozwiązuje `10.231.0.21` i działa, ale działająca aplikacja Java wciąż otwiera połączenia do `10.111.0.21`.',
        reportedTopology:
          '`BETA-APP-01` (`10.211.0.40`, Java 17 JVM na Linuxie, `TENANT-ERP`) -> `BETA-BGW-01` <-> `GAMMA-BGW-01` -> `GAMMA-DB-01` (`10.231.0.21`). DNS: `10.250.10.25` (`TENANT-SHARED`).',
        initialConstraints:
          'Nie wprowadzaj obejść NAT/VIP na BGW dla `10.111.0.21`; ustal, dlaczego aplikacja Java ignoruje nowy rekord DNS, skoro `curl` działa.'
      },
      stage2Probes: [
        {
          id: 'ms370-p1',
          label: 'Porównaj `dig` z systemu z gniazdami JVM `ss -tnp` i parametrem `networkaddress.cache.ttl` w `java.security` na `BETA-APP-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sieć EVPN Multi-Site oraz DNS (`10.250.10.25`) są w 100% sprawne. Przyczyna NIE leży w sieci: JVM na `BETA-APP-01` ma `networkaddress.cache.ttl=-1` (wieczne buforowanie DNS w procesie Java), blokując aplikację na starym adresie `10.111.0.21`.'
        },
        {
          id: 'ms370-p2',
          label: 'Sprawdź osiągalność `10.231.0.21` (`DR-GAMMA`) na TCP/5432 z `BETA-LEAF-201` i `BETA-APP-01`',
          analysis:
            'Dowodzi pełnej sprawności łączności międzylokalizacyjnej `DC-BETA` <-> `DR-GAMMA` na porcie TCP/5432.'
        },
        {
          id: 'ms370-p3',
          label: 'Wyczyść tablicę BGP EVPN na `BETA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+7 min MTTR): reset EVPN zakłóca zdrowe sesje, podczas gdy JVM nadal trzyma `10.111.0.21` w swojej pamięci.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms370-h1',
          label: 'To nie jest usterka sieciowa: JVM na `BETA-APP-01` ma ustawione `networkaddress.cache.ttl=-1` (wieczny cache DNS), ignorując 30-sekundową zmianę DNS na `10.231.0.21`.',
          feedback:
            'Potwierdzone: `dig` i `nc -zv 10.231.0.21 5432` działają poprawnie, podczas gdy `ss -tnp` pokazuje proces `java` wciąż kierujący gniazda do `10.111.0.21`.'
        },
        {
          id: 'ms370-h2',
          label: '`GAMMA-BGW-01` nie rozgłosił `10.231.0.0/24` w EVPN Type-5 dla `TENANT-ERP`.',
          feedback:
            'Obalone: `BETA-LEAF-201` ma `10.231.0.0/24` w RIB, a `nc -zv 10.231.0.21 5432` łączy się natychmiast.'
        },
        {
          id: 'ms370-h3',
          label: 'Serwer DNS `10.250.10.25` w `TENANT-SHARED` zwraca przeterminowane rekordy przez `L3VNI 50900`.',
          feedback:
            'Obalone: `dig @10.250.10.25` zwraca `10.231.0.21` z `TTL 30s`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms370-a1',
            label: 'Skonfiguruj Anycast DNAT VIP na `BETA-BGW-01` tłumaczący `10.111.0.21` na `10.231.0.21`.',
            feedback:
              'Narusza wymóg i wprowadza ukryty dług technologiczny z translacją IP między ośrodkami.'
          },
          {
            id: 'ms370-a2',
            label: 'Zrestartuj krocząco usługę bilingową Java na `BETA-APP-01` we współpracy z zespołem aplikacji, aby opróżnić bufor DNS procesu, oraz ustaw `networkaddress.cache.ttl=15` w `java.security` / flagach JVM dla przyszłych przełączeń.',
            feedback:
              'Zatwierdzona deterministyczna naprawa międzywarstwowa: usuwa nieskończone buforowanie DNS po stronie aplikacji bez ryzykownych obejść NAT w sieci.'
          },
          {
            id: 'ms370-a3',
            label: 'Wyłącz `L3VNI 50900` `TENANT-SHARED` na `BETA-BGW-01`, aby wymusić ponowne zapytanie DNS.',
            feedback:
              'Wywoła awarię: odetnie AD/DNS/NTP dla całego `DC-BETA` i nie wyczyści pamięci cache JVM z TTL `-1`.'
          }
        ],
        preconditions: [
          'Zweryfikuj kolejność kroczącego restartu `BETA-APP-01` za load balancerem, aby bezpiecznie obsłużyć aktywne żądania HTTP.',
          'Uzgodnij `-Dsun.net.inetaddr.ttl=15` ze standardami niezawodności zespołu aplikacji.'
        ],
        riskWarning:
          'Restart usługi bilingowej Java przerwie bieżące transakcje na `BETA-APP-01`; wycofaj węzeł z puli load balancera przed restartem.',
        preventionSummary:
          'Włącz kontrolę `networkaddress.cache.ttl <= 30s` do list kontrolnych gotowości DR GameDay obok testów przełączania EVPN.'
      }
    }
  });

  // 371. Cross-Layer (NOT Network): App connection pool holds stale half-open sockets after 4-second DCI failover
  addSim({
    id: 'ms-sim-371',
    en: {
      title: 'DC-ALPHA ERP Portal Continues Throwing HTTP 503 Pool Timeouts Long After Brief DCI Failover Stabilized',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'A 4-second fiber blip on `DCI-CARRIER-A` failed over cleanly to `DCI-CARRIER-B` 20 minutes ago. Network telemetry shows 0% loss and 3.4 ms RTT between `DC-ALPHA` and `DC-BETA`, and `curl` from `ALPHA-WEB-01` to the `DC-BETA` API (`10.211.0.50:8443`) returns `200 OK`, yet the `ALPHA-WEB-01` app throws 100% HTTP 503 `Connection pool exhausted`.',
        reportedTopology:
          '`ALPHA-WEB-01` (`10.111.0.15`, Tomcat/HikariCP) -> `ALPHA-BGW-02` (`DCI-CARRIER-B`) <-> `BETA-BGW-02` -> `BETA-API-01` (`10.211.0.50:8443`).',
        initialConstraints:
          'Do not bounce `DCI-CARRIER-B` or clear BGW ARP/MAC tables; explain why the application remains stuck after network recovery.'
      },
      stage2Probes: [
        {
          id: 'ms371-p1',
          label: 'Inspect `ss -tinp`, app thread/pool metrics, and `TCP_USER_TIMEOUT` / pool validation settings on `ALPHA-WEB-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-WEB-01$ ss -tinp dst 10.211.0.50\nALPHA-WEB-01$ curl -s http://localhost:8080/actuator/metrics/hikaricp.connections.active\nALPHA-WEB-01$ grep -E "maxLifetime|connectionTimeout|keepalive|TCP_USER_TIMEOUT" /opt/erp/application.yml',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-WEB-01$ ss -tinp dst 10.211.0.50\n' +
            'ESTAB 0 1420 10.111.0.15:48102 10.211.0.50:8443  (retrans:0/15, Send-Q stuck, waiting 15min TCP RTO!)\n' +
            '! 64/64 HikariCP / HTTP pool threads pinned on dead half-open sockets after BETA-API-01 recycled workers during blip!\n' +
            'maxLifetime: 0 (infinite), keepalive: false, socketTimeout: 0 (unset!), TCP_USER_TIMEOUT: unset',
          analysis:
            'High-signal isolation (+2 min MTTR): Network paths over `DCI-CARRIER-B` are 100% healthy (`curl` returns `200 OK`). Root cause is NOT network: `ALPHA-WEB-01`’s application pool has `socketTimeout: 0` (infinite read wait) and `maxLifetime: 0` without keepalive/validation—leaving all 64 worker threads permanently wedged on stale half-open sockets from the 4-second blip.'
        },
        {
          id: 'ms371-p2',
          label: 'Verify `curl -w "%{time_total} %{http_code}"` from `ALPHA-WEB-01` to `https://10.211.0.50:8443/health`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-WEB-01$ curl -sk -o /dev/null -w "%{http_code} %{time_total}s\n" https://10.211.0.50:8443/health',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '200 0.011s',
          analysis:
            'Proves fresh TCP/TLS connections from the exact same `ALPHA-WEB-01` host succeed in `11 ms`, isolating the wedge strictly inside the application connection pool.'
        },
        {
          id: 'ms371-p3',
          label: 'Inspect `ALPHA-BGW-02` `Eth1/2` QoS and interface errors',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ALPHA-BGW-02# show interface Ethernet1/2 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/2  0  0  0  0',
          analysis:
            'Low-signal detour (+4 min MTTR): `DCI-CARRIER-B` has zero errors; the 4-second blip ended 20 minutes ago.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms371-h1',
          label: 'Not a network fault: the `ALPHA-WEB-01` application connection pool has unset `socketTimeout` / `maxLifetime: 0` and no idle/TCP keepalive eviction, pinning all 64 pool slots on dead half-open sockets created during the resolved 4-second blip.',
          isCorrect: true,
          feedback:
            'Confirmed: Fresh `curl` succeeds in `11 ms` (`200 OK`), while `ss -tinp` shows all 64 app sockets wedged with `Send-Q` stuck and `socketTimeout: 0`.'
        },
        {
          id: 'ms371-h2',
          label: '`DCI-CARRIER-B` is dropping packets only for TCP source ports above 48000.',
          isCorrect: false,
          feedback:
            'Disproved: Fresh `curl` connections on ephemeral ports from `ALPHA-WEB-01` succeed in `11 ms`.'
        },
        {
          id: 'ms371-h3',
          label: '`BETA-BGW-02` `L3VNI 50100` lacks return routes to `10.111.0.15`.',
          isCorrect: false,
          feedback:
            'Disproved: `curl` receives `200 OK` back from `10.211.0.50:8443` in `11 ms`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms371-a1',
            label: 'Restart the `ALPHA-WEB-01` portal service (via rolling restart) to evict the 64 wedged half-open sockets immediately, and engage App Engineering to configure bounded `socketTimeout` (`10s`), connection pool `maxLifetime` / `idleTimeout` / validation queries, and OS/socket `TCP_USER_TIMEOUT`.',
            isSafe: true,
            feedback:
              'Approved deterministic cross-layer fix: immediately drains wedged application sockets and prevents future sub-5-second DCI failover blips from locking up the app pool.'
          },
          {
            id: 'ms371-a2',
            label: 'Force `ALPHA-BGW-02` to reload so TCP RSTs are sent across `DCI-CARRIER-B`.',
            isSafe: false,
            feedback:
              'Destructive and useless: switches do not synthesize TCP RSTs for transit flows, and reloading `ALPHA-BGW-02` causes an unnecessary site outage.'
          },
          {
            id: 'ms371-a3',
            label: 'Switch `ALPHA-WEB-01` `eth0` MTU down to `576` bytes.',
            isSafe: false,
            feedback:
              'Misguided: MTU has zero connection to wedged application-pool threads (`socketTimeout: 0`).'
          }
        ],
        preconditions: [
          'Perform rolling restart across `ALPHA-WEB-01/02` behind the load balancer so healthy user traffic continues without interruption.',
          'Validate new `socketTimeout` (`10s`) and pool `maxLifetime` (`1800s`) settings do not prematurely cut legitimate long-running batch reports.'
        ],
        riskWarning:
          'Restarting `ALPHA-WEB-01` clears any non-persisted local JVM session state if sticky sessions aren’t backed by shared Redis/DB store.',
        fixCommands:
          '! Application/OS Layer remediation on ALPHA-WEB-01 (Network already healthy):\n' +
          '# 1. Rolling restart wedged service:\n' +
          'systemctl restart euroforge-portal.service\n' +
          '# 2. Set bounded socketTimeout (10000ms), maxLifetime (1800000ms), & keepalive in application.yml',
        rollbackCommands:
          '# Restore previous application.yml values if a long-running synchronous API call requires >10s read timeout',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-WEB-01$ curl -s http://localhost:8080/actuator/metrics/hikaricp.connections.active -> 4 / 64\n' +
          '! Portal HTTP 503 errors dropped to 0%; all billing API calls completing in <25 ms',
        preventionSummary:
          'Mandate bounded `connectTimeout`, `socketTimeout`, `maxLifetime`, and `TCP_USER_TIMEOUT` (`<= 15s`) in all EuroForge microservice baseline templates so sub-5s DCI failovers self-heal.'
      }
    },
    uk: {
      title: 'Портал ERP у DC-ALPHA продовжує сипати таймаутами пулу HTTP 503 через 20 хв після 4-секундного перемикання DCI',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Короткий 4-секундний збій оптики на `DCI-CARRIER-A` чисто перемкнувся на `DCI-CARRIER-B` 20 хвилин тому. Телеметрія мережі показує 0% втрат і 3.4 ms RTT, а `curl` із `ALPHA-WEB-01` до API `DC-BETA` (`10.211.0.50:8443`) повертає `200 OK`, проте веб-додаток на `ALPHA-WEB-01` видає 100% помилок HTTP 503 `Connection pool exhausted`.',
        reportedTopology:
          '`ALPHA-WEB-01` (`10.111.0.15`, Tomcat/HikariCP) -> `ALPHA-BGW-02` (`DCI-CARRIER-B`) <-> `BETA-BGW-02` -> `BETA-API-01` (`10.211.0.50:8443`).',
        initialConstraints:
          'Не перемикайте `DCI-CARRIER-B` і не скидайте таблиці ARP/MAC на BGW; поясніть, чому додаток завис після відновлення мережі.'
      },
      stage2Probes: [
        {
          id: 'ms371-p1',
          label: 'Перевірити `ss -tinp`, метрики пулу та `socketTimeout` / `maxLifetime` / `TCP_USER_TIMEOUT` на `ALPHA-WEB-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): мережа через `DCI-CARRIER-B` абсолютно справна (`curl` дає `200 OK`). Причина НЕ в мережі: у пулі зʼєднань `ALPHA-WEB-01` встановлено `socketTimeout: 0` (нескінченне очікування читання) і `maxLifetime: 0` без keepalive — усі 64 потоки пулу заклинили на мертвих напіввідкритих сокетах після 4-секундного збою.'
        },
        {
          id: 'ms371-p2',
          label: 'Перевірити `curl` до `https://10.211.0.50:8443/health` із `ALPHA-WEB-01`',
          analysis:
            'Доводить, що нові TCP/TLS-зʼєднання з того самого хоста `ALPHA-WEB-01` проходять за `11 ms`, локалізуючи зависання суто в пулі додатку.'
        },
        {
          id: 'ms371-p3',
          label: 'Перевірити помилки та QoS на `ALPHA-BGW-02` `Eth1/2`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): на `DCI-CARRIER-B` нуль помилок; 4-секундний збій минув 20 хвилин тому.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms371-h1',
          label: 'Це не збій мережі: у пулі зʼєднань `ALPHA-WEB-01` не задано `socketTimeout` / `maxLifetime: 0` і немає перевірки keepalive, через що всі 64 слоти пулу зависли на мертвих сокетах із 4-секундного збою.',
          feedback:
            'Підтверджено: свіжий `curl` проходить за `11 ms` (`200 OK`), а `ss -tinp` показує 64 заблокованих сокети додатку з `socketTimeout: 0`.'
        },
        {
          id: 'ms371-h2',
          label: '`DCI-CARRIER-B` відкидає пакети лише для вихідних портів TCP вище 48000.',
          feedback:
            'Спростовано: нові зʼєднання `curl` з ефемерних портів на `ALPHA-WEB-01` проходять за `11 ms`.'
        },
        {
          id: 'ms371-h3',
          label: 'На `BETA-BGW-02` у `L3VNI 50100` відсутній зворотний маршрут до `10.111.0.15`.',
          feedback:
            'Спростовано: `curl` успішно отримує `200 OK` від `10.211.0.50:8443` за `11 ms`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms371-a1',
            label: 'Виконати плановий перезапуск сервісу порталу на `ALPHA-WEB-01` для негайного очищення 64 завислих сокетів та налаштувати з розробниками обмежені `socketTimeout` (`10s`), `maxLifetime` / валідацію пулу і `TCP_USER_TIMEOUT`.',
            feedback:
              'Затверджене детерміноване міжрівневе виправлення: миттєво звільняє завислі сокети додатку і запобігає блокуванню пулу при майбутніх коротких перемиканнях DCI.'
          },
          {
            id: 'ms371-a2',
            label: 'Перезавантажити `ALPHA-BGW-02`, щоб скинути TCP-сесії на `DCI-CARRIER-B`.',
            feedback:
              'Деструктивно й марно: комутатори не генерують TCP RST для транзитних потоків, а перезапуск BGW викличе непотрібний простой.'
          },
          {
            id: 'ms371-a3',
            label: 'Знизити MTU на `eth0` `ALPHA-WEB-01` до `576` байтів.',
            feedback:
              'Хибний шлях: MTU не має жодного стосунку до заклинених потоків пулу з `socketTimeout: 0`.'
          }
        ],
        preconditions: [
          'Виконуйте rolling-перезапуск `ALPHA-WEB-01/02` за балансувальником, щоб не переривати роботу інших користувачів.',
          'Переконайтеся, що `socketTimeout` (`10s`) і `maxLifetime` (`1800s`) не обриватимуть легітимні довгі звіти.'
        ],
        riskWarning:
          'Перезапуск `ALPHA-WEB-01` скине незбережені локальні сесії JVM, якщо вони не виносяться в спільний Redis/БД.',
        preventionSummary:
          'Зробіть обовʼязковими обмежені `connectTimeout`, `socketTimeout`, `maxLifetime` та `TCP_USER_TIMEOUT` (`<= 15s`) у всіх шаблонах мікросервісів EuroForge.'
      }
    },
    pl: {
      title: 'Portal ERP w DC-ALPHA nadal rzuca błędami puli HTTP 503 długo po ustabilizowaniu krótkiego przełączenia DCI',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          '4-sekundowe mignięcie światłowodu na `DCI-CARRIER-A` czysto przełączyło ruch na `DCI-CARRIER-B` 20 minut temu. Telemetria sieci pokazuje 0% strat i 3.4 ms RTT, a `curl` z `ALPHA-WEB-01` do API w `DC-BETA` (`10.211.0.50:8443`) zwraca `200 OK`, jednak aplikacja na `ALPHA-WEB-01` rzuca 100% błędów HTTP 503 `Connection pool exhausted`.',
        reportedTopology:
          '`ALPHA-WEB-01` (`10.111.0.15`, Tomcat/HikariCP) -> `ALPHA-BGW-02` (`DCI-CARRIER-B`) <-> `BETA-BGW-02` -> `BETA-API-01` (`10.211.0.50:8443`).',
        initialConstraints:
          'Nie przełączaj `DCI-CARRIER-B` ani nie czyść tablic ARP/MAC na BGW; wyjaśnij, dlaczego aplikacja utknęła po powrocie sieci.'
      },
      stage2Probes: [
        {
          id: 'ms371-p1',
          label: 'Sprawdź `ss -tinp`, metryki puli oraz `socketTimeout` / `maxLifetime` / `TCP_USER_TIMEOUT` na `ALPHA-WEB-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sieć przez `DCI-CARRIER-B` jest w 100% sprawna (`curl` daje `200 OK`). Przyczyna NIE leży w sieci: pula połączeń na `ALPHA-WEB-01` ma `socketTimeout: 0` (wieczne oczekiwanie na odczyt) i `maxLifetime: 0` bez keepalive — wszystkie 64 wątki puli zawisły na martwych gniazdach po 4-sekundowej przerwie.'
        },
        {
          id: 'ms371-p2',
          label: 'Sprawdź `curl` do `https://10.211.0.50:8443/health` z `ALPHA-WEB-01`',
          analysis:
            'Dowodzi, że świeże połączenia TCP/TLS z tego samego hosta `ALPHA-WEB-01` działają w `11 ms`, izolując blokadę wyłącznie w puli aplikacji.'
        },
        {
          id: 'ms371-p3',
          label: 'Sprawdź błędy i QoS na `ALPHA-BGW-02` `Eth1/2`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): na `DCI-CARRIER-B` jest zero błędów; 4-sekundowa przerwa zakończyła się 20 minut temu.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms371-h1',
          label: 'To nie jest usterka sieciowa: pula połączeń `ALPHA-WEB-01` ma nieograniczony `socketTimeout: 0` / `maxLifetime: 0` bez keepalive, przez co wszystkie 64 gniazda zawisły na martwych połączeniach z 4-sekundowej przerwy.',
          feedback:
            'Potwierdzone: świeży `curl` przechodzi w `11 ms` (`200 OK`), podczas gdy `ss -tinp` pokazuje 64 zablokowane gniazda aplikacji z `socketTimeout: 0`.'
        },
        {
          id: 'ms371-h2',
          label: '`DCI-CARRIER-B` odrzuca pakiety tylko dla źródłowych portów TCP powyżej 48000.',
          feedback:
            'Obalone: świeże sesje `curl` z portów efemerycznych na `ALPHA-WEB-01` kończą się powodzeniem w `11 ms`.'
        },
        {
          id: 'ms371-h3',
          label: 'Na `BETA-BGW-02` w `L3VNI 50100` brakuje tras powrotnych do `10.111.0.15`.',
          feedback:
            'Obalone: `curl` odbiera `200 OK` z `10.211.0.50:8443` w `11 ms`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms371-a1',
            label: 'Wykonaj kroczący restart usługi portalu na `ALPHA-WEB-01`, aby natychmiast zwolnić 64 zawieszone gniazda, i wdróż z zespołem aplikacji ograniczone `socketTimeout` (`10s`), `maxLifetime` / walidację puli oraz `TCP_USER_TIMEOUT`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa międzywarstwowa: natychmiast odblokowuje gniazda aplikacji i zapobiega zablokowaniu puli przy przyszłych krótkich przełączeniach DCI.'
          },
          {
            id: 'ms371-a2',
            label: 'Zrestartuj `ALPHA-BGW-02`, aby wymusić pakiety TCP RST na `DCI-CARRIER-B`.',
            feedback:
              'Destrukcyjne i bezcelowe: przełączniki nie generują TCP RST dla ruchu tranzytowego, a restart BGW wywoła niepotrzebną awarię.'
          },
          {
            id: 'ms371-a3',
            label: 'Obniż MTU na `eth0` `ALPHA-WEB-01` do `576` bajtów.',
            feedback:
              'Błędny trop: MTU nie ma związku z zablokowanymi wątkami puli przy `socketTimeout: 0`.'
          }
        ],
        preconditions: [
          'Przeprowadź kroczący restart `ALPHA-WEB-01/02` za load balancerem, aby ruch użytkowników przebiegał bez zakłóceń.',
          'Upewnij się, że `socketTimeout` (`10s`) i `maxLifetime` (`1800s`) nie przerwą legalnych długich raportów.'
        ],
        riskWarning:
          'Restart `ALPHA-WEB-01` wyczyści lokalne nietrwałe sesje JVM, jeśli nie są zapisywane w zewnętrznym Redisie/bazie.',
        preventionSummary:
          'Wymagaj ograniczonych `connectTimeout`, `socketTimeout`, `maxLifetime` oraz `TCP_USER_TIMEOUT` (`<= 15s`) we wszystkich szablonach mikroserwisów EuroForge.'
      }
    }
  });

  // 372. Cross-Layer (NOT Network): Stateful firewall session table exhaustion on FW-ALPHA-HA drops inter-VRF SYNs
  addSim({
    id: 'ms-sim-372',
    en: {
      title: 'Inter-VRF ERP-to-Shared HTTPS Flows Drop Randomly Under Load While Intra-VRF Traffic Runs Clean',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Every time nightly telemetry batch jobs start in `DC-ALPHA`, new HTTPS connections from `TENANT-ERP` (`10.111.0.0/24`) to `TENANT-SHARED` (`10.250.10.25`) fail randomly with TCP `SYN` timeouts, while existing established sessions and intra-`TENANT-ERP` flows across `DCI-CARRIER-A/B` show zero drops.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, active/passive stateful firewall mediating `ERP <-> SHARED`) -> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED`).',
        initialConstraints:
          'Do not bypass `FW-ALPHA-HA` inspection between `TENANT-ERP` and `TENANT-SHARED`; isolate where new `SYN` setups drop.'
      },
      stage2Probes: [
        {
          id: 'ms372-p1',
          label: 'Inspect session-table utilization and `session-alloc-fail` drop counters on `FW-ALPHA-HA`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'FW-ALPHA-HA> show session info\nFW-ALPHA-HA> show counter global | match session|alloc|drop',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'FW-ALPHA-HA> show session info\n' +
            '  Number of sessions supported:   262144\n' +
            '  Number of allocated sessions:   262140  (99.9% FULL!)\n' +
            '  ! 240,000+ idle UDP/TCP telemetry sockets from batch collector with 3600s timeout!\n' +
            'FW-ALPHA-HA> show counter global | match session|alloc|drop\n' +
            '  flow_session_table_full        94120  drop  flow  session  Session setup denied: table full',
          analysis:
            'High-signal isolation (+2 min MTTR): The VXLAN EVPN fabric (`FAB-ALPHA`) and DCI are 100% healthy. Root cause is NOT network: `FW-ALPHA-HA`’s `262,144`-entry stateful session table hit `99.9%` (`flow_session_table_full`) because a batch collector opened 240,000+ short-lived telemetry sockets without closing them cleanly (holding 3600s firewall session timeouts), causing `FW-ALPHA-HA` to drop new `SYN` setups.'
        },
        {
          id: 'ms372-p2',
          label: 'Verify `ALPHA-LEAF-101` <-> `ALPHA-LEAF-103` EVPN underlay/overlay counters and intra-`TENANT-ERP` latency',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show interface Ethernet1/49-50 counters errors\nALPHA-LEAF-101# ping vrf TENANT-ERP 10.211.0.40 count 50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/49-50 errors: 0\n' +
            '50 packets transmitted, 50 packets received, 0.00% packet loss (intra-VRF bypassing FW-ALPHA-HA is spotless)',
          analysis:
            'Confirms the NX-OS VXLAN EVPN fabric has zero drops; only flows transiting `FW-ALPHA-HA` fail session allocation.'
        },
        {
          id: 'ms372-p3',
          label: 'Inspect `ALPHA-BGW-01` `L3VNI 50900` BGP EVPN RIB',
          signal: 'low',
          mttrDeltaMin: 4,
          command: 'ALPHA-BGW-01# show ip route vrf TENANT-SHARED 10.111.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.111.0.0/24 via 10.100.250.2 (FW-ALPHA-HA)',
          analysis:
            'Low-signal detour (+4 min MTTR): Routing cleanly delivers packets to `FW-ALPHA-HA`, where the firewall itself drops new `SYN`s due to table exhaustion.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms372-h1',
          label: 'Not a VXLAN/EVPN network fault: `FW-ALPHA-HA`’s stateful session table reached 99.9% capacity (`262,140 / 262,144`, `flow_session_table_full`) from unclosed batch telemetry sockets, dropping new inter-VRF `SYN` packets.',
          isCorrect: true,
          feedback:
            'Confirmed: `FW-ALPHA-HA` reports `99.9%` session utilization and `94,120` `flow_session_table_full` drops while NX-OS fabric links show zero errors.'
        },
        {
          id: 'ms372-h2',
          label: '`ALPHA-SPINE-01` CoPP rate-limits `TCP SYN` packets in hardware.',
          isCorrect: false,
          feedback:
            'Disproved: CoPP only polices CPU-bound switch control plane, never transit tenant VXLAN flows, and intra-VRF flows work at 0% loss.'
        },
        {
          id: 'ms372-h3',
          label: '`FW-ALPHA-HA` HA active/passive failover dropped `HA2` sync.',
          isCorrect: false,
          feedback:
            'Disproved: Established sessions stay alive and `show counter global` explicitly points to `flow_session_table_full`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms372-a1',
            label: 'Clear idle stale batch-telemetry sessions on `FW-ALPHA-HA` (filtering strictly by batch collector source/app), apply scoped aggressive session-timeout (`tcp-half-closed` / custom app timeout `60s`) on the telemetry rule while working with the batch app team to reuse persistent connections/close sockets cleanly, and evaluate `FW-ALPHA-HA` capacity sizing.',
            isSafe: true,
            feedback:
              'Approved deterministic cross-layer fix: immediately frees session table headroom on `FW-ALPHA-HA` without dropping active ERP/DB sessions and stops the batch socket exhaustion leak.'
          },
          {
            id: 'ms372-a2',
            label: 'Bypass `FW-ALPHA-HA` by directly leaking `10.111.0.0/24` into `TENANT-SHARED` on `ALPHA-LEAF-101`.',
            isSafe: false,
            feedback:
              'Violates constraint and security policy: removes stateful firewall inspection for `TENANT-ERP` <-> `TENANT-SHARED`.'
          },
          {
            id: 'ms372-a3',
            label: 'Reboot `FW-ALPHA-HA` active unit during live production.',
            isSafe: false,
            feedback:
              'Disruptive: drops all 262k active sessions (or fails over the exact same full session table if synced) without fixing the batch telemetry timeout.'
          }
        ],
        preconditions: [
          'Filter `clear session` strictly to the batch collector IP/port so live ERP HTTPS/SQL sessions are NOT disconnected.',
          'Verify `FW-ALPHA-HA` CPU and `HA2` sync queue remain stable while clearing stale telemetry sessions.'
        ],
        riskWarning:
          'Never run un-filtered `clear session all` in production; target only the offending idle telemetry collector tuple and tighten its app-override timeout.',
        fixCommands:
          '! On FW-ALPHA-HA (scoped remediation; zero NX-OS switch changes):\n' +
          'FW-ALPHA-HA> clear session all filter source 10.111.0.88 destination-port 9200\n' +
          '! Apply app/service session timeout 60s on batch-telemetry security rule & fix app socket reuse',
        rollbackCommands:
          '! Restore default TCP/UDP session timeout on the batch-telemetry rule if legitimate idle batch streams require >60s',
        verificationOutput:
          '# Simulated evidence\n' +
          'FW-ALPHA-HA> show session info -> Number of allocated sessions: 18420 (7.0% utilization)\n' +
          'FW-ALPHA-HA> show counter global | match flow_session_table_full -> delta 0\n' +
          '! Inter-VRF ERP-to-Shared HTTPS flows succeed 100%',
        preventionSummary:
          'Alert at `75%` stateful firewall session-table utilization (`FW-ALPHA-HA`/`FW-BETA-HA`) and enforce connection-pooling + short firewall timeouts for high-churn telemetry jobs.'
      }
    },
    uk: {
      title: 'Між-VRF HTTPS-потоки ERP -> Shared випадково обриваються під навантаженням при чистому внутрішньо-VRF трафіку',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щоразу під час запуску нічних пакетних завдань телеметрії у `DC-ALPHA` нові HTTPS-зʼєднання з `TENANT-ERP` (`10.111.0.0/24`) до `TENANT-SHARED` (`10.250.10.25`) хаотично падають за таймаутом TCP `SYN`, тоді як уже встановлені сесії та трафік усередині `TENANT-ERP` через DCI мають 0% втрат.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, stateful фаєрвол між `ERP <-> SHARED`) -> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED`).',
        initialConstraints:
          'Не обходьте інспекцію `FW-ALPHA-HA` між `TENANT-ERP` і `TENANT-SHARED`; ізолюйте точку відкидання нових `SYN`.'
      },
      stage2Probes: [
        {
          id: 'ms372-p1',
          label: 'Перевірити заповнення таблиці сесій та лічильники відкидання `session` на `FW-ALPHA-HA`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): фабрика VXLAN EVPN (`FAB-ALPHA`) і DCI працюють бездоганно. Причина НЕ в мережі: таблиця станів `FW-ALPHA-HA` (262,144 слоти) заповнилася на `99.9%` (`flow_session_table_full`) через колектор телеметрії, що відкрив 240,000+ сокетів без закриття, і фаєрвол відкидає нові `SYN`.'
        },
        {
          id: 'ms372-p2',
          label: 'Перевірити лічильники помилок фабрики на `ALPHA-LEAF-101` і затримку всередині `TENANT-ERP`',
          analysis:
            'Підтверджує нульові втрати на фабриці NX-OS VXLAN EVPN; відмови стосуються лише потоків, що проходять через `FW-ALPHA-HA`.'
        },
        {
          id: 'ms372-p3',
          label: 'Перевірити таблицю BGP EVPN `L3VNI 50900` на `ALPHA-BGW-01`',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): маршрутизація коректно доставляє пакети на `FW-ALPHA-HA`, де сам фаєрвол скидає нові `SYN` через переповнення таблиці.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms372-h1',
          label: 'Це не мережева помилка VXLAN/EVPN: таблиця сесій `FW-ALPHA-HA` заповнена на 99.9% (`262,140 / 262,144`, `flow_session_table_full`) незакритими сокетами телеметрії, тому фаєрвол відхиляє нові `SYN`.',
          feedback:
            'Підтверджено: `FW-ALPHA-HA` показує `99.9%` заповнення та `94,120` дропів `flow_session_table_full`, тоді як порти NX-OS не мають жодних помилок.'
        },
        {
          id: 'ms372-h2',
          label: 'CoPP на `ALPHA-SPINE-01` обмежує швидкість пакетів `TCP SYN` у залізі.',
          feedback:
            'Спростовано: CoPP фільтрує лише керуючий трафік до CPU комутатора, а внутрішньо-VRF потоки проходять без жодних втрат.'
        },
        {
          id: 'ms372-h3',
          label: 'Перемикання HA на `FW-ALPHA-HA` розірвало синхронізацію `HA2`.',
          feedback:
            'Спростовано: активні сесії залишаються живими, а глобальний лічильник прямо вказує на `flow_session_table_full`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms372-a1',
            label: 'Очистити на `FW-ALPHA-HA` лише застарілі сесії колектора телеметрії (за суворим фільтром IP/порту), встановити короткий таймаут сесій (`60s`) на правилі телеметрії, звернутися до команди додатку щодо повторного використання/закриття сокетів і оцінити ємність `FW-ALPHA-HA`.',
            feedback:
              'Затверджене детерміноване міжрівневе виправлення: миттєво звільняє таблицю сесій `FW-ALPHA-HA` без розриву живих транзакцій ERP/БД.'
          },
          {
            id: 'ms372-a2',
            label: 'Обійти `FW-ALPHA-HA`, зробивши прямий витік `10.111.0.0/24` у `TENANT-SHARED` на `ALPHA-LEAF-101`.',
            feedback:
              'Порушує обмеження і політику безпеки: прибирає обовʼязкову інспекцію між `TENANT-ERP` і `TENANT-SHARED`.'
          },
          {
            id: 'ms372-a3',
            label: 'Перезавантажити активний вузол `FW-ALPHA-HA` у робочий час.',
            feedback:
              'Деструктивно: покладе всі 262k активних сесій (або перенесе ту саму переповнену таблицю на пасивний вузол) без усунення причини.'
          }
        ],
        preconditions: [
          'Фільтруйте `clear session` виключно за IP/портом колектора телеметрії, щоб не скинути живі сесії ERP HTTPS/SQL.',
          'Контролюйте CPU і чергу синхронізації `HA2` під час очищення.'
        ],
        riskWarning:
          'Ніколи не виконуйте невідфільтрований `clear session all` у продакшені; видаляйте лише сесії проблемного колектора.',
        preventionSummary:
          'Налаштуйте алерти при досягненні `75%` таблиці сесій фаєрволів (`FW-ALPHA-HA`/`FW-BETA-HA`) і застосовуйте connection-pooling та короткі таймаути для масових задач телеметрії.'
      }
    },
    pl: {
      title: 'Przepływy HTTPS między VRF ERP i Shared zrywają się losowo pod obciążeniem przy czystym ruchu wewnątrz VRF',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy ruszają nocne zadania wsadowej telemetrii w `DC-ALPHA`, nowe sesje HTTPS z `TENANT-ERP` (`10.111.0.0/24`) do `TENANT-SHARED` (`10.250.10.25`) losowo wygasają na TCP `SYN`, podczas gdy istniejące sesje oraz ruch wewnątrz `TENANT-ERP` przez DCI mają 0% strat.',
        reportedTopology:
          '`ALPHA-LEAF-101` (`TENANT-ERP`) -> `FW-ALPHA-HA` (`10.100.250.0/30`, zapora stateful pośrednicząca między `ERP <-> SHARED`) -> `ALPHA-LEAF-103` (`10.250.10.25`, `TENANT-SHARED`).',
        initialConstraints:
          'Nie omijaj inspekcji `FW-ALPHA-HA` między `TENANT-ERP` i `TENANT-SHARED`; zlokalizuj miejsce odrzucania nowych pakietów `SYN`.'
      },
      stage2Probes: [
        {
          id: 'ms372-p1',
          label: 'Sprawdź zajętość tablicy sesji i liczniki odrzuceń `session` na `FW-ALPHA-HA`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sieć VXLAN EVPN (`FAB-ALPHA`) i DCI działają w 100% poprawnie. Przyczyna NIE leży w sieci: tablica sesji `FW-ALPHA-HA` (`262,144` wpisów) osiągnęła `99.9%` (`flow_session_table_full`) przez kolektor telemetrii utrzymujący 240,000+ niedomkniętych gniazd, przez co zapora odrzuca nowe `SYN`.'
        },
        {
          id: 'ms372-p2',
          label: 'Sprawdź liczniki błędów fabric na `ALPHA-LEAF-101` oraz opóźnienia wewnątrz `TENANT-ERP`',
          analysis:
            'Potwierdza zero strat w fabric NX-OS VXLAN EVPN; błędy dotyczą wyłącznie ruchu przechodzącego przez `FW-ALPHA-HA`.'
        },
        {
          id: 'ms372-p3',
          label: 'Sprawdź tablicę BGP EVPN `L3VNI 50900` na `ALPHA-BGW-01`',
          analysis:
            'Objazd o niskim sygnale (+4 min MTTR): routing poprawnie kieruje pakiety na `FW-ALPHA-HA`, gdzie sama zapora odrzuca nowe `SYN` z powodu przepełnienia tablicy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms372-h1',
          label: 'To nie jest awaria VXLAN/EVPN: tablica sesji `FW-ALPHA-HA` osiągnęła 99.9% pojemności (`262,140 / 262,144`, `flow_session_table_full`) z powodu niezamykanych gniazd telemetrii, odrzucając nowe pakiety `SYN`.',
          feedback:
            'Potwierdzone: `FW-ALPHA-HA` wykazuje `99.9%` zajętości sesji i `94,120` odrzuceń `flow_session_table_full`, podczas gdy porty NX-OS mają zero błędów.'
        },
        {
          id: 'ms372-h2',
          label: 'CoPP na `ALPHA-SPINE-01` limituje sprzętowo pakiety `TCP SYN`.',
          feedback:
            'Obalone: CoPP chroni tylko płaszczyznę sterowania CPU przełącznika, a ruch wewnątrz VRF działa bez strat.'
        },
        {
          id: 'ms372-h3',
          label: 'Przełączenie HA na `FW-ALPHA-HA` zerwało synchronizację `HA2`.',
          feedback:
            'Obalone: nawiązane sesje działają dalej, a licznik globalny wprost wskazuje `flow_session_table_full`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms372-a1',
            label: 'Wyczyść na `FW-ALPHA-HA` wyłącznie przeterminowane sesje kolektora telemetrii (z wąskim filtrem IP/portu), skróć timeout sesji (`60s`) na regule telemetrii, wdróż z zespołem aplikacji ponowne użycie/zamykanie gniazd i zweryfikuj wymiarowanie `FW-ALPHA-HA`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa międzywarstwowa: natychmiast odzyskuje miejsce w tablicy sesji `FW-ALPHA-HA` bez przerywania aktywnych sesji ERP/DB.'
          },
          {
            id: 'ms372-a2',
            label: 'Omiń `FW-ALPHA-HA`, wykonując bezpośredni leak `10.111.0.0/24` do `TENANT-SHARED` na `ALPHA-LEAF-101`.',
            feedback:
              'Narusza wymaganie i politykę bezpieczeństwa: usuwa wymaganą inspekcję stateful między `TENANT-ERP` a `TENANT-SHARED`.'
          },
          {
            id: 'ms372-a3',
            label: 'Zrestartuj aktywny węzeł `FW-ALPHA-HA` w czasie pracy produkcji.',
            feedback:
              'Destrukcyjne: zerwie wszystkie 262 tys. aktywnych sesji (lub przełączy tę samą przepełnioną tablicę na peer), nie usuwając źródła wycieku.'
          }
        ],
        preconditions: [
          'Zawęź `clear session` wyłącznie do IP/portu kolektora telemetrii, aby nie rozłączyć żywych sesji ERP HTTPS/SQL.',
          'Monitoruj CPU i kolejkę synchronizacji `HA2` podczas czyszczenia.'
        ],
        riskWarning:
          'Nigdy nie uruchamiaj niefiltrowanego `clear session all` na produkcji; usuwaj wyłącznie sesje problemowego kolektora.',
        preventionSummary:
          'Ustaw alerty na `75%` zajętości tablicy sesji zapór (`FW-ALPHA-HA`/`FW-BETA-HA`) oraz wymuszaj pulę połączeń i krótkie timeouty dla intensywnej telemetrii.'
      }
    }
  });

  // 373. Cross-Layer (NOT Network): Stale SCSI-3 persistent reservation / storage snapshot lock freezes DR-GAMMA datastore mount
  addSim({
    id: 'ms-sim-373',
    en: {
      title: 'DR-GAMMA VMware Datastore Mount Freezes During Failover Drill With Storage Blaming DCI Packet Loss',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'During a `DR-GAMMA` storage failover drill, ESXi hosts (`GAMMA-ESX-01`, `10.110.0.85`) fail to mount the replicated iSCSI/NFS ERP datastore from `GAMMA-SAN-01` (`10.231.0.90`). The storage team escalated a P1 blaming VXLAN/DCI packet drops between `DC-ALPHA` and `DR-GAMMA` replication targets.',
        reportedTopology:
          '`ALPHA-SAN-01` (`10.111.0.90`) -> `ALPHA-BGW-01` <-> `DCI-CARRIER-A` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` -> `GAMMA-SAN-01` (`10.231.0.90`) & `GAMMA-ESX-01` (`10.110.0.85`).',
        initialConstraints:
          'Do not force-format or detach `GAMMA-SAN-01` volumes; verify objectively whether DCI/VXLAN is dropping packets or storage locking is blocking the mount.'
      },
      stage2Probes: [
        {
          id: 'ms373-p1',
          label: 'Verify jumbo `df-bit` network path (`ALPHA-SAN-01` <-> `GAMMA-SAN-01`) AND inspect `GAMMA-ESX-01` / `GAMMA-SAN-01` SCSI/snapshot lock logs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'GAMMA-LEAF-301# ping vrf TENANT-ERP 10.111.0.90 source 10.231.0.90 packet-size 8972 df-bit count 50\nGAMMA-ESX-01# esxcli storage core device list | grep -A5 naa.600a0980\nGAMMA-SAN-01> lun show -fields state,reservation,snapshot-lock',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GAMMA-LEAF-301# ping vrf TENANT-ERP 10.111.0.90 source 10.231.0.90 packet-size 8972 df-bit count 50\n' +
            '50 packets transmitted, 50 packets received, 0.00% packet loss, avg RTT = 2.9 ms\n' +
            'GAMMA-ESX-01# tail -n 3 /var/log/vmkernel.log\n' +
            'vmkernel: ScsiDeviceIO: Cmd(0x45a) 0x1a to dev naa.600a0980... failed: H:0x0 D:0x18 (RESERVATION CONFLICT)\n' +
            'GAMMA-SAN-01> lun show -fields state,reservation,snapshot-lock\n' +
            '/vol/erp_dr/lun01: online, SCSI-3 PR Key=0xalpha01 (held by stale DR test snapshot lock / RO replica flag!)',
          analysis:
            'High-signal isolation (+2 min MTTR): The DCI and `FAB-GAMMA` EVPN network pass `8972B` (`9000B` IP) `df-bit` frames at `0.00%` loss and `2.9 ms` RTT. Root cause is NOT network: `vmkernel.log` reports `D:0x18 (RESERVATION CONFLICT)` because `GAMMA-SAN-01` still holds a stale SCSI-3 Persistent Reservation / read-only snapshot lock (`Key=0xalpha01`) from a previous DR drill, preventing `GAMMA-ESX-01` from mounting the LUN read-write.'
        },
        {
          id: 'ms373-p2',
          label: 'Inspect `GAMMA-BGW-01` `Eth1/1` and `GAMMA-LEAF-301` port counters toward `GAMMA-SAN-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-LEAF-301# show interface Ethernet1/15-16 counters errors\nGAMMA-BGW-01# show interface Ethernet1/1 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/15: 0 FCS-Err, 0 OutDiscards | Eth1/16: 0 FCS-Err, 0 OutDiscards\n' +
            'GAMMA-BGW-01 Eth1/1: 0 FCS-Err, 0 OutDiscards',
          analysis:
            'Confirms zero physical/buffer drops on both the local storage leaf ports and DCI uplinks.'
        },
        {
          id: 'ms373-p3',
          label: 'Restart `nve1` (`shutdown` / `no shutdown`) on `GAMMA-LEAF-301`',
          signal: 'low',
          mttrDeltaMin: 8,
          command: 'configure terminal -> interface nve1 -> shutdown',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! Drops all other VMs on GAMMA-LEAF-301 while SCSI-3 RESERVATION CONFLICT remains unchanged',
          analysis:
            'Low-signal detour (+8 min MTTR): Bouncing `nve1` disrupts healthy DR workloads and cannot clear a storage array SCSI-3 PR lock.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms373-h1',
          label: 'Not a network fault: `GAMMA-SAN-01` holds a stale SCSI-3 Persistent Reservation / read-only snapshot lock (`Key=0xalpha01`) from an earlier DR test, triggering `D:0x18 (RESERVATION CONFLICT)` on `GAMMA-ESX-01` while DCI jumbo traffic runs at 0% loss.',
          isCorrect: true,
          feedback:
            'Confirmed: `8972B` `df-bit` pings pass with `0.00%` loss (`2.9 ms` RTT) and zero switch drops, while `vmkernel.log` and `GAMMA-SAN-01` prove `RESERVATION CONFLICT` on `lun01`.'
        },
        {
          id: 'ms373-h2',
          label: 'VXLAN encapsulation across `DCI-CARRIER-A` fragments iSCSI jumbo frames.',
          isCorrect: false,
          feedback:
            'Disproved: `packet-size 8972 df-bit` completed 50/50 probes with `0.00%` loss.'
        },
        {
          id: 'ms373-h3',
          label: '`GAMMA-LEAF-301` dropped `GAMMA-ESX-01` ARP due to `suppress-arp`.',
          isCorrect: false,
          feedback:
            'Disproved: `GAMMA-ESX-01` actively reached `GAMMA-SAN-01` over SCSI/iSCSI and received explicit SCSI target status `D:0x18 (RESERVATION CONFLICT)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms373-a1',
            label: 'Present the `0.00%` loss `df-bit` jumbo proof + `RESERVATION CONFLICT` evidence to Storage Ops to cleanly break/clear the stale SCSI-3 PR key (`0xalpha01`) and transition the `GAMMA-SAN-01` DR snapshot/replica LUN to read-write before rescanning `GAMMA-ESX-01` HBAs.',
            isSafe: true,
            feedback:
              'Approved deterministic cross-layer fix: hands objective evidence to Storage Ops to clear the stale SCSI-3 lock safely without touching healthy NX-OS/DCI infrastructure.'
          },
          {
            id: 'ms373-a2',
            label: 'Lower MTU on `GAMMA-LEAF-301` `Eth1/15-16` to `1500` bytes.',
            isSafe: false,
            feedback:
              'Destructive: breaks iSCSI jumbo frames and worsens storage performance without clearing the SCSI-3 lock.'
          },
          {
            id: 'ms373-a3',
            label: 'Run `esxcli storage core device set --state=off` and re-format `naa.600a0980...` from `GAMMA-ESX-01`.',
            isSafe: false,
            feedback:
              'Violates constraint and causes catastrophic data loss on the replicated DR ERP datastore.'
          }
        ],
        preconditions: [
          'Verify with Storage Ops that replication mirror direction (`ALPHA-SAN-01 -> GAMMA-SAN-01`) is properly quiesced/broken for DR drill mode before promoting `lun01` read-write.',
          'Confirm no active `DC-ALPHA` ESXi host still holds an active production reservation on the same target if stretched.'
        ],
        riskWarning:
          'Clearing a SCSI-3 Persistent Reservation key while replication or another host is still writing can corrupt VMFS metadata; Storage Ops must verify mirror split status first.',
        fixCommands:
          '! Storage Ops remediation on GAMMA-SAN-01 & GAMMA-ESX-01 (Zero network CLI changes needed):\n' +
          'GAMMA-SAN-01> snapmirror quiesce / break -destination-path /vol/erp_dr/lun01\n' +
          'GAMMA-SAN-01> lun reservation clear -path /vol/erp_dr/lun01 -key 0xalpha01\n' +
          'GAMMA-ESX-01# esxcfg-rescan -A',
        rollbackCommands:
          '! Re-establish DR mirror sync after drill completion:\n' +
          'GAMMA-SAN-01> snapmirror resync -destination-path /vol/erp_dr/lun01',
        verificationOutput:
          '# Simulated evidence\n' +
          'GAMMA-ESX-01# esxcli storage vmfs extent list | grep ERP_DR_DS01\n' +
          'ERP_DR_DS01   naa.600a0980...   Mounted (Read-Write, 0 RESERVATION CONFLICT)\n' +
          '! DR-GAMMA ERP VMs power on cleanly with 0 network changes required',
        preventionSummary:
          'Include automated SCSI-3 reservation & snapshot-lock teardown in DR drill post-cleanup runbooks, and pair storage escalations with `8972B df-bit` synthetic verification before altering fabric configs.'
      }
    },
    uk: {
      title: 'Монтування сховища VMware у DR-GAMMA зависає під час навчань DR, а команда сховищ звинувачує втрати пакетів у DCI',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час навчань із перемикання сховища в `DR-GAMMA` хости ESXi (`GAMMA-ESX-01`, `10.110.0.85`) не можуть змонтувати репліковане сховище iSCSI/NFS із `GAMMA-SAN-01` (`10.231.0.90`). Команда сховищ відкрила P1, звинувачуючи втрати пакетів VXLAN/DCI між `DC-ALPHA` та `DR-GAMMA`.',
        reportedTopology:
          '`ALPHA-SAN-01` (`10.111.0.90`) -> `ALPHA-BGW-01` <-> `DCI-CARRIER-A` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` -> `GAMMA-SAN-01` (`10.231.0.90`) & `GAMMA-ESX-01` (`10.110.0.85`).',
        initialConstraints:
          'Не форматуйте й не видаляйте томи `GAMMA-SAN-01`; обʼєктивно перевірте, чи губить DCI/VXLAN пакети, чи монтування блокує сховище.'
      },
      stage2Probes: [
        {
          id: 'ms373-p1',
          label: 'Перевірити jumbo-тракт `df-bit` (`ALPHA-SAN-01` <-> `GAMMA-SAN-01`) та логи SCSI/snapshot lock на `GAMMA-ESX-01` / `GAMMA-SAN-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): DCI і мережа EVPN `FAB-GAMMA` передають `8972B` кадри з `df-bit` із `0.00%` втрат і `2.9 ms` RTT. Причина НЕ в мережі: `vmkernel.log` фіксує `D:0x18 (RESERVATION CONFLICT)`, бо на `GAMMA-SAN-01` лишилося застаріле блокування SCSI-3 Persistent Reservation / snapshot lock (`Key=0xalpha01`) із минулого тесту DR.'
        },
        {
          id: 'ms373-p2',
          label: 'Перевірити лічильники помилок на `GAMMA-BGW-01` `Eth1/1` та портах `GAMMA-LEAF-301` до `GAMMA-SAN-01`',
          analysis:
            'Підтверджує нуль фізичних/буферних дропів на локальних портах сховища та на апінках DCI.'
        },
        {
          id: 'ms373-p3',
          label: 'Перезапустити `interface nve1` (`shutdown` / `no shutdown`) на `GAMMA-LEAF-301`',
          analysis:
            'Малокорисна перевірка (+8 хв MTTR): перезапуск `nve1` перерве інші здорові ВМ і не зніме блокування SCSI-3 PR на масиві.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms373-h1',
          label: 'Це не мережева помилка: `GAMMA-SAN-01` утримує застаріле блокування SCSI-3 Persistent Reservation / знімка (`Key=0xalpha01`) з попереднього тесту DR, спричиняючи `D:0x18 (RESERVATION CONFLICT)` на `GAMMA-ESX-01`, тоді як трафік jumbo через DCI йде без втрат.',
          feedback:
            'Підтверджено: пінг `8972B` з `df-bit` проходить 50/50 із `0.00%` втрат (`2.9 ms`), а `vmkernel.log` і `GAMMA-SAN-01` доводять `RESERVATION CONFLICT` на `lun01`.'
        },
        {
          id: 'ms373-h2',
          label: 'Інкапсуляція VXLAN через `DCI-CARRIER-A` фрагментує jumbo-кадри iSCSI.',
          feedback:
            'Спростовано: перевірка `packet-size 8972 df-bit` пройшла 50/50 із `0.00%` втрат.'
        },
        {
          id: 'ms373-h3',
          label: '`GAMMA-LEAF-301` відкинув ARP від `GAMMA-ESX-01` через `suppress-arp`.',
          feedback:
            'Спростовано: `GAMMA-ESX-01` активно обмінюється SCSI/iSCSI з `GAMMA-SAN-01` і отримує відповідь таргета `D:0x18 (RESERVATION CONFLICT)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms373-a1',
            label: 'Надати команді сховищ докази `0.00%` втрат `df-bit` jumbo та логи `RESERVATION CONFLICT`, щоб вони чисто зняли застарілий ключ SCSI-3 PR (`0xalpha01`) і перевели LUN/знімок `GAMMA-SAN-01` у режим читання-запису перед перескануванням HBA на `GAMMA-ESX-01`.',
            feedback:
              'Затверджене детерміноване міжрівневе виправлення: передає обʼєктивні докази команді сховищ для безпечного зняття блокування SCSI-3 без втручання у справну мережу NX-OS/DCI.'
          },
          {
            id: 'ms373-a2',
            label: 'Знизити MTU на портах `GAMMA-LEAF-301` `Eth1/15-16` до `1500` байтів.',
            feedback:
              'Деструктивно: зламає jumbo-кадри iSCSI й погіршить роботу сховища, не знявши блокування SCSI-3.'
          },
          {
            id: 'ms373-a3',
            label: 'Примусово переформатувати `naa.600a0980...` з `GAMMA-ESX-01`.',
            feedback:
              'Порушує обмеження та спричинить катастрофічну втрату реплікованих даних ERP DR.'
          }
        ],
        preconditions: [
          'Перевірте з командою сховищ, що реплікація (`ALPHA-SAN-01 -> GAMMA-SAN-01`) коректно зупинена/розірвана для режиму навчань DR перед переведенням `lun01` у read-write.',
          'Переконайтеся, що жоден активний хост ESXi у `DC-ALPHA` не тримає робоче резервування на тому ж томі.'
        ],
        riskWarning:
          'Зняття ключа SCSI-3 Persistent Reservation під час активного запису репліки може пошкодити метадані VMFS; команда сховищ має спершу підтвердити статус розщеплення дзеркала.',
        preventionSummary:
          'Додайте автоматичне зняття резервувань SCSI-3 та блокувань знімків до процедур завершення навчань DR і перевіряйте `8972B df-bit` перед зміною конфігів фабрики.'
      }
    },
    pl: {
      title: 'Montowanie datastore VMware w DR-GAMMA zawiesza się podczas ćwiczeń DR, a zespół storage obwinia straty na DCI',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas ćwiczenia przełączenia pamięci masowej w `DR-GAMMA` hosty ESXi (`GAMMA-ESX-01`, `10.110.0.85`) nie mogą zamontować zreplikowanego zasobu iSCSI/NFS z `GAMMA-SAN-01` (`10.231.0.90`). Zespół storage zgłosił incydent P1, obwiniając utratę pakietów VXLAN/DCI między `DC-ALPHA` i `DR-GAMMA`.',
        reportedTopology:
          '`ALPHA-SAN-01` (`10.111.0.90`) -> `ALPHA-BGW-01` <-> `DCI-CARRIER-A` <-> `GAMMA-BGW-01` -> `GAMMA-LEAF-301` -> `GAMMA-SAN-01` (`10.231.0.90`) & `GAMMA-ESX-01` (`10.110.0.85`).',
        initialConstraints:
          'Nie formatuj ani nie odpinaj wolumenów `GAMMA-SAN-01`; zweryfikuj obiektywnie, czy DCI/VXLAN gubi pakiety, czy montowanie blokuje zamek po stronie storage.'
      },
      stage2Probes: [
        {
          id: 'ms373-p1',
          label: 'Zweryfikuj ścieżkę jumbo `df-bit` (`ALPHA-SAN-01` <-> `GAMMA-SAN-01`) oraz logi blokad SCSI/snapshot na `GAMMA-ESX-01` / `GAMMA-SAN-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): DCI i sieć EVPN `FAB-GAMMA` przesyłają ramki `8972B` z `df-bit` z `0.00%` strat i `2.9 ms` RTT. Przyczyna NIE leży w sieci: `vmkernel.log` zgłasza `D:0x18 (RESERVATION CONFLICT)`, bo `GAMMA-SAN-01` wciąż utrzymuje starą rezerwację SCSI-3 Persistent Reservation / blokadę migawki (`Key=0xalpha01`) z poprzedniego testu DR.'
        },
        {
          id: 'ms373-p2',
          label: 'Sprawdź liczniki błędów na `GAMMA-BGW-01` `Eth1/1` oraz portach `GAMMA-LEAF-301` do `GAMMA-SAN-01`',
          analysis:
            'Potwierdza zero fizycznych/buforowych odrzuceń zarówno na lokalnych portach macierzy, jak i na łączach DCI.'
        },
        {
          id: 'ms373-p3',
          label: 'Zrestartuj `interface nve1` (`shutdown` / `no shutdown`) na `GAMMA-LEAF-301`',
          analysis:
            'Objazd o niskim sygnale (+8 min MTTR): restart `nve1` przerwie inne zdrowe VM i nie zdejmie blokady SCSI-3 PR z macierzy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ms373-h1',
          label: 'To nie jest awaria sieciowa: `GAMMA-SAN-01` utrzymuje starą blokadę SCSI-3 Persistent Reservation / migawki (`Key=0xalpha01`) z poprzedniego testu DR, powodując `D:0x18 (RESERVATION CONFLICT)` na `GAMMA-ESX-01`, podczas gdy ruch jumbo DCI ma 0% strat.',
          feedback:
            'Potwierdzone: ping `8972B` z `df-bit` przechodzi w 50/50 próbach (`0.00%` strat, `2.9 ms` RTT), a `vmkernel.log` i `GAMMA-SAN-01` dowodzą `RESERVATION CONFLICT` na `lun01`.'
        },
        {
          id: 'ms373-h2',
          label: 'Enkapsulacja VXLAN przez `DCI-CARRIER-A` fragmentuje ramki jumbo iSCSI.',
          feedback:
            'Obalone: test `packet-size 8972 df-bit` ukończył się wynikiem 50/50 z `0.00%` strat.'
        },
        {
          id: 'ms373-h3',
          label: '`GAMMA-LEAF-301` odrzucił ARP z `GAMMA-ESX-01` przez `suppress-arp`.',
          feedback:
            'Obalone: `GAMMA-ESX-01` aktywnie wymienia komunikaty SCSI/iSCSI z `GAMMA-SAN-01` i odbiera status `D:0x18 (RESERVATION CONFLICT)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ms373-a1',
            label: 'Przekaż zespołowi Storage dowody `0.00%` strat jumbo `df-bit` oraz logi `RESERVATION CONFLICT`, aby bezpiecznie usunęli stary klucz SCSI-3 PR (`0xalpha01`) i przełączyli LUN/migawkę na `GAMMA-SAN-01` w tryb zapisu przed ponownym skanowaniem HBA na `GAMMA-ESX-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa międzywarstwowa: dostarcza zespołowi Storage obiektywny dowód do bezpiecznego zdjęcia blokady SCSI-3 bez ingerencji w zdrową sieć NX-OS/DCI.'
          },
          {
            id: 'ms373-a2',
            label: 'Obniż MTU na portach `GAMMA-LEAF-301` `Eth1/15-16` do `1500` bajtów.',
            feedback:
              'Destrukcyjne: zepsuje ramki jumbo iSCSI i pogorszy wydajność macierzy, nie zdejmując blokady SCSI-3.'
          },
          {
            id: 'ms373-a3',
            label: 'Sformatuj siłowo wolumen `naa.600a0980...` z poziomu `GAMMA-ESX-01`.',
            feedback:
              'Narusza ograniczenie i prowadzi do katastrofalnej utraty zreplikowanych danych ERP DR.'
          }
        ],
        preconditions: [
          'Potwierdź z zespołem Storage, że replikacja (`ALPHA-SAN-01 -> GAMMA-SAN-01`) została poprawnie wstrzymana/rozłączona dla trybu ćwiczeń DR przed przełączeniem `lun01` w read-write.',
          'Upewnij się, że żaden aktywny host ESXi w `DC-ALPHA` nie utrzymuje produkcyjnej rezerwacji na tym samym wolumenie.'
        ],
        riskWarning:
          'Usunięcie klucza SCSI-3 Persistent Reservation podczas trwającego zapisu repliki może uszkodzić metadane VMFS; zespół Storage musi najpierw potwierdzić stan rozdzielenia lustra.',
        preventionSummary:
          'Dodaj automatyczne czyszczenie rezerwacji SCSI-3 i blokad migawek do procedur zamykania ćwiczeń DR oraz weryfikuj `8972B df-bit` przed zmianami konfiguracji fabric.'
      }
    }
  });
})();
