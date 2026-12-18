// Complete UK / PL localization overlays for Batch 5C.1 Cisco ISE / NAC / 802.1X / TrustSec Troubleshooting Simulator Scenarios #116-#125 (Part 3).
// Preserves canonical CLI commands, simulated evidence outputs, protocol names, and Cisco IOS-XE / ISE terms in English.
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

  // 116. nac-sim-cts-cmd-strip
  reg(
    'nac-sim-cts-cmd-strip',
    {
      title: 'TrustSec SGT падає до Unknown (`0`) на магістральному транку розподілу через відсутність `cts manual -> propagate sgt`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco TrustSec IOS-XE 17.12 / Inline SGT Tagging',
      stage1: {
        ticketSummary:
          'Користувачі на `C9300-ACC-11` (`10.20.11.11`) успішно проходять автентифікацію EAP-TLS і локально на комутаторі доступу отримують `SGT 10 (Employees)`. Проте коли трафік досягає `C9500-CORE` (`10.10.0.1`) або точки застосування SGACL у ЦОД, пакети приходять із тегом **`SGT 0 (Unknown)`** і блокуються під час звернення до внутрішніх фінансових баз даних (`SGT 40`).',
        reportedTopology:
          'Ноутбук співробітника (`SGT 10`) -> `C9300-ACC-11` (`Te1/1/1`) -> `C9300-DIST-01` (`Te1/0/1` вхідний, `Po10` вихідний) -> `C9500-CORE` -> точка контролю SGACL у ЦОД.',
        initialConstraints:
          'Залишайте активним застосування TrustSec SGACL (`SGT 10 -> SGT 40`) на `C9500-CORE`; не обходьте правила заборони `SGT 0 -> SGT 40`.'
      },
      stage2Probes: {
        'nac116-probe-cts-int': {
          label: 'Перевірити `show cts interface` і вбудовану (inline) передачу SGT на кожному транковому переході (`ACC -> DIST -> CORE`)',
          analysis:
            'Високосигнальний доказ: Inline TrustSec вставляє 6-байтовий L2-заголовок **Cisco MetaData (`CMD`, EtherType `0x8909`)**, що переносить вихідний `SGT`. Оскільки на транкових інтерфейсах `C9300-DIST-01` (`Te1/0/1` і `Po10`) відсутня конфігурація `cts manual -> propagate sgt`, `C9300-DIST-01` ігнорує/відкидає тег CMD на вході та передає звичайні нетеґовані кадри 802.1Q у `Po10`, скидаючи `SGT 10` до `0 (Unknown)`!'
        },
        'nac116-probe-sgacl-counters': {
          label: 'Перевірити `show cts role-based counters` на `C9500-CORE`',
          analysis:
            'Високосигнальне підтвердження: жоден пакет `SGT 10 -> SGT 40` не доходить до `C9500-CORE`; увесь трафік із Будівлі 11 потрапляє у лічильник `0 (Unknown) -> 40` і відкидається апаратним SGACL.'
        },
        'nac116-probe-ise-sgt': {
          label: 'Перевірити ISE Live Logs і матрицю TrustSec (`SGT 10 -> SGT 40`)',
          analysis:
            'Марна проба (+6 хв MTTR): ISE уже коректно призначив `SGT 10` для `C9300-ACC-11` і передав правильну SGACL `10 -> 40`; тег зникає саме на проміжних L2-транках.'
        },
        'nac116-probe-dacl': {
          label: 'Перевірити dACL на порту доступу `C9300-ACC-11`',
          analysis:
            'Марна проба (+7 хв MTTR): `C9300-ACC-11` уже локально маркує вхідні кадри тегом `SGT 10`.'
        }
      },
      stage3Hypotheses: {
        'nac116-hyp-1': {
          label: 'Проміжний комутатор `C9300-DIST-01` не має `cts manual -> propagate sgt` на транках до доступу (`Te1/0/1`) і ядра (`Po10`), через що зрізається вбудований заголовок SGT CMD (`0x8909`), і пакети доходять до `C9500-CORE` як `SGT 0`.',
          feedback:
            'Підтверджено доказами Етапу 2: `show cts interface` на `C9300-DIST-01` показує `CTS Status: DISABLED`, тоді як `C9500-CORE` фіксує `1840 HW-Denied` для `SGT 0 -> SGT 40`.'
        },
        'nac116-hyp-2': {
          label: '`C9500-CORE` не завантажив SGACL `10 -> 40` із Cisco ISE.',
          feedback:
            'Спростовано: `show cts role-based counters` показує `0` пакетів, що будь-коли надійшли з `SGT 10`; усі надійшли з `SGT 0`.'
        },
        'nac116-hyp-3': {
          label: 'ISE не надіслав `SGT 10` у відповіді RADIUS `Access-Accept`.',
          feedback:
            'Спростовано: `show authentication sessions` на `C9300-ACC-11` підтверджує `SGT: 10-Employees`, а `Te1/1/1` надсилає кадри CMD `0x8909`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac116-act-safe': {
            label: 'Налаштуйте `cts manual -> propagate sgt` з ОБОХ боків кожного L2/L3 TrustSec транкового переходу (`C9300-ACC-11 Te1/1/1` <-> `C9300-DIST-01 Te1/0/1` ТА `C9300-DIST-01 Po10` <-> `C9500-CORE Po10`, перевіривши, що MTU каналу вміщує 6-байтовий заголовок CMD `>= 1506B` / jumbo `9100B`), а якщо на іншому маршруті стоїть не-CTS L2-комутатор — розгорніть **SXP (`TCP/64999`)** як резервний механізм.',
            feedback:
              'Правильне детерміністичне рішення: відновлює наскрізне апаратне поширення тегу CMD (`0x8909`) SGT від порту доступу до точки застосування SGACL у ядрі.'
          },
          'nac116-act-permit-sgt0': {
            label: 'Додати правило SGACL, що дозволяє `SGT 0 (Unknown) -> SGT 40 (Finance)` на `C9500-CORE`.',
            feedback:
              'Порушує обмеження і руйнує Zero Trust: пропускає нетеґовані та неавтентифіковані хости до фінансових серверів.'
          },
          'nac116-act-remove-sgacl': {
            label: 'Глобально вимкнути `cts role-based enforcement` на `C9500-CORE`.',
            feedback:
              'Порушує обмеження: вимикає всю мікросегментацію TrustSec SGT у ядрі мережі.'
          }
        },
        preconditions: [
          'Переконайтеся, що кожен комутатор на транковому шляху апаратно підтримує TrustSec inline CMD (`0x8909`) (ліцензія `C9200`/`C9300`/`C9500`/`C9600` Network Advantage / DNA Advantage).',
          'Застосовуйте `cts manual` одночасно з ОБОХ сторін каналу — якщо лише одна сторона надсилає заголовки CMD `0x8909` сусіду без CTS, такий сусід відкидає кадри EtherType `0x8909`!'
        ],
        riskWarning:
          'Увімкнення `cts manual -> propagate sgt` лише на ОДНІЙ стороні транку змусить сусіда без CTS одразу відкидати кадри CMD `0x8909`! Завжди симетрично вмикайте `cts manual -> propagate sgt` з обох кінців під час узгодженого вікна змін.',
        preventionSummary:
          'Увімкніть `cts manual -> propagate sgt` однаково на кожному кампусному транку та міжкомутаторному каналі уздовж усього шляху TrustSec (ніколи не залишаючи застарілі не-CTS L2-комутатори всередині тракту, де зрізаються кадри CMD `0x8909`).'
      }
    },
    {
      title: 'TrustSec SGT spada do Unknown (`0`) na łączu trunk warstwy dystrybucyjnej przez brak `cts manual -> propagate sgt`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco TrustSec IOS-XE 17.12 / Inline SGT Tagging',
      stage1: {
        ticketSummary:
          'Użytkownicy na `C9300-ACC-11` (`10.20.11.11`) uwierzytelniają się poprawnie przez EAP-TLS i lokalnie na przełączniku dostępowym otrzymują `SGT 10 (Employees)`. Jednak gdy ruch dociera do `C9500-CORE` (`10.10.0.1`) lub punktu egzekwowania SGACL w Data Center, pakiety przychodzą z tagiem **`SGT 0 (Unknown)`** i są blokowane przed wewnętrznymi bazami finansowymi (`SGT 40`).',
        reportedTopology:
          'Laptop pracownika (`SGT 10`) -> `C9300-ACC-11` (`Te1/1/1`) -> `C9300-DIST-01` (`Te1/0/1` wejście, `Po10` wyjście) -> `C9500-CORE` -> egzekwowanie SGACL w DC.',
        initialConstraints:
          'Utrzymaj aktywne egzekwowanie TrustSec SGACL (`SGT 10 -> SGT 40`) na `C9500-CORE`; nie omijaj reguł blokujących `SGT 0 -> SGT 40`.'
      },
      stage2Probes: {
        'nac116-probe-cts-int': {
          label: 'Sprawdź `show cts interface` i propagację inline SGT na każdym przeskoku trunk (`ACC -> DIST -> CORE`)',
          analysis:
            'Kluczowy dowód: Inline TrustSec wstawia 6-bajtowy nagłówek L2 **Cisco MetaData (`CMD`, EtherType `0x8909`)** przenoszący źródłowy `SGT`. Ponieważ na interfejsach trunk `C9300-DIST-01` (`Te1/0/1` i `Po10`) brakuje `cts manual -> propagate sgt`, `C9300-DIST-01` odrzuca/ignoruje tag CMD na wejściu i wysyła zwykłe nieotagowane ramki 802.1Q na `Po10`, degradując `SGT 10` do `0 (Unknown)`!'
        },
        'nac116-probe-sgacl-counters': {
          label: 'Sprawdź `show cts role-based counters` na `C9500-CORE`',
          analysis:
            'Mocne potwierdzenie: zero pakietów `SGT 10 -> SGT 40` dociera do `C9500-CORE`; cały ruch z Budynku 11 wpada w `0 (Unknown) -> 40` i jest odrzucany przez sprzętowe SGACL.'
        },
        'nac116-probe-ise-sgt': {
          label: 'Sprawdź ISE Live Logs oraz macierz TrustSec (`SGT 10 -> SGT 40`)',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE już poprawnie przypisał `SGT 10` do `C9300-ACC-11` i dostarczył właściwe SGACL `10 -> 40`; tag ginie po drodze na łączach trunk L2.'
        },
        'nac116-probe-dacl': {
          label: 'Sprawdź dACL na porcie dostępowym `C9300-ACC-11`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): `C9300-ACC-11` już lokalnie znakuje ramki przychodzące tagiem `SGT 10`.'
        }
      },
      stage3Hypotheses: {
        'nac116-hyp-1': {
          label: 'Przełącznik pośredni `C9300-DIST-01` nie ma `cts manual -> propagate sgt` na łączach trunk od dostępu (`Te1/0/1`) oraz do rdzenia (`Po10`), przez co usuwa nagłówek inline CMD (`0x8909`) SGT i pakiety docierają do `C9500-CORE` jako `SGT 0`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show cts interface` na `C9300-DIST-01` pokazuje `CTS Status: DISABLED`, podczas gdy `C9500-CORE` loguje `1840 HW-Denied` dla `SGT 0 -> SGT 40`.'
        },
        'nac116-hyp-2': {
          label: '`C9500-CORE` nie pobrał reguły SGACL `10 -> 40` z ISE.',
          feedback:
            'Obalone: `show cts role-based counters` wykazuje `0` pakietów odebranych kiedykolwiek z `SGT 10`; wszystkie dotarły jako `SGT 0`.'
        },
        'nac116-hyp-3': {
          label: 'ISE nie wysłał `SGT 10` w komunikacie RADIUS `Access-Accept`.',
          feedback:
            'Obalone: `show authentication sessions` na `C9300-ACC-11` potwierdza `SGT: 10-Employees`, a `Te1/1/1` wysyła ramki CMD `0x8909`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac116-act-safe': {
            label: 'Skonfiguruj `cts manual -> propagate sgt` po OBU stronach każdego łącza trunk L2/L3 TrustSec (`C9300-ACC-11 Te1/1/1` <-> `C9300-DIST-01 Te1/0/1` ORAZ `C9300-DIST-01 Po10` <-> `C9500-CORE Po10`, weryfikując, że MTU łącza mieści 6-bajtowy nagłówek CMD `>= 1506B` / jumbo `9100B`), a jeśli na innej ścieżce stoi przełącznik L2 bez obsługi CTS — wdróż **SXP (`TCP/64999`)** jako fallback.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: przywraca sprzętową propagację inline CMD (`0x8909`) SGT end-to-end od portu dostępowego do punktu egzekwowania SGACL w rdzeniu.'
          },
          'nac116-act-permit-sgt0': {
            label: 'Dodaj regułę SGACL zezwalającą na `SGT 0 (Unknown) -> SGT 40 (Finance)` na `C9500-CORE`.',
            feedback:
              'Narusza ograniczenie i łamie Zero Trust: wpuszcza nieotagowane oraz nieuwierzytelnione hosty na serwery finansowe.'
          },
          'nac116-act-remove-sgacl': {
            label: 'Wyłącz globalnie `cts role-based enforcement` na `C9500-CORE`.',
            feedback:
              'Narusza ograniczenie: wyłącza całą mikrosegmentację TrustSec SGT w rdzeniu sieci.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy każdy przełącznik na trasie trunk obsługuje sprzętowo TrustSec inline CMD (`0x8909`) (licencja `C9200`/`C9300`/`C9500`/`C9600` Network Advantage / DNA Advantage).',
          'Stosuj `cts manual` jednocześnie po OBU stronach łącza — jeśli tylko jedna strona wysyła nagłówki CMD `0x8909` do sąsiada bez CTS, sąsiad bez CTS odrzuci te ramki EtherType `0x8909`!'
        ],
        riskWarning:
          'Włączenie `cts manual -> propagate sgt` tylko po JEDNEJ stronie łącza trunk powoduje natychmiastowe odrzucanie ramek CMD `0x8909` przez sąsiada bez CTS! Zawsze konfiguruj `cts manual -> propagate sgt` symetrycznie po obu końcach podczas skoordynowanego okna zmian.',
        preventionSummary:
          'Włącz `cts manual -> propagate sgt` spójnie na każdym kampusowym łączu trunk i połączeniu międzyprzełącznikowym wzdłuż ścieżki TrustSec (nigdy nie zostawiając starszych przełączników L2 bez CTS w torze, gdzie obcinane są ramki CMD `0x8909`).'
      }
    }
  );

  // 117. nac-sim-sxp-speaker-fail
  reg(
    'nac-sim-sxp-speaker-fail',
    {
      title: 'Невідповідність версії та пароля TrustSec SXP (`TCP/64999`) Speaker-Listener залишає міжмережевий екран із порожньою таблицею IP-SGT',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 / TrustSec SXP / Catalyst 9500 & NGFW',
      stage1: {
        ticketSummary:
          'Оскільки застаріле міське L2-кільце між Campus B і Data Center не здатне переносити вбудовані заголовки `0x8909` CMD SGT, команда розгорнула **SXP (`TCP/64999`)** від `ISE-PSN-01` (`10.50.10.11`) до `DC-CORE-C9500` (`10.10.0.1`) та Firepower NGFW. Проте `DC-CORE-C9500` показує нуль вивчених привʼязок IP-to-SGT, через що ламаються правила фаєрвола та SGACL для Campus B.',
        reportedTopology:
          'Кампус B (`C9300` -> `ISE-PSN-01` `10.50.10.11` SXP Speaker) -> Міжмережевий екран ЦОД (`10.50.10.1` -> `10.10.0.1`) -> `DC-CORE-C9500` (`10.10.0.1` SXP Listener).',
        initialConstraints:
          'Не замінюйте SXP статичними ручними привʼязками `/32` IP-to-SGT для динамічних DHCP-клієнтів і збережіть увімкнену автентифікацію SXP за паролем MD5.'
      },
      stage2Probes: {
        'nac117-probe-sxp-conn': {
          label: 'Перевірити `show cts sxp connections` і `show cts sxp sgt-map` на `DC-CORE-C9500` та вузли SXP у ISE',
          analysis:
            'Високосигнальний доказ: зʼєднання SXP між `ISE-PSN-01` (`10.50.10.11`) і `DC-CORE-C9500` (`10.10.0.1`) застрягло у стані **`PendingOn`** (`show cts sxp sgt-map` порожня!). Типові причини: блокування TCP `64999` на фаєрволі, розбіжність `TCP-AO`/MD5 `default password` або невідповідність версії SXP (`v4` проти `v1`).'
        },
        'nac117-probe-sxp-debug': {
          label: 'Перевірити налагодження/лічильники SXP і логи фаєрвола для `TCP 64999` (`10.50.10.11 <-> 10.10.0.1`)',
          analysis:
            'Високосигнальне підтвердження: TCP `64999` SYN/ACK не проходить перевірку опції **TCP MD5** через розбіжність пароля SXP (`cts sxp default password` проти пароля SXP-сусіда в ISE) ТА/АБО блокування версії SXP, через що сокет застрягає у `PendingOn` із нулем привʼязок IP-SGT!'
        },
        'nac117-probe-ise-inline': {
          label: 'Перевірити вбудований CMD `cts manual` на портах доступу Campus B',
          analysis:
            'Марна проба (+6 хв MTTR): Campus B не може передавати inline CMD крізь застаріле L2-кільце metro (саме тому було обрано SXP), тож `TCP 64999` є цільовим транспортом.'
        },
        'nac117-probe-sgacl-policy': {
          label: 'Оновити завантаження політик TrustSec SGACL (`cts refresh policy`) на `DC-CORE-C9500`',
          analysis:
            'Марна проба (+7 хв MTTR): завантаження матриці політик використовує RADIUS PAC (`UDP 1812`), тоді як привʼязки IP-to-SGT надходять через SXP (`TCP 64999`).'
        }
      },
      stage3Hypotheses: {
        'nac117-hyp-1': {
          label: 'Сесія SXP (`TCP/64999`) Speaker-Listener між `ISE-PSN-01` і `DC-CORE-C9500` застрягла в `PendingOn` через невідповідність пароля MD5 SXP (помилка `TCP MD5`) та/або версії (`v4`), залишаючи `sgt-map` порожньою.',
          feedback:
            'Підтверджено доказами Етапу 2: `show cts sxp connections` показує `PendingOn`, `debug cts sxp` фіксує помилку TCP MD5/версії, а `sgt-map` містить 0 динамічних записів.'
        },
        'nac117-hyp-2': {
          label: 'ISE не вивчає IP-адреси клієнтів 802.1X, доки SXP не запущено також на комутаторах доступу.',
          feedback:
            'Спростовано: ISE отримує привʼязки IP-to-SGT через RADIUS Accounting (`Framed-IP-Address` із комутаторів доступу) і виступає центральним SXP Speaker безпосередньо до `DC-CORE-C9500`.'
        },
        'nac117-hyp-3': {
          label: 'SXP використовує `UDP 3799` CoA замість `TCP 64999`.',
          feedback:
            'Спростовано: специфікація RFC/Cisco SXP завжди використовує `TCP 64999`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac117-act-safe': {
            label: 'Синхронізуйте точний **SXP Password** (використовуючи `password default` або ключ на вузол ідентично в ISE `SXP Devices` та IOS-XE `cts sxp connection peer 10.50.10.11 password default ...`), узгодьте версію SXP `version 4` (із `cts sxp default source-ip 10.10.0.1`), переконайтеся, що `TCP/64999` дозволено двонаправлено на всіх транзитних фаєрволах без модифікації опцій TCP MD5 (вимкніть рандомізацію TCP sequence / видалення MD5 на фаєрволі для порту `64999`!), і перевірте стан `On` та заповнену `sgt-map`.',
            feedback:
              'Правильне детерміністичне рішення: встановлює автентифіковану синхронізацію SXP v4 (`TCP 64999`) і заповнює динамічні привʼязки IP-to-SGT на `DC-CORE-C9500`.'
          },
          'nac117-act-no-pwd': {
            label: 'Прибрати автентифікацію паролем SXP (`password none`) на всіх вузлах SXP назавжди.',
            feedback:
              'Порушує обмеження та послаблює безпеку: дозволяє підробленим вузлам `TCP 64999` інʼєктувати фіктивні привʼязки SGT (`SGT 40`) у комутатор ядра.'
          },
          'nac117-act-static-sgt': {
            label: 'Жорстко прописати статичні записи `cts role-based sgt-map` для підмереж користувачів Campus B.',
            feedback:
              'Порушує обмеження та ламає гранулярний NAC: змушує цілі спільні DHCP-підмережі використовувати один SGT замість розрізнення Employee, Contractor та Guest на рівні користувача.'
          }
        },
        preconditions: [
          'Переконайтеся, що `ip device tracking` і RADIUS `Accounting Start/Interim` (`Framed-IP-Address`) активні на комутаторах Campus B, аби ISE справді мав привʼязки IP-to-SGT для анонсування через SXP.',
          'Памʼятайте: багато stateful-фаєрволів (ASA/FTD/PAN-OS) відкидають TCP-пакети з опцією **TCP MD5 Signature Option (Kind 19)** або рандомізують ISN, що ламає MD5-автентифікацію SXP, доки для `TCP 64999` не вимкнено рандомізацію TCP sequence та дозволено опцію MD5!'
        ],
        riskWarning:
          'Остерігайтеся фаєрволів, які зрізають TCP Option 19 (MD5) або рандомізують порядкові номери TCP на `TCP 64999` — навіть за однакових паролів SXP з TCP MD5 ніколи не перейде у стан `On` крізь такий фаєрвол!',
        preventionSummary:
          'Стандартизуйте узгоджені `SXP version` (`v4`), спільний `SXP password`, детерміновані source IP та правила фаєрвола для `TCP/64999` між ISE PSN і слухачами Core/Firewall SXP, перевіряючи стан `On` у `show cts sxp connections`.'
      }
    },
    {
      title: 'Niezgodność wersji oraz hasła TrustSec SXP (`TCP/64999`) Speaker-Listener pozostawia zaporę sieciową z pustą tabelą IP-SGT',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 / TrustSec SXP / Catalyst 9500 & NGFW',
      stage1: {
        ticketSummary:
          'Ponieważ starszy pierścień L2 metro między Campus B a Data Center nie przenosi nagłówków inline `0x8909` CMD SGT, zespół wdrożył **SXP (`TCP/64999`)** z `ISE-PSN-01` (`10.50.10.11`) do `DC-CORE-C9500` (`10.10.0.1`) oraz Firepower NGFW. Mimo to `DC-CORE-C9500` pokazuje zero nauczonych mapowań IP-to-SGT, co psuje reguły zapory oraz SGACL dla Campus B.',
        reportedTopology:
          'Kampus B (`C9300` -> `ISE-PSN-01` `10.50.10.11` SXP Speaker) -> Zapora DC (`10.50.10.1` -> `10.10.0.1`) -> `DC-CORE-C9500` (`10.10.0.1` SXP Listener).',
        initialConstraints:
          'Nie zastępuj SXP statycznymi ręcznymi wpisami `/32` IP-to-SGT dla dynamicznych hostów DHCP i utrzymaj włączone uwierzytelnianie SXP hasłem MD5.'
      },
      stage2Probes: {
        'nac117-probe-sxp-conn': {
          label: 'Sprawdź `show cts sxp connections` oraz `show cts sxp sgt-map` na `DC-CORE-C9500` i peerów SXP w ISE',
          analysis:
            'Kluczowy dowód: połączenie SXP między `ISE-PSN-01` (`10.50.10.11`) a `DC-CORE-C9500` (`10.10.0.1`) utknęło w stanie **`PendingOn`** (tabela `show cts sxp sgt-map` jest pusta!). Typowe przyczyny to blokada TCP `64999` na zaporze, niezgodność `TCP-AO`/MD5 `default password` lub rozjazd wersji SXP (`v4` vs `v1`).'
        },
        'nac117-probe-sxp-debug': {
          label: 'Sprawdź debug/liczniki SXP i logi zapory dla `TCP 64999` (`10.50.10.11 <-> 10.10.0.1`)',
          analysis:
            'Mocne potwierdzenie: TCP `64999` SYN/ACK nie przechodzi weryfikacji opcji **TCP MD5** z powodu niezgodnego hasła SXP (`cts sxp default password` vs hasło SXP w ISE) ORAZ/LUB blokady wersji SXP, utrzymując gniazdo w `PendingOn` z zerową liczbą mapowań IP-SGT!'
        },
        'nac117-probe-ise-inline': {
          label: 'Zweryfikuj inline CMD `cts manual` na portach dostępowych Campus B',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): Campus B nie może uruchomić inline CMD przez starszy pierścień L2 metro (właśnie dlatego wybrano SXP); docelowym transportem jest SXP `TCP 64999`.'
        },
        'nac117-probe-sgacl-policy': {
          label: 'Odśwież pobieranie polityk TrustSec SGACL (`cts refresh policy`) na `DC-CORE-C9500`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): pobieranie macierzy polityk używa RADIUS PAC (`UDP 1812`), natomiast mapowania IP-to-SGT docierają przez SXP (`TCP 64999`).'
        }
      },
      stage3Hypotheses: {
        'nac117-hyp-1': {
          label: 'Sesja SXP (`TCP/64999`) Speaker-Listener między `ISE-PSN-01` i `DC-CORE-C9500` utknęła w `PendingOn` przez niezgodność hasła MD5 SXP (błąd `TCP MD5`) i/lub niezgodność wersji (`v4`), pozostawiając `sgt-map` pustą.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show cts sxp connections` pokazuje `PendingOn`, `debug cts sxp` sygnalizuje błąd TCP MD5/wersji, a `sgt-map` ma 0 dynamicznych wpisów.'
        },
        'nac117-hyp-2': {
          label: 'ISE nie poznaje adresów IP urządzeń 802.1X, dopóki SXP nie działa również na przełącznikach dostępowych.',
          feedback:
            'Obalone: ISE poznaje mapowania IP-to-SGT z RADIUS Accounting (`Framed-IP-Address` z przełączników dostępowych) i pełni rolę centralnego SXP Speakera bezpośrednio dla `DC-CORE-C9500`.'
        },
        'nac117-hyp-3': {
          label: 'SXP używa `UDP 3799` CoA zamiast `TCP 64999`.',
          feedback:
            'Obalone: specyfikacja RFC/Cisco SXP zawsze wykorzystuje `TCP 64999`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac117-act-safe': {
            label: 'Zsynchronizuj dokładne **SXP Password** (używając jawnie `password default` lub klucza na peera identycznie w ISE `SXP Devices` oraz IOS-XE `cts sxp connection peer 10.50.10.11 password default ...`), wyrównaj wersję SXP `version 4` (wraz z `cts sxp default source-ip 10.10.0.1`), upewnij się, że `TCP/64999` jest przepuszczany dwukierunkowo na zaporach tranzytowych bez modyfikowania opcji TCP MD5 (wyłącz randomizację sekwencji TCP / usuwanie MD5 dla portu `64999`!), i potwierdź stan `On` z zapełnioną `sgt-map`.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: czysto zestawia uwierzytelnioną synchronizację SXP v4 (`TCP 64999`) i zapełnia dynamiczne mapowania IP-to-SGT na `DC-CORE-C9500`.'
          },
          'nac117-act-no-pwd': {
            label: 'Usuń na stałe uwierzytelnianie hasłem SXP (`password none`) na wszystkich peerach SXP.',
            feedback:
              'Narusza ograniczenie i osłabia bezpieczeństwo: pozwala fałszywym peerom `TCP 64999` wstrzykiwać sfałszowane mapowania SGT (`SGT 40`) do przełącznika rdzeniowego.'
          },
          'nac117-act-static-sgt': {
            label: 'Wpisz na sztywno statyczne reguły `cts role-based sgt-map` dla podsieci użytkowników Campus B.',
            feedback:
              'Narusza ograniczenie i niszczy granularny NAC: wtłacza całe współdzielone podsieci DHCP do jednego SGT zamiast rozróżniać Employee vs Contractor vs Guest na poziomie użytkownika.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy `ip device tracking` oraz RADIUS `Accounting Start/Interim` (`Framed-IP-Address`) są aktywne na przełącznikach Campus B, aby ISE faktycznie posiadał mapowania IP-to-SGT do rozgłaszania przez SXP.',
          'Pamiętaj: wiele zapór stanowych (ASA/FTD/PAN-OS) odrzuca pakiety TCP z opcją **TCP MD5 Signature Option (Kind 19)** lub randomizuje numery ISN, zrywając uwierzytelnianie SXP MD5, dopóki na zaporze nie wyłączy się randomizacji sekwencji TCP i nie zezwoli na opcję MD5 dla `TCP 64999`!'
        ],
        riskWarning:
          'Uważaj na zapory sieciowe usuwające TCP Option 19 (MD5) lub randomizujące numery sekwencyjne TCP na `TCP 64999` — nawet przy identycznych hasłach sesja SXP z TCP MD5 nigdy nie przejdzie w stan `On` przez zaporę randomizującą sekwencje!',
        preventionSummary:
          'Standaryzuj zgodne `SXP version` (`v4`), wspólny `SXP password`, deterministyczne adresy źródłowe oraz reguły zapory dla `TCP/64999` między ISE PSN a listenerami SXP na Core/Firewall, weryfikując stan `On` w `show cts sxp connections`.'
      }
    }
  );

  // 118. nac-sim-sgacl-tcam-full
  reg(
    'nac-sim-sgacl-tcam-full',
    {
      title: 'Вичерпання апаратної памʼяті TCAM для SGACL / RBACL на Catalyst 9200L/9300 спричиняє дропи fail-closed і високе завантаження CPU',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9200L / 9300 IOS-XE 17.12 / TrustSec Hardware TCAM',
      stage1: {
        ticketSummary:
          'Після того як архітектор розширив корпоративну матрицю TrustSec у Cisco ISE з 12 SGT до 65 SGT із деталізованими багатопортовими SGACL (`~15 ACE` на комірку) та увімкнув `cts role-based enforcement` у всіх розподільчих шафах IDF, комутатори `C9200L-IDF4` почали випадково відкидати щойно автентифіковані сесії й давати піки CPU (шторм `FED` punt), тоді як `C9300X` працюють без збоїв.',
        reportedTopology:
          '`C9200L-48P` (UADP 2.0 Mini ASIC) і `C9300X` -> `C9500-CORE` -> `ISE-PSN-01` (матриця TrustSec розсилає повну політику 65x65 глобально).',
        initialConstraints:
          'Збережіть обовʼязкову сегментацію TrustSec SGACL у шафах IDF без вимкнення захисту доступу і без перевищення апаратних лімітів UADP 2.0 Mini.'
      },
      stage2Probes: {
        'nac118-probe-fed-tcam': {
          label: 'Перевірити `show platform hardware fed switch active fwd-asic resource tcam utilization` і системні журнали `%CTS` / `%ACL`',
          analysis:
            'Високосигнальний доказ: Catalyst `9200L` (UADP 2.0 Mini) має значно менший TCAM Security/RBACL (`~1.5K–2K` спільних записів), ніж `C9300` (`5K`) або `C9300X` (`18K`)! Завантаження нестиснутої матриці TrustSec 65x65 із багаторядковими SGACL вичерпало 100% апаратного TCAM на UADP 2.0 Mini (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)!'
        },
        'nac118-probe-sgt-downloaded': {
          label: 'Порівняти кількість локально активних SGT із завантаженими комірками матриці TrustSec на `C9200L-IDF4`',
          analysis:
            'Високосигнальне підтвердження: `C9200L-IDF4` обслуговує лише 4 локальні SGT (`10, 20, 30, 99`), проте завантажив **1,920 ACE** для 65 SGT (`Data Center`, `Cloud`, `Partner` SGT, яких у цій шафі IDF навіть немає!), вичерпавши апаратний TCAM.'
        },
        'nac118-probe-ise-livelogs': {
          label: 'Перевірити Cisco ISE RADIUS Live Logs для `C9200L-IDF4`',
          analysis:
            'Марна проба (+6 хв MTTR): ISE звітує про успішну автентифікацію; збій полягає у вичерпанні апаратного TCAM UADP 2.0 Mini на комутаторі `C9200L`.'
        },
        'nac118-probe-sxp': {
          label: 'Перевірити `show cts sxp connections` на `C9200L-IDF4`',
          analysis:
            'Марна проба (+7 хв MTTR): зʼєднання SXP не впало — першопричиною є переповнення Security ACL TCAM надлишковими правилами матриці SGACL (причому зайві записи SXP лише посилюють проблему!).'
        }
      },
      stage3Hypotheses: {
        'nac118-hyp-1': {
          label: 'Передача глобальної матриці TrustSec 65x65 із великою кількістю ACE на `C9200L-IDF4` вичерпала малий Security/RBACL TCAM чипа UADP 2.0 Mini (`100%`), спричинивши `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` і дропи fail-closed.',
          feedback:
            'Підтверджено доказами Етапу 2: `tcam utilization` показує `1536/1536 (100.0%)`, а `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` збігається із 1,920 завантаженими ACE матриці.'
        },
        'nac118-hyp-2': {
          label: 'У Catalyst 9200L IOS-XE 17.12 стався витік памʼяті в процесі `authd` RADIUS.',
          feedback:
            'Спростовано: `fman_fp_image` явно повідомив про неможливість програмування апаратного TCAM (`No hardware entries left`), а не про брак RAM чи памʼяті процесу RADIUS.'
        },
        'nac118-hyp-3': {
          label: 'Inline CMD (`0x8909`) MTU спричинив відкидання трафіку на висхідних каналах.',
          feedback:
            'Спростовано: комутатори `C9300X` у тому самому кампусі працюють коректно, тоді як `C9200L` явно досяг `100.0%` заповнення TCAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac118-act-safe': {
            label: 'Негайно оптимізуйте апаратний відбиток TrustSec: (1) увімкніть **ISE TrustSec Policy Matrix Scoping / Defender Policy** (або обмеження `TrustSec > Settings > TrustSec Work Center > Matrices` на групу NAD/SGT, щоб комутатори `C9200L` завантажували політики лише для цільових SGT, які реально присутні локально, та перенесіть **`cts role-based enforcement` на комутатори призначення / ядро / L3-межі** замість глобального `N x N` egress усюди!), (2) консолідуйте надлишкові ACE портів у SGACL і (3) перенесіть інтенсивне застосування SGACL із `C9200L` на `C9300X`/`C9500-CORE`.',
            feedback:
              'Правильне детерміністичне рішення: зменшує споживання RBACL TCAM на `C9200L-IDF4` на >80% (памʼятайте: ISE завантажує SGACL на вимогу за *цільовим SGT*, присутнім на комутаторі — обмеження локального enforcement та узагальнення SGACL відновлює апаратну комутацію!).'
          },
          'nac118-act-disable-cts': {
            label: 'Повністю й назавжди вимкнути TrustSec та dACL на всіх комутаторах.',
            feedback:
              'Порушує обмеження: ліквідує всю мікросегментацію кінцевих точок у кампусі.'
          },
          'nac118-act-reload-c9200': {
            label: 'Щоночі перезавантажувати комутатори `C9200L-IDF4` без зменшення матриці SGACL.',
            feedback:
              'Неефективно: після перезавантаження комутатор негайно повторно завантажує ті самі 1,920 ACE з ISE і знову забиває TCAM на `100%`.'
          }
        },
        preconditions: [
          'Перевірте `show platform hardware fed switch active fwd-asic resource tcam utilization` на всіх моделях `C9200L` і `C9300` (шаблони `SDM` `Access` проти `Core`), щоб знати точні ліміти TCAM до впровадження нових матриць.',
          'Враховуйте логіку TrustSec: комутатор egress завантажує стовпці матриці лише для **Destination SGT**, присутніх у його локальній таблиці `sgt-map` (включно з `cts manual` та вивченими через SXP!) — якщо SXP-спікер заливає 65 серверних SGT ЦОД у комутатор IDF `C9200L`, той завантажить SGACL для ВСІХ 65 SGT ЦОД! Обмежте SXP у бік `C9200L` або застосовуйте SGACL ЦОД на `C9500-CORE`/фаєрволах!'
        ],
        riskWarning:
          'Ніколи не передавайте глобальні привʼязки SXP із ЦОД на комутатори доступу `C9200L` із малим TCAM за увімкненого `cts role-based enforcement` — `C9200L` витягне в апаратний TCAM усі комірки SGACL для кожного цільового SGT ЦОД і заповниться на `100%`!',
        preventionSummary:
          'Перевіряйте апаратні ліміти TCAM `RBACL`/`Security ACL` на комутаторах UADP 2.0 Mini (`C9200L`) перед розгортанням великих матриць TrustSec та обмежуйте завантаження політик ISE лише локально активними SGT.'
      }
    },
    {
      title: 'Wyczerpanie sprzętowej pamięci TCAM dla SGACL / RBACL na Catalyst 9200L/9300 powoduje odrzucenia fail-closed i wysokie obciążenie CPU',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9200L / 9300 IOS-XE 17.12 / TrustSec Hardware TCAM',
      stage1: {
        ticketSummary:
          'Po rozszerzeniu przez architekta korporacyjnej macierzy TrustSec w Cisco ISE z 12 SGT do 65 SGT ze szczegółowymi wieloportowymi SGACL (`~15 ACE` na komórkę) i włączeniu `cts role-based enforcement` we wszystkich szafach IDF, przełączniki `C9200L-IDF4` zaczęły losowo odrzucać nowo uwierzytelnione sesje i notować skoki CPU (burze `FED` punt), podczas gdy przełączniki `C9300X` działają bez problemu.',
        reportedTopology:
          '`C9200L-48P` (UADP 2.0 Mini ASIC) i `C9300X` -> `C9500-CORE` -> `ISE-PSN-01` (macierz TrustSec rozsyłająca pełne komórki 65x65 globalnie).',
        initialConstraints:
          'Utrzymaj wymaganą segmentację TrustSec SGACL w szafach IDF bez wyłączania zabezpieczeń dostępu oraz bez przekraczania sprzętowych limitów UADP 2.0 Mini.'
      },
      stage2Probes: {
        'nac118-probe-fed-tcam': {
          label: 'Sprawdź `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz logi `%CTS` / `%ACL`',
          analysis:
            'Kluczowy dowód: Catalyst `9200L` (UADP 2.0 Mini) ma znacznie mniejszy TCAM Security/RBACL (`~1.5K–2K` współdzielonych wpisów) niż `C9300` (`5K`) czy `C9300X` (`18K`)! Pobranie nieskompresowanej macierzy TrustSec 65x65 z wielowierszowymi SGACL wysyciło w 100% sprzętowy TCAM w UADP 2.0 Mini (`%FMFP-3-OBJ_DWNLD_TO_DP_FAILED`)!'
        },
        'nac118-probe-sgt-downloaded': {
          label: 'Porównaj liczbę aktywnych lokalnych SGT z pobranymi komórkami macierzy TrustSec na `C9200L-IDF4`',
          analysis:
            'Mocne potwierdzenie: `C9200L-IDF4` obsługuje zaledwie 4 lokalne SGT (`10, 20, 30, 99`), a mimo to pobrał **1,920 ACE** dla 65 SGT (w tym `Data Center`, `Cloud`, `Partner`, które nawet nie występują w tej szafie IDF!), wyczerpując sprzętowy TCAM.'
        },
        'nac118-probe-ise-livelogs': {
          label: 'Sprawdź ISE RADIUS Live Logs dla `C9200L-IDF4`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE zgłasza sukces uwierzytelniania; awarią jest wyczerpanie sprzętowego TCAM w układzie UADP 2.0 Mini na przełączniku `C9200L`.'
        },
        'nac118-probe-sxp': {
          label: 'Zweryfikuj `show cts sxp connections` na `C9200L-IDF4`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): połączenie SXP nie padło — główną przyczyną jest przepełnienie Security ACL TCAM przez nadmiarowe ACE macierzy SGACL.'
        }
      },
      stage3Hypotheses: {
        'nac118-hyp-1': {
          label: 'Wypchnięcie globalnej macierzy TrustSec 65x65 o dużej liczbie ACE na `C9200L-IDF4` wyczerpało mały Security/RBACL TCAM w UADP 2.0 Mini (`100%`), wywołując `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` i odrzucenia fail-closed.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `tcam utilization` pokazuje `1536/1536 (100.0%)`, a `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` zbiega się z 1,920 pobranymi ACE macierzy.'
        },
        'nac118-hyp-2': {
          label: 'Catalyst 9200L IOS-XE 17.12 ma wyciek pamięci w demonie RADIUS `authd`.',
          feedback:
            'Obalone: `fman_fp_image` zgłosił wprost błąd programowania sprzętowego TCAM (`No hardware entries left`), a nie brak RAM procesu RADIUS.'
        },
        'nac118-hyp-3': {
          label: 'Inline CMD (`0x8909`) MTU spowodował odrzucanie ruchu na łączach uplink.',
          feedback:
            'Obalone: przełączniki `C9300X` w tym samym kampusie działają bez zarzutu, podczas gdy `C9200L` dobił do `100.0%` zajętości TCAM.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac118-act-safe': {
            label: 'Natychmiast zoptymalizuj zużycie zasobów sprzętowych TrustSec: (1) włącz **ISE TrustSec Policy Matrix Scoping / Defender Policy** (lub zawężenie w `TrustSec > Settings > TrustSec Work Center > Matrices` na grupę NAD/SGT, aby przełączniki `C9200L` pobierały polityki tylko dla lokalnie egzekwowanych docelowych SGT, a egzekwowanie **`cts role-based enforcement` przenieś wyłącznie na przełączniki docelowe / rdzeń / granice L3** zamiast pełnej macierzy `N x N` egress wszędzie!), (2) skonsoliduj nadmiarowe ACE portów w SGACL oraz (3) przenieś ciężkie egzekwowanie kampusowe z `C9200L` na `C9300X`/`C9500-CORE`.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: redukuje zużycie RBACL TCAM na `C9200L-IDF4` o ponad 80% (pamiętaj: ISE wypycha SGACL na żądanie per *docelowy SGT* obecny na przełączniku — zawężenie egzekwowania i agregacja SGACL przywracają przekazywanie sprzętowe!).'
          },
          'nac118-act-disable-cts': {
            label: 'Wyłącz na stałe TrustSec i dACL globalnie na wszystkich przełącznikach.',
            feedback:
              'Narusza ograniczenie: usuwa całą mikrosegmentację punktów końcowych w kampusie.'
          },
          'nac118-act-reload-c9200': {
            label: 'Restartuj przełączniki `C9200L-IDF4` każdej nocy bez zmniejszania rozmiaru SGACL/Macierzy.',
            feedback:
              'Nieskuteczne: natychmiast po restarcie przełącznik ponownie pobiera z ISE dokładnie te same 1,920 ACE i znów zapełnia TCAM w `100%`.'
          }
        },
        preconditions: [
          'Sprawdź `show platform hardware fed switch active fwd-asic resource tcam utilization` we wszystkich modelach `C9200L` i `C9300` (szablon `SDM` `Access` vs `Core`), aby zweryfikować dokładne limity TCAM przed wypchnięciem nowych macierzy.',
          'Zrozum mechanizm egzekwowania Cisco TrustSec: przełącznik egress pobiera kolumny macierzy tylko dla **Destination SGT** obecnych lokalnie w jego `sgt-map` (wliczając `cts manual` oraz wpisy z SXP!) — jeśli SXP rozgłasza 65 docelowych SGT z Data Center w dół do szafy IDF `C9200L`, `C9200L` pobierze SGACL dla WSZYSTKICH 65 SGT Data Center! Ogranicz SXP kierowane do `C9200L` lub egzekwuj SGACL Data Center w rdzeniu DC / na zaporach!'
        ],
        riskWarning:
          'Nigdy nie wypychaj globalnych mapowań SXP z Data Center w dół do przełączników dostępowych `C9200L` o małym TCAM przy włączonym `cts role-based enforcement` — `C9200L` ściągnie do sprzętowego TCAM komórki SGACL dla każdego docelowego SGT z DC i osiągnie `100%` wyczerpania!',
        preventionSummary:
          'Sprawdzaj limity sprzętowe TCAM `RBACL`/`Security ACL` na przełącznikach UADP 2.0 Mini (`C9200L`) przed wdrożeniem dużych macierzy TrustSec i zawężaj pobieranie polityk ISE wyłącznie do lokalnie aktywnych SGT.'
      }
    }
  );

  // 119. nac-sim-radsec-tls-fail
  reg(
    'nac-sim-radsec-tls-fail',
    {
      title: 'Збій TLS-рукостискання RadSec (`TCP/2083`) між Catalyst 9300 та ISE через розбіжність ланцюжка trustpoint і SAN',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / RadSec (RFC 6614) / ISE 3.4',
      stage1: {
        ticketSummary:
          'Відділ безпеки зобовʼязав перевести RADIUS на філіальних WAN-каналах (`UDP 1812`) на шифрований **RadSec (`TCP 2083`)** між `C9300-WAN-SW01` (`10.20.30.11`) та `ISE-PSN-01` (`10.50.10.11`). Одразу після перемикання `show aaa servers` показує сервер RadSec у стані `DEAD` / `TLS Handshake Failed`, блокуючи всі 802.1X-сесії у філії.',
        reportedTopology:
          '`C9300-WAN-SW01` (trustpoint `TP_RADSEC`, випущений через SCEP) --(WAN `TCP/2083`)--> `ISE-PSN-01` (`10.50.10.11`, сертифікат RadSec привʼязаний до `ise-psn01.corp.example`).',
        initialConstraints:
          'Не повертайте філіальний WAN-трафік до відкритого нешифрованого UDP RADIUS (`1812`) та збережіть сувору взаємну TLS-перевірку (`mTLS`) на `TCP 2083`.'
      },
      stage2Probes: {
        'nac119-probe-radsec-debug': {
          label: 'Перевірити `show aaa servers`, `show crypto pki certificates` і логи `RADSEC`/`PKI`/`TLS`',
          analysis:
            'Високосигнальний доказ: RadSec (`RFC 6614`) вимагає **двостороннього mTLS**! Тут у trustpoint `TP_RADSEC` на `C9300-WAN-SW01` відсутній новий проміжний центр сертифікації (`Corp-New-SubCA-2026`) у ланцюжку довіри CA (і/або `revocation-check crl` підвисає, коли CDP недоступний до автентифікації), що зриває TLS-перевірку сертифіката `ISE-PSN-01` на порту `2083`!'
        },
        'nac119-probe-ise-radsec-cert': {
          label: 'Перевірити сертифікат RadSec у ISE `System Certificates` (`Server+Client EKU`, `SAN`) і `Trusted Certificates`',
          analysis:
            'Високосигнальне підтвердження: викриває точні прогалини ланцюжка mTLS у RadSec: (1) комутатор `TP_RADSEC` не довіряв `Corp-New-SubCA-2026` (плюс невідповідність імені/IP при використанні `match certificate`), і (2) у сертифікаті RadSec на ISE був відсутній EKU `Client Authentication` поруч із `Server Authentication`, а в `Trusted Certificates` ISE бракувало CA комутатора (`Trust for client authentication`)!'
        },
        'nac119-probe-tcp2083': {
          label: 'Перевірити базову TCP-досяжність до `10.50.10.11` на порт `2083`',
          analysis:
            'Марна проба (+6 хв MTTR): порт TCP `2083` відкритий крізь WAN/фаєрвол; відмова виникає саме на рівні перевірки TLS-сертифікатів.'
        },
        'nac119-probe-shared-secret': {
          label: 'Порівняти спільні секрети RADIUS між комутатором та ISE',
          analysis:
            'Марна проба (+7 хв MTTR): за RFC 6614 RadSec стандартизує фіксований фіктивний ключ `"radsec"` — автентифікація виконується виключно через X.509-сертифікати mTLS, а не хешування секрету.'
        }
      },
      stage3Hypotheses: {
        'nac119-hyp-1': {
          label: 'RadSec (`TCP/2083`) mTLS зазнає збою, оскільки trustpoint комутатора `TP_RADSEC` не має `Corp-New-SubCA-2026` у ланцюжку довіри CA, сертифікату RadSec на ISE бракує подвійного EKU `Server + Client Auth` та узгодження SAN, а ISE не довіряє CA комутатора для mTLS.',
          feedback:
            'Підтверджено доказами Етапу 2: `%PKI-3-CHAIN_VALIDATION_FAILED` на `C9300-WAN-SW01` збігається з відсутністю `Corp-New-SubCA-2026` і неповними EKU / `Trusted Certificates` на ISE.'
        },
        'nac119-hyp-2': {
          label: 'IOS-XE 17.12 не підтримує RadSec CoA поверх `TCP/2083`.',
          feedback:
            'Спростовано: IOS-XE на Catalyst 9300 підтримує RadSec (`TCP 2083`), включно з CoA поверх постійного тунелю TLS після завершення mTLS.'
        },
        'nac119-hyp-3': {
          label: 'WAN-фаєрвол заблокував `TCP 2083`.',
          feedback:
            'Спростовано: `telnet 10.50.10.11 2083` успішно встановив TCP-зʼєднання (`Open`) перед тим, як TLS-рукостискання обірвалося.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac119-act-safe': {
            label: 'Виконайте повне двостороннє узгодження PKI для RadSec (`TCP/2083`): імпортуйте Enterprise Root + `Corp-New-SubCA-2026` у trustpoint комутатора (`crypto pki authenticate`), випустіть сертифікат RadSec для ISE з **ОБОМА** EKU `Server Authentication` (`1.3.6.1.5.5.7.3.1`) та `Client Authentication` (`1.3.6.1.5.5.7.3.2`) + точним FQDN/SAN (`ise-psn01.corp.example`), імпортуйте CA комутатора до ISE `Trusted Certificates` (`Trust for client authentication` + `RadSec`), увімкніть `RadSec` у картці NAD (`C9300-WAN-SW01`) в ISE та привʼяжіть `trustpoint client TP_RADSEC` + `trustpoint server TP_RADSEC_CA` у секції `radius server` `tls`.',
            feedback:
              'Правильне детерміністичне рішення: задовольняє вимоги взаємного TLS RFC 6614 на комутаторі й ISE PSN, зберігаючи трафік RADIUS у філіальному WAN повністю зашифрованим всередині `TCP 2083`.'
          },
          'nac119-act-udp-cleartext': {
            label: 'Повернути філіальні комутатори назавжди на нешифрований UDP RADIUS `1812`.',
            feedback:
              'Порушує обмеження: відкриває атрибути RADIUS та сигналізацію MAB/CoA через WAN без шифрування TLS.'
          },
          'nac119-act-selfsigned-radsec': {
            label: 'Вимкнути перевірку довіри сертифікатів (`tls` без `trustpoint` / самопідписані недовірені сертифікати).',
            feedback:
              'Нівелює безпеку mTLS і провалює перевірки ISE: ISE RadSec суворо вимагає перевірки клієнтського сертифіката за `Trusted Certificates`.'
          }
        },
        preconditions: [
          'Перевірте синхронізацію годинників NTP (`< 5s` розбіжності) на `C9300-WAN-SW01` та `ISE-PSN-01`, щоб перевірки `NotBefore`/`NotAfter` сертифікатів mTLS не зривали сесію.',
          'Налаштуйте `revocation-check crl none` (або `ocsp crl none` ЛИШЕ якщо CDP/OCSP знаходиться за самим комутатором 802.1X, щоб уникнути циклічного блокування; інакше забезпечте досяжність CDP через мережу керування комутатора).'
        ],
        riskWarning:
          'Переконайтеся, що на записі Network Device комутатора в ISE позначено `NAD > RADIUS Authentication Settings > Enable RadSec`, а таймери `tls idle-timeout` / `tls connection-timeout` узгоджені між Catalyst та ISE.',
        preventionSummary:
          'Випускайте сертифікати для комутаторів Catalyst із того ж Enterprise PKI CA, якому довіряє ISE RadSec (`TCP/2083`), перевіряйте EKU `Server Auth` + `Client Auth` та відповідні імена SAN, і валідуйте стан RadSec до вимкнення UDP `1812/1813`.'
      }
    },
    {
      title: 'Niepowodzenie uzgadniania TLS RadSec (`TCP/2083`) między Catalyst 9300 i ISE przez niezgodność łańcucha trustpoint oraz SAN',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 / RadSec (RFC 6614) / ISE 3.4',
      stage1: {
        ticketSummary:
          'Zespół bezpieczeństwa nakazał migrację oddziałowego ruchu RADIUS przez WAN (`UDP 1812`) na szyfrowany **RadSec (`TCP 2083`)** pomiędzy `C9300-WAN-SW01` (`10.20.30.11`) i `ISE-PSN-01` (`10.50.10.11`). Po przełączeniu `show aaa servers` pokazuje serwer RadSec zablokowany w stanie `DEAD` / `TLS Handshake Failed`, przerywając wszystkie sesje 802.1X w oddziale.',
        reportedTopology:
          '`C9300-WAN-SW01` (trustpoint `TP_RADSEC` uzyskany przez SCEP) --(WAN `TCP/2083`)--> `ISE-PSN-01` (`10.50.10.11`, certyfikat RadSec przypisany do `ise-psn01.corp.example`).',
        initialConstraints:
          'Nie przywracaj ruchu WAN oddziału do jawnego nieszyfrowanego UDP RADIUS (`1812`) i utrzymaj ścisłą weryfikację wzajemnego TLS (`mTLS`) na `TCP 2083`.'
      },
      stage2Probes: {
        'nac119-probe-radsec-debug': {
          label: 'Sprawdź `show aaa servers`, `show crypto pki certificates` oraz logi `RADSEC`/`PKI`/`TLS`',
          analysis:
            'Kluczowy dowód: RadSec (`RFC 6614`) wymaga **dwustronnego mTLS**! W trustpointcie `TP_RADSEC` na `C9300-WAN-SW01` brakuje nowego urzędu wystawiającego Sub-CA (`Corp-New-SubCA-2026`) w łańcuchu zaufania (oraz/lub `revocation-check crl` zacina się przy braku dostępu do CDP przed uwierzytelnieniem), co psuje weryfikację TLS certyfikatu `ISE-PSN-01` na porcie `2083`!'
        },
        'nac119-probe-ise-radsec-cert': {
          label: 'Zweryfikuj certyfikat RadSec w ISE `System Certificates` (`Server+Client EKU`, `SAN`) oraz `Trusted Certificates`',
          analysis:
            'Mocne potwierdzenie: ujawnia dokładne luki w łańcuchu mTLS RadSec: (1) przełącznik `TP_RADSEC` nie ufał `Corp-New-SubCA-2026` (oraz niezgodność nazwy hosta/IP przy `match certificate`), oraz (2) certyfikat RadSec w ISE nie miał `Client Authentication` EKU obok `Server Authentication` EKU, a w `Trusted Certificates` ISE brakowało CA przełącznika (`Trust for client authentication`)!'
        },
        'nac119-probe-tcp2083': {
          label: 'Przetestuj łączność TCP do `10.50.10.11` na porcie `2083`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): port TCP `2083` jest otwarty przez WAN/zaporę; awaria leży wyłącznie w warstwie weryfikacji certyfikatów TLS.'
        },
        'nac119-probe-shared-secret': {
          label: 'Porównaj klucze wspólne RADIUS między przełącznikiem a ISE',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): zgodnie z RFC 6614 RadSec standaryzuje stały klucz zastępczy `"radsec"` — uwierzytelnianie opiera się na certyfikatach mTLS X.509, a nie haszowaniu sekretu.'
        }
      },
      stage3Hypotheses: {
        'nac119-hyp-1': {
          label: 'RadSec (`TCP/2083`) mTLS zawodzi, ponieważ trustpoint przełącznika `TP_RADSEC` nie ma `Corp-New-SubCA-2026` w łańcuchu zaufania CA, certyfikat RadSec ISE nie posiada podwójnego EKU `Server + Client Auth` i dopasowania SAN, a ISE nie posiada CA przełącznika do mTLS.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `%PKI-3-CHAIN_VALIDATION_FAILED` na `C9300-WAN-SW01` pokrywa się z brakiem `Corp-New-SubCA-2026` oraz niekompletnym EKU / `Trusted Certificates` na ISE.'
        },
        'nac119-hyp-2': {
          label: 'IOS-XE 17.12 nie obsługuje RadSec CoA po `TCP/2083`.',
          feedback:
            'Obalone: IOS-XE na Catalyst 9300 obsługuje RadSec (`TCP 2083`), w tym CoA w ramach trwałego tunelu TLS po zakończeniu mTLS.'
        },
        'nac119-hyp-3': {
          label: 'Zapora WAN zablokowała `TCP 2083`.',
          feedback:
            'Obalone: `telnet 10.50.10.11 2083` połączył się (`Open`) poprawnie przed przerwaniem uzgadniania TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac119-act-safe': {
            label: 'Przeprowadź pełne dwukierunkowe uzgodnienie PKI dla RadSec (`TCP/2083`): zaimportuj Enterprise Root + `Corp-New-SubCA-2026` do trustpointów przełącznika (`crypto pki authenticate`), wystaw certyfikat RadSec dla ISE z **OBOMA** EKU `Server Authentication` (`1.3.6.1.5.5.7.3.1`) i `Client Authentication` (`1.3.6.1.5.5.7.3.2`) oraz pasującym FQDN/SAN (`ise-psn01.corp.example`), zaimportuj CA przełącznika do ISE `Trusted Certificates` (`Trust for client authentication` + `RadSec`), włącz `RadSec` na wpisie NAD w ISE (`C9300-WAN-SW01`) i podepnij `trustpoint client TP_RADSEC` + `trustpoint server TP_RADSEC_CA` w bloku `radius server` `tls`.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: w pełni spełnia wymogi wzajemnego TLS wg RFC 6614 po stronie przełącznika i ISE PSN, zachowując ruch RADIUS oddziału w całości szyfrowany wewnątrz `TCP 2083`.'
          },
          'nac119-act-udp-cleartext': {
            label: 'Przywróć przełączniki oddziału na stałe do nieszyfrowanego UDP RADIUS `1812`.',
            feedback:
              'Narusza ograniczenie: naraża atrybuty RADIUS oraz sygnalizację MAB/CoA w sieci WAN bez szyfrowania TLS.'
          },
          'nac119-act-selfsigned-radsec': {
            label: 'Wyłącz walidację zaufania certyfikatów (`tls` bez `trustpoint` / niezaufane certyfikaty self-signed).',
            feedback:
              'Niweczy bezpieczeństwo mTLS i oblewa weryfikację ISE: ISE RadSec ściśle egzekwuje weryfikację certyfikatu klienta względem `Trusted Certificates`.'
          }
        },
        preconditions: [
          'Zweryfikuj zsynchronizowane zegary NTP (odchylenie `< 5s`) na `C9300-WAN-SW01` oraz `ISE-PSN-01`, aby kontrole dat ważności `NotBefore`/`NotAfter` certyfikatów mTLS nie zrywały tunelu.',
          'Skonfiguruj `revocation-check crl none` (lub `ocsp crl none` TYLKO gdy CDP/OCSP leży za samym przełącznikiem 802.1X, by uniknąć blokady kołowej; w przeciwnym razie zapewnij osiągalność CDP z sieci zarządzania przełącznika).'
        ],
        riskWarning:
          'Upewnij się, że na wpisie Network Device przełącznika w ISE zaznaczono `NAD > RADIUS Authentication Settings > Enable RadSec` ORAZ czasy `tls idle-timeout` / `tls connection-timeout` są zgodne na Catalyst i ISE.',
        preventionSummary:
          'Wystawiaj certyfikaty przełączników Catalyst z tego samego Enterprise PKI CA, któremu ufa ISE RadSec (`TCP/2083`), weryfikuj EKU `Server Auth` + `Client Auth` oraz zgodne nazwy hosta SAN, a stan RadSec testuj przed wycofaniem UDP `1812/1813`.'
      }
    }
  );

  // 120. nac-sim-phone-multi-domain
  reg(
    'nac-sim-phone-multi-domain',
    {
      title: 'Підключення ПК через Cisco IP Phone призводить до Security Violation, оскільки порт використовує `single-host` замість `multi-domain`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Voice VLAN',
      stage1: {
        ticketSummary:
          'Після розгортання нового шаблону порту на `C9300-FL3-SW02` кожне робоче місце, де ноутбук Windows 11 підключено крізь порт PC на задній панелі телефона Cisco 8851 IP Phone, не працює — або ПК блокується із `Security Violation`, або телефон і ноутбук безперервно циклічно перепідключаються. Окремі порти лише з ноутбуком працюють справно.',
        reportedTopology:
          'ПК Windows 11 (`EAP-TLS`, Data `VLAN 110`) -> Cisco 8851 IP Phone (`CDP/LLDP` + `MAB`/`802.1X`, Voice `VLAN 210`) -> `C9300-FL3-SW02` `Gi1/0/1–40` -> `ISE-PSN-01`.',
        initialConstraints:
          'Забезпечте роздільну автентифікацію як Voice VLAN (`210`), так і Data VLAN (`110`) через ISE — не дозволяйте підключати довільні некеровані міні-комутатори з кількома ПК (`multi-auth` без обмежень) за телефонами.'
      },
      stage2Probes: {
        'nac120-probe-port-mode': {
          label: 'Перевірити `show authentication sessions interface Gi1/0/14 details` і `show running-config interface Gi1/0/14`',
          analysis:
            'Високосигнальний доказ: `authentication host-mode single-host` дозволяє суворо **ОДНУ MAC-адресу загалом** на фізичному порту! Щойно телефон Cisco 8851 проходить автентифікацію (`Domain: VOICE`, VLAN 210), у мить, коли підключений за ним ноутбук Windows 11 передає перший кадр (`a4bb.6d12.9901`), IOS-XE розцінює другий MAC як `SECURITY_VIOLATION`!'
        },
        'nac120-probe-cdp-lldp': {
          label: 'Перевірити `show cdp neighbors interface Gi1/0/14` та ISE Live Logs для телефона й ПК',
          analysis:
            'Високосигнальне підтвердження: ISE уже повернув `device-traffic-class=voice` для IP-телефона, доводячи успішну автентифікацію домену `VOICE` — комутатор відкинув ПК виключно через те, що `single-host` забороняє другий MAC у домені `DATA`!'
        },
        'nac120-probe-ise-voice-profile': {
          label: 'Перевірити атрибути профілю авторизації `Cisco-IP-Phone` в ISE',
          analysis:
            'Марна проба (+6 хв MTTR): ISE уже надсилає точний атрибут `device-traffic-class=voice`, необхідний для розділення домену Voice в IOS-XE.'
        },
        'nac120-probe-laptop-nic': {
          label: 'Перевірити параметри 802.1X EAP-TLS мережевого адаптера на ноутбуці Windows 11',
          analysis:
            'Марна проба (+7 хв MTTR): успішне підключення напряму в настінну розетку доводить справність NIC і сертифіката; проблема послідовного зʼєднання полягає лише у режимі `single-host` проти `multi-domain` на порту комутатора.'
        }
      },
      stage3Hypotheses: {
        'nac120-hyp-1': {
          label: 'Порти комутатора налаштовані з `authentication host-mode single-host`, що викликає `%AUTHMGR-5-SECURITY_VIOLATION`, щойно за вже автентифікованим IP-телефоном зʼявляється ПК (для 1 Voice + 1 Data MAC потрібен режим `multi-domain`).',
          feedback:
            'Підтверджено доказами Етапу 2: `show run` показує `authentication host-mode single-host`, а syslog фіксує `%AUTHMGR-5-SECURITY_VIOLATION` для MAC-адреси ПК за телефоном Cisco 8851.'
        },
        'nac120-hyp-2': {
          label: 'CDP вимкнено, тому Cisco 8851 не вивчив `VLAN 210`.',
          feedback:
            'Спростовано: `show cdp neighbors` бачить `SEP001122334455`, і телефон уже автентифікувався у домен Voice.'
        },
        'nac120-hyp-3': {
          label: 'ISE не підтримує роздільні автентифікації Voice і Data на одному інтерфейсі комутатора.',
          feedback:
            'Спростовано: Cisco IBNS 2.0 `multi-domain` спеціально автентифікує 1 MAC у `VOICE` (`device-traffic-class=voice`) і 1 MAC у `DATA` незалежно на одному фізичному порту.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac120-act-safe': {
            label: 'Змініть `authentication host-mode single-host` на **`authentication host-mode multi-domain`** (та перевірте `switchport voice vlan 210`, `cdp enable` / `lldp transmit/receive` й `access-session host-mode multi-domain`) на портах із IP-телефоном + ПК, переконавшись, що ISE повертає `Voice Domain Permission` (`device-traffic-class=voice`) для IP-телефонів і стандартний `DATA` dACL/VLAN для ноутбуків.',
            feedback:
              'Правильне детерміністичне рішення: пропускає суворо 1 автентифікований MAC у домен `VOICE` (VLAN 210) і 1 автентифікований MAC у домен `DATA` (VLAN 110), водночас блокуючи несанкціоновані концентратори з кількома ПК за телефонами!'
          },
          'nac120-act-multi-host': {
            label: 'Перевести всі порти в режим `authentication host-mode multi-host`, щоб автентифікація телефона відкривала порт для ПК.',
            feedback:
              'Критичний ризик безпеки та порушення обмеження: `multi-host` автентифікує лише ПЕРШИЙ MAC (MAB-телефон!) і сліпо пропускає БУДЬ-ЯКИЙ неавтентифікований сторонній пристрій за телефоном без 802.1X!'
          },
          'nac120-act-multi-auth-unbounded': {
            label: 'Перейти на `multi-auth` із `no violation` замість `multi-domain`.',
            feedback:
              'Порушує обмеження: `multi-auth` дозволяє необмежену кількість MAC у Data VLAN (відкриваючи двері несанкціонованим настільним комутаторам), тоді як `multi-domain` чітко контролює `1 Voice + 1 Data`.'
          }
        },
        preconditions: [
          'Переконайтеся, що профіль авторизації ISE `Cisco-IP-Phone` містить `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`); без нього IOS-XE поміщає телефон у домен `DATA` і все одно блокує ПК навіть у режимі `multi-domain`!',
          'Перевірте, що на порту активні `switchport voice vlan 210` і `cdp enable` (а також `lldp run` для сторонніх SIP-телефонів).'
        ],
        riskWarning:
          'Ніколи не плутайте **`multi-host`** (автентифікується лише перший MAC, усі наступні проходять без перевірки — величезна діра в NAC!) із **`multi-domain`** (1 Voice MAC + 1 Data MAC, ОБИДВА проходять незалежну автентифікацію!).',
        preventionSummary:
          'Стандартизуйте `authentication host-mode multi-domain` разом із `switchport voice vlan` і `switchport access vlan` на кожному порту доступу з IP-телефоном + ПК, залишаючи `single-host` виключно для ізольованих однопристроєвих портів.'
      }
    },
    {
      title: 'Łączenie szeregowe telefonu Cisco IP Phone + PC kończy się błędem Security Violation, bo port używa `single-host` zamiast `multi-domain`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco Catalyst 9300 IOS-XE 17.12 IBNS 2.0 / Voice VLAN',
      stage1: {
        ticketSummary:
          'Po wdrożeniu nowego szablonu portu na `C9300-FL3-SW02` każde stanowisko, gdzie laptop Windows 11 jest podpięty przez port PC z tyłu telefonu Cisco 8851 IP Phone, zawodzi — albo PC zostaje zablokowany przez `Security Violation`, albo telefon i laptop zapętlają się cyklicznie. Porty z samym laptopem działają poprawnie.',
        reportedTopology:
          'PC Windows 11 (`EAP-TLS`, Data `VLAN 110`) -> Cisco 8851 IP Phone (`CDP/LLDP` + `MAB`/`802.1X`, Voice `VLAN 210`) -> `C9300-FL3-SW02` `Gi1/0/1–40` -> `ISE-PSN-01`.',
        initialConstraints:
          'Utrzymaj oddzielne uwierzytelnianie w ISE zarówno dla Voice VLAN (`210`), jak i Data VLAN (`110`) — nie zezwalaj na dowolne niezarządzane przełączniki wielo-PC (`multi-auth` bez limitu) za telefonami na biurkach.'
      },
      stage2Probes: {
        'nac120-probe-port-mode': {
          label: 'Sprawdź `show authentication sessions interface Gi1/0/14 details` oraz `show running-config interface Gi1/0/14`',
          analysis:
            'Kluczowy dowód: `authentication host-mode single-host` dopuszcza ściśle **JEDEN adres MAC łącznie** na fizycznym porcie! Gdy telefon Cisco 8851 przejdzie uwierzytelnianie (`Domain: VOICE`, VLAN 210), w chwili gdy podpięty za nim laptop Windows 11 wyśle pierwszą ramkę (`a4bb.6d12.9901`), IOS-XE traktuje drugi MAC jako `SECURITY_VIOLATION`!'
        },
        'nac120-probe-cdp-lldp': {
          label: 'Sprawdź `show cdp neighbors interface Gi1/0/14` i logi ISE Live Logs dla Telefonu vs PC',
          analysis:
            'Mocne potwierdzenie: ISE zwrócił już `device-traffic-class=voice` dla telefonu IP, co dowodzi sukcesu uwierzytelniania domeny `VOICE` — przełącznik odrzucił PC wyłącznie dlatego, że `single-host` zabrania drugiego MAC w domenie `DATA`!'
        },
        'nac120-probe-ise-voice-profile': {
          label: 'Zweryfikuj atrybuty profilu autoryzacji `Cisco-IP-Phone` w ISE',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): ISE wysyła już dokładny atrybut `device-traffic-class=voice` wymagany do separacji domeny Voice w IOS-XE.'
        },
        'nac120-probe-laptop-nic': {
          label: 'Sprawdź ustawienia 802.1X EAP-TLS karty sieciowej laptopa Windows 11',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): poprawne uwierzytelnianie po podpięciu bezpośrednio do gniazda ściennego dowodzi sprawności karty i certyfikatu; błąd w połączeniu szeregowym wynika wyłącznie z trybu `single-host` zamiast `multi-domain` na porcie przełącznika.'
        }
      },
      stage3Hypotheses: {
        'nac120-hyp-1': {
          label: 'Porty przełącznika mają `authentication host-mode single-host`, co wywołuje `%AUTHMGR-5-SECURITY_VIOLATION` w momencie pojawienia się PC za już uwierzytelnionym telefonem IP (do 1 Voice + 1 Data MAC wymagany jest tryb `multi-domain`).',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `show run` pokazuje `authentication host-mode single-host`, a syslog rejestruje `%AUTHMGR-5-SECURITY_VIOLATION` dla adresu MAC komputera za Cisco 8851.'
        },
        'nac120-hyp-2': {
          label: 'CDP jest wyłączone, więc Cisco 8851 nigdy nie poznał `VLAN 210`.',
          feedback:
            'Obalone: `show cdp neighbors` wykrywa `SEP001122334455`, a telefon już uwierzytelnił się w domenie Voice.'
        },
        'nac120-hyp-3': {
          label: 'ISE nie obsługuje osobnych uwierzytelnień Voice i Data na tym samym interfejsie przełącznika.',
          feedback:
            'Obalone: Cisco IBNS 2.0 `multi-domain` celowo uwierzytelnia niezależnie 1 MAC w `VOICE` (`device-traffic-class=voice`) oraz 1 MAC w `DATA` na tym samym porcie fizycznym.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac120-act-safe': {
            label: 'Zmień `authentication host-mode single-host` na **`authentication host-mode multi-domain`** (oraz zweryfikuj `switchport voice vlan 210`, `cdp enable` / `lldp transmit/receive` i `access-session host-mode multi-domain`) na portach biurkowych z telefonem IP + PC, potwierdzając, że ISE zwraca `Voice Domain Permission` (`device-traffic-class=voice`) dla telefonów IP i standardowy `DATA` dACL/VLAN dla laptopów.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: dopuszcza ściśle 1 uwierzytelniony MAC w domenie `VOICE` (VLAN 210) i 1 uwierzytelniony MAC w domenie `DATA` (VLAN 110), nadal blokując nieautoryzowane huby wielo-PC za telefonami!'
          },
          'nac120-act-multi-host': {
            label: 'Przełącz wszystkie porty na `authentication host-mode multi-host`, aby uwierzytelnienie telefonu otwierało port dla PC.',
            feedback:
              'Poważne zagrożenie bezpieczeństwa i naruszenie ograniczenia: `multi-host` uwierzytelnia tylko PIERWSZY MAC (telefon MAB!) i ślepo przepuszcza KAŻDE nieuwierzytelnione nieznane urządzenie za telefonem bez żadnego 802.1X!'
          },
          'nac120-act-multi-auth-unbounded': {
            label: 'Przełącz na `multi-auth` z `no violation` zamiast `multi-domain`.',
            feedback:
              'Narusza ograniczenie: `multi-auth` dopuszcza nieograniczoną liczbę adresów MAC w Data VLAN (otwierając drogę nielegalnym przełącznikom biurkowym), podczas gdy `multi-domain` czysto egzekwuje `1 Voice + 1 Data`.'
          }
        },
        preconditions: [
          'Zweryfikuj, że profil autoryzacji ISE `Cisco-IP-Phone` zawiera `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`); bez niego IOS-XE umieszcza telefon w domenie `DATA` i nadal blokuje PC nawet w `multi-domain`!',
          'Zweryfikuj, że `switchport voice vlan 210` oraz `cdp enable` (a także `lldp run` dla telefonów SIP innych firm) są aktywne na porcie.'
        ],
        riskWarning:
          'Nigdy nie myl **`multi-host`** (uwierzytelniany tylko pierwszy MAC, kolejne urządzenia podpinają się bez uwierzytelnienia — ogromna luka w NAC!) z **`multi-domain`** (1 Voice MAC + 1 Data MAC, OBA niezależnie uwierzytelniane!).',
        preventionSummary:
          'Standaryzuj `authentication host-mode multi-domain` wraz ze `switchport voice vlan` oraz `switchport access vlan` na każdym porcie dostępowym z telefonem IP + PC, rezerwując `single-host` ściśle dla izolowanych portów jednodostępowych.'
      }
    }
  );

  // 121. nac-sim-silent-ot-plc
  reg(
    'nac-sim-silent-ot-plc',
    {
      title: 'Мовчазний промисловий BMS / PLC провалює 90-секундний тайм-аут EAPoL і не прокидається на закритому порту IBNS 2.0',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco Catalyst IE-3300 / C9300 IOS-XE 17.12 / OT MAB',
      stage1: {
        ticketSummary:
          'Контролери автоматизації будівель (BMS) BACnet і мовчазні промислові PLC, підключені до `C9300-MECH-SW01`, залишаються повністю мовчазними після подачі живлення — вони не говорять по `EAPoL` і не передають безкоштовні ARP/DHCP-кадри, доки їх не опитає сервер BMS. Порти застрягають у `Unauthorized` (`dot1x` завершується збою / `mab` не запускається вчасно або виходить за тайм-аут 90s), хоча їхні MAC-адреси вже зареєстровані в ISE.',
        reportedTopology:
          'Мовчазний BMS/PLC (`00:0e:8c:44:10:02`, статичний IP `10.44.10.22`) -> `C9300-MECH-SW01` `Gi1/0/33` (закрита політика IBNS 2.0 `closed`: спочатку `dot1x` `tx-period 30` x `3`, потім `mab`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Збережіть режим `access-session closed` на `Gi1/0/33` та динамічну авторизацію dACL/SGT через ISE для зареєстрованих MAC-адрес BMS.'
      },
      stage2Probes: {
        'nac121-probe-session-silent': {
          label: 'Перевірити `show authentication sessions interface Gi1/0/33 details`, `policy-map` та `mac address-table`',
          analysis:
            'Високосигнальний доказ: класичний **глухий кут Silent Host + Closed Port**! (1) Типовий `dot1x` (`tx-period 30 x max-reauth-req 2/3`) витрачає 60–90s на невідповіджені запити EAP-Request/Identity, (2) MAB потребує щонайменше **одного вхідного кадру Ethernet** від PLC для вивчення MAC — але PLC мовчить, доки його не опитає сервер BMS, ТА (3) типовий `authentication control-direction both` блокує вихідне опитування ARP/TCP від сервера BMS до PLC, тому жодна сторона не подає голос!'
        },
        'nac121-probe-ise-mab': {
          label: 'Перевірити ISE Live Logs і `Endpoint_Group_BMS` для `00:0e:8c:44:10:02`',
          analysis:
            'Високосигнальне підтвердження: ISE навіть не отримував запиту MAB, оскільки `C9300-MECH-SW01` не вивчив MAC мовчазного PLC на `Gi1/0/33`, тоді як `control-direction both` блокував опитування з боку сервера BMS.'
        },
        'nac121-probe-cable-link': {
          label: 'Перевірити фізичний статус лінку, швидкість/дуплекс і PoE на `Gi1/0/33`',
          analysis:
            'Марна проба (+6 хв MTTR): фізичний лінк має статус `connected`; блокування відбувається на рівні L2 виявлення MAC мовчазного вузла в режимі `access-session closed`.'
        },
        'nac121-probe-dhcp-snooping': {
          label: 'Перевірити `show ip dhcp snooping binding` для `10.44.10.22`',
          analysis:
            'Марна проба (+7 хв MTTR): промислові PLC зі статичним IP не використовують DHCP, саме тому вони не надсилають жодного DHCP Discover під час завантаження.'
        }
      },
      stage3Hypotheses: {
        'nac121-hyp-1': {
          label: 'Мовчазний PLC не генерує жодних початкових кадрів (ні EAPoL, ні DHCP) до опитування, тоді як `control-direction both` блокує опитування BMS у бік PLC, а 90s таймери `dot1x` надовго гальмують вивчення MAC для MAB.',
          feedback:
            'Підтверджено доказами Етапу 2: у `mac address-table` 0 записів на `Gi1/0/33`, ISE не бачить спроб MAB, а `control-direction both` блокує вихідне пробуджувальне ARP/BACnet опитування від BMS.'
        },
        'nac121-hyp-2': {
          label: 'ISE видалив `00:0e:8c:44:10:02` через політику очищення кінцевих точок (purge).',
          feedback:
            'Спростовано: Context Visibility підтверджує наявність `00:0e:8c:44:10:02` у `Endpoint_Group_BMS`; комутатор просто не надіслав запит MAB.'
        },
        'nac121-hyp-3': {
          label: 'Catalyst 9300 вимагає `EAP-TLS` на всіх промислових контролерах зі статичним IP.',
          feedback:
            'Спростовано: застарілі BMS/PLC не мають суплікантів 802.1X і проходять автентифікацію через MAB + профілювання/dACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac121-act-safe': {
            label: 'Налаштуйте профіль IBNS 2.0 для OT/Silent-Host на портах BMS/PLC: увімкніть **`authentication control-direction in`** (дозволяє одностороннє опитування сервер->PLC через ARP/ICMP/BACnet для пробудження, щоб PLC відповів 1 кадром і миттєво запустив MAB, продовжуючи блокувати вхідний трафік від неавтентифікованого PLC!), поставте **`mab` із вищим пріоритетом перед `dot1x`** (або скоротіть `dot1x timeout tx-period 5` + `dot1x max-reauth-req 1`, щоб перехід займав 5s замість 90s) та подовжте `inactivity-timer` (`authentication timer inactivity <sec>`) або увімкніть ARP-проби (`ip device tracking`), щоб тихі PLC залишалися авторизованими.',
            feedback:
              'Правильне детерміністичне рішення: `control-direction in` дозволяє серверу BMS безпечно розбудити мовчазний PLC без відкриття вхідного трафіку з неавтентифікованих портів, миттєво запускаючи MAB проти ISE.'
          },
          'nac121-act-disable-nac': {
            label: 'Назавжди прибрати `access-session closed` і `service-policy` з `Gi1/0/33`.',
            feedback:
              'Порушує обмеження: відкриває порт комутатора в технічному приміщенні для будь-якого стороннього ноутбука.'
          },
          'nac121-act-static-mac': {
            label: 'Прописати статичний запис CAM `mac address-table static` без MAB.',
            feedback:
              'Неефективно й небезпечно: статичні записи CAM не обходять неавторизований стан порту `access-session closed` і пропускають авторизацію dACL/SGT від ISE.'
          }
        },
        preconditions: [
          'Переконайтеся, що порт використовує `authentication control-direction in` (в IOS-XE 17.x перевірте синтаксис платформи `access-session control-direction in` / `authentication control-direction in` і поєднайте з пріоритетом `mab` у політиці C3PL).',
          'Перевірте, що підмережа опитування ядра/BMS може надсилати пакети ARP/BACnet у напрямку `10.44.10.22` (щойно `control-direction in` дозволить односторонній вихід із `Gi1/0/33`, PLC відповість -> MAB вивчить MAC -> ISE застосує повний `BMS_dACL`!).'
        ],
        riskWarning:
          'Ніколи не розгортайте `control-direction in` на зовнішніх гостьових портах без жорсткої політики port-security/MAB closed, і памʼятайте про помірні таймери `reauthentication` (`>3600s`) або чисті таймери `restart` на контролерах OT, щоб активні цикли Modbus/BACnet не переривалися.',
        preventionSummary:
          'Налаштуйте в IBNS 2.0 пріоритет `mab` перед `dot1x` (або стислі `dot1x` `tx-period 5` / `max-req 1`) плюс `control-direction in` (ARP-проба/`Wake-on-LAN`) та контроль `inactivity-timer` для мовчазних пристроїв OT/PLC.'
      }
    },
    {
      title: 'Cichy sterownik przemysłowy BMS / PLC przekracza 90s limit czasu EAPoL i nie budzi się na zamkniętym porcie IBNS 2.0',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco Catalyst IE-3300 / C9300 IOS-XE 17.12 / OT MAB',
      stage1: {
        ticketSummary:
          'Sterowniki Building Management System (BMS) BACnet i ciche przemysłowe sterowniki PLC podpięte do `C9300-MECH-SW01` milczą całkowicie po włączeniu zasilania — nie mówią po `EAPoL` ani nie wysyłają ramek gratuitous ARP/DHCP, dopóki nie zostaną odpytane przez serwer BMS. Porty wiszą w stanie `Unauthorized` (`dot1x` nieudane / `mab` nigdy nie startuje poprawnie lub przekracza limit 90s), mimo że ich adresy MAC są zarejestrowane w ISE.',
        reportedTopology:
          'Cichy BMS/PLC (`00:0e:8c:44:10:02`, statyczny IP `10.44.10.22`) -> `C9300-MECH-SW01` `Gi1/0/33` (zamknięta polityka IBNS 2.0 `closed`: najpierw `dot1x` `tx-period 30` x `3`, potem `mab`) -> `ISE-PSN-01`.',
        initialConstraints:
          'Utrzymaj wymuszony tryb `access-session closed` na `Gi1/0/33` oraz dynamiczną autoryzację dACL/SGT z ISE dla zarejestrowanych MAC urządzeń BMS.'
      },
      stage2Probes: {
        'nac121-probe-session-silent': {
          label: 'Sprawdź `show authentication sessions interface Gi1/0/33 details`, `policy-map` oraz `mac address-table`',
          analysis:
            'Kluczowy dowód: klasyczny **klincz Silent Host + Closed Port**! (1) Domyślny `dot1x` (`tx-period 30 x max-reauth-req 2/3`) marnuje 60–90s na ramki EAP-Request/Identity bez odpowiedzi, (2) MAB wymaga co najmniej **jednej przychodzącej ramki Ethernet** od PLC do nauki jego MAC — ale PLC milczy aż do odpytania przez serwer BMS, ORAZ (3) domyślne `authentication control-direction both` blokuje wychodzące odpytanie ARP/TCP serwera BMS do PLC, więc żadna strona nigdy nie zaczyna transmisji!'
        },
        'nac121-probe-ise-mab': {
          label: 'Sprawdź ISE Live Logs oraz `Endpoint_Group_BMS` dla `00:0e:8c:44:10:02`',
          analysis:
            'Mocne potwierdzenie: ISE nawet nie dostał żądania MAB, ponieważ `C9300-MECH-SW01` nie nauczył się MAC cichego PLC na `Gi1/0/33`, a `control-direction both` zablokował odpytywanie przez serwer BMS.'
        },
        'nac121-probe-cable-link': {
          label: 'Zweryfikuj fizyczną prędkość/dupleks łącza oraz status PoE na `Gi1/0/33`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): fizyczne łącze jest `connected`; blokada wynika z odkrywania adresu MAC cichego hosta w L2 pod polityką `access-session closed`.'
        },
        'nac121-probe-dhcp-snooping': {
          label: 'Sprawdź `show ip dhcp snooping binding` dla `10.44.10.22`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): przemysłowe PLC ze statycznym IP nie używają DHCP, co tłumaczy, dlaczego przy starcie nie emitują pakietów DHCP Discover.'
        }
      },
      stage3Hypotheses: {
        'nac121-hyp-1': {
          label: 'Cichy PLC nie emituje żadnych ramek startowych (ani EAPoL, ani DHCP) przed odpytaniem, podczas gdy `control-direction both` blokuje odpytywanie BMS do PLC, a 90s timery `dot1x` bez końca opóźniają naukę MAC dla MAB.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `mac address-table` ma 0 wpisów na `Gi1/0/33`, ISE widzi 0 prób MAB, a `control-direction both` blokuje wychodzące pakiety wybudzające ARP/BACnet od BMS.'
        },
        'nac121-hyp-2': {
          label: 'ISE usunął `00:0e:8c:44:10:02` przez politykę czyszczenia punktów końcowych (purge).',
          feedback:
            'Obalone: Context Visibility potwierdza obecność `00:0e:8c:44:10:02` w `Endpoint_Group_BMS`; przełącznik po prostu nigdy nie wysłał żądania MAB.'
        },
        'nac121-hyp-3': {
          label: 'Catalyst 9300 wymaga `EAP-TLS` na wszystkich sterownikach przemysłowych ze statycznym IP.',
          feedback:
            'Obalone: starsze sterowniki BMS/PLC nie mają suplikantów 802.1X i uwierzytelniają się przez MAB + profilowanie/dACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac121-act-safe': {
            label: 'Skonfiguruj profil IBNS 2.0 OT/Silent-Host na portach BMS/PLC: ustaw **`authentication control-direction in`** (zezwalając na jednokierunkowe wybudzanie serwer->PLC przez ARP/ICMP/BACnet, aby PLC odpowiedział 1 ramką i natychmiast wyzwolił MAB przy jednoczesnym blokowaniu ruchu przychodzącego z nieuwierzytelnionego PLC!), ustaw **`mab` z wyższym priorytetem przed `dot1x`** (lub skróć `dot1x timeout tx-period 5` + `dot1x max-reauth-req 1`, aby przełączenie trwało 5s zamiast 90s), oraz wydłuż `inactivity-timer` (`authentication timer inactivity <sec>`) lub włącz sondy ARP (`ip device tracking`), aby ciche PLC pozostały autoryzowane.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: `control-direction in` pozwala serwerowi BMS bezpiecznie wybudzić cichy PLC bez otwierania ruchu wejściowego z nieuwierzytelnionych portów, natychmiast uruchamiając MAB w ISE.'
          },
          'nac121-act-disable-nac': {
            label: 'Usuń na stałe `access-session closed` i `service-policy` z `Gi1/0/33`.',
            feedback:
              'Narusza ograniczenie: otwiera port przełącznika w pomieszczeniu technicznym dla każdego obcego laptopa.'
          },
          'nac121-act-static-mac': {
            label: 'Skonfiguruj statyczny wpis CAM `mac address-table static` bez MAB.',
            feedback:
              'Nieskuteczne i niebezpieczne: statyczne wpisy CAM nie omijają stanu nieautoryzowanego portu `access-session closed` i pomijają autoryzację dACL/SGT z ISE.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy port obsługuje `authentication control-direction in` (w IOS-XE 17.x sprawdź składnię platformy `access-session control-direction in` / `authentication control-direction in` i połącz z priorytetem `mab` w polityce C3PL).',
          'Upewnij się, że podsieć odpytywania rdzenia/BMS może wysyłać pakiety ARP/BACnet w stronę `10.44.10.22` (gdy `control-direction in` przepuści jednokierunkowe wyjście z `Gi1/0/33`, PLC odpowie -> MAB pozna MAC -> ISE przyzna pełny `BMS_dACL`!).'
        ],
        riskWarning:
          'Nigdy nie wdrażaj `control-direction in` na publicznych/gościnnych portach bez ścisłych polityk port-security/MAB closed i pamiętaj o łagodnych timerach `reauthentication` (`>3600s`) lub czystych timerach `restart` na sterownikach OT, aby aktywne pętle Modbus/BACnet nigdy nie przerywały.',
        preventionSummary:
          'Konfiguruj w IBNS 2.0 priorytet `mab` przed `dot1x` (lub krótkie `dot1x` `tx-period 5` / `max-req 1`) wraz z `control-direction in` (sonda ARP/`Wake-on-LAN`) oraz nadzorem `inactivity-timer` dla cichych urządzeń OT/PLC.'
      }
    }
  );

  // 122. nac-sim-random-mac-laa
  reg(
    'nac-sim-random-mac-laa',
    {
      title: 'Рандомізація MAC-адрес Apple/Android (біт `LAA` `0x02`) ламає статичні списки MAB і переповнює базу кінцевих точок ISE',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ISE 3.4 / Catalyst 9800 Wireless / MAC Randomization (LAA)',
      stage1: {
        ticketSummary:
          'Лікарняні iPad персоналу та планшети Android BYOD, внесені до статичного списку MAB (`Clinical_Tablets`) на SSID `Med-Device-MAB`, раптово провалюють авторизацію щоразу під час повторного підключення або роумінгу між корпусами — а Cisco ISE Context Visibility тепер містить понад 18,000 застарілих записів `Unknown` MAC, що вичерпують ємність бази кінцевих точок.',
        reportedTopology:
          'Планшети iPadOS 18 / Android 15 -> `C9800-WLC` (SSID `Med-Device-MAB` із MAB) -> `ISE-PSN-01` (`Endpoint Identity Group: Clinical_Tablets`).',
        initialConstraints:
          'Не відкривайте `Med-Device-MAB` для неавтентифікованого доступу без ідентифікації пристрою чи користувача; збережіть сегментацію клінічної мережі.'
      },
      stage2Probes: {
        'nac122-probe-ise-mac-laa': {
          label: 'Перевірити ISE Live Logs (`Calling-Station-ID`, `Randomized MAC`) і зростання бази кінцевих точок у Context Visibility',
          analysis:
            'Високосигнальний доказ: функція "Private Wi-Fi Address" в iOS/iPadOS/Android/Windows змінює MAC-адреси зі встановленим **бітом локально адміністрованої адреси IEEE 802 (`LAA`, `0x02`)** (другий шістнадцятковий символ дорівнює `2, 6, A, E` — тут `7A:...`)! Щоразу при перепідключенні або зміні SSID планшет змінює MAC, що не збігається зі статичним записом MAB у `Clinical_Tablets`, провалюючи авторизацію ТА роздуваючи базу кінцевих точок ISE!'
        },
        'nac122-probe-c9800-client': {
          label: 'Перевірити `show wireless client summary` і телеметрію `Random MAC` на `C9800-WLC`',
          analysis:
            'Високосигнальне підтвердження: підтверджує, що планшет підключається з рандомізованим MAC `LAA` (`7a91...`), який не відповідає його заводському MAC, зареєстрованому в ISE.'
        },
        'nac122-probe-rf-roam': {
          label: 'Перевірити радіопокриття 5 GHz і лічильники роумінгу `802.11r` на `C9800-WLC`',
          analysis:
            'Марна проба (+6 хв MTTR): радіозвʼязок Wi-Fi RF встановлюється бездоганно; RADIUS MAB провалюється саме через відсутність MAC `LAA` у статичному білому списку.'
        },
        'nac122-probe-ise-ad': {
          label: 'Перевірити справність запитів до Active Directory на `ISE-PSN-01`',
          analysis:
            'Марна проба (+7 хв MTTR): статичний MAB перевіряє групи Endpoint Identity Groups в ISE, а не автентифікацію користувачів в Active Directory.'
        }
      },
      stage3Hypotheses: {
        'nac122-hyp-1': {
          label: 'Рандомізація MAC у мобільних ОС (біт `LAA` `x2/x6/xA/xE` у першому октеті) підміняє заводські MAC-адреси в `Med-Device-MAB`, знецінюючи статичні списки дозволу MAB та засмічуючи Context Visibility в ISE застарілими записами LAA MAC.',
          feedback:
            'Підтверджено доказами Етапу 2: `Calling-Station-ID` `7A:91:...` несе біт LAA (`A`), ISE позначає `Randomized MAC: True`, а Context Visibility накопичила 18,450 застарілих MAC.'
        },
        'nac122-hyp-2': {
          label: 'Catalyst 9800 перезаписує клієнтські MAC-адреси під час інкапсуляції CAPWAP.',
          feedback:
            'Спростовано: C9800 прозоро зберігає клієнтські MAC; сам клієнт ОС генерує адресу `LAA`.'
        },
        'nac122-hyp-3': {
          label: 'Ліцензування Cisco ISE Endpoint заблокувало всі MAB-автентифікації.',
          feedback:
            'Спростовано: медичні датчики з дійсним заводським MAC і далі проходять MAB; провалюються лише планшети з рандомізацією LAA.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac122-act-safe': {
            label: 'Переведіть керовані MDM клінічні iPad/планшети з крихкого MAB на **WPA2/WPA3-Enterprise `802.1X` (`EAP-TLS`)** із профілями Wi-Fi від MDM (Jamf/Intune розгортає клієнтський сертифікат і встановлює `DisableMACAddressRandomization=true` ЛИШЕ для корпоративного SSID `Med-Device-TLS`, якщо потрібна кореляція, тоді як ідентифікація криптографічно спирається на сертифікат X.509!), ТА налаштуйте в ISE правила для **Randomized MAC (`Endpoint:IsRandomizedMAC == True`)** + агресивну політику очищення (`7 днів` для кінцевих точок Unknown/LAA), щоб направляти решту пристроїв LAA до BYOD/Guest без засмічення статичних груп MAB.',
            feedback:
              'Правильне детерміністичне рішення: відвʼязує довіру до керованих планшетів від підроблюваних/змінних MAC-адрес завдяки сертифікатам EAP-TLS, водночас контролюючи трафік LAA та розростання бази кінцевих точок.'
          },
          'nac122-act-allow-laa-mab': {
            label: 'Створити в ISE Authorization Rule, яке пускає ВСІ пристрої з `Randomized MAC == True` напряму у VLAN `Clinical_Tablets`.',
            feedback:
              'Критичний пролом безпеки: пускає будь-який випадковий смартфон відвідувача з увімкненою функцією Private Wi-Fi Address безпосередньо в захищену клінічну мережу.'
          },
          'nac122-act-manual-readd': {
            label: 'Залишити статичний MAB і просити лікарів щодва тижні телефонувати до Helpdesk для повторної реєстрації нових рандомізованих MAC.',
            feedback:
              'Операційно нежиттєздатно та продовжує накопичувати мертві записи в БД: iOS/Android змінюють приватні MAC для кожного SSID та після скидань/оновлень ОС.'
          }
        },
        preconditions: [
          'Переконайтеся, що MDM (`Jamf` / `Intune`) керує клінічними планшетами iPad/Android та може доставляти сертифікати SCEP `EAP-TLS` + профілі SSID.',
          'Перевірте `Administration > Identity Management > Settings > Endpoint Purge` в ISE, щоб автоматичне очищення безпечно видаляло кінцеві точки `Unknown` / `Randomized MAC`.'
        ],
        riskWarning:
          'Ніколи не покладайтеся на статичний MAB для сучасних смартфонів і планшетів — усі провідні ОС типово вмикають рандомізацію MAC LAA; використовуйте `802.1X EAP-TLS` для керованого парку та умови ISE `Randomized MAC` із коротким TTL очищення для Guest/BYOD.',
        preventionSummary:
          'Автентифікуйте керовані кінцеві точки через `802.1X` EAP-TLS (відвʼязавши ідентичність від MAC), увімкніть правила виявлення Randomized MAC (біт `LAA`) в ISE та направляйте некеровані LAA-пристрої до порталу Guest/BYOD без засмічення статичних таблиць MAB.'
      }
    },
    {
      title: 'Randomizacja MAC w Apple/Android (bit `LAA` `0x02`) psuje statyczne listy MAB i przepełnia bazę punktów końcowych ISE',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ISE 3.4 / Catalyst 9800 Wireless / MAC Randomization (LAA)',
      stage1: {
        ticketSummary:
          'Szpitalne iPady personelu oraz tablety Android BYOD zarejestrowane na statycznej liście MAB (`Clinical_Tablets`) na SSID `Med-Device-MAB` nagle nie przechodzą autoryzacji za każdym razem przy ponownym połączeniu lub roamingu między budynkami — a Cisco ISE Context Visibility pokazuje teraz ponad 18,000 nieaktualnych wpisów `Unknown` MAC zużywających pojemność bazy punktów końcowych.',
        reportedTopology:
          'Tablety iPadOS 18 / Android 15 -> `C9800-WLC` (SSID `Med-Device-MAB` używające MAB) -> `ISE-PSN-01` (`Endpoint Identity Group: Clinical_Tablets`).',
        initialConstraints:
          'Nie otwieraj `Med-Device-MAB` dla nieuwierzytelnionego dostępu bez tożsamości urządzenia/użytkownika; zachowaj segmentację sieci klinicznej.'
      },
      stage2Probes: {
        'nac122-probe-ise-mac-laa': {
          label: 'Sprawdź ISE Live Logs (`Calling-Station-ID`, `Randomized MAC`) i przyrost punktów końcowych w Context Visibility',
          analysis:
            'Kluczowy dowód: funkcja "Private Wi-Fi Address" w iOS/iPadOS/Android/Windows rotuje adresy MAC z ustawionym **bitem Locally Administered Address IEEE 802 (`LAA`, `0x02`)** (drugi znak heksadecymalny to `2, 6, A, E` — tutaj `7A:...`)! Za każdym razem przy ponownym połączeniu lub zmianie SSID tablet zmienia MAC na inny niż statyczny wpis MAB w `Clinical_Tablets`, powodując błąd autoryzacji ORAZ rozrastanie się bazy punktów końcowych ISE!'
        },
        'nac122-probe-c9800-client': {
          label: 'Sprawdź `show wireless client summary` i telemetrię `Random MAC` na `C9800-WLC`',
          analysis:
            'Mocne potwierdzenie: potwierdza, że tablet łączy się ze zrandomizowanym adresem LAA MAC (`7a91...`), który nie pasuje do fabrycznego wypalonego MAC zarejestrowanego w ISE.'
        },
        'nac122-probe-rf-roam': {
          label: 'Zweryfikuj pokrycie radiowe 5 GHz oraz liczniki roamingu `802.11r` na `C9800-WLC`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): asocjacja radiowa Wi-Fi RF przebiega czysto; RADIUS MAB zawodzi, ponieważ MAC LAA nie widnieje na statycznej liście dozwolonych adresów.'
        },
        'nac122-probe-ise-ad': {
          label: 'Sprawdź kondycję zapytań do Active Directory na `ISE-PSN-01`',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): statyczny MAB weryfikuje grupy ISE Endpoint Identity Groups, a nie uwierzytelnianie użytkowników w Active Directory.'
        }
      },
      stage3Hypotheses: {
        'nac122-hyp-1': {
          label: 'Randomizacja MAC w mobilnych OS (bit `LAA` `x2/x6/xA/xE` w pierwszym oktecie) zastępuje fabryczne adresy MAC w `Med-Device-MAB`, unieważniając statyczne listy MAB i zalewając ISE Context Visibility nieaktualnymi wpisami LAA MAC.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `Calling-Station-ID` `7A:91:...` ma ustawiony bit LAA (`A`), ISE oznacza `Randomized MAC: True`, a Context Visibility zgromadziło 18,450 nieaktualnych adresów MAC.'
        },
        'nac122-hyp-2': {
          label: 'Catalyst 9800 przepisuje adresy MAC klientów podczas enkapsulacji CAPWAP.',
          feedback:
            'Obalone: C9800 przenosi adresy MAC klientów transparentnie; to system operacyjny klienta sam generuje adres `LAA`.'
        },
        'nac122-hyp-3': {
          label: 'Licencjonowanie Cisco ISE Endpoint zablokowało wszystkie uwierzytelnienia MAB.',
          feedback:
            'Obalone: prawidłowe czujniki medyczne z fabrycznym MAC nadal przechodzą MAB; zawodzą tylko tablety z randomizacją LAA.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac122-act-safe': {
            label: 'Przenieś zarządzane przez MDM kliniczne iPady/tablety z kruchego MAB na **WPA2/WPA3-Enterprise `802.1X` (`EAP-TLS`)** z profilami Wi-Fi wymuszanymi przez MDM (Jamf/Intune wypycha certyfikat klienta i ustawia `DisableMACAddressRandomization=true` TYLKO dla korporacyjnego SSID `Med-Device-TLS`, jeśli potrzebna jest korelacja, podczas gdy zaufanie opiera się kryptograficznie na certyfikacie X.509!), ORAZ skonfiguruj w ISE reguły polityk **Randomized MAC (`Endpoint:IsRandomizedMAC == True`)** + agresywną politykę czyszczenia (`7 dni` dla punktów Unknown/LAA), aby kierować pozostałe urządzenia LAA do BYOD/Guest bez zaśmiecania statycznych grup MAB.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: odrywa zaufanie do zarządzanych tabletów od łatwych do sfałszowania/rotujących adresów MAC dzięki certyfikatom EAP-TLS, kontrolując jednocześnie ruch LAA i rozrost bazy Endpoint DB.'
          },
          'nac122-act-allow-laa-mab': {
            label: 'Utwórz regułę autoryzacji ISE wpuszczającą WSZYSTKIE urządzenia z `Randomized MAC == True` bezpośrednio do VLAN `Clinical_Tablets`.',
            feedback:
              'Krytyczne naruszenie bezpieczeństwa: wpuszcza dowolny przypadkowy smartfon gościa z włączonym Private Wi-Fi Address prosto do chronionej sieci klinicznej.'
          },
          'nac122-act-manual-readd': {
            label: 'Zostaw statyczny MAB i poproś personel medyczny o zgłaszanie nowych zrandomizowanych MAC do Helpdesku co 2 tygodnie.',
            feedback:
              'Operacyjnie nie do utrzymania i nadal powoduje wyciek nieaktualnych wpisów w bazie: iOS/Android rotują prywatne adresy MAC per SSID oraz po aktualizacjach/resetach OS.'
          }
        },
        preconditions: [
          'Zweryfikuj, czy MDM (`Jamf` / `Intune`) zarządza klinicznymi iPadami/tabletami Android i potrafi wypchnąć certyfikaty SCEP `EAP-TLS` + profile SSID.',
          'Sprawdź `Administration > Identity Management > Settings > Endpoint Purge` w ISE, aby automatyczne czyszczenie bezpiecznie usuwało punkty końcowe `Unknown` / `Randomized MAC`.'
        ],
        riskWarning:
          'Nigdy nie opieraj się na statycznym MAB dla nowoczesnych smartfonów i tabletów — każdy współczesny system domyślnie włącza randomizację MAC LAA; stosuj `802.1X EAP-TLS` dla flot zarządzanych oraz warunki ISE `Randomized MAC` z krótkim czasem TTL czyszczenia dla Guest/BYOD.',
        preventionSummary:
          'Uwierzytelniaj zarządzane punkty końcowe przez `802.1X` EAP-TLS (oddzielając tożsamość od adresu MAC), włącz reguły wykrywania Randomized MAC (bit `LAA`) w ISE i kieruj niezarządzane urządzenia LAA do onboardingu Guest/BYOD bez zaśmiecania statycznych tabel MAB.'
      }
    }
  );

  // 123. nac-sim-pan-sync-stale
  reg(
    'nac-sim-pan-sync-stale',
    {
      title: 'Порушена реплікація PAN-to-PSN у Cisco ISE залишає віддалений PSN зі застарілими вчорашніми політиками',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 Distributed Deployment / Replication',
      stage1: {
        ticketSummary:
          'Інженер 3 години тому додав 25 нових підрядних кінцевих точок і оновив Authorization Rule на Primary PAN (`ISE-PAN-01`). Користувачі в штаб-квартирі, які проходять автентифікацію через `ISE-PSN-01`, отримують оновлену політику бездоганно, тоді як користувачі філії в Токіо на локальному `ISE-PSN-TYO` (`10.80.10.11`) і далі потрапляють під учорашнє видалене правило та отримують відмову для нових пристроїв.',
        reportedTopology:
          'Primary PAN (`ISE-PAN-01`, `10.50.10.5`) --(WAN IPsec)--> віддалений PSN у Токіо (`ISE-PSN-TYO`, `10.80.10.11`).',
        initialConstraints:
          'Не переводьте комутатори в Токіо назавжди через високозатримковий транстихоокеанський WAN на `ISE-PSN-01` і не підвищуйте завчасно Secondary PAN без зʼясування причин збою реплікації.'
      },
      stage2Probes: {
        'nac123-probe-deployment-sync': {
          label: 'Перевірити статус реплікації `System > Deployment` в ISE та `show disks` / `show application status ise` на `ISE-PSN-TYO`',
          analysis:
            'Високосигнальний доказ: `ISE-PSN-TYO` перебуває у стані **`Out of Sync` уже 26 годин**, оскільки його розділ `/opt` заповнився на **`99%` / `0 MB вільно`** (плюс будь-який заблокований порт реплікації `TCP 12001`/`1521` зриває синхронізацію БД)! Коли `/opt` переповнюється або реплікація падає, віддалений PSN продовжує обслуговувати **застарілу локальну кешовану базу Oracle/конфігурації** від учора, відкидаючи нові оновлення політик PAN!'
        },
        'nac123-probe-wan-ports': {
          label: 'Перевірити досяжність портів реплікації PAN-to-PSN (`TCP 12001`, `1521`, `8905`, `443`) і логи `ise-psc.log`',
          analysis:
            'Високосигнальне підтвердження: підтверджує, що `ISE-PAN-01` не зміг записати пакети реплікації конфігурації на `ISE-PSN-TYO` саме через вичерпання дискового простору `/opt` на токійському вузлі.'
        },
        'nac123-probe-tokyo-switch': {
          label: 'Перевірити `show aaa servers` на токійському `C9300-TYO-SW01`',
          analysis:
            'Марна проба (+6 хв MTTR): комутатори в Токіо стабільно спілкуються з `ISE-PSN-TYO` — що й маскує проблему, доки не перевірити статус Deployment Sync в ISE.'
        },
        'nac123-probe-ad-tyo': {
          label: 'Перевірити реплікацію Active Directory DC у Токіо',
          analysis:
            'Марна проба (+7 хв MTTR): AD синхронізовано чисто; відсутні зміни політик і нові внутрішні/кінцеві записи ISE застрягли всередині власної черги реплікації PAN-to-PSN в ISE.'
        }
      },
      stage3Hypotheses: {
        'nac123-hyp-1': {
          label: '`ISE-PSN-TYO` перебуває у стані `Out of Sync` із `ISE-PAN-01` (переповнення диска `/opt` на `99%` блокує запис реплікації БД), через що токійський PSN застосовує вчорашню кешовану політику авторизації.',
          feedback:
            'Підтверджено доказами Етапу 2: Deployment UI показує `Out of Sync (26h)`, `show disks` підтверджує заповнення `/opt 99%`, а `ise-psc.log` фіксує помилки запису реплікації.'
        },
        'nac123-hyp-2': {
          label: 'Комутатори Catalyst у Токіо локально закешували вчорашню політику авторизації ISE.',
          feedback:
            'Спростовано: комутатори Catalyst не кешують правила політик ISE; застарілі рішення `Access-Accept` / `DenyAccess` повертав саме `ISE-PSN-TYO`.'
        },
        'nac123-hyp-3': {
          label: 'Зміни політик на ISE PAN потребують перезавантаження кожного PSN, щоб набути чинності.',
          feedback:
            'Спростовано: у штаб-квартирі `ISE-PSN-01` застосував оновлення динамічно за секунди через справну реплікацію PAN-to-PSN.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac123-act-safe': {
            label: 'Безпечно звільніть місце на диску `/opt` на `ISE-PSN-TYO` (видаліть застарілі локальні дампи памʼяті, старі пакети підтримки й надлишкові логи через авторизований CLI Cisco ISE `application configure ise` / `delete` — НІКОЛИ не видаляйте файли наосліп із root OS), перевірте відкритість портів реплікації PAN<->PSN (`TCP 12001, 1521, 8905, 443`), запустіть **Manual Sync (`Sync`)** виключно для `ISE-PSN-TYO` з GUI `ISE-PAN-01` (`Administration > System > Deployment`) і дочекайтеся статусу `Sync Completed` перед повторним тестом у Токіо.',
            feedback:
              'Правильне детерміністичне рішення: безпечно усуває блокування диска `/opt`, відновлює повний паритет бази даних Primary PAN -> Tokyo PSN і повертає Токіо до актуального локального застосування політик.'
          },
          'nac123-act-promote-secondary': {
            label: 'Негайно примусово підвищити Secondary PAN до Primary PAN.',
            feedback:
              'Ризиковано й неефективно: створює зайвий фейловер PAN / ризик split-brain і однаково не може записати дані на заповнений диск `/opt` вузла `ISE-PSN-TYO`.'
          },
          'nac123-act-deregister-blind': {
            label: 'Одразу в робочий час розреєструвати та видалити `ISE-PSN-TYO` із кластера.',
            feedback:
              'Порушує обмеження та зриває локальну автентифікацію в Токіо: розреєстрація перезапускає сервіси ISE та змушує комутатори в Токіо переходити на високозатримковий WAN PSN (або викликає простій).'
          }
        },
        preconditions: [
          'Зробіть свіжу резервну копію Configuration & Operational Backup на `ISE-PAN-01` перед запуском `Manual Sync` або очищенням логів.',
          'Перевірте `dir disk:/` на `ISE-PSN-TYO` (каталоги `support-bundles`, `corefiles`, `backup`, `log`), щоб зʼясувати причину заповнення `/opt` на `99%` (наприклад, забутий запис debug/tcpdump чи нерозібраний support bundle).'
        ],
        riskWarning:
          'Ніколи не запускайте `Manual Sync` одночасно на десятках вузлів PSN у пікові ранкові години логінів (`Manual Sync` викликає повне пересилання знімка БД і тимчасовий перезапуск сервісів ISE на цільовому PSN — синхронізуйте лише один розсинхронізований вузол `ISE-PSN-TYO`!).',
        preventionSummary:
          'Безперервно контролюйте статус реплікації ISE Deployment (`TCP 12001`/`1521`/`8905`) і заповнення диска `/opt`, та виконуйте контрольований `Manual Sync` із Primary PAN щоразу, коли віддалений PSN відстає.'
      }
    },
    {
      title: 'Uszkodzona replikacja PAN-to-PSN w Cisco ISE powoduje, że zdalny PSN egzekwuje nieaktualne wczorajsze polityki',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 Distributed Deployment / Replication',
      stage1: {
        ticketSummary:
          'Inżynier dodał 25 nowych punktów końcowych podwykonawców oraz zaktualizował Authorization Rule na Primary PAN (`ISE-PAN-01`) 3 godziny temu. Użytkownicy w centrali HQ uwierzytelniający się przez `ISE-PSN-01` otrzymują zaktualizowaną politykę bezbłędnie, lecz użytkownicy oddziału w Tokio uwierzytelniający się przez lokalny `ISE-PSN-TYO` (`10.80.10.11`) wciąż trafiają na wczorajszą usuniętą regułę i dostają odmowę dla nowych urządzeń.',
        reportedTopology:
          'Primary PAN (`ISE-PAN-01`, `10.50.10.5`) --(WAN IPsec)--> zdalny PSN w Tokio (`ISE-PSN-TYO`, `10.80.10.11`).',
        initialConstraints:
          'Nie przekierowuj przełączników w Tokio na stałe przez wysokoopóźnieniowy WAN transpacyficzny do `ISE-PSN-01` ani nie promuj przedwcześnie Secondary PAN bez zbadania przyczyn problemu z replikacją.'
      },
      stage2Probes: {
        'nac123-probe-deployment-sync': {
          label: 'Sprawdź status replikacji ISE `System > Deployment` oraz `show disks` / `show application status ise` na `ISE-PSN-TYO`',
          analysis:
            'Kluczowy dowód: `ISE-PSN-TYO` ma status **`Out of Sync` od 26 godzin**, ponieważ jego partycja `/opt` osiągnęła **`99%` / `0 MB wolnego miejsca`** (dodatkowo zablokowane porty replikacji `TCP 12001`/`1521` przerywają synchronizację DB)! Gdy `/opt` się przepełni lub replikacja zawiedzie, zdalny PSN nadal obsługuje swoją **nieaktualną lokalną bazę Oracle/konfiguracji z poprzedniego dnia**, odrzucając nowe aktualizacje polityk z PAN!'
        },
        'nac123-probe-wan-ports': {
          label: 'Zweryfikuj osiągalność portów replikacji PAN-to-PSN (`TCP 12001`, `1521`, `8905`, `443`) i logi `ise-psc.log`',
          analysis:
            'Mocne potwierdzenie: potwierdza, że `ISE-PAN-01` nie zdołał zapisać pakietów replikacji konfiguracji w `ISE-PSN-TYO` wskutek wyczerpania przestrzeni dyskowej `/opt` na węźle w Tokio.'
        },
        'nac123-probe-tokyo-switch': {
          label: 'Sprawdź `show aaa servers` na tokijskim `C9300-TYO-SW01`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): przełączniki w Tokio komunikują się płynnie z `ISE-PSN-TYO` — co usypia czujność aż do sprawdzenia statusu Deployment Sync w ISE.'
        },
        'nac123-probe-ad-tyo': {
          label: 'Zweryfikuj replikację Active Directory DC w Tokio',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): AD jest zsynchronizowane bez błędów; brakujące zmiany polityk oraz nowe wpisy wewnętrzne/punktów końcowych ISE utknęły we własnej kolejce replikacji PAN-to-PSN w ISE.'
        }
      },
      stage3Hypotheses: {
        'nac123-hyp-1': {
          label: '`ISE-PSN-TYO` jest `Out of Sync` względem `ISE-PAN-01` (`99%` zapełnienia dysku `/opt` uniemożliwia zapisy replikacji DB), przez co tokijski PSN serwuje wczorajszą zbuforowaną politykę autoryzacji.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: Deployment UI pokazuje `Out of Sync (26h)`, `show disks` potwierdza zapełnienie `/opt 99%`, a `ise-psc.log` rejestruje błędy zapisu replikacji.'
        },
        'nac123-hyp-2': {
          label: 'Przełączniki Catalyst w Tokio zbuforowały lokalnie wczorajszą politykę autoryzacji ISE.',
          feedback:
            'Obalone: przełączniki Catalyst nie cachują reguł polityk ISE; to sam `ISE-PSN-TYO` zwracał nieaktualne decyzje `Access-Accept` / `DenyAccess`.'
        },
        'nac123-hyp-3': {
          label: 'Zmiany polityk na ISE PAN wymagają restartu każdego PSN, aby zaczęły działać.',
          feedback:
            'Obalone: `ISE-PSN-01` w HQ wdrożył aktualizacje dynamicznie w kilka sekund dzięki sprawnej replikacji PAN-to-PSN.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac123-act-safe': {
            label: 'Bezpiecznie zwolnij miejsce na dysku `/opt` w `ISE-PSN-TYO` (usuń stare lokalne zrzuty pamięci, stare pakiety wsparcia oraz nadmiarowe logi przez autoryzowany CLI Cisco ISE `application configure ise` / `delete` — NIGDY arbitralnym usuwaniem z poziomu roota OS), zweryfikuj otwarcie portów replikacji PAN<->PSN (`TCP 12001, 1521, 8905, 443`), wykonaj **Manual Sync (`Sync`)** wyłącznie dla `ISE-PSN-TYO` z GUI `ISE-PAN-01` (`Administration > System > Deployment`) i poczekaj na status `Sync Completed` przed ponownym testem w Tokio.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: bezpiecznie usuwa blokadę dysku `/opt`, przywraca pełną spójność bazy danych Primary PAN -> Tokyo PSN i przywraca w Tokio aktualne lokalne egzekwowanie polityk.'
          },
          'nac123-act-promote-secondary': {
            label: 'Natychmiast wymuś promocję Secondary PAN do Primary PAN.',
            feedback:
              'Ryzykowne i nieskuteczne: wywołuje niepotrzebne przełączenie PAN / ryzyko split-brain i nadal nie może zapisać danych na zapełnionym dysku `/opt` w `ISE-PSN-TYO`.'
          },
          'nac123-act-deregister-blind': {
            label: 'Wyrejestruj i usuń `ISE-PSN-TYO` z klastra od razu w godzinach pracy.',
            feedback:
              'Narusza ograniczenie i przerywa lokalne uwierzytelnianie w Tokio: wyrejestrowanie restartuje usługi ISE i zmusza przełączniki z Tokio do korzystania z wysokoopóźnieniowych PSN przez WAN (lub powoduje awarię).'
          }
        },
        preconditions: [
          'Wykonaj świeżą kopię Configuration & Operational Backup na `ISE-PAN-01` przed uruchomieniem `Manual Sync` lub czyszczeniem logów.',
          'Sprawdź `dir disk:/` na `ISE-PSN-TYO` (`support-bundles`, `corefiles`, `backup`, archiwa `log`), aby ustalić, dlaczego `/opt` osiągnęło `99%` (np. zapomniane przechwytywanie debug/tcpdump lub nieusunięty pakiet support bundle).'
        ],
        riskWarning:
          'Nigdy nie uruchamiaj `Manual Sync` na kilkudziesięciu węzłach PSN naraz w godzinach porannego szczytu logowań (`Manual Sync` wypycha pełną migawkę bazy danych i chwilowo przeładowuje usługi ISE na docelowym PSN — synchronizuj tylko jeden rozsynchronizowany węzeł `ISE-PSN-TYO`!).',
        preventionSummary:
          'Monitoruj nieprzerwanie status replikacji ISE Deployment (`TCP 12001`/`1521`/`8905`) oraz zajętość dysku `/opt`, i wykonuj kontrolowany `Manual Sync` z Primary PAN zawsze, gdy zdalny PSN zostaje w tyle.'
      }
    }
  );

  // 124. nac-sim-byod-hsts-portal
  reg(
    'nac-sim-byod-hsts-portal',
    {
      title: 'Портал BYOD Captive Portal заблоковано помилкою сертифіката HSTS у браузері (`NET::ERR_CERT_AUTHORITY_INVALID`)',
      severity: 'P2 - Високий',
      vendorDomain: 'Cisco ISE 3.4 BYOD / Captive Portal / TLS HSTS',
      stage1: {
        ticketSummary:
          'Особисті iPhone та ноутбуки нових співробітників, що підключаються до SSID `BYOD-Onboard` (потік Single-SSID BYOD), провалюють перенаправлення на портал автентифікації — Chrome, Edge і Safari виводять жорстку помилку HSTS **`NET::ERR_CERT_AUTHORITY_INVALID`** **без кнопки "Продовжити все одно"**, через що користувачі навіть не можуть відкрити майстер підключення ISE BYOD NSP/випуску сертифікатів.',
        reportedTopology:
          'Особисті iOS/Android/Windows BYOD -> `C9800-WLC` (SSID `BYOD-Onboard` -> перенаправлення CWA на `https://byod.corp.example:8443/portal/...`) -> `ISE-PSN-01` (сертифікат `Portal`, виданий внутрішнім приватним Enterprise Sub-CA).',
        initialConstraints:
          'Некеровані особисті пристрої BYOD НЕ ПОВИННІ вимагати ручного імпорту внутрішнього Enterprise Root CA ще до того, як вони зможуть відкрити портал реєстрації.'
      },
      stage2Probes: {
        'nac124-probe-portal-cert': {
          label: 'Перевірити ланцюжок сертифіката ISE `Portal` (`TCP 8443`) і URL перенаправлення Captive Portal',
          analysis:
            'Високосигнальний доказ: класична **пастка PKI + HSTS "курка чи яйце"** у BYOD! Некеровані особисті пристрої ще не довіряють вашому внутрішньому Enterprise Sub-CA (саме для його отримання вони й заходять на портал BYOD!). Надання сертифіката `Portal` для `byod.corp.example:8443`, підписаного внутрішнім приватним CA — особливо під батьківським доменом HSTS з `includeSubDomains` — змушує браузери жорстко блокувати вхід із `NET::ERR_CERT_AUTHORITY_INVALID` без можливості ігнорування!'
        },
        'nac124-probe-cwa-redirect': {
          label: 'Перевірити `ACL-BYOD-REDIRECT`, опцію DHCP `114` (`RFC 8910`) і поведінку перехоплення HTTP на `C9800-WLC`',
          analysis:
            'Високосигнальне підтвердження: перехоплення захищених HSTS HTTPS-сайтів безпосередньо на WLC ТА предʼявлення недовіреного сертифіката Portal від внутрішнього CA на порту `:8443` гарантовано спричиняють жорстке блокування HSTS у браузері (`ERR_CERT_AUTHORITY_INVALID`).'
        },
        'nac124-probe-ise-scep': {
          label: 'Перевірити профіль ISE SCEP / Internal CA у `Work Centers > BYOD`',
          analysis:
            'Марна проба (+6 хв MTTR): механізм BYOD SCEP запускається ЛИШЕ ПІСЛЯ того, як користувач авторизується на вебпорталі `:8443`.'
        },
        'nac124-probe-radius-auth': {
          label: 'Перевірити ISE RADIUS Live Logs для початкової асоціації BYOD MAB',
          analysis:
            'Марна проба (+7 хв MTTR): сигналізація перенаправлення RADIUS працює справно; блокування стається під час перевірки TLS/HSTS у браузері на `:8443`.'
        }
      },
      stage3Hypotheses: {
        'nac124-hyp-1': {
          label: 'Сертифікат `Portal` на порту `:8443` в ISE підписано внутрішнім приватним CA (недовіреним для некерованих пристроїв BYOD) під доменом із політикою HSTS (`corp.example`) + перехоплення HTTPS, що спричиняє неможливу до обходу помилку `NET::ERR_CERT_AUTHORITY_INVALID`.',
          feedback:
            'Підтверджено доказами Етапу 2: `openssl s_client` показує `Issuer: Corp-Internal-Issuing-SubCA`, тоді як `*.corp.example` примусово застосовує HSTS `includeSubDomains`.'
        },
        'nac124-hyp-2': {
          label: 'Порт `8443` заблоковано списком `ACL-BYOD-REDIRECT`.',
          feedback:
            'Спростовано: браузер фактично підключився до `byod.corp.example:8443`, отримав сертифікат TLS ServerHello й перервав сесію саме через недовірений CA під дією HSTS.'
        },
        'nac124-hyp-3': {
          label: 'Single-SSID BYOD не підтримується на Cisco Catalyst 9800.',
          feedback:
            'Спростовано: C9800 + ISE підтримують і Single-SSID (повторна автентифікація CoA після встановлення сертифіката EAP-TLS), і Dual-SSID (`BYOD-Onboard` -> `Corp-Secure`), за умови що початковий сертифікат Portal публічно довірений!'
        }
      },
      stage4Remediation: {
        actions: {
          'nac124-act-safe': {
            label: 'Привʼяжіть **публічно довірений TLS-сертифікат** (від DigiCert/GlobalSign/ACME Let’s Encrypt для FQDN `byod.corp.example`, окремий від внутрішнього сертифіката `EAP Authentication`!) до ролі сертифіката **`Portal`** в ISE на всіх вузлах PSN, вимкніть перехоплення HTTPS (ніяких пасток перенаправлення HTTPS на сайтах HSTS — покладайтеся на штатний HTTP-детектор CNA в ОС + **`RFC 8910` DHCP Option `114`** `https://byod.corp.example:8443/...`), і підтримуйте чистий потік Dual-SSID (`Onboard` -> `Corp-TLS`) або Single-SSID CoA.',
            feedback:
              'Правильне детерміністичне рішення: кожна некерована ОС BYOD "з коробки" довіряє публічному WebPKI CA, повністю усуваючи глухий кут HSTS/Untrusted-CA та дозволяючи безпечно випустити внутрішні сертифікати EAP-TLS.'
          },
          'nac124-act-http-portal': {
            label: 'Знизити протокол порталу ISE BYOD та Guest із HTTPS `8443` на нешифрований HTTP `80`.',
            feedback:
              'Критичний ризик безпеки: передає облікові дані AD/SSO співробітників відкритим текстом у бездротовому SSID для гостьового/BYOD підключення.'
          },
          'nac124-act-manual-ca-email': {
            label: 'Надіслати приватний Root CA `.cer` на особисті телефони електронною поштою та проінструктувати користувачів вручну вимкнути HSTS.',
            feedback:
              'Порушує обмеження і створює жахливий UX: користувачі не мають доступу до корпоративної пошти до завершення онбордингу, а браузери навмисно забороняють вимикати HSTS у попередньо завантажених/закріплених зонах.'
          }
        },
        preconditions: [
          'Чітко розділяйте ролі сертифікатів в ISE: **`EAP Authentication`** використовує внутрішній Enterprise Sub-CA (закріплений через Intune/GPO), тоді як **`Portal`** (`Guest`/`BYOD`/`Sponsor` HTTPS `:8443`) використовує **публічно довірений CA** (SAN відповідає `byod.corp.example` / `ise-psn*.corp.example`)!',
          'Переконайтеся, що DNS коректно розпізнає `byod.corp.example` усередині переднавчального VLAN BYOD (винятки `deny` у `ACL-BYOD-REDIRECT` для DNS + `:8443`).'
        ],
        riskWarning:
          'Ніколи не використовуйте сертифікат `Admin` внутрішнього CA ISE повторно для ролі `Portal` на SSID Guest/BYOD, і врахуйте, що зміна привʼязки сертифіката `Portal` в ISE тимчасово перезапускає веб-рівень Portal/Application (~3–5 хв на вузол PSN) — оновлюйте PSN послідовно!',
        preventionSummary:
          'Обслуговуйте портали ISE BYOD/Guest (`TCP/8443`) за допомогою публічно довіреного TLS-сертифіката, що відповідає FQDN порталу, коректно використовуйте `RFC 8910` DHCP Option `114` / HTTP-тригери та уникайте HTTPS-доменів із HSTS як початкових captive-проб.'
      }
    },
    {
      title: 'Portal BYOD Captive Portal zablokowany przez błąd certyfikatu HSTS w przeglądarce (`NET::ERR_CERT_AUTHORITY_INVALID`)',
      severity: 'P2 - Wysoki',
      vendorDomain: 'Cisco ISE 3.4 BYOD / Captive Portal / TLS HSTS',
      stage1: {
        ticketSummary:
          'Prywatne iPhone’y i laptopy nowych pracowników łączące się z SSID `BYOD-Onboard` (przepływ Single-SSID BYOD) zawodzą przy przekierowaniu captive portal — Chrome, Edge oraz Safari wyświetlają twardy błąd HSTS **`NET::ERR_CERT_AUTHORITY_INVALID`** **bez przycisku "Kontynuuj mimo to"**, uniemożliwiając użytkownikom nawet dotarcie do kreatora ISE BYOD NSP/wydawania certyfikatów.',
        reportedTopology:
          'Prywatne iOS/Android/Windows BYOD -> `C9800-WLC` (SSID `BYOD-Onboard` -> przekierowanie CWA do `https://byod.corp.example:8443/portal/...`) -> `ISE-PSN-01` (certyfikat `Portal` wydany przez wewnętrzny prywatny Enterprise Sub-CA).',
        initialConstraints:
          'Niezarządzane prywatne urządzenia BYOD NIE MOGĄ wymagać ręcznego importowania wewnętrznego Enterprise Root CA jeszcze przed możliwością otwarcia portalu rejestracji.'
      },
      stage2Probes: {
        'nac124-probe-portal-cert': {
          label: 'Sprawdź łańcuch certyfikatu ISE `Portal` (`TCP 8443`) oraz URL przekierowania Captive Portal',
          analysis:
            'Kluczowy dowód: klasyczna **pułapka PKI + HSTS typu "jajko czy kura"** w BYOD! Niezarządzane urządzenia prywatne nie ufają jeszcze wewnętrznemu Enterprise Sub-CA (właśnie po to wchodzą na portal BYOD, aby go pobrać!). Serwowanie `Portal` na `byod.corp.example:8443` z certyfikatem podpisanym przez wewnętrzne prywatne CA — szczególnie pod domeną nadrzędną z HSTS `includeSubDomains` — sprawia, że przeglądarki twardo blokują sesję błędem `NET::ERR_CERT_AUTHORITY_INVALID` bez możliwości obejścia!'
        },
        'nac124-probe-cwa-redirect': {
          label: 'Sprawdź `ACL-BYOD-REDIRECT` i opcję DHCP `114` (`RFC 8910`) / przechwytywanie HTTP na `C9800-WLC`',
          analysis:
            'Mocne potwierdzenie: bezpośrednie przechwytywanie stron HTTPS chronionych przez HSTS na WLC ORAZ prezentowanie niezaufanego certyfikatu Portal z wewnętrznego CA na porcie `:8443` gwarantują blokady HSTS w przeglądarce (`ERR_CERT_AUTHORITY_INVALID`).'
        },
        'nac124-probe-ise-scep': {
          label: 'Sprawdź profil ISE SCEP / Internal CA w `Work Centers > BYOD`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): silnik BYOD SCEP uruchamia się dopiero PO zalogowaniu użytkownika na portalu WWW `:8443`.'
        },
        'nac124-probe-radius-auth': {
          label: 'Sprawdź ISE RADIUS Live Logs dla wstępnej asocjacji BYOD MAB',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): sygnalizacja przekierowania RADIUS działa poprawnie; blokada następuje podczas weryfikacji TLS/HSTS przez przeglądarkę na `:8443`.'
        }
      },
      stage3Hypotheses: {
        'nac124-hyp-1': {
          label: 'Certyfikat `Portal` na porcie `:8443` w ISE jest podpisany przez wewnętrzne prywatne CA (niezaufane dla niezarządzanych urządzeń BYOD) w domenie objętej HSTS (`corp.example`) + przechwytywanie HTTPS, wywołując nieomijalny błąd `NET::ERR_CERT_AUTHORITY_INVALID`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: `openssl s_client` pokazuje `Issuer: Corp-Internal-Issuing-SubCA`, podczas gdy `*.corp.example` wymusza HSTS `includeSubDomains`.'
        },
        'nac124-hyp-2': {
          label: 'Port `8443` jest zablokowany przez `ACL-BYOD-REDIRECT`.',
          feedback:
            'Obalone: przeglądarka faktycznie połączyła się z `byod.corp.example:8443`, odebrała certyfikat TLS ServerHello i przerwała połączenie właśnie na niezaufanym CA pod HSTS.'
        },
        'nac124-hyp-3': {
          label: 'Single-SSID BYOD nie jest obsługiwane na Cisco Catalyst 9800.',
          feedback:
            'Obalone: C9800 + ISE obsługuje zarówno Single-SSID (ponowne uwierzytelnienie CoA po instalacji certyfikatu EAP-TLS), jak i Dual-SSID (`BYOD-Onboard` -> `Corp-Secure`), o ile wstępny certyfikat Portal jest publicznie zaufany!'
        }
      },
      stage4Remediation: {
        actions: {
          'nac124-act-safe': {
            label: 'Podepnij **publicznie zaufany certyfikat TLS** (z DigiCert/GlobalSign/ACME Let’s Encrypt pasujący do FQDN `byod.corp.example`, osobny od wewnętrznego certyfikatu `EAP Authentication`!) pod rolę certyfikatu **`Portal`** w ISE na wszystkich PSN, wyłącz przechwytywanie HTTPS (bez pułapek przekierowania na stronach HSTS — polegaj na natywnym wykrywaniu captive HTTP CNA w OS + **`RFC 8910` DHCP Option `114`** `https://byod.corp.example:8443/...`), oraz utrzymaj czyste Dual-SSID (`Onboard` -> `Corp-TLS`) lub Single-SSID CoA.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: każdy niezarządzany system BYOD ufa publicznemu WebPKI CA natywnie od razu po wyjęciu z pudełka, całkowicie eliminując blokady HSTS/Untrusted-CA przy jednoczesnym bezpiecznym wydawaniu wewnętrznych certyfikatów EAP-TLS.'
          },
          'nac124-act-http-portal': {
            label: 'Obniż protokół portalu ISE BYOD i Guest z HTTPS `8443` do nieszyfrowanego HTTP `80`.',
            feedback:
              'Poważne zagrożenie bezpieczeństwa: przesyła poświadczenia logowania AD/SSO pracowników jawnym tekstem w sieci bezprzewodowej otwartej/BYOD.'
          },
          'nac124-act-manual-ca-email': {
            label: 'Wyślij prywatny Root CA `.cer` e-mailem na prywatne telefony i poinstruuj użytkowników, aby ręcznie wyłączyli HSTS.',
            feedback:
              'Narusza ograniczenie i daje fatalny UX: użytkownicy nie mają dostępu do poczty firmowej przed onboardingiem, a przeglądarki celowo blokują wyłączanie HSTS w strefach preloaded/pinned.'
          }
        },
        preconditions: [
          'Utrzymuj przejrzysty podział ról certyfikatów w ISE: **`EAP Authentication`** używa wewnętrznego Enterprise Sub-CA (przypiętego przez Intune/GPO), natomiast **`Portal`** (`Guest`/`BYOD`/`Sponsor` HTTPS `:8443`) używa **publicznie zaufanego CA** (SAN pasujący do `byod.corp.example` / `ise-psn*.corp.example`)!',
          'Zweryfikuj, czy DNS rozwiązuje `byod.corp.example` poprawnie w pre-autoryzacyjnym VLAN BYOD (wyjątki `deny` w `ACL-BYOD-REDIRECT` dla DNS + `:8443`).'
        ],
        riskWarning:
          'Nigdy nie używaj ponownie certyfikatu `Admin` z wewnętrznego CA ISE dla roli `Portal` w sieciach Guest/BYOD i pamiętaj, że zmiana przypisania certyfikatu `Portal` w ISE na krótko restartuje warstwę WWW Portal/Application (~3–5 min na PSN) — aktualizuj PSN po kolei!',
        preventionSummary:
          'Udostępniaj portale ISE BYOD/Guest (`TCP/8443`) za pomocą publicznie zaufanego certyfikatu TLS dopasowanego do FQDN portalu, korzystaj poprawnie z `RFC 8910` DHCP Option `114` / wyzwalaczy HTTP i unikaj domen HTTPS z HSTS jako wstępnych sond captive.'
      }
    }
  );

  // 125. nac-sim-posture-coa-bounce
  reg(
    'nac-sim-posture-coa-bounce',
    {
      title: 'ISE Posture застрягає у стані `Pending` і обриває активні дзвінки VoIP через CoA `Port Bounce` на портах `multi-domain`',
      severity: 'P1 - Критичний',
      vendorDomain: 'Cisco ISE 3.4 Posture / AnyConnect / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'Користувачі з ноутбуками Windows 11, підключеними за IP-телефонами Cisco 8851 (`multi-domain`), щоранку повідомляють про два збої: (1) щойно агент AnyConnect ISE Posture завершує перевірку відповідності (compliance), їхній активний дзвінок на Cisco IP Phone повністю обривається на 12 секунд, і (2) ноутбуки циклічно застрягають у статусі `Posture = Pending` / `Unknown`, повторно перезапускаючи етап Discovery.',
        reportedTopology:
          'Ноутбук Windows 11 (AnyConnect ISE Posture) -> Cisco 8851 IP Phone (`multi-domain`) -> `C9300-FL2-SW01` (`Gi1/0/1–48`) -> `ISE-PSN-01` (глобальне налаштування Posture `CoA Type: Port Bounce`).',
        initialConstraints:
          'Збережіть обовʼязкову перевірку відповідності Posture (блокування невідповідних хостів у `Remediation_dACL`), водночас усунувши обриви VoIP-дзвінків і зациклення `Pending`.'
      },
      stage2Probes: {
        'nac125-probe-ise-coa-type': {
          label: 'Перевірити налаштування ISE Posture CoA, Live Logs (`Port Bounce`) і флапи лінку в syslog Catalyst',
          analysis:
            'Високосигнальний доказ: глобальна опція Posture в ISE — **`Port Bounce`** (`bounce-host-port`), яка виконує реальний фізичний імпульс `shut/no shut` на `Gi1/0/11`! На порту `multi-domain` Voice+Data скидання `Gi1/0/11` **вимикає живий Cisco IP Phone**, обриваючи активний дзвінок VoIP ТА скидаючи стан NIC/DHCP/AnyConnect ноутбука, через що AnyConnect наново запускає Posture Discovery (петля `Pending`)!'
        },
        'nac125-probe-posture-agent': {
          label: 'Перевірити, чи змінює авторизація Posture VLAN чи лише dACL на `C9300-FL2-SW01`',
          analysis:
            'Високосигнальне підтвердження: і `Pending`, і `Compliant` профілі перебувають в **тому самому VLAN (`110`)** і змінюють лише `dACL`! Використання `Port Bounce` замість **`CoA Reauthenticate`** є цілковито зайвим і руйнівним для підключених за телефонами VoIP-сесій.'
        },
        'nac125-probe-phone-cdp': {
          label: 'Перевірити `show cdp neighbors` і бюджет PoE на `Gi1/0/11`',
          analysis:
            'Марна проба (+6 хв MTTR): апаратне живлення PoE справне; 12-секундний простій виникає виключно через фізичний CoA `bounce-host-port`.'
        },
        'nac125-probe-posture-rules': {
          label: 'Перевірити умови відповідності AV/BitLocker для AnyConnect Posture в ISE',
          analysis:
            'Марна проба (+7 хв MTTR): умови Posture уже оцінюють пристрій як `Compliant` за 13 секунд до того, як сам `CoA Port Bounce` скидає лінк і ламає VoIP.'
        }
      },
      stage3Hypotheses: {
        'nac125-hyp-1': {
          label: 'ISE Posture використовує `CoA Port Bounce` (`bounce-host-port`) замість `CoA Reauthenticate`, фізично пересмикуючи порт `Gi1/0/11` навіть попри те, що VLAN `110` не змінюється — це обриває дзвінок на IP-телефоні та скидає AnyConnect у петлю виявлення `Pending`.',
          feedback:
            'Підтверджено доказами Етапу 2: ISE фіксує `subscriber:command=bounce-host-port` одночасно з `%LINK-3-UPDOWN` на `Gi1/0/11`, тоді як профілі Pending та Compliant використовують спільний VLAN 110.'
        },
        'nac125-hyp-2': {
          label: 'Catalyst 9300 `multi-domain` автоматично вимикає Voice VLAN щоразу при оновленні Data dACL.',
          feedback:
            'Спростовано: `CoA Reauthenticate` оновлює суворо лише сесію `DATA` (`a4bb.6d12.9901`) за ID RADIUS-сесії без жодного фізичного пересмикування лінку та без переривання сесії `VOICE`.'
        },
        'nac125-hyp-3': {
          label: 'AnyConnect Posture не може визначити відповідність за IP-телефоном.',
          feedback:
            'Спростовано: ISE Live Logs чітко показують, що AnyConnect успішно передав звіт `Compliant` безпосередньо перед спрацюванням `Port Bounce`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac125-act-safe': {
            label: 'Переключіть глобальну дію CoA для ISE Posture (і Profiling) із `Port Bounce` на **`Reauth`** (`CoA Reauthenticate` — `subscriber:command=reauthenticate`, привʼязану до окремого Session ID домену Data), залиште `Pending` і `Compliant` в одному Data VLAN (`110`) зі зміною лише dACL/SGT (`Posture_Redirect_dACL` -> `Corp_Permit_dACL`), і перевірте, що VoIP-дзвінки не перериваються, а `show authentication sessions` чисто оновлює `DATA` без флапу лінку.',
            feedback:
              'Правильне детерміністичне рішення: миттєво оновлює dACL/SGT для сесії `DATA` ноутбука через сесійно-адресний `CoA Reauthenticate`, залишаючи фізичний лінк Ethernet і аудіопотік RTP IP-телефона на 100% недоторканими!'
          },
          'nac125-act-disable-coa-posture': {
            label: 'Встановити для ISE Posture `CoA Type` значення `No CoA`, щоб комутатор ніколи не переавторизував порт після звіту Compliant від AnyConnect.',
            feedback:
              'Ламає підвищення прав після Posture: ноутбуки проходять перевірку відповідності, але назавжди лишаються в `Posture_Redirect_dACL` до наступного 8-годинного таймера reauth.'
          },
          'nac125-act-disable-posture': {
            label: 'Вимкнути контроль відповідності Posture на дротових портах.',
            feedback:
              'Порушує обмеження: прибирає перевірку AV/EDR/шифрування диска кінцевих точок на корпоративних кампусних портах.'
          }
        },
        preconditions: [
          'Переконайтеся, що профілі авторизації Pending (`Unknown` Posture) та Compliant призначають **той самий Data VLAN (`110`)** і різняться лише `dACL`/`SGT` — `CoA Reauthenticate` безшовно оновлює dACL без потреби оновлення DHCP (`Port Bounce` потрібен лише при зміні VLAN для пристроїв без 802.1X, які не оновлюють DHCP самостійно!).',
          'Перевірте, що `aaa server radius dynamic-author` на `C9300-FL2-SW01` довіряє всім PSN ISE, щоб `CoA Reauthenticate` підтверджувався (ACK) за мілісекунди.'
        ],
        riskWarning:
          'Ніколи не вмикайте `CoA Port Bounce` глобально в кампусах із послідовно підключеними Cisco IP Phone (`multi-domain`), віртуальними машинами або промисловими/VDI кінцевими точками — залишайте `Port Bounce` виключно для ізольованих однопристроєвих переходів VLAN, де ОС клієнта відмовляється оновлювати DHCP.',
        preventionSummary:
          'Застосовуйте **CoA Reauthenticate** (а не `Port Bounce`) для переходів авторизації після Posture на багатодоменних портах VoIP або VDI, щоб відповідні кінцеві точки оновлювалися без розриву активних дзвінків чи скидання стану NIC.'
      }
    },
    {
      title: 'ISE Posture utknęło w stanie `Pending` i zrywa aktywne połączenia VoIP przez CoA `Port Bounce` na portach `multi-domain`',
      severity: 'P1 - Krytyczny',
      vendorDomain: 'Cisco ISE 3.4 Posture / AnyConnect / Catalyst 9300 CoA',
      stage1: {
        ticketSummary:
          'Użytkownicy z laptopami Windows 11 podpiętymi za telefonami Cisco 8851 IP Phone (`multi-domain`) zgłaszają każdego ranka dwie usterki: (1) w chwili gdy agent AnyConnect ISE Posture kończy sprawdzenie zgodności (compliance), ich aktywna rozmowa na Cisco IP Phone zostaje zerwana na 12 sekund, oraz (2) laptopy cyklicznie utykają w `Posture = Pending` / `Unknown`, zapętlając proces Discovery.',
        reportedTopology:
          'Laptop Windows 11 (AnyConnect ISE Posture) -> Cisco 8851 IP Phone (`multi-domain`) -> `C9300-FL2-SW01` (`Gi1/0/1–48`) -> `ISE-PSN-01` (globalne ustawienie Posture `CoA Type: Port Bounce`).',
        initialConstraints:
          'Zachowaj obowiązkową kontrolę zgodności Posture (blokowanie niezgodnych hostów w `Remediation_dACL`), eliminując jednocześnie zrywanie połączeń VoIP i pętle `Pending`.'
      },
      stage2Probes: {
        'nac125-probe-ise-coa-type': {
          label: 'Sprawdź ustawienia ISE Posture CoA, Live Logs (`Port Bounce`) oraz klapnięcia portu w syslogu Catalyst',
          analysis:
            'Kluczowy dowód: globalne ustawienie Posture w ISE to **`Port Bounce`** (`bounce-host-port`), które wykonuje fizyczny impuls `shut/no shut` na `Gi1/0/11`! Na porcie `multi-domain` Voice+Data zresetowanie `Gi1/0/11` **odcina telefon Cisco IP Phone**, zrywając trwające połączenie VoIP ORAZ resetując stan NIC/DHCP/AnyConnect laptopa, przez co AnyConnect zaczyna Posture Discovery od nowa (pętla `Pending`)!'
        },
        'nac125-probe-posture-agent': {
          label: 'Sprawdź, czy autoryzacja Posture zmienia VLAN, czy wyłącznie dACL na `C9300-FL2-SW01`',
          analysis:
            'Mocne potwierdzenie: zarówno profil `Pending`, jak i `Compliant` leżą w **dokładnie tym samym VLAN (`110`)** i podmieniają wyłącznie `dACL`! Używanie `Port Bounce` zamiast **`CoA Reauthenticate`** jest całkowicie zbędne i niszczące dla sesji VoIP podpiętych szeregowo.'
        },
        'nac125-probe-phone-cdp': {
          label: 'Sprawdź `show cdp neighbors` i budżet PoE na `Gi1/0/11`',
          analysis:
            'Nieprzydatny krok (+6 min MTTR): zasilanie PoE działa poprawnie; 12-sekundowa przerwa wynika wyłącznie z fizycznego CoA `bounce-host-port`.'
        },
        'nac125-probe-posture-rules': {
          label: 'Zweryfikuj reguły zgodności AV/BitLocker w AnyConnect Posture w ISE',
          analysis:
            'Nieprzydatny krok (+7 min MTTR): reguły Posture już oceniają status jako `Compliant` w 13 sekund, zanim `CoA Port Bounce` zresetuje kartę sieciową i zerwie VoIP.'
        }
      },
      stage3Hypotheses: {
        'nac125-hyp-1': {
          label: 'ISE Posture stosuje `CoA Port Bounce` (`bounce-host-port`) zamiast `CoA Reauthenticate`, fizycznie resetując `Gi1/0/11` mimo braku zmiany VLAN `110` — co zrywa rozmowę na telefonie IP i wprowadza AnyConnect w pętlę odkrywania `Pending`.',
          feedback:
            'Potwierdzone dowodami z Etapu 2: ISE rejestruje `subscriber:command=bounce-host-port` równocześnie z `%LINK-3-UPDOWN` na `Gi1/0/11`, a profile Pending i Compliant współdzielą VLAN 110.'
        },
        'nac125-hyp-2': {
          label: 'Catalyst 9300 `multi-domain` automatycznie wyłącza Voice VLAN przy każdej aktualizacji Data dACL.',
          feedback:
            'Obalone: `CoA Reauthenticate` aktualizuje wyłącznie sesję `DATA` (`a4bb.6d12.9901`) przez identyfikator sesji RADIUS przy zerowym restarcie fizycznego łącza i zerowej przerwie dla sesji `VOICE`.'
        },
        'nac125-hyp-3': {
          label: 'AnyConnect Posture nie potrafi wykryć zgodności za telefonem IP.',
          feedback:
            'Obalone: ISE Live Logs wyraźnie pokazują, że AnyConnect poprawnie zaraportował `Compliant` tuż przed zadziałaniem `Port Bounce`.'
        }
      },
      stage4Remediation: {
        actions: {
          'nac125-act-safe': {
            label: 'Przełącz globalną akcję CoA dla ISE Posture (oraz Profiling) z `Port Bounce` na **`Reauth`** (`CoA Reauthenticate` — `subscriber:command=reauthenticate`, zaadresowane do pojedynczego Session ID domeny Data), pozostaw `Pending` i `Compliant` w tym samym Data VLAN (`110`) z przejściem tylko dACL/SGT (`Posture_Redirect_dACL` -> `Corp_Permit_dACL`), i potwierdź, że rozmowy VoIP trwają bez przerw, a `show authentication sessions` czysto podnosi `DATA` bez klapnięcia łącza.',
            feedback:
              'Poprawne rozwiązanie deterministyczne: natychmiast aktualizuje dACL/SGT sesji `DATA` laptopa za pomocą ukierunkowanego na sesję `CoA Reauthenticate`, pozostawiając fizyczne łącze Ethernet i audio RTP telefonu IP w 100% nienaruszone!'
          },
          'nac125-act-disable-coa-posture': {
            label: 'Ustaw w ISE Posture `CoA Type` na `No CoA`, aby przełącznik nigdy nie dokonywał ponownej autoryzacji po zgłoszeniu Compliant przez AnyConnect.',
            feedback:
              'Psuje aktualizację praw po Posture: laptopy przechodzą weryfikację zgodności, lecz pozostają uwięzione w `Posture_Redirect_dACL` aż do kolejnego 8-godzinnego timera reauth.'
          },
          'nac125-act-disable-posture': {
            label: 'Wyłącz egzekwowanie zgodności Posture na portach przewodowych.',
            feedback:
              'Narusza ograniczenie: usuwa weryfikację AV/EDR/szyfrowania dysków punktów końcowych z korporacyjnych portów kampusowych.'
          }
        },
        preconditions: [
          'Zweryfikuj, że profile autoryzacji Pending (`Unknown` Posture) oraz Compliant przypisują **dokładnie ten sam Data VLAN (`110`)** i różnią się wyłącznie przez `dACL`/`SGT` — `CoA Reauthenticate` płynnie podmienia dACL bez potrzeby odnawiania DHCP (`Port Bounce` jest potrzebny tylko przy zmianie VLAN na urządzeniach bez 802.1X, które nie odnawiają DHCP!).',
          'Potwierdź, że `aaa server radius dynamic-author` na `C9300-FL2-SW01` ufa wszystkim PSN ISE, aby `CoA Reauthenticate` odpowiadało ACK w milisekundy.'
        ],
        riskWarning:
          'Nigdy nie ustawiaj `CoA Port Bounce` globalnie w kampusach korzystających z szeregowo podpiętych telefonów Cisco IP Phone (`multi-domain`), maszyn wirtualnych lub stacji przemysłowych/VDI — zachowaj `Port Bounce` wyłącznie dla odizolowanych jednourządzeniowych zmian VLAN, gdzie system klienta odmawia odświeżenia DHCP.',
        preventionSummary:
          'Stosuj **CoA Reauthenticate** (zamiast `Port Bounce`) dla przejść autoryzacji po Posture na wielodomenowych portach VoIP lub VDI, aby zgodne punkty końcowe aktualizowały się bez zrywania aktywnych połączeń głosowych i resetu karty sieciowej.'
      }
    }
  );
})();
