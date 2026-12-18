// Localized Batch 5C.1 Cisco ISE IBNS 2.0, TrustSec SGT/SXP/SGACL & 802.1AE MACsec (Part 2: Topics 11-20)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE/ISE syntax, daemon names, protocol attributes, and acronyms remain strictly in English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });

  const ensureVendor = (lang, vendorId) => {
    const l = (root[lang] ??= { vendors: {}, roadmap: null });
    const v = (l.vendors ??= {});
    const vd = (v[vendorId] ??= { categories: {}, subcategories: {}, topics: {} });
    vd.categories ??= {};
    vd.subcategories ??= {};
    vd.topics ??= {};
    return vd;
  };

  for (const vendorId of ['cisco']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // -------------------------------------------------------------------------
  // 11. ibns2-meraki-cloud-or-branch-wan-nac
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-meraki-cloud-or-branch-wan-nac',
    {
      title: 'Філіальний і віддалений WAN NAC: локальна живучість, RadSec через WAN та кешування на межі',
      designBrief:
        'Побудуйте надійний 802.1X/MAB у віддалених WAN/SD-WAN філіях і на комутаторах Meraki MS — впроваджуючи RadSec (`TCP/2083`, RFC 6614) для усунення фрагментації UDP EAP-TLS, налаштовуючи `Framed-MTU` поверх WAN-тунелів та порівнюючи Catalyst IOS-XE C3PL з обмеженнями хмарного NAC у Meraki.',
      overview:
        'Розгортання 802.1X поверх WAN-мережі з 50–500 філіями створює три режими відмови, які рідко виникають у кампусній LAN штаб-квартири: (1) **фрагментація UDP RADIUS**, коли великі ланцюжки сертифікатів EAP-TLS/TEAP (`~1,800–3,200B`) натрапляють на path MTU каналів IPsec/SD-WAN (`~1,360–1,400B`), спричиняючи тихе відкидання фрагментів; (2) **недовірений транспорт WAN/Internet**, де класичний UDP/1812 RADIUS розкриває атрибути користувача та покладається на слабкі спільні секрети MD5; і (3) **деградація WAN або обмеження політик хмарних комутаторів Meraki**, коли віддалені філії не мають локальних PSN ISE, а Meraki MS не підтримують повної гнучкості C3PL у IOS-XE. Поєднання **RadSec (RADIUS over TLS TCP/2083, RFC 6614)** із обмеженням `Framed-MTU`, живучістю Critical Auth та правильним сайзингом локальних філіальних PSN усуває ці пастки WAN NAC.',
      keyConcepts: [
        {
          term: 'RadSec (RADIUS over TLS `TCP/2083`, RFC 6614) поверх WAN/Internet',
          detail:
            'Замінює відкритий UDP/1812–1813 + секрети MD5 на постійний тунель mutual-TLS (`mTLS`) TCP/2083 між комутатором Catalyst та Cisco ISE PSN. TCP коректно виконує сегментацію й ретрансляцію на обмежених WAN-каналах (нуль IP-фрагментації UDP!) та шифрує весь корисний вміст RADIUS наскрізно — включно з CoA у тій самій TLS-сесії в реалізаціях RFC 6614!'
        },
        {
          term: 'Фрагментація EAP-TLS та `Framed-MTU 1300` поверх SD-WAN/IPsec',
          detail:
            'Класичний UDP RADIUS не може скористатися TCP MSS clamping! Якщо ISE PSN надсилає 1,500B UDP `Access-Challenge` із 3-рівневим ланцюжком CA крізь тунель SD-WAN IPsec на `1,380B`, проміжні міжмережеві екрани часто відкидають IP-фрагменти — назавжди підвішуючи EAP-TLS. Встановлення `Framed-MTU 1300` (або перехід на RadSec TCP/2083) формує менші сегменти EAP/TCP, які проходять WAN-тунелі без втрат.'
        },
        {
          term: 'Централізовані PSN у штаб-квартирі проти локальної живучості філії (`Critical Auth` + локальний PSN)',
          detail:
            'Якщо WAN RTT філії `< 100–150 ms` і є резервні канали, централізовані HQ/Regional PSN + IOS-XE Critical Auth (`CRITICAL_DATA` / `CRITICAL_VOICE`) дозволяють не утримувати VM-інфраструктуру в кожному малому офісі. Обʼєкти високої критичності (лікарні, заводи) потребують локального on-prem PSN VM, щоб 802.1X/dACL/Profiling переживали повну ізоляцію WAN.'
        },
        {
          term: 'Catalyst IOS-XE C3PL проти обмежень хмарного NAC у Meraki MS',
          detail:
            'Catalyst 9200/9300 IOS-XE надає довільну логіку подій C3PL, кастомні локальні ACL `CRITICAL_DATA` у `service-template` та повний масштаб `SGT`/`dACL`. Комутатори Meraki MS підтримують зручні GUI-політики 802.1X/MAB, RadSec, VLAN для Guest/Critical Auth та `multi-domain`/`multi-auth`, але не мають довільних сценаріїв стану C3PL та гранулярних локальних ACL `access-group` для Critical Auth.'
        },
        {
          term: 'Залежність RadSec від PKI (`crypto pki trustpoint` та контроль терміну дії)',
          detail:
            'Оскільки RadSec використовує взаємний TLS, кожному комутатору Catalyst потрібен чинний клієнтський сертифікат (наприклад, SCEP/EST/SUDI), якому довіряє ISE (`Trusted Certificates`), а годинники комутатора й ISE мають бути синхронізовані через NTP. Прострочений сертифікат RadSec на комутаторі або ISE миттєво обриває ВСІ автентифікації у філії!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у класичному UDP RADIUS (`1812`) кожен `Access-Request`/`Challenge` відповідає 1:1 одній UDP-датаграмі — якщо `IP packet > WAN MTU` (типово для GRE/IPsec/SD-WAN), виникає фрагментація на рівні IP, і stateful міжмережеві екрани або таймери UDP NAT регулярно відкидають неперші фрагменти (`offset > 0`). Перехід на **RadSec (`TCP/2083`)** переносить сегментацію на рівень TCP (із підтримкою `ip tcp adjust-mss 1300` на WAN-маршрутизаторах) і автентифікує комутатор через X.509 mTLS (дозволяючи стандартний фіктивний shared secret `radsec`, шифруючи облікові дані, EAP-пейлоади та атрибути всередині TLS 1.2/1.3).',
        'Передумови: перед увімкненням RadSec у віддалених філіях Catalyst розгорніть корпоративний PKI trustpoint (`EST`/`SCEP`) або перевірте довіру до SUDI на ISE, підтвердіть дозвіл `TCP/2083` у правилах WAN/міжмережевого екрана від філіального `Loopback0` до кожного ISE PSN, перевірте синхронізацію NTP (`show ntp status`) і протестуйте локальний резерв `CRITICAL_DATA`/`CRITICAL_VOICE`.',
        'Обмеження платформи: Catalyst 9200/9300/9500 у IOS-XE 17.15 підтримують RadSec (`radius server ... tls`), однак кожен комутатор утримує постійні сокети TCP/TLS до налаштованих PSN — перевіряйте ліміти одночасних зʼєднань RadSec на ISE PSN (`Cisco ISE Scalability Guide`) при термінації тисяч філіальних комутаторів безпосередньо на одну пару PSN. Для Meraki MS враховуйте, що `Access Policies` у Meraki не підтримують довільних скриптів подій C3PL або вбудованого тегування TrustSec CMD поверх не-Cisco аплінків.',
        'Попередження про операційний ризик: увімкнення RadSec у 200 віддалених філіях із короткоживучими сертифікатами без автоматичного оновлення `EST`/`SCEP` (або без моніторингу закінчення терміну сертифікатів комутаторів) закладає міну сповільненої дії, де всі філії одночасно проваляться в Critical Auth у точний момент завершення строку дії сертифіката.',
        'Детермінований відкат: тримайте класичні резервні записи `radius server` для UDP/1812 або окрему UDP `aaa group` у конфігурації (чи за out-of-band консоллю/шаблоном SD-WAN). Якщо RadSec mTLS відмовить після ротації сертифікатів, перемкніть `aaa group server radius` назад на UDP-сервери PSN і обмежте `radius-server attribute 12` / ISE `Framed-MTU` до `1300`.'
      ],
      cliTitles: [
        'IOS-XE 17.15 RadSec (`TCP/2083`) у філії + захист від фрагментації у WAN',
        'Перевірка стану TLS-сокета RadSec, довіри PKI та живучості WAN'
      ],
      expected:
        'Simulated evidence: `show aaa servers` підтверджує `host 10.255.10.11, tls-port 2083` у стані `UP` поверх `TLSv1.3`, а `show tcp brief | include 2083` доводить наявність постійної `ESTAB` TCP/2083 RadSec-сесії з філіального `Loopback0 (10.255.44.10)`, усуваючи фрагментацію UDP у WAN-тунелях.',
      comparisonTable: {
        title: 'Варіанти WAN NAC для філій: Catalyst IOS-XE RadSec проти UDP RADIUS та Meraki MS',
        headers: ['Архітектурний параметр', 'Catalyst 9200/9300 (RadSec TLS/2083)', 'Catalyst 9200/9300 (UDP/1812)', 'Meraki MS Cloud NAC'],
        rows: [
          ['Безпека транспорту', 'Зашифрований mTLS TCP/2083 (без вразливості MD5)', 'Відкритий UDP-пейлоад + MD5 authenticator', 'RadSec (TLS/2083) або UDP/1812'],
          ['WAN MTU / фрагментація', 'Обробляється автоматично через TCP MSS', 'Вразливий до IP-фрагментації >1360B; задайте `Framed-MTU 1300`', 'TCP RadSec виключає фрагментацію UDP'],
          ['Політики та Critical Auth', 'Повний C3PL + локальні ACL у `service-template`', 'Повний C3PL + локальні ACL у `service-template`', 'Фіксовані GUI Critical/Guest VLAN (без кастомного C3PL/локальних ACL)'],
          ['Площина відмови', 'Залежить від чинності PKI-сертифіката + NTP', 'Залежить від правил фрагментації firewall та shared secret', 'Залежить від доступності Meraki Cloud для змін конфігурації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAB успішно проходить крізь SD-WAN тунель філії, але входи ноутбуків за EAP-TLS зависають на `Access-Challenge` поверх UDP/1812',
          causes: [
            'ISE надіслав багатосертифікатний EAP-TLS `Access-Challenge`, розмір якого перевищив MTU тунелю SD-WAN IPsec (`~1,380B`), через що фрагменти UDP/IP були відкинуті міжмережевим екраном або WAN.',
            'Або атрибут `Framed-MTU` на ISE залишився зі стандартним значенням `1496`–`1500` замість `<= 1300`.'
          ],
          resolution: [
            'Переведіть філіальний комутатор на **RadSec (`TCP/2083`)**, щоб TLS акуратно фрагментувався всередині TCP-сегментів, обмежених `ip tcp adjust-mss 1300`.',
            'Якщо залишаєтеся на UDP/1812, зменште `Framed-MTU` / `TLS Fragment Size` на ISE Network Device / EAP-TLS до `1100–1250` байтів та перевірте новий вхід.'
          ]
        },
        {
          symptom: 'Сокет RadSec (`TCP/2083`) залишається в `DOWN` (`TLS handshake failed`) на всіх комутаторах щойно підготовленої філії',
          causes: [
            'Системний годинник комутатора не синхронізований (NTP недоступний, рік `1970`/`2015`), що спричиняє помилку валідації терміну дії сертифіката mutual-TLS проти ISE.',
            'У `crypto pki trustpoint` комутатора бракує видавця CA серверного сертифіката ISE RadSec, або міжмережевий екран блокує `TCP/2083`.'
          ],
          resolution: [
            'Насамперед перевірте `show clock` та `show ntp associations` і виправте доступність NTP.',
            'Виконайте `show crypto pki certificates` для перевірки чинності ланцюжка CA + клієнтського сертифіката та підтвердіть проходження `TCP/2083`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому у віддаленій філії SD-WAN автентифікація MAB зазвичай проходить бездоганно, тоді як EAP-TLS нескінченно зависає посеред рукостискання поверх класичного UDP/1812 RADIUS?',
          a: 'Пакети MAB крихітні (`< 250 байтів`) і ніколи не фрагментуються. EAP-TLS передає ланцюжки X.509-сертифікатів всередині пакетів `Access-Challenge` (`1,450–3,000+ байтів`), що призводить до IP-фрагментації поверх тунелів IPsec/GRE SD-WAN (`~1,380B` MTU) — а stateful WAN-екрани або шлюзи NAT часто відкидають фрагменти UDP, назавжди зупиняючи рукостискання, якщо не зменшити `Framed-MTU` або не використати **RadSec (`TCP/2083`)**.',
          difficulty: 'Principal'
        },
        {
          q: 'Як RadSec (RFC 6614) підвищує і безпеку, і надійність порівняно з класичним UDP RADIUS при автентифікації через недовірені канали WAN чи Internet?',
          a: 'RadSec інкапсулює RADIUS всередині зʼєднання mutual-TLS (`mTLS`) на TCP-порту `2083`. Це усуває передачу атрибутів RADIUS у відкритому вигляді та вразливості слабких спільних секретів MD5, автентифікує комутатори за сертифікатами X.509 і передає сегментацію пакетів на рівень TCP MSS замість крихкої IP-фрагментації UDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Які операційні критерії визначають вибір між розгортанням локальної VM Cisco ISE PSN у філії та використанням PSN у штаб-квартирі разом із Critical Auth?',
          a: 'Слід оцінити три фактори: (1) **Ризик офлайн-допуску** (лікарні, виробничі заводи або цілодобові хаби, які не можуть деградувати нові зміни персоналу в обмежений Critical Auth під час багатогодинних розривів WAN, потребують локального PSN); (2) **Затримку й стабільність WAN** (`> 150 ms` RTT або нестабільний LTE/супутник шкодять багатораундовому EAP-TLS); та (3) **Підтримку локальних VM/ДБЖ** (якщо на майданчику немає відмовостійкого гіпервізора та стійки, централізовані PSN + Catalyst Critical Auth простіші й надійніші).',
          difficulty: 'Principal'
        },
        {
          q: 'Яку критичну функцію живучості C3PL забезпечують комутатори Catalyst 9200/9300 IOS-XE під час розриву WAN, яку хмарні комутатори Meraki MS не здатні відтворити ідентично?',
          a: 'Catalyst IOS-XE IBNS 2.0 підтримує довільні пари `service-template`, що прикріплюють гранульовані **локальні для комутатора розширені ACL `access-group`** разом з окремими VLAN `CRITICAL_DATA` та `CRITICAL_VOICE` і керованим відновленням `pause reauthentication` (`authentication critical recovery delay`). Meraki MS підтримує просте призначення VLAN Data/Voice для Critical Auth без довільного скриптування станів C3PL або локальної ACL-фільтрації всередині Critical Auth.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування філіального RadSec (`TCP/2083`) та перевірка стійкості сегментації TCP MSS',
        objectives: [
          'Налаштувати `crypto pki trustpoint`, `radius server ... tls port 2083` і перевірити стан TLS-сокета `ESTAB`.',
          'Порівняти поведінку фрагментації UDP/1812 з роботою RadSec на шляхах з обмеженим MTU.'
        ],
        steps: [
          'Синхронізуйте NTP на лабораторному Catalyst 9300 та зареєструйте/імпортуйте лабораторний CA trustpoint `ISE_RADSEC_CA`.',
          'Налаштуйте `ISE-PSN-RADSEC-01` із `tls port 2083`, привʼяжіть його до `ISE_RADSEC_GRP` і переконайтеся, що `show aaa servers` показує `TLS Connection: Established`.',
          'Перевірте `show tcp brief | include 2083` під час імітованого обміну ланцюжком EAP-TLS і підтвердьте відсутність IP-фрагментації навіть крізь маршрутизований WAN-аплінк із MTU 1360 байтів.'
        ]
      }
    },
    {
      title: 'Oddziałowy i zdalny WAN NAC: lokalna przeżywalność, RadSec przez WAN oraz buforowanie brzegowe',
      designBrief:
        'Projektuj niezawodny dostęp 802.1X/MAB w zdalnych oddziałach WAN/SD-WAN oraz na przełącznikach Meraki MS — wdrażając RadSec (`TCP/2083`, RFC 6614) w celu eliminacji fragmentacji UDP EAP-TLS, dostrajając `Framed-MTU` w tunelach WAN oraz porównując IOS-XE C3PL na Catalystach z ograniczeniami chmurowego NAC w Meraki.',
      overview:
        'Wdrożenie 802.1X w sieci WAN obejmującej 50–500 oddziałów wprowadza trzy tryby awarii rzadko spotykane w kampusowych sieciach LAN centrali: (1) **fragmentację UDP RADIUS**, gdy duże łańcuchy certyfikatów EAP-TLS/TEAP (`~1,800–3,200B`) trafiają na MTU tuneli IPsec/SD-WAN (`~1,360–1,400B`), powodując ciche odrzucanie fragmentów; (2) **niezaufany transport WAN/Internet**, gdzie klasyczny UDP/1812 RADIUS ujawnia atrybuty użytkownika i opiera się na słabych sekretach współdzielonych MD5; oraz (3) **awarie WAN lub ograniczenia polityk przełączników chmurowych Meraki**, gdy zdalne lokalizacje nie mają lokalnych węzłów PSN ISE, a Meraki MS nie oferują pełnej elastyczności IOS-XE C3PL. **RadSec (RADIUS over TLS TCP/2083, RFC 6614)** w połączeniu z ograniczeniem `Framed-MTU`, przeżywalnością Critical Auth oraz właściwym doborem lokalnych PSN oddziałowych rozwiązuje te pułapki WAN NAC.',
      keyConcepts: [
        {
          term: 'RadSec (RADIUS over TLS `TCP/2083`, RFC 6614) w sieci WAN/Internet',
          detail:
            'Zastępuje otwarty protokół UDP/1812–1813 i sekrety MD5 trwałym tunelem mutual-TLS (`mTLS`) na porcie TCP/2083 pomiędzy przełącznikiem Catalyst a węzłem Cisco ISE PSN. TCP czysto obsługuje segmentację i retransmisję na ograniczonych łączach WAN (zero fragmentacji IP UDP!) oraz szyfruje całą zawartość RADIUS end-to-end — w tym żądania CoA w ramach tej samej sesji TLS zgodnie z RFC 6614!'
        },
        {
          term: 'Fragmentacja EAP-TLS i `Framed-MTU 1300` w tunelach SD-WAN/IPsec',
          detail:
            'Klasyczny UDP RADIUS nie korzysta z mechanizmu TCP MSS clamping! Jeśli węzeł ISE PSN wysyła pakiet UDP `Access-Challenge` o rozmiarze 1,500B z 3-poziomowym łańcuchem CA przez tunel SD-WAN IPsec o MTU `1,380B`, pośrednie zapory sieciowe często odrzucają fragmenty IP — trwale zawieszając EAP-TLS. Ustawienie `Framed-MTU 1300` (lub użycie RadSec TCP/2083) wymusza mniejsze segmenty EAP/TCP, które bez problemu przechodzą przez tunele WAN.'
        },
        {
          term: 'Centralne PSN w HQ vs lokalna przeżywalność oddziału (`Critical Auth` + lokalny PSN)',
          detail:
            'Gdy WAN RTT oddziału wynosi `< 100–150 ms` przy podwójnych łączach, centralne/regionalne węzły PSN + IOS-XE Critical Auth (`CRITICAL_DATA` / `CRITICAL_VOICE`) pozwalają uniknąć utrzymywania infrastruktury VM w każdym małym biurze. Obiekty o wysokim znaczeniu operacyjnym (szpitale, fabryki) wymagają lokalnego on-prem PSN VM, aby 802.1X/dACL/Profiling przetrwały całkowitą izolację WAN.'
        },
        {
          term: 'Catalyst IOS-XE C3PL vs ograniczenia chmurowego NAC w Meraki MS',
          detail:
            'Catalyst 9200/9300 IOS-XE zapewnia dowolną logikę zdarzeń C3PL, niestandardowe lokalne listy ACL `CRITICAL_DATA` wewnątrz `service-template` oraz pełną skalę `SGT`/`dACL`. Przełączniki Meraki MS obsługują przejrzyste z poziomu GUI reguły 802.1X/MAB, RadSec, sieci VLAN Guest/Critical Auth i tryby `multi-domain`/`multi-auth`, lecz nie posiadają pełnych skryptów stanowych C3PL ani granulowanych lokalnych list `access-group` ACL dla Critical Auth.'
        },
        {
          term: 'Zależność RadSec od PKI (`crypto pki trustpoint` i kontrola wygaśnięcia)',
          detail:
            'Ponieważ RadSec opiera się na wzajemnym TLS, każdy przełącznik Catalyst musi posiadać ważny certyfikat klienta (np. SCEP/EST/SUDI) zaufany przez ISE (`Trusted Certificates`), a zegary przełącznika i ISE muszą być zsynchronizowane przez NTP. Wygasły certyfikat RadSec po stronie przełącznika lub ISE natychmiast zrywa WSZYSTKIE uwierzytelnienia w oddziale!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w klasycznym UDP RADIUS (`1812`) każdy pakiet `Access-Request`/`Challenge` odpowiada 1:1 pojedynczemu datagramowi UDP — jeśli `IP packet > WAN MTU` (co jest częste w GRE/IPsec/SD-WAN), następuje fragmentacja na warstwie IP, a zapory stanowe lub mechanizmy UDP NAT regularnie odrzucają kolejne fragmenty (`offset > 0`). Przejście na **RadSec (`TCP/2083`)** przenosi segmentację do warstwy TCP (respektując `ip tcp adjust-mss 1300` na routerach WAN) i uwierzytelnia przełącznik za pomocą X.509 mTLS (pozwalając na standardowy sekret zastępczy `radsec`, podczas gdy dane logowania, EAP i atrybuty są szyfrowane w TLS 1.2/1.3).',
        'Warunki wstępne: przed włączeniem RadSec w zdalnych oddziałach Catalyst wdróż korporacyjny `crypto pki trustpoint` (`EST`/`SCEP`) lub zweryfikuj zaufanie SUDI w ISE, potwierdź przepuszczanie `TCP/2083` na zaporach i ścieżkach WAN od oddziałowego `Loopback0` do każdego węzła ISE PSN, zweryfikuj synchronizację NTP (`show ntp status`) i przetestuj lokalny mechanizm awaryjny `CRITICAL_DATA`/`CRITICAL_VOICE`.',
        'Ograniczenia platformy: przełączniki Catalyst 9200/9300/9500 w IOS-XE 17.15 obsługują RadSec (`radius server ... tls`), lecz każdy przełącznik utrzymuje stałe gniazda TCP/TLS do skonfigurowanych PSN — zweryfikuj limity jednoczesnych sesji RadSec na ISE PSN (`Cisco ISE Scalability Guide`), jeśli terminujesz tysiące przełączników oddziałowych bezpośrednio na jednej parze PSN. W przypadku wdrożeń Meraki MS pamiętaj, że `Access Policies` nie obsługują dowolnych reguł zdarzeń C3PL ani znakowania ramek TrustSec CMD na łączach uplink innych dostawców.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie RadSec w 200 zdalnych oddziałach przy użyciu krótkotrwałych certyfikatów bez zautomatyzowanego odnawiania `EST`/`SCEP` (lub bez monitorowania daty wygaśnięcia certyfikatów przełączników) tworzy tykającą bombę zegarową, w której wszystkie oddziały spadną do Critical Auth dokładnie w tej samej sekundzie wygaśnięcia certyfikatu.',
        'Deterministyczny rollback: utrzymuj w konfiguracji klasyczne rezerwowe wpisy `radius server` dla UDP/1812 lub osobną grupę `aaa group` UDP (bądź dostęp out-of-band przez konsolę/szablon SD-WAN). Jeśli RadSec mTLS zawiedzie po rotacji certyfikatów, przełącz `aaa group server radius` z powrotem na serwery UDP PSN i ogranicz `radius-server attribute 12` / `Framed-MTU` w ISE do `1300`.'
      ],
      cliTitles: [
        'IOS-XE 17.15 RadSec (`TCP/2083`) w oddziale + ochrona przed fragmentacją w WAN',
        'Weryfikacja stanu gniazda TLS RadSec, zaufania PKI oraz przeżywalności WAN'
      ],
      expected:
        'Simulated evidence: `show aaa servers` potwierdza status `UP` dla `host 10.255.10.11, tls-port 2083` w protokole `TLSv1.3`, a `show tcp brief | include 2083` dowodzi utrzymywania stałej sesji `ESTAB` TCP/2083 RadSec z oddziałowego `Loopback0 (10.255.44.10)`, eliminując fragmentację UDP w tunelach WAN.',
      comparisonTable: {
        title: 'Opcje WAN NAC dla oddziałów: Catalyst IOS-XE RadSec vs UDP RADIUS vs Meraki MS',
        headers: ['Cecha architektury', 'Catalyst 9200/9300 (RadSec TLS/2083)', 'Catalyst 9200/9300 (UDP/1812)', 'Meraki MS Cloud NAC'],
        rows: [
          ['Bezpieczeństwo transportu', 'Szyfrowany mTLS TCP/2083 (brak słabości MD5)', 'Jawny ładunek UDP + uwierzytelnianie MD5', 'RadSec (TLS/2083) lub UDP/1812'],
          ['WAN MTU / fragmentacja', 'Obsługiwane automatycznie przez TCP MSS', 'Podatny na fragmentację IP >1360B; ustaw `Framed-MTU 1300`', 'TCP RadSec eliminuje fragmentację UDP'],
          ['Polityki i Critical Auth', 'Pełny C3PL + lokalne ACL w `service-template`', 'Pełny C3PL + lokalne ACL w `service-template`', 'Stałe sieci VLAN Critical/Guest w GUI (brak C3PL i lokalnych ACL)'],
          ['Płaszczyzna awarii', 'Zależy od ważności certyfikatu PKI + NTP', 'Zależy od reguł fragmentacji firewall i klucza wspólnego', 'Zależy od dostępności Meraki Cloud dla zmian konfiguracji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MAB przechodzi czysto przez tunel SD-WAN oddziału, natomiast logowania laptopów EAP-TLS zawieszają się na `Access-Challenge` po UDP/1812',
          causes: [
            'ISE wysłał wielocertyfikatowy pakiet EAP-TLS `Access-Challenge` przekraczający MTU tunelu SD-WAN IPsec (`~1,380B`), powodując odrzucanie fragmentów UDP/IP na zaporze lub łączu WAN.',
            'Alternatywnie atrybut `Framed-MTU` na ISE pozostał na domyślnej wartości `1496`–`1500` zamiast `<= 1300`.'
          ],
          resolution: [
            'Zmigruj przełącznik oddziałowy na **RadSec (`TCP/2083`)**, aby warstwa TLS była czysto segmentowana w ramach TCP z ograniczeniem `ip tcp adjust-mss 1300`.',
            'Jeśli pozostajesz na UDP/1812, obniż `Framed-MTU` / `TLS Fragment Size` w ISE Network Device / EAP-TLS do `1100–1250` bajtów i przetestuj nowe logowanie.'
          ]
        },
        {
          symptom: 'Gniazdo RadSec (`TCP/2083`) pozostaje w stanie `DOWN` (`TLS handshake failed`) na wszystkich przełącznikach w nowo wdrażanym oddziale',
          causes: [
            'Zegar przełącznika nie jest zsynchronizowany (NTP nieosiągalny, rok `1970`/`2015`), co powoduje odrzucenie ważności certyfikatów mutual-TLS względem ISE.',
            'Konfiguracja `crypto pki trustpoint` na przełączniku nie zawiera urzędu CA wystawiającego certyfikat serwera ISE RadSec lub zapora blokuje `TCP/2083`.'
          ],
          resolution: [
            'Najpierw zweryfikuj `show clock` oraz `show ntp associations` i przywróć łączność NTP.',
            'Wykonaj `show crypto pki certificates`, aby potwierdzić ważny łańcuch CA + certyfikat klienta oraz sprawdź drożność `TCP/2083`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w zdalnym oddziale SD-WAN uwierzytelnianie MAB przechodzi bez problemu, podczas gdy EAP-TLS zawiesza się na stałe w połowie uzgadniania przez klasyczny UDP/1812 RADIUS?',
          a: 'Pakiety MAB są bardzo małe (`< 250 bajtów`) i nigdy nie ulegają fragmentacji. EAP-TLS przesyła łańcuchy certyfikatów X.509 wewnątrz pakietów `Access-Challenge` (`1,450–3,000+ bajtów`), co wywołuje fragmentację IP w tunelach IPsec/GRE SD-WAN (`~1,380B` MTU) — a stanowe zapory WAN lub bramy NAT często odrzucają fragmenty UDP, trwale zatrzymując sesję, dopóki nie obniży się `Framed-MTU` lub nie zastosuje **RadSec (`TCP/2083`)**.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób RadSec (RFC 6614) podnosi zarówno bezpieczeństwo, jak i niezawodność w porównaniu z klasycznym UDP RADIUS na niezaufanych łączach WAN lub Internet?',
          a: 'RadSec hermetyzuje RADIUS wewnątrz połączenia mutual-TLS (`mTLS`) na porcie TCP `2083`. Eliminuje to jawne przesyłanie atrybutów RADIUS oraz słabe sekrety współdzielone MD5, uwierzytelnia przełączniki za pomocą certyfikatów X.509 i przenosi segmentację pakietów na warstwę TCP MSS zamiast zawodnej fragmentacji IP pakietów UDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kryteria operacyjne decydują o tym, czy zdalny oddział potrzebuje lokalnej maszyny wirtualnej Cisco ISE PSN on-prem, czy wystarczy oparcie się na PSN w HQ + Critical Auth?',
          a: 'Należy ocenić trzy czynniki: (1) **Ryzyko przyjęcia offline** (szpitale, zakłady produkcyjne lub centra 24/7, które nie mogą degradować nowych zmian do ograniczonego trybu Critical Auth podczas wielogodzinnych przerw WAN, wymagają lokalnego PSN); (2) **Opóźnienia i stabilność WAN** (`> 150 ms` RTT lub stratny LTE/satelita utrudniają wielorundowy EAP-TLS); oraz (3) **Lokalne zasoby VM/UPS** (jeśli lokalizacja nie ma odpornego hypervisora i szafy, centralne PSN + Catalyst Critical Auth są prostsze i bardziej niezawodne).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaką kluczową funkcję przeżywalności C3PL zapewniają przełączniki Catalyst 9200/9300 IOS-XE podczas awarii WAN, której chmurowe przełączniki Meraki MS nie potrafią odwzorować identycznie?',
          a: 'Catalyst IOS-XE IBNS 2.0 obsługuje niestandardowe pary `service-template` dołączające granularne **lokalne rozszerzone ACL `access-group`** obok osobnych sieci VLAN `CRITICAL_DATA` i `CRITICAL_VOICE` oraz kontrolowanego tempa przywracania `pause reauthentication` (`authentication critical recovery delay`). Meraki MS zapewnia wyłącznie proste przypisanie VLAN Data/Voice w Critical Auth bez dowolnego skryptowania stanów C3PL ani lokalnego filtrowania ACL wewnątrz Critical Auth.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja oddziałowego RadSec (`TCP/2083`) i weryfikacja odporności segmentacji TCP MSS',
        objectives: [
          'Skonfigurować `crypto pki trustpoint`, `radius server ... tls port 2083` i zweryfikować stan gniazda TLS `ESTAB`.',
          'Porównać zachowanie fragmentacji UDP/1812 z pracą RadSec na ścieżkach o ograniczonym MTU.'
        ],
        steps: [
          'Zsynchronizuj NTP na laboratoryjnym Catalyst 9300 i zarejestruj/zaimportuj laboratoryjny CA trustpoint `ISE_RADSEC_CA`.',
          'Skonfiguruj `ISE-PSN-RADSEC-01` z `tls port 2083`, przypisz go do `ISE_RADSEC_GRP` i potwierdź, że `show aaa servers` zgłasza `TLS Connection: Established`.',
          'Sprawdź `show tcp brief | include 2083` podczas symulowanej wymiany łańcucha EAP-TLS i potwierdź zero fragmentacji IP nawet na trasowanym łączu WAN o MTU 1360 bajtów.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. trustsec-sgt-lifecycle-authz-allocation
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-sgt-lifecycle-authz-allocation',
    {
      title: 'Життєвий цикл TrustSec SGT: розподіл, динамічна авторизація, port-static та VLAN-мапінг',
      designBrief:
        'Опануйте повну ієрархію призначення 16-бітних Scalable Group Tag (`SGT 0–65535`) у Cisco ISE та IOS-XE — вирішуючи пріоритетність між динамічним 802.1X/MAB, портово-статичним `cts manual`, IP-to-SGT, Subnet-to-SGT та VLAN-to-SGT класифікаціями.',
      overview:
        'Кожне рішення примусового контролю Cisco TrustSec залежить від точного знання *як* Source SGT, *так і* Destination SGT у момент застосування політики. Поки ноутбуки та принтери отримують динамічні SGT від Cisco ISE (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`) через 802.1X/MAB, сервери, маршрутизатори, інфраструктура DNS/DHCP та застарілі підмережі потребують детермінованої локальної чи статичної класифікації (`cts manual`, IP-хост `sgt-map`, L3-підмережа `sgt-map`, VLAN `sgt-map` або SXP). Коли на одній IP-адресі чи в одному VRF перекриваються кілька механізмів класифікації — наприклад, загально-VLAN тег за замовчуванням і динамічний тег MAB від ISE — IOS-XE застосовує сувору апаратну ієрархію пріоритетів (`Dynamic > Static > SXP > Subnet > VLAN`) разом із номерами генерацій ISE (`environment-data`), щоб підтримувати узгодженість привʼязок.',
      keyConcepts: [
        {
          term: '16-бітний розподіл SGT та зарезервовані значення (`0`, `2`, `65535`)',
          detail:
            'Діапазон SGT становить `0–65535` (16 бітів). `SGT 0` (`Unknown`) позначає нетегований/некласифікований трафік; `SGT 2` (`TrustSec_Devices`) ідентифікує самі комутатори/маршрутизатори на інфраструктурних лінках TrustSec; `SGT 65535` зарезервовано/недійсне; корпоративні кастомні SGT зазвичай починаються з `16+` (`Employees`, `Printers`, `PCI_Servers`, `OT_PLCs`).'
        },
        {
          term: 'Динамічне призначення SGT (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`)',
          detail:
            'Під час 802.1X/MAB/CWA ISE кодує SGT у шістнадцятковому форматі плюс Policy Generation ID (наприклад, `0010-00` = `SGT 16`, gen `0`). Якщо адміністратор змінює назви SGT або SGACL в ISE, ISE збільшує тег генерації та ініціює оновлення CoA/Environment-Data (`cts refresh environment-data`).'
        },
        {
          term: 'Статичний порт (`cts manual`) проти IP/Subnet/VLAN (`cts role-based sgt-map`)',
          detail:
            'Статичний порт (`cts manual` -> `policy static sgt 20 trusted`) проставляє SGT 20 на кожен кадр, що надходить на не-802.1X транк сервера або маршрутизатора. Альтернативно `cts role-based sgt-map <ip|prefix|vlan-list> sgt <id>` класифікує сегменти без попортової автентифікації — це критично для SVI-шлюзів, контролерів домену та застарілих хабів.'
        },
        {
          term: 'Ієрархія пріоритетів класифікації в IOS-XE',
          detail:
            'Коли конкуруючі правила вказують на одну IP-адресу у VRF, IOS-XE ранжує джерела від найвищої специфічності/довіри до найнижчої: (1) **Dynamic** (сесія `802.1X`/`MAB`/CWA), (2) **Configured Static IP** (`sgt-map <ip/32>`), (3) **SXP** (отримано через `TCP/64999`), (4) **IP-ARP / Internal**, (5) **Subnet** (`sgt-map <prefix>`), (6) **VLAN** (`sgt-map vlan-list`) та (7) **Static Port**.'
        },
        {
          term: 'Життєвий цикл PAC (`Protected Access Credential`) та `cts environment-data`',
          detail:
            'Перш ніж довіряти SGACL або таблицям SGT від ISE, комутатор Catalyst автентифікується на ISE через `cts credentials id <name> password <pw>` для отримання RADIUS **PAC** (`show cts pacs`) і завантажує глобальну таблицю відповідності імен SGT + Environment Data TTL (`типово 86400s`), переживаючи розʼєднання з ISE до завершення TTL.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте, як IOS-XE заповнює `show cts role-based sgt-map all`: динамічний `dot1x`/`mab` створює точну привʼязку `/32` `INTERNAL` / `DYNAMIC`, щойно `device-tracking` (`SISF`) дізнається IP-адресу клієнта; статичний `cts role-based sgt-map 10.50.0.0/24 sgt 30` встановлює префікс підмережі (`LPM` у таблиці TrustSec IP-SGT); а `vlan-list` тегує резервний трафік у цьому VLAN. Оскільки **Dynamic** переважає **VLAN** і **Subnet**, ви можете безпечно призначити низькопривілейований страховий SGT для VLAN (`sgt-map vlan-list 10 sgt 15`), дозволяючи EAP-TLS користувачам динамічно підвищуватися до `SGT 16 (Employees)` або `SGT 18 (Admins)`!',
        'Передумови: налаштуйте `aaa authorization network CTS_AUTHZ group ISE_RADIUS_GRP`, привʼяжіть `cts authorization list CTS_AUTHZ`, задайте `cts credentials id <switch-name> password ...` відповідно до TrustSec AAA Credentials в ISE та переконайтеся, що `show cts pacs` показує активний PAC до спроб динамічного завантаження SGACL/SGT.',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) підтримує суттєво менші локальні апаратні таблиці IP-to-SGT (`~1K–4K` записів залежно від релізу/SDM), ніж Catalyst 9300 (`~8K–32K`) або Catalyst 9500/9600 (`~64K–128K+`). Переповнення апаратних таблиць IP-SGT призводить до скидання класифікації `SGT` назад у `Unknown (0)`.',
        'Попередження про операційний ризик: призначення `SGT 2 (TrustSec_Devices)` або `SGT 16 (Corp)` через надто широке правило `cts role-based sgt-map 0.0.0.0/0` або завелику підмережу `/16` глобально перекриває `SGT 0 (Unknown)` — тихо надаючи несанкціонованим або некласифікованим пристроям легітимний корпоративний статус SGT і обходячи ізоляцію `Unknown`.',
        'Детермінований відкат: щоб негайно скасувати помилкову статичну привʼязку IP/підмережі/VLAN SGT, виконайте `no cts role-based sgt-map <prefix|vlan-list> sgt <id>` (діє миттєво в таблицях UADP) або запустіть `cts refresh environment-data` після виправлення політики SGT в ISE та CoA-оновлення уражених динамічних сесій.'
      ],
      cliTitles: [
        'Надання PAC TrustSec та багаторівневе призначення SGT на IOS-XE',
        'Перевірка стану PAC, Environment-Data та таблиці пріоритетів IP-to-SGT'
      ],
      expected:
        'Simulated evidence: `show cts pacs` підтверджує чинний TrustSec PAC від `ISE-PAN-01`, тоді як `show cts role-based sgt-map all` відображає детерміноване походження записів, чітко розрізняючи `INTERNAL (802.1X Dynamic)` (`/32` SGT `16`), `CLI (Subnet Map)` (`SGT 5`) та страховий `VLAN` (`SGT 45`).',
      comparisonTable: {
        title: 'Методи класифікації TrustSec SGT та ранг пріоритету',
        headers: ['Джерело SGT', 'Ранг пріоритету', 'Механізм IOS-XE / ISE', 'Оптимальне корпоративне навантаження'],
        rows: [
          ['Dynamic `802.1X` / `MAB` / `CWA`', '1 (Найвищий)', 'ISE `Access-Accept` `cts:security-group-tag` + `device-tracking`', 'Корпоративні ноутбуки, IP-телефони, принтери, гості'],
          ['Static Host (`sgt-map <ip>/32`)', '2', 'CLI `cts role-based sgt-map <host> sgt <n>`', 'Окремі сервери, контролери домену, VIP-адреси'],
          ['SXP Learned (`TCP/64999`)', '3', 'Експорт із SXP Speaker (ISE / комутатор / WLC)', 'Віддалені підмережі/хости через транзит без CMD'],
          ['Static Subnet (`sgt-map <prefix>`)', '4', 'CLI `cts role-based sgt-map <net>/<mask> sgt <n>`', 'Серверні блоки ЦОД або застарілі сегменти без 802.1X'],
          ['VLAN-to-SGT (`vlan-list`)', '5', 'CLI `cts role-based sgt-map vlan-list <v> sgt <n>`', 'Страховий мапінг під час міграції для неавтентифікованих портів у VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Динамічний користувач 802.1X отримує `SGT 16` у Live Logs ISE, але `show cts role-based sgt-map all` не містить запису `/32` (або трафік потрапляє під `SGT 0` Unknown)',
          causes: [
            '`device-tracking` (`SISF`) не зміг вивчити IP-адресу кінцевого пристрою, тому IOS-XE знає MAC/SGT сесії у `show access-session`, але не може створити привʼязку IP-to-SGT у `sgt-map`.',
            'Термін дії PAC на комутаторі сплив або `cts authorization list` не зміг завантажити Environment Data з ISE.'
          ],
          resolution: [
            'Перевірте `show access-session interface <if> details` (підтвердьте повернений ISE SGT) та `show device-tracking database` (підтвердьте вивчену IP-адресу).',
            'Перевірте `show cts pacs` і `show cts environment-data`; виконайте `cts refresh pac` / `cts refresh environment-data`, якщо статус PAC недійсний.'
          ]
        },
        {
          symptom: 'Принтер у VLAN 45 залишається зі страховим тегом `SGT 45`, не підвищуючись до `SGT 48` (Special_Medical_Printer), поверненого через MAB',
          causes: [
            'Authorization Profile в ISE не містив призначення SGT у політиці MAB, залишивши активним нижчопріоритетний страховий мапінг `vlan-list 45`.',
            'Або у CLI комутатора існує статичний запис хоста `cts role-based sgt-map <printer-ip>/32 sgt 45`, що перекриває або конкурує з динамічним станом.'
          ],
          resolution: [
            'Перевірте колонку `Source` у `show cts role-based sgt-map <printer-ip>` (`INTERNAL` проти `CLI` чи `VLAN`).',
            'Переконайтеся, що MAB-профіль ISE явно містить `Security Group = Special_Medical_Printer (48)`, і видаліть будь-який конфліктний `/32` статичний запис у CLI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо на Catalyst 9300 глобально налаштовано `cts role-based sgt-map vlan-list 10 sgt 15` І водночас користувач EAP-TLS у VLAN 10 отримує `SGT 16` від Cisco ISE, який SGT застосується і чому?',
          a: 'Застосується `SGT 16`. IOS-XE дотримується суворого порядку пріоритетів класифікації, де **Dynamic** (привʼязка `802.1X`/`MAB` `INTERNAL` `/32`) має вищий пріоритет за статичні **Subnet**, **VLAN** і **Port** привʼязки — що дозволяє архітекторам безпечно задавати резервний SGT на рівні VLAN під час міграції без порушення ролей вищої довіри 802.1X.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `show access-session` може чисто відображати `SGT: 16-00` після EAP-TLS, тоді як у `show cts role-based sgt-map all` усе ще відсутній запис IP-to-SGT для цього ноутбука?',
          a: 'ISE передає SGT, привʼязаний до 802.1X-сесії (за портом/MAC), всередині `Access-Accept`. Щоб заповнити L3-таблицю `IP -> SGT` (`sgt-map`), якою користуються SXP та вихідні SGACL, комутатор спирається на `device-tracking` (`SISF`), який перехоплює пакети ARP або DHCP для привʼязки IPv4/IPv6-адреси пристрою до цього MAC/сесії.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається в роботі мережі, якщо `cts credentials id` не зможе отримати PAC (`show cts pacs` порожній) на комутаторі Catalyst 9300?',
          a: 'Без чинного Protected Access Credential (`PAC`) комутатор не може автентифікувати завантаження Environment Data або політик SGACL із Cisco ISE — у результаті `show cts environment-data` залишається порожнім, імена SGT не резолвляться, а динамічні оновлення SGACL зупиняються, навіть попри те, що звичайна 802.1X-автентифікація з VLAN/dACL продовжує працювати.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо ISE додає суфікс генерації `-00` / `-01` усередині `cisco-av-pair=cts:security-group-tag=0010-00`?',
          a: 'Суфікс після дефіса — це **Generation ID** політики TrustSec (`GenID`). Щоразу, коли в ISE змінюються комірки матриці SGACL або визначення SGT, Generation ID збільшується — даючи змогу комутаторам TrustSec під час порівняння вхідного та кешованого `GenID` виявляти застарілий локальний кеш політик і запускати точкове оновлення `cts refresh policy sgt`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка видачі PAC TrustSec та розвʼязання пріоритетності SGT',
        objectives: [
          'Налаштувати `cts credentials` та перевірити завантаження активного PAC і Environment Data.',
          'Спостерігати, як динамічний `802.1X` перекриває страховий мапінг `vlan-list` у `show cts role-based sgt-map all`.'
        ],
        steps: [
          'Налаштуйте `cts authorization list`, `cts credentials id` і `cts role-based sgt-map vlan-list 10 sgt 15`; перевірте, що `show cts pacs` показує `PAC is valid`.',
          'Підключіть хост без 802.1X у VLAN 10 без SGT від ISE і підтвердьте, що `show cts role-based sgt-map all` призначає `SGT 15` (`VLAN`).',
          'Автентифікуйте хост через EAP-TLS у VLAN 10 з поверненням `SGT 16` від ISE та переконайтеся, що `show cts role-based sgt-map all` підвищує цю IP-адресу до `SGT 16` (`INTERNAL`).'
        ]
      }
    },
    {
      title: 'Cykl życia TrustSec SGT: przydział, dynamiczna autoryzacja, port-static i mapowanie VLAN',
      designBrief:
        'Opanuj pełną hierarchię przypisywania 16-bitowych znaczników Scalable Group Tag (`SGT 0–65535`) w Cisco ISE oraz IOS-XE — rozstrzygając pierwszeństwo między klasyfikacją dynamiczną 802.1X/MAB, statyczną na porcie `cts manual`, IP-to-SGT, Subnet-to-SGT i VLAN-to-SGT.',
      overview:
        'Każda decyzja egzekwowania polityki w Cisco TrustSec wymaga dokładnej znajomości *zarówno* Source SGT, *jak i* Destination SGT w chwili stosowania reguł. Podczas gdy laptopy i drukarki otrzymują dynamiczne znaczniki SGT z Cisco ISE (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`) poprzez 802.1X/MAB, serwery, routery, infrastruktura DNS/DHCP i starsze podsieci wymagają deterministycznej klasyfikacji lokalnej lub statycznej (`cts manual`, host IP `sgt-map`, podsieć L3 `sgt-map`, VLAN `sgt-map` albo SXP). Gdy wiele mechanizmów klasyfikacji nakłada się na ten sam adres IP lub VRF — na przykład domyślny tag dla całego VLAN oraz dynamiczny tag MAB z ISE — IOS-XE stosuje ścisłą sprzętową hierarchię pierwszeństwa (`Dynamic > Static > SXP > Subnet > VLAN`) wraz z numerami generacji ISE (`environment-data`), aby utrzymać spójność powiązań.',
      keyConcepts: [
        {
          term: '16-bitowy przydział SGT oraz wartości zarezerwowane (`0`, `2`, `65535`)',
          detail:
            'Znaczniki SGT obejmują zakres `0–65535` (16 bitów). `SGT 0` (`Unknown`) oznacza ruch nieoznakowany/niesklasyfikowany; `SGT 2` (`TrustSec_Devices`) identyfikuje same przełączniki/routery na łączach infrastrukturalnych TrustSec; `SGT 65535` jest zarezerwowane/nieprawidłowe; niestandardowe SGT przedsiębiorstwa zazwyczaj zaczynają się od `16+` (`Employees`, `Printers`, `PCI_Servers`, `OT_PLCs`).'
        },
        {
          term: 'Dynamiczne przypisywanie SGT (`cisco-av-pair=cts:security-group-tag=<hex>-<gen>`)',
          detail:
            'Podczas 802.1X/MAB/CWA serwer ISE koduje SGT w formacie szesnastkowym wraz z Policy Generation ID (np. `0010-00` = `SGT 16`, gen `0`). Gdy administrator edytuje nazwy SGT lub reguły SGACL w ISE, ISE zwiększa znacznik generacji i wyzwala odświeżenie CoA/Environment-Data (`cts refresh environment-data`).'
        },
        {
          term: 'Statyczny port (`cts manual`) vs IP/Podsieć/VLAN (`cts role-based sgt-map`)',
          detail:
            'Statyczny port (`cts manual` -> `policy static sgt 20 trusted`) oznacza każdą ramkę przychodzącą na niekorzystający z 802.1X trunk serwera lub routera tagiem SGT 20. Alternatywnie `cts role-based sgt-map <ip|prefix|vlan-list> sgt <id>` klasyfikuje ruch bez uwierzytelniania per port — co jest kluczowe dla bram SVI, kontrolerów domeny i starszych koncentratorów.'
        },
        {
          term: 'Hierarchia pierwszeństwa klasyfikacji w IOS-XE',
          detail:
            'Gdy nakładające się reguły dotyczą tego samego IP w obrębie VRF, IOS-XE szereguje źródła od najwyższej szczegółowości/zaufania do najniższej: (1) **Dynamic** (sesja `802.1X`/`MAB`/CWA), (2) **Configured Static IP** (`sgt-map <ip/32>`), (3) **SXP** (nauczone przez `TCP/64999`), (4) **IP-ARP / Internal**, (5) **Subnet** (`sgt-map <prefix>`), (6) **VLAN** (`sgt-map vlan-list`) oraz (7) **Static Port**.'
        },
        {
          term: 'Cykl życia PAC (`Protected Access Credential`) oraz `cts environment-data`',
          detail:
            'Zanim przełącznik Catalyst zaufa regułom SGACL lub tablicom SGT z ISE, uwierzytelnia się w ISE przez `cts credentials id <name> password <pw>`, aby pobrać RADIUS **PAC** (`show cts pacs`), a następnie pobiera globalną mapę nazw SGT + Environment Data TTL (`domyślnie 86400s`), zachowując działanie przy rozłączeniu z ISE aż do wygaśnięcia TTL.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź, jak IOS-XE zasila tablicę `show cts role-based sgt-map all`: dynamiczny `dot1x`/`mab` tworzy dokładne powiązanie `/32` `INTERNAL` / `DYNAMIC`, gdy tylko `device-tracking` (`SISF`) pozna adres IP klienta; statyczne `cts role-based sgt-map 10.50.0.0/24 sgt 30` instaluje mapowanie prefiksu podsieci (`LPM` w tablicy TrustSec IP-SGT); a `vlan-list` mapuje ruch rezerwowy w danym VLAN. Ponieważ **Dynamic** wygrywa z **VLAN** i **Subnet**, możesz bezpiecznie przypisać rezerwowy SGT o niskich uprawnieniach dla VLAN (`sgt-map vlan-list 10 sgt 15`), pozwalając użytkownikom EAP-TLS dynamicznie awansować do `SGT 16 (Employees)` lub `SGT 18 (Admins)`!',
        'Warunki wstępne: skonfiguruj `aaa authorization network CTS_AUTHZ group ISE_RADIUS_GRP`, przypisz `cts authorization list CTS_AUTHZ`, wprowadź `cts credentials id <switch-name> password ...` zgodne z TrustSec AAA Credentials w ISE oraz upewnij się, że `show cts pacs` raportuje aktywny PAC przed próbą dynamicznego pobierania SGACL/SGT.',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) obsługuje znacznie mniejsze lokalne sprzętowe tablice IP-to-SGT (`~1K–4K` wpisów zależnie od wersji/SDM) niż Catalyst 9300 (`~8K–32K`) lub Catalyst 9500/9600 (`~64K–128K+`). Przepełnienie sprzętowych tablic IP-SGT powoduje powrót klasyfikacji `SGT` do wartości `Unknown (0)`.',
        'Ostrzeżenie o ryzyku operacyjnym: przypisanie `SGT 2 (TrustSec_Devices)` lub `SGT 16 (Corp)` przez zbyt szeroką regułę `cts role-based sgt-map 0.0.0.0/0` albo zbyt szeroki prefiks `/16` globalnie nadpisuje `SGT 0 (Unknown)` — po cichu nadając nieautoryzowanym lub niesklasyfikowanym urządzeniom ważny korporacyjny status SGT i omijając izolację `Unknown`.',
        'Deterministyczny rollback: aby natychmiast wycofać błędnie przypisane statyczne mapowanie IP/podsieci/VLAN SGT, wydaj `no cts role-based sgt-map <prefix|vlan-list> sgt <id>` (efekt natychmiastowy w tablicach UADP) lub uruchom `cts refresh environment-data` po skorygowaniu polityki SGT w ISE i odświeżeniu CoA dotkniętych sesji dynamicznych.'
      ],
      cliTitles: [
        'Konfiguracja PAC TrustSec oraz wieloźródłowy przydział SGT w IOS-XE',
        'Weryfikacja stanu PAC, Environment-Data oraz tabeli pierwszeństwa IP-to-SGT'
      ],
      expected:
        'Simulated evidence: `show cts pacs` potwierdza ważny certyfikat TrustSec PAC z `ISE-PAN-01`, natomiast `show cts role-based sgt-map all` prezentuje deterministyczne pochodzenie wpisów, rozróżniając `INTERNAL (802.1X Dynamic)` (`/32` SGT `16`), `CLI (Subnet Map)` (`SGT 5`) oraz rezerwowy `VLAN` (`SGT 45`).',
      comparisonTable: {
        title: 'Metody klasyfikacji TrustSec SGT i ranga pierwszeństwa',
        headers: ['Źródło SGT', 'Ranga pierwszeństwa', 'Mechanizm IOS-XE / ISE', 'Docelowe obciążenie w przedsiębiorstwie'],
        rows: [
          ['Dynamic `802.1X` / `MAB` / `CWA`', '1 (Najwyższa)', 'ISE `Access-Accept` `cts:security-group-tag` + `device-tracking`', 'Laptopy korporacyjne, telefony IP, drukarki, goście'],
          ['Static Host (`sgt-map <ip>/32`)', '2', 'CLI `cts role-based sgt-map <host> sgt <n>`', 'Konkretne pojedyncze serwery, kontrolery domeny, VIP'],
          ['SXP Learned (`TCP/64999`)', '3', 'Eksport z SXP Speaker (ISE / przełącznik / WLC)', 'Zdalne podsieci/hosty za tranzytem bez CMD'],
          ['Static Subnet (`sgt-map <prefix>`)', '4', 'CLI `cts role-based sgt-map <net>/<mask> sgt <n>`', 'Bloki serwerowe Data Center lub starsze segmenty bez 802.1X'],
          ['VLAN-to-SGT (`vlan-list`)', '5', 'CLI `cts role-based sgt-map vlan-list <v> sgt <n>`', 'Rezerwowe mapowanie migracyjne dla nieuwierzytelnionych portów w VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dynamiczny użytkownik 802.1X otrzymuje `SGT 16` w ISE Live Logs, jednak `show cts role-based sgt-map all` nie zawiera wpisu `/32` (lub ruch trafia jako `SGT 0` Unknown)',
          causes: [
            'Funkcja `device-tracking` (`SISF`) nie poznała adresu IP punktu końcowego, więc IOS-XE zna MAC/SGT sesji w `show access-session`, ale nie potrafi utworzyć powiązania IP-to-SGT w `sgt-map`.',
            'Wygasł PAC na przełączniku lub `cts authorization list` nie zdołało pobrać Environment Data z ISE.'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if> details` (potwierdź SGT zwrócony przez ISE) oraz `show device-tracking database` (potwierdź poznane IP).',
            'Zweryfikuj `show cts pacs` i `show cts environment-data`; uruchom `cts refresh pac` / `cts refresh environment-data`, jeśli status PAC jest nieprawidłowy.'
          ]
        },
        {
          symptom: 'Drukarka w VLAN 45 pozostaje otagowana rezerwowym `SGT 45` zamiast awansować do `SGT 48` (Special_Medical_Printer) zwracanego przez MAB',
          causes: [
            'Authorization Profile w ISE pominął przypisanie SGT w polityce MAB, pozostawiając aktywne mapowanie rezerwowe niższego priorytetu `vlan-list 45`.',
            'Lub w CLI przełącznika istnieje statyczne mapowanie hosta `cts role-based sgt-map <printer-ip>/32 sgt 45`, które nadpisuje lub ściga się ze stanem dynamicznym.'
          ],
          resolution: [
            'Sprawdź kolumnę `Source` w `show cts role-based sgt-map <printer-ip>` (`INTERNAL` vs `CLI` vs `VLAN`).',
            'Upewnij się, że profil MAB w ISE jawnie zawiera `Security Group = Special_Medical_Printer (48)` i usuń ewentualne kolidujące statyczne nadpisanie `/32` w CLI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli na przełączniku Catalyst 9300 skonfigurowano globalnie `cts role-based sgt-map vlan-list 10 sgt 15` ORAZ użytkownik EAP-TLS w VLAN 10 otrzymuje `SGT 16` z Cisco ISE, który SGT zadziała i dlaczego?',
          a: 'Zadziała `SGT 16`. IOS-XE egzekwuje ścisłą kolejność pierwszeństwa klasyfikacji, w której **Dynamic** (powiązanie `802.1X`/`MAB` `INTERNAL` `/32`) ma wyższy priorytet niż statyczne powiązania **Subnet**, **VLAN** i **Port** — co pozwala architektom bezpiecznie przypisywać zapasowy SGT per VLAN w trakcie migracji bez zakłócania ról 802.1X o wyższym zaufaniu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `show access-session` może poprawnie wyświetlać `SGT: 16-00` po uwierzytelnieniu EAP-TLS, podczas gdy `show cts role-based sgt-map all` wciąż nie ma wpisu IP-to-SGT dla tego laptopa?',
          a: 'ISE dostarcza SGT przypisany do sesji 802.1X (po porcie/MAC) wewnątrz `Access-Accept`. Aby zasilić tablicę L3 `IP -> SGT` (`sgt-map`) wykorzystywaną przez SXP oraz wyjściowe reguły SGACL, przełącznik polega na `device-tracking` (`SISF`), które musi zaobserwować pakiet ARP lub DHCP, aby powiązać adres IPv4/IPv6 urządzenia z tym adresem MAC/sesją.',
          difficulty: 'Principal'
        },
        {
          q: 'Co przestaje działać operacyjnie, jeśli `cts credentials id` nie uzyska certyfikatu PAC (`show cts pacs` jest puste) na przełączniku Catalyst 9300?',
          a: 'Bez ważnego Protected Access Credential (`PAC`) przełącznik nie może uwierzytelnić pobierania Environment Data ani polityk SGACL z Cisco ISE — co pozostawia `show cts environment-data` puste, uniemożliwia tłumaczenie SGT na nazwy i wstrzymuje dynamiczne aktualizacje SGACL, nawet jeśli zwykłe uwierzytelnianie 802.1X VLAN/dACL nadal działa.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ISE dołącza sufiks generacji `-00` / `-01` wewnątrz `cisco-av-pair=cts:security-group-tag=0010-00`?',
          a: 'Sufiks po myślniku to **Generation ID** polityki TrustSec (`GenID`). Ilekroć komórki macierzy SGACL lub definicje SGT zmienią się w ISE, Generation ID rośnie — pozwalając przełącznikom TrustSec porównującym przychodzące i buforowane znaczniki `GenID` wykryć nieaktualne lokalne bufory polityk i wyzwolić celowane aktualizacje `cts refresh policy sgt`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja pobierania PAC TrustSec i rozstrzygania pierwszeństwa SGT',
        objectives: [
          'Skonfigurować `cts credentials` i zweryfikować pobieranie aktywnego PAC oraz Environment Data.',
          'Zaobserwować nadpisywanie mapowania rezerwowego `vlan-list` przez dynamiczne `802.1X` w `show cts role-based sgt-map all`.'
        ],
        steps: [
          'Skonfiguruj `cts authorization list`, `cts credentials id` oraz `cts role-based sgt-map vlan-list 10 sgt 15`; zweryfikuj, że `show cts pacs` pokazuje `PAC is valid`.',
          'Podłącz hosta bez 802.1X w VLAN 10 bez SGT z ISE i potwierdź, że `show cts role-based sgt-map all` przypisuje `SGT 15` (`VLAN`).',
          'Uwierzytelnij hosta EAP-TLS w VLAN 10 otrzymującego `SGT 16` z ISE i potwierdź, że `show cts role-based sgt-map all` awansuje ten adres IP do `SGT 16` (`INTERNAL`).'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 13. trustsec-inline-cmd-hardware-mtu
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-inline-cmd-hardware-mtu',
    {
      title: 'Вбудоване тегування TrustSec CMD (0x8909): формат кадру, апаратні ASIC та інженерія MTU',
      designBrief:
        'Спроєктуйте поширення Ethernet Cisco MetaData (`CMD` EtherType `0x8909`) на швидкості лінії через транки та маршрутизовані лінки Catalyst — розрахувавши точний накладний 8-байтний заголовок MTU, межі безпеки `propagate sgt` і апаратну сумісність Catalyst 9200/9300/9500.',
      overview:
        'Перенесення Scalable Group Tag безпосередньо всередині кадру Layer 2 через **Cisco MetaData (`CMD`, EtherType `0x8909`)** усуває роздування таблиць IP-to-SGT на комутаторах ядра та агрегації й забезпечує передачу SGT із нульовою затримкою на швидкості порту. Проте `CMD` фізично змінює формат кадру на дроті, вставляючи **8-байтну вставку (shim)** одразу після Source MAC (перед будь-яким VLAN-тегом `802.1Q` `0x8100`!), збільшуючи максимальні стандартні кадри з `1518/1522` байтів до `1526/1530` байтів. Якщо хоча б один проміжний застарілий комутатор, операторський канал Metro-E або міжмережевий екран не розуміє `0x8909`, кадри тихо відкидаються як Giants або Unrecognized EtherTypes — а ввімкнення `propagate sgt` у бік недовіреного порту дозволяє зловмиснику напряму інʼєктувати підроблені Admin SGT `0x8909`!',
      keyConcepts: [
        {
          term: 'Анатомія 8-байтного заголовка `CMD` (`0x8909`) на рівні каналу',
          detail:
            'Вставляється після Source MAC: `2B EtherType (0x8909)` + `1B Version (0x01)` + `1B Length (0x01)` + `2B Option Type (0x0001 = SGT)` + `2B 16-bit SGT Value`. Одразу за ним слідує початковий EtherType `802.1Q (0x8100)` або `IPv4 (0x0800)`. Додає **+8 байтів** (або +12 байтів з 802.1Q) до довжини L2-кадру!'
        },
        {
          term: '`cts manual` проти `cts dot1x` (SAP/MACsec + лінки CMD)',
          detail:
            '`cts manual` -> `policy static sgt <n> trusted` миттєво вмикає відкрите поширення `CMD` на транку/L3-лінку (ключове слово `trusted` потрібне, щоб комутатор довіряв вхідним CMD SGT!). `cts dot1x` використовує NEAT/SAP (Security Association Protocol) поверх EAPoL/MKA для взаємної автентифікації комутаторів І шифрування+CMD-тегування транку.'
        },
        {
          term: 'Пастка розширення MTU (`1500B` операторський Metro-E проти `system mtu 9100`)',
          detail:
            'Стандартний `1500B` IP-пакет + `14B` Ethernet + `4B` 802.1Q + `8B` CMD дорівнює **`1526` байтів**. Не-jumbo канали Metro-E (ліміт `1518/1522B`) або суворі серверні NIC відкидають CMD-теговані кадри (`Rx Giants`)! Завжди налаштовуйте `system mtu 9100` (або мінімум `1530+`) у всьому кампусі та вимикайте CMD перед виходом до недовірених L2-операторів.'
        },
        {
          term: 'Межа безпеки `propagate sgt` (`no propagate sgt` на портах межі/Firewall)',
          detail:
            'IOS-XE типово вмикає `propagate sgt` на лінках `cts manual` / `cts dot1x`. НІКОЛИ не вмикайте `cts manual trusted` на порту до робочої станції користувача, гіпервізора або некерованого пристрою — зловмисник зможе сформувати сирі кадри `0x8909`, заявляючи `SGT 2` або `SGT 100 (Admin)`!'
        },
        {
          term: 'Апаратна підтримка на Catalyst 9200 / 9300 / 9500 / 9600',
          detail:
            '`C9300`/`C9300X` (`UADP 2.0/2.0sec`) та `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) обробляють вбудований CMD `0x8909` апаратно в кремнії на лінійній швидкості 10G/25G/100G/400G. На **Catalyst 9200** (`UADP 2.0 Mini` + Network Advantage) звіряйте точну матрицю SKU/IOS-XE — багато інсталяцій **C9200L** покладаються на SXP або обмежені вбудовані можливості замість повного паритету кампусного TrustSec!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: на вбудованому лінку TrustSec вихідний ASIC UADP перевіряє, чи активний на сусідньому інтерфейсі режим `cts manual` або `cts dot1x` (`propagate sgt`); якщо так, апаратне забезпечення вставляє 8-байтну вставку `0x8909` CMD, що несе класифікований Source SGT пакета. На приймальному комутаторі вхідний UADP розбирає `0x8909` ТІЛЬКИ якщо порт позначений `trusted` (інакше вхідний CMD SGT відкидається/перезаписується локальним `policy static sgt`!). Зверніть увагу, що CMD працює однаково і на L2-аплінках `switchport mode trunk`, І на L3 маршрутизованих лінках `no switchport`!',
        'Передумови: переконайтеся, що КОЖЕН L2/L3 стрибок уздовж наскрізного шляху підтримує `CMD 0x8909` апаратно (Catalyst 9300/9500/9600 із Network Advantage; перевіряйте можливості C9200/C9200L за datasheet), налаштуйте jumbo `system mtu 9100` (на Catalyst 9300/9500 збільшення `system mtu` вимагає перезавантаження) і перевірте узгодженість інтерфейсів з обох боків перед увімкненням `cts manual`.',
        'Обмеження платформи: підвищення `system mtu` на комутаторах Catalyst 9000 вимагає планового перезавантаження комутатора для набуття чинності в UADP! Також врахуйте, що агрегати EtherChannel (`Port-channel`), які переносять CMD, потребують конфігурації `cts manual` на інтерфейсі `Port-channel` (із рівномірним поширенням на активні учасники LACP); неузгоджені налаштування `cts` на фізичних лінках пучка спричиняють тиху втрату SGT.',
        'Попередження про операційний ризик: увімкнення `cts manual` лише на ОДНОМУ кінці лінка, коли протилежний бік працює на старішому комутаторі чи міжмережевому екрані без підтримки `0x8909`, спричиняє **миттєве 100% відкидання кадрів площини даних** (`Unrecognized EtherType / Giant`) на цьому аплінку — миттєво обриваючи SSH-керування і трафік користувачів!',
        'Детермінований відкат: якщо вбудований CMD порушує звʼязність через несумісний L2-вузол або міжмережевий екран, негайно видаліть `cts manual` (або тимчасово додайте `no propagate sgt` на лінк `cts manual`), щоб відновити стандартні кадри Ethernet `0x0800`/`0x8100`, а потім передавайте SGT поза смугою через `SXP (TCP/64999)`.'
      ],
      cliTitles: [
        'Вбудований CMD (`0x8909`) транк + конфігурація Port-Channel на Catalyst 9300/9500',
        'Перевірка стану інтерфейсу CMD, поширення та лічильників помилок/Giants'
      ],
      expected:
        'Simulated evidence: `show cts interface Port-channel10` підтверджує `CTS is enabled, mode: MANUAL`, `IFC state: OPEN`, `Propagate SGT: Enabled` і `Static SGT: 2 (Trusted)` з нульовою кількістю втрат `Giants` або `FCS-Err` при `system mtu 9100`.',
      comparisonTable: {
        title: 'Режими лінків TrustSec `CMD` та матриця сумісності',
        headers: ['Режим лінка', 'Шифрування на дроті', 'Додається 8B CMD (`0x8909`)?', 'Необхідна підтримка на сусіді'],
        rows: [
          ['`cts manual` + `propagate sgt` (типово)', 'Немає (відкритий текст + CMD)', 'Так (+8 байтів)', 'Сусід ПОВИНЕН підтримувати `0x8909` (`cts manual`), інакше кадри губляться!'],
          ['`cts manual` + `no propagate sgt`', 'Немає (відкритий текст)', 'Ні (лише локальне вхідне тегування)', 'Безпечно у бік міжмережевих екранів, WAN-маршрутизаторів і серверів'],
          ['`cts dot1x` (SAP / EAPoL-MKA)', 'Так (802.1AE MACsec)', 'Так (зашифровано всередині MACsec + SecTAG)', 'Потребує `cts dot1x` / SAP на сусіді + Network Advantage'],
          ['Без `cts` на інтерфейсі', 'Немає', 'Ні', 'Використовуйте `SXP` (`TCP/64999`) для передачі IP-SGT через вузол']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одразу після додавання `cts manual` на аплінк, що проходить через проміжний L2 Metro-E / сторонній комутатор, BGP/OSPF падає, а SSH зависає',
          causes: [
            'Проміжний операторський/застарілий комутатор не підтримує EtherType `0x8909` (або жорстко обмежує MTU на рівні `1518/1522B` без запасу +8B CMD) і відкидає всі CMD-теговані пакети.',
            'Лише один бік налаштував `cts manual`, тоді як партнер працює у стандартному Ethernet без розбору CMD.'
          ],
          resolution: [
            'Негайно виконайте відкат через `no cts manual` (або додайте `no propagate sgt`) на аплінку, щоб відновити нативні кадри `0x0800`/`0x8100`.',
            'Перевірте, чи підтримують проміжні комутатори/оператори `0x8909` і MTU `>= 1530B` — інакше залиште `no propagate sgt` і передавайте SGT через `SXP`.'
          ]
        },
        {
          symptom: 'Малі пінги (`64B`) проходять через лінк `cts manual`, але великі передачі HTTPS/SMB (`1460B` MSS) тихо зависають',
          causes: [
            'Проміжний транк або інтерфейс міжмережевого екрана має стелю MTU `1500B` L3 / `1518B` L2, відкидаючи повнорозмірні CMD-теговані кадри `1526B` (`1500 + 14 + 4 + 8`).',
            '`system mtu` комутатора не було підвищено до розгортання вбудованого CMD.'
          ],
          resolution: [
            'Виконайте `show interfaces <if> counters errors`, щоб перевірити зростання `Giants`, і протестуйте `ping <peer> df-bit size 1500`.',
            'Налаштуйте `system mtu 9100` на кампусних комутаторах (заплануйте reload) або обмежте TCP MSS (`ip tcp adjust-mss 1452`), якщо на шляху є незмінна WAN-межа `1500B`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ввімкнення вбудованого тегування `cts manual` на аплінку розширює стандартний 1500-байтний IP-пакет на 8 байтів на дроті, і де саме в Ethernet-кадрі розташовуються ці 8 байтів?',
          a: 'Cisco MetaData (`CMD`) вставляє **8-байтний shim** (`EtherType 0x8909`, Version, Length, Option Type `0x0001` та 16-бітний SGT) одразу *після* 6-байтного Source MAC і *перед* EtherType `802.1Q (0x8100)` або `IPv4 (0x0800)`. Це перетворює нетегований кадр `1518B` на `1526B` (`1530B` із 802.1Q), вимагаючи запасу jumbo MTU (`system mtu 9100`) і апаратного розуміння `0x8909` на кожному L2-стрибку.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка катастрофічна вразливість безпеки виникає, якщо інженер вмикає `cts manual` -> `policy static sgt 10 trusted` на порту доступу, підключеному до робочої станції користувача чи сервера?',
          a: 'Ключове слово `trusted` дає команду ASIC комутатора приймати будь-який заголовок `0x8909` SGT, що надходить із дроту від цього сусіда! Зловмисна робоча станція або скомпрометований сервер можуть інʼєктувати спеціально сформовані Ethernet-кадри з `EtherType 0x8909`, промарковані `SGT 2` або `IT_Admin SGT`, повністю обходячи класифікацію ідентичності 802.1X/ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо не-CTS комутатор розташований посередині кампусної будівлі між двома Catalyst 9300 із `cts manual`, що станеться з пакетами і як виправити архітектуру?',
          a: 'Проміжний не-CTS комутатор або відкидає кадри з невідомим EtherType `0x8909` (`Giants`/`Drops`), або обрізає/псує тег. Виправлення полягає в заміні не-CTS вузла, вимкненні вбудованого поширення через цей вузол (`no cts manual` / `no propagate sgt`) і запуску **SXP (`TCP/64999`)** між комутаторами Catalyst для передачі привʼязок IP-to-SGT поверх звичайного IP.',
          difficulty: 'Senior'
        },
        {
          q: 'На лінку `cts manual` без `trusted` (лише `policy static sgt 50`), який SGT отримає на вході пакет із вхідним тегом `0x8909`?',
          a: 'Оскільки `trusted` відсутнє, комутатор ігнорує/перезаписує будь-яке вхідне значення SGT `0x8909` CMD, отримане на цьому інтерфейсі, та детерміновано проставляє на пакет `SGT 50` (`Static SGT`). Це захищає внутрішні зони TrustSec на межах із недовіреними партнерами або застарілим обладнанням.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка вбудованого поширення CMD (`0x8909`), прапорця Trusted та MTU',
        objectives: [
          'Налаштувати `cts manual` (`policy static sgt 2 trusted`) на міжкомутаторному лінку та перевірити `Propagate SGT: Enabled`.',
          'Продемонструвати поведінку `no propagate sgt` і перевірити запас `Giants` / `system mtu`.'
        ],
        steps: [
          'Перевірте `show system mtu` >= 1530 (рекомендовано `9100`) на двох лабораторних комутаторах Catalyst 9300/9500.',
          'Налаштуйте `cts manual` із `policy static sgt 2 trusted` на зʼєднувальному транку/маршрутизованому лінку та підтвердьте, що `show cts interface` виводить `IFC state: OPEN` і `Propagate SGT: Enabled`.',
          'Надішліть пінги DF-bit `1500B` (`ping <peer> df-bit size 1500`) через CMD-лінк та переконайтеся у відсутності втрат або зростання `Giants`.'
        ]
      }
    },
    {
      title: 'Znakowanie TrustSec Inline CMD (0x8909): format ramki, układy ASIC oraz inżynieria MTU',
      designBrief:
        'Zaprojektuj propagację Ethernet Cisco MetaData (`CMD` EtherType `0x8909`) z pełną prędkością łącza na trunkach i łączach trasowanych Catalyst — wyliczając dokładny narzut 8-bajtowego nagłówka na MTU, granice bezpieczeństwa `propagate sgt` oraz zgodność sprzętową Catalyst 9200/9300/9500.',
      overview:
        'Przenoszenie znaczników Scalable Group Tag bezpośrednio wewnątrz ramki Layer 2 poprzez **Cisco MetaData (`CMD`, EtherType `0x8909`)** eliminuje rozrost tablic IP-to-SGT na przełącznikach rdzeniowych i agregacyjnych oraz zapewnia transport SGT z zerowym opóźnieniem i pełną przepustowością portu. Jednak `CMD` fizycznie modyfikuje format ramki Ethernet w przewodzie, wstawiając **8-bajtowy nagłówek (shim)** tuż po Source MAC (przed jakimkolwiek tagiem VLAN `802.1Q` `0x8100`!), zwiększając standardowe maksymalne ramki z `1518/1522` bajtów do `1526/1530` bajtów. Jeśli choć jeden pośredni starszy przełącznik, łącze operatorskie Metro-E lub zapora sieciowa nie rozpoznaje `0x8909`, ramki są po cichu odrzucane jako Giants lub Unrecognized EtherTypes — a włączenie `propagate sgt` na porcie w stronę niezaufanego hosta pozwala atakującemu wstrzykiwać sfałszowane Admin SGT `0x8909` bezpośrednio!',
      keyConcepts: [
        {
          term: 'Budowa 8-bajtowego nagłówka `CMD` (`0x8909`) w warstwie łącza',
          detail:
            'Wstawiany za Source MAC: `2B EtherType (0x8909)` + `1B Version (0x01)` + `1B Length (0x01)` + `2B Option Type (0x0001 = SGT)` + `2B 16-bit SGT Value`. Zaraz po nim następuje oryginalny EtherType `802.1Q (0x8100)` lub `IPv4 (0x0800)`. Dodaje **+8 bajtów** (lub +12 bajtów z 802.1Q) do długości ramki L2!'
        },
        {
          term: '`cts manual` vs `cts dot1x` (SAP/MACsec + łącza CMD)',
          detail:
            '`cts manual` -> `policy static sgt <n> trusted` natychmiast włącza jawną propagację `CMD` na łączu trunk/L3 (wymagając słowa kluczowego `trusted`, aby przełącznik ufał przychodzącym SGT CMD!). `cts dot1x` wykorzystuje NEAT/SAP (Security Association Protocol) przez EAPoL/MKA do wzajemnego uwierzytelniania przełączników ORAZ szyfrowania+tagowania CMD trunka.'
        },
        {
          term: 'Pułapka ekspansji MTU (`1500B` Metro-E operatora vs `system mtu 9100`)',
          detail:
            'Standardowy pakiet IP `1500B` + `14B` Ethernet + `4B` 802.1Q + `8B` CMD daje **`1526` bajtów**. Łącza Metro-E bez obsługi jumbo (limit `1518/1522B`) lub restrykcyjne karty NIC serwerów odrzucają ramki z tagiem CMD (`Rx Giants`)! Zawsze konfiguruj `system mtu 9100` (lub minimum `1530+`) w całym kampusie i wyłączaj CMD przed wyjściem na niezaufanych operatorów L2.'
        },
        {
          term: 'Granica bezpieczeństwa `propagate sgt` (`no propagate sgt` na łączach brzegowych/Firewall)',
          detail:
            'IOS-XE domyślnie włącza `propagate sgt` na łączach `cts manual` / `cts dot1x`. NIGDY nie uruchamiaj `cts manual trusted` na porcie skierowanym do stacji roboczej użytkownika, hypervisora lub niezarządzanego urządzenia — atakujący mógłby generować surowe ramki `0x8909` z `SGT 2` lub `SGT 100 (Admin)`!'
        },
        {
          term: 'Wsparcie sprzętowe w rodzinie Catalyst 9200 / 9300 / 9500 / 9600',
          detail:
            '`C9300`/`C9300X` (`UADP 2.0/2.0sec`) oraz `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) przetwarzają inline CMD `0x8909` sprzętowo z prędkością 10G/25G/100G/400G. W przypadku **Catalyst 9200** (`UADP 2.0 Mini` + Network Advantage) sprawdź dokładną matrycę SKU/IOS-XE — wiele wdrożeń **C9200L** polega na SXP lub ograniczonym zestawie funkcji zamiast pełnej zgodności kampusowego TrustSec!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: na łączu inline TrustSec wyjściowy układ UADP sprawdza, czy sąsiedni interfejs ma aktywny tryb `cts manual` lub `cts dot1x` (`propagate sgt`); jeśli tak, sprzęt wstawia 8-bajtowy nagłówek `0x8909` CMD niosący sklasyfikowany Source SGT pakietu. Na przełączniku odbierającym wejściowy UADP odczytuje `0x8909` WYŁĄCZNIE wtedy, gdy port ma flagę `trusted` (w przeciwnym razie przychodzący SGT CMD jest usuwany/nadpisywany przez lokalne `policy static sgt`!). Zauważ, że CMD działa identycznie zarówno na trunkach L2 `switchport mode trunk`, jak i na łączach trasowanych L3 `no switchport`!',
        'Warunki wstępne: zweryfikuj, że KAŻDY skok L2/L3 na ścieżce inline obsługuje `CMD 0x8909` sprzętowo (Catalyst 9300/9500/9600 z licencją Network Advantage; sprawdź możliwości C9200/C9200L w dokumentacji datasheet), skonfiguruj ramki jumbo `system mtu 9100` (podniesienie `system mtu` wymaga restartu przełącznika Catalyst 9300/9500) i uzgodnij ustawienia obu końców przed włączeniem `cts manual`.',
        'Ograniczenia platformy: podniesienie `system mtu` na przełącznikach Catalyst 9000 wymaga zaplanowanego przeładowania przełącznika, aby zmiana weszła w życie w układzie UADP! Pamiętaj również, że agregaty EtherChannel (`Port-channel`) przenoszące CMD wymagają konfiguracji `cts manual` spójnie na interfejsie `Port-channel` (propagowanej równomiernie na aktywnych członków LACP); rozbieżne ustawienia `cts` między fizycznymi portami wiązki powodują cichą utratę SGT.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `cts manual` tylko po JEDNEJ stronie łącza, podczas gdy drugi koniec to starszy przełącznik lub zapora bez obsługi `0x8909`, powoduje **natychmiastowe 100% odrzucanie ramek płaszczyzny danych** (`Unrecognized EtherType / Giant`) na tym łączu uplink — odcinając SSH oraz ruch użytkowników w jednej sekundzie!',
        'Deterministyczny rollback: jeśli inline CMD zrywa łączność przez niekompatybilny skok L2 lub zaporę sieciową, natychmiast usuń `cts manual` (lub tymczasowo dodaj `no propagate sgt` na łączu `cts manual`), aby przywrócić standardowe ramki Ethernet `0x0800`/`0x8100`, a następnie przenoś SGT poza pasmem poprzez `SXP (TCP/64999)`.'
      ],
      cliTitles: [
        'Konfiguracja trunka inline CMD (`0x8909`) i Port-Channel na Catalyst 9300/9500',
        'Weryfikacja stanu interfejsu CMD, propagacji oraz liczników błędów i Giants'
      ],
      expected:
        'Simulated evidence: `show cts interface Port-channel10` potwierdza `CTS is enabled, mode: MANUAL`, `IFC state: OPEN`, `Propagate SGT: Enabled` i `Static SGT: 2 (Trusted)` przy zerowych odrzutach `Giants` oraz `FCS-Err` pod `system mtu 9100`.',
      comparisonTable: {
        title: 'Tryby łączy TrustSec `CMD` i macierz kompatybilności',
        headers: ['Tryb łącza', 'Szyfrowanie w przewodzie', 'Dodawane 8B CMD (`0x8909`)?', 'Wymagane wsparcie po stronie sąsiada'],
        rows: [
          ['`cts manual` + `propagate sgt` (Domyślny)', 'Brak (tekst jawny + CMD)', 'Tak (+8 bajtów)', 'Sąsiad MUSI wspierać `0x8909` (`cts manual`), inaczej ramki są odrzucane!'],
          ['`cts manual` + `no propagate sgt`', 'Brak (tekst jawny)', 'Nie (tylko lokalne znakowanie na wejściu)', 'Bezpieczne wobec zapór sieciowych, routerów WAN i serwerów'],
          ['`cts dot1x` (SAP / EAPoL-MKA)', 'Tak (802.1AE MACsec)', 'Tak (szyfrowane wewnątrz MACsec + SecTAG)', 'Wymaga `cts dot1x` / SAP u sąsiada + Network Advantage'],
          ['Brak `cts` na interfejsie', 'Brak', 'Nie', 'Użyj `SXP` (`TCP/64999`) do przenoszenia IP-SGT przez dany skok']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Natychmiast po dodaniu `cts manual` na łączu uplink przechodzącym przez pośredni przełącznik Metro-E / innego producenta sesje BGP/OSPF spadają, a SSH zamarza',
          causes: [
            'Pośredni przełącznik operatorski/starszy nie obsługuje EtherType `0x8909` (lub wymusza sztywne MTU `1518/1522B` bez zapasu +8B CMD) i odrzuca wszystkie pakiety oznaczone CMD.',
            'Tylko jedna strona skonfigurowała `cts manual`, podczas gdy druga strona działa w zwykłym Ethernetcie bez analizy CMD.'
          ],
          resolution: [
            'Natychmiast wycofaj konfigurację przez `no cts manual` (lub dodaj `no propagate sgt`) na łączu uplink, aby przywrócić natywne ramki `0x0800`/`0x8100`.',
            'Zweryfikuj, czy pośrednie przełączniki/operatorzy obsługują `0x8909` oraz MTU `>= 1530B` — w przeciwnym razie utrzymaj `no propagate sgt` i przekazuj SGT przez `SXP`.'
          ]
        },
        {
          symptom: 'Małe pakiety ping (`64B`) przechodzą przez łącze `cts manual`, lecz duże transfery HTTPS/SMB (`1460B` MSS) zatrzymują się po cichu',
          causes: [
            'Pośredni trunk lub interfejs zapory sieciowej posiada limit MTU `1500B` L3 / `1518B` L2, odrzucając pełnowymiarowe ramki CMD `1526B` (`1500 + 14 + 4 + 8`).',
            'Nie podniesiono `system mtu` na przełączniku przed wdrożeniem inline CMD.'
          ],
          resolution: [
            'Uruchom `show interfaces <if> counters errors`, aby sprawdzić przyrost `Giants`, i przetestuj `ping <peer> df-bit size 1500`.',
            'Skonfiguruj `system mtu 9100` na przełącznikach kampusowych (zaplanuj reload) lub przytnij TCP MSS (`ip tcp adjust-mss 1452`), jeśli w ścieżce znajduje się niezmienna granica WAN `1500B`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie znakowania inline `cts manual` na łączu uplink powiększa standardowy 1500-bajtowy pakiet IP o 8 bajtów w przewodzie i w którym miejscu ramki Ethernet znajdują się te 8 bajtów?',
          a: 'Cisco MetaData (`CMD`) wstawia **8-bajtowy shim** (`EtherType 0x8909`, Version, Length, Option Type `0x0001` oraz 16-bitowy SGT) bezpośrednio *po* 6-bajtowym Source MAC i *przed* polem EtherType `802.1Q (0x8100)` lub `IPv4 (0x0800)`. Zmienia to nieotagowaną ramkę `1518B` w `1526B` (`1530B` z 802.1Q) — wymagając zapasu jumbo MTU (`system mtu 9100`) oraz sprzętowej obsługi `0x8909` na każdym skoku L2.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka krytyczna luka bezpieczeństwa powstaje, gdy inżynier skonfiguruje `cts manual` -> `policy static sgt 10 trusted` na porcie dostępowym podłączonym do stacji roboczej użytkownika lub serwera?',
          a: 'Słowo kluczowe `trusted` nakazuje układowi ASIC przełącznika akceptować dowolny nagłówek SGT `0x8909` nadchodzący przewodem od tego sąsiada! Złośliwa stacja robocza lub przejęty serwer może wysyłać spreparowane ramki Ethernet z `EtherType 0x8909` otagowane jako `SGT 2` lub `IT_Admin SGT`, całkowicie omijając klasyfikację tożsamości 802.1X/ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli przełącznik bez obsługi CTS znajduje się pośrodku budynku kampusowego między dwoma Catalystami 9300 skonfigurowanymi z `cts manual`, co dzieje się z pakietami i jak naprawić architekturę?',
          a: 'Pośredni przełącznik bez CTS albo odrzuca ramki z nieznanym EtherType `0x8909` (`Giants`/`Drops`), albo zrywa/uszkadza tag. Rozwiązaniem jest wymiana węzła bez CTS, wyłączenie propagacji inline przez ten skok (`no cts manual` / `no propagate sgt`) oraz uruchomienie **SXP (`TCP/64999`)** między przełącznikami Catalyst w celu wymiany powiązań IP-to-SGT przez zwykłe IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Na łączu `cts manual` bez słowa `trusted` (samo `policy static sgt 50`), jaki znacznik SGT otrzyma przychodzący pakiet z tagiem `0x8909` na wejściu?',
          a: 'Ponieważ pominięto `trusted`, przełącznik ignoruje/nadpisuje wszelkie przychodzące wartości SGT `0x8909` CMD odebrane na tym interfejsie i deterministycznie nadaje pakietowi `SGT 50` (`Static SGT`). Chroni to wewnętrzne strefy TrustSec na granicach z niezaufanymi partnerami lub starszą infrastrukturą.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja propagacji inline CMD (`0x8909`), flagi Trusted i limitu MTU',
        objectives: [
          'Skonfigurować `cts manual` (`policy static sgt 2 trusted`) na łączu międzyprzełącznikowym i zweryfikować `Propagate SGT: Enabled`.',
          'Zademonstrować zachowanie `no propagate sgt` oraz sprawdzić zapas `Giants` / `system mtu`.'
        ],
        steps: [
          'Zweryfikuj `show system mtu` >= 1530 (zalecane `9100`) na dwóch laboratoryjnych przełącznikach Catalyst 9300/9500.',
          'Skonfiguruj `cts manual` z `policy static sgt 2 trusted` na łączu trunk/trasowanym i potwierdź, że `show cts interface` wyświetla `IFC state: OPEN` oraz `Propagate SGT: Enabled`.',
          'Wyślij pakiety ping z bitem DF o rozmiarze `1500B` (`ping <peer> df-bit size 1500`) przez łącze CMD i potwierdź brak strat oraz przyrostów `Giants`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. trustsec-sxp-v4-v5-speaker-listener
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-sxp-v4-v5-speaker-listener',
    {
      title: 'Архітектура SXP v4 та v5: топології Speaker/Listener, запобігання петлям та масштабування',
      designBrief:
        'Проєктуйте відмовостійкі ієрархії рефлекторів SGT Exchange Protocol (`SXPv4`/`v5` поверх `TCP/64999`) — запобігаючи петлям маршрутизації SXP через вектори шляху Node-ID, ізолюючи перекриті клієнтські VRF за допомогою SXPv5 Domains та захищаючи TCAM комутаторів через `cts sxp filtering`.',
      overview:
        'Щойно пакети TrustSec мають перетнути WAN-канали без підтримки CMD, застарілі комутатори L2/L3, контролери WLC або міжмережеві екрани, **SXP (`SGT Exchange Protocol`, TCP/64999)** поширює привʼязки IP-to-SGT поза смугою в площині керування. Проте невдало спроєктовані повні сітки (full-mesh) SXP стрімко колапсують у продакшені: розсилання сотень тисяч кампусних привʼязок `/32` на кожен філіальний комутатор доступу переповнює апаратні таблиці IP-SGT на Catalyst 9200/9300, невпорядковані петлі SXP нескінченно ганяють оновлення, а мультитенантні мережі VRF конфліктують на однакових IP RFC 1918, якщо **SXPv5 SXP Domains** чисто не ізолюють таблиці. Проєктування топології Hub-and-Spoke із **рефлекторами ISE SXP**, захистом від петель `SXPv4` + стисненням підмереж, доменами `SXPv5` та **фільтрацією експорту/імпорту SXP** перетворює SXP із крихкого точкового костиля на масштабовану корпоративну фабрику.',
      keyConcepts: [
        {
          term: 'SXPv1–v3 проти SXPv4 (захист від петель, Keepalives, привʼязка підмереж)',
          detail:
            'Застарілі `SXPv1/v2` не мали виявлення петель і передачі підмереж (`SXP` доводилося розгортати `/24` у 254 привʼязки `/32`!). `SXPv4` переносить BGP-подібний **вектор шляху `Peer-Sequence` із `Node-ID`** (відкидаючи привʼязки, що вже містять локальний `cts sxp node-id`!), підтримує двонапрямні зʼєднання Speaker/Listener в одному сокеті TCP/64999, таймери утримання keepalive та компактні привʼязки префіксів підмереж.'
        },
        {
          term: 'Домени SXPv5 SXP (VRF-ізольовані таблиці IP-SGT)',
          detail:
            'У середовищах із кількома VRF або після M&A, де `VRF_CORP` і `VRF_PARTNER` обидва використовують `10.10.10.50`, глобальний SXP змішує обох орендарів і ламає SGACL! `SXPv5` запроваджує **SXP Domains** (`cts sxp domain <name>`), позначаючи привʼязки ідентифікаторами доменів, щоб кожен VRF підтримував окрему ізольовану таблицю IP-to-SGT поверх однієї фабрики SXP.'
        },
        {
          term: 'Архітектура рефлекторів SXP Hub-and-Spoke (Cisco ISE як центральний SXP Hub)',
          detail:
            'Уникайте N-квадратичних сіток SXP між 500 комутаторами! Налаштуйте комутатори доступу/розподілу як SXP Speakers (`mode local speaker`) у бік резервованих **вузлів ISE SXP** (рефлектори `Speaker+Listener`) або виділених рефлекторів розподілу Catalyst 9500 — мінімізуючи кількість сесій TCP/64999 і централізуючи фільтрацію політик.'
        },
        {
          term: 'Фільтрація SXP (`cts sxp filtering` / префікс-фільтри експорту-імпорту)',
          detail:
            'Ніколи не заливайте 80,000 глобальних кампусних `/32` SGT до 24-портового філіального Catalyst 9200! Застосовуйте SXP Filtering (per-peer або per-SGT/префіксні списки на ISE SXP чи IOS-XE), щоб філії імпортували виключно **підмережі цільових серверів/ЦОД**, необхідні для локальних вихідних SGACL, зберігаючи філіальні таблиці IP-SGT мінімальними (`< 500` записів).'
        },
        {
          term: 'Реконсиляція зʼєднання та стабільність таймера `Delete-Hold-Down`',
          detail:
            'Коли сокет `TCP/64999` SXP короткочасно перепідключається, IOS-XE запускає таймер `reconciliation-period` / `delete-hold-down` (`типово 120s`) замість миттєвого очищення 10,000 привʼязок — запобігаючи провалам політик SGACL під час коротких збоїв площини керування чи WAN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у `SXPv4/v5` кожне зʼєднання між пірами узгоджує версію (`v5` коректно відступає до `v4`) і встановлює напрямки Speaker/Listener (`both` двонапрямно, `speaker` або `listener`). Памʼятайте: SXP передає привʼязки ТІЛЬКИ від **Speaker** до **Listener**. На рефлекторі SXP (наприклад, сервісі ISE SXP або ядрі C9500) конфігурація `mode local both` приймає привʼязки від Campus A, додає власний `Node-ID` до `Peer-Sequence` і ретранслює відфільтровані привʼязки в бік Campus B чи NGFW — відкидаючи будь-яке відбите оновлення, чий `Peer-Sequence` уже містить його власний `Node-ID`!',
        'Передумови: призначте глобально унікальні значення `cts sxp node-id` (типово дорівнюють SXP `default source-ip` `Loopback0`), переконайтеся, що `TCP/64999` вільно проходить між петлями `default source-ip` крізь міжмережеві екрани, перевірте однакові секрети `password default` / per-peer MD5/TCP та ввімкніть домени `SXPv5` перед пірингом у багато-VRF ядрах.',
        'Обмеження платформи: Catalyst 9200 (`UADP 2.0 Mini`) має значно меншу місткість привʼязок SXP (`~1K–4K` загальних привʼязок IP-SGT), ніж Catalyst 9300 (`~8K–32K`) і Catalyst 9500/9600 (`~64K–128K+`), а окремий сервіс SXP у Cisco ISE масштабується до десятків тисяч привʼязок на один SXP PSN вузол (`Cisco ISE Scalability Guide`). Перевищення лімітів платформи відкидає нові привʼязки SXP (`%CTS-4-SXP_DB_FULL`).',
        'Попередження про операційний ризик: підключення кожного кампусного комутатора до невідфільтрованого рефлектора `mode local both` SXP без `cts sxp filtering` викидає всю корпоративну таблицю `/32` хостів на кожен філіальний комутатор доступу, переповнюючи малі апаратні таблиці Catalyst 9200/9300 і змушуючи SGACL сприймати легітимні сервери як `SGT 0 (Unknown)`.',
        'Детермінований відкат: щоб негайно ізолювати неконтрольовану петлю SXP або переповнення таблиці, вимкніть проблемного SXP-піра (`no cts sxp connection peer <ip> ...`), очистьте отруєні привʼязки SXP (`clear cts sxp filter` / перезапуск піра) або накладіть фільтр експорту/імпорту, що обмежує SXP суворо префіксами серверів/ЦОД, контролюючи `show cts role-based sgt-map all`.'
      ],
      cliTitles: [
        'Доменно-ізольований рефлектор SXPv4/v5, фільтрація експорту та посилення таймерів',
        'Перевірка стану пірів SXPv4/v5, захисту від петель Peer-Sequence та привʼязок SGT'
      ],
      expected:
        'Simulated evidence: `show cts sxp connections brief` підтверджує `Highest Version: 5` із `10.255.10.21` (`On (Both)` ISE Reflector) та `10.255.44.10` (`On (Speaker)` філія), а `show cts sxp sgt-map domain CORP_DOMAIN` підтримує чисте відстеження петель `Peer-Sequence` всередині `CORP_DOMAIN`.',
      comparisonTable: {
        title: 'Еволюція протоколу SXP: SXPv1–v3 проти SXPv4 та SXPv5',
        headers: ['Функція', 'SXPv1 / v2 / v3', 'SXPv4', 'SXPv5'],
        rows: [
          ['Напрямок зʼєднання', 'Однонапрямний на кожну TCP-сесію', 'Двонапрямний (`both`) поверх одного TCP/64999', 'Двонапрямний (`both`) + мультиплексування доменів'],
          ['Запобігання петлям', 'Відсутнє (ручна дисципліна топології)', 'Вектор шляху `Peer-Sequence` на базі Node-ID', 'Вектор шляху `Peer-Sequence` на базі Node-ID'],
          ['Підтримка Subnet-to-SGT', 'Розгортало `/24` у 254 записи `/32` (роздування!)', 'Компактний обмін префіксами підмереж (v3/v4)', 'Компактний обмін префіксами підмереж'],
          ['Перекриття Multi-VRF', 'Конфліктує в одній глобальній таблиці SXP', 'Конфліктує без обхідних VRF-конструкцій', 'Нативні **SXP Domains**, що ізолюють перекриті VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зʼєднання SXP коливається між `PendingOn` та `Off` із `%CTS-3-SXP_CONN_RESET` крізь кампусний міжмережевий екран',
          causes: [
            'Міжмережевий екран пропускає `TCP/64999` лише в одному напрямку, або `cts sxp default source-ip` не збігається з peer IP, налаштованим на віддаленому сусіді SXP.',
            'Розбіжність пароля SXP `password` або NAT транслює вихідні IP-адреси TCP/64999.'
          ],
          resolution: [
            'Виконайте `show cts sxp connections detail`, щоб перевірити `Peer_IP`, `Source_IP` та точну причину розриву.',
            'Підтвердьте двонапрямне проходження `TCP/64999` (без NAT) між обома явними Loopback IP `cts sxp default source-ip` і звірте однакові паролі.'
          ]
        },
        {
          symptom: 'Філіальний Catalyst 9200 припиняє вивчати нові серверні привʼязки SXP (`%CTS-4-SXP_DB_FULL` або зникли IP ЦОД у `sgt-map`)',
          causes: [
            'Невідфільтрований рефлектор SXP `mode local both` вивантажив понад 30,000 привʼязок `/32` робочих станцій користувачів на малий філіальний комутатор, переповнивши його ємність IP-SGT.',
            'Старіший пір `SXPv2` розгорнув великі підмережі `/20` в окремі хостові привʼязки `/32`.'
          ],
          resolution: [
            'Перевірте кількість привʼязок у `show cts sxp sgt-map` та оновіть усі піри `v2` до `v4`/`v5`.',
            'Впровадьте **SXP Filters** (`ISE SXP Filter` або фільтрацію IOS-XE), щоб філіальні комутатори отримували виключно привʼязки SGT серверів/ЦОД (`< 1,000` записів), а не всі кампусні станції.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `SXPv4` запобігає нескінченним петлям привʼязок IP-to-SGT у надлишкових двоядерних топологіях SXP, де застарілі `SXPv1/v2` могли обвалити мережу?',
          a: 'Кожне оновлення привʼязки `SXPv4` несе BGP-подібний список `Peer-Sequence` пройдених `Node-ID` SXP. Коли комутатор отримує оновлення SXP, чий `Peer-Sequence` уже містить його власний `cts sxp node-id`, він негайно відкидає це оновлення — автоматично усуваючи петлі в площині керування SXP.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку саме корпоративну проблему мультитенантності вирішує `SXPv5`, з якою `SXPv4` не здатен впоратися нативно?',
          a: '`SXPv4` складає всі вивчені привʼязки IP-to-SGT в одну спільну глобальну таблицю SXP, тому якщо `VRF_CORP` і `VRF_PARTNER` обидва використовують `10.10.10.50`, їхні SGT перезаписують один одного! `SXPv5` запроваджує **SXP Domains** (`cts sxp domain <name>`), позначаючи оновлення Domain ID, привʼязаним до VRF, щоб перекриті IP чисто співіснували в єдиній інфраструктурі SXP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підприємство на 500 комутаторів НІКОЛИ не повинно налаштовувати невідфільтрований full-mesh `SXP`, що заливає кожну кампусну `/32` IP робочої станції вниз на філіальні комутатори доступу Catalyst 9200?',
          a: 'По-перше, 500 сесій у full-mesh TCP/64999 утворюють некеровану операційну топологію (`N*(N-1)/2`); по-друге, передача 50,000+ привʼязок `/32` переповнює апаратні таблиці IP-SGT Catalyst 9200 (`~1K–4K`), спричиняючи тихе зникнення критичних привʼязок серверів! Використовуйте рефлектори Hub-and-Spoke ISE/C9500 SXP із **SXP Filters**, що експортують філіям лише префікси цільових серверів/інфраструктури.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку роль відіграє `cts sxp reconciliation period 120` (Delete-Hold-Down) під час короткого збою площини керування TCP/64999 SXP?',
          a: 'Замість того щоб очистити всі вивчені привʼязки SXP IP-SGT у ту ж мілісекунду, коли сокет TCP/64999 скидається (що перетворило б відомі сервери на `SGT 0 Unknown` і заблокувало трафік через SGACL!), IOS-XE заморожує чинні записи SXP на період `reconciliation period` (`120s`), намагаючись перепідключитися по TCP — замінюючи лише змінені привʼязки після повторної синхронізації SXP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова доменно-ізольованого рефлектора Hub-and-Spoke SXPv5 та перевірка захисту від петель',
        objectives: [
          'Налаштувати піринг `SXPv5` `cts sxp domain` між ядром Catalyst та вузлом ISE SXP.',
          'Спостерігати роботу `Peer-Sequence` захисту від петель і `Delete-Hold-Down` під час імітованого розриву лінка.'
        ],
        steps: [
          'Увімкніть `cts sxp enable`, задайте `cts sxp node-id`, визначте `cts sxp domain CORP_DOMAIN`, привʼязаний до `vrf CORP_VRF`, та підніміть піринг `mode local both` з ISE.',
          'Перевірте, що `show cts sxp connections brief` підтверджує `Highest Version: 5` і `On (Both)`.',
          'Перегляньте `show cts sxp sgt-map domain CORP_DOMAIN` для перевірки тегів `Peer-Sequence`, потім симулюйте коротке блокування `TCP/64999` ACL на loopback та підтвердьте збереження привʼязок протягом 120-секундного вікна реконсиляції.'
        ]
      }
    },
    {
      title: 'Architektura SXP v4 i v5: topologie Speaker/Listener, ochrona przed pętlami oraz skalowanie',
      designBrief:
        'Projektuj odporne hierarchie reflektorów SGT Exchange Protocol (`SXPv4`/`v5` na `TCP/64999`) — zapobiegając pętlom routingu SXP przez wektory ścieżki Node-ID, izolując pokrywające się VRF najemców poprzez SXPv5 Domains oraz chroniąc pamięć TCAM przełączników za pomocą `cts sxp filtering`.',
      overview:
        'Ilekroć pakiety TrustSec muszą pokonać łącza WAN bez obsługi CMD, starsze przełączniki L2/L3, kontrolery WLC lub zapory sieciowe, protokół **SXP (`SGT Exchange Protocol`, TCP/64999)** dystrybuuje powiązania IP-to-SGT poza pasmem w płaszczyźnie sterowania. Jednak źle zaprojektowane topologie full-mesh SXP szybko załamują się produkcyjnie: rozsyłanie setek tysięcy kampusowych wpisów `/32` do każdego oddziałowego przełącznika dostępowego przepełnia sprzętowe tablice IP-SGT w Catalyst 9200/9300, nieuporządkowane pętle SXP bez końca mielą aktualizacje, a wielodostępne sieci VRF kolidują na identycznych adresach RFC 1918, dopóki **SXPv5 SXP Domains** czysto nie odseparują tablic. Zaprojektowanie architektury Hub-and-Spoke z **reflektorami ISE SXP**, ochroną przed pętlami i kompresją podsieci `SXPv4`, domenami `SXPv5` oraz **filtrowaniem eksportu/importu SXP** zamienia SXP z kruchego obejścia punkt-punkt w skalowalną sieć korporacyjną.',
      keyConcepts: [
        {
          term: 'SXPv1–v3 vs SXPv4 (ochrona przed pętlami, Keepalives, mapowanie podsieci)',
          detail:
            'Starsze wersje `SXPv1/v2` nie miały wykrywania pętli ani agregacji podsieci (`SXP` musiał rozwijać `/24` w 254 wpisy `/32`!). `SXPv4` przenosi podobny do BGP **wektor ścieżki `Peer-Sequence` z `Node-ID`** (odrzucając wpisy zawierające lokalny `cts sxp node-id`!), obsługuje dwukierunkowe połączenia Speaker/Listener w jednym gnieździe TCP/64999, liczniki hold keepalive i zwarte wpisy prefiksów podsieci.'
        },
        {
          term: 'Domeny SXPv5 SXP (tablice IP-SGT izolowane per VRF)',
          detail:
            'W środowiskach multi-VRF / po fuzjach M&A, gdzie zarówno `VRF_CORP`, jak i `VRF_PARTNER` używają `10.10.10.50`, globalny SXP miesza obu najemców i psuje reguły SGACL! `SXPv5` wprowadza **SXP Domains** (`cts sxp domain <name>`), oznaczając powiązania identyfikatorem Domain ID, dzięki czemu każdy VRF utrzymuje osobną izolowaną tablicę IP-to-SGT w ramach jednej infrastruktury SXP.'
        },
        {
          term: 'Architektura reflektorów SXP Hub-and-Spoke (Cisco ISE jako centralny SXP Hub)',
          detail:
            'Unikaj siatek SXP N-kwadrat pomiędzy 500 przełącznikami! Skonfiguruj przełączniki dostępowe/dystrybucyjne jako SXP Speakers (`mode local speaker`) skierowane do nadmiarowych **węzłów ISE SXP** (reflektory `Speaker+Listener`) lub dedykowanych reflektorów dystrybucyjnych Catalyst 9500 — minimalizując liczbę sesji TCP/64999 i centralizując filtrowanie polityk.'
        },
        {
          term: 'Filtrowanie SXP (`cts sxp filtering` / filtry prefiksów eksportu i importu)',
          detail:
            'Nigdy nie zalewaj 24-portowego przełącznika oddziałowego Catalyst 9200 bazą 80,000 kampusowych wpisów `/32`! Stosuj SXP Filtering (listy prefiksów per peer lub per SGT/podsieć w ISE SXP albo IOS-XE), aby oddziały importowały wyłącznie **docelowe podsieci serwerowe/DC** potrzebne dla lokalnych reguł wyjściowych SGACL, utrzymując oddziałowe tablice IP-SGT małe (`< 500` wpisów).'
        },
        {
          term: 'Rekoncyliacja połączenia i stabilność licznika `Delete-Hold-Down`',
          detail:
            'Gdy gniazdo `TCP/64999` SXP ulega chwilowemu zerwaniu, IOS-XE uruchamia licznik `reconciliation-period` / `delete-hold-down` (`domyślnie 120s`) zamiast natychmiastowego czyszczenia 10,000 powiązań — zapobiegając czarnym dziurom w politykach SGACL podczas krótkich zakłóceń płaszczyzny sterowania lub WAN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w `SXPv4/v5` każde połączenie między sąsiadami negocjuje wersję (`v5` płynnie wraca do `v4`) i ustala kierunki Speaker/Listener (`both` dwukierunkowo, `speaker` lub `listener`). Pamiętaj: SXP wysyła powiązania WYŁĄCZNIE od **Speaker** do **Listener**. Na reflektorze SXP (takim jak usługa ISE SXP lub rdzeń C9500) konfiguracja `mode local both` odbiera powiązania z Campus A, dopisuje własny `Node-ID` do `Peer-Sequence` i rozsyła przefiltrowane powiązania do Campus B lub NGFW — odrzucając każdą odbitą aktualizację, której `Peer-Sequence` zawiera już jego własny `Node-ID`!',
        'Warunki wstępne: przypisz globalnie unikalne wartości `cts sxp node-id` (domyślnie równe `default source-ip` SXP na `Loopback0`), upewnij się, że ruch `TCP/64999` przechodzi czysto między adresami loopback `default source-ip` przez zapory sieciowe, zweryfikuj identyczne hasła `password default` / sekrety per-peer oraz włącz domeny `SXPv5` przed zestawieniem sesji w wielo-VRF rdzeniach.',
        'Ograniczenia platformy: Catalyst 9200 (`UADP 2.0 Mini`) obsługuje znacznie mniejsze pojemności powiązań SXP (`~1K–4K` łącznych wpisów IP-SGT) niż Catalyst 9300 (`~8K–32K`) i Catalyst 9500/9600 (`~64K–128K+`), natomiast samodzielna usługa ISE SXP skaluje się do dziesiątek tysięcy powiązań na węzeł SXP PSN (`Cisco ISE Scalability Guide`). Przekroczenie limitów platformy odrzuca nowe powiązania SXP (`%CTS-4-SXP_DB_FULL`).',
        'Ostrzeżenie o ryzyku operacyjnym: podłączenie każdego przełącznika kampusowego do niefiltrowanego reflektora SXP `mode local both` bez `cts sxp filtering` zalewa cały zbiór korporacyjnych wpisów `/32` na każdy mały przełącznik dostępowy oddziału, wyczerpując sprzętowe tablice Catalyst 9200/9300 i sprawiając, że reguły SGACL traktują prawidłowe serwery jako `SGT 0 (Unknown)`.',
        'Deterministyczny rollback: aby natychmiast odizolować zapętloną sesję SXP lub przepełnienie tablicy, wyłącz konkretnego sąsiada SXP (`no cts sxp connection peer <ip> ...`), wyczyść zatrute wpisy SXP (`clear cts sxp filter` / restart sąsiada) lub nałóż filtr eksportu/importu ograniczający SXP wyłącznie do prefiksów serwerowych/DC, weryfikując `show cts role-based sgt-map all`.'
      ],
      cliTitles: [
        'Reflektor SXPv4/v5 obsługujący domeny, filtrowanie eksportu i utwardzanie liczników',
        'Weryfikacja stanu sąsiadów SXPv4/v5, ochrony przed pętlami Peer-Sequence i powiązań SGT'
      ],
      expected:
        'Simulated evidence: `show cts sxp connections brief` potwierdza `Highest Version: 5` dla `10.255.10.21` (`On (Both)` reflektor ISE) oraz `10.255.44.10` (`On (Speaker)` oddział), a `show cts sxp sgt-map domain CORP_DOMAIN` zachowuje spójne śledzenie pętli `Peer-Sequence` w domenie `CORP_DOMAIN`.',
      comparisonTable: {
        title: 'Ewolucja protokołu SXP: SXPv1–v3 vs SXPv4 vs SXPv5',
        headers: ['Funkcja', 'SXPv1 / v2 / v3', 'SXPv4', 'SXPv5'],
        rows: [
          ['Kierunek połączenia', 'Jednokierunkowe na sesję TCP', 'Dwukierunkowe (`both`) w jednej sesji TCP/64999', 'Dwukierunkowe (`both`) + multipleksowanie domen'],
          ['Ochrona przed pętlami', 'Brak (ręczna dyscyplina topologii)', 'Wektor ścieżki `Peer-Sequence` oparty na Node-ID', 'Wektor ścieżki `Peer-Sequence` oparty na Node-ID'],
          ['Obsługa Subnet-to-SGT', 'Rozwijało `/24` na 254 wpisy `/32` (nadmiarowe!)', 'Zwarta wymiana prefiksów podsieci (v3/v4)', 'Zwarta wymiana prefiksów podsieci'],
          ['Nakładanie Multi-VRF', 'Kolizje w jednej globalnej tablicy SXP', 'Kolizje bez obejść na oddzielnych VRF', 'Natywne **SXP Domains** izolujące pokrywające się VRF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenie SXP przełącza się cyklicznie między `PendingOn` i `Off` z komunikatem `%CTS-3-SXP_CONN_RESET` przez zaporę kampusową',
          causes: [
            'Zapora sieciowa przepuszcza `TCP/64999` tylko w jedną stronę albo `cts sxp default source-ip` nie zgadza się z adresem peer IP skonfigurowanym na zdalnym sąsiedzie SXP.',
            'Niezgodność hasła SXP `password` lub translator NAT zmieniający adresy źródłowe TCP/64999.'
          ],
          resolution: [
            'Uruchom `show cts sxp connections detail`, aby sprawdzić `Peer_IP`, `Source_IP` oraz dokładny powód rozłączenia.',
            'Potwierdź dwukierunkowy ruch `TCP/64999` (bez NAT) pomiędzy jawnymi adresami Loopback `cts sxp default source-ip` i zweryfikuj identyczne hasła.'
          ]
        },
        {
          symptom: 'Oddziałowy Catalyst 9200 przestaje uczyć się nowych powiązań serwerowych SXP (`%CTS-4-SXP_DB_FULL` lub brakujące IP Data Center w `sgt-map`)',
          causes: [
            'Niefiltrowany reflektor SXP `mode local both` zalał mały przełącznik oddziałowy ponad 30,000 wpisami `/32` stacji roboczych użytkowników, przepełniając jego pojemność IP-SGT.',
            'Starszy sąsiad `SXPv2` rozwinął duże podsieci `/20` na pojedyncze wpisy hostów `/32`.'
          ],
          resolution: [
            'Sprawdź liczbę powiązań w `show cts sxp sgt-map` i zaktualizuj wszelkich sąsiadów `v2` do wersji `v4`/`v5`.',
            'Wdróż **SXP Filters** (`ISE SXP Filter` lub filtrowanie IOS-XE), aby przełączniki oddziałowe otrzymywały wyłącznie powiązania SGT serwerów/DC (`< 1,000` wpisów), a nie wszystkie stacje robocze kampusu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `SXPv4` zapobiega nieskończonym pętlom powiązań IP-to-SGT w nadmiarowych dwurdzeniowych topologiach SXP, gdzie starsze `SXPv1/v2` mogły doprowadzić do awarii?',
          a: 'Każda aktualizacja powiązania `SXPv4` przenosi podobną do BGP listę `Peer-Sequence` odwiedzonych identyfikatorów `Node-ID` SXP. Gdy przełącznik odbierze aktualizację SXP, której `Peer-Sequence` zawiera już jego własny `cts sxp node-id`, natychmiast ją odrzuca — automatycznie eliminując pętle płaszczyzny sterowania SXP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki dokładnie błąd środowisk wielodostępnych (multi-tenancy) rozwiązuje `SXPv5`, z którym `SXPv4` nie radzi sobie natywnie?',
          a: '`SXPv4` umieszcza wszystkie poznane powiązania IP-to-SGT w jednej wspólnej globalnej tablicy SXP, więc jeśli zarówno `VRF_CORP`, jak i `VRF_PARTNER` przydzielają `10.10.10.50`, ich znaczniki SGT wzajemnie się nadpisują! `SXPv5` wprowadza **SXP Domains** (`cts sxp domain <name>`), oznaczając aktualizacje identyfikatorem Domain ID przypisanym per VRF, aby nakładające się adresy IP współistniały czysto w jednej infrastrukturze SXP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przedsiębiorstwo z 500 przełącznikami NIGDY nie powinno konfigurować niefiltrowanego full-mesh `SXP` rozsyłającego każdy adres `/32` stacji roboczej w kampusie do oddziałowych przełączników dostępowych Catalyst 9200?',
          a: 'Po pierwsze, 500 sesji TCP/64999 w full-mesh tworzy niezarządzalną topologię operacyjną (`N*(N-1)/2`); po drugie, zalewanie ponad 50,000 wpisów `/32` przepełnia sprzętowe tablice IP-SGT przełączników Catalyst 9200 (`~1K–4K`), powodując ciche gubienie kluczowych mapowań serwerów! Używaj reflektorów Hub-and-Spoke ISE/C9500 SXP z **SXP Filters** eksportującymi do oddziałów jedynie prefiksy docelowych serwerów/infrastruktury.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką rolę odgrywa `cts sxp reconciliation period 120` (Delete-Hold-Down) podczas krótkotrwałego wahnięcia sesji TCP/64999 w płaszczyźnie sterowania SXP?',
          a: 'Zamiast wykasować wszystkie poznane powiązania SXP IP-SGT w milisekundzie resetu gniazda TCP/64999 (co zamieniłoby znane serwery w `SGT 0 Unknown` i zablokowało ruch regułami SGACL!), IOS-XE zamraża istniejące wpisy SXP na czas `reconciliation period` (`120s`), próbując ponownie zestawić TCP — wymieniając tylko zmienione wpisy po resynchronizacji SXP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbudowanie reflektora Hub-and-Spoke SXPv5 izolowanego domenami i weryfikacja ochrony przed pętlami',
        objectives: [
          'Skonfigurować sesję `SXPv5` `cts sxp domain` pomiędzy rdzeniem Catalyst a węzłem ISE SXP.',
          'Zaobserwować działanie ochrony przed pętlami `Peer-Sequence` oraz `Delete-Hold-Down` podczas symulowanego zerwania sesji.'
        ],
        steps: [
          'Włącz `cts sxp enable`, ustaw `cts sxp node-id`, zdefiniuj `cts sxp domain CORP_DOMAIN` powiązaną z `vrf CORP_VRF` i skonfiguruj sąsiedztwo `mode local both` z ISE.',
          'Zweryfikuj, że `show cts sxp connections brief` potwierdza `Highest Version: 5` i stan `On (Both)`.',
          'Sprawdź `show cts sxp sgt-map domain CORP_DOMAIN` pod kątem znaczników `Peer-Sequence`, następnie przetestuj krótkie zablokowanie `TCP/64999` listą ACL na loopback i potwierdź utrzymanie wpisów w 120-sekundowym oknie rekoncyliacji.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. trustsec-sgacl-policy-matrix-tcam
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-sgacl-policy-matrix-tcam',
    {
      title: 'Проєктування матриці політик TrustSec SGACL, семантика комірок та налаштування TCAM Catalyst 9000',
      designBrief:
        'Проєктуйте масштабовані 2D-матриці ISE TrustSec (`Source SGT x Destination SGT`) — розуміючи завантаження SGACL за запитом призначення (destination-driven), примусовий контроль L2 всередині VLAN (`vlan-list`) проти L3 SVI та запобігання вичерпанню Security ACL TCAM на ASIC Catalyst 9200/9300/9500.',
      overview:
        'Хоча TrustSec Policy Matrix у Cisco ISE виглядає як акуратна 2D-таблиця (рядки `Source SGT` на стовпці `Destination SGT`), під капотом комутатори Catalyst застосовують її через апаратні **Security Group ACLs (`SGACLs`)**, запрограмовані безпосередньо в секції Security ACL TCAM мікросхем UADP / Silicon One. Оскільки комутатори завантажують SGACL лише для тих **Destination SGT, які реально присутні локально** на цьому комутаторі (або на виході), розуміння того, як ISE компілює комірки матриці (`Permit IP`, `Deny IP`, кастомні L3/L4 `SGACL`, `Default Catch-All` та аварійні мультиматриці `DefCon`), чому `cts role-based enforcement vlan-list` є обовʼязковим для блокування L2 east-west трафіку всередині одного VLAN та як спільні сегменти TCAM UADP вичерпуються при великих матрицях, відрізняє стійкі інсталяції Zero-Trust від аварійних.',
      keyConcepts: [
        {
          term: 'Завантаження політик SGACL за призначенням (Destination-Driven Pull-On-Demand)',
          detail:
            'Комутатор доступу Catalyst 9300 НЕ завантажує всі комірки матриці ISE 50x50! Коли кінцевий пристрій із призначеним `Destination SGT 30` підключається локально (або через локальний SVI/SXP), комутатор запитує в ISE через RADIUS *лише* стовпець політик SGACL, спрямований на `Dst SGT 30` (`show cts role-based permissions to 30`).'
        },
        {
          term: 'Маршрутизоване L3-застосування проти L2 всередині VLAN (`vlan-list`)',
          detail:
            'Глобальна команда `cts role-based enforcement` вмикає SGACL виключно на маршрутизованих інтерфейсах L3/SVI! Трафік між двома хостами в *тому самому* VLAN (`10.10.10.20 -> 10.10.10.25`) оминає L3 SVI й НЕ потрапить під SGACL, якщо явно не налаштована команда `cts role-based enforcement vlan-list <vlans>`!'
        },
        {
          term: 'Спільний Security ACL TCAM (`dACLs` + `VACLs` + `RACLs` + `SGACLs`)',
          detail:
            'На ASIC UADP комутаторів Catalyst 9200/9300 записи `SGACL` конкурують за ту *саму* область Security ACL TCAM, що й `dACL`, інтерфейсні `RACL` та `VACL`! Ба більше, оператори L4 `range`/`neq` та надлишкові комірки матриці експоненційно примножують споживання VMR (`Value-Mask-Result`) у TCAM.'
        },
        {
          term: 'Пріоритет матриці, правило `Default` (`ANY -> ANY`) та аварійні матриці `DefCon`',
          detail:
            'Якщо конкретна комірка `(Src SGT, Dst SGT)` не налаштована, IOS-XE оцінює правило `Default` матриці (`Permit IP` під час поетапного впровадження brownfield, `Deny IP` у суворому zero-trust). **Multi-Matrix (`DefCon`)** в ISE 3.x дозволяє SecOps активувати заздалегідь підготовлену матрицю локалізації глобально одним кліком під час активних атак програм-вимагачів!'
        },
        {
          term: 'Режим `cts role-based monitor` та апаратні лічильники влучань',
          detail:
            'Увімкнення `cts role-based monitor` (або Monitor Mode для окремої комірки матриці в ISE) перевіряє правила SGACL в апаратурі та збільшує лічильники `show cts role-based counters` (колонка `Monitor`) + syslog-аудит *без відкидання пакетів* — обовʼязковий етап перед перемиканням `Deny IP` у бій.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте вихідний пакет на Catalyst 9300/9500: вхід призначає `Src SGT` (через 802.1X/MAB/CMD/`sgt-map`), переносить його через комутатор/фабрику до вихідного комутатора/порту, де вихідний пошук визначає `Dst SGT` із локальної таблиці `sgt-map` і виконує апаратний пошук у TCAM за ключем `(Src SGT, Dst SGT, заголовок L3/L4)`. Зверніть увагу, чому SGT суттєво економлять TCAM порівняно з IP ACL: додавання 5,000 нових ноутбуків співробітників (`Src SGT 16`) додає **НУЛЬ** нових рядків SGACL у TCAM (`16 -> 30` залишається одним правилом політики!), тоді як IP ACL/dACL ростуть лінійно з кожною IP-підмережею чи користувачем.',
        'Передумови: переконайтеся, що `cts role-based permissions` чисто завантажуються з ISE (активний `PAC`), визначте, які VLAN потребують L2 мікросегментації всередині VLAN (`cts role-based enforcement vlan-list`), і зніміть базові показники `show platform hardware fed switch active fwd-asic resource tcam utilization` до додавання щільних багаторядкових L4 SGACL.',
        'Обмеження платформи: **Catalyst 9200** (`UADP 2.0 Mini`) зазвичай обмежує Security ACL TCAM приблизно на рівні `~1.5K–3K` записів VMR (`~1K` сумарно для IPv4 ingress/egress залежно від `sdm prefer`); **Catalyst 9300** (`UADP 2.0`) надає `~5K–18K` записів Security ACL TCAM (залежно від `sdm prefer` `access`/`nat`/`custom`); **Catalyst 9500X / 9600X** (`Silicon One Q200`) переносить величезні масштаби пошуку в банки HBM/великі TCAM (`64K–128K+`). Ніколи не розгортайте матрицю 40x40 із 20-рядковими L4 SGACL на комутаторах Catalyst 9200!',
        'Попередження про операційний ризик: зміна правила `Default` у матриці TrustSec ISE з `Permit IP` на `Deny IP` до перевірки кожної інфраструктурної пари `(Src, Dst)` (`SGT 2`, DNS, DHCP, NTP, ISE, AD, Backup) спричиняє миттєві загальнокорпоративні блекаути на кожному комутаторі примусового контролю.',
        'Детермінований відкат: видаліть `cts role-based enforcement vlan-list <vlan>` або вимкніть глобальний `cts role-based enforcement` (або перемкніть комірку ISE назад у `Permit IP` + `cts refresh policy`), щоб негайно відновити незфільтроване просування пакетів зі збереженням тегування SGT.'
      ],
      cliTitles: [
        'Поетапне впровадження SGACL (Monitor -> Enforce + L2 VLAN List + перевірка TCAM)',
        'Перевірка завантажених SGACL, апаратних лічильників та вільного місця в секціях TCAM'
      ],
      expected:
        'Simulated evidence: `show cts role-based permissions` підтверджує завантаження `SGACL_ALLOW_HTTPS_ONLY-01` (`permit tcp dst eq 443`, `deny ip log`) для `16 -> 30`, `show cts role-based counters` верифікує апаратні `HW-Denied: 14` / `HW-Permitted: 8942`, а `tcam utilization` доводить достатній запас вихідного Security ACL (`688 / 5120`).',
      comparisonTable: {
        title: 'Масштабування SGACL проти dACL та споживання TCAM на Catalyst 9000',
        headers: ['Метрика', 'Традиційний ISE `dACL` (вхідний)', 'TrustSec `SGACL` (вихідний)', 'Catalyst 9200 проти 9300 проти 9500X'],
        rows: [
          ['Вимір росту TCAM', 'На кожну сесію хоста * кількість ACE', 'На кожну унікальну локальну пару `(Src, Dst SGT)` * ACE', 'C9200 (~1.5K–3K) швидко заповнюється; C9300 (~5K–18K); C9500X (Q200 HBM/величезний)'],
          ['Ізоляція всередині VLAN', 'Блокує east-west L2 лише через L3 або VACL/PVLAN', 'Блокує L2 east-west апаратно через `vlan-list`', 'UADP забезпечує `vlan-list` на швидкості лінії'],
          ['Гнучкість змін', 'Вимагає CoA для тисяч сесій', 'Єдине редагування матриці ISE -> `GenID` + `cts refresh policy`', 'Нуль розривів сесій під час змін матриці']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два ноутбуки у VLAN 40 (`SGT 40` IoT -> `SGT 40` IoT, або `SGT 16` -> `SGT 40`) вільно пінгують один одного попри комірку `Deny IP` SGACL у ISE',
          causes: [
            'На комутаторі не налаштовано `cts role-based enforcement vlan-list 40`, тому комутовані на L2 кадри всередині VLAN оминають перевірку SGACL.',
            'Або цільовий пристрій усе ще класифікується як `SGT 0` (`Unknown`), тоді як правило матриці `Default` встановлене в `Permit IP`.'
          ],
          resolution: [
            'Виконайте `show cts role-based permissions` та `show running-config | include role-based enforcement`, щоб переконатися в активності `vlan-list 40`.',
            'Перевірте, чи обидва пристрої резолвляться в очікувані SGT у `show cts role-based sgt-map all` замість `0` (`Unknown`).'
          ]
        },
        {
          symptom: 'Catalyst 9300 реєструє `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` або `%FED_PM-3-TCAM_FULL` після розширення матриці SGACL в ISE',
          causes: [
            'Вихідний Security ACL TCAM (`5120` максимум за стандартного SDM) переповнився внаслідок поєднання сотень `dACL` + багатослівних L4 `range` SGACL на багатьох комірках `(Src, Dst)`.',
            'Кожне правило `port range` або `neq` усередині SGACL розгортається в кілька апаратних масок VMR у TCAM.'
          ],
          resolution: [
            'Негайно перевірте `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
            'Консолідуйте ролі SGT (тримайте `15–30` чітких корпоративних SGT замість `200`!), вилучіть оператори `range` із SGACL і винесіть широкі політики user-to-internet із SGACL на периметрові NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор доступу Catalyst 9300 завантажує лише крихітну частку матриці ISE TrustSec SGACL розміром 40x40 замість усіх 1,600 комірок?',
          a: 'Завантаження TrustSec SGACL є **керованим призначенням (destination-driven) і виконується за запитом (pull-on-demand)**. Комутатор доступу запитує в ISE лише ті політики, де **Destination SGT** відповідає пристроям/підмережам, підключеним локально до (або доступним за) цього конкретного комутатора — прибираючи непотрібні міжсерверні правила з шаф доступу та зберігаючи TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `cts role-based enforcement` чисто блокує трафік між двома різними VLAN (`VLAN 10 -> VLAN 30`), але абсолютно не блокує несанкціоновані потоки між двома пристроями в ОДНОМУ VLAN (`VLAN 40`)?',
          a: 'Глобальне `cts role-based enforcement` вмикає перевірку SGACL виключно на **маршрутизованих шляхах Layer 3** (SVI/маршрутизовані порти). Комутовані на Layer 2 кадри в межах одного VLAN ніколи не проходять через L3 SVI, тому IOS-XE пропускає оцінку SGACL, якщо ви явно не налаштуєте `cts role-based enforcement vlan-list <vlan-ids>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ліміти Security ACL TCAM різко відрізняються між Catalyst 9200, Catalyst 9300 та Catalyst 9500X (`Q200`) при розгортанні великих матриць SGACL?',
          a: 'Catalyst 9200 (`UADP 2.0 Mini`) виділяє набагато менше апаратного Security ACL TCAM (`~1.5K–3K` записів VMR, спільних для dACL, RACL, VACL і SGACL), тоді як Catalyst 9300 (`UADP 2.0/2.0sec`) масштабується до `~5K–18K` залежно від `sdm prefer`, а Catalyst 9500X (`Silicon One Q200`) використовує високоємнісні вбудовані/HBM таблиці політик (`64K+`). Великі мультитенантні матриці НІКОЛИ не можна без фільтрації спускати на шафи C9200.',
          difficulty: 'Principal'
        },
        {
          q: 'Як функція **Multi-Matrix (`DefCon`)** в ISE прискорює реагування на інциденти під час активного спалаху програми-вимагача в кампусі?',
          a: 'Замість ручного редагування десятків комірок SGACL у стресі під час інциденту архітектори заздалегідь створюють аварійну матрицю `DefCon` в ISE (наприклад, блокуючи SMB `445`, RDP `3389` і WinRM між робочими станціями та серверами при збереженні базового керування). Активація матриці `DefCon` збільшує генерацію політики й за лічені секунди розгортає апаратну ізоляцію по комутаторах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Застосування SGACL усередині VLAN + на L3 та вимірювання заповнення TCAM Catalyst 9300',
        objectives: [
          'Спостерігати, як внутрішньо-VLAN трафік оминає глобальний `cts role-based enforcement` до додавання `vlan-list`.',
          'Зафіксувати `show cts role-based counters` та `tcam utilization` до і після застосування SGACL.'
        ],
        steps: [
          'Призначте `SGT 16` і `SGT 30` двом тестовим портам у VLAN 40 із глобально ввімкненим `cts role-based enforcement` (БЕЗ `vlan-list 40`) і правилом ISE `16 -> 30` `SGACL_ALLOW_HTTPS_ONLY`.',
          'Переконайтеся, що ICMP усе ще проходить всередині VLAN 40; потім додайте `cts role-based enforcement vlan-list 40` і підтвердьте зростання `HW-Denied` на ICMP при проходженні TCP/443 (`HW-Permitted`).',
          'Зафіксуйте `show platform hardware fed switch active fwd-asic resource tcam utilization` до та після `cts refresh policy`.'
        ]
      }
    },
    {
      title: 'Projektowanie macierzy polityk TrustSec SGACL, semantyka komórek i strojenie TCAM Catalyst 9000',
      designBrief:
        'Projektuj skalowalne macierze 2D ISE TrustSec (`Source SGT x Destination SGT`) — rozumiejąc pobieranie SGACL sterowane celem (destination-driven), egzekwowanie L2 wewnątrz VLAN (`vlan-list`) vs L3 SVI oraz ochronę przed wyczerpaniem Security ACL TCAM na układach ASIC Catalyst 9200/9300/9500.',
      overview:
        'Choć TrustSec Policy Matrix w Cisco ISE wygląda jak przejrzysty arkusz 2D (wiersze `Source SGT` razy kolumny `Destination SGT`), pod spodem przełączniki Catalyst egzekwują ją za pomocą sprzętowych list **Security Group ACLs (`SGACLs`)** programowanych bezpośrednio w sekcjach Security ACL TCAM układów UADP / Silicon One. Ponieważ przełączniki pobierają reguły SGACL wyłącznie dla tych **Destination SGT, które faktycznie występują lokalnie** na danym przełączniku (lub przy wyjściu), zrozumienie, jak ISE kompiluje komórki macierzy (`Permit IP`, `Deny IP`, własne reguły L3/L4 `SGACL`, `Default Catch-All` i awaryjne multimacierze `DefCon`), dlaczego `cts role-based enforcement vlan-list` jest obowiązkowe dla blokowania ruchu east-west L2 w obrębie jednego VLAN oraz jak współdzielone zasoby TCAM w UADP wyczerpują się przy dużych macierzach, oddziela odporne wdrożenia Zero-Trust od awaryjnych.',
      keyConcepts: [
        {
          term: 'Pobieranie polityk SGACL sterowane celem (Destination-Driven Pull-On-Demand)',
          detail:
            'Przełącznik dostępowy Catalyst 9300 NIE pobiera każdej komórki z macierzy ISE 50x50! Gdy punkt końcowy z przypisanym `Destination SGT 30` podłączy się lokalnie (lub przez lokalne SVI/SXP), przełącznik odpytuje ISE przez RADIUS *tylko* o kolumnę polityk SGACL kierowaną do `Dst SGT 30` (`show cts role-based permissions to 30`).'
        },
        {
          term: 'Egzekwowanie na warstwie trasowanej L3 vs wewnątrz VLAN L2 (`vlan-list`)',
          detail:
            'Globalne polecenie `cts role-based enforcement` aktywuje SGACL wyłącznie na interfejsach trasowanych L3/SVI! Ruch między dwoma hostami w *tym samym* VLAN (`10.10.10.20 -> 10.10.10.25`) omija bramy L3 SVI i NIE trafi na reguły SGACL, dopóki jawnie nie skonfigurujesz `cts role-based enforcement vlan-list <vlans>`!'
        },
        {
          term: 'Współdzielony Security ACL TCAM (`dACLs` + `VACLs` + `RACLs` + `SGACLs`)',
          detail:
            'Na układach UADP przełączników Catalyst 9200/9300 wpisy `SGACL` rywalizują w *dokładnie tym samym* obszarze Security ACL TCAM co listy `dACL`, interfejsowe `RACL` oraz `VACL`! Ponadto operatory L4 `range`/`neq` i nadmiarowe komórki macierzy wykładniczo mnożą zużycie rekordów VMR (`Value-Mask-Result`) w TCAM.'
        },
        {
          term: 'Pierwszeństwo macierzy, reguła `Default` (`ANY -> ANY`) oraz awaryjne macierze `DefCon`',
          detail:
            'Jeśli konkretna komórka `(Src SGT, Dst SGT)` nie jest skonfigurowana, IOS-XE stosuje regułę `Default` macierzy (`Permit IP` w trakcie etapowego wdrażania brownfield, `Deny IP` w ścisłym zero-trust). Funkcja **Multi-Matrix (`DefCon`)** w ISE 3.x pozwala zespołowi SecOps globalnie aktywować jednym kliknięciem wstępnie przygotowaną macierz izolacji podczas aktywnego ataku ransomware!'
        },
        {
          term: 'Tryb `cts role-based monitor` i sprzętowe liczniki trafień',
          detail:
            'Włączenie `cts role-based monitor` (lub trybu Monitor Mode per komórka macierzy w ISE) ewaluuje reguły SGACL sprzętowo i zwiększa liczniki `show cts role-based counters` (kolumna `Monitor`) + zapisy syslog *bez odrzucania pakietów* — co jest niezbędne przed przełączeniem `Deny IP` na produkcję.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź pakiet wyjściowy na Catalyst 9300/9500: wejście przypisuje `Src SGT` (przez 802.1X/MAB/CMD/`sgt-map`), przenosi go przez przełącznik/fabric do przełącznika/portu wyjściowego, gdzie odczyt wyjściowy wyznacza `Dst SGT` z lokalnej tablicy `sgt-map` i wykonuje sprzętowe przeszukanie TCAM według klucza `(Src SGT, Dst SGT, nagłówek L3/L4)`. Zauważ, dlaczego SGT oszczędzają ogromne ilości TCAM względem IP ACL: dodanie 5,000 nowych laptopów pracowników (`Src SGT 16`) dodaje **ZERO** nowych linii SGACL w TCAM (`16 -> 30` pozostaje jedną regułą polityki!), podczas gdy listy IP ACL/dACL rosną liniowo z każdą podsiecią IP lub użytkownikiem.',
        'Warunki wstępne: potwierdź czyste pobieranie `cts role-based permissions` z ISE (aktywny `PAC`), ustal, które sieci VLAN wymagają mikrosegmentacji L2 wewnątrz VLAN (`cts role-based enforcement vlan-list`), oraz zbierz bazowy odczyt `show platform hardware fed switch active fwd-asic resource tcam utilization` przed wprowadzeniem gęstych wieloliniowych reguł L4 SGACL.',
        'Ograniczenia platformy: **Catalyst 9200** (`UADP 2.0 Mini`) zazwyczaj ogranicza Security ACL TCAM do około `~1.5K–3K` wpisów VMR (`~1K` łącznie IPv4 ingress/egress zależnie od `sdm prefer`); **Catalyst 9300** (`UADP 2.0`) oferuje `~5K–18K` wpisów Security ACL TCAM (strojenie `sdm prefer` `access`/`nat`/`custom`); **Catalyst 9500X / 9600X** (`Silicon One Q200`) przenosi ogromną skalę przeszukiwania do pamięci HBM/dużych banków TCAM (`64K–128K+`). Nigdy nie wdrażaj macierzy 40x40 z 20-liniowymi regułami L4 SGACL na przełącznikach Catalyst 9200!',
        'Ostrzeżenie o ryzyku operacyjnym: zmiana reguły `Default` macierzy ISE TrustSec z `Permit IP` na `Deny IP` przed zweryfikowaniem każdej pary infrastrukturalnej `(Src, Dst)` (`SGT 2`, DNS, DHCP, NTP, ISE, AD, Backup) powoduje natychmiastowe ogólnofirmowe awarie sieci na każdym egzekwującym przełączniku.',
        'Deterministyczny rollback: usuń `cts role-based enforcement vlan-list <vlan>` lub wyłącz globalnie `cts role-based enforcement` (albo zmień komórkę w ISE z powrotem na `Permit IP` + `cts refresh policy`), aby natychmiast przywrócić niefiltrowane przekazywanie ruchu przy zachowaniu samego znakowania SGT.'
      ],
      cliTitles: [
        'Etapowe egzekwowanie SGACL (Monitor -> Enforce + lista L2 VLAN + kontrola TCAM)',
        'Weryfikacja pobranych reguł SGACL, liczników sprzętowych oraz wolnej przestrzeni TCAM'
      ],
      expected:
        'Simulated evidence: `show cts role-based permissions` potwierdza pobranie `SGACL_ALLOW_HTTPS_ONLY-01` (`permit tcp dst eq 443`, `deny ip log`) dla `16 -> 30`, `show cts role-based counters` weryfikuje sprzętowe `HW-Denied: 14` / `HW-Permitted: 8942`, a `tcam utilization` dowodzi zdrowego zapasu wyjściowego Security ACL (`688 / 5120`).',
      comparisonTable: {
        title: 'Skalowanie SGACL vs dACL i zużycie TCAM na Catalyst 9000',
        headers: ['Metryka', 'Tradycyjny ISE `dACL` (wejście)', 'TrustSec `SGACL` (wyjście)', 'Catalyst 9200 vs 9300 vs 9500X'],
        rows: [
          ['Wymiar wzrostu TCAM', 'Per sesja punktu końcowego * liczba ACE', 'Per unikalna lokalna para `(Src, Dst SGT)` * liczba ACE', 'C9200 (~1.5K–3K) szybko się zapełnia; C9300 (~5K–18K); C9500X (Q200 HBM/olbrzymi)'],
          ['Izolacja wewnątrz VLAN', 'Blokuje east-west L2 tylko z L3 lub VACL/PVLAN', 'Blokuje L2 east-west sprzętowo przez `vlan-list`', 'UADP egzekwuje `vlan-list` z pełną prędkością łącza'],
          ['Szybkość zmian', 'Wymaga CoA dla tysięcy sesji', 'Pojedyncza edycja macierzy ISE -> `GenID` + `cts refresh policy`', 'Zero zrywania sesji podczas zmian w macierzy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa laptopy w VLAN 40 (`SGT 40` IoT -> `SGT 40` IoT albo `SGT 16` -> `SGT 40`) nadal pingują się swobodnie mimo komórki `Deny IP` SGACL w ISE',
          causes: [
            'Na przełączniku nigdy nie skonfigurowano `cts role-based enforcement vlan-list 40`, więc ramki przełączane w warstwie L2 wewnątrz VLAN omijają kontrolę SGACL.',
            'Lub urządzenie docelowe wciąż jest klasyfikowane jako `SGT 0` (`Unknown`), podczas gdy domyślna reguła macierzy `Default` to `Permit IP`.'
          ],
          resolution: [
            'Uruchom `show cts role-based permissions` oraz `show running-config | include role-based enforcement`, aby potwierdzić aktywność `vlan-list 40`.',
            'Zweryfikuj, czy oba punkty końcowe mapują się na oczekiwane SGT w `show cts role-based sgt-map all` zamiast `0` (`Unknown`).'
          ]
        },
        {
          symptom: 'Catalyst 9300 loguje błędy `%FMFP-3-OBJ_DWNLD_TO_DP_FAILED` lub `%FED_PM-3-TCAM_FULL` po rozbudowie macierzy SGACL w ISE',
          causes: [
            'Wyjściowy obszar Security ACL TCAM (maks. `5120` przy standardowym SDM) zapełnił się przez połączenie setek list `dACL` + rozbudowanych L4 `range` SGACL w wielu komórkach `(Src, Dst)`.',
            'Każda reguła `port range` lub `neq` wewnątrz SGACL rozwija się w wiele sprzętowych masek VMR w TCAM.'
          ],
          resolution: [
            'Natychmiast sprawdź `show platform hardware fed switch active fwd-asic resource tcam utilization`.',
            'Skonsoliduj role SGT (utrzymuj `15–30` przejrzystych SGT w firmie zamiast `200`!), wyeliminuj operatory `range` z SGACL i przenieś szerokie polityki user-to-internet z SGACL na brzegowe zapory NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik dostępowy Catalyst 9300 pobiera zaledwie drobny ułamek macierzy ISE TrustSec SGACL 40x40 zamiast wszystkich 1,600 komórek?',
          a: 'Pobieranie TrustSec SGACL jest **sterowane celem (destination-driven) i działa na żądanie (pull-on-demand)**. Przełącznik dostępowy prosi ISE wyłącznie o polityki, w których **Destination SGT** odpowiada punktom końcowym/podsieciom podłączonym lokalnie do (lub osiągalnym za) tego konkretnego przełącznika — eliminując zbędne reguły serwer-serwer z szaf dostępowych i oszczędzając TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `cts role-based enforcement` bezbłędnie blokuje ruch między dwoma różnymi sieciami VLAN (`VLAN 10 -> VLAN 30`), a zupełnie nie blokuje nieautoryzowanych przepływów między dwoma urządzeniami w TYM SAMYM VLAN (`VLAN 40`)?',
          a: 'Globalne `cts role-based enforcement` aktywuje ewaluację SGACL wyłącznie na **ścieżkach trasowanych warstwy 3** (interfejsy SVI/porty trasowane). Ramki przełączane w warstwie 2 w obrębie jednego VLAN nigdy nie przechodzą przez L3 SVI, więc IOS-XE pomija ocenę SGACL, dopóki jawnie nie skonfigurujesz `cts role-based enforcement vlan-list <vlan-ids>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego limity Security ACL TCAM różnią się drastycznie pomiędzy Catalyst 9200, Catalyst 9300 i Catalyst 9500X (`Q200`) przy wdrażaniu dużych macierzy SGACL?',
          a: 'Catalyst 9200 (`UADP 2.0 Mini`) przydziela znacznie mniejszy sprzętowy Security ACL TCAM (`~1.5K–3K` wpisów VMR dzielonych między dACL, RACL, VACL i SGACL), podczas gdy Catalyst 9300 (`UADP 2.0/2.0sec`) skaluje się do `~5K–18K` zależnie od `sdm prefer`, a Catalyst 9500X (`Silicon One Q200`) wykorzystuje pojemne tablice polityk wbudowane/HBM (`64K+`). Duże wielodostępne macierze NIGDY nie mogą trafiać bez filtrowania na szafy C9200.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób funkcja **Multi-Matrix (`DefCon`)** w ISE przyspiesza reagowanie na incydenty podczas aktywnej epidemii ransomware w kampusie?',
          a: 'Zamiast ręcznego edytowania dziesiątek komórek SGACL w stresie podczas incydentu, architekci z wyprzedzeniem przygotowują awaryjną macierz `DefCon` w ISE (np. blokującą SMB `445`, RDP `3389` i WinRM między stacjami roboczymi a serwerami przy zachowaniu podstawowego zarządzania). Aktywacja macierzy `DefCon` podbija numer generacji polityki i w kilka sekund wdraża awaryjną izolację sprzętową na przełącznikach.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Egzekwowanie SGACL wewnątrz VLAN i na L3 oraz pomiar wykorzystania TCAM Catalyst 9300',
        objectives: [
          'Zaobserwować omijanie globalnego `cts role-based enforcement` przez ruch wewnątrz VLAN do czasu dodania `vlan-list`.',
          'Zebrać wyniki `show cts role-based counters` oraz `tcam utilization` przed i po egzekwowaniu SGACL.'
        ],
        steps: [
          'Przypisz `SGT 16` i `SGT 30` do dwóch portów testowych w VLAN 40 przy globalnie włączonym `cts role-based enforcement` (BEZ `vlan-list 40`) oraz regule ISE `16 -> 30` `SGACL_ALLOW_HTTPS_ONLY`.',
          'Potwierdź, że ICMP nadal działa wewnątrz VLAN 40; następnie dodaj `cts role-based enforcement vlan-list 40` i zweryfikuj wzrost liczników `HW-Denied` dla ICMP przy jednoczesnym przepuszczaniu TCP/443 (`HW-Permitted`).',
          'Zanotuj `show platform hardware fed switch active fwd-asic resource tcam utilization` przed i po `cts refresh policy`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. trustsec-ngfw-sda-interoperability
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-ngfw-sda-interoperability',
    {
      title: 'Міждоменна взаємодія TrustSec: інтеграція з NGFW Palo Alto/FTD, pxGrid та межа SD-Access',
      designBrief:
        'Зберігайте ідентичність SGT крізь різнорідні силоси безпеки — інтегруючи Cisco ISE pxGrid і SXP Listeners у правила безпеки Palo Alto NGFW / Cisco FTD та коректно зʼєднуючи переходи між вбудованим CMD і прикордонним VXLAN/SXP SGT.',
      overview:
        'Кампусні комутатори самі по собі не можуть інспектувати зашифрований корисний вміст TLS, застосовувати stateful сигнатури загроз App-ID / IPS або виконувати L7-правила міжмережевого екрана між користувачами кампусу й рівнями ЦОД. Передача TrustSec SGT до **Cisco Firepower/FTD** та **Palo Alto PAN-OS NGFW** — як і коректна передача SGT на межах кампусу-до-ядра або фабрики-до-класичного Catalyst — зберігає логіку політик на основі ідентичності (`Employees -> ERP_DB`) наскрізно, замість того щоб відкочуватися назад до крихких правил IP-підмереж на межі міжмережевого екрана. Правильний вибір між **ISE pxGrid 2.0 (`WebSocket/STOMP`)**, **SXP (`TCP/64999`)** і **Inline CMD (`0x8909`)** визначає масштабованість, режими відмови та ізоляцію VRF на змішаних міжвендорних межах безпеки.',
      keyConcepts: [
        {
          term: 'Інтеграція Cisco FTD / FMC (pxGrid проти SXP та Inline CMD)',
          detail:
            'Cisco Firepower Management Center (`FMC`) підписується на ISE **pxGrid 2.0** (`TCP/8910`) або отримує привʼязки **SXP (`TCP/64999`)** безпосередньо на площинах даних/керування FTD (плюс вибірковий розбір Inline `0x8909` CMD на підтримуваних інтерфейсах FTD), дозволяючи політикам Access Control зіставляти обʼєкти `Security Group Tag (SGT)` разом із App-ID/Snort IPS.'
        },
        {
          term: 'Інтеграція Palo Alto PAN-OS (ISE pxGrid Plugin / Panorama DAG + SXP)',
          detail:
            'Palo Alto NGFW НЕ розбирають сирі Ethernet-заголовки Cisco `0x8909` CMD у потоці — на транках Catalyst у бік PAN-OS ОБОВʼЯЗКОВО має стояти `no propagate sgt`! Натомість Panorama / PAN-OS споживає привʼязки IP-to-SGT через **ISE pxGrid** (передаючи теги SGT у Dynamic Address Groups / `DAG`) або міст **SXP-to-DAG**, щоб правила PAN-OS застосовували групи SGT із повним App-ID.'
        },
        {
          term: 'Межа між stateless SGACL комутатора та stateful L7-захистом NGFW',
          detail:
            'SGACL комутаторів Catalyst 9300/9500 є **stateless L3/L4 TCAM-фільтрами** (без відстеження стану TCP, без App-ID, без розшифрування TLS/IPS). Залиште комутаторам грубу макроізоляцію (`IoT -> Corp Deny`, `User -> Server Port`), а NGFW передавайте SGT через pxGrid/SXP для глибокої stateful-інспекції на межах VRF/ЦОД!'
        },
        {
          term: 'Передача SGT на межі кампус-до-класики / Border (Inline CMD <-> VXLAN/SXP)',
          detail:
            'На прикордонному комутаторі кампусу (наприклад, Catalyst 9500/9600, що зʼєднує кампусне ядро з inline-CMD/SXP із не-CMD ядром ЦОД чи транзитом міжмережевого екрана) межа транслює вхідні CMD або фабричні SGT в **оновлення SXP**, експортовані до комутаторів ЦОД/NGFW, і проставляє статичні/SXP SGT на зворотний трафік, що повертається в кампус.'
        },
        {
          term: 'Пастка SNAT / Proxy, яка руйнує атрибуцію SGT далі за течією',
          detail:
            'Якщо проміжний балансувальник навантаження або міжмережевий екран виконує **Source NAT (`SNAT`)** до того, як трафік потрапить на SXP-орієнтований комутатор TrustSec, початкова IP-адреса клієнта зникає за IP пулу SNAT — згортаючи атрибуцію SGT усіх користувачів в один SGT балансувальника, якщо перед SNAT не використовується Inline CMD або XFF/pxGrid!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте шлях кампусного ноутбука (`SGT 16`, `10.10.20.45`) через ядро Catalyst 9500 (`CMD`) -> Palo Alto PA-3400 NGFW -> сервер ЦОД (`SGT 30`, `10.100.20.10`): оскільки PAN-OS не розуміє Ethernet `0x8909` CMD, транк C9500 до міжмережевого екрана ПОВИНЕН мати `no propagate sgt` (або бути без `cts manual`), запобігаючи відкиданню кадрів. Водночас **ISE pxGrid** (або SXP-слухач, що живить Panorama DAG) поширює `10.10.20.45 -> SGT_16_Employees` та `10.100.20.10 -> SGT_30_ERP` на міжмережевий екран, завдяки чому PAN-OS застосовує stateful App-ID `ssl` + IPS між `DAG_SGT_16` та `DAG_SGT_30` без відстеження статичних IP користувачів.',
        'Передумови: перед підключенням NGFW до ISE pxGrid переконайтеся, що персона ISE pxGrid (`pxGrid Services` увімкнено на 2 резервованих вузлах PSN/pxGrid) використовує довірені корпоративні сертифікати CA (чинні сертифікати `pxGrid` + `System`), схваліть клієнта NGFW/FMC у ISE pxGrid Services і перевірте доступність `TCP/8910` (pxGrid) або `TCP/64999` (SXP).',
        'Обмеження платформи: `pxGrid` масштабується значно краще за прямий точковий SXP для Dynamic Address Groups на NGFW (`100K+` сесій через WebSockets pub-sub ISE без навантаження на таблиці SXP комутаторів), тоді як апаратні моделі `PAN-OS` накладають суворі максимальні ліміти зареєстрованих IP у `Dynamic Address Group (DAG)` на кожну модель міжмережевого екрана (наприклад, `5K–50K+` IP — перевіряйте ліміти `show object registered-ip`!). Крім того, підтримка inline `0x8909` CMD на FTD стосується лише певних режимів інтерфейсів/сабінтерфейсів — звіряйте матрицю релізу FTD перед увімкненням `cts manual` у бік FTD!',
        'Попередження про операційний ризик: випадково залишений `cts manual` із `propagate sgt` на порту Catalyst 9500, підключеному до Palo Alto NGFW (або F5 BIG-IP ADC), інʼєктує Ethernet-вставки `0x8909`, які міжмережевий екран відкидає як пошкоджені L2-кадри — викликаючи миттєвий 100% збій трафіку північ-південь для цього VRF/транзитного VLAN!',
        'Детермінований відкат: якщо збій синхронізації pxGrid призведе до зникнення привʼязок DAG/SGT на NGFW (через що правила на базі SGT перестануть спрацьовувати!), підтримуйте тимчасове паралельне тіньове правило на основі підмереж або поверніться до статичних привʼязок підмереж `sgt-map` на час чистого перезапуску підписника pxGrid / сесії SXP.'
      ],
      cliTitles: [
        'Експорт SXP із межі Catalyst 9500 до NGFW та безпечний не-CMD транзит міжмережевого екрана',
        'Перевірка прикордонної передачі SGT, заборони поширення та стану експорту SXP'
      ],
      expected:
        'Simulated evidence: `show cts interface TenGigabitEthernet1/0/24` підтверджує `Propagate SGT: Disabled` (`no propagate sgt`), захищаючи транзит до Palo Alto NGFW від втрат `0x8909`, а `show cts role-based sgt-map vrf CORP_VRF` зберігає чисті привʼязки `SGT 16` і `SGT 30`, що експортуються поза смугою через SXP/pxGrid.',
      comparisonTable: {
        title: 'Міждоменна інтеграція TrustSec: ISE pxGrid проти SXP та Inline CMD',
        headers: ['Механізм інтеграції', 'Підтримувані цілі', 'Вміст / протокол', 'Архітектурна межа'],
        rows: [
          ['Cisco ISE **pxGrid 2.0**', 'Palo Alto Panorama/PAN-OS, Cisco FMC/FTD, SIEM/SOAR', 'TLS WebSocket/STOMP (`TCP/8910`) pub-sub', 'Найкращий масштаб для NGFW DAG і багатих метаданих користувача/posture; нуль навантаження SXP на комутатори'],
          ['TrustSec **SXP (`TCP/64999`)**', 'Cisco FTD, прикордонні Catalyst/IOS-XE, C9800 WLC', 'Площина керування IP-SGT поверх TCP/64999', 'Передає IP-SGT через не-CMD L3-стрибки; контролюйте ліміти таблиці привʼязок пірів'],
          ['Inline **CMD (`0x8909`)**', 'Комутатори Catalyst 9K, вибіркові інтерфейси FTD', '8-байтний заголовок Ethernet L2', 'Лише для кампусної фабрики на швидкості лінії; НІКОЛИ не надсилайте до Palo Alto/F5/застарілих L2-вузлів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік північ-південь із кампусу в ЦОД падає на 100% тієї ж миті, коли на транзитному транку міжмережевого екрана на Catalyst 9500 вмикається TrustSec `cts manual`',
          causes: [
            'Catalyst 9500 передає Ethernet-вставки `0x8909` CMD у бік NGFW Palo Alto / Check Point / FortiGate, який відкидає невідомі EtherType.',
            'На інтерфейсі `cts manual` у бік міжмережевого екрана було пропущено `no propagate sgt`.'
          ],
          resolution: [
            'Негайно перевірте `show cts interface <fw-if>` і додайте `no propagate sgt` (або видаліть `cts manual` на цьому транзитному лінку).',
            'Доставляйте привʼязки IP-to-SGT користувачів до NGFW поза смугою через **ISE pxGrid** або SXP замість вбудованих L2-заголовків.'
          ]
        },
        {
          symptom: 'Правило NGFW, що зіставляє `SGT_16_Employees`, перестає спрацьовувати для щойно авторизованих дротових/бездротових користувачів, хоча старі сесії ще працюють',
          causes: [
            'Закінчився термін дії клієнтського сертифіката ISE pxGrid або вторинна персона pxGrid перехопила керування без перепідписки Panorama/FMC на активний вузол pxGrid.',
            'Досягнуто ліміту зареєстрованих IP / DAG на апаратній моделі міжмережевого екрана, або проміжний пристрій SNAT приховав IP клієнта.'
          ],
          resolution: [
            'Перевірте статус клієнта в ISE `Administration -> pxGrid Services` (Online/Approved) та чинність сертифіката підписника pxGrid.',
            'Перевірте заповнення зареєстрованих IP у Dynamic Address Group на NGFW і переконайтеся, що між хостами та NGFW немає пристрою SNAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на аплінку `cts manual` комутатора Catalyst 9500 до NGFW Palo Alto обовʼязково налаштовувати `no propagate sgt` — і як Palo Alto все одно застосовує політики на основі Cisco SGT?',
          a: 'Palo Alto PAN-OS не декодує Ethernet-заголовки `0x8909` Cisco MetaData (`CMD`) у потоці та відкине CMD-теговані кадри на вході. Команда `no propagate sgt` зберігає на дроті стандартні Ethernet-кадри `0x0800`/`0x8100`, тоді як Palo Alto Panorama/PAN-OS підписується на **Cisco ISE pxGrid 2.0** (або інтеграцію SXP), щоб динамічно наповнювати Dynamic Address Groups (`DAG`) із привʼязкою до SGT у політиках безпеки PAN-OS.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні архітектори поєднують **SGACL** на комутаторах Catalyst 9000 із **SGT-обізнаними правилами NGFW**, а не покладаються виключно на SGACL комутаторів для всієї East-West сегментації?',
          a: 'SGACL на Catalyst 9000 є **stateless L3/L4 TCAM-фільтрами** — вони не можуть інспектувати корисний вміст застосунків (`App-ID`), розшифровувати TLS, запускати IPS-сигнатури чи відстежувати стани TCP (окрім примітивних обхідних рішень з `established`). Комутатори забезпечують макроізоляцію на швидкості порту (`IoT -> Corp Deny`), тоді як NGFW споживають SGT через pxGrid/SXP для stateful L7-інспекції загроз між високоцінними зонами ЦОД.',
          difficulty: 'Senior'
        },
        {
          q: 'Як встановлення балансувальника навантаження F5 або шлюзу NAT із **Source NAT (`SNAT AutoMap`)** між кампусними користувачами та ЦОД із примусовим контролем TrustSec ламає безпеку на базі SXP SGT?',
          a: 'SXP зіставляє **IP-адресу -> SGT**. Коли F5 SNAT перезаписує 50 різних IP користувачів (`SGT 16`, `SGT 22`, `SGT 99`) однією спільною IP-адресою пулу F5 SNAT (`10.100.5.5`), кожен наступний комутатор/міжмережевий екран, перевіряючи `10.100.5.5`, визначає лише ОДИН SGT (або `Unknown 0`), знищуючи поіменну диференціацію ідентичності користувачів!',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте **Cisco ISE pxGrid 2.0** із прямим **SXP (`TCP/64999`)** для передачі ідентичності IP-to-SGT зовнішнім платформам безпеки.',
          a: '`SXP` передає виключно сирі кортежі `(IP/Prefix, SGT, VRF Domain)` поверх TCP/64999 — ідеально для комутаторів Cisco та WLC. `pxGrid 2.0` (`TLS/8910` WebSocket/STOMP) доставляє SGT *разом* із багатим контекстом пристрою (імʼя користувача, група AD, ОС із профілювання, відповідність MDM, posture, MAC) та відвʼязує сторонні NGFW/SIEM від таблиць SXP комутаторів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування не-CMD транзитної межі NGFW та перевірка привʼязок SXP/pxGrid SGT',
        objectives: [
          'Переконатися, що `no propagate sgt` приглушує кадри `0x8909` на прикордонному транзитному інтерфейсі Catalyst.',
          'Перевірити привʼязки IP-SGT в межах VRF, готові до споживання через SXP/pxGrid.'
        ],
        steps: [
          'Налаштуйте `TenGigabitEthernet1/0/24` на лабораторному Catalyst 9500 з `cts manual` -> `policy static sgt 50` та `no propagate sgt`.',
          'Підтвердьте, що `show cts interface TenGigabitEthernet1/0/24` виводить `Propagate SGT: Disabled`, і перевірте нормальний L3 транзит ping/HTTP через імітований не-CTS маршрутизатор/міжмережевий екран.',
          'Виконайте `show cts role-based sgt-map vrf CORP_VRF` і переконайтеся, що динамічні кампусні SGT чисто готові до експорту через `cts sxp connection` або ISE pxGrid.'
        ]
      }
    },
    {
      title: 'Interoperacyjność międzydomenowa TrustSec: integracja z NGFW Palo Alto/FTD, pxGrid oraz granica SD-Access',
      designBrief:
        'Zachowaj tożsamość SGT pomiędzy heterogenicznymi silosami bezpieczeństwa — integrując Cisco ISE pxGrid i SXP Listeners z regułami Palo Alto NGFW / Cisco FTD oraz czysto łącząc przejścia między inline CMD a brzegowym VXLAN/SXP SGT.',
      overview:
        'Same przełączniki kampusowe nie potrafią inspekcjonować szyfrowanego ruchu TLS, egzekwować stanowych sygnatur zagrożeń App-ID / IPS ani stosować reguł zapory L7 między użytkownikami kampusu a warstwami Data Center. Przenoszenie TrustSec SGT do **Cisco Firepower/FTD** i **Palo Alto PAN-OS NGFW** — jak również przekazywanie SGT na granicach kampus-rdzeń lub fabric-klasyczny Catalyst — utrzymuje politykę opartą na tożsamości (`Employees -> ERP_DB`) od końca do końca zamiast wracania do kruchych reguł opartych na podsieciach IP na granicy zapory. Trafny wybór między **ISE pxGrid 2.0 (`WebSocket/STOMP`)**, **SXP (`TCP/64999`)** oraz **Inline CMD (`0x8909`)** determinuje skalowalność, tryby awarii i izolację VRF na mieszanych granicach wieloproducenckich.',
      keyConcepts: [
        {
          term: 'Integracja Cisco FTD / FMC (pxGrid vs SXP vs Inline CMD)',
          detail:
            'Cisco Firepower Management Center (`FMC`) subskrybuje **ISE pxGrid 2.0** (`TCP/8910`) lub odbiera mapowania **SXP (`TCP/64999`)** bezpośrednio na płaszczyznach danych/zarządzania FTD (plus wybiórcza obsługa Inline `0x8909` CMD na wspieranych interfejsach FTD), pozwalając regułom Access Control Policy dopasowywać obiekty `Security Group Tag (SGT)` obok App-ID/Snort IPS.'
        },
        {
          term: 'Integracja Palo Alto PAN-OS (ISE pxGrid Plugin / Panorama DAG + SXP)',
          detail:
            'Zapory Palo Alto NGFW NIE analizują surowych nagłówków Ethernet Cisco `0x8909` CMD w locie — na trunkach Catalyst prowadzących do PAN-OS MUSI być ustawione `no propagate sgt`! Zamiast tego Panorama / PAN-OS pobiera mapowania IP-to-SGT poprzez **ISE pxGrid** (zasilając Dynamic Address Groups / `DAG`) lub mostek **SXP-to-DAG**, dzięki czemu reguły PAN-OS egzekwują grupy SGT wraz z pełnym App-ID.'
        },
        {
          term: 'Granica między bezstanowym SGACL przełącznika a stanowym L7 na NGFW',
          detail:
            'Reguły SGACL na Catalyst 9300/9500 są **bezstanowymi filtrami L3/L4 w TCAM** (bez śledzenia stanu TCP, bez App-ID, bez deszyfrowania TLS/IPS). Pozostaw przełącznikom zgrubną makroizolację (`IoT -> Corp Deny`, `User -> Server Port`), pozwalając zaporom NGFW konsumować SGT przez pxGrid/SXP do głębokiej inspekcji stanowej na granicach VRF/DC!'
        },
        {
          term: 'Przekazywanie SGT na granicy kampus-klasyk / Border (Inline CMD <-> VXLAN/SXP)',
          detail:
            'Na przełączniku brzegowym kampusu (np. Catalyst 9500/9600 łączącym rdzeń inline-CMD/SXP z rdzeniem DC bez CMD lub tranzytem zapory) granica tłumaczy przychodzące znaczniki CMD lub fabric SGT na **aktualizacje SXP** eksportowane do przełączników DC/NGFW — oraz nadaje statyczne/SXP SGT ruchowi powrotnemu wchodzącemu do kampusu.'
        },
        {
          term: 'Pułapka SNAT / Proxy niszcząca atrybucję SGT poniżej w ścieżce',
          detail:
            'Jeśli pośredni load balancer lub zapora sieciowa wykonuje **Source NAT (`SNAT`)**, zanim ruch dotrze do przełącznika TrustSec opartego wyłącznie na SXP, oryginalny adres IP klienta znika za adresem puli SNAT — zlewając tożsamość SGT wszystkich użytkowników w pojedynczy SGT load balancera, o ile przed SNAT nie działa Inline CMD lub świadomość XFF/pxGrid!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź drogę laptopa kampusowego (`SGT 16`, `10.10.20.45`) przez rdzeń Catalyst 9500 (`CMD`) -> Palo Alto PA-3400 NGFW -> serwer Data Center (`SGT 30`, `10.100.20.10`): ponieważ PAN-OS nie rozumie nagłówków Ethernet `0x8909` CMD, trunk C9500 w stronę zapory MUSI mieć `no propagate sgt` (lub brak `cts manual`), zapobiegając odrzucaniu ramek. Tymczasem **ISE pxGrid** (lub odbiornik SXP zasilający Panorama DAG) dystrybuuje `10.10.20.45 -> SGT_16_Employees` i `10.100.20.10 -> SGT_30_ERP` do zapory, dzięki czemu PAN-OS egzekwuje stanowe App-ID `ssl` + IPS między `DAG_SGT_16` i `DAG_SGT_30` bez śledzenia statycznych IP użytkowników.',
        'Warunki wstępne: przed połączeniem NGFW z ISE pxGrid upewnij się, że persona ISE pxGrid (`pxGrid Services` włączone na 2 nadmiarowych węzłach PSN/pxGrid) korzysta z zaufanych certyfikatów korporacyjnego CA (ważne certyfikaty `pxGrid` + `System`), zatwierdź klienta NGFW/FMC w ISE pxGrid Services i zweryfikuj osiągalność `TCP/8910` (pxGrid) lub `TCP/64999` (SXP).',
        'Ograniczenia platformy: `pxGrid` skaluje się znacznie lepiej niż bezpośrednie sesje SXP dla Dynamic Address Groups na NGFW (`100K+` sesji przez WebSockets pub-sub ISE bez obciążania tablic SXP przełączników), natomiast sprzętowe modele `PAN-OS` nakładają ścisłe limity zarejestrowanych adresów IP w `Dynamic Address Group (DAG)` zależnie od modelu zapory (np. `5K–50K+` IP — sprawdź limity `show object registered-ip`!). Ponadto wsparcie FTD dla inline `0x8909` CMD dotyczy tylko wybranych trybów interfejsów/podinterfejsów — zweryfikuj macierz wydania FTD przed włączeniem `cts manual` w stronę FTD!',
        'Ostrzeżenie o ryzyku operacyjnym: przypadkowe pozostawienie `cts manual` z `propagate sgt` na porcie Catalyst 9500 podłączonym do Palo Alto NGFW (lub F5 BIG-IP ADC) wstrzykuje nagłówki Ethernet `0x8909`, które zapora odrzuca jako uszkodzone ramki L2 — powodując natychmiastową 100% awarię ruchu północ-południe dla tego VRF/VLAN tranzytowego!',
        'Deterministyczny rollback: jeśli zacięcie synchronizacji pxGrid wykasuje mapowania DAG/SGT na NGFW (powodując brak dopasowania reguł zaporowych opartych na SGT!), utrzymuj tymczasową równoległą regułę awaryjną opartą na podsieciach lub przełącz się na statyczne powiązania `sgt-map` na czas czystego restartu subskrybenta pxGrid / sesji SXP.'
      ],
      cliTitles: [
        'Eksport SXP z granicy Catalyst 9500 do NGFW i bezpieczny tranzyt bez CMD do zapory',
        'Weryfikacja brzegowego przekazania SGT, wyłączenia propagacji oraz stanu eksportu SXP'
      ],
      expected:
        'Simulated evidence: `show cts interface TenGigabitEthernet1/0/24` potwierdza `Propagate SGT: Disabled` (`no propagate sgt`), chroniąc tranzyt do Palo Alto NGFW przed odrzutami `0x8909`, podczas gdy `show cts role-based sgt-map vrf CORP_VRF` utrzymuje czyste mapowania `SGT 16` i `SGT 30` eksportowane poza pasmem przez SXP/pxGrid.',
      comparisonTable: {
        title: 'Integracja międzydomenowa TrustSec: ISE pxGrid vs SXP vs Inline CMD',
        headers: ['Mechanizm integracji', 'Obsługiwane cele', 'Ładunek / protokół', 'Granica architektoniczna'],
        rows: [
          ['Cisco ISE **pxGrid 2.0**', 'Palo Alto Panorama/PAN-OS, Cisco FMC/FTD, SIEM/SOAR', 'TLS WebSocket/STOMP (`TCP/8910`) pub-sub', 'Najlepsza skala dla NGFW DAG i bogatych metadanych użytkownika/posture; zero obciążenia SXP na przełącznikach'],
          ['TrustSec **SXP (`TCP/64999`)**', 'Cisco FTD, granice Catalyst/IOS-XE, C9800 WLC', 'Płaszczyzna sterowania IP-SGT na TCP/64999', 'Przenosi IP-SGT przez skoki L3 bez CMD; pilnuj limitów tablicy powiązań sąsiadów'],
          ['Inline **CMD (`0x8909`)**', 'Przełączniki Catalyst 9K, wybrane interfejsy FTD', '8-bajtowy nagłówek Ethernet L2', 'Wyłącznie dla sieci kampusowej z prędkością łącza; NIGDY nie wysyłaj do Palo Alto/F5/starszych węzłów L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch północ-południe z kampusu do Data Center spada w 100% dokładnie w chwili włączenia TrustSec `cts manual` na łączu tranzytowym do zapory na Catalyst 9500',
          causes: [
            'Catalyst 9500 wysyła nagłówki Ethernet `0x8909` CMD w stronę NGFW Palo Alto / Check Point / FortiGate, który odrzuca nieznane wartości EtherType.',
            'Pominięto `no propagate sgt` na interfejsie `cts manual` skierowanym do zapory.'
          ],
          resolution: [
            'Natychmiast sprawdź `show cts interface <fw-if>` i dodaj `no propagate sgt` (lub usuń `cts manual` na tym łączu tranzytowym).',
            'Dostarczaj mapowania IP-to-SGT użytkowników do NGFW poza pasmem przez **ISE pxGrid** albo SXP zamiast nagłówków inline L2.'
          ]
        },
        {
          symptom: 'Reguła NGFW dopasowująca `SGT_16_Employees` przestaje dopasowywać nowo zalogowanych użytkowników przewodowych/bezprzewodowych, podczas gdy istniejący wciąż działają',
          causes: [
            'Certyfikat klienta ISE pxGrid wygasł lub nastąpił failover zapasowej persony pxGrid bez ponownej subskrypcji Panorama/FMC do aktywnego węzła pxGrid.',
            'Osiągnięto limit zarejestrowanych IP / DAG na modelu sprzętowym zapory lub pośrednie urządzenie SNAT ukryło prawdziwe IP klienta.'
          ],
          resolution: [
            'Sprawdź status klienta w ISE `Administration -> pxGrid Services` (Online/Approved) oraz ważność certyfikatu subskrybenta pxGrid.',
            'Zweryfikuj wykorzystanie zarejestrowanych IP w Dynamic Address Group na NGFW i upewnij się, że między punktami końcowymi a NGFW nie ma urządzenia wykonującego SNAT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego na łączu uplink `cts manual` z Catalyst 9500 do zapory Palo Alto NGFW trzeba skonfigurować `no propagate sgt` — i jak Palo Alto mimo to egzekwuje polityki w oparciu o Cisco SGT?',
          a: 'Palo Alto PAN-OS nie dekoduje w locie nagłówków Ethernet `0x8909` Cisco MetaData (`CMD`) i odrzuci ramki oznaczone CMD na wejściu. Ustawienie `no propagate sgt` utrzymuje na przewodzie standardowe ramki Ethernet `0x0800`/`0x8100`, podczas gdy Palo Alto Panorama/PAN-OS subskrybuje **Cisco ISE pxGrid 2.0** (lub integrację SXP), aby dynamicznie zasilać Dynamic Address Groups (`DAG`) zmapowane na SGT w politykach bezpieczeństwa PAN-OS.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci korporacyjni łączą reguły **SGACL** na przełącznikach Catalyst 9000 z **regułami NGFW świadomymi SGT**, zamiast polegać wyłącznie na SGACL przełączników dla całej segmentacji East-West?',
          a: 'SGACL na Catalyst 9000 to **bezstanowe filtry L3/L4 w TCAM** — nie potrafią analizować ładunku aplikacji (`App-ID`), odszyfrowywać TLS, uruchamiać sygnatur IPS ani śledzić stanowego TCP (poza obejściami z `established`). Przełączniki zapewniają makroizolację z pełną prędkością łącza (`IoT -> Corp Deny`), natomiast NGFW konsumują SGT przez pxGrid/SXP w celu stanowej inspekcji zagrożeń L7 między strefami o wysokiej wartości w Data Center.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób wstawienie Load Balancera F5 lub bramy NAT ze **Source NAT (`SNAT AutoMap`)** między użytkowników kampusu a Data Center egzekwujące TrustSec psuje bezpieczeństwo oparte na SXP SGT?',
          a: 'SXP mapuje **adres IP -> SGT**. Gdy F5 SNAT nadpisuje 50 różnych adresów IP użytkowników (`SGT 16`, `SGT 22`, `SGT 99`) jednym wspólnym adresem puli F5 SNAT (`10.100.5.5`), każdy kolejny przełącznik/zapora sprawdzająca `10.100.5.5` widzi tylko JEDEN SGT (albo `Unknown 0`), niszcząc rozróżnianie tożsamości per użytkownik!',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj **Cisco ISE pxGrid 2.0** z bezpośrednim **SXP (`TCP/64999`)** przy dostarczaniu tożsamości IP-to-SGT do zewnętrznych platform bezpieczeństwa.',
          a: '`SXP` transportuje wyłącznie surowe krotki `(IP/Prefix, SGT, VRF Domain)` po TCP/64999 — idealnie dla przełączników Cisco i kontrolerów WLC. `pxGrid 2.0` (`TLS/8910` WebSocket/STOMP) dostarcza SGT *wraz z* bogatym kontekstem punktu końcowego (nazwa użytkownika, grupa AD, system operacyjny z profilowania, zgodność MDM, posture, MAC) oraz odsprzęga zapory firm trzecich i systemy SIEM od tablic SXP przełączników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja granicy tranzytowej NGFW bez CMD i weryfikacja mapowań SXP/pxGrid SGT',
        objectives: [
          'Zweryfikować, że `no propagate sgt` blokuje emisję ramek `0x8909` na granicznym interfejsie tranzytowym Catalyst.',
          'Sprawdzić powiązania IP-SGT w zakresie VRF gotowe do konsumpcji przez SXP/pxGrid.'
        ],
        steps: [
          'Skonfiguruj `TenGigabitEthernet1/0/24` na laboratoryjnym Catalyst 9500 z `cts manual` -> `policy static sgt 50` oraz `no propagate sgt`.',
          'Potwierdź, że `show cts interface TenGigabitEthernet1/0/24` zwraca `Propagate SGT: Disabled`, i zweryfikuj normalny ruch L3 ping/HTTP przez symulowany router/zaporę bez obsługi CTS.',
          'Uruchom `show cts role-based sgt-map vrf CORP_VRF` i zweryfikuj, czy dynamiczne SGT kampusu są czysto gotowe do eksportu przez `cts sxp connection` lub ISE pxGrid.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 17. trustsec-deployment-readiness-audit
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'trustsec-deployment-readiness-audit',
    {
      title: 'Аудит готовності TrustSec у brownfield: Monitor Mode, усунення Unknown-SGT та відкат',
      designBrief:
        'Виконайте впровадження TrustSec у brownfield-мережі з нульовими простоями — усунувши сліпі зони `SGT 0 (Unknown)` для інфраструктури (AD/DNS/DHCP/NTP/Backup), перевіривши апаратні лічильники SGACL у Monitor Mode та запровадивши поетапні контрольні ворота перемикання комірок.',
      overview:
        'Головна причина катастрофічних відкатів TrustSec — активація комірок `Deny` SGACL або зміна правила `Default` матриці до повного усунення **`SGT 0 (Unknown)`** для базової інфраструктури та зворотних шляхів. Якщо шлюз SVI, сервер NTP, релей DHCP, колектор моніторингу або віддалена WAN-філія не мають класифікації SGT на комутаторі примусового контролю, їхні пакети несуть `SGT 0` — і щойно `0 -> Corp` або `Corp -> 0` перемикається з `Permit` на `Deny`, продуктивні застосунки тихо зникають! Дисциплінований **TrustSec Readiness Audit** виявляє кожен потік `SGT 0` в апаратурі (`cts role-based monitor` + `show cts role-based counters`), насамперед статично класифікує рівні інфраструктури, поетапно вмикає високодостовірні заборони для IoT/Guest із збереженням `Default Catch-All = Permit` і вводить детерміновані критерії переходу.',
      keyConcepts: [
        {
          term: 'Аудит усунення `SGT 0 (Unknown)` (інфраструктура передусім)',
          detail:
            'Кожна незмапована підмережа, loopback маршрутизатора, сервер DNS/DHCP, контролер домену AD, опитувач SolarWinds/телеметрії та ціль резервного копіювання оцінюється як `SGT 0`. До будь-якого примусового SGACL відобразіть 100% інфраструктурних IP-блоків через `sgt-map`, `cts manual` або SXP, доки апаратні лічильники `from 0` / `to 0` не припинять фіксувати легітимний інфраструктурний трафік!'
        },
        {
          term: 'Поетапна оцінка комірок у `Monitor Mode` (`cts role-based monitor` та перемикач комірки в ISE)',
          detail:
            'ISE дозволяє вмикати **Monitor Mode** для кожної комірки матриці (або `cts role-based monitor` на комутаторах), компілюючи точні правила SGACL в апаратурі (попадання `HW-Permitted` / `Monitor` + syslog `%CTS-6-RBACL_AUDIT`), але пропускаючи всі пакети нормально — виявляючи приховані порти застосунків (`RPC`, `WMI`, `SMB`, `NFS`) до їхнього блокування.'
        },
        {
          term: 'Асиметрична пастка `SGT 0` на зворотному шляху',
          detail:
            'Навіть якщо `Corp_User (SGT 16) -> App_Server (SGT 30)` дозволяє TCP `443`, зворотні пакети `SYN-ACK` від `App_Server` потребують дозволу для `(Src 30 -> Dst 16)`! Якщо асиметричний вузол ядра/WAN зрізає `0x8909` або губить привʼязку SXP, зворотний трафік приходить як `SGT 0 -> SGT 16` і тихо відкидається.'
        },
        {
          term: 'Кількісна послідовність переходу (спочатку високодостовірні заборони)',
          detail:
            'Ніколи не закривайте `Default (ANY -> ANY) = Deny IP` у перший же день. Фаза 1 вмикає явні блоки для високоризикових комірок (`Guest -> Corp/OT = Deny`, `IoT_Cameras -> Corp_Users = Deny`) із `Default = Permit`; Фаза 2 посилює `Corp -> PCI/OT` через Monitor -> Enforce; Фаза 3 обмежує `SGT 0` лише після 30 днів без жодного легітимного спрацювання `SGT 0`.'
        },
        {
          term: 'Перевірка синхронізації політик між комутаторами (`GenID` та `cts refresh policy`)',
          detail:
            'Перед закриттям вікна змін переконайтеся, що кожен комутатор примусового контролю Catalyst має ідентичну генерацію SGACL (`show cts role-based permissions` + `show cts environment-data`), гарантуючи відсутність вузлів із застарілими правилами через прострочений кеш PAC.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: в апаратурі TrustSec **Monitor Mode** (`cts role-based monitor` або перемикач Monitor на комірці в ISE) розвʼязує найскладнішу задачу brownfield-сегментації: доведення *того, що зламається* на лінійній швидкості без програмних перенаправлень на CPU (punts) чи сліпих зон захоплення трафіку. Коли лічильники `HW-Denied` залишаються на `0` (або лічильники Monitor збігаються лише з відомими несанкціонованими скануваннями портів) протягом двох повних бізнес-циклів закриття місяця, архітектор має емпіричний апаратний доказ для перемикання конкретної комірки з `Monitor` у `Enforce`.',
        'Передумови: задокументуйте всі підмережі спільних сервісів (AD/DNS/DHCP/ISE/SIEM/Backup/Patching), підтвердьте 100% справність `PAC` та `sgt-map` на кожному комутаторі примусового контролю та зафіксуйте базові значення `show cts role-based counters` до ввімкнення Monitor Mode на цільових комірках.',
        'Обмеження платформи: остерігайтеся вмикати `log` на високоінтенсивних записах `deny ip log` у SGACL на Catalyst 9200/9300 під час активного сканування портів чи червʼяка — логування спрацювань SGACL перенаправляє копії/сповіщення на CPU (`FED -> IOSd`), що здатне різко підняти навантаження CPU (`system-cpp-police-acl-log`)! Обмежуйте частоту `logging` або тримайте `log` виключно на вузьких пілотних комірках.',
        'Попередження про операційний ризик: переведення `Unknown (SGT 0)` -> `Corp` у `Deny IP`, поки бодай ОДИН пул віддаленого VPN-концентратора, SVI філії SD-WAN або адреса DHCP helper залишаються незмапованими, тихо блокує віддалених працівників і оновлення DHCP у всьому кампусі.',
        'Детермінований відкат: тримайте напоготові однокліковий сценарій/комірку екстреного відкату: переведіть щойно активовану комірку назад у `Permit IP` (або `Monitor`) в ISE та запустіть `cts refresh policy` (або видаліть `cts role-based enforcement` / `vlan-list` безпосередньо на уражених комутаторах для відновлення менш ніж за секунду).'
      ],
      cliTitles: [
        'Усунення Unknown-SGT у brownfield та поетапний перехід Monitor-to-Enforce',
        'Аудит лічильників Monitor та виявлення інфраструктурних влучань `SGT 0 (Unknown)`'
      ],
      expected:
        'Simulated evidence: `show cts role-based counters` показує `40 -> 16 HW-Monitor: 842`, безпечно виявляючи неочікуваний трафік IoT-до-Corp у Monitor Mode, тоді як `0 -> 16 HW-Permitted: 1240` сигналізує про залишковий трафік `SGT 0 (Unknown)`, який потрібно класифікувати перед затягуванням правила матриці `Default`.',
      comparisonTable: {
        title: 'Етапи впровадження TrustSec: контрольні точки зрілості Фаз 1–3',
        headers: ['Етап впровадження', 'Стан матриці', 'Критерій проходження етапу', 'Запобіжник при відмові'],
        rows: [
          ['Stage 1: Тегування та аудит інфраструктури', 'Усі комірки `Permit IP`; `Default = Permit`', '100% AD/DNS/DHCP/VPN/Monitoring змаповано; `0 -> *` проаудовано', 'Відкидання пакетів неможливе'],
          ['Stage 2: Комірки лише в Monitor', 'Цільові комірки (`IoT->Corp`, `User->PCI`) у **Monitor**', '14-денний моніторинг показує в `HW-Monitor` ЛИШЕ несанкціоновані скани', '100% пакетів усе ще проходять, поки апаратура рахує влучання'],
          ['Stage 3: Вибірковий Enforce', 'Високоризикові комірки `Deny`/`SGACL`; `Default = Permit`', 'Нуль інцидентів у helpdesk після 48 год на кожній будівлі', 'Перемкніть окрему комірку в `Permit`/`Monitor` + `cts refresh policy`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перемикання `0 (Unknown) -> 16 (Employees)` із Permit на Deny миттєво ламає RDP у віддалені філії та моніторинг SNMP',
          causes: [
            'Сервери моніторингу/керування філій або підмережі SD-WAN не потрапили до SXP/підмережевого `sgt-map` на комутаторі примусового контролю, через що пакети надходили з `SGT 0`.',
            'Проміжний лінк WAN/ядра обрізав `0x8909` CMD без моста SXP.'
          ],
          resolution: [
            'Негайно поверніть комірку `0 -> 16` назад у `Permit` (або `Monitor`) і виконайте `cts refresh policy`.',
            'Зафіксуйте вихідні IP, що влучають у `0 -> 16`, через тимчасовий `deny ip log` у Monitor Mode або NetFlow/EPC, змапуйте ці легітимні підмережі у `SGT 5 (Shared_Infra)` / `SGT 18` і переконайтеся, що влучання `0 -> 16` впали до нуля.'
          ]
        },
        {
          symptom: 'CPU комутатора різко стрибає в процесах `IOSd` / `FED` одразу після розгортання `deny ip log` у завантаженій комірці TrustSec SGACL',
          causes: [
            'Додавання ключового слова `log` змушує апаратні ASIC пересилати копії/сповіщення відхилених пакетів (наприклад, шумного широкомовного/мультикастного виявлення чи активного сканера) на CPU.',
            'Насичення базового полісера CoPP ACL-log.'
          ],
          resolution: [
            'Видаліть `log` із широких високонавантажених страхувальних рядків `deny ip` у визначенні ISE SGACL і покладайтеся на апаратні лічильники `show cts role-based counters` (`HW-Denied`) для телеметрії.',
            'Запустіть `cts refresh policy` і підтвердьте нормалізацію `show processes cpu platform sorted`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому аудит готовності TrustSec ПОВИНЕН усунути `SGT 0 (Unknown)` на інфраструктурних підмережах (AD, DNS, DHCP, NTP, VPN-пулах) ДО ввімкнення примусового SGACL?',
          a: 'Будь-яка вихідна чи цільова IP-адреса без динамічної, статичної або SXP привʼязки SGT за замовчуванням отримує `SGT 0 (Unknown)`. Якщо інженер закриває `0 -> Corp` або змінює правило `Default` матриці на `Deny`, поки DNS-сервер, релей DHCP або підмережа VPN досі класифікуються як `SGT 0`, TrustSec миттєво блокує критичну площину керування та зворотний трафік користувачів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як **Monitor Mode** у TrustSec (лічильники `HW-Monitor`) усуває гадання при впровадженні суворих L4 `SGACL` у brownfield-кампусі?',
          a: 'Monitor Mode завантажує й оцінює точний L3/L4 SGACL усередині апаратного забезпечення UADP і збільшує лічильники влучань `HW-Monitor` без фактичного відкидання пакетів. Порівняння значень `HW-Monitor` за 14–30 днів безпечно викриває недокументовані порти застарілих застосунків або забуті хости `SGT 0` до переведення примусового контролю в продакшн.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому додавання ключового слова `log` до `deny ip log` у ISE SGACL може погіршити стабільність площини керування Catalyst 9300 під час шумних подій трафіку?',
          a: 'Звичайний `deny ip` тихо відкидає пакети на швидкості лінії всередині апаратури UADP. Додавання `log` наказує апаратурі перенаправляти заголовки пакетів/сповіщення через чергу CPU (`FED -> IOSd`) для генерації syslog `%CTS` — тому агресивний сканер або балакучий mDNS-шторм здатний перевантажити CPU комутатора, якщо не уникати `log` на високоінтенсивних комірках.',
          difficulty: 'Principal'
        },
        {
          q: 'Просте правило `Corp -> PCI` дозволяє TCP `443`, проте зворотний трафік від `PCI_Server` обривається після проходження не-CMD WAN-лінка. Поясніть асиметричну відмову SGT.',
          a: 'SGACL оцінюють ОБИДВА напрямки незалежно на комутаторі примусового контролю: вихідний потребує `(Src=Corp, Dst=PCI, TCP 443)`, а зворотний трафік вимагає `(Src=PCI, Dst=Corp)`. Якщо не-CMD WAN-лінк зрізає `0x8909` CMD за відсутності SXP-привʼязки для `PCI_Server` на кампусному комутаторі, зворотні кадри прибувають класифікованими як `SGT 0 -> Corp` і не проходять матрицю.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання аудиту Unknown SGT 0 та перемикання SGACL із Monitor в Enforce',
        objectives: [
          'Переконатися, що `cts role-based monitor all` нарощує `HW-Monitor` без відкидання пакетів.',
          'Знайти та усунути інфраструктурний потік `SGT 0`, а потім чисто перейти до примусового контролю.'
        ],
        steps: [
          'Увімкніть `cts role-based enforcement` + `cts role-based monitor all` на лабораторному Catalyst 9300 і очистьте `cts role-based counters`.',
          'Надішліть тестовий трафік із незмапованого тестового сервера (`SGT 0`) та IoT-хоста (`SGT 40`) до `SGT 16`, підтвердивши приріст `HW-Monitor` при успішних пінгах.',
          'Привʼяжіть IP тестового сервера через `cts role-based sgt-map <ip> sgt 5`, переконайтеся у припиненні влучань `0 -> 16`, зніміть `monitor` та перевірте, що `40 -> 16` тепер чисто нарощує `HW-Denied`.'
        ]
      }
    },
    {
      title: 'Audyt gotowości TrustSec w brownfield: Monitor Mode, eliminacja Unknown-SGT i rollback',
      designBrief:
        'Przeprowadź wdrożenie TrustSec w środowisku brownfield bez przestojów — eliminując martwe punkty `SGT 0 (Unknown)` w infrastrukturze (AD/DNS/DHCP/NTP/Backup), walidując sprzętowe liczniki SGACL w trybie Monitor Mode oraz egzekwując etapowe bramki przełączenia komórek.',
      overview:
        'Główną przyczyną głośnych wycofań wdrożeń TrustSec jest aktywacja komórek `Deny` SGACL lub przestawienie reguły `Default` macierzy przed pełnym wyeliminowaniem **`SGT 0 (Unknown)`** w kluczowej infrastrukturze i na ścieżkach powrotnych. Jeśli brama SVI, serwer NTP, przekaźnik DHCP, system monitoringu albo zdalny oddział WAN nie ma przypisanego SGT na przełączniku egzekwującym politykę, jego pakiety otrzymują `SGT 0` — i w momencie przełączenia `0 -> Corp` lub `Corp -> 0` z `Permit` na `Deny` produkcyjne aplikacje cicho znikają! Zdyscyplinowany **TrustSec Readiness Audit** wyłapuje każdy przepływ `SGT 0` w sprzęcie (`cts role-based monitor` + `show cts role-based counters`), klasyfikuje statycznie warstwy infrastruktury w pierwszej kolejności, etapowo uruchamia blokady wysokiego zaufania dla IoT/Guest przy zachowaniu `Default Catch-All = Permit` oraz narzuca deterministyczne bramki przełączenia.',
      keyConcepts: [
        {
          term: 'Audyt eliminacji `SGT 0 (Unknown)` (infrastruktura na pierwszym miejscu)',
          detail:
            'Każda niezmapowana podsieć, loopback routera, serwer DNS/DHCP, kontroler domeny AD, sonda SolarWinds/telemetrii oraz cel kopii zapasowych są ewaluowane jako `SGT 0`. Przed dotknięciem egzekwowania SGACL zamapuj 100% bloków IP infrastruktury przez `sgt-map`, `cts manual` lub SXP, dopóki liczniki sprzętowe `from 0` / `to 0` nie przestaną rejestrować uprawnionego ruchu infrastrukturalnego!'
        },
        {
          term: 'Etapowa weryfikacja komórek w `Monitor Mode` (`cts role-based monitor` i przełącznik komórki w ISE)',
          detail:
            'ISE pozwala włączyć **Monitor Mode** dla konkretnej komórki macierzy (lub `cts role-based monitor` na przełącznikach), kompilując dokładnie te same reguły SGACL w sprzęcie (trafienia `HW-Permitted` / `Monitor` + syslog `%CTS-6-RBACL_AUDIT`), przy jednoczesnym normalnym przepuszczaniu wszystkich pakietów — ujawniając nieznane porty aplikacji (`RPC`, `WMI`, `SMB`, `NFS`) przed ich zablokowaniem.'
        },
        {
          term: 'Pułapka asymetrycznego `SGT 0` na ścieżce powrotnej',
          detail:
            'Nawet jeśli `Corp_User (SGT 16) -> App_Server (SGT 30)` zezwala na TCP `443`, pakiety powrotne `SYN-ACK` z `App_Server` wymagają zezwolenia dla `(Src 30 -> Dst 16)`! Jeśli asymetryczny skok rdzenia/WAN zrywa `0x8909` lub gubi powiązanie SXP, ruch powrotny dociera jako `SGT 0 -> SGT 16` i jest po cichu odrzucany.'
        },
        {
          term: 'Ilościowa kolejność przełączania (najpierw blokady wysokiego zaufania)',
          detail:
            'Nigdy nie ustawiaj `Default (ANY -> ANY) = Deny IP` pierwszego dnia. Faza 1 egzekwuje jawne blokady dla komórek wysokiego ryzyka (`Guest -> Corp/OT = Deny`, `IoT_Cameras -> Corp_Users = Deny`) z `Default = Permit`; Faza 2 zaostrza `Corp -> PCI/OT` przez Monitor -> Enforce; Faza 3 ogranicza `SGT 0` dopiero po 30 dniach bez żadnego uprawnionego trafienia `SGT 0`.'
        },
        {
          term: 'Weryfikacja synchronizacji polityk między przełącznikami (`GenID` i `cts refresh policy`)',
          detail:
            'Przed zamknięciem okna zmian upewnij się, że każdy egzekwujący przełącznik Catalyst posiada dokładnie tę samą generację SGACL (`show cts role-based permissions` + `show cts environment-data`), eliminując sytuację nieaktualnych reguł z wygasłej pamięci podręcznej PAC.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w sprzęcie TrustSec **Monitor Mode** (`cts role-based monitor` lub przełącznik Monitor na komórce w ISE) rozwiązuje najtrudniejszy problem segmentacji brownfield: dowiedzenie *co przestanie działać* z pełną prędkością łącza bez przekazywania pakietów do CPU (punts) i bez ślepych punktów przechwytywania pakietów. Gdy liczniki `HW-Denied` pozostają równe `0` (lub liczniki Monitor pasują wyłącznie do znanych nieautoryzowanych skanów portów) przez dwa pełne cykle zamknięcia miesiąca biznesowego, architekt dysponuje twardym dowodem sprzętowym do przełączenia tej konkretnej komórki z `Monitor` na `Enforce`.',
        'Warunki wstępne: udokumentuj wszystkie podsieci usług współdzielonych (AD/DNS/DHCP/ISE/SIEM/Backup/Patching), potwierdź 100% sprawności `PAC` i `sgt-map` na każdym przełączniku egzekwującym oraz zapisz bazowe wartości `show cts role-based counters` przed włączeniem trybu Monitor Mode na docelowych komórkach.',
        'Ograniczenia platformy: unikaj włączania `log` na wysokowolumenowych wpisach `deny ip log` w SGACL na Catalyst 9200/9300 podczas aktywnego skanowania portów lub ataku robaka — logowanie trafień SGACL przekierowuje kopie/powiadomienia do CPU (`FED -> IOSd`), co może mocno obciążyć CPU (`system-cpp-police-acl-log`)! Ograniczaj tempo `logging` lub stosuj `log` wyłącznie na wąskich komórkach pilotażowych.',
        'Ostrzeżenie o ryzyku operacyjnym: przestawienie `Unknown (SGT 0)` -> `Corp` na `Deny IP`, gdy choćby JEDNA pula zdalnego koncentratora VPN, SVI oddziału SD-WAN lub adres DHCP helper pozostaje niezmapowany, po cichu blokuje zdalnych pracowników oraz odnowienia dzierżaw DHCP w całym kampusie.',
        'Deterministyczny rollback: utrzymuj w gotowości jednoklikowy skrypt/komórkę awaryjnego wycofania: przestaw nowo włączoną komórkę z powrotem na `Permit IP` (lub `Monitor`) w ISE i uruchom `cts refresh policy` (albo usuń `cts role-based enforcement` / `vlan-list` bezpośrednio na dotkniętych przełącznikach dla przywrócenia w ułamku sekundy).'
      ],
      cliTitles: [
        'Eliminacja Unknown-SGT w środowisku brownfield oraz etapowe przejście Monitor-to-Enforce',
        'Audyt liczników Monitor i wykrywanie infrastrukturalnych trafień `SGT 0 (Unknown)`'
      ],
      expected:
        'Simulated evidence: `show cts role-based counters` wskazuje `40 -> 16 HW-Monitor: 842`, nieszkodliwie wyłapując nieoczekiwany ruch IoT-do-Corp w trybie Monitor Mode, podczas gdy `0 -> 16 HW-Permitted: 1240` sygnalizuje pozostały ruch `SGT 0 (Unknown)`, który trzeba sklasyfikować przed zaostrzeniem reguły macierzy `Default`.',
      comparisonTable: {
        title: 'Bramki wdrożenia TrustSec: punkty kontrolne dojrzałości Fazy 1–3',
        headers: ['Etap wdrożenia', 'Stan macierzy', 'Kryterium przejścia etapu', 'Zabezpieczenie przed awarią'],
        rows: [
          ['Etap 1: Znakowanie i audyt infrastruktury', 'Wszystkie komórki `Permit IP`; `Default = Permit`', '100% AD/DNS/DHCP/VPN/Monitoring zmapowane; `0 -> *` zweryfikowane', 'Odrzucanie pakietów niemożliwe'],
          ['Etap 2: Komórki tylko w Monitor', 'Docelowe komórki (`IoT->Corp`, `User->PCI`) w **Monitor**', '14-dniowa obserwacja wykazuje w `HW-Monitor` WYŁĄCZNIE nieautoryzowane skany', '100% pakietów nadal przechodzi, podczas gdy sprzęt zlicza trafienia'],
          ['Etap 3: Selektywne Enforce', 'Komórki wysokiego ryzyka `Deny`/`SGACL`; `Default = Permit`', 'Zero zgłoszeń helpdesk po 48h wygrzewania na budynek', 'Przełącz pojedynczą komórkę na `Permit`/`Monitor` + `cts refresh policy`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełączenie `0 (Unknown) -> 16 (Employees)` z Permit na Deny natychmiast zrywa połączenia RDP do zdalnych oddziałów i odpytywanie SNMP',
          causes: [
            'Systemy monitoringu/zarządzania oddziałów lub podsieci SD-WAN brakowały w SXP/podsieciowym `sgt-map` na przełączniku egzekwującym, przez co pakiety docierały z `SGT 0`.',
            'Pośrednie łącze WAN/rdzenia zrywało `0x8909` CMD bez mostkowania przez SXP.'
          ],
          resolution: [
            'Natychmiast przywróć komórkę `0 -> 16` z powrotem na `Permit` (lub `Monitor`) i uruchom `cts refresh policy`.',
            'Przechwyć źródłowe adresy IP trafiające w `0 -> 16` za pomocą tymczasowego `deny ip log` w trybie Monitor Mode lub NetFlow/EPC, przypisz te uprawnione podsieci do `SGT 5 (Shared_Infra)` / `SGT 18` i zweryfikuj spadek trafień `0 -> 16` do zera.'
          ]
        },
        {
          symptom: 'Obciążenie CPU przełącznika gwałtownie rośnie w procesach `IOSd` / `FED` tuż po wdrożeniu `deny ip log` w ruchliwej komórce TrustSec SGACL',
          causes: [
            'Dodanie słowa kluczowego `log` zmusza układy ASIC do przekazywania kopii/powiadomień odrzuconych pakietów (np. głośnego ruchu rozgłoszeniowego/multicast lub aktywnego skanera) do CPU.',
            'Wysycenie domyślnego policera CoPP ACL-log.'
          ],
          resolution: [
            'Usuń `log` z szerokich wysokowolumenowych reguł przechwytujących `deny ip` w definicji ISE SGACL i polegaj na sprzętowych licznikach `show cts role-based counters` (`HW-Denied`) dla telemetrii.',
            'Wykonaj `cts refresh policy` i potwierdź normalizację w `show processes cpu platform sorted`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego audyt gotowości TrustSec MUSI wyeliminować `SGT 0 (Unknown)` w podsieciach infrastrukturalnych (AD, DNS, DHCP, NTP, pule VPN) PRZED włączeniem egzekwowania SGACL?',
          a: 'Każdy źródłowy lub docelowy adres IP pozbawiony dynamicznego, statycznego albo SXP powiązania SGT otrzymuje domyślnie `SGT 0 (Unknown)`. Jeśli inżynier zablokuje `0 -> Corp` lub zmieni regułę `Default` macierzy na `Deny`, gdy serwer DNS, przekaźnik DHCP albo podsieć VPN wciąż jest klasyfikowana jako `SGT 0`, TrustSec natychmiast wycina krytyczną płaszczyznę sterowania i ruch powrotny użytkowników.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób **Monitor Mode** w TrustSec (liczniki `HW-Monitor`) eliminuje zgadywanie przy wprowadzaniu restrykcyjnych reguł L4 `SGACL` w kampusie brownfield?',
          a: 'Monitor Mode pobiera i analizuje dokładnie tę samą regułę L3/L4 SGACL wewnątrz sprzętu UADP oraz podbija liczniki trafień `HW-Monitor` bez faktycznego odrzucania pakietów. Analiza trafień `HW-Monitor` przez 14–30 dni bezpiecznie ujawnia nieudokumentowane porty starszych aplikacji lub zapomniane hosty `SGT 0` przed przełączeniem blokowania na produkcję.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dodanie słowa kluczowego `log` do `deny ip log` w regule ISE SGACL może zdestabilizować płaszczyznę sterowania przełącznika Catalyst 9300 podczas wzmożonego hałasu w sieci?',
          a: 'Standardowe `deny ip` po cichu odrzuca pakiety z prędkością łącza wewnątrz układu UADP. Dodanie `log` nakazuje sprzętowi przekierowywać nagłówki pakietów/powiadomienia przez kolejkę CPU (`FED -> IOSd`) w celu wygenerowania komunikatów syslog `%CTS` — dlatego agresywny skaner lub burza rozgłoszeniowa mDNS może wysycić CPU przełącznika, jeśli nie unika się `log` w komórkach o dużym natężeniu ruchu.',
          difficulty: 'Principal'
        },
        {
          q: 'Pojedyncza reguła `Corp -> PCI` przepuszcza TCP `443`, lecz ruch powrotny z `PCI_Server` urywa się po przejściu łącza WAN bez obsługi CMD. Wyjaśnij asymetryczną awarię SGT.',
          a: 'Reguły SGACL oceniają OBA kierunki niezależnie na przełączniku egzekwującym: ruch wychodzący wymaga `(Src=Corp, Dst=PCI, TCP 443)`, a ruch powrotny wymaga `(Src=PCI, Dst=Corp)`. Jeśli łącze WAN bez CMD usuwa nagłówek `0x8909` CMD bez utrzymywania powiązania SXP dla `PCI_Server` na przełączniku kampusowym, ramki powrotne przychodzą jako `SGT 0 -> Corp` i zostają odrzucone przez macierz.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt Unknown SGT 0 i przejście z Monitor Mode do egzekwowania SGACL',
        objectives: [
          'Zweryfikować, że `cts role-based monitor all` podbija `HW-Monitor` bez odrzucania pakietów.',
          'Namierzyć i wyeliminować przepływ infrastrukturalny `SGT 0`, a następnie czysto przejść do egzekwowania.'
        ],
        steps: [
          'Włącz `cts role-based enforcement` + `cts role-based monitor all` na laboratoryjnym Catalyst 9300 i wyzeruj `cts role-based counters`.',
          'Wyślij ruch testowy z niezmapowanego serwera testowego (`SGT 0`) oraz hosta IoT (`SGT 40`) w kierunku `SGT 16`, potwierdzając wzrost `HW-Monitor` przy wciąż działającym pingu.',
          'Przypisz IP serwera testowego przez `cts role-based sgt-map <ip> sgt 5`, potwierdź ustanie trafień `0 -> 16`, wyłącz `monitor` i zweryfikuj, że `40 -> 16` czysto zwiększa teraz `HW-Denied`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 18. macsec-8021ae-mka-switch-to-switch
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'macsec-8021ae-mka-switch-to-switch',
    {
      title: '802.1AE MACsec та MKA (802.1X-2010): PSK комутатор-комутатор, ротація ключів та захист від повтору',
      designBrief:
        'Розгортайте шифрування Layer 2 на швидкості порту 802.1AE на аплінках Catalyst 9000 — проєктуючи безшовну ротацію ключів MKA PSK `key chain`, вибір Key Server, 64-бітну нумерацію пакетів `GCM-AES-XPN-256` на лінках 10G/25G/100G та налаштування вікна захисту від повтору (replay window).',
      overview:
        'IEEE **802.1AE MACsec** шифрує та захищає цілісність Ethernet-кадрів безпосередньо всередині кремнію PHY/ASIC комутатора на повній лінійній швидкості 10G/25G/100G/400G із субмікросекундною затримкою — що робить його ідеальним для кампусних аплінків, міжбудівних темних волокон і каналів Data Center Interconnect (`DCI`), де накладні витрати CPU на IPsec чи фрагментація тунелів неприйнятні. Супутній протокол **MKA (MACsec Key Agreement, IEEE 802.1X-2010)** обмінюється ключами поверх EtherType `0x888E` за допомогою Pre-Shared Keys (`CAK`/`CKN` у `key chain macsec` IOS-XE), обирає Key Server, автоматично ротує Secure Association Keys (`SAK`) до переповнення лічильника пакетів і забезпечує `replay-protection` — однак помилкове використання не-XPN 32-бітних шифрів на лінках 100G або відсутність перекриття термінів дії двох ключів викликає тихі втрати при ротації кожні 34 секунди або падіння лінка.',
      keyConcepts: [
        {
          term: 'Ієрархія CAK / CKN проти SAK (ключі шифрування площини даних)',
          detail:
            'Адміністратори налаштовують `key chain`, що містить 16-байтний (`128-бітний`) або 32-байтний (`256-бітний`) Connectivity Association Key (`CAK`) і шістнадцяткове імʼя Connectivity Association Key Name (`CKN`). MKA ніколи не шифрує трафік користувачів самим CAK! Натомість MKA виводить ефемерні **SAK** (Secure Association Keys) через AES-CMAC і завантажує їх в апаратуру PHY/ASIC.'
        },
        {
          term: 'Вибір Key Server (`key-server priority`) та безшовний перехід `AN` (0–3)',
          detail:
            'Обидва сусідні комутатори запускають MKA (`MKPDU` кожні 2s). Пір із **найменшим** значенням `key-server priority` (`0–255`, типово `16`; у разі рівності перемагає найменший SCI/MAC) стає Key Server, генерує активний `SAK` (`Association Number AN 0–3`) і чисто перемикається на наступний `AN` до вичерпання Packet Number (`PN`) без втрати жодного пакета.'
        },
        {
          term: 'Пастка переповнення 32-бітного `PN` проти **XPN (Extended Packet Numbering, 64-Bit)**',
          detail:
            'Стандартний 32-бітний `GCM-AES-128/256` вичерпує `2^32` кадрів (~4.29 млрд пакетів) за **~34 секунди** на повній швидкості 100G (`~148.8 Mpps`), змушуючи безперервно й гарячково ротувати SAK! Увімкнення **`GCM-AES-XPN-256`** (`802.1AEbw`) використовує 64-бітні номери пакетів (`2^64` кадрів), яким потрібні тисячоліття для переповнення при спокійній ротації `SAK` (`sak-rekey interval`).'
        },
        {
          term: 'Безшовна ротація PSK через двоключовий `key chain macsec`',
          detail:
            'НІКОЛИ не перезаписуйте єдиний `key 01` на місці на живому MACsec-лінку між комутаторами — це миттєво обірве MKA, поки ви переходите до віддаленого комутатора! Натомість додайте `key 02` (`send-lifetime` із перекриттям `accept-lifetime` ключа `key 01`), налаштуйте `key 02` на обох пірах, поки `key 01` лишається активним, і дозвольте MKA безшовно перейти на `key 02`!'
        },
        {
          term: '`replay-protection window-size` та `confidentiality-offset`',
          detail:
            '`replay-protection window-size 0` вимагає суворої черговості надходження (підходить для прямого темного волокна); канали з можливим переупорядкуванням (операторський DWDM/LAG/провайдер) потребують `window-size 64–1000+` для запобігання хибним відкиданням! `confidentiality-offset` (`0`, `30`, `50`) залишає перші `N` байтів після SecTAG незашифрованими, якщо проміжні сенсори/балансувальники читають IP-заголовки, водночас захищаючи цілісність усього кадру через ICV.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: на кадрі, зашифрованому 802.1AE, апаратура вставляє **16-байтний `SecTAG`** (`EtherType 0x88E5`, прапорці TCI/AN, Short Length, 32-бітний PN, опційний 8B SCI) одразу після Source MAC і додає **16-байтний `ICV`** (Integrity Check Value тег AES-GCM) у кінці корисного навантаження — додаючи **32 байти** дротових витрат (`1518 + 32 = 1550B` без тегу, `1554B` з 802.1Q). Оскільки `0x88E5` приховує внутрішні заголовки `0x0800`/TCP/UDP (при `confidentiality-offset 0`), пасивні прослуховувачі дроту та проміжні маршрутизатори бачать нуль даних, поки MKA обмінюється `MKPDU` кожні 2 секунди (тайм-аут утримання 6 секунд) для контролю живості.',
        'Передумови: підтвердьте ліцензування Network Advantage на обох комутаторах Catalyst, перевірте апаратну підтримку MACsec на конкретних фізичних портах (`show macsec post` / `show platform hardware ...`), узгодьте **точну шістнадцяткову довжину `CKN`** (парна кількість hex-цифр, однакова на обох комутаторах!) та **32-байтний (`64 hex-символи`) `CAK`** для AES-256 (`16B / 32 hex-символи` для AES-128), і забезпечте запас jumbo MTU (`>= 1554B`, рекомендовано `system mtu 9100`).',
        'Обмеження платформи: `C9200` підтримує `128-бітний` MACsec на аплінках/портах (перевіряйте SKU; `C9200L` часто позбавлений 256-бітного XPN); `C9300` (`UADP 2.0`) підтримує `128-бітний` на портах 1G і `256-бітний XPN` на певних модулях аплінку/SKU, тоді як `C9300X` (`UADP 2.0sec`) та `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) забезпечують повний **`GCM-AES-XPN-256`** на швидкості лінії 25G/100G/400G аплінків.',
        'Попередження про операційний ризик: налаштування `macsec` без урахування `must-secure` проти `should-secure` (`mka policy`) — або застосування невідповідного `CKN`/`CAK` на живому магістральному транку — миттєво блокує лінк при активному `macsec network-link` / `must-secure`, відрізаючи віддалений доступ до комутатора!',
        'Детермінований відкат: при ротації PSK через перекриті часи життя `key chain macsec` (`key 01` + `key 02`), якщо `key 02` не проходить перевірку на Peer B, подовження `send-lifetime`/`accept-lifetime` для `key 01` або видалення `key 02` чисто повертає MKA без переривання трафіку. Якщо нова активація MACsec заблокувала аплінк, `configure replace` через out-of-band консоль або страховий таймер `reload in 5` відновить відкрите просування.'
      ],
      cliTitles: [
        '802.1AE MACsec `XPN-256` комутатор-комутатор із безшовною ротацією двох ключів',
        'Перевірка Key Server MKA, активного набору шифрів SAK та апаратних лічильників MACsec'
      ],
      expected:
        'Simulated evidence: `show mka sessions interface TwentyFiveGigE1/0/1 detail` підтверджує `Status: SECURED`, `Key Server: YES`, безшовно ротований активний `CKN ...0002` та `SAK Cipher Suite: GCM-AES-XPN-256` в апаратурі Rx & Tx із вікном `replay-protection` `64`.',
      comparisonTable: {
        title: 'Набори шифрів MACsec та режими узгодження ключів на Catalyst 9000',
        headers: ['Шифр / функція', 'Довжина ключа та ширина PN', 'Макс. практична швидкість лінка', 'Операційне зауваження'],
        rows: [
          ['`GCM-AES-128`', '128-бітний ключ / 32-бітний PN', 'Лінки 1G / 10G', 'Переповнює PN за ~5.7 хв на 10G, ~34с на 100G'],
          ['`GCM-AES-256`', '256-бітний ключ / 32-бітний PN', 'Лінки 1G / 10G', 'Немає XPN; надмірна ротація SAK на 25G/40G/100G'],
          ['`GCM-AES-XPN-256`', '256-бітний ключ / 64-бітний XPN', 'Швидкість порту 25G / 100G / 400G', 'Обовʼязковий для швидкісних лінків; перевіряйте підтримку SKU портів C9200L/C9300'],
          ['`confidentiality-offset 0` проти `30/50`', '0B проти 30/50B відкритим текстом після SecTAG', 'Будь-який лінк MACsec', '`0` повністю шифрує заголовки L3/L4; `30/50` відкриває заголовки для ECMP/NetFlow']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія MKA застрягла в `PENDING` / `INIT` (`MACsec disabled` або лінк заблоковано під `must-secure`) після налаштування pre-shared ключів на обох Catalyst',
          causes: [
            'Розбіжність парної hex-довжини `CKN` або довжини `key-string` (`GCM-AES-256` вимагає 64-символьний hex `256-бітний` CAK у парі з `aes-256-cmac`; `128-бітний` використовує 32 hex-символи).',
            'Системний годинник комутатора (`show clock`) перебуває поза межами вікна `lifetime local`, заданого в `key chain macsec`!'
          ],
          resolution: [
            'Перевірте `show mka sessions` і `show key chain <name>` на обох пірах, щоб переконатися в статусі активного ключа (`valid now`) та ідентичних hex-рядках `CKN`.',
            'Перевірте синхронізацію NTP (`show ntp status`), щоб обидва комутатори узгоджено вважали термін дії ключа чинним.'
          ]
        },
        {
          symptom: '100G лінк MACsec через DWDM/операторський канал темного волокна чисто працює при малому навантаженні, а потім губить пакети під багатопотоковим навантаженням із ростом `InPktsLate`',
          causes: [
            '`replay-protection window-size` залишено в суворому `0`, хоча оптичний/QoS/LAG перекіс шляхів доставляє кадри з незначним переупорядкуванням.',
            'Або не-XPN шифр переповнював 32-бітний PN швидше, ніж MKA встигав ротувати SAK.'
          ],
          resolution: [
            'Перевірте `show macsec interface <if>` на предмет зростання лічильників `InPktsLate` / `InPktsNotValid`.',
            'Збільште `replay-protection window-size 64` (або `256` для багатошляхового DWDM) і примусово увімкніть `macsec-cipher-suite gcm-aes-xpn-256`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 25G, 100G та 400G аплінки Catalyst 9300X/9500 ЗАВЖДИ повинні використовувати `GCM-AES-XPN-256` замість стандартного `GCM-AES-256`?',
          a: 'Стандартний `GCM-AES-256` використовує 32-бітний Packet Number (`PN`), переповнюючи `4.29 мільярда` пакетів приблизно за ~34 секунди на повному 100G лінку (~8.5 секунд на 400G) і провокуючи безперервні гарячкові ротації SAK із ризиком вікон втрат. `GCM-AES-XPN-256` розширює PN до 64 бітів (`XPN`), усуваючи вичерпання PN на тисячоліття.',
          difficulty: 'Principal'
        },
        {
          q: 'Як ротувати pre-shared MACsec `CAK`/`CKN` на 100 продуктивних транках розподілу без розриву активних MKA-сесій?',
          a: 'За синхронізованих годинників (NTP) і узгоджених конфігурацій використовуйте перекриті вікна `lifetime local` усередині `key chain ... macsec`: спершу додайте `Key 02` із активним терміном, що перекриває `Key 01`, на обох пірах (поки `Key 01` лишається активним), підтвердьте прийняття `Key 02` через `show key chain`, дозвольте MKA безшовно оновити SAK на `Key 02` (за пріоритетом `send-lifetime`) і лише потім вилучіть `Key 01`. Якщо ж розбіжність часу вийде за вікно перекриття або `CKN` не збігається, MKA розірветься (і `must-secure` відкидатиме кадри до збіжності).',
          difficulty: 'Senior'
        },
        {
          q: 'Який компроміс між безпекою та видимістю створює вибір `confidentiality-offset 30` (або `50`) замість `0` на лінку 802.1AE MACsec?',
          a: '`confidentiality-offset 0` шифрує все одразу після 16-байтного SecTAG — повністю приховуючи заголовки IP і TCP/UDP від прослуховування дроту. Значення `offset 30` або `50` залишає внутрішні заголовки IP/L4 відкритими (щоб проміжні мережеві тапи або ECMP-маршрутизатори могли інспектувати L3/L4), водночас захищаючи весь кадр від підробки через 16-байтний AES-GCM `ICV`.',
          difficulty: 'Principal'
        },
        {
          q: 'У `show macsec interface`, коли слід підвищувати `replay-protection window-size` із `0` до `64` або `256`?',
          a: 'На прямому точковому одноволоконному кабелі кадри приходять у суворому порядку (`window-size 0`). Коли MACsec проходить через багатосмуговий транспорт оператора, оптичні шляхи захисту DWDM або черги пріоритетів QoS, де пакети можуть злегка змінювати порядок у польоті, `window-size 0` помилково відхиляє легітимні кадри як повтори `InPktsLate` — підвищення вікна до `64–256` толерує обмежений джитер без втрати захисту від повторів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова MACsec `XPN-256` комутатор-комутатор та безшовна ротація двох ключів PSK',
        objectives: [
          'Підняти транк `MKA SECURED` `GCM-AES-XPN-256` між двома комутаторами Catalyst 9000.',
          'Виконати перехід із `Key 01` на `Key 02` без жодної втрати ICMP-пакетів завдяки перекритим термінам дії.'
        ],
        steps: [
          'Налаштуйте `MACSEC_UPLINK_KC` (спочатку лише `Key 01`) + `MKA_CORE_XPN256` з обох боків тестового лінка 10G/25G та переконайтеся, що `show mka sessions` показує `Status: SECURED`.',
          'Запустіть безперервний пінг (`ping <peer> repeat 1000`), додайте `Key 02` із перекритим активним терміном спочатку на Peer B, потім на Peer A та спостерігайте перехід `CKN` до `...0002` у `show mka sessions detail` з `0` втрачених пінгів.',
          'Перевірте `show macsec interface`, підтвердивши зростання `Next PN` та `Replay protect: enabled (window size: 64)`.'
        ]
      }
    },
    {
      title: '802.1AE MACsec i MKA (802.1X-2010): PSK przełącznik-przełącznik, rotacja kluczy i ochrona przed powtórzeniami',
      designBrief:
        'Wdrażaj szyfrowanie warstwy 2 z pełną prędkością łącza 802.1AE na uplinkach Catalyst 9000 — projektując bezprzerwową rotację kluczy MKA PSK `key chain`, elekcję Key Server, 64-bitowe numerowanie pakietów `GCM-AES-XPN-256` na łączach 10G/25G/100G oraz strojenie okna replay protection.',
      overview:
        'IEEE **802.1AE MACsec** szyfruje i chroni integralność ramek Ethernet bezpośrednio w krzemie PHY/ASIC przełącznika z pełną prędkością linii 10G/25G/100G/400G przy submikrosekundowym opóźnieniu — idealnie sprawdzając się na kampusowych uplinkach, ciemnych włóknach między budynkami i łączach Data Center Interconnect (`DCI`), gdzie narzut CPU IPsec lub fragmentacja tuneli są niedopuszczalne. Towarzyszący protokół **MKA (MACsec Key Agreement, IEEE 802.1X-2010)** wymienia klucze w EtherType `0x888E` przy użyciu Pre-Shared Keys (`CAK`/`CKN` w `key chain macsec` IOS-XE), wybiera Key Server, automatycznie rotuje Secure Association Keys (`SAK`) przed przepełnieniem numerów pakietów i egzekwuje `replay-protection` — jednak użycie szyfrów 32-bitowych bez XPN na łączach 100G albo brak nakładających się czasów życia dwóch kluczy wywołuje ciche straty przy rotacji co 34 sekundy lub zerwanie łącza.',
      keyConcepts: [
        {
          term: 'Hierarchia CAK / CKN vs SAK (klucze szyfrowania płaszczyzny danych)',
          detail:
            'Administratorzy konfigurują `key chain` zawierający 16-bajtowy (`128-bitowy`) lub 32-bajtowy (`256-bitowy`) klucz Connectivity Association Key (`CAK`) oraz szesnastkową nazwę Connectivity Association Key Name (`CKN`). MKA nigdy nie szyfruje ruchu użytkowników samym CAK! Zamiast tego wyprowadza efemeryczne klucze **SAK** (Secure Association Keys) przez AES-CMAC i instaluje je w sprzęcie PHY/ASIC.'
        },
        {
          term: 'Elekcja Key Server (`key-server priority`) i bezszwowe przełączenie `AN` (0–3)',
          detail:
            'Oba sąsiednie przełączniki uruchamiają MKA (`MKPDU` co 2s). Sąsiad z **najniższą** wartością `key-server priority` (`0–255`, domyślnie `16`; remis rozstrzyga najniższy SCI/MAC) zostaje Key Serverem, generuje aktywny `SAK` (`Association Number AN 0–3`) i płynnie przechodzi na kolejny `AN` przed wyczerpaniem Packet Number (`PN`) bez utraty choćby jednego pakietu.'
        },
        {
          term: 'Pułapka przepełnienia 32-bitowego `PN` vs **XPN (Extended Packet Numbering, 64-Bit)**',
          detail:
            'Standardowy 32-bitowy `GCM-AES-128/256` przepełnia `2^32` ramek (~4.29 mld pakietów) w **~34 sekundy** przy pełnej prędkości 100G (`~148.8 Mpps`), wymuszając nieustanne gorączkowe rotacje SAK! Włączenie **`GCM-AES-XPN-256`** (`802.1AEbw`) wprowadza 64-bitowe numery pakietów (`2^64` ramek), wystarczające na tysiąclecia przy spokojnej rotacji `SAK` (`sak-rekey interval`).'
        },
        {
          term: 'Bezprzerwowa rotacja PSK przez dwukluczowy `key chain macsec`',
          detail:
            'NIGDY nie nadpisuj pojedynczego `key 01` w locie na działającym łączu MACsec między przełącznikami — zrywa to natychmiast MKA w drodze do zdalnego przełącznika! Zamiast tego dodaj `key 02` (`send-lifetime` nakładający się na `accept-lifetime` klucza `key 01`), skonfiguruj `key 02` po obu stronach, gdy `key 01` nadal działa, i pozwól MKA bezszwowo przejść na `key 02`!'
        },
        {
          term: '`replay-protection window-size` oraz `confidentiality-offset`',
          detail:
            '`replay-protection window-size 0` wymusza ściśle uporządkowane dostarczanie (dobre na pojedynczym ciemnym włóknie); ścieżki z możliwością zmiany kolejności (operatorskie DWDM/LAG/provider) wymagają `window-size 64–1000+`, aby uniknąć fałszywych odrzuceń! `confidentiality-offset` (`0`, `30`, `50`) pozostawia pierwsze `N` bajtów za SecTAG nieszyfrowane, jeśli pośrednie sondy/load balancery muszą czytać nagłówki IP, nadal chroniąc integralność całej ramki przez ICV.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w ramce zaszyfrowanej 802.1AE sprzęt wstawia **16-bajtowy `SecTAG`** (`EtherType 0x88E5`, flagi TCI/AN, Short Length, 32-bitowy PN, opcjonalne 8B SCI) tuż za Source MAC oraz dokleja **16-bajtowy `ICV`** (Integrity Check Value tag AES-GCM) na końcu ładunku — dodając **32 bajty** narzutu na przewodzie (`1518 + 32 = 1550B` bez taga, `1554B` z 802.1Q). Ponieważ `0x88E5` ukrywa wewnętrzne nagłówki `0x0800`/TCP/UDP (przy `confidentiality-offset 0`), pasywne sondy sieciowe i pośrednie routery widzą zero danych ładunku, podczas gdy MKA wymienia `MKPDU` co 2 sekundy (6-sekundowy hold timeout) dla kontroli żywotności.',
        'Warunki wstępne: potwierdź licencję Network Advantage na obu sąsiadach Catalyst, zweryfikuj sprzętową zdolność MACsec na konkretnych portach fizycznych (`show macsec post` / `show platform hardware ...`), uzgodnij **dokładną długość szesnastkową `CKN`** (parzysta liczba cyfr hex, identyczna na obu przełącznikach!) oraz **32-bajtowy (`64 znaki hex`) `CAK`** dla AES-256 (`16B / 32 znaki hex` dla AES-128) i zapewnij zapas jumbo MTU (`>= 1554B`, zalecane `system mtu 9100`).',
        'Ograniczenia platformy: `C9200` obsługuje `128-bitowy` MACsec na uplinkach/portach (sprawdź SKU; `C9200L` często nie ma 256-bitowego XPN); `C9300` (`UADP 2.0`) wspiera `128-bitowy` na portach 1G oraz `256-bitowy XPN` na wybranych modułach uplink/SKU, natomiast `C9300X` (`UADP 2.0sec`) oraz `C9500`/`C9600` (`UADP 3.0` / `Silicon One Q200`) dostarczają pełny **`GCM-AES-XPN-256`** z prędkością łącza na uplinkach 25G/100G/400G.',
        'Ostrzeżenie o ryzyku operacyjnym: skonfigurowanie `macsec` bez uwzględnienia różnic `must-secure` vs `should-secure` (`mka policy`) — lub wdrożenie niezgodnego `CKN`/`CAK` na aktywnym trunku rdzeniowym — natychmiast odcina łącze przy aktywnym `macsec network-link` / `must-secure`, blokując zdalny dostęp do przełącznika!',
        'Deterministyczny rollback: przy rotacji PSK poprzez nakładające się czasy życia `key chain macsec` (`key 01` + `key 02`), jeśli `key 02` zawiedzie walidację na Peer B, wydłużenie `send-lifetime`/`accept-lifetime` dla `key 01` lub usunięcie `key 02` czysto wycofuje MKA bez zrywania ruchu. Jeśli nowa aktywacja MACsec odetnie uplink, `configure replace` przez konsolę out-of-band albo zaplanowany bezpiecznik `reload in 5` przywróci ruch jawny.'
      ],
      cliTitles: [
        '802.1AE MACsec `XPN-256` przełącznik-przełącznik z bezprzerwową rotacją dwóch kluczy',
        'Weryfikacja Key Server MKA, aktywnego zestawu szyfrów SAK oraz liczników sprzętowych MACsec'
      ],
      expected:
        'Simulated evidence: `show mka sessions interface TwentyFiveGigE1/0/1 detail` potwierdza `Status: SECURED`, `Key Server: YES`, płynnie zrotowany aktywny `CKN ...0002` oraz `SAK Cipher Suite: GCM-AES-XPN-256` w sprzęcie Rx & Tx z oknem `replay-protection` równym `64`.',
      comparisonTable: {
        title: 'Zestawy szyfrów MACsec i tryby uzgadniania kluczy na Catalyst 9000',
        headers: ['Szyfr / funkcja', 'Długość klucza i szerokość PN', 'Maks. praktyczna prędkość łącza', 'Uwaga operacyjna'],
        rows: [
          ['`GCM-AES-128`', 'Klucz 128-bit / 32-bit PN', 'Łącza 1G / 10G', 'Przepełnia PN w ~5.7 min na 10G, ~34s na 100G'],
          ['`GCM-AES-256`', 'Klucz 256-bit / 32-bit PN', 'Łącza 1G / 10G', 'Brak XPN; nadmierna rotacja SAK na 25G/40G/100G'],
          ['`GCM-AES-XPN-256`', 'Klucz 256-bit / 64-bit XPN', 'Prędkość łącza 25G / 100G / 400G', 'Obowiązkowy na szybkich łączach; zweryfikuj obsługę SKU portów C9200L/C9300'],
          ['`confidentiality-offset 0` vs `30/50`', '0B vs 30/50B tekstem jawnym po SecTAG', 'Dowolne łącze MACsec', '`0` całkowicie szyfruje nagłówki L3/L4; `30/50` odsłania nagłówki dla ECMP/NetFlow']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja MKA pozostaje zablokowana w `PENDING` / `INIT` (`MACsec disabled` lub łącze zablokowane pod `must-secure`) po konfiguracji kluczy PSK na obu przełącznikach Catalyst',
          causes: [
            'Niezgodność parzystej długości hex `CKN` lub długości `key-string` (`GCM-AES-256` wymaga 64-znakowego hex `256-bitowego` CAK sparowanego z `aes-256-cmac`; `128-bitowy` używa 32 znaków hex).',
            'Zegar systemowy przełącznika (`show clock`) znajduje się poza oknem `lifetime local` skonfigurowanym w `key chain macsec`!'
          ],
          resolution: [
            'Sprawdź `show mka sessions` i `show key chain <name>` na obu sąsiadach, weryfikując aktywność klucza (`valid now`) oraz identyczne ciągi hex `CKN`.',
            'Zweryfikuj synchronizację NTP (`show ntp status`), aby oba przełączniki zgodnie uznawały ważność czasową klucza.'
          ]
        },
        {
          symptom: 'Łącze 100G MACsec na ciemnym włóknie DWDM/operatora działa czysto przy małym ruchu, po czym gubi pakiety przy dużym ruchu wielostrumieniowym ze wzrostem liczników `InPktsLate`',
          causes: [
            'Parametr `replay-protection window-size` pozostał na restrykcyjnym `0`, mimo że rozbieżności ścieżek optycznych/QoS/LAG dostarczają ramki lekko poza kolejnością.',
            'Lub szyfr bez XPN przekroczył 32-bitowy PN szybciej, niż MKA zdążyło zrotować klucze SAK.'
          ],
          resolution: [
            'Sprawdź `show macsec interface <if>` pod kątem rosnących liczników `InPktsLate` / `InPktsNotValid`.',
            'Zwiększ `replay-protection window-size 64` (lub `256` na wielościeżkowych DWDM) i wymuś `macsec-cipher-suite gcm-aes-xpn-256`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego uplinki 25G, 100G i 400G w Catalyst 9300X/9500 ZAWSZE muszą używać `GCM-AES-XPN-256` zamiast standardowego `GCM-AES-256`?',
          a: 'Standardowy `GCM-AES-256` korzysta z 32-bitowego Packet Number (`PN`), przepełniając `4.29 miliarda` pakietów w ~34 sekundy na pełnym łączu 100G (~8.5 sekundy przy 400G) i wymuszając nieustanne gorączkowe rotacje SAK grożące oknami strat. `GCM-AES-XPN-256` rozszerza PN do 64 bitów (`XPN`), eliminując wyczerpanie PN na tysiąclecia.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak przeprowadzić rotację klucza pre-shared MACsec `CAK`/`CKN` na 100 produkcyjnych trunkach dystrybucyjnych bez zrywania aktywnych sesji MKA?',
          a: 'Przy zsynchronizowanym czasie NTP i spójnych konfiguracjach wykorzystaj nakładające się okna `lifetime local` w `key chain ... macsec`: najpierw dodaj `Key 02` z oknem ważności nakładającym się na `Key 01` po obu stronach (gdy `Key 01` pozostaje aktywny), potwierdź akceptację `Key 02` w `show key chain`, pozwól MKA płynnie przełączyć klucz SAK na `Key 02` (pierwszeństwo `send-lifetime`) i dopiero potem wycofaj `Key 01`. Uwaga: rozjazd zegarów poza okno nakładania lub niezgodny `CKN` zerwie sesję MKA (`must-secure` zablokuje ruch do czasu ponownej negocjacji).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki kompromis między bezpieczeństwem a widocznością wprowadza ustawienie `confidentiality-offset 30` (lub `50`) zamiast `0` na łączu 802.1AE MACsec?',
          a: '`confidentiality-offset 0` szyfruje wszystko tuż za 16-bajtowym nagłówkiem SecTAG — całkowicie ukrywając nagłówki IP oraz TCP/UDP przed podsłuchem na kablu. Ustawienie `offset 30` lub `50` pozostawia wewnętrzne nagłówki IP/L4 niezaszyfrowane (dzięki czemu pośrednie sondy sieciowe lub routery ECMP mogą analizować L3/L4), jednocześnie chroniąc całą ramkę przed modyfikacją przez 16-bajtowy tag AES-GCM `ICV`.',
          difficulty: 'Principal'
        },
        {
          q: 'W `show macsec interface`, kiedy należy zwiększyć `replay-protection window-size` z `0` do `64` lub `256`?',
          a: 'Na bezpośrednim połączeniu punkt-punkt pojedynczym światłowodem ramki docierają ściśle po kolei (`window-size 0`). Gdy MACsec biegnie przez wieloliniowy transport operatorski, ścieżki protekcji optycznej DWDM lub kolejki priorytetowe QoS mogące nieznacznie przetasować pakiety w locie, `window-size 0` fałszywie odrzuca poprawne ramki jako powtórzenia `InPktsLate` — zwiększenie okna do `64–256` toleruje kontrolowany jitter bez utraty ochrony przed powtórzeniami.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zestawienie MACsec `XPN-256` przełącznik-przełącznik i bezprzerwowa rotacja dwóch kluczy PSK',
        objectives: [
          'Uruchomić trunk `MKA SECURED` `GCM-AES-XPN-256` pomiędzy dwoma przełącznikami Catalyst 9000.',
          'Przejść z `Key 01` na `Key 02` z zerową utratą pakietów ICMP dzięki nakładającym się czasom życia.'
        ],
        steps: [
          'Skonfiguruj `MACSEC_UPLINK_KC` (początkowo tylko `Key 01`) + `MKA_CORE_XPN256` po obu stronach łącza testowego 10G/25G i potwierdź w `show mka sessions` status `Status: SECURED`.',
          'Uruchom ciągły ping (`ping <peer> repeat 1000`), dodaj `Key 02` z nakładającym się aktywnym czasem ważności na Peer B, a następnie na Peer A i zaobserwuj w `show mka sessions detail` przejście `CKN` na `...0002` przy `0` utraconych pingów.',
          'Sprawdź `show macsec interface`, weryfikując rosnący `Next PN` oraz `Replay protect: enabled (window size: 64)`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 19. macsec-host-facing-eap-mka-ise
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'macsec-host-facing-eap-mka-ise',
    {
      title: 'Клієнтський MACsec (EAP-MKA): динамічне виведення CAK із ISE, відкат та сумісність суплікантів',
      designBrief:
        'Розгортайте без-PSK клієнтський 802.1AE MACsec за допомогою динамічного виведення ключів Cisco ISE EAP-MKA (`EAP-TLS`/`TEAP` -> `MSK` -> `CAK`/`CKN`), керуючи суплікантами Cisco Secure Client NAM / ОС, узгодженням ролі key-server та межами VoIP/резерву.',
      overview:
        'Керування статичними pre-shared ключами MACsec на 10,000 корпоративних ноутбуків операційно неможливе. **Клієнтський MACsec (`EAP-MKA` / Cisco `eEdge`)** повністю усуває статичні PSK, виводячи унікальні по-сесійні **CAK** і **CKN** безпосередньо з **Master Session Key (`MSK`) 802.1X**, згенерованого під час `EAP-TLS` або `TEAP` автентифікації з Cisco ISE! ISE передає виведений ключовий матеріал (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) всередині RADIUS `Access-Accept` разом із `Cisco-AVPair = "linksec-policy=..."`, дозволяючи комутатору Catalyst (який завжди виступає MKA **Key Server**) автоматично розгорнути зашифрований 802.1AE `SAK` для цієї конкретної робочої станції. Досконале володіння EAP-MKA між комутатором і хостом запобігає інверсії ролі key-server, несумісності драйверів супліканта та конфліктам `multi-auth` на багатоклієнтських портах.',
      keyConcepts: [
        {
          term: 'Динамічне виведення `CAK`/`CKN` із `MSK` (`RFC 5216` / `802.1X-2010`)',
          detail:
            'Після успішного `EAP-TLS` або `TEAP` і суплікант пристрою, і ISE володіють ідентичним 64-байтним ключовим матеріалом `MSK`. ISE передає половину комутатора (`MS-MPPE-Recv-Key`) + `EAP-Key-Name` всередині `Access-Accept`; комутатор і суплікант локально обчислюють тотожні `CAK` (`16/32B`) та `CKN` (`EAP Session ID`) без статичних PSK!'
        },
        {
          term: 'Обовʼязкова роль Key Server (`Комутатор = Key Server` через `key-server priority 0`)',
          detail:
            'У клієнтському EAP-MKA **комутатор доступу Catalyst ПОВИНЕН вигравати вибори Key Server** (`key-server priority 0` у `mka default-policy`)! Клієнтські супліканти на кшталт Cisco Secure Client NAM очікують отримання `SAK` від комутатора — якщо сторонній/помилковий суплікант виставить priority `0` і виграє Key Server, корпоративні ноутбуки отримають навʼязані зловмисником ключі або зірвуть MKA!'
        },
        {
          term: 'RADIUS-атрибути `LinkSec Policy` в ISE та узгодження шифрів',
          detail:
            'У Authorization Profile ISE -> Common Tasks -> **LinkSec** (або Advanced Attributes) ISE надсилає `Cisco-AVPair = "linksec-policy=must-secure"` (чи `should-secure` / `must-not-secure`) та `macsec-cipher-suite` (`GCM-AES-128` проти `GCM-AES-256`). Важливо: і `mka policy` комутатора, і мережева карта хоста повинні підтримувати обраний набір!'
        },
        {
          term: 'Сумісність суплікантів (Cisco Secure Client NAM проти нативних Windows/macOS)',
          detail:
            'Нативні `dot3svc` у Windows та `eapolclient` у macOS часто не мають універсальної підтримки MKA з коробки на різнорідних NIC ноутбуків; корпоративні інсталяції зазвичай розгортають **Cisco Secure Client NAM (Network Access Manager)** або сертифіковані вендорні MKA-драйвери разом із `EAP-TLS` / `TEAP`.'
        },
        {
          term: 'Заборона Multi-Host / `multi-auth` та некерованих хабів у клієнтському MACsec',
          detail:
            'Клієнтський порт 802.1AE термінує зашифрований канал MACsec точка-точка між PHY порту комутатора та однією автентифікованою NIC хоста! Ви НЕ МОЖЕТЕ підключити два ноутбуки за тупим міні-комутатором через окремі сесії EAP-MKA на одному порту — і памʼятайте, що проміжні VoIP-телефони ламають прямий хостовий MKA.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте повну часову шкалу пакетів `EAP-MKA`: (1) Ноутбук проходить `EAP-TLS`/`TEAP` проти ISE PSN (`dot1x`). (2) ISE повертає `Access-Accept`, що несе `Tunnel-Private-Group-ID` / `dACL` / `SGT`, `Cisco-AVPair = "linksec-policy=must-secure"`, а також зашифровані `MS-MPPE-Recv-Key` + `EAP-Key-Name`. (3) Комутатор Catalyst обчислює `CAK`/`CKN` і негайно надсилає `MKPDU` (`EtherType 0x888E`) до ноутбука з `Key Server Priority = 0`. (4) Суплікант NAM на ноутбуці виводить відповідні `CAK`/`CKN`, перевіряє `MKPDU`, отримує згенерований комутатором `SAK` та вмикає шифрування `802.1AE` в апаратурі NIC — усе це приблизно за ~200–500 мс після EAP-TLS.',
        'Передумови: активуйте ліцензію Network Advantage на комутаторах Catalyst 9300/9300X, підтвердьте апаратну підтримку клієнтського MACsec для конкретної моделі порту (уникайте `C9200L` для масового хостового MACsec!), переконайтеся, що Allowed Protocols в ISE дозволяє `EAP-TLS`/`TEAP` (ніколи не MAB або відкритий EAP-MD5), і налаштуйте `mka default-policy` із `key-server priority 0` до ввімкнення `linksec`.',
        'Обмеження платформи: Catalyst 9300 `UADP 2.0` підтримує `GCM-AES-128` (і `256` на окремих аплінках `C9300X` `UADP 2.0sec` / `9300`) для клієнтського `eEdge` MACsec; `C9300X` розширює повне `256-бітне` шифрування на всі низхідні порти mGig/мідь. Перевіряйте `maximum` одночасних хостових сесій MKA на ASIC комутатора (`show mka summary`) перед ввімкненням на 48-портових VDI-стендах із `multi-auth`.',
        'Попередження про операційний ризик: повернення `linksec-policy=must-secure` від ISE для ноутбука Windows/macOS, чий драйвер NIC або нативний суплікант не підтримує MKA, спричиняє тиху відмову звʼязності *навіть тоді, коли ISE показує зелену EAP-TLS автентифікацію* — бо комутатор відкидає всі відкриті кадри в очікуванні `MKPDU`, який ніколи не надійде.',
        'Детермінований відкат: перемкніть параметр LinkSec у Authorization Profile ISE з `must-secure` назад на `should-secure` або `must-not-secure` і виконайте `CoA Reauth` для уражених пристроїв (або `clear access-session interface <if>`), миттєво відновлюючи незашифрований 802.1X-звʼязок із збереженням безпеки EAP-TLS.'
      ],
      cliTitles: [
        'Глобальна політика та шаблон клієнтського EAP-MKA (`eEdge`) на Catalyst 9300',
        'Перевірка динамічної сесії MKA `EAP-Key-Name` від ISE та привʼязки шифру'
      ],
      expected:
        'Simulated evidence: `show mka sessions interface GigabitEthernet1/0/11 detail` підтверджує `MKA Mode: EAP (802.1X MSK Derived)`, `Key Server: YES (Priority 0)` і `Status: SECURED`, динамічно керовані поверненням `Cisco-AVPair: linksec-policy=must-secure` від ISE разом із EAP-TLS.',
      comparisonTable: {
        title: 'MACsec PSK комутатор-комутатор проти клієнтського EAP-MKA (ISE)',
        headers: ['Параметр', 'MACsec комутатор-комутатор (Static PSK)', 'Клієнтський EAP-MKA (`eEdge`)'],
        rows: [
          ['Джерело CAK/CKN', 'Статичний `key chain ... macsec` на обох пірах', 'Динамічно виводиться для кожної сесії з `MSK` `EAP-TLS`/`TEAP` в ISE'],
          ['Вибори Key Server', 'Найнижчий `key-server priority` (наприклад, `10` проти `20`)', 'Комутатор ПОВИНЕН примусово задавати `key-server priority 0` у `mka default-policy`'],
          ['Підтримувані методи автентифікації', 'Немає (лише MKA PSK) або `cts dot1x`', 'ЛИШЕ `802.1X` (`EAP-TLS`/`TEAP`) — нуль підтримки MAB!'],
          ['Допуск проміжних пристроїв', 'Потребує L2-прозорості на шляху оператора', 'Ламається за проміжними VoIP-телефонами або некерованими хабами']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EAP-TLS проходить на `Gi1/0/11` із `linksec-policy=must-secure`, але `show mka sessions` показує `Key Server: NO`, а `SAK` лишається `None` (трафік заблокований)',
          causes: [
            'Суплікант пристрою налаштовано з `key-server priority 0`, тоді як на комутаторі залишився стандартний `priority 16` (або вищий), через що пристрій виграв роль Key Server і зламав очікування ролей Cisco `eEdge`.',
            'Або невідповідність RADIUS shared secret пошкодила розшифрування `MS-MPPE-Recv-Key`!'
          ],
          resolution: [
            'Явно налаштуйте `key-server priority 0` усередині `mka default-policy` на комутаторі Catalyst, щоб комутатор завжди перемагав клієнтські пристрої в ролі Key Server.',
            'Перевірте збіг спільного секрету RADIUS (`MS-MPPE-Recv-Key` шифрується за допомогою RADIUS shared secret!).'
          ]
        },
        {
          symptom: 'Клієнтський MACsec відмовляє лише при налаштуванні `GCM-AES-256` на мідному порту `1G` Catalyst 9300 (`%MKA-3-UNSUPPORTED_CIPHER`)',
          causes: [
            'Старіші мідні порти `1G` на `C9300` (`UADP 2.0`) підтримують апаратні шифри `GCM-AES-128`, а не `GCM-AES-256` на всіх низхідних портах (тоді як `C9300X` `UADP 2.0sec` підтримує `256-бітний` шифр на портах доступу).',
            'Або драйвер NIC кінцевого пристрою підтримує лише `GCM-AES-128`.'
          ],
          resolution: [
            'Перевірте апаратні можливості шифрування платформи (`show macsec post` / datasheet) і задайте `macsec-cipher-suite gcm-aes-128` у `mka default-policy` для сумісності змішаних `C9300` та клієнтських NIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як клієнтський MACsec (`EAP-MKA`) шифрує тисячі ноутбуків без ручної ротації pre-shared ключів `CAK` на кожному порту комутатора?',
          a: 'Під час `EAP-TLS` або `TEAP` суплікант пристрою та Cisco ISE взаємно обчислюють унікальний 64-байтний Master Session Key (`MSK`). ISE безпечно передає частку комутатора (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) усередині RADIUS `Access-Accept`, дозволяючи комутатору Catalyst і супліканту ноутбука детерміновано вивести ідентичні по-сесійні `CAK`/`CKN` для MKA.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому налаштування `key-server priority 0` у `mka default-policy` є обовʼязковим контролем безпеки на клієнтських портах MACsec?',
          a: 'У MKA пір із найменшим числовим пріоритетом стає **Key Server** і генерує `SAK` для площини даних. На портах доступу комутатор Catalyst ПОВИНЕН бути Key Server (`priority 0`), щоб недовірений або несправний суплікант пристрою ніколи не перехопив контроль Key Server, не обрав слабкі/передбачувані SAK і не зламав очікування стану `eEdge`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому невідповідність спільного секрету RADIUS або проміжний RADIUS-проксі, що вирізає атрибути Microsoft MPPE (`MS-MPPE-Recv-Key`), ламають `EAP-MKA` навіть при успішному `EAP-TLS`?',
          a: '`MS-MPPE-Recv-Key` переносить зашифроване зерно `MSK` від ISE до комутатора всередині `Access-Accept` (зашифроване за допомогою RADIUS shared secret). Якщо проміжний проксі вирізає `MS-MPPE-Recv-Key` або не передає `EAP-Key-Name`, комутатор ніколи не отримує ключовий матеріал `CAK`, і MKA не може встановитися.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна запускати клієнтський `EAP-MKA` MACsec для пристрою, автентифікованого через `MAB`?',
          a: 'Ні. `MAB` надсилає лише MAC-адресу пристрою як імʼя користувача/пароль в одному RADIUS `Access-Request` без жодного узгодження EAP і без генерації Master Session Key (`MSK`). Без `MSK` динамічне виведення `CAK`/`CKN` неможливе — тому пристрої MAB завжди повинні отримувати `linksec-policy=must-not-secure` (або відкритий фолбек `should-secure`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка динамічного виведення ключів `EAP-MKA` з ISE та пріоритету Key-Server 0',
        objectives: [
          'Налаштувати `mka default-policy` (`key-server priority 0`, `gcm-aes-128`) і шаблон `TPL_HOST_EAP_MKA`.',
          'Перевірити `MKA Mode: EAP` та динамічне застосування `linksec-policy=must-secure` у `show mka sessions`.'
        ],
        steps: [
          'Застосуйте `mka default-policy` (`key-server priority 0`) та `TPL_HOST_EAP_MKA` (`should-secure`) на `Gi1/0/11`.',
          'Налаштуйте Authorization Profile в ISE, що повертає `linksec-policy=must-secure` для робочих станцій EAP-TLS із Cisco Secure Client NAM.',
          'Підключіть робочу станцію, перевірте `show mka sessions interface Gi1/0/11 detail`, переконавшись у `MKA Mode: EAP` та `Status: SECURED`, потім підключіть принтер MAB і підтвердьте чистий відкритий перехід через `must-not-secure`.'
        ]
      }
    },
    {
      title: 'MACsec po stronie hosta (EAP-MKA): dynamiczne wyprowadzanie CAK z ISE, fallback i interoperacyjność suplikantów',
      designBrief:
        'Wdrażaj szyfrowanie 802.1AE MACsec dla hostów bez statycznych PSK przy użyciu dynamicznego wyprowadzania kluczy Cisco ISE EAP-MKA (`EAP-TLS`/`TEAP` -> `MSK` -> `CAK`/`CKN`), zarządzając suplikantami Cisco Secure Client NAM / OS, rolą key-server oraz granicami VoIP/fallback.',
      overview:
        'Zarządzanie statycznymi kluczami współdzielonymi MACsec na 10,000 firmowych laptopów jest operacyjnie niemożliwe. **MACsec po stronie hosta (`EAP-MKA` / Cisco `eEdge`)** całkowicie eliminuje statyczne klucze PSK, wyprowadzając unikalny dla sesji klucz **CAK** i **CKN** bezpośrednio z **Master Session Key (`MSK`) 802.1X** wytworzonego podczas uwierzytelniania `EAP-TLS` lub `TEAP` z Cisco ISE! ISE przekazuje wyprowadzony materiał kluczowy (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) w pakiecie RADIUS `Access-Accept` obok `Cisco-AVPair = "linksec-policy=..."`, pozwalając przełącznikowi Catalyst (zawsze pełniącemu rolę MKA **Key Server**) automatycznie zestawić zaszyfrowany `SAK` 802.1AE dla tej pojedynczej stacji roboczej. Opanowanie EAP-MKA przełącznik-host zapobiega błędom odwrócenia roli key-server, niezgodnościom sterowników suplikantów oraz konfliktom trybu `multi-auth` na portach wielohostowych.',
      keyConcepts: [
        {
          term: 'Dynamiczne wyprowadzanie `CAK`/`CKN` z `MSK` (`RFC 5216` / `802.1X-2010`)',
          detail:
            'Po udanym uwierzytelnieniu `EAP-TLS` lub `TEAP` zarówno suplikant punktu końcowego, jak i ISE posiadają identyczny 64-bajtowy materiał klucza `MSK`. ISE przesyła połowę przełącznika (`MS-MPPE-Recv-Key`) + `EAP-Key-Name` wewnątrz `Access-Accept`; przełącznik oraz suplikant lokalnie wyliczają identyczne `CAK` (`16/32B`) i `CKN` (`EAP Session ID`) bez statycznych PSK!'
        },
        {
          term: 'Obowiązkowa rola Key Server (`Przełącznik = Key Server` przez `key-server priority 0`)',
          detail:
            'W EAP-MKA po stronie hosta **przełącznik dostępowy Catalyst MUSI wygrać elekcję Key Server** (`key-server priority 0` w `mka default-policy`)! Suplikanty takie jak Cisco Secure Client NAM oczekują dystrybucji klucza `SAK` przez przełącznik — gdyby nieuprawniony/źle skonfigurowany suplikant ustawił priorytet `0` i wygrał Key Server, laptopy korporacyjne mogłyby otrzymać klucze wybrane przez atakującego lub zerwać MKA!'
        },
        {
          term: 'Atrybuty RADIUS `LinkSec Policy` w ISE i negocjacja szyfrów',
          detail:
            'W sekcji ISE Authorization Profile -> Common Tasks -> **LinkSec** (lub Advanced Attributes) ISE wysyła `Cisco-AVPair = "linksec-policy=must-secure"` (albo `should-secure` / `must-not-secure`) oraz `macsec-cipher-suite` (`GCM-AES-128` vs `GCM-AES-256`). Uwaga: zarówno `mka policy` przełącznika, jak i karta sieciowa hosta muszą obsługiwać wybrany zestaw!'
        },
        {
          term: 'Kompatybilność suplikantów (Cisco Secure Client NAM vs natywny Windows/macOS)',
          detail:
            'Natywne usługi `dot3svc` w Windows i `eapolclient` w macOS często nie zapewniają uniwersalnego wsparcia MKA prosto po wyjęciu z pudełka na różnorodnych kartach NIC laptopów; wdrożenia korporacyjne zazwyczaj stosują **Cisco Secure Client NAM (Network Access Manager)** lub zweryfikowane sterowniki MKA producentów obok `EAP-TLS` / `TEAP`.'
        },
        {
          term: 'Zakaz Multi-Host / `multi-auth` i niezarządzanych hubów w MACsec dla hostów',
          detail:
            'Port 802.1AE dla hosta terminuje szyfrowany kanał MACsec punkt-punkt pomiędzy warstwą PHY portu przełącznika a pojedynczą uwierzytelnioną kartą NIC hosta! NIE MOŻNA podłączyć dwóch laptopów za prostym mini-switchem z osobnymi sesjami EAP-MKA na jednym porcie — pamiętaj też, że przelotowe telefony VoIP przerywają bezpośrednie MKA hosta.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź pełną oś czasu pakietów `EAP-MKA`: (1) Laptop kończy `EAP-TLS`/`TEAP` wobec ISE PSN (`dot1x`). (2) ISE zwraca `Access-Accept` niosący `Tunnel-Private-Group-ID` / `dACL` / `SGT`, `Cisco-AVPair = "linksec-policy=must-secure"` oraz zaszyfrowane `MS-MPPE-Recv-Key` + `EAP-Key-Name`. (3) Przełącznik Catalyst wyprowadza `CAK`/`CKN` i natychmiast wysyła `MKPDU` (`EtherType 0x888E`) do laptopa z `Key Server Priority = 0`. (4) Suplikant NAM laptopa wylicza pasujące `CAK`/`CKN`, weryfikuje `MKPDU`, odbiera wygenerowany przez przełącznik `SAK` i instaluje szyfrowanie `802.1AE` w sprzęcie NIC — całość w ~200–500 ms po EAP-TLS.',
        'Warunki wstępne: aktywuj licencję Network Advantage na przełącznikach Catalyst 9300/9300X, potwierdź sprzętową obsługę MACsec po stronie hosta dla danego modelu portu (unikaj `C9200L` dla szerokiego hostowego MACsec!), upewnij się, że Allowed Protocols w ISE dopuszcza `EAP-TLS`/`TEAP` (nigdy MAB ani jawnego EAP-MD5), i skonfiguruj `mka default-policy` z `key-server priority 0` przed włączeniem `linksec`.',
        'Ograniczenia platformy: Catalyst 9300 `UADP 2.0` obsługuje `GCM-AES-128` (oraz `256` na wybranych uplinkach `C9300X` `UADP 2.0sec` / `9300`) dla hostowego `eEdge` MACsec; `C9300X` rozszerza pełne `256-bitowe` szyfrowanie na wszystkie porty dostępowe mGig/miedziane. Zweryfikuj `maximum` jednoczesnych sesji hostowych MKA na układ ASIC przełącznika (`show mka summary`) przed włączeniem na 48-portowych wdrożeniach VDI `multi-auth`.',
        'Ostrzeżenie o ryzyku operacyjnym: zwrócenie przez ISE `linksec-policy=must-secure` dla laptopa Windows/macOS, którego sterownik NIC lub natywny suplikant nie obsługuje MKA, wywołuje cichy brak łączności *nawet mimo zielonego statusu uwierzytelnienia EAP-TLS w ISE* — ponieważ przełącznik odrzuca wszystkie ramki jawne, czekając na `MKPDU`, które nigdy nie nadejdzie.',
        'Deterministyczny rollback: zmień ustawienie LinkSec w ISE Authorization Profile z `must-secure` z powrotem na `should-secure` lub `must-not-secure` i wyślij `CoA Reauth` do dotkniętych punktów końcowych (lub `clear access-session interface <if>`), natychmiast przywracając nieszyfrowaną łączność 802.1X przy zachowaniu bezpieczeństwa EAP-TLS.'
      ],
      cliTitles: [
        'Globalna polityka i szablon hostowego EAP-MKA (`eEdge`) na Catalyst 9300',
        'Weryfikacja dynamicznej sesji MKA `EAP-Key-Name` z ISE i powiązania szyfru'
      ],
      expected:
        'Simulated evidence: `show mka sessions interface GigabitEthernet1/0/11 detail` potwierdza `MKA Mode: EAP (802.1X MSK Derived)`, `Key Server: YES (Priority 0)` i `Status: SECURED`, sterowane dynamicznie przez atrybut `Cisco-AVPair: linksec-policy=must-secure` zwrócony z ISE obok EAP-TLS.',
      comparisonTable: {
        title: 'MACsec PSK przełącznik-przełącznik vs EAP-MKA po stronie hosta (ISE)',
        headers: ['Cecha', 'MACsec przełącznik-przełącznik (Static PSK)', 'EAP-MKA po stronie hosta (`eEdge`)'],
        rows: [
          ['Źródło CAK/CKN', 'Statyczny `key chain ... macsec` po obu stronach', 'Dynamicznie wyprowadzane per sesja z `MSK` `EAP-TLS`/`TEAP` w ISE'],
          ['Elekcja Key Server', 'Najniższy `key-server priority` (np. `10` vs `20`)', 'Przełącznik MUSI wymuszać `key-server priority 0` w `mka default-policy`'],
          ['Obsługiwane metody uwierzytelniania', 'Brak (tylko MKA PSK) lub `cts dot1x`', 'WYŁĄCZNIE `802.1X` (`EAP-TLS`/`TEAP`) — zero wsparcia MAB!'],
          ['Tolerancja urządzeń przelotowych', 'Wymaga przezroczystości L2 na ścieżce operatorskiej', 'Przestaje działać za przelotowymi telefonami VoIP lub niezarządzanymi hubami']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EAP-TLS przechodzi na `Gi1/0/11` z `linksec-policy=must-secure`, lecz `show mka sessions` raportuje `Key Server: NO`, a `SAK` pozostaje `None` (ruch zablokowany)',
          causes: [
            'Suplikant punktu końcowego został skonfigurowany z `key-server priority 0`, podczas gdy przełącznik pozostawił domyślny `priority 16` (lub wyższy), przez co punkt końcowy wygrał rolę Key Server i złamał założenia ról Cisco `eEdge`.',
            'Alternatywnie niezgodność wspólnego sekretu RADIUS uszkodziła deszyfrowanie `MS-MPPE-Recv-Key`!'
          ],
          resolution: [
            'Jawnie skonfiguruj `key-server priority 0` wewnątrz `mka default-policy` na przełączniku Catalyst, aby przełącznik zawsze wygrywał rolę Key Server z punktami końcowymi.',
            'Zweryfikuj spójność wspólnego sekretu RADIUS (`MS-MPPE-Recv-Key` jest szyfrowany sekretem RADIUS!).'
          ]
        },
        {
          symptom: 'MACsec po stronie hosta zawodzi wyłącznie wtedy, gdy na miedzianym porcie `1G` przełącznika Catalyst 9300 skonfigurowano `GCM-AES-256` (`%MKA-3-UNSUPPORTED_CIPHER`)',
          causes: [
            'Starsze miedziane porty `1G` na `C9300` (`UADP 2.0`) obsługują sprzętowe szyfry `GCM-AES-128` zamiast `GCM-AES-256` na wszystkich portach dostępowych (podczas gdy `C9300X` `UADP 2.0sec` wspiera `256-bit` na portach dostępowych).',
            'Lub sterownik NIC punktu końcowego obsługuje wyłącznie `GCM-AES-128`.'
          ],
          resolution: [
            'Zweryfikuj możliwości szyfrowania platformy (`show macsec post` / datasheet) i ustaw `macsec-cipher-suite gcm-aes-128` w `mka default-policy` dla zgodności mieszanych `C9300` oraz kart NIC klientów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak hostowy MACsec (`EAP-MKA`) szyfruje tysiące laptopów bez ręcznej rotacji kluczy pre-shared `CAK` na każdym porcie przełącznika?',
          a: 'Podczas `EAP-TLS` lub `TEAP` suplikant punktu końcowego i Cisco ISE wspólnie wyprowadzają unikalny 64-bajtowy Master Session Key (`MSK`). ISE bezpiecznie przekazuje część przełącznika (`MS-MPPE-Recv-Key` + `EAP-Key-Name`) wewnątrz RADIUS `Access-Accept` — pozwalając zarówno przełącznikowi Catalyst, jak i suplikantowi laptopa deterministycznie wyliczyć identyczny per-sesyjny `CAK`/`CKN` dla MKA.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego skonfigurowanie `key-server priority 0` wewnątrz `mka default-policy` jest nienegocjowalnym wymogiem bezpieczeństwa na portach dostępowych z MACsec?',
          a: 'W MKA partner o najniższym priorytecie liczbowym wygrywa rolę **Key Server** i generuje `SAK` płaszczyzny danych. Na portach dostępowych przełącznik Catalyst MUSI być Key Serverem (`priority 0`), aby niezaufany lub wadliwy suplikant punktu końcowego nigdy nie przejął kontroli nad Key Serverem, nie narzucił słabych/przewidywalnych kluczy SAK i nie zepsuł maszyny stanów `eEdge`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego niezgodność wspólnego sekretu RADIUS lub pośrednie proxy RADIUS wycinające atrybuty Microsoft MPPE (`MS-MPPE-Recv-Key`) psują `EAP-MKA`, mimo że sam `EAP-TLS` kończy się sukcesem?',
          a: '`MS-MPPE-Recv-Key` przenosi zaszyfrowane ziarno `MSK` z ISE do przełącznika wewnątrz `Access-Accept` (zaszyfrowane wspólnym sekretem RADIUS). Jeśli pośrednie proxy usunie `MS-MPPE-Recv-Key` lub nie przekaże `EAP-Key-Name`, przełącznik nigdy nie otrzyma materiału klucza `CAK` i MKA nie zdoła się zestawić.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy można uruchomić hostowy `EAP-MKA` MACsec dla punktu końcowego uwierzytelnionego przez `MAB`?',
          a: 'Nie. `MAB` wysyła wyłącznie adres MAC urządzenia jako nazwę użytkownika/hasło w pojedynczym pakiecie RADIUS `Access-Request` bez żadnej negocjacji EAP i bez generowania Master Session Key (`MSK`). Bez `MSK` dynamiczne wyprowadzenie `CAK`/`CKN` jest niemożliwe — dlatego punkty końcowe MAB muszą zawsze otrzymywać `linksec-policy=must-not-secure` (lub jawny fallback `should-secure`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja dynamicznego wyprowadzania kluczy `EAP-MKA` z ISE i priorytetu Key-Server 0',
        objectives: [
          'Skonfigurować `mka default-policy` (`key-server priority 0`, `gcm-aes-128`) oraz `TPL_HOST_EAP_MKA`.',
          'Zweryfikować tryb `MKA Mode: EAP` i dynamiczne egzekwowanie `linksec-policy=must-secure` w `show mka sessions`.'
        ],
        steps: [
          'Zastosuj `mka default-policy` (`key-server priority 0`) oraz `TPL_HOST_EAP_MKA` (`should-secure`) na porcie `Gi1/0/11`.',
          'Skonfiguruj w ISE Authorization Profile zwracający `linksec-policy=must-secure` dla stacji roboczych EAP-TLS z uruchomionym Cisco Secure Client NAM.',
          'Podłącz stację roboczą, sprawdź `show mka sessions interface Gi1/0/11 detail` potwierdzając `MKA Mode: EAP` i `Status: SECURED`, a następnie podłącz drukarkę MAB i zweryfikuj czyste przejście w tryb jawny przez `must-not-secure`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 20. macsec-hardware-capability-wan-circuits
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'macsec-hardware-capability-wan-circuits',
    {
      title: 'Апаратна матриця MACsec/SGACL для Catalyst 9200/9300/9500/9600 та ліміти WAN-каналів',
      designBrief:
        'Запобігайте дорогим помилкам у специфікаціях BoM та простоям на темному волокні / Metro-E у WAN, зіставивши апаратні можливості MACsec і SGACL у Catalyst 9200, 9300/9300X та 9500/9600 із відкиданнями L2CP DMAC `01:80:C2:00:00:03` у операторських L2VPN, `dot1q-in-clear` та математикою 32-байтного SecTAG MTU.',
      overview:
        'Не всі комутатори Catalyst 9000 мають однаковий обсяг TCAM для TrustSec SGACL чи однаковий кремній 802.1AE MACsec — а ввімкнення MACsec поверх операторського каналу Metro-E / VPLS / QinQ у WAN працює принципово інакше, ніж на прямому темному волокні! З апаратного боку **Catalyst 9200/9200L** (`UADP 2.0 Mini`) має тісний Security ACL TCAM (`~1.5K–3K` записів) і обмежений 128-бітний MACsec порівняно з **Catalyst 9300/9300X** (`UADP 2.0/2.0sec`, що масштабується до `256-бітного XPN` + `5K–18K` TCAM) і **Catalyst 9500/9600** (`UADP 3.0` / `Silicon One Q200` із лінійним XPN-256 на 100G/400G і WAN `dot1q-in-clear`). На операторських L2-каналах стандартний MKA використовує зарезервований IEEE 802.1X PAE мультикастний DMAC `01:80:C2:00:00:03` (який провайдери Metro-E тихо відкидають як L2CP!) і ховає теги VLAN `0x8100` *всередину* зашифрованого пейлоаду, доки не налаштовані `macsec dot1q-in-clear 1` та альтернативні DMAC EAPoL.',
      keyConcepts: [
        {
          term: 'Розподіл можливостей Catalyst 9200 / 9200L проти 9300 / 9300X та 9500 / 9600',
          detail:
            '**C9200** (`UADP 2.0 Mini`, Network Advantage): `128-бітний` MACsec на окремих SKU (перевіряйте винятки `C9200L` / `C9200CX` — багатьом C9200L бракує `256-бітного XPN` і великого масштабу SGACL; `~1.5K–3K` Security ACL TCAM). **C9300** (`UADP 2.0`): `128-бітний` на доступах + `256-бітний` на аплінках (`C9300X` `UADP 2.0sec` додає повний `256-бітний XPN` на всіх портах mGig/аплінку + `5K–18K` TCAM). **C9500/C9600** (`UADP 3.0` / `Q200`): `100G/400G` `XPN-256`, WAN `dot1q-in-clear`, величезна місткість HBM/TCAM SGACL.'
        },
        {
          term: 'Пастка відкидання L2CP `01:80:C2:00:00:03` у операторських Metro-E / VPLS',
          detail:
            'IEEE 802.1X MKA надсилає кадри `MKPDU` на канально-локальну мультикастну MAC-адресу `01:80:C2:00:00:03`. Стандартні мости IEEE 802.1D/Q та операторські комутатори Metro-E UNI **ЗОБОВʼЯЗАНІ відкидати** `01:80:C2:00:00:00–0F` за замовчуванням, якщо не налаштовано тунелювання L2CP — або якщо в IOS-XE не задано нестандартну незарезервовану адресу призначення MKA EAPoL (наприклад, `eapol destination-address`), що вільно проходить крізь оператора!'
        },
        {
          term: '`macsec dot1q-in-clear 1` для операторського QinQ / маршрутизації VLAN-сабінтерфейсів',
          detail:
            'Типово MACsec шифрує внутрішній тег VLAN `802.1Q (0x8100)` усередині SecTAG (`EtherType 0x88E5`). При проходженні операторського каналу L2VPN/QinQ/E-NNI, що комутує або полісує трафік за вашим зовнішнім тегом S-VLAN/C-VLAN, оператор відкидає `0x88E5`! Налаштування `macsec dot1q-in-clear 1` залишає ОДИН заголовок `802.1Q` відкритим *перед* `SecTAG`, щоб операторські комутатори нормально просували VLAN, шифруючи L3-пейлоад!'
        },
        {
          term: '32-байтні накладні витрати SecTAG + ICV та підбір WAN L3 IP MTU',
          detail:
            'Додавання `16B SecTAG` + `16B ICV` (+ `4B` при `dot1q-in-clear`) додає **32–36 байтів** до кожного кадру. Якщо операторський Metro-E UNI жорстко обмежує L2 MTU на рівні `1518/1522B`, стандартні `1500B` IP-пакети (`1550–1554B` на дроті!) тихо губляться — вимагаючи або операторського jumbo MTU (`>= 1600B`), АБО зниження на інтерфейсі `ip mtu 1464` / `ip tcp adjust-mss 1424` на маршрутизованих WAN-кордонах Catalyst 9500!'
        },
        {
          term: 'Ліцензійний поріг: Network Advantage обовʼязковий для всіх моделей Cat9K',
          detail:
            'Як повноцінний **Cisco TrustSec (`SGT`/`SGACL`/`SXP`)**, так і **802.1AE MACsec / MKA** вимагають **Network Advantage** (плюс підписку Cisco DNA/Catalyst Advantage, де це застосовно) на Catalyst 9200, 9300, 9400, 9500 і 9600! Моделі з Network Essentials відмовляють або не мають підтримки в CLI.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: головні архітектори ніколи не припускають, що «Catalyst 9000 підтримує MACsec і TrustSec однаково скрізь». Потрібно перевірити чотири параметри для кожного SKU в BoM: (1) **Ліцензія** (`Network Advantage`), (2) **Шифр PHY/ASIC** (`128-бітний` проти `256-бітного XPN` — `C9200` проти `C9300` проти `C9300X`/`C9500`/`C9600X`), (3) **Security ACL TCAM** (`C9200` з `~1.5K–3K` не поглине щільні кампусні матриці SGACL + dACL), і (4) **Операторський WAN-фреймінг** (відкидання L2CP `01:80:C2:00:00:03` + `dot1q-in-clear 1` + `32B` SecTAG MTU).',
        'Передумови: перед замовленням оптики чи каналів для WAN MACsec між двома межами Catalyst 9500/9600 письмово підтвердіть у оператора, чи пропускає L2-канал кадри L2CP `01:80:C2:00:00:03` незмінними, чи пропускає `EtherType 0x88E5` + `802.1Q` (`dot1q-in-clear 1` при мультиплексуванні VLAN) та чи дозволяє кадри Ethernet L2 розміром `>= 1560B` (ідеально `9000B`).',
        'Обмеження платформи: `macsec dot1q-in-clear 1` та перевизначення призначення/EtherType MKA EAPoL (`eapol destination-address` у `mka policy`) підтримуються саме на WAN-орієнтованих платформах `Catalyst 9500`/`9600`/`8000`, а не на базових комутаторах доступу `C9200L`; аналогічно, `C9500X` / `C9600X-SUP-2` (`Silicon One Q200`) додає лінійне `400G` шифрування `GCM-AES-XPN-256` разом із гігантськими таблицями HBM/TCAM для SGACL.',
        'Попередження про операційний ризик: увімкнення `macsec` поверх `1500B` операторського каналу Metro-E без підвищення L2 MTU у провайдера або зниження `ip mtu` створює підступний частковий збій: малі пінги ICMP (`64B`) та keepalive MKA (`< 200B`) лишаються зеленими `UP/UP`, тоді як повнорозмірні потоки `1500B` TCP/HTTPS/баз даних тихо губляться як гіганти SecTAG на `1550B`!',
        'Детермінований відкат: тримайте заздалегідь перевірений альтернативний маршрутизований резервний VLAN без MACsec або резервний шлях IPsec; якщо операторська фільтрація L2CP ламає MKA або губляться кадри `1550B`, видаліть `macsec network-link` (або відступіть на `ip mtu 1460` + `tcp adjust-mss 1420`, якщо єдиним обмеженням був MTU) і перевірте точний розмір через `ping df-bit` перед повторним увімкненням.'
      ],
      cliTitles: [
        'Операторський WAN MACsec на Catalyst 9500/9600 (`dot1q-in-clear 1`, кастомний DMAC, захист MTU)',
        'Аудит можливостей MACsec платформи, лімітів TCAM та Path MTU операторського WAN'
      ],
      expected:
        'Simulated evidence: `show macsec summary` підтверджує роботу `TwentyFiveGigE1/0/2` із `GCM-AES-XPN-256` крізь операторський WAN, `show mka policy WAN_CARRIER_MACSEC` перевіряє `EAPoL Dest MAC: 0180.c200.000e` та `Replay Window Size: 256`, а `df-bit size 1464` доводить чистий path MTU.',
      comparisonTable: {
        title: 'Апаратна матриця MACsec та SGACL для Catalyst 9200 проти 9300/9300X та 9500/9600',
        headers: ['Сімейство платформ (Network Advantage)', 'Кремній ASIC', 'Стеля шифрів і швидкості MACsec', 'Security ACL / SGACL TCAM та функції WAN'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP 2.0 Mini', '`128-бітний` MACsec на окремих SKU (`C9200L` часто позбавлений `256-bit XPN` і повного масштабу портів)', '`~1.5K–3K` VMR TCAM — тримайте SGACL мінімальними; немає WAN `dot1q-in-clear`'],
          ['**Catalyst 9300 / 9300X**', 'UADP 2.0 / 2.0sec', '`C9300`: `128-бітний` доступ + `256-бітні` аплінки; `C9300X`: `256-bit XPN` на всіх портах + `100G`', '`~5K–18K` Security ACL TCAM (`sdm prefer`); робоча конячка кампусного доступу/хостів `eEdge`'],
          ['**Catalyst 9500 / 9500X**', 'UADP 3.0 / Silicon One Q200', '`256-bit XPN` на лінійній швидкості `40G/100G` (`9500X Q200` до `400G`)', 'Високомасштабне ядро SGACL/SXP (`64K+` на Q200); WAN `dot1q-in-clear` і кастомний DMAC'],
          ['**Catalyst 9600 / 9600X**', 'UADP 3.0 (`SUP-1`) / Q200 (`SUP-2`)', '`256-bit XPN` на лінійній швидкості `100G/400G` на лінійну карту/SUP', 'Шасійний масштаб ядра; величезний SXP/SGACL + сумісність з операторським WAN MACsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MACsec працює напряму в лабораторії між двома Catalyst 9500, але MKA відмовляється підніматися (`Status: INIT`) після переключення на операторський канал Metro-E',
          causes: [
            'Комутатор Metro-E провайдера відкидає типові кадри MKA `01:80:C2:00:00:03` як заблоковані протокольні BPDU L2CP.',
            'Або пропущено `dot1q-in-clear 1` на VLAN-тегованому операторському стику, через що комутатор провайдера відкидає теги, інкапсульовані всередині `0x88E5`.'
          ],
          resolution: [
            'Налаштуйте альтернативний незарезервований DMAC MKA (`eapol destination-address 0180.c200.000e` або `0100.0ccd.cdd0` за погодженням із оператором) на обох кінцях.',
            'Увімкніть `macsec dot1q-in-clear 1` при проходженні операторських тегованих VLAN-сабінтерфейсів і переконайтеся, що `show mka sessions` переходить у `SECURED`.'
          ]
        },
        {
          symptom: 'Після розгортання комутаторів Catalyst 9200L у наявному кампусі TrustSec/SGACL порти не можуть встановити `dACL`/`SGACL`, тоді як ідентичні конфігурації працюють у шафах Catalyst 9300',
          causes: [
            'Security ACL TCAM на UADP 2.0 Mini у Catalyst 9200L (`~1.5K`–`3K` записів) переповнився від поєднання `dACL` + багаторядкових SGACL, АБО `C9200L` працював із Network Essentials замість Network Advantage.',
            'Несумісний SKU `C9200L` не мав необхідного апаратного паритету функцій.'
          ],
          resolution: [
            'Виконайте `show version | include License` і `show platform hardware fed switch active fwd-asic resource tcam utilization` на C9200L.',
            'Утримуйте шафи C9200/9200L поза масивним East-West примусовим контролем SGACL (призначайте прості `dACL` або застосовуйте SGACL вище по потоку на C9300/C9500) та перевіряйте ліцензії Network Advantage до затвердження BoM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Головний Архітектор мусить зупинити відділ закупівель від підміни комутаторів на Catalyst `9200L` у шафі, спроєктованій під щільні TrustSec SGACL і клієнтський `256-bit XPN` MACsec?',
          a: 'Catalyst `9200L` використовує `UADP 2.0 Mini` із різко зменшеним Security ACL TCAM (`~1.5K–3K` записів VMR, спільних для dACL і SGACL), обмеженим `128-бітним` / аплінково-залежним MACsec замість універсального `256-bit XPN` на портах доступу/mGig, як у `C9300X` (`UADP 2.0sec`), і вимагає ліцензії `Network Advantage`. Підміна на `C9200L` зриває бюджети TCAM і вимоги до шифрів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому операторські канали Metro-E / VPLS зазвичай вбивають узгодження `802.1AE` MKA (`Status: INIT`), і які дві функції IOS-XE вирішують це на WAN-межах Catalyst 9500/9600?',
          a: 'Спрацьовують два операторські блокування: (1) провайдери Metro-E відкидають стандартний мультикастний DMAC MKA `01:80:C2:00:00:03` як заборонений трафік L2CP — виправляється кастомним `eapol destination-address` (наприклад, `0180.c200.000e`) у `mka policy`; та (2) оператори, яким потрібно інспектувати/комутувати ваш тег VLAN `802.1Q`, відкидають кадри, де MACsec шифрує заголовок `802.1Q` — виправляється через `macsec dot1q-in-clear 1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Скільки байтів накладних витрат додає `802.1AE MACsec` на дроті (із `dot1q-in-clear` і без нього), і що трапиться на суворому операторському каналі `1518/1522B`, якщо пропустити налаштування `ip mtu`?',
          a: 'MACsec додає **16-байтний `SecTAG`** + **16-байтний `ICV`** (`= 32 байти`, або `36 байтів` із `dot1q-in-clear 1`). На суворому L2-каналі `1518/1522B` `MKA` та малі пінги (`64B`) проходять, тоді як `1500B` IP-пакети розширюються до `1550–1554B` на дроті й тихо відкидаються — вимагаючи або операторського jumbo MTU (`>= 1600B`), або обмеження `ip mtu 1464` + `ip tcp adjust-mss 1424`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте `C9300` (`UADP 2.0`), `C9300X` (`UADP 2.0sec`) та `C9500X`/`C9600X` (`Silicon One Q200`) для високопродуктивної агрегації TrustSec + MACsec.',
          a: '`C9300` (`UADP 2.0`) забезпечує `128-бітний` MACsec на доступі та `~5K–18K` Security ACL TCAM; `C9300X` (`UADP 2.0sec`) оновлюється до апаратного `256-bit XPN` MACsec на mGig-доступі й `100G` аплінках; `C9500X`/`C9600X` (`Silicon One Q200`) надає `400G` лінійне шифрування `XPN-256`, операторський WAN `dot1q-in-clear` і незрівнянно більшу місткість HBM/TCAM політик для ядрового застосування SGACL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит апаратних можливостей Catalyst та налаштування WAN `dot1q-in-clear` MACsec',
        objectives: [
          'Перевірити апаратні можливості Security ACL TCAM і шифрів MACsec на різних рівнях платформ.',
          'Налаштувати `macsec dot1q-in-clear 1`, альтернативний EAPoL DMAC і `ip mtu 1464` на маршрутизованому сабінтерфейсі.'
        ],
        steps: [
          'Перевірте `show platform hardware fed switch active fwd-asic resource tcam utilization` і `show macsec summary`, щоб зафіксувати базову місткість TCAM та підтримку шифрів.',
          'Налаштуйте `WAN_CARRIER_MACSEC` із `eapol destination-address 0180.c200.000e` та `macsec dot1q-in-clear 1` на транковому сабінтерфейсі.',
          'Протестуйте `ping <remote-ip> df-bit size 1464` проти `1500` через імітований L2-комутатор із лімітом `1522B`, щоб довести 32–36-байтну межу MTU для SecTAG+ICV.'
        ]
      }
    },
    {
      title: 'Macierz sprzętowa MACsec/SGACL dla Catalyst 9200/9300/9500/9600 oraz limity łączy WAN',
      designBrief:
        'Unikaj kosztownych pomyłek w BoM oraz awarii na ciemnych włóknach i łączach Metro-E WAN, zestawiając możliwości krzemu MACsec i SGACL w Catalyst 9200, 9300/9300X oraz 9500/9600 z odrzutami L2CP DMAC `01:80:C2:00:00:03` w operatorskich L2VPN, `dot1q-in-clear` i matematyką 32-bajtowego narzutu SecTAG na MTU.',
      overview:
        'Nie wszystkie przełączniki Catalyst 9000 dzielą ten sam rozmiar TCAM dla TrustSec SGACL czy ten sam krzem 802.1AE MACsec — a uruchomienie MACsec przez operatorskie łącze Metro-E / VPLS / QinQ WAN działa fundamentalnie inaczej niż na bezpośrednim ciemnym włóknie! Po stronie sprzętowej **Catalyst 9200/9200L** (`UADP 2.0 Mini`) ma ciasny Security ACL TCAM (`~1.5K–3K` wpisów) oraz ograniczony 128-bitowy MACsec w porównaniu do **Catalyst 9300/9300X** (`UADP 2.0/2.0sec`, skalującego się do `256-bitowego XPN` + `5K–18K` TCAM) oraz **Catalyst 9500/9600** (`UADP 3.0` / `Silicon One Q200` z liniowym XPN-256 100G/400G i obsługą WAN `dot1q-in-clear`). Na operatorskich łączach L2 standardowe MKA używa zarezerwowanego adresu multicast IEEE 802.1X PAE DMAC `01:80:C2:00:00:03` (który operatorzy Metro-E po cichu odrzucają jako L2CP!) oraz ukrywa tagi VLAN `0x8100` *wewnątrz* szyfrowanego ładunku, dopóki nie skonfiguruje się `macsec dot1q-in-clear 1` i alternatywnych adresów DMAC EAPoL.',
      keyConcepts: [
        {
          term: 'Podział możliwości Catalyst 9200 / 9200L vs 9300 / 9300X vs 9500 / 9600',
          detail:
            '**C9200** (`UADP 2.0 Mini`, Network Advantage): `128-bitowy` MACsec na wybranych SKU (sprawdź wyjątki `C9200L` / `C9200CX` — wiele C9200L nie ma `256-bitowego XPN` ani dużej skali SGACL; `~1.5K–3K` Security ACL TCAM). **C9300** (`UADP 2.0`): `128-bitowy` na portach dostępu + `256-bitowy` na uplinkach (`C9300X` `UADP 2.0sec` dodaje pełne `256-bitowe XPN` na wszystkich portach mGig/uplink + `5K–18K` TCAM). **C9500/C9600** (`UADP 3.0` / `Q200`): `100G/400G` `XPN-256`, WAN `dot1q-in-clear`, olbrzymia pojemność HBM/TCAM SGACL.'
        },
        {
          term: 'Pułapka odrzucania L2CP `01:80:C2:00:00:03` w sieciach Metro-E / VPLS operatorów',
          detail:
            'IEEE 802.1X MKA wysyła ramki `MKPDU` na lokalny dla łącza adres multicast MAC `01:80:C2:00:00:03`. Standardowe mosty IEEE 802.1D/Q oraz operatorskie przełączniki Metro-E UNI **MUSZĄ odrzucać** zakres `01:80:C2:00:00:00–0F` domyślnie, o ile nie włączono tunelowania L2CP — lub o ile IOS-XE nie ustawi niestandardowego niezarezerwowanego adresu docelowego MKA EAPoL (np. `eapol destination-address`) przepuszczanego przez operatora!'
        },
        {
          term: '`macsec dot1q-in-clear 1` dla operatorskiego QinQ / routingu na podinterfejsach VLAN',
          detail:
            'Domyślnie MACsec szyfruje wewnętrzny tag VLAN `802.1Q (0x8100)` wewnątrz SecTAG (`EtherType 0x88E5`). Gdy ruch przechodzi przez operatorskie łącze L2VPN/QinQ/E-NNI przełączające lub kształtujące ruch na podstawie zewnętrznego tagu S-VLAN/C-VLAN, operator odrzuca `0x88E5`! Konfiguracja `macsec dot1q-in-clear 1` umieszcza JEDEN jawny nagłówek `802.1Q` *przed* `SecTAG`, dzięki czemu przełączniki operatora normalnie przekazują sieci VLAN, szyfrując warstwę L3!'
        },
        {
          term: '32-bajtowy narzut SecTAG + ICV i dobór WAN L3 IP MTU',
          detail:
            'Dodanie `16B SecTAG` + `16B ICV` (+ `4B` przy `dot1q-in-clear`) zwiększa każdą ramkę o **32–36 bajtów**. Jeśli operatorski Metro-E UNI sztywno ogranicza L2 MTU do `1518/1522B`, standardowe pakiety IP `1500B` (`1550–1554B` w przewodzie!) giną po cichu — wymagając albo operatorskiego jumbo MTU (`>= 1600B`), ALBO ograniczenia na interfejsie `ip mtu 1464` / `ip tcp adjust-mss 1424` na trasowanych granicach WAN Catalyst 9500!'
        },
        {
          term: 'Wymóg licencyjny: Network Advantage wymagane w całej rodzinie Cat9K',
          detail:
            'Zarówno pełny **Cisco TrustSec (`SGT`/`SGACL`/`SXP`)**, jak i **802.1AE MACsec / MKA** wymagają licencji **Network Advantage** (oraz subskrypcji Cisco DNA/Catalyst Advantage tam, gdzie ma zastosowanie) na Catalyst 9200, 9300, 9400, 9500 i 9600! Wersje Network Essentials zawodzą lub nie posiadają obsługi CLI.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: główni architekci nigdy nie zakładają, że „Catalyst 9000 obsługuje MACsec i TrustSec identycznie wszędzie”. Musisz zweryfikować cztery wymiary dla każdego SKU w BoM: (1) **Licencja** (`Network Advantage`), (2) **Szyfr PHY/ASIC** (`128-bit` vs `256-bit XPN` — `C9200` vs `C9300` vs `C9300X`/`C9500`/`C9600X`), (3) **Security ACL TCAM** (`C9200` z `~1.5K–3K` nie pomieści gęstych kampusowych macierzy SGACL + dACL) oraz (4) **Ramkowanie WAN operatora** (odrzuty L2CP `01:80:C2:00:00:03` + `dot1q-in-clear 1` + `32B` SecTAG MTU).',
        'Warunki wstępne: przed zamówieniem optyki lub łączy dla WAN MACsec pomiędzy dwiema granicami Catalyst 9500/9600 uzyskaj pisemne potwierdzenie od operatora, czy łącze L2 przepuszcza nienaruszone ramki L2CP `01:80:C2:00:00:03`, czy akceptuje `EtherType 0x88E5` + `802.1Q` (`dot1q-in-clear 1` przy multipleksacji VLAN) oraz czy obsługuje ramki Ethernet L2 o rozmiarze `>= 1560B` (najlepiej `9000B`).',
        'Ograniczenia platformy: `macsec dot1q-in-clear 1` oraz niestandardowe nadpisywanie docelowego MAC/EtherType MKA EAPoL (`eapol destination-address` w `mka policy`) są obsługiwane szczególnie na przystosowanych do WAN platformach `Catalyst 9500`/`9600`/`8000` zamiast podstawowych przełączników dostępowych `C9200L`; podobnie `C9500X` / `C9600X-SUP-2` (`Silicon One Q200`) wprowadza szyfrowanie liniowe `400G` `GCM-AES-XPN-256` wraz z ogromnymi tablicami HBM/TCAM dla SGACL.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `macsec` na `1500B` łączu operatorskim Metro-E bez podniesienia L2 MTU u dostawcy ani obniżenia `ip mtu` tworzy podstępną częściową awarię: małe pingi ICMP (`64B`) i keepalive MKA (`< 200B`) pozostają zielone `UP/UP`, podczas gdy pełne przepływy `1500B` TCP/HTTPS/baz danych giną po cichu jako giganty SecTAG o rozmiarze `1550B`!',
        'Deterministyczny rollback: utrzymuj wstępnie zweryfikowany alternatywny trasowany VLAN zapasowy bez MACsec lub ścieżkę awaryjną IPsec; jeśli filtrowanie L2CP operatora zrywa MKA lub giną ramki `1550B`, usuń `macsec network-link` (lub przejdź na `ip mtu 1460` + `tcp adjust-mss 1420`, gdy jedynym ograniczeniem było MTU) i zweryfikuj pełne rozmiary przez `ping df-bit` przed ponownym włączeniem.'
      ],
      cliTitles: [
        'Operatorski WAN MACsec na Catalyst 9500/9600 (`dot1q-in-clear 1`, własny DMAC, ochrona MTU)',
        'Audyt możliwości MACsec platformy, limitów TCAM i Path MTU łącza operatorskiego WAN'
      ],
      expected:
        'Simulated evidence: `show macsec summary` potwierdza działanie `TwentyFiveGigE1/0/2` z `GCM-AES-XPN-256` na łączu operatorskim WAN, `show mka policy WAN_CARRIER_MACSEC` weryfikuje `EAPoL Dest MAC: 0180.c200.000e` i `Replay Window Size: 256`, a `df-bit size 1464` dowodzi czystego path MTU.',
      comparisonTable: {
        title: 'Macierz sprzętowa MACsec i SGACL dla Catalyst 9200 vs 9300/9300X vs 9500/9600',
        headers: ['Rodzina platform (Network Advantage)', 'Układ ASIC', 'Sufit szyfrów i prędkości MACsec', 'Security ACL / SGACL TCAM oraz funkcje WAN'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP 2.0 Mini', '`128-bitowy` MACsec na wybranych SKU (`C9200L` często bez `256-bit XPN` i pełnej skali portów)', '`~1.5K–3K` VMR TCAM — utrzymuj minimalne SGACL; brak WAN `dot1q-in-clear`'],
          ['**Catalyst 9300 / 9300X**', 'UADP 2.0 / 2.0sec', '`C9300`: `128-bit` dostęp + `256-bit` uplinki; `C9300X`: `256-bit XPN` wszystkie porty + `100G`', '`~5K–18K` Security ACL TCAM (`sdm prefer`); podstawowy koń roboczy kampusu / hostowego `eEdge`'],
          ['**Catalyst 9500 / 9500X**', 'UADP 3.0 / Silicon One Q200', '`256-bit XPN` z pełną prędkością `40G/100G` (`9500X Q200` do `400G`)', 'Rdzeń wysokiej skali SGACL/SXP (`64K+` na Q200); WAN `dot1q-in-clear` i własny DMAC'],
          ['**Catalyst 9600 / 9600X**', 'UADP 3.0 (`SUP-1`) / Q200 (`SUP-2`)', '`256-bit XPN` z pełną prędkością `100G/400G` na kartę liniową/SUP', 'Skala szafowego rdzenia; ogromny SXP/SGACL + interoperacyjność z operatorskim WAN MACsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'MACsec działa bezpośrednio w laboratorium między dwoma Catalyst 9500, lecz MKA odmawia zestawienia (`Status: INIT`) po wpięciu na łącze operatorskie Metro-E',
          causes: [
            'Przełącznik Metro-E operatora odrzuca domyślne ramki MKA `01:80:C2:00:00:03` jako zablokowane protokoły L2CP BPDU.',
            'Lub pominięto `dot1q-in-clear 1` na styku tagowanym VLAN u operatora, przez co przełącznik dostawcy odrzuca tagi zamknięte w `0x88E5`.'
          ],
          resolution: [
            'Skonfiguruj alternatywny niezarezerwowany adres DMAC MKA (`eapol destination-address 0180.c200.000e` lub `0100.0ccd.cdd0` zgodnie z ustaleniami z operatorem) po obu stronach.',
            'Włącz `macsec dot1q-in-clear 1` przy przechodzeniu przez podinterfejsy VLAN obsługiwane przez operatora i zweryfikuj przejście `show mka sessions` do `SECURED`.'
          ]
        },
        {
          symptom: 'Po wdrożeniu przełączników Catalyst 9200L w istniejącym kampusie TrustSec/SGACL porty zgłaszają błędy instalacji `dACL`/`SGACL`, podczas gdy identyczne konfiguracje działają w szafach Catalyst 9300',
          causes: [
            'Pamięć Security ACL TCAM układu UADP 2.0 Mini w Catalyst 9200L (`~1.5K`–`3K` wpisów) przepełniła się od połączonych `dACL` + wieloliniowych SGACL LUB `C9200L` działał z licencją Network Essentials zamiast Network Advantage.',
            'Niekompatybilny model SKU `C9200L` nie posiadał wymaganej parytetu funkcji sprzętowych.'
          ],
          resolution: [
            'Wykonaj `show version | include License` i `show platform hardware fed switch active fwd-asic resource tcam utilization` na C9200L.',
            'Utrzymuj szafy C9200/9200L z dala od rozbudowanego egzekwowania SGACL East-West (stosuj proste `dACL` lub egzekwuj SGACL wyżej na C9300/C9500) i weryfikuj licencjonowanie Network Advantage przed zatwierdzeniem BoM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Główny Architekt musi powstrzymać dział zakupów przed podmianą przełączników na Catalyst `9200L` w szafie zaprojektowanej pod gęste TrustSec SGACL i hostowy `256-bit XPN` MACsec?',
          a: 'Catalyst `9200L` wykorzystuje `UADP 2.0 Mini` ze znacznie mniejszym Security ACL TCAM (`~1.5K–3K` wpisów VMR dzielonych między dACL i SGACL), ograniczonym `128-bitowym` / zależnym od uplinków MACsec zamiast powszechnego `256-bit XPN` na portach dostępowych/mGig jak w `C9300X` (`UADP 2.0sec`), oraz wymaga licencji `Network Advantage`. Podmiana na `C9200L` rujnuje budżety TCAM i wymagania szyfrowania.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego łącza operatorskie Metro-E / VPLS powszechnie przerywają negocjację `802.1AE` MKA (`Status: INIT`), i jakie dwie funkcje IOS-XE rozwiązują ten problem na granicach WAN Catalyst 9500/9600?',
          a: 'Występują dwie blokady u operatora: (1) dostawcy Metro-E odrzucają domyślny multicastowy DMAC MKA `01:80:C2:00:00:03` jako niedozwolony ruch L2CP — rozwiązuje to własny `eapol destination-address` (np. `0180.c200.000e`) w `mka policy`; oraz (2) operatorzy potrzebujący analizować/przełączać Twój tag VLAN `802.1Q` odrzucają ramki, w których MACsec szyfruje nagłówek `802.1Q` — rozwiązuje to `macsec dot1q-in-clear 1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Ile bajtów narzutu dodaje `802.1AE MACsec` w przewodzie (z `dot1q-in-clear` i bez niego), oraz co dzieje się na sztywnym łączu operatorskim `1518/1522B`, jeśli pominie się strojenie `ip mtu`?',
          a: 'MACsec dodaje **16-bajtowy `SecTAG`** + **16-bajtowy `ICV`** (`= 32 bajty`, lub `36 bajtów` z `dot1q-in-clear 1`). Na sztywnym łączu L2 `1518/1522B` ramki `MKA` i małe pingi (`64B`) przechodzą, podczas gdy pakiety IP `1500B` rosną do `1550–1554B` w przewodzie i giną po cichu — wymagając albo operatorskiego jumbo MTU (`>= 1600B`), albo ograniczenia `ip mtu 1464` + `ip tcp adjust-mss 1424`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj `C9300` (`UADP 2.0`), `C9300X` (`UADP 2.0sec`) oraz `C9500X`/`C9600X` (`Silicon One Q200`) dla wysokowydajnej agregacji TrustSec + MACsec.',
          a: '`C9300` (`UADP 2.0`) zapewnia `128-bitowy` MACsec dostępowy i `~5K–18K` Security ACL TCAM; `C9300X` (`UADP 2.0sec`) podnosi to do sprzętowego `256-bit XPN` MACsec na portach dostępowych mGig oraz uplinkach `100G`; `C9500X`/`C9600X` (`Silicon One Q200`) dostarcza szyfrowanie `XPN-256` z prędkością łącza `400G`, operatorski WAN `dot1q-in-clear` i wielokrotnie większą pojemność polityk HBM/TCAM dla rdzeniowego egzekwowania SGACL.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt możliwości sprzętowych Catalyst i konfiguracja WAN `dot1q-in-clear` MACsec',
        objectives: [
          'Zweryfikować możliwości sprzętowe Security ACL TCAM i szyfrów MACsec na różnych poziomach platform.',
          'Skonfigurować `macsec dot1q-in-clear 1`, alternatywny EAPoL DMAC i `ip mtu 1464` na trasowanym podinterfejsie.'
        ],
        steps: [
          'Sprawdź `show platform hardware fed switch active fwd-asic resource tcam utilization` oraz `show macsec summary`, aby zapisać bazową pojemność TCAM i obsługę szyfrów.',
          'Skonfiguruj `WAN_CARRIER_MACSEC` z `eapol destination-address 0180.c200.000e` i `macsec dot1q-in-clear 1` na trunkowym podinterfejsie.',
          'Przetestuj `ping <remote-ip> df-bit size 1464` vs `1500` przez symulowany przełącznik L2 z limitem `1522B`, aby udowodnić 32–36-bajtową granicę MTU dla SecTAG+ICV.'
        ]
      }
    }
  );
})();
