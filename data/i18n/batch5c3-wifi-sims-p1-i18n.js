// Batch 5C.3 Cisco Enterprise Wireless & RF 4-Stage Troubleshooting Simulator Localization (Part 1: Scenarios 156–173)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and reg().
// Preserves CLI commands, JSON keys, Option 43 hex strings, API paths, protocol names, and Cisco/IEEE acronyms in English.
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

  // 156
  reg(
    'wifi-sim-ap-no-discover-opt43',
    {
      title: 'Нові AP Catalyst 9130AX отримують валідний IP по DHCP, але ніколи не виявляють WLC Catalyst 9800',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Дванадцять щойно змонтованих AP Catalyst 9130AX у корпусі Building 4 (`VLAN 210`, `10.240.210.0/24`) отримали адреси DHCP і успішно пінгують шлюз за замовчуванням, але на HA-парі Catalyst 9800-40 (`WMI 10.240.10.20`) немає жодної спроби приєднання.',
        reportedTopology:
          '`AP (VLAN 210, 10.240.210.101..112)` -> `C9300-ACC04` -> `CORE-01 (DHCP relay/server)` -> маршрутизований транзит -> `C9800-40-WLC (WMI 10.240.10.20, Backup 10.240.10.21)`.',
        initialConstraints:
          'Не переводьте AP на статичні IP контролера як постійний обхідний шлях; виправте автоматичне виявлення DHCP без впливу на чинні пули Building 1–3.'
      },
      stage2Probes: {
        'wifi156-probe-ap-capwap-log': {
          label: 'Підключитися консоллю до однієї AP (`AP-B4-01`) і перевірити `show capwap client config` та `debug capwap client events`',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): AP розібрала DHCP Option 43 і активно надсилає запити CAPWAP Discovery на `10.240.10.32` і `10.240.10.33` — жодна з яких не є справжнім WLC (`10.240.10.20` / `.21`).'
        },
        'wifi156-probe-dhcp-option43': {
          label: 'Перевірити hex-кодування Option 43 у DHCP-пулі `VLAN210-AP-MGMT` на `CORE-01`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): інженер закодував десяткові `.20` і `.21` буквально як hex `0x20` (`32`) і `0x21` (`33`). Правильний hex для `10.240.10.20` і `10.240.10.21` — `0af00a14` і `0af00a15`.'
        },
        'wifi156-probe-wlc-radio': {
          label: 'Перевірити ширину каналу RF Profile і стан радіомодуля 5 GHz на `C9800-40-WLC`',
          analysis:
            'Малокорисна перевірка (+7 хв MTTR): неприєднані AP узагалі не використовують RF-профілі. Спочатку завжди перевіряйте цільовий IP CAPWAP Discovery і доступність L3 UDP `5246`.'
        }
      },
      stage3Hypotheses: {
        'wifi156-hyp-1': {
          label: 'DHCP-пул `VLAN210-AP-MGMT` містить помилковий hex Option 43 (`f108.0af0.0a20.0af0.0a21`), через що AP надсилають CAPWAP Discovery Request на неіснуючі IP `10.240.10.32` / `.33` замість WLC `10.240.10.20` / `.21`.',
          feedback:
            'Підтверджено логами подій AP і конфігурацією DHCP-пулу: `0x20` декодується в десяткове `32`, а `0x21` — у `33`. Виправлення Option 43 на `f108.0af0.0a14.0af0.0a15` спрямує AP на справжні WLC.'
        },
        'wifi156-hyp-2': {
          label: 'ACL міжмережевого екрана відкидає UDP `5246` між `VLAN 210` і `10.240.10.20`.',
          feedback:
            'Спростовано: AP жодного разу навіть не надсилала unicast Discovery Request на `10.240.10.20`; вона зверталася до `.32` і `.33`, розібраних із Option 43.'
        },
        'wifi156-hyp-3': {
          label: 'AP Catalyst 9130AX не можуть приєднатися до Catalyst 9800-40 під IOS-XE `17.12.x` без ручної активації ліцензії.',
          feedback:
            'Спростовано: 9130AX підтримується нативно в IOS-XE `17.12.x`, і жоден пакет Discovery узагалі не дійшов до WLC.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi156-act-safe': {
            label: 'Зробити резервну копію секції `VLAN210-AP-MGMT`, замінити Option 43 на перевірений TLV hex `f108.0af0.0a14.0af0.0a15` (тип `f1`, довжина `08` для 2 IPv4, `10.240.10.20` + `10.240.10.21`), перезапустити PoE-порти AP або оновити оренду DHCP на пілотній групі й перевірити CAPWAP join.',
            feedback:
              'Правильне детерміноване рішення: централізовано виправляє кодування Option 43, щоб усі поточні та змінні AP автоматично знаходили HA-пару WLC.'
          },
          'wifi156-act-static-cli': {
            label: 'Зайти по SSH/консолі на всі 12 AP і жорстко прописати `capwap ap primary-base WLC1 10.240.10.20`.',
            feedback:
              'Порушує операційні обмеження: залишає зламаним DHCP Option 43 для майбутніх замін RMA і створює ручний дрейф конфігурації.'
          },
          'wifi156-act-ip-helper': {
            label: 'Налаштувати `ip forward-protocol udp 5246` та broadcast helper-адреси на кожному SVI ядра кампусу.',
            feedback:
              'Невдала архітектура та великий радіус ураження: без потреби пересилає широкомовне виявлення CAPWAP між неповʼязаними L3-сегментами замість виправлення Option 43.'
          }
        },
        preconditions: [
          'Перевірте точні IP Wireless Management Interface (WMI) WLC (`10.240.10.20`) та резервного/вторинної адреси (`10.240.10.21`) через `show wireless interface summary`.',
          'Перетворюйте десяткові октети у двозначний hex у нижньому регістрі програмно (наприклад, `10.240.10.20` -> `0a.f0.0a.14`) і двічі перевірте байт довжини TLV (`04` на одну адресу IPv4).'
        ],
        riskWarning:
          'Редагування не того DHCP-пулу або непарний/помилковий байт довжини TLV (`f104` при 8 байтах) може завадити робочим AP Building 1–3 повторно знайти WLC після оновлення оренди чи перезавантаження.',
        preventionSummary:
          'Генеруйте рядки DHCP Option 43 TLV виключно через автоматизацію та модульні тести CI, які декодують hex назад в очікувані IPv4-адреси до впровадження, а також розгляньте DNS `CISCO-CAPWAP-CONTROLLER.<domain>` як резервний метод виявлення.'
      }
    },
    {
      title: 'Nowe AP Catalyst 9130AX pobierają poprawny IP z DHCP, lecz nigdy nie wykrywają WLC Catalyst 9800',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Dwanaście nowo zamontowanych AP Catalyst 9130AX w budynku Building 4 (`VLAN 210`, `10.240.210.0/24`) otrzymało adresy DHCP i pinguje swoją bramę domyślną, lecz na parze HA Catalyst 9800-40 (`WMI 10.240.10.20`) nie ma żadnej próby dołączenia.',
        reportedTopology:
          '`AP (VLAN 210, 10.240.210.101..112)` -> `C9300-ACC04` -> `CORE-01 (DHCP relay/server)` -> tranzyt routowany -> `C9800-40-WLC (WMI 10.240.10.20, Backup 10.240.10.21)`.',
        initialConstraints:
          'Nie przełączaj AP na statyczne IP kontrolera jako stałego obejścia; napraw automatyczne wykrywanie DHCP bez wpływu na istniejące pule Building 1–3.'
      },
      stage2Probes: {
        'wifi156-probe-ap-capwap-log': {
          label: 'Podłącz się konsolą do jednego AP (`AP-B4-01`) i sprawdź `show capwap client config` oraz `debug capwap client events`',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): AP sparsował DHCP Option 43 i aktywnie wysyła żądania CAPWAP Discovery na `10.240.10.32` i `10.240.10.33` — żaden z tych adresów nie jest faktycznym WLC (`10.240.10.20` / `.21`).'
        },
        'wifi156-probe-dhcp-option43': {
          label: 'Sprawdź kodowanie hex Option 43 w puli DHCP `VLAN210-AP-MGMT` na `CORE-01`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): inżynier zakodował dziesiętne `.20` i `.21` dosłownie jako hex `0x20` (`32`) i `0x21` (`33`). Poprawny hex dla `10.240.10.20` i `10.240.10.21` to `0af00a14` i `0af00a15`.'
        },
        'wifi156-probe-wlc-radio': {
          label: 'Sprawdź szerokość kanału RF Profile i status radia 5 GHz na `C9800-40-WLC`',
          analysis:
            'Nieprzydatny test (+7 min MTTR): niedołączone AP nigdy nie korzystają z profili RF. Najpierw zawsze sprawdzaj docelowy IP CAPWAP Discovery i osiągalność L3 UDP `5246`.'
        }
      },
      stage3Hypotheses: {
        'wifi156-hyp-1': {
          label: 'Pula DHCP `VLAN210-AP-MGMT` zawiera błędny hex Option 43 (`f108.0af0.0a20.0af0.0a21`), przez co AP wysyłają CAPWAP Discovery Request na nieistniejące adresy `10.240.10.32` / `.33` zamiast WLC `10.240.10.20` / `.21`.',
          feedback:
            'Potwierdzone przez logi zdarzeń AP i konfigurację puli DHCP: `0x20` dekoduje się na dziesiętne `32`, a `0x21` na `33`. Zmiana Option 43 na `f108.0af0.0a14.0af0.0a15` wskazuje właściwe WLC.'
        },
        'wifi156-hyp-2': {
          label: 'ACL zapory blokuje UDP `5246` między `VLAN 210` a `10.240.10.20`.',
          feedback:
            'Obalone: AP nigdy nie wysłał nawet unicastowego Discovery Request na `10.240.10.20`; kierował ruch na `.32` i `.33` odczytane z Option 43.'
        },
        'wifi156-hyp-3': {
          label: 'AP Catalyst 9130AX nie mogą dołączyć do Catalyst 9800-40 z IOS-XE `17.12.x` bez ręcznej aktywacji licencji.',
          feedback:
            'Obalone: 9130AX jest natywnie wspierany w IOS-XE `17.12.x`, a do WLC nie dotarł żaden pakiet Discovery.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi156-act-safe': {
            label: 'Zrób kopię zapasową sekcji `VLAN210-AP-MGMT`, zastąp Option 43 zweryfikowanym TLV hex `f108.0af0.0a14.0af0.0a15` (typ `f1`, długość `08` dla 2 IPv4, `10.240.10.20` + `10.240.10.21`), zrestartuj porty PoE lub odnów dzierżawy DHCP w grupie pilotażowej i zweryfikuj CAPWAP join.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: centralnie naprawia kodowanie Option 43, dzięki czemu wszystkie obecne i wymieniane AP automatycznie odkrywają parę HA WLC.'
          },
          'wifi156-act-static-cli': {
            label: 'Zaloguj się przez SSH/konsolę na wszystkie 12 AP i wpisz na sztywno `capwap ap primary-base WLC1 10.240.10.20`.',
            feedback:
              'Narusza ograniczenia operacyjne: pozostawia uszkodzony DHCP Option 43 dla przyszłych wymian RMA i tworzy ręczny dryf konfiguracji.'
          },
          'wifi156-act-ip-helper': {
            label: 'Skonfiguruj `ip forward-protocol udp 5246` i adresy helper broadcast na każdym SVI rdzenia kampusu.',
            feedback:
              'Słaba architektura i duży promień rażenia: niepotrzebnie przekazuje rozgłoszeniowe odkrywanie CAPWAP przez niepowiązane segmenty L3 zamiast naprawić Option 43.'
          }
        },
        preconditions: [
          'Zweryfikuj dokładny adres IP Wireless Management Interface (WMI) WLC (`10.240.10.20`) oraz adres zapasowy/drugi (`10.240.10.21`) za pomocą `show wireless interface summary`.',
          'Konwertuj oktety dziesiętne na dwucyfrowy hex małymi literami programowo (np. `10.240.10.20` -> `0a.f0.0a.14`) i podwójnie sprawdź bajt długości TLV (`04` na jeden adres IPv4).'
        ],
        riskWarning:
          'Edycja niewłaściwej puli DHCP lub podanie błędnego bajtu długości TLV (`f104` przy 8 bajtach) może uniemożliwić zdrowym AP z Building 1–3 ponowne wykrycie WLC po odnowieniu dzierżawy lub restarcie.',
        preventionSummary:
          'Generuj ciągi DHCP Option 43 TLV wyłącznie przez automatyzację i testy jednostkowe CI, które dekodują hex z powrotem na oczekiwane adresy IPv4 przed wdrożeniem, oraz rozważ DNS `CISCO-CAPWAP-CONTROLLER.<domain>` jako metodę zapasową.'
      }
    }
  );

  // 157
  reg(
    'wifi-sim-ap-join-cert-expiry',
    {
      title: 'Складські AP виявляють WLC, але зациклюються на помилці DTLS Handshake після збою живлення',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після обслуговування ДБЖ (UPS) у логістичному корпусі (`Site-L02`) 18 старіших AP Catalyst 2802I/3802I не можуть повторно приєднатися до `C9800-40-WLC` (`10.240.10.20`). Новіші AP C9120AX у тому самому VLAN підключилися без проблем.',
        reportedTopology:
          '`Annex APs (VLAN 220, 10.240.220.0/24)` -> `L02-ACC02` -> WAN -> `C9800-40-WLC (10.240.10.20)` & `NTP 10.240.1.250`.',
        initialConstraints:
          'Не вимикайте шифрування DTLS для трафіку керування CAPWAP; визначте, чому рукостискання X.509 зривається саме після збою живлення.'
      },
      stage2Probes: {
        'wifi157-probe-wlc-join-stats': {
          label: 'Перевірити `show wireless stats ap join summary` і `show ap join stats detail <mac>` на `C9800-40-WLC`',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): етап Discovery проходить успішно, а потім DTLS відхиляє сертифікат AP із помилкою `certificate_expired`. Тепер обовʼязково перевірити дві речі: фактичний годинник WLC/AP (`NTP`) І термін дії MIC.'
        },
        'wifi157-probe-clock-ntp': {
          label: 'Перевірити `show clock`, `show ntp status` і `show crypto pki certificates` на WLC та проблемній AP',
          analysis:
            'Високосигнальна першопричина (+2 хв MTTR): годинник WLC точний (`2026-12-19`). AP 2802I не мають апаратного RTC і після події UPS перезавантажилися зі **справді простроченим 10-річним MIC** (`2026-04-12`). Раніше вони залишалися підключеними в RAM лише тому, що не перезавантажувалися з квітня 2026 року! (В IOS-XE WLC також перевіряє політику `cert-expiry-ignore` та параметри LSC.)'
        },
        'wifi157-probe-ping-mtu': {
          label: 'Виконати розширений ping із корисним навантаженням 1400 байт із `L02-ACC02` на `10.240.10.20`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): транспортна доступність у порядку, а новіші C9120AX підключилися в тій самій підмережі. Логи сертифікатів DTLS прямо вказують на валідність X.509.'
        }
      },
      stage3Hypotheses: {
        'wifi157-hyp-1': {
          label: 'Застарілі AP 2802I/3802I мають прострочені 10-річні сертифікати MIC (`NotAfter 2026-04-12`); після того як перезавантаження від UPS скинуло активні DTLS-сесії, `C9800-40-WLC` (синхронізований через NTP до `2026-12-19`) відхилив рукостискання DTLS із `certificate_expired`.',
          feedback:
            'Підтверджено DTLS alert 45 на WLC, статусом синхронізації NTP і `show crypto pki certificates` із `end 2026-04-12` — тоді як новіші C9120AX із валідними MIC приєдналися одразу.'
        },
        'wifi157-hyp-2': {
          label: 'Під час перемикання UPS зламався DHCP Option 43 у `VLAN 220`.',
          feedback:
            'Спростовано: `show wireless stats ap join detail` доводить, що Discovery завершився успішно, а новіші AP у `VLAN 220` приєдналися без проблем.'
        },
        'wifi157-hyp-3': {
          label: 'NTP-сервер WLC відкотився назад до `2010`, спричинивши помилки `not_yet_valid`.',
          feedback:
            'Спростовано: `show ntp status` підтверджує синхронізацію WLC зі stratum 3 на дату `2026-12-19`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi157-act-safe': {
            label: 'Для екстреного тимчасового відновлення виконайте обмежену в часі зміну з увімкненням `cert-expiry-ignore mic` у `ap auth-list` / `wireless management trustpoint` (згідно з бюлетенем Cisco про закінчення терміну MIC) лише після погодження CAB, одразу перевірте приєднання, а потім переведіть уражені AP на PKI Locally Significant Certificates (LSC) або заплануйте заміну обладнання.',
            feedback:
              'Правильне контрольоване виправлення: дотримується офіційної рекомендації Cisco щодо прострочених MIC, зберігає шифрування DTLS активним і закладає постійне рішення через LSC або оновлення парку AP.'
          },
          'wifi157-act-wlc-clock': {
            label: 'Уручну перевести годинник Catalyst 9800 WLC назад на `2025-01-01` і назавжди вимкнути NTP.',
            feedback:
              'Небезпечний антипатерн: ламає RADIUS/ISE TLS, цілісність аудиту syslog, телеметрію Catalyst Center і сертифікати адміністрування SAML/HTTPS.'
          },
          'wifi157-act-disable-dtls': {
            label: 'Вимкнути DTLS у площині керування CAPWAP на всьому WLC.',
            feedback:
              'Порушує політику безпеки (до того ж IOS-XE не дозволяє нешифрований control plane CAPWAP для автентифікації AP). Ніколи не обходьте DTLS площини керування.'
          }
        },
        preconditions: [
          'Уточніть точну поведінку Cisco Field Notice / релізу IOS-XE для `ap cert-expiry-ignore mic` на Catalyst 9800 (`17.12.x`). Примітка: `cert-expiry-ignore` пригнічує лише перевірку терміну дії і не послаблює узгодження шифрів DTLS.',
          'Зафіксуйте заявку винятку CAB, уражені моделі AP та кінцевий термін відключення `cert-expiry-ignore` після встановлення LSC або заміни AP.'
        ],
        riskWarning:
          'НЕ переводьте системний годинник WLC назад для обходу прострочених MIC AP — це спричинить збої в ISE EAP/TLS, Smart Licensing і керуванні SNMPv3/HTTPS. Також врахуйте, що `cert-expiry-ignore mic` підвищує ризик використання скомпрометованого списаного обладнання AP за відсутності списків авторизації MAC.',
        preventionSummary:
          'Відстежуйте дати `NotAfter` сертифікатів MIC AP у CMDB/Catalyst Center за 180/90/30 днів до закінчення терміну, забезпечуйте коректний NTP усюди та впроваджуйте Locally Significant Certificates (LSC) або оновлення обладнання завчасно.'
      }
    },
    {
      title: 'AP magazynowe odkrywają WLC, lecz zapętlają się na błędzie DTLS Handshake po zaniku zasilania',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po pracach serwisowych przy UPS w hali logistycznej (`Site-L02`) 18 starszych AP Catalyst 2802I/3802I nie potrafi ponownie dołączyć do `C9800-40-WLC` (`10.240.10.20`). Nowsze AP C9120AX w tym samym VLAN dołączyły poprawnie.',
        reportedTopology:
          '`Annex APs (VLAN 220, 10.240.220.0/24)` -> `L02-ACC02` -> WAN -> `C9800-40-WLC (10.240.10.20)` & `NTP 10.240.1.250`.',
        initialConstraints:
          'Nie wyłączaj szyfrowania DTLS dla ruchu sterującego CAPWAP; ustal, dlaczego uzgadnianie X.509 kończy się błędem dokładnie po zaniku zasilania.'
      },
      stage2Probes: {
        'wifi157-probe-wlc-join-stats': {
          label: 'Sprawdź `show wireless stats ap join summary` oraz `show ap join stats detail <mac>` na `C9800-40-WLC`',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): faza Discovery kończy się sukcesem, a następnie DTLS odrzuca certyfikat AP z powodem `certificate_expired`. Teraz obowiązkowe są dwa sprawdzenia: realny zegar WLC/AP (`NTP`) ORAZ data wygaśnięcia MIC.'
        },
        'wifi157-probe-clock-ntp': {
          label: 'Zweryfikuj `show clock`, `show ntp status` oraz `show crypto pki certificates` na WLC i wadliwym AP',
          analysis:
            'Przyczyna główna wysokiej jakości (+2 min MTTR): zegar WLC jest dokładny (`2026-12-19`). AP 2802I nie mają sprzętowego RTC i po zdarzeniu UPS uruchomiły się z **rzeczywiście wygasłym 10-letnim MIC** (`2026-04-12`). Wcześniej pozostawały połączone w RAM wyłącznie dlatego, że nie restartowały się od kwietnia 2026 r.! (W IOS-XE WLC sprawdza także politykę `cert-expiry-ignore` oraz opcje LSC.)'
        },
        'wifi157-probe-ping-mtu': {
          label: 'Uruchom rozszerzony ping z payloadem 1400 B z `L02-ACC02` do `10.240.10.20`',
          analysis:
            'Test o niskiej wartości (+6 min MTTR): łączność transportowa jest zdrowa, a nowsze C9120AX dołączyły w dokładnie tej samej podsieci. Logi certyfikatów DTLS wskazują wprost na ważność X.509.'
        }
      },
      stage3Hypotheses: {
        'wifi157-hyp-1': {
          label: 'Starsze AP 2802I/3802I posiadają wygasłe 10-letnie certyfikaty MIC (`NotAfter 2026-04-12`); po reboocie przez UPS, który wyczyścił aktywne sesje DTLS, `C9800-40-WLC` (zsynchronizowany przez NTP do `2026-12-19`) odrzucił ich handshake DTLS z `certificate_expired`.',
          feedback:
            'Potwierdzone przez alert DTLS 45 na WLC, stan synchronizacji NTP oraz `show crypto pki certificates` z `end 2026-04-12`, podczas gdy nowsze C9120AX z ważnymi MIC dołączyły od razu.'
        },
        'wifi157-hyp-2': {
          label: 'Podczas przełączenia UPS przestał działać DHCP Option 43 w `VLAN 220`.',
          feedback:
            'Obalone: `show wireless stats ap join detail` dowodzi ukończenia fazy Discovery, a nowsze AP w `VLAN 220` dołączyły poprawnie.'
        },
        'wifi157-hyp-3': {
          label: 'Serwer NTP dla WLC cofnął czas do `2010`, wywołując błędy `not_yet_valid`.',
          feedback:
            'Obalone: `show ntp status` potwierdza synchronizację WLC ze stratum 3 na `2026-12-19`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi157-act-safe': {
            label: 'Aby pilnie i tymczasowo przywrócić usługę, wprowadź ograniczoną czasowo zmianę włączającą `cert-expiry-ignore mic` w `ap auth-list` / `wireless management trustpoint` (zgodnie z biuletynem Cisco o wygasaniu MIC) wyłącznie po akceptacji CAB, od razu potwierdź join, a następnie zmigruj dotknięte AP na certyfikaty PKI Locally Significant Certificates (LSC) lub zaplanuj wymianę sprzętu.',
            feedback:
              'Poprawna kontrolowana naprawa: stosuje oficjalne obejście Cisco dla wygasłych MIC przy zachowaniu aktywnego szyfrowania DTLS i planowaniu docelowego LSC lub wymiany sprzętu.'
          },
          'wifi157-act-wlc-clock': {
            label: 'Ręcznie cofnij zegar Catalyst 9800 WLC do `2025-01-01` i trwale wyłącz NTP.',
            feedback:
              'Niebezpieczny antywzorzec: psuje RADIUS/ISE TLS, spójność audytu syslog, telemetrię Catalyst Center oraz certyfikaty administracyjne SAML/HTTPS.'
          },
          'wifi157-act-disable-dtls': {
            label: 'Wyłącz DTLS w płaszczyźnie sterującej CAPWAP na całym WLC.',
            feedback:
              'Narusza politykę bezpieczeństwa (ponadto IOS-XE nie dopuszcza nieszyfrowanego control plane CAPWAP dla uwierzytelniania AP). Nigdy nie omijaj DTLS.'
          }
        },
        preconditions: [
          'Potwierdź dokładne zachowanie Cisco Field Notice / wersji IOS-XE dla `ap cert-expiry-ignore mic` na Catalyst 9800 (`17.12.x`). Uwaga: `cert-expiry-ignore` tłumi jedynie sprawdzanie daty ważności i nie osłabia negocjacji szyfrów DTLS.',
          'Udokumentuj zgłoszenie wyjątku CAB, listę dotkniętych modeli AP oraz termin wyłączenia `cert-expiry-ignore` po wdrożeniu LSC lub wymianie AP.'
        ],
        riskWarning:
          'NIE cofaj zegara systemowego WLC w celu obejścia wygasłych MIC AP — wywoła to awarie w ISE EAP/TLS, Smart Licensing oraz zarządzaniu SNMPv3/HTTPS. Pamiętaj też, że `cert-expiry-ignore mic` zwiększa ryzyko nadużycia wycofanego sprzętu AP bez list autoryzacji MAC.',
        preventionSummary:
          'Monitoruj daty `NotAfter` certyfikatów MIC AP w alertach CMDB/Catalyst Center na 180/90/30 dni przed wygaśnięciem, wymuszaj poprawny NTP w całej sieci i wdrażaj Locally Significant Certificates (LSC) lub odświeżanie sprzętu z wyprzedzeniem.'
      }
    }
  );

  // 158
  reg(
    'wifi-sim-ap-bootloop-image-mismatch',
    {
      title: 'AP C9120AX потрапляють у цикл завантаження/перезавантаження після оновлення WLC до IOS-XE 17.12.4',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час суботнього вікна обслуговування `C9800-40-WLC` оновили з `17.6.5` до `17.12.4`. AP у корпусі Building 2 (`C9120AXI-E`) циклічно приєднуються на ~90 секунд, зазнають збою завантаження образу, відключаються та перезавантажуються. AP C9130AX у Building 1 працюють нормально.',
        reportedTopology:
          '`C9800-40-WLC (17.12.4, WMI 10.240.10.20)` -> `WAN 50 Mbps` -> `B2-ACC01 (12x C9120AXI-E, 10.240.230.0/24)`.',
        initialConstraints:
          'Не відкочуйте весь WLC до встановлення причини, чому лише AP C9120AX у Building 2 не можуть оновити образи.'
      },
      stage2Probes: {
        'wifi158-probe-ap-flash': {
          label: 'Перевірити `show ap image`, `show flash:` та консольний лог завантаження на циклічній AP (`AP-B2-03`)',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): на AP зберігаються два старі образи загалом ~226 MB плюс логи, залишаючи вільними лише 11 MB — цього недостатньо, щоб розпакувати ~128 MB образ `ap1g7` `17.12.4` під час завантаження CAPWAP!'
        },
        'wifi158-probe-wlc-predownload': {
          label: 'Перевірити на WLC `show ap image summary` та `show wireless stats ap join detail` для AP-B2-03',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): WLC фіксує `Predownload: FAILED (Insufficient Memory/Flash)`, а одночасні повтори посилюють перевантаження WAN.'
        },
        'wifi158-probe-cdp-power': {
          label: 'Перевірити бюджет потужності PoE на `B2-ACC01` командою `show power inline`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): запасу PoE+ більш ніж достатньо; перезавантаження явно спричинене збоєм завантаження образу CAPWAP, а не просіданням живлення.'
        }
      },
      stage3Hypotheses: {
        'wifi158-hyp-1': {
          label: 'AP `C9120AXI-E` у Building 2 зберегли зайві старі резервні образи у flash (лише ~11 MB вільно), що блокує завантаження образу `ap1g7` `17.12.4` і викликає постійні цикли завантаження/перезавантаження CAPWAP.',
          feedback:
            'Підтверджено обома джерелами: `show flash:` на AP (`11 MB free`, потрібно `~128 MB`) і `show ap image summary` на WLC (`Predownload: FAILED (Insufficient Memory/Flash)`).'
        },
        'wifi158-hyp-2': {
          label: 'Cisco повністю прибрала підтримку `C9120AXI-E` в IOS-XE `17.12.4`.',
          feedback:
            'Спростовано: `C9120AXI-E` підтримується в `17.12.4`; збій викликаний вичерпанням локальної flash-памʼяті під час завантаження `ap1g7`.'
        },
        'wifi158-hyp-3': {
          label: 'Комутатор доступу `B2-ACC01` у Building 2 вичерпав бюджет PoE після оновлення.',
          feedback:
            'Спростовано: `show power inline` показує 442 W вільного резерву на `B2-ACC01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi158-act-safe': {
            label: 'Увімкніть поетапне оновлення AP (`ap upgrade staggered`), щоб обмежити паралельні завантаження через WAN, видаліть застарілі резервні образи (`ap name <ap> clear image` / `test capwap` або `delete /force` для `17.3.8` на AP), перевірте вільний простір у flash та виконайте контрольований predownload + swap спершу на 1 пілотній AP перед рештою 11.',
            feedback:
              'Правильне детерміноване рішення: безпечно вивільняє flash, запобігає шторму повторних завантажень через WAN і перевіряє запуск `17.12.4` спочатку на одній пілотній AP.'
          },
          'wifi158-act-format-flash': {
            label: 'Виконати `format flash:` на всіх 12 AP одночасно через WAN.',
            feedback:
              'Високий ризик окирпічити AP: форматування flash видаляє робочий образ відновлення `17.6.5` і загрожує застряганням AP у ROMMON у разі розриву WAN.'
          },
          'wifi158-act-poe-bounce': {
            label: 'Кожні 2 хвилини перезапускати PoE на всіх 12 портах одночасно, доки AP не приєднаються.',
            feedback:
              'Погіршує збій: перериває будь-який активний запис у flash і не видаляє зайвий файл `17.3.8`, що займає 114 MB.'
          }
        },
        preconditions: [
          'Перевірте матрицю сумісності WLC для підтвердження підтримки `C9120AXI-E` на `17.12.4` та цілісність файлу `ap1g7` у `bootflash:` на WLC.',
          'Перевірте вільний простір щонайменше на одній пілотній AP перед видаленням ВИКЛЮЧНО неактивного резервного образу.'
        ],
        riskWarning:
          'Ніколи не видаляйте поточний робочий образ (`Primary`) і не запускайте `format flash:` віддалено — видаляйте лише застарілі невикористовувані каталоги/файли `Backup` або користуйтеся процедурами очищення `ap image` в IOS-XE.',
        preventionSummary:
          'За 48 годин до будь-якого вікна обслуговування WLC запускайте скрипт перевірки готовності, що контролює `free_flash` і завершення `ap image predownload` для кожної групи моделей AP, і завжди застосовуйте поетапне оновлення AP на WAN-майданчиках.'
      }
    },
    {
      title: 'AP C9120AX wpadają w pętlę pobierania/restartu po aktualizacji WLC do IOS-XE 17.12.4',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas sobotniego okna serwisowego `C9800-40-WLC` zaktualizowano z `17.6.5` do `17.12.4`. AP w budynku Building 2 (`C9120AXI-E`) wielokrotnie dołączają na ~90 sekund, nie mogą pobrać obrazu, rozłączają się i restartują. AP C9130AX w Building 1 działają prawidłowo.',
        reportedTopology:
          '`C9800-40-WLC (17.12.4, WMI 10.240.10.20)` -> `WAN 50 Mbps` -> `B2-ACC01 (12x C9120AXI-E, 10.240.230.0/24)`.',
        initialConstraints:
          'Nie rób downgrade’u całego WLC przed wyjaśnieniem, dlaczego wyłącznie AP C9120AX w Building 2 nie potrafią podmienić obrazów.'
      },
      stage2Probes: {
        'wifi158-probe-ap-flash': {
          label: 'Sprawdź `show ap image`, `show flash:` oraz konsolowy log startu na zapętlonym AP (`AP-B2-03`)',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): AP przechowuje dwa wcześniejsze obrazy o łącznym rozmiarze ~226 MB plus logi, pozostawiając tylko 11 MB wolnego miejsca — za mało na rozpakowanie obrazu `ap1g7` `17.12.4` (~128 MB) podczas pobierania CAPWAP!'
        },
        'wifi158-probe-wlc-predownload': {
          label: 'Sprawdź na WLC `show ap image summary` i `show wireless stats ap join detail` dla AP-B2-03',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): WLC zapisuje `Predownload: FAILED (Insufficient Memory/Flash)`, a równoczesne ponowienia pogłębiają przeciążenie łącza WAN.'
        },
        'wifi158-probe-cdp-power': {
          label: 'Zweryfikuj budżet mocy PoE na `B2-ACC01` poleceniem `show power inline`',
          analysis:
            'Test o niskiej wartości (+6 min MTTR): jest duży zapas mocy PoE+; restart wywołuje wprost nieudane pobieranie obrazu CAPWAP, a nie spadki zasilania.'
        }
      },
      stage3Hypotheses: {
        'wifi158-hyp-1': {
          label: 'AP `C9120AXI-E` w Building 2 zachowały nieaktualne obrazy zapasowe w flash (tylko ~11 MB wolnego miejsca), co uniemożliwia pobranie obrazu `ap1g7` `17.12.4` i wywołuje pętlę pobierania/restartu CAPWAP.',
          feedback:
            'Potwierdzone przez `show flash:` na AP (`11 MB free`, wymagane `~128 MB`) oraz `show ap image summary` na WLC (`Predownload: FAILED (Insufficient Memory/Flash)`).'
        },
        'wifi158-hyp-2': {
          label: 'Cisco całkowicie usunęło wsparcie dla `C9120AXI-E` w IOS-XE `17.12.4`.',
          feedback:
            'Obalone: `C9120AXI-E` jest wspierany w `17.12.4`; awarię powoduje wyczerpanie lokalnej pamięci flash przy pobieraniu `ap1g7`.'
        },
        'wifi158-hyp-3': {
          label: 'Przełącznik dostępowy `B2-ACC01` w Building 2 wyczerpał budżet PoE po aktualizacji.',
          feedback:
            'Obalone: `show power inline` pokazuje 442 W wolnego zapasu na `B2-ACC01`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi158-act-safe': {
            label: 'Użyj etapowej aktualizacji AP (`ap upgrade staggered`), aby ograniczyć jednoczesne transfery WAN, usuń zbędne obrazy zapasowe (`ap name <ap> clear image` / `test capwap` lub `delete /force` pliku `17.3.8` na AP), zweryfikuj wolne miejsce w flash i wykonaj kontrolowany predownload + swap najpierw na 1 pilotażowym AP przed pozostałymi 11.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: bezpiecznie odzyskuje pamięć flash, zapobiega burzy ponowień w WAN i weryfikuje start `17.12.4` najpierw na jednym pilotażowym AP.'
          },
          'wifi158-act-format-flash': {
            label: 'Uruchom `format flash:` równocześnie na wszystkich 12 AP przez WAN.',
            feedback:
              'Wysokie ryzyko uceglenia: formatowanie flash usuwa działający obraz odzyskiwania `17.6.5` i grozi zatrzymaniem AP w ROMMON przy utracie WAN.'
          },
          'wifi158-act-poe-bounce': {
            label: 'Co 2 minuty resetuj PoE na wszystkich 12 portach naraz, aż AP dołączą.',
            feedback:
              'Pogarsza awarię: przerywa trwający zapis do flash i nie usuwa osieroconego pliku `17.3.8` zajmującego 114 MB.'
          }
        },
        preconditions: [
          'Sprawdź macierz kompatybilności WLC potwierdzającą wsparcie `C9120AXI-E` w `17.12.4` oraz integralność pliku `ap1g7` w `bootflash:` WLC.',
          'Sprawdź wolną przestrzeń na co najmniej jednym pilotażowym AP przed usunięciem WYŁĄCZNIE nieaktywnego obrazu zapasowego.'
        ],
        riskWarning:
          'Nigdy nie usuwaj aktualnie działającego obrazu (`Primary`) ani nie uruchamiaj zdalnie `format flash:` — usuwaj wyłącznie nieużywane przestarzałe pliki/katalogi `Backup` lub korzystaj z procedur czyszczenia `ap image` w IOS-XE.',
        preventionSummary:
          'Na 48 godzin przed oknem aktualizacji WLC uruchamiaj skrypt gotowości sprawdzający `free_flash` oraz ukończenie `ap image predownload` dla każdej grupy modeli AP i zawsze stosuj etapowe aktualizacje AP w lokalizacjach WAN.'
      }
    }
  );

  // 159
  reg(
    'wifi-sim-capwap-mtu-frag-blackhole',
    {
      title: 'AP віддаленої філії нормально приєднуються до WLC, але користувачі ловлять таймаут на сторінках TLS і великих файлах',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після заміни операторського CPE MPLS/IPsec у філії `FR-S04` AP залишаються `Registered` на `C9800-40-WLC` (Policy Profile із центральною комутацією), а користувачі проходять DNS, ping (`64B`) і SSH — проте сайти HTTPS зависають на рукостисканні TLS Certificate, а копіювання SMB зупиняється на 0%.',
        reportedTopology:
          '`Client (MTU 1500)` -> `AP-FR04` -> `CAPWAP Data Tunnel (UDP 5247)` -> `IPsec WAN CPE (MTU 1400)` -> `C9800-40-WLC (WMI 10.240.10.20)`.',
        initialConstraints:
          'Не перемикайте філію `FR-S04` на локальну комутацію FlexConnect без погодження змін безпеки та зон міжмережевого екрана; виправте наявний шлях CAPWAP.'
      },
      stage2Probes: {
        'wifi159-probe-df-ping': {
          label: 'Виконати серію ICMP із прапорцем DF від AP-FR04 (або SVI комутатора доступу) до `10.240.10.20` розміром 1300–1500 B',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): новий операторський IPsec CPE обмежує MTU шляху приблизно до `1372 B` ТА блокує ICMPv4 Type 3 Code 4 (`Fragmentation Needed`), створюючи класичну чорну діру PMTUD усередині CAPWAP Data UDP `5247`!'
        },
        'wifi159-probe-ap-mtu': {
          label: 'Перевірити path MTU CAPWAP на AP і параметр `capwap path-mtu` в AP Join Profile на WLC',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): оскільки нова політика екрана CPE фільтрує ICMP Type 3 Code 4, CAPWAP PMTUD і далі вважає, що `1485 B` проходить успішно. Зовнішні заголовки IP+UDP+CAPWAP (~36–44 B, ще більше з DTLS) перевищують `1372 B` і мовчки відкидаються.'
        },
        'wifi159-probe-rf-noise': {
          label: 'Перевірити SNR на 5 GHz і co-channel інтерференцію на `FR-S04`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): чистий RF-ефір не може пояснити детерміновану втрату пакетів, що строго залежить від розміру (`> 1372 B`).'
        }
      },
      stage3Hypotheses: {
        'wifi159-hyp-1': {
          label: 'Новий IPsec CPE обмежує MTU шляху WAN (~1372 B) і блокує ICMP Type 3 Code 4 (`Fragmentation Needed`), через що CAPWAP PMTUD утримує MTU 1485 B і мовчки відкидає великі кадри даних (сертифікати TLS, SMB), поки малі keepalive проходять.',
          feedback:
            'Підтверджено тестом із DF-бітом (1300 B проходить, 1400 B мовчки губиться) і зависанням CAPWAP Path MTU на `1485 B`.'
        },
        'wifi159-hyp-2': {
          label: 'ISE блокує HTTPS-трафік за допомогою dACL після початкової автентифікації.',
          feedback:
            'Спростовано: DNS, ping і SSH проходять нормально, а тест із DF-бітом зривається на L3 безпосередньо до WLC WMI без жодного клієнтського трафіку.'
        },
        'wifi159-hyp-3': {
          label: 'Під час заміни CPE впала потужність радіомодулів AP, спричинивши втрати на 5 GHz.',
          feedback:
            'Спростовано: статистика RF показує низьку утилізацію (18%) і сильний SNR (31 dB), а втрати чітко корелюють із розміром кадру.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi159-act-safe': {
            label: 'Розблокувати ICMPv4 Type 3 Code 4 (`Fragmentation Needed`) / ICMPv6 Type 2 уздовж шляху WAN CPE, явно задати в AP Join Profile `FR-S04-JOIN` значення `capwap` MTU нижче перевіреної межі WAN (наприклад, 1300–1320 B із запасом під DTLS і зовнішні заголовки), застосувати TCP MSS clamping на маршрутизованому клієнтському інтерфейсі (~1260 B) та повторно перевірити великі передачі TLS/SMB.',
            feedback:
              'Правильне детерміноване рішення: усуває проблему сигналізації PMTUD і підганяє розмір зовнішніх кадрів CAPWAP без відмови від архітектури центральної комутації.'
          },
          'wifi159-act-ignore-mtu': {
            label: 'Уручну змінити MTU мережевої карти клієнтських ноутбуків на 1000 байт через PowerShell.',
            feedback:
              'Нежиттєздатний обхідний шлях: ламає роботу BYOD, мобільних пристроїв і принтерів, залишаючи чорну діру WAN PMTUD неусуненою.'
          },
          'wifi159-act-allow-all-icmp': {
            label: 'Замінити всю політику міжмережевого екрана філії правилом `permit ip any any`.',
            feedback:
              'Серйозне порушення безпеки: потрібні лише конкретні типи ICMP для PMTUD (`unreachable` / `packet-too-big`), а не вимкнення всіх контролів.'
          }
        },
        preconditions: [
          'Перевірте точний зовнішній path MTU бінарним пошуком із DF-бітом на ОБОХ каналах WAN — основному й резервному (широкосмуговий IPsec часто має менший MTU, ніж MPLS).',
          'Памʼятайте, що ввімкнення DTLS для CAPWAP Data додає накладні витрати заголовків/IV/MAC поверх звичайного UDP+CAPWAP (~29–64 B залежно від шифру).'
        ],
        riskWarning:
          'Зміна налаштувань MTU тунелю `capwap` або `udp-port` в AP Join Profile може ненадовго скинути/перевстановити сесії CAPWAP для AP, що використовують цей профіль; заплануйте коротке вікно робіт або спочатку перевірте на клоні профілю для однієї AP.',
        preventionSummary:
          'Включіть автоматизовані тести MTU із DF-бітом (1300/1400/1472/1500 B) і перевірку ICMPv4/v6 PMTUD до кожного чекліста заміни операторського CPE, а для філій із тісним IPsec MTU надавайте перевагу локальній комутації FlexConnect там, де дозволяє архітектура.'
      }
    },
    {
      title: 'AP w zdalnym oddziale normalnie dołączają do WLC, lecz użytkownicy mają timeout na stronach TLS i dużych plikach',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po wymianie operatorskiego CPE MPLS/IPsec w oddziale `FR-S04` AP pozostają `Registered` na `C9800-40-WLC` (Policy Profile z przełączaniem centralnym), a użytkownicy przechodzą DNS, ping (`64B`) i SSH — jednak strony HTTPS zawieszają się podczas TLS Certificate handshake, a kopiowanie SMB zatrzymuje się na 0%.',
        reportedTopology:
          '`Client (MTU 1500)` -> `AP-FR04` -> `CAPWAP Data Tunnel (UDP 5247)` -> `IPsec WAN CPE (MTU 1400)` -> `C9800-40-WLC (WMI 10.240.10.20)`.',
        initialConstraints:
          'Nie przełączaj oddziału `FR-S04` na lokalne przełączanie FlexConnect bez zatwierdzenia zmian stref bezpieczeństwa/zapory; napraw istniejącą ścieżkę CAPWAP.'
      },
      stage2Probes: {
        'wifi159-probe-df-ping': {
          label: 'Uruchom test ICMP z bitem DF z AP-FR04 (lub SVI przełącznika dostępowego) do `10.240.10.20` dla rozmiarów 1300–1500 B',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): nowy operatorski CPE IPsec ogranicza MTU ścieżki do ok. `1372 B` ORAZ wycina ICMPv4 Type 3 Code 4 (`Fragmentation Needed`), tworząc klasyczną czarną dziurę PMTUD wewnątrz CAPWAP Data UDP `5247`!'
        },
        'wifi159-probe-ap-mtu': {
          label: 'Sprawdź path MTU CAPWAP na AP i ustawienie `capwap path-mtu` w AP Join Profile na WLC',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): ponieważ nowa polityka zapory CPE filtruje ICMP Type 3 Code 4, CAPWAP PMTUD wciąż zakłada, że `1485 B` działa. Zewnętrzne nagłówki IP+UDP+CAPWAP (~36–44 B, więcej przy DTLS) przekraczają `1372 B` i są po cichu odrzucane.'
        },
        'wifi159-probe-rf-noise': {
          label: 'Sprawdź SNR na 5 GHz i interferencję współkanałową w `FR-S04`',
          analysis:
            'Test o niskiej wartości (+5 min MTTR): czyste środowisko RF nie tłumaczy deterministycznych strat ściśle skorelowanych z rozmiarem pakietu (`> 1372 B`).'
        }
      },
      stage3Hypotheses: {
        'wifi159-hyp-1': {
          label: 'Nowy CPE IPsec ogranicza MTU ścieżki WAN (~1372 B) i blokuje ICMP Type 3 Code 4 (`Fragmentation Needed`), przez co CAPWAP PMTUD utrzymuje MTU 1485 B i po cichu odrzuca duże ramki danych (certyfikaty TLS, SMB), podczas gdy małe keepalive przechodzą.',
          feedback:
            'Potwierdzone testem DF-bit (1300 B przechodzi, 1400 B ginie bez komunikatu) oraz CAPWAP Path MTU utkniętym na `1485 B`.'
        },
        'wifi159-hyp-2': {
          label: 'ISE blokuje ruch HTTPS za pomocą dACL po wstępnym uwierzytelnieniu.',
          feedback:
            'Obalone: DNS, ping i SSH działają, a test DF-bit kończy się porażką na L3 wprost do WLC WMI bez udziału ruchu klientów.'
        },
        'wifi159-hyp-3': {
          label: 'Podczas wymiany CPE spadła moc nadawania AP, powodując straty na 5 GHz.',
          feedback:
            'Obalone: statystyki RF pokazują niską utylizację (18%) i wysoki SNR (31 dB), a straty ściśle zależą od rozmiaru ramki.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi159-act-safe': {
            label: 'Odblokuj ICMPv4 Type 3 Code 4 (`Fragmentation Needed`) / ICMPv6 Type 2 na ścieżce WAN CPE, jawnie ustaw w AP Join Profile `FR-S04-JOIN` wartość `capwap` MTU poniżej zweryfikowanego limitu WAN (np. 1300–1320 B z zapasem na DTLS i nagłówki zewnętrzne), włącz TCP MSS clamping na routowanym interfejsie klienckim (~1260 B) i ponownie przetestuj duże transfery TLS/SMB.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: naprawia sygnalizację PMTUD oraz rozmiar ramek zewnętrznych CAPWAP bez rezygnacji z centralnego przełączania.'
          },
          'wifi159-act-ignore-mtu': {
            label: 'Ręcznie ustaw MTU kart sieciowych laptopów na 1000 bajtów przez PowerShell.',
            feedback:
              'Niezdatne do utrzymania obejście: psuje BYOD, urządzenia mobilne i drukarki, pozostawiając czarną dziurę WAN PMTUD.'
          },
          'wifi159-act-allow-all-icmp': {
            label: 'Zastąp całą politykę zapory oddziału regułą `permit ip any any`.',
            feedback:
              'Poważne naruszenie bezpieczeństwa: potrzebne są wyłącznie konkretne typy ICMP dla PMTUD (`unreachable` / `packet-too-big`), a nie wyłączanie kontroli bezpieczeństwa.'
          }
        },
        preconditions: [
          'Zweryfikuj dokładne zewnętrzne path MTU wyszukiwaniem binarnym z DF-bit na OBU łączach WAN — podstawowym i zapasowym (łączność IPsec po łączu szerokopasmowym miewa mniejsze MTU niż MPLS).',
          'Pamiętaj, że włączenie DTLS dla CAPWAP Data dodaje narzut nagłówka/IV/MAC ponad zwykłe UDP+CAPWAP (~29–64 B w zależności od szyfru).'
        ],
        riskWarning:
          'Zmiana ustawień MTU tunelu `capwap` lub parametrów `udp-port` w AP Join Profile może na krótko zresetować/zestawić ponownie sesje CAPWAP dla AP korzystających z tego profilu; zaplanuj krótkie okno lub przetestuj najpierw na klonie profilu dla jednego AP.',
        preventionSummary:
          'Wbuduj automatyczne testy DF-bit MTU (1300/1400/1472/1500 B) i weryfikację ICMPv4/v6 PMTUD w każdą listę kontrolną wymiany operatorskiego CPE, a w oddziałach o ciasnym MTU IPsec rozważ lokalne przełączanie FlexConnect, jeśli pozwala architektura.'
      }
    }
  );

  // 160
  reg(
    'wifi-sim-ssid-missing-policy-tag',
    {
      title: 'Замінна AP чисто реєструється на C9800, але не транслює жодного корпоративного SSID',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Виїзний інженер замінив пошкоджену AP у конференц-залі Executive Conference Room 3B (`AP-HQ-3B-RMA`). Замінна AP відображається зеленим `Registered` на `C9800-40-WLC`, проте керівники повідомляють, що Wi-Fi у кімнаті 3B зник, тоді як сусідня 3A працює нормально.',
        reportedTopology:
          '`AP-HQ-3B-RMA (MAC cc33.dd44.ee55)` -> `C9800-40-WLC (10.240.10.20)` -> очікувані теги: `CORP-POLICY-TAG`, `HQ-FL3-SITE-TAG`, `HQ-RF-TAG`.',
        initialConstraints:
          'НЕ додавайте `CORP-WLAN` до `default-policy-tag`, інакше корпоративні SSID почнуть транслюватися на непідготовлених AP на складі чи стенді.'
      },
      stage2Probes: {
        'wifi160-probe-ap-tag-summary': {
          label: 'Перевірити призначені теги Policy/Site/RF та активні WLAN на `AP-HQ-3B-RMA` порівняно із сусідньою `AP-HQ-3A`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): замінна RMA AP приєдналася з новим Base Radio MAC (`cc33.dd44.ee55`), якого немає у статичній таблиці тегів `ap <mac>`, тому C9800 переніс її в `default-policy-tag` (навмисно порожній), і вона транслює нуль SSID!'
        },
        'wifi160-probe-dot11-admin': {
          label: 'Перевірити робочий стан радіомодуля та привʼязку `Policy Tag -> WLAN` на `C9800-40-WLC`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): радіомодулі фізично UP — лише відсутність привʼязки тегів не дає зʼявитися BSSID для WLAN.'
        },
        'wifi160-probe-switchport': {
          label: 'Перевірити VLAN порту доступу та помилки транку на `HQ-ACC03`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): порт комутатора справний, і AP уже `Registered` на WLC. Кабель на L1/L2 не пояснює порожній `default-policy-tag`.'
        }
      },
      stage3Hypotheses: {
        'wifi160-hyp-1': {
          label: 'RMA AP приєдналася з непривʼязаним Base Radio MAC (`cc33.dd44.ee55`), через що C9800 помістив її в порожній `default-policy-tag` замість `HQ-FL3-POLICY-TAG`, тому транслюється 0 WLAN.',
          feedback:
            'Підтверджено `show ap tag summary`: `AP-HQ-3A` має `HQ-FL3-POLICY-TAG`, тоді як `AP-HQ-3B-RMA` перебуває в `default-policy-tag` із 0 WLAN.'
        },
        'wifi160-hyp-2': {
          label: 'Радіомодуль 5 GHz на AP не пройшов апаратний POST і вимкнувся.',
          feedback:
            'Спростовано: `show ap name AP-HQ-3B-RMA config dot11 5ghz` підтверджує Admin Enabled / Oper UP.'
        },
        'wifi160-hyp-3': {
          label: 'WLAN `CORP-WIFI` глобально вимкнений на `C9800-40-WLC`.',
          feedback:
            'Спростовано: сусідня `AP-HQ-3A` активно транслює `CORP-WIFI` і `GUEST-WIFI`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi160-act-safe': {
            label: 'Явно привʼяжіть Base Radio MAC замінної RMA AP (`cc33.dd44.ee55`) до `HQ-FL3-POLICY-TAG`, `HQ-FL3-SITE-TAG` і `HQ-RF-TAG` (та видаліть старий неактивний запис MAC), памʼятаючи, що зміна Policy/Site Tag спричинить коротке перепідключення CAPWAP лише для цієї однієї AP.',
            feedback:
              'Правильне детерміноване рішення: відновлює WLAN у кімнаті 3B і зберігає `default-policy-tag` безпечно порожнім для майбутніх неавторизованих чи тестових AP.'
          },
          'wifi160-act-pollute-default': {
            label: 'Додати `CORP-WIFI` і `GUEST-WIFI` безпосередньо в `default-policy-tag`.',
            feedback:
              'Порушує обмеження та гігієну безпеки: розкриває корпоративні SSID на кожній щойно підключеній, нетегованій або тестовій AP у всій мережі.'
          },
          'wifi160-act-reboot-wlc': {
            label: 'Перезавантажити `C9800-40-WLC`, щоб він перечитав імʼя замінної AP.',
            feedback:
              'Непотрібний серйозний збій: привʼязка тегів використовує Base Radio MAC (не hostname), тому перезавантаження WLC покладе весь кампус і нічого не виправить.'
          }
        },
        preconditions: [
          'Перевірте Base Radio MAC замінної AP (не Ethernet MAC!) через `show ap summary` перед налаштуванням `ap <mac>`.',
          'Звірте трійку тегів сусідньої AP (`AP-HQ-3A`), щоб кімната 3B відповідала політикам, типу сайту (central/flex) і RF-профілю 3-го поверху.'
        ],
        riskWarning:
          'Призначення нового `policy-tag` або `site-tag` примусово виконує відключення/повторне приєднання CAPWAP однієї AP (~20–45 секунд). Переконайтеся, що команда націлена строго на замінний MAC (`cc33.dd44.ee55`).',
        preventionSummary:
          'Вбудуйте призначення тегів Catalyst 9800 (Policy/Site/RF) у регламент заміни RMA та автоматизуйте перевірку через API/Catalyst Center, щоб жодна продакшн AP не залишалася в `default-policy-tag`.'
      }
    },
    {
      title: 'Zastępczy AP czysto rejestruje się na C9800, lecz nie rozgłasza żadnego firmowego SSID',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Technik wymienił uszkodzony AP w sali konferencyjnej Executive Conference Room 3B (`AP-HQ-3B-RMA`). Nowy AP widnieje na zielono jako `Registered` na `C9800-40-WLC`, lecz kadra zarządzająca zgłasza brak Wi-Fi w sali 3B, podczas gdy sąsiednia sala 3A działa prawidłowo.',
        reportedTopology:
          '`AP-HQ-3B-RMA (MAC cc33.dd44.ee55)` -> `C9800-40-WLC (10.240.10.20)` -> oczekiwane tagi: `CORP-POLICY-TAG`, `HQ-FL3-SITE-TAG`, `HQ-RF-TAG`.',
        initialConstraints:
          'NIE dodawaj `CORP-WLAN` do `default-policy-tag`, ponieważ rozgłosiłoby to korporacyjne SSID na nieskonfigurowanych AP w magazynie lub na stanowisku testowym.'
      },
      stage2Probes: {
        'wifi160-probe-ap-tag-summary': {
          label: 'Sprawdź przypisane tagi Policy/Site/RF oraz aktywne WLAN na `AP-HQ-3B-RMA` w porównaniu z sąsiednim `AP-HQ-3A`',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): AP z wymiany RMA dołączył z nowym Base Radio MAC (`cc33.dd44.ee55`), nieobecnym w statycznej tabeli tagów `ap <mac>`, więc C9800 umieścił go w `default-policy-tag` (celowo pustym), przez co nie rozgłasza żadnego SSID!'
        },
        'wifi160-probe-dot11-admin': {
          label: 'Zweryfikuj stan operacyjny radia i mapowanie `Policy Tag -> WLAN` na `C9800-40-WLC`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): radia są fizycznie UP — jedynie brak mapowania tagu blokuje utworzenie BSSID dla WLAN.'
        },
        'wifi160-probe-switchport': {
          label: 'Sprawdź VLAN portu dostępowego i błędy trunka na `HQ-ACC03`',
          analysis:
            'Test o niskiej wartości (+5 min MTTR): port przełącznika jest sprawny, a AP już widnieje jako `Registered` na WLC. Okablowanie L1/L2 nie wyjaśnia pustego `default-policy-tag`.'
        }
      },
      stage3Hypotheses: {
        'wifi160-hyp-1': {
          label: 'Zastępczy AP dołączył z niezmapowanym Base Radio MAC (`cc33.dd44.ee55`), przez co C9800 przypisał go do pustego `default-policy-tag` zamiast `HQ-FL3-POLICY-TAG`, skutkując 0 rozgłaszanych WLAN.',
          feedback:
            'Potwierdzone przez `show ap tag summary`: `AP-HQ-3A` ma `HQ-FL3-POLICY-TAG`, a `AP-HQ-3B-RMA` znajduje się w `default-policy-tag` z 0 WLAN.'
        },
        'wifi160-hyp-2': {
          label: 'Radio 5 GHz w AP nie przeszło sprzętowego POST i wyłączyło się.',
          feedback:
            'Obalone: `show ap name AP-HQ-3B-RMA config dot11 5ghz` potwierdza Admin Enabled / Oper UP.'
        },
        'wifi160-hyp-3': {
          label: 'WLAN `CORP-WIFI` jest globalnie wyłączony na `C9800-40-WLC`.',
          feedback:
            'Obalone: sąsiedni `AP-HQ-3A` aktywnie rozgłasza `CORP-WIFI` i `GUEST-WIFI`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi160-act-safe': {
            label: 'Jawnie przypisz Base Radio MAC zastępczego AP (`cc33.dd44.ee55`) do `HQ-FL3-POLICY-TAG`, `HQ-FL3-SITE-TAG` i `HQ-RF-TAG` (oraz usuń stary martwy wpis MAC), mając na uwadze, że zmiana Policy/Site Tag wywoła krótki ponowny CAPWAP join wyłącznie dla tego jednego AP.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: przywraca sieci WLAN w sali 3B przy zachowaniu bezpiecznie pustego `default-policy-tag` dla przyszłych obcych/testowych AP.'
          },
          'wifi160-act-pollute-default': {
            label: 'Dodaj `CORP-WIFI` i `GUEST-WIFI` bezpośrednio do `default-policy-tag`.',
            feedback:
              'Narusza ograniczenia i higienę bezpieczeństwa: ujawnia firmowe SSID na każdym nowo podłączonym, nieotagowanym lub testowym AP w organizacji.'
          },
          'wifi160-act-reboot-wlc': {
            label: 'Zrestartuj `C9800-40-WLC`, aby ponownie wczytał nazwę zastępczego AP.',
            feedback:
              'Poważna zbędna awaria: przypisania tagów używają Base Radio MAC (nie nazwy hosta), więc restart WLC rozłączy cały kampus bez rozwiązania problemu.'
          }
        },
        preconditions: [
          'Zweryfikuj Base Radio MAC zastępczego AP (nie adres Ethernet MAC!) przez `show ap summary` przed wprowadzeniem konfiguracji `ap <mac>`.',
          'Potwierdź trójkę tagów sąsiedniego AP (`AP-HQ-3A`), aby sala 3B odpowiadała polityce, typowi lokalizacji (central/flex) i profilowi RF 3. piętra.'
        ],
        riskWarning:
          'Przypisanie nowego `policy-tag` lub `site-tag` wymusza krótkie rozłączenie/ponowne dołączenie CAPWAP pojedynczego AP (~20–45 sekund). Upewnij się, że zmiana dotyczy wyłącznie MAC urządzenia z wymiany (`cc33.dd44.ee55`).',
        preventionSummary:
          'Wpisz przypisywanie tagów Catalyst 9800 (Policy/Site/RF) do runbooka wymiany RMA oraz zautomatyzuj kontrolę przez API/Catalyst Center sprawdzającą, że żaden produkcyjny AP nie pozostaje w `default-policy-tag`.'
      }
    }
  );

  // 161
  reg(
    'wifi-sim-assoc-reject-rates-pmf',
    {
      title: 'Старі сканери Zebra та IoT-принтери не проходять Association одразу після посилення безпеки Wi-Fi 6E',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Одразу після того, як інженери безпеки посилили WLAN `OPS-IOT`, увімкнувши обовʼязковий PMF (`802.11w required`) і вимкнувши застарілі швидкості 802.11b/g/a `6/9/12 Mbps`, ноутбуки все ще підключаються, але 35 старіших терміналів Zebra MC9300/термопринтерів (`802.11n/ac`, лише WPA2) миттєво відпали з повідомленням "Unable to join network".',
        reportedTopology:
          '`Legacy Printers/Scanners (802.11n WPA2-AES, no PMF)` -> `C9130AX APs` -> `C9800-40-WLC (WLAN: OPS-IOT)`.',
        initialConstraints:
          'Не відкочуйте корпоративний WLAN співробітників (`CORP-WIFI`) із WPA3/PMF; ізолюйте та виправте `OPS-IOT` акуратно без відкриття нешифрованого трафіку.'
      },
      stage2Probes: {
        'wifi161-probe-ra-trace': {
          label: 'Запустити Conditional Debug / Radioactive Trace для MAC одного проблемного принтера (`00aa.11bb.22cc`)',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): Radioactive Trace доводить, що збій відбувається ДО 802.1X/PSK на етапі **802.11 Association**. RSN IE клієнта оголошує `MFPC=0, MFPR=0`, тоді як `OPS-IOT` вимагає `PMF Required (MFPR=1)`. Крім того, обовʼязкову базову швидкість `24 Mbps` слід звірити за даташитом пристроїв.'
        },
        'wifi161-probe-wlan-config': {
          label: 'Порівняти `show wlan name OPS-IOT` і базові швидкості RF-профілю 5 GHz/2.4 GHz',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): `PMF Required` безумовно відхиляє клієнтів без PMF, а вимкнення обовʼязкової швидкості `12 Mbps` може додатково ламати сумісність низькошвидкісних probe/ACK залежно від прошивки радіомодуля клієнта.'
        },
        'wifi161-probe-ise-live': {
          label: 'Пошукати MAC `00aa.11bb.22cc` у Cisco ISE Live Logs',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): оскільки AP/WLC відхилив саму 802.11 Association, запит до RADIUS/ISE узагалі не надходив! Якщо ISE Live Logs порожні, завжди запускайте RA Trace.'
        }
      },
      stage3Hypotheses: {
        'wifi161-hyp-1': {
          label: 'Зміна посилення безпеки встановила `PMF = Required` (і вимкнула швидкості 6/9/12 Mbps) на `OPS-IOT`, через що принтери/сканери з підтримкою лише WPA2 (`MFPC=0, MFPR=0`) відхиляються на етапі 802.11 Association ще до старту автентифікації.',
          feedback:
            'Підтверджено Radioactive Trace: клієнт не підтримує PMF (`MFPC=0`), що спричиняє відмову Association до будь-якого обміну з ISE/RADIUS.'
        },
        'wifi161-hyp-2': {
          label: 'ISE видалив групу ідентичності кінцевих точок із MAC-адресами принтерів.',
          feedback:
            'Спростовано: ISE Live Logs показують нуль запитів, тому що клієнти не пройшли навіть стадію 802.11 Association.'
        },
        'wifi161-hyp-3': {
          label: 'На сервері DHCP закінчилися IP-адреси у VLAN принтерів.',
          feedback:
            'Спростовано: клієнти не можуть асоціюватися з BSS, тому вони не надсилають DHCP Discover.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi161-act-safe': {
            label: 'Залишити `CORP-WIFI` на WPA3/PMF Required. На `OPS-IOT` (сегментований IoT VLAN/ACL) встановити `security pmf optional` (дозволяючи пристроям із PMF узгоджувати 802.11w і водночас пропускаючи застарілі), за потреби повернути `12 Mbps` як mandatory / `18, 24+` як supported згідно з даташитами принтерів (залишивши `1, 2, 5.5` вимкненими на 2.4 GHz) та перевірити один пілотний принтер.',
            feedback:
              'Правильний збалансований дизайн: захищає корпоративних користувачів за допомогою WPA3/PMF і зберігає роботу застарілих IoT-пристроїв у сегментованому VLAN до оновлення прошивки чи заліза.'
          },
          'wifi161-act-open-ssid': {
            label: 'Повністю прибрати шифрування WPA2 і перевести `OPS-IOT` на автентифікацію Open.',
            feedback:
              'Серйозний ризик безпеки: передає операційні дані у відкритому вигляді та відкриває тривіальну можливість підміни.'
          },
          'wifi161-act-reenable-1mbps': {
            label: 'Знову ввімкнути `1, 2, 5.5 Mbps` як обовʼязкові швидкості на всіх AP 2.4 GHz глобально.',
            feedback:
              'Глобально погіршує ефективність ефіру, примушуючи службові кадри до 1 Mbps; основний блокер тут — `PMF=Required` і перевірка сумісності з `12 Mbps`.'
          }
        },
        preconditions: [
          'Перевірте даташити конкретних застарілих клієнтів щодо підтримки 802.11w PMF (WPA2 проти WPA3) і мінімально необхідних швидкостей передачі (пороги залежать від чипсета та прошивки).',
          'Переконайтеся, що VLAN `OPS-IOT` суворо відмежований міжмережевим екраном від підмереж користувачів і серверів (сегментація за принципом найменших привілеїв) перед помʼякшенням PMF із Required до Optional.'
        ],
        riskWarning:
          'Зміна параметрів безпеки `wlan` (`pmf` / `wpa3`) ненадовго розриває активні сесії всіх клієнтів, підключених до `OPS-IOT`. Не чіпайте `CORP-WIFI`.',
        preventionSummary:
          'Підтримуйте окрему матрицю сумісності клієнтських суплікантів IoT/OT (PMF, WPA3, 802.11r, мінімальні швидкості) і тестуйте зміни посилення безпеки на тестовому SSID перед впровадженням у продакшн.'
      }
    },
    {
      title: 'Starsze skanery Zebra i drukarki IoT nie przechodzą Association zaraz po utwardzeniu bezpieczeństwa Wi-Fi 6E',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Natychmiast po utwardzeniu WLAN `OPS-IOT` przez zespół bezpieczeństwa (włączenie obowiązkowego PMF `802.11w required` i wyłączenie starszych prędkości 802.11b/g/a `6/9/12 Mbps`) laptopy nadal się łączą, lecz 35 starszych terminali Zebra MC9300/drukarek termicznych (`802.11n/ac`, tylko WPA2) od razu odpadło z błędem "Unable to join network".',
        reportedTopology:
          '`Legacy Printers/Scanners (802.11n WPA2-AES, no PMF)` -> `C9130AX APs` -> `C9800-40-WLC (WLAN: OPS-IOT)`.',
        initialConstraints:
          'Nie wycofuj WPA3/PMF z korporacyjnego WLAN pracowników (`CORP-WIFI`); odizoluj i napraw `OPS-IOT` bez wprowadzania nieszyfrowanego ruchu.'
      },
      stage2Probes: {
        'wifi161-probe-ra-trace': {
          label: 'Uruchom Conditional Debug / Radioactive Trace dla MAC jednej wadliwej drukarki (`00aa.11bb.22cc`)',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): Radioactive Trace dowodzi, że błąd następuje PRZED 802.1X/PSK na etapie **802.11 Association**. RSN IE klienta ogłasza `MFPC=0, MFPR=0`, podczas gdy `OPS-IOT` wymusza `PMF Required (MFPR=1)`. Ponadto obowiązkową prędkość bazową `24 Mbps` należy zweryfikować w karcie katalogowej urządzeń.'
        },
        'wifi161-probe-wlan-config': {
          label: 'Porównaj `show wlan name OPS-IOT` oraz bazowe prędkości w profilu RF 5 GHz/2.4 GHz',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): `PMF Required` bezwarunkowo odrzuca klientów bez PMF, a wyłączenie prędkości obowiązkowej `12 Mbps` może dodatkowo psuć zgodność starszych ramek probe/ACK zależnie od firmware’u radia klienta.'
        },
        'wifi161-probe-ise-live': {
          label: 'Wyszukaj MAC `00aa.11bb.22cc` w Cisco ISE Live Logs',
          analysis:
            'Test o niskiej wartości (+6 min MTTR): ponieważ 802.11 Association zostało odrzucone bezpośrednio przez AP/WLC, RADIUS/ISE w ogóle nie został odpytany! Gdy logi ISE Live Logs są puste, zawsze uruchamiaj RA Trace.'
        }
      },
      stage3Hypotheses: {
        'wifi161-hyp-1': {
          label: 'Zmiana utwardzająca ustawiła `PMF = Required` (oraz wyłączyła prędkości 6/9/12 Mbps) na `OPS-IOT`, przez co drukarki/skanery WPA2-only ogłaszające `MFPC=0, MFPR=0` są odrzucane na etapie 802.11 Association jeszcze przed startem uwierzytelniania.',
          feedback:
            'Potwierdzone przez Radioactive Trace: klient nie obsługuje PMF (`MFPC=0`), co wywołuje odrzucenie Association przed jakąkolwiek wymianą z ISE/RADIUS.'
        },
        'wifi161-hyp-2': {
          label: 'ISE usunął grupę tożsamości końcówek zawierającą adresy MAC drukarek.',
          feedback:
            'Obalone: logi ISE Live Logs pokazują zero żądań, ponieważ klienci nie przeszli nawet etapu 802.11 Association.'
        },
        'wifi161-hyp-3': {
          label: 'Serwer DHCP wyczerpał adresy IP w VLAN-ie drukarek.',
          feedback:
            'Obalone: klienci nie mogą połączyć się z BSS, więc nigdy nie wysyłają DHCP Discover.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi161-act-safe': {
            label: 'Zachowaj `CORP-WIFI` na WPA3/PMF Required. Na `OPS-IOT` (odseparowany IoT VLAN/ACL) ustaw `security pmf optional` (pozwalając urządzeniom z PMF negocjować 802.11w przy jednoczesnym dopuszczeniu starszych), w razie wymagań kart katalogowych przywróć `12 Mbps` jako mandatory / `18, 24+` jako supported (utrzymując wyłączone `1, 2, 5.5` na 2.4 GHz) i zweryfikuj jedną drukarkę pilotażową.',
            feedback:
              'Poprawny zrównoważony projekt: chroni pracowników dzięki WPA3/PMF i utrzymuje działanie starszych urządzeń IoT w odseparowanym VLAN-ie do czasu aktualizacji firmware’u lub wymiany sprzętu.'
          },
          'wifi161-act-open-ssid': {
            label: 'Usuń całkowicie szyfrowanie WPA2 i przełącz `OPS-IOT` na uwierzytelnianie Open.',
            feedback:
              'Poważne zagrożenie bezpieczeństwa: przesyła niezaszyfrowane dane operacyjne i otwiera banalną podatność na podszywanie.'
          },
          'wifi161-act-reenable-1mbps': {
            label: 'Ponownie włącz `1, 2, 5.5 Mbps` jako prędkości obowiązkowe globalnie na wszystkich AP 2.4 GHz.',
            feedback:
              'Globalnie pogarsza wydajność czasu antenowego, spychając ramki zarządzające do 1 Mbps; główną blokadą jest tutaj `PMF=Required` oraz weryfikacja zgodności z `12 Mbps`.'
          }
        },
        preconditions: [
          'Sprawdź karty katalogowe konkretnych starszych klientów pod kątem obsługi 802.11w PMF (WPA2 vs WPA3) oraz minimalnych wymaganych prędkości transmisji (progi zależą od chipsetu i firmware’u).',
          'Potwierdź, że VLAN `OPS-IOT` jest ściśle odizolowany zaporą od podsieci użytkowników i serwerów (segmentacja najmniejszych uprawnień) przy luzowaniu PMF z Required na Optional.'
        ],
        riskWarning:
          'Modyfikacja parametrów bezpieczeństwa `wlan` (`pmf` / `wpa3`) na krótko zrywa aktywne sesje wszystkich klientów podłączonych do `OPS-IOT`. Pamiętaj, aby nie ruszać `CORP-WIFI`.',
        preventionSummary:
          'Utrzymuj dedykowaną macierz zgodności suplikantów klientów IoT/OT (PMF, WPA3, 802.11r, prędkości minimalne) i testuj zmiany utwardzające na testowym SSID przed wdrożeniem produkcyjnym.'
      }
    }
  );

  // 162
  reg(
    'wifi-sim-eaptls-cert-eku-fail',
    {
      title: 'Оновлені сертифікати корпоративних ноутбуків не проходять 802.1X EAP-TLS в усіх будівлях',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після того як адміністратори PKI розгорнули новий шаблон сертифікатів Intune/SCEP (`CORP-DEVICE-2026`), щойно зареєстровані ноутбуки Windows 11 не можуть підключитися до `CORP-WIFI` (EAP-TLS) із помилкою "Can\'t connect to this network". Старіші ноутбуки із сертифікатами `CORP-DEVICE-2023` автентифікуються нормально.',
        reportedTopology:
          '`Win11 Client (New SCEP Cert)` -> `C9130AX AP` -> `C9800-40-WLC (10.240.10.20)` -> `ISE 3.3 PSN (10.240.1.21)`.',
        initialConstraints:
          'НЕ вимикайте перевірку EKU сертифіката і НЕ відкочуйтеся на автентифікацію PEAP-MSCHAPv2 за логіном/паролем на `CORP-WIFI`.'
      },
      stage2Probes: {
        'wifi162-probe-ise-failure-reason': {
          label: 'Перевірити код відмови та деталі рукостискання EAP-TLS у Cisco ISE 3.3 Live Logs для проблемного ноутбука',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): Issuing CA довірений, а CRL/OCSP доступний, проте ISE прямо відхиляє кінцевий сертифікат із кодом `12519`: відсутній Enhanced Key Usage (EKU) **Client Authentication** з OID `1.3.6.1.5.5.7.3.2`.'
        },
        'wifi162-probe-cert-eku': {
          label: 'Вивантажити розширення нового сертифіката на `LPT-4092` за допомогою `certutil` / `openssl x509` і порівняти з робочим `CORP-DEVICE-2023`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): адміністратор PKI випадково продублював шаблон Web Server і залишив лише `Server Authentication (1.3.6.1.5.5.7.3.1)` замість `Client Authentication (1.3.6.1.5.5.7.3.2)`!'
        },
        'wifi162-probe-wlc-radius': {
          label: 'Перевірити статистику доступності RADIUS-сервера на `C9800-40-WLC`',
          analysis:
            'Малокорисна перевірка (+6 хв MTTR): звʼязок із RADIUS уже підтверджено справністю старих ноутбуків; дефект міститься в новому шаблоні сертифіката X.509.'
        }
      },
      stage3Hypotheses: {
        'wifi162-hyp-1': {
          label: 'У щойно розгорнутому шаблоні PKI `CORP-DEVICE-2026` пропущено Client Authentication EKU (`1.3.6.1.5.5.7.3.2`) — він містить лише Server Authentication (`1.3.6.1.5.5.7.3.1`), через що ISE 3.3 відхиляє рукостискання EAP-TLS (`12519`).',
          feedback:
            'Підтверджено обома джерелами: ISE Live Log (`12519`) і перевіркою `openssl x509`, яка показує лише `1.3.6.1.5.5.7.3.1` на проблемному сертифікаті.'
        },
        'wifi162-hyp-2': {
          label: 'ISE 3.3 не довіряє кореневому/видавничому CA `CORP-ISSUING-CA02`.',
          feedback:
            'Спростовано: ISE явно повідомляє `Trusted in ISE Trusted Certificates store: YES` — він розібрав ланцюжок сертифікатів і відхилив його через відсутній EKU.'
        },
        'wifi162-hyp-3': {
          label: 'C9800-40-WLC відкинув пакети UDP `1812` через невідповідність RADIUS ACL.',
          feedback:
            'Спростовано: старіші ноутбуки успішно автентифікуються, а `show aaa servers` показує 0 таймаутів.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi162-act-safe': {
            label: 'Оновити шаблон ADCS/Intune SCEP `CORP-DEVICE-2026`, додавши **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**, підвищити версію шаблону/політику перевипуску для пілотної групи з 5 ноутбуків, перевірити `Access-Accept` EAP-TLS у ISE Live Logs, а потім розгорнути на всю організацію й відкликати дефектні сертифікати.',
            feedback:
              'Правильне детерміноване рішення: виправляє гігієну сертифікатів RFC 5280 у самому джерелі PKI без послаблення перевірок TLS на ISE.'
          },
          'wifi162-act-disable-eku-check': {
            label: 'Глобально вимкнути перевірку Client Auth EKU у політиці Allowed Protocols для EAP-TLS на ISE.',
            feedback:
              'Порушує політику безпеки й обмеження: дозволяє нецільовим сертифікатам Web Server або підпису автентифікувати пристрої в корпоративній мережі.'
          },
          'wifi162-act-peap-fallback': {
            label: 'Перевести `CORP-WIFI` на парольну автентифікацію PEAP-MSCHAPv2.',
            feedback:
              'Суттєво погіршує рівень безпеки автентифікації та порушує корпоративні стандарти безпарольного Wi-Fi.'
          }
        },
        preconditions: [
          'Перевірте, чи інші кінцеві точки (macOS, iOS, Linux) також використовують `CORP-DEVICE-2026`, і підтвердьте відповідність полів SAN (`DNS` / `UPN`) профілю ISE Identity/Certificate Authentication Profile.',
          'Перевірте інтервал оновлення профілю Intune/SCEP і можливість повторної реєстрації пілотних пристроїв через Ethernet/док-станцію або VPN.'
        ],
        riskWarning:
          'Не відкликайте всі сертифікати `CORP-DEVICE-2026`, доки не будуть видані виправлені заміни, якщо будь-які сервіси поза Wi-Fi (наприклад, внутрішні веб-проксі) зараз їх використовують; відкликайте поетапно після перереєстрації.',
        preventionSummary:
          'Додайте автоматичні pre-flight перевірки CI/PKI, які тестують видавця, строк дії, SAN і обовʼязковий EKU OID (`1.3.6.1.5.5.7.3.2`) на тестовому сертифікаті перед виведенням будь-якого шаблону SCEP/NDES/ADCS у продакшн.'
      }
    },
    {
      title: 'Odnowione certyfikaty laptopów firmowych nie przechodzą 802.1X EAP-TLS we wszystkich budynkach',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wdrożeniu przez administratorów PKI nowego szablonu certyfikatów Intune/SCEP (`CORP-DEVICE-2026`) nowo zarejestrowane laptopy Windows 11 nie mogą połączyć się z `CORP-WIFI` (EAP-TLS) z błędem "Can\'t connect to this network". Starsze laptopy z certyfikatami `CORP-DEVICE-2023` uwierzytelniają się normalnie.',
        reportedTopology:
          '`Win11 Client (New SCEP Cert)` -> `C9130AX AP` -> `C9800-40-WLC (10.240.10.20)` -> `ISE 3.3 PSN (10.240.1.21)`.',
        initialConstraints:
          'NIE wyłączaj walidacji EKU certyfikatu ani nie wracaj do uwierzytelniania PEAP-MSCHAPv2 z loginem/hasłem na `CORP-WIFI`.'
      },
      stage2Probes: {
        'wifi162-probe-ise-failure-reason': {
          label: 'Sprawdź kod błędu oraz szczegóły handshake’u EAP-TLS w Cisco ISE 3.3 Live Logs dla wadliwego laptopa',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): urząd Issuing CA jest zaufany, a CRL/OCSP osiągalny, lecz ISE jawnie odrzuca certyfikat końcowy z powodem `12519`: brak Enhanced Key Usage (EKU) **Client Authentication** o OID `1.3.6.1.5.5.7.3.2`.'
        },
        'wifi162-probe-cert-eku': {
          label: 'Zrzuć rozszerzenia nowego certyfikatu na `LPT-4092` poleceniem `certutil` / `openssl x509` i porównaj z działającym `CORP-DEVICE-2023`',
          analysis:
            'Potwierdzenie wysokiej jakości (+2 min MTTR): administrator PKI przypadkowo zduplikował szablon Web Server i zostawił wyłącznie `Server Authentication (1.3.6.1.5.5.7.3.1)` zamiast `Client Authentication (1.3.6.1.5.5.7.3.2)`!'
        },
        'wifi162-probe-wlc-radius': {
          label: 'Sprawdź statystyki osiągalności serwera RADIUS na `C9800-40-WLC`',
          analysis:
            'Test o niskiej wartości (+6 min MTTR): łączność RADIUS jest już potwierdzona przez działające starsze laptopy; usterka tkwi w nowym szablonie certyfikatu X.509.'
        }
      },
      stage3Hypotheses: {
        'wifi162-hyp-1': {
          label: 'Nowo wdrożony szablon PKI `CORP-DEVICE-2026` pominął Client Authentication EKU (`1.3.6.1.5.5.7.3.2`), zawierając wyłącznie Server Authentication (`1.3.6.1.5.5.7.3.1`), przez co ISE 3.3 odrzuca sesje EAP-TLS (`12519`).',
          feedback:
            'Potwierdzone przez ISE Live Log (`12519`) oraz inspekcję `openssl x509` wykazującą wyłącznie `1.3.6.1.5.5.7.3.1` w wadliwym certyfikacie końcowym.'
        },
        'wifi162-hyp-2': {
          label: 'ISE 3.3 nie ufa urzędowi Root/Issuing CA `CORP-ISSUING-CA02`.',
          feedback:
            'Obalone: ISE jawnie zgłasza `Trusted in ISE Trusted Certificates store: YES` — sparsował łańcuch i odrzucił go przez brakujące EKU.'
        },
        'wifi162-hyp-3': {
          label: 'C9800-40-WLC odrzucił pakiety UDP `1812` z powodu niezgodności RADIUS ACL.',
          feedback:
            'Obalone: starsze laptopy uwierzytelniają się poprawnie, a `show aaa servers` pokazuje 0 timeoutów.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi162-act-safe': {
            label: 'Zaktualizuj szablon ADCS/Intune SCEP `CORP-DEVICE-2026`, dodając **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**, podbij wersję szablonu/politykę ponownego wydania dla grupy pilotażowej 5 laptopów, zweryfikuj `Access-Accept` EAP-TLS w ISE Live Logs, następnie wdróż szeroko i unieważnij wadliwe certyfikaty.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: naprawia higienę certyfikatów RFC 5280 u źródła PKI bez osłabiania egzekwowania TLS w ISE.'
          },
          'wifi162-act-disable-eku-check': {
            label: 'Wyłącz globalnie sprawdzanie Client Auth EKU w dozwolonych protokołach EAP-TLS na ISE.',
            feedback:
              'Narusza politykę bezpieczeństwa i ograniczenia: pozwala nadużytym certyfikatom Web Server lub podpisującym uwierzytelniać końcówki w sieci firmowej.'
          },
          'wifi162-act-peap-fallback': {
            label: 'Przełącz `CORP-WIFI` na uwierzytelnianie hasłem PEAP-MSCHAPv2.',
            feedback:
              'Znacząco obniża poziom bezpieczeństwa uwierzytelniania i łamie korporacyjne standardy bezhasłowego Wi-Fi.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy inne końcówki (macOS, iOS, Linux) również korzystają z `CORP-DEVICE-2026`, oraz sprawdź zgodność pól SAN (`DNS` / `UPN`) z profilem ISE Identity/Certificate Authentication Profile.',
          'Sprawdź interwał odświeżania profilu Intune/SCEP i czy urządzenia pilotażowe mogą pobrać nowy certyfikat przez Ethernet/stację dokującą lub VPN.'
        ],
        riskWarning:
          'Nie unieważniaj wszystkich certyfikatów `CORP-DEVICE-2026` przed wydaniem poprawionych zamienników, jeśli jakiekolwiek usługi poza Wi-Fi (np. wewnętrzne proxy WWW) z nich korzystają; unieważniaj etapami po ponownej rejestracji.',
        preventionSummary:
          'Dodaj automatyczne testy wstępne CI/PKI sprawdzające wystawcę, ważność, SAN i wymagany EKU OID (`1.3.6.1.5.5.7.3.2`) na certyfikacie testowym przed promocją jakiegokolwiek szablonu SCEP/NDES/ADCS na produkcję.'
      }
    }
  );

  // 163
  reg(
    'wifi-sim-radius-timeout-shared-secret',
    {
      title: 'Усі клієнти 802.1X зависають на "Checking Network Requirements" на новому майданчику Site S08',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Сьогодні вранці запустили майданчик `S08` (`C9800-L-S08`, WMI `10.241.8.20`). Кожен клієнт 802.1X асоціюється з `CORP-WIFI` і зависає на 30 секунд до помилки. Регіональний ISE PSN (`10.240.1.21`) працює справно для майданчиків `S01–S07`.',
        reportedTopology:
          '`C9800-L-S08 (Source Loopback0 / WMI 10.241.8.20)` -> `Site S08 WAN FW` -> `DC Firewall` -> `ISE 3.3 PSN (10.240.1.21:1812/1813)`.',
        initialConstraints:
          'Не відкривайте `permit any any` на міжмережевих екранах і не використовуйте шаблонні лабораторні секрети на кшталт `cisco123`.'
      },
      stage2Probes: {
        'wifi163-probe-wlc-aaa-stats': {
          label: 'Перевірити `show aaa servers` і лічильники пакетів на `C9800-L-S08`',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): 340 із 340 запитів RADIUS завершилися таймаутом без ЖОДНОЇ відповіді (`fail 0`, `success 0`). Врахуйте, що неправильний shared secret у `Access-Request` зазвичай змушує ISE **мовчки відкидати** пакети АБО логувати `Invalid Shared Secret` (`5400`) — потрібно ОБОВʼЯЗКОВО перевірити і логи ISE, і міжмережевий екран!'
        },
        'wifi163-probe-ise-and-fw': {
          label: 'Перевірити запис `Network Device` / `Live Logs` на ISE для `10.241.8.20` І лічильники UDP `1812` на міжмережевому екрані Site S08',
          analysis:
            'Високосигнальне виявлення подвійної першопричини (+2 хв MTTR): міжмережевий екран Site `S08` блокує **UDP `1812`** (у заявку на правило скопіювали лише `1813`), ТА запис WLC `S08` у сховищі NAD на ISE не має ротованого RADIUS shared secret (тобто саме по собі відкриття FW одразу вперлося б у `5400 Invalid Shared Secret` / мовчазний drop на ISE!).'
        },
        'wifi163-probe-rf-util': {
          label: 'Виміряти утилізацію каналів 5 GHz і кількість клієнтів AP на майданчику `S08`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): радіоефір чистий, клієнти асоціюються миттєво; таймаут полягає суто в транспорті RADIUS між WLC та ISE і спільному секреті.'
        }
      },
      stage3Hypotheses: {
        'wifi163-hyp-1': {
          label: 'Міжмережевий екран WAN Site `S08` блокує `UDP 1812` від `10.241.8.20` до ISE PSN `10.240.1.21` (100% таймаутів), що ускладнюється несинхронізованим RADIUS shared secret у записі Network Device (`NAD`) на ISE.',
          feedback:
            'Підтверджено `show aaa servers` (340/340 таймаутів), `hitcnt=182` на правилі FW ACL `deny udp ... eq 1812` і аудитом невідповідності shared secret у NAD.'
        },
        'wifi163-hyp-2': {
          label: 'ISE PSN `10.240.1.21` повністю недоступний для всієї організації.',
          feedback:
            'Спростовано: майданчики `S01–S07` успішно автентифікуються через `10.240.1.21`.'
        },
        'wifi163-hyp-3': {
          label: 'Клієнти в `S08` використовують прострочені сертифікати EAP-TLS.',
          feedback:
            'Спростовано: жоден пакет RADIUS навіть не пройшов крізь міжмережевий екран до ISE.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi163-act-safe': {
            label: 'Дозволити stateful `UDP 1812`, `UDP 1813` і CoA (`UDP 1700` / `3799` двонаправлено відповідно до конфігурації ISE) строго між `10.241.8.20/32` та VIP ISE PSN, синхронно ротувати RADIUS shared secret ОДНОЧАСНО на `C9800-L-S08` і в записі ISE NAD (через vault/PAM) та перевірити через `test aaa group radius` перед закриттям інциденту.',
            feedback:
              'Правильне детерміноване рішення: акуратно усуває як блокування L4 на FW, так і невідповідність shared secret із використанням вузьких host-правил.'
          },
          'wifi163-act-open-udp': {
            label: 'Дозволити `udp any any` на WAN-екрані Site `S08`, щоб швидко розблокувати RADIUS.',
            feedback:
              'Порушує політику безпеки міжмережевого екрана і все одно не працюватиме через невідповідність shared secret на ISE.'
          },
          'wifi163-act-fail-open': {
            label: 'Глобально ввімкнути відкритий fallback `aaa authentication` (`local` / `if-authenticated`), щоб користувачі обходили ISE.',
            feedback:
              'Повністю обходить 802.1X NAC, не усуваючи ні блокування FW, ні розбіжність секрету.'
          }
        },
        preconditions: [
          'Підтвердьте, що точна IP-адреса джерела RADIUS на WLC (`ip radius source-interface`) збігається з IP, зареєстрованим у ISE `Administration > Network Resources > Network Devices`.',
          'Отримайте затверджений високоентропійний секрет зі сховища окремо для `S08` (ніколи не передавайте відкритим текстом у чатах/заявках).'
        ],
        riskWarning:
          'Уникайте використання реальних облікових записів адміністраторів у `test aaa`; застосовуйте виділеного синтетичного canary-користувача або відстежуйте ISE Live Logs на пілотному ноутбуці.',
        preventionSummary:
          'Використовуйте автоматизовані плейбуки введення майданчиків в експлуатацію, які перевіряють шляхи FW `UDP 1812/1813/1700`, узгодженість source-interface і хеші shared secret (у довгостроковій перспективі RadSec / TCP 2083 усуває проблеми з відкритими UDP-секретами!).'
      }
    },
    {
      title: 'Wszyscy klienci 802.1X wiszą na "Checking Network Requirements" w nowo uruchomionej lokalizacji Site S08',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Dziś rano uruchomiono lokalizację `S08` (`C9800-L-S08`, WMI `10.241.8.20`). Każdy klient 802.1X łączy się z `CORP-WIFI` i czeka 30 sekund po czym kończy błędem. Regionalny ISE PSN (`10.240.1.21`) działa poprawnie dla lokalizacji `S01–S07`.',
        reportedTopology:
          '`C9800-L-S08 (Source Loopback0 / WMI 10.241.8.20)` -> `Site S08 WAN FW` -> `DC Firewall` -> `ISE 3.3 PSN (10.240.1.21:1812/1813)`.',
        initialConstraints:
          'Nie otwieraj `permit any any` na zaporach ani nie używaj generycznych haseł laboratoryjnych typu `cisco123`.'
      },
      stage2Probes: {
        'wifi163-probe-wlc-aaa-stats': {
          label: 'Sprawdź `show aaa servers` oraz liczniki pakietów na `C9800-L-S08`',
          analysis:
            'Izolacja wysokiej jakości (+3 min MTTR): 340 z 340 żądań RADIUS przekroczyło limit czasu bez ŻADNEJ odpowiedzi (`fail 0`, `success 0`). Pamiętaj, że błędny shared secret w `Access-Request` zwykle powoduje, że ISE **po cichu odrzuca** pakiety LUB loguje `Invalid Shared Secret` (`5400`) — musimy sprawdzić zarówno logi ISE, jak i zaporę!'
        },
        'wifi163-probe-ise-and-fw': {
          label: 'Sprawdź wpis `Network Device` / `Live Logs` w ISE dla `10.241.8.20` ORAZ trafienia UDP `1812` na zaporze Site S08',
          analysis:
            'Wykrycie podwójnej przyczyny głównej (+2 min MTTR): zapora Site `S08` blokuje **UDP `1812`** (w regule wklejono tylko `1813`), ORAZ wpis WLC `S08` w ISE NAD nie ma zrotowanego shared secret RADIUS (co oznacza, że samo odblokowanie FW natychmiast uderzyłoby w `5400 Invalid Shared Secret` / cichy drop w ISE!).'
        },
        'wifi163-probe-rf-util': {
          label: 'Zmierz utylizację kanałów 5 GHz i liczbę klientów AP w lokalizacji `S08`',
          analysis:
            'Test o niskiej wartości (+5 min MTTR): środowisko radiowe jest czyste i klienci kojarzą się natychmiast; timeout wynika wyłącznie z transportu RADIUS między WLC i ISE oraz sekretu.'
        }
      },
      stage3Hypotheses: {
        'wifi163-hyp-1': {
          label: 'Zapora WAN Site `S08` odrzuca `UDP 1812` z `10.241.8.20` do ISE PSN `10.240.1.21` (100% timeoutów), czemu towarzyszy niezsynchronizowany shared secret RADIUS we wpisie Network Device (`NAD`) w ISE.',
          feedback:
            'Potwierdzone przez `show aaa servers` (340/340 timeoutów), licznik FW ACL `hitcnt=182` na `deny udp ... eq 1812` oraz audyt niezgodności shared secret w NAD.'
        },
        'wifi163-hyp-2': {
          label: 'ISE PSN `10.240.1.21` jest całkowicie niedostępny dla całego przedsiębiorstwa.',
          feedback:
            'Obalone: lokalizacje `S01–S07` uwierzytelniają się poprawnie wobec `10.240.1.21`.'
        },
        'wifi163-hyp-3': {
          label: 'Klienci w `S08` używają wygasłych certyfikatów EAP-TLS.',
          feedback:
            'Obalone: żaden pakiet RADIUS nie przeszedł nawet przez zaporę do ISE.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi163-act-safe': {
            label: 'Zezwól na ruch stateful `UDP 1812`, `UDP 1813` oraz CoA (`UDP 1700` / `3799` dwukierunkowo zgodnie z konfiguracją ISE) wyłącznie między `10.241.8.20/32` i VIP-ami ISE PSN, spójnie zrotuj shared secret RADIUS NA OBU końcach (`C9800-L-S08` i rekord ISE NAD przez vault/PAM) oraz potwierdź testem `test aaa group radius` przed zamknięciem zgłoszenia.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: usuwa zarówno blokadę L4 na zaporze, jak i niezgodność shared secret przy zachowaniu reguł najmniejszych uprawnień.'
          },
          'wifi163-act-open-udp': {
            label: 'Zezwól na `udp any any` na zaporze WAN Site `S08`, aby szybko odblokować RADIUS.',
            feedback:
              'Narusza politykę zapory i nadal nie zadziała z powodu rozbieżnego shared secret w ISE.'
          },
          'wifi163-act-fail-open': {
            label: 'Globalnie włącz otwarty fallback `aaa authentication` (`local` / `if-authenticated`), aby użytkownicy omijali ISE.',
            feedback:
              'Całkowicie omija NAC 802.1X bez naprawienia blokady zapory ani niezgodności sekretu.'
          }
        },
        preconditions: [
          'Potwierdź, że dokładny adres źródłowy RADIUS na WLC (`ip radius source-interface`) zgadza się z adresem zarejestrowanym w ISE `Administration > Network Resources > Network Devices`.',
          'Pobierz zatwierdzony sekret o wysokiej entropii ze skarbca oddzielnie dla `S08` (nigdy nie przesyłaj jawnego tekstu na czacie ani w zgłoszeniach).'
        ],
        riskWarning:
          'Unikaj używania realnych kont administratorów w `test aaa`; stosuj dedykowane syntetyczne konto canary lub monitoruj ISE Live Logs na laptopie pilotażowym.',
        preventionSummary:
          'Stosuj zautomatyzowane playbooki uruchomienia lokalizacji, które walidują ścieżki zapory `UDP 1812/1813/1700`, spójność source-interface i hashe shared secret (RadSec / TCP 2083 długofalowo eliminuje problemy z jawnymi sekretami UDP!).'
      }
    }
  );

  // 164
  reg(
    'wifi-sim-ise-authz-wrong-vlan',
    {
      title: 'ISE повертає Access-Accept із VLAN 120, але бездротові клієнти потрапляють у типовий VLAN 110',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Підрядники-інженери у філії `B03` (FlexConnect Policy Profile `B03-FLEX-POL`) успішно проходять автентифікацію 802.1X. Логи Cisco ISE показують `Access-Accept` із `Tunnel-Private-Group-Id = 120` (`CONTRACTOR`), проте клієнти стабільно отримують IP з `VLAN 110` (`CORP-EMP`).',
        reportedTopology:
          '`Contractor Laptop` -> `AP-B03 (FlexConnect Local Switching)` -> `B03-ACC01 (VLAN 110,120 trunked)` -> `C9800-40-WLC` -> `ISE 3.3 PSN`.',
        initialConstraints:
          'Не створюйте другий SSID для підрядників без нагальної потреби; забезпечте динамічне призначення VLAN чисто через наявну політику `B03-FLEX-POL`.'
      },
      stage2Probes: {
        'wifi164-probe-ise-avpairs': {
          label: 'Перевірити точні атрибути RADIUS `Access-Accept` у Cisco ISE Live Logs',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): ISE повертає повну трійку атрибутів динамічного VLAN за RFC 2868/3580 (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-Id="120"`). Отже, проблема на боці **WLC Policy Profile / Flex Profile / VLAN локального комутатора**, а НЕ в правилах ISE.'
        },
        'wifi164-probe-wlc-policy-flex': {
          label: 'Перевірити `B03-FLEX-POL` (`aaa-override`), привʼязку VLAN у `B03-FLEX-PROFILE` і деталі клієнта на WLC',
          analysis:
            'Високосигнальна першопричина (+3 хв MTTR): у `B03-FLEX-POL` стоїть **`AAA Override: DISABLED`**, через що WLC мовчки ігнорує `Tunnel-Private-Group-Id = 120` від ISE та садить кожного клієнта у статичний VLAN `110` із Policy Profile!'
        },
        'wifi164-probe-dhcp-scope': {
          label: 'Перевірити вільні оренди DHCP-пулу у `VLAN 120`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): у `VLAN 120` багато вільних оренд; клієнти туди взагалі не призначаються.'
        }
      },
      stage3Hypotheses: {
        'wifi164-hyp-1': {
          label: 'У `B03-FLEX-POL` вимкнено `AAA Override`, тому `C9800-40-WLC` ігнорує динамічні атрибути VLAN (`120`) з ISE `Access-Accept` і поміщає автентифікованих підрядників у статичний VLAN за замовчуванням `110`.',
          feedback:
            'Підтверджено ISE Live Logs (присутні всі 3 атрибути RFC 3580) і `show wireless profile policy detailed B03-FLEX-POL` (`AAA Override: DISABLED`).'
        },
        'wifi164-hyp-2': {
          label: 'ISE надсилає `Tunnel-Private-Group-Id` у неправильному цілочисловому форматі замість рядка `"120"`.',
          feedback:
            'Спростовано: ISE Live Log показує стандартні атрибути RFC 2868/3580 включно з `Tunnel-Type=13`, `Tunnel-Medium-Type=6` і `"120"`.'
        },
        'wifi164-hyp-3': {
          label: 'Комутатор доступу `B03-ACC01` вирізав `VLAN 120` із транкового порту AP.',
          feedback:
            'Спростовано: якби `VLAN 120` був просто вирізаний після спрацювання AAA Override, клієнти мали б `VLAN 120` на WLC і не отримували б DHCP — натомість сам WLC призначає `VLAN 110`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi164-act-safe': {
            label: 'Переконайтеся, що `VLAN 120` дозволено на транках AP комутатора `B03-ACC01` і всередині `B03-FLEX-PROFILE`, увімкніть `aaa-override` на `B03-FLEX-POL` (коротка переавтентифікація клієнтів), виконайте CoA/відключення для одного пілотного ноутбука підрядника та перевірте, що і деталі клієнта на WLC, і IP DHCP належать до `VLAN 120`.',
            feedback:
              'Правильне детерміноване рішення: чисто враховує динамічну авторизацію ISE без розмноження зайвих SSID.'
          },
          'wifi164-act-change-default': {
            label: 'Змінити статичний VLAN за замовчуванням у `B03-FLEX-POL` із `110` на `120`.',
            feedback:
              'Викликає ще більший збій: переводить УСІХ штатних співробітників в обмежений VLAN підрядників `120`!'
          },
          'wifi164-act-disable-nac': {
            label: 'Вимкнути `NAC State` на `B03-FLEX-POL`, щоб усунути конфлікти розбору атрибутів.',
            feedback:
              'Ламає інтеграцію ISE CoA, Posture і профілювання, залишаючи `AAA Override` вимкненим.'
          }
        },
        preconditions: [
          'Перевірте наявність `VLAN 120` у `B03-FLEX-PROFILE`, на L2-комутаторах, у списку `allowed vlan` транку, на шлюзі SVI та в DHCP relay (`ip helper-address`) перед увімкненням `aaa-override`.',
          'Врахуйте: зміна `aaa-override` в активному Policy Profile вимагає вимкнення профілю або може ненадовго скинути сесії — узгодьте вплив на вікно змін.'
        ],
        riskWarning:
          'На Cisco Catalyst 9800 перемикання `aaa-override` у `wireless profile policy` потребує короткого `shutdown` / `no shutdown` цього Policy Profile (відключає підключених клієнтів філії `B03` приблизно на 15–30 секунд). Плануйте відповідно.',
        preventionSummary:
          'Автоматизуйте аудит дрейфу Policy Profile із перевіркою `aaa-override == Enabled` на кожному WLAN/Policy Profile, інтегрованому з динамічним призначенням VLAN/dACL/SGT від ISE, і звіряйте мапінги VLAN FlexConnect із транками портів.'
      }
    },
    {
      title: 'ISE zwraca Access-Accept z VLAN 120, lecz klienci bezprzewodowi trafiają do domyślnego VLAN 110',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Kontrahenci inżynieryjni w oddziale `B03` (FlexConnect Policy Profile `B03-FLEX-POL`) przechodzą uwierzytelnianie 802.1X poprawnie. Logi Cisco ISE pokazują `Access-Accept` ze zwrotem `Tunnel-Private-Group-Id = 120` (`CONTRACTOR`), lecz klienci konsekwentnie pobierają adresy IP z `VLAN 110` (`CORP-EMP`).',
        reportedTopology:
          '`Contractor Laptop` -> `AP-B03 (FlexConnect Local Switching)` -> `B03-ACC01 (VLAN 110,120 trunked)` -> `C9800-40-WLC` -> `ISE 3.3 PSN`.',
        initialConstraints:
          'Nie twórz drugiego SSID dla kontrahentów, jeśli nie jest to konieczne; wymuszaj dynamiczne przypisanie VLAN czysto przez istniejącą politykę `B03-FLEX-POL`.'
      },
      stage2Probes: {
        'wifi164-probe-ise-avpairs': {
          label: 'Sprawdź dokładne atrybuty RADIUS `Access-Accept` w Cisco ISE Live Logs',
          analysis:
            'Izolacja wysokiej jakości (+2 min MTTR): ISE zwraca kompletny zestaw trzech atrybutów dynamicznego VLAN zgodny z RFC 2868/3580 (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-Id="120"`). Problem leży więc po stronie **WLC Policy Profile / Flex Profile / VLAN lokalnego przełącznika**, a NIE dopasowania polityki ISE.'
        },
        'wifi164-probe-wlc-policy-flex': {
          label: 'Sprawdź `B03-FLEX-POL` (`aaa-override`), mapowanie VLAN w `B03-FLEX-PROFILE` i szczegóły klienta na WLC',
          analysis:
            'Przyczyna główna wysokiej jakości (+3 min MTTR): `B03-FLEX-POL` ma **`AAA Override: DISABLED`**, przez co WLC po cichu ignoruje `Tunnel-Private-Group-Id = 120` z ISE i umieszcza każdego klienta w statycznym VLAN `110` z Policy Profile!'
        },
        'wifi164-probe-dhcp-scope': {
          label: 'Sprawdź wolne dzierżawy w puli DHCP dla `VLAN 120`',
          analysis:
            'Test o niskiej wartości (+5 min MTTR): w `VLAN 120` jest mnóstwo wolnych dzierżaw; klienci w ogóle nie są do niego kierowanie.'
        }
      },
      stage3Hypotheses: {
        'wifi164-hyp-1': {
          label: '`B03-FLEX-POL` ma wyłączony `AAA Override`, więc `C9800-40-WLC` ignoruje dynamiczne atrybuty VLAN (`120`) z ISE `Access-Accept` i umieszcza uwierzytelnionych kontrahentów w statycznym domyślnym `VLAN 110`.',
          feedback:
            'Potwierdzone przez ISE Live Logs (obecne wszystkie 3 atrybuty RFC 3580) oraz `show wireless profile policy detailed B03-FLEX-POL` (`AAA Override: DISABLED`).'
        },
        'wifi164-hyp-2': {
          label: 'ISE wysyła `Tunnel-Private-Group-Id` jako błędny format liczbowy zamiast ciągu tekstowego `"120"`.',
          feedback:
            'Obalone: ISE Live Log wyświetla standardowe atrybuty RFC 2868/3580, w tym `Tunnel-Type=13`, `Tunnel-Medium-Type=6` i `"120"`.'
        },
        'wifi164-hyp-3': {
          label: 'Przełącznik dostępowy `B03-ACC01` wyciął `VLAN 120` z portu trunk AP.',
          feedback:
            'Obalone: gdyby `VLAN 120` został jedynie wycięty po zastosowaniu AAA Override, klienci widzieliby `VLAN 120` na WLC i nie dostali DHCP — tymczasem sam WLC przydziela `VLAN 110`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi164-act-safe': {
            label: 'Potwierdź, że `VLAN 120` jest dozwolony na trunkach AP przełącznika `B03-ACC01` i w `B03-FLEX-PROFILE`, włącz `aaa-override` w `B03-FLEX-POL` (krótka ponowna autoryzacja klientów), wykonaj CoA/rozłączenie dla jednego pilotażowego laptopa kontrahenta i zweryfikuj, że zarówno szczegóły klienta na WLC, jak i IP z DHCP należą do `VLAN 120`.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: honoruje dynamiczną autoryzację ISE bez mnożenia zbędnych SSID.'
          },
          'wifi164-act-change-default': {
            label: 'Zmień domyślny statyczny VLAN w `B03-FLEX-POL` z `110` na `120`.',
            feedback:
              'Wywołuje rozleglejszą awarię: przenosi WSZYSTKICH etatowych pracowników do ograniczonego VLAN-u kontrahentów `120`!'
          },
          'wifi164-act-disable-nac': {
            label: 'Wyłącz `NAC State` w `B03-FLEX-POL`, aby zatrzymać konflikty parsowania atrybutów.',
            feedback:
              'Psuje integrację ISE CoA, Posture i profilowania, pozostawiając wyłączony `AAA Override`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `VLAN 120` istnieje w `B03-FLEX-PROFILE`, na przełącznikach L2, na liście `allowed vlan` trunka, na bramie SVI i w DHCP relay (`ip helper-address`) przed włączeniem `aaa-override`.',
          'Uwaga: modyfikacja `aaa-override` w aktywnym Policy Profile wymaga wyłączenia profilu lub może na krótko zresetować sesje — sprawdź wpływ na okno zmian.'
        ],
        riskWarning:
          'Na Cisco Catalyst 9800 przełączenie `aaa-override` w `wireless profile policy` wymaga krótkiego `shutdown` / `no shutdown` tego Policy Profile (rozłącza klientów oddziału `B03` na ~15–30 sekund). Zaplanuj odpowiednio.',
        preventionSummary:
          'Zautomatyzuj audyt dryfu Policy Profile sprawdzający `aaa-override == Enabled` dla każdego WLAN/Policy Profile zintegrowanego z dynamicznym przypisaniem VLAN/dACL/SGT w ISE oraz weryfikuj mapowania VLAN FlexConnect równolegle z trunkami portów.'
      }
    }
  );

  // 165
  reg(
    'wifi-sim-dhcp-exhaustion-post-assoc',
    {
      title: 'Учасники загальних зборів підключаються до Guest Wi-Fi, але отримують APIPA 169.254.x.x (першопричина НЕ Wi-Fi)',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час загальних зборів (all-hands) в Auditorium A 120 гостей бачать статус "Connected without Internet", а ноутбуки отримують адреси `169.254.x.x` (APIPA). Service Desk ескалував заявку як "не працює Wi-Fi в Auditorium A".',
        reportedTopology:
          '`Guest Devices` -> `6x C9130AX APs (Auditorium A)` -> `C9800-40-WLC` -> `Guest VLAN 300 (10.242.30.0/24, оренда 8 днів!)` -> `DHCP Server 10.240.1.50`.',
        initialConstraints:
          'Не перезавантажуйте AP в Auditorium A і не збільшуйте потужність RF для гостей; спочатку ізолюйте точну фазу протоколу, що збоїть (802.11 vs 802.1X/PSK vs DHCP vs L3).'
      },
      stage2Probes: {
        'wifi165-probe-wlc-client-state': {
          label: 'Перевірити стан клієнтів на WLC та стан Policy Manager (`DHCP_REQD`) для гостей Auditorium A',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): сигнал RF сильний (`-54 dBm` / `34 dB` SNR, базова норма майданчика), і як асоціація 802.11, так і автентифікація пройшли чисто. Кожен уражений клієнт завис виключно на фазі **DHCP IP Learn (`IP_LEARN` / `DHCP_REQD`)**.'
        },
        'wifi165-probe-dhcp-pool': {
          label: 'Перевірити утилізацію пулу DHCP-сервера, тривалість оренди та сповіщення `DHCPNAK`/вичерпання для `VLAN 300`',
          analysis:
            'Високосигнальна першопричина (+3 хв MTTR): **це НЕ збій Wi-Fi RF/AP!** Гостьовий DHCP-пул `/24` **вичерпано на 100%**, оскільки 8-денний таймер оренди утримує застарілі записи попередніх відвідувачів і рандомізовані MAC мобільних ОС.'
        },
        'wifi165-probe-rrm-dca': {
          label: 'Примусово перезапустити перерахунок каналів RRM DCA на AP в Auditorium A',
          analysis:
            'Малокорисна і деструктивна перевірка (+8 хв MTTR): налаштування RRM не здатне створити нові адреси IPv4 у повністю заповненому `/24` пулі DHCP і без потреби розʼєднує гостей, які вже працюють.'
        }
      },
      stage3Hypotheses: {
        'wifi165-hyp-1': {
          label: 'Першопричина — **вичерпання DHCP-пулу L3 (НЕ Wi-Fi)**: `VLAN300-GUEST` (`/24`) досяг 100% утилізації (0 вільних адрес), бо 8-денна оренда утримала застарілі записи рандомізованих мобільних MAC, залишивши 118 автентифікованих гостей із `169.254.x.x`.',
          feedback:
            'Підтверджено даними WLC (`IP Learn` / `DHCP_REQD`, сильний RF) і DHCP-сервера (`244/244` зайнято, оренда `8 днів`, лог `No free addresses`).'
        },
        'wifi165-hyp-2': {
          label: 'Радіомодулі AP в Auditorium перевантажені міжканальними завадами (CCI), що блокують асоціацію 802.11.',
          feedback:
            'Спростовано: клієнти завершили асоціацію та автентифікацію 802.11 із `-54 dBm` RSSI / `34 dB` SNR.'
        },
        'wifi165-hyp-3': {
          label: 'Тунелі CAPWAP між Auditorium A та `C9800-40-WLC` впали.',
          feedback:
            'Спростовано: WLC коректно відстежує всіх 118 клієнтів у стані `IP Learn`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi165-act-safe': {
            label: 'Очистити ЛИШЕ підтверджені застарілі/неактивні оренди старше 4 годин (не активних учасників зборів), скоротити тривалість оренди Guest до `1–2 годин` (відповідає тимчасовим гостям із рандомізацією MAC) і запланувати розширення `VLAN 300` з `/24` до `/22` (або `/21`) для майбутніх пікових подій.',
            feedback:
              'Правильне детерміноване рішення: негайно вивільняє адреси без відключення активних доповідачів і запобігає повторному вичерпанню.'
          },
          'wifi165-act-reboot-aps': {
            label: 'Перезавантажити всі 6 AP в Auditorium A, щоб "очистити памʼять Wi-Fi-клієнтів".',
            feedback:
              'Нічого не робить із орендами DHCP і розʼєднує активних учасників під час прямого ефіру зборів.'
          },
          'wifi165-act-clear-all-leases': {
            label: 'Виконати `clear ip dhcp binding *` глобально на всіх корпоративних і гостьових пулах.',
            feedback:
              'Критичний радіус ураження: створює ризик конфліктів IP у живих дротових і корпоративних підмережах! Обмежуйте зміни виключно `VLAN300-GUEST`.'
          }
        },
        preconditions: [
          'Перевірте, чи використовує `VLAN 300` вторинну підмережу або чи можна чисто розширити її до `/22` без перекриття суміжних діапазонів (`10.242.31.0/24`–`33.0/24`).',
          'Перевірте стан синхронізації активної пари DHCP Failover перед зміною таймерів оренди або очищенням прострочених записів.'
        ],
        riskWarning:
          'Ніколи не видаляйте активні робочі оренди, що належать підключеним пристроям, інакше негайно виникнуть конфлікти дублювання IP. Спочатку звільняйте лише застарілі записи з нульовою присутністю в ARP та списку клієнтів.',
        preventionSummary:
          'Налаштуйте алерти утилізації DHCP-пулу на рівнях 75% та 90%, застосовуйте короткий час оренди (`1–4 год`) у пулах Guest/BYOD для протидії рандомізації MAC мобільними ОС і розраховуйте підмережі публічних/івент-SSID під пікову одночасну кількість клієнтів.'
      }
    },
    {
      title: 'Uczestnicy spotkania ogólnego łączą się z Guest Wi-Fi, lecz dostają APIPA 169.254.x.x (przyczyna NIE leży po stronie Wi-Fi)',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas spotkania ogólnego (all-hands) w Auditorium A 120 gości zgłasza komunikat "Connected without Internet", a laptopy otrzymują adresy `169.254.x.x` (APIPA). Service Desk eskalował zgłoszenie jako "awaria Wi-Fi w Auditorium A".',
        reportedTopology:
          '`Guest Devices` -> `6x C9130AX APs (Auditorium A)` -> `C9800-40-WLC` -> `Guest VLAN 300 (10.242.30.0/24, dzierżawa 8 dni!)` -> `DHCP Server 10.240.1.50`.',
        initialConstraints:
          'Nie restartuj AP w Auditorium A ani nie zwiększaj mocy RF dla gości; najpierw odizoluj dokładną fazę protokołu, w której dochodzi do błędu (802.11 vs 802.1X/PSK vs DHCP vs L3).'
      },
      stage2Probes: {
        'wifi165-probe-wlc-client-state': {
          label: 'Sprawdź stan klientów na WLC oraz stan Policy Manager (`DHCP_REQD`) dla gości w Auditorium A',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): sygnał RF jest silny (`-54 dBm` / `34 dB` SNR, norma lokalizacji), a zarówno asocjacja 802.11, jak i uwierzytelnianie zakończyły się poprawnie. Każdy dotknięty klient utknął wyłącznie w fazie **DHCP IP Learn (`IP_LEARN` / `DHCP_REQD`)**.'
        },
        'wifi165-probe-dhcp-pool': {
          label: 'Sprawdź wykorzystanie puli serwera DHCP, czas dzierżawy oraz alerty `DHCPNAK`/wyczerpania dla `VLAN 300`',
          analysis:
            'Przyczyna główna o wysokim sygnale (+3 min MTTR): **to NIE jest usterka Wi-Fi RF/AP!** Pula DHCP gościa `/24` jest **wyczerpana w 100%**, ponieważ 8-dniowy czas dzierżawy przetrzymuje nieaktualne wpisy poprzednich odwiedzających oraz losowe adresy MAC systemów mobilnych.'
        },
        'wifi165-probe-rrm-dca': {
          label: 'Wymuś przeliczenie kanałów RRM DCA na AP w Auditorium A',
          analysis:
            'Mało przydatna i destrukcyjna diagnoza (+8 min MTTR): strojenie RRM nie utworzy adresów IPv4 w pełnej w 100% puli `/24` DHCP i niepotrzebnie rozłącza już działających gości.'
        }
      },
      stage3Hypotheses: {
        'wifi165-hyp-1': {
          label: 'Przyczyna główna to **wyczerpanie puli DHCP L3 (NIE Wi-Fi)**: `VLAN300-GUEST` (`/24`) osiągnął 100% wykorzystania (0 wolnych dzierżaw), ponieważ 8-dniowa dzierżawa zatrzymała stare wpisy z losowych MAC urządzeń mobilnych, pozostawiając 118 uwierzytelnionych gości z `169.254.x.x`.',
          feedback:
            'Potwierdzone przez WLC (`IP Learn` / `DHCP_REQD`, silny RF) i serwer DHCP (`244/244` zajęte, dzierżawa `8 dni`, log `No free addresses`).'
        },
        'wifi165-hyp-2': {
          label: 'Radia AP w Auditorium są przeciążone interferencją współkanałową (CCI), co blokuje asocjację 802.11.',
          feedback:
            'Obalone: klienci ukończyli asocjację i uwierzytelnianie 802.11 z `-54 dBm` RSSI / `34 dB` SNR.'
        },
        'wifi165-hyp-3': {
          label: 'Tunele CAPWAP między Auditorium A a `C9800-40-WLC` przestały działać.',
          feedback:
            'Obalone: WLC poprawnie śledzi wszystkich 118 klientów w stanie `IP Learn`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi165-act-safe': {
            label: 'Wyczyść WYŁĄCZNIE potwierdzone nieaktualne/nieaktywne dzierżawy starsze niż 4 godziny (nie aktywnych uczestników spotkania), skróć czas dzierżawy Guest do `1–2 godzin` (odpowiedni dla gości z randomizacją MAC) i zaplanuj rozszerzenie `VLAN 300` z `/24` do `/22` (lub `/21`) na przyszłe wydarzenia.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: natychmiast zwalnia adresy bez rozłączania aktywnych prelegentów i zapobiega ponownemu wyczerpaniu.'
          },
          'wifi165-act-reboot-aps': {
            label: 'Zrestartuj wszystkie 6 AP w Auditorium A, aby "wyczyścić pamięć klientów Wi-Fi".',
            feedback:
              'Nie wpływa na dzierżawy DHCP i rozłącza aktywnych uczestników podczas trwającego spotkania.'
          },
          'wifi165-act-clear-all-leases': {
            label: 'Uruchom `clear ip dhcp binding *` globalnie dla wszystkich pul korporacyjnych i gościnnych.',
            feedback:
              'Ogromny zasięg awarii: ryzykuje konflikty IP w aktywnych podsieciach przewodowych i korporacyjnych! Ograniczaj zmiany wyłącznie do `VLAN300-GUEST`.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `VLAN 300` używa podsieci wtórnej (secondary) lub czy można go bezpiecznie rozszerzyć do `/22` bez nakładania się na sąsiednie zakresy (`10.242.31.0/24`–`33.0/24`).',
          'Sprawdź synchronizację aktywnej pary DHCP Failover przed zmianą timerów dzierżawy lub odzyskiwaniem wygasłych wpisów.'
        ],
        riskWarning:
          'Nigdy nie usuwaj aktywnych dzierżaw należących do aktualnie podłączonych urządzeń, ponieważ natychmiast wystąpią konflikty duplikatów IP. Najpierw odzyskuj wyłącznie nieaktualne wpisy z zerową obecnością w ARP i liście klientów.',
        preventionSummary:
          'Konfiguruj alerty wykorzystania puli DHCP na progach 75% i 90%, stosuj krótkie czasy dzierżawy (`1–4 godz.`) dla pul Guest/BYOD w celu ograniczenia wpływu randomizacji MAC oraz wymiaruj podsieci SSID dla wydarzeń pod szczytową liczbę równoczesnych klientów.'
      }
    }
  );

  // 166
  reg(
    'wifi-sim-dns-fail-connected-no-inet',
    {
      title: 'Користувачі поверху 5 мають повні смужки Wi-Fi та валідний IP, але бачать "Connected, No Internet" (першопричина НЕ Wi-Fi)',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Відразу після нічного впровадження посилення безпеки міжмережевого екрана всі користувачі на поверсі 5 (`VLAN 115`, `10.240.115.0/24`) бачать повні смужки Wi-Fi, валідну адресу IPv4 та жовте попередження Windows `"No internet access"`. Поверхи 1–4 працюють без змін.',
        reportedTopology:
          '`Floor 5 Clients (VLAN 115)` -> `C9130AX APs` -> `C9800-40-WLC` -> `CORE-01 (SVI 115 + ACL_FL5_OUT)` -> `Internal DNS 10.240.1.53 (UDP/TCP 53)`.',
        initialConstraints:
          'Не відкочуйте увесь реліз посилення безпеки firewall і не переводьте поверх 5 у Guest VLAN; точно ізолюйте, який саме трафік поверху 5 не проходить.'
      },
      stage2Probes: {
        'wifi166-probe-ip-vs-dns': {
          label: 'Із ноутбука на поверсі 5 порівняти ping до шлюзу та прямого IP (`198.51.100.10`) з `nslookup intranet.corp.example`',
          analysis:
            'Високосигнальна ізоляція (+2 хв MTTR): **це НЕ проблема Wi-Fi!** ICMP і HTTP за прямим IP чисто проходять через бездротовий канал із RTT 2 мс до шлюзу. Збоїть виключно **розвʼязання DNS**, що й викликає попередження ОС про "No internet" / captive portal.'
        },
        'wifi166-probe-acl-hits': {
          label: 'Перевірити вихідний ACL на SVI `VLAN 115` (`ACL_FL5_OUT`) на `CORE-01` на наявність дропів UDP/TCP `53`',
          analysis:
            'Високосигнальна першопричина (+2 хв MTTR): під час нічного посилення ACL помилково вписали порт `123` (NTP) замість порту `53` (DNS) у бік `10.240.1.53`, через що кожен DNS-запит поверху 5 потрапляє під явний deny `99` (6 482 спрацювання)!'
        },
        'wifi166-probe-ap-power': {
          label: 'Виконати `show ap dot11 5ghz summary` і перевірити рівні потужності Tx на поверсі 5',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): класична пастка під час розбору заявок "Connected, no internet" — завжди за 10 секунд тестуйте ланцюг Gateway IP -> External IP -> DNS name, перш ніж чіпати бездротову мережу!'
        }
      },
      stage3Hypotheses: {
        'wifi166-hyp-1': {
          label: 'Першопричина — **помилка конфігурації ACL на L3/L4 (НЕ Wi-Fi)**: у `ACL_FL5_IN` дозволено порт `123` замість `53` (UDP/TCP) до DNS `10.240.1.53`, що відкидає всі DNS-запити (hitcnt=6 482), хоча Wi-Fi, DHCP, ICMP та HTTP за прямим IP працюють.',
          feedback:
            'Підтверджено успішним прямим доступом за IP (`ping`/`curl` OK), таймаутом `nslookup` і одруківкою в рядку 30 `ACL_FL5_IN` (`eq 123` замість `eq 53`).'
        },
        'wifi166-hyp-2': {
          label: 'AP поверху 5 втратили WAN-площину керування CAPWAP до `C9800-40-WLC`.',
          feedback:
            'Спростовано: ICMP до `198.51.100.10` та HTTP `200 OK` за прямим IP вільно проходять через AP поверху 5 та WLC.'
        },
        'wifi166-hyp-3': {
          label: 'DHCP видав клієнтам поверху 5 недійсний шлюз за замовчуванням.',
          feedback:
            'Спростовано: `ping 10.240.115.1` проходить за 2 мс і зовнішня маршрутизація до `198.51.100.10` працює.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi166-act-safe': {
            label: 'Вставити явні записи `permit udp` і `permit tcp` на порт `53` виключно до авторизованих внутрішніх DNS-резолверів (`10.240.1.53`, а також резервного за наявності) в `ACL_FL5_IN`, зберігши решту політик посилення безпеки, після чого перевірити `nslookup` і зняття попередження Windows NCSI у браузері.',
            feedback:
              'Правильне мінімальне детерміноване рішення: відновлює DNS (включно з TCP fallback для >512 Б / DNSSEC) без послаблення hardening-ACL.'
          },
          'wifi166-act-remove-acl': {
            label: 'Повністю видалити `ip access-group ACL_FL5_IN in` з інтерфейсу `Vlan115`.',
            feedback:
              'Порушує обмеження та вимоги безпеки: відкриває необмежений латеральний доступ east-west з поверху 5.'
          },
          'wifi166-act-public-dns': {
            label: 'Попросити користувачів поверху 5 вручну прописати публічний DNS `198.51.100.53` на ноутбуках.',
            feedback:
              'Усе одно не спрацює, оскільки `ACL_FL5_IN` відкидає вихідний UDP/TCP `53` до `any`, та ще й зламає внутрішній split-DNS для AD/інтранету!'
          }
        },
        preconditions: [
          'Перевірте обидві IP-адреси внутрішніх DNS-резолверів (основного та резервного), заданих у DHCP Option 6 для `VLAN 115`.',
          'Переконайтеся, що дозволено як `udp`, так і `tcp` порт `53` (необхідно для DNSSEC, великих SRV/AD-записів та усічених відповідей).'
        ],
        riskWarning:
          'Вставляйте конкретні порядкові номери ACE вище `99 deny ip any any log` (`31`, `32`), замість повної заміни ACL, щоб уникнути короткочасних втрат пакетів.',
        preventionSummary:
          'Запускайте автоматизовані синтетичні перевірки (DHCP -> Ping шлюзу -> Прямий IP -> DNS Lookup -> HTTPS) відразу після кожного впровадження ACL/firewall перед закриттям вікна змін.'
      }
    },
    {
      title: 'Użytkownicy na piętrze 5 mają pełny zasięg Wi-Fi i poprawny IP, lecz widzą "Connected, No Internet" (przyczyna NIE leży po stronie Wi-Fi)',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Natychmiast po nocnym wdrożeniu utwardzania zapory sieciowej wszyscy użytkownicy na piętrze 5 (`VLAN 115`, `10.240.115.0/24`) widzą pełne paski Wi-Fi, poprawny adres IPv4 oraz żółte ostrzeżenie Windows `"No internet access"`. Piętra 1–4 działają bez problemu.',
        reportedTopology:
          '`Floor 5 Clients (VLAN 115)` -> `C9130AX APs` -> `C9800-40-WLC` -> `CORE-01 (SVI 115 + ACL_FL5_OUT)` -> `Internal DNS 10.240.1.53 (UDP/TCP 53)`.',
        initialConstraints:
          'Nie wycofuj całego pakietu utwardzania zapory i nie przenoś piętra 5 do Guest VLAN; precyzyjnie odizoluj, który ruch piętra 5 jest blokowany.'
      },
      stage2Probes: {
        'wifi166-probe-ip-vs-dns': {
          label: 'Z laptopa na piętrze 5 porównaj ping do bramy i bezpośredniego IP (`198.51.100.10`) z `nslookup intranet.corp.example`',
          analysis:
            'Izolacja o wysokim sygnale (+2 min MTTR): **to NIE jest problem Wi-Fi!** ICMP oraz HTTP na bezpośredni IP działają przez łącze bezprzewodowe z RTT 2 ms do bramy. Nie działa wyłącznie **rozwiązywanie nazw DNS**, co wyzwala ostrzeżenie systemu o braku internetu / captive portal.'
        },
        'wifi166-probe-acl-hits': {
          label: 'Sprawdź wyjściowy ACL na SVI `VLAN 115` (`ACL_FL5_OUT`) na `CORE-01` pod kątem blokad UDP/TCP `53`',
          analysis:
            'Przyczyna główna o wysokim sygnale (+2 min MTTR): w nocnym wdrożeniu utwardzania ACL wpisano port `123` (NTP) zamiast `53` (DNS) do `10.240.1.53`, przez co każde zapytanie DNS z piętra 5 trafia w jawny deny `99` (6 482 trafienia)!'
        },
        'wifi166-probe-ap-power': {
          label: 'Uruchom `show ap dot11 5ghz summary` i sprawdź poziomy mocy Tx AP na piętrze 5',
          analysis:
            'Mało przydatna diagnoza (+5 min MTTR): klasyczna pułapka przy zgłoszeniach "Connected, no internet" — zawsze w 10 sekund testuj kolejno Gateway IP -> External IP -> DNS name, zanim dotkniesz sieci bezprzewodowej!'
        }
      },
      stage3Hypotheses: {
        'wifi166-hyp-1': {
          label: 'Przyczyna główna to **błąd konfiguracji ACL w warstwie L3/L4 (NIE Wi-Fi)**: `ACL_FL5_IN` zezwolił na port `123` zamiast `53` (UDP/TCP) do serwera DNS `10.240.1.53`, blokując wszystkie zapytania DNS (hitcnt=6 482), podczas gdy Wi-Fi, DHCP, ICMP i HTTP po IP działają.',
          feedback:
            'Potwierdzone przez działający ruch po bezpośrednim IP (`ping`/`curl` OK), timeout `nslookup` oraz literówkę w linii 30 `ACL_FL5_IN` (`eq 123` zamiast `eq 53`).'
        },
        'wifi166-hyp-2': {
          label: 'AP na piętrze 5 utraciły płaszczyznę sterowania CAPWAP WAN do `C9800-40-WLC`.',
          feedback:
            'Obalone: ICMP do `198.51.100.10` i HTTP `200 OK` po bezpośrednim IP przechodzą przez AP piętra 5 oraz WLC bez błędów.'
        },
        'wifi166-hyp-3': {
          label: 'Serwer DHCP przekazał klientom piętra 5 nieprawidłową bramę domyślną.',
          feedback:
            'Obalone: `ping 10.240.115.1` odpowiada w 2 ms, a routing zewnętrzny do `198.51.100.10` działa poprawnie.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi166-act-safe': {
            label: 'Wstaw jawne wpisy `permit udp` i `permit tcp` na port `53` wyłącznie do autoryzowanych wewnętrznych serwerów DNS (`10.240.1.53` oraz zapasowego, jeśli istnieje) w `ACL_FL5_IN`, zachowując resztę utwardzania ACL, następnie sprawdź `nslookup` oraz ustąpienie alertu Windows NCSI.',
            feedback:
              'Poprawna minimalna i deterministyczna poprawka: przywraca DNS (w tym TCP fallback dla >512 B / DNSSEC) bez osłabiania utwardzonego ACL.'
          },
          'wifi166-act-remove-acl': {
            label: 'Usuń całkowicie `ip access-group ACL_FL5_IN in` z interfejsu `Vlan115`.',
            feedback:
              'Narusza ograniczenia i politykę bezpieczeństwa: otwiera nieograniczony ruch lateralny east-west z piętra 5.'
          },
          'wifi166-act-public-dns': {
            label: 'Poleć użytkownikom piętra 5 ręczne ustawienie publicznego DNS `198.51.100.53` na laptopach.',
            feedback:
              'I tak nie zadziała, ponieważ `ACL_FL5_IN` blokuje wychodzący UDP/TCP `53` do `any`, a dodatkowo psuje wewnętrzny split-DNS dla AD/intranetu!'
          }
        },
        preconditions: [
          'Zweryfikuj adresy IP zarówno podstawowego, jak i zapasowego wewnętrznego resolvera DNS podanego w DHCP Option 6 dla `VLAN 115`.',
          'Potwierdź, że dozwolone są zarówno `udp`, jak i `tcp` port `53` (wymagane dla DNSSEC, dużych rekordów SRV/AD oraz obciętych odpowiedzi).'
        ],
        riskWarning:
          'Wstawiaj konkretne numery sekwencji ACE przed `99 deny ip any any log` (`31`, `32`), zamiast podmieniać całą listę ACL, aby uniknąć chwilowej utraty pakietów.',
        preventionSummary:
          'Uruchamiaj zautomatyzowane testy syntetyczne (DHCP -> Ping bramy -> Bezpośrednie IP -> DNS Lookup -> HTTPS) natychmiast po każdym wdrożeniu ACL/zapory przed zamknięciem okna zmian.'
      }
    }
  );

  // 167
  reg(
    'wifi-sim-slow-wifi-strong-rssi-util',
    {
      title: 'Користувачі мають повні смужки (-48 dBm RSSI), але отримують лише 3 Mbps на 2.4 GHz',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Команди маркетингу у відкритому офісі (`Floor 2`) скаржаться, що демонстрація екрана в Zoom зависає, а завантаження повзуть на рівні `2–3 Mbps`, хоча ноутбуки показують повні смужки Wi-Fi (`-48 dBm` RSSI).',
        reportedTopology:
          '`85 Laptops + Phones` -> `10x C9130AX APs (Floor 2)` -> `C9800-40-WLC` -> `10 Gbps Uplink` (чисті WAN/LAN).',
        initialConstraints:
          'Не підвищуйте потужність Tx точок доступу (сигнал уже `-48 dBm`); виправте ефективність ефірного часу та перевірте, чи справді існують застарілі пристрої лише `802.11b`.'
      },
      stage2Probes: {
        'wifi167-probe-client-band-util': {
          label: 'Перевірити діапазон уражених клієнтів (`2.4` vs `5 GHz`), узгоджену швидкість PHY та утилізацію каналу AP',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): повні смужки сигналу (`-48 dBm`) вимірюють лише потужність прийнятого сигналу й ігнорують **конкуренцію за ефірний час (airtime contention)**! Утилізація каналу `88%` на 2.4 GHz (через 62 ноутбуки, скупчені лише на 3 неперекривних каналах `1/6/11`, поки 5 GHz має `22%`) обвалює пропускну здатність до однозначних Mbps.'
        },
        'wifi167-probe-rates-beacon-overhead': {
          label: 'Перевірити базові/обовʼязкові швидкості RF-профілю 2.4 GHz та накладні витрати Beacon/кількості SSID',
          analysis:
            'Високосигнальна першопричина (+2 хв MTTR): поєднання базової швидкості `1 Mbps`, `6 SSID` і `10` активних радіомодулів 2.4 GHz без Band Select / client steering спалює величезну частку ефірного часу самими кадрами керування (точний відсоток залежить від розміру beacon і середовища). Примітка: наведені значення RSSI/утилізації є локальними спостереженнями, а не універсальними порогами.'
        },
        'wifi167-probe-wan-speedtest': {
          label: 'Запустити дротовий тест `iperf3` із порту комутатора поверху 2 до сервера в ЦОД',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): підтверджує, що дротова мережа/WAN не є вузьким місцем, але не пояснює, чому Wi-Fi дає лише 3 Mbps — спершу перевіряйте розподіл за діапазонами, утилізацію каналу й базові швидкості.'
        }
      },
      stage3Hypotheses: {
        'wifi167-hyp-1': {
          label: 'Попри сильний RSSI `-48 dBm`, **перенасичення ефіру 2.4 GHz (`88%` утилізації каналу)** через 62 ноутбуки на каналах `1/6/11`, `6` активних SSID та обовʼязкові базові швидкості `1/2/5.5/11 Mbps` знижує пропускну здатність до ~3 Mbps, тоді як 5 GHz майже вільний (`22%`).',
          feedback:
            'Підтверджено `show ap dot11 24ghz summary` (`88%` утилізації на Ch 1, `62` ноутбуки на 2.4 GHz) та RF-профілем (`1,2,5.5,11 Mbps` обовʼязкові, `6` SSID).'
        },
        'wifi167-hyp-2': {
          label: 'Потужність передачі AP занадто низька (`-48 dBm`), що спричиняє слабку модуляцію сигналу.',
          feedback:
            'Спростовано: `-48 dBm` — надзвичайно сильний сигнал (підвищення потужності Tx лише погіршить міжканальну конкуренцію!).'
        },
        'wifi167-hyp-3': {
          label: 'Канал WAN для поверху 2 обмежений на рівні 3 Mbps.',
          feedback:
            'Спростовано: дротовий тест `iperf3` показав `940 Mbps`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi167-act-safe': {
            label: 'Переконатися, що не залишилося жодного застарілого IoT-пристрою лише `802.11b`; прибрати зайві SSID з 2.4 GHz (бажано <=3 на діапазон), вимкнути швидкості `1/2/5.5/11` та зробити `12 Mbps` обовʼязковою на 2.4 GHz (спершу пілот), увімкнути **Band Select / пріоритет 5 GHz/6 GHz** і FRA (вимкнувши надлишкові співканальні радіо 2.4 GHz за щільного покриття), та заміряти зниження утилізації.',
            feedback:
              'Правильне рішення з RF-інженерії: різко зменшує накладні витрати beacon/керування, переносить дводіапазонні клієнти на чистіші канали 5 GHz і знижує конкуренцію за канал.'
          },
          'wifi167-act-40mhz-24': {
            label: 'Розширити ширину каналу 2.4 GHz з `20 MHz` до `40 MHz` для подвоєння пропускної здатності.',
            feedback:
              'Груба помилка RF: `40 MHz` поглинає майже весь діапазон 2.4 GHz одним каналом, різко посилюючи суміжні та міжканальні завади!'
          },
          'wifi167-act-max-tx-power': {
            label: 'Примусово виставити максимальну потужність Tx (`power local 1`) на всіх радіо 2.4 GHz.',
            feedback:
              'Погіршує міжканальну інтерференцію (CCI) та ще сильніше привʼязує ноутбуки до 2.4 GHz, бо цей діапазон поширюється далі за 5 GHz!'
          }
        },
        preconditions: [
          'Перевірте, чи немає активних застарілих сканерів, інфузійних помп або старих датчиків лише `802.11b`, яким потрібні швидкості `1/2/5.5/11 Mbps`, перш ніж їх вимикати.',
          'Оцініть вплив скорочення кількості SSID на діапазон і обережно налаштовуйте FRA (`Flexible Radio Assignment`) у щільних офісах.'
        ],
        riskWarning:
          'Вимкнення швидкостей `1–11 Mbps` трохи зменшує межу комірки й миттєво відключає будь-які справжні `802.11b`-only клієнти. Спочатку протестуйте на одній зоні поверху 2 або поза робочими годинами.',
        preventionSummary:
          'Відстежуйте **Channel Utilization** та **Band Distribution** поряд із RSSI на панелях Wireless Assurance, тримайте кількість SSID мінімальною (оптимально <=3 на діапазон), не залишайте швидкості `802.11b` без підтвердженої потреби в обладнанні й завжди тримайте 2.4 GHz на `20 MHz`.'
      }
    },
    {
      title: 'Użytkownicy mają pełny zasięg (-48 dBm RSSI), lecz osiągają tylko 3 Mbps w paśmie 2.4 GHz',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Zespoły marketingu w otwartym biurze (`Floor 2`) zgłaszają, że udostępnianie ekranu w Zoom zacina się, a pobieranie spada do `2–3 Mbps`, mimo że laptopy pokazują pełne paski Wi-Fi (`-48 dBm` RSSI).',
        reportedTopology:
          '`85 Laptops + Phones` -> `10x C9130AX APs (Floor 2)` -> `C9800-40-WLC` -> `10 Gbps Uplink` (czyste WAN/LAN).',
        initialConstraints:
          'Nie zwiększaj mocy Tx punktów dostępowych (sygnał wynosi już `-48 dBm`); popraw efektywność czasu radiowego (airtime) i zweryfikuj, czy w ogóle istnieje starszy sprzęt obsługujący tylko `802.11b`.'
      },
      stage2Probes: {
        'wifi167-probe-client-band-util': {
          label: 'Sprawdź pasmo dotkniętych klientów (`2.4` vs `5 GHz`), wynegocjowaną prędkość PHY i wykorzystanie kanału AP',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): pełne paski zasięgu (`-48 dBm`) mierzą wyłącznie moc odbieranego sygnału i ignorują **rywalizację o czas radiowy (airtime contention)**! Wykorzystanie kanału `88%` w 2.4 GHz (62 laptopy stłoczone na zaledwie 3 nienakładających się kanałach `1/6/11`, gdy 5 GHz ma `22%`) zbija przepustowość do jednocyfrowych Mbps.'
        },
        'wifi167-probe-rates-beacon-overhead': {
          label: 'Sprawdź podstawowe/obowiązkowe prędkości profilu RF 2.4 GHz oraz narzut Beaconów / liczby SSID',
          analysis:
            'Przyczyna główna o wysokim sygnale (+2 min MTTR): połączenie prędkości bazowej `1 Mbps`, `6 SSID` i `10` aktywnych radiów 2.4 GHz bez Band Select / sterowania klientami zużywa ogromną część czasu radiowego na same ramki zarządzające (dokładny narzut zależy od rozmiaru beaconu i otoczenia). Uwaga: wartości RSSI/utylizacji to obserwacje lokalne, nie progi uniwersalne.'
        },
        'wifi167-probe-wan-speedtest': {
          label: 'Uruchom przewodowy test `iperf3` z portu przełącznika piętra 2 do serwera w DC',
          analysis:
            'Mało przydatna diagnoza (+4 min MTTR): potwierdza, że sieć przewodowa/WAN nie jest wąskim gardłem, lecz nie wyjaśnia, dlaczego Wi-Fi daje tylko 3 Mbps — zawsze sprawdzaj najpierw rozkład pasm, utylizację kanału i prędkości podstawowe.'
        }
      },
      stage3Hypotheses: {
        'wifi167-hyp-1': {
          label: 'Mimo silnego RSSI `-48 dBm`, **nasycenie czasu radiowego 2.4 GHz (`88%` utylizacji kanału)** przez 62 laptopy na kanałach `1/6/11`, `6` rozgłaszanych SSID oraz obowiązkowe prędkości `1/2/5.5/11 Mbps` ogranicza przepustowość do ~3 Mbps, podczas gdy 5 GHz pozostaje niemal wolne (`22%`).',
          feedback:
            'Potwierdzone przez `show ap dot11 24ghz summary` (`88%` utylizacji na Ch 1, `62` laptopy w 2.4 GHz) oraz profil RF (`1,2,5.5,11 Mbps` obowiązkowe, `6` SSID).'
        },
        'wifi167-hyp-2': {
          label: 'Moc Tx AP jest zbyt niska (`-48 dBm`), co powoduje słabą modulację sygnału.',
          feedback:
            'Obalone: `-48 dBm` to bardzo silny sygnał (podniesienie mocy Tx tylko pogorszyłoby rywalizację współkanałową!).'
        },
        'wifi167-hyp-3': {
          label: 'Łącze WAN piętra 2 jest ograniczone do 3 Mbps.',
          feedback:
            'Obalone: przewodowy test `iperf3` wykazał `940 Mbps`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi167-act-safe': {
            label: 'Potwierdź brak urządzeń wyłącznie `802.11b`; ogranicz zbędne SSID w 2.4 GHz (optymalnie <=3 na pasmo), wyłącz prędkości `1/2/5.5/11` i ustaw `12 Mbps` jako obowiązkową w 2.4 GHz (najpierw pilotaż), włącz **Band Select / preferencję 5 GHz/6 GHz** oraz FRA (wyłączając nadmiarowe radia współkanałowe 2.4 GHz przy gęstym pokryciu), następnie zmierz spadek utylizacji.',
            feedback:
              'Poprawna poprawka inżynierii RF: znacząco redukuje narzut beaconów/zarządzania, przenosi klientów dwupasmowych na czystsze kanały 5 GHz i zmniejsza kolizje współkanałowe.'
          },
          'wifi167-act-40mhz-24': {
            label: 'Poszerz szerokość kanału 2.4 GHz z `20 MHz` do `40 MHz`, aby podwoić przepustowość.',
            feedback:
              'Poważny błąd RF: `40 MHz` pochłania niemal całe pasmo 2.4 GHz jednym kanałem, gwałtownie nasilając zakłócenia sąsiednio- i współkanałowe!'
          },
          'wifi167-act-max-tx-power': {
            label: 'Wymuś maksymalną moc Tx (`power local 1`) na wszystkich radiach AP 2.4 GHz.',
            feedback:
              'Pogarsza interferencję współkanałową (CCI) i jeszcze mocniej przykleja laptopy do 2.4 GHz, gdyż pasmo to rozchodzi się dalej niż 5 GHz!'
          }
        },
        preconditions: [
          'Zweryfikuj, czy żadne aktywne starsze skanery, pompy infuzyjne lub czujniki `802.11b`-only nie wymagają prędkości `1/2/5.5/11 Mbps` przed ich wyłączeniem.',
          'Sprawdź wpływ redukcji liczby SSID na pasmo i ostrożnie dostosuj FRA (`Flexible Radio Assignment`) w gęstych biurach.'
        ],
        riskWarning:
          'Wyłączenie prędkości `1–11 Mbps` nieznacznie zmniejsza krawędź komórki i natychmiast rozłącza wszelkich rzeczywistych klientów `802.11b`-only. Przetestuj najpierw na jednej strefie piętra 2 lub poza godzinami pracy.',
        preventionSummary:
          'Monitoruj **Channel Utilization** i **Band Distribution** obok RSSI na panelach Wireless Assurance, utrzymuj małą liczbę SSID (najlepiej <=3 na pasmo), unikaj prędkości `802.11b` bez udokumentowanej potrzeby sprzętowej i zawsze utrzymuj w 2.4 GHz szerokość `20 MHz`.'
      }
    }
  );

  // 168
  reg(
    'wifi-sim-high-retries-hidden-node',
    {
      title: 'Значна втрата пакетів і 48% повторних передач лише при одночасній роботі двох проходів складу',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час пікових змін комплектування у логістичному корпусі `L04` сесії планшетів WMS зависають, коли оператори працюють у протилежних кінцях проходу Aisle 4 (`AP-L04-A4` на стелі по центру). Ранкові тести з одним користувачем проходять бездоганно.',
        reportedTopology:
          '`Tablet West (11 dBm Tx)` <--металеві стелажі блокують прямий огляд--> `AP-L04-A4 (стеля по центру, 20 dBm Tx)` <--металеві стелажі--> `Tablet East (11 dBm Tx)`.',
        initialConstraints:
          'Не переставляйте сталеві стелажі та не замінюйте всі AP негайно; підтвердьте механізм колізій за лічильниками retries і застосуйте точкове помʼякшення.'
      },
      stage2Probes: {
        'wifi168-probe-retry-stats': {
          label: 'Перевірити `show ap name AP-L04-A4 dot11 5ghz stats`, порівнявши RTS/CTS, retries і навантаження (1 користувач vs пік)',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): обидва кінці чітко чують `AP-L04-A4` (23–24 dB SNR), а retries злітають **лише під час одночасної передачі** (`46%–49%` retries + `38%` помилок FCS). Сталеві стелажі послаблюють сигнал між планшетами, тому West і East **не чують взаємне прослуховування носія (CSMA/CA)** — класична колізія **прихованого вузла (Hidden Node)**!'
        },
        'wifi168-probe-pcap-air': {
          label: 'Зняти вибірку ефірних кадрів (симуляція iCAP / monitor mode) поблизу `AP-L04-A4`',
          analysis:
            'Високосигнальне підтвердження (+3 хв MTTR): перехоплення в ефірі підтверджує одночасні нескоординовані uplink-передачі без жодного кадру резервування RTS/CTS та асиметрію потужності Tx між AP і планшетом.'
        },
        'wifi168-probe-dns-latency': {
          label: 'Перевірити затримку DNS-сервера з підмережі WMS корпусу `L04`',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): DNS не може пояснити 49% повторів L2 802.11 і 38% помилок FCS, які зʼявляються лише під час одночасної передачі кількох планшетів.'
        }
      },
      stage3Hypotheses: {
        'wifi168-hyp-1': {
          label: 'Сталеві стелажі блокують взаємну чутність між планшетами West і East, тоді як обидва чітко чують центральну AP, створюючи **колізії прихованого вузла (Hidden-Node)** (46%–49% retries і 38% FCS), посилені вимкненим RTS/CTS (`2347 B`) та асиметрією потужності Tx.',
          feedback:
            'Підтверджено стрибком retries між простоєм і піком (6% -> 49%), високими помилками FCS (38%), добрим SNR до AP (23–24 dB) і відсутністю кадрів RTS/CTS.'
        },
        'wifi168-hyp-2': {
          label: 'Невідповідність дуплексу на порту комутатора AP пошкоджує кадри.',
          feedback:
            'Спростовано: ранкові тести з одним користувачем показують 6% retries і чистий трафік; помилки дуплексу не викликають сплесків 802.11 FCS при одночасному ефірі кількох планшетів.'
        },
        'wifi168-hyp-3': {
          label: 'Планшети WMS занадто далеко від `AP-L04-A4` і падають нижче `-88 dBm` RSSI.',
          feedback:
            'Спростовано: обидва планшети (West і East) мають SNR 23–24 dB безпосередньо на `AP-L04-A4`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi168-act-safe': {
            label: 'Знизити **RTS Threshold** у складському RF-профілі (наприклад, `256–512 B` для тесту — компроміс: незначні накладні витрати керування проти усунення колізій), збалансувати потужність Tx AP ближче до планшетів (наприклад, `12–14 dBm` із планом спрямованих антен на проходах у наступній фазі) та перевірити падіння retries у пікову зміну.',
            feedback:
              'Правильне RF-рішення: вмикає віртуальний контроль носія (NAV через широкомовний CTS від AP), тому приховані вузли відкладають передачу навіть за блокування прямої чутності стелажами.'
          },
          'wifi168-act-boost-power': {
            label: 'Збільшити потужність Tx `AP-L04-A4` з `20 dBm` до максимуму `27 dBm`.',
            feedback:
              'Погіршує проблему: НЕ змушує планшети West чути East крізь металеві стелажі — лише розширює домен колізій!'
          },
          'wifi168-act-disable-ack': {
            label: 'Вимкнути повторні передачі 802.11 на WLAN, щоб обнулити лічильники retries.',
            feedback:
              'Маскування метрик повністю ламає TCP/WMS, перетворюючи відновлювані L2-повтори на мовчазні втрати пакетів.'
          }
        },
        preconditions: [
          'Підтвердьте точні розміри корисного навантаження WMS (щоб обрати ефективний поріг RTS без запуску RTS/CTS на крихітних 64-байтних keepalive).',
          'Враховуйте, що налаштування порога RTS/CTS — це компроміс RF: протестуйте пропускну здатність і затримки у пікову зміну перед глобальним застосуванням; пороги залежать від середовища й чіпсета.'
        ],
        riskWarning:
          'Памʼятайте: задання порога RTS на **AP** захищає downlink-кадри від AP до клієнта; повноцінне усунення прихованих вузлів на uplink також потребує клієнтської політики RTS (MDM) або **спрямованих антен на AP** вздовж кожного проходу без надмірно великих зон перекриття!',
        preventionSummary:
          'Проєктуйте склади з високими стелажами на основі прогнозного моделювання Ekahau та спрямованих патч-антен на кінцях проходів (симетрична потужність і локалізація комірок), і перевіряйте RTS/CTS на AP і клієнтах під час приймального тестування під піковим навантаженням.'
      }
    },
    {
      title: 'Poważna utrata pakietów i 48% retransmisji wyłącznie przy jednoczesnej transmisji z dwóch alejek magazynu',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas szczytowych zmian kompletacji w budynku logistycznym `L04` sesje tabletów WMS zacinają się, gdy operatorzy pracują na przeciwnych końcach alejki Aisle 4 (`AP-L04-A4` na środku sufitu). Poranne testy jednego użytkownika działają bezbłędnie.',
        reportedTopology:
          '`Tablet West (11 dBm Tx)` <--metalowe regały blokują widoczność--> `AP-L04-A4 (środek sufitu, 20 dBm Tx)` <--metalowe regały--> `Tablet East (11 dBm Tx)`.',
        initialConstraints:
          'Nie przestawiaj stalowych regałów ani nie wymieniaj natychmiast wszystkich AP; potwierdź mechanizm kolizji na podstawie liczników retransmisji i zastosuj celowane złagodzenie.'
      },
      stage2Probes: {
        'wifi168-probe-retry-stats': {
          label: 'Sprawdź `show ap name AP-L04-A4 dot11 5ghz stats`, porównując RTS/CTS, retry oraz ruch jednego użytkownika vs szczyt',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): oba końce wyraźnie słyszą `AP-L04-A4` (23–24 dB SNR), a retransmisje skaczą **wyłącznie podczas jednoczesnej transmisji** (`46%–49%` retry + `38%` błędów FCS). Stalowe regały tłumią sygnał między tabletami, więc West i East **nie słyszą wzajemnie swojego carrier sense (CSMA/CA)** — klasyczna kolizja **ukrytego węzła (Hidden Node)**!'
        },
        'wifi168-probe-pcap-air': {
          label: 'Przechwyć próbkę ramek radiowych (symulacja iCAP / tryb monitor) w pobliżu `AP-L04-A4`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+3 min MTTR): próbka radiowa potwierdza jednoczesne nieskoordynowane transmisje uplink bez żadnych ramek rezerwacyjnych RTS/CTS oraz asymetrię mocy Tx między AP a tabletem.'
        },
        'wifi168-probe-dns-latency': {
          label: 'Sprawdź opóźnienie serwera DNS z podsieci WMS w budynku `L04`',
          analysis:
            'Mało przydatna diagnoza (+5 min MTTR): DNS nie może wyjaśnić 49% retransmisji L2 802.11 i 38% błędów FCS występujących wyłącznie przy równoczesnej transmisji wielu tabletów.'
        }
      },
      stage3Hypotheses: {
        'wifi168-hyp-1': {
          label: 'Stalowe regały blokują wzajemną słyszalność tabletów West i East, podczas gdy oba słyszą wyraźnie centralny AP, wywołując **kolizje ukrytego węzła (Hidden-Node)** (46%–49% retry i 38% FCS), potęgowane przez wyłączony RTS/CTS (`2347 B`) oraz asymetrię mocy Tx.',
          feedback:
            'Potwierdzone skokiem retry między ciszą a szczytem (6% -> 49%), wysokimi błędami FCS (38%), dobrym SNR przy AP (23–24 dB) i brakiem ramek RTS/CTS.'
        },
        'wifi168-hyp-2': {
          label: 'Niezgodność dupleksu portu Ethernet przełącznika AP uszkadza ramki.',
          feedback:
            'Obalone: poranne testy pojedynczego użytkownika wykazują 6% retry i czysty ruch; błędy dupleksu nie powodują wybuchów FCS 802.11 skorelowanych z równoległym czasem radiowym.'
        },
        'wifi168-hyp-3': {
          label: 'Tablety WMS są za daleko od `AP-L04-A4` i spadają poniżej `-88 dBm` RSSI.',
          feedback:
            'Obalone: zarówno tablet West, jak i East osiągają 23–24 dB SNR bezpośrednio na `AP-L04-A4`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi168-act-safe': {
            label: 'Obniż **RTS Threshold** w magazynowym profilu RF (np. `256–512 B` testowo — kompromis: lekki narzut ramek sterujących vs eliminacja kolizji), wyrównaj moc Tx AP bliżej możliwości tabletów (np. `12–14 dBm` oraz rozważ anteny kierunkowe w alejkach w kolejnej fazie) i zweryfikuj spadek retransmisji na szczytowej zmianie.',
            feedback:
              'Poprawna korekta RF: włącza wirtualne nasłuchiwanie nośnika (NAV przez rozsyłane przez AP CTS), dzięki czemu ukryte węzły odraczają nadawanie mimo blokady widoczności przez regały.'
          },
          'wifi168-act-boost-power': {
            label: 'Podnieś moc Tx `AP-L04-A4` z `20 dBm` do maksimum `27 dBm`.',
            feedback:
              'Pogarsza problem: NIE sprawi, że tablet West usłyszy East przez stalowe regały — wyłącznie powiększa domenę kolizji!'
          },
          'wifi168-act-disable-ack': {
            label: 'Wyłącz retransmisje 802.11 na WLAN, aby wyzerować liczniki retry.',
            feedback:
              'Maskowanie metryk całkowicie psuje TCP/WMS, zamieniając odzyskiwalne retransmisje L2 w cichą utratę pakietów.'
          }
        },
        preconditions: [
          'Zweryfikuj rzeczywiste rozmiary ładunków WMS (aby dobrać skuteczny próg RTS bez wymuszania RTS/CTS dla drobnych 64-bajtowych keepalive).',
          'Pamiętaj, że strojenie progu RTS/CTS to kompromis RF: zmierz przepustowość i opóźnienia na zmianie szczytowej przed szerszym wdrożeniem; wartości zależą od otoczenia i chipsetu.'
        ],
        riskWarning:
          'Pamiętaj, że ustawienie progu RTS na **AP** chroni ramki downlink z AP do klienta; skuteczna ochrona uplink przed ukrytym węzłem wymaga też polityki RTS po stronie klienta (MDM) albo **anten kierunkowych AP** obsługujących poszczególne alejki bez nadmiernego nakładania się komórek!',
        preventionSummary:
          'Projektuj magazyny wysokiego składowania za pomocą predykcyjnego Ekahau oraz anten panelowych kierunkowych na końcach alejek (symetryczna moc i ograniczenie komórek) i weryfikuj ustawienia RTS/CTS po stronie AP oraz klientów podczas testów odbiorowych pod pełnym obciążeniem.'
      }
    }
  );

  // 169
  reg(
    'wifi-sim-sticky-client-tx-power',
    {
      title: 'Ручні сканери чіпляються за далеку AP на -81 dBm, стоячи прямо під ближчою AP',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Оператори переходять від Dock 1 до Dock 6 із ручними сканерами (максимальна потужність Tx `11 dBm`). Сканери лишаються привʼязаними до `AP-DOCK1` на `-81 dBm` uplink із повільною реакцією навіть за 4 метри під `AP-DOCK6` (сигнал `-49 dBm`!).',
        reportedTopology:
          '`Handheld Scanner (11 dBm Tx)` -> `AP-DOCK1..6 (потужність 5 GHz вручну зафіксована на 20 dBm / 100 mW)` -> `C9800-40-WLC`.',
        initialConstraints:
          'Не покладайтеся лише на агресивне примусове відключення (deauth kick) клієнтів на WLC, яке перериває TCP-потоки WMS; спершу виправте симетрію RF-комірок.'
      },
      stage2Probes: {
        'wifi169-probe-asymmetry': {
          label: 'Порівняти потужність Tx downlink AP (`show ap dot11 5ghz summary`) із RSSI/потужністю uplink сканера на `AP-DOCK1`',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): класичний **9 dB асиметричний бюджет каналу**! `AP-DOCK1` транслює beacon на `20 dBm`, тому сканер чує `AP-DOCK1` на `-68 dBm` — комфортно ВИЩЕ типового тригера роумінгу — і **не усвідомлює, що його слабкий `11 dBm` uplink долітає до `AP-DOCK1` на `-81 dBm`**! (Памʼятайте: точні тригери роумінгу суттєво різняться залежно від виробника/ОС клієнта.)'
        },
        'wifi169-probe-txpower-config': {
          label: 'Перевірити, чи вимкнено RRM TPC, та стан параметрів `802.11k`/`802.11v` на `OPS-WIFI`',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): статичні AP на максимальній потужності ТА відсутність списків сусідів `802.11k` / підказок `802.11v` BSS Transition змушують сканер "залипати" на старій AP.'
        },
        'wifi169-probe-radius-timer': {
          label: 'Перевірити Session Timeout і інтервал Accounting Interim Update в ISE',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): таймер сесії не керує фізичним роумінгом між AP; рішення про роумінг ухвалює сам клієнт на основі downlink RSSI/SNR.'
        }
      },
      stage3Hypotheses: {
        'wifi169-hyp-1': {
          label: 'Статична потужність Tx AP `20 dBm` проти `11 dBm` у сканерів створює ~9 dB асиметрію: сканери чують далеку `AP-DOCK1` досить добре (`-68 dBm`), не досягаючи тригера роумінгу, тоді як їхній слабкий зворотний uplink приходить на `-81 dBm`. Відсутність `802.11k/v` посилює "залипання".',
          feedback:
            'Підтверджено асиметричними показниками (`-68 dBm` DL проти `-81 dBm` UL), заблокованою потужністю Tx `20 dBm` і вимкненим `802.11k/v`.'
        },
        'wifi169-hyp-2': {
          label: 'Апаратне радіо `AP-DOCK6` вийшло з ладу й не випромінює сигнал.',
          feedback:
            'Спростовано: `show ap dot11 5ghz summary` показує `AP-DOCK6` онлайн на Ch 149 із виміряним поруч `-49 dBm`.'
        },
        'wifi169-hyp-3': {
          label: 'Закінчилася оренда DHCP, коли оператор проходив повз Dock 3.',
          feedback:
            'Спростовано: клієнт жодного разу не відʼєднувався й не змінював AP — він залишався привʼязаним до `AP-DOCK1`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi169-act-safe': {
            label: 'Повторно увімкнути RRM TPC (або налаштувати діапазон потужності Tx у Dock RF Profile під симетрію `11–14 dBm` зі сканерами — перевіривши відсутність мертвих зон тестом обходу), увімкнути `802.11k` Neighbor List і `802.11v` BSS Transition Management (дорадчий режим із урахуванням підтримки клієнтом) та перевірити параметри роумінгу в MDM сканера.',
            feedback:
              'Правильне рішення проєктування RF: узгоджує розмір downlink-комірки з потужністю uplink сканерів, щоб клієнти природно перемикалися приблизно посередині між AP.'
          },
          'wifi169-act-rx-sop-extreme': {
            label: 'Лишити потужність Tx AP на `20 dBm` і ввімкнути агресивні пороги примусового відключення `Optimized Roaming` на всіх AP доків.',
            feedback:
              'Деструктивна "латка": примусове викидання клієнтів без симетрії Tx викликає розриви ping-pong і обриває транзакції WMS.'
          },
          'wifi169-act-turn-off-dock1': {
            label: 'Назавжди вимкнути `AP-DOCK1`, щоб клієнти підключалися до `AP-DOCK6`.',
            feedback:
              'Створює величезну діру покриття на Dock 1–2.'
          }
        },
        preconditions: [
          'Перевірте покриття після зниження потужності на ВСІХ доках (включно зсередини причепів і сталевих кутів) живим обстеженням із реальною моделлю сканера.',
          'Підтвердьте, що ОС сканера коректно підтримує `802.11k`/`802.11v` перед увімкненням (дуже старі прошивки можуть ігнорувати або неправильно обробляти кадри BTM).'
        ],
        riskWarning:
          'Надмірне зниження потужності Tx AP без перевірки перекриття комірок може створити мертві зони або збої роумінгу між доками. Завжди перевіряйте мережу на **найменш потужному, найважливішому клієнті (LCMI)**.',
        preventionSummary:
          'Проєктуйте кожну корпоративну Wi-Fi-мережу навколо потужності Tx та підсилення антени **найменш потужного, найважливішого (LCMI)** клієнта — ніколи не фіксуйте AP на максимумі 20–23 dBm в очікуванні плавного роумінгу портативних пристроїв.'
      }
    },
    {
      title: 'Ręczne skanery trzymają się odległego AP na -81 dBm, stojąc bezpośrednio pod bliższym AP',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Operatorzy idą z Dock 1 do Dock 6 ze skanerami ręcznymi (maksymalna moc Tx `11 dBm`). Skanery pozostają przyklejone do `AP-DOCK1` z uplinkiem `-81 dBm` i powolną odpowiedzią nawet 4 metry pod `AP-DOCK6` (sygnał `-49 dBm`!).',
        reportedTopology:
          '`Handheld Scanner (11 dBm Tx)` -> `AP-DOCK1..6 (moc Tx 5 GHz ręcznie zablokowana na 20 dBm / 100 mW)` -> `C9800-40-WLC`.',
        initialConstraints:
          'Nie polegaj wyłącznie na agresywnych funkcjach wymuszania deautentykacji (kick) na WLC, które przerywają strumienie TCP WMS; najpierw przywróć symetrię komórek RF.'
      },
      stage2Probes: {
        'wifi169-probe-asymmetry': {
          label: 'Porównaj moc Tx downlink AP (`show ap dot11 5ghz summary`) z uplink RSSI/mocą skanera na `AP-DOCK1`',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): klasyczny **9 dB asymetryczny budżet łącza**! `AP-DOCK1` nadaje beacony z mocą `20 dBm`, więc skaner słyszy `AP-DOCK1` na `-68 dBm` — wygodnie POWYŻEJ swojego typowego progu roamingu — i **nie zdaje sobie sprawy, że jego słaby uplink `11 dBm` dociera do `AP-DOCK1` na `-81 dBm`**! (Pamiętaj: dokładne progi roamingu mocno różnią się między producentami/OS.)'
        },
        'wifi169-probe-txpower-config': {
          label: 'Sprawdź, czy RRM TPC jest wyłączone oraz jak ustawiono `802.11k`/`802.11v` na `OPS-WIFI`',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): zarówno statyczne AP ustawione na maksymalną moc, jak i brak list sąsiadów `802.11k` / przejść `802.11v` BSS Transition zmuszają urządzenie do powolnego, lepkiego roamingu.'
        },
        'wifi169-probe-radius-timer': {
          label: 'Sprawdź Session Timeout oraz interwał Accounting Interim Update w ISE',
          analysis:
            'Mało przydatna diagnoza (+5 min MTTR): timeout sesji nie steruje fizycznym roamingiem między AP; decyzję o przełączeniu podejmuje sam klient na podstawie downlink RSSI/SNR.'
        }
      },
      stage3Hypotheses: {
        'wifi169-hyp-1': {
          label: 'Statyczna moc Tx AP `20 dBm` wobec `11 dBm` skanerów tworzy ~9 dB asymetrii łącza: skanery słyszą odległego `AP-DOCK1` dość mocno (`-68 dBm`), nie przekraczając progu roamingu, gdy ich słaby uplink dociera na `-81 dBm`. Brak `802.11k/v` potęguje przyklejenie.',
          feedback:
            'Potwierdzone asymetrycznymi odczytami (`-68 dBm` DL vs `-81 dBm` UL), zablokowaną mocą Tx `20 dBm` oraz wyłączonymi `802.11k/v`.'
        },
        'wifi169-hyp-2': {
          label: 'Moduł radiowy `AP-DOCK6` jest uszkodzony i nie nadaje sygnału.',
          feedback:
            'Obalone: `show ap dot11 5ghz summary` pokazuje aktywny `AP-DOCK6` na Ch 149 z `-49 dBm` w bezpośrednim pobliżu.'
        },
        'wifi169-hyp-3': {
          label: 'Dzierżawa DHCP wygasła, gdy operator przechodził przez Dock 3.',
          feedback:
            'Obalone: klient nigdy nie rozłączył się ani nie zmienił AP — pozostał przypisany do `AP-DOCK1`.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi169-act-safe': {
            label: 'Włącz ponownie RRM TPC (lub dostosuj zakres mocy Tx w profilu RF doków do symetrii `11–14 dBm` ze skanerem, sprawdzając brak martwych stref podczas obchodu), włącz `802.11k` Neighbor List oraz `802.11v` BSS Transition Management (tryb doradczy zgodny ze wsparciem klienta) i sprawdź progi roamingu w MDM skanera.',
            feedback:
              'Poprawne rozwiązanie projektu RF: wyrównuje zasięg downlink z mocą uplink skanera, aby klienci naturalnie inicjowali roaming w połowie drogi między AP.'
          },
          'wifi169-act-rx-sop-extreme': {
            label: 'Zostaw moc Tx AP na `20 dBm` i włącz agresywne progi wymuszania rozłączenia `Optimized Roaming` na wszystkich AP w dokach.',
            feedback:
              'Uciążliwe obejście: przymusowe wyrzucanie klientów bez symetrii Tx powoduje rozłączenia ping-pong i przerwane transakcje WMS.'
          },
          'wifi169-act-turn-off-dock1': {
            label: 'Wyłącz na stałe `AP-DOCK1`, aby klienci łączyli się z `AP-DOCK6`.',
            feedback:
              'Tworzy ogromną dziurę w pokryciu w strefie Dock 1–2.'
          }
        },
        preconditions: [
          'Zweryfikuj pokrycie po obniżeniu mocy na WSZYSTKICH dokach (również wewnątrz naczep i stalowych narożników) za pomocą rzeczywistego testu spacerowego z docelowym modelem skanera.',
          'Potwierdź, że system operacyjny skanerów obsługuje `802.11k`/`802.11v` bez błędów przed ich włączeniem (bardzo stare firmware może ignorować lub błędnie interpretować ramki BTM).'
        ],
        riskWarning:
          'Zbyt agresywne obniżenie mocy Tx AP bez weryfikacji nakładania się komórek grozi martwymi strefami lub zerwanymi przejściami między dokami. Zawsze weryfikuj sieć na **najmniej wydajnym, najważniejszym urządzeniu klienckim (LCMI)**.',
        preventionSummary:
          'Projektuj każdą sieć korporacyjną Wi-Fi wokół mocy Tx i zysku anteny klienta **LCMI (least capable, most important)** — nigdy nie wdrażaj AP zablokowanych na maksimum 20–23 dBm, oczekując płynnego roamingu małych terminali mobilnych.'
      }
    }
  );

  // 170
  reg(
    'wifi-sim-voip-teams-roam-drop',
    {
      title: 'Дзвінки Microsoft Teams і VoIP обриваються або затихають на 1.5 с кожні ~30 метрів ходи коридором HQ',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Співробітники, які йдуть 150-метровим скляним коридором HQ під час дзвінка Microsoft Teams або Wi-Fi VoIP, регулярно отримують провали звуку та обриви кожні ~30 метрів (крок між AP), тоді як статичні дзвінки за робочим столом ідеально чисті.',
        reportedTopology:
          '`iPhone / Win11 Laptop (Teams)` -> `5x C9130AX APs (HQ Corridor, non-DFS Ch 36/40/44/48/149)` -> `C9800-40-WLC` -> `ISE 3.3 PSN (WAN RTT 22 ms)`.',
        initialConstraints:
          'Збережіть захист 802.1X EAP-TLS на `CORP-WIFI`; не переходьте на PSK або Open.'
      },
      stage2Probes: {
        'wifi170-probe-roam-trace': {
          label: 'Перевірити Radioactive Trace / Client 360 для вимірювання тривалості роумінгу під час тестового дзвінка в русі',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): **кожен перехід між AP запускає повну переавтентифікацію EAP-TLS тривалістю ~918 мс через WAN!** Немає `802.11r` Fast Transition (FT) і немає влучань у кеш OKC/PMK — типова причина періодичних обривів голосу під час ходьби.'
        },
        'wifi170-probe-wlan-ft': {
          label: 'Перевірити налаштування швидкого роумінгу (`802.11r` FT, `OKC`, `802.11k/v`) та QoS-профіль на `CORP-WIFI`',
          analysis:
            'Високосигнальна першопричина (+2 хв MTTR): вимкнені й `802.11r` (FT), і `OKC`, що змушує проходити повний EAP-TLS на кожному стрибку між AP. Крім того, бракує класифікації голосу `Platinum`/DSCP під час завантаженості коридору.'
        },
        'wifi170-probe-isp-loss': {
          label: 'Перевірити втрати пакетів і джитер на магістральному інтернет-лінку HQ WAN',
          analysis:
            'Малокорисна перевірка (+5 хв MTTR): ідеальні стаціонарні дзвінки вже доводять справність WAN і Teams; періодичні обриви кожні 30 м вказують саме на затримку роумінгу між AP.'
        }
      },
      stage3Hypotheses: {
        'wifi170-hyp-1': {
          label: 'Оскільки на `CORP-WIFI` вимкнені й `802.11r` Fast Transition, і `OKC`, кожне перемикання AP у коридорі виконує **повне рукостискання 802.1X EAP-TLS (~918 мс через WAN до ISE)**, спричиняючи передбачувані провали голосу кожні ~30 метрів.',
          feedback:
            'Підтверджено RA Trace (`918 мс` повного EAP-TLS під час роумінгу) і `show wlan name CORP-WIFI` (`FT: DISABLED`, `OKC: DISABLED`).'
        },
        'wifi170-hyp-2': {
          label: 'Радарні сигнали DFS скидають канали коридорних AP кожні 30 метрів.',
          feedback:
            'Спростовано: коридорні AP працюють на не-DFS каналах (`36/40/44/48/149`), а обрив збігається саме з фізичним рухом абонента між зонами AP.'
        },
        'wifi170-hyp-3': {
          label: 'Сервери Microsoft Teams обмежують смугу WAN для HQ.',
          feedback:
            'Спростовано: стаціонарні дзвінки за столом кришталево чисті, а завантаження WAN становить 19% без жодної втрати пакетів.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi170-act-safe': {
            label: 'Увімкнути **802.11r Adaptive FT** (`adaptive` коректно працює з iOS/macOS/сучасним Windows і безпечно відкочується для застарілих не-FT пристроїв) АБО `FT` + `OKC` разом із `802.11k` Neighbor List і `802.11v` BSS Transition у межах пілота/вікна змін, перевірити QoS `DSCP/WMM` (`AC_VO` / збереження Teams DSCP `46`) та переконатися, що затримка роумінгу впала значно нижче ~50–100 мс.',
            feedback:
              'Правильне корпоративне рішення для голосу: зберігає повну безпеку початкової автентифікації 802.1X EAP-TLS, скорочуючи подальші переходи між AP із ~918 мс до швидкого обміну ключами FT.'
          },
          'wifi170-act-psk': {
            label: 'Замінити 802.1X EAP-TLS на `CORP-WIFI` статичним спільним паролем WPA2-PSK.',
            feedback:
              'Порушує вимогу безпеки: скасовує сертифікатну автентифікацію кожного пристрою в усьому підприємстві.'
          },
          'wifi170-act-reduce-aps': {
            label: 'Вимкнути 3 із 5 коридорних AP, щоб абоненти рідше роумилися.',
            feedback:
              'Руйнує ємність і SNR по краях коридору, викликаючи ще гірші втрати пакетів і мертві зони.'
          }
        },
        preconditions: [
          'Перевірте сумісність ОС і драйверів клієнтів перед увімкненням чистого `FT Over-the-Air` замість `Adaptive FT` (старі не-FT драйвери Intel або IoT-пристрої можуть збоїти з обовʼязковим FT AKM; спочатку тестуйте на пілотному SSID!).',
          'Врахуйте, що `802.11r Over-the-DS` додає складності на окремих WLC/клієнтах — для голосу Cisco зазвичай рекомендує тестувати `Over-the-Air` FT (`ft over-the-ds` вимкнено).'
        ],
        riskWarning:
          'Зміна `security ft` на активному робочому WLAN ненадовго скидає поточні клієнтські асоціації. Завжди тестуйте `Adaptive FT` на реальному парку ноутбуків і телефонів HQ (Windows, macOS, iOS, Android) перед глобальним розгортанням.',
        preventionSummary:
          'Стандартизуйте `802.11r` (FT/Adaptive) + `802.11k/v` + `OKC` + наскрізну довіру QoS (`DSCP 46 -> WMM AC_VO`) у кожному шаблоні WLAN для голосу та відеозвʼязку й підтверджуйте автоматизованими тестами роумінгу в русі.'
      }
    },
    {
      title: 'Połączenia Microsoft Teams i VoIP wyciszają się na 1.5 s lub zrywają co ~30 metrów spaceru korytarzem HQ',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Pracownicy idący 150-metrowym przeszklonym korytarzem HQ podczas rozmowy Microsoft Teams lub Wi-Fi VoIP doświadczają przewidywalnych przerw dźwięku i zerwań mniej więcej co 30 metrów (rozstaw AP), choć stacjonarne rozmowy przy biurku są krystalicznie czyste.',
        reportedTopology:
          '`iPhone / Win11 Laptop (Teams)` -> `5x C9130AX APs (HQ Corridor, non-DFS Ch 36/40/44/48/149)` -> `C9800-40-WLC` -> `ISE 3.3 PSN (WAN RTT 22 ms)`.',
        initialConstraints:
          'Zachowaj zabezpieczenia 802.1X EAP-TLS na `CORP-WIFI`; nie przechodź na PSK ani Open.'
      },
      stage2Probes: {
        'wifi170-probe-roam-trace': {
          label: 'Sprawdź Radioactive Trace / Client 360 pod kątem czasu przejścia roamingowego w trakcie testowego spaceru z rozmową',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): **każde przejście między AP wyzwala pełną ponowną autoryzację EAP-TLS (~918 ms przez WAN)!** Brak `802.11r` Fast Transition (FT) i brak trafień w pamięć podręczną OKC/PMK — klasyczna przyczyna okresowych przerw głosu w ruchu.'
        },
        'wifi170-probe-wlan-ft': {
          label: 'Sprawdź ustawienia szybkiego roamingu (`802.11r` FT, `OKC`, `802.11k/v`) oraz profil QoS dla `CORP-WIFI`',
          analysis:
            'Przyczyna główna o wysokim sygnale (+2 min MTTR): wyłączone są zarówno `802.11r` (FT), jak i `OKC`, co wymusza pełne EAP-TLS przy każdym przejściu na kolejny AP. Dodatkowo brakuje klasyfikacji głosu `Platinum`/DSCP przy zagęszczeniu na korytarzu.'
        },
        'wifi170-probe-isp-loss': {
          label: 'Sprawdź utratę pakietów i jitter na łączu WAN HQ',
          analysis:
            'Mało przydatna diagnoza (+5 min MTTR): idealne rozmowy przy biurku już potwierdzają sprawność WAN i usług Teams; okresowe zrywania co 30 m wskazują dokładnie na opóźnienie handoffu między AP.'
        }
      },
      stage3Hypotheses: {
        'wifi170-hyp-1': {
          label: 'Ponieważ `802.11r` Fast Transition i `OKC` są wyłączone na `CORP-WIFI`, każde przejście na kolejny AP w korytarzu wykonuje **pełne uzgodnienie 802.1X EAP-TLS (~918 ms przez WAN do ISE)**, powodując przewidywalne zaniki głosu co ~30 metrów.',
          feedback:
            'Potwierdzone przez RA Trace (`918 ms` pełne EAP-TLS podczas roamingu) oraz `show wlan name CORP-WIFI` (`FT: DISABLED`, `OKC: DISABLED`).'
        },
        'wifi170-hyp-2': {
          label: 'Wykrycia radaru DFS czyszczą kanały AP w korytarzu co 30 metrów.',
          feedback:
            'Obalone: AP na korytarzu pracują na kanałach nie-DFS (`36/40/44/48/149`), a zanik podąża dokładnie za ruchem użytkownika między komórkami AP.'
        },
        'wifi170-hyp-3': {
          label: 'Serwery Microsoft Teams ograniczają pasmo WAN dla HQ.',
          feedback:
            'Obalone: stacjonarne rozmowy przy biurku są bezbłędne, a wykorzystanie WAN wynosi 19% przy 0 strat pakietów.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi170-act-safe': {
            label: 'Włącz **802.11r Adaptive FT** (`adaptive` dobrze współpracuje z iOS/macOS/nowoczesnym Windows i bezpiecznie wraca do starszych metod dla klientów bez FT) LUB `FT` + `OKC` wraz z `802.11k` Neighbor List i `802.11v` BSS Transition w ramach pilotażu/okna zmian, zweryfikuj QoS `DSCP/WMM` (`AC_VO` / zachowanie Teams DSCP `46`) i potwierdź spadek opóźnienia przejścia znacznie poniżej ~50–100 ms.',
            feedback:
              'Poprawna poprawka korporacyjna dla głosu: zachowuje pełne bezpieczeństwo początkowego 802.1X EAP-TLS, skracając kolejne przejścia między AP z ~918 ms do szybkiej wymiany FT.'
          },
          'wifi170-act-psk': {
            label: 'Zastąp 802.1X EAP-TLS na `CORP-WIFI` statycznym hasłem współdzielonym WPA2-PSK.',
            feedback:
              'Narusza wymóg bezpieczeństwa: usuwa certyfikatowe uwierzytelnianie poszczególnych urządzeń w całym przedsiębiorstwie.'
          },
          'wifi170-act-reduce-aps': {
            label: 'Wyłącz 3 z 5 AP na korytarzu, aby rozmówcy rzadziej się przełączali.',
            feedback:
              'Niszczy pojemność komórki i SNR na końcach korytarza, powodując jeszcze gorsze straty pakietów i martwe strefy.'
          }
        },
        preconditions: [
          'Zweryfikuj kompatybilność systemów i sterowników klientów przed włączeniem czystego `FT Over-the-Air` zamiast `Adaptive FT` (starsze sterowniki Intel lub urządzenia IoT bez FT mogą mieć problem z obowiązkowymi AKM FT; przetestuj najpierw na pilotażowym SSID!).',
          'Pamiętaj, że `802.11r Over-the-DS` zwiększa złożoność na części par WLC/klient — dla niezawodnego głosu Cisco zazwyczaj preferuje `Over-the-Air` FT (wyłączone `ft over-the-ds`).'
        ],
        riskWarning:
          'Zmiana `security ft` na produkcyjnym WLAN chwilowo resetuje aktywne skojarzenia klientów. Zawsze przetestuj `Adaptive FT` na rzeczywistej flocie laptopów i telefonów HQ (Windows, macOS, iOS, Android) przed globalnym wdrożeniem.',
        preventionSummary:
          'Standaryzuj `802.11r` (FT/Adaptive) + `802.11k/v` + `OKC` + zaufanie QoS end-to-end (`DSCP 46 -> WMM AC_VO`) w każdym szablonie WLAN dla głosu i kolaboracji, potwierdzając wynik zautomatyzowanymi testami spacerowymi roamingu.'
      }
    }
  );

  // 171
  reg(
    'wifi-sim-warehouse-scanner-drop',
    {
      title: 'Сканери штрих-кодів зависають на 5–10 секунд щоразу при вході в холодильний прохід Aisle 7',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'У розподільчому центрі `DC-02` ручні RF-сканери (`Honeywell/Zebra`) нормально працюють у відкритій зоні комплектування, але постійно зависають на 5–10 секунд із помилкою "Session Timed Out", щойно оператори повертають у вузький металевий прохід Aisle 7 (палети у фольгованій плівці).',
        reportedTopology:
          '`Scanners` -> `Overhead Omni APs (висота стелі 12 м над Aisle 7)` -> `C9800-40-WLC (WLAN: WMS-SCAN, U-APSD увімкнено)`.',
        initialConstraints:
          'Не вимикайте таймаути міжмережевого екрана складської WMS; виправте геометрію поширення RF і перевірте режим енергозбереження сканерів.'
      },
      stage2Probes: {
        'wifi171-probe-aisle7-rf': {
          label: 'Перевірити живий RSSI/SNR, стрибки MCS і retries під час входу сканера в Aisle 7',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): дві промислові проблеми одночасно! По-перше, **всеспрямована (omni) AP на висоті 12 м** створює глибоке **RF-затінення та багатопроменеві завмирання (multipath fading)** від фольгованих стелажів (провали RSSI на 20 dB за кілька кроків). По-друге, **агресивне енергозбереження сканера (`U-APSD` / вимкнений CAM)** засинає між скануваннями й пропускає буферизовані на AP відповіді WMS / DTIM-маяки під час коротких завмирань.'
        },
        'wifi171-probe-packet-trace': {
          label: 'Переглянути RA Trace / захоплення пакетів під час 5–10-секундного зависання WMS в Aisle 7',
          analysis:
            'Високосигнальне підтвердження (+3 хв MTTR): зависання спричинене **скиданням буферизованих кадрів при багатопроменевих провалах + агресивним енергозбереженням (`U-APSD`/PSP)**, а не автентифікацією чи DHCP.'
        },
        'wifi171-probe-wlc-cpu': {
          label: 'Перевірити завантаження CPU і памʼяті на Catalyst 9800 WLC',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): ресурси WLC повністю вільні, а відкриті зони поза Aisle 7 ніколи не зависають.'
        }
      },
      stage3Hypotheses: {
        'wifi171-hyp-1': {
          label: 'Високо змонтовані всеспрямовані антени над фольгованими сталевими стелажами створюють сильні **багатопроменеві завмирання й тіні** всередині Aisle 7; у поєднанні з **агресивним Power-Save / `U-APSD` сканерів**, пропущені маяки та очищення буфера AP викликають 5–10-секундні зависання WMS.',
          feedback:
            'Підтверджено коливаннями RSSI ±20 dB уздовж Aisle 7, 42% retries та захопленням пакетів, де `pwrmgt=1` сон призводить до втрати буферизованих кадрів WMS.'
        },
        'wifi171-hyp-2': {
          label: 'Сканери в Aisle 7 втрачають свій сертифікат ISE 802.1X щоразу за поворотом.',
          feedback:
            'Спростовано: сканери залишаються асоційованими й автентифікованими; зависання прямо повʼязані з багатопроменевими втратами L2 та буферизацією енергозбереження.'
        },
        'wifi171-hyp-3': {
          label: 'WLC Catalyst 9800 перевантажений по CPU і відкидає сесії Aisle 7.',
          feedback:
            'Спростовано: CPU WLC становить 9% із 64% вільної памʼяті.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi171-act-safe': {
            label: 'Замінити стельове omni-покриття в Aisle 7 на **спрямовану патч-антену на торці проходу**, скеровану вздовж коридору стелажів (у корпусі для холодної зони), та протестувати переведення енергозбереження сканерів з агресивного `U-APSD`/Max-PS на **CAM (Constantly Awake) або Fast-PSP** (оцінивши вплив на батарею), а також вимкнути `U-APSD` на `WMS-SCAN` за наявності багів прошивки.',
            feedback:
              'Правильне промислове RF-рішення: забезпечує чисту пряму видимість уздовж проходу й усуває втрату кадрів енергозбереження під час коротких провалів сигналу.'
          },
          'wifi171-act-disable-tcp-wms': {
            label: 'Збільшити таймаут застосунку WMS до 60 секунд, щоб оператори довше чекали на помилку.',
            feedback:
              'Лише погіршує продуктивність: сканери все одно зависають, поки TCP чекає на втрачені буферизовані кадри.'
          },
          'wifi171-act-widen-80mhz': {
            label: 'Змінити ширину каналу AP для Aisle 7 з `20 MHz` на `80 MHz`.',
            feedback:
              'Погіршує SNR приблизно на 6 dB (шумовий поріг зростає в 4 рази) і посилює частотно-селективне багатопроменеве завмирання у вузьких стелажних коридорах!'
          }
        },
        preconditions: [
          'Перевірте допуски температури та конденсації для холодного складу (наприклад, корпус IP66/NEMA 4X, кабелі зовнішнього виконання) перед монтажем обладнання в Aisle 7.',
          'Оцініть вплив на автономність батареї перед переведенням усього парку сканерів із Power-Save у CAM (протестуйте 5 пристроїв упродовж повної зміни).'
        ],
        riskWarning:
          'Ніколи не розширюйте канали промислових проходів до `80 MHz`; тримайте складський RF на `20 MHz` для вищого SNR, кращого запасу каналу й більшої кількості неперекривних каналів. Вимкнення `U-APSD` на спільному WLAN також шкодить батареям VoIP — тримайте сканери на окремому `WMS-SCAN`.',
        preventionSummary:
          'Ніколи не розгортайте універсальні стельові omni-куполи над високими металевими або фольгованими стелажами — проєктуйте проходи зі спрямованими патч-антенами та каналами **20 MHz**, і перевіряйте стабільність енергозбереження (`U-APSD`/PSP) на реальних обходах із заповненими палетами.'
      }
    },
    {
      title: 'Skanery kodów kreskowych zawieszają się na 5–10 sekund natychmiast po wjeździe w chłodniczą alejkę Aisle 7',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'W centrum dystrybucyjnym `DC-02` ręczne skanery RF (`Honeywell/Zebra`) działają bez zarzutu w otwartej strefie kompletacji, lecz cyklicznie zamrażają się na 5–10 sekund z błędem "Session Timed Out" dokładnie w momencie skrętu w wąską stalową alejkę Aisle 7 (palety owinięte folią).',
        reportedTopology:
          '`Scanners` -> `Overhead Omni APs (wysokość sufitu 12 m nad Aisle 7)` -> `C9800-40-WLC (WLAN: WMS-SCAN, U-APSD włączone)`.',
        initialConstraints:
          'Nie wyłączaj timeoutów zapory magazynowego WMS; napraw geometrię propagacji RF i zweryfikuj zachowanie trybów oszczędzania energii skanerów.'
      },
      stage2Probes: {
        'wifi171-probe-aisle7-rf': {
          label: 'Sprawdź na żywo RSSI/SNR, wahania MCS i retry podczas wjazdu skanera w Aisle 7',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): dwa nakładające się problemy przemysłowe! Po pierwsze, **dookólny (omni) AP na wysokości 12 m** powoduje silne **cieniowanie RF i zaniki wielodrogowe (multipath fading)** od foliowanych palet (spadki RSSI o 20 dB na paru metrach). Po drugie, **agresywne oszczędzanie energii skanera (`U-APSD` / wyłączony CAM)** usypia radio między skanami i gubi buforowane w AP odpowiedzi WMS / beacony DTIM podczas krótkich zaników.'
        },
        'wifi171-probe-packet-trace': {
          label: 'Przeanalizuj RA Trace / przechwycenie pakietów dla 5–10-sekundowego zawieszenia WMS w Aisle 7',
          analysis:
            'Potwierdzenie o wysokim sygnale (+3 min MTTR): zawieszenie wynika z **porzucania buforowanych ramek podczas zaników wielodrogowych + agresywnego trybu oszczędzania energii (`U-APSD`/PSP)**, a nie z uwierzytelniania lub DHCP.'
        },
        'wifi171-probe-wlc-cpu': {
          label: 'Sprawdź zużycie CPU i pamięci na WLC Catalyst 9800',
          analysis:
            'Mało przydatna diagnoza (+4 min MTTR): zasoby WLC są całkowicie wolne, a strefy otwarte poza Aisle 7 nigdy się nie zawieszają.'
        }
      },
      stage3Hypotheses: {
        'wifi171-hyp-1': {
          label: 'Wysoko zamontowane anteny dookólne nad stalowymi regałami z folią tworzą silne **zaniki wielodrogowe i cienie** w Aisle 7; w połączeniu z **agresywnym Power-Save / `U-APSD` skanerów**, pominięte beacony i czyszczenie bufora AP powodują 5–10-sekundowe zawieszenia WMS.',
          feedback:
            'Potwierdzone wahaniami RSSI ±20 dB wzdłuż Aisle 7, 42% retry oraz zrzutem pakietów pokazującym utratę buforowanych ramek WMS podczas snu `pwrmgt=1`.'
        },
        'wifi171-hyp-2': {
          label: 'Skanery w Aisle 7 tracą certyfikat ISE 802.1X za każdym razem po skręcie w alejkę.',
          feedback:
            'Obalone: skanery pozostają skojarzone i uwierzytelnione; zawieszenia prowadzą wprost do strat wielodrogowych L2 i buforowania power-save.'
        },
        'wifi171-hyp-3': {
          label: 'WLC Catalyst 9800 wyczerpał moc CPU i zrzuca sesje z Aisle 7.',
          feedback:
            'Obalone: obciążenie CPU WLC to 9% przy 64% wolnej pamięci.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi171-act-safe': {
            label: 'Zastąp sufitowe pokrycie omni w Aisle 7 **kierunkową anteną panelową (patch) na początku alejki**, wycelowaną prosto wzdłuż regałów (w obudowie chłodniczej), oraz przetestuj przełączenie skanerów z agresywnego `U-APSD`/Max-PS na **CAM (Constantly Awake) lub Fast-PSP** (oceniając czas pracy na baterii) i wyłącz `U-APSD` na `WMS-SCAN`, jeśli występują błędy firmware.',
            feedback:
              'Poprawna przemysłowa poprawka RF: zapewnia czystą linię widoczności w głąb alejki i eliminuje straty ramek wynikające z usypiania radia przy krótkich spadkach sygnału.'
          },
          'wifi171-act-disable-tcp-wms': {
            label: 'Zwiększ timeout aplikacji WMS do 60 sekund, aby operatorzy dłużej czekali na błąd.',
            feedback:
              'Pogarsza produktywność: skanery nadal zamarzają, gdy TCP czeka na utracone buforowane ramki.'
          },
          'wifi171-act-widen-80mhz': {
            label: 'Zmień szerokość kanału AP w Aisle 7 z `20 MHz` na `80 MHz`.',
            feedback:
              'Pogarsza SNR o ~6 dB (poziom szumów rośnie 4-krotnie) i nasila selektywne częstotliwościowo zaniki wielodrogowe w wąskich kanionach regałów!'
          }
        },
        preconditions: [
          'Zweryfikuj odporność na niską temperaturę i kondensację (np. obudowa IP66/NEMA 4X, okablowanie do warunków przemysłowych) przed montażem w Aisle 7.',
          'Zmierz wpływ na żywotność baterii przed przeniesieniem całej floty skanerów z Power-Save na CAM (test 5 sztuk przez pełną zmianę).'
        ],
        riskWarning:
          'Nigdy nie poszerzaj kanałów alejek przemysłowych do `80 MHz`; utrzymuj RF magazynu na `20 MHz` dla wyższego SNR, lepszego marginesu łącza i większej liczby nienakładających się kanałów. Wyłączenie `U-APSD` na współdzielonym WLAN obniża też czas baterii VoIP — utrzymuj skanery na dedykowanym `WMS-SCAN`.',
        preventionSummary:
          'Nigdy nie stosuj zwykłych sufitowych kopułek omni nad wysokimi metalowymi lub foliowanymi regałami magazynowymi — projektuj alejki z antenami kierunkowymi panelowymi oraz kanałami **20 MHz** i weryfikuj stabilność power-save (`U-APSD`/PSP) podczas rzeczywistych testów z pełnymi paletami.'
      }
    }
  );

  // 172
  reg(
    'wifi-sim-agv-roam-gap-safety',
    {
      title: 'Автоматизовані візки (AGV) активують аварійну зупинку (E-Stop) під час переходів на виробництві',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Три автономні візки (AGV) на лінії Line 3 двічі на годину виконують жорстку аварійну зупинку (`E-STOP: PLC heartbeat lost > 250 ms`) точно на межі роумінгу між `AP-LINE3-02` і `AP-LINE3-03`.',
        reportedTopology:
          '`AGV Safety PLC Client (Profinet/UDP heartbeat кожні 50 ms)` -> `AP-LINE3-02 (Ch 100 DFS) / AP-LINE3-03 (Ch 104 DFS)` -> `C9800-40-WLC (WLAN: OT-AGV, WPA2-PSK/AES)`.',
        initialConstraints:
          'НІКОЛИ не збільшуйте сторожовий таймер аварійної зупинки PLC безпеки (`250 ms`), щоб приховати обриви мережі! Забезпечте детерміновану роботу бездротової мережі.'
      },
      stage2Probes: {
        'wifi172-probe-agv-roam-log': {
          label: 'Перевірити логи радарів/змін каналів `ap dot11 5ghz` на WLC ТА траси тривалості роумінгу клієнта AGV',
          analysis:
            'Високосигнальна першопричина (+3 хв MTTR): **канали DFS (`100`, `104` тощо) руйнують детермінований роумінг AGV ДВОМА способами**: (1) **пасивне сканування** (FCC/ETSI забороняють активні Probe Request на DFS до прийому маяка, розтягуючи пошук понад `300 ms`), та (2) раптові **DFS Channel Switch Announcements (CSA)** під час фіксації радара! (Памʼятайте: конкретний ліміт heartbeat на кшталт `250 ms` залежить від системи безпеки — ніколи не узагальнюйте й не послаблюйте його.)'
        },
        'wifi172-probe-rf-channels': {
          label: 'Перевірити дозволений список каналів у профілі `OT-AGV-RF` та наявність виділеного не-DFS плану UNII-1 / UNII-3',
          analysis:
            'Високосигнальне підтвердження (+2 хв MTTR): необмежені канали DFS змушують виконувати пасивне сканування і періодичні вимушені евакуації каналів прямо на критичному для безпеки маршруті AGV!'
        },
        'wifi172-probe-plc-switch': {
          label: 'Перевірити лічильники помилок CRC на порту дротового комутатора стійки PLC',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): дротовий uplink PLC чистий; спрацювання E-stop чітко збігаються саме з роумінгом AGV між AP та подіями радарів DFS.'
        }
      },
      stage3Hypotheses: {
        'wifi172-hyp-1': {
          label: 'Розміщення AP лінії Line 3 на **каналах DFS (`100/104/116`)** піддає AGV як **затримкам пасивного сканування DFS (`310–380 ms`)**, так і **радарним перемиканням каналів CSA (`410 ms` розрив)** — що перевищує сторожовий таймер безпеки AGV `250 ms`.',
          feedback:
            'Підтверджено логами WLC radar/CSA (розрив `410 ms`) та вимірами пасивного сканування DFS (`310–380 ms`), що перевищують таймер E-stop `250 ms`.'
        },
        'wifi172-hyp-2': {
          label: 'Сторожовий таймер безпеки PLC AGV (`250 ms`) несправний і має бути збільшений до 2 секунд.',
          feedback:
            'Небезпечно і спростовано: зміна функціонального таймера безпеки для маскування збоїв Wi-Fi порушує проєктування промислової безпеки та обмеження.'
        },
        'wifi172-hyp-3': {
          label: 'Помилки на дротовому порту комутатора PLC спричинили зупинки E-stop на Line 3.',
          feedback:
            'Спростовано: лічильники `Gi1/0/48` показують нуль CRC та втрат.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi172-act-safe': {
            label: 'Перевести AP лінії Line 3 виключно на **не-DFS канали 20 MHz** (наприклад, UNII-1 `36/40/44/48` і дозволений у регіоні UNII-3 `149/153/157/161`), налаштувати узгоджені статичні/обмежені **списки сканування клієнтів AGV** (лише ці активні не-DFS канали для швидкого активного зондування), увімкнути `802.11k` Neighbor List / `802.11r` (якщо підтримується чіпсетом AGV) та підтвердити запас найгіршої затримки роумінгу під час тестів із кількома AGV (а також розглянути дворадіо/приватний 5G резерв, якщо цього вимагає SIL!).',
            feedback:
              'Правильне промислове OT-рішення: прибирає як радарні обриви CSA, так і затримки пасивного сканування DFS, залишаючи таймери безпеки PLC недоторканими.'
          },
          'wifi172-act-raise-watchdog': {
            label: 'Збільшити таймаут аварійної зупинки PLC безпеки AGV з `250 ms` до `2,000 ms`.',
            feedback:
              'Критичне порушення фізичної безпеки: некерований AGV може проїхати кілька метрів без контролю heartbeat! Ніколи не змінюйте таймери безпеки, щоб прикрити недоліки RF.'
          },
          'wifi172-act-disable-radar': {
            label: 'Вимкнути схему виявлення радарів DFS у регуляторних налаштуваннях AP.',
            feedback:
              'Незаконне порушення регуляторних вимог (FCC/ETSI), яке недоступне в легітимному корпоративному ПЗ.'
          }
        },
        preconditions: [
          'Перевірте точні **дозволені регуляторним доменом країни не-DFS канали** (наприклад, ETSI/EU регулює `UNII-3` інакше за FCC/US — перевірте перед вибором `149–161`!).',
          'Узгодьте живий тест Line 3 з інженерами промислової безпеки та OT; памʼятайте, що Wi-Fi — це недетермінований спільний спектр, тому **контури безпеки SIL повинні розглядати збій Wi-Fi як штатну подію безпечної зупинки (fail-safe)**.'
        ],
        riskWarning:
          'Перепризначення каналів спричиняє коротке перепідключення клієнтів на Line 3. Виконуйте суворо під час планової зупинки виробничої лінії з безпечно припаркованими AGV.',
        preventionSummary:
          'Завжди виносьте критичний роумінг AGV/OT на виділені **не-DFS канали 20 MHz** із жорстко обмеженими списками сканування клієнтів, статичними або зафіксованими вікнами DCA та окремим SSID/RF-контролем — ніколи не змішуйте DFS із вимогами до промислового переходу менше ~200 мс.'
      }
    },
    {
      title: 'Automatyczne wózki AGV wyzwalają zatrzymanie awaryjne (E-Stop) podczas przełączania na hali produkcyjnej',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Trzy autonomiczne wózki (AGV) na linii Line 3 dwa razy na godzinę wywołują twarde zatrzymanie awaryjne (`E-STOP: PLC heartbeat lost > 250 ms`) dokładnie na granicy roamingu między `AP-LINE3-02` i `AP-LINE3-03`.',
        reportedTopology:
          '`AGV Safety PLC Client (Profinet/UDP heartbeat co 50 ms)` -> `AP-LINE3-02 (Ch 100 DFS) / AP-LINE3-03 (Ch 104 DFS)` -> `C9800-40-WLC (WLAN: OT-AGV, WPA2-PSK/AES)`.',
        initialConstraints:
          'NIGDY nie zwiększaj watchdoga bezpieczeństwa PLC (`250 ms`), aby ukryć straty w sieci! Popraw determinizm łączności bezprzewodowej.'
      },
      stage2Probes: {
        'wifi172-probe-agv-roam-log': {
          label: 'Sprawdź logi radarów/zmian kanałów `ap dot11 5ghz` na WLC ORAZ ślady czasu roamingu klienta AGV',
          analysis:
            'Przyczyna główna o wysokim sygnale (+3 min MTTR): **kanały DFS (`100`, `104` itd.) psują deterministyczny roaming AGV na DWA sposoby**: (1) **pasywne skanowanie** (FCC/ETSI zabraniają aktywnych Probe Request na DFS do czasu usłyszenia beaconu, wydłużając wykrywanie ponad `300 ms`), oraz (2) nagłe **DFS Channel Switch Announcements (CSA)** przy wykryciu radaru! (Uwaga: konkretny limit heartbeat, np. `250 ms`, jest specyficzny dla systemu bezpieczeństwa — nigdy go nie uogólniaj ani nie osłabiaj.)'
        },
        'wifi172-probe-rf-channels': {
          label: 'Zweryfikuj dozwoloną listę kanałów w profilu `OT-AGV-RF` i dostępność planu dedykowanych kanałów nie-DFS UNII-1 / UNII-3',
          analysis:
            'Potwierdzenie o wysokim sygnale (+2 min MTTR): nieograniczone kanały DFS wymuszają pasywne skanowanie oraz okresowe ewakuacje radarowe dokładnie na trasie krytycznych dla bezpieczeństwa AGV!'
        },
        'wifi172-probe-plc-switch': {
          label: 'Sprawdź liczniki błędów CRC portu przewodowego przełącznika szafy PLC',
          analysis:
            'Mało przydatna diagnoza (+4 min MTTR): łącze przewodowe PLC jest czyste; zatrzymania E-stop korelują ściśle z przełączaniem AGV między AP oraz zdarzeniami radaru DFS.'
        }
      },
      stage3Hypotheses: {
        'wifi172-hyp-1': {
          label: 'Umieszczenie AP linii Line 3 na **kanałach DFS (`100/104/116`)** naraża wózki AGV zarówno na **opóźnienia pasywnego skanowania DFS (`310–380 ms`)**, jak i **przełączenia kanału po wykryciu radaru CSA (luka `410 ms`)** — co przekracza watchdog bezpieczeństwa AGV `250 ms`.',
          feedback:
            'Potwierdzone logami radar/CSA z WLC (luka `410 ms`) oraz pomiarami pasywnego skanowania DFS (`310–380 ms`) przekraczającymi timer E-stop `250 ms`.'
        },
        'wifi172-hyp-2': {
          label: 'Watchdog bezpieczeństwa PLC AGV (`250 ms`) jest wadliwy i powinien zostać podniesiony do 2 sekund.',
          feedback:
            'Niebezpieczne i obalone: zmiana timera bezpieczeństwa funkcjonalnego w celu zamaskowania błędów roamingu Wi-Fi łamie zasady bezpieczeństwa przemysłowego i ograniczenia.'
        },
        'wifi172-hyp-3': {
          label: 'Błędy portu przewodowego przełącznika PLC spowodowały E-stop na Line 3.',
          feedback:
            'Obalone: liczniki `Gi1/0/48` wykazują zero błędów CRC i utrat.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi172-act-safe': {
            label: 'Przenieś AP linii Line 3 wyłącznie na **kanały nie-DFS 20 MHz** (np. UNII-1 `36/40/44/48` oraz dozwolone w regionie UNII-3 `149/153/157/161`), skonfiguruj dopasowane statyczne/ograniczone **listy skanowania klientów AGV** (tylko aktywne kanały nie-DFS dla szybkiego aktywnego sondowania), włącz `802.11k` Neighbor List / `802.11r` (jeśli wspierane przez chipset AGV) i zweryfikuj najgorszy czas roamingu w testach wielu AGV (oraz rozważ rozwiązanie dwuradiowe / prywatne 5G, jeśli wymaga tego poziom SIL!).',
            feedback:
              'Poprawna poprawka przemysłowa OT: usuwa zarówno zrywania radarowe CSA, jak i opóźnienia pasywnego skanowania DFS, nie naruszając watchdogów bezpieczeństwa PLC.'
          },
          'wifi172-act-raise-watchdog': {
            label: 'Zwiększ timeout E-stop PLC bezpieczeństwa AGV z `250 ms` do `2,000 ms`.',
            feedback:
              'Poważne naruszenie bezpieczeństwa fizycznego: niekontrolowany AGV może przejechać kilka metrów bez nadzoru heartbeat! Nigdy nie zmieniaj timerów bezpieczeństwa, by przykryć wady RF.'
          },
          'wifi172-act-disable-radar': {
            label: 'Wyłącz wykrywanie radaru DFS w ustawieniach regulacyjnych AP.',
            feedback:
              'Nielegalne naruszenie przepisów (FCC/ETSI), niedostępne w autoryzowanym oprogramowaniu korporacyjnym.'
          }
        },
        preconditions: [
          'Zweryfikuj dokładne **kanały nie-DFS dozwolone przez domenę regulacyjną kraju** (np. ETSI/EU reguluje `UNII-3` inaczej niż FCC/US — sprawdź przed wyborem `149–161`!).',
          'Skoordynuj żywy test na Line 3 z działem bezpieczeństwa przemysłowego / OT; pamiętaj, że Wi-Fi to niedeterministyczne współdzielone widmo, więc **pętle bezpieczeństwa SIL muszą traktować zanik Wi-Fi jako oczekiwane zdarzenie bezpiecznego zatrzymania (fail-safe)**.'
        ],
        riskWarning:
          'Zmiana kanałów powoduje chwilowe ponowne połączenie klientów na Line 3. Wykonaj operację wyłącznie w trakcie planowanego postoju linii przy bezpiecznie zaparkowanych wózkach AGV.',
        preventionSummary:
          'Zawsze wydzielaj krytyczny roaming AGV/OT na dedykowane **kanały nie-DFS 20 MHz** z zawężonymi listami skanowania klientów, statycznymi lub zamrożonymi oknami DCA oraz dedykowanym SSID/walidacją RF — nigdy nie mieszaj DFS z wymaganiami przemysłowego przełączania poniżej ~200 ms.'
      }
    }
  );

  // 173
  reg(
    'wifi-sim-dfs-radar-storm-rrm',
    {
      title: 'Увесь 4-й поверх втрачає Wi-Fi на 45–90 секунд щодня по обіді поблизу глісади регіонального аеропорту',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Співробітники на 4-му поверсі (Східне крило навпроти регіонального аеропорту за 3 км) стикаються з раптовим масовим падінням Wi-Fi та зависанням Teams майже кожного буднього дня між `14:00` і `16:30`. Зранку все працює бездоганно.',
        reportedTopology:
          '`18x C9130AX APs (Floor 4, скляний фасад Східного крила)` -> `C9800-40-WLC (інтервал RRM DCA: 10 хв, канали DFS увімкнено, ширина 40 MHz!)`.',
        initialConstraints:
          'Повністю дотримуйтесь вимог FCC/ETSI щодо DFS (жодного незаконного обходу радарів); стабілізуйте 4-й поверх без колапсу міжканальних завад.'
      },
      stage2Probes: {
        'wifi173-probe-dfs-logs': {
          label: 'Перевірити syslog WLC та історію RRM DCA між `14:00` і `16:30` на предмет фіксації радарів і таймерів NOP',
          analysis:
            'Високосигнальна ізоляція (+3 хв MTTR): пообідній метео/підхідний радар рейсових літаків спричиняє одночасні **спрацювання DFS** на скляному фасаді Східного крила! Оскільки RRM налаштовано на ширину **`40 MHz`** і **агресивний 10-хвилинний DCA**, евакуація одного радарного каналу (`116+120`) змушує AP стрибати на сусідні DFS-канали або запускає каскадний шторм на 14 із 18 AP — при цьому кожна подія блокує канал на обовʼязковий **30-хвилинний період Non-Occupancy Period (NOP)**.'
        },
        'wifi173-probe-dca-config': {
          label: 'Перевірити ширину каналу DCA, інтервал, чутливість `FL4-RF-5G` та готовність розвантаження клієнтів на `6 GHz`',
          analysis:
            'Високосигнальна першопричина (+2 хв MTTR): канали `TDWR` (`120–128`) біля аеропорту + **ширина `40 MHz`** + **агресивний інтервал DCA `10 хв`** перетворюють єдине проходження променя радара на каскадний збій усього поверху!'
        },
        'wifi173-probe-poe-temp': {
          label: 'Перевірити температурні/PoE-аварії комутаторів у серверній шафі IDF 4-го поверху',
          analysis:
            'Малокорисна перевірка (+4 хв MTTR): пообідні температурні піки здаються привабливою здогадкою, але логи DFS на WLC доводять точні за часом події радарного NOP.'
        }
      },
      stage3Hypotheses: {
        'wifi173-hyp-1': {
          label: 'Пообідній радар аеропорту/метеорадар викликає **виявлення DFS та 30-хвилинний NOP** на AP біля скляного фасаду Східного крила (особливо TDWR `120–128`); у поєднанні зі **звʼязаними каналами `40 MHz`** і агресивним **10-хвилинним високочутливим RRM DCA** це запускає каскадні евакуації каналів по всьому поверху та обриви на 45–90 с.',
          feedback:
            'Підтверджено мітками часу `%RRM-6-DFS_RADAR_DETECT` (`14:18:02`, `14:22:19`), обовʼязковим блокуванням NOP на 30 хв і параметрами `40 MHz` / `10-хв` DCA.'
        },
        'wifi173-hyp-2': {
          label: 'Комутатори 4-го поверху перегріваються щодня по обіді, спричиняючи перезавантаження PoE AP.',
          feedback:
            'Спростовано: `show environment all` показує норму 29°C, а аптайм AP безперервний (без перепідключень CAPWAP — лише переходи каналів DFS).'
        },
        'wifi173-hyp-3': {
          label: 'Несправна мікрохвильова піч у кімнаті відпочинку створює завади 5 GHz DFS.',
          feedback:
            'Спростовано: побутові мікрохвильовки випромінюють у діапазоні ISM 2.4 GHz (~2.45 GHz), а не на каналах 5.6 GHz DFS TDWR.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi173-act-safe': {
            label: 'Перемкнути `FL4-RF-5G` з `40 MHz` на **`20 MHz`** (подвоюючи пул неперекривних каналів), **виключити високоризикові канали TDWR/аеропортного DFS (`120–128` або всі схильні до радарів канали залежно від бюджету не-DFS повторного використання)**, заспокоїти **RRM DCA** до `1 години` / `Medium` (або привʼязати вікно перерахунку поза робочим часом), увімкнути **розвантаження на 6 GHz** там, де AP і клієнти підтримують Wi-Fi 6E, і спостерігати за подіями DFS протягом 7 днів.',
            feedback:
              'Правильне рішення інженерії RF та RRM: на 100% відповідає вимогам DFS, прибирає радарний хаос TDWR, різко знижує ризик каскадів DCA і зберігає ємність щільного офісу завдяки каналам 20 MHz.'
          },
          'wifi173-act-disable-dfs-hw': {
            label: 'Спробувати прошити AP невідповідним кодом країни, щоб обійти перевірку DFS.',
            feedback:
              'Незаконне порушення регуляторних правил, яке створює загрозу завад авіаційним/метеорологічним радарам і ліцензійні порушення!'
          },
          'wifi173-act-dca-1min': {
            label: 'Зменшити інтервал RRM DCA з `10 хв` до `1 хв`, щоб AP реагували швидше.',
            feedback:
              'Катастрофічний підсилювач шторму: викликає постійні відключення клієнтів і коливання RRM на всіх 18 AP!'
          }
        },
        preconditions: [
          'Перевірте точні дозволені не-DFS канали домену країни (наприклад, FCC/US `36–48`, `149–165` проти ETSI/EU `36–48` + обмежений SRD) та перегляньте історію радарних подій через CleanAir/спектральний аналіз перед вилученням каналів.',
          'Памʼятайте: вилучення каналів DFS зменшує доступний пул; комбінуйте з шириною **`20 MHz`** і нижчою потужністю Tx AP для контролю CCI!'
        ],
        riskWarning:
          'Ніколи сліпо не замикайте всі 18 AP лише на 4 каналах (`36/40/44/48`) при високій потужності Tx — якщо правила ETSI обмежують не-DFS канали, акуратно залишайте чистіші не-TDWR канали UNII-2 (як-от `52–64`) та підбирайте `20 MHz` + низьку потужність Tx, щоб уникнути масового CCI.',
        preventionSummary:
          'Перевіряйте історію CleanAir/радарів DFS протягом перших 14 днів на кожному новому майданчику (особливо біля аеропортів, портів, військових баз або лікарень), за замовчуванням обирайте **`20 MHz`** на 5 GHz у щільних офісах (використовуючи 6 GHz для ширших каналів) і привʼязуйте інтервали RRM DCA до спокійних/позапікових розкладів.'
      }
    },
    {
      title: 'Całe 4. piętro traci Wi-Fi na 45–90 sekund każdego popołudnia w pobliżu podejścia lotniska regionalnego',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Pracownicy 4. piętra (Skrzydło Wschodnie z widokiem na lotnisko regionalne oddalone o 3 km) doświadczają nagłych równoczesnych zerwań Wi-Fi i zawieszeń Teams niemal w każdy dzień roboczy między `14:00` a `16:30`. Rano wszystko działa idealnie.',
        reportedTopology:
          '`18x C9130AX APs (Floor 4, przeszklona fasada Skrzydła Wschodniego)` -> `C9800-40-WLC (interwał RRM DCA: 10 min, kanały DFS włączone, szerokość 40 MHz!)`.',
        initialConstraints:
          'W 100% przestrzegaj przepisów FCC/ETSI dotyczących DFS (zero nielegalnych obejść radaru); ustabilizuj 4. piętro bez wywoływania zapaści współkanałowej.'
      },
      stage2Probes: {
        'wifi173-probe-dfs-logs': {
          label: 'Sprawdź syslog WLC oraz historię RRM DCA między `14:00` a `16:30` pod kątem wykryć radaru i timerów NOP',
          analysis:
            'Izolacja o wysokim sygnale (+3 min MTTR): popołudniowy radar pogodowy/zbliżania lotniska wyzwala równoczesne **wykrycia DFS** wzdłuż przeszklonej fasady Skrzydła Wschodniego! Ponieważ RRM działa z szerokością **`40 MHz`** oraz **agresywnym 10-minutowym DCA**, opuszczenie jednego kanału radarowego (`116+120`) zmusza AP do skoku na sąsiednie kanały DFS lub wywołuje kaskadową burzę na 14 z 18 AP — a każde trafienie blokuje kanał na obowiązkowy **30-minutowy okres Non-Occupancy Period (NOP)**.'
        },
        'wifi173-probe-dca-config': {
          label: 'Sprawdź szerokość kanału DCA, interwał, czułość `FL4-RF-5G` i gotowość odciążenia klientów na pasmo `6 GHz`',
          analysis:
            'Przyczyna główna o wysokim sygnale (+2 min MTTR): kanały `TDWR` (`120–128`) w pobliżu lotniska + **szerokość `40 MHz`** + **agresywny `10-minutowy` interwał DCA** zamieniają pojedyncze przejście radaru w kaskadową awarię całego piętra!'
        },
        'wifi173-probe-poe-temp': {
          label: 'Sprawdź alarmy termiczne i PoE przełączników w szafie IDF 4. piętra',
          analysis:
            'Mało przydatna diagnoza (+4 min MTTR): popołudniowe skoki temperatury to kuszący trop, lecz logi DFS na WLC jednoznacznie wskazują dokładne czasowo zdarzenia radarowego NOP.'
        }
      },
      stage3Hypotheses: {
        'wifi173-hyp-1': {
          label: 'Popołudniowy radar lotniskowy/pogodowy wyzwala **wykrycia DFS i 30-minutowy NOP** na AP przy przeszklonej fasadzie Skrzydła Wschodniego (zwłaszcza TDWR `120–128`); w połączeniu ze **związanymi kanałami `40 MHz`** i agresywnym **10-minutowym wysoko czułym RRM DCA** powoduje to kaskadowe ewakuacje kanałów i 45–90 s przerwy na całym piętrze.',
          feedback:
            'Potwierdzone przez wpis `%RRM-6-DFS_RADAR_DETECT` (`14:18:02`, `14:22:19`), obowiązkowe 30-minutowe blokady NOP oraz ustawienia `40 MHz` / `10 min` DCA.'
        },
        'wifi173-hyp-2': {
          label: 'Przełączniki 4. piętra przegrzewają się każdego popołudnia, powodując restarty PoE punktów dostępowych.',
          feedback:
            'Obalone: `show environment all` wykazuje nominalne 29°C, a czas pracy AP jest ciągły (brak ponownych połączeń CAPWAP — jedynie zmiany kanałów DFS).'
        },
        'wifi173-hyp-3': {
          label: 'Uszkodzona kuchenka mikrofalowa w kuchni pracowniczej zakłóca kanały 5 GHz DFS.',
          feedback:
            'Obalone: domowe/biurowe kuchenki mikrofalowe emitują w paśmie ISM 2.4 GHz (~2.45 GHz), a nie w kanałach 5.6 GHz DFS TDWR.'
        }
      },
      stage4Remediation: {
        actions: {
          'wifi173-act-safe': {
            label: 'Przełącz `FL4-RF-5G` z `40 MHz` na **`20 MHz`** (podwajając pulę nienakładających się kanałów), **wyklucz kanały TDWR/lotniskowego DFS wysokiego ryzyka (`120–128` lub wszystkie podatne na radar kanały DFS zależnie od budżetu kanałów nie-DFS)**, uspokój **RRM DCA** do `1 godziny` / `Medium` (lub zakotwicz poza godzinami pracy), włącz **odciążenie na 6 GHz** tam, gdzie AP i klienci wspierają Wi-Fi 6E, oraz monitoruj trafienia DFS przez 7 dni.',
            feedback:
              'Poprawne rozwiązanie inżynierii RF i RRM: w 100% zgodne z przepisami DFS, eliminuje niestabilność radarową TDWR, drastycznie ogranicza ryzyko kaskad DCA i utrzymuje pojemność gęstego biura przez kanały 20 MHz.'
          },
          'wifi173-act-disable-dfs-hw': {
            label: 'Spróbuj wgrać niepasujący kod kraju na AP, aby obejść sprawdzanie DFS.',
            feedback:
              'Nielegalne naruszenie przepisów stwarzające zagrożenie zakłóceniami dla radarów lotniczych i pogodowych oraz naruszenie licencjonowania!'
          },
          'wifi173-act-dca-1min': {
            label: 'Obniż interwał RRM DCA z `10 min` do `1 min`, aby AP reagowały szybciej.',
            feedback:
              'Katastrofalny wzmacniacz niestabilności: powoduje ciągłe rozłączenia klientów i oscylacje RRM na wszystkich 18 AP!'
          }
        },
        preconditions: [
          'Zweryfikuj dokładne kanały nie-DFS dozwolone w domenie kraju (np. FCC/US `36–48`, `149–165` vs ETSI/EU `36–48` + ograniczone SRD) i potwierdź historię radarów poprzez analizę CleanAir/widma przed usuwaniem kanałów.',
          'Pamiętaj: usunięcie kanałów DFS zmniejsza liczbę dostępnych kanałów; łącz je z szerokością **`20 MHz`** i niższą mocą Tx AP, aby utrzymać kontrolę nad CCI!'
        ],
        riskWarning:
          'Nigdy nie blokuj ślepo wszystkich 18 AP na zaledwie 4 kanałach (`36/40/44/48`) przy wysokiej mocy Tx — jeśli przepisy ETSI ograniczają kanały nie-DFS, zachowaj ostrożnie czystsze kanały UNII-2 inne niż TDWR (np. `52–64`) i dobierz `20 MHz` + niską moc Tx zamiast wywoływać ogromne CCI.',
        preventionSummary:
          'Sprawdzaj historię CleanAir/radarów DFS w ciągu pierwszych 14 dni dla każdej nowej lokalizacji (szczególnie w pobliżu lotnisk, portów, baz wojskowych i szpitali), domyślnie stosuj **`20 MHz`** w gęstych biurach na 5 GHz (wykorzystując 6 GHz dla szerszych kanałów) i kotwicz interwały RRM DCA w spokojnych oknach poza szczytem.'
      }
    }
  );
})();
