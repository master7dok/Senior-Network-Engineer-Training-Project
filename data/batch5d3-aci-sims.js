/**
 * Batch 5D.3 Cisco ACI 4-Stage Troubleshooting Scenarios (Scenarios 374–423)
 * 50 distinct, non-spoiler EuroForge enterprise incidents with EN + UK + PL overlays:
 *   374–378: Fabric & APIC incidents (5)
 *   379–386: Access Policy incidents (8)
 *   387–391: Tenant & BD incidents (5)
 *   392–399: Contract incidents (8)
 *   400–405: Endpoint Learning & Forwarding incidents (6)
 *   406–413: L3Out incidents (8)
 *   414–417: VMM & Service Integration incidents (4)
 *   418–420: Multi-Pod / Multi-Site incidents (3)
 *   421–423: Lifecycle & Operations incidents (3)
 *
 * Strictly synthetic RFC 1918 / RFC 5737 / RFC 6598 IPv4 ranges; 100% offline-compatible.
 * All CLI outputs and verification excerpts are simulated (Device tested: 0, Emulator tested: 0).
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
      vendorDomain: cfg.en.vendorDomain || 'Cisco ACI',
      stage1: cfg.en.stage1,
      stage2Probes: cfg.en.stage2Probes,
      stage3Hypotheses: cfg.en.stage3Hypotheses,
      stage4Remediation: cfg.en.stage4Remediation
    });

    for (const lang of ['uk', 'pl']) {
      const tr = cfg[lang];
      i18nRoot[lang].tshootSim[cfg.id] = {
        title: tr.title,
        vendorDomain: tr.vendorDomain || 'Cisco ACI',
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

  // 374. Fabric & APIC: Infra VLAN mismatch on newly racked APIC / leaf attachment
  addSim({
    id: 'aci-sim-374',
    en: {
      title: 'Replaced APIC-ALPHA-03 Node Fails Fabric Join After Motherboard Swap While Node 01/02 Stay Healthy',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Following an RMA chassis swap of `APIC-ALPHA-03` in `DC-ALPHA`, the new controller boots to `APIC` CLI and shows physical SFP link up to `ALPHA-LEAF-103` (`Eth1/1`) and `ALPHA-LEAF-104` (`Eth1/1`), yet it never joins the `Pod 1` cluster (`acidiag avread` lists only IDs `1` and `2` as `active`).',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.0.0.1`) & `APIC-ALPHA-02` (`10.0.0.2`) -> `ALPHA-LEAF-101/102`; replacement `APIC-ALPHA-03` (`VIC 1455` ports `2-1`/`2-2`) -> `ALPHA-LEAF-103` `Eth1/1` & `ALPHA-LEAF-104` `Eth1/1` (`Pod 1`, TEP pool `10.0.0.0/16`).',
        initialConstraints:
          'Do not reboot `APIC-ALPHA-01` or `APIC-ALPHA-02` and do not re-initialize the `Pod 1` fabric.'
      },
      stage2Probes: [
        {
          id: 'aci374-p1',
          label: 'Inspect LLDP neighbors, `acidiag avread`, and `/aci/config/fabric_setup.cfg` (or boot setup config) on `APIC-ALPHA-03` vs `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-03# acidiag avread\nAPIC-ALPHA-03# cat /data/techsupport/apic_setup_summary.txt\nALPHA-LEAF-103# show lldp neighbors interface eth1/1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-03# acidiag avread\n' +
            'Local appliance ID=3, TepAddr=10.0.0.3, InfraVlan=4093, PodId=1\n' +
            'Cluster of 3: 1(active=0), 2(active=0), 3(active=1)  [Isolated]\n' +
            'ALPHA-LEAF-103# show lldp neighbors interface eth1/1\n' +
            'Device ID: APIC-ALPHA-03  Port ID: eth2-1  Capability: R  Mgmt Addr: 10.250.0.13\n' +
            'ALPHA-LEAF-103# show vlan id 3967 extended | include Eth1/1\n' +
            '3967 infra-vlan  active  Eth1/1',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-LEAF-103` places the fabric infrastructure on `VLAN 3967` (`infra-vlan`), whereas the RMA `APIC-ALPHA-03` was staged during initial setup dialog with `InfraVlan=4093`. Tagged VIC subinterface frames from `APIC-ALPHA-03` never reach the `Pod 1` `10.0.0.0/16` infra VRF.'
        },
        {
          id: 'aci374-p2',
          label: 'Verify OOB ping from `APIC-ALPHA-01` (`10.250.0.11`) to `APIC-ALPHA-03` (`10.250.0.13`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# ping -c 3 10.250.0.13',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '3 packets transmitted, 3 received, 0% packet loss, time 1ms',
          analysis:
            'Confirms OOB IP reachability is healthy, isolating the split strictly to the in-band fabric infrastructure data/control plane (ACI APIC clustering runs over the fabric infra network, not OOB).'
        },
        {
          id: 'aci374-p3',
          label: 'Check `fabricNode` registration state for `ALPHA-LEAF-103` from `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# acidiag fnvread | grep 113',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '113  1  ALPHA-LEAF-103  SERIAL-FX3-113  10.0.16.65/32  leaf  active',
          analysis:
            'Low-signal detour (+5 min MTTR): `ALPHA-LEAF-103` is already `active` in `Pod 1` with TEP `10.0.16.65/32`; leaf discovery is not the issue.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci374-h1',
          label: '`APIC-ALPHA-03` was initialized with `InfraVlan=4093` instead of the `Pod 1` canonical `InfraVlan=3967`, preventing infra-TEP communication with `ALPHA-LEAF-103/104` and cluster quorum join.',
          isCorrect: true,
          feedback:
            'Confirmed: `acidiag avread` reports `InfraVlan=4093` on `APIC-ALPHA-03` while `ALPHA-LEAF-103` carries `infra-vlan` `3967`, blocking VIC infra discovery and cluster formation.'
        },
        {
          id: 'aci374-h2',
          label: '`ALPHA-LEAF-103` and `ALPHA-LEAF-104` failed to receive DHCP offers from `APIC-ALPHA-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `acidiag fnvread` shows `ALPHA-LEAF-103` (`Node 113`) is already `active` with TEP `10.0.16.65/32`.'
        },
        {
          id: 'aci374-h3',
          label: 'The OOB management gateway `10.250.0.1` is filtering APIC cluster TCP/UDP ports.',
          isCorrect: false,
          feedback:
            'Disproved: APIC cluster formation and shard replication run over the fabric Infra VLAN (`10.0.0.0/16`), never over the OOB management plane.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci374-a1',
            label: 'Change `ALPHA-LEAF-103` and `ALPHA-LEAF-104` fabric Infra VLAN to `4093` to match the RMA `APIC-ALPHA-03`.',
            isSafe: false,
            feedback:
              'Catastrophic: `InfraVlan` is fabric-wide and immutable without wiping the entire `Pod 1` fabric; altering leaf infra VLAN breaks `Pod 1` production.'
          },
          {
            id: 'aci374-a2',
            label: 'Run `acidiag touch setup` (or CIMC clean erase/re-setup) exclusively on the isolated `APIC-ALPHA-03`, reboot it, and re-enter the exact `Pod 1` bootstrap parameters (`Fabric Name`, `Pod ID=1`, `TEP=10.0.0.0/16`, `Infra VLAN=3967`, `Controller ID=3`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `InfraVlan` is set at APIC first-boot setup only; re-running setup on the isolated node 3 aligns its VIC infra subinterface to `VLAN 3967` so it joins `APIC-ALPHA-01/02` safely.'
          },
          {
            id: 'aci374-a3',
            label: 'Add `VLAN 4093` as a static path binding on `ALPHA-LEAF-103` `Eth1/1` in `TEN-PRODUCTION`.',
            isSafe: false,
            feedback:
              'Invalid: APIC fabric ports do not carry tenant `fvRsPathAtt` bindings, and tenant VLANs cannot substitute for the fabric Infra VLAN.'
          }
        ],
        preconditions: [
          'Confirm `APIC-ALPHA-01` and `APIC-ALPHA-02` report healthy majority quorum (`2` of `3` active, `data_layer` synced) before touching node `3`.',
          'Obtain the exact `Pod 1` bootstrap sheet (`Fabric Name`, `TEP Pool 10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, `Controller ID 3`).'
        ],
        riskWarning:
          'Verify `acidiag touch setup` is executed ONLY on the isolated replacement `APIC-ALPHA-03` console—running it on an active cluster member wipes that controller local database.',
        fixCommands:
          '! Execute ONLY on isolated replacement APIC-ALPHA-03 via CIMC console:\n' +
          'APIC-ALPHA-03# acidiag touch setup\n' +
          'APIC-ALPHA-03# reload\n' +
          '! During first-boot dialog supply exact Pod 1 values:\n' +
          '!   Cluster Size: 3 | Controller ID: 3 | Controller Name: APIC-ALPHA-03\n' +
          '!   Pod ID: 1 | TEP Pool: 10.0.0.0/16 | Infra VLAN: 3967 | GIPo: 225.0.0.0/15',
        rollbackCommands:
          '! If APIC-ALPHA-03 setup parameters are mistyped before quorum join:\n' +
          'APIC-ALPHA-03# acidiag touch clean\n' +
          'APIC-ALPHA-03# reload\n' +
          '! Existing Pod 1 (APIC-01/02) remains completely untouched',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# acidiag avread\n' +
          'Cluster of 3: 1(active=1), 2(active=1), 3(active=1)\n' +
          'APIC-ALPHA-01# moquery -c infraWiNode | egrep "id|addr|health"\n' +
          'id: 1  addr: 10.0.0.1  health: fully-fit\n' +
          'id: 2  addr: 10.0.0.2  health: fully-fit\n' +
          'id: 3  addr: 10.0.0.3  health: fully-fit',
        preventionSummary:
          'Standardize RMA APIC staging checklists with golden CIMC/setup parameter verification (`Infra VLAN 3967`, `TEP 10.0.0.0/16`) before cabling VIC ports to production leaves.'
      }
    },
    uk: {
      title: 'Замінений вузол APIC-ALPHA-03 не приєднується до фабрики після заміни плати, тоді як вузли 01/02 працюють стабільно',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після RMA-заміни шасі `APIC-ALPHA-03` у `DC-ALPHA` новий контролер завантажується до CLI `APIC`, має фізичні лінки SFP до `ALPHA-LEAF-103` (`Eth1/1`) та `ALPHA-LEAF-104` (`Eth1/1`), але не приєднується до кластера `Pod 1` (`acidiag avread` бачить активними лише ID `1` та `2`).',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.0.0.1`) та `APIC-ALPHA-02` (`10.0.0.2`) -> `ALPHA-LEAF-101/102`; замінений `APIC-ALPHA-03` (порти `VIC 1455` `2-1`/`2-2`) -> `ALPHA-LEAF-103` `Eth1/1` і `ALPHA-LEAF-104` `Eth1/1` (`Pod 1`, пул TEP `10.0.0.0/16`).',
        initialConstraints:
          'Не перезавантажуйте `APIC-ALPHA-01` або `APIC-ALPHA-02` і не переініціалізуйте фабрику `Pod 1`.'
      },
      stage2Probes: [
        {
          id: 'aci374-p1',
          label: 'Перевірити сусідів LLDP, `acidiag avread` і підсумок setup-конфігурації на `APIC-ALPHA-03` та `ALPHA-LEAF-103`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-LEAF-103` використовує `VLAN 3967` як `infra-vlan`, тоді як RMA-контролер `APIC-ALPHA-03` був ініціалізований із `InfraVlan=4093`. Теговані кадри VIC не потрапляють в інфраструктурний VRF `Pod 1`.'
        },
        {
          id: 'aci374-p2',
          label: 'Перевірити OOB-звʼязність `ping` з `APIC-ALPHA-01` (`10.250.0.11`) на `APIC-ALPHA-03` (`10.250.0.13`)',
          analysis:
            'Підтверджує справність OOB-мережі, локалізуючи проблему виключно у внутрішньофабричній мережі інфраструктури (кластеризація APIC працює через Infra VLAN, а не OOB).'
        },
        {
          id: 'aci374-p3',
          label: 'Перевірити стан реєстрації `fabricNode` для `ALPHA-LEAF-103` з `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `ALPHA-LEAF-103` уже в стані `active` у `Pod 1` із TEP `10.0.16.65/32`; проблема не у виявленні комутатора.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci374-h1',
          label: '`APIC-ALPHA-03` ініціалізовано з `InfraVlan=4093` замість канонічного для `Pod 1` значення `InfraVlan=3967`, що блокує звʼязок infra-TEP із `ALPHA-LEAF-103/104` та приєднання до кворуму.',
          feedback:
            'Підтверджено: `acidiag avread` показує `InfraVlan=4093` на `APIC-ALPHA-03`, тоді як `ALPHA-LEAF-103` має `infra-vlan` `3967`.'
        },
        {
          id: 'aci374-h2',
          label: '`ALPHA-LEAF-103` та `ALPHA-LEAF-104` не отримали DHCP-відповідей від `APIC-ALPHA-01`.',
          feedback:
            'Спростовано: `acidiag fnvread` підтверджує статус `active` для `ALPHA-LEAF-103` (`Node 113`) з TEP `10.0.16.65/32`.'
        },
        {
          id: 'aci374-h3',
          label: 'Шлюз OOB-менеджменту `10.250.0.1` фільтрує кластерні порти APIC.',
          feedback:
            'Спростовано: формування кластера APIC і реплікація шардів відбуваються через фабричний Infra VLAN (`10.0.0.0/16`), а не через OOB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci374-a1',
            label: 'Змінити фабричний Infra VLAN на `ALPHA-LEAF-103` і `ALPHA-LEAF-104` на `4093` під новий `APIC-ALPHA-03`.',
            feedback:
              'Катастрофічно: `InfraVlan` є незмінним параметром усієї фабрики; спроба його зміни зруйнує продакшн `Pod 1`.'
          },
          {
            id: 'aci374-a2',
            label: 'Виконати `acidiag touch setup` виключно на ізольованому `APIC-ALPHA-03`, перезавантажити його й ввести точні параметри `Pod 1` (`Pod ID=1`, `TEP=10.0.0.0/16`, `Infra VLAN=3967`, `Controller ID=3`).',
            feedback:
              'Затверджене детерміноване виправлення: повторний setup на ізольованому вузлі 3 вирівнює сабінтерфейс VIC на `VLAN 3967` і безпечно вводить контролер у кворум `APIC-ALPHA-01/02`.'
          },
          {
            id: 'aci374-a3',
            label: 'Додати статичну привʼязку `VLAN 4093` на порт `Eth1/1` у `TEN-PRODUCTION` на `ALPHA-LEAF-103`.',
            feedback:
              'Неприпустимо: порти фабрики APIC не підтримують тенантних `fvRsPathAtt`, і тенантний VLAN не може замінити Infra VLAN.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `APIC-ALPHA-01` і `APIC-ALPHA-02` тримають здоровий кворум більшості (`2` з `3` активні) до початку робіт на вузлі `3`.',
          'Підготуйте точні параметри розгортання `Pod 1` (`Fabric Name`, `TEP Pool 10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, `Controller ID 3`).'
        ],
        riskWarning:
          'Виконуйте `acidiag touch setup` ЛИШЕ на консолі ізольованого `APIC-ALPHA-03` — запуск на активному члені кластера зітре його локальну базу.',
        preventionSummary:
          'Стандартизуйте чеклисти RMA-підготовки APIC із перевіркою еталонних параметрів (`Infra VLAN 3967`, `TEP 10.0.0.0/16`) до підключення до робочих leaf-комутаторів.'
      }
    },
    pl: {
      title: 'Wymieniony węzeł APIC-ALPHA-03 nie dołącza do fabric po wymianie płyty głównej, gdy węzły 01/02 działają poprawnie',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po wymianie RMA obudowy `APIC-ALPHA-03` w `DC-ALPHA` nowy kontroler uruchamia się do CLI `APIC`, ma podniesione łącza SFP do `ALPHA-LEAF-103` (`Eth1/1`) i `ALPHA-LEAF-104` (`Eth1/1`), ale nie dołącza do klastra `Pod 1` (`acidiag avread` raportuje aktywne tylko ID `1` oraz `2`).',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.0.0.1`) i `APIC-ALPHA-02` (`10.0.0.2`) -> `ALPHA-LEAF-101/102`; nowy `APIC-ALPHA-03` (porty `VIC 1455` `2-1`/`2-2`) -> `ALPHA-LEAF-103` `Eth1/1` oraz `ALPHA-LEAF-104` `Eth1/1` (`Pod 1`, pula TEP `10.0.0.0/16`).',
        initialConstraints:
          'Nie restartuj `APIC-ALPHA-01` ani `APIC-ALPHA-02` i nie reinicjalizuj całego fabric `Pod 1`.'
      },
      stage2Probes: [
        {
          id: 'aci374-p1',
          label: 'Sprawdź sąsiadów LLDP, `acidiag avread` oraz podsumowanie konfiguracji startowej na `APIC-ALPHA-03` i `ALPHA-LEAF-103`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-LEAF-103` utrzymuje `VLAN 3967` jako `infra-vlan`, podczas gdy wymieniony `APIC-ALPHA-03` został zainicjowany z `InfraVlan=4093`. Tagowane ramki VIC nie trafiają do VRF infrastruktury `Pod 1`.'
        },
        {
          id: 'aci374-p2',
          label: 'Zweryfikuj łączność OOB `ping` z `APIC-ALPHA-01` (`10.250.0.11`) do `APIC-ALPHA-03` (`10.250.0.13`)',
          analysis:
            'Potwierdza poprawną komunikację OOB, zawężając usterkę do płaszczyzny infrastruktury fabric (klastrowanie APIC działa po Infra VLAN, a nie OOB).'
        },
        {
          id: 'aci374-p3',
          label: 'Sprawdź stan rejestracji `fabricNode` dla `ALPHA-LEAF-103` z `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `ALPHA-LEAF-103` jest już `active` w `Pod 1` z TEP `10.0.16.65/32`; problem nie dotyczy wykrywania przełącznika.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci374-h1',
          label: '`APIC-ALPHA-03` został zainicjowany z `InfraVlan=4093` zamiast kanonicznego dla `Pod 1` `InfraVlan=3967`, co blokuje komunikację infra-TEP z `ALPHA-LEAF-103/104` i dołączenie do kworum.',
          feedback:
            'Potwierdzone: `acidiag avread` wskazuje `InfraVlan=4093` na `APIC-ALPHA-03`, podczas gdy `ALPHA-LEAF-103` używa `infra-vlan` `3967`.'
        },
        {
          id: 'aci374-h2',
          label: '`ALPHA-LEAF-103` i `ALPHA-LEAF-104` nie otrzymały odpowiedzi DHCP z `APIC-ALPHA-01`.',
          feedback:
            'Obalone: `acidiag fnvread` pokazuje, że `ALPHA-LEAF-103` (`Node 113`) jest już `active` z TEP `10.0.16.65/32`.'
        },
        {
          id: 'aci374-h3',
          label: 'Brama zarządzania OOB `10.250.0.1` filtruje porty klastra APIC.',
          feedback:
            'Obalone: budowanie klastra APIC i replikacja shardów odbywają się w sieci Infra VLAN (`10.0.0.0/16`), nigdy w sieci OOB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci374-a1',
            label: 'Zmień Infra VLAN na `ALPHA-LEAF-103` i `ALPHA-LEAF-104` na `4093`, aby dopasować go do `APIC-ALPHA-03`.',
            feedback:
              'Katastrofalne: `InfraVlan` jest globalnym, niezmiennym parametrem fabric; jego zmiana wymagałaby przebudowy całego `Pod 1`.'
          },
          {
            id: 'aci374-a2',
            label: 'Uruchom `acidiag touch setup` wyłącznie na odizolowanym `APIC-ALPHA-03`, zrestartuj go i podaj dokładne parametry `Pod 1` (`Pod ID=1`, `TEP=10.0.0.0/16`, `Infra VLAN=3967`, `Controller ID=3`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: ponowny setup na odizolowanym węźle 3 ustawia podinterfejs VIC na `VLAN 3967` i bezpiecznie wprowadza kontroler do kworum.'
          },
          {
            id: 'aci374-a3',
            label: 'Dodaj statyczne powiązanie `VLAN 4093` na porcie `Eth1/1` w `TEN-PRODUCTION` na `ALPHA-LEAF-103`.',
            feedback:
              'Niepoprawne: porty fabric APIC nie przyjmują powiązań `fvRsPathAtt` tenanta, a VLAN tenanta nie zastąpi Infra VLAN.'
          }
        ],
        preconditions: [
          'Potwierdź, że `APIC-ALPHA-01` i `APIC-ALPHA-02` utrzymują zdrowe kworum większości (`2` z `3` aktywne) przed pracą na węźle `3`.',
          'Przygotuj dokładną kartę wdrożeniową `Pod 1` (`Fabric Name`, `TEP Pool 10.0.0.0/16`, `Infra VLAN 3967`, `GIPo 225.0.0.0/15`, `Controller ID 3`).'
        ],
        riskWarning:
          'Polecenie `acidiag touch setup` wykonaj WYŁĄCZNIE na konsoli odizolowanego `APIC-ALPHA-03` — użycie go na aktywnym członku klastra wyczyści jego lokalną bazę.',
        preventionSummary:
          'Wprowadź standardowe listy kontrolne RMA dla APIC z weryfikacją parametrów wzorcowych (`Infra VLAN 3967`, `TEP 10.0.0.0/16`) przed podłączeniem do przełączników leaf.'
      }
    }
  });

  // 375. Fabric & APIC: Leaf DHCP/discovery stall during expansion
  addSim({
    id: 'aci-sim-375',
    en: {
      title: 'Newly Cabled Leaf Node Fails to Appear in APIC Fabric Membership Pending List After Spine Uplinks Come Up',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Operations cabled a new expansion leaf (`ALPHA-LEAF-104` replacement chassis, `SERIAL-FX3-114`) with `100G` QSFP28 uplinks `Eth1/49-50` to `ALPHA-SPINE-101` (`Eth1/14`) and `ALPHA-SPINE-102` (`Eth1/14`). Optical DOM and link LEDs are green on all ends, yet `Node 114` never appears in `APIC` Fabric Membership (`fabricNodeIdentP` / `dhcpClient`).',
        reportedTopology:
          '`APIC-ALPHA-01/02/03` -> `ALPHA-LEAF-101/102` -> `ALPHA-SPINE-101/102` (`Eth1/14`) <-> new leaf `SERIAL-FX3-114` (`Eth1/49-50`, `Pod 1`).',
        initialConstraints:
          'Do not bounce `ALPHA-SPINE-101` or `ALPHA-SPINE-102` fabric links serving active production leaves `111–113`.'
      },
      stage2Probes: [
        {
          id: 'aci375-p1',
          label: 'Inspect LLDP neighbors, `show dhcp internal info` / `infra` interface status on `ALPHA-SPINE-101` `Eth1/14` and leaf console',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-SPINE-101# show lldp neighbors interface eth1/14\nALPHA-SPINE-101# show interface eth1/14 brief\nAPIC-ALPHA-01# moquery -c dhcpPool -f \'dhcp.Pool.id=="1"\'\nLEAF-CONSOLE# show dhcp client',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-SPINE-101# show interface eth1/14 brief\n' +
            'Eth1/14  --  eth  routed  up  none  100G(D)\n' +
            'ALPHA-SPINE-101# show lldp neighbors interface eth1/14\n' +
            'Capability codes: (R) Router, (B) Bridge  Total entries displayed: 0\n' +
            'LEAF-CONSOLE# show version | include bootflash|NXOS|ACI\n' +
            '  kickstart image file is: bootflash:///nxos.10.2.5.bin  [Standalone NX-OS Mode]',
          analysis:
            'High-signal isolation (+2 min MTTR): `Eth1/14` link is physically `up`, but `ALPHA-SPINE-101` sees zero ACI LLDP TLVs because the replacement switch booted into Standalone NX-OS image (`nxos.10.2.5.bin`) rather than ACI leaf software (`aci-n9000-dk9...`).'
        },
        {
          id: 'aci375-p2',
          label: 'Check `APIC-ALPHA-01` TEP pool free count (`dhcpClient` / `infraWiNode`)',
          signal: 'medium',
          mttrDeltaMin: 4,
          command: 'APIC-ALPHA-01# moquery -c dhcpClient | egrep "id|ip|nodeId"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c dhcpClient | egrep "id|ip|nodeId"\n' +
            'id: SERIAL-FX3-111  ip: 10.0.16.64/32  nodeId: 111\n' +
            'id: SERIAL-FX3-112  ip: 10.0.16.65/32  nodeId: 112\n' +
            'id: SERIAL-FX3-113  ip: 10.0.16.66/32  nodeId: 113\n' +
            '! 10.0.0.0/16 TEP pool has >60,000 free addresses',
          analysis:
            'Confirms TEP DHCP pool exhaustion is not occurring; `SERIAL-FX3-114` never sent an ACI Infra-VLAN DHCPDISCOVER.'
        },
        {
          id: 'aci375-p3',
          label: 'Pre-provision `Node ID 114` manually in `APIC` Fabric Membership',
          signal: 'low',
          mttrDeltaMin: 6,
          command: 'APIC-ALPHA-01# moquery -c fabricNodeIdentP -f \'fabric.NodeIdentP.nodeId=="114"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/controller/nodeidentpol/nodep-SERIAL-FX3-114\n' +
            'nodeId: 114  podId: 1  serial: SERIAL-FX3-114  [Waiting for DHCP]',
          analysis:
            'Low-signal detour (+6 min MTTR): pre-registering the serial number does not trigger discovery while the switch is running Standalone NX-OS.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci375-h1',
          label: 'The replacement chassis `SERIAL-FX3-114` booted a Standalone NX-OS image (`nxos.10.2.5.bin`) instead of an ACI Mode leaf image, so ACI LLDP fabric-discovery TLVs and Infra-VLAN DHCP never run.',
          isCorrect: true,
          feedback:
            'Confirmed: `show version` on the switch console shows `nxos.10.2.5.bin` (Standalone NX-OS) and `ALPHA-SPINE-101` receives zero ACI LLDP advertisements on `Eth1/14`.'
        },
        {
          id: 'aci375-h2',
          label: 'The `Pod 1` TEP pool `10.0.0.0/16` has run out of assignable IP addresses.',
          isCorrect: false,
          feedback:
            'Disproved: `10.0.0.0/16` has over 60,000 available TEP addresses and only nodes `111–113` are allocated.'
        },
        {
          id: 'aci375-h3',
          label: '`ALPHA-SPINE-101` `Eth1/14` has a disabled transceiver or laser fault.',
          isCorrect: false,
          feedback:
            'Disproved: `show interface eth1/14 brief` reports `up` at `100G(D)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci375-a1',
            label: 'Configure `switchport mode trunk` and `vlan 3967` manually in NX-OS CLI on `SERIAL-FX3-114` `Eth1/49-50`.',
            isSafe: false,
            feedback:
              'Ineffective: Standalone NX-OS lacks ACI policy/COOP/OpFlex/HAL daemons; it cannot join an APIC fabric without booting an ACI leaf image.'
          },
          {
            id: 'aci375-a2',
            label: 'Disconnect `Eth1/49-50` (or `shut` on the new box), convert `SERIAL-FX3-114` to the approved ACI leaf image (`aci-n9000-dk9...bin`) via loader/USB/TFTP with `setup-clean-config` (`write erase` + boot variable update), verify ACI boot, reconnect uplinks, and accept `Node 114` in `APIC` Fabric Membership.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: converts the N9K-C93180YC-FX3 chassis cleanly to ACI Mode so ACI LLDP and Infra-VLAN DHCP discovery complete automatically.'
          },
          {
            id: 'aci375-a3',
            label: 'Reload `ALPHA-SPINE-101` and `ALPHA-SPINE-102` to force DHCP relay re-initialization.',
            isSafe: false,
            feedback:
              'Violates operational constraint and risks dropping production leaf uplinks while leaving the root cause untouched.'
          }
        ],
        preconditions: [
          'Verify the exact APIC-compatible ACI leaf image version (`aci-n9000-dk9...`) already running on `ALPHA-LEAF-101..103`.',
          'Isolate `SERIAL-FX3-114` uplinks (`Eth1/49-50`) during NX-OS-to-ACI conversion to prevent STP/CDP/NX-OS frames on spine fabric ports.'
        ],
        riskWarning:
          'Converting from Standalone NX-OS to ACI erases all `bootflash:` NX-OS startup configs; ensure no residual configuration is needed before `write erase` / `boot aci`.',
        fixCommands:
          '! On isolated SERIAL-FX3-114 console (uplinks disconnected):\n' +
          'switch# copy usb1:aci-n9000-dk9.16.0.4c.bin bootflash:\n' +
          'switch# configure terminal\n' +
          'switch(config)# no boot nxos\n' +
          'switch(config)# boot aci bootflash:aci-n9000-dk9.16.0.4c.bin\n' +
          'switch(config)# copy running-config startup-config\n' +
          'switch# reload\n' +
          '! After ACI boot reaches (none)# prompt, reconnect Eth1/49-50 to Spine 101/102',
        rollbackCommands:
          '! If conversion must be aborted before fabric join:\n' +
          'loader> dir bootflash:\n' +
          'loader> boot nxos.10.2.5.bin',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# acidiag fnvread | grep 114\n' +
          '114  1  ALPHA-LEAF-104  SERIAL-FX3-114  10.0.16.67/32  leaf  active\n' +
          'ALPHA-SPINE-101# show lldp neighbors interface eth1/14\n' +
          'Device ID: ALPHA-LEAF-104  Port ID: Eth1/49  Capability: R,B',
        preventionSummary:
          'Mandate bench-staging verification (`show version` confirming ACI image + matching APIC release) for all RMA/expansion Nexus 9300 hardware prior to DC rack-and-stack.'
      }
    },
    uk: {
      title: 'Щойно підключений leaf-комутатор не зʼявляється у списку очікування Fabric Membership на APIC попри активні аплінки до spine',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Інженери змонтували новий leaf (`SERIAL-FX3-114` для `ALPHA-LEAF-104`) з `100G` QSFP28-аплінками `Eth1/49-50` до `ALPHA-SPINE-101` (`Eth1/14`) та `ALPHA-SPINE-102` (`Eth1/14`). Оптичний DOM та індикатори портів зелені з усіх боків, але `Node 114` не зʼявляється у `APIC` Fabric Membership.',
        reportedTopology:
          '`APIC-ALPHA-01/02/03` -> `ALPHA-LEAF-101/102` -> `ALPHA-SPINE-101/102` (`Eth1/14`) <-> новий leaf `SERIAL-FX3-114` (`Eth1/49-50`, `Pod 1`).',
        initialConstraints:
          'Не перезапускайте фабричні лінки `ALPHA-SPINE-101` або `ALPHA-SPINE-102`, які обслуговують робочі leaf `111–113`.'
      },
      stage2Probes: [
        {
          id: 'aci375-p1',
          label: 'Перевірити сусідів LLDP, стан інтерфейсу `Eth1/14` на `ALPHA-SPINE-101` і консоль нового комутатора',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): лінк `Eth1/14` фізично `up`, але `ALPHA-SPINE-101` не бачить жодних ACI LLDP TLV, оскільки шасі завантажилося в автономний образ NX-OS (`nxos.10.2.5.bin`), а не в ACI Mode.'
        },
        {
          id: 'aci375-p2',
          label: 'Перевірити вільний ресурс пулу TEP на `APIC-ALPHA-01` (`dhcpClient`)',
          analysis:
            'Підтверджує, що пул TEP не вичерпаний; `SERIAL-FX3-114` взагалі не надсилав DHCPDISCOVER в Infra VLAN.'
        },
        {
          id: 'aci375-p3',
          label: 'Попередньо зареєструвати `Node ID 114` вручну в `APIC` Fabric Membership',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): попередня реєстрація серійного номера не запускає виявлення, поки комутатор працює під Standalone NX-OS.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci375-h1',
          label: 'Замінне шасі `SERIAL-FX3-114` завантажило автономний образ NX-OS (`nxos.10.2.5.bin`) замість образу ACI Mode, тому LLDP-виявлення ACI та DHCP в Infra VLAN не працюють.',
          feedback:
            'Підтверджено: `show version` на консолі комутатора показує `nxos.10.2.5.bin`, а `ALPHA-SPINE-101` фіксує 0 сусідів LLDP на `Eth1/14`.'
        },
        {
          id: 'aci375-h2',
          label: 'У пулі TEP `10.0.0.0/16` для `Pod 1` закінчилися вільні IP-адреси.',
          feedback:
            'Спростовано: пул `10.0.0.0/16` має понад 60 000 вільних адрес, виділено лише вузли `111–113`.'
        },
        {
          id: 'aci375-h3',
          label: 'На `ALPHA-SPINE-101` `Eth1/14` вийшов з ладу оптичний трансивер.',
          feedback:
            'Спростовано: `show interface eth1/14 brief` показує стан `up` на `100G(D)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci375-a1',
            label: 'Налаштувати `switchport mode trunk` і `vlan 3967` вручну в CLI NX-OS на `SERIAL-FX3-114` `Eth1/49-50`.',
            feedback:
              'Неефективно: автономний NX-OS не має демонів політик, COOP та OpFlex ACI і не може увійти до фабрики без образу ACI.'
          },
          {
            id: 'aci375-a2',
            label: 'Відключити аплінки `Eth1/49-50`, конвертувати `SERIAL-FX3-114` у затверджений образ ACI leaf (`aci-n9000-dk9...bin`) з очищенням конфігурації NX-OS, завантажити в ACI Mode, повторно підключити аплінки й підтвердити `Node 114` у `APIC`.',
            feedback:
              'Затверджене детерміноване виправлення: чисто переводить шасі N9K-C93180YC-FX3 у режим ACI, після чого LLDP та Infra-VLAN DHCP проходять автоматично.'
          },
          {
            id: 'aci375-a3',
            label: 'Перезавантажити `ALPHA-SPINE-101` та `ALPHA-SPINE-102` для примусового перезапуску DHCP relay.',
            feedback:
              'Порушує обмеження та ризикує перервати роботу робочих leaf-комутаторів, не усуваючи причину.'
          }
        ],
        preconditions: [
          'Звірте точну версію образу ACI leaf (`aci-n9000-dk9...`), яка працює на `ALPHA-LEAF-101..103`.',
          'Ізолюйте аплінки `Eth1/49-50` на час конвертації з NX-OS в ACI, щоб уникнути сторонніх кадрів на портах spine.'
        ],
        riskWarning:
          'Конвертація з автономного NX-OS в ACI стирає стартову конфігурацію NX-OS; переконайтеся, що збережені файли не потрібні перед `boot aci`.',
        preventionSummary:
          'Впровадьте обовʼязкову стендову перевірку (`show version` з підтвердженням образу ACI відповідного релізу) для всього RMA/нового обладнання Nexus 9300 перед монтажем у стійку.'
      }
    },
    pl: {
      title: 'Nowo okablowany przełącznik leaf nie pojawia się na liście oczekiwania APIC Fabric Membership mimo podniesionych uplinków do spine',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Zespół podłączył nowy przełącznik leaf (`SERIAL-FX3-114` dla `ALPHA-LEAF-104`) uplinkami `100G` QSFP28 `Eth1/49-50` do `ALPHA-SPINE-101` (`Eth1/14`) i `ALPHA-SPINE-102` (`Eth1/14`). Poziomy optyczne DOM i diody linków świecą na zielono, lecz `Node 114` nie pojawia się w `APIC` Fabric Membership.',
        reportedTopology:
          '`APIC-ALPHA-01/02/03` -> `ALPHA-LEAF-101/102` -> `ALPHA-SPINE-101/102` (`Eth1/14`) <-> nowy leaf `SERIAL-FX3-114` (`Eth1/49-50`, `Pod 1`).',
        initialConstraints:
          'Nie restartuj łączy fabric na `ALPHA-SPINE-101` ani `ALPHA-SPINE-102` obsługujących produkcyjne przełączniki leaf `111–113`.'
      },
      stage2Probes: [
        {
          id: 'aci375-p1',
          label: 'Sprawdź sąsiadów LLDP, stan interfejsu `Eth1/14` na `ALPHA-SPINE-101` oraz konsolę nowego przełącznika',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): łącze `Eth1/14` jest fizycznie `up`, ale `ALPHA-SPINE-101` nie odbiera żadnych TLV LLDP ACI, ponieważ obudowa uruchomiła się w trybie Standalone NX-OS (`nxos.10.2.5.bin`) zamiast ACI Mode.'
        },
        {
          id: 'aci375-p2',
          label: 'Sprawdź wolne adresy w puli TEP na `APIC-ALPHA-01` (`dhcpClient`)',
          analysis:
            'Potwierdza brak wyczerpania puli TEP; `SERIAL-FX3-114` nigdy nie wysłał komunikatu DHCPDISCOVER w Infra VLAN.'
        },
        {
          id: 'aci375-p3',
          label: 'Zarejestruj ręcznie `Node ID 114` w `APIC` Fabric Membership',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): wstępna rejestracja numeru seryjnego nie wymusi wykrycia, dopóki przełącznik działa na Standalone NX-OS.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci375-h1',
          label: 'Zastępcze urządzenie `SERIAL-FX3-114` uruchomiło obraz Standalone NX-OS (`nxos.10.2.5.bin`) zamiast obrazu ACI Mode, przez co wykrywanie LLDP ACI i DHCP w Infra VLAN nie działają.',
          feedback:
            'Potwierdzone: `show version` na konsoli przełącznika wskazuje `nxos.10.2.5.bin`, a `ALPHA-SPINE-101` nie widzi sąsiadów LLDP na `Eth1/14`.'
        },
        {
          id: 'aci375-h2',
          label: 'W puli TEP `10.0.0.0/16` dla `Pod 1` skończyły się wolne adresy IP.',
          feedback:
            'Obalone: pula `10.0.0.0/16` ma ponad 60 000 wolnych adresów, przydzielono tylko węzły `111–113`.'
        },
        {
          id: 'aci375-h3',
          label: 'Port `Eth1/14` na `ALPHA-SPINE-101` ma uszkodzony transceiver optyczny.',
          feedback:
            'Obalone: `show interface eth1/14 brief` raportuje stan `up` przy `100G(D)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci375-a1',
            label: 'Skonfiguruj ręcznie `switchport mode trunk` i `vlan 3967` w CLI NX-OS na `SERIAL-FX3-114` `Eth1/49-50`.',
            feedback:
              'Nieskuteczne: Standalone NX-OS nie posiada demonów polityk, COOP i OpFlex ACI i nie dołączy do fabric bez obrazu ACI.'
          },
          {
            id: 'aci375-a2',
            label: 'Odłącz uplinki `Eth1/49-50`, przekonwertuj `SERIAL-FX3-114` na zatwierdzony obraz ACI leaf (`aci-n9000-dk9...bin`) z wyczyszczeniem konfiguracji NX-OS, uruchom ACI Mode, podłącz uplinki i zatwierdź `Node 114` w `APIC`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto przełącza N9K-C93180YC-FX3 w tryb ACI, umożliwiając automatyczne wykrycie LLDP i DHCP w Infra VLAN.'
          },
          {
            id: 'aci375-a3',
            label: 'Zrestartuj `ALPHA-SPINE-101` i `ALPHA-SPINE-102`, aby wymusić ponowną inicjalizację przekaźnika DHCP.',
            feedback:
              'Narusza ograniczenie i grozi przerwaniem pracy produkcyjnych przełączników leaf bez usunięcia przyczyny.'
          }
        ],
        preconditions: [
          'Zweryfikuj dokładną wersję obrazu ACI leaf (`aci-n9000-dk9...`) działającą na `ALPHA-LEAF-101..103`.',
          'Odizoluj uplinki `Eth1/49-50` na czas konwersji z NX-OS na ACI, aby nie wysyłać ramek NX-OS na porty spine.'
        ],
        riskWarning:
          'Konwersja z trybu Standalone NX-OS do ACI usuwa konfigurację startową NX-OS; upewnij się, że nie ma tam potrzebnych danych przed `boot aci`.',
        preventionSummary:
          'Wprowadź obowiązkową weryfikację laboratoryjną (`show version` potwierdzające obraz ACI zgodnej wersji) dla każdego sprzętu RMA/rozbudowy Nexus 9300 przed montażem w szafie.'
      }
    }
  });

  // 376. Fabric & APIC: APIC minority read-only quorum loss while traffic stays up
  addSim({
    id: 'aci-sim-376',
    en: {
      title: 'APIC GUI Rejects Policy Edits Across Pod 1 While Production ERP Data Plane Continues Forwarding Normally',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'During facility PDU maintenance in `DC-ALPHA` Rack B/C, engineers attempting to push a routine contract change on `APIC-ALPHA-01` (`https://10.250.0.11`) see a banner blocking all writes (`Read-Only / Cluster Minority`), yet `TEN-PRODUCTION` (`EPG-WEB` <-> `EPG-APP` <-> `EPG-DB`) experiences zero packet loss.',
        reportedTopology:
          '`APIC-ALPHA-01` (Rack A -> `ALPHA-LEAF-101/102`), `APIC-ALPHA-02` (Rack B -> `ALPHA-LEAF-103/104`), `APIC-ALPHA-03` (Rack C -> `ALPHA-LEAF-103/104`); `ALPHA-SPINE-101/102` forwarding normally.',
        initialConstraints:
          'Do not force-disable cluster quorum checks or reboot `APIC-ALPHA-01` (`Node 1`) while it holds the sole active GUI session.'
      },
      stage2Probes: [
        {
          id: 'aci376-p1',
          label: 'Run `acidiag avread` and `acidiag rvread` on `APIC-ALPHA-01` and check CIMC / OOB reachability of `APIC-ALPHA-02/03`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# acidiag avread\nAPIC-ALPHA-01# acidiag rvread | head -n 20\nAPIC-ALPHA-01# ping -c 2 10.250.0.12; ping -c 2 10.250.0.13',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# acidiag avread\n' +
            'Local appliance ID=1, TepAddr=10.0.0.1, PodId=1\n' +
            'Cluster of 3: 1(active=1), 2(active=0), 3(active=0)  [APIC-01 in Minority Read-Only]\n' +
            'APIC-ALPHA-01# acidiag rvread | head -n 12\n' +
            'shard 1: replica 1 (leader, RO), replica 2 (down), replica 3 (down)\n' +
            'APIC-ALPHA-01# ping -c 2 10.250.0.12; ping -c 2 10.250.0.13\n' +
            '100% packet loss to 10.250.0.12 (APIC-02) and 10.250.0.13 (APIC-03)',
          analysis:
            'High-signal isolation (+2 min MTTR): `APIC-ALPHA-02` and `APIC-ALPHA-03` went offline during Rack B/C PDU work, dropping `APIC-ALPHA-01` to 1-of-3 minority (`active=1` alone). ACI design intentionally locks APIC writes (`Read-Only`) to prevent split-brain while leaves/spines keep forwarding from existing TCAM/policy state.'
        },
        {
          id: 'aci376-p2',
          label: 'Inspect `show zoning-rule` and `show endpoint` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | head -n 10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule ID: 4102  SrcEPG: 16386  DstEPG: 16387  Filter: 18  Scope: 2818049  OperSt: enabled',
          analysis:
            'Confirms ACI headless-mode resilience: leaves retain programmed `zoning-rule` TCAM and endpoint tables cleanly without APIC majority.'
        },
        {
          id: 'aci376-p3',
          label: 'Restart `nginx` and `apic_ui` services on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# acidiag restart nginx',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'GUI reloads and still displays: Cluster in Minority State - Read-Only Mode',
          analysis:
            'Low-signal detour (+5 min MTTR): the GUI banner reflects distributed database shard quorum (`rvread`), not a web-server glitch.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci376-h1',
          label: '`APIC-ALPHA-02` and `APIC-ALPHA-03` lost power/connectivity during Rack B/C PDU maintenance, leaving `APIC-ALPHA-01` as a `1-of-3` minority cluster (`Read-Only` safety lock) while leaf/spine data plane remains unaffected in headless mode.',
          isCorrect: true,
          feedback:
            'Confirmed: `acidiag avread` shows nodes `2` and `3` `active=0` and `rvread` shows shards without quorum, triggering APIC minority Read-Only protection while data plane continues normally.'
        },
        {
          id: 'aci376-h2',
          label: 'RBAC permissions for the operations engineer were accidentally changed to `read-only` in `aaaUser`.',
          isCorrect: false,
          feedback:
            'Disproved: `acidiag avread` shows 2 of 3 controllers offline (`active=0`), which places the entire APIC cluster into global quorum Read-Only regardless of user role.'
        },
        {
          id: 'aci376-h3',
          label: '`ALPHA-LEAF-101` TCAM exhaustion forced APIC into Read-Only mode.',
          isCorrect: false,
          feedback:
            'Disproved: leaf TCAM entries are `enabled` and healthy; APIC Read-Only is caused strictly by losing 2 of 3 APIC nodes.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci376-a1',
            label: 'Change cluster size from `3` to `1` on `APIC-ALPHA-01` immediately using cluster-reconfigure while nodes `2` and `3` are down.',
            isSafe: false,
            feedback:
              'Dangerous: shrinking cluster size mid-outage risks split-brain or data loss if `APIC-02/03` come back online with stale shard state; only use `controller-decommission` when hardware is permanently lost.'
          },
          {
            id: 'aci376-a2',
            label: 'Verify CIMC power/NIC state and restore power/fabric connectivity for `APIC-ALPHA-02` and `APIC-ALPHA-03`, wait for `acidiag avread` to report `2+` of `3` `active=1` and `rvread` shard sync (`fully-fit`), then apply the deferred policy change.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restoring even one additional APIC (`2-of-3` majority) automatically exits Read-Only mode without risking shard split-brain or interrupting production traffic.'
          },
          {
            id: 'aci376-a3',
            label: 'Push the contract edit directly via NX-OS CLI (`configure terminal`) on `ALPHA-LEAF-101`.',
            isSafe: false,
            feedback:
              'Invalid and unsafe: ACI leaves do not accept persistent tenant policy edits from NX-OS CLI, and APIC overrides local state upon quorum recovery.'
          }
        ],
        preconditions: [
          'Verify `TEN-PRODUCTION` workloads remain healthy and freeze non-emergency policy changes until quorum is restored.',
          'Confirm via CIMC (`10.250.0.22/.23`) whether `APIC-ALPHA-02/03` suffered PDU power loss or leaf uplink disconnection.'
        ],
        riskWarning:
          'Never power on a long-isolated APIC after permanently decommissioning it without wiping it first (`acidiag touch clean`), or stale shard data can conflict with the active cluster.',
        fixCommands:
          '! Check CIMC power & boot status for APIC-ALPHA-02/03 and restore Rack B/C PDU / uplinks\n' +
          '! Monitor quorum recovery from APIC-ALPHA-01:\n' +
          'APIC-ALPHA-01# acidiag avread\n' +
          'APIC-ALPHA-01# acidiag rvread | grep -i "state"\n' +
          'APIC-ALPHA-01# moquery -c infraWiNode | egrep "id|health|operSt"',
        rollbackCommands:
          '! If APIC-ALPHA-02/03 hardware cannot return and emergency policy writes are mandatory:\n' +
          '! (Only after physical disconnect verified!) Replace/decommission failed node via APIC TechSupport procedure',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# acidiag avread\n' +
          'Cluster of 3: 1(active=1), 2(active=1), 3(active=1)\n' +
          'APIC-ALPHA-01# moquery -c infraWiNode | egrep "id|health"\n' +
          'id: 1  health: fully-fit\n' +
          'id: 2  health: fully-fit\n' +
          'id: 3  health: fully-fit\n' +
          '! Read-Only banner cleared; policy writes succeed',
        preventionSummary:
          'Distribute `APIC-ALPHA-01/02/03` across independent A+B power feeds, distinct racks, and diverse leaf pairs (`101/102`, `103/104`) so single PDU/rack maintenance never takes down 2 of 3 APICs.'
      }
    },
    uk: {
      title: 'Графічний інтерфейс APIC відхиляє зміни політик у Pod 1, тоді як продакшн-трафік ERP продовжує передаватися без втрат',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Під час обслуговування PDU у стійках B/C `DC-ALPHA` інженери при спробі внести планову зміну контракту на `APIC-ALPHA-01` (`https://10.250.0.11`) бачать банер блокування запису (`Read-Only / Cluster Minority`), але `TEN-PRODUCTION` (`EPG-WEB` <-> `EPG-APP` <-> `EPG-DB`) працює з 0% втрат.',
        reportedTopology:
          '`APIC-ALPHA-01` (Стійка A -> `ALPHA-LEAF-101/102`), `APIC-ALPHA-02` (Стійка B -> `ALPHA-LEAF-103/104`), `APIC-ALPHA-03` (Стійка C -> `ALPHA-LEAF-103/104`); `ALPHA-SPINE-101/102` працюють штатно.',
        initialConstraints:
          'Не вимикайте примусово перевірки кворуму кластера й не перезавантажуйте `APIC-ALPHA-01` (`Node 1`), поки це єдиний доступний вузол.'
      },
      stage2Probes: [
        {
          id: 'aci376-p1',
          label: 'Виконати `acidiag avread` і `acidiag rvread` на `APIC-ALPHA-01` та перевірити доступність CIMC / OOB для `APIC-ALPHA-02/03`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `APIC-ALPHA-02` та `APIC-ALPHA-03` вимкнулися під час робіт із PDU у стійках B/C, залишивши `APIC-ALPHA-01` у меншості `1 із 3` (`Read-Only`). За архітектурою ACI це захищає від split-brain, поки leaf/spine продовжують комутацію за чинним станом TCAM.'
        },
        {
          id: 'aci376-p2',
          label: 'Перевірити `show zoning-rule` та `show endpoint` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує стійкість ACI у headless-режимі: leaf-комутатори зберігають запрограмовані правила `zoning-rule` і таблиці endpoint без більшості APIC.'
        },
        {
          id: 'aci376-p3',
          label: 'Перезапустити служби `nginx` та `apic_ui` на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): банер у GUI відображає стан кворуму шардів бази (`rvread`), а не збій веб-сервера.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci376-h1',
          label: '`APIC-ALPHA-02` та `APIC-ALPHA-03` втратили живлення/звʼязок під час робіт із PDU у стійках B/C, залишивши `APIC-ALPHA-01` у меншості `1 із 3` (`Read-Only`), тоді як data plane не постраждав.',
          feedback:
            'Підтверджено: `acidiag avread` показує `active=0` для вузлів `2` і `3`, що переводить кластер APIC у режим захисту `Read-Only`.'
        },
        {
          id: 'aci376-h2',
          label: 'Повноваження RBAC інженера в `aaaUser` випадково змінили на `read-only`.',
          feedback:
            'Спростовано: `acidiag avread` фіксує втрату 2 із 3 контролерів (`active=0`), що переводить весь кластер у `Read-Only` незалежно від ролі користувача.'
        },
        {
          id: 'aci376-h3',
          label: 'Переповнення TCAM на `ALPHA-LEAF-101` змусило APIC перейти в `Read-Only`.',
          feedback:
            'Спростовано: записи TCAM на leaf активні та справні; режим `Read-Only` спричинений виключно втратою 2 із 3 вузлів APIC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci376-a1',
            label: 'Негайно зменшити розмір кластера з `3` до `1` на `APIC-ALPHA-01`, поки вузли `2` і `3` недоступні.',
            feedback:
              'Небезпечно: стискання кластера посеред інциденту загрожує split-brain або втратою даних при поверненні `APIC-02/03`.'
          },
          {
            id: 'aci376-a2',
            label: 'Перевірити стан живлення в CIMC і відновити живлення/фабричні лінки `APIC-ALPHA-02` та `APIC-ALPHA-03`, дочекатися в `acidiag avread` кворуму `2+` з `3` `active=1` та синхронізації шардів `rvread`, після чого застосувати відкладену зміну політики.',
            feedback:
              'Затверджене детерміноване виправлення: відновлення хоча б одного додаткового APIC (більшість `2 з 3`) автоматично знімає `Read-Only` без ризику split-brain.'
          },
          {
            id: 'aci376-a3',
            label: 'Внести зміну контракту напряму через NX-OS CLI на `ALPHA-LEAF-101`.',
            feedback:
              'Неприпустимо: leaf-комутатори ACI не приймають тенантних змін політики з NX-OS CLI.'
          }
        ],
        preconditions: [
          'Переконайтеся, що навантаження `TEN-PRODUCTION` працюють стабільно, і заморозьте некритичні зміни до відновлення кворуму.',
          'Перевірте через CIMC (`10.250.0.22/.23`), чи спричинене вимкнення `APIC-ALPHA-02/03` зникненням живлення PDU або обривом лінка.'
        ],
        riskWarning:
          'Ніколи не вмикайте давно ізольований APIC після його постійного виведення з кластера без попереднього очищення (`acidiag touch clean`), інакше застарілі шарди конфліктуватимуть з активним кластером.',
        preventionSummary:
          'Розподіляйте `APIC-ALPHA-01/02/03` між незалежними вводами живлення A+B, різними стійками та різними парами leaf-комутаторів, щоб планові роботи на одній лінії PDU не вимикали 2 з 3 APIC.'
      }
    },
    pl: {
      title: 'GUI APIC odrzuca modyfikacje polityk w Pod 1, podczas gdy produkcyjna płaszczyzna danych ERP przekazuje ruch bez zakłóceń',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas prac konserwacyjnych PDU w szafach B/C w `DC-ALPHA` inżynierowie próbujący wdrożyć rutynową zmianę kontraktu na `APIC-ALPHA-01` (`https://10.250.0.11`) widzą komunikat blokujący zapis (`Read-Only / Cluster Minority`), lecz `TEN-PRODUCTION` (`EPG-WEB` <-> `EPG-APP` <-> `EPG-DB`) działa bez utraty pakietów.',
        reportedTopology:
          '`APIC-ALPHA-01` (Szafa A -> `ALPHA-LEAF-101/102`), `APIC-ALPHA-02` (Szafa B -> `ALPHA-LEAF-103/104`), `APIC-ALPHA-03` (Szafa C -> `ALPHA-LEAF-103/104`); `ALPHA-SPINE-101/102` działają prawidłowo.',
        initialConstraints:
          'Nie wyłączaj siłowo sprawdzania kworum klastra i nie restartuj `APIC-ALPHA-01` (`Node 1`), dopóki jest jedynym aktywnym kontrolerem.'
      },
      stage2Probes: [
        {
          id: 'aci376-p1',
          label: 'Uruchom `acidiag avread` i `acidiag rvread` na `APIC-ALPHA-01` oraz sprawdź dostępność CIMC / OOB dla `APIC-ALPHA-02/03`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `APIC-ALPHA-02` i `APIC-ALPHA-03` straciły zasilanie/łączność podczas prac PDU w szafach B/C, pozostawiając `APIC-ALPHA-01` w mniejszości `1 z 3` (`Read-Only`). Chroni to przed split-brain, podczas gdy leaf i spine dalej przesyłają ruch z bieżącego stanu TCAM.'
        },
        {
          id: 'aci376-p2',
          label: 'Sprawdź `show zoning-rule` oraz `show endpoint` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza odporność trybu headless ACI: przełączniki leaf utrzymują zaprogramowane reguły `zoning-rule` i tablice endpoint bez większości APIC.'
        },
        {
          id: 'aci376-p3',
          label: 'Zrestartuj usługi `nginx` i `apic_ui` na `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): baner GUI odzwierciedla utratę kworum shardów bazy (`rvread`), a nie błąd serwera WWW.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci376-h1',
          label: '`APIC-ALPHA-02` i `APIC-ALPHA-03` utraciły zasilanie lub łączność podczas konserwacji PDU w szafach B/C, pozostawiając `APIC-ALPHA-01` jako mniejszość `1 z 3` (`Read-Only`), podczas gdy data plane działa w trybie headless.',
          feedback:
            'Potwierdzone: `acidiag avread` wskazuje `active=0` dla węzłów `2` i `3`, co aktywuje ochronę `Read-Only` w klastrze APIC.'
        },
        {
          id: 'aci376-h2',
          label: 'Uprawnienia RBAC inżyniera w `aaaUser` zostały przypadkowo zmienione na `read-only`.',
          feedback:
            'Obalone: `acidiag avread` wykazuje niedostępność 2 z 3 kontrolerów (`active=0`), co blokuje zapisy globalnie niezależnie od roli.'
        },
        {
          id: 'aci376-h3',
          label: 'Wyczerpanie pamięci TCAM na `ALPHA-LEAF-101` wymusiło tryb `Read-Only` w APIC.',
          feedback:
            'Obalone: wpisy TCAM na leaf są `enabled` i sprawne; tryb `Read-Only` wynika wyłącznie z utraty 2 z 3 kontrolerów APIC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci376-a1',
            label: 'Natychmiast zmniejsz rozmiar klastra z `3` do `1` na `APIC-ALPHA-01`, gdy węzły `2` i `3` są niedostępne.',
            feedback:
              'Niebezpieczne: zmniejszanie klastra podczas awarii grozi split-brain lub utratą danych po powrocie `APIC-02/03`.'
          },
          {
            id: 'aci376-a2',
            label: 'Sprawdź stan zasilania w CIMC i przywróć zasilanie/łącza fabric dla `APIC-ALPHA-02` oraz `APIC-ALPHA-03`, poczekaj aż `acidiag avread` wskaże `2+` z `3` `active=1` oraz pełną synchronizację `rvread`, a następnie wprowadź odroczoną zmianę.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywrócenie choćby jednego dodatkowego APIC (większość `2 z 3`) automatycznie wyłącza tryb `Read-Only` bez ryzyka split-brain.'
          },
          {
            id: 'aci376-a3',
            label: 'Wprowadź zmianę kontraktu bezpośrednio przez CLI NX-OS na `ALPHA-LEAF-101`.',
            feedback:
              'Niepoprawne: przełączniki leaf ACI nie przyjmują trwałych zmian polityk tenanta z poziomu CLI NX-OS.'
          }
        ],
        preconditions: [
          'Potwierdź stabilną pracę obciążeń `TEN-PRODUCTION` i wstrzymaj niepilne zmiany polityk do czasu odzyskania kworum.',
          'Sprawdź przez CIMC (`10.250.0.22/.23`), czy `APIC-ALPHA-02/03` straciły zasilanie PDU czy łączność uplink.'
        ],
        riskWarning:
          'Nigdy nie uruchamiaj długo odizolowanego kontrolera APIC po jego trwałym usunięciu z klastra bez uprzedniego wyczyszczenia (`acidiag touch clean`), aby stare shardy nie kolidowały z klastrem.',
        preventionSummary:
          'Rozlokuj `APIC-ALPHA-01/02/03` pomiędzy niezależne linie zasilania A+B, osobne szafy oraz różne pary przełączników leaf, aby pojedyncza konserwacja PDU nie wyłączała 2 z 3 kontrolerów.'
      }
    }
  });

  // 377. Fabric & APIC: APIC SSD wear / clock skew causing shard/audit/sync faults
  addSim({
    id: 'aci-sim-377',
    en: {
      title: 'APIC-ALPHA-02 Reports Repeated Database Shard Divergence and TechSupport/Cert Failures Across Pod 1',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Over the past 48 hours, `APIC-ALPHA-02` has raised recurring faults (`F1574`/`F0321`), policy deployments to `ALPHA-LEAF-101..104` lag by several minutes, and NDO/REST API tokens pushed to `APIC-ALPHA-02` fail intermittently while `APIC-ALPHA-01` and `APIC-ALPHA-03` appear stable.',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.250.0.11`), `APIC-ALPHA-02` (`10.250.0.12`), `APIC-ALPHA-03` (`10.250.0.13`) synced to corporate NTP (`10.250.0.100`) in `Pod 1`.',
        initialConstraints:
          'Do not wipe `APIC-ALPHA-02` blindly before verifying hardware storage and time synchronization health.'
      },
      stage2Probes: [
        {
          id: 'aci377-p1',
          label: 'Compare `chronyc tracking` / `ntpq -p` and SMART SSD wear (`smartctl` / `moquery -c eqptFlash`) across `APIC-ALPHA-01/02/03`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-02# ntpq -p; date -u\nAPIC-ALPHA-01# date -u\nAPIC-ALPHA-02# moquery -c eqptFlash | egrep "dn|wear|operSt|minorErr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# date -u  -> Tue Dec 21 14:15:02 UTC 2026\n' +
            'APIC-ALPHA-02# date -u  -> Tue Dec 21 14:29:41 UTC 2026  (+879 sec skew!)\n' +
            'APIC-ALPHA-02# ntpq -p\n' +
            ' 10.250.0.100   .INIT.   16 u   -  1024    0   0.000   0.000   0.000\n' +
            'APIC-ALPHA-02# moquery -c eqptFlash | egrep "dn|wear|operSt"\n' +
            'dn: topology/pod-1/node-2/sys/ch/supslot-1/sup/flash  wear: 12  operSt: ok',
          analysis:
            'High-signal isolation (+2 min MTTR): SSD wear is healthy (`12%`), but `APIC-ALPHA-02` has drifted `+879 seconds` (`~14.6 min`) ahead of `APIC-ALPHA-01` with NTP stuck in `.INIT.` (`10.250.0.100` unreachable from node 2 / OOB ACL blocking UDP/123), breaking shard timestamps, JWT/NDO auth tokens, and `F0321` time-sync checks.'
        },
        {
          id: 'aci377-p2',
          label: 'Inspect `acidiag rvread` shard replica states on `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# acidiag rvread | grep -i "lag\\|divergent\\|stale"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'shard 4 replica 2: timestamp_skew_detected (+879s)  commit_delay=high',
          analysis:
            'Corroborates timestamp skew on node 2 replicas rather than SSD I/O failure.'
        },
        {
          id: 'aci377-p3',
          label: 'Run `show interface eth1/1` counters on `ALPHA-LEAF-102` toward `APIC-ALPHA-02`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-102# show interface eth1/1 | include CRC|errors',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '    0 runts  0 giants  0 CRC  0 input errors  0 output errors',
          analysis:
            'Low-signal detour (+5 min MTTR): physical VIC link errors are zero.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci377-h1',
          label: '`APIC-ALPHA-02` has `+879s` NTP clock skew because NTP (`UDP/123`) to `10.250.0.100` is stuck in `.INIT.`, causing shard timestamp conflicts, policy commit delays, and REST/NDO token failures while its SSD (`wear: 12%`) is healthy.',
          isCorrect: true,
          feedback:
            'Confirmed: `date -u` shows `+879s` drift on `APIC-ALPHA-02`, `ntpq -p` shows `.INIT.`, and `eqptFlash` wear is only `12%`.'
        },
        {
          id: 'aci377-h2',
          label: 'The NVMe/SSD drive inside `APIC-ALPHA-02` has hit `100%` write-wear end-of-life.',
          isCorrect: false,
          feedback:
            'Disproved: `moquery -c eqptFlash` reports `wear: 12` and `operSt: ok`.'
        },
        {
          id: 'aci377-h3',
          label: 'CRC errors on `ALPHA-LEAF-102` `Eth1/1` are corrupting APIC database replication packets.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-LEAF-102` `Eth1/1` reports zero CRC/input/output errors.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci377-a1',
            label: 'Replace the SSD in `APIC-ALPHA-02` immediately via hardware RMA.',
            isSafe: false,
            feedback:
              'Unnecessary downtime: `eqptFlash` wear is `12%` (`ok`); replacing the SSD will not fix blocked NTP `UDP/123`.'
          },
          {
            id: 'aci377-a2',
            label: 'Restore `UDP/123` OOB/In-Band reachability between `APIC-ALPHA-02` (`10.250.0.12`) and NTP servers `10.250.0.100/.101`, verify `datetimePol` configuration, step/resync time cleanly (during maintenance window or `acidiag` NTP sync), and confirm `ntpq -p` reaches `*` (`stratum 2`) with `offset < 5 ms`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores authoritative NTP synchronization across all three APICs, clearing shard timestamp divergence and token validation errors.'
          },
          {
            id: 'aci377-a3',
            label: 'Disable NTP in `Fabric -> Fabric Policies -> Policies -> Pod -> Date and Time` and set `APIC-ALPHA-02` clock manually with Linux `date -s`.',
            isSafe: false,
            feedback:
              'Fragile and non-compliant: manual clock settings drift again, break audit logs/certificates, and cause recurring APIC cluster skew.'
          }
        ],
        preconditions: [
          'Verify `APIC-ALPHA-01` and `APIC-ALPHA-03` NTP reachability (`10.250.0.100` and secondary `10.250.0.101`) and compare OOB firewall/ACL rules for `.12`.',
          'Schedule a short change window before stepping a `>14 minute` clock offset on an active APIC node so shard leases do not flap mid-business-day.'
        ],
        riskWarning:
          'Abruptly stepping an APIC system clock backward by >10 minutes under heavy policy churn can briefly trigger shard leader re-elections; pause policy pushes during the NTP step.',
        fixCommands:
          '! 1) Permit UDP/123 from 10.250.0.12 to 10.250.0.100/101 on OOB mgmt ACL\n' +
          '! 2) Verify APIC Pod Date & Time Policy has redundant NTP servers in preferred EPG (oob/inb)\n' +
          'APIC-ALPHA-02# ntpq -p\n' +
          '! If offset > 1000ms prevents slew, perform controlled NTP step during window:\n' +
          'APIC-ALPHA-02# sudo systemctl stop ntpd\n' +
          'APIC-ALPHA-02# sudo ntpdate -b 10.250.0.100\n' +
          'APIC-ALPHA-02# sudo systemctl start ntpd',
        rollbackCommands:
          '! If secondary NTP server 10.250.0.101 is required instead of .100:\n' +
          '! Update Fabric -> Fabric Policies -> Pod -> Date and Time -> default to prefer 10.250.0.101',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-02# ntpq -p\n' +
          '*10.250.0.100   192.0.2.10       2 u   16   64  377   0.412   +0.382   0.114\n' +
          'APIC-ALPHA-02# acidiag rvread | grep -i skew\n' +
          '! 0 skew entries; all shards converged',
        preventionSummary:
          'Configure at least two redundant NTP servers (`10.250.0.100` and `10.250.0.101`) in APIC `datetimePol` and alert when any APIC/leaf NTP offset exceeds `100 ms` or `ntpq` drops sync.'
      }
    },
    uk: {
      title: 'APIC-ALPHA-02 фіксує повторюване розходження шардів бази даних та збої токенів у Pod 1',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Протягом останніх 48 годин `APIC-ALPHA-02` генерує періодичні помилки (`F1574`/`F0321`), розгортання політик на `ALPHA-LEAF-101..104` затримується на кілька хвилин, а токени NDO/REST API на `APIC-ALPHA-02` періодично відхиляються, тоді як `APIC-ALPHA-01` і `03` стабільні.',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.250.0.11`), `APIC-ALPHA-02` (`10.250.0.12`), `APIC-ALPHA-03` (`10.250.0.13`) із корпоративним NTP (`10.250.0.100`) у `Pod 1`.',
        initialConstraints:
          'Не очищуйте `APIC-ALPHA-02` наосліп до перевірки стану накопичувача та синхронізації часу.'
      },
      stage2Probes: [
        {
          id: 'aci377-p1',
          label: 'Порівняти `ntpq -p` / `date -u` та знос SSD (`moquery -c eqptFlash`) на `APIC-ALPHA-01/02/03`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): знос SSD у нормі (`12%`), але `APIC-ALPHA-02` випереджає `APIC-ALPHA-01` на `+879 секунд`, а NTP застряг у `.INIT.` (блокування `UDP/123` до `10.250.0.100`), що зриває мітки часу шардів і перевірку токенів.'
        },
        {
          id: 'aci377-p2',
          label: 'Перевірити стан реплік шардів `acidiag rvread` на `APIC-ALPHA-01`',
          analysis:
            'Підтверджує розсинхронізацію міток часу на репліках вузла 2, а не відмову вводу-виводу SSD.'
        },
        {
          id: 'aci377-p3',
          label: 'Перевірити лічильники інтерфейсу `Eth1/1` на `ALPHA-LEAF-102` у напрямку `APIC-ALPHA-02`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): фізичні помилки CRC на лінку VIC дорівнюють нулю.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci377-h1',
          label: '`APIC-ALPHA-02` має зсув годинника NTP `+879s` через застрягання `UDP/123` до `10.250.0.100` у стані `.INIT.`, що викликає конфлікти міток часу шардів і збої токенів при здоровому SSD (`wear: 12%`).',
          feedback:
            'Підтверджено: `date -u` показує розбіжність `+879s` на `APIC-ALPHA-02`, `ntpq -p` у стані `.INIT.`, а `eqptFlash` знос лише `12%`.'
        },
        {
          id: 'aci377-h2',
          label: 'NVMe/SSD-накопичувач у `APIC-ALPHA-02` досяг `100%` ресурсу зносу.',
          feedback:
            'Спростовано: `moquery -c eqptFlash` показує `wear: 12` та `operSt: ok`.'
        },
        {
          id: 'aci377-h3',
          label: 'Помилки CRC на порту `Eth1/1` `ALPHA-LEAF-102` пошкоджують пакети реплікації бази APIC.',
          feedback:
            'Спростовано: `ALPHA-LEAF-102` `Eth1/1` має нуль CRC і помилок лінка.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci377-a1',
            label: 'Негайно замінити SSD у `APIC-ALPHA-02` через апаратний RMA.',
            feedback:
              'Зайвий простій: знос `eqptFlash` становить лише `12%` (`ok`); заміна SSD не усуне блокування NTP `UDP/123`.'
          },
          {
            id: 'aci377-a2',
            label: 'Відновити доступність `UDP/123` між `APIC-ALPHA-02` (`10.250.0.12`) та серверами NTP `10.250.0.100/.101`, перевірити політику `datetimePol`, вирівняти час у вікні обслуговування та переконатися в синхронізації `*` у `ntpq -p`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює єдину синхронізацію NTP на всіх трьох APIC, усуваючи розходження шардів та помилки токенів.'
          },
          {
            id: 'aci377-a3',
            label: 'Вимкнути NTP у `Date and Time` і виставити час на `APIC-ALPHA-02` вручну через `date -s`.',
            feedback:
              'Крихке та невідповідне стандартам рішення: ручний годинник знову розійдеться і порушить автентифікацію та журнали аудиту.'
          }
        ],
        preconditions: [
          'Перевірте доступність NTP (`10.250.0.100` та резервного `.101`) на `APIC-ALPHA-01` і `03` та звірте ACL OOB для `.12`.',
          'Заплануйте коротке вікно перед стрибковим вирівнюванням `>14 хв`, щоб не спровокувати перевибори лідерів шардів під навантаженням.'
        ],
        riskWarning:
          'Різке переведення системного часу APIC назад більш ніж на 10 хвилин під час інтенсивних змін політик може спричинити короткий перевибір шардів; призупиніть push політик на момент синхронізації.',
        preventionSummary:
          'Налаштуйте щонайменше два резервовані NTP-сервери в `datetimePol` APIC та налаштуйте сповіщення при відхиленні часу понад `100 ms`.'
      }
    },
    pl: {
      title: 'APIC-ALPHA-02 zgłasza powtarzające się rozbieżności shardów bazy danych oraz błędy tokenów w Pod 1',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'W ciągu ostatnich 48 godzin `APIC-ALPHA-02` zgłasza powracające błędy (`F1574`/`F0321`), wdrażanie polityk na `ALPHA-LEAF-101..104` opóźnia się o kilka minut, a tokeny NDO/REST API na `APIC-ALPHA-02` zawodzą okresowo, podczas gdy `APIC-ALPHA-01` i `03` są stabilne.',
        reportedTopology:
          '`APIC-ALPHA-01` (`10.250.0.11`), `APIC-ALPHA-02` (`10.250.0.12`), `APIC-ALPHA-03` (`10.250.0.13`) z korporacyjnym NTP (`10.250.0.100`) w `Pod 1`.',
        initialConstraints:
          'Nie czyść `APIC-ALPHA-02` w ciemno przed sprawdzeniem kondycji dysków SSD oraz synchronizacji czasu.'
      },
      stage2Probes: [
        {
          id: 'aci377-p1',
          label: 'Porównaj `ntpq -p` / `date -u` oraz zużycie SSD (`moquery -c eqptFlash`) na `APIC-ALPHA-01/02/03`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zużycie SSD jest niskie (`12%`), ale zegar `APIC-ALPHA-02` wyprzedza `APIC-ALPHA-01` o `+879 sekund`, a NTP utknął w `.INIT.` (zablokowany `UDP/123` do `10.250.0.100`), co psuje znaczniki czasu shardów i walidację tokenów.'
        },
        {
          id: 'aci377-p2',
          label: 'Sprawdź stan replik shardów `acidiag rvread` na `APIC-ALPHA-01`',
          analysis:
            'Potwierdza rozjazd znaczników czasu na replikach węzła 2 zamiast awarii I/O dysku SSD.'
        },
        {
          id: 'aci377-p3',
          label: 'Sprawdź liczniki portu `Eth1/1` na `ALPHA-LEAF-102` w stronę `APIC-ALPHA-02`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): fizyczne błędy CRC na łączu VIC wynoszą zero.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci377-h1',
          label: '`APIC-ALPHA-02` ma rozjazd zegara NTP o `+879s`, ponieważ ruch `UDP/123` do `10.250.0.100` utknął w stanie `.INIT.`, co powoduje konflikty znaczników czasu shardów i błędy tokenów przy zdrowym dysku SSD (`wear: 12%`).',
          feedback:
            'Potwierdzone: `date -u` wskazuje `+879s` różnicy na `APIC-ALPHA-02`, `ntpq -p` jest w `.INIT.`, a zużycie `eqptFlash` wynosi zaledwie `12%`.'
        },
        {
          id: 'aci377-h2',
          label: 'Dysk NVMe/SSD w `APIC-ALPHA-02` osiągnął `100%` zużycia zapisu.',
          feedback:
            'Obalone: `moquery -c eqptFlash` raportuje `wear: 12` oraz `operSt: ok`.'
        },
        {
          id: 'aci377-h3',
          label: 'Błędy CRC na `ALPHA-LEAF-102` `Eth1/1` uszkadzają pakiety replikacji bazy APIC.',
          feedback:
            'Obalone: `ALPHA-LEAF-102` `Eth1/1` wykazuje zero błędów CRC i błędów łącza.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci377-a1',
            label: 'Natychmiast wymień dysk SSD w `APIC-ALPHA-02` w ramach RMA.',
            feedback:
              'Zbędny przestój: zużycie `eqptFlash` to `12%` (`ok`); wymiana SSD nie odblokuje NTP `UDP/123`.'
          },
          {
            id: 'aci377-a2',
            label: 'Przywróć osiągalność `UDP/123` między `APIC-ALPHA-02` (`10.250.0.12`) a serwerami NTP `10.250.0.100/.101`, zweryfikuj politykę `datetimePol`, zsynchronizuj zegar w oknie serwisowym i potwierdź `*` w `ntpq -p`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca wspólną synchronizację NTP na wszystkich trzech APIC, usuwając rozbieżności shardów i błędy tokenów.'
          },
          {
            id: 'aci377-a3',
            label: 'Wyłącz NTP w polityce `Date and Time` i ustaw czas na `APIC-ALPHA-02` ręcznie przez `date -s`.',
            feedback:
              'Kruche i niezgodne ze standardem: ręczny zegar ponownie odpłynie i zakłóci certyfikaty oraz logi audytu.'
          }
        ],
        preconditions: [
          'Zweryfikuj osiągalność NTP (`10.250.0.100` oraz zapasowego `.101`) z `APIC-ALPHA-01` i `03` oraz porównaj ACL OOB dla `.12`.',
          'Zaplanuj krótkie okno przed skokową korektą `>14 min`, aby nie wywołać ponownych wyborów liderów shardów podczas zmian polityk.'
        ],
        riskWarning:
          'Gwałtowne cofnięcie zegara systemowego APIC o ponad 10 minut przy intensywnych zmianach polityk może wywołać krótką reelekcję liderów shardów; wstrzymaj wdrażanie polityk na czas korekty.',
        preventionSummary:
          'Skonfiguruj co najmniej dwa nadmiarowe serwery NTP w `datetimePol` APIC oraz alarmuj, gdy dryft zegara przekroczy `100 ms`.'
      }
    }
  });

  // 378. Fabric & APIC: Certificate / SSL trust sync breaking NDO & leaf/APIC control plane
  addSim({
    id: 'aci-sim-378',
    en: {
      title: 'NDO-CLUSTER-01 Loses Site Connectivity to DC-ALPHA After Automated PKI CA Renewal While Pod 1 Workloads Stay Up',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Hours after Enterprise PKI rotated the internal CA and pushed updated HTTPS web certificates, `NDO-CLUSTER-01` (`10.250.0.50`) marks `DC-ALPHA` (`10.250.0.11`) as `Site Unreachable / TLS Handshake Failed`, and Terraform automation pipelines receive `x509` validation errors against `APIC-ALPHA-01`. Existing `TEN-PRODUCTION` flows remain unaffected.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> OOB `10.250.0.0/24` -> `APIC-ALPHA-01/02/03` (`10.250.0.11/.12/.13`), `pkiExport` / `pkiKeyRing` `EUROFORGE-HTTPS-RING`.',
        initialConstraints:
          'Do not disable TLS certificate verification globally on `NDO-CLUSTER-01` or downgrade APIC to plain HTTP (`port 80`).'
      },
      stage2Probes: [
        {
          id: 'aci378-p1',
          label: 'Test TLS certificate chain served by `APIC-ALPHA-01` (`openssl s_client`) and inspect `pkiKeyRing` / `pkiTP` objects in APIC',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'openssl s_client -connect 10.250.0.11:443 -showcerts </dev/null 2>/dev/null | openssl x509 -noout -issuer -subject -dates\nAPIC-ALPHA-01# moquery -c pkiKeyRing -f \'pki.KeyRing.name=="EUROFORGE-HTTPS-RING"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'issuer=CN = EuroForge-Issuing-CA-2026\n' +
            'subject=CN = apic-alpha.euroforge.lab\n' +
            'notBefore=Dec 21 09:00:00 2026 GMT  notAfter=Dec 21 09:00:00 2027 GMT\n' +
            'Verify return code: 21 (unable to verify the first certificate)\n' +
            'APIC-ALPHA-01# moquery -c pkiKeyRing -f \'pki.KeyRing.name=="EUROFORGE-HTTPS-RING"\'\n' +
            'tp: EUROFORGE-CA-2024   [Points to OLD Issuing CA TrustPoint; 2026 intermediate missing!]',
          analysis:
            'High-signal isolation (+2 min MTTR): the leaf server certificate on `EUROFORGE-HTTPS-RING` was updated to the new `EuroForge-Issuing-CA-2026` signer, but its `pkiKeyRing` still binds `tp: EUROFORGE-CA-2024` (old TrustPoint), so APIC serves an incomplete TLS chain (`unable to verify the first certificate`).'
        },
        {
          id: 'aci378-p2',
          label: 'Verify TCP/443 OOB reachability from `NDO-CLUSTER-01` to `10.250.0.11`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'NDO-CLUSTER-01# nc -zv 10.250.0.11 443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Connection to 10.250.0.11 443 port [tcp/https] succeeded!',
          analysis:
            'Confirms L3/L4 OOB reachability is intact; failure occurs strictly at TLS chain validation.'
        },
        {
          id: 'aci378-p3',
          label: 'Check fabric internal leaf/spine CA certificates (`aci-internal` / `avread`)',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# acidiag avread | grep -i cert',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Internal APIC/Switch hardware certificates valid until 2032',
          analysis:
            'Low-signal detour (+5 min MTTR): internal hardware manufacturing certificates used between APIC and leaves are independent of the HTTPS OOB keyring.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci378-h1',
          label: '`APIC-ALPHA` `EUROFORGE-HTTPS-RING` serves a leaf cert signed by `EuroForge-Issuing-CA-2026` while still bound to the old `EUROFORGE-CA-2024` `pkiTP` TrustPoint, producing an incomplete TLS chain for `NDO-CLUSTER-01` and automation.',
          isCorrect: true,
          feedback:
            'Confirmed: `openssl s_client` fails with return code `21 (unable to verify the first certificate)` and `pkiKeyRing` still references `tp: EUROFORGE-CA-2024`.'
        },
        {
          id: 'aci378-h2',
          label: 'An OOB firewall rule blocks TCP/443 between `NDO-CLUSTER-01` and `APIC-ALPHA-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `nc -zv 10.250.0.11 443` succeeds cleanly.'
        },
        {
          id: 'aci378-h3',
          label: 'The internal ACI switch hardware certificates expired across `ALPHA-LEAF-101..104`.',
          isCorrect: false,
          feedback:
            'Disproved: internal switch hardware certs are valid and `Pod 1` fabric forwarding/OpFlex sessions are unaffected.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci378-a1',
            label: 'Revert `EUROFORGE-HTTPS-RING` back to `default` self-signed APIC certificate and keep using it permanently.',
            isSafe: false,
            feedback:
              'Fails enterprise PKI trust: `NDO-CLUSTER-01` and Terraform strict TLS verification reject untrusted self-signed APIC certificates.'
          },
          {
            id: 'aci378-a2',
            label: 'Import the full `EuroForge-Root-CA` + `EuroForge-Issuing-CA-2026` PEM bundle into a new `pkiTP` (`EUROFORGE-CA-2026`), bind `EUROFORGE-HTTPS-RING` `tp` to `EUROFORGE-CA-2026`, re-verify `commHttps` uses `EUROFORGE-HTTPS-RING`, and trust the new CA on `NDO-CLUSTER-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes the TLS intermediate chain served by APIC nginx so `NDO-CLUSTER-01` and CI/CD pipelines validate `apic-alpha.euroforge.lab` cleanly.'
          },
          {
            id: 'aci378-a3',
            label: 'Reboot all three APIC controllers simultaneously to reload the old certificate cache.',
            isSafe: false,
            feedback:
              'Disruptive and pointless: rebooting APICs does not add the missing intermediate CA into `pkiTP`.'
          }
        ],
        preconditions: [
          'Keep an active SSH/CIMC session open to `APIC-ALPHA-01` before modifying `pkiKeyRing` / `commHttps` in case nginx restarts briefly.',
          'Validate the full PEM chain (`Root + Issuing-CA-2026`) locally using `openssl verify` before uploading to APIC.'
        ],
        riskWarning:
          'Binding a mismatched or malformed `pkiTP` to the active `commHttps` keyring can briefly interrupt all APIC GUI/REST sessions for ~10–15 seconds while nginx reloads.',
        fixCommands:
          '! 1) Create pkiTP EUROFORGE-CA-2026 with Root + Issuing-CA-2026 chain under Admin -> AAA -> Security -> Public Key Management\n' +
          '! 2) Update keyring tp reference via REST/CLI (icurl on APIC):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/userext/pkiext/keyring-EUROFORGE-HTTPS-RING.json \\\n' +
          '  -d \'{"pkiKeyRing":{"attributes":{"name":"EUROFORGE-HTTPS-RING","tp":"EUROFORGE-CA-2026"}}}\'\n' +
          '! 3) Re-verify chain from NDO/bastion:\n' +
          'openssl s_client -connect 10.250.0.11:443 -CAfile euroforge-root.pem </dev/null',
        rollbackCommands:
          '! Temporarily switch commHttps keyring back to default self-signed only if emergency GUI access is needed:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/fabric/comm-default/https.json \\\n' +
          '  -d \'{"commHttps":{"attributes":{"keyRing":"default"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'openssl s_client -connect 10.250.0.11:443 -CAfile euroforge-root.pem </dev/null | grep "Verify return code"\n' +
          '    Verify return code: 0 (ok)\n' +
          '! NDO-CLUSTER-01 -> DC-ALPHA site status transitions to Connected (Healthy)',
        preventionSummary:
          'Automate full-chain verification (`openssl s_client ... Verify return code: 0`) as a mandatory post-step in PKI certificate rotation runbooks for APIC and NDO.'
      }
    },
    uk: {
      title: 'NDO-CLUSTER-01 втрачає звʼязок із майданчиком DC-ALPHA після автоматичного оновлення PKI CA, тоді як сервіси Pod 1 працюють',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Через кілька годин після ротації внутрішнього CA у корпоративному PKI та оновлення веб-сертифікатів `NDO-CLUSTER-01` (`10.250.0.50`) позначає `DC-ALPHA` (`10.250.0.11`) як `Site Unreachable / TLS Handshake Failed`, а пайплайни Terraform отримують помилки перевірки `x509`. Потоки `TEN-PRODUCTION` не постраждали.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> OOB `10.250.0.0/24` -> `APIC-ALPHA-01/02/03` (`10.250.0.11/.12/.13`), `pkiKeyRing` `EUROFORGE-HTTPS-RING`.',
        initialConstraints:
          'Не вимикайте перевірку TLS-сертифікатів на `NDO-CLUSTER-01` і не переводьте APIC на незахищений HTTP (`port 80`).'
      },
      stage2Probes: [
        {
          id: 'aci378-p1',
          label: 'Перевірити ланцюжок сертифікатів TLS від `APIC-ALPHA-01` (`openssl s_client`) та обʼєкти `pkiKeyRing` / `pkiTP`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): листовий сертифікат у `EUROFORGE-HTTPS-RING` підписано новим `EuroForge-Issuing-CA-2026`, але `pkiKeyRing` досі привʼязаний до старого TrustPoint `EUROFORGE-CA-2024`, тому APIC віддає неповний ланцюжок TLS.'
        },
        {
          id: 'aci378-p2',
          label: 'Перевірити OOB-доступність TCP/443 з `NDO-CLUSTER-01` на `10.250.0.11`',
          analysis:
            'Підтверджує, що транспорт L3/L4 у мережі OOB працює, а збій відбувається саме на перевірці ланцюжка TLS.'
        },
        {
          id: 'aci378-p3',
          label: 'Перевірити внутрішні апаратні сертифікати фабрики (`acidiag avread`)',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): внутрішні сертифікати між APIC та комутаторами не повʼязані з OOB HTTPS keyring.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci378-h1',
          label: '`EUROFORGE-HTTPS-RING` на `APIC-ALPHA` віддає сертифікат від `EuroForge-Issuing-CA-2026`, але привʼязаний до старого TrustPoint `EUROFORGE-CA-2024`, формуючи неповний ланцюжок TLS для `NDO-CLUSTER-01`.',
          feedback:
            'Підтверджено: `openssl s_client` завершується з кодом `21 (unable to verify the first certificate)`, а `pkiKeyRing` вказує на `tp: EUROFORGE-CA-2024`.'
        },
        {
          id: 'aci378-h2',
          label: 'Міжмережевий екран OOB блокує TCP/443 між `NDO-CLUSTER-01` та `APIC-ALPHA-01`.',
          feedback:
            'Спростовано: `nc -zv 10.250.0.11 443` успішно встановлює TCP-зʼєднання.'
        },
        {
          id: 'aci378-h3',
          label: 'Протермінувалися внутрішні апаратні сертифікати комутаторів `ALPHA-LEAF-101..104`.',
          feedback:
            'Спростовано: внутрішні сертифікати чинні, а фабрика `Pod 1` і сесії OpFlex працюють штатно.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci378-a1',
            label: 'Повернути `EUROFORGE-HTTPS-RING` на самопідписаний сертифікат APIC `default` на постійній основі.',
            feedback:
              'Порушує корпоративні вимоги PKI: `NDO-CLUSTER-01` і Terraform зі строгою перевіркою TLS відхилять самопідписаний сертифікат.'
          },
          {
            id: 'aci378-a2',
            label: 'Імпортувати повний ланцюжок `EuroForge-Root-CA` + `EuroForge-Issuing-CA-2026` у новий `pkiTP` (`EUROFORGE-CA-2026`), перепривʼязати `tp` у `EUROFORGE-HTTPS-RING` і додати довіру до нового CA на `NDO-CLUSTER-01`.',
            feedback:
              'Затверджене детерміноване виправлення: додає відсутній проміжний сертифікат до ланцюжка nginx на APIC, відновлюючи звʼязок NDO та автоматизації.'
          },
          {
            id: 'aci378-a3',
            label: 'Одночасно перезавантажити всі три контролери APIC для скидання кешу сертифікатів.',
            feedback:
              'Спричиняє простій площини керування й не додає відсутній проміжний CA в `pkiTP`.'
          }
        ],
        preconditions: [
          'Тримайте відкриту сесію SSH/CIMC до `APIC-ALPHA-01` перед зміною `pkiKeyRing` / `commHttps` на випадок короткого перезапуску nginx.',
          'Перевірте повний PEM-ланцюжок (`Root + Issuing-CA-2026`) локально через `openssl verify` перед завантаженням в APIC.'
        ],
        riskWarning:
          'Привʼязка пошкодженого або невідповідного `pkiTP` до активного `commHttps` може перервати сесії GUI/REST на 10–15 секунд під час перезавантаження nginx.',
        preventionSummary:
          'Автоматизуйте перевірку повного ланцюжка (`openssl s_client ... Verify return code: 0`) як обовʼязковий крок після кожної ротації сертифікатів PKI на APIC та NDO.'
      }
    },
    pl: {
      title: 'NDO-CLUSTER-01 traci łączność z lokalizacją DC-ALPHA po automatycznej rotacji PKI CA, podczas gdy ruch Pod 1 działa poprawnie',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Kilka godzin po rotacji wewnętrznego CA w korporacyjnym PKI i wdrożeniu odnowionych certyfikatów HTTPS `NDO-CLUSTER-01` (`10.250.0.50`) oznacza `DC-ALPHA` (`10.250.0.11`) jako `Site Unreachable / TLS Handshake Failed`, a potoki Terraform zgłaszają błędy walidacji `x509`. Ruch `TEN-PRODUCTION` działa bez zakłóceń.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> OOB `10.250.0.0/24` -> `APIC-ALPHA-01/02/03` (`10.250.0.11/.12/.13`), `pkiKeyRing` `EUROFORGE-HTTPS-RING`.',
        initialConstraints:
          'Nie wyłączaj globalnie weryfikacji certyfikatów TLS na `NDO-CLUSTER-01` ani nie przełączaj APIC na nieszyfrowane HTTP (`port 80`).'
      },
      stage2Probes: [
        {
          id: 'aci378-p1',
          label: 'Sprawdź łańcuch certyfikatów TLS serwowany przez `APIC-ALPHA-01` (`openssl s_client`) oraz obiekty `pkiKeyRing` / `pkiTP`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): certyfikat w `EUROFORGE-HTTPS-RING` został podpisany przez nowe `EuroForge-Issuing-CA-2026`, ale `pkiKeyRing` wciąż odwołuje się do starego TrustPoint `EUROFORGE-CA-2024`, przez co APIC wysyła niekompletny łańcuch TLS.'
        },
        {
          id: 'aci378-p2',
          label: 'Zweryfikuj łączność OOB TCP/443 z `NDO-CLUSTER-01` do `10.250.0.11`',
          analysis:
            'Potwierdza poprawną łączność L3/L4 w sieci OOB; błąd występuje wyłącznie na etapie walidacji łańcucha TLS.'
        },
        {
          id: 'aci378-p3',
          label: 'Sprawdź wewnętrzne certyfikaty sprzętowe fabric (`acidiag avread`)',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): wewnętrzne certyfikaty między APIC a przełącznikami nie mają związku z OOB HTTPS keyring.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci378-h1',
          label: '`EUROFORGE-HTTPS-RING` na `APIC-ALPHA` serwuje certyfikat wystawiony przez `EuroForge-Issuing-CA-2026`, ale nadal wskazuje stary TrustPoint `EUROFORGE-CA-2024`, dostarczając niekompletny łańcuch TLS do `NDO-CLUSTER-01`.',
          feedback:
            'Potwierdzone: `openssl s_client` kończy się kodem `21 (unable to verify the first certificate)`, a `pkiKeyRing` ma przypisane `tp: EUROFORGE-CA-2024`.'
        },
        {
          id: 'aci378-h2',
          label: 'Zapora OOB blokuje port TCP/443 między `NDO-CLUSTER-01` a `APIC-ALPHA-01`.',
          feedback:
            'Obalone: `nc -zv 10.250.0.11 443` nawiązuje połączenie TCP bez problemu.'
        },
        {
          id: 'aci378-h3',
          label: 'Wygasły wewnętrzne certyfikaty sprzętowe przełączników `ALPHA-LEAF-101..104`.',
          feedback:
            'Obalone: wewnętrzne certyfikaty są ważne, a fabric `Pod 1` oraz sesje OpFlex działają poprawnie.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci378-a1',
            label: 'Przełącz `EUROFORGE-HTTPS-RING` na stałe na domyślny certyfikat samopodpisany APIC `default`.',
            feedback:
              'Niezgodne z polityką PKI: `NDO-CLUSTER-01` i Terraform ze ścisłą weryfikacją TLS odrzucą samopodpisany certyfikat.'
          },
          {
            id: 'aci378-a2',
            label: 'Zaimportuj pełny pakiet `EuroForge-Root-CA` + `EuroForge-Issuing-CA-2026` do nowego `pkiTP` (`EUROFORGE-CA-2026`), zaktualizuj `tp` w `EUROFORGE-HTTPS-RING` oraz dodaj zaufanie do nowego CA na `NDO-CLUSTER-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uzupełnia brakujący certyfikat pośredni w łańcuchu serwowanym przez nginx na APIC, przywracając łączność NDO i automatyzacji.'
          },
          {
            id: 'aci378-a3',
            label: 'Zrestartuj wszystkie trzy kontrolery APIC jednocześnie, aby wyczyścić pamięć podręczną certyfikatów.',
            feedback:
              'Powoduje zbędną przerwę płaszczyzny zarządzania i nie dodaje brakującego CA pośredniego do `pkiTP`.'
          }
        ],
        preconditions: [
          'Utrzymuj aktywną sesję SSH/CIMC do `APIC-ALPHA-01` przed zmianą `pkiKeyRing` / `commHttps` na wypadek krótkiego restartu nginx.',
          'Zweryfikuj pełny łańcuch PEM (`Root + Issuing-CA-2026`) lokalnie przez `openssl verify` przed wgraniem do APIC.'
        ],
        riskWarning:
          'Powiązanie błędnego `pkiTP` z aktywnym `commHttps` może przerwać sesje GUI/REST na około 10–15 sekund podczas przeładowania nginx.',
        preventionSummary:
          'Zautomatyzuj weryfikację pełnego łańcucha (`openssl s_client ... Verify return code: 0`) jako obowiązkowy test po każdej rotacji certyfikatów PKI na APIC i NDO.'
      }
    }
  });

  // 379. Access Policy: Server link-up zero EP due to missing VLAN pool entry
  addSim({
    id: 'aci-sim-379',
    en: {
      title: 'Newly Provisioned Bare-Metal Database Server Has Link Up on Node 111/112 vPC Yet Learns Zero Endpoints',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'A new bare-metal database node (`10.103.1.45/24`, tagged `VLAN 121`) was provisioned on `ALPHA-LEAF-101/102` (`Node 111/112`) `Eth1/10` inside `TEN-PRODUCTION` -> `AP-ERP-3TIER` -> `EPG-DB`. Both `25G` LACP links show `up/up`, yet `show endpoint` shows zero MAC/IP entries and pings to `10.103.1.1` fail.',
        reportedTopology:
          'Bare-metal DB (`10.103.1.45`, `vlan-121`) -> `SWP-LEAF-111-112` -> `IFS-SRV-VPC-10` (`Eth1/10`) -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`.',
        initialConstraints:
          'Do not disturb existing `EPG-DB` servers running on `vlan-103` across `Node 111/112`.'
      },
      stage2Probes: [
        {
          id: 'aci379-p1',
          label: 'Inspect `show vlan extended`, `fvRsPathAtt`, and `VP-PHYS-STATIC` (`fvnsEncapBlk`) for `vlan-121` on `ALPHA-LEAF-101` and `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show vlan extended | grep 121\nAPIC-ALPHA-01# moquery -c fvnsEncapBlk -f \'fvns.EncapBlk.dn*"VP-PHYS-STATIC"\'\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\' | egrep "code|descr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show vlan extended | grep 121\n' +
            '! (empty — VLAN 121 is not programmed in leaf hardware)\n' +
            'APIC-ALPHA-01# moquery -c fvnsEncapBlk -f \'fvns.EncapBlk.dn*"VP-PHYS-STATIC"\'\n' +
            'from: vlan-101   to: vlan-120   allocMode: static\n' +
            'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\' | egrep "code|descr"\n' +
            'code: F0467  descr: invalid-path: encap vlan-121 not in domain PHYS-DOM-PROD pool VP-PHYS-STATIC',
          analysis:
            'High-signal isolation (+2 min MTTR): `VP-PHYS-STATIC` only spans `vlan-101` through `vlan-120`. Because `vlan-121` is missing from the static VLAN pool bound to `PHYS-DOM-PROD`, APIC refuses to program PI VLAN/EPG deployment onto `Node 111/112` (`F0467`).'
        },
        {
          id: 'aci379-p2',
          label: 'Check LACP port-channel state on `ALPHA-LEAF-101` `Eth1/10`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show port-channel summary interface eth1/10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '12  IPG-VPC-SRV-LACP(PU)  Eth  LACP  Eth1/10(P)',
          analysis:
            'Confirms the physical LACP bundle `(P)` is up; traffic drop occurs because `VLAN 121` is not allowed/deployed on the vPC.'
        },
        {
          id: 'aci379-p3',
          label: 'Inspect `CON-APP-TO-DB` filter entries in `TEN-PRODUCTION`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c vzFilter -f \'vz.Filter.dn*"TEN-PRODUCTION"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/flt-POSTGRES-5432  dFromPort: 5432  dToPort: 5432',
          analysis:
            'Low-signal detour (+5 min MTTR): contracts filter post-learning traffic; they cannot fix zero local endpoint learning on a missing VLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci379-h1',
          label: 'Static VLAN pool `VP-PHYS-STATIC` only covers `vlan-101..120`, so `vlan-121` fails domain pool validation (`F0467`) and is never deployed to `ALPHA-LEAF-101/102` hardware.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvnsEncapBlk` ends at `vlan-120`, `show vlan extended` returns empty for `121`, and `F0467` reports `encap vlan-121 not in domain`.'
        },
        {
          id: 'aci379-h2',
          label: 'LACP negotiation on `Eth1/10` is suspended due to server NIC mismatch.',
          isCorrect: false,
          feedback:
            'Disproved: `show port-channel summary` shows `Eth1/10(P)` bundled in `IPG-VPC-SRV-LACP(PU)`.'
        },
        {
          id: 'aci379-h3',
          label: '`BD-DB-103` has `Unicast Routing` disabled, blocking Layer 2 MAC learning.',
          isCorrect: false,
          feedback:
            'Disproved: L2 MAC learning does not depend on `Unicast Routing`, and `VLAN 121` is absent from leaf hardware.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci379-a1',
            label: 'Change `VP-PHYS-STATIC` allocation mode from `static` to `dynamic`.',
            isSafe: false,
            feedback:
              'Disruptive: changing pool mode to `dynamic` breaks all existing static path bindings (`vlan-101..120`) in `PHYS-DOM-PROD`.'
          },
          {
            id: 'aci379-a2',
            label: 'Confirm `vlan-121` does not overlap with `VP-VMM-DYN` (`1100-1199`) or `VP-L3OUT-STATIC` (`3901-3910`), then add static encap block `vlan-121 - vlan-121` (or expand `101-130`) to `VP-PHYS-STATIC` under `PHYS-DOM-PROD`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: adding `vlan-121` (`static`) to `VP-PHYS-STATIC` clears `F0467` immediately and programs `BD-DB-103` / `EPG-DB` onto `IPG-VPC-SRV-LACP` without disturbing existing `vlan-101..120` servers.'
          },
          {
            id: 'aci379-a3',
            label: 'Add `vlan-121` into `VP-L3OUT-STATIC` and attach `L3DOM-WAN-BGP` to `EPG-DB`.',
            isSafe: false,
            feedback:
              'Invalid: `EPG-DB` is a tenant application EPG requiring a Physical Domain (`PHYS-DOM-PROD`), not an L3Out External Domain.'
          }
        ],
        preconditions: [
          'Verify `vlan-121` is not already claimed by any overlapping pool (`VP-VMM-DYN`, `VP-L3OUT-STATIC`, or Infra VLAN `3967`).',
          'Confirm whether the server expects `vlan-121` tagged (`802.1Q` regular) and matches the static path binding on `EPG-DB`.'
        ],
        riskWarning:
          'Never delete or modify the existing `vlan-101..120` encap block when adding `vlan-121`—append a new range or expand `to` monotonically without removing active ranges.',
        fixCommands:
          '! Append static block vlan-121 to VP-PHYS-STATIC via REST/GUI (Fabric -> Access Policies -> Pools -> VLAN):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/vlanns-[VP-PHYS-STATIC]-static.json \\\n' +
          '  -d \'{"fvnsEncapBlk":{"attributes":{"from":"vlan-121","to":"vlan-121","allocMode":"static"}}}\'',
        rollbackCommands:
          '! Remove added block only if server is moved back to vlan-103:\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/infra/vlanns-[VP-PHYS-STATIC]-static/from-[vlan-121]-to-[vlan-121].json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show vlan extended | grep 121\n' +
          ' 121  TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB   enet  vxlan-9001  Po12\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.103.1.45\n' +
          ' 10.103.1.45   0050.5688.1210   L   vpc IPG-VPC-SRV-LACP   vlan-121',
        preventionSummary:
          'Validate target encapsulation VLANs against `VP-PHYS-STATIC` boundaries in pre-deployment CI/CD checks before racking bare-metal servers.'
      }
    },
    uk: {
      title: 'Новий bare-metal сервер БД має активний vPC-лінк на вузлах 111/112, але жоден endpoint не вивчається',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Новий bare-metal вузол БД (`10.103.1.45/24`, тегований `VLAN 121`) підключили до `ALPHA-LEAF-101/102` (`Node 111/112`) на `Eth1/10` у `TEN-PRODUCTION` -> `AP-ERP-3TIER` -> `EPG-DB`. Обидва `25G` LACP-лінки у стані `up/up`, проте `show endpoint` не містить жодного MAC/IP, а пінги до `10.103.1.1` не проходять.',
        reportedTopology:
          'Bare-metal DB (`10.103.1.45`, `vlan-121`) -> `SWP-LEAF-111-112` -> `IFS-SRV-VPC-10` (`Eth1/10`) -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`.',
        initialConstraints:
          'Не порушуйте роботу чинних серверів `EPG-DB` на `vlan-103` на вузлах `Node 111/112`.'
      },
      stage2Probes: [
        {
          id: 'aci379-p1',
          label: 'Перевірити `show vlan extended`, пул `VP-PHYS-STATIC` (`fvnsEncapBlk`) і помилки `EPG-DB` для `vlan-121`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `VP-PHYS-STATIC` охоплює лише `vlan-101..120`. Оскільки `vlan-121` відсутній у пулі домену `PHYS-DOM-PROD`, APIC піднімає `F0467` і не програмує VLAN у залізо `Node 111/112`.'
        },
        {
          id: 'aci379-p2',
          label: 'Перевірити стан port-channel LACP на `ALPHA-LEAF-101` `Eth1/10`',
          analysis:
            'Підтверджує, що фізичний канал LACP `(P)` працює; проблема в тому, що `VLAN 121` не розгорнутий на vPC.'
        },
        {
          id: 'aci379-p3',
          label: 'Перевірити фільтри контракту `CON-APP-TO-DB` у `TEN-PRODUCTION`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): контракти фільтрують уже вивчений трафік і не пояснюють нульове локальне вивчення endpoint.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci379-h1',
          label: 'Статичний пул `VP-PHYS-STATIC` обмежений діапазоном `vlan-101..120`, тому `vlan-121` не проходить валідацію пулу домену (`F0467`) і не розгортається в залізі `ALPHA-LEAF-101/102`.',
          feedback:
            'Підтверджено: `fvnsEncapBlk` закінчується на `vlan-120`, `show vlan extended` порожній для `121`, а `F0467` вказує на відсутність `vlan-121` у пулі.'
        },
        {
          id: 'aci379-h2',
          label: 'Узгодження LACP на `Eth1/10` призупинене через помилку на мережевій карті сервера.',
          feedback:
            'Спростовано: `show port-channel summary` показує `Eth1/10(P)` в активному агрегаті `IPG-VPC-SRV-LACP(PU)`.'
        },
        {
          id: 'aci379-h3',
          label: 'У `BD-DB-103` вимкнено `Unicast Routing`, що блокує L2 MAC-навчання.',
          feedback:
            'Спростовано: L2 MAC-навчання не залежить від `Unicast Routing`, а `VLAN 121` взагалі відсутній у таблиці VLAN комутатора.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci379-a1',
            label: 'Змінити режим пулу `VP-PHYS-STATIC` зі `static` на `dynamic`.',
            feedback:
              'Руйнівне рішення: переведення пулу в `dynamic` зламає всі чинні статичні привʼязки `vlan-101..120` у `PHYS-DOM-PROD`.'
          },
          {
            id: 'aci379-a2',
            label: 'Переконатися, що `vlan-121` не перетинається з `VP-VMM-DYN` або `VP-L3OUT-STATIC`, і додати статичний блок `vlan-121 - vlan-121` до `VP-PHYS-STATIC` у `PHYS-DOM-PROD`.',
            feedback:
              'Затверджене детерміноване виправлення: додавання `vlan-121` (`static`) негайно знімає `F0467` і програмує `EPG-DB` на `IPG-VPC-SRV-LACP` без впливу на чинні сервери.'
          },
          {
            id: 'aci379-a3',
            label: 'Додати `vlan-121` до `VP-L3OUT-STATIC` та привʼязати `L3DOM-WAN-BGP` до `EPG-DB`.',
            feedback:
              'Неприпустимо: `EPG-DB` є тенантним EPG застосунку й потребує Physical Domain (`PHYS-DOM-PROD`), а не L3Out Domain.'
          }
        ],
        preconditions: [
          'Перевірте відсутність перетину `vlan-121` з пулами `VP-VMM-DYN` (`1100-1199`), `VP-L3OUT-STATIC` (`3901-3910`) та Infra VLAN `3967`.',
          'Переконайтеся, що сервер очікує тегований `vlan-121` (`802.1Q` regular), відповідно до статичної привʼязки на `EPG-DB`.'
        ],
        riskWarning:
          'Ніколи не видаляйте і не змінюйте чинний блок `vlan-101..120` при додаванні `vlan-121` — лише додавайте новий діапазон або розширюйте верхню межу.',
        preventionSummary:
          'Перевіряйте межі цільових VLAN у `VP-PHYS-STATIC` у pre-deployment перевірках CI/CD до підключення нових серверів.'
      }
    },
    pl: {
      title: 'Nowy serwer bare-metal BD ma podniesiony link vPC na węzłach 111/112, lecz nie uczy się żadnych endpointów',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Nowy serwer bare-metal bazy danych (`10.103.1.45/24`, tagowany `VLAN 121`) podłączono do `ALPHA-LEAF-101/102` (`Node 111/112`) na `Eth1/10` w `TEN-PRODUCTION` -> `AP-ERP-3TIER` -> `EPG-DB`. Oba łącza `25G` LACP są `up/up`, jednak `show endpoint` nie wykazuje wpisów MAC/IP, a pingi do `10.103.1.1` nie działają.',
        reportedTopology:
          'Bare-metal DB (`10.103.1.45`, `vlan-121`) -> `SWP-LEAF-111-112` -> `IFS-SRV-VPC-10` (`Eth1/10`) -> `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `VP-PHYS-STATIC`.',
        initialConstraints:
          'Nie zakłócaj pracy istniejących serwerów `EPG-DB` działających na `vlan-103` na węzłach `Node 111/112`.'
      },
      stage2Probes: [
        {
          id: 'aci379-p1',
          label: 'Sprawdź `show vlan extended`, pulę `VP-PHYS-STATIC` (`fvnsEncapBlk`) oraz błędy `EPG-DB` dla `vlan-121`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `VP-PHYS-STATIC` obejmuje wyłącznie `vlan-101..120`. Ponieważ `vlan-121` nie mieści się w puli domeny `PHYS-DOM-PROD`, APIC zgłasza `F0467` i nie programuje VLAN-u w sprzęcie `Node 111/112`.'
        },
        {
          id: 'aci379-p2',
          label: 'Sprawdź stan port-channel LACP na `ALPHA-LEAF-101` `Eth1/10`',
          analysis:
            'Potwierdza prawidłowe zestawienie wiązki LACP `(P)`; problemem jest brak wdrożenia `VLAN 121` na porcie vPC.'
        },
        {
          id: 'aci379-p3',
          label: 'Sprawdź wpisy filtrów kontraktu `CON-APP-TO-DB` w `TEN-PRODUCTION`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): kontrakty filtrują ruch po nauczeniu endpointów i nie tłumaczą zerowej tablicy MAC/IP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci379-h1',
          label: 'Statyczna pula VLAN `VP-PHYS-STATIC` kończy się na `vlan-120`, przez co `vlan-121` nie przechodzi walidacji domeny (`F0467`) i nie jest programowany na `ALPHA-LEAF-101/102`.',
          feedback:
            'Potwierdzone: `fvnsEncapBlk` obejmuje tylko `vlan-101..120`, `show vlan extended` jest puste dla `121`, a `F0467` wskazuje brak `vlan-121` w puli.'
        },
        {
          id: 'aci379-h2',
          label: 'Negocjacja LACP na `Eth1/10` jest zawieszona przez błąd konfiguracji NIC serwera.',
          feedback:
            'Obalone: `show port-channel summary` pokazuje `Eth1/10(P)` w aktywnej grupie `IPG-VPC-SRV-LACP(PU)`.'
        },
        {
          id: 'aci379-h3',
          label: '`BD-DB-103` ma wyłączony `Unicast Routing`, co blokuje uczenie MAC w warstwie 2.',
          feedback:
            'Obalone: uczenie MAC w warstwie 2 nie zależy od `Unicast Routing`, a `VLAN 121` w ogóle nie istnieje w tablicy przełącznika.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci379-a1',
            label: 'Zmień tryb alokacji puli `VP-PHYS-STATIC` ze `static` na `dynamic`.',
            feedback:
              'Destrukcyjne: przełączenie puli na `dynamic` zepsuje wszystkie istniejące statyczne powiązania `vlan-101..120` w `PHYS-DOM-PROD`.'
          },
          {
            id: 'aci379-a2',
            label: 'Upewnij się, że `vlan-121` nie koliduje z `VP-VMM-DYN` ani `VP-L3OUT-STATIC`, i dodaj statyczny blok `vlan-121 - vlan-121` do `VP-PHYS-STATIC` w `PHYS-DOM-PROD`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: dopisanie `vlan-121` (`static`) usuwa błąd `F0467` i programuje `EPG-DB` na `IPG-VPC-SRV-LACP` bez wpływu na działające serwery.'
          },
          {
            id: 'aci379-a3',
            label: 'Dodaj `vlan-121` do `VP-L3OUT-STATIC` i podepnij `L3DOM-WAN-BGP` do `EPG-DB`.',
            feedback:
              'Niepoprawne: `EPG-DB` to EPG aplikacji wymagający Physical Domain (`PHYS-DOM-PROD`), a nie domeny L3Out.'
          }
        ],
        preconditions: [
          'Zweryfikuj brak nakładania się `vlan-121` z pulami `VP-VMM-DYN` (`1100-1199`), `VP-L3OUT-STATIC` (`3901-3910`) oraz Infra VLAN `3967`.',
          'Potwierdź, że serwer wysyła ruch tagowany `vlan-121` (`802.1Q` regular) zgodnie ze statycznym powiązaniem w `EPG-DB`.'
        ],
        riskWarning:
          'Nigdy nie usuwaj ani nie modyfikuj istniejącego bloku `vlan-101..120` przy dodawaniu `vlan-121` — dopisz nowy zakres lub rozszerz górną granicę.',
        preventionSummary:
          'Weryfikuj docelowe VLAN-y względem granic `VP-PHYS-STATIC` w testach CI/CD przed uruchomieniem nowych serwerów.'
      }
    }
  });

  // 380. Access Policy: Missing fvRsDomAtt on EPG
  addSim({
    id: 'aci-sim-380',
    en: {
      title: 'New Web Application EPG Static Port Binding Leaves Node 113 Port Untrafficable Despite Valid VLAN Pool Entry',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'A newly deployed single-homed appliance (`10.101.1.77/24`) connected to `ALPHA-LEAF-103` (`Node 113`) `Eth1/5` (`vlan-101`) cannot reach its `BD-WEB-101` gateway `10.101.1.1`. Static path binding `pod-1/paths-113/pathep-[eth1/5]` was created under a new `EPG-WEB-PARTNER`, and `vlan-101` is confirmed inside `VP-PHYS-STATIC`.',
        reportedTopology:
          'Appliance (`10.101.1.77`) -> `ALPHA-LEAF-103` `Eth1/5` (`IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`) -> `TEN-PRODUCTION` / `AP-ERP-3TIER` / `EPG-WEB-PARTNER`.',
        initialConstraints:
          'Do not move existing `EPG-WEB` hosts off `Node 113` or alter `VP-PHYS-STATIC`.'
      },
      stage2Probes: [
        {
          id: 'aci380-p1',
          label: 'Query `fvRsDomAtt` and `faultInst` under `EPG-WEB-PARTNER` and check `show vlan extended` on `ALPHA-LEAF-103`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-WEB-PARTNER"\'\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-WEB-PARTNER"\' | egrep "code|descr"\nALPHA-LEAF-103# show interface eth1/5 switchport | include Operational',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-WEB-PARTNER"\'\n' +
            'No Mos found\n' +
            'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-WEB-PARTNER"\' | egrep "code|descr"\n' +
            'code: F0467  descr: invalid-path: encap vlan-101 has no domain association on EPG-WEB-PARTNER\n' +
            'ALPHA-LEAF-103# show interface eth1/5 switchport | include Operational\n' +
            '  Operational Mode: trunk  Access Mode VLAN: 1 (default)  Trunking VLANs Enabled: NONE',
          analysis:
            'High-signal isolation (+2 min MTTR): `EPG-WEB-PARTNER` has zero `fvRsDomAtt` domain bindings (`No Mos found`). Even though `AEP-PROD-SERVERS` links to `PHYS-DOM-PROD` and `vlan-101` is in `VP-PHYS-STATIC`, ACI requires the EPG itself to associate with `PHYS-DOM-PROD` before deploying static path VLANs (`Trunking VLANs Enabled: NONE`).'
        },
        {
          id: 'aci380-p2',
          label: 'Inspect `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` relation (`infraRsDomP`) on `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c infraRsDomP -f \'infra.RsDomP.dn*"AEP-PROD-SERVERS"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/infra/attentp-AEP-PROD-SERVERS/rsdomP-[uni/phys-PHYS-DOM-PROD]  state: formed',
          analysis:
            'Proves the Access Policy side (`AEP -> Physical Domain`) is healthy, narrowing the broken link to the Tenant EPG (`fvRsDomAtt`).'
        },
        {
          id: 'aci380-p3',
          label: 'Check `BD-WEB-101` subnet `10.101.1.1/24` on `ALPHA-LEAF-103`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-103# show ip interface vrf TEN-PRODUCTION:VRF-PROD | grep -A3 10.101.1.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vlan1001, Interface status: protocol-up/link-up/admin-up, IP: 10.101.1.1/24',
          analysis:
            'Low-signal detour (+5 min MTTR): the BD SVI is already up on `Node 113` because `EPG-WEB` is active there; the fault is port-level encapsulation deployment on `Eth1/5`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci380-h1',
          label: '`EPG-WEB-PARTNER` is missing its Physical Domain association (`fvRsDomAtt` to `PHYS-DOM-PROD`), so APIC raises `F0467` and leaves `ALPHA-LEAF-103` `Eth1/5` with `Trunking VLANs Enabled: NONE`.',
          isCorrect: true,
          feedback:
            'Confirmed: `moquery -c fvRsDomAtt` under `EPG-WEB-PARTNER` returns zero MOs while `AEP-PROD-SERVERS` already binds `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h2',
          label: '`AEP-PROD-SERVERS` is missing a link to `PHYS-DOM-PROD` in Fabric Access Policies.',
          isCorrect: false,
          feedback:
            'Disproved: `infraRsDomP` on `AEP-PROD-SERVERS` is `formed` for `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h3',
          label: '`BD-WEB-101` failed to deploy SVI `10.101.1.1/24` onto `ALPHA-LEAF-103`.',
          isCorrect: false,
          feedback:
            'Disproved: `show ip interface` confirms `10.101.1.1/24` is `protocol-up/link-up` on `Node 113`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci380-a1',
            label: 'Associate `PHYS-DOM-PROD` (`fvRsDomAtt`) to `EPG-WEB-PARTNER` inside `TEN-PRODUCTION -> AP-ERP-3TIER -> EPG-WEB-PARTNER -> Domains`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes the mandatory EPG-to-Domain link (`fvRsDomAtt`), clears `F0467`, and deploys `vlan-101` onto `ALPHA-LEAF-103` `Eth1/5`.'
          },
          {
            id: 'aci380-a2',
            label: 'Remove `PHYS-DOM-PROD` from `AEP-PROD-SERVERS` and recreate `IPG-ACC-SINGLE`.',
            isSafe: false,
            feedback:
              'Destructive: detaching `PHYS-DOM-PROD` from `AEP-PROD-SERVERS` breaks every production physical server port using that AEP.'
          },
          {
            id: 'aci380-a3',
            label: 'Change static path binding on `Eth1/5` from `regular` (`802.1Q`) to `native` (`untagged`) without adding a domain.',
            isSafe: false,
            feedback:
              'Ineffective: untagged/native bindings still require `fvRsDomAtt` domain validation and would mismatch tagged traffic from the appliance.'
          }
        ],
        preconditions: [
          'Verify `EPG-WEB-PARTNER` has the intended contract bindings and BD (`BD-WEB-101`) attached before opening port traffic.',
          'Confirm `Eth1/5` deployment immediacy (`On Demand` vs `Immediate`) meets operational policy.'
        ],
        riskWarning:
          'Attaching `PHYS-DOM-PROD` immediately enables `vlan-101` on `Eth1/5`; confirm no unintended hosts share `Eth1/5` before committing.',
        fixCommands:
          '! Associate PHYS-DOM-PROD to EPG-WEB-PARTNER via APIC REST API:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB-PARTNER.json \\\n' +
          '  -d \'{"fvRsDomAtt":{"attributes":{"tDn":"uni/phys-PHYS-DOM-PROD"}}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB-PARTNER/rsdomAtt-[uni/phys-PHYS-DOM-PROD].json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show interface eth1/5 switchport | include Trunking\n' +
          '  Trunking VLANs Enabled: 101\n' +
          'ALPHA-LEAF-103# show endpoint ip 10.101.1.77\n' +
          ' 10.101.1.77   0050.5688.1077   L   eth1/5   vlan-101',
        preventionSummary:
          'Include `fvRsDomAtt` (`PHYS-DOM-PROD`) inside standard EPG Terraform/Ansible templates so static port bindings are never committed without a domain association.'
      }
    },
    uk: {
      title: 'Статична привʼязка порту нового веб-EPG залишає порт Node 113 без трафіку попри наявність VLAN у пулі',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Щойно розгорнутий пристрій (`10.101.1.77/24`), підключений до `ALPHA-LEAF-103` (`Node 113`) на `Eth1/5` (`vlan-101`), не може досягти шлюзу `BD-WEB-101` `10.101.1.1`. Статичну привʼязку `pod-1/paths-113/pathep-[eth1/5]` створено в новому `EPG-WEB-PARTNER`, а `vlan-101` підтверджено в `VP-PHYS-STATIC`.',
        reportedTopology:
          'Пристрій (`10.101.1.77`) -> `ALPHA-LEAF-103` `Eth1/5` (`IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`) -> `TEN-PRODUCTION` / `AP-ERP-3TIER` / `EPG-WEB-PARTNER`.',
        initialConstraints:
          'Не переносьте робочі хости `EPG-WEB` із `Node 113` і не змінюйте `VP-PHYS-STATIC`.'
      },
      stage2Probes: [
        {
          id: 'aci380-p1',
          label: 'Перевірити `fvRsDomAtt` і `faultInst` для `EPG-WEB-PARTNER`, а також `show interface eth1/5 switchport` на `ALPHA-LEAF-103`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `EPG-WEB-PARTNER` не має жодної привʼязки домену (`fvRsDomAtt`). Хоча `AEP-PROD-SERVERS` посилається на `PHYS-DOM-PROD`, ACI вимагає привʼязки домену безпосередньо до EPG (`Trunking VLANs Enabled: NONE`).'
        },
        {
          id: 'aci380-p2',
          label: 'Перевірити звʼязок `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`infraRsDomP`) на `APIC-ALPHA-01`',
          analysis:
            'Підтверджує, що ланцюжок політик доступу (`AEP -> Physical Domain`) справний, звужуючи розрив до тенантного EPG (`fvRsDomAtt`).'
        },
        {
          id: 'aci380-p3',
          label: 'Перевірити підмережу `BD-WEB-101` `10.101.1.1/24` на `ALPHA-LEAF-103`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): SVI для BD уже піднятий на `Node 113` завдяки `EPG-WEB`; проблема в розгортанні інкапсуляції на `Eth1/5`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci380-h1',
          label: 'У `EPG-WEB-PARTNER` відсутня асоціація з Physical Domain (`fvRsDomAtt` до `PHYS-DOM-PROD`), тому APIC піднімає `F0467` і залишає `ALPHA-LEAF-103` `Eth1/5` без транкових VLAN.',
          feedback:
            'Підтверджено: `moquery -c fvRsDomAtt` для `EPG-WEB-PARTNER` повертає нуль обʼєктів, тоді як `AEP-PROD-SERVERS` уже повʼязаний із `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h2',
          label: 'В `AEP-PROD-SERVERS` відсутнє посилання на `PHYS-DOM-PROD` у Fabric Access Policies.',
          feedback:
            'Спростовано: `infraRsDomP` на `AEP-PROD-SERVERS` перебуває в стані `formed` для `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h3',
          label: '`BD-WEB-101` не розгорнув SVI `10.101.1.1/24` на `ALPHA-LEAF-103`.',
          feedback:
            'Спростовано: `show ip interface` підтверджує активний SVI `10.101.1.1/24` на `Node 113`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci380-a1',
            label: 'Привʼязати `PHYS-DOM-PROD` (`fvRsDomAtt`) до `EPG-WEB-PARTNER` у `TEN-PRODUCTION -> AP-ERP-3TIER -> EPG-WEB-PARTNER -> Domains`.',
            feedback:
              'Затверджене детерміноване виправлення: замикає обовʼязковий звʼязок EPG-домен (`fvRsDomAtt`), знімає `F0467` і програмує `vlan-101` на `ALPHA-LEAF-103` `Eth1/5`.'
          },
          {
            id: 'aci380-a2',
            label: 'Видалити `PHYS-DOM-PROD` із `AEP-PROD-SERVERS` і перестворити `IPG-ACC-SINGLE`.',
            feedback:
              'Руйнівно: відʼєднання `PHYS-DOM-PROD` від `AEP-PROD-SERVERS` вимкне всі продакшн-порти серверів із цим AEP.'
          },
          {
            id: 'aci380-a3',
            label: 'Змінити режим статичної привʼязки на `Eth1/5` із `regular` (`802.1Q`) на `native` (`untagged`) без додавання домену.',
            feedback:
              'Неефективно: режим `untagged`/`native` так само вимагає валідації домену `fvRsDomAtt` і не збігатиметься з тегованим трафіком.'
          }
        ],
        preconditions: [
          'Перевірте правильність контрактів і привʼязку до `BD-WEB-101` на `EPG-WEB-PARTNER` перед відкриттям порту.',
          'Уточніть політику негайності розгортання (`On Demand` vs `Immediate`) на `Eth1/5`.'
        ],
        riskWarning:
          'Привʼязка `PHYS-DOM-PROD` негайно активує `vlan-101` на `Eth1/5`; переконайтеся, що на порту немає сторонніх хостів.',
        preventionSummary:
          'Закладіть `fvRsDomAtt` (`PHYS-DOM-PROD`) у стандартні шаблони Terraform/Ansible для EPG, щоб статичні привʼязки не створювалися без домену.'
      }
    },
    pl: {
      title: 'Statyczne powiązanie portu nowego EPG webowego pozostawia port Node 113 bez ruchu mimo poprawnego wpisu w puli VLAN',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Nowo wdrożone urządzenie (`10.101.1.77/24`) podpięte do `ALPHA-LEAF-103` (`Node 113`) na `Eth1/5` (`vlan-101`) nie osiąga swojej bramy `BD-WEB-101` `10.101.1.1`. W nowym `EPG-WEB-PARTNER` dodano statyczne powiązanie `pod-1/paths-113/pathep-[eth1/5]`, a `vlan-101` znajduje się w `VP-PHYS-STATIC`.',
        reportedTopology:
          'Urządzenie (`10.101.1.77`) -> `ALPHA-LEAF-103` `Eth1/5` (`IFS-APP-ACC-05`, `IPG-ACC-SINGLE`, `AEP-PROD-SERVERS`, `PHYS-DOM-PROD`) -> `TEN-PRODUCTION` / `AP-ERP-3TIER` / `EPG-WEB-PARTNER`.',
        initialConstraints:
          'Nie przenoś działających hostów `EPG-WEB` z `Node 113` i nie modyfikuj `VP-PHYS-STATIC`.'
      },
      stage2Probes: [
        {
          id: 'aci380-p1',
          label: 'Sprawdź `fvRsDomAtt` i `faultInst` w `EPG-WEB-PARTNER` oraz `show interface eth1/5 switchport` na `ALPHA-LEAF-103`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `EPG-WEB-PARTNER` nie ma żadnego powiązania domeny (`fvRsDomAtt`). Mimo że `AEP-PROD-SERVERS` wskazuje `PHYS-DOM-PROD`, ACI wymaga jawnego przypisania domeny do samego EPG (`Trunking VLANs Enabled: NONE`).'
        },
        {
          id: 'aci380-p2',
          label: 'Sprawdź relację `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`infraRsDomP`) na `APIC-ALPHA-01`',
          analysis:
            'Potwierdza, że część Access Policy (`AEP -> Physical Domain`) jest poprawna, zawężając problem do EPG tenanta (`fvRsDomAtt`).'
        },
        {
          id: 'aci380-p3',
          label: 'Zweryfikuj podsieć `BD-WEB-101` `10.101.1.1/24` na `ALPHA-LEAF-103`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): interfejs SVI dla BD jest już podniesiony na `Node 113` dzięki `EPG-WEB`; problemem jest brak wdrożenia enkapsulacji na porcie `Eth1/5`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci380-h1',
          label: '`EPG-WEB-PARTNER` nie ma powiązania z Physical Domain (`fvRsDomAtt` do `PHYS-DOM-PROD`), przez co APIC zgłasza `F0467` i pozostawia `Eth1/5` na `ALPHA-LEAF-103` bez VLAN-ów na trunku.',
          feedback:
            'Potwierdzone: `moquery -c fvRsDomAtt` w `EPG-WEB-PARTNER` nie zwraca obiektów, podczas gdy `AEP-PROD-SERVERS` ma już poprawne powiązanie z `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h2',
          label: '`AEP-PROD-SERVERS` nie ma przypisanej domeny `PHYS-DOM-PROD` w Fabric Access Policies.',
          feedback:
            'Obalone: `infraRsDomP` na `AEP-PROD-SERVERS` ma stan `formed` dla `PHYS-DOM-PROD`.'
        },
        {
          id: 'aci380-h3',
          label: '`BD-WEB-101` nie wdrożył SVI `10.101.1.1/24` na `ALPHA-LEAF-103`.',
          feedback:
            'Obalone: `show ip interface` potwierdza działające SVI `10.101.1.1/24` na `Node 113`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci380-a1',
            label: 'Powiąż `PHYS-DOM-PROD` (`fvRsDomAtt`) z `EPG-WEB-PARTNER` w `TEN-PRODUCTION -> AP-ERP-3TIER -> EPG-WEB-PARTNER -> Domains`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zamyka wymagany łańcuch EPG -> Domain (`fvRsDomAtt`), usuwa `F0467` i programuje `vlan-101` na `ALPHA-LEAF-103` `Eth1/5`.'
          },
          {
            id: 'aci380-a2',
            label: 'Usuń `PHYS-DOM-PROD` z `AEP-PROD-SERVERS` i utwórz ponownie `IPG-ACC-SINGLE`.',
            feedback:
              'Destrukcyjne: odpięcie `PHYS-DOM-PROD` od `AEP-PROD-SERVERS` odetnie wszystkie produkcyjne porty serwerowe korzystające z tego AEP.'
          },
          {
            id: 'aci380-a3',
            label: 'Zmień tryb powiązania na `Eth1/5` z `regular` (`802.1Q`) na `native` (`untagged`) bez dodawania domeny.',
            feedback:
              'Nieskuteczne: powiązania `untagged`/`native` również wymagają walidacji domeny `fvRsDomAtt` i nie obsłużą ramek tagowanych.'
          }
        ],
        preconditions: [
          'Zweryfikuj kontrakty oraz powiązanie z `BD-WEB-101` w `EPG-WEB-PARTNER` przed wpuszczeniem ruchu.',
          'Potwierdź tryb wdrożenia na `Eth1/5` (`On Demand` vs `Immediate`).'
        ],
        riskWarning:
          'Powiązanie `PHYS-DOM-PROD` natychmiast włącza `vlan-101` na `Eth1/5`; upewnij się, że do portu nie są podpięte inne hosty.',
        preventionSummary:
          'Uwzględnij `fvRsDomAtt` (`PHYS-DOM-PROD`) w standardowych szablonach Terraform/Ansible dla EPG, aby statyczne porty nigdy nie powstawały bez domeny.'
      }
    }
  });

  // 381. Access Policy: Wrong interface selector port range
  addSim({
    id: 'aci-sim-381',
    en: {
      title: 'Leaf Port Eth1/15 Negotiates Link Up at 25G Yet Ignores CDP/LLDP/LACP Access Settings Applied to IFP-LEAF-113',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'A manufacturing server connected to `ALPHA-LEAF-103` (`Node 113`) `Eth1/15` shows physical link up (`25G`), but `LLDP` neighbors are missing, `BPDU Guard` never engages, and `EPG-ERP-MFG` (`vlan-104`) traffic never enters the fabric. Ports `Eth1/5–14` in the same `IFP-LEAF-113` interface profile work normally.',
        reportedTopology:
          'Server -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/15` -> `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-MFG-ACC` -> `IPG-ACC-SINGLE` (`CDP On`, `LLDP On`, `BPDU Guard`) -> `AEP-PROD-SERVERS` -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Do not disrupt `Eth1/5–14` on `ALPHA-LEAF-103` while troubleshooting `Eth1/15`.'
      },
      stage2Probes: [
        {
          id: 'aci381-p1',
          label: 'Inspect `infraPortBlk` under `IFP-LEAF-113` and `show interface eth1/15` policy attachment on `ALPHA-LEAF-103`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c infraPortBlk -f \'infra.PortBlk.dn*"IFP-LEAF-113"\'\nALPHA-LEAF-103# show running-config interface eth1/15\nALPHA-LEAF-103# show lldp interface eth1/15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c infraPortBlk -f \'infra.PortBlk.dn*"IFP-LEAF-113"\'\n' +
            'dn: uni/infra/accportprof-IFP-LEAF-113/hports-IFS-APP-ACC-05-typ-range/portblk-block2\n' +
            'fromCard: 1  toCard: 1  fromPort: 5  toPort: 14\n' +
            'dn: uni/infra/accportprof-IFP-LEAF-113/hports-IFS-MFG-ACC-typ-range/portblk-block3\n' +
            'fromCard: 1  toCard: 1  fromPort: 16  toPort: 18   [Eth1/15 omitted!]\n' +
            'ALPHA-LEAF-103# show running-config interface eth1/15\n' +
            'interface Ethernet1/15\n' +
            '  ! default interface — no IPG / no LLDP / no switchport policy attached',
          analysis:
            'High-signal isolation (+2 min MTTR): `IFS-APP-ACC-05` covers `1/5–14` and `IFS-MFG-ACC` starts at `1/16–18`, leaving `Eth1/15` completely outside any `infraPortBlk` selector range (`default interface`).'
        },
        {
          id: 'aci381-p2',
          label: 'Check `EPG-ERP-MFG` static path binding for `Node 113` `Eth1/15` on `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-ERP-MFG"\' | egrep "tDn|encap"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'tDn: topology/pod-1/paths-113/pathep-[eth1/15]  encap: vlan-104',
          analysis:
            'Confirms the tenant `fvRsPathAtt` specifies `eth1/15`, which remains unapplied because no `infraHPortS` / `infraPortBlk` binds `Eth1/15` to `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-p3',
          label: 'Reseat SFP28 optic in `ALPHA-LEAF-103` `Eth1/15`',
          signal: 'low',
          mttrDeltaMin: 6,
          command: 'ALPHA-LEAF-103# show interface eth1/15 transceiver details',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Ethernet1/15 SFP28-25G-SR  Rx Power: -2.1 dBm  Tx Power: -1.8 dBm  Status: ok',
          analysis:
            'Low-signal detour (+6 min MTTR): optical Rx/Tx power is healthy; physical reseating wastes time and disconnects the link unnecessarily.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci381-h1',
          label: '`IFS-MFG-ACC` `infraPortBlk` inside `IFP-LEAF-113` specifies ports `1/16–18` instead of `1/15–18`, leaving `Eth1/15` unmapped to `IPG-ACC-SINGLE` and `AEP-PROD-SERVERS`.',
          isCorrect: true,
          feedback:
            'Confirmed: `infraPortBlk` runs `1/5–14` and `1/16–18`, leaving `Eth1/15` as an unconfigured default port with no LLDP or `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-h2',
          label: '`EPG-ERP-MFG` static path binding points to `eth1/16` instead of `eth1/15`.',
          isCorrect: false,
          feedback:
            'Disproved: `fvRsPathAtt` already specifies `pathep-[eth1/15]` and `vlan-104`.'
        },
        {
          id: 'aci381-h3',
          label: 'The SFP28 transceiver in `Eth1/15` has a failing optical receiver.',
          isCorrect: false,
          feedback:
            'Disproved: Rx power is `-2.1 dBm` and the physical link is `up` at `25G`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci381-a1',
            label: 'Update `IFS-MFG-ACC` `infraPortBlk` (`block3`) under `IFP-LEAF-113` from `1/16–18` to `1/15–18` (without altering `1/5–14`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: binds `Eth1/15` to `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD`, applying LLDP/BPDU Guard and deploying `vlan-104` immediately without touching `Eth1/5–14`.'
          },
          {
            id: 'aci381-a2',
            label: 'Delete `IFP-LEAF-113` and recreate a single selector covering `1/1–48` mapped to `IPG-ACC-SINGLE`.',
            isSafe: false,
            feedback:
              'Service-breaking: deleting `IFP-LEAF-113` drops all active production hosts on `Eth1/5–14` and overrides unrelated ports `1/1–48`.'
          },
          {
            id: 'aci381-a3',
            label: 'Attach `IPG-ACC-SINGLE` directly to `SWP-LEAF-113` via `Configure terminal` on `ALPHA-LEAF-103`.',
            isSafe: false,
            feedback:
              'Invalid: Switch Profiles (`SWP`) map to Interface Profiles (`IFP`), not IPGs directly, and local NX-OS CLI edits are rejected/overwritten in ACI.'
          }
        ],
        preconditions: [
          'Verify `Eth1/15` is not referenced by any conflicting vPC or L3Out interface selector on `Node 113`.',
          'Confirm `Eth1/16–18` remain included in `block3` if any devices are attached there.'
        ],
        riskWarning:
          'Extending `fromPort: 15` on `IFS-MFG-ACC` brings `Eth1/15` under `IPG-ACC-SINGLE` (`BPDU Guard` enabled); ensure the attached server is not running STP BPDUs.',
        fixCommands:
          '! Expand IFS-MFG-ACC port block from 1/16-18 to 1/15-18 via APIC REST API:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/accportprof-IFP-LEAF-113/hports-IFS-MFG-ACC-typ-range/portblk-block3.json \\\n' +
          '  -d \'{"infraPortBlk":{"attributes":{"fromCard":"1","toCard":"1","fromPort":"15","toPort":"18"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/accportprof-IFP-LEAF-113/hports-IFS-MFG-ACC-typ-range/portblk-block3.json \\\n' +
          '  -d \'{"infraPortBlk":{"attributes":{"fromCard":"1","toCard":"1","fromPort":"16","toPort":"18"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show lldp neighbors interface eth1/15\n' +
          'Device ID: mfg-srv-15.euroforge.lab  Port ID: ens1f0\n' +
          'ALPHA-LEAF-103# show vlan extended | grep 104\n' +
          ' 104  TEN-PRODUCTION:AP-ERP-3TIER:EPG-ERP-MFG  enet  vxlan-9004  Eth1/15',
        preventionSummary:
          'Enforce automated port-block coverage audits checking every tenant `fvRsPathAtt` against `infraPortBlk` ranges in `IFP-*` profiles.'
      }
    },
    uk: {
      title: 'Порт Eth1/15 піднімається на 25G, але ігнорує політики CDP/LLDP/LACP, налаштовані в IFP-LEAF-113',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Виробничий сервер, підключений до `ALPHA-LEAF-103` (`Node 113`) на `Eth1/15`, має фізичний лінк (`25G`), але сусіди `LLDP` відсутні, `BPDU Guard` не активується, а трафік `EPG-ERP-MFG` (`vlan-104`) не потрапляє у фабрику. Порти `Eth1/5–14` у тому ж профілі `IFP-LEAF-113` працюють нормально.',
        reportedTopology:
          'Сервер -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/15` -> `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-MFG-ACC` -> `IPG-ACC-SINGLE` (`CDP On`, `LLDP On`, `BPDU Guard`) -> `AEP-PROD-SERVERS` -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Не зачіпайте порти `Eth1/5–14` на `ALPHA-LEAF-103` під час діагностики `Eth1/15`.'
      },
      stage2Probes: [
        {
          id: 'aci381-p1',
          label: 'Перевірити блоки портів `infraPortBlk` в `IFP-LEAF-113` і конфігурацію `Eth1/15` на `ALPHA-LEAF-103`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `IFS-APP-ACC-05` охоплює `1/5–14`, а `IFS-MFG-ACC` починається з `1/16–18`, залишаючи `Eth1/15` поза будь-яким `infraPortBlk` (`default interface`).'
        },
        {
          id: 'aci381-p2',
          label: 'Перевірити статичну привʼязку `EPG-ERP-MFG` для `Node 113` `Eth1/15` на `APIC-ALPHA-01`',
          analysis:
            'Підтверджує, що `fvRsPathAtt` коректно вказує `eth1/15`, але не застосовується, доки порт не потрапить у `infraPortBlk` з `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-p3',
          label: 'Перевстановити модуль SFP28 у `ALPHA-LEAF-103` `Eth1/15`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): оптичні рівні Rx/Tx у нормі; перевстановлення лише марно розриває фізичний лінк.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci381-h1',
          label: 'Блок портів `infraPortBlk` у `IFS-MFG-ACC` під `IFP-LEAF-113` вказує `1/16–18` замість `1/15–18`, залишаючи `Eth1/15` без привʼязки до `IPG-ACC-SINGLE` та `AEP-PROD-SERVERS`.',
          feedback:
            'Підтверджено: `infraPortBlk` покриває `1/5–14` та `1/16–18`, через що `Eth1/15` залишається портом за замовчуванням без LLDP і `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-h2',
          label: 'Статична привʼязка `EPG-ERP-MFG` помилково вказує `eth1/16` замість `eth1/15`.',
          feedback:
            'Спростовано: `fvRsPathAtt` уже налаштовано на `pathep-[eth1/15]` із `vlan-104`.'
        },
        {
          id: 'aci381-h3',
          label: 'Трансивер SFP28 у `Eth1/15` має несправний оптичний приймач.',
          feedback:
            'Спростовано: потужність Rx становить `-2.1 dBm`, а фізичний лінк піднятий на `25G`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci381-a1',
            label: 'Розширити `infraPortBlk` (`block3`) у `IFS-MFG-ACC` під `IFP-LEAF-113` з `1/16–18` на `1/15–18`, не змінюючи `1/5–14`.',
            feedback:
              'Затверджене детерміноване виправлення: привʼязує `Eth1/15` до `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS`, негайно вмикаючи LLDP/BPDU Guard і `vlan-104` без впливу на `Eth1/5–14`.'
          },
          {
            id: 'aci381-a2',
            label: 'Видалити `IFP-LEAF-113` і створити один селектор на `1/1–48` із привʼязкою до `IPG-ACC-SINGLE`.',
            feedback:
              'Руйнівне рішення: видалення `IFP-LEAF-113` перерве роботу всіх хостів на `Eth1/5–14` і перезапише інші порти `1/1–48`.'
          },
          {
            id: 'aci381-a3',
            label: 'Привʼязати `IPG-ACC-SINGLE` напряму до `SWP-LEAF-113` або через `configure terminal` на `ALPHA-LEAF-103`.',
            feedback:
              'Неприпустимо: Switch Profiles посилаються на Interface Profiles (`IFP`), а не на IPG напряму, і локальні зміни NX-OS CLI в ACI не діють.'
          }
        ],
        preconditions: [
          'Перевірте, що `Eth1/15` не входить у жоден конфліктний vPC- або L3Out-селектор на `Node 113`.',
          'Переконайтеся, що `Eth1/16–18` залишаються в `block3`, якщо там підключені інші пристрої.'
        ],
        riskWarning:
          'Розширення `fromPort: 15` у `IFS-MFG-ACC` активує `IPG-ACC-SINGLE` із `BPDU Guard` на `Eth1/15`; переконайтеся, що сервер не надсилає STP BPDU.',
        preventionSummary:
          'Впровадьте автоматичний аудит відповідності всіх тенантних `fvRsPathAtt` діапазонам `infraPortBlk` у профілях `IFP-*`.'
      }
    },
    pl: {
      title: 'Port Eth1/15 podnosi link 25G, lecz ignoruje ustawienia CDP/LLDP/LACP przypisane w IFP-LEAF-113',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Serwer produkcyjny podłączony do `ALPHA-LEAF-103` (`Node 113`) na `Eth1/15` ma aktywny link fizyczny (`25G`), jednak brakuje sąsiadów `LLDP`, `BPDU Guard` nie działa, a ruch `EPG-ERP-MFG` (`vlan-104`) nie trafia do fabric. Porty `Eth1/5–14` w tym samym profilu `IFP-LEAF-113` działają poprawnie.',
        reportedTopology:
          'Serwer -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/15` -> `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-MFG-ACC` -> `IPG-ACC-SINGLE` (`CDP On`, `LLDP On`, `BPDU Guard`) -> `AEP-PROD-SERVERS` -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Nie zakłócaj działania portów `Eth1/5–14` na `ALPHA-LEAF-103` podczas diagnozowania `Eth1/15`.'
      },
      stage2Probes: [
        {
          id: 'aci381-p1',
          label: 'Sprawdź bloki portów `infraPortBlk` w `IFP-LEAF-113` oraz konfigurację `Eth1/15` na `ALPHA-LEAF-103`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `IFS-APP-ACC-05` obejmuje `1/5–14`, a `IFS-MFG-ACC` zaczyna się od `1/16–18`, pozostawiając `Eth1/15` poza jakimkolwiek zakresem `infraPortBlk` (`default interface`).'
        },
        {
          id: 'aci381-p2',
          label: 'Sprawdź statyczne powiązanie `EPG-ERP-MFG` dla `Node 113` `Eth1/15` na `APIC-ALPHA-01`',
          analysis:
            'Potwierdza, że `fvRsPathAtt` poprawnie wskazuje `eth1/15`, ale nie jest wdrażane bez wpisu `infraPortBlk` z `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-p3',
          label: 'Wyjmij i włóż ponownie moduł SFP28 w `ALPHA-LEAF-103` `Eth1/15`',
          analysis:
            'Objazd o niskim sygnale (+6 min MTTR): moce optyczne Rx/Tx są prawidłowe; ponowne wpinanie niepotrzebnie zrywa link.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci381-h1',
          label: 'Blok portów `infraPortBlk` w `IFS-MFG-ACC` pod `IFP-LEAF-113` obejmuje `1/16–18` zamiast `1/15–18`, pozostawiając `Eth1/15` bez przypisania do `IPG-ACC-SINGLE` i `AEP-PROD-SERVERS`.',
          feedback:
            'Potwierdzone: `infraPortBlk` pokrywa `1/5–14` oraz `1/16–18`, przez co `Eth1/15` jest domyślnym portem bez LLDP i `AEP-PROD-SERVERS`.'
        },
        {
          id: 'aci381-h2',
          label: 'Statyczne powiązanie `EPG-ERP-MFG` wskazuje błędnie `eth1/16` zamiast `eth1/15`.',
          feedback:
            'Obalone: `fvRsPathAtt` już wskazuje `pathep-[eth1/15]` z `vlan-104`.'
        },
        {
          id: 'aci381-h3',
          label: 'Transceiver SFP28 w `Eth1/15` ma uszkodzony odbiornik optyczny.',
          feedback:
            'Obalone: moc Rx wynosi `-2.1 dBm`, a łącze fizyczne jest podniesione przy `25G`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci381-a1',
            label: 'Rozszerz `infraPortBlk` (`block3`) w `IFS-MFG-ACC` pod `IFP-LEAF-113` z `1/16–18` na `1/15–18` bez zmian na `1/5–14`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: wiąże `Eth1/15` z `IPG-ACC-SINGLE` -> `AEP-PROD-SERVERS`, natychmiast uruchamiając LLDP/BPDU Guard i `vlan-104` bez wpływu na `Eth1/5–14`.'
          },
          {
            id: 'aci381-a2',
            label: 'Usuń `IFP-LEAF-113` i utwórz jeden selektor obejmujący `1/1–48` przypisany do `IPG-ACC-SINGLE`.',
            feedback:
              'Destrukcyjne: usunięcie `IFP-LEAF-113` przerwie ruch hostów na `Eth1/5–14` i nadpisze pozostałe porty `1/1–48`.'
          },
          {
            id: 'aci381-a3',
            label: 'Przypisz `IPG-ACC-SINGLE` bezpośrednio do `SWP-LEAF-113` lub przez `configure terminal` na `ALPHA-LEAF-103`.',
            feedback:
              'Niepoprawne: profile Switch (`SWP`) wskazują profile interfejsów (`IFP`), a nie bezpośrednio IPG, zaś lokalne komendy NX-OS nie utrzymują się w ACI.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy `Eth1/15` nie należy do kolidującego selektora vPC lub L3Out na `Node 113`.',
          'Potwierdź, że porty `Eth1/16–18` pozostają w `block3`, jeśli są tam podpięte inne urządzenia.'
        ],
        riskWarning:
          'Ustawienie `fromPort: 15` w `IFS-MFG-ACC` włącza `IPG-ACC-SINGLE` z `BPDU Guard` na `Eth1/15`; upewnij się, że serwer nie wysyła ramek STP BPDU.',
        preventionSummary:
          'Wdróż automatyczne audyty spójności wszystkich tenanckich powiązań `fvRsPathAtt` z zakresami `infraPortBlk` w profilach `IFP-*`.'
      }
    }
  });

  // 382. Access Policy: Missing AEP on IPG
  addSim({
    id: 'aci-sim-382',
    en: {
      title: 'LACP Bundle Forms Cleanly on Node 111/112 Storage Port-Channel Yet Static EPG VLANs Fail to Deploy',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'A newly built vPC Policy Group (`IPG-VPC-STOR-02`) on `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/12`) brings up LACP `Po14` cleanly with LLDP neighbors visible, yet static path bindings for `EPG-DB` (`vlan-103`) on `IPG-VPC-STOR-02` never deploy to hardware and raise a path deployment fault.',
        reportedTopology:
          'Storage array (`10.103.1.90`) -> `ALPHA-LEAF-101/102` (`Eth1/12`) -> `IFS-STOR-VPC-12` -> `IPG-VPC-STOR-02` -> intended `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Do not bounce `IPG-VPC-SRV-LACP` (`Eth1/10`) serving active database servers on the same leaf pair.'
      },
      stage2Probes: [
        {
          id: 'aci382-p1',
          label: 'Inspect `infraRsAttEntP` on `IPG-VPC-STOR-02` and check `faultInst` on `EPG-DB`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c infraRsAttEntP -f \'infra.RsAttEntP.dn*"IPG-VPC-STOR-02"\'\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\' | egrep "code|descr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c infraRsAttEntP -f \'infra.RsAttEntP.dn*"IPG-VPC-STOR-02"\'\n' +
            'No Mos found   [AEP field left blank on IPG-VPC-STOR-02!]\n' +
            'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-DB"\' | egrep "code|descr"\n' +
            'code: F0467  descr: invalid-path: path IPG-VPC-STOR-02 has no AEP linking to domain PHYS-DOM-PROD',
          analysis:
            'High-signal isolation (+2 min MTTR): `IPG-VPC-STOR-02` has no `infraRsAttEntP` (Attachable Access Entity Profile) selected. Interface-level LACP/LLDP policies inside the IPG still run, so `Po14` comes up, while the VLAN/Domain bridge (`IPG -> AEP -> Domain -> VLAN Pool`) is severed.'
        },
        {
          id: 'aci382-p2',
          label: 'Verify `Po14` LACP status and LLDP neighbors on `ALPHA-LEAF-101` `Eth1/12`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show port-channel summary interface port-channel 14\nALPHA-LEAF-101# show lldp neighbors interface eth1/12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '14  IPG-VPC-STOR-02(PU)  Eth  LACP  Eth1/12(P)\n' +
            'Device ID: stor-array-02  Port ID: e0a',
          analysis:
            'Confirms LACP and LLDP policies inside `IPG-VPC-STOR-02` are programmed on `Node 111`, confirming the selector-to-IPG mapping works and isolating the break to the IPG-to-AEP link.'
        },
        {
          id: 'aci382-p3',
          label: 'Verify `vlan-103` exists in `VP-PHYS-STATIC` and `PHYS-DOM-PROD` is bound to `EPG-DB`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvRsDomAtt -f \'fv.RsDomAtt.dn*"EPG-DB"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/rsdomAtt-[uni/phys-PHYS-DOM-PROD]  state: formed',
          analysis:
            'Low-signal detour (+5 min MTTR): `EPG-DB` already uses `PHYS-DOM-PROD` and `vlan-103` successfully on `IPG-VPC-SRV-LACP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci382-h1',
          label: '`IPG-VPC-STOR-02` lacks an `infraRsAttEntP` binding to `AEP-PROD-SERVERS`, allowing LACP/LLDP to come up while blocking `PHYS-DOM-PROD` / `vlan-103` deployment (`F0467`).',
          isCorrect: true,
          feedback:
            'Confirmed: `moquery -c infraRsAttEntP` on `IPG-VPC-STOR-02` returns `No Mos found`, severing the AEP link required for VLAN deployment.'
        },
        {
          id: 'aci382-h2',
          label: 'vPC peer-link or domain ID mismatch between `ALPHA-LEAF-101` and `102` prevents `Po14` from forming.',
          isCorrect: false,
          feedback:
            'Disproved: `IPG-VPC-STOR-02(PU)` is bundled and active with `Eth1/12(P)`.'
        },
        {
          id: 'aci382-h3',
          label: '`EPG-DB` is missing `fvRsDomAtt` for `PHYS-DOM-PROD`.',
          isCorrect: false,
          feedback:
            'Disproved: `EPG-DB` already has `rsdomAtt-[uni/phys-PHYS-DOM-PROD]` in state `formed`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci382-a1',
            label: 'Bind `AEP-PROD-SERVERS` (`infraRsAttEntP`) to `IPG-VPC-STOR-02` under `Fabric -> Access Policies -> Interfaces -> Leaf Interfaces -> Policy Groups -> VPC Interface`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores the `IPG -> AEP -> PHYS-DOM-PROD -> VP-PHYS-STATIC` dependency chain, clears `F0467`, and programs `vlan-103` onto `Po14` without touching `IPG-VPC-SRV-LACP`.'
          },
          {
            id: 'aci382-a2',
            label: 'Enable `Infrastructure VLAN` checkbox on `AEP-PROD-SERVERS` to force VLAN `103` deployment.',
            isSafe: false,
            feedback:
              'Dangerous: `Enable Infrastructure VLAN` exposes the fabric Infra VLAN (`3967`) onto server ports (reserved for AVE/VMM/hypervisor infra), creating a security and loop risk without fixing the missing IPG AEP.'
          },
          {
            id: 'aci382-a3',
            label: 'Delete `IPG-VPC-STOR-02` and re-use `IPG-VPC-SRV-LACP` for `Eth1/12`.',
            isSafe: false,
            feedback:
              'Anti-pattern: sharing one vPC IPG across different physical servers/arrays merges their `Po` channel IDs into one port-channel, causing catastrophic LACP cross-cabling mismatch!'
          }
        ],
        preconditions: [
          'Verify `AEP-PROD-SERVERS` carries `PHYS-DOM-PROD` and has NO unintended EPG static infrastructure bindings (`infraGeneric` auto-deployed to all ports) unless desired.',
          'Confirm `IPG-VPC-STOR-02` is mapped solely to `Eth1/12` on `Node 111/112`.'
        ],
        riskWarning:
          'Never reuse a vPC IPG across separate hosts/arrays—each distinct vPC bundle requires its own dedicated vPC IPG.',
        fixCommands:
          '! Bind AEP-PROD-SERVERS to IPG-VPC-STOR-02 via APIC REST API:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/funcprof/accbundle-IPG-VPC-STOR-02.json \\\n' +
          '  -d \'{"infraRsAttEntP":{"attributes":{"tDn":"uni/infra/attentp-AEP-PROD-SERVERS"}}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/infra/funcprof/accbundle-IPG-VPC-STOR-02/rsattEntP.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show vlan extended | grep Po14\n' +
          ' 103  TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB   enet  vxlan-9003  Po14\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.103.1.90\n' +
          ' 10.103.1.90   00a0.98aa.1402   L   vpc IPG-VPC-STOR-02   vlan-103',
        preventionSummary:
          'Require `infraRsAttEntP` as a non-empty schema field in all Access Policy IaC modules (`IPG` templates) and block merges lacking an AEP reference.'
      }
    },
    uk: {
      title: 'Агрегат LACP на порту сховища на вузлах 111/112 піднімається чисто, але статичні VLAN EPG не розгортаються',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Щойно створена група політик vPC (`IPG-VPC-STOR-02`) на `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/12`) коректно піднімає `Po14` через LACP і бачить сусіда LLDP, проте статичні привʼязки `EPG-DB` (`vlan-103`) на `IPG-VPC-STOR-02` не потрапляють у залізо і піднімають помилку шляху.',
        reportedTopology:
          'Масив зберігання (`10.103.1.90`) -> `ALPHA-LEAF-101/102` (`Eth1/12`) -> `IFS-STOR-VPC-12` -> `IPG-VPC-STOR-02` -> очікуваний `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Не перезапускайте `IPG-VPC-SRV-LACP` (`Eth1/10`), який обслуговує активні сервери БД на тій самій парі leaf.'
      },
      stage2Probes: [
        {
          id: 'aci382-p1',
          label: 'Перевірити `infraRsAttEntP` на `IPG-VPC-STOR-02` та помилки `faultInst` на `EPG-DB`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `IPG-VPC-STOR-02` не вибрано `infraRsAttEntP` (AEP). Політики рівня інтерфейсу (LACP/LLDP) працюють, тому `Po14` піднімається, але міст до домену (`IPG -> AEP -> Domain -> VLAN Pool`) розірваний.'
        },
        {
          id: 'aci382-p2',
          label: 'Перевірити статус LACP `Po14` та сусідів LLDP на `ALPHA-LEAF-101` `Eth1/12`',
          analysis:
            'Підтверджує, що політики LACP і LLDP з `IPG-VPC-STOR-02` дісталися `Node 111`, локалізуючи розрив у звʼязку IPG-до-AEP.'
        },
        {
          id: 'aci382-p3',
          label: 'Перевірити наявність `vlan-103` у `VP-PHYS-STATIC` та `fvRsDomAtt` на `EPG-DB`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `EPG-DB` вже успішно використовує `PHYS-DOM-PROD` і `vlan-103` на `IPG-VPC-SRV-LACP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci382-h1',
          label: 'У `IPG-VPC-STOR-02` відсутня привʼязка `infraRsAttEntP` до `AEP-PROD-SERVERS`, тому LACP/LLDP піднімаються, але розгортання `PHYS-DOM-PROD` / `vlan-103` блокується (`F0467`).',
          feedback:
            'Підтверджено: `moquery -c infraRsAttEntP` для `IPG-VPC-STOR-02` повертає `No Mos found`, розриваючи ланцюжок до VLAN Pool.'
        },
        {
          id: 'aci382-h2',
          label: 'Розбіжність налаштувань vPC між `ALPHA-LEAF-101` та `102` не дає сформуватися `Po14`.',
          feedback:
            'Спростовано: `IPG-VPC-STOR-02(PU)` сформований і активний з `Eth1/12(P)`.'
        },
        {
          id: 'aci382-h3',
          label: 'В `EPG-DB` відсутній обʼєкт `fvRsDomAtt` для `PHYS-DOM-PROD`.',
          feedback:
            'Спростовано: `EPG-DB` уже має `rsdomAtt-[uni/phys-PHYS-DOM-PROD]` у стані `formed`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci382-a1',
            label: 'Привʼязати `AEP-PROD-SERVERS` (`infraRsAttEntP`) до `IPG-VPC-STOR-02` у `VPC Interface Policy Group`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює ланцюжок `IPG -> AEP -> PHYS-DOM-PROD -> VP-PHYS-STATIC`, знімає `F0467` і програмує `vlan-103` на `Po14` без впливу на `IPG-VPC-SRV-LACP`.'
          },
          {
            id: 'aci382-a2',
            label: 'Увімкнути прапорець `Enable Infrastructure VLAN` на `AEP-PROD-SERVERS`.',
            feedback:
              'Небезпечно: ця опція відкриває фабричний Infra VLAN (`3967`) на серверні порти і не вирішує відсутність AEP у IPG.'
          },
          {
            id: 'aci382-a3',
            label: 'Видалити `IPG-VPC-STOR-02` і перевикористати `IPG-VPC-SRV-LACP` для `Eth1/12`.',
            feedback:
              'Антипатерн: спільний vPC IPG для різних фізичних пристроїв обʼєднує їхні порти в один port-channel, що ламає LACP!'
          }
        ],
        preconditions: [
          'Перевірте, що `AEP-PROD-SERVERS` привʼязаний до `PHYS-DOM-PROD` і не містить небажаних глобальних інфраструктурних привʼязок EPG (`infraGeneric`).',
          'Переконайтеся, що `IPG-VPC-STOR-02` застосований лише до `Eth1/12` на `Node 111/112`.'
        ],
        riskWarning:
          'Ніколи не використовуйте один і той самий vPC IPG для різних хостів чи масивів — кожен окремий vPC-агрегат мусить мати власний vPC IPG.',
        preventionSummary:
          'Зробіть поле `infraRsAttEntP` обовʼязковим у всіх IaC-шаблонах `IPG` і блокуйте зміни без посилання на AEP.'
      }
    },
    pl: {
      title: 'Wiązka LACP na portach macierzy węzłów 111/112 podnosi się poprawnie, lecz statyczne VLAN-y EPG nie wdrażają się',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Nowo utworzona grupa polityk vPC (`IPG-VPC-STOR-02`) na `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/12`) poprawnie zestawia `Po14` przez LACP i wykrywa sąsiada LLDP, jednak statyczne powiązania `EPG-DB` (`vlan-103`) na `IPG-VPC-STOR-02` nie trafiają do sprzętu i zgłaszają błąd ścieżki.',
        reportedTopology:
          'Macierz dyskowa (`10.103.1.90`) -> `ALPHA-LEAF-101/102` (`Eth1/12`) -> `IFS-STOR-VPC-12` -> `IPG-VPC-STOR-02` -> docelowy `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Nie przerywaj pracy `IPG-VPC-SRV-LACP` (`Eth1/10`) obsługującego działające serwery baz danych na tej samej parze leaf.'
      },
      stage2Probes: [
        {
          id: 'aci382-p1',
          label: 'Sprawdź `infraRsAttEntP` na `IPG-VPC-STOR-02` oraz błędy `faultInst` w `EPG-DB`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `IPG-VPC-STOR-02` nie przypisano `infraRsAttEntP` (AEP). Polityki warstwy łącza (LACP/LLDP) działają, więc `Po14` wstaje, lecz pomost do domeny (`IPG -> AEP -> Domain -> VLAN Pool`) jest przerwany.'
        },
        {
          id: 'aci382-p2',
          label: 'Sprawdź stan LACP `Po14` oraz sąsiadów LLDP na `ALPHA-LEAF-101` `Eth1/12`',
          analysis:
            'Potwierdza, że polityki LACP i LLDP z `IPG-VPC-STOR-02` zostały wdrożone na `Node 111`, co lokalizuje przerwę w powiązaniu IPG -> AEP.'
        },
        {
          id: 'aci382-p3',
          label: 'Sprawdź obecność `vlan-103` w `VP-PHYS-STATIC` i `fvRsDomAtt` w `EPG-DB`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `EPG-DB` już korzysta z `PHYS-DOM-PROD` i `vlan-103` poprawnie na `IPG-VPC-SRV-LACP`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci382-h1',
          label: '`IPG-VPC-STOR-02` nie ma przypisanego `infraRsAttEntP` do `AEP-PROD-SERVERS`, co pozwala na zestawienie LACP/LLDP, lecz blokuje wdrożenie `PHYS-DOM-PROD` / `vlan-103` (`F0467`).',
          feedback:
            'Potwierdzone: `moquery -c infraRsAttEntP` na `IPG-VPC-STOR-02` zwraca `No Mos found`, przerywając ścieżkę do puli VLAN.'
        },
        {
          id: 'aci382-h2',
          label: 'Niezgodność parametrów vPC między `ALPHA-LEAF-101` i `102` uniemożliwia utworzenie `Po14`.',
          feedback:
            'Obalone: `IPG-VPC-STOR-02(PU)` jest zestawiony i aktywny z `Eth1/12(P)`.'
        },
        {
          id: 'aci382-h3',
          label: '`EPG-DB` nie posiada obiektu `fvRsDomAtt` dla `PHYS-DOM-PROD`.',
          feedback:
            'Obalone: `EPG-DB` ma już `rsdomAtt-[uni/phys-PHYS-DOM-PROD]` w stanie `formed`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci382-a1',
            label: 'Przypisz `AEP-PROD-SERVERS` (`infraRsAttEntP`) do `IPG-VPC-STOR-02` w `VPC Interface Policy Group`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca łańcuch `IPG -> AEP -> PHYS-DOM-PROD -> VP-PHYS-STATIC`, usuwa `F0467` i programuje `vlan-103` na `Po14` bez ingerencji w `IPG-VPC-SRV-LACP`.'
          },
          {
            id: 'aci382-a2',
            label: 'Zaznacz opcję `Enable Infrastructure VLAN` w `AEP-PROD-SERVERS`.',
            feedback:
              'Niebezpieczne: opcja ta wystawia fabric Infra VLAN (`3967`) na porty serwerowe i nie usuwa braku AEP w IPG.'
          },
          {
            id: 'aci382-a3',
            label: 'Usuń `IPG-VPC-STOR-02` i użyj istniejącego `IPG-VPC-SRV-LACP` dla `Eth1/12`.',
            feedback:
              'Antywzorzec: współdzielenie jednego vPC IPG przez różne urządzenia łączy ich porty w jeden port-channel, powodując kolizję LACP!'
          }
        ],
        preconditions: [
          'Sprawdź, czy `AEP-PROD-SERVERS` zawiera `PHYS-DOM-PROD` i nie ma niezamierzonych globalnych powiązań EPG (`infraGeneric`).',
          'Potwierdź, że `IPG-VPC-STOR-02` jest przypisany wyłącznie do `Eth1/12` na `Node 111/112`.'
        ],
        riskWarning:
          'Nigdy nie współdziel jednego vPC IPG między osobnymi hostami lub macierzami — każda odrębna wiązka vPC wymaga własnego obiektu vPC IPG.',
        preventionSummary:
          'Wymuś niepuste pole `infraRsAttEntP` w modułach IaC dla wszystkich obiektów `IPG` i blokuj wdrożenia bez powiązanego AEP.'
      }
    }
  });

  // 383. Access Policy: Static vs dynamic VLAN pool overlap
  addSim({
    id: 'aci-sim-383',
    en: {
      title: 'ESXi VMM Portgroup Deployment Fails Intermittently While Bare-Metal Server on Same Leaf Pair Drops Traffic',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After an operator expanded `VP-PHYS-STATIC` (`PHYS-DOM-PROD`) to test a physical appliance on `VLAN 1105`, both `EPG-APP` VMs (`VMM-DOM-VMWARE` on `Node 111/112`) and the newly cabled physical host experience erratic connectivity and deployment faults on `ALPHA-LEAF-101/102`.',
        reportedTopology:
          '`ALPHA-LEAF-101/102`: `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (`VP-VMM-DYN`) AND `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC`).',
        initialConstraints:
          'Do not delete `EPG-APP` from `VCENTER-ALPHA-01` or reboot ESXi hosts.'
      },
      stage2Probes: [
        {
          id: 'aci383-p1',
          label: 'Query `fvnsEncapBlk` across all VLAN pools and inspect `faultInst` for overlapping VLAN ranges on `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvnsEncapBlk | egrep "dn|from|to|allocMode"\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F0467" || fault.Inst.code=="F1123"\' | egrep "dn|code|descr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/infra/vlanns-[VP-PHYS-STATIC]-static/from-[vlan-101]-to-[vlan-120]  allocMode: static\n' +
            'dn: uni/infra/vlanns-[VP-PHYS-STATIC]-static/from-[vlan-1100]-to-[vlan-1110]  allocMode: static\n' +
            'dn: uni/infra/vlanns-[VP-VMM-DYN]-dynamic/from-[vlan-1100]-to-[vlan-1199]  allocMode: dynamic\n' +
            'code: F1123  descr: Encap vlan-1105 in domain PHYS-DOM-PROD overlaps with VMM-DOM-VMWARE on node 111/112',
          analysis:
            'High-signal isolation (+2 min MTTR): `VP-PHYS-STATIC` contains an overlapping block `vlan-1100..1110` (`static`) that collides with `VP-VMM-DYN` (`vlan-1100..1199` `dynamic`). On shared leaf hardware (`Node 111/112`), ACI maps each encap VLAN within a single VLAN-domain/AEP scope unambiguously; overlapping static and dynamic pools trigger `F1123` / unpredictable EPG encap programming.'
        },
        {
          id: 'aci383-p2',
          label: 'Check `show vlan extended | grep 1105` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show vlan extended | grep 1105',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 1105  TEN-PRODUCTION:AP-ERP-3TIER:EPG-APP   enet  vxlan-9002  Po20',
          analysis:
            'Shows `VLAN 1105` was dynamically allocated by VMM to `EPG-APP`, confirming collision with the static physical assignment.'
        },
        {
          id: 'aci383-p3',
          label: 'Inspect `VCENTER-ALPHA-01` DVS uplink health in `APIC` VMM inventory',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c compCtrlr | egrep "name|operSt"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: VCENTER-ALPHA-01  operSt: online',
          analysis:
            'Low-signal detour (+5 min MTTR): vCenter API session is `online`; the fault is VLAN pool boundary overlap inside ACI Access Policies.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci383-h1',
          label: 'An added static block `vlan-1100..1110` in `VP-PHYS-STATIC` overlaps `VP-VMM-DYN` (`vlan-1100..1199`), causing domain encap collision (`F1123`) on `ALPHA-LEAF-101/102`.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvnsEncapBlk` shows `vlan-1100..1110` (`static`) overlapping `VP-VMM-DYN` (`1100..1199` `dynamic`) and raises `F1123`.'
        },
        {
          id: 'aci383-h2',
          label: '`VCENTER-ALPHA-01` lost API communication with `APIC-ALPHA-01`.',
          isCorrect: false,
          feedback:
            'Disproved: `compCtrlr` reports `VCENTER-ALPHA-01` `operSt: online`.'
        },
        {
          id: 'aci383-h3',
          label: '`IPG-VPC-ESX-LACP` exceeded the maximum 8 member ports per port-channel.',
          isCorrect: false,
          feedback:
            'Disproved: only `Eth1/20-21` are bundled and `Po20` is operational.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci383-a1',
            label: 'Shrink `VP-VMM-DYN` to `vlan-1150..1199` immediately while `EPG-APP` VMs are using `vlan-1105`.',
            isSafe: false,
            feedback:
              'Disruptive: deleting active dynamic VLANs (`1100..1149`) out from under running `EPG-APP` VMware portgroups breaks live ESXi VMs.'
          },
          {
            id: 'aci383-a2',
            label: 'Move the new bare-metal appliance onto a non-overlapping static VLAN (e.g., `vlan-122` inside `VP-PHYS-STATIC`), update its static `fvRsPathAtt` and server NIC tag, and delete the overlapping `vlan-1100..1110` block from `VP-PHYS-STATIC`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the static/dynamic VLAN pool overlap cleanly without disturbing any active `VP-VMM-DYN` VMware portgroups.'
          },
          {
            id: 'aci383-a3',
            label: 'Enable `Enforce Subnet Check` on `BD-APP-102` to separate physical and VMM traffic.',
            isSafe: false,
            feedback:
              'Unrelated: BD IP subnet enforcement operates at Layer 3 IP learning, not Access Policy VLAN pool allocation.'
          }
        ],
        preconditions: [
          'Confirm no other bare-metal `fvRsPathAtt` bindings currently use `vlan-1100..1110` under `PHYS-DOM-PROD`.',
          'Coordinate the bare-metal NIC VLAN tag change (`1105` -> `122`) with the Linux/Server team.'
        ],
        riskWarning:
          'Removing `vlan-1100..1110` from `VP-PHYS-STATIC` while a physical host still tags `1105` drops that host until its NIC and `fvRsPathAtt` are moved to `vlan-122`.',
        fixCommands:
          '! 1) Add non-overlapping static VLAN 122 to VP-PHYS-STATIC and update physical host fvRsPathAtt\n' +
          '! 2) Remove overlapping block vlan-1100..1110 from VP-PHYS-STATIC:\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/infra/vlanns-[VP-PHYS-STATIC]-static/from-[vlan-1100]-to-[vlan-1110].json',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/vlanns-[VP-PHYS-STATIC]-static.json \\\n' +
          '  -d \'{"fvnsEncapBlk":{"attributes":{"from":"vlan-1100","to":"vlan-1110","allocMode":"static"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F1123"\'\n' +
          'No Mos found\n' +
          '! EPG-APP VMs on vlan-1105 and physical appliance on vlan-122 both forward cleanly',
        preventionSummary:
          'Maintain a strict, documented VLAN pool allocation registry (`101–199` Static Phys, `1100–1199` Dynamic VMM, `3901–3910` L3Out, `3967` Infra) enforced by CI validation.'
      }
    },
    uk: {
      title: 'Розгортання портгрупи ESXi VMM періодично збоїть, а bare-metal сервер на тій самій парі leaf втрачає трафік',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після того як оператор розширив `VP-PHYS-STATIC` (`PHYS-DOM-PROD`) для тесту фізичного пристрою на `VLAN 1105`, і віртуальні машини `EPG-APP` (`VMM-DOM-VMWARE` на `Node 111/112`), і новий фізичний хост зазнають нестабільності та помилок розгортання на `ALPHA-LEAF-101/102`.',
        reportedTopology:
          '`ALPHA-LEAF-101/102`: `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (`VP-VMM-DYN`) І `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC`).',
        initialConstraints:
          'Не видаляйте `EPG-APP` із `VCENTER-ALPHA-01` і не перезавантажуйте хости ESXi.'
      },
      stage2Probes: [
        {
          id: 'aci383-p1',
          label: 'Перевірити `fvnsEncapBlk` у всіх пулах VLAN та `faultInst` на перетин діапазонів на `APIC-ALPHA-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `VP-PHYS-STATIC` додано блок `vlan-1100..1110` (`static`), який перетинається з `VP-VMM-DYN` (`vlan-1100..1199` `dynamic`), спричиняючи конфлікт доменів `F1123` на спільних вузлах `Node 111/112`.'
        },
        {
          id: 'aci383-p2',
          label: 'Перевірити `show vlan extended | grep 1105` на `ALPHA-LEAF-101`',
          analysis:
            'Показує, що `VLAN 1105` уже динамічно виділено VMM для `EPG-APP`, підтверджуючи колізію зі статичним призначенням.'
        },
        {
          id: 'aci383-p3',
          label: 'Перевірити стан `VCENTER-ALPHA-01` в інвентарі VMM на `APIC`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): API-сесія з vCenter `online`; проблема полягає в перетині пулів VLAN у Access Policies.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci383-h1',
          label: 'Доданий статичний блок `vlan-1100..1110` у `VP-PHYS-STATIC` перетинається з `VP-VMM-DYN` (`vlan-1100..1199`), викликаючи колізію інкапсуляції (`F1123`) на `ALPHA-LEAF-101/102`.',
          feedback:
            'Підтверджено: `fvnsEncapBlk` містить перетин `1100..1110` (`static`) і `1100..1199` (`dynamic`), що породжує `F1123`.'
        },
        {
          id: 'aci383-h2',
          label: '`VCENTER-ALPHA-01` втратив API-звʼязок з `APIC-ALPHA-01`.',
          feedback:
            'Спростовано: `compCtrlr` показує `VCENTER-ALPHA-01` у стані `online`.'
        },
        {
          id: 'aci383-h3',
          label: '`IPG-VPC-ESX-LACP` перевищив ліміт 8 портів у port-channel.',
          feedback:
            'Спростовано: задіяно лише `Eth1/20-21`, а `Po20` активний.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci383-a1',
            label: 'Негайно звузити `VP-VMM-DYN` до `vlan-1150..1199`, поки ВМ `EPG-APP` використовують `vlan-1105`.',
            feedback:
              'Руйнівно: видалення активних динамічних VLAN (`1100..1149`) з-під робочих портгруп VMware перерве роботу ВМ `EPG-APP`.'
          },
          {
            id: 'aci383-a2',
            label: 'Перенести новий bare-metal пристрій на неконфліктний статичний VLAN (наприклад, `vlan-122` у `VP-PHYS-STATIC`), оновити його `fvRsPathAtt` і тег на сервері та видалити блок `vlan-1100..1110` із `VP-PHYS-STATIC`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває перетин статичного й динамічного пулів без впливу на робочі портгрупи `VP-VMM-DYN`.'
          },
          {
            id: 'aci383-a3',
            label: 'Увімкнути `Enforce Subnet Check` у `BD-APP-102` для розділення фізичного та VMM-трафіку.',
            feedback:
              'Не стосується проблеми: перевірка підмережі BD працює на рівні L3 IP-навчання, а не пулів VLAN.'
          }
        ],
        preconditions: [
          'Перевірте, що жодні інші фізичні привʼязки `fvRsPathAtt` у `PHYS-DOM-PROD` не використовують `vlan-1100..1110`.',
          'Узгодьте зміну тегу VLAN на мережевій карті сервера (`1105` -> `122`) з командою серверів.'
        ],
        riskWarning:
          'Видалення `vlan-1100..1110` із `VP-PHYS-STATIC`, поки фізичний хост усе ще тегує `1105`, припинить його трафік до переналаштування NIC і `fvRsPathAtt` на `vlan-122`.',
        preventionSummary:
          'Підтримуйте чіткий реєстр пулів VLAN (`101–199` Static Phys, `1100–1199` Dynamic VMM, `3901–3910` L3Out, `3967` Infra) із перевіркою в CI.'
      }
    },
    pl: {
      title: 'Wdrażanie portgroupy ESXi VMM zawodzi okresowo, a serwer bare-metal na tej samej parze leaf traci ruch',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po tym, jak operator rozszerzył `VP-PHYS-STATIC` (`PHYS-DOM-PROD`) na potrzeby testu urządzenia fizycznego w `VLAN 1105`, zarówno maszyny VM w `EPG-APP` (`VMM-DOM-VMWARE` na `Node 111/112`), jak i nowy host fizyczny zgłaszają niestabilność oraz błędy wdrożenia na `ALPHA-LEAF-101/102`.',
        reportedTopology:
          '`ALPHA-LEAF-101/102`: `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (`VP-VMM-DYN`) ORAZ `IPG-VPC-SRV-LACP` -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC`).',
        initialConstraints:
          'Nie usuwaj `EPG-APP` z `VCENTER-ALPHA-01` i nie restartuj hostów ESXi.'
      },
      stage2Probes: [
        {
          id: 'aci383-p1',
          label: 'Sprawdź `fvnsEncapBlk` we wszystkich pulach VLAN oraz `faultInst` pod kątem nakładania się zakresów na `APIC-ALPHA-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `VP-PHYS-STATIC` dopisano blok `vlan-1100..1110` (`static`), który nakłada się na `VP-VMM-DYN` (`vlan-1100..1199` `dynamic`), wywołując kolizję domen `F1123` na wspólnych przełącznikach `Node 111/112`.'
        },
        {
          id: 'aci383-p2',
          label: 'Sprawdź `show vlan extended | grep 1105` na `ALPHA-LEAF-101`',
          analysis:
            'Wskazuje, że `VLAN 1105` został już dynamicznie przydzielony przez VMM dla `EPG-APP`, potwierdzając konflikt ze statycznym wpisem.'
        },
        {
          id: 'aci383-p3',
          label: 'Sprawdź stan `VCENTER-ALPHA-01` w inwentarzu VMM na `APIC`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sesja API z vCenter jest `online`; źródłem usterki jest nakładanie się pul VLAN w Access Policies.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci383-h1',
          label: 'Dodany statyczny blok `vlan-1100..1110` w `VP-PHYS-STATIC` nakłada się na `VP-VMM-DYN` (`vlan-1100..1199`), powodując kolizję enkapsulacji domen (`F1123`) na `ALPHA-LEAF-101/102`.',
          feedback:
            'Potwierdzone: `fvnsEncapBlk` pokazuje nakładanie się `1100..1110` (`static`) i `1100..1199` (`dynamic`), co generuje błąd `F1123`.'
        },
        {
          id: 'aci383-h2',
          label: '`VCENTER-ALPHA-01` utracił komunikację API z `APIC-ALPHA-01`.',
          feedback:
            'Obalone: `compCtrlr` raportuje `VCENTER-ALPHA-01` jako `online`.'
        },
        {
          id: 'aci383-h3',
          label: '`IPG-VPC-ESX-LACP` przekroczył limit 8 portów w port-channel.',
          feedback:
            'Obalone: używane są tylko `Eth1/20-21`, a `Po20` działa poprawnie.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci383-a1',
            label: 'Natychmiast ogranicz `VP-VMM-DYN` do `vlan-1150..1199`, gdy maszyny `EPG-APP` używają `vlan-1105`.',
            feedback:
              'Destrukcyjne: usunięcie aktywnych dynamicznych VLAN-ów (`1100..1149`) spod działających portgrup VMware przerwie ruch maszyn `EPG-APP`.'
          },
          {
            id: 'aci383-a2',
            label: 'Przenieś nowe urządzenie bare-metal na niekolidujący statyczny VLAN (np. `vlan-122` w `VP-PHYS-STATIC`), zaktualizuj jego `fvRsPathAtt` oraz tag NIC i usuń nakładający się blok `vlan-1100..1110` z `VP-PHYS-STATIC`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: likwiduje nakładanie się pul statycznej i dynamicznej bez naruszania działających portgrup `VP-VMM-DYN`.'
          },
          {
            id: 'aci383-a3',
            label: 'Włącz `Enforce Subnet Check` w `BD-APP-102`, aby odseparować ruch fizyczny od VMM.',
            feedback:
              'Niepowiązane: kontrola podsieci BD działa w warstwie 3 uczenia IP, a nie w przydziale pul VLAN.'
          }
        ],
        preconditions: [
          'Potwierdź, że żadne inne powiązania `fvRsPathAtt` w `PHYS-DOM-PROD` nie używają `vlan-1100..1110`.',
          'Uzgodnij zmianę tagu VLAN na karcie NIC serwera (`1105` -> `122`) z zespołem serwerowym.'
        ],
        riskWarning:
          'Usunięcie `vlan-1100..1110` z `VP-PHYS-STATIC`, zanim host fizyczny przestawi się na `122`, odetnie ten host do czasu aktualizacji jego NIC i `fvRsPathAtt`.',
        preventionSummary:
          'Prowadź ścisły rejestr zakresów pul VLAN (`101–199` Static Phys, `1100–1199` Dynamic VMM, `3901–3910` L3Out, `3967` Infra) weryfikowany automatycznie w CI.'
      }
    }
  });

  // 384. Access Policy: LACP suspended (I) vs APIC vPC policy
  addSim({
    id: 'aci-sim-384',
    en: {
      title: 'Dual-Homed Linux ERP Host Loses Link Redundancy and Drops Half Its Flows After Nic Teaming Rebuild',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After an OS kernel and `bonding` rebuild on an ERP DB server (`10.103.1.25/24`) dual-homed to `ALPHA-LEAF-101` (`Eth1/10`) and `ALPHA-LEAF-102` (`Eth1/10`) via `IPG-VPC-SRV-LACP`, SSH/DB traffic suffers 50% packet loss and sporadic disconnects while physical SFP links remain `up` on both leaves.',
        reportedTopology:
          'Linux `bond0` (`10.103.1.25`) -> `ALPHA-LEAF-101` `Eth1/10` + `ALPHA-LEAF-102` `Eth1/10` (`IPG-VPC-SRV-LACP`, `EPG-DB`, `vlan-103`).',
        initialConstraints:
          'Do not disable `ALPHA-LEAF-102` `Eth1/10` permanently; keep dual-homed active-active vPC redundancy.'
      },
      stage2Probes: [
        {
          id: 'aci384-p1',
          label: 'Run `show port-channel summary`, `show lacp counters`, and inspect `lacpLagPol` on `IPG-VPC-SRV-LACP`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show port-channel summary interface eth1/10\nALPHA-LEAF-102# show port-channel summary interface eth1/10\nALPHA-LEAF-101# show lacp counters interface eth1/10\nAPIC-ALPHA-01# moquery -c lacpLagPol -f \'lacp.LagPol.dn*"LACP"\' | egrep "name|mode|ctrl"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show port-channel summary interface eth1/10\n' +
            '12  IPG-VPC-SRV-LACP(PD)  Eth  LACP  Eth1/10(I)   [suspended (I)!]\n' +
            'ALPHA-LEAF-102# show port-channel summary interface eth1/10\n' +
            '12  IPG-VPC-SRV-LACP(PD)  Eth  LACP  Eth1/10(I)   [suspended (I)!]\n' +
            'ALPHA-LEAF-101# show lacp counters interface eth1/10\n' +
            'LACPDUs Sent: 412   LACPDUs Recv: 0\n' +
            'APIC-ALPHA-01# moquery -c lacpLagPol | egrep "name|mode|ctrl"\n' +
            'name: LACP-ACTIVE  mode: active  ctrl: fast-sel-hot-stdby,graceful-conv,susp-individual',
          analysis:
            'High-signal isolation (+2 min MTTR): both `Eth1/10` ports are in `suspended (I)` state with `LACPDUs Recv: 0`. `IPG-VPC-SRV-LACP` enforces `LACP Active` with `susp-individual`, whereas the rebuilt Linux `bond0` came up in `balance-rr` / `active-backup` (mode `0`/`1`) instead of `802.3ad` (`mode=4`), sending zero LACPDUs and getting placed into individual suspended state (or mismatched active/inactive LACP).'
        },
        {
          id: 'aci384-p2',
          label: 'Check `show vpc` peer-link status on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show vpc brief | head -n 15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vPC domain id: 111  Peer status: peer adjacency formed ok  vPC keep-alive: peer is alive',
          analysis:
            'Confirms the ACI vPC pair (`Node 111/112`) is healthy; failure is specific to LACP PDU negotiation with the host NIC.'
        },
        {
          id: 'aci384-p3',
          label: 'Check `BD-DB-103` `limitIpLearnToSubnet` flag on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-DB-103"\' | grep limitIpLearnToSubnet',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'limitIpLearnToSubnet: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): `10.103.1.25` belongs to `10.103.1.1/24`; IP subnet limit is unrelated to LACP `suspended (I)` port state.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci384-h1',
          label: 'The rebuilt Linux `bond0` is not running IEEE `802.3ad` LACP (`LACPDUs Recv: 0`), causing `IPG-VPC-SRV-LACP` (`LACP Active` + `susp-individual`) to place both `Eth1/10` vPC members into `suspended (I)`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show port-channel summary` shows `Eth1/10(I)` and `show lacp counters` shows `LACPDUs Recv: 0` against `mode: active` with `susp-individual`.'
        },
        {
          id: 'aci384-h2',
          label: 'The vPC domain between `ALPHA-LEAF-101` and `ALPHA-LEAF-102` has lost peer adjacency.',
          isCorrect: false,
          feedback:
            'Disproved: `show vpc brief` reports `peer adjacency formed ok`.'
        },
        {
          id: 'aci384-h3',
          label: 'The server transceiver wavelength mismatches `ALPHA-LEAF-101` SFP28 optics.',
          isCorrect: false,
          feedback:
            'Disproved: physical SFP links are `up` and ACI successfully transmits `412` LACPDUs.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci384-a1',
            label: 'Switch `IPG-VPC-SRV-LACP` to `Static Channel (Mode On)` across the whole IPG while leaving Linux `bond0` in `balance-rr`.',
            isSafe: false,
            feedback:
              'Dangerous: `Mode On` disables LACP validation completely; if `bond0` is misconfigured as `active-backup` or `balance-rr`, ACI still hashes return packets across both links causing severe MAC flapping and asymmetric drops.'
          },
          {
            id: 'aci384-a2',
            label: 'Disable `Suspend Individual Port` (`no susp-individual`) permanently on `IPG-VPC-SRV-LACP` so both ports stay up as standalone links.',
            isSafe: false,
            feedback:
              'Unsafe: disabling `susp-individual` is meant ONLY temporarily for PXE boot; leaving it off on a dual-homed non-LACP server creates Layer 2 loops or split-MAC flapping across the vPC.'
          },
          {
            id: 'aci384-a3',
            label: 'Reconfigure Linux `bond0` on the ERP DB host to `mode=802.3ad` (`LACP`, `lacp_rate=fast`, `xmit_hash_policy=layer3+4`) matching `IPG-VPC-SRV-LACP` (`LACP Active`), then verify `Eth1/10(P)` and bidirectional LACPDU exchange.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns both ends of the vPC on IEEE `802.3ad` LACP so both `Eth1/10` members transition from `(I)` to `(P)` with full active-active redundancy.'
          }
        ],
        preconditions: [
          'Verify whether the server requires temporary PXE/kickstart connectivity (which would use a brief `susp-individual` exception only during OS install) vs already-installed Linux OS.',
          'Confirm both physical NIC ports (`ens1f0`, `ens1f1`) are enslaved to `bond0` before restarting NetworkManager/netplan.'
        ],
        riskWarning:
          'Changing `bond0` mode on a live Linux host briefly resets `bond0` (~2–5s); run via IPMI/iLO console or out-of-band management rather than in-band SSH.',
        fixCommands:
          '! On ERP DB Linux host via out-of-band console (/etc/sysconfig/network-scripts/ifcfg-bond0 or netplan):\n' +
          'BONDING_OPTS="mode=802.3ad miimon=100 lacp_rate=fast xmit_hash_policy=layer3+4"\n' +
          'nmcli connection reload && nmcli connection up bond0',
        rollbackCommands:
          '! Revert bond0 config via out-of-band console if driver regression occurs, and temporarily isolate to single-link access IPG\n' +
          '! Never leave dual-homed vPC without LACP in production',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show port-channel summary interface eth1/10\n' +
          '12  IPG-VPC-SRV-LACP(PU)  Eth  LACP  Eth1/10(P)\n' +
          'ALPHA-LEAF-101# show lacp counters interface eth1/10\n' +
          'LACPDUs Sent: 485   LACPDUs Recv: 64\n' +
          'ALPHA-LEAF-102# show port-channel summary interface eth1/10\n' +
          '12  IPG-VPC-SRV-LACP(PU)  Eth  LACP  Eth1/10(P)',
        preventionSummary:
          'Embed `mode=802.3ad lacp_rate=fast` in OS Kickstart/Ansible gold images and alert on any ACI `F0479` / `Eth*(I)` port-channel suspension.'
      }
    },
    uk: {
      title: 'Двопортовий Linux-сервер ERP втрачає резервування та половину потоків після перебудови NIC-бондінгу',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після оновлення ядра та перебудови `bonding` на сервері БД ERP (`10.103.1.25/24`), підключеному до `ALPHA-LEAF-101` (`Eth1/10`) та `ALPHA-LEAF-102` (`Eth1/10`) через `IPG-VPC-SRV-LACP`, SSH і трафік БД зазнають ~50% втрат і обривів при активних фізичних SFP-лінках.',
        reportedTopology:
          'Linux `bond0` (`10.103.1.25`) -> `ALPHA-LEAF-101` `Eth1/10` + `ALPHA-LEAF-102` `Eth1/10` (`IPG-VPC-SRV-LACP`, `EPG-DB`, `vlan-103`).',
        initialConstraints:
          'Не вимикайте `ALPHA-LEAF-102` `Eth1/10` на постійній основі; збережіть двопортову відмовостійкість vPC.'
      },
      stage2Probes: [
        {
          id: 'aci384-p1',
          label: 'Виконати `show port-channel summary`, `show lacp counters` і перевірити `lacpLagPol` для `IPG-VPC-SRV-LACP`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва порти `Eth1/10` перебувають у стані `suspended (I)` із `LACPDUs Recv: 0`. `IPG-VPC-SRV-LACP` очікує `LACP Active` із `susp-individual`, тоді як перебудований Linux `bond0` піднявся без `802.3ad` (`mode=4`).'
        },
        {
          id: 'aci384-p2',
          label: 'Перевірити стан peer-link vPC командою `show vpc brief` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує справність пари vPC (`Node 111/112`); збій стосується виключно узгодження LACP із сервером.'
        },
        {
          id: 'aci384-p3',
          label: 'Перевірити прапорець `limitIpLearnToSubnet` на `BD-DB-103` у `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `10.103.1.25` входить у `10.103.1.1/24` і не має стосунку до стану `suspended (I)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci384-h1',
          label: 'Перебудований Linux `bond0` не використовує IEEE `802.3ad` LACP (`LACPDUs Recv: 0`), через що `IPG-VPC-SRV-LACP` (`LACP Active` + `susp-individual`) переводить обидва учасники vPC `Eth1/10` у `suspended (I)`.',
          feedback:
            'Підтверджено: `show port-channel summary` показує `Eth1/10(I)`, а `show lacp counters` фіксує `LACPDUs Recv: 0`.'
        },
        {
          id: 'aci384-h2',
          label: 'Домен vPC між `ALPHA-LEAF-101` та `ALPHA-LEAF-102` втратив сусідство peer.',
          feedback:
            'Спростовано: `show vpc brief` показує `peer adjacency formed ok`.'
        },
        {
          id: 'aci384-h3',
          label: 'Довжина хвилі трансивера на сервері не відповідає оптиці SFP28 на `ALPHA-LEAF-101`.',
          feedback:
            'Спростовано: фізичні лінки `up` і комутатор успішно надсилає `412` LACPDU.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci384-a1',
            label: 'Перемкнути `IPG-VPC-SRV-LACP` у `Static Channel (Mode On)`, залишивши Linux `bond0` у `balance-rr`.',
            feedback:
              'Небезпечно: `Mode On` вимикає контроль LACP і за невірного бондінгу викликає MAC-флапінг і асиметричні втрати.'
          },
          {
            id: 'aci384-a2',
            label: 'Вимкнути `Suspend Individual Port` (`no susp-individual`) на `IPG-VPC-SRV-LACP` на постійній основі.',
            feedback:
              'Небезпечно: вимкнення `susp-individual` допустиме лише тимчасово для PXE-завантаження; у продакшні без LACP це спричиняє L2-петлі або стрибки MAC.'
          },
          {
            id: 'aci384-a3',
            label: 'Переналаштувати Linux `bond0` на хості БД у `mode=802.3ad` (`LACP`, `lacp_rate=fast`, `xmit_hash_policy=layer3+4`) відповідно до `IPG-VPC-SRV-LACP`, та перевірити стан `Eth1/10(P)`.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує обидві сторони vPC по IEEE `802.3ad`, повертаючи порти `Eth1/10` зі стану `(I)` в `(P)`.'
          }
        ],
        preconditions: [
          'Уточніть, чи не потребує сервер тимчасового PXE-завантаження (для уже встановленої ОС потрібне лише `802.3ad`).',
          'Переконайтеся, що обидва фізичні порти (`ens1f0`, `ens1f1`) включені в `bond0` перед перезапуском мережі.'
        ],
        riskWarning:
          'Зміна режиму `bond0` на робочому Linux-сервері короткочасно скидає інтерфейс (~2–5 с); виконуйте її через консоль IPMI/iLO, а не через in-band SSH.',
        preventionSummary:
          'Закріпіть `mode=802.3ad lacp_rate=fast` у золотих шаблонах Ansible/Kickstart та налаштуйте алерти на `F0479` / стан портів `(I)`.'
      }
    },
    pl: {
      title: 'Dwuportowy serwer Linux ERP traci redundancję i połowę przepływów po przebudowie bondingu NIC',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po aktualizacji jądra i przebudowie `bonding` na serwerze baz danych ERP (`10.103.1.25/24`) podpiętym do `ALPHA-LEAF-101` (`Eth1/10`) i `ALPHA-LEAF-102` (`Eth1/10`) przez `IPG-VPC-SRV-LACP`, ruch SSH i BD doświadcza ~50% strat pakietów przy podniesionych fizycznych łączach SFP.',
        reportedTopology:
          'Linux `bond0` (`10.103.1.25`) -> `ALPHA-LEAF-101` `Eth1/10` + `ALPHA-LEAF-102` `Eth1/10` (`IPG-VPC-SRV-LACP`, `EPG-DB`, `vlan-103`).',
        initialConstraints:
          'Nie wyłączaj `ALPHA-LEAF-102` `Eth1/10` na stałe; zachowaj pełną redundancję vPC active-active.'
      },
      stage2Probes: [
        {
          id: 'aci384-p1',
          label: 'Uruchom `show port-channel summary`, `show lacp counters` i sprawdź `lacpLagPol` na `IPG-VPC-SRV-LACP`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba porty `Eth1/10` są w stanie `suspended (I)` z `LACPDUs Recv: 0`. `IPG-VPC-SRV-LACP` wymusza `LACP Active` z `susp-individual`, podczas gdy przebudowany `bond0` działa bez `802.3ad` (`mode=4`).'
        },
        {
          id: 'aci384-p2',
          label: 'Sprawdź stan peer-link vPC poleceniem `show vpc brief` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza zdrową parę vPC (`Node 111/112`); problem leży wyłącznie w negocjacji LACP z kartą serwera.'
        },
        {
          id: 'aci384-p3',
          label: 'Sprawdź flagę `limitIpLearnToSubnet` na `BD-DB-103` w `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `10.103.1.25` należy do `10.103.1.1/24` i nie ma związku ze stanem `suspended (I)`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci384-h1',
          label: 'Przebudowany Linux `bond0` nie korzysta z IEEE `802.3ad` LACP (`LACPDUs Recv: 0`), przez co `IPG-VPC-SRV-LACP` (`LACP Active` + `susp-individual`) zawiesza oba porty `Eth1/10` w stanie `suspended (I)`.',
          feedback:
            'Potwierdzone: `show port-channel summary` wskazuje `Eth1/10(I)`, a `show lacp counters` wykazuje `LACPDUs Recv: 0`.'
        },
        {
          id: 'aci384-h2',
          label: 'Domena vPC między `ALPHA-LEAF-101` i `ALPHA-LEAF-102` utraciła sąsiedztwo peer.',
          feedback:
            'Obalone: `show vpc brief` raportuje `peer adjacency formed ok`.'
        },
        {
          id: 'aci384-h3',
          label: 'Długość fali transceivera w serwerze nie zgadza się z optyką SFP28 na `ALPHA-LEAF-101`.',
          feedback:
            'Obalone: łącza fizyczne są `up`, a przełącznik wysłał `412` ramek LACPDU.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci384-a1',
            label: 'Przełącz `IPG-VPC-SRV-LACP` na `Static Channel (Mode On)`, pozostawiając Linux `bond0` w `balance-rr`.',
            feedback:
              'Niebezpieczne: `Mode On` wyłącza walidację LACP i przy błędnym bondingu powoduje skoki MAC oraz asymetryczne straty pakietów.'
          },
          {
            id: 'aci384-a2',
            label: 'Wyłącz `Suspend Individual Port` (`no susp-individual`) na stałe w `IPG-VPC-SRV-LACP`.',
            feedback:
              'Niebezpieczne: wyłączenie `susp-individual` służy wyłącznie tymczasowo do bootowania PXE; pozostawione na stałe grozi pętlami L2 lub niestabilnością MAC.'
          },
          {
            id: 'aci384-a3',
            label: 'Przestaw Linux `bond0` na hoście BD na `mode=802.3ad` (`LACP`, `lacp_rate=fast`, `xmit_hash_policy=layer3+4`) zgodnie z `IPG-VPC-SRV-LACP` i zweryfikuj stan `Eth1/10(P)`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uzgadnia obie strony vPC na IEEE `802.3ad`, przywracając oba porty `Eth1/10` ze stanu `(I)` do `(P)`.'
          }
        ],
        preconditions: [
          'Sprawdź, czy serwer nie wymaga tymczasowego bootowania PXE (dla działającego systemu właściwym trybem jest wyłącznie `802.3ad`).',
          'Upewnij się, że oba interfejsy fizyczne (`ens1f0`, `ens1f1`) są przypisane do `bond0` przed przeładowaniem sieci.'
        ],
        riskWarning:
          'Zmiana trybu `bond0` na działającym hoście Linux powoduje krótką przerwę interfejsu (~2–5 s); wykonaj ją z konsoli IPMI/iLO, a nie przez SSH in-band.',
        preventionSummary:
          'Wymuś `mode=802.3ad lacp_rate=fast` w złotych obrazach Ansible/Kickstart oraz alarmuj przy błędach `F0479` i stanie portów `(I)`.'
      }
    }
  });

  // 385. Access Policy: Fault F0467 invalid path (vPC port bound as individual leaf path instead of vPC protpaths)
  addSim({
    id: 'aci-sim-385',
    en: {
      title: 'Static Port Binding Added to EPG-ERP-MFG Fails Deployment With F0467 Even Though VLAN Pool and Domain Are Correct',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'An engineer added a new bare-metal manufacturing server (`10.104.1.33/24`, `vlan-104`) on `ALPHA-LEAF-101/102` (`Eth1/10`, bundled in `IPG-VPC-SRV-LACP`) into `EPG-ERP-MFG`. `vlan-104` is already in `VP-PHYS-STATIC` and `PHYS-DOM-PROD` is bound to `EPG-ERP-MFG`, yet `EPG-ERP-MFG` raises `Fault F0467` and `10.104.1.33` cannot reach `10.104.1.1`.',
        reportedTopology:
          'MFG Server -> `ALPHA-LEAF-101/102` (`Eth1/10`, `IPG-VPC-SRV-LACP`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC` `101-120`) -> `EPG-ERP-MFG` (`vlan-104`).',
        initialConstraints:
          'Do not disrupt `EPG-DB` (`vlan-103`) already operating on the same `IPG-VPC-SRV-LACP` vPC.'
      },
      stage2Probes: [
        {
          id: 'aci385-p1',
          label: 'Inspect `fvRsPathAtt` and `faultInst` (`F0467`) on `EPG-ERP-MFG` vs `EPG-DB` via `moquery`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-ERP-MFG"\' | egrep "tDn|encap|state"\nAPIC-ALPHA-01# moquery -c fvRsPathAtt -f \'fv.RsPathAtt.dn*"EPG-DB"\' | egrep "tDn|encap|state"\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-ERP-MFG"\' | egrep "code|descr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! EPG-ERP-MFG:\n' +
            'tDn: topology/pod-1/paths-111/pathep-[eth1/10]  encap: vlan-104  state: failed-to-apply\n' +
            'tDn: topology/pod-1/paths-112/pathep-[eth1/10]  encap: vlan-104  state: failed-to-apply\n' +
            '! EPG-DB (working):\n' +
            'tDn: topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]  encap: vlan-103  state: formed\n' +
            'code: F0467  descr: invalid-path: cannot deploy individual interface path eth1/10 which is part of vPC IPG-VPC-SRV-LACP',
          analysis:
            'High-signal isolation (+2 min MTTR): `Eth1/10` on `Node 111/112` belongs to vPC `IPG-VPC-SRV-LACP`. In ACI, static bindings on a vPC member port MUST reference the Virtual Port Channel object (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`), never individual `paths-111/pathep-[eth1/10]` entries (`F0467`).'
        },
        {
          id: 'aci385-p2',
          label: 'Check `show vlan extended | grep 104` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show vlan extended | grep 104',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! (empty on Node 111/112 — VLAN 104 not deployed to Po12)',
          analysis:
            'Confirms `vlan-104` never reached `Po12` hardware because the `fvRsPathAtt` path target type was invalid.'
        },
        {
          id: 'aci385-p3',
          label: 'Verify `BD-ERP-104` subnet `10.104.1.1/24` exists in `TEN-PRODUCTION`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-ERP-104"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ip: 10.104.1.1/24  scope: public',
          analysis:
            'Low-signal detour (+5 min MTTR): BD subnet configuration is valid; the deployment failure is strictly on the EPG `fvRsPathAtt` path target.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci385-h1',
          label: '`EPG-ERP-MFG` bound individual leaf ports `paths-111/pathep-[eth1/10]` and `paths-112/pathep-[eth1/10]` instead of the vPC path `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, triggering `Fault F0467`.',
          isCorrect: true,
          feedback:
            'Confirmed: `EPG-DB` succeeds using `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, while `EPG-ERP-MFG` fails with `F0467` because `eth1/10` is already member of a vPC.'
        },
        {
          id: 'aci385-h2',
          label: '`VP-PHYS-STATIC` is missing `vlan-104`.',
          isCorrect: false,
          feedback:
            'Disproved: `VP-PHYS-STATIC` covers `vlan-101..120`, which includes `104`.'
        },
        {
          id: 'aci385-h3',
          label: 'A single vPC `IPG-VPC-SRV-LACP` can only carry one EPG/VLAN at a time.',
          isCorrect: false,
          feedback:
            'Disproved: an ACI vPC trunk routinely carries dozens of EPGs/VLANs once bound to the `protpaths-*` vPC object.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci385-a1',
            label: 'Remove the two invalid individual `paths-111`/`paths-112` `eth1/10` static bindings from `EPG-ERP-MFG` and add a single vPC static path binding targeting `topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` with `encap: vlan-104`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: clears `F0467` immediately and deploys `vlan-104` cleanly onto `Po12` alongside `EPG-DB` (`vlan-103`) without interrupting `EPG-DB`.'
          },
          {
            id: 'aci385-a2',
            label: 'Delete `IPG-VPC-SRV-LACP` so `Eth1/10` reverts to individual access ports.',
            isSafe: false,
            feedback:
              'Catastrophic: deleting `IPG-VPC-SRV-LACP` takes down `EPG-DB` and breaks LACP dual-homing for all servers on `Eth1/10`.'
          },
          {
            id: 'aci385-a3',
            label: 'Change `EPG-ERP-MFG` deployment immediacy to `On Demand` while keeping `paths-111/pathep-[eth1/10]`.',
            isSafe: false,
            feedback:
              'Ineffective: `On Demand` still validates path-type compatibility and fails with `F0467` for vPC member ports.'
          }
        ],
        preconditions: [
          'Verify `EPG-DB` (`vlan-103`) and `EPG-ERP-MFG` (`vlan-104`) do not share the same encap VLAN on `IPG-VPC-SRV-LACP`.',
          'Confirm the server tags `vlan-104` (`802.1Q` regular) on its LACP bond.'
        ],
        riskWarning:
          'Do not accidentally delete `EPG-DB` bindings while removing the two invalid `paths-111/112` bindings from `EPG-ERP-MFG`.',
        fixCommands:
          '! 1) Delete invalid individual path bindings on EPG-ERP-MFG\n' +
          'icurl -s -X DELETE "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG/rspathAtt-[topology/pod-1/paths-111/pathep-[eth1/10]].json"\n' +
          'icurl -s -X DELETE "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG/rspathAtt-[topology/pod-1/paths-112/pathep-[eth1/10]].json"\n' +
          '! 2) Add vPC protpaths static binding:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG.json \\\n' +
          '  -d \'{"fvRsPathAtt":{"attributes":{"tDn":"topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]","encap":"vlan-104","mode":"regular"}}}\'',
        rollbackCommands:
          'icurl -s -X DELETE "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG/rspathAtt-[topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]].json"',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show vlan extended | grep Po12\n' +
          ' 103  TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB       enet  vxlan-9003  Po12\n' +
          ' 104  TEN-PRODUCTION:AP-ERP-3TIER:EPG-ERP-MFG  enet  vxlan-9004  Po12\n' +
          'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.dn*"EPG-ERP-MFG"\'\n' +
          'No Mos found',
        preventionSummary:
          'Use `Virtual Port Channel` path selectors (`protpaths-*`) exclusively in provisioning automation whenever targeting ports assigned to a vPC IPG.'
      }
    },
    uk: {
      title: 'Статична привʼязка порту в EPG-ERP-MFG не розгортається з помилкою F0467 попри коректні пул VLAN і домен',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Інженер додав новий виробничий сервер (`10.104.1.33/24`, `vlan-104`) на `ALPHA-LEAF-101/102` (`Eth1/10`, в агрегаті `IPG-VPC-SRV-LACP`) до `EPG-ERP-MFG`. `vlan-104` є в `VP-PHYS-STATIC`, а `PHYS-DOM-PROD` привʼязаний до `EPG-ERP-MFG`, проте `EPG-ERP-MFG` піднімає `Fault F0467` і `10.104.1.33` не досягає `10.104.1.1`.',
        reportedTopology:
          'Сервер MFG -> `ALPHA-LEAF-101/102` (`Eth1/10`, `IPG-VPC-SRV-LACP`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC` `101-120`) -> `EPG-ERP-MFG` (`vlan-104`).',
        initialConstraints:
          'Не порушуйте роботу `EPG-DB` (`vlan-103`), який уже працює на цьому ж vPC `IPG-VPC-SRV-LACP`.'
      },
      stage2Probes: [
        {
          id: 'aci385-p1',
          label: 'Порівняти `fvRsPathAtt` і `faultInst` (`F0467`) на `EPG-ERP-MFG` та `EPG-DB` через `moquery`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/10` належить до vPC `IPG-VPC-SRV-LACP`. В ACI статичні привʼязки для портів vPC мусять вказувати обʼєкт vPC (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`), а не окремі порти `paths-111/pathep-[eth1/10]` (`F0467`).'
        },
        {
          id: 'aci385-p2',
          label: 'Перевірити `show vlan extended | grep 104` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що `vlan-104` не потрапив у залізо `Po12` через невірний тип цільового шляху в `fvRsPathAtt`.'
        },
        {
          id: 'aci385-p3',
          label: 'Перевірити наявність підмережі `BD-ERP-104` `10.104.1.1/24` у `TEN-PRODUCTION`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): підмережа BD налаштована коректно; помилка стосується виключно шляху `fvRsPathAtt`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci385-h1',
          label: 'У `EPG-ERP-MFG` привʼязано індивідуальні порти `paths-111/pathep-[eth1/10]` і `paths-112/pathep-[eth1/10]` замість шляху vPC `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, що спричиняє `Fault F0467`.',
          feedback:
            'Підтверджено: `EPG-DB` працює через `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, тоді як `EPG-ERP-MFG` отримує `F0467`.'
        },
        {
          id: 'aci385-h2',
          label: 'У пулі `VP-PHYS-STATIC` відсутній `vlan-104`.',
          feedback:
            'Спростовано: `VP-PHYS-STATIC` покриває `vlan-101..120`, включаючи `104`.'
        },
        {
          id: 'aci385-h3',
          label: 'Один vPC `IPG-VPC-SRV-LACP` може обслуговувати лише один EPG/VLAN одночасно.',
          feedback:
            'Спростовано: vPC-транк в ACI вільно передає багато EPG/VLAN за умови привʼязки до обʼєкта `protpaths-*`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci385-a1',
            label: 'Видалити дві невалідні індивідуальні привʼязки `paths-111`/`paths-112` `eth1/10` із `EPG-ERP-MFG` і додати одну vPC-привʼязку на `topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` із `encap: vlan-104`.',
            feedback:
              'Затверджене детерміноване виправлення: негайно усуває `F0467` і розгортає `vlan-104` на `Po12` поруч із `EPG-DB` без переривання `EPG-DB`.'
          },
          {
            id: 'aci385-a2',
            label: 'Видалити `IPG-VPC-SRV-LACP`, щоб `Eth1/10` стали окремими портами доступу.',
            feedback:
              'Катастрофічно: видалення `IPG-VPC-SRV-LACP` покладе `EPG-DB` і зруйнує LACP-резервування.'
          },
          {
            id: 'aci385-a3',
            label: 'Змінити Deployment Immediacy на `On Demand`, залишивши `paths-111/pathep-[eth1/10]`.',
            feedback:
              'Неефективно: `On Demand` так само відхиляє привʼязку індивідуального порту, який входить до vPC (`F0467`).'
          }
        ],
        preconditions: [
          'Переконайтеся, що `EPG-DB` (`vlan-103`) і `EPG-ERP-MFG` (`vlan-104`) використовують різні VLAN на `IPG-VPC-SRV-LACP`.',
          'Перевірте, що сервер тегує `vlan-104` (`802.1Q` regular) у своєму LACP-агрегаті.'
        ],
        riskWarning:
          'Під час видалення помилкових записів `paths-111/112` з `EPG-ERP-MFG` не видаліть випадково привʼязки `EPG-DB`.',
        preventionSummary:
          'Використовуйте виключно шлях `Virtual Port Channel` (`protpaths-*`) у скриптах автоматизації для всіх портів, що входять у vPC IPG.'
      }
    },
    pl: {
      title: 'Statyczne powiązanie portu w EPG-ERP-MFG nie wdraża się z błędem F0467 mimo poprawnej puli VLAN i domeny',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Inżynier dodał nowy serwer produkcyjny (`10.104.1.33/24`, `vlan-104`) na `ALPHA-LEAF-101/102` (`Eth1/10`, w wiązce `IPG-VPC-SRV-LACP`) do `EPG-ERP-MFG`. `vlan-104` jest w `VP-PHYS-STATIC`, a `PHYS-DOM-PROD` jest przypisany do `EPG-ERP-MFG`, jednak `EPG-ERP-MFG` zgłasza `Fault F0467` i `10.104.1.33` nie osiąga `10.104.1.1`.',
        reportedTopology:
          'Serwer MFG -> `ALPHA-LEAF-101/102` (`Eth1/10`, `IPG-VPC-SRV-LACP`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC` `101-120`) -> `EPG-ERP-MFG` (`vlan-104`).',
        initialConstraints:
          'Nie zakłócaj pracy `EPG-DB` (`vlan-103`) działającego już na tym samym vPC `IPG-VPC-SRV-LACP`.'
      },
      stage2Probes: [
        {
          id: 'aci385-p1',
          label: 'Porównaj `fvRsPathAtt` i `faultInst` (`F0467`) między `EPG-ERP-MFG` a `EPG-DB` przez `moquery`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/10` należy do vPC `IPG-VPC-SRV-LACP`. W ACI statyczne powiązania portów vPC muszą wskazywać obiekt vPC (`protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`), nigdy pojedyncze porty `paths-111/pathep-[eth1/10]` (`F0467`).'
        },
        {
          id: 'aci385-p2',
          label: 'Sprawdź `show vlan extended | grep 104` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że `vlan-104` nie został zaprogramowany na `Po12` z powodu błędnego typu ścieżki w `fvRsPathAtt`.'
        },
        {
          id: 'aci385-p3',
          label: 'Sprawdź podsieć `BD-ERP-104` `10.104.1.1/24` w `TEN-PRODUCTION`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): konfiguracja podsieci BD jest poprawna; błąd leży wyłącznie po stronie celu ścieżki `fvRsPathAtt`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci385-h1',
          label: '`EPG-ERP-MFG` powiązał pojedyncze porty `paths-111/pathep-[eth1/10]` i `paths-112/pathep-[eth1/10]` zamiast ścieżki vPC `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, wywołując `Fault F0467`.',
          feedback:
            'Potwierdzone: `EPG-DB` działa na `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]`, podczas gdy `EPG-ERP-MFG` zwraca `F0467`.'
        },
        {
          id: 'aci385-h2',
          label: 'W puli `VP-PHYS-STATIC` brakuje `vlan-104`.',
          feedback:
            'Obalone: `VP-PHYS-STATIC` obejmuje `vlan-101..120`, w tym `104`.'
        },
        {
          id: 'aci385-h3',
          label: 'Pojedynczy vPC `IPG-VPC-SRV-LACP` obsługuje tylko jeden EPG/VLAN naraz.',
          feedback:
            'Obalone: trunk vPC w ACI przenosi wiele EPG/VLAN-ów jednocześnie po powiązaniu z obiektem `protpaths-*`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci385-a1',
            label: 'Usuń dwa nieprawidłowe indywidualne powiązania `paths-111`/`paths-112` `eth1/10` z `EPG-ERP-MFG` i dodaj jedno powiązanie vPC wskazujące `topology/pod-1/protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` z `encap: vlan-104`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast usuwa `F0467` i wdraża `vlan-104` na `Po12` obok `EPG-DB` bez przerywania jego pracy.'
          },
          {
            id: 'aci385-a2',
            label: 'Usuń `IPG-VPC-SRV-LACP`, aby `Eth1/10` stały się zwykłymi portami dostępowymi.',
            feedback:
              'Katastrofalne: usunięcie `IPG-VPC-SRV-LACP` odetnie `EPG-DB` i zniszczy redundancję LACP.'
          },
          {
            id: 'aci385-a3',
            label: 'Zmień Deployment Immediacy na `On Demand`, zachowując `paths-111/pathep-[eth1/10]`.',
            feedback:
              'Nieskuteczne: tryb `On Demand` nadal odrzuca wiązanie pojedynczego portu należącego do vPC (`F0467`).'
          }
        ],
        preconditions: [
          'Upewnij się, że `EPG-DB` (`vlan-103`) i `EPG-ERP-MFG` (`vlan-104`) nie współdzielą tego samego VLAN-u na `IPG-VPC-SRV-LACP`.',
          'Potwierdź, że serwer taguje `vlan-104` (`802.1Q` regular) w swojej wiązce LACP.'
        ],
        riskWarning:
          'Usuwając błędne wpisy `paths-111/112` z `EPG-ERP-MFG`, nie usuń omyłkowo powiązań `EPG-DB`.',
        preventionSummary:
          'W automatycznym provisioningowym stosuj wyłącznie selektory `Virtual Port Channel` (`protpaths-*`) dla portów należących do vPC IPG.'
      }
    }
  });

  // 386. Access Policy: Fault F1426 vPC encap inconsistency
  addSim({
    id: 'aci-sim-386',
    en: {
      title: 'New vPC Storage Host Experiences Intermittent Drops Across Node 111/112 While APIC Raises Fault F1426',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'During onboarding of a dual-homed storage node (`10.103.1.95/24`) onto `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`), engineers observe ~50% packet loss depending on which leaf hashes the return flow, and APIC displays `Fault F1426` on the vPC policy.',
        reportedTopology:
          'Storage (`10.103.1.95`) -> `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`, `Po15`) -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Do not shut down `ALPHA-LEAF-101` or `102` vPC peer-links or disrupt `IPG-VPC-SRV-LACP` (`Eth1/10`).'
      },
      stage2Probes: [
        {
          id: 'aci386-p1',
          label: 'Inspect `Fault F1426` details in APIC and compare `show vpc consistency-parameters` + `IFP-LEAF-111-112` / `SWP` policies across `Node 111` & `112`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F1426"\' | egrep "dn|descr"\nALPHA-LEAF-101# show vlan extended | grep Po15\nALPHA-LEAF-102# show vlan extended | grep Po15\nAPIC-ALPHA-01# moquery -c infraRsAccPortP -f \'infra.RsAccPortP.dn*"SWP-LEAF"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'code: F1426  descr: vPC Policy inconsistency or asymmetric interface selector deployment on Po15 (node 111 vs 112)\n' +
            'ALPHA-LEAF-101# show vlan extended | grep Po15\n' +
            ' 103  TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB  enet  vxlan-9003  Po15\n' +
            'ALPHA-LEAF-102# show vlan extended | grep Po15\n' +
            '! (empty — Po15 not bound to IPG-VPC-STOR-03 on Node 112!)\n' +
            'APIC-ALPHA-01# moquery -c infraRsAccPortP -f \'infra.RsAccPortP.dn*"SWP-LEAF-112"\'\n' +
            '! SWP-LEAF-112 is linked to IFP-LEAF-112 (single-node profile missing IFS-STOR-VPC-14), NOT IFP-LEAF-111-112!',
          analysis:
            'High-signal isolation (+2 min MTTR): `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) was added only to `IFP-LEAF-111`, whereas `SWP-LEAF-112` uses `IFP-LEAF-112` (missing `Eth1/14`). `Node 111` programmed `Po15` and `vlan-103`, while `Node 112` never received the selector/IPG, triggering `F1426` vPC asymmetry.'
        },
        {
          id: 'aci386-p2',
          label: 'Run `show vpc brief` on `ALPHA-LEAF-102` for `Po15`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-102# show vpc brief | grep -E "15|Po15"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! Po15 missing on Node 112 vPC table; Node 111 shows Po15 up (orphan/peerless)',
          analysis:
            'Corroborates asymmetric vPC provisioning between `Node 111` and `Node 112`.'
        },
        {
          id: 'aci386-p3',
          label: 'Verify `BD-DB-103` ARP flooding setting on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-DB-103"\' | grep arpFlood',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'arpFlood: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): ARP flooding is enabled and unrelated to `F1426` vPC member asymmetry.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci386-h1',
          label: '`IFS-STOR-VPC-14` (`IPG-VPC-STOR-03`) was placed only in `Node 111`\'s Interface Profile and omitted from `Node 112`\'s Interface Profile, causing `Po15` / `vlan-103` asymmetry and `Fault F1426`.',
          isCorrect: true,
          feedback:
            'Confirmed: `Node 111` has `Po15` with `vlan-103` while `Node 112` lacks `Po15` entirely because `IFP-LEAF-112` omitted `IFS-STOR-VPC-14`.'
        },
        {
          id: 'aci386-h2',
          label: 'The storage host NICs are running incompatible MTU sizes (`1500` vs `9000`).',
          isCorrect: false,
          feedback:
            'Disproved: `Po15` does not even exist on `Node 112` and `F1426` explicitly flags vPC policy/encap inconsistency.'
        },
        {
          id: 'aci386-h3',
          label: '`EPG-DB` is missing `PHYS-DOM-PROD` domain association.',
          isCorrect: false,
          feedback:
            'Disproved: `Node 111` already deployed `EPG-DB` (`vlan-103`) onto `Po15`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci386-a1',
            label: 'Add `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) into the shared vPC Interface Profile `IFP-LEAF-111-112` bound to both `SWP-LEAF-111` and `SWP-LEAF-112` (or add symmetrically to `IFP-LEAF-112`), then remove the duplicate asymmetric entry.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns both `Node 111` and `Node 112` symmetrically on `IPG-VPC-STOR-03` (`Po15`, `vlan-103`), clearing `F1426` immediately.'
          },
          {
            id: 'aci386-a2',
            label: 'Unplug `Eth1/14` on `ALPHA-LEAF-102` and convert `IPG-VPC-STOR-03` to a single-homed access port permanently.',
            isSafe: false,
            feedback:
              'Degrades resilience: sacrifices dual-leaf storage redundancy instead of fixing the missing `IFP` selector on `Node 112`.'
          },
          {
            id: 'aci386-a3',
            label: 'Configure `interface port-channel 15` manually via NX-OS CLI on `ALPHA-LEAF-102`.',
            isSafe: false,
            feedback:
              'Invalid: APIC rejects/overwrites manual NX-OS interface configs and `F1426` persists.'
          }
        ],
        preconditions: [
          'Confirm `Eth1/14` on `ALPHA-LEAF-102` is physically cabled to the second port of the storage node\'s LACP bond (verify via `show lldp neighbors interface eth1/14`).',
          'Check `SWP-LEAF-111-112` mapping so adding `IFS-STOR-VPC-14` to `IFP-LEAF-111-112` does not create duplicate selector overlap with `IFP-LEAF-111`.'
        ],
        riskWarning:
          'Never define the same `Eth1/14` port in two different Interface Profiles attached to the same Switch Profile—keep vPC ports exclusively in the shared `IFP-LEAF-111-112` profile.',
        fixCommands:
          '! Move IFS-STOR-VPC-14 into shared vPC profile IFP-LEAF-111-112 (attached to SWP-LEAF-111-112):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/accportprof-IFP-LEAF-111-112/hports-IFS-STOR-VPC-14-typ-range.json \\\n' +
          '  -d \'{"infraHPortS":{"attributes":{"name":"IFS-STOR-VPC-14","type":"range"},"children":[{"infraPortBlk":{"attributes":{"name":"block1","fromCard":"1","toCard":"1","fromPort":"14","toPort":"14"}}},{"infraRsAccBaseGrp":{"attributes":{"tDn":"uni/infra/funcprof/accbundle-IPG-VPC-STOR-03"}}}]}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/infra/accportprof-IFP-LEAF-111-112/hports-IFS-STOR-VPC-14-typ-range.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-102# show vlan extended | grep Po15\n' +
          ' 103  TEN-PRODUCTION:AP-ERP-3TIER:EPG-DB  enet  vxlan-9003  Po15\n' +
          'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F1426"\'\n' +
          'No Mos found',
        preventionSummary:
          'Enforce a strict convention: all vPC interface selectors MUST live inside shared pair profiles (`IFP-LEAF-111-112`) rather than per-leaf profiles.'
      }
    },
    uk: {
      title: 'Новий vPC-вузол сховища зазнає періодичних втрат між вузлами 111/112, а APIC генерує Fault F1426',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Під час підключення двопортового вузла зберігання (`10.103.1.95/24`) до `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`) інженери фіксують ~50% втрат залежно від хешування зворотного потоку, а APIC піднімає `Fault F1426` на політиці vPC.',
        reportedTopology:
          'Сховище (`10.103.1.95`) -> `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`, `Po15`) -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Не вимикайте peer-link vPC на `ALPHA-LEAF-101/102` і не зачіпайте `IPG-VPC-SRV-LACP` (`Eth1/10`).'
      },
      stage2Probes: [
        {
          id: 'aci386-p1',
          label: 'Перевірити деталі `Fault F1426` в APIC і порівняти розгортання `Po15` та профілів `IFP` між `Node 111` та `112`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) додали лише до профілю `IFP-LEAF-111`, тоді як `SWP-LEAF-112` використовує `IFP-LEAF-112` без `Eth1/14`. `Node 111` підняв `Po15` і `vlan-103`, а `Node 112` — ні (`F1426`).'
        },
        {
          id: 'aci386-p2',
          label: 'Виконати `show vpc brief` на `ALPHA-LEAF-102` для `Po15`',
          analysis:
            'Підтверджує асиметрію налаштувань vPC між `Node 111` та `Node 112`.'
        },
        {
          id: 'aci386-p3',
          label: 'Перевірити налаштування `arpFlood` у `BD-DB-103` на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `arpFlood` увімкнений і не повʼязаний з асиметрією `F1426`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci386-h1',
          label: 'Селектор `IFS-STOR-VPC-14` (`IPG-VPC-STOR-03`) додали лише в Interface Profile для `Node 111` і пропустили для `Node 112`, що викликало асиметрію `Po15` / `vlan-103` та `Fault F1426`.',
          feedback:
            'Підтверджено: `Node 111` має `Po15` із `vlan-103`, а `Node 112` взагалі не отримав `Po15` через пропуск в `IFP-LEAF-112`.'
        },
        {
          id: 'aci386-h2',
          label: 'Мережеві карти сховища налаштовані з різним MTU (`1500` проти `9000`).',
          feedback:
            'Спростовано: `Po15` взагалі відсутній на `Node 112`, а `F1426` прямо вказує на асиметрію політики vPC.'
        },
        {
          id: 'aci386-h3',
          label: 'В `EPG-DB` відсутня привʼязка домену `PHYS-DOM-PROD`.',
          feedback:
            'Спростовано: `Node 111` уже успішно розгорнув `EPG-DB` (`vlan-103`) на `Po15`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci386-a1',
            label: 'Перенести `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) у спільний vPC Interface Profile `IFP-LEAF-111-112`, привʼязаний до обох комутаторів `SWP-LEAF-111` і `SWP-LEAF-112`, і прибрати дубль із `IFP-LEAF-111`.',
            feedback:
              'Затверджене детерміноване виправлення: симетрично застосовує `IPG-VPC-STOR-03` (`Po15`, `vlan-103`) на обох `Node 111/112` і негайно знімає `F1426`.'
          },
          {
            id: 'aci386-a2',
            label: 'Відключити `Eth1/14` на `ALPHA-LEAF-102` і перевести сховище на однопортовий access-порт.',
            feedback:
              'Погіршує відмовостійкість: позбавляє сховище резервування замість виправлення відсутнього селектора в `IFP`.'
          },
          {
            id: 'aci386-a3',
            label: 'Налаштувати `interface port-channel 15` вручну через NX-OS CLI на `ALPHA-LEAF-102`.',
            feedback:
              'Неприпустимо: APIC перезапише ручні налаштування NX-OS, а `F1426` не зникне.'
          }
        ],
        preconditions: [
          'Перевірте через `show lldp neighbors interface eth1/14` на `ALPHA-LEAF-102`, що кабель підключено до другого порту LACP-агрегату сховища.',
          'Узгодьте мапінг `SWP-LEAF-111-112`, щоб не виникло дублювання селекторів `Eth1/14` між `IFP-LEAF-111` та `IFP-LEAF-111-112`.'
        ],
        riskWarning:
          'Ніколи не описуйте той самий порт `Eth1/14` у двох різних Interface Profiles на одному Switch Profile — тримайте всі порти vPC лише у спільному `IFP-LEAF-111-112`.',
        preventionSummary:
          'Запровадьте правило: усі селектори vPC-портів розміщуються виключно у парних профілях (`IFP-LEAF-111-112`), а не в одиничних профілях окремих leaf.'
      }
    },
    pl: {
      title: 'Nowy host macierzy vPC doświadcza okresowych strat na węzłach 111/112, a APIC zgłasza Fault F1426',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas podłączania dwuportowego węzła macierzy (`10.103.1.95/24`) do `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`) inżynierowie obserwują ~50% strat pakietów zależnie od hashowania ścieżki powrotnej, a APIC zgłasza `Fault F1426` dla polityki vPC.',
        reportedTopology:
          'Macierz (`10.103.1.95`) -> `ALPHA-LEAF-101/102` (`Eth1/14`, `IPG-VPC-STOR-03`, `Po15`) -> `EPG-DB` (`vlan-103`).',
        initialConstraints:
          'Nie wyłączaj peer-linków vPC na `ALPHA-LEAF-101/102` i nie zakłócaj `IPG-VPC-SRV-LACP` (`Eth1/10`).'
      },
      stage2Probes: [
        {
          id: 'aci386-p1',
          label: 'Sprawdź szczegóły `Fault F1426` w APIC i porównaj wdrożenie `Po15` oraz profili `IFP` między `Node 111` i `112`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) dodano wyłącznie do `IFP-LEAF-111`, podczas gdy `SWP-LEAF-112` korzysta z `IFP-LEAF-112` bez `Eth1/14`. `Node 111` wdrożył `Po15` i `vlan-103`, a `Node 112` nie (`F1426`).'
        },
        {
          id: 'aci386-p2',
          label: 'Uruchom `show vpc brief` na `ALPHA-LEAF-102` dla `Po15`',
          analysis:
            'Potwierdza asymetrię konfiguracji vPC między `Node 111` i `Node 112`.'
        },
        {
          id: 'aci386-p3',
          label: 'Sprawdź parametr `arpFlood` na `BD-DB-103` w `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `arpFlood` jest włączony i nie ma związku z asymetrią `F1426`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci386-h1',
          label: 'Selektor `IFS-STOR-VPC-14` (`IPG-VPC-STOR-03`) umieszczono tylko w profilu `Node 111`, pomijając `Node 112`, co spowodowało asymetrię `Po15` / `vlan-103` i `Fault F1426`.',
          feedback:
            'Potwierdzone: `Node 111` ma `Po15` z `vlan-103`, podczas gdy `Node 112` nie ma `Po15` z powodu braku wpisu w `IFP-LEAF-112`.'
        },
        {
          id: 'aci386-h2',
          label: 'Karty NIC macierzy mają niezgodne wartości MTU (`1500` vs `9000`).',
          feedback:
            'Obalone: `Po15` w ogóle nie istnieje na `Node 112`, a `F1426` wprost wskazuje asymetrię polityki vPC.'
        },
        {
          id: 'aci386-h3',
          label: '`EPG-DB` nie ma powiązania z domeną `PHYS-DOM-PROD`.',
          feedback:
            'Obalone: `Node 111` wdrożył już poprawnie `EPG-DB` (`vlan-103`) na `Po15`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci386-a1',
            label: 'Przenieś `IFS-STOR-VPC-14` (`Eth1/14 -> IPG-VPC-STOR-03`) do współdzielonego profilu vPC `IFP-LEAF-111-112` podpiętego do obu przełączników `SWP-LEAF-111` i `SWP-LEAF-112`, oraz usuń niesymetryczny duplikat z `IFP-LEAF-111`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: symetrycznie wdraża `IPG-VPC-STOR-03` (`Po15`, `vlan-103`) na obu `Node 111/112` i natychmiast usuwa `F1426`.'
          },
          {
            id: 'aci386-a2',
            label: 'Odepnij `Eth1/14` na `ALPHA-LEAF-102` i przestaw macierz na pojedynczy port dostępowy.',
            feedback:
              'Obniża niezawodność: likwiduje redundancję macierzy zamiast naprawić brakujący selektor `IFP` na `Node 112`.'
          },
          {
            id: 'aci386-a3',
            label: 'Skonfiguruj `interface port-channel 15` ręcznie z CLI NX-OS na `ALPHA-LEAF-102`.',
            feedback:
              'Niepoprawne: APIC nadpisze lokalną konfigurację NX-OS, a `F1426` pozostanie aktywny.'
          }
        ],
        preconditions: [
          'Zweryfikuj przez `show lldp neighbors interface eth1/14` na `ALPHA-LEAF-102`, że port jest wpięty do drugiego interfejsu wiązki LACP macierzy.',
          'Sprawdź mapowanie `SWP-LEAF-111-112`, aby uniknąć duplikacji selektora `Eth1/14` między `IFP-LEAF-111` i `IFP-LEAF-111-112`.'
        ],
        riskWarning:
          'Nigdy nie definiuj tego samego portu `Eth1/14` w dwóch różnych profilach `IFP` przypisanych do tego samego `SWP` — utrzymuj porty vPC wyłącznie we wspólnym profilu `IFP-LEAF-111-112`.',
        preventionSummary:
          'Stosuj zasadę: wszystkie selektory portów vPC muszą znajdować się we wspólnych profilach par (`IFP-LEAF-111-112`), nigdy w profilach pojedynczych przełączników.'
      }
    }
  });

  // 387. Tenant & BD: Subnet configured on BD but Unicast Routing disabled
  addSim({
    id: 'aci-sim-387',
    en: {
      title: 'Hosts in Newly Provisioned App Tier Communicate Within VLAN 102 Yet Cannot Ping Their Own Default Gateway',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Two servers (`10.102.1.21/24` and `10.102.1.22/24`) in `EPG-APP` (`BD-APP-102`, `vlan-102`) ping each other without issue, yet neither host can ping or ARP-resolve the `BD-APP-102` pervasive gateway `10.102.1.1` or reach `EPG-WEB` (`10.101.1.0/24`).',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21/.22`, `vlan-102`) -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD` <-> `BD-WEB-101` (`10.101.1.1/24`) -> `EPG-WEB`.',
        initialConstraints:
          'Do not change the IP addressing of `10.102.1.21/.22` or move them into `BD-WEB-101`.'
      },
      stage2Probes: [
        {
          id: 'aci387-p1',
          label: 'Inspect `fvBD` attributes (`unicastRoute`) for `BD-APP-102` and check SVI presence (`show ip interface`) on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | egrep "name|unicastRoute|arpFlood|unkMacUcastAct"\nALPHA-LEAF-101# show ip interface vrf TEN-PRODUCTION:VRF-PROD | grep 10.102',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | egrep "name|unicastRoute|arpFlood|unkMacUcastAct"\n' +
            'name: BD-APP-102  unicastRoute: no  arpFlood: yes  unkMacUcastAct: flood\n' +
            'ALPHA-LEAF-101# show ip interface vrf TEN-PRODUCTION:VRF-PROD | grep 10.102\n' +
            '! (empty — no SVI / pervasive gateway 10.102.1.1 programmed in VRF-PROD!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-APP-102` has subnet `10.102.1.1/24` configured, but `unicastRoute` is set to `no` (L2-only Bridge Domain). When `Unicast Routing` is disabled on a BD, ACI suppresses pervasive SVI creation (`10.102.1.1`) and IP learning in hardware while still permitting intra-BD L2 switching.'
        },
        {
          id: 'aci387-p2',
          label: 'Verify `show endpoint vlan 102` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show endpoint vlan 102',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'MAC: 0050.5688.1021  IP: (none)  vlan-102  eth1/11\n' +
            'MAC: 0050.5688.1022  IP: (none)  vlan-102  eth1/12',
          analysis:
            'Confirms L2 MACs are learned (`vlan-102`) while IPs remain `(none)` because `unicastRoute: no` disables IP learning and SVI routing.'
        },
        {
          id: 'aci387-p3',
          label: 'Inspect `CON-WEB-TO-APP` contract zoning rules on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 8443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule ID: 4101  SrcEPG: 16385  DstEPG: 16386  Filter: 8443  OperSt: enabled',
          analysis:
            'Low-signal detour (+5 min MTTR): contracts cannot route traffic to `EPG-WEB` when `BD-APP-102` lacks an SVI gateway (`10.102.1.1`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci387-h1',
          label: '`BD-APP-102` has `Unicast Routing` (`unicastRoute`) disabled (`no`), so ACI operates it as an L2-only Bridge Domain without programming pervasive SVI `10.102.1.1/24` or learning endpoint IPs.',
          isCorrect: true,
          feedback:
            'Confirmed: `moquery -c fvBD` shows `unicastRoute: no`, `show ip interface` lacks `10.102.1.1`, and `show endpoint` shows MACs with zero IP learning.'
        },
        {
          id: 'aci387-h2',
          label: '`CON-WEB-TO-APP` blocks ICMP between `10.102.1.21` and its default gateway `10.102.1.1`.',
          isCorrect: false,
          feedback:
            'Disproved: pervasive BD gateways respond inside the BD without an inter-EPG contract, and `10.102.1.1` does not exist in `VRF-PROD` routing table.'
        },
        {
          id: 'aci387-h3',
          label: '`EPG-APP` is missing `VP-PHYS-STATIC` `vlan-102`.',
          isCorrect: false,
          feedback:
            'Disproved: `10.102.1.21` and `.22` already switch L2 frames to each other over `vlan-102`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci387-a1',
            label: 'Enable `Unicast Routing` (`unicastRoute: yes`) on `BD-APP-102` under `TEN-PRODUCTION -> Networking -> Bridge Domains -> BD-APP-102 -> L3 Configurations`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: programs pervasive SVI `10.102.1.1/24` across all leaves hosting `EPG-APP` and enables IP learning and inter-BD routing via `VRF-PROD`.'
          },
          {
            id: 'aci387-a2',
            label: 'Configure an external L3Out SVI for `10.102.1.1/24` on `ALPHA-BL-105` while keeping `unicastRoute: no` on `BD-APP-102`.',
            isSafe: false,
            feedback:
              'Anti-pattern: defeats ACI distributed anycast routing, forces hairpinning through Border Leaves, and still leaves IP learning off on `BD-APP-102`.'
          },
          {
            id: 'aci387-a3',
            label: 'Delete `BD-APP-102` and re-assign `EPG-APP` to `BD-WEB-101`.',
            isSafe: false,
            feedback:
              'Service-breaking: merges App and Web Layer 2 broadcast domains and mismatches `10.102.1.0/24` addressing.'
          }
        ],
        preconditions: [
          'Verify no external router on `vlan-102` already owns `10.102.1.1/24` (if migrating from legacy STP/HSRP, confirm legacy SVI is shut down first to prevent duplicate gateway MAC/IP!).',
          'Confirm `BD-APP-102` is linked to `VRF-PROD` (`fvRsCtx`) and `10.102.1.1/24` does not overlap another BD in `VRF-PROD`.'
        ],
        riskWarning:
          'Enabling `unicastRoute: yes` immediately instantiates `10.102.1.1/24` with the BD pervasive MAC on every leaf carrying `EPG-APP`; ensure no legacy external gateway still holds `10.102.1.1`.',
        fixCommands:
          '! Enable Unicast Routing on BD-APP-102 via APIC REST API:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"unicastRoute":"yes"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"unicastRoute":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show ip interface vrf TEN-PRODUCTION:VRF-PROD | grep -A2 10.102.1.1\n' +
          'vlan1002, Interface status: protocol-up/link-up/admin-up, IP: 10.102.1.1/24\n' +
          'ALPHA-LEAF-101# show endpoint vlan 102\n' +
          'MAC: 0050.5688.1021  IP: 10.102.1.21  vlan-102  eth1/11',
        preventionSummary:
          'Default standard routed BD templates to `unicastRoute: yes`, reserving `unicastRoute: no` explicitly for documented L2-stretched migration Bridge Domains.'
      }
    },
    uk: {
      title: 'Хости в новому рівні застосунків бачать один одного всередині VLAN 102, але не пінгують власний шлюз за замовчуванням',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Два сервери (`10.102.1.21/24` і `10.102.1.22/24`) в `EPG-APP` (`BD-APP-102`, `vlan-102`) успішно пінгують один одного, проте жоден із них не може пропінгувати або розвʼязати через ARP шлюз `BD-APP-102` `10.102.1.1` чи досягти `EPG-WEB` (`10.101.1.0/24`).',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21/.22`, `vlan-102`) -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD` <-> `BD-WEB-101` (`10.101.1.1/24`) -> `EPG-WEB`.',
        initialConstraints:
          'Не змінюйте IP-адресацію `10.102.1.21/.22` і не переносьте хости до `BD-WEB-101`.'
      },
      stage2Probes: [
        {
          id: 'aci387-p1',
          label: 'Перевірити атрибути `fvBD` (`unicastRoute`) для `BD-APP-102` та наявність SVI (`show ip interface`) на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `BD-APP-102` налаштовано підмережу `10.102.1.1/24`, але `unicastRoute: no` (режим L2-only BD). Коли `Unicast Routing` вимкнено, ACI не створює розподілений SVI `10.102.1.1` і не вивчає IP у залізі, залишаючи лише L2-комутацію.'
        },
        {
          id: 'aci387-p2',
          label: 'Перевірити `show endpoint vlan 102` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує вивчення L2 MAC (`vlan-102`) за повної відсутності IP (`none`), оскільки `unicastRoute: no` блокує IP-навчання і маршрутизацію SVI.'
        },
        {
          id: 'aci387-p3',
          label: 'Перевірити правила `zoning-rule` для `CON-WEB-TO-APP` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): контракти не можуть маршрутизувати до `EPG-WEB`, доки `BD-APP-102` не має шлюзу SVI (`10.102.1.1`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci387-h1',
          label: 'У `BD-APP-102` вимкнено `Unicast Routing` (`unicastRoute: no`), тому ACI працює в режимі L2-only BD без створення розподіленого SVI `10.102.1.1/24` та вивчення IP.',
          feedback:
            'Підтверджено: `moquery -c fvBD` показує `unicastRoute: no`, `show ip interface` не містить `10.102.1.1`, а `show endpoint` показує MAC без IP.'
        },
        {
          id: 'aci387-h2',
          label: 'Контракт `CON-WEB-TO-APP` блокує ICMP між `10.102.1.21` і шлюзом `10.102.1.1`.',
          feedback:
            'Спростовано: шлюзи BD відповідають без контрактів, а `10.102.1.1` взагалі відсутній у таблиці `VRF-PROD`.'
        },
        {
          id: 'aci387-h3',
          label: 'У `EPG-APP` не привʼязано `vlan-102` із `VP-PHYS-STATIC`.',
          feedback:
            'Спростовано: `10.102.1.21` та `.22` уже обмінюються L2-трафіком у `vlan-102`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci387-a1',
            label: 'Увімкнути `Unicast Routing` (`unicastRoute: yes`) на `BD-APP-102` у `L3 Configurations`.',
            feedback:
              'Затверджене детерміноване виправлення: програмує anycast SVI `10.102.1.1/24` на всіх leaf-комутаторах `EPG-APP` і активує IP-навчання та L3-маршрутизацію у `VRF-PROD`.'
          },
          {
            id: 'aci387-a2',
            label: 'Налаштувати зовнішній SVI L3Out для `10.102.1.1/24` на `ALPHA-BL-105`, залишивши `unicastRoute: no`.',
            feedback:
              'Антипатерн: зводить нанівець розподілену маршрутизацію ACI, створює hairpin-петлю через Border Leaf і залишає IP-навчання вимкненим.'
          },
          {
            id: 'aci387-a3',
            label: 'Видалити `BD-APP-102` і перепривʼязати `EPG-APP` до `BD-WEB-101`.',
            feedback:
              'Руйнівне рішення: змішує L2-домени App і Web та ламає адресацію `10.102.1.0/24`.'
          }
        ],
        preconditions: [
          'Перевірте, чи не володіє `10.102.1.1/24` зовнішній маршрутизатор при міграції (інакше вимкніть старий SVI перед увімкненням `unicastRoute`).',
          'Переконайтеся, що `BD-APP-102` привʼязано до `VRF-PROD`, і підмережа `10.102.1.1/24` не перетинається з іншими BD у `VRF-PROD`.'
        ],
        riskWarning:
          'Увімкнення `unicastRoute: yes` миттєво піднімає `10.102.1.1/24` на всіх leaf-комутаторах з `EPG-APP`; переконайтеся у відсутності конфлікту шлюзу в мережі.',
        preventionSummary:
          'У стандартних шаблонах маршрутизованих BD встановлюйте `unicastRoute: yes` за замовчуванням, залишаючи `no` лише для задокументованих L2-міграцій.'
      }
    },
    pl: {
      title: 'Hosty w nowej warstwie aplikacji komunikują się w obrębie VLAN 102, lecz nie mogą pingować własnej bramy domyślnej',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Dwa serwery (`10.102.1.21/24` i `10.102.1.22/24`) w `EPG-APP` (`BD-APP-102`, `vlan-102`) pingują się nawzajem bez problemu, jednak żaden nie może spingować ani rozwiązać przez ARP bramy `BD-APP-102` `10.102.1.1` ani dotrzeć do `EPG-WEB` (`10.101.1.0/24`).',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21/.22`, `vlan-102`) -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD` <-> `BD-WEB-101` (`10.101.1.1/24`) -> `EPG-WEB`.',
        initialConstraints:
          'Nie zmieniaj adresacji IP `10.102.1.21/.22` ani nie przenoś hostów do `BD-WEB-101`.'
      },
      stage2Probes: [
        {
          id: 'aci387-p1',
          label: 'Sprawdź atrybuty `fvBD` (`unicastRoute`) na `BD-APP-102` i obecność SVI (`show ip interface`) na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-APP-102` ma zdefiniowaną podsieć `10.102.1.1/24`, lecz `unicastRoute: no` (BD tylko L2). Gdy `Unicast Routing` jest wyłączony, ACI nie tworzy rozproszonego SVI `10.102.1.1` i nie uczy adresów IP w sprzęcie.'
        },
        {
          id: 'aci387-p2',
          label: 'Sprawdź `show endpoint vlan 102` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza nauczenie adresów MAC L2 (`vlan-102`) przy braku wpisów IP (`none`), ponieważ `unicastRoute: no` blokuje uczenie IP i routing SVI.'
        },
        {
          id: 'aci387-p3',
          label: 'Sprawdź reguły `zoning-rule` dla `CON-WEB-TO-APP` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): kontrakty nie przekaże ruchu do `EPG-WEB`, dopóki `BD-APP-102` nie ma bramy SVI (`10.102.1.1`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci387-h1',
          label: '`BD-APP-102` ma wyłączony `Unicast Routing` (`unicastRoute: no`), więc ACI traktuje go jako Bridge Domain wyłącznie L2 bez programowania SVI `10.102.1.1/24` ani uczenia IP.',
          feedback:
            'Potwierdzone: `moquery -c fvBD` pokazuje `unicastRoute: no`, `show ip interface` nie ma `10.102.1.1`, a `show endpoint` widzi MAC bez IP.'
        },
        {
          id: 'aci387-h2',
          label: 'Kontrakt `CON-WEB-TO-APP` blokuje ruch ICMP między `10.102.1.21` a bramą `10.102.1.1`.',
          feedback:
            'Obalone: brama SVI odpowiada bez kontraktów, a `10.102.1.1` w ogóle nie istnieje w tablicy `VRF-PROD`.'
        },
        {
          id: 'aci387-h3',
          label: '`EPG-APP` nie ma przypisanego `vlan-102` z `VP-PHYS-STATIC`.',
          feedback:
            'Obalone: `10.102.1.21` i `.22` już komunikują się w warstwie 2 w `vlan-102`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci387-a1',
            label: 'Włącz `Unicast Routing` (`unicastRoute: yes`) na `BD-APP-102` w sekcji `L3 Configurations`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: programuje rozproszone SVI `10.102.1.1/24` na przełącznikach z `EPG-APP` oraz aktywuje uczenie IP i routing w `VRF-PROD`.'
          },
          {
            id: 'aci387-a2',
            label: 'Skonfiguruj zewnętrzny SVI L3Out dla `10.102.1.1/24` na `ALPHA-BL-105`, utrzymując `unicastRoute: no`.',
            feedback:
              'Antywzorzec: niweczy rozproszony routing ACI, wymusza hairpinning przez Border Leaf i zostawia uczenie IP wyłączone.'
          },
          {
            id: 'aci387-a3',
            label: 'Usuń `BD-APP-102` i przepnij `EPG-APP` do `BD-WEB-101`.',
            feedback:
              'Destrukcyjne: łączy domeny broadcastowe App i Web oraz nie pasuje do adresacji `10.102.1.0/24`.'
          }
        ],
        preconditions: [
          'Upewnij się, że zewnętrzny router migracyjny nie utrzymuje już `10.102.1.1/24` (wyłącz stare SVI przed włączeniem `unicastRoute`).',
          'Potwierdź powiązanie `BD-APP-102` z `VRF-PROD` i brak kolizji `10.102.1.1/24` z innymi BD w `VRF-PROD`.'
        ],
        riskWarning:
          'Włączenie `unicastRoute: yes` natychmiast uruchamia bramę `10.102.1.1/24` na wszystkich przełącznikach leaf z `EPG-APP`; potwierdź brak konfliktu bramy poza ACI.',
        preventionSummary:
          'W standardowych szablonach BD ustawiaj domyślnie `unicastRoute: yes`, rezerwując `no` wyłącznie dla udokumentowanych migracji L2.'
      }
    }
  });

  // 388. Tenant & BD: Private subnet not leaking externally via L3Out
  addSim({
    id: 'aci-sim-388',
    en: {
      title: 'Corporate WAN Users Reach EPG-WEB Cleanly Yet Cannot Reach Newly Cut-Over EPG-ERP-MFG Subnet 10.104.1.0/24',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After migrating `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) into `TEN-PRODUCTION`, internal `VRF-PROD` east-west traffic (`EPG-WEB` -> `EPG-ERP-MFG`) works and `WAN-RTR-01` receives `10.101.1.0/24` from `L3OUT-WAN-BGP`, yet `WAN-RTR-01` has zero BGP route for `10.104.1.0/24`.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`) <-> `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`, `AS 65100`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `BD-ERP-104` (`10.104.1.1/24`, associated with `L3OUT-WAN-BGP`) -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Do not inject static summary routes on `WAN-RTR-01` or export private `10.102.1.0/24` (`BD-APP-102`) / `10.103.1.0/24` (`BD-DB-103`) subnets.'
      },
      stage2Probes: [
        {
          id: 'aci388-p1',
          label: 'Inspect `fvSubnet` `scope` on `BD-ERP-104` vs `BD-WEB-101` and check `show bgp ipv4 unicast` on `ALPHA-BL-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-ERP-104"\' | egrep "ip|scope"\nAPIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-WEB-101"\' | egrep "ip|scope"\nALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! BD-ERP-104:\n' +
            'ip: 10.104.1.1/24   scope: private\n' +
            '! BD-WEB-101:\n' +
            'ip: 10.101.1.1/24   scope: public\n' +
            'ALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24\n' +
            '% BGP routing table entry for 10.104.1.0/24, not found',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-ERP-104` subnet `10.104.1.1/24` has `scope: private` (`Private to VRF`) instead of `public` (`Advertised Externally`). Even with `fvRsBDToOut` linked to `L3OUT-WAN-BGP`, ACI never redistributes a BD subnet into an L3Out BGP/OSPF domain unless its `scope` includes `public`.'
        },
        {
          id: 'aci388-p2',
          label: 'Verify `fvRsBDToOut` association on `BD-ERP-104` and contract `CON-WAN-TO-ERP`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-ERP-104"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/rsBDToOut-L3OUT-WAN-BGP  state: formed',
          analysis:
            'Confirms the BD-to-L3Out association (`fvRsBDToOut`) is already present (`formed`), isolating the missing export strictly to the subnet `scope`.'
        },
        {
          id: 'aci388-p3',
          label: 'Verify BGP neighbor state between `ALPHA-BL-105` and `WAN-RTR-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-BL-105# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Neighbor 172.16.254.1  AS 65500  Up/Estab  PfxRcd: 42',
          analysis:
            'Low-signal detour (+5 min MTTR): the BGP session is already `Established` and advertising `10.101.1.0/24`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci388-h1',
          label: '`BD-ERP-104` subnet `10.104.1.1/24` has `scope: private` instead of `public` (`Advertised Externally`), preventing `L3OUT-WAN-BGP` from advertising `10.104.1.0/24` to `WAN-RTR-01`.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvSubnet` on `BD-ERP-104` shows `scope: private` while `fvRsBDToOut` is already `formed`, so `ALPHA-BL-105` withholds `10.104.1.0/24` from BGP.'
        },
        {
          id: 'aci388-h2',
          label: '`BD-ERP-104` is missing its `fvRsBDToOut` association to `L3OUT-WAN-BGP`.',
          isCorrect: false,
          feedback:
            'Disproved: `moquery -c fvRsBDToOut` shows `rsBDToOut-L3OUT-WAN-BGP` in state `formed`.'
        },
        {
          id: 'aci388-h3',
          label: 'The eBGP peer `WAN-RTR-01` (`AS 65500`) is down on `ALPHA-BL-105`.',
          isCorrect: false,
          feedback:
            'Disproved: `172.16.254.1` is `Established` and already receives `10.101.1.0/24`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci388-a1',
            label: 'Change `BD-ERP-104` subnet `10.104.1.1/24` `scope` from `private` to `public` (`Advertised Externally`) so `L3OUT-WAN-BGP` exports `10.104.1.0/24` cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `scope: public` satisfies both requirements for ACI BD-to-L3Out route advertisement (`fvRsBDToOut` + `public` scope) without exposing `BD-APP-102` or `BD-DB-103`.'
          },
          {
            id: 'aci388-a2',
            label: 'Set `scope: public` on `BD-APP-102` and `BD-DB-103` as well and summarize `10.100.0.0/14` toward `WAN-RTR-01`.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes internal App/DB tiers to corporate WAN routing.'
          },
          {
            id: 'aci388-a3',
            label: 'Delete `10.104.1.1/24` from `BD-ERP-104` and move `10.104.1.1/24` onto `EPG-ERP-MFG` as an EPG subnet with `private` scope.',
            isSafe: false,
            feedback:
              'Ineffective: EPG subnets with `private` scope still do not advertise externally to an L3Out (`public` scope is still mandatory).'
          }
        ],
        preconditions: [
          'Verify `L3OUT-WAN-BGP` outbound export route-map (`EXP-WAN-ROUTES` / default `export-rtctrl`) permits `10.104.1.0/24` (if custom route-control is enabled).',
          'Confirm `EXTEPG-CORP-WAN` has the authorized contract (`CON-WAN-TO-ERP`) to `EPG-ERP-MFG` before advertising the prefix to WAN.'
        ],
        riskWarning:
          'Advertising `10.104.1.0/24` to `WAN-RTR-01` immediately attracts corporate WAN return traffic to `ALPHA-BL-105/106`; confirm the legacy DC gateway is already decommissioned.',
        fixCommands:
          '! Update BD-ERP-104 subnet scope to public (Advertised Externally):\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/subnet-[10.104.1.1/24].json" \\\n' +
          '  -d \'{"fvSubnet":{"attributes":{"scope":"public"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/subnet-[10.104.1.1/24].json" \\\n' +
          '  -d \'{"fvSubnet":{"attributes":{"scope":"private"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24\n' +
          'BGP routing table entry for 10.104.1.0/24, version 88\n' +
          'Paths: (1 available, best #1)  Advertised to peer 172.16.254.1 (WAN-RTR-01)',
        preventionSummary:
          'Pair `fvRsBDToOut` checks with `fvSubnet.scope == public` checks in all cutover pre-flight audits for WAN-reachable Bridge Domains.'
      }
    },
    uk: {
      title: 'Користувачі корпоративної WAN бачать EPG-WEB, але не мають доступу до щойно перенесеної підмережі EPG-ERP-MFG 10.104.1.0/24',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після міграції `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) до `TEN-PRODUCTION` внутрішній трафік у `VRF-PROD` (`EPG-WEB` -> `EPG-ERP-MFG`) працює, а `WAN-RTR-01` отримує `10.101.1.0/24` через `L3OUT-WAN-BGP`, але маршруту до `10.104.1.0/24` на `WAN-RTR-01` немає.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`) <-> `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`, `AS 65100`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `BD-ERP-104` (`10.104.1.1/24`, привʼязаний до `L3OUT-WAN-BGP`) -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Не прописуйте статичних маршрутів на `WAN-RTR-01` і не експортуйте приватні підмережі `10.102.1.0/24` (`BD-APP-102`) або `10.103.1.0/24` (`BD-DB-103`).'
      },
      stage2Probes: [
        {
          id: 'aci388-p1',
          label: 'Порівняти `scope` обʼєкта `fvSubnet` на `BD-ERP-104` і `BD-WEB-101` та перевірити `show bgp ipv4 unicast` на `ALPHA-BL-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): підмережа `10.104.1.1/24` у `BD-ERP-104` має `scope: private` замість `public` (`Advertised Externally`). Навіть за наявності `fvRsBDToOut` ACI не експортує підмережу BD в L3Out без `scope: public`.'
        },
        {
          id: 'aci388-p2',
          label: 'Перевірити звʼязок `fvRsBDToOut` на `BD-ERP-104`',
          analysis:
            'Підтверджує, що привʼязка `BD -> L3Out` (`fvRsBDToOut`) уже існує в стані `formed`, ізолюючи проблему виключно у `scope` підмережі.'
        },
        {
          id: 'aci388-p3',
          label: 'Перевірити стан BGP-сусідства між `ALPHA-BL-105` та `WAN-RTR-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сесія BGP уже в стані `Established` і передає `10.101.1.0/24`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci388-h1',
          label: 'Підмережа `10.104.1.1/24` у `BD-ERP-104` має `scope: private` замість `public` (`Advertised Externally`), через що `L3OUT-WAN-BGP` не анонсує `10.104.1.0/24` на `WAN-RTR-01`.',
          feedback:
            'Підтверджено: `fvSubnet` на `BD-ERP-104` має `scope: private` при чинному `fvRsBDToOut`, тому `ALPHA-BL-105` не анонсує `10.104.1.0/24` в BGP.'
        },
        {
          id: 'aci388-h2',
          label: 'У `BD-ERP-104` відсутня асоціація `fvRsBDToOut` із `L3OUT-WAN-BGP`.',
          feedback:
            'Спростовано: `moquery -c fvRsBDToOut` показує `rsBDToOut-L3OUT-WAN-BGP` у стані `formed`.'
        },
        {
          id: 'aci388-h3',
          label: 'eBGP-сусід `WAN-RTR-01` (`AS 65500`) неактивний на `ALPHA-BL-105`.',
          feedback:
            'Спростовано: сусід `172.16.254.1` перебуває в `Established` і вже отримує `10.101.1.0/24`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci388-a1',
            label: 'Змінити `scope` підмережі `10.104.1.1/24` у `BD-ERP-104` із `private` на `public` (`Advertised Externally`), щоб `L3OUT-WAN-BGP` експортував `10.104.1.0/24`.',
            feedback:
              'Затверджене детерміноване виправлення: виконує обидві умови експорту в L3Out (`fvRsBDToOut` + `public` scope), не відкриваючи `BD-APP-102` і `BD-DB-103`.'
          },
          {
            id: 'aci388-a2',
            label: 'Виставити `scope: public` також на `BD-APP-102` і `BD-DB-103` та сумувати `10.100.0.0/14` до `WAN-RTR-01`.',
            feedback:
              'Порушує обмеження: відкриває внутрішні підмережі App/DB у корпоративну WAN.'
          },
          {
            id: 'aci388-a3',
            label: 'Перенести `10.104.1.1/24` із `BD-ERP-104` на `EPG-ERP-MFG` зі `scope: private`.',
            feedback:
              'Неефективно: підмережі EPG зі `scope: private` так само не експортуються в L3Out.'
          }
        ],
        preconditions: [
          'Перевірте, чи дозволяє вихідна політика маршрутів `L3OUT-WAN-BGP` префікс `10.104.1.0/24` (якщо увімкнено export route-control).',
          'Переконайтеся, що `EXTEPG-CORP-WAN` має дозволений контракт до `EPG-ERP-MFG` до початку анонсування маршруту.'
        ],
        riskWarning:
          'Анонсування `10.104.1.0/24` на `WAN-RTR-01` негайно спрямує WAN-трафік на `ALPHA-BL-105/106`; переконайтеся, що старий шлюз уже вимкнений.',
        preventionSummary:
          'Поєднуйте перевірку `fvRsBDToOut` із перевіркою `fvSubnet.scope == public` у всіх передміграційних чеклистах для зовнішніх BD.'
      }
    },
    pl: {
      title: 'Użytkownicy korporacyjnej sieci WAN osiągają EPG-WEB, ale nie mają dostępu do nowo zmigrowanej podsieci EPG-ERP-MFG 10.104.1.0/24',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po migracji `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) do `TEN-PRODUCTION` ruch wewnątrz `VRF-PROD` (`EPG-WEB` -> `EPG-ERP-MFG`) działa, a `WAN-RTR-01` odbiera `10.101.1.0/24` z `L3OUT-WAN-BGP`, lecz w tablicy BGP `WAN-RTR-01` brakuje prefiksu `10.104.1.0/24`.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`) <-> `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`, `AS 65100`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `BD-ERP-104` (`10.104.1.1/24`, powiązana z `L3OUT-WAN-BGP`) -> `EPG-ERP-MFG`.',
        initialConstraints:
          'Nie dodawaj tras statycznych na `WAN-RTR-01` i nie eksportuj prywatnych podsieci `10.102.1.0/24` (`BD-APP-102`) ani `10.103.1.0/24` (`BD-DB-103`).'
      },
      stage2Probes: [
        {
          id: 'aci388-p1',
          label: 'Porównaj `scope` w `fvSubnet` między `BD-ERP-104` i `BD-WEB-101` oraz sprawdź `show bgp ipv4 unicast` na `ALPHA-BL-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): podsieć `10.104.1.1/24` w `BD-ERP-104` ma `scope: private` zamiast `public` (`Advertised Externally`). Mimo istnienia `fvRsBDToOut`, ACI nie rozgłasza podsieci BD przez L3Out bez flagi `public`.'
        },
        {
          id: 'aci388-p2',
          label: 'Sprawdź powiązanie `fvRsBDToOut` na `BD-ERP-104`',
          analysis:
            'Potwierdza obecność relacji `BD -> L3Out` (`formed`), zawężając problem wyłącznie do `scope` podsieci.'
        },
        {
          id: 'aci388-p3',
          label: 'Sprawdź stan sąsiedztwa BGP między `ALPHA-BL-105` a `WAN-RTR-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sesja BGP jest w stanie `Established` i już rozgłasza `10.101.1.0/24`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci388-h1',
          label: 'Podsieć `10.104.1.1/24` w `BD-ERP-104` ma `scope: private` zamiast `public` (`Advertised Externally`), co blokuje eksport `10.104.1.0/24` przez `L3OUT-WAN-BGP` do `WAN-RTR-01`.',
          feedback:
            'Potwierdzone: `fvSubnet` w `BD-ERP-104` ma `scope: private` przy aktywnym `fvRsBDToOut`, więc `ALPHA-BL-105` nie ogłasza `10.104.1.0/24` w BGP.'
        },
        {
          id: 'aci388-h2',
          label: 'W `BD-ERP-104` brakuje powiązania `fvRsBDToOut` z `L3OUT-WAN-BGP`.',
          feedback:
            'Obalone: `moquery -c fvRsBDToOut` pokazuje `rsBDToOut-L3OUT-WAN-BGP` w stanie `formed`.'
        },
        {
          id: 'aci388-h3',
          label: 'Sesja eBGP z `WAN-RTR-01` (`AS 65500`) jest rozłączona na `ALPHA-BL-105`.',
          feedback:
            'Obalone: sąsiad `172.16.254.1` jest `Established` i odbiera `10.101.1.0/24`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci388-a1',
            label: 'Zmień `scope` podsieci `10.104.1.1/24` w `BD-ERP-104` z `private` na `public` (`Advertised Externally`), aby `L3OUT-WAN-BGP` rozgłaszał `10.104.1.0/24`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: spełnia oba warunki eksportu do L3Out (`fvRsBDToOut` + `public`), nie wystawiając `BD-APP-102` ani `BD-DB-103`.'
          },
          {
            id: 'aci388-a2',
            label: 'Ustaw `scope: public` także na `BD-APP-102` i `BD-DB-103` i wyślij sumaryzację `10.100.0.0/14` do `WAN-RTR-01`.',
            feedback:
              'Narusza ograniczenie: wystawia wewnętrzne podsieci App/DB do korporacyjnej sieci WAN.'
          },
          {
            id: 'aci388-a3',
            label: 'Przenieś `10.104.1.1/24` z `BD-ERP-104` do `EPG-ERP-MFG` ze `scope: private`.',
            feedback:
              'Nieskuteczne: podsieci EPG o zakresie `private` również nie są ogłaszane w L3Out.'
          }
        ],
        preconditions: [
          'Zweryfikuj, czy polityka eksportu na `L3OUT-WAN-BGP` dopuszcza `10.104.1.0/24` (jeśli włączono własny export route-control).',
          'Potwierdź istnienie wymaganego kontraktu między `EXTEPG-CORP-WAN` a `EPG-ERP-MFG` przed rozgłoszeniem prefiksu.'
        ],
        riskWarning:
          'Rozgłoszenie `10.104.1.0/24` do `WAN-RTR-01` natychmiast skieruje ruch zwrotny WAN na `ALPHA-BL-105/106`; upewnij się, że poprzednia brama została już wyłączona.',
        preventionSummary:
          'Łącz kontrolę `fvRsBDToOut` z weryfikacją `fvSubnet.scope == public` we wszystkich przedmigracyjnych listach kontrolnych dla BD wystawianych na zewnątrz.'
      }
    }
  });

  // 389. Tenant & BD: Hardware Proxy unknown unicast drop on silent host
  addSim({
    id: 'aci-sim-389',
    en: {
      title: 'Passive Disaster-Recovery DB Receiver Never Receives Initial UDP Heartbeat Until It Initiates Outbound Traffic',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'A silent cluster standby database witness (`10.103.1.80/24`, `MAC 0050.5688.8080`) on `ALPHA-LEAF-104` `Eth1/8` in `EPG-DB` (`BD-DB-103`) stops receiving initial UDP replication/heartbeat packets from `10.103.1.25` after a reboot or 15-minute idle window, yet recovers immediately the moment an admin logs into its console and pings outward.',
        reportedTopology:
          'Primary DB (`10.103.1.25`, `ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` (`Eth1/8`) -> Silent Witness (`10.103.1.80`, `EPG-DB`, `BD-DB-103`).',
        initialConstraints:
          'Do not modify the passive listener software to send unsolicited outbound traffic; preserve ACI fabric stability.'
      },
      stage2Probes: [
        {
          id: 'aci389-p1',
          label: 'Inspect `BD-DB-103` `unkMacUcastAct` / `arpFlood` and check `show endpoint` on `ALPHA-LEAF-104` & `ALPHA-SPINE-101` COOP during idle state',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-DB-103"\' | egrep "unkMacUcastAct|arpFlood|epMoveDetectMode"\nALPHA-LEAF-104# show endpoint ip 10.103.1.80\nALPHA-SPINE-101# show coop internal info ip-db | grep 10.103.1.80',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-DB-103"\'\n' +
            'unkMacUcastAct: proxy   arpFlood: no\n' +
            'ALPHA-LEAF-104# show endpoint ip 10.103.1.80\n' +
            '! (empty — aged out after 900s idle)\n' +
            'ALPHA-SPINE-101# show coop internal info ip-db | grep 10.103.1.80\n' +
            '! (empty — not in Spine COOP; Hardware Proxy drops unknown unicast!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-DB-103` uses `unkMacUcastAct: proxy` (`Hardware Proxy`) and `arpFlood: no`. When the silent witness ages out of leaf/COOP tables after 900s (or boots passively after ARP cache was pre-populated/static), the ingress leaf forwards unknown-destination frames to Spine Hardware Proxy, which drops any MAC/IP missing from COOP.'
        },
        {
          id: 'aci389-p2',
          label: 'Check `ALPHA-LEAF-104` `Eth1/8` link status and `EPG-DB` static path binding',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-104# show interface eth1/8 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/8  103  eth  trunk  up  none  25G(D)',
          analysis:
            'Confirms the physical port and `vlan-103` trunk are up; the witness simply stays silent until contacted.'
        },
        {
          id: 'aci389-p3',
          label: 'Check intra-EPG isolation policy (`pcEnfPref`) on `EPG-DB`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-DB"\' | grep pcEnfPref',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'pcEnfPref: unenforced',
          analysis:
            'Low-signal detour (+5 min MTTR): intra-EPG isolation is `unenforced` and traffic works immediately once `10.103.1.80` transmits one packet.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci389-h1',
          label: '`BD-DB-103` is configured with `L2 Unknown Unicast = Hardware Proxy` (`unkMacUcastAct: proxy`) and `arpFlood: no`, so packets sent to the silent standby host after endpoint age-out are sent to Spine COOP and dropped.',
          isCorrect: true,
          feedback:
            'Confirmed: `unkMacUcastAct: proxy` requires the endpoint to be registered in Spine COOP; silent receivers that age out cannot be reached until `Flood` is enabled (or static EP/GARP refresh exists).'
        },
        {
          id: 'aci389-h2',
          label: '`EPG-DB` has intra-EPG isolation (`enforced`) enabled, blocking `10.103.1.25` from reaching `10.103.1.80`.',
          isCorrect: false,
          feedback:
            'Disproved: `pcEnfPref` is `unenforced` and traffic works as soon as `10.103.1.80` emits a packet.'
        },
        {
          id: 'aci389-h3',
          label: '`ALPHA-LEAF-104` `Eth1/8` drops incoming frames due to `BPDU Guard`.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/8` is `up` and learns the endpoint immediately when the witness sends a ping.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci389-a1',
            label: 'Change `BD-DB-103` `L2 Unknown Unicast` from `Hardware Proxy` (`proxy`) to `Flood` (`unkMacUcastAct: flood`) and enable `ARP Flooding` (`arpFlood: yes`) (or configure a static endpoint if port-pinned), preserving full silent-host reachability.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `L2 Unknown Unicast = Flood` + `ARP Flooding = yes` broadcasts ARP and floods unknown unicast within `BD-DB-103`, waking silent standby hosts even after idle age-out.'
          },
          {
            id: 'aci389-a2',
            label: 'Reduce the fabric Endpoint Retention Timer to `60 seconds` globally.',
            isSafe: false,
            feedback:
              'Counterproductive: shortening retention ages out silent hosts even faster (`60s` instead of `900s`), worsening drops under `Hardware Proxy`.'
          },
          {
            id: 'aci389-a3',
            label: 'Disable `COOP` on `ALPHA-SPINE-101/102`.',
            isSafe: false,
            feedback:
              'Impossible/catastrophic: COOP is a core fabric control-plane daemon across all pods and tenants.'
          }
        ],
        preconditions: [
          'Estimate `BD-DB-103` unknown-unicast/ARP flood rate (`<200` DB endpoints) to ensure `Flood` mode does not overload leaf CPU or multicast GIPo bandwidth.',
          'Confirm `limitIpLearnToSubnet` remains enabled to protect against spoofed/rogue flood IPs.'
        ],
        riskWarning:
          'Enabling `Flood` on very large Bridge Domains (>4,000 noisy hosts) increases BUM replication across GIPo; keep `Flood` scoped to BDs hosting silent receivers/clusters (`BD-DB-103`).',
        fixCommands:
          '! Enable Flood mode for L2 Unknown Unicast and ARP Flooding on BD-DB-103:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-DB-103.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"unkMacUcastAct":"flood","arpFlood":"yes"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-DB-103.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"unkMacUcastAct":"proxy","arpFlood":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-DB-103"\' | egrep "unkMacUcastAct|arpFlood"\n' +
          'unkMacUcastAct: flood  arpFlood: yes\n' +
          '! Silent standby witness 10.103.1.80 responds to initial UDP/ARP probes after idle timeout',
        preventionSummary:
          'Mandate `unkMacUcastAct: flood` and `arpFlood: yes` (or static EP pinning where applicable) on all Bridge Domains carrying passive cluster listeners, NLB VIPs, or silent appliances.'
      }
    },
    uk: {
      title: 'Пасивний DR-приймач БД перестає отримувати початкові UDP heartbeat після простою, доки сам не надішле трафік',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Пасивний резервний свідок кластера БД (`10.103.1.80/24`, `MAC 0050.5688.8080`) на `ALPHA-LEAF-104` `Eth1/8` в `EPG-DB` (`BD-DB-103`) перестає отримувати вхідні UDP-пакети реплікації/heartbeat від `10.103.1.25` після перезавантаження або 15-хвилинного простою, але одразу відновлюється після вихідного пінгу з консолі.',
        reportedTopology:
          'Основна БД (`10.103.1.25`, `ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` (`Eth1/8`) -> пасивний свідок (`10.103.1.80`, `EPG-DB`, `BD-DB-103`).',
        initialConstraints:
          'Не змінюйте ПЗ пасивного слухача для примусової генерації вихідного трафіку; збережіть стабільність фабрики ACI.'
      },
      stage2Probes: [
        {
          id: 'aci389-p1',
          label: 'Перевірити `unkMacUcastAct` / `arpFlood` у `BD-DB-103` та таблицю `show endpoint` і COOP на `ALPHA-LEAF-104` і `ALPHA-SPINE-101` під час простою',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `BD-DB-103` налаштовано з `unkMacUcastAct: proxy` (`Hardware Proxy`) і `arpFlood: no`. Після старіння запису за 900с бездіяльності вхідний leaf відправляє невідомий юнікаст на Spine COOP, який відкидає кадри до невідомого мовчазного хоста.'
        },
        {
          id: 'aci389-p2',
          label: 'Перевірити стан порту `ALPHA-LEAF-104` `Eth1/8` та привʼязку `EPG-DB`',
          analysis:
            'Підтверджує справність фізичного порту й транка `vlan-103`; хост просто не передає кадрів першим.'
        },
        {
          id: 'aci389-p3',
          label: 'Перевірити політику ізоляції всередині EPG (`pcEnfPref`) на `EPG-DB`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): ізоляція вимкнена (`unenforced`), і трафік одразу йде, щойно `10.103.1.80` відповідає.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci389-h1',
          label: '`BD-DB-103` використовує `L2 Unknown Unicast = Hardware Proxy` (`unkMacUcastAct: proxy`) і `arpFlood: no`, тому трафік до мовчазного хоста після старіння endpoint відкидається на Spine COOP.',
          feedback:
            'Підтверджено: `Hardware Proxy` вимагає наявності запису в COOP; мовчазні приймачі потребують режиму `Flood` (або статичного EP).'
        },
        {
          id: 'aci389-h2',
          label: 'В `EPG-DB` увімкнена внутрішня ізоляція (`enforced`), що блокує `10.103.1.25` до `10.103.1.80`.',
          feedback:
            'Спростовано: `pcEnfPref` має значення `unenforced`, і звʼязок працює одразу після першого пакета від `10.103.1.80`.'
        },
        {
          id: 'aci389-h3',
          label: '`ALPHA-LEAF-104` `Eth1/8` блокує кадри через `BPDU Guard`.',
          feedback:
            'Спростовано: порт `Eth1/8` активний і миттєво вивчає endpoint після вихідного пінгу.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci389-a1',
            label: 'Перемкнути `L2 Unknown Unicast` на `BD-DB-103` із `Hardware Proxy` (`proxy`) на `Flood` (`unkMacUcastAct: flood`) та увімкнути `ARP Flooding` (`arpFlood: yes`).',
            feedback:
              'Затверджене детерміноване виправлення: дозволяє розсилку ARP та невідомого юнікасту всередині `BD-DB-103`, гарантуючи доставку пакетів мовчазним вузлам.'
          },
          {
            id: 'aci389-a2',
            label: 'Зменшити глобальний таймер Endpoint Retention до `60 секунд`.',
            feedback:
              'Шкідливо: прискорить видалення записів мовчазних хостів із таблиці і погіршить втрати в режимі `Hardware Proxy`.'
          },
          {
            id: 'aci389-a3',
            label: 'Вимкнути демон `COOP` на `ALPHA-SPINE-101/102`.',
            feedback:
              'Неможливо й катастрофічно: COOP є базовим процесом усієї фабрики ACI.'
          }
        ],
        preconditions: [
          'Оцініть обсяг BUM-трафіку в `BD-DB-103` (`<200` хостів), щоб режим `Flood` не перевантажив GIPo або CPU leaf.',
          'Збережіть `limitIpLearnToSubnet` увімкненим для захисту від спуфінгу.'
        ],
        riskWarning:
          'Увімкнення `Flood` на надто великих BD (>4000 активних хостів) збільшує BUM-реплікацію через GIPo; обмежуйте `Flood` тими BD, де працюють пасивні приймачі (`BD-DB-103`).',
        preventionSummary:
          'Закріпіть `unkMacUcastAct: flood` і `arpFlood: yes` у стандартах для всіх BD із пасивними резервними сервісами, кластерними VIP або мовчазними пристроями.'
      }
    },
    pl: {
      title: 'Pasywny odbiornik DR BD nie otrzymuje początkowych pakietów UDP heartbeat po okresie bezczynności, dopóki sam nie wyśle ruchu',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Pasywny węzeł monitorujący klastra baz danych (`10.103.1.80/24`, `MAC 0050.5688.8080`) na `ALPHA-LEAF-104` `Eth1/8` w `EPG-DB` (`BD-DB-103`) przestaje odbierać pakiety UDP replikacji/heartbeat z `10.103.1.25` po restarcie lub 15 minutach ciszy, lecz wraca natychmiast po wysłaniu pingu wychodzącego z konsoli.',
        reportedTopology:
          'Główna BD (`10.103.1.25`, `ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` (`Eth1/8`) -> pasywny węzeł (`10.103.1.80`, `EPG-DB`, `BD-DB-103`).',
        initialConstraints:
          'Nie modyfikuj oprogramowania pasywnego odbiornika, aby wymuszać ruch wychodzący; zachowaj stabilność fabric ACI.'
      },
      stage2Probes: [
        {
          id: 'aci389-p1',
          label: 'Sprawdź `unkMacUcastAct` / `arpFlood` w `BD-DB-103` oraz tablice `show endpoint` i COOP na `ALPHA-LEAF-104` i `ALPHA-SPINE-101` w stanie bezczynności',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-DB-103` ma ustawione `unkMacUcastAct: proxy` (`Hardware Proxy`) oraz `arpFlood: no`. Po wygaśnięciu wpisu po 900s ciszy przełącznik leaf kieruje nieznany unicast do Spine COOP, który odrzuca ruch do nieobecnego cichego hosta.'
        },
        {
          id: 'aci389-p2',
          label: 'Sprawdź stan portu `ALPHA-LEAF-104` `Eth1/8` i powiązanie `EPG-DB`',
          analysis:
            'Potwierdza poprawny stan fizyczny portu i trunka `vlan-103`; host po prostu nie nadaje ramek jako pierwszy.'
        },
        {
          id: 'aci389-p3',
          label: 'Sprawdź politykę izolacji wewnątrz EPG (`pcEnfPref`) na `EPG-DB`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): izolacja jest wyłączona (`unenforced`), a komunikacja działa natychmiast po pierwszym pakiecie z `10.103.1.80`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci389-h1',
          label: '`BD-DB-103` ma ustawione `L2 Unknown Unicast = Hardware Proxy` (`unkMacUcastAct: proxy`) oraz `arpFlood: no`, więc pakiety do cichego hosta po wygaśnięciu endpointu są odrzucane przez Spine COOP.',
          feedback:
            'Potwierdzone: `Hardware Proxy` wymaga wpisu w COOP; ciche odbiorniki potrzebują trybu `Flood` (lub statycznego endpointu).'
        },
        {
          id: 'aci389-h2',
          label: '`EPG-DB` ma włączoną izolację wewnątrz EPG (`enforced`), blokując `10.103.1.25` przed `10.103.1.80`.',
          feedback:
            'Obalone: `pcEnfPref` ma wartość `unenforced`, a ruch przechodzi natychmiast po wysłaniu pakietu z `10.103.1.80`.'
        },
        {
          id: 'aci389-h3',
          label: '`ALPHA-LEAF-104` `Eth1/8` blokuje ruch z powodu `BPDU Guard`.',
          feedback:
            'Obalone: `Eth1/8` jest `up` i natychmiast uczy się endpointu przy pingu wychodzącym.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci389-a1',
            label: 'Zmień `L2 Unknown Unicast` na `BD-DB-103` z `Hardware Proxy` (`proxy`) na `Flood` (`unkMacUcastAct: flood`) i włącz `ARP Flooding` (`arpFlood: yes`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: umożliwia rozsyłanie ARP i nieznanego unicastu w obrębie `BD-DB-103`, dostarczając ruch cichym węzłom po wygaśnięciu wpisu.'
          },
          {
            id: 'aci389-a2',
            label: 'Skróć globalnie licznik Endpoint Retention do `60 sekund`.',
            feedback:
              'Przeciwskuteczne: jeszcze szybciej usunie ciche hosty z tablicy, nasilając straty w trybie `Hardware Proxy`.'
          },
          {
            id: 'aci389-a3',
            label: 'Wyłącz proces `COOP` na `ALPHA-SPINE-101/102`.',
            feedback:
              'Niemożliwe i katastrofalne: COOP jest podstawowym elementem płaszczyzny sterowania całego fabric ACI.'
          }
        ],
        preconditions: [
          'Oszacuj poziom ruchu BUM w `BD-DB-103` (`<200` hostów), aby tryb `Flood` nie obciążył GIPo ani CPU leaf.',
          'Pozostaw włączone `limitIpLearnToSubnet` jako ochronę przed spoofingiem IP.'
        ],
        riskWarning:
          'Włączenie `Flood` w bardzo dużych Bridge Domains (>4000 gadatliwych hostów) zwiększa replikację BUM przez GIPo; stosuj `Flood` celowo dla BD z cichymi odbiornikami (`BD-DB-103`).',
        preventionSummary:
          'Ustandaryzuj `unkMacUcastAct: flood` i `arpFlood: yes` dla wszystkich Bridge Domains obsługujących pasywne klastry DR, VIP-y lub ciche urządzenia.'
      }
    }
  });

  // 390. Tenant & BD: limitIpLearnToSubnet blocking misconfigured / secondary IP
  addSim({
    id: 'aci-sim-390',
    en: {
      title: 'Application Server Primary IP Works Normally Yet Newly Added Secondary Service VIP 10.102.99.50 Drops All Traffic',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'An application cluster node (`10.102.1.30/24`) in `EPG-APP` (`BD-APP-102`) communicates cleanly on its primary IP, but after DevOps added a secondary loopback/alias VIP `10.102.99.50/24` on the same NIC (`vlan-102`), no client in `EPG-WEB` or `BD-APP-102` can reach `10.102.99.50`, and `show endpoint` refuses to show `10.102.99.50`.',
        reportedTopology:
          'App Node (`10.102.1.30` + secondary `10.102.99.50`, `vlan-102`) -> `ALPHA-LEAF-101/102` -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD`.',
        initialConstraints:
          'Do not disable fabric-wide Rogue Endpoint protection; validate whether the secondary IP aligns with BD addressing.'
      },
      stage2Probes: [
        {
          id: 'aci390-p1',
          label: 'Inspect `BD-APP-102` subnets (`fvSubnet`), `limitIpLearnToSubnet` flag, and leaf endpoint/fault logs on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | egrep "name|limitIpLearnToSubnet"\nAPIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-APP-102"\' | egrep "ip|scope"\nALPHA-LEAF-101# show endpoint ip 10.102.99.50\nALPHA-LEAF-101# show system internal epm event-history errors | tail -n 5',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: BD-APP-102  limitIpLearnToSubnet: yes\n' +
            'ip: 10.102.1.1/24  scope: private   [Only 10.102.1.0/24 exists on BD-APP-102!]\n' +
            'ALPHA-LEAF-101# show endpoint ip 10.102.99.50\n' +
            '! (empty)\n' +
            'ALPHA-LEAF-101# show system internal epm event-history errors | tail -n 3\n' +
            'EPM_DROP: IP 10.102.99.50 outside BD-APP-102 configured subnets (limitIpLearnToSubnet=yes)',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-APP-102` has `limitIpLearnToSubnet: yes` (best-practice default) and only defines `10.102.1.1/24`. Because `10.102.99.50` is outside `10.102.1.0/24` (either a mistyped `/24` intended to be `10.102.1.50` or an unprovisioned secondary BD subnet), `EPM` on `ALPHA-LEAF-101` drops IP learning for `10.102.99.50`.'
        },
        {
          id: 'aci390-p2',
          label: 'Check primary IP `10.102.1.30` in `show endpoint` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.102.1.30',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.102.1.30   0050.5688.1030   L   Po12   vlan-102',
          analysis:
            'Confirms `vlan-102` and `Po12` learn the host MAC and primary IP cleanly; only the out-of-subnet IP `10.102.99.50` is rejected.'
        },
        {
          id: 'aci390-p3',
          label: 'Inspect `CON-WEB-TO-APP` filter rules on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c vzBrCP -f \'vz.BrCP.name=="CON-WEB-TO-APP"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: CON-WEB-TO-APP  scope: context',
          analysis:
            'Low-signal detour (+5 min MTTR): contracts operate on EPG pcTags, not individual VIPs, and an unlearned IP cannot be forwarded.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci390-h1',
          label: '`BD-APP-102` enforces `limitIpLearnToSubnet: yes` with only `10.102.1.1/24` configured, so EPM blocks learning the out-of-subnet secondary IP `10.102.99.50`.',
          isCorrect: true,
          feedback:
            'Confirmed: `EPM` logs `IP 10.102.99.50 outside BD-APP-102 configured subnets (limitIpLearnToSubnet=yes)` while `10.102.1.30` learns normally.'
        },
        {
          id: 'aci390-h2',
          label: 'ACI Bridge Domains support only one IP address per MAC address.',
          isCorrect: false,
          feedback:
            'Disproved: ACI supports multiple secondary IPs per MAC inside the same BD as long as they fall within configured BD/EPG subnets.'
        },
        {
          id: 'aci390-h3',
          label: '`EPG-APP` exceeded the leaf hardware endpoint table limit.',
          isCorrect: false,
          feedback:
            'Disproved: `10.102.1.30` is present and `EPM` specifically rejects `10.102.99.50` due to `limitIpLearnToSubnet`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci390-a1',
            label: 'Disable `limitIpLearnToSubnet` (`no`) on `BD-APP-102` and all production BDs.',
            isSafe: false,
            feedback:
              'Dangerous: disabling `limitIpLearnToSubnet` allows rogue/spoofed external IPs (including `0.0.0.0` or `169.254.x.x` or another tenant\'s gateway IP) to be learned as local `/32` endpoints, risking hijacked forwarding.'
          },
          {
            id: 'aci390-a2',
            label: 'Confirm with DevOps whether `10.102.99.50` was a typo (correct to `10.102.1.50/24` inside `BD-APP-102`), OR if `10.102.99.0/24` is an authorized service subnet, add `10.102.99.1/24` as a secondary `fvSubnet` on `BD-APP-102` while keeping `limitIpLearnToSubnet: yes`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: keeps `limitIpLearnToSubnet` security intact while resolving the IP-to-BD subnet mismatch cleanly.'
          },
          {
            id: 'aci390-a3',
            label: 'Add `10.102.99.0/24` to `EXTEPG-CORP-WAN` under `L3OUT-WAN-BGP`.',
            isSafe: false,
            feedback:
              'Wrong plane: `10.102.99.50` is an internal server NIC on `vlan-102`, not an external L3Out route.'
          }
        ],
        preconditions: [
          'Verify IPAM (`10.102.99.0/24` vs `10.102.1.50/24`) to ensure no overlap exists across `VRF-PROD` before adding a secondary BD subnet.',
          'Confirm whether `10.102.99.50` requires only intra-VRF (`private`) or external (`public`) reachability.'
        ],
        riskWarning:
          'Never turn off `limitIpLearnToSubnet` in production to work around unapproved secondary IPs—any misconfigured `169.254.0.0/16` or spoofed IP can poison `/32` host routes.',
        fixCommands:
          '! Option A (if 10.102.99.0/24 is approved secondary subnet on BD-APP-102):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102.json \\\n' +
          '  -d \'{"fvSubnet":{"attributes":{"ip":"10.102.99.1/24","scope":"private"}}}\'\n' +
          '! Option B (if typo): change host secondary IP to unused 10.102.1.50/24',
        rollbackCommands:
          'icurl -s -X DELETE "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102/subnet-[10.102.99.1/24].json"',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.102.99.50\n' +
          ' 10.102.99.50   0050.5688.1030   L   Po12   vlan-102',
        preventionSummary:
          'Require IPAM pre-allocation and BD `fvSubnet` validation in DevOps service-VIP deployment pipelines while enforcing `limitIpLearnToSubnet: yes` on every BD.'
      }
    },
    uk: {
      title: 'Основна IP-адреса сервера застосунків працює нормально, але нова додаткова VIP 10.102.99.50 не пропускає жодного трафіку',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Вузол кластера застосунків (`10.102.1.30/24`) у `EPG-APP` (`BD-APP-102`) стабільно працює за основною адресою, проте після додавання командою DevOps другої адреси/VIP `10.102.99.50/24` на той самий NIC (`vlan-102`) клієнти не досягають `10.102.99.50`, а `show endpoint` не містить цієї адреси.',
        reportedTopology:
          'Вузол App (`10.102.1.30` + вторинна `10.102.99.50`, `vlan-102`) -> `ALPHA-LEAF-101/102` -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD`.',
        initialConstraints:
          'Не вимикайте захист від Rogue Endpoint на всій фабриці; перевірте відповідність адресації правилам BD.'
      },
      stage2Probes: [
        {
          id: 'aci390-p1',
          label: 'Перевірити підмережі `fvSubnet` на `BD-APP-102`, параметр `limitIpLearnToSubnet` і логи EPM на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `BD-APP-102` має `limitIpLearnToSubnet: yes` і містить лише `10.102.1.1/24`. Оскільки `10.102.99.50` виходить за межі `10.102.1.0/24`, процес `EPM` на `ALPHA-LEAF-101` відкидає вивчення цієї IP-адреси.'
        },
        {
          id: 'aci390-p2',
          label: 'Перевірити основну IP-адресу `10.102.1.30` у `show endpoint` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що `vlan-102` і `Po12` коректно вивчають MAC і первинну IP-адресу; блокується лише позамережева `10.102.99.50`.'
        },
        {
          id: 'aci390-p3',
          label: 'Перевірити фільтри контракту `CON-WEB-TO-APP` на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): контракти оперують тегами EPG, а не окремими VIP, і не вивчена IP-адреса не маршрутизується.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci390-h1',
          label: '`BD-APP-102` має `limitIpLearnToSubnet: yes` лише з підмережею `10.102.1.1/24`, тому EPM блокує вивчення позамережевої вторинної адреси `10.102.99.50`.',
          feedback:
            'Підтверджено: журнал `EPM` фіксує відхилення `10.102.99.50` через вихід за межі підмережі BD при `limitIpLearnToSubnet=yes`.'
        },
        {
          id: 'aci390-h2',
          label: 'Bridge Domain в ACI підтримує лише одну IP-адресу на один MAC.',
          feedback:
            'Спростовано: ACI підтримує багато вторинних IP на одному MAC у межах налаштованих підмереж BD/EPG.'
        },
        {
          id: 'aci390-h3',
          label: 'На `EPG-APP` переповнено апаратну таблицю endpoint на leaf.',
          feedback:
            'Спростовано: `10.102.1.30` вивчена успішно, а `EPM` прицільно блокує `10.102.99.50` через `limitIpLearnToSubnet`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci390-a1',
            label: 'Вимкнути `limitIpLearnToSubnet` (`no`) на `BD-APP-102` та всіх продакшн BD.',
            feedback:
              'Небезпечно: вимкнення `limitIpLearnToSubnet` дозволяє вивчення сторонніх/підроблених IP (наприклад, `169.254.x.x` або чужих шлюзів) як локальних `/32` маршрутів.'
          },
          {
            id: 'aci390-a2',
            label: 'Уточнити в DevOps, чи є `10.102.99.50` одруківкою (виправити на `10.102.1.50/24` у `BD-APP-102`), АБО, якщо `10.102.99.0/24` погоджена в IPAM, додати `10.102.99.1/24` як вторинну `fvSubnet` у `BD-APP-102`, зберігши `limitIpLearnToSubnet: yes`.',
            feedback:
              'Затверджене детерміноване виправлення: зберігає захист `limitIpLearnToSubnet` і коректно узгоджує IP із підмережею BD.'
          },
          {
            id: 'aci390-a3',
            label: 'Додати `10.102.99.0/24` до `EXTEPG-CORP-WAN` у `L3OUT-WAN-BGP`.',
            feedback:
              'Неправильна площина: `10.102.99.50` є адресою внутрішнього сервера у `vlan-102`, а не зовнішнім маршрутом L3Out.'
          }
        ],
        preconditions: [
          'Звірте з IPAM (`10.102.99.0/24` проти `10.102.1.50/24`), щоб уникнути перетину в `VRF-PROD` перед додаванням вторинної підмережі.',
          'Уточніть, чи потрібен для `10.102.99.50` лише внутрішній (`private`) або також зовнішній (`public`) доступ.'
        ],
        riskWarning:
          'Ніколи не вимикайте `limitIpLearnToSubnet` у продакшні для обходу неавторизованих IP — випадкові `169.254.0.0/16` або спуфінг отруять `/32` маршрутизацію.',
        preventionSummary:
          'Вимагайте перевірки IPAM та наявності `fvSubnet` на BD у пайплайнах DevOps перед розгортанням сервісних VIP за увімкненого `limitIpLearnToSubnet: yes`.'
      }
    },
    pl: {
      title: 'Główny adres IP serwera aplikacji działa poprawnie, lecz nowo dodany zapasowy adres VIP 10.102.99.50 traci cały ruch',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Węzeł klastra aplikacji (`10.102.1.30/24`) w `EPG-APP` (`BD-APP-102`) komunikuje się bez zarzutu po głównym adresie IP, ale po dodaniu przez DevOps drugiego aliasu VIP `10.102.99.50/24` na tym samym interfejsie NIC (`vlan-102`), klienci nie osiągają `10.102.99.50`, a `show endpoint` nie pokazuje tego IP.',
        reportedTopology:
          'Węzeł App (`10.102.1.30` + zapasowy `10.102.99.50`, `vlan-102`) -> `ALPHA-LEAF-101/102` -> `BD-APP-102` (`10.102.1.1/24`) -> `VRF-PROD`.',
        initialConstraints:
          'Nie wyłączaj globalnej ochrony Rogue Endpoint w fabric; sprawdź zgodność adresacji z konfiguracją BD.'
      },
      stage2Probes: [
        {
          id: 'aci390-p1',
          label: 'Sprawdź podsieci `fvSubnet` na `BD-APP-102`, flagę `limitIpLearnToSubnet` oraz logi EPM na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-APP-102` ma włączone `limitIpLearnToSubnet: yes` i zdefiniowaną tylko podsieć `10.102.1.1/24`. Ponieważ `10.102.99.50` leży poza `10.102.1.0/24`, proces `EPM` na `ALPHA-LEAF-101` blokuje naukę tego IP.'
        },
        {
          id: 'aci390-p2',
          label: 'Sprawdź główny adres `10.102.1.30` w `show endpoint` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że `vlan-102` i `Po12` poprawnie uczą się MAC i głównego IP; odrzucane jest wyłącznie IP `10.102.99.50` spoza podsieci.'
        },
        {
          id: 'aci390-p3',
          label: 'Sprawdź filtry kontraktu `CON-WEB-TO-APP` na `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): kontrakty operują na tagach EPG, a nienauczony adres IP nie może być przekazywany.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci390-h1',
          label: '`BD-APP-102` egzekwuje `limitIpLearnToSubnet: yes` mając skonfigurowaną tylko podsieć `10.102.1.1/24`, więc EPM blokuje naukę wtórnego IP `10.102.99.50` spoza podsieci.',
          feedback:
            'Potwierdzone: dziennik `EPM` raportuje odrzucenie `10.102.99.50` jako spoza podsieci BD przy `limitIpLearnToSubnet=yes`.'
        },
        {
          id: 'aci390-h2',
          label: 'Bridge Domain w ACI obsługuje tylko jeden adres IP na jeden adres MAC.',
          feedback:
            'Obalone: ACI obsługuje wiele wtórnych adresów IP dla jednego MAC, o ile mieszczą się w skonfigurowanych podsieciach BD/EPG.'
        },
        {
          id: 'aci390-h3',
          label: '`EPG-APP` przekroczył limit wpisów w sprzętowej tablicy endpointów przełącznika leaf.',
          feedback:
            'Obalone: `10.102.1.30` jest obecny w tablicy, a `EPM` celowo odrzuca `10.102.99.50` z powodu `limitIpLearnToSubnet`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci390-a1',
            label: 'Wyłącz `limitIpLearnToSubnet` (`no`) na `BD-APP-102` oraz we wszystkich produkcyjnych BD.',
            feedback:
              'Niebezpieczne: wyłączenie `limitIpLearnToSubnet` pozwala na naukę fałszywych lub obcych adresów IP (np. `169.254.x.x` czy cudzych bram) jako lokalnych tras `/32`.'
          },
          {
            id: 'aci390-a2',
            label: 'Zweryfikuj z DevOps, czy `10.102.99.50` to literówka (popraw na `10.102.1.50/24` w `BD-APP-102`), LUB jeśli `10.102.99.0/24` jest zatwierdzoną podsiecią usługową, dodaj `10.102.99.1/24` jako wtórną `fvSubnet` w `BD-APP-102`, utrzymując `limitIpLearnToSubnet: yes`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zachowuje ochronę `limitIpLearnToSubnet` i poprawnie dopasowuje adres VIP do podsieci BD.'
          },
          {
            id: 'aci390-a3',
            label: 'Dodaj `10.102.99.0/24` do `EXTEPG-CORP-WAN` w `L3OUT-WAN-BGP`.',
            feedback:
              'Błędna płaszczyzna: `10.102.99.50` to adres na wewnętrznym serwerze w `vlan-102`, a nie zewnętrzna trasa L3Out.'
          }
        ],
        preconditions: [
          'Zweryfikuj IPAM (`10.102.99.0/24` vs `10.102.1.50/24`), aby wykluczyć kolizję w `VRF-PROD` przed dodaniem drugiej podsieci BD.',
          'Potwierdź, czy `10.102.99.50` wymaga zasięgu wyłącznie wewnątrz VRF (`private`), czy też zewnętrznego (`public`).'
        ],
        riskWarning:
          'Nigdy nie wyłączaj `limitIpLearnToSubnet` na produkcji dla obejścia niezatwierdzonych adresów wtórnych — błędne `169.254.0.0/16` lub spoofing mogą zatruć trasy `/32`.',
        preventionSummary:
          'Wymuś kontrolę IPAM oraz walidację `fvSubnet` w BD w potokach DevOps przed wdrażaniem usługowych VIP przy zachowaniu `limitIpLearnToSubnet: yes`.'
      }
    }
  });

  // 391. Tenant & BD: BD-to-VRF wrong link
  addSim({
    id: 'aci-sim-391',
    en: {
      title: 'Web Tier Reaches Its Gateway 10.101.1.1 Yet Drops 100% of Traffic to App Tier Despite Identical Contract Scope',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Following a tenant refactoring script in `TEN-PRODUCTION`, `EPG-WEB` hosts (`10.101.1.15/24`, `BD-WEB-101`) can ping their gateway `10.101.1.1`, and `EPG-APP` (`10.102.1.21/24`, `BD-APP-102`) can ping `10.102.1.1`, yet all TCP/8443 and ICMP flows between `EPG-WEB` and `EPG-APP` fail even though `CON-WEB-TO-APP` (`scope: context`) is bound between them.',
        reportedTopology:
          '`EPG-WEB` (`BD-WEB-101`, `10.101.1.1/24`) --[`CON-WEB-TO-APP` (`context`)]--> `EPG-APP` (`BD-APP-102`, `10.102.1.1/24`), expected inside `VRF-PROD`.',
        initialConstraints:
          'Do not change `CON-WEB-TO-APP` scope from `context` to `global` as a workaround if `BD-APP-102` belongs strictly in `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci391-p1',
          label: 'Inspect `fvRsCtx` VRF associations for `BD-WEB-101` and `BD-APP-102` and check `show ip route` inside `VRF-PROD` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsCtx -f \'fv.RsCtx.dn*"TEN-PRODUCTION"\' | egrep "dn|tDn|state"\nALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-WEB-101/rsctx   tDn: uni/tn-TEN-PRODUCTION/ctx-VRF-PROD  state: formed\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-APP-102/rsctx   tDn: uni/tn-TEN-DEVELOPMENT/ctx-VRF-DEV  state: formed\n' +
            'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD\n' +
            '10.101.1.0/24, ubest/mbest: 1/0, attached, direct  (vlan1001)\n' +
            '! 10.102.1.0/24 is NOT in TEN-PRODUCTION:VRF-PROD!',
          analysis:
            'High-signal isolation (+2 min MTTR): the refactoring script mistakenly linked `BD-APP-102` `fvRsCtx` to `TEN-DEVELOPMENT/ctx-VRF-DEV` instead of `TEN-PRODUCTION/ctx-VRF-PROD`. Both SVI gateways work independently in separate VRFs, while `CON-WEB-TO-APP` (`scope: context`) never leaks routes or applies across distinct VRFs.'
        },
        {
          id: 'aci391-p2',
          label: 'Check `show zoning-rule` for `VRF-PROD` scope on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show zoning-rule | grep -E "16385|16386"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! No shared VRF zoning-rule programmed between EPG-WEB (VRF-PROD) and EPG-APP (VRF-DEV)',
          analysis:
            'Corroborates that `EPG-WEB` and `EPG-APP` sit in different VRF scopes, preventing `context`-scoped contract programming.'
        },
        {
          id: 'aci391-p3',
          label: 'Verify `BD-APP-102` `unicastRoute` and `EPG-APP` static bindings',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | grep unicastRoute',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'unicastRoute: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): `BD-APP-102` already routes normally inside the wrong VRF (`VRF-DEV`), evidenced by `10.102.1.1` responding.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci391-h1',
          label: '`BD-APP-102` `fvRsCtx` points to `TEN-DEVELOPMENT/ctx-VRF-DEV` instead of `TEN-PRODUCTION/ctx-VRF-PROD`, placing `10.102.1.0/24` in an isolated VRF outside `CON-WEB-TO-APP` (`context`).',
          isCorrect: true,
          feedback:
            'Confirmed: `fvRsCtx` on `BD-APP-102` shows `tDn: uni/tn-TEN-DEVELOPMENT/ctx-VRF-DEV` and `10.102.1.0/24` is absent from `VRF-PROD`.'
        },
        {
          id: 'aci391-h2',
          label: '`BD-APP-102` has `unicastRoute: no`, so `10.102.1.1` is unreachable.',
          isCorrect: false,
          feedback:
            'Disproved: `unicastRoute` is `yes` and `EPG-APP` hosts already ping `10.102.1.1`.'
        },
        {
          id: 'aci391-h3',
          label: 'Contract `CON-WEB-TO-APP` is missing `TCP/8443` in its filter.',
          isCorrect: false,
          feedback:
            'Disproved: `10.102.1.0/24` is not even present in `VRF-PROD`\'s routing table.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci391-a1',
            label: 'Change `CON-WEB-TO-APP` scope to `global` and set `BD-APP-102` subnet to `shared`.',
            isSafe: false,
            feedback:
              'Violates constraint and architecture: leaves production `BD-APP-102` sitting inside `TEN-DEVELOPMENT:VRF-DEV` (`10.102.1.0/24` routed by `VRF-DEV` instead of `VRF-PROD`).'
          },
          {
            id: 'aci391-a2',
            label: 'Update `BD-APP-102` `fvRsCtx` relation (`tDn`) from `TEN-DEVELOPMENT/ctx-VRF-DEV` back to `TEN-PRODUCTION/ctx-VRF-PROD`, and confirm `10.102.1.0/24` is installed in `VRF-PROD` and `zoning-rule` entries deploy cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores `BD-APP-102` into `VRF-PROD` so `CON-WEB-TO-APP` (`context`), `CON-APP-TO-DB`, and `VRF-PROD` routing align properly.'
          },
          {
            id: 'aci391-a3',
            label: 'Move `BD-WEB-101` into `TEN-DEVELOPMENT/ctx-VRF-DEV` to match `BD-APP-102`.',
            isSafe: false,
            feedback:
              'Catastrophic: pulls production `EPG-WEB` out of `VRF-PROD`, breaking `L3OUT-WAN-BGP` and production isolation.'
          }
        ],
        preconditions: [
          'Confirm `10.102.1.0/24` does not collide with any existing subnet inside `TEN-PRODUCTION:VRF-PROD`.',
          'Schedule the `fvRsCtx` switch in a short change window, as moving a BD between VRFs triggers a ~1–3s SVI/endpoint re-program on leaves hosting `EPG-APP`.'
        ],
        riskWarning:
          'Changing `fvRsCtx` on a live Bridge Domain briefly flushes and re-learns local endpoints in the new VRF (`VRF-PROD`), dropping `EPG-APP` flows for ~1–3 seconds during convergence.',
        fixCommands:
          '! Re-point BD-APP-102 fvRsCtx to TEN-PRODUCTION/VRF-PROD:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102/rsctx.json \\\n' +
          '  -d \'{"fvRsCtx":{"attributes":{"tnFvCtxName":"VRF-PROD"}}}\'',
        rollbackCommands:
          '! Restore previous link only if VRF-PROD subnet collision is discovered:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102/rsctx.json \\\n' +
          '  -d \'{"fvRsCtx":{"attributes":{"tDn":"uni/tn-TEN-DEVELOPMENT/ctx-VRF-DEV"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD\n' +
          '10.101.1.0/24, ubest/mbest: 1/0, attached, direct  (vlan1001)\n' +
          '10.102.1.0/24, ubest/mbest: 1/0, attached, direct  (vlan1002)\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 8443\n' +
          'Rule ID: 4101  SrcEPG: 16385  DstEPG: 16386  Filter: 8443  OperSt: enabled',
        preventionSummary:
          'Restrict cross-tenant VRF export from `common`/`TEN-DEVELOPMENT` and enforce CI assertions verifying every `TEN-PRODUCTION` BD `fvRsCtx` targets `ctx-VRF-PROD`.'
      }
    },
    uk: {
      title: 'Рівень Web досягає свого шлюзу 10.101.1.1, але втрачає 100% трафіку до рівня App попри наявний контракт',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після запуску скрипта рефакторингу тенанта в `TEN-PRODUCTION` хости `EPG-WEB` (`10.101.1.15/24`, `BD-WEB-101`) пінгують свій шлюз `10.101.1.1`, а `EPG-APP` (`10.102.1.21/24`, `BD-APP-102`) пінгують `10.102.1.1`, проте весь трафік TCP/8443 та ICMP між `EPG-WEB` і `EPG-APP` падає попри привʼязаний `CON-WEB-TO-APP` (`scope: context`).',
        reportedTopology:
          '`EPG-WEB` (`BD-WEB-101`, `10.101.1.1/24`) --[`CON-WEB-TO-APP` (`context`)]--> `EPG-APP` (`BD-APP-102`, `10.102.1.1/24`), очікувано у `VRF-PROD`.',
        initialConstraints:
          'Не змінюйте `scope` контракту `CON-WEB-TO-APP` із `context` на `global` як обхідний шлях, якщо `BD-APP-102` має належати саме до `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci391-p1',
          label: 'Перевірити асоціації VRF `fvRsCtx` для `BD-WEB-101` та `BD-APP-102` і таблицю `show ip route` у `VRF-PROD` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): скрипт помилково привʼязав `BD-APP-102` `fvRsCtx` до `TEN-DEVELOPMENT/ctx-VRF-DEV` замість `TEN-PRODUCTION/ctx-VRF-PROD`. Обидва SVI працюють у різних VRF, а контракт зі `scope: context` не діє між різними VRF.'
        },
        {
          id: 'aci391-p2',
          label: 'Перевірити `show zoning-rule` для scope `VRF-PROD` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що `EPG-WEB` та `EPG-APP` перебувають у різних VRF і не мають спільного правила `zoning-rule`.'
        },
        {
          id: 'aci391-p3',
          label: 'Перевірити параметр `unicastRoute` на `BD-APP-102` і статичні привʼязки `EPG-APP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `BD-APP-102` вже маршрутизується всередині помилкового `VRF-DEV`, що підтверджується відповідями `10.102.1.1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci391-h1',
          label: '`fvRsCtx` у `BD-APP-102` вказує на `TEN-DEVELOPMENT/ctx-VRF-DEV` замість `TEN-PRODUCTION/ctx-VRF-PROD`, ізолюючи `10.102.1.0/24` в іншому VRF поза дією `CON-WEB-TO-APP` (`context`).',
          feedback:
            'Підтверджено: `fvRsCtx` на `BD-APP-102` має `tDn: uni/tn-TEN-DEVELOPMENT/ctx-VRF-DEV`, а `10.102.1.0/24` відсутній у `VRF-PROD`.'
        },
        {
          id: 'aci391-h2',
          label: 'На `BD-APP-102` вимкнено `unicastRoute`, тому `10.102.1.1` недоступний.',
          feedback:
            'Спростовано: `unicastRoute` увімкнено (`yes`), і хости `EPG-APP` пінгують `10.102.1.1`.'
        },
        {
          id: 'aci391-h3',
          label: 'У фільтрі контракту `CON-WEB-TO-APP` відсутній порт `TCP/8443`.',
          feedback:
            'Спростовано: підмережа `10.102.1.0/24` навіть не присутня в таблиці маршрутизації `VRF-PROD`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci391-a1',
            label: 'Змінити `scope` у `CON-WEB-TO-APP` на `global` і поставити `shared` на підмережі `BD-APP-102`.',
            feedback:
              'Порушує обмеження та архітектуру: залишає продакшн-домен `BD-APP-102` у тенанті розробки `TEN-DEVELOPMENT:VRF-DEV`.'
          },
          {
            id: 'aci391-a2',
            label: 'Перепривʼязати `fvRsCtx` на `BD-APP-102` із `TEN-DEVELOPMENT/ctx-VRF-DEV` назад на `TEN-PRODUCTION/ctx-VRF-PROD` та переконатися в появі `10.102.1.0/24` у `VRF-PROD` і правил `zoning-rule`.',
            feedback:
              'Затверджене детерміноване виправлення: повертає `BD-APP-102` у `VRF-PROD`, відновлюючи дію `CON-WEB-TO-APP` (`context`), `CON-APP-TO-DB` і маршрутизацію.'
          },
          {
            id: 'aci391-a3',
            label: 'Перенести `BD-WEB-101` у `TEN-DEVELOPMENT/ctx-VRF-DEV` до `BD-APP-102`.',
            feedback:
              'Катастрофічно: виводить продакшн `EPG-WEB` із `VRF-PROD`, руйнуючи роботу `L3OUT-WAN-BGP`.'
          }
        ],
        preconditions: [
          'Переконайтеся у відсутності перетину `10.102.1.0/24` з іншими підмережами в `TEN-PRODUCTION:VRF-PROD`.',
          'Заплануйте коротке вікно, оскільки зміна `fvRsCtx` викликає ~1–3 с перепрограмування SVI та endpoint на leaf-комутаторах.'
        ],
        riskWarning:
          'Зміна `fvRsCtx` на активному Bridge Domain короткочасно очищує та перенавчає локальні endpoint у новому VRF (`VRF-PROD`), перериваючи потоки `EPG-APP` на ~1–3 секунди.',
        preventionSummary:
          'Додайте до CI-валідації перевірку, що кожен BD у `TEN-PRODUCTION` має `fvRsCtx` виключно на `ctx-VRF-PROD`.'
      }
    },
    pl: {
      title: 'Warstwa Web osiąga swoją bramę 10.101.1.1, lecz traci 100% ruchu do warstwy App mimo poprawnego zakresu kontraktu',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po uruchomieniu skryptu refaktoryzacji w `TEN-PRODUCTION` hosty `EPG-WEB` (`10.101.1.15/24`, `BD-WEB-101`) pingują bramę `10.101.1.1`, a `EPG-APP` (`10.102.1.21/24`, `BD-APP-102`) pingują `10.102.1.1`, jednak cały ruch TCP/8443 i ICMP między `EPG-WEB` a `EPG-APP` ginie mimo przypisanego kontraktu `CON-WEB-TO-APP` (`scope: context`).',
        reportedTopology:
          '`EPG-WEB` (`BD-WEB-101`, `10.101.1.1/24`) --[`CON-WEB-TO-APP` (`context`)]--> `EPG-APP` (`BD-APP-102`, `10.102.1.1/24`), oczekiwane w `VRF-PROD`.',
        initialConstraints:
          'Nie zmieniaj zakresu `CON-WEB-TO-APP` z `context` na `global` jako obejścia, jeśli `BD-APP-102` ma znajdować się w `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci391-p1',
          label: 'Sprawdź powiązania VRF `fvRsCtx` dla `BD-WEB-101` i `BD-APP-102` oraz `show ip route` w `VRF-PROD` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): skrypt omyłkowo powiązał `BD-APP-102` `fvRsCtx` z `TEN-DEVELOPMENT/ctx-VRF-DEV` zamiast `TEN-PRODUCTION/ctx-VRF-PROD`. Oba SVI działają w osobnych VRF, a kontrakt `scope: context` nie działa między różnymi VRF.'
        },
        {
          id: 'aci391-p2',
          label: 'Sprawdź `show zoning-rule` dla zakresu `VRF-PROD` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że `EPG-WEB` i `EPG-APP` znajdują się w różnych VRF i nie mają wspólnej reguły `zoning-rule`.'
        },
        {
          id: 'aci391-p3',
          label: 'Sprawdź `unicastRoute` na `BD-APP-102` i statyczne powiązania `EPG-APP`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `BD-APP-102` routuje już poprawnie wewnątrz błędnego `VRF-DEV`, czego dowodzi odpowiedź `10.102.1.1`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci391-h1',
          label: '`fvRsCtx` w `BD-APP-102` wskazuje na `TEN-DEVELOPMENT/ctx-VRF-DEV` zamiast `TEN-PRODUCTION/ctx-VRF-PROD`, umieszczając `10.102.1.0/24` w izolowanym VRF poza zakresem `CON-WEB-TO-APP` (`context`).',
          feedback:
            'Potwierdzone: `fvRsCtx` na `BD-APP-102` wskazuje `tDn: uni/tn-TEN-DEVELOPMENT/ctx-VRF-DEV`, a `10.102.1.0/24` nie występuje w `VRF-PROD`.'
        },
        {
          id: 'aci391-h2',
          label: '`BD-APP-102` ma wyłączony `unicastRoute`, więc `10.102.1.1` jest nieosiągalny.',
          feedback:
            'Obalone: `unicastRoute` jest `yes`, a hosty `EPG-APP` pingują `10.102.1.1`.'
        },
        {
          id: 'aci391-h3',
          label: 'Kontrakt `CON-WEB-TO-APP` nie ma portu `TCP/8443` w swoim filtrze.',
          feedback:
            'Obalone: podsieć `10.102.1.0/24` nie znajduje się nawet w tablicy routingu `VRF-PROD`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci391-a1',
            label: 'Zmień zakres `CON-WEB-TO-APP` na `global` i ustaw podsieć `BD-APP-102` jako `shared`.',
            feedback:
              'Narusza ograniczenie i architekturę: pozostawia produkcyjną domenę `BD-APP-102` wewnątrz `TEN-DEVELOPMENT:VRF-DEV`.'
          },
          {
            id: 'aci391-a2',
            label: 'Przepnij `fvRsCtx` na `BD-APP-102` z `TEN-DEVELOPMENT/ctx-VRF-DEV` z powrotem do `TEN-PRODUCTION/ctx-VRF-PROD` i potwierdź obecność `10.102.1.0/24` w `VRF-PROD` oraz reguł `zoning-rule`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca `BD-APP-102` do `VRF-PROD`, naprawiając działanie `CON-WEB-TO-APP` (`context`), `CON-APP-TO-DB` i routingu.'
          },
          {
            id: 'aci391-a3',
            label: 'Przenieś `BD-WEB-101` do `TEN-DEVELOPMENT/ctx-VRF-DEV`, aby dopasować go do `BD-APP-102`.',
            feedback:
              'Katastrofalne: wyciąga produkcyjne `EPG-WEB` z `VRF-PROD`, przerywając `L3OUT-WAN-BGP` i izolację środowisk.'
          }
        ],
        preconditions: [
          'Potwierdź brak konfliktu `10.102.1.0/24` z innymi podsieciami w `TEN-PRODUCTION:VRF-PROD`.',
          'Zaplanuj krótkie okno serwisowe, gdyż zmiana `fvRsCtx` wywołuje ~1–3 s przeprogramowanie SVI oraz endpointów na przełącznikach leaf.'
        ],
        riskWarning:
          'Zmiana `fvRsCtx` na aktywnym Bridge Domain chwilowo czyści i ponownie uczy lokalne endpointy w nowym VRF (`VRF-PROD`), powodując ~1–3-sekundową przerwę dla `EPG-APP`.',
        preventionSummary:
          'Dodaj do automatycznej walidacji CI regułę sprawdzającą, że każdy BD w `TEN-PRODUCTION` wiąże `fvRsCtx` wyłącznie z `ctx-VRF-PROD`.'
      }
    }
  });

  // 392. Contract: Swapped provider/consumer roles between App and DB EPGs
  addSim({
    id: 'aci-sim-392',
    en: {
      title: 'EPG-APP Cannot Connect to PostgreSQL on EPG-DB Port 5432 Even Though CON-APP-TO-DB Appears Attached to Both EPGs',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After onboarding `EPG-APP` (`10.102.1.21/24`) and `EPG-DB` (`10.103.1.25/24`) into `TEN-PRODUCTION`, both hosts ping their respective `VRF-PROD` gateways (`10.102.1.1` and `10.103.1.1`), and APIC GUI topology view shows `CON-APP-TO-DB` linked between `EPG-APP` and `EPG-DB`, yet `TCP/5432` SYN packets from `EPG-APP` time out with zero response.',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21`, `BD-APP-102`) <--[`CON-APP-TO-DB` (`TCP/5432`)]--> `EPG-DB` (`10.103.1.25`, `BD-DB-103`) inside `VRF-PROD` (`Enforced`).',
        initialConstraints:
          'Do not switch `VRF-PROD` to `Unenforced` or attach `vzAny` allow-all contracts.'
      },
      stage2Probes: [
        {
          id: 'aci392-p1',
          label: 'Inspect `fvRsCons` / `fvRsProv` on `EPG-APP` and `EPG-DB`, plus `show zoning-rule` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsCons -f \'fv.RsCons.tnVzBrCPName=="CON-APP-TO-DB"\' | egrep "dn|state"\nAPIC-ALPHA-01# moquery -c fvRsProv -f \'fv.RsProv.tnVzBrCPName=="CON-APP-TO-DB"\' | egrep "dn|state"\nALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16386|16387"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! moquery fvRsCons (Consumers of CON-APP-TO-DB):\n' +
            'dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/rscons-CON-APP-TO-DB   state: formed\n' +
            '! moquery fvRsProv (Providers of CON-APP-TO-DB):\n' +
            'dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP/rsprov-CON-APP-TO-DB   state: formed\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16386|16387"\n' +
            'Rule 4110: SrcEPG 16387 (EPG-DB) -> DstEPG 16386 (EPG-APP)  Filter: dst_port 5432  [Consumer->Provider]\n' +
            'Rule 4111: SrcEPG 16386 (EPG-APP) -> DstEPG 16387 (EPG-DB)  Filter: src_port 5432  [Reverse only!]',
          analysis:
            'High-signal isolation (+2 min MTTR): provider and consumer roles on `CON-APP-TO-DB` were swapped! `EPG-DB` (`pcTag 16387`) was assigned as Consumer and `EPG-APP` (`pcTag 16386`) as Provider. As a result, leaf TCAM permits `TCP/5432` destination traffic only from `EPG-DB` -> `EPG-APP`, dropping `EPG-APP` -> `EPG-DB` (`dst_port 5432`) via `security-group-deny`.'
        },
        {
          id: 'aci392-p2',
          label: 'Run `show logging ip access-list internal packet-log` / policy drop counters on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show policy-drop-stats | grep -E "16386|16387"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SrcEPG: 16386 (EPG-APP)  DstEPG: 16387 (EPG-DB)  DropReason: SECURITY_GROUP_DENY  Pkts: 1420',
          analysis:
            'Confirms leaf policy TCAM is actively dropping `EPG-APP` -> `EPG-DB` packets (`SECURITY_GROUP_DENY`).'
        },
        {
          id: 'aci392-p3',
          label: 'Verify `BD-DB-103` `unicastRoute` and `EPG-DB` endpoint `10.103.1.25`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.103.1.25',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.103.1.25   0050.5688.1025   L   Po12   vlan-103',
          analysis:
            'Low-signal detour (+5 min MTTR): endpoint learning for `10.103.1.25` is completely healthy.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci392-h1',
          label: 'Provider and consumer roles on `CON-APP-TO-DB` are inverted (`EPG-APP` is `fvRsProv` and `EPG-DB` is `fvRsCons`), so TCAM only permits `dst_port 5432` from `EPG-DB` to `EPG-APP`.',
          isCorrect: true,
          feedback:
            'Confirmed: `moquery` shows `EPG-DB` in `fvRsCons` and `EPG-APP` in `fvRsProv`, inverting the `zoning-rule` direction.'
        },
        {
          id: 'aci392-h2',
          label: '`CON-APP-TO-DB` is missing `TCP/5432` in its subject filter.',
          isCorrect: false,
          feedback:
            'Disproved: `Rule 4110` already programs `dst_port 5432`, just in the reversed `EPG-DB -> EPG-APP` direction.'
        },
        {
          id: 'aci392-h3',
          label: '`BD-APP-102` and `BD-DB-103` sit in separate VRFs.',
          isCorrect: false,
          feedback:
            'Disproved: both `zoning-rule` entries exist in the same `VRF-PROD` scope `2818049`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci392-a1',
            label: 'Swap the contract attachments so `EPG-DB` is `Provided Contract` (`fvRsProv` -> `CON-APP-TO-DB`) and `EPG-APP` is `Consumed Contract` (`fvRsCons` -> `CON-APP-TO-DB`), removing the inverted attachments.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `EPG-APP` (`Consumer`) -> `EPG-DB` (`Provider`), immediately programming `SrcEPG 16386 -> DstEPG 16387 dst_port 5432` and `src_port 5432` return.'
          },
          {
            id: 'aci392-a2',
            label: 'Add `unspecified` (`any`) filter to `CON-APP-TO-DB` while leaving `EPG-APP` as Provider.',
            isSafe: false,
            feedback:
              'Violates least privilege: exposes all ports between `EPG-APP` and `EPG-DB` instead of fixing the inverted contract role.'
          },
          {
            id: 'aci392-a3',
            label: 'Disable policy enforcement on `VRF-PROD` (`Unenforced`).',
            isSafe: false,
            feedback:
              'Violates constraint and destroys all East-West microsegmentation inside `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Confirm no legacy monitoring node on `EPG-DB` legitimately consumes `CON-APP-TO-DB` from `EPG-APP` before removing `EPG-DB` `fvRsCons`.',
          'Add the corrected attachments (`EPG-DB` `fvRsProv`, `EPG-APP` `fvRsCons`) before or atomically with removing the inverted ones to avoid stale hits.'
        ],
        riskWarning:
          'Removing `fvRsProv`/`fvRsCons` before adding the corrected roles creates a brief moment with zero rule; submit both changes in a single atomic transaction or add first.',
        fixCommands:
          '! Atomic tenant policy update via APIC REST API (swap roles cleanly):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB.json \\\n' +
          '  -d \'{"fvRsProv":{"attributes":{"tnVzBrCPName":"CON-APP-TO-DB"}}}\'\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP.json \\\n' +
          '  -d \'{"fvRsCons":{"attributes":{"tnVzBrCPName":"CON-APP-TO-DB"}}}\'\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/rscons-CON-APP-TO-DB.json\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP/rsprov-CON-APP-TO-DB.json',
        rollbackCommands:
          '! Restore prior roles only if unexpected reverse consumer dependency existed\n' +
          '! (Prefer adding a separate dedicated contract for any reverse flow)',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16386|16387"\n' +
          'Rule 4112: SrcEPG 16386 (EPG-APP) -> DstEPG 16387 (EPG-DB)  Filter: dst_port 5432  OperSt: enabled\n' +
          'Rule 4113: SrcEPG 16387 (EPG-DB)  -> DstEPG 16386 (EPG-APP) Filter: src_port 5432  OperSt: enabled',
        preventionSummary:
          'Name contracts `<CON-SRC-TO-DST>` and enforce CI policy linting confirming `DST` EPG is `Provider` and `SRC` EPG is `Consumer`.'
      }
    },
    uk: {
      title: 'EPG-APP не може підключитися до PostgreSQL в EPG-DB на порт 5432, хоча CON-APP-TO-DB привʼязаний до обох EPG',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після додавання `EPG-APP` (`10.102.1.21/24`) та `EPG-DB` (`10.103.1.25/24`) до `TEN-PRODUCTION` обидва хости пінгують свої шлюзи у `VRF-PROD` (`10.102.1.1` і `10.103.1.1`), а GUI APIC показує звʼязок `CON-APP-TO-DB` між `EPG-APP` та `EPG-DB`, проте TCP/5432 SYN-пакети з `EPG-APP` падають без відповіді.',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21`, `BD-APP-102`) <--[`CON-APP-TO-DB` (`TCP/5432`)]--> `EPG-DB` (`10.103.1.25`, `BD-DB-103`) у `VRF-PROD` (`Enforced`).',
        initialConstraints:
          'Не перемикайте `VRF-PROD` у режим `Unenforced` і не додавайте загальних allow-all контрактів на `vzAny`.'
      },
      stage2Probes: [
        {
          id: 'aci392-p1',
          label: 'Перевірити `fvRsCons` / `fvRsProv` на `EPG-APP` та `EPG-DB`, а також `show zoning-rule` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): ролі провайдера і споживача у `CON-APP-TO-DB` переплутані місцями! `EPG-DB` (`pcTag 16387`) призначений як Consumer, а `EPG-APP` (`pcTag 16386`) — як Provider, тому TCAM дозволяє `dst_port 5432` лише у зворотному напрямку `EPG-DB -> EPG-APP`.'
        },
        {
          id: 'aci392-p2',
          label: 'Перевірити лічильники відкидання політики (`show policy-drop-stats`) на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що TCAM leaf активно відкидає пакети `EPG-APP -> EPG-DB` із причиною `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci392-p3',
          label: 'Перевірити шлюз `BD-DB-103` та вивчення endpoint `10.103.1.25`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): навчання endpoint для `10.103.1.25` працює бездоганно.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci392-h1',
          label: 'Ролі Provider і Consumer у `CON-APP-TO-DB` інвертовані (`EPG-APP` має `fvRsProv`, а `EPG-DB` має `fvRsCons`), тому TCAM дозволяє `dst_port 5432` лише від `EPG-DB` до `EPG-APP`.',
          feedback:
            'Підтверджено: `moquery` показує `EPG-DB` у `fvRsCons` та `EPG-APP` у `fvRsProv`, що розвертає напрямок `zoning-rule`.'
        },
        {
          id: 'aci392-h2',
          label: 'У фільтрі `CON-APP-TO-DB` відсутній порт `TCP/5432`.',
          feedback:
            'Спростовано: `Rule 4110` уже програмує `dst_port 5432`, але в зворотному напрямку.'
        },
        {
          id: 'aci392-h3',
          label: '`BD-APP-102` і `BD-DB-103` перебувають у різних VRF.',
          feedback:
            'Спростовано: обидва правила `zoning-rule` належать до спільного scope `VRF-PROD` `2818049`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci392-a1',
            label: 'Поміняти ролі так, щоб `EPG-DB` став `Provided Contract` (`fvRsProv`), а `EPG-APP` — `Consumed Contract` (`fvRsCons`) для `CON-APP-TO-DB`, і видалити інвертовані привʼязки.',
            feedback:
              'Затверджене детерміноване виправлення: вирівнює `EPG-APP` (`Consumer`) -> `EPG-DB` (`Provider`), негайно програмуючи `dst_port 5432` та зворотне `src_port 5432`.'
          },
          {
            id: 'aci392-a2',
            label: 'Додати фільтр `unspecified` (`any`) до `CON-APP-TO-DB`, залишивши `EPG-APP` провайдером.',
            feedback:
              'Порушує принцип найменших привілеїв і відкриває всі порти замість виправлення переплутаної ролі.'
          },
          {
            id: 'aci392-a3',
            label: 'Перевести `VRF-PROD` у режим `Unenforced`.',
            feedback:
              'Порушує обмеження та знищує всю мікросегментацію всередині `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Перевірте, що жоден моніторинг на `EPG-DB` не потребував споживання сервісу від `EPG-APP` перед видаленням `fvRsCons`.',
          'Додайте правильні привʼязки (`EPG-DB` `fvRsProv`, `EPG-APP` `fvRsCons`) атомарно або до видалення старих.'
        ],
        riskWarning:
          'Видалення старих ролей до додавання нових створить коротке вікно без жодного правила; спочатку додайте коректні привʼязки, а потім видаліть помилкові.',
        preventionSummary:
          'Дотримуйтеся схеми іменування `<CON-SRC-TO-DST>` і перевіряйте в CI-лінтері, що `DST` EPG завжди є `Provider`, а `SRC` EPG — `Consumer`.'
      }
    },
    pl: {
      title: 'EPG-APP nie może połączyć się z PostgreSQL w EPG-DB na porcie 5432, mimo że CON-APP-TO-DB jest przypisany do obu EPG',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po dodaniu `EPG-APP` (`10.102.1.21/24`) i `EPG-DB` (`10.103.1.25/24`) do `TEN-PRODUCTION` oba hosty pingują swoje bramy w `VRF-PROD` (`10.102.1.1` i `10.103.1.1`), a widok topologii w APIC pokazuje kontrakt `CON-APP-TO-DB` między `EPG-APP` a `EPG-DB`, jednak pakiety TCP/5432 SYN z `EPG-APP` wygasają bez odpowiedzi.',
        reportedTopology:
          '`EPG-APP` (`10.102.1.21`, `BD-APP-102`) <--[`CON-APP-TO-DB` (`TCP/5432`)]--> `EPG-DB` (`10.103.1.25`, `BD-DB-103`) w `VRF-PROD` (`Enforced`).',
        initialConstraints:
          'Nie przełączaj `VRF-PROD` w tryb `Unenforced` ani nie podpinaj kontraktów allow-all do `vzAny`.'
      },
      stage2Probes: [
        {
          id: 'aci392-p1',
          label: 'Sprawdź `fvRsCons` / `fvRsProv` na `EPG-APP` i `EPG-DB` oraz `show zoning-rule` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): zamieniono role dostawcy i konsumenta dla `CON-APP-TO-DB`! `EPG-DB` (`pcTag 16387`) ustawiono jako Consumer, a `EPG-APP` (`pcTag 16386`) jako Provider, więc TCAM wpuszcza `dst_port 5432` wyłącznie od `EPG-DB` do `EPG-APP`.'
        },
        {
          id: 'aci392-p2',
          label: 'Sprawdź liczniki odrzuceń polityk (`show policy-drop-stats`) na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że pamięć TCAM przełącznika leaf odrzuca ruch `EPG-APP -> EPG-DB` z kodem `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci392-p3',
          label: 'Zweryfikuj bramę `BD-DB-103` i wpis endpointu `10.103.1.25`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): nauka endpointu `10.103.1.25` działa poprawnie.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci392-h1',
          label: 'Role Provider i Consumer w `CON-APP-TO-DB` są odwrócone (`EPG-APP` ma `fvRsProv`, a `EPG-DB` ma `fvRsCons`), więc TCAM zezwala na `dst_port 5432` tylko w kierunku `EPG-DB -> EPG-APP`.',
          feedback:
            'Potwierdzone: `moquery` wykazuje `EPG-DB` jako `fvRsCons` i `EPG-APP` jako `fvRsProv`, odwracając kierunek `zoning-rule`.'
        },
        {
          id: 'aci392-h2',
          label: 'Kontrakt `CON-APP-TO-DB` nie zawiera portu `TCP/5432` w swoim filtrze.',
          feedback:
            'Obalone: `Rule 4110` zawiera już `dst_port 5432`, lecz w odwrotnym kierunku.'
        },
        {
          id: 'aci392-h3',
          label: '`BD-APP-102` i `BD-DB-103` znajdują się w osobnych VRF.',
          feedback:
            'Obalone: oba wpisy `zoning-rule` występują we wspólnym zakresie `VRF-PROD` `2818049`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci392-a1',
            label: 'Zamień role tak, aby `EPG-DB` był `Provided Contract` (`fvRsProv`), a `EPG-APP` był `Consumed Contract` (`fvRsCons`) dla `CON-APP-TO-DB`, oraz usuń odwrócone powiązania.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: ustawia właściwy kierunek `EPG-APP` (`Consumer`) -> `EPG-DB` (`Provider`), programując `dst_port 5432` oraz regułę powrotną `src_port 5432`.'
          },
          {
            id: 'aci392-a2',
            label: 'Dodaj filtr `unspecified` (`any`) do `CON-APP-TO-DB`, pozostawiając `EPG-APP` jako Provider.',
            feedback:
              'Narusza zasadę najmniejszych uprawnień i otwiera wszystkie porty zamiast naprawić odwrócone role.'
          },
          {
            id: 'aci392-a3',
            label: 'Przełącz `VRF-PROD` w tryb `Unenforced`.',
            feedback:
              'Narusza ograniczenie i wyłącza całą mikrosegmentację w obrębie `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Upewnij się, że żaden agent na `EPG-DB` nie konsumował usług z `EPG-APP` przed usunięciem `fvRsCons`.',
          'Dodaj poprawne przypisania (`EPG-DB` `fvRsProv`, `EPG-APP` `fvRsCons`) atomowo lub przed usunięciem błędnych.'
        ],
        riskWarning:
          'Usunięcie starych ról przed dodaniem nowych tworzy chwilową lukę bez reguł; najpierw dodaj poprawne powiązania, a potem usuń błędne.',
        preventionSummary:
          'Stosuj konwencję nazewniczą `<CON-SRC-TO-DST>` i waliduj w CI, że `DST` EPG jest zawsze `Provider`, a `SRC` EPG `Consumer`.'
      }
    }
  });

  // 393. Contract: Missing reverseFilterPorts / apply-both breaking return SYN-ACK
  addSim({
    id: 'aci-sim-393',
    en: {
      title: 'TCP Handshake From EPG-WEB to EPG-APP Reaches App Server Port 8443 Yet Client Receives Zero SYN-ACK',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Packet captures on an `EPG-APP` host (`10.102.1.21`) confirm incoming `TCP/8443` `SYN` packets arrive from `EPG-WEB` (`10.101.1.15`) and the server immediately emits `SYN-ACK` from source port `8443`, yet `EPG-WEB` clients never receive the `SYN-ACK` and time out.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`, Consumer) --[`CON-WEB-TO-APP` (`TCP/8443`)]--> `EPG-APP` (`10.102.1.21`, Provider) in `VRF-PROD`.',
        initialConstraints:
          'Do not open blanket `any` / `unspecified` filters between `EPG-WEB` and `EPG-APP`.'
      },
      stage2Probes: [
        {
          id: 'aci393-p1',
          label: 'Inspect `vzSubj` (`revFltPorts` / `consMatchT` / `provMatchT`) and `vzRsSubjFiltAtt` on `CON-WEB-TO-APP` plus `show zoning-rule` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vzSubj -f \'vz.Subj.dn*"CON-WEB-TO-APP"\' | egrep "name|revFltPorts"\nAPIC-ALPHA-01# moquery -c vzRsSubjFiltAtt -f \'vz.RsSubjFiltAtt.dn*"CON-WEB-TO-APP"\' | egrep "tnVzFilterName|directives"\nALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385|16386"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: SUBJ-HTTPS-8443   revFltPorts: no   [Reverse Filter Ports disabled!]\n' +
            'tnVzFilterName: FLT-TCP-8443   directives: (none)\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385|16386"\n' +
            'Rule 4101: SrcEPG 16385 (EPG-WEB) -> DstEPG 16386 (EPG-APP)  Filter: dst_port 8443  OperSt: enabled\n' +
            '! ZERO reverse rule for SrcEPG 16386 -> DstEPG 16385 (src_port 8443)!',
          analysis:
            'High-signal isolation (+2 min MTTR): `SUBJ-HTTPS-8443` inside `CON-WEB-TO-APP` has `revFltPorts: no` (`Reverse Filter Ports` unchecked, and `Apply Both Directions` off / no reverse filter). Because ACI contracts are **stateless** TCAM rules, only the Consumer->Provider `dst_port 8443` rule was programmed; `EPG-APP`\'s `SYN-ACK` (`src_port 8443` -> `EPG-WEB`) is dropped by leaf policy TCAM!'
        },
        {
          id: 'aci393-p2',
          label: 'Check `show policy-drop-stats` on `ALPHA-LEAF-101` for `SrcEPG 16386 -> DstEPG 16385`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show policy-drop-stats | grep -E "16386.*16385"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'SrcEPG: 16386 (EPG-APP)  DstEPG: 16385 (EPG-WEB)  DropReason: SECURITY_GROUP_DENY  Pkts: 984',
          analysis:
            'Confirms the return `SYN-ACK` packets from `EPG-APP` (`16386`) to `EPG-WEB` (`16385`) are dropped on the Provider leaf.'
        },
        {
          id: 'aci393-p3',
          label: 'Verify local OS firewall (`iptables`/`nftables`) on `10.102.1.21`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APP-SRV# tcpdump -ni ens1f0 port 8443 -c 2',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.101.1.15.51234 > 10.102.1.21.8443: Flags [S]\n' +
            '10.102.1.21.8443 > 10.101.1.15.51234: Flags [S.]',
          analysis:
            'Low-signal detour (+5 min MTTR): the ticket already stated the server emits `SYN-ACK`; re-running host `tcpdump` wastes 5 minutes.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci393-h1',
          label: '`SUBJ-HTTPS-8443` in `CON-WEB-TO-APP` has `Reverse Filter Ports` (`revFltPorts: no`) disabled without an explicit Provider->Consumer return filter, so stateless ACI TCAM drops `SYN-ACK` (`src_port 8443`) returning to `EPG-WEB`.',
          isCorrect: true,
          feedback:
            'Confirmed: `vzSubj` shows `revFltPorts: no` and `show zoning-rule` lacks any `16386 -> 16385` return rule, causing `SECURITY_GROUP_DENY` on `SYN-ACK`.'
        },
        {
          id: 'aci393-h2',
          label: '`FLT-TCP-8443` has `stateful` inspection disabled on `ALPHA-LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: ACI contracts are stateless TCAM ACLs by architecture; bidirectional TCP requires `Reverse Filter Ports` (`revFltPorts: yes`) or explicit bidirectional filters.'
        },
        {
          id: 'aci393-h3',
          label: 'Asymmetric routing between `ALPHA-LEAF-101` and `102` drops `SYN-ACK`.',
          isCorrect: false,
          feedback:
            'Disproved: both leaves hold identical `VRF-PROD` zoning rules and `16386 -> 16385` drops explicitly with `SECURITY_GROUP_DENY`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci393-a1',
            label: 'Enable `Reverse Filter Ports` (`revFltPorts: yes`) and keep `Apply Both Directions` enabled on `SUBJ-HTTPS-8443` (or add `tcpRules: est` on the reverse filter if restricting return TCP flags to established `ACK`/`RST`), verifying both `dst_port 8443` and `src_port 8443` `zoning-rule` entries deploy.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: programs the symmetric `SrcEPG 16386 -> DstEPG 16385 src_port 8443` rule in leaf TCAM so `SYN-ACK` and established session traffic return cleanly.'
          },
          {
            id: 'aci393-a2',
            label: 'Switch `CON-WEB-TO-APP` filter `FLT-TCP-8443` to `etherT: ip` (`unspecified` protocol/ports).',
            isSafe: false,
            feedback:
              'Violates constraint: opens all IP protocols and ports between `EPG-WEB` and `EPG-APP`.'
          },
          {
            id: 'aci393-a3',
            label: 'Bind `CON-WEB-TO-APP` as BOTH `Provided` and `Consumed` on BOTH `EPG-WEB` and `EPG-APP`.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: double-binding both EPGs allows `EPG-APP` to initiate new `TCP/8443` `SYN` connections back into `EPG-WEB` and doubles TCAM usage unnecessarily.'
          }
        ],
        preconditions: [
          'Verify `FLT-TCP-8443` defines `dFromPort=8443`, `dToPort=8443`, and `sFromPort=unspecified`, `sToPort=unspecified` so `revFltPorts` cleanly swaps `dst` to `src` port `8443`.',
          'Check whether `TCP Established` (`est`) is required on the reverse direction (`Apply Both Directions` unchecked + `InTerms`/`OutTerms` split) to block unsolicited `SYN` from `src_port 8443` on `EPG-APP`.'
        ],
        riskWarning:
          'When `Reverse Filter Ports` is used with `Apply Both Directions` and `sFromPort=unspecified` without `est` on the return leg, a compromised host on `EPG-APP` could initiate a `SYN` sourced from `TCP/8443` toward `EPG-WEB`; use separate `InTerms`/`OutTerms` with `est` on return for high-security tiers.',
        fixCommands:
          '! Enable Reverse Filter Ports (revFltPorts: yes) on SUBJ-HTTPS-8443:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP/subj-SUBJ-HTTPS-8443.json \\\n' +
          '  -d \'{"vzSubj":{"attributes":{"revFltPorts":"yes"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP/subj-SUBJ-HTTPS-8443.json \\\n' +
          '  -d \'{"vzSubj":{"attributes":{"revFltPorts":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385|16386"\n' +
          'Rule 4101: SrcEPG 16385 -> DstEPG 16386  Filter: dst_port 8443  OperSt: enabled\n' +
          'Rule 4102: SrcEPG 16386 -> DstEPG 16385  Filter: src_port 8443  OperSt: enabled',
        preventionSummary:
          'Require `revFltPorts: yes` (or explicit `InTerms` + `OutTerms` with `est` return filter) in all contract CI templates and validate bidirectional `show zoning-rule` generation in staging.'
      }
    },
    uk: {
      title: 'TCP SYN з EPG-WEB доходить до порта 8443 сервера в EPG-APP, але клієнт не отримує SYN-ACK',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Дамп трафіку на хості `EPG-APP` (`10.102.1.21`) підтверджує прихід пакетів `TCP/8443` `SYN` від `EPG-WEB` (`10.101.1.15`) і миттєву відправку сервером `SYN-ACK` із вихідним портом `8443`, проте клієнти `EPG-WEB` не отримують `SYN-ACK` і завершуються за таймаутом.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`, Consumer) --[`CON-WEB-TO-APP` (`TCP/8443`)]--> `EPG-APP` (`10.102.1.21`, Provider) у `VRF-PROD`.',
        initialConstraints:
          'Не відкривайте фільтри `any` / `unspecified` між `EPG-WEB` та `EPG-APP`.'
      },
      stage2Probes: [
        {
          id: 'aci393-p1',
          label: 'Перевірити `vzSubj` (`revFltPorts`) у `CON-WEB-TO-APP` та `show zoning-rule` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `SUBJ-HTTPS-8443` встановлено `revFltPorts: no` (`Reverse Filter Ports` вимкнено). Оскільки контракти ACI є stateless TCAM-правилами, запрограмовано лише прямий напрямок `dst_port 8443`, а зворотний `SYN-ACK` (`src_port 8443`) відкидається.'
        },
        {
          id: 'aci393-p2',
          label: 'Перевірити `show policy-drop-stats` на `ALPHA-LEAF-101` для `SrcEPG 16386 -> DstEPG 16385`',
          analysis:
            'Підтверджує відкидання зворотного `SYN-ACK` від `EPG-APP` (`16386`) до `EPG-WEB` (`16385`) через `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci393-p3',
          label: 'Перевірити локальний фаєрвол ОС (`iptables`/`nftables`) на `10.102.1.21`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): з умови вже відомо, що сервер випускає `SYN-ACK`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci393-h1',
          label: 'Субʼєкт `SUBJ-HTTPS-8443` у `CON-WEB-TO-APP` має вимкнену опцію `Reverse Filter Ports` (`revFltPorts: no`) без зворотного фільтра, тому stateless TCAM відкидає `SYN-ACK` (`src_port 8443`) до `EPG-WEB`.',
          feedback:
            'Підтверджено: `vzSubj` має `revFltPorts: no`, а в `show zoning-rule` відсутнє зворотне правило `16386 -> 16385`.'
        },
        {
          id: 'aci393-h2',
          label: 'На фільтрі `FLT-TCP-8443` вимкнена stateful-інспекція на `ALPHA-LEAF-101`.',
          feedback:
            'Спростовано: контракти ACI за своєю архітектурою є stateless ACL у TCAM і потребують `revFltPorts: yes` або явних двосторонніх фільтрів.'
        },
        {
          id: 'aci393-h3',
          label: 'Асиметрична маршрутизація між `ALPHA-LEAF-101` та `102` губить `SYN-ACK`.',
          feedback:
            'Спростовано: обидва leaf мають ідентичні правила `VRF-PROD`, і `16386 -> 16385` відкидається з `SECURITY_GROUP_DENY`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci393-a1',
            label: 'Увімкнути `Reverse Filter Ports` (`revFltPorts: yes`) на `SUBJ-HTTPS-8443` (або додати зворотний фільтр із прапорцем `est` для повернення лише встановлених TCP-сесій) і перевірити обидва правила `zoning-rule`.',
            feedback:
              'Затверджене детерміноване виправлення: програмує симетричне зворотне правило `src_port 8443` у TCAM leaf, дозволяючи `SYN-ACK` і зворотний трафік.'
          },
          {
            id: 'aci393-a2',
            label: 'Змінити фільтр `FLT-TCP-8443` у `CON-WEB-TO-APP` на `etherT: ip` (`unspecified` порти).',
            feedback:
              'Порушує обмеження: відкриває всі IP-протоколи й порти між `EPG-WEB` та `EPG-APP`.'
          },
          {
            id: 'aci393-a3',
            label: 'Привʼязати `CON-WEB-TO-APP` одночасно як `Provided` і `Consumed` на обох EPG.',
            feedback:
              'Шкідливий антипатерн: подвійна привʼязка дозволяє `EPG-APP` ініціювати нові `SYN` на порт `8443` до `EPG-WEB` і марно подвоює записи TCAM.'
          }
        ],
        preconditions: [
          'Перевірте, що `FLT-TCP-8443` задає `dFromPort=8443`, `dToPort=8443` та `sFromPort=unspecified`, щоб `revFltPorts` коректно інвертував порт.',
          'Уточніть, чи потрібен окремий прапорець `TCP Established` (`est`) на зворотному боці для блокування небажаних `SYN` із вихідним портом `8443`.'
        ],
        riskWarning:
          'При використанні `revFltPorts` з `Apply Both Directions` без `est` на зворотному фільтрі скомпрометований хост у `EPG-APP` може надіслати `SYN` із портом джерела `8443`; для критичних сегментів розділяйте `InTerms`/`OutTerms` з `est`.',
        preventionSummary:
          'Вимагайте `revFltPorts: yes` (або роздільні `InTerms`/`OutTerms` із `est`) в усіх CI-шаблонах контрактів та перевіряйте двосторонній `show zoning-rule`.'
      }
    },
    pl: {
      title: 'TCP SYN z EPG-WEB dociera na port 8443 serwera w EPG-APP, lecz klient nie odbiera odpowiedzi SYN-ACK',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Przechwycenie pakietów na hoście `EPG-APP` (`10.102.1.21`) potwierdza nadejście `TCP/8443` `SYN` z `EPG-WEB` (`10.101.1.15`) i natychmiastowe wysłanie `SYN-ACK` z portu źródłowego `8443`, ale klienci `EPG-WEB` nie odbierają `SYN-ACK` i połączenie wygasa.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`, Consumer) --[`CON-WEB-TO-APP` (`TCP/8443`)]--> `EPG-APP` (`10.102.1.21`, Provider) w `VRF-PROD`.',
        initialConstraints:
          'Nie otwieraj szerokich filtrów `any` / `unspecified` między `EPG-WEB` a `EPG-APP`.'
      },
      stage2Probes: [
        {
          id: 'aci393-p1',
          label: 'Sprawdź `vzSubj` (`revFltPorts`) w `CON-WEB-TO-APP` oraz `show zoning-rule` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): obiekt `SUBJ-HTTPS-8443` ma ustawione `revFltPorts: no` (wyłączone `Reverse Filter Ports`). Ponieważ kontrakty ACI są bezstanowymi regułami TCAM, wdrożono wyłącznie regułę `dst_port 8443`, a powrotne `SYN-ACK` (`src_port 8443`) jest odrzucane.'
        },
        {
          id: 'aci393-p2',
          label: 'Sprawdź `show policy-drop-stats` na `ALPHA-LEAF-101` dla `SrcEPG 16386 -> DstEPG 16385`',
          analysis:
            'Potwierdza odrzucenie powrotnego `SYN-ACK` z `EPG-APP` (`16386`) do `EPG-WEB` (`16385`) z powodu `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci393-p3',
          label: 'Zweryfikuj lokalną zaporę systemu OS (`iptables`/`nftables`) na `10.102.1.21`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): zgłoszenie już potwierdza, że serwer wysyła `SYN-ACK`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci393-h1',
          label: 'Podmiot `SUBJ-HTTPS-8443` w `CON-WEB-TO-APP` ma wyłączone `Reverse Filter Ports` (`revFltPorts: no`) bez jawnego filtra powrotnego, więc bezstanowy TCAM ACI odrzuca `SYN-ACK` (`src_port 8443`) do `EPG-WEB`.',
          feedback:
            'Potwierdzone: `vzSubj` wskazuje `revFltPorts: no`, a `show zoning-rule` nie ma reguły powrotnej `16386 -> 16385`.'
        },
        {
          id: 'aci393-h2',
          label: 'Na filtrze `FLT-TCP-8443` wyłączono inspekcję stanową na `ALPHA-LEAF-101`.',
          feedback:
            'Obalone: kontrakty ACI są z definicji bezstanowymi listami ACL w TCAM i wymagają `revFltPorts: yes` lub jawnych filtrów dwukierunkowych.'
        },
        {
          id: 'aci393-h3',
          label: 'Asymetryczny routing między `ALPHA-LEAF-101` a `102` gubi pakiety `SYN-ACK`.',
          feedback:
            'Obalone: oba przełączniki leaf mają identyczne reguły `VRF-PROD`, a ruch `16386 -> 16385` jest odrzucany przez `SECURITY_GROUP_DENY`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci393-a1',
            label: 'Włącz `Reverse Filter Ports` (`revFltPorts: yes`) w `SUBJ-HTTPS-8443` (lub dodaj filtr powrotny z flagą `est` dla nawiązanych sesji TCP) i zweryfikuj obie reguły `zoning-rule`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: programuje symetryczną regułę `src_port 8443` w TCAM leaf, przepuszczając `SYN-ACK` i ruch powrotny.'
          },
          {
            id: 'aci393-a2',
            label: 'Zmień filtr `FLT-TCP-8443` w `CON-WEB-TO-APP` na `etherT: ip` (porty `unspecified`).',
            feedback:
              'Narusza ograniczenie: otwiera wszystkie protokoły i porty IP między `EPG-WEB` a `EPG-APP`.'
          },
          {
            id: 'aci393-a3',
            label: 'Przypisz `CON-WEB-TO-APP` zarówno jako `Provided`, jak i `Consumed` na obu EPG.',
            feedback:
              'Zły antywzorzec: podwójne przypisanie pozwala `EPG-APP` inicjować nowe połączenia `TCP/8443` w stronę `EPG-WEB` i podwaja zużycie TCAM.'
          }
        ],
        preconditions: [
          'Upewnij się, że `FLT-TCP-8443` ustawia `dFromPort=8443`, `dToPort=8443` oraz `sFromPort=unspecified`, aby `revFltPorts` poprawnie odwrócił port.',
          'Oceń, czy w warstwie wysokiego bezpieczeństwa wymagane jest rozdzielenie `InTerms`/`OutTerms` z flagą `est` na ruchu powrotnym.'
        ],
        riskWarning:
          'Użycie `revFltPorts` z `Apply Both Directions` bez flagi `est` po stronie powrotnej pozwala skompromitowanemu hostowi w `EPG-APP` wysłać `SYN` z portu źródłowego `8443` do `EPG-WEB`; dla stref wrażliwych stosuj osobne `InTerms`/`OutTerms` z `est`.',
        preventionSummary:
          'Wymagaj `revFltPorts: yes` (lub osobnych `InTerms`/`OutTerms` z `est`) w szablonach CI kontraktów i weryfikuj dwukierunkowe reguły w `show zoning-rule`.'
      }
    }
  });

  // 394. Contract: Wrong TCP dest port range (sFromPort/sToPort populated instead of dFromPort/dToPort)
  addSim({
    id: 'aci-sim-394',
    en: {
      title: 'New Telemetry Collector in EPG-APP Fails to Receive TCP/9443 Flows Despite Active Contract With Reverse Filter Ports',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After deploying a new contract `CON-WEB-TELEMETRY` (`EPG-WEB` Consumer -> `EPG-APP` Provider) with `Reverse Filter Ports` and `Apply Both Directions` enabled, `EPG-WEB` (`10.101.1.15`) cannot connect to `EPG-APP` (`10.102.1.25`) on `TCP/9443`, while `TCP/8443` under `CON-WEB-TO-APP` succeeds between the exact same two EPGs.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TELEMETRY` (`FLT-TCP-9443`)]--> `EPG-APP` (`10.102.1.25`) in `VRF-PROD`.',
        initialConstraints:
          'Do not merge `TCP/9443` into `CON-WEB-TO-APP` if separate contract ownership is required; fix `CON-WEB-TELEMETRY` cleanly.'
      },
      stage2Probes: [
        {
          id: 'aci394-p1',
          label: 'Inspect `vzEntry` fields (`sFromPort`, `sToPort`, `dFromPort`, `dToPort`) for `FLT-TCP-9443` and `show zoning-rule` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vzEntry -f \'vz.Entry.dn*"FLT-TCP-9443"\' | egrep "etherT|prot|sFromPort|sToPort|dFromPort|dToPort"\nALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'etherT: ip  prot: tcp  sFromPort: 9443  sToPort: 9443  dFromPort: unspecified  dToPort: unspecified\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9443\n' +
            'Rule 4120: SrcEPG 16385 (EPG-WEB) -> DstEPG 16386 (EPG-APP)  Filter: src_port 9443  [Wrong port direction!]',
          analysis:
            'High-signal isolation (+2 min MTTR): in `FLT-TCP-9443`, the engineer typed `9443` into `Source Port Range` (`sFromPort`/`sToPort`) instead of `Destination Port Range` (`dFromPort`/`dToPort`, which stayed `unspecified`). Because clients connect *to* destination port `9443` from random ephemeral source ports (`>1024`), `EPG-WEB -> EPG-APP` `SYN` packets (`dst_port 9443`) fail the `src_port 9443` filter.'
        },
        {
          id: 'aci394-p2',
          label: 'Verify `EPG-APP` `10.102.1.25` is listening on `TCP/9443` locally',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APP-SRV# ss -tlnp | grep 9443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LISTEN 0 128 0.0.0.0:9443 0.0.0.0:* users:(("otel-collector",pid=2114,fd=8))',
          analysis:
            'Confirms the telemetry daemon is listening on `TCP/9443`; packets are dropped before reaching the server.'
        },
        {
          id: 'aci394-p3',
          label: 'Verify `EPG-WEB` and `EPG-APP` `pcTag` allocation in `VRF-PROD`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show system internal epm vlan all | grep -E "EPG-WEB|EPG-APP"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'EPG-WEB pcTag: 16385   EPG-APP pcTag: 16386',
          analysis:
            'Low-signal detour (+5 min MTTR): `TCP/8443` already works between the same `pcTag` pair `16385 <-> 16386`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci394-h1',
          label: '`FLT-TCP-9443` specifies `sFromPort/sToPort = 9443` with `dFromPort/dToPort = unspecified`, matching client source port `9443` instead of server destination port `9443`.',
          isCorrect: true,
          feedback:
            'Confirmed: `vzEntry` shows `sFromPort: 9443`, `dFromPort: unspecified`, producing `src_port 9443` in `EPG-WEB -> EPG-APP` TCAM rules.'
        },
        {
          id: 'aci394-h2',
          label: 'The `otel-collector` process on `10.102.1.25` is not listening on `TCP/9443`.',
          isCorrect: false,
          feedback:
            'Disproved: `ss -tlnp` confirms `0.0.0.0:9443` is in `LISTEN` state.'
        },
        {
          id: 'aci394-h3',
          label: 'ACI allows only one contract between any two EPGs in `VRF-PROD`.',
          isCorrect: false,
          feedback:
            'Disproved: multiple contracts between the same Consumer/Provider EPG pair are combined seamlessly in leaf TCAM.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci394-a1',
            label: 'Update `FLT-TCP-9443` `vzEntry` to set `sFromPort: unspecified`, `sToPort: unspecified`, `dFromPort: 9443`, and `dToPort: 9443`, keeping `revFltPorts: yes` on `CON-WEB-TELEMETRY`\'s subject.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: corrects the `vzEntry` port fields so `EPG-WEB -> EPG-APP` matches `dst_port 9443` and `revFltPorts` automatically creates the `src_port 9443` return rule.'
          },
          {
            id: 'aci394-a2',
            label: 'Set both `sFromPort/sToPort` AND `dFromPort/dToPort` to `9443` on `FLT-TCP-9443`.',
            isSafe: false,
            feedback:
              'Breaks client ephemeral connections: real TCP clients connect from ephemeral source ports (`32768–60999`), never source port `9443`.'
          },
          {
            id: 'aci394-a3',
            label: 'Keep `sFromPort: 9443` and disable `revFltPorts` on `CON-WEB-TELEMETRY`.',
            isSafe: false,
            feedback:
              'Still broken: `EPG-WEB -> EPG-APP` packets still do not have `src_port 9443`.'
          }
        ],
        preconditions: [
          'Verify no other consumer/provider contract reuses `FLT-TCP-9443` expecting `sFromPort=9443` before editing the shared filter object.',
          'Confirm `CON-WEB-TELEMETRY` subject has `revFltPorts: yes` enabled.'
        ],
        riskWarning:
          'Editing a shared `vzFilter` modifies every contract referencing it; inspect `moquery -c vzRtSubjFiltAtt` on `FLT-TCP-9443` first.',
        fixCommands:
          '! Correct FLT-TCP-9443 vzEntry to Destination Port 9443 (Source unspecified):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/flt-FLT-TCP-9443/e-https9443.json \\\n' +
          '  -d \'{"vzEntry":{"attributes":{"sFromPort":"unspecified","sToPort":"unspecified","dFromPort":"9443","dToPort":"9443"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/flt-FLT-TCP-9443/e-https9443.json \\\n' +
          '  -d \'{"vzEntry":{"attributes":{"sFromPort":"9443","sToPort":"9443","dFromPort":"unspecified","dToPort":"unspecified"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9443\n' +
          'Rule 4120: SrcEPG 16385 -> DstEPG 16386  Filter: dst_port 9443  OperSt: enabled\n' +
          'Rule 4121: SrcEPG 16386 -> DstEPG 16385  Filter: src_port 9443  OperSt: enabled',
        preventionSummary:
          'Add CI lint assertions ensuring standard service `vzEntry` filters leave `sFromPort/sToPort` as `unspecified` and populate `dFromPort/dToPort`.'
      }
    },
    uk: {
      title: 'Новий колектор телеметрії в EPG-APP не отримує потоки TCP/9443 попри активний контракт із Reverse Filter Ports',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після створення нового контракту `CON-WEB-TELEMETRY` (`EPG-WEB` Consumer -> `EPG-APP` Provider) з увімкненими `Reverse Filter Ports` та `Apply Both Directions` хости `EPG-WEB` (`10.101.1.15`) не можуть підключитися до `EPG-APP` (`10.102.1.25`) на `TCP/9443`, хоча `TCP/8443` за `CON-WEB-TO-APP` між цими самими EPG працює.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TELEMETRY` (`FLT-TCP-9443`)]--> `EPG-APP` (`10.102.1.25`) у `VRF-PROD`.',
        initialConstraints:
          'Не обʼєднуйте `TCP/9443` із `CON-WEB-TO-APP` через окрему власність контрактів; виправте `CON-WEB-TELEMETRY`.'
      },
      stage2Probes: [
        {
          id: 'aci394-p1',
          label: 'Перевірити поля `vzEntry` (`sFromPort`, `dFromPort`) для `FLT-TCP-9443` та `show zoning-rule` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `FLT-TCP-9443` порт `9443` ввели в `Source Port Range` (`sFromPort`/`sToPort`), залишивши `dFromPort`/`dToPort` як `unspecified`. Оскільки клієнти підключаються з випадкових ефемерних портів до порту призначення `9443`, правило `src_port 9443` блокує вхідний `SYN`.'
        },
        {
          id: 'aci394-p2',
          label: 'Перевірити, чи слухає процес на `10.102.1.25` порт `TCP/9443`',
          analysis:
            'Підтверджує, що демон телеметрії слухає `0.0.0.0:9443`; пакети губляться до потрапляння на сервер.'
        },
        {
          id: 'aci394-p3',
          label: 'Перевірити `pcTag` для `EPG-WEB` та `EPG-APP` у `VRF-PROD`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): трафік `TCP/8443` уже працює між тією самою парою `pcTag` `16385 <-> 16386`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci394-h1',
          label: '`FLT-TCP-9443` задає `sFromPort/sToPort = 9443` і `dFromPort/dToPort = unspecified`, перевіряючи порт джерела `9443` замість порту призначення сервера `9443`.',
          feedback:
            'Підтверджено: `vzEntry` містить `sFromPort: 9443`, `dFromPort: unspecified`, що формує `src_port 9443` у TCAM.'
        },
        {
          id: 'aci394-h2',
          label: 'Процес `otel-collector` на `10.102.1.25` не слухає `TCP/9443`.',
          feedback:
            'Спростовано: `ss -tlnp` показує активний сокет у стані `LISTEN` на `0.0.0.0:9443`.'
        },
        {
          id: 'aci394-h3',
          label: 'ACI дозволяє лише один контракт між двома EPG у `VRF-PROD`.',
          feedback:
            'Спростовано: кілька контрактів між однією парою EPG вільно комбінуються в TCAM комутатора.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci394-a1',
            label: 'Виправити `FLT-TCP-9443` `vzEntry`: встановити `sFromPort/sToPort: unspecified` та `dFromPort/dToPort: 9443`, зберігши `revFltPorts: yes` у субʼєкті `CON-WEB-TELEMETRY`.',
            feedback:
              'Затверджене детерміноване виправлення: виправляє поля портів у `vzEntry`, завдяки чому прямий трафік перевіряє `dst_port 9443`, а `revFltPorts` генерує зворотне `src_port 9443`.'
          },
          {
            id: 'aci394-a2',
            label: 'Встановити `9443` одночасно в `sFromPort/sToPort` І `dFromPort/dToPort` на `FLT-TCP-9443`.',
            feedback:
              'Зламає клієнтські сесії: клієнти підключаються з ефемерних портів джерела, а не з порту `9443`.'
          },
          {
            id: 'aci394-a3',
            label: 'Залишити `sFromPort: 9443` і вимкнути `revFltPorts` на `CON-WEB-TELEMETRY`.',
            feedback:
              'Не працює: пакети `EPG-WEB -> EPG-APP` усе одно не мають порту джерела `9443`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що жоден інший контракт не використовує `FLT-TCP-9443`, очікуючи `sFromPort=9443`.',
          'Перевірте, що на субʼєкті `CON-WEB-TELEMETRY` увімкнено `revFltPorts: yes`.'
        ],
        riskWarning:
          'Редагування спільного `vzFilter` впливає на всі контракти, які на нього посилаються; спершу перевірте `vzRtSubjFiltAtt`.',
        preventionSummary:
          'Додайте до CI-лінтингу правило, що стандартні сервісні `vzEntry` залишають `sFromPort/sToPort = unspecified` і заповнюють `dFromPort/dToPort`.'
      }
    },
    pl: {
      title: 'Nowy kolektor telemetrii w EPG-APP nie odbiera ruchu TCP/9443 mimo aktywnego kontraktu z Reverse Filter Ports',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po wdrożeniu nowego kontraktu `CON-WEB-TELEMETRY` (`EPG-WEB` Consumer -> `EPG-APP` Provider) z włączonymi opcjami `Reverse Filter Ports` i `Apply Both Directions`, hosty `EPG-WEB` (`10.101.1.15`) nie mogą połączyć się z `EPG-APP` (`10.102.1.25`) na `TCP/9443`, podczas gdy `TCP/8443` w `CON-WEB-TO-APP` działa między tymi samymi EPG.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TELEMETRY` (`FLT-TCP-9443`)]--> `EPG-APP` (`10.102.1.25`) w `VRF-PROD`.',
        initialConstraints:
          'Nie łącz `TCP/9443` z `CON-WEB-TO-APP` ze względu na rozdzielność własności kontraktów; napraw `CON-WEB-TELEMETRY`.'
      },
      stage2Probes: [
        {
          id: 'aci394-p1',
          label: 'Sprawdź pola `vzEntry` (`sFromPort`, `dFromPort`) w `FLT-TCP-9443` oraz `show zoning-rule` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `FLT-TCP-9443` wartość `9443` wpisano w `Source Port Range` (`sFromPort`/`sToPort`), zostawiając `dFromPort`/`dToPort` jako `unspecified`. Ponieważ klienci łączą się z losowych portów efemerycznych na port docelowy `9443`, reguła `src_port 9443` odrzuca przychodzące `SYN`.'
        },
        {
          id: 'aci394-p2',
          label: 'Sprawdź, czy usługa na `10.102.1.25` nasłuchuje na `TCP/9443`',
          analysis:
            'Potwierdza, że demon telemetrii nasłuchuje na `0.0.0.0:9443`; pakiety są odrzucane przed dotarciem do serwera.'
        },
        {
          id: 'aci394-p3',
          label: 'Zweryfikuj przydział `pcTag` dla `EPG-WEB` i `EPG-APP` w `VRF-PROD`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): ruch `TCP/8443` działa już poprawnie między tą samą parą `pcTag` `16385 <-> 16386`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci394-h1',
          label: '`FLT-TCP-9443` ustawia `sFromPort/sToPort = 9443` oraz `dFromPort/dToPort = unspecified`, dopasowując port źródłowy `9443` zamiast docelowego portu serwera `9443`.',
          feedback:
            'Potwierdzone: `vzEntry` zawiera `sFromPort: 9443`, `dFromPort: unspecified`, co tworzy w TCAM regułę `src_port 9443`.'
        },
        {
          id: 'aci394-h2',
          label: 'Proces `otel-collector` na `10.102.1.25` nie nasłuchuje na `TCP/9443`.',
          feedback:
            'Obalone: `ss -tlnp` potwierdza gniazdo `LISTEN` na `0.0.0.0:9443`.'
        },
        {
          id: 'aci394-h3',
          label: 'ACI zezwala tylko na jeden kontrakt między parą EPG w `VRF-PROD`.',
          feedback:
            'Obalone: wiele kontraktów dla tej samej pary EPG jest bezproblemowo łączonych w TCAM przełącznika.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci394-a1',
            label: 'Popraw `FLT-TCP-9443` `vzEntry`: ustaw `sFromPort/sToPort: unspecified` oraz `dFromPort/dToPort: 9443`, utrzymując `revFltPorts: yes` w podmiocie `CON-WEB-TELEMETRY`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: koryguje pola portów w `vzEntry`, dzięki czemu ruch wychodzący trafia na `dst_port 9443`, a `revFltPorts` tworzy regułę powrotną `src_port 9443`.'
          },
          {
            id: 'aci394-a2',
            label: 'Wpisz `9443` jednocześnie w `sFromPort/sToPort` ORAZ `dFromPort/dToPort` w `FLT-TCP-9443`.',
            feedback:
              'Zablokuje połączenia klientów: klienci używają efemerycznych portów źródłowych, nigdy portu źródłowego `9443`.'
          },
          {
            id: 'aci394-a3',
            label: 'Pozostaw `sFromPort: 9443` i wyłącz `revFltPorts` w `CON-WEB-TELEMETRY`.',
            feedback:
              'Nadal niedziałające: pakiety `EPG-WEB -> EPG-APP` nie mają portu źródłowego `9443`.'
          }
        ],
        preconditions: [
          'Sprawdź, czy żaden inny kontrakt nie używa `FLT-TCP-9443`, oczekując `sFromPort=9443`.',
          'Potwierdź włączenie `revFltPorts: yes` w podmiocie `CON-WEB-TELEMETRY`.'
        ],
        riskWarning:
          'Modyfikacja współdzielonego `vzFilter` zmienia zachowanie wszystkich odwołujących się do niego kontraktów; zweryfikuj najpierw `vzRtSubjFiltAtt`.',
        preventionSummary:
          'Wprowadź w walidacji CI regułę, że standardowe filtry usługowe `vzEntry` zostawiają `sFromPort/sToPort` jako `unspecified` i wypełniają `dFromPort/dToPort`.'
      }
    }
  });

  // 395. Contract: context scope blocking inter-VRF shared DNS
  addSim({
    id: 'aci-sim-395',
    en: {
      title: 'Workloads in VRF-PROD and VRF-DEV Cannot Resolve Internal Hostnames via Shared DNS/AD in TEN-SHARED',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After migrating `EPG-SHARED-DNS-AD` (`10.90.0.53`, `10.90.0.88`) into `TEN-SHARED` (`VRF-SHARED`), endpoints inside `VRF-PROD` (`10.101.1.0/24`) and `VRF-DEV` (`10.201.1.0/24`) fail all `UDP/53` and `TCP/389` queries to `10.90.0.53/.88`, even though `CON-SHARED-DNS-AD` is exported from `TEN-SHARED` and consumed via Contract Interface by both VRFs.',
        reportedTopology:
          '`TEN-PRODUCTION` (`VRF-PROD`) & `TEN-DEVELOPMENT` (`VRF-DEV`) --[Contract Interface -> `CON-SHARED-DNS-AD`]--> `TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`).',
        initialConstraints:
          'Do not collapse `VRF-PROD`, `VRF-DEV`, and `VRF-SHARED` into a single VRF; preserve strict VRF-level separation.'
      },
      stage2Probes: [
        {
          id: 'aci395-p1',
          label: 'Inspect `CON-SHARED-DNS-AD` `scope`, `BD-SHARED-DNS-AD` `fvSubnet` `scope`, and `show ip route 10.90.0.0/24` inside `VRF-PROD`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\' | egrep "name|scope"\nAPIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-SHARED-DNS-AD"\' | egrep "ip|scope"\nALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 10.90.0.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\'\n' +
            'name: CON-SHARED-DNS-AD   scope: context   [Should be global!]\n' +
            'APIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-SHARED-DNS-AD"\'\n' +
            'ip: 10.90.0.1/24   scope: public,shared\n' +
            'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 10.90.0.0/24\n' +
            '% Route not found in TEN-PRODUCTION:VRF-PROD!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-SHARED-DNS-AD` already has `scope: public,shared`, and `EPG-SHARED-DNS-AD` exports `CON-SHARED-DNS-AD`, but `CON-SHARED-DNS-AD` has `scope: context` (`VRF`) instead of `global` (`Tenant` is still insufficient across `TEN-PRODUCTION`/`TEN-DEVELOPMENT`!). In ACI, cross-tenant inter-VRF route leaking AND `zoning-rule` programming require the contract `scope` to be `global`.'
        },
        {
          id: 'aci395-p2',
          label: 'Check consumer BD subnet `scope` (`shared`) on `BD-WEB-101` (`10.101.1.1/24`) and `BD-DEV-201` (`10.201.1.1/24`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-WEB-101" || fv.Subnet.dn*"BD-DEV-201"\' | egrep "dn|scope"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-WEB-101/subnet-[10.101.1.1/24]   scope: public,shared\n' +
            'dn: uni/tn-TEN-DEVELOPMENT/BD-BD-DEV-201/subnet-[10.201.1.1/24]  scope: shared',
          analysis:
            'Confirms the consumer BD subnets already have `shared` enabled so return routes can leak back into `VRF-SHARED` once the contract scope is fixed.'
        },
        {
          id: 'aci395-p3',
          label: 'Verify `10.90.0.53` local DNS service inside `VRF-SHARED`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.90.0.53',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.90.0.53   0050.5688.9053   L   Po12   vlan-105',
          analysis:
            'Low-signal detour (+5 min MTTR): `10.90.0.53` is learned cleanly in `VRF-SHARED`; the failure is missing inter-VRF leaking.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci395-h1',
          label: '`CON-SHARED-DNS-AD` has `scope: context` (VRF-local) instead of `global`, blocking cross-tenant inter-VRF route leaking and zoning rules between `VRF-SHARED` and `VRF-PROD`/`VRF-DEV`.',
          isCorrect: true,
          feedback:
            'Confirmed: `CON-SHARED-DNS-AD` shows `scope: context`, preventing `10.90.0.0/24` from leaking into `VRF-PROD` or `VRF-DEV` even though subnets are marked `shared`.'
        },
        {
          id: 'aci395-h2',
          label: '`BD-SHARED-DNS-AD` subnet `10.90.0.1/24` is missing the `shared` flag.',
          isCorrect: false,
          feedback:
            'Disproved: `fvSubnet` on `BD-SHARED-DNS-AD` already has `scope: public,shared`.'
        },
        {
          id: 'aci395-h3',
          label: '`10.90.0.53` is missing from `ALPHA-LEAF-101` endpoint table.',
          isCorrect: false,
          feedback:
            'Disproved: `show endpoint ip 10.90.0.53` shows the endpoint active on `Po12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci395-a1',
            label: 'Change `CON-SHARED-DNS-AD` `scope` from `context` to `global` in `TEN-SHARED` (`Contracts -> Standard -> CON-SHARED-DNS-AD`), verifying `10.90.0.0/24` leaks into `VRF-PROD`/`VRF-DEV` and `10.101.1.0/24` + `10.201.1.0/24` leak into `VRF-SHARED` without leaking `VRF-PROD <-> VRF-DEV`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `scope: global` enables cross-tenant inter-VRF route leaking and global `zoning-rule` enforcement strictly between consumers (`VRF-PROD`, `VRF-DEV`) and provider (`VRF-SHARED`), preserving `VRF-PROD` <-> `VRF-DEV` isolation.'
          },
          {
            id: 'aci395-a2',
            label: 'Change `CON-SHARED-DNS-AD` `scope` to `tenant` instead of `global`.',
            isSafe: false,
            feedback:
              'Insufficient: `scope: tenant` only permits inter-VRF sharing between VRFs inside the *same* tenant (`TEN-SHARED`); it still blocks `TEN-PRODUCTION` and `TEN-DEVELOPMENT`.'
          },
          {
            id: 'aci395-a3',
            label: 'Move `BD-SHARED-DNS-AD` into `VRF-PROD` and add static L3Out loopbacks to reach `VRF-DEV`.',
            isSafe: false,
            feedback:
              'Violates constraint and adds unnecessary L3Out hairpinning.'
          }
        ],
        preconditions: [
          'Verify `10.90.0.0/24`, `10.101.1.0/24`, and `10.201.1.0/24` have zero IP overlap across `VRF-SHARED`, `VRF-PROD`, and `VRF-DEV` before triggering inter-VRF route leaking.',
          'Confirm consumer EPGs (`EPG-WEB`, `EPG-APP`, `EPG-DEV-APP`) attach `CON-SHARED-DNS-AD` via `fvRsConsIf` (Consumed Contract Interface) and NOT `fvRsCons`.'
        ],
        riskWarning:
          'Switching a contract to `global` immediately leaks `shared` subnets between provider and all consuming VRFs; ensure no unintended overlapping lab subnet shares `shared` scope.',
        fixCommands:
          '! Set CON-SHARED-DNS-AD scope to global:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-SHARED/brc-CON-SHARED-DNS-AD.json \\\n' +
          '  -d \'{"vzBrCP":{"attributes":{"scope":"global"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-SHARED/brc-CON-SHARED-DNS-AD.json \\\n' +
          '  -d \'{"vzBrCP":{"attributes":{"scope":"context"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 10.90.0.0/24\n' +
          '10.90.0.0/24, ubest/mbest: 1/0, attached, direct (pervasive leaked from TEN-SHARED:VRF-SHARED)\n' +
          'ALPHA-LEAF-101# show ip route vrf TEN-SHARED:VRF-SHARED | grep -E "10.101|10.201"\n' +
          '10.101.1.0/24 ... (leaked from VRF-PROD)\n' +
          '10.201.1.0/24 ... (leaked from VRF-DEV)',
        preventionSummary:
          'Standardize shared-services contracts in `TEN-SHARED` / `common` with `scope: global` and verify inter-VRF leaked routes in `show ip route vrf` during cutover.'
      }
    },
    uk: {
      title: 'Навантаження у VRF-PROD і VRF-DEV не можуть розвʼязувати внутрішні DNS-імена через спільний DNS/AD у TEN-SHARED',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після перенесення `EPG-SHARED-DNS-AD` (`10.90.0.53`, `10.90.0.88`) у `TEN-SHARED` (`VRF-SHARED`) хости в `VRF-PROD` (`10.101.1.0/24`) і `VRF-DEV` (`10.201.1.0/24`) не отримують відповідей на запити `UDP/53` та `TCP/389` до `10.90.0.53/.88`, попри експортований `CON-SHARED-DNS-AD` і спожитий Contract Interface в обох VRF.',
        reportedTopology:
          '`TEN-PRODUCTION` (`VRF-PROD`) і `TEN-DEVELOPMENT` (`VRF-DEV`) --[Contract Interface -> `CON-SHARED-DNS-AD`]--> `TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`).',
        initialConstraints:
          'Не обʼєднуйте `VRF-PROD`, `VRF-DEV` і `VRF-SHARED` в один VRF; збережіть ізоляцію між ними.'
      },
      stage2Probes: [
        {
          id: 'aci395-p1',
          label: 'Перевірити `scope` контракту `CON-SHARED-DNS-AD`, `scope` підмережі `BD-SHARED-DNS-AD` та `show ip route 10.90.0.0/24` у `VRF-PROD`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `BD-SHARED-DNS-AD` уже має `scope: public,shared`, але `CON-SHARED-DNS-AD` налаштований зі `scope: context` (`VRF`) замість `global`. У ACI міжетенантний витік маршрутів і правила `zoning-rule` між різними тенантами та VRF потребують `scope: global`.'
        },
        {
          id: 'aci395-p2',
          label: 'Перевірити прапорець `shared` на підмережах споживачів `BD-WEB-101` (`10.101.1.1/24`) і `BD-DEV-201` (`10.201.1.1/24`)',
          analysis:
            'Підтверджує, що підмережі споживачів уже позначені як `shared` для зворотних маршрутів у `VRF-SHARED`.'
        },
        {
          id: 'aci395-p3',
          label: 'Перевірити стан endpoint `10.90.0.53` усередині `VRF-SHARED`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `10.90.0.53` коректно вивчений у `VRF-SHARED`; проблема саме у відсутності між-VRF витоку маршрутів.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci395-h1',
          label: '`CON-SHARED-DNS-AD` має `scope: context` (локальний для VRF) замість `global`, що блокує міжетенантний витік маршрутів і правила `zoning-rule` між `VRF-SHARED` та `VRF-PROD`/`VRF-DEV`.',
          feedback:
            'Підтверджено: `CON-SHARED-DNS-AD` має `scope: context`, тому `10.90.0.0/24` не потрапляє до `VRF-PROD` і `VRF-DEV` попри прапорці `shared`.'
        },
        {
          id: 'aci395-h2',
          label: 'Підмережа `10.90.0.1/24` у `BD-SHARED-DNS-AD` не має прапорця `shared`.',
          feedback:
            'Спростовано: `fvSubnet` на `BD-SHARED-DNS-AD` уже має `scope: public,shared`.'
        },
        {
          id: 'aci395-h3',
          label: '`10.90.0.53` відсутній у таблиці endpoint на `ALPHA-LEAF-101`.',
          feedback:
            'Спростовано: `show endpoint ip 10.90.0.53` показує активний endpoint на `Po12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci395-a1',
            label: 'Змінити `scope` у `CON-SHARED-DNS-AD` із `context` на `global` у `TEN-SHARED` і перевірити витік `10.90.0.0/24` у `VRF-PROD`/`VRF-DEV` без змішування `VRF-PROD <-> VRF-DEV`.',
            feedback:
              'Затверджене детерміноване виправлення: `scope: global` відкриває міжетенантний route-leaking і глобальні правила виключно між споживачами і `VRF-SHARED`.'
          },
          {
            id: 'aci395-a2',
            label: 'Змінити `scope` у `CON-SHARED-DNS-AD` на `tenant` замість `global`.',
            feedback:
              'Недостатньо: `scope: tenant` працює лише між VRF одного тенанта (`TEN-SHARED`) і не пропускає трафік із `TEN-PRODUCTION` або `TEN-DEVELOPMENT`.'
          },
          {
            id: 'aci395-a3',
            label: 'Перенести `BD-SHARED-DNS-AD` до `VRF-PROD` і звʼязати `VRF-DEV` через L3Out-петлю.',
            feedback:
              'Порушує обмеження та створює зайвий hairpin через L3Out.'
          }
        ],
        preconditions: [
          'Перевірте відсутність перетину IP між `10.90.0.0/24`, `10.101.1.0/24` та `10.201.1.0/24` у відповідних VRF.',
          'Переконайтеся, що EPG споживачів привʼязують `CON-SHARED-DNS-AD` через `fvRsConsIf` (Contract Interface), а не `fvRsCons`.'
        ],
        riskWarning:
          'Переведення контракту в `global` негайно експортує `shared`-підмережі між провайдером і всіма споживачами; переконайтеся у відсутності випадкових перетинів адрес.',
        preventionSummary:
          'Стандартизуйте контракти спільних сервісів у `TEN-SHARED`/`common` зі `scope: global` і перевіряйте появу маршрутів у `show ip route vrf`.'
      }
    },
    pl: {
      title: 'Obciążenia w VRF-PROD i VRF-DEV nie rozwiązują nazw wewnętrznych przez wspólny DNS/AD w TEN-SHARED',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po migracji `EPG-SHARED-DNS-AD` (`10.90.0.53`, `10.90.0.88`) do `TEN-SHARED` (`VRF-SHARED`), endpointy w `VRF-PROD` (`10.101.1.0/24`) i `VRF-DEV` (`10.201.1.0/24`) nie otrzymują odpowiedzi na zapytania `UDP/53` i `TCP/389` do `10.90.0.53/.88`, mimo że `CON-SHARED-DNS-AD` jest wyeksportowany i konsumowany przez Contract Interface w obu VRF.',
        reportedTopology:
          '`TEN-PRODUCTION` (`VRF-PROD`) i `TEN-DEVELOPMENT` (`VRF-DEV`) --[Contract Interface -> `CON-SHARED-DNS-AD`]--> `TEN-SHARED` (`VRF-SHARED`, `BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`).',
        initialConstraints:
          'Nie łącz `VRF-PROD`, `VRF-DEV` i `VRF-SHARED` w jeden VRF; zachowaj ścisłą separację VRF.'
      },
      stage2Probes: [
        {
          id: 'aci395-p1',
          label: 'Sprawdź `scope` kontraktu `CON-SHARED-DNS-AD`, `scope` podsieci `BD-SHARED-DNS-AD` oraz `show ip route 10.90.0.0/24` w `VRF-PROD`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-SHARED-DNS-AD` ma już `scope: public,shared`, ale `CON-SHARED-DNS-AD` ustawiono na `scope: context` (`VRF`) zamiast `global`. W ACI międzytenantowy route-leaking i reguły `zoning-rule` wymagają `scope: global`.'
        },
        {
          id: 'aci395-p2',
          label: 'Sprawdź flagę `shared` na podsieciach konsumentów `BD-WEB-101` (`10.101.1.1/24`) i `BD-DEV-201` (`10.201.1.1/24`)',
          analysis:
            'Potwierdza, że podsieci konsumentów mają już flagę `shared` dla tras powrotnych do `VRF-SHARED`.'
        },
        {
          id: 'aci395-p3',
          label: 'Zweryfikuj wpis endpointu `10.90.0.53` wewnątrz `VRF-SHARED`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `10.90.0.53` jest poprawnie nauczony w `VRF-SHARED`; problemem jest brak wycieku tras między VRF.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci395-h1',
          label: '`CON-SHARED-DNS-AD` ma `scope: context` (lokalny dla VRF) zamiast `global`, co blokuje międzytenantowy route-leaking i reguły `zoning-rule` między `VRF-SHARED` a `VRF-PROD`/`VRF-DEV`.',
          feedback:
            'Potwierdzone: `CON-SHARED-DNS-AD` ma `scope: context`, uniemożliwiając przekazanie `10.90.0.0/24` do `VRF-PROD` i `VRF-DEV` mimo flag `shared`.'
        },
        {
          id: 'aci395-h2',
          label: 'Podsieć `10.90.0.1/24` w `BD-SHARED-DNS-AD` nie ma flagi `shared`.',
          feedback:
            'Obalone: `fvSubnet` w `BD-SHARED-DNS-AD` ma już ustawione `scope: public,shared`.'
        },
        {
          id: 'aci395-h3',
          label: '`10.90.0.53` nie występuje w tablicy endpointów `ALPHA-LEAF-101`.',
          feedback:
            'Obalone: `show endpoint ip 10.90.0.53` wykazuje aktywny wpis na `Po12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci395-a1',
            label: 'Zmień `scope` w `CON-SHARED-DNS-AD` z `context` na `global` w `TEN-SHARED` i potwierdź wyciek `10.90.0.0/24` do `VRF-PROD`/`VRF-DEV` bez łączenia `VRF-PROD <-> VRF-DEV`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `scope: global` uruchamia międzytenantowy route-leaking i globalne reguły wyłącznie między konsumentami a `VRF-SHARED`.'
          },
          {
            id: 'aci395-a2',
            label: 'Zmień `scope` w `CON-SHARED-DNS-AD` na `tenant` zamiast `global`.',
            feedback:
              'Niewystarczające: `scope: tenant` działa tylko między VRF w obrębie tego samego tenanta (`TEN-SHARED`) i nadal blokuje `TEN-PRODUCTION` oraz `TEN-DEVELOPMENT`.'
          },
          {
            id: 'aci395-a3',
            label: 'Przenieś `BD-SHARED-DNS-AD` do `VRF-PROD` i połącz `VRF-DEV` przez pętlę L3Out.',
            feedback:
              'Narusza ograniczenie i wprowadza zbędny hairpin przez L3Out.'
          }
        ],
        preconditions: [
          'Zweryfikuj brak nakładania się `10.90.0.0/24`, `10.101.1.0/24` i `10.201.1.0/24` w odnośnych VRF.',
          'Potwierdź, że EPG konsumentów podpinają `CON-SHARED-DNS-AD` przez `fvRsConsIf` (Contract Interface), a nie `fvRsCons`.'
        ],
        riskWarning:
          'Ustawienie `scope: global` natychmiast eksportuje podsieci `shared` między dostawcą a wszystkimi konsumentami; wyklucz przypadkowe konflikty adresacji.',
        preventionSummary:
          'Standaryzuj kontrakty usług wspólnych w `TEN-SHARED`/`common` z `scope: global` i weryfikuj trasy w `show ip route vrf` podczas wdrożeń.'
      }
    }
  });

  // 396. Contract: Preferred-group exclusion surprise
  addSim({
    id: 'aci-sim-396',
    en: {
      title: 'Newly Added EPG-ERP-MFG Fails to Reach Other Open-Access VRF-PROD Tiers Despite Zero Explicit Contracts Between Them',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'In `TEN-PRODUCTION` (`VRF-PROD`), `EPG-WEB`, `EPG-APP`, and `EPG-ERP-QA` communicate freely with one another without per-pair contracts (only `EPG-DB` is explicitly isolated by `CON-APP-TO-DB`). When engineers added `EPG-ERP-MFG` (`10.104.1.20/24`) into `AP-ERP-3TIER`, `EPG-ERP-MFG` cannot reach `EPG-WEB` or `EPG-APP`, even though `EPG-WEB` and `EPG-APP` still talk freely.',
        reportedTopology:
          '`VRF-PROD` (`Enforced`) containing `EPG-WEB`, `EPG-APP`, `EPG-ERP-QA` (open east-west), `EPG-DB` (contract-locked), and newly added `EPG-ERP-MFG` (`10.104.1.20`).',
        initialConstraints:
          'Keep `EPG-DB` isolated (only `EPG-APP` via `CON-APP-TO-DB` may reach `EPG-DB`) and keep `VRF-PROD` in `Enforced` mode.'
      },
      stage2Probes: [
        {
          id: 'aci396-p1',
          label: 'Inspect `pcEnfPref` (Preferred Group) on `VRF-PROD` (`vzAny`) and `prefGrMemb` on all `AP-ERP-3TIER` EPGs plus `show zoning-rule`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vzAny -f \'vz.Any.dn*"VRF-PROD"\' | egrep "dn|prefGrMemb"\nAPIC-ALPHA-01# moquery -c fvAEPg -f \'fv.AEPg.dn*"AP-ERP-3TIER"\' | egrep "name|prefGrMemb|pcTag"\nALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -i "16388"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vzAny (VRF-PROD): prefGrMemb: enabled   [Preferred Group active on VRF-PROD!]\n' +
            'name: EPG-WEB      pcTag: 16385   prefGrMemb: include\n' +
            'name: EPG-APP      pcTag: 16386   prefGrMemb: include\n' +
            'name: EPG-ERP-QA   pcTag: 16389   prefGrMemb: include\n' +
            'name: EPG-DB       pcTag: 16387   prefGrMemb: exclude   [Requires explicit contract!]\n' +
            'name: EPG-ERP-MFG  pcTag: 16388   prefGrMemb: exclude   [Default for new EPG!]\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 16388\n' +
            '! (empty — pcTag 16388 has no contract and is excluded from Preferred Group)',
          analysis:
            'High-signal isolation (+2 min MTTR): `VRF-PROD` uses `Preferred Group` (`vzAny prefGrMemb: enabled`), where `include` EPGs (`WEB`, `APP`, `QA`) talk freely without contracts, while `exclude` EPGs require explicit contracts. Every newly created EPG in ACI defaults to `prefGrMemb: exclude`—so `EPG-ERP-MFG` (`16388`) was isolated from the Preferred Group by default!'
        },
        {
          id: 'aci396-p2',
          label: 'Verify `EPG-ERP-MFG` `10.104.1.20` endpoint learning and gateway ping to `10.104.1.1`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.104.1.20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.104.1.20   0050.5688.1042   L   Po12   vlan-104',
          analysis:
            'Confirms `EPG-ERP-MFG` endpoint learning and `BD-ERP-104` SVI are healthy; failure is strictly inter-EPG policy exclusion.'
        },
        {
          id: 'aci396-p3',
          label: 'Inspect `BD-ERP-104` `fvRsCtx` link to `VRF-PROD`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvRsCtx -f \'fv.RsCtx.dn*"BD-ERP-104"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'tDn: uni/tn-TEN-PRODUCTION/ctx-VRF-PROD  state: formed',
          analysis:
            'Low-signal detour (+5 min MTTR): `BD-ERP-104` is already in `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci396-h1',
          label: '`VRF-PROD` runs Preferred Group (`vzAny prefGrMemb: enabled`), and newly created `EPG-ERP-MFG` defaulted to `prefGrMemb: exclude`, isolating it from `EPG-WEB`, `EPG-APP`, and `EPG-ERP-QA` without explicit contracts.',
          isCorrect: true,
          feedback:
            'Confirmed: `EPG-WEB`, `EPG-APP`, and `EPG-ERP-QA` are `prefGrMemb: include`, whereas `EPG-ERP-MFG` defaulted to `exclude` and lacks explicit contracts.'
        },
        {
          id: 'aci396-h2',
          label: '`EPG-WEB` and `EPG-APP` bypass contracts because `VRF-PROD` is in `Unenforced` mode.',
          isCorrect: false,
          feedback:
            'Disproved: `VRF-PROD` is `Enforced` (evidenced by `EPG-DB` isolation and `EPG-ERP-MFG` drops) and uses Preferred Group.'
        },
        {
          id: 'aci396-h3',
          label: '`EPG-ERP-MFG` failed to allocate a valid `pcTag`.',
          isCorrect: false,
          feedback:
            'Disproved: `EPG-ERP-MFG` holds `pcTag: 16388`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci396-a1',
            label: 'Set `prefGrMemb: include` on `EPG-ERP-MFG` (if it belongs in the open Preferred Group tier alongside `WEB`/`APP`/`QA`), OR keep `exclude` and attach explicit least-privilege contracts if `EPG-ERP-MFG` should be restricted, while leaving `EPG-DB` as `exclude`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: setting `prefGrMemb: include` on `EPG-ERP-MFG` immediately joins `16388` into the `VRF-PROD` Preferred Group permit rules without exposing `EPG-DB` (`exclude`).'
          },
          {
            id: 'aci396-a2',
            label: 'Set `prefGrMemb: include` on `EPG-DB` as well so every EPG matches.',
            isSafe: false,
            feedback:
              'Violates constraint: exposes `EPG-DB` openly to all Preferred Group EPGs (`WEB`, `QA`, `MFG`), bypassing `CON-APP-TO-DB`!'
          },
          {
            id: 'aci396-a3',
            label: 'Disable Preferred Group on `VRF-PROD` (`vzAny prefGrMemb: disabled`).',
            isSafe: false,
            feedback:
              'Outage-inducing: immediately drops all open east-west communication between `EPG-WEB`, `EPG-APP`, and `EPG-ERP-QA`!'
          }
        ],
        preconditions: [
          'Confirm with Security/App owners whether `EPG-ERP-MFG` is authorized for full Preferred Group access (`WEB`/`APP`/`QA`) or requires explicit contracts.',
          'Verify `EPG-DB` remains `prefGrMemb: exclude`.'
        ],
        riskWarning:
          'Adding an EPG to Preferred Group (`include`) immediately permits all IP protocols/ports between it and every other `include` EPG in `VRF-PROD`—never set `include` on restricted tiers (`EPG-DB`, PCI, DMZ) or `L3Out` External EPGs unintentionally.',
        fixCommands:
          '! Include EPG-ERP-MFG in VRF-PROD Preferred Group (keeping EPG-DB excluded):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG.json \\\n' +
          '  -d \'{"fvAEPg":{"attributes":{"prefGrMemb":"include"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-ERP-MFG.json \\\n' +
          '  -d \'{"fvAEPg":{"attributes":{"prefGrMemb":"exclude"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16388|pref"\n' +
          'Rule 4130: SrcEPG 16388 (EPG-ERP-MFG) -> DstEPG 16385 (EPG-WEB)  Filter: implicit-prefgrp  OperSt: enabled\n' +
          'Rule 4131: SrcEPG 16388 (EPG-ERP-MFG) -> DstEPG 16386 (EPG-APP)  Filter: implicit-prefgrp  OperSt: enabled',
        preventionSummary:
          'Explicitly declare `prefGrMemb` (`include` vs `exclude`) in EPG provisioning templates rather than relying on APIC\'s silent `exclude` default.'
      }
    },
    uk: {
      title: 'Новий EPG-ERP-MFG не має звʼязку з іншими відкритими рівнями у VRF-PROD попри відсутність явних контрактів між ними',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'У `TEN-PRODUCTION` (`VRF-PROD`) групи `EPG-WEB`, `EPG-APP` та `EPG-ERP-QA` вільно спілкуються без попарних контрактів (лише `EPG-DB` ізольований через `CON-APP-TO-DB`). Після додавання `EPG-ERP-MFG` (`10.104.1.20/24`) до `AP-ERP-3TIER` він не бачить `EPG-WEB` і `EPG-APP`, тоді як ті далі працюють між собою.',
        reportedTopology:
          '`VRF-PROD` (`Enforced`) з `EPG-WEB`, `EPG-APP`, `EPG-ERP-QA` (вільний east-west обмін), `EPG-DB` (під контрактом) та новим `EPG-ERP-MFG` (`10.104.1.20`).',
        initialConstraints:
          'Збережіть ізоляцію `EPG-DB` (доступ лише з `EPG-APP` через `CON-APP-TO-DB`) і режим `Enforced` на `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci396-p1',
          label: 'Перевірити `prefGrMemb` (Preferred Group) на `VRF-PROD` (`vzAny`) і всіх EPG у `AP-ERP-3TIER` та `show zoning-rule`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `VRF-PROD` увімкнено `Preferred Group` (`vzAny prefGrMemb: enabled`), де EPG зі статусом `include` спілкуються вільно, а `exclude` вимагають явних контрактів. Кожен новий EPG створюється з `prefGrMemb: exclude` за замовчуванням, тому `EPG-ERP-MFG` (`16388`) виявився ізольованим.'
        },
        {
          id: 'aci396-p2',
          label: 'Перевірити вивчення endpoint `10.104.1.20` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує справність локального endpoint та SVI `BD-ERP-104`; причина виключно в політиці між EPG.'
        },
        {
          id: 'aci396-p3',
          label: 'Перевірити привʼязку `BD-ERP-104` `fvRsCtx` до `VRF-PROD`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `BD-ERP-104` уже перебуває у `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci396-h1',
          label: '`VRF-PROD` використовує Preferred Group (`vzAny prefGrMemb: enabled`), а новий `EPG-ERP-MFG` за замовчуванням отримав `prefGrMemb: exclude`, що ізолює його від `EPG-WEB`, `EPG-APP` та `EPG-ERP-QA` без явного контракту.',
          feedback:
            'Підтверджено: `EPG-WEB`, `EPG-APP`, `EPG-ERP-QA` мають `include`, а `EPG-ERP-MFG` має `exclude`.'
        },
        {
          id: 'aci396-h2',
          label: '`EPG-WEB` та `EPG-APP` працюють без контрактів, тому що `VRF-PROD` переведено в `Unenforced`.',
          feedback:
            'Спростовано: `VRF-PROD` працює в режимі `Enforced` (це видно по ізоляції `EPG-DB` та `EPG-ERP-MFG`).'
        },
        {
          id: 'aci396-h3',
          label: 'Для `EPG-ERP-MFG` не виділився коректний `pcTag`.',
          feedback:
            'Спростовано: `EPG-ERP-MFG` має `pcTag: 16388`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci396-a1',
            label: 'Встановити `prefGrMemb: include` на `EPG-ERP-MFG` (якщо він входить до відкритої зони Preferred Group), АБО залишити `exclude` і призначити явні контракти, не змінюючи `exclude` на `EPG-DB`.',
            feedback:
              'Затверджене детерміноване виправлення: переведення `EPG-ERP-MFG` в `include` додає `16388` до правил Preferred Group у `VRF-PROD`, залишаючи `EPG-DB` захищеним.'
          },
          {
            id: 'aci396-a2',
            label: 'Поставити `prefGrMemb: include` також і на `EPG-DB`.',
            feedback:
              'Порушує обмеження: відкриває `EPG-DB` для всіх EPG у Preferred Group в обхід `CON-APP-TO-DB`!'
          },
          {
            id: 'aci396-a3',
            label: 'Вимкнути Preferred Group на `VRF-PROD` (`vzAny prefGrMemb: disabled`).',
            feedback:
              'Спричинить аварію: негайно заблокує весь east-west обмін між `EPG-WEB`, `EPG-APP` та `EPG-ERP-QA`!'
          }
        ],
        preconditions: [
          'Уточніть у служби безпеки, чи має `EPG-ERP-MFG` право на вільний обмін у Preferred Group чи потребує окремих контрактів.',
          'Переконайтеся, що `EPG-DB` залишається з `prefGrMemb: exclude`.'
        ],
        riskWarning:
          'Додавання EPG до Preferred Group (`include`) відкриває всі протоколи й порти з усіма іншими `include` EPG у `VRF-PROD` — ніколи не вмикайте `include` для БД, DMZ чи L3Out.',
        preventionSummary:
          'Явно задавайте `prefGrMemb` (`include` або `exclude`) у шаблонах створення EPG замість покладання на тихе значення `exclude` за замовчуванням.'
      }
    },
    pl: {
      title: 'Nowo dodany EPG-ERP-MFG nie osiąga innych otwartych warstw VRF-PROD mimo braku jawnych kontraktów między nimi',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'W `TEN-PRODUCTION` (`VRF-PROD`) grupy `EPG-WEB`, `EPG-APP` i `EPG-ERP-QA` komunikują się swobodnie bez kontraktów między sobą (tylko `EPG-DB` jest odizolowany przez `CON-APP-TO-DB`). Po dodaniu `EPG-ERP-MFG` (`10.104.1.20/24`) do `AP-ERP-3TIER`, `EPG-ERP-MFG` nie osiąga `EPG-WEB` ani `EPG-APP`, podczas gdy te nadal działają.',
        reportedTopology:
          '`VRF-PROD` (`Enforced`) zawierający `EPG-WEB`, `EPG-APP`, `EPG-ERP-QA` (otwarty ruch east-west), `EPG-DB` (zablokowany kontraktem) i nowy `EPG-ERP-MFG` (`10.104.1.20`).',
        initialConstraints:
          'Utrzymaj izolację `EPG-DB` (dostęp wyłącznie z `EPG-APP` przez `CON-APP-TO-DB`) oraz tryb `Enforced` w `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci396-p1',
          label: 'Sprawdź `prefGrMemb` (Preferred Group) w `VRF-PROD` (`vzAny`) i na wszystkich EPG w `AP-ERP-3TIER` oraz `show zoning-rule`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `VRF-PROD` aktywna jest funkcja `Preferred Group` (`vzAny prefGrMemb: enabled`), gdzie EPG z `include` rozmawiają swobodnie, a `exclude` wymagają jawnych kontraktów. Każdy nowy EPG domyślnie otrzymuje `prefGrMemb: exclude`, dlatego `EPG-ERP-MFG` (`16388`) został odizolowany.'
        },
        {
          id: 'aci396-p2',
          label: 'Sprawdź naukę endpointu `10.104.1.20` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza poprawność nauki endpointu i SVI `BD-ERP-104`; przyczyną jest wyłącznie wykluczenie z polityki między EPG.'
        },
        {
          id: 'aci396-p3',
          label: 'Sprawdź powiązanie `BD-ERP-104` `fvRsCtx` z `VRF-PROD`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `BD-ERP-104` jest już przypięty do `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci396-h1',
          label: '`VRF-PROD` używa Preferred Group (`vzAny prefGrMemb: enabled`), a nowy `EPG-ERP-MFG` otrzymał domyślnie `prefGrMemb: exclude`, co izoluje go od `EPG-WEB`, `EPG-APP` i `EPG-ERP-QA` bez jawnego kontraktu.',
          feedback:
            'Potwierdzone: `EPG-WEB`, `EPG-APP` i `EPG-ERP-QA` mają `include`, natomiast `EPG-ERP-MFG` pozostał w `exclude`.'
        },
        {
          id: 'aci396-h2',
          label: '`EPG-WEB` i `EPG-APP` komunikują się bez kontraktów, ponieważ `VRF-PROD` jest w trybie `Unenforced`.',
          feedback:
            'Obalone: `VRF-PROD` działa w trybie `Enforced` (co potwierdza blokada `EPG-DB` oraz `EPG-ERP-MFG`).'
        },
        {
          id: 'aci396-h3',
          label: '`EPG-ERP-MFG` nie otrzymał poprawnego `pcTag`.',
          feedback:
            'Obalone: `EPG-ERP-MFG` posiada `pcTag: 16388`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci396-a1',
            label: 'Ustaw `prefGrMemb: include` na `EPG-ERP-MFG` (jeśli należy do otwartej strefy Preferred Group), LUB zostaw `exclude` i podepnij jawne kontrakty, zachowując `exclude` na `EPG-DB`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: ustawienie `include` włącza `16388` do reguł Preferred Group w `VRF-PROD` przy zachowaniu ochrony `EPG-DB`.'
          },
          {
            id: 'aci396-a2',
            label: 'Ustaw `prefGrMemb: include` również na `EPG-DB`.',
            feedback:
              'Narusza ograniczenie: wystawia `EPG-DB` na pełny ruch z całego Preferred Group z pominięciem `CON-APP-TO-DB`!'
          },
          {
            id: 'aci396-a3',
            label: 'Wyłącz Preferred Group na `VRF-PROD` (`vzAny prefGrMemb: disabled`).',
            feedback:
              'Spowoduje awarię: natychmiast przerwie otwarty ruch east-west między `EPG-WEB`, `EPG-APP` i `EPG-ERP-QA`!'
          }
        ],
        preconditions: [
          'Potwierdź z zespołem bezpieczeństwa, czy `EPG-ERP-MFG` ma należeć do Preferred Group, czy wymaga dedykowanych kontraktów.',
          'Upewnij się, że `EPG-DB` zachowuje `prefGrMemb: exclude`.'
        ],
        riskWarning:
          'Włączenie `include` w Preferred Group otwiera wszystkie protokoły i porty względem każdego innego EPG `include` w `VRF-PROD` — nigdy nie ustawiaj `include` dla baz danych, DMZ ani L3Out.',
        preventionSummary:
          'Jawnie deklaruj `prefGrMemb` (`include` vs `exclude`) w szablonach tworzenia EPG zamiast polegać na domyślnym `exclude`.'
      }
    }
  });

  // 397. Contract: APIC GUI contract present vs Leaf TCAM zoning-rule missing (Policy CAM exhaustion / compression)
  addSim({
    id: 'aci-sim-397',
    en: {
      title: 'Contract Changes Show Cleanly in APIC GUI Yet New Microsegmented EPG Pairs Fail to Program on ALPHA-LEAF-101',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After an automated script pushed a large cross-product contract matrix (`24` consumer EPGs x `18` provider EPGs x `120` port filters) into `TEN-PRODUCTION`, existing `CON-WEB-TO-APP` flows continue working, yet newly added contract `CON-APP-AUDIT` (`TCP/9200`) between `EPG-APP` and `EPG-AUDIT` shows no traffic passing and APIC raises hardware deployment faults on `ALPHA-LEAF-101`.',
        reportedTopology:
          '`APIC-ALPHA-01` (`CON-APP-AUDIT` `formed`) -> `ALPHA-LEAF-101/102` (`N9K-C93180YC-FX3`, `VRF-PROD`) -> `EPG-APP` (`10.102.1.21`) -> `EPG-AUDIT` (`10.104.1.55`).',
        initialConstraints:
          'Do not reboot `ALPHA-LEAF-101` or delete active `CON-WEB-TO-APP` / `CON-APP-TO-DB` production rules.'
      },
      stage2Probes: [
        {
          id: 'aci397-p1',
          label: 'Inspect `show zoning-rule` for `CON-APP-AUDIT`, `vsh_lc` Policy-CAM utilization, and `Fault F1526`/`F2008` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9200\nALPHA-LEAF-101# vsh_lc -c "show platform internal hal health-stats" | grep -i -E "policy|tcam|cam"\nAPIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F1526" || fault.Inst.code=="F2008"\' | egrep "dn|code|descr"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9200\n' +
            '! (empty — rule missing from leaf hardware TCAM!)\n' +
            'ALPHA-LEAF-101# vsh_lc -c "show platform internal hal health-stats" | grep -i -E "policy|tcam"\n' +
            'Policy TCAM Used: 65534 / 65536 (100.0% FULL!)  Policy Compression: Disabled\n' +
            'code: F1526  descr: actrlRule deployment failed on node 111: Policy CAM resource exhausted (TCAM full)',
          analysis:
            'High-signal isolation (+2 min MTTR): the `24 x 18 x 120` cross-product matrix without Policy Compression or `vzAny`/`ESG` consolidation expanded into `>65,000` `actrlRule` TCAM entries, hitting `100%` Policy TCAM exhaustion on `ALPHA-LEAF-101` (`F1526`). APIC still shows `CON-APP-AUDIT` in the logical model, while the leaf silently fails to install the `TCP/9200` `zoning-rule`!'
        },
        {
          id: 'aci397-p2',
          label: 'Check `CON-APP-AUDIT` logical contract and EPG resolution in `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c vzBrCP -f \'vz.BrCP.name=="CON-APP-AUDIT"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: CON-APP-AUDIT  scope: context  (Logical model intact)',
          analysis:
            'Confirms the logical APIC object is valid; the gap lies strictly between APIC logical policy and leaf Policy-CAM hardware capacity.'
        },
        {
          id: 'aci397-p3',
          label: 'Verify `EPG-AUDIT` endpoint `10.104.1.55` on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.104.1.55',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.104.1.55   0050.5688.1055   L   eth1/6   vlan-104',
          analysis:
            'Low-signal detour (+5 min MTTR): endpoint learning uses the L2/L3 host table, not Policy TCAM.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci397-h1',
          label: 'The oversized cross-product contract matrix exhausted Policy TCAM (`65534/65536`, `F1526`) on `ALPHA-LEAF-101`, preventing `CON-APP-AUDIT` `zoning-rule` entries from programming in hardware despite appearing in APIC GUI.',
          isCorrect: true,
          feedback:
            'Confirmed: `Policy TCAM Used: 65534 / 65536 (100% FULL)` with `F1526`, leaving `TCP/9200` absent from `show zoning-rule`.'
        },
        {
          id: 'aci397-h2',
          label: '`CON-APP-AUDIT` was attached with `scope: global` instead of `context`.',
          isCorrect: false,
          feedback:
            'Disproved: `moquery` shows `scope: context` and `F1526` explicitly reports `Policy CAM resource exhausted`.'
        },
        {
          id: 'aci397-h3',
          label: '`EPG-AUDIT` `10.104.1.55` was not learned on `ALPHA-LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: `show endpoint ip 10.104.1.55` shows the endpoint locally learned on `eth1/6`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci397-a1',
            label: 'Prune/consolidate redundant cross-product contract entries (or convert `CON-MATRIX` filters to `No Stats` / `Policy Compression` where supported and consolidate shared services via `vzAny` / port ranges), lowering Policy TCAM usage below `75%` so `CON-APP-AUDIT` installs cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: collapsing `24 x 18 x 120` expanded rules via port-ranges, `vzAny` consolidation, and Policy Compression (`label`/`indirection` or `no-stats` where appropriate) reclaims tens of thousands of TCAM entries so `CON-APP-AUDIT` programs immediately.'
          },
          {
            id: 'aci397-a2',
            label: 'Reload `ALPHA-LEAF-101` to clear Policy TCAM memory.',
            isSafe: false,
            feedback:
              'Violates constraint and fails: upon reboot, APIC pushes the exact same `>65,536` rule expansion right back into Policy TCAM!'
          },
          {
            id: 'aci397-a3',
            label: 'Delete `CON-WEB-TO-APP` and `CON-APP-TO-DB` to free TCAM slots for `CON-APP-AUDIT`.',
            isSafe: false,
            feedback:
              'Outage-inducing: breaks primary production ERP tiers while leaving the bloated `24 x 18 x 120` matrix intact.'
          }
        ],
        preconditions: [
          'Capture `show zoning-rule` and `show system internal policy-mgr stats` across all `Pod 1` leaves (`111–116`) to identify top rule-consuming contracts before pruning.',
          'Remember that `FX3` Policy Compression (`no-stats` / `enable policy-compression`) disables per-rule hit counters for compressed rules—confirm telemetry requirements first.'
        ],
        riskWarning:
          'Never leave any leaf above `85%` Policy TCAM utilization; hitting `100%` causes arbitrary policy omissions on new contracts or endpoint moves (`F1526`) even when APIC GUI displays green.',
        fixCommands:
          '! 1) Identify top TCAM consumers via APIC/leaf:\n' +
          'ALPHA-LEAF-101# show zoning-rule | wc -l\n' +
          '! 2) Consolidate individual port entries into ranges (e.g., 1024-65535 or grouped subjects),\n' +
          '!    enable Policy Compression (no-stats) on high-fanout vzSubj where hit counters are not needed,\n' +
          '!    or migrate broad shared matrix consumers to vzAny:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/brc-CON-MATRIX/subj-SUBJ-BULK.json \\\n' +
          '  -d \'{"vzSubj":{"attributes":{"consMatchT":"AtleastOne","provMatchT":"AtleastOne"}}}\'',
        rollbackCommands:
          '! Restore individual filter entries from Git/APIC config snapshot if specific granular hit-counting is required on a smaller subset',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# vsh_lc -c "show platform internal hal health-stats" | grep -i "Policy TCAM"\n' +
          'Policy TCAM Used: 18420 / 65536 (28.1%)\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 9200\n' +
          'Rule 4145: SrcEPG 16386 -> DstEPG 16390  Filter: dst_port 9200  OperSt: enabled',
        preventionSummary:
          'Monitor `Policy TCAM` utilization on every leaf (alert threshold `75%`) and enforce contract-expansion budgets (`consumers * providers * filters`) in CI.'
      }
    },
    uk: {
      title: 'Зміни контрактів коректно відображаються в GUI APIC, але нові пари мікросегментованих EPG не програмуються на ALPHA-LEAF-101',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після того як автоматизація завантажила велику матрицю контрактів (`24` consumer EPG x `18` provider EPG x `120` фільтрів) у `TEN-PRODUCTION`, чинні потоки `CON-WEB-TO-APP` працюють, але новий контракт `CON-APP-AUDIT` (`TCP/9200`) між `EPG-APP` та `EPG-AUDIT` не пропускає трафік, а APIC піднімає апаратні помилки розгортання на `ALPHA-LEAF-101`.',
        reportedTopology:
          '`APIC-ALPHA-01` (`CON-APP-AUDIT` `formed`) -> `ALPHA-LEAF-101/102` (`N9K-C93180YC-FX3`, `VRF-PROD`) -> `EPG-APP` (`10.102.1.21`) -> `EPG-AUDIT` (`10.104.1.55`).',
        initialConstraints:
          'Не перезавантажуйте `ALPHA-LEAF-101` і не видаляйте робочі правила `CON-WEB-TO-APP` / `CON-APP-TO-DB`.'
      },
      stage2Probes: [
        {
          id: 'aci397-p1',
          label: 'Перевірити `show zoning-rule` для `CON-APP-AUDIT`, заповнення Policy-CAM у `vsh_lc` і помилку `F1526` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): матриця `24 x 18 x 120` без стиснення політик або консолідації розгорнулася у `>65 000` записів `actrlRule`, заповнивши Policy TCAM на `ALPHA-LEAF-101` на `100%` (`F1526`). У логічній моделі APIC контракт присутній, але в залізо правило `TCP/9200` не поміщається.'
        },
        {
          id: 'aci397-p2',
          label: 'Перевірити логічний обʼєкт `CON-APP-AUDIT` у `APIC-ALPHA-01`',
          analysis:
            'Підтверджує коректність логічної моделі APIC; розрив виникає на рівні апаратної ємності Policy-CAM leaf.'
        },
        {
          id: 'aci397-p3',
          label: 'Перевірити вивчення endpoint `10.104.1.55` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): таблиця endpoint не використовує Policy TCAM.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci397-h1',
          label: 'Надмірна матриця контрактів вичерпала Policy TCAM (`65534/65536`, `F1526`) на `ALPHA-LEAF-101`, заблокувавши запис правил `zoning-rule` для `CON-APP-AUDIT` попри їхню видимість у GUI APIC.',
          feedback:
            'Підтверджено: `Policy TCAM Used: 65534 / 65536 (100% FULL)` та `F1526`, а `TCP/9200` відсутній у `show zoning-rule`.'
        },
        {
          id: 'aci397-h2',
          label: '`CON-APP-AUDIT` створили зі `scope: global` замість `context`.',
          feedback:
            'Спростовано: `moquery` показує `scope: context`, а `F1526` прямо повідомляє про вичерпання Policy CAM.'
        },
        {
          id: 'aci397-h3',
          label: 'Endpoint `10.104.1.55` в `EPG-AUDIT` не вивчився на `ALPHA-LEAF-101`.',
          feedback:
            'Спростовано: `show endpoint ip 10.104.1.55` показує локальний запис на `eth1/6`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci397-a1',
            label: 'Консолідувати надлишкову матрицю контрактів (обʼєднати фільтри в діапазони портів, увімкнути Policy Compression / `no-stats` або перевести масові звʼязки на `vzAny`/`ESG`), знизивши утилізацію Policy TCAM нижче `75%`.',
            feedback:
              'Затверджене детерміноване виправлення: зменшує кількість розгорнутих правил TCAM у десятки разів, звільняючи місце для негайного програмування `CON-APP-AUDIT`.'
          },
          {
            id: 'aci397-a2',
            label: 'Перезавантажити `ALPHA-LEAF-101` для очищення памʼяті Policy TCAM.',
            feedback:
              'Порушує обмеження та марно: після завантаження APIC знову заповнить TCAM тими самими `>65 536` правилами.'
          },
          {
            id: 'aci397-a3',
            label: 'Видалити `CON-WEB-TO-APP` і `CON-APP-TO-DB`, щоб звільнити слоти TCAM для `CON-APP-AUDIT`.',
            feedback:
              'Спричинить аварію: покладе продакшн-рівні ERP, не вирішуючи причину роздуття матриці.'
          }
        ],
        preconditions: [
          'Зберіть статистику `show zoning-rule` і `policy-mgr stats` на всіх leaf `Pod 1` (`111–116`), щоб виявити найбільших споживачів TCAM.',
          'Памʼятайте, що увімкнення Policy Compression (`no-stats`) вимикає по-правилові лічильники влучень; узгодьте вимоги моніторингу.'
        ],
        riskWarning:
          'Не допускайте заповнення Policy TCAM вище `85%` на жодному leaf — при `100%` нові контракти й переміщення endpoint тихо не програмуються (`F1526`).',
        preventionSummary:
          'Налаштуйте моніторинг Policy TCAM (алерт при `75%`) та запровадьте бюджет розширення контрактів (`consumers * providers * filters`) у CI.'
      }
    },
    pl: {
      title: 'Zmiany kontraktów są widoczne w GUI APIC, lecz nowe pary mikrosegmentowanych EPG nie programują się na ALPHA-LEAF-101',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po wgraniu przez skrypt dużej macierzy kontraktów (`24` EPG konsumentów x `18` EPG dostawców x `120` filtrów) do `TEN-PRODUCTION`, istniejący ruch `CON-WEB-TO-APP` działa, ale nowy kontrakt `CON-APP-AUDIT` (`TCP/9200`) między `EPG-APP` i `EPG-AUDIT` nie przepuszcza ruchu, a APIC zgłasza błędy sprzętowe na `ALPHA-LEAF-101`.',
        reportedTopology:
          '`APIC-ALPHA-01` (`CON-APP-AUDIT` `formed`) -> `ALPHA-LEAF-101/102` (`N9K-C93180YC-FX3`, `VRF-PROD`) -> `EPG-APP` (`10.102.1.21`) -> `EPG-AUDIT` (`10.104.1.55`).',
        initialConstraints:
          'Nie restartuj `ALPHA-LEAF-101` i nie usuwaj aktywnych reguł produkcyjnych `CON-WEB-TO-APP` / `CON-APP-TO-DB`.'
      },
      stage2Probes: [
        {
          id: 'aci397-p1',
          label: 'Sprawdź `show zoning-rule` dla `CON-APP-AUDIT`, zajętość Policy-CAM w `vsh_lc` oraz błąd `F1526` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): macierz `24 x 18 x 120` bez kompresji polityk ani konsolidacji wygenerowała `>65 000` wpisów `actrlRule`, zapełniając Policy TCAM na `ALPHA-LEAF-101` w `100%` (`F1526`). W modelu logicznym APIC kontrakt istnieje, lecz w sprzęcie nie mieści się reguła `TCP/9200`.'
        },
        {
          id: 'aci397-p2',
          label: 'Sprawdź logiczny obiekt `CON-APP-AUDIT` w `APIC-ALPHA-01`',
          analysis:
            'Potwierdza poprawność modelu logicznego APIC; problem leży po stronie pojemności sprzętowej Policy-CAM przełącznika leaf.'
        },
        {
          id: 'aci397-p3',
          label: 'Zweryfikuj wpis endpointu `10.104.1.55` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): nauka endpointów nie korzysta z Policy TCAM.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci397-h1',
          label: 'Rozrośnięta macierz kontraktów wyczerpała Policy TCAM (`65534/65536`, `F1526`) na `ALPHA-LEAF-101`, uniemożliwiając zapis reguł `zoning-rule` dla `CON-APP-AUDIT` mimo ich widoczności w GUI APIC.',
          feedback:
            'Potwierdzone: `Policy TCAM Used: 65534 / 65536 (100% FULL)` oraz `F1526`, a `TCP/9200` brak w `show zoning-rule`.'
        },
        {
          id: 'aci397-h2',
          label: '`CON-APP-AUDIT` został przypisany ze `scope: global` zamiast `context`.',
          feedback:
            'Obalone: `moquery` wykazuje `scope: context`, a `F1526` wprost raportuje wyczerpanie Policy CAM.'
        },
        {
          id: 'aci397-h3',
          label: 'Endpoint `10.104.1.55` w `EPG-AUDIT` nie został nauczony na `ALPHA-LEAF-101`.',
          feedback:
            'Obalone: `show endpoint ip 10.104.1.55` pokazuje lokalny wpis na `eth1/6`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci397-a1',
            label: 'Skonsoliduj nadmiarową macierz kontraktów (połącz filtry w zakresy portów, włącz Policy Compression / `no-stats` lub zastosuj `vzAny`/`ESG` dla usług współdzielonych), obniżając zużycie Policy TCAM poniżej `75%`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: redukuje liczbę reguł TCAM o rząd wielkości, odblokowując natychmiastową instalację `CON-APP-AUDIT`.'
          },
          {
            id: 'aci397-a2',
            label: 'Zrestartuj `ALPHA-LEAF-101`, aby wyczyścić pamięć Policy TCAM.',
            feedback:
              'Narusza ograniczenie i nie działa: po starcie APIC ponownie wypchnie te same `>65 536` reguł do Policy TCAM.'
          },
          {
            id: 'aci397-a3',
            label: 'Usuń `CON-WEB-TO-APP` i `CON-APP-TO-DB`, aby zwolnić miejsce w TCAM dla `CON-APP-AUDIT`.',
            feedback:
              'Powoduje awarię: przerywa produkcyjny ruch ERP, nie rozwiązując przepełnienia wywołanego przez macierz.'
          }
        ],
        preconditions: [
          'Zbierz statystyki `show zoning-rule` i `policy-mgr stats` na wszystkich przełącznikach leaf `Pod 1` (`111–116`), aby wskazać największe kontrakty.',
          'Pamiętaj, że Policy Compression (`no-stats`) wyłącza liczniki trafień per reguła; uzgodnij to z wymaganiami audytu.'
        ],
        riskWarning:
          'Nigdy nie utrzymuj zużycia Policy TCAM powyżej `85%` — przy `100%` nowe kontrakty i ruchy endpointów są cicho pomijane (`F1526`), mimo że GUI APIC świeci na zielono.',
        preventionSummary:
          'Monitoruj zajętość Policy TCAM na każdym leaf (alert przy `75%`) i wprowadź w CI limit iloczynu reguł (`consumers * providers * filters`).'
      }
    }
  });

  // 398. Contract: uSeg / ESG wrong attribute classification
  addSim({
    id: 'aci-sim-398',
    en: {
      title: 'Migrated ERP Payment VM Placed Into ESG-PAYMENT Drops All Database Access Despite Valid CON-APP-TO-DB Contract',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'To tighten zero-trust segmentation in `TEN-PRODUCTION` (`APIC 6.0`), an architect migrated a payment application VM (`10.102.1.60/24`, `vlan-102`) from `EPG-APP` into a new Endpoint Security Group `ESG-PAYMENT` (`VRF-PROD`) wired to `CON-APP-TO-DB`. Immediately after the change, `10.102.1.60` loses `TCP/5432` to `EPG-DB` (`10.103.1.25`), while `10.102.1.21` in `EPG-APP` continues working.',
        reportedTopology:
          '`VRF-PROD` (`BD-APP-102`): `ESG-PAYMENT` (`CON-APP-TO-DB` Consumer, expected `10.102.1.60/32`) -> `EPG-DB` (`10.103.1.25`, `CON-APP-TO-DB` Provider).',
        initialConstraints:
          'Do not revert `10.102.1.60` permanently back to `EPG-APP` or disable `VRF-PROD` contract enforcement.'
      },
      stage2Probes: [
        {
          id: 'aci398-p1',
          label: 'Inspect `fvESg` selectors (`fvIpAttr` / `fvTagSelector`) on `ESG-PAYMENT` and check `show endpoint ip 10.102.1.60` on `ALPHA-LEAF-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvIpAttr -f \'fv.IpAttr.dn*"ESG-PAYMENT"\'\nAPIC-ALPHA-01# moquery -c fvESg -f \'fv.ESg.name=="ESG-PAYMENT"\' | egrep "name|pcTag|matchT"\nALPHA-LEAF-101# show endpoint ip 10.102.1.60 detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvIpAttr -f \'fv.IpAttr.dn*"ESG-PAYMENT"\'\n' +
            'dn: uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/esg-ESG-PAYMENT/ipattr-pay-vm\n' +
            'ip: 10.102.1.60/32   state: formed\n' +
            '! Wait: check BD-APP-102 and ESG-PAYMENT pcTag on leaf:\n' +
            'ALPHA-LEAF-101# show endpoint ip 10.102.1.60 detail\n' +
            'IP: 10.102.1.60  MAC: 0050.5688.1060  EPG: EPG-APP (pcTag 16386)  [NOT classified into ESG-PAYMENT!]\n' +
            'APIC-ALPHA-01# moquery -c fvRsScope -f \'fv.RsScope.dn*"ESG-PAYMENT"\'\n' +
            'tDn: uni/tn-TEN-PRODUCTION/ctx-VRF-DEV   [Wrong VRF scope on ESG-PAYMENT!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `ESG-PAYMENT` has a valid `fvIpAttr` (`10.102.1.60/32`), EXCEPT its `fvRsScope` (VRF binding) points to `VRF-DEV` instead of `VRF-PROD`! Because ESG IP/MAC/Tag selectors only classify endpoints whose BD resides in the ESG\'s assigned VRF, `10.102.1.60` stayed classified under `EPG-APP` (`pcTag 16386`) and never inherited `ESG-PAYMENT`\'s `pcTag` or contract (and note: if `CON-APP-TO-DB` was moved off `EPG-APP` or `ESG-PAYMENT` was meant to be an isolated tier, `10.102.1.60` uses `EPG-APP` / or if `EPG-APP` lost access to a new DB tier, `ESG-PAYMENT` failed to match).'
        },
        {
          id: 'aci398-p2',
          label: 'Inspect `show zoning-rule` for `ESG-PAYMENT` `pcTag` inside `VRF-PROD` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -i "ESG"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! Zero ESG-PAYMENT rules in VRF-PROD scope 2818049 (ESG-PAYMENT compiled under VRF-DEV scope!)',
          analysis:
            'Confirms `ESG-PAYMENT` compiled into `VRF-DEV` instead of `VRF-PROD`, so `10.102.1.60` inside `BD-APP-102` (`VRF-PROD`) never matched the IP selector.'
        },
        {
          id: 'aci398-p3',
          label: 'Verify `APIC 6.0` ESG-to-EPG compatibility matrix (`fvESg` <-> `fvAEPg` in same VRF)',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# show version | head -n 4',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC Version: 6.0(4c)  [ESG-to-EPG contracts in same VRF supported]',
          analysis:
            'Low-signal detour (+5 min MTTR): APIC `6.0(4c)` supports ESG-to-EPG contracts inside the same VRF (`DOC_RELEASE_DEPENDENT` note: ESG-to-EPG requires APIC `5.2+` and same VRF scope or global); the issue is the wrong `fvRsScope` VRF on `ESG-PAYMENT`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci398-h1',
          label: '`ESG-PAYMENT` `fvRsScope` is bound to `VRF-DEV` instead of `VRF-PROD`, so its IP selector `10.102.1.60/32` fails to classify the VM inside `BD-APP-102` (`VRF-PROD`) and never receives `ESG-PAYMENT` contracts.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvRsScope` points to `VRF-DEV` while `10.102.1.60` sits in `BD-APP-102` (`VRF-PROD`), leaving `10.102.1.60` stuck in `EPG-APP` (`pcTag 16386`).'
        },
        {
          id: 'aci398-h2',
          label: 'APIC `6.0(4c)` cannot enforce contracts between an `ESG` and a traditional `EPG`.',
          isCorrect: false,
          feedback:
            'Disproved: APIC `5.2+` / `6.0(4c)` supports `ESG`-to-`EPG` contracts within the matching VRF (`fvRsScope`).'
        },
        {
          id: 'aci398-h3',
          label: '`fvIpAttr` requires a `/24` prefix rather than a `/32` host IP.',
          isCorrect: false,
          feedback:
            'Disproved: `/32` host IP selectors are standard and valid for ESG IP-based classification.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci398-a1',
            label: 'Recreate/update `ESG-PAYMENT` with `fvRsScope` pointing to `TEN-PRODUCTION/ctx-VRF-PROD`, keep `fvIpAttr` `10.102.1.60/32`, bind `CON-APP-TO-DB` (and `CON-WEB-TO-APP` if needed) on `ESG-PAYMENT`, and verify `show endpoint ip 10.102.1.60 detail` classifies into `ESG-PAYMENT`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns `ESG-PAYMENT` VRF scope with `BD-APP-102` (`VRF-PROD`), enabling leaf IP classification of `10.102.1.60/32` into `ESG-PAYMENT` and restoring `TCP/5432` to `EPG-DB`.'
          },
          {
            id: 'aci398-a2',
            label: 'Change `BD-APP-102` `fvRsCtx` to `VRF-DEV` to match `ESG-PAYMENT`.',
            isSafe: false,
            feedback:
              'Catastrophic: moves the entire production App Bridge Domain (`10.102.1.0/24`) out of `VRF-PROD`, breaking `EPG-APP` and `EPG-WEB`.'
          },
          {
            id: 'aci398-a3',
            label: 'Change `ESG-PAYMENT` `fvIpAttr` to `0.0.0.0/0` inside `VRF-DEV`.',
            isSafe: false,
            feedback:
              'Ineffective and overly broad: an ESG in `VRF-DEV` still never matches endpoints in `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Verify `ESG-PAYMENT` is not sharing `10.102.1.60/32` with any higher-precedence ESG selector in `VRF-PROD`.',
          'Note that `fvRsScope` on an existing `fvESg` is immutable in some APIC releases—if rejected on POST, recreate `ESG-PAYMENT` cleanly under `VRF-PROD` in a staged edit.'
        ],
        riskWarning:
          'Once `ESG-PAYMENT` activates in `VRF-PROD`, `10.102.1.60` switches `pcTag` from `EPG-APP` to `ESG-PAYMENT`—ensure `ESG-PAYMENT` carries ALL contracts `10.102.1.60` still requires (e.g., `CON-WEB-TO-APP`, `CON-SHARED-DNS-AD`), not only `CON-APP-TO-DB`.',
        fixCommands:
          '! Bind ESG-PAYMENT fvRsScope to TEN-PRODUCTION/VRF-PROD (recreate ESG if fvRsScope is immutable):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/esg-ESG-PAYMENT.json \\\n' +
          '  -d \'{"fvESg":{"attributes":{"name":"ESG-PAYMENT"},"children":[{"fvRsScope":{"attributes":{"tnFvCtxName":"VRF-PROD"}}},{"fvIpAttr":{"attributes":{"name":"pay-vm","ip":"10.102.1.60/32"}}},{"fvRsCons":{"attributes":{"tnVzBrCPName":"CON-APP-TO-DB"}}}]}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/esg-ESG-PAYMENT.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.102.1.60 detail | grep -E "IP|EPG|ESG"\n' +
          'IP: 10.102.1.60  EPG: EPG-APP  ESG: ESG-PAYMENT (pcTag 16410)\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 16410\n' +
          'Rule 4150: SrcEPG 16410 (ESG-PAYMENT) -> DstEPG 16387 (EPG-DB)  Filter: dst_port 5432  OperSt: enabled',
        preventionSummary:
          'Enforce CI validation checking that every `fvESg` `fvRsScope` matches the VRF of its target workloads (`VRF-PROD`) and carries the baseline contract set.'
      }
    },
    uk: {
      title: 'Мігрована ВМ платежів у ESG-PAYMENT втрачає доступ до БД попри чинний контракт CON-APP-TO-DB',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Для посилення мікросегментації в `TEN-PRODUCTION` (`APIC 6.0`) архітектор переніс ВМ оплати (`10.102.1.60/24`, `vlan-102`) з `EPG-APP` до нової Endpoint Security Group `ESG-PAYMENT` (`VRF-PROD`) із контрактом `CON-APP-TO-DB`. Одразу після цього `10.102.1.60` втратив `TCP/5432` до `EPG-DB` (`10.103.1.25`), тоді як `10.102.1.21` в `EPG-APP` працює.',
        reportedTopology:
          '`VRF-PROD` (`BD-APP-102`): `ESG-PAYMENT` (`CON-APP-TO-DB` Consumer, очікувано `10.102.1.60/32`) -> `EPG-DB` (`10.103.1.25`, `CON-APP-TO-DB` Provider).',
        initialConstraints:
          'Не повертайте `10.102.1.60` постійно до `EPG-APP` і не вимикайте контроль контрактів у `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci398-p1',
          label: 'Перевірити селектори (`fvIpAttr`), привʼязку VRF (`fvRsScope`) на `ESG-PAYMENT` та `show endpoint ip 10.102.1.60 detail` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `fvIpAttr` (`10.102.1.60/32`) налаштований, але `fvRsScope` у `ESG-PAYMENT` вказує на `VRF-DEV` замість `VRF-PROD`! Через невідповідність VRF селектор не класифікує `10.102.1.60` у `BD-APP-102` (`VRF-PROD`), залишаючи його з `pcTag` `EPG-APP`.'
        },
        {
          id: 'aci398-p2',
          label: 'Перевірити `show zoning-rule` для `ESG-PAYMENT` у `VRF-PROD` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що `ESG-PAYMENT` скомпілювався у `VRF-DEV` замість `VRF-PROD`, і не має правил у `scope 2818049`.'
        },
        {
          id: 'aci398-p3',
          label: 'Перевірити матрицю сумісності `ESG`-до-`EPG` для версії APIC `6.0(4c)`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): APIC `6.0(4c)` підтримує контракти `ESG`-до-`EPG` у спільному VRF; проблема в хибному `fvRsScope`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci398-h1',
          label: '`fvRsScope` у `ESG-PAYMENT` привʼязано до `VRF-DEV` замість `VRF-PROD`, через що IP-селектор `10.102.1.60/32` не класифікує ВМ у `BD-APP-102` (`VRF-PROD`).',
          feedback:
            'Підтверджено: `fvRsScope` вказує на `VRF-DEV`, поки `10.102.1.60` працює в `BD-APP-102` (`VRF-PROD`).'
        },
        {
          id: 'aci398-h2',
          label: 'APIC `6.0(4c)` не підтримує контракти між `ESG` та звичайним `EPG`.',
          feedback:
            'Спростовано: APIC `5.2+` / `6.0(4c)` підтримує контракти `ESG`-до-`EPG` у межах одного VRF.'
        },
        {
          id: 'aci398-h3',
          label: '`fvIpAttr` вимагає префікс `/24` замість хостового `/32`.',
          feedback:
            'Спростовано: селектори `/32` є стандартними для точної класифікації окремих ВМ у ESG.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci398-a1',
            label: 'Перестворити/оновити `ESG-PAYMENT` із `fvRsScope` на `TEN-PRODUCTION/ctx-VRF-PROD`, зберегти `fvIpAttr` `10.102.1.60/32` та контракт `CON-APP-TO-DB` і перевірити класифікацію в `show endpoint`.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує VRF-область `ESG-PAYMENT` із `BD-APP-102` (`VRF-PROD`), активуючи класифікацію `10.102.1.60/32` і доступ `TCP/5432` до `EPG-DB`.'
          },
          {
            id: 'aci398-a2',
            label: 'Перепривʼязати `BD-APP-102` до `VRF-DEV` під `ESG-PAYMENT`.',
            feedback:
              'Катастрофічно: виводить весь продакшн `BD-APP-102` з `VRF-PROD`, ламаючи `EPG-APP` і `EPG-WEB`.'
          },
          {
            id: 'aci398-a3',
            label: 'Змінити `fvIpAttr` у `ESG-PAYMENT` на `0.0.0.0/0` у `VRF-DEV`.',
            feedback:
              'Неефективно: ESG у `VRF-DEV` ніколи не класифікуватиме хости в `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Перевірте, що `10.102.1.60/32` не перехоплюється пріоритетнішим селектором ESG у `VRF-PROD`.',
          'Врахуйте, що `fvRsScope` на існуючому `fvESg` буває незмінним — перестворіть `ESG-PAYMENT` під `VRF-PROD`, якщо APIC відхилить зміну на льоту.'
        ],
        riskWarning:
          'Після активації `ESG-PAYMENT` у `VRF-PROD` хост `10.102.1.60` змінить свій `pcTag` з `EPG-APP` на `ESG-PAYMENT` — переконайтеся, що `ESG-PAYMENT` має ВСІ потрібні контракти (`CON-WEB-TO-APP`, `CON-SHARED-DNS-AD`, `CON-APP-TO-DB`).',
        preventionSummary:
          'Додайте до CI перевірку, що `fvRsScope` кожного `fvESg` збігається з VRF цільового Bridge Domain (`VRF-PROD`) і наслідує базовий набір контрактів.'
      }
    },
    pl: {
      title: 'Zmigrowana maszyna VM płatności w ESG-PAYMENT traci dostęp do bazy danych mimo aktywnego kontraktu CON-APP-TO-DB',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'W celu zaostrzenia mikrosegmentacji w `TEN-PRODUCTION` (`APIC 6.0`) architekt przeniósł VM płatniczą (`10.102.1.60/24`, `vlan-102`) z `EPG-APP` do nowej grupy Endpoint Security Group `ESG-PAYMENT` (`VRF-PROD`) z kontraktem `CON-APP-TO-DB`. Natychmiast po zmianie `10.102.1.60` stracił dostęp `TCP/5432` do `EPG-DB` (`10.103.1.25`), podczas gdy `10.102.1.21` w `EPG-APP` działa.',
        reportedTopology:
          '`VRF-PROD` (`BD-APP-102`): `ESG-PAYMENT` (`CON-APP-TO-DB` Consumer, oczekiwane `10.102.1.60/32`) -> `EPG-DB` (`10.103.1.25`, `CON-APP-TO-DB` Provider).',
        initialConstraints:
          'Nie cofaj na stałe `10.102.1.60` do `EPG-APP` ani nie wyłączaj egzekwowania kontraktów w `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci398-p1',
          label: 'Sprawdź selektory (`fvIpAttr`), zakres VRF (`fvRsScope`) w `ESG-PAYMENT` oraz `show endpoint ip 10.102.1.60 detail` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): selektor `fvIpAttr` (`10.102.1.60/32`) istnieje, lecz `fvRsScope` w `ESG-PAYMENT` wskazuje `VRF-DEV` zamiast `VRF-PROD`! Z powodu niezgodności VRF selektor nie klasyfikuje `10.102.1.60` w `BD-APP-102` (`VRF-PROD`), zostawiając go w `EPG-APP`.'
        },
        {
          id: 'aci398-p2',
          label: 'Sprawdź `show zoning-rule` dla `ESG-PAYMENT` w `VRF-PROD` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że `ESG-PAYMENT` skompilował się w `VRF-DEV` zamiast `VRF-PROD`, więc nie ma reguł w zakresie `2818049`.'
        },
        {
          id: 'aci398-p3',
          label: 'Sprawdź macierz zgodności `ESG`-do-`EPG` dla wersji APIC `6.0(4c)`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): APIC `6.0(4c)` obsługuje kontrakty `ESG`-do-`EPG` we wspólnym VRF; przyczyną jest błędny `fvRsScope`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci398-h1',
          label: '`fvRsScope` w `ESG-PAYMENT` przypięto do `VRF-DEV` zamiast `VRF-PROD`, więc selektor IP `10.102.1.60/32` nie klasyfikuje maszyny VM w `BD-APP-102` (`VRF-PROD`).',
          feedback:
            'Potwierdzone: `fvRsScope` wskazuje `VRF-DEV`, podczas gdy `10.102.1.60` znajduje się w `BD-APP-102` (`VRF-PROD`).'
        },
        {
          id: 'aci398-h2',
          label: 'APIC `6.0(4c)` nie obsługuje kontraktów pomiędzy `ESG` a klasycznym `EPG`.',
          feedback:
            'Obalone: APIC `5.2+` / `6.0(4c)` obsługuje kontrakty `ESG`-do-`EPG` w obrębie tego samego VRF.'
        },
        {
          id: 'aci398-h3',
          label: '`fvIpAttr` wymaga prefiksu `/24` zamiast hostowego `/32`.',
          feedback:
            'Obalone: selektory `/32` są standardowe dla pojedynczych obciążeń w ESG.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci398-a1',
            label: 'Odtwórz/zaktualizuj `ESG-PAYMENT` z `fvRsScope` wskazującym `TEN-PRODUCTION/ctx-VRF-PROD`, zachowaj `fvIpAttr` `10.102.1.60/32` i kontrakt `CON-APP-TO-DB`, a następnie zweryfikuj klasyfikację w `show endpoint`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: dopasowuje zakres VRF `ESG-PAYMENT` do `BD-APP-102` (`VRF-PROD`), włączając klasyfikację `10.102.1.60/32` i dostęp `TCP/5432` do `EPG-DB`.'
          },
          {
            id: 'aci398-a2',
            label: 'Przepnij `BD-APP-102` do `VRF-DEV`, aby pasował do `ESG-PAYMENT`.',
            feedback:
              'Katastrofalne: wyprowadza całą produkcyjną warstwę aplikacji z `VRF-PROD`, psując `EPG-APP` i `EPG-WEB`.'
          },
          {
            id: 'aci398-a3',
            label: 'Zmień `fvIpAttr` w `ESG-PAYMENT` na `0.0.0.0/0` w `VRF-DEV`.',
            feedback:
              'Nieskuteczne: ESG z `VRF-DEV` nadal nigdy nie zaklasyfikuje hostów w `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Upewnij się, że `10.102.1.60/32` nie koliduje z innym selektorem ESG o wyższym priorytecie w `VRF-PROD`.',
          'Pamiętaj, że `fvRsScope` na istniejącym `fvESg` bywa niemodyfikowalny — odtwórz `ESG-PAYMENT` pod `VRF-PROD`, jeśli APIC odrzuci zmianę w miejscu.'
        ],
        riskWarning:
          'Po aktywacji `ESG-PAYMENT` w `VRF-PROD` host `10.102.1.60` zmieni `pcTag` z `EPG-APP` na `ESG-PAYMENT` — upewnij się, że `ESG-PAYMENT` ma przypięte WSZYSTKIE wymagane kontrakty (`CON-WEB-TO-APP`, `CON-SHARED-DNS-AD`, `CON-APP-TO-DB`).',
        preventionSummary:
          'Wdróż walidację CI sprawdzającą, czy `fvRsScope` każdego `fvESg` zgadza się z VRF docelowego Bridge Domain (`VRF-PROD`) i zachowuje wymagany zestaw kontraktów.'
      }
    }
  });

  // 399. Contract: Stateful NGFW myth / TCP established bypass
  addSim({
    id: 'aci-sim-399',
    en: {
      title: 'Security Penetration Test Proves EPG-WEB Reaches Restricted EPG-DB Admin Port 22 Despite Only TCP/8443 Being Approved',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'During a purple-team audit in `TEN-PRODUCTION`, testers running `hping3 -A` (TCP packets with the `ACK` flag set) from `EPG-WEB` (`10.101.1.15`) successfully reach `TCP/22` and `TCP/5432` on `EPG-DB` (`10.103.1.25`), bypassing intended perimeter isolation, even though `EPG-WEB` is only supposed to talk `TCP/8443` to `EPG-APP` and never directly to `EPG-DB`.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) -> `VRF-PROD` -> `EPG-DB` (`10.103.1.25`); audited under `CON-WEB-LEGACY` / `CON-AUDIT-RET`.',
        initialConstraints:
          'Preserve legitimate return traffic for approved contracts while eliminating the `ACK`-flag filter bypass immediately.'
      },
      stage2Probes: [
        {
          id: 'aci399-p1',
          label: 'Inspect `vzBrCP` / `vzEntry` (`tcpRules: est`) and `show zoning-rule` between `EPG-WEB` (`16385`) and `EPG-DB` (`16387`)',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385.*16387|16387.*16385"\nAPIC-ALPHA-01# moquery -c vzEntry -f \'vz.Entry.dn*"FLT-RETURN-EST"\' | egrep "prot|sFromPort|dFromPort|tcpRules"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385.*16387"\n' +
            'Rule 4160: SrcEPG 16385 (EPG-WEB) -> DstEPG 16387 (EPG-DB)  Filter: tcp est (any-port)  OperSt: enabled\n' +
            'APIC-ALPHA-01# moquery -c vzEntry -f \'vz.Entry.dn*"FLT-RETURN-EST"\'\n' +
            'prot: tcp  sFromPort: unspecified  dFromPort: unspecified  tcpRules: est',
          analysis:
            'High-signal isolation (+2 min MTTR): an engineer tried to mimic a stateful NGFW by creating a broad `FLT-RETURN-EST` (`unspecified` ports + `tcpRules: est`) attached bidirectionally to `EPG-WEB` and `EPG-DB`! Unlike an NGFW that tracks a 5-tuple state table, ACI `tcpRules: est` is a **stateless TCAM bitmask** matching ANY packet with the TCP `ACK` or `RST` bit set—allowing `hping3 -A` or `ACK`-spoofed packets to reach arbitrary ports like `TCP/22` and `5432`!'
        },
        {
          id: 'aci399-p2',
          label: 'Check whether a Service Graph NGFW (`FW-ALPHA-HA`) is inserted between `EPG-WEB` and `EPG-DB`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c vnsRsGraphAtt -f \'vns.RsGraphAtt.dn*"TEN-PRODUCTION"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'No Mos found for EPG-WEB <-> EPG-DB (direct leaf TCAM forwarding only)',
          analysis:
            'Confirms there is no stateful firewall (`FW-ALPHA-HA`) inspecting `EPG-WEB <-> EPG-DB`; policy relies solely on stateless leaf TCAM contracts.'
        },
        {
          id: 'aci399-p3',
          label: 'Inspect `EPG-DB` `ssh` / `pg_hba.conf` host rules',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'DB-SRV# ss -tlnp | grep -E "22|5432"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'LISTEN 0 128 0.0.0.0:22   LISTEN 0 128 0.0.0.0:5432',
          analysis:
            'Low-signal detour (+5 min MTTR): the DB host listens on `22` and `5432` normally; the fabric failed to block `EPG-WEB -> EPG-DB`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci399-h1',
          label: 'A legacy contract between `EPG-WEB` and `EPG-DB` uses `FLT-RETURN-EST` (`unspecified` ports + `tcpRules: est`); because ACI `est` is a stateless TCAM `ACK`/`RST` flag check rather than a stateful NGFW session table, `hping3 -A` bypasses all port restrictions.',
          isCorrect: true,
          feedback:
            'Confirmed: `Rule 4160` permits `tcp est (any-port)` between `16385` and `16387`, allowing stateless `ACK`-flagged probes directly to `TCP/22` and `5432`.'
        },
        {
          id: 'aci399-h2',
          label: '`ALPHA-LEAF-101` has a hardware TCAM bug failing to match `SYN` vs `ACK` bits.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-LEAF-101` matched the `ACK` bit (`tcpRules: est`) exactly as configured—the architectural mistake was assuming `est` provides stateful NGFW session tracking.'
        },
        {
          id: 'aci399-h3',
          label: '`EPG-WEB` and `EPG-DB` are both members of the `VRF-PROD` Preferred Group.',
          isCorrect: false,
          feedback:
            'Disproved: `EPG-DB` is `exclude`, and `Rule 4160` explicitly shows `FLT-RETURN-EST`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci399-a1',
            label: 'Remove the broad `FLT-RETURN-EST` (`unspecified` port) contract between `EPG-WEB` and `EPG-DB` completely; if any true stateful session inspection is required for restricted flows, route through a stateful NGFW Service Graph (`FW-ALPHA-HA`), and scope all native ACI contracts to exact port pairs (`dFromPort/dToPort` + `revFltPorts`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the stateless `any-port tcp est` bypass immediately while keeping approved port-pinned contracts (`CON-WEB-TO-APP`, `CON-APP-TO-DB`) operational.'
          },
          {
            id: 'aci399-a2',
            label: 'Keep `FLT-RETURN-EST` attached and add `syn` flag denial on top of `unspecified` ports.',
            isSafe: false,
            feedback:
              'Still vulnerable: `hping3 -A` (`ACK` without `SYN`) still matches `tcpRules: est` on `unspecified` ports and probes/bypasses `EPG-DB`!'
          },
          {
            id: 'aci399-a3',
            label: 'Enable `Stateful Inspection` checkbox inside `vzFilter` in APIC.',
            isSafe: false,
            feedback:
              'Non-existent myth: ACI leaf ASICs enforce stateless TCAM ACLs, not a stateful L4 connection table; true stateful inspection requires a Service Graph NGFW (`FW-ALPHA-HA`).'
          }
        ],
        preconditions: [
          'Audit `show zoning-rule` hit counters on `Rule 4160` (`FLT-RETURN-EST`) to verify whether any legitimate application still relies on `EPG-WEB <-> EPG-DB` (it should be zero, as `EPG-WEB` talks only to `EPG-APP`).',
          'If any flow genuinely needs stateful session enforcement, plan a Service Graph PBR insertion via `FW-ALPHA-HA`.'
        ],
        riskWarning:
          'Never deploy `tcpRules: est` paired with `unspecified` ports in a contract—even on `OutTerms` of a scoped contract, always constrain `sFromPort`/`sToPort` (or `dFromPort`/`dToPort`) to the exact approved service port (e.g., `src_port 5432` + `est`).',
        fixCommands:
          '! Remove unsafe FLT-RETURN-EST contract attachment between EPG-WEB and EPG-DB:\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB/rscons-CON-AUDIT-RET.json\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/rsprov-CON-AUDIT-RET.json',
        rollbackCommands:
          '! Never re-attach unspecified-port est filter; if emergency return rule is needed, scope strictly to exact service port + est',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep -E "16385.*16387"\n' +
          '! (empty — zero direct rules between EPG-WEB and EPG-DB)\n' +
          '! Purple-team hping3 -A -p 22 / -p 5432 from EPG-WEB -> EPG-DB: 100% dropped (SECURITY_GROUP_DENY)',
        preventionSummary:
          'Ban `unspecified` port `vzEntry` filters paired with `tcpRules: est` in CI security policy gates, and insert `FW-ALPHA-HA` PBR Service Graphs wherever true stateful L4–L7 inspection is required.'
      }
    },
    uk: {
      title: 'Пентест довів, що EPG-WEB досягає закритого порту 22 в EPG-DB попри дозвіл лише на TCP/8443',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Під час аудиту безпеки в `TEN-PRODUCTION` тестери, надсилаючи з `EPG-WEB` (`10.101.1.15`) пакети `hping3 -A` (TCP із прапорцем `ACK`), успішно проходять до `TCP/22` та `TCP/5432` на `EPG-DB` (`10.103.1.25`), хоча `EPG-WEB` має спілкуватися лише по `TCP/8443` з `EPG-APP` і не повинен мати прямого доступу до `EPG-DB`.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) -> `VRF-PROD` -> `EPG-DB` (`10.103.1.25`); перевірка охоплює `CON-AUDIT-RET`.',
        initialConstraints:
          'Збережіть легітимний зворотний трафік дозволених контрактів і негайно усуньте обхід фільтра через прапорець `ACK`.'
      },
      stage2Probes: [
        {
          id: 'aci399-p1',
          label: 'Перевірити `vzEntry` (`tcpRules: est`) і `show zoning-rule` між `EPG-WEB` (`16385`) та `EPG-DB` (`16387`)',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): інженер намагався імітувати stateful NGFW, створивши широкий фільтр `FLT-RETURN-EST` (`unspecified` порти + `tcpRules: est`). На відміну від NGFW з таблицею станів, `tcpRules: est` в ACI — це **stateless перевірка біта `ACK`/`RST` у TCAM**, яка пропускає будь-який `hping3 -A` трафік на будь-які порти (`22`, `5432`).'
        },
        {
          id: 'aci399-p2',
          label: 'Перевірити, чи вставлено Service Graph NGFW (`FW-ALPHA-HA`) між `EPG-WEB` та `EPG-DB`',
          analysis:
            'Підтверджує відсутність stateful-фаєрвола між `EPG-WEB` і `EPG-DB`; фільтрація виконується виключно stateless TCAM.'
        },
        {
          id: 'aci399-p3',
          label: 'Перевірити відкриті порти `22`/`5432` на сервері `EPG-DB`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сервер штатно слухає ці порти; обхід відбувається саме на рівні контракту фабрики.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci399-h1',
          label: 'Успадкований контракт між `EPG-WEB` і `EPG-DB` використовує `FLT-RETURN-EST` (`unspecified` порти + `tcpRules: est`); оскільки `est` в ACI є stateless перевіркою прапорця `ACK`/`RST`, а не stateful-таблицею NGFW, `hping3 -A` обходить усі порт-обмеження.',
          feedback:
            'Підтверджено: `Rule 4160` пропускає `tcp est (any-port)` між `16385` та `16387`.'
        },
        {
          id: 'aci399-h2',
          label: 'У `ALPHA-LEAF-101` апаратна помилка TCAM, яка плутає біти `SYN` і `ACK`.',
          feedback:
            'Спростовано: комутатор відпрацював `tcpRules: est` точно за конфігурацією — помилка була архітектурною (міф про stateful-контракти).'
        },
        {
          id: 'aci399-h3',
          label: '`EPG-WEB` та `EPG-DB` обидва входять у Preferred Group `VRF-PROD`.',
          feedback:
            'Спростовано: `EPG-DB` виключений (`exclude`), а в `Rule 4160` прямо фігурує `FLT-RETURN-EST`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci399-a1',
            label: 'Повністю видалити широкий контракт `FLT-RETURN-EST` (`unspecified` порти) між `EPG-WEB` та `EPG-DB`; для справжньої stateful-інспекції використовувати Service Graph NGFW (`FW-ALPHA-HA`), а нативні контракти ACI обмежувати точними портами (`dFromPort/dToPort` + `revFltPorts`).',
            feedback:
              'Затверджене детерміноване виправлення: миттєво закриває stateless-обхід через `ACK`-прапорець, не порушуючи робочих порт-фіксованих контрактів.'
          },
          {
            id: 'aci399-a2',
            label: 'Залишити `FLT-RETURN-EST` і додати заборону прапорця `syn` поверх `unspecified` портів.',
            feedback:
              'Уразливість лишається: пакети `hping3 -A` (`ACK` без `SYN`) усе одно збігаються з `tcpRules: est` на будь-якому порті.'
          },
          {
            id: 'aci399-a3',
            label: 'Увімкнути чекбокс `Stateful Inspection` усередині `vzFilter` в APIC.',
            feedback:
              'Неіснуюча функція: ASIC комутаторів leaf виконують stateless TCAM ACL, а не stateful-таблицю сесій.'
          }
        ],
        preconditions: [
          'Перевірте лічильники влучень на `Rule 4160`, щоб упевнитися, що жоден легітимний потік не спирається на прямий звʼязок `EPG-WEB <-> EPG-DB`.',
          'Якщо для певного потоку справді потрібна stateful L4/L7-інспекція, сплануйте вставку Service Graph PBR через `FW-ALPHA-HA`.'
        ],
        riskWarning:
          'Ніколи не поєднуйте `tcpRules: est` із `unspecified` портами — навіть у зворотних фільтрах завжди жорстко фіксуйте порт сервісу (наприклад, `src_port 5432` + `est`).',
        preventionSummary:
          'Забороніть фільтри `vzEntry` з `unspecified` портами + `tcpRules: est` на рівні CI-політик і використовуйте Service Graph `FW-ALPHA-HA` там, де потрібна stateful-інспекція.'
      }
    },
    pl: {
      title: 'Test penetracyjny wykazał, że EPG-WEB osiąga zablokowany port 22 w EPG-DB mimo dopuszczenia jedynie TCP/8443',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas audytu bezpieczeństwa w `TEN-PRODUCTION` testerzy wysyłający z `EPG-WEB` (`10.101.1.15`) pakiety `hping3 -A` (TCP z flagą `ACK`) bez przeszkód docierają na `TCP/22` i `TCP/5432` w `EPG-DB` (`10.103.1.25`), mimo że `EPG-WEB` powinien rozmawiać tylko na `TCP/8443` z `EPG-APP` i nigdy bezpośrednio z `EPG-DB`.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) -> `VRF-PROD` -> `EPG-DB` (`10.103.1.25`); w ramach audytu `CON-AUDIT-RET`.',
        initialConstraints:
          'Zachowaj poprawny ruch powrotny dla zatwierdzonych kontraktów i natychmiast wyeliminuj obejście filtra przez flagę `ACK`.'
      },
      stage2Probes: [
        {
          id: 'aci399-p1',
          label: 'Sprawdź `vzEntry` (`tcpRules: est`) oraz `show zoning-rule` między `EPG-WEB` (`16385`) a `EPG-DB` (`16387`)',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): inżynier próbował naśladować stanowy NGFW szerokim filtrem `FLT-RETURN-EST` (porty `unspecified` + `tcpRules: est`). W przeciwieństwie do NGFW ze stanową tablicą sesji, `tcpRules: est` w ACI jest **bezstanową maską bitów `ACK`/`RST` w TCAM**, przepuszczającą dowolny pakiet `hping3 -A` na każdy port (`22`, `5432`).'
        },
        {
          id: 'aci399-p2',
          label: 'Sprawdź, czy między `EPG-WEB` a `EPG-DB` działa Service Graph NGFW (`FW-ALPHA-HA`)',
          analysis:
            'Potwierdza brak zapory stanowej między `EPG-WEB` i `EPG-DB`; ruch filtruje wyłącznie bezstanowy TCAM.'
        },
        {
          id: 'aci399-p3',
          label: 'Sprawdź otwarte porty `22`/`5432` na hoście `EPG-DB`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): serwer bazy danych normalnie nasłuchuje na tych portach; obejście wynika z reguły fabric.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci399-h1',
          label: 'Kontrakt między `EPG-WEB` i `EPG-DB` używa `FLT-RETURN-EST` (porty `unspecified` + `tcpRules: est`); ponieważ `est` w ACI to bezstanowe sprawdzenie bitów `ACK`/`RST`, a nie stanowa tabela NGFW, `hping3 -A` omija wszelkie ograniczenia portów.',
          feedback:
            'Potwierdzone: `Rule 4160` zezwala na `tcp est (any-port)` między `16385` a `16387`.'
        },
        {
          id: 'aci399-h2',
          label: 'Na `ALPHA-LEAF-101` wystąpił błąd sprzętowy TCAM mylący bity `SYN` i `ACK`.',
          feedback:
            'Obalone: przełącznik zrealizował `tcpRules: est` dokładnie według konfiguracji — błędem było założenie stanowości kontraktów ACI.'
        },
        {
          id: 'aci399-h3',
          label: '`EPG-WEB` i `EPG-DB` należą wspólnie do Preferred Group w `VRF-PROD`.',
          feedback:
            'Obalone: `EPG-DB` jest wykluczony (`exclude`), a `Rule 4160` wprost wskazuje `FLT-RETURN-EST`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci399-a1',
            label: 'Usuń całkowicie szeroki kontrakt `FLT-RETURN-EST` (porty `unspecified`) między `EPG-WEB` a `EPG-DB`; tam, gdzie potrzebna jest inspekcja stanowa, użyj Service Graph NGFW (`FW-ALPHA-HA`), a natywne kontrakty ACI ogranicz do konkretnych portów (`dFromPort/dToPort` + `revFltPorts`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast likwiduje bezstanowe obejście flagą `ACK`, nie naruszając zatwierdzonych kontraktów.'
          },
          {
            id: 'aci399-a2',
            label: 'Zostaw `FLT-RETURN-EST` i dodaj blokadę flagi `syn` dla portów `unspecified`.',
            feedback:
              'Nadal podatne: pakiety `hping3 -A` (`ACK` bez `SYN`) nadal pasują do `tcpRules: est` na dowolnym porcie.'
          },
          {
            id: 'aci399-a3',
            label: 'Włącz opcję `Stateful Inspection` wewnątrz `vzFilter` w APIC.',
            feedback:
              'Mit: układy ASIC przełączników leaf realizują bezstanowe listy ACL w TCAM, a nie stanową tablicę połączeń.'
          }
        ],
        preconditions: [
          'Sprawdź liczniki trafień dla `Rule 4160`, aby potwierdzić brak uprawnionego ruchu bezpośredniego `EPG-WEB <-> EPG-DB`.',
          'Jeśli którykolwiek przepływ wymaga stanowej kontroli L4/L7, zaplanuj wstawienie Service Graph PBR przez `FW-ALPHA-HA`.'
        ],
        riskWarning:
          'Nigdy nie łącz `tcpRules: est` z portami `unspecified` — nawet w regułach powrotnych zawsze zawężaj filtr do konkretnego portu usługi (np. `src_port 5432` + `est`).',
        preventionSummary:
          'Zablokuj w bramkach bezpieczeństwa CI filtry `vzEntry` z portami `unspecified` + `tcpRules: est` i wdrażaj Service Graph `FW-ALPHA-HA` tam, gdzie wymagana jest stanowość.'
      }
    }
  });

  // 400. Endpoint Learning & Forwarding: VM vMotion bounce/stale EP without GARP
  addSim({
    id: 'aci-sim-400',
    en: {
      title: 'App VM Becomes Unreachable for Several Minutes Immediately After Live vMotion Between ESXi Racks',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Whenever an `EPG-APP` virtual machine (`10.102.1.44`, `MAC 0050.5688.4400`) live-migrates from ESXi host `ESX-01` (connected to `ALPHA-LEAF-101/102`) to `ESX-03` (connected to `ALPHA-LEAF-103/104`), external and intra-fabric traffic to `10.102.1.44` blackholes for 3–5 minutes until either the VM sends outbound packets or an admin pings the gateway from VM console.',
        reportedTopology:
          'VM (`10.102.1.44`) moves `ESX-01` (`Node 111/112` vPC) -> `ESX-03` (`Node 113/114` vPC); `BD-APP-102` (`10.102.1.1/24`, `VRF-PROD`).',
        initialConstraints:
          'Do not disable vMotion across `VCENTER-ALPHA-01` or reduce fabric EP retention below `300s`.'
      },
      stage2Probes: [
        {
          id: 'aci400-p1',
          label: 'Compare `show endpoint ip 10.102.1.44` on `ALPHA-LEAF-101`, `ALPHA-LEAF-103`, and `ALPHA-SPINE-101` COOP right after vMotion',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.102.1.44 detail\nALPHA-LEAF-103# show endpoint ip 10.102.1.44 detail\nALPHA-SPINE-101# show coop internal info ip-db | grep -A2 10.102.1.44\nAPIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | egrep "epMoveDetectMode|arpFlood"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show endpoint ip 10.102.1.44 detail\n' +
            'MAC: 0050.5688.4400  IP: 10.102.1.44  Flags: L (Local)  If: Po20 (ESX-01)   [STALE!]\n' +
            'ALPHA-LEAF-103# show endpoint ip 10.102.1.44 detail\n' +
            '! (empty — ESX-03 / VM emitted zero GARP/RARP upon vMotion completion!)\n' +
            'ALPHA-SPINE-101# show coop internal info ip-db | grep -A2 10.102.1.44\n' +
            'IP: 10.102.1.44  TEP: 10.0.16.100 (vPC-111-112)   [Still points to Node 111/112!]\n' +
            'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\'\n' +
            'epMoveDetectMode: (empty — GARP-based EP Move Detection disabled!)   arpFlood: no',
          analysis:
            'High-signal isolation (+2 min MTTR): after vMotion onto `ESX-03` (`Node 113/114`), the quiet VM sends no traffic or `ESX-03` DVS `Notify Switches` is disabled (no RARP/GARP), AND `BD-APP-102` lacks `GARP-based EP Move Detection` (`epMoveDetectMode: garp`) and `arpFlood: yes`. Consequently `Node 111/112` and Spine COOP continue holding the stale local EP on `Po20`, blackholing packets arriving at `Node 111/112` where the VM is no longer present.'
        },
        {
          id: 'aci400-p2',
          label: 'Verify `VMM-DOM-VMWARE` portgroup deployment onto `ALPHA-LEAF-103/104` `Po22`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-103# show vlan extended | grep EPG-APP',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 1105  TEN-PRODUCTION:AP-ERP-3TIER:EPG-APP  enet  vxlan-9002  Po22',
          analysis:
            'Confirms `EPG-APP` (`vlan-1105`) is already deployed cleanly on `Node 113/114`; the blackhole is strictly stale EP/COOP tracking without GARP/RARP.'
        },
        {
          id: 'aci400-p3',
          label: 'Inspect `CON-WEB-TO-APP` zoning rules on `ALPHA-LEAF-103`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-103# show zoning-rule scope 2818049 | grep 8443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule 4101: SrcEPG 16385 -> DstEPG 16386  Filter: dst_port 8443  OperSt: enabled',
          analysis:
            'Low-signal detour (+5 min MTTR): contracts are present on `Node 113`; traffic never reaches `Node 113` while COOP points to `Node 111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci400-h1',
          label: 'During vMotion to `ESX-03` (`Node 113/114`), the VM/DVS does not emit GARP/RARP (or `epMoveDetectMode: garp` is off on `BD-APP-102`), leaving `Node 111/112` and Spine COOP pointing to the stale location and blackholing inbound traffic.',
          isCorrect: true,
          feedback:
            'Confirmed: `Node 111` still holds `Flags: L` on `Po20` and COOP points to `10.0.16.100` while `Node 113` has zero EP entry for `10.102.1.44`.'
        },
        {
          id: 'aci400-h2',
          label: '`EPG-APP` failed to pre-deploy onto `ALPHA-LEAF-103/104` `Po22`.',
          isCorrect: false,
          feedback:
            'Disproved: `show vlan extended` confirms `EPG-APP` (`vlan-1105`) is active on `Po22`.'
        },
        {
          id: 'aci400-h3',
          label: 'Rogue Endpoint Control froze `10.102.1.44` permanently on `Node 111`.',
          isCorrect: false,
          feedback:
            'Disproved: no Rogue EP freeze fault exists, and pinging outward from the VM console immediately updates `Node 113` and COOP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci400-a1',
            label: 'Enable `Notify Switches = Yes` on the `VCENTER-ALPHA-01` DVS uplink/portgroup policy so ESXi always transmits RARP/GARP immediately upon vMotion, enable `EP Move Detection Mode = GARP` (`epMoveDetectMode: garp`) and `ARP Flooding` on `BD-APP-102`, and verify bounce-entry redirection (`Remote -> Bounce -> Local`) converges in `<1s`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `Notify Switches` guarantees a RARP/GARP frame on the destination leaf (`Node 113`) at vMotion cutover, while `epMoveDetectMode: garp` triggers immediate EPM move + COOP update and old-leaf bounce cleanup.'
          },
          {
            id: 'aci400-a2',
            label: 'Lower fabric EP retention timer to `10 seconds` globally.',
            isSafe: false,
            feedback:
              'Destructive: causes massive constant ARP/COOP churn and drops quiet endpoints across every tenant.'
          },
          {
            id: 'aci400-a3',
            label: 'Disable `Dataplane Learning` on `BD-APP-102`.',
            isSafe: false,
            feedback:
              'Breaks normal L2/L3 endpoint learning for dynamically migrated VMs.'
          }
        ],
        preconditions: [
          'Confirm `VMM-DOM-VMWARE` portgroup properties in `VCENTER-ALPHA-01` (`Notify Switches` can be controlled from APIC VMM `vSwitch` policy -> `Notify Switches`!).',
          'Ensure `Rogue Endpoint Control` thresholds (`6 moves / 30s`) are comfortably higher than occasional live vMotion events.'
        ],
        riskWarning:
          'Verify `ARP Flooding` + `GARP EP Move Detection` is paired with `limitIpLearnToSubnet: yes` so gratuitous ARPs from outside `10.102.1.0/24` cannot spoof endpoint moves.',
        fixCommands:
          '! 1) Enable GARP-based EP Move Detection & ARP Flooding on BD-APP-102:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"epMoveDetectMode":"garp","arpFlood":"yes"}}}\'\n' +
          '! 2) Confirm APIC VMM Domain vSwitch / Portgroup policy has Notify Switches enabled for ESX vMotion RARP',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-APP-102.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"epMoveDetectMode":"","arpFlood":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show endpoint ip 10.102.1.44 detail\n' +
          'MAC: 0050.5688.4400  IP: 10.102.1.44  Flags: L (Local)  If: Po22 (ESX-03)\n' +
          'ALPHA-SPINE-101# show coop internal info ip-db | grep -A1 10.102.1.44\n' +
          'IP: 10.102.1.44  TEP: 10.0.16.102 (vPC-113-114)  [Sub-second vMotion convergence!]',
        preventionSummary:
          'Standardize `epMoveDetectMode: garp` on all VMM-backed Bridge Domains and verify `Notify Switches = Yes` in `VMM-DOM-VMWARE` vSwitch policies.'
      }
    },
    uk: {
      title: 'ВМ застосунку стає недосяжною на кілька хвилин одразу після live vMotion між стійками ESXi',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Щоразу після live-міграції ВМ `EPG-APP` (`10.102.1.44`, `MAC 0050.5688.4400`) з хоста `ESX-01` (`ALPHA-LEAF-101/102`) на `ESX-03` (`ALPHA-LEAF-103/104`), трафік до `10.102.1.44` зникає на 3–5 хвилин, доки ВМ сама не надішле пакет назовні або адміністратор не зробить пінг із консолі.',
        reportedTopology:
          'ВМ (`10.102.1.44`) мігрує `ESX-01` (vPC `Node 111/112`) -> `ESX-03` (vPC `Node 113/114`); `BD-APP-102` (`10.102.1.1/24`, `VRF-PROD`).',
        initialConstraints:
          'Не вимикайте vMotion у `VCENTER-ALPHA-01` і не знижуйте таймер утримання EP нижче `300s`.'
      },
      stage2Probes: [
        {
          id: 'aci400-p1',
          label: 'Порівняти `show endpoint ip 10.102.1.44` на `ALPHA-LEAF-101`, `ALPHA-LEAF-103` і `ALPHA-SPINE-101` COOP одразу після vMotion',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): після vMotion на `ESX-03` (`Node 113/114`) тиха ВМ або DVS не надсилає GARP/RARP, а в `BD-APP-102` вимкнено `epMoveDetectMode: garp` і `arpFlood`. У результаті `Node 111/112` і Spine COOP утримують застарілу привʼязку на `Po20`, створюючи чорну діру.'
        },
        {
          id: 'aci400-p2',
          label: 'Перевірити розгортання портгрупи `VMM-DOM-VMWARE` на `ALPHA-LEAF-103/104` `Po22`',
          analysis:
            'Підтверджує, що `EPG-APP` (`vlan-1105`) уже розгорнутий на `Node 113/114`; проблема лише в застарілому записі EP/COOP.'
        },
        {
          id: 'aci400-p3',
          label: 'Перевірити правила `CON-WEB-TO-APP` на `ALPHA-LEAF-103`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): контракти на `Node 113` є, але трафік туди не доходить, поки COOP вказує на `Node 111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci400-h1',
          label: 'Під час vMotion на `ESX-03` (`Node 113/114`) ВМ/DVS не надсилає GARP/RARP (або в `BD-APP-102` вимкнено `epMoveDetectMode: garp`), через що `Node 111/112` та Spine COOP утримують стару локацію і гублять вхідний трафік.',
          feedback:
            'Підтверджено: `Node 111` усе ще тримає `Flags: L` на `Po20`, COOP вказує `10.0.16.100`, а на `Node 113` запису немає.'
        },
        {
          id: 'aci400-h2',
          label: '`EPG-APP` не розгорнувся завчасно на `ALPHA-LEAF-103/104` `Po22`.',
          feedback:
            'Спростовано: `show vlan extended` підтверджує активний `vlan-1105` на `Po22`.'
        },
        {
          id: 'aci400-h3',
          label: 'Rogue Endpoint Control назавжди заморозив `10.102.1.44` на `Node 111`.',
          feedback:
            'Спростовано: помилки Rogue EP відсутні, і вихідний пінг із консолі ВМ одразу оновлює `Node 113` та COOP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci400-a1',
            label: 'Увімкнути `Notify Switches = Yes` на політиці DVS у `VCENTER-ALPHA-01`, а також `EP Move Detection Mode = GARP` (`epMoveDetectMode: garp`) і `ARP Flooding` на `BD-APP-102` для миттєвого оновлення EPM і COOP при vMotion.',
            feedback:
              'Затверджене детерміноване виправлення: `Notify Switches` гарантує кадр RARP/GARP на цільовому leaf, а `epMoveDetectMode: garp` миттєво переносить EP і оновлює COOP.'
          },
          {
            id: 'aci400-a2',
            label: 'Знизити глобальний таймер Endpoint Retention до `10 секунд`.',
            feedback:
              'Руйнівно: викличе постійний шторм ARP/COOP і втрату тихих хостів у всіх тенантах.'
          },
          {
            id: 'aci400-a3',
            label: 'Вимкнути `Dataplane Learning` на `BD-APP-102`.',
            feedback:
              'Зламає звичайне L2/L3 навчання для динамічно мігруючих ВМ.'
          }
        ],
        preconditions: [
          'Перевірте налаштування `Notify Switches` у VMM `vSwitch` політиці `VMM-DOM-VMWARE` на APIC.',
          'Переконайтеся, що пороги `Rogue Endpoint Control` (`6 moves / 30s`) перевищують частоту планових vMotion.'
        ],
        riskWarning:
          'Поєднуйте `ARP Flooding` та `GARP EP Move Detection` із `limitIpLearnToSubnet: yes`, щоб сторонні GARP поза `10.102.1.0/24` не підміняли переміщення endpoint.',
        preventionSummary:
          'Стандартизуйте `epMoveDetectMode: garp` на всіх Bridge Domains із VMM та контролюйте `Notify Switches = Yes` у `VMM-DOM-VMWARE`.'
      }
    },
    pl: {
      title: 'Maszyna VM aplikacji staje się nieosiągalna na kilka minut tuż po migracji live vMotion między szafami ESXi',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po każdej migracji live vMotion maszyny VM w `EPG-APP` (`10.102.1.44`, `MAC 0050.5688.4400`) z hosta `ESX-01` (`ALPHA-LEAF-101/102`) na `ESX-03` (`ALPHA-LEAF-103/104`), ruch do `10.102.1.44` ginie na 3–5 minut, dopóki VM sama nie wyśle pakietu lub administrator nie spinguje bramy z jej konsoli.',
        reportedTopology:
          'VM (`10.102.1.44`) migruje `ESX-01` (vPC `Node 111/112`) -> `ESX-03` (vPC `Node 113/114`); `BD-APP-102` (`10.102.1.1/24`, `VRF-PROD`).',
        initialConstraints:
          'Nie wyłączaj vMotion w `VCENTER-ALPHA-01` i nie skracaj czasu retencji EP poniżej `300s`.'
      },
      stage2Probes: [
        {
          id: 'aci400-p1',
          label: 'Porównaj `show endpoint ip 10.102.1.44` na `ALPHA-LEAF-101`, `ALPHA-LEAF-103` i w COOP na `ALPHA-SPINE-101` tuż po vMotion',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): po vMotion na `ESX-03` (`Node 113/114`) cicha VM lub DVS nie wysyła GARP/RARP, a `BD-APP-102` ma wyłączone `epMoveDetectMode: garp` oraz `arpFlood`. W efekcie `Node 111/112` i Spine COOP utrzymują stary wpis na `Po20`, tworząc czarną dziurę.'
        },
        {
          id: 'aci400-p2',
          label: 'Zweryfikuj wdrożenie portgroupy `VMM-DOM-VMWARE` na `ALPHA-LEAF-103/104` `Po22`',
          analysis:
            'Potwierdza, że `EPG-APP` (`vlan-1105`) jest już wdrożony na `Node 113/114`; problemem jest wyłącznie przestarzały wpis EP/COOP.'
        },
        {
          id: 'aci400-p3',
          label: 'Sprawdź reguły `CON-WEB-TO-APP` na `ALPHA-LEAF-103`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): kontrakty na `Node 113` są obecne, lecz ruch tam nie dociera, dopóki COOP wskazuje `Node 111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci400-h1',
          label: 'Podczas vMotion na `ESX-03` (`Node 113/114`) maszyna VM/DVS nie wysyła GARP/RARP (lub na `BD-APP-102` wyłączono `epMoveDetectMode: garp`), przez co `Node 111/112` i Spine COOP zachowują starą lokalizację i gubią ruch.',
          feedback:
            'Potwierdzone: `Node 111` nadal utrzymuje `Flags: L` na `Po20`, COOP wskazuje `10.0.16.100`, a `Node 113` nie ma żadnego wpisu dla `10.102.1.44`.'
        },
        {
          id: 'aci400-h2',
          label: '`EPG-APP` nie został wdrożony na `ALPHA-LEAF-103/104` `Po22`.',
          feedback:
            'Obalone: `show vlan extended` potwierdza aktywny `vlan-1105` na `Po22`.'
        },
        {
          id: 'aci400-h3',
          label: 'Rogue Endpoint Control trwale zamroził `10.102.1.44` na `Node 111`.',
          feedback:
            'Obalone: brak błędów Rogue EP, a ping z konsoli VM natychmiast aktualizuje `Node 113` i COOP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci400-a1',
            label: 'Włącz `Notify Switches = Yes` w polityce DVS na `VCENTER-ALPHA-01`, oraz `EP Move Detection Mode = GARP` (`epMoveDetectMode: garp`) i `ARP Flooding` na `BD-APP-102` dla natychmiastowej aktualizacji EPM i COOP przy vMotion.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `Notify Switches` wymusza ramkę RARP/GARP na docelowym przełączniku leaf, a `epMoveDetectMode: garp` natychmiast przenosi endpoint i odświeża COOP.'
          },
          {
            id: 'aci400-a2',
            label: 'Zmniejsz globalny licznik Endpoint Retention do `10 sekund`.',
            feedback:
              'Destrukcyjne: wywoła ogromny ruch ARP/COOP i gubienie cichych endpointów we wszystkich tenantach.'
          },
          {
            id: 'aci400-a3',
            label: 'Wyłącz `Dataplane Learning` na `BD-APP-102`.',
            feedback:
              'Zniszczy normalne uczenie L2/L3 dla migrujących dynamicznie maszyn VM.'
          }
        ],
        preconditions: [
          'Sprawdź ustawienie `Notify Switches` w polityce `vSwitch` domeny `VMM-DOM-VMWARE` w APIC.',
          'Upewnij się, że progi `Rogue Endpoint Control` (`6 moves / 30s`) przewyższają tempo normalnych migracji vMotion.'
        ],
        riskWarning:
          'Łącz `ARP Flooding` i `GARP EP Move Detection` z włączonym `limitIpLearnToSubnet: yes`, aby obce pakiety GARP spoza `10.102.1.0/24` nie podmieniały wpisów endpointów.',
        preventionSummary:
          'Ustandaryzuj `epMoveDetectMode: garp` na wszystkich Bridge Domains z VMM oraz sprawdzaj `Notify Switches = Yes` w `VMM-DOM-VMWARE`.'
      }
    }
  });

  // 401. Endpoint Learning & Forwarding: Duplicate IP flapping across ALPHA-LEAF-101/102
  addSim({
    id: 'aci-sim-401',
    en: {
      title: 'Production App VIP 10.102.1.50 Experiences Random 3-Second Stalls Across ALPHA-LEAF-101 and ALPHA-LEAF-102',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Clients hitting `10.102.1.50` in `EPG-APP` (`BD-APP-102`) report intermittent 2–5 second drops and TLS resets every few seconds, while neighboring hosts (`10.102.1.21`) in the same EPG experience zero packet loss.',
        reportedTopology:
          '`EPG-APP` (`BD-APP-102`, `10.102.1.1/24`) spanning `ALPHA-LEAF-101` (`Eth1/11`), `ALPHA-LEAF-102` (`Eth1/11`), and `ALPHA-LEAF-103` (`Eth1/6`).',
        initialConstraints:
          'Do not disable `IP Data-plane Learning` across the entire `VRF-PROD` or shut down `ALPHA-LEAF-101` uplinks.'
      },
      stage2Probes: [
        {
          id: 'aci401-p1',
          label: 'Inspect `show endpoint ip 10.102.1.50`, `epm event-history` / `Fault F2928` (`IP-C0-flap`) across `ALPHA-LEAF-101/102` and `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F2928" || fault.Inst.descr*"10.102.1.50"\' | egrep "dn|code|descr"\nALPHA-LEAF-101# show endpoint ip 10.102.1.50\nALPHA-LEAF-102# show endpoint ip 10.102.1.50\nALPHA-LEAF-101# show system internal epm event-history ip 10.102.1.50 | tail -n 6',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'code: F2928  descr: Duplicate IP 10.102.1.50 detected moving between MAC 0050.5688.5001 (node 111 Eth1/11) and 0050.5688.5099 (node 112 Eth1/11)\n' +
            'ALPHA-LEAF-101# show endpoint ip 10.102.1.50\n' +
            '10.102.1.50   0050.5688.5001   L   eth1/11   vlan-102\n' +
            'ALPHA-LEAF-102# show endpoint ip 10.102.1.50\n' +
            '10.102.1.50   0050.5688.5099   L   eth1/11   vlan-102\n' +
            '! Rapidly alternating between two distinct MAC addresses on Node 111 and Node 112!',
          analysis:
            'High-signal isolation (+2 min MTTR): two distinct MACs (`0050.5688.5001` on `Node 111 Eth1/11` and `0050.5688.5099` on `Node 112 Eth1/11`) are both transmitting with source IP `10.102.1.50` (`F2928`), causing ACI EPM/COOP to bounce `/32` IP ownership back and forth.'
        },
        {
          id: 'aci401-p2',
          label: 'Run `arping -I eth0 10.102.1.50` from an authorized `EPG-APP` host to observe competing ARP replies',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APP-HOST# arping -c 4 10.102.1.50',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Unicast reply from 10.102.1.50 [00:50:56:88:50:01]\n' +
            'Unicast reply from 10.102.1.50 [00:50:56:88:50:99]',
          analysis:
            'Independently confirms two hosts answer ARP for `10.102.1.50` with different MAC addresses.'
        },
        {
          id: 'aci401-p3',
          label: 'Verify `CON-WEB-TO-APP` zoning rules on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show zoning-rule scope 2818049 | grep 8443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule 4101: SrcEPG 16385 -> DstEPG 16386  Filter: dst_port 8443  OperSt: enabled',
          analysis:
            'Low-signal detour (+5 min MTTR): neighboring `EPG-APP` hosts work cleanly, ruling out contract drops.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci401-h1',
          label: 'Two distinct servers (`0050.5688.5001` on `Node 111 Eth1/11` and `0050.5688.5099` on `Node 112 Eth1/11`) both claim `10.102.1.50`, triggering duplicate-IP flapping across `ALPHA-LEAF-101/102`.',
          isCorrect: true,
          feedback:
            'Confirmed: `F2928` and `show endpoint` prove `10.102.1.50` alternates between `0050.5688.5001` (`Node 111`) and `0050.5688.5099` (`Node 112`).'
        },
        {
          id: 'aci401-h2',
          label: 'A single server dual-homed via LACP is failing over between `Node 111` and `Node 112`.',
          isCorrect: false,
          feedback:
            'Disproved: an LACP bond shares one MAC address; two completely different MAC addresses (`5001` vs `5099`) are answering for `10.102.1.50`.'
        },
        {
          id: 'aci401-h3',
          label: '`BD-APP-102` has `arpFlood: no` dropping ARP requests for `10.102.1.50`.',
          isCorrect: false,
          feedback:
            'Disproved: `arping` receives replies from two different MACs and `F2928` explicitly flags duplicate IP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci401-a1',
            label: 'Identify the rogue/cloned host (`0050.5688.5099` on `ALPHA-LEAF-102 Eth1/11`) via LLDP/VM inventory, isolate or re-IP the duplicate NIC off `10.102.1.50` (and if it is an intentional HA cluster VIP, configure proper active/standby VRRP/keepalived so only one node holds `10.102.1.50` at a time), then verify `F2928` clears.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: removes the conflicting IP claim on `Node 112 Eth1/11` so `10.102.1.50` anchors stably on `0050.5688.5001` without disabling fabric IP learning.'
          },
          {
            id: 'aci401-a2',
            label: 'Turn off `Dataplane Learning` on `VRF-PROD` globally.',
            isSafe: false,
            feedback:
              'Violates constraint and breaks dynamic endpoint discovery across all production BDs.'
          },
          {
            id: 'aci401-a3',
            label: 'Admin-shut `ALPHA-LEAF-101` `Eth1/11` without checking which MAC owns the legitimate production server.',
            isSafe: false,
            feedback:
              'Unsafe: `0050.5688.5001` on `ALPHA-LEAF-101 Eth1/11` may be the legitimate primary host; shutting it offline without verifying CMDB/IPAM causes an outage.'
          }
        ],
        preconditions: [
          'Cross-check CMDB/IPAM and server hostnames (`show lldp neighbors interface eth1/11` on `Node 111` & `112`) to verify whether `5001` or `5099` is the authorized owner of `10.102.1.50`.',
          'Check whether an active-active `keepalived`/`pacemaker` split-brain occurred between two cluster nodes.'
        ],
        riskWarning:
          'Leaving a duplicate IP unresolved risks triggering ACI `Rogue Endpoint Control` quarantine/freeze across the port if flap rate crosses the threshold.',
        fixCommands:
          '! Verify authorized MAC via CMDB/LLDP on Node 111 & 112, then remove duplicate IP on rogue host 0050.5688.5099\n' +
          '! (Optional emergency containment if rogue host cannot be accessed immediately: admin shut Node 112 Eth1/11)\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.102.1.50\n' +
          'ALPHA-LEAF-102# show lldp neighbors interface eth1/11',
        rollbackCommands:
          '! If rogue port was shut and needs re-enabling after OS IP correction:\n' +
          '! Re-enable port via APIC Interface Override (fabricRsOosPath delete)',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F2928"\'\n' +
          'No Mos found\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.102.1.50\n' +
          ' 10.102.1.50   0050.5688.5001   L   eth1/11   vlan-102',
        preventionSummary:
          'Enable `IP Aging` and `Rogue Endpoint Control` alerts (`F2928`), and enforce IPAM duplicate-IP checks in VM/template cloning workflows.'
      }
    },
    uk: {
      title: 'Продуктовий VIP застосунку 10.102.1.50 зазнає випадкових 3-секундних збоїв між ALPHA-LEAF-101 та ALPHA-LEAF-102',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Клієнти, які звертаються до `10.102.1.50` в `EPG-APP` (`BD-APP-102`), фіксують короткі обриви й скидання TLS кожні кілька секунд, тоді як сусідні хости (`10.102.1.21`) у тому ж EPG працюють без втрат.',
        reportedTopology:
          '`EPG-APP` (`BD-APP-102`, `10.102.1.1/24`) на `ALPHA-LEAF-101` (`Eth1/11`), `ALPHA-LEAF-102` (`Eth1/11`) та `ALPHA-LEAF-103` (`Eth1/6`).',
        initialConstraints:
          'Не вимикайте `IP Data-plane Learning` у всьому `VRF-PROD` і не гасіть аплінки `ALPHA-LEAF-101`.'
      },
      stage2Probes: [
        {
          id: 'aci401-p1',
          label: 'Перевірити `show endpoint ip 10.102.1.50`, історію EPM і помилку `F2928` на `ALPHA-LEAF-101/102` та `APIC-ALPHA-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): дві різні MAC-адреси (`0050.5688.5001` на `Node 111 Eth1/11` та `0050.5688.5099` на `Node 112 Eth1/11`) одночасно використовують IP `10.102.1.50` (`F2928`), перетягуючи `/32` маршрут туди-сюди.'
        },
        {
          id: 'aci401-p2',
          label: 'Виконати `arping 10.102.1.50` із сусіднього хоста в `EPG-APP`',
          analysis:
            'Незалежно підтверджує отримання ARP-відповідей від двох різних MAC-адрес на один і той самий IP.'
        },
        {
          id: 'aci401-p3',
          label: 'Перевірити правила `CON-WEB-TO-APP` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): сусідні хости `EPG-APP` працюють чисто, що виключає помилку контракту.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci401-h1',
          label: 'Два різні сервери (`0050.5688.5001` на `Node 111 Eth1/11` та `0050.5688.5099` на `Node 112 Eth1/11`) одночасно претендують на `10.102.1.50`, спричиняючи флапінг дубліката IP між `ALPHA-LEAF-101/102`.',
          feedback:
            'Підтверджено: `F2928` і `show endpoint` показують чергування `10.102.1.50` між двома різними MAC.'
        },
        {
          id: 'aci401-h2',
          label: 'Один сервер із LACP-бондінгом постійно перемикає лінк між `Node 111` та `Node 112`.',
          feedback:
            'Спростовано: LACP-агрегат має один спільний MAC, а тут конфліктують два різні MAC (`5001` і `5099`).'
        },
        {
          id: 'aci401-h3',
          label: 'У `BD-APP-102` вимкнено `arpFlood: yes`, що губить ARP-запити до `10.102.1.50`.',
          feedback:
            'Спростовано: `arping` отримує відповіді від обох MAC, а `F2928` прямо фіксує дублікат IP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci401-a1',
            label: 'Виявити дублікат/клонований хост (`0050.5688.5099` на `ALPHA-LEAF-102 Eth1/11`) через LLDP/інвентар, прибрати конфліктний IP `10.102.1.50` з другого хоста (або усунути split-brain кластера HA) і переконатися в зникненні `F2928`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває конфлікт IP-адреси без вимкнення навчання endpoint у фабриці.'
          },
          {
            id: 'aci401-a2',
            label: 'Вимкнути `Dataplane Learning` глобально у `VRF-PROD`.',
            feedback:
              'Порушує обмеження та зламає динамічне виявлення хостів у всіх робочих BD.'
          },
          {
            id: 'aci401-a3',
            label: 'Вимкнути порт `ALPHA-LEAF-101` `Eth1/11` без перевірки власника IP у CMDB.',
            feedback:
              'Небезпечно: саме `0050.5688.5001` може бути легітимним робочим сервером.'
          }
        ],
        preconditions: [
          'Звірте з CMDB/IPAM та `show lldp neighbors` на `Node 111` і `112`, який із двох хостів є авторизованим власником `10.102.1.50`.',
          'Перевірте, чи не стався split-brain у кластері `keepalived`/`pacemaker`.'
        ],
        riskWarning:
          'Тривалий флапінг дубліката IP може призвести до автоматичного заморожування портів механізмом `Rogue Endpoint Control`.',
        preventionSummary:
          'Увімкніть алерти `F2928` / `IP Aging` і додайте перевірку унікальності IP в IPAM під час клонування шаблонів ВМ.'
      }
    },
    pl: {
      title: 'Produkcyjny VIP aplikacji 10.102.1.50 doświadcza losowych 3-sekundowych przerw między ALPHA-LEAF-101 i ALPHA-LEAF-102',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Klienci łączący się z `10.102.1.50` w `EPG-APP` (`BD-APP-102`) zgłaszają krótkie 2–5-sekundowe przerwy i resety TLS co kilka sekund, podczas gdy sąsiednie hosty (`10.102.1.21`) w tym samym EPG działają bez strat.',
        reportedTopology:
          '`EPG-APP` (`BD-APP-102`, `10.102.1.1/24`) na `ALPHA-LEAF-101` (`Eth1/11`), `ALPHA-LEAF-102` (`Eth1/11`) i `ALPHA-LEAF-103` (`Eth1/6`).',
        initialConstraints:
          'Nie wyłączaj `IP Data-plane Learning` w całym `VRF-PROD` ani nie wyłączaj uplinków `ALPHA-LEAF-101`.'
      },
      stage2Probes: [
        {
          id: 'aci401-p1',
          label: 'Sprawdź `show endpoint ip 10.102.1.50`, historię EPM oraz błąd `F2928` na `ALPHA-LEAF-101/102` i `APIC-ALPHA-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): dwa różne adresy MAC (`0050.5688.5001` na `Node 111 Eth1/11` i `0050.5688.5099` na `Node 112 Eth1/11`) równocześnie ogłaszają adres IP `10.102.1.50` (`F2928`), przerzucając trasę `/32` między przełącznikami.'
        },
        {
          id: 'aci401-p2',
          label: 'Wykonaj `arping 10.102.1.50` z sąsiedniego hosta w `EPG-APP`',
          analysis:
            'Niezależnie potwierdza odpowiedzi ARP z dwóch różnych adresów MAC dla tego samego IP.'
        },
        {
          id: 'aci401-p3',
          label: 'Sprawdź reguły `CON-WEB-TO-APP` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): sąsiednie hosty w `EPG-APP` działają bez zakłóceń, co wyklucza błąd kontraktu.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci401-h1',
          label: 'Dwa osobne serwery (`0050.5688.5001` na `Node 111 Eth1/11` oraz `0050.5688.5099` na `Node 112 Eth1/11`) zgłaszają ten sam adres `10.102.1.50`, wywołując flapping duplikatu IP między `ALPHA-LEAF-101/102`.',
          feedback:
            'Potwierdzone: `F2928` i `show endpoint` pokazują przełączanie się `10.102.1.50` między dwoma różnymi MAC.'
        },
        {
          id: 'aci401-h2',
          label: 'Pojedynczy serwer z LACP przełącza się między `Node 111` i `Node 112`.',
          feedback:
            'Obalone: wiązka LACP współdzieli jeden adres MAC, a tu odpowiadają dwa różne MAC (`5001` i `5099`).'
        },
        {
          id: 'aci401-h3',
          label: 'W `BD-APP-102` wyłączono `arpFlood`, co gubi zapytania ARP o `10.102.1.50`.',
          feedback:
            'Obalone: `arping` odbiera odpowiedzi z dwóch różnych MAC, a `F2928` wprost wskazuje duplikat IP.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci401-a1',
            label: 'Zidentyfikuj zdublowany/sklonowany host (`0050.5688.5099` na `ALPHA-LEAF-102 Eth1/11`) przez LLDP/CMDB, usuń błędny adres `10.102.1.50` z nadmiarowego hosta (lub usuń split-brain klastra HA) i potwierdź ustąpienie `F2928`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa konflikt IP bez wyłączania nauki endpointów w fabric.'
          },
          {
            id: 'aci401-a2',
            label: 'Wyłącz globalnie `Dataplane Learning` w `VRF-PROD`.',
            feedback:
              'Narusza ograniczenie i niszczy dynamiczne uczenie hostów w produkcyjnych BD.'
          },
          {
            id: 'aci401-a3',
            label: 'Wyłącz port `ALPHA-LEAF-101` `Eth1/11` bez weryfikacji właściciela IP w CMDB.',
            feedback:
              'Niebezpieczne: `0050.5688.5001` może być właściwym serwerem produkcyjnym.'
          }
        ],
        preconditions: [
          'Zweryfikuj w CMDB/IPAM oraz `show lldp neighbors` na `Node 111` i `112`, który host jest uprawnionym właścicielem `10.102.1.50`.',
          'Sprawdź, czy nie doszło do split-brain w klastrze `keepalived`/`pacemaker`.'
        ],
        riskWarning:
          'Nierozwiązany flapping duplikatu IP może wyzwolić blokadę `Rogue Endpoint Control` na porcie po przekroczeniu progu ruchów.',
        preventionSummary:
          'Włącz alarmowanie `F2928` / `IP Aging` oraz automatyczną kontrolę kolizji IPAM podczas klonowania maszyn VM.'
      }
    }
  });

  // 402. Endpoint Learning & Forwarding: Rogue EP freeze
  addSim({
    id: 'aci-sim-402',
    en: {
      title: 'Web Server on Node 113 Eth1/5 Suddenly Drops All Packets Even After Removing Misconfigured Test VM',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Ten minutes ago a misconfigured test host briefly caused MAC/IP flapping on `BD-WEB-101` (`vlan-101`). Operations shut down the test host, yet the legitimate web server (`10.101.1.18`, `MAC 0050.5688.1018`) on `ALPHA-LEAF-103` `Eth1/5` remains completely unreachable and fails to re-learn even though `Eth1/5` is `up/up`.',
        reportedTopology:
          'Web Server (`10.101.1.18`) -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/5` -> `EPG-WEB` (`BD-WEB-101`, `vlan-101`).',
        initialConstraints:
          'Do not disable `Rogue Endpoint Control` permanently on `Pod 1`.'
      },
      stage2Probes: [
        {
          id: 'aci402-p1',
          label: 'Inspect `epmRogueEp` / `Fault F3160` (`rogue-ep-detected`), `show system internal epm rogue`, and `epControlP` on `ALPHA-LEAF-103` & `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c faultInst -f \'fault.Inst.code=="F3160"\' | egrep "dn|descr"\nALPHA-LEAF-103# show system internal epm rogue\nAPIC-ALPHA-01# moquery -c epControlP | egrep "adminSt|holdIntvl|rogueEpDetectIntvl|rogueEpDetectMult"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'code: F3160  descr: Rogue Endpoint MAC 0050.5688.1018 / IP 10.101.1.18 quarantined on node 113 (holdIntvl 1800s)\n' +
            'ALPHA-LEAF-103# show system internal epm rogue\n' +
            'MAC: 0050.5688.1018  IP: 10.101.1.18  Vlan: 101  State: FROZEN (Quarantined)  Remaining Hold: 1420s\n' +
            'APIC-ALPHA-01# moquery -c epControlP\n' +
            'adminSt: enabled  holdIntvl: 1800  rogueEpDetectIntvl: 30  rogueEpDetectMult: 4',
          analysis:
            'High-signal isolation (+2 min MTTR): rapid flapping exceeded `rogueEpDetectMult: 4` within `30s`, so `Rogue Endpoint Control` (`epControlP`) placed `0050.5688.1018` / `10.101.1.18` into `FROZEN (Quarantined)` for `holdIntvl: 1800s` (30 minutes). Shutting down the test VM stopped the flap, but the quarantine hold timer keeps `10.101.1.18` frozen until released or expired.'
        },
        {
          id: 'aci402-p2',
          label: 'Check `show interface eth1/5` link and error-disable status on `ALPHA-LEAF-103`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-103# show interface eth1/5 brief',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Eth1/5  101  eth  trunk  up  none  25G(D)',
          analysis:
            'Confirms `Eth1/5` is not err-disabled at the port level; the freeze is per-MAC/IP inside `EPM` rogue quarantine.'
        },
        {
          id: 'aci402-p3',
          label: 'Inspect `CON-WAN-TO-WEB` contract rules on `ALPHA-LEAF-103`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-103# show zoning-rule scope 2818049 | grep 443',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule 4108: SrcEPG 32770 -> DstEPG 16385  Filter: dst_port 443  OperSt: enabled',
          analysis:
            'Low-signal detour (+5 min MTTR): contract rules are intact; the endpoint itself is frozen in `EPM`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci402-h1',
          label: '`Rogue Endpoint Control` (`epControlP`, `F3160`) quarantined/froze `0050.5688.1018` / `10.101.1.18` on `ALPHA-LEAF-103` for `1800s` (`Remaining Hold: 1420s`), blocking re-learning even after the test VM stopped.',
          isCorrect: true,
          feedback:
            'Confirmed: `show system internal epm rogue` shows `State: FROZEN (Quarantined)` with `Remaining Hold: 1420s` and `F3160`.'
        },
        {
          id: 'aci402-h2',
          label: '`BPDU Guard` placed `ALPHA-LEAF-103` `Eth1/5` into `err-disabled` state.',
          isCorrect: false,
          feedback:
            'Disproved: `Eth1/5` reports `up` (`25G(D)`).'
        },
        {
          id: 'aci402-h3',
          label: '`BD-WEB-101` deleted `10.101.1.1/24` SVI automatically.',
          isCorrect: false,
          feedback:
            'Disproved: other `EPG-WEB` hosts remain reachable and `epm rogue` explicitly flags `10.101.1.18` as `FROZEN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci402-a1',
            label: 'Confirm the test VM flap source is permanently isolated, then clear/unfreeze the quarantined endpoint on `ALPHA-LEAF-103` (via APIC `Clear Rogue Endpoint` / `clear system internal epm rogue` or bounce `EPM` entry) while keeping `epControlP` enabled (`adminSt: enabled`) and verify `10.101.1.18` re-learns cleanly.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: releases the legitimate server `10.101.1.18` immediately without waiting 23+ minutes for `holdIntvl` expiry and without disabling fabric Rogue EP protection.'
          },
          {
            id: 'aci402-a2',
            label: 'Disable `Rogue Endpoint Control` (`adminSt: disabled`) permanently across the entire ACI fabric.',
            isSafe: false,
            feedback:
              'Violates constraint and removes protection against future Layer 2/ARP loops and COOP-thrashing incidents.'
          },
          {
            id: 'aci402-a3',
            label: 'Reload `ALPHA-LEAF-103` immediately during production hours.',
            isSafe: false,
            feedback:
              'Disruptive: knocks offline every other single-homed host on `ALPHA-LEAF-103` when clearing the single rogue EP entry takes `<1s`.'
          }
        ],
        preconditions: [
          'Verify the root flap source (test VM) is completely powered off or disconnected so `10.101.1.18` does not immediately re-trigger `F3160`.',
          'Confirm whether `holdIntvl` (`1800s`) and `rogueEpDetectMult` (`4` moves in `30s`) should be tuned (e.g., `6` moves / `30s`) if legitimate active/standby failover clusters exist in `BD-WEB-101`.'
        ],
        riskWarning:
          'Clearing a Rogue Endpoint before stopping the flapping source will cause `F3160` to re-quarantine the MAC/IP within 30 seconds.',
        fixCommands:
          '! Clear quarantined rogue endpoint on ALPHA-LEAF-103 (or via APIC GUI Fabric -> Inventory -> Pod 1 -> Node 113 -> Clear Rogue EP):\n' +
          'ALPHA-LEAF-103# clear system internal epm rogue mac 0050.5688.1018 vlan 101\n' +
          'ALPHA-LEAF-103# clear system internal epm rogue ip 10.101.1.18 vrf TEN-PRODUCTION:VRF-PROD',
        rollbackCommands:
          '! No rollback needed if test VM stays off; re-enable epControlP if temporarily toggled:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/infra/epCtrlP-default.json -d \'{"epControlP":{"attributes":{"adminSt":"enabled"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show system internal epm rogue\n' +
          '! (empty — 0 frozen entries)\n' +
          'ALPHA-LEAF-103# show endpoint ip 10.101.1.18\n' +
          ' 10.101.1.18   0050.5688.1018   L   eth1/5   vlan-101',
        preventionSummary:
          'Configure `F3160` alerting to PagerDuty/Slack and enforce duplicate-MAC/IP pre-checks in lab/staging before attaching VMs to production VLANs.'
      }
    },
    uk: {
      title: 'Веб-сервер на Node 113 Eth1/5 раптово втрачає весь трафік навіть після вимкнення помилкової тестової ВМ',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Десять хвилин тому помилково налаштована тестова ВМ спричинила короткий флапінг MAC/IP у `BD-WEB-101` (`vlan-101`). Інженери вимкнули тестову ВМ, але легітимний веб-сервер (`10.101.1.18`, `MAC 0050.5688.1018`) на `ALPHA-LEAF-103` `Eth1/5` залишається недосяжним і не вивчається попри стан порту `up/up`.',
        reportedTopology:
          'Веб-сервер (`10.101.1.18`) -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/5` -> `EPG-WEB` (`BD-WEB-101`, `vlan-101`).',
        initialConstraints:
          'Не вимикайте `Rogue Endpoint Control` на постійній основі в `Pod 1`.'
      },
      stage2Probes: [
        {
          id: 'aci402-p1',
          label: 'Перевірити помилку `F3160`, `show system internal epm rogue` та політику `epControlP` на `ALPHA-LEAF-103` і `APIC-ALPHA-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): частий флапінг перевищив поріг `rogueEpDetectMult: 4` за `30s`, тому `Rogue Endpoint Control` заморозив `0050.5688.1018` / `10.101.1.18` у стані `FROZEN (Quarantined)` на `1800s` (`Remaining Hold: 1420s`).'
        },
        {
          id: 'aci402-p2',
          label: 'Перевірити стан `Eth1/5` на `ALPHA-LEAF-103`',
          analysis:
            'Підтверджує, що порт `Eth1/5` не перебуває в `err-disabled`; блокування діє на рівні MAC/IP у карантині `EPM`.'
        },
        {
          id: 'aci402-p3',
          label: 'Перевірити правила контракту `CON-WAN-TO-WEB` на `ALPHA-LEAF-103`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): правила контракту активні; сам endpoint заморожений у `EPM`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci402-h1',
          label: '`Rogue Endpoint Control` (`epControlP`, `F3160`) помістив `0050.5688.1018` / `10.101.1.18` у карантин на `ALPHA-LEAF-103` на `1800s` (`Remaining Hold: 1420s`), блокуючи повторне навчання після зупинки тестової ВМ.',
          feedback:
            'Підтверджено: `show system internal epm rogue` показує `State: FROZEN (Quarantined)` із залишком `1420s` та `F3160`.'
        },
        {
          id: 'aci402-h2',
          label: '`BPDU Guard` перевів `ALPHA-LEAF-103` `Eth1/5` у стан `err-disabled`.',
          feedback:
            'Спростовано: `Eth1/5` перебуває у стані `up` (`25G(D)`).'
        },
        {
          id: 'aci402-h3',
          label: '`BD-WEB-101` автоматично видалив SVI `10.101.1.1/24`.',
          feedback:
            'Спростовано: інші хости `EPG-WEB` працюють, а `epm rogue` прямо тримає `10.101.1.18` у `FROZEN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci402-a1',
            label: 'Переконатися, що тестова ВМ повністю вимкнена, і вручну очистити карантинний запис на `ALPHA-LEAF-103` (`clear system internal epm rogue` / APIC GUI), залишивши `epControlP` увімкненим, і перевірити відновлення `10.101.1.18`.',
            feedback:
              'Затверджене детерміноване виправлення: миттєво розморожує легітимний сервер без очікування 23 хвилин та без відключення захисту фабрики.'
          },
          {
            id: 'aci402-a2',
            label: 'Вимкнути `Rogue Endpoint Control` (`adminSt: disabled`) на всій фабриці.',
            feedback:
              'Порушує обмеження та залишає фабрику без захисту від L2/ARP-петель і шторму COOP.'
          },
          {
            id: 'aci402-a3',
            label: 'Негайно перезавантажити `ALPHA-LEAF-103` у робочі години.',
            feedback:
              'Руйнівне рішення: покладе всі сусідні сервери на `ALPHA-LEAF-103`, хоча очищення запису займає `<1с`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що джерело флапінгу (тестова ВМ) фізично відключене, щоб `10.101.1.18` не потрапив назад у `F3160`.',
          'Оцініть поріг `rogueEpDetectMult` (`4` за `30s`), якщо в `BD-WEB-101` є легітимні кластери з перемиканням VIP.'
        ],
        riskWarning:
          'Очищення карантину Rogue Endpoint до усунення джерела флапінгу призведе до повторного блокування за 30 секунд.',
        preventionSummary:
          'Налаштуйте миттєві сповіщення на `F3160` і впровадьте перевірку унікальності MAC/IP у стендах перед підключенням ВМ до продакшн VLAN.'
      }
    },
    pl: {
      title: 'Serwer WWW na Node 113 Eth1/5 nagle traci cały ruch nawet po wyłączeniu błędnej testowej VM',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Dziesięć minut temu błędnie skonfigurowany host testowy wywołał krótki flapping MAC/IP w `BD-WEB-101` (`vlan-101`). Zespół wyłączył hosta testowego, ale produkcyjny serwer WWW (`10.101.1.18`, `MAC 0050.5688.1018`) na `ALPHA-LEAF-103` `Eth1/5` nadal nie ma łączności i nie uczy się mimo stanu portu `up/up`.',
        reportedTopology:
          'Serwer WWW (`10.101.1.18`) -> `ALPHA-LEAF-103` (`Node 113`) `Eth1/5` -> `EPG-WEB` (`BD-WEB-101`, `vlan-101`).',
        initialConstraints:
          'Nie wyłączaj na stałe `Rogue Endpoint Control` w `Pod 1`.'
      },
      stage2Probes: [
        {
          id: 'aci402-p1',
          label: 'Sprawdź błąd `F3160`, `show system internal epm rogue` i politykę `epControlP` na `ALPHA-LEAF-103` oraz `APIC-ALPHA-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): szybki flapping przekroczył próg `rogueEpDetectMult: 4` w `30s`, więc `Rogue Endpoint Control` zamroził `0050.5688.1018` / `10.101.1.18` jako `FROZEN (Quarantined)` na `1800s` (`Remaining Hold: 1420s`).'
        },
        {
          id: 'aci402-p2',
          label: 'Sprawdź stan `Eth1/5` na `ALPHA-LEAF-103`',
          analysis:
            'Potwierdza, że port `Eth1/5` nie jest w stanie `err-disabled`; blokada dotyczy konkretnego MAC/IP w kwarantannie `EPM`.'
        },
        {
          id: 'aci402-p3',
          label: 'Sprawdź reguły kontraktu `CON-WAN-TO-WEB` na `ALPHA-LEAF-103`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): reguły kontraktu są aktywne; sam endpoint jest zamrożony w `EPM`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci402-h1',
          label: '`Rogue Endpoint Control` (`epControlP`, `F3160`) poddał kwarantannie `0050.5688.1018` / `10.101.1.18` na `ALPHA-LEAF-103` na `1800s` (`Remaining Hold: 1420s`), blokując ponowną naukę po wyłączeniu hosta testowego.',
          feedback:
            'Potwierdzone: `show system internal epm rogue` wykazuje `State: FROZEN (Quarantined)` z pozostałym czasem `1420s` oraz `F3160`.'
        },
        {
          id: 'aci402-h2',
          label: '`BPDU Guard` przełączył `ALPHA-LEAF-103` `Eth1/5` w stan `err-disabled`.',
          feedback:
            'Obalone: `Eth1/5` raportuje `up` (`25G(D)`).'
        },
        {
          id: 'aci402-h3',
          label: '`BD-WEB-101` automatycznie usunął SVI `10.101.1.1/24`.',
          feedback:
            'Obalone: pozostałe hosty `EPG-WEB` działają, a `epm rogue` wprost wskazuje `10.101.1.18` jako `FROZEN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci402-a1',
            label: 'Upewnij się, że źródło flappingu jest wyłączone, wyczyść wpis kwarantanny na `ALPHA-LEAF-103` (`clear system internal epm rogue` / APIC GUI), utrzymując `epControlP` włączony, i zweryfikuj ponowną naukę `10.101.1.18`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast odblokowuje właściwy serwer bez czekania 23 minut i bez wyłączania ochrony fabric.'
          },
          {
            id: 'aci402-a2',
            label: 'Wyłącz `Rogue Endpoint Control` (`adminSt: disabled`) globalnie w całym fabric.',
            feedback:
              'Narusza ograniczenie i pozbawia fabric ochrony przed pętlami L2/ARP oraz przeciążeniem COOP.'
          },
          {
            id: 'aci402-a3',
            label: 'Zrestartuj natychmiast `ALPHA-LEAF-103` w godzinach produkcyjnych.',
            feedback:
              'Destrukcyjne: odetnie wszystkie inne hosty na `ALPHA-LEAF-103`, podczas gdy wyczyszczenie wpisu trwa `<1s`.'
          }
        ],
        preconditions: [
          'Potwierdź trwałe odłączenie źródła flappingu (testowej VM), aby `10.101.1.18` nie trafił ponownie do `F3160`.',
          'Zweryfikuj progi `rogueEpDetectMult` (`4` w `30s`), jeśli w `BD-WEB-101` działają klastry przełączające adresy VIP.'
        ],
        riskWarning:
          'Wyczyszczenie kwarantanny Rogue Endpoint przed usunięciem źródła flappingu spowoduje ponowną blokadę w ciągu 30 sekund.',
        preventionSummary:
          'Skonfiguruj alerty na `F3160` oraz automatyczną walidację duplikatów MAC/IP przed podpinaniem maszyn VM do produkcyjnych VLAN-ów.'
      }
    }
  });

  // 403. Endpoint Learning & Forwarding: ARP flooding off silent host miss
  addSim({
    id: 'aci-sim-403',
    en: {
      title: 'ARP Requests for Backup NAS Target 10.104.1.99 Fail Whenever Local Endpoint Cache Expires on ALPHA-LEAF-101',
      severity: 'P2 - High',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Scheduled nightly backups from `EPG-ERP-MFG` (`10.104.1.20` on `ALPHA-LEAF-101`) to a quiet backup receiver (`10.104.1.99` on `ALPHA-LEAF-104`) fail at `02:00` with `Destination Host Unreachable (Incomplete ARP)` whenever `10.104.1.99` has been idle all day, yet work fine if someone initiates a ping from `10.104.1.99` first.',
        reportedTopology:
          '`10.104.1.20` (`ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` -> `10.104.1.99` (`EPG-ERP-MFG`, `BD-ERP-104` `10.104.1.1/24`).',
        initialConstraints:
          'Do not configure static ARP entries on every Linux server in `EPG-ERP-MFG`.'
      },
      stage2Probes: [
        {
          id: 'aci403-p1',
          label: 'Inspect `BD-ERP-104` `arpFlood` setting and `ALPHA-SPINE-101` COOP `ip-db` for `10.104.1.99` during idle state',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-ERP-104"\' | egrep "arpFlood|unkMacUcastAct"\nALPHA-SPINE-101# show coop internal info ip-db | grep 10.104.1.99\nALPHA-LEAF-101# show system internal epm arp-stats | head -n 10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-ERP-104"\'\n' +
            'arpFlood: no   unkMacUcastAct: flood\n' +
            'ALPHA-SPINE-101# show coop internal info ip-db | grep 10.104.1.99\n' +
            '! (empty — aged out after idle period)\n' +
            'ALPHA-LEAF-101# show system internal epm arp-stats | head -n 6\n' +
            'ARP Glean/Flood Suppressed: 184   [arpFlood=no drops ARP miss when target absent from COOP!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-ERP-104` has `arpFlood: no` (`ARP Flooding` disabled). When `arpFlood: no` is set, ACI converts broadcast ARP requests into unicast lookups via Spine COOP (`Proxy ARP/ARP Suppression`); when the idle backup target `10.104.1.99` ages out of COOP, `ALPHA-LEAF-101` drops the ARP request (`ARP Flood Suppressed`) instead of flooding it to `ALPHA-LEAF-104`!'
        },
        {
          id: 'aci403-p2',
          label: 'Check `ALPHA-LEAF-104` `Eth1/9` interface and `EPG-ERP-MFG` VLAN deployment',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-104# show vlan extended | grep 104',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 104  TEN-PRODUCTION:AP-ERP-3TIER:EPG-ERP-MFG  enet  vxlan-9004  Eth1/9',
          analysis:
            'Confirms `vlan-104` is active on `ALPHA-LEAF-104` `Eth1/9`; ARP requests simply never reach `Eth1/9` because `arpFlood: no` suppresses flooding.'
        },
        {
          id: 'aci403-p3',
          label: 'Check `CON-APP-TO-DB` or `VRF-PROD` intra-EPG isolation on `EPG-ERP-MFG`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvAEPg -f \'fv.AEPg.name=="EPG-ERP-MFG"\' | grep pcEnfPref',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'pcEnfPref: unenforced',
          analysis:
            'Low-signal detour (+5 min MTTR): intra-EPG traffic works normally once ARP resolves.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci403-h1',
          label: '`BD-ERP-104` has `ARP Flooding` disabled (`arpFlood: no`), so when silent backup host `10.104.1.99` ages out of Spine COOP, ARP requests from `10.104.1.20` are dropped instead of flooded across `vlan-104`.',
          isCorrect: true,
          feedback:
            'Confirmed: `arpFlood: no`, `10.104.1.99` is absent from COOP `ip-db`, and `epm arp-stats` increments `ARP Glean/Flood Suppressed`.'
        },
        {
          id: 'aci403-h2',
          label: '`BD-ERP-104` has `unkMacUcastAct: proxy`, dropping unknown unicast frames.',
          isCorrect: false,
          feedback:
            'Disproved: `moquery` shows `unkMacUcastAct: flood`; the failure occurs earlier during broadcast ARP resolution (`arpFlood: no`).'
        },
        {
          id: 'aci403-h3',
          label: 'Intra-EPG isolation is blocking `10.104.1.20` from reaching `10.104.1.99`.',
          isCorrect: false,
          feedback:
            'Disproved: `pcEnfPref` is `unenforced` and traffic succeeds as soon as `10.104.1.99` initiates a ping.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci403-a1',
            label: 'Enable `ARP Flooding` (`arpFlood: yes`) on `BD-ERP-104` (while keeping `unkMacUcastAct: flood` and `limitIpLearnToSubnet: yes`) so ARP requests for aged-out quiet targets flood via GIPo to `ALPHA-LEAF-104` and elicit an ARP reply.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `arpFlood: yes` restores standard broadcast ARP delivery across `BD-ERP-104` so quiet receivers answer `02:00` backups reliably.'
          },
          {
            id: 'aci403-a2',
            label: 'Set `unkMacUcastAct: proxy` on `BD-ERP-104` while keeping `arpFlood: no`.',
            isSafe: false,
            feedback:
              'Worsens the issue: `arpFlood: no` still drops ARP resolution, and `proxy` also drops unknown unicast frames for silent hosts.'
          },
          {
            id: 'aci403-a3',
            label: 'Remove `10.104.1.1/24` subnet from `BD-ERP-104` to force pure L2 switching.',
            isSafe: false,
            feedback:
              'Service-breaking: deletes the pervasive default gateway `10.104.1.1` for all `EPG-ERP-MFG` servers.'
          }
        ],
        preconditions: [
          'Verify `BD-ERP-104` endpoint count (`<500` hosts) so ARP broadcast flooding across GIPo stays negligible.',
          'Confirm `limitIpLearnToSubnet: yes` remains active on `BD-ERP-104`.'
        ],
        riskWarning:
          'Enabling `arpFlood: yes` increases broadcast ARP replication across leaves hosting `BD-ERP-104`; keep `ARP Flooding` scoped to BDs with reasonable broadcast domains rather than giant `/16` flat VLANs.',
        fixCommands:
          '! Enable ARP Flooding on BD-ERP-104:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"arpFlood":"yes"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104.json \\\n' +
          '  -d \'{"fvBD":{"attributes":{"arpFlood":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-ERP-104"\' | grep arpFlood\n' +
          'arpFlood: yes\n' +
          '! 10.104.1.20 resolves ARP for 10.104.1.99 immediately even after >900s idle window',
        preventionSummary:
          'Default enterprise Bridge Domains hosting servers/backup appliances to `arpFlood: yes` and `unkMacUcastAct: flood` unless explicitly validated for quiet-host-free proxy mode.'
      }
    },
    uk: {
      title: 'ARP-запити до резервного сховища 10.104.1.99 не проходять після старіння локального кешу на ALPHA-LEAF-101',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Нічне резервне копіювання о `02:00` з `EPG-ERP-MFG` (`10.104.1.20` на `ALPHA-LEAF-101`) на пасивний приймач (`10.104.1.99` на `ALPHA-LEAF-104`) падає з `Destination Host Unreachable (Incomplete ARP)`, коли `10.104.1.99` мовчить увесь день, але працює, якщо спершу запустити пінг із `10.104.1.99`.',
        reportedTopology:
          '`10.104.1.20` (`ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` -> `10.104.1.99` (`EPG-ERP-MFG`, `BD-ERP-104` `10.104.1.1/24`).',
        initialConstraints:
          'Не прописуйте статичні ARP-записи на кожному Linux-сервері в `EPG-ERP-MFG`.'
      },
      stage2Probes: [
        {
          id: 'aci403-p1',
          label: 'Перевірити `arpFlood` у `BD-ERP-104`, COOP `ip-db` на `ALPHA-SPINE-101` і лічильники `epm arp-stats` на `ALPHA-LEAF-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `BD-ERP-104` вимкнено `ARP Flooding` (`arpFlood: no`). У цьому режимі ARP-запити шукаються через Spine COOP замість лавинної розсилки; коли тихий приймач `10.104.1.99` старіє в COOP, `ALPHA-LEAF-101` відкидає ARP (`ARP Glean/Flood Suppressed`).'
        },
        {
          id: 'aci403-p2',
          label: 'Перевірити інтерфейс `ALPHA-LEAF-104` `Eth1/9` та розгортання `EPG-ERP-MFG`',
          analysis:
            'Підтверджує активний `vlan-104` на `Eth1/9`; ARP-запити не доходять до нього через приглушення розсилки при `arpFlood: no`.'
        },
        {
          id: 'aci403-p3',
          label: 'Перевірити ізоляцію всередині `EPG-ERP-MFG` (`pcEnfPref`)',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): після розвʼязання ARP обмін усередині EPG працює безперешкодно.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci403-h1',
          label: 'У `BD-ERP-104` вимкнено `ARP Flooding` (`arpFlood: no`), тому після старіння мовчазного `10.104.1.99` у Spine COOP ARP-запити від `10.104.1.20` відкидаються замість розсилки по `vlan-104`.',
          feedback:
            'Підтверджено: `arpFlood: no`, `10.104.1.99` відсутній у COOP `ip-db`, і зростає `ARP Glean/Flood Suppressed`.'
        },
        {
          id: 'aci403-h2',
          label: '`BD-ERP-104` має `unkMacUcastAct: proxy`, що губить невідомий юнікаст.',
          feedback:
            'Спростовано: `moquery` показує `unkMacUcastAct: flood`; збій відбувається ще на етапі широкомовного ARP (`arpFlood: no`).'
        },
        {
          id: 'aci403-h3',
          label: 'Внутрішня ізоляція EPG блокує `10.104.1.20` від `10.104.1.99`.',
          feedback:
            'Спростовано: `pcEnfPref` має значення `unenforced`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci403-a1',
            label: 'Увімкнути `ARP Flooding` (`arpFlood: yes`) на `BD-ERP-104` (зберігши `unkMacUcastAct: flood` і `limitIpLearnToSubnet: yes`), щоб ARP-запити доходили через GIPo до `ALPHA-LEAF-104`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює стандартне розповсюдження ARP у `BD-ERP-104`, забезпечуючи надійні нічні резервні копії.'
          },
          {
            id: 'aci403-a2',
            label: 'Установити `unkMacUcastAct: proxy` на `BD-ERP-104`, залишивши `arpFlood: no`.',
            feedback:
              'Погіршує ситуацію: ARP і далі блокуватиметься, а `proxy` почне відкидати ще й невідомий юнікаст.'
          },
          {
            id: 'aci403-a3',
            label: 'Видалити підмережу `10.104.1.1/24` із `BD-ERP-104`, перевівши BD у чистий L2.',
            feedback:
              'Спричинить аварію: знищить шлюз за замовчуванням `10.104.1.1` для всіх серверів `EPG-ERP-MFG`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що розмір `BD-ERP-104` (`<500` хостів) безпечний для широкомовного ARP через GIPo.',
          'Збережіть увімкненим `limitIpLearnToSubnet: yes` на `BD-ERP-104`.'
        ],
        riskWarning:
          'Увімкнення `arpFlood: yes` збільшує широкомовний ARP-трафік на leaf із `BD-ERP-104`; не застосовуйте його для надвеликих плоских сегментів.',
        preventionSummary:
          'За замовчуванням встановлюйте `arpFlood: yes` і `unkMacUcastAct: flood` для серверних і резервних Bridge Domains.'
      }
    },
    pl: {
      title: 'Zapytania ARP o docelowy serwer kopii 10.104.1.99 zawodzą po wygaśnięciu lokalnej pamięci na ALPHA-LEAF-101',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Nocne kopie zapasowe o `02:00` z `EPG-ERP-MFG` (`10.104.1.20` na `ALPHA-LEAF-101`) do cichego odbiornika backupu (`10.104.1.99` na `ALPHA-LEAF-104`) kończą się błędem `Destination Host Unreachable (Incomplete ARP)`, gdy `10.104.1.99` milczy przez dzień, lecz działają po wysłaniu pingu z `10.104.1.99`.',
        reportedTopology:
          '`10.104.1.20` (`ALPHA-LEAF-101`) -> `ALPHA-SPINE-101/102` -> `ALPHA-LEAF-104` -> `10.104.1.99` (`EPG-ERP-MFG`, `BD-ERP-104` `10.104.1.1/24`).',
        initialConstraints:
          'Nie konfiguruj statycznych wpisów ARP na każdym serwerze Linux w `EPG-ERP-MFG`.'
      },
      stage2Probes: [
        {
          id: 'aci403-p1',
          label: 'Sprawdź parametr `arpFlood` w `BD-ERP-104`, bazę COOP `ip-db` na `ALPHA-SPINE-101` i liczniki `epm arp-stats` na `ALPHA-LEAF-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-ERP-104` ma wyłączone `ARP Flooding` (`arpFlood: no`). W tym trybie żądania ARP są obsługiwane przez Spine COOP zamiast rozgłaszania; gdy cichy odbiornik `10.104.1.99` wygasa w COOP, `ALPHA-LEAF-101` odrzuca ARP (`ARP Glean/Flood Suppressed`).'
        },
        {
          id: 'aci403-p2',
          label: 'Sprawdź interfejs `ALPHA-LEAF-104` `Eth1/9` oraz wdrożenie `EPG-ERP-MFG`',
          analysis:
            'Potwierdza aktywny `vlan-104` na `Eth1/9`; zapytania ARP nie docierają tam przez tłumienie rozgłaszania przy `arpFlood: no`.'
        },
        {
          id: 'aci403-p3',
          label: 'Sprawdź izolację wewnątrz `EPG-ERP-MFG` (`pcEnfPref`)',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): komunikacja wewnątrz EPG działa poprawnie po rozwiązaniu ARP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci403-h1',
          label: '`BD-ERP-104` ma wyłączone `ARP Flooding` (`arpFlood: no`), więc po wygaśnięciu cichego hosta `10.104.1.99` w Spine COOP zapytania ARP z `10.104.1.20` są odrzucane zamiast rozsyłane po `vlan-104`.',
          feedback:
            'Potwierdzone: `arpFlood: no`, brak `10.104.1.99` w COOP `ip-db` i rosnący licznik `ARP Glean/Flood Suppressed`.'
        },
        {
          id: 'aci403-h2',
          label: '`BD-ERP-104` ma ustawione `unkMacUcastAct: proxy`, gubiąc nieznany unicast.',
          feedback:
            'Obalone: `moquery` pokazuje `unkMacUcastAct: flood`; błąd występuje wcześniej na etapie ARP (`arpFlood: no`).'
        },
        {
          id: 'aci403-h3',
          label: 'Izolacja wewnątrz EPG blokuje `10.104.1.20` przed dostępem do `10.104.1.99`.',
          feedback:
            'Obalone: `pcEnfPref` jest `unenforced`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci403-a1',
            label: 'Włącz `ARP Flooding` (`arpFlood: yes`) na `BD-ERP-104` (z zachowaniem `unkMacUcastAct: flood` i `limitIpLearnToSubnet: yes`), aby zapytania ARP docierały przez GIPo do `ALPHA-LEAF-104`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca standardowe rozsyłanie ARP w `BD-ERP-104`, zapewniając niezawodne nocne kopie zapasowe.'
          },
          {
            id: 'aci403-a2',
            label: 'Ustaw `unkMacUcastAct: proxy` na `BD-ERP-104` przy zachowaniu `arpFlood: no`.',
            feedback:
              'Pogarsza sytuację: ARP nadal będzie odrzucane, a `proxy` zablokuje dodatkowo nieznany unicast.'
          },
          {
            id: 'aci403-a3',
            label: 'Usuń podsieć `10.104.1.1/24` z `BD-ERP-104`, przełączając BD w czysty tryb L2.',
            feedback:
              'Destrukcyjne: usuwa bramę domyślną `10.104.1.1` dla wszystkich serwerów `EPG-ERP-MFG`.'
          }
        ],
        preconditions: [
          'Zweryfikuj wielkość domeny `BD-ERP-104` (`<500` hostów), aby rozgłaszanie ARP przez GIPo nie obciążało sieci.',
          'Utrzymaj `limitIpLearnToSubnet: yes` na `BD-ERP-104`.'
        ],
        riskWarning:
          'Włączenie `arpFlood: yes` zwiększa ruch broadcast ARP na przełącznikach z `BD-ERP-104`; nie stosuj go na gigantycznych płaskich segmentach.',
        preventionSummary:
          'Domyślnie konfiguruj `arpFlood: yes` i `unkMacUcastAct: flood` dla Bridge Domains obsługujących serwery i systemy backupu.'
      }
    }
  });

  // 404. Endpoint Learning & Forwarding: Spine COOP stale entry
  addSim({
    id: 'aci-sim-404',
    en: {
      title: 'Traffic From Border Leaf to EPG-DB Host 10.103.1.40 Blackholes While Hosts on ALPHA-LEAF-103 Reach It Normally',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After an emergency physical port move of database node `10.103.1.40` (`MAC 0050.5688.1040`) from `ALPHA-LEAF-104` (which subsequently lost an optic and stayed offline for maintenance) to `ALPHA-LEAF-103` `Eth1/7`, servers already located on `ALPHA-LEAF-103` reach `10.103.1.40` cleanly, yet traffic entering from `ALPHA-BL-105` or `ALPHA-LEAF-101` drops completely.',
        reportedTopology:
          'Moved DB (`10.103.1.40`) now on `ALPHA-LEAF-103` (`TEP 10.0.16.66`); old host leaf `ALPHA-LEAF-104` (`TEP 10.0.16.67`); remote ingress `ALPHA-LEAF-101` (`TEP 10.0.16.64`) -> `ALPHA-SPINE-101/102` COOP.',
        initialConstraints:
          'Do not bounce `ALPHA-SPINE-101` or `ALPHA-SPINE-102` simultaneously or disrupt `EPG-DB` traffic on `ALPHA-LEAF-103`.'
      },
      stage2Probes: [
        {
          id: 'aci404-p1',
          label: 'Compare `show endpoint ip 10.103.1.40` on `ALPHA-LEAF-103` & `ALPHA-LEAF-101` against Spine COOP `ip-db` and `show coop internal info` on `ALPHA-SPINE-101/102`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-103# show endpoint ip 10.103.1.40 detail\nALPHA-LEAF-101# show endpoint ip 10.103.1.40 detail\nALPHA-SPINE-101# show coop internal info ip-db | grep -A3 10.103.1.40\nALPHA-SPINE-101# show coop internal info repo-zombies | grep 10.103.1.40',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-103# show endpoint ip 10.103.1.40 detail\n' +
            'MAC: 0050.5688.1040  IP: 10.103.1.40  Flags: L (Local)  If: eth1/7   [Correct local TEP 10.0.16.66]\n' +
            'ALPHA-LEAF-101# show endpoint ip 10.103.1.40 detail\n' +
            'MAC: 0050.5688.1040  IP: 10.103.1.40  Flags: vPC/Remote  TEP: 10.0.16.67 (ALPHA-LEAF-104)  [STALE!]\n' +
            'ALPHA-SPINE-101# show coop internal info ip-db | grep -A3 10.103.1.40\n' +
            'IP: 10.103.1.40  TEP: 10.0.16.67 (ALPHA-LEAF-104)  Publisher: 10.0.16.67  SeqNo: 912  [Stale higher SeqNo / ZMQ stall from node 114!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-LEAF-103` has `10.103.1.40` learned locally (`eth1/7`), so local traffic on `Node 113` works. However, `ALPHA-SPINE-101` COOP database still holds a stale entry pointing to old TEP `10.0.16.67` (`ALPHA-LEAF-104`) with a higher/stale publish state (e.g., `Node 114` went offline before withdrawing or `Node 113` EPM-to-COOP citizen announcement failed to supersede it), so Spine Proxy and remote leaves encapsulate packets to dead TEP `10.0.16.67`!'
        },
        {
          id: 'aci404-p2',
          label: 'Verify `ALPHA-LEAF-103` COOP citizen adjacency (`show coop internal info adj`) to `ALPHA-SPINE-101/102`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-103# show coop internal info adj',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Oracle 10.0.0.101 (ALPHA-SPINE-101): State: UP   Oracle 10.0.0.102 (ALPHA-SPINE-102): State: UP',
          analysis:
            'Confirms `ALPHA-LEAF-103` has active COOP citizen-to-oracle sessions; the specific `10.103.1.40` record on the oracle is stale.'
        },
        {
          id: 'aci404-p3',
          label: 'Check `L3OUT-WAN-BGP` routing table on `ALPHA-BL-105` for `10.103.1.0/24`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-BL-105# show ip route vrf TEN-PRODUCTION:VRF-PROD 10.103.1.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.103.1.0/24, ubest/mbest: 1/0, attached, pervasive',
          analysis:
            'Low-signal detour (+5 min MTTR): the BD `/24` route is present on `ALPHA-BL-105`; forwarding fails at the VXLAN TEP lookup to `10.0.16.67`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci404-h1',
          label: 'Spine COOP (`ALPHA-SPINE-101/102`) retains a stale TEP mapping (`10.0.16.67` -> `ALPHA-LEAF-104`) for `10.103.1.40`, misdirecting Spine Hardware Proxy and remote leaf VXLAN traffic away from `ALPHA-LEAF-103` (`10.0.16.66`).',
          isCorrect: true,
          feedback:
            'Confirmed: `Node 113` holds `10.103.1.40` locally (`eth1/7`), while Spine COOP `ip-db` and `Node 111` still point to old TEP `10.0.16.67`.'
        },
        {
          id: 'aci404-h2',
          label: '`ALPHA-LEAF-103` failed to learn `10.103.1.40` locally.',
          isCorrect: false,
          feedback:
            'Disproved: `show endpoint` on `Node 113` has `Flags: L` on `eth1/7` and local hosts on `Node 113` reach it.'
        },
        {
          id: 'aci404-h3',
          label: '`BD-DB-103` is missing from `ALPHA-BL-105` routing table.',
          isCorrect: false,
          feedback:
            'Disproved: `10.103.1.0/24` is installed on `ALPHA-BL-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci404-a1',
            label: 'Clear the stale endpoint/COOP record on the remote/old leaf & trigger a fresh local EPM publish from `ALPHA-LEAF-103` (or `clear coop` / `clear system internal epm endpoint` for `10.103.1.40` and trigger a GARP/ping from `10.103.1.40` + clear stale remote entry on `ALPHA-LEAF-101`), verifying Spine COOP `ip-db` updates to `10.0.16.66`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: flushes the stale `10.0.16.67` COOP/remote cache and republishes `10.103.1.40` cleanly from `ALPHA-LEAF-103` (`10.0.16.66`) with zero spine outage.'
          },
          {
            id: 'aci404-a2',
            label: 'Reload both `ALPHA-SPINE-101` and `ALPHA-SPINE-102` simultaneously.',
            isSafe: false,
            feedback:
              'Violates constraint and causes a total `Pod 1` inter-leaf fabric outage.'
          },
          {
            id: 'aci404-a3',
            label: 'Delete `BD-DB-103` and recreate it on `APIC-ALPHA-01`.',
            isSafe: false,
            feedback:
              'Catastrophic: drops every production database server in `BD-DB-103`.'
          }
        ],
        preconditions: [
          'Confirm `ALPHA-LEAF-104` (`10.0.16.67`) no longer has `10.103.1.40` physically connected on any port.',
          'Check both `ALPHA-SPINE-101` and `ALPHA-SPINE-102` COOP `ip-db` since anycast COOP oracles sync between spines.'
        ],
        riskWarning:
          'Never run `clear system internal epm endpoint` without specifying the target MAC/IP/VRF—clearing the entire EPM table on a production leaf briefly drops all local hosts.',
        fixCommands:
          '! 1) Clear stale remote/COOP entry and force re-announce from Node 113:\n' +
          'ALPHA-LEAF-101# clear system internal epm endpoint ip 10.103.1.40 vrf TEN-PRODUCTION:VRF-PROD\n' +
          'ALPHA-LEAF-103# clear system internal epm endpoint ip 10.103.1.40 vrf TEN-PRODUCTION:VRF-PROD\n' +
          '! 2) Trigger immediate GARP / traffic from 10.103.1.40 (or ping from Node 113 SVI) so EPM publishes fresh SeqNo to Spine COOP',
        rollbackCommands:
          '! Endpoint re-learns automatically on next packet/ARP from 10.103.1.40; no persistent config altered',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-SPINE-101# show coop internal info ip-db | grep -A2 10.103.1.40\n' +
          'IP: 10.103.1.40  TEP: 10.0.16.66 (ALPHA-LEAF-103)  Publisher: 10.0.16.66\n' +
          'ALPHA-LEAF-101# show endpoint ip 10.103.1.40\n' +
          ' 10.103.1.40   0050.5688.1040   R   tunnel   10.0.16.66',
        preventionSummary:
          'Gracefully drain/GIR (`maintMaintGrp`) a leaf before pulling uplinks or moving physical cables so COOP withdraws local endpoints cleanly before link loss.'
      }
    },
    uk: {
      title: 'Трафік із Border Leaf до хоста EPG-DB 10.103.1.40 зникає, хоча хости на ALPHA-LEAF-103 бачать його нормально',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після аварійного перепідключення вузла БД `10.103.1.40` (`MAC 0050.5688.1040`) з `ALPHA-LEAF-104` (який згодом втратив оптику і лишився в обслуговуванні) на `ALPHA-LEAF-103` `Eth1/7`, сервери на самому `ALPHA-LEAF-103` досягають `10.103.1.40`, але трафік від `ALPHA-BL-105` чи `ALPHA-LEAF-101` повністю губиться.',
        reportedTopology:
          'Перенесена БД (`10.103.1.40`) тепер на `ALPHA-LEAF-103` (`TEP 10.0.16.66`); старий leaf `ALPHA-LEAF-104` (`TEP 10.0.16.67`); віддалений `ALPHA-LEAF-101` (`TEP 10.0.16.64`) -> `ALPHA-SPINE-101/102` COOP.',
        initialConstraints:
          'Не перезавантажуйте `ALPHA-SPINE-101` і `ALPHA-SPINE-102` одночасно та не переривайте трафік `EPG-DB` на `ALPHA-LEAF-103`.'
      },
      stage2Probes: [
        {
          id: 'aci404-p1',
          label: 'Порівняти `show endpoint ip 10.103.1.40` на `ALPHA-LEAF-103` і `ALPHA-LEAF-101` із базою Spine COOP `ip-db` на `ALPHA-SPINE-101`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-LEAF-103` має локальний запис `10.103.1.40` (`eth1/7`), але Spine COOP `ip-db` і віддалений `Node 111` досі тримають застарілий запис зі старим TEP `10.0.16.67` (`ALPHA-LEAF-104`), спрямовуючи VXLAN-пакети на вимкнений комутатор!'
        },
        {
          id: 'aci404-p2',
          label: 'Перевірити сусідство COOP (`show coop internal info adj`) на `ALPHA-LEAF-103`',
          analysis:
            'Підтверджує, що сесії COOP між `Node 113` і оракулами Spine у стані `UP`; застарів саме конкретний запис `10.103.1.40`.'
        },
        {
          id: 'aci404-p3',
          label: 'Перевірити таблицю маршрутів для `10.103.1.0/24` на `ALPHA-BL-105`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): префікс BD є в таблиці; втрата стається при VXLAN-інкапсуляції до хибного TEP `10.0.16.67`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci404-h1',
          label: 'Spine COOP (`ALPHA-SPINE-101/102`) зберігає застарілий TEP-мапінг (`10.0.16.67` -> `ALPHA-LEAF-104`) для `10.103.1.40`, спрямовуючи Hardware Proxy та віддалений VXLAN-трафік повз `ALPHA-LEAF-103` (`10.0.16.66`).',
          feedback:
            'Підтверджено: `Node 113` тримає `10.103.1.40` локально (`eth1/7`), тоді як COOP `ip-db` і `Node 111` усе ще вказують на `10.0.16.67`.'
        },
        {
          id: 'aci404-h2',
          label: '`ALPHA-LEAF-103` не вивчив `10.103.1.40` локально.',
          feedback:
            'Спростовано: `show endpoint` на `Node 113` показує `Flags: L` на `eth1/7`, і локальні хости працюють.'
        },
        {
          id: 'aci404-h3',
          label: 'Підмережа `BD-DB-103` відсутня в таблиці маршрутів `ALPHA-BL-105`.',
          feedback:
            'Спростовано: маршрут `10.103.1.0/24` присутній на `ALPHA-BL-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci404-a1',
            label: 'Прицільно очистити застарілий запис `10.103.1.40` у віддалених кешах і переініціювати публікацію EPM з `ALPHA-LEAF-103` (через `clear system internal epm endpoint ip 10.103.1.40` + GARP/пінг із хоста), перевіривши оновлення Spine COOP на `10.0.16.66`.',
            feedback:
              'Затверджене детерміноване виправлення: скидає застарілий кеш `10.0.16.67` і чисто публікує `10.103.1.40` від `ALPHA-LEAF-103` (`10.0.16.66`) без перезавантаження spine.'
          },
          {
            id: 'aci404-a2',
            label: 'Одночасно перезавантажити `ALPHA-SPINE-101` та `ALPHA-SPINE-102`.',
            feedback:
              'Порушує обмеження і спричиняє повний блекаут між-leaf трафіку в `Pod 1`.'
          },
          {
            id: 'aci404-a3',
            label: 'Видалити й заново створити `BD-DB-103` на `APIC-ALPHA-01`.',
            feedback:
              'Катастрофічно: покладе всі продакшн-бази даних у `BD-DB-103`.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `10.103.1.40` фізично відключений від усіх портів `ALPHA-LEAF-104` (`10.0.16.67`).',
          'Перевірте `ip-db` на обох `ALPHA-SPINE-101` і `102`, оскільки anycast COOP-оракули синхронізуються між собою.'
        ],
        riskWarning:
          'Ніколи не виконуйте `clear system internal epm endpoint` без зазначення конкретного IP/MAC/VRF — повне очищення таблиці EPM короткочасно покладе всі локальні хости на leaf.',
        preventionSummary:
          'Завжди переводьте leaf у режим обслуговування/GIR (`maintMaintGrp`) перед фізичним перенесенням кабелів або зняттям аплінків, щоб COOP коректно відкликав старі записи.'
      }
    },
    pl: {
      title: 'Ruch z Border Leaf do hosta EPG-DB 10.103.1.40 ginie, podczas gdy hosty na ALPHA-LEAF-103 osiągają go normalnie',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po awaryjnym przepięciu fizycznym węzła BD `10.103.1.40` (`MAC 0050.5688.1040`) z `ALPHA-LEAF-104` (który następnie stracił optykę i pozostał wyłączony do konserwacji) na `ALPHA-LEAF-103` `Eth1/7`, serwery na `ALPHA-LEAF-103` osiągają `10.103.1.40`, ale ruch z `ALPHA-BL-105` lub `ALPHA-LEAF-101` całkowicie ginie.',
        reportedTopology:
          'Przeniesiona BD (`10.103.1.40`) teraz na `ALPHA-LEAF-103` (`TEP 10.0.16.66`); stary leaf `ALPHA-LEAF-104` (`TEP 10.0.16.67`); zdalny `ALPHA-LEAF-101` (`TEP 10.0.16.64`) -> `ALPHA-SPINE-101/102` COOP.',
        initialConstraints:
          'Nie restartuj jednocześnie `ALPHA-SPINE-101` i `ALPHA-SPINE-102` ani nie przerywaj ruchu `EPG-DB` na `ALPHA-LEAF-103`.'
      },
      stage2Probes: [
        {
          id: 'aci404-p1',
          label: 'Porównaj `show endpoint ip 10.103.1.40` na `ALPHA-LEAF-103` i `ALPHA-LEAF-101` z bazą Spine COOP `ip-db` na `ALPHA-SPINE-101`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-LEAF-103` ma lokalny wpis `10.103.1.40` (`eth1/7`), lecz Spine COOP `ip-db` oraz `Node 111` nadal utrzymują przestarzały wpis ze starym TEP `10.0.16.67` (`ALPHA-LEAF-104`), kierując ramki VXLAN do niedostępnego przełącznika!'
        },
        {
          id: 'aci404-p2',
          label: 'Sprawdź sąsiedztwo COOP (`show coop internal info adj`) na `ALPHA-LEAF-103`',
          analysis:
            'Potwierdza, że sesje COOP między `Node 113` a wyroczniami Spine są `UP`; nieaktualny jest sam rekord `10.103.1.40`.'
        },
        {
          id: 'aci404-p3',
          label: 'Sprawdź tablicę routingu dla `10.103.1.0/24` na `ALPHA-BL-105`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): prefiks BD znajduje się w tablicy; problemem jest błędny cel VXLAN TEP `10.0.16.67`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci404-h1',
          label: 'Spine COOP (`ALPHA-SPINE-101/102`) utrzymuje przestarzałe mapowanie TEP (`10.0.16.67` -> `ALPHA-LEAF-104`) dla `10.103.1.40`, kierując Hardware Proxy i zdalny ruch VXLAN poza `ALPHA-LEAF-103` (`10.0.16.66`).',
          feedback:
            'Potwierdzone: `Node 113` ma `10.103.1.40` lokalnie (`eth1/7`), a COOP `ip-db` i `Node 111` wciąż wskazują `10.0.16.67`.'
        },
        {
          id: 'aci404-h2',
          label: '`ALPHA-LEAF-103` nie nauczył się lokalnie `10.103.1.40`.',
          feedback:
            'Obalone: `show endpoint` na `Node 113` wykazuje `Flags: L` na `eth1/7`, a ruch lokalny działa.'
        },
        {
          id: 'aci404-h3',
          label: 'Podsieć `BD-DB-103` nie istnieje w tablicy routingu `ALPHA-BL-105`.',
          feedback:
            'Obalone: trasa `10.103.1.0/24` jest obecna na `ALPHA-BL-105`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci404-a1',
            label: 'Wyczyść precyzyjnie przestarzały wpis `10.103.1.40` na zdalnym/lokalnym EPM (`clear system internal epm endpoint ip 10.103.1.40`) i wywołaj świeże ogłoszenie GARP/ping z `10.103.1.40` na `ALPHA-LEAF-103`, weryfikując aktualizację Spine COOP na `10.0.16.66`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa przestarzały wpis `10.0.16.67` i odświeża `10.103.1.40` z `ALPHA-LEAF-103` (`10.0.16.66`) bez przerywania pracy spine.'
          },
          {
            id: 'aci404-a2',
            label: 'Zrestartuj równocześnie `ALPHA-SPINE-101` i `ALPHA-SPINE-102`.',
            feedback:
              'Narusza ograniczenie i wywołuje pełną przerwę komunikacji między przełącznikami leaf w `Pod 1`.'
          },
          {
            id: 'aci404-a3',
            label: 'Usuń i utwórz ponownie `BD-DB-103` w `APIC-ALPHA-01`.',
            feedback:
              'Katastrofalne: odcina wszystkie produkcyjne bazy danych w `BD-DB-103`.'
          }
        ],
        preconditions: [
          'Potwierdź, że `10.103.1.40` jest fizycznie odłączony od `ALPHA-LEAF-104` (`10.0.16.67`).',
          'Zweryfikuj `ip-db` na obu `ALPHA-SPINE-101` i `102`, ponieważ wyrocznie COOP synchronizują wpisy.'
        ],
        riskWarning:
          'Nigdy nie używaj `clear system internal epm endpoint` bez wskazania konkretnego IP/MAC/VRF — wyczyszczenie całej tablicy EPM chwilowo zerwie ruch wszystkich lokalnych hostów.',
        preventionSummary:
          'Wprowadzaj przełącznik leaf w tryb konserwacji/GIR (`maintMaintGrp`) przed przepinaniem kabli lub odłączaniem uplinków, aby COOP czysto wycofał lokalne endpointy.'
      }
    }
  });

  // 405. Endpoint Learning & Forwarding: Missing return path despite bidirectional forward hit
  addSim({
    id: 'aci-sim-405',
    en: {
      title: 'Inter-VRF Query From EPG-DEV-APP Reaches Shared DNS Server 10.90.0.53 Yet Every DNS Reply Disappears Inside ACI',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Packet captures on `EPG-SHARED-DNS-AD` (`10.90.0.53`, `VRF-SHARED`) prove `UDP/53` requests arrive from `EPG-DEV-APP` (`10.201.1.35`, `VRF-DEV`) and the DNS server transmits replies back toward `10.201.1.35`, and `show zoning-rule` confirms bidirectional `UDP/53` rules exist on `ALPHA-LEAF-101`, yet `10.201.1.35` receives zero replies.',
        reportedTopology:
          '`EPG-DEV-APP` (`10.201.1.35`, `BD-DEV-201`, `VRF-DEV`) --[`CON-SHARED-DNS-AD` (`global`)]--> `EPG-SHARED-DNS-AD` (`10.90.0.53`, `BD-SHARED-DNS-AD`, `VRF-SHARED`).',
        initialConstraints:
          'Do not collapse `VRF-DEV` into `VRF-SHARED` or leak unrelated `VRF-DEV` subnets into `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci405-p1',
          label: 'Inspect `show ip route 10.201.1.0/24` inside `VRF-SHARED` on `ALPHA-LEAF-101` and `fvSubnet` `scope` on `BD-DEV-201`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show ip route vrf TEN-SHARED:VRF-SHARED 10.201.1.0/24\nALPHA-LEAF-101# show ip route vrf TEN-DEVELOPMENT:VRF-DEV 10.90.0.0/24\nAPIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-DEV-201"\' | egrep "ip|scope"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show ip route vrf TEN-DEVELOPMENT:VRF-DEV 10.90.0.0/24\n' +
            '10.90.0.0/24, ubest/mbest: 1/0, attached, direct (pervasive leaked)\n' +
            'ALPHA-LEAF-101# show ip route vrf TEN-SHARED:VRF-SHARED 10.201.1.0/24\n' +
            '% Route not found in TEN-SHARED:VRF-SHARED!   [No return route in VRF-SHARED!]\n' +
            'APIC-ALPHA-01# moquery -c fvSubnet -f \'fv.Subnet.dn*"BD-DEV-201"\'\n' +
            'ip: 10.201.1.1/24   scope: private   [Missing "shared" flag!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-SHARED-DNS-AD` (`10.90.0.1/24`) has `shared`, so the forward route `10.90.0.0/24` leaked into `VRF-DEV`, and `CON-SHARED-DNS-AD` (`global`) programmed bidirectional `zoning-rule` hits. However, `BD-DEV-201` subnet `10.201.1.1/24` has `scope: private` instead of `shared` (`Shared between VRFs`), so ACI never leaked the consumer return route `10.201.1.0/24` into `VRF-SHARED`—dropping every DNS reply at L3 lookup!'
        },
        {
          id: 'aci405-p2',
          label: 'Inspect `show zoning-rule` hit counters for `UDP/53` in `VRF-SHARED` and `VRF-DEV`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show zoning-rule | grep -E "53 .*16395"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rule 4201: SrcEPG 16395 (EPG-DEV-APP) -> DstEPG 16400 (EPG-SHARED-DNS-AD)  Filter: dst_port 53  Hits: 482\n' +
            'Rule 4202: SrcEPG 16400 -> DstEPG 16395  Filter: src_port 53  Hits: 0  [Dropped before zoning check by missing return route!]',
          analysis:
            'Confirms the forward rule matches (`Hits: 482`), while the return rule hits zero because L3 routing lookup in `VRF-SHARED` drops packets to unknown `10.201.1.35` before policy lookup completes.'
        },
        {
          id: 'aci405-p3',
          label: 'Verify `CON-SHARED-DNS-AD` `scope` is `global`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c vzBrCP -f \'vz.BrCP.name=="CON-SHARED-DNS-AD"\' | grep scope',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'scope: global',
          analysis:
            'Low-signal detour (+5 min MTTR): contract scope is already `global` (proven by `10.90.0.0/24` leaking into `VRF-DEV`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci405-h1',
          label: '`BD-DEV-201` subnet `10.201.1.1/24` is set to `scope: private` without `shared` (`Shared between VRFs`), preventing `10.201.1.0/24` from leaking into `VRF-SHARED` for the return path despite bidirectional contracts.',
          isCorrect: true,
          feedback:
            'Confirmed: `VRF-DEV` has `10.90.0.0/24` (`Rule 4201` hits `482`), whereas `VRF-SHARED` has zero route for `10.201.1.0/24` because `BD-DEV-201` lacks `shared`.'
        },
        {
          id: 'aci405-h2',
          label: '`CON-SHARED-DNS-AD` is missing `revFltPorts: yes`.',
          isCorrect: false,
          feedback:
            'Disproved: `Rule 4202` (`src_port 53`) already exists in leaf TCAM; `Hits: 0` occurs because `VRF-SHARED` lacks a route for `10.201.1.0/24`.'
        },
        {
          id: 'aci405-h3',
          label: 'The DNS server `10.90.0.53` is missing a default gateway.',
          isCorrect: false,
          feedback:
            'Disproved: `VRF-PROD` reaches `10.90.0.53` normally and the server emits reply frames back to `10.201.1.35`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci405-a1',
            label: 'Add `shared` (`Shared between VRFs`) to `BD-DEV-201` subnet `10.201.1.1/24` (`scope: private,shared`), allowing ACI to leak `10.201.1.0/24` strictly into `VRF-SHARED` via `CON-SHARED-DNS-AD` without exposing it to `VRF-PROD` or `L3OUT-WAN-BGP`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: `scope: private,shared` enables symmetric inter-VRF return routing into `VRF-SHARED` while keeping `BD-DEV-201` private from external L3Outs and `VRF-PROD`.'
          },
          {
            id: 'aci405-a2',
            label: 'Add `public` (`Advertised Externally`) to `BD-DEV-201` without `shared`.',
            isSafe: false,
            feedback:
              'Ineffective and risky: `public` only advertises to L3Outs inside the same VRF; it does NOT leak the subnet across VRFs into `VRF-SHARED`.'
          },
          {
            id: 'aci405-a3',
            label: 'Configure a static route `10.201.1.0/24` on `VRF-SHARED` pointing to `10.90.0.1`.',
            isSafe: false,
            feedback:
              'Invalid: points `10.201.1.0/24` back to `BD-SHARED-DNS-AD` SVI in `VRF-SHARED`, creating a routing loop instead of leaking from `VRF-DEV`.'
          }
        ],
        preconditions: [
          'Confirm `10.201.1.0/24` does not overlap any existing subnet inside `VRF-SHARED`.',
          'Keep `public` unchecked (`scope: private,shared`) if `BD-DEV-201` sandbox must remain unreachable from corporate WAN.'
        ],
        riskWarning:
          'Setting `shared` leaks `10.201.1.0/24` into every VRF with which `EPG-DEV-APP` shares a `global`/`tenant` contract—verify `EPG-DEV-APP` only consumes `CON-SHARED-DNS-AD` across VRFs.',
        fixCommands:
          '! Enable Shared between VRFs on BD-DEV-201 subnet 10.201.1.1/24 (keeping private from WAN):\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-DEVELOPMENT/BD-BD-DEV-201/subnet-[10.201.1.1/24].json" \\\n' +
          '  -d \'{"fvSubnet":{"attributes":{"scope":"private,shared"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-DEVELOPMENT/BD-BD-DEV-201/subnet-[10.201.1.1/24].json" \\\n' +
          '  -d \'{"fvSubnet":{"attributes":{"scope":"private"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show ip route vrf TEN-SHARED:VRF-SHARED 10.201.1.0/24\n' +
          '10.201.1.0/24, ubest/mbest: 1/0, attached, direct (pervasive leaked from TEN-DEVELOPMENT:VRF-DEV)\n' +
          '! nslookup from 10.201.1.35 to 10.90.0.53 resolves in <1ms; Rule 4202 Hits incrementing',
        preventionSummary:
          'Enforce a checklist rule for all inter-VRF shared-service consumers: BOTH provider and consumer BD subnets require the `shared` scope flag.'
      }
    },
    uk: {
      title: 'Між-VRF DNS-запит з EPG-DEV-APP доходить до 10.90.0.53, але кожна відповідь зникає всередині ACI',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Дамп на `EPG-SHARED-DNS-AD` (`10.90.0.53`, `VRF-SHARED`) доводить, що `UDP/53`-запити надходять від `EPG-DEV-APP` (`10.201.1.35`, `VRF-DEV`) і сервер відсилає відповіді до `10.201.1.35`, а `show zoning-rule` показує двосторонні правила `UDP/53` на `ALPHA-LEAF-101`, проте `10.201.1.35` не отримує жодної відповіді.',
        reportedTopology:
          '`EPG-DEV-APP` (`10.201.1.35`, `BD-DEV-201`, `VRF-DEV`) --[`CON-SHARED-DNS-AD` (`global`)]--> `EPG-SHARED-DNS-AD` (`10.90.0.53`, `BD-SHARED-DNS-AD`, `VRF-SHARED`).',
        initialConstraints:
          'Не обʼєднуйте `VRF-DEV` із `VRF-SHARED` і не експортуйте підмережі `VRF-DEV` у `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci405-p1',
          label: 'Перевірити `show ip route 10.201.1.0/24` у `VRF-SHARED` на `ALPHA-LEAF-101` та `scope` підмережі `BD-DEV-201`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `10.90.0.0/24` потрапила у `VRF-DEV`, і `CON-SHARED-DNS-AD` (`global`) запрограмував двосторонні правила. Але `BD-DEV-201` (`10.201.1.1/24`) має `scope: private` без `shared` (`Shared between VRFs`), тому зворотний маршрут `10.201.1.0/24` не потрапив у `VRF-SHARED`!'
        },
        {
          id: 'aci405-p2',
          label: 'Перевірити лічильники влучень `show zoning-rule` для `UDP/53` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує влучення прямого правила (`Hits: 482`) та `Hits: 0` на зворотному правилі, бо L3-пошук у `VRF-SHARED` відкидає пакет до перевірки політики.'
        },
        {
          id: 'aci405-p3',
          label: 'Перевірити `scope` контракту `CON-SHARED-DNS-AD`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `scope` уже `global` (інакше й `10.90.0.0/24` не потрапила б у `VRF-DEV`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci405-h1',
          label: 'Підмережа `10.201.1.1/24` у `BD-DEV-201` має `scope: private` без прапорця `shared` (`Shared between VRFs`), через що зворотний маршрут `10.201.1.0/24` не потрапляє у `VRF-SHARED` попри двосторонній контракт.',
          feedback:
            'Підтверджено: `VRF-DEV` бачить `10.90.0.0/24` (`Rule 4201` `482` влучення), тоді як `VRF-SHARED` не має маршруту до `10.201.1.0/24`.'
        },
        {
          id: 'aci405-h2',
          label: 'У `CON-SHARED-DNS-AD` вимкнено `revFltPorts: yes`.',
          feedback:
            'Спростовано: `Rule 4202` (`src_port 53`) присутнє в TCAM; `Hits: 0` виникає через відсутній маршрут у `VRF-SHARED`.'
        },
        {
          id: 'aci405-h3',
          label: 'На DNS-сервері `10.90.0.53` відсутній шлюз за замовчуванням.',
          feedback:
            'Спростовано: `VRF-PROD` працює з `10.90.0.53` нормально, і сервер надсилає відповіді до `10.201.1.35`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci405-a1',
            label: 'Додати `shared` (`Shared between VRFs`) до підмережі `10.201.1.1/24` у `BD-DEV-201` (`scope: private,shared`), щоб `10.201.1.0/24` безпечно потрапила у `VRF-SHARED` без витоку до `VRF-PROD` або WAN.',
            feedback:
              'Затверджене детерміноване виправлення: `private,shared` вмикає симетричну зворотну маршрутизацію у `VRF-SHARED`, зберігаючи приватність від L3Out і `VRF-PROD`.'
          },
          {
            id: 'aci405-a2',
            label: 'Додати `public` (`Advertised Externally`) до `BD-DEV-201` без `shared`.',
            feedback:
              'Неефективно: `public` стосується лише L3Out у межах того ж VRF і не передає маршрут у `VRF-SHARED`.'
          },
          {
            id: 'aci405-a3',
            label: 'Прописати статичний маршрут `10.201.1.0/24` у `VRF-SHARED` через `10.90.0.1`.',
            feedback:
              'Помилково: спрямує трафік назад у `BD-SHARED-DNS-AD` замість `VRF-DEV`, створивши петлю.'
          }
        ],
        preconditions: [
          'Перевірте відсутність перетину `10.201.1.0/24` з підмережами всередині `VRF-SHARED`.',
          'Не вмикайте `public` (`scope: private,shared`), щоб пісочниця `BD-DEV-201` залишалася закритою для зовнішнього WAN.'
        ],
        riskWarning:
          'Прапорець `shared` передає `10.201.1.0/24` у кожен VRF, із яким `EPG-DEV-APP` має `global`/`tenant` контракт — переконайтеся у відсутності зайвих глобальних контрактів.',
        preventionSummary:
          'Запровадьте правило: при між-VRF сервісах прапорець `shared` обовʼязковий на підмережах ЯК провайдера, ТАК І споживача.'
      }
    },
    pl: {
      title: 'Zapytanie między VRF z EPG-DEV-APP dociera do serwera DNS 10.90.0.53, lecz każda odpowiedź ginie wewnątrz ACI',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Zrzuty pakietów na `EPG-SHARED-DNS-AD` (`10.90.0.53`, `VRF-SHARED`) dowodzą, że żądania `UDP/53` docierają z `EPG-DEV-APP` (`10.201.1.35`, `VRF-DEV`) i serwer wysyła odpowiedzi do `10.201.1.35`, a `show zoning-rule` wykazuje dwukierunkowe reguły `UDP/53` na `ALPHA-LEAF-101`, mimo to `10.201.1.35` nie dostaje odpowiedzi.',
        reportedTopology:
          '`EPG-DEV-APP` (`10.201.1.35`, `BD-DEV-201`, `VRF-DEV`) --[`CON-SHARED-DNS-AD` (`global`)]--> `EPG-SHARED-DNS-AD` (`10.90.0.53`, `BD-SHARED-DNS-AD`, `VRF-SHARED`).',
        initialConstraints:
          'Nie łącz `VRF-DEV` z `VRF-SHARED` ani nie wyciekaj podsieci `VRF-DEV` do `VRF-PROD`.'
      },
      stage2Probes: [
        {
          id: 'aci405-p1',
          label: 'Sprawdź `show ip route 10.201.1.0/24` w `VRF-SHARED` na `ALPHA-LEAF-101` oraz `scope` podsieci `BD-DEV-201`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): trasa `10.90.0.0/24` wyciekła do `VRF-DEV`, a `CON-SHARED-DNS-AD` (`global`) ma reguły dwukierunkowe. Jednak podsieć `BD-DEV-201` (`10.201.1.1/24`) ma `scope: private` bez flagi `shared` (`Shared between VRFs`), więc trasa powrotna `10.201.1.0/24` nie została przekazana do `VRF-SHARED`!'
        },
        {
          id: 'aci405-p2',
          label: 'Sprawdź liczniki trafień `show zoning-rule` dla `UDP/53` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza trafienia w regule wychodzącej (`Hits: 482`) oraz `Hits: 0` w regule powrotnej, bo brak trasy w `VRF-SHARED` odrzuca pakiet przed kontrolą polityki.'
        },
        {
          id: 'aci405-p3',
          label: 'Zweryfikuj `scope` kontraktu `CON-SHARED-DNS-AD`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `scope` to już `global` (w przeciwnym razie `10.90.0.0/24` nie trafiłaby do `VRF-DEV`).'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci405-h1',
          label: 'Podsieć `10.201.1.1/24` w `BD-DEV-201` ma `scope: private` bez `shared` (`Shared between VRFs`), co uniemożliwia wyciek trasy powrotnej `10.201.1.0/24` do `VRF-SHARED` mimo dwukierunkowych kontraktów.',
          feedback:
            'Potwierdzone: `VRF-DEV` widzi `10.90.0.0/24` (`Rule 4201` `482` trafień), lecz `VRF-SHARED` nie ma trasy dla `10.201.1.0/24`.'
        },
        {
          id: 'aci405-h2',
          label: 'W `CON-SHARED-DNS-AD` brakuje `revFltPorts: yes`.',
          feedback:
            'Obalone: `Rule 4202` (`src_port 53`) istnieje w TCAM; `Hits: 0` wynika z braku trasy powrotnej w `VRF-SHARED`.'
        },
        {
          id: 'aci405-h3',
          label: 'Serwer DNS `10.90.0.53` nie ma bramy domyślnej.',
          feedback:
            'Obalone: `VRF-PROD` komunikuje się z `10.90.0.53` poprawnie, a serwer wysyła odpowiedzi do `10.201.1.35`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci405-a1',
            label: 'Dodaj `shared` (`Shared between VRFs`) do podsieci `10.201.1.1/24` w `BD-DEV-201` (`scope: private,shared`), aby ACI przekazało `10.201.1.0/24` do `VRF-SHARED` bez wystawiania jej do `VRF-PROD` lub WAN.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: `private,shared` włącza symetryczną trasę powrotną w `VRF-SHARED`, zachowując prywatność wobec L3Out i `VRF-PROD`.'
          },
          {
            id: 'aci405-a2',
            label: 'Dodaj `public` (`Advertised Externally`) do `BD-DEV-201` bez `shared`.',
            feedback:
              'Nieskuteczne: `public` ogłasza trasę tylko do L3Out w tym samym VRF i nie przekazuje jej do `VRF-SHARED`.'
          },
          {
            id: 'aci405-a3',
            label: 'Skonfiguruj trasę statyczną `10.201.1.0/24` w `VRF-SHARED` przez `10.90.0.1`.',
            feedback:
              'Błędne: kieruje pakiety z powrotem do SVI `BD-SHARED-DNS-AD` zamiast `VRF-DEV`, tworząc pętlę.'
          }
        ],
        preconditions: [
          'Zweryfikuj brak nakładania się `10.201.1.0/24` z podsieciami wewnątrz `VRF-SHARED`.',
          'Nie włączaj flagi `public` (`scope: private,shared`), aby `BD-DEV-201` pozostała odizolowana od sieci WAN.'
        ],
        riskWarning:
          'Ustawienie `shared` przekazuje `10.201.1.0/24` do każdego VRF, z którym `EPG-DEV-APP` ma kontrakt `global`/`tenant` — upewnij się, że nie ma zbędnych globalnych kontraktów.',
        preventionSummary:
          'Wymagaj na liście kontrolnej usług między-VRF flagi `shared` na podsieciach ZARÓWNO dostawcy, JAK I konsumenta.'
      }
    }
  });

  // 406. L3Out: BGP Established zero prefixes due to Import Route Control / missing prefix route-map
  addSim({
    id: 'aci-sim-406',
    en: {
      title: 'eBGP Peering to WAN-RTR-01 Shows Established on ALPHA-BL-105 Yet Zero Corporate WAN Routes Enter VRF-PROD',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Following a security hardening change on `L3OUT-WAN-BGP`, `WAN-RTR-01` (`172.16.254.1`, `AS 65500`) maintains an `Established` eBGP session with `ALPHA-BL-105` (`172.16.254.2`, `AS 65100`) and confirms it is advertising `48` corporate prefixes (`172.16.0.0/12`), yet `ALPHA-BL-105` displays `PfxRcd: 0` and `VRF-PROD` has lost all WAN routes.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`, `172.16.254.1`) <-> `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`, `L3OUT-WAN-BGP`, `AS 65100`) -> `VRF-PROD`.',
        initialConstraints:
          'Do not disable `Import Route Control Enforcement` blindly if corporate security requires prefix allow-listing.'
      },
      stage2Probes: [
        {
          id: 'aci406-p1',
          label: 'Inspect `l3extOut` `enforceRtctrl`, `rtctrlProfile` (`default-import`), and `show bgp ipv4 unicast neighbors` on `ALPHA-BL-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c l3extOut -f \'l3ext.Out.name=="L3OUT-WAN-BGP"\' | egrep "name|enforceRtctrl"\nAPIC-ALPHA-01# moquery -c rtctrlSubjP -f \'rtctrl.SubjP.dn*"L3OUT-WAN-BGP"\'\nALPHA-BL-105# show bgp ipv4 unicast neighbors 172.16.254.1 vrf TEN-PRODUCTION:VRF-PROD | grep -E "BGP state|Inbound route-map|accepted prefixes"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'l3extOut: name: L3OUT-WAN-BGP   enforceRtctrl: import,export\n' +
            'rtctrlSubjP: (No Mos found under L3OUT-WAN-BGP default-import!)\n' +
            'ALPHA-BL-105# show bgp ipv4 unicast neighbors 172.16.254.1 vrf TEN-PRODUCTION:VRF-PROD\n' +
            'BGP state = Established\n' +
            'Inbound route-map configured is L3OUT-WAN-BGP-import, handle available\n' +
            '  0 accepted prefixes (48 denied by inbound route-map!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `enforceRtctrl: import` (`Import Route Control Enforcement`) was enabled on `L3OUT-WAN-BGP`, which installs an inbound BGP route-map (`L3OUT-WAN-BGP-import`) that **denies all prefixes by default** unless explicitly permitted via a `default-import` `rtctrlProfile` OR `l3extSubnet` entries flagged with `Import Route Control Subnet` (`import-rtctrl`)!'
        },
        {
          id: 'aci406-p2',
          label: 'Check `EXTEPG-CORP-WAN` `l3extSubnet` scopes under `L3OUT-WAN-BGP`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\' | egrep "ip|scope"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ip: 172.16.0.0/12   scope: import-security   [Missing import-rtctrl!]',
          analysis:
            'Confirms `172.16.0.0/12` only carries `import-security` (contract classification), lacking `import-rtctrl` (and no `default-import` route-control profile exists).'
        },
        {
          id: 'aci406-p3',
          label: 'Check `ALPHA-BL-105` `Eth1/47` MTU and physical interface errors',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-BL-105# show interface eth1/47 | include MTU|CRC',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'MTU 9000 bytes, 0 CRC, 0 input errors',
          analysis:
            'Low-signal detour (+5 min MTTR): BGP TCP/179 is already `Established`; physical errors are zero.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci406-h1',
          label: '`L3OUT-WAN-BGP` enabled `Import Route Control Enforcement` (`enforceRtctrl: import`), generating an inbound route-map with zero permitted prefixes because neither `default-import` `rtctrlProfile` nor `import-rtctrl` on `l3extSubnet` allows `172.16.0.0/12`.',
          isCorrect: true,
          feedback:
            'Confirmed: `enforceRtctrl: import` generated `L3OUT-WAN-BGP-import`, denying all `48` incoming BGP prefixes (`0 accepted`).'
        },
        {
          id: 'aci406-h2',
          label: '`WAN-RTR-01` stopped advertising routes in BGP.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BL-105` receives and rejects `48` prefixes at its inbound route-map.'
        },
        {
          id: 'aci406-h3',
          label: 'eBGP `AS 65100` vs `AS 65500` authentication mismatch reset the session.',
          isCorrect: false,
          feedback:
            'Disproved: `BGP state = Established`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci406-a1',
            label: 'Create an explicit `default-import` Route Control Profile (`rtctrlProfile`) matching the authorized corporate WAN prefixes (`172.16.0.0/12 ge 12 le 24`) OR enable `Import Route Control Subnet` (`import-rtctrl`) on the approved `EXTEPG-CORP-WAN` `l3extSubnet` entries (with `aggregate: import-rtctrl` if `/12` aggregates `/24`s), keeping `enforceRtctrl: import` intact.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: satisfies security hardening (`Import Route Control Enforcement`) while permitting the authorized `172.16.0.0/12` corporate WAN prefixes into `VRF-PROD`.'
          },
          {
            id: 'aci406-a2',
            label: 'Disable `enforceRtctrl` (`none`) on `L3OUT-WAN-BGP` permanently.',
            isSafe: false,
            feedback:
              'Violates security constraint: removes inbound prefix allow-list enforcement so `WAN-RTR-01` could inject any prefix (including internal `10.101.1.0/24`).'
          },
          {
            id: 'aci406-a3',
            label: 'Clear BGP hard (`clear bgp all`) repeatedly on `ALPHA-BL-105`.',
            isSafe: false,
            feedback:
              'Disruptive and futile: hard-clearing BGP drops any other peers and reloads the same empty inbound route-map.'
          }
        ],
        preconditions: [
          'Obtain the exact authorized corporate WAN prefix list (`172.16.0.0/12` `le 24`, excluding internal DC `10.100.0.0/14`) before building the `default-import` `rtctrlProfile`.',
          'Note that `l3extSubnet` `import-rtctrl` without `Aggregate Import` matches exact prefix length only (`/12` exact); use `rtctrlMatchRtDest` with `le`/`ge` or `aggregate: import-rtctrl` when receiving more-specific `/24` routes.'
        ],
        riskWarning:
          'Never attach `0.0.0.0/0` with `aggregate: import-rtctrl` unless you genuinely want to accept a full internet/default feed—always bound `default-import` to specific corporate summaries (`172.16.0.0/12 ge 12 le 24`).',
        fixCommands:
          '! Add default-import Route Control Profile matching 172.16.0.0/12 (ge 12 le 24) on L3OUT-WAN-BGP:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/prof-default-import.json \\\n' +
          '  -d \'{"rtctrlProfile":{"attributes":{"name":"default-import","type":"combinable"},"children":[{"rtctrlCtxP":{"attributes":{"name":"permit-corp-wan","action":"permit","order":"1"},"children":[{"rtctrlRsCtxPToSubjP":{"attributes":{"tnRtctrlSubjPName":"SUBJ-CORP-WAN-172"}}}]}}]}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/prof-default-import.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD\n' +
          'Neighbor 172.16.254.1  AS 65500  Up/Estab  PfxRcd: 48\n' +
          'ALPHA-BL-105# show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.50.0/24\n' +
          '172.16.50.0/24, ubest/mbest: 1/0, via 172.16.254.1, bgp-65100',
        preventionSummary:
          'Require `default-import` `rtctrlProfile` validation in staging before turning on `Import Route Control Enforcement` on any production L3Out.'
      }
    },
    uk: {
      title: 'eBGP-сусідство з WAN-RTR-01 у стані Established на ALPHA-BL-105, але до VRF-PROD не потрапляє жодного маршруту WAN',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після посилення безпеки на `L3OUT-WAN-BGP` маршрутизатор `WAN-RTR-01` (`172.16.254.1`, `AS 65500`) тримає сесію eBGP у стані `Established` із `ALPHA-BL-105` (`172.16.254.2`, `AS 65100`) і анонсує `48` корпоративних префіксів (`172.16.0.0/12`), але `ALPHA-BL-105` показує `PfxRcd: 0`, а `VRF-PROD` втратив усі маршрути WAN.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`, `172.16.254.1`) <-> `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`, `L3OUT-WAN-BGP`, `AS 65100`) -> `VRF-PROD`.',
        initialConstraints:
          'Не вимикайте `Import Route Control Enforcement` наосліп, якщо політика безпеки вимагає фільтрації префіксів.'
      },
      stage2Probes: [
        {
          id: 'aci406-p1',
          label: 'Перевірити `enforceRtctrl` на `L3OUT-WAN-BGP`, профіль `default-import` та `show bgp ipv4 unicast neighbors` на `ALPHA-BL-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): увімкнено `Import Route Control Enforcement` (`enforceRtctrl: import`), який створює вхідний route-map із політикою **відкидати все за замовчуванням**, доки немає `default-import` `rtctrlProfile` або `import-rtctrl` на `l3extSubnet` (`0 accepted prefixes`).'
        },
        {
          id: 'aci406-p2',
          label: 'Перевірити `scope` у `l3extSubnet` для `EXTEPG-CORP-WAN`',
          analysis:
            'Підтверджує, що `172.16.0.0/12` має лише `import-security` без `import-rtctrl` і відсутній профіль `default-import`.'
        },
        {
          id: 'aci406-p3',
          label: 'Перевірити MTU та лічильники помилок на `ALPHA-BL-105` `Eth1/47`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): BGP TCP/179 уже в `Established`; фізичні помилки відсутні.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci406-h1',
          label: 'На `L3OUT-WAN-BGP` увімкнено `Import Route Control Enforcement` (`enforceRtctrl: import`), що створило вхідний route-map без дозволених префіксів через відсутність `default-import` `rtctrlProfile` або `import-rtctrl` на `l3extSubnet`.',
          feedback:
            'Підтверджено: `L3OUT-WAN-BGP-import` відхиляє всі `48` вхідних префіксів BGP (`0 accepted`).'
        },
        {
          id: 'aci406-h2',
          label: '`WAN-RTR-01` припинив анонсувати маршрути по BGP.',
          feedback:
            'Спростовано: `ALPHA-BL-105` отримує `48` префіксів і відкидає їх вхідним route-map.'
        },
        {
          id: 'aci406-h3',
          label: 'Помилка автентифікації eBGP скинула сесію.',
          feedback:
            'Спростовано: `BGP state = Established`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci406-a1',
            label: 'Створити явний Route Control Profile `default-import` (`rtctrlProfile`) для корпоративних префіксів (`172.16.0.0/12 ge 12 le 24`) АБО увімкнути `Import Route Control Subnet` (`import-rtctrl` + aggregate за потреби) на `EXTEPG-CORP-WAN`, зберігши `enforceRtctrl: import`.',
            feedback:
              'Затверджене детерміноване виправлення: зберігає контроль вхідних маршрутів і пропускає дозволені префікси `172.16.0.0/12` у `VRF-PROD`.'
          },
          {
            id: 'aci406-a2',
            label: 'Вимкнути `enforceRtctrl` (`none`) на `L3OUT-WAN-BGP` назавжди.',
            feedback:
              'Порушує вимоги безпеки: знімає захист від інʼєкції небажаних маршрутів із WAN.'
          },
          {
            id: 'aci406-a3',
            label: 'Багаторазово виконувати `clear bgp all` на `ALPHA-BL-105`.',
            feedback:
              'Марно й шкідливо: перезавантажує ту саму порожню вхідну route-map.'
          }
        ],
        preconditions: [
          'Отримайте точний список дозволених WAN-префіксів (`172.16.0.0/12` `le 24`, без внутрішніх `10.100.0.0/14`).',
          'Памʼятайте, що `l3extSubnet` `import-rtctrl` без `Aggregate Import` збігається лише за точною довжиною маски (`/12`); для `/24` потрібен `rtctrlMatchRtDest` із `ge/le` або `aggregate`.'
        ],
        riskWarning:
          'Не вмикайте `0.0.0.0/0` з `aggregate: import-rtctrl`, якщо не плануєте приймати довільні маршрути з WAN — обмежуйте `default-import` корпоративними агрегатами.',
        preventionSummary:
          'Вимагайте перевірки `default-import` `rtctrlProfile` перед активацією `Import Route Control Enforcement` на будь-якому робочому L3Out.'
      }
    },
    pl: {
      title: 'Sesja eBGP do WAN-RTR-01 jest Established na ALPHA-BL-105, lecz żaden prefiks WAN nie trafia do VRF-PROD',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po zmianie wzmacniającej bezpieczeństwo na `L3OUT-WAN-BGP`, router `WAN-RTR-01` (`172.16.254.1`, `AS 65500`) utrzymuje sesję eBGP w stanie `Established` z `ALPHA-BL-105` (`172.16.254.2`, `AS 65100`) i ogłasza `48` prefiksów korporacyjnych (`172.16.0.0/12`), jednak `ALPHA-BL-105` pokazuje `PfxRcd: 0`, a `VRF-PROD` utracił trasy WAN.',
        reportedTopology:
          '`WAN-RTR-01` (`AS 65500`, `172.16.254.1`) <-> `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`, `L3OUT-WAN-BGP`, `AS 65100`) -> `VRF-PROD`.',
        initialConstraints:
          'Nie wyłączaj na ślepo `Import Route Control Enforcement`, jeśli polityka wymaga białej listy prefiksów.'
      },
      stage2Probes: [
        {
          id: 'aci406-p1',
          label: 'Sprawdź `enforceRtctrl` na `L3OUT-WAN-BGP`, profil `default-import` oraz `show bgp ipv4 unicast neighbors` na `ALPHA-BL-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): włączono `Import Route Control Enforcement` (`enforceRtctrl: import`), co tworzy przychodzącą route-mapę odrzucającą domyślnie wszystkie prefiksy, dopóki nie istnieje profil `default-import` lub wpisy `import-rtctrl` na `l3extSubnet` (`0 accepted prefixes`).'
        },
        {
          id: 'aci406-p2',
          label: 'Sprawdź `scope` w `l3extSubnet` dla `EXTEPG-CORP-WAN`',
          analysis:
            'Potwierdza, że `172.16.0.0/12` ma jedynie `import-security` bez `import-rtctrl` i brakuje profilu `default-import`.'
        },
        {
          id: 'aci406-p3',
          label: 'Sprawdź MTU i liczniki błędów na `ALPHA-BL-105` `Eth1/47`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): BGP TCP/179 jest `Established`; błędów fizycznych brak.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci406-h1',
          label: 'Na `L3OUT-WAN-BGP` włączono `Import Route Control Enforcement` (`enforceRtctrl: import`), tworząc przychodzącą route-mapę bez dozwolonych prefiksów z powodu braku `default-import` `rtctrlProfile` lub `import-rtctrl` w `l3extSubnet`.',
          feedback:
            'Potwierdzone: `L3OUT-WAN-BGP-import` odrzuca wszystkie `48` przychodzących prefiksów BGP (`0 accepted`).'
        },
        {
          id: 'aci406-h2',
          label: '`WAN-RTR-01` przestał ogłaszać trasy w BGP.',
          feedback:
            'Obalone: `ALPHA-BL-105` odbiera `48` prefiksów, ale odrzuca je na przychodzącej route-mapie.'
        },
        {
          id: 'aci406-h3',
          label: 'Niezgodność uwierzytelniania eBGP zerwała sesję.',
          feedback:
            'Obalone: `BGP state = Established`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci406-a1',
            label: 'Utwórz jawny Route Control Profile `default-import` (`rtctrlProfile`) dopasowujący korporacyjne prefiksy (`172.16.0.0/12 ge 12 le 24`) LUB włącz `Import Route Control Subnet` (`import-rtctrl` + aggregate w razie potrzeby) w `EXTEPG-CORP-WAN`, zachowując `enforceRtctrl: import`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: utrzymuje ochronę importu tras i wpuszcza zatwierdzone prefiksy `172.16.0.0/12` do `VRF-PROD`.'
          },
          {
            id: 'aci406-a2',
            label: 'Wyłącz na stałe `enforceRtctrl` (`none`) na `L3OUT-WAN-BGP`.',
            feedback:
              'Narusza wymóg bezpieczeństwa: zdejmuje białą listę prefiksów przyjmowanych z WAN.'
          },
          {
            id: 'aci406-a3',
            label: 'Wykonuj wielokrotnie twardy reset `clear bgp all` na `ALPHA-BL-105`.',
            feedback:
              'Destrukcyjne i bezcelowe: przeładowuje tę samą pustą route-mapę.'
          }
        ],
        preconditions: [
          'Zweryfikuj dokładną listę dozwolonych prefiksów WAN (`172.16.0.0/12` `le 24`, z wyłączeniem wewnętrznych `10.100.0.0/14`).',
          'Pamiętaj, że `l3extSubnet` `import-rtctrl` bez `Aggregate Import` dopasowuje wyłącznie dokładną maskę (`/12`); dla `/24` użyj `rtctrlMatchRtDest` z `ge/le` lub `aggregate`.'
        ],
        riskWarning:
          'Nigdy nie ustawiaj `0.0.0.0/0` z `aggregate: import-rtctrl`, jeśli nie chcesz przyjmować pełnego feedu tras — zawężaj `default-import` do bloków korporacyjnych.',
        preventionSummary:
          'Wymagaj walidacji profilu `default-import` przed włączeniem `Import Route Control Enforcement` na dowolnym produkcyjnym L3Out.'
      }
    }
  });

  // 407. L3Out: Routes installed in RIB but traffic dropped by missing EXTEPG-CORP-WAN contract
  addSim({
    id: 'aci-sim-407',
    en: {
      title: 'WAN Prefixes Appear in VRF-PROD Routing Table Across All Leaves Yet TCP/443 Flows to EPG-WEB Drop Silently',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Corporate clients in `172.16.50.0/24` cannot reach `EPG-WEB` (`10.101.1.15`, `TCP/443`), even though `ALPHA-BL-105` and `ALPHA-LEAF-101` both show `172.16.50.0/24` installed via MP-BGP in `VRF-PROD` and `WAN-RTR-01` receives `10.101.1.0/24` normally.',
        reportedTopology:
          '`172.16.50.0/24` -> `WAN-RTR-01` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `ALPHA-LEAF-101` -> `EPG-WEB` (`10.101.1.15`).',
        initialConstraints:
          'Keep `VRF-PROD` in `Enforced` mode and limit WAN access to `TCP/443` only.'
      },
      stage2Probes: [
        {
          id: 'aci407-p1',
          label: 'Inspect `EXTEPG-CORP-WAN` `fvRsCons` contracts, `l3extSubnet` classification (`import-security`), and `show zoning-rule` on `ALPHA-BL-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsCons -f \'fv.RsCons.dn*"EXTEPG-CORP-WAN"\'\nAPIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\' | egrep "ip|scope"\nALPHA-BL-105# show zoning-rule scope 2818049 | grep 16385\nALPHA-BL-105# show policy-drop-stats | grep 16385',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c fvRsCons -f \'fv.RsCons.dn*"EXTEPG-CORP-WAN"\'\n' +
            'No Mos found   [CON-WAN-TO-WEB missing on EXTEPG-CORP-WAN!]\n' +
            'APIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"EXTEPG-CORP-WAN"\'\n' +
            'ip: 172.16.0.0/12   scope: import-security\n' +
            'ALPHA-BL-105# show zoning-rule scope 2818049 | grep 16385\n' +
            '! (no rule from EXTEPG-CORP-WAN pcTag 32770 to EPG-WEB pcTag 16385!)\n' +
            'ALPHA-BL-105# show policy-drop-stats | grep 16385\n' +
            'SrcEPG: 32770 (EXTEPG-CORP-WAN)  DstEPG: 16385 (EPG-WEB)  DropReason: SECURITY_GROUP_DENY  Pkts: 2190',
          analysis:
            'High-signal isolation (+2 min MTTR): `172.16.50.0/24` is in the RIB (`L3OUT-WAN-BGP`) and `172.16.0.0/12` (`import-security`) classifies packets into `EXTEPG-CORP-WAN` (`pcTag 32770`), yet `EXTEPG-CORP-WAN` has zero `fvRsCons` contract binding to `CON-WAN-TO-WEB`—so `ALPHA-BL-105` drops every packet as `SECURITY_GROUP_DENY`!'
        },
        {
          id: 'aci407-p2',
          label: 'Verify `show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.50.0/24` on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.50.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '172.16.50.0/24, ubest/mbest: 1/0, via 10.0.16.69 (ALPHA-BL-105), bgp-65100',
          analysis:
            'Confirms MP-BGP route distribution inside the fabric is healthy; drops occur at policy enforcement (`zoning-rule`).'
        },
        {
          id: 'aci407-p3',
          label: 'Verify `BD-WEB-101` `fvRsBDToOut` association with `L3OUT-WAN-BGP`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-WEB-101"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-WEB-101/rsBDToOut-L3OUT-WAN-BGP  state: formed',
          analysis:
            'Low-signal detour (+5 min MTTR): `WAN-RTR-01` already receives `10.101.1.0/24`, proving `BD-WEB-101 -> L3OUT-WAN-BGP` is already formed.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci407-h1',
          label: 'Routes are present in `VRF-PROD` RIB, but `EXTEPG-CORP-WAN` (`pcTag 32770`) is missing its `Consumed Contract` (`fvRsCons`) attachment to `CON-WAN-TO-WEB`, causing `SECURITY_GROUP_DENY` drops on `ALPHA-BL-105`.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvRsCons` on `EXTEPG-CORP-WAN` returns `No Mos found` and `ALPHA-BL-105` drops `32770 -> 16385` with `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci407-h2',
          label: 'MP-BGP failed to redistribute `172.16.50.0/24` from `ALPHA-BL-105` to `ALPHA-LEAF-101`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-LEAF-101` already has `172.16.50.0/24` via `10.0.16.69` in its RIB.'
        },
        {
          id: 'aci407-h3',
          label: '`EXTEPG-CORP-WAN` `l3extSubnet` is missing `172.16.0.0/12` `import-security`.',
          isCorrect: false,
          feedback:
            'Disproved: `172.16.0.0/12` `import-security` already classifies traffic into `pcTag 32770` (`EXTEPG-CORP-WAN`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci407-a1',
            label: 'Attach `CON-WAN-TO-WEB` (`TCP/443`, `revFltPorts: yes`) as `Consumed Contract` (`fvRsCons`) on `EXTEPG-CORP-WAN` (with `EPG-WEB` providing `CON-WAN-TO-WEB`) and verify `32770 <-> 16385` `zoning-rule` entries deploy onto `ALPHA-BL-105` and `ALPHA-LEAF-101`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes the required External-EPG-to-Internal-EPG contract in `VRF-PROD`, clearing `SECURITY_GROUP_DENY` while strictly limiting access to `TCP/443`.'
          },
          {
            id: 'aci407-a2',
            label: 'Include `EXTEPG-CORP-WAN` inside `VRF-PROD` Preferred Group (`include`).',
            isSafe: false,
            feedback:
              'Unsafe: opens ALL protocols and ports from external WAN `172.16.0.0/12` to every Preferred Group EPG instead of `TCP/443` to `EPG-WEB`.'
          },
          {
            id: 'aci407-a3',
            label: 'Set `VRF-PROD` policy control to `Unenforced`.',
            isSafe: false,
            feedback:
              'Violates constraint and eliminates all segmentation across `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Verify `EPG-WEB` is already `Provider` (`fvRsProv`) of `CON-WAN-TO-WEB` and `CON-WAN-TO-WEB` permits only `TCP/443` (`revFltPorts: yes`).',
          'Confirm `EXTEPG-CORP-WAN` subnets cover only authorized `172.16.0.0/12` ranges, not `0.0.0.0/0` unless intended.'
        ],
        riskWarning:
          'Attaching a contract to an External EPG (`l3extInstP`) immediately opens access for every prefix classified into that External EPG; verify `l3extSubnet` scope before committing.',
        fixCommands:
          '! Consume CON-WAN-TO-WEB on EXTEPG-CORP-WAN:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-CORP-WAN.json \\\n' +
          '  -d \'{"fvRsCons":{"attributes":{"tnVzBrCPName":"CON-WAN-TO-WEB"}}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-CORP-WAN/rscons-CON-WAN-TO-WEB.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show zoning-rule scope 2818049 | grep 32770\n' +
          'Rule 4180: SrcEPG 32770 (EXTEPG-CORP-WAN) -> DstEPG 16385 (EPG-WEB)  Filter: dst_port 443  OperSt: enabled\n' +
          'Rule 4181: SrcEPG 16385 (EPG-WEB) -> DstEPG 32770 (EXTEPG-CORP-WAN)  Filter: src_port 443  OperSt: enabled',
        preventionSummary:
          'Remember that L3Out routes in the RIB only establish reachability at Layer 3; ACI still requires an explicit contract on `l3extInstP` (`EXTEPG-*`) to forward packets in `Enforced` VRFs.'
      }
    },
    uk: {
      title: 'Префікси WAN присутні в таблиці маршрутизації VRF-PROD на всіх leaf, але трафік TCP/443 до EPG-WEB тихо зникає',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Корпоративні клієнти з `172.16.50.0/24` не можуть відкрити `EPG-WEB` (`10.101.1.15`, `TCP/443`), хоча `ALPHA-BL-105` та `ALPHA-LEAF-101` мають `172.16.50.0/24` через MP-BGP у `VRF-PROD`, а `WAN-RTR-01` нормально отримує `10.101.1.0/24`.',
        reportedTopology:
          '`172.16.50.0/24` -> `WAN-RTR-01` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `ALPHA-LEAF-101` -> `EPG-WEB` (`10.101.1.15`).',
        initialConstraints:
          'Збережіть режим `Enforced` у `VRF-PROD` і обмежте доступ із WAN лише портом `TCP/443`.'
      },
      stage2Probes: [
        {
          id: 'aci407-p1',
          label: 'Перевірити контракти `fvRsCons` на `EXTEPG-CORP-WAN`, `l3extSubnet` (`import-security`) та `show zoning-rule` на `ALPHA-BL-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): маршрут `172.16.50.0/24` є в RIB і класифікується у `EXTEPG-CORP-WAN` (`pcTag 32770`), але на `EXTEPG-CORP-WAN` відсутня привʼязка контракту `CON-WAN-TO-WEB`, тому `ALPHA-BL-105` відкидає всі пакети як `SECURITY_GROUP_DENY`!'
        },
        {
          id: 'aci407-p2',
          label: 'Перевірити `show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.50.0/24` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує справне розповсюдження маршрутів MP-BGP усередині фабрики; втрата стається на рівні контракту (`zoning-rule`).'
        },
        {
          id: 'aci407-p3',
          label: 'Перевірити звʼязок `BD-WEB-101` `fvRsBDToOut` із `L3OUT-WAN-BGP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `WAN-RTR-01` уже бачить `10.101.1.0/24`, тобто асоціація з L3Out сформована.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci407-h1',
          label: 'Маршрути встановлені в RIB `VRF-PROD`, але `EXTEPG-CORP-WAN` (`pcTag 32770`) не має привʼязки `Consumed Contract` (`fvRsCons`) на `CON-WAN-TO-WEB`, що спричиняє `SECURITY_GROUP_DENY` на `ALPHA-BL-105`.',
          feedback:
            'Підтверджено: `fvRsCons` на `EXTEPG-CORP-WAN` порожній, а `ALPHA-BL-105` відкидає `32770 -> 16385` із `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci407-h2',
          label: 'MP-BGP не передав `172.16.50.0/24` з `ALPHA-BL-105` на `ALPHA-LEAF-101`.',
          feedback:
            'Спростовано: `ALPHA-LEAF-101` уже має `172.16.50.0/24` через `10.0.16.69` у своїй таблиці маршрутів.'
        },
        {
          id: 'aci407-h3',
          label: 'У `EXTEPG-CORP-WAN` `l3extSubnet` відсутній запис `172.16.0.0/12` `import-security`.',
          feedback:
            'Спростовано: `172.16.0.0/12` `import-security` уже класифікує трафік у `pcTag 32770`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci407-a1',
            label: 'Привʼязати `CON-WAN-TO-WEB` (`TCP/443`, `revFltPorts: yes`) як `Consumed Contract` (`fvRsCons`) до `EXTEPG-CORP-WAN` (де `EPG-WEB` є Provider) і перевірити розгортання `zoning-rule` на `ALPHA-BL-105` та `ALPHA-LEAF-101`.',
            feedback:
              'Затверджене детерміноване виправлення: замикає політику External-EPG-до-EPG у `VRF-PROD`, обмежуючи WAN суворо портом `TCP/443`.'
          },
          {
            id: 'aci407-a2',
            label: 'Додати `EXTEPG-CORP-WAN` у Preferred Group `VRF-PROD` (`include`).',
            feedback:
              'Небезпечно: відкриє ВСІ порти з WAN `172.16.0.0/12` до всіх EPG у Preferred Group.'
          },
          {
            id: 'aci407-a3',
            label: 'Перевести `VRF-PROD` у режим `Unenforced`.',
            feedback:
              'Порушує обмеження та знімає сегментацію в усьому `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Перевірте, що `EPG-WEB` уже є `Provider` (`fvRsProv`) для `CON-WAN-TO-WEB`, і контракт дозволяє лише `TCP/443`.',
          'Переконайтеся, що `EXTEPG-CORP-WAN` охоплює лише авторизовані діапазони `172.16.0.0/12`.'
        ],
        riskWarning:
          'Привʼязка контракту до External EPG відкриває доступ для кожного префікса, класифікованого в цей External EPG — завжди перевіряйте `l3extSubnet` до коміту.',
        preventionSummary:
          'Памʼятайте, що наявність маршруту L3Out у RIB забезпечує лише L3-маршрутизацію; в `Enforced` VRF трафік завжди вимагає контракту на `l3extInstP`.'
      }
    },
    pl: {
      title: 'Prefiksy WAN widnieją w tablicy routingu VRF-PROD na wszystkich leaf, lecz ruch TCP/443 do EPG-WEB ginie po cichu',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Klienci korporacyjni z `172.16.50.0/24` nie osiągają `EPG-WEB` (`10.101.1.15`, `TCP/443`), mimo że `ALPHA-BL-105` i `ALPHA-LEAF-101` mają `172.16.50.0/24` w MP-BGP w `VRF-PROD`, a `WAN-RTR-01` poprawnie odbiera `10.101.1.0/24`.',
        reportedTopology:
          '`172.16.50.0/24` -> `WAN-RTR-01` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `EXTEPG-CORP-WAN`) -> `VRF-PROD` -> `ALPHA-LEAF-101` -> `EPG-WEB` (`10.101.1.15`).',
        initialConstraints:
          'Utrzymaj tryb `Enforced` w `VRF-PROD` i ogranicz dostęp z WAN wyłącznie do portu `TCP/443`.'
      },
      stage2Probes: [
        {
          id: 'aci407-p1',
          label: 'Sprawdź kontrakty `fvRsCons` na `EXTEPG-CORP-WAN`, klasyfikację `l3extSubnet` (`import-security`) oraz `show zoning-rule` na `ALPHA-BL-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `172.16.50.0/24` znajduje się w RIB i wpada do `EXTEPG-CORP-WAN` (`pcTag 32770`), ale `EXTEPG-CORP-WAN` nie konsumuje kontraktu `CON-WAN-TO-WEB`, więc `ALPHA-BL-105` odrzuca ruch jako `SECURITY_GROUP_DENY`!'
        },
        {
          id: 'aci407-p2',
          label: 'Sprawdź `show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.50.0/24` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza prawidłowe rozgłoszenie MP-BGP wewnątrz fabric; pakiety giną na egzekwowaniu polityki (`zoning-rule`).'
        },
        {
          id: 'aci407-p3',
          label: 'Sprawdź relację `BD-WEB-101` `fvRsBDToOut` z `L3OUT-WAN-BGP`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `WAN-RTR-01` już otrzymuje `10.101.1.0/24`, co dowodzi poprawnego powiązania z L3Out.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci407-h1',
          label: 'Trasy są zainstalowane w RIB `VRF-PROD`, lecz `EXTEPG-CORP-WAN` (`pcTag 32770`) nie ma podpiętego `Consumed Contract` (`fvRsCons`) dla `CON-WAN-TO-WEB`, powodując odrzucenia `SECURITY_GROUP_DENY` na `ALPHA-BL-105`.',
          feedback:
            'Potwierdzone: `fvRsCons` na `EXTEPG-CORP-WAN` jest puste, a `ALPHA-BL-105` odrzuca `32770 -> 16385` z powodem `SECURITY_GROUP_DENY`.'
        },
        {
          id: 'aci407-h2',
          label: 'MP-BGP nie rozprowadził `172.16.50.0/24` z `ALPHA-BL-105` do `ALPHA-LEAF-101`.',
          feedback:
            'Obalone: `ALPHA-LEAF-101` posiada już `172.16.50.0/24` przez `10.0.16.69` w swojej tablicy routingu.'
        },
        {
          id: 'aci407-h3',
          label: 'W `EXTEPG-CORP-WAN` `l3extSubnet` brakuje wpisu `172.16.0.0/12` `import-security`.',
          feedback:
            'Obalone: `172.16.0.0/12` `import-security` już klasyfikuje ruch jako `pcTag 32770`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci407-a1',
            label: 'Podepnij `CON-WAN-TO-WEB` (`TCP/443`, `revFltPorts: yes`) jako `Consumed Contract` (`fvRsCons`) na `EXTEPG-CORP-WAN` (z `EPG-WEB` jako Provider) i zweryfikuj wdrożenie `zoning-rule` na `ALPHA-BL-105` oraz `ALPHA-LEAF-101`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: zamyka łańcuch kontraktu External-EPG-do-EPG w `VRF-PROD`, ograniczając dostęp z WAN ściśle do `TCP/443`.'
          },
          {
            id: 'aci407-a2',
            label: 'Dodaj `EXTEPG-CORP-WAN` do Preferred Group w `VRF-PROD` (`include`).',
            feedback:
              'Niebezpieczne: otwiera WSZYSTKIE porty z sieci WAN `172.16.0.0/12` do całego Preferred Group.'
          },
          {
            id: 'aci407-a3',
            label: 'Przełącz `VRF-PROD` na `Unenforced`.',
            feedback:
              'Narusza ograniczenie i likwiduje segmentację w całym `VRF-PROD`.'
          }
        ],
        preconditions: [
          'Potwierdź, że `EPG-WEB` jest już `Provider` (`fvRsProv`) dla `CON-WAN-TO-WEB`, a filtr dopuszcza tylko `TCP/443`.',
          'Upewnij się, że podsieci w `EXTEPG-CORP-WAN` obejmują tylko autoryzowany zakres `172.16.0.0/12`.'
        ],
        riskWarning:
          'Przypisanie kontraktu do External EPG otwiera ruch dla każdego prefiksu sklasyfikowanego w tym External EPG — przed zapisem zweryfikuj `l3extSubnet`.',
        preventionSummary:
          'Pamiętaj, że obecność trasy L3Out w RIB zapewnia tylko routing L3; w trybie `Enforced` ruch zawsze wymaga kontraktu na `l3extInstP`.'
      }
    }
  });

  // 408. L3Out: Overlapping 0.0.0.0/0 vs /25 External EPG classification trap
  addSim({
    id: 'aci-sim-408',
    en: {
      title: 'Remote Branch 172.16.20.0/25 Loses Access to EPG-WEB While All Other 172.16.0.0/12 Branches Succeed',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After onboarding a contractor External EPG (`EXTEPG-GUEST-WAN`, mapped to `172.16.20.0/25`) on `L3OUT-WAN-BGP` for a restricted pilot, legitimate corporate branch users in `172.16.20.0/25` suddenly lose `TCP/443` access to `EPG-WEB`, even though `EXTEPG-CORP-WAN` already holds `0.0.0.0/0` (`import-security`) and `CON-WAN-TO-WEB`. Other branches (`172.16.30.0/24`) work normally.',
        reportedTopology:
          '`L3OUT-WAN-BGP` (`VRF-PROD`): `EXTEPG-CORP-WAN` (`0.0.0.0/0`, consumes `CON-WAN-TO-WEB`) & `EXTEPG-GUEST-WAN` (`172.16.20.0/25`, consumes `CON-GUEST-ONLY`) -> `EPG-WEB`.',
        initialConstraints:
          'Do not remove `CON-WAN-TO-WEB` from `EXTEPG-CORP-WAN` or expose `EPG-WEB` to unauthorized guest ranges.'
      },
      stage2Probes: [
        {
          id: 'aci408-p1',
          label: 'Inspect all `l3extSubnet` (`import-security`) entries across `L3OUT-WAN-BGP` and check LPM classification (`show ip route` / `policy-drop-stats`) on `ALPHA-BL-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-WAN-BGP"\' | egrep "dn|ip|scope"\nALPHA-BL-105# show policy-drop-stats | grep 16385\nALPHA-BL-105# show zoning-rule scope 2818049 | grep -E "32770|32775"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-CORP-WAN/extsubnet-[0.0.0.0/0]  scope: import-security  (pcTag 32770)\n' +
            'dn: uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-GUEST-WAN/extsubnet-[172.16.20.0/25]  scope: import-security  (pcTag 32775)\n' +
            'ALPHA-BL-105# show policy-drop-stats | grep 16385\n' +
            'SrcEPG: 32775 (EXTEPG-GUEST-WAN)  DstEPG: 16385 (EPG-WEB)  DropReason: SECURITY_GROUP_DENY  Pkts: 1680',
          analysis:
            'High-signal isolation (+2 min MTTR): ACI classifies External EPGs using **Longest Prefix Match (LPM)** on `import-security` subnets! Because `172.16.20.0/25` under `EXTEPG-GUEST-WAN` (`pcTag 32775`) is more specific than `0.0.0.0/0` under `EXTEPG-CORP-WAN` (`pcTag 32770`), `172.16.20.0/25` is classified into `pcTag 32775` instead of `32770`—where `CON-WAN-TO-WEB` is missing (`SECURITY_GROUP_DENY`)!'
        },
        {
          id: 'aci408-p2',
          label: 'Check `show bgp ipv4 unicast 172.16.20.0/25` on `ALPHA-BL-105`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 172.16.20.0/25',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '172.16.20.0/25, best #1 via 172.16.254.1 (WAN-RTR-01)',
          analysis:
            'Confirms the BGP route for `172.16.20.0/25` is healthy in `VRF-PROD`; drop happens because LPM policy classification maps `/25` to `pcTag 32775`.'
        },
        {
          id: 'aci408-p3',
          label: 'Verify `EPG-WEB` static paths on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.101.1.15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.101.1.15   0050.5688.1015   L   Po11   vlan-101',
          analysis:
            'Low-signal detour (+5 min MTTR): other branches (`172.16.30.0/24`) already reach `10.101.1.15` cleanly.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci408-h1',
          label: 'Longest-Prefix-Match External EPG classification maps `172.16.20.0/25` to `EXTEPG-GUEST-WAN` (`pcTag 32775`) instead of `EXTEPG-CORP-WAN` (`0.0.0.0/0`, `pcTag 32770`), bypassing `CON-WAN-TO-WEB` and dropping packets with `SECURITY_GROUP_DENY`.',
          isCorrect: true,
          feedback:
            'Confirmed: `172.16.20.0/25` overrides `0.0.0.0/0` by LPM, assigning `SrcEPG 32775`, which lacks `CON-WAN-TO-WEB`.'
        },
        {
          id: 'aci408-h2',
          label: '`WAN-RTR-01` withdrew `172.16.20.0/25` from BGP.',
          isCorrect: false,
          feedback:
            'Disproved: `show bgp ipv4 unicast` shows `172.16.20.0/25` installed as best path.'
        },
        {
          id: 'aci408-h3',
          label: '`EXTEPG-CORP-WAN` lost its `CON-WAN-TO-WEB` contract binding.',
          isCorrect: false,
          feedback:
            'Disproved: `172.16.30.0/24` continues reaching `EPG-WEB` through `EXTEPG-CORP-WAN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci408-a1',
            label: 'Confirm the true contractor guest IP range (`172.31.20.0/25`, not corporate `172.16.20.0/25`) and correct `EXTEPG-GUEST-WAN` `l3extSubnet` (or if `172.16.20.0/25` is genuinely shared and needs `CON-WAN-TO-WEB`, bind `CON-WAN-TO-WEB` to that `/25` External EPG / separate `/26` allocations cleanly so LPM matches the intended `pcTag`).',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the accidental LPM `pcTag` hijack of `172.16.20.0/25` so corporate branch users re-classify under `EXTEPG-CORP-WAN` (`32770`) while guest isolation remains intact.'
          },
          {
            id: 'aci408-a2',
            label: 'Attach `CON-WAN-TO-WEB` and all corporate production contracts onto `EXTEPG-GUEST-WAN` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: grants contractor/guest External EPG broad corporate production access.'
          },
          {
            id: 'aci408-a3',
            label: 'Delete `0.0.0.0/0` from `EXTEPG-CORP-WAN` without adding `172.16.0.0/12`.',
            isSafe: false,
            feedback:
              'Outage-inducing: breaks every other corporate WAN branch immediately.'
          }
        ],
        preconditions: [
          'Verify IPAM ownership of `172.16.20.0/25` vs actual contractor pilot subnet before modifying `EXTEPG-GUEST-WAN`.',
          'Remember that within the same VRF, External EPG LPM classification is global across all L3Outs in that VRF—check other L3Outs for overlapping `l3extSubnet` entries too!'
        ],
        riskWarning:
          'Deleting `172.16.20.0/25` from `EXTEPG-GUEST-WAN` immediately shifts those hosts back into `EXTEPG-CORP-WAN` (`0.0.0.0/0`); verify no unauthorized guest hosts actually live inside `172.16.20.0/25` first.',
        fixCommands:
          '! Replace mistyped 172.16.20.0/25 on EXTEPG-GUEST-WAN with authorized guest pilot subnet 172.31.20.0/25:\n' +
          'icurl -s -X DELETE "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-GUEST-WAN/extsubnet-[172.16.20.0/25].json"\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-GUEST-WAN.json \\\n' +
          '  -d \'{"l3extSubnet":{"attributes":{"ip":"172.31.20.0/25","scope":"import-security"}}}\'',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/instP-EXTEPG-GUEST-WAN.json \\\n' +
          '  -d \'{"l3extSubnet":{"attributes":{"ip":"172.16.20.0/25","scope":"import-security"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show policy-drop-stats | grep 16385\n' +
          '! Zero new drops; 172.16.20.0/25 classifies under EXTEPG-CORP-WAN (pcTag 32770) and hits Rule 4180 (TCP/443)',
        preventionSummary:
          'Avoid broad `0.0.0.0/0` `import-security` catch-alls mixed with more-specific overlapping `l3extSubnet` entries in the same VRF; audit LPM overlap in CI before External EPG deployments.'
      }
    },
    uk: {
      title: 'Віддалена філія 172.16.20.0/25 втратила доступ до EPG-WEB, хоча всі інші філії 172.16.0.0/12 працюють',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після додавання гостьового External EPG (`EXTEPG-GUEST-WAN` із `172.16.20.0/25`) на `L3OUT-WAN-BGP` користувачі корпоративної філії з `172.16.20.0/25` раптово втратили `TCP/443` до `EPG-WEB`, хоча `EXTEPG-CORP-WAN` уже має `0.0.0.0/0` (`import-security`) та `CON-WAN-TO-WEB`. Інші філії (`172.16.30.0/24`) працюють нормально.',
        reportedTopology:
          '`L3OUT-WAN-BGP` (`VRF-PROD`): `EXTEPG-CORP-WAN` (`0.0.0.0/0`, споживає `CON-WAN-TO-WEB`) і `EXTEPG-GUEST-WAN` (`172.16.20.0/25`, споживає `CON-GUEST-ONLY`) -> `EPG-WEB`.',
        initialConstraints:
          'Не видаляйте `CON-WAN-TO-WEB` з `EXTEPG-CORP-WAN` і не відкривайте `EPG-WEB` для неавторизованих гостьових діапазонів.'
      },
      stage2Probes: [
        {
          id: 'aci408-p1',
          label: 'Перевірити всі записи `l3extSubnet` (`import-security`) на `L3OUT-WAN-BGP` та лічильники `policy-drop-stats` на `ALPHA-BL-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): ACI класифікує External EPG за принципом **Longest Prefix Match (LPM)**! Оскільки `172.16.20.0/25` у `EXTEPG-GUEST-WAN` (`pcTag 32775`) вужчий за `0.0.0.0/0` у `EXTEPG-CORP-WAN` (`pcTag 32770`), трафік філії потрапляє в `pcTag 32775`, де відсутній `CON-WAN-TO-WEB` (`SECURITY_GROUP_DENY`).'
        },
        {
          id: 'aci408-p2',
          label: 'Перевірити `show bgp ipv4 unicast 172.16.20.0/25` на `ALPHA-BL-105`',
          analysis:
            'Підтверджує, що BGP-маршрут `172.16.20.0/25` є в `VRF-PROD`; втрата викликана LPM-перехопленням класифікації в `pcTag 32775`.'
        },
        {
          id: 'aci408-p3',
          label: 'Перевірити локальний endpoint `EPG-WEB` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): інші філії (`172.16.30.0/24`) безперешкодно досягають `10.101.1.15`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci408-h1',
          label: 'Класифікація LPM у External EPG відносить `172.16.20.0/25` до `EXTEPG-GUEST-WAN` (`pcTag 32775`) замість `EXTEPG-CORP-WAN` (`0.0.0.0/0`, `pcTag 32770`), через що пакети йдуть без `CON-WAN-TO-WEB` і відкидаються (`SECURITY_GROUP_DENY`).',
          feedback:
            'Підтверджено: `/25` перекриває `0.0.0.0/0` за LPM, призначаючи `SrcEPG 32775`.'
        },
        {
          id: 'aci408-h2',
          label: '`WAN-RTR-01` відкликав маршрут `172.16.20.0/25` з BGP.',
          feedback:
            'Спростовано: `show bgp ipv4 unicast` показує `172.16.20.0/25` як найкращий шлях.'
        },
        {
          id: 'aci408-h3',
          label: '`EXTEPG-CORP-WAN` втратив контракт `CON-WAN-TO-WEB`.',
          feedback:
            'Спростовано: `172.16.30.0/24` продовжує успішно працювати через `EXTEPG-CORP-WAN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci408-a1',
            label: 'Звірити справжню гостьову підмережу (`172.31.20.0/25` замість корпоративної `172.16.20.0/25`) і виправити `l3extSubnet` у `EXTEPG-GUEST-WAN`, щоб LPM повернув `172.16.20.0/25` у `EXTEPG-CORP-WAN` (`32770`).',
            feedback:
              'Затверджене детерміноване виправлення: усуває випадкове LPM-перехоплення `pcTag` для `172.16.20.0/25`, зберігаючи ізоляцію гостьової мережі.'
          },
          {
            id: 'aci408-a2',
            label: 'Привʼязати `CON-WAN-TO-WEB` та всі робочі контракти до `EXTEPG-GUEST-WAN`.',
            feedback:
              'Порушує обмеження: надає гостьовому сегменту доступ до продакшн-сервісів.'
          },
          {
            id: 'aci408-a3',
            label: 'Видалити `0.0.0.0/0` із `EXTEPG-CORP-WAN` без додавання `172.16.0.0/12`.',
            feedback:
              'Спричинить аварію: відключить усі інші корпоративні філії WAN.'
          }
        ],
        preconditions: [
          'Звірте в IPAM власника `172.16.20.0/25` та фактичний префікс гостьового пілоту перед редагуванням `EXTEPG-GUEST-WAN`.',
          'Памʼятайте, що LPM для External EPG діє глобально в межах усього VRF across усі L3Out.'
        ],
        riskWarning:
          'Видалення `172.16.20.0/25` з `EXTEPG-GUEST-WAN` одразу поверне цей трафік у `EXTEPG-CORP-WAN` (`0.0.0.0/0`); спершу підтвердьте відсутність гостьових хостів у `172.16.20.0/25`.',
        preventionSummary:
          'Уникайте змішування широких `0.0.0.0/0` `import-security` із вужчими перекривними `l3extSubnet` у межах одного VRF і перевіряйте LPM-колізії в CI.'
      }
    },
    pl: {
      title: 'Zdalny oddział 172.16.20.0/25 traci dostęp do EPG-WEB, podczas gdy pozostałe oddziały 172.16.0.0/12 działają',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po dodaniu gościnnego External EPG (`EXTEPG-GUEST-WAN` z `172.16.20.0/25`) na `L3OUT-WAN-BGP`, użytkownicy oddziału korporacyjnego z `172.16.20.0/25` nagle stracili dostęp `TCP/443` do `EPG-WEB`, mimo że `EXTEPG-CORP-WAN` posiada `0.0.0.0/0` (`import-security`) oraz `CON-WAN-TO-WEB`. Inne oddziały (`172.16.30.0/24`) działają normalnie.',
        reportedTopology:
          '`L3OUT-WAN-BGP` (`VRF-PROD`): `EXTEPG-CORP-WAN` (`0.0.0.0/0`, konsumuje `CON-WAN-TO-WEB`) oraz `EXTEPG-GUEST-WAN` (`172.16.20.0/25`, konsumuje `CON-GUEST-ONLY`) -> `EPG-WEB`.',
        initialConstraints:
          'Nie usuwaj `CON-WAN-TO-WEB` z `EXTEPG-CORP-WAN` ani nie udostępniaj `EPG-WEB` nieautoryzowanym sieciom gościnnym.'
      },
      stage2Probes: [
        {
          id: 'aci408-p1',
          label: 'Sprawdź wszystkie wpisy `l3extSubnet` (`import-security`) na `L3OUT-WAN-BGP` i liczniki `policy-drop-stats` na `ALPHA-BL-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): ACI klasyfikuje External EPG metodą **Longest Prefix Match (LPM)**! Ponieważ `172.16.20.0/25` w `EXTEPG-GUEST-WAN` (`pcTag 32775`) jest dokładniejszy niż `0.0.0.0/0` w `EXTEPG-CORP-WAN` (`pcTag 32770`), ruch oddziału dostaje `pcTag 32775`, gdzie brakuje `CON-WAN-TO-WEB` (`SECURITY_GROUP_DENY`).'
        },
        {
          id: 'aci408-p2',
          label: 'Sprawdź `show bgp ipv4 unicast 172.16.20.0/25` na `ALPHA-BL-105`',
          analysis:
            'Potwierdza obecność trasy BGP `172.16.20.0/25` w `VRF-PROD`; pakiety giną przez przejęcie klasyfikacji LPM na `pcTag 32775`.'
        },
        {
          id: 'aci408-p3',
          label: 'Zweryfikuj lokalny endpoint `EPG-WEB` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): inne oddziały (`172.16.30.0/24`) docierają do `10.101.1.15` bez zakłóceń.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci408-h1',
          label: 'Klasyfikacja LPM External EPG przypisuje `172.16.20.0/25` do `EXTEPG-GUEST-WAN` (`pcTag 32775`) zamiast `EXTEPG-CORP-WAN` (`0.0.0.0/0`, `pcTag 32770`), pomijając `CON-WAN-TO-WEB` i odrzucając ruch (`SECURITY_GROUP_DENY`).',
          feedback:
            'Potwierdzone: `/25` wygrywa przez LPM z `0.0.0.0/0`, nadając `SrcEPG 32775` bez wymaganego kontraktu.'
        },
        {
          id: 'aci408-h2',
          label: '`WAN-RTR-01` wycofał prefiks `172.16.20.0/25` z BGP.',
          feedback:
            'Obalone: `show bgp ipv4 unicast` wskazuje `172.16.20.0/25` jako aktywną najlepszą ścieżkę.'
        },
        {
          id: 'aci408-h3',
          label: '`EXTEPG-CORP-WAN` utracił powiązanie kontraktu `CON-WAN-TO-WEB`.',
          feedback:
            'Obalone: `172.16.30.0/24` nadal łączy się z `EPG-WEB` przez `EXTEPG-CORP-WAN`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci408-a1',
            label: 'Zweryfikuj właściwą podsieć pilotażową gości (`172.31.20.0/25` zamiast korporacyjnej `172.16.20.0/25`) i popraw `l3extSubnet` w `EXTEPG-GUEST-WAN`, przywracając klasyfikację `172.16.20.0/25` do `EXTEPG-CORP-WAN` (`32770`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: likwiduje przypadkowe przejęcie LPM dla `172.16.20.0/25`, zachowując separację sieci gościnnej.'
          },
          {
            id: 'aci408-a2',
            label: 'Przypisz `CON-WAN-TO-WEB` oraz kontrakty produkcyjne do `EXTEPG-GUEST-WAN`.',
            feedback:
              'Narusza ograniczenie: udostępnia usługi produkcyjne sieci dla gości.'
          },
          {
            id: 'aci408-a3',
            label: 'Usuń `0.0.0.0/0` z `EXTEPG-CORP-WAN` bez dodania `172.16.0.0/12`.',
            feedback:
              'Powoduje awarię: natychmiast odcina wszystkie pozostałe oddziały WAN.'
          }
        ],
        preconditions: [
          'Zweryfikuj w IPAM właściciela `172.16.20.0/25` oraz faktyczny prefiks gości przed edycją `EXTEPG-GUEST-WAN`.',
          'Pamiętaj, że LPM dla External EPG obejmuje cały VRF across wszystkie L3Out.'
        ],
        riskWarning:
          'Usunięcie `172.16.20.0/25` z `EXTEPG-GUEST-WAN` natychmiast przeniesie ten ruch do `EXTEPG-CORP-WAN` (`0.0.0.0/0`); upewnij się wcześniej, że w `172.16.20.0/25` nie ma hostów gościnnych.',
        preventionSummary:
          'Unikaj łączenia szerokiego `0.0.0.0/0` `import-security` z nakładającymi się wpisami `l3extSubnet` w tym samym VRF i sprawdzaj kolizje LPM w CI.'
      }
    }
  });

  // 409. L3Out: Missing BD->L3Out association preventing export
  addSim({
    id: 'aci-sim-409',
    en: {
      title: 'BD-WEB-101 Public Subnet 10.101.1.0/24 Never Advertises to WAN-RTR-01 Despite Correct Public Scope',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'During `DC-ALPHA` initial cutover, `BD-ERP-104` (`10.104.1.0/24`) is cleanly advertised out `L3OUT-WAN-BGP` to `WAN-RTR-01` (`AS 65500`), whereas `BD-WEB-101` (`10.101.1.1/24`, already verified `scope: public`) is completely missing from `ALPHA-BL-105` outbound BGP advertisements.',
        reportedTopology:
          '`BD-WEB-101` (`10.101.1.1/24`, `public`) + `BD-ERP-104` (`10.104.1.1/24`, `public`) -> `VRF-PROD` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `AS 65100`) -> `WAN-RTR-01` (`AS 65500`).',
        initialConstraints:
          'Do not originate `10.101.1.0/24` as a static blackhole route on `WAN-RTR-01` or `ALPHA-BL-105`.'
      },
      stage2Probes: [
        {
          id: 'aci409-p1',
          label: 'Inspect `fvRsBDToOut` on `BD-WEB-101` vs `BD-ERP-104` and check `show bgp ipv4 unicast` on `ALPHA-BL-105`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"TEN-PRODUCTION"\' | egrep "dn|tDn|state"\nALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD | grep -E "10.101|10.104"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/rsBDToOut-L3OUT-WAN-BGP   state: formed\n' +
            '! BD-WEB-101 has ZERO fvRsBDToOut associations!\n' +
            'ALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD | grep -E "10.101|10.104"\n' +
            '*> 10.104.1.0/24   0.0.0.0   32768 ?\n' +
            '! 10.101.1.0/24 missing from BGP RIB!',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-WEB-101` has `scope: public`, but is missing its `fvRsBDToOut` (`Associated L3Outs`) link to `L3OUT-WAN-BGP`! In ACI, a BD subnet is only redistributed into an L3Out when BOTH `fvSubnet.scope = public` AND `fvRsBDToOut -> L3OUT-WAN-BGP` are configured on the Bridge Domain.'
        },
        {
          id: 'aci409-p2',
          label: 'Check `L3OUT-WAN-BGP` outbound export route-map (`export-rtctrl`) on `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c l3extOut -f \'l3ext.Out.name=="L3OUT-WAN-BGP"\' | grep enforceRtctrl',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'enforceRtctrl: export  (default-export permits 10.100.0.0/14 le 24)',
          analysis:
            'Confirms the export route-map already permits `10.100.0.0/14 le 24`; `10.101.1.0/24` never enters the BGP process because `fvRsBDToOut` is missing on `BD-WEB-101`.'
        },
        {
          id: 'aci409-p3',
          label: 'Verify `BD-WEB-101` `unicastRoute` and SVI `10.101.1.1/24` on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 10.101.1.0/24',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.101.1.0/24, ubest/mbest: 1/0, attached, direct',
          analysis:
            'Low-signal detour (+5 min MTTR): `10.101.1.0/24` is already active internally inside `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci409-h1',
          label: '`BD-WEB-101` is missing its `fvRsBDToOut` (`Associated L3Outs`) link to `L3OUT-WAN-BGP`, preventing redistribution of `10.101.1.0/24` into Border Leaf BGP despite `scope: public`.',
          isCorrect: true,
          feedback:
            'Confirmed: `fvRsBDToOut` exists on `BD-ERP-104` (`formed`) and is completely absent on `BD-WEB-101`.'
        },
        {
          id: 'aci409-h2',
          label: '`BD-WEB-101` subnet `10.101.1.1/24` has `scope: private`.',
          isCorrect: false,
          feedback:
            'Disproved: `10.101.1.1/24` already carries `scope: public`.'
        },
        {
          id: 'aci409-h3',
          label: '`L3OUT-WAN-BGP` outbound export route-map blocks `10.101.1.0/24`.',
          isCorrect: false,
          feedback:
            'Disproved: `default-export` permits `10.100.0.0/14 le 24`, and `10.101.1.0/24` never reaches BGP RIB.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci409-a1',
            label: 'Add `fvRsBDToOut` (`Associated L3Outs` -> `L3OUT-WAN-BGP`) on `BD-WEB-101` (`TEN-PRODUCTION -> Networking -> Bridge Domains -> BD-WEB-101 -> L3 Configurations`), keeping `scope: public` on `10.101.1.1/24`, and verify `10.101.1.0/24` appears in `ALPHA-BL-105` BGP table.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: completes the mandatory `BD -> L3Out` association so `ALPHA-BL-105/106` redistribute `10.101.1.0/24` to `WAN-RTR-01` immediately.'
          },
          {
            id: 'aci409-a2',
            label: 'Add `10.101.1.0/24` as an `l3extSubnet` with `export-rtctrl` inside `EXTEPG-CORP-WAN`.',
            isSafe: false,
            feedback:
              'Ineffective: `l3extSubnet` on External EPGs does NOT originate BD subnets into BGP—only `fvRsBDToOut` + `fvSubnet scope=public` does.'
          },
          {
            id: 'aci409-a3',
            label: 'Switch `BD-WEB-101` subnet `scope` to `shared` without `fvRsBDToOut`.',
            isSafe: false,
            feedback:
              'Ineffective: `shared` controls inter-VRF leaking inside ACI, not L3Out external advertisement.'
          }
        ],
        preconditions: [
          'Verify `EPG-WEB` has at least one deployed leaf (or `L3 Configurations` SVI present) and `BD-WEB-101` has `CON-WAN-TO-WEB` active on `EXTEPG-CORP-WAN`.',
          'Confirm `10.101.1.0/24` legacy router advertisement is withdrawn before advertising from `ALPHA-BL-105/106`.'
        ],
        riskWarning:
          'Adding `fvRsBDToOut` immediately originates `10.101.1.0/24` to `WAN-RTR-01`—ensure `EXTEPG-CORP-WAN` contract `CON-WAN-TO-WEB` is ready before traffic arrives.',
        fixCommands:
          '! Associate BD-WEB-101 to L3OUT-WAN-BGP (fvRsBDToOut):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-WEB-101.json \\\n' +
          '  -d \'{"fvRsBDToOut":{"attributes":{"tnL3extOutName":"L3OUT-WAN-BGP"}}}\'',
        rollbackCommands:
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-WEB-101/rsBDToOut-L3OUT-WAN-BGP.json',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.101.1.0/24\n' +
          'BGP routing table entry for 10.101.1.0/24, version 92\n' +
          'Paths: (1 available, best #1)  Advertised to peer 172.16.254.1 (WAN-RTR-01)',
        preventionSummary:
          'Validate both `fvSubnet.scope == public` AND `fvRsBDToOut` presence in automated provisioning checks for all WAN-facing Bridge Domains.'
      }
    },
    uk: {
      title: 'Публічна підмережа BD-WEB-101 10.101.1.0/24 не анонсується на WAN-RTR-01 попри коректний scope public',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Під час переходу `DC-ALPHA` домен `BD-ERP-104` (`10.104.1.0/24`) успішно анонсується через `L3OUT-WAN-BGP` на `WAN-RTR-01` (`AS 65500`), але `BD-WEB-101` (`10.101.1.1/24`, уже перевірено `scope: public`) повністю відсутній у вихідних BGP-анонсах `ALPHA-BL-105`.',
        reportedTopology:
          '`BD-WEB-101` (`10.101.1.1/24`, `public`) + `BD-ERP-104` (`10.104.1.1/24`, `public`) -> `VRF-PROD` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `AS 65100`) -> `WAN-RTR-01` (`AS 65500`).',
        initialConstraints:
          'Не створюйте статичних blackhole-маршрутів для `10.101.1.0/24` на `WAN-RTR-01` або `ALPHA-BL-105`.'
      },
      stage2Probes: [
        {
          id: 'aci409-p1',
          label: 'Порівняти `fvRsBDToOut` на `BD-WEB-101` та `BD-ERP-104` і перевірити `show bgp ipv4 unicast` на `ALPHA-BL-105`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `BD-WEB-101` виставлено `scope: public`, але відсутня привʼязка `fvRsBDToOut` (`Associated L3Outs`) до `L3OUT-WAN-BGP`! В ACI підмережа BD експортується в L3Out лише за наявності ОБОХ умов: `scope = public` І `fvRsBDToOut`.'
        },
        {
          id: 'aci409-p2',
          label: 'Перевірити вихідну політику `export-rtctrl` на `L3OUT-WAN-BGP`',
          analysis:
            'Підтверджує, що `default-export` дозволяє `10.100.0.0/14 le 24`; префікс `10.101.1.0/24` не потрапляє в BGP через відсутній `fvRsBDToOut`.'
        },
        {
          id: 'aci409-p3',
          label: 'Перевірити локальний SVI `10.101.1.1/24` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `10.101.1.0/24` уже активно маршрутизується всередині `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci409-h1',
          label: 'У `BD-WEB-101` відсутній звʼязок `fvRsBDToOut` (`Associated L3Outs`) із `L3OUT-WAN-BGP`, що блокує редистрибуцію `10.101.1.0/24` у BGP на Border Leaf попри `scope: public`.',
          feedback:
            'Підтверджено: `fvRsBDToOut` є на `BD-ERP-104` (`formed`) і повністю відсутній на `BD-WEB-101`.'
        },
        {
          id: 'aci409-h2',
          label: 'Підмережа `10.101.1.1/24` у `BD-WEB-101` має `scope: private`.',
          feedback:
            'Спростовано: `10.101.1.1/24` уже має `scope: public`.'
        },
        {
          id: 'aci409-h3',
          label: 'Вихідний route-map на `L3OUT-WAN-BGP` блокує `10.101.1.0/24`.',
          feedback:
            'Спростовано: `default-export` дозволяє `10.100.0.0/14 le 24`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci409-a1',
            label: 'Додати `fvRsBDToOut` (`Associated L3Outs` -> `L3OUT-WAN-BGP`) у `BD-WEB-101`, зберігши `scope: public` на `10.101.1.1/24`, та перевірити появу `10.101.1.0/24` у таблиці BGP `ALPHA-BL-105`.',
            feedback:
              'Затверджене детерміноване виправлення: замикає звʼязок `BD -> L3Out`, після чого `ALPHA-BL-105/106` негайно анонсують `10.101.1.0/24` на `WAN-RTR-01`.'
          },
          {
            id: 'aci409-a2',
            label: 'Додати `10.101.1.0/24` як `l3extSubnet` із `export-rtctrl` усередині `EXTEPG-CORP-WAN`.',
            feedback:
              'Неефективно: `l3extSubnet` на External EPG не ініціює анонс підмереж BD у BGP — це робить лише `fvRsBDToOut` + `scope: public`.'
          },
          {
            id: 'aci409-a3',
            label: 'Змінити `scope` у `BD-WEB-101` на `shared` без `fvRsBDToOut`.',
            feedback:
              'Неефективно: `shared` відповідає за витік між VRF, а не за зовнішні анонси L3Out.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `EPG-WEB` розгорнутий хоча б на одному leaf і `CON-WAN-TO-WEB` активний на `EXTEPG-CORP-WAN`.',
          'Перевірте, що старий маршрутизатор більше не анонсує `10.101.1.0/24` перед початком анонсів з `ALPHA-BL-105/106`.'
        ],
        riskWarning:
          'Додавання `fvRsBDToOut` негайно анонсує `10.101.1.0/24` на `WAN-RTR-01` — переконайтеся, що контракт `CON-WAN-TO-WEB` уже готовий.',
        preventionSummary:
          'Автоматично перевіряйте наявність ОБОХ параметрів (`fvSubnet.scope == public` ТА `fvRsBDToOut`) для всіх зовнішніх Bridge Domains.'
      }
    },
    pl: {
      title: 'Publiczna podsieć BD-WEB-101 10.101.1.0/24 nie jest ogłaszana do WAN-RTR-01 mimo poprawnego scope public',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas przełączenia `DC-ALPHA` domena `BD-ERP-104` (`10.104.1.0/24`) jest poprawnie ogłaszana przez `L3OUT-WAN-BGP` do `WAN-RTR-01` (`AS 65500`), lecz `BD-WEB-101` (`10.101.1.1/24`, zweryfikowane `scope: public`) w ogóle nie pojawia się w wychodzących ogłoszeniach BGP z `ALPHA-BL-105`.',
        reportedTopology:
          '`BD-WEB-101` (`10.101.1.1/24`, `public`) + `BD-ERP-104` (`10.104.1.1/24`, `public`) -> `VRF-PROD` -> `ALPHA-BL-105` (`L3OUT-WAN-BGP`, `AS 65100`) -> `WAN-RTR-01` (`AS 65500`).',
        initialConstraints:
          'Nie dodawaj statycznych tras blackhole dla `10.101.1.0/24` na `WAN-RTR-01` ani `ALPHA-BL-105`.'
      },
      stage2Probes: [
        {
          id: 'aci409-p1',
          label: 'Porównaj `fvRsBDToOut` w `BD-WEB-101` i `BD-ERP-104` oraz sprawdź `show bgp ipv4 unicast` na `ALPHA-BL-105`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `BD-WEB-101` ma ustawione `scope: public`, lecz brakuje mu powiązania `fvRsBDToOut` (`Associated L3Outs`) z `L3OUT-WAN-BGP`! W ACI podsieć BD jest eksportowana do L3Out dopiero po spełnieniu OBU warunków: `scope = public` ORAZ `fvRsBDToOut`.'
        },
        {
          id: 'aci409-p2',
          label: 'Sprawdź wychodzącą politykę `export-rtctrl` w `L3OUT-WAN-BGP`',
          analysis:
            'Potwierdza, że `default-export` przepuszcza `10.100.0.0/14 le 24`; `10.101.1.0/24` nie trafia do BGP przez brak `fvRsBDToOut`.'
        },
        {
          id: 'aci409-p3',
          label: 'Sprawdź lokalny interfejs SVI `10.101.1.1/24` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `10.101.1.0/24` działa już lokalnie w `VRF-PROD`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci409-h1',
          label: '`BD-WEB-101` nie ma powiązania `fvRsBDToOut` (`Associated L3Outs`) z `L3OUT-WAN-BGP`, co blokuje redystrybucję `10.101.1.0/24` do BGP na Border Leaf mimo `scope: public`.',
          feedback:
            'Potwierdzone: `fvRsBDToOut` istnieje w `BD-ERP-104` (`formed`), ale nie ma go w `BD-WEB-101`.'
        },
        {
          id: 'aci409-h2',
          label: 'Podsieć `10.101.1.1/24` w `BD-WEB-101` ma `scope: private`.',
          feedback:
            'Obalone: `10.101.1.1/24` ma już przypisane `scope: public`.'
        },
        {
          id: 'aci409-h3',
          label: 'Wychodząca route-mapa na `L3OUT-WAN-BGP` blokuje `10.101.1.0/24`.',
          feedback:
            'Obalone: `default-export` dopuszcza `10.100.0.0/14 le 24`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci409-a1',
            label: 'Dodaj `fvRsBDToOut` (`Associated L3Outs` -> `L3OUT-WAN-BGP`) w `BD-WEB-101`, zachowując `scope: public` na `10.101.1.1/24`, i potwierdź pojawienie się `10.101.1.0/24` w tablicy BGP `ALPHA-BL-105`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uzupełnia relację `BD -> L3Out`, po czym `ALPHA-BL-105/106` natychmiast ogłaszają `10.101.1.0/24` do `WAN-RTR-01`.'
          },
          {
            id: 'aci409-a2',
            label: 'Dodaj `10.101.1.0/24` jako `l3extSubnet` z `export-rtctrl` w `EXTEPG-CORP-WAN`.',
            feedback:
              'Nieskuteczne: `l3extSubnet` na External EPG nie rozgłasza podsieci BD do BGP — wymaga tego wyłącznie `fvRsBDToOut` + `scope: public`.'
          },
          {
            id: 'aci409-a3',
            label: 'Zmień `scope` w `BD-WEB-101` na `shared` bez `fvRsBDToOut`.',
            feedback:
              'Nieskuteczne: `shared` dotyczy wycieku między VRF, a nie ogłaszania przez L3Out.'
          }
        ],
        preconditions: [
          'Potwierdź, że `EPG-WEB` jest wdrożony na co najmniej jednym leaf, a `CON-WAN-TO-WEB` jest aktywny w `EXTEPG-CORP-WAN`.',
          'Upewnij się, że stary router nie ogłasza już `10.101.1.0/24` przed rozgłoszeniem z `ALPHA-BL-105/106`.'
        ],
        riskWarning:
          'Dodanie `fvRsBDToOut` natychmiast rozgłasza `10.101.1.0/24` do `WAN-RTR-01` — upewnij się, że kontrakt `CON-WAN-TO-WEB` jest gotowy na ruch.',
        preventionSummary:
          'Weryfikuj automatycznie obecność OBU parametrów (`fvSubnet.scope == public` ORAZ `fvRsBDToOut`) dla wszystkich Bridge Domains kierowanych na zewnątrz.'
      }
    }
  });

  // 410. L3Out: OSPF area mismatch / MTU EXSTART
  addSim({
    id: 'aci-sim-410',
    en: {
      title: 'OSPFv2 Peering Between Border Leaf ALPHA-BL-105 and WAN-RTR-02 Stalls Indefinitely in EXSTART/EXCHANGE',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'When bringing up a secondary routed L3Out link (`L3OUT-WAN-OSPF`, `Area 0.0.0.10 NSSA`, `Eth1/48`) between `ALPHA-BL-105` and `WAN-RTR-02`, OSPF discovers the neighbor cleanly (`2-WAY`), then cycles repeatedly between `EXSTART` and `DOWN` with zero LSAs exchanged.',
        reportedTopology:
          '`ALPHA-BL-105` (`Eth1/48`, `IPG-L3OUT-WAN`, `172.16.254.6/30`) <-> `WAN-RTR-02` (`Gi0/0/1`, `172.16.254.5/30`, `OSPF Area 10 NSSA`).',
        initialConstraints:
          'Do not force-down `L3OUT-WAN-BGP` on `Eth1/47` and do not change `IPG-L3OUT-WAN` globally in a way that lowers `ALPHA-BL-106` MTU if other peers require `9000`.'
      },
      stage2Probes: [
        {
          id: 'aci410-p1',
          label: 'Inspect `show ip ospf neighbors detail`, `l3extRsPathL3OutAtt` MTU, and `ospfIfPol` (`mtu-ignore`) on `ALPHA-BL-105` vs `WAN-RTR-02`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BL-105# show ip ospf neighbors detail vrf TEN-PRODUCTION:VRF-PROD\nALPHA-BL-105# show ip ospf interface eth1/48 | grep -E "MTU|Area|Network Type"\nWAN-RTR-02# show ip ospf interface Gi0/0/1 | include MTU|Area|Network Type',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BL-105# show ip ospf neighbors detail vrf TEN-PRODUCTION:VRF-PROD\n' +
            ' Neighbor 172.16.254.5, interface address 172.16.254.5  State is EXSTART, 14 state changes\n' +
            '   DBD retx due to MTU mismatch / seq mismatch\n' +
            'ALPHA-BL-105# show ip ospf interface eth1/48 | grep -E "MTU|Area|Network Type"\n' +
            '   Area 0.0.0.10 (NSSA), Network Type P2P, MTU 9000 (mtu-ignore: disabled)\n' +
            'WAN-RTR-02# show ip ospf interface Gi0/0/1 | include MTU|Area|Network Type\n' +
            '   Area 0.0.0.10 (NSSA), Network Type P2P, MTU 1500',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BL-105` uses `MTU 9000` (`IPG-L3OUT-WAN` / `l3extRsPathL3OutAtt`) while `WAN-RTR-02` `Gi0/0/1` is configured at `MTU 1500` with `mtu-ignore` disabled! OSPF verifies interface MTU inside Database Description (DBD) packets—stopping the adjacency at `EXSTART` even though Hellos (`Area 10 NSSA`, `P2P`) match.'
        },
        {
          id: 'aci410-p2',
          label: 'Check `ping 172.16.254.5` (64B) vs `ping 172.16.254.5 packet-size 8972 df-bit` from `ALPHA-BL-105`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BL-105# ping 172.16.254.5 vrf TEN-PRODUCTION:VRF-PROD packet-size 8972 df-bit',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '100% packet loss at 8972 df-bit; 0% packet loss at 1472 df-bit',
          analysis:
            'Confirms the data-plane path between `ALPHA-BL-105` and `WAN-RTR-02` enforces `1500B` MTU on `WAN-RTR-02`.'
        },
        {
          id: 'aci410-p3',
          label: 'Inspect `EXTEPG-CORP-WAN` `l3extSubnet` on `L3OUT-WAN-OSPF`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-WAN-OSPF"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ip: 172.16.0.0/12  scope: import-security',
          analysis:
            'Low-signal detour (+5 min MTTR): External EPG classification happens after routing adjacency converges; it cannot affect OSPF `EXSTART`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci410-h1',
          label: '`ALPHA-BL-105` `Eth1/48` advertises `MTU 9000` in OSPF DBD packets against `WAN-RTR-02` `MTU 1500` with `mtu-ignore` disabled, stalling the OSPF state machine in `EXSTART`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip ospf neighbors detail` reports `EXSTART` with DBD MTU mismatch (`9000` on ACI vs `1500` on `WAN-RTR-02`).'
        },
        {
          id: 'aci410-h2',
          label: 'OSPF Area ID or NSSA stub flag mismatch prevents Hellos from matching.',
          isCorrect: false,
          feedback:
            'Disproved: both sides run `Area 0.0.0.10 (NSSA)` `P2P` and reach `EXSTART` cleanly.'
        },
        {
          id: 'aci410-h3',
          label: 'OSPF MD5 authentication key mismatch drops DBD packets.',
          isCorrect: false,
          feedback:
            'Disproved: MD5 mismatch prevents Hello adjacency (`INIT`), never reaching `EXSTART`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci410-a1',
            label: 'Align physical/IP MTU symmetrically to `9000` on `WAN-RTR-02` `Gi0/0/1` (preferred if carrier circuit supports jumbo), OR if the WAN circuit is strictly `1500B`, set `mtu: 1500` specifically on the `L3OUT-WAN-OSPF` `l3extRsPathL3OutAtt` interface path (`Eth1/48`) rather than mutating shared `IPG-L3OUT-WAN`—avoiding `mtu-ignore` as a permanent mask for hidden jumbo fragmentation.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: matching the actual end-to-end path MTU (`9000` if circuit supports it, or `1500` on `l3extRsPathL3OutAtt` if WAN is 1500B) resolves `EXSTART` cleanly AND prevents silent jumbo blackholing in the data plane.'
          },
          {
            id: 'aci410-a2',
            label: 'Enable `Ignore MTU Mismatch` (`mtu-ignore`) in `ospfIfPol` while leaving ACI sending `9000B` packets over a `1500B` WAN link.',
            isSafe: false,
            feedback:
              'Risky band-aid: forces OSPF to `FULL`, yet ACI will still send >1500B IP packets (`df-bit`) across a `1500B` WAN path causing silent application hangs!'
          },
          {
            id: 'aci410-a3',
            label: 'Change OSPF network type from `Point-to-Point` to `Broadcast` on `ALPHA-BL-105` only.',
            isSafe: false,
            feedback:
              'Breaks OSPF further: creates a Network Type mismatch and still fails DBD MTU checks.'
          }
        ],
        preconditions: [
          'Test actual WAN circuit MTU between `ALPHA-BL-105` and `WAN-RTR-02` using `ping ... packet-size 8972 df-bit` once `WAN-RTR-02` `Gi0/0/1` MTU is checked.',
          'Confirm `Eth1/47` (`L3OUT-WAN-BGP`) keeps `MTU 9000` untouched.'
        ],
        riskWarning:
          'Using `mtu-ignore` in OSPF hides real data-plane MTU blackholes; always match actual path MTU on both ends (`l3extRsPathL3OutAtt` or `WAN-RTR-02`) instead of ignoring MTU.',
        fixCommands:
          '! Option A (if circuit supports 9000): configure mtu 9000 on WAN-RTR-02 Gi0/0/1\n' +
          '! Option B (if WAN circuit ceiling is 1500B): set mtu=1500 on L3OUT-WAN-OSPF path Eth1/48 only:\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-OSPF/lnodep-BL105/lifp-IFP-OSPF/rspathL3OutAtt-[topology/pod-1/paths-115/pathep-[eth1/48]].json" \\\n' +
          '  -d \'{"l3extRsPathL3OutAtt":{"attributes":{"mtu":"1500"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-OSPF/lnodep-BL105/lifp-IFP-OSPF/rspathL3OutAtt-[topology/pod-1/paths-115/pathep-[eth1/48]].json" \\\n' +
          '  -d \'{"l3extRsPathL3OutAtt":{"attributes":{"mtu":"inherit"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD\n' +
          'Neighbor ID     Pri   State           Dead Time   Address         Interface\n' +
          '172.16.254.5      1   FULL/ -         00:00:34    172.16.254.5    Eth1/48',
        preventionSummary:
          'Verify symmetrical end-to-end interface MTU (`ping df-bit`) and `l3extRsPathL3OutAtt` MTU settings before turning up new OSPF L3Outs.'
      }
    },
    uk: {
      title: 'Сусідство OSPFv2 між Border Leaf ALPHA-BL-105 і WAN-RTR-02 нескінченно застрягло в EXSTART/EXCHANGE',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'При запуску резервного маршрутизованого лінка L3Out (`L3OUT-WAN-OSPF`, `Area 0.0.0.10 NSSA`, `Eth1/48`) між `ALPHA-BL-105` і `WAN-RTR-02`, OSPF успішно знаходить сусіда (`2-WAY`), після чого безперервно циклічно переходить між `EXSTART` і `DOWN` без обміну LSA.',
        reportedTopology:
          '`ALPHA-BL-105` (`Eth1/48`, `IPG-L3OUT-WAN`, `172.16.254.6/30`) <-> `WAN-RTR-02` (`Gi0/0/1`, `172.16.254.5/30`, `OSPF Area 10 NSSA`).',
        initialConstraints:
          'Не зачіпайте `L3OUT-WAN-BGP` на `Eth1/47` і не змінюйте глобальний `IPG-L3OUT-WAN` так, щоб знизити MTU на `ALPHA-BL-106`.'
      },
      stage2Probes: [
        {
          id: 'aci410-p1',
          label: 'Перевірити `show ip ospf neighbors detail` та інтерфейсний MTU/Area на `ALPHA-BL-105` і `WAN-RTR-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `ALPHA-BL-105` оголошує `MTU 9000`, тоді як на `WAN-RTR-02` `Gi0/0/1` стоїть `MTU 1500` при вимкненому `mtu-ignore`. OSPF перевіряє MTU у пакетах DBD і зупиняється в `EXSTART`, навіть коли Hello (`Area 10 NSSA`, `P2P`) збігаються.'
        },
        {
          id: 'aci410-p2',
          label: 'Перевірити `ping 172.16.254.5 packet-size 8972 df-bit` з `ALPHA-BL-105`',
          analysis:
            'Підтверджує, що канал між `ALPHA-BL-105` та `WAN-RTR-02` пропускає лише `1500B`.'
        },
        {
          id: 'aci410-p3',
          label: 'Перевірити `EXTEPG-CORP-WAN` `l3extSubnet` на `L3OUT-WAN-OSPF`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): класифікація External EPG не впливає на встановлення OSPF `EXSTART`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci410-h1',
          label: '`ALPHA-BL-105` `Eth1/48` передає `MTU 9000` у пакетах OSPF DBD проти `MTU 1500` на `WAN-RTR-02` за вимкненого `mtu-ignore`, зупиняючи сусідство у стані `EXSTART`.',
          feedback:
            'Підтверджено: `show ip ospf neighbors detail` фіксує `EXSTART` через розбіжність MTU (`9000` проти `1500`).'
        },
        {
          id: 'aci410-h2',
          label: 'Невідповідність Area ID або прапорця NSSA не дає збігтися Hello.',
          feedback:
            'Спростовано: обидві сторони використовують `Area 0.0.0.10 (NSSA)` `P2P` і проходять до `EXSTART`.'
        },
        {
          id: 'aci410-h3',
          label: 'Невідповідність ключів MD5-автентифікації OSPF відкидає пакети DBD.',
          feedback:
            'Спростовано: при помилці MD5 сусідство не доходить далі `INIT`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci410-a1',
            label: 'Симетрично узгодити MTU на `9000` на `WAN-RTR-02` `Gi0/0/1` (якщо канал підтримує jumbo), АБО, якщо канал обмежено `1500B`, встановити `mtu: 1500` точково на `l3extRsPathL3OutAtt` (`Eth1/48`) у `L3OUT-WAN-OSPF`, не маскуючи проблему через `mtu-ignore`.',
            feedback:
              'Затверджене детерміноване виправлення: вирівнює реальний MTU каналу з обох боків, виводячи OSPF у `FULL` без прихованих втрат великих пакетів.'
          },
          {
            id: 'aci410-a2',
            label: 'Увімкнути `Ignore MTU Mismatch` (`mtu-ignore`) в `ospfIfPol`, залишивши `9000B` на `Eth1/48` поверх `1500B` каналу.',
            feedback:
              'Ризикована латка: OSPF перейде в `FULL`, але пакети >1500B із `df-bit` тихо зникатимуть у data plane!'
          },
          {
            id: 'aci410-a3',
            label: 'Змінити тип мережі OSPF на `Broadcast` лише на `ALPHA-BL-105`.',
            feedback:
              'Зламає ще більше: створить розбіжність Network Type і не вирішить конфлікт MTU.'
          }
        ],
        preconditions: [
          'Перевірте реальний MTU каналу тестом `ping ... packet-size 8972 df-bit` після налаштування `WAN-RTR-02` `Gi0/0/1`.',
          'Переконайтеся, що `Eth1/47` (`L3OUT-WAN-BGP`) зберігає `MTU 9000`.'
        ],
        riskWarning:
          'Опція `mtu-ignore` маскує реальні проблеми фрагментації в data plane — завжди вирівнюйте фактичний MTU на обох кінцях лінка.',
        preventionSummary:
          'Перевіряйте симетрію MTU (`ping df-bit`) і параметри `l3extRsPathL3OutAtt` у чеклистах запуску нових L3Out.'
      }
    },
    pl: {
      title: 'Relacja OSPFv2 między Border Leaf ALPHA-BL-105 a WAN-RTR-02 zatrzymuje się na stałe w stanie EXSTART/EXCHANGE',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas uruchamiania zapasowego łącza L3Out (`L3OUT-WAN-OSPF`, `Area 0.0.0.10 NSSA`, `Eth1/48`) między `ALPHA-BL-105` a `WAN-RTR-02`, OSPF wykrywa sąsiada (`2-WAY`), po czym nieustannie przełącza się między `EXSTART` i `DOWN` bez wymiany LSA.',
        reportedTopology:
          '`ALPHA-BL-105` (`Eth1/48`, `IPG-L3OUT-WAN`, `172.16.254.6/30`) <-> `WAN-RTR-02` (`Gi0/0/1`, `172.16.254.5/30`, `OSPF Area 10 NSSA`).',
        initialConstraints:
          'Nie wyłączaj `L3OUT-WAN-BGP` na `Eth1/47` i nie modyfikuj globalnie `IPG-L3OUT-WAN` tak, aby obniżyć MTU na `ALPHA-BL-106`.'
      },
      stage2Probes: [
        {
          id: 'aci410-p1',
          label: 'Sprawdź `show ip ospf neighbors detail` oraz MTU/Area interfejsów na `ALPHA-BL-105` i `WAN-RTR-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `ALPHA-BL-105` ogłasza `MTU 9000`, podczas gdy na `WAN-RTR-02` `Gi0/0/1` ma `MTU 1500` przy wyłączonym `mtu-ignore`. OSPF weryfikuje MTU w pakietach DBD, zatrzymując sesję w `EXSTART` mimo zgodnych pakietów Hello.'
        },
        {
          id: 'aci410-p2',
          label: 'Wykonaj `ping 172.16.254.5 packet-size 8972 df-bit` z `ALPHA-BL-105`',
          analysis:
            'Potwierdza, że ścieżka między `ALPHA-BL-105` a `WAN-RTR-02` wymusza limit `1500B`.'
        },
        {
          id: 'aci410-p3',
          label: 'Sprawdź `EXTEPG-CORP-WAN` `l3extSubnet` w `L3OUT-WAN-OSPF`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): klasyfikacja External EPG nie ma wpływu na stan `EXSTART` w OSPF.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci410-h1',
          label: '`ALPHA-BL-105` `Eth1/48` ogłasza `MTU 9000` w pakietach OSPF DBD przeciwko `MTU 1500` na `WAN-RTR-02` przy wyłączonym `mtu-ignore`, blokując sąsiedztwo w stanie `EXSTART`.',
          feedback:
            'Potwierdzone: `show ip ospf neighbors detail` wykazuje `EXSTART` z powodu rozbieżności MTU (`9000` vs `1500`).'
        },
        {
          id: 'aci410-h2',
          label: 'Niezgodność Area ID lub flagi NSSA uniemożliwia uzgodnienie Hello.',
          feedback:
            'Obalone: obie strony używają `Area 0.0.0.10 (NSSA)` `P2P` i docierają do `EXSTART`.'
        },
        {
          id: 'aci410-h3',
          label: 'Błąd uwierzytelniania MD5 w OSPF odrzuca pakiety DBD.',
          feedback:
            'Obalone: niezgodność MD5 zatrzymuje sesję przed stanem `2-WAY` / `EXSTART`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci410-a1',
            label: 'Ujednolić symetrycznie MTU do `9000` na `WAN-RTR-02` `Gi0/0/1` (jeśli łącze obsługuje jumbo), LUB jeśli łącze ma limit `1500B`, ustaw `mtu: 1500` punktowo na ścieżce `l3extRsPathL3OutAtt` (`Eth1/48`) w `L3OUT-WAN-OSPF`, unikając maskowania błędu opcją `mtu-ignore`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: dopasowuje rzeczywiste MTU po obu stronach łącza, doprowadzając OSPF do `FULL` bez cichych strat pakietów jumbo.'
          },
          {
            id: 'aci410-a2',
            label: 'Włącz `Ignore MTU Mismatch` (`mtu-ignore`) w `ospfIfPol`, zostawiając `9000B` na `Eth1/48` na łączu `1500B`.',
            feedback:
              'Ryzykowne obejście: OSPF osiągnie `FULL`, ale pakiety >1500B z `df-bit` będą po cichu ginąć w płaszczyźnie danych!'
          },
          {
            id: 'aci410-a3',
            label: 'Zmień typ sieci OSPF na `Broadcast` wyłącznie na `ALPHA-BL-105`.',
            feedback:
              'Pogorszy awarię: wprowadzi niezgodność typu sieci i nie usunie błędu MTU.'
          }
        ],
        preconditions: [
          'Zweryfikuj rzeczywiste MTU łącza testem `ping ... packet-size 8972 df-bit` po konfiguracji `WAN-RTR-02` `Gi0/0/1`.',
          'Upewnij się, że `Eth1/47` (`L3OUT-WAN-BGP`) zachowuje `MTU 9000`.'
        ],
        riskWarning:
          'Opcja `mtu-ignore` ukrywa realne czarne dziury MTU w płaszczyźnie danych — zawsze dopasowuj rzeczywiste MTU po obu stronach łącza.',
        preventionSummary:
          'Weryfikuj symetrię MTU (`ping df-bit`) i ustawienia `l3extRsPathL3OutAtt` w listach kontrolnych wdrożenia nowych L3Out.'
      }
    }
  });

  // 411. L3Out: Wrong SVI encapsulation VLAN on Border Leaf
  addSim({
    id: 'aci-sim-411',
    en: {
      title: 'Secondary Border Leaf ALPHA-BL-106 SVI Peering Fails to Ping WAN-RTR-02 Despite Clean Physical Link and Valid VLAN Pool',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'While `ALPHA-BL-105` (`Eth1/47`, `172.16.254.2/30`) peers normally with `WAN-RTR-01`, the redundant Border Leaf `ALPHA-BL-106` (`Eth1/47`, `172.16.254.10/30`) cannot ping its directly connected `WAN-RTR-02` peer `172.16.254.9` and BGP stays in `Active` state even though `Eth1/47` is `up/up` and `VP-L3OUT-STATIC` includes `vlan-3901..3910`.',
        reportedTopology:
          '`ALPHA-BL-106` (`Node 116`, `Eth1/47`, `L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (`Gi0/0/2.3902`, `172.16.254.9/30`, `802.1Q tag 3902`).',
        initialConstraints:
          'Do not disrupt `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`) carrying live corporate WAN traffic.'
      },
      stage2Probes: [
        {
          id: 'aci411-p1',
          label: 'Inspect `l3extRsPathL3OutAtt` (`encap`, `ifInstT`) on `ALPHA-BL-106` vs `show vlan extended` and `WAN-RTR-02` subinterface encapsulation',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c l3extRsPathL3OutAtt -f \'l3ext.RsPathL3OutAtt.dn*"BL-106"\' | egrep "tDn|encap|ifInstT|addr"\nALPHA-BL-106# show interface vlan 3902\nALPHA-BL-106# show ip arp vrf TEN-PRODUCTION:VRF-PROD | grep 172.16.254',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'tDn: topology/pod-1/paths-116/pathep-[eth1/47]  encap: vlan-3903  ifInstT: ext-svi  addr: 172.16.254.10/30\n' +
            'ALPHA-BL-106# show vlan extended | grep 3903\n' +
            ' 3903  TEN-PRODUCTION:VRF-PROD:L3OUT-WAN-BGP  enet  vxlan-15103  Eth1/47\n' +
            'ALPHA-BL-106# show ip arp vrf TEN-PRODUCTION:VRF-PROD | grep 172.16.254.9\n' +
            '172.16.254.9    -   INCOMPLETE   vlan3903',
          analysis:
            'High-signal isolation (+2 min MTTR): `WAN-RTR-02` tags `Gi0/0/2.3902` with `dot1Q 3902`, whereas `ALPHA-BL-106` `l3extRsPathL3OutAtt` (`ext-svi`) was provisioned with `encap: vlan-3903`! Both `3902` and `3903` lie inside `VP-L3OUT-STATIC`, so APIC raised no fault while L2 ARP frames mismatched tags across the trunk.'
        },
        {
          id: 'aci411-p2',
          label: 'Check `ALPHA-BL-106` `Eth1/47` LLDP neighbor and optical status',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BL-106# show lldp neighbors interface eth1/47',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Device ID: WAN-RTR-02  Port ID: Gi0/0/2',
          analysis:
            'Confirms physical cabling to `WAN-RTR-02` `Gi0/0/2` is correct, isolating the failure to `802.1Q` VLAN tag `3903` vs `3902`.'
        },
        {
          id: 'aci411-p3',
          label: 'Verify `L3DOM-WAN-BGP` domain association on `L3OUT-WAN-BGP`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c l3extRsL3DomAtt -f \'l3ext.RsL3DomAtt.dn*"L3OUT-WAN-BGP"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'tDn: uni/l3dom-L3DOM-WAN-BGP  state: formed',
          analysis:
            'Low-signal detour (+5 min MTTR): `L3DOM-WAN-BGP` is healthy and deployed `vlan-3903` onto `Eth1/47`; the tag number itself mismatches `WAN-RTR-02`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci411-h1',
          label: '`ALPHA-BL-106` L3Out SVI uses `encap: vlan-3903` while `WAN-RTR-02` `Gi0/0/2.3902` uses `dot1Q 3902`, causing `INCOMPLETE` ARP and `Active` BGP.',
          isCorrect: true,
          feedback:
            'Confirmed: `l3extRsPathL3OutAtt` on `Node 116` has `encap: vlan-3903` against `WAN-RTR-02` `3902` (`INCOMPLETE` ARP).'
        },
        {
          id: 'aci411-h2',
          label: '`VP-L3OUT-STATIC` lacks `vlan-3902`.',
          isCorrect: false,
          feedback:
            'Disproved: `VP-L3OUT-STATIC` covers `vlan-3901..3910`.'
        },
        {
          id: 'aci411-h3',
          label: 'A contract on `EXTEPG-CORP-WAN` is blocking ICMP/BGP to `172.16.254.9`.',
          isCorrect: false,
          feedback:
            'Disproved: BGP/ARP on the directly connected L3Out transit interface does not require an EPG contract, and ARP itself is `INCOMPLETE`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci411-a1',
            label: 'Update `l3extRsPathL3OutAtt` (`ext-svi`) on `ALPHA-BL-106` `Eth1/47` from `encap: vlan-3903` to `encap: vlan-3902` (keeping `172.16.254.10/30` and leaving `ALPHA-BL-105` `vlan-3901` untouched), then verify ARP resolution and BGP `Established`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: aligns Border Leaf `ALPHA-BL-106` SVI encapsulation with `WAN-RTR-02` (`vlan-3902`), resolving ARP and bringing eBGP `Established` immediately.'
          },
          {
            id: 'aci411-a2',
            label: 'Remove `vlan-3903` from `VP-L3OUT-STATIC` without updating `l3extRsPathL3OutAtt`.',
            isSafe: false,
            feedback:
              'Broken: triggers `F0467` on `Node 116` without adding `vlan-3902`.'
          },
          {
            id: 'aci411-a3',
            label: 'Change `ALPHA-BL-106` `ifInstT` to `untagged` (`l3-port`) while `WAN-RTR-02` runs `Gi0/0/2.3902` tagged.',
            isSafe: false,
            feedback:
              'Still mismatched: `WAN-RTR-02` sends `802.1Q` `3902` tagged frames which an untagged L3 port discards.'
          }
        ],
        preconditions: [
          'Verify `vlan-3902` is unused on any other EPG or L3Out on `ALPHA-BL-106` `Eth1/47` and exists inside `VP-L3OUT-STATIC`.',
          'Confirm `WAN-RTR-02` `Gi0/0/2.3902` uses `encapsulation dot1Q 3902` (not `native`).'
        ],
        riskWarning:
          'Editing `encap` on a live `l3extRsPathL3OutAtt` briefly rebuilds the SVI on `ALPHA-BL-106`; since `ALPHA-BL-106` BGP is down (`Active`), `ALPHA-BL-105` continues carrying production WAN traffic unaffected.',
        fixCommands:
          '! Update ALPHA-BL-106 L3Out SVI encap from vlan-3903 to vlan-3902:\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/lnodep-BL106/lifp-IFP-BL106/rspathL3OutAtt-[topology/pod-1/paths-116/pathep-[eth1/47]].json" \\\n' +
          '  -d \'{"l3extRsPathL3OutAtt":{"attributes":{"encap":"vlan-3902","ifInstT":"ext-svi","addr":"172.16.254.10/30"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP/lnodep-BL106/lifp-IFP-BL106/rspathL3OutAtt-[topology/pod-1/paths-116/pathep-[eth1/47]].json" \\\n' +
          '  -d \'{"l3extRsPathL3OutAtt":{"attributes":{"encap":"vlan-3903"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-106# show ip arp vrf TEN-PRODUCTION:VRF-PROD | grep 172.16.254.9\n' +
          '172.16.254.9    00:01:25   001e.bd00.0201  vlan3902\n' +
          'ALPHA-BL-106# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD\n' +
          'Neighbor 172.16.254.9  AS 65500  Up/Estab  PfxRcd: 48',
        preventionSummary:
          'Enforce a strict L3Out VLAN allocation table (`Node 115 = vlan-3901`, `Node 116 = vlan-3902`) validated automatically across both APIC and IOS-XE router configs.'
      }
    },
    uk: {
      title: 'SVI-піринг резервного Border Leaf ALPHA-BL-106 не пінгує WAN-RTR-02 попри піднятий лінк та валідний пул VLAN',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Тоді як `ALPHA-BL-105` (`Eth1/47`, `172.16.254.2/30`) стабільно тримає піринг з `WAN-RTR-01`, резервний `ALPHA-BL-106` (`Eth1/47`, `172.16.254.10/30`) не може пропінгувати сусіда `172.16.254.9` на `WAN-RTR-02`, а BGP висить у `Active` попри `up/up` на `Eth1/47` і наявність `vlan-3901..3910` у `VP-L3OUT-STATIC`.',
        reportedTopology:
          '`ALPHA-BL-106` (`Node 116`, `Eth1/47`, `L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (`Gi0/0/2.3902`, `172.16.254.9/30`, `802.1Q tag 3902`).',
        initialConstraints:
          'Не зачіпайте `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`), який несе робочий WAN-трафік.'
      },
      stage2Probes: [
        {
          id: 'aci411-p1',
          label: 'Перевірити `encap` у `l3extRsPathL3OutAtt` на `ALPHA-BL-106`, `show vlan extended` та ARP-таблицю',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `WAN-RTR-02` тегує `Gi0/0/2.3902` як `dot1Q 3902`, але на `ALPHA-BL-106` у `l3extRsPathL3OutAtt` прописано `encap: vlan-3903`! Обидва VLAN входять у `VP-L3OUT-STATIC`, тому APIC не піднімав помилок, а ARP лишився `INCOMPLETE`.'
        },
        {
          id: 'aci411-p2',
          label: 'Перевірити LLDP-сусіда на `ALPHA-BL-106` `Eth1/47`',
          analysis:
            'Підтверджує коректну фізичну комутацію на `WAN-RTR-02` `Gi0/0/2`, звужуючи проблему до розбіжності тегів `3903` проти `3902`.'
        },
        {
          id: 'aci411-p3',
          label: 'Перевірити привʼязку `L3DOM-WAN-BGP` на `L3OUT-WAN-BGP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `L3DOM-WAN-BGP` успішно розгорнув `vlan-3903`; невірний саме номер VLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci411-h1',
          label: 'SVI L3Out на `ALPHA-BL-106` використовує `encap: vlan-3903`, тоді як `WAN-RTR-02` `Gi0/0/2.3902` тегує `dot1Q 3902`, спричиняючи `INCOMPLETE` ARP і стан BGP `Active`.',
          feedback:
            'Підтверджено: `l3extRsPathL3OutAtt` на `Node 116` має `vlan-3903` проти `3902` на `WAN-RTR-02`.'
        },
        {
          id: 'aci411-h2',
          label: 'У пулі `VP-L3OUT-STATIC` відсутній `vlan-3902`.',
          feedback:
            'Спростовано: `VP-L3OUT-STATIC` охоплює `vlan-3901..3910`.'
        },
        {
          id: 'aci411-h3',
          label: 'Контракт на `EXTEPG-CORP-WAN` блокує ICMP/BGP до `172.16.254.9`.',
          feedback:
            'Спростовано: BGP/ARP на транзитній підмережі L3Out не залежать від контрактів EPG, і сам ARP перебуває в `INCOMPLETE`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci411-a1',
            label: 'Змінити `encap` у `l3extRsPathL3OutAtt` (`ext-svi`) на `ALPHA-BL-106` `Eth1/47` із `vlan-3903` на `vlan-3902` (не змінюючи `ALPHA-BL-105` `vlan-3901`) та перевірити ARP і перехід BGP у `Established`.',
            feedback:
              'Затверджене детерміноване виправлення: вирівнює інкапсуляцію SVI на `ALPHA-BL-106` із `WAN-RTR-02` (`vlan-3902`), миттєво відновлюючи ARP та eBGP.'
          },
          {
            id: 'aci411-a2',
            label: 'Видалити `vlan-3903` із `VP-L3OUT-STATIC` без зміни `l3extRsPathL3OutAtt`.',
            feedback:
              'Помилково: викличе `F0467` на `Node 116` і не додасть `vlan-3902`.'
          },
          {
            id: 'aci411-a3',
            label: 'Перевести `ALPHA-BL-106` у режим `untagged` (`l3-port`) при тегованому `Gi0/0/2.3902`.',
            feedback:
              'Несумісно: `WAN-RTR-02` надсилає теговані кадри `3902`, які нетегований L3-порт відкине.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `vlan-3902` вільний на `ALPHA-BL-106` `Eth1/47` і входить до `VP-L3OUT-STATIC`.',
          'Перевірте `encapsulation dot1Q 3902` на `WAN-RTR-02` `Gi0/0/2.3902`.'
        ],
        riskWarning:
          'Зміна `encap` короткочасно перебудує SVI на `ALPHA-BL-106`; оскільки піринг на `106` зараз неактивний, робочий трафік через `ALPHA-BL-105` не постраждає.',
        preventionSummary:
          'Закріпіть таблицю VLAN L3Out (`Node 115 = vlan-3901`, `Node 116 = vlan-3902`) з перехресною перевіркою конфігів APIC та IOS-XE.'
      }
    },
    pl: {
      title: 'Peering SVI zapasowego Border Leaf ALPHA-BL-106 nie pinguje WAN-RTR-02 mimo podniesionego łącza i poprawnej puli VLAN',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas gdy `ALPHA-BL-105` (`Eth1/47`, `172.16.254.2/30`) utrzymuje sesję z `WAN-RTR-01`, zapasowy `ALPHA-BL-106` (`Eth1/47`, `172.16.254.10/30`) nie pinguje sąsiada `172.16.254.9` na `WAN-RTR-02`, a BGP pozostaje w stanie `Active`, mimo że `Eth1/47` jest `up/up` i `VP-L3OUT-STATIC` zawiera `vlan-3901..3910`.',
        reportedTopology:
          '`ALPHA-BL-106` (`Node 116`, `Eth1/47`, `L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (`Gi0/0/2.3902`, `172.16.254.9/30`, `802.1Q tag 3902`).',
        initialConstraints:
          'Nie zakłócaj pracy `ALPHA-BL-105` (`Eth1/47`, `vlan-3901`) przenoszącego produkcyjny ruch WAN.'
      },
      stage2Probes: [
        {
          id: 'aci411-p1',
          label: 'Sprawdź `encap` w `l3extRsPathL3OutAtt` na `ALPHA-BL-106`, `show vlan extended` oraz tablicę ARP',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `WAN-RTR-02` taguje `Gi0/0/2.3902` jako `dot1Q 3902`, lecz `ALPHA-BL-106` w `l3extRsPathL3OutAtt` ma `encap: vlan-3903`! Oba VLAN-y są w `VP-L3OUT-STATIC`, więc APIC nie zgłosił błędu, a ARP pozostaje `INCOMPLETE`.'
        },
        {
          id: 'aci411-p2',
          label: 'Sprawdź sąsiada LLDP na `ALPHA-BL-106` `Eth1/47`',
          analysis:
            'Potwierdza poprawne okablowanie do `WAN-RTR-02` `Gi0/0/2`, zawężając problem do niezgodności tagów `3903` vs `3902`.'
        },
        {
          id: 'aci411-p3',
          label: 'Sprawdź powiązanie `L3DOM-WAN-BGP` w `L3OUT-WAN-BGP`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `L3DOM-WAN-BGP` wdrożył `vlan-3903`; błędny jest sam numer VLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci411-h1',
          label: 'SVI L3Out na `ALPHA-BL-106` używa `encap: vlan-3903`, podczas gdy `WAN-RTR-02` `Gi0/0/2.3902` używa `dot1Q 3902`, co skutkuje `INCOMPLETE` ARP i BGP w stanie `Active`.',
          feedback:
            'Potwierdzone: `l3extRsPathL3OutAtt` na `Node 116` ma `vlan-3903` wobec `3902` na `WAN-RTR-02`.'
        },
        {
          id: 'aci411-h2',
          label: 'W puli `VP-L3OUT-STATIC` brakuje `vlan-3902`.',
          feedback:
            'Obalone: `VP-L3OUT-STATIC` obejmuje zakres `vlan-3901..3910`.'
        },
        {
          id: 'aci411-h3',
          label: 'Kontrakt na `EXTEPG-CORP-WAN` blokuje ICMP/BGP do `172.16.254.9`.',
          feedback:
            'Obalone: BGP/ARP w sieci tranzytowej L3Out nie wymagają kontraktów EPG, a sam ARP jest `INCOMPLETE`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci411-a1',
            label: 'Zmień `encap` w `l3extRsPathL3OutAtt` (`ext-svi`) na `ALPHA-BL-106` `Eth1/47` z `vlan-3903` na `vlan-3902` (nie ruszając `ALPHA-BL-105` `vlan-3901`), po czym zweryfikuj ARP i `Established` BGP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uzgadnia enkapsulację SVI na `ALPHA-BL-106` z `WAN-RTR-02` (`vlan-3902`), przywracając ARP i eBGP.'
          },
          {
            id: 'aci411-a2',
            label: 'Usuń `vlan-3903` z `VP-L3OUT-STATIC` bez zmiany `l3extRsPathL3OutAtt`.',
            feedback:
              'Błędne: wywoła `F0467` na `Node 116` i nie ustawi `vlan-3902`.'
          },
          {
            id: 'aci411-a3',
            label: 'Przestaw `ALPHA-BL-106` na tryb `untagged` (`l3-port`) przy tagowanym `Gi0/0/2.3902`.',
            feedback:
              'Niezgodne: `WAN-RTR-02` wysyła ramki tagowane `3902`, które nietagowany port L3 odrzuci.'
          }
        ],
        preconditions: [
          'Potwierdź, że `vlan-3902` jest wolny na `ALPHA-BL-106` `Eth1/47` i znajduje się w `VP-L3OUT-STATIC`.',
          'Zweryfikuj `encapsulation dot1Q 3902` na `WAN-RTR-02` `Gi0/0/2.3902`.'
        ],
        riskWarning:
          'Zmiana `encap` chwilowo przebuduje SVI na `ALPHA-BL-106`; ponieważ sesja na `106` jest nieaktywna, ruch produkcyjny na `ALPHA-BL-105` pozostanie nienaruszony.',
        preventionSummary:
          'Utrzymuj jednoznaczną tabelę przydziału VLAN L3Out (`Node 115 = vlan-3901`, `Node 116 = vlan-3902`) walidowaną między konfiguracją APIC i IOS-XE.'
      }
    }
  });

  // 412. L3Out: Two-L3Out accidental transit loop risk
  addSim({
    id: 'aci-sim-412',
    en: {
      title: 'WAN Core Links Saturate With Asymmetric Transit Routing Across DC-ALPHA Border Leaves After Second L3Out Launch',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Shortly after launching a second L3Out (`L3OUT-PARTNER-OSPF` on `ALPHA-BL-106`) inside `VRF-PROD` to connect a partner MPLS router (`172.30.0.0/16`), corporate WAN routes (`172.16.0.0/12`) learned on `L3OUT-WAN-BGP` begin leaking into `L3OUT-PARTNER-OSPF`, causing the partner router to hairpin `172.16.0.0/12` traffic through the ACI fabric (`VRF-PROD`) instead of its direct WAN core!',
        reportedTopology:
          '`WAN-RTR-01` (`172.16.0.0/12`) <-> `L3OUT-WAN-BGP` (`VRF-PROD`) <-> `L3OUT-PARTNER-OSPF` (`VRF-PROD`) <-> `PARTNER-RTR-01`.',
        initialConstraints:
          'Do not shut down `L3OUT-PARTNER-OSPF` permanently; keep `10.101.1.0/24` and `10.104.1.0/24` reachable from `PARTNER-RTR-01` while stopping transit redistribution.'
      },
      stage2Probes: [
        {
          id: 'aci412-p1',
          label: 'Inspect `l3extSubnet` (`export-rtctrl`) and `default-export` `rtctrlProfile` on `L3OUT-PARTNER-OSPF` and `show ip ospf database external` on `ALPHA-BL-106`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c l3extOut -f \'l3ext.Out.name=="L3OUT-PARTNER-OSPF"\' | grep enforceRtctrl\nAPIC-ALPHA-01# moquery -c l3extSubnet -f \'l3ext.Subnet.dn*"L3OUT-PARTNER-OSPF"\' | egrep "ip|scope|aggregate"\nALPHA-BL-106# show ip ospf database external vrf TEN-PRODUCTION:VRF-PROD | head -n 12',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'l3extOut (L3OUT-PARTNER-OSPF): enforceRtctrl: import   [export route-control OFF or 0.0.0.0/0 export-rtctrl!]\n' +
            'l3extSubnet (EXTEPG-PARTNER): ip: 0.0.0.0/0   scope: import-security,export-rtctrl   aggregate: export-rtctrl\n' +
            'ALPHA-BL-106# show ip ospf database external vrf TEN-PRODUCTION:VRF-PROD | head -n 8\n' +
            '  172.16.50.0/24   Adv Router: 10.0.16.70 (ALPHA-BL-106)   Tag: 4294967295  [Transit leaked from BGP!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `L3OUT-PARTNER-OSPF` has `0.0.0.0/0` configured with `scope: export-rtctrl` + `aggregate: export-rtctrl` (and/or `enforceRtctrl` missing `export`), which redistributes *all* `VRF-PROD` routes—including external BGP routes `172.16.0.0/12` learned from `L3OUT-WAN-BGP`—into `L3OUT-PARTNER-OSPF`! This turns the ACI leaf fabric into an unintended transit router between two external L3Outs (and risks BGP/OSPF routing loops).'
        },
        {
          id: 'aci412-p2',
          label: 'Verify `BD-WEB-101` and `BD-ERP-104` `fvRsBDToOut` associations',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"TEN-PRODUCTION"\' | egrep "dn|tnL3extOutName"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BD-WEB-101 -> L3OUT-WAN-BGP, L3OUT-PARTNER-OSPF\n' +
            'BD-ERP-104 -> L3OUT-WAN-BGP, L3OUT-PARTNER-OSPF',
          analysis:
            'Confirms internal BD subnets already associate cleanly with `L3OUT-PARTNER-OSPF`; `0.0.0.0/0 export-rtctrl` is what leaked `172.16.0.0/12`.'
        },
        {
          id: 'aci412-p3',
          label: 'Check `EXTEPG-CORP-WAN` contracts to `EXTEPG-PARTNER`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-BL-106# show zoning-rule scope 2818049 | grep -E "32770.*32780"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! No direct contract between EXTEPG-CORP-WAN and EXTEPG-PARTNER (traffic drops/loops asymmetrically)',
          analysis:
            'Low-signal detour (+5 min MTTR): `172.16.0.0/12` should never have been exported out `L3OUT-PARTNER-OSPF` at all.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci412-h1',
          label: '`L3OUT-PARTNER-OSPF` includes `0.0.0.0/0` with `export-rtctrl` + `aggregate: export-rtctrl`, exporting `L3OUT-WAN-BGP` corporate routes (`172.16.0.0/12`) into `L3OUT-PARTNER-OSPF` and turning ACI `VRF-PROD` into an accidental L3Out-to-L3Out transit.',
          isCorrect: true,
          feedback:
            'Confirmed: `L3OUT-PARTNER-OSPF` Type-5 OSPF LSAs originate `172.16.50.0/24` learned from `L3OUT-WAN-BGP` due to `0.0.0.0/0 export-rtctrl` + `aggregate: export-rtctrl`.'
        },
        {
          id: 'aci412-h2',
          label: '`BD-WEB-101` `fvRsBDToOut` causes BGP routes to redistribute into OSPF automatically.',
          isCorrect: false,
          feedback:
            'Disproved: `fvRsBDToOut` only exports that Bridge Domain\'s own local `public` subnet (`10.101.1.0/24`), never external BGP prefixes.'
        },
        {
          id: 'aci412-h3',
          label: 'OSPF `Area 0` backbone mismatch caused the transit leak.',
          isCorrect: false,
          feedback:
            'Disproved: Type-5 external redistribution happens because `0.0.0.0/0` `export-rtctrl` matched `172.16.0.0/12`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci412-a1',
            label: 'Remove `export-rtctrl` / `aggregate: export-rtctrl` from `0.0.0.0/0` on `EXTEPG-PARTNER`, enable `Export Route Control Enforcement` (`enforceRtctrl: export`) on both `L3OUT-PARTNER-OSPF` and `L3OUT-WAN-BGP`, and configure an explicit `default-export` Route Control Profile permitting ONLY internal ACI subnets (`10.101.1.0/24`, `10.104.1.0/24`) so ACI never redistributes external L3Out routes across L3Outs.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: stops L3Out-to-L3Out transit redistribution immediately while keeping `10.101.1.0/24` and `10.104.1.0/24` advertised to `PARTNER-RTR-01` via `fvRsBDToOut` + `default-export`.'
          },
          {
            id: 'aci412-a2',
            label: 'Add an `any` contract directly between `EXTEPG-CORP-WAN` and `EXTEPG-PARTNER` so transit flows succeed.',
            isSafe: false,
            feedback:
              'Dangerous anti-pattern: turns the data center ACI fabric into an unapproved WAN transit core and risks persistent asymmetric routing/loops.'
          },
          {
            id: 'aci412-a3',
            label: 'Remove `fvRsBDToOut` from `BD-WEB-101` and `BD-ERP-104`.',
            isSafe: false,
            feedback:
              'Breaks connectivity: withdraws `10.101.1.0/24` and `10.104.1.0/24` from both `WAN-RTR-01` and `PARTNER-RTR-01` while `0.0.0.0/0 export-rtctrl` keeps leaking `172.16.0.0/12`!'
          }
        ],
        preconditions: [
          'Verify whether `PARTNER-RTR-01` requires only `10.101.1.0/24` and `10.104.1.0/24` from `DC-ALPHA` (and has its own separate path to corporate `172.16.0.0/12`).',
          'Check `L3OUT-WAN-BGP` as well to ensure it does not carry `0.0.0.0/0 export-rtctrl` leaking `172.30.0.0/16` back to `WAN-RTR-01`.'
        ],
        riskWarning:
          'Enabling `enforceRtctrl: export` without a `default-export` profile matching `10.101.1.0/24` & `10.104.1.0/24` immediately withdraws all outbound prefixes; create `default-export` before or atomically with removing `0.0.0.0/0 export-rtctrl`.',
        fixCommands:
          '! 1) Remove export-rtctrl from 0.0.0.0/0 on EXTEPG-PARTNER (keep import-security only):\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/out-L3OUT-PARTNER-OSPF/instP-EXTEPG-PARTNER/extsubnet-[0.0.0.0/0].json" \\\n' +
          '  -d \'{"l3extSubnet":{"attributes":{"scope":"import-security","aggregate":""}}}\'\n' +
          '! 2) Enforce Export Route Control on L3OUT-PARTNER-OSPF with explicit default-export matching ONLY 10.101.1.0/24 & 10.104.1.0/24',
        rollbackCommands:
          '! If PARTNER-RTR-01 unexpectedly lacks direct 172.16.0.0/12 reachability, authorize explicit transit contract + narrow prefix rather than 0.0.0.0/0 aggregate',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-106# show ip ospf database external vrf TEN-PRODUCTION:VRF-PROD\n' +
          '  10.101.1.0/24   Adv Router: 10.0.16.70\n' +
          '  10.104.1.0/24   Adv Router: 10.0.16.70\n' +
          '! 172.16.0.0/12 external LSAs purged; zero L3Out-to-L3Out transit leak',
        preventionSummary:
          'Never configure `0.0.0.0/0` with `export-rtctrl` + `aggregate` on any L3Out; always restrict outbound advertisements strictly to local ACI BD prefixes via `default-export` profiles.'
      }
    },
    uk: {
      title: 'Асиметричний транзит перевантажує лінки WAN після запуску другого L3Out на Border Leaf DC-ALPHA',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Невдовзі після запуску другого L3Out (`L3OUT-PARTNER-OSPF` на `ALPHA-BL-106`) у `VRF-PROD` для партнера (`172.30.0.0/16`), корпоративні маршрути WAN (`172.16.0.0/12`) із `L3OUT-WAN-BGP` почали потрапляти в `L3OUT-PARTNER-OSPF`, змушуючи партнерський роутер гнати транзитний трафік через фабрику ACI (`VRF-PROD`).',
        reportedTopology:
          '`WAN-RTR-01` (`172.16.0.0/12`) <-> `L3OUT-WAN-BGP` (`VRF-PROD`) <-> `L3OUT-PARTNER-OSPF` (`VRF-PROD`) <-> `PARTNER-RTR-01`.',
        initialConstraints:
          'Не вимикайте `L3OUT-PARTNER-OSPF` назавжди; збережіть доступність `10.101.1.0/24` та `10.104.1.0/24` для `PARTNER-RTR-01`, зупинивши транзитну редистрибуцію.'
      },
      stage2Probes: [
        {
          id: 'aci412-p1',
          label: 'Перевірити `l3extSubnet` (`export-rtctrl`) на `L3OUT-PARTNER-OSPF` та базу `show ip ospf database external` на `ALPHA-BL-106`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `L3OUT-PARTNER-OSPF` на `0.0.0.0/0` увімкнено `export-rtctrl` + `aggregate: export-rtctrl`, що редистрибує ВСІ маршрути `VRF-PROD` (разом із зовнішніми BGP `172.16.0.0/12`) в OSPF, перетворюючи ACI на транзитний маршрутизатор!'
        },
        {
          id: 'aci412-p2',
          label: 'Перевірити привʼязки `fvRsBDToOut` на `BD-WEB-101` та `BD-ERP-104`',
          analysis:
            'Підтверджує, що внутрішні BD привʼязані до `L3OUT-PARTNER-OSPF`; саме `0.0.0.0/0 export-rtctrl` випустив `172.16.0.0/12`.'
        },
        {
          id: 'aci412-p3',
          label: 'Перевірити контракти між `EXTEPG-CORP-WAN` та `EXTEPG-PARTNER`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `172.16.0.0/12` взагалі не повинен експортуватися в `L3OUT-PARTNER-OSPF`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci412-h1',
          label: '`L3OUT-PARTNER-OSPF` містить `0.0.0.0/0` з `export-rtctrl` + `aggregate: export-rtctrl`, що експортує маршрути `L3OUT-WAN-BGP` (`172.16.0.0/12`) в `L3OUT-PARTNER-OSPF` і створює випадковий транзит між L3Out.',
          feedback:
            'Підтверджено: Type-5 OSPF LSA на `ALPHA-BL-106` містять `172.16.50.0/24` із `L3OUT-WAN-BGP`.'
        },
        {
          id: 'aci412-h2',
          label: 'Асоціація `fvRsBDToOut` на `BD-WEB-101` автоматично передає BGP-маршрути в OSPF.',
          feedback:
            'Спростовано: `fvRsBDToOut` експортує лише локальну `public`-підмережу самого BD.'
        },
        {
          id: 'aci412-h3',
          label: 'Розбіжність OSPF Area 0 спричинила витік маршрутів.',
          feedback:
            'Спростовано: зовнішні LSA Type-5 зʼявилися через `0.0.0.0/0 export-rtctrl`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci412-a1',
            label: 'Прибрати `export-rtctrl` / `aggregate` із `0.0.0.0/0` на `EXTEPG-PARTNER`, увімкнути `enforceRtctrl: export` на обох L3Out та налаштувати явний `default-export` профіль виключно для внутрішніх підмереж ACI (`10.101.1.0/24`, `10.104.1.0/24`).',
            feedback:
              'Затверджене детерміноване виправлення: миттєво припиняє транзитну редистрибуцію між L3Out, зберігаючи анонси `10.101.1.0/24` і `10.104.1.0/24` для партнера.'
          },
          {
            id: 'aci412-a2',
            label: 'Додати контракт `any` між `EXTEPG-CORP-WAN` та `EXTEPG-PARTNER`, щоб транзитний трафік проходив.',
            feedback:
              'Небезпечний антипатерн: перетворює фабрику ЦОД на несанкціоноване транзитне ядро з ризиком асиметричних петель.'
          },
          {
            id: 'aci412-a3',
            label: 'Видалити `fvRsBDToOut` із `BD-WEB-101` і `BD-ERP-104`.',
            feedback:
              'Ламає звʼязність: відкличе `10.101.1.0/24` і `10.104.1.0/24`, а витік `172.16.0.0/12` триватиме.'
          }
        ],
        preconditions: [
          'Підтвердіть, що `PARTNER-RTR-01` має отримувати лише `10.101.1.0/24` і `10.104.1.0/24` від `DC-ALPHA`.',
          'Перевірте також `L3OUT-WAN-BGP`, щоб він не мав `0.0.0.0/0 export-rtctrl` і не віддавав `172.30.0.0/16` назад у WAN.'
        ],
        riskWarning:
          'Увімкнення `enforceRtctrl: export` без профілю `default-export` відкличе всі вихідні маршрути; створюйте `default-export` одночасно зі зняттям `0.0.0.0/0 export-rtctrl`.',
        preventionSummary:
          'Ніколи не встановлюйте `0.0.0.0/0` із `export-rtctrl` + `aggregate` на L3Out — завжди явно обмежуйте експорт локальними підмережами ACI через `default-export`.'
      }
    },
    pl: {
      title: 'Asymetryczny tranzyt wysyca łącza WAN po uruchomieniu drugiego L3Out na Border Leaf DC-ALPHA',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Wkrótce po włączeniu drugiego L3Out (`L3OUT-PARTNER-OSPF` na `ALPHA-BL-106`) w `VRF-PROD` dla routera partnerskiego (`172.30.0.0/16`), trasy korporacyjne WAN (`172.16.0.0/12`) z `L3OUT-WAN-BGP` zaczęły wyciekać do `L3OUT-PARTNER-OSPF`, powodując ruch tranzytowy przez fabric ACI (`VRF-PROD`).',
        reportedTopology:
          '`WAN-RTR-01` (`172.16.0.0/12`) <-> `L3OUT-WAN-BGP` (`VRF-PROD`) <-> `L3OUT-PARTNER-OSPF` (`VRF-PROD`) <-> `PARTNER-RTR-01`.',
        initialConstraints:
          'Nie wyłączaj na stałe `L3OUT-PARTNER-OSPF`; zachowaj osiągalność `10.101.1.0/24` i `10.104.1.0/24` dla `PARTNER-RTR-01`, blokując redystrybucję tranzytową.'
      },
      stage2Probes: [
        {
          id: 'aci412-p1',
          label: 'Sprawdź `l3extSubnet` (`export-rtctrl`) w `L3OUT-PARTNER-OSPF` oraz `show ip ospf database external` na `ALPHA-BL-106`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `L3OUT-PARTNER-OSPF` dla `0.0.0.0/0` ustawiono `export-rtctrl` + `aggregate: export-rtctrl`, co redystrybuuje WSZYSTKIE trasy `VRF-PROD` (łącznie z BGP `172.16.0.0/12`) do OSPF, zamieniając ACI w router tranzytowy!'
        },
        {
          id: 'aci412-p2',
          label: 'Zweryfikuj powiązania `fvRsBDToOut` w `BD-WEB-101` i `BD-ERP-104`',
          analysis:
            'Potwierdza, że wewnętrzne BD są przypisane do `L3OUT-PARTNER-OSPF`; za wyciek `172.16.0.0/12` odpowiada `0.0.0.0/0 export-rtctrl`.'
        },
        {
          id: 'aci412-p3',
          label: 'Sprawdź kontrakty między `EXTEPG-CORP-WAN` a `EXTEPG-PARTNER`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): prefiks `172.16.0.0/12` w ogóle nie powinien być ogłaszany przez `L3OUT-PARTNER-OSPF`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci412-h1',
          label: '`L3OUT-PARTNER-OSPF` zawiera `0.0.0.0/0` z `export-rtctrl` + `aggregate: export-rtctrl`, eksportując trasy `L3OUT-WAN-BGP` (`172.16.0.0/12`) do `L3OUT-PARTNER-OSPF` i wywołując przypadkowy tranzyt między L3Out.',
          feedback:
            'Potwierdzone: w LSA Type-5 na `ALPHA-BL-106` widnieje `172.16.50.0/24` pochodzące z `L3OUT-WAN-BGP`.'
        },
        {
          id: 'aci412-h2',
          label: 'Powiązanie `fvRsBDToOut` na `BD-WEB-101` automatycznie redystrybuuje trasy BGP do OSPF.',
          feedback:
            'Obalone: `fvRsBDToOut` eksportuje wyłącznie lokalną podsieć `public` danego BD.'
        },
        {
          id: 'aci412-h3',
          label: 'Niezgodność obszaru OSPF `Area 0` wywołała wyciek tras.',
          feedback:
            'Obalone: zewnętrzne LSA Type-5 wynikają z `0.0.0.0/0 export-rtctrl`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci412-a1',
            label: 'Usuń `export-rtctrl` / `aggregate` z `0.0.0.0/0` na `EXTEPG-PARTNER`, włącz `enforceRtctrl: export` na obu L3Out i utwórz jawny profil `default-export` przepuszczający WYŁĄCZNIE lokalne podsieci ACI (`10.101.1.0/24`, `10.104.1.0/24`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: natychmiast zatrzymuje redystrybucję tranzytową między L3Out, utrzymując ogłoszenia `10.101.1.0/24` i `10.104.1.0/24` dla partnera.'
          },
          {
            id: 'aci412-a2',
            label: 'Dodaj kontrakt `any` między `EXTEPG-CORP-WAN` a `EXTEPG-PARTNER`, aby ruch tranzytowy działał.',
            feedback:
              'Niebezpieczny antywzorzec: zamienia fabric DC w niezatwierdzony rdzeń tranzytowy i grozi pętlami.'
          },
          {
            id: 'aci412-a3',
            label: 'Usuń `fvRsBDToOut` z `BD-WEB-101` i `BD-ERP-104`.',
            feedback:
              'Zrywa łączność: wycofuje `10.101.1.0/24` i `10.104.1.0/24`, pozostawiając wyciek `172.16.0.0/12`.'
          }
        ],
        preconditions: [
          'Potwierdź, że `PARTNER-RTR-01` powinien otrzymywać tylko `10.101.1.0/24` i `10.104.1.0/24` z `DC-ALPHA`.',
          'Zweryfikuj również `L3OUT-WAN-BGP`, aby wykluczyć `0.0.0.0/0 export-rtctrl` ogłaszające `172.30.0.0/16` do WAN.'
        ],
        riskWarning:
          'Włączenie `enforceRtctrl: export` bez profilu `default-export` wycofa wszystkie trasy wychodzące; wdróż `default-export` przed lub równocześnie z usunięciem `0.0.0.0/0 export-rtctrl`.',
        preventionSummary:
          'Nigdy nie konfiguruj `0.0.0.0/0` z `export-rtctrl` + `aggregate` na L3Out — zawsze ograniczaj eksport wyłącznie do lokalnych podsieci ACI przez `default-export`.'
      }
    }
  });

  // 413. L3Out: Asymmetric firewall return path dropping external traffic
  addSim({
    id: 'aci-sim-413',
    en: {
      title: 'External Corporate Clients Fail TCP Handshake to EPG-ERP-MFG After Dual-Border Routing Activation',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'External connections (`172.16.40.0/24` -> `10.104.1.30`, `TCP/443`) enter `DC-ALPHA` through `FW-ALPHA-HA` (inline north-south firewall attached to `ALPHA-BL-105`), reach `EPG-ERP-MFG`, and `10.104.1.30` sends `SYN-ACK`, yet `FW-ALPHA-HA` logs zero return `SYN-ACK` packets and clients time out after `ALPHA-BL-106` direct `L3OUT-WAN-BGP` peered with `WAN-RTR-02`.',
        reportedTopology:
          '`WAN-RTR-01` -> `FW-ALPHA-HA` (stateful inline) -> `ALPHA-BL-105` (`L3OUT-FW-IN`) -> `VRF-PROD` -> `EPG-ERP-MFG`; `ALPHA-BL-106` (`L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (direct, bypassing `FW-ALPHA-HA`).',
        initialConstraints:
          'Do not put `FW-ALPHA-HA` into stateless bypass mode or disable TCP state tracking on the firewall.'
      },
      stage2Probes: [
        {
          id: 'aci413-p1',
          label: 'Inspect `show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.40.0/24` on `ALPHA-LEAF-101`, `ALPHA-BL-105`, and `ALPHA-BL-106` + `FW-ALPHA-HA` session logs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.40.0/24\nFW-ALPHA-HA# show session filter destination 10.104.1.30',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show ip route vrf TEN-PRODUCTION:VRF-PROD 172.16.40.0/24\n' +
            '172.16.40.0/24, ubest/mbest: 1/0, via 10.0.16.70 (ALPHA-BL-106, L3OUT-WAN-BGP)  [Direct bypasses FW!]\n' +
            '  (L3OUT-FW-IN on ALPHA-BL-105 only receives 0.0.0.0/0 summary from FW-ALPHA-HA!)\n' +
            'FW-ALPHA-HA# show session filter destination 10.104.1.30\n' +
            'State: INIT (SYN seen from 172.16.40.12 -> 10.104.1.30; 0 SYN-ACK return packets seen)',
          analysis:
            'High-signal isolation (+2 min MTTR): inbound `SYN` arrives via `FW-ALPHA-HA` -> `ALPHA-BL-105` (`L3OUT-FW-IN`), which only advertises a `0.0.0.0/0` default route into `VRF-PROD`. Meanwhile `ALPHA-BL-106` (`L3OUT-WAN-BGP`) receives the more-specific `172.16.40.0/24` prefix directly from `WAN-RTR-02`! Longest Prefix Match sends `SYN-ACK` back via `ALPHA-BL-106` bypassing `FW-ALPHA-HA`, causing stateful firewall asymmetry and client drops (`SYN-ACK` rejected or never matched by FW).'
        },
        {
          id: 'aci413-p2',
          label: 'Verify `BD-ERP-104` `fvRsBDToOut` and `EXTEPG` contracts on `L3OUT-FW-IN`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-ERP-104"\'',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'BD-ERP-104 -> L3OUT-FW-IN, L3OUT-WAN-BGP',
          analysis:
            'Shows `BD-ERP-104` was linked to BOTH the firewall L3Out and the direct WAN bypass L3Out.'
        },
        {
          id: 'aci413-p3',
          label: 'Check `EPG-ERP-MFG` endpoint `10.104.1.30` on `ALPHA-LEAF-101`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.104.1.30',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.104.1.30   0050.5688.1030   L   Po12   vlan-104',
          analysis:
            'Low-signal detour (+5 min MTTR): `10.104.1.30` is healthy locally and already emits `SYN-ACK`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci413-h1',
          label: 'Inbound `SYN` enters `VRF-PROD` via `FW-ALPHA-HA` (`L3OUT-FW-IN`, `0.0.0.0/0`), while `ALPHA-BL-106` (`L3OUT-WAN-BGP`) installs a more-specific `172.16.40.0/24` directly to `WAN-RTR-02`, forcing return `SYN-ACK` to bypass `FW-ALPHA-HA` asymmetrically.',
          isCorrect: true,
          feedback:
            'Confirmed: `VRF-PROD` uses `/24` via `ALPHA-BL-106` (`L3OUT-WAN-BGP`) for return traffic while `FW-ALPHA-HA` sits in `State: INIT` waiting for `SYN-ACK`.'
        },
        {
          id: 'aci413-h2',
          label: '`FW-ALPHA-HA` blocks inbound `TCP/443` `SYN` packets before reaching `ALPHA-BL-105`.',
          isCorrect: false,
          feedback:
            'Disproved: `FW-ALPHA-HA` session table shows `SYN` passed through and waits in `INIT` for return `SYN-ACK`.'
        },
        {
          id: 'aci413-h3',
          label: 'ACI leaf contract `CON-WAN-TO-ERP` lacks `revFltPorts: yes`.',
          isCorrect: false,
          feedback:
            'Disproved: the return packet exits `VRF-PROD` via `ALPHA-BL-106` instead of `ALPHA-BL-105`, bypassing `FW-ALPHA-HA` rather than failing leaf TCAM.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci413-a1',
            label: 'Enforce symmetric north-south firewall routing: remove `BD-ERP-104` from direct `L3OUT-WAN-BGP` (or separate outside/inside VRFs `VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`, and ensure `L3OUT-FW-IN` receives the same/higher preference or only `L3OUT-FW-IN` advertises `10.104.1.0/24` and receives `172.16.40.0/24`), so both `SYN` and `SYN-ACK` traverse `FW-ALPHA-HA`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores symmetric forward and return forwarding through `FW-ALPHA-HA` so stateful firewall inspection completes TCP handshakes cleanly.'
          },
          {
            id: 'aci413-a2',
            label: 'Disable TCP sequence/asymmetric state checks (`tcp-state-bypass`) on `FW-ALPHA-HA`.',
            isSafe: false,
            feedback:
              'Violates constraint and security: turns the perimeter stateful NGFW into a blind stateless router.'
          },
          {
            id: 'aci413-a3',
            label: 'Enable `Unenforced` mode on `VRF-PROD` and shut down `ALPHA-BL-105`.',
            isSafe: false,
            feedback:
              'Disruptive and insecure: disconnects `L3OUT-FW-IN` and strips VRF policy enforcement.'
          }
        ],
        preconditions: [
          'Verify whether `172.16.40.0/24` should be filtered by `FW-ALPHA-HA` for ALL `VRF-PROD` tiers (`L3OUT-FW-IN` sole WAN ingress/egress, or `VRF-TRANSIT` -> `FW-ALPHA-HA` -> `VRF-PROD` sandboxing).',
          'Confirm `L3OUT-FW-IN` has sufficient capacity and `FW-ALPHA-HA` receives the `10.104.1.0/24` route before withdrawing it from `L3OUT-WAN-BGP`.'
        ],
        riskWarning:
          'Removing `BD-ERP-104` from `L3OUT-WAN-BGP` immediately shifts `10.104.1.0/24` return routing onto `L3OUT-FW-IN`; ensure `WAN-RTR-01/02` already prefer `FW-ALPHA-HA` for `10.104.1.0/24` first.',
        fixCommands:
          '! Enforce symmetric firewall path for BD-ERP-104 via L3OUT-FW-IN (remove direct WAN bypass association):\n' +
          'icurl -s -X DELETE http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/rsBDToOut-L3OUT-WAN-BGP.json\n' +
          '! (Long-term architecture: isolate WAN L3Out in separate untrusted VRF routed strictly through FW-ALPHA-HA into VRF-PROD)',
        rollbackCommands:
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/BD-BD-ERP-104.json \\\n' +
          '  -d \'{"fvRsBDToOut":{"attributes":{"tnL3extOutName":"L3OUT-WAN-BGP"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'FW-ALPHA-HA# show session filter destination 10.104.1.30\n' +
          'State: ACTIVE (Established)  Packets In: 248  Packets Out: 241\n' +
          '! Bidirectional TCP/443 flows complete cleanly through FW-ALPHA-HA',
        preventionSummary:
          'Place perimeter WAN L3Outs in a dedicated `VRF-PERIMETER` separated from `VRF-PROD` by `FW-ALPHA-HA` (or Service Graph PBR) so `VRF-PROD` can never bypass the firewall via LPM.'
      }
    },
    uk: {
      title: 'Зовнішні клієнти не завершують TCP-рукостискання до EPG-ERP-MFG після запуску другого Border Leaf',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Зовнішні зʼєднання (`172.16.40.0/24` -> `10.104.1.30`, `TCP/443`) заходять у `DC-ALPHA` через міжмережевий екран `FW-ALPHA-HA` (на `ALPHA-BL-105`), доходять до `EPG-ERP-MFG`, і сервер надсилає `SYN-ACK`, проте `FW-ALPHA-HA` не бачить зворотних `SYN-ACK` після того, як `ALPHA-BL-106` підняв прямий `L3OUT-WAN-BGP` до `WAN-RTR-02`.',
        reportedTopology:
          '`WAN-RTR-01` -> `FW-ALPHA-HA` (stateful) -> `ALPHA-BL-105` (`L3OUT-FW-IN`) -> `VRF-PROD` -> `EPG-ERP-MFG`; `ALPHA-BL-106` (`L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (напряму в обхід `FW-ALPHA-HA`).',
        initialConstraints:
          'Не переводьте `FW-ALPHA-HA` у режим stateless bypass і не вимикайте перевірку стану TCP на фаєрволі.'
      },
      stage2Probes: [
        {
          id: 'aci413-p1',
          label: 'Перевірити `show ip route 172.16.40.0/24` у `VRF-PROD` на `ALPHA-LEAF-101` і таблицю сесій на `FW-ALPHA-HA`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): вхідний `SYN` іде через `FW-ALPHA-HA` -> `ALPHA-BL-105` (який дає лише `0.0.0.0/0`), тоді як `ALPHA-BL-106` отримує вужчий маршрут `172.16.40.0/24` напряму від `WAN-RTR-02`! За LPM зворотний `SYN-ACK` виходить через `ALPHA-BL-106` в обхід `FW-ALPHA-HA`.'
        },
        {
          id: 'aci413-p2',
          label: 'Перевірити привʼязки `fvRsBDToOut` на `BD-ERP-104`',
          analysis:
            'Показує, що `BD-ERP-104` підвʼязаний одночасно до обох L3Out — і до фаєрвола, і до прямого обходу WAN.'
        },
        {
          id: 'aci413-p3',
          label: 'Перевірити endpoint `10.104.1.30` на `ALPHA-LEAF-101`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `10.104.1.30` справний локально й уже генерує `SYN-ACK`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci413-h1',
          label: 'Вхідний `SYN` потрапляє у `VRF-PROD` через `FW-ALPHA-HA` (`L3OUT-FW-IN`, `0.0.0.0/0`), але `ALPHA-BL-106` (`L3OUT-WAN-BGP`) встановлює точніший маршрут `172.16.40.0/24` до `WAN-RTR-02`, відправляючи `SYN-ACK` асиметрично в обхід `FW-ALPHA-HA`.',
          feedback:
            'Підтверджено: `VRF-PROD` спрямовує зворотний трафік до `/24` через `ALPHA-BL-106`, тоді як `FW-ALPHA-HA` зависає в `State: INIT`.'
        },
        {
          id: 'aci413-h2',
          label: '`FW-ALPHA-HA` блокує вхідний `TCP/443` `SYN` ще до `ALPHA-BL-105`.',
          feedback:
            'Спростовано: таблиця сесій `FW-ALPHA-HA` фіксує проходження `SYN` і очікування зворотного `SYN-ACK`.'
        },
        {
          id: 'aci413-h3',
          label: 'У контракті `CON-WAN-TO-ERP` вимкнено `revFltPorts: yes`.',
          feedback:
            'Спростовано: зворотний пакет виходить із `VRF-PROD` через `ALPHA-BL-106`, а не губиться в TCAM.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci413-a1',
            label: 'Забезпечити симетричну маршрутизацію через фаєрвол: відвʼязати `BD-ERP-104` від прямого `L3OUT-WAN-BGP` (ізолювавши зовнішній L3Out в окремому периметровому VRF за `FW-ALPHA-HA`), щоб і `SYN`, і `SYN-ACK` проходили через `FW-ALPHA-HA`.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює симетрію прямого і зворотного шляхів через `FW-ALPHA-HA`.'
          },
          {
            id: 'aci413-a2',
            label: 'Вимкнути перевірку стану TCP (`tcp-state-bypass`) на `FW-ALPHA-HA`.',
            feedback:
              'Порушує обмеження та безпеку: перетворює stateful NGFW на сліпий маршрутизатор.'
          },
          {
            id: 'aci413-a3',
            label: 'Перевести `VRF-PROD` у `Unenforced` і вимкнути `ALPHA-BL-105`.',
            feedback:
              'Руйнівне й небезпечне рішення: розриває `L3OUT-FW-IN` і прибирає сегментацію VRF.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `L3OUT-FW-IN` єдиний анонсує `10.104.1.0/24` до `WAN-RTR-01/02` через `FW-ALPHA-HA`.',
          'Перевірте пропускну здатність `FW-ALPHA-HA` до відкликання `10.104.1.0/24` з `L3OUT-WAN-BGP`.'
        ],
        riskWarning:
          'Відвʼязання `BD-ERP-104` від `L3OUT-WAN-BGP` негайно переведе зворотний трафік на `L3OUT-FW-IN`; переконайтеся, що WAN уже маршрутизує `10.104.1.0/24` через `FW-ALPHA-HA`.',
        preventionSummary:
          'Розміщуйте периметрові WAN L3Out в окремому `VRF-PERIMETER`, відокремленому від `VRF-PROD` через `FW-ALPHA-HA`, щоб виключити обхід фаєрвола за LPM.'
      }
    },
    pl: {
      title: 'Zewnętrzni klienci nie kończą uzgadniania TCP do EPG-ERP-MFG po uruchomieniu drugiego Border Leaf',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Połączenia zewnętrzne (`172.16.40.0/24` -> `10.104.1.30`, `TCP/443`) wchodzą do `DC-ALPHA` przez zaporę `FW-ALPHA-HA` (na `ALPHA-BL-105`), docierają do `EPG-ERP-MFG`, a serwer wysyła `SYN-ACK`, jednak `FW-ALPHA-HA` nie widzi powrotnych pakietów `SYN-ACK`, odkąd `ALPHA-BL-106` nawiązał bezpośrednią sesję `L3OUT-WAN-BGP` z `WAN-RTR-02`.',
        reportedTopology:
          '`WAN-RTR-01` -> `FW-ALPHA-HA` (stateful) -> `ALPHA-BL-105` (`L3OUT-FW-IN`) -> `VRF-PROD` -> `EPG-ERP-MFG`; `ALPHA-BL-106` (`L3OUT-WAN-BGP`) <-> `WAN-RTR-02` (bezpośrednio z pominięciem `FW-ALPHA-HA`).',
        initialConstraints:
          'Nie przełączaj `FW-ALPHA-HA` w tryb bezstanowego bypassu i nie wyłączaj śledzenia stanu TCP na zaporze.'
      },
      stage2Probes: [
        {
          id: 'aci413-p1',
          label: 'Sprawdź `show ip route 172.16.40.0/24` w `VRF-PROD` na `ALPHA-LEAF-101` oraz tabelę sesji na `FW-ALPHA-HA`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): ruch przychodzący `SYN` wchodzi przez `FW-ALPHA-HA` -> `ALPHA-BL-105` (który ogłasza tylko `0.0.0.0/0`), podczas gdy `ALPHA-BL-106` odbiera dokładniejszy prefiks `172.16.40.0/24` bezpośrednio z `WAN-RTR-02`! LPM wysyła `SYN-ACK` przez `ALPHA-BL-106` z pominięciem `FW-ALPHA-HA`.'
        },
        {
          id: 'aci413-p2',
          label: 'Sprawdź powiązania `fvRsBDToOut` w `BD-ERP-104`',
          analysis:
            'Pokazuje, że `BD-ERP-104` jest przypięta zarówno do L3Out zapory, jak i bezpośredniego obejścia WAN.'
        },
        {
          id: 'aci413-p3',
          label: 'Zweryfikuj endpoint `10.104.1.30` na `ALPHA-LEAF-101`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `10.104.1.30` działa lokalnie i wysyła `SYN-ACK`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci413-h1',
          label: 'Przychodzący `SYN` wchodzi do `VRF-PROD` przez `FW-ALPHA-HA` (`L3OUT-FW-IN`, `0.0.0.0/0`), natomiast `ALPHA-BL-106` (`L3OUT-WAN-BGP`) instaluje dokładniejszy `172.16.40.0/24` bezpośrednio do `WAN-RTR-02`, kierując powrotny `SYN-ACK` asymetrycznie z pominięciem `FW-ALPHA-HA`.',
          feedback:
            'Potwierdzone: `VRF-PROD` wysyła ruch powrotny do `/24` przez `ALPHA-BL-106`, a sesja na `FW-ALPHA-HA` pozostaje w `State: INIT`.'
        },
        {
          id: 'aci413-h2',
          label: '`FW-ALPHA-HA` blokuje przychodzący `TCP/443` `SYN` przed `ALPHA-BL-105`.',
          feedback:
            'Obalone: tabela sesji `FW-ALPHA-HA` potwierdza przepuszczenie `SYN` i oczekiwanie na `SYN-ACK`.'
        },
        {
          id: 'aci413-h3',
          label: 'Kontrakt `CON-WAN-TO-ERP` nie ma włączonego `revFltPorts: yes`.',
          feedback:
            'Obalone: pakiet powrotny opuszcza `VRF-PROD` przez `ALPHA-BL-106`, a nie ginie w TCAM.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci413-a1',
            label: 'Wymuś symetryczną ścieżkę przez zaporę: odłącz `BD-ERP-104` od bezpośredniego `L3OUT-WAN-BGP` (docelowo rozdzielając L3Out brzegowy do osobnego VRF za `FW-ALPHA-HA`), aby zarówno `SYN`, jak i `SYN-ACK` przechodziły przez `FW-ALPHA-HA`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca symetrię ścieżki tam i z powrotem przez `FW-ALPHA-HA`.'
          },
          {
            id: 'aci413-a2',
            label: 'Wyłącz stanową kontrolę TCP (`tcp-state-bypass`) na `FW-ALPHA-HA`.',
            feedback:
              'Narusza ograniczenie i bezpieczeństwo: zamienia stanowy NGFW w bezstanowy router.'
          },
          {
            id: 'aci413-a3',
            label: 'Przełącz `VRF-PROD` na `Unenforced` i wyłącz `ALPHA-BL-105`.',
            feedback:
              'Destrukcyjne i niebezpieczne: odcina `L3OUT-FW-IN` i wyłącza segmentację VRF.'
          }
        ],
        preconditions: [
          'Upewnij się, że `L3OUT-FW-IN` ma właściwą pojemność i `WAN-RTR-01/02` kierują `10.104.1.0/24` przez `FW-ALPHA-HA`.',
          'Zweryfikuj ruch przed wycofaniem `10.104.1.0/24` z `L3OUT-WAN-BGP`.'
        ],
        riskWarning:
          'Odpięcie `BD-ERP-104` od `L3OUT-WAN-BGP` natychmiast przenosi ruch powrotny na `L3OUT-FW-IN`; potwierdź wcześniej trasy przychodzące na `WAN-RTR-01/02`.',
        preventionSummary:
          'Umieszczaj brzegowe L3Out WAN w osobnym `VRF-PERIMETER`, odizolowanym od `VRF-PROD` przez `FW-ALPHA-HA`, aby wykluczyć obejście zapory przez LPM.'
      }
    }
  });

  // 414. VMM & Service Integration: VMware DVS portgroup dynamic VLAN mismatch
  addSim({
    id: 'aci-sim-414',
    en: {
      title: 'App VMs Migrated Onto Newly Created EPG-APP-V2 Portgroup Lose Connectivity Across ESXi Cluster',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'When `VCENTER-ALPHA-01` pushed a new VMM-integrated portgroup for `EPG-APP-V2` (`BD-APP-102`, `VMM-DOM-VMWARE`), VMs attached to it on `ESX-01` (`ALPHA-LEAF-101/102`, `IPG-VPC-ESX-LACP`) fail to ping `10.102.1.1` or reach `EPG-DB`, whereas existing `EPG-APP` VMs on the same ESXi DVS work fine.',
        reportedTopology:
          '`ESX-01` (`VCENTER-ALPHA-01` DVS) -> `ALPHA-LEAF-101/102` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE`, `VP-VMM-DYN`) -> `EPG-APP-V2`.',
        initialConstraints:
          'Do not detach `VMM-DOM-VMWARE` from `EPG-APP` or reboot `ESX-01`.'
      },
      stage2Probes: [
        {
          id: 'aci414-p1',
          label: 'Compare the dynamically allocated VLAN on `APIC` (`vmmEpPD` / `show vlan extended`) vs the `VCENTER-ALPHA-01` DVS portgroup VLAN ID',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vmmEpPD -f \'vmm.EpPD.dn*"EPG-APP-V2"\' | egrep "dn|encap"\nALPHA-LEAF-101# show vlan extended | grep EPG-APP-V2\n# vCenter PowerCLI / DVS check on EPG-APP-V2 portgroup:',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vmmEpPD (EPG-APP-V2): encap: vlan-1118\n' +
            'ALPHA-LEAF-101# show vlan extended | grep EPG-APP-V2\n' +
            ' 1118  TEN-PRODUCTION:AP-ERP-3TIER:EPG-APP-V2  enet  vxlan-9018  Po20\n' +
            '! vCenter DVS portgroup TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP-V2:\n' +
            'VLAN ID: 102 (Manually overridden in vCenter DVS instead of APIC dynamic vlan-1118!)',
          analysis:
            'High-signal isolation (+2 min MTTR): APIC dynamically allocated `vlan-1118` from `VP-VMM-DYN` (`1100–1199`) and deployed `vlan-1118` onto `Po20`, but a vSphere admin manually edited the portgroup in `VCENTER-ALPHA-01` to static `VLAN 102` (out of sync with APIC VMM)! Consequently `ESX-01` sends `802.1Q tag 102` while `ALPHA-LEAF-101/102` `Po20` expects `tag 1118` for `EPG-APP-V2`.'
        },
        {
          id: 'aci414-p2',
          label: 'Check `show interface port-channel 20` and LLDP on `ALPHA-LEAF-101`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show port-channel summary interface port-channel 20',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '20  IPG-VPC-ESX-LACP(PU)  Eth  LACP  Eth1/20(P)  Eth1/21(P)',
          analysis:
            'Confirms the ESXi vPC `Po20` is healthy (`EPG-APP` already uses `Po20`), isolating the drop to `EPG-APP-V2` portgroup VLAN tag mismatch.'
        },
        {
          id: 'aci414-p3',
          label: 'Verify `BD-APP-102` `10.102.1.1/24` gateway reachability for `EPG-APP`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'ALPHA-LEAF-101# show endpoint ip 10.102.1.21',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.102.1.21   0050.5688.1021   L   Po20   vlan-1105',
          analysis:
            'Low-signal detour (+5 min MTTR): `EPG-APP` works on `vlan-1105` via `Po20`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci414-h1',
          label: 'Manual vCenter editing set the `EPG-APP-V2` DVS portgroup to `VLAN 102` instead of APIC\'s dynamically allocated `vlan-1118` from `VP-VMM-DYN`, dropping all tagged frames on `Po20`.',
          isCorrect: true,
          feedback:
            'Confirmed: APIC programmed `vlan-1118` on `Po20` while `VCENTER-ALPHA-01` tags frames with `102`.'
        },
        {
          id: 'aci414-h2',
          label: '`VP-VMM-DYN` ran out of dynamic VLANs (`1100–1199`).',
          isCorrect: false,
          feedback:
            'Disproved: `vmmEpPD` cleanly allocated `vlan-1118` and programmed it onto `ALPHA-LEAF-101` `Po20`.'
        },
        {
          id: 'aci414-h3',
          label: '`IPG-VPC-ESX-LACP` is missing `AEP-VMWARE-ESX`.',
          isCorrect: false,
          feedback:
            'Disproved: `EPG-APP` (`vlan-1105`) and `EPG-APP-V2` (`vlan-1118`) both deployed onto `Po20` via `AEP-VMWARE-ESX`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci414-a1',
            label: 'Trigger APIC VMM Controller `Trigger Inventory Sync` (or restore DVS portgroup VLAN ID to `1118` via APIC `fvRsDomAtt` re-push / `resim` in `VMM-DOM-VMWARE`) so `VCENTER-ALPHA-01` and `ALPHA-LEAF-101/102` synchronize on dynamic `vlan-1118`, and lock down vCenter DVS edit permissions against manual overrides.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores APIC as single source of truth for VMM dynamic VLAN allocation (`vlan-1118`) across both `VCENTER-ALPHA-01` and `Po20`.'
          },
          {
            id: 'aci414-a2',
            label: 'Manually change `EPG-APP-V2` `fvRsDomAtt` to static `vlan-102` inside `VP-VMM-DYN`.',
            isSafe: false,
            feedback:
              'Broken: `VP-VMM-DYN` only spans `1100–1199` (`dynamic`), and `vlan-102` belongs to `VP-PHYS-STATIC` (`EPG-APP` bare-metal), causing static/dynamic collision.'
          },
          {
            id: 'aci414-a3',
            label: 'Delete `VMM-DOM-VMWARE` controller integration and rebuild all VMM portgroups manually as static VLANs.',
            isSafe: false,
            feedback:
              'Violates constraint and drops every live VM across the entire ESXi cluster.'
          }
        ],
        preconditions: [
          'Verify `EPG-APP-V2` `fvRsDomAtt` does NOT have an unintended `encap` manual override (`unknown`) and uses `VP-VMM-DYN` (`1100–1199`).',
          'Confirm `VCENTER-ALPHA-01` credentials in APIC `compCtrlr` have write access to re-sync DVS portgroups.'
        ],
        riskWarning:
          'Never allow vSphere administrators to manually alter VLAN IDs or teaming settings on APIC-managed DVS portgroups—APIC treats manual vCenter edits as configuration drift.',
        fixCommands:
          '! Trigger VMM inventory re-sync on APIC for VCENTER-ALPHA-01 (or toggle resolution/resync on EPG-APP-V2 rsdomAtt):\n' +
          '! APIC GUI: Virtual Networking -> Inventory -> VMware -> VMM-DOM-VMWARE -> Controllers -> VCENTER-ALPHA-01 -> Trigger Inventory Sync\n' +
          'APIC-ALPHA-01# moquery -c vmmEpPD -f \'vmm.EpPD.dn*"EPG-APP-V2"\' | egrep "dn|encap|operSt"',
        rollbackCommands:
          '! If inventory sync requires portgroup refresh, re-attach VMM-DOM-VMWARE on EPG-APP-V2 during maintenance window',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show endpoint vlan 1118\n' +
          ' 10.102.1.62   0050.5688.1162   L   Po20   vlan-1118\n' +
          '! vCenter DVS portgroup VLAN ID synchronized to 1118; EPG-APP-V2 VMs ping 10.102.1.1 cleanly',
        preventionSummary:
          'Restrict vCenter RBAC so only the APIC VMM service account can modify ACI-managed DVS portgroups, and enable APIC VMM audit/sync alerts.'
      }
    },
    uk: {
      title: 'ВМ застосунку на новій портгрупі EPG-APP-V2 втрачають звʼязок на всьому кластері ESXi',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Коли `VCENTER-ALPHA-01` розгорнув нову VMM-портгрупу для `EPG-APP-V2` (`BD-APP-102`, `VMM-DOM-VMWARE`), підключені до неї ВМ на `ESX-01` (`ALPHA-LEAF-101/102`, `IPG-VPC-ESX-LACP`) не можуть пропінгувати `10.102.1.1` або `EPG-DB`, тоді як ВМ в `EPG-APP` на тому ж DVS працюють.',
        reportedTopology:
          '`ESX-01` (`VCENTER-ALPHA-01` DVS) -> `ALPHA-LEAF-101/102` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE`, `VP-VMM-DYN`) -> `EPG-APP-V2`.',
        initialConstraints:
          'Не відʼєднуйте `VMM-DOM-VMWARE` від `EPG-APP` і не перезавантажуйте `ESX-01`.'
      },
      stage2Probes: [
        {
          id: 'aci414-p1',
          label: 'Порівняти динамічно виділений VLAN в APIC (`vmmEpPD` / `show vlan extended`) з VLAN ID портгрупи на DVS у `VCENTER-ALPHA-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): APIC виділив `vlan-1118` із пулу `VP-VMM-DYN` (`1100–1199`) і розгорнув його на `Po20`, але адміністратор vSphere вручну змінив портгрупу у vCenter на статичний `VLAN 102`! У результаті `ESX-01` тегує кадри як `102`, а `Po20` очікує `1118`.'
        },
        {
          id: 'aci414-p2',
          label: 'Перевірити `show port-channel summary` для `Po20` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що агрегат `Po20` працює штатно (`EPG-APP` уже ним користується); проблема саме в невідповідності VLAN для `EPG-APP-V2`.'
        },
        {
          id: 'aci414-p3',
          label: 'Перевірити доступність шлюзу `10.102.1.1` для сусідніх ВМ в `EPG-APP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `EPG-APP` уже працює на `vlan-1105` через `Po20`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci414-h1',
          label: 'Ручне редагування у vCenter змінило VLAN портгрупи `EPG-APP-V2` на `VLAN 102` замість динамічно виділеного APIC `vlan-1118` із `VP-VMM-DYN`, через що `Po20` відкидає всі кадри.',
          feedback:
            'Підтверджено: APIC запрограмував `vlan-1118` на `Po20`, тоді як `VCENTER-ALPHA-01` надсилає тег `102`.'
        },
        {
          id: 'aci414-h2',
          label: 'У пулі `VP-VMM-DYN` закінчилися динамічні VLAN (`1100–1199`).',
          feedback:
            'Спростовано: `vmmEpPD` успішно виділив `vlan-1118` і розгорнув його на `Po20`.'
        },
        {
          id: 'aci414-h3',
          label: 'У `IPG-VPC-ESX-LACP` відсутній `AEP-VMWARE-ESX`.',
          feedback:
            'Спростовано: обидва EPG (`vlan-1105` і `vlan-1118`) розгорнулися на `Po20` через `AEP-VMWARE-ESX`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci414-a1',
            label: 'Запустити `Trigger Inventory Sync` на контролері APIC VMM для `VCENTER-ALPHA-01`, щоб повернути VLAN ID портгрупи у vCenter до `1118`, та заблокувати ручне редагування DVS у vCenter RBAC.',
            feedback:
              'Затверджене детерміноване виправлення: відновлює APIC як єдине джерело правди для динамічних VLAN VMM (`vlan-1118`) на `VCENTER-ALPHA-01` і `Po20`.'
          },
          {
            id: 'aci414-a2',
            label: 'Вручну прописати статичний `vlan-102` у `fvRsDomAtt` для `EPG-APP-V2` усередині `VP-VMM-DYN`.',
            feedback:
              'Помилково: `VP-VMM-DYN` охоплює лише `1100–1199`, а `102` належить до `VP-PHYS-STATIC`.'
          },
          {
            id: 'aci414-a3',
            label: 'Видалити інтеграцію `VMM-DOM-VMWARE` і перевести всі портгрупи на ручні статичні VLAN.',
            feedback:
              'Порушує обмеження та покладе всі активні ВМ у кластері ESXi.'
          }
        ],
        preconditions: [
          'Перевірте, що на `EPG-APP-V2` `fvRsDomAtt` не встановлено ручного перевизначення `encap`, і використовується `VP-VMM-DYN`.',
          'Переконайтеся, що обліковий запис APIC має права запису на DVS у `VCENTER-ALPHA-01`.'
        ],
        riskWarning:
          'Ніколи не дозволяйте адміністраторам vSphere вручну змінювати VLAN ID або політики тімінгу на керованих APIC портгрупах DVS.',
        preventionSummary:
          'Обмежте права RBAC у vCenter, дозволивши зміну керованих ACI портгруп DVS виключно сервісному акаунту APIC VMM.'
      }
    },
    pl: {
      title: 'Maszyny VM aplikacji zmigrowane na nową portgroupę EPG-APP-V2 tracą łączność w całym klastrze ESXi',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Gdy `VCENTER-ALPHA-01` utworzył nową portgroupę VMM dla `EPG-APP-V2` (`BD-APP-102`, `VMM-DOM-VMWARE`), podpięte do niej maszyny VM na `ESX-01` (`ALPHA-LEAF-101/102`, `IPG-VPC-ESX-LACP`) nie mogą pingować `10.102.1.1` ani `EPG-DB`, podczas gdy maszyny w `EPG-APP` na tym samym DVS działają.',
        reportedTopology:
          '`ESX-01` (`VCENTER-ALPHA-01` DVS) -> `ALPHA-LEAF-101/102` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`, `AEP-VMWARE-ESX`, `VMM-DOM-VMWARE`, `VP-VMM-DYN`) -> `EPG-APP-V2`.',
        initialConstraints:
          'Nie odpinaj `VMM-DOM-VMWARE` od `EPG-APP` ani nie restartuj `ESX-01`.'
      },
      stage2Probes: [
        {
          id: 'aci414-p1',
          label: 'Porównaj dynamicznie przydzielony VLAN w APIC (`vmmEpPD` / `show vlan extended`) z VLAN ID portgroupy DVS w `VCENTER-ALPHA-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): APIC przydzielił `vlan-1118` z puli `VP-VMM-DYN` (`1100–1199`) i wdrożył go na `Po20`, ale administrator vSphere ręcznie zmienił portgroupę w vCenter na statyczny `VLAN 102`! W rezultacie `ESX-01` wysyła tag `102`, a `Po20` oczekuje `1118`.'
        },
        {
          id: 'aci414-p2',
          label: 'Sprawdź `show port-channel summary` dla `Po20` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza poprawne działanie wiązki `Po20` (z której korzysta `EPG-APP`); problem dotyczy niezgodności VLAN na `EPG-APP-V2`.'
        },
        {
          id: 'aci414-p3',
          label: 'Zweryfikuj łączność z bramą `10.102.1.1` dla sąsiednich maszyn VM w `EPG-APP`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `EPG-APP` już działa na `vlan-1105` przez `Po20`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci414-h1',
          label: 'Ręczna edycja w vCenter ustawiła portgroupę `EPG-APP-V2` na `VLAN 102` zamiast dynamicznego `vlan-1118` z `VP-VMM-DYN`, powodując odrzucanie ramek na `Po20`.',
          feedback:
            'Potwierdzone: APIC zaprogramował `vlan-1118` na `Po20`, podczas gdy `VCENTER-ALPHA-01` taguje ruch jako `102`.'
        },
        {
          id: 'aci414-h2',
          label: 'W puli `VP-VMM-DYN` zabrakło dynamicznych VLAN-ów (`1100–1199`).',
          feedback:
            'Obalone: `vmmEpPD` bez problemu przydzielił `vlan-1118` i wdrożył go na `Po20`.'
        },
        {
          id: 'aci414-h3',
          label: '`IPG-VPC-ESX-LACP` nie ma przypisanego `AEP-VMWARE-ESX`.',
          feedback:
            'Obalone: oba EPG (`vlan-1105` i `vlan-1118`) wdrożyły się na `Po20` przez `AEP-VMWARE-ESX`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci414-a1',
            label: 'Uruchom `Trigger Inventory Sync` w kontrolerze APIC VMM dla `VCENTER-ALPHA-01`, aby przywrócić VLAN ID portgroupy w vCenter na `1118`, oraz zablokuj ręczną edycję DVS w uprawnieniach RBAC vCenter.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: przywraca APIC jako jedyne źródło prawdy dla dynamicznych VLAN-ów VMM (`vlan-1118`) w `VCENTER-ALPHA-01` i na `Po20`.'
          },
          {
            id: 'aci414-a2',
            label: 'Ustaw ręcznie statyczny `vlan-102` w `fvRsDomAtt` dla `EPG-APP-V2` wewnątrz `VP-VMM-DYN`.',
            feedback:
              'Błędne: `VP-VMM-DYN` obejmuje tylko `1100–1199`, a `102` należy do `VP-PHYS-STATIC`.'
          },
          {
            id: 'aci414-a3',
            label: 'Usuń integrację `VMM-DOM-VMWARE` i zarządzaj wszystkimi portgroupami ręcznie jako statycznymi VLAN-ami.',
            feedback:
              'Narusza ograniczenie i odetnie wszystkie działające maszyny VM w klastrze ESXi.'
          }
        ],
        preconditions: [
          'Sprawdź, czy `EPG-APP-V2` `fvRsDomAtt` nie ma ręcznego nadpisania `encap` i korzysta z `VP-VMM-DYN`.',
          'Potwierdź, że konto APIC ma uprawnienia zapisu do DVS w `VCENTER-ALPHA-01`.'
        ],
        riskWarning:
          'Nigdy nie zezwalaj administratorom vSphere na ręczną zmianę VLAN ID lub polityk teamingu w portgroupach DVS zarządzanych przez APIC.',
        preventionSummary:
          'Ogranicz uprawnienia RBAC w vCenter tak, aby tylko konto usługowe APIC VMM mogło modyfikować zarządzane przez ACI portgroupy DVS.'
      }
    }
  });

  // 415. VMM & Service Integration: ESXi mac-pinning vs LACP conflict
  addSim({
    id: 'aci-sim-415',
    en: {
      title: 'ESXi Host ESX-02 Triggers Constant Rogue EP Alerts and Drops Half of VM Traffic After vSwitch Teaming Change',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After onboarding `ESX-02` onto `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`), virtual machines on `ESX-02` suffer erratic 50% packet drops and `APIC-ALPHA-01` logs frequent MAC/EP move warnings across `ALPHA-LEAF-103` and `ALPHA-LEAF-104`, while `ESX-01` on `Node 111/112` runs cleanly.',
        reportedTopology:
          '`ESX-02` (`vmnic0/1` on `VCENTER-ALPHA-01` DVS) -> `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`) -> `VMM-DOM-VMWARE`.',
        initialConstraints:
          'Preserve dual-uplink redundancy for `ESX-02` without disconnecting running VMs unnecessarily.'
      },
      stage2Probes: [
        {
          id: 'aci415-p1',
          label: 'Inspect `show port-channel summary`, `show lacp counters` on `ALPHA-LEAF-103/104` `Eth1/20-21`, and `vmmVSwitchPolicyCont` (`lacpLagPol`) in `VMM-DOM-VMWARE`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-103# show port-channel summary interface eth1/20-21\nAPIC-ALPHA-01# moquery -c vmmVSwitchPolicyCont -f \'vmm.VSwitchPolicyCont.dn*"VMM-DOM-VMWARE"\' | grep -i -E "dn|mode|ctrl"\nAPIC-ALPHA-01# moquery -c lacpLagPol -f \'lacp.LagPol.dn*"ESX"\' | egrep "name|mode"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-103# show port-channel summary interface eth1/20-21\n' +
            '22  IPG-VPC-ESX-LACP(PD)  Eth  LACP  Eth1/20(I)  Eth1/21(I)  [Waiting for LACP / suspended (I)!]\n' +
            '! And in VMM-DOM-VMWARE vSwitch Policy -> Port-Channel policy:\n' +
            'VMM vSwitch Port-Channel Mode: MAC Pinning (Route based on originating virtual port / no LACP!)\n' +
            '! Whereas physical Access Policy IPG-VPC-ESX-LACP uses:\n' +
            'name: LACP-ACTIVE  mode: active  (plus susp-individual disabled by previous admin!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `VMM-DOM-VMWARE` vSwitch Policy pushes `MAC Pinning` (non-LACP, `Route based on originating virtual port`) onto the ESXi DVS uplinks, whereas the ACI Access Policy `IPG-VPC-ESX-LACP` on `ALPHA-LEAF-103/104` enforces `LACP Active` (and with `no susp-individual`, standalone ports cause MACs to flap between `Eth1/20` and `Eth1/21` / `Node 103` and `104`)!'
        },
        {
          id: 'aci415-p2',
          label: 'Verify `ESX-02` `Eth1/20-21` VLAN deployment (`show vlan extended`) on `ALPHA-LEAF-103`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-103# show vlan extended | grep 1105',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 1105  TEN-PRODUCTION:AP-ERP-3TIER:EPG-APP  enet  vxlan-9002  Po22',
          analysis:
            'Confirms VMM VLAN deployment is present; the conflict is strictly ESXi `mac-pinning` vs ACI `LACP Active`.'
        },
        {
          id: 'aci415-p3',
          label: 'Check `BD-APP-102` `epMoveDetectMode`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-APP-102"\' | grep epMoveDetectMode',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'epMoveDetectMode: garp',
          analysis:
            'Low-signal detour (+5 min MTTR): `epMoveDetectMode: garp` helps legitimate vMotion; it cannot fix `mac-pinning` vs LACP conflict.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci415-h1',
          label: '`VMM-DOM-VMWARE` vSwitch policy configures `ESX-02` for `mac-pinning` (no LACP), conflicting with `IPG-VPC-ESX-LACP` (`LACP Active` vPC on `ALPHA-LEAF-103/104`) and causing port suspension/MAC flapping.',
          isCorrect: true,
          feedback:
            'Confirmed: ESXi DVS runs `mac-pinning` while `IPG-VPC-ESX-LACP` demands `LACP Active`.'
        },
        {
          id: 'aci415-h2',
          label: '`ALPHA-LEAF-103` and `ALPHA-LEAF-104` lack a vPC domain pair.',
          isCorrect: false,
          feedback:
            'Disproved: `Po22` vPC is built across `Node 113/114`, and only LACP negotiation mismatches ESXi.'
        },
        {
          id: 'aci415-h3',
          label: 'VMM dynamic VLAN pool `VP-VMM-DYN` overlaps `VP-PHYS-STATIC`.',
          isCorrect: false,
          feedback:
            'Disproved: `vlan-1105` deploys cleanly and `ESX-01` operates without issue.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci415-a1',
            label: 'Align BOTH sides cleanly on the canonical `ACI` + `VMware` teaming standard: either configure `VMM-DOM-VMWARE` vSwitch Port-Channel Policy to `LACP Active` (`Enhanced LACP`) matching `IPG-VPC-ESX-LACP` (with `susp-individual` enabled on ACI), OR if `mac-pinning` is standardized for ESXi, switch `ESX-02` to individual non-vPC access IPGs (`lacp: mac-pin` / individual leaf ports, never vPC `LACP Active`) during a host-maintenance drain.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: eliminates the `mac-pinning` vs `LACP Active` split by aligning both the VMM vSwitch policy and the leaf IPG to the same teaming mode.'
          },
          {
            id: 'aci415-a2',
            label: 'Set `IPG-VPC-ESX-LACP` to `LACP Passive` while leaving `ESX-02` in `mac-pinning`.',
            isSafe: false,
            feedback:
              'Broken: neither `mac-pinning` nor `LACP Passive` initiates LACPDUs, so ports remain suspended or drop traffic.'
          },
          {
            id: 'aci415-a3',
            label: 'Disable `Rogue Endpoint Control` globally so MAC flaps are ignored.',
            isSafe: false,
            feedback:
              'Dangerous: masks a real Layer 2 teaming mismatch and leaves asymmetric/dropped vPC traffic unresolved.'
          }
        ],
        preconditions: [
          'Put `ESX-02` into vSphere Maintenance Mode (vMotion VMs to `ESX-01`) before changing DVS LAG/LACP or leaf IPG type so live VMs experience zero downtime.',
          'Check `ESX-01` (`Node 111/112`) first to confirm which standard (`LACP Active` vs `MAC Pinning` on individual access IPGs) the cluster uses.'
        ],
        riskWarning:
          'Never combine `ESXi` `mac-pinning` on a vPC port-channel IPG—`mac-pinning` MUST only be used with individual access IPGs (`Mac Pinning` mode in ACI), whereas vPC IPGs MUST use `LACP Active`.',
        fixCommands:
          '! Align VMM-DOM-VMWARE vSwitch Port-Channel Policy to LACP Active (matching IPG-VPC-ESX-LACP) during ESX-02 maintenance mode:\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/vmmp-VMware/dom-VMM-DOM-VMWARE/vswitchpolcont.json" \\\n' +
          '  -d \'{"vmmVSwitchPolicyCont":{"children":[{"vmmRsVswitchExporterPol":{"attributes":{"tDn":"uni/infra/lacplagp-LACP-ACTIVE"}}}]}}\'',
        rollbackCommands:
          '! Revert only during ESX maintenance mode if migrating host back to non-vPC access IPGs with mac-pinning',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-103# show port-channel summary interface eth1/20-21\n' +
          '22  IPG-VPC-ESX-LACP(PU)  Eth  LACP  Eth1/20(P)  Eth1/21(P)\n' +
          '! Zero Rogue EP / MAC flap alerts; ESX-02 VMs forward cleanly across both uplinks',
        preventionSummary:
          'Enforce the golden rule: `vPC IPG = LACP Active` on both ACI and DVS; `MAC Pinning = non-vPC individual access IPGs` only.'
      }
    },
    uk: {
      title: 'Хост ESX-02 генерує постійні алерти Rogue EP і губить половину трафіку ВМ після зміни тімінгу vSwitch',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після підключення `ESX-02` до `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`) віртуальні машини на `ESX-02` зазнають ~50% втрат пакетів, а `APIC-ALPHA-01` фіксує часті попередження про переміщення MAC/EP між `ALPHA-LEAF-103` та `104`, тоді як `ESX-01` на `Node 111/112` працює стабільно.',
        reportedTopology:
          '`ESX-02` (`vmnic0/1` на DVS `VCENTER-ALPHA-01`) -> `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`) -> `VMM-DOM-VMWARE`.',
        initialConstraints:
          'Збережіть двоаплінкове резервування для `ESX-02` без зайвого переривання роботи активних ВМ.'
      },
      stage2Probes: [
        {
          id: 'aci415-p1',
          label: 'Перевірити `show port-channel summary` на `ALPHA-LEAF-103/104` `Eth1/20-21` та політику `vmmVSwitchPolicyCont` у `VMM-DOM-VMWARE`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): політика vSwitch у `VMM-DOM-VMWARE` виставляє `MAC Pinning` (без LACP), тоді як `IPG-VPC-ESX-LACP` на `ALPHA-LEAF-103/104` вимагає `LACP Active`! Через конфлікт режимів порти зависають у `(I)` або викликають стрибки MAC між `Node 103` і `104`.'
        },
        {
          id: 'aci415-p2',
          label: 'Перевірити розгортання VMM VLAN (`show vlan extended`) на `ALPHA-LEAF-103`',
          analysis:
            'Підтверджує присутність VMM VLAN; конфлікт полягає саме у несумісності ESXi `mac-pinning` та ACI `LACP Active`.'
        },
        {
          id: 'aci415-p3',
          label: 'Перевірити `epMoveDetectMode` на `BD-APP-102`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `epMoveDetectMode: garp` не вирішує конфлікт `mac-pinning` проти LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci415-h1',
          label: 'Політика vSwitch у `VMM-DOM-VMWARE` налаштовує `ESX-02` на `mac-pinning` (без LACP), що конфліктує з `IPG-VPC-ESX-LACP` (`LACP Active` vPC на `ALPHA-LEAF-103/104`) і спричиняє флапінг MAC.',
          feedback:
            'Підтверджено: DVS працює в `mac-pinning`, тоді як `IPG-VPC-ESX-LACP` очікує `LACP Active`.'
        },
        {
          id: 'aci415-h2',
          label: 'Між `ALPHA-LEAF-103` та `ALPHA-LEAF-104` відсутній домен vPC.',
          feedback:
            'Спростовано: `Po22` сформовано на `Node 113/114`, проблема саме у відсутності LACP з боку ESXi.'
        },
        {
          id: 'aci415-h3',
          label: 'Динамічний пул `VP-VMM-DYN` перетинається з `VP-PHYS-STATIC`.',
          feedback:
            'Спростовано: `vlan-1105` розгорнуто чисто і `ESX-01` працює без зауважень.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci415-a1',
            label: 'Узгодити обидві сторони під час переведення `ESX-02` у Maintenance Mode: або перевести `VMM-DOM-VMWARE` vSwitch Policy на `LACP Active` під `IPG-VPC-ESX-LACP`, АБО при використанні `mac-pinning` перевести `Eth1/20-21` із vPC на окремі access-IPG (`mac-pin`, не vPC).',
            feedback:
              'Затверджене детерміноване виправлення: усуває конфлікт `mac-pinning` проти `LACP Active`, синхронізуючи DVS та інтерфейсні IPG.'
          },
          {
            id: 'aci415-a2',
            label: 'Перевести `IPG-VPC-ESX-LACP` у `LACP Passive`, залишивши `ESX-02` у `mac-pinning`.',
            feedback:
              'Не працює: ані `mac-pinning`, ані `LACP Passive` не ініціюють LACPDU.'
          },
          {
            id: 'aci415-a3',
            label: 'Вимкнути `Rogue Endpoint Control`, щоб ігнорувати стрибки MAC.',
            feedback:
              'Небезпечно: маскує реальну помилку агрегації і залишає втрати трафіку.'
          }
        ],
        preconditions: [
          'Переведіть `ESX-02` у vSphere Maintenance Mode (мігрувавши ВМ на `ESX-01`) перед зміною LACP або типу IPG.',
          'Звірте конфігурацію робочого `ESX-01`, щоб дотриматися єдиного стандарту кластера.'
        ],
        riskWarning:
          'Ніколи не поєднуйте `mac-pinning` на ESXi з vPC port-channel IPG — `mac-pinning` сумісний лише з індивідуальними access-портами, тоді як vPC вимагає `LACP Active`.',
        preventionSummary:
          'Дотримуйтеся правила: `vPC IPG = LACP Active` з обох боків; `MAC Pinning = виключно окремі не-vPC access-порти`.'
      }
    },
    pl: {
      title: 'Host ESX-02 generuje ciągłe alerty Rogue EP i gubi połowę ruchu VM po zmianie teamingu vSwitch',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po podłączeniu `ESX-02` do `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`) maszyny VM na `ESX-02` doświadczają ~50% strat pakietów, a `APIC-ALPHA-01` loguje częste ostrzeżenia o skokach MAC/EP między `ALPHA-LEAF-103` a `104`, podczas gdy `ESX-01` na `Node 111/112` działa stabilnie.',
        reportedTopology:
          '`ESX-02` (`vmnic0/1` na DVS `VCENTER-ALPHA-01`) -> `ALPHA-LEAF-103/104` (`Eth1/20-21`, `IPG-VPC-ESX-LACP`) -> `VMM-DOM-VMWARE`.',
        initialConstraints:
          'Zachowaj redundancję dwóch uplinków dla `ESX-02` bez zbędnego przerywania pracy działających maszyn VM.'
      },
      stage2Probes: [
        {
          id: 'aci415-p1',
          label: 'Sprawdź `show port-channel summary` na `ALPHA-LEAF-103/104` `Eth1/20-21` oraz politykę `vmmVSwitchPolicyCont` w `VMM-DOM-VMWARE`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): polityka vSwitch w `VMM-DOM-VMWARE` wymusza `MAC Pinning` (bez LACP), podczas gdy `IPG-VPC-ESX-LACP` na `ALPHA-LEAF-103/104` wymaga `LACP Active`! Powoduje to zawieszenie portów `(I)` lub skoki MAC między `Node 103` i `104`.'
        },
        {
          id: 'aci415-p2',
          label: 'Sprawdź wdrożenie VMM VLAN (`show vlan extended`) na `ALPHA-LEAF-103`',
          analysis:
            'Potwierdza obecność VMM VLAN; konflikt wynika wyłącznie ze zderzenia `mac-pinning` na ESXi z `LACP Active` w ACI.'
        },
        {
          id: 'aci415-p3',
          label: 'Sprawdź `epMoveDetectMode` w `BD-APP-102`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `epMoveDetectMode: garp` nie naprawia konfliktu `mac-pinning` z LACP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci415-h1',
          label: 'Polityka vSwitch w `VMM-DOM-VMWARE` konfiguruje `ESX-02` jako `mac-pinning` (bez LACP), co koliduje z `IPG-VPC-ESX-LACP` (`LACP Active` vPC na `ALPHA-LEAF-103/104`) i wywołuje skoki MAC.',
          feedback:
            'Potwierdzone: DVS działa w trybie `mac-pinning`, podczas gdy `IPG-VPC-ESX-LACP` wymaga `LACP Active`.'
        },
        {
          id: 'aci415-h2',
          label: 'Między `ALPHA-LEAF-103` a `ALPHA-LEAF-104` brakuje domeny vPC.',
          feedback:
            'Obalone: `Po22` istnieje na `Node 113/114`, problemem jest brak LACP ze strony ESXi.'
        },
        {
          id: 'aci415-h3',
          label: 'Dynamiczna pula `VP-VMM-DYN` nakłada się na `VP-PHYS-STATIC`.',
          feedback:
            'Obalone: `vlan-1105` wdrożył się czysto, a `ESX-01` działa bez zakłóceń.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci415-a1',
            label: 'Ujednolić obie strony podczas Maintenance Mode na `ESX-02`: ustaw politykę vSwitch w `VMM-DOM-VMWARE` na `LACP Active` zgodnie z `IPG-VPC-ESX-LACP`, LUB przy wymaganym `mac-pinning` przepnij `Eth1/20-21` z vPC na indywidualne IPG dostępowe (`mac-pin`, bez vPC).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa konflikt `mac-pinning` vs `LACP Active`, wyrównując tryb teamingu między DVS a IPG przełączników.'
          },
          {
            id: 'aci415-a2',
            label: 'Zmień `IPG-VPC-ESX-LACP` na `LACP Passive`, zostawiając `ESX-02` w `mac-pinning`.',
            feedback:
              'Nieskuteczne: ani `mac-pinning`, ani `LACP Passive` nie inicjują ramek LACPDU.'
          },
          {
            id: 'aci415-a3',
            label: 'Wyłącz globalnie `Rogue Endpoint Control`, aby ignorować skoki MAC.',
            feedback:
              'Niebezpieczne: maskuje rzeczywisty błąd agregacji i pozostawia straty pakietów.'
          }
        ],
        preconditions: [
          'Przełącz `ESX-02` w vSphere Maintenance Mode (migrując VM na `ESX-01`) przed zmianą LACP lub typu IPG.',
          'Sprawdź działający `ESX-01`, aby zachować jednolity standard klastra.'
        ],
        riskWarning:
          'Nigdy nie łącz `mac-pinning` na ESXi z port-channel vPC IPG — `mac-pinning` należy stosować wyłącznie z indywidualnymi portami dostępowymi, natomiast vPC wymaga `LACP Active`.',
        preventionSummary:
          'Stosuj żelazną zasadę: `vPC IPG = LACP Active` po obu stronach; `MAC Pinning = wyłącznie osobne porty dostępowe bez vPC`.'
      }
    }
  });

  // 416. VMM & Service Integration: Service Graph PBR hash asymmetry across FW-ALPHA-HA
  addSim({
    id: 'aci-sim-416',
    en: {
      title: 'East-West Traffic Redirected Through Dual-Node FW-ALPHA-HA PBR Cluster Drops ~50% of New TCP Flows',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After inserting an unmanaged Service Graph with Policy-Based Redirect (`PBR`) between `EPG-WEB` (`10.101.1.15`) and `EPG-APP` (`10.102.1.21`) across two active firewall nodes (`FW-ALPHA-01` `10.10.250.11` and `FW-ALPHA-02` `10.10.250.12`, independent state tables without clustering sync), roughly half of new `TCP/8443` handshakes stall after `SYN` while the other half succeed.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TO-APP` + `SG-PBR-FW`]--> `FW-ALPHA-01` (`.11`) / `FW-ALPHA-02` (`.12`) (both in `vnsSvcRedirectPol`) --> `EPG-APP` (`10.102.1.21`).',
        initialConstraints:
          'Keep both `FW-ALPHA-01` and `FW-ALPHA-02` handling traffic unless active-standby VIP `.10` is explicitly configured; do not bypass `FW-ALPHA-HA`.'
      },
      stage2Probes: [
        {
          id: 'aci416-p1',
          label: 'Inspect `vnsSvcRedirectPol` (`hashingAlgorithm` / `resilientHashEnabled`), `show service-redirect info`, and `FW-ALPHA-01/02` session logs',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c vnsSvcRedirectPol -f \'vns.SvcRedirectPol.name=="PBR-FW-ALPHA"\' | egrep "name|hashingAlgorithm|resilientHashEnabled"\nALPHA-LEAF-101# show service-redirect info | head -n 15\nFW-ALPHA-02# show session | grep 10.101.1.15',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'vnsSvcRedirectPol: name: PBR-FW-ALPHA  hashingAlgorithm: sip   resilientHashEnabled: no\n' +
            'ALPHA-LEAF-101# show service-redirect info | head -n 8\n' +
            'Dest 1: 10.10.250.11 (FW-01)  Dest 2: 10.10.250.12 (FW-02)  Hash: Src-IP-Only (sip!)\n' +
            '! Forward SYN (Src=10.101.1.15) hashes to FW-ALPHA-01; Return SYN-ACK (Src=10.102.1.21) hashes to FW-ALPHA-02!\n' +
            'FW-ALPHA-02# show session | grep 10.101.1.15\n' +
            'DROP: Non-SYN TCP packet (SYN-ACK) received with no matching session on FW-ALPHA-02!',
          analysis:
            'High-signal isolation (+2 min MTTR): `PBR-FW-ALPHA` uses `hashingAlgorithm: sip` (Source-IP-Only hashing) instead of `sip-dip` (Symmetric Source+Destination IP hashing)! When `EPG-WEB` (`10.101.1.15`) sends `SYN`, `sip` hashes to `FW-ALPHA-01`; when `EPG-APP` (`10.102.1.21`) sends `SYN-ACK`, `sip` hashes `10.102.1.21` to `FW-ALPHA-02`—which has no session state and drops `SYN-ACK`!'
        },
        {
          id: 'aci416-p2',
          label: 'Check `BD-WEB-101` and `BD-APP-102` `unicastRoute` and `PBR` `ipSLA` health status',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-101# show service-redirect health-group',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '10.10.250.11: UP (reachable)   10.10.250.12: UP (reachable)',
          analysis:
            'Confirms both firewall redirect targets are `UP`; drops occur due to asymmetric PBR bucket selection.'
        },
        {
          id: 'aci416-p3',
          label: 'Verify `CON-WEB-TO-APP` `revFltPorts: yes` on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c vzSubj -f \'vz.Subj.dn*"CON-WEB-TO-APP"\' | grep revFltPorts',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'revFltPorts: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): contract directionality is symmetric; the asymmetry is inside `vnsSvcRedirectPol` PBR hashing.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci416-h1',
          label: '`vnsSvcRedirectPol` (`PBR-FW-ALPHA`) uses asymmetric `sip` (Source-IP-Only) hashing across `FW-ALPHA-01` and `FW-ALPHA-02`, sending `SYN` (`10.101.1.15`) and `SYN-ACK` (`10.102.1.21`) to different stateful firewalls.',
          isCorrect: true,
          feedback:
            'Confirmed: `hashingAlgorithm: sip` hashes forward `10.101.1.15` to `FW-01` and return `10.102.1.21` to `FW-02`, triggering `Non-SYN` drops on `FW-02`.'
        },
        {
          id: 'aci416-h2',
          label: 'One of the two firewall nodes (`FW-ALPHA-02`) failed its PBR health check.',
          isCorrect: false,
          feedback:
            'Disproved: both `.11` and `.12` show `UP (reachable)` and `FW-02` actively logs receiving `SYN-ACK`.'
        },
        {
          id: 'aci416-h3',
          label: '`CON-WEB-TO-APP` is missing `revFltPorts: yes`.',
          isCorrect: false,
          feedback:
            'Disproved: `revFltPorts` is `yes` and `SYN-ACK` reaches `FW-ALPHA-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci416-a1',
            label: 'Change `vnsSvcRedirectPol` (`PBR-FW-ALPHA`) `hashingAlgorithm` from `sip` to symmetric `sip-dip` (or `sip-dip-prototype` where symmetric L3+L4 is supported, ensuring `sip-dip` hashes `(A->B)` and `(B->A)` identically onto the same FW node) AND enable `resilientHashEnabled: yes` (on supported FX3/CloudScale leaves), or redirect to the active-standby VIP `10.10.250.10` if HA state sync is unavailable.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: symmetric `sip-dip` hashing guarantees forward (`10.101.1.15 -> 10.102.1.21`) and return (`10.102.1.21 -> 10.101.1.15`) traverse the exact same firewall instance without bypassing `FW-ALPHA-HA`.'
          },
          {
            id: 'aci416-a2',
            label: 'Switch `hashingAlgorithm` to `dip` (Destination-IP-Only).',
            isSafe: false,
            feedback:
              'Still asymmetric: forward hashes `10.102.1.21` while return hashes `10.101.1.15`, sending the two directions to different firewalls!'
          },
          {
            id: 'aci416-a3',
            label: 'Remove `SG-PBR-FW` from `CON-WEB-TO-APP` permanently.',
            isSafe: false,
            feedback:
              'Violates constraint: bypasses mandatory stateful firewall inspection between `EPG-WEB` and `EPG-APP`.'
          }
        ],
        preconditions: [
          'Verify `FX3` leaf hardware (`N9K-C93180YC-FX3`) and APIC release support `sip-dip` symmetric hashing and `resilientHashEnabled` (`DOC_RELEASE_DEPENDENT` check on `vnsSvcRedirectPol`).',
          'Confirm both `FW-ALPHA-01` and `FW-ALPHA-02` run identical security policies and routing.'
        ],
        riskWarning:
          'Changing `hashingAlgorithm` on a live PBR cluster re-maps existing active buckets, resetting in-flight TCP sessions for ~1–2s; apply in a brief change window.',
        fixCommands:
          '! Configure symmetric sip-dip hashing and resilient hashing on vnsSvcRedirectPol:\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/svcCont/svcRedirectPol-PBR-FW-ALPHA.json" \\\n' +
          '  -d \'{"vnsSvcRedirectPol":{"attributes":{"hashingAlgorithm":"sip-dip","resilientHashEnabled":"yes"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/svcCont/svcRedirectPol-PBR-FW-ALPHA.json" \\\n' +
          '  -d \'{"vnsSvcRedirectPol":{"attributes":{"hashingAlgorithm":"sip","resilientHashEnabled":"no"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show service-redirect info | head -n 6\n' +
          'Dest 1: 10.10.250.11  Dest 2: 10.10.250.12  Hash: Symmetric Src-Dst-IP (sip-dip)  Resilient: Enabled\n' +
          '! Forward & return flows between 10.101.1.15 and 10.102.1.21 consistently hit the same FW node; 0 Non-SYN drops',
        preventionSummary:
          'Mandate symmetric `sip-dip` (and `resilientHashEnabled: yes`) in all multi-node ACI PBR Service Graph templates and test bidirectional flows before sign-off.'
      }
    },
    uk: {
      title: 'Трафік East-West через дновузловий PBR-кластер FW-ALPHA-HA втрачає ~50% нових TCP-сесій',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після вставки некерованого Service Graph із Policy-Based Redirect (`PBR`) між `EPG-WEB` (`10.101.1.15`) та `EPG-APP` (`10.102.1.21`) через два активні фаєрволи (`FW-ALPHA-01` `.11` і `FW-ALPHA-02` `.12` без синхронізації сесій), близько половини нових TCP/8443 сесій зависають після `SYN`.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TO-APP` + `SG-PBR-FW`]--> `FW-ALPHA-01` (`.11`) / `FW-ALPHA-02` (`.12`) (`vnsSvcRedirectPol`) --> `EPG-APP` (`10.102.1.21`).',
        initialConstraints:
          'Збережіть роботу через обидва `FW-ALPHA-01/02` (або активний VIP `.10`); не вимикайте інспекцію `FW-ALPHA-HA`.'
      },
      stage2Probes: [
        {
          id: 'aci416-p1',
          label: 'Перевірити `hashingAlgorithm` у `vnsSvcRedirectPol`, `show service-redirect info` та логи сесій `FW-ALPHA-02`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `PBR-FW-ALPHA` використовує `hashingAlgorithm: sip` (хеш лише за Source IP) замість симетричного `sip-dip`. Прямий `SYN` від `.15` хешується на `FW-01`, а зворотний `SYN-ACK` від `.21` — на `FW-02`, де немає таблиці стану (`DROP Non-SYN`).'
        },
        {
          id: 'aci416-p2',
          label: 'Перевірити стан перевірок здоровʼя `show service-redirect health-group` на `ALPHA-LEAF-101`',
          analysis:
            'Підтверджує, що обидва вузли `.11` та `.12` у стані `UP`; втрата спричинена асиметричним вибором вузла PBR.'
        },
        {
          id: 'aci416-p3',
          label: 'Перевірити `revFltPorts: yes` у `CON-WEB-TO-APP`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): напрямки контракту симетричні; проблема в алгоритмі хешування PBR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci416-h1',
          label: '`vnsSvcRedirectPol` (`PBR-FW-ALPHA`) використовує асиметричне хешування `sip` між `FW-ALPHA-01` і `FW-ALPHA-02`, відправляючи `SYN` і `SYN-ACK` на різні фаєрволи.',
          feedback:
            'Підтверджено: `hashingAlgorithm: sip` розкидає прямий і зворотний пакети між `.11` та `.12`.'
        },
        {
          id: 'aci416-h2',
          label: 'Один із фаєрволів (`FW-ALPHA-02`) не пройшов health-check PBR.',
          feedback:
            'Спростовано: обидва вузли `UP` і `FW-02` отримує зворотні `SYN-ACK`.'
        },
        {
          id: 'aci416-h3',
          label: 'У `CON-WEB-TO-APP` вимкнено `revFltPorts: yes`.',
          feedback:
            'Спростовано: `revFltPorts` увімкнений, і `SYN-ACK` доходить до `FW-ALPHA-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci416-a1',
            label: 'Перемкнути `hashingAlgorithm` у `vnsSvcRedirectPol` із `sip` на симетричний `sip-dip` та увімкнути `resilientHashEnabled: yes` (або спрямувати на active-standby VIP `.10`, якщо немає синхронізації сесій).',
            feedback:
              'Затверджене детерміноване виправлення: симетричний `sip-dip` гарантує проходження прямого й зворотного потоків через той самий фаєрвол.'
          },
          {
            id: 'aci416-a2',
            label: 'Змінити `hashingAlgorithm` на `dip` (Destination-IP-Only).',
            feedback:
              'Залишиться асиметричним: прямий і зворотний пакети матимуть різні Destination IP і знову потраплять на різні фаєрволи!'
          },
          {
            id: 'aci416-a3',
            label: 'Видалити `SG-PBR-FW` із `CON-WEB-TO-APP`.',
            feedback:
              'Порушує обмеження: знімає обовʼязкову інспекцію між `EPG-WEB` та `EPG-APP`.'
          }
        ],
        preconditions: [
          'Підтвердіть підтримку `sip-dip` і `resilientHashEnabled` на залізі `FX3` та поточному релізі APIC.',
          'Переконайтеся в ідентичності політик безпеки та маршрутів на `FW-ALPHA-01` і `02`.'
        ],
        riskWarning:
          'Зміна `hashingAlgorithm` на активному PBR перерозподілить кошики потоків і скине поточні TCP-сесії на ~1–2 с; виконуйте у вікні змін.',
        preventionSummary:
          'Обовʼязково задавайте симетричний `sip-dip` і `resilientHashEnabled: yes` в усіх багатовузлових шаблонах ACI PBR Service Graph.'
      }
    },
    pl: {
      title: 'Ruch East-West kierowany przez dwuwęzłowy klaster PBR FW-ALPHA-HA traci ~50% nowych sesji TCP',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po wstawieniu niezarządzanego Service Graph z Policy-Based Redirect (`PBR`) między `EPG-WEB` (`10.101.1.15`) a `EPG-APP` (`10.102.1.21`) przez dwa aktywne firewalle (`FW-ALPHA-01` `.11` i `FW-ALPHA-02` `.12` bez synchronizacji sesji), około połowy nowych sesji TCP/8443 zatrzymuje się po `SYN`.',
        reportedTopology:
          '`EPG-WEB` (`10.101.1.15`) --[`CON-WEB-TO-APP` + `SG-PBR-FW`]--> `FW-ALPHA-01` (`.11`) / `FW-ALPHA-02` (`.12`) (`vnsSvcRedirectPol`) --> `EPG-APP` (`10.102.1.21`).',
        initialConstraints:
          'Utrzymaj inspekcję przez `FW-ALPHA-01/02` (lub aktywny VIP `.10`); nie omijaj `FW-ALPHA-HA`.'
      },
      stage2Probes: [
        {
          id: 'aci416-p1',
          label: 'Sprawdź `hashingAlgorithm` w `vnsSvcRedirectPol`, `show service-redirect info` oraz logi sesji `FW-ALPHA-02`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `PBR-FW-ALPHA` używa `hashingAlgorithm: sip` (tylko Source IP) zamiast symetrycznego `sip-dip`. Wychodzący `SYN` z `.15` trafia na `FW-01`, a powrotny `SYN-ACK` z `.21` na `FW-02`, który odrzuca go jako pakiet `Non-SYN` bez sesji!'
        },
        {
          id: 'aci416-p2',
          label: 'Sprawdź stan sond zdrowia `show service-redirect health-group` na `ALPHA-LEAF-101`',
          analysis:
            'Potwierdza, że oba węzły `.11` i `.12` są `UP`; odrzucenia wynikają z asymetrycznego wyboru zapory.'
        },
        {
          id: 'aci416-p3',
          label: 'Sprawdź `revFltPorts: yes` w `CON-WEB-TO-APP`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): kierunki kontraktu są symetryczne; błąd leży w hashowaniu PBR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci416-h1',
          label: '`vnsSvcRedirectPol` (`PBR-FW-ALPHA`) używa asymetrycznego hashowania `sip` na `FW-ALPHA-01/02`, kierując `SYN` i `SYN-ACK` do różnych stanowych zapór.',
          feedback:
            'Potwierdzone: `hashingAlgorithm: sip` rozdziela pakiety wychodzące i powrotne pomiędzy `.11` i `.12`.'
        },
        {
          id: 'aci416-h2',
          label: 'Jeden z firewalli (`FW-ALPHA-02`) nie przeszedł testu zdrowia PBR.',
          feedback:
            'Obalone: oba węzły są `UP`, a `FW-02` odbiera pakiety `SYN-ACK`.'
        },
        {
          id: 'aci416-h3',
          label: 'W `CON-WEB-TO-APP` wyłączono `revFltPorts: yes`.',
          feedback:
            'Obalone: `revFltPorts` jest włączone, a `SYN-ACK` dociera do `FW-ALPHA-02`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci416-a1',
            label: 'Zmień `hashingAlgorithm` w `vnsSvcRedirectPol` z `sip` na symetryczny `sip-dip` oraz włącz `resilientHashEnabled: yes` (lub kieruj na VIP active-standby `.10`, jeśli brak synchronizacji stanu).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: symetryczne hashowanie `sip-dip` gwarantuje obsługę obu kierunków przez ten sam węzeł zapory.'
          },
          {
            id: 'aci416-a2',
            label: 'Zmień `hashingAlgorithm` na `dip` (Destination-IP-Only).',
            feedback:
              'Nadal asymetryczne: oba kierunki mają różne Destination IP i trafią na różne firewalle!'
          },
          {
            id: 'aci416-a3',
            label: 'Usuń `SG-PBR-FW` z `CON-WEB-TO-APP`.',
            feedback:
              'Narusza ograniczenie: wyłącza wymaganą inspekcję między `EPG-WEB` a `EPG-APP`.'
          }
        ],
        preconditions: [
          'Potwierdź wsparcie `sip-dip` i `resilientHashEnabled` na przełącznikach `FX3` i wersji APIC.',
          'Upewnij się, że `FW-ALPHA-01` i `02` mają identyczne reguły bezpieczeństwa i routing.'
        ],
        riskWarning:
          'Zmiana `hashingAlgorithm` na aktywnym klastrze PBR przemapuje kubełki ruchu i zresetuje aktywne sesje TCP na ~1–2 s; wykonaj ją w oknie serwisowym.',
        preventionSummary:
          'Wymagaj symetrycznego `sip-dip` oraz `resilientHashEnabled: yes` we wszystkich wielowęzłowych szablonach ACI PBR Service Graph.'
      }
    }
  });

  // 417. VMM & Service Integration: PBR health check blackholing on active-standby failover
  addSim({
    id: 'aci-sim-417',
    en: {
      title: 'Planned Active-to-Standby Failover on FW-ALPHA-HA Blackholes All Redirected ERP Traffic',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'During a controlled HA failover from `FW-ALPHA-01` to `FW-ALPHA-02` (sharing active VIP `10.10.250.10` and virtual MAC `00:50:56:fa:01:10`), `EPG-WEB` -> `EPG-APP` (`TCP/8443`) traffic through Service Graph `PBR` drops 100%, even though `FW-ALPHA-02` owns `10.10.250.10` and answers ICMP from the service BD gateway.',
        reportedTopology:
          '`EPG-WEB` -> `ALPHA-LEAF-101/102` (`PBR` -> `10.10.250.10` / `00:50:56:fa:01:10`) -> `FW-ALPHA-02` (Active after HA failover, `ALPHA-LEAF-104`) -> `EPG-APP`.',
        initialConstraints:
          'Do not fail back blindly before understanding why `FW-ALPHA-02` is not receiving redirected frames; preserve stateful FW enforcement.'
      },
      stage2Probes: [
        {
          id: 'aci417-p1',
          label: 'Inspect `show service-redirect info`, `vnsRedirectDest` (`mac`), and `vnsRedirectHealthGroup` (`ipSLA`) on `ALPHA-LEAF-101` and `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-LEAF-101# show service-redirect info\nALPHA-LEAF-101# show service-redirect health-group\nALPHA-LEAF-104# show endpoint ip 10.10.250.10 detail',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-LEAF-101# show service-redirect info\n' +
            'Dest IP: 10.10.250.10   Dest MAC: 0050.56fa.0101 (FW-01 physical Burned-In MAC!)\n' +
            '  Health-Check: DOWN (Tracking 10.10.250.10 via stale MAC 0050.56fa.0101 -> Drop-on-fail!)\n' +
            'ALPHA-LEAF-104# show endpoint ip 10.10.250.10 detail\n' +
            'IP: 10.10.250.10  MAC: 0050.56fa.0110 (HA Virtual MAC on FW-02)  Flags: L  If: eth1/14',
          analysis:
            'High-signal isolation (+2 min MTTR): `vnsRedirectDest` was statically configured with `FW-ALPHA-01`\'s **burned-in physical MAC** (`00:50:56:fa:01:01`) instead of the **HA Virtual MAC** (`00:50:56:fa:01:10`)! Worse, `PBR` was configured without `podId` tracking / or `resilient`/`deny-on-fail` (`Anycast/Tracking` off or `IPSLA` failed against stale MAC), so after failover to `FW-ALPHA-02` (which owns HA vMAC `00:50:56:fa:01:10`), ACI continues rewriting PBR frames to dead MAC `0050.56fa.0101` (or drops all traffic when IPSLA fails)!'
        },
        {
          id: 'aci417-p2',
          label: 'Verify `FW-ALPHA-02` `10.10.250.10` ARP/reachability from `ALPHA-LEAF-104`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-LEAF-104# iping -V TEN-PRODUCTION:VRF-PROD 10.10.250.10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '5 packets transmitted, 5 packets received, 0.00% packet loss',
          analysis:
            'Confirms `FW-ALPHA-02` owns `10.10.250.10` cleanly; PBR fails because `vnsRedirectDest` hardcodes `FW-01`\'s physical MAC.'
        },
        {
          id: 'aci417-p3',
          label: 'Verify `BD-FW-SERVICE` `epMoveDetectMode` and `arpFlood`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-FW-SERVICE"\' | egrep "epMoveDetectMode|arpFlood"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'epMoveDetectMode: garp  arpFlood: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): `BD-FW-SERVICE` already moved `10.10.250.10` (`0050.56fa.0110`) to `ALPHA-LEAF-104`; PBR itself bypasses ARP lookup and uses the hardcoded `vnsRedirectDest` MAC.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci417-h1',
          label: '`vnsRedirectDest` in `vnsSvcRedirectPol` hardcodes `FW-ALPHA-01`\'s physical MAC (`00:50:56:fa:01:01`) instead of the shared HA Virtual MAC (`00:50:56:fa:01:10`), blackholing PBR traffic and failing health checks when `FW-ALPHA-02` takes over `10.10.250.10`.',
          isCorrect: true,
          feedback:
            'Confirmed: `show service-redirect info` rewrites frames to `0050.56fa.0101`, while `FW-ALPHA-02` uses HA vMAC `0050.56fa.0110` on `10.10.250.10`.'
        },
        {
          id: 'aci417-h2',
          label: '`FW-ALPHA-02` failed to emit a GARP for `10.10.250.10` upon HA failover.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-LEAF-104` already learned `10.10.250.10` with MAC `0050.56fa.0110` on `eth1/14`.'
        },
        {
          id: 'aci417-h3',
          label: '`CON-WEB-TO-APP` lost its Service Graph attachment during failover.',
          isCorrect: false,
          feedback:
            'Disproved: `show service-redirect info` is active and attempting redirect to `10.10.250.10`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci417-a1',
            label: 'Update `vnsRedirectDest` (`10.10.250.10`) in `vnsSvcRedirectPol` to use the HA Virtual MAC `00:50:56:fa:01:10` (or enable `Anycast MAC` / dynamic `destName` tracking with `vnsRedirectHealthGroup` IPSLA), and confirm `Health-Check: UP` immediately redirects traffic to `FW-ALPHA-02`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: matches `vnsRedirectDest` MAC (`00:50:56:fa:01:10`) with the active-standby HA vMAC shared by `FW-ALPHA-01` and `FW-ALPHA-02`, restoring failover transparency.'
          },
          {
            id: 'aci417-a2',
            label: 'Disable `vnsRedirectHealthGroup` IPSLA tracking and set `dest` fail-action to `Bypass` (`permit` without FW) permanently.',
            isSafe: false,
            feedback:
              'Violates security constraint: fails open so traffic bypasses `FW-ALPHA-HA` completely instead of delivering frames to `FW-ALPHA-02`.'
          },
          {
            id: 'aci417-a3',
            label: 'Force-fail back to `FW-ALPHA-01` and delete `FW-ALPHA-02` from HA.',
            isSafe: false,
            feedback:
              'Eliminates firewall HA redundancy and leaves the hardcoded physical MAC trap unfixed.'
          }
        ],
        preconditions: [
          'Verify the exact HA Virtual MAC (`00:50:56:fa:01:10`) configured on `FW-ALPHA-HA` active-standby interface.',
          'Confirm `vnsRedirectHealthGroup` (`ICMP`/`TCP` SLA frequency `2s–5s`) targets `10.10.250.10` and `BD-FW-SERVICE` has `epMoveDetectMode: garp`.'
        ],
        riskWarning:
          'Never use a single cluster member\'s burned-in MAC on an active-standby VIP in `vnsRedirectDest`—PBR rewrites the Layer 2 destination MAC directly from `vnsRedirectDest`, ignoring ARP tables.',
        fixCommands:
          '! Update vnsRedirectDest MAC to HA Virtual MAC 00:50:56:fa:01:10:\n' +
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/svcCont/svcRedirectPol-PBR-FW-VIP/RedirectDest_ip-[10.10.250.10].json" \\\n' +
          '  -d \'{"vnsRedirectDest":{"attributes":{"ip":"10.10.250.10","mac":"00:50:56:FA:01:10"}}}\'',
        rollbackCommands:
          'icurl -s -X POST "http://127.0.0.1:7777/api/mo/uni/tn-TEN-PRODUCTION/svcCont/svcRedirectPol-PBR-FW-VIP/RedirectDest_ip-[10.10.250.10].json" \\\n' +
          '  -d \'{"vnsRedirectDest":{"attributes":{"ip":"10.10.250.10","mac":"00:50:56:FA:01:01"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-LEAF-101# show service-redirect info\n' +
          'Dest IP: 10.10.250.10   Dest MAC: 0050.56fa.0110   Health-Check: UP\n' +
          '! Traffic flows cleanly through FW-ALPHA-02; subsequent HA failovers converge in <3s',
        preventionSummary:
          'Always test active-standby firewall HA failover as an acceptance criterion on every PBR Service Graph deployment, verifying `vnsRedirectDest` uses the HA Virtual MAC.'
      }
    },
    uk: {
      title: 'Планове перемикання active-standby на FW-ALPHA-HA створює чорну діру для всього PBR-трафіку ERP',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Під час контрольованого HA-перемикання з `FW-ALPHA-01` на `FW-ALPHA-02` (зі спільним VIP `10.10.250.10` та віртуальним MAC `00:50:56:fa:01:10`) трафік `EPG-WEB` -> `EPG-APP` (`TCP/8443`) через Service Graph `PBR` повністю зникає, хоча `FW-ALPHA-02` тримає `10.10.250.10` і відповідає на ICMP.',
        reportedTopology:
          '`EPG-WEB` -> `ALPHA-LEAF-101/102` (`PBR` -> `10.10.250.10` / `00:50:56:fa:01:10`) -> `FW-ALPHA-02` (Active на `ALPHA-LEAF-104`) -> `EPG-APP`.',
        initialConstraints:
          'Не повертайте активну роль назад наосліп до зʼясування причини; збережіть інспекцію фаєрвола.'
      },
      stage2Probes: [
        {
          id: 'aci417-p1',
          label: 'Перевірити `show service-redirect info`, `show service-redirect health-group` та `show endpoint ip 10.10.250.10`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): у `vnsRedirectDest` жорстко прописали **фізичний MAC** `FW-ALPHA-01` (`00:50:56:fa:01:01`) замість **віртуального HA MAC** (`00:50:56:fa:01:10`). Після перемикання на `FW-ALPHA-02` PBR і далі переписує кадри на старий MAC і провалює health-check!'
        },
        {
          id: 'aci417-p2',
          label: 'Перевірити доступність `10.10.250.10` з `ALPHA-LEAF-104`',
          analysis:
            'Підтверджує, що `FW-ALPHA-02` чисто обслуговує `10.10.250.10`; збій спричинений жорстким MAC у `vnsRedirectDest`.'
        },
        {
          id: 'aci417-p3',
          label: 'Перевірити `epMoveDetectMode` у `BD-FW-SERVICE`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): BD уже перевивчив `10.10.250.10` (`0050.56fa.0110`) на `ALPHA-LEAF-104`; PBR бере MAC безпосередньо з `vnsRedirectDest`, оминаючи ARP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci417-h1',
          label: 'У `vnsRedirectDest` жорстко вказано фізичний MAC `FW-ALPHA-01` (`00:50:56:fa:01:01`) замість спільного HA Virtual MAC (`00:50:56:fa:01:10`), через що PBR губить кадри і провалює health-check при переході на `FW-ALPHA-02`.',
          feedback:
            'Підтверджено: `show service-redirect info` використовує `0050.56fa.0101`, тоді як `FW-ALPHA-02` відповідає з vMAC `0050.56fa.0110`.'
        },
        {
          id: 'aci417-h2',
          label: '`FW-ALPHA-02` не надіслав GARP для `10.10.250.10` після перемикання.',
          feedback:
            'Спростовано: `ALPHA-LEAF-104` уже вивчив `10.10.250.10` із MAC `0050.56fa.0110` на `eth1/14`.'
        },
        {
          id: 'aci417-h3',
          label: 'Контракт `CON-WEB-TO-APP` втратив привʼязку до Service Graph.',
          feedback:
            'Спростовано: `show service-redirect info` активний і намагається перенаправити трафік на `10.10.250.10`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci417-a1',
            label: 'Оновити `vnsRedirectDest` (`10.10.250.10`) у `vnsSvcRedirectPol` на спільний HA Virtual MAC `00:50:56:fa:01:10` і переконатися в переході `Health-Check: UP` до `FW-ALPHA-02`.',
            feedback:
              'Затверджене детерміноване виправлення: узгоджує `vnsRedirectDest` з HA Virtual MAC обох вузлів `FW-ALPHA-HA`, забезпечуючи прозорий failover.'
          },
          {
            id: 'aci417-a2',
            label: 'Вимкнути `vnsRedirectHealthGroup` і перевести реакцію відмови на `Bypass` (без фаєрвола).',
            feedback:
              'Порушує безпеку: пускає трафік в обхід `FW-ALPHA-HA` замість доставки на `FW-ALPHA-02`.'
          },
          {
            id: 'aci417-a3',
            label: 'Примусово повернути активну роль на `FW-ALPHA-01` і вимкнути HA-резервування.',
            feedback:
              'Знищує відмовостійкість фаєрвола, залишаючи міну у вигляді фізичного MAC.'
          }
        ],
        preconditions: [
          'Звірте точний HA Virtual MAC (`00:50:56:fa:01:10`) на інтерфейсі `FW-ALPHA-HA`.',
          'Перевірте параметри `vnsRedirectHealthGroup` (`2s–5s` IPSLA) та `epMoveDetectMode: garp` на `BD-FW-SERVICE`.'
        ],
        riskWarning:
          'Ніколи не прописуйте апаратний MAC окремого вузла для active-standby VIP у `vnsRedirectDest` — PBR підміняє L2 MAC напряму без звернення до таблиці ARP.',
        preventionSummary:
          'Зробіть тест HA-перемикання обовʼязковим етапом приймання кожного PBR Service Graph, перевіряючи використання HA Virtual MAC у `vnsRedirectDest`.'
      }
    },
    pl: {
      title: 'Planowane przełączenie active-standby na FW-ALPHA-HA tworzy czarną dziurę dla całego ruchu PBR ERP',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Podczas kontrolowanego przełączenia HA z `FW-ALPHA-01` na `FW-ALPHA-02` (współdzielących VIP `10.10.250.10` i wirtualny MAC `00:50:56:fa:01:10`), ruch `EPG-WEB` -> `EPG-APP` (`TCP/8443`) przez Service Graph `PBR` ginie w 100%, mimo że `FW-ALPHA-02` przejął `10.10.250.10` i odpowiada na ICMP.',
        reportedTopology:
          '`EPG-WEB` -> `ALPHA-LEAF-101/102` (`PBR` -> `10.10.250.10` / `00:50:56:fa:01:10`) -> `FW-ALPHA-02` (Active na `ALPHA-LEAF-104`) -> `EPG-APP`.',
        initialConstraints:
          'Nie wymuszaj powrotu na `FW-ALPHA-01` przed ustaleniem przyczyny; zachowaj inspekcję zapory.'
      },
      stage2Probes: [
        {
          id: 'aci417-p1',
          label: 'Sprawdź `show service-redirect info`, `show service-redirect health-group` oraz `show endpoint ip 10.10.250.10`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): w `vnsRedirectDest` wpisano na sztywno **fizyczny adres MAC** `FW-ALPHA-01` (`00:50:56:fa:01:01`) zamiast **wirtualnego MAC klastra HA** (`00:50:56:fa:01:10`). Po przełączeniu na `FW-ALPHA-02` PBR nadal nadpisuje ramki martwym adresem MAC i zgłasza błąd zdrowia!'
        },
        {
          id: 'aci417-p2',
          label: 'Zweryfikuj osiągalność `10.10.250.10` z `ALPHA-LEAF-104`',
          analysis:
            'Potwierdza, że `FW-ALPHA-02` poprawnie obsługuje `10.10.250.10`; problemem jest wpisany na sztywno fizyczny MAC w `vnsRedirectDest`.'
        },
        {
          id: 'aci417-p3',
          label: 'Sprawdź `epMoveDetectMode` w `BD-FW-SERVICE`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): BD nauczył się już `10.10.250.10` (`0050.56fa.0110`) na `ALPHA-LEAF-104`; PBR bierze MAC wprost z `vnsRedirectDest`, pomijając ARP.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci417-h1',
          label: 'Obiekt `vnsRedirectDest` ma wpisany fizyczny MAC `FW-ALPHA-01` (`00:50:56:fa:01:01`) zamiast wspólnego HA Virtual MAC (`00:50:56:fa:01:10`), powodując czarną dziurę PBR i błąd testu zdrowia po przejściu na `FW-ALPHA-02`.',
          feedback:
            'Potwierdzone: `show service-redirect info` kieruje ramki na `0050.56fa.0101`, gdy `FW-ALPHA-02` używa vMAC `0050.56fa.0110`.'
        },
        {
          id: 'aci417-h2',
          label: '`FW-ALPHA-02` nie wysłał ramki GARP dla `10.10.250.10` po przełączeniu.',
          feedback:
            'Obalone: `ALPHA-LEAF-104` już nauczył się `10.10.250.10` z adresem MAC `0050.56fa.0110` na `eth1/14`.'
        },
        {
          id: 'aci417-h3',
          label: 'Kontrakt `CON-WEB-TO-APP` utracił podpięcie Service Graph.',
          feedback:
            'Obalone: `show service-redirect info` jest aktywny i próbuje przekierowywać do `10.10.250.10`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci417-a1',
            label: 'Zaktualizuj `vnsRedirectDest` (`10.10.250.10`) w `vnsSvcRedirectPol` na wspólny HA Virtual MAC `00:50:56:fa:01:10` i potwierdź stan `Health-Check: UP` do `FW-ALPHA-02`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: dopasowuje `vnsRedirectDest` do HA Virtual MAC współdzielonego przez `FW-ALPHA-01` i `02`, zapewniając bezproblemowy failover.'
          },
          {
            id: 'aci417-a2',
            label: 'Wyłącz `vnsRedirectHealthGroup` i ustaw akcję awaryjną na `Bypass` (z pominięciem zapory).',
            feedback:
              'Narusza bezpieczeństwo: puszcza ruch bokiem obok `FW-ALPHA-HA` zamiast dostarczać go do `FW-ALPHA-02`.'
          },
          {
            id: 'aci417-a3',
            label: 'Wymuś powrót na `FW-ALPHA-01` i usuń `FW-ALPHA-02` z klastra HA.',
            feedback:
              'Likwiduje redundancję zapory i pozostawia błędny fizyczny adres MAC.'
          }
        ],
        preconditions: [
          'Zweryfikuj dokładny HA Virtual MAC (`00:50:56:fa:01:10`) skonfigurowany na interfejsie `FW-ALPHA-HA`.',
          'Potwierdź ustawienia `vnsRedirectHealthGroup` (`2s–5s` IPSLA) oraz `epMoveDetectMode: garp` na `BD-FW-SERVICE`.'
        ],
        riskWarning:
          'Nigdy nie wpisuj fizycznego MAC pojedynczego węzła dla VIP active-standby w `vnsRedirectDest` — PBR podmienia docelowy adres MAC wprost z tej polityki, ignorując tablice ARP.',
        preventionSummary:
          'Włącz test przełączenia HA zapory jako obowiązkowy test odbiorczy każdego wdrożenia Service Graph PBR, potwierdzając użycie HA Virtual MAC w `vnsRedirectDest`.'
      }
    }
  });

  // 418. Multi-Pod / Multi-Site: IPN missing PIM BiDir breaking inter-pod ARP BUM
  addSim({
    id: 'aci-sim-418',
    en: {
      title: 'Stretched BD-WEB-101 VMs Across Pod 1 and Pod 2 Fail Inter-Pod ARP While Routed L3 Traffic Works',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'In a Multi-Pod deployment spanning `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`) and `DC-BETA` (`Pod 2`, TEP `10.1.0.0/16`) over `IPN-RTR-01/02`, MP-BGP EVPN sessions between `ALPHA-SPINE-101/102` and `BETA-SPINE-201/202` are `Established` and already-learned L3 flows pass, yet stretched `BD-WEB-101` (`10.101.1.0/24`) hosts in `Pod 1` cannot ARP-resolve new hosts in `Pod 2`.',
        reportedTopology:
          '`Pod 1` (`ALPHA-SPINE-101/102`, GIPo `225.0.0.0/15`) <-> `IPN-RTR-01/02` (OSPF Area 0 + PIM) <-> `Pod 2` (`BETA-SPINE-201/202`, TEP `10.1.0.0/16`).',
        initialConstraints:
          'Do not convert `BD-WEB-101` into separate Pod-local BDs or disable `ARP Flooding`.'
      },
      stage2Probes: [
        {
          id: 'aci418-p1',
          label: 'Inspect `show ip pim rp`, `show ip mroute 225.0.0.0/15`, and PIM interface config on `IPN-RTR-01` & `ALPHA-SPINE-101`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'IPN-RTR-01# show ip pim rp mapping\nIPN-RTR-01# show ip mroute 225.1.10.22\nIPN-RTR-01# show running-config | include "pim|rp-address"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'IPN-RTR-01# show ip pim rp mapping\n' +
            'Group: 225.0.0.0/15  RP: 10.255.0.100  Protocol: PIM-SM (Sparse Mode!)   [Missing bidir!]\n' +
            'IPN-RTR-01# show ip mroute 225.1.10.22\n' +
            '(*, 225.1.10.22), flags: S   Incoming interface: Null  Outgoing interface list: Null\n' +
            '  ! ACI Multi-Pod Spines send BUM encapsulated in (*, G) PIM BiDir ONLY — PIM-SM drops (*, G) without (S, G) register!',
          analysis:
            'High-signal isolation (+2 min MTTR): `IPN-RTR-01/02` configured `225.0.0.0/15` as standard **PIM Sparse-Mode (`PIM-SM`)** instead of **PIM Bidirectional (`bidir`)**! ACI Multi-Pod exclusively uses PIM-BiDir `(*, G)` shared trees across the IPN for GIPo BUM flooding; `IPN-RTR-01` drops inter-pod ARP/BUM encapsulated in GIPo `225.x.x.x`.'
        },
        {
          id: 'aci418-p2',
          label: 'Verify OSPF underlay and MP-BGP EVPN peering across `IPN-RTR-01` between `Pod 1` and `Pod 2` Spines',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-SPINE-101# show bgp l2vpn evpn summary | grep 10.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Neighbor 10.1.0.101 (BETA-SPINE-201)  Up/Estab  PfxRcd: 112',
          analysis:
            'Confirms unicast IPN routing and EVPN control plane are healthy, narrowing the outage strictly to GIPo multicast BUM transport.'
        },
        {
          id: 'aci418-p3',
          label: 'Verify `BD-WEB-101` `arpFlood: yes` on `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c fvBD -f \'fv.BD.name=="BD-WEB-101"\' | grep arpFlood',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'arpFlood: yes',
          analysis:
            'Low-signal detour (+5 min MTTR): `BD-WEB-101` sends ARP BUM packets normally; they are dropped in transit across the IPN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci418-h1',
          label: '`IPN-RTR-01/02` runs `PIM-SM` instead of `PIM BiDir` (`bidir`) for GIPo range `225.0.0.0/15`, breaking ACI Multi-Pod `(*, G)` inter-pod ARP and BUM forwarding.',
          isCorrect: true,
          feedback:
            'Confirmed: `show ip pim rp mapping` shows `PIM-SM` without `bidir` for `225.0.0.0/15`, leaving `mroute` Oilist `Null`.'
        },
        {
          id: 'aci418-h2',
          label: 'MP-BGP EVPN between `ALPHA-SPINE-101` and `BETA-SPINE-201` is down.',
          isCorrect: false,
          feedback:
            'Disproved: `BETA-SPINE-201` (`10.1.0.101`) is `Up/Estab` with `112` EVPN prefixes.'
        },
        {
          id: 'aci418-h3',
          label: '`BD-WEB-101` disabled `ARP Flooding`.',
          isCorrect: false,
          feedback:
            'Disproved: `arpFlood` is `yes`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci418-a1',
            label: 'Enable `ip pim bidir` globally and update the RP mapping on `IPN-RTR-01` and `IPN-RTR-02` for the ACI GIPo group list `225.0.0.0/15` (`ip pim rp-address 10.255.0.100 group-list ACI-GIPO bidir`, plus Phantom RP if redundant), verifying `Flags: B` (`Bidir`) in `show ip pim rp mapping` and `show ip mroute`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: activates PIM-BiDir `(*, G)` shared trees across the IPN so Multi-Pod ARP and BUM traffic flood cleanly between `Pod 1` and `Pod 2`.'
          },
          {
            id: 'aci418-a2',
            label: 'Switch `IPN-RTR-01/02` to `PIM Dense Mode` (`ip pim dense-mode`).',
            isSafe: false,
            feedback:
              'Unsupported and dangerous: ACI Multi-Pod IPN requires PIM-BiDir (`(*, G)` DF election); Dense Mode fails ACI RP/DF expectations and floods uncontrollably.'
          },
          {
            id: 'aci418-a3',
            label: 'Disable `BUM` multicast completely by changing `Pod 1` GIPo pool without migrating.',
            isSafe: false,
            feedback:
              'Invalid: Multi-Pod Spine-to-Spine BUM relies on GIPo over PIM-BiDir IPN (unless running Multi-Site EVPN ingress replication instead of Multi-Pod).'
          }
        ],
        preconditions: [
          'Verify `ip pim bidir` is enabled on ALL IPN routers (`IPN-RTR-01` and `IPN-RTR-02`) and all IPN interfaces facing `ALPHA-SPINE` / `BETA-SPINE` run `ip pim sparse-mode` + `ip ospf mtu-ignore`/matching jumbo MTU.',
          'Confirm the RP address (`10.255.0.100`) is reachable across the IPN OSPF Area 0 and matches the Phantom RP subnet if redundant.'
        ],
        riskWarning:
          'Switching an RP mapping from `PIM-SM` to `bidir` requires matching `bidir` on EVERY PIM router along the IPN path simultaneously; mismatched SM vs BiDir routers drop multicast.',
        fixCommands:
          '! On IPN-RTR-01 & IPN-RTR-02 (NX-OS / IOS-XE IPN routers):\n' +
          'ip access-list standard ACI-GIPO\n' +
          ' permit 225.0.0.0 0.1.255.255\n' +
          'ip pim bidir-enable\n' +
          'ip pim rp-address 10.255.0.100 ACI-GIPO bidir',
        rollbackCommands:
          'no ip pim rp-address 10.255.0.100 ACI-GIPO bidir\n' +
          'ip pim rp-address 10.255.0.100 ACI-GIPO',
        verificationOutput:
          '# Simulated evidence\n' +
          'IPN-RTR-01# show ip pim rp mapping\n' +
          'Group: 225.0.0.0/15  RP: 10.255.0.100  Protocol: PIM-Bidir\n' +
          'IPN-RTR-01# show ip mroute 225.1.10.22\n' +
          '(*, 225.1.10.22), bidir  Outgoing interface list: Eth1/1, Eth1/2  [ARP between Pod 1 and Pod 2 succeeds!]',
        preventionSummary:
          'Include `show ip pim rp mapping` verifying `bidir` for `225.0.0.0/15` and inter-pod `arping` synthetic probes in Multi-Pod IPN acceptance testing.'
      }
    },
    uk: {
      title: 'Розтягнуті ВМ BD-WEB-101 між Pod 1 і Pod 2 не проходять міжподовий ARP при працюючому L3-трафіку',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'У Multi-Pod між `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`) та `DC-BETA` (`Pod 2`, TEP `10.1.0.0/16`) через `IPN-RTR-01/02` сесії MP-BGP EVPN між `ALPHA-SPINE-101/102` і `BETA-SPINE-201/202` перебувають у `Established` і вже вивчені потоки L3 працюють, але хости розтягнутого `BD-WEB-101` (`10.101.1.0/24`) у `Pod 1` не можуть розвʼязати через ARP нові хости в `Pod 2`.',
        reportedTopology:
          '`Pod 1` (`ALPHA-SPINE-101/102`, GIPo `225.0.0.0/15`) <-> `IPN-RTR-01/02` (OSPF Area 0 + PIM) <-> `Pod 2` (`BETA-SPINE-201/202`, TEP `10.1.0.0/16`).',
        initialConstraints:
          'Не розділяйте `BD-WEB-101` на локальні BD і не вимикайте `ARP Flooding`.'
      },
      stage2Probes: [
        {
          id: 'aci418-p1',
          label: 'Перевірити `show ip pim rp`, `show ip mroute 225.0.0.0/15` і конфігурацію PIM на `IPN-RTR-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): на `IPN-RTR-01/02` діапазон `225.0.0.0/15` налаштований як звичайний **PIM Sparse-Mode (`PIM-SM`)** замість **PIM Bidirectional (`bidir`)**. ACI Multi-Pod передає міжподовий BUM/ARP виключно через `(*, G)` дерева PIM-BiDir!'
        },
        {
          id: 'aci418-p2',
          label: 'Перевірити underlay OSPF та MP-BGP EVPN між Spine `Pod 1` і `Pod 2`',
          analysis:
            'Підтверджує справність юнікаст-маршрутизації IPN та EVPN control plane, звужуючи проблему до мультикасту GIPo BUM.'
        },
        {
          id: 'aci418-p3',
          label: 'Перевірити `arpFlood: yes` у `BD-WEB-101` на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `BD-WEB-101` коректно генерує ARP BUM, але вони губляться в IPN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci418-h1',
          label: '`IPN-RTR-01/02` використовують `PIM-SM` замість `PIM BiDir` (`bidir`) для діапазону GIPo `225.0.0.0/15`, що ламає `(*, G)` міжподовий ARP і BUM у Multi-Pod.',
          feedback:
            'Підтверджено: `show ip pim rp mapping` показує `PIM-SM` без `bidir` для `225.0.0.0/15`, а `mroute` має `Null`.'
        },
        {
          id: 'aci418-h2',
          label: 'Сесія MP-BGP EVPN між `ALPHA-SPINE-101` і `BETA-SPINE-201` неактивна.',
          feedback:
            'Спростовано: `BETA-SPINE-201` (`10.1.0.101`) у стані `Up/Estab` зі `112` префіксами EVPN.'
        },
        {
          id: 'aci418-h3',
          label: 'У `BD-WEB-101` вимкнено `ARP Flooding`.',
          feedback:
            'Спростовано: `arpFlood` увімкнений (`yes`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci418-a1',
            label: 'Увімкнути `ip pim bidir` та оновити RP-мапінг на `IPN-RTR-01` і `IPN-RTR-02` для групи ACI GIPo `225.0.0.0/15` (`bidir`), перевіривши статус `Bidir` у `show ip pim rp mapping` і `mroute`.',
            feedback:
              'Затверджене детерміноване виправлення: активує спільні дерева PIM-BiDir `(*, G)` через IPN для проходження міжподового ARP і BUM.'
          },
          {
            id: 'aci418-a2',
            label: 'Перемкнути `IPN-RTR-01/02` у `PIM Dense Mode`.',
            feedback:
              'Непідтримувано й небезпечно: ACI Multi-Pod вимагає саме PIM-BiDir.'
          },
          {
            id: 'aci418-a3',
            label: 'Вимкнути мультикаст GIPo зміною пулу без перебудови архітектури.',
            feedback:
              'Неприпустимо: Multi-Pod BUM базується на GIPo через PIM-BiDir IPN.'
          }
        ],
        preconditions: [
          'Увімкніть `ip pim bidir` на ВСІХ маршрутизаторах IPN (`IPN-RTR-01` і `02`) одночасно.',
          'Переконайтеся, що адреса RP (`10.255.0.100`) досяжна в OSPF Area 0 по всій IPN.'
        ],
        riskWarning:
          'Усі PIM-маршрутизатори на шляху IPN мусять використовувати `bidir` узгоджено — змішування `PIM-SM` і `bidir` для `225.0.0.0/15` блокує мультикаст.',
        preventionSummary:
          'Перевіряйте `show ip pim rp mapping` (`bidir` для `225.0.0.0/15`) та міжподові `arping`-тести при введенні IPN Multi-Pod.'
      }
    },
    pl: {
      title: 'Rozciągnięte maszyny VM w BD-WEB-101 między Pod 1 i Pod 2 tracą międzypodowy ARP przy działającym ruchu L3',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'W środowisku Multi-Pod łączącym `DC-ALPHA` (`Pod 1`, TEP `10.0.0.0/16`) i `DC-BETA` (`Pod 2`, TEP `10.1.0.0/16`) przez `IPN-RTR-01/02`, sesje MP-BGP EVPN między `ALPHA-SPINE-101/102` i `BETA-SPINE-201/202` są `Established`, a znane przepływy L3 działają, lecz hosty rozciągniętej `BD-WEB-101` (`10.101.1.0/24`) w `Pod 1` nie rozwiązują przez ARP nowych hostów w `Pod 2`.',
        reportedTopology:
          '`Pod 1` (`ALPHA-SPINE-101/102`, GIPo `225.0.0.0/15`) <-> `IPN-RTR-01/02` (OSPF Area 0 + PIM) <-> `Pod 2` (`BETA-SPINE-201/202`, TEP `10.1.0.0/16`).',
        initialConstraints:
          'Nie rozdzielaj `BD-WEB-101` na lokalne BD i nie wyłączaj `ARP Flooding`.'
      },
      stage2Probes: [
        {
          id: 'aci418-p1',
          label: 'Sprawdź `show ip pim rp`, `show ip mroute 225.0.0.0/15` oraz konfigurację PIM na `IPN-RTR-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): na `IPN-RTR-01/02` zakres `225.0.0.0/15` skonfigurowano jako zwykły **PIM Sparse-Mode (`PIM-SM`)** zamiast **PIM Bidirectional (`bidir`)**! ACI Multi-Pod przesyła międzypodowy ruch BUM/ARP wyłącznie drzewami `(*, G)` PIM-BiDir.'
        },
        {
          id: 'aci418-p2',
          label: 'Zweryfikuj OSPF underlay i sesje MP-BGP EVPN między spine `Pod 1` i `Pod 2`',
          analysis:
            'Potwierdza zdrowy routing unicast IPN i płaszczyznę sterowania EVPN, zawężając problem do transportu multicast GIPo BUM.'
        },
        {
          id: 'aci418-p3',
          label: 'Sprawdź `arpFlood: yes` w `BD-WEB-101` na `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `BD-WEB-101` poprawnie wysyła ARP BUM, lecz są one odrzucane w IPN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci418-h1',
          label: '`IPN-RTR-01/02` działają w `PIM-SM` zamiast `PIM BiDir` (`bidir`) dla zakresu GIPo `225.0.0.0/15`, co przerywa międzypodowe ARP i ruch BUM `(*, G)` w Multi-Pod.',
          feedback:
            'Potwierdzone: `show ip pim rp mapping` wskazuje `PIM-SM` bez `bidir` dla `225.0.0.0/15`, a `mroute` ma pustą listę wyjściową `Null`.'
        },
        {
          id: 'aci418-h2',
          label: 'Sesja MP-BGP EVPN między `ALPHA-SPINE-101` a `BETA-SPINE-201` jest zerwana.',
          feedback:
            'Obalone: `BETA-SPINE-201` (`10.1.0.101`) jest `Up/Estab` ze `112` prefiksami EVPN.'
        },
        {
          id: 'aci418-h3',
          label: 'W `BD-WEB-101` wyłączono `ARP Flooding`.',
          feedback:
            'Obalone: `arpFlood` jest ustawione na `yes`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci418-a1',
            label: 'Włącz `ip pim bidir` oraz zaktualizuj mapowanie RP na `IPN-RTR-01` i `IPN-RTR-02` dla grupy ACI GIPo `225.0.0.0/15` (`bidir`), weryfikując `Bidir` w `show ip pim rp mapping` oraz `mroute`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: uruchamia współdzielone drzewa PIM-BiDir `(*, G)` w IPN, odblokowując ARP i BUM między `Pod 1` a `Pod 2`.'
          },
          {
            id: 'aci418-a2',
            label: 'Przełącz `IPN-RTR-01/02` na `PIM Dense Mode`.',
            feedback:
              'Niewspierane i niebezpieczne: ACI Multi-Pod wymaga wyłącznie PIM-BiDir.'
          },
          {
            id: 'aci418-a3',
            label: 'Wyłącz multicast GIPo przez zmianę puli bez zmiany architektury.',
            feedback:
              'Niepoprawne: ruch BUM w Multi-Pod opiera się na GIPo w PIM-BiDir IPN.'
          }
        ],
        preconditions: [
          'Włącz `ip pim bidir` spójnie na WSZYSTKICH routerach IPN (`IPN-RTR-01` i `02`).',
          'Potwierdź osiągalność adresu RP (`10.255.0.100`) w OSPF Area 0 w całej sieci IPN.'
        ],
        riskWarning:
          'Wszystkie routery PIM na ścieżce IPN muszą jednocześnie używać `bidir` — mieszanie `PIM-SM` i `bidir` dla `225.0.0.0/15` zatrzymuje multicast.',
        preventionSummary:
          'Włącz weryfikację `bidir` w `show ip pim rp mapping` dla `225.0.0.0/15` oraz testy międzypodowe `arping` do odbiorów sieci IPN Multi-Pod.'
      }
    }
  });

  // 419. Multi-Pod / Multi-Site: IPN 1500B MTU blackholing 9000B iVXLAN frames
  addSim({
    id: 'aci-sim-419',
    en: {
      title: 'Inter-Pod SQL Queries Stall After Multi-Pod Failover to Backup IPN Path While OSPF and BGP EVPN Stay Up',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After `IPN-CIRCUIT-PRIMARY` was taken down for optical maintenance between `DC-ALPHA` (`Pod 1`) and `DC-BETA` (`Pod 2`), traffic shifted onto `IPN-CIRCUIT-BACKUP`. OSPF underlay, PIM-BiDir, MP-BGP EVPN, and small 64-byte ICMP pings between `Pod 1` and `Pod 2` remain healthy, yet `EPG-APP` (`Pod 1`) -> `EPG-DB` (`Pod 2`) SQL bulk queries and TLS handshakes stall completely.',
        reportedTopology:
          '`ALPHA-SPINE-101` (`10.0.0.101`) <-> `IPN-RTR-01` <-> `IPN-CIRCUIT-BACKUP` <-> `IPN-RTR-02` <-> `BETA-SPINE-201` (`10.1.0.101`).',
        initialConstraints:
          'Do not shift traffic back onto `IPN-CIRCUIT-PRIMARY` (fiber splice active) and do not disable ACI fabric `df-bit` / jumbo MTU.'
      },
      stage2Probes: [
        {
          id: 'aci419-p1',
          label: 'Run `df-bit` jumbo ICMP probes (`1472B` vs `1600B` vs `9000B`) across `IPN-CIRCUIT-BACKUP` between `IPN-RTR-01` and `IPN-RTR-02` and check IPN interface MTU',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'IPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 1472 df-bit\nIPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 1600 df-bit\nIPN-RTR-01# show interface Eth1/10 | include MTU',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'IPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 1472 df-bit\n' +
            '5 packets transmitted, 5 packets received, 0.00% packet loss\n' +
            'IPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 1600 df-bit\n' +
            '100.00% packet loss (Request timed out)\n' +
            'IPN-RTR-01# show interface Eth1/10 | include MTU\n' +
            '  MTU 9216 bytes   [Local router is 9216, yet carrier/circuit clamps transit to 1500B!]',
          analysis:
            'High-signal isolation (+2 min MTTR): `1472B` (`1500B` IP) passes across `IPN-CIRCUIT-BACKUP` while `1600B` `df-bit` drops 100%, proving the backup WAN circuit enforces a `1500B` MTU ceiling! ACI Multi-Pod iVXLAN adds 50+ bytes of outer IP/UDP/iVXLAN header with `DF=1` (and requires `>=9150B` IPN MTU, minimum `>1550B` for 1500B tenant payloads), silently blackholing full-MTU SQL/TLS packets.'
        },
        {
          id: 'aci419-p2',
          label: 'Inspect `ALPHA-SPINE-101` OSPF and MP-BGP EVPN sessions across `IPN-RTR-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-SPINE-101# show bgp l2vpn evpn summary | grep 10.1',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Neighbor 10.1.0.101  Up/Estab  PfxRcd: 112',
          analysis:
            'Confirms control-plane packets (`<1500B`) traverse `IPN-CIRCUIT-BACKUP` normally while jumbo/1500B+iVXLAN data packets drop.'
        },
        {
          id: 'aci419-p3',
          label: 'Check `IPN-RTR-01` PIM-BiDir `mroute` entries',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'IPN-RTR-01# show ip mroute 225.1.10.22',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '(*, 225.1.10.22), bidir  Outgoing interface list: Eth1/10',
          analysis:
            'Low-signal detour (+5 min MTTR): small ARP BUM frames fit inside `1500B` and traverse PIM-BiDir cleanly; only larger iVXLAN data frames fail.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci419-h1',
          label: '`IPN-CIRCUIT-BACKUP` enforces a `1500B` transit MTU ceiling, silently blackholing `df-bit` iVXLAN-encapsulated Multi-Pod frames larger than ~1446 tenant bytes while small control/ping traffic passes.',
          isCorrect: true,
          feedback:
            'Confirmed: `1472B` `df-bit` succeeds while `1600B` `df-bit` fails 100% across `IPN-CIRCUIT-BACKUP`.'
        },
        {
          id: 'aci419-h2',
          label: 'OSPF `mtu-ignore` is missing between `ALPHA-SPINE-101` and `IPN-RTR-01`.',
          isCorrect: false,
          feedback:
            'Disproved: OSPF and MP-BGP EVPN are up; `IPN-RTR-01` local `Eth1/10` is `9216`, while the transit backup circuit clamps at `1500B`.'
        },
        {
          id: 'aci419-h3',
          label: '`CON-APP-TO-DB` is missing on `Pod 2` leaves.',
          isCorrect: false,
          feedback:
            'Disproved: traffic worked immediately prior to the failover from `IPN-CIRCUIT-PRIMARY` to `IPN-CIRCUIT-BACKUP`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci419-a1',
            label: 'Escalate P1 to the carrier to restore `>=9150B` (9216B) L2/MPLS MTU on `IPN-CIRCUIT-BACKUP` (mandatory for ACI Multi-Pod iVXLAN), and temporarily lower `fabric` / tenant TCP MSS (`ip tcp mss` or host/LB MSS clamping to `1360`—NOT lowering leaf `Eth` MTU below 9000) or fail critical workloads cleanly to `Pod 1` until `9000B df-bit` passes.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: addresses the carrier backup circuit MTU bottleneck directly while offering safe immediate MSS mitigation without breaking ACI fabric iVXLAN.'
          },
          {
            id: 'aci419-a2',
            label: 'Lower `ALPHA-SPINE-101` and `BETA-SPINE-201` IPN uplink MTU to `1500` bytes.',
            isSafe: false,
            feedback:
              'Dangerous: `1500B` guest frames + `50B` iVXLAN outer header require `>1550B` outer MTU; setting Spine IPN MTU to `1500` still blackholes normal 1500B tenant payloads and risks OSPF/Control issues!'
          },
          {
            id: 'aci419-a3',
            label: 'Shut down `IPN-CIRCUIT-BACKUP` immediately while `IPN-CIRCUIT-PRIMARY` is cut.',
            isSafe: false,
            feedback:
              'Catastrophic: completely isolates `Pod 1` from `Pod 2` including control plane and small flows.'
          }
        ],
        preconditions: [
          'Capture `ping ... packet-size 1600 df-bit` failure vs `1472 df-bit` success with circuit ID for the carrier escalation.',
          'Remember ACI Multi-Pod fabric links require `>=9150B` (or `9216B` on IPN) to accommodate 9000B tenant jumbo + iVXLAN overhead (`~50B`).'
        ],
        riskWarning:
          'Never lower ACI Spine IPN subinterface MTU to `1500`—iVXLAN encapsulation of standard 1500B frames requires `>=1600B` minimum (`9150B` ACI standard) across the IPN.',
        fixCommands:
          '! Carrier escalation: restore MTU >= 9216 on IPN-CIRCUIT-BACKUP\n' +
          '! Temporary edge/host mitigation if SQL/app servers allow TCP MSS tuning (e.g., Linux route metric mss 1360 or LB MSS=1360)\n' +
          '! Verify end-to-end IPN jumbo MTU once carrier clears fault:\n' +
          'IPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 9000 df-bit',
        rollbackCommands:
          '! Remove temporary host/LB TCP MSS 1360 clamp once 9000B df-bit succeeds across IPN-CIRCUIT-BACKUP',
        verificationOutput:
          '# Simulated evidence\n' +
          'IPN-RTR-01# ping 10.255.2.2 source 10.255.2.1 packet-size 9000 df-bit\n' +
          '5 packets transmitted, 5 packets received, 0.00% packet loss\n' +
          '! Inter-Pod SQL and TLS sessions between Pod 1 and Pod 2 resume cleanly',
        preventionSummary:
          'Run automated synthetic `ping ... packet-size 9000 df-bit` probes across BOTH `IPN-CIRCUIT-PRIMARY` and `IPN-CIRCUIT-BACKUP` daily to catch silent carrier MTU regressions before failover.'
      }
    },
    uk: {
      title: 'Міжподові SQL-запити зависають після переходу на резервний канал IPN, хоча OSPF і BGP EVPN активні',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після виведення `IPN-CIRCUIT-PRIMARY` на оптичне обслуговування між `DC-ALPHA` (`Pod 1`) та `DC-BETA` (`Pod 2`) трафік перейшов на `IPN-CIRCUIT-BACKUP`. Underlay OSPF, PIM-BiDir, MP-BGP EVPN та 64-байтні пінги стабільні, проте SQL-запити й TLS-рукостискання `EPG-APP` (`Pod 1`) -> `EPG-DB` (`Pod 2`) повністю зависають.',
        reportedTopology:
          '`ALPHA-SPINE-101` (`10.0.0.101`) <-> `IPN-RTR-01` <-> `IPN-CIRCUIT-BACKUP` <-> `IPN-RTR-02` <-> `BETA-SPINE-201` (`10.1.0.101`).',
        initialConstraints:
          'Не повертайте трафік на `IPN-CIRCUIT-PRIMARY` (триває зварювання оптики) і не вимикайте `df-bit` / jumbo MTU у фабриці ACI.'
      },
      stage2Probes: [
        {
          id: 'aci419-p1',
          label: 'Виконати проби ICMP із `df-bit` (`1472B` vs `1600B`) через `IPN-CIRCUIT-BACKUP` і перевірити MTU інтерфейсу',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `1472B` із `df-bit` проходить, а `1600B` із `df-bit` втрачається на 100%, доводячи обмеження `1500B` на резервному каналі! Інкапсуляція Multi-Pod iVXLAN додає 50+ байтів із `DF=1`, тому повні TCP/SQL-пакети тихо губляться.'
        },
        {
          id: 'aci419-p2',
          label: 'Перевірити сесії OSPF та MP-BGP EVPN на `ALPHA-SPINE-101` через `IPN-RTR-01`',
          analysis:
            'Підтверджує, що малі пакети control plane (`<1500B`) проходять через `IPN-CIRCUIT-BACKUP` без перешкод.'
        },
        {
          id: 'aci419-p3',
          label: 'Перевірити таблицю PIM-BiDir `mroute` на `IPN-RTR-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): малі ARP-кадри вміщуються в `1500B` і працюють; губляться великі iVXLAN-кадри.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci419-h1',
          label: '`IPN-CIRCUIT-BACKUP` обмежує транзитний MTU до `1500B`, тихо відкидаючи інкапсульовані в iVXLAN пакети з `df-bit` понад ~1446 байтів клієнтського навантаження.',
          feedback:
            'Підтверджено: `1472B` з `df-bit` проходить, а `1600B` з `df-bit` має 100% втрат на `IPN-CIRCUIT-BACKUP`.'
        },
        {
          id: 'aci419-h2',
          label: 'Між `ALPHA-SPINE-101` і `IPN-RTR-01` відсутній `mtu-ignore` в OSPF.',
          feedback:
            'Спростовано: OSPF і MP-BGP EVPN уже підняті, а проблема в транзитному каналі провайдера (`1500B`).'
        },
        {
          id: 'aci419-h3',
          label: 'На комутаторах `Pod 2` відсутній контракт `CON-APP-TO-DB`.',
          feedback:
            'Спростовано: до перемикання з `IPN-CIRCUIT-PRIMARY` на `IPN-CIRCUIT-BACKUP` усе працювало.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci419-a1',
            label: 'Ескалювати P1 провайдеру для відновлення MTU `>=9150B` (9216B) на `IPN-CIRCUIT-BACKUP` і тимчасово застосувати MSS clamping (`1360`) на рівні серверів/балансувальників (НЕ знижуючи MTU фабрики) до проходження проби `9000B df-bit`.',
            feedback:
              'Затверджене детерміноване виправлення: усуває обмеження каналу провайдера і дає безпечне тимчасове рішення без руйнування iVXLAN.'
          },
          {
            id: 'aci419-a2',
            label: 'Знизити MTU IPN-інтерфейсів на `ALPHA-SPINE-101` та `BETA-SPINE-201` до `1500` байтів.',
            feedback:
              'Небезпечно: 1500B пакет + 50B iVXLAN заголовок потребують `>1550B`; зниження MTU на spine усе одно вбʼє стандартні пакети клієнтів!'
          },
          {
            id: 'aci419-a3',
            label: 'Негайно вимкнути `IPN-CIRCUIT-BACKUP`, поки тривають роботи на основному каналі.',
            feedback:
              'Катастрофічно: повністю ізолює `Pod 1` від `Pod 2` включно з control plane.'
          }
        ],
        preconditions: [
          'Збережіть результати `ping ... packet-size 1600 df-bit` (втрати) проти `1472 df-bit` (успіх) для тікета провайдеру.',
          'Памʼятайте: стандарт ACI Multi-Pod IPN вимагає `>=9150B` (`9216B` на IPN) під jumbo + iVXLAN.'
        ],
        riskWarning:
          'Ніколи не знижуйте MTU сабінтерфейсів IPN на Spine до `1500` — інкапсуляція iVXLAN стандартного 1500B трафіку потребує мінімум `1600B` (`9150B` за стандартом ACI).',
        preventionSummary:
          'Налаштуйте щоденні синтетичні тести `ping ... packet-size 9000 df-bit` на ОБОХ каналах (`IPN-CIRCUIT-PRIMARY` і `BACKUP`), щоб завчасно виявляти просідання MTU.'
      }
    },
    pl: {
      title: 'Międzypodowe zapytania SQL zawieszają się po przejściu na zapasowe łącze IPN mimo aktywnych OSPF i BGP EVPN',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po wyłączeniu `IPN-CIRCUIT-PRIMARY` do konserwacji optycznej między `DC-ALPHA` (`Pod 1`) a `DC-BETA` (`Pod 2`), ruch przeniósł się na `IPN-CIRCUIT-BACKUP`. Underlay OSPF, PIM-BiDir, MP-BGP EVPN i 64-bajtowe pingi działają poprawnie, lecz zapytania SQL i sesje TLS `EPG-APP` (`Pod 1`) -> `EPG-DB` (`Pod 2`) całkowicie stają.',
        reportedTopology:
          '`ALPHA-SPINE-101` (`10.0.0.101`) <-> `IPN-RTR-01` <-> `IPN-CIRCUIT-BACKUP` <-> `IPN-RTR-02` <-> `BETA-SPINE-201` (`10.1.0.101`).',
        initialConstraints:
          'Nie przełączaj ruchu z powrotem na `IPN-CIRCUIT-PRIMARY` (trwa spawanie światłowodu) i nie wyłączaj `df-bit` / jumbo MTU w fabric ACI.'
      },
      stage2Probes: [
        {
          id: 'aci419-p1',
          label: 'Wykonaj testy ICMP z `df-bit` (`1472B` vs `1600B`) przez `IPN-CIRCUIT-BACKUP` i sprawdź MTU interfejsu',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `1472B` z `df-bit` przechodzi, a `1600B` z `df-bit` ma 100% strat, dowodząc limitu `1500B` na łączu zapasowym! Enkapsulacja Multi-Pod iVXLAN dodaje ponad 50 bajtów z `DF=1`, przez co pełne pakiety TCP/SQL giną bez śladu.'
        },
        {
          id: 'aci419-p2',
          label: 'Sprawdź sesje OSPF i MP-BGP EVPN na `ALPHA-SPINE-101` przez `IPN-RTR-01`',
          analysis:
            'Potwierdza, że małe pakiety sterujące (`<1500B`) przechodzą przez `IPN-CIRCUIT-BACKUP` bez przeszkód.'
        },
        {
          id: 'aci419-p3',
          label: 'Sprawdź wpisy PIM-BiDir `mroute` na `IPN-RTR-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): małe ramki ARP mieszczą się w `1500B` i przechodzą poprawnie; giną większe ramki danych iVXLAN.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci419-h1',
          label: '`IPN-CIRCUIT-BACKUP` wymusza limit MTU tranzytu `1500B`, po cichu odrzucając pakiety iVXLAN z `df-bit` powyżej ~1446 bajtów danych tenanta.',
          feedback:
            'Potwierdzone: `1472B` z `df-bit` przechodzi, natomiast `1600B` z `df-bit` traci 100% pakietów na `IPN-CIRCUIT-BACKUP`.'
        },
        {
          id: 'aci419-h2',
          label: 'Brakuje `mtu-ignore` w OSPF między `ALPHA-SPINE-101` a `IPN-RTR-01`.',
          feedback:
            'Obalone: OSPF i MP-BGP EVPN są aktywne, a ograniczenie leży po stronie łącza tranzytowego operatora (`1500B`).'
        },
        {
          id: 'aci419-h3',
          label: 'Na przełącznikach w `Pod 2` brakuje kontraktu `CON-APP-TO-DB`.',
          feedback:
            'Obalone: ruch działał bez zarzutu tuż przed przełączeniem z `IPN-CIRCUIT-PRIMARY` na `IPN-CIRCUIT-BACKUP`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci419-a1',
            label: 'Zgłoś P1 do operatora w celu przywrócenia MTU `>=9150B` (9216B) na `IPN-CIRCUIT-BACKUP`, a tymczasowo zastosuj przycinanie TCP MSS (`1360`) na poziomie hostów/LB (NIE obniżając MTU fabric) do przejścia testu `9000B df-bit`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa ograniczenie operatora i zapewnia bezpieczne tymczasowe obejście bez psucia iVXLAN.'
          },
          {
            id: 'aci419-a2',
            label: 'Obniż MTU interfejsów IPN na `ALPHA-SPINE-101` i `BETA-SPINE-201` do `1500` bajtów.',
            feedback:
              'Niebezpieczne: 1500B ramka + 50B nagłówka iVXLAN wymaga `>1550B`; ustawienie 1500 na spine nadal odrzuci standardowe pakiety użytkowników!'
          },
          {
            id: 'aci419-a3',
            label: 'Natychmiast wyłącz `IPN-CIRCUIT-BACKUP`, gdy główne łącze jest przecięte.',
            feedback:
              'Katastrofalne: całkowicie odizoluje `Pod 1` od `Pod 2` wraz z płaszczyzną sterowania.'
          }
        ],
        preconditions: [
          'Zabezpiecz wyniki testów `ping ... packet-size 1600 df-bit` vs `1472 df-bit` wraz z ID obwodu dla zgłoszenia P1.',
          'Pamiętaj, że standard ACI Multi-Pod wymaga `>=9150B` (`9216B` na IPN) dla ramek jumbo i narzutu iVXLAN.'
        ],
        riskWarning:
          'Nigdy nie obniżaj MTU podinterfejsów IPN na Spine do `1500` — enkapsulacja iVXLAN standardowego ruchu 1500B wymaga minimum `1600B` (`9150B` według standardu ACI).',
        preventionSummary:
          'Uruchamiaj codziennie automatyczne testy `ping ... packet-size 9000 df-bit` na OBU łączach (`IPN-CIRCUIT-PRIMARY` i `BACKUP`), aby wykryć ciche degradacje MTU przed przełączeniem.'
      }
    }
  });

  // 420. Multi-Pod / Multi-Site: NDO stretched vs site-local conflict isolating DR-GAMMA
  addSim({
    id: 'aci-sim-420',
    en: {
      title: 'DR-GAMMA Stretched EPG-ERP-MFG Workloads Fail External WAN Access After NDO Schema Deploy While DC-ALPHA Works',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'In the `NDO-CLUSTER-01` Multi-Site fabric (`DC-ALPHA` = `Site 1`, `DR-GAMMA` = `Site 3`), `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) is stretched across `Site 1` and `Site 3` via `NDO` template `TMPL-PROD-STRETCHED`. After a schema deploy, `DR-GAMMA` (`Site 3`) loses all WAN connectivity through `GAMMA-BL-305/306` (`L3OUT-GAMMA-WAN`), while `DC-ALPHA` (`Site 1`) works normally and NDO reports a site-local deployment warning on `Site 3`.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> `Site 1` (`DC-ALPHA`, `L3OUT-ALPHA-WAN`) & `Site 3` (`DR-GAMMA`, `GAMMA-BL-305/306`, `L3OUT-GAMMA-WAN`, `BD-ERP-104`).',
        initialConstraints:
          'Do not un-stretch `BD-ERP-104` / `VRF-PROD` or edit `NDO`-managed objects directly inside `APIC-GAMMA-01`.'
      },
      stage2Probes: [
        {
          id: 'aci420-p1',
          label: 'Inspect `NDO-CLUSTER-01` schema `Site 3` site-local template (`BD-ERP-104` -> `L3OUT-GAMMA-WAN` & `l3extOut`), `APIC-GAMMA-01` `fvRsBDToOut`, and `show bgp` on `GAMMA-BL-305`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-GAMMA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-ERP-104"\'\nGAMMA-BL-305# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24\n# NDO-CLUSTER-01 Schema Audit (Site 3 site-local overlay vs stretched template):',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-GAMMA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-ERP-104"\'\n' +
            'No Mos found   [L3OUT-GAMMA-WAN association missing on Site 3!]\n' +
            'GAMMA-BL-305# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24\n' +
            '% BGP routing table entry for 10.104.1.0/24, not found\n' +
            '! NDO Schema Deploy Audit:\n' +
            'Warning: Template TMPL-PROD-STRETCHED deployed BD-ERP-104 with Site 1 L3Out reference (Site 3 TMPL-GAMMA-LOCAL omitted BD-ERP-104 -> L3OUT-GAMMA-WAN mapping & Intersite L3Out enabled flag!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `BD-ERP-104` is stretched in `TMPL-PROD-STRETCHED`, but `NDO` site-local template `TMPL-GAMMA-LOCAL` (`Site 3`) omitted the `BD-ERP-104 -> L3OUT-GAMMA-WAN` association (and/or `Intersite L3Out` + `EXTEPG-GAMMA-WAN` site-local contract mapping). When `TMPL-PROD-STRETCHED` deployed, NDO reconciled `BD-ERP-104` on `APIC-GAMMA-01` and wiped an out-of-band manual `fvRsBDToOut` entry that had been added locally on `APIC-GAMMA-01`!'
        },
        {
          id: 'aci420-p2',
          label: 'Verify ISN MP-BGP EVPN peering between `ALPHA-SPINE-101` (`Site 1`) and `GAMMA-SPINE-301` (`Site 3`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'GAMMA-SPINE-301# show bgp l2vpn evpn summary | grep 10.0',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Neighbor 10.0.0.101 (ALPHA-SPINE-101)  Up/Estab  PfxRcd: 94',
          analysis:
            'Confirms the Multi-Site ISN EVPN control plane between `Site 1` and `Site 3` is healthy; isolation is specific to `Site 3` L3Out association in NDO.'
        },
        {
          id: 'aci420-p3',
          label: 'Check `GAMMA-LEAF-301` local `EPG-ERP-MFG` endpoint `10.104.1.51`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'GAMMA-LEAF-301# show endpoint ip 10.104.1.51',
          simulatedEvidence:
            '# Simulated evidence\n' +
            ' 10.104.1.51   0050.5688.3051   L   Po11   vlan-104',
          analysis:
            'Low-signal detour (+5 min MTTR): `GAMMA-LEAF-301` learns `10.104.1.51` cleanly; external WAN access fails because `L3OUT-GAMMA-WAN` lacks `BD-ERP-104`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci420-h1',
          label: 'NDO `Site 3` site-local template (`TMPL-GAMMA-LOCAL`) omitted the `BD-ERP-104 -> L3OUT-GAMMA-WAN` mapping, so deploying `TMPL-PROD-STRETCHED` reconciled `APIC-GAMMA-01` and removed any un-managed local `fvRsBDToOut`, isolating `DR-GAMMA` from WAN.',
          isCorrect: true,
          feedback:
            'Confirmed: `APIC-GAMMA-01` shows zero `fvRsBDToOut` on `BD-ERP-104`, `GAMMA-BL-305` lacks `10.104.1.0/24`, and NDO schema audit flags the missing `Site 3` local L3Out mapping.'
        },
        {
          id: 'aci420-h2',
          label: 'The Multi-Site ISN link between `DC-ALPHA` and `DR-GAMMA` is down.',
          isCorrect: false,
          feedback:
            'Disproved: `GAMMA-SPINE-301` MP-BGP EVPN to `ALPHA-SPINE-101` is `Up/Estab` (`94` prefixes).'
        },
        {
          id: 'aci420-h3',
          label: '`DR-GAMMA` leaves failed to learn `EPG-ERP-MFG` endpoints.',
          isCorrect: false,
          feedback:
            'Disproved: `GAMMA-LEAF-301` holds `10.104.1.51` locally on `Po11`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci420-a1',
            label: 'Model the `Site 3` site-local `L3OUT-GAMMA-WAN` association (`BD-ERP-104` -> `L3OUT-GAMMA-WAN`) and `EXTEPG-GAMMA-WAN` contract/subnet bindings directly inside the `NDO-CLUSTER-01` `Site 3` site-local template (`TMPL-GAMMA-LOCAL`, keeping `Intersite L3Out` enabled where stretched L3Out reachability is required) and deploy cleanly from `NDO-CLUSTER-01`—never patching directly on `APIC-GAMMA-01`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: restores `BD-ERP-104 -> L3OUT-GAMMA-WAN` declaratively through `NDO-CLUSTER-01` so future schema deployments never wipe `Site 3` WAN routing.'
          },
          {
            id: 'aci420-a2',
            label: 'Recreate `fvRsBDToOut` manually inside `APIC-GAMMA-01` GUI without updating `NDO-CLUSTER-01`.',
            isSafe: false,
            feedback:
              'Violates constraint and causes configuration drift: the very next NDO schema deploy will overwrite and delete the manual `APIC-GAMMA-01` edit again!'
          },
          {
            id: 'aci420-a3',
            label: 'Stretch `L3OUT-ALPHA-WAN` itself across `Site 1` and `Site 3` inside `TMPL-PROD-STRETCHED`.',
            isSafe: false,
            feedback:
              'Invalid ACI Multi-Site model: L3Out physical nodes/interfaces (`Node 115` vs `Node 315`) are inherently site-local objects in NDO and cannot be stretched identically across sites.'
          }
        ],
        preconditions: [
          'Run `NDO` Schema `Import` / `Brownfield Drift Check` first if any other site-local settings on `APIC-GAMMA-01` were added out-of-band before deploying `TMPL-GAMMA-LOCAL`.',
          'Confirm `BD-ERP-104` subnet `10.104.1.1/24` has `scope: public` (`Advertised Externally`) in the NDO stretched template.'
        ],
        riskWarning:
          'Deploying an NDO template overwrites out-of-band manual changes on managed APIC objects; always run NDO Drift/Validate before pushing schema changes to production sites.',
        fixCommands:
          '! 1) In NDO-CLUSTER-01 -> Schema -> TMPL-GAMMA-LOCAL (Site 3 site-local template):\n' +
          '!    - Reference stretched BD-ERP-104 and map Site 3 L3Out: L3OUT-GAMMA-WAN\n' +
          '!    - Ensure EXTEPG-GAMMA-WAN consumes CON-WAN-TO-ERP and Intersite L3Out is enabled if needed\n' +
          '! 2) Validate & Deploy Schema from NDO-CLUSTER-01 (no direct edits on APIC-GAMMA-01)',
        rollbackCommands:
          '! Roll back to prior NDO Schema revision inside NDO-CLUSTER-01 Schema Audit/History if unexpected Site 3 route shift occurs',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-GAMMA-01# moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-ERP-104"\'\n' +
          'dn: uni/tn-TEN-PRODUCTION/BD-BD-ERP-104/rsBDToOut-L3OUT-GAMMA-WAN  state: formed\n' +
          'GAMMA-BL-305# show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD 10.104.1.0/24\n' +
          '*> 10.104.1.0/24  0.0.0.0  32768 ? (Advertised to DR-GAMMA WAN peer)',
        preventionSummary:
          'Lock down `APIC` tenant write access for NDO-managed tenants (`TEN-PRODUCTION`) and enforce NDO-only CI/CD workflows with mandatory pre-deploy Drift Detection.'
      }
    },
    uk: {
      title: 'Розтягнуті сервіси EPG-ERP-MFG у DR-GAMMA втрачають доступ до WAN після деплою схеми NDO при справному DC-ALPHA',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'У Multi-Site фабриці `NDO-CLUSTER-01` (`DC-ALPHA` = `Site 1`, `DR-GAMMA` = `Site 3`) `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) розтягнутий між `Site 1` і `Site 3` через шаблон `TMPL-PROD-STRETCHED`. Після деплою схеми `DR-GAMMA` (`Site 3`) втратив доступ до WAN через `GAMMA-BL-305/306` (`L3OUT-GAMMA-WAN`), тоді як `DC-ALPHA` працює.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> `Site 1` (`DC-ALPHA`, `L3OUT-ALPHA-WAN`) і `Site 3` (`DR-GAMMA`, `GAMMA-BL-305/306`, `L3OUT-GAMMA-WAN`, `BD-ERP-104`).',
        initialConstraints:
          'Не розривайте розтягування `BD-ERP-104` / `VRF-PROD` і не редагуйте керовані NDO обʼєкти напряму на `APIC-GAMMA-01`.'
      },
      stage2Probes: [
        {
          id: 'aci420-p1',
          label: 'Перевірити сайт-локальний шаблон `Site 3` в `NDO-CLUSTER-01`, `fvRsBDToOut` на `APIC-GAMMA-01` і BGP на `GAMMA-BL-305`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): розтягнутий `BD-ERP-104` присутній, але сайт-локальний шаблон `TMPL-GAMMA-LOCAL` (`Site 3`) пропустив асоціацію `BD-ERP-104 -> L3OUT-GAMMA-WAN`. Під час деплою NDO затер ручний локальний запис на `APIC-GAMMA-01`, ізолювавши `DR-GAMMA` від WAN!'
        },
        {
          id: 'aci420-p2',
          label: 'Перевірити MP-BGP EVPN через ISN між `ALPHA-SPINE-101` (`Site 1`) та `GAMMA-SPINE-301` (`Site 3`)',
          analysis:
            'Підтверджує справність ISN control plane між `Site 1` і `Site 3`; проблема локалізована в сайт-локальному L3Out у NDO.'
        },
        {
          id: 'aci420-p3',
          label: 'Перевірити локальний endpoint `10.104.1.51` на `GAMMA-LEAF-301`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): `GAMMA-LEAF-301` чисто вивчає `10.104.1.51`; WAN не працює через відсутність `BD -> L3Out`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci420-h1',
          label: 'Сайт-локальний шаблон `TMPL-GAMMA-LOCAL` (`Site 3`) у NDO не містив привʼязки `BD-ERP-104 -> L3OUT-GAMMA-WAN`, тому деплой `TMPL-PROD-STRETCHED` узгодив `APIC-GAMMA-01` і стер некерований `fvRsBDToOut`, відрізавши `DR-GAMMA` від WAN.',
          feedback:
            'Підтверджено: `APIC-GAMMA-01` не має `fvRsBDToOut` на `BD-ERP-104`, а `GAMMA-BL-305` не бачить `10.104.1.0/24`.'
        },
        {
          id: 'aci420-h2',
          label: 'Міжмайданчиковий лінк ISN між `DC-ALPHA` та `DR-GAMMA` впав.',
          feedback:
            'Спростовано: сесія MP-BGP EVPN на `GAMMA-SPINE-301` перебуває в `Up/Estab` (`94` префікси).'
        },
        {
          id: 'aci420-h3',
          label: 'Комутатори `DR-GAMMA` не вивчили endpoint `EPG-ERP-MFG`.',
          feedback:
            'Спростовано: `GAMMA-LEAF-301` тримає `10.104.1.51` локально на `Po11`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci420-a1',
            label: 'Додати сайт-локальну асоціацію `BD-ERP-104 -> L3OUT-GAMMA-WAN` і привʼязки `EXTEPG-GAMMA-WAN` у шаблон `TMPL-GAMMA-LOCAL` (`Site 3`) на `NDO-CLUSTER-01` та розгорнути схему з NDO без ручних правок на `APIC-GAMMA-01`.',
            feedback:
              'Затверджене детерміноване виправлення: декларативно відновлює `BD-ERP-104 -> L3OUT-GAMMA-WAN` через NDO, запобігаючи перезатиранню при майбутніх деплоях.'
          },
          {
            id: 'aci420-a2',
            label: 'Вручну створити `fvRsBDToOut` у GUI `APIC-GAMMA-01` без оновлення `NDO-CLUSTER-01`.',
            feedback:
              'Порушує обмеження: наступний деплой схеми NDO знову видалить ручне налаштування на `APIC-GAMMA-01`!'
          },
          {
            id: 'aci420-a3',
            label: 'Розтягнути сам `L3OUT-ALPHA-WAN` на `Site 1` і `Site 3` у `TMPL-PROD-STRETCHED`.',
            feedback:
              'Неможливо в моделі ACI Multi-Site: фізичні вузли й інтерфейси L3Out є виключно сайт-локальними обʼєктами в NDO.'
          }
        ],
        preconditions: [
          'Виконайте перевірку дрейфу (`Brownfield Drift Check`) в NDO перед деплоєм `TMPL-GAMMA-LOCAL`, щоб не затерти інші ручні правки.',
          'Перевірте, що `10.104.1.1/24` у розтягнутому шаблоні має `scope: public`.'
        ],
        riskWarning:
          'Деплой шаблону NDO перезаписує ручні позаштатні зміни на керованих APIC — завжди запускайте Drift/Validate до публікації в продакшн.',
        preventionSummary:
          'Обмежте прямий запис у керовані NDO тенанти на локальних APIC і впровадьте перевірку дрейфу конфігурацій перед кожним деплоєм NDO.'
      }
    },
    pl: {
      title: 'Rozciągnięte obciążenia EPG-ERP-MFG w DR-GAMMA tracą dostęp do WAN po wdrożeniu schematu NDO, gdy DC-ALPHA działa',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'W środowisku Multi-Site `NDO-CLUSTER-01` (`DC-ALPHA` = `Site 1`, `DR-GAMMA` = `Site 3`), `EPG-ERP-MFG` (`BD-ERP-104`, `10.104.1.1/24`) jest rozciągnięty między `Site 1` i `Site 3` w szablonie `TMPL-PROD-STRETCHED`. Po wdrożeniu schematu `DR-GAMMA` (`Site 3`) traci całą łączność WAN przez `GAMMA-BL-305/306` (`L3OUT-GAMMA-WAN`), podczas gdy `DC-ALPHA` działa bez zarzutu.',
        reportedTopology:
          '`NDO-CLUSTER-01` (`10.250.0.50`) -> `Site 1` (`DC-ALPHA`, `L3OUT-ALPHA-WAN`) i `Site 3` (`DR-GAMMA`, `GAMMA-BL-305/306`, `L3OUT-GAMMA-WAN`, `BD-ERP-104`).',
        initialConstraints:
          'Nie odpinaj rozciągnięcia `BD-ERP-104` / `VRF-PROD` ani nie modyfikuj obiektów zarządzanych przez NDO bezpośrednio w `APIC-GAMMA-01`.'
      },
      stage2Probes: [
        {
          id: 'aci420-p1',
          label: 'Sprawdź szablon lokalny `Site 3` w `NDO-CLUSTER-01`, `fvRsBDToOut` na `APIC-GAMMA-01` oraz BGP na `GAMMA-BL-305`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): rozciągnięta `BD-ERP-104` istnieje, lecz lokalny szablon `TMPL-GAMMA-LOCAL` (`Site 3`) pominął powiązanie `BD-ERP-104 -> L3OUT-GAMMA-WAN`. Wdrożenie z NDO nadpisało stan `APIC-GAMMA-01` i wykasowało ręcznie dodane lokalne `fvRsBDToOut`, izolując `DR-GAMMA` od WAN!'
        },
        {
          id: 'aci420-p2',
          label: 'Zweryfikuj sesję MP-BGP EVPN przez ISN między `ALPHA-SPINE-101` (`Site 1`) a `GAMMA-SPINE-301` (`Site 3`)',
          analysis:
            'Potwierdza zdrową płaszczyznę sterowania ISN między `Site 1` i `Site 3`; problem dotyczy brakującego L3Out lokalnego dla `Site 3` w NDO.'
        },
        {
          id: 'aci420-p3',
          label: 'Sprawdź lokalny endpoint `10.104.1.51` na `GAMMA-LEAF-301`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): `GAMMA-LEAF-301` uczy się `10.104.1.51` poprawnie; WAN nie działa przez brak `BD -> L3Out`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci420-h1',
          label: 'Lokalny szablon `Site 3` (`TMPL-GAMMA-LOCAL`) w NDO pominął mapowanie `BD-ERP-104 -> L3OUT-GAMMA-WAN`, przez co wdrożenie `TMPL-PROD-STRETCHED` uzgodniło `APIC-GAMMA-01` i usunęło niezarządzane `fvRsBDToOut`, odcinając `DR-GAMMA` od WAN.',
          feedback:
            'Potwierdzone: `APIC-GAMMA-01` nie ma `fvRsBDToOut` w `BD-ERP-104`, a `GAMMA-BL-305` nie posiada trasy `10.104.1.0/24`.'
        },
        {
          id: 'aci420-h2',
          label: 'Łącze międzylokalizacyjne ISN między `DC-ALPHA` a `DR-GAMMA` jest zerwane.',
          feedback:
            'Obalone: MP-BGP EVPN na `GAMMA-SPINE-301` jest `Up/Estab` (`94` prefiksy).'
        },
        {
          id: 'aci420-h3',
          label: 'Przełączniki leaf w `DR-GAMMA` nie nauczyły się endpointów `EPG-ERP-MFG`.',
          feedback:
            'Obalone: `GAMMA-LEAF-301` posiada `10.104.1.51` lokalnie na `Po11`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci420-a1',
            label: 'Zdefiniuj lokalne powiązanie `BD-ERP-104 -> L3OUT-GAMMA-WAN` oraz reguły `EXTEPG-GAMMA-WAN` bezpośrednio w szablonie `TMPL-GAMMA-LOCAL` (`Site 3`) w `NDO-CLUSTER-01` i wdróż schemat z poziomu NDO bez ręcznych zmian na `APIC-GAMMA-01`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: deklaratywnie przywraca `BD-ERP-104 -> L3OUT-GAMMA-WAN` przez NDO, eliminując nadpisanie przy kolejnych wdrożeniach.'
          },
          {
            id: 'aci420-a2',
            label: 'Odtwórz ręcznie `fvRsBDToOut` w GUI `APIC-GAMMA-01` bez aktualizacji `NDO-CLUSTER-01`.',
            feedback:
              'Narusza ograniczenie: kolejne wdrożenie schematu NDO ponownie usunie ręczną zmianę z `APIC-GAMMA-01`!'
          },
          {
            id: 'aci420-a3',
            label: 'Rozciągnij sam obiekt `L3OUT-ALPHA-WAN` na `Site 1` i `Site 3` w `TMPL-PROD-STRETCHED`.',
            feedback:
              'Niezgodne z modelem ACI Multi-Site: węzły i interfejsy L3Out są obiektami ściśle lokalnymi dla danej lokalizacji w NDO.'
          }
        ],
        preconditions: [
          'Uruchom kontrolę dryfu (`Brownfield Drift Check`) w NDO przed wdrożeniem `TMPL-GAMMA-LOCAL`, aby nie nadpisać innych ręcznych zmian.',
          'Upewnij się, że podsieć `10.104.1.1/24` w rozciągniętym szablonie ma `scope: public`.'
        ],
        riskWarning:
          'Wdrożenie szablonu NDO nadpisuje ręczne zmiany na zarządzanych APIC — zawsze uruchamiaj Drift/Validate przed wysłaniem zmian na produkcję.',
        preventionSummary:
          'Ogranicz prawa zapisu do tenantów zarządzanych przez NDO na lokalnych APIC i wymuś potoki CI/CD oparte wyłącznie o NDO z kontrolą dryfu.'
      }
    }
  });

  // 421. Lifecycle & Operations: Upgrade Maintenance Group single-homed blast radius
  addSim({
    id: 'aci-sim-421',
    en: {
      title: 'Scheduled Leaf Firmware Upgrade Drops Dual-Homed vPC ERP Database Cluster Simultaneously',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Ten minutes after an operator launched an automated leaf firmware upgrade job in `DC-ALPHA`, dual-homed `EPG-DB` servers (`10.103.1.25/24`, connected via vPC `IPG-VPC-SRV-LACP` to BOTH `ALPHA-LEAF-101` and `ALPHA-LEAF-102`) went completely offline simultaneously, even though vPC dual-homing was specifically designed to survive rolling upgrades.',
        reportedTopology:
          'ERP DB vPC (`Node 111` `Eth1/10` + `Node 112` `Eth1/10`) -> `ALPHA-LEAF-101` (`Node 111`) & `ALPHA-LEAF-102` (`Node 112`); `maintMaintGrp` / `maintUpgJob`.',
        initialConstraints:
          'Do not power-cycle switches mid-BIOS/FPGA flash; pause remaining upgrade groups safely.'
      },
      stage2Probes: [
        {
          id: 'aci421-p1',
          label: 'Inspect `maintMaintGrp`, `maintRsMgrpp` / `firmwareFwGrp`, and `maintUpgJob` node membership on `APIC-ALPHA-01`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c maintMaintGrp | egrep "dn|adminSt|graceful"\nAPIC-ALPHA-01# moquery -c fabricNodeBlk -f \'fabric.NodeBlk.dn*"MAINT"\' | egrep "dn|from_|to_"\nAPIC-ALPHA-01# moquery -c maintUpgJob | egrep "dn|upgradeStatus|polName"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'dn: uni/fabric/maintgrp-MAINT-GRP-ALPHA-1   graceful: yes\n' +
            'fabricNodeBlk: dn: uni/fabric/maintgrp-MAINT-GRP-ALPHA-1/nodeblk-blk1   from_: 111   to_: 112   [BOTH vPC peers in Group 1!]\n' +
            'maintUpgJob: dn: topology/pod-1/node-111/sys/fwstatuscont/upgjob   upgradeStatus: inprogress\n' +
            'maintUpgJob: dn: topology/pod-1/node-112/sys/fwstatuscont/upgjob   upgradeStatus: inprogress',
          analysis:
            'High-signal isolation (+2 min MTTR): `Node 111` (`ALPHA-LEAF-101`) and `Node 112` (`ALPHA-LEAF-102`)—both halves of the same vPC domain—were placed together inside a single `maintMaintGrp` (`MAINT-GRP-ALPHA-1`, `from_: 111 to_: 112`)! Launching that Maintenance Group rebooted both vPC peers simultaneously, taking down every dual-homed server on `111/112`.'
        },
        {
          id: 'aci421-p2',
          label: 'Check `APIC-ALPHA-01` Upgrade Pre-Check results (`upgradePrecheck` / `compatCat`)',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c maintUpgJob | grep -i -E "precheck|vpc"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            '! Warning ignored during launch: "Both vPC peer nodes 111 and 112 belong to same maintenance group MAINT-GRP-ALPHA-1"',
          analysis:
            'Confirms the APIC pre-check warned about vPC peer co-location in `MAINT-GRP-ALPHA-1`, which was bypassed/overridden.'
        },
        {
          id: 'aci421-p3',
          label: 'Check `APIC-ALPHA-01/02/03` cluster quorum (`acidiag avread`)',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# acidiag avread',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Cluster of 3: 1(active=1), 2(active=1), 3(active=1)',
          analysis:
            'Low-signal detour (+5 min MTTR): APIC cluster is healthy (`APIC-ALPHA-03` sits on `103/104`); the outage is simultaneous reboot of vPC pair `111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci421-h1',
          label: 'Both vPC peer leaves `Node 111` (`ALPHA-LEAF-101`) and `Node 112` (`ALPHA-LEAF-102`) were placed into the same `maintMaintGrp` (`MAINT-GRP-ALPHA-1`), rebooting both sides of `IPG-VPC-SRV-LACP` simultaneously.',
          isCorrect: true,
          feedback:
            'Confirmed: `fabricNodeBlk` places `from_: 111 to_: 112` inside `MAINT-GRP-ALPHA-1`, and `maintUpgJob` shows both `node-111` and `node-112` upgrading simultaneously.'
        },
        {
          id: 'aci421-h2',
          label: 'The `16.0(4c)` leaf firmware image corrupted `IPG-VPC-SRV-LACP` LACP configuration.',
          isCorrect: false,
          feedback:
            'Disproved: both vPC leaves are simply offline rebooting at the exact same moment.'
        },
        {
          id: 'aci421-h3',
          label: '`APIC-ALPHA-01` lost cluster quorum during the upgrade.',
          isCorrect: false,
          feedback:
            'Disproved: `acidiag avread` confirms all 3 APICs are `active=1`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci421-a1',
            label: 'Allow `Node 111` and `Node 112` to finish booting safely without power-cycling mid-flash (and pause any other multi-node Maintenance Groups immediately), verify vPC recovery (`show vpc brief`), then split all ACI leaves strictly into Odd vs Even Maintenance Groups (`MAINT-ODD: 111,113,115` and `MAINT-EVEN: 112,114,116`) with `Graceful Maintenance` (`GIR`) enabled and honor APIC pre-check blocks before upgrading `113/114/115/116`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: avoids bricking switches during flash write, restores `111/112`, and enforces Odd/Even Maintenance Group separation so vPC peers never reboot together.'
          },
          {
            id: 'aci421-a2',
            label: 'Hard power-cycle `Node 112` via PDU while `upgradeStatus: inprogress` to bring it back faster.',
            isSafe: false,
            feedback:
              'Catastrophic: violates constraint and risks corrupting BIOS/FPGA/bootflash firmware, permanently bricking `ALPHA-LEAF-102`.'
          },
          {
            id: 'aci421-a3',
            label: 'Upgrade all spines (`ALPHA-SPINE-101` + `102`) in a single group next to finish faster.',
            isSafe: false,
            feedback:
              'Catastrophic: rebooting all spines simultaneously cuts 100% of inter-leaf fabric forwarding across `Pod 1`.'
          }
        ],
        preconditions: [
          'Wait for both `Node 111` and `Node 112` `maintUpgJob` to report `completeok` and `show vpc brief` / `acidiag fnvread` to show `active` before starting any other group.',
          'Audit single-homed hosts on `Node 113` (`Eth1/5`) and schedule a maintenance notification or drain them before upgrading `MAINT-ODD`, since single-homed ports go down during their leaf reboot regardless of Odd/Even grouping.'
        ],
        riskWarning:
          'Never ignore APIC Upgrade Pre-Check warnings for co-located vPC peers or single-homed APIC/host ports, and never interrupt power during an active `inprogress` switch flash.',
        fixCommands:
          '! 1) Pause remaining upgrade groups if any, and wait for 111/112 to finish cleanly\n' +
          '! 2) Reorganize Maintenance Groups strictly Odd vs Even (vPC & Spine diversity):\n' +
          '!    MAINT-GRP-ODD : nodes 111, 113, 115, 101 (Spine 101) — graceful: yes\n' +
          '!    MAINT-GRP-EVEN: nodes 112, 114, 116, 102 (Spine 102) — graceful: yes\n' +
          'APIC-ALPHA-01# moquery -c maintUpgJob | egrep "dn|upgradeStatus"',
        rollbackCommands:
          '! Only after active flash completes, downgrade via APIC Firmware Group only if post-upgrade software regression is proven',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# acidiag fnvread | grep -E "111|112"\n' +
          '111  1  ALPHA-LEAF-101  SERIAL-FX3-111  10.0.16.64/32  leaf  active\n' +
          '112  1  ALPHA-LEAF-102  SERIAL-FX3-112  10.0.16.65/32  leaf  active\n' +
          'ALPHA-LEAF-101# show vpc brief | head -n 6\n' +
          'vPC domain id: 111  Peer status: peer adjacency formed ok',
        preventionSummary:
          'Lock standard Odd (`111,113,115`) and Even (`112,114,116`) `maintMaintGrp` policies with `Graceful Maintenance` enabled and enforce zero-bypass on APIC Upgrade Pre-Check errors.'
      }
    },
    uk: {
      title: 'Планове оновлення прошивки leaf одночасно поклало двопортовий vPC-кластер баз даних ERP',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Через десять хвилин після запуску автоматичного завдання оновлення прошивки leaf у `DC-ALPHA` двопортові сервери `EPG-DB` (`10.103.1.25/24`, підключені по vPC `IPG-VPC-SRV-LACP` до ОБОХ `ALPHA-LEAF-101` та `ALPHA-LEAF-102`) одночасно втратили звʼязок, хоча vPC проєктувався для переживання почергових оновлень.',
        reportedTopology:
          'vPC БД ERP (`Node 111` `Eth1/10` + `Node 112` `Eth1/10`) -> `ALPHA-LEAF-101` (`Node 111`) і `ALPHA-LEAF-102` (`Node 112`); `maintMaintGrp` / `maintUpgJob`.',
        initialConstraints:
          'Не вимикайте живлення комутаторів під час запису BIOS/FPGA; безпечно зупиніть решту груп оновлення.'
      },
      stage2Probes: [
        {
          id: 'aci421-p1',
          label: 'Перевірити склад `maintMaintGrp`, `fabricNodeBlk` та статус `maintUpgJob` на `APIC-ALPHA-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): обидва vPC-партнери `Node 111` (`ALPHA-LEAF-101`) та `Node 112` (`ALPHA-LEAF-102`) потрапили до однієї групи `MAINT-GRP-ALPHA-1` (`from_: 111 to_: 112`), через що обидва комутатори перезавантажилися одночасно!'
        },
        {
          id: 'aci421-p2',
          label: 'Перевірити результати Upgrade Pre-Check на `APIC-ALPHA-01`',
          analysis:
            'Підтверджує, що APIC попереджав про наявність обох vPC-партнерів в одній групі `MAINT-GRP-ALPHA-1`, але попередження проігнорували.'
        },
        {
          id: 'aci421-p3',
          label: 'Перевірити кворум кластера `APIC-ALPHA-01/02/03` (`acidiag avread`)',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): кластер APIC здоровий; причина — одночасний перезапуск vPC-пари `111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci421-h1',
          label: 'Обидва vPC-партнери `Node 111` (`ALPHA-LEAF-101`) і `Node 112` (`ALPHA-LEAF-102`) опинилися в одній `maintMaintGrp` (`MAINT-GRP-ALPHA-1`), через що обидві сторони `IPG-VPC-SRV-LACP` перезавантажилися одночасно.',
          feedback:
            'Підтверджено: `fabricNodeBlk` містить `from_: 111 to_: 112` у `MAINT-GRP-ALPHA-1`, і `maintUpgJob` оновлює обидва вузли разом.'
        },
        {
          id: 'aci421-h2',
          label: 'Нова прошивка `16.0(4c)` пошкодила налаштування LACP у `IPG-VPC-SRV-LACP`.',
          feedback:
            'Спростовано: обидва комутатори просто одночасно перезавантажуються.'
        },
        {
          id: 'aci421-h3',
          label: '`APIC-ALPHA-01` втратив кворум кластера під час оновлення.',
          feedback:
            'Спростовано: `acidiag avread` підтверджує `active=1` для всіх 3 APIC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci421-a1',
            label: 'Дати `Node 111` і `Node 112` штатно завершити завантаження без зняття живлення (призупинивши решту груп), перевірити відновлення vPC, і розділити всі вузли строго на непарну (`111,113,115`) та парну (`112,114,116`) групи `maintMaintGrp` із `Graceful Maintenance` (`GIR`).',
            feedback:
              'Затверджене детерміноване виправлення: запобігає пошкодженню flash при перепрошивці, відновлює `111/112` і гарантує роздільне оновлення vPC-партнерів.'
          },
          {
            id: 'aci421-a2',
            label: 'Примусово скинути живлення PDU на `Node 112` під час `upgradeStatus: inprogress`.',
            feedback:
              'Катастрофічно: порушує обмеження й може назавжди пошкодити BIOS/FPGA/bootflash на `ALPHA-LEAF-102`.'
          },
          {
            id: 'aci421-a3',
            label: 'Оновити обидва spine (`ALPHA-SPINE-101` + `102`) в одній групі, щоб пришвидшити роботи.',
            feedback:
              'Катастрофічно: одночасне перезавантаження всіх spine повністю зупинить обмін між усіма leaf у `Pod 1`.'
          }
        ],
        preconditions: [
          'Дочекайтеся статусу `completeok` для `Node 111` і `112` та перевірте `show vpc brief` / `acidiag fnvread` до запуску наступних груп.',
          'Перевірте однопортові хости (наприклад, на `Node 113` `Eth1/5`) і попередьте власників про короткий простій під час перезавантаження відповідного leaf.'
        ],
        riskWarning:
          'Ніколи не ігноруйте блокуючі попередження APIC Upgrade Pre-Check щодо пар vPC або однопортових вузлів і не вимикайте живлення під час запису прошивки.',
        preventionSummary:
          'Закріпіть еталонні непарну (`111,113,115`) і парну (`112,114,116`) групи `maintMaintGrp` з увімкненим `Graceful Maintenance` та забороною обходу Pre-Check.'
      }
    },
    pl: {
      title: 'Planowa aktualizacja firmware przełączników leaf jednocześnie wyłączyła dwuportowy klaster baz danych ERP vPC',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Dziesięć minut po uruchomieniu automatycznego zadania aktualizacji firmware leaf w `DC-ALPHA`, dwuportowe serwery `EPG-DB` (`10.103.1.25/24`, wpięte przez vPC `IPG-VPC-SRV-LACP` do OBU `ALPHA-LEAF-101` i `ALPHA-LEAF-102`) jednocześnie straciły łączność, mimo że vPC zaprojektowano z myślą o płynnych aktualizacjach.',
        reportedTopology:
          'vPC BD ERP (`Node 111` `Eth1/10` + `Node 112` `Eth1/10`) -> `ALPHA-LEAF-101` (`Node 111`) i `ALPHA-LEAF-102` (`Node 112`); `maintMaintGrp` / `maintUpgJob`.',
        initialConstraints:
          'Nie odłączaj zasilania przełączników w trakcie flashowania BIOS/FPGA; bezpiecznie wstrzymaj pozostałe grupy aktualizacji.'
      },
      stage2Probes: [
        {
          id: 'aci421-p1',
          label: 'Sprawdź skład `maintMaintGrp`, `fabricNodeBlk` oraz status `maintUpgJob` na `APIC-ALPHA-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): oba węzły jednej pary vPC `Node 111` (`ALPHA-LEAF-101`) i `Node 112` (`ALPHA-LEAF-102`) trafiły do tej samej grupy `MAINT-GRP-ALPHA-1` (`from_: 111 to_: 112`), co spowodowało jednoczesny restart obu przełączników!'
        },
        {
          id: 'aci421-p2',
          label: 'Sprawdź wyniki Upgrade Pre-Check na `APIC-ALPHA-01`',
          analysis:
            'Potwierdza, że APIC ostrzegał o umieszczeniu obu partnerów vPC w tej samej grupie `MAINT-GRP-ALPHA-1`, lecz ostrzeżenie pominięto.'
        },
        {
          id: 'aci421-p3',
          label: 'Sprawdź kworum klastra `APIC-ALPHA-01/02/03` (`acidiag avread`)',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): klaster APIC jest zdrowy; przerwę wywołał jednoczesny restart pary vPC `111/112`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci421-h1',
          label: 'Oba przełączniki vPC `Node 111` (`ALPHA-LEAF-101`) i `Node 112` (`ALPHA-LEAF-102`) zostały umieszczone w tej samej grupie `maintMaintGrp` (`MAINT-GRP-ALPHA-1`), restartując obie strony `IPG-VPC-SRV-LACP` równocześnie.',
          feedback:
            'Potwierdzone: `fabricNodeBlk` obejmuje `from_: 111 to_: 112` w `MAINT-GRP-ALPHA-1`, a `maintUpgJob` aktualizuje oba węzły naraz.'
        },
        {
          id: 'aci421-h2',
          label: 'Nowy obraz firmware `16.0(4c)` uszkodził konfigurację LACP na `IPG-VPC-SRV-LACP`.',
          feedback:
            'Obalone: oba przełączniki po prostu równocześnie się restartują.'
        },
        {
          id: 'aci421-h3',
          label: '`APIC-ALPHA-01` utracił kworum klastra podczas aktualizacji.',
          feedback:
            'Obalone: `acidiag avread` potwierdza `active=1` na wszystkich 3 APIC.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci421-a1',
            label: 'Pozwól `Node 111` i `Node 112` bezpiecznie zakończyć rozruch bez odcinania zasilania (wstrzymując pozostałe grupy), zweryfikuj vPC, a następnie podziel wszystkie węzły ściśle na grupę nieparzystą (`111,113,115`) i parzystą (`112,114,116`) w `maintMaintGrp` z włączonym `Graceful Maintenance` (`GIR`).',
            feedback:
              'Zatwierdzona deterministyczna naprawa: chroni flash przed uszkodzeniem, przywraca `111/112` i wymusza rozdzielne restarty partnerów vPC.'
          },
          {
            id: 'aci421-a2',
            label: 'Zrestartuj siłowo zasilanie PDU na `Node 112` w trakcie `upgradeStatus: inprogress`.',
            feedback:
              'Katastrofalne: narusza ograniczenie i grozi trwałym uszkodzeniem BIOS/FPGA/bootflash na `ALPHA-LEAF-102`.'
          },
          {
            id: 'aci421-a3',
            label: 'Zaktualizuj oba spine (`ALPHA-SPINE-101` + `102`) w jednej grupie, aby szybciej zakończyć okno.',
            feedback:
              'Katastrofalne: jednoczesny restart wszystkich spine całkowicie przetnie ruch międzyleafowy w `Pod 1`.'
          }
        ],
        preconditions: [
          'Zaczekaj aż `Node 111` i `112` osiągną `completeok` i zweryfikuj `show vpc brief` / `acidiag fnvread` przed startem innych grup.',
          'Zidentyfikuj hosty jednolinkowe (np. na `Node 113` `Eth1/5`) i zaplanuj dla nich okno serwisowe, ponieważ stracą łączność na czas restartu swojego leaf.'
        ],
        riskWarning:
          'Nigdy nie ignoruj ostrzeżeń APIC Upgrade Pre-Check o współdzielonych parach vPC lub portach jednolinkowych i nie wyłączaj zasilania w trakcie wgrywania firmware.',
        preventionSummary:
          'Ustandaryzuj nieparzyste (`111,113,115`) i parzyste (`112,114,116`) grupy `maintMaintGrp` z `Graceful Maintenance` oraz zakazem pomijania błędów Pre-Check.'
      }
    }
  });

  // 422. Lifecycle & Operations: GIR node drain leaving orphan ports down
  addSim({
    id: 'aci-sim-422',
    en: {
      title: 'Border Leaf ALPHA-BL-106 Remains Traffic-Isolated After Planned Hardware Maintenance Window Ends',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Operations drained `ALPHA-BL-106` (`Node 116`) using Graceful Insertion and Removal (`GIR` / Maintenance Mode) to swap a failed fan tray. After replacing the fan tray and declaring the hardware healthy, `ALPHA-BL-106` still rejects `L3OUT-WAN-BGP` peering, shows `adminSt` / `maintMode` anomalies, and single-homed access ports stay down.',
        reportedTopology:
          '`APIC-ALPHA-01` -> `ALPHA-BL-106` (`Node 116`, `Eth1/47` to `WAN-RTR-02`, `Eth1/49-50` to `ALPHA-SPINE-101/102`), `maintMaintP` / `fabricRsOosPath`.',
        initialConstraints:
          'Do not reboot `ALPHA-BL-106` blindly or pull `ALPHA-BL-105` offline while `106` is isolated.'
      },
      stage2Probes: [
        {
          id: 'aci422-p1',
          label: 'Inspect `maintNodeInMaint`, `fabricNode` `nodeRole`/`operSt`, and `show bgp` / `show interface` isolation state on `APIC-ALPHA-01` & `ALPHA-BL-106`',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'APIC-ALPHA-01# moquery -c maintNodeInMaint | egrep "dn|adminSt|status"\nAPIC-ALPHA-01# acidiag fnvread | grep 116\nALPHA-BL-106# show interface eth1/47 brief\nALPHA-BL-106# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'APIC-ALPHA-01# moquery -c maintNodeInMaint | egrep "dn|adminSt|status"\n' +
            'dn: uni/fabric/nodeinmaint-116   adminSt: maint   [Node 116 still in Maintenance Mode / GIR!]\n' +
            'APIC-ALPHA-01# acidiag fnvread | grep 116\n' +
            '116  1  ALPHA-BL-106  SERIAL-FX3-116  10.0.16.70/32  leaf  in-maintenance\n' +
            'ALPHA-BL-106# show interface eth1/47 brief\n' +
            'Eth1/47  --  eth  routed  down  Admin-Down (GIR isolated)  none\n' +
            'ALPHA-BL-106# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD\n' +
            'Neighbor 172.16.254.9  AdminShut (GIR drain)',
          analysis:
            'High-signal isolation (+2 min MTTR): the operator removed the fan-tray fault and forgot to return `Node 116` from `GIR` (`maintNodeInMaint` still exists / `adminSt: maint`, `fnvread: in-maintenance`), leaving `Eth1/47`, spine links/IS-IS overload, and BGP `AdminShut` drained!'
        },
        {
          id: 'aci422-p2',
          label: 'Verify physical fan tray health (`eqptFt`) on `ALPHA-BL-106`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'ALPHA-BL-106# show environment fan | head -n 8',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Fan1: Ok  Fan2: Ok  Fan3: Ok  Fan4: Ok',
          analysis:
            'Confirms the hardware fan tray replacement succeeded and `Node 116` is physically ready to exit GIR.'
        },
        {
          id: 'aci422-p3',
          label: 'Inspect `L3OUT-WAN-BGP` `fvRsBDToOut` and `EXTEPG-CORP-WAN` policies in `APIC-ALPHA-01`',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c l3extOut -f \'l3ext.Out.name=="L3OUT-WAN-BGP"\' | grep name',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'name: L3OUT-WAN-BGP',
          analysis:
            'Low-signal detour (+5 min MTTR): L3Out logical policy was never deleted; the node itself is still administratively drained in GIR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci422-h1',
          label: '`ALPHA-BL-106` (`Node 116`) was never brought out of `GIR` Maintenance Mode (`maintNodeInMaint` / `fnvread: in-maintenance`), keeping `Eth1/47` and BGP `AdminShut`.',
          isCorrect: true,
          feedback:
            'Confirmed: `maintNodeInMaint` shows `nodeinmaint-116` in `maint` and `acidiag fnvread` shows `in-maintenance`.'
        },
        {
          id: 'aci422-h2',
          label: 'The replacement fan tray failed hardware verification and forced ACI to shut down `Eth1/47`.',
          isCorrect: false,
          feedback:
            'Disproved: `show environment fan` reports all fans `Ok`.'
        },
        {
          id: 'aci422-h3',
          label: '`WAN-RTR-02` deleted the BGP neighbor configuration for `172.16.254.10`.',
          isCorrect: false,
          feedback:
            'Disproved: `ALPHA-BL-106` itself holds `Eth1/47` in `Admin-Down (GIR isolated)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci422-a1',
            label: 'Confirm `ALPHA-BL-106` hardware/cooling is healthy and bring `Node 116` cleanly back `In-Service` by removing `Node 116` from `GIR` / Maintenance Mode (`maintMaintGrp` / `Remove From Maintenance Mode` in APIC Fabric -> Inventory -> Pod 1 -> Node 116), verifying `fnvread` transitions to `active`, `Eth1/47` comes `up`, and BGP re-establishes without orphan `Admin-Down` ports.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: cleanly reverses the GIR drain so IS-IS overload clears, `Eth1/47` unshuts, and `L3OUT-WAN-BGP` converges back onto `ALPHA-BL-106` smoothly.'
          },
          {
            id: 'aci422-a2',
            label: 'Apply manual `no shutdown` via NX-OS CLI on `ALPHA-BL-106` `Eth1/47` while leaving `Node 116` in `maint` mode.',
            isSafe: false,
            feedback:
              'Ineffective and risky: APIC GIR overrides port state (`maintNodeInMaint`) and keeps the spine IS-IS overload bit / fabric drain active.'
          },
          {
            id: 'aci422-a3',
            label: 'Decommission `Node 116` from APIC Fabric Membership and re-register it as a brand-new node.',
            isSafe: false,
            feedback:
              'Destructive and unnecessary: wipes `Node 116` TEP/policies when simply exiting GIR Maintenance Mode takes seconds.'
          }
        ],
        preconditions: [
          'Verify `show environment fan` and `show module` on `ALPHA-BL-106` report 100% healthy hardware before exiting GIR.',
          'Check `fabricRsOosPath` (out-of-service interface overrides) in case any single port was also manually blacklisted separately from node GIR.'
        ],
        riskWarning:
          'Exiting GIR immediately re-advertises `ALPHA-BL-106` (`L3OUT-WAN-BGP`) to `WAN-RTR-02`; monitor BGP convergence for 60s to confirm clean ECMP without packet loss.',
        fixCommands:
          '! Bring Node 116 out of GIR Maintenance Mode via APIC REST API (or GUI: Remove From Maintenance Mode):\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/fabric/maintgrp-MAINT-GIR-116.json \\\n' +
          '  -d \'{"maintMaintGrp":{"attributes":{"adminSt":"untriggered"}}}\'\n' +
          '! Remove node from maintNodeInMaint / maintMaintP if still pinned:\n' +
          'APIC-ALPHA-01# moquery -c fabricRsOosPath -f \'fabric.RsOosPath.dn*"paths-116"\'',
        rollbackCommands:
          '! Re-trigger GIR drain immediately if hardware fault reoccurs:\n' +
          'icurl -s -X POST http://127.0.0.1:7777/api/mo/uni/fabric/maintgrp-MAINT-GIR-116.json \\\n' +
          '  -d \'{"maintMaintGrp":{"attributes":{"adminSt":"triggered"}}}\'',
        verificationOutput:
          '# Simulated evidence\n' +
          'APIC-ALPHA-01# acidiag fnvread | grep 116\n' +
          '116  1  ALPHA-BL-106  SERIAL-FX3-116  10.0.16.70/32  leaf  active\n' +
          'ALPHA-BL-106# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD\n' +
          'Neighbor 172.16.254.9  AS 65500  Up/Estab  PfxRcd: 48',
        preventionSummary:
          'Require an explicit post-maintenance `acidiag fnvread` (`all nodes active`) and `moquery -c maintNodeInMaint` (`0 entries`) sign-off step before closing every hardware maintenance ticket.'
      }
    },
    uk: {
      title: 'Border Leaf ALPHA-BL-106 залишається ізольованим від трафіку після завершення планового вікна апаратного обслуговування',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Інженери вивели `ALPHA-BL-106` (`Node 116`) у режим Graceful Insertion and Removal (`GIR` / Maintenance Mode) для заміни несправного модуля вентиляторів. Після заміни та перевірки обладнання `ALPHA-BL-106` усе ще не піднімає піринг `L3OUT-WAN-BGP`, а порти доступу та аплінки лишаються ізольованими.',
        reportedTopology:
          '`APIC-ALPHA-01` -> `ALPHA-BL-106` (`Node 116`, `Eth1/47` до `WAN-RTR-02`, `Eth1/49-50` до `ALPHA-SPINE-101/102`), `maintMaintP` / `fabricRsOosPath`.',
        initialConstraints:
          'Не перезавантажуйте `ALPHA-BL-106` наосліп і не вимикайте `ALPHA-BL-105`, поки `106` ізольований.'
      },
      stage2Probes: [
        {
          id: 'aci422-p1',
          label: 'Перевірити `maintNodeInMaint`, `acidiag fnvread` для `Node 116` та стан `Eth1/47` / BGP на `ALPHA-BL-106`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): після заміни вентилятора `Node 116` забули вивести з `GIR` (`maintNodeInMaint` досі існує, `fnvread` показує `in-maintenance`), через що `Eth1/47` стоїть в `Admin-Down (GIR isolated)`, а BGP перебуває в `AdminShut`.'
        },
        {
          id: 'aci422-p2',
          label: 'Перевірити стан системи охолодження (`show environment fan`) на `ALPHA-BL-106`',
          analysis:
            'Підтверджує, що заміна вентиляторів пройшла успішно й комутатор готовий до повернення в роботу.'
        },
        {
          id: 'aci422-p3',
          label: 'Перевірити конфігурацію `L3OUT-WAN-BGP` на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): логічна політика L3Out не видалялася; вузол просто досі адміністративно виведений у GIR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci422-h1',
          label: '`ALPHA-BL-106` (`Node 116`) не вивели з режиму `GIR` Maintenance Mode (`maintNodeInMaint` / `fnvread: in-maintenance`), що утримує `Eth1/47` і BGP у стані `AdminShut`.',
          feedback:
            'Підтверджено: `maintNodeInMaint` показує `nodeinmaint-116` у `maint`, а `acidiag fnvread` — `in-maintenance`.'
        },
        {
          id: 'aci422-h2',
          label: 'Новий блок вентиляторів не пройшов діагностику й змусив ACI погасити `Eth1/47`.',
          feedback:
            'Спростовано: `show environment fan` показує всі вентилятори у стані `Ok`.'
        },
        {
          id: 'aci422-h3',
          label: '`WAN-RTR-02` видалив налаштування BGP-сусіда для `172.16.254.10`.',
          feedback:
            'Спростовано: сам `ALPHA-BL-106` тримає `Eth1/47` в `Admin-Down (GIR isolated)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci422-a1',
            label: 'Перевірити справність охолодження на `ALPHA-BL-106` і повернути `Node 116` у статус `In-Service` (вивести з `GIR` / Maintenance Mode в APIC), переконавшись, що `fnvread` перейшов у `active`, `Eth1/47` піднявся та BGP відновився без завислих `Admin-Down` портів.',
            feedback:
              'Затверджене детерміноване виправлення: чисто завершує процедуру GIR, знімаючи IS-IS overload та повертаючи `L3OUT-WAN-BGP` у роботу.'
          },
          {
            id: 'aci422-a2',
            label: 'Виконати `no shutdown` вручну в NX-OS CLI на `ALPHA-BL-106` `Eth1/47`, залишивши `Node 116` у `maint`.',
            feedback:
              'Неефективно: APIC GIR примусово тримає ізоляцію вузла та біт overload у IS-IS.'
          },
          {
            id: 'aci422-a3',
            label: 'Вивести `Node 116` з Fabric Membership і зареєструвати його заново.',
            feedback:
              'Руйнівно й зайво: вихід із GIR Maintenance Mode займає секунди без стирання політик вузла.'
          }
        ],
        preconditions: [
          'Переконайтеся, що `show environment fan` та `show module` на `ALPHA-BL-106` не мають апаратних помилок.',
          'Перевірте `fabricRsOosPath` на випадок, якщо якийсь порт також вивели з експлуатації окремо від GIR.'
        ],
        riskWarning:
          'Вихід із GIR одразу повертає анонси `ALPHA-BL-106` (`L3OUT-WAN-BGP`) на `WAN-RTR-02`; проконтролюйте збіжність BGP протягом 60 секунд.',
        preventionSummary:
          'Додайте обовʼязкову фінальну перевірку `acidiag fnvread` (усі вузли `active`) і `moquery -c maintNodeInMaint` (`0 записів`) до закриття будь-якого тікета з обслуговування.'
      }
    },
    pl: {
      title: 'Border Leaf ALPHA-BL-106 pozostaje odizolowany od ruchu po zakończeniu planowanego okna konserwacji sprzętowej',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Zespół zdrenował `ALPHA-BL-106` (`Node 116`) za pomocą Graceful Insertion and Removal (`GIR` / Maintenance Mode), aby wymienić uszkodzony moduł wentylatorów. Po wymianie i potwierdzeniu sprawności sprzętu `ALPHA-BL-106` nadal odrzuca sesję `L3OUT-WAN-BGP`, a porty dostępowe i uplinki pozostają odizolowane.',
        reportedTopology:
          '`APIC-ALPHA-01` -> `ALPHA-BL-106` (`Node 116`, `Eth1/47` do `WAN-RTR-02`, `Eth1/49-50` do `ALPHA-SPINE-101/102`), `maintMaintP` / `fabricRsOosPath`.',
        initialConstraints:
          'Nie restartuj `ALPHA-BL-106` w ciemno ani nie wyłączaj `ALPHA-BL-105`, dopóki `106` jest odizolowany.'
      },
      stage2Probes: [
        {
          id: 'aci422-p1',
          label: 'Sprawdź `maintNodeInMaint`, `acidiag fnvread` dla `Node 116` oraz stan `Eth1/47` / BGP na `ALPHA-BL-106`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): po wymianie wentylatora zapomniano wyprowadzić `Node 116` z trybu `GIR` (`maintNodeInMaint` nadal istnieje, `fnvread` raportuje `in-maintenance`), przez co `Eth1/47` ma status `Admin-Down (GIR isolated)`, a BGP jest w `AdminShut`.'
        },
        {
          id: 'aci422-p2',
          label: 'Sprawdź kondycję wentylatorów (`show environment fan`) na `ALPHA-BL-106`',
          analysis:
            'Potwierdza pomyślną wymianę modułu chłodzenia i gotowość przełącznika do powrotu do pracy.'
        },
        {
          id: 'aci422-p3',
          label: 'Sprawdź konfigurację `L3OUT-WAN-BGP` w `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): logiczna polityka L3Out nie została usunięta; węzeł jest po prostu nadal zdrenowany w GIR.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci422-h1',
          label: '`ALPHA-BL-106` (`Node 116`) nie został wyprowadzony z trybu `GIR` Maintenance Mode (`maintNodeInMaint` / `fnvread: in-maintenance`), utrzymując `Eth1/47` i BGP w stanie `AdminShut`.',
          feedback:
            'Potwierdzone: `maintNodeInMaint` pokazuje `nodeinmaint-116` jako `maint`, a `acidiag fnvread` raportuje `in-maintenance`.'
        },
        {
          id: 'aci422-h2',
          label: 'Zastępczy moduł wentylatorów nie przeszedł diagnostyki i wymusił wyłączenie `Eth1/47`.',
          feedback:
            'Obalone: `show environment fan` wskazuje wszystkie wentylatory jako `Ok`.'
        },
        {
          id: 'aci422-h3',
          label: '`WAN-RTR-02` usunął konfigurację sąsiada BGP dla `172.16.254.10`.',
          feedback:
            'Obalone: sam `ALPHA-BL-106` utrzymuje `Eth1/47` w stanie `Admin-Down (GIR isolated)`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci422-a1',
            label: 'Potwierdź sprawność chłodzenia na `ALPHA-BL-106` i przywróć `Node 116` do stanu `In-Service` (wyłączając `GIR` / Maintenance Mode w APIC), weryfikując przejście `fnvread` na `active`, podniesienie `Eth1/47` oraz odnowienie BGP bez osieroconych portów `Admin-Down`.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: czysto kończy procedurę GIR, usuwa bit przeciążenia IS-IS i przywraca ruch `L3OUT-WAN-BGP`.'
          },
          {
            id: 'aci422-a2',
            label: 'Wykonaj ręcznie `no shutdown` w CLI NX-OS na `ALPHA-BL-106` `Eth1/47`, zostawiając `Node 116` w trybie `maint`.',
            feedback:
              'Nieskuteczne: APIC GIR nadal wymusza izolację węzła i utrzymuje drenaż fabric.'
          },
          {
            id: 'aci422-a3',
            label: 'Usuń `Node 116` z APIC Fabric Membership i zarejestruj go jako nowe urządzenie.',
            feedback:
              'Destrukcyjne i zbędne: wyjście z trybu GIR zajmuje sekundy bez kasowania polityk węzła.'
          }
        ],
        preconditions: [
          'Zweryfikuj brak błędów w `show environment fan` oraz `show module` na `ALPHA-BL-106`.',
          'Sprawdź `fabricRsOosPath`, aby wykluczyć ręczne wyłączenie pojedynczych portów niezależne od GIR.'
        ],
        riskWarning:
          'Wyjście z GIR natychmiast wznawia ogłoszenia `ALPHA-BL-106` (`L3OUT-WAN-BGP`) do `WAN-RTR-02`; obserwuj zbieżność BGP przez 60 sekund.',
        preventionSummary:
          'Wymagaj końcowego potwierdzenia `acidiag fnvread` (wszystkie węzły `active`) oraz `moquery -c maintNodeInMaint` (`0 wpisów`) przed zamknięciem każdego zgłoszenia serwisowego.'
      }
    }
  });

  // 423. Lifecycle & Operations: APIC snapshot rollback cannot restore external BGP peer / physical SFP fault
  addSim({
    id: 'aci-sim-423',
    en: {
      title: 'APIC Config Snapshot Rollback Fails to Restore Downed L3OUT-WAN-BGP Link After Border Leaf Optic Swap',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'After an emergency transceiver swap on `ALPHA-BL-105` `Eth1/47` (`100G` QSFP28 link to `WAN-RTR-01`) and an engineer\'s subsequent attempt to "fix" the downed `L3OUT-WAN-BGP` peering by rolling back an `APIC` configuration snapshot from yesterday, `L3OUT-WAN-BGP` remains down (`NoCarrier` / `BGP Idle`), and rolling back the snapshot even reverted an unrelated `EPG-WEB` port change.',
        reportedTopology:
          '`ALPHA-BL-105` (`Node 115`, `Eth1/47`) <-> `WAN-RTR-01` (`Te0/0/1`, `172.16.254.1`); `APIC-ALPHA-01` Config Snapshot Rollback.',
        initialConstraints:
          'Stop blindly rolling back APIC snapshots; preserve unrelated tenant changes and isolate why `Eth1/47` stays down.'
      },
      stage2Probes: [
        {
          id: 'aci423-p1',
          label: 'Inspect `show interface eth1/47 transceiver details` (`DOM Rx/Tx`), `show interface eth1/47`, and `WAN-RTR-01` peer port status vs APIC rollback audit',
          signal: 'high',
          mttrDeltaMin: 2,
          command: 'ALPHA-BL-105# show interface eth1/47 | include Ethernet|down|SFP\nALPHA-BL-105# show interface eth1/47 transceiver details\nWAN-RTR-01# show interfaces Te0/0/1 | include line protocol|Rx Power',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'ALPHA-BL-105# show interface eth1/47 | include Ethernet|down|SFP\n' +
            'Ethernet1/47 is down (Link not connected / No-signal)\n' +
            'ALPHA-BL-105# show interface eth1/47 transceiver details\n' +
            '  type is QSFP-100G-LR4   Tx Power: -1.4 dBm   Rx Power: -40.0 dBm (LOS - Low Alarm!)\n' +
            'WAN-RTR-01# show interfaces Te0/0/1\n' +
            '  TenGigE/100G Te0/0/1 is administratively down, line protocol is down  (or mismatched SR4 850nm vs LR4 1310nm optic!)',
          analysis:
            'High-signal isolation (+2 min MTTR): `ALPHA-BL-105` `Eth1/47` has a `QSFP-100G-LR4` (`1310nm`) optic reading `Rx Power: -40.0 dBm (LOS)` because `WAN-RTR-01` `Te0/0/1` is `administratively down` / mismatched `SR4` optic! An APIC configuration snapshot rollback ONLY restores APIC\'s internal logical policy database (`MIT`)—it can NEVER fix a physical Layer 1 optical `LOS`, optic type mismatch, or remote external `WAN-RTR-01` interface/BGP state.'
        },
        {
          id: 'aci423-p2',
          label: 'Check `L3OUT-WAN-BGP` logical config (`l3extOut`, `bgpPeerP`) on `APIC-ALPHA-01`',
          signal: 'medium',
          mttrDeltaMin: 3,
          command: 'APIC-ALPHA-01# moquery -c bgpPeerP -f \'bgp.PeerP.dn*"L3OUT-WAN-BGP"\' | egrep "addr|asn|adminSt"',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'addr: 172.16.254.1/32   asn: 65500   adminSt: enabled',
          analysis:
            'Confirms the APIC logical BGP policy was valid all along; rolling back snapshots altered unrelated tenant MOs without affecting Layer 1.'
        },
        {
          id: 'aci423-p3',
          label: 'Inspect `APIC-ALPHA-01` `configRollback` audit log to see what changed',
          signal: 'low',
          mttrDeltaMin: 5,
          command: 'APIC-ALPHA-01# moquery -c aaaModLR | head -n 10',
          simulatedEvidence:
            '# Simulated evidence\n' +
            'Rollback reverted EPG-WEB static path binding added 4 hours ago!',
          analysis:
            'Low-signal detour (+5 min MTTR): confirms the snapshot rollback caused collateral tenant drift without touching `Eth1/47` physical state.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci423-h1',
          label: 'The `L3OUT-WAN-BGP` outage is a Layer 1 physical/external peer issue (`Eth1/47` `Rx Power: -40.0 dBm LOS`, `WAN-RTR-01` `Te0/0/1` `admin down` / optic mismatch), which an APIC config snapshot rollback cannot remediate and which caused collateral rollback of unrelated tenant edits.',
          isCorrect: true,
          feedback:
            'Confirmed: `Eth1/47` reports `QSFP-100G-LR4` `Rx Power: -40.0 dBm (LOS)` and `WAN-RTR-01` `Te0/0/1` is `administratively down` / mismatched; APIC snapshots only manage APIC MIT policy, not Layer 1 optics or external routers.'
        },
        {
          id: 'aci423-h2',
          label: 'Yesterday\'s APIC snapshot lacked `L3OUT-WAN-BGP` BGP neighbor `172.16.254.1`.',
          isCorrect: false,
          feedback:
            'Disproved: `bgpPeerP` for `172.16.254.1` (`AS 65500`) is `enabled` in the snapshot.'
        },
        {
          id: 'aci423-h3',
          label: '`APIC-ALPHA-01` needs a full fabric reload to activate the rolled-back snapshot.',
          isCorrect: false,
          feedback:
            'Disproved: APIC snapshots apply immediately without reload, and no software rollback can fix a dark fiber / admin-down external router port.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci423-a1',
            label: 'Stop snapshot rollbacks immediately, re-apply the valid tenant `EPG-WEB` change cleanly (from Git/change log), coordinate with WAN/DC Field Ops to match identical `100G` optics (`LR4` <-> `LR4` or `SR4` <-> `SR4`, clean fiber patch) and bring `WAN-RTR-01` `Te0/0/1` `no shutdown`, then verify `DOM Rx Power` (`-2 to -5 dBm`), `Eth1/47` `up`, and BGP `Established`.',
            isSafe: true,
            feedback:
              'Approved deterministic fix: resolves the real Layer 1 / external-router fault directly and restores the inadvertently reverted `EPG-WEB` policy without further destructive rollbacks.'
          },
          {
            id: 'aci423-a2',
            label: 'Roll back an even older APIC snapshot from 30 days ago across the entire fabric.',
            isSafe: false,
            feedback:
              'Catastrophic: wipes a month of production tenant/access changes across `DC-ALPHA` while `Eth1/47` remains dark at Layer 1!'
          },
          {
            id: 'aci423-a3',
            label: 'Force `speed 100G` and `no negotiate auto` on `ALPHA-BL-105` `Eth1/47` without checking optic type or `WAN-RTR-01`.',
            isSafe: false,
            feedback:
              'Ineffective: forcing speed does not overcome `Rx -40.0 dBm` optical `LOS` or an `administratively down` external port.'
          }
        ],
        preconditions: [
          'Take a current APIC config backup (`configExportP`) before repairing the collaterally reverted `EPG-WEB` policy.',
          'Verify exact transceiver part numbers (`QSFP-100G-LR4` vs `SR4`), fiber type (`SMF` vs `MMF`), and polarity on both `ALPHA-BL-105` and `WAN-RTR-01`.'
        ],
        riskWarning:
          'APIC configuration snapshot rollbacks are global/tenant-wide MIT operations that revert ALL intervening policy changes—never use an APIC snapshot rollback to troubleshoot a Layer 1 optical alarm or external router state.',
        fixCommands:
          '! 1) Verify optic match & bring up WAN-RTR-01 Te0/0/1:\n' +
          'WAN-RTR-01(config)# interface Te0/0/1\n' +
          'WAN-RTR-01(config-if)# no shutdown\n' +
          '! 2) Re-apply the reverted EPG-WEB static path change from Git/IaC diff on APIC-ALPHA-01\n' +
          '! 3) Verify DOM Rx Power and L3OUT-WAN-BGP recovery:\n' +
          'ALPHA-BL-105# show interface eth1/47 transceiver details',
        rollbackCommands:
          '! If optical mismatch (LR4 vs SR4) persists after no shutdown, keep Te0/0/1 shut while replacing mismatched QSFP28/fiber patch',
        verificationOutput:
          '# Simulated evidence\n' +
          'ALPHA-BL-105# show interface eth1/47 transceiver details\n' +
          '  type is QSFP-100G-LR4   Tx Power: -1.4 dBm   Rx Power: -2.6 dBm (Normal)\n' +
          'ALPHA-BL-105# show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD\n' +
          'Neighbor 172.16.254.1  AS 65500  Up/Estab  PfxRcd: 48',
        preventionSummary:
          'Mandate Layer 1 DOM (`show interface transceiver details`) + external peer checks before any configuration rollback, and store APIC config diffs in Git rather than relying on whole-fabric snapshot rollbacks.'
      }
    },
    uk: {
      title: 'Відкат знімка конфігурації APIC не відновлює лінк L3OUT-WAN-BGP після заміни оптики на Border Leaf',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Після аварійної заміни трансивера на `ALPHA-BL-105` `Eth1/47` (`100G` QSFP28 до `WAN-RTR-01`) та спроби інженера "виправити" падіння `L3OUT-WAN-BGP` відкатом вчорашнього знімка конфігурації `APIC`, піринг залишається в `down`, а відкат ще й скасував неповʼязану зміну порту в `EPG-WEB`.',
        reportedTopology:
          '`ALPHA-BL-105` (`Node 115`, `Eth1/47`) <-> `WAN-RTR-01` (`Te0/0/1`, `172.16.254.1`); відкат знімка `APIC-ALPHA-01`.',
        initialConstraints:
          'Припиніть сліпі відкати знімків APIC; збережіть неповʼязані зміни тенантів і встановіть, чому `Eth1/47` залишається в `down`.'
      },
      stage2Probes: [
        {
          id: 'aci423-p1',
          label: 'Перевірити `show interface eth1/47 transceiver details` (`DOM Rx/Tx`) та стан порту на `WAN-RTR-01`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): `Eth1/47` має оптику `QSFP-100G-LR4` із сигналом `Rx Power: -40.0 dBm (LOS)`, тому що `WAN-RTR-01` `Te0/0/1` перебуває в `administratively down` або має несумісну оптику `SR4`! Відкат знімка APIC стосується лише логічної бази `MIT` і не здатен усунути фізичний `LOS` чи стан зовнішнього маршрутизатора.'
        },
        {
          id: 'aci423-p2',
          label: 'Перевірити логічну конфігурацію `L3OUT-WAN-BGP` (`bgpPeerP`) на `APIC-ALPHA-01`',
          analysis:
            'Підтверджує, що логічна політика BGP в APIC була справною весь час; відкат лише збив сторонні зміни в `EPG-WEB`.'
        },
        {
          id: 'aci423-p3',
          label: 'Перевірити журнал змін `aaaModLR` після відкату знімка на `APIC-ALPHA-01`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): показує побічний збій для `EPG-WEB`, не впливаючи на фізичний порт `Eth1/47`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci423-h1',
          label: 'Падіння `L3OUT-WAN-BGP` є фізичною/зовнішньою проблемою L1 (`Eth1/47` `Rx: -40.0 dBm LOS`, порт `WAN-RTR-01` у `admin down` або невідповідна оптика), яку неможливо виправити відкатом знімка APIC і яка спричинила побічний відкат змін тенанта.',
          feedback:
            'Підтверджено: `Eth1/47` показує `LOS (-40.0 dBm)`, а `WAN-RTR-01` `Te0/0/1` у `administratively down`.'
        },
        {
          id: 'aci423-h2',
          label: 'У вчорашньому знімку APIC був відсутній BGP-сусід `172.16.254.1`.',
          feedback:
            'Спростовано: `bgpPeerP` для `172.16.254.1` (`AS 65500`) увімкнений.'
        },
        {
          id: 'aci423-h3',
          label: 'Потрібне повне перезавантаження фабрики для застосування відкату.',
          feedback:
            'Спростовано: відкат застосовується без перезавантаження й не лікує відсутність оптичного сигналу.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci423-a1',
            label: 'Припинити відкати знімків, відновити скасовану зміну `EPG-WEB` із Git/журналу, узгодити з командою WAN заміну/збіг `100G` оптики (`LR4 <-> LR4`) і виконати `no shutdown` на `WAN-RTR-01` `Te0/0/1`, перевіривши `DOM Rx Power` та відновлення BGP.',
            feedback:
              'Затверджене детерміноване виправлення: усуває реальну фізичну причину L1 та відновлює випадково відкочені політики `EPG-WEB`.'
          },
          {
            id: 'aci423-a2',
            label: 'Відкотити старіший знімок APIC 30-денної давнини на всю фабрику.',
            feedback:
              'Катастрофічно: зітре місяць робочих змін по всьому `DC-ALPHA`, залишивши `Eth1/47` без світла!'
          },
          {
            id: 'aci423-a3',
            label: 'Примусово виставити `speed 100G` і `no negotiate auto` на `Eth1/47` без перевірки оптики та `WAN-RTR-01`.',
            feedback:
              'Неефективно: примусова швидкість не подолає `Rx -40.0 dBm` `LOS` або `admin down` на сусідньому порту.'
          }
        ],
        preconditions: [
          'Збережіть поточний бекап `configExportP` перед відновленням помилково відкоченої зміни `EPG-WEB`.',
          'Звірте точні типи трансиверів (`QSFP-100G-LR4` vs `SR4`) і тип волокна (`SMF` vs `MMF`) з обох боків.'
        ],
        riskWarning:
          'Відкат знімка конфігурації APIC скасовує ВСІ проміжні зміни в моделі — ніколи не використовуйте його для діагностики фізичних оптичних аварій або стану зовнішніх маршрутизаторів.',
        preventionSummary:
          'Вимагайте перевірки L1 DOM (`show interface transceiver details`) і стану зовнішніх пристроїв перед будь-яким відкатом конфігурації та зберігайте зміни APIC у Git.'
      }
    },
    pl: {
      title: 'Przywrócenie migawki konfiguracji APIC nie podnosi łącza L3OUT-WAN-BGP po wymianie optyki na Border Leaf',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ACI',
      stage1: {
        ticketSummary:
          'Po awaryjnej wymianie transceivera na `ALPHA-BL-105` `Eth1/47` (`100G` QSFP28 do `WAN-RTR-01`) oraz próbie "naprawy" niedziałającego peeringu `L3OUT-WAN-BGP` poprzez cofnięcie wczorajszej migawki konfiguracji `APIC`, sesja pozostaje `down`, a rollback dodatkowo cofnął niepowiązaną zmianę portu w `EPG-WEB`.',
        reportedTopology:
          '`ALPHA-BL-105` (`Node 115`, `Eth1/47`) <-> `WAN-RTR-01` (`Te0/0/1`, `172.16.254.1`); rollback migawki `APIC-ALPHA-01`.',
        initialConstraints:
          'Zatrzymaj dalsze cofanie migawek APIC; zachowaj niezwiązane zmiany tenantów i ustal, dlaczego `Eth1/47` pozostaje `down`.'
      },
      stage2Probes: [
        {
          id: 'aci423-p1',
          label: 'Sprawdź `show interface eth1/47 transceiver details` (`DOM Rx/Tx`) oraz stan portu na `WAN-RTR-01`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): `Eth1/47` ma włożoną optykę `QSFP-100G-LR4` z odczytem `Rx Power: -40.0 dBm (LOS)`, ponieważ port `Te0/0/1` na `WAN-RTR-01` jest `administratively down` lub ma niedopasowaną optykę `SR4`! Rollback migawki APIC dotyczy wyłącznie logicznej bazy `MIT` i nigdy nie naprawi awarii warstwy 1 ani konfiguracji zewnętrznego routera.'
        },
        {
          id: 'aci423-p2',
          label: 'Sprawdź logiczną konfigurację `L3OUT-WAN-BGP` (`bgpPeerP`) na `APIC-ALPHA-01`',
          analysis:
            'Potwierdza, że logiczna polityka BGP w APIC była poprawna przez cały czas; rollback jedynie uszkodził niezwiązane wpisy `EPG-WEB`.'
        },
        {
          id: 'aci423-p3',
          label: 'Sprawdź log zmian `aaaModLR` po cofnięciu migawki na `APIC-ALPHA-01`',
          analysis:
            'Objazd o niskim sygnale (+5 min MTTR): potwierdza uboczne cofnięcie `EPG-WEB` bez wpływu na stan fizyczny `Eth1/47`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'aci423-h1',
          label: 'Awaria `L3OUT-WAN-BGP` jest usterką warstwy 1 / zewnętrznego routera (`Eth1/47` `Rx: -40.0 dBm LOS`, `WAN-RTR-01` `Te0/0/1` `admin down` lub zła optyka), której rollback migawki APIC nie może naprawić i który wywołał uboczne cofnięcie zmian tenanta.',
          feedback:
            'Potwierdzone: `Eth1/47` raportuje `LOS (-40.0 dBm)`, a `WAN-RTR-01` `Te0/0/1` jest `administratively down`.'
        },
        {
          id: 'aci423-h2',
          label: 'Wczorajsza migawka APIC nie zawierała sąsiada BGP `172.16.254.1`.',
          feedback:
            'Obalone: `bgpPeerP` dla `172.16.254.1` (`AS 65500`) jest `enabled`.'
        },
        {
          id: 'aci423-h3',
          label: 'Pełny restart fabric jest konieczny do aktywowania przywróconej migawki.',
          feedback:
            'Obalone: migawki APIC aplikują się od razu bez restartu, a żaden rollback programowy nie przywróci sygnału optycznego.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'aci423-a1',
            label: 'Przerwij rollbacki migawek, przywróć wycofaną zmianę `EPG-WEB` z Gita/dziennika, uzgodnij z zespołem WAN dopasowanie optyki `100G` (`LR4 <-> LR4`) oraz podniesienie `WAN-RTR-01` `Te0/0/1` (`no shutdown`), a następnie zweryfikuj `DOM Rx Power` i stan `Established` BGP.',
            feedback:
              'Zatwierdzona deterministyczna naprawa: usuwa rzeczywistą usterkę L1 i przywraca omyłkowo cofniętą konfigurację `EPG-WEB`.'
          },
          {
            id: 'aci423-a2',
            label: 'Przywróć starszą migawkę APIC sprzed 30 dni na całym fabric.',
            feedback:
              'Katastrofalne: skasuje miesiąc zmian produkcyjnych w `DC-ALPHA`, zostawiając `Eth1/47` bez światła!'
          },
          {
            id: 'aci423-a3',
            label: 'Wymuś `speed 100G` i `no negotiate auto` na `Eth1/47` bez sprawdzania typu optyki i `WAN-RTR-01`.',
            feedback:
              'Nieskuteczne: wymuszenie prędkości nie usunie alarmu `Rx -40.0 dBm` `LOS` ani `admin down` po drugiej stronie.'
          }
        ],
        preconditions: [
          'Wykonaj bieżący eksport `configExportP` przed przywróceniem omyłkowo cofniętej zmiany `EPG-WEB`.',
          'Sprawdź dokładne modele transceiverów (`QSFP-100G-LR4` vs `SR4`) i typ światłowodu (`SMF` vs `MMF`) po obu stronach.'
        ],
        riskWarning:
          'Rollback migawki APIC cofa WSZYSTKIE pośrednie zmiany polityk w modelu — nigdy nie używaj go do diagnostyki alarmów optycznych warstwy 1 ani stanu zewnętrznych routerów.',
        preventionSummary:
          'Wymagaj sprawdzenia parametrów DOM warstwy 1 (`show interface transceiver details`) i stanu urządzeń zewnętrznych przed każdym rollbackiem oraz wersjonuj zmiany APIC w Gicie.'
      }
    }
  });
})();
