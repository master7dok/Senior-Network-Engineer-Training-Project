// Complete UK / PL localization overlays for the 15 Batch 3 Troubleshooting-First Simulator scenarios (scenarios 16-30).
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and vendor terms in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };
  root.uk.tshootSim ??= {};
  root.pl.tshootSim ??= {};

  const reg = (id, ukObj, plObj) => {
    root.uk.tshootSim[id] = ukObj;
    root.pl.tshootSim[id] = plObj;
  };

  // 16. juniper-vc-member-split-failure
  reg(
    'juniper-vc-member-split-failure',
    {
      title: 'Split-Brain та завислий Backup-учасник у Juniper EX4400 Virtual Chassis',
      severity: 'P1 - Критичний',
      vendorDomain: 'Juniper Junos OS 23.4 EX Virtual Chassis',
      stage1: {
        ticketSummary:
          'Через 15 хвилин після робіт у оптичному патч-панелі шафи IDF на стеку з 3 комутаторів EX4400 Virtual Chassis (`IDF-07-SW`) порти доступу на учаснику `fpc1` періодично втрачають трафік, ядро фіксує флепи LACP та дублікати MAC у VLAN 110, а SSH на керуючий VIP `10.250.7.10` повертає різні серійні номери.',
        reportedTopology:
          '3-вузловий preprovisioned Juniper EX4400 Virtual Chassis (`fpc0` Primary RE, `fpc1` Backup RE, `fpc2` Linecard) у кільці 100G VCP (`vcp-255/1/0`, `vcp-255/1/1`), двогомінговий на ядро QFX5120 через `ae0` (LACP `xe-0/2/0` та `xe-1/2/0`).',
        initialConstraints:
          'Не перезавантажувати `fpc0` і не переривати активні IP-телефони на `fpc0` та `fpc2` у робочий час. Зберегти стабільність LACP на `ae0`.'
      },
      stage2Probes: {
        'jvc-probe-status': {
          label: 'Перевірити статус Virtual Chassis, ролі та порти VCP через консоль на кожному вузлі',
          analysis:
            'Високосигнальний доказ: обидва кільцеві аплайнки VCP на `fpc1` у стані `Down`, а залишений після розширення до 3 вузлів параметр `no-split-detection` не дав `fpc1` перейти в неактивний `Linecard` — натомість `fpc1` піднявся як незалежний `Master*` (split-brain!).'
        },
        'jvc-probe-lacp-optics': {
          label: 'Перевірити LACP Partner System ID з боку ядра та оптичні рівні VCP',
          analysis:
            'Високосигнальний доказ: підтверджує фізичну ізоляцію VCP на `fpc1` (`vcp-255/1/1` до `fpc2` вже був Down, а під час робіт відключили `vcp-255/1/0` до `fpc0`), через що дві частини VC використовують спільний System ID і ламають `ae17` на ядрі.'
        },
        'jvc-probe-clear-arp': {
          label: 'Очистити MAC-таблицю та ARP-кеш на вищому QFX5120',
          analysis:
            'Марна проба (+9 хв MTTR): обидві розділені половини VC активно генерують кадри з тими самими MAC-адресами; очищення CAM лише викликає unknown-unicast flooding.'
        },
        'jvc-probe-mastership': {
          label: 'Виконати request virtual-chassis routing-engine master switch на fpc0',
          analysis:
            'Марна проба (+12 хв MTTR): `fpc1` недосяжний через розірване VCP-кільце (`NotPrsnt`), а `fpc2` має роль `Linecard`. Спроба переключення RE завершується відмовою.'
        }
      },
      stage3Hypotheses: {
        'jvc-hyp-1': {
          label: 'Втрата обох лінків VCP ізолювала `fpc1`, а забутий `no-split-detection` на стеку з 3 вузлів дозволив `fpc1` лишитися другим `Master*` (split-brain), спричинивши дублікати LACP і флепінг MAC.',
          feedback:
            'Підтверджено доказами етапу 2: `fpc1` показує обидва VCP у стані `Down` (`-40 dBm` Rx), `no-split-detection` присутній у конфігурації, і обидва `fpc0` та `fpc1` звітують `Master*`.'
        },
        'jvc-hyp-2': {
          label: 'Невідповідність версії Junos OS завадила синхронізації `fpc1` по активному VCP.',
          feedback:
            'Спростовано доказами етапу 2: `show virtual-chassis vc-port` доводить фізичний Loss of Signal (`-40 dBm`) на обох VCP портах `fpc1`.'
        },
        'jvc-hyp-3': {
          label: 'На ядрі QFX5120 порт `ae17` переведено у пасивний LACP для VLAN 110.',
          feedback:
            'Спростовано доказами етапу 2: `ae17` працював до робіт у патч-панелі й почав флепити через два незалежні `Master*` із тим самим VC System ID.'
        }
      },
      stage4Remediation: {
        actions: {
          'jvc-act-safe': {
            label: 'Спершу вимкнути аплайнк `ae0` (`xe-1/2/0`) на ізольованому `fpc1` для зупинки флепінгу, відновити обидва лінки VCP (`vcp-255/1/0`, `vcp-255/1/1`), видалити `no-split-detection` на `fpc0+fpc2`, повернути `fpc1` у стек (із перезавантаженням за потреби) й увімкнути `xe-1/2/0`.',
            feedback:
              'Правильне детерміноване виправлення: миттєво припиняє split-brain на ядрі, відновлює повне 3-вузлове кільце VCP, видаляє небезпечний `no-split-detection` та чисто обʼєднує `fpc1` як `Backup`.'
          },
          'jvc-act-hotplug-only': {
            label: 'Одразу вставити `vcp-255/1/0` при активному `no-split-detection` і піднятому `xe-1/2/0`.',
            feedback:
              'Високий ризик збою: обʼєднання двох активних розділів `Master*` при увімкненому `no-split-detection` може викликати перехоплення ролі або перезавантаження `fpc0`.'
          },
          'jvc-act-delete-preprov': {
            label: 'Видалити режим `preprovisioned` і виставити `mastership-priority 255` на `fpc1` віддалено.',
            feedback:
              'Деструктивно й хибно: видалення серійних привʼязок `preprovisioned` загрожує перенумерацією стеків і перемогою ізольованого `fpc1` над здоровим `fpc0+fpc2`.'
          }
        },
        preconditions: [
          'Зберегти резервну конфігурацію на `fpc0` (`request system configuration rescue save`).',
          'Переконатися у наявності консольного або OOB доступу до `fpc1` перед вимкненням `xe-1/2/0`.',
          'Перевірити й очистити обидва трансивери VCP (`vcp-255/1/0` та `vcp-255/1/1`), відновивши замкнене кільце.'
        ],
        riskWarning:
          'Ніколи не залишайте `no-split-detection` на Juniper Virtual Chassis із 3 або більше учасниками. Повернення split-brain вузла вимагає попередньої ізоляції його аплайнків і чистої синхронізації як `Backup` до кворуму.',
        preventionSummary:
          'Впровадити перевірку комплаєнсу, яка забороняє `no-split-detection` для VC >=3 вузлів, завжди прокладати повне VCP-кільце й налаштувати моніторинг зміни ролей Virtual Chassis та аварій окремого VCP до падіння другого.'
      }
    },
    {
      title: 'Split-Brain oraz zawieszony Backup w Juniper EX4400 Virtual Chassis',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Juniper Junos OS 23.4 EX Virtual Chassis',
      stage1: {
        ticketSummary:
          '15 minut po pracach na tacy światłowodowej w szafie IDF dla 3-węzłowego stosu EX4400 Virtual Chassis (`IDF-07-SW`), porty na `fpc1` przerywają ruch klientów, rdzeń loguje klapy LACP i duplikaty MAC w VLAN 110, a SSH na VIP `10.250.7.10` zwraca różne numery seryjne.',
        reportedTopology:
          '3-węzłowy preprovisioned Juniper EX4400 Virtual Chassis (`fpc0` Primary RE, `fpc1` Backup RE, `fpc2` Linecard) w pierścieniu 100G VCP (`vcp-255/1/0` i `vcp-255/1/1`), z dual-homingiem `ae0` (LACP `xe-0/2/0`, `xe-1/2/0`) do QFX5120.',
        initialConstraints:
          'Nie wyłączać zasilania `fpc0` ani nie przerywać aktywnych telefonów na `fpc0` i `fpc2` w godzinach pracy. Utrzymać stabilność LACP na `ae0`.'
      },
      stage2Probes: {
        'jvc-probe-status': {
          label: 'Sprawdzić status Virtual Chassis, role i porty VCP przez konsolę na każdym członku',
          analysis:
            'Dowód wysokosygnałowy: oba łącza pierścienia VCP na `fpc1` są `Down` (izolując `fpc1` od `fpc0+fpc2`), a pozostawione po rozbudowie `no-split-detection` powstrzymało `fpc1` przed przejściem do nieaktywnego `Linecard` — w efekcie `fpc1` ogłosił się drugim `Master*` (split-brain!).'
        },
        'jvc-probe-lacp-optics': {
          label: 'Sprawdzić Partner System ID LACP po stronie rdzenia oraz diagnostykę optyczną VCP',
          analysis:
            'Dowód wysokosygnałowy: potwierdza fizyczną izolację VCP na `fpc1` (`vcp-255/1/1` było już Down do `fpc2`, a dzisiejsze prace rozpięły `vcp-255/1/0` do `fpc0`), co tworzy dwa stosy z tym samym System ID i powoduje flapy `ae17`.'
        },
        'jvc-probe-clear-arp': {
          label: 'Wyczyścić tablicę MAC i pamięć ARP na przełączniku rdzeniowym QFX5120',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): obie połowy split-brain aktywnie wysyłają ramki z tymi samymi adresami MAC; czyszczenie CAM wywołuje jedynie zalanie ruchem unknown-unicast.'
        },
        'jvc-probe-mastership': {
          label: 'Wykonać request virtual-chassis routing-engine master switch na fpc0',
          analysis:
            'Sonda nieprzydatna (+12 min MTTR): `fpc1` widnieje jako `NotPrsnt` przez przerwane łącza VCP, a `fpc2` jest `Linecard`. Przełączenie RE kończy się błędem.'
        }
      },
      stage3Hypotheses: {
        'jvc-hyp-1': {
          label: 'Podwójna utrata VCP odizolowała `fpc1`, a pozostawione `no-split-detection` w 3-węzłowym VC pozwoliło `fpc1` działać jako drugi `Master*` (split-brain), powodując klapowanie LACP/MAC.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `fpc1` ma oba porty VCP w stanie `Down` (`-40 dBm`), `no-split-detection` figuruje w `[edit virtual-chassis]`, a zarówno `fpc0`, jak i `fpc1` raportują `Master*`.'
        },
        'jvc-hyp-2': {
          label: 'Niezgodność wersji Junos OS uniemożliwiła synchronizację stanu `fpc1` przez aktywny VCP.',
          feedback:
            'Obalone dowodami z etapu 2: `show virtual-chassis vc-port` dowodzi fizycznego braku sygnału (`-40 dBm`) na obu portach VCP `fpc1`.'
        },
        'jvc-hyp-3': {
          label: 'Na QFX5120 interfejs `ae17` ma niedopasowany pasywny tryb LACP w VLAN 110.',
          feedback:
            'Obalone dowodami z etapu 2: `ae17` działał przed pracami na tacach i zaczął klapować wyłącznie przez dwa niezależne `Master*` współdzielące ten sam VC System ID.'
        }
      },
      stage4Remediation: {
        actions: {
          'jvc-act-safe': {
            label: 'Najpierw wyłączyć uplink `ae0` (`xe-1/2/0`) na odizolowanym `fpc1`, naprawić oba łącza VCP (`vcp-255/1/0` i `vcp-255/1/1`), usunąć `no-split-detection` na `fpc0+fpc2`, czysto dołączyć `fpc1` (z restartem po rozłamie jeśli trzeba), a następnie podnieść `xe-1/2/0`.',
            feedback:
              'Poprawna deterministyczna naprawa: natychmiast zatrzymuje zakłócenia split-brain na rdzeniu, przywraca pełny 3-węzłowy pierścień VCP, usuwa niebezpieczne `no-split-detection` i włącza `fpc1` jako `Backup`.'
          },
          'jvc-act-hotplug-only': {
            label: 'Natychmiast wpiąć `vcp-255/1/0` przy włączonym `no-split-detection` oraz aktywnym `xe-1/2/0`.',
            feedback:
              'Wysokie ryzyko przestoju: połączenie dwóch żywych partycji `Master*` przy aktywnym `no-split-detection` grozi nieprzewidywalnym przejęciem roli lub restartem `fpc0`.'
          },
          'jvc-act-delete-preprov': {
            label: 'Usunąć tryb `preprovisioned` i wymusić zdalnie `mastership-priority 255` na `fpc1`.',
            feedback:
              'Destrukcyjne i błędne: usunięcie powiązań numerów seryjnych `preprovisioned` grozi renumeracją członków oraz promocją odizolowanego `fpc1` ponad zdrowe `fpc0+fpc2`.'
          }
        },
        preconditions: [
          'Zapisać konfigurację ratunkową na `fpc0` (`request system configuration rescue save`).',
          'Potwierdzić dostęp OOB/konsolowy do `fpc1` przed wyłączeniem `xe-1/2/0`.',
          'Sprawdzić i oczyścić wkładki oraz patchcordy dla obu VCP (`vcp-255/1/0` i `vcp-255/1/1`), zamykając pełny pierścień.'
        ],
        riskWarning:
          'Nigdy nie zostawiaj `no-split-detection` po rozbudowie Virtual Chassis do 3 lub więcej członków. Ponowne włączenie członka ze split-brain wymaga odpięcia jego uplinków i czystego startu jako `Backup` wobec kworum.',
        preventionSummary:
          'Wymusić kontrolę zgodności zabraniającą `no-split-detection` przy VC >=3 członków, zawsze utrzymywać pełny pierścień VCP i włączyć alarmowanie na zmianę roli VC oraz pojedynczy alarm `VCP Down`.'
      }
    }
  );

  // 17. junos-policy-rejects-valid-routes
  reg(
    'junos-policy-rejects-valid-routes',
    {
      title: 'Порядок термів і фінальний reject у Junos Routing Policy, що відкидає валідні BGP-маршрути',
      severity: 'P1 - Критичний',
      vendorDomain: 'Juniper Junos OS 23.4 MX/QFX BGP Routing',
      stage1: {
        ticketSummary:
          'Після оновлення вхідної BGP-політики на прикордонному маршрутизаторі `MX204-EDGE-01` (`AS 65100`) для прийому нового префікса партнера `203.0.113.0/24` через активну eBGP-сесію (`198.51.100.2`, `AS 65250`), внутрішнє ядро не досягає `203.0.113.0/24`, хоча старий префікс `192.0.2.0/24` із того самого сусіда працює.',
        reportedTopology:
          'CE партнера (`198.51.100.2`, `AS 65250`) ==[eBGP `IMPORT-PARTNER`]==> `MX204-EDGE-01` (`198.51.100.1`, `AS 65100`) ==[iBGP]==> Core Route Reflector (`10.255.0.1`).',
        initialConstraints:
          'Не скидати активну eBGP-сесію з `198.51.100.2` (інакше впадуть поточні потоки до `192.0.2.0/24`). Зберегти фільтрацію богонів.'
      },
      stage2Probes: {
        'jpol-probe-hidden-test': {
          label: 'Перевірити отримані/приховані маршрути BGP та оцінити політику командою test policy',
          analysis:
            'Високосигнальний доказ: `198.51.100.2` справді анонсує `203.0.113.0/24`, і маршрутизатор тримає його в Adj-RIB-In (`keep all`), але `IMPORT-PARTNER` відкидає маршрут (`Rejected by import policy`).'
        },
        'jpol-probe-show-policy': {
          label: 'Перевірити точний порядок термів у policy-options policy-statement IMPORT-PARTNER',
          analysis:
            'Високосигнальний доказ: у Junos терми виконуються зверху вниз, а `then reject` є термінальною дією. Терм `ACCEPT-PARTNER-NEW` додали в кінець ПІСЛЯ `term REJECT-REST { then reject; }`, тому `203.0.113.0/24` одразу відхиляється.'
        },
        'jpol-probe-clear-bgp': {
          label: 'Виконати жорстке очищення clear bgp neighbor 198.51.100.2',
          analysis:
            'Марна проба (+11 хв MTTR): порушує обмеження щодо збереження `192.0.2.0/24` і не змінює хибний порядок термів у політиці.'
        },
        'jpol-probe-check-rpf': {
          label: 'Перевірити uRPF та лічильники firewall-фільтра на вхідному інтерфейсі',
          analysis:
            'Марна проба (+8 хв MTTR): керуючі пакети TCP/179 вже успішно доходять до `rpd`, що доводить робота `192.0.2.0/24` у цій же сесії.'
        }
      },
      stage3Hypotheses: {
        'jpol-hyp-1': {
          label: 'Неправильний порядок термів у `IMPORT-PARTNER`: `term ACCEPT-PARTNER-NEW` додано після термінального `term REJECT-REST { then reject; }`, тому `203.0.113.0/24` відкидається до перевірки.',
          feedback:
            'Підтверджено доказами етапу 2: `show route receive-protocol bgp ... hidden` показує `Rejected by import policy`, а `ACCEPT-PARTNER-NEW` стоїть нижче `REJECT-REST`.'
        },
        'jpol-hyp-2': {
          label: 'CE партнера `AS 65250` не анонсує `203.0.113.0/24` через eBGP.',
          feedback:
            'Спростовано доказами етапу 2: `show route receive-protocol bgp 198.51.100.2 hidden extensive` чітко показує `203.0.113.0/24` у таблиці Adj-RIB-In.'
        },
        'jpol-hyp-3': {
          label: 'У попередній політиці ланцюжка `SET-PARTNER-COMM` бракує `then accept`.',
          feedback:
            'Спростовано доказами етапу 2: `SET-PARTNER-COMM` правильно закінчується на `next policy` (пропускаючи `192.0.2.0/24` у `IMPORT-PARTNER`); заміна на `then accept` зламала б усю фільтрацію.'
        }
      },
      stage4Remediation: {
        actions: {
          'jpol-act-safe': {
            label: 'Перемістити `term ACCEPT-PARTNER-NEW` вище `term REJECT-REST` (`insert ... before term REJECT-REST`), перевірити `commit check` і `test policy` та закомітити без скидання BGP-сесії.',
            feedback:
              'Правильне детерміноване виправлення: Junos автоматично переоцінює Adj-RIB-In (`keep all`) після `commit` — `203.0.113.0/24` миттєво активується без обриву `192.0.2.0/24`.'
          },
          'jpol-act-delete-reject': {
            label: 'Видалити `term REJECT-REST` із `IMPORT-PARTNER`, щоб усе проходило за замовчуванням.',
            feedback:
              'Небезпечний витік маршрутів: типова дія Junos BGP без явного `reject` — `accept`, що відкриває ядро для повної інтернет-таблиці й богонів від `AS 65250`.'
          },
          'jpol-act-accept-first': {
            label: 'Змінити `next policy` на `then accept` всередині `SET-PARTNER-COMM`.',
            feedback:
              'Небезпечний обхід політики: `then accept` завершує оцінку ланцюжка до `IMPORT-PARTNER`, приймаючи будь-які префікси від партнера без фільтру.'
          }
        },
        preconditions: [
          'Перевірити точковий diff за допомогою `show | compare` перед `commit`.',
          'Підтвердити, що `203.0.113.0/24` входить до авторизованого реєстру LOA / IRR для `AS 65250`.',
          'Переконатися в активному `keep all` (або soft-inbound), щоб `commit` оновив таблицю без `clear bgp`.'
        ],
        riskWarning:
          'Ніколи не видаляйте фінальний `term REJECT-REST { then reject; }` в eBGP import/export політиці; за замовчуванням протокол BGP у Junos приймає все без явного reject.',
        preventionSummary:
          'Впровадити стандарт іменування `term 9999-FINAL-REJECT` і переддеплойну перевірку в CI командою `test policy` як для дозволених префіксів, так і для заборонених богонів.'
      }
    },
    {
      title: 'Kolejność reguł i końcowe reject w polityce Junos odrzucające poprawne trasy BGP',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Juniper Junos OS 23.4 MX/QFX BGP Routing',
      stage1: {
        ticketSummary:
          'Po aktualizacji polityki importu BGP na brzegowym `MX204-EDGE-01` (`AS 65100`) dla nowego prefiksu partnera `203.0.113.0/24` w aktywnej sesji eBGP (`198.51.100.2`, `AS 65250`), sieć rdzeniowa nie osiąga `203.0.113.0/24`, mimo że wcześniejszy `192.0.2.0/24` od tego samego sąsiada działa.',
        reportedTopology:
          'CE Partnera (`198.51.100.2`, `AS 65250`) ==[eBGP `IMPORT-PARTNER`]==> `MX204-EDGE-01` (`198.51.100.1`, `AS 65100`) ==[iBGP]==> Core Route Reflector (`10.255.0.1`).',
        initialConstraints:
          'Nie resetować aktywnego sąsiada eBGP `198.51.100.2` (zerwałoby produkcyjny ruch do `192.0.2.0/24`). Zachować filtrowanie bogonów.'
      },
      stage2Probes: {
        'jpol-probe-hidden-test': {
          label: 'Sprawdzić odebrane/ukryte trasy BGP i zweryfikować politykę przez test policy',
          analysis:
            'Dowód wysokosygnałowy: `198.51.100.2` ogłasza `203.0.113.0/24` i router trzyma go w Adj-RIB-In (`keep all`), lecz `IMPORT-PARTNER` go odrzuca (`Rejected by import policy`).'
        },
        'jpol-probe-show-policy': {
          label: 'Sprawdzić kolejność termów w policy-options policy-statement IMPORT-PARTNER',
          analysis:
            'Dowód wysokosygnałowy: w Junos `policy-statement` termy przetwarzane są od góry do dołu, a `then reject` kończy ocenę. Ponieważ `term ACCEPT-PARTNER-NEW` dopisano PO `term REJECT-REST { then reject; }`, prefiks zostaje odrzucony zanim trafi do nowego termu.'
        },
        'jpol-probe-clear-bgp': {
          label: 'Wykonać twardy reset clear bgp neighbor 198.51.100.2',
          analysis:
            'Sonda nieprzydatna (+11 min MTTR): narusza zakaz przerywania `192.0.2.0/24` i nie naprawia błędnej kolejności termów.'
        },
        'jpol-probe-check-rpf': {
          label: 'Sprawdzić liczniki uRPF oraz filtra firewall na interfejsie partnera',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): pakiety TCP/179 docierają do `rpd`, czego dowodzi poprawna wymiana `192.0.2.0/24` w tej samej sesji.'
        }
      },
      stage3Hypotheses: {
        'jpol-hyp-1': {
          label: 'Błędna kolejność termów w `IMPORT-PARTNER`: `term ACCEPT-PARTNER-NEW` znalazł się po kończącym `term REJECT-REST { then reject; }`, odrzucając `203.0.113.0/24`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show route receive-protocol bgp ... hidden` zwraca `Rejected by import policy`, a `ACCEPT-PARTNER-NEW` widnieje poniżej `REJECT-REST`.'
        },
        'jpol-hyp-2': {
          label: 'CE partnera `AS 65250` nie wysyła `203.0.113.0/24` w sesji eBGP.',
          feedback:
            'Obalone dowodami z etapu 2: `show route receive-protocol bgp 198.51.100.2 hidden extensive` wyraźnie pokazuje prefiks w Adj-RIB-In.'
        },
        'jpol-hyp-3': {
          label: 'Pierwsza polityka łańcucha `SET-PARTNER-COMM` nie zawiera `then accept`.',
          feedback:
            'Obalone dowodami z etapu 2: `SET-PARTNER-COMM` kończy się poprawnie na `next policy` (przekazując ocenę do `IMPORT-PARTNER`); zmiana na `then accept` ominęłaby wszystkie filtry.'
        }
      },
      stage4Remediation: {
        actions: {
          'jpol-act-safe': {
            label: 'Przesunąć `term ACCEPT-PARTNER-NEW` przed `term REJECT-REST` (`insert ... before term REJECT-REST`), zweryfikować `commit check` i `test policy`, a następnie zrobić commit bez resetu sesji BGP.',
            feedback:
              'Poprawna deterministyczna naprawa: Junos po `commit` automatycznie przelicza Adj-RIB-In (`keep all`), przyjmując `203.0.113.0/24` bez zrywania `192.0.2.0/24`.'
          },
          'jpol-act-delete-reject': {
            label: 'Usunąć `term REJECT-REST` z `IMPORT-PARTNER`, aby trasy wpadały w domyślną akceptację.',
            feedback:
              'Groźny wyciek routingu: domyślną akcją BGP w Junos po wyjściu z polityki jest `accept`, co wpuściłoby pełną tablicę i bogony od `AS 65250`.'
          },
          'jpol-act-accept-first': {
            label: 'Zmienić `next policy` na `then accept` wewnątrz `SET-PARTNER-COMM`.',
            feedback:
              'Groźne obejście polityki: `then accept` przerywa łańcuch zanim wykona się `IMPORT-PARTNER`, akceptując bez filtra wszystko od sąsiada.'
          }
        },
        preconditions: [
          'Zweryfikować zakres zmian poleceniem `show | compare` przed `commit`.',
          'Potwierdzić autoryzację LOA / IRR dla prefiksu `203.0.113.0/24` z `AS 65250`.',
          'Potwierdzić włączone `keep all`, aby zmiana weszła bez `clear bgp`.'
        ],
        riskWarning:
          'Nigdy nie usuwaj końcowego `term REJECT-REST { then reject; }` w politykach eBGP; domyślną akcją protokołu BGP w Junos jest akceptacja wszystkiego.',
        preventionSummary:
          'Stosować konwencję `term 9999-FINAL-REJECT` i testy CI z `test policy` zarówno dla akceptowanych prefiksów, jak i negatywnych testów bogonów.'
      }
    }
  );

  // 18. juniper-srx-zone-interface-mismatch
  reg(
    'juniper-srx-zone-interface-mismatch',
    {
      title: 'Відкидання трафіку в Juniper SRX: хибна зона безпеки, відсутній Proxy-ARP та інтразональна політика',
      severity: 'P1 - Критичний',
      vendorDomain: 'Juniper Junos OS 23.4 SRX Series',
      stage1: {
        ticketSummary:
          'Після підключення нового сервера `172.16.40.20` (зовнішній VIP `203.0.113.40:443`) до нового сабінтерфейсу `reth1.40` на кластері SRX1500 HA зовнішні користувачі отримують таймаут ARP/TCP, а моніторинг із сусіднього DMZ jump-хоста (`172.16.41.10` на `reth1.41`, та сама зона `DMZ`) також не проходить.',
        reportedTopology:
          'ISP Router (`203.0.113.1/29`) -> SRX1500 HA (`reth0.0` Untrust `203.0.113.2/29`, VIP `203.0.113.40` DNAT -> `172.16.40.20`; `reth1.41` DMZ `172.16.41.1/24`; `reth1.40` `172.16.40.1/24`).',
        initialConstraints:
          'Не перемикати SRX chassis cluster і не відкривати загальне правило `any-to-any` усередині `DMZ`. Зберегти чинні сервіси на `reth1.41`.'
      },
      stage2Probes: {
        'jsrx-probe-zones-proxyarp': {
          label: 'Перевірити зони безпеки, привʼязку інтерфейсів та Destination NAT Proxy-ARP',
          analysis:
            'Високосигнальний доказ: дві помилки провізіонування: (1) `reth1.40` помилково додано в зону `TRUST` замість `DMZ`; (2) на `reth0.0` не налаштовано `proxy-arp` для VIP `203.0.113.40/32`, тож ISP не отримує MAC для цього VIP!'
        },
        'jsrx-probe-flowd-trace': {
          label: 'Запустити точковий трасувальник flowd (security flow traceoptions) для проби DMZ',
          analysis:
            'Високосигнальний доказ: `flowd` підтверджує `policy deny` через перебування `reth1.40` у `TRUST`, а також показує, що навіть після переносу в `DMZ` трафік `DMZ -> DMZ` у Junos SRX блокується без явної інтразональної політики!'
        },
        'jsrx-probe-failover-rg': {
          label: 'Виконати ручне перемикання Redundancy Group 1 у кластері',
          analysis:
            'Марна проба (+12 хв MTTR): обидва вузли SRX мають синхронізовану конфігурацію, тому перемикання лише відтворить ті самі відсутні Proxy-ARP і хибну зону.'
        },
        'jsrx-probe-disable-alg': {
          label: 'Вимкнути Junos ALG і screen-опції на Untrust',
          analysis:
            'Марна проба (+9 хв MTTR): модулі ALG/Screen працюють лише після отримання пакета на інтерфейсі, тоді як без `proxy-arp` кадри взагалі не надходять із роутера ISP.'
        }
      },
      stage3Hypotheses: {
        'jsrx-hyp-1': {
          label: 'Потрійна помилка: `reth1.40` потрапив у `TRUST` замість `DMZ`, на `reth0.0` відсутній `proxy-arp` для `203.0.113.40/32` та бракує інтразональної політики `DMZ -> DMZ`.',
          feedback:
            'Підтверджено доказами етапу 2: `show security zones` показує `reth1.40` у `TRUST`, у `proxy-arp` немає `.40/32`, а `flowd` підтверджує `policy deny` для `DMZ -> DMZ`.'
        },
        'jsrx-hyp-2': {
          label: 'Пул Destination NAT `172.16.40.20` вимагає Source NAT overload на `reth1.40`.',
          feedback:
            'Спростовано доказами етапу 2: SRX сам є шлюзом (`172.16.40.1`) на `reth1.40`, а зовнішні пакети не заходять через відсутність `proxy-arp` на `reth0.0`.'
        },
        'jsrx-hyp-3': {
          label: 'Пасивний LACP дочірніх портів `reth1` відкидає тегований VLAN 40.',
          feedback:
            'Спростовано доказами етапу 2: `flowd` зафіксував маршрутизований пакет на вихід в `<reth1.40>`, де його зупинив саме `policy deny`.'
        }
      },
      stage4Remediation: {
        actions: {
          'jsrx-act-safe': {
            label: 'Перенести `reth1.40` із `TRUST` до `DMZ`, додати `proxy-arp` для `203.0.113.40/32` на `reth0.0`, створити вузьку політику `from-zone DMZ to-zone DMZ` (`172.16.41.10 -> 172.16.40.20` `junos-https`) та вимкнути `flow-trace`.',
            feedback:
              'Правильне детерміноване виправлення: відновлює ARP на Untrust, вирівнює `reth1.40` в `DMZ` та зберігає принцип найменших привілеїв усередині зони `DMZ`.'
          },
          'jsrx-act-default-permit': {
            label: 'Увімкнути `security policies default-policy permit-all` глобально.',
            feedback:
              'Критичне порушення безпеки: перетворює NGFW на відкритий маршрутизатор для всіх зон (включно з `UNTRUST -> TRUST`) і не виправляє `proxy-arp`.'
          },
          'jsrx-act-static-arp-isp': {
            label: 'Залишити `reth1.40` у `TRUST` і змінити зовнішнє правило на `from-zone UNTRUST to-zone TRUST permit any`.',
            feedback:
              'Руйнує ізоляцію DMZ від внутрішньої довіреної зони й залишає зовнішній `proxy-arp` зламаним.'
          }
        },
        preconditions: [
          'Переконатися, що `203.0.113.40/32` не перетинається з IP інтерфейсу `reth0.0` або іншим VIP.',
          'Перевірити `show | compare` перед `commit`, не зачіпаючи чинні правила `reth1.41`.',
          'Обовʼязково вимкнути `security flow traceoptions` одразу після верифікації.'
        ],
        riskWarning:
          'Ніколи не залишайте активний `security flow traceoptions` у продакшні на SRX і не обходьте інтразональні блоки через `default-policy permit-all`.',
        preventionSummary:
          'Використовувати шаблони PyEZ / Ansible, які автоматично додають `proxy-arp` до кожного DNAT VIP, чітко привʼязують DMZ-інтерфейси до `DMZ` і перевіряють між- та інтразональні політики в CI.'
      }
    },
    {
      title: 'Odrzucanie pakietów w Juniper SRX: błędna strefa, brak Proxy-ARP i polityka wewnątrzstrefowa',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Juniper Junos OS 23.4 SRX Series',
      stage1: {
        ticketSummary:
          'Po uruchomieniu nowego serwera `172.16.40.20` (VIP `203.0.113.40:443`) na interfejsie `reth1.40` klastra SRX1500 HA użytkownicy z zewnątrz dostają timeout ARP/TCP, a próby z hosta monitorującego w tej samej strefie DMZ (`172.16.41.10` na `reth1.41`) również nie przechodzą.',
        reportedTopology:
          'Router ISP (`203.0.113.1/29`) -> SRX1500 HA (`reth0.0` Untrust `203.0.113.2/29`, VIP `203.0.113.40` DNAT -> `172.16.40.20`; `reth1.41` `172.16.41.1/24`; `reth1.40` `172.16.40.1/24`).',
        initialConstraints:
          'Nie przełączać klastra SRX ani nie otwierać ogólnego `any-to-any` w strefie `DMZ`. Chronić ruch na `reth1.41`.'
      },
      stage2Probes: {
        'jsrx-probe-zones-proxyarp': {
          label: 'Zweryfikować strefy bezpieczeństwa, przypisanie interfejsów i Destination NAT Proxy-ARP',
          analysis:
            'Dowód wysokosygnałowy: dwa błędy wdrożeniowe: (1) `reth1.40` trafił do strefy `TRUST` zamiast `DMZ`; (2) na `reth0.0` zabrakło `proxy-arp` dla `203.0.113.40/32`, więc router ISP nie poznaje adresu MAC!'
        },
        'jsrx-probe-flowd-trace': {
          label: 'Uruchomić celowane śledzenie flowd (security flow traceoptions) dla sondy DMZ',
          analysis:
            'Dowód wysokosygnałowy: `flowd` wykazuje `policy deny`, ponieważ `reth1.40` jest w `TRUST`, a ponadto ujawnia, że w Junos SRX ruch `DMZ -> DMZ` wymaga jawnej polityki wewnątrzstrefowej!'
        },
        'jsrx-probe-failover-rg': {
          label: 'Wykonać ręczne przełączenie Redundancy Group 1 w klastrze',
          analysis:
            'Sonda nieprzydatna (+12 min MTTR): oba węzły współdzielą tę samą konfigurację — przełączenie jedynie przeniesie brakujący Proxy-ARP i złą strefę na `node1`.'
        },
        'jsrx-probe-disable-alg': {
          label: 'Wyłączyć Junos ALG oraz opcje screen na strefie Untrust',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): moduły ALG i Screen działają dopiero po dotarciu pakietów na interfejs, czego brak `proxy-arp` w ogóle nie umożliwia.'
        }
      },
      stage3Hypotheses: {
        'jsrx-hyp-1': {
          label: 'Potrójna usterka: `reth1.40` trafił do `TRUST` zamiast `DMZ`, brak `proxy-arp` dla `203.0.113.40/32` na `reth0.0` oraz brak polityki `DMZ -> DMZ`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show security zones` pokazuje `reth1.40` w `TRUST`, w `proxy-arp` brak `.40/32`, a `flowd` i polityki potwierdzają `policy deny` dla `DMZ -> DMZ`.'
        },
        'jsrx-hyp-2': {
          label: 'Pula Destination NAT `172.16.40.20` wymaga Source NAT na `reth1.40`.',
          feedback:
            'Obalone dowodami z etapu 2: SRX jest domyślną bramą (`172.16.40.1`) sieci `reth1.40`, a ruch z zewnątrz nie wchodzi przez brak `proxy-arp`.'
        },
        'jsrx-hyp-3': {
          label: 'Pasywny LACP portu `reth1` odrzuca ramki z tagiem VLAN 40.',
          feedback:
            'Obalone dowodami z etapu 2: `flowd` zobaczył ruch wycelowany w `<reth1.40>` i odrzucił go na etapie sprawdzenia polityki (`policy deny`).'
        }
      },
      stage4Remediation: {
        actions: {
          'jsrx-act-safe': {
            label: 'Przenieść `reth1.40` z `TRUST` do `DMZ`, dodać `proxy-arp` dla `203.0.113.40/32` na `reth0.0`, dodać wąską politykę `from-zone DMZ to-zone DMZ` (`172.16.41.10 -> 172.16.40.20` `junos-https`) i wyłączyć `flow-trace`.',
            feedback:
              'Poprawna deterministyczna naprawa: naprawia odpowiedź ARP po stronie Untrust, przenosi `reth1.40` do `DMZ` oraz utrzymuje zasadę najmniejszych uprawnień.'
          },
          'jsrx-act-default-permit': {
            label: 'Ustawić globalnie `security policies default-policy permit-all`.',
            feedback:
              'Krytyczne naruszenie bezpieczeństwa: zamienia zaporę SRX w otwarty router między wszystkimi strefami (w tym `UNTRUST -> TRUST`) i nie naprawia `proxy-arp`.'
          },
          'jsrx-act-static-arp-isp': {
            label: 'Zostawić `reth1.40` w `TRUST` i zmienić regułę z zewnątrz na `from-zone UNTRUST to-zone TRUST permit any`.',
            feedback:
              'Łamie izolację strefy DMZ od zaufanego LAN i nadal nie rozwiązuje problemu `proxy-arp`.'
          }
        },
        preconditions: [
          'Upewnić się, że `203.0.113.40/32` nie koliduje z IP interfejsu `reth0.0` ani innym VIP.',
          'Sprawdzić `show | compare` przed zatwierdzeniem, nie ruszając reguł `reth1.41`.',
          'Koniecznie wyłączyć `security flow traceoptions` po testach.'
        ],
        riskWarning:
          'Nigdy nie zostawiaj `security flow traceoptions` włączonego na produkcji i nie naprawiaj blokad strefowych poprzez `default-policy permit-all`.',
        preventionSummary:
          'Stosować szablony PyEZ / Ansible wiążące każdy DNAT VIP z weryfikacją `proxy-arp` i testami polityk między- oraz wewnątrzstrefowych w CI.'
      }
    }
  );

  // 19. arista-mlag-peer-config-inconsistency
  reg(
    'arista-mlag-peer-config-inconsistency',
    {
      title: 'Неузгодженість пари Arista EOS MLAG і помилка trunk group на Peer-Link',
      severity: 'P1 - Критичний',
      vendorDomain: 'Arista EOS 4.31 MLAG',
      stage1: {
        ticketSummary:
          'Після додавання VLAN 240 (`Prod-K8s`) на пару MLAG `LEAF-01` і `LEAF-02`, нові двогомінгові сервери на `Port-Channel10` мають ~50% втрат пакетів і перебої ARP у VLAN 240, хоча VLAN 100 на тому самому `Port-Channel10` працює ідеально.',
        reportedTopology:
          'Пара Arista 7050SX3 MLAG (`LEAF-01` + `LEAF-02`, Peer-Link `Port-Channel1000`, контрольний `Vlan4094` `10.255.254.1/30 <-> .2/30`) -> бандл сервера `Port-Channel10` (`Ethernet10` на обох Leaf).',
        initialConstraints:
          'Не гасити `LEAF-01` і не переривати продакшн-трафік VLAN 100 на `Port-Channel10`. Ніколи не виводити `Vlan4094` на серверні порти.'
      },
      stage2Probes: {
        'amlag-probe-sanity': {
          label: 'Виконати show mlag, show mlag config-sanity та show mlag interfaces detail',
          analysis:
            'Високосигнальний доказ: `show mlag config-sanity` виявляє дрейф на `LEAF-02`: (1) `vlan 240` не створено й не дозволено на `Port-Channel10` вузла `LEAF-02`; (2) на `Port-Channel1000` (Peer-Link) відсутня `switchport trunk group MLAGPEER`!'
        },
        'amlag-probe-trunk-peerlink': {
          label: 'Порівняти налаштування VLAN і trunk-group на Peer-Link між LEAF-01 і LEAF-02',
          analysis:
            'Високосигнальний доказ: на `LEAF-02` хтось замінив `switchport trunk group MLAGPEER` на `switchport trunk allowed vlan 100`, заблокувавши і `Vlan240`, і контрольний `Vlan4094` на Peer-Link.'
        },
        'amlag-probe-lacp-rate': {
          label: 'Змінити LACP rate з normal (30s) на fast (1s) на Port-Channel10',
          analysis:
            'Марна проба (+8 хв MTTR): порт `Ethernet10` на `LEAF-02` фізично UP у бандлі — кадри VLAN 240 губляться виключно через відсутність VLAN 240 на `LEAF-02` і фільтрацію на Peer-Link.'
        },
        'amlag-probe-stp-root': {
          label: 'Призначити пріоритет STP 0 на LEAF-01 для VLAN 240',
          analysis:
            'Марна проба (+10 хв MTTR): зміна пріоритету STP на `LEAF-01` не створить відсутній `vlan 240` на `LEAF-02` і не виправить Peer-Link.'
        }
      },
      stage3Hypotheses: {
        'amlag-hyp-1': {
          label: 'На `LEAF-02` відсутній `vlan 240` на `Port-Channel10`, а `Port-Channel1000` (Peer-Link) заблокував VLAN 240/4094 через заміну `trunk group MLAGPEER` на `allowed vlan 100`.',
          feedback:
            'Підтверджено доказами етапу 2: `show mlag config-sanity` прямо фіксує відсутній `vlan 240`, невідповідність `Port-Channel10` і відсутній `trunk group MLAGPEER` на `Port-Channel1000`.'
        },
        'amlag-hyp-2': {
          label: 'Серверний NIC bonding налаштовано в active-backup замість LACP.',
          feedback:
            'Спростовано доказами етапу 2: VLAN 100 проходить на 100% через обидва вузли `LEAF-01` і `LEAF-02` у цьому самому бандлі `Port-Channel10`.'
        },
        'amlag-hyp-3': {
          label: 'Таймер `reload-delay` передчасно завершився на `LEAF-01`.',
          feedback:
            'Спростовано доказами етапу 2: `LEAF-01` перебуває у стані `Active` без перезавантажень; проблема суто в дрейфі VLAN/Peer-Link на `LEAF-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'amlag-act-safe': {
            label: 'Створити `vlan 240` на `LEAF-02`, додати `240` на `Port-Channel10`, прибрати обмежувальний `allowed vlan 100` на `Port-Channel1000` і повернути `switchport trunk group MLAGPEER` (`vlan 4094 trunk group MLAGPEER`), перевіривши чистий `show mlag config-sanity`.',
            feedback:
              'Правильне детерміноване виправлення: вирівнює обидва вузли MLAG, ізолює контрольний `Vlan4094` суто на Peer-Link через `MLAGPEER` та відновлює транзит усіх продакшн-VLAN.'
          },
          'amlag-act-shut-leaf2': {
            label: 'Вимкнути `Port-Channel10` на `LEAF-02`, залишивши трафік лише через `LEAF-01`.',
            feedback:
              'Знижує відмовостійкість і залишає Peer-Link `Vlan4094` зламаним.'
          },
          'amlag-act-allow4094-server': {
            label: 'Видалити `trunk group MLAGPEER` із `vlan 4094` і дозволити `1-4094` на всіх серверних портах.',
            feedback:
              'Небезпечний антипатерн: виводить службовий трафік MLAG (`Vlan4094`) на серверні порти.'
          }
        },
        preconditions: [
          'Зберегти поточні конфігурації на `LEAF-01` та `LEAF-02` (`copy running-config flash:pre-mlag-fix.cfg`).',
          'Переконатися, що обидва вузли мають `vlan 4094 trunk group MLAGPEER` та `no spanning-tree vlan-id 4094`.',
          'Використати атомарну `configure session` (`commit timer`) на `LEAF-02`.'
        ],
        riskWarning:
          'Ніколи не ставте ручні `switchport trunk allowed vlan` на Arista MLAG Peer-Link, які відрізають продакшн-VLAN чи `Vlan4094`; використовуйте `switchport trunk group MLAGPEER`.',
        preventionSummary:
          'Генерувати конфігурації MLAG через Arista AVD / Ansible та інтегрувати JSON-перевірку `show mlag config-sanity` через eAPI у пост-деплойні ворота CI.'
      }
    },
    {
      title: 'Rozbieżność konfiguracji pary Arista EOS MLAG i brak trunk group na Peer-Link',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Arista EOS 4.31 MLAG',
      stage1: {
        ticketSummary:
          'Po dodaniu VLAN 240 (`Prod-K8s`) do pary MLAG `LEAF-01` i `LEAF-02`, dwutorowe serwery na `Port-Channel10` tracą ~50% pakietów i mają problemy z ARP w VLAN 240, podczas gdy VLAN 100 na tym samym `Port-Channel10` działa bezbłędnie.',
        reportedTopology:
          'Para Arista 7050SX3 MLAG (`LEAF-01` + `LEAF-02`, Peer-Link `Port-Channel1000`, kontrolny `Vlan4094` `10.255.254.1/30 <-> .2/30`) -> serwerowe `Port-Channel10` (`Ethernet10` na obu Leaf).',
        initialConstraints:
          'Nie wyłączać `LEAF-01` ani nie przerywać ruchu VLAN 100 na `Port-Channel10`. Nie wyciekać `Vlan4094` na porty serwerowe.'
      },
      stage2Probes: {
        'amlag-probe-sanity': {
          label: 'Uruchomić show mlag, show mlag config-sanity i show mlag interfaces detail',
          analysis:
            'Dowód wysokosygnałowy: `show mlag config-sanity` ujawnia dokładny dryf na `LEAF-02`: brak `vlan 240` na `Port-Channel10` oraz brak `switchport trunk group MLAGPEER` na `Port-Channel1000`!'
        },
        'amlag-probe-trunk-peerlink': {
          label: 'Porównać konfigurację VLAN i trunk-group na Peer-Link między LEAF-01 a LEAF-02',
          analysis:
            'Dowód wysokosygnałowy: na `LEAF-02` zastąpiono `switchport trunk group MLAGPEER` przez `switchport trunk allowed vlan 100`, co wycięło zarówno `Vlan240`, jak i kontrolny `Vlan4094` na Peer-Link.'
        },
        'amlag-probe-lacp-rate': {
          label: 'Zmienić częstotliwość LACP z normal (30s) na fast (1s) na Port-Channel10',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): port `Ethernet10` na `LEAF-02` jest fizycznie UP w grupie LACP; ruch VLAN 240 ginie przez brak definicji VLAN i ucięcie na Peer-Link.'
        },
        'amlag-probe-stp-root': {
          label: 'Wymusić priorytet STP 0 na LEAF-01 dla VLAN 240',
          analysis:
            'Sonda nieprzydatna (+10 min MTTR): zmiana priorytetu STP nie utworzy brakującego `vlan 240` na `LEAF-02` ani nie naprawi Peer-Link.'
        }
      },
      stage3Hypotheses: {
        'amlag-hyp-1': {
          label: '`LEAF-02` nie ma `vlan 240` na `Port-Channel10`, a `Port-Channel1000` (Peer-Link) zablokował VLAN 240/4094 przez zamianę `trunk group MLAGPEER` na `allowed vlan 100`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show mlag config-sanity` wprost zgłasza brakujący `vlan 240`, rozbieżność `Port-Channel10` i brak `trunk group MLAGPEER` na `Port-Channel1000`.'
        },
        'amlag-hyp-2': {
          label: 'Bonding serwerów działa w trybie active-backup zamiast 802.3ad LACP.',
          feedback:
            'Obalone dowodami z etapu 2: VLAN 100 przechodzi bez strat przez oba przełączniki na tym samym `Port-Channel10`.'
        },
        'amlag-hyp-3': {
          label: 'Zegar `reload-delay` wygasł przedwcześnie na `LEAF-01`.',
          feedback:
            'Obalone dowodami z etapu 2: `LEAF-01` jest `Active` bez restartu; usterka polega wyłącznie na dryfie konfiguracji `LEAF-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'amlag-act-safe': {
            label: 'Utworzyć `vlan 240` na `LEAF-02`, dodać `240` do `Port-Channel10`, usunąć `allowed vlan 100` na `Port-Channel1000` i przywrócić `switchport trunk group MLAGPEER` (`vlan 4094 trunk group MLAGPEER`), sprawdzając czysty `show mlag config-sanity`.',
            feedback:
              'Poprawna deterministyczna naprawa: zrównuje konfigurację pary MLAG, izoluje kontrolny `Vlan4094` wyłącznie na Peer-Link i odblokowuje wszystkie VLAN-y produkcyjne.'
          },
          'amlag-act-shut-leaf2': {
            label: 'Wyłączyć `Port-Channel10` na `LEAF-02`, kierując cały ruch na `LEAF-01`.',
            feedback:
              'Osłabia redundancję, łamie wymagania i zostawia uszkodzony Peer-Link `Vlan4094`.'
          },
          'amlag-act-allow4094-server': {
            label: 'Usunąć `trunk group MLAGPEER` z `vlan 4094` i dopuścić `1-4094` na wszystkich portach serwerowych.',
            feedback:
              'Groźny antywzorzec: wypuszcza ruch kontrolny MLAG (`Vlan4094`) w stronę serwerów.'
          }
        },
        preconditions: [
          'Zrobić kopię konfiguracji na `LEAF-01` i `LEAF-02` (`copy running-config flash:pre-mlag-fix.cfg`).',
          'Sprawdzić zgodność `vlan 4094 trunk group MLAGPEER` oraz `no spanning-tree vlan-id 4094`.',
          'Wprowadzić zmianę na `LEAF-02` poprzez atomową `configure session`.'
        ],
        riskWarning:
          'Nigdy nie nakładaj ręcznych filtrów `allowed vlan` na Arista MLAG Peer-Link wycinających VLAN-y produkcyjne lub `Vlan4094`; zawsze używaj `switchport trunk group MLAGPEER`.',
        preventionSummary:
          'Zarządzać parami MLAG z poziomu Arista AVD / Ansible i włączyć walidację JSON `show mlag config-sanity` przez eAPI w potokach CI.'
      }
    }
  );

  // 20. arista-evpn-rt-vni-mismatch
  reg(
    'arista-evpn-rt-vni-mismatch',
    {
      title: 'Невідповідність Route-Target та L3VNI у Arista EOS EVPN Type-2/Type-5',
      severity: 'P1 - Критичний',
      vendorDomain: 'Arista EOS 4.31 BGP EVPN-VXLAN',
      stage1: {
        ticketSummary:
          'Після підключення нового комутатора `LEAF-03` для орендаря `VRF_FINANCE` (VLAN 320, `10.31.20.0/24`), сервери на `LEAF-03` не можуть звʼязатися із серверами `VRF_FINANCE` на `LEAF-01` чи префіксами WAN (`10.99.0.0/16`) за `BORDER-01`, хоча всі сесії BGP EVPN перебувають у стані `Established`.',
        reportedTopology:
          'Arista 7050X3 EVPN-VXLAN Symmetric IRB: `LEAF-01` (`Lo1 10.255.1.11`, VLAN 310), `LEAF-03` (`Lo1 10.255.1.13`, VLAN 320), `BORDER-01` (`Lo1 10.255.1.20`, WAN `10.99.0.0/16`), Spine-RR (`AS 65001`). Стандарт `VRF_FINANCE` — L3VNI `50000` (`RT 65001:50000`).',
        initialConstraints:
          'Не скидати BGP EVPN сесії на Spine Route Reflector і не зачіпати робочий трафік `LEAF-01 <-> BORDER-01`.'
      },
      stage2Probes: {
        'aevpn-probe-bgp-rt': {
          label: 'Перевірити BGP EVPN summary, маршрути Type-5/Type-2 і Route-Target на LEAF-03',
          analysis:
            'Високосигнальний доказ: `LEAF-03` отримує EVPN-маршрути від Spine (`PfxRcd: 142`), але `VRF_FINANCE` відкидає всі Type-2 та Type-5, оскільки має `route-target import/export evpn 65001:50001` замість стандартного `65001:50000`!'
        },
        'aevpn-probe-vxlan-vni': {
          label: 'Перевірити мапінг Vxlan1 L3VNI і show vxlan config-sanity на LEAF-03',
          analysis:
            'Високосигнальний доказ: на `interface Vxlan1` для `VRF_FINANCE` також помилково вказано `vni 50001` замість `50000`. У Symmetric IRB всі VTEP мусять мати однаковий L3VNI (`50000`).'
        },
        'aevpn-probe-underlay-ping': {
          label: 'Пропінгувати віддалені VTEP Loopback1 через underlay',
          analysis:
            'Марна проба (+9 хв MTTR): underlay VTEP абсолютно здоровий; проблема суто в EVPN Route-Target та VXLAN L3VNI.'
        },
        'aevpn-probe-clear-bgp-evpn': {
          label: 'Скинути BGP EVPN сусідство на LEAF-03',
          analysis:
            'Марна проба (+11 хв MTTR): перепідняття сесій не виправить хибні `65001:50001` і `vni 50001`.'
        }
      },
      stage3Hypotheses: {
        'aevpn-hyp-1': {
          label: 'На `LEAF-03` для `VRF_FINANCE` помилково налаштовані Route-Target (`65001:50001` замість `65001:50000`) та L3VNI (`50001` замість `50000`), що блокує імпорт Type-2/Type-5 і декапсуляцію Symmetric IRB.',
          feedback:
            'Підтверджено доказами етапу 2: віддалені маршрути приходять із `RT 65001:50000`, а `Vxlan1` на `LEAF-03` привʼязано до `50001`.'
        },
        'aevpn-hyp-2': {
          label: 'Spine Route Reflector не передає розширені спільноти (`send-community extended`).',
          feedback:
            'Спростовано доказами етапу 2: `show bgp evpn route-type ip-prefix 10.99.0.0/16 detail` на `LEAF-03` бачить `Extcommunity: Route Target:65001:50000`.'
        },
        'aevpn-hyp-3': {
          label: 'На `LEAF-03` відсутній Anycast VARP (`ip virtual-router mac-address`).',
          feedback:
            'Спростовано доказами етапу 2: у таблиці `show ip route vrf VRF_FINANCE` відсутні віддалені маршрути Type-5/Type-2, що є проблемою RT/L3VNI.'
        }
      },
      stage4Remediation: {
        actions: {
          'aevpn-act-safe': {
            label: 'Оновити на `LEAF-03` у `router bgp 65001 -> vrf VRF_FINANCE` значення `route-target import/export evpn 65001:50000` та в `interface Vxlan1` — `vxlan vrf VRF_FINANCE vni 50000`, прибравши помилкові `50001`.',
            feedback:
              'Правильне детерміноване виправлення: вирівнює `LEAF-03` зі стандартом фабрики без впливу на `LEAF-01` чи `BORDER-01`.'
          },
          'aevpn-act-change-leaf1': {
            label: 'Змінити L3VNI та Route-Target на `LEAF-01` і `BORDER-01` на `50001`.',
            feedback:
              'Високий ризик відмови: зруйнує весь робочий фінансовий трафік замість виправлення нового `LEAF-03`.'
          },
          'aevpn-act-import-any': {
            label: 'Прописати `route-target import evpn *:*` без виправлення `Vxlan1` L3VNI.',
            feedback:
              'Небезпечно й неробочо: спричинить витік чужих VRF, а `Vxlan1` із `vni 50001` все одно відкидатиме пакети.'
          }
        },
        preconditions: [
          'Зберегти конфігурацію `LEAF-03` (`copy running-config flash:pre-evpn-rt-fix.cfg`).',
          'Звірити в IPAM/AVD реєстр `VRF_FINANCE`: L3VNI `50000`, RT `65001:50000`.',
          'Перевірити наявність `retain route-target all` на Spine Route Reflector для плавного оновлення маршрутів.'
        ],
        riskWarning:
          'Зміна `vxlan vrf <name> vni` короткочасно перепрограмовує таблиці VTEP; застосовувати атомарно через `configure session`.',
        preventionSummary:
          'Генерувати реєстри VRF/VNI/RT виключно з єдиного NetBox/AVD джерела й тестувати `show bgp evpn` + `show vxlan config-sanity` у CI.'
      }
    },
    {
      title: 'Niezgodność Route-Target i L3VNI w Arista EOS EVPN Type-2/Type-5',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Arista EOS 4.31 BGP EVPN-VXLAN',
      stage1: {
        ticketSummary:
          'Po dodaniu nowego przełącznika `LEAF-03` dla dzierżawcy `VRF_FINANCE` (VLAN 320, `10.31.20.0/24`), serwery na `LEAF-03` nie łączą się z serwerami na `LEAF-01` ani z prefiksami WAN (`10.99.0.0/16`) za `BORDER-01`, mimo stanu `Established` wszystkich sesji BGP EVPN.',
        reportedTopology:
          'Arista 7050X3 EVPN-VXLAN Symmetric IRB: `LEAF-01` (`Lo1 10.255.1.11`, VLAN 310), `LEAF-03` (`Lo1 10.255.1.13`, VLAN 320), `BORDER-01` (`Lo1 10.255.1.20`, WAN `10.99.0.0/16`), Spine-RR (`AS 65001`). Standard `VRF_FINANCE` to L3VNI `50000` (`RT 65001:50000`).',
        initialConstraints:
          'Nie resetować sesji BGP EVPN na Spine Route Reflector i nie przerywać produkcyjnego ruchu `LEAF-01 <-> BORDER-01`.'
      },
      stage2Probes: {
        'aevpn-probe-bgp-rt': {
          label: 'Sprawdzić BGP EVPN summary, trasy Type-5/Type-2 oraz Route-Target na LEAF-03',
          analysis:
            'Dowód wysokosygnałowy: `LEAF-03` odbiera trasy EVPN ze Spine (`PfxRcd: 142`), lecz `VRF_FINANCE` odrzuca wszystkie trasy Type-2 i Type-5 przez błędne `route-target import/export evpn 65001:50001` zamiast `65001:50000`!'
        },
        'aevpn-probe-vxlan-vni': {
          label: 'Sprawdzić mapowanie L3VNI na Vxlan1 i show vxlan config-sanity na LEAF-03',
          analysis:
            'Dowód wysokosygnałowy: na `interface Vxlan1` VRF `VRF_FINANCE` wskazuje L3VNI `50001` zamiast `50000`. W Symmetric IRB wszystkie VTEP-y muszą mieć ten sam L3VNI (`50000`).'
        },
        'aevpn-probe-underlay-ping': {
          label: 'Sprawdzić ping do zdalnych Loopback1 VTEP przez sieć underlay',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): sieć underlay działa poprawnie; czarna dziura wynika wyłącznie z niezgodności RT i L3VNI w warstwie nakładki EVPN.'
        },
        'aevpn-probe-clear-bgp-evpn': {
          label: 'Zrestartować sesje BGP EVPN na LEAF-03',
          analysis:
            'Sonda nieprzydatna (+11 min MTTR): ponowne zestawienie BGP nie naprawi błędnych wpisów `65001:50001` i `vni 50001`.'
        }
      },
      stage3Hypotheses: {
        'aevpn-hyp-1': {
          label: 'Na `LEAF-03` `VRF_FINANCE` używa błędnych Route-Target (`65001:50001` vs `65001:50000`) i błędnego L3VNI (`50001` vs `50000`), blokując import Type-2/Type-5 oraz dekapsulację VXLAN.',
          feedback:
            'Potwierdzone dowodami z etapu 2: zdalne trasy mają `RT 65001:50000`, podczas gdy `LEAF-03` używa `65001:50001` i mapuje `Vxlan1` na `50001`.'
        },
        'aevpn-hyp-2': {
          label: 'Spine Route Reflector wyciął społeczności rozszerzone (`send-community extended`).',
          feedback:
            'Obalone dowodami z etapu 2: `LEAF-03` w szczegółach trasy wyraźnie odbiera atrybut `Extcommunity: Route Target:65001:50000`.'
        },
        'aevpn-hyp-3': {
          label: 'Na `LEAF-03` brakuje konfiguracji Anycast VARP (`ip virtual-router mac-address`).',
          feedback:
            'Obalone dowodami z etapu 2: brak zdalnych prefiksów Type-5/Type-2 w tablicy VRF to wyłącznie wina niezgodności RT/L3VNI.'
        }
      },
      stage4Remediation: {
        actions: {
          'aevpn-act-safe': {
            label: 'Poprawić na `LEAF-03` `route-target import/export evpn 65001:50000` w `VRF_FINANCE` oraz `vxlan vrf VRF_FINANCE vni 50000` na `interface Vxlan1`, usuwając błędne wpisy `50001`.',
            feedback:
              'Poprawna deterministyczna naprawa: zrównuje `LEAF-03` ze standardem fabryki i odblokowuje import tras bez ruszania `LEAF-01` czy `BORDER-01`.'
          },
          'aevpn-act-change-leaf1': {
            label: 'Zmienić L3VNI i Route-Target na `LEAF-01` i `BORDER-01` na `50001`.',
            feedback:
              'Wysokie ryzyko przestoju: zepsułoby cały produkcyjny ruch `VRF_FINANCE` zamiast naprawić nowy `LEAF-03`.'
          },
          'aevpn-act-import-any': {
            label: 'Ustawić `route-target import evpn *:*` bez zmiany L3VNI na `Vxlan1`.',
            feedback:
              'Niebezpieczne i nieskuteczne: powoduje wyciek tras między VRF-ami, a `Vxlan1` nadal odrzuca pakiety przez `vni 50001`.'
          }
        },
        preconditions: [
          'Zapisać backup na `LEAF-03` (`copy running-config flash:pre-evpn-rt-fix.cfg`).',
          'Potwierdzić w rejestrze IPAM/AVD wartości `VRF_FINANCE`: L3VNI `50000`, RT `65001:50000`.',
          'Zweryfikować `retain route-target all` na Spine RR w celu odświeżenia prefiksów.'
        ],
        riskWarning:
          'Zmiana `vxlan vrf <name> vni` chwilowo przeprogramowuje tabele sprzętowe VTEP; wykonać atomowo w `configure session`.',
        preventionSummary:
          'Generować VRF/VNI/RT z jednego źródła NetBox/AVD i uruchamiać zautomatyzowaną walidację `show bgp evpn` oraz `show vxlan config-sanity` dla każdego nowego przełącznika Leaf.'
      }
    }
  );

  // 21. arista-vxlan-mtu-blackhole
  reg(
    'arista-vxlan-mtu-blackhole',
    {
      title: 'Чорна діра MTU (50-байтна інкапсуляція VXLAN з DF=1) в underlay Arista EOS',
      severity: 'P1 - Критичний',
      vendorDomain: 'Arista EOS 4.31 VXLAN Underlay/Overlay',
      stage1: {
        ticketSummary:
          'Після заміни оптичної плати на `Spine-2` у фабриці EVPN-VXLAN між-Leaf SSH і 56-байтні ICMP-пінги проходять нормально, але рукостискання TLS 1.3 та обмін SQL зависають одразу після TCP `SYN-ACK`. Трафік у межах одного Leaf працює бездоганно.',
        reportedTopology:
          '`VM-A` (`10.40.10.10`, `MTU 1500`) -> `LEAF-01` (`VTEP 10.255.1.11`) -> Spine-1 і Spine-2 (eBGP underlay `Ethernet49/1-2`) -> `LEAF-02` (`VTEP 10.255.1.12`) -> `VM-B` (`10.40.20.20`, `MTU 1500`).',
        initialConstraints:
          'Не знижувати MTU гостьових ОС до `1400` на сотнях гіпервізорів, якщо фабрика підтримує jumbo-кадри. Тримати Spine-1 онлайн під час ремонту Spine-2.'
      },
      stage2Probes: {
        'avxlan-probe-df-ping': {
          label: 'Виконати DF=1 MTU-перевірку (1472 проти 1550 байт) між Loopback1 VTEP',
          analysis:
            'Високосигнальний доказ: VXLAN додає 50 байт, перетворюючи 1500B на 1550B із `DF=1`. Пінги `1500` проходять 100%, а `1550 df-bit` падають на половині ECMP-шляхів — вказуючи на вузьке місце MTU `1500` на одному зі Spine!'
        },
        'avxlan-probe-int-mtu': {
          label: 'Перевірити IP MTU на інтерфейсах LEAF-01, Spine-1 і Spine-2',
          analysis:
            'Високосигнальний доказ: після заміни плати на `Spine-2` пропустили `mtu 9214`, залишивши типове `IP MTU 1500`. Будь-який 1550B пакет VXLAN через Spine-2 мовчки відкидається.'
        },
        'avxlan-probe-evpn-mac': {
          label: 'Перевірити таблиці BGP EVPN MAC/IP і VXLAN address-table',
          analysis:
            'Марна проба (+8 хв MTTR): керуюча площина EVPN Type-2 абсолютно справна (SSH та малі пінги ходять); проблема залежить виключно від розміру кадру.'
        },
        'avxlan-probe-tcp-mss': {
          label: 'Перевірити firewalld і налаштування TLS-шифрів на VM-A',
          analysis:
            'Марна проба (+11 хв MTTR): TLS усередині одного Leaf уже працює, що повністю виключає ОС або сертифікати.'
        }
      },
      stage3Hypotheses: {
        'avxlan-hyp-1': {
          label: 'L3-інтерфейси underlay на `Spine-2` лишилися на `MTU 1500`, відкидаючи `1550B` VXLAN-інкапсульовані (`DF=1`) пакети для потоків ECMP через Spine-2.',
          feedback:
            'Підтверджено доказами етапу 2: `size 1550 df-bit` падає на 50% шляхів, а `show interfaces` на Spine-2 фіксує `IP MTU 1500` замість `9214`.'
        },
        'avxlan-hyp-2': {
          label: 'На `LEAF-01` вимкнено BGP ECMP `maximum-paths`, що створює асиметрію.',
          feedback:
            'Спростовано доказами етапу 2: VXLAN — це безстанова UDP-інкапсуляція; асиметрія не ріже пакети рівно вище 1500B.'
        },
        'avxlan-hyp-3': {
          label: 'ACL на Spine-2 блокує UDP порт `4789`.',
          feedback:
            'Спростовано доказами етапу 2: SSH і короткі пінги успішно ходять тим самим тунелем UDP `4789`.'
        }
      },
      stage4Remediation: {
        actions: {
          'avxlan-act-safe': {
            label: 'Плавно вивести Spine-2 через BGP `maintenance`/drain, виставити `mtu 9214` на всіх L3-портах Spine-2, підтвердити `ping ... size 9000 df-bit` і повернути Spine-2 в роботу.',
            feedback:
              'Правильне детерміноване виправлення: вирівнює MTU Spine-2 до `9214` без фрагментації VXLAN та без зміни налаштувань ВМ.'
          },
          'avxlan-act-clear-df': {
            label: 'Дозволити зовнішню IP-фрагментацію VXLAN на лінках 1500B.',
            feedback:
              'Антипатерн: програмна фрагментація кожного кадру VXLAN перевантажує CPU й руйнує апаратне прискорення та ECMP.'
          },
          'avxlan-act-vm-mtu-1400': {
            label: 'Залишити Spine-2 з `MTU 1500` і знизити MTU до `1400` на всіх віртуальних машинах.',
            feedback:
              'Порушує обмеження завдання та створює гетерогенний технічний борг у ЦОД.'
          }
        },
        preconditions: [
          'Зберегти конфігурацію Spine-2 (`copy running-config flash:pre-mtu-fix.cfg`).',
          'Перевірити протокол underlay (OSPF вимагає збігу MTU по обидва боки, інакше зависне в `EXSTART`; eBGP ігнорує MTU при встановленні сесії).',
          'Використати BGP `graceful-shutdown` / `maintenance` перед перемиканням MTU інтерфейсів.'
        ],
        riskWarning:
          'Зміна `mtu 9214` може скинути піднятий інтерфейс або зламати OSPF `EXSTART` при розбіжності; спершу відводьте трафік зі Spine-2 через режим maintenance.',
        preventionSummary:
          'Закріпити глобальне налаштування `interface defaults ethernet mtu 9214` у шаблонах EOS і запускати автотест `ping df-bit size 9000` між VTEP після кожної заміни плати/оптики.'
      }
    },
    {
      title: 'Czarna dziura MTU (enkapsulacja VXLAN +50B z DF=1) w sieci underlay Arista EOS',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Arista EOS 4.31 VXLAN Underlay/Overlay',
      stage1: {
        ticketSummary:
          'Po wymianie karty liniowej na `Spine-2` w fabryce EVPN-VXLAN sesje SSH i 56-bajtowe pingi między Leaf działają, ale uściski TLS 1.3 i duże zapytania SQL zawieszają się zaraz po TCP `SYN-ACK`. Ruch w obrębie tego samego Leaf działa bez problemu.',
        reportedTopology:
          '`VM-A` (`10.40.10.10`, `MTU 1500`) -> `LEAF-01` (`VTEP 10.255.1.11`) -> Spine-1 i Spine-2 (underlay eBGP `Ethernet49/1-2`) -> `LEAF-02` (`VTEP 10.255.1.12`) -> `VM-B` (`10.40.20.20`, `MTU 1500`).',
        initialConstraints:
          'Nie obniżać MTU do `1400` na setkach hypervisorów i maszyn wirtualnych. Utrzymać Spine-1 w ruchu podczas naprawy Spine-2.'
      },
      stage2Probes: {
        'avxlan-probe-df-ping': {
          label: 'Wykonać test DF=1 MTU (1472 vs 1550 bajtów) między adresami Loopback1 VTEP',
          analysis:
            'Dowód wysokosygnałowy: nagłówek VXLAN dodaje 50 bajtów do ramki 1500B (`1550B` z `DF=1`). `1500` przechodzi w 100%, natomiast `1550 df-bit` spada na połowie ścieżek ECMP — wskazując na wąskie gardło `MTU 1500` na jednym Spine!'
        },
        'avxlan-probe-int-mtu': {
          label: 'Sprawdzić MTU na interfejsach L3 LEAF-01, Spine-1 i Spine-2',
          analysis:
            'Dowód wysokosygnałowy: przy rekonfiguracji Spine-2 pominięto `mtu 9214`, zostawiając domyślne `IP MTU 1500`. Każda ramka VXLAN 1550B skierowana przez Spine-2 jest po cichu odrzucana.'
        },
        'avxlan-probe-evpn-mac': {
          label: 'Sprawdzić tablice BGP EVPN MAC/IP i VXLAN address-table',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): płaszczyzna sterowania EVPN Type-2 jest w pełni zdrowa, skoro SSH i małe pingi przechodzą.'
        },
        'avxlan-probe-tcp-mss': {
          label: 'Sprawdzić firewalld oraz szyfry TLS na VM-A',
          analysis:
            'Sonda nieprzydatna (+11 min MTTR): TLS w obrębie jednego Leaf już działa poprawnie, co wyklucza firewall hosta i konfigurację TLS.'
        }
      },
      stage3Hypotheses: {
        'avxlan-hyp-1': {
          label: 'Interfejsy underlay L3 na `Spine-2` pozostały z domyślnym `MTU 1500`, odrzucając ramki VXLAN `1550B` (`DF=1`) dla przepływów ECMP przez Spine-2.',
          feedback:
            'Potwierdzone dowodami z etapu 2: test `size 1550 df-bit` traci pakiety na połowie ścieżek ECMP, a `show interfaces` na Spine-2 wykazuje `IP MTU 1500`.'
        },
        'avxlan-hyp-2': {
          label: 'Wyłączone BGP ECMP `maximum-paths` na `LEAF-01` powoduje asymetrię.',
          feedback:
            'Obalone dowodami z etapu 2: bezstanowa enkapsulacja UDP VXLAN nie odrzuca wybiórczo pakietów powyżej 1500B z powodu asymetrii.'
        },
        'avxlan-hyp-3': {
          label: 'Lista ACL na Spine-2 blokuje port UDP `4789`.',
          feedback:
            'Obalone dowodami z etapu 2: ruch SSH oraz małe pakiety ICMP przechodzą poprawnie tym samym tunelem UDP `4789`.'
        }
      },
      stage4Remediation: {
        actions: {
          'avxlan-act-safe': {
            label: 'Łagodnie opróżnić ruch ze Spine-2 trybem BGP `maintenance`, ustawić `mtu 9214` na wszystkich portach L3 Spine-2, potwierdzić `ping ... size 9000 df-bit` i przywrócić Spine-2.',
            feedback:
              'Poprawna deterministyczna naprawa: wyrównuje MTU Spine-2 ze Spine-1 (`9214`) bez fragmentacji i bez dotykania gości VM.'
          },
          'avxlan-act-clear-df': {
            label: 'Zezwolić na fragmentację IP pakietów VXLAN w warstwie underlay.',
            feedback:
              'Groźny antywzorzec wydajnościowy: fragmentacja ramek VXLAN obciąża procesory i zaburza sprzętowy balans ECMP.'
          },
          'avxlan-act-vm-mtu-1400': {
            label: 'Zostawić `MTU 1500` na Spine-2 i ręcznie obniżyć MTU do `1400` na wszystkich VM.',
            feedback:
              'Łamie ograniczenie zadania i tworzy trudny w utrzymaniu dług techniczny.'
          }
        },
        preconditions: [
          'Zapisać backup konfiguracji Spine-2 (`copy running-config flash:pre-mtu-fix.cfg`).',
          'Uwzględnić używany protokół underlay (OSPF wymaga zgodnego MTU po obu stronach pod groźbą zawieszenia `EXSTART`).',
          'Przesunąć ruch przez profil `maintenance` przed zmianą MTU.'
        ],
        riskWarning:
          'Zmiana `mtu 9214` potrafi krótko zresetować stan interfejsu lub zatrzymać OSPF w `EXSTART`. Zawsze najpierw zdejmij ruch BGP ze Spine-2.',
        preventionSummary:
          'Wymusić `interface defaults ethernet mtu 9214` w szablonach EOS i włączyć testy `size 9000 df-bit` między VTEP po każdej wymianie sprzętu.'
      }
    }
  );

  // 22. extreme-spbm-isid-mapping-error
  reg(
    'extreme-spbm-isid-mapping-error',
    {
      title: 'Помилка привʼязки SPBM I-SID / C-VLAN / B-VLAN на Extreme Fabric Engine (VOSS)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Extreme Fabric Engine (VOSS) 9.4 SPBM',
      stage1: {
        ticketSummary:
          'Після підключення нового вузла `BEB-03` у кампусну мережу Extreme Fabric Engine SPBM для сервісу `Corp-CCTV`, камери на `BEB-03` (VLAN 120, `10.120.0.30/24`) не отримують ARP-відповіді від центрального NVR (`10.120.0.10/24`) на `BEB-01`. Сусідства IS-IS та Management VLAN 10 на `BEB-03` працюють нормально.',
        reportedTopology:
          'Ядро SPBM (`B-VLAN 4051` Primary / `4052` Secondary): `BEB-01` (`NVR`, `VLAN 120 -> I-SID 201200`), `BEB-02` (`VLAN 220 -> I-SID 201200`) <-> Core `BCB-01` <-> `BEB-03` (`CCTV`, `VLAN 120`).',
        initialConstraints:
          'Не переривати робочі потоки камер `BEB-01 <-> BEB-02` у `I-SID 201200` і не втратити Management VLAN 10 (`I-SID 100010`) на `BEB-03`.'
      },
      stage2Probes: {
        'espbm-probe-isid-bvid': {
          label: 'Порівняти мапінг VLAN-to-I-SID та B-VLAN SPBM на BEB-01 і BEB-03',
          analysis:
            'Високосигнальний доказ: виявлено дві помилки на `BEB-03`: (1) `VLAN 120` привʼязано до `I-SID 201210` замість `201200`; (2) налаштовано лише первинний B-VLAN `4051` без вторинного B-VLAN `4052`, який несе парний `I-SID 201200`!'
        },
        'espbm-probe-fib': {
          label: 'Перевірити таблиці SPBM multicast-fib та unicast-fib для I-SID 201200 і B-VLAN 4052',
          analysis:
            'Високосигнальний доказ: пояснює, чому VLAN 10 (`I-SID 100010` — непарний -> B-VLAN `4051`) працює, тоді як парний `I-SID 201200` (`B-VLAN 4052`) взагалі не має SPBM-шляху до `BEB-03`.'
        },
        'espbm-probe-stp-uni': {
          label: 'Перевірити стан Spanning Tree / MSTP на портах камер UNI на BEB-03',
          analysis:
            'Марна проба (+8 хв MTTR): локальна комутація VLAN 120 на UNI працює; збій полягає у відсутності `B-VLAN 4052` та хибному `I-SID` у магістралі SPBM.'
        },
        'espbm-probe-clear-isis': {
          label: 'Скинути IS-IS сусідство на NNI-аплайнку BEB-03',
          analysis:
            'Марна проба (+12 хв MTTR): IS-IS уже у стані `UP` (доведено роботою VLAN 10), скидання лише перерве керування без створення `B-VLAN 4052` або виправлення `I-SID`.'
        }
      },
      stage3Hypotheses: {
        'espbm-hyp-1': {
          label: 'На `BEB-03` локальний `VLAN 120` привʼязано до хибного `I-SID 201210` замість `201200` та пропущено вторинний `B-VLAN 4052` у SPBM і NNI, що ізолювало парний `I-SID 201200`.',
          feedback:
            'Підтверджено доказами етапу 2: `show vlan i-sid` фіксує `201210`, а `show isis spbm` доводить відсутність `B-VLAN 4052` на `BEB-03`.'
        },
        'espbm-hyp-2': {
          label: 'Локальна розбіжність C-VLAN: `BEB-02` використовує VLAN 220, а `BEB-01` і `BEB-03` — VLAN 120.',
          feedback:
            'Спростовано архітектурою SPBM: C-VLAN мають суто локальне значення на краю — `BEB-02` з VLAN 220 працює бездоганно завдяки спільному `I-SID 201200`.'
        },
        'espbm-hyp-3': {
          label: 'Ядро `BCB-01` не вивчило MAC-адреси камер у своїй CAM-таблиці.',
          feedback:
            'Спростовано архітектурою SPBM: проміжні BCB-комутатори 802.1ah MAC-in-MAC ніколи не вивчають клієнтські C-MAC, форвардячи лише за `B-MAC` і `B-VLAN`.'
        }
      },
      stage4Remediation: {
        actions: {
          'espbm-act-safe': {
            label: 'Створити `B-VLAN 4052` (`spbm-bvlan`), додати `4052` у `isis spbm 1 b-vid 4051,4052 primary 4051` і порти NNI, відвʼязати хибний `201210` і привʼязати `VLAN 120` до `i-sid 201200` на `BEB-03`.',
            feedback:
              'Правильне детерміноване виправлення: будує дерево парних ECT у `B-VLAN 4052` і включає `BEB-03` у сервіс `I-SID 201200` без впливу на `BEB-01`/`BEB-02`.'
          },
          'espbm-act-change-beb1': {
            label: 'Перевести `BEB-01` і `BEB-02` на `I-SID 201210` і прибрати `B-VLAN 4052` всюди.',
            feedback:
              'Високий ризик збою: зламає робочий запис NVR і знищить парне/непарне балансування ECT по ядру SPBM.'
          },
          'espbm-act-extend-cvlan': {
            label: 'Протягнути клієнтський `VLAN 120` напряму через транк NNI, вимкнувши SPBM на `1/49`.',
            feedback:
              'Руйнує архітектуру SPBM і все одно не зʼєднає з локальним `VLAN 220` на `BEB-02`.'
          }
        },
        preconditions: [
          'Зберегти конфігурацію на `BEB-03` (`save config file pre-spbm-fix.cfg`).',
          'Перевірити, що `201210` не зайнятий іншим орендарем на `BEB-03`.',
          'Переконатися, що порт на сусідньому `BCB-01` до `BEB-03` уже містить `B-VLAN 4051,4052`.'
        ],
        riskWarning:
          'При додаванні `b-vid 4052` у NNI переконайтеся, що обидва B-VLAN `4051,4052` активні в `show isis spbm` без розриву існуючої суміжності IS-IS.',
        preventionSummary:
          'Використовувати стандартизовані шаблони VOSS з обома B-VLAN (`4051,4052`) і перевіряти `show isis spbm multicast-fib i-sid` перед прийомом у ExtremeCloud IQ Site Engine.'
      }
    },
    {
      title: 'Błąd mapowania SPBM I-SID / C-VLAN / B-VLAN na Extreme Fabric Engine (VOSS)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Extreme Fabric Engine (VOSS) 9.4 SPBM',
      stage1: {
        ticketSummary:
          'Po dodaniu przełącznika `BEB-03` do sieci kampusowej Extreme Fabric Engine SPBM dla `Corp-CCTV`, kamery w VLAN 120 (`10.120.0.30/24`) nie rozwiązują ARP centralnego NVR (`10.120.0.10/24`) na `BEB-01`. Sąsiedztwa IS-IS oraz Management VLAN 10 na `BEB-03` działają poprawnie.',
        reportedTopology:
          'Szkielet SPBM (`B-VLAN 4051` Primary / `4052` Secondary): `BEB-01` (`NVR`, `VLAN 120 -> I-SID 201200`), `BEB-02` (`VLAN 220 -> I-SID 201200`) <-> Core `BCB-01` <-> `BEB-03` (`Kamery`, `VLAN 120`).',
        initialConstraints:
          'Nie przerywać strumieni `BEB-01 <-> BEB-02` w `I-SID 201200` ani nie odciąć zarządzania `VLAN 10` (`I-SID 100010`) na `BEB-03`.'
      },
      stage2Probes: {
        'espbm-probe-isid-bvid': {
          label: 'Porównać powiązania VLAN-to-I-SID oraz B-VLAN SPBM na BEB-01 i BEB-03',
          analysis:
            'Dowód wysokosygnałowy: dwie dokładne usterki na `BEB-03`: (1) `VLAN 120` przypisano do `I-SID 201210` zamiast `201200`; (2) brak zapasowego `B-VLAN 4052` przenoszącego parzyste numery `I-SID`, takie jak `201200`!'
        },
        'espbm-probe-fib': {
          label: 'Sprawdzić tablice SPBM multicast-fib i unicast-fib dla I-SID 201200 oraz B-VLAN 4052',
          analysis:
            'Dowód wysokosygnałowy: wyjaśnia, dlaczego nieparzysty `I-SID 100010` (`B-VLAN 4051`) działa bez zarzutu, podczas gdy parzysty `I-SID 201200` (`B-VLAN 4052`) nie ma żadnych wpisów w kierunku `BEB-03`.'
        },
        'espbm-probe-stp-uni': {
          label: 'Sprawdzić stan Spanning Tree / MSTP na portach kamer UNI na BEB-03',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): lokalne przełączanie C-VLAN 120 działa poprawnie; problemem jest wyłącznie brak `B-VLAN 4052` i błędny `I-SID` w SPBM.'
        },
        'espbm-probe-clear-isis': {
          label: 'Zrestartować sąsiedztwo IS-IS na porcie NNI przełącznika BEB-03',
          analysis:
            'Sonda nieprzydatna (+12 min MTTR): IS-IS już działa (`UP`), co potwierdza VLAN 10; reset zakłóci ruch zarządzający bez naprawy `B-VLAN 4052` ani `I-SID`.'
        }
      },
      stage3Hypotheses: {
        'espbm-hyp-1': {
          label: 'Na `BEB-03` `VLAN 120` powiązano ze złym `I-SID 201210` zamiast `201200` oraz pominięto `B-VLAN 4052` w konfiguracji SPBM i NNI, co odcięło parzysty `I-SID 201200`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show vlan i-sid` zwraca `201210`, a `show isis spbm` oraz `unicast-fib vlan 4052` potwierdzają brak `B-VLAN 4052`.'
        },
        'espbm-hyp-2': {
          label: 'Niezgodność lokalnych C-VLAN: `BEB-02` używa VLAN 220, a `BEB-01` i `BEB-03` używają VLAN 120.',
          feedback:
            'Obalone przez architekturę SPBM: C-VLAN mają znaczenie czysto lokalne na brzegu — `BEB-02` działa poprawnie, ponieważ mapuje VLAN 220 na wspólny `I-SID 201200`.'
        },
        'espbm-hyp-3': {
          label: 'Rdzeń `BCB-01` nie nauczył się adresów MAC kamer w tablicy CAM.',
          feedback:
            'Obalone przez architekturę SPBM: przełączniki rdzeniowe BCB w 802.1ah MAC-in-MAC nigdy nie uczą się C-MAC klientów, przekazując ramki wyłącznie po `B-MAC` i `B-VLAN`.'
        }
      },
      stage4Remediation: {
        actions: {
          'espbm-act-safe': {
            label: 'Utworzyć `B-VLAN 4052` (`spbm-bvlan`), dodać `4052` do `isis spbm 1 b-vid 4051,4052 primary 4051` i łączy NNI, usunąć błędne `201210` oraz przypisać `VLAN 120` do `i-sid 201200` na `BEB-03`.',
            feedback:
              'Poprawna deterministyczna naprawa: buduje brakujące drzewo ECT `B-VLAN 4052` i dołącza `BEB-03` do `Corp-CCTV` `I-SID 201200` bez naruszania `BEB-01` i `BEB-02`.'
          },
          'espbm-act-change-beb1': {
            label: 'Zmienić `BEB-01` i `BEB-02` na `I-SID 201210` i wymusić wszystko w `B-VLAN 4051`.',
            feedback:
              'Wysokie ryzyko przestoju: przerywa produkcyjne nagrania NVR i niszczy równoważenie ruchu ECT na dwóch B-VLAN.'
          },
          'espbm-act-extend-cvlan': {
            label: 'Rozciągnąć natywnie `VLAN 120` przez port NNI bez enkapsulacji SPBM.',
            feedback:
              'Łamie architekturę Fabric Connect i nadal nie skomunikuje się z lokalnym `VLAN 220` na `BEB-02`.'
          }
        },
        preconditions: [
          'Zapisać konfigurację na `BEB-03` (`save config file pre-spbm-fix.cfg`).',
          'Potwierdzić, że `201210` nie jest wykorzystywane przez innego klienta na `BEB-03`.',
          'Zweryfikować obecność `B-VLAN 4051,4052` na porcie NNI w `BCB-01` w stronę `BEB-03`.'
        ],
        riskWarning:
          'Upewnij się, że dodanie `b-vid 4052` nie zrywa sesji IS-IS i oba B-VLAN `4051` oraz `4052` widnieją jako aktywne w `show isis spbm`.',
        preventionSummary:
          'Stosować szablony wdrożeniowe VOSS blokujące oba B-VLAN (`4051,4052`) i wymusić kontrolę `show isis spbm multicast-fib i-sid` przed odbiorem w XIQ Site Engine.'
      }
    }
  );

  // 23. extreme-smlt-vist-connectivity-drop
  reg(
    'extreme-smlt-vist-connectivity-drop',
    {
      title: 'Падіння vIST та втрата звʼязку з одиночним orphan-хостом у кластері Extreme SMLT',
      severity: 'P1 - Критичний',
      vendorDomain: 'Extreme Fabric Engine (VOSS) 9.4 SMLT / vIST',
      stage1: {
        ticketSummary:
          'На кластері ядра `CORE-A` та `CORE-B` (Fabric Engine vIST/SMLT), двогомінговий комутатор `DIST-09` (`mlt 12` LACP) фіксує ~50% втрат до одиночного ERP-сервера `10.50.12.90`, підключеного напряму до `CORE-A`, а також сповіщення про конфлікт LACP-партнера.',
        reportedTopology:
          'Кластер `CORE-A` (`10.255.10.1`) та `CORE-B` (`10.255.10.2`) Fabric Engine VSP 7400 vIST/SMLT (тунель `vlan 4000`, `i-sid 4000`) -> `DIST-09` (`mlt 12` LACP до `CORE-A 1/12` і `CORE-B 1/12`). Сервер `10.50.12.90` підʼєднано лише до `CORE-A 1/5`.',
        initialConstraints:
          'Не перезавантажувати `CORE-A` (на якому підключено `10.50.12.90`) і не чіпати `DIST-09`.'
      },
      stage2Probes: {
        'esmlt-probe-vist-smlt': {
          label: 'Перевірити стан Virtual IST (vIST) та статус MLT SMLT на CORE-A і CORE-B',
          analysis:
            'Високосигнальний доказ: `vIST` між `CORE-A` і `CORE-B` у стані `DOWN`! Через втрату синхронізації `CORE-B` опустив `MLT 12` у звичайний режим `norm` із власним окремим LACP System ID і не може переслати пакети на orphan-сервер `10.50.12.90` через `I-SID 4000`!'
        },
        'esmlt-probe-vist-transport': {
          label: 'Перевірити транспортний VLAN 4000 / I-SID 4000 і IP-звʼязність між вузлами vIST',
          analysis:
            'Високосигнальний доказ: на `CORE-B` під час чистки VLAN випадково видалили `vlan i-sid 4000 4000`, що обірвало тунель SPBM `vIST` для keepalive, MAC-синхронізації та трафіку одиночних серверів між `CORE-A` і `CORE-B`.'
        },
        'esmlt-probe-lacp-timers': {
          label: 'Перемкнути таймери LACP short/long на аплайнках DIST-09',
          analysis:
            'Марна проба (+9 хв MTTR): зміна таймерів не відновить втрачений `I-SID 4000` тунель `vIST` і статус `smlt` на `CORE-B`.'
        },
        'esmlt-probe-clear-arp-core': {
          label: 'Очистити ARP і MAC-таблицю на CORE-A',
          analysis:
            'Марна проба (+10 хв MTTR): `CORE-A` бездоганно знає порт `1/5`; збій відбувається на пакетах, які потрапляють на ізольований `CORE-B`.'
        }
      },
      stage3Hypotheses: {
        'esmlt-hyp-1': {
          label: 'Видалення `vlan i-sid 4000 4000` на `CORE-B` обірвало тунель `vIST` (`10.255.10.1 <-> 10.255.10.2`), перевело `MLT 12` на `CORE-B` в `norm` і призвело до чорної діри для трафіку до одиночного `10.50.12.90`.',
          feedback:
            'Підтверджено доказами етапу 2: `show virtual-ist` у стані `DOWN`, `show smlt mlt` на `CORE-B` показує `Current Type: norm`, а `I-SID 4000` відсутній у `VLAN 4000` на `CORE-B`.'
        },
        'esmlt-hyp-2': {
          label: 'На сервері `10.50.12.90` трапився duplex mismatch на порту `CORE-A 1/5`.',
          feedback:
            'Спростовано доказами етапу 2: увесь трафік, що йде через `CORE-A`, досягає `10.50.12.90` без втрат.'
        },
        'esmlt-hyp-3': {
          label: 'У ядрі впав IS-IS SPBM `B-VLAN 4051`.',
          feedback:
            'Спростовано доказами етапу 2: `vIST` впав конкретно через відсутність `I-SID 4000` на `VLAN 4000` вузла `CORE-B`.'
        }
      },
      stage4Remediation: {
        actions: {
          'esmlt-act-safe': {
            label: 'Відновити `vlan i-sid 4000 4000` на `CORE-B` (за потреби коротко заблокувавши порт `CORE-B 1/12`, щоб `DIST-09` ішов суто через `CORE-A` під час ресинхронізації), перевірити `show virtual-ist` `Status: UP` і `show smlt mlt` `Current Type: smlt`, потім увімкнути `1/12`.',
            feedback:
              'Правильне детерміноване виправлення: зберігає безперебійну роботу `10.50.12.90` на `CORE-A`, відновлює `vIST` через `I-SID 4000` та повертає `CORE-B` `MLT 12` в єдиний SMLT.'
          },
          'esmlt-act-delete-vist': {
            label: 'Видалити `virtual-ist` на обох вузлах і запустити `MLT 12` автономно.',
            feedback:
              'Важка аварія: без `vIST` пара `CORE-A`/`CORE-B` не має спільного System ID SMLT та синхронізації MAC/ARP.'
          },
          'esmlt-act-reboot-corea': {
            label: 'Перезавантажити `CORE-A`, щоб основним став `CORE-B`.',
            feedback:
              'Порушує обмеження й обрушує `10.50.12.90`, бо сервер підключено лише до `CORE-A`.'
          }
        },
        preconditions: [
          'Переконатися, що `CORE-A` `MLT 12` (`1/12`) справно пропускає трафік `DIST-09`.',
          'Перевірити наявність IP `10.255.10.2/30` на `vlan 4000` і `virtual-ist peer-ip 10.255.10.1 vlan 4000` на `CORE-B`.',
          'Зробити снапшот `save config file pre-vist-fix.cfg` на обох комутаторах.'
        ],
        riskWarning:
          'Ніколи не змінюйте та не видаляйте інфраструктурний `VLAN 4000 / I-SID 4000` (`vIST`) у робочому кластері SMLT; без `vIST` одиночні orphan-сервери губляться на парному комутаторі.',
        preventionSummary:
          'Захистити сервісний `vIST` (`4000`) шаблонами RBAC, додати алерти на `vIST Status Down` і підключити критичні сервери на кшталт `10.50.12.90` двогомінгово через SMLT.'
      }
    },
    {
      title: 'Awaria tunelu vIST i czarna dziura ruchu do pojedynczego serwera w klastrze Extreme SMLT',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Extreme Fabric Engine (VOSS) 9.4 SMLT / vIST',
      stage1: {
        ticketSummary:
          'Na klastrze rdzeniowym `CORE-A` i `CORE-B` (Fabric Engine vIST/SMLT), przełącznik `DIST-09` (`mlt 12` LACP) raportuje ~50% strat do pojedynczego serwera ERP `10.50.12.90` wpiętego wyłącznie do `CORE-A` oraz alarmy niezgodności partnera LACP.',
        reportedTopology:
          'Klaster `CORE-A` (`10.255.10.1`) i `CORE-B` (`10.255.10.2`) VSP 7400 vIST/SMLT (tunel `vlan 4000`, `i-sid 4000`) -> `DIST-09` (`mlt 12` do `CORE-A 1/12` oraz `CORE-B 1/12`). Serwer `10.50.12.90` wpięty jest tylko do `CORE-A 1/5`.',
        initialConstraints:
          'Nie wyłączać `CORE-A` (gdzie podłączony jest serwer `10.50.12.90`) ani nie restartować `DIST-09`.'
      },
      stage2Probes: {
        'esmlt-probe-vist-smlt': {
          label: 'Sprawdzić stan Virtual IST (vIST) oraz status SMLT MLT na CORE-A i CORE-B',
          analysis:
            'Dowód wysokosygnałowy: `vIST` między `CORE-A` a `CORE-B` jest `DOWN`! Bez synchronizacji `CORE-B` zdegradował `MLT 12` do trybu `norm` z własnym System ID LACP i nie potrafi przekazać pakietów przez `I-SID 4000` do serwera `10.50.12.90` na `CORE-A`!'
        },
        'esmlt-probe-vist-transport': {
          label: 'Zweryfikować tunel transportowy VLAN 4000 / I-SID 4000 i osiągalność IP między węzłami vIST',
          analysis:
            'Dowód wysokosygnałowy: podczas porządków VLAN na `CORE-B` omyłkowo usunięto `vlan i-sid 4000 4000`, co przerwało tunel SPBM `vIST` przenoszący keepalive i ruch orphan między `CORE-A` i `CORE-B`.'
        },
        'esmlt-probe-lacp-timers': {
          label: 'Zmienić czasy LACP short/long na uplinku DIST-09',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): zmiana zegarów nie przywróci usuniętego `I-SID 4000` ani nie przywróci trybu `smlt` na `CORE-B`.'
        },
        'esmlt-probe-clear-arp-core': {
          label: 'Wyczyścić tablice ARP i MAC na CORE-A',
          analysis:
            'Sonda nieprzydatna (+10 min MTTR): `CORE-A` widzi serwer na `1/5` bez problemu; usterka dotyczy pakietów wpadających przez `CORE-B`.'
        }
      },
      stage3Hypotheses: {
        'esmlt-hyp-1': {
          label: 'Usunięcie `vlan i-sid 4000 4000` na `CORE-B` przerwało tunel `vIST` (`10.255.10.1 <-> 10.255.10.2`), zdegradowało `MLT 12` na `CORE-B` do `norm` i odcięło ruch przez `CORE-B` do `10.50.12.90`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show virtual-ist` zgłasza `DOWN`, `show smlt mlt` na `CORE-B` pokazuje `Current Type: norm`, a `I-SID 4000` zniknął z `VLAN 4000` na `CORE-B`.'
        },
        'esmlt-hyp-2': {
          label: 'Serwer `10.50.12.90` ma niezgodność dupleksu na porcie `CORE-A 1/5`.',
          feedback:
            'Obalone dowodami z etapu 2: ruch kierowany przez `CORE-A` dochodzi do `10.50.12.90` niezawodnie.'
        },
        'esmlt-hyp-3': {
          label: 'Awarii uległ `B-VLAN 4051` IS-IS SPBM między `CORE-A` a `CORE-B`.',
          feedback:
            'Obalone dowodami z etapu 2: `vIST` upadł bezpośrednio przez wycięcie mapowania `I-SID 4000` na `CORE-B`.'
        }
      },
      stage4Remediation: {
        actions: {
          'esmlt-act-safe': {
            label: 'Przywrócić `vlan i-sid 4000 4000` na `CORE-B` (ewentualnie blokując na moment port `CORE-B 1/12`, by `DIST-09` szedł wyłącznie przez `CORE-A` podczas synchronizacji), potwierdzić `show virtual-ist` `Status: UP` oraz `show smlt mlt` `smlt`, a następnie włączyć `1/12`.',
            feedback:
              'Poprawna deterministyczna naprawa: chroni ruch do `10.50.12.90` na `CORE-A`, odnawia tunel `vIST` `I-SID 4000` i przywraca skoordynowane SMLT na `CORE-B`.'
          },
          'esmlt-act-delete-vist': {
            label: 'Usunąć `virtual-ist` z obu węzłów i zostawić `MLT 12` niezależnie.',
            feedback:
              'Poważna awaria: bez `vIST` węzły nie dzielą wirtualnego System ID LACP ani tablic MAC/ARP.'
          },
          'esmlt-act-reboot-corea': {
            label: 'Zrestartować `CORE-A`, aby przekazać rolę główną do `CORE-B`.',
            feedback:
              'Łamie ograniczenie i powoduje pełną awarię serwera `10.50.12.90`, wpiętego tylko do `CORE-A`.'
          }
        },
        preconditions: [
          'Zweryfikować zdrowie `CORE-A` `MLT 12` (`1/12`) dla ruchu z `DIST-09`.',
          'Potwierdzić obecność IP `10.255.10.2/30` na `vlan 4000` oraz `virtual-ist peer-ip 10.255.10.1 vlan 4000` na `CORE-B`.',
          'Zapisać stan `save config file pre-vist-fix.cfg` na obu węzłach.'
        ],
        riskWarning:
          'Nigdy nie usuwaj infrastrukturalnego `VLAN 4000 / I-SID 4000` (`vIST`) na żywym klastrze SMLT; bez `vIST` osierocone serwery pojedyncze tracą osiągalność przez drugiego partnera.',
        preventionSummary:
          'Chronić konfigurację `vIST` (`4000`) mechanizmami RBAC, monitorować pułapki `vIST Status Down` i podłączyć kluczowe serwery jak `10.50.12.90` dwutorowo przez SMLT.'
      }
    }
  );

  // 24. k8s-service-no-usable-endpoints
  reg(
    'k8s-service-no-usable-endpoints',
    {
      title: 'Відмова зʼєднання (Connection Refused) до Kubernetes Service: порожній EndpointSlice',
      severity: 'P1 - Критичний',
      vendorDomain: 'Kubernetes 1.30 Services & EndpointSlices',
      stage1: {
        ticketSummary:
          'Після релізу `billing-api` v2.4 у namespace `prod-billing` поди фронтенду при виклику `http://billing-svc.prod-billing.svc.cluster.local:8080/v1/charge` миттєво отримують `Connection refused`, хоча всі 3 поди мають статус `Running` без перезапусків.',
        reportedTopology:
          '`frontend-web` (`ns: prod-web`) -> CoreDNS (`ClusterIP 10.96.88.24:8080`) -> `Service/billing-svc` -> `Deployment/billing-api` (3 репліки в `prod-billing`).',
        initialConstraints:
          'Не видаляти перевірку `readinessProbe` у продакшн-подах і не перезапускати CNI DaemonSet.'
      },
      stage2Probes: {
        'ksvc-probe-ep-pods': {
          label: 'Перевірити EndpointSlices сервісу, готовність Pod (READY) і мітки labels',
          analysis:
            'Високосигнальний доказ: дві миттєві проблеми: (1) селектор `billing-svc` (`app=billing,track=v2`) не збігається з мітками жодного пода (`app=billing-api,release=v2`), тому `EndpointSlice` порожній; (2) поди перебувають у `READY 0/1`!'
        },
        'ksvc-probe-describe': {
          label: 'Описати порти Service та події Pod (ReadinessProbe і containerPort)',
          analysis:
            'Високосигнальний доказ: `targetPort: 80` не збігається з портом контейнера `8080`, а `readinessProbe` опитує `:8081/readyz` замість `:8080/healthz`, тримаючи всі поди в `Ready: False` (`0/1`).'
        },
        'ksvc-probe-coredns-logs': {
          label: 'Перевірити логи CoreDNS для billing-svc',
          analysis:
            'Марна проба (+8 хв MTTR): `Connection refused` означає, що DNS уже успішно віддав ClusterIP, а локальний datapath вузла відхилив TCP SYN через відсутність жодного endpoint.'
        },
        'ksvc-probe-restart-deploy': {
          label: 'Виконати kubectl rollout restart deployment/billing-api',
          analysis:
            'Марна проба (+10 хв MTTR): рестарт заново створить поди з тими самими розбіжними мітками й хибною `readinessProbe`.'
        }
      },
      stage3Hypotheses: {
        'ksvc-hyp-1': {
          label: 'Порожній `EndpointSlice` через три розбіжності релізу: `Service` `selector` не збігається з мітками подів, `targetPort: 80` не відповідає порту `8080`, а `readinessProbe` стукає в `:8081/readyz` (`READY 0/1`).',
          feedback:
            'Підтверджено доказами етапу 2: `get endpointslices` повертає `<none>`, `get pods --show-labels` фіксує розбіжність міток і `0/1`, а `describe` викриває `80` та `:8081/readyz`.'
        },
        'ksvc-hyp-2': {
          label: 'Упав `kube-proxy` або Cilium `kube-proxy-replacement` на воркерах.',
          feedback:
            'Спростовано доказами етапу 2: сам обʼєкт `EndpointSlice` на control-plane порожній — жоден dataplane не пропустить трафік без ендпоїнтів.'
        },
        'ksvc-hyp-3': {
          label: '`NetworkPolicy` в `prod-billing` блокує `frontend-web` на порті 8080.',
          feedback:
            'Спростовано доказами етапу 2: `0/1 READY` і порожній `EndpointSlice` відбуваються до будь-якої мережевої політики.'
        }
      },
      stage4Remediation: {
        actions: {
          'ksvc-act-safe': {
            label: 'Оновити `Service/billing-svc` (`spec.selector: app=billing-api, release=v2`, `targetPort: 8080`) і виправити `readinessProbe` у `Deployment/billing-api` на `:8080/healthz`, підтвердивши `READY 1/1` та заповнений `EndpointSlice`.',
            feedback:
              'Правильне детерміноване виправлення: відновлює звʼязку селектора, порту й реальної перевірки готовності без передачі трафіку на неініціалізовані поди.'
          },
          'ksvc-act-delete-probe': {
            label: 'Видалити `readinessProbe` і створити ручний `EndpointSlice` на IP подів.',
            feedback:
              'Порушує обмеження: без `readinessProbe` клієнти отримають помилки під час старту, а ручні `EndpointSlice` ламаються при першому ж переплануванні пода.'
          },
          'ksvc-act-nodeport': {
            label: 'Змінити тип `billing-svc` із `ClusterIP` на `NodePort`.',
            feedback:
              'Неефективно: `NodePort` так само залежить від селекторів `EndpointSlice`, `targetPort` і статусу `Ready`.'
          }
        },
        preconditions: [
          'Експортувати поточні YAML маніфести (`svc-bak.yaml`, `deploy-bak.yaml`).',
          'Переконатися в логах контейнера, що застосунок справді слухає `:8080` і відповідає HTTP 200 на `/healthz`.',
          'Застосувати зміни через GitOps/Helm репозиторій, щоб ArgoCD/Flux не відкотив патч.'
        ],
        riskWarning:
          'Ніколи не прибирайте `readinessProbe` і не вмикайте `publishNotReadyAddresses: true` для продакшн-API, щоб замаскувати стан `0/1`.',
        preventionSummary:
          'Додати в Helm/CI перевірки `kubeconform`/Kyverno, які звіряють `Service.selector` з мітками `Deployment`, а `targetPort` і `readinessProbe` — із `containerPort`.'
      }
    },
    {
      title: 'Connection Refused dla Kubernetes Service: pusty EndpointSlice (selektor, targetPort i ReadinessProbe)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Kubernetes 1.30 Services & EndpointSlices',
      stage1: {
        ticketSummary:
          'Po wdrożeniu `billing-api` v2.4 w `prod-billing`, frontend wywołujący `http://billing-svc.prod-billing.svc.cluster.local:8080/v1/charge` natychmiast otrzymuje `Connection refused`, chociaż wszystkie 3 Pody są w stanie `Running` bez restartów.',
        reportedTopology:
          '`frontend-web` (`ns: prod-web`) -> CoreDNS (`ClusterIP 10.96.88.24:8080`) -> `Service/billing-svc` -> `Deployment/billing-api` (3 repliki w `prod-billing`).',
        initialConstraints:
          'Nie usuwać `readinessProbe` z podów produkcyjnych ani nie restartować DaemonSetu CNI.'
      },
      stage2Probes: {
        'ksvc-probe-ep-pods': {
          label: 'Sprawdzić EndpointSlices usługi, gotowość Podów (READY) oraz etykiety labels',
          analysis:
            'Dowód wysokosygnałowy: od razu dwie usterki: (1) selektor `billing-svc` (`app=billing,track=v2`) nie pasuje do żadnego Poda (`app=billing-api,release=v2`), przez co `EndpointSlice` jest pusty; (2) Pody mają status `READY 0/1`!'
        },
        'ksvc-probe-describe': {
          label: 'Sprawdzić porty Service oraz zdarzenia Podów (ReadinessProbe i containerPort)',
          analysis:
            'Dowód wysokosygnałowy: `targetPort: 80` nie pasuje do portu aplikacji `8080`, a `readinessProbe` odpytuje `:8081/readyz` zamiast `:8080/healthz`, blokując gotowość wszystkich Podów (`0/1`).'
        },
        'ksvc-probe-coredns-logs': {
          label: 'Sprawdzić logi CoreDNS dla nazwy billing-svc',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): `Connection refused` dowodzi, że DNS rozwiązał nazwę do ClusterIP, a dataplane węzła odrzucił SYN z powodu zera endpointów.'
        },
        'ksvc-probe-restart-deploy': {
          label: 'Wykonać kubectl rollout restart deployment/billing-api',
          analysis:
            'Sonda nieprzydatna (+10 min MTTR): restart odtworzy te same niedopasowane etykiety i zepsutą sondę `readinessProbe`.'
        }
      },
      stage3Hypotheses: {
        'ksvc-hyp-1': {
          label: 'Pusty `EndpointSlice` wynika z trzech niezgodności: `Service.selector` nie pasuje do etykiet Podów, `targetPort: 80` nie odpowiada portowi `8080`, a `readinessProbe` pyta `:8081/readyz` (`READY 0/1`).',
          feedback:
            'Potwierdzone dowodami z etapu 2: `get endpointslices` pokazuje `<none>`, `get pods --show-labels` ujawnia niezgodność etykiet i `0/1`, a `describe` wskazuje `80` i `:8081/readyz`.'
        },
        'ksvc-hyp-2': {
          label: '`kube-proxy` lub Cilium KPR uległ awarii na węzłach roboczych.',
          feedback:
            'Obalone dowodami z etapu 2: sam obiekt `EndpointSlice` w płaszczyźnie sterowania nie zawiera żadnych gotowych adresów.'
        },
        'ksvc-hyp-3': {
          label: 'Polityka `NetworkPolicy` w `prod-billing` blokuje ruch na porcie 8080.',
          feedback:
            'Obalone dowodami z etapu 2: brak gotowych Podów (`0/1`) i pusty `EndpointSlice` występują przed jakąkolwiek polityką sieciową.'
        }
      },
      stage4Remediation: {
        actions: {
          'ksvc-act-safe': {
            label: 'Poprawić `Service/billing-svc` (`spec.selector: app=billing-api, release=v2`, `targetPort: 8080`) oraz zmienić `readinessProbe` w `Deployment/billing-api` na `:8080/healthz`, potwierdzając `READY 1/1` i wypełniony `EndpointSlice`.',
            feedback:
              'Poprawna deterministyczna naprawa: przywraca spójność selektora, portu i realnej kontroli gotowości bez kierowania ruchu na uruchamiające się kontenery.'
          },
          'ksvc-act-delete-probe': {
            label: 'Usunąć `readinessProbe` i stworzyć ręczny `EndpointSlice`.',
            feedback:
              'Łamie ograniczenie i jest nietrwałe: bez sondy gotowości klienci dostaną błędy przy wdrożeniach, a ręczny `EndpointSlice` przestaje działać po restarcie Poda.'
          },
          'ksvc-act-nodeport': {
            label: 'Zmienić typ usługi z `ClusterIP` na `NodePort`.',
            feedback:
              'Nieskuteczne: `NodePort` tak samo opiera się na selektorze, `targetPort` oraz gotowych Podach w `EndpointSlice`.'
          }
        },
        preconditions: [
          'Zabezpieczyć obecne manifesty (`svc-bak.yaml`, `deploy-bak.yaml`).',
          'Potwierdzić w logach kontenera nasłuch na `:8080` i kod HTTP 200 pod `/healthz`.',
          'Wprowadzić poprawkę przez repozytorium GitOps/Helm, aby uniknąć nadpisania przez kontroler CD.'
        ],
        riskWarning:
          'Nigdy nie wyłączaj `readinessProbe` ani nie ustawiaj `publishNotReadyAddresses: true` w usługach produkcyjnych w celu obejścia stanu `0/1`.',
        preventionSummary:
          'Dodać testy schematów Helm/CI (`kubeconform` + Kyverno) weryfikujące zgodność `Service.selector` z Podami oraz spójność `targetPort` i `readinessProbe` z `containerPort`.'
      }
    }
  );

  // 25. k8s-coredns-loop-ndots-failure
  reg(
    'k8s-coredns-loop-ndots-failure',
    {
      title: 'Циклічний збій CoreDNS (Loop CrashLoopBackOff), ndots:5 і гонка Linux Conntrack UDP',
      severity: 'P1 - Критичний',
      vendorDomain: 'Kubernetes 1.30 CoreDNS & Linux DNS',
      stage1: {
        ticketSummary:
          'Після планового оновлення ОС на воркерах (`node-03`, `node-04`) та сплеску викликів `checkout-api` до `payments.partner.example.test`, кластерний DNS обвалився: репліки `kube-dns` постійно перезапускаються, вцілілі віддають `SERVFAIL`, а зовнішні HTTPS-запити зависають рівно на 5 секунд.',
        reportedTopology:
          'Application Pods (`ndots:5`) -> ClusterIP `10.96.0.10:53` -> CoreDNS (`forward . /etc/resolv.conf`) -> ОС воркера (`systemd-resolved` `127.0.0.53`) -> Корпоративний DNS (`10.250.53.10`).',
        initialConstraints:
          'Не видаляти плагін `loop` з Corefile CoreDNS і не вимикати внутрішній домен `.svc.cluster.local`.'
      },
      stage2Probes: {
        'kcoredns-probe-logs': {
          label: 'Перевірити статус подів CoreDNS та логи попередніх аварійних запусків',
          analysis:
            'Високосигнальний доказ: поди CoreDNS на оновлених `node-03` і `node-04` миттєво падають у `CrashLoopBackOff` з `plugin/loop: Loop (127.0.0.1 -> :53) detected`! Живим лишився єдиний под на старому `node-01`.'
        },
        'kcoredns-probe-cm-ndots': {
          label: 'Перевірити CoreDNS Corefile, /etc/resolv.conf вузла, ndots подів та статистику conntrack',
          analysis:
            'Високосигнальний доказ: подвійний удар: (1) `forward . /etc/resolv.conf` читає stub `127.0.0.53`, що всередині pod netns закільцьовується назад на порт 53 самого CoreDNS; (2) `ndots:5` множить кожен зовнішній запит у 8–10x разів, викликаючи 5-секундні дропи Linux `nf_conntrack` `insert_failed`!'
        },
        'kcoredns-probe-scale-up': {
          label: 'Збільшити Deployment CoreDNS із 3 до 10 реплік',
          analysis:
            'Марна проба (+9 хв MTTR): нові репліки так само впадуть у `CrashLoopBackOff` на вузлах з `127.0.0.53`, а `ndots:5` залишиться.'
        },
        'kcoredns-probe-mtu-check': {
          label: 'Перевірити значення MTU на VXLAN та eth0 воркерів',
          analysis:
            'Марна проба (+8 хв MTTR): рівно 5-секундні паузи — класична ознака втрати UDP-пакетів у переповненій гонці `nf_conntrack` і падіння 2/3 подів CoreDNS, а не MTU.'
        }
      },
      stage3Hypotheses: {
        'kcoredns-hyp-1': {
          label: 'На оновлених вузлах `/etc/resolv.conf` містить `127.0.0.53`, через що `forward . /etc/resolv.conf` провокує `loop` `CrashLoopBackOff` в CoreDNS, а `ndots:5` спричиняє лавину запитів і 5-секундні дропи UDP в Linux `conntrack`.',
          feedback:
            'Підтверджено доказами етапу 2: логи містять `Loop (127.0.0.1 -> :53)`, на вузлах стоїть `127.0.0.53`, а `conntrack -S` фіксує `insert_failed=1842`.'
        },
        'kcoredns-hyp-2': {
          label: 'Корпоративний DNS `10.250.53.10` заблокував запити від вузлів Kubernetes.',
          feedback:
            'Спростовано доказами етапу 2: поди CoreDNS на `node-03/04` падають локально на детекції петлі ще до відправки запитів назовні.'
        },
        'kcoredns-hyp-3': {
          label: 'Сплив термін дії RBAC-прав CoreDNS для перегляду API `.svc.cluster.local`.',
          feedback:
            'Спростовано доказами етапу 2: внутрішній резолв на вцілілому поді `node-01` працює, а краш відбувається саме в `plugin/loop`.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcoredns-act-safe': {
            label: 'Явно вказати корпоративні DNS (`10.250.53.10 10.250.53.11`) у `forward .` в CoreDNS Corefile (та `--resolv-conf=/run/systemd/resolve/resolv.conf` у kubelet), оновити CoreDNS і задати `ndots:2` + `single-request-reopen` (разом із NodeLocal DNSCache).',
            feedback:
              'Правильне детерміноване виправлення: прибирає закільцювання на loopback, зберігає запобіжний плагін `loop`, скорочує обсяг DNS-запитів на ~80% і усуває UDP-гонку `conntrack`.'
          },
          'kcoredns-act-remove-loop': {
            label: 'Видалити рядок `loop` з ConfigMap CoreDNS, залишивши `forward . /etc/resolv.conf`.',
            feedback:
              'Порушує обмеження і спричиняє катастрофу: CoreDNS пересилатиме пакети сам собі в безкінечній петлі до вичерпання CPU.'
          },
          'kcoredns-act-hostnetwork': {
            label: 'Перевести `checkout-api` на `hostNetwork: true` зі статичним `/etc/hosts`.',
            feedback:
              'Ламає ізоляцію мережі подів, обходить NetworkPolicy та створює некеровані ручні записи.'
          }
        },
        preconditions: [
          'Зберегти резервну копію `cm/coredns` (`coredns-cm-bak.yaml`).',
          'Переконатися в доступності `10.250.53.10` та `10.250.53.11` по UDP/TCP 53 з усіх вузлів.',
          'Перевірити наявність коротких однослівних внутрішніх звернень (`db`) перед зниженням `ndots` із `5` до `2`.'
        ],
        riskWarning:
          'Ніколи не прибирайте `loop` із CoreDNS. При `ndots: 2` короткі імена на кшталт `redis:6379` усе одно шукаються через суфікси кластера, тоді як зовнішні FQDN з 2+ крапками йдуть напряму.',
        preventionSummary:
          'Розгорнути NodeLocal DNSCache (TCP/локальний кеш в обхід `conntrack` UDP), прописувати явні IP апстрім-DNS через GitOps і стандартизувати `ndots: 2`.'
      }
    },
    {
      title: 'Pętla CoreDNS CrashLoopBackOff oraz timeouty 5s DNS przez ndots:5 i wyścig Linux Conntrack',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Kubernetes 1.30 CoreDNS & Linux DNS',
      stage1: {
        ticketSummary:
          'Po aktualizacji systemu OS na węzłach (`node-03`, `node-04`) i wzroście ruchu `checkout-api` do `payments.partner.example.test`, DNS klastra przestał działać: repliki `kube-dns` zapętliły się w restartach, działająca zwraca `SERVFAIL`, a zapytania HTTPS wiszą dokładnie 5 sekund.',
        reportedTopology:
          'Pody aplikacyjne (`ndots:5`) -> ClusterIP `10.96.0.10:53` -> CoreDNS (`forward . /etc/resolv.conf`) -> Host OS (`systemd-resolved` `127.0.0.53`) -> DNS korporacyjny (`10.250.53.10`).',
        initialConstraints:
          'Nie usuwać wtyczki `loop` z CoreDNS Corefile ani nie wyłączać lokalnego rozwiązywania `.svc.cluster.local`.'
      },
      stage2Probes: {
        'kcoredns-probe-logs': {
          label: 'Sprawdzić stan Podów CoreDNS oraz logi z poprzednich nieudanych startów',
          analysis:
            'Dowód wysokosygnałowy: Pody CoreDNS na załatanych węzłach `node-03` i `node-04` wpadają w `CrashLoopBackOff` z komunikatem `plugin/loop: Loop (127.0.0.1 -> :53) detected`! Przetrwała tylko jedna replika na `node-01`.'
        },
        'kcoredns-probe-cm-ndots': {
          label: 'Sprawdzić CoreDNS Corefile, /etc/resolv.conf węzła, ndots Podów i statystyki conntrack',
          analysis:
            'Dowód wysokosygnałowy: podwójna usterka: (1) `forward . /etc/resolv.conf` czyta stub `127.0.0.53`, co wewnątrz przestrzeni nazw CoreDNS zapętla ruch do samego CoreDNS na port 53; (2) `ndots:5` mnoży każde zewnętrzne zapytanie 8–10x, powodując 5-sekundowe dropy UDP w `nf_conntrack` (`insert_failed`)!'
        },
        'kcoredns-probe-scale-up': {
          label: 'Przeskalować CoreDNS z 3 do 10 replik',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): nowe repliki na zaktualizowanych węzłach również rozbiją się o pętlę `127.0.0.53`, a amplifikacja `ndots:5` pozostanie.'
        },
        'kcoredns-probe-mtu-check': {
          label: 'Sprawdzić MTU na interfejsach VXLAN i eth0 węzłów roboczych',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): równe 5-sekundowe opóźnienia są skutkiem gubienia pakietów UDP w wyścigu `nf_conntrack` oraz awarii 2/3 replik CoreDNS.'
        }
      },
      stage3Hypotheses: {
        'kcoredns-hyp-1': {
          label: 'Załatane węzły mają `127.0.0.53` w `/etc/resolv.conf`, co przy `forward . /etc/resolv.conf` wywołuje `CrashLoopBackOff` `loop` w CoreDNS, a `ndots:5` wywołuje lawinę zapytań i 5-sekundowe dropy UDP `conntrack`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: logi zgłaszają `Loop (127.0.0.1 -> :53)`, węzły wskazują `127.0.0.53`, a `conntrack -S` wykazuje `insert_failed=1842`.'
        },
        'kcoredns-hyp-2': {
          label: 'Korporacyjny serwer DNS `10.250.53.10` zablokował zapytania z węzłów klastra.',
          feedback:
            'Obalone dowodami z etapu 2: Pody CoreDNS na `node-03/04` zamykają się lokalnie przez detekcję pętli zanim wyślą cokolwiek na zewnątrz.'
        },
        'kcoredns-hyp-3': {
          label: 'Wygasły uprawnienia RBAC CoreDNS do odczytu usług `.svc.cluster.local`.',
          feedback:
            'Obalone dowodami z etapu 2: zapytania wewnętrzne działają na ocalałej replice na `node-01`, a błędy startu wprost dotyczą `plugin/loop`.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcoredns-act-safe': {
            label: 'Skierować `forward .` bezpośrednio na korporacyjne DNS (`10.250.53.10 10.250.53.11`) oraz kubelet `--resolv-conf=/run/systemd/resolve/resolv.conf`, zrestartować CoreDNS i ustawić `ndots:2` + `single-request-reopen` (z NodeLocal DNSCache).',
            feedback:
              'Poprawna deterministyczna naprawa: eliminuje pętlę loopback, zachowuje bezpieczną wtyczkę `loop`, redukuje ruch DNS o ~80% i usuwa wyścig UDP `conntrack`.'
          },
          'kcoredns-act-remove-loop': {
            label: 'Usunąć linię `loop` z CoreDNS Corefile i zostawić `forward . /etc/resolv.conf`.',
            feedback:
              'Narusza wymagania i grozi awarią węzłów: CoreDNS będzie bez końca przekazywał pakiety sam do siebie aż do wyczerpania CPU.'
          },
          'kcoredns-act-hostnetwork': {
            label: 'Przenieść `checkout-api` na `hostNetwork: true` i wpisać rekordy na sztywno do `/etc/hosts`.',
            feedback:
              'Niszczy izolację sieciową Podów, omija NetworkPolicy i tworzy nieutrzymywalną konfigurację statyczną.'
          }
        },
        preconditions: [
          'Zarchiwizować `cm/coredns` (`coredns-cm-bak.yaml`).',
          'Potwierdzić osiągalność UDP/TCP 53 do `10.250.53.10` i `.11` z podsieci każdego węzła.',
          'Sprawdzić wywołania jednoczłonowe (`http://db`) przed obniżeniem `ndots` z `5` do `2`.'
        ],
        riskWarning:
          'Nigdy nie usuwaj `loop` z Corefile. Przy `ndots: 2` nazwy jednoczłonowe (`redis`) nadal szukają sufiksów klastra, a domeny z co najmniej 2 kropkami pomijają zbędne próby.',
        preventionSummary:
          'Wdrożyć NodeLocal DNSCache (lokalny cache omijający wyścigi UDP w `nf_conntrack`), wymuszać jawne IP upstream w GitOps Corefile oraz stosować `ndots: 2`.'
      }
    }
  );

  // 26. k8s-cilium-networkpolicy-ebpf-drop
  reg(
    'k8s-cilium-networkpolicy-ebpf-drop',
    {
      title: 'Неявний Default-Deny виходу та блокування DNS у CiliumNetworkPolicy (Hubble)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Kubernetes 1.30 / Cilium 1.15 Hubble',
      stage1: {
        ticketSummary:
          'Одразу після застосування egress-політики для обмеження подів `reporting-worker` (`ns: prod-analytics`) лише доступом до `data-warehouse.corp.example.test:443`, перестали працювати і виклики `data-warehouse.corp.example.test`, і внутрішні запити до `redis-cache:6379`.',
        reportedTopology:
          '`reporting-worker` (`ns: prod-analytics`) -> Cilium eBPF Datapath + DNS Proxy -> `kube-dns` / `redis-cache` (`6379`) / `data-warehouse.corp.example.test:443`.',
        initialConstraints:
          'Не видаляти `CiliumNetworkPolicy` і не дозволяти широкий вихід `0.0.0.0/0` з `prod-analytics`.'
      },
      stage2Probes: {
        'kcilcnp-probe-hubble': {
          label: 'Запустити hubble observe --verdict DROPPED для потоків reporting-worker',
          analysis:
            'Високосигнальний доказ: `hubble observe` показує, що додавання блоку `egress:` перевело `reporting-worker` у **неявний default-deny на вихід** — заблоковано і `UDP/53` до CoreDNS (`kube-dns`), і внутрішній `TCP/6379` до `redis-cache`!'
        },
        'kcilcnp-probe-cnp-fqdn': {
          label: 'Перевірити YAML CiliumNetworkPolicy та кеш FQDN на точці Cilium',
          analysis:
            'Високосигнальний доказ: у Cilium `toFQDNs` вивчає IP лише при перехопленні DNS-відповідей через явний дозвіл `toEndpoints: kube-dns` + порт `53` + `rules.dns`! Без нього кеш FQDN порожній, а `redis-cache` теж заблоковано.'
        },
        'kcilcnp-probe-coredns-health': {
          label: 'Перезапустити поди CoreDNS та перевірити ендпоїнти kube-system',
          analysis:
            'Марна проба (+10 хв MTTR): CoreDNS справний; eBPF-фільтр на виході veth `reporting-worker` відкидає `UDP/53` ще на воркері.'
        },
        'kcilcnp-probe-ingress-cnp': {
          label: 'Перевірити вхідні (ingress) NetworkPolicy в kube-system і prod-analytics',
          analysis:
            'Марна проба (+8 хв MTTR): дроп відбувається на етапі **egress** самого `reporting-worker` через відсутні правила DNS і Redis.'
        }
      },
      stage3Hypotheses: {
        'kcilcnp-hyp-1': {
          label: 'Додавання `egress` у `CiliumNetworkPolicy` ввімкнуло неявний default-deny для всього виходу `reporting-worker`, але в політиці забули дозвіл до DNS (`53` + `rules.dns` для роботи `toFQDNs`) та до `redis-cache:6379`.',
          feedback:
            'Підтверджено доказами етапу 2: `hubble observe` прямо ловить `DROPPED (Policy denied)` до `kube-dns:53` та `redis-cache:6379`, а `fqdn cache list` порожній.'
        },
        'kcilcnp-hyp-2': {
          label: 'eBPF host-routing зламав трансляцію ClusterIP у Pod IP.',
          feedback:
            'Спростовано доказами етапу 2: Hubble уже показує перекладені IP подів призначення і фіксує саме `Policy denied`.'
        },
        'kcilcnp-hyp-3': {
          label: 'Зовнішній корпоративний NGFW заблокував HTTPS 443 до `data-warehouse`.',
          feedback:
            'Спростовано доказами етапу 2: `reporting-worker` не зміг відправити навіть жодного `UDP/53` DNS-запиту всередині кластера.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcilcnp-act-safe': {
            label: 'Оновити `CiliumNetworkPolicy/restrict-report-egress`: додати (1) явний egress до `kube-system` `k8s-app=kube-dns` (`UDP/TCP 53` + `rules.dns: [{matchPattern: "*"}]` для Cilium DNS proxy), (2) egress до `app=redis-cache` `TCP/6379`, залишивши вузький `toFQDNs` `TCP/443`.',
            feedback:
              'Правильне детерміноване виправлення: зберігає zero-trust сегментацію, активує динамічне вивчення `toFQDNs` через L7 DNS proxy і дозволяє звʼязок із Redis.'
          },
          'kcilcnp-act-allow-world': {
            label: 'Додати `toEntities: [world, cluster]` на всі порти в політику.',
            feedback:
              'Порушує обмеження: відкриває необмежений вихід в Інтернет і всередину всього кластера.'
          },
          'kcilcnp-act-delete-cnp': {
            label: 'Повністю видалити `restrict-report-egress`.',
            feedback:
              'Порушує обмеження: повністю скасовує egress-ізоляцію в `prod-analytics`.'
          }
        },
        preconditions: [
          'Зробити резервну копію `cnp/restrict-report-egress` (`cnp-bak.yaml`).',
          'Переконатися в `cm/cilium-config`, що `enable-l7-proxy` / DNS proxy увімкнено.',
          'Перевірити синтаксис політикою `cilium policy validate` перед застосуванням.'
        ],
        riskWarning:
          'Будь-яка секція `egress:` у Kubernetes `NetworkPolicy` або `CiliumNetworkPolicy` негайно активує неявний default-deny на вихід — завжди додавайте `kube-dns` із `rules.dns` для `toFQDNs` і необхідні сервіси.',
        preventionSummary:
          'Використовувати стандартизовані шаблони/Kyverno, які поєднують `toFQDNs` із базовим правилом `kube-dns`, і спершу тестувати нові політики в режимі Hubble `PolicyAudit`.'
      }
    },
    {
      title: 'Niejawny Default-Deny ruchu wychodzącego i blokada DNS w CiliumNetworkPolicy (Hubble)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Kubernetes 1.30 / Cilium 1.15 Hubble',
      stage1: {
        ticketSummary:
          'Zaraz po wdrożeniu polityki egress ograniczającej Pody `reporting-worker` (`ns: prod-analytics`) do `data-warehouse.corp.example.test:443`, przestały działać zarówno połączenia z `data-warehouse.corp.example.test`, jak i wewnętrzny ruch do `redis-cache:6379`.',
        reportedTopology:
          '`reporting-worker` (`ns: prod-analytics`) -> Cilium eBPF Datapath + DNS Proxy -> `kube-dns` / `redis-cache:6379` / `data-warehouse.corp.example.test:443`.',
        initialConstraints:
          'Nie usuwać `CiliumNetworkPolicy` ani nie zezwalać na nieograniczony ruch wychodzący `0.0.0.0/0` z `prod-analytics`.'
      },
      stage2Probes: {
        'kcilcnp-probe-hubble': {
          label: 'Uruchomić hubble observe --verdict DROPPED dla przepływów reporting-worker',
          analysis:
            'Dowód wysokosygnałowy: `hubble observe` dowodzi, że dodanie sekcji `egress:` wprowadziło **niejawny default-deny** — blokując zarówno `UDP/53` do CoreDNS (`kube-dns`), jak i wewnętrzny ruch `TCP/6379` do `redis-cache`!'
        },
        'kcilcnp-probe-cnp-fqdn': {
          label: 'Sprawdzić YAML CiliumNetworkPolicy i pamięć FQDN endpointu Cilium',
          analysis:
            'Dowód wysokosygnałowy: w Cilium reguła `toFQDNs` uczy się adresów IP wyłącznie poprzez przechwytywanie DNS w jawnej regule `toEndpoints: kube-dns` + port `53` + `rules.dns`! Bez niej pamięć FQDN jest pusta, a `redis-cache` zostaje odcięty.'
        },
        'kcilcnp-probe-coredns-health': {
          label: 'Zrestartować Pody CoreDNS i sprawdzić endpointy kube-system',
          analysis:
            'Sonda nieprzydatna (+10 min MTTR): CoreDNS jest zdrowy; eBPF odrzuca `UDP/53` już na wyjściu veth Poda `reporting-worker`.'
        },
        'kcilcnp-probe-ingress-cnp': {
          label: 'Sprawdzić polityki wejściowe (ingress) w kube-system i prod-analytics',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): odrzucenie następuje po stronie **egress** `reporting-worker`, ponieważ polityka egress nie dopuściła DNS ani Redisa.'
        }
      },
      stage3Hypotheses: {
        'kcilcnp-hyp-1': {
          label: 'Dodanie bloku `egress` w `CiliumNetworkPolicy` aktywowało domyślne blokowanie ruchu wychodzącego z `reporting-worker` bez reguł dla DNS (`53` + `rules.dns` dla `toFQDNs`) oraz `redis-cache:6379`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `hubble observe` wykazuje `DROPPED (Policy denied)` do `kube-dns:53` i `redis-cache:6379`, a `fqdn cache list` jest puste.'
        },
        'kcilcnp-hyp-2': {
          label: 'Tryb eBPF host-routing uszkodził translację ClusterIP.',
          feedback:
            'Obalone dowodami z etapu 2: Hubble pokazuje już docelowe adresy IP Podów i jawny powód `Policy denied`.'
        },
        'kcilcnp-hyp-3': {
          label: 'Zewnętrzny firewall korporacyjny zablokował HTTPS 443 do `data-warehouse`.',
          feedback:
            'Obalone dowodami z etapu 2: `reporting-worker` nie mógł wysłać nawet lokalnych zapytań `UDP/53` DNS w klastrze.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcilcnp-act-safe': {
            label: 'Rozszerzyć `CiliumNetworkPolicy/restrict-report-egress` o: (1) jawny egress do `kube-system` `k8s-app=kube-dns` (`UDP/TCP 53` + `rules.dns: [{matchPattern: "*"}]` dla L7 DNS proxy), (2) egress do `app=redis-cache` `TCP/6379`, utrzymując wąskie `toFQDNs` `TCP/443`.',
            feedback:
              'Poprawna deterministyczna naprawa: zachowuje ścisłe zero-trust, zasila dynamicznie pamięć `toFQDNs` przez DNS proxy i odblokowuje `redis-cache:6379`.'
          },
          'kcilcnp-act-allow-world': {
            label: 'Dodać `toEntities: [world, cluster]` na wszystkich portach.',
            feedback:
              'Łamie ograniczenie: otwiera swobodny dostęp do Internetu i całego klastra.'
          },
          'kcilcnp-act-delete-cnp': {
            label: 'Usunąć politykę `restrict-report-egress`.',
            feedback:
              'Łamie ograniczenie: całkowicie znosi segmentację ruchu wychodzącego z `prod-analytics`.'
          }
        },
        preconditions: [
          'Zabezpieczyć kopię `cnp/restrict-report-egress` (`cnp-bak.yaml`).',
          'Potwierdzić aktywność `enable-l7-proxy` / DNS proxy w `cm/cilium-config`.',
          'Zwalidować YAML przy pomocy `cilium policy validate` przed wdrożeniem.'
        ],
        riskWarning:
          'Dodanie sekcji `egress:` w `NetworkPolicy` lub `CiliumNetworkPolicy` natychmiast włącza domyślną blokadę dla niewymienionego ruchu — zawsze dołączaj `kube-dns` z `rules.dns` przy `toFQDNs`.',
        preventionSummary:
          'Stosować szablony z domyślnym blokiem DNS `rules.dns` oraz testować nowe polityki w trybie audytu Hubble `PolicyAudit` przed wymuszeniem blokowania.'
      }
    }
  );

  // 27. k8s-calico-overlay-mtu-mismatch
  reg(
    'k8s-calico-overlay-mtu-mismatch',
    {
      title: 'Невідповідність MTU оверлею Calico VXLAN/IPIP, що блокує міжвузловий TLS 1.3',
      severity: 'P1 - Критичний',
      vendorDomain: 'Kubernetes 1.30 / Project Calico 3.27',
      stage1: {
        ticketSummary:
          'У мульти-AZ кластері Kubernetes із Calico VXLAN (підмережі VPC із фіксованим `eth0` MTU `1500`), поди між `node-az1` та `node-az2` успішно проходять малий `ping` і `/healthz`, але рукостискання TLS 1.3 (`ServerHello` із сертифікатом) зависають. У межах одного вузла TLS спрацьовує за 5 мс.',
        reportedTopology:
          '`api-gw` Pod (`node-az1`, `eth0` MTU `1500`) ==[Calico `vxlan.calico` UDP/4789]==> `auth-svc` Pod (`node-az2`, `eth0` MTU `1500`).',
        initialConstraints:
          'MTU фізичної/віртуальної карти `eth0` воркерів жорстко зафіксовано на `1500` у хмарній VPC (jumbo не підтримується). Не вимикати інкапсуляцію, якщо маршрутизація між AZ вимагає оверлей.'
      },
      stage2Probes: {
        'kcalico-probe-mtu-config': {
          label: 'Перевірити MTU eth0/vxlan.calico/pod та Calico FelixConfiguration / Installation',
          analysis:
            'Високосигнальний доказ: `vxlanMTU` та інтерфейси `veth` подів залишено на `1500` замість `1450`! Через 50 байт заголовків VXLAN внутрішній кадр TLS 1500B стає 1550B зовні — і відкидається об межу `1500` на `eth0`!'
        },
        'kcalico-probe-df-capture': {
          label: 'Провести міжподний тест DF=1 ICMP (1422 проти 1472) і tcpdump зовнішніх кадрів',
          analysis:
            'Високосигнальний доказ: пояснює проходження малих пінгів (`<1450B`), тоді як повні TLS-кадри (`1500B`, `DF=1`) формують `1550B` VXLAN-пакети і тихо губляться на інтерфейсі `1500B` `eth0`.'
        },
        'kcalico-probe-tls-certs': {
          label: 'Перевірити TLS-сертифікати та шифри на auth-svc',
          analysis:
            'Марна проба (+9 хв MTTR): усередині одного вузла TLS уже працює без проблем, тож проблема суто в MTU оверлею між вузлами.'
        },
        'kcalico-probe-bgp-peers': {
          label: 'Перевірити стан BGP Calico через calicoctl node status',
          analysis:
            'Марна проба (+8 хв MTTR): звʼязність вузлів уже підтверджена (`ping -s 1422` проходить); губляться саме перевищені за розміром 1550B зовнішні пакети.'
        }
      },
      stage3Hypotheses: {
        'kcalico-hyp-1': {
          label: 'Calico `vxlanMTU` і `veth` подів виставлено на `1500` поверх `1500B` `eth0`, через що `1550B` пакети VXLAN (`DF=1`) мовчки губляться.',
          feedback:
            'Підтверджено доказами етапу 2: `ip -d link` фіксує `mtu 1500` на `vxlan.calico` і подах поверх `eth0 mtu 1500`, а `-s 1472 df-bit` втрачає 100%, тоді як `-s 1422` проходить.'
        },
        'kcalico-hyp-2': {
          label: 'Calico `NetworkPolicy` блокує фрагменти TCP на 443 порті.',
          feedback:
            'Спростовано доказами етапу 2: прапор `DF=1` забороняє фрагментацію, а локально на вузлі всі `NetworkPolicy` пропускають трафік.'
        },
        'kcalico-hyp-3': {
          label: 'Security Group у VPC блокує UDP `4789` між AZ1 і AZ2.',
          feedback:
            'Спростовано доказами етапу 2: тестові пакети `-s 1422` проходять через `UDP 4789` з 0% втрат.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcalico-act-safe': {
            label: 'Встановити в Calico `FelixConfiguration` `vxlanMTU: 1450` (і `veth_mtu: 1450` / Tigera `Installation.calicoNetwork.mtu: 1450`), плавно перезапустити DaemonSet `calico-node` ТА існуючі поди застосунків, щоб `veth` успадкували `1450` MTU.',
            feedback:
              'Правильне детерміноване виправлення: залишає рівно 50 байт запасу для VXLAN у 1500B VPC і відновлює міжвузловий TLS.'
          },
          'kcalico-act-mtu-1480': {
            label: 'Виставити `vxlanMTU: 1480` (значення для IPIP) без перезапуску подів.',
            feedback:
              'Хибний розрахунок і неповна дія: VXLAN потребує 50 байт (`<= 1450`, а не `1480` як для 20-байтного IPIP), до того ж старі запущені поди тримають старий `1500` MTU.'
          },
          'kcalico-act-disable-encap': {
            label: 'Вимкнути інкапсуляцію (`vxlanMode: Never`) без налаштування маршрутів PodCIDR у VPC.',
            feedback:
              'Порушує обмеження і ламає звʼязок між підмережами/AZ у хмарній VPC.'
          }
        },
        preconditions: [
          'Зберегти поточні `FelixConfiguration` / `Installation` (`felix-bak.yaml`).',
          'Перевірити, чи керується Calico через Tigera Operator (`Installation` CR), щоб оператор не перезаписав ручні правки.',
          'Запланувати rolling restart деплойментів після оновлення `calico-node`, бо існуючі поди зберігають старий `veth` MTU до перестворення.'
        ],
        riskWarning:
          'Оновлення `FelixConfiguration` змінює `vxlan.calico` і лише НОВІ поди; уже працюючі поди зберігають старий `veth` MTU `1500` до перезапуску.',
        preventionSummary:
          'Закріпити в IaC `1450` для VXLAN (`1480` для IPIP / `1420` для WireGuard) поверх 1500B хмарних VPC та перевіряти між-AZ пакети `DF=1` при старті кластера.'
      }
    },
    {
      title: 'Niezgodność MTU nakładki Calico VXLAN/IPIP blokująca uścisk TLS 1.3 między węzłami',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Kubernetes 1.30 / Project Calico 3.27',
      stage1: {
        ticketSummary:
          'W klastrze multi-AZ Kubernetes z Calico VXLAN (podsieci VPC ze sztywnym `eth0` MTU `1500`), Pody między `node-az1` a `node-az2` odpowiadają na małe pingi i `/healthz`, lecz uściski TLS 1.3 (`ServerHello` z certyfikatem) zawieszają się. Ruch na tym samym węźle działa w <5 ms.',
        reportedTopology:
          '`api-gw` Pod (`node-az1`, `eth0` MTU `1500`) ==[Calico `vxlan.calico` UDP/4789]==> `auth-svc` Pod (`node-az2`, `eth0` MTU `1500`).',
        initialConstraints:
          'MTU interfejsów `eth0` węzłów w VPC jest sztywno ograniczone do `1500` (brak jumbo frames). Nie wyłączać enkapsulacji, jeśli wymaga jej routing między podsieciami/AZ.'
      },
      stage2Probes: {
        'kcalico-probe-mtu-config': {
          label: 'Sprawdzić MTU eth0/vxlan.calico/pod oraz Calico FelixConfiguration / Installation',
          analysis:
            'Dowód wysokosygnałowy: `vxlanMTU` i interfejsy `veth` Podów wymuszono na `1500` zamiast `1450`! VXLAN dodaje 50 bajtów, więc wewnętrzna ramka TLS 1500B daje 1550B na zewnątrz i jest odrzucana na `eth0` `1500`!'
        },
        'kcalico-probe-df-capture': {
          label: 'Wykonać test ICMP DF=1 między Podami (1422 vs 1472) i tcpdump warstwy zewnętrznej',
          analysis:
            'Dowód wysokosygnałowy: wyjaśnia sukces małych pingów (`<1450B`) oraz ciche gubienie pełnych pakietów TLS (`1500B`, `DF=1` -> `1550B` VXLAN) na `eth0` `1500`.'
        },
        'kcalico-probe-tls-certs': {
          label: 'Sprawdzić certyfikaty TLS i zestawy szyfrów na auth-svc',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): komunikacja TLS wewnątrz pojedynczego węzła już działa bez problemu — usterką jest wyłącznie MTU nakładki.'
        },
        'kcalico-probe-bgp-peers': {
          label: 'Sprawdzić stan sesji BGP Calico przez calicoctl node status',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): osiągalność węzłów działa (`ping -s 1422` przechodzi); odrzucane są wyłącznie nadmiarowe pakiety `1550B`.'
        }
      },
      stage3Hypotheses: {
        'kcalico-hyp-1': {
          label: 'Calico `vxlanMTU` i `veth` Podów mają wartość `1500` na warstwie `eth0` `1500B`, przez co pakiety VXLAN `1550B` (`DF=1`) są po cichu odrzucane.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `ip -d link` pokazuje `mtu 1500` na `vxlan.calico` oraz `eth0` Poda, a `ping -M do -s 1472` gubi 100% pakietów przy pełnym sukcesie `-s 1422`.'
        },
        'kcalico-hyp-2': {
          label: '`NetworkPolicy` Calico odrzuca pofragmentowane segmenty TCP na porcie 443.',
          feedback:
            'Obalone dowodami z etapu 2: flaga `DF=1` zapobiega fragmentacji, a ruch lokalny na tym samym węźle przechodzi wszystkie reguły.'
        },
        'kcalico-hyp-3': {
          label: 'Security Group w VPC blokuje port UDP `4789` między AZ1 i AZ2.',
          feedback:
            'Obalone dowodami z etapu 2: testowe pakiety `-s 1422` przechodzą przez `UDP 4789` z 0% strat.'
        }
      },
      stage4Remediation: {
        actions: {
          'kcalico-act-safe': {
            label: 'Ustawić w `FelixConfiguration` `vxlanMTU: 1450` (oraz `veth_mtu: 1450` / Tigera `Installation.calicoNetwork.mtu: 1450`), wykonać kontrolowany rolling restart DaemonSetu `calico-node` ORAZ istniejących Podów aplikacji, aby przejęły `1450` MTU.',
            feedback:
              'Poprawna deterministyczna naprawa: rezerwuje dokładnie 50 bajtów na nagłówki VXLAN wewnątrz 1500B sieci VPC i przywraca uściski TLS między węzłami.'
          },
          'kcalico-act-mtu-1480': {
            label: 'Ustawić `vxlanMTU: 1480` (wartość dla IPIP) bez restartu Podów.',
            feedback:
              'Błędne obliczenia i działanie niepełne: VXLAN wymaga `<= 1450` (nie `1480` pasujące tylko do 20-bajtowego IPIP), a działające Pody zachowują stare MTU `1500` aż do restartu.'
          },
          'kcalico-act-disable-encap': {
            label: 'Wyłączyć enkapsulację (`vxlanMode: Never`) bez routingu PodCIDR w VPC/BGP.',
            feedback:
              'Narusza ograniczenie i przerywa komunikację między różnymi podsieciami/AZ chmurowymi.'
          }
        },
        preconditions: [
          'Zabezpieczyć obecne zasoby `FelixConfiguration` / `Installation` (`felix-bak.yaml`).',
          'Sprawdzić, czy klaster korzysta z Tigera Operatora (`Installation`), aby operator nie nadpisał zmian w `FelixConfiguration`.',
          'Zaplanować restart kroczący (`kubectl rollout restart`) obciążenia po aktualizacji `calico-node`, gdyż istniejące Pody zachowują stary MTU `veth`.'
        ],
        riskWarning:
          'Zmiana `FelixConfiguration` aktualizuje `vxlan.calico` oraz jedynie NOWE Pody; działające wcześniej Pody utrzymują `1500` `veth` MTU do czasu restartu.',
        preventionSummary:
          'Wymuszać `1450` dla VXLAN (`1480` IPIP / `1420` WireGuard) w IaC na 1500B sieciach chmurowych oraz weryfikować duże pakiety `DF=1` i TLS między AZ.'
      }
    }
  );

  // 28. fortigate-fgcp-unexpected-failover
  reg(
    'fortigate-fgcp-unexpected-failover',
    {
      title: 'Несподіваний флепінг FGCP HA на FortiGate (порт моніторингу, Override та єдиний Heartbeat)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Fortinet FortiOS 7.6 FGCP HA',
      stage1: {
        ticketSummary:
          'Кластер FortiGate 600F Active-Passive HA в центральному офісі (`FGT-HQ-01` і `FGT-HQ-02`) пережив 6 несподіваних перемикань ролей HA за 20 хвилин, обриваючи активні VPN-тунелі та VoIP-дзвінки, попри стабільні ISP-лінки `wan1`, `wan2` і `lan1`.',
        reportedTopology:
          '`FGT-HQ-01` (Priority `200`) та `FGT-HQ-02` (Priority `100`) FGCP Active-Passive HA -> WAN (`wan1`), Core (`lan1`), тестовий порт стенду (`port7`), єдиний Heartbeat (`port15` через комутатор керування).',
        initialConstraints:
          'Не вимикати назавжди `FGT-HQ-02` і не скидати активні продакшн-сесії на `wan1`/`lan1` під час стабілізації.'
      },
      stage2Probes: {
        'fgtha-probe-ha-history': {
          label: 'Перевірити статус FGCP HA, історію перемикань та конфігурацію HA',
          analysis:
            'Високосигнальний доказ: `diagnose sys ha history read` викриває ланцюгову реакцію: непродакшн-порт `port7` додано в `set monitor`, а увімкнений `set override enable` на `FGT-HQ-01` перетворює кожне його блимання на подвійне перекидання кластера, ускладнене втратою heartbeat на єдиному `port15`!'
        },
        'fgtha-probe-intf-hb': {
          label: 'Перевірити фізичні події лінка port7 та виділення інтерфейсів HA heartbeat',
          analysis:
            'Високосигнальний доказ: підтверджує, що `port7` — лише стендовий тестовий порт, який безпечно вмикають/вимикають інженери, але через включення в `monitor` + `override enable` + один `port15` він роняє весь периметр.'
        },
        'fgtha-probe-checksum': {
          label: 'Виконати примусовий перерахунок контрольної суми HA і resync',
          analysis:
            'Марна проба (+8 хв MTTR): кластер уже мав синхронізовану конфігурацію; це не прибере `port7` із `monitor` і не вимкне `override`.'
        },
        'fgtha-probe-npu-sessions': {
          label: 'Вимкнути session-pickup для зменшення навантаження на синхронізацію',
          analysis:
            'Марна проба (+12 хв MTTR): лише погіршить втрату сесій при перемиканнях без усунення причини.'
        }
      },
      stage3Hypotheses: {
        'fgtha-hyp-1': {
          label: 'Некритичний `port7` у `set monitor` у парі з `set override enable` викликав повторний флепінг відмов і повернень при кожному тесті на `port7`, посилений єдиним спільним heartbeat на `port15`.',
          feedback:
            'Підтверджено доказами етапу 2: `diagnose sys ha history read` прямо фіксує події `port7 link down` з подальшим поверненням `override=enable` через 4 секунди та `Missed HA heartbeat` на `port15`.'
        },
        'fgtha-hyp-2': {
          label: 'Основний `FGT-HQ-01` зазнав апаратної помилки памʼяті з перезавантаженнями.',
          feedback:
            'Спростовано доказами етапу 2: `FGT-HQ-01` безперервно працював з `0` перезавантажень і повертав роль за 4 секунди після підняття `port7`.'
        },
        'fgtha-hyp-3': {
          label: 'На лінку `wan1` періодично пропадав оптичний сигнал ISP.',
          feedback:
            'Спростовано доказами етапу 2: системний журнал підтверджує нуль подій падіння на `wan1` та `lan1` за останні 24 години.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgtha-act-safe': {
            label: 'Прибрати некритичний `port7` із `set monitor` (залишити лише `wan1` і `lan1`), налаштувати `set override disable` проти штормів зворотного переключення, додати другий виділений кабель heartbeat напряму (`set hbdev "port15" 50 "port16" 50`) і зберегти `session-pickup enable`.',
            feedback:
              'Правильне детерміноване виправлення: обмежує тригери HA лише критичними продакшн-портами, прибирає повторні стрибки завдяки `override disable` і забезпечує резервний прямий heartbeat.'
          },
          'fgtha-act-increase-hb': {
            label: 'Збільшити `hb-lost-threshold` до 60, залишивши `port7` у `monitor` та `override enable`.',
            feedback:
              'Небезпечно й недієво: події `monitor` викликають failover миттєво незалежно від `hb-lost-threshold`, а високий поріг загрожує split-brain.'
          },
          'fgtha-act-clear-monitor': {
            label: 'Повністю видалити всі інтерфейси (`wan1`, `lan1`, `port7`) із `set monitor`.',
            feedback:
              'Критичний ризик відмови: при реальному обриві `wan1` або `lan1` кластер ніколи не перемкнеться на здоровий `FGT-HQ-02`.'
          }
        },
        preconditions: [
          'Зберегти резервну копію (`execute backup config flash pre-ha-fix.cfg`).',
          'Зʼєднати `port16 <-> port16` окремим прямим DAC/оптичним патч-кордом між вузлами (за можливості ізолювати й `port15`).',
          'Переконатися в статусі `in-sync` (`get system ha status`) перед редагуванням `config system ha`.'
        ],
        riskWarning:
          'Завжди вимикайте `set override disable` на кластерах FGCP, окрім особливих регламентів; увімкнений `override` перетворює короткий збій порту на два розриви звʼязку поспіль.',
        preventionSummary:
          'Стандартизувати парні прямі heartbeat-лінки (`ha1`/`ha2`), шаблонний параметр `override disable` у FortiManager і ревʼю списку `set monitor` лише для критичних аплайнків.'
      }
    },
    {
      title: 'Niespodziewane przełączanie klastra FortiGate FGCP HA (monitorowany port, Override i pojedynczy Heartbeat)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Fortinet FortiOS 7.6 FGCP HA',
      stage1: {
        ticketSummary:
          'Klaster HA Active-Passive FortiGate 600F w centrali (`FGT-HQ-01` i `FGT-HQ-02`) przeszedł 6 niespodziewanych zmian ról w ciągu 20 minut, zrywając tunele VPN i połączenia VoIP, mimo że oba łącza ISP (`wan1`, `wan2`) i `lan1` były przez 100% czasu aktywne.',
        reportedTopology:
          '`FGT-HQ-01` (Priority `200`) i `FGT-HQ-02` (Priority `100`) FGCP HA -> WAN (`wan1`), Core (`lan1`), port testowy (`port7`), pojedynczy Heartbeat (`port15` przez przełącznik zarządzający).',
        initialConstraints:
          'Nie wyłączać na stałe `FGT-HQ-02` ani nie resetować aktywnych sesji produkcyjnych `wan1`/`lan1` w czasie stabilizacji.'
      },
      stage2Probes: {
        'fgtha-probe-ha-history': {
          label: 'Sprawdzić status FGCP HA, historię przełączeń oraz konfigurację HA',
          analysis:
            'Dowód wysokosygnałowy: `diagnose sys ha history read` ujawnia reakcję łańcuchową: nieprodukcyjny port `port7` znajduje się w `set monitor`, a aktywny `set override enable` na `FGT-HQ-01` zamienia każde klapnięcie w podwójny failover, dodatkowo pogłębiony przez utratę heartbeat na jedynym łączu `port15`!'
        },
        'fgtha-probe-intf-hb': {
          label: 'Zweryfikować zdarzenia fizyczne portu port7 i konfigurację interfejsów HA heartbeat',
          analysis:
            'Dowód wysokosygnałowy: potwierdza, że `port7` to zwykły port testowy w laboratorium, ale obecność w `set monitor` + `override enable` + brak drugiego heartbeat zamieniły testy w przełączenia całego firewalla.'
        },
        'fgtha-probe-checksum': {
          label: 'Wymusić przeliczenie sum kontrolnych i resynchronizację HA',
          analysis:
            'Sonda nieprzydatna (+8 min MTTR): klaster miał zsynchronizowaną konfigurację; resync nie usunie `port7` z `monitor` ani nie wyłączy `override`.'
        },
        'fgtha-probe-npu-sessions': {
          label: 'Wyłączyć session-pickup w celu odciążenia synchronizacji HA',
          analysis:
            'Sonda nieprzydatna (+12 min MTTR): wyłączenie `session-pickup` zwiększa stratę połączeń podczas awarii bez usunięcia źródła niestabilności.'
        }
      },
      stage3Hypotheses: {
        'fgtha-hyp-1': {
          label: 'Niekrytyczny `port7` w `set monitor` w połączeniu z `set override enable` wywołał cykliczne przełączenia przy każdym mrugnięciu `port7`, pogłębione pojedynczym wspólnym heartbeatem `port15`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `diagnose sys ha history read` rejestruje awarie `port7 link down` oraz natychmiastowe powroty `override=enable`, a także `Missed HA heartbeat` na `port15`.'
        },
        'fgtha-hyp-2': {
          label: 'Węzeł główny `FGT-HQ-01` uległ sprzętowej panice pamięci z restartami.',
          feedback:
            'Obalone dowodami z etapu 2: `FGT-HQ-01` nie miał żadnych restartów i przejmował rolę z powrotem po 4 sekundach od powrotu `port7`.'
        },
        'fgtha-hyp-3': {
          label: 'Na łączu `wan1` zanikała nośna światłowodowa u operatora.',
          feedback:
            'Obalone dowodami z etapu 2: logi zdarzeń wykazują zero przerw na `wan1` i `lan1` w ciągu ostatnich 24 godzin.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgtha-act-safe': {
            label: 'Usunąć `port7` z `set monitor` (zostawić tylko krytyczne `wan1` i `lan1`), ustawić `set override disable` przeciw falom powrotów, dołożyć drugi bezpośredni kabel heartbeat (`set hbdev "port15" 50 "port16" 50`) i zachować `session-pickup enable`.',
            feedback:
              'Poprawna deterministyczna naprawa: ogranicza wyzwalacze HA wyłącznie do kluczowych łączy produkcyjnych, zatrzymuje oscylacje `override` i zapewnia podwójny bezpośredni heartbeat.'
          },
          'fgtha-act-increase-hb': {
            label: 'Zwiększyć `hb-lost-threshold` do 60 przy zostawionym `port7` w `monitor` oraz `override enable`.',
            feedback:
              'Groźne i nieskuteczne: awaria portu z `monitor` wyzwala failover natychmiast bez czekania na heartbeat, a zbyt duży próg maskuje rozłam split-brain.'
          },
          'fgtha-act-clear-monitor': {
            label: 'Usunąć wszystkie interfejsy (`wan1`, `lan1`, `port7`) z `set monitor`.',
            feedback:
              'Niebezpieczna luka dostępności: przy realnej awarii `wan1` lub `lan1` klaster nigdy nie przełączy się na sprawny `FGT-HQ-02`.'
          }
        },
        preconditions: [
          'Wykonać kopię konfiguracji (`execute backup config flash pre-ha-fix.cfg`).',
          'Podpiąć dedykowany kabel DAC/światłowodowy punkt-punkt `port16 <-> port16` między węzłami.',
          'Potwierdzić stan `in-sync` (`get system ha status`) przed zmianą `config system ha`.'
        ],
        riskWarning:
          'Zawsze stosuj `set override disable` na klastrach FGCP, o ile nie ma ścisłego wymogu deterministycznego powrotu po oknie serwisowym.',
        preventionSummary:
          'Wymuszać podwójne bezpośrednie linki heartbeat (`ha1`/`ha2`), standard `override disable` w szablonach FortiManager oraz kontrolę listy `set monitor`.'
      }
    }
  );

  // 29. fortigate-sdwan-sla-degradation
  reg(
    'fortigate-sdwan-sla-degradation',
    {
      title: 'Коливання FortiGate SD-WAN під час brownout (жорсткий гістерезис і локальний SLA-сервер)',
      severity: 'P1 - Критичний',
      vendorDomain: 'Fortinet FortiOS 7.6 SD-WAN',
      stage1: {
        ticketSummary:
          'Офісний FortiGate 100F (`BR-WAW-01`) пропускає Microsoft Teams та ERP через `wan1` (основне волокно) і `wan2` (резервний Coax/LTE). Протягом години дзвінки і сесії RDP обриваються кожні 3–6 секунд, хоча лінк `wan1` фізично стабільний, а на `wan2` у мережі оператора зафіксовано 6% втрат пакетів.',
        reportedTopology:
          '`BR-WAW-01` FortiGate 100F: `wan1` (Fiber, робочий RTT `39–43 ms` до HQ) + `wan2` (Coax, локальний CPE `192.0.2.254`, на магістралі `6%` втрат) -> HQ Hub (`10.255.0.1`).',
        initialConstraints:
          'Не вимикати `wan2` назавжди (потрібен як автоматичний резерв у разі повного обриву `wan1`). Не скидати масово всі сесії firewall.'
      },
      stage2Probes: {
        'fgtsla-probe-hc-timers': {
          label: 'Перевірити пороги SLA health-check, таймери, цільовий сервер та логи перемикань',
          analysis:
            'Високосигнальний доказ: три взаємоповʼязані помилки: (1) `latency-threshold 40` стоїть прямо на базовому RTT `wan1` (`39–43 ms`); (2) `interval 500 / failtime 1 / recoverytime 1` миттєво кидає трафік туди-сюди щопівсекунди; (3) `server 192.0.2.254` пінгує сусідній хоп, не помічаючи 6% втрат далі в мережі `wan2`!'
        },
        'fgtsla-probe-service4': {
          label: 'Перевірити активний вибір учасників правила service4 і флепінг SNAT-сесій',
          analysis:
            'Високосигнальний доказ: правило `Teams-ERP` перескакує між `wan1` і `wan2` кожні 1–2 секунди, періодично заганяючи живі потоки в деградований на 6% `wan2` і змінюючи вихідний публічний IP SNAT.'
        },
        'fgtsla-probe-qos-shaping': {
          label: 'Налаштувати пріоритетний traffic-shaping на wan1 і wan2',
          analysis:
            'Марна проба (+9 хв MTTR): канал `wan1` завантажений лише на `18%` без жодних втрат — причина виключно в осциляції вибору каналу через `40ms` та `failtime 1`.'
        },
        'fgtsla-probe-flush-sdwan': {
          label: 'Очистити всі сесії firewall для скидання маршрутного кешу SD-WAN',
          analysis:
            'Марна проба (+11 хв MTTR): скидання сесій лише посилить обриви користувачів, а `SLA_CORP` за 2 секунди почне флепити знову.'
        }
      },
      stage3Hypotheses: {
        'fgtsla-hyp-1': {
          label: '`SLA_CORP` постійно осцилює, тому що `latency-threshold 40` збігається з нормою `wan1` (`41ms`), таймери `interval 500 / failtime 1 / recoverytime 1` не мають гістерезису, а зонд на локальний `192.0.2.254` маскує 6% brownout на `wan2`.',
          feedback:
            'Підтверджено доказами етапу 2: `health-check` показує перетин `40ms` на `wan1`, фальшивий `0% loss` на `wan2` до `192.0.2.254` і перемикання `service4` кожні 2 секунди.'
        },
        'fgtsla-hyp-2': {
          label: 'На оптиці `wan1` є невідповідність дуплексу, що дає 41ms затримки.',
          feedback:
            'Спростовано доказами етапу 2: `wan1` має 0% втрат і природний WAN RTT до HQ; завищено саме занадто жорсткий поріг `40ms`.'
        },
        'fgtsla-hyp-3': {
          label: 'BGP AS-path prepend на `wan2` створив асиметричний зворотний маршрут.',
          feedback:
            'Спростовано доказами етапу 2: кожен DIA-канал використовує власний SNAT/NAT, а `service4` прямо демонструє вихідне перемикання через SLA.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgtsla-act-safe': {
            label: 'Перенацілити `SLA_CORP` на сервер HQ `10.255.0.1` для обох каналів, задати реалістичні пороги (`latency-threshold 120`, `packetloss-threshold 2`), додати гістерезис (`interval 1000`, `failtime 5`, `recoverytime 10`, `sla-fail-log-period 10`) і закріпити пріоритет за `wan1`.',
            feedback:
              'Правильне детерміноване виправлення: вимірює справжню якість до HQ (`wan2` одразу отримує `SLA FAIL` через 6% втрат), стабілізує трафік на `wan1` з 10-секундним демпфуванням і зберігає резервування на випадок обриву `wan1`.'
          },
          'fgtsla-act-disable-wan2': {
            label: 'Примусово вимкнути `wan2` адміністративно й видалити health-check.',
            feedback:
              'Порушує обмеження: позбавляє офіс резервного каналу на випадок фізичного розриву `wan1`.'
          },
          'fgtsla-act-lb-ecmp': {
            label: 'Перемкнути правило `Teams-ERP` із режиму `sla` на `load-balance` між `wan1` і `wan2`.',
            feedback:
              'Погіршує інцидент: відправляє 50% голосу Teams і RDP прямо в канал `wan2` з 6% втратою пакетів.'
          }
        },
        preconditions: [
          'Зробити бекап конфігурації (`execute backup config flash pre-sdwan-sla-fix.cfg`).',
          'Переконатися, що респондер HQ `10.255.0.1` відповідає на ICMP/TWAMP з обох каналів.',
          'Заміряти реальний базовий RTT на `wan1` (~41 ms) перед фіксацією порогів.'
        ],
        riskWarning:
          'Ніколи не ставте `failtime 1` або `recoverytime 1` при інтервалі `500 ms` для VoIP/RDP-каналів; витримуйте гістерезис `>= 5s` failtime та `>= 10s` recoverytime і контролюйте `snat-route-change`.',
        preventionSummary:
          'Закріпити в шаблонах FortiManager використання віддалених HQ/anycast зондів замість сусіднього шлюзу CPE, порогів затримки >= 2.5x базового RTT і мінімального демпфування `failtime 5 / recoverytime 10`.'
      }
    },
    {
      title: 'Oscylacja FortiGate SD-WAN przy brownout na zapasowym WAN (zbyt ciasna histereza i zły serwer SLA)',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Fortinet FortiOS 7.6 SD-WAN',
      stage1: {
        ticketSummary:
          'Oddziałowy FortiGate 100F (`BR-WAW-01`) obsługuje Microsoft Teams i ERP przez `wan1` (światłowód) i `wan2` (Coax/LTE). Od godziny połączenia audio oraz sesje RDP zrywają co 3–6 sekund, mimo że łącze `wan1` jest stabilne, a operator zgłasza 6% utraty pakietów w rdzeniu `wan2`.',
        reportedTopology:
          '`BR-WAW-01` FortiGate 100F: `wan1` (Fiber, normalny RTT `39–43 ms` do centrali) + `wan2` (Coax, lokalny CPE `192.0.2.254`, w sieci operatora `6%` strat) -> HQ Hub (`10.255.0.1`).',
        initialConstraints:
          'Nie wyłączać `wan2` na stałe (potrzebny jako automatyczny zapas na wypadek przerwania światłowodu `wan1`). Nie czyścić wszystkich sesji firewalla.'
      },
      stage2Probes: {
        'fgtsla-probe-hc-timers': {
          label: 'Sprawdzić progi SLA health-check, zegary, cel sondy i logi zmian statusu',
          analysis:
            'Dowód wysokosygnałowy: trzy błędy razem: (1) `latency-threshold 40` leży dokładnie na bazowym opóźnieniu `wan1` (`39–43 ms`); (2) `interval 500 / failtime 1 / recoverytime 1` przełącza łącza co ułamek sekundy; (3) `server 192.0.2.254` bada tylko sąsiedni skok, ukrywając 6% strat w sieci `wan2`!'
        },
        'fgtsla-probe-service4': {
          label: 'Sprawdzić aktywnego członka reguły SD-WAN service4 i flapy sesji SNAT',
          analysis:
            'Dowód wysokosygnałowy: reguła `Teams-ERP` przerzuca ruch między `wan1` i `wan2` co 1–2 sekundy, kierując sesje na zdegradowane `wan2` i ciągle zmieniając źródłowy publiczny adres SNAT.'
        },
        'fgtsla-probe-qos-shaping': {
          label: 'Skonfigurować kolejki priorytetowe traffic-shaping na wan1 i wan2',
          analysis:
            'Sonda nieprzydatna (+9 min MTTR): `wan1` ma jedynie `18%` obciążenia i `0%` strat; przyczyną jest wyłącznie oscylacja przełączania SD-WAN.'
        },
        'fgtsla-probe-flush-sdwan': {
          label: 'Wyczyszczać wszystkie sesje firewalla w celu resetu pamięci SD-WAN',
          analysis:
            'Sonda nieprzydatna (+11 min MTTR): przerwanie sesji tylko pogorszy odczucia użytkowników, a `SLA_CORP` natychmiast wznowi oscylację.'
        }
      },
      stage3Hypotheses: {
        'fgtsla-hyp-1': {
          label: '`SLA_CORP` nieustannie oscyluje, ponieważ `latency-threshold 40` dotyka normy `wan1` (`41ms`), `interval 500 / failtime 1 / recoverytime 1` nie posiada histerezy, a sonda do lokalnego `192.0.2.254` ukrywa 6% strat na `wan2`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `health-check` wykazuje przekroczenia `40ms` na `wan1`, fałszywe `0% loss` na `wan2` do `192.0.2.254` oraz przełączenia `service4` co 2 sekundy.'
        },
        'fgtsla-hyp-2': {
          label: 'Łącze światłowodowe `wan1` ma niezgodność dupleksu powodującą 41ms opóźnienia.',
          feedback:
            'Obalone dowodami z etapu 2: `wan1` ma 0% strat i naturalny RTT do HQ; wadliwy jest zbyt niski próg `40ms`.'
        },
        'fgtsla-hyp-3': {
          label: 'BGP AS-path prepend na `wan2` wymusił asymetryczny powrót ruchu.',
          feedback:
            'Obalone dowodami z etapu 2: łącza DIA używają lokalnego SNAT/NAT per interfejs, a `diagnose sys sdwan service4` jednoznacznie wskazuje flapy wyjściowe SLA.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgtsla-act-safe': {
            label: 'Skierować `SLA_CORP` na docelowy punkt HQ `10.255.0.1` na obu łączach, podnieść realistycznie progi (`latency-threshold 120`, `packetloss-threshold 2`), wprowadzić histerezę (`interval 1000`, `failtime 5`, `recoverytime 10`, `sla-fail-log-period 10`) i ustawić priorytet na `wan1`.',
            feedback:
              'Poprawna deterministyczna naprawa: bada rzeczywistą jakość do centrali (`wan2` natychmiast wpada w `SLA FAIL` przez 6% strat), utrzymuje ruch na `wan1` z 10-sekundowym tłumieniem powrotu i zachowuje automatyczny zapas.'
          },
          'fgtsla-act-disable-wan2': {
            label: 'Wyłączyć administracyjnie `wan2` na stałe i skasować health-check.',
            feedback:
              'Łamie ograniczenie: pozbawia oddział automatycznego łącza zapasowego przy przerwaniu `wan1`.'
          },
          'fgtsla-act-lb-ecmp': {
            label: 'Zmienić tryb reguły `Teams-ERP` z `sla` na równoważenie `load-balance` na `wan1` i `wan2`.',
            feedback:
              'Pogarsza awarię: kieruje 50% ruchu Teams i RDP bezpośrednio na wadliwe `wan2` z 6% utratą pakietów.'
          }
        },
        preconditions: [
          'Zapisać backup (`execute backup config flash pre-sdwan-sla-fix.cfg`).',
          'Potwierdzić odpowiedź ICMP/TWAMP z punktu `10.255.0.1` przez oba łącza.',
          'Zmierzyć bazowy RTT na `wan1` (~41 ms) przed zablokowaniem nowych progów.'
        ],
        riskWarning:
          'Nigdy nie ustawiaj `failtime 1` ani `recoverytime 1` przy interwale `500 ms` dla usług głosowych/RDP; wymagana histereza to minimum `5s` failtime i `10s` recoverytime.',
        preventionSummary:
          'Wymuszać w szablonach FortiManager zdalne cele sond w HQ (nigdy najbliższy skok CPE), progi opóźnień >= 2.5x bazy oraz tłumienie `failtime 5 / recoverytime 10`.'
      }
    }
  );

  // 30. fortimanager-install-conflict-drift
  reg(
    'fortimanager-install-conflict-drift',
    {
      title: 'Помилка встановлення пакета FortiManager: локальний дрейф, конфлікт ADOM і мапінг інтерфейсів',
      severity: 'P1 - Критичний',
      vendorDomain: 'Fortinet FortiManager 7.6 ADOM & Policy Packages',
      stage1: {
        ticketSummary:
          'Після заміни філіального FortiGate 60F на 100F (`FGT-GDN-01` на обʼєкті `PLANT-GDN`), пуш стандартного пакета політик `PKG-EU-BRANCH` із FortiManager 7.6 зривається з помилками колізії обʼєктів і неіснуючого інтерфейсу, а статус пристрою — `Modified`.',
        reportedTopology:
          'FortiManager 7.6 (`ADOM: EU_PROD`, `PKG-EU-BRANCH` для 15 заводів) -> `FGT-GDN-01` (новий 100F замість 60F; `wan1`, `port12` SFP ISP2, `port1` LAN `10.72.10.0/24`).',
        initialConstraints:
          'Не пошкодити решту 14 філій на спільному пакеті `PKG-EU-BRANCH` і не затерти термінове локальне правило `Policy ID 42`, створене на `FGT-GDN-01` учора вночі для патчингу.'
      },
      stage2Probes: {
        'fmgdrift-probe-preview-diff': {
          label: 'Переглянути статус ревізій у Device Manager, конфлікти обʼєктів та diff у Install Preview',
          analysis:
            'Високосигнальний доказ: `Install Preview` виявляє всі три блокери: (1) локальне правило `ID 42` є лише на `FGT-GDN-01`, тож сліпий інстал його видалить; (2) обʼєкт `SRV_ERP_APP` конфліктує зі спільним ADOM-значенням `10.10.10.25/32`; (3) нормалізований інтерфейс `CORP_WAN2` усе ще вказує на старий 60F `wan2` замість 100F `port12`!'
        },
        'fmgdrift-probe-fgt-local': {
          label: 'Перевірити живі інтерфейси та активне правило Policy ID 42 безпосередньо на FGT-GDN-01',
          analysis:
            'Високосигнальний доказ: підтверджує активний трафік (`4,210` хітів) за `Policy ID 42`, локальне значення `SRV_ERP_APP` `10.72.10.25/32` (відмінне від 14 інших філій `10.10.10.25/32`) та підключення ISP2 до `port12` на 100F.'
        },
        'fmgdrift-probe-blind-import': {
          label: "Запустити Import Policy з вибором 'Overwrite ADOM Object' для всіх конфліктів",
          analysis:
            'Марна й украй небезпечна проба (+13 хв MTTR): перезапис спільного обʼєкта `SRV_ERP_APP` локальною адресою `FGT-GDN-01` зламає ERP на всіх 14 сусідніх заводах!'
        },
        'fmgdrift-probe-force-install': {
          label: 'Примусово переінсталювати Policy Package попри статус Modified',
          analysis:
            'Марна проба (+10 хв MTTR): без узгодження дрейфу, конфлікту імен і мапінгу інтерфейсів інсталяція або знищить `Policy ID 42`, або впаде на відсутньому `wan2`.'
        }
      },
      stage3Hypotheses: {
        'fmgdrift-hyp-1': {
          label: 'Інсталяція зірвалася через три одночасні причини: локальне правило `ID 42` (`Modified`), колізію спільного ADOM-обʼєкта `SRV_ERP_APP` (`10.10.10.25` проти `10.72.10.25`) та застарілий мапінг `CORP_WAN2 -> wan2` після апгрейду 60F до 100F (`port12`).',
          feedback:
            'Підтверджено доказами етапу 2: `Install Preview` і CLI `FGT-GDN-01` прямо фіксують дрейф `ID 42`, колізію `SRV_ERP_APP` та потребу перемапити `CORP_WAN2 -> port12`.'
        },
        'fmgdrift-hyp-2': {
          label: 'Версія FortiManager ADOM (7.6) несумісна з прошивкою FortiGate 100F.',
          feedback:
            'Спростовано доказами етапу 2: FortiManager успішно зчитує Device DB та формує `Install Preview`; помилки чітко стосуються конфлікту обʼєктів, дрейфу та `wan2`.'
        },
        'fmgdrift-hyp-3': {
          label: 'Блокування Workspace іншим адміністратором завадило генерації превʼю.',
          feedback:
            'Спростовано доказами етапу 2: `Install Preview` згенеровано успішно з точними дифами політик, обʼєктів і портів.'
        }
      },
      stage4Remediation: {
        actions: {
          'fmgdrift-act-safe': {
            label: '1) Зберегти контрольний ADOM Revision; 2) виконати Retrieve Device DB лише для `FGT-GDN-01`; 3) виділити локальний `GDN_SRV_ERP_APP` (`10.72.10.25/32`) або Per-Device Dynamic Mapping (зберігаючи `10.10.10.25/32` для 14 філій); 4) узгодити `Policy ID 42` з `Install On: FGT-GDN-01`; 5) оновити `CORP_WAN2 -> port12`, перевірити `Install Preview` і встановити.',
            feedback:
              'Правильне детерміноване виправлення: захищає 14 сусідніх заводів від перезапису спільного обʼєкта, зберігає аварійне правило `ID 42`, коректно мапить `100F` `port12` і повертає стан `Synchronized`.'
          },
          'fmgdrift-act-overwrite-adom': {
            label: "Прийняти значення `FGT-GDN-01` (`10.72.10.25/32`) глобально для ADOM та запушити на всі 15 філій.",
            feedback:
              'Катастрофічний радіус ураження: зіпсує доступ до ERP одразу на 14 сусідніх підприємствах.'
          },
          'fmgdrift-act-bypass-fmg': {
            label: 'Видалити `FGT-GDN-01` із FortiManager і адмініструвати його локально назавжди.',
            feedback:
              'Порушує централізоване керування, аудит комплаєнсу й автоматичне резервне копіювання.'
          }
        },
        preconditions: [
          'Створити явний checkpoint `ADOM Revision` і локальний бекап `FGT-GDN-01` (`pre-fmg-reconcile.cfg`).',
          'Перевірити, що таргетинг `Install On` для правила `ID 42` обмежено виключно `FGT-GDN-01`.',
          'Переглянути `Install Preview` як для `FGT-GDN-01`, так і для сусідньої філії (нуль сторонніх змін).'
        ],
        riskWarning:
          'Ніколи не обирайте глобальний `Device Value` при імпорті конфліктного обʼєкта в спільний ADOM; використовуйте Per-Device Dynamic Mapping або сайт-префіксні обʼєкти й обовʼязково читайте весь `Install Preview`.',
        preventionSummary:
          'Увімкнути режим `Workspace / Workflow`, вимагати негайного Retrieve & Reconcile після аварійних локальних змін, застосовувати Per-Device Mapping при заміні моделей і закріпити обовʼязковий перегляд `Install Preview`.'
      }
    },
    {
      title: 'Błąd instalacji pakietu FortiManager: lokalny dryf, konflikt obiektów ADOM i mapowanie interfejsów',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Fortinet FortiManager 7.6 ADOM & Policy Packages',
      stage1: {
        ticketSummary:
          'Po wymianie zapory oddziałowej w `PLANT-GDN` z FortiGate 60F na 100F (`FGT-GDN-01`), wypchnięcie pakietu `PKG-EU-BRANCH` z FortiManager 7.6 kończy się błędami kolizji obiektów i nieistniejącego interfejsu, a status urządzenia to `Modified`.',
        reportedTopology:
          'FortiManager 7.6 (`ADOM: EU_PROD`, `PKG-EU-BRANCH` dla 15 oddziałów) -> `FGT-GDN-01` (nowy 100F zamiast 60F; `wan1`, `port12` SFP ISP2, `port1` LAN `10.72.10.0/24`).',
        initialConstraints:
          'Nie zakłócić pozostałych 14 oddziałów współdzielących `PKG-EU-BRANCH` i nie skasować aktywnej awaryjnej reguły dostawcy (`Policy ID 42`) dodanej lokalnie wczoraj w nocy.'
      },
      stage2Probes: {
        'fmgdrift-probe-preview-diff': {
          label: 'Sprawdzić status rewizji w Device Manager, konflikty obiektów i diff w Install Preview',
          analysis:
            'Dowód wysokosygnałowy: `Install Preview` wykrywa wszystkie trzy blokady przed zmianą na produkcji: (1) lokalna reguła `ID 42` istnieje tylko na `FGT-GDN-01`; (2) `SRV_ERP_APP` koliduje ze wspólnym obiektem ADOM `10.10.10.25/32`; (3) znormalizowany interfejs `CORP_WAN2` nadal wskazuje stare `wan2` zamiast `port12` na 100F!'
        },
        'fmgdrift-probe-fgt-local': {
          label: 'Zweryfikować aktywne interfejsy oraz regułę Policy ID 42 bezpośrednio na FGT-GDN-01',
          analysis:
            'Dowód wysokosygnałowy: potwierdza aktywny ruch na `Policy ID 42` (`4,210` trafień), lokalne znaczenie `SRV_ERP_APP` jako `10.72.10.25/32` (inne niż w pozostałych 14 oddziałach) oraz fizyczne podpięcie ISP2 do `port12`.'
        },
        'fmgdrift-probe-blind-import': {
          label: "Uruchomić Import Policy z opcją 'Overwrite ADOM Object' dla wszystkich konfliktów",
          analysis:
            'Sonda nieprzydatna i groźna (+13 min MTTR): nadpisanie wspólnego obiektu ADOM lokalnym adresem z `FGT-GDN-01` zepsuje polityki ERP w 14 zdrowych oddziałach!'
        },
        'fmgdrift-probe-force-install': {
          label: 'Wymusić reinstalację Policy Package mimo statusu Modified',
          analysis:
            'Sonda nieprzydatna (+10 min MTTR): wymuszenie bez rozwiązania kolizji, dryfu i mapowania portów usunie `Policy ID 42` albo przerwie instalację na błędzie `wan2`.'
        }
      },
      stage3Hypotheses: {
        'fmgdrift-hyp-1': {
          label: 'Instalacja upadła przez trzy zbieżne problemy: lokalną regułę `Policy ID 42` (dryf `Modified`), kolizję nazwy `SRV_ERP_APP` w ADOM (`10.10.10.25` vs `10.72.10.25`) oraz nieaktualne mapowanie `CORP_WAN2 -> wan2` po wymianie 60F na 100F (`port12`).',
          feedback:
            'Potwierdzone dowodami z etapu 2: `Install Preview` i CLI `FGT-GDN-01` bezpośrednio wykazują dryf `ID 42`, konflikt wartości `SRV_ERP_APP` i potrzebę zmiany `CORP_WAN2 -> port12`.'
        },
        'fmgdrift-hyp-2': {
          label: 'Wersja FortiManager ADOM (7.6) nie obsługuje firmware na FortiGate 100F.',
          feedback:
            'Obalone dowodami z etapu 2: FortiManager bezbłędnie pobiera bazę urządzenia i generuje `Install Preview`; błędy dotyczą wyłącznie kolizji obiektów, dryfu i `wan2`.'
        },
        'fmgdrift-hyp-3': {
          label: 'Blokada Workspace innego administratora uniemożliwiła wygenerowanie podglądu.',
          feedback:
            'Obalone dowodami z etapu 2: `Install Preview` wygenerował się kompletnie i wskazał dokładne rozbieżności.'
        }
      },
      stage4Remediation: {
        actions: {
          'fmgdrift-act-safe': {
            label: '1) Zapisać rewizję ADOM; 2) pobrać Device DB wyłącznie z `FGT-GDN-01` (bez nadpisywania ADOM); 3) utworzyć lokalny `GDN_SRV_ERP_APP` (`10.72.10.25/32`) lub Per-Device Dynamic Mapping (chroniąc `10.10.10.25/32` dla 14 oddziałów); 4) uzgodnić `Policy ID 42` przez `Install On: FGT-GDN-01`; 5) przemapować `CORP_WAN2 -> port12`, zweryfikować `Install Preview` i zainstalować.',
            feedback:
              'Poprawna deterministyczna naprawa: chroni 14 pozostałych fabryk przed zatruciem obiektu ADOM, zachowuje awaryjną regułę `ID 42`, poprawnie mapuje `100F` `port12` i przywraca stan `Synchronized`.'
          },
          'fmgdrift-act-overwrite-adom': {
            label: 'Zaakceptować `10.72.10.25/32` z `FGT-GDN-01` jako globalny obiekt ADOM i wypchnąć na wszystkie 15 oddziałów.',
            feedback:
              'Ogromny promień rażenia: psuje dostęp do ERP w 14 pozostałych zakładach przez nadpisanie wspólnego obiektu adresowego.'
          },
          'fmgdrift-act-bypass-fmg': {
            label: 'Usunąć `FGT-GDN-01` z FortiManager i zarządzać regułami na stałe lokalnie.',
            feedback:
              'Łamie centralny ład, traci zautomatyzowane kopie zapasowe, audyty zgodności i spójne zarządzanie zmianą ADOM.'
          }
        },
        preconditions: [
          'Utworzyć jawny punkt przywracania `ADOM Revision` oraz lokalną kopię `FGT-GDN-01` (`pre-fmg-reconcile.cfg`).',
          'Potwierdzić zakres `Install On` reguły awaryjnej `ID 42` wyłącznie na `FGT-GDN-01` (z udokumentowaną datą wygaśnięcia).',
          'Sprawdzić `Install Preview` zarówno dla `FGT-GDN-01`, jak i przykładowego oddziału sąsiedniego (zero nieplanowanych zmian).'
        ],
        riskWarning:
          'Nigdy nie wybieraj globalnie „Device Value” przy imporcie kolidujących obiektów do wspólnego ADOM; używaj Per-Device Dynamic Mapping lub obiektów z prefiksem lokalizacji oraz czytaj `Install Preview`.',
        preventionSummary:
          'Włączyć tryb `Workspace / Workflow`, zakazać lokalnych edycji bez natychmiastowego Retrieve & Reconcile, używać Per-Device Dynamic Mapping przy wymianach sprzętu i wymagać przeglądu `Install Preview`.'
      }
    }
  );
})();
