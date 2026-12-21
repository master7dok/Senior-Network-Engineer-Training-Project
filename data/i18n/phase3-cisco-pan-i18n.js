// Ukrainian (uk) and Polish (pl) localization overlay for Phase 3 Deep Cisco & Palo Alto Topics
(() => {
  const root = (window.LEARNING_I18N ??= { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } });
  for (const lang of ['uk', 'pl']) {
    const l = (root[lang] ??= { vendors: {} });
    const vendors = (l.vendors ??= {});
    for (const vId of ['cisco', 'palo-alto']) {
      const v = (vendors[vId] ??= { subcategories: {}, topics: {} });
      v.subcategories ??= {};
      v.topics ??= {};
    }
  }

  const regSub = (lang, vendor, id, sub) => {
    window.LEARNING_I18N[lang].vendors[vendor].subcategories[id] = sub;
  };
  const reg = (lang, vendor, id, topic) => {
    window.LEARNING_I18N[lang].vendors[vendor].topics[id] = topic;
  };

  // ===========================================================================
  // SUBCATEGORIES (uk / pl)
  // ===========================================================================
  regSub('uk', 'cisco', 'trustsec-sgt-segmentation', {
    name: 'Cisco TrustSec, поширення SGT та застосування SGACL',
    summary: 'Класифікація Scalable Group Tag (SGT), вбудоване тегування CMD проти транспорту SXP, матриці політик SGACL та ліміти TCAM на Catalyst 9000.'
  });
  regSub('pl', 'cisco', 'trustsec-sgt-segmentation', {
    name: 'Cisco TrustSec, propagacja SGT i egzekwowanie SGACL',
    summary: 'Klasyfikacja Scalable Group Tag (SGT), tagowanie liniowe CMD vs transport SXP, macierze polityk SGACL oraz limity TCAM na Catalyst 9000.'
  });

  regSub('uk', 'cisco', 'wireless-c9800-ewlc', {
    name: 'Бездротовий контролер Catalyst 9800 (HA SSO, RRM та оновлення)',
    summary: 'Висока доступність HA SSO на IOS-XE Catalyst 9800 eWLC, Radio Resource Management (RRM), CleanAir та безшовні оновлення Rolling AP Upgrade.'
  });
  regSub('pl', 'cisco', 'wireless-c9800-ewlc', {
    name: 'Kontroler bezprzewodowy Catalyst 9800 (HA SSO, RRM i aktualizacje)',
    summary: 'Wysoka dostępność HA SSO na IOS-XE Catalyst 9800 eWLC, Radio Resource Management (RRM), CleanAir oraz bezprzerwowe aktualizacje Rolling AP Upgrade.'
  });

  regSub('uk', 'cisco', 'aci-multipod-fabric', {
    name: 'Cisco ACI Multi-Pod, L3Out та комутація у фабриці',
    summary: 'Дизайн IPN для Cisco ACI Multi-Pod, площина керування MP-BGP EVPN між подами, зовнішня маршрутизація L3Out BGP/OSPF, Endpoint Learning та запобігання петлям.'
  });
  regSub('pl', 'cisco', 'aci-multipod-fabric', {
    name: 'Cisco ACI Multi-Pod, L3Out i przekazywanie w fabryce',
    summary: 'Projektowanie IPN dla Cisco ACI Multi-Pod, płaszczyzna sterowania MP-BGP EVPN między podami, routing zewnętrzny L3Out BGP/OSPF, Endpoint Learning i zapobieganie pętlom.'
  });

  regSub('uk', 'palo-alto', 'scm-prisma-sase', {
    name: 'Операції Strata Cloud Manager та Prisma Access SASE',
    summary: 'Уніфіковане керування NGFW та Prisma Access SASE у Strata Cloud Manager (SCM): успадкування ієрархії, Service Connections, Mobile Users та Commit/Push.'
  });
  regSub('pl', 'palo-alto', 'scm-prisma-sase', {
    name: 'Operacje Strata Cloud Manager i Prisma Access SASE',
    summary: 'Ujednolicone zarządzanie NGFW i Prisma Access SASE w Strata Cloud Manager (SCM): dziedziczenie hierarchii, Service Connections, Mobile Users oraz Commit/Push.'
  });

  regSub('uk', 'palo-alto', 'migration-hw-refresh', {
    name: 'Міграція PAN-OS Expedition та заміна апаратних платформ',
    summary: 'Міжвендорні міграції та оновлення апаратного забезпечення через Palo Alto Expedition, перевірка App-ID/NAT, узгодження ліцензій та детермінований відкат.'
  });
  regSub('pl', 'palo-alto', 'migration-hw-refresh', {
    name: 'Migracja PAN-OS Expedition i wymiana sprzętu',
    summary: 'Migracje międzyplatformowe oraz wymiana sprzętu z użyciem Palo Alto Expedition, walidacja App-ID/NAT, spójność licencji i deterministyczne wycofanie zmian.'
  });

  // ===========================================================================
  // CISCO 1: cisco-trustsec-sxp-sgacl
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-trustsec-sxp-sgacl', {
    title: 'Cisco TrustSec SGT, вбудоване тегування проти SXP, матриця SGACL та ліміти C9K',
    designBrief:
      'Побудова 16-бітної сегментації TrustSec SGT (0–65535) із поєднанням апаратного CMD, SXPv4/v5 TCP/64999, вихідних матриць SGACL, кешування PAC під час збою ISE та контролем TCAM на Catalyst 9200/9300/9500.',
    overview: 'Cisco TrustSec відокремлює контроль доступу від IP-адресації, призначаючи 16-бітний Scalable Group Tag (SGT) на вході та застосовуючи Role-Based Access Control Lists (SGACL) на виході. Старші архітектори повинні розуміти, коли передавати SGT вбудовано через Cisco MetaData (CMD), а коли позасмугово через SXP, як ASIC UADP на Catalyst 9000 виконують SGACL та як поводяться PAC/таймери середовища під час недоступності ISE.',
    keyConcepts: [
      {
        term: 'Scalable Group Tag (SGT) та вбудоване тегування CMD',
        detail: '16-бітний ідентифікатор групи безпеки (0–65535), що передається всередині заголовка Ethernet L2 Cisco MetaData (CMD, EtherType 0x8909) між комутаторами з підтримкою TrustSec або в заголовках VXLAN-GPO у фабриках SD-Access.'
      },
      {
        term: 'SXP (SGT Exchange Protocol)',
        detail: 'Протокол площини керування на порту TCP 64999, який поширює прив’язки IP-to-SGT через ділянки L2/L3 без підтримки TrustSec (наприклад, сторонні WAN, застарілі комутатори або міжмережеві екрани) у ролях Speaker/Listener.'
      },
      {
        term: 'SGACL та модель застосування на виході (Egress)',
        detail: 'Security Group ACL зіставляють (Source SGT, Destination SGT, протокол L3/L4) і перевіряються на вихідному комутаторі/інтерфейсі, де відомі як Source SGT (з CMD/SXP), так і Destination SGT (з локальної таблиці IP-to-SGT).'
      },
      {
        term: 'CTS Environment Data та PAC',
        detail: 'Комутатори автентифікуються в ISE за допомогою Protected Access Credential (PAC) через RADIUS і завантажують таблицю SGT, політики SGACL та TTL даних середовища. Кешовані політики діють під час недоступності ISE до завершення TTL.'
      },
      {
        term: 'Платформні та TCAM-ліміти Catalyst 9000',
        detail: 'ASIC UADP 2.0/3.0 зберігають прив’язки IP-to-SGT і правила SGACL у регіонах Security ACL TCAM; перевищення ємності комірок SGACL або масштабу SXP призводить до програмного перенаправлення (punt) або збою інсталяції політики.'
      }
    ],
    architectureDetails: [
      'Вбудоване тегування CMD (ручне `cts manual` або динамічне `cts dot1x` із `policy static sgt <id> trusted`) вставляє 8-байтний заголовок CMD після MAC джерела на транкових лінках. Кожен комутатор на шляху має підтримувати CMD апаратно; інакше проміжні комутатори без CTS або провайдери WAN відкинуть або зітруть кадри EtherType 0x8909.',
      'Там, де вбудоване тегування не підтримується, SXP заповнює прогалину, експортуючи прив’язки IP-to-SGT через TCP/64999 до SXP Listener (наприклад, комутатора розподілу, контролера Catalyst 9800 WLC або міжмережевого екрана PAN-OS/FTD). SXPv4/v5 підтримує виявлення петель, keepalive та розгортання підмереж.',
      'Застосування SGACL є суворо вихідним (`cts role-based enforcement` глобально та на L3 SVI/маршрутизованих портах). Якщо для трафіку L2 всередині VLAN не вказано `cts role-based enforcement vlan-list <vlans>`, хости всередині VLAN обходять перевірки SGACL навіть за наявності SGT.',
      'Передумова та попередження про ризик: увімкнення `cts role-based enforcement` без попередньої перевірки того, що вся критична інфраструктура (DNS, DHCP, AD, ISE) має детерміновані SGT та явну клітинку дозволу в матриці TrustSec, може заблокувати трафік керування та автентифікації. Завжди тестуйте спочатку в режимі моніторингу (`cts role-based monitor`).',
      'Детермінований відкат: щоб негайно скасувати небажане блокування SGACL, вимкніть `cts role-based enforcement` на проблемному VLAN/інтерфейсі або змініть клітинку матриці в ISE на `Permit IP` і запустіть оновлення (`cts refresh environment-data`).'
    ],
    cliTitles: [
      'Вбудоване тегування TrustSec, SXP та застосування SGACL на Catalyst 9300/9500',
      'Команди верифікації TrustSec SGT, SXP, SGACL та TCAM (змодельований вивід)'
    ],
    expected:
      'Simulated evidence: `show cts role-based counters` підтверджує апаратне виконання в ASIC (`HW-Denied: 184`, `HW-Permitted: 12940` без програмного punt на CPU), а `show cts sxp connections brief` показує активні привʼязки `SXP v5`.',
    troubleshooting: [
      {
        symptom: 'Лічильники SGACL залишаються на 0, а несанкціонований трафік проходить між SGT 10 (Employees) та SGT 20 (PCI-Servers)',
        causes: [
          'Для трафіку всередині VLAN відсутня команда `cts role-based enforcement vlan-list <vlan-id>`, або глобально вимкнено L3 enforcement.',
          'Source SGT втрачається на проміжному комутаторі без підтримки CMD, оскільки не налаштовано SXP для передачі IP-to-SGT.'
        ],
        resolution: [
          'Перевірте `show cts role-based sgt-map all` на вихідному комутаторі, щоб переконатися, що обидві IP-адреси мають очікувані SGT.',
          'Переконайтеся, що `show cts role-based permissions` відображає завантажений з ISE SGACL, та перевірте `show cts role-based counters`.',
          'Додайте відсутні VLAN до `cts role-based enforcement vlan-list` або розгорніть пару SXP speaker/listener через ділянку без CMD.'
        ]
      },
      {
        symptom: 'Комутатор реєструє %CTS-3-SXP_CONN_RESET або не завантажує оновлені SGACL після змін в ISE',
        causes: [
          'Невідповідність паролів SXP або асиметрична фільтрація міжмережевого екрана, що блокує TCP/64999 між SXP-вузлами.',
          'Прострочений PAC або недоступний ISE PSN, що блокує CoA чи оновлення даних середовища.'
        ],
        resolution: [
          'Виконайте `show cts sxp connections brief` та перевірте доступність TCP/64999 і збіг `cts sxp node-id` / пароля.',
          'Перевірте статус PAC командою `show cts pacs` та виконайте примусове оновлення через `cts refresh environment-data` і `cts refresh policy sgt <id>`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому Cisco TrustSec застосовує SGACL на виході (egress), а не на вході (ingress)?',
        a: 'На вході комутатор знає Source SGT (через 802.1X/MAB або статичний тег порту), але може не знати Destination SGT, якщо адресат підключений до віддаленого комутатора. Передаючи Source SGT вбудовано (CMD/VXLAN-GPO) або через SXP до вихідного комутатора, вихідний вузол має як Source SGT, так і локально вивчений Destination SGT для одного детермінованого пошуку SGACL.'
      },
      {
        q: 'Що відбувається з активним застосуванням SGACL у TrustSec, якщо всі вузли Cisco ISE PSN стають недоступними?',
        a: 'Наявні автентифіковані сесії та завантажені SGACL/дані середовища залишаються в кеші комутатора та апаратному TCAM до завершення налаштованого Environment Data TTL (за замовчуванням зазвичай 24 години). Під час збою ISE нові пристрої переходять у Critical Auth / Fail-Open VLAN (якщо налаштовано), а існуючі прив’язки SGT продовжують діяти.'
      },
      {
        q: 'Як запобігти вичерпанню TCAM при розгортанні великої матриці TrustSec SGACL на Catalyst 9300?',
        a: 'Тримайте правила SGACL лаконічними та уникайте широких діапазонів портів чи L4-операторів, які споживають багато записів TCAM VMR. Об’єднуйте ролі там, де це можливо, моніторте `show platform hardware fed switch active fwd-asic resource tcam utilization` і використовуйте правила Catch-All за замовчуванням замість дублювання в кожній клітинці.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Перевірка призначення SGT, вбудованого тегування та застосування матриці SGACL',
      objectives: [
        'Призначити різні SGT (наприклад, SGT 10 та SGT 20) через ISE або статичне зіставлення портів на двох комутаторах Catalyst 9000.',
        'Перевірити вбудоване поширення CMD через транковий лінк та заблокувати ICMP, дозволивши TCP/443 через SGACL.'
      ],
      steps: [
        'Налаштуйте `cts manual` із `policy static sgt 2 trusted` на міжкомутаторному транку та переконайтеся, що `show cts interface` показує `CTS-capable: YES`.',
        'Призначте тестові хости до SGT 10 та SGT 20 і підтвердьте записи через `show cts role-based sgt-map all` на вихідному комутаторі.',
        'Увімкніть спочатку `cts role-based monitor` для перевірки лічильників, а потім перейдіть до `cts role-based enforcement` і переконайтеся, що ICMP блокується, а HTTPS працює.',
        'Відпрацюйте відкат, виконавши `no cts role-based enforcement vlan-list <vlan>` та підтвердивши негайне відновлення.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-trustsec-sxp-sgacl', {
    title: 'Cisco TrustSec SGT, tagowanie liniowe vs SXP, macierz SGACL i limity C9K',
    designBrief:
      'Architektura 16-bitowej segmentacji TrustSec SGT (0-65535) łączącej sprzętowe nagłówki CMD, propagację SXPv4/v5 TCP/64999, macierze wyjściowe SGACL, buforowanie PAC przy awarii ISE oraz limity TCAM Catalyst 9200/9300/9500.',
    overview: 'Cisco TrustSec oddziela kontrolę dostępu od adresacji IP, przypisując 16-bitowy Scalable Group Tag (SGT) na wejściu oraz egzekwując Role-Based Access Control Lists (SGACL) na wyjściu. Starsi architekci muszą wiedzieć, kiedy przenosić SGT liniowo przez Cisco MetaData (CMD), a kiedy poza pasmem przez SXP, jak układy ASIC UADP na Catalyst 9000 egzekwują SGACL oraz jak zachowują się czasy życia PAC/danych środowiska podczas awarii ISE.',
    keyConcepts: [
      {
        term: 'Scalable Group Tag (SGT) i tagowanie liniowe CMD',
        detail: '16-bitowy identyfikator grupy bezpieczeństwa (0–65535) przenoszony wewnątrz nagłówka Ethernet L2 Cisco MetaData (CMD, EtherType 0x8909) między przełącznikami wspierającymi TrustSec lub w nagłówkach VXLAN-GPO w fabrykach SD-Access.'
      },
      {
        term: 'SXP (SGT Exchange Protocol)',
        detail: 'Protokół płaszczyzny sterowania na porcie TCP 64999 rozgłaszający powiązania IP-to-SGT przez odcinki L2/L3 bez wsparcia TrustSec (np. sieci WAN firm trzecich, starsze przełączniki lub zapory) w rolach Speaker/Listener.'
      },
      {
        term: 'SGACL i model egzekwowania wyjściowego (Egress)',
        detail: 'Listy SGACL dopasowują (Source SGT, Destination SGT, protokół L3/L4) i są ewaluowane na przełączniku/interfejsie wyjściowym, gdzie znane są zarówno Source SGT (z CMD/SXP), jak i Destination SGT (z lokalnej tabeli IP-to-SGT).'
      },
      {
        term: 'CTS Environment Data i PAC',
        detail: 'Przełączniki uwierzytelniają się w ISE za pomocą Protected Access Credential (PAC) przez RADIUS i pobierają tabelę SGT, polityki SGACL oraz czasy TTL danych środowiska. Zapisane polityki działają podczas niedostępności ISE do wygaśnięcia TTL.'
      },
      {
        term: 'Limity platformowe i TCAM na Catalyst 9000',
        detail: 'Układy ASIC UADP 2.0/3.0 przechowują powiązania IP-to-SGT i reguły SGACL w regionach Security ACL TCAM; przekroczenie pojemności komórek SGACL lub skali SXP powoduje przekierowanie do CPU (punt) lub błąd instalacji polityki.'
      }
    ],
    architectureDetails: [
      'Tagowanie liniowe CMD (ręczne `cts manual` lub dynamiczne `cts dot1x` z `policy static sgt <id> trusted`) wstawia 8-bajtowy nagłówek CMD po źródłowym adresie MAC na łączach trunk. Każdy przełącznik na ścieżce musi wspierać CMD sprzętowo; w przeciwnym razie urządzenia bez CTS lub operatorzy WAN odrzucą bądź usuną ramki EtherType 0x8909.',
      'Tam, gdzie tagowanie liniowe nie jest obsługiwane, SXP uzupełnia lukę, eksportując mapowania IP-to-SGT przez TCP/64999 do SXP Listener (np. przełącznika dystrybucyjnego, kontrolera Catalyst 9800 WLC lub zapory PAN-OS/FTD). SXPv4/v5 wspiera wykrywanie pętli, keepalive oraz rozwijanie podsieci.',
      'Egzekwowanie SGACL odbywa się wyłącznie na wyjściu (`cts role-based enforcement` globalnie oraz na interfejsach L3 SVI/routowanych). Pominięcie `cts role-based enforcement vlan-list <vlans>` dla ruchu L2 wewnątrz VLAN powoduje ominięcie kontroli SGACL mimo przypisanych tagów SGT.',
      'Warunek wstępny i ostrzeżenie o ryzyku: włączenie `cts role-based enforcement` bez uprzedniego upewnienia się, że cała krytyczna infrastruktura (DNS, DHCP, AD, ISE) ma deterministyczne tagi SGT i jawne zezwolenie w macierzy TrustSec, może odciąć ruch zarządzający i uwierzytelnianie. Zawsze zaczynaj od trybu monitorowania (`cts role-based monitor`).',
      'Deterministyczne wycofanie: aby natychmiast cofnąć niezamierzone blokowanie SGACL, usuń `cts role-based enforcement` z problematycznego VLAN/interfejsu lub zmień komórkę macierzy w ISE na `Permit IP` i wymuś odświeżenie (`cts refresh environment-data`).'
    ],
    cliTitles: [
      'Tagowanie liniowe TrustSec, SXP i egzekwowanie SGACL na Catalyst 9300/9500',
      'Polecenia weryfikacji TrustSec SGT, SXP, SGACL i TCAM (symulowany wynik)'
    ],
    expected:
      'Simulated evidence: `show cts role-based counters` potwierdza sprzętowe egzekwowanie w ASIC (`HW-Denied: 184`, `HW-Permitted: 12940` bez przekierowania na CPU), a `show cts sxp connections brief` aktywne mapowania `SXP v5`.',
    troubleshooting: [
      {
        symptom: 'Liczniki SGACL pozostają na 0, a nieautoryzowany ruch przechodzi między SGT 10 (Employees) i SGT 20 (PCI-Servers)',
        causes: [
          'Dla ruchu wewnątrz VLAN brakuje `cts role-based enforcement vlan-list <vlan-id>` lub globalne egzekwowanie L3 jest wyłączone.',
          'Source SGT został utracony na pośrednim przełączniku bez wsparcia CMD z powodu braku konfiguracji SXP.'
        ],
        resolution: [
          'Sprawdź `show cts role-based sgt-map all` na przełączniku wyjściowym, aby potwierdzić poprawne mapowanie SGT dla obu adresów IP.',
          'Zweryfikuj, czy `show cts role-based permissions` zawiera reguły SGACL pobrane z ISE, oraz sprawdź `show cts role-based counters`.',
          'Dodaj brakujące VLAN-y do `cts role-based enforcement vlan-list` lub wdróż parę SXP speaker/listener przez odcinek bez CMD.'
        ]
      },
      {
        symptom: 'Przełącznik loguje %CTS-3-SXP_CONN_RESET lub nie pobiera zaktualizowanych SGACL po zmianie w ISE',
        causes: [
          'Niezgodne hasła SXP lub asymetryczne filtrowanie na zaporze blokujące TCP/64999 między peerami SXP.',
          'Wygasły PAC lub nieosiągalny węzeł ISE PSN blokujący CoA oraz odświeżanie danych środowiska.'
        ],
        resolution: [
          'Uruchom `show cts sxp connections brief` i zweryfikuj łączność TCP/64999 oraz zgodność `cts sxp node-id` i hasła.',
          'Sprawdź stan PAC przez `show cts pacs` i wymuś odświeżenie za pomocą `cts refresh environment-data` oraz `cts refresh policy sgt <id>`.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego Cisco TrustSec egzekwuje listy SGACL na wyjściu (egress), a nie na wejściu (ingress)?',
        a: 'Na wejściu przełącznik zna Source SGT (z 802.1X/MAB lub statycznego tagu portu), ale może nie znać Destination SGT, jeśli host docelowy znajduje się na zdalnym przełączniku. Przekazując Source SGT liniowo (CMD/VXLAN-GPO) lub przez SXP do przełącznika wyjściowego, węzeł wyjściowy dysponuje zarówno Source SGT, jak i lokalnie poznanym Destination SGT do jednego deterministycznego wyszukania SGACL.'
      },
      {
        q: 'Co dzieje się z egzekwowaniem SGACL TrustSec, jeśli wszystkie węzły Cisco ISE PSN staną się nieosiągalne?',
        a: 'Istniejące uwierzytelnione sesje oraz pobrane listy SGACL i dane środowiska pozostają w pamięci podręcznej przełącznika i sprzętowym TCAM do wygaśnięcia skonfigurowanego Environment Data TTL (domyślnie zwykle 24 godziny). Podczas awarii ISE nowe urządzenia przechodzą do Critical Auth / Fail-Open VLAN (jeśli skonfigurowano), a obecne powiązania SGT nadal egzekwują ruch.'
      },
      {
        q: 'Jak ograniczyć wyczerpanie TCAM podczas wdrażania dużej macierzy TrustSec SGACL na Catalyst 9300?',
        a: 'Utrzymuj reguły SGACL zwięzłe i unikaj rozległych zakresów portów lub operatorów L4 zużywających wiele wpisów TCAM VMR. Agreguj role tam, gdzie to możliwe, monitoruj `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz korzystaj z domyślnych reguł Catch-All w ISE zamiast powielania wpisów w każdej komórce.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Weryfikacja przypisania SGT, tagowania liniowego i egzekwowania macierzy SGACL',
      objectives: [
        'Przypisać różne tagi SGT (np. SGT 10 i SGT 20) przez ISE lub statyczne mapowanie portów na dwóch przełącznikach Catalyst 9000.',
        'Zweryfikować propagację liniową CMD przez łącze trunk oraz zablokować ICMP przy jednoczesnym zezwoleniu na TCP/443 przez SGACL.'
      ],
      steps: [
        'Skonfiguruj `cts manual` z `policy static sgt 2 trusted` na łączu trunk między przełącznikami i sprawdź, czy `show cts interface` pokazuje `CTS-capable: YES`.',
        'Przypisz hosty testowe do SGT 10 i SGT 20 oraz potwierdź wpisy w `show cts role-based sgt-map all` na przełączniku wyjściowym.',
        'Włącz najpierw `cts role-based monitor`, aby potwierdzić liczniki trafień, a następnie przejdź na `cts role-based enforcement` i sprawdź blokadę ICMP przy działającym HTTPS.',
        'Przećwicz wycofanie zmian poleceniem `no cts role-based enforcement vlan-list <vlan>` i potwierdź natychmiastowe przywrócenie ruchu.'
      ]
    }
  });

  // ===========================================================================
  // CISCO 2: cisco-catcenter-assurance
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-catcenter-assurance', {
    title: 'Catalyst Center Assurance, PnP Onboarding та API потокової телеметрії',
    designBrief: 'Опануйте Zero-Touch PnP підключення у Catalyst Center 2.3.7.x / 3.x (Option 43 / DNS / SUDI), підписки телеметрії (SNMPv3, Syslog, NetFlow, gRPC MDT), межі індексів Assurance і TLS-захищені Intent API.',
    overview: 'Cisco Catalyst Center (раніше DNA Center) 2.3.7+ об’єднує автоматичне підключення Zero-Touch Plug and Play (PnP), оцінку здоров’я Assurance та Intent API/Webhooks. Інженери мають розуміти взаємодію виявлення PnP (DHCP Option 43 / DNS `pnpserver`), підписок телеметрії (SNMP/Syslog/NetFlow/gRPC MDT) та північних REST/Webhook API — і вміти локалізувати збої без порушення робочої телеметрії.',
    keyConcepts: [
      {
        term: 'Робочий процес підключення Plug and Play (PnP)',
        detail: 'Неналаштовані пристрої Catalyst завантажуються без startup-config, отримують IP через DHCP та знаходять Catalyst Center за допомогою DHCP Option 43 (`5A1D;B2;K4;I<IP>;J80`), DNS (`pnpserver.<domain>`) або Cisco Cloud Redirect.'
      },
      {
        term: 'Оцінки здоров’я Assurance та кореляція проблем',
        detail: 'Агрегує CPU/пам’ять пристроїв, помилки інтерфейсів, підключення бездротових клієнтів (DHCP/RADIUS/DNS) та метрики Path Trace в індекси здоров’я 1–10 за допомогою потокової телеметрії й періодичного опитування.'
      },
      {
        term: 'Керованість пристроями та налаштування телеметрії',
        detail: 'Catalyst Center передає стандартизовані налаштування Syslog, SNMPv3, NetFlow/AVC та підписки NETCONF/MDT на керовані пристрої відповідно до профілів Site Telemetry.'
      },
      {
        term: 'Північні Intent API та Event Webhooks',
        detail: 'RESTful API (`/dna/intent/api/v1/...`) та вебхуки подій передають інциденти Assurance, стан клієнтів і відхилення конфігурації до ITSM (ServiceNow) або SIEM.'
      },
      {
        term: 'Split-Brain кластера та сервіси Maglev',
        detail: '3-вузлові кластери Catalyst Center запускають мікросервіси Kubernetes/Maglev через інтерфейси Enterprise (північний/GUI) та Cluster/Management; VIP потребують суміжності L2 та RTT <10 мс.'
      }
    ],
    architectureDetails: [
      'Під час PnP комутатор Catalyst встановлює сесію HTTPS (TCP/443) або HTTP (TCP/80) до PnP-сервера Catalyst Center, використовуючи сертифікати X.509 SUDI (Secure Unique Device Identifier) для взаємної автентифікації.',
      'Якщо комутатор вже має `startup-config` (навіть мінімальний), агент PnP НЕ запуститься автоматично — перед повторною спробою Zero-Touch PnP потрібні `write erase` та `delete vlan.dat` (а за потреби `pnpa service reset`).',
      'Catalyst Center Assurance залежить від точної синхронізації NTP у кластері та на всіх керованих комутаторах/WLC; розбіжність часу >5 секунд спричиняє прогалини кореляції та хибні спрацювання помилок підключення клієнтів.',
      'Передумова та попередження про ризик: розгортання профілю Site Telemetry у режимі "Force" або глобальна зміна SNMP/Syslog/NETCONF може перезаписати локальні налаштування позасмугового моніторингу на комутаторах. Завжди переглядайте CLI-diff у Catalyst Center перед застосуванням.',
      'Детермінований відкат: якщо шаблон PnP Day-0 зазнає збою під час підключення, виконайте "Reset" у PnP Catalyst Center для очищення стану прив’язки або через консоль перервіть PnP (`no pnp profile ...`) та відновіть еталонний конфіг із `flash:`.'
    ],
    cliTitles: [
      'DHCP Option 43 на IOS-XE для PnP та готовність NETCONF/Telemetry',
      'Північний Intent API Catalyst Center (отримання токена та запит здоров’я)'
    ],
    troubleshooting: [
      {
        symptom: 'Новий Catalyst 9300 завантажується в режимі PnP, але не з’являється в Unclaimed Devices Catalyst Center',
        causes: [
          'Рядок DHCP Option 43 містить синтаксичну помилку (наприклад, невірний `I<IP>` або відсутній префікс `5A1D;B2;K4;`) чи фаєрвол блокує TCP/443/80 до Enterprise VIP.',
          'На комутаторі залишився непорожній `startup-config` або `pnp-tech-discovery-cfg` після заводського тестування.'
        ],
        resolution: [
          'Перевірте `show pnp trace` та `show ip interface brief` на консолі комутатора, щоб підтвердити отримання DHCP-адреси та Option 43.',
          'Перевірте доступність TCP/443 до VIP Catalyst Center або виконайте `write erase` + `reload`, якщо залишковий startup-config блокував запуск PnP.'
        ]
      },
      {
        symptom: 'Catalyst Center Assurance показує "No Data" або застарілі дані клієнтів на сайті попри статус Reachable',
        causes: [
          'Телеметрія Assurance (Syslog, SNMP Traps, NetFlow/IPDT або gRPC MDT) не була налаштована або блокується ACL у напрямку Catalyst Center.',
          'Розсинхронізація NTP між Catalyst Center та керованими WLC/комутаторами.'
        ],
        resolution: [
          'Виконайте `show telemetry ietf subscription all` та `show logging` на керованому пристрої, щоб перевірити IP і порт колектора.',
          'Повторно застосуйте налаштування Site Telemetry у Catalyst Center та перевірте NTP (`show ntp associations`).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Як новий комутатор Catalyst 9300 із заводськими налаштуваннями знаходить Catalyst Center без ручної конфігурації IP?',
        a: 'Під час завантаження без startup-config агент PnP запитує DHCP-адресу на VLAN 1 (або маршрутизованому порту). Спершу він аналізує DHCP Option 43 (`5A1D;...;I<IP>;J80/443`), за його відсутності запитує DNS `pnpserver.<domain>`, а в разі невдачі звертається до хмарного Cisco Plug and Play Connect (`devicehelper.cisco.com`) за наявності доступу в інтернет.'
      },
      {
        q: 'Чому Catalyst Center Assurance потребує одночасно періодичного опитування та потокової телеметрії/подій?',
        a: 'Періодичне опитування SNMP/REST збирає базову інвентаризацію та лічильники інтерфейсів, тоді як потокова телеметрія (gRPC MDT), Syslog, події RADIUS/ISE pxGrid та NetFlow забезпечують субхвилинну видимість короткочасних збоїв підключення клієнтів (наприклад, таймаутів 802.1X чи DHCP NAK), які 5-хвилинне опитування пропустило б.'
      },
      {
        q: 'Який операційний вплив має вихід із ладу Catalyst Center — чи зупиняється кампусна комутація або фабрика SD-Access?',
        a: 'Ні. Catalyst Center — це площина керування та аналітики (assurance), а не пристрій на шляху даних чи площини керування трафіком. Наявні комутатори, WLC та фабрики SD-Access LISP/VXLAN продовжують пересилати трафік штатно; тимчасово призупиняються лише GUI-візуалізація, збір телеметрії Assurance, оновлення SWIM та нове Day-N налаштування.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Відпрацювання Zero-Touch PnP виявлення та API-запиту здоров’я',
      objectives: [
        'Налаштувати DHCP-сервер із Option 43 для виявлення Catalyst Center PnP в ізольованому лабораторному VLAN.',
        'Виконати запит до Catalyst Center (або локального тестового API) для отримання токена автентифікації та JSON стану мережі.'
      ],
      steps: [
        'Очистьте startup-config на ізольованому лабораторному комутаторі Catalyst (`write erase`, `delete flash:vlan.dat`, `reload`).',
        'Переконайтеся, що комутатор отримав DHCP-оренду та обробив Option 43 через `show pnp trace`.',
        'Протестуйте північну REST-автентифікацію та `GET /dna/intent/api/v1/network-health` під обліковим записом лише для читання.',
        'Перевірте відкат, відновивши базову конфігурацію комутатора з `flash:baseline.cfg`.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-catcenter-assurance', {
    title: 'Catalyst Center Assurance, onboarding PnP i API telemetrii strumieniowej',
    designBrief: 'Opanuj onboarding Zero-Touch PnP w Catalyst Center 2.3.7.x / 3.x (Option 43 / DNS / SUDI), subskrypcje telemetrii (SNMPv3, Syslog, NetFlow, gRPC MDT), ograniczenia ocen Assurance oraz bezpieczne TLS Intent API.',
    overview: 'Cisco Catalyst Center (dawniej DNA Center) 2.3.7+ łączy automatyczne wdrażanie Zero-Touch Plug and Play (PnP), ocenę kondycji Assurance oraz Intent API/Webhooks. Inżynierowie muszą rozumieć współpracę mechanizmu PnP (DHCP Option 43 / DNS `pnpserver`), subskrypcji telemetrii (SNMP/Syslog/NetFlow/gRPC MDT) oraz północnych interfejsów REST/Webhook API — a także izolować awarie bez zakłócania produkcyjnej telemetrii.',
    keyConcepts: [
      {
        term: 'Proces wdrażania Plug and Play (PnP)',
        detail: 'Nieskonfigurowane urządzenia Catalyst uruchamiają się bez startup-config, pobierają adres IP z DHCP i lokalizują Catalyst Center przez DHCP Option 43 (`5A1D;B2;K4;I<IP>;J80`), DNS (`pnpserver.<domain>`) lub Cisco Cloud Redirect.'
      },
      {
        term: 'Oceny kondycji Assurance i korelacja incydentów',
        detail: 'Agreguje użycie CPU/pamięci, błędy interfejsów, logowanie klientów bezprzewodowych (DHCP/RADIUS/DNS) oraz metryki Path Trace w oceny 1–10 za pomocą telemetrii strumieniowej i cyklicznego odpytywania.'
      },
      {
        term: 'Kontrola urządzeń i dostarczanie telemetrii',
        detail: 'Catalyst Center wysyła ustandaryzowane konfiguracje Syslog, SNMPv3, NetFlow/AVC oraz subskrypcje NETCONF/MDT do zarządzanych urządzeń zgodnie z profilami Site Telemetry.'
      },
      {
        term: 'Północne Intent API i Event Webhooks',
        detail: 'Interfejsy RESTful API (`/dna/intent/api/v1/...`) oraz webhooki zdarzeń dostarczają incydenty Assurance, kondycję klientów i dryf zgodności do platform ITSM (ServiceNow) lub SIEM.'
      },
      {
        term: 'Split-Brain klastra i usługi Maglev',
        detail: '3-węzłowe klastry Catalyst Center uruchamiają mikrousługi Kubernetes/Maglev na interfejsach Enterprise (północny/GUI) oraz Cluster/Management; adresy VIP wymagają sąsiedztwa L2 i opóźnienia RTT <10 ms.'
      }
    ],
    architectureDetails: [
      'Podczas onboardingu PnP przełącznik Catalyst nawiązuje sesję HTTPS (TCP/443) lub HTTP (TCP/80) do serwera PnP Catalyst Center, używając certyfikatów X.509 SUDI (Secure Unique Device Identifier) do wzajemnego uwierzytelnienia.',
      'Jeśli przełącznik posiada już `startup-config` (nawet minimalny), agent PnP NIE uruchomi się automatycznie — przed ponowną próbą Zero-Touch PnP wymagane są `write erase` i `delete vlan.dat` (oraz w razie potrzeby `pnpa service reset`).',
      'Catalyst Center Assurance wymaga dokładnej synchronizacji NTP w klastrze oraz na wszystkich zarządzanych przełącznikach/WLC; rozbieżność czasu >5 sekund powoduje luki w korelacji i fałszywe alarmy błędów onboardingu klientów.',
      'Warunek wstępny i ostrzeżenie o ryzyku: wypchnięcie profilu Site Telemetry z opcją "Force" lub globalna zmiana SNMP/Syslog/NETCONF może nadpisać lokalne konfiguracje monitoringu poza pasmem na przełącznikach. Zawsze sprawdź podgląd zmian CLI w Catalyst Center przed wdrożeniem.',
      'Deterministyczne wycofanie: jeśli szablon PnP Day-0 zawiedzie w trakcie wdrażania, użyj opcji "Reset" w PnP Catalyst Center, aby wyczyścić stan powiązania, lub połącz się przez konsolę, przerwij PnP (`no pnp profile ...`) i przywróć bazową konfigurację z `flash:`.'
    ],
    cliTitles: [
      'DHCP Option 43 na IOS-XE dla PnP oraz gotowość NETCONF/Telemetry',
      'Północne Intent API Catalyst Center (pobranie tokenu i zapytanie o kondycję)'
    ],
    troubleshooting: [
      {
        symptom: 'Nowy Catalyst 9300 uruchamia się w trybie PnP, ale nie pojawia się w Unclaimed Devices w Catalyst Center',
        causes: [
          'Ciąg DHCP Option 43 zawiera błąd składniowy (np. błędny `I<IP>` lub brak `5A1D;B2;K4;`) albo zapora blokuje TCP/443/80 do Enterprise VIP.',
          'Przełącznik miał niepusty plik `startup-config` lub `pnp-tech-discovery-cfg` pozostały po testach fabrycznych.'
        ],
        resolution: [
          'Sprawdź `show pnp trace` oraz `show ip interface brief` na konsoli przełącznika, aby potwierdzić dzierżawę DHCP i odbiór Option 43.',
          'Zweryfikuj łączność TCP/443 do VIP Catalyst Center lub wykonaj `write erase` + `reload`, jeśli pozostały startup-config blokował uruchomienie PnP.'
        ]
      },
      {
        symptom: 'Catalyst Center Assurance wyświetla "No Data" lub nieaktualne dane klientów mimo statusu Reachable',
        causes: [
          'Telemetria Assurance (Syslog, SNMP Traps, NetFlow/IPDT lub gRPC MDT) nie została wdrożona albo jest blokowana przez ACL w kierunku Catalyst Center.',
          'Rozsynchronizowanie zegara NTP między Catalyst Center a zarządzanymi kontrolerami WLC/przełącznikami.'
        ],
        resolution: [
          'Uruchom `show telemetry ietf subscription all` oraz `show logging` na zarządzanym urządzeniu, aby potwierdzić docelowy adres IP i port kolektora.',
          'Ponownie zastosuj ustawienia Site Telemetry w Catalyst Center i sprawdź synchronizację NTP (`show ntp associations`).'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'W jaki sposób fabrycznie nowy Catalyst 9300 odnajduje Catalyst Center bez ręcznej konfiguracji IP?',
        a: 'Po uruchomieniu bez startup-config agent PnP wysyła żądanie DHCP na VLAN 1 (lub porcie routowanym). Najpierw parsuje DHCP Option 43 (`5A1D;...;I<IP>;J80/443`), w razie jego braku odpytuje DNS o `pnpserver.<domain>`, a ostatecznie kieruje się do chmurowego Cisco Plug and Play Connect (`devicehelper.cisco.com`), jeśli dostępny jest internet.'
      },
      {
        q: 'Dlaczego Catalyst Center Assurance wymaga zarówno cyklicznego odpytywania, jak i telemetrii strumieniowej/zdarzeń?',
        a: 'Cykliczne odpytywanie SNMP/REST zbiera bazową inwentaryzację i liczniki interfejsów, natomiast telemetria strumieniowa (gRPC MDT), Syslog, zdarzenia RADIUS/ISE pxGrid i NetFlow zapewniają subminutową widoczność krótkotrwałych błędów logowania klientów (np. przekroczeń czasu 802.1X czy DHCP NAK), które 5-minutowe odpytywanie by przeoczyło.'
      },
      {
        q: 'Jaki jest wpływ operacyjny awarii Catalyst Center — czy przełączanie kampusowe lub fabryka SD-Access przestaje działać?',
        a: 'Nie. Catalyst Center to płaszczyzna zarządzania i analityki (assurance), a nie urządzenie w ścieżce danych ani płaszczyźnie sterowania ruchem. Istniejące przełączniki, WLC i fabryki SD-Access LISP/VXLAN kontynuują przekazywanie ruchu bez zakłóceń; wstrzymane zostają jedynie widoczność GUI, zbieranie telemetrii Assurance, aktualizacje SWIM i nowy provisioning Day-N.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Przećwiczenie wykrywania Zero-Touch PnP i zapytania API o kondycję',
      objectives: [
        'Skonfigurować serwer DHCP z Option 43 dla wykrywania Catalyst Center PnP w odizolowanym VLAN-ie laboratoryjnym.',
        'Odpytać Catalyst Center (lub lokalny punkt końcowy mock API) o token uwierzytelniający i JSON kondycji sieci.'
      ],
      steps: [
        'Wyczyść startup-config na odizolowanym przełączniku laboratoryjnym Catalyst (`write erase`, `delete flash:vlan.dat`, `reload`).',
        'Zweryfikuj uzyskanie dzierżawy DHCP i parsowanie Option 43 poleceniem `show pnp trace`.',
        'Przetestuj północne uwierzytelnianie REST oraz `GET /dna/intent/api/v1/network-health` kontem API tylko do odczytu.',
        'Potwierdź wycofanie zmian, przywracając bazową konfigurację przełącznika z `flash:baseline.cfg`.'
      ]
    }
  });

  // ===========================================================================
  // CISCO 3: cisco-c9800-ha-rrm
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-c9800-ha-rrm', {
    title: 'Catalyst 9800 HA SSO, RRM/CleanAir та Rolling AP Upgrade',
    overview: 'Бездротові контролери Cisco Catalyst 9800 працюють на повноцінній IOS-XE, замінюючи застарілу AireOS на Policy/Site/RF Tags і високу доступність Stateful Switchover (SSO). Старші інженери мають проєктувати відмовостійкість Redundancy Management Interface (RMI) + Redundancy Port (RP), налаштовувати RRM/DCA/TPC та CleanAir для щільних RF-середовищ і проводити безшовні Rolling AP Upgrades без розриву активних голосових/відеосесій.',
    keyConcepts: [
      {
        term: 'C9800 HA SSO та Redundancy Port (RP) + RMI',
        detail: 'Пара Active/Standby-Hot синхронізується через виділений L2 Redundancy Port (RP) для стану/конфігурації та L3 Redundancy Management Interface (RMI) у VLAN керування бездротовою мережею для перевірки шлюзу та вузла.'
      },
      {
        term: 'Запобігання Split-Brain через RMI + RP',
        detail: 'Якщо keepalive на RP зникають, обидва контролери перевіряють доступність шлюзу через RMI (`chassis-1/2` IP-адреси керування) перед переходом у роль Active, запобігаючи подвійному захопленню тунелів CAPWAP.'
      },
      {
        term: 'RRM (DCA, TPC та Coverage Hole Detection)',
        detail: 'Dynamic Channel Assignment (DCA), Transmit Power Control (TPC) та Coverage Hole Detection (CHD) безперервно оптимізують канали та потужність 2.4/5/6 GHz на основі звітів RSSI/SNR від сусідніх AP.'
      },
      {
        term: 'Спектральний інтелект CleanAir',
        detail: 'Виділений кремній у точках доступу виявляє не-Wi-Fi завади (мікрохвильовки, Bluetooth, радари, глушники) та передає Interference Severity Index (ISI) у Event-Driven RRM (EDRRM) для швидкої зміни каналу.'
      },
      {
        term: 'Rolling AP Upgrade (N+1 / поетапне оновлення)',
        detail: 'Оновлює точки доступу поетапними хвилями (наприклад, по 15–25% з урахуванням RF-сусідства), щоб сусідні AP залишалися онлайн і приймали роумінгових клієнтів під час перезавантаження.'
      }
    ],
    architectureDetails: [
      'На C9800-40/80 або C9800-CL інтерфейс Wireless Management Interface (WMI) SVI/VLAN переносить тунелі керування/даних CAPWAP (UDP 5246/5247). Обидва вузли HA повинні мати спільний домен L2 для WMI/RMI та виділений лінк RP (пряме з’єднання або ізольований L2 VLAN з RTT <80 мс).',
      'RRM за замовчуванням працює з інтервалом 600 секунд для DCA/TPC. Ніколи не залишайте DCA 2.4 GHz на каналах 40 MHz у корпоративних мережах — дотримуйтеся 20 MHz (канали 1, 6, 11), використовуйте 20/40 MHz на 5 GHz та 80 MHz (канали PSC) на 6 GHz залежно від щільності клієнтів.',
      'Робочий процес C9800 N+1 / ISSU + Rolling AP Upgrade: спершу попередньо завантажте образ на AP (`ap image predownload`), оновіть пару контролерів через ISSU (`install add file ... activate issu`), а потім запустіть `ap image upgrade` із поетапним відсотком (`15%`, `25%`), щоб клієнти перейшли через 802.11r/k/v до перезавантаження AP.',
      'Передумова та попередження про ризик: одночасний запуск `ap image swap` + `reset` на всіх точках доступу спричиняє повне вимкнення Wi-Fi у будівлі. Крім того, вимкнення RMI на парі C9800 HA позбавляє систему перевірки шлюзу від split-brain при випадковому від’єднанні кабелю RP.',
      'Детермінований відкат: якщо ISSU на C9800 зазнав збою до `install commit`, виконайте `install abort issu`. Якщо оновлені AP демонструють регресії підключення клієнтів, виконайте `ap image swap` для повернення AP на резервний розділ flash.'
    ],
    cliTitles: [
      'Налаштування Catalyst 9800 HA SSO з RMI та Rolling AP Upgrade',
      'Верифікація C9800 HA, CAPWAP, RRM та оновлення AP'
    ],
    troubleshooting: [
      {
        symptom: 'Пара C9800 HA переходить у Dual-Active або Standby не досягає стану STANDBY HOT',
        causes: [
          'Лінк Redundancy Port (RP) не працює або невідповідність MTU/VLAN скидає HA keepalive.',
          'Не проходить ping до шлюзу RMI на одному із шасі, або не збігаються версії IOS-XE / ліцензії між Chassis 1 і Chassis 2.'
        ],
        resolution: [
          'Перевірте `show chassis` і `show redundancy states`, щоб підтвердити стан лінка RP та доступність RMI.',
          'Переконайтеся в ідентичності образу IOS-XE Install mode та ліцензій `network-advantage` + `dna-advantage` на обох шасі; перезавантажте розсинхронізоване шасі після відновлення RP.'
        ]
      },
      {
        symptom: 'Точки доступу не підключаються до C9800 після перемикання HA або оновлення сертифіката',
        causes: [
          'Прострочений або несинхронізований Wireless Management Trustpoint (SSC/LSC), або годинник NTP на C9800/AP відхилився за межі дії сертифіката.',
          'Порти CAPWAP UDP 5246/5247 заблоковані вхідним ACL або відсутній WMI SVI.'
        ],
        resolution: [
          'Перевірте `show wireless management trustpoint` та `show logging | include CAPWAP` на наявність помилок DTLS.',
          'Синхронізуйте NTP (`show ntp status`) та переконайтеся, що AP досягають IP-адреси WMI по UDP 5246/5247.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Яка роль Redundancy Management Interface (RMI) у Catalyst 9800 HA SSO?',
        a: 'RMI призначає унікальні IP-адреси керування для Chassis 1 та Chassis 2 у Wireless Management VLAN. Якщо виділений Redundancy Port (RP) відмовляє, обидва контролери пінгують шлюз за замовчуванням через RMI, щоб визначити, яке шасі зберегло мережеву зв’язність, запобігаючи split-brain, коли обидва контролери претендують на WMI IP.'
      },
      {
        q: 'Як Rolling AP Upgrade мінімізує переривання для клієнтів порівняно зі звичайним перезавантаженням AP?',
        a: 'Спочатку точки доступу фоново завантажують новий образ під час обслуговування клієнтів. Потім C9800 використовує граф сусідів RRM для вибору несуміжних AP (наприклад, 15% або 25% у хвилі), перенаправляє клієнтів за допомогою 802.11v BSS Transition Management, перезавантажує хвилю і чекає її повернення перед запуском наступної.'
      },
      {
        q: 'Чому пороги CleanAir Event-Driven RRM (EDRRM) потрібно налаштовувати обережно в середовищах із високою щільністю?',
        a: 'Якщо чутливість EDRRM занадто агресивна, короткочасні не-Wi-Fi сплески (наприклад, Bluetooth чи короткий шум радара/мікрохвильовки) провокують часті зміни каналів, спричиняючи розриви клієнтів і джиттер голосу. Налаштування порогу Air Quality та інтервалу стійкості запобігає перестрибуванню каналів.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Перевірка відмовостійкості C9800 HA SSO та плану каналів RRM',
      objectives: [
        'Перевірити стан Active/Standby-Hot SSO та доступність шлюзу RMI на лабораторній парі C9800-CL HA.',
        'Змоделювати контрольоване перемикання SSO та виміряти безперервність CAPWAP AP і клієнтів.'
      ],
      steps: [
        'Переконайтеся, що `show chassis` показує `Active` і `Standby` із піднятим `RP` та налаштованим `RMI`.',
        'Перевірте, що щонайменше одна лабораторна AP підключена (`show ap summary`) і тестовий клієнт асоційований.',
        'Виконайте `redundancy force-switchover` та виміряйте безперервність тунелю CAPWAP і втрати ICMP клієнта (очікується <1–2 с затримки площини керування).',
        'Перегляньте `show ap dot11 5ghz rrm` для перевірки призначених каналів DCA та рівнів потужності TPC.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-c9800-ha-rrm', {
    title: 'Catalyst 9800 HA SSO, RRM/CleanAir i Rolling AP Upgrade',
    overview: 'Kontrolery bezprzewodowe Cisco Catalyst 9800 działają w oparciu o pełny system IOS-XE, zastępując starszy AireOS tagami Policy/Site/RF oraz wysoką dostępnością Stateful Switchover (SSO). Starsi inżynierowie muszą projektować przełączanie Redundancy Management Interface (RMI) + Redundancy Port (RP), dostrajać RRM/DCA/TPC i CleanAir dla środowisk o dużym zagęszczeniu oraz wykonywać bezprzerwowe Rolling AP Upgrades bez zrywania aktywnych połączeń głosowych i wideo.',
    keyConcepts: [
      {
        term: 'C9800 HA SSO oraz Redundancy Port (RP) + RMI',
        detail: 'Para Active/Standby-Hot synchronizowana przez dedykowany port L2 Redundancy Port (RP) dla stanu/konfiguracji oraz interfejs L3 Redundancy Management Interface (RMI) w sieci VLAN zarządzania bezprzewodowego do kontroli bramy i sąsiada.'
      },
      {
        term: 'Zapobieganie Split-Brain przez RMI + RP',
        detail: 'Jeśli pakiety keepalive na porcie RP ustaną, oba kontrolery sprawdzają osiągalność bramy przez RMI (adresy zarządzania `chassis-1/2`) przed przejęciem roli Active, zapobiegając podwójnemu przejęciu tuneli CAPWAP.'
      },
      {
        term: 'RRM (DCA, TPC i Coverage Hole Detection)',
        detail: 'Dynamic Channel Assignment (DCA), Transmit Power Control (TPC) oraz Coverage Hole Detection (CHD) na bieżąco optymalizują kanały i moc nadawania 2.4/5/6 GHz na podstawie raportów RSSI/SNR z sąsiednich AP.'
      },
      {
        term: 'Analiza widma CleanAir',
        detail: 'Dedykowany układ w punktach dostępowych wykrywa zakłócenia inne niż Wi-Fi (kuchenki mikrofalowe, Bluetooth, radary, zagłuszacze) i przekazuje wskaźnik Interference Severity Index (ISI) do Event-Driven RRM (EDRRM) w celu szybkiej zmiany kanału.'
      },
      {
        term: 'Rolling AP Upgrade (N+1 / falami)',
        detail: 'Aktualizuje punkty dostępowe etapami (np. po 15–25% z poszanowaniem topologii sąsiedztwa RF), dzięki czemu sąsiednie AP pozostają online i przejmują roamingujących klientów podczas restartu.'
      }
    ],
    architectureDetails: [
      'Na C9800-40/80 lub C9800-CL interfejs Wireless Management Interface (WMI) SVI/VLAN przenosi tunele sterowania i danych CAPWAP (UDP 5246/5247). Oba węzły HA muszą współdzielić domenę rozgłoszeniową L2 dla WMI/RMI oraz dedykowane łącze RP (połączenie bezpośrednie lub odizolowany L2 VLAN z RTT <80 ms).',
      'RRM działa domyślnie w interwale 600 sekund dla DCA/TPC. Nigdy nie pozostawiaj DCA 2.4 GHz na kanałach 40 MHz w środowiskach korporacyjnych — trzymaj się 20 MHz (kanały 1, 6, 11) oraz używaj 20/40 MHz na 5 GHz i 80 MHz (kanały PSC) na 6 GHz zależnie od zagęszczenia klientów.',
      'Procedura C9800 N+1 / ISSU + Rolling AP Upgrade: najpierw pobierz obraz w tle na AP (`ap image predownload`), zaktualizuj parę kontrolerów przez ISSU (`install add file ... activate issu`), a następnie uruchom `ap image upgrade` z parametrem falowym (`15%`, `25%`), aby klienci przeszli przez 802.11r/k/v przed restartem AP.',
      'Warunek wstępny i ostrzeżenie o ryzyku: jednoczesne wykonanie `ap image swap` + `reset` na wszystkich AP powoduje całkowity zanik sieci bezprzewodowej w budynku. Ponadto wyłączenie RMI w parze C9800 HA usuwa weryfikację bramy przed split-brain w razie przypadkowego odłączenia kabla RP.',
      'Deterministyczne wycofanie: jeśli ISSU na C9800 zawiedzie przed `install commit`, uruchom `install abort issu`. Jeśli zaktualizowane AP wykazują problemy z asocjacją klientów, wykonaj `ap image swap`, aby przywrócić AP do zapasowej partycji flash.'
    ],
    cliTitles: [
      'Konfiguracja Catalyst 9800 HA SSO z RMI i Rolling AP Upgrade',
      'Weryfikacja C9800 HA, CAPWAP, RRM oraz aktualizacji AP'
    ],
    troubleshooting: [
      {
        symptom: 'Para C9800 HA przechodzi w stan Dual-Active lub Standby nie osiąga stanu STANDBY HOT',
        causes: [
          'Łącze Redundancy Port (RP) jest wyłączone lub niezgodność MTU/VLAN gubi pakiety HA keepalive.',
          'Niepowodzenie ping do bramy RMI na jednym z kontrolerów albo niezgodne wersje IOS-XE/licencje między Chassis 1 i Chassis 2.'
        ],
        resolution: [
          'Sprawdź `show chassis` i `show redundancy states`, aby potwierdzić stan łącza RP i osiągalność RMI.',
          'Zweryfikuj identyczny obraz IOS-XE w trybie Install oraz licencje `network-advantage` + `dna-advantage` na obu kontrolerach; zrestartuj rozsynchronizowany kontroler po naprawie RP.'
        ]
      },
      {
        symptom: 'Punkty dostępowe nie łączą się z C9800 po przełączeniu HA lub odnowieniu certyfikatu',
        causes: [
          'Wygasły lub niezsynchronizowany Wireless Management Trustpoint (SSC/LSC) albo rozjazd zegara NTP na C9800/AP poza ważność certyfikatu.',
          'Ruch CAPWAP UDP 5246/5247 blokowany na liście ACL lub brak interfejsu WMI SVI.'
        ],
        resolution: [
          'Sprawdź `show wireless management trustpoint` oraz `show logging | include CAPWAP` pod kątem błędów uzgadniania DTLS.',
          'Zsynchronizuj NTP (`show ntp status`) i potwierdź, że AP osiągają adres IP WMI na UDP 5246/5247.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Jaka jest rola interfejsu Redundancy Management Interface (RMI) w Catalyst 9800 HA SSO?',
        a: 'RMI przypisuje unikalne adresy IP zarządzania dla Chassis 1 i Chassis 2 w sieci VLAN zarządzania bezprzewodowego. W razie awarii dedykowanego portu RP oba kontrolery pingują bramę domyślną przez RMI, aby ustalić, które urządzenie zachowało łączność z siecią, co zapobiega split-brain i jednoczesnemu przejęciu adresu WMI IP.'
      },
      {
        q: 'W jaki sposób Rolling AP Upgrade minimalizuje przerwy dla klientów w porównaniu ze zwykłym restartem AP?',
        a: 'Najpierw punkty dostępowe pobierają nowy obraz w tle podczas obsługi klientów. Następnie C9800 wykorzystuje graf sąsiadów RRM do wyboru niesąsiadujących AP (np. 15% lub 25% na falę), steruje klientami za pomocą 802.11v BSS Transition Management, restartuje falę i czeka na jej powrót przed rozpoczęciem kolejnej.'
      },
      {
        q: 'Dlaczego progi CleanAir Event-Driven RRM (EDRRM) należy dostrajać ostrożnie w środowiskach o dużym zagęszczeniu?',
        a: 'Zbyt agresywna czułość EDRRM powoduje, że krótkotrwałe zakłócenia spoza Wi-Fi (np. przechodzący Bluetooth lub chwilowy impuls radarowy/mikrofalowy) wywołują częste zmiany kanałów, skutkując rozłączeniami klientów i jitterem głosu. Dostrojenie progu Air Quality i czasu utrzymywania zapobiega oscylacji kanałów.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Weryfikacja przełączania C9800 HA SSO oraz planu kanałów RRM',
      objectives: [
        'Zweryfikować stan Active/Standby-Hot SSO i osiągalność bramy RMI na parze laboratoryjnej C9800-CL HA.',
        'Zasymulować kontrolowane przełączenie SSO i zmierzyć ciągłość tuneli CAPWAP AP oraz klientów.'
      ],
      steps: [
        'Potwierdź w `show chassis`, że widoczne są role `Active` i `Standby` z aktywnym `RP` i skonfigurowanym `RMI`.',
        'Sprawdź, czy co najmniej jeden AP laboratoryjny jest podłączony (`show ap summary`), a klient testowy jest połączony.',
        'Wykonaj `redundancy force-switchover` i zmierz ciągłość tunelu CAPWAP oraz utratę pakietów ICMP klienta (oczekiwane <1–2 s przerwy sterowania).',
        'Sprawdź `show ap dot11 5ghz rrm`, aby zweryfikować przypisane kanały DCA i poziomy mocy TPC.'
      ]
    }
  });

  // ===========================================================================
  // CISCO 4: cisco-ipv6-fhs
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-ipv6-fhs', {
    title: 'IOS-XE IPv6 First-Hop Security: RA Guard, DHCPv6 Guard, ND Inspection та Source Guard',
    designBrief: 'Розгортайте апаратний IOS-XE IPv6 First-Hop Security (RA Guard, DHCPv6 Guard, ND Inspection і Source Guard на базі `ipv6 snooping` / `device-tracking`) на VLAN доступу Catalyst 9000 — навіть у мережах лише з IPv4, вразливих до mitm6 — із правильним лімітом таблиць прив’язок UADP під Privacy Extensions та довірою на аплінках маршрутизаторів.',
    overview: 'Двостекові (dual-stack) кампусні мережі вразливі до атак IPv6 рівня L2 — підроблених Router Advertisements (RA), нелегітимних серверів DHCPv6, спуфінгу Neighbor Discovery (ND) та DAD DoS — навіть якщо увімкнені IPv4 DHCP Snooping і DAI. IOS-XE IPv6 First-Hop Security (FHS) забезпечує апаратний RA Guard, DHCPv6 Guard, ND Inspection та IPv6 Source Guard на базі єдиної таблиці прив’язок Binding Table.',
    keyConcepts: [
      {
        term: 'IPv6 RA Guard (RFC 6105)',
        detail: 'Перевіряє пакети ICMPv6 Router Advertisement (Type 134) та Redirect (Type 137) на недовірених портах доступу, відкидаючи підроблені RA, що намагаються перехопити шлюз за замовчуванням або підставити зловмисний DNS/префікс.'
      },
      {
        term: 'DHCPv6 Guard (RFC 7610)',
        detail: 'Блокує несанкціоновані пакети DHCPv6 Server Advertise/Reply (UDP 546/547) з недовірених клієнтських портів, пропускаючи легітимні сервери DHCPv6 на довірених аплінках.'
      },
      {
        term: 'ND Inspection та Binding Table (SAVi)',
        detail: 'Перехоплює обміни NDP (NS/NA) і DHCPv6 для заповнення таблиці прив’язок комутатора (`MAC + IPv6 + VLAN + Port`), перевіряючи право власності на адреси в Neighbor Solicitation/Advertisement.'
      },
      {
        term: 'IPv6 Source Guard та Prefix Guard',
        detail: 'Використовує IPv6 Binding Table для фільтрації IPv6-адреси джерела на рівні даних на портах доступу, блокуючи підроблені IPv6-пакети до потрапляння в конвеєр комутації L2/L3.'
      },
      {
        term: 'Захист від обходу через Extension Headers',
        detail: 'Зловмисники фрагментують або додають ланцюжки IPv6 Extension Headers, щоб змістити заголовок ICMPv6 RA за межі поверхневого аналізу ASIC; IOS-XE RA Guard відкидає пакети з невідомими або надмірними заголовками розширення на недовірених портах.'
      }
    ],
    architectureDetails: [
      'На відміну від IPv4 (де DHCP Snooping і DAI є окремими функціями), IOS-XE IPv6 FHS використовує єдину базу даних `device-tracking` / `ipv6 snooping`. Самого `ipv6 nd raguard` достатньо для блокування підроблених RA, тоді як поєднання `ipv6 snooping` + `ipv6 nd inspection` + `ipv6 source-guard` забезпечує повний SAVi (Source Address Validation Improvement).',
      'Завжди налаштовуйте `device-role router` (або `trusted-port`) на аплінках до легітимних шлюзів IPv6 та `device-role server` на портах серверів DHCPv6. Забутий `trusted-port` на транкових аплінках мовчки відкидає легітимні RA та порушує SLAAC/DHCPv6 у всьому VLAN.',
      'На комутаторах Catalyst 9000 політики IPv6 FHS можна прив’язувати до інтерфейсу або до VLAN (`vlan configuration <id>`), що робить розгортання в масштабі кампусу послідовним на сотнях портів доступу.',
      'Передумови та попередження про операційний ризик: перед увімкненням `ipv6 source-guard` або `ipv6 nd raguard` інвентаризуйте всі транкові аплінки до маршрутизаторів і порти серверів DHCPv6, щоб призначити `trusted-port` (`device-role router` / `server`), і перевірте кількість адрес на порт; увімкнення `ipv6 source-guard` на портах із хостами, що використовують IPv6 Privacy Extensions (RFC 4941) або кілька тимчасових адрес, мовчки відкидає трафік, якщо ліміт `device-tracking` / `ipv6 snooping` на порт залишено замалим (за замовчуванням 4–10 адрес).',
      'Платформні обмеження: Catalyst 9200 (`UADP 2.0 Mini`) має менший масштаб таблиці прив’язок `device-tracking` / FHS (~2K–4K записів) та менше записів ACL TCAM для `ipv6 source-guard`, ніж Catalyst 9300/9500 (`UADP 2.0/3.0`, ~16K–32K+ прив’язок залежно від `sdm prefer`), тоді як Catalyst 8300/ASR 1000 (`QFP`) обробляють маршрутизаторний кеш NDP, захист ретранслятора DHCPv6 та `ipv6 nd raguard` на інтерфейсах bridge/BDI, а не високощільний SAVi на портах доступу.',
      'Детермінований відкат: до розгортання збережіть `show ipv6 snooping bindings` і чинні прив’язки політик FHS на VLAN/інтерфейсах. Від’єднайте політику FHS від ураженого VLAN (`no ipv6 nd raguard attach-policy ...` / `no ipv6 source-guard attach-policy ...`) або інтерфейсу доступу, щоб негайно відновити IPv6-зв’язність без впливу на IPv4.'
    ],
    cliTitles: [
      'IPv6 First-Hop Security на Catalyst 9300 (RA Guard, DHCPv6 Guard, Source Guard)',
      'Верифікація таблиці прив’язок IPv6 FHS та відкидань'
    ],
    expected: 'Simulated evidence: `show ipv6 snooping bindings` підтверджує `REACHABLE` прив’язки NDP/DHCPv6 (`FE80::20C:29FF:FE4A:1102` і `2001:DB8:20::104`) на `Gi1/0/10`, а `show ipv6 nd raguard policy FHS_RA_HOST` фіксує `Drops: 3` підроблених RA з недовірених хост-портів без впливу на `FHS_RA_TRUSTED` на `TwentyFiveGigE1/0/1`.',
    comparisonTable: {
      title: 'Механізми IOS-XE IPv6 First-Hop Security та платформні ролі',
      headers: ['Контроль FHS', 'Захищений протокол / Загроза', 'Необхідна модель довіри', 'Платформні нюанси (Cat9K UADP проти Cat8K QFP)'],
      rows: [
        ['IPv6 RA Guard (RFC 6105)', 'Підроблений шлюз і DNS через ICMPv6 Type 134/137', '`device-role host` на доступі; `trusted-port` на транках до маршрутизаторів', 'UADP перевіряє ланцюжки заголовків розширення апаратно; Cat8K QFP підтримує BDI/bridge RA guard'],
        ['DHCPv6 Guard (RFC 7610)', 'Нелегітимний сервер DHCPv6 Advertise/Reply (`UDP 546/547`)', '`device-role client` на доступі; `device-role server` на аплінках', 'Призначається на VLAN або порт у Catalyst 9000; Cat8K виконує захист ретранслятора DHCPv6 на L3'],
        ['IPv6 Snooping / ND Inspection', 'Спуфінг NDP (`NS`/`NA`) та DAD DoS (`device-tracking`)', 'Наповнює єдину таблицю прив’язок `MAC + IPv6 + VLAN + Port`', 'Збільшуйте `limit address-count` на UADP для RFC 4941 Privacy Extensions і multi-MAC портів'],
        ['IPv6 Source Guard / Prefix Guard', 'Підміна вихідної IPv6-адреси в площині даних на портах доступу', 'Потребує активного стану прив’язок `ipv6 snooping` на вході порту', 'Споживає записи вхідного ACL TCAM і слоти прив’язок на Catalyst 9200/9300 UADP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Двостекові клієнти отримують адреси IPv4, але не вивчають шлюз IPv6 за замовчуванням або префікс SLAAC',
        causes: [
          'Аплінк-порт до L3-маршрутизатора не був налаштований із `FHS_RA_TRUSTED` (`device-role router` + `trusted-port`), через що RA Guard відкидав легітимні RA.',
          'На SVI маршрутизатора відсутня маршрутизація IPv6 unicast або увімкнено `ipv6 nd ra suppress`.'
        ],
        resolution: [
          'Виконайте `show ipv6 nd raguard policy` та перевірте прив’язку політики на транковому аплінку.',
          'Прив’яжіть `FHS_RA_TRUSTED` до всіх транків у бік маршрутизаторів і переконайтеся, що клієнти отримують RA.'
        ]
      },
      {
        symptom: 'Клієнт із IPv6 Privacy Extensions втрачає зв’язність IPv6 після ротації тимчасової адреси',
        causes: [
          'Таблиця прив’язок `device-tracking` / `ipv6 snooping` досягла ліміту адрес на порт до того, як застаріла попередня тимчасова адреса.',
          'Тихий хост не ініціював оновлення NS/NA перед тим, як `ipv6 source-guard` заблокував нову адресу джерела.'
        ],
        resolution: [
          'Перегляньте `show ipv6 snooping bindings` для порту, щоб побачити кількість прив’язаних IPv6-адрес.',
          'Збільште ліміт прив’язок на порт у `ipv6 snooping policy` (`limit address-count 16`) та перевірте старіння записів.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Як зловмисник може обійти примітивні фільтри RA рівня L2 за допомогою IPv6 Extension Headers і як цьому запобігає IOS-XE RA Guard?',
        a: 'Зловмисник може вставити кілька заголовків Hop-by-Hop або Fragmentation перед корисним навантаженням ICMPv6 RA, щоб поверхневі фільтри не побачили Type 134. IOS-XE RA Guard аналізує ланцюжок заголовків розширення та відкидає пакети з нерозпізнаними або фрагментованими заголовками RA на недовірених портах.'
      },
      {
        q: 'Чим IPv6 Source Guard відрізняється від IPv4 IP Source Guard на Catalyst 9000?',
        a: 'IPv4 IPSG покладається виключно на таблицю прив’язок DHCP Snooping. Оскільки хости IPv6 часто використовують SLAAC (без DHCPv6) та Privacy Extensions (кілька тимчасових адрес), IPv6 Source Guard спирається на базу даних `ipv6 snooping` / `device-tracking`, що наповнюється обмінами NDP (NS/NA) і DHCPv6.'
      },
      {
        q: 'Чи варто вмикати IPv6 FHS у кампусі, де IPv6 ще не розгорнуто на користувацьких VLAN?',
        a: 'Так. Сучасні ОС (Windows, macOS, Linux) мають увімкнений IPv6 за замовчуванням і слухають RA навіть у мережах лише з IPv4. Без RA Guard нелегітимний пристрій може надіслати фальшивий RA, призначити себе шлюзом IPv6 і DNS-сервером та перехоплювати двостековий/DNS-трафік (атака mitm6).'
      },
      {
        q: 'Чому при розгортанні `ipv6 snooping` і `ipv6 source-guard` на портах Catalyst 9300 із гіпервізорами або ланцюжками IP-телефон+ПК потрібно явно налаштовувати ліміти відстеження та політики довіри?',
        a: 'Кожна ВМ або зв’язка IP-телефон+робоча станція генерує кілька link-local (`fe80::`), SLAAC та тимчасових адрес RFC 4941 поверх різних MAC на одному порту. Низькі стандартні ліміти `device-tracking` на порт/MAC блокують нові легітимні адреси фільтром `ipv6 source-guard`, а тихим хостам потрібне відновлення `data-glean` або підвищений `limit address-count` із перевіркою ємності таблиці UADP.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Блокування підробленого IPv6 Router Advertisement за допомогою RA Guard',
      objectives: [
        'Налаштувати `FHS_RA_HOST` на VLAN доступу та `FHS_RA_TRUSTED` на легітимному аплінку маршрутизатора.',
        'Змоделювати підроблений RA з недовіреного хост-порту та перевірити, що RA Guard відкидає його без впливу на легітимний шлюз.'
      ],
      steps: [
        'Застосуйте `FHS_RA_HOST` на VLAN 20 та `FHS_RA_TRUSTED` на транковому аплінку.',
        'Переконайтеся, що тестовий клієнт отримує легітимний префікс від маршрутизатора.',
        'Надішліть змодельований RA-пакет із другого недовіреного хост-порту в лабораторії.',
        'Підтвердьте, що клієнт ігнорує підроблений префікс, і перевірте лічильники відкидань на комутаторі.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-ipv6-fhs', {
    title: 'IOS-XE IPv6 First-Hop Security: RA Guard, DHCPv6 Guard, ND Inspection i Source Guard',
    designBrief: 'Wdrażaj sprzętowe mechanizmy IOS-XE IPv6 First-Hop Security (RA Guard, DHCPv6 Guard, ND Inspection oraz Source Guard oparte na `ipv6 snooping` / `device-tracking`) w VLAN-ach dostępowych Catalyst 9000 — nawet w sieciach wyłącznie IPv4 podatnych na mitm6 — właściwie wymiarując limity tabeli powiązań UADP pod Privacy Extensions oraz konfigurując zaufane uplinki routerów.',
    overview: 'Sieci kampusowe dual-stack są podatne na ataki IPv6 w warstwie L2 — takie jak fałszywe Router Advertisements (RA), nieautoryzowane serwery DHCPv6, podszywanie się pod Neighbor Discovery (ND) oraz DAD DoS — nawet gdy włączone są IPv4 DHCP Snooping i DAI. IOS-XE IPv6 First-Hop Security (FHS) zapewnia sprzętowe mechanizmy RA Guard, DHCPv6 Guard, ND Inspection oraz IPv6 Source Guard oparte na wspólnej tabeli Binding Table.',
    keyConcepts: [
      {
        term: 'IPv6 RA Guard (RFC 6105)',
        detail: 'Inspekcjonuje pakiety ICMPv6 Router Advertisement (Type 134) oraz Redirect (Type 137) na niezaufanych portach dostępowych, odrzucając fałszywe RA próbujące przejąć bramę domyślną lub wstrzyknąć złośliwe serwery DNS/prefiksy.'
      },
      {
        term: 'DHCPv6 Guard (RFC 7610)',
        detail: 'Blokuje nieautoryzowane pakiety DHCPv6 Server Advertise/Reply (UDP 546/547) z niezaufanych portów klienckich, przepuszczając jednocześnie legalne serwery DHCPv6 na zaufanych uplinkach.'
      },
      {
        term: 'ND Inspection i Binding Table (SAVi)',
        detail: 'Podsłuchuje wymiany NDP (NS/NA) i DHCPv6 w celu budowania tabeli powiązań przełącznika (`MAC + IPv6 + VLAN + Port`), weryfikując własność adresów w komunikatach Neighbor Solicitation/Advertisement.'
      },
      {
        term: 'IPv6 Source Guard i Prefix Guard',
        detail: 'Wykorzystuje tabelę IPv6 Binding Table do filtrowania źródłowego adresu IPv6 w płaszczyźnie danych na portach dostępowych, blokując sfałszowane pakiety IPv6 przed wejściem do potoku L2/L3.'
      },
      {
        term: 'Obrona przed omijaniem przez Extension Headers',
        detail: 'Atakujący fragmentują lub łączą nagłówki rozszerzeń IPv6, aby przesunąć nagłówek ICMPv6 RA poza płytkie parsery ASIC; IOS-XE RA Guard odrzuca pakiety z nieznanymi lub nadmiarowymi nagłówkami rozszerzeń na niezaufanych portach.'
      }
    ],
    architectureDetails: [
      'W przeciwieństwie do IPv4 (gdzie DHCP Snooping i DAI są osobnymi funkcjami), IOS-XE IPv6 FHS używa ujednoliconej bazy `device-tracking` / `ipv6 snooping`. Samo `ipv6 nd raguard` blokuje fałszywe RA, natomiast `ipv6 snooping` + `ipv6 nd inspection` + `ipv6 source-guard` zapewnia pełne SAVi (Source Address Validation Improvement).',
      'Zawsze konfiguruj `device-role router` (lub `trusted-port`) na uplinkach do legalnych bram domyślnych IPv6 oraz `device-role server` na portach serwerów DHCPv6. Pominięcie `trusted-port` na łączach trunk po cichu odrzuca legalne RA i psuje SLAAC/DHCPv6 w całym VLAN-ie.',
      'Na przełącznikach Catalyst 9000 polityki IPv6 FHS można przypinać do interfejsu lub do VLAN (`vlan configuration <id>`), co zapewnia spójne wdrożenie w całym kampusie na setkach portów dostępowych.',
      'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przypięciem `ipv6 source-guard` lub `ipv6 nd raguard` zinwentaryzuj wszystkie trunki uplinkowe do routerów i porty serwerów DHCPv6, aby nadać im `trusted-port` (`device-role router` / `server`), oraz zweryfikuj liczbę adresów na port; włączenie `ipv6 source-guard` na portach z hostami używającymi IPv6 Privacy Extensions (RFC 4941) lub wielu adresów tymczasowych po cichu odrzuca ruch, jeśli limit `device-tracking` / `ipv6 snooping` na port pozostał niski (domyślnie 4–10 adresów).',
      'Limity platformowe: Catalyst 9200 (`UADP 2.0 Mini`) oferuje mniejszą pojemność tabeli powiązań `device-tracking` / FHS (~2K–4K wpisów) i mniej wpisów ACL TCAM dla `ipv6 source-guard` niż Catalyst 9300/9500 (`UADP 2.0/3.0`, ~16K–32K+ powiązań zależnie od `sdm prefer`), natomiast Catalyst 8300/ASR 1000 (`QFP`) obsługuje pamięć podręczną NDP po stronie routera, ochronę przekaźnika DHCPv6 oraz `ipv6 nd raguard` na interfejsach bridge/BDI zamiast wysokogęstościowego SAVi na portach dostępowych.',
      'Deterministyczne wycofanie: przed wdrożeniem wyeksportuj `show ipv6 snooping bindings` oraz aktywne powiązania polityk FHS na VLAN-ach/interfejsach. Odepnij politykę FHS od dotkniętego VLAN (`no ipv6 nd raguard attach-policy ...` / `no ipv6 source-guard attach-policy ...`) lub interfejsu dostępowego, aby natychmiast przywrócić łączność IPv6 bez wpływu na IPv4.'
    ],
    cliTitles: [
      'IPv6 First-Hop Security na Catalyst 9300 (RA Guard, DHCPv6 Guard, Source Guard)',
      'Weryfikacja tabeli powiązań IPv6 FHS i odrzuceń'
    ],
    expected: 'Simulated evidence: `show ipv6 snooping bindings` potwierdza wpisy `REACHABLE` NDP/DHCPv6 (`FE80::20C:29FF:FE4A:1102` i `2001:DB8:20::104`) na `Gi1/0/10`, natomiast `show ipv6 nd raguard policy FHS_RA_HOST` rejestruje `Drops: 3` fałszywych RA z niezaufanych portów hostów bez zakłócania `FHS_RA_TRUSTED` na `TwentyFiveGigE1/0/1`.',
    comparisonTable: {
      title: 'Mechanizmy IOS-XE IPv6 First-Hop Security i role platformowe',
      headers: ['Mechanizm FHS', 'Chroniony protokół / Zagrożenie', 'Wymagany model zaufania', 'Uwarunkowania platformowe (Cat9K UADP vs Cat8K QFP)'],
      rows: [
        ['IPv6 RA Guard (RFC 6105)', 'Fałszywa brama i DNS przez ICMPv6 Type 134/137', '`device-role host` na dostępie; `trusted-port` na trunkach routerów', 'UADP sprzętowo analizuje łańcuchy nagłówków rozszerzeń; Cat8K QFP obsługuje BDI/bridge RA guard'],
        ['DHCPv6 Guard (RFC 7610)', 'Nieautoryzowany serwer DHCPv6 Advertise/Reply (`UDP 546/547`)', '`device-role client` na dostępie; `device-role server` na uplinkach', 'Przypisywany per VLAN lub port na Catalyst 9000; Cat8K obsługuje ochronę przekaźnika DHCPv6 w L3'],
        ['IPv6 Snooping / ND Inspection', 'Spoofing NDP (`NS`/`NA`) i DAD DoS (`device-tracking`)', 'Zasila wspólną tabelę powiązań `MAC + IPv6 + VLAN + Port`', 'Dostrój `limit address-count` na UADP dla RFC 4941 Privacy Extensions i portów multi-MAC'],
        ['IPv6 Source Guard / Prefix Guard', 'Sfałszowane źródłowe pakiety IPv6 w płaszczyźnie danych na porcie dostępowym', 'Wymaga wpisu powiązania `ipv6 snooping` na porcie wejściowym', 'Zużywa wpisy wejściowego ACL TCAM i sloty powiązań na Catalyst 9200/9300 UADP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Klienci dual-stack otrzymują adresy IPv4, ale nie uczą się bramy domyślnej IPv6 ani prefiksu SLAAC',
        causes: [
          'Port uplink do routera L3 nie otrzymał polityki `FHS_RA_TRUSTED` (`device-role router` + `trusted-port`), przez co RA Guard odrzucał legalne RA.',
          'Na SVI routera brakuje routingu IPv6 unicast lub włączono `ipv6 nd ra suppress`.'
        ],
        resolution: [
          'Uruchom `show ipv6 nd raguard policy` i zweryfikuj przypięcie polityki na łączu trunk uplink.',
          'Przypnij `FHS_RA_TRUSTED` do wszystkich trunków w stronę routerów i potwierdź odbiór RA przez klientów.'
        ]
      },
      {
        symptom: 'Klient z IPv6 Privacy Extensions traci łączność IPv6 po rotacji adresu tymczasowego',
        causes: [
          'Tabela powiązań `device-tracking` / `ipv6 snooping` osiągnęła limit adresów na port przed wygaśnięciem poprzedniego adresu tymczasowego.',
          'Cichy host nie wywołał odświeżenia NS/NA zanim `ipv6 source-guard` zablokował nowy adres źródłowy.'
        ],
        resolution: [
          'Sprawdź `show ipv6 snooping bindings` dla portu, aby zobaczyć liczbę powiązanych adresów IPv6.',
          'Zwiększ limit powiązań na port w `ipv6 snooping policy` (`limit address-count 16`) i zweryfikuj wygasanie starych wpisów.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'W jaki sposób atakujący może ominąć proste filtry RA warstwy L2 za pomocą IPv6 Extension Headers i jak zapobiega temu IOS-XE RA Guard?',
        a: 'Atakujący może wstawić wiele nagłówków Hop-by-Hop lub Fragmentation przed ładunkiem ICMPv6 RA, aby płytkie filtry pakietów pominęły Type 134. IOS-XE RA Guard parsuje łańcuch nagłówków rozszerzeń i odrzuca pakiety z nierozpoznanymi lub pofragmentowanymi nagłówkami RA na niezaufanych portach.'
      },
      {
        q: 'Czym różni się IPv6 Source Guard od IPv4 IP Source Guard na Catalyst 9000?',
        a: 'IPv4 IPSG opiera się wyłącznie na tabeli powiązań DHCP Snooping. Ponieważ hosty IPv6 często korzystają ze SLAAC (bez DHCPv6) oraz Privacy Extensions (wiele adresów tymczasowych), IPv6 Source Guard korzysta z bazy `ipv6 snooping` / `device-tracking` zasilanej przez wymiany NDP (NS/NA) i DHCPv6.'
      },
      {
        q: 'Czy w sieci kampusowej, w której IPv6 nie jest jeszcze wdrożone w VLAN-ach użytkowników, nadal należy włączyć IPv6 FHS?',
        a: 'Tak. Nowoczesne systemy operacyjne (Windows, macOS, Linux) mają domyślnie włączone IPv6 i nasłuchują na RA nawet w sieciach wyłącznie IPv4. Bez RA Guard złośliwe urządzenie może wysłać fałszywe RA, ogłosić się bramą IPv6 i serwerem DNS oraz przechwytywać ruch dual-stack/DNS (atak mitm6).'
      },
      {
        q: 'Dlaczego przy wdrażaniu `ipv6 snooping` i `ipv6 source-guard` na portach Catalyst 9300 podłączonych do hiperwizorów lub łańcuchów telefon IP+PC należy jawnie dostroić limity śledzenia i polityki zaufania?',
        a: 'Każda maszyna wirtualna lub zestaw telefon IP+stacja robocza generuje wiele adresów link-local (`fe80::`), SLAAC i tymczasowych RFC 4941 na wielu adresach MAC na jednym porcie. Pozostawienie niskich domyślnych limitów `device-tracking` na port/MAC blokuje nowe poprawne adresy filtrem `ipv6 source-guard`, a ciche hosty mogą wymagać odzyskiwania `data-glean` lub wyższego `limit address-count` z kontrolą pojemności tabeli UADP.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Blokowanie fałszywego IPv6 Router Advertisement za pomocą RA Guard',
      objectives: [
        'Skonfigurować `FHS_RA_HOST` w VLAN-ie dostępowym oraz `FHS_RA_TRUSTED` na legalnym uplinku routera.',
        'Zasymulować fałszywe RA z niezaufanego portu hosta i zweryfikować, że RA Guard je odrzuca bez wpływu na legalną bramę.'
      ],
      steps: [
        'Zastosuj `FHS_RA_HOST` w VLAN 20 oraz `FHS_RA_TRUSTED` na łączu trunk uplink.',
        'Zweryfikuj, czy klient testowy otrzymuje legalny prefiks z routera.',
        'Wstrzyknij symulowany pakiet RA z drugiego niezaufanego portu hosta w laboratorium.',
        'Potwierdź, że klient ignoruje fałszywy prefiks i sprawdź liczniki odrzuceń na przełączniku.'
      ]
    }
  });

  // ===========================================================================
  // CISCO 5: cisco-aci-multipod-l3out
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-aci-multipod-l3out', {
    title: 'Cisco ACI Multi-Pod, L3Out BGP/OSPF, Endpoint Learning та запобігання петлям',
    designBrief: 'Передумова: перевірте досяжність OSPF area 0 у IPN, симетрію RP для PIM BiDir та MTU >=9150 байт до підключення Spine Pod 2; відокремлюйте класифікацію безпеки L3Out (l3extInstP) від експорту маршрутів BGP/OSPF. Ризик та відкат: поверніть помилкові прапорці Export Route Control або MCP Port-Disable в APIC перед зміною лінків IPN.',
    expected: 'Simulated evidence (Device tested: 0): Суміжність OSPF/PIM BiDir у IPN стабільна між подами, COOP/EVPN синхронізує кінцеві точки без отруєння локальних таблиць зовнішніми IP, а політики L3Out пропускають лише авторизовані префікси.',
    overview: 'Cisco ACI Multi-Pod розтягує єдиний кластер APIC і домен політик на кілька залів ЦОД або метро-майданчиків, з’єднаних через Inter-Pod Network (IPN). Головні інженери повинні володіти вимогами IPN (OSPF, PIM BiDir, MTU >= 9150), обміном маршрутами MP-BGP EVPN між подами, правилами транзиту L3Out BGP/OSPF, механікою COOP/Endpoint Learning та апаратним захистом від петель в ACI.',
    keyConcepts: [
      {
        term: 'ACI Multi-Pod та Inter-Pod Network (IPN)',
        detail: 'Кілька Spine-Leaf подів під керуванням єдиного кластера APIC (RTT <50 мс). IPN — це зовнішня мережа L3 із OSPF, мультикастом PIM Bidirectional (BiDir) для BUM-трафіку та DHCP-ретранслятором для виявлення Spine/Leaf TEP.'
      },
      {
        term: 'MP-BGP EVPN та база даних COOP',
        detail: 'Усередині пода комутатори Leaf реєструють кінцеві точки на Spine через COOP (Council of Oracle Protocols). Між подами Spine обмінюються досяжністю через маршрути MP-BGP EVPN Type-2/Type-5 поверх IPN.'
      },
      {
        term: 'L3Out (BGP/OSPF) та транзитна маршрутизація',
        detail: 'З’єднує VRF ACI із зовнішніми маршрутизаторами через Routed Interfaces, Sub-interfaces або SVI. Підмережі External EPG (`l3extInstP`) керують як контрактами безпеки (класифікація `0.0.0.0/0`), так і експортом/імпортом маршрутів.'
      },
      {
        term: 'Endpoint Learning та старіння IP у площині даних',
        detail: 'ACI вивчає локальні кінцеві точки з трафіку площини даних та ARP/GARP. Неправильно налаштований транзит L3Out або асиметричний GARP може викликати флепінг IP/MAC, якщо не увімкнено "Limit IP Learning to Subnet" і "Enforce Subnet Check".'
      },
      {
        term: 'Запобігання петлям ACI (MCP, Rogue EP та транзитні правила)',
        detail: 'ACI пригнічує традиційний STP, розсилаючи BPDU в межах EPG/VLAN; MisCabling Protocol (MCP) виявляє зовнішні петлі L2, а BGP/OSPF Route Control не дає ACI стати випадковим L3-транзитом між двома L3Out.'
      }
    ],
    architectureDetails: [
      'Жорсткі вимоги до IPN: OSPF area 0 (для досяжності TEP між Spine), PIM BiDir (для міжподових пулів мультикасту BUM GIPo без створення дерев для кожного джерела) та мінімальний MTU 9150 байт (для перенесення 9000-байтних кадрів орендарів + 50 байт інкапсуляції VXLAN/iVXLAN + накладних витрат).',
      'У Multi-Pod вузли APIC слід розподіляти між подами (наприклад, APIC-1/2 у Pod 1, APIC-3 у Pod 2), щоб пережити втрату всього пода, хоча для кворуму потрібні 2 з 3 живих APIC.',
      'Золоте правило L3Out: ніколи не плутайте класифікацію безпеки (`0.0.0.0/0` у `l3extInstP` з "External Subnets for the External EPG") із керуванням маршрутами ("Export Route Control Subnet" / "Import Route Control Subnet"). Увімкнення "Export" для `0.0.0.0/0` може випадково анонсувати маршрут за замовчуванням або створити транзитну петлю.',
      'Увімкніть "Enforce Subnet Check" (`ipAging` + `limitIpLearnToSubnet`) на рівні Fabric/VRF, щоб комутатори Leaf не вивчали віддалені зовнішні IP-адреси (з L3Out або NAT) як локальні кінцеві точки Bridge Domain — це запобігає тихому blackholing між подами.',
      'Передумова та попередження про ризик: увімкнення MisCabling Protocol (MCP) у режимі "Port Disable" без попередньої перевірки гігієни STP/VLAN зовнішніх комутаторів може перевести робочі порти Leaf у стан err-disable при першому виявленні петлі. Завжди перевіряйте MCP спочатку в режимі лише логування.',
      'Детермінований відкат: при помилковій зміні route-map або prefix-list на L3Out поверніть відповідний префікс або прапорець Export Route Control в External EPG у APIC та перевірте збіжність RIB через `show bgp ipv4 unicast vrf <vrf>` на Border Leaf.'
    ],
    cliTitles: [
      'Конфігурація маршрутизатора IPN для ACI Multi-Pod (OSPF + PIM BiDir + MTU)',
      'Верифікація L3Out, COOP та кінцевих точок на ACI Border Leaf (NX-OS / APIC CLI)'
    ],
    troubleshooting: [
      {
        symptom: 'Міжподовий unicast VXLAN Схід-Захід працює, але ARP/BUM-трафік не проходить між Pod 1 і Pod 2',
        causes: [
          'Неправильно налаштовано PIM BiDir на IPN (відсутнє ключове слово `bidir` на RP, відсутній `ip pim sparse-mode` на підінтерфейсах до Spine або розбіжність RP).',
          'MTU на IPN становить 1500 замість >= 9150, що призводить до відкидання великих інкапсульованих кадрів iVXLAN BUM або даних.'
        ],
        resolution: [
          'Перевірте `show ip pim rp` та `show ip mroute` на маршрутизаторах IPN для мультикаст-групи ACI GIPo (`225.x.x.x`).',
          'Виконайте `ping <remote-spine-tep> df-bit packet-size 9000` з IPN/Spine для підтвердження наскрізного jumbo MTU.'
        ]
      },
      {
        symptom: 'Трафік до зовнішнього адресата L3Out періодично зникає або стрибає між локальним Leaf і Border Leaf',
        causes: [
          'Віддалений зовнішній IP був вивчений як локальний Endpoint усередині Bridge Domain через вимкнений "Enforce Subnet Check" / "Limit IP Learning to Subnet".',
          'Спрацював Rogue Endpoint Detection через асиметричну маршрутизацію або дублікат IP/MAC між подами.'
        ],
        resolution: [
          'Виконайте `show endpoint ip <target-ip> vrf <tenant>:<vrf>` на Leaf; якщо зовнішній IP відображається як `local` на не-L3Out порту, очистьте застарілий EP та увімкніть `Limit IP Learning to Subnet` у BD і `Enforce Subnet Check` у VRF.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому ACI Multi-Pod вимагає PIM Bidirectional (BiDir) на IPN замість стандартного PIM-SM?',
        a: 'У мультиподовій фабриці кожен Leaf і Spine може виступати джерелом мультикасту VXLAN для BUM-трафіку. Стандартний PIM-SM будує дерева `(S,G)` для кожного джерела VTEP, що погано масштабується. PIM BiDir будує спільні дерева `(*,G)` із коренем на RP, радикально зменшуючи стан мультикасту на IPN.'
      },
      {
        q: 'Як запобігти перетворенню фабрики ACI із двома L3Out на випадкову транзитну мережу між двома зовнішніми мережами?',
        a: 'За замовчуванням ACI не редистрибує маршрути, вивчені на одному L3Out, в інший L3Out, доки ви явно не увімкнете "Export Route Control Subnet" в External EPG (`l3extInstP`) та не прив’яжете експортний route-map. Тримайте Export Route Control обмеженим виключно внутрішніми підмережами Bridge Domain.'
      },
      {
        q: 'Як ACI обробляє BPDU Spanning Tree від зовнішніх комутаторів і як запобігає петлям L2?',
        a: 'ACI не бере участі у STP; вона розсилає вхідні BPDU по EPG/VLAN (або BD) як мультикаст. Для виявлення зовнішніх петель L2 (наприклад, два порти Leaf підключені до некерованого комутатора) ACI використовує MisCabling Protocol (MCP), який надсилає періодичні теговані кадри фабрики та переводить порт у err-disable, якщо отримує власний кадр MCP назад.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Трасування Multi-Pod VXLAN EVPN та експорту маршрутів L3Out',
      objectives: [
        'Перевірити суміжність OSPF на IPN, стан PIM BiDir RP та MTU 9150 байт між двома подами.',
        'Підтвердити піринг L3Out BGP та переконатися, що анонсуються лише заплановані підмережі Bridge Domain.'
      ],
      steps: [
        'На симуляторі/маршрутизаторі IPN перевірте `show ip ospf neighbor` та `show ip pim rp` для діапазону GIPo.',
        'На ACI Border Leaf виконайте `show bgp ipv4 unicast summary vrf <tenant>:<vrf>` і перевірте анонсовані префікси.',
        'Перевірте `show endpoint vrf <tenant>:<vrf>`, щоб розрізнити локальне вивчення EP і зовнішні маршрути L3Out.',
        'Підтвердьте готовність до відкату, задокументувавши prefix-list Export Route Control для L3Out External EPG.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-aci-multipod-l3out', {
    title: 'Cisco ACI Multi-Pod, L3Out BGP/OSPF, Endpoint Learning i zapobieganie pętlom',
    designBrief: 'Warunek wstępny: zweryfikuj osiągalność OSPF area 0 w sieci IPN, symetrię RP dla PIM BiDir oraz MTU >=9150 bajtów przed podłączeniem Spine Pod 2; oddziel klasyfikację bezpieczeństwa L3Out (l3extInstP) od kontroli eksportu tras BGP/OSPF. Ryzyko i wycofanie: wycofaj błędne flagi Export Route Control lub MCP Port-Disable w APIC przed zmianą łączy IPN.',
    expected: 'Simulated evidence (Device tested: 0): Sąsiedztwo OSPF/PIM BiDir w IPN jest stabilne między podami, COOP/EVPN synchronizuje punkty końcowe bez zatruwania lokalnych tablic zewnętrznymi adresami IP, a polityki L3Out przepuszczają wyłącznie uprawnione prefiksy.',
    overview: 'Cisco ACI Multi-Pod rozciąga pojedynczy klaster APIC i domenę polityk na wiele hal serwerowni lub lokalizacji metro połączonych siecią Inter-Pod Network (IPN). Główni inżynierowie muszą opanować wymagania IPN (OSPF, PIM BiDir, MTU >= 9150), wymianę tras MP-BGP EVPN między podami, reguły tranzytu L3Out BGP/OSPF, mechanikę COOP/Endpoint Learning oraz sprzętowe zabezpieczenia przed pętlami w ACI.',
    keyConcepts: [
      {
        term: 'ACI Multi-Pod i Inter-Pod Network (IPN)',
        detail: 'Wiele podów Spine-Leaf zarządzanych przez jeden klaster APIC (RTT <50 ms). IPN to zewnętrzna sieć L3 z OSPF, multicastem PIM Bidirectional (BiDir) dla ruchu BUM oraz przekaźnikiem DHCP do wykrywania TEP Spine/Leaf.'
      },
      {
        term: 'MP-BGP EVPN i baza danych COOP',
        detail: 'Wewnątrz podu przełączniki Leaf rejestrują punkty końcowe na Spine przez COOP (Council of Oracle Protocols). Między podami przełączniki Spine wymieniają osiągalność przez trasy MP-BGP EVPN Type-2/Type-5 nad IPN.'
      },
      {
        term: 'L3Out (BGP/OSPF) i routing tranzytowy',
        detail: 'Łączy VRF ACI z zewnętrznymi routerami przez interfejsy routowane, podinterfejsy lub SVI. Podsieci External EPG (`l3extInstP`) sterują zarówno kontraktami bezpieczeństwa (klasyfikacja `0.0.0.0/0`), jak i eksportem/importem tras.'
      },
      {
        term: 'Endpoint Learning i starzenie IP w płaszczyźnie danych',
        detail: 'ACI uczy się lokalnych punktów końcowych z ruchu danych oraz ARP/GARP. Błędnie skonfigurowany tranzyt L3Out lub asymetryczny GARP może powodować niestabilność IP/MAC, jeśli nie włączono "Limit IP Learning to Subnet" i "Enforce Subnet Check".'
      },
      {
        term: 'Zapobieganie pętlom ACI (MCP, Rogue EP i reguły tranzytu)',
        detail: 'ACI tłumi klasyczny STP, rozsyłając BPDU w ramach EPG/VLAN; MisCabling Protocol (MCP) wykrywa zewnętrzne pętle L2, a BGP/OSPF Route Control chroni ACI przed staniem się niezamierzonym tranzytem L3 między dwoma L3Out.'
      }
    ],
    architectureDetails: [
      'Twarde wymagania IPN: OSPF area 0 (dla osiągalności TEP między Spine), PIM BiDir (dla międzypodowych pul multicast BUM GIPo bez budowania drzew na źródło) oraz minimalne MTU 9150 bajtów (dla przenoszenia ramek 9000-bajtowych + 50 bajtów enkapsulacji VXLAN/iVXLAN + narzutu).',
      'W Multi-Pod węzły APIC powinny być rozłożone między podami (np. APIC-1/2 w Pod 1, APIC-3 w Pod 2), aby przetrwać utratę całego podu, choć do kworum wymagane są 2 z 3 działających APIC.',
      'Złota zasada L3Out: nigdy nie myl klasyfikacji bezpieczeństwa (`0.0.0.0/0` w `l3extInstP` z "External Subnets for the External EPG") z kontrolą tras ("Export Route Control Subnet" / "Import Route Control Subnet"). Włączenie "Export" dla `0.0.0.0/0` może przypadkowo rozgłosić trasę domyślną lub wywołać pętlę tranzytową.',
      'Włącz "Enforce Subnet Check" (`ipAging` + `limitIpLearnToSubnet`) na poziomie Fabric/VRF, aby przełączniki Leaf nie uczyły się zdalnych zewnętrznych adresów IP (z L3Out lub NAT) jako lokalnych punktów końcowych Bridge Domain — zapobiega to cichemu blackholingowi między podami.',
      'Warunek wstępny i ostrzeżenie o ryzyku: włączenie MisCabling Protocol (MCP) w trybie "Port Disable" bez uprzedniej weryfikacji higieny STP/VLAN zewnętrznych przełączników może wyłączyć produkcyjne porty Leaf (err-disable) przy pierwszym wykryciu pętli. Zawsze testuj MCP najpierw w trybie samego logowania.',
      'Deterministyczne wycofanie: przy błędnej zmianie route-map lub prefix-list na L3Out przywróć zakres podsieci External EPG lub flagę Export Route Control w APIC i sprawdź zbieżność RIB poleceniem `show bgp ipv4 unicast vrf <vrf>` na Border Leaf.'
    ],
    cliTitles: [
      'Konfiguracja routera IPN dla ACI Multi-Pod (OSPF + PIM BiDir + MTU)',
      'Weryfikacja L3Out, COOP i punktów końcowych na ACI Border Leaf (NX-OS / APIC CLI)'
    ],
    troubleshooting: [
      {
        symptom: 'Międzypodowy ruch unicast VXLAN Wschód-Zachód działa, ale ruch ARP/BUM zawodzi między Pod 1 i Pod 2',
        causes: [
          'Błędnie skonfigurowany PIM BiDir na IPN (brak słowa kluczowego `bidir` przy RP, brak `ip pim sparse-mode` na podinterfejsach do Spine lub niezgodność RP).',
          'MTU w sieci IPN wynosi 1500 zamiast >= 9150, przez co duże ramki iVXLAN BUM lub danych są odrzucane.'
        ],
        resolution: [
          'Sprawdź `show ip pim rp` oraz `show ip mroute` na routerach IPN dla grupy multicast ACI GIPo (`225.x.x.x`).',
          'Uruchom `ping <remote-spine-tep> df-bit packet-size 9000` z IPN/Spine, aby potwierdzić pełne jumbo MTU end-to-end.'
        ]
      },
      {
        symptom: 'Ruch do zewnętrznego celu L3Out okresowo zanika lub przełącza się między lokalnym Leaf a Border Leaf',
        causes: [
          'Zdalny zewnętrzny IP został nauczony jako lokalny Endpoint w Bridge Domain z powodu wyłączonego "Enforce Subnet Check" / "Limit IP Learning to Subnet".',
          'Wyzwalacz Rogue Endpoint Detection spowodowany routingiem asymetrycznym lub duplikatem IP/MAC między podami.'
        ],
        resolution: [
          'Wykonaj `show endpoint ip <target-ip> vrf <tenant>:<vrf>` na Leaf; jeśli zewnętrzny IP widnieje jako `local` na porcie innym niż L3Out, wyczyść nieaktualny EP i włącz `Limit IP Learning to Subnet` na BD oraz `Enforce Subnet Check` na VRF.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego ACI Multi-Pod wymaga PIM Bidirectional (BiDir) w sieci IPN zamiast standardowego PIM-SM?',
        a: 'W fabryce wielopodowej każdy Leaf i Spine może pełnić rolę źródła multicastu VXLAN dla ruchu BUM. Standardowy PIM-SM buduje drzewa `(S,G)` dla każdego źródła VTEP, co słabo się skaluje. PIM BiDir buduje współdzielone drzewa `(*,G)` zakorzenione w RP, drastycznie redukując stan multicastu w sieci IPN.'
      },
      {
        q: 'Jak zapobiec przekształceniu fabryki ACI z dwoma L3Out w przypadkową sieć tranzytową między dwiema sieciami zewnętrznymi?',
        a: 'Domyślnie ACI nie redystrybuuje tras poznanych na jednym L3Out do drugiego L3Out, dopóki jawnie nie włączysz "Export Route Control Subnet" na External EPG (`l3extInstP`) i nie przypniesz eksportowego route-map. Ogranicz Export Route Control wyłącznie do wewnętrznych podsieci Bridge Domain.'
      },
      {
        q: 'Jak ACI obsługuje ramki BPDU Spanning Tree z zewnętrznych przełączników i jak zapobiega pętlom L2?',
        a: 'ACI nie uczestniczy w STP; rozsyła przychodzące BPDU w obrębie EPG/VLAN (lub BD) jak multicast. Do wykrywania zewnętrznych pętli L2 (np. dwa porty Leaf podłączone do niezarządzanego przełącznika) ACI używa MisCabling Protocol (MCP), który okresowo wstrzykuje tagowane ramki fabryki i wyłącza port (err-disable), jeśli otrzyma własną ramkę MCP z powrotem.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Śledzenie Multi-Pod VXLAN EVPN i eksportu tras L3Out',
      objectives: [
        'Zweryfikować sąsiedztwo OSPF w IPN, stan PIM BiDir RP oraz MTU 9150 bajtów między dwoma podami.',
        'Potwierdzić sesję BGP L3Out i upewnić się, że rozgłaszane są wyłącznie zamierzone podsieci Bridge Domain.'
      ],
      steps: [
        'Na symulatorze/routerze IPN zweryfikuj `show ip ospf neighbor` oraz `show ip pim rp` dla zakresu GIPo.',
        'Na ACI Border Leaf uruchom `show bgp ipv4 unicast summary vrf <tenant>:<vrf>` i sprawdź rozgłaszane prefiksy.',
        'Sprawdź `show endpoint vrf <tenant>:<vrf>`, aby odróżnić lokalną naukę EP od zewnętrznych tras L3Out.',
        'Potwierdź gotowość do wycofania zmian, dokumentując listę prefiksów Export Route Control dla L3Out External EPG.'
      ]
    }
  });

  // ===========================================================================
  // CISCO 6: cisco-sdwan-appqoe-zbfw
  // ===========================================================================
  reg('uk', 'cisco', 'cisco-sdwan-appqoe-zbfw', {
    title: 'Catalyst SD-WAN AppQoE, Cloud OnRamp та Zone-Based Firewall',
    overview: 'Окрім базових OMP та Application-Aware Routing (AAR), Catalyst SD-WAN (Manager 20.15 / IOS-XE SD-WAN 17.15) надає Application Quality of Experience (AppQoE) — поєднуючи TCP Optimization, Forward Error Correction (FEC) і Packet Duplication — разом із Cloud OnRamp для SaaS/IaaS та вбудованою сегментацією Zone-Based Firewall (ZBFW) між Service VPN.',
    keyConcepts: [
      {
        term: 'AppQoE: TCP Optimization, FEC та Packet Duplication',
        detail: 'TCP Optimization термінує й проксує TCP локально на філіальних/центральних WAN Edge (з контролем перевантаження BBR/cubic) для маскування великої затримки WAN; Adaptive FEC відновлює втрачені пакети без повторної передачі; Packet Duplication дублює критичні потоки (голос) через два TLOC.'
      },
      {
        term: 'Cloud OnRamp для SaaS та IaaS',
        detail: 'Безперервно зондує SaaS-сервіси (M365, Salesforce, Webex) через DIA та регіональні шлюзи, обчислюючи оцінку SaaS Quality of Experience (vQoE) для спрямування трафіку через вихід із найменшими втратами й затримкою.'
      },
      {
        term: 'Вбудований Zone-Based Firewall (ZBFW)',
        detail: 'Стейтфул L4/L7 Deep Packet Inspection (DPI) NBAR2 політика між Security Zones (що об’єднують Service VPN або інтерфейси DIA) на WAN Edge без зовнішніх апаратних міжмережевих екранів.'
      },
      {
        term: 'Service-Side NAT та резервування DIA',
        detail: 'Direct Internet Access (DIA) виконує NAT для SaaS-трафіку локально через WAN-транспорт (`VPN 0`), зберігаючи резервний перехід в оверлей SD-WAN при деградації локального провайдера.'
      },
      {
        term: 'Апаратні обмеження пам’яті/CPU в SD-WAN',
        detail: 'AppQoE TCP Optimization та ZBFW + IPS/URL-Filtering споживають значну кількість DRAM і CPU QFP на Catalyst 8200/8300; увімкнення на недостатньо потужних платформах викликає дефіцит пам’яті або падіння пропускної здатності.'
      }
    ],
    architectureDetails: [
      'AppQoE TCP Optimization вимагає контейнера або сервісного рушія DRE/AppQoE (і достатньої DRAM, наприклад >= 8–16 GB на C8300/C8200) та оптимізує лише потоки, що відповідають AppQoE Localized/Centralized Data Policy (дія `tcp-optimization`).',
      'Adaptive FEC (`fec adaptive`) активується автоматично, коли втрати BFD/площини даних перевищують поріг (наприклад, 1–2%), додаючи пакети парності (співвідношення 4:1). Packet Duplication (`packet-duplication`) подвоює споживання смуги для потоку, тому обмежуйте його критичним трафіком із низьким бітрейтом (наприклад, DSCP EF голос або SCADA).',
      'Cloud OnRamp для SaaS спирається на HTTP/HTTPS-зонди, що надсилаються з інтерфейсу `VPN 0` DIA на WAN Edge або Cloud Gateway. Якщо локальний фаєрвол/провайдер блокує зонди, оцінка vQoE падає до 0 і трафік повертається через хаб.',
      'У Catalyst SD-WAN ZBFW трафік усередині однієї зони (intrazone) дозволений за замовчуванням, якщо явно не заборонений, тоді як трафік між різними зонами (interzone, наприклад `VPN 10` -> `VPN 20` або `VPN 10` -> `VPN 0 DIA`) заборонений за замовчуванням (`default-action drop`).',
      'Передумова та попередження про ризик: прив’язка політики ZBFW до робочого WAN Edge без попереднього дозволу потоків керування/OMP/BFD або явного керування/DNS у політиці Zone-Pair може миттєво заблокувати між-VPN маршрутизацію або інтернет DIA після застосування шаблону.',
      'Детермінований відкат: Catalyst SD-WAN Manager автоматично відкочує застосування шаблону/політики, якщо WAN Edge втрачає зв’язок площини керування з Controller/Manager на час таймера відкату (за замовчуванням 5–10 хвилин). При часткових проблемах від’єднайте політику ZBFW/AppQoE у Device Template та повторіть push.'
    ],
    cliTitles: [
      'Zone-Pair ZBFW та Data Policy AppQoE у Catalyst SD-WAN (IOS-XE SD-WAN)',
      'Команди верифікації AppQoE, ZBFW, Cloud OnRamp та BFD'
    ],
    troubleshooting: [
      {
        symptom: 'Cloud OnRamp для SaaS спрямовує весь трафік Microsoft 365 через хаб замість локального DIA',
        causes: [
          'Зонд Cloud OnRamp із філіального інтерфейсу `VPN 0` DIA заблокований або завершується за таймаутом, даючи нижчу оцінку vQoE, ніж шлях через хаб.',
          'Відсутній DIA NAT (`nat` на інтерфейсі `VPN 0`) або маршрут за замовчуванням у `VPN 10` (`ip route 0.0.0.0 0.0.0.0 vpn 0`).'
        ],
        resolution: [
          'Виконайте `show sdwan cloudexpress applications` на філіальному WAN Edge для порівняння оцінок vQoE, затримки та втрат локального DIA та Gateway.',
          'Перевірте трансляцію `VPN 0` NAT (`show ip nat translations`) і переконайтеся, що зонд досягає URL SaaS.'
        ]
      },
      {
        symptom: 'Трафік між VPN або DIA припиняється одразу після увімкнення ZBFW на Catalyst 8200/8300',
        causes: [
          'Міжзонний `class-default` відкидає трафік через пропущений застосунок/протокол NBAR2 або відсутній зворотний zone-pair.',
          'Досягнуто ліміт пам’яті/сесій QFP при увімкненому логуванні чи глибокій інспекції для всього трафіку.'
        ],
        resolution: [
          'Перевірте `show policy-map type inspect zone-pair sessions` та `show logging | include FMAN_FP` щодо спрацювань drop у zone-pair.',
          'Додайте відсутній клас застосунків/портів до політики inspect або від’єднайте політику ZBFW у Catalyst SD-WAN Manager.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Як AppQoE TCP Optimization підвищує пропускну здатність на високозатримковому каналі WAN із незначними втратами?',
        a: 'Стандартний наскрізний TCP різко зменшує вікно перевантаження при втраті пакета і потребує багато RTT для відновлення. AppQoE проксує TCP на філіальному та центральному WAN Edge, використовуючи оптимізоване керування перевантаженням (наприклад, BBR) на ділянці WAN, щоб втрати або високий RTT не гальмували відправника в локальній мережі.'
      },
      {
        q: 'Коли варто обрати Packet Duplication замість Adaptive FEC у Catalyst SD-WAN?',
        a: 'Adaptive FEC додає ~20–25% накладних витрат смуги та вносить незначну затримку буферизації/декодування для відновлення втрачених пакетів, що ідеально підходить для потокових/відеопотоків. Packet Duplication одночасно надсилає ідентичні копії через два незалежні TLOC для миттєвого захисту без повторних передач — найкраще для критичних потоків із малим бітрейтом, як-от VoIP або телеметрія.'
      },
      {
        q: 'Як Catalyst SD-WAN захищає від помилкового застосування ZBFW або Data Policy, що ізолює WAN Edge?',
        a: 'Кожен пристрій Catalyst SD-WAN запускає таймер відкату площини керування під час фіксації конфігурації. Якщо WAN Edge не може повторно встановити DTLS/TLS-з’єднання з Catalyst SD-WAN Controller/Manager протягом таймера після застосування нової конфігурації, IOS-XE автоматично повертається до останньої робочої конфігурації.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Перевірка інспекції ZBFW Zone-Pair та спрацювань політики AppQoE',
      objectives: [
        'Налаштувати політику Zone-Based Firewall, що дозволяє HTTPS із `VPN 10` у `VPN 0` DIA та блокує ICMP.',
        'Перевірити лічильники політики даних AppQoE та змодельований статус FEC/TCP-Optimization.'
      ],
      steps: [
        'Визначте `Z_CORP_VPN10` та `Z_DIA_VPN0` у Catalyst SD-WAN Manager (або лабораторному CLI) із дією inspect `CM_SAAS_WEB`.',
        'Із тестового хоста у `VPN 10` надішліть HTTPS та ICMP до зовнішнього тестового сервера; підтвердьте успіх HTTPS і зростання лічильників відкидання `class-default` для ICMP.',
        'Перегляньте `show policy-map type inspect zone-pair sessions` та `show sdwan policy data-policy-filter`.',
        'Протестуйте відкат, від’єднавши політику ZBFW та підтвердивши відновлення ICMP.'
      ]
    }
  });

  reg('pl', 'cisco', 'cisco-sdwan-appqoe-zbfw', {
    title: 'Catalyst SD-WAN AppQoE, Cloud OnRamp i Zone-Based Firewall',
    overview: 'Poza podstawowym OMP i Application-Aware Routing (AAR), Catalyst SD-WAN (Manager 20.15 / IOS-XE SD-WAN 17.15) oferuje Application Quality of Experience (AppQoE) — łączące TCP Optimization, Forward Error Correction (FEC) i Packet Duplication — wraz z Cloud OnRamp dla SaaS/IaaS oraz wbudowaną segmentacją Zone-Based Firewall (ZBFW) między Service VPN.',
    keyConcepts: [
      {
        term: 'AppQoE: TCP Optimization, FEC i Packet Duplication',
        detail: 'TCP Optimization terminuje i pośredniczy w ruchu TCP lokalnie na brzegowych WAN Edge w oddziałach/hubach (z kontrolą przeciążenia BBR/cubic), maskując wysokie opóźnienia WAN; Adaptive FEC odzyskuje utracone pakiety bez retransmisji; Packet Duplication dubluje krytyczne przepływy (głos) przez dwa TLOC.'
      },
      {
        term: 'Cloud OnRamp dla SaaS i IaaS',
        detail: 'Ciągle sonduje punkty końcowe SaaS (M365, Salesforce, Webex) przez DIA i bramy regionalne, wyliczając ocenę SaaS Quality of Experience (vQoE), aby kierować ruch wyjściem o najmniejszych stratach i opóźnieniu.'
      },
      {
        term: 'Wbudowany Zone-Based Firewall (ZBFW)',
        detail: 'Stanowa polityka L4/L7 Deep Packet Inspection (DPI) NBAR2 egzekwowana między strefami Security Zones (grupującymi Service VPN lub interfejsy DIA) na WAN Edge bez zewnętrznych zapór sprzętowych.'
      },
      {
        term: 'Service-Side NAT i powrót z DIA',
        detail: 'Direct Internet Access (DIA) wykonuje NAT dla ruchu SaaS lokalnie na transporcie WAN (`VPN 0`), zachowując przełączenie zapasowe do nakładki SD-WAN w razie degradacji lokalnego ISP.'
      },
      {
        term: 'Limity sprzętowe pamięci i CPU w SD-WAN',
        detail: 'AppQoE TCP Optimization oraz ZBFW + IPS/URL-Filtering zużywają dużo pamięci DRAM i CPU QFP na Catalyst 8200/8300; włączenie ich na zbyt słabych platformach powoduje presję pamięciową lub spadek przepustowości.'
      }
    ],
    architectureDetails: [
      'AppQoE TCP Optimization wymaga kontenera lub silnika usługowego DRE/AppQoE (oraz odpowiedniej ilości DRAM, np. >= 8–16 GB na C8300/C8200) i optymalizuje wyłącznie przepływy dopasowane przez AppQoE Localized/Centralized Data Policy (akcja `tcp-optimization`).',
      'Adaptive FEC (`fec adaptive`) włącza się automatycznie, gdy straty BFD/płaszczyzny danych przekroczą próg (np. 1–2%), dodając pakiety parzystości (proporcja 4:1). Packet Duplication (`packet-duplication`) podwaja zużycie pasma dla dopasowanego przepływu, więc ogranicz je wyłącznie do krytycznego ruchu o niskiej przepływności (np. głos DSCP EF lub SCADA).',
      'Cloud OnRamp dla SaaS opiera się na sondach HTTP/HTTPS wysyłanych z interfejsu `VPN 0` DIA na WAN Edge lub z Cloud Gateway. Jeśli lokalna zapora/ISP blokuje ruch sond, ocena vQoE spada do 0 i ruch wraca przez hub.',
      'W Catalyst SD-WAN ZBFW ruch wewnątrz tej samej strefy (intrazone) jest domyślnie dozwolony, o ile nie zostanie jawnie zabroniony, natomiast ruch między różnymi strefami (interzone, np. `VPN 10` -> `VPN 20` lub `VPN 10` -> `VPN 0 DIA`) jest domyślnie blokowany (`default-action drop`).',
      'Warunek wstępny i ostrzeżenie o ryzyku: przypięcie polityki ZBFW do produkcyjnego WAN Edge bez uprzedniego zezwolenia na ruch sterujący/OMP/BFD lub jawne przepływy zarządzania/DNS w polityce Zone-Pair może natychmiast odciąć routing między VPN lub dostęp DIA po wypchnięciu szablonu.',
      'Deterministyczne wycofanie: Catalyst SD-WAN Manager automatycznie wycofuje wypchnięcie szablonu/polityki, jeśli WAN Edge utraci łączność sterującą z Controller/Manager na czas trwania timera rollback (domyślnie 5–10 minut). Przy częściowych problemach odepnij politykę ZBFW/AppQoE w Device Template i wypchnij ponownie.'
    ],
    cliTitles: [
      'Zone-Pair ZBFW i Data Policy AppQoE w Catalyst SD-WAN (IOS-XE SD-WAN)',
      'Polecenia weryfikacji AppQoE, ZBFW, Cloud OnRamp oraz BFD'
    ],
    troubleshooting: [
      {
        symptom: 'Cloud OnRamp dla SaaS kieruje cały ruch Microsoft 365 przez hub zamiast lokalnego DIA',
        causes: [
          'Sonda Cloud OnRamp z oddziałowego interfejsu `VPN 0` DIA jest blokowana lub przekracza limit czasu, dając niższą ocenę vQoE niż ścieżka przez hub.',
          'Brakuje DIA NAT (`nat` na interfejsie `VPN 0`) lub trasy domyślnej w `VPN 10` (`ip route 0.0.0.0 0.0.0.0 vpn 0`).'
        ],
        resolution: [
          'Uruchom `show sdwan cloudexpress applications` na oddziałowym WAN Edge, aby porównać oceny vQoE, opóźnienie i straty dla lokalnego DIA i bramy.',
          'Sprawdź translacje `VPN 0` NAT (`show ip nat translations`) i upewnij się, że sonda osiąga adres URL SaaS.'
        ]
      },
      {
        symptom: 'Ruch między VPN lub DIA zostaje przerwany natychmiast po włączeniu ZBFW na Catalyst 8200/8300',
        causes: [
          'Międzystrefowy `class-default` odrzuca ruch z powodu pominiętej aplikacji/protokołu NBAR2 lub braku zwrotnego zone-pair.',
          'Osiągnięto limit pamięci/sesji QFP przy włączonym logowaniu lub głębokiej inspekcji dla całego ruchu.'
        ],
        resolution: [
          'Sprawdź `show policy-map type inspect zone-pair sessions` oraz `show logging | include FMAN_FP` pod kątem odrzuceń w zone-pair.',
          'Dodaj brakującą klasę aplikacji/portów do polityki inspect lub wycofaj przypięcie ZBFW w Catalyst SD-WAN Manager.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'W jaki sposób AppQoE TCP Optimization poprawia przepustowość na łączu WAN o wysokim opóźnieniu i niewielkich stratach?',
        a: 'Standardowy TCP end-to-end gwałtownie zmniejsza okno przeciążenia po utracie pakietu i potrzebuje wielu RTT na odbudowę. AppQoE pośredniczy w TCP na obu brzegach WAN Edge, stosując zoptymalizowaną kontrolę przeciążenia (np. BBR) na odcinku WAN, dzięki czemu straty lub wysokie RTT nie dławią nadawcy w sieci LAN.'
      },
      {
        q: 'Kiedy warto wybrać Packet Duplication zamiast Adaptive FEC w Catalyst SD-WAN?',
        a: 'Adaptive FEC dodaje ok. 20–25% narzutu pasma i wprowadza niewielkie opóźnienie buforowania/dekodowania do rekonstrukcji utraconych pakietów, co sprawdza się w strumieniach masowych i wideo. Packet Duplication wysyła identyczne kopie jednocześnie przez dwa niezależne TLOC dla natychmiastowej odporności bez retransmisji — najlepiej dla krytycznych przepływów o niskim bitrate, takich jak VoIP czy telemetria.'
      },
      {
        q: 'Jak Catalyst SD-WAN chroni przed wypchnięciem błędnej polityki ZBFW lub Data Policy, która odcina WAN Edge?',
        a: 'Każde urządzenie Catalyst SD-WAN uruchamia timer wycofania płaszczyzny sterowania podczas zatwierdzania konfiguracji. Jeśli WAN Edge nie odzyska połączeń sterujących DTLS/TLS do Catalyst SD-WAN Controller/Manager przed upływem timera po zastosowaniu nowej konfiguracji, IOS-XE automatycznie wraca do ostatniej działającej konfiguracji.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Weryfikacja inspekcji ZBFW Zone-Pair i trafień polityki AppQoE',
      objectives: [
        'Skonfigurować politykę Zone-Based Firewall zezwalającą na HTTPS z `VPN 10` do `VPN 0` DIA przy jednoczesnym blokowaniu ICMP.',
        'Zweryfikować liczniki polityki danych AppQoE oraz symulowany status FEC/TCP-Optimization.'
      ],
      steps: [
        'Zdefiniuj `Z_CORP_VPN10` i `Z_DIA_VPN0` w Catalyst SD-WAN Manager (lub CLI laboratoryjnym) z akcją inspect `CM_SAAS_WEB`.',
        'Z hosta testowego w `VPN 10` wyślij ruch HTTPS i ICMP do zewnętrznego serwera testowego; potwierdź działanie HTTPS i wzrost liczników odrzuceń `class-default` dla ICMP.',
        'Sprawdź `show policy-map type inspect zone-pair sessions` oraz `show sdwan policy data-policy-filter`.',
        'Przetestuj wycofanie zmian, odpinając politykę ZBFW i potwierdzając przywrócenie ICMP.'
      ]
    }
  });

  // ===========================================================================
  // PALO ALTO 1: pan-scm-prisma-access
  // ===========================================================================
  reg('uk', 'palo-alto', 'pan-scm-prisma-access', {
    title: 'Операції Strata Cloud Manager та Prisma Access SASE',
    overview: 'Strata Cloud Manager (SCM) об’єднує керування апаратними/віртуальними NGFW та Prisma Access SASE (Mobile Users, Remote Networks і Service Connections) у єдиній хмарній площині керування. Старші архітектори мають володіти успадкуванням папок/сніпетів (Folders/Snippets) в SCM, маршрутизацією BGP між Service Connections і Remote Networks, а також безпечним контролем радіуса ураження Commit & Push.',
    keyConcepts: [
      {
        term: 'Ієрархія SCM: Folders, Snippets та Variables',
        detail: 'Замінює Device Groups/Templates у Panorama ієрархічними папками Folders (наприклад, Global -> Prisma Access -> Mobile Users) і багаторазовими Snippets, параметризованими змінними Device/Folder Variables для масштабування політик без дублювання.'
      },
      {
        term: 'Prisma Access Mobile Users (GP та Explicit Proxy)',
        detail: 'Хмарні вузли Security Processing Nodes (SPN) у глобальних локаціях, що забезпечують GlobalProtect VPN та SWG Explicit Proxy з інтеграцією User-ID через Cloud Identity Engine (CIE).'
      },
      {
        term: 'Remote Networks (RN) проти Service Connections (SC)',
        detail: 'Remote Networks термінують філіальні IPsec-тунелі в Prisma Access для інспекції інтернету/SaaS/схід-захід (ліцензуються за сумарною пропускною здатністю), тоді як Service Connections з’єднують корпоративні ЦОД/HQ для доступу до внутрішніх програм і транзиту BGP.'
      },
      {
        term: 'Autonomous Digital Experience Management (ADEM)',
        detail: 'Синтетично зондує сегменти кінцевий пристрій -> Wi-Fi -> провайдер -> Prisma Access SPN -> SaaS-застосунок, щоб визначити, чи спричинена повільність локальною мережею, провайдером або хмарою SASE.'
      },
      {
        term: 'Commit проти Push та область конфігурації',
        detail: 'У SCM `Commit` перевіряє й зберігає конфігурацію-кандидат у хмарному репозиторії SCM; `Push` розгортає зафіксовані зміни на цільові Folders/Devices (NGFW та/або обчислювальні вузли Prisma Access).'
      }
    ],
    architectureDetails: [
      'Service Connections (SC) використовують IPsec + eBGP (опційно з BFD) для обміну корпоративними маршрутами RFC 1918 між міжмережевими екранами HQ/ЦОД і Prisma Access. За замовчуванням Service Connections не передають трафік між філіями, доки не увімкнено "Enable Traffic Steering / Inter-Remote-Network" і відповідні правила AS-path/сумаризації BGP.',
      'Користувачам Prisma Access Mobile Users призначаються IP-адреси з виділеного пулу інфраструктури `/16` або `/15`, що автоматично ділиться між регіональними SPN; ніколи не перетинайте пул Mobile User із локальними підмережами RFC 1918 або префіксами Remote Network.',
      'Під час міграції з керованого Panorama Prisma Access на Strata Cloud Manager (SCM) Panorama стає доступною лише для читання щодо конфігурації Prisma Access; змішування локальних перевизначень NGFW зі змінними Folder в SCM спричиняє дрейф конфігурації.',
      'Передумова та попередження про ризик: виконання Push із помилковим експортом/сумаризацією BGP або зміною Security Policy у верхньорівневу папку `All` чи `Prisma Access` впливає на кожного Mobile User і кожну Remote Network глобально за один push. Завжди тестуйте зміни спочатку у виділеній папці або сніпеті `Canary / Pilot`.',
      'Детермінований відкат: використовуйте знімки конфігурації SCM (`Manage > Configuration > Snapshots`) для повернення до останнього справного Commit ID, а потім виконайте цільовий `Push` на уражену область.'
    ],
    cliTitles: [
      'Налаштування IPsec + BGP пірингу локального NGFW до Prisma Access Service Connection',
      'Верифікація тунелю Prisma Access та маршрутів BGP на міжмережевому екрані HQ'
    ],
    troubleshooting: [
      {
        symptom: 'Mobile Users підключаються до GlobalProtect у Prisma Access і мають інтернет, але не досягають внутрішніх програм HQ за Service Connection',
        causes: [
          'BGP-піринг між Prisma Access Service Connection та фаєрволом HQ розірваний, або фаєрвол HQ не анонсує внутрішній префікс застосунку.',
          'На локальному фаєрволі відсутній зворотний маршрут для пулу IP-адрес Prisma Access Mobile User (`tunnel.50`), або Security Policy відкидає трафік із зони Prisma Access.'
        ],
        resolution: [
          'Перевірте `show routing protocol bgp peer` на фаєрволі HQ та статус Prisma Access SC у SCM (`Monitor > Prisma Access > Service Connections`).',
          'Переконайтеся, що пул Mobile User присутній у `show routing route` на фаєрволі HQ із напрямком на `tunnel.50`.'
        ]
      },
      {
        symptom: 'SCM Commit & Push завершується помилкою розв’язання Variable/Snippet на частині Remote Networks',
        causes: [
          'Snippet посилається на `$variable`, яка не має призначеного значення на рівні цільової папки/пристрою Remote Network.',
          'Дублікат IPsec Proxy ID або перетин підмережі тунелю між двома сайтами Remote Network.'
        ],
        resolution: [
          'Перегляньте деталі помилки Push у SCM, щоб визначити точну відсутню змінну та шлях до папки.',
          'Заповніть значення змінної на рівні папки сайту та повторіть `Commit` + `Push` спершу для пілотної області.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'У чому полягає архітектурна різниця між Prisma Access Service Connection та Remote Network?',
        a: 'Service Connection з’єднує корпоративні ЦОД або хмарні VPC із Prisma Access, щоб Mobile Users і Remote Networks могли звертатися до приватних внутрішніх програм; воно не споживає ліцензії смуги Remote Network і не призначене для прямого виходу в інтернет. Remote Network підключає філії до Prisma Access для повної інспекції інтернету, SaaS та трафіку схід-захід.'
      },
      {
        q: 'Чому IP-пул Prisma Access Mobile User ніколи не повинен перетинатися з локальними підмережами?',
        a: 'Пули Mobile User динамічно розподіляються між глобальними Security Processing Nodes (SPN) і анонсуються до HQ через BGP Service Connection. Будь-який перетин із локальним простором RFC 1918 спричиняє асиметричну маршрутизацію, відхилення маршрутів BGP або втрату зворотного трафіку для віддалених працівників.'
      },
      {
        q: 'Як Strata Cloud Manager (SCM) зменшує розростання політик порівняно із застарілими Panorama Device Groups?',
        a: 'SCM використовує єдину ієрархію Folders у поєднанні з модульними Snippets та `$variables`. Команди безпеки прикріплюють стандартизований Snippet (наприклад, Baseline Threat Prevention або SaaS Control) до багатьох Folders без дублювання правил, а специфічні для сайту IP/ASN підставляються динамічно через Variables.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Відпрацювання тунелю HQ-to-SASE Service Connection та верифікації BGP',
      objectives: [
        'Налаштувати ізольований тунельний інтерфейс PAN-OS (`tunnel.50`) та eBGP-пір, що імітує Prisma Access Service Connection.',
        'Перевірити змодельовану досяжність пулу Mobile User та детермінований відкат.'
      ],
      steps: [
        'Налаштуйте `tunnel.50` (`169.254.50.2/30`) та eBGP-пір `65500` на ізольованому лабораторному фаєрволі.',
        'Перевірте перехід BGP у стан `Established` та підтвердьте, що `show routing protocol bgp rib-out` анонсує лише запланований префікс ЦОД (`198.51.100.0/24`).',
        'Змоделюйте збій маршруту, відкликавши зворотний маршрут для пулу Mobile User (`172.31.0.0/16`), і зафіксуйте порушення зв’язності.',
        'Відновіть збережений знімок конфігурації та підтвердьте двосторонню досяжність.'
      ]
    }
  });

  reg('pl', 'palo-alto', 'pan-scm-prisma-access', {
    title: 'Operacje Strata Cloud Manager i Prisma Access SASE',
    overview: 'Strata Cloud Manager (SCM) ujednolica zarządzanie sprzętowymi/wirtualnymi zaporami NGFW oraz Prisma Access SASE (Mobile Users, Remote Networks i Service Connections) w jednej chmurowej płaszczyźnie sterowania. Starsi architekci muszą opanować dziedziczenie folderów/snippetów (Folders/Snippets) w SCM, routing BGP między Service Connections i Remote Networks oraz bezpieczną kontrolę promienia rażenia Commit & Push.',
    keyConcepts: [
      {
        term: 'Hierarchia SCM: Folders, Snippets i Variables',
        detail: 'Zastępuje Device Groups/Templates z Panoramy hierarchicznymi folderami Folders (np. Global -> Prisma Access -> Mobile Users) i wielokrotnego użytku Snippets, parametryzowanymi przez Device/Folder Variables dla skalowania bez powielania polityk.'
      },
      {
        term: 'Prisma Access Mobile Users (GP i Explicit Proxy)',
        detail: 'Chmurowe węzły Security Processing Nodes (SPN) w globalnych lokalizacjach zapewniające GlobalProtect VPN i SWG Explicit Proxy z identyfikacją User-ID przez Cloud Identity Engine (CIE).'
      },
      {
        term: 'Remote Networks (RN) vs Service Connections (SC)',
        detail: 'Remote Networks terminują tunele IPsec oddziałów w Prisma Access na potrzeby inspekcji internetu/SaaS/wschód-zachód (licencjonowane pasmem), natomiast Service Connections łączą centra danych/HQ dla dostępu do aplikacji wewnętrznych i tranzytu BGP.'
      },
      {
        term: 'Autonomous Digital Experience Management (ADEM)',
        detail: 'Syntetycznie sonduje odcinki punkt końcowy -> Wi-Fi -> ISP -> Prisma Access SPN -> aplikacja SaaS, aby ustalić, czy spowolnienie wynika z sieci lokalnej, operatora czy chmury SASE.'
      },
      {
        term: 'Commit vs Push i zakres konfiguracji',
        detail: 'W SCM `Commit` waliduje i zapisuje konfigurację kandydującą w repozytorium chmurowym SCM; `Push` wdraża zatwierdzone zmiany do wskazanych Folders/Devices (NGFW i/lub węzłów Prisma Access).'
      }
    ],
    architectureDetails: [
      'Service Connections (SC) używają IPsec + eBGP (opcjonalnie z BFD) do wymiany korporacyjnych tras RFC 1918 między zaporami HQ/DC a Prisma Access. Domyślnie Service Connections nie przekazują ruchu między oddziałami, dopóki nie włączy się "Enable Traffic Steering / Inter-Remote-Network" oraz odpowiednich reguł AS-path/sumaryzacji BGP.',
      'Użytkownikom Prisma Access Mobile Users przydzielane są adresy IP z dedykowanej puli infrastrukturalnej `/16` lub `/15`, dzielonej automatycznie między regionalne węzły SPN; nigdy nie dopuszczaj do nakładania się puli Mobile User z lokalnymi podsieciami RFC 1918 ani prefiksami Remote Network.',
      'Podczas migracji z Prisma Access zarządzanego przez Panoramę do Strata Cloud Manager (SCM), Panorama przechodzi w tryb tylko do odczytu dla konfiguracji Prisma Access; mieszanie lokalnych nadpisań NGFW ze zmiennymi Folder w SCM powoduje dryf konfiguracji.',
      'Warunek wstępny i ostrzeżenie o ryzyku: wypchnięcie błędnego eksportu/sumaryzacji BGP lub zmiany Security Policy do najwyższego folderu `All` lub `Prisma Access` wpływa globalnie na każdego Mobile User i każdą Remote Network w jednym kroku. Zawsze testuj zmiany najpierw w dedykowanym folderze lub snippecie `Canary / Pilot`.',
      'Deterministyczne wycofanie: użyj migawek konfiguracji SCM (`Manage > Configuration > Snapshots`), aby przywrócić ostatni poprawny Commit ID, a następnie wykonaj celowany `Push` do objętego zakresem folderu.'
    ],
    cliTitles: [
      'Konfiguracja IPsec + BGP lokalnej zapory NGFW do Prisma Access Service Connection',
      'Weryfikacja tunelu Prisma Access i tras BGP na zaporze HQ'
    ],
    troubleshooting: [
      {
        symptom: 'Mobile Users łączą się z GlobalProtect w Prisma Access i mają dostęp do internetu, ale nie osiągają aplikacji HQ za Service Connection',
        causes: [
          'Sesja BGP między Prisma Access Service Connection a zaporą HQ nie działa lub zapora HQ nie rozgłasza wewnętrznego prefiksu aplikacji.',
          'Lokalna zapora nie ma trasy powrotnej dla puli IP Prisma Access Mobile User (`tunnel.50`) albo Security Policy blokuje ruch ze strefy Prisma Access.'
        ],
        resolution: [
          'Sprawdź `show routing protocol bgp peer` na zaporze HQ oraz stan Prisma Access SC w SCM (`Monitor > Prisma Access > Service Connections`).',
          'Potwierdź obecność puli Mobile User w `show routing route` na zaporze HQ wskazującej na `tunnel.50`.'
        ]
      },
      {
        symptom: 'SCM Commit & Push kończy się błędem rozwiązywania Variable/Snippet dla części Remote Networks',
        causes: [
          'Snippet odwołuje się do zmiennej `$variable`, która nie ma przypisanej wartości na poziomie docelowego folderu/urządzenia Remote Network.',
          'Zduplikowany IPsec Proxy ID lub nakładająca się podsieć tunelu między dwoma lokalizacjami Remote Network.'
        ],
        resolution: [
          'Sprawdź szczegóły błędu Push w SCM, aby zidentyfikować dokładną brakującą zmienną i ścieżkę folderu.',
          'Uzupełnij wartość zmiennej na poziomie folderu lokalizacji i ponów `Commit` + `Push` najpierw do zakresu pilotażowego.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Jaka jest różnica architektoniczna między Prisma Access Service Connection a Remote Network?',
        a: 'Service Connection łączy korporacyjne centra danych lub chmurowe VPC z Prisma Access, umożliwiając Mobile Users i Remote Networks dostęp do prywatnych aplikacji wewnętrznych; nie zużywa licencji pasma Remote Network i nie służy do bezpośredniego wyjścia do internetu. Remote Network podłącza oddziały do Prisma Access dla pełnej inspekcji internetu, SaaS i ruchu wschód-zachód.'
      },
      {
        q: 'Dlaczego pula IP Prisma Access Mobile User nigdy nie może pokrywać się z podsieciami lokalnymi?',
        a: 'Pule Mobile User są dynamicznie dzielone między globalne Security Processing Nodes (SPN) i rozgłaszane do HQ przez BGP Service Connection. Każde nakładanie się z lokalną przestrzenią RFC 1918 powoduje routing asymetryczny, odrzucanie tras BGP lub czarną dziurę dla ruchu powrotnego pracowników zdalnych.'
      },
      {
        q: 'W jaki sposób Strata Cloud Manager (SCM) ogranicza rozrost polityk w porównaniu ze starszymi Panorama Device Groups?',
        a: 'SCM wykorzystuje jedną ujednoliconą hierarchię Folders połączoną z modularnymi Snippets i zmiennymi `$variables`. Zespoły bezpieczeństwa przypinają ustandaryzowany Snippet (np. Baseline Threat Prevention lub SaaS Control) do wielu Folders bez powielania reguł, a specyficzne dla lokalizacji adresy IP/ASN są podstawiane dynamicznie przez Variables.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Przećwiczenie tunelu HQ-to-SASE Service Connection i weryfikacji BGP',
      objectives: [
        'Skonfigurować odizolowany interfejs tunelowy PAN-OS (`tunnel.50`) i peera eBGP symulującego Prisma Access Service Connection.',
        'Zweryfikować symulowaną osiągalność puli Mobile User oraz deterministyczne wycofanie zmian.'
      ],
      steps: [
        'Skonfiguruj `tunnel.50` (`169.254.50.2/30`) i peera eBGP `65500` na odizolowanej zaporze laboratoryjnej.',
        'Sprawdź przejście BGP do stanu `Established` i potwierdź w `show routing protocol bgp rib-out` rozgłaszanie wyłącznie zamierzonego prefiksu DC (`198.51.100.0/24`).',
        'Zasymuluj usterkę trasy, wycofując trasę powrotną dla puli Mobile User (`172.31.0.0/16`), i zaobserwuj utratę łączności.',
        'Przywróć zapisaną migawkę konfiguracji i potwierdź dwukierunkową osiągalność.'
      ]
    }
  });

  // ===========================================================================
  // PALO ALTO 2: pan-gp-hip-saml
  // ===========================================================================
  reg('uk', 'palo-alto', 'pan-gp-hip-saml', {
    title: 'Перевірки GlobalProtect HIP, час життя токенів SAML IdP та Split-Tunnel DNS',
    overview: 'Корпоративні розгортання GlobalProtect спираються на SAML 2.0 SSO (Okta, Entra ID, Ping) для автентифікації, Host Information Profiles (HIP) для контролю стану кінцевих точок та Split-Tunneling + Split-DNS для масштабованої продуктивності. Неузгоджений час життя тверджень SAML/cookie, застарілі звіти HIP або витоки DNS порушують підключення користувачів і створюють приховані обходи безпеки.',
    keyConcepts: [
      {
        term: 'Автентифікація SAML 2.0 Portal проти Gateway та Auth Cookies',
        detail: 'Щоб не запитувати користувача двічі (на Portal і на Gateway), GlobalProtect Portal видає зашифрований Authentication Cookie після входу SAML, який Gateway приймає безшовно до завершення Cookie Lifetime.'
      },
      {
        term: 'Токен SAML IdP та чутливість до розбіжності годинника',
        detail: 'Твердження SAML містять мітки часу `NotBefore` та `NotOnOrAfter`. Розбіжність NTP (>60–180 с) між фаєрволом і IdP спричиняє негайне відхилення перевірки SAML.'
      },
      {
        term: 'HIP Objects та HIP Profiles',
        detail: 'Агент GlobalProtect збирає стан кінцевої точки (рівень патчів ОС, шифрування диска, активність EDR, належність до домену) та надсилає звіти HIP до Gateway. Security Policies динамічно зіставляють HIP Profiles.'
      },
      {
        term: 'Split-Tunneling (Include/Exclude маршрути та App/Domain)',
        detail: 'Маршрути Include спрямовують корпоративні префікси в тунель; маршрути/застосунки/домени Exclude (наприклад, медіа Zoom/Webex або M365) обходять VPN-тунель напряму через локального провайдера.'
      },
      {
        term: 'Split-DNS та маршрутизація DNS-суфіксів',
        detail: 'Налаштовує віртуальний адаптер GP на внутрішні DNS-сервери для конкретних внутрішніх доменів (`corp.local`), водночас спрямовуючи публічні DNS-запити до локального резолвера провайдера — запобігаючи витокам DNS для внутрішніх програм.'
      }
    ],
    architectureDetails: [
      'Потік Cookie між Portal і Gateway: Portal автентифікує через SAML 2.0 -> Portal генерує Auth Override Cookie (підписаний спільним сертифікатом Portal/Gateway) -> клієнт GP пред’являє Cookie шлюзу Gateway -> Gateway пропускає запит SAML. Якщо Cookie Certificate відрізняється між Portal і Gateway, або Cookie Lifetime коротший за робочу зміну, користувачі отримують подвійні запити або зациклення SAML.',
      'Збір HIP проти застосування: у `GlobalProtect > Gateways > Agent > HIP Notification` можна показувати попередження перед увімкненням блокувального HIP Profile у Security Policy. Завжди перевіряйте інтервал звітів HIP (за замовчуванням 60 хвилин) та журнали `HIP Match` перед блокуванням.',
      'Застереження щодо Split-Tunnel Exclude Video/SaaS: виключення доменів (`*.zoom.us`) вимагає DNS-базованого роздільного тунелювання (PAN-OS інспектує DNS-відповіді на клієнті GP) і витрачає бюджет таблиці маршрутів клієнта; ніколи не виключайте широкі TLD (`*.com`).',
      'Передумова та попередження про ризик: зміна сертифікатів SAML IdP або налаштувань Portal Authentication Override Cookie в робочий час може змусити всіх активних віддалених користувачів повторно автентифікуватися одночасно, викликавши шторм входів на IdP/Gateway.',
      'Детермінований відкат: тримайте попередній SAML Server Profile та сертифікат Auth Cookie в архіві конфігурації PAN-OS; якщо імпорт нових метаданих IdP зламав SAML, поверніть попередній Authentication Profile на Portal/Gateway і виконайте commit.'
    ],
    cliTitles: [
      'Верифікація GlobalProtect Portal/Gateway Auth Cookie, HIP та SAML',
      'Перевірка синхронізації NTP та терміну дії сертифіката SAML'
    ],
    troubleshooting: [
      {
        symptom: 'Користувачі проходять SAML на GlobalProtect Portal, але одразу отримують другий запит SAML або помилку на Gateway',
        causes: [
          'Authentication Override Cookie не увімкнено одночасно на Portal і Gateway, або використовуються різні Cookie Encryption Certificates.',
          'Portal і Gateway використовують різні формати атрибутів користувача в `Authentication Profile` (наприклад, `user@domain` проти `sAMAccountName`).'
        ],
        resolution: [
          'Переконайтеся, що і Portal Agent, і Gateway Client Config мають увімкнений `Accept/Generate Cookie for Authentication Override` з тим самим сертифікатом.',
          'Перевірте `mp-log authd.log` на наявність помилок `cookie verification failed` або розбіжностей формату імені користувача.'
        ]
      },
      {
        symptom: 'На пристрої встановлено BitLocker/EDR, але Security Policy блокує доступ через невідповідність HIP Profile',
        causes: [
          'Звіт HIP ще не оновився після виправлення проблеми на пристрої (інтервал 60 хвилин за замовчуванням), або regex вендора/версії в HIP Object не відповідає оновленому EDR.',
          'Вимкнено HIP Data Collection у конфігурації Portal Agent App.'
        ],
        resolution: [
          'Перевірте `Monitor > Logs > HIP Match` та виконайте `show user hip-report-info` на Gateway, щоб побачити точні сирі атрибути з кінцевої точки.',
          'Виконайте `Resubmit Host Profile` на клієнті GP або скоригуйте умову версії/оператора в HIP Object.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Як прибрати подвійні запити SAML при розгортанні GlobalProtect Portal і кількох Gateways?',
        a: 'Увімкніть Authentication Override як на Portal (Generate Cookie), так і на Gateways (Accept Cookie) зі спільним сертифікатом та забезпечте однакову нормалізацію імен користувачів на Portal і Gateways. Користувач проходить SAML один раз на Portal і пред’являє підписаний cookie будь-якому Gateway.'
      },
      {
        q: 'Чому Split-Tunneling без Split-DNS може зламати доступ до внутрішніх програм, навіть якщо всі маршрути RFC 1918 включені?',
        a: 'Якщо кінцева точка надсилає запити внутрішніх імен (`erp.corp.local`) на домашній DNS-сервер провайдера замість корпоративного DNS всередині тунелю, провайдер повертає NXDOMAIN (або публічний IP), тому трафік ніколи не потрапляє у внутрішні маршрути VPN.'
      },
      {
        q: 'Що відбувається, якщо пристрій провалює перевірку HIP посеред сесії — чи розриває PAN-OS існуючі TCP-сесії миттєво?',
        a: 'Коли новий звіт HIP оновлює HIP-профіль користувача/IP у площині даних, PAN-OS повторно оцінює існуючі сесії, якщо увімкнено `Rematch all sessions on config/HIP change` (поведінка за замовчуванням для змін політик/динамічних оновлень); інакше нові сесії потрапляють під оновлене правило заборони/карантину, а старі можуть тривати до завершення.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Перевірка діагностики GlobalProtect HIP Match та Auth Cookie',
      objectives: [
        'Перевірити змодельовані прив’язки користувачів GP, атрибути звітів HIP та налаштування cookie Portal/Gateway.',
        'Діагностувати змодельовану розбіжність годинника SAML або невідповідність сертифіката cookie.'
      ],
      steps: [
        'Перевірте синхронізацію NTP (`show ntp`) та чинність сертифіката SAML IdP (`show certificate`) на лабораторному фаєрволі.',
        'Підключіть тестовий клієнт GP (або перегляньте лабораторну сесію GP) і виконайте `show global-protect-gateway current-user`.',
        'Перегляньте `show user hip-report-info` та зіставте атрибут (наприклад, версію ОС) у тестовому HIP Object.',
        'Підтвердьте готовність до відкату, тримаючи резервний локальний/LDAP профіль аварійного адміністратора окремо від GP SAML.'
      ]
    }
  });

  reg('pl', 'palo-alto', 'pan-gp-hip-saml', {
    title: 'Kontrole GlobalProtect HIP, czasy życia tokenów SAML IdP i Split-Tunnel DNS',
    overview: 'Korporacyjne wdrożenia GlobalProtect opierają się na uwierzytelnianiu SAML 2.0 SSO (Okta, Entra ID, Ping), profilach Host Information Profiles (HIP) do egzekwowania stanu urządzeń oraz Split-Tunneling + Split-DNS dla skalowalnej wydajności. Rozbieżne czasy życia asercji/ciasteczek SAML, nieaktualne raporty HIP lub wycieki DNS przerywają łączność użytkowników i tworzą ciche obejścia bezpieczeństwa.',
    keyConcepts: [
      {
        term: 'Uwierzytelnianie SAML 2.0 Portal vs Gateway i Auth Cookies',
        detail: 'Aby uniknąć podwójnego logowania użytkownika (na Portal i Gateway), GlobalProtect Portal wystawia zaszyfrowane Authentication Cookie po logowaniu SAML, które Gateway akceptuje bez pytania do czasu wygaśnięcia Cookie Lifetime.'
      },
      {
        term: 'Token SAML IdP i wrażliwość na rozjazd zegara',
        detail: 'Asercje SAML zawierają znaczniki czasu `NotBefore` oraz `NotOnOrAfter`. Rozjazd NTP (>60–180 s) między zaporą a IdP powoduje natychmiastowe odrzucenie walidacji SAML.'
      },
      {
        term: 'HIP Objects i HIP Profiles',
        detail: 'Agent GlobalProtect zbiera stan punktu końcowego (poziom poprawek OS, szyfrowanie dysku, działający EDR, dołączenie do domeny) i wysyła raporty HIP do Gateway. Security Policies dynamicznie dopasowują HIP Profiles.'
      },
      {
        term: 'Split-Tunneling (trasy Include/Exclude i App/Domain)',
        detail: 'Trasy Include kierują prefiksy korporacyjne do tunelu; trasy/aplikacje/domeny Exclude (np. media Zoom/Webex lub M365) omijają tunel VPN bezpośrednio przez lokalnego operatora ISP.'
      },
      {
        term: 'Split-DNS i routing sufiksów DNS',
        detail: 'Konfiguruje wirtualny adapter GP wewnętrznymi serwerami DNS dla wskazanych domen wewnętrznych (`corp.local`), kierując publiczne zapytania DNS do lokalnego resolvera ISP — zapobiegając wyciekom DNS dla aplikacji wewnętrznych.'
      }
    ],
    architectureDetails: [
      'Przepływ Cookie między Portal i Gateway: Portal uwierzytelnia przez SAML 2.0 -> Portal generuje Auth Override Cookie (podpisane wspólnym certyfikatem Portal/Gateway) -> klient GP przedstawia Cookie bramie Gateway -> Gateway pomija monit SAML. Różne Cookie Certificate między Portal i Gateway lub Cookie Lifetime krótszy niż zmiana robocza powodują podwójne monity lub pętle SAML.',
      'Zbieranie HIP vs egzekwowanie: w `GlobalProtect > Gateways > Agent > HIP Notification` można wyświetlać ostrzeżenia naprawcze przed włączeniem blokującego HIP Profile w Security Policy. Zawsze sprawdzaj interwał raportów HIP (domyślnie 60 minut) i logi `HIP Match` przed blokowaniem.',
      'Uwaga dla Split-Tunnel Exclude Video/SaaS: wykluczanie domen (`*.zoom.us`) wymaga tunelowania dzielonego opartego na DNS (PAN-OS analizuje odpowiedzi DNS na kliencie GP) i zużywa budżet tablicy routingu klienta; nigdy nie wykluczaj szerokich TLD (`*.com`).',
      'Warunek wstępny i ostrzeżenie o ryzyku: zmiana certyfikatów SAML IdP lub ustawień Portal Authentication Override Cookie w godzinach pracy może wymusić jednoczesne ponowne uwierzytelnienie wszystkich aktywnych użytkowników zdalnych, wywołując burzę logowań do IdP/Gateway.',
      'Deterministyczne wycofanie: przechowuj poprzedni SAML Server Profile oraz certyfikat Auth Cookie w archiwum konfiguracji PAN-OS; jeśli import nowych metadanych IdP zepsuje SAML, przywróć poprzedni Authentication Profile na Portal/Gateway i wykonaj commit.'
    ],
    cliTitles: [
      'Weryfikacja GlobalProtect Portal/Gateway Auth Cookie, HIP i SAML',
      'Sprawdzenie synchronizacji NTP oraz ważności certyfikatu SAML'
    ],
    troubleshooting: [
      {
        symptom: 'Użytkownicy przechodzą SAML na GlobalProtect Portal, po czym natychmiast otrzymują drugi monit SAML lub błąd na Gateway',
        causes: [
          'Authentication Override Cookie nie jest włączone na obu (Portal i Gateway) lub używają różnych Cookie Encryption Certificates.',
          'Portal i Gateway stosują różne formaty atrybutu użytkownika w `Authentication Profile` (np. `user@domain` vs `sAMAccountName`).'
        ],
        resolution: [
          'Zweryfikuj, czy zarówno Portal Agent, jak i Gateway Client Config mają włączone `Accept/Generate Cookie for Authentication Override` z tym samym certyfikatem.',
          'Sprawdź `mp-log authd.log` pod kątem błędów `cookie verification failed` lub niezgodności formatu nazwy użytkownika.'
        ]
      },
      {
        symptom: 'Urządzenie ma zainstalowany BitLocker/EDR, ale Security Policy blokuje dostęp przez niezgodność HIP Profile',
        causes: [
          'Raport HIP nie odświeżył się jeszcze po naprawie problemu (domyślny interwał 60 minut) lub wyrażenie regularne dostawcy/wersji w HIP Object nie pasuje do zaktualizowanego EDR.',
          'Wyłączono HIP Data Collection w konfiguracji Portal Agent App.'
        ],
        resolution: [
          'Sprawdź `Monitor > Logs > HIP Match` i uruchom `show user hip-report-info` na Gateway, aby zobaczyć dokładne surowe atrybuty zgłoszone przez punkt końcowy.',
          'Wywołaj `Resubmit Host Profile` na kliencie GP lub dostosuj dopasowanie wersji/operatora w HIP Object.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Jak wyeliminować podwójne monity SAML przy wdrożeniu GlobalProtect Portal i wielu Gateways?',
        a: 'Włącz Authentication Override zarówno na Portal (Generate Cookie), jak i na Gateways (Accept Cookie) ze wspólnym certyfikatem oraz zapewnij identyczną normalizację nazw użytkowników na Portal i Gateways. Użytkownik przechodzi SAML raz na Portal i przedstawia podpisane ciasteczko dowolnemu Gateway.'
      },
      {
        q: 'Dlaczego Split-Tunneling bez Split-DNS może zepsuć dostęp do aplikacji wewnętrznych nawet przy uwzględnieniu wszystkich tras RFC 1918?',
        a: 'Jeśli punkt końcowy wysyła zapytania o wewnętrzne nazwy (`erp.corp.local`) do domowego serwera DNS operatora ISP zamiast do korporacyjnego DNS wewnątrz tunelu, ISP zwraca NXDOMAIN (lub publiczny IP), więc ruch nigdy nie trafia w wewnętrzne trasy VPN.'
      },
      {
        q: 'Co dzieje się, gdy punkt końcowy nie przejdzie kontroli HIP w trakcie sesji — czy PAN-OS natychmiast zrywa istniejące sesje TCP?',
        a: 'Gdy nowy raport HIP aktualizuje profil HIP użytkownika/IP w płaszczyźnie danych, PAN-OS ponownie ewaluuje istniejące sesje, jeśli włączono `Rematch all sessions on config/HIP change` (domyślne zachowanie dla zmian polityki/aktualizacji dynamicznych); w przeciwnym razie nowe sesje trafiają na zaktualizowaną regułę blokady/kwarantanny, a stare mogą trwać do zakończenia.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Weryfikacja diagnostyki GlobalProtect HIP Match oraz Auth Cookie',
      objectives: [
        'Sprawdzić symulowane mapowania użytkowników GP, atrybuty raportów HIP oraz ustawienia ciasteczek Portal/Gateway.',
        'Zdiagnozować symulowany rozjazd zegara SAML lub niezgodność certyfikatu ciasteczka.'
      ],
      steps: [
        'Zweryfikuj synchronizację NTP (`show ntp`) i ważność certyfikatu SAML IdP (`show certificate`) na zaporze laboratoryjnej.',
        'Połącz testowego klienta GP (lub sprawdź sesję laboratoryjną GP) i uruchom `show global-protect-gateway current-user`.',
        'Sprawdź `show user hip-report-info` i dopasuj atrybut (np. wersję OS) w testowym obiekcie HIP Object.',
        'Potwierdź gotowość do wycofania zmian, utrzymując zapasowy profil lokalny/LDAP administratora awaryjnego oddzielony od GP SAML.'
      ]
    }
  });

  // ===========================================================================
  // PALO ALTO 3: pan-dp-resource-exhaustion
  // ===========================================================================
  reg('uk', 'palo-alto', 'pan-dp-resource-exhaustion', {
    title: 'Тріаж вичерпання CPU площини даних, буферів пакетів та дескрипторів PAN-OS',
    overview: 'Коли міжмережевий екран Palo Alto NGFW відкидає пакети попри помірну середню пропускну здатність, причиною майже завжди є насичення ядер CPU площини даних (DP) (часто одноядерні потоки-слони), вичерпання Packet Buffer або вичерпання Packet Descriptor. Головні інженери повинні розрізняти ці три режими відмови за допомогою субсекундної телеметрії `resource-monitor` і `show counter global` без дестабілізації продакшену.',
    keyConcepts: [
      {
        term: 'CPU площини даних (Flow Lookup / Slowpath / Content-ID)',
        detail: 'Ядра DP обробляють вхід пакетів, створення сесій (slowpath), App-ID/CTD/дешифрування SSL та вихід. Один високошвидкісний зашифрований або «слонячий» потік прив’язується до одного ядра DP і може завантажити його на 100%, тоді як середній DP CPU виглядає як 25%.'
      },
      {
        term: 'Packet Buffers проти Packet Descriptors',
        detail: 'Packet Buffers зберігають власне байти навантаження пакета в пам’яті DP (вичерпуються мікроберстами, повільними вихідними інтерфейсами або повторними передачами TCP). Packet Descriptors — це покажчики метаданих для пакетів у черзі/обробці (вичерпуються флудами малих пакетів із високим PPS або SYN/UDP-флудами).'
      },
      {
        term: 'Packet Buffer Protection (PBP)',
        detail: 'Відстежує заповнення буфера пакетів DP; коли спрацьовують пороги (Alert -> Activate -> Block), PAN-OS відкидає нові сесії або потоки проблемної зони/IP, щоб запобігти глобальному голодуванню площини даних.'
      },
      {
        term: 'Вивантаження сесій (Hardware / FPGA Offload)',
        detail: 'На апаратних платформах (PA-3400/5400/7000) встановлені недешифровані/без-CTD сесії вивантажуються в апаратну логіку/FPGA, звільняючи ядра DP CPU. Вимкнення offload або примусове важке Content-ID/SSL-дешифрування утримує пакети на DP CPU.'
      },
      {
        term: 'Дельти глобальних лічильників (`filter delta yes`)',
        detail: 'Кумулятивні лічильники вводять в оману під час тріажу; завжди очищуйте або використовуйте `show counter global filter delta yes` на інтервалі 5–10 секунд, щоб виділити активні причини відкидань (`flow_rcv_dot1q_tag_err`, `pkt_alloc_err`, `dp_ring_full`).'
      }
    ],
    architectureDetails: [
      '5-хвилинні середні SNMP приховують мікроберсти: 10-секундний сплеск резервного копіювання або DDoS може заповнити Packet Buffers (до 85–100%) і відкинути голосові/ERP-пакети, тоді як `show running resource-monitor minute` усереднюється до 20%. Завжди перевіряйте `show running resource-monitor second last 60`.',
      'Ознаки Descriptor проти Buffer: високий PPS 64-байтних пакетів (наприклад, DNS/NTP-ампліфікація або SYN-флуд малими пакетами) вичерпує Packet Descriptors (`packet descriptor` > 80%) швидше, ніж заповнюються Packet Buffers. Навпаки, великі 1500-байтні TCP-сплески на перевантажений 1G-вихід спочатку вичерпують Packet Buffers.',
      'Вузьке місце одного ядра DP: перевірте по-ядерний DP CPU (`show running resource-monitor second last 10` показує окремі рядки ядер `dp0`). Якщо Core 3 на 99%, а Cores 0–2 на 15%, шукайте один «слонячий» потік (наприклад, великий тунель IPsec/GRE або невивантажений потік резервування), що хешується на Core 3.',
      'Передумова та попередження про ризик: ніколи не запускайте `debug dataplane packet-diag set capture` без суворого фільтра IP/порту (`debug dataplane packet-diag set filter`) на завантаженому робочому фаєрволі — нефільтроване захоплення та логування споживають додатковий DP CPU і можуть погіршити активне вичерпання ресурсів.',
      'Детермінований відкат: якщо щойно увімкнене правило SSL Decryption або важкий Security Profile (WildFire/Vulnerability/File Blocking) перевантажили DP CPU, вимкніть або звузьте конкретне правило Security/Decryption та виконайте commit; уникайте глобального вимкнення Zone Protection або Packet Buffer Protection під час активного флуду.'
    ],
    cliTitles: [
      'Неінвазивні команди тріажу CPU площини даних, буферів та дескрипторів',
      'Прицільна перевірка лічильників flow-basic та вивантаження сесій'
    ],
    troubleshooting: [
      {
        symptom: 'Користувачі скаржаться на періодичні втрати пакетів і стрибки затримки, проте 5-хвилинні графіки CPU показують <35%',
        causes: [
          'Субхвилинні мікроберсти насичували Packet Buffers або Packet Descriptors і відновлювалися до 5-хвилинного опитування SNMP.',
          'Одне ядро DP CPU досягало 100% через один невивантажений потік-слон (наприклад, велике SSL-дешифроване резервування), поки інші ядра DP простоювали.'
        ],
        resolution: [
          'Виконайте `show running resource-monitor second last 60` під час інциденту для перевірки піків по ядрах CPU, `packet buffer` та `packet descriptor`.',
          'Зіставте пікові мітки часу з `show counter global filter delta yes severity drop` та `show session info`, щоб виявити проблемний потік або вихідне вузьке місце.'
        ]
      },
      {
        symptom: 'Нові сесії завершуються помилкою `pkt_alloc_err` або Packet Buffer Protection переходить у стан `Block`',
        causes: [
          'DDoS/флуд або збійний внутрішній сканер утримує тисячі напіввідкритих сесій, вичерпуючи буфери/дескриптори DP.',
          'Асиметричний або перевантажений вихідний інтерфейс забиває черги передачі DP.'
        ],
        resolution: [
          'Виконайте `show running packet-buffer-protection` для визначення IP-джерела/зони з найбільшим споживанням буферів.',
          'Переконайтеся, що на недовірених вхідних зонах активовано Zone Protection (SYN flood RED/SYN Cookies), та обмежте або заблокуйте проблемне джерело.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Як відрізнити вичерпання Packet Buffer від вичерпання Packet Descriptor у PAN-OS?',
        a: 'Packet Buffers зберігають байти навантаження пакета, тому сплески великих пакетів на повільному вихідному лінку або черги повторної передачі TCP заповнюють Packet Buffers першими. Packet Descriptors — це фіксовані покажчики метаданих на кожен пакет, тому флуди малих пакетів із високим PPS (наприклад, 64-байтні UDP/SYN-флуди) вичерпують Packet Descriptors ще до високого заповнення Packet Buffers.'
      },
      {
        q: 'Чому сумарний Dataplane CPU може показувати 30%, поки трафік активно відкидається?',
        a: 'Один високопродуктивний потік (наприклад, невивантажений тунель IPsec або SSL-дешифрований потік реплікації) хешується на одне ядро DP CPU. Це ядро може досягти 100% і відкидати пакети, тоді як решта ядер DP слабо завантажені, через що середній показник шасі виглядає низьким.'
      },
      {
        q: 'Чому під час інциденту `show counter global filter delta yes` кращий за звичайний `show counter global`?',
        a: 'Звичайний `show counter global` виводить кумулятивні лічильники з моменту останнього перезавантаження, змішуючи давні історичні відкидання з поточним збоєм. Додавання `filter delta yes` показує лише ті лічильники, що зросли з попереднього запуску, миттєво виділяючи активні причини втрат.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Кореляція секундних знімків Resource-Monitor із дельтами глобальних лічильників',
      objectives: [
        'Читати й інтерпретувати `show running resource-monitor second last 30` для ядер DP, буферів і дескрипторів.',
        'Відпрацювати безпечний збір дельт лічильників (`show counter global filter delta yes severity drop`) без увімкнення нефільтрованого захоплення пакетів.'
      ],
      steps: [
        'Виконайте `show running resource-monitor second last 30` на лабораторному фаєрволі PAN-OS та зафіксуйте базові відсотки DP CPU, `packet buffer` і `packet descriptor`.',
        'Виконайте `show counter global filter delta yes severity drop` двічі з інтервалом 10 секунд для отримання чистої нульової базової лінії.',
        'Запустіть контрольований авторизований тестовий потік (наприклад, `iperf3` або цикл `curl`) та порівняйте по-ядерний DP CPU із сумарним CPU.',
        'Задокументуйте точні кроки відкату на випадок, якщо тестовий Security Profile або правило Decryption підніме DP CPU вище 80%.'
      ]
    }
  });

  reg('pl', 'palo-alto', 'pan-dp-resource-exhaustion', {
    title: 'Triaż wyczerpania CPU płaszczyzny danych, buforów pakietów i deskryptorów PAN-OS',
    overview: 'Gdy zapora Palo Alto NGFW gubi pakiety mimo umiarkowanej średniej przepustowości, winne jest niemal zawsze nasycenie rdzeni CPU płaszczyzny danych (DP) (często jednordzeniowe przepływy-słonie), wyczerpanie Packet Buffer lub wyczerpanie Packet Descriptor. Główni inżynierowie muszą rozróżniać te trzy tryby awarii za pomocą subsekundowej telemetrii `resource-monitor` i `show counter global` bez destabilizowania produkcji.',
    keyConcepts: [
      {
        term: 'CPU płaszczyzny danych (Flow Lookup / Slowpath / Content-ID)',
        detail: 'Rdzenie DP obsługują przyjęcie pakietów, zakładanie sesji (slowpath), App-ID/CTD/deszyfrowanie SSL i wyjście. Pojedynczy szybki przepływ szyfrowany lub „słoń” przypina się do jednego rdzenia DP i może go wysycić w 100%, podczas gdy średnie DP CPU wygląda na 25%.'
      },
      {
        term: 'Packet Buffers vs Packet Descriptors',
        detail: 'Packet Buffers przechowują faktyczne bajty ładunku pakietu w pamięci DP (wyczerpywane przez mikrobursty, wolne interfejsy wyjściowe lub retransmisje TCP). Packet Descriptors to wskaźniki metadanych śledzące pakiety w kolejce/obróbce (wyczerpywane przez powodzie małych pakietów o wysokim PPS lub floody SYN/UDP).'
      },
      {
        term: 'Packet Buffer Protection (PBP)',
        detail: 'Monitoruje zajętość buforów pakietów DP; po przekroczeniu progów (Alert -> Activate -> Block) PAN-OS odrzuca nowe sesje lub przepływy z problematycznej strefy/IP, chroniąc przed globalnym zagłodzeniem płaszczyzny danych.'
      },
      {
        term: 'Odciążenie sesji (Hardware / FPGA Offload)',
        detail: 'Na platformach sprzętowych (PA-3400/5400/7000) ustalone sesje bez deszyfrowania/CTD są odciążane do sprzętu/FPGA, odciążając rdzenie DP CPU. Wyłączenie offload lub wymuszenie ciężkiego Content-ID/SSL decrypt utrzymuje pakiety na DP CPU.'
      },
      {
        term: 'Delty liczników globalnych (`filter delta yes`)',
        detail: 'Liczniki skumulowane mylą podczas triażu; zawsze czyść lub używaj `show counter global filter delta yes` w oknie 5–10 sekund, aby wyizolować aktywne odrzucenia (`flow_rcv_dot1q_tag_err`, `pkt_alloc_err`, `dp_ring_full`).'
      }
    ],
    architectureDetails: [
      '5-minutowe średnie SNMP ukrywają mikrobursty: 10-sekundowy skok kopii zapasowej lub DDoS może wysycić Packet Buffers (do 85–100%) i zgubić pakiety głosowe/ERP, podczas gdy `show running resource-monitor minute` uśrednia się do 20%. Zawsze sprawdzaj `show running resource-monitor second last 60`.',
      'Sygnatura Descriptor vs Buffer: wysoki PPS pakietów 64-bajtowych (np. amplifikacja DNS/NTP lub flood SYN małymi pakietami) wyczerpuje Packet Descriptors (`packet descriptor` > 80%), zanim zapełnią się Packet Buffers. Odwrotnie, duże serie pakietów TCP 1500B na przeciążonym wyjściu 1G najpierw wyczerpują Packet Buffers.',
      'Wąskie gardło pojedynczego rdzenia DP: sprawdź użycie per rdzeń DP (`show running resource-monitor second last 10` pokazuje osobne wiersze rdzeni `dp0`). Jeśli Core 3 ma 99%, a Cores 0–2 po 15%, szukaj jednego przepływu-słonia (np. dużego tunelu IPsec/GRE lub nieodciążonego strumienia kopii zapasowej) haszującego na Core 3.',
      'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie uruchamiaj `debug dataplane packet-diag set capture` bez ścisłego filtra IP/portu (`debug dataplane packet-diag set filter`) na obciążonej zaporze produkcyjnej — niefiltrowane przechwytywanie i logowanie zużywają dodatkowe DP CPU i mogą pogłębić trwające wyczerpanie zasobów.',
      'Deterministyczne wycofanie: jeśli nowo włączona reguła SSL Decryption lub ciężki Security Profile (WildFire/Vulnerability/File Blocking) wpędziły DP CPU w wyczerpanie, wyłącz lub zawęź tę konkretną regułę Security/Decryption i wykonaj commit; unikaj globalnego wyłączania Zone Protection lub Packet Buffer Protection podczas aktywnego floodu.'
    ],
    cliTitles: [
      'Nieinwazyjne polecenia triażu CPU płaszczyzny danych, buforów i deskryptorów',
      'Celowana inspekcja liczników flow-basic i odciążenia sesji'
    ],
    troubleshooting: [
      {
        symptom: 'Użytkownicy zgłaszają okresową utratę pakietów i skoki opóźnień, a 5-minutowe wykresy CPU pokazują <35%',
        causes: [
          'Subminutowe mikrobursty wysycały Packet Buffers lub Packet Descriptors i wracały do normy przed 5-minutowym odpytaniem SNMP.',
          'Pojedynczy rdzeń DP CPU osiągał 100% przez jeden nieodciążony przepływ-słonia (np. dużą replikację deszyfrowaną SSL), podczas gdy pozostałe rdzenie DP były bezczynne.'
        ],
        resolution: [
          'Uruchom `show running resource-monitor second last 60` w trakcie okna zdarzenia, aby sprawdzić szczyty per rdzeń CPU, `packet buffer` i `packet descriptor`.',
          'Skoreluj znaczniki czasu szczytów z `show counter global filter delta yes severity drop` oraz `show session info`, aby zidentyfikować winny przepływ lub wąskie gardło wyjściowe.'
        ]
      },
      {
        symptom: 'Nowe sesje kończą się błędem `pkt_alloc_err` lub Packet Buffer Protection wchodzi w stan `Block`',
        causes: [
          'DDoS/flood lub błędnie działający wewnętrzny skaner utrzymujący tysiące półotwartych sesji i zużywający bufory/deskryptory DP.',
          'Asymetryczny lub przeciążony interfejs wyjściowy blokujący kolejki nadawcze DP.'
        ],
        resolution: [
          'Uruchom `show running packet-buffer-protection`, aby wskazać źródłowy IP/strefę zużywającą najwięcej buforów.',
          'Zweryfikuj działanie Zone Protection (SYN flood RED/SYN Cookies) w niezaufanych strefach wejściowych i ogranicz lub zablokuj problematyczne źródło.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Jak odróżnić wyczerpanie Packet Buffer od wyczerpania Packet Descriptor w PAN-OS?',
        a: 'Packet Buffers przechowują bajty ładunku pakietu, więc serie dużych pakietów trafiające na wolne łącze wyjściowe lub kolejki retransmisji TCP zapełniają Packet Buffers jako pierwsze. Packet Descriptors to stałej wielkości wskaźniki metadanych na pakiet, dlatego powodzie małych pakietów o wysokim PPS (np. 64-bajtowe floody UDP/SYN) wyczerpują Packet Descriptors zanim Packet Buffers osiągną wysokie użycie.'
      },
      {
        q: 'Dlaczego zagregowane Dataplane CPU może wskazywać 30%, podczas gdy ruch jest aktywnie odrzucany?',
        a: 'Pojedynczy przepływ o wysokiej przepływności (taki jak nieodciążony tunel IPsec lub deszyfrowany SSL strumień replikacji) haszuje do jednego rdzenia DP CPU. Ten jeden rdzeń może osiągnąć 100% i gubić pakiety, podczas gdy pozostałe rdzenie DP są lekko obciążone, przez co średnia dla urządzenia wygląda na niską.'
      },
      {
        q: 'Dlaczego podczas incydentu `show counter global filter delta yes` jest lepsze od zwykłego `show counter global`?',
        a: 'Zwykłe `show counter global` wyświetla liczniki skumulowane od ostatniego restartu, mieszając stare historyczne odrzucenia z bieżącą awarią. Dodanie `filter delta yes` pokazuje wyłącznie liczniki, które wzrosły od poprzedniego wywołania, natychmiast izolując aktywne przyczyny strat.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Korelacja sekundowych migawek Resource-Monitor z deltami liczników globalnych',
      objectives: [
        'Czytać i interpretować `show running resource-monitor second last 30` dla rdzeni DP, buforów i deskryptorów.',
        'Przećwiczyć bezpieczne zbieranie delt liczników (`show counter global filter delta yes severity drop`) bez włączania niefiltrowanego przechwytywania pakietów.'
      ],
      steps: [
        'Uruchom `show running resource-monitor second last 30` na laboratoryjnej zaporze PAN-OS i zapisz bazowe wartości procentowe DP CPU, `packet buffer` i `packet descriptor`.',
        'Uruchom `show counter global filter delta yes severity drop` dwukrotnie w odstępie 10 sekund, aby ustalić czystą zerową linię bazową.',
        'Wygeneruj kontrolowany, autoryzowany strumień testowy (np. `iperf3` lub pętlę `curl`) i porównaj DP CPU per rdzeń ze średnim CPU.',
        'Udokumentuj dokładne kroki wycofania na wypadek, gdyby testowy Security Profile lub reguła Decryption podniosły DP CPU powyżej 80%.'
      ]
    }
  });

  // ===========================================================================
  // PALO ALTO 4: pan-expedition-hw-refresh
  // ===========================================================================
  reg('uk', 'palo-alto', 'pan-expedition-hw-refresh', {
    title: 'Міграція PAN-OS (після Expedition EOL), Policy Optimizer та відкат при заміні обладнання',
    overview: 'Інструмент Palo Alto Expedition (1.x/2.x) досяг End of Life (EOL) у січні 2025 року. Сучасні міграції 2026–2027 зі старих міжмережевих екранів (Cisco ASA/FTD, Check Point, FortiGate) або заміна обладнання PA-3200/5200 на PA-3400/5400 поєднують структурований XML/API або Strata Cloud Manager, нативний Policy Optimizer для переходу на App-ID, узгодження Master Key і детермінований відкат.',
    keyConcepts: [
      {
        term: 'Інструментарій міграції після Expedition EOL (січень 2025)',
        detail: 'Expedition 1.x/2.x знято з підтримки TAC у січні 2025 року. Натомість використовують валідовану нормалізацію об’єктів через XML/API (або Strata Cloud Manager CLARA для хмарних політик / Professional Services) у поєднанні з нативним PAN-OS/Panorama Policy Optimizer.'
      },
      {
        term: 'Перехід від портових правил до App-ID',
        detail: 'Мігровані правила починаються як портові/сервісні (`application: any`, `service: TCP/443`). Ніколи не перемикайте сотні правил на суворий `application-default` у ніч переходу без попереднього аналізу журналів у Policy Optimizer.'
      },
      {
        term: 'Відповідність інтерфейсів і Master Key при заміні обладнання',
        detail: 'Перехід із PA-3200 на PA-3400 змінює іменування інтерфейсів/щільність SFP+ і вимагає збігу Master Key (`request system master-key`) перед імпортом зашифрованого Device State або шаблонів Panorama.'
      },
      {
        term: 'Узгодження динамічних оновлень та версій контенту',
        detail: 'Цільове обладнання має мати рівну або новішу версію контенту Apps & Threats / Antivirus / WildFire перед імпортом XML/Device State, інакше commit завершиться помилкою невідомих App-ID/Threat ID.'
      },
      {
        term: 'Поетапне переключення та детермінований відкат',
        detail: 'Тримайте старе обладнання увімкненим із вимкненими інтерфейсами (або вимкненими портами на суміжному комутаторі) під час вікна обслуговування, щоб відкат був одним перемиканням кабелю/port-channel замість аварійного перезбирання XML.'
      }
    ],
    architectureDetails: [
      'Гігієна конфігурації перед імпортом: перед завантаженням XML або Device State у Panorama/PAN-OS видаліть невикористані/затінені об’єкти, об’єднайте дублікати та перевірте порядок правил NAT — адже старі вендори (наприклад, ASA object NAT проти twice-NAT) оцінюють NAT інакше, ніж перше співпадіння в політиці NAT PAN-OS.',
      'Оновлення обладнання через Panorama проти автономного Device State: якщо керується Panorama, створіть новий Template Stack для нової моделі (наприклад, `PA-5410`), клонуйте Device Group і попередньо підготуйте нові фаєрволи на стенді. Якщо автономно — експортуйте `Device State` (містить локальні сертифікати/ключі + робочу конфігурацію), переприв’яжіть інтерфейси/HA у XML та імпортуйте.',
      'Пастка Master Key: якщо новий фаєрвол має інший Master Key, ніж початковий, зашифровані паролі (IPsec PSK, BGP MD5, секрети RADIUS, приватні ключі) не розшифруються після імпорту XML. Завжди узгоджуйте Master Key або вводьте секрети повторно до переходу.',
      'Передумова та попередження про ризик: ніколи не виводьте з експлуатації та не стирайте старий фаєрвол під час вікна переходу, і ніколи не виконуйте одночасний мажорний стрибок версії PAN-OS + заміну обладнання без стендової перевірки `commit validate` на цільовому пристрої.',
      'Детермінований відкат: 1) вимкніть порти площини даних на новому фаєрволі (або вимкніть його port-channel на комутаторі); 2) знову увімкніть порти старого фаєрволу на комутаторі; 3) очистьте таблиці ARP/MAC на суміжних комутаторах ядра (`clear arp`, `clear mac address-table`) та перевірте збіжність BGP/IPsec.'
    ],
    cliTitles: [
      'Передперехідна перевірка заміни обладнання та узгодження Master Key',
      'Команди контрольного списку верифікації переходу та відкату'
    ],
    troubleshooting: [
      {
        symptom: 'Commit завершується помилкою на новому PA-3400/5400 після імпорту Device State або мігрованого XML',
        causes: [
          'На цільовому фаєрволі встановлено старішу версію контенту Apps & Threats, ніж у вихідній конфігурації, що викликає помилки `unknown application`.',
          'Невідповідність імен інтерфейсів (наприклад, `ethernet1/21` на старому шасі проти 16-портового нового шасі) або Master Key.'
        ],
        resolution: [
          'Завантажте та встановіть найновіше динамічне оновлення Apps & Threats на новому фаєрволі через MGT перед імпортом конфігурації.',
          'Переприв’яжіть посилання на інтерфейси в XML і запустіть `commit validate` на тестовому стенді до вікна обслуговування.'
        ]
      },
      {
        symptom: 'Переключення завершено і BGP встановлюється, але тунелі IPsec або автентифікація RADIUS не працюють на новому обладнанні',
        causes: [
          'Невідповідність Master Key пошкодила імпортовані IPsec Pre-Shared Keys та секрети RADIUS/TACACS+.',
          'Кеш ARP провайдера/піра досі вказує на MAC-адресу старого фаєрволу (відсутній gratuitous ARP або віртуальний MAC).'
        ],
        resolution: [
          'Повторно введіть уражений IPsec PSK / секрет RADIUS або узгодьте Master Key і виконайте re-commit.',
          'Надішліть gratuitous ARP (`test arp gratuitous ...`) або очистьте ARP на вищестоящому маршрутизаторі/комутаторі.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Чому в ніч переходу варто залишати мігровані правила портовими перед увімкненням App-ID (і чому Expedition більше не рекомендований)?',
        a: 'Старі фаєрволи не розрізняють підзастосунки (наприклад, `ssl` проти `web-browsing` чи `ms-office365`), тому сліпе увімкнення `application-default` ламає нестандартні сервіси. До того ж Palo Alto Expedition досяг End of Life у січні 2025 року. Спершу перенесіть чисті портові правила, зберіть логи та виконайте перехід на App-ID нативно через PAN-OS/Panorama Policy Optimizer.'
      },
      {
        q: 'Що відбудеться, якщо імпортувати XML-конфігурацію PAN-OS на новий фаєрвол з іншим Master Key?',
        a: 'Усі зашифровані секрети (IPsec PSK, ключі BGP MD5, паролі прив’язки RADIUS/LDAP, парольні фрази приватних ключів) не розшифруються на цільовому фаєрволі, тихо ламаючи VPN та автентифікацію, навіть якщо сам commit пройде успішно.'
      },
      {
        q: 'Як спроєктувати 15-хвилинний детермінований відкат для заміни апаратного забезпечення ядрового фаєрволу?',
        a: 'Попередньо підготуйте та перевірте `commit validate` для нової пари HA офлайн на стенді, тримайте стару пару HA увімкненою та підключеною до виділених портів комутатора, і виконуйте перехід через увімкнення/вимкнення port-channel/VLAN на комутаторі. Якщо приймальні тести не пройдені, вимкніть порти нового фаєрволу, увімкніть старі порти та очистьте таблиці ARP/MAC.'
      }
    ],
    labExercise: {
      title: 'Лабораторія: Відпрацювання експорту конфігурації, перевірки контенту та Commit Validate',
      objectives: [
        'Перевірити відповідність контенту/ПЗ PAN-OS та виконати `commit validate` на підготовленій конфігурації-кандидаті.',
        'Відпрацювати детермінований відкат шляхом повернення до збереженого іменованого знімка конфігурації.'
      ],
      steps: [
        'Збережіть базовий знімок (`save config to baseline-pre-refresh.xml`) на лабораторному фаєрволі.',
        'Перегляньте `show system info`, щоб зафіксувати версію PAN-OS, версію App-ID та версію Threat.',
        'Імпортуйте очищений лабораторний XML-фрагмент (або додайте тестове правило/інтерфейс) та виконайте `commit validate` для виявлення помилок схеми/посилань без активації.',
        'Завантажте `baseline-pre-refresh.xml` та виконайте commit для підтвердження чистого детермінованого відкату.'
      ]
    }
  });

  reg('pl', 'palo-alto', 'pan-expedition-hw-refresh', {
    title: 'Migracja PAN-OS (po Expedition EOL), Policy Optimizer i wycofanie przy wymianie sprzętu',
    overview: 'Narzędzie Palo Alto Expedition (1.x/2.x) osiągnęło End of Life (EOL) w styczniu 2025 roku. Współczesne migracje 2026–2027 ze starszych zapór (Cisco ASA/FTD, Check Point, FortiGate) oraz wymiana sprzętu (PA-3200/5200 na PA-3400/5400) wykorzystują uporządkowany import XML/API lub Strata Cloud Manager, natywny Policy Optimizer do konwersji App-ID, spójność Master Key i deterministyczne wycofanie zmian.',
    keyConcepts: [
      {
        term: 'Narzędzia migracyjne po Expedition EOL (styczeń 2025)',
        detail: 'Expedition 1.x/2.x nie są wspierane przez TAC od stycznia 2025 roku. Obecnie stosuje się zweryfikowaną normalizację obiektów przez XML/API (lub Strata Cloud Manager CLARA dla chmurowych zapór / Professional Services) w połączeniu z natywnym PAN-OS/Panorama Policy Optimizer.'
      },
      {
        term: 'Przejście z reguł portowych na App-ID',
        detail: 'Migrowane reguły zaczynają jako oparte na portach/usługach (`application: any`, `service: TCP/443`). Nigdy nie przełączaj setek reguł na ścisłe `application-default` w noc przełączenia bez uprzedniej analizy logów w Policy Optimizer.'
      },
      {
        term: 'Zgodność interfejsów i Master Key przy wymianie sprzętu',
        detail: 'Przejście z PA-3200 na PA-3400 zmienia nazewnictwo interfejsów/gęstość SFP+ i wymaga zgodnego Master Key (`request system master-key`) przed importem zaszyfrowanego Device State lub szablonów Panoramy.'
      },
      {
        term: 'Wyrównanie aktualizacji dynamicznych i wersji treści',
        detail: 'Sprzęt docelowy musi posiadać równą lub nowszą wersję treści Apps & Threats / Antivirus / WildFire przed importem XML/Device State, w przeciwnym razie commit zakończy się błędem nieznanych App-ID/Threat ID.'
      },
      {
        term: 'Etapowe przełączenie i deterministyczne wycofanie',
        detail: 'Utrzymuj stary sprzęt włączony z wyłączonymi interfejsami (lub wyłączonymi portami na sąsiednim przełączniku) podczas okna serwisowego, aby wycofanie było jednym przełączeniem kabla/port-channel zamiast awaryjnego przebudowywania XML.'
      }
    ],
    architectureDetails: [
      'Higiena konfiguracji przed importem: przed załadowaniem XML lub Device State do Panoramy/PAN-OS usuń nieużywane/zasłonięte obiekty, scal duplikaty grup adresowych i zweryfikuj kolejność reguł NAT — starsi dostawcy (np. ASA object NAT vs twice-NAT) ewaluują NAT inaczej niż polityka pierwszego dopasowania NAT w PAN-OS.',
      'Wymiana sprzętu przez Panoramę vs samodzielny Device State: przy zarządzaniu z Panoramy utwórz nowy Template Stack dla nowego modelu (np. `PA-5410`), sklonuj Device Group i wstępnie przygotuj nowe zapory na stanowisku testowym. W trybie samodzielnym wyeksportuj `Device State` (zawiera lokalne certyfikaty/klucze + bieżącą konfigurację), przemapuj interfejsy/HA w XML i zaimportuj.',
      'Pułapka Master Key: jeśli zapora zastępcza ma inny Master Key niż zapora źródłowa, zaszyfrowane hasła (IPsec PSK, BGP MD5, sekrety RADIUS, klucze prywatne) nie odszyfrują się po imporcie XML. Zawsze wyrównaj Master Key lub wprowadź sekrety ponownie przed przełączeniem.',
      'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wycofuj z eksploatacji ani nie czyść starej zapory w trakcie okna przełączenia i nigdy nie wykonuj jednoczesnego dużego skoku wersji PAN-OS + wymiany sprzętu bez przetestowania `commit validate` na sprzęcie docelowym.',
      'Deterministyczne wycofanie: 1) wyłącz porty płaszczyzny danych na nowej zaporze (lub wyłącz jej port-channel na przełączniku); 2) ponownie włącz porty starej zapory na przełączniku; 3) wyczyść tablice ARP/MAC na sąsiednich przełącznikach rdzeniowych (`clear arp`, `clear mac address-table`) i zweryfikuj zbieżność BGP/IPsec.'
    ],
    cliTitles: [
      'Walidacja przed przełączeniem sprzętu i wyrównanie Master Key',
      'Polecenia listy kontrolnej weryfikacji przełączenia i wycofania'
    ],
    troubleshooting: [
      {
        symptom: 'Commit zawodzi na nowym PA-3400/5400 po imporcie Device State lub zmigrowanego XML',
        causes: [
          'Zapora docelowa ma starszą wersję treści Apps & Threats niż konfiguracja źródłowa, co powoduje błędy `unknown application`.',
          'Niezgodność nazw interfejsów (np. `ethernet1/21` na starym urządzeniu vs 16-portowe nowe urządzenie) lub niezgodność Master Key.'
        ],
        resolution: [
          'Pobierz i zainstaluj najnowszą aktualizację dynamiczną Apps & Threats na zaporze zastępczej przez MGT przed importem konfiguracji.',
          'Przemapuj odwołania do interfejsów w XML i uruchom `commit validate` na stanowisku testowym przed oknem serwisowym.'
        ]
      },
      {
        symptom: 'Przełączenie kończy się i BGP wstaje, ale tunele IPsec lub uwierzytelnianie RADIUS nie działają na nowym sprzęcie',
        causes: [
          'Niezgodność Master Key uszkodziła zaimportowane klucze IPsec Pre-Shared Keys oraz sekrety RADIUS/TACACS+.',
          'Pamięć podręczna ARP operatora/peera nadal wskazuje adres MAC starej zapory (brak gratuitous ARP lub wirtualnego MAC).'
        ],
        resolution: [
          'Wprowadź ponownie uszkodzony IPsec PSK / sekret RADIUS lub wyrównaj Master Key i wykonaj re-commit.',
          'Wyślij gratuitous ARP (`test arp gratuitous ...`) lub wyczyść ARP na nadrzędnym routerze/przełączniku.'
        ]
      }
    ],
    interviewQA: [
      {
        q: 'Dlaczego w noc przełączenia należy utrzymać migrowane reguły jako portowe przed włączeniem ścisłego App-ID (i dlaczego Expedition nie jest już zalecane)?',
        a: 'Starsze zapory nie rozróżniają podaplikacji (np. `ssl` vs `web-browsing` czy `ms-office365`), więc ślepe włączenie `application-default` zablokuje niestandardowe usługi. Ponadto Palo Alto Expedition osiągnęło EOL w styczniu 2025 roku. Najpierw przenieś czyste reguły portowe, zbierz logi i wykonaj migrację do App-ID natywnie przez PAN-OS/Panorama Policy Optimizer.'
      },
      {
        q: 'Co się stanie, jeśli zaimportujesz konfigurację XML PAN-OS na nową zaporę z innym Master Key?',
        a: 'Wszystkie zaszyfrowane sekrety (IPsec PSK, klucze BGP MD5, hasła powiązań RADIUS/LDAP, hasła kluczy prywatnych) nie odszyfrują się na zaporze docelowej, po cichu psując VPN-y i uwierzytelnianie, nawet jeśli sam commit zakończy się sukcesem.'
      },
      {
        q: 'Jak zaprojektować 15-minutowe deterministyczne wycofanie dla wymiany sprzętu zapory rdzeniowej?',
        a: 'Przygotuj wstępnie i zweryfikuj `commit validate` dla nowej pary HA offline na stanowisku testowym, utrzymuj starą parę HA włączoną i podłączoną do dedykowanych portów przełącznika oraz przełączaj ruch przez włączanie/wyłączanie port-channel/VLAN na przełączniku. Jeśli testy odbiorowe zawiodą, wyłącz porty nowej zapory, włącz stare porty i wyczyść tablice ARP/MAC.'
      }
    ],
    labExercise: {
      title: 'Laboratorium: Przećwiczenie eksportu konfiguracji, kontroli spójności treści i Commit Validate',
      objectives: [
        'Zweryfikować spójność treści/oprogramowania PAN-OS i uruchomić `commit validate` na przygotowanej konfiguracji kandydującej.',
        'Przećwiczyć deterministyczne wycofanie przez powrót do zapisanej nazwanej migawki konfiguracji.'
      ],
      steps: [
        'Zapisz migawkę bazową (`save config to baseline-pre-refresh.xml`) na zaporze laboratoryjnej.',
        'Sprawdź `show system info`, aby zapisać wersję PAN-OS, wersję App-ID oraz wersję Threat.',
        'Zaimportuj oczyszczony fragment XML (lub dodaj testową regułę/interfejs) i uruchom `commit validate`, aby wykryć błędy schematu/odwołań bez aktywacji.',
        'Wczytaj `baseline-pre-refresh.xml` i wykonaj commit, aby potwierdzić czyste deterministyczne wycofanie.'
      ]
    }
  });
})();
