// Batch 5C.2 Catalyst Center 4-Stage Troubleshooting Simulator Localization (Part 1: Scenarios 126–140)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, API paths, JSON keys, Cisco IOS-XE & Catalyst Center identifiers in English.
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

  // 126
  reg(
    'catc-sim-reachable-partial-collect',
    {
      title: 'Комутатор доступний по Ping/SNMP, але застряг у Partial Collection Failure',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Нічна звірка з NetBox позначила `PL-B02-ACC09` (`10.240.12.9`, Catalyst 9300-48P) як такий, що досі працює на старій `17.6.5`, хоча інженери оновили його минулого тижня. Catalyst Center показує `Reachability = Reachable`, але автоматизація відмовляється оновлювати прошивку.',
        reportedTopology:
          '`CatC Enterprise VIP 10.255.10.50` -> WAN Core -> `PL-B02-ACC09` (`Loopback0 10.240.12.9`, 3-членний StackWise). Ping та опитування SNMP проходять нормально.',
        initialConstraints:
          'Ніколи не обходьте запобіжники CMDB із застарілим кешем JSON; поверніть `collectionStatus = Managed` без залишення VTY відкритими для всіх мереж.'
      },
      stage2Probes: {
        'catc126-probe-api-status': {
          label: 'Перевірити поля REST `/network-device` `reachabilityStatus`, `collectionStatus`, `lastUpdateTime` і VTY/NETCONF ACL на `PL-B02-ACC09`',
          analysis:
            'Високосигнальне виявлення (+3 хв MTTR): Ping/SNMP Reachability лишалися зеленими, поки вичерпання `vty 0 4` (`exec-timeout 0 0`) і закритий `TCP/830` блокували синхронізацію SSH/NETCONF (`NCIM12013`).'
        },
        'catc126-probe-resync': {
          label: 'Повторно запускати `Inventory -> Sync` у GUI без перевірки CLI комутатора',
          analysis:
            'Малокорисна дія (+8 хв MTTR): сліпий перезапуск sync за забитих VTY і заблокованого NETCONF лише знову чекає 3-хвилинного таймауту.'
        }
      },
      stage3Hypotheses: {
        'catc126-hyp-1': {
          label: 'Reachability (ICMP/SNMP) працює, але насичення SSH VTY і блокування `ACL_VTY_MGMT` для Catalyst Center / NETCONF TCP/830 спричинили `Partial Collection Failure`, заморозивши `softwareVersion` у застарілому кеші.',
          feedback:
            'Підтверджено доказами Stage 2: `collectionStatus` дорівнює `Partial Collection Failure`, усі 5 активних VTY зайняті, а `ACL_VTY_MGMT` не пропускає NETCONF `830` / VIP.'
        },
        'catc126-hyp-2': {
          label: 'Catalyst Center 2.3.7.x не вміє зчитувати `softwareVersion` із 3-членних стеків Catalyst 9300.',
          feedback:
            'Спростовано: сотні аналогічних стеків C9300 синхронізуються щодня — конкретний збій викликаний відмовою CLI/NETCONF (`NCIM12013`) на `PL-B02-ACC09`.'
        },
        'catc126-hyp-3': {
          label: 'Асиметрія метрик OSPF на `Loopback0` пропускає ping, але ріже TCP.',
          feedback:
            'Спростовано: OOB SSH працює, а `show line vty` напряму показує завислі сесії в `vty 0 4` та ACL-блокування.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc126-act-safe': {
            label: 'Очистити завислі неактивні VTY, розширити `line vty 0 15` із детермінованим `exec-timeout 10 0`, дозволити `10.255.10.50` для SSH/NETCONF (`netconf-yang`), виконати точковий `Sync` і дочекатися `collectionStatus = Managed`.',
            feedback:
              'Правильне детерміноване рішення: прибирає обидва вузькі місця (VTY і NETCONF) без зняття ACL-захисту.'
          },
          'catc126-act-no-acl': {
            label: 'Видалити `access-class ACL_VTY_MGMT in` з усіх ліній VTY.',
            feedback:
              'Порушує вимоги безпеки: відкриває SSH/NETCONF керування комутатором для недовірених VLAN.'
          },
          'catc126-act-override-netbox': {
            label: 'Змінити Python-скрипт так, щоб `reachabilityStatus == Reachable` вважався зібраним інвентарем.',
            feedback:
              'Спотворює SSOT: переносить застарілу версію `17.6.5` із незібраного кешу просто в NetBox.'
          }
        },
        preconditions: [
          'Перевірте поточний VTY ACL (`show ip access-lists ACL_VTY_MGMT`) і утримуйте активну OOB-сесію під час правки.',
          'Звірте Enterprise VIP (`10.255.10.50`) та IP кластера з вимогами матриці портів Cisco.'
        ],
        riskWarning:
          'Ніколи не редагуйте `ACL_VTY_MGMT` віддалено по SSH без таймера `reload in 10` або активної консолі/OOB.',
        preventionSummary:
          'Стандартизуйте `line vty 0 15`, `exec-timeout 10 0`, дозвіл VIP для SSH/NETCONF та обовʼязковий фільтр `collectionStatus == "Managed"` в усіх скриптах.'
      }
    },
    {
      title: 'Przełącznik osiągalny przez Ping/SNMP, lecz zablokowany w Partial Collection Failure',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nocne uzgadnianie z NetBox oznaczyło `PL-B02-ACC09` (`10.240.12.9`, Catalyst 9300-48P) jako nadal działający na `17.6.5`, mimo że inżynierowie zaktualizowali go w zeszłym tygodniu. Catalyst Center pokazuje `Reachability = Reachable`, lecz automatyzacja odmawia aktualizacji.',
        reportedTopology:
          '`CatC Enterprise VIP 10.255.10.50` -> WAN Core -> `PL-B02-ACC09` (`Loopback0 10.240.12.9`, 3-elementowy StackWise). Ping i SNMP odpowiadają poprawnie.',
        initialConstraints:
          'Nigdy nie omijaj zabezpieczeń CMDB nieświeżym JSON-em; przywróć `collectionStatus = Managed` bez otwierania linii VTY dla dowolnych sieci.'
      },
      stage2Probes: {
        'catc126-probe-api-status': {
          label: 'Sprawdź pola REST `/network-device` (`reachabilityStatus`, `collectionStatus`, `lastUpdateTime`) oraz VTY/NETCONF ACL na `PL-B02-ACC09`',
          analysis:
            'Sygnał wysokiej jakości (+3 min MTTR): Ping/SNMP pozostały zielone, podczas gdy wyczerpanie `vty 0 4` (`exec-timeout 0 0`) oraz odmowa `TCP/830` zablokowały synchronizację SSH/NETCONF (`NCIM12013`).'
        },
        'catc126-probe-resync': {
          label: 'Wielokrotnie uruchamiaj `Inventory -> Sync` w GUI bez sprawdzania CLI przełącznika',
          analysis:
            'Mało użyteczna akcja (+8 min MTTR): ponowne wywołanie sync przy zablokowanych VTY i NETCONF jedynie odlicza kolejne 3-minutowe limity czasu.'
        }
      },
      stage3Hypotheses: {
        'catc126-hyp-1': {
          label: 'Reachability (ICMP/SNMP) działa, lecz wysycenie linii VTY oraz blokada `ACL_VTY_MGMT` dla VIP / NETCONF TCP/830 wywołały `Partial Collection Failure`, zamrażając `softwareVersion` w buforze.',
          feedback:
            'Potwierdzone dowodami ze Stage 2: `collectionStatus` to `Partial Collection Failure`, wszystkie 5 VTY są zajęte, a ACL blokuje NETCONF `830`.'
        },
        'catc126-hyp-2': {
          label: 'Catalyst Center 2.3.7.x nie odczytuje `softwareVersion` z 3-jednostkowych stosów C9300.',
          feedback:
            'Obalone: setki podobnych stosów synchronizują się codziennie — usterka wynika wyłącznie z błędu sesji CLI/NETCONF (`NCIM12013`).'
        },
        'catc126-hyp-3': {
          label: 'Asymetria OSPF na `Loopback0` przepuszcza ICMP, lecz zrywa TCP.',
          feedback:
            'Obalone: dostęp SSH OOB działa i wprost pokazuje zawieszone sesje VTY oraz wpisy odmowy w ACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc126-act-safe': {
            label: 'Wyczyść zawieszone sesje VTY, rozbuduj `line vty 0 15` z `exec-timeout 10 0`, dopuść `10.255.10.50` dla SSH/NETCONF (`netconf-yang`), uruchom docelowy `Sync` i potwierdź `collectionStatus = Managed`.',
            feedback:
              'Poprawna deterministyczna naprawa: usuwa obie blokady transportu bez osłabiania list dostępu VTY.'
          },
          'catc126-act-no-acl': {
            label: 'Usuń `access-class ACL_VTY_MGMT in` z linii VTY.',
            feedback:
              'Narusza bezpieczeństwo: wystawia zarządzanie przełącznikiem dla niezaufanych sieci VLAN.'
          },
          'catc126-act-override-netbox': {
            label: 'Zmodyfikuj skrypt Python, aby traktował `reachabilityStatus == Reachable` jako zebrany inwentarz.',
            feedback:
              'Psuje spójność SSOT: zapisuje przestarzałą wersję `17.6.5` bezpośrednio do NetBox.'
          }
        },
        preconditions: [
          'Zweryfikuj bieżący VTY ACL (`show ip access-lists ACL_VTY_MGMT`) i utrzymuj aktywną sesję OOB podczas zmian.',
          'Potwierdź Enterprise VIP (`10.255.10.50`) i adresy klastra zgodnie z matrycą portów Cisco.'
        ],
        riskWarning:
          'Nigdy nie edytuj `ACL_VTY_MGMT` zdalnie bez `reload in 10` ani aktywnej sesji konsolowej/OOB.',
        preventionSummary:
          'Standaryzuj `line vty 0 15`, `exec-timeout 10 0`, reguły VIP dla SSH/NETCONF oraz bramkę `collectionStatus == "Managed"` w każdym skrypcie.'
      }
    }
  );

  // 127
  reg(
    'catc-sim-wrong-site-assignment',
    {
      title: 'Комутатор у хибному майданчику отримує чужі успадковані AAA та NTP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Щойно доданий комутатор `DE-S07-ACC04` (`10.242.7.14`) у Штутгарті (`DE-S07`) не проходить облік ISE 802.1X і шле UTC-логи в празькі (`CZ-S03`) колектори Syslog після провіжнингу.',
        reportedTopology:
          '`Global -> EMEA -> DE -> DE-S07 -> Building-7` проти `Global -> EMEA -> CZ -> CZ-S03 -> Building-3`.',
        initialConstraints:
          'Не видаляйте робочі VLAN доступу й не блокуйте порти під час перепривʼязки до правильного майданчика.'
      },
      stage2Probes: {
        'catc127-probe-site-api': {
          label: 'Перевірити Site Membership API і звірити `show run | i ntp|logging|radius` із пулами `DE-S07`',
          analysis:
            'Високосигнальне підтвердження (+3 хв MTTR): `DE-S07-ACC04` помилково приписано під `CZ-S03`, тож Provisioning підтягнув празькі NTP, Syslog та недоступний регіональний ISE PSN.'
        },
        'catc127-probe-cable': {
          label: 'Перевірити `show cdp neighbors detail` на предмет транскордонних лінків',
          analysis:
            'Низькосигнальна перевірка (+5 хв MTTR): фізичні аплінки CDP вірно йдуть у ядро `DE-S07`; помилка лише в ієрархії сайту в Catalyst Center.'
        }
      },
      stage3Hypotheses: {
        'catc127-hyp-1': {
          label: '`DE-S07-ACC04` був призначений у `Global/EMEA/CZ/CZ-S03/Building-3`, успадкувавши празькі налаштування (`NTP`, `Syslog`, `ISE PSN`) замість `DE-S07`.',
          feedback:
            'Підтверджено: ієрархія вказує на `CZ-S03`, тоді як Loopback `10.242.7.14` і CDP-сусіди належать Штутгарту `DE-S07`.'
        },
        'catc127-hyp-2': {
          label: 'У штутгартських IP-пулах глобально закінчилися адреси.',
          feedback:
            'Спростовано: інші комутатори в `DE-S07` працюють штатно в `10.242.7.0/24`.'
        },
        'catc127-hyp-3': {
          label: 'IOS-XE `17.12` ігнорує успадковані налаштування Catalyst Center.',
          feedback:
            'Спростовано: контролер розгорнув конфіг сумлінно, але від хибного сайту.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc127-act-safe': {
            label: 'Зняти снапшот (`archive config`), перенести пристрій у `Global/EMEA/DE/DE-S07/Building-7`, перевірити Provision Diff (заміна на DE NTP/Syslog/ISE без чіпання транків), застосувати та звірити.',
            feedback:
              'Правильна детермінована процедура: відновлює успадкування через безпечний Diff Preview.'
          },
          'catc127-act-manual-cli': {
            label: 'Вписати німецькі NTP/Syslog вручну на CLI без зміни сайту в Catalyst Center.',
            feedback:
              'Порушує керованість: спричиняє дрейф комплаєнсу і повторне перезаписування під час наступного провіжнингу.'
          },
          'catc127-act-delete-device': {
            label: 'Видалити всі пристрої в `CZ-S03` та перебудувати обидві країни.',
            feedback:
              'Зайвий радіус ураження: знищення робочих записів `CZ-S03` без причини.'
          }
        },
        preconditions: [
          'Переконайтеся, що цільовий `DE-S07/Building-7` має чинні DE NTP, Syslog, DNS та `DE-ISE-PSN`.',
          'Збережіть бекап конфігурації `DE-S07-ACC04` перед повторним провіжнингом.'
        ],
        riskWarning:
          'Заміна серверів AAA/RADIUS під час Provision без перевірки в **Config Preview** може короткочасно зачепити нові сесії 802.1X.',
        preventionSummary:
          'Запускайте пост-дискавері перевірку відповідності префікса хоста (`DE-`) та підмережі (`10.242.7.0/24`) із `siteNameHierarchy` до етапу провіжнингу.'
      }
    },
    {
      title: 'Przełącznik przypisany do złej lokalizacji pobiera błędne ustawienia AAA i NTP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowo dodany przełącznik `DE-S07-ACC04` (`10.242.7.14`) w Stuttgarcie (`DE-S07`) zawodzi przy rozliczaniu ISE 802.1X i wysyła logi do praskiego (`CZ-S03`) kolektora Syslog po provisioningu.',
        reportedTopology:
          '`Global -> EMEA -> DE -> DE-S07 -> Building-7` vs `Global -> EMEA -> CZ -> CZ-S03 -> Building-3`.',
        initialConstraints:
          'Nie usuwaj działających sieci VLAN ani nie blokuj portów podczas przenoszenia do poprawnej lokalizacji.'
      },
      stage2Probes: {
        'catc127-probe-site-api': {
          label: 'Sprawdź Site Membership API oraz porównaj `show run | i ntp|logging|radius` z pulami `DE-S07`',
          analysis:
            'Sygnał wysokiej wartości (+3 min MTTR): `DE-S07-ACC04` omyłkowo przypięto pod `CZ-S03`, przez co Provisioning odziedziczył praskie NTP, Syslog i tamtejszy ISE PSN.'
        },
        'catc127-probe-cable': {
          label: 'Uruchom `show cdp neighbors detail`, szukając połączeń transgranicznych',
          analysis:
            'Mało przydatne (+5 min MTTR): fizyczne uplinki CDP trafiają lokalnie do `DE-S07`; błąd tkwi wyłącznie w hierarchii Catalyst Center.'
        }
      },
      stage3Hypotheses: {
        'catc127-hyp-1': {
          label: '`DE-S07-ACC04` przypisano do `Global/EMEA/CZ/CZ-S03/Building-3`, co wymusiło wdrożenie czeskich ustawień (`NTP`, `Syslog`, `ISE PSN`) zamiast `DE-S07`.',
          feedback:
            'Potwierdzone: przypisanie wskazuje `CZ-S03`, podczas gdy IP `10.242.7.14` i CDP należą jednoznacznie do Stuttgartu `DE-S07`.'
        },
        'catc127-hyp-2': {
          label: 'Pule IP Stuttgartu wyczerpały się globalnie w Catalyst Center.',
          feedback:
            'Obalone: pozostałe przełączniki `DE-S07` działają poprawnie w `10.242.7.0/24`.'
        },
        'catc127-hyp-3': {
          label: 'IOS-XE `17.12` ignoruje dziedziczone ustawienia Catalyst Center.',
          feedback:
            'Obalone: kontroler wdrożył konfigurację prawidłowo, lecz z błędnej lokalizacji nadrzędnej.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc127-act-safe': {
            label: 'Wykonaj kopię (`archive config`), przypisz przełącznik do `Global/EMEA/DE/DE-S07/Building-7`, zweryfikuj dokładnie Provision Diff (zmiana na DE NTP/Syslog/ISE bez ruszania trunków) i wdróż.',
            feedback:
              'Poprawny proces: przywraca właściwe dziedziczenie po wcześniejszym przeglądzie różnic (Diff Preview).'
          },
          'catc127-act-manual-cli': {
            label: 'Wpisz niemieckie NTP/Syslog ręcznie w CLI bez poprawy lokalizacji w kontrolerze.',
            feedback:
              'Powoduje dryft zgodności i nadpisanie przy kolejnym provisioningu.'
          },
          'catc127-act-delete-device': {
            label: 'Usuń wszystkie przełączniki w `CZ-S03` i odbuduj oba kraje.',
            feedback:
              'Niepotrzebne zakłócenie niszczące historię zdrowych urządzeń `CZ-S03`.'
          }
        },
        preconditions: [
          'Zweryfikuj poprawne DE NTP, Syslog, DNS i `DE-ISE-PSN` na poziomie `DE-S07/Building-7`.',
          'Zabezpiecz kopię bieżącej konfiguracji przed ponownym provisioningiem.'
        ],
        riskWarning:
          'Zawsze sprawdzaj **Config Preview** przed zmianą serwerów AAA/RADIUS podczas ponownego przypisywania lokalizacji.',
        preventionSummary:
          'Uruchamiaj automatyczną walidację porównującą prefiks nazwy (`DE-`) i podsieć IP (`10.242.7.0/24`) z przypisanym `siteNameHierarchy` przed provisioningiem.'
      }
    }
  );

  // 128
  reg(
    'catc-sim-duplicate-post-rma',
    {
      title: 'Дублікати записів після заміни RMA зривають синхронізацію NetBox і SmartNet',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Після аварійної заміни `FR-S04-ACC02` (`10.243.4.22`) Catalyst Center показує ДВА записи для одного хоста (старий серійник `FOC2211AAAA` `Unreachable` та новий RMA `FOC2444ZZZZ` `Managed`). NetBox перервав синхронізацію через дубль `managementIp`.',
        reportedTopology:
          '`FR-S04-ACC02` (RMA `FOC2444ZZZZ`, `10.243.4.22`) -> `CatC Inventory` -> пайплайн `NetBox SSOT`.',
        initialConstraints:
          'Не видаліть випадково активне нове шасі RMA і збережіть детермінізм та аудит NetBox.'
      },
      stage2Probes: {
        'catc128-probe-records': {
          label: 'Запитати `/network-device` за IP `10.243.4.22` і звірити UUID, `lastUpdated`, `reachabilityStatus` та `serialNumber`',
          analysis:
            'Точне співпадіння (+2 хв MTTR): нове залізо поставили під тим самим імʼям та IP без попереднього списання/видалення запису `uuid-old-111`.'
        },
        'catc128-probe-mac': {
          label: 'Перевірити ARP/MAC таблицю на конфлікт IP на рівні L2',
          analysis:
            'Низький сигнал (+6 хв MTTR): це сирота життєвого циклу контролера/CMDB (`uuid-old-111`), а не конфлікт у мережі.'
        }
      },
      stage3Hypotheses: {
        'catc128-hyp-1': {
          label: 'Заміна RMA підключила `FOC2444ZZZZ` під новим UUID без списання запису `FOC2211AAAA`, залишивши два обʼєкти на `10.243.4.22`.',
          feedback:
            'Підтверджено: живий `show version` доводить володіння `FOC2444ZZZZ`, тоді як `uuid-old-111` `Unreachable` 14 днів.'
        },
        'catc128-hyp-2': {
          label: 'Catalyst Center 2.3.7.x дублює записи при кожному перезавантаженні стека.',
          feedback:
            'Спростовано: два різні фізичні серійники свідчать саме про заміну обладнання RMA.'
        },
        'catc128-hyp-3': {
          label: 'Збіг SNMPv3 engineID клонував світч.',
          feedback:
            'Спростовано: фізично різні серійники `FOC2211AAAA` та `FOC2444ZZZZ` підтверджують RMA.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc128-act-safe': {
            label: 'Переконатися за RMA-тікетом, що `FOC2211AAAA` демонтовано, експортувати його запис для аудиту, видалити з Catalyst Center ЛИШЕ застарілий UUID `uuid-old-111` та перевести старе шасі в архів при звірці NetBox.',
            feedback:
              'Правильна процедура: прибирає сироту, зберігає живий `FOC2444ZZZZ` UUID і коректно оновлює історію NetBox.'
          },
          'catc128-act-auto-wipe': {
            label: 'Дозволити Python-синхронізації автоматично виконувати `DELETE` усіх старших дублікатів без перевірки людиною.',
            feedback:
              'Небезпечно: тимчасові збіги імен під час міграцій здатні призвести до масових видалень у контролері/CMDB.'
          },
          'catc128-act-delete-both': {
            label: 'Видалити ОБИДВА записи в Catalyst Center і пересканувати `10.243.4.22`.',
            feedback:
              'Зайве втручання: втрата поточної привʼязки сайту та історії Assurance для нового шасі.'
          }
        },
        preconditions: [
          'Звірте закритий ServiceNow/RMA-тікет про повернення `FOC2211AAAA` вендору.',
          'Збережіть JSON-архів `uuid-old-111` до видалення.'
        ],
        riskWarning:
          'Ніколи не запускайте автоматизований `DELETE /network-device/{id}` без підтвердження серійного номера через живий `show version`.',
        preventionSummary:
          'Включіть видалення старого UUID / PnP RMA у регламент заміни обладнання й відкладайте конфлікти IP/серійників у карантинний аудит.'
      }
    },
    {
      title: 'Zduplikowane rekordy po wymianie RMA przerywają synchronizację NetBox i SmartNet',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Po awaryjnej wymianie `FR-S04-ACC02` (`10.243.4.22`) Catalyst Center pokazuje DWA wpisy dla tej samej nazwy (stary `FOC2211AAAA` `Unreachable` oraz nowy RMA `FOC2444ZZZZ` `Managed`). NetBox przerwał nocny import przez duplikat `managementIp`.',
        reportedTopology:
          '`FR-S04-ACC02` (RMA `FOC2444ZZZZ`, `10.243.4.22`) -> `CatC Inventory` -> potok `NetBox SSOT`.',
        initialConstraints:
          'Nie skasuj przypadkiem aktywnego nowego urządzenia RMA i zachowaj deterministyczny ślad w NetBox.'
      },
      stage2Probes: {
        'catc128-probe-records': {
          label: 'Odpytaj `/network-device` po IP `10.243.4.22` i porównaj UUID, `lastUpdated`, `reachabilityStatus` i `serialNumber`',
          analysis:
            'Precyzyjna identyfikacja (+2 min MTTR): zamontowano nowy sprzęt pod dawną nazwą/IP bez wycofania starego obiektu `uuid-old-111`.'
        },
        'catc128-probe-mac': {
          label: 'Sprawdź tablicę ARP na wypadek duplikatu IP w L2',
          analysis:
            'Niska wartość (+6 min MTTR): problemem jest osierocony wpis w bazie kontrolera/CMDB, nie konflikt L2.'
        }
      },
      stage3Hypotheses: {
        'catc128-hyp-1': {
          label: 'Wymiana RMA dodała `FOC2444ZZZZ` pod nowym UUID bez usunięcia poprzedniego rekordu `FOC2211AAAA`, zostawiając duplikat pod `10.243.4.22`.',
          feedback:
            'Potwierdzone: żywe `show version` potwierdza `FOC2444ZZZZ`, podczas gdy `uuid-old-111` od 14 dni jest `Unreachable`.'
        },
        'catc128-hyp-2': {
          label: 'Catalyst Center 2.3.7.x klonuje rekordy po każdym restarcie stosu.',
          feedback:
            'Obalone: dwa różne fizyczne numery seryjne wprost dowodzą wymiany RMA.'
        },
        'catc128-hyp-3': {
          label: 'Kolizja SNMPv3 engineID sklonowała przełącznik.',
          feedback:
            'Obalone: fizycznie inne S/N (`FOC2211AAAA` vs `FOC2444ZZZZ`) jednoznacznie potwierdzają RMA.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc128-act-safe': {
            label: 'Zweryfikuj zamknięcie RMA dla `FOC2211AAAA`, zarchiwizuj jego JSON do audytu, usuń z Catalyst Center WYŁĄCZNIE nieaktualny UUID `uuid-old-111` oraz oznacz stare podwozie jako wycofane w NetBox.',
            feedback:
              'Poprawna naprawa: czyści osierocony obiekt, zachowuje działający `FOC2444ZZZZ` UUID i porządkuje historię CMDB.'
          },
          'catc128-act-auto-wipe': {
            label: 'Ustaw w skrypcie Python bezwarunkowy `DELETE` każdego starszego wpisu przy kolizji nazw bez kontroli operatora.',
            feedback:
              'Ryzykowne: przejściowe kolizje w migracjach grożą przypadkowym wykasowaniem działających obiektów.'
          },
          'catc128-act-delete-both': {
            label: 'Skasuj OBA rekordy i odkryj `10.243.4.22` od zera.',
            feedback:
              'Zbędne zakłócenie niszczące powiązanie z lokalizacją oraz historię Assurance nowego sprzętu.'
          }
        },
        preconditions: [
          'Sprawdź zamknięty bilet RMA potwierdzający odesłanie `FOC2211AAAA`.',
          'Wyeksportuj rekord `uuid-old-111` przed jego usunięciem.'
        ],
        riskWarning:
          'Nigdy nie automatyzuj `DELETE /network-device/{id}` bez twardej weryfikacji właściciela numeru seryjnego przez `show version`.',
        preventionSummary:
          'Wpisz usuwanie starego UUID (lub proces PnP RMA) do listy kontrolnej wymiany sprzętu i izoluj konflikty IP/S/N w raporcie audytu.'
      }
    }
  );

  // 129
  reg(
    'catc-sim-missing-stack-member',
    {
      title: 'Зниклий член стека StackWise у фізичному інвентарі та ризик памʼяті `flash-3:` перед SWIM',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Фінансовий облік і передпольотна перевірка чекають 4 фізичні `C9300-48UXM` у `UK-S01-ACC08` (`10.244.1.18`), але Catalyst Center видає 3 серійники (`FOC2301AA01, FOC2301AA02, FOC2301AA04`). Комутатор #3 зник напередодні суботнього SWIM-вікна.',
        reportedTopology:
          '`UK-S01-ACC08` (4-членне кільце Catalyst 9300 StackWise, `10.244.1.18`).',
        initialConstraints:
          'Не запускайте SWIM-активацію на деградованому стеку з вимкненим чи неповним кільцем.'
      },
      stage2Probes: {
        'catc129-probe-stack': {
          label: 'Перевірити `show switch`, `show switch stack-ports`, `dir all-filesystems` і `/physical-component`',
          analysis:
            'Високий сигнал (+3 хв MTTR): член #3 у стані `Provisioned` (не `Ready`), тому Catalyst Center не бачить його серійника, а кільце StackWise працює розірваним (SPOF)!'
        },
        'catc129-probe-ports': {
          label: 'Порахувати інтерфейси `Gi3/0/1..48` в `/interface` API',
          analysis:
            'Малокорисно (+6 хв MTTR): IOS-XE зберігає конфіги `provisioned` інтерфейсів навіть при зникненні фізичного члена стека.'
        }
      },
      stage3Hypotheses: {
        'catc129-hyp-1': {
          label: 'Член #3 втратив живлення або стек-кабель (`Provisioned`, розірване кільце), залишивши `UK-S01-ACC08` без 3-го фізичного серійника та в стані неготовності до SWIM.',
          feedback:
            'Підтверджено: `show switch` чітко показує `3 Member Provisioned` і розірвані порти `stack-ports`.'
        },
        'catc129-hyp-2': {
          label: 'Скрипт Python забув розбити коми у `serialNumber`.',
          feedback:
            'Спростовано: живий API містить лише 3 серійники, бо фізично комутатор #3 відключений.'
        },
        'catc129-hyp-3': {
          label: 'Catalyst Center API обрізає `serialNumber` понад 30 символів.',
          feedback:
            'Спростовано: 8-членні стеки C9300 штатно віддають 8 серійників через кому, коли всі члени `Ready`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc129-act-safe': {
            label: 'Негайно зняти `UK-S01-ACC08` із суботнього SWIM (`Pre-check Failed`), відправити інженера перевірити кабелі StackWise і PSU на Switch #3, досягти `Ready` + закритого кільця + `flash-1..4: >=2.5x`, синхронізувати CatC і перепланувати.',
            feedback:
              'Правильний запобіжник: оновлення розірваного стека загрожує падінням у `V-Mismatch` чи втратою шафи.'
          },
          'catc129-act-no-prov': {
            label: 'Виконати `no switch 3 provision` віддалено й оновити решту 3 комутатори.',
            feedback:
              'Катастрофічна помилка: `no switch 3 provision` миттєво стирає конфігурації всіх 48 портів Access на Switch #3!'
          },
          'catc129-act-force-swim': {
            label: 'Проігнорувати відсутність члена #3 і прошити стек вночі.',
            feedback:
              'Ризик відмови: при подальшому ввімкненні члена #3 можливий розкол `V-Mismatch`.'
          }
        },
        preconditions: [
          'НЕ чіпайте `switch 3 provision` до фізичного огляду живлення/кабелів або оформлення RMA.',
          'Виключіть `UK-S01-ACC08` із SWIM-черги до закриття пʼятничної підготовки.'
        ],
        riskWarning:
          'Команда `no switch N provision` миттєво видаляє всі конфігурації інтерфейсів цього члена стека з `running-config`!',
        preventionSummary:
          'Перевіряйте перед кожним SWIM: усі члени `Ready`, закрите кільце StackWise та `>=2.5x` вільного простору на КОЖНІЙ `flash-1..N` (`labs/catc-stack-svl-validator/`).'
      }
    },
    {
      title: 'Brakujący element stosu StackWise w inwentarzu fizycznym i ryzyko `flash-3:` przed SWIM',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dział finansów i pre-check przed aktualizacją oczekują 4 jednostek fizycznych `C9300-48UXM` w `UK-S01-ACC08` (`10.244.1.18`), lecz Catalyst Center zgłasza tylko 3 numery seryjne (`FOC2301AA01, AA02, AA04`) przed sobotnim oknem SWIM.',
        reportedTopology:
          '`UK-S01-ACC08` (4-jednostkowy pierścień Catalyst 9300 StackWise, `10.244.1.18`).',
        initialConstraints:
          'Nie uruchamiaj aktywacji SWIM na zdegradowanym stosie z otwartym pierścieniem lub brakującym członkiem.'
      },
      stage2Probes: {
        'catc129-probe-stack': {
          label: 'Sprawdź `show switch`, `show switch stack-ports`, `dir all-filesystems` oraz `/physical-component`',
          analysis:
            'Wysoki sygnał (+3 min MTTR): jednostka #3 jest w stanie `Provisioned` (nie `Ready`), więc brakuje jej S/N w Catalyst Center, a pierścień stosu działa jako pojedynczy punkt awarii!'
        },
        'catc129-probe-ports': {
          label: 'Policz porty `Gi3/0/1..48` w endpointzie `/interface` API',
          analysis:
            'Niski sygnał (+6 min MTTR): IOS-XE zatrzymuje szkielet konfiguracji portów `provisioned` mimo fizycznego braku jednostki #3.'
        }
      },
      stage3Hypotheses: {
        'catc129-hyp-1': {
          label: 'Jednostka #3 straciła zasilanie lub ciągłość kabli StackWise (`Provisioned`, otwarty pierścień), co usunęło jej S/N i złamało warunki gotowości SWIM.',
          feedback:
            'Potwierdzone: `show switch` wprost raportuje `Provisioned` i rozłączone linki `stack-ports`.'
        },
        'catc129-hyp-2': {
          label: 'Skrypt Pythona źle rozbił przecinki w `serialNumber`.',
          feedback:
            'Obalone: w API widnieją tylko 3 S/N, ponieważ fizycznie czwarty przełącznik jest wyłączony.'
        },
        'catc129-hyp-3': {
          label: 'Catalyst Center API ucina pole `serialNumber` powyżej 30 znaków.',
          feedback:
            'Obalone: pełne stosy 8-elementowe zwracają wszystkie 8 numerów po przecinku, o ile działają w stanie `Ready`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc129-act-safe': {
            label: 'Natychmiast wycofaj `UK-S01-ACC08` z sobotniego okna SWIM (`Pre-check Failed`), zleć kontrolę zasilaczy i kabli StackWise dla jednostki #3, potwierdź `Ready` + zamknięty pierścień + `flash-1..4: >=2.5x`, zsynchronizuj CatC i zaplanuj ponownie.',
            feedback:
              'Bezpieczna bramka produkcyjna: aktualizacja pękniętego stosu grozi utknięciem w `V-Mismatch`.'
          },
          'catc129-act-no-prov': {
            label: 'Wpisz zdalnie `no switch 3 provision` i zaktualizuj pozostałe 3 przełączniki.',
            feedback:
              'Poważny błąd: `no switch 3 provision` bezpowrotnie kasuje konfigurację wszystkich 48 portów dostępowych jednostki #3!'
          },
          'catc129-act-force-swim': {
            label: 'Zignoruj brak jednostki #3 i wymuś aktywację SWIM w nocy.',
            feedback:
              'Ryzyko rozbicia stosu w `V-Mismatch`, gdy jednostka #3 odzyska zasilanie.'
          }
        },
        preconditions: [
          'Nie usuwaj `switch 3 provision` przed fizycznym sprawdzeniem zasilania/okablowania.',
          'Wstrzymaj kolejkę SWIM dla `UK-S01-ACC08` przed startem fali.'
        ],
        riskWarning:
          'Polecenie `no switch N provision` natychmiast wykasuje konfiguracje wszystkich portów danej jednostki z `running-config`!',
        preventionSummary:
          'Wymagaj w bramkach przed-SWIM stanu `Ready` wszystkich członków, pełnego pierścienia StackWise oraz `>=2.5x` wolnego flash na KAŻDYM `flash-1..N` (`labs/catc-stack-svl-validator/`).'
      }
    }
  );

  // 130
  reg(
    'catc-sim-stale-version-post-upgrade',
    {
      title: 'Панелі досі показують `17.9.4a` після переходу на `17.12.4` (або забутий `install commit`)',
      severity: 'P3 - Середній',
      stage1: {
        ticketSummary:
          'Інженер оновив `PL-S01-ACC11` (`10.240.1.21`) з `17.9.4a` на `17.12.4` вручну по CLI вночі, проте сьогодні вранці звіти та Catalyst Center досі показують `17.9.4a`.',
        reportedTopology:
          '`PL-S01-ACC11` (`Catalyst 9300-48P`, `10.240.1.21`) -> `CatC SWIM / Inventory`.',
        initialConstraints:
          'Перевірте, чи `17.12.4` остаточно закомічено перед довірою номерам версій.'
      },
      stage2Probes: {
        'catc130-probe-install-summary': {
          label: 'Виконати `show version`, `show install summary` та перевірити `lastUpdateTime` у Catalyst Center',
          analysis:
            'Критичне відкриття (+2 хв MTTR): не лише CatC ще не оновив інвентар після ручної правки — оператор запустив `install activate` БЕЗ `install commit`! Через 42 хв `auto-abort-timer` несподівано перезавантажить світч назад на `17.9.4a`!'
        },
        'catc130-probe-clear-cdp': {
          label: 'Скинути лічильники CDP (`clear cdp counters`) на комутаторі',
          analysis:
            'Неінформативно (+5 хв MTTR): CDP не керує станом встановлених пакетів чи синхронізацією контролера.'
        }
      },
      stage3Hypotheses: {
        'catc130-hyp-1': {
          label: 'Ручне оновлення зупинилося на `install activate` без `install commit` (тікає `auto-abort-timer`) ПЛЮС контролер не виконував Resync після нічних змін.',
          feedback:
            'Підтверджено: `show install summary` показує статус `U` (`Uncommitted`) із активним таймером відкату.'
        },
        'catc130-hyp-2': {
          label: 'MIB SNMP `sysDescr` зламаний у `17.12.4` глобально.',
          feedback:
            'Спростовано: контролер не оновлювався, а на самому комутаторі навіть не зроблено `install commit`.'
        },
        'catc130-hyp-3': {
          label: 'ROMMON очистив новий `packages.conf`.',
          feedback:
            'Спростовано: `show version` доводить, що `17.12.4` зараз працює в памʼяті.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc130-act-safe': {
            label: 'Перевірити здоровʼя L2/L3/PoE; за повної справності зафіксувати `install commit` (вимкнувши таймер авто-відкату), після чого запустити `Inventory -> Resync` у Catalyst Center (НЕ видаляючи неактивні `.pkg` 7–14 днів!).',
            feedback:
              'Правильна двоетапна дія: спочатку гарантує сталість ОС (`State C`), потім оновлює кеш контролера.'
          },
          'catc130-act-reload': {
            label: 'Негайно перезавантажити світч командою `reload` для оновлення SNMP.',
            feedback:
              'Фатальна помилка: ребут непідтвердженої `U`-системи негайно поверне її назад у `17.9.4a` посеред дня!'
          },
          'catc130-act-edit-db': {
            label: 'Вписати `17.12.4` вручну в NetBox без перевірки `install summary`.',
            feedback:
              'Ігнорує міну уповільненої дії: за 42 хв таймер відкотить комутатор на `17.9.4a`.'
          }
        },
        preconditions: [
          'Підтвердьте справність OSPF/EtherChannel/PoE/802.1X ДО запуску `install commit`.',
          'Зафіксуйте вікно змін, якщо таймер відкату добігає кінця в робочий час.'
        ],
        riskWarning:
          '`install commit` фіксує новий образ постійним — за виявлених регресій дайте `install abort` повернути попередній стан замість коміту зламаної версії.',
        preventionSummary:
          'Проводьте масові оновлення через SWIM або вимагайте `show install summary == C` + примусовий `Resync` у кожному ручному CLI-чеклісті.'
      }
    },
    {
      title: 'Panele nadal pokazują `17.9.4a` po przejściu na `17.12.4` (albo brakujące `install commit`)',
      severity: 'P3 - Średni',
      stage1: {
        ticketSummary:
          'Operator ręcznie zaktualizował `PL-S01-ACC11` (`10.240.1.21`) z `17.9.4a` do `17.12.4` z CLI w nocy, ale raporty i Catalyst Center wciąż wskazują `17.9.4a`.',
        reportedTopology:
          '`PL-S01-ACC11` (`Catalyst 9300-48P`, `10.240.1.21`) -> `CatC SWIM / Inventory`.',
        initialConstraints:
          'Zweryfikuj trwałe zatwierdzenie (`commit`) wersji `17.12.4`, zanim zaufasz raportom.'
      },
      stage2Probes: {
        'catc130-probe-install-summary': {
          label: 'Sprawdź `show version`, `show install summary` oraz `lastUpdateTime` w Catalyst Center',
          analysis:
            'Krytyczne odkrycie (+2 min MTTR): nie tylko CatC nie zsynchronizował się po ręcznej zmianie — operator wykonał `install activate` BEZ `install commit`! Za 42 min `auto-abort-timer` samoczynnie zrestartuje switch do `17.9.4a`!'
        },
        'catc130-probe-clear-cdp': {
          label: 'Wyczyść liczniki CDP (`clear cdp counters`)',
          analysis:
            'Nieprzydatne (+5 min MTTR): CDP nie przechowuje informacji o stanie pakietów instalacji ani synchronizacji kontrolera.'
        }
      },
      stage3Hypotheses: {
        'catc130-hyp-1': {
          label: 'Ręczna aktualizacja zatrzymała się na `install activate` bez `install commit` (tyka `auto-abort-timer`), a Catalyst Center nie wykonał jeszcze ponownego Resync.',
          feedback:
            'Potwierdzone: `show install summary` pokazuje stan `U` (`Uncommitted`) z uruchomionym licznikiem wycofania.'
        },
        'catc130-hyp-2': {
          label: 'SNMP `sysDescr` jest błędny w całym wydaniu `17.12.4`.',
          feedback:
            'Obalone: kontroler nie był zsynchronizowany po nocnej zmianie, a switch sam nie ma zatwierdzonego `commit`.'
        },
        'catc130-hyp-3': {
          label: 'ROMMON skasował plik `packages.conf`.',
          feedback:
            'Obalone: `show version` pokazuje działającą wersję `17.12.04`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc130-act-safe': {
            label: 'Zweryfikuj zdrowie L2/L3/PoE; jeśli ruch jest stabilny, zatwierdź `install commit` (anulując timer abortu), a następnie uruchom `Inventory -> Resync` w Catalyst Center (zachowując nieaktywne `.pkg` przez 7–14 dni!).',
            feedback:
              'Poprawna dwuetapowa akcja: stabilizuje trwały rozruch (`State C`) i aktualizuje bazę kontrolera.'
          },
          'catc130-act-reload': {
            label: 'Zrestartuj przełącznik komendą `reload`, aby wymusić odświeżenie SNMP.',
            feedback:
              'Krytyczny błąd: restart w stanie `U` (`Uncommitted`) natychmiast cofnie system do `17.9.4a` i przerwie ruch!'
          },
          'catc130-act-edit-db': {
            label: 'Wpisz `17.12.4` ręcznie do NetBox bez sprawdzania `install summary`.',
            feedback:
              'Pomija tykający zegar: za 42 min przełącznik sam zawróci na `17.9.4a`.'
          }
        },
        preconditions: [
          'Zweryfikuj sąsiedztwa OSPF, EtherChannel, PoE i 802.1X PRZED wydaniem `install commit`.',
          'Zarejestruj odstępstwo zmiany, jeśli timer zagraża oknu dziennemu.'
        ],
        riskWarning:
          '`install commit` utrwala nowy obraz na stałe — w razie problemów pozwól `install abort` wycofać zmianę zamiast zatwierdzać wadliwe oprogramowanie.',
        preventionSummary:
          'Prowadź aktualizacje przez SWIM lub wymagaj kontroli `show install summary == C` oraz ręcznego `Resync` w procedurach CLI.'
      }
    }
  );

  // 131
  reg(
    'catc-sim-stale-inventory-sync',
    {
      title: 'Застаріла синхронізація інвентарю: зміни на портах не оновлюються 36 годин по кластеру',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Останні 36 годин нові порти на 12 заводах та перейменування хостів не зʼявляються в UI й `/network-device` API, хоча комутатори числяться `Managed`.',
        reportedTopology:
          '`3-Node Catalyst Center Cluster` (`10.255.10.51-53`), ~3 800 комутаторів у EMEA.',
        initialConstraints:
          'Не перезавантажуйте всі 3 вузли кластера одночасно; стабілізуйте колектор безпечно.'
      },
      stage2Probes: {
        'catc131-probe-maglev': {
          label: 'Перевірити стан подів `spf` / `inventory`, SNMP trap-приймачі на світчах та вільне місце на `/data`',
          analysis:
            'Високий сигнал (+4 хв MTTR): под `spf-service-manager` застряг у `CrashLoopBackOff` (`OOMKilled` + 86% диска `/data`), ПЛЮС комутатори шлють SNMP traps на старий виведений IP `10.255.9.50` замість `10.255.10.50`!'
        },
        'catc131-probe-ping-site': {
          label: 'Пінг 12 комутаторів із робочої станції',
          analysis:
            'Низький сигнал (+6 хв MTTR): мережа працює; збій усередині колектора `spf` і тригерів пасток SNMP.'
        }
      },
      stage3Hypotheses: {
        'catc131-hyp-1': {
          label: 'Рестарти пода `spf-service-manager` (`CrashLoopBackOff`) у поєднанні зі старими адресами SNMP-пасток у шаблонах зупинили дельта-синхронізацію на 36 годин.',
          feedback:
            'Підтверджено логами `magctl service status -a` та старою адресою `10.255.9.50` на комутаторах.'
        },
        'catc131-hyp-2': {
          label: 'Catalyst Center синхронізує інвентар лише раз на місяць.',
          feedback:
            'Спростовано: діє регулярний цикл опитування і тригери по SNMP config-change traps.'
        },
        'catc131-hyp-3': {
          label: 'NetBox видалив мітку `lastUpdated`.',
          feedback:
            'Спростовано: NetBox лише споживає дані, які зависли на рівні колектора контролера.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc131-act-safe': {
            label: 'Звільнити безпечні архіви логів/RCA на `/data`, стабілізувати/відновити сервіс колектора за регламентом Maglev, запустити порційний Resync малими хвилями (не 3 800 одразу!) та оновити `snmp-server host 10.255.10.50`.',
            feedback:
              'Правильна операційна реакція: знімає тиск на поди та відновлює миттєву реакцію по trap-тригерах.'
          },
          'catc131-act-sync-all': {
            label: 'Виділити всі 3 800 комутаторів і безперервно тиснути Sync All кожні 2 хвилини.',
            feedback:
              'Погіршує аварію: заливає чергу і поглиблює OOM-падіння подів колектора.'
          },
          'catc131-act-powercycle': {
            label: 'Вимкнути живлення всім трьом серверам кластера одночасно.',
            feedback:
              'Критичний ризик пошкодження розподілених БД PostgreSQL/Cassandra!'
          }
        },
        preconditions: [
          'Перевірте кворум вузлів (`magctl node display`) та час останнього свіжого бекапу перед будь-яким втручанням.',
          'Звірте адресу Enterprise VIP `10.255.10.50` у Network Settings / Templates.'
        ],
        riskWarning:
          'Ніколи не видаляйте файли безпосередньо з каталогів PostgreSQL у `/data`; використовуйте тільки штатні `magctl`/RCA процедури очищення.',
        preventionSummary:
          'Моніторте вік `lastUpdateTime` (`>24h`), тримайте заповнення `/data < 80%` та стандартизуйте актуальну адресу VIP у `snmp-server host`.'
      }
    },
    {
      title: 'Nieaktualna synchronizacja inwentarza: zmiany portów nie pojawiają się przez 36 godzin',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Od 36 godzin nowe porty i zmiany nazw hostów w 12 zakładach nie pojawiają się w GUI ani API `/network-device`, mimo że status urządzeń to `Managed`.',
        reportedTopology:
          '`3-Node Catalyst Center Cluster` (`10.255.10.51-53`) zarządzający ~3 800 przełącznikami.',
        initialConstraints:
          'Nie restartuj jednocześnie wszystkich 3 węzłów klastra; bezpiecznie przywróć przepustowość kolektora.'
      },
      stage2Probes: {
        'catc131-probe-maglev': {
          label: 'Sprawdź stan podów `spf` / `inventory`, adresy SNMP trap na przełącznikach i miejsce na `/data`',
          analysis:
            'Wysoki sygnał (+4 min MTTR): pod `spf-service-manager` wpadł w `CrashLoopBackOff` (`OOMKilled` + 86% partycji `/data`), A DODATKOWO przełączniki ślą pułapki SNMP pod wycofane IP `10.255.9.50`!'
        },
        'catc131-probe-ping-site': {
          label: 'Sprawdź ping z komputera biurowego do 12 zakładów',
          analysis:
            'Niski sygnał (+6 min MTTR): przełączniki odpowiadają w sieci; awaria dotyczy kolektora `spf` i pułapek SNMP.'
        }
      },
      stage3Hypotheses: {
        'catc131-hyp-1': {
          label: 'Pętla restartów `spf-service-manager` wraz z błędnym adresem docelowym pułapek SNMP wstrzymała synchronizację przyrostową przez 36 godzin.',
          feedback:
            'Potwierdzone przez `magctl service status -a` oraz konfigurację `10.255.9.50` na urządzeniach.'
        },
        'catc131-hyp-2': {
          label: 'Catalyst Center odświeża inwentarz tylko raz w miesiącu.',
          feedback:
            'Obalone: działają okresowe cykle zbierania oraz wyzwalacze oparte na pułapkach SNMP zmiany konfiguracji.'
        },
        'catc131-hyp-3': {
          label: 'NetBox skasował pole `lastUpdated`.',
          feedback:
            'Obalone: NetBox jedynie odczytuje bufor zatrzymany w kolektorze kontrolera.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc131-act-safe': {
            label: 'Oczyść bezpieczne archiwa RCA/logów na `/data`, przywróć kondycję podu kolektora procedurą Maglev, uruchamiaj Resync małymi paczkami zamiast 3 800 naraz i wdróż poprawiony `snmp-server host 10.255.10.50`.',
            feedback:
              'Poprawna reakcja operacyjna: odciąża kolektor i przywraca wyzwalanie zmian w czasie rzeczywistym.'
          },
          'catc131-act-sync-all': {
            label: 'Zaznacz wszystkie 3 800 przełączników i klikaj Sync All co 2 minuty.',
            feedback:
              'Pogłębia awarię: zalewa kolejki kolejnymi zadaniami i wzmaga błędy OOM.'
          },
          'catc131-act-powercycle': {
            label: 'Odłącz zasilanie wszystkim 3 serwerom klastra równocześnie.',
            feedback:
              'Skrajne ryzyko uszkodzenia klastrów baz PostgreSQL i Cassandra!'
          }
        },
        preconditions: [
          'Sprawdź stan klastra (`magctl node display`) oraz aktualność kopii zapasowej przed pracami na Maglev.',
          'Potwierdź Enterprise VIP `10.255.10.50` w ustawieniach SNMP.'
        ],
        riskWarning:
          'Nigdy nie usuwaj ręcznie plików bazowych PostgreSQL wewnątrz `/data`; stosuj wyłącznie zatwierdzone narzędzia `magctl`.',
        preventionSummary:
          'Alertuj przy braku świeżego `lastUpdateTime` (`>24h`), utrzymuj zajętość `/data < 80%` oraz szablonowo pilnuj poprawnego `snmp-server host`.'
      }
    }
  );

  // 132
  reg(
    'catc-sim-api-pagination-omit',
    {
      title: 'Python-скрипт тихо втрачає 3 500 комутаторів через пастку `offset=0` і ліміт 500',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після зростання мережі до 4 000 пристроїв старий скрипт аудиту CMDB раптом бачить лише `500` комутаторів і готує списання 3 500 активів у фінансовому обліку!',
        reportedTopology:
          '`Python Audit Pipeline` -> `GET /dna/intent/api/v1/network-device` (`4 000` пристроїв у Catalyst Center).',
        initialConstraints:
          'Забезпечте 100% повноту вибірки й заблокуйте мутації NetBox/CMDB до збігу зі значенням `/count`.'
      },
      stage2Probes: {
        'catc132-probe-loop': {
          label: 'Перевірити параметри запитів і звірити `GET /dna/intent/api/v1/network-device/count` + `#/academy/catalyst-center` API Playground',
          analysis:
            'Високий сигнал (+2 хв MTTR): скрипт робив один запит без пагінації (мовчки обмежений 500 обʼєктами!), не знав про 1-індексований `offset=1` і не звіряв `len == /count` (`500 != 4000`).'
        },
        'catc132-probe-rbac': {
          label: 'Підвищити сервісний обліковий запис із `Observer-Role` до `SUPER-ADMIN-ROLE`',
          analysis:
            'Марна й ризикована дія (+7 хв MTTR): стеля у 500 записів — контракт API пагінації, а не обмеження прав доступу.'
        }
      },
      stage3Hypotheses: {
        'catc132-hyp-1': {
          label: 'Ендпоінт `/network-device` обмежує сторінки до `500` елементів і використовує **1-базований** `offset=1`; відсутність циклу та перевірки `/count` тихо відкинула 3 500 комутаторів.',
          feedback:
            'Підтверджено: `/count` повертає `4000`, тоді як непагінований виклик зупинився на `500`.'
        },
        'catc132-hyp-2': {
          label: 'Шлюз Kong обриває JSON після 500-го рядка.',
          feedback:
            'Спростовано: HTTP 200 повернув валідний масив рівно з 500 елементів згідно з лімітом сторінки.'
        },
        'catc132-hyp-3': {
          label: 'Решта 3 500 комутаторів `Unreachable` і приховані з `/network-device`.',
          feedback:
            'Спростовано: `/network-device/count` чітко показує `4000`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc132-act-safe': {
            label: 'Спочатку запитувати `/network-device/count`, ітерувати 1-базований `offset=1, 501...` (`limit=500`), дедуплікувати за UUID `id` і зупиняти запис у NetBox, якщо `len(collected) !== expected_count`.',
            feedback:
              'Правильна захисна інженерія: гарантує повноту вибірки й захищає CMDB жорсткою зупинкою за розбіжності.'
          },
          'catc132-act-limit-5000': {
            label: 'Прописати `limit=5000` без циклу.',
            feedback:
              'Провал валідації API: контролер обмежує `limit <= 500`.'
          },
          'catc132-act-offset-0': {
            label: 'Ітерувати `offset=0, 500, 1000` без дедуплікації UUID і без звірки з `/count`.',
            feedback:
              'Породжує зміщення на одиницю (`0` vs 1-базований `1`) і не ловить пропущених пристроїв при зміні списку під час опитування.'
          }
        },
        preconditions: [
          'Тримайте NetBox у `--dry-run`, доки `labs/catc-pagination-validator/` не доведе точну вибірку всіх 4 000 записів.',
          'Підтримайте менший `limit=200` як опцію для повільних WAN/JSON відповідей.'
        ],
        riskWarning:
          'НІКОЛИ не дозволяйте скриптам архівувати чи видаляти активи CMDB без обовʼязкової рівності `dedup_count == /network-device/count`!',
        preventionSummary:
          'Стандартизуйте цикл `offset=1, limit<=500`, дедуплікацію UUID та звірку `/count` у спільному клієнтському модулі + юніт-тестах.'
      }
    },
    {
      title: 'Skrypt Pythona po cichu gubi 3 500 przełączników przez pułapkę `offset=0` i limit 500',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po rozbudowie floty do 4 000 urządzeń stary skrypt audytu CMDB widzi nagle tylko `500` przełączników i planuje wycofanie 3 500 aktywów w ewidencji finansowej!',
        reportedTopology:
          '`Python Audit Pipeline` -> `GET /dna/intent/api/v1/network-device` (`4 000` urządzeń w Catalyst Center).',
        initialConstraints:
          'Przywróć 100% kompletności bez wykonywania zmian w NetBox przed uzgodnieniem z licznikiem `/count`.'
      },
      stage2Probes: {
        'catc132-probe-loop': {
          label: 'Sprawdź parametry zapytań oraz porównaj `GET /network-device/count` i `#/academy/catalyst-center` API Playground',
          analysis:
            'Wysoki sygnał (+2 min MTTR): skrypt wykonywał pojedyncze żądanie bez stronicowania (ucięte na 500 rekordach), ignorował indeksowanie od 1 (`offset=1`) i nie sprawdzał `/count` (`500 != 4000`).'
        },
        'catc132-probe-rbac': {
          label: 'Podnieś konto API z `Observer-Role` na `SUPER-ADMIN-ROLE`',
          analysis:
            'Bezskuteczne i niebezpieczne (+7 min MTTR): limit 500 wynika ze specyfikacji stronicowania REST, a nie uprawnień RBAC.'
        }
      },
      stage3Hypotheses: {
        'catc132-hyp-1': {
          label: 'Endpoint `/network-device` ogranicza stronę do `500` obiektów i stosuje indeksowanie **od 1 (`offset=1`)**; brak pętli i kontroli `/count` uciął 3 500 przełączników.',
          feedback:
            'Potwierdzone: `/count` zwraca `4000`, podczas gdy pojedyncze wywołanie zatrzymało się na `500`.'
        },
        'catc132-hyp-2': {
          label: 'Kong API Gateway ucina odpowiedź JSON po 500 liniach.',
          feedback:
            'Obalone: HTTP 200 zwrócił poprawny JSON z dokładnie 500 obiektami.'
        },
        'catc132-hyp-3': {
          label: '3 500 przełączników jest `Unreachable` i ukrytych przed API.',
          feedback:
            'Obalone: `/network-device/count` zlicza wszystkie `4000` rekordów.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc132-act-safe': {
            label: 'Pobierz najpierw `/network-device/count`, iteruj od 1 (`offset=1, 501...`, `limit=500`), deduplikuj po UUID `id` oraz przerwij zapis do NetBox przy niezgodności `len(collected) !== expected_count`.',
            feedback:
              'Poprawny wzorzec produkcyjny: usuwa ciche obcięcie danych i zabezpiecza NetBox twardą walidacją kompletności.'
          },
          'catc132-act-limit-5000': {
            label: 'Wpisz `limit=5000` w jednym żądaniu bez pętli.',
            feedback:
              'Odrzucone przez API: maksymalny dozwolony `limit` to `500`.'
          },
          'catc132-act-offset-0': {
            label: 'Użyj `offset=0, 500, 1000` bez deduplikacji UUID ani kontroli `/count`.',
            feedback:
              'Powoduje błędy brzegowe (`offset=0` vs indeksowanie od `1`) i nie wyłapuje braków przy zmianach w trakcie zbiórki.'
          }
        },
        preconditions: [
          'Pozostaw NetBox w trybie `--dry-run`, dopóki testy `labs/catc-pagination-validator/` nie zaliczą 4 000 rekordów.',
          'Zapewnij konfigurowalny mniejszy `limit=200` przy wolniejszych odpowiedziach.'
        ],
        riskWarning:
          'NIGDY nie pozwalaj skryptom kasować ani wycofywać zasobów CMDB bez spełnionej równości `dedup_count == /network-device/count`!',
        preventionSummary:
          'Wymuś wspólny helper klienta realizujący `offset=1, limit<=500`, deduplikację UUID oraz asercję `/count` w testach CI.'
      }
    }
  );

  // 133
  reg(
    'catc-sim-api-token-expiry',
    {
      title: 'Протермінування `X-Auth-Token` посеред прогону (`HTTP 401`) на повільному аудиті 50 сайтів',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Нічний збір Command Runner по 2 000 світчах ідеально працює 60 хвилин, після чого на комутаторі #1 120 обривається з `HTTP 401 Unauthorized`, лишаючи половину парку без аудиту.',
        reportedTopology:
          '`CI Runner` -> `POST /dna/system/api/v1/auth/token` (отримано раз о `00:00`) -> `2 000` асинхронних задач Command Runner.',
        initialConstraints:
          'Не вимикайте строк життя токена на контролері та не обходьте TLS (`verify=False`); опрацюйте `3600s` TTL у клієнті.'
      },
      stage2Probes: {
        'catc133-probe-logs': {
          label: 'Звірити часову різницю між логіном `/auth/token` і першим `HTTP 401` + логіку оновлення токена',
          analysis:
            'Високий сигнал (+2 хв MTTR): токен Catalyst Center суворо живе 1 годину (`3600s`) — клієнт отримав його один раз при старті без оновлення на 50-й хвилині!'
        },
        'catc133-probe-password': {
          label: 'Скинути пароль сервісного користувача в RBAC Catalyst Center',
          analysis:
            'Низький сигнал (+6 хв MTTR): пароль вірний (перші 60 хв автентифікація працювала); минув час життя JWT.'
        }
      },
      stage3Hypotheses: {
        'catc133-hyp-1': {
          label: 'Клієнт брав `X-Auth-Token` лише на старті без контролю віку `3600s` TTL і без обмеженого 1x повтору після `401` — падаючи рівно на 60-й хвилині.',
          feedback:
            'Підтверджено: інтервал `60m02s` точно відповідає строку життя JWT у Catalyst Center.'
        },
        'catc133-hyp-2': {
          label: 'Catalyst Center блокує токени `Observer` рівно після 1 000 викликів.',
          feedback:
            'Спростовано: обмеження часове (`3600s`), а не лічильник запитів.'
        },
        'catc133-hyp-3': {
          label: 'Сертифікат Enterprise CA прострочився саме о 01:00:04.',
          feedback:
            'Спростовано: TLS пройшов і Kong повернув помилку рівня застосунку `HTTP 401 Invalid/Expired JWT`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc133-act-safe': {
            label: 'Відстежувати монотонний час отримання токена в `ensure_token()` для проактивного оновлення кожні `<=50 хв` (`3000s`), плюс додати обмежену одну повторну спробу (`retries <= 1`) на випадок `HTTP 401`.',
            feedback:
              'Надійний продакшн-патерн: безшовно тримає багатогодинні задачі та не створює блокування акаунта в AD/ISE.'
          },
          'catc133-act-reauth-each': {
            label: 'Викликати `POST /auth/token` перед КОЖНИМ комутатором (2 000 логінів у циклі).',
            feedback:
              'Навантажує автентифікацію RBAC/ISE та провокує `HTTP 429` на `/auth/token`!'
          },
          'catc133-act-verify-false': {
            label: 'Перемкнути HTTP-клієнт на `verify=False` і мовчки ігнорувати винятки 401.',
            feedback:
              'Порушення TLS безпеки й тиха втрата перевірки решти 880 комутаторів!'
          }
        },
        preconditions: [
          'Використовуйте `time.monotonic()` для незалежності від стрибків NTP.',
          'Обмежуйте реактивне оновлення при `401` рівно до `1` спроби на запит.'
        ],
        riskWarning:
          'Нескінченні повтори при `401` у разі невірного пароля миттєво заблокують сервісний обліковий запис в AD/ISE!',
        preventionSummary:
          'Інкапсулюйте логіку токенів в одному менеджері з проактивним оновленням раз на `50 хв`, перевіркою CA TLS і лімітом `1x` на 401.'
      }
    },
    {
      title: 'Wygaśnięcie `X-Auth-Token` w połowie zadania (`HTTP 401`) podczas wolnego audytu 50 lokalizacji',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nocne zbieranie przez Command Runner dla 2 000 przełączników działa bezbłędnie przez 60 minut, po czym przy przełączniku #1 120 przerywa się z `HTTP 401 Unauthorized`.',
        reportedTopology:
          '`CI Runner` -> `POST /dna/system/api/v1/auth/token` (pobrany raz o `00:00`) -> `2 000` asynchronicznych zadań Command Runner.',
        initialConstraints:
          'Nie wydłużaj sztucznie czasu życia tokena na kontrolerze ani nie wyłączaj TLS (`verify=False`); obsłuż TTL `3600s` w kodzie klienta.'
      },
      stage2Probes: {
        'catc133-probe-logs': {
          label: 'Sprawdź odstęp czasu między `/auth/token` a pierwszym `HTTP 401` oraz mechanikę odświeżania',
          analysis:
            'Wysoki sygnał (+2 min MTTR): token JWT w Catalyst Center wygasa ściśle po `3600s` — klient pobierał go tylko raz na starcie bez odnowienia po 50 minutach!'
        },
        'catc133-probe-password': {
          label: 'Zresetuj hasło konta serwisowego w RBAC Catalyst Center',
          analysis:
            'Niski sygnał (+6 min MTTR): dane logowania były poprawne przez pierwszą godzinę; wygasł sam token JWT.'
        }
      },
      stage3Hypotheses: {
        'catc133-hyp-1': {
          label: 'Klient pobierał `X-Auth-Token` tylko na początku skryptu bez kontroli limitu `3600s` ani pojedynczej próby odświeżenia po `401` — przerywając dokładnie po 60 minutach.',
          feedback:
            'Potwierdzone: dokładnie `60m02s` pracy przed `HTTP 401` pokrywa się 1:1 z czasem życia JWT.'
        },
        'catc133-hyp-2': {
          label: 'Catalyst Center blokuje tokeny `Observer` po 1 000 wywołań.',
          feedback:
            'Obalone: limit ma charakter czasowy (`3600s`), a nie ilościowy.'
        },
        'catc133-hyp-3': {
          label: 'Certyfikat Enterprise CA wygasł dokładnie o 01:00:04.',
          feedback:
            'Obalone: uścisk dłoni TLS przeszedł i Kong zwrócił błąd aplikacji `HTTP 401 Invalid/Expired JWT`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc133-act-safe': {
            label: 'Śledź czas pobrania tokena zegarem monotonicznym w `ensure_token()` i odnawiaj zapobiegawczo po `<=50 min` (`3000s`), dodając maksymalnie jedną reaktywną próbę odnowienia (`retries <= 1`) przy nieoczekiwanym `HTTP 401`.',
            feedback:
              'Poprawny wzorzec produkcyjny: utrzymuje wielogodzinne przebiegi i chroni AD/ISE przed blokadą konta.'
          },
          'catc133-act-reauth-each': {
            label: 'Wywołuj `POST /auth/token` przed KAŻDYM przełącznikiem (`2 000` logowań w pętli).',
            feedback:
              'Przeciąża uwierzytelnianie RBAC/ISE oraz wyzwala limity `429` na `/auth/token`.'
          },
          'catc133-act-verify-false': {
            label: 'Przełącz klienta na `verify=False` i ucisz wyjątki 401.',
            feedback:
              'Luka bezpieczeństwa TLS oraz cicha utrata audytu dla pozostałych 880 przełączników!'
          }
        },
        preconditions: [
          'Stosuj `time.monotonic()`, aby uniknąć błędów przy korektach czasu NTP.',
          'Ogranicz ponowne uwierzytelnienie po `401` ściśle do `1` próby na żądanie.'
        ],
        riskWarning:
          'Nieskończone ponawianie logowania po `401` przy błędnym haśle natychmiast zablokuje konto w AD/ISE!',
        preventionSummary:
          'Scentralizuj obsługę tokenów w jednym kliencie zapewniającym 50-minutowe odświeżanie, walidację Corp CA TLS i limit `1x` po `401`.'
      }
    }
  );

  // 134
  reg(
    'catc-sim-api-rate-limit-429',
    {
      title: '32 паралельні потоки спричиняють шторм `HTTP 429` у Kong та уповільнення UI',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Команда переписала збирач на `ThreadPoolExecutor(max_workers=32)` для опитування конфігів 2 000 світчів. За 8 секунд Catalyst Center сипле сотнями `HTTP 429 Too Many Requests`, а GUI гальмує.',
        reportedTopology:
          '`Automation Server` (`32` потоки) -> `Kong API Gateway (443)` на кластері Catalyst Center.',
        initialConstraints:
          'Вкладіться у квоти API без підсилення навантаження штормом беззатримочних повторів.'
      },
      stage2Probes: {
        'catc134-probe-headers': {
          label: 'Перевірити заголовки відповідей `HTTP 429` (`Retry-After`) та логіку повторів у коді',
          analysis:
            'Високий сигнал (+2 хв MTTR): 32 потоки били по точкових URL без групування й крутили `while True` без пауз при `429` -> самоіндукований DDoS!'
        },
        'catc134-probe-switches': {
          label: 'Перевірити CPU на комутаторах Catalyst 9300',
          analysis:
            'Низький сигнал (+5 хв MTTR): `/network-device/{id}/config` віддається з БД контролера — дросель спрацював саме на Kong API Gateway (`429`).'
        }
      },
      stage3Hypotheses: {
        'catc134-hyp-1': {
          label: '32 неконтрольовані потоки разом із миттєвими повторами без jitter перевищили ліміти шлюзу Kong (`HTTP 429`), запустивши шторм ретраїв.',
          feedback:
            'Підтверджено: `HTTP 429` із `Retry-After: 12` і беззатримочний цикл `while` прямо пояснюють перевантаження.'
        },
        'catc134-hyp-2': {
          label: 'Закінчилася ліцензія Cisco, що врізала API.',
          feedback:
            'Спростовано: ліцензування не повертає `HTTP 429 Too Many Requests` із `Retry-After`.'
        },
        'catc134-hyp-3': {
          label: 'Закінчився DNS TTL для всіх 32 потоків одночасно.',
          feedback:
            'Спростовано: TLS пройшов і Kong відповів прикладним кодом `429`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc134-act-safe': {
            label: 'Замінити N+1 поодинокі GET на пакетний пагінований збір (`/network-device?limit=500`), обмежити потоки (`workers <= 4`), поважати `Retry-After` + експоненційну затримку з jitter та стелю повторів (`<= 5`).',
            feedback:
              'Стійка архітектура клієнта: скорочує число HTTP-викликів у ~10 разів і розводить потоки в часі при перевантаженні.'
          },
          'catc134-act-fixed-sleep': {
            label: 'Залишити `32` потоки з однаковим фіксованим `sleep(5)` без jitter.',
            feedback:
              'Породжує "thundering herd": усі 32 потоки прокидаються в одну секунду T+5 і знову бʼють `429` разом!'
          },
          'catc134-act-disable-kong': {
            label: 'Вимкнути rate limiting усередині контейнерів Maglev Kong на продакшені.',
            feedback:
              'Небезпечно й не підтримується TAC: позбавляє UI/Assurance захисту від перевантажень.'
          }
        },
        preconditions: [
          'Перегляньте доступні масові Intent API замість циклів по одному пристрою.',
          'Перевірте математику backoff проти замокованих `HTTP 429` + `Retry-After` офлайн.'
        ],
        riskWarning:
          'Ніколи не розгортайте нескінченні ретраї (`while True`) проти корпоративного контролера.',
        preventionSummary:
          'Надавайте перевагу масовим пагінованим API, обмежуйте конкурентність `<= 4` потоків і впроваджуйте `Retry-After` + jitter у тестах CI.'
      }
    },
    {
      title: '32 równoległe wątki wywołują burzę `HTTP 429` w Kong i spowolnienie GUI',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Zespół przepisał kolektor na `ThreadPoolExecutor(max_workers=32)` odpytujący konfiguracje 2 000 przełączników. Po 8 sekundach Catalyst Center sypie setkami błędów `HTTP 429 Too Many Requests`, a interfejs WWW zwalnia.',
        reportedTopology:
          '`Automation Server` (`32` wątki) -> `Kong API Gateway (443)` na klastrze Catalyst Center.',
        initialConstraints:
          'Ukończ zbiórkę grzecznie w ramach limitów API bez wzmacniania obciążenia pętlą natychmiastowych ponowień.'
      },
      stage2Probes: {
        'catc134-probe-headers': {
          label: 'Sprawdź surowe nagłówki odpowiedzi `HTTP 429` (`Retry-After`) oraz logikę ponowień w kodzie',
          analysis:
            'Wysoki sygnał (+2 min MTTR): 32 wątki zalewały API zapytaniami per przełącznik bez kolejkowania i kręciły `while True` bez czekania po `429`!'
        },
        'catc134-probe-switches': {
          label: 'Sprawdź obciążenie CPU na przełącznikach Catalyst 9300',
          analysis:
            'Niski sygnał (+5 min MTTR): `/network-device/{id}/config` pochodzi z bazy kontrolera — ogranicznik `429` zadziałał w bramce Kong.'
        }
      },
      stage3Hypotheses: {
        'catc134-hyp-1': {
          label: '32 nieograniczone wątki wraz z natychmiastowym ponawianiem bez jittera przekroczyły limity Kong API (`HTTP 429`), tworząc burzę żądań.',
          feedback:
            'Potwierdzone: `HTTP 429` z `Retry-After: 12` oraz brak opóźnienia w pętli tłumaczą przeciążenie.'
        },
        'catc134-hyp-2': {
          label: 'Wygasła licencja Cisco, ograniczając API.',
          feedback:
            'Obalone: licencje nie zwracają kodu `HTTP 429 Too Many Requests` z `Retry-After`.'
        },
        'catc134-hyp-3': {
          label: 'Wygasł wpis DNS TTL jednocześnie we wszystkich 32 wątkach.',
          feedback:
            'Obalone: sesje TLS działały, a Kong odpowiadał kodem `429`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc134-act-safe': {
            label: 'Zastąp pętlę N+1 zbiorczym stronicowanym API (`/network-device?limit=500`), ogranicz wątki (`workers <= 4`), przestrzegaj `Retry-After` z wykładniczym opóźnieniem z jitterem i limitem prób (`<= 5`).',
            feedback:
              'Poprawny odporny wzorzec: zmniejsza liczbę wywołań HTTP ~10x i desynchronizuje ponowienia.'
          },
          'catc134-act-fixed-sleep': {
            label: 'Zachowaj `32` wątki i każ wszystkim spać dokładnie `sleep(5)` bez jittera.',
            feedback:
              'Wywołuje efekt „thundering herd”: wszystkie 32 wątki budzą się w jednej chwili i znów wywołują `429`!'
          },
          'catc134-act-disable-kong': {
            label: 'Wyłącz ręcznie limity w kontenerach Maglev Kong na produkcji.',
            feedback:
              'Niebezpieczne i niewspierane przez TAC — pozbawia GUI/Assurance ochrony przed przeciążeniem.'
          }
        },
        preconditions: [
          'Sprawdź dokumentację zbiorczych zapytań Intent API zamiast wywołań per urządzenie.',
          'Przetestuj logikę backoff offline przeciwko zamockowanym błędom `HTTP 429`.'
        ],
        riskWarning:
          'Nigdy nie wdrażaj nieograniczonych ponowień (`while True`) przeciwko wspólnemu kontrolerowi produkcyjnemu.',
        preventionSummary:
          'Stosuj zbiorcze stronicowane API, ograniczaj współbieżność do `<= 4` wątków i testuj `Retry-After` + jitter w CI.'
      }
    }
  );

  // 135
  reg(
    'catc-sim-api-schema-null-drift',
    {
      title: 'Падіння колектора через `null`-поля (`AttributeError`) та зміну схеми `v1 -> v2`',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після додавання 14 незібраних RMA-світчів та оновлення Catalyst Center до `2.3.7.x / 3.x` щоденний скрипт падає на записі #380 із `AttributeError: \'NoneType\' object has no attribute \'split\'`.',
        reportedTopology:
          '`Python Script` -> `GET /dna/intent/api/v1/network-device` (`4 000` пристроїв включно з `Uncollected`).',
        initialConstraints:
          'Обробляйте суміш здорових та неповних записів безпечно без падінь і без маскування порожньої прошивки під норму.'
      },
      stage2Probes: {
        'catc135-probe-payload': {
          label: 'Переглянути сирий JSON запису #380 і доступ у Python (`d["serialNumber"].split`)',
          analysis:
            'Високий сигнал (+2 хв MTTR): незібраний пристрій повернув `null` у `serialNumber` і `softwareVersion`, а код викликав незахищений `.split()`.'
        },
        'catc135-probe-tls': {
          label: 'Перевірити версію пакету `certifi` у Python',
          analysis:
            'Низький сигнал (+5 хв MTTR): TLS спрацював штатно; крах стався в парсингу JSON `null`.'
        }
      },
      stage3Hypotheses: {
        'catc135-hyp-1': {
          label: 'Незібрані чи частково підключені комутатори повертають JSON `null` (`None`) або змінені ключі між версіями API, руйнуючи крихкий код без `.get()` і валідатора контракту.',
          feedback:
            'Підтверджено: у записі #380 міститься `serialNumber: null`, на якому падає `d["serialNumber"].split(",")`.'
        },
        'catc135-hyp-2': {
          label: 'Функція `json.loads()` зламала лапки у відповіді REST v1.',
          feedback:
            'Спростовано: `null` у JSON законно стає `None` у Python — бракувало перевірок на `None`.'
        },
        'catc135-hyp-3': {
          label: 'Комутатори стерли серійники у flash через перепад PoE.',
          feedback:
            'Спростовано: контролер ще не завершив інвентаризацію (`Could Not Synchronize`).'
        }
      },
      stage4Remediation: {
        actions: {
          'catc135-act-safe': {
            label: 'Замінити пряме звернення (`d["field"]`) на безпечний `.get()` + перевірку типів, запровадити валідатор контракту (`collectionStatus` + обовʼязкові поля), виводити `null`-пристрої в явний звіт `Quarantined` і зафіксувати це юніт-тестами.',
            feedback:
              'Надійне виправлення: усуває падіння і зберігає прозорість проблемних пристроїв.'
          },
          'catc135-act-try-pass': {
            label: 'Огорнути цикл у `try: ... except Exception: pass` для мовчазного ігнорування збоїв.',
            feedback:
              'Небезпечний антипатерн: приховує неповні пристрої та маскує ламаючі зміни схеми між версіями API!'
          },
          'catc135-act-default-ok': {
            label: 'Підставляти Golden-версію `"17.12.4"` замість `null` у Python.',
            feedback:
              'Фальсифікує звітність комплаєнсу!'
          }
        },
        preconditions: [
          'Звірте контракти API (`v1` vs `v2`) за Release Notes перед оновленням Catalyst Center.',
          'Додайте фікстури з `null` і відсутніми ключами в офлайн-тести (`unittest`).'
        ],
        riskWarning:
          'Ніколи не заглушайте винятки схеми конструкцією `except: pass` — класифікуйте неповні записи явно або падайте з помилкою за зламу контракту!',
        preventionSummary:
          'Використовуйте null-безпечні нормалізатори DTO, звіряйте зміни схем у Release Notes і тестуйте `null`-пейлоади в CI.'
      }
    },
    {
      title: 'Awaria kolektora przez pola `null` (`AttributeError`) oraz dryft schematu `v1 -> v2`',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po dodaniu 14 niezinwentaryzowanych jednostek RMA i aktualizacji Catalyst Center skrypt zgodności przerywa pracę przy rekordzie #380 z `AttributeError: \'NoneType\' object has no attribute \'split\'`.',
        reportedTopology:
          '`Python Script` -> `GET /dna/intent/api/v1/network-device` (`4 000` rekordów wraz z `Uncollected`).',
        initialConstraints:
          'Przetwarzaj bezpiecznie mieszane dane kompletne i niekompletne bez wywalania skryptu ani fałszowania wersji `null`.'
      },
      stage2Probes: {
        'catc135-probe-payload': {
          label: 'Sprawdź surowy JSON rekordu #380 oraz kod dostępu Pythona (`d["serialNumber"].split`)',
          analysis:
            'Wysoki sygnał (+2 min MTTR): niekompletny rekord zawiera `null` w polach `serialNumber` i `softwareVersion`, co wyłożyło niechronione `.split()`.'
        },
        'catc135-probe-tls': {
          label: 'Sprawdź wersję pakietu `certifi` w Pythonie',
          analysis:
            'Niski sygnał (+5 min MTTR): TLS zadziałał poprawnie; błąd leży w parsowaniu wartości `null` z JSON.'
        }
      },
      stage3Hypotheses: {
        'catc135-hyp-1': {
          label: 'Nieskompletowane urządzenia zwracają JSON `null` (`None`) lub zmienione klucze między wersjami, wykładając kod bez `.get()` i walidacji schematu.',
          feedback:
            'Potwierdzone: rekord #380 posiada `serialNumber: null`, rozbijający `d["serialNumber"].split(",")`.'
        },
        'catc135-hyp-2': {
          label: 'Parser `json.loads()` uszkodził cudzysłowy z REST v1.',
          feedback:
            'Obalone: `null` w JSON poprawnie dekoduje się do `None` w Pythonie — brakowało ochrony typów.'
        },
        'catc135-hyp-3': {
          label: 'Przełączniki utraciły numery seryjne w flash po skoku PoE.',
          feedback:
            'Obalone: `collectionStatus = Could Not Synchronize` oznacza po prostu brak ukończonego pobrania z urządzenia.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc135-act-safe': {
            label: 'Zastąp bezpośrednie `d["field"]` bezpiecznym `.get()` + walidacją typów, sprawdzaj kontrakt (`collectionStatus` + wymagane klucze), wydziel rekordy `null` do kwarantanny `Quarantined` i pokryj przypadek testem.',
            feedback:
              'Poprawna odporna poprawka: usuwa awarię parsera i zachowuje pełną widoczność usterek zbierania.'
          },
          'catc135-act-try-pass': {
            label: 'Owiń pętlę w `try: ... except Exception: pass`, by po cichu omijać błędy.',
            feedback:
              'Groźny antywzorzec: ukrywa popsute urządzenia i maskuje zmiany schematu między wersjami!'
          },
          'catc135-act-default-ok': {
            label: 'Zastępuj `null` wpisem `"17.12.4"` wewnątrz Pythona.',
            feedback:
              'Fałszuje dowody audytowe niezebranego sprzętu!'
          }
        },
        preconditions: [
          'Zweryfikuj zmiany schematów (`v1` vs `v2`) w Release Notes przed aktualizacją kontrolera.',
          'Utrzymuj testowe payloady z `null` i brakującymi polami w zestawie regresyjnym `unittest`.'
        ],
        riskWarning:
          'Nigdy nie połykaj wyjątków schematu przez `except: pass` — oznaczaj rekordy niekompletne lub przerywaj pracę przy niezgodnym kontrakcie!',
        preventionSummary:
          'Buduj odporne na `null` normalizatory DTO, kontroluj kontrakty wersji API i testuj `null` w CI.'
      }
    }
  );

  // 136
  reg(
    'catc-sim-assurance-green-outage',
    {
      title: 'Assurance світиться зеленим `10/10` під час повної недоступності ERP для 300 користувачів',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Оператори Plant B (`PL-S02`) не можуть відкрити SAP/ERP по HTTPS (`TCP/443`). NOC двічі закривав ескалації, бо в Catalyst Center Assurance `Site Health: 10/10`, `Wired Switches: 10/10`.',
        reportedTopology:
          '`Plant B Floor PCs` -> `C9300 Access` -> `C9500 Core` -> `Third-Party NGFW` -> `DC ERP VIP (10.250.80.10:443)`.',
        initialConstraints:
          'Локалізуйте справжню точку скидання за 5 хв, памʼятаючи, що Assurance не бачить зовнішні фаєрволи, DNS чи балансувальники.'
      },
      stage2Probes: {
        'catc136-probe-pathtrace': {
          label: 'Запустити Catalyst Center `Path Trace` (з ACL) + синтетичну перевірку `curl`/DNS/`nc` від Plant B до ERP',
          analysis:
            'Високий сигнал (+3 хв MTTR): Path Trace пройшов світчі чисто й зупинився на некерованому зовнішньому NGFW, де нічний коміт політики закрив `TCP/443` — а здоровʼя світчів лишилось `10/10`!'
        },
        'catc136-probe-reboot-wlc': {
          label: 'Примусово перемкнути резервування контролера C9800 WLC',
          analysis:
            'Безглуздо й шкідливо (+10 хв MTTR): не працює і в дротових користувачів — проблема далеко за межами Wi-Fi.'
        }
      },
      stage3Hypotheses: {
        'catc136-hyp-1': {
          label: 'Оцінки Assurance відображають стан керованої кампусної інфраструктури, а не політики сторонніх NGFW чи серверів — зовнішній NGFW дропав `TCP/443`, поки комутатори лишалися `10/10`.',
          feedback:
            'Підтверджено: `Path Trace` обірвався на межі NGFW, а логи фаєрвола підтвердили явний Deny.'
        },
        'catc136-hyp-2': {
          label: 'БД PostgreSQL у Catalyst Center зависла і перестала оновлювати бали.',
          feedback:
            'Спростовано: комутатори дійсно на 100% здорові на рівні L1/L2, тоді як трафік ріжеться на наступному периметровому хопі.'
        },
        'catc136-hyp-3': {
          label: 'Втрата ERP викликана зсувом модуляції Wi-Fi 6E MCS.',
          feedback:
            'Спростовано: дротові ПК зазнають ідентичної недоступності ERP.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc136-act-safe': {
            label: 'Надати команді безпеки трасу Path Trace + пробу TCP/443, узгоджено виправити/відкотити нічне правило NGFW (`permit Plant B -> ERP 443`) і підтвердити відновлення HTTPS-рукостискання та завантаження застосунку.',
            feedback:
              'Правильна крос-доменна локалізація: долає пастку "зеленого екрану 10/10" фактами по шляху пакетів.'
          },
          'catc136-act-close-ticket': {
            label: 'Закрити P1-тікет із коментарем "Switch Health 10/10 — мережа працює".',
            feedback:
              'Груба операційна помилка: ігнорування зовнішніх NGFW та L4-L7 шарів за межами Assurance.'
          },
          'catc136-act-reload-core': {
            label: 'Перезавантажити `C9500-Core` посеред зміни для скидання CEF.',
            feedback:
              'Спричиняє аварію всього сайту попри доведену передачу трафіку до NGFW.'
          }
        },
        preconditions: [
          'Звірте номер зміни фаєрвола (`CHG-`) і перевірте TCP/443 із тестового порту Plant B.',
          'Задокументуйте в інструкціях NOC межі видимості Path Trace на некерованих NGFW.'
        ],
        riskWarning:
          'Ніколи не використовуйте `10/10` в Assurance як підставу закрити інцидент без перевірки DNS, NGFW і наскрізної доступності сервісу!',
        preventionSummary:
          'Навчіть NOC, що Assurance відображає **здоровʼя керованих пристроїв**; доповнюйте його синтетичними пробами застосунків (Sensors/ThousandEyes) та журналом NGFW.'
      }
    },
    {
      title: 'Assurance świeci na zielono `10/10` podczas całkowitej awarii ERP dla 300 użytkowników',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Operatorzy w zakładzie `PL-S02` nie mogą otworzyć SAP/ERP po HTTPS (`TCP/443`). NOC dwa razy zamknął zgłoszenie, bo Catalyst Center Assurance raportuje `Site Health: 10/10` oraz `Wired Switches: 10/10`.',
        reportedTopology:
          '`Plant B PCs` -> `C9300 Access` -> `C9500 Core` -> `Third-Party NGFW` -> `DC ERP VIP (10.250.80.10:443)`.',
        initialConstraints:
          'Wskaż realny punkt zrzutu pakietów w 5 minut, pamiętając, że Assurance nie monitoruje obcych zapór, DNS ani aplikacji.'
      },
      stage2Probes: {
        'catc136-probe-pathtrace': {
          label: 'Uruchom `Path Trace` (z ACL) oraz syntetyczny test `curl`/DNS/`nc` z Plant B do ERP',
          analysis:
            'Wysoki sygnał (+3 min MTTR): Path Trace przeszedł przełączniki i zatrzymał się na niezarządzanym NGFW, gdzie nocna zmiana reguł wycięła `TCP/443`, podczas gdy przełączniki nadal miały `10/10`!'
        },
        'catc136-probe-reboot-wlc': {
          label: 'Wymuś przełączenie HA na kontrolerze C9800 WLC',
          analysis:
            'Niepotrzebne zakłócenie (+10 min MTTR): problem dotyka także użytkowników przewodowych — awaria leży poza Wi-Fi.'
        }
      },
      stage3Hypotheses: {
        'catc136-hyp-1': {
          label: 'Wskaźniki Assurance mierzą stan zarządzanych urządzeń sieciowych, a nie zewnętrznych zapor NGFW, DNS czy serwerów ERP — to NGFW zablokował `TCP/443` przy wyniku `10/10` dla przełączników.',
          feedback:
            'Potwierdzone: `Path Trace` urwał się na granicy NGFW, a logi bezpieczeństwa wykazały jawne Deny.'
        },
        'catc136-hyp-2': {
          label: 'Baza PostgreSQL w Catalyst Center przestała odświeżać wyniki.',
          feedback:
            'Obalone: przełączniki naprawdę są w 100% zdrowe; pakiety giną na kolejnym przeskoku poza kampusem.'
        },
        'catc136-hyp-3': {
          label: 'Awarię ERP wywołało przełączanie szybkości MCS Wi-Fi 6E.',
          feedback:
            'Obalone: stacjonarne komputery kablowe cierpią identycznie.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc136-act-safe': {
            label: 'Przekaż zespołowi bezpieczeństwa wynik Path Trace i test TCP/443, popraw/cofnij nocną regułę NGFW (`permit Plant B -> ERP 443`) i zweryfikuj pełne ładowanie aplikacji.',
            feedback:
              'Właściwa diagnoza międzyzespołowa obalająca złudny zielony ekran `10/10` twardym dowodem.'
          },
          'catc136-act-close-ticket': {
            label: 'Zamknij zgłoszenie P1 komentarzem „Switch Health 10/10 — sieć działa”.',
            feedback:
              'Poważny błąd operacyjny ignorujący warstwy L4–L7 i zapory brzegowe poza zakresem Assurance.'
          },
          'catc136-act-reload-core': {
            label: 'Zrestartuj `C9500-Core` w trakcie zmiany roboczej.',
            feedback:
              'Powoduje zbędną przerwę całego zakładu mimo potwierdzonego routingu aż do NGFW!'
          }
        },
        preconditions: [
          'Zweryfikuj bilet zmiany NGFW (`CHG-`) i sprawdź połączenie TCP/443 z portu testowego Plant B.',
          'Udokumentuj w procedurach NOC granicę widoczności Path Trace na obcych zaporach.'
        ],
        riskWarning:
          'Nigdy nie uznawaj `10/10` w Assurance za dowód dostępności aplikacji bez sprawdzenia DNS, sesji NGFW oraz testu końcowego usługi!',
        preventionSummary:
          'Ucz zespoły NOC, że Assurance bada wyłącznie **zarządzaną infrastrukturę sieciową**; łącz go z syntetycznymi sondami usług i logami NGFW.'
      }
    }
  );

  // 137
  reg(
    'catc-sim-onboarding-ise-reject',
    {
      title: 'Assurance виявляє масовий збій `802.1X Onboarding` через невідповідність TEAP/SAN в ISE',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Client 360 у Catalyst Center Assurance став червоним для 180 щойно перевстановлених ноутбуків Windows 11 у `CZ-S02`: `Onboarding > 10s / AAA Failure`, хоча старіші ноутбуки працюють нормально.',
        reportedTopology:
          '`Windows 11` -> `C9300-CZ2` (`IBNS 2.0`) -> `ISE 3.4 PSN (інтеграція pxGrid із CatC)`.',
        initialConstraints:
          'Не переводьте порти у відкритий режим `authentication open`; збережіть суворий 802.1X.'
      },
      stage2Probes: {
        'catc137-probe-client360': {
          label: 'Переглянути таймлайн Client 360 + ISE Live Logs `Failure Reason` і `show authentication sessions`',
          analysis:
            'Високосигнальна кореляція (+2 хв MTTR): pxGrid передав у Client 360 точну відмову ISE `12514` (профіль Intune SCEP для Win11 пропустив `KB5014754` SID URI в SAN)!'
        },
        'catc137-probe-dhcp': {
          label: 'Перевірити пул адрес на DHCP-сервері',
          analysis:
            'Низький сигнал (+6 хв MTTR): 802.1X відмовляє на етапі AAA ще ДО старту DHCP-обміну.'
        }
      },
      stage3Hypotheses: {
        'catc137-hyp-1': {
          label: 'Новий шаблон SCEP для Windows 11 пропустив обовʼязковий SID URI (`KB5014754`) у SAN сертифіката, викликавши ISE `Access-Reject` (видимий в Assurance через pxGrid).',
          feedback:
            'Підтверджено: кореляція Assurance `AAA Failure` + ISE Live Logs вказує саме на брак SID SAN у SCEP.'
        },
        'catc137-hyp-2': {
          label: 'Порти `C9300` перейшли у `100M Half-Duplex`.',
          feedback:
            'Спростовано: попередні ноутбуки на тих самих портах проходять 802.1X без жодних проблем.'
        },
        'catc137-hyp-3': {
          label: 'PAN ISE впав і стер усі закешовані сертифікати.',
          feedback:
            'Спростовано: PSN активно відхиляє саме нові SCEP-сертифікати, приймаючи старі.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc137-act-safe': {
            label: 'Додати `URI:tag:microsoft.com,2022-09-14:sid:{{OnPremisesSecurityIdentifier}}` у профіль Intune SCEP / AD CS Win11 (і налаштувати відповідність Entra-ID SAN за документацією), протестувати на пілотному ноутбуці в Client 360 (`Access-Accept`), потім розкатати на парк.',
            feedback:
              'Правильний криптографічний фікс без послаблення периметра 802.1X.'
          },
          'catc137-act-open-auth': {
            label: 'Увімкнути `authentication open` на всіх шафах Будівлі 2.',
            feedback:
              'Порушує обмеження безпеки, знімаючи автентифікацію портів.'
          },
          'catc137-act-disable-ise': {
            label: 'Вимкнути pxGrid між ISE і Catalyst Center, щоб червоні індикатори зникли.',
            feedback:
              'Приховує симптоми, лишаючи 180 ноутбуків без доступу.'
          }
        },
        preconditions: [
          'Перевірте оновлений шаблон SCEP спочатку на одному тестовому ноутбуці Win11.',
          'Дотримуйтеся вимог суворого зіставлення сертифікатів (`KB5014754`).'
        ],
        riskWarning:
          'Ніколи не знижуйте `StrongCertificateBindingEnforcement` в усьому домені AD через відсутній атрибут SAN у шаблоні MDM.',
        preventionSummary:
          'Валідуйте кожен новий профіль OS/SCEP на канарейковому порту (`Client 360` + `ISE Live Logs` зелені) перед масовим запуском.'
      }
    },
    {
      title: 'Assurance wskazuje masowy błąd `802.1X Onboarding` z powodu niezgodności TEAP/SAN w ISE',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Widok Client 360 w Catalyst Center Assurance zmienił kolor na czerwony dla 180 nowych laptopów Windows 11 w `CZ-S02` (`Onboarding > 10s / AAA Failure`), podczas gdy starsze stacje łączą się bez problemu.',
        reportedTopology:
          '`Windows 11` -> `C9300-CZ2` (`IBNS 2.0`) -> `ISE 3.4 PSN (pxGrid zintegrowany z CatC)`.',
        initialConstraints:
          'Nie przełączaj portów w tryb `authentication open`; zachowaj pełne egzekwowanie 802.1X.'
      },
      stage2Probes: {
        'catc137-probe-client360': {
          label: 'Sprawdź oś czasu Client 360 + ISE Live Logs `Failure Reason` oraz `show authentication sessions`',
          analysis:
            'Korelacja wysokiej jakości (+2 min MTTR): pxGrid przesłał do Client 360 kod odrzucenia `12514` z ISE — profil SCEP Win11 nie zawiera `URI` SID wymaganego przez `KB5014754`!'
        },
        'catc137-probe-dhcp': {
          label: 'Sprawdź dzierżawy puli na serwerze DHCP',
          analysis:
            'Niski sygnał (+6 min MTTR): uwierzytelnianie 802.1X zawodzi w fazie AAA przed wysłaniem DHCP.'
        }
      },
      stage3Hypotheses: {
        'catc137-hyp-1': {
          label: 'Nowy profil SCEP dla Windows 11 pominął wymóg `KB5014754` SID URI w polu SAN certyfikatu, wywołując `Access-Reject` w ISE 3.4 raportowany w Assurance przez pxGrid.',
          feedback:
            'Potwierdzone: `AAA Failure` w Assurance i Live Logs ISE wprost wskazują na brak SID w SAN.'
        },
        'catc137-hyp-2': {
          label: 'Porty `C9300` pracują w trybie `100M Half-Duplex`.',
          feedback:
            'Obalone: starsze laptopy przechodzą 802.1X na tych samych przełącznikach.'
        },
        'catc137-hyp-3': {
          label: 'Awaria PAN ISE wymazała bufor certyfikatów.',
          feedback:
            'Obalone: PSN aktywnie odrzuca jedynie nowe certyfikaty SCEP Win11.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc137-act-safe': {
            label: 'Dodaj `URI:tag:microsoft.com,2022-09-14:sid:{{OnPremisesSecurityIdentifier}}` do szablonu Intune SCEP / AD CS (oraz reguły Entra-ID SAN wg dokumentacji), zweryfikuj pilota w Client 360 (`Access-Accept`) i wdróż dla floty.',
            feedback:
              'Właściwa naprawa kryptograficzna przy zachowaniu ścisłego 802.1X.'
          },
          'catc137-act-open-auth': {
            label: 'Włącz `authentication open` w całym budynku 2.',
            feedback:
              'Łamie ograniczenie bezpieczeństwa wyłączając kontrolę dostępu 802.1X.'
          },
          'catc137-act-disable-ise': {
            label: 'Odłącz pxGrid między ISE i Catalyst Center, aby ukryć czerwone alarmy.',
            feedback:
              'Ukrywa widoczność bez naprawy ani jednego niedziałającego laptopa.'
          }
        },
        preconditions: [
          'Przetestuj zmianę SCEP na jednym pilocie Windows 11 przed wypchnięciem globalnym.',
          'Zachowaj zgodność ze ścisłym mapowaniem certyfikatów (`KB5014754`).'
        ],
        riskWarning:
          'Nigdy nie osłabiaj `StrongCertificateBindingEnforcement` na kontrolerach domeny AD zamiast poprawy atrybutu SAN w MDM.',
        preventionSummary:
          'Weryfikuj każdy nowy profil OS/SCEP na porcie pilotażowym (`Client 360` + `ISE Live Logs` na zielono) przed masową dystrybucją.'
      }
    }
  );

  // 138
  reg(
    'catc-sim-onboarding-dhcp-exhausted',
    {
      title: 'Онбординг у Client 360 падає на етапі DHCP уже після успішного `Access-Accept` від ISE',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'На початку зміни на польському складі (`PL-WHS-01`) сканери та ноутбуки світяться в Client 360 з `DHCP Timeout`, попри успішний `Passed Authentication` в ISE.',
        reportedTopology:
          '`Сканери VLAN 120 (10.240.20.0/24)` -> `SVI 120` -> `DHCP Server 10.255.20.10`.',
        initialConstraints:
          'Збережіть `ip dhcp snooping` та узгодження з IPAM без хаотичних перекроювань підмереж.'
      },
      stage2Probes: {
        'catc138-probe-client360-dhcp': {
          label: 'Перевірити фази Onboarding у Client 360 + `show ip dhcp snooping statistics` і вільні оренди пулу DHCP',
          analysis:
            'Високосигнальне звуження (+2 хв MTTR): ISE AAA пройшов за `<180ms`, а DHCP пул VLAN 120 забито на `100%` (252/252 оренди утримуються 8-денним Lease TTL для тимчасових LAA MAC)!'
        },
        'catc138-probe-ise-cert': {
          label: 'Перевипустити сертифікат `EAP Authentication` на ISE',
          analysis:
            'Шкідлива витрата часу (+9 хв MTTR): EAP-TLS уже відпрацював чисто — черга стоїть у DHCP.'
        }
      },
      stage3Hypotheses: {
        'catc138-hyp-1': {
          label: 'Автентифікація ISE минає чисто, проте пул DHCP `VLAN 120` вичерпано на 100% через занадто довгий 8-денний термін оренди для мобільних MAC, викликаючи `DHCP Offer Missing`.',
          feedback:
            'Підтверджено: фазова розбивка Assurance відділила AAA=Pass від DHCP=Timeout на фоні 252/252 зайнятих адрес.'
        },
        'catc138-hyp-2': {
          label: 'Упав внутрішній демон DHCP-аналітики Catalyst Center.',
          feedback:
            'Спростовано: реальні сканери фізично не отримують IP-адреси в мережі.'
        },
        'catc138-hyp-3': {
          label: 'Spanning Tree заблокував усі порти `PL-WHS-01`.',
          feedback:
            'Спростовано: кадри 802.1X та `Access-Accept` нормально дійшли до клієнтів.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc138-act-safe': {
            label: 'Обережно очистити підтверджено прострочені оренди, скоротити TTL оренди `VLAN 120` з 8 днів до 4 годин, увімкнути моніторинг пулів `>=80%` і запланувати розширення в `NetBox + CatC Pools`, якщо штат виріс за `/24`.',
            feedback:
              'Правильне рішення: повертає вільні адреси негайно і усуває повторення проблеми без вимкнення безпеки.'
          },
          'catc138-act-no-snoop': {
            label: 'Вимкнути `ip dhcp snooping` та DAI на складі.',
            feedback:
              'Не додає жодного вільного IP у переповненому пулі й відкриває діру безпеки.'
          },
          'catc138-act-static-ips': {
            label: 'Прописати ручні статичні IP на 200 мобільних сканерів.',
            feedback:
              'Гарантує конфлікти IP із залишковими DHCP-орендами і руйнує керованість.'
          }
        },
        preconditions: [
          'Звірте таблицю живих ARP (`show ip arp vlan 120`) перед очищенням пулу.',
          'Узгодьте будь-яку зміну розміру підмережі в IPAM (`NetBox`).'
        ],
        riskWarning:
          'Ніколи не видаляйте активні оренди без перевірки ARP-таблиці, інакше працюючі сканери отримають дублікати IP.',
        preventionSummary:
          'Моніторте заповнення DHCP-пулів (`80%/90%`) поряд із Client 360 та виставляйте короткі Lease TTL (`2–8 год`) для мобільних і BYOD SSID.'
      }
    },
    {
      title: 'Onboarding w Client 360 zawodzi na etapie DHCP mimo poprawnego `Access-Accept` z ISE',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Na początku zmiany w polskim magazynie (`PL-WHS-01`) skanery i laptopy raportują w Client 360 `DHCP Timeout`, chociaż ISE loguje poprawny `Passed Authentication`.',
        reportedTopology:
          '`Skanery VLAN 120 (10.240.20.0/24)` -> `SVI 120` -> `DHCP Server 10.255.20.10`.',
        initialConstraints:
          'Utrzymaj działanie `ip dhcp snooping` oraz spójność IPAM bez doraźnego łatania adresacji.'
      },
      stage2Probes: {
        'catc138-probe-client360-dhcp': {
          label: 'Sprawdź fazy Onboarding w Client 360 + `show ip dhcp snooping statistics` i zajętość puli DHCP',
          analysis:
            'Szybka izolacja (+2 min MTTR): ISE AAA zakończyło się w `<180ms`, a pula DHCP VLAN 120 osiągnęła `100%` (252/252 dzierżaw zablokowanych 8-dniowym czasem lease dla losowych adresów LAA MAC)!'
        },
        'catc138-probe-ise-cert': {
          label: 'Odnów certyfikat `EAP Authentication` na serwerze ISE',
          analysis:
            'Strata czasu (+9 min MTTR): faza EAP-TLS przeszła bezbłędnie — zator dotyczy wyłącznie serwera DHCP.'
        }
      },
      stage3Hypotheses: {
        'catc138-hyp-1': {
          label: 'Uwierzytelnianie ISE kończy się sukcesem, ale pula DHCP `VLAN 120` wyczerpała się w 100% przez 8-dniowy czas dzierżawy trzymający nieaktywne adresy MAC.',
          feedback:
            'Potwierdzone: rozkład fazowy Assurance oddzielił AAA=Pass od DHCP=Timeout przy pełnym wyczerpaniu 252/252 adresów.'
        },
        'catc138-hyp-2': {
          label: 'Wewnętrzny kolektor DHCP w Catalyst Center uległ awarii.',
          feedback:
            'Obalone: urządzenia końcowe rzeczywiście nie dostają adresów IP w sieci.'
        },
        'catc138-hyp-3': {
          label: 'Spanning Tree zablokował wszystkie porty na `PL-WHS-01`.',
          feedback:
            'Obalone: wymiana 802.1X oraz `Access-Accept` przebiegły prawidłowo.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc138-act-safe': {
            label: 'Bezpiecznie usuń wygasłe dzierżawy z serwera DHCP, skróć czas dzierżawy `VLAN 120` z 8 dni do 4 godzin, włącz alerty zużycia puli `>=80%` i zaplanuj rozszerzenie w `NetBox + CatC`, jeśli liczba urządzeń przekroczyła `/24`.',
            feedback:
              'Poprawne rozwiązanie operacyjne: uwalnia adresy od ręki i zapobiega wyczerpywaniu bez wyłączania ochrony.'
          },
          'catc138-act-no-snoop': {
            label: 'Wyłącz `ip dhcp snooping` oraz DAI na magazynie.',
            feedback:
              'Nie tworzy wolnych adresów w pełnej puli, a jedynie niszczy ochronę przed obcym DHCP.'
          },
          'catc138-act-static-ips': {
            label: 'Wpisz ręcznie statyczne IP na 200 przenośnych skanerów.',
            feedback:
              'Prowadzi do kolizji adresów i koszmaru administracyjnego.'
          }
        },
        preconditions: [
          'Zweryfikuj tablicę ARP (`show ip arp vlan 120`) przed czyszczeniem nieaktywnych dzierżaw.',
          'Skonsultuj ewentualne poszerzenie podsieci w `NetBox` IPAM.'
        ],
        riskWarning:
          'Nigdy nie czyść aktywnych dzierżaw na ślepo bez weryfikacji tablic ARP, by nie dopuścić do duplikacji IP na działających skanerach.',
        preventionSummary:
          'Monitoruj zajętość zakresów DHCP (`80%/90%`) równolegle z Client 360 oraz dopasuj krótkie czasy lease (`2–8 godz.`) dla sieci mobilnych/BYOD.'
      }
    }
  );

  // 139
  reg(
    'catc-sim-wireless-roam-drop',
    {
      title: 'Втрати роумінгу AGV-роботів на складі: "липкий клієнт" і CCI виявлені через iCAP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Мобільні AGV-роботи у `CZ-WHS-02` втрачають звʼязок на `8–12 секунд` при переході між рядами 3 та 6. ІТ-команда просить замінити 4 точки доступу.',
        reportedTopology:
          '`AGV` -> `Cisco C9130AX AP` -> `Catalyst 9800 WLC` -> `Catalyst Center Wireless Assurance (iCAP)`.',
        initialConstraints:
          'Доведіть першопричину віддалено через Assurance / iCAP до підняття висотних підйомників у робочому складі.'
      },
      stage2Probes: {
        'catc139-probe-icap-timeline': {
          label: 'Дослідити Client 360 Event Viewer, графік RSSI/SNR і зняти iCAP PCAP під час роумінгу',
          analysis:
            'Високий сигнал (+3 хв MTTR): точки справні — клієнт тримався за AP03 до `-84 dBm`, обидва сусідні AP сиділи на Channel 36 (`CCI 48%`), а без `802.11r` FT повний EAP-TLS тривав 6.4 секунди!'
        },
        'catc139-probe-replace-switch': {
          label: 'Замінити оптичний трансивер SFP+ на комутаторі IDF-2',
          analysis:
            'Марна проба (+8 хв MTTR): оптика DOM ідеальна (`-2.4 dBm`, 0 CRC); провал відбувається в повітрі при переході між AP.'
        }
      },
      stage3Hypotheses: {
        'catc139-hyp-1': {
          label: 'Утримання слабкого сигналу до `-84 dBm`, співканальна інтерференція на Channel 36 та відсутність швидкого переходу `802.11r` спричинили 6-секундне повне перепідключення при роумінгу.',
          feedback:
            'Підтверджено даними Event Viewer та кадрами iCAP.'
        },
        'catc139-hyp-2': {
          label: 'Пошкодилася флеш-памʼять одразу на 4 точках C9130AX.',
          feedback:
            'Спростовано: стаціонарна робота під точкою ідеальна.'
        },
        'catc139-hyp-3': {
          label: 'ISE очищав MAC-кеш кожні 10 секунд.',
          feedback:
            'Спростовано: затримку створював повний EAP handshake без FT `802.11r`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc139-act-safe': {
            label: 'Вимкнути низькі швидкості даних (`<=12 Mbps`), оптимізувати діапазон Tx-потужності RF-профілю та розділення каналів RRM/DCA, протестувати сумісність `802.11r` FT на одному пілотному AGV перед ввімкненням на SSID та зупинити live iCAP захоплення після експорту.',
            feedback:
              'Грамотна RF-корекція: вирішує sticky-клієнта, інтерференцію й час хендовера з безпечним пілотуванням для промислових сканерів.'
          },
          'catc139-act-max-power': {
            label: 'Виставити всім AP складу максимальну потужність Level 1 та 160 MHz ширину каналу.',
            feedback:
              'Різко погіршує sticky-ефект і забиває ефір ко-канальною інтерференцією!'
          },
          'catc139-act-leave-icap': {
            label: 'Залишити безперервне захоплення даних iCAP увімкненим на всіх 40 AP назавжди.',
            feedback:
              'Перевантажує процесори точок і пропускну здатність CAPWAP.'
          }
        },
        preconditions: [
          'Перевірте підтримку `802.11r` на реальному драйвері AGV/сканера на пілотній точці до зміни основного виробничого SSID!',
          'Виконуйте RF-правки у паузі між змінами.'
        ],
        riskWarning:
          'Ввімкнення чистого `802.11r` без перевірки старих промислових терміналів здатне відсікти сканери (застосовуйте тест або Adaptive `802.11r`!).',
        preventionSummary:
          'Поєднуйте RF-профілі (обмежена Tx-потужність, вищий мінімум швидкостей, `20 MHz` у вузьких коридорах) із пілотованим `802.11r/k/v` та коротким `iCAP`.'
      }
    },
    {
      title: 'Zrywanie roamingu robotów AGV w magazynie: lepki klient i CCI wykryte przez iCAP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Mobilne roboty AGV w `CZ-WHS-02` tracą sesje na `8–12 sekund` między alejkami 3 i 6. IT domaga się wymiany 4 punktów dostępowych.',
        reportedTopology:
          '`AGV` -> `Cisco C9130AX AP` -> `Catalyst 9800 WLC` -> `Catalyst Center Wireless Assurance (iCAP)`.',
        initialConstraints:
          'Wskaż przyczynę zdalnie przez Assurance i iCAP przed wzywaniem podnośnika na halę.'
      },
      stage2Probes: {
        'catc139-probe-icap-timeline': {
          label: 'Sprawdź oś czasu Client 360 Event Viewer, wykres RSSI/SNR oraz uruchom iCAP PCAP na roamingu',
          analysis:
            'Wysoki sygnał (+3 min MTTR): sprzęt AP jest sprawny — robot trzymał AP03 aż do `-84 dBm`, oba AP pracowały na kanale 36 (`CCI 48%`), a brak `802.11r` FT wydłużał pełny EAP-TLS do 6.4 sekundy!'
        },
        'catc139-probe-replace-switch': {
          label: 'Wymień wkładkę SFP+ na przełączniku IDF-2',
          analysis:
            'Mało użyteczne (+8 min MTTR): parametry optyczne DOM są wzorowe (`-2.4 dBm`, 0 CRC); problem zachodzi radiowo między AP.'
        }
      },
      stage3Hypotheses: {
        'catc139-hyp-1': {
          label: 'Lepkie trzymanie AP do `-84 dBm`, zakłócenia współkanałowe na Channel 36 i brak szybkiego przejścia `802.11r` zmuszały AGV do ponad 6-sekundowej ponownej autoryzacji.',
          feedback:
            'Potwierdzone osią czasu Client 360 oraz ramkami iCAP.'
        },
        'catc139-hyp-2': {
          label: 'Pamięć flash uszkodziła się jednocześnie w 4 punktach C9130AX.',
          feedback:
            'Obalone: stacjonarni klienci działają pod każdym AP bezbłędnie.'
        },
        'catc139-hyp-3': {
          label: 'ISE kasował pamięć MAC co 10 sekund.',
          feedback:
            'Obalone: opóźnienie pochodziło z pełnego handshake’u EAP przy braku FT `802.11r`.'
        }
      },
      stage4Remediation: {
        actions: {
          'catc139-act-safe': {
            label: 'Wyłącz najniższe prędkości transmisji (`<=12 Mbps`), ogranicz maks. moc Tx i skoryguj przydział kanałów DCA w RF Profile, przetestuj zgodność `802.11r` FT najpierw na jednym pilocie AGV przed włączeniem na produkcyjnym SSID i zatrzymaj iCAP po eksporcie `.pcap`.',
            feedback:
              'Właściwa optymalizacja RF: usuwa problem lepkiego klienta, kolizji kanałów i długiego przełączania bez wymiany sprzętu.'
          },
          'catc139-act-max-power': {
            label: 'Ustaw wszystkie AP na maksymalną moc Level 1 i szerokość kanału 160 MHz.',
            feedback:
              'Pogłębia lepkich klientów i drastycznie zwiększa zakłócenia współkanałowe!'
          },
          'catc139-act-leave-icap': {
            label: 'Zostaw ciągłe przechwytywanie pakietów danych iCAP na 40 AP na stałe.',
            feedback:
              'Dociąża CPU punktów dostępowych oraz łącze CAPWAP.'
          }
        },
        preconditions: [
          'Zweryfikuj obsługę `802.11r` przez starsze skanery/AGV na pilocie przed globalną zmianą SSID.',
          'Wykonaj zmiany RF w przerwie między zmianami roboczymi.'
        ],
        riskWarning:
          'Włączenie czystego `802.11r` bez testu na przemysłowych skanerach może odciąć starsze sterowniki (rozważ pilota lub Adaptive `802.11r`!).',
        preventionSummary:
          'Stosuj profile RF (kontrolowana moc Tx, podniesiony próg prędkości, kanały `20 MHz` w alejkach) z przetestowanym `802.11r/k/v` i krótkim `iCAP`.'
      }
    }
  );

  // 140
  reg(
    'catc-sim-missing-telemetry',
    {
      title: 'Комутатор `Managed` в інвентарі, але показує порожні графіки телеметрії в Assurance',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          '18 нових Catalyst 9300 у Румунії (`RO-S01`) числяться `Reachable` та `Managed`, проте всі плитки Assurance показують `"No Data / Telemetry Not Streaming"`.',
        reportedTopology:
          '`RO-S01` -> `WAN Firewall` -> `Catalyst Center Assurance Collector (Enterprise VIP 10.255.10.50)`.',
        initialConstraints:
          'Дотримуйтеся мінімальних привілеїв фаєрвола і перевірте транспорт потокової телеметрії.'
      },
      stage2Probes: {
        'catc140-probe-mdt': {
          label: 'Перевірити `show telemetry ietf subscription all`, `show telemetry internal connection` і логи WAN-фаєрвола',
          analysis:
            'Високий сигнал (+3 хв MTTR): вихідні опитування CatC->Switch (`22/161/830`) проходять (`Managed`), але зворотні потоки від комутаторів (`gRPC/TLS 25103`, Syslog `514`, SNMP Traps `162`, NetFlow) тихо блокує периметровий фаєрвол!'
        },
        'catc140-probe-resync': {
          label: 'Повторити `Inventory -> Sync` 5 разів на всіх 18 комутаторах',
          analysis:
            'Малокорисно (+7 хв MTTR): інвентаризація вже працює; телеметрія передається зворотними зʼєднаннями від світчів на VIP.'
        }
      },
      stage3Hypotheses: {
        'catc140-hyp-1': {
          label: 'Дозволено керування `Controller -> Switch` (`SSH/SNMP/NETCONF`), але зворотні потоки телеметрії `Switch -> Controller VIP` (`TCP/25103` MDT, Syslog, Traps, NetFlow) блокуються WAN-фаєрволом Румунії.',
          feedback:
            'Підтверджено: `show telemetry internal connection` зависло в стані `Connecting` до `10.255.10.50:25103`.'
        },
        'catc140-hyp-2': {
          label: 'Catalyst 9300 на IOS-XE `17.12` припинили підтримувати streaming telemetry.',
          feedback:
            'Спростовано: підписка `State: Valid` активно намагається встановити gRPC-сесію.'
        },
        'catc140-hyp-3': {
          label: 'Світч забув анонсувати `Loopback0` в OSPF.',
          feedback:
            'Спростовано: контролер уже опитує `Loopback0` чисто (`Managed`).'
        }
      },
      stage4Remediation: {
        actions: {
          'catc140-act-safe': {
            label: 'Додати у WAN-фаєрвол Румунії точкові правила від Loopback `10.245.1.0/24` до VIP `10.255.10.50` для задокументованих портів телеметрії (`gRPC 25103`, Syslog `514`, Traps `162`, NetFlow) і підтвердити `State: Active` та заповнення графіків Device 360.',
            feedback:
              'Точкове й безпечне рішення: відновлює потокову телеметрію без зайвих широких дірок.'
          },
          'catc140-act-permit-any': {
            label: 'Відкрити `permit ip any any` між усіма VLAN Румунії та кластером Catalyst Center.',
            feedback:
              'Порушує найменші привілеї безпеки.'
          },
          'catc140-act-no-telemetry': {
            label: 'Вимкнути підписки телеметрії на `RO-S01`, щоб не бачити попереджень.',
            feedback:
              'Робить увесь румунський завод сліпим для моніторингу!'
          }
        },
        preconditions: [
          'Звірте точні номери портів у Cisco Catalyst Center Admin Guide для вашої версії.',
          'Підтвердьте довіру сертифікату Enterprise VIP у Trustpool комутатора для `grpc-tls`.'
        ],
        riskWarning:
          'Опитування керування та потокова телеметрія працюють у протилежних напрямках: відкриття лише одного боку через фаєрвол лишає Assurance порожнім!',
        preventionSummary:
          'Включіть двосторонню перевірку портів Switch <-> VIP телеметрії у чеклист запуску кожного нового майданчика.'
      }
    },
    {
      title: 'Przełącznik ma status `Managed`, ale w Assurance widnieją puste wykresy telemetrii',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          '18 nowych Catalyst 9300 w Rumunii (`RO-S01`) figuruje jako `Reachable` i `Managed`, jednak wszystkie widoki Assurance wyświetlają `"No Data / Telemetry Not Streaming"`.',
        reportedTopology:
          '`RO-S01` -> `WAN Firewall` -> `Catalyst Center Assurance Collector (Enterprise VIP 10.255.10.50)`.',
        initialConstraints:
          'Zachowaj zasadę najmniejszych uprawnień na zaporze i sprawdź transport strumieniowania telemetrii.'
      },
      stage2Probes: {
        'catc140-probe-mdt': {
          label: 'Sprawdź `show telemetry ietf subscription all`, `show telemetry internal connection` oraz logi zapory WAN',
          analysis:
            'Wysoki sygnał (+3 min MTTR): ruch sterujący z CatC do przełączników (`22/161/830`) przechodzi (`Managed`), lecz zwrotne połączenia telemetrii inicjowane przez przełączniki (`gRPC/TLS 25103`, Syslog `514`, Traps `162`, NetFlow) wycina zapora w Rumunii!'
        },
        'catc140-probe-resync': {
          label: 'Ponów `Inventory -> Sync` 5 razy na wszystkich 18 urządzeniach',
          analysis:
            'Mało użyteczne (+7 min MTTR): zbieranie inwentarza już działa; telemetria wymaga zwrotnego kanału do VIP.'
        }
      },
      stage3Hypotheses: {
        'catc140-hyp-1': {
          label: 'Zapora przepuszcza sterowanie `Controller -> Switch` (`SSH/SNMP/NETCONF`), ale blokuje zwrotne strumienie telemetrii `Switch -> Controller VIP` (`TCP/25103` MDT, Syslog, Traps, NetFlow).',
          feedback:
            'Potwierdzone: `show telemetry internal connection` utknęło w `Connecting` do `10.255.10.50:25103`.'
        },
        'catc140-hyp-2': {
          label: 'IOS-XE `17.12` na Catalyst 9300 przestał wspierać telemetrię strumieniową.',
          feedback:
            'Obalone: subskrypcja w `State: Valid` aktywnie próbuje nawiązać sesję gRPC.'
        },
        'catc140-hyp-3': {
          label: 'Przełącznik nie rozgłosił `Loopback0` w OSPF.',
          feedback:
            'Obalone: kontroler bez trudu pobiera inwentarz przez `Loopback0` (`Managed`).'
        }
      },
      stage4Remediation: {
        actions: {
          'catc140-act-safe': {
            label: 'Dopuść na zaporze w Rumunii dokładnie udokumentowane porty telemetrii (`gRPC 25103`, Syslog `514`, Traps `162`, NetFlow) z adresów Loopback `10.245.1.0/24` do VIP `10.255.10.50`, potwierdź stan `Active` oraz pojawienie się wykresów Device 360.',
            feedback:
              'Precyzyjna poprawka przywracająca pełną widoczność Assurance bez otwierania szerokich luk w zaporze.'
          },
          'catc140-act-permit-any': {
            label: 'Dodaj regułę `permit ip any any` między wszystkimi sieciami Rumunii a klastrem Catalyst Center.',
            feedback:
              'Łamie zasadę najmniejszych uprawnień sieciowych.'
          },
          'catc140-act-no-telemetry': {
            label: 'Wyłącz profil telemetrii dla `RO-S01`, aby usunąć ostrzeżenia.',
            feedback:
              'Pozbawia zespół utrzymania jakiegokolwiek monitoringu całego zakładu!'
          }
        },
        preconditions: [
          'Zweryfikuj listę portów w Catalyst Center Administrator Guide dla docelowej wersji.',
          'Potwierdź zaufanie certyfikatu Enterprise VIP w Trustpool przełącznika dla sesji `grpc-tls`.'
        ],
        riskWarning:
          'Kolektor inwentarza i telemetria Assurance działają w przeciwnych kierunkach połączeń — jednostronna reguła firewalla zostawia puste wykresy!',
        preventionSummary:
          'Dołącz weryfikację dwukierunkowych portów Switch <-> VIP telemetrii do listy odbiorczej każdego nowego kraju.'
      }
    }
  );
})();
