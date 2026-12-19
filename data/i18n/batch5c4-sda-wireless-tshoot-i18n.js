// Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Module 4 Localization (20 Topics)
// Subcategories: sda-wireless-industrial-ops (10 topics) & sda-troubleshooting-career (10 topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, protocol names, RFCs, IP addresses & acronyms in English.
// NEVER includes cliConfigs inside i18n overlays.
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

  ensureVendor('uk', 'cisco');
  ensureVendor('pl', 'cisco');

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'sda-enterprise-fabric-masterclass',
    {
      name: 'Cisco SD-Access: майстер-клас корпоративного фабричного кампусу',
      summary:
        'Промислова архітектура кампусної фабрики Cisco SD-Access: ролі вузлів, VN/SGT, багаторайонний транзит (multi-site), underlay IS-IS, LAN Automation, MTU 9100, BFD, multicast, безпека та глибокий пошук несправностей.'
    },
    {
      name: 'Cisco SD-Access: mistrzowski kurs korporacyjnego fabricu kampusowego',
      summary:
        'Produkcyjna architektura kampusowego fabricu Cisco SD-Access: role węzłów, VN/SGT, tranzyt multi-site, underlay IS-IS, LAN Automation, MTU 9100, BFD, multicast, bezpieczeństwo i zaawansowana diagnostyka.'
    }
  );

  regSub(
    'cisco',
    'sda-wireless-industrial-ops',
    {
      name: 'Fabric Wireless, промисловий OT/IT, оновлення та операції Day-2',
      summary:
        'Розділення control/data plane у Fabric Wireless, eWLC проти C9800 HA, механіка роумінгу, порівняння з FlexConnect, IE-3400 extended nodes, виробничий OT/IT за Purdue, оновлення SWIM, співіснування brownfield, Assurance/DR і життєвий цикл ліцензій.'
    },
    {
      name: 'Fabric Wireless, przemysłowy OT/IT, aktualizacje i operacje Day-2',
      summary:
        'Rozdział control/data plane w Fabric Wireless, eWLC vs C9800 HA, mechanika roamingu, porównanie z FlexConnect, IE-3400 extended nodes, przemysłowy OT/IT wg Purdue, aktualizacje SWIM, współistnienie brownfield, Assurance/DR oraz cykl życia licencji.'
    }
  );

  regSub(
    'cisco',
    'sda-troubleshooting-career',
    {
      name: 'Плейбуки тріажу SD-Access, керування інцидентами та карʼєрна майстерність',
      summary:
        'Системний тріаж фабрики від L1 до L7, онбординг кінцевих точок, silent host і застарілий map-cache, збої Border/Fusion, blackhole бездротових даних, втрати MTU/QoS, відкат P1 і post-mortem, захист на співбесідах, сторітелінг для керівництва та портфоліо на 50 сайтів.'
    },
    {
      name: 'Playbooki diagnostyki SD-Access, dowodzenie awariami i mistrzostwo kariery',
      summary:
        'Systematyczny triaż fabricu od L1 do L7, onboarding punktów końcowych, silent host i nieaktualny map-cache, awarie Border/Fusion, blackhole danych Wi-Fi, straty MTU/QoS, rollback P1 i post-mortem, obrona na rozmowach, storytelling dla zarządu oraz portfolio 50 lokalizacji.'
    }
  );

  // =========================================================================
  // 1. sda5c4-wlind-fabric-wireless-arch
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-fabric-wireless-arch',
    {
      title: 'Архітектура Fabric-Enabled Wireless: CAPWAP Control до WLC проти VXLAN Data до Fabric Edge',
      designBrief:
        'Спроєктуйте Cisco SD-Access Fabric-Enabled Wireless, розділивши сигналізацію CAPWAP control plane до Catalyst 9800 WLC і розподілену пересилку даних VXLAN-GPO на комутаторі Fabric Edge, усунувши вузьке місце центрального WLC зі збереженням єдиної політики SGT.',
      overview:
        'У класичній централізованій бездротовій мережі (Local Mode) кожен кадр бездротового клієнта проходить через тунель даних CAPWAP назад до WLC, створюючи hairpinning, вузькі місця продуктивності контролера та окремі правила VLAN/ACL. **Fabric-Enabled Wireless** чітко розділяє площини: **CAPWAP control (UDP 5246)** усе ще термінується на Catalyst 9800 WLC для керування AP, RRM та автентифікації клієнтів, тоді як **користувацькі дані** інкапсулюються безпосередньо з AP у **VXLAN-GPO (UDP 4789)** у напрямку безпосередньо підключеного вузла **Fabric Edge**. WLC реєструє бездротових клієнтів у SD-Access Control Plane через **LISP**, надаючи дротовим і бездротовим користувачам однакові Anycast Gateways, VN та політики SGT.',
      keyConcepts: [
        {
          term: 'Розділені площини Control і Data',
          detail: 'AP встановлюють DTLS-зашифрований тунель **CAPWAP control** (UDP 5246) до Fabric WLC (доступний у GRT underlay через `Loopback0`/Wireless Management Interface по IS-IS або Border handoff). Користувацький трафік ніколи не використовує CAPWAP data (UDP 5247); натомість AP загортає Ethernet-кадри клієнта у VXLAN-GPO прямо до локального комутатора Edge.'
        },
        {
          term: 'Реєстрація LISP Map-Server через WLC',
          detail: 'На відміну від дротових хостів, які виявляються через SISF на портах Edge, **бездротові клієнти реєструються в LISP Control Plane самим WLC** із використанням `Loopback0` комутатора Edge, до якого підключено AP, як RLOC. Це забезпечує безшовне відстеження хостів LISP та єдину політику.'
        },
        {
          term: 'Єдині дротові/бездротові VN і SGT',
          detail: 'Оскільки Fabric Edge декапсулює VXLAN-тунель AP усередині того самого контексту VRF/VN, що й дротові порти, бездротові клієнти потрапляють у той самий пул підмереж Anycast Gateway і передають призначений ISE **16-бітний SGT** у заголовку VXLAN-GPO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порт AP і онбординг у фабрику',
          detail: 'Коли Catalyst Center виявляє підтримувану точку доступу Catalyst 9100 на комутаторі Edge (через CDP/LLDP/802.1X/MAB), він поміщає AP в **INFRA_VN** (пул AP, узгоджений із global/underlay) і автоматично розгортає привʼязку VXLAN/LISP на Fabric Edge (`lisp mobility` і профіль `switchport` / `access-session`) для цього RLOC.'
        },
        {
          title: 'Проходження пакета: бездротовий клієнт → дротовий сервер',
          detail: '1) Клієнт `10.20.10.55` надсилає Wi-Fi кадр до AP `10.100.10.21`. 2) AP інкапсулює Ethernet-кадр у VXLAN (VNID для Corp_VN + SGT 10) до локального Edge `Loopback0` `10.100.0.11`. 3) Edge знімає VXLAN від AP, перевіряє LISP map-cache для сервера `198.51.100.40` і повторно інкапсулює у бік Internal Border RLOC `10.100.0.1`, зберігаючи SGT 10.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Fabric WLC **ПОВИНЕН** підтримувати безперебійну доступність control plane як до AP (UDP 5246), так і до всіх вузлів Fabric Control Plane (LISP UDP 4342). **MTU underlay має бути >= 9100** (або мінімальний розрахунковий розмір jumbo payload + оверхед) між AP, Edge та Border; AP за старими нефабричними комутаторами не можуть приєднатися до Fabric Mode без прямого підключення до Fabric Edge.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед переведенням будівлі кампусу з Local Mode/FlexConnect на Fabric Wireless збережіть старий SSID у нефабричному профілі WLAN, привʼязаному до класичного VLAN handoff. Якщо під час пілоту виникнуть аномалії VXLAN data plane, перепризначте AP на старий Policy Tag/Site Tag у Catalyst Center, щоб повернути тунелювання CAPWAP data за одне вікно обслуговування.'
        }
      ],
      cliTitles: [
        'Перевірка Control Plane та LISP на Catalyst 9800 Fabric WLC (Simulated evidence)',
        'Перевірка підключення AP і тунелю VXLAN на Fabric Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fabric control-plane summary` показує обидва вузли Control Plane у стані Registered/UP; `show wireless fabric client summary` привʼязує клієнта `10.20.10.55` до RLOC вузла Edge `10.100.0.11` із призначеним SGT; `show nve peers` на Edge підтверджує активну інкапсуляцію VXLAN до AP.',
      comparisonTable: {
        title: 'Класичний Local Mode проти Fabric-Enabled Wireless',
        headers: ['Атрибут', 'Класичний Local Mode', 'Fabric-Enabled Wireless'],
        rows: [
          ['Control Plane', 'CAPWAP (UDP 5246) до WLC', 'CAPWAP (UDP 5246) до Fabric WLC'],
          ['Data Plane', 'CAPWAP (UDP 5247) через hairpin на WLC', 'VXLAN-GPO (UDP 4789) AP → Fabric Edge'],
          ['Шлюз клієнта', 'VLAN/SVI рівня distribution біля WLC', 'Розподілений Anycast GW на кожному Edge'],
          ['Застосування політик', 'WLC ACL / центральний firewall', 'Єдині VN + вбудовані SGT/SGACL на Edge'],
          ['Вузьке місце WLC', 'Високе (весь трафік іде через WLC)', 'Мінімальне (лише control plane + LISP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP успішно приєднується до Catalyst 9800 WLC, але бездротові клієнти не отримують DHCP і не передають трафік',
          causes: [
            'WLC не зміг зіставити AP із правильним RLOC Fabric Edge (`show wireless fabric ap summary` показує відсутній або застарілий RLOC).',
            'AP підключено до нефабричного комутатора доступу або на порту Edge відсутня привʼязка VXLAN для `INFRA_VN`.'
          ],
          resolution: [
            'Перевірте `show cdp neighbors` на комутаторі Edge і підтвердьте, що порт AP застосовує шаблон авторизації Fabric AP в `INFRA_VN`.',
            'Перевірте реєстрацію LISP від WLC до CP (`show fabric control-plane summary`) та оновіть розташування AP, перезапустивши порт AP на Edge, якщо запис застарів.'
          ]
        },
        {
          symptom: 'Трафік схід–захід (wired-to-wireless) усередині однієї VN відкидається, тоді як інтернет працює',
          causes: [
            'Неправильно налаштовано multicast underlay або head-end replication для широкомовного ARP, або втрата MTU на VXLAN-кадрах між комутаторами Edge.',
            'Відсутній peer VXLAN AP-to-Edge або асиметрична класифікація SGT знімає тег на Border.'
          ],
          resolution: [
            'Виконайте ping між Edge із бітом DF (`ping 10.100.0.12 source Loopback0 size 8972 df-bit`), щоб виключити MTU blackhole.',
            'Переконайтеся, що `show lisp instance-id <IID> ipv4 map-cache` містить `/32` клієнта з RLOC відповідного Edge, і перевірте лічильники скидання SGACL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Fabric-Enabled Wireless залишає керування CAPWAP на WLC замість перенесення його на Fabric Edge?',
          a: 'B1-B2: Тому що WLC усе ще потрібно централізовано координувати радіоканали, образи AP і плавний роумінг між сотнями AP. Senior Detail: Перенесення RRM, TPC, DCA, автоматів стану клієнтів і кадрів керування 802.11 на кожен Edge зруйнувало б глобальну координацію RF. Збереження CAPWAP UDP 5246 на Catalyst 9800 із винесенням даних користувача у VXLAN UDP 4789 поєднує централізований RF-інтелект і розподілену пересилку на швидкості порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Хто реєструє клієнта Fabric Wireless у LISP Control Plane і який RLOC при цьому використовується?',
          a: 'B1-B2: WLC реєструє бездротового клієнта, використовуючи як точку виходу той комутатор, до якого підключено AP. Senior Detail: На відміну від дротових хостів, яких Edge реєструє через SISF, Fabric WLC виступає реєстратором LISP (UDP 4342) для бездротових клієнтів. Він публікує EID `/32` або `/128` клієнта з привʼязкою до **Loopback0 RLOC того Fabric Edge, до якого підключена AP**, разом із метаданими VN/IID і SGT.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться з клієнтом Fabric Wireless, якщо Catalyst 9800 WLC тимчасово стане недоступним?',
          a: 'B1-B2: Наявні клієнти втратять керувальні оновлення й зрештою відключаться після завершення таймерів CAPWAP, а нові клієнти не зможуть приєднатися. Senior Detail: Fabric Wireless — це **не** автономний FlexConnect; на AP немає незалежного рушія автентифікації без WLC. Тому High Availability (пара SSO на Catalyst 9800) і резервовані шляхи underlay до WLC є обовʼязковими вимогами проєкту.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому AP фабрики мають знаходитися в INFRA_VN, а не у звичайній користувацькій Virtual Network?',
          a: 'B1-B2: AP є мережевою інфраструктурою, тому їм потрібен прямий звʼязок із WLC і комутаторами Edge поза користувацькими VRF. Senior Detail: `INFRA_VN` відображається на **global routing table (GRT)** / пул, узгоджений з underlay на вузлах Fabric Edge, що дозволяє AP будувати тунелі VXLAN прямо до Loopback0 RLOC комутаторів Edge і тунелі CAPWAP control до WLC без витоку користувацьких VN в інфраструктурну маршрутизацію.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування розділених площин Control/Data для клієнта Fabric Wireless',
        objectives: [
          'Відрізнити керування CAPWAP (UDP 5246) від даних VXLAN (UDP 4789)',
          'Перевірити реєстрацію WLC → Control Plane і привʼязку RLOC на Edge'
        ],
        steps: [
          'Накресліть топологію з AP-1 (`10.100.10.21`), Edge-1 (`10.100.0.11`), CP (`10.100.0.2`), C9800 WLC (`10.100.0.50`) і Border (`10.100.0.1`).',
          'Позначте протокол, порт UDP, зовнішні IP джерела/призначення та VNID/SGT для: (a) AP Join, (b) автентифікації 802.1X клієнта, (c) HTTP-запиту клієнта до `198.51.100.40`.',
          'Складіть плейбук перевірки з 4 команд, що порівнює `show wireless fabric client summary` на WLC із `show lisp instance-id 4099 ipv4 server` на Edge.'
        ]
      }
    },
    {
      title: 'Architektura Fabric-Enabled Wireless: CAPWAP Control do WLC vs VXLAN Data do Fabric Edge',
      designBrief:
        'Zaprojektuj Cisco SD-Access Fabric-Enabled Wireless poprzez rozdzielenie sygnalizacji CAPWAP control plane do kontrolera Catalyst 9800 WLC od rozproszonego przekazywania danych VXLAN-GPO na przełączniku Fabric Edge, usuwając wąskie gardło centralnego WLC przy zachowaniu spójnej polityki SGT.',
      overview:
        'W klasycznej scentralizowanej sieci bezprzewodowej (Local Mode) każda ramka klienta Wi-Fi przechodzi tunelem danych CAPWAP z powrotem do WLC, powodując hairpinning, wąskie gardła wydajnościowe oraz osobne reguły VLAN/ACL. **Fabric-Enabled Wireless** czysto rozdziela płaszczyzny: **CAPWAP control (UDP 5246)** nadal kończy się na Catalyst 9800 WLC (zarządzanie AP, RRM i uwierzytelnianie klientów), natomiast **dane użytkownika** są enkapsulowane bezpośrednio z AP do **VXLAN-GPO (UDP 4789)** w stronę podłączonego węzła **Fabric Edge**. WLC rejestruje klientów bezprzewodowych w SD-Access Control Plane przez **LISP**, dając użytkownikom przewodowym i bezprzewodowym identyczne Anycast Gateways, VN oraz polityki SGT.',
      keyConcepts: [
        {
          term: 'Rozdział płaszczyzn Control i Data',
          detail: 'AP zestawiają szyfrowany DTLS tunel **CAPWAP control** (UDP 5246) do Fabric WLC (osiągalnego w GRT underlay przez `Loopback0`/Wireless Management Interface po IS-IS lub Border handoff). Ruch użytkownika nigdy nie używa CAPWAP data (UDP 5247); zamiast tego AP opakowuje ramki Ethernet klienta w VXLAN-GPO bezpośrednio do lokalnego przełącznika Edge.'
        },
        {
          term: 'Rejestracja LISP Map-Server przez WLC',
          detail: 'W przeciwieństwie do hostów przewodowych wykrywanych przez SISF na portach Edge, **klienci bezprzewodowi są rejestrowani w LISP Control Plane przez WLC** z użyciem `Loopback0` przełącznika Edge obsługującego AP jako RLOC. Zapewnia to spójne śledzenie hostów LISP i jednolitą politykę.'
        },
        {
          term: 'Jednolite przewodowe/bezprzewodowe VN i SGT',
          detail: 'Ponieważ Fabric Edge dekapsuluje tunel VXLAN od AP wewnątrz tego samego kontekstu VRF/VN co porty przewodowe, klienci bezprzewodowi trafiają do tej samej puli podsieci Anycast Gateway i przenoszą przydzielony przez ISE **16-bitowy SGT** w nagłówku VXLAN-GPO.'
        }
      ],
      architectureDetails: [
        {
          title: 'Port AP i onboarding w fabricu',
          detail: 'Gdy Catalyst Center wykryje obsługiwany punkt dostępowy Catalyst 9100 na przełączniku Edge (przez CDP/LLDP/802.1X/MAB), umieszcza AP w **INFRA_VN** (pula AP zgodna z global/underlay) i automatycznie wypycha powiązanie VXLAN/LISP na Fabric Edge (`lisp mobility` i profil `switchport` / `access-session`) dla danego RLOC.'
        },
        {
          title: 'Przebieg pakietu: klient Wi-Fi → serwer przewodowy',
          detail: '1) Klient `10.20.10.55` wysyła ramkę Wi-Fi do AP `10.100.10.21`. 2) AP enkapsuluje ramkę Ethernet w VXLAN (VNID dla Corp_VN + SGT 10) do lokalnego Edge `Loopback0` `10.100.0.11`. 3) Edge zdejmuje VXLAN od AP, sprawdza map-cache LISP dla serwera `198.51.100.40` i ponownie enkapsuluje w kierunku Internal Border RLOC `10.100.0.1`, zachowując SGT 10.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Fabric WLC **MUSI** zachować nieprzerwaną osiągalność control plane zarówno do AP (UDP 5246), jak i do wszystkich węzłów Fabric Control Plane (LISP UDP 4342). **MTU underlay musi wynosić >= 9100** (lub minimalny wyliczony rozmiar jumbo payload + narzut) między AP, Edge i Border; AP podłączone za starszymi przełącznikami spoza fabricu nie mogą dołączyć w Fabric Mode bez bezpośredniego wpięcia do Fabric Edge.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Przed konwersją budynku z Local Mode/FlexConnect na Fabric Wireless pozostaw stary SSID na profilu WLAN spoza fabricu zmapowanym do klasycznego VLAN handoff. Jeśli podczas pilotażu pojawią się anomalie w VXLAN data plane, przepisz AP do poprzedniego Policy Tag/Site Tag w Catalyst Center, aby przywrócić tunelowanie CAPWAP data w jednym oknie serwisowym.'
        }
      ],
      cliTitles: [
        'Weryfikacja Control Plane i LISP na Catalyst 9800 Fabric WLC (Simulated evidence)',
        'Sprawdzenie podłączenia AP i tunelu VXLAN na Fabric Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fabric control-plane summary` pokazuje oba węzły Control Plane jako Registered/UP; `show wireless fabric client summary` wiąże klienta `10.20.10.55` z RLOC węzła Edge `10.100.0.11` wraz z przypisanym SGT; `show nve peers` na Edge potwierdza aktywną enkapsulację VXLAN do AP.',
      comparisonTable: {
        title: 'Klasyczny Local Mode vs Fabric-Enabled Wireless',
        headers: ['Atrybut', 'Klasyczny Local Mode', 'Fabric-Enabled Wireless'],
        rows: [
          ['Control Plane', 'CAPWAP (UDP 5246) do WLC', 'CAPWAP (UDP 5246) do Fabric WLC'],
          ['Data Plane', 'CAPWAP (UDP 5247) przez hairpin do WLC', 'VXLAN-GPO (UDP 4789) AP → Fabric Edge'],
          ['Brama klienta', 'VLAN/SVI warstwy distribution przy WLC', 'Rozproszona Anycast GW na każdym Edge'],
          ['Egzekwowanie polityk', 'WLC ACL / centralny firewall', 'Jednolite VN + osadzone SGT/SGACL na Edge'],
          ['Wąskie gardło WLC', 'Wysokie (wszystkie bajty przechodzą przez WLC)', 'Minimalne (tylko control plane + LISP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP poprawnie dołącza do Catalyst 9800 WLC, ale klienci Wi-Fi nie dostają DHCP i nie przesyłają ruchu',
          causes: [
            'WLC nie zmapował AP do prawidłowego RLOC Fabric Edge (`show wireless fabric ap summary` pokazuje brakujący lub nieaktualny RLOC).',
            'AP podłączono do przełącznika spoza fabricu albo na porcie Edge brakuje powiązania VXLAN dla `INFRA_VN`.'
          ],
          resolution: [
            'Sprawdź `show cdp neighbors` na przełączniku Edge i potwierdź, że port AP korzysta z szablonu autoryzacji Fabric AP w `INFRA_VN`.',
            'Zweryfikuj rejestrację LISP między WLC a CP (`show fabric control-plane summary`) i odśwież lokalizację AP przez restart portu AP na Edge, jeśli wpis jest nieaktualny.'
          ]
        },
        {
          symptom: 'Ruch wschód–zachód (wired-to-wireless) wewnątrz tego samego VN jest odrzucany, podczas gdy internet działa',
          causes: [
            'Błędna konfiguracja multicast underlay lub head-end replication dla rozgłoszeniowego ARP albo utrata MTU na ramkach VXLAN między przełącznikami Edge.',
            'Brak peer VXLAN AP-to-Edge albo asymetryczna klasyfikacja SGT zdejmująca tag na Border.'
          ],
          resolution: [
            'Wykonaj ping między Edge z bitem DF (`ping 10.100.0.12 source Loopback0 size 8972 df-bit`), aby wykluczyć blackhole MTU.',
            'Potwierdź, że `show lisp instance-id <IID> ipv4 map-cache` zawiera `/32` klienta wskazujące na RLOC danego Edge oraz sprawdź liczniki odrzuceń SGACL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Fabric-Enabled Wireless pozostawia sterowanie CAPWAP na WLC zamiast przenosić je na Fabric Edge?',
          a: 'B1-B2: Ponieważ WLC nadal musi centralnie koordynować kanały radiowe, obrazy AP i płynny roaming między setkami AP. Senior Detail: Przeniesienie RRM, TPC, DCA, maszyn stanów klientów i ramek zarządzających 802.11 na każdy Edge zniszczyłoby globalną koordynację RF. Utrzymanie CAPWAP UDP 5246 na Catalyst 9800 z odciążeniem danych użytkownika do VXLAN UDP 4789 łączy centralną inteligencję RF z rozproszonym przekazywaniem line-rate.',
          difficulty: 'Senior'
        },
        {
          q: 'Kto rejestruje klienta Fabric Wireless w LISP Control Plane i jaki RLOC jest używany?',
          a: 'B1-B2: WLC rejestruje klienta bezprzewodowego, wskazując przełącznik, do którego wpięto AP, jako punkt wyjścia. Senior Detail: W przeciwieństwie do hostów przewodowych rejestrowanych przez Edge via SISF, Fabric WLC pełni rolę rejestratora LISP (UDP 4342) dla klientów Wi-Fi. Publikuje EID `/32` lub `/128` klienta zmapowany do **Loopback0 RLOC przełącznika Fabric Edge obsługującego AP** wraz z metadanymi VN/IID i SGT.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie z klientem Fabric Wireless, jeśli kontroler Catalyst 9800 WLC stanie się chwilowo nieosiągalny?',
          a: 'B1-B2: Połączeni klienci utracą aktualizacje sterowania i rozłączą się po wygaśnięciu timerów CAPWAP, a nowi klienci nie będą mogli dołączyć. Senior Detail: Fabric Wireless **nie** jest autonomicznym FlexConnect; AP nie ma lokalnego silnika uwierzytelniania przy niedostępnym WLC. Dlatego High Availability (para SSO Catalyst 9800) i redundantne ścieżki underlay do WLC są obowiązkowym wymogiem projektu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego punkty AP w fabricu muszą należeć do INFRA_VN, a nie do zwykłej sieci wirtualnej użytkowników?',
          a: 'B1-B2: AP są infrastrukturą sieciową, więc potrzebują bezpośredniej komunikacji z WLC i przełącznikami Edge poza VRF użytkowników. Senior Detail: `INFRA_VN` mapuje się do **global routing table (GRT)** / puli zgodnej z underlay na węzłach Fabric Edge, umożliwiając AP budowanie tuneli VXLAN bezpośrednio do Loopback0 RLOC przełączników Edge oraz tuneli CAPWAP control do WLC bez przecieku VN użytkowników do warstwy infrastruktury.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie rozdzielonych płaszczyzn Control/Data dla klienta Fabric Wireless',
        objectives: [
          'Odróżnić sterowanie CAPWAP (UDP 5246) od danych VXLAN (UDP 4789)',
          'Zweryfikować rejestrację WLC → Control Plane i powiązanie RLOC na Edge'
        ],
        steps: [
          'Narysuj topologię zawierającą AP-1 (`10.100.10.21`), Edge-1 (`10.100.0.11`), CP (`10.100.0.2`), C9800 WLC (`10.100.0.50`) i Border (`10.100.0.1`).',
          'Opisz protokół, port UDP, zewnętrzne IP źródłowe/docelowe oraz VNID/SGT dla: (a) AP Join, (b) uwierzytelniania 802.1X klienta, (c) żądania HTTP klienta do `198.51.100.40`.',
          'Przygotuj 4-komendowy playbook weryfikacji porównujący `show wireless fabric client summary` na WLC z `show lisp instance-id 4099 ipv4 server` na Edge.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. sda5c4-wlind-ewlc-vs-9800-ha
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-ewlc-vs-9800-ha',
    {
      title: 'Embedded Wireless Controller (eWLC) на Catalyst 9300 проти виділеної пари Catalyst 9800 HA',
      designBrief:
        'Оберіть між вбудованим контролером Embedded Wireless Controller (eWLC) на комутаторах Catalyst 9300 і виділеною парою Catalyst 9800-L/40/80 SSO HA з огляду на масштаб AP/клієнтів, радіус відмови, незалежність оновлень та обмеження Fabric-in-a-Box.',
      overview:
        'Cisco пропонує два основні форм-фактори контролерів для SD-Access Fabric Wireless: програмний контейнер **Embedded Wireless Controller (eWLC)**, вбудований безпосередньо в комутатори Catalyst 9300/9400/9500 (часто у філіях **Fabric-in-a-Box**), та **виділені аплайнси Catalyst 9800** (`9800-L`, `9800-40`, `9800-80` або `9800-CL`) у парах **Stateful Switchover (SSO) HA**. Неправильний вибір призводить до перевантаження CPU, спільних простоїв при оновленні комутатора й Wi-Fi або вичерпання лімітів масштабування.',
      keyConcepts: [
        {
          term: 'Звʼязаність eWLC і ліміти масштабування',
          detail: 'eWLC поділяє CPU/памʼять шасі комутатора та працює як **контейнер/сервіс у IOS-XE**. Типові ліміти Catalyst 9300 eWLC для філій становлять ~200 AP і ~4 000 клієнтів (перевіряйте точну матрицю сумісності релізу перед замовленням); **міжшасійна резервація SSO не підтримується** на окремому комутаторі (лише StackWise у межах стека).'
        },
        {
          term: 'Виділена пара Catalyst 9800 SSO HA',
          detail: 'Пара фізичних контролерів `9800-40/80` або `9800-L` використовує виділений **Redundancy Port (RP)** для дзеркалювання сесій CAPWAP, стану клієнтів і реєстрацій LISP між Active та Standby — забезпечуючи **субсекундний failover control plane** і підтримку до 6 000 AP / 64 000 клієнтів на `9800-80`.'
        },
        {
          term: 'Незалежність оновлень і доменів відмови',
          detail: 'З eWLC оновлення ОС комутатора одночасно оновлює (і перезавантажує) бездротовий контролер. Виділена пара C9800 HA дозволяє виконувати **ISSU / N+1 / SMU-патчі** бездротової мережі незалежно від вікон обслуговування комутаторів ядра та доступу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шаблон філії Fabric-in-a-Box (FIAB)',
          detail: 'Невеликі сайти (<200 AP, один стек IDF/MDF) часто обʼєднують Edge + CP + Border + eWLC в одному **стеку Catalyst 9300 StackWise-480**. Це прибирає потребу в окремому місці у стійці й зменшує вартість BOM — ідеально для ритейлу, віддалених офісів або малих клінік із прийнятними вікнами обслуговування одного стека.'
        },
        {
          title: 'Виділена пара для кампусу або заводу',
          detail: 'Штаб-квартири, лікарні та заводи 24x7 **ніколи** не повинні покладатися на одношасійний eWLC. Розгортайте **пару Catalyst 9800 SSO**, розподілену між двома фізично різними шафами агрегації (через виділене оптоволокно RP + лінк RMI), щоб збій живлення чи перезавантаження IOS-XE одного комутатора не поклали Wi-Fi на всьому майданчику.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'У парі C9800 HA SSO **обидва контролери мають працювати на ідентичних версіях IOS-XE, ліцензіях і апаратних SKU** (`9800-L-F` не можна обʼєднати з `9800-L-C`). Завжди налаштовуйте перевірку доступності шлюзу **Redundancy Management Interface (RMI)** (`chassis 1/2 priority` + dual-active detection), щоб запобігти split-brain.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час міграції з eWLC на виділену пару C9800 HA заздалегідь підготуйте пару C9800 у Catalyst Center для того самого або нового Fabric Site, перевірте реєстрацію LISP CP до перенесення AP та переводьте AP будівля за будівлею. Тримайте eWLC активним як резервний основний контролер, доки 100% AP не пропрацюють стабільно 48 годин.'
        }
      ],
      cliTitles: [
        'Перевірка стану HA SSO та RMI на виділеній парі Catalyst 9800 (Simulated evidence)',
        'Перевірка ресурсів та ємності Catalyst 9300 eWLC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на парі C9800 команда `show redundancy` повідомляє `STANDBY HOT` у режимі `sso` зі справною перевіркою шлюзу RMI; на C9300 eWLC завантаження CPU стабільно нижче 50% із великим запасом AP/клієнтів відносно матриці сумісності.',
      comparisonTable: {
        title: 'eWLC (Catalyst 9300) проти виділеної пари Catalyst 9800 HA',
        headers: ['Критерій', 'eWLC на стеку C9300', 'Виділений C9800-L HA', 'Виділений C9800-40/80 HA'],
        rows: [
          ['Макс. масштаб AP / клієнтів (типово)', 'До ~200 AP / 4 000 клієнтів*', 'До ~500 AP / 10 000 клієнтів*', 'До 2 000–6 000 AP / 32k–64k*'],
          ['Модель резервування', 'StackWise у межах одного стека', 'Міжшасійне SSO + RMI', 'Міжшасійне SSO + RMI + Dual PSU'],
          ['Звʼязок оновлень', 'Привʼязаний до reload IOS-XE комутатора', 'Незалежне (ISSU/rolling)', 'Незалежне (ISSU + SMU hitless)'],
          ['Найкращий сценарій', 'Мала філія / FIAB', 'Середній кампус (100–450 AP)', 'Велике HQ / завод 24x7 / лікарня']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пара C9800 HA переходить у split-brain (обидва шасі звітують як Active) після обриву волокна під час робіт',
          causes: [
            'Лінк Redundancy Port (RP) впав одночасно з відсутньою або недоступною перевіркою шлюзу RMI.',
            'Невідповідність VLAN/MTU на лінку RP спричинила періодичні втрати keepalive.'
          ],
          resolution: [
            'Перевірте фізичну оптику RP і переконайтеся, що IP RMI знаходяться в резервованій L3-доступній підмережі Wireless Management з увімкненим моніторингом шлюзу.',
            'Перезавантажте вторинне шасі лише після підтвердження стабільності лінка RP; збережіть `show redundancy switchover history` для аналізу першопричини.'
          ]
        },
        {
          symptom: 'Catalyst 9300 eWLC скидає реєстрації AP або сповільнює CLI у ранковий пік',
          causes: [
            'Кількість AP/клієнтів наблизилася до апаратної межі або високий шторм control plane (роумінг/повтори 802.1X) перевантажив CPU комутатора.',
            'Надмірний debug/опитування телеметрії, запущені одночасно на стеку FIAB.'
          ],
          resolution: [
            'Звірте `show processes cpu sorted` і лічильники масштабу Wi-Fi із матрицею сумісності Cisco SD-Access.',
            'Вимкніть зайві debug, оптимізуйте таймери 802.1X і заплануйте міграцію на виділену пару `9800-L` або `9800-40` HA, якщо тривале навантаження перевищує 70%.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли Embedded Wireless Controller (eWLC) на Catalyst 9300 є обґрунтованим архітектурним вибором?',
          a: 'B1-B2: Він добре підходить для невеликих філій із мінімальним бюджетом на залізо та малою кількістю AP. Senior Detail: Для філій **Fabric-in-a-Box (FIAB)** до ~100–150 AP (із запасом нижче лімітів релізу), допустимих коротких вікон обслуговування та браку місця в стійці eWLC знижує вартість BOM і спрощує кабелювання, надаючи всі функції Fabric Wireless.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому виробничі майданчики 24x7 майже завжди відмовляються від eWLC на користь виділеної пари Catalyst 9800 SSO?',
          a: 'B1-B2: Бо оновлення або перезавантаження комутатора одночасно кладе весь Wi-Fi на заводі. Senior Detail: Виділені C9800 відокремлюють збої control plane та життєвий цикл ОС бездротової мережі від комутації, забезпечують **субсекундний failover SSO** між різними шафами, підтримують безшовні SMU/ISSU для вразливостей Wi-Fi та дають значно більший запас CPU/памʼяті для інтенсивного роумінгу сканерів.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між лінком RP та інтерфейсом RMI у парі Catalyst 9800 HA?',
          a: 'B1-B2: RP синхронізує живий стан сесій напряму між двома пристроями, тоді як RMI перевіряє доступність і виконує перемикання керування. Senior Detail: **Redundancy Port (RP)** — це виділений прямий лінк, який синхронізує конфігурацію, тунелі CAPWAP і стан клієнтів для SSO. **Redundancy Management Interface (RMI)** використовує підмережу Wireless Management, забезпечує перевірку доступності шлюзу Active/Standby і запобігає split-brain, якщо впаде сам лише RP.',
          difficulty: 'Senior'
        },
        {
          q: 'Які типові помилки з ліцензіями або залізом зривають розгортання C9800 HA?',
          a: 'B1-B2: Обидва контролери мають бути точними апаратними копіями з однаковою версією ПЗ. Senior Detail: Інженери часто помилково намагаються спарити різні підмоделі (наприклад, мідний і оптичний `9800-L`), різні рівні патчів IOS-XE або забувають про паритет ліцензій **DNA/Network Advantage** для AP, необхідний для Fabric Wireless і HA SSO. Завжди перевіряйте PID і матрицю сумісності до прокладання кабелів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Сайзинг форм-фактора WLC для 3-рівневого портфоліо сайтів',
        objectives: [
          'Застосувати правила запасу за матрицею сумісності (<=70% макс. ємності)',
          'Розділити домени відмови для HQ, регіонального заводу й малої філії'
        ],
        steps: [
          'Для Site A (HQ: 1 400 AP / 22 000 клієнтів), Site B (завод: 280 AP / 2 500 сканерів, 24x7) і Site C (офіс продажів: 35 AP / 300 клієнтів) оберіть eWLC, `9800-L` або `9800-40/80`.',
          'Опишіть топологію резервування (StackWise проти фізичного SSO у різних шафах) та адресацію RP/RMI в синтетичному просторі RFC 1918.',
          'Обовʼязково зафіксуйте примітку, що цифри матриці (*) потрібно завжди звіряти з точною цільовою версією IOS-XE та Catalyst Center.'
        ]
      }
    },
    {
      title: 'Embedded Wireless Controller (eWLC) na Catalyst 9300 vs dedykowana para Catalyst 9800 HA',
      designBrief:
        'Dobierz między kontrolerem Embedded Wireless Controller (eWLC) na przełącznikach Catalyst 9300 a dedykowaną parą Catalyst 9800-L/40/80 SSO HA na podstawie skali AP/klientów, promienia awarii, niezależności aktualizacji oraz ograniczeń Fabric-in-a-Box.',
      overview:
        'Cisco oferuje dwie główne formy kontrolerów dla SD-Access Fabric Wireless: kontener programowy **Embedded Wireless Controller (eWLC)** zintegrowany bezpośrednio w przełącznikach Catalyst 9300/9400/9500 (często w oddziałach **Fabric-in-a-Box**) oraz **dedykowane urządzenia Catalyst 9800** (`9800-L`, `9800-40`, `9800-80` lub `9800-CL`) wdrażane w parach **Stateful Switchover (SSO) HA**. Błędny wybór prowadzi do przeciążenia CPU, sprzężonych przestojów aktualizacji lub przekroczenia limitów skali.',
      keyConcepts: [
        {
          term: 'Sprzężenie eWLC i limity skali',
          detail: 'eWLC współdzieli CPU/pamięć obudowy przełącznika i działa jako **kontener/usługa w IOS-XE**. Typowe limity oddziałowe Catalyst 9300 eWLC to ~200 AP i ~4 000 klientów (przed zamówieniem zweryfikuj dokładną macierz zgodności wydania); **brak obsługi międzyobudowowego SSO** na pojedynczym przełączniku (wyłącznie StackWise w ramach stosu).'
        },
        {
          term: 'Dedykowana para Catalyst 9800 SSO HA',
          detail: 'Para fizycznych kontrolerów `9800-40/80` lub `9800-L` wykorzystuje dedykowany **Redundancy Port (RP)** do replikacji sesji CAPWAP, stanu klientów i rejestracji LISP między Active i Standby — osiągając **subsekundowy failover control plane** oraz skalę do 6 000 AP / 64 000 klientów na `9800-80`.'
        },
        {
          term: 'Niezależność aktualizacji i domen awarii',
          detail: 'W przypadku eWLC aktualizacja systemu przełącznika jednocześnie aktualizuje (i restartuje) kontroler bezprzewodowy. Dedykowana para C9800 HA umożliwia **ISSU / N+1 / łaty SMU** dla sieci bezprzewodowej niezależnie od okien serwisowych przełączników core/edge.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wzorzec oddziału Fabric-in-a-Box (FIAB)',
          detail: 'Małe lokalizacje (<200 AP, pojedynczy stos IDF/MDF) często łączą Edge + CP + Border + eWLC na jednym **stosie Catalyst 9300 StackWise-480**. Eliminuje to dodatkowe miejsce w szafie rack i obniża koszt BOM — idealnie dla handlu detalicznego, biur zdalnych lub małych klinik akceptujących okna serwisowe jednego stosu.'
        },
        {
          title: 'Dedykowana para dla kampusu lub fabryki',
          detail: 'Centralne siedziby, szpitale i fabryki 24x7 **nigdy** nie powinny opierać się na jednoobudowowym eWLC. Wdróż **parę Catalyst 9800 SSO** rozłożoną między dwie fizycznie odseparowane szafy agregacyjne (dedykowany światłowód RP + łącze RMI), aby awaria zasilania lub reload IOS-XE jednego przełącznika nie wyłączyły Wi-Fi w całej lokalizacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'W parze C9800 HA SSO **oba kontrolery muszą działać na identycznej wersji IOS-XE, licencjach i SKU sprzętowych** (`9800-L-F` nie połączy się z `9800-L-C`). Zawsze konfiguruj kontrolę osiągalności bramy **Redundancy Management Interface (RMI)** (`chassis 1/2 priority` + dual-active detection), aby uniknąć split-brain.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Podczas migracji z eWLC do dedykowanej pary C9800 HA przygotuj parę C9800 w Catalyst Center w tym samym lub nowym Fabric Site, zweryfikuj rejestrację LISP CP przed przeniesieniem AP i przenoś AP budynek po budynku. Zachowaj eWLC jako zapasowy kontroler podstawowy przez 48 godzin stabilnej pracy 100% AP.'
        }
      ],
      cliTitles: [
        'Sprawdzenie stanu HA SSO i RMI na dedykowanej parze Catalyst 9800 (Simulated evidence)',
        'Sprawdzenie zasobów i pojemności Catalyst 9300 eWLC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na parze C9800 `show redundancy` zwraca `STANDBY HOT` w trybie `sso` z poprawnym testem bramy RMI; na C9300 eWLC obciążenie CPU utrzymuje się znacznie poniżej 50%, a liczba AP/klientów ma bezpieczny zapas względem macierzy zgodności.',
      comparisonTable: {
        title: 'eWLC (Catalyst 9300) vs dedykowana para Catalyst 9800 HA',
        headers: ['Kryterium', 'eWLC na stosie C9300', 'Dedykowany C9800-L HA', 'Dedykowany C9800-40/80 HA'],
        rows: [
          ['Maks. skala AP / klientów (typowa)', 'Do ~200 AP / 4 000 klientów*', 'Do ~500 AP / 10 000 klientów*', 'Do 2 000–6 000 AP / 32k–64k*'],
          ['Model redundancji', 'StackWise w obrębie jednego stosu', 'Międzyobudowowe SSO + RMI', 'Międzyobudowowe SSO + RMI + Dual PSU'],
          ['Sprzężenie aktualizacji', 'Powiązane z reloadem IOS-XE switcha', 'Niezależne (ISSU/rolling)', 'Niezależne (ISSU + SMU hitless)'],
          ['Najlepsze zastosowanie', 'Mały oddział / FIAB', 'Średni kampus (100–450 AP)', 'Duże HQ / fabryka 24x7 / szpital']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Para C9800 HA wchodzi w split-brain (obie obudowy zgłaszają Active) po przerwaniu światłowodu podczas prac',
          causes: [
            'Łącze Redundancy Port (RP) uległo awarii jednocześnie z brakiem lub niedostępnością testu bramy RMI.',
            'Niezgodny VLAN/MTU na łączu RP powodujący okresową utratę keepalive.'
          ],
          resolution: [
            'Sprawdź optykę fizyczną RP i upewnij się, że adresy IP RMI znajdują się w redundantnej podsieci Wireless Management z włączonym monitorowaniem bramy.',
            'Zrestartuj zapasową obudowę dopiero po ustabilizowaniu łącza RP; zachowaj `show redundancy switchover history` do analizy przyczyny źródłowej.'
          ]
        },
        {
          symptom: 'Catalyst 9300 eWLC zrywa rejestracje AP lub spowalnia CLI podczas porannego szczytu',
          causes: [
            'Liczba AP/klientów zbliżyła się do limitu sprzętowego lub wzmożony ruch control plane (roaming/ponowienia 802.1X) przeciążył CPU przełącznika.',
            'Nadmierne debugowanie lub odpytywanie telemetrii uruchomione równolegle na stosie FIAB.'
          ],
          resolution: [
            'Porównaj `show processes cpu sorted` i liczniki skali Wi-Fi z macierzą zgodności Cisco SD-Access.',
            'Wyłącz zbędne debugi, dostrój timery 802.1X i zaplanuj migrację na dedykowaną parę `9800-L` lub `9800-40` HA, jeśli trwałe obciążenie przekracza 70%.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy Embedded Wireless Controller (eWLC) na Catalyst 9300 jest uzasadnionym wyborem architektonicznym?',
          a: 'B1-B2: Sprawdza się dobrze w małych oddziałach potrzebujących minimum sprzętu i obsługujących niewiele AP. Senior Detail: W oddziałach **Fabric-in-a-Box (FIAB)** poniżej ~100–150 AP (z zapasem pod limitami wydania), przy akceptowalnych krótkich oknach serwisowych i braku miejsca w szafie eWLC obniża koszt BOM i upraszcza okablowanie, zachowując pełne funkcje Fabric Wireless.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zakłady produkcyjne 24x7 niemal zawsze odrzucają eWLC na rzecz dedykowanej pary Catalyst 9800 SSO?',
          a: 'B1-B2: Ponieważ aktualizacja lub restart przełącznika wyłącza jednocześnie całe Wi-Fi na hali. Senior Detail: Dedykowane urządzenia C9800 oddzielają awarie control plane i cykl życia OS sieci bezprzewodowej od przełączników, dają **subsekundowy failover SSO** między różnymi szafami, obsługują bezprzerwowe SMU/ISSU dla podatności Wi-Fi i oferują większy zapas CPU/RAM dla intensywnego roamingu skanerów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między łączem RP a interfejsem RMI w parze Catalyst 9800 HA?',
          a: 'B1-B2: RP synchronizuje na żywo stan sesji bezpośrednio między oboma urządzeniami, a RMI sprawdza osiągalność i obsługuje przełączenie zarządzania. Senior Detail: **Redundancy Port (RP)** to dedykowane bezpośrednie łącze synchronizujące konfigurację, tunele CAPWAP i stan klientów dla SSO. **Redundancy Management Interface (RMI)** współdzieli podsieć Wireless Management, realizuje wykrywanie osiągalności bramy Active/Standby i chroni przed split-brain w razie awarii samego RP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie pułapki licencyjne lub sprzętowe najczęściej blokują wdrożenia C9800 HA?',
          a: 'B1-B2: Oba kontrolery muszą być identycznymi modelami sprzętowymi z dokładnie tą samą wersją oprogramowania. Senior Detail: Inżynierowie często próbują parować różne podmodele (np. miedziany i światłowodowy `9800-L`), niezgodne poziomy łatek IOS-XE albo zapominają o parytecie licencji **DNA/Network Advantage** dla AP wymaganym przez Fabric Wireless i HA SSO. Zawsze weryfikuj PID i macierz zgodności przed okablowaniem.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór rozmiaru WLC dla 3-poziomowego portfela lokalizacji',
        objectives: [
          'Zastosować regułę zapasu wg macierzy zgodności (<=70% maks. pojemności)',
          'Rozdzielić domeny awarii dla HQ, fabryki regionalnej i małego oddziału'
        ],
        steps: [
          'Dla Site A (HQ: 1 400 AP / 22 000 klientów), Site B (fabryka: 280 AP / 2 500 skanerów, 24x7) i Site C (biuro sprzedaży: 35 AP / 300 klientów) wybierz eWLC, `9800-L` lub `9800-40/80`.',
          'Udokumentuj topologię redundancji (StackWise vs fizyczne SSO w różnych szafach) oraz adresację RP/RMI w syntetycznej przestrzeni RFC 1918.',
          'Wyraźnie zaznacz zastrzeżenie, że wartości z macierzy (*) należy zawsze zweryfikować z docelową wersją IOS-XE i Catalyst Center.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. sda5c4-wlind-wireless-roaming
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-wireless-roaming',
    {
      title: 'Роумінг Fabric Wireless: міжвузлова L2/L3-мобільність, реєстрація WLC та режими відмови',
      designBrief:
        'Простежте точні оновлення control plane і data plane під час роумінгу Fabric Wireless усередині Edge, між Edge і між WLC, пояснивши, як оновлення LISP RLOC замінюють класичні тунелі мобільності CAPWAP anchor/foreign.',
      overview:
        'Традиційні бездротові мережі покладаються на **тунелі мобільності CAPWAP anchor/foreign** між WLC, щоб зберігати незмінну IP-адресу клієнта під час L3-роумінгу — що додає затримку через trombone. У **Cisco SD-Access Fabric Wireless** кожен вузол Edge має однаковий **Anycast Gateway IP/MAC** для заданого пулу VN, тому перехід клієнтів між шафами, будівлями чи комутаторами одного Fabric Site відбувається з **нульовою зміною IP** і **без тунелювання мобільності**. Натомість WLC просто оновлює **LISP RLOC** клієнта зі старого Edge `Loopback0` на новий Edge `Loopback0`.',
      keyConcepts: [
        {
          term: 'Роумінг Intra-Edge проти Inter-Edge',
          detail: 'Коли клієнт переходить між двома AP, підключеними до **одного Fabric Edge**, на Edge і WLC оновлюється лише привʼязка VXLAN-тунелю AP; LISP RLOC (`Loopback0`) лишається тим самим. Під час переходу до AP на **іншому Fabric Edge** WLC надсилає реєстрацію LISP, переносячи `/32` EID клієнта на новий RLOC Edge і запускаючи оновлення **Pub/Sub або Map-Notify** для зацікавлених вузлів.'
        },
        {
          term: 'Без тунелювання Anchor/Foreign (у межах сайту)',
          detail: 'Оскільки кожен комутатор Fabric Edge володіє однаковим SVI Anycast Gateway, клієнт під час роумінгу зберігає свою IP-адресу, MAC шлюзу, VN і SGT та виходить локально через новий Edge — усуваючи класичну затримку hairpin.'
        },
        {
          term: 'Застереження щодо роумінгу між Fabric Site',
          detail: 'Роумінг **між двома окремими Fabric Site** (різні LISP-сайти / різні WLC) усе ще потребує класичної **групи мобільності Wi-Fi / тунелю anchor-foreign** між WLC або нової оренди DHCP, якщо IP-пули не розтягнуто за допомогою SD-Access Transit/multi-site.'
        }
      ],
      architectureDetails: [
        {
          title: 'Точна хронологія подій роумінгу (Inter-Edge)',
          detail: '1) Клієнт завершує повторну асоціацію 802.11r FT з AP-2 (підключено до Edge-2 `10.100.0.12`). 2) AP-2 повідомляє WLC через CAPWAP control. 3) WLC перевіряє кеш PMK, додає клієнта у зіставлення VXLAN для AP-2 і надсилає LISP Map-Register із новим RLOC `10.100.0.12` (збільшений порядковий номер мобільності). 4) CP розсилає Pub/Sub оновлення на віддалені Edge/Border; Edge-1 очищує стару привʼязку хоста, і зворотний трафік миттєво йде на Edge-2.'
        },
        {
          title: 'Оптимізації швидкого роумінгу (802.11r/k/v)',
          detail: 'Голосові гарнітури та складські сканери покладаються на **802.11r Fast BSS Transition (FT)** (adaptive або over-the-DS) плюс списки сусідів 802.11k для завершення RF-передачі за ~30–50 ms. Проте якщо збіжність LISP RLOC зависає (>500 ms), звук усе одно зникає в один бік, попри успішну асоціацію 802.11.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Дубльовані записи MAC клієнта або застарілі привʼязки SISF/LISP спричиняють **ping-pong blackhole під час роумінгу**, особливо коли AP помилково розподілено між межами будівель або коли старі нефабричні VLAN ділять SSID із Fabric Mode.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Обережно вмикайте **802.11r Adaptive**, якщо застарілі адаптери IoT/сканерів відхиляють FT IE; для несумісних пристроїв тримайте окремий резервний SSID WPA2-PSK/MAB, ізольований в окремій IoT VN з обмежувальними політиками SGT.'
        }
      ],
      cliTitles: [
        'Відстеження міжвузлового роумінгу Wi-Fi та зміни RLOC на WLC (Simulated evidence)',
        'Перевірка LISP Host Mobility та Pub/Sub на Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): після роумінгу деталі клієнта на WLC та `show lisp ... server detail` на CP однаково привʼязують `10.20.10.55/32` виключно до RLOC Edge-2 `10.100.0.12` із незмінною IP та SGT 10; сесії Pub/Sub мають статус `Established` на всіх вузлах фабрики.',
      troubleshooting: [
        {
          symptom: 'Клієнт втрачає пакети протягом 2–5 секунд після кожного переходу між будівлями, а потім раптово відновлюється',
          causes: [
            'Border або віддалений Edge досі тримає застарілий LISP map-cache зі старим RLOC Edge `10.100.0.11` (затримка Pub/Sub або Map-Notify).',
            'Перевантаження або втрата пакетів на лінку WLC-to-CP затримують LISP Map-Register.'
          ],
          resolution: [
            'Під час відтворення збою негайно виконайте `show lisp instance-id 4099 ipv4 map-cache 10.20.10.55/32` на Border і звірте RLOC із WLC.',
            'Перевірте справність `show lisp ... publication-subscription summary` та відсутність помилок інтерфейсів/втрат QoS на лінках CP.'
          ]
        },
        {
          symptom: 'Голосовий телефон показує підключення до нової AP із сильним RSSI, але односторонній звук триває до вимкнення/увімкнення Wi-Fi',
          causes: [
            'Старий комутатор Edge зберіг застарілий запис бездротового клієнта або виникла асиметрія зворотного шляху під час швидкого ping-pong роумінгу.',
            'Несумісність 802.11r FT у старій прошивці трубки спричиняє таймаут повної повторної автентифікації 802.1X.'
          ],
          resolution: [
            'Перевірте `show device-tracking database` / `show wireless fabric client` на Edge-1 і Edge-2, щоб клієнт не числився на обох Edge одночасно.',
            'Проаналізуйте radioactive trace на WLC (`show logging profile wireless filter mac ...`) і перевірте 802.11r Adaptive проти Disabled на цьому SSID, якщо драйвер застарів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як SD-Access усуває класичний hairpinning anchor/foreign WLC під час L3-роумінгу?',
          a: 'B1-B2: Кожен комутатор доступу використовує той самий віртуальний шлюз, тому телефон зберігає IP-адресу й просто передає трафік через новий комутатор. Senior Detail: Традиційний L3-роумінг покладається на тунелі CAPWAP до вихідного foreign/anchor WLC. SD-Access розгортає **Distributed Anycast Gateway** на кожному Fabric Edge і дозволяє WLC оновлювати лише привʼязку LISP EID-to-RLOC — зберігаючи оптимальну локальну пересилку на новому Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи запускає бездротовий клієнт повний обмін 802.1X EAP під час кожного міжвузлового (inter-Edge) роумінгу?',
          a: 'B1-B2: Ні, якщо на SSID увімкнено швидкий роумінг, як-от 802.11r або кешування PMK. Senior Detail: Оскільки той самий Catalyst 9800 WLC керує обома AP у межах Fabric Site, ключі PMK/FT залишаються в кеші контролера. Повторна асоціація завершується за десятки мілісекунд без звернення до ISE — оновлюється лише реєстрація LISP RLOC, якщо змінився комутатор Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Що ламається першим під час inter-Edge роумінгу, якщо LISP Control Plane доступний, але Pub/Sub не працює?',
          a: 'B1-B2: Зворотний трафік певний час продовжує йти на старий комутатор, спричиняючи коротку втрату пакетів. Senior Detail: Без push-сповіщень Pub/Sub (або старого Map-Notify) віддалені Edge та Border змушені чекати завершення TTL map-cache або glean-тригерів для оновлення `10.20.10.55/32`. Трафік **від** клієнта працює відразу, а **зворотний** зникає на старому Edge — проявляючись як односторонній звук або зависання TCP.',
          difficulty: 'Principal'
        },
        {
          q: 'Як організувати бездротовий роумінг між двома фізично окремими SD-Access Fabric Site?',
          a: 'B1-B2: Або клієнт оновлює IP на новому сайті, або ви зʼєднуєте обидва WLC тунелем мобільності. Senior Detail: Межа одного LISP-сайту за замовчуванням не розтягує L2-пули Anycast між незалежними сайтами. Потрібно оцінити, чи справді клієнти потребують збереження сесії між сайтами (між-WLC mobility group anchor/foreign тунель), чи достатньо стандартного L3 DHCP переадресування з повторним підключенням застосунку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика blackhole під час роумінгу',
        objectives: [
          'Зіставити стан клієнта на AP, Edge-1, Edge-2, WLC і Border',
          'Виявити асиметричний blackhole зворотного шляху'
        ],
        steps: [
          'Запишіть точні таблиці до роумінгу (WLC, CP, Border, Edge-1) для клієнта `10.20.10.55` на AP-1/Edge-1.',
          'Змоделюйте зламану сесію Pub/Sub на Border, поки WLC оновлює CP на Edge-2: простежте прямий і зворотний пакети ICMP echo.',
          'Задокументуйте рівно 3 команди CLI, необхідні для доведення застарілого map-cache на Border без скидання сесії клієнта.'
        ]
      }
    },
    {
      title: 'Roaming Fabric Wireless: mobilność L2/L3 między Edge, rejestracja WLC i tryby awarii',
      designBrief:
        'Prześledź dokładne aktualizacje control plane i data plane podczas roamingu Fabric Wireless wewnątrz Edge, między Edge oraz między WLC, wyjaśniając, jak aktualizacje LISP RLOC zastępują klasyczne tunele mobilności CAPWAP anchor/foreign.',
      overview:
        'Starsze sieci bezprzewodowe polegają na **tunelach mobilności CAPWAP anchor/foreign** między WLC, aby utrzymać niezmienny adres IP podczas roamingu L3 — wprowadzając opóźnienia typu trombone. W **Cisco SD-Access Fabric Wireless** każdy węzeł Edge współdzieli ten sam **Anycast Gateway IP/MAC** dla puli VN, więc roaming klientów między szafami, budynkami czy przełącznikami w jednym Fabric Site oznacza **brak zmiany IP** i **brak tunelowania mobilności**. Zamiast tego WLC aktualizuje jedynie **LISP RLOC** klienta ze starego Edge `Loopback0` na nowy Edge `Loopback0`.',
      keyConcepts: [
        {
          term: 'Roaming Intra-Edge vs Inter-Edge',
          detail: 'Gdy klient przechodzi między dwoma AP wpiętymi do **tego samego Fabric Edge**, aktualizuje się wyłącznie powiązanie tunelu VXLAN AP na Edge i WLC; LISP RLOC (`Loopback0`) pozostaje identyczny. Przy przejściu do AP na **innym Fabric Edge** WLC wysyła rejestrację LISP przenoszącą `/32` EID klienta na nowy RLOC Edge, wywołując powiadomienia **Pub/Sub lub Map-Notify**.'
        },
        {
          term: 'Brak tunelowania Anchor/Foreign (w obrębie lokalizacji)',
          detail: 'Ponieważ każdy przełącznik Fabric Edge posiada identyczny SVI Anycast Gateway, klient po roamingu zachowuje swoje IP, MAC bramy, VN i SGT oraz wychodzi lokalnie na nowym Edge — eliminując klasyczne opóźnienia hairpin.'
        },
        {
          term: 'Uwaga o roamingu między różnymi Fabric Site',
          detail: 'Roaming **między dwoma oddzielnymi Fabric Site** (różne lokalizacje LISP / różne WLC) nadal wymaga klasycznej **grupy mobilności Wi-Fi / tunelu anchor-foreign** między WLC albo nowej dzierżawy DHCP, jeśli pule IP nie są rozciągnięte w ramach SD-Access Transit/multi-site.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dokładna oś czasu roamingu (Inter-Edge)',
          detail: '1) Klient kończy re-asocjację 802.11r FT z AP-2 (wpiętym do Edge-2 `10.100.0.12`). 2) AP-2 powiadamia WLC przez CAPWAP control. 3) WLC weryfikuje cache PMK, dodaje klienta do mapowania VXLAN dla AP-2 i wysyła LISP Map-Register z nowym RLOC `10.100.0.12` (inkrementowany numer sekwencyjny mobilności). 4) CP rozsyła aktualizację Pub/Sub do zdalnych Edge/Border; Edge-1 usuwa stary wpis, więc ruch powrotny natychmiast trafia do Edge-2.'
        },
        {
          title: 'Optymalizacje szybkiego roamingu (802.11r/k/v)',
          detail: 'Słuchawki głosowe i skanery magazynowe korzystają z **802.11r Fast BSS Transition (FT)** (adaptive lub over-the-DS) oraz list sąsiadów 802.11k, aby zamknąć przełączenie RF w ~30–50 ms. Jeśli jednak konwergencja LISP RLOC opóźnia się (>500 ms), głos nadal zanika jednostronnie mimo udanej asocjacji 802.11.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zduplikowane wpisy MAC klienta lub nieaktualne powiązania SISF/LISP wywołują **blackhole typu ping-pong**, zwłaszcza gdy AP są błędnie przypisane między budynkami lub gdy starsze VLAN-y spoza fabricu współdzielą SSID z Fabric Mode.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Ostrożnie włączaj **802.11r Adaptive**, jeśli starsze karty IoT/skanerów odrzucają elementy FT IE; dla niekompatybilnych urządzeń utrzymuj dedykowany zapasowy SSID WPA2-PSK/MAB odizolowany w osobnej IoT VN z restrykcyjnymi politykami SGT.'
        }
      ],
      cliTitles: [
        'Śledzenie roamingu Wi-Fi między Edge i zmiany RLOC na WLC (Simulated evidence)',
        'Sprawdzenie mobilności hosta LISP i Pub/Sub na Control Plane (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): po roamingu szczegóły klienta na WLC oraz `show lisp ... server detail` na CP wskazują wyłącznie RLOC Edge-2 `10.100.0.12` z niezmienionym IP i SGT 10; sesje Pub/Sub mają stan `Established` we wszystkich węzłach fabricu.',
      troubleshooting: [
        {
          symptom: 'Klient traci pakiety przez 2–5 sekund po każdym przejściu między budynkami, a potem nagle odzyskuje łączność',
          causes: [
            'Border lub zdalny Edge nadal utrzymuje nieaktualny map-cache LISP ze starym RLOC Edge `10.100.0.11` (opóźniony Pub/Sub lub Map-Notify).',
            'Przeciążenie lub utrata pakietów na łączu WLC-to-CP opóźniająca LISP Map-Register.'
          ],
          resolution: [
            'Natychmiast podczas odtworzenia problemu wykonaj `show lisp instance-id 4099 ipv4 map-cache 10.20.10.55/32` na Border i porównaj RLOC z WLC.',
            'Sprawdź poprawność `show lisp ... publication-subscription summary` oraz brak błędów interfejsów i strat QoS na łączach CP.'
          ]
        },
        {
          symptom: 'Słuchawka głosowa jest podłączona do nowego AP z silnym RSSI, ale jednostronny dźwięk trwa do restartu Wi-Fi',
          causes: [
            'Stary przełącznik Edge zatrzymał nieaktualny wpis klienta Wi-Fi lub doszło do asymetrii ścieżki powrotnej podczas szybkiego roamingu ping-pong.',
            'Niezgodność 802.11r FT w starszym firmware słuchawki wymuszająca timeout pełnego re-auth 802.1X.'
          ],
          resolution: [
            'Sprawdź `show device-tracking database` / `show wireless fabric client` na Edge-1 i Edge-2, aby upewnić się, że klient nie figuruje na obu przełącznikach.',
            'Przeanalizuj radioactive trace na WLC (`show logging profile wireless filter mac ...`) i przetestuj 802.11r Adaptive vs Disabled dla tego SSID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób SD-Access eliminuje klasyczny hairpinning anchor/foreign WLC podczas roamingu L3?',
          a: 'B1-B2: Każdy przełącznik dostępowy ma tę samą wirtualną bramę, więc telefon zachowuje IP i po prostu wysyła ruch przez nowy przełącznik. Senior Detail: Tradycyjny roaming L3 wymaga tuneli CAPWAP do pierwotnego foreign/anchor WLC. SD-Access wdraża **Distributed Anycast Gateway** na każdym Fabric Edge, a WLC aktualizuje tylko powiązanie LISP EID-to-RLOC — zapewniając optymalne lokalne przekazywanie na nowym Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy klient bezprzewodowy wykonuje pełną wymianę 802.1X EAP przy każdym roamingu między Edge?',
          a: 'B1-B2: Nie, jeśli na SSID włączony jest szybki roaming, taki jak 802.11r lub cache PMK. Senior Detail: Ponieważ ten sam kontroler Catalyst 9800 obsługuje oba AP w Fabric Site, klucze PMK/FT pozostają w pamięci cache WLC. Re-asocjacja kończy się w dziesiątkach milisekund bez odpytywania ISE — aktualizuje się wyłącznie rejestracja LISP RLOC przy zmianie przełącznika Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Co psuje się jako pierwsze podczas roamingu inter-Edge, jeśli LISP Control Plane jest osiągalny, ale zawodzi Pub/Sub?',
          a: 'B1-B2: Ruch powrotny przez chwilę nadal trafia do starego przełącznika, wywołując krótką utratę pakietów. Senior Detail: Bez powiadomień push Pub/Sub (lub starszego Map-Notify) zdalne Edge i Border czekają na wygaśnięcie TTL map-cache lub wyzwalacze glean dla `10.20.10.55/32`. Ruch **od** klienta działa natychmiast, a ruch **powrotny** wpada w czarną dziurę na starym Edge — dając jednostronny dźwięk lub zawieszone strumienie TCP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obsługiwać roaming bezprzewodowy między dwoma fizycznie odrębnymi SD-Access Fabric Site?',
          a: 'B1-B2: Albo odnawia się IP klienta w nowej lokalizacji, albo łączy oba WLC tunelem mobilności. Senior Detail: Granica jednego site LISP domyślnie nie rozciąga pul L2 Anycast między niezależnymi lokalizacjami. Należy ocenić, czy klienci naprawdę wymagają trwałości sesji między lokalizacjami (tunel anchor/foreign grupy mobilności WLC), czy wystarczy standardowe odnowienie IP przez DHCP z ponownym połączeniem aplikacji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka czarnej dziury podczas roamingu',
        objectives: [
          'Zmapować stan klienta na AP, Edge-1, Edge-2, WLC i Border',
          'Zidentyfikować asymetryczny blackhole ścieżki powrotnej'
        ],
        steps: [
          'Zapisz dokładne tabele przed roamingiem (WLC, CP, Border, Edge-1) dla klienta `10.20.10.55` na AP-1/Edge-1.',
          'Zasymuluj zerwaną sesję Pub/Sub na Border podczas gdy WLC aktualizuje CP na Edge-2: prześledź pakiety ICMP echo w obie strony.',
          'Udokumentuj dokładnie 3 komendy CLI potrzebne do udowodnienia nieaktualnego map-cache na Border bez rozłączania klienta.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. sda5c4-wlind-fabric-vs-flex-local
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-fabric-vs-flex-local',
    {
      title: 'Fabric Wireless проти FlexConnect / Local Mode: обʼєктивна матриця вибору',
      designBrief:
        'Складіть обʼєктивну матрицю вибору між SD-Access Fabric Wireless, FlexConnect (центральна/локальна комутація) та класичним Local Mode, щоб архітектори не навʼязували Fabric Wireless невідповідним віддаленим філіям або нестабільним каналам WAN.',
      overview:
        'Не кожен бездротовий майданчик належить до **Fabric Mode**. Тоді як Fabric-Enabled Wireless чудово працює у великих кампусах Catalyst 9000 із потребою в єдиній дротовій/бездротовій політиці SGT та оптимальній локальній пересилці, **FlexConnect** залишається кращим для **малих філій із WAN**, яким потрібна автономна виживаність під час збоїв WAN, а **Classic Local Mode** усе ще підходить для brownfield-кампусів із нефабричними комутаторами доступу. Ігнорування цих меж створює крихкі філії без локальної стійкості.',
      keyConcepts: [
        {
          term: 'Оптимальна ніша Fabric Wireless',
          detail: 'Потребує **комутаторів Fabric Edge Catalyst 9000**, jumbo MTU в underlay і **надійного локального/резервованого зʼєднання з C9800 WLC**. Забезпечує Anycast GW, вбудовані SGT у VXLAN-GPO та відсутність hairpinning CAPWAP.'
        },
        {
          term: 'Перевага виживаності FlexConnect',
          detail: 'У режимі **FlexConnect Local Switching + Local Auth** точки доступу скидають клієнтський трафік прямо в локальні VLAN філії та продовжують автентифікувати локальних клієнтів PSK/MAB/кешованого 802.1X, навіть коли WAN до центрального WLC у ЦОД повністю падає — чого Fabric Wireless **не вміє**.'
        },
        {
          term: 'Співіснування Classic Local Mode',
          detail: 'Ідеально, коли на доступі стоять застарілі нефабричні Catalyst 2960-X/3850 або сторонні PoE-комутатори. Увесь трафік тунелюється централізовано через CAPWAP UDP 5247 до WLC без переробки рівня доступу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ризик збою WAN у філіях',
          detail: 'Переведення малого віддаленого складу у Fabric Mode із привʼязкою до **віддаленого HQ C9800 через один канал MPLS/Internet** перетворює будь-який 30-секундний флап WAN на повний простій Wi-Fi. Або розгорніть локальний **eWLC/C9800-L**, або використовуйте **FlexConnect** із локальною комутацією й автентифікацією.'
        },
        {
          title: 'Виняток Over-the-Top (OTT) Wireless',
          detail: 'Під час міграції brownfield Cisco підтримує **OTT Wireless** — запуск класичних тунелів даних Local Mode CAPWAP поверх underlay/overlay фабрики SD-Access до центрального WLC. Використовуйте OTT виключно як **тимчасовий міграційний міст**, коли AP потрібно запустити ще до завершення переведення будівлі на Fabric Edge.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не змішуйте теги AP **Fabric Mode** і **FlexConnect** на одному SSID Catalyst 9800 з очікуванням однакової поведінки ACL/SGT: FlexConnect використовує **локальні VLAN + Flex ACL**, тоді як Fabric Mode використовує **VN/IP Pool + VXLAN-GPO SGT**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Стандартизуйте **іменування тегів Policy/Site/RF** на Catalyst 9800 (`SITE-FAB-*` проти `SITE-FLEX-*`). Якщо сайт не проходить перевірки готовності Fabric Wireless (MTU, RTT до WLC або моделі AP), перепризначте його Site Tag на `SITE-FLEX-*` до запуску без зміни RF-проєкту.'
        }
      ],
      cliTitles: [
        'Аудит тегів бездротового режиму на Catalyst 9800 (Simulated evidence)',
        'Перевірка AP у режимах FlexConnect і Fabric Mode (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Policy Tag і Site Tag чітко розділяють `SITE-FAB-*` (Fabric увімкнено, комутація VXLAN, привʼязка VN/SGT) від `SITE-FLEX-*` (локальна комутація FlexConnect, локальні VLAN ID, автономний fallback увімкнено) без жодної випадково змішаної AP.',
      comparisonTable: {
        title: 'Обʼєктивна матриця вибору режиму Wi-Fi',
        headers: ['Вимога', 'Fabric Wireless', 'FlexConnect (Local Switch)', 'Classic Local Mode'],
        rows: [
          ['Потрібні комутатори Fabric Edge', 'Так (Catalyst 9000)', 'Ні (будь-який PoE-комутатор)', 'Ні (будь-який PoE-комутатор)'],
          ['Локальна автентифікація при втраті WAN', 'Ні (потрібен локальний WLC)', 'Так (із Flex local auth)', 'Ні (потрібен доступний WLC)'],
          ['Єдиний дротовий/бездротовий SGT', 'Нативний VXLAN-GPO', 'Обмежено (VLAN/Flex ACL)', 'Лише центральний WLC / SXP'],
          ['Оптимальна локальна пересилка схід–захід', 'Так (прямо через Edge)', 'Так (локальний VLAN)', 'Ні (hairpin до WLC)'],
          ['Складність міграції', 'Висока (Fabric + MTU 9100)', 'Низька (звичайні транки)', 'Найнижча (тунельовано)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP віддаленої філії в режимі Fabric Mode скидають усіх клієнтів щоразу, коли джиттер WAN перевищує 100 ms',
          causes: [
            'Keepalive CAPWAP DTLS control plane до центрального HQ WLC спливають по нестабільному WAN.',
            'Fabric Wireless помилково розгорнуто поверх WAN без локального eWLC/C9800-L.'
          ],
          resolution: [
            'Виміряйте RTT/втрати WAN і перевірте лічильники ретрансмісій CAPWAP через `show ap name <AP> config general`.',
            'Переведіть Site Tag віддаленої філії на **FlexConnect Local Switching + Local Auth** або встановіть локальний WLC у філії.'
          ]
        },
        {
          symptom: 'Користувачі філії FlexConnect отримують корпоративні IP-адреси, але не мають мікросегментації Fabric SGACL',
          causes: [
            'AP FlexConnect оминають інкапсуляцію Fabric Edge VXLAN-GPO і скидають пакети прямо в локальний VLAN.',
            'Для ізоляції філії не застосовано Flex ACL або завантажуваний ACL (dACL) з ISE.'
          ],
          resolution: [
            'Застосуйте явні dACL/Flex ACL від ISE у профілі Policy Profile для FlexConnect або спрямуйте трафік філії через локальний firewall/SXP peer.',
            'Явно задокументуйте цю різницю паритету політик у Low-Level Design (LLD) майданчика.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка єдина найважливіша операційна причина обрати FlexConnect замість Fabric Wireless у віддаленій філії?',
          a: 'B1-B2: FlexConnect зберігає роботу локального Wi-Fi, навіть коли зникає канал WAN до центрального контролера. Senior Detail: Fabric Wireless вимагає живого CAPWAP control до Fabric WLC і прямого підключення до Fabric Edge. На WAN-сайтах без локального WLC режим **FlexConnect Local Switching + Local Auth** дає автономну виживаність і позбавляє зайвих витрат на інфраструктуру Fabric Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи можна запускати Fabric Wireless AP на старих Catalyst 2960-X або сторонніх PoE-комутаторах?',
          a: 'B1-B2: Ні, AP у режимі Fabric мають підключатися безпосередньо до комутаторів Fabric Edge Catalyst 9000. Senior Detail: AP має будувати тунель VXLAN-GPO до VTEP на Fabric Edge, налаштованого з `INFRA_VN`, LISP і застосуванням TrustSec. Старі нефабричні комутатори змушують використовувати **Classic Local Mode (OTT)** або **FlexConnect** до моменту заміни шафи доступу.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке Over-the-Top (OTT) Wireless у Cisco SD-Access і коли це прийнятно?',
          a: 'B1-B2: Це класичний тунельований Wi-Fi, який тимчасово працює поверх нової мережі SD-Access під час міграції. Senior Detail: OTT інкапсулює трафік AP у стандартний CAPWAP UDP 5247 через фабрику до центрального WLC в обхід Edge VXLAN-GPO. Це корисно для **поетапних переходів brownfield**, коли моделі AP або старі комутатори не готові одразу, але не має бути постійним станом через hairpinning на WLC і втрату SGT на Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Як підтримувати порядок у політиках Catalyst 9800, коли один контролер керує і Fabric HQ, і філіями FlexConnect?',
          a: 'B1-B2: Використовуйте суворі правила іменування, які розділяють теги Fabric і FlexConnect. Senior Detail: Створюйте окремі Policy Profiles (`POL-*-FAB` з увімкненим Fabric проти `POL-*-FLEX` із локальною/центральною VLAN-комутацією) та окремі Site Tags (`SITE-FAB-*` проти `SITE-FLEX-*`). Ніколи не використовуйте один Policy Profile для обох режимів, адже привʼязки Fabric перезаписують VLAN-мапінги та створюють неочевидні збої.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оціночна картка вибору архітектури Wi-Fi',
        objectives: [
          'Обʼєктивно оцінити 4 різні профілі корпоративних майданчиків',
          'Задокументувати явні вимоги до fallback і виживаності'
        ],
        steps: [
          'Оцініть 4 сайти: (1) кампус HQ на 5 000 користувачів, (2) завод 24x7 зі старими шафами 2960-X, (3) роздрібна WAN-філія на 40 осіб, (4) регіональний хаб на 300 осіб, що оновлюється до C9300.',
          'Призначте кожному Fabric Wireless, FlexConnect або OTT Local Mode із 2 технічними аргументами та 1 заходом зменшення ризиків.',
          'Складіть таблицю стандартизованої конвенції іменування тегів для однієї пари C9800, що керує змішаними сайтами Fabric і FlexConnect.'
        ]
      }
    },
    {
      title: 'Fabric Wireless vs FlexConnect / Local Mode: obiektywna macierz wyboru',
      designBrief:
        'Zbuduj obiektywną macierz wyboru porównującą SD-Access Fabric Wireless, FlexConnect (przełączanie lokalne/centralne) oraz klasyczny Local Mode, aby architekci nie narzucali Fabric Wireless w nieodpowiednich oddziałach zdalnych ani na niestabilnych łączach WAN.',
      overview:
        'Nie każda lokalizacja bezprzewodowa powinna działać w **Fabric Mode**. Fabric-Enabled Wireless sprawdza się znakomicie w dużych kampusach Catalyst 9000 wymagających spójnej polityki SGT i optymalnego lokalnego przekazywania, jednak **FlexConnect** pozostaje lepszy dla **małych oddziałów WAN** potrzebujących lokalnej ciągłości działania podczas awarii łącza, a **Classic Local Mode** wciąż pasuje do kampusów brownfield ze starszymi przełącznikami dostępowymi. Pomijanie tych granic tworzy kruche oddziały pozbawione odporności.',
      keyConcepts: [
        {
          term: 'Optymalna nisza Fabric Wireless',
          detail: 'Wymaga **przełączników Fabric Edge Catalyst 9000**, jumbo MTU w underlay oraz **niezawodnej lokalnej/redundantnej łączności z C9800 WLC**. Zapewnia Anycast GW, natywne SGT w VXLAN-GPO i brak hairpinningu CAPWAP.'
        },
        {
          term: 'Przewaga przeżywalności FlexConnect',
          detail: 'W trybie **FlexConnect Local Switching + Local Auth** punkty AP zrzucają ruch klientów prosto na lokalne VLAN-y oddziału i uwierzytelniają lokalnych klientów PSK/MAB/cache 802.1X nawet przy całkowitej awarii WAN do centralnego WLC — czego Fabric Wireless **nie potrafi**.'
        },
        {
          term: 'Współistnienie Classic Local Mode',
          detail: 'Idealny wybór, gdy warstwą dostępu są starsze przełączniki spoza fabricu (Catalyst 2960-X/3850) lub sprzęt firm trzecich. Cały ruch jest tunelowany centralnie przez CAPWAP UDP 5247 do WLC bez wymiany przełączników dostępowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ryzyko awarii WAN w oddziałach',
          detail: 'Ustawienie małego zdalnego magazynu w Fabric Mode ze wskazaniem na **odległy HQ C9800 przez pojedyncze łącze MPLS/Internet** zamienia każde 30-sekundowe wahnięcie WAN w pełny przestój Wi-Fi. Wdróż lokalny **eWLC/C9800-L** albo użyj **FlexConnect** z lokalnym przełączaniem i autoryzacją.'
        },
        {
          title: 'Wyjątek Over-the-Top (OTT) Wireless',
          detail: 'Podczas migracji brownfield Cisco wspiera **OTT Wireless** — klasyczne tunele danych Local Mode CAPWAP biegnące przez underlay/overlay fabricu SD-Access do centralnego WLC. Stosuj OTT wyłącznie jako **tymczasowy most migracyjny**, gdy AP muszą działać przed zakończeniem przejścia budynku na Fabric Edge.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj tagów AP **Fabric Mode** i **FlexConnect** na tym samym SSID Catalyst 9800 z oczekiwaniem identycznego działania ACL/SGT: FlexConnect korzysta z **lokalnych VLAN + Flex ACL**, natomiast Fabric Mode z **VN/IP Pool + VXLAN-GPO SGT**.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Ustandaryzuj **nazewnictwo tagów Policy/Site/RF** na Catalyst 9800 (`SITE-FAB-*` vs `SITE-FLEX-*`). Jeśli lokalizacja nie przejdzie bramek gotowości Fabric Wireless (MTU, RTT do WLC lub modele AP), przed uruchomieniem przepnij jej Site Tag na `SITE-FLEX-*` bez dotykania projektu RF.'
        }
      ],
      cliTitles: [
        'Audyt tagów trybu bezprzewodowego na Catalyst 9800 (Simulated evidence)',
        'Weryfikacja AP w trybie FlexConnect vs Fabric Mode (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Policy Tag i Site Tag jednoznacznie rozdzielają `SITE-FAB-*` (Fabric włączony, przełączanie VXLAN, powiązanie VN/SGT) od `SITE-FLEX-*` (lokalne przełączanie FlexConnect, lokalne VLAN ID, włączony autonomiczny fallback) bez przypadkowo pomieszanych AP.',
      comparisonTable: {
        title: 'Obiektywna macierz wyboru trybu Wi-Fi',
        headers: ['Wymaganie', 'Fabric Wireless', 'FlexConnect (Local Switch)', 'Classic Local Mode'],
        rows: [
          ['Wymaga przełączników Fabric Edge', 'Tak (Catalyst 9000)', 'Nie (dowolny switch PoE)', 'Nie (dowolny switch PoE)'],
          ['Lokalna autoryzacja przy utracie WAN', 'Nie (wymaga lokalnego WLC)', 'Tak (z Flex local auth)', 'Nie (wymaga osiągalnego WLC)'],
          ['Jednolity SGT przewodowy/Wi-Fi', 'Natywny VXLAN-GPO', 'Ograniczony (VLAN/Flex ACL)', 'Tylko centralny WLC / SXP'],
          ['Optymalny lokalny ruch wschód–zachód', 'Tak (bezpośrednio przez Edge)', 'Tak (lokalny VLAN)', 'Nie (hairpin do WLC)'],
          ['Złożoność migracji', 'Wysoka (Fabric + MTU 9100)', 'Niska (standardowe trunki)', 'Najniższa (tunelowane)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP zdalnego oddziału w Fabric Mode rozłączają wszystkich klientów, gdy jitter WAN przekracza 100 ms',
          causes: [
            'Keepalive CAPWAP DTLS control plane do centralnego HQ WLC wygasają na niestabilnym łączu WAN.',
            'Fabric Wireless błędnie wdrożony przez WAN bez lokalnego eWLC/C9800-L.'
          ],
          resolution: [
            'Zmierz RTT/straty WAN i sprawdź liczniki retransmisji CAPWAP za pomocą `show ap name <AP> config general`.',
            'Zmień Site Tag zdalnego oddziału na **FlexConnect Local Switching + Local Auth** albo zainstaluj lokalny WLC w oddziale.'
          ]
        },
        {
          symptom: 'Użytkownicy oddziału FlexConnect otrzymują firmowe adresy IP, ale nie mają mikrosegmentacji Fabric SGACL',
          causes: [
            'AP FlexConnect omijają enkapsulację Fabric Edge VXLAN-GPO i zrzucają pakiety bezpośrednio do lokalnego VLAN.',
            'Brak przypisanych Flex ACL lub downloadable ACL (dACL) z ISE do izolacji oddziału.'
          ],
          resolution: [
            'Zastosuj jawne dACL/Flex ACL z ISE w Policy Profile dla FlexConnect lub skieruj ruch oddziału przez lokalny firewall/SXP peer.',
            'Jawnie udokumentuj różnicę w parytecie polityk w dokumencie Low-Level Design (LLD) lokalizacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest najważniejszy powód operacyjny wyboru FlexConnect zamiast Fabric Wireless w zdalnym oddziale?',
          a: 'B1-B2: FlexConnect utrzymuje działanie lokalnego Wi-Fi nawet wtedy, gdy padnie łącze WAN do centralnego kontrolera. Senior Detail: Fabric Wireless wymaga aktywnego CAPWAP control do Fabric WLC oraz bezpośredniego podłączenia do Fabric Edge. W lokalizacjach WAN bez lokalnego WLC tryb **FlexConnect Local Switching + Local Auth** zapewnia samodzielne przetrwanie i obniża koszty infrastruktury.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy można uruchomić Fabric Wireless AP na starszych Catalyst 2960-X lub przełącznikach PoE firm trzecich?',
          a: 'B1-B2: Nie, AP w trybie Fabric muszą być podłączone bezpośrednio do przełączników Fabric Edge Catalyst 9000. Senior Detail: AP musi zestawić tunel VXLAN-GPO kończący się na VTEP na Fabric Edge z `INFRA_VN`, LISP i egzekwowaniem TrustSec. Starsze przełączniki spoza fabricu wymuszają użycie **Classic Local Mode (OTT)** lub **FlexConnect** do czasu wymiany szafy dostępowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest Over-the-Top (OTT) Wireless w Cisco SD-Access i kiedy jest akceptowalny?',
          a: 'B1-B2: To klasyczne tunelowane Wi-Fi działające tymczasowo ponad nową siecią SD-Access w trakcie migracji. Senior Detail: OTT enkapsuluje ruch AP w standardowy CAPWAP UDP 5247 przez fabric do centralnego WLC z pominięciem Edge VXLAN-GPO. Przydaje się w **etapowych migracjach brownfield**, gdy modele AP lub stare przełączniki nie mogą przejść od razu, lecz nie powinno być stanem docelowym przez hairpinning na WLC i utratę SGT na Edge.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zachować porządek w politykach Catalyst 9800, gdy jeden kontroler zarządza zarówno Fabric HQ, jak i oddziałami FlexConnect?',
          a: 'B1-B2: Stosuj ścisłe konwencje nazewnictwa oddzielające tagi Fabric od tagów FlexConnect. Senior Detail: Twórz osobne Policy Profiles (`POL-*-FAB` z włączonym Fabric vs `POL-*-FLEX` z lokalnym/centralnym przełączaniem VLAN) oraz osobne Site Tags (`SITE-FAB-*` vs `SITE-FLEX-*`). Nigdy nie współdziel jednego Policy Profile dla obu trybów, ponieważ powiązania Fabric nadpisują mapowania VLAN i powodują trudne do wykrycia błędy.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Karta oceny wyboru architektury Wi-Fi',
        objectives: [
          'Obiektywnie ocenić 4 różne profile lokalizacji korporacyjnych',
          'Udokumentować jawne wymagania dotyczące fallbacku i ciągłości działania'
        ],
        steps: [
          'Oceń 4 lokalizacje: (1) kampus HQ na 5 000 użytkowników, (2) fabryka 24x7 ze starymi szafami 2960-X, (3) oddział handlowy WAN na 40 osób, (4) hub regionalny na 300 osób modernizowany do C9300.',
          'Przypisz każdej Fabric Wireless, FlexConnect lub OTT Local Mode wraz z 2 uzasadnieniami technicznymi i 1 mitygacją ryzyka.',
          'Przygotuj tabelę standardowej konwencji nazewnictwa tagów dla jednej pary C9800 obsługującej mieszane lokalizacje Fabric i FlexConnect.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. sda5c4-wlind-industrial-extended-nodes
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-industrial-extended-nodes',
    {
      title: 'Промисловий SD-Access та Extended Nodes: IE-3400, кільце REP, Policy Extended Node проти L2 Extended',
      designBrief:
        'Поширте макро- та мікросегментацію Cisco SD-Access на суворі промислові середовища за допомогою захищених комутаторів Catalyst IE-3400, зіставляючи класичні L2 Extended Nodes із Policy Extended Nodes (PEN) і кільцями Resilient Ethernet Protocol (REP).',
      overview:
        'Суворі умови — відкриті майданчики, підстанції, водоканали та виробничі цехи — не підходять для стандартних стійкових Catalyst 9300. Cisco розширює SD-Access на DIN-рейкові пристрої **Catalyst IE-3400 / IE-3300** за допомогою **Extended Nodes**: L2-комутаторів доступу, підключених до батьківського вузла **Fabric Edge**. Розуміння критичної різниці між **Classic Extended Nodes** (політика застосовується вище на Edge) і **Policy Extended Nodes (PEN)** (нативні SGT/SGACL + 802.1X/MAB просто на IE-3400) запобігає сліпим зонам OT у трафіку схід–захід.',
      keyConcepts: [
        {
          term: 'Classic Extended Node (лише L2)',
          detail: 'Працює як **простий розширювач L2-портів**, підключений через trunk/EtherChannel (Port-Channel) до одного Fabric Edge. **Увесь Layer 3, Anycast GW, 802.1X/MAB і SGACL виконуються вище на батьківському Fabric Edge**. Локальний трафік схід–захід між двома портами *одного* IE-3400 в одному VLAN **комутується локально без перевірки SGACL на Edge**.'
        },
        {
          term: 'Policy Extended Node (PEN)',
          detail: 'Підтримується на **IE-3400 / IE-3400H** (та окремих SKU IE-3300): виконує **локальні 802.1X/MAB, тегування SGT та застосування SGACL** безпосередньо в ASIC промислового комутатора — закриваючи діру мікросегментації всередині одного комутатора зі збереженням L3 Anycast Gateway на батьківському Edge.'
        },
        {
          term: 'Кільце REP (Resilient Ethernet Protocol)',
          detail: 'Забезпечує детерміноване **відновлення L2-кільця швидше ніж за 50 ms** між оптичними шафами IE-3400 уздовж конвеєрних ліній чи залізничних коридорів — термінуючись на резервованій парі Fabric Edge або дубльованих аплінках без повільної збіжності STP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дизайн аплінка та VLAN-транка',
          detail: 'Extended Nodes підключаються до батьківського Edge через L2-транк 802.1Q, який пропускає лише призначені сайту VLAN для VN (`VLAN 1021–1025`) плюс **управлінський VLAN (`INFRA_VN` / виділений пул Extended Node)**, щоб Catalyst Center міг виявляти, налаштовувати та збирати телеметрію з IE-3400.'
        },
        {
          title: 'Коли переходити на повноцінний Fabric Edge (IE-9300)',
          detail: 'Якщо промислова зона потребує локальних маршрутизованих L3 IS-IS аплінків, прямої інкапсуляції VXLAN-GPO або незалежного ECMP між кількома Edge без транкування назад до шафи C9300, розгорніть **Catalyst IE-9300** (або C9300 у захищеній шафі) як нативний **Fabric Edge** замість розтягування транків Extended Node.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перевіряйте точний **рівень ліцензії IE-3400 (Network Essentials проти Network Advantage)** і матрицю сумісності Catalyst Center до замовлення: **Policy Extended Node** вимагає Advantage і конкретних релізів IOS-XE. Бездумне змішування STP і REP в одному сегменті кільця викликає осциляцію альтернативних портів або петлі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Завжди вводьте нові IE-3400 Extended Nodes спершу в **режим автентифікації Monitor (Low-Impact або Open)**, щоб старі PLC, сенсори та HMI залишалися в мережі під час профілювання в ISE; переходьте в Closed Enforcement суворо по одній виробничій лінії під час планової зупинки.'
        }
      ],
      cliTitles: [
        'Перевірка батьківського порту Fabric Edge та Extended Node (Simulated evidence)',
        'Перевірка Catalyst IE-3400 Policy Extended Node і кільця REP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на IE-3400 PEN команда `show rep topology` показує збіжне кільце без петель із резервним портом; `show access-session` підтверджує локальну автентифікацію MAB із призначенням `SGT 40` для PLC; лічильники `show cts role-based counters` зростають при локальному фільтруванні схід–захід.',
      comparisonTable: {
        title: 'Classic L2 Extended Node проти Policy Extended Node (PEN) проти IE-9300 Fabric Edge',
        headers: ['Можливість', 'Classic Extended Node', 'Policy Extended Node (PEN)', 'Повний Fabric Edge (IE-9300)'],
        rows: [
          ['Локальна автентифікація 802.1X / MAB', 'Ні (проксі на Edge)', 'Так (локально на IE-3400)', 'Так (нативний Edge)'],
          ['Локальний SGACL схід–захід', 'Ні (прогалина в одному VLAN)', 'Так (апаратно в ASIC)', 'Так (апаратно в ASIC)'],
          ['Інкапсуляція VXLAN-GPO', 'Ні (L2-транк до Edge)', 'Ні (L2-транк + CTS SGT)', 'Так (нативний VTEP)'],
          ['Маршрутизація / IS-IS Underlay', 'Ні', 'Ні', 'Так (повний L3 Edge)'],
          ['Підтримка кільця REP', 'Так', 'Так (залежить від релізу)', 'L3-маршрутизоване кільце / REP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IE-3400 Extended Node відображається недоступним у Catalyst Center після автоматичного онбордингу',
          causes: [
            'Управлінський VLAN або DHCP relay для пулу Extended Node відсутній на транку батьківського Edge.',
            'Непідтримувана версія IOS-XE або відсутня ліцензія Advantage для режиму PEN.'
          ],
          resolution: [
            'Перевірте `show interfaces trunk` на батьківському Edge: управлінський VLAN має пропускатися, а пул DHCP — видавати адреси.',
            'Підключіться через консоль до IE-3400, перевірте `show version`, `show license summary` і доступність IP Catalyst Center `10.100.1.10`.'
          ]
        },
        {
          symptom: 'Два заражені Windows HMI на одному IE-3400 усе ще можуть сканувати один одного по SMB попри заборонний SGACL',
          causes: [
            'Комутатор налаштовано як **Classic L2 Extended Node**, а не PEN — кадри всередині одного комутатора й VLAN ніколи не доходять до батьківського Edge.',
            'Пристрій працює в режимі Monitor/Open без увімкненого блокування.'
          ],
          resolution: [
            'Перевірте роль вузла (Classic Extended Node проти PEN) у Catalyst Center Provisioning.',
            'Перейдіть на **PEN** (або розділіть пристрої за різними SGT із вбудованим CTS SGACL / Private VLAN, якщо обладнання — старе IE-2000/3000).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка критична сліпа зона безпеки існує на Classic L2 Extended Node порівняно з Policy Extended Node (PEN)?',
          a: 'B1-B2: На класичному Extended Node два пристрої на одному комутаторі в одному VLAN можуть спілкуватися напряму в обхід політики безпеки на Edge. Senior Detail: Classic Extended Nodes лише передають кадри по L2-транку на батьківський Fabric Edge; трафік усередині одного комутатора й VLAN комутується апаратно локально й повністю оминає верхні SGACL. **PEN (IE-3400)** закриває це, виконуючи 802.1X/MAB, тегування SGT і SGACL прямо в ASIC DIN-комутатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому промислові кільця Ethernet часто використовують REP замість Rapid-PVST+?',
          a: 'B1-B2: REP відновлює обірвані оптичні лінки за мілісекунди, щоб верстати не зупинялися. Senior Detail: Стандартна збіжність STP/RSTP може поводитися непередбачувано на довгих промислових кільцях (10–20 комутаторів). **Resilient Ethernet Protocol (REP)** спеціально створений для детермінованих кільцевих топологій, досягаючи failover **<50 ms** і чітко передаючи блокування альтернативного порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи запускає Extended Node протоколи LISP або VXLAN безпосередньо?',
          a: 'B1-B2: Ні, він покладається на батьківський комутатор Fabric Edge для всіх завдань LISP і VXLAN. Senior Detail: Extended Nodes (як Classic, так і PEN) термінують overlay на **батьківському Fabric Edge**. PEN додає поширення SGT **Cisco TrustSec (CTS)** на аплінку (inline 802.1AE/CMD або SXP залежно від релізу), залишаючи Anycast Gateways, реєстрацію LISP EID і VXLAN-GPO на Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно впровадити 802.1X/MAB для діючих заводських PLC, підключених до комутаторів IE-3400?',
          a: 'B1-B2: Ніколи не вмикайте жорсткий режим блокування одразу — почніть із режиму моніторингу, щоб вивчити кожен пристрій. Senior Detail: Стартуйте в **Open/Monitor mode**, щоб ISE зібрав профілі OT MAC OUI, LLDP/CDP та сигнатури Modbus/EtherNet-IP без скидання пакетів. Звірте статичні/MAB-записи з інженерами OT, перейдіть у **Low-Impact**, а потім у **Closed** по одній комірці/лінії під час планової зупинки з миттєвим відкатом на рівні порту.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захист заводського кільця REP із 6 комутаторів за допомогою Policy Extended Nodes',
        objectives: [
          'Спроєктувати граничні порти сегмента REP та фільтрування VLAN на транках',
          'Усунути горизонтальне переміщення HMI → PLC в одному VLAN'
        ],
        steps: [
          'Намалюйте кільце REP із 6 комутаторів IE-3400 із подвійним підключенням до пари Catalyst 9300 Fabric Edge.',
          'Визначте VLAN і SGT: `SGT 40 (OT_PLC)`, `SGT 41 (OT_HMI)`, `SGT 42 (OT_Eng_Laptop)` усередині `VN_OT_MFG`.',
          'Складіть матрицю політик SGACL, що дозволяє `OT_HMI -> OT_PLC` лише по TCP 44818 (EtherNet/IP) і TCP 502 (Modbus) та блокує SMB 445 схід–захід.'
        ]
      }
    },
    {
      title: 'Przemysłowy SD-Access i Extended Nodes: IE-3400, pierścień REP, Policy Extended Node vs L2 Extended',
      designBrief:
        'Rozszerz makro- i mikrosegmentację Cisco SD-Access na trudne środowiska przemysłowe przy użyciu wzmocnionych przełączników Catalyst IE-3400, zestawiając klasyczne L2 Extended Nodes z Policy Extended Nodes (PEN) oraz pierścieniami Resilient Ethernet Protocol (REP).',
      overview:
        'Trudne środowiska — place zewnętrzne, podstacje, oczyszczalnie i hale produkcyjne — nie mieszczą standardowych szafowych przełączników Catalyst 9300. Cisco rozszerza SD-Access na urządzenia na szynę DIN **Catalyst IE-3400 / IE-3300** dzięki **Extended Nodes**: przełącznikom dostępowym L2 wpiętym do nadrzędnego **Fabric Edge**. Zrozumienie kluczowej różnicy między **Classic Extended Nodes** (polityka wymuszana wyżej na Edge) a **Policy Extended Nodes (PEN)** (natywne SGT/SGACL + 802.1X/MAB bezpośrednio na IE-3400) usuwa martwe strefy OT w ruchu wschód–zachód.',
      keyConcepts: [
        {
          term: 'Classic Extended Node (tylko L2)',
          detail: 'Działa jako **prosty ekspander portów L2** podłączony przez trunk/EtherChannel (Port-Channel) do jednego Fabric Edge. **Całe L3, Anycast GW, 802.1X/MAB i SGACL działają wyżej na nadrzędnym Fabric Edge**. Lokalny ruch wschód–zachód między dwoma portami *tego samego* IE-3400 w jednym VLAN jest **przełączany lokalnie bez inspekcji SGACL na Edge**.'
        },
        {
          term: 'Policy Extended Node (PEN)',
          detail: 'Obsługiwany na **IE-3400 / IE-3400H** (oraz wybranych SKU IE-3300): realizuje **lokalne 802.1X/MAB, znakowanie SGT i egzekwowanie SGACL** bezpośrednio w ASIC przełącznika przemysłowego — domykając lukę mikrosegmentacji w obrębie jednego przełącznika przy zachowaniu L3 Anycast Gateway na nadrzędnym Edge.'
        },
        {
          term: 'Pierścień REP (Resilient Ethernet Protocol)',
          detail: 'Zapewnia deterministyczne **odtworzenie pierścienia L2 poniżej 50 ms** wzdłuż światłowodowych szafek IE-3400 przy liniach produkcyjnych lub korytarzach kolejowych — z terminacją na parze Fabric Edge lub redundantnych uplinkach bez powolnej zbieżności STP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Projekt uplinku i trunku VLAN',
          detail: 'Extended Nodes łączą się z nadrzędnym Edge przez trunk L2 802.1Q przenoszący wyłącznie przypisane VLAN-y VN (`VLAN 1021–1025`) oraz **VLAN zarządzania (`INFRA_VN` / dedykowana pula Extended Node)**, aby Catalyst Center mógł wykrywać, prowizjonować i monitorować IE-3400.'
        },
        {
          title: 'Kiedy przejść na pełny Fabric Edge (IE-9300)',
          detail: 'Gdy strefa przemysłowa wymaga lokalnych trasowanych uplinków L3 IS-IS, bezpośredniej enkapsulacji VXLAN-GPO lub niezależnego ECMP między wieloma Edge bez rozciągania trunków do szafy C9300, wdróż **Catalyst IE-9300** (lub C9300 we wzmocnionej obudowie) jako natywny **Fabric Edge**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Sprawdź dokładny **poziom licencji IE-3400 (Network Essentials vs Network Advantage)** i macierz zgodności Catalyst Center przed zakupem: **Policy Extended Node** wymaga licencji Advantage oraz określonych wydań IOS-XE. Bezmyślne mieszanie STP i REP w tym samym segmencie pierścienia wywołuje oscylację portów lub pętle.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Zawsze wdrażaj nowe IE-3400 Extended Nodes najpierw w **trybie Monitor (Low-Impact lub Open)**, aby starsze sterowniki PLC, czujniki i panele HMI działały podczas profilowania w ISE; przełączaj na Closed Enforcement ściśle po jednej linii produkcyjnej w zaplanowanych oknach postoju.'
        }
      ],
      cliTitles: [
        'Weryfikacja portu nadrzędnego Fabric Edge i Extended Node (Simulated evidence)',
        'Sprawdzenie Catalyst IE-3400 Policy Extended Node oraz pierścienia REP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na IE-3400 PEN `show rep topology` wskazuje zbieżny pierścień bez pętli z portem zapasowym; `show access-session` potwierdza lokalne uwierzytelnianie MAB przypisujące `SGT 40` dla PLC; liczniki `show cts role-based counters` rosną podczas lokalnej filtracji wschód–zachód.',
      comparisonTable: {
        title: 'Classic L2 Extended Node vs Policy Extended Node (PEN) vs IE-9300 Fabric Edge',
        headers: ['Funkcja', 'Classic Extended Node', 'Policy Extended Node (PEN)', 'Pełny Fabric Edge (IE-9300)'],
        rows: [
          ['Lokalna autoryzacja 802.1X / MAB', 'Nie (proxy do Edge)', 'Tak (lokalnie na IE-3400)', 'Tak (natywny Edge)'],
          ['Lokalny SGACL wschód–zachód', 'Nie (luka w tym samym VLAN)', 'Tak (sprzętowo w ASIC)', 'Tak (sprzętowo w ASIC)'],
          ['Enkapsulacja VXLAN-GPO', 'Nie (trunk L2 do Edge)', 'Nie (trunk L2 + CTS SGT)', 'Tak (natywny VTEP)'],
          ['Routing / IS-IS Underlay', 'Nie', 'Nie', 'Tak (pełny L3 Edge)'],
          ['Obsługa pierścienia REP', 'Tak', 'Tak (zależnie od wydania)', 'Pierścień trasowany L3 / REP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IE-3400 Extended Node jest nieosiągalny w Catalyst Center po automatycznym onboardingu',
          causes: [
            'Brak VLAN-u zarządzania lub DHCP relay dla puli Extended Node na trunku nadrzędnego Edge.',
            'Nieobsługiwana wersja IOS-XE lub brak licencji Advantage wymaganej dla trybu PEN.'
          ],
          resolution: [
            'Sprawdź `show interfaces trunk` na nadrzędnym Edge, czy VLAN zarządzania jest przepuszczany i czy istnieją dzierżawy DHCP.',
            'Podłącz konsolę do IE-3400, sprawdź `show version`, `show license summary` i osiągalność IP Catalyst Center `10.100.1.10`.'
          ]
        },
        {
          symptom: 'Dwa zainfekowane panele Windows HMI wpięte do tego samego IE-3400 nadal skanują się po SMB mimo reguły Deny SGACL',
          causes: [
            'Przełącznik działa jako **Classic L2 Extended Node**, a nie PEN — ramki w tym samym switchu i VLAN omijają nadrzędny Edge.',
            'Urządzenie pracuje w trybie Monitor/Open bez włączonego egzekwowania polityki.'
          ],
          resolution: [
            'Sprawdź przypisaną rolę węzła (Classic Extended Node vs PEN) w Catalyst Center Provisioning.',
            'Zmodernizuj do **PEN** (lub rozdziel urządzenia między różne SGT z inline CTS SGACL / Private VLAN dla starszych IE-2000/3000).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka krytyczna martwa strefa bezpieczeństwa występuje w Classic L2 Extended Node względem Policy Extended Node (PEN)?',
          a: 'B1-B2: W klasycznym Extended Node dwa urządzenia na tym samym przełączniku i w tym samym VLAN mogą rozmawiać bez przejścia przez politykę na Edge. Senior Detail: Classic Extended Nodes przekazują ramki trunkiem L2 do nadrzędnego Edge; ruch wewnątrz jednego switcha i VLAN jest przełączany lokalnie sprzętowo i całkowicie omija nadrzędne SGACL. **PEN (IE-3400)** zamyka tę lukę dzięki lokalnemu 802.1X/MAB, znakowaniu SGT i SGACL w ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przemysłowe pierścienie Ethernet często stosują REP zamiast Rapid-PVST+?',
          a: 'B1-B2: REP odtwarza zerwane łącza światłowodowe w milisekundy, aby maszyny produkcyjne nie stanęły. Senior Detail: Zbieżność standardowego STP/RSTP bywa nieprzewidywalna w długich pierścieniach przemysłowych (10–20 przełączników). **Resilient Ethernet Protocol (REP)** został zaprojektowany do deterministycznych pierścieni, osiągając failover **<50 ms** i precyzyjne zarządzanie portem alternatywnym.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy Extended Node uruchamia bezpośrednio protokoły LISP lub VXLAN?',
          a: 'B1-B2: Nie, wszystkie zadania LISP i VXLAN realizuje nadrzędny przełącznik Fabric Edge. Senior Detail: Extended Nodes (zarówno Classic, jak i PEN) kończą overlay na **nadrzędnym Fabric Edge**. PEN dodaje propagację SGT **Cisco TrustSec (CTS)** na uplinku (inline 802.1AE/CMD lub SXP zależnie od wydania), pozostawiając Anycast Gateways, rejestrację LISP EID oraz VXLAN-GPO na Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wdrożyć 802.1X/MAB na pracujących fabrycznych sterownikach PLC podłączonych do IE-3400?',
          a: 'B1-B2: Nigdy nie włączaj od razu ścisłego blokowania — zacznij od trybu monitorowania, aby poznać wszystkie urządzenia. Senior Detail: Rozpocznij w **Open/Monitor mode**, aby ISE wyprofilowało OUI MAC OT, LLDP/CDP i sygnatury Modbus/EtherNet-IP bez zrywania pakietów. Uzgodnij wpisy statyczne/MAB z zespołem OT, przejdź do **Low-Impact**, a następnie do **Closed** po jednej linii w planowanych postojach z natychmiastowym rollbackiem portu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zabezpieczenie 6-przełącznikowego pierścienia REP za pomocą Policy Extended Nodes',
        objectives: [
          'Zaprojektować porty krawędziowe segmentu REP oraz przycinanie VLAN na trunkach',
          'Wyeliminować ruch boczny HMI → PLC w jednym VLAN'
        ],
        steps: [
          'Rozrysuj 6-przełącznikowy pierścień REP z IE-3400 podłączony podwójnie do pary Catalyst 9300 Fabric Edge.',
          'Zdefiniuj VLAN-y i SGT: `SGT 40 (OT_PLC)`, `SGT 41 (OT_HMI)`, `SGT 42 (OT_Eng_Laptop)` wewnątrz `VN_OT_MFG`.',
          'Napisz macierz polityk SGACL zezwalającą na `OT_HMI -> OT_PLC` wyłącznie na TCP 44818 (EtherNet/IP) i TCP 502 (Modbus) przy blokadzie SMB 445 wschód–zachód.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. sda5c4-wlind-ot-it-manufacturing
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-ot-it-manufacturing',
    {
      title: 'Проєктування виробничого заводу OT/IT із SD-Access: модель Purdue, дротова межа Safety PLC та SGT',
      designBrief:
        'Перенесіть архітектуру ISA-95 / Purdue (рівні 0–5) у захищений дизайн заводу Cisco SD-Access із чіткою дротовою межею Safety PLC, інспекцією IDMZ, zero-trust матрицями SGT OT/IT та детермінованою заморозкою змін.',
      overview:
        'Конвергенція **IT (Enterprise)** і **OT (Operational Technology)** у виробничому цеху зазнає краху, коли IT-інженери ставляться до PLC як до ноутбуків. Керування рухом у реальному часі, **Safety PLC (SIL / CIP Safety / PROFIsafe)** і багаторічні HMI вимагають **детермінованої затримки, відсутності несподіваних скидань портів і суворого розділення рівнів Purdue**. SD-Access чудово працює на виробництві, коли **Virtual Networks (VN)** задають межі зон Purdue, firewall в **IDMZ (Level 3.5)** модерує обмін IT/OT, а **SGT** ізолюють комірки — залишаючи **Safety PLC на виділених дротових немаршрутизованих сегментах**.',
      keyConcepts: [
        {
          term: 'Відображення рівнів Purdue на SD-Access',
          detail: '**Level 0–1 (сенсори/приводи/PLC):** виділена `VN_OT_CONTROL` на комутаторах IE-3400 PEN (SGT за виробничою коміркою/зоною безпеки). **Level 2–3 (HMI/SCADA/MES/Historian):** окрема `VN_OT_OPS` або групи SGT усередині OT VN. **Level 3.5 (IDMZ):** firewall/jump host з обома інтерфейсами, що термінує всі потоки IT↔OT — **ніколи не робіть прямого VRF leak** із Corp до PLC. **Level 4–5 (Enterprise/Cloud):** `VN_CORP`.'
        },
        {
          term: 'Дротова межа Safety PLC',
          detail: 'Safety PLC (контури аварійної зупинки, світлові завіси роботів) мають залишатися **жорстко дротовими**, ізольованими від Wi-Fi та захищеними від **незапланованих флапів повторної автентифікації 802.1X, динамічних CoA або автоматичних push із Catalyst Center**. Використовуйте статичний MAB із fail-open/critical-auth або немаршрутизовані виділені VLAN безпеки.'
        },
        {
          term: 'Мікросегментація між виробничими комірками',
          detail: 'Завдяки SGT (`SGT_Cell_A_PLC`, `SGT_Cell_B_PLC`, `SGT_OT_Jump`) вірус-вимагач на Windows-робочій станції лінії A не зможе дістатися PLC лінії B або баз Historian — навіть якщо пристрої ділять спільний IP-пул заводу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Жодного прямого VRF leak IT-to-OT',
          detail: 'Ніколи не прокидайте маршрути `VN_CORP` напряму в `VN_OT_CONTROL` на Border заради економії інтерфейсу firewall. Спрямовуйте кожне зʼєднання IT↔OT (ERP → MES, патч-сервер → дзеркало WSUS, VPN підрядника → jump host) через **stateful OT-firewall (IDMZ Level 3.5)** із глибокою інспекцією протоколів (DPI) для Modbus, S7, OPC-UA чи EtherNet/IP.'
        },
        {
          title: 'Детерміноване обслуговування та виняток для Wi-Fi',
          detail: 'Ручні сканери штрих-кодів і AGV належать до `VN_OT_WIFI` з явним обмеженням швидкості та фільтрацією через firewall перед доступом до SCADA. **Ніколи не розміщуйте жорсткі реального часу блокування безпеки чи PROFINET IRT у спільному Wi-Fi або динамічних overlay фабрики.**'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Випадковий **Change of Authorization (CoA) re-auth bounce** або **повторний push шаблону** Catalyst Center на працюючому комутаторі комірки може зупинити багатомільйонний конвеєр. Використовуйте **ISE Change Control / read-only вікна** і блокуйте зміну конфігурацій робочих OT-портів поза плановими зупинками заводу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Налаштуйте **Critical Auth / Inaccessible Auth Bypass (IAB)** із привʼязкою до останнього відомого безпечного OT VLAN/SGT, щоб збій ISE/WAN ніколи не відключив працюючі PLC. Зберігайте офлайн резервні копії автономних конфігурацій безпосередньо на території заводу.'
        }
      ],
      cliTitles: [
        'Шаблон захисту порту Safety/PLC (Simulated evidence)',
        'Перевірка межі IDMZ Level 3.5 та відсутності прямого leak (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf VN_OT_CONTROL` доводить відсутність прямого VRF leak до `VN_CORP`, спрямовуючи північний трафік виключно на firewall IDMZ (`10.250.35.1`); порти PLC містять `no authentication periodic` і `server dead action authorize` для гарантування безперебійної роботи лінії.',
      comparisonTable: {
        title: 'Відображення моделі Purdue на конструкції Cisco SD-Access',
        headers: ['Рівень Purdue', 'Типові активи', 'Конструкція SD-Access', 'Контроль межі'],
        rows: [
          ['Level 0–1', 'Сенсори, приводи, Safety PLC', 'VN_OT_CONTROL + IE-3400 PEN', 'Лише дріт, без періодичного re-auth'],
          ['Level 2', 'HMI, операторські станції', 'VN_OT_CONTROL / SGT_OT_HMI', 'Матриця SGACL рівня комірки'],
          ['Level 3', 'SCADA, Historian, MES', 'VN_OT_OPS', 'Інспекція ACL/FW до L0–L2'],
          ['Level 3.5 (IDMZ)', 'Jump Hosts, дзеркало WSUS, брокер', 'Виділений VRF на Firewall', 'Stateful DPI + MFA bastion'],
          ['Level 4–5', 'ERP, офісні користувачі, SaaS', 'VN_CORP / VN_GUEST', 'Жодного прямого leak до OT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виробнича лінія раптово зупиняється кожні 60 хвилин рівно в момент повторної автентифікації портів через ISE',
          causes: [
            'На MAB-портах PLC залишено таймер `authentication periodic` / `reauthentication-server` за замовчуванням.',
            'Короткий таймаут RADIUS під час re-auth перевів порт у Auth-Fail/Guest VLAN.'
          ],
          resolution: [
            'Вимкніть періодичну повторну автентифікацію (`no authentication periodic`) на перевірених статичних портах PLC після підтвердження фізичної безпеки порту.',
            'Налаштуйте `server dead action authorize` і `critical-auth`, щоб зберігати OT VLAN/SGT під час коротких збоїв ISE.'
          ]
        },
        {
          symptom: 'Корпоративний ERP не може забирати лічильники виробництва з Historian рівня 3 після переходу на SD-Access',
          causes: [
            'Архітектор правильно заблокував прямий VRF leak, але правило firewall IDMZ або брокер дзеркала Historian не відкрили.',
            'Асиметричний NAT/маршрутизація між L3 handoff на Border і firewall IDMZ.'
          ],
          resolution: [
            'Переконайтеся, що потік проходить через **проксі/брокер IDMZ Level 3.5** (`10.250.35.x`), а не напряму з `VN_CORP` у `VN_OT_CONTROL`.',
            'Перевірте скидання на stateful firewall і наявність статичних/BGP зворотних маршрутів на Border для обох VRF у напрямку інтерфейсу IDMZ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IT та OT Virtual Networks ніколи не повинні мати прямого VRF leak на маршрутизаторі Border SD-Access?',
          a: 'B1-B2: Тому що звичайний маршрутизатор не може інспектувати промислові команди й зупиняти вірусні навантаження між офісними ПК і заводськими машинами. Senior Detail: VRF leak на Border перевіряє лише IP-префікси (L3). Purdue Level 3.5 вимагає **stateful firewall в IDMZ із промисловим DPI** та термінацією через jump host/брокер, щоб скомпрометований корпоративний хост ніколи не зміг відправити шкідливі пакети Modbus, S7 або CIP напряму на PLC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Safety PLC мають сувору дротову межу та вимкнену періодичну повторну автентифікацію?',
          a: 'B1-B2: Збій Wi-Fi або таймер безпеки, що скидає порт, може викликати аварійну зупинку працюючого обладнання. Senior Detail: Системи безпеки потребують детермінованої затримки й нуля хибних флапів лінка чи автентифікації. Запускайте їх лише дротом у `VN_OT_CONTROL` із `no authentication periodic`, `server dead action authorize` та суворою заморозкою змін — тримаючи фізичний доступ у зачинених шафах.',
          difficulty: 'Senior'
        },
        {
          q: 'Як SGT зупиняють поширення ransomware по всьому заводу навіть усередині однієї OT Virtual Network?',
          a: 'B1-B2: Тегуючи кожну виробничу лінію окремо та забороняючи машинам лінії A звертатися до лінії B. Senior Detail: Традиційні плоскі OT VLAN дозволяють необмежене поширення SMB/RDP схід–захід. Призначення SGT на рівні комірки (`SGT_Cell_A`, `SGT_Cell_B`) на **Policy Extended Nodes (IE-3400)** дозволяє через SGACL пропускати лише легітимні потоки HMI→PLC усередині комірки, відкидаючи сканування між лініями.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться на заводі, якщо під час нормального виробництва впаде канал WAN до центрального ISE?',
          a: 'B1-B2: Якщо critical-auth налаштовано правильно, працюючі машини продовжать роботу без перебою. Senior Detail: Без **виживаності ISE** (локальний PSN на заводі АБО `authentication event server dead action authorize`) нові або повторно автентифіковані OT-пристрої втратять звʼязок. Для заводів 24x7 розгортайте **локальні ISE PSN на майданчику** плюс critical-auth fail-open у безпечний OT VLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План сегментації OT/IT SD-Access за моделлю Purdue',
        objectives: [
          'Зіставити рівні 0–5 із VN, SGT і зонами firewall IDMZ',
          'Закріпити детерміновані запобіжники безперебійної роботи PLC'
        ],
        steps: [
          'Призначте синтетичні підмережі RFC 1918 і назви VN для рівнів 0–2 (`VN_OT_CONTROL`), рівня 3 (`VN_OT_OPS`), рівня 3.5 (`IDMZ`) і рівня 4 (`VN_CORP`).',
          'Перелічіть 5 обовʼязкових правил захисту порту Safety PLC порівняно з офісним портом.',
          'Складіть чек-лист погоджень, необхідних до ввімкнення ISE Closed Mode на будь-якій активній виробничій лінії.'
        ]
      }
    },
    {
      title: 'Projekt zakładu produkcyjnego OT/IT w SD-Access: model Purdue, przewodowa granica Safety PLC i SGT',
      designBrief:
        'Przełóż architekturę ISA-95 / Purdue (poziomy 0–5) na utwardzony projekt fabryki Cisco SD-Access z wyraźną przewodową granicą Safety PLC, inspekcją IDMZ, macierzami zero-trust SGT OT/IT oraz deterministycznym zamrożeniem zmian.',
      overview:
        'Konwergencja **IT (Enterprise)** i **OT (Operational Technology)** na hali produkcyjnej kończy się porażką, gdy inżynierowie IT traktują sterowniki PLC jak laptopy. Sterowanie ruchem w czasie rzeczywistym, **Safety PLC (SIL / CIP Safety / PROFIsafe)** i wieloletnie panele HMI wymagają **deterministycznych opóźnień, braku nieoczekiwanych restartów portów oraz ścisłego podziału poziomów Purdue**. SD-Access świetnie sprawdza się w przemyśle, gdy **Virtual Networks (VN)** egzekwują granice stref Purdue, firewall w **IDMZ (Level 3.5)** pośredniczy w wymianie IT/OT, a **SGT** izolują gniazda produkcyjne — pozostawiając **Safety PLC w dedykowanych przewodowych segmentach bez routingu**.',
      keyConcepts: [
        {
          term: 'Mapowanie poziomów Purdue na SD-Access',
          detail: '**Level 0–1 (czujniki/napędy/PLC):** dedykowana `VN_OT_CONTROL` na przełącznikach IE-3400 PEN (SGT wg gniazda/strefy bezpieczeństwa). **Level 2–3 (HMI/SCADA/MES/Historian):** oddzielna `VN_OT_OPS` lub grupy SGT wewnątrz OT VN. **Level 3.5 (IDMZ):** firewall/jump host zamykający wszystkie przepływy IT↔OT — **nigdy bezpośredni VRF leak** z Corp do PLC. **Level 4–5 (Enterprise/Cloud):** `VN_CORP`.'
        },
        {
          term: 'Przewodowa granica Safety PLC',
          detail: 'Safety PLC (pętle awaryjnego zatrzymania, kurtyny świetlne robotów) muszą pozostać **okablowane**, odizolowane od Wi-Fi i chronione przed **nieplanowanymi wahaniami re-auth 802.1X, dynamicznymi CoA czy automatycznymi pushami z Catalyst Center**. Stosuj statyczne MAB z fail-open/critical-auth lub dedykowane nieroutowane VLAN-y bezpieczeństwa.'
        },
        {
          term: 'Mikrosegmentacja między gniazdami',
          detail: 'Dzięki SGT (`SGT_Cell_A_PLC`, `SGT_Cell_B_PLC`, `SGT_OT_Jump`) ransomware na stacji Windows linii A nie sięgnie sterowników PLC linii B ani baz Historian — nawet jeśli urządzenia współdzielą zakładową pulę IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zakaz bezpośredniego VRF leak IT-to-OT',
          detail: 'Nigdy nie przeciekaj tras `VN_CORP` bezpośrednio do `VN_OT_CONTROL` na routerze Border, aby zaoszczędzić interfejs firewalla. Wymuś przejście każdego połączenia IT↔OT (ERP → MES, serwer łatek → lustro WSUS, VPN dostawcy → jump host) przez **stateful OT-firewall (IDMZ Level 3.5)** z głęboką inspekcją protokołów (DPI) dla Modbus, S7, OPC-UA czy EtherNet/IP.'
        },
        {
          title: 'Deterministyczne utrzymanie i wykluczenie Wi-Fi',
          detail: 'Ręczne skanery kodów kreskowych i AGV umieszczaj w `VN_OT_WIFI` z jawnym ograniczaniem pasma i kontrolą firewalla przed SCADA. **Nigdy nie uruchamiaj blokad bezpieczeństwa czasu rzeczywistego ani PROFINET IRT przez współdzielone Wi-Fi lub dynamiczne nakładki fabricu.**'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przypadkowy **Change of Authorization (CoA) re-auth bounce** lub **ponowny push szablonu** z Catalyst Center na pracującym przełączniku linii może zatrzymać produkcję wartą miliony. Stosuj **ISE Change Control / okna read-only** i blokuj zmiany konfiguracji aktywnych portów OT poza planowanymi postojami zakładu.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Skonfiguruj **Critical Auth / Inaccessible Auth Bypass (IAB)** kierujący do ostatniego znanego bezpiecznego OT VLAN/SGT, aby awaria ISE/WAN nigdy nie rozłączyła działających PLC. Przechowuj offline kopie zapasowe konfiguracji bezpośrednio na terenie zakładu.'
        }
      ],
      cliTitles: [
        'Szablon ochrony portu Safety/PLC (Simulated evidence)',
        'Weryfikacja granicy IDMZ Level 3.5 i braku bezpośredniego przecieku (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf VN_OT_CONTROL` potwierdza brak bezpośredniego przecieku VRF do `VN_CORP`, kierując ruch północny wyłącznie na firewall IDMZ (`10.250.35.1`); porty PLC zawierają `no authentication periodic` oraz `server dead action authorize` dla zagwarantowania ciągłości pracy linii.',
      comparisonTable: {
        title: 'Mapowanie modelu Purdue na elementy Cisco SD-Access',
        headers: ['Poziom Purdue', 'Typowe zasoby', 'Konstrukcja SD-Access', 'Kontrola granicy'],
        rows: [
          ['Level 0–1', 'Czujniki, napędy, Safety PLC', 'VN_OT_CONTROL + IE-3400 PEN', 'Tylko kabel, brak cyklicznego re-auth'],
          ['Level 2', 'HMI, stacje operatorskie', 'VN_OT_CONTROL / SGT_OT_HMI', 'Macierz SGACL dla gniazda'],
          ['Level 3', 'SCADA, Historian, MES', 'VN_OT_OPS', 'Inspekcja ACL/FW do L0–L2'],
          ['Level 3.5 (IDMZ)', 'Jump Hosts, lustro WSUS, broker', 'Dedykowany VRF na Firewallu', 'Stateful DPI + bastion MFA'],
          ['Level 4–5', 'ERP, użytkownicy biurowi, SaaS', 'VN_CORP / VN_GUEST', 'Zero bezpośredniego przecieku do OT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Linia produkcyjna zatrzymuje się co 60 minut dokładnie w chwili ponownego uwierzytelniania portów przez ISE',
          causes: [
            'Na portach MAB sterowników PLC pozostał domyślny timer `authentication periodic` / `reauthentication-server`.',
            'Krótki timeout RADIUS podczas re-auth przeniósł port do VLAN-u Auth-Fail/Guest.'
          ],
          resolution: [
            'Wyłącz okresowe ponowne uwierzytelnianie (`no authentication periodic`) na zweryfikowanych statycznych portach PLC po zapewnieniu fizycznej ochrony portu.',
            'Skonfiguruj `server dead action authorize` i `critical-auth`, aby utrzymać OT VLAN/SGT podczas zakłóceń ISE.'
          ]
        },
        {
          symptom: 'Korporacyjny system ERP nie może pobierać liczników produkcji z Historian poziomu 3 po migracji do SD-Access',
          causes: [
            'Architekt poprawnie zablokował bezpośredni VRF leak, ale reguła firewalla IDMZ lub broker lustra Historian nie zostały otwarte.',
            'Asymetryczny NAT/routing między L3 handoff na Border a firewallem IDMZ.'
          ],
          resolution: [
            'Upewnij się, że przepływ trafia na **proxy/broker IDMZ Level 3.5** (`10.250.35.x`), nigdy bezpośrednio z `VN_CORP` do `VN_OT_CONTROL`.',
            'Sprawdź odrzucenia na stateful firewall i zweryfikuj statyczne/BGP trasy powrotne na Border dla obu VRF w stronę interfejsu IDMZ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IT i OT Virtual Networks nie powinny nigdy współdzielić bezpośredniego VRF leak na routerze Border SD-Access?',
          a: 'B1-B2: Ponieważ zwykły router nie potrafi sprawdzać poleceń przemysłowych ani blokować ransomware przechodzącego z komputerów biurowych do maszyn. Senior Detail: Przeciek VRF na Border analizuje wyłącznie prefiksy IP (L3). Purdue Level 3.5 wymaga **stateful firewalla w IDMZ z przemysłowym DPI** oraz terminacji przez jump host/broker, aby zainfekowany komputer biurowy nigdy nie wysłał złośliwych ramek Modbus, S7 lub CIP prosto do PLC.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Safety PLC wymagają ścisłej granicy przewodowej i wyłączonego okresowego re-auth?',
          a: 'B1-B2: Zakłócenie Wi-Fi lub timer bezpieczeństwa resetujący port może wywołać awaryjne zatrzymanie działającej maszyny. Senior Detail: Systemy bezpieczeństwa wymagają deterministycznego czasu transmisji i braku fałszywych wahnięć łącza/autoryzacji. Uruchamiaj je przewodowo w `VN_OT_CONTROL` z `no authentication periodic`, `server dead action authorize` i ścisłym zamrożeniem zmian — z fizycznie zamkniętymi szafami.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak SGT powstrzymują rozprzestrzenianie się ransomware na całej hali nawet wewnątrz jednej OT Virtual Network?',
          a: 'B1-B2: Poprzez osobne tagowanie każdej linii produkcyjnej i blokowanie komunikacji maszyn linii A z linią B. Senior Detail: Tradycyjne płaskie VLAN-y OT pozwalają na swobodną propagację SMB/RDP wschód–zachód. Przypisanie SGT dla poszczególnych gniazd (`SGT_Cell_A`, `SGT_Cell_B`) na **Policy Extended Nodes (IE-3400)** pozwala w SGACL zezwalać tylko na poprawne przepływy HMI→PLC w tym samym gnieździe, odrzucając skanowanie między liniami.',
          difficulty: 'Senior'
        },
        {
          q: 'Co stanie się na hali produkcyjnej, jeśli podczas normalnej pracy padnie łącze WAN do centralnego ISE?',
          a: 'B1-B2: Jeśli critical-auth skonfigurowano poprawnie, pracujące maszyny działają dalej bez zakłóceń. Senior Detail: Bez **przeżywalności ISE** (lokalny PSN w fabryce LUB `authentication event server dead action authorize`) nowe lub ponownie uwierzytelniane urządzenia OT tracą łączność. Dla zakładów 24x7 wdrażaj **lokalne węzły ISE PSN na miejscu** wraz z critical-auth fail-open do bezpiecznego OT VLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan segmentacji OT/IT SD-Access zgodny z modelem Purdue',
        objectives: [
          'Zmapować poziomy 0–5 na VN, SGT i strefy firewalla IDMZ',
          'Wprowadzić deterministyczne zabezpieczenia ciągłości pracy PLC'
        ],
        steps: [
          'Przypisz syntetyczne podsieci RFC 1918 i nazwy VN dla poziomów 0–2 (`VN_OT_CONTROL`), poziomu 3 (`VN_OT_OPS`), poziomu 3.5 (`IDMZ`) i poziomu 4 (`VN_CORP`).',
          'Wypisz 5 obowiązkowych zasad utwardzania portu Safety PLC w porównaniu z portem biurowym.',
          'Przygotuj listę kontrolną zatwierdzeń wymaganą przed włączeniem ISE Closed Mode na dowolnej czynnej linii produkcyjnej.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. sda5c4-wlind-upgrades-swim-provisioning
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-upgrades-swim-provisioning',
    {
      title: 'Оновлення ПЗ SD-Access, послідовність ISSU/SWIM і ризики Provisioning у Catalyst Center',
      designBrief:
        'Вибудуйте безпечну черговість оновлення багатокомпонентного Cisco SD-Access (Catalyst Center → ISE → WLC → Control Plane/Border → Intermediate → Edge → Extended Nodes) за допомогою SWIM, матриць сумісності та перевірок до/після змін для запобігання дрейфу конфігурацій.',
      overview:
        'На відміну від окремих кампусних комутаторів, фабрика SD-Access є **тісно звʼязаною розподіленою системою**, яка охоплює **Catalyst Center, ISE, Catalyst 9800 WLC, вузли Border/CP, Intermediate-комутатори, стеки Edge та Extended Nodes**. Оновлення компонентів не в тому порядку — або позначення непідтримуваного релізу IOS-XE як **Golden Image** у SWIM — може порушити синхронізацію pxGrid, сумісність LISP Pub/Sub або перезаписати критичні CLI-зміни під час Provisioning.',
      keyConcepts: [
        {
          term: 'Канонічна послідовність оновлення',
          detail: '1) **Звірте Compatibility Matrix** (точна трійка: Catalyst Center + ISE + IOS-XE). 2) **Catalyst Center** (із бекапом і перевіркою Assurance). 3) **ISE** (поетапне оновлення вузлів). 4) **Catalyst 9800 WLC** (ISSU/rolling HA). 5) **Fabric Control Plane і Border** (по одному, із відводом трафіку). 6) **Intermediate/Core**. 7) **Стеки Fabric Edge** (поверхами/хвилями). 8) **Extended Nodes / AP**.'
        },
        {
          term: 'Golden Image у SWIM: Distribute проти Activate',
          detail: 'Завжди розділяйте **Distribute** (копіювання `.bin` у flash + перевірка MD5/місця в робочий час) і **Activate** (перезавантаження / ISSU у вікні змін). Позначайте Golden Images явно для кожної **лінійки обладнання + ролі**, щоб уникнути заливки образу C9300 або хибної ліцензійної гілки.'
        },
        {
          term: 'Дрейф конфігурації та ризик перезапису при Provisioning',
          detail: 'Натискання **Provision → Re-provision** на Border або Edge після ручних CLI-хотфіксів може **непомітно видалити аварійні статичні маршрути, BGP-фільтри чи правки інтерфейсів**, не змодельовані в шаблонах Catalyst Center. Завжди звіряйте **Intent проти Running Config** перед провізіонінгом.'
        }
      ],
      architectureDetails: [
        {
          title: 'Реалії ISSU / xFSU у продакшені',
          detail: 'Extended Fast Software Upgrade (**xFSU**) і **StackWise Virtual ISSU** суттєво скорочують простій на підтримуваних релізах Catalyst 9300/9500/9600, **але лише на дозволених шляхах оновлення** (не можна перестрибувати непідтримувані межі або змінювати режим install/bundle на ходу). Завжди перевіряйте передумови ISSU до того, як обіцяти «нульовий простій».'
        },
        {
          title: 'Дисципліна канаркових хвиль (Canary Wave)',
          detail: 'Ніколи не розгортайте новий Golden Image на 200 шаф за одну ніч. Виконайте **Wave 0 (лабораторія / IT-шафа)** → 7 днів → **Wave 1 (1 некритичний поверх/будівля)** → 7 днів → **Wave 2+ (решта будівель)** під наглядом Assurance Health Scores та стабільності LISP/BGP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перед кожною хвилею перевіряйте **вільне місце у flash**, **режим INSTALL** (не BUNDLE), **статус Cisco Smart License** і **свіжі офлайн-бекапи Catalyst Center + ISE**. **Ніколи не оновлюйте обидва резервні вузли Border/CP одночасно.**'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Зберігайте попередній перевірений пакет IOS-XE у flash (`install inactive` чистити лише після періоду стабілізації). Зробіть знімки `show ip route`, `show lisp ... summary`, `show isis neighbors`, `show bgp summary` і `show access-session summary` до змін, щоб відкат (`boot system` / `install rollback`) виконувався детерміновано за 15 хвилин.'
        }
      ],
      cliTitles: [
        'Аудит режиму Install, flash та резервування до оновлення (Simulated evidence)',
        'Безпечна перевірка одного Border після активації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): попередні перевірки підтверджують режим `INSTALL`, достатньо вільного місця у flash, справне резервування та чисті лічильники LISP/IS-IS/BGP; після активації Border-1 його кількість префіксів і SGT збігається з базовою до дозволу на оновлення Border-2.',
      troubleshooting: [
        {
          symptom: 'Активація SWIM падає посередині на стеку Catalyst 9300 через брак місця у flash або невідповідність boot variable',
          causes: [
            'Старі неактивні `.pkg` файли заповнили flash або комутатор усе ще працював у **режимі BUNDLE** замість INSTALL.',
            'Невідповідність контрольної суми образу під час завантаження через перевантажений WAN.'
          ],
          resolution: [
            'Виконуйте `install remove inactive` ЛИШЕ після підтвердження стабільного поточного образу завантаження (не видаляйте цільовий образ відкату зарано!).',
            'Повторно виконайте Distribute через Catalyst Center SWIM у робочий час і перевірте MD5 перед плануванням Activate.'
          ]
        },
        {
          symptom: 'Border втрачає користувацький BGP prefix-list або статичний leak-маршрут одразу після Catalyst Center Re-Provision',
          causes: [
            'Ручний CLI-хотфікс додано поза **Day-N Template** Catalyst Center або наміром Border handoff.',
            'Re-provision перезаписав керовані секції інтерфейсу/VRF.'
          ],
          resolution: [
            'Негайно зупиніть подальший провізіонінг; відновіть відсутній маршрут/фільтр із резервної копії `show running-config`.',
            'Перенесіть кожну постійну кастомізацію до контрольованого в Git **шаблону Composite/Day-N Jinja/Velocity**, щоб Catalyst Center володів реальним наміром.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який безпечний порядок оновлення між Catalyst Center, ISE, WLC та комутаторами Fabric?',
          a: 'B1-B2: Починайте з систем керування та політик, потім контролери, далі ядро/Border і наостанок комутатори Edge. Senior Detail: Спершу зафіксуйте перевірену трійку в **Compatibility Matrix**. Оновлюйте **Catalyst Center → ISE → C9800 WLC → CP/Border (по одному) → Intermediate → стеки Edge (канаркові хвилі) → Extended Nodes/AP**. Зміна порядку загрожує несумісністю pxGrid/NETCONF або збоєм узгодження LISP control plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SWIM Distribute та SWIM Activate завжди слід планувати окремо?',
          a: 'B1-B2: Копіювання великих файлів прошивок займає час і може зірватися; не варто витрачати коротке вікно простою на очікування завантаження. Senior Detail: **Distribute** у робочий час перевіряє місце на диску, пропускну здатність WAN і MD5 без впливу на трафік. **Activate** потім виконується суто з локального flash у погодженому вікні змін — різко знижуючи ризик виходу за межі вікна.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому натискання "Re-provision" у Catalyst Center небезпечне на зрілому продакшн-вузлі Border?',
          a: 'B1-B2: Воно може випадково стерти ручні CLI-зміни, які інженер раніше додав для виправлення проблеми. Senior Detail: Catalyst Center пушить декларативний намір зі своєї БД та призначених шаблонів. Будь-яка незадокументована ручна правка на Border (аварійний BGP-фільтр, статичний маршрут, MTU) ризикує бути перезаписаною. Дотримуйтесь правила **нульового некерованого CLI-дрейфу** через шаблони Day-N.',
          difficulty: 'Principal'
        },
        {
          q: 'Які три знімки обовʼязково потрібно зробити до оновлення навіть одного вузла SD-Access Border?',
          a: 'B1-B2: Таблиці маршрутизації, сесії LISP і повні конфіги комутатора для порівняння після перезавантаження. Senior Detail: Збережіть (1) повний `show running-config` + `show install summary`, (2) **базові лічильники control plane** (`show ip bgp all summary`, `show isis neighbors`, `show lisp ... pub-sub`, `show cts role-based permissions`) та (3) **офлайн-бекапи Catalyst Center + ISE** до початку будь-яких дій.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова 4-хвильового runbook оновлення SD-Access і чек-листа Go/No-Go',
        objectives: [
          'Спроєктувати безпечний гейтинг канаркових хвиль',
          'Формалізувати тригери відкату та порівняння до/після'
        ],
        steps: [
          'Складіть послідовну таблицю для Catalyst Center, ISE (3 вузли), C9800 HA, 2 CP/Border, 2 Core Intermediate і 24 стеків Edge.',
          'Визначте 4 автоматизовані/CLI **ворота Go/No-Go**, які перевіряються між Border-1 і Border-2.',
          'Задайте точний поріг рішення про відкат (наприклад, відкат, якщо Border-1 не проходить базові перевірки BGP/LISP через 15 хвилин після завантаження).'
        ]
      }
    },
    {
      title: 'Aktualizacje oprogramowania SD-Access, sekwencja ISSU/SWIM i ryzyka Provisioning w Catalyst Center',
      designBrief:
        'Zaplanuj bezpieczną kolejność aktualizacji wieloelementowego Cisco SD-Access (Catalyst Center → ISE → WLC → Control Plane/Border → Intermediate → Edge → Extended Nodes) przy użyciu SWIM, macierzy zgodności oraz testów przed/po zmianie, aby wyeliminować dryf konfiguracji.',
      overview:
        'W przeciwieństwie do niezależnych przełączników kampusowych fabric SD-Access to **ściśle powiązany system rozproszony** obejmujący **Catalyst Center, ISE, Catalyst 9800 WLC, węzły Border/CP, przełączniki Intermediate, stosy Edge oraz Extended Nodes**. Aktualizacja komponentów w złej kolejności — lub oznaczenie nieobsługiwanego wydania IOS-XE jako **Golden Image** w SWIM — może zerwać synchronizację pxGrid, interoperacyjność LISP Pub/Sub albo nadpisać krytyczne wpisy CLI podczas Provisioning.',
      keyConcepts: [
        {
          term: 'Kanoniczna sekwencja aktualizacji',
          detail: '1) **Zweryfikuj Compatibility Matrix** (dokładna trójka: Catalyst Center + ISE + IOS-XE). 2) **Catalyst Center** (z kopią zapasową i testem Assurance). 3) **ISE** (krocząca aktualizacja węzłów). 4) **Catalyst 9800 WLC** (ISSU/rolling HA). 5) **Fabric Control Plane i Border** (pojedynczo, z odprowadzeniem ruchu). 6) **Intermediate/Core**. 7) **Stosy Fabric Edge** (piętrami/falami). 8) **Extended Nodes / AP**.'
        },
        {
          term: 'Golden Image w SWIM: Distribute vs Activate',
          detail: 'Zawsze rozdzielaj **Distribute** (kopiowanie `.bin` do flash + kontrola MD5/miejsca w godzinach pracy) od **Activate** (reload / ISSU w oknie serwisowym). Oznaczaj Golden Images jawnie dla **rodziny sprzętu + roli**, aby nie wypchnąć obrazu C9300 lub błędnej ścieżki licencji.'
        },
        {
          term: 'Dryf konfiguracji i ryzyko nadpisania przy Provisioning',
          detail: 'Kliknięcie **Provision → Re-provision** na Border lub Edge po ręcznych poprawkach CLI może **po cichu usunąć awaryjne trasy statyczne, filtry BGP lub zmiany interfejsów**, które nie są odwzorowane w szablonach Catalyst Center. Zawsze porównuj **Intent vs Running Config** przed prowizjonowaniem.'
        }
      ],
      architectureDetails: [
        {
          title: 'Realia ISSU / xFSU na produkcji',
          detail: 'Extended Fast Software Upgrade (**xFSU**) i **StackWise Virtual ISSU** znacznie skracają przestój na wspieranych wydaniach Catalyst 9300/9500/9600, **ale wyłącznie na obsługiwanych ścieżkach aktualizacji** (brak przeskakiwania niewspieranych wersji czy zmiany trybu install/bundle w locie). Zawsze weryfikuj warunki wstępne ISSU zanim obiecasz „zero przestoju”.'
        },
        {
          title: 'Dyscyplina fal kanarkowych (Canary Wave)',
          detail: 'Nigdy nie wypychaj nowego Golden Image na 200 szaf w jedną noc. Wykonaj **Wave 0 (lab / szafa IT)** → 7 dni → **Wave 1 (1 niekrytyczny budynek/piętro)** → 7 dni → **Wave 2+ (pozostałe budynki)** przy jednoczesnym monitorowaniu Assurance Health Scores i stabilności LISP/BGP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przed każdą falą zweryfikuj **wolne miejsce we flash**, **tryb INSTALL** (nie BUNDLE), **status Cisco Smart License** oraz **świeże kopie zapasowe Catalyst Center + ISE poza urządzeniem**. **Nigdy nie aktualizuj obu redundantnych węzłów Border/CP jednocześnie.**'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Zachowaj poprzedni sprawdzony pakiet IOS-XE we flash (porządkowanie `install inactive` odłóż do zakończenia okresu wygrzewania). Zrób migawki `show ip route`, `show lisp ... summary`, `show isis neighbors`, `show bgp summary` oraz `show access-session summary`, aby rollback (`boot system` / `install rollback`) zajął maksymalnie 15 minut.'
        }
      ],
      cliTitles: [
        'Audyt trybu Install, flash i redundancji przed aktualizacją (Simulated evidence)',
        'Bezpieczna weryfikacja pojedynczego Border po aktywacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): testy wstępne potwierdzają tryb `INSTALL`, wystarczającą ilość miejsca we flash, aktywną redundancję i spójne liczniki LISP/IS-IS/BGP; po aktywacji Border-1 liczba prefiksów i SGT odpowiada linii bazowej przed dopuszczeniem Border-2.',
      troubleshooting: [
        {
          symptom: 'Aktywacja SWIM przerywa się w połowie na stosie Catalyst 9300 z powodu braku miejsca we flash lub błędnej zmiennej boot',
          causes: [
            'Stare nieaktywne pliki `.pkg` wypełniły flash lub przełącznik nadal działał w **trybie BUNDLE** zamiast INSTALL.',
            'Niezgodność sumy kontrolnej obrazu podczas dystrybucji po obciążonym łączu WAN.'
          ],
          resolution: [
            'Uruchom `install remove inactive` WYŁĄCZNIE po potwierdzeniu stabilnego bieżącego obrazu (nie usuwaj przedwcześnie obrazu do rollbacku!).',
            'Ponów dystrybucję przez Catalyst Center SWIM w godzinach pracy i sprawdź MD5 przed zaplanowaniem Activate.'
          ]
        },
        {
          symptom: 'Border traci własną prefix-list BGP lub statyczną trasę leak natychmiast po Catalyst Center Re-Provision',
          causes: [
            'Ręczny hotfix CLI został dodany poza **Day-N Template** w Catalyst Center lub intencją Border handoff.',
            'Re-provision nadpisał zarządzane sekcje interfejsów/VRF.'
          ],
          resolution: [
            'Natychmiast wstrzymaj kolejne operacje Provision; odtwórz brakującą trasę/filtr z kopii `show running-config`.',
            'Przenieś każdą trwałą zmianę do wersjonowanego w Git **szablonu Composite/Day-N Jinja/Velocity**, aby Catalyst Center posiadał rzeczywistą intencję.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest bezpieczna kolejność aktualizacji między Catalyst Center, ISE, WLC i przełącznikami Fabric?',
          a: 'B1-B2: Zacznij od systemów zarządzania i polityk, potem kontrolery, dalej rdzeń/Border, a na końcu przełączniki dostępowe Edge. Senior Detail: Najpierw zamroź sprawdzoną trójkę w **Compatibility Matrix**. Aktualizuj **Catalyst Center → ISE → C9800 WLC → CP/Border (pojedynczo) → Intermediate → stosy Edge (fale kanarkowe) → Extended Nodes/AP**. Odwrócenie kolejności grozi niezgodnością pxGrid/NETCONF lub błędami negocjacji LISP control plane.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego SWIM Distribute i SWIM Activate należy zawsze planować osobno?',
          a: 'B1-B2: Kopiowanie dużych plików firmware trwa długo i może się nie udać; szkoda krótkiego okna przestoju na walkę z pobieraniem. Senior Detail: **Distribute** w godzinach pracy weryfikuje miejsce na dysku, przepustowość WAN i sumy MD5 bez wpływu na ruch. **Activate** wykonuje się potem wyłącznie z lokalnego flash w zatwierdzonym oknie zmian — drastycznie zmniejszając ryzyko przekroczenia okna.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego kliknięcie "Re-provision" w Catalyst Center jest ryzykowne na dojrzałym produkcyjnym węźle Border?',
          a: 'B1-B2: Może przypadkowo usunąć ręczne zmiany CLI dodane wcześniej przez inżyniera podczas usuwania awarii. Senior Detail: Catalyst Center wypycha deklaratywną intencję ze swojej bazy i przypisanych szablonów. Każda nieudokumentowana zmiana CLI na Border (awaryjny filtr BGP, trasa statyczna, MTU) może zostać nadpisana. Wymuszaj **brak niezarządzanego dryfu CLI** poprzez szablony Day-N.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie trzy migawki musisz zapisać przed aktualizacją pojedynczego węzła SD-Access Border?',
          a: 'B1-B2: Tablice routingu, sesje LISP i pełne konfiguracje przełącznika do porównania po restarcie. Senior Detail: Zapisz (1) pełny `show running-config` + `show install summary`, (2) **linie bazowe control plane** (`show ip bgp all summary`, `show isis neighbors`, `show lisp ... pub-sub`, `show cts role-based permissions`) oraz (3) **zewnętrzne kopie zapasowe Catalyst Center + ISE** przed rozpoczęciem prac.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 4-falowy runbook aktualizacji SD-Access i karta Go/No-Go',
        objectives: [
          'Zaprojektować bezpieczne bramkowanie fal kanarkowych',
          'Sparametryzować progi rollbacku i porównania przed/po'
        ],
        steps: [
          'Przygotuj tabelę sekwencji obejmującą Catalyst Center, ISE (3 węzły), C9800 HA, 2 CP/Border, 2 Core Intermediate i 24 stosy Edge.',
          'Zdefiniuj 4 automatyczne/CLI **bramki Go/No-Go** sprawdzane między Border-1 a Border-2.',
          'Określ konkretny próg decyzji o rollbacku (np. rollback, jeśli Border-1 nie przejdzie bazowych testów BGP/LISP po 15 minutach od startu).'
        ]
      }
    }
  );

  // =========================================================================
  // 8. sda5c4-wlind-brownfield-coexistence
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-brownfield-coexistence',
    {
      title: 'Співіснування Brownfield із SD-Access та поетапна міграція: старий L2, транки VLAN і ворота переключення',
      designBrief:
        'Сплануйте міграцію без «великого вибуху» зі старого 3-рівневого кампусу STP на Cisco SD-Access за допомогою Border L2/L3 Handoff, паралельного співіснування VLAN, стратегій перенесення IP-шлюзів та вимірюваних воріт cutover/rollback для кожної шафи.',
      overview:
        'Лише одиниці підприємств можуть дозволити собі повну заміну кампусу greenfield. **Міграції Brownfield на SD-Access** виграються або програються у **6–18-місячне вікно співіснування**, коли старі SVI рівня distribution, розтягнуті VLAN і класичні AP мають безперебійно спілкуватися з щойно переведеними шафами Fabric Edge. Опанування **Layer 2 Handoff**, **Layer 3 Fusion Routing**, **перенесення підмереж** і **суворого захисту меж STP** запобігає петлям і каскадним збоям у кампусі.',
      keyConcepts: [
        {
          term: 'Співіснування L3 (переважне — підмережа на будівлю)',
          detail: 'Нові будівлі Fabric отримують **свіжі Anycast IP-пули** (або чисто перенесені `/24` без залишених старих хостів). Старе ядро і Border SD-Access обмінюються префіксами виключно на Layer 3 через BGP/OSPF **L3 Handoff** — нуль розтягнутих VLAN, нуль ризику STP.'
        },
        {
          term: 'L2 Border Handoff (тимчасове розтягування підмережі)',
          detail: 'Коли старі сервери, принтери чи Wi-Fi змушують VLAN охоплювати і старі шафи, і нові шафи Fabric Edge одночасно, **вузол Border виконує L2 Handoff**, прокидаючи VN/VLAN фабрики на транк до старого ядра, **де старий SVI усе ще слугує шлюзом** (або навпаки). Має бути **суворо обмежене в часі** і вилучене одразу після міграції останньої шафи.'
        },
        {
          term: 'Перенесення IP/шлюзу (Gateway Flip)',
          detail: 'Під час L2 Handoff ви мігруєте комутатори доступу по одній шафі; щойно 100% шаф із VLAN X опиняються на вузлах Fabric Edge, ви **вимикаєте старий SVI ядра**, вмикаєте **Anycast Gateway** на Fabric Edge та видаляєте транк L2 Handoff.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання конфліктам ARP подвійного шлюзу',
          detail: 'Ніколи не залишайте **одночасно** активними старий HSRP/VRRP SVI ядра та SD-Access Anycast Gateway в одному розтягнутому VLAN — кінцеві точки отримуватимуть суперечливі відповіді ARP, і трафік хаотично розділиться між шляхами L2/L3.'
        },
        {
          title: 'Межа STP та гігієна BPDU',
          detail: 'На порту L2 Handoff між Border SD-Access і старим STP-ядром **обережно ставтеся до старого боку**: обріжте VLAN суворо до тих, що мігрують, перевірте розміщення root bridge MST/Rapid-PVST на старому ядрі та **ніколи** не зʼєднуйте два різні порти доступу Fabric Edge назад у стару мережу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Старі комутатори доступу неможливо чарівним чином оновити до Fabric Edge без підтримки ASIC Catalyst 9000 (наприклад, 2960-X/3750-X). Не змішуйте Border L2 Handoff із чутливими до multicast кільцями OT без перевірки флудингу BUM та володіння IGMP snooping.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Ведіть **аркуш відкату для кожної шафи**: старі патч-панелі/аплінки лишаються підписаними та в режимі очікування протягом 24–72 годин спостереження. Якщо критичні застосунки зламаються після переключення, поверніть транк шафи на старий порт distribution і негайно відновіть старий SVI ARP.'
        }
      ],
      cliTitles: [
        'Перевірка L2 Handoff на SD-Access Border (Simulated evidence)',
        'Аудит перед вимкненням старого SVI ядра (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): транк Border L2 Handoff переносить суворо мігруючий VLAN (`1021`) із валідними L2 LISP MAC-записами та стабільним STP; `show ip arp` на старому ядрі плавно зменшується з кожною переведеною шафою до фінального Gateway Flip і чистого вимкнення HSRP.',
      comparisonTable: {
        title: 'Порівняння стратегій співіснування Brownfield',
        headers: ['Стратегія', 'Радіус відмови', 'Зміна IP?', 'Тривалість', 'Найкраще застосування'],
        rows: [
          ['L3 Handoff + нові IP-пули', 'Найменший (ізольовано по будівлях)', 'Так (оновлення DHCP)', 'Бажаний постійний стан', 'Будівлі кампусу, офісні поверхи'],
          ['L2 Handoff (старий GW лишається)', 'Середній (спільний L2/STP)', 'Ні (IP зберігаються)', 'Тимчасово (тижні/місяці)', 'Старі принтери/OT/статичні IP'],
          ['L2 Handoff + Gateway Flip', 'Високий у момент переключення', 'Ні (IP зберігаються)', 'Фінальний крок L2-переходу', 'Виведення старих SVI ядра'],
          ['Міст OTT Wireless', 'Низький–Середній', 'Ні', 'Тимчасова міграція', 'AP, що чекають заміни на Edge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після ввімкнення L2 Handoff для VLAN 1021 хости випадково втрачають доступ до шлюзу кожні кілька секунд',
          causes: [
            'І старий HSRP/VRRP SVI (`10.20.10.1`), і Fabric Anycast Gateway (`10.20.10.1`) активні одночасно.',
            'Блокується ARP flooding або зафіксовано флапінг MAC між старим ядром і Border.'
          ],
          resolution: [
            'Негайно вимкніть **дублюючий шлюз** (залиште ЛИШЕ старий SVI, доки не переїдуть 100% шаф, або вимкніть старий SVI після завершення переключення).',
            'Переконайтеся, що `show mac address-table` і `show lisp ... ethernet` більше не показують флапінг MAC.'
          ]
        },
        {
          symptom: 'Переведені хости на Fabric Edge пінгують сусідів у старій підмережі, але запити DHCP падають по таймауту під час L2 Handoff',
          causes: [
            'На Edge відсутній `ip helper-address` / DHCP relay або Option 82 конфліктує зі snooping на старому ядрі.',
            'У Catalyst Center не ввімкнено Broadcast/BUM flooding для L2-overlay VLAN.'
          ],
          resolution: [
            'Підтвердьте, що **Layer 2 Flooding** увімкнено для цього мігруючого пулу в Catalyst Center на період співіснування.',
            'Перевірте налаштування trust для DHCP snooping на транку Border L2 Handoff та аплінку старого ядра.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому співіснування L3 із новими IP-пулами майже завжди безпечніше за розтягування VLAN через L2 Handoff?',
          a: 'B1-B2: Бо розділення старої та нової мережі маршрутизаторами не дає петлям STP і широкомовним збоям поширюватися. Senior Detail: L2 Handoff зʼєднує старі домени відмов STP/HSRP напряму з фабрикою SD-Access, потребує Layer 2 flooding (head-end replication/multicast) і несе ризик подвійного шлюзу. Чистий **L3 Handoff із новими підмережами Anycast** усуває ці ризики всюди, де хости працюють через DHCP.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому небезпека забути видалити L2 Handoff після завершення міграції?',
          a: 'B1-B2: Він залишає прихований постійний міст між старою та новою мережею, що псує чисту архітектуру фабрики. Senior Detail: Застарілі L2 Handoff роздувають широкомовні домени, витрачають масштаб/TCAM L2 LISP, ускладнюють діагностику STP та утримують старе ядро на критичному шляху. Кожен L2 Handoff повинен мати **дату завершення та відповідального** у трекері міграції.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть крок "Gateway Flip" під час brownfield-міграції VLAN.',
          a: 'B1-B2: Щойно кожен комутатор із цим VLAN переїде на нову фабрику, ви вимикаєте старий шлюз і вмикаєте шлюз фабрики. Senior Detail: Під час співіснування **старий SVI ядра володіє шлюзом за замовчуванням**, тоді як вузли Fabric Edge прокидають VLAN X через L2 Handoff. Після підтвердження, що на старих комутаторах лишилося 0 активних шаф, ви гасите старий HSRP/SVI, активуєте **Fabric Anycast Gateway** + DHCP relay на Edge, перевіряєте ARP/північний BGP та демонтуєте L2-транк.',
          difficulty: 'Principal'
        },
        {
          q: 'Як визначити обʼєктивні ворота Go/No-Go між хвилями міграції?',
          a: 'B1-B2: Використовуйте вимірювані перевірки — нульові втрати пакетів, справний DHCP і підтвердження пілотних користувачів — перш ніж переходити до наступної будівлі. Senior Detail: Сформулюйте письмові критерії: (1) 100% критичних застосунків перевірено з пілотної шафи, (2) успішність автентифікації ISE >=99.5%, (3) нуль флапів LISP/BGP/STP протягом 72 годин, (4) NOC отримав оновлену документацію Assurance/runbook, (5) відповідальний за відкат підписав готовність.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поетапний план переключення brownfield для 4 будівель',
        objectives: [
          'Грамотно розподілити будівлі між L3 і L2 Handoff',
          'Скласти чек-лист Gateway Flip без конфлікту подвійного шлюзу'
        ],
        steps: [
          'Розподіліть Building A (ноутбуки з DHCP), Building B (лабораторія зі статичними IP), Building C (змішані принтери + Wi-Fi) і Building D (старі 2960-X) за відповідними методами співіснування.',
          'Опишіть точні кроки до переключення, самого переключення та 15-хвилинного відкату для Building B VLAN 1025 (`10.25.0.0/24`).',
          'Створіть 5-пунктну картку Go/No-Go із підписами Network, Security, App Owner і NOC.'
        ]
      }
    },
    {
      title: 'Współistnienie brownfield z SD-Access i etapowa migracja: starsze L2, trunki VLAN i bramki cutover',
      designBrief:
        'Zaplanuj migrację bez „wielkiego wybuchu” ze starszego 3-warstwowego kampusu STP do Cisco SD-Access przy użyciu Border L2/L3 Handoff, równoległego współistnienia VLAN, strategii przenoszenia bram IP oraz mierzalnych bramek cutover/rollback dla każdej szafy.',
      overview:
        'Niewiele firm może pozwolić sobie na pełną wymianę kampusu typu greenfield. **Migracje brownfield do SD-Access** rozstrzygają się podczas **6–18-miesięcznego okresu współistnienia**, gdy stare SVI warstwy distribution, rozciągnięte VLAN-y i klasyczne AP muszą płynnie współpracować z nowo przeniesionymi szafami Fabric Edge. Opanowanie **Layer 2 Handoff**, **Layer 3 Fusion Routing**, **przenoszenia podsieci** oraz **ścisłej ochrony granic STP** zapobiega pętlom i kaskadowym awariom w kampusie.',
      keyConcepts: [
        {
          term: 'Współistnienie L3 (preferowane — podsieć na budynek)',
          detail: 'Nowe budynki Fabric dostają **świeże pule Anycast IP** (lub czysto przeniesione `/24` bez pozostawionych starych hostów). Stary rdzeń i Border SD-Access wymieniają prefiksy wyłącznie na Layer 3 przez BGP/OSPF **L3 Handoff** — zero rozciągniętych VLAN-ów, zero ryzyka STP.'
        },
        {
          term: 'L2 Border Handoff (tymczasowe rozciągnięcie podsieci)',
          detail: 'Gdy stare serwery, drukarki czy Wi-Fi wymuszają objęcie jednym VLAN-em zarówno starych szaf, jak i nowych szaf Fabric Edge, **węzeł Border uruchamia L2 Handoff**, mapując VN/VLAN fabricu na trunk do starego rdzenia, **gdzie stary SVI nadal pełni rolę bramy** (lub odwrotnie). Musi być **ściśle ograniczone czasowo** i usunięte po przeniesieniu ostatniej szafy.'
        },
        {
          term: 'Przeniesienie IP/bramy (Gateway Flip)',
          detail: 'Podczas L2 Handoff przenosisz przełączniki dostępowe szafa po szafie; gdy 100% szaf używających VLAN X znajdzie się na Fabric Edge, **wyłączasz stary SVI w rdzeniu**, uruchamiasz **Anycast Gateway** na Fabric Edge i usuwasz trunk L2 Handoff.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapobieganie konfliktom ARP podwójnej bramy',
          detail: 'Nigdy nie pozostawiaj **jednocześnie** aktywnych starego SVI HSRP/VRRP w rdzeniu oraz SD-Access Anycast Gateway w tym samym rozciągniętym VLAN — hosty otrzymają sprzeczne odpowiedzi ARP, a ruch rozszczepi się losowo między ścieżki L2 i L3.'
        },
        {
          title: 'Granica STP i higiena BPDU',
          detail: 'Na porcie L2 Handoff łączącym Border SD-Access ze starym rdzeniem STP **traktuj starszą stronę czysto**: przytnij VLAN-y wyłącznie do migrowanych, sprawdź położenie root bridge MST/Rapid-PVST na starym rdzeniu i **nigdy** nie wpinaj dwóch różnych portów dostępowych Fabric Edge z powrotem do starej sieci.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Starych przełączników dostępowych nie da się magicznie zaktualizować do Fabric Edge bez wsparcia ASIC Catalyst 9000 (np. 2960-X/3750-X). Nie łącz Border L2 Handoff z wymagającymi multicastu pierścieniami OT bez weryfikacji floodingu BUM oraz właściciela IGMP snooping.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Utrzymuj **kartę rollbacku dla każdej szafy**: stare panele krosowe/uplinki pozostają opisane i zasilane w rezerwie przez 24–72 godziny wygrzewania. Jeśli krytyczne aplikacje przestaną działać po przełączeniu, przepnij trunk szafy na stary port distribution i natychmiast przywróć ARP starego SVI.'
        }
      ],
      cliTitles: [
        'Weryfikacja L2 Handoff na SD-Access Border (Simulated evidence)',
        'Audyt przed wyłączeniem starego SVI w rdzeniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): trunk Border L2 Handoff przenosi wyłącznie migrowany VLAN (`1021`) z poprawnymi wpisami L2 LISP MAC oraz stabilnym STP; `show ip arp` na starym rdzeniu równomiernie maleje wraz z każdą przeniesioną szafą aż do końcowego Gateway Flip i czystego wyłączenia HSRP.',
      comparisonTable: {
        title: 'Porównanie strategii współistnienia brownfield',
        headers: ['Strategia', 'Promień awarii', 'Zmiana IP?', 'Czas trwania', 'Najlepsze zastosowanie'],
        rows: [
          ['L3 Handoff + nowe pule IP', 'Najmniejszy (izolacja per budynek)', 'Tak (odnowienie DHCP)', 'Preferowany stan docelowy', 'Budynki kampusu, piętra biurowe'],
          ['L2 Handoff (stara brama zostaje)', 'Średni (wspólny L2/STP)', 'Nie (zachowuje IP)', 'Tymczasowo (tygodnie/miesiące)', 'Stare drukarki/OT/statyczne IP'],
          ['L2 Handoff + Gateway Flip', 'Wysoki w chwili przełączenia', 'Nie (zachowuje IP)', 'Końcowy krok ruchu L2', 'Wycofywanie starych SVI rdzenia'],
          ['Most OTT Wireless', 'Niski–Średni', 'Nie', 'Tymczasowa migracja', 'AP czekające na wymianę Edge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po włączeniu L2 Handoff dla VLAN 1021 hosty losowo tracą osiągalność bramy domyślnej co kilka sekund',
          causes: [
            'Zarówno stary SVI HSRP/VRRP (`10.20.10.1`), jak i Fabric Anycast Gateway (`10.20.10.1`) są aktywne równocześnie.',
            'Blokowanie floodingu ARP lub flapowanie MAC między starym rdzeniem a Border.'
          ],
          resolution: [
            'Natychmiast wyłącz **zduplikowaną bramę** (pozostaw TYLKO stary SVI do przeniesienia 100% szaf albo wyłącz stary SVI po zakończeniu migracji).',
            'Upewnij się, że `show mac address-table` i `show lisp ... ethernet` przestały zgłaszać flapowanie MAC.'
          ]
        },
        {
          symptom: 'Zmigrowane hosty na Fabric Edge pingują sąsiadów w starej podsieci, ale żądania DHCP wygasają podczas L2 Handoff',
          causes: [
            'Brak `ip helper-address` / DHCP relay na Edge lub konflikt Option 82 ze snoopingiem na starym rdzeniu.',
            'Wyłączony flooding Broadcast/BUM dla VLAN-u L2-overlay w Catalyst Center.'
          ],
          resolution: [
            'Potwierdź, że **Layer 2 Flooding** jest włączony dla tej migrowanej puli w Catalyst Center na okres współistnienia.',
            'Sprawdź ustawienia zaufania DHCP snooping na trunku Border L2 Handoff oraz uplinku starego rdzenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego współistnienie L3 z nowymi pulami IP jest niemal zawsze bezpieczniejsze niż rozciąganie VLAN-ów przez L2 Handoff?',
          a: 'B1-B2: Ponieważ oddzielenie starej i nowej sieci routerami blokuje rozprzestrzenianie się pętli STP i problemów broadcast. Senior Detail: L2 Handoff sprzęga stare domeny awarii STP/HSRP bezpośrednio z fabriciem SD-Access, wymaga Layer 2 flooding (head-end replication/multicast) i niesie ryzyko konfliktu podwójnej bramy. Czysty **L3 Handoff z nowymi podsieciami Anycast** eliminuje te zagrożenia wszędzie tam, gdzie hosty używają DHCP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko niesie pozostawienie L2 Handoff po zakończeniu migracji?',
          a: 'B1-B2: Zostawia ukryty stały most między starą i nową siecią, psując czystą architekturę fabricu. Senior Detail: Nieaktualne L2 Handoff powiększają domeny rozgłoszeniowe, zużywają skalę/TCAM L2 LISP, komplikują diagnostykę STP i utrzymują stary rdzeń na ścieżce krytycznej. Każdy L2 Handoff musi mieć **datę wygaśnięcia i właściciela** w rejestrze migracji.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij krok "Gateway Flip" podczas migracji brownfield VLAN.',
          a: 'B1-B2: Gdy każdy przełącznik używający VLAN przeniesie się na nowy fabric, wyłączasz starą bramę i włączasz bramę fabricu. Senior Detail: Podczas współistnienia **stary SVI w rdzeniu jest bramą domyślną**, a węzły Fabric Edge mostkują VLAN X przez L2 Handoff. Po potwierdzeniu 0 aktywnych szaf na starym sprzęcie wyłączasz stary HSRP/SVI, promujesz **Fabric Anycast Gateway** + DHCP relay na Edge, sprawdzasz ARP/północny BGP i likwidujesz trunk L2.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zdefiniować obiektywne bramki Go/No-Go między falami migracji?',
          a: 'B1-B2: Stosuj mierzalne kryteria — zero strat pakietów, działające DHCP i potwierdzenie użytkowników pilotażowych — przed przejściem do kolejnego budynku. Senior Detail: Ustal pisemne bramki: (1) 100% krytycznych aplikacji zweryfikowanych z szafy pilotażowej, (2) skuteczność autoryzacji ISE >=99.5%, (3) zero flapów LISP/BGP/STP przez 72 godziny, (4) NOC ma aktualną dokumentację Assurance/runbook, (5) właściciel rollbacku zatwierdził gotowość.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Etapowy plan przełączenia brownfield dla 4 budynków',
        objectives: [
          'Poprawnie rozdzielić budynki między L3 i L2 Handoff',
          'Opracować listę kontrolną Gateway Flip bez konfliktu podwójnej bramy'
        ],
        steps: [
          'Przypisz Building A (laptopy DHCP), Building B (sprzęt labowy ze statycznymi IP), Building C (drukarki + Wi-Fi) i Building D (stare 2960-X) do właściwych metod współistnienia.',
          'Zapisz dokładne kroki przed przełączeniem, w trakcie przełączenia i 15-minutowego rollbacku dla Building B VLAN 1025 (`10.25.0.0/24`).',
          'Stwórz 5-punktową kartę Go/No-Go podpisywaną przez Network, Security, App Owner i NOC.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. sda5c4-wlind-assurance-telemetry-dr
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-assurance-telemetry-dr',
    {
      title: 'Операційний моніторинг, індекси здоровʼя Assurance, телеметрія та Backup/DR для фабрики',
      designBrief:
        'Експлуатуйте Cisco SD-Access проактивно, поєднуючи індекси здоровʼя Catalyst Center Assurance, потокову телеметрію/Syslog/SNMP/NetFlow, інтеграцію із зовнішнім SIEM та перевірені процедури офлайн Backup і Disaster Recovery (DR) для Catalyst Center і ISE.',
      overview:
        'Фабрика SD-Access виходить з ладу непомітно, коли оператори чекають тікетів від користувачів замість аналізу **телеметрії control plane**. **Catalyst Center Assurance** обʼєднує індекси здоровʼя Network, Client (Wired/Wireless) та Application на основі streaming telemetry, Syslog, SNMP, NetFlow/ETA й ISE pxGrid. Не менш критичне **Disaster Recovery**: Catalyst Center **НЕ** знаходиться на живому шляху пакетів — наявний трафік переживає його падіння — але втрата бекапів означає втрату всієї бази оркестрації та наміру шаблонів.',
      keyConcepts: [
        {
          term: '3 стовпи індексів здоровʼя Assurance',
          detail: '**Network Health** відстежує CPU/памʼять/оптику/BGP/IS-IS/стан control plane фабрики. **Client Health** контролює онбординг 802.1X, затримки DHCP, RSSI/SNR і час роумінгу. **Application Health** використовує NetFlow/NBAR2/AVC для SaaS і ERP. Показники нижче 7/10 спрямовують цільовий тріаж **до** виникнення P1-інцидентів.'
        },
        {
          term: 'Радіус відмови при падінні Catalyst Center',
          detail: 'Якщо **кластер Catalyst Center повністю виходить з ладу**, **поточний дротовий і бездротовий трафік користувачів продовжує працювати**, адже IS-IS, LISP, VXLAN і Border BGP живуть нативно на комутаторах і WLC. Проте до відновлення втрачаються видимість Assurance, SWIM, Provisioning і нові автоматичні зміни.'
        },
        {
          term: 'HA-кластер із 3 вузлів та офлайн Backup/DR',
          detail: 'Великі підприємства запускають **3-вузловий кластер Catalyst Center** для внутрішньої відмовостійкості плюс опціональний **active/standby Disaster Recovery (DR)** у географічно різних ЦОД — із нічними офлайн-бекапами через **NFS/SSH-SFTP/RSYNC**, що охоплюють **Automation DB** та **Assurance Data**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Зовнішня інтеграція: ITSM і SIEM',
          detail: 'Пересилайте події Assurance та Syslog/webhook рівня P1/P2 до **ServiceNow/PagerDuty** і **SIEM (Splunk/Sentinel/QRadar)** — відфільтровуючи інформаційний шум, щоб аналітики NOC отримували лише дієві сповіщення (наприклад, *LISP CP unreachable*, *Border BGP down*, *DHCP pool >85%*).'
        },
        {
          title: 'Цілісність бекапів і тестування відновлення',
          detail: 'Неперевірений бекап — це припущення, а не DR. Плануйте автоматичні **щоденні бекапи Automation** та **щотижневі бекапи Assurance**, відстежуйте сповіщення про збої резервного копіювання, шифруйте зовнішнє сховище й виконуйте **tabletop або sandbox-тест відновлення** принаймні раз на рік — особливо перед великими оновленнями Catalyst Center.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Інтенсивні **NetFlow / Streaming Telemetry** до Catalyst Center потребують сайзингу IP колекторів, синхронізації NTP (розбіжність <100 ms) і QoS-полісінгу, щоб телеметрія ніколи не забивала канали out-of-band керування й не навантажувала CPU старішого заліза.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте незалежний **резервний моніторинг read-only CLI / SSH jump-host + SNMP/Syslog** (поза Catalyst Center), щоб команда експлуатації не осліпла, якщо сам кластер Catalyst Center потребуватиме екстреного відновлення або DR-перемикання.'
        }
      ],
      cliTitles: [
        'Перевірка експорту телеметрії, Syslog та NetFlow на комутаторі (Simulated evidence)',
        'Незалежний аудит здоровʼя фабрики через CLI (резерв без CatC) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): підписки телеметрії мають стан `Valid`/`Active` у бік Catalyst Center `10.100.1.10`, NTP синхронізовано на рівні stratum 2–3, а резервний CLI-скрипт незалежно підтверджує здоровʼя IS-IS, BGP і LISP Pub/Sub.',
      troubleshooting: [
        {
          symptom: 'Catalyst Center Assurance показує "No Data" або застарілі індекси здоровʼя для половини будівлі, хоча комутатори UP',
          causes: [
            'Розбіжність годинника NTP перевищує допуск або порти телеметрії/Syslog/SNMP заблоковані ACL керування.',
            'Невідповідність облікових даних SNMPv3/CLI у Catalyst Center Assurance після ротації паролів.'
          ],
          resolution: [
            'Перевірте `show ntp status` і переконайтеся, що firewall/ACL пропускає Syslog (UDP 514), SNMP (UDP 161/162), NetFlow та gRPC telemetry між комутаторами і `10.100.1.10`.',
            'Перевірте **Inventory Sync Status** у Catalyst Center та повторно валідуйте облікові дані SNMPv3/CLI.'
          ]
        },
        {
          symptom: 'Автоматичний офлайн-бекап Catalyst Center непомітно падає 14 ночей поспіль',
          causes: [
            'Цільове сховище NFS/SFTP заповнилося або ротація SSH-ключів зламала автентифікацію.',
            'Webhook сповіщення про збій бекапу не було направлено до черги тікетів NOC.'
          ],
          resolution: [
            'Перегляньте журнали Backup Manager, очистіть/розширте сховище та перевірте права запису SSH/NFS.',
            'Спрямуйте події збою бекапу напряму в чергу P2 ITSM — ніколи не покладайтеся на ручну перевірку GUI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи зупиняє повне падіння кластера Catalyst Center живий користувацький трафік у SD-Access?',
          a: 'B1-B2: Ні, користувачі продовжують працювати, бо вся пересилка трафіку відбувається прямо на комутаторах і контролерах Wi-Fi. Senior Detail: Catalyst Center — це **площина керування й автоматизації**, а не inline-пристрій data чи control plane. Поточні IS-IS, LISP, VXLAN, Border BGP та активні сесії ISE виживають. Зупиняються лише провізіонінг, видимість Assurance і SWIM (на відміну від цього, падіння **ISE** блокує нові входи 802.1X/MAB!).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому точна синхронізація NTP критична для тріажу в SD-Access Assurance?',
          a: 'B1-B2: Тому що потрібні однакові мітки часу для зіставлення журналів комутаторів, WLC і ISE. Senior Detail: Assurance зшиває події з багатьох незалежних пристроїв (роумінг AP, Edge SISF, WLC CAPWAP, ISE RADIUS, Border BGP). Розбіжність часу навіть на кілька секунд плутає причинно-наслідкові звʼязки, ламає хронологію Client 360 і перевірку сертифікатів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому підприємство все одно має підтримувати легкий CLI/Syslog-моніторинг поза Catalyst Center?',
          a: 'B1-B2: Якщо сам Catalyst Center впаде, вам усе одно потрібен запасний спосіб бачити стан мережі. Senior Detail: Не тримайте **єдиний** інструмент сповіщень усередині системи, якою керуєте. Потокова передача критичних пасток BGP/IS-IS/LISP/PSU напряму в незалежний SIEM/NMS гарантує видимість під час оновлень або DR-перемикань Catalyst Center.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між Automation Backup і Assurance Backup у Catalyst Center?',
          a: 'B1-B2: Automation backup зберігає проєкти й налаштування мережі, а Assurance backup — історичні журнали та графіки здоровʼя. Senior Detail: **Automation backups** (невеликі, щоденні) захищають Intent, ієрархію сайтів, шаблони, метадані SWIM та облікові дані — обовʼязкові для відновлення DR. **Assurance backups** (значно більші, щотижневі) зберігають історичну аналітику й часові ряди. Обидва мають лежати **поза пристроєм** на перевіреному зашифрованому сховищі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Складання runbook спостережуваності та DR для SD-Access',
        objectives: [
          'Розрізнити виживання data plane і втрату площини керування',
          'Задати вимірювані цілі RPO/RTO для CatC та ISE'
        ],
        steps: [
          'Побудуйте таблицю впливу збоїв для користувачів/адмінів при: (a) падінні Catalyst Center, (b) падінні ISE PAN, (c) падінні одного ISE PSN, (d) падінні одного CP.',
          'Визначте RPO/RTO, частоту бекапів, шифрування та зовнішнє сховище для Automation і Assurance backups.',
          'Виберіть 6 найкритичніших сповіщень для маршрутизації в P1/P2 ITSM без засмічення NOC шумом.'
        ]
      }
    },
    {
      title: 'Monitorowanie operacyjne, wskaźniki zdrowia Assurance, telemetria oraz Backup/DR dla fabricu',
      designBrief:
        'Prowadź proaktywną eksploatację Cisco SD-Access, łącząc wskaźniki zdrowia Catalyst Center Assurance, streaming telemetry/Syslog/SNMP/NetFlow, eksport do zewnętrznego SIEM oraz przetestowane procedury zewnętrznego Backup i Disaster Recovery (DR) dla Catalyst Center i ISE.',
      overview:
        'Fabric SD-Access zawodzi po cichu, gdy operatorzy czekają na zgłoszenia użytkowników zamiast czytać **telemetrię control plane**. **Catalyst Center Assurance** agreguje oceny Network, Client (Wired/Wireless) i Application z streaming telemetry, Syslog, SNMP, NetFlow/ETA oraz ISE pxGrid. Równie krytyczne jest **Disaster Recovery**: Catalyst Center **NIE** leży w ścieżce przekazywania ruchu — bieżący ruch przetrwa jego awarię — lecz utrata kopii zapasowych oznacza utratę całej bazy orkiestracji i intencji szablonów.',
      keyConcepts: [
        {
          term: '3 filary wskaźników zdrowia Assurance',
          detail: '**Network Health** śledzi CPU/pamięć/optykę/BGP/IS-IS/stan control plane fabricu. **Client Health** mierzy onboarding 802.1X, opóźnienia DHCP, RSSI/SNR i czas roamingu. **Application Health** wykorzystuje NetFlow/NBAR2/AVC dla SaaS i ERP. Wyniki poniżej 7/10 uruchamiają ukierunkowany triaż **zanim** wystąpi awaria P1.'
        },
        {
          term: 'Promień awarii przy niedostępności Catalyst Center',
          detail: 'Jeśli **klaster Catalyst Center całkowicie przestanie działać**, **bieżący ruch przewodowy i bezprzewodowy użytkowników działa nadal**, ponieważ IS-IS, LISP, VXLAN i Border BGP działają natywnie na przełącznikach i WLC. Do czasu odtworzenia tracisz jednak widoczność Assurance, SWIM, Provisioning oraz nowe automatyczne zmiany.'
        },
        {
          term: '3-węzłowy klaster HA i zewnętrzny Backup/DR',
          detail: 'Produkcyjne organizacje uruchamiają **3-węzłowy klaster Catalyst Center** dla HA wewnątrz klastra oraz opcjonalne **active/standby Disaster Recovery (DR)** w geograficznie oddzielnych centrach danych — z nocnymi kopiami poza urządzeniem przez **NFS/SSH-SFTP/RSYNC** obejmującymi **Automation DB** i **Assurance Data**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Integracja zewnętrzna: ITSM i SIEM',
          detail: 'Przekazuj alerty Assurance oraz Syslog/webhook poziomu P1/P2 do **ServiceNow/PagerDuty** i **SIEM (Splunk/Sentinel/QRadar)** — odfiltrowując szum informacyjny, aby analitycy NOC otrzymywali wyłącznie konkretne sygnały (np. *LISP CP unreachable*, *Border BGP down*, *DHCP pool >85%*).'
        },
        {
          title: 'Integralność kopii zapasowych i testy odtworzenia',
          detail: 'Nieprzetestowany backup to założenie, a nie DR. Zaplanuj automatyczne **codzienne kopie Automation** i **cotygodniowe kopie Assurance**, monitoruj alerty nieudanych zadań, szyfruj zewnętrzną pamięć masową oraz wykonuj **test odtworzenia (tabletop lub sandbox)** co najmniej raz w roku — szczególnie przed dużymi aktualizacjami Catalyst Center.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Wysoki wolumen **NetFlow / Streaming Telemetry** do Catalyst Center wymaga zwymiarowania IP kolektorów, synchronizacji NTP (dryf <100 ms) oraz policingu QoS, aby telemetria nie przeciążała łączy zarządzania out-of-band ani CPU starszych urządzeń.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Utrzymuj niezależny **zapasowy monitoring read-only CLI / SSH jump-host + SNMP/Syslog** (poza Catalyst Center), aby zespół operacyjny nie był ślepy podczas awaryjnej odbudowy lub przełączenia DR klastra Catalyst Center.'
        }
      ],
      cliTitles: [
        'Sprawdzenie eksportu telemetrii, Syslog i NetFlow na przełączniku (Simulated evidence)',
        'Niezależny audyt zdrowia fabricu przez CLI (rezerwa bez CatC) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): subskrypcje telemetrii mają status `Valid`/`Active` kierując dane do Catalyst Center `10.100.1.10`, NTP jest zsynchronizowany na stratum 2–3, a awaryjny skrypt CLI niezależnie potwierdza poprawność IS-IS, BGP i LISP Pub/Sub.',
      troubleshooting: [
        {
          symptom: 'Catalyst Center Assurance wyświetla "No Data" lub nieaktualne oceny dla połowy budynku mimo działających przełączników',
          causes: [
            'Dryf zegara NTP przekracza tolerancję albo porty telemetrii/Syslog/SNMP blokuje ACL zarządzający.',
            'Niezgodność poświadczeń SNMPv3/CLI w Catalyst Center Assurance po rotacji haseł.'
          ],
          resolution: [
            'Zweryfikuj `show ntp status` i upewnij się, że firewall/ACL przepuszcza Syslog (UDP 514), SNMP (UDP 161/162), NetFlow oraz gRPC telemetry między przełącznikami a `10.100.1.10`.',
            'Sprawdź **Inventory Sync Status** w Catalyst Center i ponownie zweryfikuj poświadczenia SNMPv3/CLI.'
          ]
        },
        {
          symptom: 'Automatyczny zewnętrzny backup Catalyst Center cicho kończy się błędem przez 14 kolejnych nocy',
          causes: [
            'Docelowy zasób NFS/SFTP zapełnił się lub rotacja kluczy SSH przerwała uwierzytelnianie.',
            'Webhook błędu kopii zapasowej nie był podłączony do kolejki zgłoszeń NOC.'
          ],
          resolution: [
            'Sprawdź logi Backup Manager, zwolnij/rozszerz przestrzeń i ponownie przetestuj uprawnienia zapisu SSH/NFS.',
            'Kieruj zdarzenia awarii backupu wprost do kolejki P2 ITSM — nigdy nie polegaj wyłącznie na ręcznym sprawdzaniu GUI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy całkowita awaria klastra Catalyst Center zatrzymuje bieżący ruch użytkowników w SD-Access?',
          a: 'B1-B2: Nie, użytkownicy pracują dalej, ponieważ przekazywanie ruchu odbywa się bezpośrednio na przełącznikach i kontrolerach Wi-Fi. Senior Detail: Catalyst Center to **płaszczyzna zarządzania i automatyzacji**, a nie element inline data czy control plane. Istniejące IS-IS, LISP, VXLAN, Border BGP i aktywne sesje ISE działają dalej. Zatrzymują się wyłącznie prowizjonowanie, widoczność Assurance i SWIM (natomiast awaria **ISE** wpływa na nowe logowania 802.1X/MAB!).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dokładna synchronizacja NTP jest kluczowa w diagnostyce SD-Access Assurance?',
          a: 'B1-B2: Ponieważ potrzebujesz spójnych znaczników czasu, aby zestawiać logi z przełączników, kontrolerów WLC i ISE. Senior Detail: Assurance łączy zdarzenia z wielu niezależnych urządzeń (roaming AP, Edge SISF, WLC CAPWAP, ISE RADIUS, Border BGP). Nawet kilkusekundowy dryf zegara zaburza ciąg przyczynowo-skutkowy, psuje osie czasu Client 360 i weryfikację certyfikatów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego organizacja powinna mimo wszystko utrzymywać lekki monitoring CLI/Syslog poza Catalyst Center?',
          a: 'B1-B2: Jeśli sam Catalyst Center ulegnie awarii, nadal potrzebujesz zapasowego sposobu obserwowania sieci. Senior Detail: Nie umieszczaj **jedynego** systemu alertowania wewnątrz narzędzia, którym zarządzasz. Przesyłanie krytycznych trapów BGP/IS-IS/LISP/PSU prosto do niezależnego SIEM/NMS gwarantuje widoczność podczas aktualizacji lub przełączeń DR klastra Catalyst Center.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między Automation Backup a Assurance Backup w Catalyst Center?',
          a: 'B1-B2: Automation backup zapisuje projekty i ustawienia sieci, a Assurance backup — historyczne logi i wykresy kondycji. Senior Detail: **Automation backups** (małe, codzienne) chronią Intent, hierarchię lokalizacji, szablony, metadane SWIM i poświadczenia — niezbędne do odbudowy DR. **Assurance backups** (znacznie większe, cotygodniowe) przechowują historyczną analitykę i szeregi czasowe. Oba muszą znajdować się **poza urządzeniem** na przetestowanym szyfrowanym magazynie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Runbook obserwowalności i DR dla SD-Access',
        objectives: [
          'Rozróżnić przetrwanie data plane od utraty płaszczyzny zarządzania',
          'Określić mierzalne cele RPO/RTO dla CatC i ISE'
        ],
        steps: [
          'Zbuduj tabelę wpływu awarii na użytkowników/administratorów dla: (a) awarii Catalyst Center, (b) awarii ISE PAN, (c) awarii pojedynczego ISE PSN, (d) awarii pojedynczego CP.',
          'Zdefiniuj RPO/RTO, częstotliwość kopii, szyfrowanie i zewnętrzną lokalizację zarówno dla Automation, jak i Assurance backup.',
          'Wskaż 6 najbardziej krytycznych alertów kierowanych do P1/P2 ITSM bez zalewania NOC szumem.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. sda5c4-wlind-licensing-lifecycle-day2
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-wlind-licensing-lifecycle-day2',
    {
      title: 'Ліцензування SD-Access, EoL/життєвий цикл обладнання та контроль змін Day-2',
      designBrief:
        'Керуйте комерційними та управлінськими ризиками багаторічних середовищ SD-Access: рівнями ліцензій Network/DNA, Smart Licensing (CSSM/SLR), бюджетами оновлення EoL/EoS та суворими процесами контролю змін Day-2.',
      overview:
        'Технічна досконалість руйнується, коли проєкт зупиняється через **прострочені підписки, хибні рівні ліцензій або обладнання End-of-Life (EoL)**. Cisco SD-Access привʼязує ключові функції (**Fabric Edge/Border/CP, Policy Extended Node, TrustSec SGACL, Catalyst Center Assurance**) до **Network Advantage + DNA Advantage** (або Essentials для обмежених сценаріїв — завжди звіряйтеся з чинними гідами Cisco) через **Smart Licensing Using Policy (SLUP)**. Поєднуйте гігієну ліцензій із дисципліною **Day-2 Change Advisory Board (CAB)** для підтримання аудиторської готовності мультисайтових фабрик.',
      keyConcepts: [
        {
          term: 'Поділ ліцензій Network і DNA',
          detail: '**Network Essentials/Advantage** — це безстрокове право на обладнання (базові IS-IS, BGP, LISP, VXLAN в Advantage). **DNA Essentials/Advantage** — це **строкова підписка** (3/5/7 років), яка відкриває автоматизацію Catalyst Center, аналітику Assurance, SWIM та розширену оркестрацію SD-Access. Ніколи не припускайте, що строк підписки збігається з циклом заміни заліза.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP)',
          detail: 'Замінює стару жорстку онлайн-резервацію на **звітність за політикою** через **CSSM (Cloud)**, **CSLU (локальний колектор)** або **Specific License Reservation (SLR)** для ізольованих оборонних/OT-заводів.'
        },
        {
          term: 'Відстеження EoL / EoS та Day-2 CAB',
          detail: 'Слідкуйте за **End-of-Sale (EoS), End-of-SW-Maintenance та Last Day of Support (LDoS)** прямо у звітах Compliance/Lifecycle Catalyst Center разом із **матрицею ризиків CAB**, яка відокремлює стандартні зміни (правка порту доступу) від великих змін (route-map Border, push матриці SGACL, SWIM).'
        }
      ],
      architectureDetails: [
        {
          title: 'Що відбувається після завершення підписки DNA?',
          detail: 'Згідно з моделлю Cisco perpetual/term, **жива пересилка трафіку (Network Advantage)** продовжує працювати; проте **функції підписки DNA** (телеметрія Assurance у Catalyst Center, автоматизований провізіонінг, онбординг Day-0, оновлення підтримки) втрачають право використання — створюючи ризики під час аудитів та оновлення безпеки.'
        },
        {
          title: 'Ліцензування ізольованих і OT-майданчиків (SLR / CSLU)',
          detail: 'Засекречені обʼєкти та ізольовані заводи не можуть звертатися до `tools.cisco.com`. Плануйте **CSLU (внутрішній проксі)** або **SLR (офлайн-резервацію)** ще на етапі закупівлі, щоб попередження про комплаєнс не стали сюрпризом на аудиті.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Замовлення **Network Essentials** для Catalyst 9300/IE-3400, запланованих як **Fabric Edge, Border або PEN**, блокує повний функціонал SD-Access (пізніше доведеться купувати дорожчі RTU-апгрейди). Завжди звіряйте точні SKU специфікації з **чинними Cisco SD-Access Ordering/Compatibility Matrix**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Стандартизуйте **резервні копії Intent у Git** (експорт JSON/Terraform/Ansible пулів IP, VN, матриць SGT, шаблонів Day-N) і вимагайте **взаємно перевірені тікети CAB + план відкату** для кожної зміни матриці, політики Border або просування прошивки.'
        }
      ],
      cliTitles: [
        'Аудит Smart Licensing Using Policy (SLUP) (Simulated evidence)',
        'Інвентаризація обладнання та серійних номерів життєвого циклу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show license summary` підтверджує активність `network-advantage` і `dna-advantage` без прострочених/незареєстрованих аномалій; `show license status` підтверджує затверджений режим транспорту (CSSM/CSLU/SLR) відповідно до політики безпеки.',
      troubleshooting: [
        {
          symptom: 'Щойно встановлений Catalyst 9300 не можна призначити на роль Fabric Edge або Border під час провізіонінгу',
          causes: [
            'Комутатор надійшов із ліцензією **Network Essentials** замість **Network Advantage**.',
            'Рівень завантажуваної ліцензії не активовано перезавантаженням після додавання PAK/RTU.'
          ],
          resolution: [
            'Виконайте `show license summary` і `show version | include License Level`.',
            'Придбайте та застосуйте ліцензію **Advantage** (`license boot level network-advantage addon dna-advantage`) і заплануйте перезавантаження у вікні змін.'
          ]
        },
        {
          symptom: 'Ізольовані заводські комутатори постійно генерують попередження про прострочену звітність Smart Licensing',
          causes: [
            'Комутатор налаштовано на прямий хмарний транспорт CSSM без виходу в інтернет.',
            'Офлайн-експорт звіту RUM або резервація SLR не були виконані.'
          ],
          resolution: [
            'Налаштуйте затверджений **локальний колектор CSLU** або розгорніть **SLR (Specific License Reservation)** за стандартом безпеки офлайн-сайту.',
            'Заплануйте щоквартальне офлайн-завантаження звітів RUM при роботі в ізольованому режимі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка операційна різниця між Network Advantage та DNA Advantage у SD-Access?',
          a: 'B1-B2: Network Advantage — це постійна ліцензія самого комутатора; DNA Advantage — це періодична підписка на автоматизацію та моніторинг у Catalyst Center. Senior Detail: **Network Advantage** є безстроковою і покриває базову роботу комутатора (IS-IS, BGP, LISP, VXLAN, TrustSec). **DNA Advantage** — це повторювана 3/5/7-річна підписка для оркестрації Catalyst Center, Assurance, SWIM і комплаєнсу. Плутанина рівнів спричиняє затримки закупівель або відсутність функцій.',
          difficulty: 'Senior'
        },
        {
          q: 'Що зламається фінансово або операційно, якщо оновлювати залізо раз на 7 років, але купити 3-річні ліцензії DNA?',
          a: 'B1-B2: На половині життєвого циклу комутатора прийде неочікуваний рахунок на продовження. Senior Detail: **Ко-термінування** (або узгодження строків DNA через Enterprise Agreement) із циклом заміни обладнання прибирає раптові стрибки OpEx і запобігає втраті Assurance/TAC у середині терміну. Завжди показуйте фінансовому відділу **5–7-річний TCO**, а не лише CapEx першого року.',
          difficulty: 'Principal'
        },
        {
          q: 'Як працювати зі Smart Licensing на повністю ізольованому заводі без доступу до інтернету?',
          a: 'B1-B2: Використовуйте внутрішній сервер ліцензій або офлайн-файл, щоб комутаторам не доводилося виходити в інтернет. Senior Detail: Розгорніть **Cisco Smart License Utility (CSLU)** у зоні керування з контрольованим ручним завантаженням файлів RUM або **Specific License Reservation (SLR)** для суворих ізольованих зон OT/оборони.',
          difficulty: 'Senior'
        },
        {
          q: 'Які запобіжники контролю змін Day-2 захищають від випадкових збоїв кампусу в SD-Access?',
          a: 'B1-B2: Класифікуйте зміни за ризиком, заздалегідь рецензуйте великі та щоразу майте перевірений план відкату. Senior Detail: Розділяйте **стандартні попередньо затверджені зміни** (профіль одного порту) і **звичайні/великі зміни CAB** (push матриці SGACL, BGP-фільтри Border, Golden Images SWIM, політики ISE). Зберігайте експортовані шаблони/наміри в **Git**, тестуйте в лабораторії/канарковій шафі та дотримуйтеся правила чотирьох очей.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 5-річна матриця ліцензування, EoL і управління CAB для SD-Access',
        objectives: [
          'Узгодити SKU специфікації з ролями вузлів фабрики',
          'Спроєктувати зручну класифікацію змін Day-2'
        ],
        steps: [
          'Складіть таблицю BOM із рівнем ліцензій Network/DNA для Edge (C9300), Border/CP (C9500), Intermediate (C9500), Industrial PEN (IE-3400) і AP (C9100).',
          'Класифікуйте 8 типових завдань Day-2 на потоки Standard, Normal і Emergency CAB із визначенням затверджувача та SLA відкату.',
          'Сформулюйте 3 закупівельні запитання перед підписанням 5-річної угоди Enterprise Agreement (EA).'
        ]
      }
    },
    {
      title: 'Licencjonowanie SD-Access, cykl życia/EoL sprzętu oraz kontrola zmian Day-2',
      designBrief:
        'Zarządzaj ryzykiem komercyjnym i zarządczym w wieloletnich środowiskach SD-Access: poziomami licencji Network/DNA, Smart Licensing (CSSM/SLR), budżetami odświeżania EoL/EoS oraz ścisłymi procesami kontroli zmian Day-2.',
      overview:
        'Doskonałość techniczna załamuje się, gdy projekt utyka przez **wygasłe subskrypcje, błędne poziomy licencji lub sprzęt End-of-Life (EoL)**. Cisco SD-Access wiąże kluczowe funkcje (**Fabric Edge/Border/CP, Policy Extended Node, TrustSec SGACL, Catalyst Center Assurance**) z **Network Advantage + DNA Advantage** (lub Essentials dla ograniczonych przypadków — zawsze sprawdzaj aktualne przewodniki Cisco) poprzez **Smart Licensing Using Policy (SLUP)**. Połącz higienę licencyjną z dyscypliną **Day-2 Change Advisory Board (CAB)**, aby utrzymać wielolokalizacyjne fabryki w pełnej zgodności.',
      keyConcepts: [
        {
          term: 'Podział licencji Network vs DNA',
          detail: '**Network Essentials/Advantage** to bezterminowe uprawnienie sprzętowe (IS-IS, BGP, LISP, podstawy VXLAN w Advantage). **DNA Essentials/Advantage** to **subskrypcja terminowa** (3/5/7 lat) odblokowująca automatyzację Catalyst Center, analitykę Assurance, SWIM i zaawansowaną orkiestrację SD-Access. Nigdy nie zakładaj, że okres subskrypcji pokrywa się z cyklem wymiany sprzętu.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP)',
          detail: 'Zastępuje dawną sztywną rezerwację online **raportowaniem opartym na polityce** przez **CSSM (Cloud)**, **CSLU (lokalny kolektor)** lub **Specific License Reservation (SLR)** dla odizolowanych fabryk obronnych/OT.'
        },
        {
          term: 'Śledzenie EoL / EoS i Day-2 CAB',
          detail: 'Monitoruj **End-of-Sale (EoS), End-of-SW-Maintenance oraz Last Day of Support (LDoS)** bezpośrednio w widokach Compliance/Lifecycle w Catalyst Center wraz z **macierzą ryzyka CAB**, rozdzielającą zmiany standardowe (profil pojedynczego portu) od dużych (route-map Border, push macierzy SGACL, SWIM).'
        }
      ],
      architectureDetails: [
        {
          title: 'Co się dzieje po wygaśnięciu subskrypcji DNA?',
          detail: 'Zgodnie z modelem Cisco perpetual/term **bieżące przekazywanie ruchu (Network Advantage)** działa dalej; jednak **funkcje subskrypcji DNA** (telemetria Assurance w Catalyst Center, automatyczne prowizjonowanie, onboarding Day-0, odnowienie wsparcia) tracą uprawnienie — wystawiając operacje na luki audytowe i bezpieczeństwa.'
        },
        {
          title: 'Licencjonowanie air-gapped i OT (SLR / CSLU)',
          detail: 'Zakłady o wysokim rygorze bezpieczeństwa i odizolowane fabryki nie mogą łączyć się z `tools.cisco.com`. Zaplanuj **CSLU (wewnętrzny proxy)** lub **SLR (rezerwację offline)** już podczas zakupów, aby alerty zgodności nie zaskoczyły audytów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zamówienie **Network Essentials** na Catalyst 9300/IE-3400 przeznaczony jako **Fabric Edge, Border lub PEN** blokuje pełne funkcje SD-Access (wymusza późniejszy droższy upgrade RTU). Zawsze sprawdzaj dokładne SKU w **aktualnej macierzy Cisco SD-Access Ordering/Compatibility Matrix**.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Ustandaryzuj **kopie zapasowe Intent w Git** (eksporty JSON/Terraform/Ansible pul IP, VN, macierzy SGT, szablonów Day-N) i wymagaj **recenzowanych zgłoszeń CAB + planu rollbacku** przy każdej zmianie macierzy, polityki Border czy promocji firmware.'
        }
      ],
      cliTitles: [
        'Audyt Smart Licensing Using Policy (SLUP) (Simulated evidence)',
        'Inwentaryzacja sprzętu i numerów seryjnych cyklu życia (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show license summary` potwierdza aktywność `network-advantage` i `dna-advantage` bez wygasłych/niezarejestrowanych anomalii; `show license status` wskazuje zatwierdzony tryb transportu (CSSM/CSLU/SLR) zgodny z polityką bezpieczeństwa.',
      troubleshooting: [
        {
          symptom: 'Nowo zainstalowanego Catalyst 9300 nie można przypisać do roli Fabric Edge ani Border podczas prowizjonowania',
          causes: [
            'Przełącznik dostarczono z licencją **Network Essentials** zamiast **Network Advantage**.',
            'Poziom licencji startowej nie został aktywowany restartem po wprowadzeniu PAK/RTU.'
          ],
          resolution: [
            'Uruchom `show license summary` oraz `show version | include License Level`.',
            'Zakup i zastosuj licencję **Advantage** (`license boot level network-advantage addon dna-advantage`), a następnie zaplanuj reload w oknie serwisowym.'
          ]
        },
        {
          symptom: 'Przełączniki w fabryce air-gapped generują ciągłe ostrzeżenia o zaległym raportowaniu Smart Licensing',
          causes: [
            'Przełącznik skonfigurowano pod bezpośredni transport chmurowy CSSM bez wyjścia do internetu.',
            'Nigdy nie wykonano eksportu raportu RUM offline ani rezerwacji SLR.'
          ],
          resolution: [
            'Skonfiguruj zatwierdzony **lokalny kolektor CSLU** lub wdróż **SLR (Specific License Reservation)** zgodnie z polityką bezpieczeństwa lokalizacji offline.',
            'Zaplanuj kwartalne ręczne przesyłanie raportów RUM w trybie odłączonym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest operacyjna różnica między Network Advantage a DNA Advantage w SD-Access?',
          a: 'B1-B2: Network Advantage to stała licencja na sam przełącznik, a DNA Advantage to okresowa subskrypcja na automatyzację i monitoring w Catalyst Center. Senior Detail: **Network Advantage** jest bezterminowa i obejmuje funkcje bazowe przełącznika (IS-IS, BGP, LISP, VXLAN, TrustSec). **DNA Advantage** to odnawialna 3/5/7-letnia subskrypcja wymagana dla orkiestracji Catalyst Center, Assurance, SWIM i zgodności. Pomylenie poziomów opóźnia zakupy lub odcina funkcje.',
          difficulty: 'Senior'
        },
        {
          q: 'Co psuje się finansowo lub operacyjnie przy 7-letnim cyklu wymiany sprzętu i zakupie 3-letnich licencji DNA?',
          a: 'B1-B2: W połowie życia przełącznika pojawia się niespodziewany rachunek za odnowienie. Senior Detail: **Wspólne wyrównanie terminów (co-termination)** lub Enterprise Agreement dopasowane do cyklu sprzętu usuwa nagłe skoki OpEx i chroni przed utratą Assurance/TAC w środku eksploatacji. Zawsze pokazuj działowi finansów **5–7-letni TCO**, a nie wyłącznie CapEx pierwszego roku.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obsłużyć Smart Licensing w odizolowanej fabryce air-gapped bez dostępu do internetu?',
          a: 'B1-B2: Użyj wewnętrznego serwera licencji albo pliku offline, aby przełączniki nie musiały łączyć się z internetem. Senior Detail: Wdróż **Cisco Smart License Utility (CSLU)** w strefie zarządzania z kontrolowanym ręcznym przesyłaniem plików RUM albo **Specific License Reservation (SLR)** dla ścisłych stref OT/obronnych.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie mechanizmy kontroli zmian Day-2 zapobiegają przypadkowym awariom kampusu w SD-Access?',
          a: 'B1-B2: Klasyfikuj zmiany według ryzyka, przeglądaj duże z wyprzedzeniem i zawsze miej przetestowany plan rollbacku. Senior Detail: Rozdzielaj **standardowe wstępnie zatwierdzone zmiany** (profil jednego portu) od **zwykłych/dużych zmian CAB** (push macierzy SGACL, filtry BGP na Border, Golden Images SWIM, polityki ISE). Przechowuj szablony/intencje w **Git**, testuj w labie/szafie kanarkowej i wymuszaj przegląd „czterech oczu”.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 5-letnia macierz licencjonowania, EoL i zarządzania CAB dla SD-Access',
        objectives: [
          'Dopasować SKU z BOM do ról węzłów fabricu',
          'Zaprojektować sprawną klasyfikację zmian Day-2'
        ],
        steps: [
          'Zbuduj tabelę BOM z poziomami licencji Network/DNA dla Edge (C9300), Border/CP (C9500), Intermediate (C9500), Industrial PEN (IE-3400) i AP (C9100).',
          'Zaklasyfikuj 8 typowych zadań Day-2 do ścieżek Standard, Normal i Emergency CAB z określonym zatwierdzającym i SLA rollbacku.',
          'Wskaż 3 pytania zakupowe przed podpisaniem 5-letniej umowy Enterprise Agreement (EA).'
        ]
      }
    }
  );

  // =========================================================================
  // 11. sda5c4-ops-l1-l7-methodology
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-l1-l7-methodology',
    {
      title: 'Системна методологія тріажу SD-Access від L1 до L7 (від Underlay до Border)',
      designBrief:
        'Замініть хаотичні здогадки на детерміновану 5-площинну послідовність діагностики SD-Access — Underlay (L1–L3) → онбординг/ISE → LISP Control Plane → VXLAN/Policy Data Plane → Border/Fusion/App — мінімізуючи MTTR під час багатошарових інцидентів.',
      overview:
        'Коли в тікеті написано «мережа повільна» або «не можу відкрити ERP», молодші інженери одразу хапаються за випадкові захоплення пакетів чи перезавантаження комутаторів. У **Cisco SD-Access** кожен пакет залежить від **пʼяти накладених площин**. Дисципліна знизу вгору — **1) Underlay, 2) Auth/ISE/DHCP, 3) LISP Control Plane, 4) VXLAN & SGT Policy, 5) Border/Fusion/L4–L7** — доводить або відкидає кожен рівень за секунди точними командами CLI перед ескалацією.',
      keyConcepts: [
        {
          term: 'Площина 1 — Underlay (L1–L3)',
          detail: 'Перевірте оптику, помилки CRC, **сусідства IS-IS**, доступність Loopback0 RLOC (`ping`/`traceroute`), стан **BFD** і **jumbo MTU (>=9100 / тест DF-bit)**. Якщо underlay губить пакети, *усі* симптоми overlay вище — лише шум.'
        },
        {
          term: 'Площина 2 — Онбординг та ідентичність (L2/AAA)',
          detail: 'Перевірте `show access-session`, результат **802.1X/MAB**, доступність **ISE PSN**, призначення **VN/VLAN і SGT**, привʼязку **SISF device-tracking** та **DHCP relay/lease**. Пристрій без валідних IP+VN+SGT не зареєструється коректно в LISP.'
        },
        {
          term: 'Площини 3–5 — LISP, VXLAN/Policy і Border',
          detail: '**Площина 3 (LISP):** база даних на Edge → HTDB на CP → Map-Cache на віддаленому Edge/Border. **Площина 4 (VXLAN/SGT):** `show nve peers`, лічильники заборон SGACL, скидання CoPP. **Площина 5 (Border/Fusion):** `show ip bgp all summary`, VRF-Lite handoff, firewall/NAT/порти застосунків (L4–L7).'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило швидкої бісекції: спершу радіус відмови',
          detail: 'Перш ніж ввести хоча б одну команду `show`, поставте три уточнювальні запитання: **(1) Один порт, одна шафа, одна будівля чи весь сайт?** (2) **Дріт, Wi-Fi чи обидва?** (3) **Одна VN, між VN чи зовнішній ЦОД/інтернет?** Збій одного користувача вказує на Площину 2; цілої будівлі — на Площину 1/Edge; лише між VN/інтернет — на Площину 5.'
        },
        {
          title: 'Використання Client 360 та Path Trace у Catalyst Center',
          detail: 'Використовуйте **Assurance Client 360**, щоб швидко отримати таймлайн онбордингу (AAA проти DHCP проти RF), а **Path Trace** (із перевіркою ACL/SGACL) — для візуалізації хопів underlay/overlay. **Під час P1 завжди підтверджуйте підозрілі знахідки безпосередньо в CLI IOS-XE.**'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте широкі нефільтровані `debug lisp` або `debug dot1x all` на навантаженому Edge чи CP у пік виробництва — стрибок CPU може скинути живі hello IS-IS/BFD! Завжди застосовуйте **умовне/фільтроване налагодження**, **EPC (Embedded Packet Capture)** або **WLC radioactive trace**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Фіксуйте кожну діагностичну зміну стану (тимчасове захоплення EPC, перевірку лічильників ACL, перезапуск порту) у таймлайні інциденту й негайно прибирайте всі захоплення/debug (`no monitor capture`, `undebug all`) після збереження доказів.'
        }
      ],
      cliTitles: [
        'Скрипт швидкого 5-площинного тріажу (вузол Edge) (Simulated evidence)',
        'Перевірка Площини 5 на Border і L4/L7 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): виконання цього точного 5-площинного чек-листа локалізує збійний шар менш ніж за 5 хвилин — проходження Площин 1 (MTU 8972 DF OK, IS-IS UP) до 4 (`nve peers` UP, нуль скидань SGACL) звужує проблему виключно до маршрутизації Border або firewall/сервера L4–L7.',
      comparisonTable: {
        title: 'Масштаб симптому → стартова площина тріажу',
        headers: ['Спостережуваний масштаб', 'Найімовірніша площина', 'Перша команда CLI'],
        rows: [
          ['Відключена вся будівля', 'Площина 1 (Underlay / лінк / живлення)', 'show isis neighbors; show bfd neighbors'],
          ['Один ПК отримує 169.254.x.x', 'Площина 2 (Auth / SISF / DHCP)', 'show access-session; show device-tracking db'],
          ['Вхід працює, зворотний губиться', 'Площина 3 (застарілий LISP cache)', 'show lisp instance-id <IID> ipv4 map-cache'],
          ['Ping проходить, TCP 445/443 зависає', 'Площина 4 (SGACL / MTU / FW)', 'show cts role-based counters; DF-bit ping'],
          ['У межах VN OK, ЦОД/інтернет падає', 'Площина 5 (Border / BGP / VRF)', 'show ip bgp all summary; show ip route vrf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженери витрачають 45 хвилин на перевірку BGP на Border, коли лише один принтер на поверсі не бачить принт-сервер',
          causes: [
            'Пропущено оцінку радіуса відмови (Площина 1–2 проти Площини 5).',
            'Припущено проблему маршрутизації overlay до перевірки MAB/SGT/DHCP на одному порту.'
          ],
          resolution: [
            'Запровадьте **3 обовʼязкові запитання масштабу** на кожному містку: обсяг, дріт/Wi-Fi, усередині VN/назовні.',
            'Завжди перевіряйте Площину 2 (`show access-session` + `show device-tracking`) для інцидентів однієї точки перед ескалацією до команди Core/Border.'
          ]
        },
        {
          symptom: 'Нефільтрований debug на вузлі Control Plane спричиняє короткий флап усієї фабрики',
          causes: [
            'Високоінтенсивний вивід debug LISP/RADIUS перевантажив CPU комутатора CP, затримавши keepalive BFD/IS-IS.'
          ],
          resolution: [
            'Негайно виконайте `undebug all` через консоль/OOB.',
            'Використовуйте **обмежені умовні debug**, `terminal no monitor` або **захоплення EPC**, обмежені ACL і розміром буфера.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть свої перші 5 хвилин тріажу повідомленого збою SD-Access.',
          a: 'B1-B2: Спочатку зʼясовую, скільки користувачів постраждало, а потім перевіряю знизу вгору — від кабелів і маршрутизації underlay до входу користувача, тунелів overlay, тегів безпеки та маршрутизації Border. Senior Detail: Починайте з **оцінки радіуса відмови** (один порт проти будівлі проти сайту, усередині VN проти зовнішнього трафіку). Далі послідовно пройдіть 5 площин: (1) IS-IS/BFD/MTU 9100, (2) 802.1X/ISE/SISF/DHCP, (3) LISP DB/Server/Map-Cache, (4) VXLAN NVE і лічильники SGACL, (5) Border BGP/VRF-Lite/Firewall.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому MTU underlay потрібно перевіряти на початку, навіть якщо малі ping проходять бездоганно?',
          a: 'B1-B2: Малі ping поміщаються у стандартні пакети, тоді як реальні застосунки з повними пакетами непомітно відкидаються через заголовки тунелю. Senior Detail: VXLAN-GPO додає **50+ байтів** (70+ із VLAN/MACsec) зовнішньої інкапсуляції. Якщо проміжний комутатор повернувся до MTU 1500, 64-байтові ICMP ping і банери SSH проходять, а HTTPS, SMB і AD Kerberos мовчки зависають. Один jumbo ping із `df-bit` одразу доводить Path MTU.',
          difficulty: 'Senior'
        },
        {
          q: 'Який найбезпечніший спосіб захоплення пакетів на навантаженому комутаторі Fabric Edge без удару по CPU?',
          a: 'B1-B2: Використовуйте невелике апаратне захоплення пакетів, відфільтроване на одну IP-адресу, замість широких debug. Senior Detail: Застосовуйте **Embedded Packet Capture (EPC)** із вузьким ACL (`monitor capture ... match ipv4 host ...`) та обмеженим кільцевим буфером або SPAN на зовнішній аналізатор — ніколи не вмикайте нефільтрований `debug` на активних CPU LISP/AAA.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Catalyst Center Assurance та IOS-XE CLI доповнюють одне одного під час інциденту P1?',
          a: 'B1-B2: Assurance допомагає швидко побачити проблему на візуальному таймлайні, а CLI доводить точний живий стан на комутаторі. Senior Detail: Assurance чудово корелює історію (коли почалося, які ОС/AP/групи клієнтів постраждали). Під час живого P1 потокова телеметрія може запізнюватися на 30–120 секунд, тому активну пересилку, map-cache і апаратні скидання завжди підтверджуйте напряму через **CLI IOS-XE у реальному часі**.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Односторінкова картка 5-площинного тріажу для NOC',
        objectives: [
          'Стандартизувати доказову базу ескалації Tier-1/2',
          'Усунути сліпі ескалації на команду Border'
        ],
        steps: [
          'Створіть друковану 5-рядкову картку ескалації, що зіставляє Площини 1–5 із точними командами IOS-XE.',
          'Додайте 3 обовʼязкові докази, без яких Tier-1 не може викликати чергового Principal SD-Access.',
          'Додайте червону рамку із забороною нефільтрованого `debug` на продакшн-вузлах CP/Border.'
        ]
      }
    },
    {
      title: 'Systematyczna metodyka triażu SD-Access od L1 do L7 (od Underlay do Border)',
      designBrief:
        'Zastąp doraźne zgadywanie deterministyczną 5-płaszczyznową sekwencją diagnostyki SD-Access — Underlay (L1–L3) → onboarding/ISE → LISP Control Plane → VXLAN/Policy Data Plane → Border/Fusion/App — skracając MTTR w wielowarstwowych incydentach.',
      overview:
        'Gdy zgłoszenie brzmi „sieć działa wolno” lub „nie mam dostępu do ERP”, młodsi inżynierowie od razu uruchamiają przypadkowe zrzuty pakietów lub restartują przełączniki. W **Cisco SD-Access** każdy pakiet zależy od **pięciu ułożonych na sobie płaszczyzn**. Dyscyplina od dołu do góry — **1) Underlay, 2) Auth/ISE/DHCP, 3) LISP Control Plane, 4) VXLAN & SGT Policy, 5) Border/Fusion/L4–L7** — potwierdza lub wyklucza każdą warstwę w kilka sekund za pomocą konkretnych komend CLI przed eskalacją.',
      keyConcepts: [
        {
          term: 'Płaszczyzna 1 — Underlay (L1–L3)',
          detail: 'Sprawdź optykę, błędy CRC, **sąsiedztwa IS-IS**, osiągalność Loopback0 RLOC (`ping`/`traceroute`), stan **BFD** oraz **jumbo MTU (>=9100 / test DF-bit)**. Jeśli underlay gubi pakiety, *każdy* objaw overlay powyżej jest tylko szumem.'
        },
        {
          term: 'Płaszczyzna 2 — Onboarding i tożsamość (L2/AAA)',
          detail: 'Zweryfikuj `show access-session`, wynik **802.1X/MAB**, osiągalność **ISE PSN**, przypisanie **VN/VLAN i SGT**, wpis **SISF device-tracking** oraz **DHCP relay/lease**. Punkt końcowy bez poprawnych IP+VN+SGT nie zarejestruje się w LISP.'
        },
        {
          term: 'Płaszczyzny 3–5 — LISP, VXLAN/Policy i Border',
          detail: '**Płaszczyzna 3 (LISP):** baza na Edge → HTDB na CP → Map-Cache na zdalnym Edge/Border. **Płaszczyzna 4 (VXLAN/SGT):** `show nve peers`, liczniki odrzuceń SGACL, dropy CoPP. **Płaszczyzna 5 (Border/Fusion):** `show ip bgp all summary`, VRF-Lite handoff, firewall/NAT/porty aplikacji (L4–L7).'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada szybkiej bisekcji: najpierw promień awarii',
          detail: 'Zanim wpiszesz pierwszą komendę `show`, zadaj trzy pytania zawężające: **(1) Jeden port, jedna szafa, jeden budynek czy cała lokalizacja?** (2) **Kabel, Wi-Fi czy oba?** (3) **Ta sama VN, między VN czy zewnętrzne DC/internet?** Awaria pojedynczego użytkownika wskazuje na Płaszczyznę 2; całego budynku — na Płaszczyznę 1/Edge; wyłącznie między VN/internet — na Płaszczyznę 5.'
        },
        {
          title: 'Wykorzystanie Client 360 i Path Trace w Catalyst Center',
          detail: 'Użyj **Assurance Client 360**, aby szybko odczytać oś czasu onboardingu (AAA vs DHCP vs RF), a **Path Trace** (z kontrolą ACL/SGACL) do wizualizacji przeskoków underlay/overlay. **Podczas P1 podejrzane wyniki zawsze potwierdzaj bezpośrednio w CLI IOS-XE.**'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie uruchamiaj szerokich, niefiltrowanych `debug lisp` lub `debug dot1x all` na obciążonym Edge lub CP w godzinach szczytu — skok CPU potrafi zerwać hello IS-IS/BFD! Stosuj wyłącznie **debugowanie warunkowe/filtrowane**, **EPC (Embedded Packet Capture)** lub **WLC radioactive trace**.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Odnotowuj każdą tymczasową zmianę diagnostyczną (przechwytywanie EPC, liczniki ACL, restart portu) na osi czasu incydentu i usuwaj wszystkie zrzuty/debugi (`no monitor capture`, `undebug all`) zaraz po zapisaniu dowodów.'
        }
      ],
      cliTitles: [
        'Skrypt szybkiego 5-płaszczyznowego triażu (węzeł Edge) (Simulated evidence)',
        'Weryfikacja Płaszczyzny 5 na Border oraz L4/L7 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): wykonanie tej dokładnej 5-płaszczyznowej listy izoluje wadliwą warstwę w poniżej 5 minut — zaliczenie Płaszczyzn 1 (MTU 8972 DF OK, IS-IS UP) do 4 (`nve peers` UP, zero dropów SGACL) zawęża problem do routingu Border lub firewalla/serwera L4–L7.',
      comparisonTable: {
        title: 'Zakres objawów → startowa płaszczyzna triażu',
        headers: ['Obserwowany zakres', 'Najbardziej prawdopodobna płaszczyzna', 'Pierwsza komenda CLI'],
        rows: [
          ['Odłączony cały budynek', 'Płaszczyzna 1 (Underlay / łącze / zasilanie)', 'show isis neighbors; show bfd neighbors'],
          ['Jeden PC dostaje 169.254.x.x', 'Płaszczyzna 2 (Auth / SISF / DHCP)', 'show access-session; show device-tracking db'],
          ['Działa wejście, ginie powrót', 'Płaszczyzna 3 (nieaktualny LISP cache)', 'show lisp instance-id <IID> ipv4 map-cache'],
          ['Ping działa, TCP 445/443 wisi', 'Płaszczyzna 4 (SGACL / MTU / FW)', 'show cts role-based counters; DF-bit ping'],
          ['Wewnątrz VN OK, DC/internet pada', 'Płaszczyzna 5 (Border / BGP / VRF)', 'show ip bgp all summary; show ip route vrf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynierowie spędzają 45 minut na analizie BGP na Border, choć tylko jedna drukarka na piętrze nie widzi serwera wydruku',
          causes: [
            'Pominięto określenie promienia awarii (Płaszczyzna 1–2 vs Płaszczyzna 5).',
            'Założono problem routingu overlay przed sprawdzeniem MAB/SGT/DHCP na pojedynczym porcie.'
          ],
          resolution: [
            'Wymuś **3 pytania o zakres** na każdym mostku: zasięg, kabel/Wi-Fi, wewnątrz VN/na zewnątrz.',
            'Zawsze sprawdzaj Płaszczyznę 2 (`show access-session` + `show device-tracking`) przy awariach pojedynczego urządzenia przed eskalacją do Core/Border.'
          ]
        },
        {
          symptom: 'Niefiltrowany debug na węźle Control Plane wywołuje krótki flap całego fabricu',
          causes: [
            'Intensywny strumień logów debug LISP/RADIUS przeciążył CPU przełącznika CP, opóźniając keepalive BFD/IS-IS.'
          ],
          resolution: [
            'Natychmiast uruchom `undebug all` przez konsolę/OOB.',
            'Stosuj **zawężone debugi warunkowe**, `terminal no monitor` lub **przechwytywanie EPC** ograniczone ACL i rozmiarem bufora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz swoje pierwsze 5 minut diagnostyki zgłoszonej awarii SD-Access.',
          a: 'B1-B2: Najpierw sprawdzam ilu użytkowników dotyczy problem, a potem testuję od dołu do góry — od kabli i routingu underlay po logowanie, tunele overlay, tagi bezpieczeństwa i routing Border. Senior Detail: Zacznij od **określenia promienia awarii** (jeden port vs budynek vs lokalizacja, wewnątrz VN vs ruch zewnętrzny). Następnie przejdź 5 płaszczyzn: (1) IS-IS/BFD/MTU 9100, (2) 802.1X/ISE/SISF/DHCP, (3) LISP DB/Server/Map-Cache, (4) VXLAN NVE i liczniki SGACL, (5) Border BGP/VRF-Lite/Firewall.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego MTU underlay trzeba sprawdzać wcześnie, nawet jeśli małe pingi przechodzą bez problemu?',
          a: 'B1-B2: Małe pingi mieszczą się w standardowych pakietach, a prawdziwe aplikacje z pełnymi ramkami są po cichu odrzucane przez nagłówki tunelu. Senior Detail: VXLAN-GPO dodaje **50+ bajtów** (70+ z VLAN/MACsec) narzutu zewnętrznego. Gdy pośredni przełącznik wróci do MTU 1500, 64-bajtowe pingi ICMP i banery SSH działają, a HTTPS, SMB i AD Kerberos wiszą. Jeden jumbo ping z `df-bit` błyskawicznie weryfikuje Path MTU.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest najbezpieczniejszy sposób przechwytywania pakietów na obciążonym przełączniku Fabric Edge bez przeciążania CPU?',
          a: 'B1-B2: Użyj małego sprzętowego zrzutu pakietów filtrowanego do jednego adresu IP zamiast szerokich debugów. Senior Detail: Stosuj **Embedded Packet Capture (EPC)** z wąskim filtrem ACL (`monitor capture ... match ipv4 host ...`) i ograniczonym buforem kołowym albo SPAN do zewnętrznego analizatora — nigdy nie uruchamiaj niefiltrowanego `debug` na aktywnych CPU LISP/AAA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Catalyst Center Assurance i IOS-XE CLI uzupełniają się podczas incydentu P1?',
          a: 'B1-B2: Assurance szybko pokazuje problem na osi czasu, a CLI potwierdza dokładny bieżący stan na przełączniku. Senior Detail: Assurance świetnie koreluje historię (kiedy się zaczęło, jakie OS/AP/grupy klientów ucierpiały). Podczas żywego P1 telemetria może mieć 30–120 s opóźnienia, dlatego aktywne przekazywanie, map-cache i dropy sprzętowe zawsze weryfikuj w **CLI IOS-XE w czasie rzeczywistym**.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Jednostronicowa karta 5-płaszczyznowego triażu dla NOC',
        objectives: [
          'Ustandaryzować materiał dowodowy eskalacji Tier-1/2',
          'Wyeliminować ślepe eskalacje do zespołu Border'
        ],
        steps: [
          'Przygotuj 5-wierszową kartę do druku mapującą Płaszczyzny 1–5 na dokładne komendy IOS-XE.',
          'Wymień 3 obowiązkowe załączniki dowodowe wymagane przed wezwaniem dyżurnego Principal SD-Access przez Tier-1.',
          'Dodaj wyraźną czerwoną ramkę zakazującą niefiltrowanego `debug` na produkcyjnych węzłach CP/Border.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. sda5c4-ops-endpoint-onboarding-triage
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-endpoint-onboarding-triage',
    {
      title: 'Тріаж збоїв онбордингу кінцевих точок: 802.1X/MAB/ISE, SISF, DHCP та реєстрація LISP',
      designBrief:
        'Діагностуйте кожну ланку дротового ланцюжка онбордингу SD-Access — link-up → 802.1X/MAB → авторизація ISE PSN → передача VLAN/SGT → виявлення IP через SISF → DHCP Relay/Offer → реєстрація LISP EID — із точним визначенням сигнатур відмови.',
      overview:
        'Одна зламана ланка в **7-кроковому ланцюжку онбордингу** залишає кінцеву точку з `169.254.x.x` (APIPA) або статусом `Authorized` без звʼязку. На відміну від класичних портів доступу VLAN, SD-Access вимагає **і успішної автентифікації (ISE), І динамічної реєстрації в control plane (SISF → LISP)**, перш ніж пакети зможуть входити в overlay чи виходити з нього.',
      keyConcepts: [
        {
          term: 'Кроки 1–3: Автентифікація та авторизація (IBNS 2.0 → ISE)',
          detail: 'Порт піднімається → Edge запускає **802.1X (EAP)**, потім **MAB** → ISE PSN застосовує політику → повертає `Access-Accept` із **Tunnel-Private-Group-ID (привʼязка VLAN/VN)** + **Cisco-AVPair `cts:security-group-tag` (SGT)** (та опціонально dACL). Звертайте увагу на `AuthZ Failed`, `No Response` або відсутню привʼязку VLAN-to-VN.'
        },
        {
          term: 'Кроки 4–5: SISF (Switch Integrated Security Features) і DHCP',
          detail: 'Комутатор Edge прослуховує ARP/DHCP/ND через **SISF (Device Tracking)**, щоб вивчити звʼязку MAC-to-IP і запобігти IP-спуфінгу. **DHCP Relay** на Anycast SVI пересилає `DHCPDISCOVER` у правильному **VRF + GIADDR** (із Option 82 / `ip dhcp relay source-interface`) до сервера DHCP.'
        },
        {
          term: 'Кроки 6–7: Локальна БД LISP EID → Control Plane',
          detail: 'Щойно SISF закріплює IP кінцевої точки (стан `REACHABLE` / `VERIFIED`), комутатор Edge реєструє `IP/32` у своїй **базі даних LISP** і надсилає **Map-Register** на обидва вузли Control Plane. Якщо SISF показує `NO IP` або `INCOMPLETE`, LISP **ніколи** не зареєструє хост!'
        }
      ],
      architectureDetails: [
        {
          title: 'Класична пастка: "Auth Success", але APIPA 169.254.x.x',
          detail: 'Коли `show access-session` показує `Authc Success` і `Authorized`, ISE не винний! Причина майже завжди — **невідповідність VLAN-to-SGT/VN**, **відсутній scope/helper DHCP на Border/Edge**, **заблокована відповідь Option 82** або **відсутність зворотного маршруту від DHCP-сервера до Anycast-підмережі**.'
        },
        {
          title: 'Класична пастка: статичний IP silent host не потрапляє в SISF',
          detail: 'Пристрої зі **статичними IP** не надсилають DHCP-пакетів. Якщо вони не генерують ARP/GARP після підняття лінка, SISF ніколи не дізнається їхній IP, і LISP не зареєструє `/32` — лишаючи їх недоступними з віддалених комутаторів, доки вони самі не надішлють трафік або не спрацює ARP probe.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перевірте **спільний секрет RADIUS між комутатором та ISE**, **доступність PSN у правильному VRF/GRT** і **синхронізацію годинника (для сертифікатів EAP-TLS)**. Ніколи не залишайте порти постійно в режимі `authentication open` після діагностики — завжди повертайте затверджений шаблон Closed/Low-Impact.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Збережіть `show access-session interface <int> details`, `show device-tracking database interface <int>` і код помилки **ISE Live Logs** перед редагуванням конфігів портів. Якщо нове правило політики ISE поклало шафу, відкотіть **одну зміну набору політик** на ISE PAN замість ручного редагування 50 портів.'
        }
      ],
      cliTitles: [
        'Покрокова перевірка онбордингу на Fabric Edge (Simulated evidence)',
        'Перевірка DHCP Relay і зворотного шляху Anycast SVI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show access-session` показує `Authorized` із VLAN `1021` і `SGT 10`; `show device-tracking database` показує `10.20.10.25` у стані `REACHABLE`; `show lisp ... database` підтверджує реєстрацію `10.20.10.25/32` на Edge для CP.',
      troubleshooting: [
        {
          symptom: 'Порт має статус `Authorized` у VLAN 1021, але клієнт отримує `169.254.x.x` (немає оренди DHCP)',
          causes: [
            'Сервер DHCP (`198.51.100.60`) не має відповідного scope або зворотного маршруту до `10.20.10.0/23` через Border.',
            'Option 82 (`giaddr`) відхилено або скинуто DHCP snooping / firewall.'
          ],
          resolution: [
            'Перевірте звʼязок із VRF SVI на Edge: `ping vrf VN_CORP 198.51.100.60 source Vlan1021`.',
            'Перевірте логи DHCP-сервера на надходження `DHCPDISCOVER`, наявність scope та сумісність ретранслятора (`relay-information`).'
          ]
        },
        {
          symptom: '802.1X EAP-TLS працював учора, а сьогодні раптово падає з `Authc Failed` на всіх ноутбуках Windows',
          causes: [
            'Прострочений серверний сертифікат ISE EAP або збій ланцюжка довіри проміжного CA.',
            'Збій AD/PKI або розбіжність годинника NTP за межами вікна валідності сертифіката.'
          ],
          resolution: [
            'Прочитайте точний код помилки в **ISE RADIUS Live Logs** (наприклад, *Certificate Expired*, *User Not Found*, *OCSP Failure*).',
            'Перевірте `show ntp status` на Edge/ISE та дати закінчення дії системних сертифікатів ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порт SD-Access показує "Authorized" із правильними VLAN і SGT, але ПК отримує 169.254.x.x. Де шукати далі?',
          a: 'B1-B2: Автентифікація вже пройшла, тому я перевіряю DHCP relay, scope на DHCP-сервері та наявність зворотного маршруту до шлюзу комутатора. Senior Detail: Перевірте `ip helper-address` у правильному VRF SVI, зробіть ping до DHCP-сервера *від імені Anycast SVI* (`ping vrf VN_CORP ... source Vlan1021`), перевірте `show ip dhcp snooping statistics` на скидання Option 82 і підтвердьте активний scope + зворотний маршрут через Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому здорова база SISF (Device Tracking) настільки критична в SD-Access?',
          a: 'B1-B2: Саме через неї комутатор доступу дізнається IP-адресу пристрою, щоб повідомити про нього решті фабрики. Senior Detail: Комутатор Edge реєструє `/32` або `/128` хоста в **LISP Control Plane** лише після того, як **SISF** побачить і підтвердить звʼязку MAC-to-IP (через DHCP/ARP/ND). Якщо SISF губить або пропускає запис, хост стає невидимим для віддалених Edge та Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Як швидко відрізнити таймаут ISE від явного Reject на Catalyst 9300 Edge?',
          a: 'B1-B2: Дивіться таймаути у `show aaa servers` проти причини відмови у `show access-session` і ISE Live Logs. Senior Detail: **Таймаути RADIUS** (зростають лічильники dead/timeout у `show aaa servers`) вказують на мережеву доступність, блокування UDP 1812/1813 на firewall або хибний **shared secret**. **Явний Reject** (`Authc Failed` / `AuthZ Failed`) доводить, що пакети дійшли до ISE — відкрийте **ISE Live Logs** для точного коду помилки.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому проблеми з Option 82 / DHCP relay трапляються в SD-Access частіше, ніж у класичних VLAN?',
          a: 'B1-B2: Бо кожен комутатор виступає DHCP-ретранслятором із віртуальними шлюзами через VRF, і суворі DHCP-сервери іноді відхиляють додаткові дані. Senior Detail: В SD-Access Anycast Gateways використовують `ip dhcp relay information option` (включно з під-опціями VPN-ID/link-selection), щоб DHCP-сервер відповідав точному **власнику RLOC/source-інтерфейсу Edge**, а не випадковому Edge зі спільним Anycast IP. Старі firewall/сервери без підтримки цих під-опцій мовчки відкидають відповіді.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інʼєкція збоїв у 7-кроковому ланцюжку онбордингу',
        objectives: [
          'Зіставити точні докази CLI з кожним зламаним кроком',
          'Перестати хибно звинувачувати ISE у проблемах DHCP'
        ],
        steps: [
          'Побудуйте 7-рядкову діагностичну матрицю: Link, 802.1X/MAB, ISE AuthZ, VLAN/SGT, SISF, DHCP, LISP Reg.',
          'Для кожного рядка вкажіть: (1) точний симптом для користувача, (2) вирішальну команду `show`, (3) очікуваний проти зламаного виводу.',
          'Простежте, що станеться, якщо проміжний firewall виріже під-опцію Option 82 `link-selection`.'
        ]
      }
    },
    {
      title: 'Triaż błędów onboardingu punktów końcowych: 802.1X/MAB/ISE, SISF, DHCP i rejestracja LISP',
      designBrief:
        'Diagnozuj każde ogniwo przewodowego łańcucha onboardingu SD-Access — link-up → 802.1X/MAB → autoryzacja ISE PSN → przekazanie VLAN/SGT → nauka IP przez SISF → DHCP Relay/Offer → rejestracja LISP EID — precyzyjnie rozpoznając sygnatury awarii.',
      overview:
        'Jedno zerwane ogniwo w **7-etapowym łańcuchu onboardingu** pozostawia hosta z adresem `169.254.x.x` (APIPA) lub statusem `Authorized` bez łączności. W przeciwieństwie do klasycznych portów VLAN SD-Access wymaga **zarówno poprawnego uwierzytelnienia (ISE), JAK I dynamicznej rejestracji w control plane (SISF → LISP)**, zanim pakiety będą mogły wejść do overlay lub z niego wyjść.',
      keyConcepts: [
        {
          term: 'Kroki 1–3: Uwierzytelnianie i autoryzacja (IBNS 2.0 → ISE)',
          detail: 'Port wstaje → Edge uruchamia **802.1X (EAP)**, potem **MAB** → ISE PSN ocenia politykę → zwraca `Access-Accept` z **Tunnel-Private-Group-ID (mapowanie VLAN/VN)** + **Cisco-AVPair `cts:security-group-tag` (SGT)** (oraz opcjonalnie dACL). Obserwuj błędy `AuthZ Failed`, `No Response` lub brak mapowania VLAN-to-VN.'
        },
        {
          term: 'Kroki 4–5: SISF (Switch Integrated Security Features) i DHCP',
          detail: 'Przełącznik Edge nasłuchuje ARP/DHCP/ND przez **SISF (Device Tracking)**, aby poznać powiązanie MAC-to-IP i zablokować podszywanie się. **DHCP Relay** na Anycast SVI przekazuje `DHCPDISCOVER` we właściwym **VRF + GIADDR** (z Option 82 / `ip dhcp relay source-interface`) do serwera DHCP.'
        },
        {
          term: 'Kroki 6–7: Lokalna baza LISP EID → Control Plane',
          detail: 'Gdy SISF utrwali IP punktu końcowego (stan `REACHABLE` / `VERIFIED`), przełącznik Edge rejestruje `IP/32` w swojej **bazie LISP** i wysyła **Map-Register** do obu węzłów Control Plane. Jeśli SISF pokazuje `NO IP` lub `INCOMPLETE`, LISP **nigdy** nie zarejestruje hosta!'
        }
      ],
      architectureDetails: [
        {
          title: 'Klasyczna pułapka: "Auth Success", ale APIPA 169.254.x.x',
          detail: 'Gdy `show access-session` zgłasza `Authc Success` i `Authorized`, ISE nie jest winny! Przyczyną jest niemal zawsze **niezgodność VLAN-to-SGT/VN**, **brak zakresu/helpera DHCP na Border/Edge**, **zablokowany powrót Option 82** lub **brak trasy powrotnej serwera DHCP do podsieci Anycast**.'
        },
        {
          title: 'Klasyczna pułapka: statyczny IP silent host nie trafia do SISF',
          detail: 'Urządzenia ze **statycznym IP** nie wysyłają pakietów DHCP. Jeśli nie wyślą ARP/GARP po podniesieniu łącza, SISF nie pozna ich IP, a LISP nie zarejestruje `/32` — przez co pozostają nieosiągalne ze zdalnych przełączników, dopóki nie wyślą ruchu lub nie zadziała sonda ARP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Sprawdź **wspólny sekret RADIUS między przełącznikiem a ISE**, **osiągalność PSN we właściwym VRF/GRT** oraz **synchronizację zegara (dla certyfikatów EAP-TLS)**. Nigdy nie zostawiaj portów na stałe w `authentication open` po diagnostyce — zawsze przywróć zatwierdzony szablon Closed/Low-Impact.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Zapisz `show access-session interface <int> details`, `show device-tracking database interface <int>` oraz kod błędu **ISE Live Logs** przed edycją konfiguracji portu. Jeśli nowa reguła polityki ISE zablokowała szafę, wycofaj **pojedynczą zmianę zestawu polityk** na ISE PAN zamiast ręcznie poprawiać 50 portów.'
        }
      ],
      cliTitles: [
        'Krokowa weryfikacja onboardingu na Fabric Edge (Simulated evidence)',
        'Sprawdzenie DHCP Relay i ścieżki powrotnej Anycast SVI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show access-session` wyświetla `Authorized` z VLAN `1021` i `SGT 10`; `show device-tracking database` pokazuje `10.20.10.25` jako `REACHABLE`; `show lisp ... database` potwierdza rejestrację `10.20.10.25/32` z Edge do CP.',
      troubleshooting: [
        {
          symptom: 'Port ma status `Authorized` w VLAN 1021, ale klient dostaje `169.254.x.x` (brak dzierżawy DHCP)',
          causes: [
            'Serwer DHCP (`198.51.100.60`) nie ma pasującego zakresu ani trasy powrotnej do `10.20.10.0/23` przez Border.',
            'Option 82 (`giaddr`) odrzucane lub blokowane przez DHCP snooping / firewall.'
          ],
          resolution: [
            'Sprawdź osiągalność z VRF SVI na Edge: `ping vrf VN_CORP 198.51.100.60 source Vlan1021`.',
            'Zweryfikuj logi serwera DHCP pod kątem odbioru `DHCPDISCOVER`, obecności puli oraz zgodności z opcją `relay-information`.'
          ]
        },
        {
          symptom: '802.1X EAP-TLS działał wczoraj, a dziś nagle kończy się `Authc Failed` na wszystkich laptopach Windows',
          causes: [
            'Wygasły certyfikat serwera EAP na ISE lub niezgodność łańcucha pośredniego CA.',
            'Awaria AD/PKI lub dryf zegara NTP poza okresem ważności certyfikatu.'
          ],
          resolution: [
            'Odczytaj dokładny kod błędu w **ISE RADIUS Live Logs** (np. *Certificate Expired*, *User Not Found*, *OCSP Failure*).',
            'Sprawdź `show ntp status` na Edge/ISE oraz daty wygaśnięcia certyfikatów systemowych ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Port SD-Access ma status "Authorized" z poprawnymi VLAN i SGT, lecz PC otrzymuje 169.254.x.x. Gdzie szukasz dalej?',
          a: 'B1-B2: Uwierzytelnienie już zadziałało, więc sprawdzam DHCP relay, zakres na serwerze DHCP i czy trasy powrotne wracają do bramy przełącznika. Senior Detail: Zweryfikuj `ip helper-address` we właściwym VRF SVI, wykonaj ping do serwera DHCP *ze źródłem na Anycast SVI* (`ping vrf VN_CORP ... source Vlan1021`), sprawdź `show ip dhcp snooping statistics` pod kątem odrzuceń Option 82 oraz potwierdź aktywną pulę i trasę powrotną przez Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego sprawna baza SISF (Device Tracking) ma w SD-Access tak duże znaczenie?',
          a: 'B1-B2: To dzięki niej przełącznik dostępowy poznaje adres IP urządzenia i może rozgłosić go reszcie fabricu. Senior Detail: Edge rejestruje `/32` lub `/128` punktu końcowego w **LISP Control Plane** dopiero po zaobserwowaniu i zweryfikowaniu przez **SISF** mapowania MAC-to-IP (przez DHCP/ARP/ND). Brak wpisu w SISF czyni hosta niewidocznym dla zdalnych przełączników Edge i Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak szybko odróżnić timeout ISE od jawnego Reject na przełączniku Catalyst 9300 Edge?',
          a: 'B1-B2: Sprawdź timeouty w `show aaa servers` względem przyczyny odrzucenia w `show access-session` i ISE Live Logs. Senior Detail: **Timeouty RADIUS** (rosnące liczniki dead/timeout w `show aaa servers`) wskazują na problem z osiągalnością sieci, blokadą UDP 1812/1813 na firewallu lub błędnym **shared secret**. **Jawny Reject** (`Authc Failed` / `AuthZ Failed`) dowodzi, że pakiety dotarły do ISE — otwórz **ISE Live Logs**, aby odczytać dokładny błąd.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego problemy z Option 82 / DHCP relay pojawiają się w SD-Access częściej niż w klasycznych VLAN-ach?',
          a: 'B1-B2: Ponieważ każdy przełącznik działa jako przekaźnik DHCP z wirtualnymi bramami w różnych VRF, a restrykcyjne serwery DHCP czasem odrzucają te dodatkowe pola. Senior Detail: W SD-Access Anycast Gateways używają `ip dhcp relay information option` (wraz z podopcjami VPN-ID/link-selection), aby serwer DHCP odpowiedział dokładnie do **właściwego RLOC/interfejsu źródłowego Edge**, a nie losowego przełącznika ze wspólnym Anycast IP. Starsze firewalle/serwery nieznające tych podopcji po cichu odrzucają odpowiedzi.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja usterek w 7-etapowym łańcuchu onboardingu',
        objectives: [
          'Przypisać konkretne dowody CLI do każdego uszkodzonego etapu',
          'Uniknąć błędnego obwiniania ISE o problemy DHCP'
        ],
        steps: [
          'Zbuduj 7-wierszową macierz diagnostyczną: Link, 802.1X/MAB, ISE AuthZ, VLAN/SGT, SISF, DHCP, LISP Reg.',
          'Dla każdego wiersza wpisz: (1) dokładny objaw użytkownika, (2) rozstrzygającą komendę `show`, (3) oczekiwany vs błędny wynik.',
          'Prześledź skutek wycięcia podopcji Option 82 `link-selection` przez pośredni firewall.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. sda5c4-ops-silent-host-asymmetric-lisp
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-silent-host-asymmetric-lisp',
    {
      title: 'Плейбук інцидентів: Silent Host, асиметрична маршрутизація та застарілий Map-Cache',
      designBrief:
        'Вирішуйте три найпідступніші інциденти control plane в SD-Access — «мовчазні» хости зі статичним IP, відсутні в LISP HTDB, асиметричну маршрутизацію через два Border, що ламає stateful firewall, та застарілі записи LISP map-cache з одностороннім blackhole.',
      overview:
        'Коли underlay та автентифікація пройшли успішно, найскладнішими тікетами в SD-Access стають **періодичні, спрямовані збої LISP**. **Silent host** не отримує трафіку, доки хтось не виконає ping *із нього*. **Застарілий map-cache** відправляє зворотні пакети на вчорашній Edge після переїзду чи роумінгу. А **асиметрична маршрутизація між двома Border** непомітно обриває сесії на stateful firewall по периметру кампусу. Цей плейбук дає детерміновані команди для ізоляції всіх трьох сценаріїв.',
      keyConcepts: [
        {
          term: 'Silent Host (статичний IP / лише прийом)',
          detail: 'Зчитувачі бейджів, підсилювачі оповіщення чи OT-сенсори зі статичними IP, які пасивно чекають опитування, надсилають **нуль пакетів ARP/DHCP** після завантаження. Без **L2 Flooding** + **Unknown Unicast ARP glean** (або SISF `arp-probe` / статичної привʼязки) CP не має запису `/32` і повертає негативну відповідь.'
        },
        {
          term: 'Застарілий Map-Cache (хост-привид)',
          detail: 'Коли кінцева точка швидко переходить між Edge-1 і Edge-2 (або роумить у Wi-Fi), а **оновлення Pub/Sub чи Map-Notify** губиться, Edge-1 або Border продовжує слати трафік на **старий RLOC** до завершення TTL кешу — спричиняючи **односторонню втрату пакетів**.'
        },
        {
          term: 'Асиметричне скидання на Dual-Border / Firewall',
          detail: 'Трафік виходить через **Border-1 → FW-1** (сесія створюється на FW-1), але BGP MED/local-pref або неузгоджений ECMP повертають вхідні пакети через **FW-2 → Border-2**. Несинхронізовані firewall мовчки відкидають зворотний `SYN-ACK`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Постійні інженерні рішення для Silent Host',
          detail: 'Завжди віддавайте перевагу **резерваціям DHCP** замість статичних IP, щоб SISF миттєво вивчав адресу. Для обовʼязкових статичних silent host увімкніть **L2 Flooding на пулі** (розсилає ARP між Edge) АБО налаштуйте **статичне відстеження EID/IP** (для критичних фіксованих пристроїв) і перевірте підтримку ARP glean між Edge і CP.'
        },
        {
          title: 'Доведення застарілого Map-Cache без здогадок',
          detail: 'Порівняйте **три місця одночасно** для цільового `/32`: (1) **таблицю CP Server** (`show lisp ... server`), (2) **поточну базу володіючого Edge** (`show lisp ... database`) та (3) **Map-Cache вихідного Edge / Border** (`show lisp ... map-cache`). Будь-яка розбіжність RLOC між CP і кешем джерела доводить застарілий кеш.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Глобальне очищення LISP map-cache (`clear lisp ... map-cache *`) на навантаженому Border провокує **шторм повторних запитів control plane**. Завжди очищайте **суворо один проблемний префікс `/32`** (`clear lisp ... map-cache 10.20.10.25/32`) лише після фіксації застарілого стану для Cisco TAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Для усунення асиметрії dual-border firewall розгорніть **Active/Active HA firewall із синхронізацією стану** АБО **детермінований BGP AS-Path prepend / Local-Pref**, закріплюючи вихідні й вхідні потоки кожної VN за однією активною парою Border+Firewall із резервним сусідом у гарячому очікуванні.'
        }
      ],
      cliTitles: [
        'Порівняння на 3 вузлах: Silent Host проти застарілого Map-Cache (Simulated evidence)',
        'Перевірка ARP Glean для Silent Host і асиметрії Border (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): зіставлення CP `server detail` (RLOC `10.100.0.12`) із Border `map-cache` (RLOC `10.100.0.11`) однозначно доводить застарілий кеш; точкова команда `clear lisp ... 10.20.10.77/32` миттєво оновлює запис до `10.100.0.12` із нульовим радіусом впливу.',
      troubleshooting: [
        {
          symptom: 'Зчитувач бейджів зі статичним IP перестає відповідати після кожного перезавантаження, доки технік не зробить ping *із* його локальної консолі',
          causes: [
            'Пристрій є **silent host** і не надсилає пакетів DHCP/ARP після link-up; SISF не знає IP, тому LISP не має реєстрації `/32`.',
            'На пулі підмережі вимкнено L2 Flooding, що блокує віддалене виявлення через ARP glean.'
          ],
          resolution: [
            'Переведіть пристрій на **резервацію DHCP** (найкраще довгострокове рішення) або ввімкніть **L2 Flooding** виключно на виділеному пулі IoT/інженерії будівлі.',
            'Підтвердьте, що `show device-tracking` вивчає хост через активне зондування або тестовий ARP із SVI Edge (`ping vrf VN_CORP 10.20.10.77`).'
          ]
        },
        {
          symptom: 'TCP-сесії до ЦОД зависають після `SYN`, тоді як ICMP ping спорадично проходить через один із Border',
          causes: [
            'Асиметричні шляхи виходу/входу через **Border-1/FW-1** (вихідний) та **Border-2/FW-2** (вхідний), де firewall не синхронізують таблиці сесій.'
          ],
          resolution: [
            'Порівняйте вихідну перевагу LISP Border із вхідними BGP `AS-PATH` / `LOCAL_PREF` / `MED` на обох Border.',
            'Узгодьте обидва напрямки на один активний кластер FW або ввімкніть **синхронізацію стану HA** між FW-1 і FW-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке "silent host" у Cisco SD-Access і чому він без проблем працював у старому VLAN?',
          a: 'B1-B2: Це пристрій зі статичним IP, який ніколи не починає розмову першим; у старому VLAN комутатори розсилали ARP скрізь, щоб його знайти, а SD-Access спершу динамічно вивчає пристрої. Senior Detail: Старі VLAN флудять ARP по всіх транках, природно «будячи» пасивні хости. SD-Access замінює L2-флудинг на **пошук у SISF + LISP control plane**. Якщо статичний хост мовчить після link-up, SISF нічого не дізнається, а LISP не має `/32` — потрібні **резервація DHCP**, **L2 Flooding** або **ARP glean**.',
          difficulty: 'Senior'
        },
        {
          q: 'Як беззаперечно довести застарілий LISP map-cache за 30 секунд?',
          a: 'B1-B2: Порівняйте комутатор, де пристрій реально підключено, із Control Plane і кешем Border — якщо Border вказує на старий комутатор, кеш застарів. Senior Detail: Зніміть три виводи поруч: (1) Edge DB (`show lisp ... database`), (2) CP HTDB (`show lisp ... server detail`) і (3) віддалений Edge/Border (`show lisp ... map-cache`). Різний RLOC доводить застарілий кеш; завжди зберігайте докази **до** точкового `clear lisp ... /32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ніколи не можна виконувати глобальний `clear lisp ... map-cache *` на навантаженому Border у пік дня?',
          a: 'B1-B2: Скидання всіх записів одразу змушує маршрутизатор запитувати тисячі адрес у Control Plane одночасно, спричиняючи втрати пакетів. Senior Detail: Очищення всього map-cache перетворює апаратну пересилку на **шторм glean/Map-Request**, навантажуючи CPU CP і створюючи короткі blackhole для всіх активних користувачів. Завжди очищайте **лише окремий префікс `/32`** або обережно перезапускайте конкретну зламану сесію Pub/Sub.',
          difficulty: 'Principal'
        },
        {
          q: 'Як кампуси SD-Access із двома Border випадково спричиняють асиметричні скидання на firewall?',
          a: 'B1-B2: Пакети виходять через Border 1 і firewall 1, але повертаються через firewall 2 і Border 2, тож firewall 2 відкидає відповідь. Senior Detail: **Балансування LISP Border RLOC** (рівні пріоритет/вага) обирає вихідний Border незалежно від вхідного **вибору шляху BGP** на Fusion. Якщо FW-1/FW-2 не ділять stateful-сесії HA, узгодьте вхідні переваги BGP із вихідною вагою LISP Border для суворої симетрії.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пакет доказів для Silent Host і застарілого Map-Cache',
        objectives: [
          'Відрізнити відсутній запис HTDB від застарілого кешу та асиметричного повернення',
          'Зібрати готові для TAC докази CLI до очищення стану'
        ],
        steps: [
          'Складіть порівняльну таблицю виводів на Edge-1, Edge-2, CP і Border для: (a) Silent Host, (b) Stale Map-Cache, (c) Asymmetric Dual-Border.',
          'Опишіть безпечну послідовність відновлення без глобального очищення кешу.',
          'Сформулюйте, коли вмикати L2 Flooding на пулі, а коли переводити пристрої на резервації DHCP.'
        ]
      }
    },
    {
      title: 'Playbook incydentów: Silent Host, asymetryczny routing i nieaktualny Map-Cache',
      designBrief:
        'Rozwiązuj trzy najtrudniejsze incydenty control plane w SD-Access — „milczące” hosty ze statycznym IP brakujące w LISP HTDB, asymetryczny routing przez dwa Border zrywający sesje stateful firewalla oraz nieaktualne wpisy LISP map-cache dające jednostronny blackhole.',
      overview:
        'Gdy underlay i uwierzytelnianie działają poprawnie, najtrudniejszymi zgłoszeniami w SD-Access są **okresowe, kierunkowe usterki LISP**. **Silent host** nie otrzymuje ruchu, dopóki ktoś nie wykona ping *z niego*. **Nieaktualny map-cache** kieruje ruch powrotny na wczorajszy Edge po przeniesieniu lub roamingu. Natomiast **asymetryczny routing dual-border** po cichu odrzuca sesje na stateful firewallach brzegowych kampusu. Ten playbook daje deterministyczne komendy izolujące wszystkie trzy scenariusze.',
      keyConcepts: [
        {
          term: 'Silent Host (statyczne IP / tylko odbiór)',
          detail: 'Czytniki kart, wzmacniacze nagłośnienia czy czujniki OT ze statycznymi IP czekające pasywnie na odpytanie nie wysyłają **żadnych pakietów ARP/DHCP** po starcie. Bez **L2 Flooding** + **Unknown Unicast ARP glean** (lub SISF `arp-probe` / wpisu statycznego) CP nie posiada `/32` i zwraca odpowiedź negatywną.'
        },
        {
          term: 'Nieaktualny Map-Cache (host-widmo)',
          detail: 'Gdy punkt końcowy szybko przemieszcza się między Edge-1 a Edge-2 (lub wykonuje roaming Wi-Fi), a **aktualizacja Pub/Sub lub Map-Notify** zostanie utracona, Edge-1 albo Border kieruje ruch na **stary RLOC** aż do wygaśnięcia TTL — powodując **jednostronną utratę pakietów**.'
        },
        {
          term: 'Asymetryczne odrzucanie na Dual-Border / Firewallu',
          detail: 'Ruch wychodzi przez **Border-1 → FW-1** (stan sesji trafia na FW-1), lecz BGP MED/local-pref lub niespójny ECMP zwracają pakiety przez **FW-2 → Border-2**. Niesynchronizowane firewalle po cichu odrzucają odpowiedź `SYN-ACK`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Trwałe rozwiązania inżynierskie dla Silent Host',
          detail: 'Preferuj **rezerwacje DHCP** zamiast statycznych IP, aby SISF natychmiast uczył się adresu. Dla wymaganych statycznych silent host włącz **L2 Flooding na puli** (wymusza rozgłaszanie ARP między Edge) LUB skonfiguruj **statyczne śledzenie EID/IP** (dla krytycznych stałych urządzeń) i sprawdź obsługę ARP glean między Edge a CP.'
        },
        {
          title: 'Diagnostyka nieaktualnego Map-Cache bez zgadywania',
          detail: 'Porównaj **trzy miejsca jednocześnie** dla docelowego `/32`: (1) **tabelę CP Server** (`show lisp ... server`), (2) **bieżącą bazę obsługującego Edge** (`show lisp ... database`) oraz (3) **Map-Cache źródłowego Edge / Border** (`show lisp ... map-cache`). Jakakolwiek niezgodność RLOC między CP a cache źródła dowodzi nieaktualnego wpisu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Globalne czyszczenie LISP map-cache (`clear lisp ... map-cache *`) na obciążonym Border wywołuje **sztorm ponownych zapytań control plane**. Zawsze czyść **wyłącznie jeden uszkodzony prefiks `/32`** (`clear lisp ... map-cache 10.20.10.25/32`) dopiero po utrwaleniu dowodów dla Cisco TAC.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Dla asymetrii dual-border na firewallu wdróż **Active/Active HA z synchronizacją stanu** ALBO **deterministyczny BGP AS-Path prepend / Local-Pref**, przypinając ruch wychodzący i przychodzący każdej VN do tej samej aktywnej pary Border+Firewall z sąsiadem w gorącej rezerwie.'
        }
      ],
      cliTitles: [
        'Porównanie 3 węzłów: Silent Host vs nieaktualny Map-Cache (Simulated evidence)',
        'Sprawdzenie ARP Glean dla Silent Host i asymetrii Border (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zestawienie CP `server detail` (RLOC `10.100.0.12`) z Border `map-cache` (RLOC `10.100.0.11`) definitywnie dowodzi nieaktualnego cache; precyzyjna komenda `clear lisp ... 10.20.10.77/32` wymusza natychmiastowe odświeżenie do `10.100.0.12` przy zerowym promieniu rażenia.',
      troubleshooting: [
        {
          symptom: 'Czytnik kart ze statycznym IP przestaje odpowiadać po każdym restarcie zasilania, dopóki technik nie wykona ping *z* jego konsoli',
          causes: [
            'Urządzenie to **silent host** niewysyłający DHCP/ARP po link-up; SISF nie zna IP, więc LISP nie ma rejestracji `/32`.',
            'Wyłączony L2 Flooding na puli podsieci blokuje zdalne wykrywanie przez ARP glean.'
          ],
          resolution: [
            'Przenieś urządzenie na **rezerwację DHCP** (najlepsze rozwiązanie docelowe) lub włącz **L2 Flooding** wyłącznie dla dedykowanej puli IoT/automatyki budynku.',
            'Potwierdź, że `show device-tracking` uczy się hosta przez aktywne sondowanie lub testowy ARP z SVI Edge (`ping vrf VN_CORP 10.20.10.77`).'
          ]
        },
        {
          symptom: 'Sesje TCP do Data Center zawieszają się po `SYN`, podczas gdy ICMP ping sporadycznie przechodzi przez jeden Border',
          causes: [
            'Asymetryczne ścieżki wyjścia/powrotu przez **Border-1/FW-1** (wychodzący) i **Border-2/FW-2** (powrotny) na firewallach bez synchronizacji sesji.'
          ],
          resolution: [
            'Porównaj wychodzącą preferencję LISP Border z przychodzącym BGP `AS-PATH` / `LOCAL_PREF` / `MED` na obu Border.',
            'Wyrównaj oba kierunki do tego samego aktywnego klastra FW lub włącz **stateful HA sync** między FW-1 a FW-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym jest "silent host" w Cisco SD-Access i dlaczego działał bez problemu w starym VLAN-ie?',
          a: 'B1-B2: To urządzenie ze statycznym IP, które nigdy nie odzywa się pierwsze; stary VLAN rozsyłał ARP wszędzie, a SD-Access uczy się urządzeń dynamicznie. Senior Detail: Starsze VLAN-y rozgłaszają ARP po wszystkich trunkach, naturalnie budząc pasywne hosty. SD-Access zastępuje flooding L2 **wyszukiwaniem w SISF + LISP control plane**. Jeśli statyczny host milczy po link-up, SISF nie ma wpisu i LISP nie ma `/32` — konieczne są **rezerwacje DHCP**, **L2 Flooding** lub **ARP glean**.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezspornie udowodnić nieaktualny LISP map-cache w 30 sekund?',
          a: 'B1-B2: Porównaj przełącznik, do którego urządzenie jest wpięte teraz, z Control Plane i cache na Border — rozbieżny wpis dowodzi starego cache. Senior Detail: Pobierz trzy wyniki obok siebie: (1) Edge DB (`show lisp ... database`), (2) CP HTDB (`show lisp ... server detail`) oraz (3) zdalny Edge/Border (`show lisp ... map-cache`). Różny RLOC dowodzi nieaktualnego cache; zawsze zapisz dowody **przed** punktowym `clear lisp ... /32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nie wolno uruchamiać globalnego `clear lisp ... map-cache *` na obciążonym Border w godzinach szczytu?',
          a: 'B1-B2: Wyczyszczenie wszystkich wpisów naraz zmusza router do jednoczesnego odpytania Control Plane o tysiące adresów, powodując straty pakietów. Senior Detail: Opróżnienie całego map-cache zamienia przekazywanie line-rate w **sztorm glean/Map-Request**, przeciąża CPU CP i tworzy krótkie czarne dziury dla aktywnych użytkowników. Czyść zawsze **tylko jeden prefiks `/32`** albo ostrożnie restartuj konkretną zerwaną sesję Pub/Sub.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak kampusy SD-Access z dwoma Border przypadkowo wywołują asymetryczne odrzucenia na firewallu?',
          a: 'B1-B2: Pakiety wychodzą przez Border 1 i firewall 1, lecz wracają przez firewall 2 i Border 2, więc firewall 2 odrzuca odpowiedź. Senior Detail: **Podział ruchu LISP Border RLOC** (równe priority/weight) wybiera wychodzący Border niezależnie od przychodzącego **wyboru ścieżki BGP** na Fusion. Jeśli FW-1/FW-2 nie współdzielą sesji stateful HA, dopasuj przychodzące preferencje BGP do wychodzącej wagi LISP Border, aby zachować ścisłą symetrię.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Pakiet dowodowy dla Silent Host i nieaktualnego Map-Cache',
        objectives: [
          'Odróżnić brak wpisu HTDB od nieaktualnego cache i asymetrycznego powrotu',
          'Zebrać dowody CLI gotowe dla TAC przed wyczyszczeniem stanu'
        ],
        steps: [
          'Zbuduj tabelę porównawczą wyników na Edge-1, Edge-2, CP i Border dla: (a) Silent Host, (b) Stale Map-Cache, (c) Asymmetric Dual-Border.',
          'Zapisz bezpieczną sekwencję naprawczą unikającą globalnego czyszczenia cache.',
          'Określ, kiedy włączać L2 Flooding na puli, a kiedy migrować urządzenia do rezerwacji DHCP.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. sda5c4-ops-intervn-border-fusion-triage
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-intervn-border-fusion-triage',
    {
      title: 'Тріаж доступності між VN та Border/Fusion: VRF-Lite, BGP і витоки маршрутів',
      designBrief:
        'Діагностуйте збої на межі SD-Access Border/Fusion — відсутні маршрути за замовчуванням, зламані сесії BGP VRF-Lite, забуті витоки маршрутів Shared Services, перекриття префіксів і розбіжності редистрибуції LISP-to-BGP.',
      overview:
        'Коли **трафік усередині VN працює**, але **користувачі не дістаються Shared Services (AD/DNS/DHCP), застосунків ЦОД чи інтернету**, збій майже завжди криється на **Border-to-Fusion Layer 3 Handoff**. Кожна VN 1:1 відображається на **підінтерфейс VRF-Lite і сесію eBGP** між Border та маршрутизатором/firewall Fusion. Діагностика цієї межі вимагає обходу **LISP ↔ VRF RIB ↔ eBGP ↔ Fusion VRF Leak/Firewall** в обидва боки.',
      keyConcepts: [
        {
          term: 'Звʼязка 1:1 VN → VRF → Dot1Q → eBGP',
          detail: 'Одна друкарська помилка у VLAN ID, транзитному `/30` чи `/31`, BGP ASN або **Route-Map** на *одному* підінтерфейсі VN ізолює цю Virtual Network зовні, залишаючи інші VN повністю справними.'
        },
        {
          term: 'Відсутній маршрут за замовчуванням проти конкретного префікса',
          detail: '**External Border** анонсує `0.0.0.0/0` (або негативний/PxTR default) у LISP. **Internal Border** анонсує *лише* вивчені корпоративні префікси (наприклад, `198.51.100.0/24`). Якщо BGP падає на Internal Border, маршрути ЦОД зникають із LISP, тоді як інтернет працює далі!'
        },
        {
          term: 'Помилки route-leaking для Shared Services',
          detail: 'Коли `VN_CORP`, `VN_VOICE` і `VN_IOT` мають звертатися до центральних AD/DNS/DHCP у `VN_SHARED` (або GRT), пропуск **симетричного імпорту/експорту VRF** (`route-target` + `import`/`export` або правил Fusion firewall) створює одностороннє зникнення: DNS-запити виходять, але відповідям немає зворотного маршруту.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило перевірки прямого та зворотного шляху',
          detail: 'Ніколи не зупиняйтеся після перевірки, що Border бачить **префікс призначення** (`198.51.100.0/24`). Завжди підтверджуйте, що **маршрутизатор/firewall Fusion** також знає **агрегат Anycast кампусу** (`10.20.0.0/16`) у тому самому VRF — відсутній зворотний анонс є #1 причиною збою після переключення.'
        },
        {
          title: 'Пастки експорту LISP ↔ BGP',
          detail: 'В автоматизованих L3 handoff Catalyst Center **BGP агрегує/редистрибутує зареєстровані на Edge EID** через оператори `network` / aggregate або динамічний експорт LISP-to-BGP. Якщо **маска підмережі IP-пулу** в Catalyst Center не відповідає префікс-листу/фільтру сумаризації BGP, кампусна підмережа зникає на півночі.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Будьте обережні з додаванням ручних правил **`route-target import`** прямо на автоматизованому Border — перевірте, чи **Fusion** володіє VRF leaking (рекомендована єдина точка контролю), щоб уникнути прихованих петель або перезапису під час Re-Provision.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'До зміни будь-якого prefix-list, route-map чи VRF leak на Border збережіть `show ip bgp vpnv4 all summary` і таблиці префіксів з обох боків (Border і Fusion). Використовуйте **`soft-reconfiguration`** / безрозривний `clear ip bgp ... soft out/in` замість жорсткого скидання сесії.'
        }
      ],
      cliTitles: [
        'Тріаж Border VRF-Lite та eBGP Handoff (Simulated evidence)',
        'Аудит між-VN leak і зворотного шляху на Fusion Router (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): і Border, і Fusion показують `Established` eBGP-сусідства для кожної VN; `advertised-routes` підтверджує вихід агрегату `10.20.0.0/16` із Border, а `show ip route vrf VN_SHARED` доводить чисте повернення маршруту через Border `10.255.10.1`.',
      troubleshooting: [
        {
          symptom: 'Користувачі `VN_CORP` нормально відкривають інтернет, але всі внутрішні сервіси ЦОД падають по таймауту',
          causes: [
            'Сесія eBGP на підінтерфейсі VRF-Lite **Internal Border** упала (тоді як `0.0.0.0/0` на External Border залишився активним).',
            'Prefix-list на Fusion перестав анонсувати `198.51.100.0/24` у `VN_CORP`.'
          ],
          resolution: [
            'Виконайте `show ip bgp vpnv4 all summary` на **Internal Border** і звірте анонсовані/отримані префікси з обох боків.',
            'Перевірте, чи External Border не поглинає внутрішній трафік RFC 1918 через зникнення конкретних префіксів із CP.'
          ]
        },
        {
          symptom: 'Щойно додана Virtual Network (`VN_GUEST2`) працює локально між портами Edge, але не бачить DHCP або інтернету',
          causes: [
            'Нову VN розгорнуто в Catalyst Center **без** розширення її підінтерфейсу BGP/VLAN на лінку Border-to-Fusion.',
            'Відсутня зона/правило NAT на firewall для нової гостьової підмережі.'
          ],
          resolution: [
            'Перевірте `show ip interface brief | include Vlan` і `show ip bgp vpnv4 all summary` для VRF `VN_GUEST2`.',
            'Розгорніть намір L3 Handoff для `VN_GUEST2` на обох Border та перевірте правила Fusion VRF + Firewall NAT/DHCP relay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `VN_CORP` може нормально виходити в інтернет, але повністю втратити ЦОД у кампусі з розділеними Border?',
          a: 'B1-B2: Тому що інтернет іде через окремий External Border із маршрутом за замовчуванням, а внутрішні маршрути ЦОД приходять з Internal Border. Senior Detail: У схемі split-border **Internal Border** реєструє відомі префікси ЦОД/WAN (`198.51.100.0/24`), тоді як **External Border** тримає `0.0.0.0/0`. Якщо сесія eBGP VRF-Lite на Internal Border падає (або губить префікс), ЦОД стає недоступним або провалюється на firewall External Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка перевірка маршрутизації #1 найчастіше забувається при діагностиці доступу між VN до Shared Services?',
          a: 'B1-B2: Перевірка того, що мережа Shared Services справді має маршрут назад до користувацької підмережі, а не лише в один бік. Senior Detail: Інженери часто бачать `VN_CORP -> 198.51.100.60` і зупиняються. Потрібно перевіряти **симетричний VRF leaking / експорт BGP**, щоб `VN_SHARED` (або GRT) також містив зворотний маршрут для `10.20.0.0/16` у напрямку правильного інтерфейсу Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому більшість архітекторів термінують VRF leaking та безпеку між VN на Fusion Firewall замість вільного leak на Border?',
          a: 'B1-B2: Бо маршрутизатор лише пересилає пакети, тоді як firewall інспектує трафік і застосовує глибокі правила безпеки між зонами. Senior Detail: **Fusion Firewall** централізує stateful-інспекцію, IPS, логування та NAT між макросегментованими VN (`VN_GUEST` / `VN_IOT` / `VN_OT` / `VN_CORP`) — зберігаючи межі zero-trust без розмазування крихких ручних `route-target` по багатьох автоматизованих Border.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому для виправлення prefix-list на Border варто застосовувати `clear ip bgp ... soft` замість жорсткого скидання?',
          a: 'B1-B2: Жорстке скидання рве всю сесію маршрутизації та відразу відключає всіх користувачів у цій Virtual Network. Senior Detail: `soft in/out` перераховує route-map і prefix-list без переривання через Route Refresh (RFC 2918), не розриваючи TCP 179, зберігаючи поточну пересилку та запобігаючи шторму вилучення/повторної реєстрації LISP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування зламаного між-VN запиту DNS і DHCP',
        objectives: [
          'Перевірити прямі й зворотні маршрути на Edge, Border, Fusion і Shared Services',
          'Відокремити відсутній BGP prefix-list від відсутнього імпорту VRF'
        ],
        steps: [
          'Простежте DNS-запит із `VN_IOT` (`10.30.10.15`) до DNS `VN_SHARED` (`198.51.100.53`) по хопах через Edge, Border, Fusion FW і DNS-сервер.',
          'Змоделюйте 3 збої по черзі: (a) відсутній підінтерфейс eBGP `VN_IOT`, (b) відсутній зворотний маршрут у `VN_SHARED`, (c) хибна маска агрегату, що блокує експорт `10.30.0.0/16`.',
          'Напишіть одну вирішальну CLI-команду, яка миттєво викриває кожен із трьох збоїв.'
        ]
      }
    },
    {
      title: 'Triaż osiągalności między VN oraz Border/Fusion: VRF-Lite, BGP i przecieki tras',
      designBrief:
        'Diagnozuj awarie na granicy SD-Access Border/Fusion — brakujące trasy domyślne, zerwane sesje BGP VRF-Lite, zapomniane przecieki tras Shared Services, nakładające się prefiksy i niezgodności redystrybucji LISP-to-BGP.',
      overview:
        'Gdy **ruch wewnątrz VN działa**, lecz **użytkownicy nie osiągają Shared Services (AD/DNS/DHCP), aplikacji Data Center ani internetu**, przyczyna prawie zawsze leży na **Border-to-Fusion Layer 3 Handoff**. Każda VN mapuje się 1:1 na **podinterfejs VRF-Lite i sesję eBGP** między Border a routerem/firewallem Fusion. Diagnostyka tej granicy wymaga przejścia **LISP ↔ VRF RIB ↔ eBGP ↔ Fusion VRF Leak/Firewall** w obu kierunkach.',
      keyConcepts: [
        {
          term: 'Powiązanie 1:1 VN → VRF → Dot1Q → eBGP',
          detail: 'Pojedyncza literówka w VLAN ID, tranzytowym `/30` lub `/31`, BGP ASN czy **Route-Map** na *jednym* podinterfejsie VN odcina tę Virtual Network od świata, pozostawiając pozostałe VN całkowicie sprawne.'
        },
        {
          term: 'Brak trasy domyślnej vs konkretnego prefiksu',
          detail: '**External Border** ogłasza `0.0.0.0/0` (lub negatywny/PxTR default) do LISP. **Internal Border** ogłasza *wyłącznie* poznane prefiksy firmowe (np. `198.51.100.0/24`). Gdy BGP padnie na Internal Border, trasy DC znikają z LISP, podczas gdy internet działa dalej!'
        },
        {
          term: 'Błędy route-leaking dla Shared Services',
          detail: 'Gdy `VN_CORP`, `VN_VOICE` i `VN_IOT` muszą docierać do centralnego AD/DNS/DHCP w `VN_SHARED` (lub GRT), pominięcie **symetrycznego importu/eksportu VRF** (`route-target` + `import`/`export` lub reguł Fusion firewall) tworzy jednostronną stratę: zapytania DNS wychodzą, ale odpowiedzi nie mają trasy powrotnej.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada weryfikacji w obie strony',
          detail: 'Nigdy nie kończ po potwierdzeniu, że Border zna **prefiks docelowy** (`198.51.100.0/24`). Zawsze sprawdzaj, czy **router/firewall Fusion** zna także **agregat Anycast kampusu** (`10.20.0.0/16`) w tym samym VRF — brak trasy powrotnej to awaria #1 po przełączeniu.'
        },
        {
          title: 'Pułapki eksportu LISP ↔ BGP',
          detail: 'W zautomatyzowanych handoffach L3 Catalyst Center **BGP agreguje/redystrybuuje zarejestrowane na Edge EID** poprzez wpisy `network` / aggregate lub dynamiczny eksport LISP-to-BGP. Jeśli **maska podsieci puli IP** w Catalyst Center nie pasuje do prefix-list/filtra agregacji BGP, podsieć znika na północy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Uważaj z ręcznym dodawaniem reguł **`route-target import`** bezpośrednio na zautomatyzowanym Border — sprawdź, czy to **Fusion** jest właścicielem VRF leaking (zalecany pojedynczy punkt kontroli), aby uniknąć ukrytych pętli lub nadpisania przy Re-Provision.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Przed zmianą dowolnego prefix-list, route-map czy przecieku VRF na Border zapisz `show ip bgp vpnv4 all summary` i tabele prefiksów z obu stron (Border i Fusion). Stosuj **`soft-reconfiguration`** / bezprzerwowy `clear ip bgp ... soft out/in` zamiast twardego resetu sesji.'
        }
      ],
      cliTitles: [
        'Triaż Border VRF-Lite oraz eBGP Handoff (Simulated evidence)',
        'Audyt przecieku między VN i trasy powrotnej na Fusion Router (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zarówno Border, jak i Fusion pokazują sesje eBGP `Established` dla każdej VN; `advertised-routes` potwierdza wyjście agregatu `10.20.0.0/16` z Border, a `show ip route vrf VN_SHARED` dowodzi poprawnej trasy powrotnej przez Border `10.255.10.1`.',
      troubleshooting: [
        {
          symptom: 'Użytkownicy `VN_CORP` normalnie korzystają z internetu, ale każda wewnętrzna aplikacja DC przekracza timeout',
          causes: [
            'Sesja eBGP na podinterfejsie VRF-Lite **Internal Border** padła (podczas gdy `0.0.0.0/0` na External Border zostało aktywne).',
            'Prefix-list na Fusion przestała ogłaszać `198.51.100.0/24` do `VN_CORP`.'
          ],
          resolution: [
            'Uruchom `show ip bgp vpnv4 all summary` na **Internal Border** i porównaj prefiksy ogłaszane/odbierane po obu stronach.',
            'Sprawdź, czy External Border nie przechwytuje ruchu wewnętrznego RFC 1918 po zniknięciu szczegółowych prefiksów z CP.'
          ]
        },
        {
          symptom: 'Nowo dodana Virtual Network (`VN_GUEST2`) działa lokalnie między portami Edge, ale nie osiąga DHCP ani internetu',
          causes: [
            'Nową VN dodano w Catalyst Center **bez** rozszerzenia jej podinterfejsu BGP/VLAN na łączu Border-to-Fusion.',
            'Brak strefy/reguły NAT na firewallu dla nowej podsieci gościnnej.'
          ],
          resolution: [
            'Sprawdź `show ip interface brief | include Vlan` i `show ip bgp vpnv4 all summary` dla VRF `VN_GUEST2`.',
            'Wdróż intencję L3 Handoff dla `VN_GUEST2` na obu Border oraz zweryfikuj reguły Fusion VRF + Firewall NAT/DHCP relay.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `VN_CORP` może normalnie łączyć się z internetem, tracąc jednocześnie dostęp do Data Center w kampusie split-border?',
          a: 'B1-B2: Ponieważ internet idzie przez osobny External Border z trasą domyślną, a trasy Data Center przychodzą z Internal Border. Senior Detail: W układzie split-border **Internal Border** rejestruje znane prefiksy DC/WAN (`198.51.100.0/24`), a **External Border** utrzymuje `0.0.0.0/0`. Jeśli sesja eBGP VRF-Lite na Internal Border padnie (lub zgubi prefiks), ruch DC zawodzi lub trafia na firewall External Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest najczęstszy pomijany krok przy diagnostyce łączności między VN do Shared Services?',
          a: 'B1-B2: Sprawdzenie, czy sieć Shared Services faktycznie ma trasę powrotną do podsieci użytkownika, a nie tylko w jedną stronę. Senior Detail: Inżynierowie często potwierdzają `VN_CORP -> 198.51.100.60` i kończą. Trzeba zweryfikować **symetryczny VRF leaking / eksport BGP**, aby `VN_SHARED` (lub GRT) także posiadał trasę powrotną dla `10.20.0.0/16` skierowaną na właściwy interfejs Border.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego większość architektów kończy VRF leaking i bezpieczeństwo między VN na Fusion Firewall zamiast robić swobodny leak na Border?',
          a: 'B1-B2: Ponieważ router tylko przekazuje pakiety, a firewall analizuje ruch i egzekwuje szczegółowe reguły między strefami. Senior Detail: **Fusion Firewall** centralizuje inspekcję stateful, IPS, logowanie oraz NAT między makrosegmentowanymi VN (`VN_GUEST` / `VN_IOT` / `VN_OT` / `VN_CORP`) — zachowując granice zero-trust bez rozpraszania kruchych ręcznych `route-target` na wielu zautomatyzowanych Border.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przy poprawce prefix-list na Border warto użyć `clear ip bgp ... soft` zamiast twardego resetu?',
          a: 'B1-B2: Twardy reset zrywa całą sesję routingu i natychmiast odcina użytkowników w tej Virtual Network. Senior Detail: `soft in/out` ponownie ocenia route-map i prefix-list bezprzerwowo dzięki Route Refresh (RFC 2918), nie zrywając TCP 179, zachowując bieżące przekazywanie i zapobiegając burzy wycofań/rejestracji LISP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie uszkodzonego zapytania DNS i DHCP między VN',
        objectives: [
          'Sprawdzić trasy w obie strony przez Edge, Border, Fusion i Shared Services',
          'Rozróżnić brakujący prefix-list BGP od brakującego importu VRF'
        ],
        steps: [
          'Prześledź zapytanie DNS z `VN_IOT` (`10.30.10.15`) do DNS `VN_SHARED` (`198.51.100.53`) skok po skoku przez Edge, Border, Fusion FW i serwer DNS.',
          'Zasymuluj osobno 3 usterki: (a) brak podinterfejsu eBGP `VN_IOT`, (b) brak trasy powrotnej w `VN_SHARED`, (c) błędna maska agregatu blokująca eksport `10.30.0.0/16`.',
          'Zapisz jedną rozstrzygającą komendę CLI natychmiast ujawniającą każdą usterkę.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. sda5c4-ops-fabric-wireless-dataplane-triage
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-fabric-wireless-dataplane-triage',
    {
      title: 'Тріаж збоїв Data Plane у Fabric Wireless: Control UP, Data Blackhole та дрейф RLOC AP',
      designBrief:
        'Локалізуйте відомий збій Fabric Wireless «AP приєднано / клієнт підключений, нульова швидкість» — перевіряючи реєстрацію LISP від WLC до CP, привʼязку VXLAN peer AP-to-Edge, дрейф RLOC AP після перекомутації кабелів і блокування MTU/UDP 4789.',
      overview:
        'Один із найпідступніших P1-інцидентів SD-Access — **Fabric Wireless Control UP / Data DOWN**: Catalyst 9800 показує всі AP у стані `Registered`, ноутбуки бачать повний сигнал Wi-Fi та статус `RUN`, але ping і вебінтерфейси мовчки зникають. Оскільки **CAPWAP control (UDP 5246)** і **користувацькі дані VXLAN (UDP 4789)** ідуть **зовсім різними шляхами**, зелений GUI WLC може приховувати повністю мертвий тунель даних на Edge.',
      keyConcepts: [
        {
          term: 'Хибна впевненість розділених площин',
          detail: 'CAPWAP control від AP до WLC може лишатися 100% `UP`, навіть коли **VXLAN UDP 4789 від AP до Edge** повністю не працює (немає Edge NVE peer, помилка шаблону порту AP, невідповідність MTU або хибний VNID). Завжди перевіряйте **обидві площини окремо**.'
        },
        {
          term: 'Дрейф RLOC AP (перекомутація / перенесення патч-панелей)',
          detail: 'Якщо технік переставляє кабель AP з **Edge-1 (`10.100.0.11`)** на **Edge-2 (`10.100.0.12`)** (або через несанкціонований некерований комутатор), WLC чи CP можуть тимчасово утримувати **застарілий RLOC AP** (`10.100.0.11`) — спрямовуючи трафік клієнтів прямо на неправильну шафу.'
        },
        {
          term: 'Blackhole Multicast/Broadcast ARP на Wi-Fi',
          detail: 'Навіть коли унікастні тунелі VXLAN справні, відсутність **head-end replication / multicast underlay** або помилка **ізоляції клієнтів / ARP proxy** миттєво ламають DHCP клієнтів і ARP до локального шлюзу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детерміноване 4-крокове трасування Fabric Wireless',
          detail: 'Завжди перевіряйте в суворому порядку: **1) підключення AP на Edge** (`show access-session` у `INFRA_VN`, валідний сусід CDP), **2) зіставлення AP-to-RLOC на WLC** (`show wireless fabric ap summary` збігається з реальним Edge Loopback0!), **3) дані VXLAN AP-to-Edge** (`show nve peers` на Edge + jumbo DF-bit тест), **4) реєстрація LISP клієнта** (WLC → CP → Border).'
        },
        {
          title: 'Несанкціонований L2-комутатор між AP і Edge',
          detail: 'Підключення Fabric AP через маленький настільний PoE-інжектор/некерований комутатор *іноді* пропускає CAPWAP control до WLC, але повністю ламає **пряме виявлення CDP/RLOC на Fabric Edge та інкапсуляцію VXLAN**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Застосовуйте **WLC Radioactive Trace**, відфільтрований суворо за **MAC клієнта** (`show logging profile wireless filter mac ...`), а не глобальні бездротові debug — глобальне трасування AP на WLC із 1 000 AP миттєво перевантажує CPU.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Локалізувавши одиночний дрейф RLOC AP, перезапустіть **лише проблемний порт AP на Edge** (`shut`/`no shut`), щоб викликати свіжий онбординг CDP/MAB/INFRA_VN та оновлення RLOC на WLC — ніколи не перезавантажуйте весь Catalyst 9800 WLC через проблему однієї шафи.'
        }
      ],
      cliTitles: [
        'Діагностика дрейфу RLOC AP і реєстрації клієнта (WLC) (Simulated evidence)',
        'Перевірка VXLAN peer для AP і лічильників пакетів на Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless fabric ap summary` показує справжній RLOC Edge, що збігається з CDP; `show nve peers` на цьому Edge показує активний IP AP на UDP 4789; тест `df-bit` jumbo проходить без фрагментації.',
      troubleshooting: [
        {
          symptom: 'Клієнти на 5 AP одного щойно перекомутованого поверху бачать «Підключено, без інтернету», поки AP зелені на WLC',
          causes: [
            'Кабелі вночі перенесли з Edge-1 на Edge-2, викликавши **дрейф RLOC AP** (WLC досі реєструє AP поверху за старим RLOC Edge-1 `10.100.0.11`).',
            'На портах AP Edge-2 відсутній шаблон Fabric AP / призначення `INFRA_VN`.'
          ],
          resolution: [
            'Перевірте реальне фізичне підключення через `show cdp neighbors` на Edge-2 і звірте з `show wireless fabric ap summary` на WLC.',
            'Підтвердьте профіль авторизації AP на Edge-2, перезапустіть проблемні порти AP для оновлення CDP/RLOC і повторно перевірте `show nve peers`.'
          ]
        },
        {
          symptom: 'Один бездротовий SSID не отримує DHCP/дані по *всій* будівлі, тоді як корпоративний SSID на тій самій AP працює',
          causes: [
            'Невідповідність Policy Profile — зламаний SSID привʼязано до хибної назви **VN / IP Pool** або відсутній **L3 Handoff / DHCP relay** для цієї VN.',
            'SGT / SGACL для цього SSID мовчки блокує UDP 67/68 або вихідний трафік.'
          ],
          resolution: [
            'Порівняйте `show wireless profile policy detailed` зламаного SSID і робочого SSID поруч.',
            'Перевірте наявність VN зламаного SSID у Catalyst Center **Host Onboarding → Wireless**, а також активний Border handoff і DHCP scope.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AP може виглядати цілком здоровою та "Registered" на Catalyst 9800 WLC, але відкидати 100% трафіку клієнтів?',
          a: 'B1-B2: Бо керування AP іде окремим тунелем до контролера, а дані користувачів — прямо на локальний комутатор, тож один канал може працювати, а інший бути зламаним. Senior Detail: **CAPWAP control (UDP 5246)** працює AP → WLC; **дані VXLAN-GPO (UDP 4789)** працюють AP → Fabric Edge. Якщо зламався шаблон AP на Edge, NVE peer, MTU або привʼязка LISP RLOC від WLC до CP, контроль залишається зеленим, а весь трафік користувачів зникає.',
          difficulty: 'Senior'
        },
        {
          q: 'Що таке "дрейф RLOC AP" і яка фізична зміна зазвичай його запускає?',
          a: 'B1-B2: Це стається, коли хтось переносить кабель AP на інший комутатор, а контролер продовжує слати трафік на старий. Senior Detail: Під час перекомутації чи заміни IDF, якщо WLC/CP зберігає **попередній Loopback0 RLOC Edge** для AP, вхідний трафік клієнтів тунелюється на хибний комутатор. Порівняння фізичного підключення CDP із `show wireless fabric ap summary` одразу це виявляє.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Fabric AP не передає дані, якщо увімкнути її через маленький нефабричний настільний комутатор?',
          a: 'B1-B2: Бо Fabric AP має підключатися прямо до Fabric Edge, щоб правильно побудувати тунель VXLAN для користувачів. Senior Detail: Fabric Edge покладається на пряме виявлення порту (`access-session` / CDP / `INFRA_VN`), щоб додати AP як **NVE VXLAN peer** і анонсувати її RLOC. Проміжний некерований комутатор ламає припущення прямого підключення та приховує переміщення AP від політики Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно простежити одного збійного клієнта на Catalyst 9800, що обслуговує 2 000 AP?',
          a: 'B1-B2: Увімкніть radioactive trace на контролері, відфільтрований за MAC лише для цього одного ноутбука. Senior Detail: Ніколи не запускайте глобальні бездротові debug. Використовуйте **C9800 Radioactive Trace** (`debug wireless mac <MAC> internal`) або GUI Troubleshooting Capture, відтворіть підключення/роумінг, перевірте точні етапи помилки EAP/DHCP/LISP і негайно очистіть фільтр.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Швидка діагностика blackhole у Fabric Wireless',
        objectives: [
          'Відокремити здоровʼя CAPWAP control від VXLAN data',
          'Спіймати дрейф RLOC AP між 2 комутаторами Edge'
        ],
        steps: [
          'За умови, що AP-B2-F3 фізично підключено до Edge-2 (`10.100.0.12`), а WLC звітує RLOC `10.100.0.11`, намалюйте точний шлях blackhole для зворотного трафіку клієнта.',
          'Назвіть 4 команди CLI (2 на WLC, 2 на Edge-2), які підтверджують дрейф.',
          'Поясніть, чому перезавантаження WLC було б хибною дією порівняно з корекцією/перезапуском порту AP.'
        ]
      }
    },
    {
      title: 'Triaż awarii Data Plane w Fabric Wireless: Control UP, Data Blackhole i dryf RLOC AP',
      designBrief:
        'Izoluj znaną usterkę Fabric Wireless „AP dołączony / klient połączony, zerowa przepustowość” — sprawdzając rejestrację LISP z WLC do CP, powiązanie VXLAN peer AP-to-Edge, dryf RLOC AP po przepięciu kabli oraz blokady MTU/UDP 4789.',
      overview:
        'Jednym z najbardziej podstępnych incydentów P1 w SD-Access jest **Fabric Wireless Control UP / Data DOWN**: Catalyst 9800 pokazuje wszystkie AP jako `Registered`, laptopy mają pełny zasięg Wi-Fi i stan `RUN`, ale ping i strony WWW wpadają w czarną dziurę. Ponieważ **CAPWAP control (UDP 5246)** i **dane użytkownika VXLAN (UDP 4789)** biegną **zupełnie różnymi ścieżkami**, zielone GUI WLC może ukrywać całkowicie martwy tunel danych na Edge.',
      keyConcepts: [
        {
          term: 'Fałszywe poczucie pewności przy rozdzielonych płaszczyznach',
          detail: 'CAPWAP control między AP a WLC może pozostawać w 100% `UP`, nawet gdy **VXLAN UDP 4789 między AP a Edge** całkowicie nie działa (brak Edge NVE peer, błąd szablonu portu AP, niezgodne MTU lub błędny VNID). Zawsze sprawdzaj **obie płaszczyzny osobno**.'
        },
        {
          term: 'Dryf RLOC AP (przepięcie kabli / panele krosowe)',
          detail: 'Gdy technik przepnie kabel AP z **Edge-1 (`10.100.0.11`)** na **Edge-2 (`10.100.0.12`)** (lub przez nieautoryzowany niezarządzalny switch), WLC albo CP mogą chwilowo zachować **nieaktualny RLOC AP** (`10.100.0.11`) — wysyłając ruch klientów do niewłaściwej szafy.'
        },
        {
          term: 'Blackhole Multicast/Broadcast ARP w Wi-Fi',
          detail: 'Nawet przy sprawnych tunelach unicast VXLAN brak **head-end replication / multicast underlay** lub błędna **izolacja klientów / ARP proxy** natychmiast psują DHCP i ARP do lokalnej bramy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Deterministyczne 4-etapowe śledzenie Fabric Wireless',
          detail: 'Weryfikuj zawsze w ścisłej kolejności: **1) podłączenie AP na Edge** (`show access-session` w `INFRA_VN`, poprawny sąsiad CDP), **2) mapowanie AP-to-RLOC na WLC** (`show wireless fabric ap summary` zgodne z realnym Edge Loopback0!), **3) dane VXLAN AP-to-Edge** (`show nve peers` na Edge + test jumbo DF-bit), **4) rejestracja LISP klienta** (WLC → CP → Border).'
        },
        {
          title: 'Nieautoryzowany switch L2 między AP a Edge',
          detail: 'Wpięcie Fabric AP do małego biurkowego switcha/injektora PoE *czasem* przepuszcza CAPWAP control do WLC, lecz całkowicie psuje **bezpośrednie wykrywanie CDP/RLOC na Fabric Edge oraz enkapsulację VXLAN**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Stosuj **WLC Radioactive Trace** filtrowany wyłącznie po **MAC klienta** (`show logging profile wireless filter mac ...`) zamiast globalnych debugów bezprzewodowych — globalne śledzenie na WLC obsługującym 1 000 AP natychmiast przeciąża CPU.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Po izolacji pojedynczego dryfu RLOC AP zrestartuj **tylko uszkodzony port AP na Edge** (`shut`/`no shut`), aby wymusić świeży onboarding CDP/MAB/INFRA_VN i odświeżenie RLOC na WLC — nigdy nie restartuj całego kontrolera Catalyst 9800 dla jednej szafy.'
        }
      ],
      cliTitles: [
        'Diagnostyka dryfu RLOC AP i rejestracji klienta (WLC) (Simulated evidence)',
        'Sprawdzenie VXLAN peer dla AP i liczników pakietów na Edge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless fabric ap summary` wskazuje rzeczywisty RLOC Edge zgodny z CDP; `show nve peers` na tym Edge pokazuje aktywne IP AP na UDP 4789; test jumbo `df-bit` przechodzi bez fragmentacji.',
      troubleshooting: [
        {
          symptom: 'Klienci na 5 AP na świeżo przepiętym piętrze widzą „Połączono, brak internetu”, podczas gdy AP są zielone na WLC',
          causes: [
            'Kable przepięto w nocy z Edge-1 na Edge-2, powodując **dryf RLOC AP** (WLC nadal rejestruje AP piętra pod starym RLOC Edge-1 `10.100.0.11`).',
            'Brak szablonu Fabric AP / przypisania `INFRA_VN` na portach AP Edge-2.'
          ],
          resolution: [
            'Sprawdź rzeczywiste wpięcie fizyczne przez `show cdp neighbors` na Edge-2 i porównaj z `show wireless fabric ap summary` na WLC.',
            'Potwierdź profil autoryzacji AP na Edge-2, zrestartuj dotknięte porty AP, aby wymusić nowe CDP/RLOC, i sprawdź `show nve peers`.'
          ]
        },
        {
          symptom: 'Jeden SSID nie dostaje DHCP/danych w *całym* budynku, choć firmowy SSID na tym samym AP działa poprawnie',
          causes: [
            'Niezgodność Policy Profile — uszkodzony SSID jest przypisany do błędnej nazwy **VN / IP Pool** albo brakuje **L3 Handoff / DHCP relay** dla tej VN.',
            'SGT / SGACL przypisany do SSID po cichu odrzuca UDP 67/68 lub ruch wychodzący.'
          ],
          resolution: [
            'Porównaj `show wireless profile policy detailed` zepsutego i sprawnego SSID obok siebie.',
            'Zweryfikuj, czy VN uszkodzonego SSID istnieje w Catalyst Center **Host Onboarding → Wireless** oraz ma aktywny Border handoff i pulę DHCP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AP może być w pełni zdrowy i "Registered" na Catalyst 9800 WLC, a mimo to odrzucać 100% ruchu klientów?',
          a: 'B1-B2: Ponieważ zarządzanie AP biegnie osobnym tunelem do kontrolera, a dane użytkowników trafiają prosto do lokalnego przełącznika — jeden kanał może działać, gdy drugi jest zerwany. Senior Detail: **CAPWAP control (UDP 5246)** idzie AP → WLC; **dane VXLAN-GPO (UDP 4789)** idą AP → Fabric Edge. Jeśli zepsuje się szablon AP na Edge, NVE peer, MTU lub powiązanie LISP RLOC z WLC do CP, kontrola zostaje zielona, a każdy pakiet użytkownika ginie.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym jest "dryf RLOC AP" i jaka zmiana fizyczna zwykle go wywołuje?',
          a: 'B1-B2: Dzieje się tak, gdy ktoś przepnie kabel AP do nowego przełącznika, a kontroler nadal kieruje ruch do starego. Senior Detail: Podczas przepięć lub wymiany IDF, jeśli WLC/CP zachowa **poprzedni Loopback0 RLOC Edge** dla AP, ruch przychodzący klientów trafia tunelem do złego przełącznika. Porównanie fizycznego połączenia CDP z `show wireless fabric ap summary` natychmiast ujawnia problem.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Fabric AP nie przesyła danych po podłączeniu przez mały biurkowy switch spoza fabricu?',
          a: 'B1-B2: Ponieważ Fabric AP musi być wpięty bezpośrednio do Fabric Edge, aby prawidłowo zestawić tunel VXLAN dla użytkowników. Senior Detail: Fabric Edge polega na bezpośrednim wykrywaniu portu (`access-session` / CDP / `INFRA_VN`), aby dodać AP jako **NVE VXLAN peer** i ogłosić jego RLOC. Niezarządzalny switch pośredni łamie to założenie i ukrywa przenosiny AP przed polityką Edge.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie prześledzić jednego wadliwego klienta na Catalyst 9800 obsługującym 2 000 AP?',
          a: 'B1-B2: Włącz radioactive trace na kontrolerze filtrowany po MAC wyłącznie dla tego jednego laptopa. Senior Detail: Nigdy nie uruchamiaj globalnych debugów Wi-Fi. Użyj **C9800 Radioactive Trace** (`debug wireless mac <MAC> internal`) lub GUI Troubleshooting Capture, odtwórz połączenie/roaming, odczytaj dokładny etap błędu EAP/DHCP/LISP i natychmiast wyczyść filtr.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Szybka diagnostyka czarnej dziury w Fabric Wireless',
        objectives: [
          'Oddzielić zdrowie CAPWAP control od VXLAN data',
          'Wykryć dryf RLOC AP między 2 przełącznikami Edge'
        ],
        steps: [
          'Przy założeniu, że AP-B2-F3 jest fizycznie wpięty do Edge-2 (`10.100.0.12`), a WLC zgłasza RLOC `10.100.0.11`, narysuj dokładną ścieżkę czarnej dziury dla ruchu powrotnego klienta.',
          'Wymień 4 komendy CLI (2 na WLC, 2 na Edge-2) potwierdzające dryf.',
          'Wyjaśnij, dlaczego restart WLC byłby błędnym działaniem w porównaniu z poprawką/restartem portu AP.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. sda5c4-ops-underlay-mtu-qos-drops
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-underlay-mtu-qos-drops',
    {
      title: 'Діагностика MTU/фрагментації та втрат QoS в Underlay SD-Access',
      designBrief:
        'Діагностуйте непомітні скидання jumbo-кадрів MTU (оверхед VXLAN-GPO + опціональний MACsec), чорні діри PMTUD ICMP, збої копіювання DSCP inner-to-outer та втрати в чергах QoS ASIC від мікровсплесків на лінках underlay SD-Access.',
      overview:
        'Overlay-тунелі карають за недбалу інженерію Layer 1/2. **VXLAN-GPO додає 50 байтів** зовнішньої інкапсуляції (зовнішній IPv4 20 + UDP 8 + VXLAN-GPO 8 + внутрішній Eth 14; +4 байти з 802.1Q; +32 байти при MACsec hop-by-hop). **Один порт underlay зі стандартним MTU 1500** спричиняє класичні збої «ping працює, HTTPS/SMB/Kerberos зависають». Тим часом хибне **збереження DSCP або черги QoS** викликають джиттер голосу та скидання керування LISP/BFD під час пікових бекапів.',
      keyConcepts: [
        {
          term: 'Точна математика інкапсуляції (чому саме 9100?)',
          detail: 'Стандартний внутрішній IP-пакет 1500 байтів перетворюється на **1550–1586 байтів** у дроті всередині VXLAN-GPO (із VLAN/MACsec). Cisco стандартизує **underlay `system mtu 9100`** (або MTU інтерфейсу >= 9100), щоб як стандартні кадри 1500 байтів, так і jumbo-кадри кінцевих точок (~9000 байтів) проходили **без фрагментації** через кожен хоп Edge, Intermediate та Border.'
        },
        {
          term: 'Копіювання DSCP inner-to-outer (довіра QoS)',
          detail: 'Під час інкапсуляції VXLAN на Fabric Edge **внутрішній DSCP клієнта (наприклад, EF 46 для голосу, AF41 для відео)** має чисто копіюватися у **зовнішній заголовок IP underlay**, щоб Intermediate-комутатори коректно пріоритизували трафік реального часу та **протоколи control plane (IS-IS, BFD, LISP CS6)** — ніколи не перемарковуйте все сліпо у `BE (0)`.'
        },
        {
          term: 'Втрати tail-drop від мікровсплесків у спільних буферах',
          detail: 'Навіть коли середнє завантаження лінка становить 30%, зведення 10G→1G або сплески VXLAN переповнюють мілкі буфери доступу/дистрибуції (лічильники ASIC `fed` / `show policy-map interface`), спричиняючи ретрансмісії TCP і рване відео.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виявлення пастки «одного поганого лінка» MTU',
          detail: 'Памʼятайте, що **ECMP приховує невідповідності MTU**: якщо 1 із 2 паралельних аплінків ядра застряг на `MTU 1500` (наприклад, замінений трансивер або комутатор пропустив Day-0 `system mtu 9100`), **50% потоків працюють ідеально, а 50% зависають**! Завжди тестуйте *кожен окремий фізичний лінк*, а не лише Loopback-to-Loopback.'
        },
        {
          title: 'Вихід через Border і MSS Clamping',
          detail: 'Коли трафік залишає SD-Access Border у напрямку **WAN / IPsec / SD-WAN (MTU ~1400–1420)**, застосовуйте **TCP MSS clamping** (`ip tcp adjust-mss 1360` або значення під тунель) на межі WAN/firewall, щоб кінцеві точки ніколи не потрапляли в чорну діру ICMP `Fragmentation Needed`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зміна **`system mtu 9100`** на платформах Catalyst 9300/9500 у деяких релізах/архітектурах вимагає **перезавантаження комутатора** для перепрограмування апаратних буферів — завжди плануйте зміни MTU у вікні обслуговування та заздалегідь перевіряйте `show interfaces | include MTU` на *кожному* аплінку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час тріажу активних втрат QoS знімайте лічильники черг *до* редагування `service-policy`. Розгортайте нові політики QoS через Catalyst Center **Application Policy / Queuing** спершу на одній канарковій шафі, щоб голос EF і контроль CS6 лишалися захищеними.'
        }
      ],
      cliTitles: [
        'Аудит MTU underlay та перевірка DF-bit по кожному лінку (Simulated evidence)',
        'Лічильники втрат у чергах QoS, довіри DSCP та буферів ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mtu` повертає `9100`, jumbo ping із DF-bit проходять на кожному паралельному P2P-лінку без прапорців `M` (фрагментація/недосяжність), а `show policy-map interface` показує нуль скидань у чергах Priority (EF) та Network Control (CS6).',
      troubleshooting: [
        {
          symptom: 'Приблизно половина користувачів внутрішніх HTTPS-порталів зависає після TLS ClientHello, хоча ICMP ping проходить на 100%',
          causes: [
            'Один лінк ECMP в underlay (або замінений Intermediate-комутатор) повернувся до **MTU 1500**, мовчки скидаючи 1500-байтові TCP-сегменти у VXLAN, що потрапили на цей лінк.',
            'ICMP Type 3 Code 4 (Frag Needed) заблоковано проміжним firewall, створюючи чорну діру PMTUD.'
          ],
          resolution: [
            'Виконайте `ping <peer-p2p-ip> size 9000 df-bit` окремо через **кожен** паралельний аплінк між Edge, Intermediate і Border.',
            'Виправте `system mtu 9100` на проблемному порту/комутаторі (заплануйте reload, якщо вимагає платформа) та перевірте відсутність лічильників giant/drop.'
          ]
        },
        {
          symptom: 'Дзвінки Teams/VoIP періодично перериваються під час резервного копіювання о 09:00, хоча середнє завантаження 10G-аплінків лише 35%',
          causes: [
            'DSCP EF/AF41 скинуто до `0 (BE)` на порту доступу або під час інкапсуляції VXLAN, змішавши голос із чергою масових даних.',
            'Скидання tail-drop від мікровсплесків у буфері виходу на переході 1G/10G.'
          ],
          resolution: [
            'Перевірте `show policy-map interface ... output` на скидання в черзі default/bulk проти priority.',
            'Розгорніть політику **AutoQoS / Catalyst Center Queuing Policy**, яка довіряє DSCP, спрямовуючи EF у сувору пріоритетну чергу та резервуючи смугу для контролю CS6 (IS-IS/BFD/LISP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому лінк із MTU 1500 байтів ламає SD-Access, навіть якщо більшість користувацьких пристроїв надсилає лише 1500-байтові пакети?',
          a: 'B1-B2: Бо SD-Access загортає кожен пакет користувача в додаткові заголовки тунелю, перевищуючи 1500 байтів на магістральних лінках. Senior Detail: **VXLAN-GPO додає ~50 байтів** (зовнішній IP + UDP + VXLAN-GPO + внутрішній Ethernet; ще більше з 802.1Q чи MACsec). Стандартні 1500-байтові TCP-пакети стають 1550+ байтами на дроті underlay — це призводить до тихих скидань або перевантаження CPU фрагментацією, якщо MTU не піднято (стандарт **9100 байтів**).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому один лінк із хибним MTU викликає симптом «зависає 50% сайтів», а не ламає все одразу?',
          a: 'B1-B2: Бо трафік рівномірно балансується між двома аплінками — пакети через справний лінк проходять, а через поганий губляться. Senior Detail: **ECMP хешує за 5-кортежем потоку** між паралельними лінками IS-IS. Якщо один лінк лишився на MTU 1500 після заміни RMA, потоки на ньому гублять великі сегменти TLS/SMB, тоді як інші працюють. Завжди виконуйте **P2P DF-bit ping на кожному лінку**, а не лише між Loopback.',
          difficulty: 'Principal'
        },
        {
          q: 'Який критичний клас трафіку control plane ніколи не має голодувати через масовий трафік у політиці QoS SD-Access?',
          a: 'B1-B2: Службовий мережевий трафік на кшталт keepalive маршрутизації — якщо його відкидати, комутатори втратять сусідів і відключать цілу будівлю. Senior Detail: Гарантуйте виділену смугу/пріоритет для **CS6 (Network Control)**, що переносить **IS-IS, BFD, BGP, LISP і CAPWAP control**, поряд з **EF (46)** для голосу. Втрата hello BFD під час мікровсплесків бекапу запускає каскадну хибну перебудову лінків.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому графіки середнього завантаження інтерфейсу приховують втрати QoS від мікровсплесків?',
          a: 'B1-B2: Бо графіки усереднюють трафік за хвилини, а короткий сплеск переповнює буфер комутатора за мілісекунди. Senior Detail: 5-хвилинний лічильник SNMP на рівні 35% маскує субмілісекундні **сплески** на 100% швидкості порту на точках агрегації. Дивіться **лічильники tail-drop черг** (`show policy-map interface`, `fed` ASIC buffer drops) прямо на апаратному рівні замість сліпої довіри до середніх значень MRTG/SNMP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Точний бюджет оверхеду VXLAN-GPO та аудит MTU по кожному лінку',
        objectives: [
          'Розрахувати точний оверхед у байтах з/без 802.1Q і MACsec',
          'Виявити збій MTU на одному з лінків ECMP'
        ],
        steps: [
          'Обчисліть повний розмір кадру в дроті (включно з L2-заголовками) для 1500-байтового IPv4 TCP-пакета всередині: (a) чистого VXLAN-GPO, (b) VXLAN-GPO + 802.1Q, (c) VXLAN-GPO + 802.1Q + MACsec.',
          'Поясніть, чому самого `ping 10.100.0.1 source Lo0 size 1500 df-bit` недостатньо для виявлення 1 поганого лінка з 2 ECMP.',
          'Складіть 4-класову карту QoS underlay для захисту CS6 (BFD/IS-IS/LISP), EF (Voice), AF41 (Video) та BE (Bulk).'
        ]
      }
    },
    {
      title: 'Diagnostyka MTU/fragmentacji i strat QoS w Underlay SD-Access',
      designBrief:
        'Diagnozuj ciche odrzucenia ramek jumbo MTU (narzut VXLAN-GPO + opcjonalny MACsec), czarne dziury PMTUD ICMP, przerwane kopiowanie DSCP inner-to-outer oraz odrzucenia w kolejkach QoS ASIC spowodowane mikroburstami w underlay SD-Access.',
      overview:
        'Tunele overlay bezlitośnie obnażają zaniedbania w warstwie L1/L2. **VXLAN-GPO dodaje 50 bajtów** narzutu zewnętrznego (zewnętrzny IPv4 20 + UDP 8 + VXLAN-GPO 8 + wewnętrzny Eth 14; +4 bajty z 802.1Q; +32 bajty przy MACsec hop-by-hop). **Jeden port underlay z domyślnym MTU 1500** powoduje klasyczne awarie „ping działa, HTTPS/SMB/Kerberos wiszą”. Z kolei błędne **zachowanie DSCP lub kolejki QoS** wywołują jitter głosu i straty ruchu sterującego LISP/BFD podczas szczytowych backupów.',
      keyConcepts: [
        {
          term: 'Dokładna matematyka enkapsulacji (dlaczego 9100?)',
          detail: 'Standardowy wewnętrzny ładunek IP 1500 bajtów urasta na przewodzie do **1550–1586 bajtów** wewnątrz VXLAN-GPO (z VLAN/MACsec). Cisco standaryzuje **underlay `system mtu 9100`** (lub MTU interfejsu >= 9100), aby zarówno ramki 1500 bajtów, jak i jumbo (~9000 bajtów) przechodziły **bez fragmentacji** przez każdy węzeł Edge, Intermediate i Border.'
        },
        {
          term: 'Kopiowanie DSCP inner-to-outer (zaufanie QoS)',
          detail: 'Podczas enkapsulacji VXLAN na Fabric Edge **wewnętrzne DSCP klienta (np. EF 46 dla głosu, AF41 dla wideo)** musi czysto kopiować się do **zewnętrznego nagłówka IP underlay**, aby przełączniki Intermediate priorytetyzowały ruch czasu rzeczywistego i **protokoły control plane (IS-IS, BFD, LISP CS6)** — nigdy nie zeruj ślepo do `BE (0)`.'
        },
        {
          term: 'Odrzucenia tail-drop od mikroburstów we współdzielonych buforach',
          detail: 'Nawet przy średniej utylizacji łącza 30% lejki 10G→1G lub bursty VXLAN przepełniają płytkie bufory dostępu/dystrybucji (dropy ASIC `fed` / `show policy-map interface`), powodując retransmisje TCP i zacinające się wideo.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wykrywanie pułapki „jednego złego łącza” MTU',
          detail: 'Pamiętaj, że **ECMP maskuje niezgodności MTU**: jeśli 1 z 2 równoległych uplinków rdzenia utknął na `MTU 1500` (np. po wymianie switcha bez `system mtu 9100`), **50% przepływów działa idealnie, a 50% wisi**! Zawsze testuj *każde fizyczne łącze osobno*, nie tylko Loopback-to-Loopback.'
        },
        {
          title: 'Wyjście przez Border i MSS Clamping',
          detail: 'Gdy ruch opuszcza SD-Access Border w stronę **WAN / IPsec / SD-WAN (MTU ~1400–1420)**, zastosuj **TCP MSS clamping** (`ip tcp adjust-mss 1360` lub wartość dopasowaną do tunelu) na granicy WAN/firewall, aby hosty nie wpadały w czarną dziurę ICMP `Fragmentation Needed`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zmiana **`system mtu 9100`** na platformach Catalyst 9300/9500 w części wydań wymaga **reloadu przełącznika** do przeprogramowania buforów sprzętowych — zawsze planuj zmiany MTU w oknach serwisowych i sprawdzaj `show interfaces | include MTU` na *każdym* uplinku.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Podczas diagnozy aktywnych dropów QoS sprawdzaj liczniki kolejek *przed* zmianą `service-policy`. Wdrażaj nowe polityki QoS z Catalyst Center **Application Policy / Queuing** najpierw na jednej szafie kanarkowej, chroniąc głos EF i sterowanie CS6.'
        }
      ],
      cliTitles: [
        'Audyt MTU underlay i test DF-bit na każdym łączu (Simulated evidence)',
        'Liczniki strat w kolejkach QoS, zaufania DSCP i buforów ASIC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system mtu` zwraca `9100`, jumbo pingi z DF-bit przechodzą na każdym równoległym łączu P2P bez flag `M` (fragmentacja/nieosiągalność), a `show policy-map interface` raportuje zero odrzuceń w kolejkach Priority (EF) oraz Network Control (CS6).',
      troubleshooting: [
        {
          symptom: 'Około połowa użytkowników wewnętrznych portali HTTPS zawiesza się po TLS ClientHello, podczas gdy ICMP ping przechodzi w 100%',
          causes: [
            'Jedno łącze ECMP w underlay (lub wymieniony switch Intermediate) wróciło do **MTU 1500**, po cichu odrzucając 1500-bajtowe segmenty TCP w VXLAN trafiające na to łącze.',
            'ICMP Type 3 Code 4 (Frag Needed) blokowany przez pośredni firewall, co tworzy czarną dziurę PMTUD.'
          ],
          resolution: [
            'Wykonaj `ping <peer-p2p-ip> size 9000 df-bit` indywidualnie na **każdym** równoległym uplinku między Edge, Intermediate i Border.',
            'Popraw `system mtu 9100` na wadliwym porcie/przełączniku (zaplanuj reload, jeśli wymaga platforma) i sprawdź brak liczników giant/drop.'
          ]
        },
        {
          symptom: 'Połączenia Teams/VoIP przerywają się podczas backupów o 09:00, mimo że uplinki 10G mają średnio tylko 35% obciążenia',
          causes: [
            'DSCP EF/AF41 wyzerowano do `0 (BE)` na porcie dostępowym lub podczas enkapsulacji VXLAN, mieszając głos z kolejką masową.',
            'Odrzucenia tail-drop od mikroburstów w buforze wyjściowym na przejściu 1G/10G.'
          ],
          resolution: [
            'Sprawdź `show policy-map interface ... output` pod kątem strat w kolejce default/bulk vs priority.',
            'Wdróż politykę **AutoQoS / Catalyst Center Queuing Policy**, ufającą DSCP dla ścisłej kolejki priorytetowej EF i rezerwującą pasmo dla CS6 (IS-IS/BFD/LISP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego łącze o MTU 1500 bajtów psuje SD-Access, choć większość urządzeń wysyła pakiety maks. 1500 bajtów?',
          a: 'B1-B2: Ponieważ SD-Access opakowuje każdy pakiet użytkownika w dodatkowe nagłówki tunelu, przekraczając 1500 bajtów na łączach rdzenia. Senior Detail: **VXLAN-GPO dodaje ~50 bajtów** (zewnętrzny IP + UDP + VXLAN-GPO + wewnętrzny Ethernet; jeszcze więcej z 802.1Q lub MACsec). Standardowe segmenty TCP 1500 B stają się na przewodzie underlay ramkami 1550+ B — co wywołuje ciche odrzucenia lub obciążającą CPU fragmentację, jeśli MTU nie zostanie podniesione (standard **9100 bajtów**).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego jedno łącze ze złym MTU daje objaw „wisi 50% stron” zamiast zepsuć wszystko?',
          a: 'B1-B2: Ponieważ ruch rozkłada się równo na dwa uplinki — pakiety trafiające na dobre łącze przechodzą, a na złe giną. Senior Detail: **ECMP haszuje po 5-krotce przepływu** między równoległymi łączami IS-IS. Gdy jedno łącze utknie na MTU 1500 po wymianie RMA, przypisane do niego przepływy tracą duże segmenty TLS/SMB, podczas gdy inne działają. Zawsze wykonuj **testy DF-bit P2P dla każdego łącza**, nie tylko między Loopback.',
          difficulty: 'Principal'
        },
        {
          q: 'Która krytyczna klasa ruchu control plane nie może nigdy głodować przez ruch masowy w polityce QoS SD-Access?',
          a: 'B1-B2: Ruch sterujący sieci, np. keepalive routingu — jego odrzucenie powoduje utratę sąsiadów i odłączenie całego budynku. Senior Detail: Zagwarantuj dedykowane pasmo/priorytet dla **CS6 (Network Control)** przenoszącego **IS-IS, BFD, BGP, LISP i CAPWAP control** obok **EF (46)** dla głosu. Utrata hello BFD w mikroburście backupu wywołuje kaskadową fałszywą rekonwergencję.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wykresy średniej utylizacji interfejsu ukrywają odrzucenia QoS spowodowane mikroburstami?',
          a: 'B1-B2: Ponieważ wykresy uśredniają ruch w minutach, a krótki skok przepełnia bufor przełącznika w milisekundy. Senior Detail: 5-minutowy licznik SNMP 35% maskuje submilisekundowe **skoki** do 100% przepustowości portu w punktach agregacji. Sprawdzaj **liczniki tail-drop kolejek** (`show policy-map interface`, `fed` ASIC buffer drops) bezpośrednio sprzętowo zamiast ufać samym średnim MRTG/SNMP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dokładny budżet narzutu VXLAN-GPO i audyt MTU dla każdego łącza',
        objectives: [
          'Obliczyć dokładny narzut w bajtach z/bez 802.1Q i MACsec',
          'Wykryć niezgodność MTU na pojedynczym łączu ECMP'
        ],
        steps: [
          'Oblicz całkowity rozmiar ramki na przewodzie (z nagłówkami L2) dla 1500-bajtowego pakietu IPv4 TCP wewnątrz: (a) czystego VXLAN-GPO, (b) VXLAN-GPO + 802.1Q, (c) VXLAN-GPO + 802.1Q + MACsec.',
          'Wyjaśnij, dlaczego samo `ping 10.100.0.1 source Lo0 size 1500 df-bit` nie wystarczy do wykrycia 1 wadliwego łącza z 2 ECMP.',
          'Ułóż 4-klasową mapę QoS underlay chroniącą CS6 (BFD/IS-IS/LISP), EF (Voice), AF41 (Video) i BE (Bulk).'
        ]
      }
    }
  );

  // =========================================================================
  // 17. sda5c4-ops-p1-outage-rollback-postmortem
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-p1-outage-rollback-postmortem',
    {
      title: 'Командування P1-збоєм кампусу, критерії відкату та дисципліна Post-Mortem',
      designBrief:
        'Керуйте напруженими P1-інцидентами кампусної фабрики SD-Access за допомогою структурованого Incident Command (IC / Comms / Tech Lead), обʼєктивних таймбоксів відкату, збереження доказів перед відновленням і беззвинувачувальних інженерних post-mortem.',
      overview:
        'Самих технічних знань недостатньо, щоб урятувати **P1-збій кампусу**, який зупиняє 3 000 працівників чи живий завод. Хаос — десять інженерів, що вводять суперечливі команди, керівники, які перебивають тріаж кожні 3 хвилини, і пропущені дедлайни відкату — подвоює MTTR. Principal-інженери запроваджують **дисципліну Incident Command**, виконують **детермінований відкат** замість героїчного дебагу за межами вікна змін і перетворюють кожен збій на **blameless post-mortem** із контрольованими архітектурними діями.',
      keyConcepts: [
        {
          term: 'Поділ 3 ролей Incident Command',
          detail: '**Incident Commander (IC):** контролює темп, таймбокси, дисципліну містка й рішення Go/No-Go про відкат. **Technical Lead:** керує площинами діагностики (одна клавіатура на пристрій, озвучує зміну до натискання Enter). **Communications Lead:** публікує спокійні, фактичні оновлення зацікавленим сторонам кожні **15–30 хвилин** (нуль припущень, точний час наступного апдейту).'
        },
        {
          term: 'Спершу відновлення сервісу, потім першопричина',
          detail: 'Під час активного P1 головна мета — **безпечне відновлення сервісу**, а не доведення теорії в живому продакшені. Збережіть мінімальні летючі докази (знімки `show`, EPC, логи) за 2 хвилини, потім виконайте **найшвидший оборотний відкат**.'
        },
        {
          term: 'Blameless Post-Mortem (5-Whys + системний фікс)',
          detail: 'Протягом 48 годин задокументуйте **точну хронологію UTC**, **тригер проти першопричини**, **чому запобіжники це пропустили** та **призначені дії з власником і датою** (наприклад, *додано pre-change перевірку в CI/SWIM*, *побудовано лабораторне відтворення*) — ніколи не пишіть «інженер має бути уважнішим».'
        }
      ],
      architectureDetails: [
        {
          title: 'Обʼєктивні тригери відкату у вікні змін',
          detail: 'Заздалегідь зафіксуйте критерії відкату *до* кожної ризикової зміни: **(1)** минуло понад 50% вікна обслуговування з невирішеними P1-симптомами; **(2)** перевірка критичного застосунку падає після 15 хвилин діагностики; **(3)** несподіваний вплив за межами оголошеного радіуса (наприклад, сусідня будівля втратила BGP/ISE).'
        },
        {
          title: 'Чек-лист збереження доказів (перед перезавантаженням)',
          detail: 'Перед перезавантаженням збійного комутатора чи WLC зберіть: `show tech-support` (або цільові `show lisp/isis/bgp/access-session`), `show logging`, `dir bootflash:` (crashinfo/core файли) і **точні мітки часу UTC** — інакше Cisco TAC не зможе локалізувати програмний баг.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не дозволяйте **двом інженерам одночасно вносити зміни** на одному Border, CP чи ISE PAN під час P1. Проговорюйте кожну команду вголос («Вимикаю `Te1/1/2` на Border-1 для відкату — підтверджуєте?») і фіксуйте її в чаті містка.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Якщо зміна фабрики порушила стабільність і ви втратили SSH, негайно переходьте на **Out-of-Band (OOB) консоль-сервер** на вузлах Border/CP. Зберігайте друковані/офлайн IP OOB та аварійні локальні облікові дані у затвердженому сховищі паролів.'
        }
      ],
      cliTitles: [
        'Швидкий збір доказів перед перезавантаженням (2-хвилинний бокс) (Simulated evidence)',
        'Шаблон структурованого 15-хвилинного оновлення P1 для керівництва (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): місток працює спокійно та синхронно — летючі докази зберігаються за 2 хвилини до відкату, один оператор виконує повернення змін, а керівництво отримує чіткі фактичні оновлення без спекуляцій кожні 15 хвилин.',
      troubleshooting: [
        {
          symptom: 'Місток розростається до 25 людей, які засипають запитаннями й зупиняють тріаж на 40 хвилин',
          causes: [
            'Немає розділення **Incident Commander (IC)** і **Comms Lead**; Tech Lead змушений відповідати керівникам під час дебагу.'
          ],
          resolution: [
            'Негайно розділіть канали: створіть **тиху технічну кімнату/чат** для 3–4 інженерів, а керівників оновлюйте в окремому статусному каналі кожні 15 хвилин.',
            'IC підтримує правило одного спікера та зупиняє спекулятивні відступи.'
          ]
        },
        {
          symptom: 'Схожий P1-збій повторюється через три місяці, бо команда звинуватила людську помилку замість виправити систему',
          causes: [
            'Post-mortem закрили слабким пунктом («нагадати інженерам перевіряти конфіг») замість технічних запобіжників.'
          ],
          resolution: [
            'Перетворюйте кожну людську помилку на **машинну перевірку**: скрипти pre-flight diff, валідацію шаблонів Catalyst Center, гейт peer-review або вимогу канаркової шафи.',
            'Відстежуйте кожну дію post-mortem до закриття з власником і дедлайном у беклозі інженерії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як тримати напружений P1-місток спокійним і швидким, коли на дзвінок заходять керівники?',
          a: 'B1-B2: Розділіть ролі, щоб одна людина вела комунікацію й оновлення, поки інженери тихо зосереджені на відновленні мережі. Senior Detail: Застосовуйте **3-рольовий Incident Command**: **IC** тримає таймбокси й повноваження відкату, **Comms Lead** публікує стислі фактичні оновлення кожні 15 хвилин (Вплив / Обсяг / Дія / Наступний апдейт), а **Tech Lead** забезпечує правило однієї клавіатури на пристрій за 5-площинним чек-листом.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли потрібно припинити діагностику невдалої зміни й запустити негайний відкат?',
          a: 'B1-B2: Щойно ви вийшли за заздалегідь узгоджений ліміт часу або бачите шкоду за межами запланованої будівлі — не ризикуйте часом роботи користувачів. Senior Detail: Визначайте **жорсткі тригери відкату до початку зміни** (>50% вікна витрачено, критичний застосунок падає >15 хв, несподіваний вплив на інші сайти). Спершу відновіть сервіс, а лабораторну копію розбирайте потім.',
          difficulty: 'Senior'
        },
        {
          q: 'Які докази слід зберегти за 2 хвилини до перезавантаження зламаного комутатора?',
          a: 'B1-B2: Журнали, стан маршрутизації/сусідів, завантаження CPU та будь-які файли збою для подальшого аналізу справжнього бага. Senior Detail: Збережіть час UTC, `show logging`, зведення `show isis/bgp/lisp`, лічильники CPU/ASIC drops і файли crashinfo/core з `dir bootflash:`. Сліпий reload стирає першопричину й залишає весь парк вразливим до повторення бага.',
          difficulty: 'Senior'
        },
        {
          q: 'Що робить post-mortem справді «беззвинувачувальним» (blameless), але водночас відповідальним?',
          a: 'B1-B2: Зосередьтеся на тому, чому процес дозволив помилці стати збоєм, а не на покаранні людини, та призначте реальних відповідальних за виправлення процесу. Senior Detail: Питайте, **якого запобіжника забракло системі** (відсутній dry-run diff, відсутнє peer review, недокументований CLI-дрейф, пропуск канаркової хвилі), і вимагайте суворої відповідальності за **виконання датованих інженерних дій**.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Настільна симуляція P1-збою SD-Access',
        objectives: [
          'Відпрацювати взаємодію IC / Tech Lead / Comms Lead',
          'Виконати відкат за таймбоксом під тиском'
        ],
        steps: [
          'Проведіть 20-хвилинний сценарій: правка prefix-list на Border-1 відрізає DC ERP для 1 200 користувачів о 09:15 UTC.',
          'Підготуйте два реалістичні оновлення для керівництва (09:20 UTC початкове, 09:35 UTC після перевірки відкату).',
          'Напишіть стислий blameless post-mortem із 3 системними запобіжниками, які назавжди унеможливлять повторення.'
        ]
      }
    },
    {
      title: 'Dowodzenie awarią P1 kampusu, kryteria rollbacku i dyscyplina Post-Mortem',
      designBrief:
        'Prowadź krytyczne awarie P1 fabricu kampusowego SD-Access z użyciem ustrukturyzowanego Incident Command (IC / Comms / Tech Lead), obiektywnych limitów czasu rollbacku, zabezpieczania dowodów przed odtworzeniem oraz inżynierskich post-mortem bez szukania winnych.',
      overview:
        'Sama wiedza techniczna nie uratuje **awarii P1 kampusu** obejmującej 3 000 pracowników czy pracującą fabrykę. Chaos — dziesięciu inżynierów wpisujących sprzeczne komendy, menedżerowie przerywający triaż co 3 minuty i przekroczone terminy rollbacku — podwaja MTTR. Inżynierowie Principal wprowadzają **dyscyplinę Incident Command**, uruchamiają **deterministyczne rollbacki** zamiast heroicznego debugowania po czasie okna zmian i zamieniają każdą awarię w **blameless post-mortem** z przypisanymi zadaniami systemowymi.',
      keyConcepts: [
        {
          term: 'Podział 3 ról Incident Command',
          detail: '**Incident Commander (IC):** kontroluje tempo, limity czasu, dyscyplinę mostka i decyzję Go/No-Go o rollbacku. **Technical Lead:** kieruje płaszczyznami diagnostyki (jedna klawiatura na urządzenie, ogłasza zmianę przed wciśnięciem Enter). **Communications Lead:** publikuje spokojne, oparte na faktach komunikaty co **15–30 minut** (zero spekulacji, dokładna godzina kolejnej aktualizacji).'
        },
        {
          term: 'Najpierw przywrócenie usługi, potem przyczyna źródłowa',
          detail: 'Podczas aktywnego P1 głównym celem jest **bezpieczne przywrócenie działania**, nie udowadnianie teorii na żywej produkcji. Zbierz minimum ulotnych dowodów (zrzuty `show`, EPC, logi) w ciągu 2 minut, a następnie wykonaj **najszybszy odwracalny rollback**.'
        },
        {
          term: 'Blameless Post-Mortem (5-Whys + naprawa systemowa)',
          detail: 'W ciągu 48 godzin udokumentuj **dokładną oś czasu UTC**, **wyzwalacz vs przyczynę źródłową**, **dlaczego zabezpieczenia zawiodły** oraz **zadania z właścicielem i terminem** (np. *test pre-change w CI/SWIM*, *odtworzenie w labie*) — nigdy „inżynier ma bardziej uważać”.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obiektywne wyzwalacze rollbacku w oknie zmian',
          detail: 'Zdefiniuj progi rollbacku *przed* każdą ryzykowną zmianą: **(1)** upłynęło ponad 50% okna serwisowego z nierozwiązanymi objawami P1; **(2)** test krytycznej aplikacji nie przechodzi po 15 minutach diagnostyki; **(3)** nieoczekiwany wpływ poza deklarowanym zakresem (np. sąsiedni budynek stracił BGP/ISE).'
        },
        {
          title: 'Lista kontrolna zabezpieczania dowodów (przed restartem)',
          detail: 'Przed restartem wadliwego przełącznika lub WLC zapisz: `show tech-support` (lub zawężone `show lisp/isis/bgp/access-session`), `show logging`, `dir bootflash:` (pliki crashinfo/core) oraz **dokładne znaczniki czasu UTC** — inaczej Cisco TAC nie namierzy błędu oprogramowania.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie pozwalaj **dwóm inżynierom wprowadzać zmian jednocześnie** na tym samym Border, CP lub ISE PAN podczas P1. Wypowiadaj każdą komendę na głos („Wyłączam `Te1/1/2` na Border-1 dla rollbacku — potwierdzacie?”) i zapisuj ją na czacie mostka.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Jeśli zmiana w fabricu wywoła niestabilność i utracisz SSH, natychmiast przełącz się na **serwer konsolowy Out-of-Band (OOB)** dla węzłów Border/CP. Utrzymuj wydrukowane/offline adresy IP OOB i awaryjne lokalne poświadczenia w zatwierdzonym sejfie haseł.'
        }
      ],
      cliTitles: [
        'Szybkie zebranie dowodów przed restartem (limit 2 minut) (Simulated evidence)',
        'Szablon 15-minutowej aktualizacji P1 dla kierownictwa (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): mostek działa spokojnie i synchronicznie — ulotne dowody zapisują się w 2 minuty przed rollbackiem, jeden operator cofa zmianę, a kierownictwo co 15 minut otrzymuje klarowne aktualizacje bez spekulacji.',
      troubleshooting: [
        {
          symptom: 'Mostek P1 puchnie do 25 osób zadających pytania, paraliżując triaż techniczny na 40 minut',
          causes: [
            'Brak rozdziału ról **Incident Commander (IC)** i **Comms Lead**; Tech Lead zmuszony odpowiadać zarządowi w trakcie debugowania.'
          ],
          resolution: [
            'Natychmiast rozdziel kanały: otwórz **cichy pokój techniczny** dla 3–4 inżynierów, a interesariuszy informuj w osobnym kanale statusowym co 15 minut.',
            'IC pilnuje zasady jednego mówcy i ucina spekulacje.'
          ]
        },
        {
          symptom: 'Podobna awaria P1 wraca po trzech miesiącach, ponieważ zespół obwinił błąd człowieka zamiast naprawić system',
          causes: [
            'Post-mortem zamknięto słabym działaniem („przypomnieć inżynierom o sprawdzaniu konfiguracji”) zamiast technicznych barier.'
          ],
          resolution: [
            'Zamieniaj każdy ludzki błąd w **kontrolę automatyczną**: skrypty pre-flight diff, walidację szablonów Catalyst Center, bramkę peer-review lub obowiązkową szafę kanarkową.',
            'Śledź każde działanie z post-mortem do zamknięcia z właścicielem i datą w backlogu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak utrzymujesz stresujący mostek P1 w spokoju i tempie, gdy dołącza kierownictwo?',
          a: 'B1-B2: Rozdziel role tak, by jedna osoba zajmowała się komunikacją, a inżynierowie mogli spokojnie naprawiać sieć. Senior Detail: Stosuj **3-rolny Incident Command**: **IC** pilnuje czasu i decyzji o rollbacku, **Comms Lead** wysyła zwięzłe faktyczne komunikaty co 15 minut (Wpływ / Zakres / Działanie / Następna aktualizacja), a **Tech Lead** trzyma jedną klawiaturę na urządzenie zgodnie z 5-płaszczyznową listą.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy należy przerwać diagnostykę nieudanej zmiany i uruchomić natychmiastowy rollback?',
          a: 'B1-B2: Jak tylko osiągniesz wcześniej uzgodniony limit czasu lub zobaczysz szkody poza planowanym budynkiem — nie ryzykuj przestojem użytkowników. Senior Detail: Ustal **twarde wyzwalacze rollbacku przed zmianą** (>50% okna zużyte, krytyczna aplikacja nie działa po 15 min, nieplanowany wpływ na inne lokalizacje). Najpierw przywróć usługę, potem analizuj kopię w labie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dowody należy zabezpieczyć w 2 minuty przed restartem wadliwego przełącznika?',
          a: 'B1-B2: Logi, stany routingu/sąsiadów, użycie CPU oraz wszelkie pliki zrzutów awarii, aby później znaleźć prawdziwy błąd. Senior Detail: Zapisz czas UTC, `show logging`, podsumowania `show isis/bgp/lisp`, dropy CPU/ASIC oraz pliki crashinfo/core z `dir bootflash:`. Ślepy reload kasuje przyczynę źródłową i wystawia resztę sieci na powtórkę.',
          difficulty: 'Senior'
        },
        {
          q: 'Co sprawia, że post-mortem jest naprawdę „blameless” (bez obwiniania), a jednocześnie zapewnia odpowiedzialność?',
          a: 'B1-B2: Skup się na tym, dlaczego proces pozwolił błędowi wywołać awarię zamiast karać osobę, a potem wyznacz realnych właścicieli poprawy procesu. Senior Detail: Pytaj, **jakiego zabezpieczenia zabrakło systemowi** (brak dry-run diff, brak peer review, nieudokumentowany dryf CLI, brak fali kanarkowej) i egzekwuj **terminową realizację inżynierskich działań naprawczych**.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja stołowa awarii P1 SD-Access',
        objectives: [
          'Przećwiczyć przekazania ról IC / Tech Lead / Comms Lead',
          'Wykonać rollback pod presją limitu czasu'
        ],
        steps: [
          'Przeprowadź 20-minutowy scenariusz: edycja prefix-list na Border-1 odcina DC ERP dla 1 200 użytkowników o 09:15 UTC.',
          'Przygotuj dwie realistyczne aktualizacje dla interesariuszy (09:20 UTC wstępna, 09:35 UTC po weryfikacji rollbacku).',
          'Napisz zwięzły blameless post-mortem z 3 zabezpieczeniami systemowymi na stałe eliminującymi powtórkę.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. sda5c4-ops-interview-when-not-sda
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-interview-when-not-sda',
    {
      title: 'Захист на співбесіді Senior/Principal: як обґрунтувати, коли НЕ варто впроваджувати SD-Access',
      designBrief:
        'Продемонструйте вендор-нейтральну архітектурну зрілість на співбесідах Senior/Principal, переконливо аргументуючи, коли Cisco SD-Access є ХИБНИМ вибором — і чесно пропонуючи кількісно обґрунтовані альтернативи (Classic Routed Access, EVPN-VXLAN, FlexConnect, Zero-Trust Overlay).',
      overview:
        'Будь-хто може завчити маркетингові слайди Cisco про те, що SD-Access вирішує всі проблеми кампусу. Що миттєво відрізняє **Principal-архітектора** від продавця на технічній співбесіді — це **вміння сказати НІ**. Рекомендація класичного L3 routed access, мультивендорного EVPN-VXLAN або FlexConnect там, де SD-Access додає невиправдану **вартість, операційну крихкість чи вендор-локін**, доводить справжнє старшинство.',
      keyConcepts: [
        {
          term: 'Невідповідність масштабу та складності (<500 портів / проста експлуатація)',
          detail: 'Малі офіси, стартапи чи прості регіональні вузли рідко виправдовують **CapEx/OpEx кластера Catalyst Center + ISE HA + ліцензій DNA Advantage + спеціального навчання персоналу**. Класичний L3 routed access (з опціональними IBNS 2.0 + dACL) виграє за TCO і MTTR.'
        },
        {
          term: 'Мультивендорна реальність комутації',
          detail: 'SD-Access — це **фундаментально екосистема Cisco Catalyst 9000 + Catalyst Center + ISE**. Якщо після M&A доводиться поєднувати комутатори доступу **Arista, Juniper, Aruba та Fortinet** на кожному сайті, **стандартизований BGP EVPN-VXLAN** (RFC 7432/8365) або мікросегментація на firewall переважають пропрієтарний LISP/VXLAN-GPO.'
        },
        {
          term: 'Слабкий NOC / висока плинність / нестабільний WAN',
          detail: 'IT-команда з 2 осіб, що обслуговує 30 малих складів через посередній WAN, не зможе безпечно супроводжувати 5-площинні overlay SD-Access. Прості **FlexConnect Wi-Fi + VLAN/firewall-сегментація** роблять MTTR передбачуваним.'
        }
      ],
      architectureDetails: [
        {
          title: '5 червоних прапорців: «НЕ розгортайте SD-Access тут»',
          detail: '1) **Наявне залізо <30% Catalyst 9000** без бюджету на заміну. 2) **Немає готовності розвивати ISE + 802.1X/MAB** (без ідентичності SD-Access втрачає половину цінності!). 3) **Немає бюджету на HA/DR Catalyst Center і щорічне навчання**. 4) **Суворі вендор-нейтральні RFP**, що забороняють LISP/локін Cisco. 5) **Віддалені сайти з потребою в автономній виживаності при збоях WAN**.'
        },
        {
          title: 'Як конструктивно озвучити «ні» керівництву',
          detail: 'Ніколи не кажіть «SD-Access поганий». Кажіть: *«SD-Access чудовий для наших 3 великих кампусів Catalyst 9000 із динамічною дротовою/бездротовою сегментацією; однак для 25 малих змішаних складів **класичний L3/FlexConnect + локальний NGFW** знижує 5-річний TCO приблизно на 40% і зменшує операційні ризики».*'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Впровадження SD-Access **без** увімкнення **802.1X/MAB/SGT** перетворює дорогу автоматизовану zero-trust фабрику на надто складну заміну Layer 2 — ви платите повну ціну складності, отримуючи майже нульову вигоду для безпеки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'В Architecture Decision Records (ADR) завжди подавайте **щонайменше 3 оцінені варіанти** (покращений статус-кво, стандартизована альтернатива, повний SD-Access), щоб рішення керівництва переживали зміну персоналу й аудити.'
        }
      ],
      cliTitles: [
        'Скрипт-чекліст доцільності ADR (якісна рубрика воріт) (Simulated evidence)',
        'Порівняння альтернативи: класичний Routed Access + база IBNS 2.0 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): демонстрація 5-критеріальної рубрики ADR поруч із конкретною альтернативою Classic Routed Access + dACL показує інтервʼюерам дисципліновану бізнес-орієнтовану інженерію замість сліпого просування продукту.',
      comparisonTable: {
        title: 'Коли виграє SD-Access, а коли — альтернативи',
        headers: ['Корпоративний сценарій', 'Рекомендована архітектура', 'Головна причина'],
        rows: [
          ['HQ Cisco на 3 000+ користувачів + єдині SGT Wi-Fi', 'Cisco SD-Access', 'Повна автоматизація + мобільність + inline SGT'],
          ['Мультивендорний кампус (Arista + Juniper + Cisco)', 'BGP EVPN-VXLAN', 'Відкрита сумісність RFC 7432/8365'],
          ['Офіс на 200 портів, IT із 2 осіб, мінімум переїздів', 'Класичний L3 Routed Access + dACL', 'Мінімальний TCO, швидкий CLI-тріаж, без локіну'],
          ['Віддалений склад на 40 осіб, слабкий WAN', 'FlexConnect + локальний Firewall', 'Автономна виживаність Wi-Fi'],
          ['Старий парк 2960-X, нуль бюджету на заміну', 'Залишити L2/L3 + спершу ISE NAC', 'Не навʼязувати непідтримуваний overlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кандидат звучить як брошура Cisco і валиться на уточнювальних питаннях Principal про локін і TCO',
          causes: [
            'Вивчив лише переваги без контраргументів щодо ціни, ліцензування, експлуатації та мультивендорності.'
          ],
          resolution: [
            'Тренуйте шаблон відповіді **«2 плюси + 2 чесні ризики + 1 альтернатива»** на кожному архітектурному питанні.',
            'Називайте конкретні компроміси: вартість HA Catalyst Center, цикл продовжень DNA, зміщення 5-площинного MTTR і вендор-локін.'
          ]
        },
        {
          symptom: 'Підприємство розгортає SD-Access, але залишає всі порти в Open Mode з однією гігантською плоскою VN',
          causes: [
            'Придбали фабрику до побудови **зрілості ISE/NAC/ідентичності** та згоди стейкхолдерів на сегментацію.'
          ],
          resolution: [
            'Призупиніть розширення на нові сайти; спершу запустіть цільовий **пілот видимості ISE + профілювання + VN/SGT**, щоб бізнес-цінність відповідала складності фабрики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Назвіть три конкретні ситуації, у яких ви відмовитеся рекомендувати Cisco SD-Access.',
          a: 'B1-B2: Малі прості сайти, змішані мультивендорні мережі та команди без бюджету чи навчання для додаткових серверів і ліцензій. Senior Detail: (1) **Малі сайти (<500 портів)** із плоскою сегментацією, де L3 routed access + dACL виграє за TCO; (2) **обовʼязкові мультивендорні парки**, де відкритий **BGP EVPN-VXLAN** знімає локін; (3) **низька зрілість Ops / відсутність готовності ISE**, де 5-площинний overlay лише підвищує MTTR без цінності zero-trust.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо підприємство ще не готове до SD-Access, яка проміжна інвестиція дасть найшвидший ROI безпеки?',
          a: 'B1-B2: Спершу наведіть лад у маршрутизації та впровадьте контроль доступу (ISE) перед купівлею всієї фабрики. Senior Detail: Переведіть шафи на **класичний L3 routed access** (усунувши розтягнуті VLAN/STP) і запустіть **ISE 802.1X/MAB + профілювання + dACL**. Коли видимість активів і зрілість ідентичності зміцніють, перехід на SD-Access (або EVPN) стане еволюційним кроком замість ризикового стрибка.',
          difficulty: 'Principal'
        },
        {
          q: 'Як чесно порівняти Cisco SD-Access і стандартизований BGP EVPN-VXLAN для кампусу?',
          a: 'B1-B2: SD-Access більше автоматизує «з коробки» у чисто Cisco-мережі, а EVPN працює між різними виробниками комутаторів. Senior Detail: **SD-Access** дає тісно інтегровані кампусні процеси Day-0/Day-2 (LAN Auto, Fabric Wireless, Assurance, матриця SGT TrustSec) у стеку Catalyst 9000 + CatC + ISE — ціною **екосистемного локіну**. **EVPN-VXLAN** (RFC 7432/8365) виграє у відкритості та спільних навичках ЦОД+кампус, хоча автоматизація Wi-Fi/NAC потребує більше інтеграції.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку найбільшу приховану статтю TCO керівники пропускають, схвалюючи бізнес-кейс SD-Access?',
          a: 'B1-B2: Навчання команди, резервні контролери та постійні підписки на ПЗ — а не лише саме «залізо». Senior Detail: Кошторис першого року приховує **5–7-річні продовження DNA Advantage**, **3-вузлові кластери HA + DR Catalyst Center**, **масштабування виділених ISE PSN**, **апгрейд оптики/MTU** та **витрати на навчання й паралельну роботу під час міграції**. Озвучуйте це чесно на старті для довгострокової довіри.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Односторінковий виконавчий ADR із відмовою від SD-Access для складів Tier-3',
        objectives: [
          'Нейтрально обґрунтувати гібридний корпоративний стандарт',
          'Захистити бюджет та операційну надійність'
        ],
        steps: [
          'Напишіть ADR для компанії з 3 HQ-кампусами (Cisco C9k) і 30 малими мультивендорними складами (по 100 портів).',
          'Оцініть Варіант A (SD-Access всюди), Варіант B (гібрид: SD-Access HQ + FlexConnect/L3 склади) і Варіант C (EVPN всюди) за вартістю, ризиком, безпекою, навичками та локіном.',
          'Додайте явний 2-річний тригер перегляду, який пояснює, що може змінити це рішення.'
        ]
      }
    },
    {
      title: 'Obrona na rozmowie Senior/Principal: kiedy NIE wdrażać SD-Access',
      designBrief:
        'Pokaż neutralną wobec dostawcy dojrzałość architektoniczną podczas rozmów Senior/Principal, przekonująco argumentując, kiedy Cisco SD-Access jest ZŁYM wyborem — i uczciwie przedstawiając alternatywy (Classic Routed Access, EVPN-VXLAN, FlexConnect, Zero-Trust Overlay).',
      overview:
        'Każdy potrafi wyrecytować slajdy marketingowe Cisco głoszące, że SD-Access rozwiązuje każdy problem kampusu. Tym, co od razu odróżnia **Principal Architecta** od sprzedawcy, jest **umiejętność powiedzenia NIE**. Rekomendacja klasycznego L3 routed access, wielowendorowego EVPN-VXLAN albo FlexConnect tam, gdzie SD-Access dodaje nieuzasadnione **koszty, kruchość operacyjną czy lock-in**, dowodzi dojrzałego osądu inżynierskiego.',
      keyConcepts: [
        {
          term: 'Niedopasowanie skali i złożoności (<500 portów / proste operacje)',
          detail: 'Małe biura, startupy lub proste oddziały rzadko uzasadniają **CapEx/OpEx klastra Catalyst Center + ISE HA + licencji DNA Advantage + specjalistycznych szkoleń**. Klasyczny L3 routed access (opcjonalnie z IBNS 2.0 + dACL) wygrywa pod względem TCO i MTTR.'
        },
        {
          term: 'Rzeczywistość multivendor w przełącznikach',
          detail: 'SD-Access to **fundamentalnie ekosystem Cisco Catalyst 9000 + Catalyst Center + ISE**. Jeśli po fuzjach musisz mieszać przełączniki dostępowe **Arista, Juniper, Aruba i Fortinet** w każdej lokalizacji, **otwarty standard BGP EVPN-VXLAN** (RFC 7432/8365) albo mikrosegmentacja na firewallu przeważają własnościowy LISP/VXLAN-GPO.'
        },
        {
          term: 'Niska dojrzałość NOC / rotacja / słaby WAN',
          detail: 'Dwuosobowy zespół IT obsługujący 30 małych magazynów po niestabilnym WAN nie utrzyma bezpiecznie 5-płaszczyznowego overlay SD-Access. Proste **FlexConnect Wi-Fi + segmentacja VLAN/firewall** dają przewidywalny MTTR.'
        }
      ],
      architectureDetails: [
        {
          title: '5 czerwonych flag: „NIE wdrażaj tu SD-Access”',
          detail: '1) **Obecny sprzęt <30% Catalyst 9000** bez budżetu na wymianę. 2) **Brak gotowości na ISE + 802.1X/MAB** (bez tożsamości SD-Access traci połowę sensu!). 3) **Brak budżetu na HA/DR Catalyst Center i coroczne szkolenia**. 4) **Ścisłe przetargi vendor-neutral** zakazujące LISP/lock-inu Cisco. 5) **Zdalne lokalizacje wymagające autonomicznego działania przy awariach WAN**.'
        },
        {
          title: 'Jak konstruktywnie powiedzieć „nie” zarządowi',
          detail: 'Nigdy nie mów „SD-Access jest zły”. Powiedz: *„SD-Access jest świetny dla naszych 3 dużych kampusów Catalyst 9000 wymagających dynamicznej segmentacji; jednak w 25 małych mieszanych magazynach **klasyczny L3/FlexConnect + lokalny NGFW** obniża 5-letnie TCO o ~40% i zmniejsza ryzyko operacyjne”.*'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Wdrożenie SD-Access **bez** uruchomienia **802.1X/MAB/SGT** zmienia drogą zautomatyzowaną sieć zero-trust w przekomplikowany zamiennik Layer 2 — płacisz pełną cenę złożoności, zyskując prawie zero bezpieczeństwa.'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'W dokumentach Architecture Decision Record (ADR) zawsze oceniaj **co najmniej 3 opcje** (ulepszony stan obecny, otwarty standard alternatywny, pełny SD-Access), aby decyzje przetrwały rotację kadr i audyty.'
        }
      ],
      cliTitles: [
        'Lista kontrolna wykonalności ADR (jakościowa macierz bramek) (Simulated evidence)',
        'Porównanie alternatywy: klasyczny Routed Access + baza IBNS 2.0 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przedstawienie 5-bramkowej rubryki ADR obok konkretnej alternatywy Classic Routed Access + dACL pokazuje rekruterom zdyscyplinowaną, biznesową inżynierię zamiast ślepej promocji produktu.',
      comparisonTable: {
        title: 'Kiedy wygrywa SD-Access, a kiedy alternatywy',
        headers: ['Scenariusz firmowy', 'Zalecana architektura', 'Główny powód'],
        rows: [
          ['HQ Cisco na 3 000+ użytkowników + jednolite SGT Wi-Fi', 'Cisco SD-Access', 'Pełna automatyzacja + mobilność + inline SGT'],
          ['Kampus multivendor (Arista + Juniper + Cisco)', 'BGP EVPN-VXLAN', 'Otwarta interoperacyjność RFC 7432/8365'],
          ['Biuro 200 portów, IT 2 osoby, mało zmian', 'Klasyczny L3 Routed Access + dACL', 'Najniższe TCO, szybki triaż CLI, brak lock-in'],
          ['Zdalny magazyn 40 osób, słaby WAN', 'FlexConnect + lokalny Firewall', 'Autonomiczna przeżywalność Wi-Fi'],
          ['Flota starych 2960-X, zero budżetu na wymianę', 'Zostawić L2/L3 + najpierw ISE NAC', 'Nie wymuszać niewspieranego overlay']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kandydat brzmi jak broszura Cisco i wykłada się na pytaniach Principal o lock-in i TCO',
          causes: [
            'Nauczył się samych zalet bez kontrargumentów dotyczących kosztów, licencji, utrzymania i multivendor.'
          ],
          resolution: [
            'Ćwicz schemat odpowiedzi **„2 zalety + 2 uczciwe ryzyka + 1 alternatywa”** dla każdego pytania architektonicznego.',
            'Przytaczaj konkretne kompromisy: koszt HA Catalyst Center, cykl odnowień DNA, przesunięcie 5-płaszczyznowego MTTR oraz lock-in.'
          ]
        },
        {
          symptom: 'Firma wdraża SD-Access, lecz zostawia wszystkie porty w Open Mode z jedną wielką płaską VN',
          causes: [
            'Kupiono fabric przed zbudowaniem **dojrzałości ISE/NAC/tożsamości** oraz poparcia biznesu dla segmentacji.'
          ],
          resolution: [
            'Wstrzymaj rozszerzanie na kolejne lokalizacje; najpierw przeprowadź **pilotaż widoczności ISE + profilowania + VN/SGT**, aby wartość biznesowa dorównała złożoności.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Podaj trzy konkretne sytuacje, w których odmówiłbyś rekomendacji Cisco SD-Access.',
          a: 'B1-B2: Małe proste lokalizacje, sieci mieszane wielu dostawców oraz zespoły bez budżetu lub szkoleń na dodatkowe serwery i licencje. Senior Detail: (1) **Małe lokalizacje (<500 portów)** z płaską segmentacją, gdzie wygrywa TCO L3 routed access + dACL; (2) **obowiązkowo multivendorowe środowiska**, gdzie otwarty **BGP EVPN-VXLAN** chroni przed lock-inem; (3) **niska dojrzałość Ops / brak gotowości ISE**, gdzie 5-płaszczyznowy overlay zwiększa MTTR bez realnego zero-trust.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli organizacja nie jest jeszcze gotowa na SD-Access, jaka inwestycja przejściowa da najszybszy zwrot w bezpieczeństwie?',
          a: 'B1-B2: Najpierw uporządkuj routing i wdróż kontrolę dostępu (ISE), zanim kupisz cały fabric. Senior Detail: Przenieś szafy na **klasyczny L3 routed access** (likwidując rozciągnięte VLAN-y/STP) i uruchom **ISE 802.1X/MAB + profilowanie + dACL**. Gdy widoczność zasobów i dojrzałość tożsamości okrzepną, wejście w SD-Access (lub EVPN) stanie się ewolucją zamiast ryzykownego skoku.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak uczciwie porównać Cisco SD-Access ze standardem BGP EVPN-VXLAN dla kampusu?',
          a: 'B1-B2: SD-Access automatyzuje więcej od razu w środowisku w pełni Cisco, podczas gdy EVPN działa między różnymi producentami. Senior Detail: **SD-Access** dostarcza spójne procesy kampusowe Day-0/Day-2 (LAN Auto, Fabric Wireless, Assurance, macierz SGT TrustSec) w ekosystemie Catalyst 9000 + CatC + ISE — kosztem **lock-inu**. **EVPN-VXLAN** (RFC 7432/8365) wygrywa otwartością i wspólnymi kompetencjami DC+Kampus, lecz automatyzacja Wi-Fi/NAC wymaga więcej integracji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka największa ukryta pozycja TCO umyka zarządowi przy zatwierdzaniu biznesplanu SD-Access?',
          a: 'B1-B2: Szkolenie zespołu, redundantne kontrolery i ciągłe subskrypcje oprogramowania — nie sam koszt sprzętu. Senior Detail: Wycena pierwszego roku ukrywa **5–7-letnie odnowienia DNA Advantage**, **3-węzłowe klastry HA + DR Catalyst Center**, **skalowanie dedykowanych ISE PSN**, **wymiany optyki/MTU** oraz **koszty szkoleń i podwójnej pracy podczas migracji**. Ujawnij je uczciwie od początku, aby zbudować trwałe zaufanie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Jednostronicowy ADR dla zarządu odrzucający SD-Access dla magazynów Tier-3',
        objectives: [
          'Neutralnie uzasadnić hybrydowy standard korporacyjny',
          'Ochronić budżet i niezawodność operacyjną'
        ],
        steps: [
          'Napisz ADR dla firmy posiadającej 3 kampusy HQ (Cisco C9k) i 30 małych magazynów multivendor (po 100 portów).',
          'Oceń Opcję A (SD-Access wszędzie), Opcję B (hybryda: SD-Access HQ + FlexConnect/L3 magazyny) i Opcję C (EVPN wszędzie) w kategoriach Koszt, Ryzyko, Bezpieczeństwo, Umiejętności i Lock-In.',
          'Dodaj wyraźny 2-letni warunek rewizji wyjaśniający, co mogłoby zmienić tę decyzję.'
        ]
      }
    }
  );

  // =========================================================================
  // 19. sda5c4-ops-exec-storytelling-lisp-vxlan-sgt
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-exec-storytelling-lisp-vxlan-sgt',
    {
      title: 'Технічний сторітелінг англійською рівня B1-B2: як пояснити LISP, VXLAN та SGT керівництву',
      designBrief:
        'Доносьте складні інженерні концепції SD-Access — Underlay, LISP, VXLAN-GPO, Virtual Networks і SGT — простою, впевненою англійською B1-B2 для CFO, CISO та директорів заводів без перевантаження RFC-жаргоном.',
      overview:
        'Блискучі інженери втрачають бюджети проєктів, коли відкривають презентацію для ради директорів фразою *«UDP 4789 encapsulates inner IEEE 802.3 frames using LISP Pub/Sub IID-to-VNID bindings»*. Нетіхнічним керівникам важливі **зменшення ризиків, безперервність роботи заводу, швидкість переїздів офісу та передбачувана вартість**. Опанування **простих аналогій B1-B2** у поєднанні з **точними відповідями рівня Senior** перетворює архітектурні пропозиції на профінансовані програми.',
      keyConcepts: [
        {
          term: 'Формула для керівництва з 3 речень (SCQA)',
          detail: '**Situation:** поточна плоска мережа зʼєднує все разом. **Complication:** один заражений ноутбук може зупинити цілий поверх або змушує повільно перемикати порти вручну. **Answer:** відділяємо фізичну дорогу від правил користувача за допомогою цифрових бейджів, щоб безпека йшла за людиною автоматично — скорочуючи простої й час очікування тікетів.'
        },
        {
          term: 'Чесні аналогії простою англійською',
          detail: '**Underlay:** асфальт автомагістралі (завжди відкритий, без заторів). **VXLAN Overlay:** опломбовані вантажівки доставки, що безпечно їдуть цією трасою. **LISP:** жива GPS-книга, яка показує, у якій будівлі зараз кожен користувач. **VN (Virtual Network):** повністю ізольовані поверхи в одній будівлі. **SGT (Security Group Tag):** кольорові ID-бейджі, які автоматично перевіряються на кожних дверях.'
        },
        {
          term: 'Завжди переводьте функції в бізнес-результати',
          detail: 'Ніколи не продавайте *«Anycast Gateway»*; продавайте *«дзвінки не перериваються під час переходу між будівлями без ручної зміни VLAN»*. Ніколи не продавайте *«SGACL»*; продавайте *«вірус-вимагач на офісному ПК автоматично блокується від доступу до заводських машин».*'
        }
      ],
      architectureDetails: [
        {
          title: 'Різні акценти для CISO, CFO та директора заводу',
          detail: '**CISO** чує: *зменшення радіуса ураження, ізоляція схід–захід zero-trust, готова до аудиту політика.* **CFO** чує: *поетапний CapEx, менше аварійних простоїв, автоматизація економить години адмінів.* **Директор заводу** чує: *нуль незапланованих зупинок лінії, ізоляція дротових Safety PLC, зміни лише у планові вихідні.*'
        },
        {
          title: 'Місток від ясності B1-B2 до глибокого Q&A',
          detail: 'Починайте кожну зустріч на **висоті бізнесу** (60 секунд). Спускайтеся в деталі протоколів (**UDP 4789, IS-IS, BGP, MTU 9100**) лише тоді, коли Principal-інженер або архітектор безпеки прямо спитає: *«А як саме це працює під капотом?»*'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Аналогії **ніколи не повинні приховувати реальні компроміси чи спотворювати межі**. Чітко озвучуйте, **чого SD-Access НЕ вирішує** (наприклад, він не замінює патчінг, MFA чи EDR на кінцевих точках і вимагає дисциплінованої міграції та навченої команди).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте готовим **2-хвилинний виконавчий слайд простою англійською** перед будь-яким технічним оглядом. Якщо аудиторія втомлюється від маршрутизації, плавно поверніться: *«Коротко: ця зміна прибирає єдину точку відмови для Building A із перевіреним 15-хвилинним планом відкату».*'
        }
      ],
      cliTitles: [
        'Готові пітч-скрипти англійською B1-B2 (Simulated evidence)',
        'Приклад очищення від жаргону «до / після» (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): зацікавлені сторони за 60 секунд розуміють, **навіщо** потрібен проєкт, ставлять точні запитання про бюджет і ризики замість відмови, а інженери водночас поважають технічну точність за аналогіями.',
      comparisonTable: {
        title: 'Матриця повідомлень під конкретну аудиторію',
        headers: ['Стейкхолдер', 'Уникайте казати', 'Кажіть натомість (B1-B2)'],
        rows: [
          ['CFO', 'LISP Pub/Sub + DNA Advantage SKUs', 'Передбачувана 5-річна вартість + менше дорогих простоїв'],
          ['CISO', '16-бітний inline тег VXLAN-GPO', 'Автоматичне стримування ransomware за роллю пристрою'],
          ['Директор заводу', 'IE-3400 PEN + без періодичного re-auth', 'Машини працюють безперервно; нуль раптових зупинок лінії'],
          ['Керівник Helpdesk', 'Мобільність SISF / Anycast SVI', 'Перенос столів чи принтерів без тікетів на VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівники відхиляють технічно бездоганний редизайн через 5 хвилин зі словами «ми не розуміємо, навіщо це нам»',
          causes: [
            'Доповідач почав із RFC, виводів CLI та абревіатур замість бізнес-ризику, вартості простою та конкретних результатів.'
          ],
          resolution: [
            'Почніть із **одного реального минулого інциденту** (вартість/втрачені години), поясніть рішення **однією простою аналогією**, назвіть **повну ціну + ризик**, а глибокі схеми винесіть у Додаток.'
          ]
        },
        {
          symptom: 'Інженер, для якого англійська не рідна, губиться під час міжнародних дзвінків у пошуках складної граматики',
          causes: [
            'Спроба будувати довгі академічні речення рівня C2 замість чітких коротких речень B1-B2 в активному стані.'
          ],
          resolution: [
            'Вживайте короткі речення **Підмет + Дієслово + Результат** (*«Це зупиняє X»*, *«Спершу тестуємо»*, *«У разі збою відкотимо за 15 хвилин»*). Спокійний темп показує впевненість рівня Senior.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть LISP, VXLAN та SGT за 45 секунд так, ніби говорите з нетехнічним CFO.',
          a: 'B1-B2: Уявіть наші фізичні кабелі як швидкісну трасу. **VXLAN** кладе трафік кожного відділу в опломбований конверт для безпечного руху трасою. **LISP** — це жива GPS-карта, яка знаходить, куди переїхав кожен ноутбук прямо зараз. **SGT** — це цифровий ID-бейдж на конверті, завдяки якому безпека блокує зараженому офісному ноутбуку доступ до заводських машин без повільного ручного перепідключення кабелів. Senior Detail: Під капотом IS-IS виконує ECMP, LISP Pub/Sub мапить `/32` EID на Loopback0 RLOC, а VXLAN-GPO несе 16-бітний SGT для апаратного SGACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Як перекласти «Anycast Gateway і Virtual Networks» мовою, важливою для директора заводу?',
          a: 'B1-B2: Гостьовий Wi-Fi, офісні ноутбуки та заводські машини безпечно ділять одні кабелі в повністю окремих невидимих смугах — а сканери не рвуть звʼязок, коли навантажувачі їздять по складу. Senior Detail: Кожна смуга 1:1 відповідає VRF/VNID із термінацією на firewall IDMZ Level 3.5, а Anycast Gateways прибирають розтягнуті L2-транки та hairpinning мобільності.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому короткі речення B1-B2 часто кращі за складний жаргон на міжнародних інженерних дзвінках?',
          a: 'B1-B2: Тому що кожен учасник глобального дзвінка — включно з менеджерами та вендорами з різних країн — відразу розуміє короткі прості речення без помилок. Senior Detail: Чіткі активні формулювання (*хто що робить, до коли і що станеться при збої*) запобігають дорогим непорозумінням під час P1, погоджень CAB і передач змін між часовими поясами.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке чесне застереження слід завжди додавати відразу після простої аналогії для керівництва?',
          a: 'B1-B2: Скажіть чесно, чого нова мережа не вирішить сама — наприклад, вона не замінює оновлення ПЗ або навчання команди. Senior Detail: Довіру до Principal-інженерів формує явне озвучення меж (*спільна відповідальність*: мережа обмежує радіус ураження, EDR/патчінг захищають хости, навчений NOC утримує низький MTTR), щоб очікування першого року були реалістичними.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запишіть 90-секундний виконавчий пітч SD-Access',
        objectives: [
          'Прибрати жаргон зі збереженням технічної правди',
          'Чітко озвучити вартість, ризик і відкат'
        ],
        steps: [
          'Напишіть скрипт на 12 речень рівня B1-B2 із презентацією поетапного пілоту SD-Access одночасно для CFO, CISO і директора заводу.',
          'Забороніть усі непояснені абревіатури в перші 60 секунд (без «LISP», «VXLAN-GPO», «RLOC», «HTDB» чи «PxTR»).',
          'Відпрацюйте відповіді на 2 гострі заперечення керівників: *«Чому не лишити все як є?»* та *«Що станеться, якщо оновлення впаде?»*'
        ]
      }
    },
    {
      title: 'Techniczny storytelling po angielsku na poziomie B1-B2: wyjaśnianie LISP, VXLAN i SGT zarządowi',
      designBrief:
        'Przekazuj złożone koncepcje inżynierskie SD-Access — Underlay, LISP, VXLAN-GPO, Virtual Networks i SGT — prostym, pewnym angielskim B1-B2 dla CFO, CISO oraz dyrektorów zakładów bez zasypywania ich żargonem RFC.',
      overview:
        'Świetni inżynierowie tracą budżety projektowe, gdy zaczynają prezentację przed zarządem zdaniem *„UDP 4789 encapsulates inner IEEE 802.3 frames using LISP Pub/Sub IID-to-VNID bindings”*. Nietechicznych decydentów interesują **redukcja ryzyka, ciągłość pracy fabryki, szybkość zmian biurowych i przewidywalny koszt**. Opanowanie **prostych analogii B1-B2** w połączeniu z **precyzyjnymi odpowiedziami poziomu Senior** zmienia propozycje architektoniczne w sfinansowane programy.',
      keyConcepts: [
        {
          term: '3-zdaniowa rama prezentacji dla zarządu (SCQA)',
          detail: '**Situation:** obecna płaska sieć łączy wszystko ze wszystkim. **Complication:** jeden zainfekowany laptop może zatrzymać całe piętro albo wymusza powolne ręczne przepinanie portów. **Answer:** oddzielamy fizyczną drogę od zasad użytkownika za pomocą cyfrowych identyfikatorów, dzięki czemu bezpieczeństwo podąża za człowiekiem automatycznie — skracając przestoje i czas oczekiwania na zgłoszenia.'
        },
        {
          term: 'Uczciwe analogie prostym angielskim',
          detail: '**Underlay:** asfalt autostrady (zawsze przejezdny, bez blokad). **VXLAN Overlay:** zaplombowane ciężarówki jadące bezpiecznie po tej drodze. **LISP:** żywa książka GPS pokazująca, w którym budynku znajduje się każdy użytkownik. **VN (Virtual Network):** całkowicie oddzielone piętra w jednym budynku. **SGT (Security Group Tag):** kolorowe identyfikatory sprawdzane automatycznie przy każdych drzwiach.'
        },
        {
          term: 'Zawsze przekładaj funkcje na efekty biznesowe',
          detail: 'Nigdy nie sprzedawaj *„Anycast Gateway”*; sprzedawaj *„rozmowy nie zrywają się podczas przechodzenia między budynkami bez ręcznej zmiany VLAN”*. Nigdy nie sprzedawaj *„SGACL”*; sprzedawaj *„ransomware na komputerze biurowym zostaje automatycznie zablokowany przed dostępem do maszyn na hali”.*'
        }
      ],
      architectureDetails: [
        {
          title: 'Dopasowanie przekazu do CISO, CFO i dyrektora fabryki',
          detail: '**CISO** słyszy: *ograniczenie promienia rażenia, izolacja wschód–zachód zero-trust, polityka gotowa pod audyt.* **CFO** słyszy: *etapowy CapEx, mniej kosztownych przestojów, automatyzacja oszczędzająca godziny pracy adminów.* **Dyrektor fabryki** słyszy: *zero nieplanowanych postojów linii, izolacja przewodowych Safety PLC, zmiany wyłącznie w planowane weekendy.*'
        },
        {
          title: 'Most od prostoty B1-B2 do głębokiego Q&A',
          detail: 'Zacznij każde spotkanie z **perspektywy biznesu** (60 sekund). Schodź do szczegółów protokołów (**UDP 4789, IS-IS, BGP, MTU 9100**) dopiero wtedy, gdy Principal Engineer lub architekt bezpieczeństwa zapyta wprost: *„Jak dokładnie to działa pod maską?”*'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Analogie **nie mogą ukrywać rzeczywistych kompromisów ani kłamać o ograniczeniach**. Wyraźnie powiedz, **czego SD-Access NIE naprawia** (np. nie zastępuje łatek, MFA ani EDR na hostach i wymaga zdyscyplinowanej migracji oraz wyszkolonego zespołu).'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Miej pod ręką **2-minutowy slajd podsumowujący prostym angielskim** przed każdym przeglądem technicznym. Jeśli słuchacze tracą wątek przy routingu, płynnie wróć: *„W skrócie: ta zmiana usuwa pojedynczy punkt awarii dla Building A z przetestowanym 15-minutowym planem rollbacku”.*'
        }
      ],
      cliTitles: [
        'Gotowe skrypty pitchu po angielsku B1-B2 (Simulated evidence)',
        'Przykład oczyszczania wypowiedzi z żargonu (przed / po) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): interesariusze w poniżej 60 sekund rozumieją, **dlaczego** projekt jest potrzebny, zadają celne pytania o budżet i ryzyko zamiast ucinać rozmowę, a inżynierowie doceniają rzetelność techniczną kryjącą się za analogiami.',
      comparisonTable: {
        title: 'Macierz komunikatów dopasowana do odbiorcy',
        headers: ['Interesariusz', 'Unikaj mówienia', 'Powiedz zamiast tego (B1-B2)'],
        rows: [
          ['CFO', 'LISP Pub/Sub + DNA Advantage SKUs', 'Przewidywalny koszt 5-letni + mniej kosztownych przestojów'],
          ['CISO', '16-bitowy tag inline VXLAN-GPO', 'Automatyczne powstrzymanie ransomware według roli urządzenia'],
          ['Dyrektor fabryki', 'IE-3400 PEN + brak cyklicznego re-auth', 'Maszyny pracują bez przerwy; zero nagłych zatrzymań linii'],
          ['Lider Helpdesk', 'Mobilność SISF / Anycast SVI', 'Przenoszenie biurek i drukarek bez zgłoszeń o zmianę VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zarząd odrzuca technicznie świetny projekt po 5 minutach słowami „nie rozumiemy, po co nam to”',
          causes: [
            'Mówca zaczął od RFC, zrzutów CLI i skrótów zamiast od ryzyka biznesowego, kosztu przestoju i mierzalnych efektów.'
          ],
          resolution: [
            'Zacznij od **jednego realnego przeszłego incydentu** (koszt/stracone godziny), wytłumacz naprawę **jedną prostą analogią**, podaj **całkowity koszt + ryzyko**, a głębokie diagramy schowaj w załączniku.'
          ]
        },
        {
          symptom: 'Osoba niemająca angielskiego jako języka ojczystego zacina się podczas rozmowy, szukając trudnej gramatyki',
          causes: [
            'Próba budowania długich akademickich zdań C2 zamiast krótkich, jasnych zdań B1-B2 w stronie czynnej.'
          ],
          resolution: [
            'Używaj krótkich zdań **Podmiot + Czasownik + Efekt** (*„To zatrzymuje X”*, *„Najpierw testujemy”*, *„W razie awarii cofamy w 15 minut”*). Spokojne tempo buduje pewność siebie poziomu Senior.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij LISP, VXLAN i SGT w 45 sekund tak, jakbyś rozmawiał z nietechnicznym CFO.',
          a: 'B1-B2: Wyobraź sobie nasze kable jako szybką autostradę. **VXLAN** wkłada ruch każdego działu do zaplombowanej koperty na czas bezpiecznej podróży. **LISP** to żywa mapa GPS pokazująca, gdzie obecnie przeniósł się każdy laptop. **SGT** to cyfrowy identyfikator na kopercie, który automatycznie blokuje zainfekowany laptop biurowy przed dostępem do maszyn na hali — bez powolnego ręcznego przepinania kabli. Senior Detail: Pod spodem IS-IS realizuje ECMP, LISP Pub/Sub mapuje `/32` EID na Loopback0 RLOC, a VXLAN-GPO przenosi 16-bitowy SGT do sprzętowych reguł SGACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak przetłumaczyć „Anycast Gateway i Virtual Networks” na język ważny dla dyrektora fabryki?',
          a: 'B1-B2: Gościnne Wi-Fi, laptopy biurowe i maszyny produkcyjne bezpiecznie współdzielą te same kable w całkowicie osobnych niewidzialnych pasach — a skanery działają bez przerw, gdy wózki widłowe jeżdżą po całym magazynie. Senior Detail: Każdy pas odpowiada 1:1 VRF/VNID z terminacją na firewallu IDMZ Level 3.5, a Anycast Gateways likwidują rozciągnięte trunki L2 oraz hairpinning mobilności.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego krótkie zdania B1-B2 często wygrywają ze złożonym żargonem w międzynarodowych rozmowach inżynierskich?',
          a: 'B1-B2: Ponieważ każdy uczestnik globalnego połączenia — w tym menedżerowie i dostawcy z różnych krajów — od razu rozumie krótkie jasne zdania z mniejszym ryzykiem pomyłki. Senior Detail: Wyraźne sformułowania w stronie czynnej (*kto co robi, do kiedy i co w razie awarii*) zapobiegają kosztownym nieporozumieniom podczas P1, zatwierdzeń CAB i przekazywania zmian między strefami czasowymi.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie uczciwe zastrzeżenie warto zawsze dodać tuż po prostej analogii dla zarządu?',
          a: 'B1-B2: Powiedz szczerze, czego nowa sieć sama nie załatwi — na przykład nie zastąpi łatek bezpieczeństwa ani szkolenia zespołu. Senior Detail: Wiarygodni Principal Engineers otwarcie stawiają granice (*wspólna odpowiedzialność*: sieć ogranicza promień rażenia, EDR/patching wzmacniają hosty, wyszkolony NOC utrzymuje niski MTTR), dzięki czemu oczekiwania w pierwszym roku są realistyczne.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Nagraj 90-sekundowy pitch SD-Access dla zarządu',
        objectives: [
          'Usunąć żargon przy zachowaniu prawdy technicznej',
          'Klarownie ująć koszt, ryzyko i rollback'
        ],
        steps: [
          'Napisz 12-zdaniowy skrypt B1-B2 prezentujący etapowy pilotaż SD-Access równocześnie przed CFO, CISO i dyrektorem fabryki.',
          'Zakaż używania wszystkich niewyjaśnionych skrótów w pierwszych 60 sekundach (zero „LISP”, „VXLAN-GPO”, „RLOC”, „HTDB” czy „PxTR”).',
          'Przećwicz odpowiedzi na 2 trudne pytania zarządu: *„Dlaczego nie zostać przy tym, co mamy?”* oraz *„Co jeśli aktualizacja się nie uda?”*'
        ]
      }
    }
  );

  // =========================================================================
  // 20. sda5c4-ops-50site-portfolio-star
  // =========================================================================
  regTopic(
    'cisco',
    'sda5c4-ops-50site-portfolio-star',
    {
      title: 'Портфоліо міжнародного підприємства SD-Access на 50 сайтів і робочий зошит STAR-кейсів',
      designBrief:
        'Структуруйте реалістичний план трансформації кампусу/OT для 50 міжнародних майданчиків (архетипи сайтів T-shirt, глобальні стандарти, хвильовий rollout) і перетворіть практичну інженерію на чесні, виміряні STAR-історії для співбесід Senior/Principal.',
      overview:
        'Спроєктувати **одну** кампусну фабрику — інженерне завдання; стандартизувати **50 міжнародних сайтів** в Америці, EMEA та APAC — від мега-HQ і заводів 24x7 до регіональних офісів і крихітних складів — це вже **програма Principal-архітектури**. Ця фінальна тема поєднує конкретний **стандарт із 4 архетипів T-shirt** із готовим **робочим зошитом співбесід STAR (Situation, Task, Action, Result)**, заснованим лише на чесних показниках (жодних вигаданих досягнень!).',
      keyConcepts: [
        {
          term: '4 архетипи сайтів T-shirt (кінець «сніжинкам»)',
          detail: '**XL (Mega-HQ, 2k–8k портів):** розділені CP/Border, виділена пара C9800-80 HA, локальна пара ISE PSN. **L (завод 24x7, 500–2k портів):** подвійний Border + C9800-40 HA + кільця IE-3400 PEN + Purdue IDMZ. **M (регіональний офіс, 150–500 портів):** Fabric-in-a-Box (FIAB) стек C9300 + C9800-L HA або eWLC. **S (віддалена філія/склад, <150 портів):** *не Fabric!* Класичний L3 + FlexConnect Wi-Fi + локальний firewall.'
        },
        {
          term: 'Глобальні стандарти проти регіональних винятків',
          detail: 'Стандартизуйте **глобальні константи**: назви VN (`VN_CORP`, `VN_OT_CONTROL`, `VN_GUEST`, `VN_IOT`), схему нумерації SGT, золоту трійку IOS-XE/CatC/ISE, NTP/Syslog/AAA і супермережі RFC 1918 (`10.<region>.<site>.0/16`). Дозволяйте задокументовані **регіональні винятки** лише для місцевих операторських стиків, законів про приватність і виробничих графіків.'
        },
        {
          term: 'Чесна структура історії STAR',
          detail: '**Situation** (реальний масштаб і обмеження), **Task** (ваша точна особиста відповідальність), **Action** (3 конкретні технічні рішення + відхилена альтернатива), **Result** (реальний виміряний підсумок — або чесно позначений як *очікуваний/перевірений у лабораторії*, якщо не йшов у продакшн!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Регіональний хаб і розміщення Catalyst Center / ISE',
          detail: 'Розміщуйте **кластери Catalyst Center** регіонально (наприклад, 1× Americas, 1× EMEA, 1× APAC) відповідно до вимог затримки та резидентності даних, і ставте **локальні ISE PSN** на кожному XL/L сайті, щоб автентифікація виживала при розриві регіонального WAN.'
        },
        {
          title: 'Хвильова фабрика міграції та управління змінами',
          detail: 'Групуйте 50 сайтів у **стандартизовані хвилі**: пілот (2 лояльні сайти) → Wave 1 (5 M/L сайтів) → стабільний темп (4–6 сайтів/місяць паралельно) із **повторно використовуваними шаблонами Ansible/Python/API**, стандартними MOP і 72-годинним Hypercare із передачею до глобального NOC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'На співбесідах **ніколи не вигадуйте фальшиві цифри роботодавця і не видавайте симульовану лабораторію за продакшн-впровадження на 50 сайтів**. Досвідчені інтервʼюери миттєво ловлять вигадки на двох уточнювальних питаннях. Чітко називайте свої *реальні* метрики — або позначайте портфоліо-вправи прямо як *«референсну архітектуру, яку я спроєктував для...»*'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Підтримуйте **Git-репозиторій золотих стандартів** (версіоновані шаблони, CSV IPAM, JSON матриці SGT, конфіги Day-N, MOP і чек-листи відкату), щоб кожна регіональна команда виконувала однакові, аудиторськи прозорі стандарти.'
        }
      ],
      cliTitles: [
        'Глобальна адресація та план архетипів для 50 сайтів (Simulated evidence)',
        'Готовий робочий зошит STAR-кейсів для співбесіди (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожен із 50 сайтів портфоліо чітко потрапляє в 1 із 4 повторюваних архетипів (без «сніжинок»), використовує непересічні супермережі RFC 1918 для чистої сумаризації BGP і живить чесні історії STAR, які витримують розбір біля дошки.',
      comparisonTable: {
        title: 'Розподіл архетипів для міжнародного портфоліо на 50 сайтів (синтетичний приклад)',
        headers: ['Архетип', 'К-сть', 'Діапазон портів', 'Стандарт комутації / Wi-Fi', 'Модель ISE / CatC'],
        rows: [
          ['XL — Mega-HQ', '3', '2 000–8 000', 'Split Border/CP + C9300 + C9800-80 HA', 'Локальна пара ISE PSN + регіональний CatC'],
          ['L — Завод 24x7', '12', '500–2 000', 'Dual Border + IE-3400 PEN + IDMZ + C9800-40', 'Локальний ISE PSN + регіональний CatC'],
          ['M — Регіон. офіс', '15', '150–500', 'FIAB C9300 Stack + C9800-L HA / eWLC', 'Регіональний ISE PSN + CatC'],
          ['S — Віддалена філія', '20', '<150', 'Не-Fabric L3 + FlexConnect + локальний FW', 'Хмарна/регіональна авт. + локальна стійкість']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Глобальний rollout сповільнюється до 1 сайту на квартал, бо кожен регіональний офіс вимагає власні VN і VLAN',
          causes: [
            'Відсутність формального **управління архетипами T-shirt** і **Exception Review Board**.'
          ],
          resolution: [
            'Заморозьте кастомні проєкти; впровадьте **стандартизацію 90/10** (90% глобального шаблону архетипу, макс. 10% задокументованих регіональних винятків за підписом Principal-архітектора).'
          ]
        },
        {
          symptom: 'Кандидат губиться на глибоких уточнювальних питаннях під час STAR-історії на співбесіді Principal',
          causes: [
            'Історія спиралася на розмиті слова («ми розгорнули SD-Access глобально») замість опису конкретних особистих рішень і реальних компромісів.'
          ],
          resolution: [
            'Використовуйте однину **«я вирішив / я діагностував»** для особистих дій, додайте **одну невдачу чи близький інцидент + висновок** і перевірте чесність кожної цифри.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як не дати глобальному впровадженню SD-Access на 50 сайтах перетворитися на 50 несумісних «сніжинок»?',
          a: 'B1-B2: Створіть 3–4 стандартні розміри сайтів із фіксованими назвами, IP і правилами — та вимагайте старшого погодження для кожної кастомізації. Senior Detail: Опублікуйте **4 архетипи T-shirt (XL/L/M/S)** — включно з явним *виключенням* малих філій (S) із Fabric — разом із **глобальними схемами VN/SGT**, супермережами `/16` на сайт у RFC 1918 для чистої сумаризації BGP, шаблонами Day-N у Git і **Architecture Exception Board**.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому регіоналізація ISE PSN і Catalyst Center важлива для міжнародної архітектури на 50 сайтів?',
          a: 'B1-B2: Щоб пошкоджений океанський кабель або повільний WAN ніколи не відрізали користувачів на іншому континенті й не зупинили автентифікацію на заводі. Senior Detail: Закони про резидентність даних, RTT WAN (>100 ms впливає на RADIUS/CAPWAP/телеметрію) і виживаність диктують **регіональні кластери Catalyst Center** та **локальні ISE PSN на кожному XL/L сайті** — забезпечуючи безперебійну автентифікацію навіть при ізоляції регіонального WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Що вирізняє STAR-історію рівня Principal від історії рівня Middle?',
          a: 'B1-B2: Пояснення не лише того, що ви побудували, а й *чому* обрали це замість іншого варіанта, що пішло не так і як ви це безпечно виправили. Senior Detail: Включіть **обмеження** (бюджет, вікна простою, старий OT), **явно відхилені альтернативи** (чому не повний SD-Access на S-сайтах?), **особисту відповідальність** (конкретна дія з дизайну/тріажу) та **чесні виміряні результати** — плюс один беззвинувачувальний урок.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи варто хоч колись перебільшувати лабораторний досвід, подаючи його як продакшн на співбесіді?',
          a: 'B1-B2: Ніколи — досвідчені інтервʼюери помічають це миттєво, і ви втрачаєте всю довіру. Senior Detail: Чесність не обговорюється для ролей Principal, яким довіряють P1-збої та багатомільйонні бюджети. Формулюйте прозоро: *«У продакшені я експлуатував X; для Y я спроєктував референсну архітектуру та перевірив сценарій у своїй лабораторії через Z».* Справжня глибина завжди перемагає роздуті заяви.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Персональна колода з 3 STAR-історій для співбесіди Principal',
        objectives: [
          'Синтезувати навички архітектури SD-Access, OT/IT і тріажу P1',
          'Перевірити, що кожна цифра чесна й захищається біля дошки'
        ],
        steps: [
          'Складіть **Історію 1 (архітектурний дизайн)**: вибір мультисайтової сегментації кампусу/заводу з одним відхиленим варіантом.',
          'Складіть **Історію 2 (глибокий тріаж)**: складний міжплощинний інцидент, системно доведений до першопричини через CLI/логи.',
          'Складіть **Історію 3 (управління / уміння сказати «ні»)**: відмова від надмірної інженерії на малих сайтах або виправлення ризикового процесу оновлень.',
          'Промовте кожну історію вголос англійською B1-B2 (макс. 2.5 хв кожна) і чітко позначте кожну деталь як Production проти Lab/Design.'
        ]
      }
    },
    {
      title: 'Portfolio międzynarodowej firmy SD-Access na 50 lokalizacji i arkusz przypadków STAR',
      designBrief:
        'Ustrukturyzuj realistyczny plan transformacji kampusu/OT dla 50 międzynarodowych lokalizacji (archetypy T-shirt, globalne standardy, fale wdrożeń) i zamień praktyczną pracę inżynierską w uczciwe, mierzalne historie STAR na rozmowy Senior/Principal.',
      overview:
        'Zaprojektowanie **jednego** fabricu kampusowego to zadanie inżynierskie; ustandaryzowanie **50 międzynarodowych lokalizacji** w Amerykach, EMEA i APAC — od mega-HQ i fabryk 24x7 po biura regionalne i małe magazyny — to **program architektury Principal**. Ten temat wieńczący łączy konkretny **standard 4 archetypów T-shirt** z gotowym **arkuszem rozmowy kwalifikacyjnej STAR (Situation, Task, Action, Result)** opartym wyłącznie na uczciwych liczbach (zero zmyślonych sukcesów!).',
      keyConcepts: [
        {
          term: '4 archetypy lokalizacji T-shirt (koniec z „płatkami śniegu”)',
          detail: '**XL (Mega-HQ, 2k–8k portów):** rozdzielone CP/Border, dedykowana para C9800-80 HA, lokalna para ISE PSN. **L (fabryka 24x7, 500–2k portów):** podwójny Border + C9800-40 HA + pierścienie IE-3400 PEN + Purdue IDMZ. **M (biuro regionalne, 150–500 portów):** Fabric-in-a-Box (FIAB) stos C9300 + C9800-L HA lub eWLC. **S (oddział/magazyn, <150 portów):** *nie-Fabric!* Klasyczny L3 + FlexConnect Wi-Fi + lokalny firewall.'
        },
        {
          term: 'Globalne standardy vs wyjątki regionalne',
          detail: 'Standaryzuj **globalne niezmienne**: nazwy VN (`VN_CORP`, `VN_OT_CONTROL`, `VN_GUEST`, `VN_IOT`), schemat numeracji SGT, złotą trójkę IOS-XE/CatC/ISE, NTP/Syslog/AAA oraz supersieci RFC 1918 (`10.<region>.<site>.0/16`). Zezwalaj na udokumentowane **wyjątki regionalne** wyłącznie dla lokalnych styków operatorskich, przepisów prywatności i harmonogramów hal produkcyjnych.'
        },
        {
          term: 'Uczciwa struktura historii STAR',
          detail: '**Situation** (prawdziwa skala i ograniczenia), **Task** (twoja dokładna własna odpowiedzialność), **Action** (3 konkretne decyzje techniczne + odrzucona alternatywa), **Result** (realny zmierzony wynik — lub uczciwie oznaczony jako *prognozowany/sprawdzony w labie*, jeśli nie trafił na produkcję!).'
        }
      ],
      architectureDetails: [
        {
          title: 'Hub regionalny i rozmieszczenie Catalyst Center / ISE',
          detail: 'Stawiaj **klastry Catalyst Center** regionalnie (np. 1× Americas, 1× EMEA, 1× APAC) zgodnie z opóźnieniami i rezydencją danych oraz wdrażaj **lokalne węzły ISE PSN** w każdej lokalizacji XL/L, aby uwierzytelnianie przetrwało awarię regionalnego WAN.'
        },
        {
          title: 'Fabryka fal migracji i ład zmian',
          detail: 'Grupuj 50 lokalizacji w **standaryzowane fale**: pilotaż (2 życzliwe lokalizacje) → Wave 1 (5 lokalizacji M/L) → stałe tempo (4–6 lokalizacji/miesiąc równolegle) z **wielokrotnego użytku szablonami Ansible/Python/API**, standardowymi MOP i 72-godzinnym okresem Hypercare przed przekazaniem do globalnego NOC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Na rozmowach **nigdy nie zmyślaj liczb z pracy ani nie udawaj, że symulowany lab był produkcyjnym wdrożeniem 50 lokalizacji**. Doświadczeni rekruterzy błyskawicznie wychwytują konfabulacje przy dwóch pytaniach pogłębiających. Podawaj *prawdziwe* metryki — albo wyraźnie mów: *„architektura referencyjna, którą zaprojektowałem dla...”*'
        },
        {
          title: 'Deterministyczna strategia rollbacku',
          detail: 'Utrzymuj **repozytorium Git ze złotymi standardami** (wersjonowane szablony, CSV IPAM, JSON macierzy SGT, konfiguracje Day-N, MOP i listy rollbacku), aby każdy zespół regionalny wdrażał identyczne, audytowalne standardy.'
        }
      ],
      cliTitles: [
        'Globalna adresacja i schemat archetypów dla 50 lokalizacji (Simulated evidence)',
        'Gotowy arkusz przypadków STAR na rozmowę kwalifikacyjną (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każda z 50 lokalizacji w portfolio pasuje do 1 z 4 powtarzalnych archetypów (zero „płatków śniegu”), używa nienakładających się supersieci RFC 1918 dla czystej sumaryzacji BGP i zasila uczciwe historie STAR gotowe do obrony przy tablicy.',
      comparisonTable: {
        title: 'Rozkład archetypów w międzynarodowym portfolio 50 lokalizacji (przykład syntetyczny)',
        headers: ['Archetyp', 'Liczba', 'Zakres portów', 'Standard przełączania / Wi-Fi', 'Model ISE / CatC'],
        rows: [
          ['XL — Mega-HQ', '3', '2 000–8 000', 'Split Border/CP + C9300 + C9800-80 HA', 'Lokalna para ISE PSN + regionalny CatC'],
          ['L — Fabryka 24x7', '12', '500–2 000', 'Dual Border + IE-3400 PEN + IDMZ + C9800-40', 'Lokalny ISE PSN + regionalny CatC'],
          ['M — Biuro region.', '15', '150–500', 'FIAB C9300 Stack + C9800-L HA / eWLC', 'Regionalny ISE PSN + CatC'],
          ['S — Oddział zdalny', '20', '<150', 'Nie-Fabric L3 + FlexConnect + lokalny FW', 'Autoryzacja chmur./reg. + lokalne przetrwanie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Globalne wdrożenie zwalnia do 1 lokalizacji na kwartał, bo każde biuro regionalne żąda własnych VN i VLAN-ów',
          causes: [
            'Brak formalnego **zarządzania archetypami T-shirt** oraz **Exception Review Board**.'
          ],
          resolution: [
            'Zamroź indywidualne projekty; wprowadź **standaryzację 90/10** (90% globalnego szablonu archetypu, maks. 10% udokumentowanych wyjątków regionalnych zatwierdzanych przez Principal Architecta).'
          ]
        },
        {
          symptom: 'Kandydat gubi się przy głębokich pytaniach pogłębiających podczas historii STAR na rozmowie Principal',
          causes: [
            'Historia opierała się na ogólnikach („wdrożyliśmy SD-Access globalnie”) zamiast na konkretnych osobistych decyzjach i realnych kompromisach.'
          ],
          resolution: [
            'Używaj liczby pojedynczej **„zdecydowałem / zdiagnozowałem”** dla własnych działań, dodaj **jedną porażkę lub sytuację bliską awarii + wniosek** i zweryfikuj uczciwość każdej liczby.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak powstrzymać globalne wdrożenie SD-Access na 50 lokalizacji przed zamianą w 50 niekompatybilnych „płatków śniegu”?',
          a: 'B1-B2: Stwórz 3 lub 4 standardowe rozmiary lokalizacji ze stałym nazewnictwem, IP i regułami — i wymagaj zgody seniora na każde odstępstwo. Senior Detail: Opublikuj **4 archetypy T-shirt (XL/L/M/S)** — wraz z jawnym *wykluczeniem* małych oddziałów (S) z Fabricu — obok **globalnych schematów VN/SGT**, supersieci `/16` na lokalizację w RFC 1918 dla czystej sumaryzacji BGP, szablonów Day-N w Git oraz **Architecture Exception Board**.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego regionalizacja ISE PSN i Catalyst Center ma znaczenie w międzynarodowym projekcie na 50 lokalizacji?',
          a: 'B1-B2: Aby uszkodzony kabel podmorski lub wolny WAN nigdy nie odcięły użytkowników na innym kontynencie ani nie zatrzymały autoryzacji w fabryce. Senior Detail: Przepisy rezydencji danych, opóźnienia WAN (>100 ms wpływają na RADIUS/CAPWAP/telemetrię) i ciągłość działania wymuszają **regionalne klastry Catalyst Center** oraz **lokalne ISE PSN w każdej lokalizacji XL/L** — zapewniając nieprzerwaną autoryzację nawet przy izolacji regionalnego WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Co wyróżnia historię STAR poziomu Principal od historii poziomu Mid?',
          a: 'B1-B2: Wyjaśnienie nie tylko tego, co zbudowałeś, lecz *dlaczego* wybrałeś to zamiast innej opcji, co poszło nie tak i jak to bezpiecznie naprawiłeś. Senior Detail: Uwzględnij **ograniczenia** (budżet, przestoje, stare OT), **jawnie odrzucone alternatywy** (dlaczego nie pełny SD-Access w lokalizacjach S?), **osobistą odpowiedzialność** (konkretna akcja projektowa/diagnostyczna) oraz **uczciwe zmierzone wyniki** — plus jedną lekcję bez obwiniania.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy wolno kiedykolwiek wyolbrzymiać pracę w labie jako doświadczenie produkcyjne na rozmowie kwalifikacyjnej?',
          a: 'B1-B2: Nigdy — doświadczeni rekruterzy wyczuwają to natychmiast i tracisz całe zaufanie. Senior Detail: Uczciwość nie podlega negocjacjom w rolach Principal, którym powierza się awarie P1 i wielomilionowe budżety. Mów jasno: *„Na produkcji obsługiwałem X; dla Y zaprojektowałem architekturę referencyjną i zweryfikowałem przebieg w labie z użyciem Z”.* Autentyczna głębia zawsze wygrywa z nadmuchanymi deklaracjami.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Osobista talia 3 historii STAR na rozmowę Principal',
        objectives: [
          'Zsyntetyzować umiejętności architektury SD-Access, OT/IT i triażu P1',
          'Zweryfikować, że każda metryka jest uczciwa i możliwa do obrony przy tablicy'
        ],
        steps: [
          'Przygotuj **Historię 1 (projekt architektury)**: wybór segmentacji wielolokalizacyjnego kampusu/fabryki wraz z jedną odrzuconą opcją.',
          'Przygotuj **Historię 2 (głęboki triaż)**: trudny incydent międzypłaszczyznowy systematycznie doprowadzony do przyczyny źródłowej przez CLI/logi.',
          'Przygotuj **Historię 3 (governance / mówienie „nie”)**: odrzucenie nadmiarowej inżynierii w małych lokalizacjach lub naprawienie ryzykownego procesu zmian.',
          'Wypowiedz każdą historię na głos po angielsku B1-B2 (maks. 2.5 minuty każda) i wyraźnie oznacz każdy element jako Production vs Lab/Design.'
        ]
      }
    }
  );
})();
