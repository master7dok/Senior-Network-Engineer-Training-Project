/**
 * Batch 5D.2A Cisco Nexus NX-OS 4-Stage Troubleshooting Scenarios (Scenarios 259–293)
 * 35 distinct, realistic NX-OS & data-center incidents with EN + UK + PL overlays:
 *   259–270: vPC incidents (12)
 *   271–276: LACP & L2 incidents (6)
 *   277–281: Physical & Optics incidents (5)
 *   282–286: Routing & Forwarding incidents (5)
 *   287–290: Maintenance & Availability incidents (4)
 *   291–293: Cross-Layer incidents (3)
 *
 * Strictly synthetic RFC 1918 / RFC 5737 documentation IPv4 ranges; 100% offline-compatible.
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
      vendorDomain: 'Cisco Nexus NX-OS',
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

  // 259. vPC peer maintenance outage (GIR maintenance left active before peer reload)
  addSim({
    id: 'nexus-sim-259',
    topicRef: 'cisco/nx5d2a-vpc-maintenance-tshoot',
    en: {
      title: 'Half of Dual-Homed Server NICs Lose Connectivity Immediately After Peer Maintenance Reload',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After an operator reloaded `N9K-LEAF-B` for an optical swap, 40 dual-homed VMware hosts lost network connectivity on all vPC VLANs even though `N9K-LEAF-A` was supposed to have finished maintenance 30 minutes earlier.',
        reportedTopology:
          '`N9K-LEAF-A` (vPC Primary) + `N9K-LEAF-B` (vPC Secondary) <-> `Po1` Peer-Link -> `Po10–Po49` dual-homed ESXi hosts.',
        initialConstraints:
          'Do not bounce active host-facing ports blindly on `N9K-LEAF-B` once it boots; confirm operational vPC state on `N9K-LEAF-A` before restoring traffic.'
      },
      stage2Probes: [
        {
          id: 'nx259-p1',
          label: 'Inspect maintenance mode, `show vpc brief`, and port-channel states on `N9K-LEAF-A`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show system mode\nshow vpc brief\nshow port-channel summary | include Po1|Po10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-A# show system mode\n' +
            'System Mode: Maintenance\n' +
            'N9K-LEAF-A# show vpc brief\n' +
            'vPC domain id                     : 10\n' +
            'Peer status                       : peer link is down\n' +
            'vPC keep-alive status             : peer is not reachable through peer-keepalive\n' +
            'Configuration consistency status  : success\n' +
            'vPC role                          : primary\n' +
            'Po1   down*  --   down    -       Peer-link\n' +
            'Po10  down*  --   down    -       -        100,110',
          analysis:
            'High-signal isolation (+2 min MTTR): `N9K-LEAF-A` is still in `System Mode: Maintenance` (GIR), keeping its peer-link `Po1` and all vPC legs isolated/shut down. Reloading `N9K-LEAF-B` left zero active paths.'
        },
        {
          id: 'nx259-p2',
          label: 'Check running configuration of `system mode maintenance` and GIR profile on `N9K-LEAF-A`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config | include maintenance\nshow snapshots compare pre-maint post-maint',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-A# show running-config | include maintenance\n' +
            'system mode maintenance\n' +
            'system mode maintenance shutdown\n' +
            'N9K-LEAF-A# show system mode maintenance status\n' +
            'Current state: Maintenance mode active (entered 01:12 UTC; never exited)',
          analysis:
            'Confirms the previous change window placed `N9K-LEAF-A` into GIR maintenance mode and never executed `no system mode maintenance` before starting work on `N9K-LEAF-B`.'
        },
        {
          id: 'nx259-p3',
          label: 'Run `show interface transceiver details` on `N9K-LEAF-B` uplinks while it finishes booting',
          signal: 'low',
          mttrDeltaMin: 6,
          command: 'show interface Ethernet1/49-50 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-B# show interface Ethernet1/49-50 transceiver details\n' +
            'Ethernet1/49: SFP is not available (system booting)',
          analysis:
            'Low-signal detour (+6 min MTTR): The outage affects traffic during `N9K-LEAF-B` reload because `N9K-LEAF-A` failed to carry load. Verify why `N9K-LEAF-A` is down first.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx259-h1',
          label: '`N9K-LEAF-A` was left in `system mode maintenance` (GIR) after its window, so all its vPC/uplink interfaces remained isolated when `N9K-LEAF-B` was reloaded.',
          isCorrect: true,
          feedback:
            'Confirmed by `show system mode` (`Maintenance`) and `show vpc brief` showing `Po1` and `Po10` down on `N9K-LEAF-A`.'
        },
        {
          id: 'nx259-h2',
          label: 'vPC Type-1 consistency mismatch between `N9K-LEAF-A` and `N9K-LEAF-B` suspended `Po10` on both peers simultaneously.',
          isCorrect: false,
          feedback:
            'Disproved: Type-1 inconsistency suspends vPC legs on the secondary only, and `N9K-LEAF-A` is explicitly in `System Mode: Maintenance`.'
        },
        {
          id: 'nx259-h3',
          label: 'ESXi hosts failed LACP negotiation because `lacp rate fast` was missing on `Po10–Po49`.',
          isCorrect: false,
          feedback:
            'Disproved: `Po10` and `Po1` are both `down*` locally because GIR maintenance isolated `N9K-LEAF-A`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx259-a1',
            label: 'Force `no vpc role preempt` reload on `N9K-LEAF-A` to clear stale state without inspecting GIR.',
            isSafe: false,
            feedback:
              'Unsafe and unnecessary: reloading `N9K-LEAF-A` extends total rack outage and risks booting back into saved maintenance config if `copy run start` was executed.'
          },
          {
            id: 'nx259-a2',
            label: 'Verify `N9K-LEAF-A` hardware/optics health first, exit GIR via `no system mode maintenance`, verify BGP/OSPF/vPC convergence, and confirm `N9K-LEAF-B` rejoins cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores `N9K-LEAF-A` cleanly from GIR maintenance, un-isolating uplinks and vPCs in controlled order.'
          },
          {
            id: 'nx259-a3',
            label: 'Delete `vpc domain 10` on `N9K-LEAF-A` so host ports operate as standalone non-vPC links.',
            isSafe: false,
            feedback:
              'Destructive: breaks dual-homed LACP system-IDs across the entire rack and creates severe outages when `N9K-LEAF-B` returns.'
          }
        ],
        preconditions: [
          'Verify `N9K-LEAF-A` hardware work from the earlier window is physically complete and no loopback plugs remain.',
          'Check `show system mode` and `show running-config` on `N9K-LEAF-A` so exiting maintenance does not re-introduce an incomplete change.'
        ],
        riskWarning:
          'Exiting `system mode maintenance` brings up BGP, OSPF, and vPC ports simultaneously; ensure northbound routing converges before host traffic shifts.',
        fixCommands:
          'configure terminal\n' +
          ' no system mode maintenance\n' +
          'end\n' +
          'copy running-config startup-config',
        rollbackCommands:
          'configure terminal\n' +
          ' system mode maintenance\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-A# show system mode\n' +
          'System Mode: Normal\n' +
          'N9K-LEAF-A# show vpc brief\n' +
          'Peer status                       : peer adjacency formed ok\n' +
          'vPC keep-alive status             : peer is alive\n' +
          'Po1   up     --   up      -       Peer-link\n' +
          'Po10  up     --   up      -       100,110',
        preventionSummary:
          'Enforce a mandatory pre-flight vPC peer health gate (`show system mode`, `show vpc`, `show port-channel summary`) in maintenance runbooks before reloading the second peer.'
      }
    },
    uk: {
      title: 'Половина серверних NIC з подвійним підключенням втрачає звʼязок одразу після перезавантаження сусіда vPC',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після перезавантаження `N9K-LEAF-B` для заміни оптики 40 хостів VMware з подвійним підключенням втратили мережевий звʼязок у всіх VLAN vPC, хоча роботи на `N9K-LEAF-A` мали завершитися 30 хвилин тому.',
        reportedTopology:
          '`N9K-LEAF-A` (vPC Primary) + `N9K-LEAF-B` (vPC Secondary) <-> `Po1` Peer-Link -> `Po10–Po49` хости ESXi з подвійним підключенням.',
        initialConstraints:
          'Не перезапускайте наосліп активні порти до хостів на `N9K-LEAF-B` після завантаження; спочатку перевірте операційний стан vPC на `N9K-LEAF-A`.'
      },
      stage2Probes: [
        {
          id: 'nx259-p1',
          label: 'Перевірити режим обслуговування, `show vpc brief` і стан port-channel на `N9K-LEAF-A`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `N9K-LEAF-A` досі перебуває в `System Mode: Maintenance` (GIR), утримуючи peer-link `Po1` та всі порти vPC ізольованими/вимкненими. Перезавантаження `N9K-LEAF-B` не залишило жодного активного шляху.'
        },
        {
          id: 'nx259-p2',
          label: 'Перевірити робочу конфігурацію `system mode maintenance` та профіль GIR на `N9K-LEAF-A`',
          analysis:
            'Підтверджує, що попереднє вікно змін перевело `N9K-LEAF-A` у режим обслуговування GIR, і команду `no system mode maintenance` не виконали перед початком робіт на `N9K-LEAF-B`.'
        },
        {
          id: 'nx259-p3',
          label: 'Виконати `show interface transceiver details` на аплінках `N9K-LEAF-B` під час завантаження',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): збій трафіку стався під час перезавантаження `N9K-LEAF-B`, бо `N9K-LEAF-A` не взяв навантаження. Спершу перевірте, чому недоступний `N9K-LEAF-A`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx259-h1',
          label: '`N9K-LEAF-A` залишився в `system mode maintenance` (GIR) після свого вікна робіт, тому всі його порти vPC і аплінки залишалися ізольованими під час перезавантаження `N9K-LEAF-B`.',
          feedback:
            'Підтверджено виводом `show system mode` (`Maintenance`) і `show vpc brief`, де `Po1` та `Po10` у стані down на `N9K-LEAF-A`.'
        },
        {
          id: 'nx259-h2',
          label: 'Невідповідність Type-1 між `N9K-LEAF-A` і `N9K-LEAF-B` одночасно призупинила `Po10` на обох сусідах.',
          feedback:
            'Спростовано: невідповідність Type-1 призупиняє порти vPC лише на secondary, а `N9K-LEAF-A` явно перебуває в `System Mode: Maintenance`.'
        },
        {
          id: 'nx259-h3',
          label: 'Хости ESXi не узгодили LACP через відсутність `lacp rate fast` на `Po10–Po49`.',
          feedback:
            'Спростовано: `Po10` і `Po1` локально перебувають у стані `down*`, оскільки режим GIR ізолював `N9K-LEAF-A`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx259-a1',
            label: 'Примусово перезавантажити `N9K-LEAF-A` з `no vpc role preempt`, щоб очистити стан без перевірки GIR.',
            feedback:
              'Небезпечно й недоцільно: перезавантаження `N9K-LEAF-A` подовжить повний простій стійки і може завантажити збережену конфігурацію maintenance.'
          },
          {
            id: 'nx259-a2',
            label: 'Спершу перевірити справність апаратури й оптики `N9K-LEAF-A`, вийти з GIR командою `no system mode maintenance`, перевірити збіжність BGP/OSPF/vPC і повернення `N9K-LEAF-B`.',
            feedback:
              'Затверджене детерміноване виправлення: коректно виводить `N9K-LEAF-A` із режиму обслуговування GIR та контрольовано відновлює аплінки й vPC.'
          },
          {
            id: 'nx259-a3',
            label: 'Видалити `vpc domain 10` на `N9K-LEAF-A`, щоб порти хостів працювали як окремі non-vPC лінки.',
            feedback:
              'Руйнівна дія: ламає системні ID LACP у всій стійці та спричинить серйозні збої після повернення `N9K-LEAF-B`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що апаратні роботи на `N9K-LEAF-A` з попереднього вікна повністю завершено і немає заглушок loopback.',
          'Перевірте `show system mode` та `show running-config` на `N9K-LEAF-A`, щоб вихід із maintenance не активував незавершені зміни.'
        ],
        riskWarning:
          'Вихід із `system mode maintenance` одночасно піднімає порти BGP, OSPF і vPC; переконайтеся у збіжності маршрутизації до повернення трафіку хостів.',
        preventionSummary:
          'Додайте обовʼязкову передперемикальну перевірку стану сусіда vPC (`show system mode`, `show vpc`, `show port-channel summary`) у регламенти робіт перед перезавантаженням другого комутатора.'
      }
    },
    pl: {
      title: 'Połowa kart sieciowych serwerów dual-homed traci łączność natychmiast po restarcie partnera vPC',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po restarcie `N9K-LEAF-B` w celu wymiany optyki 40 hostów VMware dual-homed straciło łączność we wszystkich sieciach VLAN vPC, mimo że prace na `N9K-LEAF-A` miały zakończyć się 30 minut wcześniej.',
        reportedTopology:
          '`N9K-LEAF-A` (vPC Primary) + `N9K-LEAF-B` (vPC Secondary) <-> `Po1` Peer-Link -> `Po10–Po49` hosty ESXi dual-homed.',
        initialConstraints:
          'Nie restartuj na ślepo portów serwerowych na `N9K-LEAF-B` po jego uruchomieniu; najpierw zweryfikuj operacyjny stan vPC na `N9K-LEAF-A`.'
      },
      stage2Probes: [
        {
          id: 'nx259-p1',
          label: 'Sprawdź tryb konserwacji, `show vpc brief` i stany port-channel na `N9K-LEAF-A`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `N9K-LEAF-A` nadal działa w `System Mode: Maintenance` (GIR), utrzymując peer-link `Po1` i wszystkie porty vPC wyizolowane/wyłączone. Restart `N9K-LEAF-B` pozostawił zero aktywnych ścieżek.'
        },
        {
          id: 'nx259-p2',
          label: 'Sprawdź bieżącą konfigurację `system mode maintenance` oraz profil GIR na `N9K-LEAF-A`',
          analysis:
            'Potwierdza, że poprzednie okno zmian wprowadziło `N9K-LEAF-A` w tryb konserwacji GIR i nigdy nie wykonano `no system mode maintenance` przed pracami na `N9K-LEAF-B`.'
        },
        {
          id: 'nx259-p3',
          label: 'Wykonaj `show interface transceiver details` na uplinkach `N9K-LEAF-B` w trakcie uruchamiania',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): awaria wystąpiła podczas restartu `N9K-LEAF-B`, ponieważ `N9K-LEAF-A` nie przejął ruchu. Najpierw sprawdź powód niedostępności `N9K-LEAF-A`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx259-h1',
          label: '`N9K-LEAF-A` pozostał w trybie `system mode maintenance` (GIR) po swoim oknie prac, więc wszystkie jego porty vPC i uplinki były odizolowane podczas restartu `N9K-LEAF-B`.',
          feedback:
            'Potwierdzone przez `show system mode` (`Maintenance`) i `show vpc brief`, gdzie `Po1` oraz `Po10` są w stanie down na `N9K-LEAF-A`.'
        },
        {
          id: 'nx259-h2',
          label: 'Niezgodność spójności Type-1 między `N9K-LEAF-A` a `N9K-LEAF-B` zawiesiła `Po10` na obu przełącznikach naraz.',
          feedback:
            'Obalone: niezgodność Type-1 zawiesza porty vPC tylko na przełączniku secondary, a `N9K-LEAF-A` jest jawnie w `System Mode: Maintenance`.'
        },
        {
          id: 'nx259-h3',
          label: 'Hosty ESXi nie wynegocjowały LACP z powodu braku `lacp rate fast` na `Po10–Po49`.',
          feedback:
            'Obalone: `Po10` i `Po1` są lokalnie w stanie `down*`, ponieważ tryb GIR wyizolował `N9K-LEAF-A`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx259-a1',
            label: 'Wymuś restart `N9K-LEAF-A` z `no vpc role preempt`, aby wyczyścić stan bez sprawdzania GIR.',
            feedback:
              'Niebezpieczne i zbędne: restart `N9K-LEAF-A` wydłuży pełną awarię szafy i może przywrócić zapisaną konfigurację trybu konserwacji.'
          },
          {
            id: 'nx259-a2',
            label: 'Zweryfikuj najpierw sprawność sprzętu i optyki `N9K-LEAF-A`, wyjdź z GIR przez `no system mode maintenance`, sprawdź zbieżność BGP/OSPF/vPC i powrót `N9K-LEAF-B`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: bezpiecznie wyprowadza `N9K-LEAF-A` z trybu konserwacji GIR i przywraca uplinki oraz vPC.'
          },
          {
            id: 'nx259-a3',
            label: 'Usuń `vpc domain 10` na `N9K-LEAF-A`, aby porty hostów działały jako samodzielne łącza non-vPC.',
            feedback:
              'Destrukcyjne: psuje identyfikatory systemowe LACP w całej szafie i spowoduje poważne kolizje po powrocie `N9K-LEAF-B`.'
          }
        ],
        preconditions: [
          'Potwierdź, że prace sprzętowe na `N9K-LEAF-A` z poprzedniego okna zostały zakończone i nie pozostały pętle testowe.',
          'Sprawdź `show system mode` i `show running-config` na `N9K-LEAF-A`, aby wyjście z trybu maintenance nie aktywowało nieukończonych zmian.'
        ],
        riskWarning:
          'Wyjście z `system mode maintenance` podnosi jednocześnie porty BGP, OSPF i vPC; upewnij się co do zbieżności routingu przed przejęciem ruchu hostów.',
        preventionSummary:
          'Wprowadź obowiązkową kontrolę zdrowia partnera vPC (`show system mode`, `show vpc`, `show port-channel summary`) w procedurach zmian przed restartem drugiego przełącznika.'
      }
    }
  });

  // 260. vPC Type-2 allowed-VLAN blackhole on peer-link
  addSim({
    id: 'nexus-sim-260',
    topicRef: 'cisco/nx5d2a-vpc-type1-vs-type2',
    en: {
      title: 'East-West Traffic for Newly Provisioned VLAN 240 Drops Silently Between Leaf Switches',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After provisioning VLAN 240 across a vPC leaf pair for a new Kubernetes worker pool, half of pod-to-pod flows time out even though all vPC port-channels show `up` and ARP resolves intermittently.',
        reportedTopology:
          '`K8S-NODE-01` (hashed to `N9K-1`) <-> `N9K-1` / `N9K-2` (`Po1` Peer-Link, `vpc domain 20`) <-> `K8S-NODE-02` (hashed to `N9K-2`) / `Orphan-Tool-01` (on `N9K-1`).',
        initialConstraints:
          'Do not bounce server-facing port-channels `Po21–Po24` during active workloads; fix VLAN consistency cleanly without dropping existing VLANs.'
      },
      stage2Probes: [
        {
          id: 'nx260-p1',
          label: 'Run `show vpc consistency-parameters global` and `show vpc consistency-parameters vlans`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc consistency-parameters vlans | include 240|Allowed|Name\nshow interface Po1 switchport | include Trunking VLANs',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-2# show vpc consistency-parameters vlans | include 240|Allowed|Name\n' +
            'Allowed VLANs     -        100-239,240        100-239\n' +
            'N9K-2# show interface Po1 switchport | include Trunking VLANs\n' +
            'Trunking VLANs Allowed: 100-239',
          analysis:
            'High-signal isolation (+2 min MTTR): Type-2 allowed-VLAN check flagged VLAN 240 on `Po1` (`N9K-2` peer-link allows only `100-239`). Type-2 mismatches do NOT suspend vPC member ports, so frames traversing the peer-link on VLAN 240 are silently dropped.'
        },
        {
          id: 'nx260-p2',
          label: 'Check syslog for Type-2 vPC inconsistency messages and verify `vlan 240` active state on both peers',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show logging logfile | include VPC-2|VLAN|240\nshow vlan id 240',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%VPC-4-VPC_TYPE2_INCONSISTENCY: Type-2 inconsistency for Allowed VLANs on Peer-Link Po1 (local 100-239, peer 100-240)\n' +
            '240  K8S_POD_NET  active  Po21, Po22',
          analysis:
            'Confirms VLAN 240 exists locally on `N9K-2` and is active on `Po21–Po22`, but `Po1` peer-link missed `switchport trunk allowed vlan add 240`.'
        },
        {
          id: 'nx260-p3',
          label: 'Inspect `show ip bgp summary` on the spine layer',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip bgp summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.254.0.1  4  65100  9124  9118  0  0  14d02h  24',
          analysis:
            'Low-signal detour (+5 min MTTR): The symptom is intra-VLAN L2 East-West failure on VLAN 240, not L3 spine BGP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx260-h1',
          label: 'Kubernetes nodes use mismatched MTU `9000` vs `1500` on `Po21`, triggering vPC Type-1 suspension.',
          isCorrect: false,
          feedback:
            'Disproved: `Po21` and `Po22` are `up` and forwarding; Type-1 MTU mismatch would have suspended the port-channel.'
        },
        {
          id: 'nx260-h2',
          label: 'VLAN 240 was omitted from `switchport trunk allowed vlan` on `N9K-2` peer-link `Po1`, causing a Type-2 allowed-VLAN blackhole for traffic crossing the peer-link.',
          isCorrect: true,
          feedback:
            'Exact match: `show vpc consistency-parameters vlans` and `show interface Po1 switchport` prove VLAN 240 is missing from `Po1` on `N9K-2`.'
        },
        {
          id: 'nx260-h3',
          label: 'Spanning Tree blocked VLAN 240 on `N9K-2` due to `bridge assurance` mismatch.',
          isCorrect: false,
          feedback:
            'Disproved: `Po1` does not even carry VLAN 240 in its allowed trunk list on `N9K-2`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx260-a1',
            label: 'Overwrite `Po1` with `switchport trunk allowed vlan 240` on `N9K-2` immediately.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: omitting the `add` keyword replaces `100-239` with only `240`, blackholing every existing production VLAN across the peer-link!'
          },
          {
            id: 'nx260-a2',
            label: 'Shut down `Po21` on `N9K-2` permanently so all Kubernetes traffic hashes only via `N9K-1`.',
            isSafe: false,
            feedback:
              'Incomplete workaround: eliminates rack redundancy and fails to repair peer-link VLAN consistency.'
          },
          {
            id: 'nx260-a3',
            label: 'Run `switchport trunk allowed vlan add 240` on `N9K-2` `interface port-channel 1`, then verify `show vpc consistency-parameters vlans` reports match.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: uses the non-disruptive `add` keyword to restore VLAN 240 across the peer-link without interrupting VLANs `100-239`.'
          }
        ],
        preconditions: [
          'Verify `vlan 240` is created and `active` in both `N9K-1` and `N9K-2` VLAN databases.',
          'Confirm member ports `Eth1/49-50` inherit `Po1` trunk settings without per-member overrides.'
        ],
        riskWarning:
          'Never omit `add` when updating `switchport trunk allowed vlan` on a live vPC peer-link; replacing the VLAN list triggers an immediate multi-VLAN outage.',
        fixCommands:
          'configure terminal\n' +
          ' interface port-channel1\n' +
          '  switchport trunk allowed vlan add 240\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface port-channel1\n' +
          '  switchport trunk allowed vlan remove 240\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-2# show vpc consistency-parameters vlans | include 240|Allowed\n' +
          'Allowed VLANs     -        100-240            100-240\n' +
          'N9K-2# show spanning-tree vlan 240 | include Po1\n' +
          'Po1              Desg FWD 1         128.4096 P2p Network',
        preventionSummary:
          'Manage peer-link VLAN pruning via Ansible/NDFC templates (`add` diffs or `allowed vlan` automation) and alert on `%VPC-4-VPC_TYPE2_INCONSISTENCY`.'
      }
    },
    uk: {
      title: 'Трафік East-West для нової VLAN 240 мовчки губиться між комутаторами leaf',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після додавання VLAN 240 на пару vPC leaf для нового пулу Kubernetes половина потоків pod-to-pod завершується тайм-аутом, хоча всі port-channel vPC у стані `up` і ARP періодично розвʼязується.',
        reportedTopology:
          '`K8S-NODE-01` (хешується на `N9K-1`) <-> `N9K-1` / `N9K-2` (`Po1` Peer-Link, `vpc domain 20`) <-> `K8S-NODE-02` (хешується на `N9K-2`) / `Orphan-Tool-01` (на `N9K-1`).',
        initialConstraints:
          'Не перезапускайте серверні port-channel `Po21–Po24` під навантаженням; виправте узгодженість VLAN без впливу на чинні VLAN.'
      },
      stage2Probes: [
        {
          id: 'nx260-p1',
          label: 'Виконати `show vpc consistency-parameters global` та `show vpc consistency-parameters vlans`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): перевірка Type-2 для дозволених VLAN виявила відсутність VLAN 240 на `Po1` (`N9K-2` peer-link пропускає лише `100-239`). Невідповідність Type-2 НЕ призупиняє порти vPC, тому кадри VLAN 240 через peer-link мовчки відкидаються.'
        },
        {
          id: 'nx260-p2',
          label: 'Перевірити syslog на повідомлення Type-2 vPC та активний стан `vlan 240` на обох вузлах',
          analysis:
            'Підтверджує, що VLAN 240 створена локально на `N9K-2` і активна на `Po21–Po22`, але на `Po1` peer-link пропущено `switchport trunk allowed vlan add 240`.'
        },
        {
          id: 'nx260-p3',
          label: 'Перевірити `show ip bgp summary` на рівні spine',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): збій стосується L2-трафіку East-West усередині VLAN 240, а не L3 BGP на spine.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx260-h1',
          label: 'Вузли Kubernetes мають розбіжність MTU `9000` проти `1500` на `Po21`, що спричинило призупинення vPC Type-1.',
          feedback:
            'Спростовано: `Po21` і `Po22` перебувають у стані `up` і передають трафік; невідповідність Type-1 призупинила б port-channel.'
        },
        {
          id: 'nx260-h2',
          label: 'VLAN 240 не додали до `switchport trunk allowed vlan` на peer-link `Po1` комутатора `N9K-2`, що створило Type-2 blackhole для трафіку через peer-link.',
          feedback:
            'Точний збіг: `show vpc consistency-parameters vlans` і `show interface Po1 switchport` доводять відсутність VLAN 240 на `Po1` у `N9K-2`.'
        },
        {
          id: 'nx260-h3',
          label: 'Spanning Tree заблокував VLAN 240 на `N9K-2` через помилку `bridge assurance`.',
          feedback:
            'Спростовано: `Po1` на `N9K-2` взагалі не має VLAN 240 у списку дозволених VLAN транка.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx260-a1',
            label: 'Негайно перезаписати `Po1` командою `switchport trunk allowed vlan 240` на `N9K-2`.',
            feedback:
              'Катастрофічна помилка: без ключового слова `add` список `100-239` замінюється лише на `240`, що обриває всі робочі VLAN через peer-link!'
          },
          {
            id: 'nx260-a2',
            label: 'Назавжди вимкнути `Po21` на `N9K-2`, щоб весь трафік Kubernetes ішов лише через `N9K-1`.',
            feedback:
              'Неповноцінний обхід: прибирає резервування стійки й не усуває розбіжність VLAN на peer-link.'
          },
          {
            id: 'nx260-a3',
            label: 'Виконати `switchport trunk allowed vlan add 240` на `N9K-2` `interface port-channel 1`, після чого перевірити збіг у `show vpc consistency-parameters vlans`.',
            feedback:
              'Затверджене детерміноване виправлення: використовує безпечне `add` для відновлення VLAN 240 на peer-link без переривання VLAN `100-239`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `vlan 240` створена і в стані `active` у базах VLAN обох комутаторів `N9K-1` і `N9K-2`.',
          'Перевірте, що фізичні порти `Eth1/49-50` успадковують параметри транка `Po1` без локальних перевизначень.'
        ],
        riskWarning:
          'Ніколи не пропускайте `add` під час зміни `switchport trunk allowed vlan` на робочому vPC peer-link; заміна списку спричинить миттєвий збій усіх VLAN.',
        preventionSummary:
          'Керуйте списками VLAN на peer-link через шаблони автоматизації Ansible/NDFC і налаштуйте алерти на `%VPC-4-VPC_TYPE2_INCONSISTENCY`.'
      }
    },
    pl: {
      title: 'Ruch East-West dla nowo dodanej sieci VLAN 240 ginie po cichu między przełącznikami leaf',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po dodaniu VLAN 240 na parze leaf vPC dla nowej puli Kubernetes połowa przepływów pod-to-pod przekracza limit czasu, choć wszystkie port-channel vPC są `up`, a ARP rozwiązuje się sporadycznie.',
        reportedTopology:
          '`K8S-NODE-01` (hash na `N9K-1`) <-> `N9K-1` / `N9K-2` (`Po1` Peer-Link, `vpc domain 20`) <-> `K8S-NODE-02` (hash na `N9K-2`) / `Orphan-Tool-01` (na `N9K-1`).',
        initialConstraints:
          'Nie restartuj serwerowych port-channel `Po21–Po24` w trakcie ruchu produkcyjnego; napraw spójność VLAN bez przerywania istniejących sieci.'
      },
      stage2Probes: [
        {
          id: 'nx260-p1',
          label: 'Uruchom `show vpc consistency-parameters global` oraz `show vpc consistency-parameters vlans`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): kontrola Type-2 dla dozwolonych VLAN wykryła brak VLAN 240 na `Po1` (`N9K-2` peer-link przepuszcza tylko `100-239`). Niezgodność Type-2 NIE zawiesza portów vPC, więc ramki VLAN 240 przechodzące przez peer-link są po cichu odrzucane.'
        },
        {
          id: 'nx260-p2',
          label: 'Sprawdź syslog pod kątem komunikatów Type-2 vPC oraz aktywność `vlan 240` na obu przełącznikach',
          analysis:
            'Potwierdza, że VLAN 240 istnieje lokalnie na `N9K-2` i jest aktywna na `Po21–Po22`, lecz na `Po1` peer-link pominięto `switchport trunk allowed vlan add 240`.'
        },
        {
          id: 'nx260-p3',
          label: 'Sprawdź `show ip bgp summary` na warstwie spine',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): problem dotyczy ruchu L2 East-West wewnątrz VLAN 240, a nie L3 BGP na spine.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx260-h1',
          label: 'Węzły Kubernetes mają niezgodne MTU `9000` vs `1500` na `Po21`, co wywołało zawieszenie Type-1 vPC.',
          feedback:
            'Obalone: `Po21` i `Po22` są `up` i przekazują ruch; niezgodność Type-1 zawiesiłaby cały port-channel.'
        },
        {
          id: 'nx260-h2',
          label: 'VLAN 240 pominięto w `switchport trunk allowed vlan` na peer-linku `Po1` przełącznika `N9K-2`, co powoduje blackhole Type-2 dla ruchu idącego przez peer-link.',
          feedback:
            'Dokładne dopasowanie: `show vpc consistency-parameters vlans` i `show interface Po1 switchport` dowodzą braku VLAN 240 na `Po1` w `N9K-2`.'
        },
        {
          id: 'nx260-h3',
          label: 'Spanning Tree zablokował VLAN 240 na `N9K-2` z powodu niezgodności `bridge assurance`.',
          feedback:
            'Obalone: `Po1` na `N9K-2` w ogóle nie posiada VLAN 240 na liście dozwolonych VLAN trunka.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx260-a1',
            label: 'Natychmiast nadpisz `Po1` poleceniem `switchport trunk allowed vlan 240` na `N9K-2`.',
            feedback:
              'Katastrofalny błąd: pominięcie słowa kluczowego `add` zastępuje `100-239` wyłącznie siecią `240`, odcinając wszystkie produkcyjne VLAN-y przez peer-link!'
          },
          {
            id: 'nx260-a2',
            label: 'Wyłącz na stałe `Po21` na `N9K-2`, aby cały ruch Kubernetes szedł tylko przez `N9K-1`.',
            feedback:
              'Niepełne obejście: odbiera redundancję w szafie i nie naprawia spójności VLAN na peer-linku.'
          },
          {
            id: 'nx260-a3',
            label: 'Wykonaj `switchport trunk allowed vlan add 240` na `N9K-2` `interface port-channel 1`, a następnie potwierdź zgodność w `show vpc consistency-parameters vlans`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: bezpieczne użycie `add` przywraca VLAN 240 na peer-linku bez przerywania VLAN-ów `100-239`.'
          }
        ],
        preconditions: [
          'Potwierdź, że `vlan 240` jest utworzona i w stanie `active` w bazach VLAN obu przełączników `N9K-1` i `N9K-2`.',
          'Sprawdź, czy porty członkowskie `Eth1/49-50` dziedziczą konfigurację trunka `Po1` bez lokalnych nadpisań.'
        ],
        riskWarning:
          'Nigdy nie pomijaj słowa kluczowego `add` podczas aktualizacji `switchport trunk allowed vlan` na aktywnym peer-linku vPC; nadpisanie listy spowoduje natychmiastową awarię wielu VLAN-ów.',
        preventionSummary:
          'Zarządzaj listami VLAN na peer-linkach poprzez szablony Ansible/NDFC i skonfiguruj alarmy na `%VPC-4-VPC_TYPE2_INCONSISTENCY`.'
      }
    }
  });

  // 261. Missing peer-gateway causing NAS drop
  addSim({
    id: 'nexus-sim-261',
    topicRef: 'cisco/nx5d2a-vpc-peer-gateway',
    en: {
      title: 'NAS Storage Array Experiences Intermittent Unidirectional Packet Drops Behind vPC Pair',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After migrating a high-throughput NAS cluster (`10.30.0.50`) onto `Po30` behind `N9K-1` and `N9K-2`, clients in remote subnets report ~50% stalled SMB/NFS reads while local VLAN 30 traffic works normally.',
        reportedTopology:
          'Remote Clients -> Spine L3 -> `N9K-1`/`N9K-2` (HSRP `10.30.0.1`, `Po1` Peer-Link) -> `Po30` -> `NAS-01` (fast-path MAC reply enabled).',
        initialConstraints:
          'Do not disable LACP hashing on `Po30` or force the NAS cluster onto a single link; preserve active-active dual-homed bandwidth.'
      },
      stage2Probes: [
        {
          id: 'nx261-p1',
          label: 'Inspect `show running-config vpc` and `show vpc` for `peer-gateway` and check NAS reply destination MACs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vpc\nshow vpc | include peer-gateway|Peer-link\nshow interface Po30 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show running-config vpc\n' +
            'vpc domain 30\n' +
            '  peer-switch\n' +
            '  role priority 100\n' +
            '  peer-keepalive destination 10.255.0.2 source 10.255.0.1 vrf management\n' +
            '  delay restore 30\n' +
            '! Note: peer-gateway is NOT configured\n' +
            'N9K-1# show vpc | include peer-gateway\n' +
            'vPC peer-gateway                  : Disabled',
          analysis:
            'High-signal isolation (+2 min MTTR): `peer-gateway` is disabled. Fast-path NAS appliances reply directly to the physical/BIA MAC of the peer that forwarded the request (`N9K-1`), and when that reply hashes onto `N9K-2`, `N9K-2` bridges it across `Po1` peer-link where vPC loop-avoidance drops it before `N9K-1` can route it out.'
        },
        {
          id: 'nx261-p2',
          label: 'Capture or inspect SVI VLAN 30 counters and peer-link vPC drop statistics',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show hardware internal forwarding l2 table | include 0000.0c9f\nshow vpc statistics vpc 30',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-2# show vpc statistics vpc 30\n' +
            'vPC peer-link loop avoidance drops : 482910',
          analysis:
            'Confirms frames entering via `Po30` on `N9K-2` destined to `N9K-1` BIA MAC traverse `Po1` and are discarded by the vPC loop-avoidance check.'
        },
        {
          id: 'nx261-p3',
          label: 'Verify BGP multipath count on the spine switches',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip bgp 10.30.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Paths: (2 available, best #1)  Multipath: eBGP iBGP',
          analysis:
            'Low-signal detour (+5 min MTTR): Northbound routing is symmetric and healthy; the drop occurs inside the vPC pair when the NAS skips the HSRP vMAC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx261-h1',
          label: 'HSRP virtual MAC `0000.0c9f.f01e` conflicts with another VLAN on `N9K-2`.',
          isCorrect: false,
          feedback:
            'Disproved: HSRP works when replies target the vMAC; the drop happens specifically when the NAS replies to the Nexus physical BIA MAC.'
        },
        {
          id: 'nx261-h2',
          label: 'The NAS optimizes return frames to the Nexus physical router MAC while `peer-gateway` is disabled, causing frames hashed to the peer switch to be dropped by vPC loop avoidance.',
          isCorrect: true,
          feedback:
            'Exact match: `vPC peer-gateway : Disabled` paired with rising `peer-link loop avoidance drops` explains the 50% unidirectional SMB/NFS failure.'
        },
        {
          id: 'nx261-h3',
          label: 'Spanning Tree TCN floods are flushing the NAS MAC entry every 15 seconds.',
          isCorrect: false,
          feedback:
            'Disproved: `peer-switch` is enabled and local VLAN 30 L2 traffic works cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx261-a1',
            label: 'Enable `peer-gateway` under `vpc domain 30` on both `N9K-1` and `N9K-2` (and verify `layer3 peer-router` if dynamic routing over vPC is used).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: allows each vPC peer to act as the active L3 gateway for packets addressed to its peer’s physical router MAC locally, eliminating peer-link hairpinning and loop-avoidance drops.'
          },
          {
            id: 'nx261-a2',
            label: 'Disable HSRP on `N9K-2` SVI VLAN 30 so only `N9K-1` owns an L3 interface in VLAN 30.',
            isSafe: false,
            feedback:
              'Unsafe: creates single-point L3 failure and still leaves `N9K-1` BIA-MAC replies arriving on `N9K-2` subject to peer-link drops.'
          },
          {
            id: 'nx261-a3',
            label: 'Configure `vpc orphan-ports suspend` on `Po30`.',
            isSafe: false,
            feedback:
              'Irrelevant: `Po30` is a dual-homed vPC port-channel, not an orphan port.'
          }
        ],
        preconditions: [
          'Confirm both `N9K-1` and `N9K-2` run the same NX-OS release supporting `peer-gateway` (standard on N9K) and verify no `exclude-vlan` exclusions apply to VLAN 30.',
          'Check whether `peer-gateway` triggers any brief ARP/MAC table refresh on the domain.'
        ],
        riskWarning:
          'Configure `peer-gateway` identically on both vPC peers during the same change step to avoid transient asymmetric L3 behavior.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 30\n' +
          '  peer-gateway\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 30\n' +
          '  no peer-gateway\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-1# show vpc | include peer-gateway\n' +
          'vPC peer-gateway                  : Enabled\n' +
          'N9K-2# show vpc statistics vpc 30\n' +
          'vPC peer-link loop avoidance drops : 482910 (delta 0 over 60s)',
        preventionSummary:
          'Mandate `peer-gateway` in the standard Nexus vPC golden config template whenever NAS, load balancers, or firewall appliances operate behind vPC.'
      }
    },
    uk: {
      title: 'Сховище NAS зазнає періодичних односпрямованих втрат пакетів за парою vPC',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після міграції високопродуктивного кластера NAS (`10.30.0.50`) на `Po30` за `N9K-1` і `N9K-2` клієнти з віддалених підмереж фіксують ~50% зависань читання SMB/NFS, тоді як локальний трафік у VLAN 30 працює стабільно.',
        reportedTopology:
          'Віддалені клієнти -> Spine L3 -> `N9K-1`/`N9K-2` (HSRP `10.30.0.1`, `Po1` Peer-Link) -> `Po30` -> `NAS-01` (увімкнено fast-path відповіді на MAC джерела).',
        initialConstraints:
          'Не вимикайте балансування LACP на `Po30` і не переводьте кластер NAS на один лінк; збережіть пропускну здатність active-active.'
      },
      stage2Probes: [
        {
          id: 'nx261-p1',
          label: 'Перевірити `show running-config vpc` і `show vpc` на наявність `peer-gateway` та перевірити MAC призначення відповідей NAS',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `peer-gateway` вимкнено. Пристрої NAS із fast-path відповідають напряму на фізичний BIA MAC сусіда (`N9K-1`), і коли ця відповідь хешується на `N9K-2`, `N9K-2` пересилає її через peer-link `Po1`, де правило уникнення петель vPC відкидає пакет.'
        },
        {
          id: 'nx261-p2',
          label: 'Перевірити лічильники SVI VLAN 30 і статистику відкидань петлезахисту vPC на peer-link',
          analysis:
            'Підтверджує, що кадри з `Po30` на `N9K-2`, адресовані на BIA MAC `N9K-1`, проходять через `Po1` і відкидаються перевіркою уникнення петель vPC.'
        },
        {
          id: 'nx261-p3',
          label: 'Перевірити кількість шляхів BGP multipath на комутаторах spine',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): маршрутизація до ядра симетрична та справна; втрата відбувається всередині пари vPC, коли NAS минає vMAC HSRP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx261-h1',
          label: 'Віртуальний MAC HSRP `0000.0c9f.f01e` конфліктує з іншою VLAN на `N9K-2`.',
          feedback:
            'Спростовано: HSRP працює, коли відповіді йдуть на vMAC; втрати виникають саме під час відповіді NAS на фізичний BIA MAC комутатора Nexus.'
        },
        {
          id: 'nx261-h2',
          label: 'NAS оптимізує зворотні кадри на фізичний MAC маршрутизатора Nexus за вимкненого `peer-gateway`, тому кадри, що потрапляють на сусіда, відкидаються механізмом уникнення петель vPC.',
          feedback:
            'Точний збіг: `vPC peer-gateway : Disabled` разом зі зростанням `peer-link loop avoidance drops` пояснює 50% односпрямованих збоїв SMB/NFS.'
        },
        {
          id: 'nx261-h3',
          label: 'Шторми STP TCN очищають запис MAC-адреси NAS кожні 15 секунд.',
          feedback:
            'Спростовано: `peer-switch` увімкнено, а локальний L2-трафік у VLAN 30 працює безперебійно.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx261-a1',
            label: 'Увімкнути `peer-gateway` у секції `vpc domain 30` на обох `N9K-1` і `N9K-2` (і за потреби перевірити `layer3 peer-router` для динамічної маршрутизації поверх vPC).',
            feedback:
              'Затверджене детерміноване виправлення: дає кожному сусіду vPC локально маршрутизувати пакети, адресовані на фізичний MAC іншого сусіда, усуваючи пересилання через peer-link і відкидання.'
          },
          {
            id: 'nx261-a2',
            label: 'Вимкнути HSRP на SVI VLAN 30 у `N9K-2`, щоб лише `N9K-1` мав L3-інтерфейс у VLAN 30.',
            feedback:
              'Небезпечно: створює єдину точку відмови L3 і все одно залишає відповіді на BIA MAC `N9K-1`, які приходять на `N9K-2`, під ризиком відкидання на peer-link.'
          },
          {
            id: 'nx261-a3',
            label: 'Налаштувати `vpc orphan-ports suspend` на `Po30`.',
            feedback:
              'Нерелевантно: `Po30` є портом vPC з подвійним підключенням, а не orphan-портом.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `N9K-1` і `N9K-2` працюють на релізі NX-OS із підтримкою `peer-gateway` і немає винятків `exclude-vlan` для VLAN 30.',
          'Перевірте, чи не спричинить увімкнення `peer-gateway` коротке оновлення таблиці ARP/MAC у домені.'
        ],
        riskWarning:
          'Налаштуйте `peer-gateway` однаково на обох сусідах vPC під час одного кроку зміни, щоб уникнути тимчасової асиметрії L3.',
        preventionSummary:
          'Зробіть `peer-gateway` обовʼязковим параметром золотого шаблону Nexus vPC завжди, коли за vPC розміщуються NAS, балансувальники або міжмережеві екрани.'
      }
    },
    pl: {
      title: 'Macierz NAS doświadcza okresowych jednokierunkowych strat pakietów za parą vPC',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po migracji wydajnego klastra NAS (`10.30.0.50`) na `Po30` za `N9K-1` i `N9K-2` klienci ze zdalnych podsieci zgłaszają ~50% zawieszeń odczytów SMB/NFS, podczas gdy ruch lokalny w VLAN 30 działa prawidłowo.',
        reportedTopology:
          'Zdalni klienci -> Spine L3 -> `N9K-1`/`N9K-2` (HSRP `10.30.0.1`, `Po1` Peer-Link) -> `Po30` -> `NAS-01` (włączona szybka odpowiedź na MAC źródła).',
        initialConstraints:
          'Nie wyłączaj hashowania LACP na `Po30` i nie wymuszaj pracy klastra NAS na jednym łączu; zachowaj przepustowość active-active.'
      },
      stage2Probes: [
        {
          id: 'nx261-p1',
          label: 'Sprawdź `show running-config vpc` oraz `show vpc` pod kątem `peer-gateway` i zweryfikuj docelowy MAC odpowiedzi NAS',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `peer-gateway` jest wyłączony. Urządzenia NAS z fast-path odpowiadają bezpośrednio na fizyczny BIA MAC partnera (`N9K-1`), a gdy odpowiedź trafi przez hash na `N9K-2`, `N9K-2` przesyła ją przez peer-link `Po1`, gdzie mechanizm unikania pętli vPC odrzuca ramkę.'
        },
        {
          id: 'nx261-p2',
          label: 'Sprawdź liczniki SVI VLAN 30 i statystyki odrzuceń ochrony przed pętlą vPC na peer-linku',
          analysis:
            'Potwierdza, że ramki z `Po30` na `N9K-2` kierowane na BIA MAC `N9K-1` przechodzą przez `Po1` i są odrzucane przez kontrolę pętli vPC.'
        },
        {
          id: 'nx261-p3',
          label: 'Sprawdź liczbę ścieżek BGP multipath na przełącznikach spine',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): routing w górę sieci jest symetryczny i sprawny; straty zachodzą wewnątrz pary vPC, gdy NAS omija vMAC HSRP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx261-h1',
          label: 'Wirtualny MAC HSRP `0000.0c9f.f01e` koliduje z inną siecią VLAN na `N9K-2`.',
          feedback:
            'Obalone: HSRP działa poprawnie, gdy odpowiedzi kierowane są na vMAC; problem występuje, gdy NAS odpowiada na fizyczny BIA MAC przełącznika Nexus.'
        },
        {
          id: 'nx261-h2',
          label: 'NAS kieruje ramki zwrotne na fizyczny MAC routera Nexus przy wyłączonym `peer-gateway`, przez co ramki trafiające na drugiego partnera są odrzucane przez ochronę pętli vPC.',
          feedback:
            'Dokładne dopasowanie: `vPC peer-gateway : Disabled` wraz z rosnącym licznikiem `peer-link loop avoidance drops` wyjaśnia 50% jednokierunkowych błędów SMB/NFS.'
        },
        {
          id: 'nx261-h3',
          label: 'Rozgłoszenia STP TCN czyszczą wpis MAC serwera NAS co 15 sekund.',
          feedback:
            'Obalone: `peer-switch` jest włączony, a lokalny ruch L2 w VLAN 30 działa bez zakłóceń.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx261-a1',
            label: 'Włącz `peer-gateway` w `vpc domain 30` na obu przełącznikach `N9K-1` i `N9K-2` (oraz zweryfikuj `layer3 peer-router`, jeśli używany jest routing dynamiczny nad vPC).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: pozwala każdemu partnerowi vPC lokalnie routować pakiety zaadresowane na fizyczny MAC drugiego partnera, eliminując przejście przez peer-link i odrzucenia.'
          },
          {
            id: 'nx261-a2',
            label: 'Wyłącz HSRP na SVI VLAN 30 w `N9K-2`, aby tylko `N9K-1` posiadał interfejs L3 w VLAN 30.',
            feedback:
              'Niebezpieczne: wprowadza pojedynczy punkt awarii L3 i nadal pozostawia odpowiedzi na BIA MAC `N9K-1` trafiające do `N9K-2` narażone na odrzucenie na peer-linku.'
          },
          {
            id: 'nx261-a3',
            label: 'Skonfiguruj `vpc orphan-ports suspend` na `Po30`.',
            feedback:
              'Nieistotne: `Po30` jest portem vPC dual-homed, a nie portem osieroconym (orphan).'
          }
        ],
        preconditions: [
          'Potwierdź, że `N9K-1` i `N9K-2` działają na wersji NX-OS obsługującej `peer-gateway` oraz brak wykluczeń `exclude-vlan` dla VLAN 30.',
          'Sprawdź, czy włączenie `peer-gateway` nie wywoła krótkiego odświeżenia tablic ARP/MAC w domenie.'
        ],
        riskWarning:
          'Skonfiguruj `peer-gateway` identycznie na obu partnerach vPC w ramach jednego kroku zmiany, aby uniknąć przejściowej asymetrii L3.',
        preventionSummary:
          'Wymagaj `peer-gateway` w bazowym szablonie Nexus vPC zawsze, gdy za vPC pracują macierze NAS, load balancery lub zapory ogniowe.'
      }
    }
  });

  // 262. KEEPALIVE_THEN_PEERLINK dual-active split-brain
  addSim({
    id: 'nexus-sim-262',
    topicRef: 'cisco/nx5d2a-vpc-dual-active-split-brain',
    en: {
      title: 'Rack-Wide Packet Loss and Duplicate Gateway Alerts After Fiber Patch Work',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Immediately after technicians re-dressed cables in Row 4, monitoring flagged duplicate ARP/HSRP gateway warnings and 50% of northbound sessions from Rack 4 stalled.',
        reportedTopology:
          '`N9K-R4-A` + `N9K-R4-B` (`vpc domain 40`, `Po1` Peer-Link, `mgmt0` Peer-Keepalive over OOB switch) -> `Po10–Po30` servers.',
        initialConstraints:
          'Do not reload both switches simultaneously; resolve the dual-active state without dropping both legs of the rack servers.'
      },
      stage2Probes: [
        {
          id: 'nx262-p1',
          label: 'Run `show vpc` and `show vpc role` on both `N9K-R4-A` and `N9K-R4-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc | include Peer|role|keep-alive\nshow vpc role',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R4-A# show vpc | include Peer|role|keep-alive\n' +
            'Peer status                       : peer link is down\n' +
            'vPC keep-alive status             : peer is not reachable through peer-keepalive\n' +
            'vPC role                          : primary\n' +
            'N9K-R4-B# show vpc | include Peer|role|keep-alive\n' +
            'Peer status                       : peer link is down\n' +
            'vPC keep-alive status             : peer is not reachable through peer-keepalive\n' +
            'vPC role                          : primary, operational secondary (dual-active)',
          analysis:
            'High-signal isolation (+2 min MTTR): Both switches claim `primary` and keep vPC member ports UP (`dual-active` split-brain). This happens specifically when peer-keepalive goes down BEFORE the peer-link fails (`KEEPALIVE_THEN_PEERLINK`), leaving the secondary unable to tell whether the primary is dead.'
        },
        {
          id: 'nx262-p2',
          label: 'Inspect syslog timestamps for keepalive loss vs peer-link down and check `mgmt0` link state',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show logging logfile | include VPC|KEEPALIVE|Po1|mgmt0\nshow interface mgmt0 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10:04:11 %VPC-2-VPC_KEEPALIVE_TIMEOUT: Peer-keepalive lost\n' +
            '10:04:58 %ETHPORT-5-IF_DOWN_LINK_FAILURE: Interface Po1 (Peer-link) is down\n' +
            'N9K-R4-B# show interface mgmt0 brief\n' +
            'mgmt0  --  down  XCVER not connected',
          analysis:
            'Confirms the sequence: `mgmt0` cable was pulled 47 seconds before `Po1` peer-link fiber was disturbed, triggering split-brain dual-active promotion on `N9K-R4-B`.'
        },
        {
          id: 'nx262-p3',
          label: 'Inspect `show spanning-tree summary` on `N9K-R4-A`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show spanning-tree summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Switch is in rapid-pvst mode\nRoot bridge for: VLAN0100-VLAN0140',
          analysis:
            'Low-signal detour (+5 min MTTR): Root ownership on both disconnected peers is a symptom of the split-brain, not the root mechanism.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx262-h1',
          label: 'Peer-keepalive failed first (`mgmt0` disconnected) and peer-link `Po1` failed 47s later, causing `N9K-R4-B` to enter dual-active split-brain and keep both vPC legs up without peer sync.',
          isCorrect: true,
          feedback:
            'Exact match: `KEEPALIVE_THEN_PEERLINK` timestamps plus both peers showing `vPC role: primary` confirm dual-active split-brain.'
        },
        {
          id: 'nx262-h2',
          label: '`N9K-R4-B` suffered a supervisor crash and `auto-recovery` failed to trigger.',
          isCorrect: false,
          feedback:
            'Disproved: `N9K-R4-B` is alive, reachable via console/inband, and actively forwarding in dual-active mode.'
        },
        {
          id: 'nx262-h3',
          label: 'A rogue DHCP server injected duplicate gateway IPs onto VLAN 100.',
          isCorrect: false,
          feedback:
            'Disproved: duplicate HSRP/gateway alerts come from both split-brain Nexus peers acting as active HSRP and vPC primary simultaneously.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx262-a1',
            label: 'Change `role priority` on `N9K-R4-B` to `1` so it wins primary permanently.',
            isSafe: false,
            feedback:
              'Unsafe: changing role priority while the peer-link and keepalive are down does not heal the split-brain and worsens role churn when links recover.'
          },
          {
            id: 'nx262-a2',
            label: 'Restore `mgmt0` peer-keepalive connectivity first so `N9K-R4-B` sees `N9K-R4-A` is alive and suspends secondary vPCs cleanly, then restore `Po1` peer-link fiber and confirm adjacency.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restoring keepalive before peer-link (or isolating secondary safely) resolves dual-active cleanly and brings `Po1` back into synchronized forwarding.'
          },
          {
            id: 'nx262-a3',
            label: 'Shut down all northbound spine uplinks on `N9K-R4-A` while leaving `Po1` broken.',
            isSafe: false,
            feedback:
              'Harmful: cuts capacity in half without fixing `Po1` or `mgmt0`, leaving orphan ports and L2 domains fragmented.'
          }
        ],
        preconditions: [
          'Verify physical OOB patch for `mgmt0` and optical path for `Po1` (`Eth1/49-50`) are clean and free of damage.',
          'Confirm no `system mode maintenance` or manual `shutdown` remains on `Po1` members.'
        ],
        riskWarning:
          'Restoring peer-keepalive while peer-link is still down causes the operational secondary (`N9K-R4-B`) to suspend its vPC member ports until `Po1` recovers, shifting all vPC flows to `N9K-R4-A` (~1-3s reconvergence).',
        fixCommands:
          '! Step 1: Reconnect mgmt0 OOB patch on N9K-R4-B and verify keepalive\n' +
          'show vpc peer-keepalive\n' +
          '! Step 2: Reconnect/unshut Po1 peer-link fiber\n' +
          'configure terminal\n' +
          ' interface port-channel1\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          '! If physical Po1 optical link flaps due to dirty fiber, isolate secondary cleanly:\n' +
          'configure terminal\n' +
          ' interface port-channel1\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-R4-B# show vpc | include Peer|role|keep-alive\n' +
          'Peer status                       : peer adjacency formed ok\n' +
          'vPC keep-alive status             : peer is alive\n' +
          'vPC role                          : secondary, operational secondary',
        preventionSummary:
          'Enforce dual-path or dedicated cross-rack peer-keepalive monitoring (`%VPC-2-VPC_KEEPALIVE_TIMEOUT` P1 alert) and strictly prohibit touching peer-link cables while keepalive is down.'
      }
    },
    uk: {
      title: 'Втрата пакетів по всій стійці та сповіщення про дублювання шлюзу після робіт із волокном',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Одразу після перекладання кабелів у 4-му ряду моніторинг зафіксував дублювання ARP/HSRP шлюзу, а 50% висхідних сесій зі стійки 4 зависли.',
        reportedTopology:
          '`N9K-R4-A` + `N9K-R4-B` (`vpc domain 40`, `Po1` Peer-Link, `mgmt0` Peer-Keepalive через OOB-комутатор) -> сервери `Po10–Po30`.',
        initialConstraints:
          'Не перезавантажуйте обидва комутатори одночасно; усуньте стан dual-active без втрати обох лінків до серверів стійки.'
      },
      stage2Probes: [
        {
          id: 'nx262-p1',
          label: 'Виконати `show vpc` та `show vpc role` на обох `N9K-R4-A` і `N9K-R4-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва комутатори оголошують `primary` і тримають порти vPC у стані UP (`dual-active` split-brain). Це стається саме тоді, коли peer-keepalive падає РАНІШЕ за peer-link (`KEEPALIVE_THEN_PEERLINK`), через що secondary не знає, чи живий primary.'
        },
        {
          id: 'nx262-p2',
          label: 'Перевірити часові мітки syslog щодо втрати keepalive і падіння peer-link, а також стан `mgmt0`',
          analysis:
            'Підтверджує послідовність: кабель `mgmt0` витягли за 47 секунд до пошкодження волокна `Po1` peer-link, що запустило split-brain на `N9K-R4-B`.'
        },
        {
          id: 'nx262-p3',
          label: 'Перевірити `show spanning-tree summary` на `N9K-R4-A`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): роль root на обох розʼєднаних вузлах — це наслідок split-brain, а не першопричина.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx262-h1',
          label: 'Спочатку відмовив peer-keepalive (`mgmt0` відключено), а через 47 с впав peer-link `Po1`, через що `N9K-R4-B` перейшов у `dual-active` split-brain і залишив обидва плечі vPC активними без синхронізації.',
          feedback:
            'Точний збіг: мітки часу `KEEPALIVE_THEN_PEERLINK` і статус `vPC role: primary` на обох сусідах підтверджують split-brain.'
        },
        {
          id: 'nx262-h2',
          label: 'На `N9K-R4-B` стався збій супервізора і не спрацював `auto-recovery`.',
          feedback:
            'Спростовано: `N9K-R4-B` працює, доступний і активно пересилає трафік у режимі dual-active.'
        },
        {
          id: 'nx262-h3',
          label: 'Нелегітимний DHCP-сервер вніс дублікат IP шлюзу у VLAN 100.',
          feedback:
            'Спростовано: попередження про дублікат HSRP/шлюзу виникають через одночасну роботу обох розділених сусідів Nexus як active HSRP і vPC primary.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx262-a1',
            label: 'Змінити `role priority` на `N9K-R4-B` на `1`, щоб він постійно перемагав як primary.',
            feedback:
              'Небезпечно: зміна пріоритету за непрацюючих peer-link і keepalive не усуває split-brain і погіршує нестабільність ролей при відновленні.'
          },
          {
            id: 'nx262-a2',
            label: 'Спершу відновити звʼязок `mgmt0` peer-keepalive, щоб `N9K-R4-B` побачив `N9K-R4-A` і коректно призупинив вторинні vPC, а потім відновити волокно peer-link `Po1`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлення keepalive перед peer-link контрольовано знімає dual-active і повертає `Po1` у синхронну роботу.'
          },
          {
            id: 'nx262-a3',
            label: 'Вимкнути всі висхідні аплінки на spine на `N9K-R4-A`, залишивши `Po1` розірваним.',
            feedback:
              'Шкідливо: урізає пропускну здатність удвічі, не відновлює `Po1` або `mgmt0` і залишає L2-домен фрагментованим.'
          }
        ],
        preconditions: [
          'Перевірте фізичний патч OOB для `mgmt0` та оптичну трасу `Po1` (`Eth1/49-50`) на відсутність пошкоджень.',
          'Переконайтеся, що на портах `Po1` не залишився ручний `shutdown` або `system mode maintenance`.'
        ],
        riskWarning:
          'Відновлення peer-keepalive, коли peer-link ще не працює, змусить operational secondary (`N9K-R4-B`) призупинити свої порти vPC до підняття `Po1`, перемкнувши весь трафік vPC на `N9K-R4-A` (~1–3 с реконвергенції).',
        preventionSummary:
          'Налаштуйте критичний P1-алерт на `%VPC-2-VPC_KEEPALIVE_TIMEOUT` та суворо забороніть роботи на кабелях peer-link за відсутності peer-keepalive.'
      }
    },
    pl: {
      title: 'Utrata pakietów w całej szafie i alarmy duplikacji bramy po pracach światłowodowych',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Bezpośrednio po porządkowaniu kabli w rzędzie 4 monitoring zgłosił duplikację ARP/HSRP bramy, a 50% sesji wychodzących z szafy 4 utknęło.',
        reportedTopology:
          '`N9K-R4-A` + `N9K-R4-B` (`vpc domain 40`, `Po1` Peer-Link, `mgmt0` Peer-Keepalive przez przełącznik OOB) -> serwery `Po10–Po30`.',
        initialConstraints:
          'Nie restartuj obu przełączników jednocześnie; rozwiąż stan dual-active bez jednoczesnego odcinania obu nóg serwerów w szafie.'
      },
      stage2Probes: [
        {
          id: 'nx262-p1',
          label: 'Uruchom `show vpc` oraz `show vpc role` na obu przełącznikach `N9K-R4-A` i `N9K-R4-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba przełączniki ogłaszają `primary` i utrzymują porty vPC w stanie UP (`dual-active` split-brain). Dzieje się tak dokładnie wtedy, gdy peer-keepalive padnie PRZED awarią peer-linku (`KEEPALIVE_THEN_PEERLINK`).'
        },
        {
          id: 'nx262-p2',
          label: 'Sprawdź znaczniki czasu syslog dla utraty keepalive względem awarii peer-linku oraz stan `mgmt0`',
          analysis:
            'Potwierdza kolejność: kabel `mgmt0` odłączono 47 sekund przed naruszeniem włókna peer-linku `Po1`, co wywołało split-brain na `N9K-R4-B`.'
        },
        {
          id: 'nx262-p3',
          label: 'Sprawdź `show spanning-tree summary` na `N9K-R4-A`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): posiadanie roli root na obu rozłączonych węzłach to skutek split-brainu, nie przyczyna.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx262-h1',
          label: 'Najpierw padł peer-keepalive (odłączony `mgmt0`), a po 47 s padł peer-link `Po1`, co wprowadziło `N9K-R4-B` w split-brain dual-active i utrzymało obie nogi vPC w górze bez synchronizacji.',
          feedback:
            'Dokładne dopasowanie: kolejność zdarzeń `KEEPALIVE_THEN_PEERLINK` oraz `vPC role: primary` na obu partnerach potwierdzają split-brain.'
        },
        {
          id: 'nx262-h2',
          label: 'Na `N9K-R4-B` doszło do awarii supervisora i nie zadziałał `auto-recovery`.',
          feedback:
            'Obalone: `N9K-R4-B` działa, odpowiada i aktywnie przekazuje ruch w trybie dual-active.'
        },
        {
          id: 'nx262-h3',
          label: 'Nieautoryzowany serwer DHCP wstrzyknął duplikat IP bramy do VLAN 100.',
          feedback:
            'Obalone: alarmy duplikacji bramy wynikają z równoczesnego działania obu rozłączonych przełączników Nexus jako active HSRP i vPC primary.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx262-a1',
            label: 'Zmień `role priority` na `N9K-R4-B` na `1`, aby na stałe wygrywał rolę primary.',
            feedback:
              'Niebezpieczne: zmiana priorytetu przy niedziałającym peer-linku i keepalive nie leczy split-brainu i pogłębia niestabilność ról.'
          },
          {
            id: 'nx262-a2',
            label: 'Najpierw przywróć łączność peer-keepalive na `mgmt0`, aby `N9K-R4-B` zobaczył `N9K-R4-A` i czysto zawiesił wtórne vPC, a następnie przywróć włókno peer-linku `Po1`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywrócenie keepalive przed peer-linkiem bezpiecznie kończy stan dual-active i synchronizuje `Po1`.'
          },
          {
            id: 'nx262-a3',
            label: 'Wyłącz wszystkie uplinki do spine na `N9K-R4-A`, pozostawiając `Po1` rozłączony.',
            feedback:
              'Szkodliwe: zmniejsza przepustowość o połowę, nie naprawia `Po1` ani `mgmt0` i pozostawia sfragmentowaną domenę L2.'
          }
        ],
        preconditions: [
          'Sprawdź fizyczny patch OOB dla `mgmt0` i tor optyczny `Po1` (`Eth1/49-50`) pod kątem uszkodzeń.',
          'Upewnij się, że na portach `Po1` nie pozostał ręczny `shutdown` ani `system mode maintenance`.'
        ],
        riskWarning:
          'Przywrócenie peer-keepalive przy wciąż zerwanym peer-linku sprawi, że secondary (`N9K-R4-B`) zawiesi swoje porty vPC do momentu podniesienia `Po1`, kierując cały ruch na `N9K-R4-A` (~1–3 s rekonwergencji).',
        preventionSummary:
          'Skonfiguruj alarm P1 na `%VPC-2-VPC_KEEPALIVE_TIMEOUT` i wprowadź bezwzględny zakaz prac na kablach peer-linku, gdy peer-keepalive jest niedostępny.'
      }
    }
  });

  // 263. Orphan port traffic drop during peer-link outage
  addSim({
    id: 'nexus-sim-263',
    topicRef: 'cisco/nx5d2a-vpc-orphan-ports',
    en: {
      title: 'Single-Attached Backup Appliance Loses All Network Access Whenever Peer-Link Flaps',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'During planned maintenance on peer-link member `Eth1/49`, a single-attached backup appliance (`10.50.0.80`) on `N9K-B` `Eth1/18` became completely unreachable even though `Eth1/18` stayed `up/up` and the appliance has a standby NIC on `N9K-A` `Eth1/18`.',
        reportedTopology:
          '`N9K-A` (vPC Primary) + `N9K-B` (vPC Secondary) <-> `Po1` Peer-Link; `Backup-01` Active NIC -> `N9K-B Eth1/18` (orphan), Standby NIC -> `N9K-A Eth1/18` (orphan).',
        initialConstraints:
          'The appliance runs active/standby OS teaming without LACP; failover must happen automatically if `N9K-B` isolates from the vPC peer-link.'
      },
      stage2Probes: [
        {
          id: 'nx263-p1',
          label: 'Inspect `show vpc orphan-ports` and `show running-config interface Eth1/18` on `N9K-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc orphan-ports\nshow running-config interface Ethernet1/18',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-B# show vpc orphan-ports\n' +
            'VLAN    Orphan Ports\n' +
            '----    ------------\n' +
            '50      Eth1/18\n' +
            'N9K-B# show running-config interface Ethernet1/18\n' +
            'interface Ethernet1/18\n' +
            '  switchport access vlan 50\n' +
            '  spanning-tree port type edge\n' +
            '! Note: vpc orphan-ports suspend is NOT configured',
          analysis:
            'High-signal isolation (+2 min MTTR): When `Po1` fails on secondary `N9K-B`, `N9K-B` suspends its vPC ports and northbound vPC uplinks, leaving non-vPC orphan port `Eth1/18` UP. The appliance keeps sending to its active NIC on isolated `N9K-B`, blackholing traffic instead of failing over to `N9K-A`.'
        },
        {
          id: 'nx263-p2',
          label: 'Verify northbound uplink state and `Po1` peer-link status on `N9K-B` during the flap',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show vpc brief | include Peer|Po1\nshow interface Ethernet1/18 | include Ethernet1/18|rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-B# show vpc brief | include Peer|Po1\n' +
            'Peer status : peer link is down\n' +
            'Po1   down   --   down   -   Peer-link\n' +
            'N9K-B# show interface Ethernet1/18 | include Ethernet1/18|rate\n' +
            'Ethernet1/18 is up (connected)',
          analysis:
            'Confirms `N9K-B` has no peer-link path to `N9K-A` while `Eth1/18` remains physically UP, trapping the active/standby NIC pair on the isolated switch.'
        },
        {
          id: 'nx263-p3',
          label: 'Check `show ip arp 10.50.0.80` on the spine router',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip arp 10.50.0.80',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Spine-01# show ip arp 10.50.0.80\n' +
            'IP Address  MAC Address  Interface\n' +
            '(No ARP entry on L3 spine; VLAN 50 terminates on leaf SVI)',
          analysis:
            'Low-signal detour (+5 min MTTR): VLAN 50 SVI terminates at the leaf vPC pair, not the spine.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx263-h1',
          label: 'BPDU Guard err-disabled `Eth1/18` on `N9K-A` when the standby NIC tried to send frames.',
          isCorrect: false,
          feedback:
            'Disproved: the active NIC is on `N9K-B` `Eth1/18` and never saw a link-down trigger to initiate OS failover.'
        },
        {
          id: 'nx263-h2',
          label: '`Eth1/18` on `N9K-B` is an orphan port lacking `vpc orphan-ports suspend`; when `Po1` failed, `N9K-B` stayed isolated while leaving `Eth1/18` UP, preventing the active/standby NIC from failing over to `N9K-A`.',
          isCorrect: true,
          feedback:
            'Exact match: `show vpc orphan-ports` confirms `Eth1/18` is an orphan port without `vpc orphan-ports suspend`.'
        },
        {
          id: 'nx263-h3',
          label: 'Peer-link MTU mismatch dropped VLAN 50 backup packets.',
          isCorrect: false,
          feedback:
            'Disproved: `Po1` was physically down during the peer-link flap, not suffering an MTU drop.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx263-a1',
            label: 'Configure `vpc orphan-ports suspend` on `Eth1/18` on both `N9K-A` and `N9K-B` (and restore `Po1` peer-link redundancy) so the secondary cleanly shuts orphan links during peer-link loss.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: forces `Eth1/18` down on the isolated vPC secondary during peer-link loss, immediately triggering the appliance’s standby NIC on `N9K-A`.'
          },
          {
            id: 'nx263-a2',
            label: 'Disable vPC port suspension globally using `no vpc peer-link` failover rules.',
            isSafe: false,
            feedback:
              'Unsupported and dangerous: keeping secondary vPC ports up without peer-link creates severe L2 loops and blackholes.'
          },
          {
            id: 'nx263-a3',
            label: 'Shut down `Eth1/18` on `N9K-A` permanently so the appliance never moves.',
            isSafe: false,
            feedback:
              'Removes standby path redundancy completely and leaves the appliance dead whenever `N9K-B` reloads.'
          }
        ],
        preconditions: [
          'Verify the backup appliance active/standby NIC team is healthy on both `N9K-A` and `N9K-B` before testing failover.',
          'Confirm `Po1` peer-link has at least 2 diverse physical 100G/40G members.'
        ],
        riskWarning:
          'Never configure `vpc orphan-ports suspend` on a port connected to a single-NIC non-redundant host unless you intend that host to drop during peer-link isolation; apply it specifically to active/standby dual-homed orphan pairs.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/18\n' +
          '  vpc orphan-ports suspend\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/18\n' +
          '  no vpc orphan-ports suspend\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-B# show running-config interface Ethernet1/18\n' +
          'interface Ethernet1/18\n' +
          '  switchport access vlan 50\n' +
          '  spanning-tree port type edge\n' +
          '  vpc orphan-ports suspend',
        preventionSummary:
          'Audit `show vpc orphan-ports` weekly; convert active/active servers to LACP vPCs and apply `vpc orphan-ports suspend` on all active/standby dual-attached orphan ports.'
      }
    },
    uk: {
      title: 'Резервний сервер з одинарним підключенням втрачає весь доступ до мережі щоразу при падінні peer-link',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час планових робіт на лінку `Eth1/49` зі складу peer-link сервер резервного копіювання (`10.50.0.80`) на `N9K-B` `Eth1/18` став повністю недосяжним, хоча `Eth1/18` залишився `up/up` і сервер має резервний NIC на `N9K-A` `Eth1/18`.',
        reportedTopology:
          '`N9K-A` (vPC Primary) + `N9K-B` (vPC Secondary) <-> `Po1` Peer-Link; `Backup-01` Active NIC -> `N9K-B Eth1/18` (orphan), Standby NIC -> `N9K-A Eth1/18` (orphan).',
        initialConstraints:
          'Апаратура працює з active/standby групуванням ОС без LACP; перемикання має відбуватися автоматично, якщо `N9K-B` ізолюється від peer-link vPC.'
      },
      stage2Probes: [
        {
          id: 'nx263-p1',
          label: 'Перевірити `show vpc orphan-ports` та `show running-config interface Eth1/18` на `N9K-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): при падінні `Po1` на secondary `N9K-B` призупиняє свої порти vPC та аплінки vPC, але залишає non-vPC orphan-порт `Eth1/18` у стані UP. Сервер продовжує слати трафік через активний NIC на ізольований `N9K-B` замість перемикання на `N9K-A`.'
        },
        {
          id: 'nx263-p2',
          label: 'Перевірити стан аплінків і peer-link `Po1` на `N9K-B` під час збою',
          analysis:
            'Підтверджує, що `N9K-B` не має шляху peer-link до `N9K-A`, поки `Eth1/18` фізично залишається UP, утримуючи пару active/standby NIC на ізольованому комутаторі.'
        },
        {
          id: 'nx263-p3',
          label: 'Перевірити `show ip arp 10.50.0.80` на маршрутизаторі spine',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): SVI VLAN 50 термінується на парі leaf vPC, а не на spine.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx263-h1',
          label: 'BPDU Guard перевів `Eth1/18` на `N9K-A` в err-disabled, коли резервний NIC спробував надіслати кадри.',
          feedback:
            'Спростовано: активний NIC підключено до `N9K-B` `Eth1/18`, і він не отримав події link-down для запуску перемикання в ОС.'
        },
        {
          id: 'nx263-h2',
          label: '`Eth1/18` на `N9K-B` є orphan-портом без `vpc orphan-ports suspend`; коли `Po1` впав, `N9K-B` ізолювався, але залишив `Eth1/18` UP, заблокувавши перехід active/standby NIC на `N9K-A`.',
          feedback:
            'Точний збіг: `show vpc orphan-ports` підтверджує, що `Eth1/18` — це orphan-порт без `vpc orphan-ports suspend`.'
        },
        {
          id: 'nx263-h3',
          label: 'Невідповідність MTU на peer-link відкинула резервні пакети VLAN 50.',
          feedback:
            'Спростовано: `Po1` був фізично недоступний під час збою peer-link, а не втрачав пакети через MTU.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx263-a1',
            label: 'Налаштувати `vpc orphan-ports suspend` на `Eth1/18` на обох `N9K-A` і `N9K-B` (та відновити резервування peer-link `Po1`), щоб secondary призупиняв orphan-порт при втраті peer-link.',
            feedback:
              'Затверджене детерміноване виправлення: переводить `Eth1/18` у стан down на ізольованому secondary при втраті peer-link, миттєво активуючи резервний NIC на `N9K-A`.'
          },
          {
            id: 'nx263-a2',
            label: 'Глобально вимкнути призупинення портів vPC у правилах відмови `peer-link`.',
            feedback:
              'Не підтримується й небезпечно: утримання портів secondary vPC активними без peer-link спричиняє L2-петлі та чорні діри.'
          },
          {
            id: 'nx263-a3',
            label: 'Назавжди вимкнути `Eth1/18` на `N9K-A`, щоб сервер ніколи не перемикався.',
            feedback:
              'Повністю позбавляє резервного шляху та залишає сервер без мережі при кожному перезавантаженні `N9K-B`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що групування NIC active/standby на сервері справне на обох `N9K-A` і `N9K-B` перед тестом перемикання.',
          'Підтвердьте, що peer-link `Po1` має щонайменше 2 фізичні лінки 100G/40G.'
        ],
        riskWarning:
          'Ніколи не вмикайте `vpc orphan-ports suspend` на порту до сервера з одним NIC без резерву, якщо не плануєте його вимкнення при ізоляції peer-link; застосовуйте опцію саме до пар active/standby.',
        preventionSummary:
          'Щотижня перевіряйте `show vpc orphan-ports`; переводьте сервери active/active на LACP vPC та додавайте `vpc orphan-ports suspend` для пар active/standby.'
      }
    },
    pl: {
      title: 'Urządzenie backupowe z pojedynczym łączem traci cały dostęp przy każdym wahnięciu peer-linku',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas prac planowych na łączu `Eth1/49` w peer-linku urządzenie backupowe (`10.50.0.80`) podłączone do `N9K-B` `Eth1/18` stało się całkowicie nieosiągalne, mimo że `Eth1/18` pozostał `up/up` i ma zapasowy NIC na `N9K-A` `Eth1/18`.',
        reportedTopology:
          '`N9K-A` (vPC Primary) + `N9K-B` (vPC Secondary) <-> `Po1` Peer-Link; `Backup-01` Active NIC -> `N9K-B Eth1/18` (orphan), Standby NIC -> `N9K-A Eth1/18` (orphan).',
        initialConstraints:
          'Urządzenie używa teamingu active/standby na poziomie OS bez LACP; przełączenie musi nastąpić automatycznie po odizolowaniu `N9K-B` od peer-linku vPC.'
      },
      stage2Probes: [
        {
          id: 'nx263-p1',
          label: 'Sprawdź `show vpc orphan-ports` oraz `show running-config interface Eth1/18` na `N9K-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): gdy `Po1` padnie na secondary `N9K-B`, przełącznik zawiesza porty vPC i uplinki vPC, ale zostawia port osierocony `Eth1/18` w stanie UP. Urządzenie nadal wysyła ruch aktywnym NIC na odizolowany `N9K-B` zamiast przełączyć się na `N9K-A`.'
        },
        {
          id: 'nx263-p2',
          label: 'Sprawdź stan uplinków i peer-linku `Po1` na `N9K-B` w trakcie awarii',
          analysis:
            'Potwierdza, że `N9K-B` nie ma ścieżki peer-link do `N9K-A`, podczas gdy `Eth1/18` fizycznie pozostaje UP, blokując parę NIC active/standby na odizolowanym przełączniku.'
        },
        {
          id: 'nx263-p3',
          label: 'Sprawdź `show ip arp 10.50.0.80` na routerze spine',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): SVI VLAN 50 kończy się na parze leaf vPC, a nie na warstwie spine.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx263-h1',
          label: 'BPDU Guard przełączył `Eth1/18` na `N9K-A` w stan err-disabled przy próbie wysłania ramek z zapasowego NIC.',
          feedback:
            'Obalone: aktywny NIC jest na `N9K-B` `Eth1/18` i nie otrzymał sygnału link-down inicjującego przełączenie w OS.'
        },
        {
          id: 'nx263-h2',
          label: '`Eth1/18` na `N9K-B` jest portem orphan bez `vpc orphan-ports suspend`; po awarii `Po1` przełącznik `N9K-B` został odizolowany, lecz zostawił `Eth1/18` UP, uniemożliwiając przełączenie NIC active/standby na `N9K-A`.',
          feedback:
            'Dokładne dopasowanie: `show vpc orphan-ports` potwierdza, że `Eth1/18` jest portem osieroconym bez `vpc orphan-ports suspend`.'
        },
        {
          id: 'nx263-h3',
          label: 'Niezgodność MTU na peer-linku odrzucała pakiety backupu w VLAN 50.',
          feedback:
            'Obalone: `Po1` był fizycznie niedostępny podczas awarii peer-linku, a nie z powodu odrzuceń MTU.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx263-a1',
            label: 'Skonfiguruj `vpc orphan-ports suspend` na `Eth1/18` na obu `N9K-A` i `N9K-B` (oraz przywróć redundancję peer-linku `Po1`), aby secondary zawieszał porty orphan przy utracie peer-linku.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wymusza stan down na `Eth1/18` na odizolowanym secondary przy utracie peer-linku, natychmiast uruchamiając zapasowy NIC na `N9K-A`.'
          },
          {
            id: 'nx263-a2',
            label: 'Wyłącz globalnie zawieszanie portów vPC dla reguł awarii peer-linku.',
            feedback:
              'Niewspierane i niebezpieczne: utrzymanie portów secondary vPC w górze bez peer-linku powoduje pętle L2 i blackhole.'
          },
          {
            id: 'nx263-a3',
            label: 'Wyłącz na stałe `Eth1/18` na `N9K-A`, aby urządzenie nigdy się nie przełączało.',
            feedback:
              'Odbiera całkowicie ścieżkę zapasową i powoduje przestój urządzenia przy każdym restarcie `N9K-B`.'
          }
        ],
        preconditions: [
          'Potwierdź, że teaming active/standby na urządzeniu backupowym działa poprawnie na obu `N9K-A` i `N9K-B` przed testem przełączenia.',
          'Sprawdź, czy peer-link `Po1` ma co najmniej 2 fizyczne łącza 100G/40G.'
        ],
        riskWarning:
          'Nigdy nie konfiguruj `vpc orphan-ports suspend` na porcie podłączonym do hosta z pojedynczym NIC bez nadmiarowości, chyba że celowo ma tracić dostęp przy izolacji peer-linku; stosuj tę opcję dla par active/standby.',
        preventionSummary:
          'Co tydzień audytuj `show vpc orphan-ports`; migruj serwery active/active na LACP vPC i stosuj `vpc orphan-ports suspend` na dual-attached portach orphan active/standby.'
      }
    }
  });

  // 264. Type-1 MTU/STP mismatch suspending vPC on secondary
  addSim({
    id: 'nexus-sim-264',
    topicRef: 'cisco/nx5d2a-vpc-type1-vs-type2',
    en: {
      title: 'Newly Added vPC Port-Channel Remains Suspended on One Nexus Leaf Only',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A new storage compute rack was cabled to `Po32` (`vpc 32`) on `N9K-1` (Primary) and `N9K-2` (Secondary). `Po32` came up cleanly on `N9K-1` while staying `down` on `N9K-2`, leaving servers running at half bandwidth.',
        reportedTopology:
          '`N9K-1` (vPC Primary, `Po32` UP) + `N9K-2` (vPC Secondary, `Po32` DOWN) <-> `SVR-COMPUTE-04` (LACP active).',
        initialConstraints:
          'Do not disrupt active traffic on `N9K-1` `Po32` (`mtu 9216` is required by storage VLANs); restore `N9K-2` `Po32` symmetrically.'
      },
      stage2Probes: [
        {
          id: 'nx264-p1',
          label: 'Run `show vpc consistency-parameters vpc 32` and `show vpc brief | include 32` on `N9K-2`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc brief | include Po32\nshow vpc consistency-parameters vpc 32',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-2# show vpc brief | include Po32\n' +
            '32  Po32  down*  failed  Consistency Check Failed  10,20,30\n' +
            'N9K-2# show vpc consistency-parameters vpc 32\n' +
            'Name           Type  Local Value   Peer Value\n' +
            '-------------  ----  ------------  ------------\n' +
            'MTU            1     1500          9216\n' +
            'Port Type      1     Normal        Edge Trunk',
          analysis:
            'High-signal isolation (+2 min MTTR): Type-1 consistency check failed on `Po32` (`MTU 1500` vs `9216`, `STP Port Type Normal` vs `Edge Trunk`). NX-OS suspends the vPC on the secondary peer (`N9K-2`) to protect the fabric.'
        },
        {
          id: 'nx264-p2',
          label: 'Compare `show running-config interface port-channel32` on `N9K-1` vs `N9K-2`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface port-channel32',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! N9K-2\n' +
            'interface port-channel32\n' +
            '  switchport mode trunk\n' +
            '  switchport trunk allowed vlan 10,20,30\n' +
            '  vpc 32',
          analysis:
            'Confirms `mtu 9216` and `spanning-tree port type edge trunk` were missed on `N9K-2` `Po32` during manual provisioning.'
        },
        {
          id: 'nx264-p3',
          label: 'Check `show lacp neighbor interface port-channel 32` on `N9K-1`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show lacp neighbor interface port-channel 32',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show lacp neighbor interface port-channel 32\n' +
            'Eth1/32  SA  32768,a4bf.0122.4410  0x1  0x3D',
          analysis:
            'Low-signal detour (+5 min MTTR): LACP on `N9K-1` is healthy; `N9K-2` never brings `Po32` up due to local vPC Type-1 check failure.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx264-h1',
          label: 'LACP partner key mismatch on the compute server caused `N9K-2` `Eth1/32` to stay suspended.',
          isCorrect: false,
          feedback:
            'Disproved: `show vpc brief` explicitly states `Consistency Check Failed` on `Po32`, not an LACP partner key error.'
        },
        {
          id: 'nx264-h2',
          label: 'SFP optic on `N9K-2` `Eth1/32` failed DOM validation and was put into err-disabled state.',
          isCorrect: false,
          feedback:
            'Disproved: `show vpc consistency-parameters vpc 32` directly shows Type-1 `MTU` (`1500` vs `9216`) and `Port Type` (`Normal` vs `Edge Trunk`) mismatch.'
        },
        {
          id: 'nx264-h3',
          label: 'Type-1 vPC consistency mismatch (`mtu 1500` vs `9216` and missing `spanning-tree port type edge trunk`) on `N9K-2` `Po32` caused NX-OS to suspend `Po32` on the secondary peer.',
          isCorrect: true,
          feedback:
            'Exact match: Type-1 mismatches always suspend the vPC on the secondary peer (`N9K-2`) while keeping the primary (`N9K-1`) up.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx264-a1',
            label: 'Lower `N9K-1` `Po32` MTU to `1500` so both peers match.',
            isSafe: false,
            feedback:
              'Violates constraint: storage VLANs require jumbo `mtu 9216`; lowering `N9K-1` breaks jumbo storage frames.'
          },
          {
            id: 'nx264-a2',
            label: 'Apply `mtu 9216` and `spanning-tree port type edge trunk` on `N9K-2` `Po32` (and verify member `Eth1/32` inherits `mtu 9216`), then verify `Po32` passes Type-1 consistency and comes up.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `N9K-2` Type-1 parameters to `N9K-1`, automatically clearing `Consistency Check Failed` and restoring dual-homed bandwidth.'
          },
          {
            id: 'nx264-a3',
            label: 'Apply `vpc graceful consistency-check` disable to ignore Type-1 checks.',
            isSafe: false,
            feedback:
              'Invalid/unsafe: Type-1 consistency checks cannot be bypassed to mask MTU mismatches without causing silent jumbo blackholes.'
          }
        ],
        preconditions: [
          'Verify `system jumbomtu 9216` is configured globally on `N9K-2`.',
          'Check `show running-config interface Ethernet1/32` on `N9K-2` for stray interface-level MTU commands.'
        ],
        riskWarning:
          'Applying `mtu 9216` to a port-channel updates member ports too; verify no existing traffic is active on `N9K-2` `Po32` (currently down) and confirm `N9K-1` stays unaffected.',
        fixCommands:
          'configure terminal\n' +
          ' interface port-channel32\n' +
          '  mtu 9216\n' +
          '  spanning-tree port type edge trunk\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface port-channel32\n' +
          '  no mtu 9216\n' +
          '  no spanning-tree port type edge trunk\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-2# show vpc brief | include Po32\n' +
          '32  Po32  up     success success                    10,20,30',
        preventionSummary:
          'Deploy vPC member port-channels simultaneously across both peers via templates or `config-sync` / NDFC rather than hand-typing each leaf independently.'
      }
    },
    uk: {
      title: 'Новий port-channel vPC залишається призупиненим лише на одному комутаторі Nexus leaf',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Нову стійку обчислень і сховища підключили до `Po32` (`vpc 32`) на `N9K-1` (Primary) і `N9K-2` (Secondary). На `N9K-1` `Po32` піднявся стабільно, тоді як на `N9K-2` залишається `down`, залишаючи сервери на половині пропускної здатності.',
        reportedTopology:
          '`N9K-1` (vPC Primary, `Po32` UP) + `N9K-2` (vPC Secondary, `Po32` DOWN) <-> `SVR-COMPUTE-04` (LACP active).',
        initialConstraints:
          'Не переривайте робочий трафік на `N9K-1` `Po32` (`mtu 9216` потрібен для VLAN сховища); симетрично відновіть `N9K-2` `Po32`.'
      },
      stage2Probes: [
        {
          id: 'nx264-p1',
          label: 'Виконати `show vpc consistency-parameters vpc 32` та `show vpc brief | include 32` на `N9K-2`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): перевірка Type-1 на `Po32` зазнала невдачі (`MTU 1500` проти `9216`, `STP Port Type Normal` проти `Edge Trunk`). NX-OS призупиняє vPC на secondary (`N9K-2`) для захисту фабрики.'
        },
        {
          id: 'nx264-p2',
          label: 'Порівняти `show running-config interface port-channel32` на `N9K-1` і `N9K-2`',
          analysis:
            'Підтверджує, що `mtu 9216` і `spanning-tree port type edge trunk` пропустили на `N9K-2` `Po32` під час ручного налаштування.'
        },
        {
          id: 'nx264-p3',
          label: 'Перевірити `show lacp neighbor interface port-channel 32` на `N9K-1`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): LACP на `N9K-1` справний; `N9K-2` не піднімає `Po32` через локальний провал перевірки Type-1 vPC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx264-h1',
          label: 'Невідповідність ключа партнера LACP на обчислювальному сервері утримує `Eth1/32` на `N9K-2` призупиненим.',
          feedback:
            'Спростовано: `show vpc brief` прямо показує `Consistency Check Failed` на `Po32`, а не помилку ключа партнера LACP.'
        },
        {
          id: 'nx264-h2',
          label: 'Оптичний модуль SFP на `N9K-2` `Eth1/32` не пройшов перевірку DOM і перейшов у стан err-disabled.',
          feedback:
            'Спростовано: `show vpc consistency-parameters vpc 32` напряму показує розбіжність Type-1 за `MTU` (`1500` проти `9216`) та `Port Type` (`Normal` проти `Edge Trunk`).'
        },
        {
          id: 'nx264-h3',
          label: 'Невідповідність Type-1 vPC (`mtu 1500` проти `9216` і відсутність `spanning-tree port type edge trunk`) на `N9K-2` `Po32` змусила NX-OS призупинити `Po32` на secondary.',
          feedback:
            'Точний збіг: розбіжності Type-1 завжди призупиняють vPC на secondary (`N9K-2`), залишаючи primary (`N9K-1`) активним.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx264-a1',
            label: 'Знизити MTU на `N9K-1` `Po32` до `1500`, щоб обидва сусіди збігалися.',
            feedback:
              'Порушує обмеження: VLAN сховища вимагають jumbo `mtu 9216`; зниження на `N9K-1` порушить передачу jumbo-кадрів.'
          },
          {
            id: 'nx264-a2',
            label: 'Застосувати `mtu 9216` і `spanning-tree port type edge trunk` на `N9K-2` `Po32` (та перевірити успадкування `mtu 9216` на `Eth1/32`), після чого підтвердити проходження перевірки Type-1 і підняття `Po32`.',
            feedback:
              'Затверджене детерміноване виправлення: вирівнює параметри Type-1 на `N9K-2` до `N9K-1`, автоматично знімає `Consistency Check Failed` і повертає подвійну пропускну здатність.'
          },
          {
            id: 'nx264-a3',
            label: 'Вимкнути `vpc graceful consistency-check`, щоб ігнорувати перевірки Type-1.',
            feedback:
              'Неприпустимо й небезпечно: перевірки Type-1 не можна вимикати для маскування розбіжностей MTU без ризику прихованих втрат jumbo-пакетів.'
          }
        ],
        preconditions: [
          'Переконайтеся, що на `N9K-2` глобально задано `system jumbomtu 9216`.',
          'Перевірте `show running-config interface Ethernet1/32` на `N9K-2` на наявність сторонніх локальних команд MTU.'
        ],
        riskWarning:
          'Зміна `mtu 9216` на port-channel оновлює і його фізичні порти; переконайтеся, що на `N9K-2` `Po32` немає активного трафіку (він down), а `N9K-1` не зачіпається.',
        preventionSummary:
          'Розгортайте port-channel vPC одночасно на обох сусідах через шаблони або NDFC замість ручного введення на кожному leaf окремо.'
      }
    },
    pl: {
      title: 'Nowo dodany port-channel vPC pozostaje zawieszony tylko na jednym przełączniku Nexus leaf',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nową szafę obliczeniowo-dyskową podłączono do `Po32` (`vpc 32`) na `N9K-1` (Primary) i `N9K-2` (Secondary). Na `N9K-1` `Po32` podniósł się poprawnie, podczas gdy na `N9K-2` pozostaje `down`, ograniczając serwery do połowy pasma.',
        reportedTopology:
          '`N9K-1` (vPC Primary, `Po32` UP) + `N9K-2` (vPC Secondary, `Po32` DOWN) <-> `SVR-COMPUTE-04` (LACP active).',
        initialConstraints:
          'Nie przerywaj aktywnego ruchu na `N9K-1` `Po32` (sieci VLAN pamięci masowej wymagają `mtu 9216`); przywróć symetrycznie `N9K-2` `Po32`.'
      },
      stage2Probes: [
        {
          id: 'nx264-p1',
          label: 'Uruchom `show vpc consistency-parameters vpc 32` oraz `show vpc brief | include 32` na `N9K-2`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): kontrola spójności Type-1 na `Po32` nie powiodła się (`MTU 1500` vs `9216`, `STP Port Type Normal` vs `Edge Trunk`). NX-OS zawiesza vPC na przełączniku secondary (`N9K-2`), chroniąc fabrykę.'
        },
        {
          id: 'nx264-p2',
          label: 'Porównaj `show running-config interface port-channel32` na `N9K-1` i `N9K-2`',
          analysis:
            'Potwierdza, że podczas ręcznej konfiguracji pominięto `mtu 9216` oraz `spanning-tree port type edge trunk` na `N9K-2` `Po32`.'
        },
        {
          id: 'nx264-p3',
          label: 'Sprawdź `show lacp neighbor interface port-channel 32` na `N9K-1`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): LACP na `N9K-1` działa poprawnie; `N9K-2` nie podnosi `Po32` z powodu lokalnego błędu kontroli Type-1 vPC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx264-h1',
          label: 'Niezgodność klucza partnera LACP na serwerze obliczeniowym utrzymuje `Eth1/32` na `N9K-2` w zawieszeniu.',
          feedback:
            'Obalone: `show vpc brief` wyraźnie wskazuje `Consistency Check Failed` na `Po32`, a nie błąd klucza partnera LACP.'
        },
        {
          id: 'nx264-h2',
          label: 'Moduł SFP na `N9K-2` `Eth1/32` nie przeszedł walidacji DOM i przeszedł w stan err-disabled.',
          feedback:
            'Obalone: `show vpc consistency-parameters vpc 32` wprost wykazuje rozbieżność Type-1 dla `MTU` (`1500` vs `9216`) i `Port Type` (`Normal` vs `Edge Trunk`).'
        },
        {
          id: 'nx264-h3',
          label: 'Niezgodność spójności Type-1 vPC (`mtu 1500` vs `9216` oraz brak `spanning-tree port type edge trunk`) na `N9K-2` `Po32` spowodowała zawieszenie `Po32` przez NX-OS na przełączniku secondary.',
          feedback:
            'Dokładne dopasowanie: rozbieżności Type-1 zawsze zawieszają vPC na przełączniku secondary (`N9K-2`), utrzymując primary (`N9K-1`) w górze.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx264-a1',
            label: 'Obniż MTU na `N9K-1` `Po32` do `1500`, aby oba przełączniki były zgodne.',
            feedback:
              'Narusza ograniczenie: sieci VLAN pamięci masowej wymagają jumbo `mtu 9216`; obniżenie na `N9K-1` uszkodzi ruch jumbo.'
          },
          {
            id: 'nx264-a2',
            label: 'Zastosuj `mtu 9216` oraz `spanning-tree port type edge trunk` na `N9K-2` `Po32` (i sprawdź dziedziczenie `mtu 9216` przez `Eth1/32`), a następnie potwierdź zaliczenie Type-1 i podniesienie `Po32`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyrównuje parametry Type-1 na `N9K-2` do `N9K-1`, automatycznie usuwa `Consistency Check Failed` i przywraca pełne pasmo dual-homed.'
          },
          {
            id: 'nx264-a3',
            label: 'Wyłącz `vpc graceful consistency-check`, aby ignorować kontrole Type-1.',
            feedback:
              'Niedopuszczalne i niebezpieczne: kontroli Type-1 nie wolno omijać w celu maskowania rozbieżności MTU, bo grozi to cichymi stratami ramek jumbo.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że na `N9K-2` globalnie skonfigurowano `system jumbomtu 9216`.',
          'Sprawdź `show running-config interface Ethernet1/32` na `N9K-2` pod kątem zbędnych lokalnych wpisów MTU.'
        ],
        riskWarning:
          'Ustawienie `mtu 9216` na port-channelu aktualizuje również jego porty członkowskie; potwierdź brak ruchu na `N9K-2` `Po32` (obecnie down) i brak wpływu na `N9K-1`.',
        preventionSummary:
          'Wdrażaj port-channele vPC jednocześnie na obu przełącznikach poprzez szablony lub NDFC zamiast ręcznej konfiguracji każdego leafa osobno.'
      }
    }
  });

  // 265. Missing delay restore causing SVI blackhole on reload
  addSim({
    id: 'nexus-sim-265',
    topicRef: 'cisco/nx5d2a-vpc-delay-restore',
    en: {
      title: 'Application Subnets Drop Traffic for 20 Seconds Every Time a vPC Switch Reboots',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Whenever `N9K-1` or `N9K-2` reloads during patching, ~50% of northbound application flows drop cleanly for ~20 seconds right as the switch comes back online, even though the switch boots cleanly and vPC reports `up`.',
        reportedTopology:
          '`Spine-01/02` (OSPF Area 0, `4-way ECMP`) <-> `N9K-1` / `N9K-2` (`vpc domain 50`, SVIs `Vlan100–Vlan150`) <-> `Po10–Po30` Servers.',
        initialConstraints:
          'Preserve OSPF graceful-restart and normal Spine-Leaf ECMP convergence timers; eliminate the return blackhole on vPC recovery.'
      },
      stage2Probes: [
        {
          id: 'nx265-p1',
          label: 'Inspect `show running-config vpc`, `delay restore` timers, and OSPF/SVI bring-up sequence on `N9K-2`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vpc\nshow vpc | include Delay|restore\nshow logging logfile | include OSPF-5|VPC-5|SVI',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-2# show running-config vpc\n' +
            'vpc domain 50\n' +
            '  peer-switch\n' +
            '  peer-gateway\n' +
            '  delay restore 1\n' +
            '  delay restore interface-vlan 1\n' +
            'N9K-2# show logging logfile | include OSPF-5|VPC-5\n' +
            '02:14:02 %VPC-5-VPC_RESTORE_TIMER_EXP: vPC restore timer expired (1s) - Po10-Po30 un-suspended\n' +
            '02:14:21 %OSPF-5-ADJCHG: Nbr 10.254.0.1 on Eth1/49 from LOADING to FULL',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `delay restore` and `delay restore interface-vlan` were set to `1` second! As a result, `N9K-2` un-suspends host vPC ports and activates SVIs 19 seconds BEFORE OSPF reaches `FULL` with the spines, attracting server packets that `N9K-2` immediately drops due to an empty routing table.'
        },
        {
          id: 'nx265-p2',
          label: 'Compare `show ip route` immediately after `VPC_RESTORE_TIMER_EXP` vs 25 seconds later',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip ospf neighbors\nshow ip route summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! At T+2s post-boot: OSPF EXSTART, default route 0.0.0.0/0 ABSENT\n' +
            '! At T+21s post-boot: OSPF FULL, 0.0.0.0/0 installed via Eth1/49-50',
          analysis:
            'Confirms the 19-second window where `Po10–Po30` pull server traffic onto `N9K-2` while `0.0.0.0/0` is absent from `N9K-2` FIB.'
        },
        {
          id: 'nx265-p3',
          label: 'Inspect `show interface Eth1/49 transceiver` for optical power stability',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface Ethernet1/49 transceiver',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Ethernet1/49: Rx Power -2.4 dBm (nominal)',
          analysis:
            'Low-signal detour (+5 min MTTR): Optics are nominal; the timed 20s drop aligns strictly with OSPF convergence lag vs `delay restore 1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx265-h1',
          label: '`delay restore 1` and `delay restore interface-vlan 1` un-suspend vPC member ports and SVIs before OSPF finishes converging with the spines, blackholing traffic for ~19 seconds.',
          isCorrect: true,
          feedback:
            'Exact match: `%VPC-5-VPC_RESTORE_TIMER_EXP` fires at `02:14:02` while OSPF reaches `FULL` at `02:14:21`, matching the 20s outage.'
        },
        {
          id: 'nx265-h2',
          label: 'HSRP preempt delay is missing on `N9K-1`, delaying failover.',
          isCorrect: false,
          feedback:
            'Disproved: `N9K-1` already forwards cleanly; the blackhole occurs only on traffic hashed onto returning `N9K-2`.'
        },
        {
          id: 'nx265-h3',
          label: 'LACP fast-rate timers expired before `N9K-2` loaded its ASIC tables.',
          isCorrect: false,
          feedback:
            'Disproved: `Po10–Po30` un-suspended early at 1 second, not late.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx265-a1',
            label: 'Disable OSPF on the leaf switches and use static default routes only.',
            isSafe: false,
            feedback:
              'Anti-pattern: sacrifices dynamic spine failure detection and still fails to solve SVI bring-up ordering.'
          },
          {
            id: 'nx265-a2',
            label: 'Set `delay restore 45` (or >= measured IGP/BGP convergence + margin) and `delay restore interface-vlan 30` under `vpc domain 50` on both peers, then validate reload convergence.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: holds vPC member ports and SVIs suspended until OSPF/BGP uplinks finish converging (`FULL`/`Established`), keeping traffic safely on the surviving peer.'
          },
          {
            id: 'nx265-a3',
            label: 'Remove `delay restore` entirely (`no delay restore`) without setting a higher timer.',
            isSafe: false,
            feedback:
              'Insufficient if default `30s` (or `10s` on SVI) is still shorter than observed ~20-35s OSPF/BGP bring-up with full tables; measure and explicitly set adequate `45s+` margin.'
          }
        ],
        preconditions: [
          'Measure full L3 convergence time (`link up` -> `OSPF FULL` / `BGP Established` + FIB install) on both peers.',
          'Ensure identical `delay restore` and `delay restore interface-vlan` values on `N9K-1` and `N9K-2`.'
        ],
        riskWarning:
          'Changing `delay restore` only affects future peer-link recovery/reload events and is non-disruptive on an already converged vPC domain.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 50\n' +
          '  delay restore 45\n' +
          '  delay restore interface-vlan 30\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 50\n' +
          '  delay restore 30\n' +
          '  delay restore interface-vlan 10\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-2# show vpc | include Delay|restore\n' +
          'Delay restore                     : 45 sec\n' +
          'Delay restore SVI                 : 30 sec\n' +
          '! Simulated post-reload log:\n' +
          '03:10:21 %OSPF-5-ADJCHG: Nbr 10.254.0.1 FULL\n' +
          '03:10:45 %VPC-5-VPC_RESTORE_TIMER_EXP: vPC restore timer expired (45s)',
        preventionSummary:
          'Benchmark northbound IGP/BGP convergence time in lab/production and always configure `delay restore` >= convergence time + 15s safety buffer (typically 45–60s).'
      }
    },
    uk: {
      title: 'Підмережі застосунків втрачають трафік на 20 секунд щоразу під час перезавантаження комутатора vPC',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Кожного разу, коли `N9K-1` або `N9K-2` перезавантажується під час оновлення, ~50% висхідних потоків застосунків обриваються на ~20 секунд одразу після повернення комутатора в роботу, хоча vPC показує `up`.',
        reportedTopology:
          '`Spine-01/02` (OSPF Area 0, `4-way ECMP`) <-> `N9K-1` / `N9K-2` (`vpc domain 50`, SVI `Vlan100–Vlan150`) <-> сервери `Po10–Po30`.',
        initialConstraints:
          'Збережіть OSPF graceful-restart і стандартні таймери збіжності Spine-Leaf ECMP; усуньте чорну діру повернення після відновлення vPC.'
      },
      stage2Probes: [
        {
          id: 'nx265-p1',
          label: 'Перевірити `show running-config vpc`, таймери `delay restore` та порядок підняття OSPF/SVI на `N9K-2`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): для `delay restore` і `delay restore interface-vlan` задано `1` секунду! Тому `N9K-2` знімає призупинення портів vPC і активує SVI за 19 секунд ДО переходу OSPF у стан `FULL` зі spine, притягуючи трафік у порожню таблицю маршрутів.'
        },
        {
          id: 'nx265-p2',
          label: 'Порівняти `show ip route` одразу після `VPC_RESTORE_TIMER_EXP` та через 25 секунд',
          analysis:
            'Підтверджує 19-секундне вікно, коли `Po10–Po30` приймають серверний трафік на `N9K-2`, а маршрут `0.0.0.0/0` ще відсутній у FIB `N9K-2`.'
        },
        {
          id: 'nx265-p3',
          label: 'Перевірити `show interface Eth1/49 transceiver` щодо стабільності оптичної потужності',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): оптика в нормі; 20-секундне випадання чітко збігається із затримкою збіжності OSPF відносно `delay restore 1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx265-h1',
          label: '`delay restore 1` і `delay restore interface-vlan 1` знімають призупинення портів vPC і SVI до завершення збіжності OSPF зі spine, створюючи чорну діру на ~19 секунд.',
          feedback:
            'Точний збіг: `%VPC-5-VPC_RESTORE_TIMER_EXP` спрацьовує о `02:14:02`, тоді як OSPF переходить у `FULL` о `02:14:21`, що збігається з 20-секундним збоєм.'
        },
        {
          id: 'nx265-h2',
          label: 'Відсутня затримка HSRP preempt на `N9K-1`, що гальмує перемикання.',
          feedback:
            'Спростовано: `N9K-1` уже стабільно передає трафік; втрата виникає лише для потоків, що хешуються на `N9K-2` після повернення.'
        },
        {
          id: 'nx265-h3',
          label: 'Таймери LACP fast-rate вийшли до завантаження таблиць ASIC на `N9K-2`.',
          feedback:
            'Спростовано: `Po10–Po30` вийшли з призупинення зарано на 1-й секунді, а не із запізненням.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx265-a1',
            label: 'Вимкнути OSPF на комутаторах leaf і використовувати лише статичні маршрути за замовчуванням.',
            feedback:
              'Антипатерн: втрачається динамічне виявлення відмов spine і не вирішується порядок підняття SVI.'
          },
          {
            id: 'nx265-a2',
            label: 'Встановити `delay restore 45` (>= виміряної збіжності IGP/BGP із запасом) і `delay restore interface-vlan 30` у `vpc domain 50` на обох сусідах та перевірити збіжність після перезавантаження.',
            feedback:
              'Затверджене детерміноване виправлення: утримує порти vPC та SVI призупиненими до завершення збіжності OSPF/BGP, зберігаючи трафік на активному сусіді.'
          },
          {
            id: 'nx265-a3',
            label: 'Прибрати `delay restore` повністю (`no delay restore`) без задання більшого таймера.',
            feedback:
              'Недостатньо, якщо стандартні значення (`30s` / `10s` для SVI) виявляться меншими за реальний час підняття OSPF/BGP; потрібно виміряти й явно задати запас `45s+`.'
          }
        ],
        preconditions: [
          'Виміряйте повний час збіжності L3 (`link up` -> `OSPF FULL` / `BGP Established` + інсталяція у FIB) на обох сусідах.',
          'Переконайтеся, що значення `delay restore` і `delay restore interface-vlan` однакові на `N9K-1` та `N9K-2`.'
        ],
        riskWarning:
          'Зміна `delay restore` впливає лише на майбутні відновлення peer-link чи перезавантаження і не перериває роботу вже збіжного домену vPC.',
        preventionSummary:
          'Заміряйте час збіжності північного IGP/BGP у стенді або продакшені та завжди встановлюйте `delay restore` >= часу збіжності + 15 с буфера (зазвичай 45–60 с).'
      }
    },
    pl: {
      title: 'Podsieci aplikacji tracą ruch na 20 sekund za każdym razem po restarcie przełącznika vPC',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy `N9K-1` lub `N9K-2` restartuje się podczas aktualizacji, ~50% przepływów wychodzących aplikacji zostaje odciętych na ~20 sekund tuż po starcie przełącznika, mimo że vPC zgłasza `up`.',
        reportedTopology:
          '`Spine-01/02` (OSPF Area 0, `4-way ECMP`) <-> `N9K-1` / `N9K-2` (`vpc domain 50`, SVI `Vlan100–Vlan150`) <-> serwery `Po10–Po30`.',
        initialConstraints:
          'Zachowaj OSPF graceful-restart i standardowe timery zbieżności Spine-Leaf ECMP; wyeliminuj czarny otwór po powrocie vPC.'
      },
      stage2Probes: [
        {
          id: 'nx265-p1',
          label: 'Sprawdź `show running-config vpc`, timery `delay restore` oraz kolejność podnoszenia OSPF/SVI na `N9K-2`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zarówno `delay restore`, jak i `delay restore interface-vlan` ustawiono na `1` sekundę! W efekcie `N9K-2` odwiesza porty vPC i aktywuje SVI 19 sekund PRZED osiągnięciem stanu `FULL` w OSPF ze spine, przyciągając ruch do pustej tablicy routingu.'
        },
        {
          id: 'nx265-p2',
          label: 'Porównaj `show ip route` bezpośrednio po `VPC_RESTORE_TIMER_EXP` oraz 25 sekund później',
          analysis:
            'Potwierdza 19-sekundowe okno, w którym `Po10–Po30` przejmują ruch serwerowy na `N9K-2`, gdy trasa `0.0.0.0/0` nie istnieje jeszcze w FIB `N9K-2`.'
        },
        {
          id: 'nx265-p3',
          label: 'Sprawdź `show interface Eth1/49 transceiver` pod kątem stabilności mocy optycznej',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): optyka jest prawidłowa; 20-sekundowy zanik ściśle odpowiada opóźnieniu zbieżności OSPF względem `delay restore 1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx265-h1',
          label: '`delay restore 1` oraz `delay restore interface-vlan 1` odwieszają porty vPC i SVI przed zakończeniem zbieżności OSPF ze spine, tworząc blackhole na ~19 sekund.',
          feedback:
            'Dokładne dopasowanie: `%VPC-5-VPC_RESTORE_TIMER_EXP` pojawia się o `02:14:02`, natomiast OSPF osiąga `FULL` o `02:14:21`, co pokrywa się z 20-sekundową przerwą.'
        },
        {
          id: 'nx265-h2',
          label: 'Brak opóźnienia HSRP preempt na `N9K-1` spowalnia przełączenie.',
          feedback:
            'Obalone: `N9K-1` już przekazuje ruch poprawnie; czarna dziura dotyczy tylko przepływów kierowanych przez hash na powracający `N9K-2`.'
        },
        {
          id: 'nx265-h3',
          label: 'Timery LACP fast-rate wygasły przed załadowaniem tablic ASIC na `N9K-2`.',
          feedback:
            'Obalone: `Po10–Po30` odwiesiły się za wcześnie w 1. sekundzie, a nie z opóźnieniem.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx265-a1',
            label: 'Wyłącz OSPF na przełącznikach leaf i używaj wyłącznie statycznych tras domyślnych.',
            feedback:
              'Antywzorzec: odbiera dynamiczne wykrywanie awarii spine i nadal nie rozwiązuje kolejności podnoszenia SVI.'
          },
          {
            id: 'nx265-a2',
            label: 'Ustaw `delay restore 45` (>= zmierzonej zbieżności IGP/BGP z zapasem) oraz `delay restore interface-vlan 30` w `vpc domain 50` na obu partnerach i zweryfikuj restart.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje porty vPC i SVI zawieszone do zakończenia zbieżności OSPF/BGP, pozostawiając ruch na działającym partnerze.'
          },
          {
            id: 'nx265-a3',
            label: 'Usuń całkowicie `delay restore` (`no delay restore`) bez ustawiania wyższego timera.',
            feedback:
              'Niewystarczające, jeśli domyślne wartości (`30s` / `10s` dla SVI) są krótsze niż rzeczywisty czas podnoszenia OSPF/BGP; należy zmierzyć i jawnie ustawić zapas `45s+`.'
          }
        ],
        preconditions: [
          'Zmierz pełny czas zbieżności L3 (`link up` -> `OSPF FULL` / `BGP Established` + wpis do FIB) na obu partnerach.',
          'Zapewnij identyczne wartości `delay restore` oraz `delay restore interface-vlan` na `N9K-1` i `N9K-2`.'
        ],
        riskWarning:
          'Zmiana `delay restore` wpływa wyłącznie na przyszłe odtworzenia peer-linku lub restarty i jest bezprzerwowa w już zbieżnej domenie vPC.',
        preventionSummary:
          'Zmierz czas zbieżności IGP/BGP w górę sieci i zawsze konfiguruj `delay restore` >= czas zbieżności + 15 s bufora (zazwyczaj 45–60 s).'
      }
    }
  });

  // 266. auto-recovery missing after dual power outage
  addSim({
    id: 'nexus-sim-266',
    topicRef: 'cisco/nx5d2a-vpc-auto-recovery',
    en: {
      title: 'Entire Rack Remains Isolated After Dual-Switch Power Event When Only One Nexus Recovers',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After a PDU trip knocked out both `N9K-R7-A` and `N9K-R7-B`, `N9K-R7-B` powered back up cleanly 10 minutes ago while `N9K-R7-A` awaits PSU replacement. Servers in Rack 7 have booted, yet zero vPC port-channels on `N9K-R7-B` have come online.',
        reportedTopology:
          '`N9K-R7-A` (Powered OFF, configured `role priority 100`) + `N9K-R7-B` (Booted UP, configured `role priority 200`, `vpc domain 70`) -> `Po10–Po38` Servers.',
        initialConstraints:
          'Restore Rack 7 service using surviving `N9K-R7-B` immediately while `N9K-R7-A` PSU is being replaced; avoid changing LACP domain parameters that break `N9K-R7-A` re-join later.'
      },
      stage2Probes: [
        {
          id: 'nx266-p1',
          label: 'Run `show vpc` and `show running-config vpc` on surviving `N9K-R7-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc | include Peer|role|Auto-recovery|Po10\nshow running-config vpc',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R7-B# show vpc | include Peer|role|Auto-recovery|Po10\n' +
            'Peer status                       : peer link is down\n' +
            'vPC keep-alive status             : peer is not reachable through peer-keepalive\n' +
            'vPC role                          : none established\n' +
            'vPC Auto-recovery                 : Disabled\n' +
            '10  Po10  down*  --   Suspended by vPC\n' +
            'N9K-R7-B# show running-config vpc\n' +
            'vpc domain 70\n' +
            '  role priority 200\n' +
            '  no auto-recovery',
          analysis:
            'High-signal isolation (+2 min MTTR): Both peers lost power and only `N9K-R7-B` booted back. Because `no auto-recovery` is configured, `N9K-R7-B` refuses to self-promote without hearing from its peer and stays forever in `vPC role: none established` with all vPC legs `Suspended by vPC`.'
        },
        {
          id: 'nx266-p2',
          label: 'Verify northbound Spine BGP/OSPF uplinks on `N9K-R7-B` to ensure it is NOT isolated from the core',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip bgp summary\nshow interface Ethernet1/49-50 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R7-B# show ip bgp summary\n' +
            '10.254.0.1  4  65100  Estab  00:09:12  142\n' +
            '10.254.0.2  4  65100  Estab  00:09:11  142',
          analysis:
            'Confirms `N9K-R7-B` has healthy core routing (`Estab`), so promoting its vPC domain safely restores full rack connectivity.'
        },
        {
          id: 'nx266-p3',
          label: 'Inspect `show port-channel summary` on `N9K-R7-B` for physical LACP frames',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show lacp counters',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Po10  Eth1/10  LACPDUs Rx: 482  Tx: 0 (port suspended)',
          analysis:
            'Low-signal detour (+5 min MTTR): Servers are actively sending LACPDUs; `N9K-R7-B` suppresses `Tx` only because vPC role is `none established`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx266-h1',
          label: 'Rack 7 servers failed LACP negotiation because `lacp min-links 2` is set on `Po10–Po38`.',
          isCorrect: false,
          feedback:
            'Disproved: `show vpc` shows `vPC role: none established` and `Suspended by vPC`, not `min-links`.'
        },
        {
          id: 'nx266-h2',
          label: '`auto-recovery` is disabled (`no auto-recovery`) in `vpc domain 70`; after the dual-switch outage, `N9K-R7-B` cannot elect a vPC role without its dead peer and leaves all vPC ports suspended indefinitely.',
          isCorrect: true,
          feedback:
            'Exact match: `vPC Auto-recovery: Disabled` + `vPC role: none established` is the classic post-dual-power-loss deadlock.'
        },
        {
          id: 'nx266-h3',
          label: 'Peer-keepalive VRF `management` dropped static routes on `N9K-R7-B` during boot.',
          isCorrect: false,
          feedback:
            'Disproved: `N9K-R7-A` is completely powered off awaiting PSU replacement, so keepalive cannot reach it regardless.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx266-a1',
            label: 'Remove `vpc 10..38` from every port-channel to turn them into non-vPC trunks.',
            isSafe: false,
            feedback:
              'Destructive: breaks vPC system-MAC/LACP consistency when `N9K-R7-A` boots back up and requires re-touching 29 port-channels.'
          },
          {
            id: 'nx266-a2',
            label: 'Confirm `N9K-R7-A` is truly powered off, enable `auto-recovery` (with `auto-recovery reload-delay 240`) on `vpc domain 70` (or reload/trigger role recovery after verifying `N9K-R7-A` stays offline until peer-link is ready), and apply identically on `N9K-R7-A` once restored.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `auto-recovery` (and `reload-delay 240` after boot) allows the surviving switch to assume `operational primary` cleanly when its peer remains dead, without altering port-channel vPC bindings.'
          },
          {
            id: 'nx266-a3',
            label: 'Configure `role priority 1` on `N9K-R7-B` without enabling `auto-recovery`.',
            isSafe: false,
            feedback:
              'Ineffective: `role priority` only breaks ties when peers communicate; it does not resolve `vPC role: none established` when the peer is absent.'
          }
        ],
        preconditions: [
          'Physically verify `N9K-R7-A` is completely powered off (to guarantee zero split-brain risk before `auto-recovery` promotes `N9K-R7-B`).',
          'Confirm `N9K-R7-B` northbound BGP/OSPF uplinks are `Established`/`FULL` before bringing up vPC member ports.'
        ],
        riskWarning:
          'Before `N9K-R7-A` is powered back on after PSU replacement, ensure `Po1` peer-link and `mgmt0` keepalive cables are connected first so it joins cleanly as operational secondary without dual-active collision.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 70\n' +
          '  auto-recovery\n' +
          '  auto-recovery reload-delay 240\n' +
          'end\n' +
          'copy running-config startup-config',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 70\n' +
          '  no auto-recovery\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-R7-B# show vpc | include role|Auto-recovery|Po10\n' +
          'vPC role                          : primary, operational secondary (auto-recovered)\n' +
          'vPC Auto-recovery                 : Enabled (reload-delay 240s)\n' +
          '10  Po10  up     success success                    10,20,70',
        preventionSummary:
          'Keep `auto-recovery` enabled (default on modern NX-OS, with `reload-delay 240`–`360`s) across all vPC domains and verify post-outage startup configs.'
      }
    },
    uk: {
      title: 'Уся стійка залишається ізольованою після подвійного збою живлення, коли відновлюється лише один Nexus',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після спрацювання PDU вимкнулися обидва комутатори `N9K-R7-A` та `N9K-R7-B`. 10 хвилин тому `N9K-R7-B` успішно завантажився, тоді як `N9K-R7-A` чекає на заміну БЖ. Сервери в стійці 7 завантажилися, але жоден port-channel vPC на `N9K-R7-B` не піднявся.',
        reportedTopology:
          '`N9K-R7-A` (вимкнено, `role priority 100`) + `N9K-R7-B` (працює, `role priority 200`, `vpc domain 70`) -> сервери `Po10–Po38`.',
        initialConstraints:
          'Негайно відновіть сервіс стійки 7 через активний `N9K-R7-B`, не змінюючи параметри домену LACP, щоб `N9K-R7-A` безпечно приєднався пізніше.'
      },
      stage2Probes: [
        {
          id: 'nx266-p1',
          label: 'Виконати `show vpc` та `show running-config vpc` на активному `N9K-R7-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва сусіди втратили живлення, і повернувся лише `N9K-R7-B`. Через налаштування `no auto-recovery` комутатор `N9K-R7-B` відмовляється самостійно взяти роль primary без відповіді сусіда й залишається в `vPC role: none established` із призупиненими портами.'
        },
        {
          id: 'nx266-p2',
          label: 'Перевірити північні аплінки BGP/OSPF на `N9K-R7-B`, щоб переконатися у звʼязку з ядром',
          analysis:
            'Підтверджує справну маршрутизацію ядра на `N9K-R7-B` (`Estab`), тож активація його домену vPC безпечно відновить звʼязок стійки.'
        },
        {
          id: 'nx266-p3',
          label: 'Перевірити лічильники LACP на `N9K-R7-B` для підтвердження вхідних кадрів LACP',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сервери активно шлють LACPDU; `N9K-R7-B` не відповідає `Tx` лише тому, що роль vPC є `none established`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx266-h1',
          label: 'Сервери стійки 7 не узгодили LACP через параметр `lacp min-links 2` на `Po10–Po38`.',
          feedback:
            'Спростовано: `show vpc` показує `vPC role: none established` і `Suspended by vPC`, а не `min-links`.'
        },
        {
          id: 'nx266-h2',
          label: 'У `vpc domain 70` вимкнено `auto-recovery` (`no auto-recovery`); після подвійного збою живлення `N9K-R7-B` не може обрати роль vPC без недоступного сусіда і тримає порти призупиненими.',
          feedback:
            'Точний збіг: `vPC Auto-recovery: Disabled` + `vPC role: none established` — типова пастка після подвійної втрати живлення.'
        },
        {
          id: 'nx266-h3',
          label: 'VRF `management` для peer-keepalive втратив статичні маршрути на `N9K-R7-B` під час завантаження.',
          feedback:
            'Спростовано: `N9K-R7-A` повністю знеструмлений в очікуванні заміни БЖ, тому keepalive у будь-якому разі не досягне його.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx266-a1',
            label: 'Прибрати `vpc 10..38` із кожного port-channel, перетворивши їх на звичайні транки.',
            feedback:
              'Руйнівна дія: ламає узгодженість system-MAC/LACP при поверненні `N9K-R7-A` та змушує змінювати 29 інтерфейсів.'
          },
          {
            id: 'nx266-a2',
            label: 'Переконатися, що `N9K-R7-A` справді знеструмлений, увімкнути `auto-recovery` (з `auto-recovery reload-delay 240`) у `vpc domain 70`, запустити відновлення ролі та симетрично застосувати налаштування на `N9K-R7-A` після ремонту.',
            feedback:
              'Затверджене детерміноване виправлення: `auto-recovery` дозволяє єдиному вцілілому комутатору коректно стати `operational primary` без зміни привʼязок vPC.'
          },
          {
            id: 'nx266-a3',
            label: 'Задати `role priority 1` на `N9K-R7-B` без увімкнення `auto-recovery`.',
            feedback:
              'Неефективно: `role priority` працює лише коли сусіди спілкуються; воно не виводить із `vPC role: none established` за відсутності сусіда.'
          }
        ],
        preconditions: [
          'Фізично підтвердіть, що `N9K-R7-A` повністю знеструмлений (щоб виключити ризик split-brain перед підвищенням ролі `N9K-R7-B`).',
          'Переконайтеся, що північні BGP/OSPF аплінки `N9K-R7-B` у стані `Established`/`FULL` перед підняттям портів vPC.'
        ],
        riskWarning:
          'Перед увімкненням `N9K-R7-A` після заміни БЖ переконайтеся, що кабелі peer-link `Po1` і keepalive `mgmt0` підключені заздалегідь, щоб він приєднався як operational secondary без колізій.',
        preventionSummary:
          'Тримайте `auto-recovery` увімкненим (`reload-delay 240–360` с) у всіх доменах vPC і перевіряйте startup-config після інцидентів із живленням.'
      }
    },
    pl: {
      title: 'Cała szafa pozostaje odizolowana po awarii zasilania obu przełączników, gdy wraca tylko jeden Nexus',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po zadziałaniu zabezpieczeń PDU wyłączyły się oba przełączniki `N9K-R7-A` i `N9K-R7-B`. 10 minut temu `N9K-R7-B` uruchomił się poprawnie, podczas gdy `N9K-R7-A` czeka na wymianę zasilacza. Serwery w szafie 7 działają, lecz żaden port-channel vPC na `N9K-R7-B` nie wstał.',
        reportedTopology:
          '`N9K-R7-A` (wyłączony, `role priority 100`) + `N9K-R7-B` (uruchomiony, `role priority 200`, `vpc domain 70`) -> serwery `Po10–Po38`.',
        initialConstraints:
          'Natychmiast przywróć usługę w szafie 7 na działającym `N9K-R7-B`, nie zmieniając parametrów domeny LACP, aby `N9K-R7-A` dołączył czysto później.'
      },
      stage2Probes: [
        {
          id: 'nx266-p1',
          label: 'Uruchom `show vpc` oraz `show running-config vpc` na aktywnym `N9K-R7-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba przełączniki straciły zasilanie i wrócił tylko `N9K-R7-B`. Ponieważ skonfigurowano `no auto-recovery`, `N9K-R7-B` nie chce objąć roli bez kontaktu z partnerem i pozostaje w `vPC role: none established` z zawieszonymi portami.'
        },
        {
          id: 'nx266-p2',
          label: 'Sprawdź uplinki BGP/OSPF do spine na `N9K-R7-B`, aby potwierdzić łączność z rdzeniem',
          analysis:
            'Potwierdza zdrowy routing do rdzenia na `N9K-R7-B` (`Estab`), więc aktywacja domeny vPC bezpiecznie przywróci łączność szafy.'
        },
        {
          id: 'nx266-p3',
          label: 'Sprawdź liczniki LACP na `N9K-R7-B`, czy docierają ramki LACP z serwerów',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): serwery wysyłają LACPDU; `N9K-R7-B` wstrzymuje `Tx` tylko dlatego, że rola vPC to `none established`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx266-h1',
          label: 'Serwery w szafie 7 nie wynegocjowały LACP z powodu `lacp min-links 2` na `Po10–Po38`.',
          feedback:
            'Obalone: `show vpc` pokazuje `vPC role: none established` oraz `Suspended by vPC`, a nie `min-links`.'
        },
        {
          id: 'nx266-h2',
          label: 'Funkcja `auto-recovery` jest wyłączona (`no auto-recovery`) w `vpc domain 70`; po awarii obu przełączników `N9K-R7-B` nie może wynegocjować roli bez martwego partnera i trzyma porty zawieszone.',
          feedback:
            'Dokładne dopasowanie: `vPC Auto-recovery: Disabled` + `vPC role: none established` to klasyczny impas po podwójnej utracie zasilania.'
        },
        {
          id: 'nx266-h3',
          label: 'VRF `management` dla peer-keepalive zgubił trasy statyczne na `N9K-R7-B` podczas startu.',
          feedback:
            'Obalone: `N9K-R7-A` jest całkowicie pozbawiony zasilania i czeka na wymianę PSU, więc keepalive i tak nie może go osiągnąć.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx266-a1',
            label: 'Usuń `vpc 10..38` z każdego port-channelu, zamieniając je w zwykłe trunki.',
            feedback:
              'Destrukcyjne: psuje spójność system-MAC/LACP po powrocie `N9K-R7-A` i wymaga modyfikacji 29 interfejsów.'
          },
          {
            id: 'nx266-a2',
            label: 'Potwierdź, że `N9K-R7-A` jest całkowicie wyłączony, włącz `auto-recovery` (z `auto-recovery reload-delay 240`) w `vpc domain 70`, uruchom odzyskanie roli i zastosuj identycznie na `N9K-R7-A` po naprawie.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `auto-recovery` pozwala ocalałemu przełącznikowi bezpiecznie przyjąć rolę `operational primary` bez ruszania powiązań vPC.'
          },
          {
            id: 'nx266-a3',
            label: 'Ustaw `role priority 1` na `N9K-R7-B` bez włączania `auto-recovery`.',
            feedback:
              'Nieskuteczne: `role priority` rozstrzyga tylko przy komunikacji między partnerami i nie usuwa `vPC role: none established` przy braku partnera.'
          }
        ],
        preconditions: [
          'Fizycznie potwierdź, że `N9K-R7-A` jest całkowicie odłączony od zasilania (aby wykluczyć ryzyko split-brainu przed przejęciem roli przez `N9K-R7-B`).',
          'Zweryfikuj stan `Established`/`FULL` na uplinkach BGP/OSPF `N9K-R7-B` przed podniesieniem portów vPC.'
        ],
        riskWarning:
          'Przed włączeniem `N9K-R7-A` po wymianie zasilacza podłącz najpierw kable peer-link `Po1` oraz keepalive `mgmt0`, aby dołączył czysto jako operational secondary bez kolizji dual-active.',
        preventionSummary:
          'Utrzymuj włączoną funkcję `auto-recovery` (`reload-delay 240–360` s) we wszystkich domenach vPC i audytuj konfiguracje startowe po awariach zasilania.'
      }
    }
  });

  // 267. Missing layer3 peer-router causing BGP/OSPF peering over vPC failure
  addSim({
    id: 'nexus-sim-267',
    topicRef: 'cisco/nx5d2a-vpc-l3-peer-router',
    en: {
      title: 'Firewall BGP Peering Over vPC SVI Flaps and Drops Routes During Failover',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'A redundant firewall cluster (`FW-01`) peers eBGP directly with both `N9K-1` (`10.88.0.2`) and `N9K-2` (`10.88.0.3`) over vPC SVI `Vlan88`. Every time LACP hashes BGP packets for `N9K-1` onto the `N9K-2` vPC leg, the eBGP session to `N9K-1` flaps with Hold Timer Expired.',
        reportedTopology:
          '`FW-01` (`10.88.0.10`, `Po88` LACP) <-> `N9K-1` (`Vlan88 10.88.0.2`) + `N9K-2` (`Vlan88 10.88.0.3`), `vpc domain 80`, `peer-gateway` enabled.',
        initialConstraints:
          'Do not force `FW-01` onto orphan non-vPC links or break dual-homed `Po88` LACP redundancy; stabilize both eBGP sessions over vPC.'
      },
      stage2Probes: [
        {
          id: 'nx267-p1',
          label: 'Inspect `show running-config vpc`, `show vpc`, and `show bgp ipv4 unicast summary` for `layer3 peer-router`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vpc\nshow vpc | include peer-router|peer-gateway\nshow bgp ipv4 unicast neighbors 10.88.0.10 | include state|last reset',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show running-config vpc\n' +
            'vpc domain 80\n' +
            '  peer-switch\n' +
            '  peer-gateway\n' +
            '! Note: layer3 peer-router is NOT configured\n' +
            'N9K-1# show vpc | include peer-router|peer-gateway\n' +
            'vPC peer-gateway                  : Enabled\n' +
            'vPC layer3 peer-router            : Disabled\n' +
            'N9K-1# show bgp ipv4 unicast neighbors 10.88.0.10 | include state|last reset\n' +
            '  BGP state = Idle, Last reset 00:00:18, due to Hold Timer Expired',
          analysis:
            'High-signal isolation (+2 min MTTR): `peer-gateway` alone does NOT support dynamic routing protocol (BGP/OSPF) adjacency packets over a vPC peer-link without `layer3 peer-router`. Packets from `FW-01` addressed to `N9K-1` SVI that land on `N9K-2` hit vPC L3 forwarding restrictions across the peer-link and drop.'
        },
        {
          id: 'nx267-p2',
          label: 'Check syslog for `VPC` L3 peer-router warnings and BGP TCP SYN/ACK drops across `Po1`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show logging logfile | include BGP-5|VPC\nshow vpc statistics vpc 88',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%BGP-5-ADJCHANGE: neighbor 10.88.0.10 Down - Hold Timer Expired\n' +
            'N9K-2# show vpc statistics vpc 88\n' +
            'vPC peer-link loop avoidance drops : 19402',
          analysis:
            'Confirms BGP keepalives arriving on `N9K-2` for `N9K-1` SVI (`10.88.0.2`) traverse the peer-link and are dropped instead of being locally L3-forwarded by `N9K-2`.'
        },
        {
          id: 'nx267-p3',
          label: 'Run `show interface Po88 counters errors` on `N9K-1`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface port-channel88 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Po88  Align-Err: 0  FCS-Err: 0  Xmit-Err: 0  Rcv-Err: 0',
          analysis:
            'Low-signal detour (+5 min MTTR): Physical L1/L2 links on `Po88` have zero errors; the issue is L3 routing over vPC without `layer3 peer-router`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx267-h1',
          label: '`FW-01` needs `ebgp-multihop 2` even though it shares subnet `10.88.0.0/29` with the Nexus SVI.',
          isCorrect: false,
          feedback:
            'Disproved: `ebgp-multihop` disables GTSM/TTL=1 protection and does not fix vPC peer-link packet drops when `layer3 peer-router` is absent.'
        },
        {
          id: 'nx267-h2',
          label: 'The firewall LACP hash algorithm is corrupted and sends packets to the wrong MAC.',
          isCorrect: false,
          feedback:
            'Disproved: LACP properly load-balances across both `N9K-1` and `N9K-2`; Nexus must handle peer-addressed routing packets arriving on either vPC leg.'
        },
        {
          id: 'nx267-h3',
          label: '`layer3 peer-router` is disabled under `vpc domain 80`, so dynamic routing packets (BGP) destined for `N9K-1` SVI that land on `N9K-2` get dropped across the peer-link instead of being routed cleanly.',
          isCorrect: true,
          feedback:
            'Exact match: `vPC layer3 peer-router : Disabled` + `Hold Timer Expired` when BGP frames hash onto the peer leg.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx267-a1',
            label: 'Enable `layer3 peer-router` under `vpc domain 80` on both `N9K-1` and `N9K-2` (keeping `peer-gateway` enabled) and verify `show vpc` + `show bgp ipv4 unicast summary` stay `Established`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: officially enables Nexus L3 routing protocol peering over vPC SVIs so BGP/OSPF traffic crossing either vPC member leg is forwarded reliably.'
          },
          {
            id: 'nx267-a2',
            label: 'Enable `disable-connected-check` and `ebgp-multihop 5` on `N9K-1` without configuring `layer3 peer-router`.',
            isSafe: false,
            feedback:
              'Incomplete/unsafe: `ebgp-multihop` does not resolve NX-OS vPC loop-avoidance drops for SVI-bound traffic and leaves peer-link forwarding unsupported for routing protocols.'
          },
          {
            id: 'nx267-a3',
            label: 'Shut down `Po88` member port on `N9K-2` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: destroys dual-homed firewall redundancy and halves transit capacity.'
          }
        ],
        preconditions: [
          'Verify `peer-gateway` is enabled and `N9K-1`/`N9K-2` run a supported NX-OS release for `layer3 peer-router` (e.g., CloudScale N9300/N9500).',
          'Confirm `Vlan88` is permitted on both `Po1` peer-link and `Po88`, and both switches have identical `layer3 peer-router` config.'
        ],
        riskWarning:
          'Add `layer3 peer-router` on both vPC peers in the same maintenance step and verify BGP/OSPF graceful restart or brief adjacency reset behavior during activation.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 80\n' +
          '  peer-gateway\n' +
          '  layer3 peer-router\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 80\n' +
          '  no layer3 peer-router\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-1# show vpc | include peer-gateway|peer-router\n' +
          'vPC peer-gateway                  : Enabled\n' +
          'vPC layer3 peer-router            : Enabled\n' +
          'N9K-1# show bgp ipv4 unicast summary | include 10.88.0.10\n' +
          '10.88.0.10  4  65200  1842  1839  0  0  00:12:44  128',
        preventionSummary:
          'Standardize `layer3 peer-router` alongside `peer-gateway` in vPC templates whenever firewalls, routers, or SD-WAN edges form BGP/OSPF adjacencies over vPC SVIs (or prefer dedicated non-vPC routed P2P L3 subinterfaces/ports when design allows).'
      }
    },
    uk: {
      title: 'Сеанс BGP із міжмережевим екраном поверх vPC SVI постійно рветься й втрачає маршрути під час перемикання',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Відмовостійкий кластер міжмережевого екрана (`FW-01`) будує eBGP напряму з обома `N9K-1` (`10.88.0.2`) і `N9K-2` (`10.88.0.3`) через vPC SVI `Vlan88`. Щоразу, коли LACP хешує BGP-пакети для `N9K-1` на плече `N9K-2`, сеанс eBGP із `N9K-1` падає з `Hold Timer Expired`.',
        reportedTopology:
          '`FW-01` (`10.88.0.10`, `Po88` LACP) <-> `N9K-1` (`Vlan88 10.88.0.2`) + `N9K-2` (`Vlan88 10.88.0.3`), `vpc domain 80`, `peer-gateway` увімкнено.',
        initialConstraints:
          'Не переводьте `FW-01` на одинарні non-vPC лінки й не ламайте резервування `Po88` LACP; стабілізуйте обидва сеанси eBGP поверх vPC.'
      },
      stage2Probes: [
        {
          id: 'nx267-p1',
          label: 'Перевірити `show running-config vpc`, `show vpc` і `show bgp ipv4 unicast summary` щодо `layer3 peer-router`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): самого `peer-gateway` НЕДОСТАТНЬО для динамічних протоколів маршрутизації (BGP/OSPF) через vPC peer-link без `layer3 peer-router`. Пакети від `FW-01` до SVI `N9K-1`, що потрапляють на `N9K-2`, наштовхуються на обмеження L3-пересилання через peer-link і відкидаються.'
        },
        {
          id: 'nx267-p2',
          label: 'Перевірити syslog на попередження vPC L3 і втрати BGP-пакетів через `Po1`',
          analysis:
            'Підтверджує, що keepalive BGP, які надходять на `N9K-2` для SVI `N9K-1` (`10.88.0.2`), ідуть через peer-link і відкидаються замість локальної маршрутизації на `N9K-2`.'
        },
        {
          id: 'nx267-p3',
          label: 'Виконати `show interface Po88 counters errors` на `N9K-1`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): фізичні лінки `Po88` не мають помилок L1/L2; проблема полягає в L3-маршрутизації поверх vPC без `layer3 peer-router`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx267-h1',
          label: '`FW-01` потребує `ebgp-multihop 2`, хоча ділить підмережу `10.88.0.0/29` із SVI Nexus.',
          feedback:
            'Спростовано: `ebgp-multihop` лише послаблює перевірку TTL=1 і не усуває відкидання пакетів на vPC peer-link за відсутності `layer3 peer-router`.'
        },
        {
          id: 'nx267-h2',
          label: 'Алгоритм хешування LACP на міжмережевому екрані пошкоджений і шле пакети на хибний MAC.',
          feedback:
            'Спростовано: LACP коректно балансує по обох лінках `N9K-1` і `N9K-2`; саме Nexus має обробляти маршрутні пакети сусіда на будь-якому плечі vPC.'
        },
        {
          id: 'nx267-h3',
          label: '`layer3 peer-router` вимкнено в `vpc domain 80`, тому пакети динамічної маршрутизації (BGP) до SVI `N9K-1`, що потрапляють на `N9K-2`, відкидаються на peer-link замість коректної маршрутизації.',
          feedback:
            'Точний збіг: `vPC layer3 peer-router : Disabled` + `Hold Timer Expired`, коли кадри BGP хешуються на сусідній порт.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx267-a1',
            label: 'Увімкнути `layer3 peer-router` у `vpc domain 80` на обох `N9K-1` і `N9K-2` (зберігаючи `peer-gateway`) та перевірити стабільність `show vpc` і `show bgp ipv4 unicast summary`.',
            feedback:
              'Затверджене детерміноване виправлення: офіційно активує маршрутизацію BGP/OSPF поверх vPC SVI, забезпечуючи надійне проходження сеансів через будь-який порт vPC.'
          },
          {
            id: 'nx267-a2',
            label: 'Додати `disable-connected-check` і `ebgp-multihop 5` на `N9K-1` без налаштування `layer3 peer-router`.',
            feedback:
              'Неповноцінно й небезпечно: `ebgp-multihop` не усуває відкидання loop-avoidance на vPC peer-link для трафіку до SVI.'
          },
          {
            id: 'nx267-a3',
            label: 'Назавжди вимкнути порт `Po88` на `N9K-2`.',
            feedback:
              'Порушує обмеження: знищує резервування міжмережевого екрана і вдвічі зменшує пропускну здатність.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `peer-gateway` увімкнено і `N9K-1`/`N9K-2` працюють на релізі NX-OS із підтримкою `layer3 peer-router`.',
          'Перевірте, що `Vlan88` дозволено на `Po1` peer-link і `Po88`, а конфігурація `layer3 peer-router` ідентична на обох вузлах.'
        ],
        riskWarning:
          'Додайте `layer3 peer-router` на обох сусідах vPC під час одного вікна змін і проконтролюйте коротку стабілізацію сеансів BGP/OSPF.',
        preventionSummary:
          'Стандартизуйте `layer3 peer-router` разом із `peer-gateway` у шаблонах vPC щоразу, коли екрани чи маршрутизатори будують BGP/OSPF через vPC SVI (або виділяйте окремі non-vPC L3-лінки).'
      }
    },
    pl: {
      title: 'Sesja BGP zapory nad SVI vPC niestabilnie rozłącza się i gubi trasy podczas przełączenia',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Redundantny klaster zapory (`FW-01`) zestawia eBGP bezpośrednio z oboma `N9K-1` (`10.88.0.2`) i `N9K-2` (`10.88.0.3`) nad vPC SVI `Vlan88`. Za każdym razem, gdy LACP kieruje pakiety BGP dla `N9K-1` na łącze `N9K-2`, sesja eBGP z `N9K-1` zrywa się z błędem `Hold Timer Expired`.',
        reportedTopology:
          '`FW-01` (`10.88.0.10`, `Po88` LACP) <-> `N9K-1` (`Vlan88 10.88.0.2`) + `N9K-2` (`Vlan88 10.88.0.3`), `vpc domain 80`, `peer-gateway` włączony.',
        initialConstraints:
          'Nie przenoś `FW-01` na pojedyncze łącza non-vPC ani nie psuj redundancji LACP na `Po88`; ustabilizuj obie sesje eBGP nad vPC.'
      },
      stage2Probes: [
        {
          id: 'nx267-p1',
          label: 'Sprawdź `show running-config vpc`, `show vpc` i `show bgp ipv4 unicast summary` pod kątem `layer3 peer-router`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): samo `peer-gateway` NIE obsługuje sesji dynamicznego routingu (BGP/OSPF) przez vPC peer-link bez `layer3 peer-router`. Pakiety z `FW-01` do SVI `N9K-1`, które trafią na `N9K-2`, są odrzucane przez ograniczenia przekazywania L3 na peer-linku.'
        },
        {
          id: 'nx267-p2',
          label: 'Sprawdź syslog pod kątem ostrzeżeń vPC L3 i odrzuceń pakietów BGP na `Po1`',
          analysis:
            'Potwierdza, że pakiety keepalive BGP trafiające na `N9K-2` dla SVI `N9K-1` (`10.88.0.2`) przechodzą przez peer-link i są odrzucane zamiast lokalnego routingu na `N9K-2`.'
        },
        {
          id: 'nx267-p3',
          label: 'Wykonaj `show interface Po88 counters errors` na `N9K-1`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): łącza fizyczne `Po88` nie mają błędów L1/L2; przyczyną jest brak `layer3 peer-router` dla routingu nad vPC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx267-h1',
          label: '`FW-01` wymaga `ebgp-multihop 2`, mimo że dzieli podsieć `10.88.0.0/29` z SVI przełącznika Nexus.',
          feedback:
            'Obalone: `ebgp-multihop` wyłącza jedynie kontrolę TTL=1 i nie usuwa odrzuceń na peer-linku vPC przy braku `layer3 peer-router`.'
        },
        {
          id: 'nx267-h2',
          label: 'Algorytm hashowania LACP na zaporze jest uszkodzony i wysyła pakiety pod zły adres MAC.',
          feedback:
            'Obalone: LACP prawidłowo rozkłada ruch na oba łącza `N9K-1` i `N9K-2`; to Nexus musi obsłużyć ruch routingu partnera na dowolnej nodze vPC.'
        },
        {
          id: 'nx267-h3',
          label: '`layer3 peer-router` jest wyłączony w `vpc domain 80`, więc pakiety protokołów routingu (BGP) dla SVI `N9K-1` trafiające na `N9K-2` są odrzucane na peer-linku zamiast poprawnego routingu.',
          feedback:
            'Dokładne dopasowanie: `vPC layer3 peer-router : Disabled` + `Hold Timer Expired` przy hashowaniu ramek BGP na drugą nogę.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx267-a1',
            label: 'Włącz `layer3 peer-router` w `vpc domain 80` na obu `N9K-1` i `N9K-2` (utrzymując `peer-gateway`) i potwierdź stabilność w `show vpc` oraz `show bgp ipv4 unicast summary`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: oficjalnie włącza routing BGP/OSPF nad SVI vPC, zapewniając niezawodną obsługę pakietów na obu nogach vPC.'
          },
          {
            id: 'nx267-a2',
            label: 'Dodaj `disable-connected-check` i `ebgp-multihop 5` na `N9K-1` bez włączania `layer3 peer-router`.',
            feedback:
              'Niepełne i niebezpieczne: `ebgp-multihop` nie eliminuje odrzuceń pętli na peer-linku vPC dla pakietów kierowanych do SVI.'
          },
          {
            id: 'nx267-a3',
            label: 'Wyłącz na stałe port członkowski `Po88` na `N9K-2`.',
            feedback:
              'Narusza ograniczenie: niszczy redundancję zapory i obcina pasmo tranzytowe o połowę.'
          }
        ],
        preconditions: [
          'Potwierdź włączenie `peer-gateway` oraz zgodność wersji NX-OS z `layer3 peer-router` na obu przełącznikach.',
          'Sprawdź, czy `Vlan88` jest dozwolona na `Po1` peer-link i `Po88`, a konfiguracja `layer3 peer-router` jest identyczna na obu węzłach.'
        ],
        riskWarning:
          'Włącz `layer3 peer-router` na obu partnerach vPC w jednym kroku zmiany i monitoruj krótką stabilizację sesji BGP/OSPF.',
        preventionSummary:
          'Standaryzuj `layer3 peer-router` razem z `peer-gateway` w szablonach vPC zawsze, gdy zapory lub routery zestawiają BGP/OSPF nad SVI vPC (lub wydzielaj dedykowane łącza L3 non-vPC).'
      }
    }
  });

  // 268. ARP/ND sync disabled causing multi-minute failover stall after reload
  addSim({
    id: 'nexus-sim-268',
    topicRef: 'cisco/nx5d2a-vpc-arp-nd-sync',
    en: {
      title: 'IPv4/IPv6 Clients Experience Multi-Minute Failover Stalls After vPC Peer Reload',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After `N9K-2` finishes booting and rejoins `vpc domain 60`, hundreds of idle VDI/DB hosts in VLANs 200–220 take up to 3–5 minutes to regain inbound reachability from the core, while actively chattering hosts recover immediately.',
        reportedTopology:
          'Core Spine (`4x ECMP` to `N9K-1`/`N9K-2`) -> `N9K-1` + `N9K-2` (`vpc domain 60`, `delay restore 45`, `SVI Vlan200–220` HSRP) -> `Po10–Po40`.',
        initialConstraints:
          'Do not shorten global ARP aging timeouts below 300s (to avoid broadcast storms across 6,000 endpoints); keep `delay restore 45` intact.'
      },
      stage2Probes: [
        {
          id: 'nx268-p1',
          label: 'Inspect `show running-config vpc` and compare `show ip arp` / `show ipv6 neighbor` counts between `N9K-1` and `N9K-2`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vpc | include synchronize\nshow ip arp summary\nshow ipv6 neighbor summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-2# show running-config vpc | include synchronize\n' +
            '! (empty — ip arp synchronize and ipv6 nd synchronize are disabled)\n' +
            'N9K-1# show ip arp summary | include Total\n' +
            'Total number of entries: 4280\n' +
            'N9K-2# show ip arp summary | include Total\n' +
            'Total number of entries: 312',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `ip arp synchronize` and `ipv6 nd synchronize` are omitted from `vpc domain 60`. After `N9K-2` reloads and advertises VLAN subnets via ECMP, inbound packets routed to `N9K-2` miss ARP/ND cache (`312` vs `4280` entries) and suffer CoPP glean drops for silent hosts until ARP resolves slowly.'
        },
        {
          id: 'nx268-p2',
          label: 'Check CoPP ARP glean / adjacency miss drop counters on `N9K-2` right after reload',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show policy-map interface control-plane | include glean|arp|violated',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'class-map copp-system-p-class-normal (ARP glean):\n' +
            '  conformed 184200 bytes; dropped 941200 bytes (violate)',
          analysis:
            'Confirms the burst of missing ARP resolutions on `N9K-2` saturates the CoPP glean rate limiter, extending silent-host stalls for minutes.'
        },
        {
          id: 'nx268-p3',
          label: 'Check `show hsrp brief` on `N9K-1` and `N9K-2`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show hsrp brief | include Vlan200|Vlan210',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Vlan200  200  110  Active  local  10.200.0.3 (N9K-1)\n' +
            'Vlan200  200  100  Standby 10.200.0.2 (N9K-2)',
          analysis:
            'Low-signal detour (+5 min MTTR): HSRP active/standby roles are healthy; both vPC peers route locally for HSRP vMAC via vPC active-active L3 forwarding.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx268-h1',
          label: '`ip arp synchronize` and `ipv6 nd synchronize` are not enabled under `vpc domain 60`, leaving `N9K-2` with an almost empty ARP/ND table after reload and causing CoPP glean drops for silent endpoints.',
          isCorrect: true,
          feedback:
            'Exact match: `4280` vs `312` ARP entries plus CoPP glean drops immediately explain why silent endpoints stall for minutes after peer reload.'
        },
        {
          id: 'nx268-h2',
          label: 'HSRP preemption failed on `N9K-1`, delaying VLAN 200 routing.',
          isCorrect: false,
          feedback:
            'Disproved: in NX-OS vPC, both HSRP Active and Standby forward L3 packets locally; preemption is unnecessary and unrelated to missing ARP entries.'
        },
        {
          id: 'nx268-h3',
          label: 'VDI hosts lack default gateways configured in DHCP.',
          isCorrect: false,
          feedback:
            'Disproved: hosts communicate normally before reload and recover after ARP re-learns.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx268-a1',
            label: 'Lower `ip arp timeout` to `30` seconds on every SVI.',
            isSafe: false,
            feedback:
              'Violates constraint and harms stability: aggressive 30s ARP aging across 4,280 endpoints floods the fabric with constant ARP broadcasts and still leaves a fresh reload empty.'
          },
          {
            id: 'nx268-a2',
            label: 'Remove ECMP from `N9K-2` SVIs by shutting down all SVIs on `N9K-2`.',
            isSafe: false,
            feedback:
              'Breaks active-active first-hop redundancy and overloads `N9K-1` / peer-link.'
          },
          {
            id: 'nx268-a3',
            label: 'Enable `ip arp synchronize` and `ipv6 nd synchronize` under `vpc domain 60` on both `N9K-1` and `N9K-2`, then verify bulk CFSoE ARP/ND table sync completes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: uses Cisco Fabric Services over Ethernet (CFSoE) across the peer-link to bulk-synchronize ARP and ND entries upon peer recovery before traffic shifts.'
          }
        ],
        preconditions: [
          'Verify `Po1` peer-link is healthy and `show cfs status` / vPC peer adjacency is `formed ok`.',
          'Apply `ip arp synchronize` and `ipv6 nd synchronize` identically on both `N9K-1` and `N9K-2`.'
        ],
        riskWarning:
          'Bulk ARP/ND sync sends control-plane CFSoE updates across `Po1` peer-link upon enablement or peer recovery; during high churn (>15k entries), monitor CPU briefly.',
        fixCommands:
          'configure terminal\n' +
          ' vpc domain 60\n' +
          '  ip arp synchronize\n' +
          '  ipv6 nd synchronize\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 60\n' +
          '  no ip arp synchronize\n' +
          '  no ipv6 nd synchronize\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-2# show running-config vpc | include synchronize\n' +
          '  ip arp synchronize\n' +
          '  ipv6 nd synchronize\n' +
          'N9K-2# show ip arp summary | include Total\n' +
          'Total number of entries: 4278',
        preventionSummary:
          'Include `ip arp synchronize` and `ipv6 nd synchronize` in every L3-over-vPC leaf baseline configuration and test peer reload convergence.'
      }
    },
    uk: {
      title: 'Клієнти IPv4/IPv6 зазнають багатихвилинних затримок перемикання після перезавантаження сусіда vPC',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після завершення завантаження `N9K-2` і повернення в `vpc domain 60` сотні тихих вузлів VDI/БД у VLAN 200–220 відновлюють вхідну досяжність із ядра лише за 3–5 хвилин, тоді як активні хости відновлюються миттєво.',
        reportedTopology:
          'Core Spine (`4x ECMP` до `N9K-1`/`N9K-2`) -> `N9K-1` + `N9K-2` (`vpc domain 60`, `delay restore 45`, `SVI Vlan200–220` HSRP) -> `Po10–Po40`.',
        initialConstraints:
          'Не зменшуйте глобальний таймер старіння ARP нижче 300 с (щоб уникнути широкомовних штормів на 6000 вузлів); збережіть `delay restore 45`.'
      },
      stage2Probes: [
        {
          id: 'nx268-p1',
          label: 'Перевірити `show running-config vpc` і порівняти кількість записів `show ip arp` / `show ipv6 neighbor` на `N9K-1` та `N9K-2`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `vpc domain 60` відсутні `ip arp synchronize` та `ipv6 nd synchronize`. Після перезавантаження `N9K-2` оголошує підмережі VLAN по ECMP, вхідні пакети не знаходять ARP/ND (`312` проти `4280`) і губляться в черзі CoPP glean для тихих хостів.'
        },
        {
          id: 'nx268-p2',
          label: 'Перевірити лічильники відкидань CoPP ARP glean на `N9K-2` одразу після перезавантаження',
          analysis:
            'Підтверджує, що сплеск нерозвʼязаних ARP на `N9K-2` переповнює обмежувач CoPP glean, затягуючи простої тихих вузлів на хвилини.'
        },
        {
          id: 'nx268-p3',
          label: 'Перевірити `show hsrp brief` на `N9K-1` і `N9K-2`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): ролі HSRP Active/Standby справні; обидва сусіди vPC локально маршрутизують трафік на HSRP vMAC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx268-h1',
          label: '`ip arp synchronize` та `ipv6 nd synchronize` не ввімкнено в `vpc domain 60`, через що `N9K-2` стартує з майже порожньою таблицею ARP/ND і отримує відкидання CoPP glean для тихих вузлів.',
          feedback:
            'Точний збіг: `4280` проти `312` записів ARP і відкидання CoPP glean напряму пояснюють багатихвилинні затримки після перезавантаження сусіда.'
        },
        {
          id: 'nx268-h2',
          label: 'На `N9K-1` не спрацював HSRP preemption, що затримало маршрутизацію VLAN 200.',
          feedback:
            'Спростовано: у NX-OS vPC і Active, і Standby локально маршрутизують L3-пакети; preemption не потрібен і не впливає на порожній ARP.'
        },
        {
          id: 'nx268-h3',
          label: 'Хости VDI не отримали шлюз за замовчуванням через DHCP.',
          feedback:
            'Спростовано: до перезавантаження вузли працювали нормально і відновлюються після повторного вивчення ARP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx268-a1',
            label: 'Знизити `ip arp timeout` до `30` секунд на кожному SVI.',
            feedback:
              'Порушує обмеження і шкодить стабільності: агресивне 30-секундне старіння на 4280 вузлах спричинить ARP-шторм і все одно залишить таблицю порожньою після перезавантаження.'
          },
          {
            id: 'nx268-a2',
            label: 'Прибрати ECMP на `N9K-2`, вимкнувши всі SVI на `N9K-2`.',
            feedback:
              'Ламає active-active резервування першого переходу й перевантажує `N9K-1` та peer-link.'
          },
          {
            id: 'nx268-a3',
            label: 'Увімкнути `ip arp synchronize` і `ipv6 nd synchronize` у `vpc domain 60` на обох `N9K-1` і `N9K-2`, потім перевірити завершення синхронізації таблиць через CFSoE.',
            feedback:
              'Затверджене детерміноване виправлення: використовує CFSoE через peer-link для пакетної синхронізації записів ARP/ND одразу після відновлення сусіда.'
          }
        ],
        preconditions: [
          'Перевірте, що peer-link `Po1` справний і сусідство vPC перебуває у стані `formed ok`.',
          'Застосуйте `ip arp synchronize` та `ipv6 nd synchronize` однаково на обох `N9K-1` і `N9K-2`.'
        ],
        riskWarning:
          'Пакетна синхронізація ARP/ND надсилає службові оновлення CFSoE через `Po1` при ввімкненні чи відновленні сусіда; при >15 тис. записів коротко проконтролюйте CPU.',
        preventionSummary:
          'Додайте `ip arp synchronize` та `ipv6 nd synchronize` у базову конфігурацію всіх вузлів L3-over-vPC і тестуйте збіжність при перезавантаженні сусіда.'
      }
    },
    pl: {
      title: 'Klienci IPv4/IPv6 doświadczają kilkuminutowych przestojów po restarcie partnera vPC',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po zakończeniu rozruchu `N9K-2` i powrocie do `vpc domain 60` setki mało aktywnych hostów VDI/DB w sieciach VLAN 200–220 odzyskują osiągalność z rdzenia dopiero po 3–5 minutach, podczas gdy aktywne hosty wracają natychmiast.',
        reportedTopology:
          'Core Spine (`4x ECMP` do `N9K-1`/`N9K-2`) -> `N9K-1` + `N9K-2` (`vpc domain 60`, `delay restore 45`, `SVI Vlan200–220` HSRP) -> `Po10–Po40`.',
        initialConstraints:
          'Nie skracaj globalnego czasu wygasania ARP poniżej 300 s (aby uniknąć burz rozgłoszeniowych na 6000 hostów); zachowaj `delay restore 45`.'
      },
      stage2Probes: [
        {
          id: 'nx268-p1',
          label: 'Sprawdź `show running-config vpc` i porównaj liczby `show ip arp` / `show ipv6 neighbor` między `N9K-1` a `N9K-2`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `vpc domain 60` brakuje `ip arp synchronize` oraz `ipv6 nd synchronize`. Po restarcie `N9K-2` ogłasza podsieci VLAN przez ECMP, ruch przychodzący nie znajduje wpisów ARP/ND (`312` vs `4280`) i jest odrzucany w kolejce CoPP glean.'
        },
        {
          id: 'nx268-p2',
          label: 'Sprawdź liczniki odrzuceń CoPP ARP glean na `N9K-2` bezpośrednio po restarcie',
          analysis:
            'Potwierdza, że fala brakujących zapytań ARP na `N9K-2` wysyca limit CoPP glean, wydłużając niedostępność cichych hostów do kilku minut.'
        },
        {
          id: 'nx268-p3',
          label: 'Sprawdź `show hsrp brief` na `N9K-1` i `N9K-2`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): role HSRP Active/Standby są zdrowe; oba przełączniki vPC lokalnie routują ruch na vMAC HSRP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx268-h1',
          label: '`ip arp synchronize` oraz `ipv6 nd synchronize` nie są włączone w `vpc domain 60`, przez co `N9K-2` wraca z niemal pustą tablicą ARP/ND i traci pakiety przez limity CoPP glean.',
          feedback:
            'Dokładne dopasowanie: `4280` vs `312` wpisów ARP oraz odrzucenia CoPP glean wyjaśniają wielominutowe zacięcia cichych hostów po restarcie partnera.'
        },
        {
          id: 'nx268-h2',
          label: 'Na `N9K-1` zawiodło wywłaszczenie HSRP, opóźniając routing w VLAN 200.',
          feedback:
            'Obalone: w NX-OS vPC zarówno Active, jak i Standby lokalnie przekazują pakiety L3; preemption nie ma związku z brakującymi wpisami ARP.'
        },
        {
          id: 'nx268-h3',
          label: 'Hosty VDI nie mają skonfigurowanych bram domyślnych w DHCP.',
          feedback:
            'Obalone: hosty działają poprawnie przed restartem i odzyskują łączność po ponownym nauczeniu ARP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx268-a1',
            label: 'Obniż `ip arp timeout` do `30` sekund na każdym SVI.',
            feedback:
              'Narusza ograniczenie i szkodzi stabilności: agresywne wygasanie ARP co 30 s dla 4280 hostów wywoła burze ARP i nadal pozostawi pustą tablicę po restarcie.'
          },
          {
            id: 'nx268-a2',
            label: 'Wyłącz wszystkie SVI na `N9K-2`, aby usunąć ECMP.',
            feedback:
              'Niszczy redundancję bramy active-active i przeciąża `N9K-1` oraz peer-link.'
          },
          {
            id: 'nx268-a3',
            label: 'Włącz `ip arp synchronize` oraz `ipv6 nd synchronize` w `vpc domain 60` na obu `N9K-1` i `N9K-2`, a następnie zweryfikuj synchronizację tablic przez CFSoE.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wykorzystuje CFSoE przez peer-link do zbiorczej synchronizacji wpisów ARP/ND po odtworzeniu partnera.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że peer-link `Po1` jest sprawny, a sąsiedztwo vPC ma status `formed ok`.',
          'Skonfiguruj `ip arp synchronize` oraz `ipv6 nd synchronize` identycznie na obu `N9K-1` i `N9K-2`.'
        ],
        riskWarning:
          'Zbiorcza synchronizacja ARP/ND przesyła aktualizacje sterujące CFSoE przez `Po1` przy włączeniu lub powrocie partnera; przy >15 tys. wpisów obserwuj chwilowo CPU.',
        preventionSummary:
          'Uwzględnij `ip arp synchronize` i `ipv6 nd synchronize` w bazowym szablonie L3-over-vPC oraz testuj zbieżność po restarcie partnera.'
      }
    }
  });

  // 269. Missing peer-switch causing STP TCN broadcast floods on reload
  addSim({
    id: 'nexus-sim-269',
    topicRef: 'cisco/nx5d2a-vpc-peer-switch',
    en: {
      title: 'Brief L2 Broadcast Storms and Rapid-PVST Reconversions Occur on Every vPC Primary Reload',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Each time the primary vPC switch (`N9K-1`) reloads, downstream blade chassis switches connected via `Po10–Po20` experience a 2–3 second micro-outage with bursts of unknown unicast flooding and syslog Rapid-PVST TCN storms.',
        reportedTopology:
          '`N9K-1` (STP Root Primary, priority `4096`) + `N9K-2` (STP priority `4096`, `vpc domain 90`) <-> `Po10–Po20` downstream Cisco UCS/blade switches.',
        initialConstraints:
          'Keep Rapid-PVST active as required by the downstream blade switches; eliminate STP root bridge MAC transitions during primary reload.'
      },
      stage2Probes: [
        {
          id: 'nx269-p1',
          label: 'Inspect `show spanning-tree vlan 100` on `N9K-1`, `N9K-2`, and `show running-config vpc`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config vpc\nshow spanning-tree vlan 100 | include Root|Bridge|Po10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show running-config vpc\n' +
            'vpc domain 90\n' +
            '  role priority 100\n' +
            '  peer-gateway\n' +
            '! Note: peer-switch is NOT configured\n' +
            'N9K-1# show spanning-tree vlan 100 | include Root|Bridge\n' +
            '  Root ID    Priority    4196  Address  00de.fb11.1101\n' +
            '  Bridge ID  Priority    4196  Address  00de.fb11.1101\n' +
            'N9K-2# show spanning-tree vlan 100 | include Root|Bridge\n' +
            '  Root ID    Priority    4196  Address  00de.fb11.1101\n' +
            '  Bridge ID  Priority    4196  Address  00de.fb11.2202',
          analysis:
            'High-signal isolation (+2 min MTTR): `peer-switch` is missing! `N9K-1` and `N9K-2` advertise different STP Bridge IDs (`00de.fb11.1101` vs `2202`). When `N9K-1` reloads, downstream switches see the STP Root ID change to `N9K-2`, triggering Rapid-PVST root reconversion and MAC table flushes (TCNs).'
        },
        {
          id: 'nx269-p2',
          label: 'Inspect syslog STP TCN history during the last `N9K-1` reload window',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show spanning-tree detail | include Topology Change|occurred',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'VLAN0100: Number of topology changes 48 last change occurred 04:12:08 ago from Po10',
          analysis:
            'Confirms Rapid-PVST topology change storms across vPC trunks whenever the STP root owner reloads.'
        },
        {
          id: 'nx269-p3',
          label: 'Inspect `show interface Po10` LACP counters on `N9K-2`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show lacp interface port-channel10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/10 is in Po10 (up, LACP actor/partner synchronized)',
          analysis:
            'Low-signal detour (+5 min MTTR): LACP remains synchronized; the 2–3s flooding storm is caused by Rapid-PVST root bridge transition.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx269-h1',
          label: 'Downstream blade switches lack `spanning-tree portfast` on server ports.',
          isCorrect: false,
          feedback:
            'Disproved: the TCN and flooding storm occurs specifically when `N9K-1` reloads and `N9K-2` takes over STP Root ID.'
        },
        {
          id: 'nx269-h2',
          label: '`peer-switch` is missing in `vpc domain 90`, so `N9K-1` and `N9K-2` advertise separate STP Bridge IDs and force downstream Rapid-PVST root reconversion and TCN MAC flushes on primary reload.',
          isCorrect: true,
          feedback:
            'Exact match: different Bridge IDs (`1101` vs `2202`) without `peer-switch` guarantee a Root ID change and TCN storm whenever `N9K-1` reloads.'
        },
        {
          id: 'nx269-h3',
          label: 'vPC `delay restore` is set too high, delaying LACP convergence.',
          isCorrect: false,
          feedback:
            'Disproved: LACP stays up on `N9K-2`; the disruption occurs right at primary departure due to STP Bridge ID shift.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx269-a1',
            label: 'Disable Spanning Tree globally (`no spanning-tree vlan 1-3967`) on both Nexus switches.',
            isSafe: false,
            feedback:
              'Violates constraint and dangerous: removing STP on L2 trunks to downstream blade switches creates instant catastrophic broadcast storms on any miswire.'
          },
          {
            id: 'nx269-a2',
            label: 'Configure identical STP priority (`spanning-tree vlan 1-3967 priority 4096`) and enable `peer-switch` under `vpc domain 90` on both `N9K-1` and `N9K-2` during a brief window so both advertise the same vPC system-MAC as STP Root.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `peer-switch` unifies both peers behind a single virtual STP Root Bridge ID (`0023.04ee.be5a`), eliminating STP root shifts and TCN storms during primary reloads.'
          },
          {
            id: 'nx269-a3',
            label: 'Configure `spanning-tree bpdufilter enable` on `Po10–Po20` facing the blade switches.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: blinds STP loop detection across multi-chassis trunks.'
          }
        ],
        preconditions: [
          'Ensure `spanning-tree vlan ... priority` is identical on both `N9K-1` and `N9K-2` (mandatory when enabling `peer-switch`).',
          'Schedule a brief maintenance window because enabling `peer-switch` changes the active STP Root Bridge MAC once to the vPC system-MAC.'
        ],
        riskWarning:
          'Enabling `peer-switch` causes a one-time STP Root Bridge ID change to the shared vPC system-MAC (~1–2s TCN convergence at enablement); once active, future primary reloads avoid Root ID transitions.',
        fixCommands:
          'configure terminal\n' +
          ' spanning-tree vlan 1-3967 priority 4096\n' +
          ' vpc domain 90\n' +
          '  peer-switch\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vpc domain 90\n' +
          '  no peer-switch\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-1# show spanning-tree vlan 100 | include Root|Bridge\n' +
          '  Root ID    Priority    4196  Address  0023.04ee.be5a\n' +
          '  Bridge ID  Priority    4196  Address  0023.04ee.be5a\n' +
          'N9K-2# show spanning-tree vlan 100 | include Root|Bridge\n' +
          '  Root ID    Priority    4196  Address  0023.04ee.be5a\n' +
          '  Bridge ID  Priority    4196  Address  0023.04ee.be5a',
        preventionSummary:
          'Enforce `peer-switch` alongside symmetric STP root priorities (`4096` or `8192`) in all Nexus vPC pair baselines.'
      }
    },
    uk: {
      title: 'Короткі широкомовні L2-шторми та реконвергенції Rapid-PVST виникають при кожному перезавантаженні vPC Primary',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щоразу, коли первинний комутатор vPC (`N9K-1`) перезавантажується, підключені через `Po10–Po20` комутатори блейд-шасі зазнають 2–3-секундного мікрозбою зі сплесками unknown unicast flooding та штормами Rapid-PVST TCN.',
        reportedTopology:
          '`N9K-1` (STP Root Primary, пріоритет `4096`) + `N9K-2` (STP пріоритет `4096`, `vpc domain 90`) <-> `Po10–Po20` блейд-комутатори Cisco UCS.',
        initialConstraints:
          'Збережіть активний Rapid-PVST згідно з вимогами блейд-шасі; усуньте зміну MAC-адреси кореневого моста STP під час перезавантаження primary.'
      },
      stage2Probes: [
        {
          id: 'nx269-p1',
          label: 'Перевірити `show spanning-tree vlan 100` на `N9K-1`, `N9K-2` і `show running-config vpc`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): бракує `peer-switch`! `N9K-1` і `N9K-2` оголошують різні STP Bridge ID (`00de.fb11.1101` проти `2202`). Коли `N9K-1` перезавантажується, нижчі комутатори бачать зміну STP Root ID на `N9K-2`, що запускає перерахунок Rapid-PVST і скидання таблиць MAC (TCN).'
        },
        {
          id: 'nx269-p2',
          label: 'Перевірити історію STP TCN під час останнього вікна перезавантаження `N9K-1`',
          analysis:
            'Підтверджує шторми змін топології Rapid-PVST на транках vPC щоразу при перезавантаженні власника STP root.'
        },
        {
          id: 'nx269-p3',
          label: 'Перевірити лічильники LACP `show lacp interface port-channel10` на `N9K-2`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): LACP залишається синхронізованим; 2–3-секундне затоплення викликане саме зміною кореневого моста Rapid-PVST.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx269-h1',
          label: 'На нижніх блейд-комутаторах бракує `spanning-tree portfast` на серверних портах.',
          feedback:
            'Спростовано: TCN і шторми виникають саме в момент перезавантаження `N9K-1` та зміни STP Root ID на `N9K-2`.'
        },
        {
          id: 'nx269-h2',
          label: 'У `vpc domain 90` відсутній `peer-switch`, тому `N9K-1` і `N9K-2` оголошують різні STP Bridge ID і змушують нижні комутатори перебудовувати Rapid-PVST та очищати MAC-таблиці при перезавантаженні primary.',
          feedback:
            'Точний збіг: різні Bridge ID (`1101` проти `2202`) без `peer-switch` неминуче спричиняють зміну Root ID та шторми TCN.'
        },
        {
          id: 'nx269-h3',
          label: 'Таймер vPC `delay restore` завеликий і затримує збіжність LACP.',
          feedback:
            'Спростовано: LACP працює на `N9K-2`; збій стається саме при відході primary через зміну STP Bridge ID.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx269-a1',
            label: 'Налаштувати однаковий пріоритет STP (`spanning-tree vlan 1-3967 priority 4096`) і ввімкнути `peer-switch` у `vpc domain 90` на обох `N9K-1` і `N9K-2` у коротке вікно робіт, щоб обидва оголошували спільний vPC system-MAC як STP Root.',
            feedback:
              'Затверджене детерміноване виправлення: `peer-switch` обʼєднує обидва вузли за єдиним віртуальним STP Root Bridge ID (`0023.04ee.be5a`), прибираючи зміну кореня і шторми TCN при перезавантаженні primary.'
          },
          {
            id: 'nx269-a2',
            label: 'Вимкнути Spanning Tree глобально (`no spanning-tree vlan 1-3967`) на обох комутаторах Nexus.',
            feedback:
              'Порушує обмеження й небезпечно: вимкнення STP на транках до блейд-шасі призведе до миттєвих петель при найменшій помилці комутації.'
          },
          {
            id: 'nx269-a3',
            label: 'Увімкнути `spanning-tree bpdufilter enable` на `Po10–Po20` у бік блейд-комутаторів.',
            feedback:
              'Небезпечний антипатерн: осліплює виявлення L2-петель на транках між шасі.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `spanning-tree vlan ... priority` ідентичний на обох `N9K-1` і `N9K-2` (обовʼязково для `peer-switch`).',
          'Заплануйте коротке вікно робіт, оскільки ввімкнення `peer-switch` одноразово змінить активний MAC кореня STP на vPC system-MAC.'
        ],
        riskWarning:
          'Активація `peer-switch` спричинить одноразову зміну STP Root Bridge ID на спільний vPC system-MAC (~1–2 с конвергенції TCN); надалі перезавантаження primary минатимуть без зміни Root ID.',
        preventionSummary:
          'Закріпіть `peer-switch` разом із симетричними пріоритетами кореня STP у базовій конфігурації кожної пари Nexus vPC.'
      }
    },
    pl: {
      title: 'Krótkie burze rozgłoszeniowe L2 i rekonwergencje Rapid-PVST występują przy każdym restarcie vPC Primary',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy przełącznik primary vPC (`N9K-1`) restartuje się, podłączone przez `Po10–Po20` przełączniki kaset blade doświadczają 2–3-sekundowej mikroawarii z falami zalewania unknown unicast oraz burzami TCN Rapid-PVST.',
        reportedTopology:
          '`N9K-1` (STP Root Primary, priorytet `4096`) + `N9K-2` (STP priorytet `4096`, `vpc domain 90`) <-> `Po10–Po20` przełączniki blade Cisco UCS.',
        initialConstraints:
          'Utrzymaj aktywny Rapid-PVST zgodnie z wymogami przełączników blade; wyeliminuj zmianę adresu MAC mostu głównego STP podczas restartu primary.'
      },
      stage2Probes: [
        {
          id: 'nx269-p1',
          label: 'Sprawdź `show spanning-tree vlan 100` na `N9K-1`, `N9K-2` oraz `show running-config vpc`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): brakuje `peer-switch`! `N9K-1` i `N9K-2` rozgłaszają różne STP Bridge ID (`00de.fb11.1101` vs `2202`). Gdy `N9K-1` się restartuje, przełączniki niższej warstwy widzą zmianę STP Root ID na `N9K-2`, co wywołuje przeliczenie Rapid-PVST i czyszczenie tablic MAC (TCN).'
        },
        {
          id: 'nx269-p2',
          label: 'Sprawdź historię zdarzeń STP TCN w trakcie ostatniego restartu `N9K-1`',
          analysis:
            'Potwierdza burze zmian topologii Rapid-PVST na trunkach vPC przy każdym restarcie właściciela root STP.'
        },
        {
          id: 'nx269-p3',
          label: 'Sprawdź liczniki LACP `show lacp interface port-channel10` na `N9K-2`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): LACP pozostaje zsynchronizowany; 2–3-sekundowe zalewanie wynika ze zmiany mostu głównego Rapid-PVST.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx269-h1',
          label: 'Przełączniki blade nie mają `spanning-tree portfast` na portach serwerowych.',
          feedback:
            'Obalone: TCN i zalewanie występują dokładnie wtedy, gdy restartuje się `N9K-1` i STP Root ID przechodzi na `N9K-2`.'
        },
        {
          id: 'nx269-h2',
          label: 'Brak `peer-switch` w `vpc domain 90` powoduje, że `N9K-1` i `N9K-2` rozgłaszają różne STP Bridge ID i wymuszają rekonwergencję Rapid-PVST oraz czyszczenie tablic MAC przy restarcie primary.',
          feedback:
            'Dokładne dopasowanie: różne Bridge ID (`1101` vs `2202`) bez `peer-switch` wymuszają zmianę Root ID i burze TCN przy restarcie `N9K-1`.'
        },
        {
          id: 'nx269-h3',
          label: 'Timer vPC `delay restore` jest za wysoki i opóźnia zbieżność LACP.',
          feedback:
            'Obalone: LACP pozostaje podniesiony na `N9K-2`; zakłócenie pojawia się przy wyjściu primary wskutek zmiany STP Bridge ID.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx269-a1',
            label: 'Ustaw identyczny priorytet STP (`spanning-tree vlan 1-3967 priority 4096`) i włącz `peer-switch` w `vpc domain 90` na obu `N9K-1` i `N9K-2` podczas krótkiego okna, aby oba rozgłaszały wspólny vPC system-MAC jako STP Root.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `peer-switch` ujednolica oba węzły za jednym wirtualnym STP Root Bridge ID (`0023.04ee.be5a`), eliminując zmiany root i burze TCN podczas restartów primary.'
          },
          {
            id: 'nx269-a2',
            label: 'Wyłącz globalnie Spanning Tree (`no spanning-tree vlan 1-3967`) na obu przełącznikach Nexus.',
            feedback:
              'Narusza ograniczenie i jest groźne: wyłączenie STP na trunkach do kaset blade grozi natychmiastową pętlą przy błędzie okablowania.'
          },
          {
            id: 'nx269-a3',
            label: 'Włącz `spanning-tree bpdufilter enable` na `Po10–Po20` w stronę przełączników blade.',
            feedback:
              'Niebezpieczny antywzorzec: wyłącza detekcję pętli STP na trunkach między obudowami.'
          }
        ],
        preconditions: [
          'Zapewnij identyczną wartość `spanning-tree vlan ... priority` na `N9K-1` i `N9K-2` (wymagane przed włączeniem `peer-switch`).',
          'Zaplanuj krótkie okno prac, gdyż włączenie `peer-switch` jednorazowo zmieni aktywny MAC korzenia STP na vPC system-MAC.'
        ],
        riskWarning:
          'Włączenie `peer-switch` wywołuje jednorazową zmianę STP Root Bridge ID na wspólny vPC system-MAC (~1–2 s zbieżności TCN); późniejsze restarty primary nie powodują już przełączeń Root ID.',
        preventionSummary:
          'Wymagaj `peer-switch` wraz z symetrycznym priorytetem korzenia STP w bazowej konfiguracji każdej pary Nexus vPC.'
      }
    }
  });

  // 270. Duplicate vPC domain ID across back-to-back vPC pairs
  addSim({
    id: 'nexus-sim-270',
    topicRef: 'cisco/nx5d2a-vpc-domain-architecture',
    en: {
      title: 'Two vPC Pairs in the Same Fabric Randomly Drop Cross-Pair Trunk Traffic',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After interconnecting an Aggregation vPC pair (`AGG-1/2`) to a new Access vPC pair (`ACC-1/2`) via a 4-link back-to-back vPC trunk (`Po50`), LACP members flap unpredictably and syslog reports LACP partner MAC collisions.',
        reportedTopology:
          '`AGG-1/AGG-2` (`Po50`, `vpc 50`) <== 4x 25G Back-to-Back vPC ==> `ACC-1/ACC-2` (`Po50`, `vpc 50`).',
        initialConstraints:
          'Maintain back-to-back dual-homed LACP across both pairs; avoid dropping active VLANs on `AGG-1/2`.'
      },
      stage2Probes: [
        {
          id: 'nx270-p1',
          label: 'Run `show vpc` and `show lacp neighbor` on both `AGG-1` and `ACC-1` to compare vPC domain IDs and System-MACs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc | include domain|System-MAC\nshow lacp system-identifier',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'AGG-1# show vpc | include domain|System-MAC\n' +
            'vPC domain id                     : 10\n' +
            'vPC system-mac                    : 00:23:04:ee:be:0a\n' +
            'ACC-1# show vpc | include domain|System-MAC\n' +
            'vPC domain id                     : 10\n' +
            'vPC system-mac                    : 00:23:04:ee:be:0a',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `AGG-1/2` and `ACC-1/2` were configured with `vpc domain 10`! NX-OS derives `vPC system-mac` deterministically from the domain ID (`00:23:04:ee:be:0a` = hex `0a` = `10`). Identical LACP system-IDs on both sides of a back-to-back vPC trunk cause LACP loopback/partner collisions and flapping.'
        },
        {
          id: 'nx270-p2',
          label: 'Check syslog on `ACC-1` for LACP duplicate system-id or loopback detection messages',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show logging logfile | include LACP|SYSTEM|LOOP|Po50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%LACP-4-PARTNER_SYSID_CONFLICT: Eth1/47 partner system-id 0023.04ee.be0a matches local system-id',
          analysis:
            'Confirms LACP rejects partner PDUs on `Po50` because `ACC-1/2` receives its own `vPC system-mac` from `AGG-1/2`.'
        },
        {
          id: 'nx270-p3',
          label: 'Verify `show vlan brief` for VLAN existence on `AGG-1` and `ACC-1`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vlan brief | include active',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '100  PROD_APP  active  Po50\n' +
            '110  PROD_DB   active  Po50',
          analysis:
            'Low-signal detour (+5 min MTTR): VLANs are created; the collision is at the vPC domain/LACP system-ID layer.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx270-h1',
          label: 'The 4x25G trunk needs `lacp rate fast` enabled on `AGG-1/2` only.',
          isCorrect: false,
          feedback:
            'Disproved: LACP rate mismatch slows recovery, whereas `%LACP-4-PARTNER_SYSID_CONFLICT` proves identical `00:23:04:ee:be:0a` system-MACs.'
        },
        {
          id: 'nx270-h2',
          label: 'Both `AGG-1/2` and `ACC-1/2` use `vpc domain 10`, generating identical derived `vPC system-mac` (`00:23:04:ee:be:0a`) values across the back-to-back vPC trunk and causing LACP system-ID conflicts.',
          isCorrect: true,
          feedback:
            'Exact match: `vPC system-mac 00:23:04:ee:be:0a` is derived from `domain 10` on both pairs; unique domain IDs are mandatory for adjacent/back-to-back vPC pairs.'
        },
        {
          id: 'nx270-h3',
          label: 'Back-to-back vPC requires `peer-gateway` to be disabled on `ACC-1/2`.',
          isCorrect: false,
          feedback:
            'Disproved: `peer-gateway` handles L3 router-MAC optimization and does not cause LACP partner system-ID collisions.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx270-a1',
            label: 'Change `vpc domain` on `AGG-1/2` without a maintenance window while keeping `ACC-1/2` at `domain 10`.',
            isSafe: false,
            feedback:
              'Too disruptive: changing `vpc domain` on the production `AGG-1/2` pair flaps every downstream vPC across the entire pod.'
          },
          {
            id: 'nx270-a2',
            label: 'Reassign the new access pair `ACC-1/ACC-2` to a unique `vpc domain 20` (yielding `00:23:04:ee:be:14`) inside a controlled window, verify `Po50` LACP synchronization, and confirm unique `system-mac` per domain.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: assigns a globally unique `vpc domain` (`20`) to the new access pair, immediately clearing the LACP system-ID collision without touching production `AGG-1/2`.'
          },
          {
            id: 'nx270-a3',
            label: 'Switch `Po50` to `channel-group 50 mode on` (static EtherChannel) to ignore LACP system-IDs.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: static `mode on` removes LACP miswire detection and still risks L2 MAC/STP `00:23:04:ee:be:0a` bridge-ID collisions if `peer-switch` is active.'
          }
        ],
        preconditions: [
          'Verify `vpc domain 20` is unused anywhere else in the L2/vPC fabric via IPAM/CMDB.',
          'Schedule a brief change window for `ACC-1/2` because changing `vpc domain` reloads or resets vPC port-channels on `ACC-1/2`.'
        ],
        riskWarning:
          'Changing `vpc domain 10` to `20` on `ACC-1/2` briefly drops all vPCs on `ACC-1/2` during peer-link re-formation; stage `ACC-2` and `ACC-1` back-to-back cleanly.',
        fixCommands:
          '! On ACC-1 and ACC-2 during change window (record existing vpc domain config first):\n' +
          'configure terminal\n' +
          ' no vpc domain 10\n' +
          ' vpc domain 20\n' +
          '  peer-switch\n' +
          '  peer-gateway\n' +
          '  role priority 100\n' +
          '  peer-keepalive destination 10.255.20.2 source 10.255.20.1 vrf management\n' +
          '  delay restore 45\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no vpc domain 20\n' +
          ' vpc domain 10\n' +
          '  ...\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'ACC-1# show vpc | include domain|System-MAC\n' +
          'vPC domain id                     : 20\n' +
          'vPC system-mac                    : 00:23:04:ee:be:14\n' +
          'ACC-1# show port-channel summary | include Po50\n' +
          '50  Po50(SU)  Eth  LACP  Eth1/47(P) Eth1/48(P)',
        preventionSummary:
          'Track all vPC domain IDs (`1–1000`) centrally in NetBox/DCIM so every leaf/agg pair receives a unique `vpc domain` ID (and never overlaps in back-to-back or multi-pod L2 fabrics).'
      }
    },
    uk: {
      title: 'Дві пари vPC в одній фабриці випадково втрачають транковий трафік між парами',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після зʼєднання пари Aggregation vPC (`AGG-1/2`) із новою парою Access vPC (`ACC-1/2`) через 4-лінковий back-to-back vPC транк (`Po50`) порти LACP непередбачувано рвуться, а syslog повідомляє про колізії MAC партнера LACP.',
        reportedTopology:
          '`AGG-1/AGG-2` (`Po50`, `vpc 50`) <== 4x 25G Back-to-Back vPC ==> `ACC-1/ACC-2` (`Po50`, `vpc 50`).',
        initialConstraints:
          'Збережіть двосторонній LACP між обома парами; не переривайте чинні робочі VLAN на `AGG-1/2`.'
      },
      stage2Probes: [
        {
          id: 'nx270-p1',
          label: 'Виконати `show vpc` і `show lacp system-identifier` на `AGG-1` та `ACC-1` для порівняння ID доменів і System-MAC',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидві пари `AGG-1/2` та `ACC-1/2` налаштовані з `vpc domain 10`! NX-OS обчислює `vPC system-mac` безпосередньо з номера домену (`00:23:04:ee:be:0a` = hex `0a` = `10`). Однакові системні ID LACP з обох боків back-to-back транка спричиняють колізії партнера.'
        },
        {
          id: 'nx270-p2',
          label: 'Перевірити syslog на `ACC-1` на повідомлення про дублікат system-id LACP',
          analysis:
            'Підтверджує, що LACP відхиляє LACPDU на `Po50`, оскільки `ACC-1/2` отримує власний `vPC system-mac` від `AGG-1/2`.'
        },
        {
          id: 'nx270-p3',
          label: 'Перевірити `show vlan brief` щодо наявності VLAN на `AGG-1` та `ACC-1`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): VLAN створено; колізія відбувається на рівні домену vPC і system-ID LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx270-h1',
          label: 'Транк 4x25G потребує ввімкнення `lacp rate fast` лише на `AGG-1/2`.',
          feedback:
            'Спростовано: швидкість LACP не пояснює `%LACP-4-PARTNER_SYSID_CONFLICT` із ідентичним `00:23:04:ee:be:0a`.'
        },
        {
          id: 'nx270-h2',
          label: 'Обидві пари `AGG-1/2` і `ACC-1/2` використовують `vpc domain 10`, генеруючи ідентичні похідні `vPC system-mac` (`00:23:04:ee:be:0a`) на back-to-back транку vPC, що спричиняє конфлікт system-ID LACP.',
          feedback:
            'Точний збіг: `vPC system-mac 00:23:04:ee:be:0a` утворено з `domain 10` на обох парах; суміжні пари vPC мусять мати унікальні номери доменів.'
        },
        {
          id: 'nx270-h3',
          label: 'Back-to-back vPC вимагає вимкнення `peer-gateway` на `ACC-1/2`.',
          feedback:
            'Спростовано: `peer-gateway` відповідає за L3-маршрутизацію і не викликає колізій system-ID LACP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx270-a1',
            label: 'Змінити `vpc domain` на `AGG-1/2` без вікна робіт, залишивши `ACC-1/2` на `domain 10`.',
            feedback:
              'Надто руйнівно: зміна `vpc domain` на робочому ядрі `AGG-1/2` перерве всі підключені vPC у поді.'
          },
          {
            id: 'nx270-a2',
            label: 'Перевести нову пару `ACC-1/ACC-2` на унікальний `vpc domain 20` (`00:23:04:ee:be:14`) у контрольованому вікні змін, перевірити синхронізацію LACP на `Po50` та унікальність `system-mac`.',
            feedback:
              'Затверджене детерміноване виправлення: надає новій парі доступу унікальний `vpc domain` (`20`), усуваючи колізію LACP без впливу на `AGG-1/2`.'
          },
          {
            id: 'nx270-a3',
            label: 'Перемкнути `Po50` у `channel-group 50 mode on` (статичний EtherChannel), щоб ігнорувати system-ID LACP.',
            feedback:
              'Небезпечний антипатерн: статичний `mode on` вимикає захист від помилкового кросування і все одно залишає колізію STP/vPC MAC `00:23:04:ee:be:0a`.'
          }
        ],
        preconditions: [
          'Переконайтеся в IPAM/DCIM, що `vpc domain 20` не використовується іншою парою в цій L2-фабриці.',
          'Заплануйте коротке вікно робіт для `ACC-1/2`, оскільки перевизначення `vpc domain` коротко скидає port-channel vPC на `ACC-1/2`.'
        ],
        riskWarning:
          'Заміна `vpc domain 10` на `20` на `ACC-1/2` короткочасно перерве vPC на `ACC-1/2` на час перезбирання peer-link; оновіть обидва вузли узгоджено.',
        preventionSummary:
          'Обліковуйте всі ID доменів vPC (`1–1000`) централізовано в NetBox/DCIM, щоб кожна пара мала унікальний `vpc domain`.'
      }
    },
    pl: {
      title: 'Dwie pary vPC w tej samej fabryce losowo gubią ruch na łączącym je trunku',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po połączeniu pary Aggregation vPC (`AGG-1/2`) z nową parą Access vPC (`ACC-1/2`) 4-łączowym trunkiem back-to-back vPC (`Po50`), członkowie LACP nieregularnie padają, a syslog zgłasza kolizje MAC partnera LACP.',
        reportedTopology:
          '`AGG-1/AGG-2` (`Po50`, `vpc 50`) <== 4x 25G Back-to-Back vPC ==> `ACC-1/ACC-2` (`Po50`, `vpc 50`).',
        initialConstraints:
          'Zachowaj dwustronne LACP między obiema parami; unikaj przerywania aktywnych sieci VLAN na `AGG-1/2`.'
      },
      stage2Probes: [
        {
          id: 'nx270-p1',
          label: 'Uruchom `show vpc` i `show lacp system-identifier` na `AGG-1` oraz `ACC-1`, porównując ID domen i System-MAC',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): obie pary `AGG-1/2` i `ACC-1/2` skonfigurowano z `vpc domain 10`! NX-OS wylicza `vPC system-mac` deterministycznie z ID domeny (`00:23:04:ee:be:0a` = hex `0a` = `10`). Identyczne ID systemowe LACP po obu stronach trunka powodują kolizje partnera.'
        },
        {
          id: 'nx270-p2',
          label: 'Sprawdź syslog na `ACC-1` pod kątem komunikatów o duplikacie system-id LACP',
          analysis:
            'Potwierdza, że LACP odrzuca pakiety LACPDU na `Po50`, ponieważ `ACC-1/2` odbiera własny `vPC system-mac` od `AGG-1/2`.'
        },
        {
          id: 'nx270-p3',
          label: 'Sprawdź `show vlan brief` pod kątem istnienia VLAN-ów na `AGG-1` i `ACC-1`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sieci VLAN istnieją; kolizja występuje w warstwie domeny vPC i system-ID LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx270-h1',
          label: 'Trunk 4x25G wymaga włączenia `lacp rate fast` wyłącznie na `AGG-1/2`.',
          feedback:
            'Obalone: tempo LACP nie tłumaczy błędu `%LACP-4-PARTNER_SYSID_CONFLICT` z identycznym `00:23:04:ee:be:0a`.'
        },
        {
          id: 'nx270-h2',
          label: 'Obie pary `AGG-1/2` i `ACC-1/2` używają `vpc domain 10`, generując identyczny `vPC system-mac` (`00:23:04:ee:be:0a`) na trunku back-to-back vPC i wywołując konflikt system-ID LACP.',
          feedback:
            'Dokładne dopasowanie: `vPC system-mac 00:23:04:ee:be:0a` pochodzi z `domain 10` na obu parach; przyległe pary vPC muszą mieć unikalne ID domen.'
        },
        {
          id: 'nx270-h3',
          label: 'Back-to-back vPC wymaga wyłączenia `peer-gateway` na `ACC-1/2`.',
          feedback:
            'Obalone: `peer-gateway` dotyczy optymalizacji routingu L3 i nie powoduje kolizji system-ID LACP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx270-a1',
            label: 'Zmień `vpc domain` na `AGG-1/2` bez okna prac, zostawiając `ACC-1/2` na `domain 10`.',
            feedback:
              'Zbyt inwazyjne: zmiana `vpc domain` na produkcyjnej parze `AGG-1/2` przerwie wszystkie podległe vPC w całym podzie.'
          },
          {
            id: 'nx270-a2',
            label: 'Przenieś nową parę dostępową `ACC-1/ACC-2` na unikalne `vpc domain 20` (`00:23:04:ee:be:14`) w kontrolowanym oknie, potwierdź synchronizację LACP na `Po50` i unikalność `system-mac`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: nadaje nowej parze unikalne `vpc domain` (`20`), natychmiast usuwając konflikt system-ID LACP bez dotykania produkcyjnego `AGG-1/2`.'
          },
          {
            id: 'nx270-a3',
            label: 'Przełącz `Po50` na `channel-group 50 mode on` (statyczny EtherChannel), aby ignorować system-ID LACP.',
            feedback:
              'Niebezpieczny antywzorzec: statyczny `mode on` usuwa wykrywanie pomyłek okablowania i nadal grozi kolizją MAC STP/vPC `00:23:04:ee:be:0a`.'
          }
        ],
        preconditions: [
          'Zweryfikuj w DCIM/IPAM, że `vpc domain 20` nie jest używane przez żadną inną parę w fabryce L2.',
          'Zaplanuj krótkie okno prac dla `ACC-1/2`, ponieważ zmiana `vpc domain` resetuje port-channele vPC na `ACC-1/2`.'
        ],
        riskWarning:
          'Zmiana `vpc domain 10` na `20` na `ACC-1/2` chwilowo przerwie wszystkie vPC na `ACC-1/2` na czas odtworzenia peer-linku; przeprowadź ją na obu węzłach spójnie.',
        preventionSummary:
          'Rejestruj wszystkie ID domen vPC (`1–1000`) centralnie w NetBox/DCIM, aby każda para miała unikalny `vpc domain`.'
      }
    }
  });

  // 271. Port-channel UP with 1 suspended link
  addSim({
    id: 'nexus-sim-271',
    topicRef: 'cisco/nx5d2a-l2-lacp-port-channel',
    en: {
      title: 'Port-Channel Shows Up Yet Throughput Caps at Single-Link Speed With One Member Suspended',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'A newly cabled 2x25G trunk `Po12` between `N9K-LEAF-01` and `DIST-SW-01` shows `Po12(SU)` (`up`), yet traffic caps at 25 Gbps and monitoring flags 50% capacity degradation.',
        reportedTopology:
          '`N9K-LEAF-01` (`Po12`: `Eth1/11`, `Eth1/12`) <== 2x25G ==> `DIST-SW-01` (`Po12`).',
        initialConstraints:
          'Do not bring down the active 25G member (`Eth1/11`) during business hours; identify why `Eth1/12` cannot join the bundle.'
      },
      stage2Probes: [
        {
          id: 'nx271-p1',
          label: 'Run `show port-channel summary` and `show lacp neighbor interface port-channel12` on `N9K-LEAF-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show port-channel summary | include Po12\nshow lacp neighbor interface port-channel12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-01# show port-channel summary | include Po12\n' +
            '12  Po12(SU)  Eth  LACP  Eth1/11(P)  Eth1/12(s)\n' +
            'N9K-LEAF-01# show lacp neighbor interface port-channel12\n' +
            'Port      Flags  State  Pri   Port-ID  Oper-Key  Partner-Sys-ID\n' +
            'Eth1/11   SA     bndl   32768 0x10b    0x800c    32768,70ea.1a22.4001\n' +
            'Eth1/12   FA     susp   32768 0x11c    0x800c    32768,70ea.1a99.8810',
          analysis:
            'High-signal isolation (+2 min MTTR): `Eth1/12(s)` is suspended by LACP because its Partner System-ID (`70ea.1a99.8810`) differs from `Eth1/11` (`70ea.1a22.4001`). `Eth1/12` is physically patched to a completely different switch (`DIST-SW-02`) rather than `DIST-SW-01`!'
        },
        {
          id: 'nx271-p2',
          label: 'Check `show cdp neighbors interface Ethernet1/11-12` to identify exact far-end switch and port',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show cdp neighbors interface Ethernet1/11-12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/11  DIST-SW-01  Eth1/21\n' +
            'Eth1/12  DIST-SW-02  Eth1/21',
          analysis:
            'Confirms physical patch error: `Eth1/12` lands on `DIST-SW-02` instead of `DIST-SW-01` (and `DIST-SW-01/02` are not a vPC/MLAG pair).'
        },
        {
          id: 'nx271-p3',
          label: 'Inspect `show port-channel load-balance` hash algorithm',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show port-channel load-balance',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Non-IP: source-dest-mac  IPv4: source-dest-ip-l4port',
          analysis:
            'Low-signal detour (+5 min MTTR): Load-balancing hash cannot use a suspended `(s)` member; resolve the LACP Partner-Sys-ID mismatch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx271-h1',
          label: '`Eth1/12` is cabled to a different standalone switch (`DIST-SW-02`) than `Eth1/11` (`DIST-SW-01`), so LACP sees mismatched Partner System-IDs and safely suspends `Eth1/12(s)`.',
          isCorrect: true,
          feedback:
            'Exact match: `Partner-Sys-ID 70ea.1a99.8810` vs `70ea.1a22.4001` plus CDP confirm `Eth1/12` is patched to `DIST-SW-02`.'
        },
        {
          id: 'nx271-h2',
          label: 'Default `port-channel load-balance` puts all flows on `Eth1/11` due to hash polarization.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/12(s)` is suspended in LACP and carries zero frames.'
        },
        {
          id: 'nx271-h3',
          label: '`Eth1/12` SFP28 optic failed FEC negotiation.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/12` is physically up and exchanging CDP and LACP PDUs with `DIST-SW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx271-a1',
            label: 'Change `Po12` to `channel-group 12 mode on` (static EtherChannel) so both links force up.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: LACP saved the network from a loop/blackhole! Forcing static `mode on` across two separate switches (`DIST-SW-01` and `DIST-SW-02`) silently drops/loops frames.'
          },
          {
            id: 'nx271-a2',
            label: 'Admin-shut `Eth1/12` temporarily (`shutdown`), coordinate data-center remote hands to re-patch `Eth1/12` to the designated port on `DIST-SW-01` (matching `Po12`), then `no shutdown` and verify `(P)` bundled state.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: physically aligns both bundle members to `DIST-SW-01` `Po12` without disrupting `Eth1/11`, allowing LACP to bundle both 25G links (`50 Gbps`).'
          },
          {
            id: 'nx271-a3',
            label: 'Configure `no lacp suspend-individual` on `Po12`.',
            isSafe: false,
            feedback:
              'Unsafe: `Eth1/12` IS receiving LACP PDUs (from `DIST-SW-02`!), and disabling suspension risks turning a miswired member into an independent unbundled forwarding path.'
          }
        ],
        preconditions: [
          'Verify `DIST-SW-01` has an available port configured identically inside `Po12` (`switchport`, VLANs, MTU, LACP active).',
          'Confirm `Eth1/11` carries current traffic cleanly and within 25G capacity during re-patching.'
        ],
        riskWarning:
          'Re-patching `Eth1/12` is non-disruptive to `Eth1/11` provided `Eth1/12` is shut down before moving the fiber and verified via CDP before `channel-group` bundling.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/12\n' +
          '  shutdown\n' +
          '! Remote hands moves fiber to DIST-SW-01 Po12 member port\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/12\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-01# show port-channel summary | include Po12\n' +
          '12  Po12(SU)  Eth  LACP  Eth1/11(P)  Eth1/12(P)',
        preventionSummary:
          'Verify `show cdp neighbors` / `show lldp neighbors` on every member link before and after `channel-group` bundling, and keep LACP (`mode active`) mandatory on all inter-switch trunks.'
      }
    },
    uk: {
      title: 'Port-Channel показує Up, але пропускна здатність обмежена швидкістю одного лінка з одним призупиненим учасником',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Щойно змонтований транк 2x25G `Po12` між `N9K-LEAF-01` і `DIST-SW-01` показує `Po12(SU)` (`up`), проте трафік упирається в 25 Гбіт/с, а моніторинг сигналізує про втрату 50% ємності.',
        reportedTopology:
          '`N9K-LEAF-01` (`Po12`: `Eth1/11`, `Eth1/12`) <== 2x25G ==> `DIST-SW-01` (`Po12`).',
        initialConstraints:
          'Не вимикайте активний 25G-учасник (`Eth1/11`) у робочі години; зʼясуйте, чому `Eth1/12` не може увійти в агрегацію.'
      },
      stage2Probes: [
        {
          id: 'nx271-p1',
          label: 'Виконати `show port-channel summary` і `show lacp neighbor interface port-channel12` на `N9K-LEAF-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/12(s)` призупинено LACP, бо його Partner System-ID (`70ea.1a99.8810`) відрізняється від `Eth1/11` (`70ea.1a22.4001`). `Eth1/12` фізично підключено до зовсім іншого комутатора (`DIST-SW-02`), а не до `DIST-SW-01`!'
        },
        {
          id: 'nx271-p2',
          label: 'Перевірити `show cdp neighbors interface Ethernet1/11-12` для визначення точного віддаленого порту',
          analysis:
            'Підтверджує помилку фізичної комутації: `Eth1/12` приходить на `DIST-SW-02` замість `DIST-SW-01` (причому `DIST-SW-01/02` не утворюють пару vPC/MLAG).'
        },
        {
          id: 'nx271-p3',
          label: 'Перевірити алгоритм балансування `show port-channel load-balance`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): хеш балансування не може використовувати призупинений лінк `(s)`; спершу усуньте розбіжність Partner-Sys-ID LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx271-h1',
          label: '`Eth1/12` скросовано до іншого окремого комутатора (`DIST-SW-02`), ніж `Eth1/11` (`DIST-SW-01`), тому LACP бачить різні Partner System-ID і безпечно призупиняє `Eth1/12(s)`.',
          feedback:
            'Точний збіг: `Partner-Sys-ID 70ea.1a99.8810` проти `70ea.1a22.4001` і вивід CDP доводять підключення `Eth1/12` до `DIST-SW-02`.'
        },
        {
          id: 'nx271-h2',
          label: 'Стандартне балансування `port-channel load-balance` спрямовує всі потоки на `Eth1/11` через поляризацію хешу.',
          feedback:
            'Спростовано: `Eth1/12(s)` призупинений у LACP і не пропускає жодного кадру.'
        },
        {
          id: 'nx271-h3',
          label: 'Модуль SFP28 на `Eth1/12` не узгодив FEC.',
          feedback:
            'Спростовано: `Eth1/12` фізично піднятий та обмінюється CDP і LACPDU з `DIST-SW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx271-a1',
            label: 'Перемкнути `Po12` у `channel-group 12 mode on` (статичний EtherChannel), щоб примусово підняти обидва лінки.',
            feedback:
              'Катастрофічна помилка: LACP врятував мережу від петлі й чорної діри! Статичний `mode on` на два різні комутатори (`DIST-SW-01` і `DIST-SW-02`) спричинить масові втрати та петлі.'
          },
          {
            id: 'nx271-a2',
            label: 'Тимчасово вимкнути `Eth1/12` (`shutdown`), перекомутувати волокно на потрібний порт `DIST-SW-01` (у `Po12`), виконати `no shutdown` і перевірити статус `(P)`.',
            feedback:
              'Затверджене детерміноване виправлення: фізично зводить обидва порти агрегації на `DIST-SW-01` `Po12` без переривання `Eth1/11`, відновлюючи повну смугу `50 Гбіт/с`.'
          },
          {
            id: 'nx271-a3',
            label: 'Налаштувати `no lacp suspend-individual` на `Po12`.',
            feedback:
              'Небезпечно: `Eth1/12` отримує LACPDU (від `DIST-SW-02`!), і вимкнення призупинення не виправить хибну комутацію.'
          }
        ],
        preconditions: [
          'Переконайтеся, що на `DIST-SW-01` є вільний порт, налаштований ідентично у `Po12` (`switchport`, VLAN, MTU, LACP active).',
          'Підтвердьте, що `Eth1/11` стабільно витримує поточне навантаження у межах 25G під час перекомутації.'
        ],
        riskWarning:
          'Перепідключення `Eth1/12` не впливає на `Eth1/11`, якщо перевести `Eth1/12` у `shutdown` перед перенесенням волокна і перевірити CDP перед обʼєднанням.',
        preventionSummary:
          'Завжди звіряйте `show cdp neighbors` / `show lldp neighbors` на кожному фізичному порту перед обʼєднанням у `channel-group` і не відмовляйтеся від LACP (`mode active`).'
      }
    },
    pl: {
      title: 'Port-Channel pokazuje Up, lecz przepustowość jest ograniczona do jednego łącza z jednym zawieszonym portem',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Nowo okablowany trunk 2x25G `Po12` między `N9K-LEAF-01` i `DIST-SW-01` pokazuje `Po12(SU)` (`up`), jednak ruch zatrzymuje się na 25 Gbps, a monitoring zgłasza 50% degradacji pojemności.',
        reportedTopology:
          '`N9K-LEAF-01` (`Po12`: `Eth1/11`, `Eth1/12`) <== 2x25G ==> `DIST-SW-01` (`Po12`).',
        initialConstraints:
          'Nie wyłączaj aktywnego łącza 25G (`Eth1/11`) w godzinach pracy; ustal, dlaczego `Eth1/12` nie może dołączyć do agregacji.'
      },
      stage2Probes: [
        {
          id: 'nx271-p1',
          label: 'Uruchom `show port-channel summary` oraz `show lacp neighbor interface port-channel12` na `N9K-LEAF-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/12(s)` jest zawieszony przez LACP, ponieważ jego Partner System-ID (`70ea.1a99.8810`) różni się od `Eth1/11` (`70ea.1a22.4001`). `Eth1/12` jest fizycznie wpięty do zupełnie innego przełącznika (`DIST-SW-02`) zamiast `DIST-SW-01`!'
        },
        {
          id: 'nx271-p2',
          label: 'Sprawdź `show cdp neighbors interface Ethernet1/11-12`, aby ustalić dokładny zdalny port',
          analysis:
            'Potwierdza błąd okablowania: `Eth1/12` trafia na `DIST-SW-02` zamiast `DIST-SW-01` (a `DIST-SW-01/02` nie tworzą pary vPC/MLAG).'
        },
        {
          id: 'nx271-p3',
          label: 'Sprawdź algorytm rozkładu ruchu `show port-channel load-balance`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): algorytm hashowania nie może użyć zawieszonego portu `(s)`; najpierw usuń niezgodność Partner-Sys-ID LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx271-h1',
          label: '`Eth1/12` jest podłączony do innego niezależnego przełącznika (`DIST-SW-02`) niż `Eth1/11` (`DIST-SW-01`), więc LACP widzi niezgodne Partner System-ID i bezpiecznie zawiesza `Eth1/12(s)`.',
          feedback:
            'Dokładne dopasowanie: `Partner-Sys-ID 70ea.1a99.8810` vs `70ea.1a22.4001` oraz wynik CDP potwierdzają podpięcie `Eth1/12` do `DIST-SW-02`.'
        },
        {
          id: 'nx271-h2',
          label: 'Domyślny `port-channel load-balance` kieruje wszystkie przepływy na `Eth1/11` przez polaryzację hasha.',
          feedback:
            'Obalone: `Eth1/12(s)` jest zawieszony w LACP i nie przenosi żadnych ramek.'
        },
        {
          id: 'nx271-h3',
          label: 'Moduł SFP28 na `Eth1/12` nie wynegocjował FEC.',
          feedback:
            'Obalone: `Eth1/12` jest fizycznie podniesiony i wymienia pakiety CDP oraz LACPDU z `DIST-SW-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx271-a1',
            label: 'Zmień `Po12` na `channel-group 12 mode on` (statyczny EtherChannel), aby wymusić podniesienie obu łączy.',
            feedback:
              'Katastrofalny błąd: LACP uratował sieć przed pętlą i czarną dziurą! Wymuszenie statycznego `mode on` na dwóch różnych przełącznikach (`DIST-SW-01` i `DIST-SW-02`) wywoła straty i pętle.'
          },
          {
            id: 'nx271-a2',
            label: 'Wyłącz tymczasowo `Eth1/12` (`shutdown`), przepnij światłowód na właściwy port `DIST-SW-01` (w `Po12`), wykonaj `no shutdown` i potwierdź stan `(P)`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: fizycznie kieruje oba łącza agregacji na `DIST-SW-01` `Po12` bez przerywania `Eth1/11`, przywracając pełne `50 Gbps`.'
          },
          {
            id: 'nx271-a3',
            label: 'Skonfiguruj `no lacp suspend-individual` na `Po12`.',
            feedback:
              'Niebezpieczne: `Eth1/12` odbiera LACPDU (z `DIST-SW-02`!), a wyłączenie zawieszania nie naprawi błędnego okablowania.'
          }
        ],
        preconditions: [
          'Potwierdź, że na `DIST-SW-01` dostępny jest port skonfigurowany identycznie w `Po12` (`switchport`, VLAN, MTU, LACP active).',
          'Sprawdź, czy `Eth1/11` bezpiecznie obsługuje bieżący ruch poniżej 25G w trakcie przepięcia.'
        ],
        riskWarning:
          'Przepięcie `Eth1/12` nie zakłóca `Eth1/11`, pod warunkiem wyłączenia `Eth1/12` przed przełożeniem włókna i weryfikacji CDP przed dodaniem do agregacji.',
        preventionSummary:
          'Zawsze sprawdzaj `show cdp neighbors` / `show lldp neighbors` na każdym łączu przed dodaniem do `channel-group` i utrzymuj LACP (`mode active`) na trunkach.'
      }
    }
  });

  // 272. Linux bonding mode=4 vs no lacp suspend-individual PXE stall
  addSim({
    id: 'nexus-sim-272',
    topicRef: 'cisco/nx5d2a-l2-lacp-port-channel',
    en: {
      title: 'Bare-Metal Linux Servers Stall During PXE Boot Before Bond Driver Loads',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Newly racked bare-metal Linux compute nodes configured for `bonding mode=4` (802.3ad LACP) time out waiting for DHCP/PXE during BIOS/UEFI boot. Once manually booted from local disk, the Linux bond comes up cleanly on `Po24`.',
        reportedTopology:
          '`Compute-14` (`ens1f0` + `ens1f1`, PXE/UEFI -> Linux `802.3ad`) <-> `N9K-A`/`N9K-B` (`Po24`, `vpc 24`, LACP `mode active`).',
        initialConstraints:
          'Keep `mode=4` (802.3ad LACP) active once the Linux kernel loads; do not convert the switch port-channel to static `mode on`.'
      },
      stage2Probes: [
        {
          id: 'nx272-p1',
          label: 'Inspect `show port-channel summary | include Po24` and `show running-config interface Po24` during PXE boot',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show port-channel summary | include Po24\nshow running-config interface port-channel24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-A# show port-channel summary | include Po24\n' +
            '24  Po24(SD)  Eth  LACP  Eth1/24(s)\n' +
            'N9K-A# show running-config interface port-channel24\n' +
            'interface port-channel24\n' +
            '  switchport mode trunk\n' +
            '  switchport trunk native vlan 120\n' +
            '  switchport trunk allowed vlan 120,220\n' +
            '  vpc 24\n' +
            '! Note: lacp suspend-individual is enabled by default',
          analysis:
            'High-signal isolation (+2 min MTTR): During UEFI/PXE pre-boot, the server NIC sends untagged DHCP without LACP PDUs. Nexus defaults to `lacp suspend-individual`, which suspends `Eth1/24(s)` on both peers when no LACP PDUs arrive—blocking PXE DHCP completely.'
        },
        {
          id: 'nx272-p2',
          label: 'Check DHCP server logs and `show lacp interface Ethernet1/24` during PXE stage',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show lacp counters interface port-channel24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/24  LACPDUs Rx: 0  Tx: 14 (port state: Individual/Suspended)',
          analysis:
            'Confirms zero LACPDUs are transmitted by BIOS/PXE firmware, triggering Nexus `lacp suspend-individual`.'
        },
        {
          id: 'nx272-p3',
          label: 'Verify DHCP relay (`ip dhcp relay address`) on SVI `Vlan120`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show running-config interface Vlan120',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Vlan120\n' +
            '  ip address 10.120.0.2/24\n' +
            '  ip dhcp relay address 10.250.5.10',
          analysis:
            'Low-signal detour (+5 min MTTR): DHCP relay is configured, and OS-level DHCP succeeds once LACP driver loads; the drop happens at L2 on suspended `Eth1/24(s)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx272-h1',
          label: 'DHCP relay on `Vlan120` drops BOOTP packets larger than 576 bytes.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/24(s)` is suspended by LACP during PXE (`LACPDUs Rx: 0`), so DHCP Discover frames never enter the VLAN.'
        },
        {
          id: 'nx272-h2',
          label: 'NX-OS default `lacp suspend-individual` suspends `Eth1/24` because PXE firmware sends no LACP PDUs before Linux `bonding mode=4` loads, blocking DHCP/PXE.',
          isCorrect: true,
          feedback:
            'Exact match: `Eth1/24(s)` with `LACPDUs Rx: 0` during PXE while working post-boot proves `lacp suspend-individual` is blocking pre-OS PXE traffic.'
        },
        {
          id: 'nx272-h3',
          label: 'Native VLAN 120 must be tagged inside PXE NIC ROM.',
          isCorrect: false,
          feedback:
            'Disproved: `switchport trunk native vlan 120` already accepts untagged PXE frames once the port leaves suspended `(s)` state.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx272-a1',
            label: 'Delete `Po24` and run standalone unbundled access ports for Linux `mode=4` servers.',
            isSafe: false,
            feedback:
              'Violates constraint: breaks Linux `802.3ad` bonding once the OS boots.'
          },
          {
            id: 'nx272-a2',
            label: 'Configure `no lacp suspend-individual` under `interface port-channel24` on both `N9K-A` and `N9K-B` (with `spanning-tree port type edge trunk` and `bpduguard enable` to prevent loops), then retest PXE and post-boot `mode=4` bonding.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: allows one member to operate in Individual `(I)` mode for pre-OS PXE DHCP/TFTP, then seamlessly transition back into bundled `(P)` LACP once the Linux `802.3ad` bond driver initializes.'
          },
          {
            id: 'nx272-a3',
            label: 'Enable `lacp fast-switchover` on `Po24` without `no lacp suspend-individual`.',
            isSafe: false,
            feedback:
              'Ineffective: `lacp fast-switchover` speeds up active/standby LACP member switching and does not allow non-LACP PXE frames before LACP starts.'
          }
        ],
        preconditions: [
          'Ensure `Po24` is a host-facing port (`spanning-tree port type edge trunk` + `bpduguard enable`) and NOT an inter-switch trunk, as `no lacp suspend-individual` must never be used between switches.',
          'Configure `no lacp suspend-individual` identically on both `N9K-A` and `N9K-B` (`Po24` Type-2/LACP consistency) and ensure PXE runs on a single NIC or LACP-safe PXE VLAN.'
        ],
        riskWarning:
          'Never apply `no lacp suspend-individual` on switch-to-switch trunks (risk of loops on LACP failure); keep it strictly on host-facing server port-channels with `spanning-tree bpduguard enable` and `port type edge trunk`.',
        fixCommands:
          'configure terminal\n' +
          ' interface port-channel24\n' +
          '  no lacp suspend-individual\n' +
          '  spanning-tree port type edge trunk\n' +
          '  spanning-tree bpduguard enable\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface port-channel24\n' +
          '  lacp suspend-individual\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          '! During PXE:\n' +
          '24  Po24(SD)  Eth  LACP  Eth1/24(I)\n' +
          '! After Linux OS bond0 (mode=4) starts:\n' +
          '24  Po24(SU)  Eth  LACP  Eth1/24(P)',
        preventionSummary:
          'Use a dedicated PXE-enabled host port-channel profile (`no lacp suspend-individual` + `edge trunk` + `bpduguard`) for bare-metal servers using 802.3ad bonding, or enable UEFI LACP if supported by the NIC/BIOS.'
      }
    },
    uk: {
      title: 'Фізичні сервери Linux зависають на етапі PXE-завантаження до старту драйвера bonding',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щойно змонтовані обчислювальні вузли Linux із налаштованим `bonding mode=4` (802.3ad LACP) виходять у тайм-аут очікування DHCP/PXE під час завантаження BIOS/UEFI. При ручному завантаженні з локального диска Linux bond піднімається на `Po24` без проблем.',
        reportedTopology:
          '`Compute-14` (`ens1f0` + `ens1f1`, PXE/UEFI -> Linux `802.3ad`) <-> `N9K-A`/`N9K-B` (`Po24`, `vpc 24`, LACP `mode active`).',
        initialConstraints:
          'Збережіть роботу `mode=4` (802.3ad LACP) після завантаження ядра Linux; не переводьте port-channel комутатора у статичний `mode on`.'
      },
      stage2Probes: [
        {
          id: 'nx272-p1',
          label: 'Перевірити `show port-channel summary | include Po24` та `show running-config interface Po24` під час PXE',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): під час UEFI/PXE NIC сервера шле нетеґовані DHCP-запити без LACPDU. За замовчуванням NX-OS використовує `lacp suspend-individual`, який призупиняє `Eth1/24(s)` на обох сусідах за відсутності LACPDU — повністю блокуючи PXE DHCP.'
        },
        {
          id: 'nx272-p2',
          label: 'Перевірити лічильники LACP на `Po24` під час етапу PXE',
          analysis:
            'Підтверджує нульову кількість LACPDU від прошивки BIOS/PXE, що активує `lacp suspend-individual` на Nexus.'
        },
        {
          id: 'nx272-p3',
          label: 'Перевірити DHCP relay (`ip dhcp relay address`) на SVI `Vlan120`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): DHCP relay налаштовано, і після завантаження драйвера ОС DHCP працює; пакети губляться на L2 через призупинений `Eth1/24(s)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx272-h1',
          label: 'DHCP relay на `Vlan120` відкидає BOOTP-пакети понад 576 байт.',
          feedback:
            'Спростовано: `Eth1/24(s)` призупинено LACP під час PXE (`LACPDUs Rx: 0`), тож DHCP Discover навіть не потрапляють у VLAN.'
        },
        {
          id: 'nx272-h2',
          label: 'Типова поведінка NX-OS `lacp suspend-individual` призупиняє `Eth1/24`, оскільки PXE не надсилає LACPDU до старту Linux `bonding mode=4`, блокуючи DHCP/PXE.',
          feedback:
            'Точний збіг: `Eth1/24(s)` із `LACPDUs Rx: 0` на етапі PXE та успішна робота після завантаження ОС підтверджують блокування через `lacp suspend-individual`.'
        },
        {
          id: 'nx272-h3',
          label: 'Native VLAN 120 потрібно теґувати у прошивці NIC PXE.',
          feedback:
            'Спростовано: `switchport trunk native vlan 120` приймає нетеґовані кадри PXE одразу після виходу порту зі стану `(s)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx272-a1',
            label: 'Видалити `Po24` і залишити окремі неагреговані порти для серверів із Linux `mode=4`.',
            feedback:
              'Порушує обмеження: ламає агрегацію Linux `802.3ad` після завантаження ОС.'
          },
          {
            id: 'nx272-a2',
            label: 'Налаштувати `no lacp suspend-individual` у `interface port-channel24` на обох `N9K-A` і `N9K-B` (разом зі `spanning-tree port type edge trunk` та `bpduguard enable`), після чого перевірити PXE і роботу `mode=4` в ОС.',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє порту тимчасово працювати в режимі Individual `(I)` для PXE DHCP/TFTP і безшовно переходити в `(P)` LACP після старту драйвера Linux.'
          },
          {
            id: 'nx272-a3',
            label: 'Увімкнути `lacp fast-switchover` на `Po24` без `no lacp suspend-individual`.',
            feedback:
              'Неефективно: `lacp fast-switchover` прискорює перемикання активних/резервних портів LACP, але не пропускає трафік до початку LACP.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `Po24` є серверним портом (`spanning-tree port type edge trunk` + `bpduguard enable`), а НЕ міжкомутаторним транком.',
          'Застосуйте `no lacp suspend-individual` однаково на `N9K-A` і `N9K-B` та переконайтеся, що PXE виконується через один активний NIC.'
        ],
        riskWarning:
          'Ніколи не використовуйте `no lacp suspend-individual` на міжкомутаторних транках (ризик петель при збої LACP); застосовуйте виключно до серверних портів із `bpduguard enable`.',
        preventionSummary:
          'Використовуйте окремий профіль port-channel для серверів із PXE та `802.3ad` (`no lacp suspend-individual` + `edge trunk` + `bpduguard`) або активуйте LACP у UEFI, якщо підтримується NIC.'
      }
    },
    pl: {
      title: 'Serwery bare-metal Linux zatrzymują się podczas rozruchu PXE przed załadowaniem sterownika bonding',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowo zamontowane węzły obliczeniowe Linux skonfigurowane pod `bonding mode=4` (802.3ad LACP) przekraczają limit czasu DHCP/PXE podczas startu BIOS/UEFI. Po ręcznym uruchomieniu z dysku lokalnego bonding w Linux wstaje bez zarzutu na `Po24`.',
        reportedTopology:
          '`Compute-14` (`ens1f0` + `ens1f1`, PXE/UEFI -> Linux `802.3ad`) <-> `N9K-A`/`N9K-B` (`Po24`, `vpc 24`, LACP `mode active`).',
        initialConstraints:
          'Zachowaj `mode=4` (802.3ad LACP) po uruchomieniu jądra Linux; nie zmieniaj port-channelu przełącznika na statyczny `mode on`.'
      },
      stage2Probes: [
        {
          id: 'nx272-p1',
          label: 'Sprawdź `show port-channel summary | include Po24` oraz `show running-config interface Po24` podczas startu PXE',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w fazie UEFI/PXE karta NIC wysyła nietagowane ramki DHCP bez pakietów LACPDU. NX-OS domyślnie używa `lacp suspend-individual`, co zawiesza `Eth1/24(s)` na obu partnerach przy braku LACPDU — całkowicie blokując DHCP/PXE.'
        },
        {
          id: 'nx272-p2',
          label: 'Sprawdź liczniki LACP na `Po24` w trakcie fazy PXE',
          analysis:
            'Potwierdza zero odebranych pakietów LACPDU z firmware BIOS/PXE, co wyzwala `lacp suspend-individual` na Nexusie.'
        },
        {
          id: 'nx272-p3',
          label: 'Zweryfikuj DHCP relay (`ip dhcp relay address`) na SVI `Vlan120`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): DHCP relay jest skonfigurowany i działa w systemie Linux; ramki giną na warstwie L2 przez zawieszony port `Eth1/24(s)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx272-h1',
          label: 'DHCP relay na `Vlan120` odrzuca pakiety BOOTP większe niż 576 bajtów.',
          feedback:
            'Obalone: `Eth1/24(s)` jest zawieszony przez LACP podczas PXE (`LACPDUs Rx: 0`), więc ramki DHCP Discover nie docierają do sieci VLAN.'
        },
        {
          id: 'nx272-h2',
          label: 'Domyślny `lacp suspend-individual` w NX-OS zawiesza `Eth1/24`, ponieważ firmware PXE nie wysyła LACPDU przed załadowaniem Linux `bonding mode=4`, blokując DHCP/PXE.',
          feedback:
            'Dokładne dopasowanie: `Eth1/24(s)` z `LACPDUs Rx: 0` w PXE i poprawna praca po starcie systemu dowodzą blokady przez `lacp suspend-individual`.'
        },
        {
          id: 'nx272-h3',
          label: 'Native VLAN 120 musi być tagowany w pamięci ROM karty NIC PXE.',
          feedback:
            'Obalone: `switchport trunk native vlan 120` akceptuje nietagowane ramki PXE natychmiast po wyjściu portu ze stanu `(s)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx272-a1',
            label: 'Usuń `Po24` i zostaw niezależne nieagregowane porty dla serwerów Linux `mode=4`.',
            feedback:
              'Narusza ograniczenie: psuje agregację `802.3ad` po uruchomieniu systemu operacyjnego.'
          },
          {
            id: 'nx272-a2',
            label: 'Skonfiguruj `no lacp suspend-individual` na `interface port-channel24` na obu `N9K-A` i `N9K-B` (wraz ze `spanning-tree port type edge trunk` oraz `bpduguard enable`), a następnie przetestuj PXE i bonding `mode=4`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: pozwala portowi pracować w trybie Individual `(I)` na czas PXE DHCP/TFTP i płynnie przejść w zgrupowany `(P)` LACP po uruchomieniu sterownika Linux.'
          },
          {
            id: 'nx272-a3',
            label: 'Włącz `lacp fast-switchover` na `Po24` bez `no lacp suspend-individual`.',
            feedback:
              'Nieskuteczne: `lacp fast-switchover` przyspiesza przełączanie portów w ramach LACP i nie przepuszcza ruchu przed startem LACP.'
          }
        ],
        preconditions: [
          'Upewnij się, że `Po24` jest portem serwerowym (`spanning-tree port type edge trunk` + `bpduguard enable`), a NIE trunkiem międzyprzełącznikowym.',
          'Zastosuj `no lacp suspend-individual` identycznie na `N9K-A` i `N9K-B` oraz sprawdź, czy PXE działa na jednym aktywnym NIC.'
        ],
        riskWarning:
          'Nigdy nie stosuj `no lacp suspend-individual` na trunkach między przełącznikami (ryzyko pętli przy awarii LACP); używaj wyłącznie na portach serwerowych z `bpduguard enable`.',
        preventionSummary:
          'Stosuj dedykowany profil port-channelu dla serwerów bare-metal z PXE i `802.3ad` (`no lacp suspend-individual` + `edge trunk` + `bpduguard`) lub włącz obsługę LACP w UEFI.'
      }
    }
  });

  // 273. VLAN works in Rack 1 but fails in Rack 2 (VLAN missing in local VLAN DB)
  addSim({
    id: 'nexus-sim-273',
    topicRef: 'cisco/nx5d2a-l2-vlan-arch-states',
    en: {
      title: 'Workload VLAN 350 Works in Rack 1 Yet Fails Completely in Rack 2',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'A new tenant subnet (`VLAN 350`) works across all VMs in Rack 1 (`N9K-R1-A/B`), but VMs deployed in Rack 2 (`N9K-R2-A/B`) cannot reach their gateway on `N9K-R1` or any Rack 1 peer, even though `VLAN 350` is in every trunk allowed list.',
        reportedTopology:
          '`Rack1-VM` -> `N9K-R1-A/B` (SVI `Vlan350`, `Po10` Trunk) <== Spine/Core L2 Trunk ==> `N9K-R2-A/B` -> `Rack2-VM`.',
        initialConstraints:
          'Do not bounce Rack 2 host ports `Po20–Po25`; inspect why Rack 2 drops VLAN 350 despite `switchport trunk allowed vlan` including 350.'
      },
      stage2Probes: [
        {
          id: 'nx273-p1',
          label: 'Run `show vlan id 350` and `show interface trunk` on `N9K-R2-A` and `N9K-R2-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vlan id 350\nshow interface Ethernet1/49 trunk',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R2-A# show vlan id 350\n' +
            'VLAN 350 not found in current VLAN database\n' +
            'N9K-R2-A# show interface Ethernet1/49 trunk\n' +
            'Port      Vlans allowed on trunk\n' +
            'Eth1/49   100-360\n' +
            'Port      Vlans allowed and active in management domain\n' +
            'Eth1/49   100-349,351-360',
          analysis:
            'High-signal isolation (+2 min MTTR): `350` is in `Vlans allowed on trunk`, yet `VLAN 350 not found in current VLAN database`! Because VTP is off/transparent in NX-OS data centers and `vlan 350` was never created locally on `N9K-R2-A/B`, the ASIC drops all ingress/egress frames tagged 350.'
        },
        {
          id: 'nx273-p2',
          label: 'Verify `show mac address-table vlan 350` on `N9K-R2-A` and `N9K-R1-A`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show mac address-table vlan 350',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R2-A# show mac address-table vlan 350\n' +
            '(empty — VLAN 350 is not instantiated)',
          analysis:
            'Confirms zero MAC learning on Rack 2 because VLAN 350 does not exist in the local VLAN database.'
        },
        {
          id: 'nx273-p3',
          label: 'Check `show hsrp brief` on `N9K-R1-A` for `Vlan350`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show hsrp brief | include Vlan350',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Vlan350  350  110  Active  10.35.0.1',
          analysis:
            'Low-signal detour (+5 min MTTR): Rack 1 gateway is healthy; the blackhole is strictly on Rack 2 leaves lacking local `vlan 350` creation.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx273-h1',
          label: 'Rack 2 hosts are sending untagged frames instead of 802.1Q tag 350.',
          isCorrect: false,
          feedback:
            'Disproved: `show vlan id 350` reports `VLAN 350 not found in current VLAN database` on `N9K-R2-A/B`.'
        },
        {
          id: 'nx273-h2',
          label: 'Spanning Tree blocked VLAN 350 on `N9K-R2-A` uplink due to `bpduguard`.',
          isCorrect: false,
          feedback:
            'Disproved: an uncreated VLAN cannot even enter Spanning Tree forwarding or blocking states on the trunk.'
        },
        {
          id: 'nx273-h3',
          label: '`vlan 350` was added to `switchport trunk allowed vlan` on Rack 2 switches, but never created in the local NX-OS VLAN database (`vlan 350` / `state active`), causing ASIC drops for Rack 2.',
          isCorrect: true,
          feedback:
            'Exact match: `Vlans allowed on trunk: 100-360` vs `Vlans allowed and active: 100-349,351-360` and `VLAN 350 not found` confirm local VLAN omission.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx273-a1',
            label: 'Create `vlan 350` (`name TENANT_350`, `state active`, `no shutdown`) in global config on both `N9K-R2-A` and `N9K-R2-B`, verify `Eth1/49` and `Po1` peer-link show VLAN 350 active and STP `FWD`, and test Rack 2 VM reachability.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: instantiates VLAN 350 in the local VLAN database on both Rack 2 peers so trunks and host ports immediately forward tag 350 without bouncing links.'
          },
          {
            id: 'nx273-a2',
            label: 'Enable VTP Server mode across the entire data-center fabric to push VLAN 350 automatically.',
            isSafe: false,
            feedback:
              'High-risk anti-pattern: enabling VTP across an established NX-OS fabric risks overwriting existing VLAN databases if a higher revision number exists.'
          },
          {
            id: 'nx273-a3',
            label: 'Change Rack 2 host ports to `switchport access vlan 350` without creating `vlan 350`.',
            isSafe: false,
            feedback:
              'Incomplete: NX-OS either auto-creates or rejects/suspends depending on config, and fails to instantiate VLAN 350 cleanly across `N9K-R2-A/B` and vPC peer-link.'
          }
        ],
        preconditions: [
          'Verify VLAN 350 ID/name and whether `vn-segment` or standard VLAN mapping is required in Rack 2.',
          'Create `vlan 350` identically on both `N9K-R2-A` and `N9K-R2-B` to maintain vPC Type-2 VLAN consistency.'
        ],
        riskWarning:
          'Creating a new unused VLAN is non-disruptive; always verify `show vpc consistency-parameters vlans` afterward so both Rack 2 peers match.',
        fixCommands:
          'configure terminal\n' +
          ' vlan 350\n' +
          '  name TENANT_350\n' +
          '  state active\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no vlan 350\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-R2-A# show vlan id 350\n' +
          'VLAN Name                             Status    Ports\n' +
          '---- -------------------------------- --------- -------------------------------\n' +
          '350  TENANT_350                       active    Po1, Po20, Eth1/49\n' +
          'N9K-R2-A# show spanning-tree vlan 350 | include Eth1/49\n' +
          'Eth1/49          Root FWD 1         128.49   P2p',
        preventionSummary:
          'Provision VLAN creation + trunk allowance together via automated NetOps playbooks across all target racks and run post-change `show interface trunk` active-VLAN diff checks.'
      }
    },
    uk: {
      title: 'Робоча VLAN 350 працює у стійці 1, але повністю не працює у стійці 2',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Нова підмережа орендаря (`VLAN 350`) працює на всіх ВМ у стійці 1 (`N9K-R1-A/B`), але ВМ у стійці 2 (`N9K-R2-A/B`) не досягають свого шлюзу на `N9K-R1` або сусідів у стійці 1, хоча `VLAN 350` є у всіх списках trunk allowed.',
        reportedTopology:
          '`Rack1-VM` -> `N9K-R1-A/B` (SVI `Vlan350`, `Po10` Trunk) <== Spine/Core L2 Trunk ==> `N9K-R2-A/B` -> `Rack2-VM`.',
        initialConstraints:
          'Не перезавантажуйте порти хостів `Po20–Po25` у стійці 2; зʼясуйте, чому стійка 2 відкидає VLAN 350 попри дозвіл у `switchport trunk allowed vlan`.'
      },
      stage2Probes: [
        {
          id: 'nx273-p1',
          label: 'Виконати `show vlan id 350` та `show interface trunk` на `N9K-R2-A` і `N9K-R2-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `350` є у `Vlans allowed on trunk`, але `VLAN 350 not found in current VLAN database`! Оскільки VTP у ЦОД на NX-OS вимкнено, а `vlan 350` локально не створено на `N9K-R2-A/B`, ASIC відкидає всі кадри з тегом 350.'
        },
        {
          id: 'nx273-p2',
          label: 'Перевірити `show mac address-table vlan 350` на `N9K-R2-A` та `N9K-R1-A`',
          analysis:
            'Підтверджує нульове вивчення MAC у стійці 2, бо VLAN 350 не створена в локальній базі VLAN.'
        },
        {
          id: 'nx273-p3',
          label: 'Перевірити `show hsrp brief` на `N9K-R1-A` для `Vlan350`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): шлюз у стійці 1 справний; чорна діра виключно на leaf стійки 2 через відсутність локальної `vlan 350`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx273-h1',
          label: 'Хости стійки 2 надсилають нетеґовані кадри замість тегу 802.1Q 350.',
          feedback:
            'Спростовано: `show vlan id 350` видає `VLAN 350 not found in current VLAN database` на `N9K-R2-A/B`.'
        },
        {
          id: 'nx273-h2',
          label: 'Spanning Tree заблокував VLAN 350 на аплінку `N9K-R2-A` через `bpduguard`.',
          feedback:
            'Спростовано: нестворена VLAN взагалі не переходить у стан STP forwarding чи blocking на транку.'
        },
        {
          id: 'nx273-h3',
          label: '`vlan 350` додали до `switchport trunk allowed vlan` на комутаторах стійки 2, але не створили в локальній базі VLAN NX-OS (`vlan 350` / `state active`), через що ASIC відкидає трафік.',
          feedback:
            'Точний збіг: `Vlans allowed on trunk: 100-360` проти `Vlans allowed and active: 100-349,351-360` і `VLAN 350 not found` підтверджують пропуск локального створення VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx273-a1',
            label: 'Створити `vlan 350` (`name TENANT_350`, `state active`, `no shutdown`) на обох `N9K-R2-A` та `N9K-R2-B`, перевірити активний статус і STP `FWD` на `Eth1/49` та `Po1`, потім протестувати звʼязок ВМ стійки 2.',
            feedback:
              'Затверджене детерміноване виправлення: створює VLAN 350 у локальній базі VLAN обох вузлів стійки 2, миттєво вмикаючи передачу тегу 350 без розриву портів.'
          },
          {
            id: 'nx273-a2',
            label: 'Увімкнути режим VTP Server у всій фабриці ЦОД для автоматичного розсилання VLAN 350.',
            feedback:
              'Небезпечний антипатерн: активація VTP у робочій фабриці NX-OS загрожує перезаписом баз VLAN при конфлікті ревізій.'
          },
          {
            id: 'nx273-a3',
            label: 'Перевести порти хостів стійки 2 у `switchport access vlan 350` без створення `vlan 350`.',
            feedback:
              'Неповноцінно: не гарантує узгодженого створення активної VLAN 350 на обох вузлах `N9K-R2-A/B` та peer-link.'
          }
        ],
        preconditions: [
          'Уточніть ID/назву VLAN 350 та чи не потрібен `vn-segment` у стійці 2.',
          'Створіть `vlan 350` однаково на обох `N9K-R2-A` і `N9K-R2-B` для збереження узгодженості vPC Type-2.'
        ],
        riskWarning:
          'Створення нової невикористаної VLAN є безпечним; після цього обовʼязково перевірте `show vpc consistency-parameters vlans` на обох вузлах стійки 2.',
        preventionSummary:
          'Автоматизуйте створення VLAN разом із додаванням у транки через єдині плейбуки на всіх стійках та перевіряйте `Vlans allowed and active` після змін.'
      }
    },
    pl: {
      title: 'Sieć produkcyjna VLAN 350 działa w Szafie 1, lecz całkowicie zawodzi w Szafie 2',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowa podsieć najemcy (`VLAN 350`) działa na wszystkich VM w Szafie 1 (`N9K-R1-A/B`), jednak VM w Szafie 2 (`N9K-R2-A/B`) nie osiągają bramy na `N9K-R1` ani VM z Szafy 1, mimo że `VLAN 350` widnieje na każdej liście trunk allowed.',
        reportedTopology:
          '`Rack1-VM` -> `N9K-R1-A/B` (SVI `Vlan350`, `Po10` Trunk) <== Spine/Core L2 Trunk ==> `N9K-R2-A/B` -> `Rack2-VM`.',
        initialConstraints:
          'Nie restartuj portów hostów `Po20–Po25` w Szafie 2; ustal, dlaczego Szafa 2 odrzuca VLAN 350 mimo wpisu w `switchport trunk allowed vlan`.'
      },
      stage2Probes: [
        {
          id: 'nx273-p1',
          label: 'Uruchom `show vlan id 350` oraz `show interface trunk` na `N9K-R2-A` i `N9K-R2-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `350` figuruje w `Vlans allowed on trunk`, lecz `VLAN 350 not found in current VLAN database`! Ponieważ VTP w centrum danych NX-OS jest wyłączony, a `vlan 350` nigdy nie utworzono lokalnie na `N9K-R2-A/B`, ASIC odrzuca wszystkie ramki z tagiem 350.'
        },
        {
          id: 'nx273-p2',
          label: 'Sprawdź `show mac address-table vlan 350` na `N9K-R2-A` i `N9K-R1-A`',
          analysis:
            'Potwierdza brak nauki adresów MAC w Szafie 2 z powodu nieistniejącej lokalnie sieci VLAN 350.'
        },
        {
          id: 'nx273-p3',
          label: 'Sprawdź `show hsrp brief` na `N9K-R1-A` dla `Vlan350`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): brama w Szafie 1 działa prawidłowo; problem dotyczy wyłącznie przełączników leaf w Szafie 2 bez lokalnej definicji `vlan 350`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx273-h1',
          label: 'Hosty w Szafie 2 wysyłają ramki nietagowane zamiast tagu 802.1Q 350.',
          feedback:
            'Obalone: `show vlan id 350` zwraca `VLAN 350 not found in current VLAN database` na `N9K-R2-A/B`.'
        },
        {
          id: 'nx273-h2',
          label: 'Spanning Tree zablokował VLAN 350 na uplinku `N9K-R2-A` przez `bpduguard`.',
          feedback:
            'Obalone: nieutworzona sieć VLAN nie wchodzi nawet w stan STP forwarding ani blocking na trunku.'
        },
        {
          id: 'nx273-h3',
          label: '`vlan 350` dopisano do `switchport trunk allowed vlan` na przełącznikach w Szafie 2, ale nigdy nie utworzono jej w lokalnej bazie VLAN NX-OS (`vlan 350` / `state active`), przez co ASIC odrzuca ruch.',
          feedback:
            'Dokładne dopasowanie: `Vlans allowed on trunk: 100-360` vs `Vlans allowed and active: 100-349,351-360` i `VLAN 350 not found` potwierdzają brak lokalnej VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx273-a1',
            label: 'Utwórz `vlan 350` (`name TENANT_350`, `state active`, `no shutdown`) na obu `N9K-R2-A` i `N9K-R2-B`, sprawdź stan aktywny i STP `FWD` na `Eth1/49` oraz `Po1`, a następnie przetestuj łączność VM z Szafy 2.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: tworzy VLAN 350 w lokalnej bazie VLAN obu węzłów Szafy 2, natychmiast uruchamiając przekazywanie tagu 350 bez rozłączania portów.'
          },
          {
            id: 'nx273-a2',
            label: 'Włącz tryb VTP Server w całej fabryce, aby automatycznie rozpropagować VLAN 350.',
            feedback:
              'Ryzykowny antywzorzec: włączenie VTP w działającej fabryce NX-OS grozi nadpisaniem baz VLAN w razie wyższego numeru rewizji.'
          },
          {
            id: 'nx273-a3',
            label: 'Przełącz porty hostów w Szafie 2 na `switchport access vlan 350` bez tworzenia `vlan 350`.',
            feedback:
              'Niepełne: nie gwarantuje spójnego utworzenia aktywnej sieci VLAN 350 na obu przełącznikach `N9K-R2-A/B` i peer-linku.'
          }
        ],
        preconditions: [
          'Zweryfikuj ID/nazwę VLAN 350 oraz czy w Szafie 2 nie jest wymagany `vn-segment`.',
          'Utwórz `vlan 350` identycznie na obu `N9K-R2-A` i `N9K-R2-B`, aby zachować spójność vPC Type-2.'
        ],
        riskWarning:
          'Utworzenie nowej nieużywanej sieci VLAN jest bezprzerwowe; po zmianie zweryfikuj `show vpc consistency-parameters vlans` na obu przełącznikach Szafy 2.',
        preventionSummary:
          'Automatyzuj tworzenie VLAN-ów razem z wpisami trunków we wszystkich szafach przez playbooki NetOps i sprawdzaj `Vlans allowed and active` po wdrożeniu.'
      }
    }
  });

  // 274. Native VLAN mismatch
  addSim({
    id: 'nexus-sim-274',
    topicRef: 'cisco/nx5d2a-l2-native-allowed-mismatch',
    en: {
      title: 'Management Agents Lose Reachability Across One Trunk Link While Tagged VLANs Pass Normally',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After replacing a distribution link `Eth1/40` between `N9K-LEAF-04` and `SW-OOB-DIST`, tagged tenant VLANs `200,210` pass cleanly, yet untagged management agents and LLDP/CDP health checks on `VLAN 99` stopped working and STP alerts fired.',
        reportedTopology:
          '`N9K-LEAF-04` (`Eth1/40` Trunk) <== 10G ==> `SW-OOB-DIST` (`Eth1/40` Trunk).',
        initialConstraints:
          'Do not disrupt tagged traffic on VLANs `200,210`; align the trunk native VLAN policy with the security baseline (`VLAN 99` native, never `VLAN 1`).'
      },
      stage2Probes: [
        {
          id: 'nx274-p1',
          label: 'Inspect `show interface Eth1/40 switchport`, `show cdp neighbors detail`, and `show spanning-tree inconsistentports`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/40 switchport | include Native|Trunking\nshow spanning-tree inconsistentports\nshow logging logfile | include PVID|NATIVE_VLAN',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-04# show interface Ethernet1/40 switchport | include Native|Trunking\n' +
            'Trunking Native Mode VLAN: 1 (default)\n' +
            'Trunking VLANs Allowed: 1,99,200,210\n' +
            'N9K-LEAF-04# show spanning-tree inconsistentports\n' +
            'VLAN0001  Eth1/40  *PVID_Inc\n' +
            'VLAN0099  Eth1/40  *PVID_Inc\n' +
            '%STP-2-RECV_PVID_ERR: Received BPDU with inconsistent peer vlan id 99 on Eth1/40 VLAN1',
          analysis:
            'High-signal isolation (+2 min MTTR): `N9K-LEAF-04` `Eth1/40` is set to `Native Mode VLAN: 1`, whereas `SW-OOB-DIST` uses `native vlan 99`. Rapid-PVST detects the PVID mismatch in untagged BPDUs and places both `VLAN 1` and `VLAN 99` into `*PVID_Inc` blocking while `VLAN 200,210` stay `FWD`.'
        },
        {
          id: 'nx274-p2',
          label: 'Compare `show running-config interface Ethernet1/40` on `N9K-LEAF-04` against `SW-OOB-DIST`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/40',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! N9K-LEAF-04\n' +
            'interface Ethernet1/40\n' +
            '  switchport mode trunk\n' +
            '  switchport trunk allowed vlan 1,99,200,210\n' +
            '! SW-OOB-DIST uses: switchport trunk native vlan 99',
          analysis:
            'Confirms `switchport trunk native vlan 99` was omitted when `N9K-LEAF-04` `Eth1/40` was re-provisioned.'
        },
        {
          id: 'nx274-p3',
          label: 'Run `show interface Ethernet1/40 counters errors`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface Ethernet1/40 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/40  FCS-Err: 0  CRC: 0  Giants: 0',
          analysis:
            'Low-signal detour (+5 min MTTR): Zero physical errors; STP `*PVID_Inc` is blocking VLAN 99 due to native VLAN mismatch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx274-h1',
          label: '`N9K-LEAF-04` `Eth1/40` defaulted to `native vlan 1` while `SW-OOB-DIST` expects `native vlan 99`, triggering Rapid-PVST `*PVID_Inc` blocking on VLANs 1 and 99 while tagged VLANs 200 and 210 continue forwarding.',
          isCorrect: true,
          feedback:
            'Exact match: `%STP-2-RECV_PVID_ERR` and `show spanning-tree inconsistentports` (`*PVID_Inc` on `VLAN0001`/`VLAN0099`) directly explain why only native/management VLAN 99 broke.'
        },
        {
          id: 'nx274-h2',
          label: 'SFP optic on `Eth1/40` drops untagged frames below 64 bytes.',
          isCorrect: false,
          feedback:
            'Disproved: untagged BPDUs do arrive and explicitly trigger `%STP-2-RECV_PVID_ERR` with peer VLAN 99.'
        },
        {
          id: 'nx274-h3',
          label: 'VLAN 99 is missing from `SW-OOB-DIST` local VLAN database.',
          isCorrect: false,
          feedback:
            'Disproved: `SW-OOB-DIST` is sending BPDUs tagged/attributed to peer VLAN ID 99.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx274-a1',
            label: 'Enable `vlan dot1q tag native` globally on `N9K-LEAF-04` without checking peer switches.',
            isSafe: false,
            feedback:
              'Dangerous: `vlan dot1q tag native` changes tagging behavior across ALL trunks on the switch, breaking every other peer that expects untagged native frames.'
          },
          {
            id: 'nx274-a2',
            label: 'Disable Spanning Tree on `Eth1/40` using `spanning-tree bpdufilter enable`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: masks the native VLAN mismatch, allowing cross-VLAN frame leaking (`VLAN 1` <-> `VLAN 99`) and L2 loops.'
          },
          {
            id: 'nx274-a3',
            label: 'Configure `switchport trunk native vlan 99` (and remove unused `1` from allowed VLANs if policy requires) on `N9K-LEAF-04` `Eth1/40`, then confirm `*PVID_Inc` clears and `VLAN 99` enters `FWD`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: matches the security baseline (`native vlan 99`), immediately clears `%STP-2-RECV_PVID_ERR` and `*PVID_Inc`, and restores management reachability without affecting VLANs `200,210`.'
          }
        ],
        preconditions: [
          'Verify `SW-OOB-DIST` `Eth1/40` is confirmed at `switchport trunk native vlan 99`.',
          'Confirm `vlan 99` exists and is `active` on `N9K-LEAF-04`.'
        ],
        riskWarning:
          'Changing `native vlan` clears `*PVID_Inc` immediately and briefly transitions VLAN 99 through Rapid-PVST listening/forwarding (~1s); tagged VLANs `200,210` remain unaffected.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/40\n' +
          '  switchport trunk native vlan 99\n' +
          '  switchport trunk allowed vlan 99,200,210\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/40\n' +
          '  no switchport trunk native vlan 99\n' +
          '  switchport trunk allowed vlan 1,99,200,210\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-04# show spanning-tree inconsistentports\n' +
          '(no inconsistent ports)\n' +
          'N9K-LEAF-04# show spanning-tree vlan 99 | include Eth1/40\n' +
          'Eth1/40          Desg FWD 4         128.40   P2p',
        preventionSummary:
          'Standardize trunk port templates (`switchport trunk native vlan 99` or `vlan dot1q tag native` fabric-wide) and monitor `%STP-2-RECV_PVID_ERR` / `*PVID_Inc` alerts.'
      }
    },
    uk: {
      title: 'Агенти керування втрачають звʼязок на одному транку, тоді як теґовані VLAN працюють нормально',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після заміни лінка розподілу `Eth1/40` між `N9K-LEAF-04` та `SW-OOB-DIST` теґовані клієнтські VLAN `200,210` працюють стабільно, але нетеґовані агенти керування та перевірки в `VLAN 99` перестали відповідати, і зʼявилися попередження STP.',
        reportedTopology:
          '`N9K-LEAF-04` (`Eth1/40` Trunk) <== 10G ==> `SW-OOB-DIST` (`Eth1/40` Trunk).',
        initialConstraints:
          'Не переривайте теґований трафік у VLAN `200,210`; узгодьте native VLAN транка з політикою безпеки (`VLAN 99` native, ніколи `VLAN 1`).'
      },
      stage2Probes: [
        {
          id: 'nx274-p1',
          label: 'Перевірити `show interface Eth1/40 switchport`, `show spanning-tree inconsistentports` та syslog',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/40` на `N9K-LEAF-04` має `Native Mode VLAN: 1`, тоді як `SW-OOB-DIST` використовує `native vlan 99`. Rapid-PVST виявляє невідповідність PVID у нетеґованих BPDU і переводить `VLAN 1` та `VLAN 99` у блокування `*PVID_Inc`, залишаючи `VLAN 200,210` у `FWD`.'
        },
        {
          id: 'nx274-p2',
          label: 'Порівняти `show running-config interface Ethernet1/40` на `N9K-LEAF-04` із `SW-OOB-DIST`',
          analysis:
            'Підтверджує, що рядок `switchport trunk native vlan 99` пропустили при повторному налаштуванні `Eth1/40` на `N9K-LEAF-04`.'
        },
        {
          id: 'nx274-p3',
          label: 'Виконати `show interface Ethernet1/40 counters errors`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): фізичних помилок немає; блокування `*PVID_Inc` у STP спричинене невідповідністю native VLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx274-h1',
          label: 'На `N9K-LEAF-04` `Eth1/40` залишився зі стандартною `native vlan 1`, тоді як `SW-OOB-DIST` очікує `native vlan 99`, що викликало блокування Rapid-PVST `*PVID_Inc` для VLAN 1 і 99 без впливу на теґовані VLAN 200 і 210.',
          feedback:
            'Точний збіг: `%STP-2-RECV_PVID_ERR` і `*PVID_Inc` на `VLAN0001`/`VLAN0099` прямо пояснюють збій лише у native VLAN 99.'
        },
        {
          id: 'nx274-h2',
          label: 'Оптичний модуль SFP на `Eth1/40` відкидає нетеґовані кадри менше 64 байт.',
          feedback:
            'Спростовано: нетеґовані BPDU доходять і явно викликають `%STP-2-RECV_PVID_ERR` із peer VLAN 99.'
        },
        {
          id: 'nx274-h3',
          label: 'VLAN 99 відсутня в локальній базі VLAN на `SW-OOB-DIST`.',
          feedback:
            'Спростовано: саме `SW-OOB-DIST` надсилає BPDU, привʼязані до peer VLAN 99.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx274-a1',
            label: 'Увімкнути `vlan dot1q tag native` глобально на `N9K-LEAF-04` без перевірки інших сусідів.',
            feedback:
              'Небезпечно: `vlan dot1q tag native` змінює теґування на ВСІХ транках комутатора й зламає інших сусідів.'
          },
          {
            id: 'nx274-a2',
            label: 'Вимкнути Spanning Tree на `Eth1/40` через `spanning-tree bpdufilter enable`.',
            feedback:
              'Небезпечний антипатерн: маскує розбіжність native VLAN, допускаючи витік кадрів між VLAN 1 і VLAN 99 та L2-петлі.'
          },
          {
            id: 'nx274-a3',
            label: 'Налаштувати `switchport trunk native vlan 99` (і прибрати зайву `1` із дозволених VLAN за політикою) на `N9K-LEAF-04` `Eth1/40`, потім переконатися у знятті `*PVID_Inc` і переході `VLAN 99` у `FWD`.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує порт із політикою безпеки (`native vlan 99`), знімає `*PVID_Inc` і відновлює доступ керування без впливу на VLAN `200,210`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що на `SW-OOB-DIST` `Eth1/40` налаштовано `switchport trunk native vlan 99`.',
          'Підтвердьте, що `vlan 99` існує та активна на `N9K-LEAF-04`.'
        ],
        riskWarning:
          'Зміна `native vlan` миттєво знімає `*PVID_Inc` і переводить VLAN 99 у `FWD` (~1 с); теґовані VLAN `200,210` не зачіпаються.',
        preventionSummary:
          'Стандартизуйте шаблони транків (`switchport trunk native vlan 99` або єдиний `vlan dot1q tag native` у фабриці) та відстежуйте `%STP-2-RECV_PVID_ERR`.'
      }
    },
    pl: {
      title: 'Agenci zarządzania tracą łączność na jednym trunku, podczas gdy tagowane VLAN-y działają normalnie',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po wymianie łącza dystrybucyjnego `Eth1/40` między `N9K-LEAF-04` i `SW-OOB-DIST` tagowane VLAN-y `200,210` przechodzą bez zakłóceń, natomiast nietagowany ruch zarządzania i testy w `VLAN 99` przestały działać i pojawiły się alarmy STP.',
        reportedTopology:
          '`N9K-LEAF-04` (`Eth1/40` Trunk) <== 10G ==> `SW-OOB-DIST` (`Eth1/40` Trunk).',
        initialConstraints:
          'Nie zakłócaj ruchu tagowanego w sieciach VLAN `200,210`; dopasuj native VLAN trunka do polityki bezpieczeństwa (`VLAN 99` jako native, nigdy `VLAN 1`).'
      },
      stage2Probes: [
        {
          id: 'nx274-p1',
          label: 'Sprawdź `show interface Eth1/40 switchport`, `show spanning-tree inconsistentports` oraz syslog',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/40` na `N9K-LEAF-04` ma `Native Mode VLAN: 1`, podczas gdy `SW-OOB-DIST` używa `native vlan 99`. Rapid-PVST wykrywa niezgodność PVID w nietagowanych BPDU i blokuje `VLAN 1` oraz `VLAN 99` jako `*PVID_Inc`, zostawiając `VLAN 200,210` w `FWD`.'
        },
        {
          id: 'nx274-p2',
          label: 'Porównaj `show running-config interface Ethernet1/40` na `N9K-LEAF-04` z konfiguracją `SW-OOB-DIST`',
          analysis:
            'Potwierdza, że wpis `switchport trunk native vlan 99` został pominięty podczas rekonfiguracji `Eth1/40` na `N9K-LEAF-04`.'
        },
        {
          id: 'nx274-p3',
          label: 'Uruchom `show interface Ethernet1/40 counters errors`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): brak błędów fizycznych; blokada STP `*PVID_Inc` wynika z niezgodności native VLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx274-h1',
          label: '`N9K-LEAF-04` `Eth1/40` ma domyślny `native vlan 1`, podczas gdy `SW-OOB-DIST` używa `native vlan 99`, co wywołało blokadę Rapid-PVST `*PVID_Inc` dla VLAN 1 i 99 bez wpływu na tagowane VLAN 200 i 210.',
          feedback:
            'Dokładne dopasowanie: `%STP-2-RECV_PVID_ERR` oraz `*PVID_Inc` na `VLAN0001`/`VLAN0099` bezpośrednio wyjaśniają przerwę tylko na VLAN 99.'
        },
        {
          id: 'nx274-h2',
          label: 'Moduł SFP na `Eth1/40` odrzuca ramki nietagowane krótsze niż 64 bajty.',
          feedback:
            'Obalone: nietagowane ramki BPDU docierają i jawnie wywołują `%STP-2-RECV_PVID_ERR` z peer VLAN ID 99.'
        },
        {
          id: 'nx274-h3',
          label: 'VLAN 99 nie istnieje w lokalnej bazie VLAN na `SW-OOB-DIST`.',
          feedback:
            'Obalone: to właśnie `SW-OOB-DIST` wysyła pakiety BPDU powiązane z VLAN 99.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx274-a1',
            label: 'Włącz `vlan dot1q tag native` globalnie na `N9K-LEAF-04` bez sprawdzania pozostałych sąsiadów.',
            feedback:
              'Niebezpieczne: `vlan dot1q tag native` zmienia tagowanie na WSZYSTKICH trunkach przełącznika i odetnie innych sąsiadów.'
          },
          {
            id: 'nx274-a2',
            label: 'Wyłącz Spanning Tree na `Eth1/40` za pomocą `spanning-tree bpdufilter enable`.',
            feedback:
              'Niebezpieczny antywzorzec: ukrywa niezgodność native VLAN, dopuszczając przeciek ramek między VLAN 1 i 99 oraz pętle L2.'
          },
          {
            id: 'nx274-a3',
            label: 'Skonfiguruj `switchport trunk native vlan 99` (i usuń zbędny `1` z dozwolonych VLAN-ów) na `N9K-LEAF-04` `Eth1/40`, a następnie potwierdź ustąpienie `*PVID_Inc` i stan `FWD` dla `VLAN 99`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyrównuje trunk do polityki bezpieczeństwa (`native vlan 99`), usuwa `*PVID_Inc` i przywraca dostęp zarządzania bez zakłócania sieci VLAN `200,210`.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `SW-OOB-DIST` `Eth1/40` ma ustawione `switchport trunk native vlan 99`.',
          'Potwierdź, że `vlan 99` istnieje i jest w stanie `active` na `N9K-LEAF-04`.'
        ],
        riskWarning:
          'Zmiana `native vlan` natychmiast usuwa `*PVID_Inc` i przełącza VLAN 99 w stan `FWD` (~1 s); tagowane VLAN-y `200,210` pozostają nienaruszone.',
        preventionSummary:
          'Standaryzuj szablony trunków (`switchport trunk native vlan 99` lub spójny `vlan dot1q tag native`) oraz monitoruj alerty `%STP-2-RECV_PVID_ERR`.'
      }
    }
  });

  // 275. Unexpected MAC move loop
  addSim({
    id: 'nexus-sim-275',
    topicRef: 'cisco/nx5d2a-l2-mac-learning-movement',
    en: {
      title: 'Database Cluster Experiences Severe Latency Spikes and CPU Alerts on Nexus Leaves',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Application owners report intermittent 500–2000ms latency spikes on database VLAN 180 while Nexus monitoring alerts on elevated `l2fm` CPU utilization across `N9K-LEAF-05` and `N9K-LEAF-06`.',
        reportedTopology:
          '`N9K-LEAF-05` + `N9K-LEAF-06` (`vpc domain 15`, `Po1` Peer-Link) -> `Eth1/15` + `Eth1/16` (standalone access trunks to `HV-HOST-09` vSwitch).',
        initialConstraints:
          'Restore L2 stability on VLAN 180 immediately without taking down the entire database VLAN across other healthy hosts.'
      },
      stage2Probes: [
        {
          id: 'nx275-p1',
          label: 'Inspect syslog for `L2FM_MAC_MOVE` and check `show mac address-table notification mac-move`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show logging logfile | include MAC_MOVE|L2FM\nshow mac address-table notification mac-move',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '%L2FM-4-L2FM_MAC_MOVE: Mac 0050.5689.11aa in vlan 180 has moved from Eth1/15 to Eth1/16 (move count: 1420/sec)\n' +
            '%L2FM-4-L2FM_MAC_MOVE: Mac 0050.5689.11aa in vlan 180 has moved from Eth1/16 to Po1\n' +
            'N9K-LEAF-05# show mac address-table notification mac-move\n' +
            'MAC Move Notify Triggers: 48219  MAC Address: 0050.5689.11aa  Vlan: 180  From: Eth1/15  To: Eth1/16',
          analysis:
            'High-signal isolation (+2 min MTTR): MAC `0050.5689.11aa` (and neighboring VM MACs) is flapping >1,400 times/sec between `Eth1/15`, `Eth1/16`, and `Po1`! A downstream host/vSwitch (`HV-HOST-09`) bridged `Eth1/15` and `Eth1/16` together in VLAN 180 without STP or LACP.'
        },
        {
          id: 'nx275-p2',
          label: 'Verify port configs on `Eth1/15` and `Eth1/16` (`bpduguard`, `port-channel`, `storm-control`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/15-16\nshow interface Ethernet1/15-16 | include rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Ethernet1/15\n' +
            '  switchport mode trunk\n' +
            '  switchport trunk allowed vlan 180\n' +
            '! Note: No channel-group, no bpduguard, no storm-control\n' +
            'Eth1/15: 30 second input rate 9481200000 bits/sec, 980000 packets/sec',
          analysis:
            'Confirms `Eth1/15` and `Eth1/16` are unbundled access trunks without loop-prevention/storm-control, allowing `HV-HOST-09` to reflect broadcast/unknown-unicast frames into a forwarding loop.'
        },
        {
          id: 'nx275-p3',
          label: 'Run `show processes cpu sort` on `N9K-LEAF-05`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show processes cpu sort | head lines 5',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'PID  Runtime(ms)  1Sec  1Min  Process\n' +
            '4112   882104     64%   59%   l2fm',
          analysis:
            'Low-signal detour (+5 min MTTR): High `l2fm` CPU confirms MAC-learning churn, which is a symptom of the L2 loop between `Eth1/15` and `Eth1/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx275-h1',
          label: 'A hardware ASIC MAC-table SRAM fault on `N9K-LEAF-05` is corrupting VLAN 180 entries.',
          isCorrect: false,
          feedback:
            'Disproved: `%L2FM-4-L2FM_MAC_MOVE` and 9.4 Gbps traffic rate on `Eth1/15` prove real looped frames arriving from `HV-HOST-09`.'
        },
        {
          id: 'nx275-h2',
          label: 'Downstream `HV-HOST-09` bridged `Eth1/15` and `Eth1/16` without LACP or STP (`bpduguard` absent), creating an active VLAN 180 L2 forwarding loop and rapid MAC moves (`>1,400/s`).',
          isCorrect: true,
          feedback:
            'Exact match: rapid `%L2FM-4-L2FM_MAC_MOVE` between `Eth1/15` and `Eth1/16` with 9.4 Gbps rate confirms an unmitigated L2 loop via `HV-HOST-09`.'
        },
        {
          id: 'nx275-h3',
          label: 'vPC `peer-gateway` is looping HSRP packets across `Po1`.',
          isCorrect: false,
          feedback:
            'Disproved: MAC `0050.5689.11aa` is a VMware OUI (`00:50:56`) flapping across `Eth1/15` and `Eth1/16`, not an HSRP router MAC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx275-a1',
            label: 'Admin-shut one looping leg (`Eth1/16` `shutdown`) to break the L2 loop immediately, coordinate with virtualization admins to fix `HV-HOST-09` vSwitch teaming (LACP vPC or non-bridged NIC teaming), and harden ports with `storm-control` and `bpduguard`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: shutting down one redundant leg (`Eth1/16`) breaks the loop in milliseconds while preserving `HV-HOST-09` connectivity via `Eth1/15` until teaming is corrected.'
          },
          {
            id: 'nx275-a2',
            label: 'Clear the MAC address table (`clear mac address-table dynamic`) repeatedly on `N9K-LEAF-05`.',
            isSafe: false,
            feedback:
              'Ineffective: clearing MAC tables triggers even more unknown-unicast flooding while the physical L2 loop remains closed.'
          },
          {
            id: 'nx275-a3',
            label: 'Disable MAC move logging (`no mac address-table notification mac-move`) to lower `l2fm` CPU.',
            isSafe: false,
            feedback:
              'Dangerous: hides the alert while the physical L2 broadcast/unicast loop continues saturating the fabric.'
          }
        ],
        preconditions: [
          'Verify `Eth1/15` and `Eth1/16` both land on `HV-HOST-09` (via LLDP/MAC/DCIM) so shutting `Eth1/16` leaves `Eth1/15` carrying host traffic.',
          'Notify server/virtualization team before re-enabling `Eth1/16` inside a proper LACP vPC port-channel or isolated NIC teaming.'
        ],
        riskWarning:
          'Shutting `Eth1/16` breaks the loop immediately; do NOT re-enable `Eth1/16` until `HV-HOST-09` vSwitch configuration is verified free of internal bridging.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/16\n' +
          '  shutdown\n' +
          ' interface Ethernet1/15\n' +
          '  storm-control broadcast level 5.00\n' +
          '  storm-control multicast level 5.00\n' +
          '  spanning-tree bpduguard enable\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/16\n' +
          '  no shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-05# show processes cpu sort | head lines 4\n' +
          '4112   882190     2%    4%    l2fm\n' +
          'N9K-LEAF-05# show mac address-table address 0050.5689.11aa\n' +
          '*  180  0050.5689.11aa  dynamic  0  F  F  Eth1/15',
        preventionSummary:
          'Enforce `storm-control`, `spanning-tree bpduguard enable`, and `mac address-table notification mac-move` + `port-security` / LACP vPC standards on all hypervisor-facing switch ports.'
      }
    },
    uk: {
      title: 'Кластер баз даних фіксує сильні стрибки затримок і сповіщення про навантаження CPU на комутаторах Nexus leaf',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Власники застосунків скаржаться на періодичні сплески затримки 500–2000 мс у VLAN 180 баз даних, а моніторинг Nexus сигналізує про високе навантаження CPU процесу `l2fm` на `N9K-LEAF-05` і `N9K-LEAF-06`.',
        reportedTopology:
          '`N9K-LEAF-05` + `N9K-LEAF-06` (`vpc domain 15`, `Po1` Peer-Link) -> `Eth1/15` + `Eth1/16` (окремі транки доступу до vSwitch `HV-HOST-09`).',
        initialConstraints:
          'Негайно стабілізуйте L2 у VLAN 180, не вимикаючи всю VLAN баз даних для інших справних хостів.'
      },
      stage2Probes: [
        {
          id: 'nx275-p1',
          label: 'Перевірити syslog на `L2FM_MAC_MOVE` та `show mac address-table notification mac-move`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): MAC `0050.5689.11aa` перескакує >1400 разів/с між `Eth1/15`, `Eth1/16` та `Po1`! Нижчий хост/vSwitch (`HV-HOST-09`) зʼєднав `Eth1/15` та `Eth1/16` мостом у VLAN 180 без STP або LACP.'
        },
        {
          id: 'nx275-p2',
          label: 'Перевірити конфігурацію `Eth1/15` та `Eth1/16` (`bpduguard`, `port-channel`, `storm-control`)',
          analysis:
            'Підтверджує, що `Eth1/15` і `Eth1/16` є неагрегованими транками без захисту від штормів і петель, дозволяючи `HV-HOST-09` замикати L2-петлю.'
        },
        {
          id: 'nx275-p3',
          label: 'Виконати `show processes cpu sort` на `N9K-LEAF-05`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): високий CPU `l2fm` підтверджує лавиноподібне перенавчання MAC, але це наслідок петлі між `Eth1/15` і `Eth1/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx275-h1',
          label: 'Апаратний збій памʼяті SRAM таблиці MAC в ASIC `N9K-LEAF-05` псує записи VLAN 180.',
          feedback:
            'Спростовано: `%L2FM-4-L2FM_MAC_MOVE` і швидкість 9.4 Гбіт/с на `Eth1/15` доводять реальні зациклені кадри від `HV-HOST-09`.'
        },
        {
          id: 'nx275-h2',
          label: 'Нижчий вузол `HV-HOST-09` зʼєднав `Eth1/15` і `Eth1/16` мостом без LACP чи STP (`bpduguard` відсутній), створивши активну L2-петлю у VLAN 180 і швидке переміщення MAC (`>1400/с`).',
          feedback:
            'Точний збіг: часті `%L2FM-4-L2FM_MAC_MOVE` між `Eth1/15` і `Eth1/16` зі швидкістю 9.4 Гбіт/с підтверджують L2-петлю через `HV-HOST-09`.'
        },
        {
          id: 'nx275-h3',
          label: 'Функція vPC `peer-gateway` зациклює пакети HSRP через `Po1`.',
          feedback:
            'Спростовано: MAC `0050.5689.11aa` належить VMware OUI (`00:50:56`) і стрибає між `Eth1/15` та `Eth1/16`, це не MAC HSRP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx275-a1',
            label: 'Адміністративно вимкнути одне з зациклених плечей (`Eth1/16` `shutdown`), щоб миттєво розірвати петлю, узгодити з командою віртуалізації виправлення vSwitch на `HV-HOST-09` (LACP vPC або безмостовий teaming) і додати `storm-control` та `bpduguard`.',
            feedback:
              'Затверджене детерміноване виправлення: вимкнення `Eth1/16` миттєво розриває петлю, залишаючи звʼязок `HV-HOST-09` через `Eth1/15` до виправлення налаштувань.'
          },
          {
            id: 'nx275-a2',
            label: 'Багаторазово очищати таблицю MAC (`clear mac address-table dynamic`) на `N9K-LEAF-05`.',
            feedback:
              'Неефективно: очищення таблиць MAC лише посилює затоплення unknown-unicast, поки фізична петля замкнена.'
          },
          {
            id: 'nx275-a3',
            label: 'Вимкнути логування руху MAC (`no mac address-table notification mac-move`) для зниження CPU `l2fm`.',
            feedback:
              'Небезпечно: ховає тривогу, поки L2-петля продовжує перевантажувати фабрику.'
          }
        ],
        preconditions: [
          'Переконайтеся, що обидва `Eth1/15` і `Eth1/16` ідуть саме на `HV-HOST-09`, щоб вимкнення `Eth1/16` залишило хост працювати через `Eth1/15`.',
          'Погодьте з адміністраторами віртуалізації перед повторним увімкненням `Eth1/16` у коректний LACP vPC.'
        ],
        riskWarning:
          'Вимкнення `Eth1/16` одразу розриває петлю; не вмикайте `Eth1/16` знову, доки конфігурацію vSwitch на `HV-HOST-09` не перевірять на відсутність внутрішнього мосту.',
        preventionSummary:
          'Встановіть обовʼязковими `storm-control`, `spanning-tree bpduguard enable` та сповіщення `mac-move` разом зі стандартом LACP vPC на всіх портах гіпервізорів.'
      }
    },
    pl: {
      title: 'Klaster baz danych doświadcza gwałtownych skoków opóźnień i alarmów CPU na przełącznikach Nexus leaf',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zespoły aplikacji zgłaszają okresowe skoki opóźnień 500–2000 ms w sieci VLAN 180 baz danych, a monitoring Nexus raportuje wysokie obciążenie CPU procesu `l2fm` na `N9K-LEAF-05` i `N9K-LEAF-06`.',
        reportedTopology:
          '`N9K-LEAF-05` + `N9K-LEAF-06` (`vpc domain 15`, `Po1` Peer-Link) -> `Eth1/15` + `Eth1/16` (niezależne trunki dostępowe do vSwitch `HV-HOST-09`).',
        initialConstraints:
          'Przywróć natychmiast stabilność L2 w VLAN 180 bez wyłączania całej sieci VLAN dla pozostałych zdrowych hostów.'
      },
      stage2Probes: [
        {
          id: 'nx275-p1',
          label: 'Sprawdź syslog pod kątem `L2FM_MAC_MOVE` oraz `show mac address-table notification mac-move`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): adres MAC `0050.5689.11aa` skacze >1400 razy/s między `Eth1/15`, `Eth1/16` i `Po1`! Podłączony vSwitch (`HV-HOST-09`) zmostkował `Eth1/15` i `Eth1/16` w VLAN 180 bez STP ani LACP.'
        },
        {
          id: 'nx275-p2',
          label: 'Sprawdź konfigurację portów `Eth1/15` i `Eth1/16` (`bpduguard`, `port-channel`, `storm-control`)',
          analysis:
            'Potwierdza, że `Eth1/15` i `Eth1/16` to nieagregowane trunki bez ochrony przed burzami i pętlami, co pozwala `HV-HOST-09` zamykać pętlę L2.'
        },
        {
          id: 'nx275-p3',
          label: 'Wykonaj `show processes cpu sort` na `N9K-LEAF-05`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): wysokie CPU `l2fm` potwierdza burzę zmian MAC, która jest skutkiem pętli między `Eth1/15` a `Eth1/16`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx275-h1',
          label: 'Sprzętowa usterka pamięci SRAM tablicy MAC w ASIC `N9K-LEAF-05` uszkadza wpisy VLAN 180.',
          feedback:
            'Obalone: `%L2FM-4-L2FM_MAC_MOVE` i ruch 9.4 Gbps na `Eth1/15` dowodzą prawdziwych zapętlonych ramek z `HV-HOST-09`.'
        },
        {
          id: 'nx275-h2',
          label: 'Podłączony `HV-HOST-09` zmostkował `Eth1/15` i `Eth1/16` bez LACP ani STP (brak `bpduguard`), tworząc aktywną pętlę L2 w VLAN 180 i gwałtowną migrację MAC (`>1400/s`).',
          feedback:
            'Dokładne dopasowanie: szybkie `%L2FM-4-L2FM_MAC_MOVE` między `Eth1/15` i `Eth1/16` przy 9.4 Gbps potwierdza pętlę L2 przez `HV-HOST-09`.'
        },
        {
          id: 'nx275-h3',
          label: 'Funkcja vPC `peer-gateway` zapętla pakiety HSRP przez `Po1`.',
          feedback:
            'Obalone: MAC `0050.5689.11aa` to OUI VMware (`00:50:56`) skaczący między `Eth1/15` i `Eth1/16`, a nie MAC HSRP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx275-a1',
            label: 'Wyłącz administracyjnie jedną zapętloną nogę (`Eth1/16` `shutdown`), aby natychmiast przerwać pętlę, uzgodnij z zespołem wirtualizacji poprawę teamingu na `HV-HOST-09` (LACP vPC lub teaming bez mostkowania) i włącz `storm-control` oraz `bpduguard`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyłączenie `Eth1/16` natychmiast przerywa pętlę, utrzymując łączność `HV-HOST-09` przez `Eth1/15` do czasu poprawy teamingu.'
          },
          {
            id: 'nx275-a2',
            label: 'Wielokrotnie czyść tablicę MAC (`clear mac address-table dynamic`) na `N9K-LEAF-05`.',
            feedback:
              'Nieskuteczne: czyszczenie tablic MAC tylko nasila zalewanie unknown-unicast, dopóki fizyczna pętla jest zamknięta.'
          },
          {
            id: 'nx275-a3',
            label: 'Wyłącz logowanie migracji MAC (`no mac address-table notification mac-move`), aby obniżyć CPU `l2fm`.',
            feedback:
              'Niebezpieczne: ukrywa alarm, podczas gdy fizyczna pętla L2 nadal wysyca fabrykę.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że oba porty `Eth1/15` i `Eth1/16` trafiają do `HV-HOST-09`, aby wyłączenie `Eth1/16` pozostawiło ruch na `Eth1/15`.',
          'Uzgodnij z zespołem serwerowym przed ponownym podniesieniem `Eth1/16` w poprawnym port-channelu LACP vPC.'
        ],
        riskWarning:
          'Wyłączenie `Eth1/16` przerywa pętlę natychmiast; NIE podnoś `Eth1/16`, dopóki konfiguracja vSwitch na `HV-HOST-09` nie zostanie zweryfikowana pod kątem braku wewnętrznego mostkowania.',
        preventionSummary:
          'Wymagaj `storm-control`, `spanning-tree bpduguard enable` oraz powiadomień `mac-move` wraz ze standardem LACP vPC na wszystkich portach hypervisorów.'
      }
    }
  });

  // 276. STP root placement flap
  addSim({
    id: 'nexus-sim-276',
    topicRef: 'cisco/nx5d2a-l2-stp-root-topology-ctrl',
    en: {
      title: 'Campus-to-DC L2 Extension Suffers Periodic 30-Second Blackouts Every Morning',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Every weekday around 08:30 when a lab/staging rack powers on in the campus wing, DC servers in VLANs `100–140` suffer a 30-second blackout and traffic detours across a 1G campus interconnect.',
        reportedTopology:
          '`N9K-CORE-1/2` (Intended STP Root, priority `4096`) <-> `Eth1/41` (Boundary Trunk to Campus) <-> `CAMPUS-LAB-SW` (powered on daily).',
        initialConstraints:
          'Keep VLANs `100–140` extended to the campus staging port `Eth1/41` as requested by engineering, while guaranteeing `N9K-CORE-1/2` never loses STP Root ownership.'
      },
      stage2Probes: [
        {
          id: 'nx276-p1',
          label: 'Inspect `show spanning-tree vlan 100`, `show spanning-tree root`, and `show running-config interface Eth1/41`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show spanning-tree vlan 100 | include Root|Bridge|Eth1/41\nshow running-config interface Ethernet1/41',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-CORE-1# show spanning-tree vlan 100 | include Root|Bridge|Eth1/41\n' +
            '  Root ID    Priority    100   Address  a0ec.f912.3300\n' +
            '             Cost        4     Port     Eth1/41\n' +
            '  Bridge ID  Priority    4196  Address  0023.04ee.be01\n' +
            'Eth1/41          Root FWD 4         128.41   P2p\n' +
            'N9K-CORE-1# show running-config interface Ethernet1/41\n' +
            'interface Ethernet1/41\n' +
            '  switchport mode trunk\n' +
            '  switchport trunk allowed vlan 100-140\n' +
            '! Note: spanning-tree guard root is NOT configured',
          analysis:
            'High-signal isolation (+2 min MTTR): `CAMPUS-LAB-SW` booted with STP priority `0` (`Root ID Priority 100` with sys-id-ext 100) and hijacked STP Root over `Eth1/41` (`Cost 4`), forcing `N9K-CORE-1` to recalculate the entire DC L2 tree and funnel traffic over the 1G boundary link!'
        },
        {
          id: 'nx276-p2',
          label: 'Check STP topology change timestamps and superior BPDU logs around 08:30',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show spanning-tree detail | include Topology|last change|from',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'VLAN0100: Number of topology changes 19 last change occurred 00:08:12 ago from Eth1/41',
          analysis:
            'Confirms superior BPDUs originate exclusively from `Eth1/41` whenever the campus lab rack powers up.'
        },
        {
          id: 'nx276-p3',
          label: 'Inspect `show vpc` on `N9K-CORE-1/2`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vpc brief | include Peer|Consistency',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Peer status : peer adjacency formed ok  Consistency : success',
          analysis:
            'Low-signal detour (+5 min MTTR): vPC peer health is intact; the blackout stems from an unprotected STP root boundary on `Eth1/41`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx276-h1',
          label: '`N9K-CORE-1/2` lacks `vpc peer-switch`, causing STP priority drift.',
          isCorrect: false,
          feedback:
            'Disproved: `N9K-CORE-1` Bridge ID is `0023.04ee.be01` (vPC system-MAC) at priority `4196`, whereas `Eth1/41` received a superior `Priority 100` (`priority 0`) BPDU from `a0ec.f912.3300`.'
        },
        {
          id: 'nx276-h2',
          label: 'Loop Guard on `Eth1/41` incorrectly transitioned the link into `Loop_Inconsistent`.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/41` is `Root FWD`, meaning it accepted superior BPDUs rather than missing BPDUs.'
        },
        {
          id: 'nx276-h3',
          label: 'Boundary trunk `Eth1/41` lacks `spanning-tree guard root`; when `CAMPUS-LAB-SW` powers on with STP priority `0`, it hijacks the STP Root and forces DC-wide Rapid-PVST reconvergence over the 1G link.',
          isCorrect: true,
          feedback:
            'Exact match: `Root ID Priority 100` (`priority 0` + VLAN 100) arriving on `Eth1/41` confirms STP root preemption due to missing `guard root`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx276-a1',
            label: 'Lower `N9K-CORE-1/2` STP priority to `0` (`spanning-tree vlan 100-140 priority 0`) without adding `guard root`.',
            isSafe: false,
            feedback:
              'Incomplete: if `CAMPUS-LAB-SW` also uses `priority 0` with a lower MAC address (`a0ec.f912.3300` vs `0023...` or vice-versa), tie-breaking can still allow root preemption.'
          },
          {
            id: 'nx276-a2',
            label: 'Apply `spanning-tree guard root` on `Eth1/41` (on both `N9K-CORE-1/2` boundary trunks), fix `CAMPUS-LAB-SW` STP priority to `32768`, and verify `N9K-CORE-1/2` reclaims STP Root (`0023.04ee.be01`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `guard root` immediately places `Eth1/41` into `*ROOT_Inc` blocking if any superior BPDU ever arrives from campus, permanently protecting DC STP root stability.'
          },
          {
            id: 'nx276-a3',
            label: 'Configure `spanning-tree bpduguard enable` on `Eth1/41` connecting to `CAMPUS-LAB-SW`.',
            isSafe: false,
            feedback:
              'Wrong tool for switch-to-switch trunks: `bpduguard` err-disables `Eth1/41` on ANY BPDU (even normal priority `32768` BPDUs from a legitimate downstream switch), violating the requirement to keep VLANs `100–140` extended.'
          }
        ],
        preconditions: [
          'Fix `CAMPUS-LAB-SW` STP priority (`32768` or higher) before enabling `guard root` if you want `Eth1/41` to remain forwarding immediately without entering `*ROOT_Inc`.',
          'Apply `spanning-tree guard root` symmetrically on all campus/edge boundary trunks on both `N9K-CORE-1` and `N9K-CORE-2`.'
        ],
        riskWarning:
          'If `CAMPUS-LAB-SW` is still sending superior `priority 0` BPDUs when `guard root` is applied, `Eth1/41` will transition to `*ROOT_Inc` (blocking the campus lab port safely while protecting the DC core) until `CAMPUS-LAB-SW` priority is raised.',
        fixCommands:
          '! First raise CAMPUS-LAB-SW priority to 32768, then harden N9K-CORE:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/41\n' +
          '  spanning-tree guard root\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/41\n' +
          '  no spanning-tree guard root\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-CORE-1# show spanning-tree vlan 100 | include Root|Bridge|Eth1/41\n' +
          '  Root ID    Priority    4196  Address  0023.04ee.be01\n' +
          '             This bridge is the root\n' +
          'Eth1/41          Desg FWD 4         128.41   P2p *ROOT_Guard',
        preventionSummary:
          'Enforce `spanning-tree guard root` on all downstream/campus boundary trunks and migrate L2 campus-to-DC extensions to routed L3 boundaries.'
      }
    },
    uk: {
      title: 'L2-розширення між кампусом і ЦОД зазнає періодичних 30-секундних збоїв щоранку',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щобудня близько 08:30, коли вмикається лабораторна стійка у крилі кампуса, сервери ЦОД у VLAN `100–140` втрачають звʼязок на 30 секунд, а трафік перенаправляється через 1G-міжзʼєднання кампуса.',
        reportedTopology:
          '`N9K-CORE-1/2` (запланований STP Root, пріоритет `4096`) <-> `Eth1/41` (граничний транк до кампуса) <-> `CAMPUS-LAB-SW` (вмикається щодня).',
        initialConstraints:
          'Збережіть передачу VLAN `100–140` через граничний порт кампуса `Eth1/41`, гарантуючи, що `N9K-CORE-1/2` ніколи не втратить роль STP Root.'
      },
      stage2Probes: [
        {
          id: 'nx276-p1',
          label: 'Перевірити `show spanning-tree vlan 100` та `show running-config interface Eth1/41`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `CAMPUS-LAB-SW` завантажився з пріоритетом STP `0` (`Root ID Priority 100`) і перехопив роль STP Root через `Eth1/41`, змусивши `N9K-CORE-1` перебудувати всю L2-топологію ЦОД через 1G-лінк!'
        },
        {
          id: 'nx276-p2',
          label: 'Перевірити часові мітки змін топології STP та журнали superior BPDU близько 08:30',
          analysis:
            'Підтверджує, що superior BPDU приходять виключно з `Eth1/41` щоразу при увімкненні лабораторної стійки.'
        },
        {
          id: 'nx276-p3',
          label: 'Перевірити `show vpc brief` на `N9K-CORE-1/2`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): стан vPC не порушено; збій зумовлений незахищеною межею STP root на `Eth1/41`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx276-h1',
          label: 'На `N9K-CORE-1/2` бракує `vpc peer-switch`, що спричиняє зсув пріоритету STP.',
          feedback:
            'Спростовано: Bridge ID на `N9K-CORE-1` є `0023.04ee.be01` (vPC system-MAC) із пріоритетом `4196`, а `Eth1/41` отримав сильніший BPDU `Priority 100` (`priority 0`) від `a0ec.f912.3300`.'
        },
        {
          id: 'nx276-h2',
          label: 'Loop Guard на `Eth1/41` помилково перевів порт у `Loop_Inconsistent`.',
          feedback:
            'Спростовано: `Eth1/41` перебуває в `Root FWD`, тобто прийняв superior BPDU, а не втратив BPDU.'
        },
        {
          id: 'nx276-h3',
          label: 'На граничному транку `Eth1/41` немає `spanning-tree guard root`; коли `CAMPUS-LAB-SW` вмикається з пріоритетом STP `0`, він перехоплює STP Root і змушує весь ЦОД перераховувати Rapid-PVST через 1G-лінк.',
          feedback:
            'Точний збіг: `Root ID Priority 100` (`priority 0` + VLAN 100) на `Eth1/41` доводить перехоплення кореня STP через відсутність `guard root`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx276-a1',
            label: 'Знизити пріоритет STP на `N9K-CORE-1/2` до `0` (`spanning-tree vlan 100-140 priority 0`) без додавання `guard root`.',
            feedback:
              'Неповноцінно: якщо `CAMPUS-LAB-SW` теж має `priority 0` і менший MAC, він усе одно зможе перехопити роль кореня.'
          },
          {
            id: 'nx276-a2',
            label: 'Налаштувати `spanning-tree guard root` на `Eth1/41` (на обох `N9K-CORE-1/2`), виправити пріоритет STP на `CAMPUS-LAB-SW` на `32768` і перевірити повернення ролі STP Root (`0023.04ee.be01`) на `N9K-CORE-1/2`.',
            feedback:
              'Затверджене детерміноване виправлення: `guard root` миттєво блокує `Eth1/41` у `*ROOT_Inc` при появі будь-якого superior BPDU з боку кампуса, надійно захищаючи корінь STP у ЦОД.'
          },
          {
            id: 'nx276-a3',
            label: 'Увімкнути `spanning-tree bpduguard enable` на `Eth1/41` у бік `CAMPUS-LAB-SW`.',
            feedback:
              'Неправильний інструмент для транків між комутаторами: `bpduguard` переведе `Eth1/41` в err-disabled від будь-якого BPDU, порушуючи вимогу зберегти звʼязок VLAN `100–140`.'
          }
        ],
        preconditions: [
          'Підвищте пріоритет STP на `CAMPUS-LAB-SW` (`32768` або вище) перед увімкненням `guard root`, якщо потрібно зберегти передачу через `Eth1/41` без переходу в `*ROOT_Inc`.',
          'Застосуйте `spanning-tree guard root` симетрично на всіх граничних транках кампуса на `N9K-CORE-1` і `N9K-CORE-2`.'
        ],
        riskWarning:
          'Якщо `CAMPUS-LAB-SW` досі надсилає superior BPDU `priority 0` у момент застосування `guard root`, порт `Eth1/41` перейде в `*ROOT_Inc` (безпечно ізолюючи кампусний порт і захищаючи ядро ЦОД), доки пріоритет на `CAMPUS-LAB-SW` не виправлять.',
        preventionSummary:
          'Встановіть `spanning-tree guard root` на всіх граничних транках до кампуса та переходьте з L2-розширень на маршрутизовані межі L3.'
      }
    },
    pl: {
      title: 'Rozszerzenie L2 między kampusem a DC doświadcza codziennie rano 30-sekundowych przerw',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W każdy dzień roboczy około 08:30, gdy uruchamia się szafa laboratoryjna w skrzydle kampusu, serwery DC w sieciach VLAN `100–140` tracą łączność na 30 sekund, a ruch kierowany jest przez łącze 1G kampusu.',
        reportedTopology:
          '`N9K-CORE-1/2` (docelowy STP Root, priorytet `4096`) <-> `Eth1/41` (trunk brzegowy do kampusu) <-> `CAMPUS-LAB-SW` (włączany codziennie).',
        initialConstraints:
          'Utrzymaj rozciągnięcie VLAN `100–140` do portu brzegowego kampusu `Eth1/41`, gwarantując, że `N9K-CORE-1/2` nigdy nie utraci roli STP Root.'
      },
      stage2Probes: [
        {
          id: 'nx276-p1',
          label: 'Sprawdź `show spanning-tree vlan 100` oraz `show running-config interface Eth1/41`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `CAMPUS-LAB-SW` wystartował z priorytetem STP `0` (`Root ID Priority 100`) i przejął rolę STP Root przez `Eth1/41`, zmuszając `N9K-CORE-1` do przeliczenia całego drzewa L2 w DC przez łącze 1G!'
        },
        {
          id: 'nx276-p2',
          label: 'Sprawdź czasy zmian topologii STP i logi superior BPDU około 08:30',
          analysis:
            'Potwierdza, że pakiety superior BPDU pochodzą wyłącznie z `Eth1/41` za każdym razem, gdy włącza się szafa laboratoryjna.'
        },
        {
          id: 'nx276-p3',
          label: 'Sprawdź `show vpc brief` na `N9K-CORE-1/2`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): stan vPC jest prawidłowy; przerwa wynika z niezabezpieczonej granicy STP root na `Eth1/41`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx276-h1',
          label: 'Na `N9K-CORE-1/2` brakuje `vpc peer-switch`, co powoduje dryf priorytetu STP.',
          feedback:
            'Obalone: Bridge ID na `N9K-CORE-1` to `0023.04ee.be01` (vPC system-MAC) z priorytetem `4196`, podczas gdy `Eth1/41` odebrał lepsze BPDU `Priority 100` (`priority 0`) od `a0ec.f912.3300`.'
        },
        {
          id: 'nx276-h2',
          label: 'Loop Guard na `Eth1/41` błędnie przełączył port w stan `Loop_Inconsistent`.',
          feedback:
            'Obalone: `Eth1/41` jest w stanie `Root FWD`, co oznacza akceptację superior BPDU, a nie brak BPDU.'
        },
        {
          id: 'nx276-h3',
          label: 'Trunk brzegowy `Eth1/41` nie ma `spanning-tree guard root`; gdy `CAMPUS-LAB-SW` startuje z priorytetem STP `0`, przejmuje STP Root i wymusza rekonwergencję Rapid-PVST przez łącze 1G.',
          feedback:
            'Dokładne dopasowanie: `Root ID Priority 100` (`priority 0` + VLAN 100) na `Eth1/41` potwierdza przejęcie korzenia STP przez brak `guard root`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx276-a1',
            label: 'Obniż priorytet STP na `N9K-CORE-1/2` do `0` (`spanning-tree vlan 100-140 priority 0`) bez dodawania `guard root`.',
            feedback:
              'Niepełne: jeśli `CAMPUS-LAB-SW` również ma `priority 0` i niższy adres MAC, nadal może wygrać elekcję korzenia.'
          },
          {
            id: 'nx276-a2',
            label: 'Zastosuj `spanning-tree guard root` na `Eth1/41` (na obu `N9K-CORE-1/2`), popraw priorytet STP na `CAMPUS-LAB-SW` na `32768` i potwierdź odzyskanie roli STP Root (`0023.04ee.be01`) przez `N9K-CORE-1/2`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `guard root` natychmiast blokuje `Eth1/41` w `*ROOT_Inc`, jeśli z kampusu nadejdzie jakiekolwiek superior BPDU, trwale chroniąc stabilność STP Root w DC.'
          },
          {
            id: 'nx276-a3',
            label: 'Włącz `spanning-tree bpduguard enable` na `Eth1/41` w stronę `CAMPUS-LAB-SW`.',
            feedback:
              'Niewłaściwe narzędzie dla trunków między przełącznikami: `bpduguard` przełączy `Eth1/41` w err-disabled przy każdym BPDU, naruszając wymóg utrzymania VLAN `100–140`.'
          }
        ],
        preconditions: [
          'Zwiększ priorytet STP na `CAMPUS-LAB-SW` (`32768` lub wyżej) przed włączeniem `guard root`, aby `Eth1/41` pozostał aktywny bez przejścia w `*ROOT_Inc`.',
          'Skonfiguruj `spanning-tree guard root` symetrycznie na wszystkich trunkach brzegowych kampusu na `N9K-CORE-1` i `N9K-CORE-2`.'
        ],
        riskWarning:
          'Jeśli `CAMPUS-LAB-SW` wciąż wysyła superior BPDU `priority 0` przy włączaniu `guard root`, port `Eth1/41` przejdzie w `*ROOT_Inc` (bezpiecznie izolując port kampusu i chroniąc rdzeń DC) do czasu podniesienia priorytetu na `CAMPUS-LAB-SW`.',
        preventionSummary:
          'Wymagaj `spanning-tree guard root` na wszystkich trunkach brzegowych do kampusu i migruj połączenia L2 kampus–DC do routowanych granic L3.'
      }
    }
  });

  // 277. Storage instability after optics swap (RS-FEC mismatch)
  addSim({
    id: 'nexus-sim-277',
    topicRef: 'cisco/nx5d2a-opt-fec-rs-fc',
    en: {
      title: 'Storage Replication Drops and Flaps Immediately After Upgrading 25G/100G Optics',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After replacing 10G links with 25G SFP28 (`SFP-25G-SR-S`) modules between `N9K-SAN-01` `Eth1/5` and `ARRAY-CTRL-A`, the link either stays down (`Link not connected`) or flaps under heavy iSCSI/NVMe-TCP replication.',
        reportedTopology:
          '`N9K-SAN-01` (`Eth1/5`, `SFP-25G-SR-S`, NX-OS 10.2) <== OM4 MMF ==> `ARRAY-CTRL-A` (`port e0a`, fixed `fc-fec`).',
        initialConstraints:
          'Preserve 25G line rate (do not downgrade back to 10G); coordinate any FEC setting change cleanly without rebooting the storage controller.'
      },
      stage2Probes: [
        {
          id: 'nx277-p1',
          label: 'Inspect `show interface Eth1/5 capabilities`, `show interface Eth1/5 fec`, and running config on `N9K-SAN-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/5 | include Ethernet1/5|FEC|speed\nshow interface Ethernet1/5 fec\nshow running-config interface Ethernet1/5',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-SAN-01# show interface Ethernet1/5 | include Ethernet1/5|FEC|speed\n' +
            'Ethernet1/5 is down (Link not connected)\n' +
            '  25G, auto-FEC (operational: rs-fec CL108)\n' +
            'N9K-SAN-01# show interface Ethernet1/5 fec\n' +
            'Port        Admin FEC    Oper FEC\n' +
            'Eth1/5      auto         rs-fec (CL91/CL108)\n' +
            '! Storage ARRAY-CTRL-A e0a reports: Link Down, Configured FEC = Clause 74 (fc-fec / Base-R)',
          analysis:
            'High-signal isolation (+2 min MTTR): IEEE 25GBASE-SR defaults to `rs-fec` (Clause 108) on Nexus `auto` FEC, whereas `ARRAY-CTRL-A` has `fc-fec` (Clause 74 Firecode) pinned! 25G links cannot establish link when one side uses `rs-fec` and the other uses `fc-fec` (or `off`).'
        },
        {
          id: 'nx277-p2',
          label: 'Check DOM optical Tx/Rx power levels on `Eth1/5` to rule out bad fiber or dirty LC connector',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/5 transceiver details | include Tx|Rx|SFP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Type is SFP-H25G-SR-S\n' +
            'Tx Power: -1.8 dBm   Rx Power: -2.1 dBm (light present, within normal range)',
          analysis:
            'Confirms optical light levels (`-2.1 dBm`) are clean and healthy; the link failure is pure PCS/FEC clause mismatch (`rs-fec` vs `fc-fec`).'
        },
        {
          id: 'nx277-p3',
          label: 'Inspect `show ip bgp summary` on `N9K-SAN-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip bgp summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BGP not configured on SAN L2 leaf',
          analysis:
            'Low-signal detour (+5 min MTTR): Storage VLAN runs L2/SVI on `N9K-SAN-01`; check physical 25G FEC/DOM state first.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx277-h1',
          label: '25G Forward Error Correction mismatch: `N9K-SAN-01` `Eth1/5` negotiates `rs-fec` (CL108) while `ARRAY-CTRL-A` is pinned to `fc-fec` (CL74), preventing 25G PCS link alignment.',
          isCorrect: true,
          feedback:
            'Exact match: `Oper FEC: rs-fec` vs `Clause 74 fc-fec` with clean `-2.1 dBm` Rx light is classic 25G FEC mismatch.'
        },
        {
          id: 'nx277-h2',
          label: 'OM4 multimode patch cable has reversed Tx/Rx polarity.',
          isCorrect: false,
          feedback:
            'Disproved: `Rx Power: -2.1 dBm` confirms valid optical light is arriving on the receive fiber.'
        },
        {
          id: 'nx277-h3',
          label: '`SFP-25G-SR-S` requires single-mode OS2 fiber instead of OM4.',
          isCorrect: false,
          feedback:
            'Disproved: `SR-S` is 850nm multimode for OM3/OM4; the fault is purely `rs-fec` vs `fc-fec`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx277-a1',
            label: 'Force `speed 10000` on `Eth1/5` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: drops 25G replication bandwidth down to 10G.'
          },
          {
            id: 'nx277-a2',
            label: 'Align FEC symmetrically to the stronger `rs-fec` (`fec rs-fec` / `cl108`) on both ends if `ARRAY-CTRL-A` supports it (or temporarily match `fec fc-fec` on `N9K-SAN-01` `Eth1/5` if the array NIC firmware is locked to CL74), then verify link UP and zero FEC uncorrectable errors.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: matches PCS FEC mode (`fec fc-fec` or `fec rs-fec` symmetrically) across both endpoints, bringing `Eth1/5` up cleanly at 25G with zero PCS errors.'
          },
          {
            id: 'nx277-a3',
            label: 'Set `fec off` on `N9K-SAN-01` `Eth1/5` only while leaving `ARRAY-CTRL-A` on `fc-fec`.',
            isSafe: false,
            feedback:
              'Fails completely: `fec off` still mismatches `fc-fec` on the array and disables error correction on 25G optical lanes.'
          }
        ],
        preconditions: [
          'Confirm storage array NIC/OS capability (`rs-fec` preferred for 25G optical margin if supported, or `fc-fec` if locked by array firmware).',
          'Check NX-OS platform syntax (`fec cl74` / `fec fc-fec` / `fec rs-fec` depending on Nexus 9300 model & NX-OS release).'
        ],
        riskWarning:
          'Changing `fec` mode briefly resets the physical port PCS; verify multipathing (MPIO/ALUA) keeps storage I/O alive on the standby path (`ARRAY-CTRL-B`) before changing `Eth1/5`.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/5\n' +
          '  fec fc-fec\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/5\n' +
          '  fec auto\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-SAN-01# show interface Ethernet1/5 fec\n' +
          'Port        Admin FEC    Oper FEC\n' +
          'Eth1/5      fc-fec       fc-fec (CL74)\n' +
          'N9K-SAN-01# show interface Ethernet1/5 | include Ethernet1/5|CRC\n' +
          'Ethernet1/5 is up\n' +
          '    0 runts  0 giants  0 CRC  0 no buffer',
        preventionSummary:
          'Include explicit FEC matrix validation (`rs-fec` CL91/108 vs `fc-fec` CL74 vs `off`) in all 25G/100G optical upgrade pre-flight checklists across switches, NICs, and storage arrays.'
      }
    },
    uk: {
      title: 'Реплікація сховища обривається й переривається одразу після заміни оптики на 25G/100G',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після переходу з 10G на 25G SFP28 (`SFP-25G-SR-S`) між `N9K-SAN-01` `Eth1/5` та `ARRAY-CTRL-A` лінк або не піднімається (`Link not connected`), або рветься під навантаженням реплікації iSCSI/NVMe-TCP.',
        reportedTopology:
          '`N9K-SAN-01` (`Eth1/5`, `SFP-25G-SR-S`, NX-OS 10.2) <== OM4 MMF ==> `ARRAY-CTRL-A` (`port e0a`, зафіксований `fc-fec`).',
        initialConstraints:
          'Збережіть швидкість 25G (не повертайтеся до 10G); узгодьте режим FEC без перезавантаження контролера сховища.'
      },
      stage2Probes: [
        {
          id: 'nx277-p1',
          label: 'Перевірити `show interface Eth1/5 fec` та робочу конфігурацію `Eth1/5` на `N9K-SAN-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): 25GBASE-SR на Nexus за замовчуванням обирає `rs-fec` (Clause 108), тоді як на `ARRAY-CTRL-A` зафіксовано `fc-fec` (Clause 74)! На 25G лінк не встановлюється, якщо один бік використовує `rs-fec`, а інший `fc-fec` або `off`.'
        },
        {
          id: 'nx277-p2',
          label: 'Перевірити рівні оптичної потужності DOM Tx/Rx на `Eth1/5` для виключення брудного конектора',
          analysis:
            'Підтверджує чистий рівень оптичного сигналу (`-2.1 dBm`); причина збою — виключно невідповідність режиму FEC (`rs-fec` проти `fc-fec`).'
        },
        {
          id: 'nx277-p3',
          label: 'Перевірити `show ip bgp summary` на `N9K-SAN-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): мережа сховища працює на L2/SVI на `N9K-SAN-01`; спершу перевіряйте фізичний стан 25G FEC/DOM.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx277-h1',
          label: 'Невідповідність 25G FEC: `N9K-SAN-01` `Eth1/5` узгоджує `rs-fec` (CL108), а `ARRAY-CTRL-A` зафіксований на `fc-fec` (CL74), що блокує вирівнювання 25G PCS.',
          feedback:
            'Точний збіг: `Oper FEC: rs-fec` проти `Clause 74 fc-fec` за нормальної потужності `-2.1 dBm` — класична невідповідність 25G FEC.'
        },
        {
          id: 'nx277-h2',
          label: 'У багатомодовому патч-корді OM4 переплутана полярність Tx/Rx.',
          feedback:
            'Спростовано: `Rx Power: -2.1 dBm` свідчить про наявність нормального вхідного сигналу на приймальному волокні.'
        },
        {
          id: 'nx277-h3',
          label: '`SFP-25G-SR-S` вимагає одномодового волокна OS2 замість OM4.',
          feedback:
            'Спростовано: `SR-S` працює на 850 нм по OM3/OM4; проблема полягає виключно в розбіжності `rs-fec` проти `fc-fec`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx277-a1',
            label: 'Примусово знизити швидкість `Eth1/5` до `speed 10000` на постійній основі.',
            feedback:
              'Порушує обмеження: урізає пропускну здатність реплікації з 25G до 10G.'
          },
          {
            id: 'nx277-a2',
            label: 'Симетрично вирівняти FEC до сильнішого `rs-fec` (`fec rs-fec`) з обох боків, якщо масив це підтримує (або тимчасово узгодити `fec fc-fec` на `N9K-SAN-01` `Eth1/5`, якщо прошивка контролера жорстко фіксує CL74), і перевірити відсутність помилок FEC.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує режим PCS FEC симетрично на обох кінцях, стабільно піднімаючи `Eth1/5` на 25G.'
          },
          {
            id: 'nx277-a3',
            label: 'Задати `fec off` лише на `N9K-SAN-01` `Eth1/5`, залишивши `ARRAY-CTRL-A` на `fc-fec`.',
            feedback:
              'Повністю непрацездатно: `fec off` усе одно не збігається з `fc-fec` на масиві й вимикає корекцію помилок на 25G.'
          }
        ],
        preconditions: [
          'Уточніть можливості NIC/ПЗ масиву сховища (`rs-fec` бажаний для запасу на 25G, або `fc-fec`, якщо контролер обмежений CL74).',
          'Звірте точний синтаксис NX-OS для вашої моделі Nexus 9300 (`fec cl74` / `fec fc-fec` / `fec rs-fec`).'
        ],
        riskWarning:
          'Зміна `fec` короткочасно скидає фізичний рівень PCS; переконайтеся, що MPIO/ALUA утримує I/O сховища через резервний контролер (`ARRAY-CTRL-B`).',
        preventionSummary:
          'Додайте перевірку матриці сумісності FEC (`rs-fec` CL91/108 проти `fc-fec` CL74 проти `off`) до всіх чеклістів переходу на 25G/100G.'
      }
    },
    pl: {
      title: 'Replikacja pamięci masowej rwie się i niestabilnie rozłącza zaraz po wymianie optyki na 25G/100G',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wymianie łączy 10G na moduły 25G SFP28 (`SFP-25G-SR-S`) między `N9K-SAN-01` `Eth1/5` a `ARRAY-CTRL-A`, łącze albo nie wstaje (`Link not connected`), albo zrywa się pod obciążeniem replikacji iSCSI/NVMe-TCP.',
        reportedTopology:
          '`N9K-SAN-01` (`Eth1/5`, `SFP-25G-SR-S`, NX-OS 10.2) <== OM4 MMF ==> `ARRAY-CTRL-A` (`port e0a`, wymuszony `fc-fec`).',
        initialConstraints:
          'Zachowaj prędkość 25G (nie wracaj do 10G); uzgodnij tryb FEC bez restartowania kontrolera macierzy.'
      },
      stage2Probes: [
        {
          id: 'nx277-p1',
          label: 'Sprawdź `show interface Eth1/5 fec` oraz konfigurację `Eth1/5` na `N9K-SAN-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): standard 25GBASE-SR na Nexusie przy `auto` negocjuje `rs-fec` (Clause 108), podczas gdy `ARRAY-CTRL-A` ma wymuszony `fc-fec` (Clause 74)! Łącze 25G nie zestawi się, gdy jedna strona używa `rs-fec`, a druga `fc-fec` lub `off`.'
        },
        {
          id: 'nx277-p2',
          label: 'Sprawdź poziomy mocy optycznej DOM Tx/Rx na `Eth1/5`, aby wykluczyć brudne złącze',
          analysis:
            'Potwierdza prawidłową moc optyczną (`-2.1 dBm`); problemem jest wyłącznie niezgodność trybu PCS/FEC (`rs-fec` vs `fc-fec`).'
        },
        {
          id: 'nx277-p3',
          label: 'Sprawdź `show ip bgp summary` na `N9K-SAN-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sieć pamięci masowej działa w warstwie L2/SVI na `N9K-SAN-01`; najpierw weryfikuj warstwę fizyczną 25G FEC/DOM.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx277-h1',
          label: 'Niezgodność 25G FEC: `N9K-SAN-01` `Eth1/5` negocjuje `rs-fec` (CL108), natomiast `ARRAY-CTRL-A` jest ustawiony na `fc-fec` (CL74), co uniemożliwia synchronizację PCS 25G.',
          feedback:
            'Dokładne dopasowanie: `Oper FEC: rs-fec` vs `Clause 74 fc-fec` przy poprawnym poziomie sygnału `-2.1 dBm` to klasyczna niezgodność 25G FEC.'
        },
        {
          id: 'nx277-h2',
          label: 'Wielomodowy patchcord OM4 ma zamienioną polaryzację Tx/Rx.',
          feedback:
            'Obalone: `Rx Power: -2.1 dBm` potwierdza odbiór poprawnego sygnału świetlnego.'
        },
        {
          id: 'nx277-h3',
          label: '`SFP-25G-SR-S` wymaga włókna jednomodowego OS2 zamiast OM4.',
          feedback:
            'Obalone: `SR-S` pracuje przy 850 nm na OM3/OM4; przyczyną jest wyłącznie niezgodność `rs-fec` vs `fc-fec`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx277-a1',
            label: 'Wymuś na stałe `speed 10000` na `Eth1/5`.',
            feedback:
              'Narusza ograniczenie: obniża przepustowość replikacji z 25G do 10G.'
          },
          {
            id: 'nx277-a2',
            label: 'Ustaw symetrycznie silniejszy `rs-fec` (`fec rs-fec`) po obu stronach, jeśli macierz go obsługuje (lub tymczasowo dopasuj `fec fc-fec` na `N9K-SAN-01` `Eth1/5`, jeśli firmware macierzy wymusza CL74), i zweryfikuj brak błędów FEC.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wyrównuje tryb PCS FEC po obu stronach łącza, stabilnie podnosząc `Eth1/5` na 25G.'
          },
          {
            id: 'nx277-a3',
            label: 'Ustaw `fec off` wyłącznie na `N9K-SAN-01` `Eth1/5`, zostawiając `ARRAY-CTRL-A` na `fc-fec`.',
            feedback:
              'Całkowicie nieskuteczne: `fec off` nadal nie pasuje do `fc-fec` na macierzy i wyłącza korekcję błędów na łączu 25G.'
          }
        ],
        preconditions: [
          'Zweryfikuj obsługę FEC przez NIC/firmware macierzy (`rs-fec` preferowany dla zapasu 25G lub `fc-fec`, jeśli wymusza go kontroler).',
          'Sprawdź składnię CLI NX-OS dla danego modelu Nexus 9300 (`fec cl74` / `fec fc-fec` / `fec rs-fec`).'
        ],
        riskWarning:
          'Zmiana trybu `fec` resetuje na chwilę warstwę fizyczną PCS; upewnij się, że MPIO/ALUA utrzymuje ruch I/O przez drugi kontroler (`ARRAY-CTRL-B`).',
        preventionSummary:
          'Włącz weryfikację macierzy kompatybilności FEC (`rs-fec` CL91/108 vs `fc-fec` CL74 vs `off`) do procedur wdrożeń optyki 25G/100G.'
      }
    }
  });

  // 278. High CRC errors with link UP (dirty ferrule / low Rx power)
  addSim({
    id: 'nexus-sim-278',
    topicRef: 'cisco/nx5d2a-opt-dom-ddm-monitoring',
    en: {
      title: '10G Optical Uplink Shows Connected/Up Yet Drops 18% of Packets Under Load',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'TCP retransmissions and NFS timeouts spiked on Rack 9 (`N9K-R9-01`). All uplinks report `connected` (`up/up`) with zero interface flaps, yet application throughput collapsed.',
        reportedTopology:
          '`N9K-R9-01` (`Eth1/50`, `SFP-10G-LR` over OS2 patch panel) <-> `SPINE-02` (`Eth1/9`).',
        initialConstraints:
          'Do not bounce active links blindly before proving which member is dropping packets; preserve BGP traffic via alternate spine paths during repair.'
      },
      stage2Probes: [
        {
          id: 'nx278-p1',
          label: 'Run `show interface Eth1/50 counters errors` and `show interface Eth1/50 transceiver details`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/50 counters errors\nshow interface Ethernet1/50 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R9-01# show interface Ethernet1/50 counters errors\n' +
            'Port          Align-Err    FCS-Err   Xmit-Err    Rcv-Err  UnderSize\n' +
            'Eth1/50               0   18429104          0   18429104          0\n' +
            'N9K-R9-01# show interface Ethernet1/50 transceiver details\n' +
            'Tx Power     : -1.9 dBm   (High Alarm: +1.0, Low Alarm: -12.0)\n' +
            'Rx Power     : -17.4 dBm -- (Low Alarm: -14.4 dBm, Low Warn: -10.4 dBm)',
          analysis:
            'High-signal isolation (+2 min MTTR): `Eth1/50` stays physically `up/up` while accumulating 18.4 million `FCS-Err` / `Rcv-Err`! DOM shows `Rx Power: -17.4 dBm --` (below `-14.4 dBm` Low Alarm) while `SPINE-02` transmits normally (`-1.9 dBm`), proving severe optical attenuation from a dirty/pinched LC ferrule or failing patch cord.'
        },
        {
          id: 'nx278-p2',
          label: 'Check `SPINE-02` `Eth1/9` Tx power and input error counters to isolate directionality',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/9 transceiver details | include Tx|Rx\nshow interface Ethernet1/9 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SPINE-02 Eth1/9: Tx Power -1.7 dBm, Rx Power -2.4 dBm, FCS-Err: 0',
          analysis:
            'Isolates the attenuation strictly to the `SPINE-02 -> N9K-R9-01` receive fiber strand or `N9K-R9-01` `Eth1/50` SFP ferrule.'
        },
        {
          id: 'nx278-p3',
          label: 'Inspect `show policy-map interface control-plane` on `N9K-R9-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show policy-map interface control-plane | include drop',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'All CoPP classes: 0 drops',
          analysis:
            'Low-signal detour (+5 min MTTR): Data-plane `FCS-Err` and DOM `Rx Low Alarm` indicate a Layer 1 optical fault, not control-plane CoPP policing.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx278-h1',
          label: 'BGP ECMP hashing is overloading `Eth1/50` buffer queues.',
          isCorrect: false,
          feedback:
            'Disproved: queue tail-drops increment `out-discards`, not `FCS-Err`/`Rcv-Err` paired with `-17.4 dBm` optical `Low Alarm`.'
        },
        {
          id: 'nx278-h2',
          label: 'Severe optical attenuation on the receive fiber/ferrule (`Rx Power -17.4 dBm`, below `-14.4 dBm` Low Alarm) is causing bit-level frame corruption (`FCS-Err`) while keeping Ethernet carrier UP.',
          isCorrect: true,
          feedback:
            'Exact match: `Rx Power: -17.4 dBm --` below Low Alarm + `18.4M FCS-Err` is the textbook signature of dirty/damaged fiber leaving the link UP while dropping packets.'
        },
        {
          id: 'nx278-h3',
          label: 'MTU mismatch between `N9K-R9-01` and `SPINE-02` causes giants/oversize drops.',
          isCorrect: false,
          feedback:
            'Disproved: `Giants`/`Oversize` is 0; errors are `FCS-Err` coupled with severe low optical Rx power.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx278-a1',
            label: 'Clear interface counters (`clear counters interface Eth1/50`) and monitor for 24 hours without isolating the link.',
            isSafe: false,
            feedback:
              'Harmful: clearing counters leaves the degraded `-17.4 dBm` link in ECMP rotation, dropping 18% of production traffic.'
          },
          {
            id: 'nx278-a2',
            label: 'Admin-shut `Eth1/50` (`shutdown`) or grace-drain BGP first to shift all traffic cleanly to healthy `Eth1/49`, then inspect/clean LC connectors and patch panel ferrules (replace patch/SFP if needed), verify `Rx Power` returns within spec (`> -6 dBm`) and `FCS-Err` delta is `0`, then re-enable.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: immediately removes the corrupt ECMP path via `shutdown`/BGP drain so packet loss drops to 0% on surviving uplinks, then repairs the L1 optical path cleanly.'
          },
          {
            id: 'nx278-a3',
            label: 'Disable link-debounce or force `speed 1000` on `Eth1/50`.',
            isSafe: false,
            feedback:
              'Ineffective/unsafe: 10GBASE-LR optics do not run at 1G and ignoring L1 errors fails to cure dirty/damaged fiber.'
          }
        ],
        preconditions: [
          'Confirm alternate spine uplink(s) (`Eth1/49`) are healthy with `0` CRC errors and have headroom for shifted load.',
          'Have an IBC/One-Click LC fiber cleaner and spare tested OS2 patch cord + `SFP-10G-LR` optic on hand.'
        ],
        riskWarning:
          'Never leave a link with rising `FCS-Err` active in ECMP; draining/shutting `Eth1/50` immediately stops the 18% packet drop for all users while physical fiber cleaning takes place.',
        fixCommands:
          '! Step 1: Immediately drain/isolate degraded uplink so ECMP uses healthy Eth1/49\n' +
          'configure terminal\n' +
          ' interface Ethernet1/50\n' +
          '  shutdown\n' +
          'end\n' +
          '! Step 2: After remote hands cleans LC ferrules / replaces patch or SFP:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/50\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/50\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-R9-01# show interface Ethernet1/50 transceiver details | include Tx|Rx\n' +
          'Tx Power     : -1.9 dBm\n' +
          'Rx Power     : -2.6 dBm\n' +
          'N9K-R9-01# show interface Ethernet1/50 counters errors\n' +
          'Eth1/50               0          0          0          0          0',
        preventionSummary:
          'Enable NX-OS proactive DOM/CRC syslog/telemetry alerts (`Rx Power` Low Warn + `FCS-Err` rate thresholds) and enforce mandatory optical end-face inspection/cleaning before every patch.'
      }
    },
    uk: {
      title: 'Оптичний аплінк 10G показує Connected/Up, але втрачає 18% пакетів під навантаженням',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'У стійці 9 (`N9K-R9-01`) різко зросли повторні передачі TCP і тайм-аути NFS. Усі аплінки показують `connected` (`up/up`) без падінь інтерфейсу, але пропускна здатність впала.',
        reportedTopology:
          '`N9K-R9-01` (`Eth1/50`, `SFP-10G-LR` через патч-панель OS2) <-> `SPINE-02` (`Eth1/9`).',
        initialConstraints:
          'Не перезапускайте лінки наосліп до виявлення джерела втрат; збережіть BGP-трафік через справні шляхи до spine під час ремонту.'
      },
      stage2Probes: [
        {
          id: 'nx278-p1',
          label: 'Виконати `show interface Eth1/50 counters errors` та `show interface Eth1/50 transceiver details`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/50` залишається у стані `up/up`, накопичивши 18,4 млн `FCS-Err` / `Rcv-Err`! DOM показує `Rx Power: -17.4 dBm --` (нижче порогу тривоги `-14.4 dBm`), тоді як передавач у нормі, що свідчить про забруднений торець LC або пережатий патч-корд.'
        },
        {
          id: 'nx278-p2',
          label: 'Перевірити потужність Tx і лічильники помилок на `SPINE-02` `Eth1/9` для визначення напрямку збою',
          analysis:
            'Локалізує затухання саме на приймальній жилі `SPINE-02 -> N9K-R9-01` або ферулі SFP `Eth1/50` на `N9K-R9-01`.'
        },
        {
          id: 'nx278-p3',
          label: 'Перевірити `show policy-map interface control-plane` на `N9K-R9-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `FCS-Err` у data plane і `Rx Low Alarm` у DOM вказують на проблему оптики L1, а не на обмеження CoPP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx278-h1',
          label: 'Балансування BGP ECMP перевантажує буферні черги на `Eth1/50`.',
          feedback:
            'Спростовано: переповнення черг збільшує `out-discards`, а не `FCS-Err`/`Rcv-Err` разом з оптичною тривогою `-17.4 dBm`.'
        },
        {
          id: 'nx278-h2',
          label: 'Сильне оптичне затухання на приймальному волокні/конекторі (`Rx Power -17.4 dBm`, нижче тривоги `-14.4 dBm`) пошкоджує кадри на рівні бітів (`FCS-Err`), залишаючи фізичний лінк UP.',
          feedback:
            'Точний збіг: `Rx Power: -17.4 dBm --` нижче Low Alarm + `18.4M FCS-Err` — класична ознака брудної або пошкодженої оптики.'
        },
        {
          id: 'nx278-h3',
          label: 'Розбіжність MTU між `N9K-R9-01` і `SPINE-02` спричиняє помилки giants/oversize.',
          feedback:
            'Спростовано: лічильники `Giants` дорівнюють 0; фіксуються саме `FCS-Err` і критично низький Rx-сигнал.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx278-a1',
            label: 'Очистити лічильники (`clear counters interface Eth1/50`) і спостерігати 24 години без ізоляції лінка.',
            feedback:
              'Шкідливо: залишає пошкоджений лінк `-17.4 dBm` у балансуванні ECMP, втрачаючи 18% робочого трафіку.'
          },
          {
            id: 'nx278-a2',
            label: 'Ізолювати `Eth1/50` (`shutdown` або вивід із BGP) для перенесення трафіку на справний `Eth1/49`, очистити конектори LC / замінити патч-корд або SFP, переконатися у відновленні `Rx Power` (`> -6 dBm`) і `0` нових `FCS-Err`, після чого увімкнути порт.',
            feedback:
              'Затверджене детерміноване виправлення: миттєво виводить несправний шлях із ECMP, припиняючи втрату пакетів, і чисто усуває оптичну проблему L1.'
          },
          {
            id: 'nx278-a3',
            label: 'Знизити `speed 1000` на `Eth1/50` або вимкнути link-debounce.',
            feedback:
              'Неефективно: модулі 10GBASE-LR не працюють на 1G і це не усуває забруднення/пошкодження волокна.'
          }
        ],
        preconditions: [
          'Переконайтеся, що резервний аплінк до spine (`Eth1/49`) не має помилок CRC і витримає перерозподілене навантаження.',
          'Підготуйте очисник волокон LC (One-Click), тестований патч-корд OS2 та запасний модуль `SFP-10G-LR`.'
        ],
        riskWarning:
          'Ніколи не залишайте лінк із активним зростанням `FCS-Err` у пулі ECMP; вимкнення `Eth1/50` одразу припиняє 18% втрат для користувачів на час робіт з оптикою.',
        preventionSummary:
          'Увімкніть проактивні алерти DOM і лічильників CRC (`Rx Power` Low Warn + темп `FCS-Err`) та обовʼязково очищуйте торці оптичних конекторів перед підключенням.'
      }
    },
    pl: {
      title: 'Optyczny uplink 10G pokazuje Connected/Up, lecz gubi 18% pakietów pod obciążeniem',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'W szafie 9 (`N9K-R9-01`) gwałtownie wzrosły retransmisje TCP i przekroczenia czasu NFS. Wszystkie uplinki zgłaszają `connected` (`up/up`) bez zrywania portu, lecz przepustowość aplikacji spadła.',
        reportedTopology:
          '`N9K-R9-01` (`Eth1/50`, `SFP-10G-LR` przez panel OS2) <-> `SPINE-02` (`Eth1/9`).',
        initialConstraints:
          'Nie restartuj łączy na ślepo przed ustaleniem miejsca strat; utrzymaj ruch BGP na sprawnych ścieżkach do spine w trakcie naprawy.'
      },
      stage2Probes: [
        {
          id: 'nx278-p1',
          label: 'Uruchom `show interface Eth1/50 counters errors` oraz `show interface Eth1/50 transceiver details`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/50` pozostaje w stanie `up/up`, gromadząc 18,4 mln błędów `FCS-Err` / `Rcv-Err`! DOM wykazuje `Rx Power: -17.4 dBm --` (poniżej progu alarmowego `-14.4 dBm`), co dowodzi silnego tłumienia z powodu brudnej ferruli LC lub uszkodzonego patchcordu.'
        },
        {
          id: 'nx278-p2',
          label: 'Sprawdź moc Tx i liczniki błędów na `SPINE-02` `Eth1/9`, aby ustalić kierunek usterki',
          analysis:
            'Izoluje tłumienie dokładnie do włókna odbiorczego `SPINE-02 -> N9K-R9-01` lub ferruli modułu SFP `Eth1/50` na `N9K-R9-01`.'
        },
        {
          id: 'nx278-p3',
          label: 'Sprawdź `show policy-map interface control-plane` na `N9K-R9-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): błędy `FCS-Err` w płaszczyźnie danych oraz `Rx Low Alarm` wskazują na usterkę optyczną L1, a nie limity CoPP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx278-h1',
          label: 'Hashowanie BGP ECMP przeciąża kolejki buforów na `Eth1/50`.',
          feedback:
            'Obalone: przepełnienie kolejek podnosi `out-discards`, a nie `FCS-Err`/`Rcv-Err` w parze z alarmem optycznym `-17.4 dBm`.'
        },
        {
          id: 'nx278-h2',
          label: 'Silne tłumienie optyczne na włóknie odbiorczym lub złączu (`Rx Power -17.4 dBm`, poniżej alarmu `-14.4 dBm`) powoduje przekłamania bitów (`FCS-Err`), utrzymując nośną Ethernet UP.',
          feedback:
            'Dokładne dopasowanie: `Rx Power: -17.4 dBm --` poniżej Low Alarm + `18.4M FCS-Err` to klasyczny podpis brudnego lub uszkodzonego światłowodu.'
        },
        {
          id: 'nx278-h3',
          label: 'Niezgodność MTU między `N9K-R9-01` a `SPINE-02` generuje błędy giants/oversize.',
          feedback:
            'Obalone: liczniki `Giants` wynoszą 0; występują wyłącznie `FCS-Err` oraz krytycznie niski poziom Rx.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx278-a1',
            label: 'Wyczyść liczniki (`clear counters interface Eth1/50`) i obserwuj przez 24 godziny bez izolowania łącza.',
            feedback:
              'Szkodliwe: utrzymuje wadliwe łącze `-17.4 dBm` w rotacji ECMP, gubiąc 18% ruchu produkcyjnego.'
          },
          {
            id: 'nx278-a2',
            label: 'Wyłącz `Eth1/50` (`shutdown`) lub opróżnij BGP, aby przenieść ruch na zdrowy `Eth1/49`, wyczyść ferrulę LC / wymień patchcord lub SFP, potwierdź powrót `Rx Power` (`> -6 dBm`) oraz `0` nowych `FCS-Err`, a następnie podnieś port.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast usuwa uszkodzoną ścieżkę z ECMP, eliminując straty pakietów, i naprawia warstwę optyczną L1.'
          },
          {
            id: 'nx278-a3',
            label: 'Wymuś `speed 1000` na `Eth1/50` lub wyłącz link-debounce.',
            feedback:
              'Nieskuteczne: optyka 10GBASE-LR nie pracuje na 1G, a ignorowanie błędów L1 nie usuwa zabrudzonego włókna.'
          }
        ],
        preconditions: [
          'Potwierdź, że zapasowy uplink do spine (`Eth1/49`) ma `0` błędów CRC i udźwignie przejęty ruch.',
          'Przygotuj czyścik LC (One-Click), sprawdzony patchcord OS2 oraz zapasowy moduł `SFP-10G-LR`.'
        ],
        riskWarning:
          'Nigdy nie zostawiaj łącza z rosnącym `FCS-Err` w aktywnym ECMP; wyłączenie `Eth1/50` natychmiast przerywa 18% strat pakietów na czas czyszczenia lub wymiany światłowodu.',
        preventionSummary:
          'Skonfiguruj proaktywne alerty DOM i CRC (`Rx Power` Low Warn + tempo `FCS-Err`) oraz wprowadź obowiązkową inspekcję i czyszczenie złączy optycznych przed każdym wpięciem.'
      }
    }
  });

  // 279. Microburst drops despite low 5-minute average utilization
  addSim({
    id: 'nexus-sim-279',
    topicRef: 'cisco/nx5d2a-hw-buffers-microbursts-afd',
    en: {
      title: 'Trading Feed Drops Packets During Market Open Despite 12% Five-Minute Interface Utilization',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Multicast/TCP market data consumers on 10G host port `Eth1/12` report sequence gaps right at 09:30 market open. SNMP polling graphs show only 12% average utilization (~1.2 Gbps) with zero CRC errors.',
        reportedTopology:
          '`2x 40G` Spine Uplinks (`Eth1/49-50`) -> `N9K-C93180YC-FX` -> `Eth1/12` (`10G`, fan-in congestion to `FEED-SRV-02`).',
        initialConstraints:
          'Do not drop feed traffic or turn off QoS globally; isolate whether sub-second microbursts exhaust egress buffers during 40G-to-10G speed step-down.'
      },
      stage2Probes: [
        {
          id: 'nx279-p1',
          label: 'Inspect `show queuing interface Ethernet1/12` and `show interface Ethernet1/12 counters detailed` for tail drops',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show queuing interface Ethernet1/12\nshow interface Ethernet1/12 | include discard|drop|rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-C93180# show queuing interface Ethernet1/12\n' +
            'Queueing statistics for Ethernet1/12:\n' +
            '  QOS GROUP 0 (q-default):\n' +
            '    Tx Pkts: 941280110  Tx Bytes: 814920112000\n' +
            '    Drop Pkts: 482910   Drop Bytes: 589102400  (Tail-Drop)\n' +
            '  Hardware Buffer Peak Utilization: 100% (40 MB shared pool exhausted during burst)',
          analysis:
            'High-signal isolation (+2 min MTTR): `show queuing interface` exposes `482,910` egress tail-drop packets in `q-default` and `100%` peak buffer hit! Five-minute SNMP polling smooths out sub-10ms 40G->10G microbursts where 4x line rate momentarily converges onto one 10G egress queue.'
        },
        {
          id: 'nx279-p2',
          label: 'Inspect `show hardware qos` / `show queuing burst-detect` and check whether `FEED-SRV-02` supports 25G or AFD/ECN',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/12 capabilities | include Speed\nshow policy-map type queuing',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/12 Speed: 1000, 10000, 25000 (currently 10000 SFP+)\n' +
            'Policy-map: default-out-policy (no WRED/ECN, no dedicated priority/burst-tuned queue for market data)',
          analysis:
            'Confirms `Eth1/12` is running at 10G (`SFP+`) using default un-tuned queuing despite 25G capability and fan-in from 40G spine uplinks.'
        },
        {
          id: 'nx279-p3',
          label: 'Inspect `show interface Ethernet1/12 counters errors` for FCS or symbol errors',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface Ethernet1/12 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/12: Align-Err 0, FCS-Err 0, Rcv-Err 0',
          analysis:
            'Low-signal detour (+5 min MTTR): Zero physical L1 errors; packet loss is egress buffer exhaustion (`Drop Pkts` in queuing) during microbursts.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx279-h1',
          label: 'SNMP monitoring is broken because 12% utilization cannot cause packet drops.',
          isCorrect: false,
          feedback:
            'Disproved: 5-minute SNMP averages hide sub-millisecond 40G->10G bursts that fill the shallow CloudScale shared buffer (`482,910` egress tail-drops).'
        },
        {
          id: 'nx279-h2',
          label: 'Duplicate multicast MACs are looping between `Eth1/49` and `Eth1/50`.',
          isCorrect: false,
          feedback:
            'Disproved: `show queuing interface Eth1/12` specifically proves egress `q-default` tail-drops on `Eth1/12` during burst peaks.'
        },
        {
          id: 'nx279-h3',
          label: 'Sub-millisecond 40G-to-10G speed step-down microbursts at market open exhaust `Eth1/12` egress `q-default` buffer capacity (`482,910` tail-drops), which 5-minute SNMP averages fail to show.',
          isCorrect: true,
          feedback:
            'Exact match: `Drop Pkts: 482910 (Tail-Drop)` + `100%` peak buffer utilization in `show queuing interface` directly exposes microburst buffer exhaustion.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx279-a1',
            label: 'Upgrade `Eth1/12` and `FEED-SRV-02` to 25G SFP28 (or add a second 10G/25G LACP member) to eliminate the 4:1 speed step-down, and apply a tuned `type queuing` egress QoS policy (prioritizing market-data DSCP/CoS with dedicated buffer allocation / dynamic threshold or ECN/AFD).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: increases drain rate at the egress bottleneck (25G / multi-link) and allocates dedicated buffer/queue protection for sensitive market-data traffic.'
          },
          {
            id: 'nx279-a2',
            label: 'Enable `flowcontrol receive on` and `flowcontrol send on` (802.3x PAUSE) on `Eth1/12` and the spine uplinks.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern in shared DC fabrics: Ethernet 802.3x PAUSE causes head-of-line blocking and pause-frame storms back onto spine uplinks, degrading unrelated tenants.'
          },
          {
            id: 'nx279-a3',
            label: 'Shorten SNMP polling from 5 minutes to 60 seconds without changing buffers or link speed.',
            isSafe: false,
            feedback:
              'Observability-only: 60-second SNMP still averages out millisecond bursts and drops zero fewer packets.'
          }
        ],
        preconditions: [
          'Verify `FEED-SRV-02` NIC/SFP28 supports 25G (`SFP-25G-SR-S`) or second LACP port, and check QoS TCAM/queuing policy space before attaching `service-policy type queuing`.',
          'Confirm DSCP/CoS markings on market data vs bulk traffic so priority/buffer tuning isolates real-time feeds.'
        ],
        riskWarning:
          'Modifying `service-policy type queuing` on an active port briefly resets hardware queue weights (~milliseconds); schedule during pre-market window and monitor `show queuing interface` afterward.',
        fixCommands:
          '! After upgrading optics to 25G SFP28 (or LACP Po12) and classifying DSCP EF/CS5:\n' +
          'configure terminal\n' +
          ' policy-map type queuing MARKET-EGRESS-Q\n' +
          '  class type queuing c-out-8q-q3\n' +
          '   priority level 1\n' +
          '  class type queuing c-out-8q-q-default\n' +
          '   bandwidth remaining percent 60\n' +
          '   queue-limit dynamic 8\n' +
          ' interface Ethernet1/12\n' +
          '  service-policy type queuing output MARKET-EGRESS-Q\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/12\n' +
          '  no service-policy type queuing output MARKET-EGRESS-Q\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-C93180# show queuing interface Ethernet1/12 | include QOS|Drop\n' +
          '  QOS GROUP 3 (Priority):\n' +
          '    Drop Pkts: 0\n' +
          '  QOS GROUP 0 (q-default):\n' +
          '    Drop Pkts: 482910 (delta 0 during 09:30 open)',
        preventionSummary:
          'Replace 5-minute SNMP averages with NX-OS streaming telemetry / `show queuing` microburst monitoring (`microburst-detection`), minimize >2:1 fan-in speed step-downs, and deploy tuned egress QoS buffer policies.'
      }
    },
    uk: {
      title: 'Торговий потік втрачає пакети під час відкриття ринку попри 12% середнє завантаження за 5 хвилин',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Споживачі ринкових даних на 10G-порту `Eth1/12` фіксують пропуски послідовності рівно о 09:30 під час відкриття ринку. Графіки SNMP показують лише 12% середнього завантаження (~1.2 Гбіт/с) і нуль помилок CRC.',
        reportedTopology:
          '`2x 40G` аплінки до spine (`Eth1/49-50`) -> `N9K-C93180YC-FX` -> `Eth1/12` (`10G`, звуження до `FEED-SRV-02`).',
        initialConstraints:
          'Не вимикайте QoS глобально й не відкидайте торговий трафік; визначте, чи вичерпують субсекундні мікроберсти вихідні буфери при переході 40G->10G.'
      },
      stage2Probes: [
        {
          id: 'nx279-p1',
          label: 'Перевірити `show queuing interface Ethernet1/12` та детальні лічильники вихідних скидань',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `show queuing interface` виявляє `482 910` вихідних втрат `Tail-Drop` у `q-default` та `100%` пікове заповнення буфера! 5-хвилинний SNMP згладжує мілісекундні мікроберсти 40G->10G.'
        },
        {
          id: 'nx279-p2',
          label: 'Перевірити можливості швидкості `Eth1/12` і поточну політику черг QoS',
          analysis:
            'Підтверджує, що `Eth1/12` працює на 10G (`SFP+`) зі стандартною політикою черг попри підтримку 25G і значне звуження від 40G-аплінків.'
        },
        {
          id: 'nx279-p3',
          label: 'Перевірити `show interface Ethernet1/12 counters errors` на наявність помилок FCS',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): фізичних помилок L1 немає; втрати відбуваються у буферах вихідної черги під час мікроберстів.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx279-h1',
          label: 'Моніторинг SNMP несправний, адже завантаження 12% не може спричинити втрату пакетів.',
          feedback:
            'Спростовано: 5-хвилинні середні SNMP приховують субмілісекундні сплески 40G->10G, що переповнюють спільний буфер CloudScale.'
        },
        {
          id: 'nx279-h2',
          label: 'Дублікати multicast MAC зациклилися між `Eth1/49` і `Eth1/50`.',
          feedback:
            'Спростовано: `show queuing interface Eth1/12` точно вказує на вихідні `Tail-Drop` у `q-default` на `Eth1/12`.'
        },
        {
          id: 'nx279-h3',
          label: 'Субмілісекундні мікроберсти при звуженні 40G-до-10G під час відкриття ринку переповнюють буфер `q-default` на `Eth1/12` (`482 910` tail-drops), чого не видно у 5-хвилинних середніх SNMP.',
          feedback:
            'Точний збіг: `Drop Pkts: 482910 (Tail-Drop)` і `100%` пікове заповнення буфера прямо доводять вичерпання буферів мікроберстами.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx279-a1',
            label: 'Перевести `Eth1/12` і `FEED-SRV-02` на 25G SFP28 (або додати другий порт у LACP) для усунення 4:1 звуження та застосувати вихідну політику `type queuing` QoS з пріоритетом і запасом буфера для ринкових даних.',
            feedback:
              'Затверджене детерміноване виправлення: збільшує швидкість розвантаження вузького місця і виділяє захищений буфер/чергу для критичних потоків.'
          },
          {
            id: 'nx279-a2',
            label: 'Увімкнути `flowcontrol receive/send on` (802.3x PAUSE) на `Eth1/12` і аплінках spine.',
            feedback:
              'Небезпечний антипатерн у спільних фабриках ЦОД: 802.3x PAUSE створює head-of-line блокування та поширює паузи на spine, погіршуючи сервіс іншим клієнтам.'
          },
          {
            id: 'nx279-a3',
            label: 'Скоротити опитування SNMP із 5 хвилин до 60 секунд без зміни буферів чи швидкості.',
            feedback:
              'Лише спостереження: 60-секундний SNMP так само усереднює мілісекундні сплески й не зменшує втрати.'
          }
        ],
        preconditions: [
          'Перевірте підтримку 25G (`SFP-25G-SR-S`) або другого порту LACP на сервері `FEED-SRV-02` та доступний ресурс політик QoS.',
          'Узгодьте маркування DSCP/CoS між потоком ринкових даних і фоновим трафіком.'
        ],
        riskWarning:
          'Оновлення `service-policy type queuing` на активному порту коротко скидає ваги апаратних черг (мілісекунди); виконуйте зміну до відкриття торгів.',
        preventionSummary:
          'Замініть 5-хвилинний SNMP на потокову телеметрію NX-OS / `microburst-detection`, уникайте різкого звуження швидкостей (>2:1) і налаштовуйте буфери QoS.'
      }
    },
    pl: {
      title: 'Strumień giełdowy gubi pakiety na otwarciu rynku mimo 12% średniego użycia łącza w 5 minut',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Odbiorcy danych rynkowych na porcie 10G `Eth1/12` zgłaszają luki sekwencji punktualnie o 09:30 przy otwarciu rynku. Wykresy SNMP pokazują zaledwie 12% średniego obciążenia (~1.2 Gbps) i zero błędów CRC.',
        reportedTopology:
          '`2x 40G` uplinki do spine (`Eth1/49-50`) -> `N9K-C93180YC-FX` -> `Eth1/12` (`10G`, zwężenie do `FEED-SRV-02`).',
        initialConstraints:
          'Nie wyłączaj globalnie QoS ani nie odrzucaj ruchu giełdowego; ustal, czy subsekundowe mikrowybuchy wyczerpują bufory wyjściowe przy przejściu 40G->10G.'
      },
      stage2Probes: [
        {
          id: 'nx279-p1',
          label: 'Sprawdź `show queuing interface Ethernet1/12` oraz szczegółowe liczniki odrzuceń wyjściowych',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `show queuing interface` ujawnia `482 910` wyjściowych odrzuceń `Tail-Drop` w `q-default` oraz `100%` szczytowego użycia bufora! 5-minutowe próbkowanie SNMP uśrednia milisekundowe mikrowybuchy 40G->10G.'
        },
        {
          id: 'nx279-p2',
          label: 'Sprawdź obsługiwane prędkości `Eth1/12` oraz bieżącą politykę kolejek QoS',
          analysis:
            'Potwierdza, że `Eth1/12` pracuje jako 10G (`SFP+`) na domyślnym kolejkowaniu mimo możliwości 25G i silnego zwężenia z uplinków 40G.'
        },
        {
          id: 'nx279-p3',
          label: 'Sprawdź `show interface Ethernet1/12 counters errors` pod kątem błędów FCS',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): brak błędów fizycznych L1; straty wynikają z wyczerpania bufora wyjściowego podczas mikrowybuchów.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx279-h1',
          label: 'Monitoring SNMP jest uszkodzony, ponieważ 12% obciążenia nie może powodować utraty pakietów.',
          feedback:
            'Obalone: 5-minutowe średnie SNMP ukrywają submilisekundowe skoki 40G->10G przepełniające wspólny bufor CloudScale.'
        },
        {
          id: 'nx279-h2',
          label: 'Zduplikowane adresy MAC multicast zapętliły się między `Eth1/49` a `Eth1/50`.',
          feedback:
            'Obalone: `show queuing interface Eth1/12` wprost wykazuje wyjściowe `Tail-Drop` w `q-default` na `Eth1/12`.'
        },
        {
          id: 'nx279-h3',
          label: 'Submilisekundowe mikrowybuchy przy redukcji 40G-do-10G na otwarciu rynku wyczerpują bufor `q-default` na `Eth1/12` (`482 910` tail-dropów), czego nie widać w 5-minutowych średnich SNMP.',
          feedback:
            'Dokładne dopasowanie: `Drop Pkts: 482910 (Tail-Drop)` i `100%` użycia bufora wprost potwierdzają przepełnienie buforów przez mikrowybuchy.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx279-a1',
            label: 'Przenieś `Eth1/12` i `FEED-SRV-02` na 25G SFP28 (lub dodaj drugi port LACP), aby usunąć redukcję 4:1, oraz zastosuj politykę `type queuing` QoS z kolejką priorytetową i dostrojonym limitem bufora dla danych rynkowych.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zwiększa przepustowość wąskiego gardła i wydziela chroniony bufor/kolejkę dla krytycznego ruchu.'
          },
          {
            id: 'nx279-a2',
            label: 'Włącz `flowcontrol receive/send on` (802.3x PAUSE) na `Eth1/12` i uplinkach spine.',
            feedback:
              'Niebezpieczny antywzorzec we wspólnych fabrykach DC: 802.3x PAUSE wywołuje head-of-line blocking i rozprzestrzenia ramki PAUSE w głąb spine.'
          },
          {
            id: 'nx279-a3',
            label: 'Skróć odpytywanie SNMP z 5 minut do 60 sekund bez zmiany buforów ani prędkości.',
            feedback:
              'Tylko obserwacja: 60-sekundowy interwał SNMP nadal uśrednia milisekundowe skoki i nie zmniejsza strat.'
          }
        ],
        preconditions: [
          'Zweryfikuj obsługę 25G (`SFP-25G-SR-S`) lub drugiego portu LACP na `FEED-SRV-02` oraz wolne zasoby polityk QoS.',
          'Potwierdź znakowanie DSCP/CoS dla strumienia giełdowego względem ruchu masowego.'
        ],
        riskWarning:
          'Zmiana `service-policy type queuing` na aktywnym porcie na ułamek sekundy resetuje wagi kolejek sprzętowych; wdróż przed otwarciem sesji giełdowej.',
        preventionSummary:
          'Zastąp 5-minutowe średnie SNMP telemetrią strumieniową NX-OS / `microburst-detection`, unikaj redukcji prędkości >2:1 i stosuj dostrojone bufory QoS.'
      }
    }
  });

  // 280. Breakout lane mapping mismatch
  addSim({
    id: 'nexus-sim-280',
    topicRef: 'cisco/nx5d2a-opt-breakout-lane-mapping',
    en: {
      title: 'Only Lane 1 of a 4x25G Breakout Link Comes Up While Lanes 2–4 Stay Down',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Technicians connected a QSFP28-to-4xSFP28 MPO breakout harness from `N9K-LEAF-03` port `Eth1/49` to four 25G server ports (`SVR-01`..`SVR-04`). Only `Eth1/49/1` shows up (`25G` or `100G` confusion), while lanes 2–4 remain dead.',
        reportedTopology:
          '`N9K-LEAF-03` (`Port 1/49`, `QSFP-100G-SR4`) <== MPO-to-4xLC Breakout ==> `SVR-01..04` (`25G SFP28-SR`).',
        initialConstraints:
          'Keep the physical MPO-to-4xLC harness in place; activate all four 25G lanes cleanly on `N9K-LEAF-03` without affecting neighboring ports `1/47–1/48`.'
      },
      stage2Probes: [
        {
          id: 'nx280-p1',
          label: 'Inspect `show interface breakout`, `show interface Ethernet1/49 status`, and `show running-config | include breakout`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show running-config | include breakout\nshow interface breakout\nshow interface Ethernet1/49 status',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-03# show running-config | include breakout\n' +
            'interface breakout module 1 port 49 map 10g-4x\n' +
            'N9K-LEAF-03# show interface status | include Eth1/49\n' +
            'Eth1/49/1    SVR-01        connected   100    full    10G\n' +
            'Eth1/49/2    SVR-02        notconnec   100    auto    10G\n' +
            'Eth1/49/3    SVR-03        notconnec   100    auto    10G\n' +
            'Eth1/49/4    SVR-04        notconnec   100    auto    10G',
          analysis:
            'High-signal isolation (+2 min MTTR): Port 49 was configured with `map 10g-4x` (4x10G) instead of `map 25g-4x` (4x25G)! Only `SVR-01` happened to have a dual-rate 10/25G SFP28 NIC that fell back to 10G on lane 1, whereas `SVR-02..04` are pinned at 25G and remain `notconnec`.'
        },
        {
          id: 'nx280-p2',
          label: 'Check hardware breakout capability and lane optical Rx power on `Eth1/49/1-4`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface Ethernet1/49/1-4 transceiver details | include Lane|Rx',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Lane 1 Rx: -2.2 dBm  Lane 2 Rx: -2.3 dBm  Lane 3 Rx: -2.1 dBm  Lane 4 Rx: -2.4 dBm',
          analysis:
            'Confirms all 4 MPO-to-4xLC optical fibers carry healthy light (`~ -2.2 dBm`), proving the polarity and harness are sound and the failure is strictly `10g-4x` vs `25g-4x` breakout mapping.'
        },
        {
          id: 'nx280-p3',
          label: 'Run `show vlan id 100` on `N9K-LEAF-03`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vlan id 100',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '100  COMPUTE  active  Eth1/49/1, Eth1/49/2, Eth1/49/3, Eth1/49/4',
          analysis:
            'Low-signal detour (+5 min MTTR): VLAN 100 exists; `Eth1/49/2-4` are physically down due to `10g-4x` breakout speed mismatch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx280-h1',
          label: 'Port 49 uses `interface breakout module 1 port 49 map 10g-4x` instead of `25g-4x`; only `SVR-01` negotiated down to 10G while 25G-only `SVR-02..04` stay `notconnec`.',
          isCorrect: true,
          feedback:
            'Exact match: `map 10g-4x` explains why `Eth1/49/1` runs at `10G` while 25G-pinned lanes 2–4 stay down despite clean `-2.2 dBm` optical light.'
        },
        {
          id: 'nx280-h2',
          label: 'MPO Type-B polarity reversal killed optical light on lanes 2–4.',
          isCorrect: false,
          feedback:
            'Disproved: DOM shows healthy `-2.1` to `-2.4 dBm` Rx light on all 4 lanes.'
        },
        {
          id: 'nx280-h3',
          label: 'Nexus 9300 hardware only supports 1 active breakout sub-interface per QSFP28 cage.',
          isCorrect: false,
          feedback:
            'Disproved: QSFP28 breakout cages support 4 independent 25G lanes (`25g-4x`) simultaneously.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx280-a1',
            label: 'Force `speed 25000` under `interface Ethernet1/49/2` without changing `interface breakout ... map 25g-4x`.',
            isSafe: false,
            feedback:
              'Rejected by NX-OS: when breakout map is `10g-4x`, sub-interfaces cannot run at `25000` until the port breakout mode is changed to `25g-4x`.'
          },
          {
            id: 'nx280-a2',
            label: 'Back up sub-interface configs (`Eth1/49/1-4`), remove `10g-4x`, configure `interface breakout module 1 port 49 map 25g-4x`, restore `Eth1/49/1-4` port configs, and verify all 4 lanes come up at `25G` with `rs-fec` matched.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: re-maps port 49 to `25g-4x` so all 4 lanes negotiate `25G` cleanly with `SVR-01..04`.'
          },
          {
            id: 'nx280-a3',
            label: 'Remove `interface breakout` completely so port 49 operates as unified `100G` `Eth1/49`.',
            isSafe: false,
            feedback:
              'Breaks all four servers: a unified 100G port cannot talk independently to four separate 25G server NICs.'
          }
        ],
        preconditions: [
          'Verify whether changing `interface breakout` on this specific N9K hardware PID affects only port 49 or a shared port-group (quad), and back up `Eth1/49/1-4` config first because changing breakout deletes/recreates sub-interfaces.',
          'Confirm `SVR-01` supports `25G` (not locked at `10G` only) so all 4 lanes operate uniformly under `25g-4x`.'
        ],
        riskWarning:
          'Changing `interface breakout` removes existing `Eth1/49/1-4` interface configurations immediately and briefly bounces `Eth1/49/1` (`SVR-01`); paste saved sub-interface configs right back after applying `map 25g-4x`.',
        fixCommands:
          '! Save Eth1/49/1-4 configs first, then:\n' +
          'configure terminal\n' +
          ' no interface breakout module 1 port 49 map 10g-4x\n' +
          ' interface breakout module 1 port 49 map 25g-4x\n' +
          ' interface Ethernet1/49/1-4\n' +
          '  switchport mode access\n' +
          '  switchport access vlan 100\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no interface breakout module 1 port 49 map 25g-4x\n' +
          ' interface breakout module 1 port 49 map 10g-4x\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-03# show interface status | include Eth1/49\n' +
          'Eth1/49/1    SVR-01        connected   100    full    25G\n' +
          'Eth1/49/2    SVR-02        connected   100    full    25G\n' +
          'Eth1/49/3    SVR-03        connected   100    full    25G\n' +
          'Eth1/49/4    SVR-04        connected   100    full    25G',
        preventionSummary:
          'Standardize `map 25g-4x` vs `map 10g-4x` in port-breakout templates and verify `show interface breakout` + `show interface status` during rack turn-up.'
      }
    },
    uk: {
      title: 'Лише лінія 1 розгалуженого лінка 4x25G піднімається, а лінії 2–4 залишаються в стані down',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Інженери підключили кабель розгалуження QSFP28-на-4xSFP28 MPO від порту `Eth1/49` комутатора `N9K-LEAF-03` до чотирьох 25G-портів серверів (`SVR-01`..`SVR-04`). Піднявся лише `Eth1/49/1`, тоді як лінії 2–4 не працюють.',
        reportedTopology:
          '`N9K-LEAF-03` (`Port 1/49`, `QSFP-100G-SR4`) <== MPO-to-4xLC Breakout ==> `SVR-01..04` (`25G SFP28-SR`).',
        initialConstraints:
          'Збережіть фізичний джгут MPO-to-4xLC; активуйте всі чотири 25G-лінії на `N9K-LEAF-03` без впливу на сусідні порти `1/47–1/48`.'
      },
      stage2Probes: [
        {
          id: 'nx280-p1',
          label: 'Перевірити `show interface breakout`, `show interface Ethernet1/49 status` та конфігурацію breakout',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на порту 49 задано `map 10g-4x` (4x10G) замість `map 25g-4x` (4x25G)! Лише `SVR-01` мав двохшвидкісний модуль 10/25G і знизився до 10G на 1-й лінії, а `SVR-02..04` зафіксовані на 25G і лишаються `notconnec`.'
        },
        {
          id: 'nx280-p2',
          label: 'Перевірити оптичну потужність Rx по всіх чотирьох лініях `Eth1/49/1-4`',
          analysis:
            'Підтверджує, що всі 4 волокна MPO-to-4xLC приймають чистий сигнал (`~ -2.2 dBm`), тож полярність і кабель справні, а проблема полягає лише у налаштуванні `10g-4x` проти `25g-4x`.'
        },
        {
          id: 'nx280-p3',
          label: 'Виконати `show vlan id 100` на `N9K-LEAF-03`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): VLAN 100 активна; `Eth1/49/2-4` фізично не піднімаються через невідповідність швидкості `10g-4x`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx280-h1',
          label: 'Порт 49 використовує `interface breakout module 1 port 49 map 10g-4x` замість `25g-4x`; лише `SVR-01` опустився до 10G, а `SVR-02..04` на 25G залишаються `notconnec`.',
          feedback:
            'Точний збіг: `map 10g-4x` пояснює роботу `Eth1/49/1` на `10G` і простій ліній 2–4 попри хороший рівень оптики `-2.2 dBm`.'
        },
        {
          id: 'nx280-h2',
          label: 'Зворотна полярність MPO Type-B зникла сигнал на лініях 2–4.',
          feedback:
            'Спростовано: DOM показує нормальний Rx-сигнал `-2.1` .. `-2.4 dBm` на всіх 4 лініях.'
        },
        {
          id: 'nx280-h3',
          label: 'Апаратура Nexus 9300 підтримує лише один активний підінтерфейс breakout на порт QSFP28.',
          feedback:
            'Спростовано: порти QSFP28 підтримують усі 4 незалежні лінії 25G (`25g-4x`) одночасно.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx280-a1',
            label: 'Задати `speed 25000` на `interface Ethernet1/49/2` без зміни `interface breakout ... map 25g-4x`.',
            feedback:
              'Відхиляється NX-OS: за режиму `10g-4x` підінтерфейси не можуть працювати на `25000` до зміни самої мапи breakout на `25g-4x`.'
          },
          {
            id: 'nx280-a2',
            label: 'Зберегти конфігурацію підінтерфейсів (`Eth1/49/1-4`), прибрати `10g-4x`, застосувати `interface breakout module 1 port 49 map 25g-4x`, повернути налаштування `Eth1/49/1-4` і перевірити підняття всіх 4 ліній на `25G`.',
            feedback:
              'Затверджене детерміноване виправлення: переводить порт 49 у `25g-4x`, піднімаючи всі 4 лінії на `25G` до `SVR-01..04`.'
          },
          {
            id: 'nx280-a3',
            label: 'Прибрати `interface breakout` повністю, щоб порт 49 працював як єдиний `100G` `Eth1/49`.',
            feedback:
              'Зламає всі чотири сервери: єдиний 100G-порт не може працювати з чотирма окремими 25G-портами серверів.'
          }
        ],
        preconditions: [
          'Перевірте, чи зміна `interface breakout` на цій моделі N9K зачіпає лише порт 49, чи групу портів (quad), і спершу збережіть конфігурацію `Eth1/49/1-4`.',
          'Переконайтеся, що `SVR-01` підтримує `25G` (не обмежений лише 10G), щоб усі 4 лінії працювали однаково в `25g-4x`.'
        ],
        riskWarning:
          'Зміна `interface breakout` миттєво видаляє поточну конфігурацію `Eth1/49/1-4` і коротко перезапускає `Eth1/49/1` (`SVR-01`); поверніть збережені налаштування одразу після `map 25g-4x`.',
        preventionSummary:
          'Стандартизуйте `map 25g-4x` проти `map 10g-4x` у шаблонах розгалуження портів та перевіряйте `show interface breakout` під час запуску стійки.'
      }
    },
    pl: {
      title: 'Tylko linia 1 rozdzielonego łącza 4x25G podnosi się, podczas gdy linie 2–4 pozostają wyłączone',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Technicy podłączyli wiązkę breakout QSFP28-na-4xSFP28 MPO z portu `Eth1/49` przełącznika `N9K-LEAF-03` do czterech serwerów 25G (`SVR-01`..`SVR-04`). Działa jedynie `Eth1/49/1`, natomiast linie 2–4 są martwe.',
        reportedTopology:
          '`N9K-LEAF-03` (`Port 1/49`, `QSFP-100G-SR4`) <== MPO-to-4xLC Breakout ==> `SVR-01..04` (`25G SFP28-SR`).',
        initialConstraints:
          'Zachowaj fizyczną wiązkę MPO-to-4xLC; uruchom wszystkie cztery linie 25G na `N9K-LEAF-03` bez wpływu na sąsiednie porty `1/47–1/48`.'
      },
      stage2Probes: [
        {
          id: 'nx280-p1',
          label: 'Sprawdź `show interface breakout`, `show interface Ethernet1/49 status` i konfigurację breakout',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): port 49 ma ustawione `map 10g-4x` (4x10G) zamiast `map 25g-4x` (4x25G)! Tylko `SVR-01` miał dwuzakresową wkładkę 10/25G i zszedł do 10G na 1. linii, podczas gdy `SVR-02..04` wymuszają 25G i są `notconnec`.'
        },
        {
          id: 'nx280-p2',
          label: 'Sprawdź moc optyczną Rx na wszystkich czterech liniach `Eth1/49/1-4`',
          analysis:
            'Potwierdza prawidłowe światło (`~ -2.2 dBm`) na wszystkich 4 włóknach MPO-to-4xLC; polaryzacja i wiązka są sprawne, a błędem jest wyłącznie mapowanie `10g-4x` vs `25g-4x`.'
        },
        {
          id: 'nx280-p3',
          label: 'Uruchom `show vlan id 100` na `N9K-LEAF-03`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sieć VLAN 100 istnieje; `Eth1/49/2-4` nie wstają z powodu niezgodnej prędkości `10g-4x`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx280-h1',
          label: 'Port 49 używa `interface breakout module 1 port 49 map 10g-4x` zamiast `25g-4x`; tylko `SVR-01` zszedł na 10G, a wymagające 25G serwery `SVR-02..04` pozostają `notconnec`.',
          feedback:
            'Dokładne dopasowanie: `map 10g-4x` wyjaśnia pracę `Eth1/49/1` na `10G` i brak aktywności linii 2–4 mimo poprawnej mocy optycznej `-2.2 dBm`.'
        },
        {
          id: 'nx280-h2',
          label: 'Odwrócona polaryzacja MPO Type-B odcięła światło na liniach 2–4.',
          feedback:
            'Obalone: DOM wykazuje prawidłowe światło Rx od `-2.1` do `-2.4 dBm` na wszystkich 4 liniach.'
        },
        {
          id: 'nx280-h3',
          label: 'Sprzęt Nexus 9300 obsługuje tylko jeden aktywny podinterfejs breakout na gniazdo QSFP28.',
          feedback:
            'Obalone: porty breakout QSFP28 obsługują jednocześnie 4 niezależne linie 25G (`25g-4x`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx280-a1',
            label: 'Wymuś `speed 25000` na `interface Ethernet1/49/2` bez zmiany `interface breakout ... map 25g-4x`.',
            feedback:
              'Odrzucone przez NX-OS: przy mapowaniu `10g-4x` podinterfejsy nie obsłużą `25000` bez zmiany samego trybu breakout na `25g-4x`.'
          },
          {
            id: 'nx280-a2',
            label: 'Wykonaj kopię konfiguracji `Eth1/49/1-4`, usuń `10g-4x`, ustaw `interface breakout module 1 port 49 map 25g-4x`, odtwórz konfigurację `Eth1/49/1-4` i potwierdź podniesienie wszystkich 4 linii na `25G`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przełącza port 49 na `25g-4x`, dzięki czemu wszystkie 4 linie negocjują `25G` z `SVR-01..04`.'
          },
          {
            id: 'nx280-a3',
            label: 'Usuń całkowicie `interface breakout`, aby port 49 działał jako pojedyncze `100G` `Eth1/49`.',
            feedback:
              'Odłącza wszystkie cztery serwery: jednolity port 100G nie komunikuje się niezależnie z czterema osobnymi kartami 25G.'
          }
        ],
        preconditions: [
          'Sprawdź, czy zmiana `interface breakout` na tym modelu N9K dotyczy tylko portu 49 czy grupy portów (quad), i zapisz konfigurację `Eth1/49/1-4`.',
          'Potwierdź, że `SVR-01` obsługuje `25G` (nie jest zablokowany na 10G), aby wszystkie 4 linie pracowały w `25g-4x`.'
        ],
        riskWarning:
          'Zmiana `interface breakout` natychmiast usuwa konfigurację podinterfejsów `Eth1/49/1-4` i na chwilę rozłącza `Eth1/49/1` (`SVR-01`); odtwórz ją zaraz po wpisaniu `map 25g-4x`.',
        preventionSummary:
          'Standaryzuj `map 25g-4x` vs `map 10g-4x` w szablonach breakout i weryfikuj `show interface breakout` przy odbiorze szafy.'
      }
    }
  });

  // 281. Receiver overload on short SM patch
  addSim({
    id: 'nexus-sim-281',
    topicRef: 'cisco/nx5d2a-opt-power-budgets',
    en: {
      title: 'New 100G-LR4 Link Between Adjacent Racks Fails With High Optical Rx Alarm',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'An engineer installed spare `QSFP-100G-ER4L-S` / `LR4` long-reach transceivers over a 2-meter OS2 single-mode jumper between adjacent `N9K-A` and `N9K-B`. The link either stays down or throws burst FCS errors and DOM alerts.',
        reportedTopology:
          '`N9K-A` (`Eth1/53`, `QSFP-100G-ER4L-S`) <== 2m OS2 SMF jumper ==> `N9K-B` (`Eth1/53`, `QSFP-100G-ER4L-S`).',
        initialConstraints:
          'Do not force ports up with unsupported overrides; bring the optical receiver power inside safe operating margins without damaging the photodiode.'
      },
      stage2Probes: [
        {
          id: 'nx281-p1',
          label: 'Run `show interface Ethernet1/53 transceiver details` and `show interface Ethernet1/53 counters errors`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface Ethernet1/53 transceiver details\nshow interface Ethernet1/53 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-A# show interface Ethernet1/53 transceiver details\n' +
            'Type is QSFP-100G-ER4L-S\n' +
            'Lane 0: Tx Power: +3.8 dBm  Rx Power: +3.6 dBm ++ (High Alarm: +2.5 dBm, Overload: +4.5 dBm)\n' +
            'Lane 1: Tx Power: +3.9 dBm  Rx Power: +3.7 dBm ++ (High Alarm: +2.5 dBm)\n' +
            'Lane 2: Tx Power: +3.7 dBm  Rx Power: +3.5 dBm ++ (High Alarm: +2.5 dBm)\n' +
            'Lane 3: Tx Power: +3.9 dBm  Rx Power: +3.6 dBm ++ (High Alarm: +2.5 dBm)\n' +
            '%ETHPORT-3-IF_DOM_HIGH_ALARM: Eth1/53 Rx power high alarm on all 4 lanes',
          analysis:
            'High-signal isolation (+2 min MTTR): Long-reach `ER4L` optics transmit at `+3.8 dBm` per lane over a 2-meter SMF jumper (~0.2 dB loss), hitting `Rx Power: +3.6 dBm ++` well above the `+2.5 dBm` High Alarm! Receiver saturation distorts bit thresholds and risks permanent photodiode degradation.'
        },
        {
          id: 'nx281-p2',
          label: 'Verify physical link distance (2m intra-row) vs transceiver optical budget spec (`ER4L` vs `SR4`/`CWDM4`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show inventory | include Eth1/53\nshow interface Ethernet1/53 | include Eth1/53|FEC',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'PID: QSFP-100G-ER4L-S  (40km reach; Min insertion loss required: ~5 dB, Rx overload: +2.5 dBm)',
          analysis:
            'Confirms `ER4L` optics require ~5–7 dB minimum link loss to avoid saturating the receiver on a 2m patch.'
        },
        {
          id: 'nx281-p3',
          label: 'Inspect `show lacp interface Ethernet1/53`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show lacp interface Ethernet1/53',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/53: Port down / unstable physical link',
          analysis:
            'Low-signal detour (+5 min MTTR): LACP cannot operate over an optically overloaded physical transceiver.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx281-h1',
          label: 'Optical receiver overload: `QSFP-100G-ER4L-S` transmits `+3.8 dBm` over a 2m OS2 jumper with negligible loss, saturating the receiver (`+3.6 dBm ++` > `+2.5 dBm` High Alarm).',
          isCorrect: true,
          feedback:
            'Exact match: `Rx Power: +3.6 dBm ++` with `%ETHPORT-3-IF_DOM_HIGH_ALARM` confirms receiver saturation from unattenuated long-reach optics.'
        },
        {
          id: 'nx281-h2',
          label: 'The 2m OS2 jumper is too short for single-mode wavelength dispersion.',
          isCorrect: false,
          feedback:
            'Disproved: the issue is excessive optical power (`+3.6 dBm ++`), not chromatic dispersion.'
        },
        {
          id: 'nx281-h3',
          label: 'OS2 fiber needs to be swapped for OM4 multimode to reduce signal.',
          isCorrect: false,
          feedback:
            'Invalid and wrong: 1310nm single-mode WDM optics (`ER4L`/`LR4`) cannot be patched onto 50um multimode OM4 without severe modal dispersion.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx281-a1',
            label: 'Admin-shut `Eth1/53` immediately to protect the photodiodes, then replace the `ER4L` optics with short-reach `QSFP-100G-CWDM4-S` / `PSM4` / `SR4` / `DAC` (or insert calibrated `5 dB` LC single-mode attenuators on both Rx ports if `LR4`/`ER4L` must stay), and confirm DOM Rx falls safely into `-2` to `-5 dBm`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: protects the optical receivers from overload and restores clean Rx power inside the optimal `-2` to `-5 dBm` dynamic range.'
          },
          {
            id: 'nx281-a2',
            label: 'Disable DOM alarming (`no transceiver permit pid`) so syslog stops reporting `IF_DOM_HIGH_ALARM`.',
            isSafe: false,
            feedback:
              'Dangerous: silencing DOM alarms leaves the receiver saturated at `+3.6 dBm`, risking permanent optical hardware burnout and ongoing bit errors.'
          },
          {
            id: 'nx281-a3',
            label: 'Slightly unplug the LC connector halfway out of the SFP cage to introduce intentional air-gap attenuation.',
            isSafe: false,
            feedback:
              'Unacceptable kludge: causes unstable back-reflection, dust contamination, and intermittent drops.'
          }
        ],
        preconditions: [
          'Admin-shut `Eth1/53` on both switches before touching live high-power laser jumpers (laser safety + prevents burst errors).',
          'Prefer native short-reach optics/DAC (`DAC`/`SR4`/`CWDM4-S`) for 2m intra-row runs, or use calibrated fixed `5 dB` SM attenuators strictly on the `Rx` side of `ER4L`/`LR4`.'
        ],
        riskWarning:
          'Operating `ER4L` / `ZR` optics unattenuated back-to-back can permanently degrade or burn the receiver avalanche photodiode (APD/PIN); always verify optical power budgets before `no shutdown`.',
        fixCommands:
          '! Step 1: Protect optics immediately\n' +
          'configure terminal\n' +
          ' interface Ethernet1/53\n' +
          '  shutdown\n' +
          'end\n' +
          '! Step 2: Swap to QSFP-100G-CWDM4-S (or install 5 dB LC/UPC SM attenuators on Rx), then:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/53\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/53\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-A# show interface Ethernet1/53 transceiver details | include Lane\n' +
          'Lane 0: Tx Power: +3.8 dBm  Rx Power: -1.4 dBm  (within normal operating range)\n' +
          'Lane 1: Tx Power: +3.9 dBm  Rx Power: -1.3 dBm\n' +
          'Lane 2: Tx Power: +3.7 dBm  Rx Power: -1.5 dBm\n' +
          'Lane 3: Tx Power: +3.9 dBm  Rx Power: -1.4 dBm',
        preventionSummary:
          'Enforce optical link-budget checks (Max Tx - Min Path Loss < Rx Overload) in BOM/staging standards: use DAC/SR4/CWDM4 for <2 km links and calibrated attenuators whenever testing LR4/ER4/ZR back-to-back.'
      }
    },
    uk: {
      title: 'Новий лінк 100G-LR4 між сусідніми стійками не працює через сигнал тривоги високої потужності Rx',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Інженер встановив запасні далекобійні трансівери `QSFP-100G-ER4L-S` / `LR4` на 2-метровий одномодовий патч-корд OS2 між сусідніми `N9K-A` та `N9K-B`. Лінк або лежить, або сипле помилками FCS і тривогами DOM.',
        reportedTopology:
          '`N9K-A` (`Eth1/53`, `QSFP-100G-ER4L-S`) <== 2m OS2 SMF jumper ==> `N9K-B` (`Eth1/53`, `QSFP-100G-ER4L-S`).',
        initialConstraints:
          'Не вмикайте порти примусовими обходами; поверніть потужність на приймачі в безпечний діапазон без пошкодження фотодіода.'
      },
      stage2Probes: [
        {
          id: 'nx281-p1',
          label: 'Виконати `show interface Ethernet1/53 transceiver details` та перевірити лічильники помилок',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): далекобійна оптика `ER4L` випромінює `+3.8 dBm` на лінію через 2-метровий патч-корд OS2 (втрати ~0.2 дБ), перевищуючи поріг `High Alarm: +2.5 dBm` (`Rx Power: +3.6 dBm ++`)! Перевантаження приймача спотворює сигнал і загрожує вигоранням фотодіода.'
        },
        {
          id: 'nx281-p2',
          label: 'Звірити довжину лінії (2 м) із вимогами оптичного бюджету `ER4L` проти `SR4`/`CWDM4`',
          analysis:
            'Підтверджує, що модулям `ER4L` потрібні мінімальні втрати ~5–7 дБ для уникнення насичення приймача на 2-метровому кабелі.'
        },
        {
          id: 'nx281-p3',
          label: 'Перевірити `show lacp interface Ethernet1/53`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): LACP не може працювати поверх оптично перевантаженого трансівера.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx281-h1',
          label: 'Перевантаження оптичного приймача: `QSFP-100G-ER4L-S` передає `+3.8 dBm` через 2-метровий патч OS2 майже без втрат, насичуючи приймач (`+3.6 dBm ++` > `+2.5 dBm` High Alarm).',
          feedback:
            'Точний збіг: `Rx Power: +3.6 dBm ++` та `%ETHPORT-3-IF_DOM_HIGH_ALARM` підтверджують насичення приймача від далекобійної оптики без атенюації.'
        },
        {
          id: 'nx281-h2',
          label: '2-метровий кабель OS2 занадто короткий для дисперсії хвилі одномодового волокна.',
          feedback:
            'Спростовано: проблема у надлишковій оптичній потужності (`+3.6 dBm ++`), а не в хроматичній дисперсії.'
        },
        {
          id: 'nx281-h3',
          label: 'Потрібно замінити волокно OS2 на багатомодове OM4 для зменшення сигналу.',
          feedback:
            'Неприпустимо й хибно: одномодові модулі 1310 нм (`ER4L`/`LR4`) не можна вмикати в багатомод OM4.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx281-a1',
            label: 'Негайно вимкнути `Eth1/53` (`shutdown`) для захисту фотодіодів, замінити оптику `ER4L` на короткодіючу `QSFP-100G-CWDM4-S`/`SR4`/`DAC` (або встановити калібровані одномодові атенюатори `5 dB` на Rx) та перевірити `Rx Power` у діапазоні `-2` .. `-5 dBm`.',
            feedback:
              'Затверджене детерміноване виправлення: захищає приймачі від перевантаження та повертає рівень Rx у безпечний динамічний діапазон.'
          },
          {
            id: 'nx281-a2',
            label: 'Вимкнути тривоги DOM, щоб syslog припинив писати `IF_DOM_HIGH_ALARM`.',
            feedback:
              'Небезпечно: приховує тривогу, поки приймач насичений потужністю `+3.6 dBm`, що загрожує пошкодженням апаратури.'
          },
          {
            id: 'nx281-a3',
            label: 'Трохи витягнути конектор LC із модуля для створення повітряного зазору.',
            feedback:
              'Неприпустима кустарщина: спричиняє зворотні відбиття, забруднення та нестабільні обриви.'
          }
        ],
        preconditions: [
          'Вимкніть `Eth1/53` (`shutdown`) на обох комутаторах перед роботою з потужними лазерами.',
          'Надавайте перевагу DAC/SR4/CWDM4 для відстаней 2 м або використовуйте калібровані атенюатори `5 dB` на вході `Rx`.'
        ],
        riskWarning:
          'Робота модулів `ER4L` / `ZR` без атенюації на короткому патчі може незворотно пошкодити фотодіод приймача; завжди перевіряйте оптичний бюджет перед `no shutdown`.',
        preventionSummary:
          'Запровадьте перевірку оптичного бюджету (Max Tx - Min Loss < Rx Overload) у специфікаціях: використовуйте DAC/SR4/CWDM4 до 2 км та атенюатори для тестування LR4/ER4/ZR.'
      }
    },
    pl: {
      title: 'Nowe łącze 100G-LR4 między sąsiednimi szafami nie działa z powodu alarmu wysokiej mocy Rx',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Inżynier zastosował zapasowe moduły dalekiego zasięgu `QSFP-100G-ER4L-S` / `LR4` na 2-metrowym patchcordzie jednomodowym OS2 między sąsiednimi `N9K-A` i `N9K-B`. Łącze albo nie wstaje, albo zgłasza błędy FCS i alarmy DOM.',
        reportedTopology:
          '`N9K-A` (`Eth1/53`, `QSFP-100G-ER4L-S`) <== 2m OS2 SMF jumper ==> `N9K-B` (`Eth1/53`, `QSFP-100G-ER4L-S`).',
        initialConstraints:
          'Nie wymuszaj pracy portów nieobsługiwanymi obejściami; sprowadź moc odbiornika optycznego do bezpiecznego zakresu bez uszkodzenia fotodiody.'
      },
      stage2Probes: [
        {
          id: 'nx281-p1',
          label: 'Uruchom `show interface Ethernet1/53 transceiver details` oraz sprawdź liczniki błędów',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): optyka dalekiego zasięgu `ER4L` nadaje z mocą `+3.8 dBm` na linię przez 2-metrowy patchcord OS2 (~0.2 dB strat), osiągając `Rx Power: +3.6 dBm ++` powyżej progu `High Alarm: +2.5 dBm`! Przesterowanie odbiornika grozi trwałym uszkodzeniem fotodiody.'
        },
        {
          id: 'nx281-p2',
          label: 'Porównaj dystans fizyczny (2 m) ze specyfikacją budżetu optycznego `ER4L` vs `SR4`/`CWDM4`',
          analysis:
            'Potwierdza, że moduły `ER4L` wymagają minimum ~5–7 dB tłumienia łącza, aby uniknąć nasycenia odbiornika na 2-metrowym odcinku.'
        },
        {
          id: 'nx281-p3',
          label: 'Sprawdź `show lacp interface Ethernet1/53`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): LACP nie może działać na przesterowanym optycznie transceiverze.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx281-h1',
          label: 'Przesterowanie odbiornika optycznego: `QSFP-100G-ER4L-S` nadaje `+3.8 dBm` przez 2-metrowy patchcord OS2 bez tłumienia, nasycając odbiornik (`+3.6 dBm ++` > `+2.5 dBm` High Alarm).',
          feedback:
            'Dokładne dopasowanie: `Rx Power: +3.6 dBm ++` wraz z `%ETHPORT-3-IF_DOM_HIGH_ALARM` dowodzi nasycenia odbiornika optyką dalekiego zasięgu.'
        },
        {
          id: 'nx281-h2',
          label: '2-metrowy patchcord OS2 jest za krótki dla dyspersji fali jednomodowej.',
          feedback:
            'Obalone: problemem jest nadmierna moc optyczna (`+3.6 dBm ++`), nie dyspersja chromatyczna.'
        },
        {
          id: 'nx281-h3',
          label: 'Włókno OS2 należy zamienić na wielomodowe OM4 w celu stłumienia sygnału.',
          feedback:
            'Błędne i niedopuszczalne: jednomodowych modułów 1310 nm (`ER4L`/`LR4`) nie wolno łączyć z włóknem wielomodowym OM4.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx281-a1',
            label: 'Natychmiast wyłącz `Eth1/53` (`shutdown`) dla ochrony fotodiod, wymień wkładki `ER4L` na krótkiego zasięgu `QSFP-100G-CWDM4-S`/`SR4`/`DAC` (lub wstaw kalibrowane tłumiki SM `5 dB` po stronie Rx) i potwierdź spadek Rx do `-2` .. `-5 dBm`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: chroni odbiorniki przed spaleniem i przywraca moc Rx w optymalnym zakresie dynamicznym.'
          },
          {
            id: 'nx281-a2',
            label: 'Wyłącz alarmowanie DOM, aby syslog nie raportował `IF_DOM_HIGH_ALARM`.',
            feedback:
              'Niebezpieczne: wyciszenie alarmu zostawia odbiornik przesterowany mocą `+3.6 dBm`, grożąc trwałym uszkodzeniem sprzętu.'
          },
          {
            id: 'nx281-a3',
            label: 'Wysuń lekko złącze LC z gniazda, aby uzyskać tłumienie szczeliną powietrzną.',
            feedback:
              'Niedopuszczalna prowizorka: powoduje odbicia sygnału, zabrudzenia i niestabilne zrywy.'
          }
        ],
        preconditions: [
          'Wyłącz administracyjnie `Eth1/53` na obu przełącznikach przed pracą na laserach dużej mocy.',
          'Stosuj DAC/SR4/CWDM4 dla połączeń 2 m lub kalibrowane tłumiki SM `5 dB` wyłącznie na porcie `Rx` modułów `ER4L`/`LR4`.'
        ],
        riskWarning:
          'Praca modułów `ER4L` / `ZR` bez tłumienia na krótkim patchcordzie może trwale uszkodzić fotodiodę odbiornika; zawsze sprawdzaj budżet mocy przed `no shutdown`.',
        preventionSummary:
          'Wymagaj kontroli budżetu optycznego (Max Tx - Min Loss < Rx Overload) przy doborze sprzętu: używaj DAC/SR4/CWDM4 poniżej 2 km oraz tłumików przy testach LR4/ER4/ZR.'
      }
    }
  });

  // 282. HSRP healthy while app fails (upstream down without HSRP tracking)
  addSim({
    id: 'nexus-sim-282',
    topicRef: 'cisco/nx5d2a-l3-hsrp-nxos',
    en: {
      title: 'Servers Ping Their HSRP Default Gateway Yet Cannot Reach Any Off-Subnet Applications',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Users and servers in VLAN 120 (`10.120.0.0/24`) can ping their HSRP virtual IP `10.120.0.1` with <1ms RTT, yet all off-subnet traffic to the core/WAN times out after an upstream fiber cut on `N9K-LEAF-1`.',
        reportedTopology:
          '`Spine-01/02` (BGP/OSPF) <-> `N9K-LEAF-1` (`Eth1/49-50` DOWN, HSRP Active `10.120.0.1`) + `N9K-LEAF-2` (`Eth1/49-50` UP, HSRP Standby) <-> `Po10` Servers.',
        initialConstraints:
          'Restore off-subnet routing via healthy `N9K-LEAF-2` without deleting VLAN 120 SVI or breaking active-active HSRP vPC design.'
      },
      stage2Probes: [
        {
          id: 'nx282-p1',
          label: 'Inspect `show hsrp interface Vlan120`, `show ip route 0.0.0.0`, and `show vpc` on `N9K-LEAF-1` and `N9K-LEAF-2`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show hsrp interface Vlan120\nshow ip route 0.0.0.0/0\nshow interface Ethernet1/49-50 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-1# show hsrp interface Vlan120 | include State|Priority|Track\n' +
            '  State is Active, Priority 110 (Configured 110), Preempt enabled\n' +
            '  (No track objects configured)\n' +
            'N9K-LEAF-1# show ip route 0.0.0.0/0\n' +
            'Route not found\n' +
            'N9K-LEAF-1# show interface Ethernet1/49-50 brief\n' +
            'Eth1/49  --  down  SFP not connected\n' +
            'Eth1/50  --  down  SFP not connected',
          analysis:
            'High-signal isolation (+2 min MTTR): Both northbound uplinks (`Eth1/49-50`) on `N9K-LEAF-1` are down (`Route not found` for `0.0.0.0/0`), yet HSRP has NO `track` decrement! Even more importantly in vPC, servers hashing onto `N9K-LEAF-1` (which responds to HSRP `10.120.0.1` and routes locally) drop off-subnet packets because `N9K-LEAF-1` lacks a default route AND lacks a backup L3 transit path over `Po1` or `track` to step down / drain!'
        },
        {
          id: 'nx282-p2',
          label: 'Verify whether `N9K-LEAF-2` has a healthy `0.0.0.0/0` route and whether an iBGP/OSPF transit VLAN exists across `Po1` peer-link',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip ospf neighbors\nshow running-config interface Vlan120',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-2# show ip route 0.0.0.0/0\n' +
            '0.0.0.0/0, ubest/mbest: 2/0, via Eth1/49, Eth1/50 (OSPF)\n' +
            'N9K-LEAF-1# show running-config interface Vlan120\n' +
            'interface Vlan120\n' +
            '  ip address 10.120.0.2/24\n' +
            '  hsrp 120\n' +
            '    ip 10.120.0.1\n' +
            '    priority 110\n' +
            '    preempt\n' +
            '! Note: No peer-link L3 backup SVI / OSPF transit across Po1, and no track object',
          analysis:
            'Confirms `N9K-LEAF-2` has healthy spine uplinks, while `N9K-LEAF-1` has zero L3 transit across `Po1` (and no `vpc` uplink-failure isolation / `track`), leaving `N9K-LEAF-1` blackholing 50% (or 100% of HSRP-pinned) off-subnet traffic.'
        },
        {
          id: 'nx282-p3',
          label: 'Run `show ip arp 10.120.0.1` on a VLAN 120 server',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'arp -a | grep 10.120.0.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '? (10.120.0.1) at 00:00:0c:9f:f0:78 [ether] on bond0',
          analysis:
            'Low-signal detour (+5 min MTTR): ARP resolves the HSRP vMAC cleanly (explaining why gateway pings succeed); the drop occurs at L3 lookup on `N9K-LEAF-1` because `0.0.0.0/0` is absent.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx282-h1',
          label: '`N9K-LEAF-1` lost both northbound spine uplinks (`0.0.0.0/0` absent), yet lacks both a backup L3 transit adjacency over the peer-link and `track` / vPC uplink tracking, so it continues accepting local L3 frames for `10.120.0.1` and blackholing off-subnet traffic.',
          isCorrect: true,
          feedback:
            'Exact match: `Route not found` on `N9K-LEAF-1` while remaining Active/forwarding local vPC L3 frames explains why gateway ICMP works while off-subnet traffic fails.'
        },
        {
          id: 'nx282-h2',
          label: 'HSRP `preempt` needs to be disabled on `N9K-LEAF-1`.',
          isCorrect: false,
          feedback:
            'Disproved: in NX-OS vPC, both Active and Standby peers route local vPC traffic directly; disabling `preempt` without an L3 transit path or uplink tracking still leaves `N9K-LEAF-1` dropping 50% of server flows.'
        },
        {
          id: 'nx282-h3',
          label: 'Servers in VLAN 120 have an invalid subnet mask `/25` instead of `/24`.',
          isCorrect: false,
          feedback:
            'Disproved: servers reach `10.120.0.1` fine and broke specifically when `N9K-LEAF-1` lost `Eth1/49-50`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx282-a1',
            label: 'Restore `N9K-LEAF-1` routing immediately by configuring a dedicated backup L3 transit SVI across `Po1` peer-link (OSPF/BGP between `N9K-LEAF-1` and `N9K-LEAF-2` so `N9K-LEAF-1` learns `0.0.0.0/0` via `N9K-LEAF-2` when spine uplinks drop) AND add `track` on `Eth1/49-50` for HSRP priority / `vpc` uplink isolation, then repair `Eth1/49-50` fiber.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: in NX-OS vPC, an L3 backup peering across `Po1` (or `ip ospf`/`bgp` over a dedicated non-vPC or peer-link L3 VLAN) is the Cisco-recommended way to prevent orphaned-uplink L3 blackholes when one leaf loses all spine links.'
          },
          {
            id: 'nx282-a2',
            label: 'Add `hsrp track` only on `N9K-LEAF-1` without an L3 peer-link transit route or shutting `N9K-LEAF-1` vPC ports.',
            isSafe: false,
            feedback:
              'Incomplete in vPC! Even if `N9K-LEAF-1` becomes HSRP `Standby`, NX-OS vPC peers STILL intercept and locally L3-route packets hitting their HSRP vMAC on local vPC legs (`Po10`), so `N9K-LEAF-1` still blackholes 50% of LACP-hashed flows unless it has a backup L3 route via `N9K-LEAF-2` (or shuts down).'
          },
          {
            id: 'nx282-a3',
            label: 'Delete `interface Vlan120` on `N9K-LEAF-2` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint and eliminates redundancy: `N9K-LEAF-2` is the only switch with working spine uplinks.'
          }
        ],
        preconditions: [
          'Verify `Vlan999` (dedicated L3 transit VLAN across `Po1` peer-link) is unused and permitted on `Po1` on both peers.',
          'Confirm `Eth1/49-50` on `N9K-LEAF-2` have capacity for combined traffic via the backup transit path until `N9K-LEAF-1` uplinks are repaired.'
        ],
        riskWarning:
          'Set a higher OSPF cost (`ip ospf cost 1000`) on the `Po1` peer-link L3 transit SVI so traffic only crosses the peer-link during a dual-uplink failure and never hairpins under normal conditions.',
        fixCommands:
          '! On both N9K-LEAF-1 and N9K-LEAF-2:\n' +
          'configure terminal\n' +
          ' vlan 999\n' +
          '  name VPC_L3_BACKUP_TRANSIT\n' +
          ' interface port-channel1\n' +
          '  switchport trunk allowed vlan add 999\n' +
          ' interface Vlan999\n' +
          '  ip address 10.254.99.1/30   ! (.2 on N9K-LEAF-2)\n' +
          '  ip router ospf 1 area 0.0.0.0\n' +
          '  ip ospf network point-to-point\n' +
          '  ip ospf cost 1000\n' +
          '  no shutdown\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' no interface Vlan999\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-1# show ip route 0.0.0.0/0\n' +
          '0.0.0.0/0, ubest/mbest: 1/0\n' +
          '    *via 10.254.99.2, Vlan999, [110/1002], 00:00:14, ospf-1, type-2',
        preventionSummary:
          'Always deploy a high-cost L3 backup transit SVI across vPC peer-links (or `track` + `object-tracking` / GIR uplink-failure automation) so dual northbound uplink loss on one peer never blackholes local vPC L3 forwarding.'
      }
    },
    uk: {
      title: 'Сервери успішно пінгують свій шлюз HSRP, але не мають доступу до жодного застосунку в інших підмережах',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Користувачі та сервери у VLAN 120 (`10.120.0.0/24`) пінгують свій віртуальний IP HSRP `10.120.0.1` із затримкою <1 мс, але весь трафік за межі підмережі обривається після пошкодження оптики на `N9K-LEAF-1`.',
        reportedTopology:
          '`Spine-01/02` (BGP/OSPF) <-> `N9K-LEAF-1` (`Eth1/49-50` DOWN, HSRP Active `10.120.0.1`) + `N9K-LEAF-2` (`Eth1/49-50` UP, HSRP Standby) <-> сервери `Po10`.',
        initialConstraints:
          'Відновіть вихідну маршрутизацію через справний `N9K-LEAF-2`, не видаляючи SVI VLAN 120 та не руйнуючи схему HSRP vPC.'
      },
      stage2Probes: [
        {
          id: 'nx282-p1',
          label: 'Перевірити `show hsrp interface Vlan120`, `show ip route 0.0.0.0` і стан `Eth1/49-50` на `N9K-LEAF-1`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва північні аплінки (`Eth1/49-50`) на `N9K-LEAF-1` впали (`Route not found` для `0.0.0.0/0`), але HSRP не має обʼєкта `track`! Ба більше, у vPC `N9K-LEAF-1` продовжує локально приймати пакети на HSRP vMAC і відкидає їх через відсутність маршруту за замовчуванням і транзиту через `Po1`.'
        },
        {
          id: 'nx282-p2',
          label: 'Перевірити наявність `0.0.0.0/0` на `N9K-LEAF-2` та транзитного L3 SVI через `Po1` peer-link',
          analysis:
            'Підтверджує, що `N9K-LEAF-2` має робочі аплінки до spine, тоді як `N9K-LEAF-1` не має резервного L3-маршруту через `Po1`.'
        },
        {
          id: 'nx282-p3',
          label: 'Перевірити `arp -a` для `10.120.0.1` на сервері VLAN 120',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): ARP коректно розвʼязує HSRP vMAC (тому пінг шлюзу працює); пакети губляться на рівні L3 у `N9K-LEAF-1` через відсутність `0.0.0.0/0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx282-h1',
          label: '`N9K-LEAF-1` втратив обидва північні аплінки до spine (`0.0.0.0/0` відсутній), але не має ані резервного транзиту L3 через peer-link, ані ізоляції при відмові аплінків, тому продовжує приймати локальні кадри на `10.120.0.1` і відкидати зовнішній трафік.',
          feedback:
            'Точний збіг: `Route not found` на `N9K-LEAF-1` при активній локальній обробці vPC L3 пояснює, чому шлюз пінгується, а зовнішні підмережі недоступні.'
        },
        {
          id: 'nx282-h2',
          label: 'Потрібно вимкнути HSRP `preempt` на `N9K-LEAF-1`.',
          feedback:
            'Спростовано: у NX-OS vPC і Active, і Standby локально маршрутизують пакети, що приходять на їхні порти vPC; саме вимкнення `preempt` не зупинить чорну діру на `N9K-LEAF-1`.'
        },
        {
          id: 'nx282-h3',
          label: 'Сервери у VLAN 120 мають хибну маску `/25` замість `/24`.',
          feedback:
            'Спростовано: сервери досягають `10.120.0.1`, а проблема виникла саме після обриву `Eth1/49-50` на `N9K-LEAF-1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx282-a1',
            label: 'Негайно відновити маршрутизацію `N9K-LEAF-1`, налаштувавши виділений резервний транзитний L3 SVI через `Po1` peer-link (OSPF/BGP із `N9K-LEAF-2` для отримання `0.0.0.0/0`) + високу вартість і трекінг аплінків, а потім полагодити волокно `Eth1/49-50`.',
            feedback:
              'Затверджене детерміноване виправлення: у NX-OS vPC резервне L3-сусідство через `Po1` є рекомендованим способом уникнути чорної діри L3 при втраті всіх аплінків на одному leaf.'
          },
          {
            id: 'nx282-a2',
            label: 'Додати лише `hsrp track` на `N9K-LEAF-1` без транзитного L3-маршруту через peer-link.',
            feedback:
              'Недостатньо у vPC: навіть у стані HSRP `Standby` комутатор `N9K-LEAF-1` усе одно локально маршрутизує кадри на HSRP vMAC із портів `Po10` і без транзитного маршруту втрачатиме 50% трафіку.'
          },
          {
            id: 'nx282-a3',
            label: 'Назавжди видалити `interface Vlan120` на `N9K-LEAF-2`.',
            feedback:
              'Порушує обмеження і позбавляє резервування: `N9K-LEAF-2` — єдиний вузол зі справними аплінками до spine.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `Vlan999` (виділена транзитна L3 VLAN через `Po1`) не зайнята і дозволена на `Po1` обох вузлів.',
          'Перевірте, що `Eth1/49-50` на `N9K-LEAF-2` витримають сумарний трафік до ремонту оптики на `N9K-LEAF-1`.'
        ],
        riskWarning:
          'Задайте високу вартість OSPF (`ip ospf cost 1000`) на транзитному SVI через `Po1`, щоб трафік ніколи не ходив через peer-link у штатному режимі.',
        preventionSummary:
          'Завжди розгортайте резервний транзитний L3 SVI з високою метрикою через vPC peer-link, щоб втрата всіх аплінків до spine на одному leaf не створювала чорну діру.'
      }
    },
    pl: {
      title: 'Serwery pingują swoją bramę HSRP, lecz nie osiągają żadnych aplikacji poza podsiecią',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Użytkownicy i serwery w VLAN 120 (`10.120.0.0/24`) pingują wirtualny adres HSRP `10.120.0.1` poniżej 1 ms, jednak cały ruch poza podsieć wygasa po przerwaniu światłowodów w górę sieci na `N9K-LEAF-1`.',
        reportedTopology:
          '`Spine-01/02` (BGP/OSPF) <-> `N9K-LEAF-1` (`Eth1/49-50` DOWN, HSRP Active `10.120.0.1`) + `N9K-LEAF-2` (`Eth1/49-50` UP, HSRP Standby) <-> serwery `Po10`.',
        initialConstraints:
          'Przywróć routing poza podsieć przez sprawny `N9K-LEAF-2` bez usuwania SVI VLAN 120 i psucia architektury HSRP vPC.'
      },
      stage2Probes: [
        {
          id: 'nx282-p1',
          label: 'Sprawdź `show hsrp interface Vlan120`, `show ip route 0.0.0.0` i stan `Eth1/49-50` na `N9K-LEAF-1`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba uplinki do spine (`Eth1/49-50`) na `N9K-LEAF-1` leżą (`Route not found` dla `0.0.0.0/0`), a HSRP nie ma obiektu `track`! Ponadto w vPC `N9K-LEAF-1` nadal lokalnie odbiera ruch na vMAC HSRP i odrzuca go z powodu braku trasy domyślnej i tranzytu L3 przez `Po1`.'
        },
        {
          id: 'nx282-p2',
          label: 'Sprawdź obecność `0.0.0.0/0` na `N9K-LEAF-2` oraz tranzytowego L3 SVI przez peer-link `Po1`',
          analysis:
            'Potwierdza, że `N9K-LEAF-2` ma sprawne uplinki do spine, podczas gdy `N9K-LEAF-1` nie ma zapasowej trasy L3 przez `Po1`.'
        },
        {
          id: 'nx282-p3',
          label: 'Sprawdź `arp -a` dla `10.120.0.1` na serwerze w VLAN 120',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): ARP poprawnie rozwiązuje vMAC HSRP (stąd działający ping do bramy); pakiety giną przy wyszukiwaniu L3 na `N9K-LEAF-1` z braku `0.0.0.0/0`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx282-h1',
          label: '`N9K-LEAF-1` stracił oba uplinki do spine (`0.0.0.0/0` nieobecny), lecz nie ma ani zapasowego tranzytu L3 przez peer-link, ani izolacji utraty uplinków, więc nadal przyjmuje lokalne ramki dla `10.120.0.1` i odrzuca ruch poza podsieć.',
          feedback:
            'Dokładne dopasowanie: `Route not found` na `N9K-LEAF-1` przy aktywnym lokalnym przekazywaniu L3 vPC wyjaśnia działanie pingu do bramy i awarię ruchu poza podsieć.'
        },
        {
          id: 'nx282-h2',
          label: 'Należy wyłączyć HSRP `preempt` na `N9K-LEAF-1`.',
          feedback:
            'Obalone: w NX-OS vPC zarówno Active, jak i Standby lokalnie routują pakiety ze swoich portów vPC; wyłączenie `preempt` nie usunie czarnej dziury na `N9K-LEAF-1`.'
        },
        {
          id: 'nx282-h3',
          label: 'Serwery w VLAN 120 mają błędną maskę `/25` zamiast `/24`.',
          feedback:
            'Obalone: serwery osiągają `10.120.0.1`, a awaria zbiegła się z utratą `Eth1/49-50` na `N9K-LEAF-1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx282-a1',
            label: 'Natychmiast przywróć routing `N9K-LEAF-1` przez skonfigurowanie dedykowanego zapasowego SVI tranzytu L3 przez peer-link `Po1` (OSPF/BGP z `N9K-LEAF-2` do nauki `0.0.0.0/0`) z wysokim kosztem oraz śledzeniem uplinków, a następnie napraw światłowód `Eth1/49-50`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: w NX-OS vPC zapasowe sąsiedztwo L3 przez `Po1` jest zalecaną metodą zapobiegania czarnym dziurom L3 przy utracie wszystkich uplinków jednego leafa.'
          },
          {
            id: 'nx282-a2',
            label: 'Dodaj wyłącznie `hsrp track` na `N9K-LEAF-1` bez trasy tranzytowej L3 przez peer-link.',
            feedback:
              'Niewystarczające w vPC: nawet jako HSRP `Standby`, `N9K-LEAF-1` nadal lokalnie routuje ruch na vMAC HSRP z portów `Po10` i bez zapasowej trasy zgubi 50% przepływów.'
          },
          {
            id: 'nx282-a3',
            label: 'Usuń na stałe `interface Vlan120` na `N9K-LEAF-2`.',
            feedback:
              'Narusza ograniczenie i niszczy redundancję: `N9K-LEAF-2` jest jedynym przełącznikiem ze sprawnymi uplinkami do spine.'
          }
        ],
        preconditions: [
          'Zweryfikuj, że `Vlan999` (dedykowany tranzyt L3 przez `Po1`) jest wolny i dozwolony na `Po1` obu partnerów.',
          'Potwierdź, że `Eth1/49-50` na `N9K-LEAF-2` pomieszczą łączny ruch przez ścieżkę zapasową do czasu naprawy `N9K-LEAF-1`.'
        ],
        riskWarning:
          'Ustaw wysoki koszt OSPF (`ip ospf cost 1000`) na zapasowym SVI tranzytowym `Po1`, aby ruch nigdy nie krążył przez peer-link w warunkach normalnych.',
        preventionSummary:
          'Zawsze wdrażaj zapasowy SVI tranzytu L3 o wysokim koszcie przez vPC peer-link, aby utrata wszystkich uplinków na jednym leafie nie tworzyła czarnej dziury.'
      }
    }
  });

  // 283. BGP/OSPF adjacency UP but forwarding fails (RIB vs FIB / LPM TCAM exhaustion)
  addSim({
    id: 'nexus-sim-283',
    topicRef: 'cisco/nx5d2a-hw-tcam-tables-resource-limits',
    en: {
      title: 'BGP Sessions Are Established and Prefixes Appear in RIB Yet Destination Subnets Time Out',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'After redistributing a full partner route feed into `VRF-EDGE` on `N9K-BL-01`, all BGP peers remain `Established` and `show ip route vrf VRF-EDGE 198.51.100.0/24` shows a valid next-hop, yet packets from servers to newly learned `/24` prefixes drop silently.',
        reportedTopology:
          '`Server-Subnet` -> `N9K-BL-01` (`N9K-C93180YC-EX`, `VRF-EDGE`, `eBGP` peering to WAN Edge `10.254.20.2`).',
        initialConstraints:
          'Do not clear all BGP sessions globally (which would impact existing healthy prefixes); identify why RIB routes are not forwarding in hardware.'
      },
      stage2Probes: [
        {
          id: 'nx283-p1',
          label: 'Compare `show ip route` (RIB) against `show forwarding route` (FIB) and inspect hardware LPM table utilization / syslog',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show forwarding route 198.51.100.0/24 vrf VRF-EDGE\nshow hardware capacity forwarding | include LPM|Host|Overflow\nshow logging logfile | include FIB|UFDM|TCAM|LPM',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-BL-01# show forwarding route 198.51.100.0/24 vrf VRF-EDGE\n' +
            '(No matching prefix in FIB — hardware programming skipped)\n' +
            'N9K-BL-01# show hardware capacity forwarding | include LPM\n' +
            'IPv4 LPM routes:  Max 131072,  Used 131072 (100.0%),  Failed 41890\n' +
            '%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION: IPv4 LPM table full; new prefixes not programmed in ASIC',
          analysis:
            'High-signal isolation (+2 min MTTR): The RIB (`show ip route`) holds the full BGP table, yet hardware LPM TCAM (`131,072` entries) hit `100.0%` capacity! `%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION` confirms `41,890` prefixes failed FIB programming, so hardware drops packets instead of forwarding them.'
        },
        {
          id: 'nx283-p2',
          label: 'Check `show bgp vrf VRF-EDGE ipv4 unicast summary` prefix counts and `show system routing mode` / `hardware profile tcam`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp vrf VRF-EDGE ipv4 unicast summary\nshow running-config | include hardware profile',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.254.20.2  4  65500  State/PfxRcd: 172962\n' +
            '! Default routing template without ALE/LPM scale profile or inbound prefix-limit',
          analysis:
            'Confirms the WAN peer sent `172,962` unaggregated routes without a `maximum-prefix` cap or inbound summary filter, overflowing the 131k LPM table.'
        },
        {
          id: 'nx283-p3',
          label: 'Inspect `show interface Ethernet1/49 counters errors` on the WAN handoff port',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface Ethernet1/49 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/49: 0 FCS-Err, 0 Rcv-Err',
          analysis:
            'Low-signal detour (+5 min MTTR): Physical link to the WAN edge has zero errors; packets fail because hardware FIB lacks the prefixes.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx283-h1',
          label: 'BGP `next-hop-self` is missing on `N9K-BL-01`, invalidating RIB next-hops.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route` already resolves valid RIB next-hops, whereas `show forwarding route` shows empty FIB entries due to LPM TCAM exhaustion.'
        },
        {
          id: 'nx283-h2',
          label: 'Hardware IPv4 LPM TCAM (`131,072` limit) is 100% exhausted by the un-summarized 172k partner BGP feed (`%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION`), leaving `198.51.100.0/24` present in RIB yet absent from hardware FIB.',
          isCorrect: true,
          feedback:
            'Exact match: RIB (`172,962` BGP routes) vs FIB (`Used 131072 / Failed 41890`) directly explains why prefixes appear in RIB while failing in hardware.'
        },
        {
          id: 'nx283-h3',
          label: 'CoPP is rate-limiting ICMP echoes toward `198.51.100.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: CoPP only governs traffic punted to the CPU, whereas missing FIB entries drop transit hardware forwarding completely.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx283-a1',
            label: 'Clear BGP (`clear bgp vrf VRF-EDGE *`) without applying an inbound prefix filter or summary policy.',
            isSafe: false,
            feedback:
              'Dangerous: re-ingests the exact same 172,962 routes in random order, shuffling which production prefixes get dropped out of the 131k LPM table.'
          },
          {
            id: 'nx283-a2',
            label: 'Enable `hardware access-list tcam region` redistribution without checking LPM scale limits.',
            isSafe: false,
            feedback:
              'Incorrect: `hardware access-list tcam region` adjusts ACL TCAM slices (PACL/VACL/RACL), not the main hardware LPM route table (`system routing template-lpm-heavy` / `maximum-prefix`).'
          },
          {
            id: 'nx283-a3',
            label: 'Apply an inbound BGP route-map/prefix-list accepting only required summary/default routes (rejecting unneeded `/24` internet noise) plus `maximum-prefix` protection, soft-reconfigure (`clear bgp vrf VRF-EDGE 10.254.20.2 soft in`), and verify LPM usage drops safely below 70% with critical routes installed in FIB.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: shrinks FIB demand immediately without dropping existing BGP sessions (`soft in`), bringing LPM utilization well inside ASIC limits and installing `198.51.100.0/24` into hardware FIB.'
          }
        ],
        preconditions: [
          'Verify whether `VRF-EDGE` actually needs granular `/24` routes vs default/aggregate summaries from the WAN edge.',
          'Check `show bgp vrf VRF-EDGE neighbors 10.254.20.2` supports route-refresh (`soft in`) so filtering applies non-disruptively.'
        ],
        riskWarning:
          'When `LPM` TCAM is already full, some dropped prefixes may require `clear ip route vrf VRF-EDGE` or a soft/targeted prefix refresh after shrinking the table so previously failed entries program cleanly into hardware FIB.',
        fixCommands:
          'configure terminal\n' +
          ' ip prefix-list PL-WAN-IN seq 10 permit 0.0.0.0/0\n' +
          ' ip prefix-list PL-WAN-IN seq 20 permit 198.51.100.0/24\n' +
          ' ip prefix-list PL-WAN-IN seq 30 permit 10.0.0.0/8 le 20\n' +
          ' route-map RM-WAN-IN permit 10\n' +
          '  match ip address prefix-list PL-WAN-IN\n' +
          ' router bgp 65100\n' +
          '  vrf VRF-EDGE\n' +
          '   neighbor 10.254.20.2\n' +
          '    address-family ipv4 unicast\n' +
          '     route-map RM-WAN-IN in\n' +
          '     maximum-prefix 50000 80 warning-only\n' +
          'end\n' +
          'clear bgp vrf VRF-EDGE 10.254.20.2 soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  vrf VRF-EDGE\n' +
          '   neighbor 10.254.20.2\n' +
          '    address-family ipv4 unicast\n' +
          '     no route-map RM-WAN-IN in\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-BL-01# show hardware capacity forwarding | include LPM\n' +
          'IPv4 LPM routes:  Max 131072,  Used 18420 (14.1%),  Failed 0\n' +
          'N9K-BL-01# show forwarding route 198.51.100.0/24 vrf VRF-EDGE\n' +
          'Prefix 198.51.100.0/24  Next-hop 10.254.20.2  Eth1/49  (Programmed)',
        preventionSummary:
          'Always enforce inbound BGP prefix-lists, `maximum-prefix` limits, and `system routing` LPM-scale validation + telemetry alerts at 75% FIB utilization on border leaves.'
      }
    },
    uk: {
      title: 'Сеанси BGP у стані Established і префікси є в RIB, проте пакети до цільових підмереж зникають без відповіді',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після прийому повного фідa маршрутів партнера у `VRF-EDGE` на `N9K-BL-01` усі сусіди BGP залишаються в `Established`, а `show ip route vrf VRF-EDGE 198.51.100.0/24` показує валідний next-hop, але трафік серверів до нових префіксів `/24` мовчки губиться.',
        reportedTopology:
          '`Server-Subnet` -> `N9K-BL-01` (`N9K-C93180YC-EX`, `VRF-EDGE`, `eBGP` до WAN Edge `10.254.20.2`).',
        initialConstraints:
          'Не скидайте всі сеанси BGP глобально (це вдарить по наявних префіксах); зʼясуйте, чому маршрути з RIB не передаються апаратно.'
      },
      stage2Probes: [
        {
          id: 'nx283-p1',
          label: 'Порівняти `show ip route` (RIB) із `show forwarding route` (FIB) та перевірити заповнення апаратної таблиці LPM',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): RIB містить повну таблицю BGP, але апаратна памʼять LPM TCAM (`131 072` записи) заповнена на `100.0%`! `%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION` фіксує `41 890` префіксів, які не потрапили у FIB і відкидаються в ASIC.'
        },
        {
          id: 'nx283-p2',
          label: 'Перевірити кількість префіксів у `show bgp vrf VRF-EDGE ipv4 unicast summary` та профіль маршрутизації',
          analysis:
            'Підтверджує, що сусід WAN передав `172 962` неагрегованих маршрутів без обмеження `maximum-prefix` або вхідного фільтра, переповнивши таблицю LPM на 131 тис.'
        },
        {
          id: 'nx283-p3',
          label: 'Перевірити `show interface Ethernet1/49 counters errors` на порту до WAN',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): фізичний лінк до WAN без помилок; пакети губляться через відсутність записів у апаратній FIB.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx283-h1',
          label: 'На `N9K-BL-01` бракує `next-hop-self` у BGP, що робить next-hop у RIB недійсними.',
          feedback:
            'Спростовано: `show ip route` показує коректні next-hop у RIB, тоді як `show forwarding route` порожній через переповнення LPM TCAM.'
        },
        {
          id: 'nx283-h2',
          label: 'Апаратна таблиця IPv4 LPM TCAM (ліміт `131 072`) заповнена на 100% неагрегованим BGP-фідом (`%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION`), тому `198.51.100.0/24` є в RIB, але відсутній у FIB.',
          feedback:
            'Точний збіг: RIB (`172 962` маршрутів) проти FIB (`Used 131072 / Failed 41890`) прямо пояснює, чому маршрути є в RIB і не проходять в апаратурі.'
        },
        {
          id: 'nx283-h3',
          label: 'CoPP обмежує ICMP echo до `198.51.100.0/24`.',
          feedback:
            'Спростовано: CoPP стосується лише трафіку до CPU, а відсутні записи FIB блокують транзитну апаратну комутацію.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx283-a1',
            label: 'Очистити BGP (`clear bgp vrf VRF-EDGE *`) без додавання вхідного фільтра або сумаризації.',
            feedback:
              'Небезпечно: повторно завантажить ті самі 172 962 маршрути в довільному порядку, випадково викинувши з LPM інші робочі префікси.'
          },
          {
            id: 'nx283-a2',
            label: 'Перерозподілити регіони `hardware access-list tcam region` без зміни шкали LPM.',
            feedback:
              'Хибно: `hardware access-list tcam region` змінює нарізку ACL TCAM, а не розмір основної таблиці маршрутів LPM.'
          },
          {
            id: 'nx283-a3',
            label: 'Застосувати вхідний `route-map`/`prefix-list` лише для потрібних сумарних/цільових маршрутів плюс `maximum-prefix`, виконати `clear bgp vrf VRF-EDGE 10.254.20.2 soft in` та перевірити зниження LPM нижче 70% і запис префіксів у FIB.',
            feedback:
              'Затверджене детерміноване виправлення: миттєво зменшує навантаження на FIB без розриву сеансу BGP (`soft in`), повертаючи LPM у межі ASIC.'
          }
        ],
        preconditions: [
          'Уточніть, які саме сумарні або дефолтні маршрути потрібні у `VRF-EDGE` від WAN Edge.',
          'Переконайтеся, що сусід `10.254.20.2` підтримує `route-refresh` (`soft in`) для безрозривного перегляду.'
        ],
        riskWarning:
          'Коли таблиця LPM вже переповнена, після зменшення числа маршрутів перевірте, чи всі раніше пропущені префікси інсталювалися у FIB (за потреби виконайте точкове оновлення префіксів).',
        preventionSummary:
          'Завжди встановлюйте вхідні `prefix-list`, обмеження `maximum-prefix` та алерти телеметрії на 75% заповнення FIB на граничних leaf.'
      }
    },
    pl: {
      title: 'Sesje BGP są w stanie Established i prefiksy widnieją w RIB, lecz docelowe podsieci nie odpowiadają',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po przyjęciu pełnego feedu tras partnerskich do `VRF-EDGE` na `N9K-BL-01` wszystkie sesje BGP pozostają w stanie `Established`, a `show ip route vrf VRF-EDGE 198.51.100.0/24` pokazuje poprawny next-hop, jednak ruch do nowych prefiksów `/24` po cichu ginie.',
        reportedTopology:
          '`Server-Subnet` -> `N9K-BL-01` (`N9K-C93180YC-EX`, `VRF-EDGE`, `eBGP` do WAN Edge `10.254.20.2`).',
        initialConstraints:
          'Nie resetuj globalnie wszystkich sesji BGP (uderzy to w działające prefiksy); ustal, dlaczego trasy z RIB nie działają sprzętowo.'
      },
      stage2Probes: [
        {
          id: 'nx283-p1',
          label: 'Porównaj `show ip route` (RIB) z `show forwarding route` (FIB) i sprawdź zajętość sprzętowej tablicy LPM',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): RIB zawiera pełną tablicę BGP, lecz sprzętowa pamięć LPM TCAM (limit `131 072`) osiągnęła `100.0%`! `%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION` potwierdza `41 890` prefiksów nieprogramowanych w FIB, przez co ASIC odrzuca ruch.'
        },
        {
          id: 'nx283-p2',
          label: 'Sprawdź liczbę prefiksów w `show bgp vrf VRF-EDGE ipv4 unicast summary` i profil routingu',
          analysis:
            'Potwierdza, że sąsiad WAN dostarczył `172 962` niesumaryzowanych tras bez limitu `maximum-prefix` ani filtru wejściowego, przepełniając tablicę 131k LPM.'
        },
        {
          id: 'nx283-p3',
          label: 'Sprawdź `show interface Ethernet1/49 counters errors` na porcie do WAN',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): łącze fizyczne do WAN nie ma błędów; pakiety giną z braku wpisów w sprzętowym FIB.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx283-h1',
          label: 'Brakuje `next-hop-self` w BGP na `N9K-BL-01`, co unieważnia next-hopy w RIB.',
          feedback:
            'Obalone: `show ip route` rozwiązuje poprawne next-hopy w RIB, podczas gdy `show forwarding route` jest pusty z powodu wyczerpania LPM TCAM.'
        },
        {
          id: 'nx283-h2',
          label: 'Sprzętowa pamięć IPv4 LPM TCAM (limit `131 072`) jest w 100% przepełniona przez niesumaryzowane 172 tys. tras BGP (`%UFDM-2-FIB_TCAM_RESOURCE_EXHAUSTION`), więc `198.51.100.0/24` istnieje w RIB, lecz brak go w FIB.',
          feedback:
            'Dokładne dopasowanie: RIB (`172 962` tras) vs FIB (`Used 131072 / Failed 41890`) wprost tłumaczy rozjazd między RIB a przekazywaniem sprzętowym.'
        },
        {
          id: 'nx283-h3',
          label: 'CoPP ogranicza pakiety ICMP echo kierowane do `198.51.100.0/24`.',
          feedback:
            'Obalone: CoPP obejmuje wyłącznie ruch kierowany do CPU, a brak wpisów FIB blokuje tranzytowe przekazywanie sprzętowe.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx283-a1',
            label: 'Wyczyść BGP (`clear bgp vrf VRF-EDGE *`) bez dodawania filtru wejściowego ani sumaryzacji.',
            feedback:
              'Niebezpieczne: ponownie przyjmie te same 172 962 trasy w losowej kolejności, wyrzucając z LPM inne trasy produkcyjne.'
          },
          {
            id: 'nx283-a2',
            label: 'Zmień `hardware access-list tcam region` bez kontroli limitu tablicy LPM.',
            feedback:
              'Błędne: `hardware access-list tcam region` dotyczy podziału TCAM pod ACL, a nie głównej tablicy LPM.'
          },
          {
            id: 'nx283-a3',
            label: 'Zastosuj wejściową `route-map`/`prefix-list` przepuszczającą tylko wymagane trasy sumaryczne/domyślne oraz `maximum-prefix`, wykonaj `clear bgp vrf VRF-EDGE 10.254.20.2 soft in` i potwierdź spadek LPM poniżej 70% oraz obecność tras w FIB.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast redukuje zajętość FIB bez zrywania sesji BGP (`soft in`) i przywraca programowanie tras w ASIC.'
          }
        ],
        preconditions: [
          'Ustal dokładnie, które trasy sumaryczne lub domyślne są wymagane w `VRF-EDGE` od routera WAN.',
          'Potwierdź obsługę `route-refresh` (`soft in`) po stronie `10.254.20.2`.'
        ],
        riskWarning:
          'Gdy LPM TCAM był już przepełniony, po redukcji tablicy zweryfikuj, czy wcześniej odrzucone prefiksy zainstalowały się poprawnie w FIB.',
        preventionSummary:
          'Zawsze stosuj wejściowe `prefix-list`, limity `maximum-prefix` oraz alerty telemetrii przy 75% zajętości FIB na granicznych przełącznikach leaf.'
      }
    }
  });

  // 284. ECMP hash polarization
  addSim({
    id: 'nexus-sim-284',
    topicRef: 'cisco/nx5d2a-l3-ecmp-forwarding',
    en: {
      title: 'Spine-Leaf Fabric Saturates One Uplink at 98% While Three Equal-Cost Paths Sit Nearly Idle',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'During nightly VM replication across pods, `N9K-LEAF-02` saturates `Eth1/49` (`98%`, tail-drops rising) while `Eth1/50–52` sit below `6%` even though `show ip route` confirms 4-way ECMP across `Spine-01`..`Spine-04`.',
        reportedTopology:
          '`Pod-A Leaf` -> `4x 25G` ECMP -> `Spine-01..04` -> `4x 25G` ECMP -> `Pod-B Leaf` (carrying 128 VXLAN/NVMe-TCP replication flows).',
        initialConstraints:
          'Do not shut down `Eth1/49` or remove any of the 4 spine paths; fix the ECMP load-distribution imbalance without breaking active sessions.'
      },
      stage2Probes: [
        {
          id: 'nx284-p1',
          label: 'Inspect `show ip load-sharing`, `show running-config | include load-sharing`, and Spine/Leaf hash seeds',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip load-sharing\nshow hardware internal forwarding ecmp-hash\nshow interface Ethernet1/49-52 | include Ethernet1/|rate',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-02# show ip load-sharing\n' +
            'IPv4/IPv6 ECMP load-sharing: address source-destination (L3-only; L4 ports excluded!)\n' +
            '! Note: universal-id / hash seed identical (default 0) across both Leaf and Spine tiers\n' +
            'Eth1/49: 30 sec output rate 24.4 Gbps (97.6%)\n' +
            'Eth1/50: 30 sec output rate  0.8 Gbps ( 3.2%)\n' +
            'Eth1/51: 30 sec output rate  0.9 Gbps ( 3.6%)\n' +
            'Eth1/52: 30 sec output rate  1.1 Gbps ( 4.4%)',
          analysis:
            'High-signal isolation (+2 min MTTR): Two classic ECMP polarization causes hit together: (1) `ip load-sharing` was changed to `address source-destination` (excluding L4 UDP/TCP ports!), collapsing all 128 VXLAN/NVMe streams between two VTEP/storage IPs onto a single hash bucket (`Eth1/49`), and (2) identical hash seeds/algorithms across Leaf and Spine tiers polarize multi-hop paths onto `Spine-01` only!'
        },
        {
          id: 'nx284-p2',
          label: 'Check `show ip route` to Pod-B destinations to verify all 4 equal-cost next-hops are active in FIB',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip route 10.220.0.0/24\nshow forwarding route 10.220.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.220.0.0/24, ubest/mbest: 4/0\n' +
            '  *via 10.254.1.1, Eth1/49  *via 10.254.2.1, Eth1/50  *via 10.254.3.1, Eth1/51  *via 10.254.4.1, Eth1/52',
          analysis:
            'Confirms all 4 ECMP paths are installed identically in RIB and FIB; the imbalance is purely ECMP hashing (`L3-only` + identical tier hash).'
        },
        {
          id: 'nx284-p3',
          label: 'Check `show interface Ethernet1/49 transceiver` for optical power',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show interface Ethernet1/49 transceiver',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/49 Tx: -1.8 dBm  Rx: -2.0 dBm (nominal)',
          analysis:
            'Low-signal detour (+5 min MTTR): Optics are clean; `Eth1/49` is dropping packets due to 98% queue congestion from ECMP polarization.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx284-h1',
          label: 'OSPF metric mismatch prefers `Spine-01` (`Eth1/49`) over `Spine-02..04`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip route` shows `ubest/mbest: 4/0` (all 4 paths are installed in ECMP).'
        },
        {
          id: 'nx284-h2',
          label: 'Single-homed server NICs on Pod-A cannot generate enough flows for ECMP.',
          isCorrect: false,
          feedback:
            'Disproved: 128 distinct L4 streams exist, but `ip load-sharing address source-destination` strips L4 ports from the ECMP hash.'
        },
        {
          id: 'nx284-h3',
          label: '`ip load-sharing` excludes L4 source/destination ports (`address source-destination` only) and shares identical hash parameters across tiers, polarizing all 128 same-IP-pair flows onto `Eth1/49`.',
          isCorrect: true,
          feedback:
            'Exact match: L3-only ECMP hashing collapses all flows between a given VTEP/storage IP pair into one uplink (`Eth1/49` at 97.6%).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx284-a1',
            label: 'Restore 5-tuple L3+L4 ECMP hashing (`ip load-sharing address source-destination port source-destination` + `rotate` / distinct `universal-id` hash seeds between Spine and Leaf tiers) so all 128 L4 streams distribute across `Eth1/49–52`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: includes L4 ports in the ECMP hash and decorrelates Spine vs Leaf hash seeds, spreading traffic across all four 25G spine paths without dropping sessions.'
          },
          {
            id: 'nx284-a2',
            label: 'Configure `maximum-paths 1` on `N9K-LEAF-02` to stabilize routing.',
            isSafe: false,
            feedback:
              'Violates constraint and worsens congestion: disables ECMP completely and locks all traffic onto a single 25G path.'
          },
          {
            id: 'nx284-a3',
            label: 'Apply `ip load-sharing address destination-only` on the spines.',
            isSafe: false,
            feedback:
              'Makes polarization even worse: hashing on destination IP alone pins every flow to a given target onto a single uplink regardless of source or port.'
          }
        ],
        preconditions: [
          'Verify whether UDP/TCP L4 ports vary across the 128 replication/VXLAN streams (standard VXLAN varies UDP source port per inner flow).',
          'Assign distinct `ip load-sharing` rotation/universal-id seeds on Leaf tier vs Spine tier to prevent multi-stage polarization.'
        ],
        riskWarning:
          'Changing `ip load-sharing` takes effect immediately in ASIC ECMP tables and may briefly re-order a few in-flight packets on existing flows during hash bucket transition; run outside peak latency-critical windows if strict packet ordering is required.',
        fixCommands:
          '! On Leaf tier (e.g. universal-id 1, rotate 4) and Spine tier (distinct universal-id 2, rotate 8):\n' +
          'configure terminal\n' +
          ' ip load-sharing address source-destination port source-destination universal-id 1 rotate 4\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' ip load-sharing address source-destination\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-02# show interface Ethernet1/49-52 | include Eth1/|rate\n' +
          'Eth1/49: 30 sec output rate 6.9 Gbps (27.6%)\n' +
          'Eth1/50: 30 sec output rate 6.7 Gbps (26.8%)\n' +
          'Eth1/51: 30 sec output rate 6.8 Gbps (27.2%)\n' +
          'Eth1/52: 6.8 Gbps (27.2%)',
        preventionSummary:
          'Mandate 5-tuple ECMP hashing (`address source-destination port source-destination`) plus unique per-tier `universal-id`/`rotate` seeds in Clos Spine-Leaf baselines.'
      }
    },
    uk: {
      title: 'Фабрика Spine-Leaf перевантажує один аплінк на 98%, тоді як три рівноцінні шляхи майже порожні',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час нічної реплікації ВМ між подами `N9K-LEAF-02` забиває `Eth1/49` на `98%` зі зростанням tail-drops, а `Eth1/50–52` завантажені менш ніж на `6%`, хоча `show ip route` показує 4-шляховий ECMP на `Spine-01..04`.',
        reportedTopology:
          '`Pod-A Leaf` -> `4x 25G` ECMP -> `Spine-01..04` -> `4x 25G` ECMP -> `Pod-B Leaf` (128 потоків реплікації VXLAN/NVMe-TCP).',
        initialConstraints:
          'Не вимикайте `Eth1/49` і не прибирайте жоден із 4 шляхів до spine; виправте нерівномірний розподіл ECMP без розриву активних сесій.'
      },
      stage2Probes: [
        {
          id: 'nx284-p1',
          label: 'Перевірити `show ip load-sharing`, налаштування хешування та завантаження `Eth1/49-52`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): спрацювали дві класичні причини поляризації ECMP: (1) `ip load-sharing` змінили на `address source-destination` (без портів L4!), що звело всі 128 потоків між парою IP на один лінк `Eth1/49`, і (2) однакові налаштування хешу на рівнях Leaf та Spine поляризують багатокроковий трафік.'
        },
        {
          id: 'nx284-p2',
          label: 'Перевірити `show ip route` і `show forwarding route` до Pod-B, щоб підтвердити всі 4 шляхи у FIB',
          analysis:
            'Підтверджує наявність усіх 4 шляхів ECMP у RIB і FIB; перекіс викликаний виключно алгоритмом хешування ECMP.'
        },
        {
          id: 'nx284-p3',
          label: 'Перевірити оптичну потужність на `Eth1/49`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): оптика справна; втрати на `Eth1/49` виникають через 98% перевантаження черг унаслідок поляризації ECMP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx284-h1',
          label: 'Розбіжність метрик OSPF надає перевагу `Spine-01` (`Eth1/49`) над `Spine-02..04`.',
          feedback:
            'Спростовано: `show ip route` показує `ubest/mbest: 4/0` — усі 4 шляхи активні в ECMP.'
        },
        {
          id: 'nx284-h2',
          label: 'Сервери в Pod-A з одним NIC не створюють достатньо потоків для ECMP.',
          feedback:
            'Спростовано: існує 128 окремих потоків L4, але `ip load-sharing address source-destination` виключає порти L4 із хешу ECMP.'
        },
        {
          id: 'nx284-h3',
          label: '`ip load-sharing` не враховує порти L4 (`address source-destination`) і використовує однакові параметри хешу на всіх рівнях, поляризуючи всі 128 потоків однієї пари IP на `Eth1/49`.',
          feedback:
            'Точний збіг: L3-only ECMP зводить усі потоки між парою IP VTEP/сховища в один аплінк (`Eth1/49` на 97.6%).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx284-a1',
            label: 'Відновити 5-кортежне хешування L3+L4 (`ip load-sharing address source-destination port source-destination` із різними `universal-id` / `rotate` між рівнями Leaf і Spine), щоб розподілити 128 потоків L4 по `Eth1/49–52`.',
            feedback:
              'Затверджене детерміноване виправлення: повертає порти L4 у хеш ECMP і розносить seed-параметри рівнів Spine та Leaf, вирівнюючи навантаження по всіх чотирьох 25G-шляхах.'
          },
          {
            id: 'nx284-a2',
            label: 'Налаштувати `maximum-paths 1` на `N9K-LEAF-02` для стабілізації маршрутизації.',
            feedback:
              'Порушує обмеження та погіршує перевантаження: повністю вимикає ECMP і замикає весь трафік на одному 25G-лінку.'
          },
          {
            id: 'nx284-a3',
            label: 'Застосувати `ip load-sharing address destination-only` на комутаторах spine.',
            feedback:
              'Ще сильніше поляризує трафік: хешування лише за IP призначення спрямовує всі потоки до однієї цілі на один аплінк.'
          }
        ],
        preconditions: [
          'Переконайтеся, що порти L4 змінюються між 128 потоками реплікації/VXLAN.',
          'Задайте різні значення `universal-id` / `rotate` на рівні Leaf та Spine для уникнення міжрівневої поляризації.'
        ],
        riskWarning:
          'Зміна `ip load-sharing` одразу перебудовує апаратні таблиці ECMP і може коротко змінити порядок кількох пакетів у польоті; застосовуйте в контрольований момент.',
        preventionSummary:
          'Закріпіть 5-кортежний ECMP (`address source-destination port source-destination`) та унікальні для кожного рівня `universal-id`/`rotate` у стандартах Clos Spine-Leaf.'
      }
    },
    pl: {
      title: 'Fabryka Spine-Leaf wysyca jeden uplink do 98%, gdy trzy równorzędne ścieżki są niemal puste',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas nocnej replikacji VM między podami `N9K-LEAF-02` wysyca `Eth1/49` do `98%` (rosną tail-dropy), podczas gdy `Eth1/50–52` są obciążone poniżej `6%`, mimo że `show ip route` pokazuje 4-ścieżkowy ECMP przez `Spine-01..04`.',
        reportedTopology:
          '`Pod-A Leaf` -> `4x 25G` ECMP -> `Spine-01..04` -> `4x 25G` ECMP -> `Pod-B Leaf` (128 strumieni replikacji VXLAN/NVMe-TCP).',
        initialConstraints:
          'Nie wyłączaj `Eth1/49` ani żadnej z 4 ścieżek do spine; napraw nierówny rozkład ECMP bez zrywania aktywnych sesji.'
      },
      stage2Probes: [
        {
          id: 'nx284-p1',
          label: 'Sprawdź `show ip load-sharing`, konfigurację hasha i użycie łączy `Eth1/49-52`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): wystąpiły dwie klasyczne przyczyny polaryzacji ECMP: (1) `ip load-sharing` zmieniono na `address source-destination` (bez portów L4!), skupiając wszystkie 128 strumieni między tą samą parą IP na `Eth1/49`, oraz (2) identyczne ziarna hasha na warstwie Leaf i Spine.'
        },
        {
          id: 'nx284-p2',
          label: 'Sprawdź `show ip route` i `show forwarding route` do Pod-B, aby potwierdzić obecność 4 ścieżek w FIB',
          analysis:
            'Potwierdza, że wszystkie 4 ścieżki ECMP są aktywne w RIB i FIB; nierównowaga wynika wyłącznie z hashowania ECMP.'
        },
        {
          id: 'nx284-p3',
          label: 'Sprawdź moc optyczną na `Eth1/49`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): optyka jest sprawna; `Eth1/49` gubi pakiety przez 98% przeciążenie kolejek wskutek polaryzacji ECMP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx284-h1',
          label: 'Niezgodność metryk OSPF faworyzuje `Spine-01` (`Eth1/49`) względem `Spine-02..04`.',
          feedback:
            'Obalone: `show ip route` wykazuje `ubest/mbest: 4/0` — wszystkie 4 ścieżki są równoważne w ECMP.'
        },
        {
          id: 'nx284-h2',
          label: 'Pojedyncze karty NIC serwerów w Pod-A nie generują wystarczającej liczby przepływów dla ECMP.',
          feedback:
            'Obalone: istnieje 128 odrębnych strumieni L4, lecz `ip load-sharing address source-destination` pomija porty L4 w hashu ECMP.'
        },
        {
          id: 'nx284-h3',
          label: '`ip load-sharing` wyklucza porty L4 (`address source-destination`) i współdzieli identyczne parametry hasha między warstwami, polaryzując wszystkie 128 strumieni tej samej pary IP na `Eth1/49`.',
          feedback:
            'Dokładne dopasowanie: hashowanie wyłącznie po L3 skupia wszystkie przepływy między parą IP VTEP/macierzy na jednym uplinku (`Eth1/49` na 97.6%).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx284-a1',
            label: 'Przywróć 5-krotkowe hashowanie L3+L4 (`ip load-sharing address source-destination port source-destination` z różnymi ziarnami `universal-id` / `rotate` na warstwie Leaf i Spine), aby rozłożyć 128 strumieni L4 na `Eth1/49–52`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: włącza porty L4 do hasha ECMP i różnicuje ziarna między Spine a Leaf, równomiernie wykorzystując wszystkie cztery łącza 25G.'
          },
          {
            id: 'nx284-a2',
            label: 'Skonfiguruj `maximum-paths 1` na `N9K-LEAF-02`, aby ustabilizować routing.',
            feedback:
              'Narusza ograniczenie i pogłębia przeciążenie: całkowicie wyłącza ECMP, zamykając cały ruch na jednym łączu 25G.'
          },
          {
            id: 'nx284-a3',
            label: 'Ustaw `ip load-sharing address destination-only` na przełącznikach spine.',
            feedback:
              'Pogarsza polaryzację: hashowanie tylko po docelowym IP przywiązuje cały ruch do jednego celu do pojedynczego uplinku.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy porty L4 różnią się między 128 strumieniami replikacji/VXLAN.',
          'Przypisz różne wartości `universal-id` / `rotate` dla warstwy Leaf i Spine, aby zapobiec polaryzacji kaskadowej.'
        ],
        riskWarning:
          'Zmiana `ip load-sharing` działa natychmiast w tablicach ECMP ASIC i może chwilowo zmienić kolejność pojedynczych pakietów w locie; wdróż poza krytycznym szczytem.',
        preventionSummary:
          'Wymagaj 5-krotkowego ECMP (`address source-destination port source-destination`) oraz unikalnych na warstwę ziaren `universal-id`/`rotate` w szablonach Clos Spine-Leaf.'
      }
    }
  });

  // 285. VRF-Lite route leak missing return route-target
  addSim({
    id: 'nexus-sim-285',
    topicRef: 'cisco/nx5d2a-l3-vrf-vrflite',
    en: {
      title: 'Shared Monitoring Server in VRF-MGMT Cannot Poll Tenant Hosts After VRF Leak Change',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'After configuring MP-BGP VRF route leaking on `N9K-AGG-01` so `VRF-TENANT` (`10.40.0.0/16`) can reach the shared NMS collector (`10.99.0.50/32`) in `VRF-MGMT`, tenant servers still fail SNMP/HTTPS health checks to `10.99.0.50` even though `show ip route vrf VRF-TENANT 10.99.0.50` is present.',
        reportedTopology:
          '`Tenant-Host (10.40.10.20)` -> `N9K-AGG-01` (`VRF-TENANT` RD `65100:40` <-> `VRF-MGMT` RD `65100:99`) -> `NMS-01 (10.99.0.50)`.',
        initialConstraints:
          'Maintain strict tenant isolation: leak ONLY `10.99.0.0/24` into `VRF-TENANT` and ONLY `10.40.0.0/16` into `VRF-MGMT`; never leak unrelated VRFs or full default routes.'
      },
      stage2Probes: [
        {
          id: 'nx285-p1',
          label: 'Inspect `show ip route vrf VRF-MGMT 10.40.10.20`, `show ip route vrf VRF-TENANT 10.99.0.50`, and `show running-config vrf`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show ip route vrf VRF-TENANT 10.99.0.50\nshow ip route vrf VRF-MGMT 10.40.10.20\nshow running-config | section "vrf context"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-AGG-01# show ip route vrf VRF-TENANT 10.99.0.50\n' +
            '10.99.0.0/24, ubest/mbest: 1/0, via 10.99.0.1 (VRF-MGMT) [200/0], bgp-65100\n' +
            'N9K-AGG-01# show ip route vrf VRF-MGMT 10.40.10.20\n' +
            'Route not found\n' +
            'N9K-AGG-01# show running-config | section "vrf context"\n' +
            'vrf context VRF-TENANT\n' +
            '  rd 65100:40\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target export 65100:40\n' +
            '    route-target import 65100:99\n' +
            'vrf context VRF-MGMT\n' +
            '  rd 65100:99\n' +
            '  address-family ipv4 unicast\n' +
            '    route-target export 65100:99\n' +
            '! Note: route-target import 65100:40 (with scoped import map) is MISSING in VRF-MGMT',
          analysis:
            'High-signal isolation (+2 min MTTR): VRF route leaking was configured in ONE direction only! `VRF-TENANT` imports `65100:99` (`10.99.0.0/24`), so packets reach `NMS-01`, but `VRF-MGMT` lacks `route-target import 65100:40` (and scoped `import map`) for `10.40.0.0/16`, dropping all return traffic!'
        },
        {
          id: 'nx285-p2',
          label: 'Verify BGP `redistribute direct` / `network` statements under `router bgp 65100` for both VRFs',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show bgp vpnv4 unicast all | include 10.40.|10.99.',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Route Distinguisher: 65100:40 (VRF-TENANT) *> 10.40.0.0/16\n' +
            'Route Distinguisher: 65100:99 (VRF-MGMT)   *> 10.99.0.0/24',
          analysis:
            'Confirms both prefixes are already exported into local VPNv4 BGP (`65100:40` and `65100:99`); only `VRF-MGMT` import (with scoped prefix-list/route-map) is missing.'
        },
        {
          id: 'nx285-p3',
          label: 'Run `show vlan id 99` on `N9K-AGG-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show vlan id 99',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '99  MGMT_SHARED  active  Po1, Po20',
          analysis:
            'Low-signal detour (+5 min MTTR): L2 VLAN 99 is healthy; the failure is one-way VRF L3 route leaking.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx285-h1',
          label: 'One-way VRF route leak: `VRF-TENANT` imports `65100:99` (`VRF-MGMT`), but `VRF-MGMT` lacks `route-target import 65100:40` (scoped to `10.40.0.0/16`), dropping all return traffic from `NMS-01`.',
          isCorrect: true,
          feedback:
            'Exact match: `10.99.0.0/24` is present in `VRF-TENANT` while `Route not found` for `10.40.10.20` in `VRF-MGMT` proves missing return RT import.'
        },
        {
          id: 'nx285-h2',
          label: 'Both VRFs require identical Route Distinguishers (`rd 65100:99`) to leak routes.',
          isCorrect: false,
          feedback:
            'Disproved and wrong: each VRF MUST keep a unique `rd`; route leaking is controlled by `route-target import/export` and `import map`.'
        },
        {
          id: 'nx285-h3',
          label: 'vPC `peer-gateway` blocks inter-VRF packets on `N9K-AGG-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `VRF-MGMT` literally has `Route not found` for `10.40.10.20` in its routing table.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx285-a1',
            label: 'Merge `VRF-TENANT` and `VRF-MGMT` into the `default` VRF.',
            isSafe: false,
            feedback:
              'Violates constraint: destroys tenant isolation.'
          },
          {
            id: 'nx285-a2',
            label: 'Configure `route-target import 65100:40` without an `import map` on `VRF-MGMT` and also export `0.0.0.0/0` into `VRF-TENANT`.',
            isSafe: false,
            feedback:
              'Violates least-privilege constraint: leaks ALL `VRF-TENANT` subnets and default route rather than strictly scoping `10.40.0.0/16` and `10.99.0.0/24`.'
          },
          {
            id: 'nx285-a3',
            label: 'Add a scoped `import map` / `prefix-list` (`10.40.0.0/16`) alongside `route-target import 65100:40` under `vrf context VRF-MGMT` (and verify `VRF-TENANT` also uses an `import map` scoped strictly to `10.99.0.0/24`), then confirm bidirectional `show ip route vrf` and SNMP/HTTPS reachability.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes symmetric bidirectional VRF leaking strictly for `10.40.0.0/16` <-> `10.99.0.0/24` while preserving full tenant isolation.'
          }
        ],
        preconditions: [
          'Confirm `10.40.0.0/16` does not overlap with any existing prefix in `VRF-MGMT`.',
          'Apply matching scoped `import map` rules identically on both `N9K-AGG-01` and its vPC peer `N9K-AGG-02`.'
        ],
        riskWarning:
          'Never apply `route-target import` in shared-services VRFs without a strict `import map` prefix-list; unfiltered RT imports can leak tenant default routes or transit subnets across VRFs.',
        fixCommands:
          'configure terminal\n' +
          ' ip prefix-list PL-LEAK-FROM-TENANT seq 10 permit 10.40.0.0/16\n' +
          ' route-map RM-IMPORT-TENANT permit 10\n' +
          '  match ip address prefix-list PL-LEAK-FROM-TENANT\n' +
          ' vrf context VRF-MGMT\n' +
          '  address-family ipv4 unicast\n' +
          '   route-target import 65100:40\n' +
          '   import map RM-IMPORT-TENANT\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf context VRF-MGMT\n' +
          '  address-family ipv4 unicast\n' +
          '   no import map RM-IMPORT-TENANT\n' +
          '   no route-target import 65100:40\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-AGG-01# show ip route vrf VRF-MGMT 10.40.10.20\n' +
          '10.40.0.0/16, ubest/mbest: 1/0, via 10.40.0.1 (VRF-TENANT) [200/0], bgp-65100',
        preventionSummary:
          'Document every shared-service VRF leak as a paired forward+return contract (`RT + import map` on both VRFs) and test return-path RIB presence before closing changes.'
      }
    },
    uk: {
      title: 'Спільний сервер моніторингу у VRF-MGMT не може опитувати хости орендаря після налаштування VRF leak',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після налаштування витоку маршрутів MP-BGP VRF на `N9K-AGG-01`, щоб `VRF-TENANT` (`10.40.0.0/16`) досягав колектора NMS (`10.99.0.50/32`) у `VRF-MGMT`, перевірки SNMP/HTTPS до `10.99.0.50` не проходять, хоча `show ip route vrf VRF-TENANT 10.99.0.50` є.',
        reportedTopology:
          '`Tenant-Host (10.40.10.20)` -> `N9K-AGG-01` (`VRF-TENANT` RD `65100:40` <-> `VRF-MGMT` RD `65100:99`) -> `NMS-01 (10.99.0.50)`.',
        initialConstraints:
          'Збережіть сувору ізоляцію орендарів: імпортуйте ЛИШЕ `10.99.0.0/24` у `VRF-TENANT` і ЛИШЕ `10.40.0.0/16` у `VRF-MGMT`; не допускайте витоку зайвих префіксів.'
      },
      stage2Probes: [
        {
          id: 'nx285-p1',
          label: 'Перевірити `show ip route vrf VRF-MGMT 10.40.10.20`, `VRF-TENANT` і секцію `vrf context`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): витік маршрутів налаштовано лише в ОДИН бік! `VRF-TENANT` імпортує `65100:99` (`10.99.0.0/24`), тож пакети доходять до `NMS-01`, але у `VRF-MGMT` бракує `route-target import 65100:40` (з обмеженим `import map`) для `10.40.0.0/16`, тому зворотні пакети губляться!'
        },
        {
          id: 'nx285-p2',
          label: 'Перевірити таблицю BGP VPNv4 на `N9K-AGG-01` для обох VRF',
          analysis:
            'Підтверджує, що обидва префікси вже експортовані в локальний VPNv4 BGP (`65100:40` і `65100:99`); не вистачає лише зворотного імпорту у `VRF-MGMT`.'
        },
        {
          id: 'nx285-p3',
          label: 'Виконати `show vlan id 99` на `N9K-AGG-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): VLAN 99 на L2 працює нормально; причина — односторонній VRF L3 route leak.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx285-h1',
          label: 'Односторонній витік маршрутів VRF: `VRF-TENANT` імпортує `65100:99` (`VRF-MGMT`), але `VRF-MGMT` не має `route-target import 65100:40` (обмеженого до `10.40.0.0/16`), відкидаючи весь зворотний трафік від `NMS-01`.',
          feedback:
            'Точний збіг: `10.99.0.0/24` присутній у `VRF-TENANT`, тоді як у `VRF-MGMT` для `10.40.10.20` видається `Route not found`.'
        },
        {
          id: 'nx285-h2',
          label: 'Обидва VRF повинні мати однаковий Route Distinguisher (`rd 65100:99`) для обміну маршрутами.',
          feedback:
            'Спростовано й хибно: кожен VRF мусить мати унікальний `rd`; обмін керується через `route-target import/export` та `import map`.'
        },
        {
          id: 'nx285-h3',
          label: 'Функція vPC `peer-gateway` блокує між-VRF пакети на `N9K-AGG-01`.',
          feedback:
            'Спростовано: у таблиці маршрутизації `VRF-MGMT` фізично відсутній маршрут до `10.40.10.20`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx285-a1',
            label: 'Обʼєднати `VRF-TENANT` та `VRF-MGMT` у `default` VRF.',
            feedback:
              'Порушує обмеження: повністю знищує сегментацію орендаря.'
          },
          {
            id: 'nx285-a2',
            label: 'Додати `route-target import 65100:40` без `import map` у `VRF-MGMT` та експортувати `0.0.0.0/0` у `VRF-TENANT`.',
            feedback:
              'Порушує принцип найменших привілеїв: пропускає ВСІ підмережі `VRF-TENANT` і маршрут за замовчуванням замість точного діапазону.'
          },
          {
            id: 'nx285-a3',
            label: 'Додати обмежений `import map` / `prefix-list` (`10.40.0.0/16`) разом із `route-target import 65100:40` у `vrf context VRF-MGMT` (і перевірити `import map` лише для `10.99.0.0/24` у `VRF-TENANT`), потім підтвердити двосторонні маршрути та SNMP/HTTPS.',
            feedback:
              'Затверджене детерміноване виправлення: завершує симетричний двосторонній обмін строго для `10.40.0.0/16` <-> `10.99.0.0/24` зі збереженням ізоляції.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `10.40.0.0/16` не перетинається з жодною чинною підмережею у `VRF-MGMT`.',
          'Застосуйте ідентичні правила `import map` на обох сусідах `N9K-AGG-01` і `N9K-AGG-02`.'
        ],
        riskWarning:
          'Ніколи не додавайте `route-target import` у спільні VRF без строгого `import map` prefix-list, щоб випадково не імпортувати зайві маршрути або `0.0.0.0/0`.',
        preventionSummary:
          'Оформлюйте кожен VRF leak як парний прямий+зворотний контракт (`RT + import map` в обох VRF) і перевіряйте обидві таблиці маршрутів.'
      }
    },
    pl: {
      title: 'Wspólny serwer monitoringu w VRF-MGMT nie może odpytywać hostów najemcy po zmianie VRF leak',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po skonfigurowaniu wycieku tras MP-BGP VRF na `N9K-AGG-01`, aby `VRF-TENANT` (`10.40.0.0/16`) osiągał kolektor NMS (`10.99.0.50/32`) w `VRF-MGMT`, testy SNMP/HTTPS do `10.99.0.50` zawodzą, mimo obecności `show ip route vrf VRF-TENANT 10.99.0.50`.',
        reportedTopology:
          '`Tenant-Host (10.40.10.20)` -> `N9K-AGG-01` (`VRF-TENANT` RD `65100:40` <-> `VRF-MGMT` RD `65100:99`) -> `NMS-01 (10.99.0.50)`.',
        initialConstraints:
          'Zachowaj ścisłą izolację najemcy: przekaż TYLKO `10.99.0.0/24` do `VRF-TENANT` i TYLKO `10.40.0.0/16` do `VRF-MGMT`; nigdy nie przepuszczaj obcych VRF ani tras domyślnych.'
      },
      stage2Probes: [
        {
          id: 'nx285-p1',
          label: 'Sprawdź `show ip route vrf VRF-MGMT 10.40.10.20`, `VRF-TENANT` oraz sekcję `vrf context`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): wyciek tras skonfigurowano tylko w JEDNĄ stronę! `VRF-TENANT` importuje `65100:99` (`10.99.0.0/24`), więc ruch dociera do `NMS-01`, ale w `VRF-MGMT` brakuje `route-target import 65100:40` (z zawężonym `import map`) dla `10.40.0.0/16`, co odrzuca ruch powrotny!'
        },
        {
          id: 'nx285-p2',
          label: 'Sprawdź tablicę BGP VPNv4 na `N9K-AGG-01` dla obu VRF',
          analysis:
            'Potwierdza, że oba prefiksy są już wyeksportowane do lokalnego BGP VPNv4 (`65100:40` i `65100:99`); brakuje wyłącznie importu zwrotnego w `VRF-MGMT`.'
        },
        {
          id: 'nx285-p3',
          label: 'Uruchom `show vlan id 99` na `N9K-AGG-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): VLAN 99 w warstwie L2 działa poprawnie; awaria to jednokierunkowy VRF L3 route leak.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx285-h1',
          label: 'Jednokierunkowy wyciek tras VRF: `VRF-TENANT` importuje `65100:99` (`VRF-MGMT`), ale `VRF-MGMT` nie ma `route-target import 65100:40` (zawężonego do `10.40.0.0/16`), odrzucając ruch zwrotny z `NMS-01`.',
          feedback:
            'Dokładne dopasowanie: obecność `10.99.0.0/24` w `VRF-TENANT` oraz `Route not found` dla `10.40.10.20` w `VRF-MGMT` dowodzą braku importu zwrotnego RT.'
        },
        {
          id: 'nx285-h2',
          label: 'Oba VRF muszą mieć identyczny Route Distinguisher (`rd 65100:99`), aby wymieniać trasy.',
          feedback:
            'Obalone i błędne: każdy VRF musi posiadać unikalny `rd`; wymianą steruje `route-target import/export` i `import map`.'
        },
        {
          id: 'nx285-h3',
          label: 'Funkcja vPC `peer-gateway` blokuje pakiety między VRF na `N9K-AGG-01`.',
          feedback:
            'Obalone: w tablicy routingu `VRF-MGMT` fizycznie brakuje wpisu dla `10.40.10.20`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx285-a1',
            label: 'Połącz `VRF-TENANT` i `VRF-MGMT` w domyślnym VRF `default`.',
            feedback:
              'Narusza ograniczenie: całkowicie niszczy izolację najemcy.'
          },
          {
            id: 'nx285-a2',
            label: 'Dodaj `route-target import 65100:40` bez `import map` w `VRF-MGMT` i wyeksportuj `0.0.0.0/0` do `VRF-TENANT`.',
            feedback:
              'Narusza zasadę najmniejszych uprawnień: przepuszcza WSZYSTKIE podsieci `VRF-TENANT` i trasę domyślną zamiast wąskiego zakresu.'
          },
          {
            id: 'nx285-a3',
            label: 'Dodaj zawężoną `import map` / `prefix-list` (`10.40.0.0/16`) wraz z `route-target import 65100:40` w `vrf context VRF-MGMT` (oraz potwierdź `import map` wyłącznie dla `10.99.0.0/24` w `VRF-TENANT`), a następnie sprawdź dwukierunkowe trasy i SNMP/HTTPS.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zamyka symetryczny wyciek tras wyłącznie dla `10.40.0.0/16` <-> `10.99.0.0/24`, zachowując pełną izolację najemcy.'
          }
        ],
        preconditions: [
          'Potwierdź, że `10.40.0.0/16` nie nakłada się na żadną istniejącą podsieć w `VRF-MGMT`.',
          'Zastosuj identyczne reguły `import map` na obu partnerach `N9K-AGG-01` i `N9K-AGG-02`.'
        ],
        riskWarning:
          'Nigdy nie dodawaj `route-target import` we wspólnych VRF bez ścisłej `import map` prefix-list, aby uniknąć przypadkowego wycieku tras domyślnych lub tranzytowych.',
        preventionSummary:
          'Dokumentuj każdy VRF leak jako parę reguł tam+z powrotem (`RT + import map` po obu stronach) i weryfikuj tablicę RIB ścieżki zwrotnej przed zamknięciem zmiany.'
      }
    }
  });

  // 286. BFD flap over congested port-channel
  addSim({
    id: 'nexus-sim-286',
    topicRef: 'cisco/nx5d2a-l3-bfd-considerations',
    en: {
      title: 'OSPF Adjacencies Drop Repeatedly Every Few Minutes During High East-West Traffic',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Every time storage snapshot traffic peaks across `Po40` (L3 routed port-channel between `N9K-DC1` and `N9K-DC2`), OSPF tears down (`BFD neighbor down`) for 3–5 seconds even though `Po40` physical interfaces stay `up/up` with zero link flaps.',
        reportedTopology:
          '`N9K-DC1` (`Po40`, 2x10G L3 routed port-channel, OSPF + `bfd interval 50 min_rx 50 multiplier 3`) <== 2x10G ==> `N9K-DC2` (`Po40`).',
        initialConstraints:
          'Preserve fast sub-second routing failover (`BFD`) on `Po40`; do not simply delete BFD or take down `Po40` during active replication.'
      },
      stage2Probes: [
        {
          id: 'nx286-p1',
          label: 'Run `show bfd neighbors details`, `show policy-map interface control-plane`, and `show queuing interface Po40`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show bfd neighbors details\nshow logging logfile | include BFD|OSPF-5\nshow queuing interface port-channel40 | include Drop|QOS',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-DC1# show bfd neighbors details\n' +
            'OurAddr         NeighAddr       LD/RD        State  Int\n' +
            '10.254.40.1     10.254.40.2     10905/10906  Down   Po40  (Diag: Control Detection Time Expired)\n' +
            'Session min_tx: 50ms  min_rx: 50ms  Multiplier: 3  (Detect time: 150ms)\n' +
            'Per-link BFD mode: NOT enabled (single-session BFD pinned to one congested member Eth1/41)\n' +
            'N9K-DC1# show queuing interface Ethernet1/41 | include QOS|Drop\n' +
            '  QOS GROUP 0 (q-default): Drop Pkts: 1420912 (Tail-Drop during burst)',
          analysis:
            'High-signal isolation (+2 min MTTR): Two critical BFD-over-Port-Channel pitfalls combined: (1) `50ms x 3` (`150ms` detect) shares the default un-prioritized `q-default` queue or hashes onto congested member `Eth1/41` where 150ms of microburst queuing drops 3 consecutive BFD packets (`Control Detection Time Expired`), and (2) Nexus `bfd per-link` vs aggressive 50ms timers without QoS/CoPP tuning drops OSPF cleanly despite `Po40` staying `up`!'
        },
        {
          id: 'nx286-p2',
          label: 'Verify `show interface Eth1/41-42 | include rate` and whether `bfd per-link` or BFD QoS marking is configured',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface port-channel40\nshow running-config | include bfd',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface port-channel40\n' +
            '  no switchport\n' +
            '  ip address 10.254.40.1/30\n' +
            '  ip router ospf 1 area 0.0.0.0\n' +
            '  bfd interval 50 min_rx 50 multiplier 3\n' +
            '! Note: bfd per-link NOT enabled; Eth1/41 at 9.8 Gbps while Eth1/42 at 1.2 Gbps',
          analysis:
            'Confirms a large storage snapshot flow pinned `Eth1/41` to 9.8 Gbps (`q-default` tail-drops), starving the 150ms BFD detection window.'
        },
        {
          id: 'nx286-p3',
          label: 'Run `show ip ospf interface Po40` for hello/dead timers',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show ip ospf interface port-channel40',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Timer intervals: Hello 10, Dead 40, BFD enabled',
          analysis:
            'Low-signal detour (+5 min MTTR): OSPF dead timer is 40s, but BFD overrides it and tears down OSPF in 150ms whenever 3 BFD packets drop.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx286-h1',
          label: 'OSPF Hello interval (`10s`) is too slow to survive `Po40` snapshots.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF is torn down by BFD (`Control Detection Time Expired` at 150ms), not OSPF’s 40s Dead timer.'
        },
        {
          id: 'nx286-h2',
          label: 'Aggressive `50ms x 3` (`150ms`) BFD over `Po40` without `bfd per-link` or QoS priority suffers tail-drops on congested member `Eth1/41` during storage bursts, triggering false BFD timeouts and OSPF teardowns.',
          isCorrect: true,
          feedback:
            'Exact match: `Detect time: 150ms` + `Tail-Drop` on `Eth1/41` (`9.8 Gbps`) explains why BFD tears down OSPF repeatedly with zero physical link flaps.'
        },
        {
          id: 'nx286-h3',
          label: 'Mismatched OSPF network type (`broadcast` vs `point-to-point`) broke `Po40`.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF establishes `FULL` cleanly between bursts and drops solely on BFD expiration.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx286-a1',
            label: 'Tune BFD on `Po40` to realistic production timers (`bfd interval 250 min_rx 250 multiplier 3` = 750ms, or `300x3` = 900ms) AND enable `bfd per-link` (where supported by NX-OS on L3 port-channel) plus QoS DSCP CS6/control-plane queue priority for BFD so congested `q-default` bursts cannot starve BFD packets.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: preserves sub-second (<1s) failure detection via BFD while giving BFD resilience against 150ms microbursts and single-member port-channel congestion.'
          },
          {
            id: 'nx286-a2',
            label: 'Remove BFD completely (`no ip ospf bfd`) on `Po40` and rely on 40s OSPF Dead timers.',
            isSafe: false,
            feedback:
              'Violates constraint: sacrifices sub-second failure detection and extends future optical blackhole convergence from <1s to 40 seconds.'
          },
          {
            id: 'nx286-a3',
            label: 'Lower BFD timers further to `bfd interval 15 min_rx 15 multiplier 3` so it recovers faster.',
            isSafe: false,
            feedback:
              'Makes outages much worse: 45ms detection triggers continuous false-positive BFD/OSPF flaps even under minor CPU/buffer jitter.'
          }
        ],
        preconditions: [
          'Verify `N9K-DC1` and `N9K-DC2` both support `bfd per-link` on L3 port-channels (or use separate L3 ECMP sub-links instead of L3 port-channel if platform requires single-link BFD).',
          'Check `show policy-map interface control-plane` CoPP `bfd` class rate allowance so BFD packets are never CoPP-policed during burst recovery.'
        ],
        riskWarning:
          'Enabling `bfd per-link` briefly resets the BFD session (~1s) while transitioning from single-session BFD to per-member BFD; match timers identically on both `N9K-DC1` and `N9K-DC2`.',
        fixCommands:
          'configure terminal\n' +
          ' interface port-channel40\n' +
          '  bfd interval 250 min_rx 250 multiplier 3\n' +
          '  bfd per-link\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' interface port-channel40\n' +
          '  no bfd per-link\n' +
          '  bfd interval 50 min_rx 50 multiplier 3\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-DC1# show bfd neighbors details | include Po40|Eth1/|State|min_tx\n' +
          '10.254.40.1     10.254.40.2     10905/10906  Up     Eth1/41 (Po40)\n' +
          '10.254.40.1     10.254.40.2     10907/10908  Up     Eth1/42 (Po40)\n' +
          'Session min_tx: 250ms  min_rx: 250ms  Multiplier: 3  (Detect time: 750ms)',
        preventionSummary:
          'Use `250ms x 3`–`300ms x 3` BFD timers (not `50ms x 3` unless hardware-offloaded on dedicated non-congested L3 links), enable `bfd per-link` or routed ECMP links, and ensure QoS/CoPP prioritizes DSCP CS6 BFD frames.'
      }
    },
    uk: {
      title: 'Сусідства OSPF періодично падають кожні кілька хвилин під час високого трафіку East-West',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щоразу під час піку трафіку знімків сховища через `Po40` (маршрутизований port-channel L3 між `N9K-DC1` і `N9K-DC2`) OSPF розривається (`BFD neighbor down`) на 3–5 секунд, хоча фізичні порти `Po40` залишаються `up/up` без жодного флапу.',
        reportedTopology:
          '`N9K-DC1` (`Po40`, 2x10G L3 port-channel, OSPF + `bfd interval 50 min_rx 50 multiplier 3`) <== 2x10G ==> `N9K-DC2` (`Po40`).',
        initialConstraints:
          'Збережіть субсекундне виявлення відмов (`BFD`) на `Po40`; не вимикайте BFD і не розбирайте `Po40` під час активної реплікації.'
      },
      stage2Probes: [
        {
          id: 'nx286-p1',
          label: 'Виконати `show bfd neighbors details` і перевірити вихідні втрати черг `show queuing interface Po40`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): поєдналися два типові ризики BFD поверх port-channel: агресивні таймери `50ms x 3` (`150ms`) без `bfd per-link` і без пріоритетної черги QoS потрапляють на перевантажений лінк `Eth1/41` (`Tail-Drop`), де 150 мс затримки/втрат зривають 3 пакети BFD поспіль (`Control Detection Time Expired`).'
        },
        {
          id: 'nx286-p2',
          label: 'Перевірити завантаження `Eth1/41-42` та конфігурацію `bfd per-link` на `Po40`',
          analysis:
            'Підтверджує, що потік знімків сховища забив `Eth1/41` до 9.8 Гбіт/с (`Tail-Drop` у `q-default`), вичерпавши 150-мс вікно BFD.'
        },
        {
          id: 'nx286-p3',
          label: 'Перевірити таймери hello/dead у `show ip ospf interface Po40`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): таймер OSPF Dead становить 40 с, але BFD перекриває його і скидає OSPF за 150 мс при втраті 3 пакетів BFD.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx286-h1',
          label: 'Інтервал OSPF Hello (`10s`) надто повільний для роботи під навантаженням `Po40`.',
          feedback:
            'Спростовано: OSPF скидає саме BFD (`Control Detection Time Expired` за 150 мс), а не 40-секундний таймер Dead.'
        },
        {
          id: 'nx286-h2',
          label: 'Агресивний `50ms x 3` (`150ms`) BFD на `Po40` без `bfd per-link` і пріоритету QoS втрачає пакети через переповнення черги `Eth1/41` під час сплесків сховища, викликаючи хибні тайм-аути BFD і розрив OSPF.',
          feedback:
            'Точний збіг: `Detect time: 150ms` + `Tail-Drop` на `Eth1/41` (`9.8 Gbps`) пояснюють циклічне падіння OSPF без фізичних збоїв лінка.'
        },
        {
          id: 'nx286-h3',
          label: 'Невідповідність типу мережі OSPF (`broadcast` проти `point-to-point`) зламала `Po40`.',
          feedback:
            'Спростовано: між сплесками OSPF стабільно перебуває у `FULL` і падає лише після спрацювання BFD.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx286-a1',
            label: 'Перевести BFD на `Po40` на реалістичні таймери (`bfd interval 250 min_rx 250 multiplier 3` = 750 мс або `300x3`) І увімкнути `bfd per-link` плюс пріоритет QoS CS6 для BFD, щоб черги `q-default` не глушили BFD.',
            feedback:
              'Затверджене детерміноване виправлення: зберігає субсекундне (<1 с) виявлення відмов через BFD і захищає сеанси від 150-мс мікроберстів та перекосу одного учасника port-channel.'
          },
          {
            id: 'nx286-a2',
            label: 'Повністю вимкнути BFD (`no ip ospf bfd`) на `Po40` і покластися на 40-секундний таймер OSPF Dead.',
            feedback:
              'Порушує обмеження: прибирає субсекундну конвергенцію та розтягує час реакції на майбутню відмову оптики до 40 секунд.'
          },
          {
            id: 'nx286-a3',
            label: 'Ще сильніше зменшити BFD до `15ms x 3`.',
            feedback:
              'Погіршує ситуацію: 45-мс виявлення призведе до безперервних хибних розривів BFD/OSPF за найменшого джитера CPU або буферів.'
          }
        ],
        preconditions: [
          'Перевірте підтримку `bfd per-link` на L3 port-channel на обох `N9K-DC1` і `N9K-DC2` (або використовуйте окремі L3 ECMP-лінки).',
          'Перевірте ліміти CoPP для класу `bfd` у `show policy-map interface control-plane`.'
        ],
        riskWarning:
          'Увімкнення `bfd per-link` короткочасно перезапустить сесію BFD (~1 с) при переході до посесійного режиму на кожному лінку; оновіть обидва вузли однаково.',
        preventionSummary:
          'Застосовуйте таймери BFD `250ms x 3`–`300ms x 3` замість `50ms x 3`, активуйте `bfd per-link` або маршрутизований ECMP і гарантуйте пріоритет QoS/CoPP для BFD.'
      }
    },
    pl: {
      title: 'Sąsiedztwa OSPF zrywają się co kilka minut podczas dużego ruchu East-West',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy ruch migawek pamięci masowej rośnie na `Po40` (routowany port-channel L3 między `N9K-DC1` i `N9K-DC2`), OSPF zrywa się (`BFD neighbor down`) na 3–5 sekund, mimo że interfejsy `Po40` pozostają `up/up` bez wahań łącza.',
        reportedTopology:
          '`N9K-DC1` (`Po40`, 2x10G L3 port-channel, OSPF + `bfd interval 50 min_rx 50 multiplier 3`) <== 2x10G ==> `N9K-DC2` (`Po40`).',
        initialConstraints:
          'Zachowaj podsekundową detekcję awarii (`BFD`) na `Po40`; nie usuwaj BFD ani nie rozbieraj `Po40` podczas aktywnej replikacji.'
      },
      stage2Probes: [
        {
          id: 'nx286-p1',
          label: 'Uruchom `show bfd neighbors details` i sprawdź odrzucenia kolejek `show queuing interface Po40`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): połączyły się dwie pułapki BFD nad port-channelem: agresywny timer `50ms x 3` (`150ms`) bez `bfd per-link` i bez priorytetu QoS trafia na przeciążony człon `Eth1/41` (`Tail-Drop`), gdzie 150 ms opóźnień/strat gubi 3 kolejne pakiety BFD (`Control Detection Time Expired`).'
        },
        {
          id: 'nx286-p2',
          label: 'Sprawdź obciążenie `Eth1/41-42` oraz konfigurację `bfd per-link` na `Po40`',
          analysis:
            'Potwierdza, że strumień replikacji wysycił `Eth1/41` do 9.8 Gbps (`Tail-Drop` w `q-default`), niszcząc 150-ms okno detekcji BFD.'
        },
        {
          id: 'nx286-p3',
          label: 'Sprawdź timery hello/dead w `show ip ospf interface Po40`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): timer OSPF Dead wynosi 40 s, ale BFD nadpisuje go i zrywa OSPF w 150 ms po utracie 3 pakietów BFD.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx286-h1',
          label: 'Interwał OSPF Hello (`10s`) jest zbyt wolny podczas szczytów na `Po40`.',
          feedback:
            'Obalone: OSPF jest zrywany przez BFD (`Control Detection Time Expired` przy 150 ms), a nie przez 40-sekundowy timer Dead.'
        },
        {
          id: 'nx286-h2',
          label: 'Agresywny `50ms x 3` (`150ms`) BFD na `Po40` bez `bfd per-link` i priorytetu QoS doświadcza odrzuceń na przeciążonym łączu `Eth1/41` podczas skoków ruchu, wywołując fałszywe wygaśnięcia BFD i rozłączenia OSPF.',
          feedback:
            'Dokładne dopasowanie: `Detect time: 150ms` + `Tail-Drop` na `Eth1/41` (`9.8 Gbps`) wyjaśniają cykliczne zrywanie OSPF bez fizycznych przerw łącza.'
        },
        {
          id: 'nx286-h3',
          label: 'Niezgodność typu sieci OSPF (`broadcast` vs `point-to-point`) zepsuła `Po40`.',
          feedback:
            'Obalone: między szczytami OSPF utrzymuje stan `FULL` i zrywa się wyłącznie przy wygaśnięciu BFD.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx286-a1',
            label: 'Ustaw na `Po40` produkcyjne timery BFD (`bfd interval 250 min_rx 250 multiplier 3` = 750 ms lub `300x3`) ORAZ włącz `bfd per-link` i priorytet QoS CS6 dla BFD, aby skoki w `q-default` nie głodziły pakietów BFD.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zachowuje podsekundowe (<1 s) wykrywanie awarii BFD, uodparniając sesje na 150-ms mikrowybuchy i przeciążenie jednego łącza.'
          },
          {
            id: 'nx286-a2',
            label: 'Usuń całkowicie BFD (`no ip ospf bfd`) z `Po40` i polegaj na 40-sekundowym timerze OSPF Dead.',
            feedback:
              'Narusza ograniczenie: rezygnuje z podsekundowej konwergencji i wydłuża wykrywanie awarii światłowodu do 40 sekund.'
          },
          {
            id: 'nx286-a3',
            label: 'Obniż jeszcze bardziej BFD do `15ms x 3`.',
            feedback:
              'Pogarsza awarię: detekcja 45 ms wywoła ciągłe fałszywe zrywy BFD/OSPF nawet przy minimalnym jitterze CPU lub buforów.'
          }
        ],
        preconditions: [
          'Zweryfikuj obsługę `bfd per-link` na port-channelach L3 po obu stronach `N9K-DC1` i `N9K-DC2` (lub użyj osobnych łączy L3 ECMP).',
          'Sprawdź limity CoPP dla klasy `bfd` w `show policy-map interface control-plane`.'
        ],
        riskWarning:
          'Włączenie `bfd per-link` na chwilę zresetuje sesję BFD (~1 s) przy przejściu na osobne sesje na każdym łączu; zastosuj identyczne timery na obu przełącznikach.',
        preventionSummary:
          'Stosuj timery BFD `250ms x 3`–`300ms x 3` zamiast `50ms x 3`, aktywuj `bfd per-link` lub osobne łącza ECMP i zapewniaj priorytet QoS/CoPP dla ramek BFD.'
      }
    }
  });

  // 287. Maintenance leaves N-0 redundancy
  addSim({
    id: 'nexus-sim-287',
    topicRef: 'cisco/nx5d2a-ops-vpc-maint-gir',
    en: {
      title: 'Data Center Rack Remains Vulnerable to Single-Point Failure Weeks After Routine Maintenance',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Production traffic in Rack 11 looks completely healthy today with zero user complaints, yet an operational audit flags that Rack 11 has zero hardware redundancy (`N-0`) ever since an optical replacement change two weeks ago.',
        reportedTopology:
          '`Spine-01` + `Spine-02` <-> `N9K-R11-A` + `N9K-R11-B` (`vpc domain 11`, `Po1` Peer-Link `Eth1/49-50`) -> `Po10–Po28` Servers.',
        initialConstraints:
          'Do not disrupt active Rack 11 workloads while restoring full `N+1` redundancy; verify why the standby elements never returned to service.'
      },
      stage2Probes: [
        {
          id: 'nx287-p1',
          label: 'Run `show vpc`, `show port-channel summary`, and `show interface status | include disabled` on both `N9K-R11-A` and `N9K-R11-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc brief | include Peer|keep-alive|Po1\nshow port-channel summary\nshow interface Ethernet1/49-52 status',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-R11-A# show vpc brief | include Peer|keep-alive|Po1\n' +
            'Peer status                       : peer adjacency formed ok\n' +
            'vPC keep-alive status             : peer is alive\n' +
            '1  Po1(SU)  Eth  LACP  Eth1/49(P)  Eth1/50(D)\n' +
            'N9K-R11-A# show interface Ethernet1/50-52 status\n' +
            'Eth1/50  Peer-Link-2   disabled   trunk  auto  100G  (Administratively down)\n' +
            'Eth1/52  To-Spine-02   disabled   routed auto  100G  (Administratively down)',
          analysis:
            'High-signal isolation (+2 min MTTR): Both `Eth1/50` (second peer-link member!) and `Eth1/52` (second spine uplink on `N9K-R11-A`!) were left `Administratively down` (`disabled` / `shutdown`) after the maintenance change closed! Everything passes today on single links (`Eth1/49` and `Eth1/51`), leaving the entire rack at `N-0` single-point-of-failure risk.'
        },
        {
          id: 'nx287-p2',
          label: 'Check `show running-config interface Eth1/50 Eth1/52` and verify optical DOM on both disabled ports on `Spine-02` / `N9K-R11-B`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show running-config interface Ethernet1/50, Ethernet1/52\nshow cdp neighbors | include 1/49|1/51',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'interface Ethernet1/50\n  description Peer-Link-2\n  shutdown\n' +
            'interface Ethernet1/52\n  description To-Spine-02\n  shutdown\n' +
            '! Far-end N9K-R11-B Eth1/50 and Spine-02 Eth1/11 are no-shut with clean Rx optics ready',
          analysis:
            'Confirms the far-end ports were re-enabled after optics swap while `N9K-R11-A` `Eth1/50` and `Eth1/52` were simply forgotten in `shutdown`.'
        },
        {
          id: 'nx287-p3',
          label: 'Check `show processes cpu` on `N9K-R11-A`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show processes cpu | head lines 5',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'CPU util: 4% user, 2% kernel, 94% idle',
          analysis:
            'Low-signal detour (+5 min MTTR): Control plane is idle; the hidden risk is `N-0` degraded physical/redundancy state (`Eth1/50` and `Eth1/52` left `shutdown`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx287-h1',
          label: 'The maintenance operator left `Eth1/50` (second `Po1` peer-link member) and `Eth1/52` (second spine uplink) administratively `shutdown` on `N9K-R11-A`, leaving Rack 11 running cleanly on single links with zero `N+1` redundancy (`N-0`).',
          isCorrect: true,
          feedback:
            'Exact match: `Eth1/50(D)` and `Eth1/52 disabled (Administratively down)` prove Rack 11 is one fiber/optic failure away from peer-link split or spine isolation.'
        },
        {
          id: 'nx287-h2',
          label: 'NX-OS automatically shuts down idle ECMP and LACP links to save power.',
          isCorrect: false,
          feedback:
            'Disproved: NX-OS never administratively shuts ports; `shutdown` is explicitly present in running-config.'
        },
        {
          id: 'nx287-h3',
          label: 'vPC `delay restore` is blocking `Eth1/50` and `Eth1/52`.',
          isCorrect: false,
          feedback:
            'Disproved: `delay restore` holds vPC member ports down briefly during reload, never individual admin-shut peer-link/spine ports weeks later.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx287-a1',
            label: 'Leave the ports `shutdown` because current traffic works with zero alerts.',
            isSafe: false,
            feedback:
              'Unacceptable operational risk (`N-0`): the next single optic glitch on `Eth1/49` or `Eth1/51` causes an immediate P1 rack outage.'
          },
          {
            id: 'nx287-a2',
            label: 'Verify physical optics/DOM and far-end port configs (`N9K-R11-B` `Eth1/50` and `Spine-02` `Eth1/11`), bring up `Eth1/50` (`no shutdown`) first to restore 2-member `Po1` peer-link redundancy, confirm `(P)` + zero CRC, then bring up `Eth1/52` (`no shutdown`) and verify BGP/OSPF + ECMP recovery.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores peer-link redundancy first and spine L3 redundancy second, returning Rack 11 cleanly to full `N+1` fault tolerance.'
          },
          {
            id: 'nx287-a3',
            label: 'Reload `N9K-R11-A` immediately to clear interface states.',
            isSafe: false,
            feedback:
              'Unnecessary and risky: if `shutdown` was saved in `startup-config`, reloading drops Rack 11 and still leaves `Eth1/50`/`Eth1/52` down.'
          }
        ],
        preconditions: [
          'Verify `Eth1/50` and `Eth1/52` physical optics were actually replaced/cleaned and far-end interfaces match speed, FEC, MTU, and OSPF/BGP parameters.',
          'Stage restoration inside an approved change notice so BGP ECMP reconvergence on `Eth1/52` is observed cleanly.'
        ],
        riskWarning:
          'Always verify peer-link `Eth1/50` first (`0` errors, LACP `(P)`) before unshutting `Eth1/52` so L2/vPC resilience is restored prior to L3 ECMP shift; save `copy running-config startup-config` afterward.',
        fixCommands:
          'configure terminal\n' +
          ' interface Ethernet1/50\n' +
          '  no shutdown\n' +
          'end\n' +
          '! Verify Po1 shows Eth1/49(P) Eth1/50(P) and 0 CRC, then:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/52\n' +
          '  no shutdown\n' +
          'end\n' +
          'copy running-config startup-config',
        rollbackCommands:
          'configure terminal\n' +
          ' interface Ethernet1/50\n' +
          '  shutdown\n' +
          ' interface Ethernet1/52\n' +
          '  shutdown\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-R11-A# show port-channel summary | include Po1\n' +
          '1  Po1(SU)  Eth  LACP  Eth1/49(P)  Eth1/50(P)\n' +
          'N9K-R11-A# show ip ospf neighbors | include Eth1/5\n' +
          '10.254.0.1  1  FULL/ -  00:00:34  10.254.11.1  Ethernet1/51\n' +
          '10.254.0.2  1  FULL/ -  00:00:36  10.254.11.5  Ethernet1/52',
        preventionSummary:
          'Require automated post-change `N+1` health-gate verification (comparing pre-change vs post-change up port-channel members, BGP/OSPF peers, and `admin-down` diff) before closing every maintenance ticket.'
      }
    },
    uk: {
      title: 'Стійка ЦОД залишається вразливою до єдиної точки відмови через тижні після планового обслуговування',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Робочий трафік у стійці 11 сьогодні виглядає повністю справним без скарг користувачів, але експлуатаційний аудит виявив, що після заміни оптики два тижні тому стійка працює з нульовим апаратним резервуванням (`N-0`).',
        reportedTopology:
          '`Spine-01` + `Spine-02` <-> `N9K-R11-A` + `N9K-R11-B` (`vpc domain 11`, `Po1` Peer-Link `Eth1/49-50`) -> сервери `Po10–Po28`.',
        initialConstraints:
          'Не переривайте робочі навантаження стійки 11 під час повернення резервування `N+1`; зʼясуйте, чому резервні елементи не повернулися в роботу.'
      },
      stage2Probes: [
        {
          id: 'nx287-p1',
          label: 'Виконати `show vpc`, `show port-channel summary` і `show interface status` на обох `N9K-R11-A` і `N9K-R11-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва інтерфейси `Eth1/50` (другий учасник peer-link!) та `Eth1/52` (другий аплінк до spine на `N9K-R11-A`!) залишилися в стані `Administratively down` (`shutdown`) після закриття вікна робіт! Трафік іде через одинарні лінки (`Eth1/49` і `Eth1/51`), створюючи ризик `N-0`.'
        },
        {
          id: 'nx287-p2',
          label: 'Перевірити конфігурацію `Eth1/50` і `Eth1/52` та готовність віддалених портів на `N9K-R11-B` / `Spine-02`',
          analysis:
            'Підтверджує, що віддалені порти після заміни оптики ввімкнули, а `Eth1/50` і `Eth1/52` на `N9K-R11-A` забули вивести з `shutdown`.'
        },
        {
          id: 'nx287-p3',
          label: 'Перевірити `show processes cpu` на `N9K-R11-A`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): control plane вільний; прихований ризик полягає саме у деградованому резервуванні `N-0` (`Eth1/50` і `Eth1/52` у `shutdown`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx287-h1',
          label: 'Після робіт на `N9K-R11-A` залишили адміністративно вимкненими (`shutdown`) `Eth1/50` (другий лінк `Po1` peer-link) і `Eth1/52` (другий аплінк до spine), залишивши стійку 11 без резервування `N+1` (`N-0`).',
          feedback:
            'Точний збіг: `Eth1/50(D)` та `Eth1/52 disabled (Administratively down)` доводять, що стійка 11 перебуває за один збій від ізоляції peer-link або втрати spine.'
        },
        {
          id: 'nx287-h2',
          label: 'NX-OS автоматично вимикає недовантажені лінки ECMP та LACP для економії живлення.',
          feedback:
            'Спростовано: NX-OS ніколи не переводить порти в `shutdown` самостійно; команда присутня в конфігурації.'
        },
        {
          id: 'nx287-h3',
          label: 'Таймер vPC `delay restore` утримує `Eth1/50` і `Eth1/52` вимкненими.',
          feedback:
            'Спростовано: `delay restore` діє лише секунди при завантаженні й ніколи не тримає порти тижнями в `shutdown`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx287-a1',
            label: 'Залишити порти в `shutdown`, оскільки трафік зараз працює без скарг.',
            feedback:
              'Неприпустимий ризик (`N-0`): наступний же збій оптики на `Eth1/49` або `Eth1/51` викличе миттєвий інцидент P1 для всієї стійки.'
          },
          {
            id: 'nx287-a2',
            label: 'Перевірити фізичну оптику/DOM і віддалені порти (`N9K-R11-B` `Eth1/50` та `Spine-02` `Eth1/11`), спершу підняти `Eth1/50` (`no shutdown`) для відновлення резерву peer-link `Po1`, перевірити `(P)` і `0` CRC, потім підняти `Eth1/52` і перевірити BGP/OSPF + ECMP.',
            feedback:
              'Затверджене детерміноване виправлення: послідовно відновлює спершу резервування peer-link, а потім L3-резервування до spine, повертаючи стійку до повного `N+1`.'
          },
          {
            id: 'nx287-a3',
            label: 'Негайно перезавантажити `N9K-R11-A`, щоб скинути стани інтерфейсів.',
            feedback:
              'Зайво й небезпечно: якщо `shutdown` збережено у `startup-config`, перезавантаження погіршить стан стійки й не підніме порти.'
          }
        ],
        preconditions: [
          'Переконайтеся, що фізичну оптику на `Eth1/50` і `Eth1/52` справді замінили/очистили, а віддалені параметри збігаються.',
          'Погодьте коротке вікно зміни, щоб контрольовано простежити реконвергенцію BGP/OSPF ECMP на `Eth1/52`.'
        ],
        riskWarning:
          'Завжди спершу перевіряйте peer-link `Eth1/50` (`0` помилок, LACP `(P)`) до підняття `Eth1/52`, а після завершення збережіть `copy running-config startup-config`.',
        preventionSummary:
          'Впровадьте автоматизовану перевірку `N+1` (звірка активних портів до і після робіт, сусідів BGP/OSPF та нових `admin-down`) перед закриттям кожного запиту на обслуговування.'
      }
    },
    pl: {
      title: 'Szafa w centrum danych pozostaje podatna na pojedynczy punkt awarii tygodnie po rutynowej konserwacji',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Ruch produkcyjny w Szafie 11 wygląda dziś na całkowicie zdrowy i nie ma zgłoszeń użytkowników, lecz audyt wykazał, że od wymiany optyki dwa tygodnie temu Szafa 11 ma zerową redundancję sprzętową (`N-0`).',
        reportedTopology:
          '`Spine-01` + `Spine-02` <-> `N9K-R11-A` + `N9K-R11-B` (`vpc domain 11`, `Po1` Peer-Link `Eth1/49-50`) -> serwery `Po10–Po28`.',
        initialConstraints:
          'Nie przerywaj aktywnych obciążeń w Szafie 11 podczas przywracania redundancji `N+1`; ustal, dlaczego elementy zapasowe nie wróciły do służby.'
      },
      stage2Probes: [
        {
          id: 'nx287-p1',
          label: 'Uruchom `show vpc`, `show port-channel summary` i `show interface status` na obu `N9K-R11-A` i `N9K-R11-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba porty `Eth1/50` (drugi człon peer-linku!) oraz `Eth1/52` (drugi uplink do spine na `N9K-R11-A`!) pozostały w stanie `Administratively down` (`shutdown`) po zamknięciu okna zmian! Ruch płynie pojedynczymi łączami (`Eth1/49` i `Eth1/51`), stawiając szafę w stanie `N-0`.'
        },
        {
          id: 'nx287-p2',
          label: 'Sprawdź konfigurację `Eth1/50` i `Eth1/52` oraz stan zdalnych portów na `N9K-R11-B` i `Spine-02`',
          analysis:
            'Potwierdza, że zdalne porty zostały odblokowane po wymianie optyki, natomiast na `N9K-R11-A` zapomniano wykonać `no shutdown` na `Eth1/50` i `Eth1/52`.'
        },
        {
          id: 'nx287-p3',
          label: 'Sprawdź `show processes cpu` na `N9K-R11-A`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): płaszczyzna sterowania jest odciążona; ukrytym zagrożeniem jest brak redundancji `N-0` (`Eth1/50` i `Eth1/52` w `shutdown`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx287-h1',
          label: 'Podczas prac na `N9K-R11-A` pozostawiono administracyjnie wyłączone (`shutdown`) porty `Eth1/50` (drugi człon `Po1` peer-link) i `Eth1/52` (drugi uplink spine), redukując Szafę 11 do pojedynczych ścieżek bez redundancji `N+1` (`N-0`).',
          feedback:
            'Dokładne dopasowanie: `Eth1/50(D)` oraz `Eth1/52 disabled (Administratively down)` dowodzą, że jedną awarię światłowodu dzieli szafę od izolacji.'
        },
        {
          id: 'nx287-h2',
          label: 'NX-OS automatycznie wyłącza mało obciążone łącza ECMP i LACP dla oszczędności energii.',
          feedback:
            'Obalone: NX-OS nigdy nie wyłącza portów administracyjnie; wpis `shutdown` widnieje w konfiguracji.'
        },
        {
          id: 'nx287-h3',
          label: 'Timer vPC `delay restore` blokuje `Eth1/50` i `Eth1/52`.',
          feedback:
            'Obalone: `delay restore` działa jedynie przez kilkadziesiąt sekund po restarcie, nigdy tygodniami jako `shutdown`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx287-a1',
            label: 'Zostaw porty w `shutdown`, skoro bieżący ruch działa bez alarmów.',
            feedback:
              'Niedopuszczalne ryzyko (`N-0`): pierwsza usterka optyki na `Eth1/49` lub `Eth1/51` wywoła natychmiastową awarię P1 całej szafy.'
          },
          {
            id: 'nx287-a2',
            label: 'Zweryfikuj optykę/DOM i zdalne porty (`N9K-R11-B` `Eth1/50` oraz `Spine-02` `Eth1/11`), najpierw podnieś `Eth1/50` (`no shutdown`), potwierdź `(P)` i `0` CRC na `Po1`, a następnie podnieś `Eth1/52` i potwierdź zbieżność BGP/OSPF ECMP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: najpierw przywraca redundancję peer-linku, a następnie redundancję L3 do spine, zwracając Szafie 11 pełne `N+1`.'
          },
          {
            id: 'nx287-a3',
            label: 'Zrestartuj natychmiast `N9K-R11-A`, aby odświeżyć stany interfejsów.',
            feedback:
              'Zbędne i ryzykowne: jeśli `shutdown` zapisano w `startup-config`, restart wywoła przerwę i nie podniesie portów.'
          }
        ],
        preconditions: [
          'Potwierdź, że fizyczna optyka na `Eth1/50` i `Eth1/52` została poprawnie zainstalowana i oczyszczona, a konfiguracja zdalna jest spójna.',
          'Zarejestruj krótkie okno zmiany na kontrolę rekonwergencji ECMP po podniesieniu `Eth1/52`.'
        ],
        riskWarning:
          'Zawsze najpierw przywróć i zweryfikuj `Eth1/50` w peer-linku (`0` błędów, LACP `(P)`) przed odblokowaniem `Eth1/52`, a na końcu wykonaj `copy running-config startup-config`.',
        preventionSummary:
          'Wymagaj automatycznej bramki kontrolnej `N+1` po każdej zmianie (porównanie aktywnych członków port-channelu, sąsiadów BGP/OSPF i portów `admin-down`) przed zamknięciem zgłoszenia.'
      }
    }
  });

  // 288. ISSU aborted due to non-ISSU feature / missing BGP GR
  addSim({
    id: 'nexus-sim-288',
    topicRef: 'cisco/nx5d2a-ops-issu-eligibility',
    en: {
      title: 'Hitless NX-OS Upgrade Pre-Check Aborts Before Reloading Any Line Cards or Supervisors',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'During an approved change window to upgrade `N9K-C93180YC-FX` (`N9K-TOR-07`) from NX-OS `10.2(5)M` to `10.3(4a)M` non-disruptively (ISSU), `install all nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive` aborted cleanly during pre-verification without reloading the switch.',
        reportedTopology:
          '`N9K-TOR-07` (`N9K-C93180YC-FX`, standalone ISSU candidate with `vPC`, `OSPF`, `BGP`, `BFD`) -> Spine/Servers.',
        initialConstraints:
          'Do not force a blind disruptive reload (`install all` without `non-interruptive`) before understanding why ISSU failed eligibility and whether prerequisites can be satisfied.'
      },
      stage2Probes: [
        {
          id: 'nx288-p1',
          label: 'Run `show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive` to read exact ISSU abort reason',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-TOR-07# show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive\n' +
            'Verifying image bootflash:/nxos64-cs.10.3.4a.M.bin for boot variable "nxos".\n' +
            'Compatibility check is done:\n' +
            'Module  bootable  Impact         Install-type  Reason\n' +
            '------  --------  -------------  ------------  ------\n' +
            '1       yes       disruptive     reset         Non-disruptive upgrade not supported: BFD enabled, BGP Graceful-Restart disabled, OSPF Graceful-Restart disabled\n' +
            'Pre-upgrade check failed. Return code 0x40930062.',
          analysis:
            'High-signal isolation (+2 min MTTR): `show install all impact` shows `Impact: disruptive` (`0x40930062`) because BFD is active (which blocks non-disruptive ISSU on this NX-OS ToR platform/feature matrix) AND BGP/OSPF Graceful Restart are not enabled!'
        },
        {
          id: 'nx288-p2',
          label: 'Check running routing/BFD config and Cisco NX-OS ISSU release notes / `show incompatibility-all nxos`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show incompatibility-all nxos bootflash:nxos64-cs.10.3.4a.M.bin\nshow running-config | include graceful-restart|feature bfd',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'feature bfd\n' +
            '! BGP graceful-restart NOT configured; OSPF graceful-restart NOT configured\n' +
            'Incompatibility check: feature bfd blocks non-disruptive ISSU on N9K-C93180YC-FX',
          analysis:
            'Confirms two options exist depending on architecture: either keep BFD and execute a standard disruptive vPC-staggered upgrade (`GIR` drain -> `install all`), or evaluate whether disabling BFD (if acceptable) + enabling BGP/OSPF GR meets the target release ISSU support matrix.'
        },
        {
          id: 'nx288-p3',
          label: 'Verify SHA512 checksum and free space in `bootflash:`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum\ndir bootflash: | include free',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Checksum: verified OK; 8.4 GB free',
          analysis:
            'Low-signal detour (+5 min MTTR): Image integrity and storage space are valid; the abort is purely ISSU feature/GR eligibility (`0x40930062`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx288-h1',
          label: 'Bootflash image `nxos64-cs.10.3.4a.M.bin` is corrupt and failed signature verification.',
          isCorrect: false,
          feedback:
            'Disproved: `show install all impact` explicitly states `Verifying image ... Compatibility check is done` and fails on BFD/Graceful-Restart ISSU eligibility (`0x40930062`).'
        },
        {
          id: 'nx288-h2',
          label: 'Non-disruptive ISSU (`non-interruptive`) aborted because `feature bfd` is active and BGP/OSPF Graceful-Restart are disabled, violating ISSU eligibility checks.',
          isCorrect: true,
          feedback:
            'Exact match: `Impact: disruptive`, `Non-disruptive upgrade not supported: BFD enabled, BGP Graceful-Restart disabled` directly explains the pre-check abort.'
        },
        {
          id: 'nx288-h3',
          label: 'Nexus 93180YC-FX requires two physical supervisors to perform any `install all` upgrade.',
          isCorrect: false,
          feedback:
            'Disproved: Nexus 9300 fixed switches support single-switch enhanced ISSU (`non-interruptive` fast-reload) only when no ISSU-blocking features like BFD are active and GR is configured; otherwise they perform a standard disruptive upgrade.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx288-a1',
            label: 'Bypass pre-checks by forcing `install all` without `non-interruptive` immediately while `N9K-TOR-07` still carries active vPC/BGP traffic.',
            isSafe: false,
            feedback:
              'Unsafe: running a disruptive reload without first draining vPC/BGP via GIR or peer-isolation verification drops live flows unnecessarily.'
          },
          {
            id: 'nx288-a2',
            label: 'Downgrade the target image to an older unpatched NX-OS 9.x version.',
            isSafe: false,
            feedback:
              'Violates upgrade objective and re-introduces known defects/CVEs.'
          },
          {
            id: 'nx288-a3',
            label: 'Since `feature bfd` is required in production (or ISSU matrix requires GR), pivot cleanly to a controlled vPC-staggered disruptive upgrade: confirm vPC peer `N9K-TOR-08` is healthy, enable BGP/OSPF Graceful Restart, gracefully isolate `N9K-TOR-07` via GIR (`system mode maintenance`) so traffic drains to `N9K-TOR-08`, run `install all nxos bootflash:nxos64-cs.10.3.4a.M.bin`, exit GIR, and repeat on peer.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: respects the NX-OS ISSU compatibility matrix, avoids unsupported hitless claims, and achieves minimal-impact rolling upgrade across the vPC pair via GIR traffic draining.'
          }
        ],
        preconditions: [
          'Verify `N9K-TOR-08` (vPC peer) is healthy (`peer adjacency formed ok`, zero orphan single-homed critical ports) before draining `N9K-TOR-07`.',
          'Take a `checkpoint` and off-box configuration backup before starting `system mode maintenance` and `install all`.'
        ],
        riskWarning:
          'Never run `install all` in a disruptive state without first draining traffic to the healthy vPC peer (`system mode maintenance`); any single-attached orphan hosts on `N9K-TOR-07` will lose connectivity during reload.',
        fixCommands:
          '! Step 1: Verify peer N9K-TOR-08 is healthy and save checkpoint\n' +
          'checkpoint PRE_UPGRADE_10_3_4A\n' +
          'copy running-config startup-config\n' +
          '! Step 2: Drain traffic cleanly via GIR before disruptive install all\n' +
          'configure terminal\n' +
          ' system mode maintenance\n' +
          'end\n' +
          'install all nxos bootflash:nxos64-cs.10.3.4a.M.bin',
        rollbackCommands:
          '! If upgrade aborts pre-reload, exit GIR cleanly:\n' +
          'configure terminal\n' +
          ' no system mode maintenance\n' +
          'end\n' +
          '! Post-reload if rollback is needed: install all nxos bootflash:nxos64-cs.10.2.5.M.bin',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-TOR-07# show version | include NXOS: version\n' +
          '  NXOS: version 10.3(4a)M\n' +
          'N9K-TOR-07# show vpc brief | include Peer|Consistency\n' +
          'Peer status                       : peer adjacency formed ok\n' +
          'Configuration consistency status  : success',
        preventionSummary:
          'Always run `show install all impact ... non-interruptive` and `show incompatibility-all` days before the change window so GIR-draining vs ISSU eligibility is known during planning.'
      }
    },
    uk: {
      title: 'Попередня перевірка безшовного оновлення NX-OS переривається ще до перезавантаження лінійних карт або супервізорів',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Під час погодженого вікна змін для безперервного оновлення (ISSU) `N9K-TOR-07` (`N9K-C93180YC-FX`) з NX-OS `10.2(5)M` до `10.3(4a)M` команда `install all nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive` коректно зупинилася на етапі перевірки сумісності без перезавантаження.',
        reportedTopology:
          '`N9K-TOR-07` (`N9K-C93180YC-FX`, кандидат на ISSU з `vPC`, `OSPF`, `BGP`, `BFD`) -> Spine/Сервери.',
        initialConstraints:
          'Не запускайте наосліп примусове переривне перезавантаження (`install all` без `non-interruptive`) до зʼясування причин відмови ISSU.'
      },
      stage2Probes: [
        {
          id: 'nx288-p1',
          label: 'Виконати `show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive` для точної причини',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `show install all impact` видає `Impact: disruptive` (`0x40930062`), оскільки увімкнений BFD (що блокує non-disruptive ISSU на цій платформі) І не налаштований Graceful Restart для BGP та OSPF!'
        },
        {
          id: 'nx288-p2',
          label: 'Перевірити `show incompatibility-all nxos` та наявність BFD / Graceful-Restart у конфігурації',
          analysis:
            'Підтверджує, що `feature bfd` несумісна з `non-interruptive` ISSU на `N9K-C93180YC-FX`, тому слід обрати кероване поетапне оновлення пари vPC через GIR.'
        },
        {
          id: 'nx288-p3',
          label: 'Перевірити контрольну суму SHA512 та вільне місце на `bootflash:`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): образ і вільне місце в порядку; зупинка викликана саме вимогами сумісності ISSU (`0x40930062`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx288-h1',
          label: 'Образ `nxos64-cs.10.3.4a.M.bin` на `bootflash:` пошкоджений і не пройшов перевірку підпису.',
          feedback:
            'Спростовано: `show install all impact` успішно перевірив образ і відхилив ISSU через BFD і вимкнений Graceful Restart (`0x40930062`).'
        },
        {
          id: 'nx288-h2',
          label: 'Безперервне оновлення ISSU (`non-interruptive`) перервалося через активний `feature bfd` і вимкнений BGP/OSPF Graceful-Restart, що суперечить матриці сумісності ISSU.',
          feedback:
            'Точний збіг: `Impact: disruptive` і перелік блокуючих факторів (`BFD enabled, BGP Graceful-Restart disabled`) пояснюють зупинку.'
        },
        {
          id: 'nx288-h3',
          label: 'Nexus 93180YC-FX вимагає два фізичні супервізори для будь-якої команди `install all`.',
          feedback:
            'Спростовано: фіксовані комутатори Nexus 9300 виконують `install all` (переривний завжди, а `non-interruptive` — лише без блокуючих функцій на кшталт BFD і з GR).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx288-a1',
            label: 'Обійти перевірку, запустивши звичайний `install all` без `non-interruptive`, поки `N9K-TOR-07` ще пропускає активний трафік vPC/BGP.',
            feedback:
              'Небезпечно: перезавантаження без попереднього відведення трафіку через GIR скине активні потоки.'
          },
          {
            id: 'nx288-a2',
            label: 'Зробити відкат на стару непатчену гілку NX-OS 9.x.',
            feedback:
              'Порушує мету оновлення та повертає відомі вразливості.'
          },
          {
            id: 'nx288-a3',
            label: 'Оскільки `feature bfd` потрібен у продакшені, безпечно перейти до поетапного оновлення пари vPC: переконатися у справності сусіда `N9K-TOR-08`, увімкнути BGP/OSPF GR, відвести трафік з `N9K-TOR-07` через GIR (`system mode maintenance`), виконати `install all`, вийти з GIR і повторити на другому вузлі.',
            feedback:
              'Затверджене детерміноване виправлення: дотримується матриці сумісності NX-OS і мінімізує вплив завдяки плавному відведенню трафіку через GIR на сусіда vPC.'
          }
        ],
        preconditions: [
          'Переконайтеся, що сусід `N9K-TOR-08` повністю справний (`peer adjacency formed ok`) і немає критичних одиночних orphan-портів на `N9K-TOR-07`.',
          'Створіть `checkpoint` і зовнішню резервну копію конфігурації перед `system mode maintenance` та `install all`.'
        ],
        riskWarning:
          'Ніколи не запускайте переривний `install all` без попереднього відведення трафіку через `system mode maintenance`; одиночні orphan-хости на `N9K-TOR-07` матимуть простій на час перезавантаження.',
        preventionSummary:
          'Завжди запускайте `show install all impact ... non-interruptive` і `show incompatibility-all` за кілька днів до вікна робіт, щоб планувати GIR заздалегідь.'
      }
    },
    pl: {
      title: 'Wstępna kontrola bezprzerwowej aktualizacji NX-OS przerywa się przed restartem kart lub supervisorów',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Podczas zatwierdzonego okna zmian na bezprzerwową aktualizację (ISSU) `N9K-TOR-07` (`N9K-C93180YC-FX`) z NX-OS `10.2(5)M` do `10.3(4a)M` polecenie `install all nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive` przerwało się czysto na etapie weryfikacji bez restartu.',
        reportedTopology:
          '`N9K-TOR-07` (`N9K-C93180YC-FX`, kandydat do ISSU z `vPC`, `OSPF`, `BGP`, `BFD`) -> Spine/Serwery.',
        initialConstraints:
          'Nie wymuszaj w ciemno restartu przerywnego (`install all` bez `non-interruptive`) przed ustaleniem przyczyn odrzucenia ISSU.'
      },
      stage2Probes: [
        {
          id: 'nx288-p1',
          label: 'Uruchom `show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin non-interruptive`, aby poznać dokładny powód',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `show install all impact` zwraca `Impact: disruptive` (`0x40930062`), ponieważ aktywne jest BFD (blokujące non-disruptive ISSU na tej platformie) ORAZ nie włączono BGP/OSPF Graceful Restart!'
        },
        {
          id: 'nx288-p2',
          label: 'Sprawdź `show incompatibility-all nxos` oraz konfigurację BFD i Graceful-Restart',
          analysis:
            'Potwierdza, że `feature bfd` blokuje `non-interruptive` ISSU na `N9K-C93180YC-FX`, więc właściwą ścieżką jest etapowa aktualizacja pary vPC przez GIR.'
        },
        {
          id: 'nx288-p3',
          label: 'Sprawdź sumę SHA512 i wolne miejsce w `bootflash:`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): obraz i miejsce są poprawne; przerwanie wynika wyłącznie z niespełnienia wymogów ISSU (`0x40930062`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx288-h1',
          label: 'Obraz `nxos64-cs.10.3.4a.M.bin` w `bootflash:` jest uszkodzony i nie przeszedł weryfikacji podpisu.',
          feedback:
            'Obalone: `show install all impact` poprawnie zweryfikował obraz i odrzucił ISSU przez aktywne BFD oraz brak Graceful Restart (`0x40930062`).'
        },
        {
          id: 'nx288-h2',
          label: 'Bezprzerwowe ISSU (`non-interruptive`) zostało przerwane, ponieważ włączone jest `feature bfd`, a BGP/OSPF Graceful-Restart są wyłączone, co narusza wymagania ISSU.',
          feedback:
            'Dokładne dopasowanie: `Impact: disruptive` oraz powód `BFD enabled, BGP Graceful-Restart disabled` wyjaśniają przerwanie kontroli.'
        },
        {
          id: 'nx288-h3',
          label: 'Nexus 93180YC-FX wymaga dwóch fizycznych supervisorów do każdego polecenia `install all`.',
          feedback:
            'Obalone: przełączniki stałe Nexus 9300 wykonują `install all` normalnie, a `non-interruptive` działa tylko przy braku funkcji blokujących jak BFD oraz przy włączonym GR.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx288-a1',
            label: 'Omiń kontrolę, uruchamiając zwykłe `install all` bez `non-interruptive`, gdy `N9K-TOR-07` wciąż przenosi aktywny ruch vPC/BGP.',
            feedback:
              'Niebezpieczne: restart bez wcześniejszego odprowadzenia ruchu przez GIR zerwie aktywne przepływy.'
          },
          {
            id: 'nx288-a2',
            label: 'Wykonaj downgrade do starszej, niełatanej gałęzi NX-OS 9.x.',
            feedback:
              'Narusza cel aktualizacji i przywraca znane luki bezpieczeństwa.'
          },
          {
            id: 'nx288-a3',
            label: 'Ponieważ `feature bfd` jest wymagane produkcyjnie, przejdź do kontrolowanej aktualizacji kroczącej vPC: potwierdź sprawność partnera `N9K-TOR-08`, włącz BGP/OSPF GR, odprowadź ruch z `N9K-TOR-07` przez GIR (`system mode maintenance`), wykonaj `install all`, wyjdź z GIR i powtórz na partnerze.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: respektuje macierz zgodności NX-OS i minimalizuje wpływ dzięki płynnemu odprowadzeniu ruchu przez GIR na partnera vPC.'
          }
        ],
        preconditions: [
          'Zweryfikuj pełne zdrowie partnera `N9K-TOR-08` (`peer adjacency formed ok`) oraz brak krytycznych pojedynczych portów orphan na `N9K-TOR-07`.',
          'Wykonaj `checkpoint` oraz kopię zapasową poza urządzeniem przed `system mode maintenance` i `install all`.'
        ],
        riskWarning:
          'Nigdy nie uruchamiaj przerywnego `install all` bez wcześniejszego odprowadzenia ruchu przez `system mode maintenance`; pojedyncze hosty orphan na `N9K-TOR-07` stracą łączność na czas restartu.',
        preventionSummary:
          'Zawsze uruchamiaj `show install all impact ... non-interruptive` oraz `show incompatibility-all` na etapie planowania prac przed oknem zmian.'
      }
    }
  });

  // 289. Management mgmt0 outage without data-plane impact (prove data plane healthy!)
  addSim({
    id: 'nexus-sim-289',
    topicRef: 'cisco/nx5d2a-nxos-mgmt0-vrf-oob',
    en: {
      title: 'NOC Loses SSH, SNMP, and Syslog Visibility to Leaf Pair While Production Apps Report Normal Traffic',
      severity: 'P2 - High',
      stage1: {
        ticketSummary:
          'Monitoring alerts that `N9K-LEAF-03` (`10.255.10.31`) stopped responding to SSH, SNMP polling, and TACACS+ 15 minutes ago, triggering an automatic P1 escalation. However, zero application owners report packet loss.',
        reportedTopology:
          'OOB `SW-OOB-01` -> `N9K-LEAF-03` (`mgmt0 10.255.10.31/24` in `vrf management`); Data Plane: `Spine-01/02` <-> `N9K-LEAF-03/04` (`default` VRF) <-> Production Servers.',
        initialConstraints:
          'CRITICAL: Prove whether the production data plane (`default` VRF, BGP/OSPF, vPC) is healthy via console/in-band BEFORE touching any data-plane interfaces or reloading `N9K-LEAF-03`!'
      },
      stage2Probes: [
        {
          id: 'nx289-p1',
          label: 'Inspect `show interface mgmt0`, `show ip route vrf management`, and `show vrf` via serial/IPMI console or in-band peer jump',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show interface mgmt0\nshow ip route vrf management\nshow running-config vrf management',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-03# show interface mgmt0\n' +
            'mgmt0 is up, line protocol is up\n' +
            '  Internet Address is 10.255.10.31/24\n' +
            'N9K-LEAF-03# show ip route vrf management\n' +
            '10.255.10.0/24, ubest/mbest: 1/0, attached, direct\n' +
            '! Note: 0.0.0.0/0 static default route in vrf management is MISSING!\n' +
            'N9K-LEAF-03# show vpc brief | include Peer|keep-alive\n' +
            'Peer status                       : peer adjacency formed ok\n' +
            'vPC keep-alive status             : peer is alive  ! (if routed/inband or same-subnet 10.255.10.x)',
          analysis:
            'High-signal isolation (+2 min MTTR): `vrf context management` lost its `ip route 0.0.0.0/0 10.255.10.1` static default route (deleted during an OOB cleanup script)! Because `mgmt0` shares subnet `10.255.10.0/24` with peer `10.255.10.32`, same-subnet peer-keepalive stayed up, while off-subnet NOC SSH/SNMP/TACACS (`10.250.5.0/24`) lost its return route in `vrf management`!'
        },
        {
          id: 'nx289-p2',
          label: 'Verify production data-plane health (`show ip bgp summary`, `show vpc`, `show interface Po10-30`) to prove zero customer impact',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show ip bgp summary\nshow vpc brief\nshow interface Ethernet1/49-50 counters errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-03# show ip bgp summary\n' +
            '10.254.0.1  4  65100  Estab  42d11h  310\n' +
            '10.254.0.2  4  65100  Estab  42d11h  310\n' +
            'N9K-LEAF-03# show vpc brief\n' +
            'Peer status : peer adjacency formed ok, Consistency : success, Po10-30: up',
          analysis:
            'Definitively proves the production data plane (`default` VRF, BGP, and vPC) has 42 days of uninterrupted uptime and zero errors; the outage is isolated 100% to `vrf management` OOB routing.'
        },
        {
          id: 'nx289-p3',
          label: 'Run `show spanning-tree summary` in `default` VRF',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show spanning-tree summary',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Switch is in rapid-pvst mode; all vPC VLANs stable',
          analysis:
            'Low-signal detour (+5 min MTTR): Data-plane STP is healthy; inspect `vrf management` routing for the NOC OOB outage.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx289-h1',
          label: '`N9K-LEAF-03` supervisor hung and stopped forwarding all data-plane packets.',
          isCorrect: false,
          feedback:
            'Disproved: BGP has been `Estab` for 42 days, vPC is healthy, and console access responds normally.'
        },
        {
          id: 'nx289-h2',
          label: 'TACACS+ daemon crashed globally on NX-OS.',
          isCorrect: false,
          feedback:
            'Disproved: SNMP and SSH fail before authentication because `vrf management` lacks `ip route 0.0.0.0/0` to reach the NOC subnet.'
        },
        {
          id: 'nx289-h3',
          label: '`vrf context management` is missing its `ip route 0.0.0.0/0 10.255.10.1` default route, isolating `mgmt0` from off-subnet NOC SSH/SNMP/TACACS tools while the production `default` VRF data plane remains 100% healthy.',
          isCorrect: true,
          feedback:
            'Exact match: `show ip route vrf management` shows only directly attached `10.255.10.0/24` with zero `0.0.0.0/0` route, while `default` VRF BGP/vPC are completely healthy.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx289-a1',
            label: 'Restore `ip route 0.0.0.0/0 10.255.10.1` strictly inside `vrf context management` (NOT global `default` VRF!), confirm SNMP/SSH/TACACS connectivity to NOC recovers, and leave all healthy data-plane interfaces untouched.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores OOB management return routing inside `vrf context management` with zero impact to the healthy production data plane.'
          },
          {
            id: 'nx289-a2',
            label: 'Reload `N9K-LEAF-03` because SSH/SNMP stopped responding to monitoring.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: reloading a healthy production switch causes an unnecessary data-plane blip and fails to fix a missing route if saved in startup-config.'
          },
          {
            id: 'nx289-a3',
            label: 'Move `mgmt0` into the `default` VRF (`no vrf member management`) so it uses spine data-plane routes.',
            isSafe: false,
            feedback:
              'Breaks OOB isolation: mixes out-of-band management into the production routing table and breaks `vrf management` peer-keepalive / security boundaries.'
          }
        ],
        preconditions: [
          'Verify `10.255.10.1` is the valid OOB gateway (`ping 10.255.10.1 vrf management`) before adding the static route.',
          'Confirm you are inside `vrf context management` before typing `ip route 0.0.0.0/0 ...` so you never inject a static default into the production `default` VRF!'
        ],
        riskWarning:
          'CRITICAL SAFETY CHECK: Entering `ip route 0.0.0.0/0 10.255.10.1` at global config root instead of inside `vrf context management` would hijack production `default` VRF traffic! Verify prompt shows `(config-vrf)#`.',
        fixCommands:
          'configure terminal\n' +
          ' vrf context management\n' +
          '  ip route 0.0.0.0/0 10.255.10.1\n' +
          'end\n' +
          'copy running-config startup-config',
        rollbackCommands:
          'configure terminal\n' +
          ' vrf context management\n' +
          '  no ip route 0.0.0.0/0 10.255.10.1\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-03# show ip route vrf management\n' +
          '0.0.0.0/0, ubest/mbest: 1/0, via 10.255.10.1, [1/0], 00:00:08, static\n' +
          'N9K-LEAF-03# ping 10.250.5.10 vrf management\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss',
        preventionSummary:
          'Configure secondary in-band management loopbacks (or dedicated console servers) for emergency triage, protect `vrf context management` routes in golden-config drift checks, and always prove data-plane health before any reload.'
      }
    },
    uk: {
      title: 'NOC втратив доступ по SSH, SNMP і Syslog до пари leaf, але продакшн-застосунки працюють без збоїв',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Моніторинг повідомив, що `N9K-LEAF-03` (`10.255.10.31`) перестав відповідати на SSH, SNMP і TACACS+ 15 хвилин тому, викликавши ескалацію. Проте жоден власник застосунку не фіксує втрат пакетів.',
        reportedTopology:
          'OOB `SW-OOB-01` -> `N9K-LEAF-03` (`mgmt0 10.255.10.31/24` у `vrf management`); Data Plane: `Spine-01/02` <-> `N9K-LEAF-03/04` (`default` VRF) <-> Сервери.',
        initialConstraints:
          'КРИТИЧНО: Спершу доведіть через консоль чи in-band, що продакшн data plane (`default` VRF, BGP/OSPF, vPC) повністю справний, ПЕРШ ніж чіпати порти даних чи перезавантажувати `N9K-LEAF-03`!'
      },
      stage2Probes: [
        {
          id: 'nx289-p1',
          label: 'Перевірити `show interface mgmt0`, `show ip route vrf management` і `show running-config vrf management` через консоль',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `vrf context management` втратив статичний маршрут за замовчуванням `ip route 0.0.0.0/0 10.255.10.1`! Оскільки `mgmt0` ділить підмережу `10.255.10.0/24` із сусідом, peer-keepalive у межах підмережі працює, але підмережа NOC (`10.250.5.0/24`) втратила зворотний маршрут у `vrf management`!'
        },
        {
          id: 'nx289-p2',
          label: 'Перевірити стан робочого data plane (`show ip bgp summary`, `show vpc brief`, помилки аплінків)',
          analysis:
            'Чітко доводить, що продакшн data plane (`default` VRF, BGP і vPC) має 42 дні безперервної роботи й нуль помилок; збій ізольований суто у маршрутизації OOB `vrf management`.'
        },
        {
          id: 'nx289-p3',
          label: 'Виконати `show spanning-tree summary` у `default` VRF',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): STP у data plane справний; шукайте проблему у маршрутизації `vrf management` для OOB NOC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx289-h1',
          label: 'Супервізор `N9K-LEAF-03` завис і припинив передачу всього трафіку data plane.',
          feedback:
            'Спростовано: BGP стабільний уже 42 дні, vPC працює бездоганно, а консоль відповідає миттєво.'
        },
        {
          id: 'nx289-h2',
          label: 'Демон TACACS+ глобально впав у NX-OS.',
          feedback:
            'Спростовано: SNMP і SSH не доходять ще до етапу автентифікації через відсутність `0.0.0.0/0` у `vrf management` до підмережі NOC.'
        },
        {
          id: 'nx289-h3',
          label: 'У `vrf context management` видалено маршрут за замовчуванням `ip route 0.0.0.0/0 10.255.10.1`, що ізолювало `mgmt0` від позапідмережних інструментів NOC, поки data plane `default` VRF на 100% справний.',
          feedback:
            'Точний збіг: `show ip route vrf management` показує лише пряму підмережу `10.255.10.0/24` без `0.0.0.0/0` за повністю справних BGP і vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx289-a1',
            label: 'Відновити `ip route 0.0.0.0/0 10.255.10.1` строго всередині `vrf context management` (НЕ у глобальному `default` VRF!), перевірити відновлення SNMP/SSH/TACACS та не чіпати робочі інтерфейси data plane.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює маршрутизацію OOB у `vrf context management` без жодного впливу на робочий data plane.'
          },
          {
            id: 'nx289-a2',
            label: 'Перезавантажити `N9K-LEAF-03`, оскільки SSH/SNMP перестали відповідати моніторингу.',
            feedback:
              'Катастрофічна помилка: перезавантаження справного робочого комутатора викличе зайвий збій трафіку і не поверне відсутній маршрут.'
          },
          {
            id: 'nx289-a3',
            label: 'Перенести `mgmt0` у `default` VRF (`no vrf member management`).',
            feedback:
              'Порушує ізоляцію OOB: змішує мережу керування з продакшн-таблицею маршрутів і ламає межі `vrf management`.'
          }
        ],
        preconditions: [
          'Перевірте доступність шлюзу OOB `10.255.10.1` (`ping 10.255.10.1 vrf management`) перед додаванням маршруту.',
          'Переконайтеся, що консоль перебуває у режимі `(config-vrf)#` всередині `vrf context management`, щоб не записати `0.0.0.0/0` у робочий `default` VRF!'
        ],
        riskWarning:
          'КРИТИЧНЕ ПОПЕРЕДЖЕННЯ: введення `ip route 0.0.0.0/0 10.255.10.1` у глобальному режимі замість `vrf context management` перехопить продакшн-трафік у `default` VRF! Обовʼязково перевірте `(config-vrf)#`.',
        preventionSummary:
          'Тримайте захист маршрутів `vrf context management` в аудитах конфігурації, налаштуйте резервний in-band/консольний доступ і завжди доводьте здоровʼя data plane перед будь-яким перезавантаженням.'
      }
    },
    pl: {
      title: 'NOC traci widoczność SSH, SNMP i Syslog do pary leaf, lecz aplikacje produkcyjne działają bez zakłóceń',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Monitoring zgłosił, że `N9K-LEAF-03` (`10.255.10.31`) przestał odpowiadać na SSH, SNMP i TACACS+ 15 minut temu, wywołując eskalację. Jednak żaden zespół aplikacyjny nie zgłasza utraty pakietów.',
        reportedTopology:
          'OOB `SW-OOB-01` -> `N9K-LEAF-03` (`mgmt0 10.255.10.31/24` w `vrf management`); Data Plane: `Spine-01/02` <-> `N9K-LEAF-03/04` (`default` VRF) <-> Serwery.',
        initialConstraints:
          'KRYTYCZNE: Najpierw udowodnij przez konsolę lub in-band, że produkcyjna płaszczyzna danych (`default` VRF, BGP/OSPF, vPC) jest zdrowa, ZANIM dotkniesz interfejsów danych lub zrestartujesz `N9K-LEAF-03`!'
      },
      stage2Probes: [
        {
          id: 'nx289-p1',
          label: 'Sprawdź `show interface mgmt0`, `show ip route vrf management` i `show running-config vrf management` przez konsolę',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `vrf context management` utracił statyczną trasę domyślną `ip route 0.0.0.0/0 10.255.10.1`! Ponieważ `mgmt0` dzieli podsieć `10.255.10.0/24` z partnerem, peer-keepalive w tej samej podsieci działał, lecz narzędzia NOC w `10.250.5.0/24` straciły trasę powrotną w `vrf management`!'
        },
        {
          id: 'nx289-p2',
          label: 'Zweryfikuj zdrowie płaszczyzny danych (`show ip bgp summary`, `show vpc brief`, liczniki błędów uplinków)',
          analysis:
            'Jednoznacznie dowodzi, że płaszczyzna danych (`default` VRF, BGP, vPC) działa nieprzerwanie od 42 dni bez błędów; awaria dotyczy wyłącznie routingu OOB `vrf management`.'
        },
        {
          id: 'nx289-p3',
          label: 'Uruchom `show spanning-tree summary` w `default` VRF',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): STP w płaszczyźnie danych jest zdrowe; sprawdź routing `vrf management` dla połączeń OOB.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx289-h1',
          label: 'Supervisor `N9K-LEAF-03` zawiesił się i przestał przekazywać cały ruch płaszczyzny danych.',
          feedback:
            'Obalone: BGP utrzymuje `Estab` od 42 dni, vPC działa poprawnie, a konsola odpowiada normalnie.'
        },
        {
          id: 'nx289-h2',
          label: 'Usługa TACACS+ uległa globalnej awarii w NX-OS.',
          feedback:
            'Obalone: SNMP i SSH zawodzą przed etapem uwierzytelniania z powodu braku `0.0.0.0/0` w `vrf management`.'
        },
        {
          id: 'nx289-h3',
          label: 'W `vrf context management` brakuje trasy domyślnej `ip route 0.0.0.0/0 10.255.10.1`, co izoluje `mgmt0` od narzędzi SSH/SNMP/TACACS poza podsiecią, podczas gdy produkcyjna płaszczyzna danych `default` VRF jest w 100% zdrowa.',
          feedback:
            'Dokładne dopasowanie: `show ip route vrf management` pokazuje tylko lokalną podsieć `10.255.10.0/24` bez `0.0.0.0/0`, przy całkowicie sprawnym BGP i vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx289-a1',
            label: 'Przywróć `ip route 0.0.0.0/0 10.255.10.1` wyłącznie wewnątrz `vrf context management` (NIE w globalnym `default` VRF!), potwierdź powrót SNMP/SSH/TACACS i nie ruszaj interfejsów płaszczyzny danych.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca routing OOB w `vrf context management` bez żadnego wpływu na zdrową produkcyjną płaszczyznę danych.'
          },
          {
            id: 'nx289-a2',
            label: 'Zrestartuj `N9K-LEAF-03`, ponieważ SSH/SNMP przestały odpowiadać monitoringowi.',
            feedback:
              'Katastrofalny błąd: restart zdrowego przełącznika produkcyjnego wywoła zbędną przerwę ruchu i nie naprawi brakującej trasy.'
          },
          {
            id: 'nx289-a3',
            label: 'Przenieś `mgmt0` do VRF `default` (`no vrf member management`).',
            feedback:
              'Łamie izolację OOB: miesza ruch zarządzania z produkcyjną tablicą routingu i psuje granice `vrf management`.'
          }
        ],
        preconditions: [
          'Zweryfikuj osiągalność bramy OOB `10.255.10.1` (`ping 10.255.10.1 vrf management`) przed dodaniem trasy.',
          'Upewnij się, że sesja znajduje się w trybie `(config-vrf)#` wewnątrz `vrf context management`, aby nie wprowadzić `0.0.0.0/0` do produkcyjnego VRF `default`!'
        ],
        riskWarning:
          'KRYTYCZNA KONTROLA: wpisanie `ip route 0.0.0.0/0 10.255.10.1` w głównym trybie konfiguracyjnym zamiast `vrf context management` przejmie produkcyjny ruch VRF `default`! Sprawdź prompt `(config-vrf)#`.',
        preventionSummary:
          'Obejmij trasy `vrf context management` kontrolą dryfu konfiguracji, utrzymuj zapasowy dostęp konsolowy i zawsze potwierdzaj zdrowie płaszczyzny danych przed każdym restartem.'
      }
    }
  });

  // 290. Upgrade bootflash space / image incompatibility abort
  addSim({
    id: 'nexus-sim-290',
    topicRef: 'cisco/nx5d2a-ops-upgrade-planning',
    en: {
      title: 'Scheduled NX-OS Software Upgrade Fails During Staging Phase With Image Verification Error',
      severity: 'P3 - Medium',
      stage1: {
        ticketSummary:
          'During pre-staging for an NX-OS `10.3(4a)M` upgrade on `N9K-LEAF-08`, transferring the `.bin` image truncated unexpectedly and `install all impact` aborted with a bootflash space / SHA512 mismatch error.',
        reportedTopology:
          '`N9K-LEAF-08` (`N9K-C93180YC-FX`, `bootflash:` 14 GB total) <- SCP -> `Software Repo (10.250.5.20)`.',
        initialConstraints:
          'Preserve the currently booted running NX-OS image (`nxos64-cs.10.2.5.M.bin`) on `bootflash:` so instant rollback remains possible if needed.'
      },
      stage2Probes: [
        {
          id: 'nx290-p1',
          label: 'Run `dir bootflash:`, `show boot`, and `show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'dir bootflash:\nshow boot\nshow file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-08# dir bootflash:\n' +
            '  2147483648  nxos64-cs.10.2.5.M.bin       ! (currently booted)\n' +
            '  1984120000  nxos.9.3.8.bin               ! (legacy unused)\n' +
            '  2012440000  nxos64-cs.10.1.2.bin         ! (legacy unused)\n' +
            '  3412000000  core_dump_2025_old.tar.gz    ! (old core dump)\n' +
            '  1124000000  nxos64-cs.10.3.4a.M.bin      ! (truncated! expected 2.24 GB)\n' +
            'Usage for bootflash://sup-local\n' +
            '  14889123840 bytes used, 210412000 bytes free (200 MB free)\n' +
            'SHA512 mismatch: expected 9f8a..., actual 3c19... (truncated file)',
          analysis:
            'High-signal isolation (+2 min MTTR): `bootflash:` had only ~1.3 GB free before SCP, causing `nxos64-cs.10.3.4a.M.bin` (2.24 GB) to truncate mid-copy and fail SHA512 verification! Legacy `.bin` images (`9.3.8`, `10.1.2`) and a `3.4 GB` old core dump are consuming `bootflash:`.'
        },
        {
          id: 'nx290-p2',
          label: 'Check `show install all impact` or `show system internal flash` to confirm space needed by `install all` unpacking',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show cores\nshow system internal flash',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Note: install all requires ~3.0+ GB free beyond the target image size for extraction/backup',
          analysis:
            'Confirms NX-OS `install all` requires enough headroom beyond the `.bin` size to keep the active rollback image and extract upgrade packages.'
        },
        {
          id: 'nx290-p3',
          label: 'Verify SCP server TCP reachability via `ping 10.250.5.20 vrf management`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ping 10.250.5.20 vrf management',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '5 packets transmitted, 5 packets received, 0.00% packet loss',
          analysis:
            'Low-signal detour (+5 min MTTR): Management connectivity to the SCP server is healthy; transfer failed locally due to `bootflash:` exhaustion.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx290-h1',
          label: '`bootflash:` lacked free space due to obsolete NX-OS `.bin` images and a `3.4 GB` old core dump, truncating `nxos64-cs.10.3.4a.M.bin` during SCP and triggering the SHA512 verification abort.',
          isCorrect: true,
          feedback:
            'Exact match: `dir bootflash:` shows `1.12 GB` truncated file vs `2.24 GB` expected, `200 MB free`, and `7.4 GB` consumed by legacy images and old core dumps.'
        },
        {
          id: 'nx290-h2',
          label: 'SCP firewall inspection corrupted SHA512 bytes in transit.',
          isCorrect: false,
          feedback:
            'Disproved: `dir bootflash:` shows `200 MB free` and a half-written `1.12 GB` file (`expected 2.24 GB`).'
        },
        {
          id: 'nx290-h3',
          label: 'Nexus 93180YC-FX cannot boot NX-OS 10.3(4a)M without first upgrading EPLD via USB.',
          isCorrect: false,
          feedback:
            'Disproved: the staging copy truncated on `bootflash:` before `install all` could even start compatibility/EPLD checks.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx290-a1',
            label: 'Delete the currently booted `nxos64-cs.10.2.5.M.bin` to free 2.1 GB for `10.3(4a)M`.',
            isSafe: false,
            feedback:
              'Violates constraint and high risk: deleting the running booted image leaves zero local rollback image if the upgrade fails or aborts.'
          },
          {
            id: 'nx290-a2',
            label: 'Run `install all ... force` on the truncated `nxos64-cs.10.3.4a.M.bin` file.',
            isSafe: false,
            feedback:
              'Catastrophic mistake: attempting to boot a truncated image leaves the switch stuck in `loader>` prompt requiring console recovery.'
          },
          {
            id: 'nx290-a3',
            label: 'Delete the truncated `10.3.4a.M` file, archive/remove obsolete legacy images (`nxos.9.3.8.bin`, `nxos64-cs.10.1.2.bin`) and old core dump (`core_dump_2025_old.tar.gz`) while strictly preserving currently booted `nxos64-cs.10.2.5.M.bin`, re-transfer `10.3.4a.M`, verify exact `sha512sum`, and confirm `show install all impact` passes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: reclaims >7 GB safely while keeping the active `10.2(5)M` rollback image intact, then verifies cryptographic SHA512 and upgrade pre-check.'
          }
        ],
        preconditions: [
          'Verify `show boot` confirms `nxos64-cs.10.2.5.M.bin` is the active boot variable so you never delete the live image.',
          'Confirm TAC/operations no longer need `core_dump_2025_old.tar.gz` (or off-box archive it via SCP before deletion).'
        ],
        riskWarning:
          'Never delete files on `bootflash:` without checking `show boot` and `show version` first; deleting the active boot variable image risks leaving the switch unbootable on unexpected power loss.',
        fixCommands:
          'delete bootflash:nxos64-cs.10.3.4a.M.bin no-prompt\n' +
          'delete bootflash:nxos.9.3.8.bin no-prompt\n' +
          'delete bootflash:nxos64-cs.10.1.2.bin no-prompt\n' +
          'delete bootflash:core_dump_2025_old.tar.gz no-prompt\n' +
          'copy scp://ops@10.250.5.20/nxos64-cs.10.3.4a.M.bin bootflash: vrf management\n' +
          'show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum\n' +
          'show install all impact nxos bootflash:nxos64-cs.10.3.4a.M.bin',
        rollbackCommands:
          '! Confirm active boot variable still points to preserved 10.2(5)M:\n' +
          'show boot\n' +
          'configure terminal\n' +
          ' boot nxos bootflash:nxos64-cs.10.2.5.M.bin\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-08# dir bootflash: | include free\n' +
          '  4612312000 bytes used, 10487223840 bytes free (9.76 GB free)\n' +
          'N9K-LEAF-08# show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum\n' +
          '9f8a... (matches vendor release hash)\n' +
          'Pre-upgrade check passed.',
        preventionSummary:
          'Automate pre-upgrade `bootflash:` free-space gating (`>= 2.5x` target image size) and mandatory `sha512sum` + `show install all impact` verification days before every upgrade window.'
      }
    },
    uk: {
      title: 'Заплановане оновлення ПЗ NX-OS зривається на етапі підготовки з помилкою перевірки образу',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Під час підготовки до оновлення NX-OS `10.3(4a)M` на `N9K-LEAF-08` передача файлу `.bin` несподівано обірвалася, і `install all impact` перервався з помилкою місця на `bootflash:` та невідповідності SHA512.',
        reportedTopology:
          '`N9K-LEAF-08` (`N9K-C93180YC-FX`, `bootflash:` 14 ГБ) <- SCP -> `Репозиторій ПЗ (10.250.5.20)`.',
        initialConstraints:
          'Збережіть поточний запущений образ NX-OS (`nxos64-cs.10.2.5.M.bin`) на `bootflash:` для можливості миттєвого відкату.'
      },
      stage2Probes: [
        {
          id: 'nx290-p1',
          label: 'Виконати `dir bootflash:`, `show boot` та `show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `bootflash:` залишалося лише ~1.3 ГБ до копіювання, тому файл `10.3.4a.M` (2.24 ГБ) обрізався на 1.12 ГБ і не пройшов перевірку SHA512! Застарілі образи (`9.3.8`, `10.1.2`) та старий дамп ядра на `3.4 ГБ` займають місце.'
        },
        {
          id: 'nx290-p2',
          label: 'Перевірити вимоги до вільного простору під час розпакування `install all`',
          analysis:
            'Підтверджує, що `install all` потребує ~3.0+ ГБ вільного місця понад розмір цільового образу для розпакування і збереження образу відкату.'
        },
        {
          id: 'nx290-p3',
          label: 'Перевірити звʼязок до SCP-сервера через `ping 10.250.5.20 vrf management`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): мережевий доступ до SCP-сервера справний; передача перервалася локально через заповнення `bootflash:`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx290-h1',
          label: 'На `bootflash:` забракло вільного місця через старі файли `.bin` та дамп ядра `3.4 ГБ`, через що `nxos64-cs.10.3.4a.M.bin` обрізався під час SCP і не пройшов SHA512.',
          feedback:
            'Точний збіг: `dir bootflash:` показує неповний файл `1.12 ГБ` замість `2.24 ГБ`, `200 МБ` вільно й `7.4 ГБ` сміття.'
        },
        {
          id: 'nx290-h2',
          label: 'Інспекція міжмережевого екрана SCP пошкодила байти SHA512 під час передачі.',
          feedback:
            'Спростовано: `dir bootflash:` показує `200 МБ` вільного місця й недописаний файл `1.12 ГБ`.'
        },
        {
          id: 'nx290-h3',
          label: 'Nexus 93180YC-FX не може завантажити NX-OS 10.3(4a)M без попереднього оновлення EPLD з USB.',
          feedback:
            'Спростовано: копіювання перервалося на `bootflash:` ще до запуску перевірок сумісності.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx290-a1',
            label: 'Видалити поточний робочий образ `nxos64-cs.10.2.5.M.bin`, щоб звільнити 2.1 ГБ під `10.3(4a)M`.',
            feedback:
              'Порушує обмеження й небезпечно: видалення поточного завантажувального образу позбавляє локального відкату.'
          },
          {
            id: 'nx290-a2',
            label: 'Запустити `install all ... force` на обрізаному файлі `nxos64-cs.10.3.4a.M.bin`.',
            feedback:
              'Катастрофічна помилка: завантаження пошкодженого образу призведе до зупинки комутатора в `loader>`.'
          },
          {
            id: 'nx290-a3',
            label: 'Видалити обрізаний файл `10.3.4a.M`, застарілі образи (`9.3.8`, `10.1.2`) і старий дамп ядра (`core_dump_2025_old.tar.gz`), зберігши поточний `nxos64-cs.10.2.5.M.bin`, повторно завантажити `10.3.4a.M`, звірити `sha512sum` і підтвердити `show install all impact`.',
            feedback:
              'Затверджене детерміноване виправлення: безпечно вивільняє >7 ГБ, зберігає образ відкату `10.2(5)M` та підтверджує цілісність SHA512.'
          }
        ],
        preconditions: [
          'Перевірте `show boot`, що саме `nxos64-cs.10.2.5.M.bin` є активним образом завантаження, щоб не видалити робочий файл.',
          'Переконайтеся, що `core_dump_2025_old.tar.gz` уже архівовано або не потрібен TAC.'
        ],
        riskWarning:
          'Ніколи не видаляйте файли на `bootflash:` без перевірки `show boot` і `show version`; видалення активного образу може зірвати наступне завантаження.',
        preventionSummary:
          'Автоматизуйте перевірку вільного місця на `bootflash:` (`>= 2.5x` розміру образу) та обовʼязкову верифікацію `sha512sum` і `show install all impact` заздалегідь до вікна робіт.'
      }
    },
    pl: {
      title: 'Zaplanowana aktualizacja NX-OS kończy się błędem weryfikacji obrazu na etapie przygotowania',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Podczas przygotowania aktualizacji NX-OS `10.3(4a)M` na `N9K-LEAF-08` transfer pliku `.bin` urwał się przed końcem, a `install all impact` przerwał pracę z błędem miejsca na `bootflash:` i niezgodnością SHA512.',
        reportedTopology:
          '`N9K-LEAF-08` (`N9K-C93180YC-FX`, `bootflash:` 14 GB) <- SCP -> `Repozytorium Oprogramowania (10.250.5.20)`.',
        initialConstraints:
          'Zachowaj aktualnie uruchomiony obraz NX-OS (`nxos64-cs.10.2.5.M.bin`) na `bootflash:`, aby zachować możliwość natychmiastowego wycofania.'
      },
      stage2Probes: [
        {
          id: 'nx290-p1',
          label: 'Uruchom `dir bootflash:`, `show boot` oraz `show file bootflash:nxos64-cs.10.3.4a.M.bin sha512sum`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na `bootflash:` było tylko ~1.3 GB wolnego miejsca przed kopiowaniem, przez co obraz `10.3.4a.M` (2.24 GB) obciął się na 1.12 GB i zawiódł przy weryfikacji SHA512! Miejsce blokują stare obrazy (`9.3.8`, `10.1.2`) i zrzut pamięci `3.4 GB`.'
        },
        {
          id: 'nx290-p2',
          label: 'Sprawdź wymagane wolne miejsce do rozpakowania pakietu `install all`',
          analysis:
            'Potwierdza, że `install all` wymaga dodatkowego zapasu przestrzeni (~3.0+ GB) poza samym plikiem `.bin` do ekstrakcji i utrzymania obrazu powrotnego.'
        },
        {
          id: 'nx290-p3',
          label: 'Zweryfikuj łączność z serwerem SCP przez `ping 10.250.5.20 vrf management`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): łączność z serwerem SCP jest sprawna; transfer przerwał się lokalnie z powodu zapełnienia `bootflash:`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx290-h1',
          label: 'Na `bootflash:` zabrakło miejsca przez nieaktualne obrazy `.bin` i stary zrzut `3.4 GB`, co obcięło `nxos64-cs.10.3.4a.M.bin` podczas SCP i wywołało błąd sumy SHA512.',
          feedback:
            'Dokładne dopasowanie: `dir bootflash:` pokazuje urwany plik `1.12 GB` zamiast `2.24 GB`, `200 MB` wolnego miejsca oraz `7.4 GB` zbędnych plików.'
        },
        {
          id: 'nx290-h2',
          label: 'Inspekcja SCP na zaporze uszkodziła bajty SHA512 podczas przesyłu.',
          feedback:
            'Obalone: `dir bootflash:` wykazuje tylko `200 MB` wolnego miejsca i niepełny plik `1.12 GB`.'
        },
        {
          id: 'nx290-h3',
          label: 'Nexus 93180YC-FX nie uruchomi NX-OS 10.3(4a)M bez uprzedniej aktualizacji EPLD z USB.',
          feedback:
            'Obalone: kopiowanie przerwało się na `bootflash:` przed uruchomieniem kontroli zgodności.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx290-a1',
            label: 'Usuń obecnie uruchomiony obraz `nxos64-cs.10.2.5.M.bin`, aby zwolnić 2.1 GB dla `10.3(4a)M`.',
            feedback:
              'Narusza ograniczenie i jest ryzykowne: usunięcie działającego obrazu pozbawia lokalnego punktu powrotu.'
          },
          {
            id: 'nx290-a2',
            label: 'Wymuś `install all ... force` na urwanym pliku `nxos64-cs.10.3.4a.M.bin`.',
            feedback:
              'Katastrofalny błąd: próba rozruchu z niepełnego obrazu zatrzyma przełącznik w trybie `loader>`.'
          },
          {
            id: 'nx290-a3',
            label: 'Usuń urwany plik `10.3.4a.M`, przestarzałe obrazy (`9.3.8`, `10.1.2`) i stary zrzut (`core_dump_2025_old.tar.gz`) przy ścisłym zachowaniu aktywnego `nxos64-cs.10.2.5.M.bin`, skopiuj ponownie `10.3.4a.M`, zweryfikuj `sha512sum` i zalicz `show install all impact`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: odzyskuje >7 GB bezpiecznie przy zachowaniu obrazu powrotnego `10.2(5)M` i potwierdza sumę SHA512.'
          }
        ],
        preconditions: [
          'Zweryfikuj przez `show boot`, że `nxos64-cs.10.2.5.M.bin` jest aktywną zmienną rozruchową, aby nigdy nie usunąć działającego pliku.',
          'Potwierdź, że `core_dump_2025_old.tar.gz` został zarchiwizowany lub nie jest już potrzebny TAC.'
        ],
        riskWarning:
          'Nigdy nie usuwaj plików na `bootflash:` bez sprawdzenia `show boot` i `show version`; usunięcie aktywnego obrazu zagraża rozruchowi po zaniku zasilania.',
        preventionSummary:
          'Zautomatyzuj kontrolę wolnego miejsca na `bootflash:` (`>= 2.5x` rozmiaru obrazu) oraz obowiązkową weryfikację `sha512sum` i `show install all impact` przed każdym oknem aktualizacji.'
      }
    }
  });

  // 291. Cross-layer: apparent Nexus fault caused by ESXi NIC teaming mismatch
  addSim({
    id: 'nexus-sim-291',
    topicRef: 'cisco/nx5d2a-arch-server-virt-storage',
    en: {
      title: 'VMware Cluster Loses Storage Paths Immediately After Migrating vSwitch Teaming to Route Based on IP Hash',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'The virtualization team changed `ESXI-04` Distributed vSwitch (vDS) uplink teaming to `Route based on IP hash` to boost iSCSI/NFS throughput across two 25G uplinks (`vmnic0`, `vmnic1`). Immediately afterward, `ESXI-04` dropped 50% of datastore pings and VMware blames the Nexus vPC pair.',
        reportedTopology:
          '`ESXI-04` (`vmnic0` -> `N9K-1 Eth1/14`, `vmnic1` -> `N9K-2 Eth1/14`) <-> `N9K-1/N9K-2` (`Po14`, `vpc 14`, `channel-group 14 mode active` LACP).',
        initialConstraints:
          'Keep active-active 50G dual-homed throughput via LACP vPC (`Po14`); verify whether the fault is on NX-OS vPC or ESXi vDS LACP settings before altering `Po14`.'
      },
      stage2Probes: [
        {
          id: 'nx291-p1',
          label: 'Inspect `show port-channel summary | include Po14`, `show lacp counters`, and ESXi vDS teaming mode',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show port-channel summary | include Po14\nshow lacp counters interface port-channel14\nshow vpc brief | include Po14',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show port-channel summary | include Po14\n' +
            '14  Po14(SD)  Eth  LACP  Eth1/14(s)\n' +
            'N9K-1# show lacp counters interface port-channel14\n' +
            'Eth1/14  LACPDUs Rx: 0   Tx: 412   (Suspended: no LACP partner PDUs)\n' +
            '! ESXi vDS Uplink Port Group reports: Load Balancing = "Route based on IP hash" (vDS LAG / LACP = Disabled!)',
          analysis:
            'High-signal isolation (+2 min MTTR): In VMware ESXi, `Route based on IP hash` is STATIC EtherChannel (`mode on`) and does NOT send LACP PDUs! Because `N9K-1` and `N9K-2` run `Po14` in `LACP mode active` (with default `lacp suspend-individual`), NX-OS receives `0` LACP PDUs and suspends `Eth1/14(s)` on both peers!'
        },
        {
          id: 'nx291-p2',
          label: 'Verify `N9K-1` / `N9K-2` vPC consistency and `Po14` running-config against working `ESXI-01..03` hosts',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show vpc consistency-parameters vpc 14\nshow port-channel summary | include Po11|Po12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '11  Po11(SU)  Eth  LACP  Eth1/11(P)   ! (ESXI-01 uses vDS LACP LAG)\n' +
            'Po14 consistency: success (waiting on partner LACP)',
          analysis:
            'Confirms Nexus vPC configuration matches healthy `ESXI-01` (`Po11` up); only `ESXI-04` switched to static `IP hash` instead of configuring a vDS LACP LAG.'
        },
        {
          id: 'nx291-p3',
          label: 'Check `show mac address-table interface Po14` on `N9K-1`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show mac address-table interface port-channel14',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '(empty — Po14 is down/suspended)',
          analysis:
            'Low-signal detour (+5 min MTTR): Zero MACs appear because `Po14` is suspended due to `0` LACP PDUs from `ESXI-04`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx291-h1',
          label: 'Nexus vPC `Po14` has a Type-1 MTU mismatch between `N9K-1` and `N9K-2`.',
          isCorrect: false,
          feedback:
            'Disproved: `show vpc consistency-parameters vpc 14` reports `success`, and `LACPDUs Rx: 0` proves `ESXI-04` is not transmitting LACP frames.'
        },
        {
          id: 'nx291-h2',
          label: '`ESXI-04` vDS was set to static `Route based on IP hash` (which sends no LACP PDUs) instead of a vDS LACP LAG, causing `N9K-1/2` LACP `mode active` `Po14` to suspend `Eth1/14(s)`.',
          isCorrect: true,
          feedback:
            'Exact match: `IP hash` in VMware vSwitch/vDS requires static `mode on` (not valid across a vPC pair!), whereas vPC dual-homing requires a VMware vDS **LACP LAG** (`active`/`passive`) to send LACP PDUs.'
        },
        {
          id: 'nx291-h3',
          label: 'VMware VMkernel ports require `vlan dot1q tag native` on `Po14`.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/14(s)` is suspended at LACP Layer 2 before any VLAN framing is processed.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx291-a1',
            label: 'Keep Nexus `Po14` in LACP `mode active` (`vpc 14`) and have the VMware admin configure a **vDS LACP LAG** (Dynamic LACP `active` or `passive` with `IP+Port` hash) mapped to `vmnic0`/`vmnic1` on `ESXI-04`, then verify `Po14(SU)` shows `Eth1/14(P)` on both Nexus peers and all datastore paths recover.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `ESXI-04` vDS with Nexus vPC LACP best practice (`LACP LAG` <-> `vPC mode active`), eliminating static-channel/vPC hazards and restoring 50G active-active storage paths.'
          },
          {
            id: 'nx291-a2',
            label: 'Change Nexus `Po14` to `channel-group 14 mode on` (static EtherChannel) across `N9K-1` and `N9K-2`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: Cisco explicitly warns against static `mode on` vPCs to ESXi `IP hash` when LACP is available; any single miswire or half-failed NIC silently blackholes traffic without LACP heartbeat detection.'
          },
          {
            id: 'nx291-a3',
            label: 'Enable `no lacp suspend-individual` on `Po14` so both Nexus peers forward blindly without LACP.',
            isSafe: false,
            feedback:
              'Causes severe MAC flapping and packet duplication/blackholes because `ESXI-04` in `IP hash` mode sprays packets across two independent unbundled individual links!'
          }
        ],
        preconditions: [
          'Verify VMware vSphere Distributed Switch (`vDS`) license and version (`>= 5.1` / `7.x` / `8.x`) supports LACP LAGs (already proven active on `ESXI-01..03`).',
          'Confirm `ESXI-04` host maintenance/vMotion or out-of-band vCenter access is ready while migrating `vmnic0`/`vmnic1` into the vDS LACP LAG.'
        ],
        riskWarning:
          'Switching `ESXI-04` vDS uplinks from standard port-group teaming to a vDS LACP LAG briefly bounces `vmnic0`/`vmnic1` during binding; evacuate active VMs via vMotion or migrate one uplink at a time if zero interruption is required.',
        fixCommands:
          '! Nexus Po14 remains standard LACP active vPC (no unsafe mode-on hack):\n' +
          'show running-config interface port-channel14\n' +
          'interface port-channel14\n' +
          '  switchport mode trunk\n' +
          '  switchport trunk allowed vlan 100,300\n' +
          '  spanning-tree port type edge trunk\n' +
          '  vpc 14\n' +
          '! VMware vCenter vDS action: Bind vmnic0 + vmnic1 to vDS LACP LAG (Mode: Active, Load Balance: Src/Dst IP & TCP/UDP port)',
        rollbackCommands:
          '! If ESXi LACP LAG migration stalls and temporary single-NIC access is needed:\n' +
          '! Move vmnic0 back to "Route based on originating virtual port" on a non-vPC access port or keep one NIC active while troubleshooting vDS LAG.',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-1# show port-channel summary | include Po14\n' +
          '14  Po14(SU)  Eth  LACP  Eth1/14(P)\n' +
          'N9K-2# show port-channel summary | include Po14\n' +
          '14  Po14(SU)  Eth  LACP  Eth1/14(P)\n' +
          'N9K-1# show lacp counters interface port-channel14 | include Eth1/14\n' +
          'Eth1/14  LACPDUs Rx: 64   Tx: 478   (Synchronized)',
        preventionSummary:
          'Document the ESXi-to-Nexus teaming matrix clearly: use either vDS `LACP LAG` <-> Nexus `LACP mode active` vPC, OR ESXi `Originating Virtual Port` <-> standalone Nexus switchports (never static `IP hash` against LACP vPC).'
      }
    },
    uk: {
      title: 'Кластер VMware втрачає шляхи до сховища одразу після переведення vSwitch у режим Route Based on IP Hash',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Команда віртуалізації перемкнула аглінки Distributed vSwitch (vDS) на `ESXI-04` у режим `Route based on IP hash` для прискорення iSCSI/NFS на двох портах 25G (`vmnic0`, `vmnic1`). Одразу після цього `ESXI-04` втратив 50% пакетів до сховища, і команда VMware звинувачує пару Nexus vPC.',
        reportedTopology:
          '`ESXI-04` (`vmnic0` -> `N9K-1 Eth1/14`, `vmnic1` -> `N9K-2 Eth1/14`) <-> `N9K-1/N9K-2` (`Po14`, `vpc 14`, `channel-group 14 mode active` LACP).',
        initialConstraints:
          'Збережіть активне дволінкове резервування 50G через LACP vPC (`Po14`); спершу доведіть, чи проблема в NX-OS vPC, чи в налаштуваннях LACP на ESXi vDS.'
      },
      stage2Probes: [
        {
          id: 'nx291-p1',
          label: 'Перевірити `show port-channel summary | include Po14`, `show lacp counters` і режим teaming на ESXi vDS',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у VMware ESXi режим `Route based on IP hash` — це СТАТИЧНИЙ EtherChannel (`mode on`), який НЕ надсилає LACPDU! Оскільки `N9K-1` та `N9K-2` очікують `LACP mode active` (із типовим `lacp suspend-individual`), NX-OS отримує `0` LACPDU і призупиняє `Eth1/14(s)` на обох комутаторах!'
        },
        {
          id: 'nx291-p2',
          label: 'Звірити узгодженість vPC і `Po14` на `N9K-1/2` із робочими хостами `ESXI-01..03`',
          analysis:
            'Підтверджує, що конфігурація Nexus vPC збігається зі справним `ESXI-01` (`Po11` у стані UP); лише `ESXI-04` перевели на статичний `IP hash` замість vDS LACP LAG.'
        },
        {
          id: 'nx291-p3',
          label: 'Перевірити `show mac address-table interface Po14` на `N9K-1`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): таблиця MAC порожня, оскільки `Po14` призупинено через `0` вхідних LACPDU від `ESXI-04`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx291-h1',
          label: 'На Nexus vPC `Po14` є невідповідність Type-1 MTU між `N9K-1` і `N9K-2`.',
          feedback:
            'Спростовано: `show vpc consistency-parameters vpc 14` показує `success`, а `LACPDUs Rx: 0` доводить, що `ESXI-04` не надсилає LACPDU.'
        },
        {
          id: 'nx291-h2',
          label: 'На `ESXI-04` vDS увімкнули статичний `Route based on IP hash` (який не шле LACPDU) замість vDS LACP LAG, через що `Po14` у `mode active` на `N9K-1/2` призупинив `Eth1/14(s)`.',
          feedback:
            'Точний збіг: `IP hash` у VMware не сумісний із динамічним LACP vPC; для подвійного підключення до vPC потрібен саме VMware vDS **LACP LAG**.'
        },
        {
          id: 'nx291-h3',
          label: 'Порти VMware VMkernel потребують `vlan dot1q tag native` на `Po14`.',
          feedback:
            'Спростовано: `Eth1/14(s)` призупинено на рівні LACP ще до обробки теґів VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx291-a1',
            label: 'Залишити `Po14` у LACP `mode active` (`vpc 14`), а на VMware vDS налаштувати **LACP LAG** (`active`/`passive` з балансуванням `Src/Dst IP & Port`) для `vmnic0`/`vmnic1` на `ESXI-04`, після чого перевірити `Eth1/14(P)` на обох Nexus.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує `ESXI-04` vDS із найкращою практикою Nexus vPC (`LACP LAG` <-> `vPC mode active`) і відновлює 50G до сховища.'
          },
          {
            id: 'nx291-a2',
            label: 'Перемкнути `Po14` на Nexus у `channel-group 14 mode on` (статичний EtherChannel) на `N9K-1` та `N9K-2`.',
            feedback:
              'Небезпечний антипатерн: статичний `mode on` на vPC позбавляє контролю LACP і при будь-якому збої одного лінка мовчки створює чорні діри.'
          },
          {
            id: 'nx291-a3',
            label: 'Увімкнути `no lacp suspend-individual` на `Po14`, щоб обидва Nexus приймали пакети без LACP.',
            feedback:
              'Спричинить стрибки MAC і дублювання/втрату пакетів, бо `ESXI-04` у режимі `IP hash` розсилає потоки на два незалежні неагреговані порти!'
          }
        ],
        preconditions: [
          'Переконайтеся, що версія/ліцензія VMware vDS підтримує LACP LAG (уже працює на `ESXI-01..03`).',
          'Підготуйте vMotion або вікно на хості `ESXI-04` перед перенесенням `vmnic0`/`vmnic1` у vDS LACP LAG.'
        ],
        riskWarning:
          'Переведення аплінків `ESXI-04` у vDS LACP LAG коротко скине `vmnic0`/`vmnic1` при привʼязці; за потреби евакуюйте ВМ через vMotion заздалегідь.',
        preventionSummary:
          'Закріпіть матрицю сумісності ESXi–Nexus: лише vDS `LACP LAG` <-> Nexus `LACP mode active` vPC або `Originating Virtual Port` <-> окремі порти без агрегації.'
      }
    },
    pl: {
      title: 'Klaster VMware traci ścieżki do pamięci masowej zaraz po migracji vSwitch na Route Based on IP Hash',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zespół wirtualizacji zmienił teaming uplinków Distributed vSwitch (vDS) na `ESXI-04` na `Route based on IP hash`, aby zwiększyć przepustowość iSCSI/NFS na dwóch łączach 25G (`vmnic0`, `vmnic1`). Natychmiast po zmianie `ESXI-04` stracił 50% pakietów do macierzy, a wina została wskazana na parę Nexus vPC.',
        reportedTopology:
          '`ESXI-04` (`vmnic0` -> `N9K-1 Eth1/14`, `vmnic1` -> `N9K-2 Eth1/14`) <-> `N9K-1/N9K-2` (`Po14`, `vpc 14`, `channel-group 14 mode active` LACP).',
        initialConstraints:
          'Zachowaj aktywną przepustowość 50G przez LACP vPC (`Po14`); przed modyfikacją `Po14` udowodnij, czy przyczyna leży w NX-OS vPC czy w ustawieniach LACP na ESXi vDS.'
      },
      stage2Probes: [
        {
          id: 'nx291-p1',
          label: 'Sprawdź `show port-channel summary | include Po14`, `show lacp counters` i tryb teamingu ESXi vDS',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w VMware ESXi opcja `Route based on IP hash` to STATYCZNY EtherChannel (`mode on`) i NIE wysyła LACPDU! Ponieważ `N9K-1` i `N9K-2` mają `LACP mode active` (z domyślnym `lacp suspend-individual`), NX-OS otrzymuje `0` LACPDU i zawiesza `Eth1/14(s)` na obu przełącznikach!'
        },
        {
          id: 'nx291-p2',
          label: 'Porównaj spójność vPC i `Po14` na `N9K-1/2` z działającymi hostami `ESXI-01..03`',
          analysis:
            'Potwierdza, że konfiguracja Nexus vPC jest identyczna ze sprawnym `ESXI-01` (`Po11` w górze); jedynie `ESXI-04` przełączono na statyczny `IP hash` zamiast vDS LACP LAG.'
        },
        {
          id: 'nx291-p3',
          label: 'Sprawdź `show mac address-table interface Po14` na `N9K-1`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): tablica MAC jest pusta, ponieważ `Po14` jest zawieszony przez `0` odebranych LACPDU z `ESXI-04`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx291-h1',
          label: 'Nexus vPC `Po14` ma niezgodność Type-1 MTU między `N9K-1` a `N9K-2`.',
          feedback:
            'Obalone: `show vpc consistency-parameters vpc 14` wykazuje `success`, a `LACPDUs Rx: 0` dowodzi braku transmisji LACP z `ESXI-04`.'
        },
        {
          id: 'nx291-h2',
          label: 'Na `ESXI-04` vDS ustawiono statyczne `Route based on IP hash` (brak LACPDU) zamiast vDS LACP LAG, przez co `Po14` w `mode active` na `N9K-1/2` zawiesił `Eth1/14(s)`.',
          feedback:
            'Dokładne dopasowanie: `IP hash` w VMware nie wysyła LACP; podłączenie dual-homed do Nexus vPC wymaga konfiguracji VMware vDS **LACP LAG**.'
        },
        {
          id: 'nx291-h3',
          label: 'Porty VMware VMkernel wymagają `vlan dot1q tag native` na `Po14`.',
          feedback:
            'Obalone: `Eth1/14(s)` jest zawieszony na poziomie LACP zanim dojdzie do przetwarzania tagów VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx291-a1',
            label: 'Pozostaw `Po14` na Nexusie w LACP `mode active` (`vpc 14`) i zleć administratorowi VMware konfigurację **vDS LACP LAG** (`active`/`passive` z hashem `Src/Dst IP & Port`) dla `vmnic0`/`vmnic1` na `ESXI-04`, a następnie potwierdź `Eth1/14(P)` na obu przełącznikach.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: dopasowuje `ESXI-04` vDS do standardu Nexus vPC (`LACP LAG` <-> `vPC mode active`) i przywraca pełne 50G do macierzy.'
          },
          {
            id: 'nx291-a2',
            label: 'Zmień `Po14` na Nexusie na `channel-group 14 mode on` (statyczny EtherChannel) na `N9K-1` i `N9K-2`.',
            feedback:
              'Niebezpieczny antywzorzec: statyczny `mode on` na vPC wyłącza wykrywanie LACP i przy awarii jednego łącza powoduje ciche czarne dziury.'
          },
          {
            id: 'nx291-a3',
            label: 'Włącz `no lacp suspend-individual` na `Po14`, aby oba Nexusy przekazywały ruch bez LACP.',
            feedback:
              'Wywoła migrację MAC i duplikację/straty pakietów, ponieważ `ESXI-04` w trybie `IP hash` rozrzuca ruch po dwóch niezależnych niezgrupowanych łączach!'
          }
        ],
        preconditions: [
          'Zweryfikuj, że licencja/wersja VMware vDS obsługuje LACP LAG (już aktywne na `ESXI-01..03`).',
          'Zapewnij vMotion lub okno serwisowe dla `ESXI-04` na czas przypisania `vmnic0`/`vmnic1` do vDS LACP LAG.'
        ],
        riskWarning:
          'Przełączenie uplinków `ESXI-04` na vDS LACP LAG chwilowo zresetuje `vmnic0`/`vmnic1` podczas wiązania; wcześniej przenieś aktywne VM przez vMotion.',
        preventionSummary:
          'Udokumentuj macierz teamingu ESXi–Nexus: używaj wyłącznie vDS `LACP LAG` <-> Nexus `LACP mode active` vPC albo `Originating Virtual Port` <-> samodzielnych portów dostępowych.'
      }
    }
  });

  // 292. Cross-layer: upstream stateful firewall asymmetric drop masquerading as vPC fault
  addSim({
    id: 'nexus-sim-292',
    topicRef: 'cisco/nx5d2a-l3-fhrp-in-vpc',
    en: {
      title: 'Web Tier TCP Connections Time Out Randomly Only When Routed Through Datacenter Leaf Pair',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'External clients connecting to the web tier (`10.150.0.50`) through a pair of independent transit firewalls (`FW-A`, `FW-B`) suffer ~50% TCP connection timeouts. ICMP pings succeed intermittently, and application teams suspect the Nexus vPC pair `N9K-1/N9K-2` is dropping return packets.',
        reportedTopology:
          '`FW-A (10.254.1.2)` (standalone, no HA state sync with `FW-B`) -> `N9K-1 (Vlan150/151)` + `N9K-2 (Vlan150/151)` (`vpc domain 15`, `peer-gateway` ON) <- `FW-B (10.254.2.2)`; `Web-VIP` behind `Po15` vPC.',
        initialConstraints:
          'Preserve dual-firewall transit capacity; prove whether Nexus vPC is healthy and isolate why stateful TCP sessions drop when outbound and return paths split across `FW-A` and `FW-B`.'
      },
      stage2Probes: [
        {
          id: 'nx292-p1',
          label: 'Trace forward vs return routing on `N9K-1`/`N9K-2` (`show ip route 0.0.0.0`, `show vpc`) and inspect firewall session drop counters on `FW-A`/`FW-B`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show vpc brief | include Peer|Consistency|peer-gateway\nshow ip route 0.0.0.0/0\n! On FW-A / FW-B:\nshow session info | include asymmetric|out-of-window|non-syn',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-1# show vpc brief | include Peer|Consistency\n' +
            'Peer status : peer adjacency formed ok, Consistency : success, peer-gateway : Enabled\n' +
            'N9K-1# show ip route 0.0.0.0/0\n' +
            '0.0.0.0/0, ubest/mbest: 2/0, *via 10.254.1.2 (FW-A), *via 10.254.2.2 (FW-B) [ECMP]\n' +
            '! On FW-B:\n' +
            'TCP state drops (SYN-ACK / ACK without matching SYN in state table): 284190',
          analysis:
            'High-signal isolation (+2 min MTTR): Nexus vPC is 100% healthy! Inbound `TCP SYN` arrives via `FW-A`, lands on `Po15` (`N9K-1`/`N9K-2`), and the web server’s `SYN-ACK` hashes via Nexus 2-way ECMP (`*via FW-A`, `*via FW-B`) onto `FW-B`! Because `FW-A` and `FW-B` are stateful firewalls WITHOUT active/active session state sync, `FW-B` silently drops the `SYN-ACK` (`no matching SYN`), masquerading as a Nexus vPC drop!'
        },
        {
          id: 'nx292-p2',
          label: 'Verify `show interface Po15 counters errors` and `show vpc statistics` on `N9K-1` and `N9K-2`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show interface port-channel15 counters errors\nshow vpc statistics vpc 15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Po15: 0 CRC, 0 Rcv-Err, vPC loop avoidance drops: 0',
          analysis:
            'Proves zero vPC/L2 drops on `N9K-1` and `N9K-2`; ICMP succeeded intermittently because stateless ICMP/echo replies passed where stateful TCP `SYN-ACK` checks blocked asymmetric flows.'
        },
        {
          id: 'nx292-p3',
          label: 'Check `show hsrp brief` on `N9K-1` and `N9K-2`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show hsrp brief | include Vlan150',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Vlan150  150  110  Active  10.150.0.1',
          analysis:
            'Low-signal detour (+5 min MTTR): First-hop HSRP is healthy; the drop happens northbound on unsynchronized stateful firewalls receiving asymmetric ECMP return flows.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx292-h1',
          label: 'Nexus vPC `N9K-2` is dropping return `SYN-ACK` frames on `Po1` peer-link because `peer-gateway` is broken.',
          isCorrect: false,
          feedback:
            'Disproved: `vPC loop avoidance drops: 0`, `peer-gateway: Enabled`, and `FW-B` explicitly logs `284,190` stateful `SYN-ACK without SYN` drops.'
        },
        {
          id: 'nx292-h2',
          label: 'ESXi web server NICs have duplicate IP addresses.',
          isCorrect: false,
          feedback:
            'Disproved: local intra-DC flows succeed 100%; only flows traversing the unsynchronized `FW-A`/`FW-B` pair fail.'
        },
        {
          id: 'nx292-h3',
          label: 'Nexus vPC is healthy, while unsynchronized stateful firewalls `FW-A` and `FW-B` drop asymmetric return `SYN-ACK` packets created by 2-way ECMP across independent firewalls without session state sync.',
          isCorrect: true,
          feedback:
            'Exact match: `0` vPC drops paired with `284,190` `SYN-ACK without matching SYN` drops on `FW-B` proves upstream stateful firewall asymmetry masquerading as a vPC fault.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx292-a1',
            label: 'Disable `peer-switch` and `peer-gateway` on Nexus `vpc domain 15`.',
            isSafe: false,
            feedback:
              'Harmful and irrelevant: Nexus vPC is healthy and disabling `peer-gateway` introduces real L2/L3 drops without fixing firewall asymmetry.'
          },
          {
            id: 'nx292-a2',
            label: 'Eliminate stateful firewall asymmetry: either enable HA Active/Active state synchronization (or convert `FW-A`/`FW-B` to Active/Passive HA) OR enforce symmetric deterministic routing (prefer `FW-A` via BGP MED/Local-Pref / OSPF cost `10` vs `100` for `FW-B`, or separate VRFs/SNAT per transit firewall) so forward and return TCP legs traverse the same stateful firewall.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores stateful path symmetry (`SYN` and `SYN-ACK` traverse the same firewall, or HA syncs sessions cleanly), resolving the 50% TCP timeout while keeping `FW-B` ready as deterministic failover.'
          },
          {
            id: 'nx292-a3',
            label: 'Disable stateful TCP inspection (`no tcp-state-check`) globally on `FW-A` and `FW-B`.',
            isSafe: false,
            feedback:
              'Severe security anti-pattern: turning off stateful TCP inspection compromises perimeter security controls.'
          }
        ],
        preconditions: [
          'Confirm with the Security/Firewall team whether `FW-A`/`FW-B` are licensed/cabled for Active/Passive HA vs Active/Active session sync vs routed Active/Standby metric preference.',
          'Verify `FW-A` link capacity handles 100% of steady-state web transit if using deterministic Active/Standby BGP/OSPF metric preference.'
        ],
        riskWarning:
          'Adjusting BGP Local-Pref / OSPF cost on `N9K-1`/`N9K-2` toward `FW-B` shifts existing flows through `FW-A`; existing long-lived connections hashed via `FW-B` may reset briefly during convergence.',
        fixCommands:
          '! Example deterministic Active/Standby metric symmetry on N9K-1 & N9K-2 (prefer FW-A, keep FW-B as warm standby):\n' +
          'configure terminal\n' +
          ' route-map RM-PREFER-FWA permit 10\n' +
          '  set local-preference 200\n' +
          ' route-map RM-BACKUP-FWB permit 10\n' +
          '  set local-preference 100\n' +
          ' router bgp 65100\n' +
          '  neighbor 10.254.1.2 route-map RM-PREFER-FWA in\n' +
          '  neighbor 10.254.2.2 route-map RM-BACKUP-FWB in\n' +
          'end\n' +
          'clear bgp ipv4 unicast 10.254.2.2 soft in',
        rollbackCommands:
          'configure terminal\n' +
          ' router bgp 65100\n' +
          '  no neighbor 10.254.1.2 route-map RM-PREFER-FWA in\n' +
          '  no neighbor 10.254.2.2 route-map RM-BACKUP-FWB in\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-1# show ip route 0.0.0.0/0\n' +
          '0.0.0.0/0, ubest/mbest: 1/0, *via 10.254.1.2 (FW-A) [20/0]\n' +
          '! FW-B TCP state drops delta over 60s: 0; Web Tier TCP handshake success: 100%',
        preventionSummary:
          'Never place ECMP across independent stateful firewalls without verified full session-state sync (or deterministic Active/Standby routing metrics / per-firewall SNAT), and validate Nexus `vpc statistics` before blaming L2 vPC.'
      }
    },
    uk: {
      title: 'TCP-зʼєднання веб-рівня випадково зависають лише при маршрутизації через пару leaf ЦОД',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Зовнішні клієнти веб-рівня (`10.150.0.50`) через два незалежні транзитні міжмережеві екрани (`FW-A`, `FW-B`) зазнають ~50% тайм-аутів TCP. ICMP проходить періодично, і команди застосунків підозрюють втрату зворотних пакетів на парі Nexus vPC `N9K-1/N9K-2`.',
        reportedTopology:
          '`FW-A (10.254.1.2)` (автономний, без синхронізації стану з `FW-B`) -> `N9K-1` + `N9K-2` (`vpc domain 15`, `peer-gateway` ON) <- `FW-B (10.254.2.2)`; `Web-VIP` за `Po15` vPC.',
        initialConstraints:
          'Збережіть резервування транзитних екранів; доведіть, чи справний Nexus vPC, і зʼясуйте, чому обриваються TCP-сесії при розходженні прямого і зворотного шляхів.'
      },
      stage2Probes: [
        {
          id: 'nx292-p1',
          label: 'Звірити пряму й зворотну маршрутизацію на `N9K-1/2`, стан `vpc` та лічильники сесій на `FW-A`/`FW-B`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): Nexus vPC на 100% справний! Вхідний `TCP SYN` іде через `FW-A`, а відповідь `SYN-ACK` веб-сервера балансується по 2-шляховому ECMP (`*via FW-A`, `*via FW-B`) на `FW-B`! Оскільки `FW-A` і `FW-B` є stateful-екранами БЕЗ синхронізації сесій, `FW-B` відкидає `SYN-ACK` (`no matching SYN`), маскуючись під збій vPC!'
        },
        {
          id: 'nx292-p2',
          label: 'Перевірити лічильники помилок `Po15` і `show vpc statistics vpc 15` на `N9K-1/2`',
          analysis:
            'Доводить нуль втрат vPC/L2 на `N9K-1` та `N9K-2`; ICMP проходив частіше, бо не має строгої stateful перевірки TCP `SYN-ACK`.'
        },
        {
          id: 'nx292-p3',
          label: 'Перевірити `show hsrp brief` на `N9K-1` і `N9K-2`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): HSRP справний; втрати стаються північніше на несинхронізованих міжмережевих екранах через асиметричний ECMP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx292-h1',
          label: 'Nexus vPC `N9K-2` відкидає зворотні `SYN-ACK` на peer-link `Po1` через несправний `peer-gateway`.',
          feedback:
            'Спростовано: `vPC loop avoidance drops: 0`, `peer-gateway: Enabled`, а `FW-B` прямо фіксує `284 190` stateful-відкидань `SYN-ACK without SYN`.'
        },
        {
          id: 'nx292-h2',
          label: 'Мережеві карти веб-серверів ESXi мають дублікати IP-адрес.',
          feedback:
            'Спростовано: локальний трафік усередині ЦОД працює на 100%; збоять лише сесії через несинхронізовані `FW-A`/`FW-B`.'
        },
        {
          id: 'nx292-h3',
          label: 'Nexus vPC справний, а несинхронізовані stateful-екрани `FW-A` і `FW-B` відкидають асиметричні зворотні `SYN-ACK`, спричинені 2-шляховим ECMP між незалежними екранами без синхронізації станів.',
          feedback:
            'Точний збіг: `0` втрат vPC разом із `284 190` відкидань `SYN-ACK without matching SYN` на `FW-B` доводить асиметрію верхнього екрана.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx292-a1',
            label: 'Вимкнути `peer-switch` і `peer-gateway` у `vpc domain 15`.',
            feedback:
              'Шкідливо й нерелевантно: Nexus vPC справний, а вимкнення `peer-gateway` створить реальні втрати L2/L3, не вирішивши асиметрію екранів.'
          },
          {
            id: 'nx292-a2',
            label: 'Усунути асиметрію stateful-екранів: або ввімкнути HA-синхронізацію станів / Active-Passive HA на `FW-A`/`FW-B`, або налаштувати детерміновану симетричну маршрутизацію (надати перевагу `FW-A` через BGP Local-Pref/MED чи метрику OSPF, залишивши `FW-B` теплим резервом), щоб `SYN` і `SYN-ACK` ішли через один екран.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює симетрію stateful-шляху (`SYN` і `SYN-ACK` на одному екрані або синхронізація HA) і повністю знімає 50% тайм-аутів TCP.'
          },
          {
            id: 'nx292-a3',
            label: 'Вимкнути перевірку стану TCP (`no tcp-state-check`) на `FW-A` та `FW-B`.',
            feedback:
              'Грубе порушення безпеки: відключення stateful-інспекції руйнує периметровий захист.'
          }
        ],
        preconditions: [
          'Узгодьте з командою безпеки, чи підтримують `FW-A`/`FW-B` синхронізацію сесій Active/Active, Active/Passive HA або симетричну пріоритизацію маршрутів.',
          'Переконайтеся, що канал `FW-A` витримає повне штатне навантаження веб-рівня при схемі Active/Standby.'
        ],
        riskWarning:
          'Зміна BGP Local-Pref або метрики OSPF на `N9K-1`/`N9K-2` переведе активні потоки з `FW-B` на `FW-A`, що може коротко скинути давні асиметричні сесії під час перемикання.',
        preventionSummary:
          'Ніколи не вмикайте ECMP через кілька stateful-екранів без перевіреної синхронізації сесій (або детермінованих метрик Active/Standby / SNAT), і перевіряйте `show vpc statistics` до звинувачення vPC.'
      }
    },
    pl: {
      title: 'Połączenia TCP warstwy WWW losowo wygasają wyłącznie przy routingu przez parę leaf DC',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Klienci zewnętrzni łączący się z warstwą WWW (`10.150.0.50`) przez parę niezależnych zapór tranzytowych (`FW-A`, `FW-B`) doświadczają ~50% przekroczeń czasu TCP. Ping ICMP działa zmiennie, a zespoły aplikacji podejrzewają gubienie pakietów zwrotnych przez parę Nexus vPC `N9K-1/N9K-2`.',
        reportedTopology:
          '`FW-A (10.254.1.2)` (samodzielna, bez synchronizacji sesji z `FW-B`) -> `N9K-1` + `N9K-2` (`vpc domain 15`, `peer-gateway` ON) <- `FW-B (10.254.2.2)`; `Web-VIP` za `Po15` vPC.',
        initialConstraints:
          'Zachowaj redundancję zapór tranzytowych; udowodnij, czy Nexus vPC jest zdrowy, i ustal, dlaczego sesje TCP zrywają się przy rozjeździe ścieżek tam i z powrotem.'
      },
      stage2Probes: [
        {
          id: 'nx292-p1',
          label: 'Porównaj routing tam i z powrotem na `N9K-1/2`, stan `vpc` oraz liczniki odrzuceń sesji na `FW-A`/`FW-B`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): Nexus vPC działa w 100% poprawnie! Przychodzący `TCP SYN` wchodzi przez `FW-A`, a odpowiedź `SYN-ACK` serwera WWW trafia przez 2-ścieżkowy ECMP (`*via FW-A`, `*via FW-B`) na `FW-B`! Ponieważ `FW-A` i `FW-B` są zaporami stanowymi BEZ synchronizacji sesji, `FW-B` odrzuca `SYN-ACK` (`no matching SYN`), pozorując awarię vPC!'
        },
        {
          id: 'nx292-p2',
          label: 'Sprawdź liczniki błędów `Po15` oraz `show vpc statistics vpc 15` na `N9K-1/2`',
          analysis:
            'Dowodzi zera odrzuceń vPC/L2 na `N9K-1` i `N9K-2`; bezstanowy ICMP przechodził częściej tam, gdzie stanowa kontrola TCP `SYN-ACK` blokowała ruch asymetryczny.'
        },
        {
          id: 'nx292-p3',
          label: 'Sprawdź `show hsrp brief` na `N9K-1` i `N9K-2`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): HSRP jest sprawny; odrzucenia następują powyżej na niezsynchronizowanych zaporach stanowych przy asymetrycznym ECMP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx292-h1',
          label: 'Nexus vPC `N9K-2` odrzuca powrotne ramki `SYN-ACK` na peer-linku `Po1` przez uszkodzony `peer-gateway`.',
          feedback:
            'Obalone: `vPC loop avoidance drops: 0`, `peer-gateway: Enabled`, a `FW-B` jawnie loguje `284 190` odrzuceń `SYN-ACK without SYN`.'
        },
        {
          id: 'nx292-h2',
          label: 'Karty NIC serwerów WWW ESXi mają zduplikowane adresy IP.',
          feedback:
            'Obalone: ruch lokalny w obrębie DC działa w 100%; zawodzą wyłącznie przepływy przechodzące przez niezsynchronizowaną parę `FW-A`/`FW-B`.'
        },
        {
          id: 'nx292-h3',
          label: 'Nexus vPC jest zdrowy, natomiast niezsynchronizowane zapory stanowe `FW-A` i `FW-B` odrzucają asymetryczne zwrotne pakiety `SYN-ACK` powstałe przez 2-ścieżkowy ECMP bez synchronizacji stanu sesji.',
          feedback:
            'Dokładne dopasowanie: `0` strat vPC w połączeniu z `284 190` odrzuceń `SYN-ACK without matching SYN` na `FW-B` dowodzi asymetrii zapór powyżej vPC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx292-a1',
            label: 'Wyłącz `peer-switch` oraz `peer-gateway` w `vpc domain 15`.',
            feedback:
              'Szkodliwe i nietrafione: Nexus vPC działa bez zarzutu, a wyłączenie `peer-gateway` wywoła realne straty L2/L3 bez naprawy asymetrii zapór.'
          },
          {
            id: 'nx292-a2',
            label: 'Usuń asymetrię zapór stanowych: włącz synchronizację stanu HA / tryb Active-Passive na `FW-A`/`FW-B` LUB wymuś deterministyczną symetrię tras (preferuj `FW-A` przez BGP Local-Pref/MED lub metrykę OSPF, zostawiając `FW-B` jako ciepły zapas), aby `SYN` i `SYN-ACK` szły przez tę samą zaporę.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca stanową symetrię ścieżki (`SYN` i `SYN-ACK` przez tę samą zaporę lub synchronizacja HA), eliminując 50% błędów TCP.'
          },
          {
            id: 'nx292-a3',
            label: 'Wyłącz stanową inspekcję TCP (`no tcp-state-check`) na `FW-A` i `FW-B`.',
            feedback:
              'Poważny antywzorzec bezpieczeństwa: wyłączenie kontroli stanu TCP osłabia ochronę obwodową.'
          }
        ],
        preconditions: [
          'Uzgodnij z zespołem bezpieczeństwa, czy `FW-A`/`FW-B` wspierają synchronizację sesji Active/Active, klaster Active/Passive HA, czy deterministyczną preferencję tras.',
          'Potwierdź, że `FW-A` udźwignie 100% normalnego ruchu WWW w modelu Active/Standby.'
        ],
        riskWarning:
          'Zmiana BGP Local-Pref lub kosztu OSPF na `N9K-1`/`N9K-2` przeniesie przepływy z `FW-B` na `FW-A`, co może chwilowo zresetować istniejące długotrwałe sesje w trakcie zbieżności.',
        preventionSummary:
          'Nigdy nie stosuj ECMP przez wiele zapór stanowych bez zweryfikowanej synchronizacji sesji (lub deterministycznych metryk Active/Standby / SNAT) i sprawdzaj `show vpc statistics` przed oskarżeniem vPC.'
      }
    }
  });

  // 293. Cross-layer: hardware ASIC CoPP punt policing drop affecting OSPF/LACP
  addSim({
    id: 'nexus-sim-293',
    topicRef: 'cisco/nx5d2a-nxos-process-system-health',
    en: {
      title: 'Control-Plane Protocols Flap Simultaneously During Unicast Flood Event Despite Low Switch CPU',
      severity: 'P1 - Critical',
      stage1: {
        ticketSummary:
          'Whenever an imaging server bursts heavy ARP/IP-options or unknown-protocol traffic into VLAN 400 on `N9K-LEAF-10`, both OSPF adjacencies and LACP port-channels flap intermittently even though `show processes cpu` reports CPU utilization stays under 18%.',
        reportedTopology:
          '`Imaging-Pod` (`VLAN 400`, noisy host burst) -> `N9K-LEAF-10` (`CloudScale ASIC CoPP` -> Supervisor CPU) <-> `Spine-01/02` (OSPF) & `Po10–Po20` (LACP).',
        initialConstraints:
          'Never disable Control Plane Policing (`CoPP`) globally (which would crash the switch supervisor under flood); isolate which hardware CoPP punt class is starving OSPF/LACP.'
      },
      stage2Probes: [
        {
          id: 'nx293-p1',
          label: 'Run `show policy-map interface control-plane` and check `violate` / `dropped` counters per CoPP class',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'show policy-map interface control-plane | include class-map|conformed|violated|dropped\nshow hardware rate-limiter',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'N9K-LEAF-10# show policy-map interface control-plane | include class-map|violated|dropped\n' +
            '  class-map copp-system-p-class-critical\n' +
            '    conformed 412000 bytes; dropped 0 bytes\n' +
            '  class-map copp-system-p-class-l2-default\n' +
            '    conformed 184000 bytes; violated 49182000 bytes; dropped 49182000 bytes\n' +
            '  class-map copp-system-p-class-important\n' +
            '    conformed 92000 bytes; violated 14820000 bytes; dropped 14820000 bytes\n' +
            '! Custom modified CoPP policy placed OSPF + IP-options into shared class-important (500 kbps) and LACP into class-l2-default (100 kbps)!',
          analysis:
            'High-signal isolation (+2 min MTTR): A customized CoPP policy collapsed `OSPF` into `class-important` alongside noisy `IP-options/IGMP` and left `LACP` in `class-l2-default` at just `100 kbps`! During the imaging flood, CloudScale ASIC hardware punt policers drop OSPF Hellos and LACP PDUs BEFORE they ever reach the NX-OS CPU—explaining why CPU stays at 18% while protocols flap!'
        },
        {
          id: 'nx293-p2',
          label: 'Inspect `show copp status` and compare `class-map` ACLs against Cisco Nexus default `copp-system-p-policy-strict`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'show copp status\nshow class-map copp-system-p-class-critical\nshow class-map copp-system-p-class-l2-default',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'COPP policy: custom-copp-legacy (modified from strict template)\n' +
            'copp-system-p-class-critical: matches BGP only (OSPF & LACP removed/demoted!)',
          analysis:
            'Confirms a legacy custom CoPP edit demoted OSPF and LACP out of protected `critical` / dedicated `l2-control` classes into shared lower-rate classes.'
        },
        {
          id: 'nx293-p3',
          label: 'Check `show processes cpu history` on `N9K-LEAF-10`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'show processes cpu history',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Max CPU over 60 min: 18% (Supervisor CPU protected by hardware CoPP policer)',
          analysis:
            'Low-signal detour (+5 min MTTR): Low CPU actually proves CoPP hardware rate-limiting is actively dropping traffic before CPU; inspect `show policy-map interface control-plane` to see which classes are dropping.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx293-h1',
          label: 'Hardware ASIC CoPP punt policing (`custom-copp-legacy`) demoted OSPF and LACP into shared low-rate classes (`class-important` / `class-l2-default`), causing noisy host bursts to starve and drop OSPF Hellos and LACP PDUs in hardware while keeping CPU at 18%.',
          isCorrect: true,
          feedback:
            'Exact match: `dropped 49.1M` / `14.8M bytes` in `class-l2-default` and `class-important` with `0` drops in `critical` explains why CPU stays low while OSPF and LACP drop in ASIC.'
        },
        {
          id: 'nx293-h2',
          label: 'Supervisor module DRAM fault is causing OSPF and LACP processes to crash silently.',
          isCorrect: false,
          feedback:
            'Disproved: `show processes cpu` is stable, zero core files exist, and CoPP `violated` counters confirm ASIC punt drops.'
        },
        {
          id: 'nx293-h3',
          label: 'VLAN 400 MTU mismatch caused OSPF and LACP to drop.',
          isCorrect: false,
          feedback:
            'Disproved: LACP PDUs are tiny 128-byte L2 frames and only fail during VLAN 400 punt floods.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx293-a1',
            label: 'Remove CoPP completely (`no control-plane service-policy input`) so no control packets are ever dropped.',
            isSafe: false,
            feedback:
              'Violates constraint and dangerous: without hardware CoPP protection, the next flood or DoS burst saturates the supervisor CPU and crashes the switch.'
          },
          {
            id: 'nx293-a2',
            label: 'Raise `storm-control` on `Eth1/49` spine uplinks only.',
            isSafe: false,
            feedback:
              'Misdirected: the noisy IP-options/ARP burst enters from VLAN 400 host ports, and the root flaw is misclassified OSPF/LACP inside the CoPP policy.'
          },
          {
            id: 'nx293-a3',
            label: 'Restore Cisco default `copp profile strict` (`setup` / `copp profile strict`) or isolate OSPF + LACP into dedicated high-priority `copp-system-p-class-critical` / `l2-control` hardware queues separate from noisy `ip-options`/`default` traffic, plus apply `storm-control` and `no ip redirects` / ACLs on VLAN 400 host ports.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores hardware CoPP queue isolation so critical control-plane protocols (BGP, OSPF, BFD, LACP, STP) sit in protected queues impervious to noisy host punt floods.'
          }
        ],
        preconditions: [
          'Verify `hardware access-list tcam region` / CoPP policy compatibility on `N9K-LEAF-10` before applying `copp profile strict`.',
          'Check `show policy-map interface control-plane` before and after to confirm zero unintended drops on legitimate management/telemetry protocols.'
        ],
        riskWarning:
          'Applying `copp profile strict` updates ASIC punt policers immediately and may briefly tighten rates on uncategorized punt traffic (e.g. traceroute/TTL=1); schedule inside an operational change step and confirm `BGP`/`OSPF`/`LACP` stay stable.',
        fixCommands:
          'configure terminal\n' +
          ' copp profile strict\n' +
          'end\n' +
          '! Also mitigate noisy host flood at ingress VLAN 400 edge ports:\n' +
          'configure terminal\n' +
          ' interface Ethernet1/20\n' +
          '  storm-control broadcast level 2.00\n' +
          '  storm-control multicast level 2.00\n' +
          'end',
        rollbackCommands:
          'configure terminal\n' +
          ' control-plane\n' +
          '  service-policy input custom-copp-legacy\n' +
          'end',
        verificationOutput:
          '# Simulated evidence\n' +
          'N9K-LEAF-10# show copp status\n' +
          'Policy-map attached to the control-plane: copp-system-p-policy-strict\n' +
          'N9K-LEAF-10# show policy-map interface control-plane | include class-map|violated|dropped\n' +
          '  class-map copp-system-p-class-critical\n' +
          '    conformed 684000 bytes; dropped 0 bytes\n' +
          '  class-map copp-system-p-class-l2-control\n' +
          '    conformed 212000 bytes; dropped 0 bytes',
        preventionSummary:
          'Keep `copp profile strict` standard across all Nexus leaves (never mix OSPF/BGP/LACP/BFD with noisy `ip-options` or `default` punt classes) and alert on any non-zero `violated`/`dropped` counters in `critical` or `l2-control` CoPP classes.'
      }
    },
    uk: {
      title: 'Протоколи control plane падають одночасно під час сплеску unicast-флуду попри низький CPU комутатора',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Щоразу, коли сервер розгортання образів створює сплеск пакетів ARP/IP-options у VLAN 400 на `N9K-LEAF-10`, одночасно рвуться сусідства OSPF і port-channel LACP, хоча `show processes cpu` показує завантаження CPU нижче 18%.',
        reportedTopology:
          '`Imaging-Pod` (`VLAN 400`, сплески хоста) -> `N9K-LEAF-10` (`CloudScale ASIC CoPP` -> Supervisor CPU) <-> `Spine-01/02` (OSPF) та `Po10–Po20` (LACP).',
        initialConstraints:
          'Ніколи не вимикайте Control Plane Policing (`CoPP`) глобально (це перевантажить і покладе супервізор під флудом); визначте, який апаратний клас CoPP обрізає OSPF і LACP.'
      },
      stage2Probes: [
        {
          id: 'nx293-p1',
          label: 'Виконати `show policy-map interface control-plane` і перевірити лічильники `violated` / `dropped` по класах CoPP',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): кастомна політика CoPP обʼєднала `OSPF` у `class-important` разом із шумним `IP-options/IGMP`, а `LACP` залишила в `class-l2-default` на `100 кбіт/с`! Під час флуду апаратні обмежувачі CoPP в ASIC відкидають OSPF Hello та LACPDU ДО потрапляння на CPU — тому CPU залишається на 18%, а протоколи падають!'
        },
        {
          id: 'nx293-p2',
          label: 'Перевірити `show copp status` і класи ACL порівняно зі стандартним `copp-system-p-policy-strict`',
          analysis:
            'Підтверджує, що застаріла ручна правка CoPP винесла OSPF та LACP із захищених черг `critical` / `l2-control` у спільні низькошвидкісні класи.'
        },
        {
          id: 'nx293-p3',
          label: 'Перевірити `show processes cpu history` на `N9K-LEAF-10`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): низький CPU якраз підтверджує, що апаратний CoPP скидає пакети ще до CPU; шукайте конкретні класи з втратами в `show policy-map interface control-plane`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx293-h1',
          label: 'Апаратне обмеження ASIC CoPP (`custom-copp-legacy`) перемістило OSPF і LACP у спільні низькошвидкісні класи (`class-important` / `class-l2-default`), через що шумний сплеск від хоста переповнив чергу й відкидав OSPF Hello та LACPDU в ASIC при 18% CPU.',
          feedback:
            'Точний збіг: `dropped 49.1M` / `14.8M bytes` у `class-l2-default` та `class-important` за `0` втрат у `critical` пояснює низький CPU і одночасне падіння OSPF та LACP.'
        },
        {
          id: 'nx293-h2',
          label: 'Несправність памʼяті DRAM модуля супервізора спричиняє мовчазне падіння процесів OSPF і LACP.',
          feedback:
            'Спростовано: CPU стабільний, файлів дампів немає, а лічильники `violated` CoPP прямо фіксують скидання на вході CPU.'
        },
        {
          id: 'nx293-h3',
          label: 'Невідповідність MTU у VLAN 400 зірвала OSPF і LACP.',
          feedback:
            'Спростовано: кадри LACPDU мають лише 128 байт і падають виключно під час флуду на control plane у VLAN 400.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx293-a1',
            label: 'Повністю вимкнути CoPP (`no control-plane service-policy input`), щоб жодні службові пакети не відкидалися.',
            feedback:
              'Порушує обмеження й небезпечно: без апаратного захисту CoPP наступний флуд перевантажить CPU супервізора і покладе комутатор.'
          },
          {
            id: 'nx293-a2',
            label: 'Підвищити `storm-control` лише на аплінках до spine `Eth1/49`.',
            feedback:
              'Хибний напрямок: сплеск надходить від портів хостів у VLAN 400, а коренева помилка — у класифікації OSPF/LACP всередині політики CoPP.'
          },
          {
            id: 'nx293-a3',
            label: 'Повернути стандартний профіль Cisco `copp profile strict` (або виділити OSPF і LACP у захищені черги `copp-system-p-class-critical` / `l2-control` окремо від шумного трафіку `ip-options`/`default`), а також додати `storm-control` на порти хостів VLAN 400.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює апаратну ізоляцію черг CoPP, захищаючи BGP, OSPF, BFD, LACP та STP від сплесків хостів.'
          }
        ],
        preconditions: [
          'Перевірте сумісність CoPP / ресурсів TCAM на `N9K-LEAF-10` перед застосуванням `copp profile strict`.',
          'Порівняйте `show policy-map interface control-plane` до і після, щоб переконатися у відсутності небажаних втрат для керування/телеметрії.'
        ],
        riskWarning:
          'Застосування `copp profile strict` негайно перебудовує апаратні ліміти punt в ASIC; виконуйте у вікні змін і перевірте стабільність `BGP`/`OSPF`/`LACP`.',
        preventionSummary:
          'Використовуйте стандартний `copp profile strict` на всіх Nexus leaf (не змішуйте OSPF/BGP/LACP/BFD із шумним трафіком `ip-options`/`default`) та налаштуйте алерти на `violated`/`dropped` у критичних класах CoPP.'
      }
    },
    pl: {
      title: 'Protokoły control plane zrywają się jednocześnie podczas fali floodingu unicast mimo niskiego CPU przełącznika',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Za każdym razem, gdy serwer wdrażania obrazów generuje gwałtowny ruch ARP/IP-options w VLAN 400 na `N9K-LEAF-10`, jednocześnie zrywają się sąsiedztwa OSPF oraz port-channele LACP, mimo że `show processes cpu` wskazuje użycie CPU poniżej 18%.',
        reportedTopology:
          '`Imaging-Pod` (`VLAN 400`, zakłócenia z hosta) -> `N9K-LEAF-10` (`CloudScale ASIC CoPP` -> Supervisor CPU) <-> `Spine-01/02` (OSPF) & `Po10–Po20` (LACP).',
        initialConstraints:
          'Nigdy nie wyłączaj Control Plane Policing (`CoPP`) globalnie (doprowadzi to do przeciążenia i zawieszenia supervisora podczas fali ruchu); ustal, która klasa sprzętowa CoPP głodzi OSPF i LACP.'
      },
      stage2Probes: [
        {
          id: 'nx293-p1',
          label: 'Uruchom `show policy-map interface control-plane` i sprawdź liczniki `violated` / `dropped` dla klas CoPP',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zmodyfikowana polityka CoPP umieściła `OSPF` w `class-important` razem z hałaśliwym `IP-options/IGMP`, a `LACP` zostawiła w `class-l2-default` na `100 kbps`! Podczas fali ruchu sprzętowe limitery CoPP w ASIC odrzucają OSPF Hello i LACPDU ZANIM dotrą do CPU — stąd niskie 18% CPU przy zrywaniu protokołów!'
        },
        {
          id: 'nx293-p2',
          label: 'Sprawdź `show copp status` i klasy ACL w porównaniu do standardowej polityki `copp-system-p-policy-strict`',
          analysis:
            'Potwierdza, że stara ręczna modyfikacja CoPP zdegradowała OSPF i LACP z chronionych kolejek `critical` / `l2-control` do wspólnych klas niskoprzepustowych.'
        },
        {
          id: 'nx293-p3',
          label: 'Sprawdź `show processes cpu history` na `N9K-LEAF-10`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): niskie CPU potwierdza, że to sprzętowy CoPP odrzuca pakiety przed CPU; właściwe dowody znajdują się w `show policy-map interface control-plane`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'nx293-h1',
          label: 'Sprzętowe limitowanie ASIC CoPP (`custom-copp-legacy`) zdegradowało OSPF i LACP do wspólnych klas o niskim limicie (`class-important` / `class-l2-default`), przez co fale ruchu hostów wysycają kolejkę i odrzucają OSPF Hello oraz LACPDU w ASIC przy 18% CPU.',
          feedback:
            'Dokładne dopasowanie: `dropped 49.1M` / `14.8M bytes` w `class-l2-default` i `class-important` przy `0` strat w `critical` wyjaśnia niskie CPU i jednoczesne zrywanie OSPF oraz LACP.'
        },
        {
          id: 'nx293-h2',
          label: 'Usterka pamięci DRAM modułu supervisora powoduje ciche wyłączanie procesów OSPF i LACP.',
          feedback:
            'Obalone: użycie CPU jest stabilne, brak zrzutów awaryjnych, a liczniki `violated` CoPP wprost wykazują odrzucenia na wejściu do CPU.'
        },
        {
          id: 'nx293-h3',
          label: 'Niezgodność MTU w sieci VLAN 400 przerwała działanie OSPF i LACP.',
          feedback:
            'Obalone: ramki LACPDU mają tylko 128 bajtów i zawodzą wyłącznie podczas fal ruchu kierowanego do control plane w VLAN 400.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'nx293-a1',
            label: 'Usuń całkowicie CoPP (`no control-plane service-policy input`), aby żadne pakiety sterujące nie były odrzucane.',
            feedback:
              'Narusza ograniczenie i jest groźne: bez sprzętowej ochrony CoPP kolejna fala ruchu lub atak DoS wysyci CPU supervisora i zawiesi przełącznik.'
          },
          {
            id: 'nx293-a2',
            label: 'Zwiększ `storm-control` wyłącznie na uplinkach do spine `Eth1/49`.',
            feedback:
              'Nietrafione: fala ruchu wchodzi z portów hostów w VLAN 400, a właściwą przyczyną jest błędna klasyfikacja OSPF/LACP wewnątrz polityki CoPP.'
          },
          {
            id: 'nx293-a3',
            label: 'Przywróć domyślny profil Cisco `copp profile strict` (lub wydziel OSPF i LACP do chronionych kolejek `copp-system-p-class-critical` / `l2-control` osobno od hałaśliwego ruchu `ip-options`/`default`), oraz dodaj `storm-control` na portach hostów w VLAN 400.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca sprzętową izolację kolejek CoPP, chroniąc BGP, OSPF, BFD, LACP i STP przed falami ruchu z hostów.'
          }
        ],
        preconditions: [
          'Zweryfikuj zgodność zasobów TCAM i CoPP na `N9K-LEAF-10` przed wdrożeniem `copp profile strict`.',
          'Sprawdź `show policy-map interface control-plane` przed i po zmianie, aby upewnić się co do braku niechcianych odrzuceń ruchu zarządzającego.'
        ],
        riskWarning:
          'Włączenie `copp profile strict` natychmiast przeładowuje sprzętowe limitery punt w ASIC; wdróż w oknie zmian i potwierdź stabilność `BGP`/`OSPF`/`LACP`.',
        preventionSummary:
          'Utrzymuj standardowy `copp profile strict` na wszystkich przełącznikach Nexus leaf (nigdy nie łącz OSPF/BGP/LACP/BFD z hałaśliwym ruchem `ip-options`/`default`) i alarmuj o niezerowych odrzuceniach w klasach krytycznych CoPP.'
      }
    }
  });
})();
