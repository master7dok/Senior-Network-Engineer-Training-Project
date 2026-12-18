// Localized Batch 3 additions for Fortinet Enterprise Operations & Lifecycle Mastery (+15 Topics: 98 -> 113)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, FortiOS/FMG/FAZ/EMS stanzas, XML snippets, protocol names, and industry acronyms remain strictly in English.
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

  ensureVendor('uk', 'fortinet');
  ensureVendor('pl', 'fortinet');

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'fortinet').categories[id] = ukCat;
    ensureVendor('pl', 'fortinet').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'fortinet').subcategories[id] = ukSub;
    ensureVendor('pl', 'fortinet').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'fortinet').topics[id] = ukTopic;
    ensureVendor('pl', 'fortinet').topics[id] = plTopic;
  };

  // =========================================================================
  // CATEGORY (1)
  // =========================================================================
  regCat(
    'fortinet-lifecycle-operations',
    {
      name: 'Операції життєвого циклу парку FortiManager і FortiAnalyzer',
      summary: 'Послідовність оновлення змішаних версій ADOM, керування блокуваннями Workspace, відновлення при дрейфі ревізій, сховище та черги OFTPS у FortiAnalyzer і SOC-автоматизація.'
    },
    {
      name: 'Operacje cyklu życia floty FortiManager i FortiAnalyzer',
      summary: 'Sekwencjonowanie aktualizacji mieszanych wersji ADOM, zarządzanie blokadami Workspace, odzyskiwanie po dryfie rewizji, wymiarowanie pamięci i kolejkowanie OFTPS w FortiAnalyzer oraz automatyzacja SOC.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (6)
  // =========================================================================
  regSub(
    'forti-b3-inspection-ztna-limits',
    {
      name: 'Режими інспекції платформи, обмеження 2GB і архітектура ZTNA',
      summary: 'Вибір між ZTNA Access Proxy, Agentless VPN та IKEv2 TCP/443, бюджети пам’яті Flow проти Proxy, депрекації на моделях із 2GB RAM і телеметрія розвантаження NP7.'
    },
    {
      name: 'Tryby inspekcji platformy, limity 2GB i architektura ZTNA',
      summary: 'Wybór między ZTNA Access Proxy, Agentless VPN a IKEv2 TCP/443, budżety pamięci Flow vs Proxy, wycofania funkcji na modelach 2GB RAM oraz telemetria odciążania NP7.'
    }
  );

  regSub(
    'forti-b3-remote-access-migration',
    {
      name: 'Міграція віддаленого доступу FortiOS 7.6 і розгортання EMS',
      summary: 'Видалення SSL VPN tunnel mode у 7.6.3+, Dial-up IKEv2 поверх TCP/443, консолідація портів SAML і кільця розгортання FortiClient 7.4.4+ через EMS.'
    },
    {
      name: 'Migracja dostępu zdalnego FortiOS 7.6 i wdrożenie EMS',
      summary: 'Usunięcie trybu tunelowego SSL VPN w 7.6.3+, Dial-up IKEv2 po TCP/443, konsolidacja portów SAML oraz pierścienie wdrożeniowe FortiClient 7.4.4+ przez EMS.'
    }
  );

  regSub(
    'forti-b3-sdwan-advpn-operations',
    {
      name: 'Гістерезис SD-WAN SLA, керування застосунками та brownout-сценарії ADVPN 2.0',
      summary: 'Активні/пасивні SLA-зонди, закріплення маршруту через preserve-session-route, прогрів кешу першого пакета ISDB/App-ID і відновлення при асиметричному brownout в ADVPN 2.0.'
    },
    {
      name: 'Histereza SD-WAN SLA, sterowanie aplikacjami i brownouty ADVPN 2.0',
      summary: 'Aktywne/pasywne sondy SLA, trwałość trasy preserve-session-route, rozgrzewanie pamięci podręcznej pierwszego pakietu ISDB/App-ID oraz odzyskiwanie po asymetrycznym brownoucie w ADVPN 2.0.'
    }
  );

  regSub(
    'forti-b3-ha-resilience-operations',
    {
      name: 'Життєвий цикл FGCP, діагностика Split-Brain та FGSP / Virtual Clustering',
      summary: 'Безперервні оновлення HA, позасмугове керування через ha-mgmt-status, локалізація конфліктів virtual-MAC при split-brain і пастки інспекції в FGSP проти Virtual Clustering.'
    },
    {
      name: 'Cykl życia FGCP, diagnostyka Split-Brain oraz FGSP / Virtual Clustering',
      summary: 'Bezprzerwowe aktualizacje HA, sterowanie pozapasmowe ha-mgmt-status, diagnostyka kolizji virtual-MAC przy split-brain oraz pułapki inspekcji w FGSP vs Virtual Clustering.'
    }
  );

  regSub(
    'forti-b3-fmg-lifecycle-governance',
    {
      name: 'Матриця ADOM FortiManager 7.6, блокування Workspace і відновлення при дрейфі',
      summary: 'Порядок оновлення «спершу FMG», перевірки ADOM Readiness, блокування Workspace на рівні ADOM проти політик, валідація через Install Preview і відновлення через ревізію проти локального backup.'
    },
    {
      name: 'Macierz ADOM FortiManager 7.6, blokady Workspace i odzyskiwanie po dryfie',
      summary: 'Kolejność aktualizacji najpierw FMG, testy ADOM Readiness, blokady Workspace per ADOM vs per polityka, walidacja przez Install Preview oraz odzyskiwanie przez rewizję vs przywracanie lokalne.'
    }
  );

  regSub(
    'forti-b3-faz-soc-operations',
    {
      name: 'Розрахунок сховища FortiAnalyzer 7.6, черги OFTPS і SOC-автоматизація',
      summary: 'Роздільний розрахунок GB/day для analytics і archive, насичення RAID/квот, буферизація OFTPS при падінні WAN, Event Handlers та Playbook/SIEM-пересилання логів.'
    },
    {
      name: 'Wymiarowanie pamięci FortiAnalyzer 7.6, kolejkowanie OFTPS i automatyzacja SOC',
      summary: 'Rozdzielne wymiarowanie GB/day dla analytics vs archive, nasycenie RAID/kwot, buforowanie OFTPS podczas awarii WAN, Event Handlers oraz przekazywanie logów do Playbook/SIEM.'
    }
  );

  // =========================================================================
  // TOPIC 1: forti-b3-ztna-agentless-vs-ikev2
  // =========================================================================
  regTopic(
    'forti-b3-ztna-agentless-vs-ikev2',
    {
      title: 'Матриця архітектур віддаленого доступу: IKEv2 TCP/443 проти ZTNA Access Proxy проти Agentless VPN і FortiSASE',
      designBrief: 'Оберіть та інтегруйте оптимальну архітектуру віддаленого доступу Fortinet для SaaS, SSH/RDP, браузерних застосунків і застарілих товстих клієнтів з урахуванням апаратних обмежень 2 GB RAM у FortiOS 7.4/7.6.',
      overview: 'Видалення SSL VPN tunnel mode змушує архітекторів відмовитися від підходу, де будь-який віддалений сценарій зводився до монолітного тунелю Layer-3. Fortinet пропонує чотири окремі механізми: IKEv2 Dial-Up IPsec (UDP/4500 або TCP/443), FortiGate ZTNA Access Proxy (реверс-проксі HTTPS + пересилання TCP через VIP типу `access-proxy`), Agentless VPN (колишній SSL VPN web mode) та хмарний FortiSASE Private Access (SPA). Кожен із них висуває принципово різні вимоги до сертифікатів кінцевих точок, тегування постави EMS, двосторонніх/UDP-протоколів товстих клієнтів, бюджетів пам’яті WAD і підтримки платформ із 2 GB RAM.',
      keyConcepts: [
        {
          term: 'ZTNA Access Proxy (HTTPS проти TCP Forwarding `access-proxy`)',
          detail: 'Термінує клієнтський TLS у проксі-демоні `wad` на VIP типу `access-proxy`, перевіряє сертифікат пристрою FortiClient EMS + ідентичність SAML + тег безпеки ZTNA на КОЖНІЙ новій сесії та проксіює внутрішній HTTP/S нативно або інкапсулює довільні TCP-порти (SSH 22, RDP 3389, SMB 445) всередині HTTPS.'
        },
        {
          term: 'Жорсткі обмеження ZTNA Access Proxy проти IKEv2 IPsec',
          detail: 'ZTNA TCP Forwarding НЕ передає протоколи UDP (VoIP SIP/RTP, SMB over QUIC, застаріле UDP-виявлення, Kerberos UDP без примусового переведення на TCP), ініційовані сервером зворотні з’єднання (активний FTP, push із SCCM/WinRM від HQ до ноутбука) чи багатопортові динамічні товсті клієнти RPC. Для таких навантажень потрібен IKEv2 IPsec або FortiSASE.'
        },
        {
          term: 'Agentless VPN (колишній SSL VPN Web Mode)',
          detail: 'Доступний на FortiGate з >2 GB RAM для некерованих підрядників, яким потрібен лише браузерний HTML5-доступ до закладок RDP/SSH/HTTP без встановлення FortiClient. Повністю видалений на моделях <=2 GB RAM у 7.6.0+ і не підтримує тунелювання товстих клієнтських програм.'
        },
        {
          term: 'Видалення ZTNA на 2 GB RAM та альтернатива FortiSASE SPA',
          detail: 'Оскільки FortiOS 7.4.4+ прибрала проксі-функції та ZTNA Access Proxy із пристроїв із <=2 GB RAM (40F/60F/80E), малі філії не можуть розміщувати локальні ZTNA VIP. Використовуйте хмарні PoP FortiSASE (спрямування через тунелі SPA BGP/IPsec до хабів HQ FortiGate) або централізований ZTNA на хабі з моделями >=4 GB.'
        }
      ],
      architectureDetails: [
        'Розподіл навантажень та адресація: корпоративні 4 персони користувачів підключаються через інтернет до HQ (`203.0.113.50`): (1) Керовані ноутбуки до внутрішніх Git/ERP HTTPS (`10.30.10.20`) та Bastion SSH/RDP (`10.30.20.15`) -> ZTNA Access Proxy (`ztna.example.invalid:443` -> VIP `203.0.113.51`); (2) Інженери з двосторонніми софтфонами VoIP і застарілими товстими клієнтами CAD/RPC (`10.30.40.0/24`) -> IKEv2 Dial-Up IPsec (`vpn.example.invalid`, `10.212.40.0/24`); (3) Сторонні підрядники на BYOD -> Agentless VPN або ізольований ZTNA HTTPS-портал; (4) Мобільні менеджери з продажу у роумінгу -> FortiSASE SPA.',
        'Інтерфейси GUI та CLI: налаштовуйте ZTNA VIP (`type access-proxy`), `firewall access-proxy` (API-шлюзи / віртуальні хости TCP-forwarding) і `config firewall proxy-policy` (`type access-proxy`) у розділі `Policy & Objects > ZTNA`. Інспектуйте активні ZTNA-сесії через `diagnose wad debug`, `diagnose firewall dynamic list` та `diagnose endpoint ztna-tag list`.',
        'Пастка співіснування на одній публічній IP та порту 443: ви НЕ можете одночасно запускати IKEv2-over-TCP (`ike-tcp-port 443`), ZTNA Access Proxy (`extport 443`) і HTTPS GUI FortiGate (`admin-sport 443`) на одній і тій самій WAN IP-адресі. Виділіть окремі публічні `/32` VIP/вторинні IP для кожного сервісу (`203.0.113.50` для IKEv2, `203.0.113.51` для ZTNA VIP, `8443`/OOB для GUI) або винесіть ZTNA на порт `8443` за зовнішнім балансувальником.',
        'Передумови та попередження про операційний ризик: ZTNA Access Proxy сильно навантажує пам’ять процесу `wad` у user-space і вимагає чинної роздачі PKI-сертифікатів клієнтів через FortiClient EMS (`set client-cert enable`). Увімкнення `client-cert enable` до того, як EMS випустить сертифікати пристроїв, блокує 100% користувачів ZTNA помилками TLS-рукостискання; спершу перевірте `diagnose sys cert` і синхронізацію EMS.',
        'Детермінований відкат: (1) Якщо ZTNA TCP forwarding підвішує застарілі товсті клієнти ERP або заганяє `wad` у conserve mode, тримайте політики `RA-IKEV2-TCP` активними як резерв; (2) Тимчасово переведіть проблемні TCP-застосунки з DNS-перевизначення ZTNA (`ztna.example.invalid`) назад на прямі маршрути split-include в IKEv2; (3) Вимкніть ID `proxy-policy` (`set status disable`), не видаляючи теги EMS, щоб зберегти артефакти для розслідування.'
      ],
      cliTitles: [
        'ZTNA Access Proxy (HTTPS + TCP Forwarding) у співіснуванні з виділеною WAN IP для IKEv2',
        'Перевірка ZTNA Proxy, діагностика WAD і відкат на IKEv2'
      ],
      expected: 'Simulated evidence: `diagnose firewall access-proxy list` показує реальні сервери `10.30.10.20:8443` і `10.30.20.15:22,3389` у стані `ALIVE`, `diagnose firewall dynamic list` прив’язує UID сертифіката клієнта до тегу `EMS_Device_Compliant`, а `diagnose wad stats memory` тримається нижче 35% без входу в conserve-mode.',
      comparisonTable: {
        title: 'Матриця вибору рішення віддаленого доступу Fortinet (стандарт 2026)',
        headers: ['Вимога / Навантаження', 'IKEv2 Dial-Up (UDP/TCP 443)', 'ZTNA Access Proxy', 'Agentless VPN / FortiSASE'],
        rows: [
          ['Внутрішні Web/SaaS + SSH/RDP (керовані ПК)', 'Працює (тунель L3)', 'Найкращий вибір (автентифікація і постава на сесію)', 'FortiSASE SPA за глобального роумінгу'],
          ['UDP VoIP / застарілий багатопортовий RPC / push із сервера', 'Обов’язково (повноцінний двосторонній L3)', 'Не підтримується (лише проксі TCP/HTTPS)', 'Повний агентський тунель FortiSASE'],
          ['Доступ некерованого підрядника лише через браузер', 'Не підходить (потрібні клієнт/сертифікат)', 'Не підходить (потрібен клієнтський сертифікат EMS)', 'Agentless VPN (>2GB RAM) / SASE SWG'],
          ['FortiGate із <=2 GB RAM (40F/60F) на 7.4.4+/7.6', 'Підтримується (розвантаження UDP на NP6XLite)', 'Не підтримується (видалено у 7.4.4+)', 'Видалено на <=2GB; використовуйте FortiSASE PoP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керований ноутбук не проходить підключення ZTNA з помилкою `TLS handshake alert: bad certificate` або `403 Forbidden: Missing EMS Tag`, хоча FortiClient підключений до EMS.',
          causes: [
            'EMS ще не випустив або не синхронізував сертифікат пристрою FortiClient ZTNA з FortiGate, або системний годинник/ланцюжок CA клієнта не проходять перевірку `client-cert enable`.',
            'Пристрій провалив правило комплаєнсу в EMS (наприклад, вимкнено Windows Defender), через що його динамічний тег змінився з `EMS_Device_Compliant`.',
            'Simulated evidence: `diagnose wad debug` друкує `ztna_policy_check: no matching ems tag for uid <uuid>`.'
          ],
          resolution: [
            'Виконайте `diagnose endpoint fctems test-connectivity 1` та `diagnose firewall dynamic list` на FortiGate для перевірки телеметрії тегів EMS у реальному часі.',
            'Перевірте статус `FortiClient Zero Trust Telemetry` на кінцевій точці й переконайтеся, що `ZTNA_Device_Cert` присутній у сховищі сертифікатів Windows Personal.'
          ]
        },
        {
          symptom: 'Інженерна команда переносить внутрішній товстий клієнт ERP на ZTNA TCP forwarding, вхід спершу вдається, але програма зависає під час друку звітів.',
          causes: [
            'Товстий клієнт ERP породжує вторинні UDP-колбеки або ініційовані сервером SMB/RPC-з’єднання назад у бік IP клієнта — тоді як ZTNA TCP forwarding підтримує лише ініційовані клієнтом TCP-потоки.',
            'Simulated evidence: `diagnose sniffer packet` на сервері ERP фіксує вихідні спроби з’єднань TCP/445 або UDP/138, відкинуті в бік інтерфейсу проксі.'
          ],
          resolution: [
            'Перенесіть двосторонні/UDP/callback товсті клієнти на `RA-IKEV2-TCP` (L3 Dial-Up IPsec), залишивши потоки HTTPS/SSH/RDP на ZTNA Access Proxy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ви НЕ можете розгорнути ZTNA Access Proxy або Agentless VPN на FortiGate 60F під керуванням FortiOS 7.6.3, і які два підтримувані архітектурні варіанти у вас є?',
          a: 'Пряма відповідь: FortiOS 7.4.4+ видалила функції на основі проксі (включно з ZTNA Access Proxy і proxy-інспекцією) на пристроях із <=2 GB RAM, а FortiOS 7.6.0+ прибрала SSL VPN (включно з web/Agentless mode) на моделях із <=2 GB RAM, таких як 60F.\n\nМеханіка та альтернативи: Альтернатива 1: використовуйте **Dial-Up IKEv2 IPsec** (UDP/4500 або TCP/443) безпосередньо на 60F у парі з тегами ZTNA від FortiClient EMS, що застосовуються в L3-політиках фаєрвола (`ztna-status enable` — зважайте, що зіставлення `ztna-ems-tag` на рівні політики працює без запуску локального прослуховувача `wad` access-proxy!). Альтернатива 2: термінуйте віддалені кінцеві точки в хмарних PoP **FortiSASE** і спрямовуйте приватний трафік через тунелі SPA IPsec/BGP назад до 60F/хабу HQ.\n\nТипова помилка: закладати філійний фаєрвол 40F/60F як вузол ZTNA Access Proxy в RFP без перевірки матриці функцій 2 GB RAM.\n\nКритерії оцінювання: точно називає видалення proxy/SSL на 2 GB RAM, розрізняє L3-зіставлення `ztna-ems-tag` у політиці від `wad` Access Proxy та пропонує FortiSASE SPA або розміщення на хабі >=4 GB.',
          difficulty: 'Architect'
        },
        {
          q: 'Проєктуючи zero-trust доступ для SSH/RDP, внутрішніх вебзастосунків і застарілого багатопортового Windows ERP-клієнта, чому гібридна модель IKEv2 + ZTNA краща за переведення 100% програм у ZTNA TCP forwarding?',
          a: 'Пряма відповідь: ZTNA TCP forwarding проксіює лише ініційовані клієнтом TCP-сокети поверх HTTPS, тоді як застарілі товсті клієнти, що покладаються на UDP, динамічні діапазони портів RPC або зворотні виклики від сервера до клієнта, відмовляють без тунелю Layer-3 IKEv2 IPsec.\n\nМеханіка та приклад: розмістіть браузерні Git/Jira та Bastion SSH/RDP за ZTNA Access Proxy (нульова експозиція мережі, перевірка постави на кожен запит), а підмережу застарілого ERP (`10.30.40.0/24`) жорстко прив’яжіть до вузької політики IKEv2 split-tunnel із перевіркою SAML + `ztna-ems-tag`.\n\nТипова помилка: вважати ZTNA TCP forwarding універсальною заміною L3 VPN для будь-якого протоколу.\n\nКритерії оцінювання: розмежовує обмеження L4 TCP-forwarding проксі та тунелювання L3 IPsec і забезпечує контроль постави за принципом найменших привілеїв в обох моделях.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: побудова гібридного плану сегрегації ZTNA Access Proxy + IKEv2',
        objectives: [
          'Перевірити обсяг RAM та несуперечливі прив’язки WAN IP/портів для ZTNA VIP та IKEv2 TCP/443.',
          'Налаштувати `access-proxy` VIP для HTTPS `/erp` і TCP forwarding `/tcp-ssh-rdp` із контролем за тегом EMS.',
          'Перевірити відкат із ZTNA proxy-policy на IKEv2 split-tunnel без простою користувачів.'
        ],
        steps: [
          'Підтвердьте >=4 GB RAM через `diagnose hardware sysinfo conserve` на лабораторній VM/пристрої.',
          'Налаштуйте `ZTNA-ACCESS-PROXY-VIP` на вторинній IP `203.0.113.51:443`, залишивши `203.0.113.50:443` виділеною для IKEv2 TCP.',
          'Протестуйте HTTPS-доступ до `10.30.10.20:8443` та SSH-forwarding до `10.30.20.15:22`, знявши вивід `diagnose firewall access-proxy list`.',
          'Внесення збою: вимкніть зв’язок з EMS або видаліть тег пристрою, щоб побачити відмову `wad`, потім виконайте детермінований відкат через вимкнення proxy-policy 1 і перевірте доступність ERP поверх IKEv2.'
        ]
      }
    },
    {
      title: 'Macierz architektur dostępu zdalnego: IKEv2 TCP/443 vs ZTNA Access Proxy vs Agentless VPN i FortiSASE',
      designBrief: 'Dobierz i zintegruj optymalną architekturę dostępu zdalnego Fortinet dla aplikacji SaaS, SSH/RDP, aplikacji przeglądarkowych oraz starszych grubych klientów z poszanowaniem wykluczeń sprzętowych 2 GB RAM w FortiOS 7.4/7.6.',
      overview: 'Wycofanie trybu tunelowego SSL VPN zmusza architektów do odejścia od traktowania każdego scenariusza zdalnego jako monolitycznego tunelu Layer-3. Fortinet oferuje cztery odrębne mechanizmy: IKEv2 Dial-Up IPsec (UDP/4500 lub TCP/443), FortiGate ZTNA Access Proxy (odwrotne proxy HTTPS + przekazywanie TCP przez VIP `access-proxy`), Agentless VPN (dawny SSL VPN web mode) oraz chmurowe FortiSASE Private Access (SPA). Każdy z nich stawia zupełnie inne wymagania wobec certyfikatów stacji, tagowania postawy EMS, dwukierunkowych/UDP protokołów grubych klientów, budżetów pamięci WAD oraz wsparcia modeli z 2 GB RAM.',
      keyConcepts: [
        {
          term: 'ZTNA Access Proxy (HTTPS vs TCP Forwarding `access-proxy`)',
          detail: 'Terminuje TLS klienta w demonie proxy `wad` na obiekcie VIP `access-proxy`, weryfikuje certyfikat urządzenia FortiClient EMS + tożsamość SAML + ZTNA Security Tag przy KAŻDEJ nowej sesji oraz przekazuje wewnętrzny HTTP/S natywnie albo enkapsuluje dowolne porty TCP (SSH 22, RDP 3389, SMB 445) wewnątrz HTTPS.'
        },
        {
          term: 'Twarde limity ZTNA Access Proxy vs IKEv2 IPsec',
          detail: 'ZTNA TCP Forwarding NIE przenosi protokołów UDP (VoIP SIP/RTP, SMB over QUIC, starsze mechanizmy odkrywania UDP, Kerberos UDP bez wymuszenia TCP), wywołań zwrotnych inicjowanych przez serwer (aktywny FTP, push z SCCM/WinRM z HQ na laptopa) ani wieloportowych dynamicznych grubych klientów RPC. Takie aplikacje wymagają IKEv2 IPsec lub FortiSASE.'
        },
        {
          term: 'Agentless VPN (dawniej SSL VPN Web Mode)',
          detail: 'Dostępny na FortiGate z >2 GB RAM dla niezarządzanych podwykonawców potrzebujących wyłącznie przeglądarkowego dostępu HTML5 do zakładek RDP/SSH/HTTP bez instalacji FortiClient. Całkowicie usunięty na modelach <=2 GB RAM w wersji 7.6.0+ i pozbawiony tunelowania grubych aplikacji.'
        },
        {
          term: 'Wycofanie ZTNA na 2 GB RAM i alternatywa FortiSASE SPA',
          detail: 'Ponieważ FortiOS 7.4.4+ usunął funkcje trybu proxy oraz ZTNA Access Proxy z urządzeń z <=2 GB RAM (40F/60F/80E), małe oddziały nie mogą wystawiać lokalnych VIP-ów ZTNA. Wykorzystuj chmurowe PoP FortiSASE (kierowanie przez tunele SPA BGP/IPsec do hubów HQ FortiGate) albo centralne ZTNA na hubie o pamięci >=4 GB.'
        }
      ],
      architectureDetails: [
        'Mapowanie obciążeń i adresacja: przedsiębiorstwo obsługuje 4 profile użytkowników łączących się przez internet do HQ (`203.0.113.50`): (1) Zarządzane laptopy łączące się z wewnętrznym Git/ERP HTTPS (`10.30.10.20`) oraz Bastion SSH/RDP (`10.30.20.15`) -> ZTNA Access Proxy (`ztna.example.invalid:443` -> VIP `203.0.113.51`); (2) Inżynierowie z dwukierunkowymi softphone VoIP i starszymi grubymi klientami CAD/RPC (`10.30.40.0/24`) -> IKEv2 Dial-Up IPsec (`vpn.example.invalid`, `10.212.40.0/24`); (3) Zewnętrzni wykonawcy na BYOD -> Agentless VPN lub odizolowany portal ZTNA HTTPS; (4) Mobilni handlowcy w roamingu -> FortiSASE SPA.',
        'Powierzchnie inspekcji GUI i CLI: konfiguruj ZTNA VIP (`type access-proxy`), `firewall access-proxy` (bramki API / wirtualne hosty TCP-forwarding) oraz `config firewall proxy-policy` (`type access-proxy`) w `Policy & Objects > ZTNA`. Sprawdzaj aktywne sesje ZTNA poleceniami `diagnose wad debug`, `diagnose firewall dynamic list` oraz `diagnose endpoint ztna-tag list`.',
        'Pułapka współistnienia na tym samym IP i porcie 443: NIE możesz jednocześnie uruchomić IKEv2-over-TCP (`ike-tcp-port 443`), ZTNA Access Proxy (`extport 443`) oraz HTTPS GUI FortiGate (`admin-sport 443`) na dokładnie tym samym adresie WAN IP. Przydziel osobne publiczne `/32` VIP/drugorzędne adresy IP na każdą usługę (`203.0.113.50` dla IKEv2, `203.0.113.51` dla ZTNA VIP, `8443`/OOB dla GUI) albo uruchom ZTNA na porcie `8443` za zewnętrznym load balancerem.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: ZTNA Access Proxy intensywnie wykorzystuje pamięć procesu `wad` w przestrzeni użytkownika i wymaga sprawnej dystrybucji certyfikatów PKI klientów z FortiClient EMS (`set client-cert enable`). Włączenie `client-cert enable` zanim EMS wystawi certyfikaty urządzeń odcina 100% użytkowników ZTNA błędami handshake TLS; najpierw sprawdź `diagnose sys cert` oraz synchronizację EMS.',
        'Deterministyczna procedura wycofania zmian: (1) Jeśli przekazywanie ZTNA TCP zawiesza starsze grube klienty ERP lub wprowadza `wad` w tryb conserve mode, utrzymuj reguły `RA-IKEV2-TCP` aktywne jako rezerwę; (2) Tymczasowo przenieś problematyczne aplikacje TCP z nadpisania DNS ZTNA (`ztna.example.invalid`) z powrotem na bezpośrednie trasy split-include w IKEv2; (3) Wyłącz ID `proxy-policy` (`set status disable`) bez usuwania tagów EMS, aby zachować artefakty diagnostyczne.'
      ],
      cliTitles: [
        'ZTNA Access Proxy (HTTPS + TCP Forwarding) współistniejące z dedykowanym adresem WAN IP dla IKEv2',
        'Weryfikacja ZTNA Proxy, diagnostyka WAD i wycofanie do IKEv2'
      ],
      expected: 'Simulated evidence: `diagnose firewall access-proxy list` raportuje serwery rzeczywiste `10.30.10.20:8443` i `10.30.20.15:22,3389` w stanie `ALIVE`, `diagnose firewall dynamic list` wiąże UID certyfikatu klienta z tagiem `EMS_Device_Compliant`, a `diagnose wad stats memory` pozostaje poniżej 35% bez wejścia w conserve-mode.',
      comparisonTable: {
        title: 'Macierz decyzji dostępu zdalnego Fortinet (standard 2026)',
        headers: ['Wymaganie / Obciążenie', 'IKEv2 Dial-Up (UDP/TCP 443)', 'ZTNA Access Proxy', 'Agentless VPN / FortiSASE'],
        rows: [
          ['Wewnętrzne Web/SaaS + SSH/RDP (zarządzane)', 'Działa (tunel L3)', 'Najlepsze dopasowanie (auth + postawa na sesję)', 'FortiSASE SPA przy globalnym roamingu'],
          ['UDP VoIP / starszy wieloportowy RPC / push z serwera', 'Wymagane (pełny dwukierunkowy L3)', 'Nieobsługiwane (tylko proxy TCP/HTTPS)', 'Pełny tunel agentowy FortiSASE'],
          ['Dostęp niezarządzanego wykonawcy tylko w przeglądarce', 'Nieodpowiednie (wymaga klienta/certyfikatu)', 'Nieodpowiednie (wymaga certyfikatu klienta EMS)', 'Agentless VPN (>2GB RAM) / SASE SWG'],
          ['FortiGate <=2 GB RAM (40F/60F) na 7.4.4+/7.6', 'Obsługiwane (odciążanie UDP w NP6XLite)', 'Nieobsługiwane (usunięte w 7.4.4+)', 'Usunięte na <=2GB; użyj FortiSASE PoP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zarządzany laptop nie nawiązuje połączenia ZTNA z błędem `TLS handshake alert: bad certificate` lub `403 Forbidden: Missing EMS Tag`, mimo że FortiClient jest połączony z EMS.',
          causes: [
            'EMS nie wystawił jeszcze lub nie zsynchronizował certyfikatu urządzenia FortiClient ZTNA do FortiGate albo zegar klienta/łańcuch CA nie przechodzą walidacji `client-cert enable`.',
            'Urządzenie nie przeszło reguły zgodności w EMS (np. wyłączony Windows Defender), co zmieniło jego dynamiczny tag z `EMS_Device_Compliant`.',
            'Simulated evidence: `diagnose wad debug` wypisuje `ztna_policy_check: no matching ems tag for uid <uuid>`.'
          ],
          resolution: [
            'Uruchom `diagnose endpoint fctems test-connectivity 1` oraz `diagnose firewall dynamic list` na FortiGate, aby zweryfikować telemetrię tagów EMS w czasie rzeczywistym.',
            'Sprawdź status `FortiClient Zero Trust Telemetry` na stacji końcowej i potwierdź obecność `ZTNA_Device_Cert` w magazynie certyfikatów Windows Personal.'
          ]
        },
        {
          symptom: 'Zespół inżynierów migruje wewnętrznego grubego klienta ERP na przekazywanie ZTNA TCP; logowanie początkowo działa, po czym aplikacja zawiesza się podczas drukowania raportów.',
          causes: [
            'Gruby klient ERP inicjuje wtórne wywołania zwrotne UDP lub połączenia SMB/RPC otwierane przez serwer w stronę IP klienta — ZTNA TCP forwarding obsługuje wyłącznie strumienie TCP otwierane przez klienta.',
            'Simulated evidence: `diagnose sniffer packet` na serwerze ERP wykazuje wychodzące próby połączeń TCP/445 lub UDP/138 porzucane w stronę interfejsu proxy.'
          ],
          resolution: [
            'Przenieś dwukierunkowe/UDP/callback aplikacje grubych klientów na `RA-IKEV2-TCP` (L3 Dial-Up IPsec), pozostawiając przepływy HTTPS/SSH/RDP na ZTNA Access Proxy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIE można wdrożyć ZTNA Access Proxy ani Agentless VPN na FortiGate 60F z FortiOS 7.6.3 i jakie są dwie wspierane alternatywy architektoniczne?',
          a: 'Bezpośrednia odpowiedź: FortiOS 7.4.4+ usunął funkcje oparte na proxy (w tym ZTNA Access Proxy i inspekcję proxy) z urządzeń posiadających <=2 GB RAM, a FortiOS 7.6.0+ wyciął SSL VPN (włącznie z trybem web/Agentless) na modelach <=2 GB RAM, takich jak 60F.\n\nMechanika i alternatywy: Alternatywa 1: zastosuj **Dial-Up IKEv2 IPsec** (UDP/4500 lub TCP/443) bezpośrednio na 60F w połączeniu z tagami ZTNA z FortiClient EMS egzekwowanymi w regułach L3 zapory (`ztna-status enable` — zauważ, że dopasowanie `ztna-ems-tag` w polityce działa bez uruchamiania lokalnego nasłuchu `wad` access-proxy!). Alternatywa 2: terminuj stacje zdalne w chmurowych PoP **FortiSASE** i kieruj ruch prywatny tunelami SPA IPsec/BGP do 60F/huba HQ.\n\nTypowy błąd: wpisywanie zapory oddziałowej 40F/60F jako węzła ZTNA Access Proxy w RFP bez weryfikacji macierzy funkcji 2 GB RAM.\n\nKryteria oceny: precyzyjnie wskazuje usunięcie proxy/SSL na 2 GB RAM, odróżnia dopasowanie L3 `ztna-ems-tag` w polityce od `wad` Access Proxy oraz proponuje FortiSASE SPA lub hub >=4 GB.',
          difficulty: 'Architect'
        },
        {
          q: 'Projektując dostęp zero-trust dla SSH/RDP, wewnętrznych aplikacji webowych i starszego wieloportowego klienta Windows ERP, dlaczego model hybrydowy IKEv2 + ZTNA przewyższa wymuszenie 100% aplikacji w ZTNA TCP forwarding?',
          a: 'Bezpośrednia odpowiedź: ZTNA TCP forwarding pośredniczy wyłącznie w gniazdach TCP inicjowanych przez klienta ponad HTTPS, podczas gdy starsi grubi klienci zależni od UDP, dynamicznych zakresów portów RPC lub połączeń zwrotnych z serwera zawodzą bez tunelu Layer-3 IKEv2 IPsec.\n\nMechanika i przykład: umieść przeglądarkowe Git/Jira i Bastion SSH/RDP za ZTNA Access Proxy (zerowa ekspozycja sieciowa, weryfikacja postawy przy każdym żądaniu), a podsieć starszego systemu ERP (`10.30.40.0/24`) przypnij ściśle do wąskiej polityki split-tunnel IKEv2 chronionej przez SAML + `ztna-ems-tag`.\n\nTypowy błąd: zakładanie, że ZTNA TCP forwarding jest uniwersalnym zamiennikiem L3 VPN dla każdego protokołu.\n\nKryteria oceny: rozróżnia limity proxy L4 TCP-forwarding od tunelowania L3 IPsec oraz egzekwuje kontrolę postawy o najniższych uprawnieniach w obu ścieżkach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Budowa hybrydowego planu segregacji ZTNA Access Proxy + IKEv2',
        objectives: [
          'Zweryfikować pojemność RAM oraz bezkolizyjne powiązania WAN IP/portów dla ZTNA VIP i IKEv2 TCP/443.',
          'Skonfigurować VIP `access-proxy` dla HTTPS `/erp` oraz przekazywania TCP `/tcp-ssh-rdp` kontrolowanego tagiem EMS.',
          'Przetestować wycofanie z polityki ZTNA proxy do IKEv2 split-tunnel bez przerywania pracy użytkowników.'
        ],
        steps: [
          'Potwierdź >=4 GB RAM przez `diagnose hardware sysinfo conserve` na maszynie/urządzeniu laboratoryjnym.',
          'Skonfiguruj `ZTNA-ACCESS-PROXY-VIP` na drugorzędnym adresie `203.0.113.51:443`, zachowując `203.0.113.50:443` wyłącznie dla IKEv2 TCP.',
          'Przetestuj dostęp HTTPS do `10.30.10.20:8443` oraz przekazywanie SSH do `10.30.20.15:22`, zapisując wynik `diagnose firewall access-proxy list`.',
          'Wstrzyknięcie awarii: wyłącz łączność z EMS lub usuń tag urządzenia, aby zaobserwować odmowę `wad`, po czym wykonaj deterministyczny rollback przez wyłączenie proxy-policy 1 i potwierdź osiągalność ERP przez IKEv2.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: forti-b3-np7-proxy-flow-2gb-limits
  // =========================================================================
  regTopic(
    'forti-b3-np7-proxy-flow-2gb-limits',
    {
      title: 'Матриця інспекції Flow проти Proxy у FortiOS 7.4/7.6, депрекації на 2 GB RAM і лічильники offload NP7',
      designBrief: 'Коректно обирайте інспекцію Flow проти Proxy в межах апаратних обмежень 2 GB RAM у FortiOS 7.4.4+/7.6, доводячи апаратне розвантаження NP7 SPU Fastpath і усуваючи вузькі місця TLS-інспекції через `ssl-exempt`.',
      overview: 'Починаючи з FortiOS 7.4.4 і далі в гілці 7.6.x, Fortinet остаточно прибрав функції на основі проксі з моделей FortiGate із <=2 GB RAM (варіанти 40F, 60E, 60F, 80E, 90E) — автоматично конвертуючи наявні proxy-політики у Flow-інспекцію та видаляючи ZTNA, WAF, ICAP, Explicit Proxy і L7 Virtual Servers під час оновлення. Водночас на потужних платформах NP7 неправильно налаштований Deep TLS Inspection, прогалини в `ssl-exempt` або зайвий режим Proxy замикають потоки в просторі користувача `wad` замість апаратного прискорення `ipsengine`/NP7. Інженери повинні досконало володіти матрицею Flow/Proxy, перевіркою 2 GB RAM і лічильниками `diagnose npu np7`.',
      keyConcepts: [
        {
          term: 'Депрекація proxy-функцій на 2 GB RAM (FortiOS 7.4.4+ / 7.6)',
          detail: 'Фізичні пристрої з <2,000 MB RAM (`diagnose hardware sysinfo conserve`) більше не підтримують `inspection-mode proxy`, ZTNA Access Proxy, Explicit/Transparent Web Proxy, L7 Virtual Servers, WAF, ICAP, Video Filter, Inline CASB, SSH Filter або проксі-інспекцію DoT/DoH (примітка: у FortiOS 7.6.5 повернено вузьку підтримку email proxy на окремих збірках — завжди звіряйте Release Notes цільового релізу!). Наявні proxy-політики при оновленні мовчки конвертуються в режим Flow.'
        },
        {
          term: 'Конвеєр Flow-Based (`ipsengine` + CP9/NP7) проти Proxy-Based (`wad`)',
          detail: 'Режим Flow пропускає пакети потоково inline через `ipsengine` + криптоприскорення CP9 і зберігає часткове або післяінспекційне прискорення NP7 (`auto-asic-offload enable`). Режим Proxy окремо термінує TCP-сокети клієнта й сервера у просторі користувача `wad` для повної буферизації корисного навантаження, перезапису HTTP-заголовків, ICAP та ZTNA — повністю минаючи швидкий шлях NP7.'
        },
        {
          term: 'Телеметрія NP7 і лічильники відкидань (`diagnose npu np7`)',
          detail: 'Аналізуйте `diagnose npu np7 session-stats` (активні розвантажені сесії проти відкинутих), `diagnose npu np7 pmon all 1` (насичення черг EIF), `diagnose npu np7 dce-all 0` (апаратні лічильники втрат/помилок) та `diagnose npu np7 port-list` (перевірка, що фізичні порти підключені до того самого NP7 через Internal Switch Fabric без міжпроцесорних вузьких місць).'
        },
        {
          term: 'Точковий `ssl-exempt` і дисципліна розвантаження Deep Inspection',
          detail: 'Високошвидкісні довірені резервні копії, оновлення ОС (`Microsoft.Update`), банківські/медичні API з certificate pinning і шифровані відеопотоки слід вибірково виключати через `config firewall ssl-ssh-profile -> config ssl-exempt` (точний FQDN/ISDB/категорія), зберігаючи ресурси CP9/WAD для реальної інспекції недовіреного веб/SaaS-трафіку.'
        }
      ],
      architectureDetails: [
        'Матриця платформ і політик: на межі ЦОД (`FortiGate 1800F`, подвійний NP7, 64 GB RAM): Політика 10 (`CORP-WEB-OUT`) використовує режим Flow + Deep Inspection (`ssl-ssh-profile "CORP-DEEP"`, `ips-sensor`, `webfilter`, `ssl-exempt` для pinned-програм/оновлень ОС), максимізуючи масштаб CP9 + `ipsengine`; Політика 12 (`ZTNA-OR-ICAP`) застосовує режим Proxy (`wad`) виключно для явної інспекції DLP/ICAP. У філії (`FortiGate 60F`, 2 GB RAM, SoC4, FortiOS 7.6.4): суворо режим Flow (`inspection-mode flow`) + `certificate-inspection` / вибірковий Flow Deep Inspection.',
        'Інтерфейси GUI та CLI: перевіряйте придатність RAM через `diagnose hardware sysinfo conserve` та `get system status`. Перевіряйте режим інспекції кожної політики через `show firewall policy <id>` (`set inspection-mode flow | proxy`). Інспектуйте апаратне розвантаження через `diagnose sys session list` (`npu_state`, `ofld-orig`/`ofld-reply`, `may_dirty`, `redir=1` при термінації в `wad`) і `diagnose npu np7 session-stats` / `pmon` / `dce-all 0`.',
        'Чому `diagnose sys session list` викриває приховані проксі-пастки: сесія, оброблена через `wad` (режим Proxy або виключно проксі-профіль UTM), показує прапорці `redir=1` / `proto_state` без `ofld-orig`/`ofld-reply`, що доводить відсутність NP7 Fastpath. На моделях 2 GB після оновлення з 7.2 на 7.4.4+/7.6 політики з проксі-профілями (наприклад, ICAP або WAF) втрачають ці функції або фіксують помилки розбору конфігу (`diagnose debug config-error-log read`).',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте Deep SSL Inspection на філійному FortiGate із 2 GB RAM без навантажувального тестування запасу пам’яті (`diagnose hardware sysinfo conserve`, пороги green/red conserve) під час пікового ранкового входу в SaaS. Ніколи не перемикайте завантажену 10G-політику з `flow` на `proxy` посеред дня — переведення тисяч потоків у `wad` миттєво підкидає CPU та здатне викликати conserve mode.',
        'Детермінований відкат: (1) Якщо CPU/RAM `wad` стрибають після додавання Proxy-інспекції або Deep SSL, негайно поверніть цей ID політики на `set inspection-mode flow` і `certificate-inspection` (або додайте важкий SaaS ISDB/FQDN у `ssl-exempt`); (2) Переконайтеся в `diagnose sys top 2 20`, що навантаження `wad` впало нижче 15%, а conserve mode знято (`diagnose hardware sysinfo conserve`); (3) Якщо в `diagnose npu np7 dce-all 0` з’являються апаратні втрати пакетів, перевірте `auto-asic-offload` або MTU/фрагментацію (`set honor-df` / `tcp-mss`), перш ніж вибірково вимикати offload для захвату.'
      ],
      cliTitles: [
        'Політика Flow із вибірковими винятками Deep SSL (`ssl-exempt`) проти цільової політики Proxy',
        'Перевірка 2 GB RAM, телеметрія розвантаження NP7 (`diagnose npu np7`) і відкат'
      ],
      expected: 'Simulated evidence: на 1800F (64 GB RAM, NP7) команда `diagnose hardware sysinfo conserve` звітує `total RAM: 65536 MB`, `conserve mode: off`; `diagnose npu np7 session-stats` підтверджує `42,100` розвантажених апаратних потоків із нулем відкидань у `dce-all 0`, а `diagnose sys session list` показує `ofld-orig` для виключених резервних копій, поки `wad` простоює на Flow-політиках.',
      comparisonTable: {
        title: 'Матриця інспекції та апаратного прискорення FortiOS 7.4.4+ / 7.6',
        headers: ['Функція / Режим', 'Моделі 2 GB RAM (40F/60F/80E)', 'Моделі >=4 GB RAM / VM', 'Статус NP7 Fastpath Offload'],
        rows: [
          ['Firewall L4 + `auto-asic-offload`', 'Повністю підтримується (SoC4/NP6XLite)', 'Повністю підтримується (NP7 line-rate)', '100% розвантажено після SYN'],
          ['Flow-Based UTM (`ipsengine` + CP9)', 'Підтримується (контролюйте запас RAM)', 'Повністю підтримується (високий масштаб)', 'Крипто/сигнатури CP9 + частковий NP7'],
          ['Proxy-Based UTM (`wad` / ICAP / DLP)', 'ВИДАЛЕНО у 7.4.4+ (конвертовано у Flow)', 'Підтримується (`wad` у user-space)', 'БЕЗ NP7 Fastpath (`redir=1` на CPU)'],
          ['ZTNA Access Proxy / WAF / Explicit Proxy', 'ВИДАЛЕНО у 7.4.4+', 'Підтримується (демон `wad`)', 'БЕЗ NP7 Fastpath (термінація в `wad`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після оновлення FortiGate 60F з 7.2.8 до 7.4.8 (або 7.6.4) правила Explicit Web Proxy і ZTNA повністю зникають, а решта політик раптово переходять у режим Flow.',
          causes: [
            'FortiGate 60F має 2 GB RAM (`<2000 MB`); FortiOS 7.4.4+ видалила всі функції проксі (`wad` explicit proxy, ZTNA, WAF, ICAP, proxy-інспекцію) на пристроях із 2 GB RAM і автоматично конвертувала сумісні політики у Flow.',
            'Simulated evidence: `diagnose hardware sysinfo conserve` показує `memory total: 1850 MB`, а `diagnose debug config-error-log read` фіксує видалені вузли `web-proxy` / `access-proxy`.'
          ],
          resolution: [
            'Перевіряйте бюджет RAM перед масовим оновленням за допомогою `diagnose hardware sysinfo conserve`. Перенесіть навантаження explicit proxy/ZTNA з філійних пристроїв 2 GB на хмарні PoP FortiSASE або регіональні/HQ хаби з >=4 GB до старту оновлення.'
          ]
        },
        {
          symptom: 'Корпоративний FortiGate у ЦОД із чипами NP7 щодня о 09:00 входить у Conserve Mode, хоча смуга інтерфейсів завантажена лише на 15% від 40G.',
          causes: [
            'Об’ємні оновлення ОС та хмарні потоки резервного копіювання потрапляють у Proxy-політику з Deep SSL Inspection (демон `wad` споживає 85%+ RAM/CPU, оминаючи швидкий шлях NP7).',
            'Simulated evidence: `diagnose sys top` показує 8 робочих процесів `wad` на 95% CPU, а `diagnose npu np7 session-stats` демонструє низьку частку розвантажених потоків поруч із `redir=1` у `diagnose sys session list`.'
          ],
          resolution: [
            'Переключіть загальні вихідні правила з `proxy` на інспекцію `flow`, якщо ICAP/DLP/ZTNA не потрібні явно, та додайте призначення OS-update / cloud-backup ISDB у `ssl-exempt`, щоб NP7 Fastpath чисто розвантажував об’ємні потоки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пряме оновлення FortiGate 60F до FortiOS 7.4.4+ або 7.6 може зламати правила Explicit Web Proxy, ZTNA Access Proxy і WAF — і яка одна CLI-команда заздалегідь виявляє придатність апаратури?',
          a: 'Пряма відповідь: FortiOS 7.4.4+ видалила інспекцію на основі проксі, ZTNA Access Proxy, Explicit Proxy, WAF, ICAP і L7 Virtual Servers з усіх моделей із <=2 GB RAM (таких як 40F/60F/80E); виконайте `diagnose hardware sysinfo conserve` перед оновленням, щоб перевірити, чи перевищує загальна пам’ять RAM 2,000 MB.\n\nМеханіка та виправлення: на зачеплених моделях із 2 GB наявні proxy-політики автоматично конвертуються в режим Flow, а об’єкти лише-для-проксі видаляються під час завантаження (`diagnose debug config-error-log read`). Перед оновленням винесіть ролі ZTNA/Explicit Proxy на FortiSASE або моделі >=4 GB.\n\nТипова помилка: перевіряти лише FortiOS Upgrade Path Tool без читання приміток до випуску щодо видалення функцій на 2 GB RAM.\n\nКритерії оцінювання: називає `diagnose hardware sysinfo conserve` (<2000 MB), перелічує видалені проксі-функції та пропонує міграцію на FortiSASE або хаб >=4 GB.',
          difficulty: 'Principal'
        },
        {
          q: 'Як довести через CLI FortiOS, що високошвидкісний HTTPS-потік оминає апаратне розвантаження NP7 через термінацію в проксі `wad`, а не через flow-інспекцію `ipsengine`?',
          a: 'Пряма відповідь: перевірте `diagnose sys session list` на наявність `ofld-orig`/`ofld-reply` (розвантажено на NP7) проти `redir=1` / відсутності прапорців offload `npu` (проксі-термінація на CPU в `wad`), а також зіставте з `diagnose npu np7 session-stats` і `diagnose sys top`.\n\nМеханіка та виправлення: режим Flow (`ipsengine`) + `ssl-exempt` зберігає апаратне прискорення для виключених/неінспектованих масових передач і криптоприскорення CP9 для інспектованих потоків, тоді як `inspection-mode proxy` примушує до повної термінації TCP у просторі користувача `wad`, обмежуючи пропускну здатність потужністю основного CPU.\n\nТипова помилка: вмикати `auto-asic-offload enable` у політиці фаєрвола, вважаючи, що це перекриває `inspection-mode proxy` (ні — режим proxy завжди оминає NP7 Fastpath).\n\nКритерії оцінювання: протиставляє `ofld-orig`/`ofld-reply` та `redir=1`, посилається на `diagnose npu np7 session-stats` і пояснює неможливість offload для `wad`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: аудит придатності 2 GB RAM, порівняння offload Flow проти Proxy і налаштування `ssl-exempt`',
        objectives: [
          'Перевірити обсяг RAM через `diagnose hardware sysinfo conserve` і провести аудит політик на залежності від проксі.',
          'Порівняти прапорці offload/redirect у `diagnose sys session list` між політиками Flow і Proxy та перевірити обхід через `ssl-exempt`.'
        ],
        steps: [
          'Виконайте `diagnose hardware sysinfo conserve` та `show firewall policy | grep -f "inspection-mode proxy"` для інвентаризації проксі-правил.',
          'На лабораторному пристрої >=4 GB протестуйте Політику 10 у режимі `flow` проти режиму `proxy` (`wad` активний), фіксуючи `diagnose sys session list` і `diagnose wad stats memory`.',
          'Додайте синтетичне високошвидкісне призначення резервного копіювання до `ssl-exempt` у `CORP-DEEP-TUNED` і підтвердьте, що видавець TLS залишається оригінальним сертифікатом сервера (обхід), тоді як сторонній HTTPS лишається під Deep Inspection.',
          'Внесення збою: тимчасово перемкніть Політику 10 у `proxy` без `ssl-exempt` під сплеском навантаження, щоб зафіксувати ріст CPU/пам’яті `wad`, потім виконайте відкат на `flow` + `certificate-inspection`.'
        ]
      }
    },
    {
      title: 'Macierz inspekcji Flow vs Proxy w FortiOS 7.4/7.6, wycofania na 2 GB RAM i liczniki offloadu NP7',
      designBrief: 'Dobieraj precyzyjnie inspekcję Flow vs Proxy w ramach ograniczeń sprzętowych 2 GB RAM w FortiOS 7.4.4+/7.6, potwierdzając sprzętowy fastpath NP7 SPU i izolując wąskie gardła inspekcji TLS przez `ssl-exempt`.',
      overview: 'Począwszy od FortiOS 7.4.4 i dalej w gałęzi 7.6.x, Fortinet trwale usunął funkcje oparte na proxy z modeli FortiGate wyposażonych w <=2 GB RAM (warianty 40F, 60E, 60F, 80E, 90E) — automatycznie konwertując istniejące polityki proxy do inspekcji Flow i usuwając podczas aktualizacji ZTNA, WAF, ICAP, Explicit Proxy oraz L7 Virtual Servers. Jednocześnie na wydajnych platformach NP7 źle skonfigurowany Deep TLS Inspection, braki w `ssl-exempt` lub zbędny tryb Proxy zamykają strumienie w przestrzeni użytkownika `wad` zamiast sprzętowej akceleracji `ipsengine`/NP7. Inżynierowie muszą opanować dokładną macierz Flow/Proxy, weryfikację 2 GB RAM oraz liczniki `diagnose npu np7`.',
      keyConcepts: [
        {
          term: 'Wycofanie funkcji proxy na 2 GB RAM (FortiOS 7.4.4+ / 7.6)',
          detail: 'Urządzenia fizyczne z <2,000 MB RAM (`diagnose hardware sysinfo conserve`) nie obsługują już `inspection-mode proxy`, ZTNA Access Proxy, Explicit/Transparent Web Proxy, L7 Virtual Servers, WAF, ICAP, Video Filter, Inline CASB, SSH Filter ani inspekcji proxy DoT/DoH (uwaga: FortiOS 7.6.5 przywrócił wąskie wsparcie email proxy na wybranych kompilacjach — zawsze weryfikuj Release Notes docelowego wydania!). Istniejące polityki proxy po cichu przechodzą w tryb Flow przy aktualizacji.'
        },
        {
          term: 'Potok Flow-Based (`ipsengine` + CP9/NP7) vs Proxy-Based (`wad`)',
          detail: 'Tryb Flow przetwarza pakiety strumieniowo inline przez `ipsengine` + wsparcie kryptograficzne CP9 i zachowuje częściową/poinspekcyjną akcelerację NP7 (`auto-asic-offload enable`). Tryb Proxy osobno terminuje gniazda TCP klienta i serwera w przestrzeni użytkownika `wad` w celu pełnego buforowania ładunku, przepisywania nagłówków HTTP, ICAP i ZTNA — całkowicie omijając szybką ścieżkę NP7.'
        },
        {
          term: 'Telemetria NP7 i liczniki odrzuceń (`diagnose npu np7`)',
          detail: 'Analizuj `diagnose npu np7 session-stats` (aktywne odciążone sesje vs odrzucone), `diagnose npu np7 pmon all 1` (nasycenie kolejek EIF), `diagnose npu np7 dce-all 0` (sprzętowe liczniki odrzuceń/błędów) oraz `diagnose npu np7 port-list` (potwierdzenie, że porty fizyczne mapują się na ten sam układ NP7 przez Internal Switch Fabric bez wąskich gardeł między układami NP).'
        },
        {
          term: 'Selektywne `ssl-exempt` i dyscyplina odciążania Deep Inspection',
          detail: 'Wysokoprzepustowe zaufane kopie zapasowe, aktualizacje OS (`Microsoft.Update`), API bankowe/medyczne z przypiętymi certyfikatami oraz szyfrowane strumienie wideo powinny być selektywnie omijane przez `config firewall ssl-ssh-profile -> config ssl-exempt` (dokładny FQDN/ISDB/kategoria), oszczędzając zasoby CP9/WAD dla właściwej inspekcji niezaufanego ruchu web/SaaS.'
        }
      ],
      architectureDetails: [
        'Macierz platform i polityk: na brzegu DC (`FortiGate 1800F`, podwójny NP7, 64 GB RAM): Polityka 10 (`CORP-WEB-OUT`) stosuje tryb Flow + Deep Inspection (`ssl-ssh-profile "CORP-DEEP"`, `ips-sensor`, `webfilter`, `ssl-exempt` dla aplikacji pinned i aktualizacji OS), maksymalizując skalę CP9 + `ipsengine`; Polityka 12 (`ZTNA-OR-ICAP`) używa trybu Proxy (`wad`) wyłącznie dla jawnej inspekcji DLP/ICAP. W oddziale (`FortiGate 60F`, 2 GB RAM, SoC4, FortiOS 7.6.4): wyłącznie tryb Flow (`inspection-mode flow`) + `certificate-inspection` / selektywny Flow Deep Inspection.',
        'Powierzchnie inspekcji GUI i CLI: potwierdzaj dostępność RAM przez `diagnose hardware sysinfo conserve` oraz `get system status`. Sprawdzaj tryb inspekcji na regule przez `show firewall policy <id>` (`set inspection-mode flow | proxy`). Kontroluj odciążanie sprzętowe za pomocą `diagnose sys session list` (`npu_state`, `ofld-orig`/`ofld-reply`, `may_dirty`, `redir=1` przy terminacji w `wad`) oraz `diagnose npu np7 session-stats` / `pmon` / `dce-all 0`.',
        'Dlaczego `diagnose sys session list` demaskuje ukryte pułapki proxy: sesja obsługiwana przez `wad` (tryb Proxy lub profil UTM dostępny tylko w proxy) ma flagi `redir=1` / `proto_state` bez `ofld-orig`/`ofld-reply`, dowodząc, że ruch nigdy nie trafił na ścieżkę NP7 fastpath. Na modelach 2 GB po aktualizacji z 7.2 do 7.4.4+/7.6 polityki odwołujące się do profili wyłącznie-proxy (jak ICAP lub WAF) tracą te funkcje lub zgłaszają błędy parsera (`diagnose debug config-error-log read`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj Deep SSL Inspection na oddziałowym FortiGate z 2 GB RAM bez testów obciążeniowych zapasu pamięci (`diagnose hardware sysinfo conserve`, progi green/red conserve) w godzinach porannego szczytu logowań SaaS. Nigdy nie przełączaj ruchliwej polityki 10G z `flow` na `proxy` w ciągu dnia — skierowanie tysięcy przepływów do `wad` gwałtownie obciąża CPU i może wywołać natychmiastowy tryb conserve mode.',
        'Deterministyczna procedura wycofania zmian: (1) Jeśli CPU/RAM `wad` poszybują po dodaniu inspekcji Proxy lub Deep SSL, natychmiast cofnij ten pojedynczy ID polityki na `set inspection-mode flow` i `certificate-inspection` (lub dodaj ciężki SaaS ISDB/FQDN do `ssl-exempt`); (2) Sprawdź w `diagnose sys top 2 20`, czy użycie `wad` spadło poniżej 15% i tryb conserve mode ustąpił (`diagnose hardware sysinfo conserve`); (3) Gdy w `diagnose npu np7 dce-all 0` pojawią się odrzucenia pakietów NP7, zweryfikuj `auto-asic-offload` lub MTU/fragmentację (`set honor-df` / `tcp-mss`) przed selektywnym wyłączeniem offloadu do przechwycenia ruchu.'
      ],
      cliTitles: [
        'Polityka Flow z selektywnymi wyjątkami Deep SSL (`ssl-exempt`) vs celowana polityka Proxy',
        'Weryfikacja 2 GB RAM, telemetria odciążania NP7 (`diagnose npu np7`) i wycofanie zmian'
      ],
      expected: 'Simulated evidence: na 1800F (64 GB RAM, NP7) `diagnose hardware sysinfo conserve` raportuje `total RAM: 65536 MB`, `conserve mode: off`; `diagnose npu np7 session-stats` potwierdza `42,100` odciążonych przepływów sprzętowych z zerowymi odrzuceniami w `dce-all 0`, a `diagnose sys session list` pokazuje `ofld-orig` dla wykluczonych kopii zapasowych, podczas gdy `wad` pozostaje bezczynny na regułach Flow.',
      comparisonTable: {
        title: 'Macierz inspekcji i akceleracji sprzętowej FortiOS 7.4.4+ / 7.6',
        headers: ['Funkcja / Tryb', 'Modele 2 GB RAM (40F/60F/80E)', 'Modele >=4 GB RAM / VM', 'Status NP7 Fastpath Offload'],
        rows: [
          ['Firewall L4 + `auto-asic-offload`', 'Pełne wsparcie (SoC4/NP6XLite)', 'Pełne wsparcie (NP7 line-rate)', '100% odciążone po SYN'],
          ['Flow-Based UTM (`ipsengine` + CP9)', 'Wspierane (pilnuj zapasu RAM)', 'Pełne wsparcie (wysoka skala)', 'Krypto/sygnatury CP9 + częściowy NP7'],
          ['Proxy-Based UTM (`wad` / ICAP / DLP)', 'USUNIĘTE w 7.4.4+ (konwersja do Flow)', 'Wspierane (`wad` w przestrzeni użytkownika)', 'BRAK NP7 fastpath (`redir=1` na CPU)'],
          ['ZTNA Access Proxy / WAF / Explicit Proxy', 'USUNIĘTE w 7.4.4+', 'Wspierane (demon `wad`)', 'BRAK NP7 fastpath (terminacja w `wad`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po aktualizacji FortiGate 60F z 7.2.8 do 7.4.8 (lub 7.6.4) reguły Explicit Web Proxy i ZTNA całkowicie znikają, a pozostałe polityki nagle przełączają się na tryb Flow.',
          causes: [
            'FortiGate 60F posiada 2 GB RAM (`<2000 MB`); FortiOS 7.4.4+ usunął wszystkie funkcje proxy (`wad` explicit proxy, ZTNA, WAF, ICAP, inspekcję proxy) na modelach 2 GB RAM i automatycznie przekonwertował zgodne reguły do Flow.',
            'Simulated evidence: `diagnose hardware sysinfo conserve` wyświetla `memory total: 1850 MB`, a `diagnose debug config-error-log read` rejestruje usunięte węzły `web-proxy` / `access-proxy`.'
          ],
          resolution: [
            'Weryfikuj budżet RAM przed aktualizacją floty przez `diagnose hardware sysinfo conserve`. Zmigruj zadania explicit proxy/ZTNA z oddziałów 2 GB na chmurowe PoP FortiSASE albo huby HQ/regionalne z >=4 GB przed wykonaniem aktualizacji.'
          ]
        },
        {
          symptom: 'Korporacyjny FortiGate w DC z układami NP7 wchodzi w Conserve Mode każdego ranka o 09:00, podczas gdy obciążenie łączy nie przekracza 15% z 40G.',
          causes: [
            'Masowe aktualizacje OS i chmurowe strumienie kopii zapasowych trafiają w regułę Proxy z Deep SSL Inspection (demon `wad` pochłania ponad 85% RAM/CPU, omijając szybką ścieżkę NP7).',
            'Simulated evidence: `diagnose sys top` pokazuje 8 procesów roboczych `wad` z 95% użycia CPU, a `diagnose npu np7 session-stats` wykazuje niski udział sesji odciążonych obok `redir=1` w `diagnose sys session list`.'
          ],
          resolution: [
            'Przełącz ogólne reguły wyjściowe z `proxy` na inspekcję `flow`, chyba że ICAP/DLP/ZTNA jest jawnie wymagane, i dopisz cele aktualizacji OS / kopii chmurowych ISDB do `ssl-exempt`, aby NP7 fastpath odciążał transfery masowe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego aktualizacja FortiGate 60F bezpośrednio do FortiOS 7.4.4+ lub 7.6 może uszkodzić reguły Explicit Web Proxy, ZTNA Access Proxy i WAF — i które jedno polecenie CLI ujawnia kwalifikowalność sprzętu z wyprzedzeniem?',
          a: 'Bezpośrednia odpowiedź: FortiOS 7.4.4+ usunął inspekcję opartą na proxy, ZTNA Access Proxy, Explicit Proxy, WAF, ICAP oraz L7 Virtual Servers ze wszystkich modeli z <=2 GB RAM (jak 40F/60F/80E); wykonaj `diagnose hardware sysinfo conserve` przed aktualizacją, aby sprawdzić, czy całkowita pamięć RAM przekracza 2,000 MB.\n\nMechanika i naprawa: na objętych tym jednostkach 2 GB istniejące polityki proxy konwertują się automatycznie do trybu Flow, a obiekty wyłącznie proxy są usuwane przy rozruchu (`diagnose debug config-error-log read`). Przed aktualizacją odciąż zadania ZTNA/Explicit Proxy do FortiSASE lub modeli >=4 GB.\n\nTypowy błąd: sprawdzanie wyłącznie narzędzia FortiOS Upgrade Path Tool bez przeczytania informacji o wydaniu dotyczących usunięcia funkcji na 2 GB RAM.\n\nKryteria oceny: wskazuje `diagnose hardware sysinfo conserve` (<2000 MB), wymienia usunięte funkcje proxy i proponuje migrację do FortiSASE lub huba >=4 GB.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak udowodnić z poziomu CLI FortiOS, że szybki przepływ HTTPS omija sprzętowy offload NP7 z powodu terminacji w proxy `wad`, a nie inspekcji strumieniowej `ipsengine`?',
          a: 'Bezpośrednia odpowiedź: sprawdź `diagnose sys session list` pod kątem `ofld-orig`/`ofld-reply` (odciążone w NP7) względem `redir=1` / braku flag offloadu `npu` (terminacja proxy przez CPU `wad`) oraz skoreluj to z `diagnose npu np7 session-stats` i `diagnose sys top`.\n\nMechanika i naprawa: tryb Flow (`ipsengine`) + `ssl-exempt` zachowuje akcelerację sprzętową dla wykluczonych transferów masowych oraz akcelerację kryptograficzną CP9 dla strumieni poddanych inspekcji, natomiast `inspection-mode proxy` wymusza pełną terminację TCP w przestrzeni użytkownika `wad`, ograniczając przepustowość do wydajności głównego CPU.\n\nTypowy błąd: włączenie `auto-asic-offload enable` w polityce zapory z przekonaniem, że nadpisuje to `inspection-mode proxy` (nie nadpisuje — tryb proxy zawsze omija NP7 fastpath).\n\nKryteria oceny: zestawia `ofld-orig`/`ofld-reply` vs `redir=1`, cytuje `diagnose npu np7 session-stats` i wyjaśnia brak odciążania dla `wad`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt kwalifikowalności 2 GB RAM, porównanie offloadu sesji Flow vs Proxy i strojenie `ssl-exempt`',
        objectives: [
          'Sprawdzić pojemność RAM przez `diagnose hardware sysinfo conserve` i zinwentaryzować polityki pod kątem zależności proxy.',
          'Porównać flagi offload/redirect w `diagnose sys session list` między regułami Flow i Proxy oraz zweryfikować omijanie przez `ssl-exempt`.'
        ],
        steps: [
          'Uruchom `diagnose hardware sysinfo conserve` oraz `show firewall policy | grep -f "inspection-mode proxy"`, aby zinwentaryzować reguły proxy.',
          'Na urządzeniu laboratoryjnym >=4 GB przetestuj Politykę 10 w trybie `flow` vs `proxy` (aktywny `wad`), rejestrując `diagnose sys session list` i `diagnose wad stats memory`.',
          'Dodaj syntetyczny cel kopii zapasowych o dużej przepływności do `ssl-exempt` w `CORP-DEEP-TUNED` i potwierdź, że wystawca certyfikatu TLS pozostaje oryginalnym certyfikatem serwera (obejście), podczas gdy pozostały ruch HTTPS podlega Deep Inspection.',
          'Wstrzyknięcie awarii: tymczasowo przełącz Politykę 10 na `proxy` bez `ssl-exempt` pod obciążeniem impulsowym, aby zaobserwować wzrost CPU/pamięci `wad`, a następnie wykonaj rollback do `flow` + `certificate-inspection`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: forti-b3-sslvpn-ikev2-tcp443-migration
  // =========================================================================
  regTopic(
    'forti-b3-sslvpn-ikev2-tcp443-migration',
    {
      title: 'Видалення SSL VPN Tunnel Mode у FortiOS 7.6.3+ та міграція на Dial-Up IKEv2 поверх TCP/443',
      designBrief: 'Замініть застарілий SSL VPN tunnel mode перед оновленням до FortiOS 7.6.3+, використовуючи IKEv2 Dial-Up IPsec з транспортною інкапсуляцією TCP/443 та автентифікацією SAML/EAP без порушення прослуховувачів HTTPS адміністратора.',
      overview: 'Починаючи з FortiOS 7.6.0 на моделях із 2 GB RAM та на ВСІХ платформах FortiGate у FortiOS 7.6.3, Fortinet остаточно видалив SSL VPN tunnel mode (тунельні функції `vpn ssl settings`) і перейменував портальний режим лише в браузері на Agentless VPN. Критично важливо, що скрипт оновлення прошивки НЕ конвертує автоматично портали SSL VPN, пули IP, маршрути split-tunnel або політики фаєрвола в еквіваленти IPsec — пряме оновлення мовчки видаляє віддалений доступ. Продуктивні мережі повинні побудувати паралельний шлюз IKEv2 Dial-Up IPsec, здатний працювати через UDP/4500 з резервом TCP/443 (`set transport tcp`, `set ike-tcp-port 443`), усунувши конфлікти портів GUI/VIP ще до вікна оновлення.',
      keyConcepts: [
        {
          term: 'Межа оновлення без автоміграції (7.6.0 проти 7.6.3)',
          detail: 'FortiOS 7.6.0 видалила обидва режими SSL VPN (tunnel та web) на пристроях із <=2 GB RAM (40F/60F/61F). FortiOS 7.6.3 видалила SSL VPN tunnel mode на кожній моделі FortiGate без винятку. Валідація оновлення (`diagnose debug config-error-log read`) фіксує відкинуті політики `ssl.root` після перезавантаження — автоматичного перетворення в `phase1-interface` не існує.'
        },
        {
          term: 'Механіка IPsec-over-TCP (`set transport tcp` та `ike-tcp-port`)',
          detail: 'На відміну від TLS/DTLS SSL VPN (який термінував TLS у просторі користувача `sslvpnd` та інкапсулював кадри PPP/IP), IKEv2 поверх TCP інкапсулює RFC 7296 IKEv2 і пакети ESP всередині TCP-потоку (`ike-tcp-port`, налаштовується на `443`). Після задання `ike-tcp-port` у `config system settings` зміна цього параметра перериває та перезапускає активні TCP-інкапсульовані тунелі.'
        },
        {
          term: 'Конфлікт прослуховувача TCP/443 (`admin-sport` проти `ike-tcp-port` проти VIP)',
          detail: 'Налаштування `ike-tcp-port 443` завершується помилкою або створює колізію, якщо WAN-інтерфейси відкривають HTTPS GUI-керування FortiGate (`admin-sport 443` з `allowaccess https`) або мають зовнішній VIP на TCP/443 на тій самій IP-адресі. Завжди переносьте `admin-sport` (наприклад, на 8443/OOB) або прив’язуйте Dial-Up IKEv2 до виділеного вторинного WAN IP чи loopback.'
        },
        {
          term: 'Компроміси TLS/DTLS SSL VPN проти IPsec UDP/4500 та IPsec TCP/443',
          detail: 'UDP/4500 IPsec забезпечує повне апаратне розвантаження NP7/CP9 і уникає деградації TCP-over-TCP, тоді як TCP/443 IPsec гарантує проходження крізь суворі готельні/аеропортові проксі ціною head-of-line блокування TCP при втратах пакетів. Режим `Auto` у FortiClient 7.4.1+ (`<transport_mode>2</transport_mode>`) спершу пробує UDP і перемикається на TCP за потреби.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: корпоративний шлюз `FW-EDGE-01` (FortiOS 7.6.3+, подвійний WAN `wan1` `198.51.100.10/29` для вхідного VPN, `port10` OOB-керування `10.250.0.10/24`) з’єднує віддалені кінцеві точки FortiClient 7.4.4+ (`10.212.40.10–10.212.40.250`, шлюз `10.212.40.1`) з внутрішнім Corp ERP (`10.20.10.0/24`) і DNS (`10.20.5.53`). SAML IdP (`Entra/Okta`) перенаправляє на `https://vpn.example.invalid:9443/remote/saml/login` (або консолідований `443` на виділеній loopback/WAN2 IP).',
        'Інтерфейси GUI та CLI: перевіряйте глобальний TCP-порт і прив’язки прослуховувача SAML у CLI (`show system settings`, `show system global`) та у `VPN > IPsec Tunnels` / `System > Settings` у GUI. Моніторте живе узгодження тунелів за допомогою `diagnose vpn ike gateway list name RA-IKEV2-TCP`, `diagnose vpn tunnel list` і `diagnose debug application samld -1`.',
        'Застосовність до версій і заліза: `set transport tcp` вимагає FortiOS 7.4.2+/7.6.x на FortiGate (7.6.3+ чисто підтримує кастомний TCP 443 dial-up разом з оновленим `auth-ike-saml-port`) і FortiClient 7.4.1+ (7.4.4+ допускає виключно IKEv2). Зважайте, що інкапсульований у TCP ESP не може оминути TCP-стек CPU в чистий NP7 UDP Fastpath, тож розраховуйте CPU філій/HQ із запасом ~20–30% на користувачів у режимі TCP fallback.',
        'Передумови та попередження про операційний ризик: ніколи не змінюйте `set ike-tcp-port` або `set admin-sport` через активну WAN-сесію SSH/HTTPS без OOB-консолі або резервного інтерфейсу керування (`mgmt`). Зміна `ike-tcp-port` скидає наявні шлюзи IPsec-over-TCP, а видалення `allowaccess https` на WAN без перенесення портів адміністрування заблокує віддалене відновлення через GUI.',
        'Детермінований відкат: (1) Залишайте старий `ssl.root` недоторканим під час паралельного тестування до 7.6.3; (2) Якщо Dial-Up IKEv2 TCP/443 порушує наявні VIP або адмін-доступ, поверніть `set admin-sport 443` і приберіть `set ike-tcp-port` (`unset ike-tcp-port`) через `mgmt` OOB; (3) Вимкніть нові політики dial-up фаєрвола та поверніть пілотних користувачів на доапгрейдний профіль SSL VPN (можливо лише до оновлення вище 7.6.2).'
      ],
      cliTitles: [
        'FortiOS 7.6.3+ Dial-Up IKEv2 поверх TCP/443 з автентифікацією SAML та виділеним WAN ingress',
        'Передапгрейдний аудит, перевірка IKEv2 TCP/443 і детермінований відкат'
      ],
      expected: 'Simulated evidence: `diagnose sys tcpsock` показує, що демон IKE TCP прив’язаний до `0.0.0.0:443`, `samld` прив’язаний до `:9443`, а адмін-HTTPS перенесено на `:8443`. `diagnose vpn ike gateway list name RA-IKEV2-TCP` звітує `version: 2`, `transport: tcp/443`, `mode-cfg IP: 10.212.40.10`, `EAP user: j.doe@example.invalid` і зростаючі лічильники пакетів `enc`/`dec`.',
      comparisonTable: {
        title: 'Порівняння транспортів віддаленого доступу (FortiOS 7.4 -> 7.6.3+)',
        headers: ['Транспортна архітектура', 'Статус у FortiOS 7.6.3+', 'Проходження фаєрволів', 'Апаратне розвантаження і ризик пропускної здатності'],
        rows: [
          ['SSL VPN Tunnel Mode (TLS/DTLS)', 'Видалено на всіх моделях', 'TCP/443 та UDP/443', 'Вузьке місце `sslvpnd` у user-space; нульова автоміграція при оновленні'],
          ['IKEv2 IPsec (UDP 500/4500)', 'Основний рекомендований за замовчуванням', 'Вимагає UDP 500/4500', 'Повне апаратне розвантаження NP7/CP9; немає колапсу TCP-over-TCP'],
          ['IKEv2 IPsec поверх TCP/443', 'Рекомендований резерв (7.6.3+)', 'Проходить крізь суворі проксі лише з TCP/443', 'Накладні витрати CPU на TCP-фреймінг; конфліктує, якщо VIP/GUI займає ту саму IP:443'],
          ['Agentless VPN (колишній Web Mode)', 'Підтримується на моделях >2GB RAM', 'Браузерний реверс-проксі HTTPS', 'Лише безклієнтські закладки HTTP/RDP/SSH; без товстих клієнтських програм']
        ]
      },
      troubleshooting: [
        {
          symptom: 'FortiGate відхиляє `set ike-tcp-port 443` або віддалені клієнти отримують сторінку входу адміна HTTP / скидання TLS при наборі VPN по TCP/443.',
          causes: [
            'На WAN-інтерфейсі в `allowaccess` увімкнено `https`, поки глобальний `admin-sport` досі дорівнює `443`, або DNAT VIP транслює `wan1:443` на внутрішній реверс-проксі.',
            'Simulated evidence: `diagnose sys tcpsock` показує, що порт `0.0.0.0:443` утримує `httpsd` замість прослуховувача IKE TCP.'
          ],
          resolution: [
            'Приберіть керування з WAN (лишіть лише `set allowaccess ping`) і змініть `set admin-sport 8443`, або виділіть окрему вторинну WAN IP / Loopback VIP суто для IKEv2 TCP/443.',
            'Перевірте власника сокета командою `diagnose sys tcpsock | grep :443` і переконайтеся, що сокет тримає `ike`, перш ніж повторювати підключення FortiClient.'
          ]
        },
        {
          symptom: 'Оновлення з FortiOS 7.4.8 до 7.6.3 завершилося успішно, але кожен віддалений працівник не може підключитися, а правила `ssl.root` зникли.',
          causes: [
            'SSL VPN tunnel mode було вирізано під час завантаження 7.6.3 без конвертації налаштувань `vpn ssl` чи політик фаєрвола `ssl.root`.',
            'Simulated evidence: `diagnose debug config-error-log read` показує `parse error: ssl.root interface not found` для старих ID політик 12–19.'
          ],
          resolution: [
            'Негайне пом’якшення: розгорніть заздалегідь підготовлені Phase 1/2 для `RA-IKEV2-TCP` і політики фаєрвола з посиланням на ту саму групу користувачів `VPN-CORP-SAML` та маршрути split-include `10.212.40.0/24`.',
            'Якщо потрібен екстрений відкат і обладнання підтримує 7.4, відновіть доапгрейдний зашифрований бекап конфігурації на знижений до 7.4.8 розділ флеш через консоль.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Підприємство на FortiOS 7.4.8 планує оновлення «на місці» до 7.6.3 наступних вихідних і очікує, що чинні політики SSL VPN працюватимуть, доки в наступному кварталі розгорнуть IPsec. Що станеться насправді та як правильно побудувати перехід?',
          a: 'Пряма відповідь: оновлення до FortiOS 7.6.3 негайно видаляє функціонал SSL VPN tunnel mode і відкидає політики тунельного режиму `ssl.root` без жодної автоматичної міграції, спричиняючи повний блекаут віддаленого доступу.\n\nАрхітектурна механіка та приклад: у FortiOS 7.6.3 тунельний режим `sslvpnd` прибрано на всіх моделях (web mode лишається лише як Agentless VPN на підтримуваних моделях >2GB; водночас ще в 7.6.0 обидва режими прибрано на <=2 GB RAM). Потрібно розгорнути паралельний dial-up шлюз `RA-IKEV2-TCP` (наприклад, на вторинній IP `wan1` `198.51.100.11` із `set ike-version 2`, `set transport tcp`, `set ike-tcp-port 443`, `set auth-ike-saml-port 9443`), розіслати двопрофільні конфігурації FortiClient 7.4.4+ через EMS, перевести 100% активних користувачів ще на 7.4.x і запровадити передапгрейдну перевірку нульового використання `show firewall policy | grep ssl.root`.\n\nТипова помилка та уточнення: задання `ike-tcp-port 443` без перевірки `admin-sport` або зовнішніх HTTPS VIP створює тихий конфлікт портів на TCP/443.\n\nКритерії оцінювання: кандидат визначає видалення без міграції у 7.6.3 (та відмінність 7.6.0 для 2 GB), паралельну підготовку на 7.4.x, запобігання колізії слухача TCP/443 та завчасне розгортання клієнтів EMS перед прошивкою.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому IPsec-over-TCP/443 зазнає падіння пропускної здатності на готельному Wi-Fi із втратами пакетів порівняно з UDP/4500 IPsec, і як налаштувати FortiClient + FortiGate для поєднання переваг обох?',
          a: 'Пряма відповідь: IPsec-over-TCP породжує head-of-line блокування TCP-over-TCP, коли внутрішні TCP-застосунки повторно передають пакети одночасно із зовнішнім TCP-тунелем інкапсуляції, а ESP у TCP-кадрах оминає чистий апаратний Fastpath UDP на NPU.\n\nМеханіка та конфігурація: налаштуйте FortiGate із двоїстим або виділеними шлюзами Phase 1 — або запустіть FortiClient 7.4.1+ у транспортному режимі `Auto` (`<transport_mode>2</transport_mode>`), щоб кінцеві точки за замовчуванням узгоджували апаратно прискорений UDP/4500 і автоматично переходили на TCP/443 лише за суворими проксі/порталами. Тримайте налаштований `tcp-mss` (`1350–1360` на VPN-політиці) для запобігання зовнішній фрагментації.\n\nТипова помилка: примусово садити всіх користувачів назавжди в `transport_mode = 1` (лише TCP), без потреби подвоюючи навантаження CPU на HQ.\n\nКритерії оцінювання: пояснює взаємодію перевантаження TCP-over-TCP, різницю між offload UDP на NP7 і CPU TCP, а також перемикання FortiClient Auto transport.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: паралельне переключення до 7.6.3 з SSL VPN на Dial-Up IKEv2 поверх TCP/443',
        objectives: [
          'Перенести адмін-порт HTTPS FortiGate та перевірити прив’язки сокетів без втрати OOB-доступу.',
          'Налаштувати IKEv2 Dial-Up IPsec поверх TCP/443 з Mode-Cfg split tunneling і EAP/SAML.',
          'Зімітувати конфлікт порту TCP/443 і виконати детермінований відкат.'
        ],
        steps: [
          'Перевірте OOB-доступ через `mgmt` (`10.250.0.10/24`), після чого перенесіть `admin-sport` на `8443` і задайте `ike-tcp-port 443`.',
          'Створіть `RA-IKEV2-TCP` на `wan1` (`198.51.100.10`), призначивши пул `10.212.40.10–250` і split-include `10.20.10.0/24`.',
          'Переконайтеся, що `diagnose sys tcpsock | grep :443` показує порт 443 за IKE, і протестуйте сесію FortiClient 7.4.4+.',
          'Внесення збою: тимчасово додайте тестовий VIP `198.51.100.10:443` або поверніть `admin-sport 443`, зафіксуйте збій рукостискання в `diagnose debug application ike -1`, а потім виконайте команди відкату до базового стану.'
        ]
      }
    },
    {
      title: 'Usunięcie trybu tunelowego SSL VPN w FortiOS 7.6.3+ i migracja do Dial-Up IKEv2 po TCP/443',
      designBrief: 'Zastąp starszy tryb tunelowy SSL VPN przed aktualizacją do FortiOS 7.6.3+, wdrażając IKEv2 Dial-Up IPsec z enkapsulacją transportową TCP/443 i uwierzytelnianiem SAML/EAP bez kolidowania z nasłuchami HTTPS administratora.',
      overview: 'Począwszy od FortiOS 7.6.0 na modelach z 2 GB RAM oraz na WSZYSTKICH platformach FortiGate w FortiOS 7.6.3, Fortinet trwale usunął tryb tunelowy SSL VPN (funkcje tunelowania w `vpn ssl settings`) i przemianował tryb portalu przeglądarkowego na Agentless VPN. Co kluczowe, skrypt aktualizacji oprogramowania NIE konwertuje automatycznie portali SSL VPN, pul IP, tras split-tunnel ani polityk zapory na odpowiedniki IPsec — bezpośrednia aktualizacja po cichu kasuje dostęp zdalny. Środowiska produkcyjne muszą zbudować równoległą bramę IKEv2 Dial-Up IPsec obsługującą UDP/4500 z rezerwą TCP/443 (`set transport tcp`, `set ike-tcp-port 443`) oraz rozwiązać konflikty portów GUI/VIP jeszcze przed bramką aktualizacji.',
      keyConcepts: [
        {
          term: 'Granica aktualizacji bez automigracji (7.6.0 vs 7.6.3)',
          detail: 'FortiOS 7.6.0 usunął oba tryby SSL VPN (tunnel i web) na jednostkach z <=2 GB RAM (40F/60F/61F). FortiOS 7.6.3 usunął tryb tunelowy SSL VPN na każdym modelu FortiGate bez wyjątku. Walidacja aktualizacji (`diagnose debug config-error-log read`) rejestruje odrzucone polityki `ssl.root` po restarcie — nie istnieje żadna automatyczna translacja do `phase1-interface`.'
        },
        {
          term: 'Mechanika IPsec-over-TCP (`set transport tcp` oraz `ike-tcp-port`)',
          detail: 'W przeciwieństwie do TLS/DTLS SSL VPN (który terminował TLS w przestrzeni użytkownika `sslvpnd` i enkapsulował ramki PPP/IP), IKEv2 po TCP enkapsuluje pakiety RFC 7296 IKEv2 oraz ESP wewnątrz strumienia TCP (`ike-tcp-port`, konfigurowalny jako `443`). Po skonfigurowaniu `ike-tcp-port` w `config system settings` każda zmiana portu zrywa i ponownie zestawia aktywne tunele enkapsulowane w TCP.'
        },
        {
          term: 'Konflikt gniazda TCP/443 (`admin-sport` vs `ike-tcp-port` vs VIP)',
          detail: 'Ustawienie `ike-tcp-port 443` kończy się błędem lub koliduje, jeśli interfejsy WAN wystawiają zarządzanie HTTPS GUI FortiGate (`admin-sport 443` z `allowaccess https`) lub obsługują zewnętrzny VIP na TCP/443 na tym samym IP. Zawsze przenoś `admin-sport` (np. na 8443/OOB) albo wiąż Dial-Up IKEv2 z dedykowanym drugorzędnym adresem WAN IP lub interfejsem loopback.'
        },
        {
          term: 'Kompromisy TLS/DTLS SSL VPN vs IPsec UDP/4500 oraz IPsec TCP/443',
          detail: 'UDP/4500 IPsec zapewnia pełne odciążanie sprzętowe NP7/CP9 i unika załamania TCP-over-TCP, podczas gdy TCP/443 IPsec gwarantuje przejście przez restrykcyjne proxy hotelowe/lotniskowe kosztem blokowania head-of-line TCP przy utracie pakietów. Tryb `Auto` w FortiClient 7.4.1+ (`<transport_mode>2</transport_mode>`) próbuje najpierw UDP i przełącza się na TCP w razie blokady.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: brama korporacyjna `FW-EDGE-01` (FortiOS 7.6.3+, podwójny WAN `wan1` `198.51.100.10/29` dla ruchu VPN, `port10` zarządzanie OOB `10.250.0.10/24`) łączy zdalne stacje FortiClient 7.4.4+ (`10.212.40.10–10.212.40.250`, brama `10.212.40.1`) z wewnętrznym Corp ERP (`10.20.10.0/24`) oraz DNS (`10.20.5.53`). SAML IdP (`Entra/Okta`) przekierowuje na `https://vpn.example.invalid:9443/remote/saml/login` (lub skonsolidowany port `443` na dedykowanym loopback/WAN2 IP).',
        'Powierzchnie inspekcji GUI i CLI: sprawdzaj globalny port TCP i powiązania nasłuchów SAML w CLI (`show system settings`, `show system global`) oraz w `VPN > IPsec Tunnels` / `System > Settings` w GUI. Monitoruj negocjację tuneli na żywo poleceniami `diagnose vpn ike gateway list name RA-IKEV2-TCP`, `diagnose vpn tunnel list` i `diagnose debug application samld -1`.',
        'Stosowalność do wersji i sprzętu: `set transport tcp` wymaga FortiOS 7.4.2+/7.6.x na FortiGate (7.6.3+ obsługuje niestandardowy dial-up TCP 443 wraz ze zaktualizowanym `auth-ike-saml-port`) oraz FortiClient 7.4.1+ (7.4.4+ wymusza wyłącznie IKEv2). Pamiętaj, że ESP enkapsulowane w TCP nie może ominąć stosu TCP w CPU do czystego UDP fastpath w NP7, więc zwymiaruj CPU oddziałów/HQ z ~20–30% większym zapasem dla użytkowników fallbacku TCP.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zmieniaj `set ike-tcp-port` ani `set admin-sport` przez aktywną sesję WAN SSH/HTTPS bez dostępu konsoli OOB lub zapasowego interfejsu zarządzania (`mgmt`). Modyfikacja `ike-tcp-port` resetuje istniejące bramy IPsec-over-TCP, a usunięcie `allowaccess https` na WAN bez przeniesienia portu admina odcina zdalne odzyskiwanie przez GUI.',
        'Deterministyczna procedura wycofania zmian: (1) Utrzymuj dotychczasowy `ssl.root` nienaruszony podczas równoległego etapu testowego przed 7.6.3; (2) Jeśli Dial-Up IKEv2 TCP/443 zakłóca istniejące VIP-y lub dostęp admina, przywróć `set admin-sport 443` i usuń `set ike-tcp-port` (`unset ike-tcp-port`) przez OOB `mgmt`; (3) Wyłącz nowe reguły dial-up zapory i przywróć użytkowników pilotażowych do profilu SSL VPN sprzed aktualizacji (możliwe wyłącznie przed aktualizacją powyżej 7.6.2).'
      ],
      cliTitles: [
        'FortiOS 7.6.3+ Dial-Up IKEv2 po TCP/443 z uwierzytelnianiem SAML i dedykowanym wejściem WAN',
        'Audyt przed aktualizacją, weryfikacja IKEv2 TCP/443 i deterministyczny rollback'
      ],
      expected: 'Simulated evidence: `diagnose sys tcpsock` pokazuje demona IKE TCP przypisanego do `0.0.0.0:443`, `samld` na `:9443`, a admin HTTPS przeniesiony na `:8443`. `diagnose vpn ike gateway list name RA-IKEV2-TCP` raportuje `version: 2`, `transport: tcp/443`, `mode-cfg IP: 10.212.40.10`, `EAP user: j.doe@example.invalid` oraz rosnące liczniki pakietów `enc`/`dec`.',
      comparisonTable: {
        title: 'Porównanie transportów dostępu zdalnego (FortiOS 7.4 -> 7.6.3+)',
        headers: ['Architektura transportu', 'Status w FortiOS 7.6.3+', 'Przejście przez zapory', 'Odciążanie sprzętowe i ryzyko wydajności'],
        rows: [
          ['SSL VPN Tunnel Mode (TLS/DTLS)', 'Usunięty na wszystkich modelach', 'TCP/443 i UDP/443', 'Wąskie gardło `sslvpnd` w przestrzeni użytkownika; brak automigracji przy aktualizacji'],
          ['IKEv2 IPsec (UDP 500/4500)', 'Podstawowy zalecany domyślnie', 'Wymaga UDP 500/4500', 'Pełne odciążanie sprzętowe NP7/CP9; brak problemu TCP-over-TCP'],
          ['IKEv2 IPsec po TCP/443', 'Zalecany fallback (7.6.3+)', 'Przechodzi przez restrykcyjne proxy tylko TCP/443', 'Narzut CPU na ramkowanie TCP; koliduje, gdy VIP/GUI używa tego samego IP:443'],
          ['Agentless VPN (dawniej Web Mode)', 'Wspierany na modelach >2GB RAM', 'Przeglądarkowe reverse proxy HTTPS', 'Wyłącznie bezklientowe zakładki HTTP/RDP/SSH; bez aplikacji grubych klientów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'FortiGate odrzuca `set ike-tcp-port 443` albo klienci zdalni otrzymują ekran logowania HTTP admina / reset TLS przy łączeniu z VPN na TCP/443.',
          causes: [
            'Parametr `allowaccess` na interfejsie WAN nadal zawiera `https`, podczas gdy globalny `admin-sport` wynosi `443`, albo DNAT VIP mapuje `wan1:443` na wewnętrzne reverse proxy.',
            'Simulated evidence: `diagnose sys tcpsock` wskazuje, że `httpsd` zajmuje `0.0.0.0:443` zamiast nasłuchu IKE TCP.'
          ],
          resolution: [
            'Zdejmij zarządzanie z WAN (zostaw samo `set allowaccess ping`) i zmień `set admin-sport 8443` lub przydziel osobny drugorzędny WAN IP / Loopback VIP wyłącznie dla IKEv2 TCP/443.',
            'Sprawdź zajęcie gniazda przez `diagnose sys tcpsock | grep :443` i upewnij się, że proces `ike` utrzymuje port przed ponowną próbą z FortiClient.'
          ]
        },
        {
          symptom: 'Aktualizacja z FortiOS 7.4.8 do 7.6.3 zakończyła się powodzeniem, ale żaden pracownik zdalny nie może się połączyć, a reguły `ssl.root` zniknęły.',
          causes: [
            'Tryb tunelowy SSL VPN został usunięty podczas startu 7.6.3 bez konwersji ustawień `vpn ssl` ani polityk zapory `ssl.root`.',
            'Simulated evidence: `diagnose debug config-error-log read` wypisuje `parse error: ssl.root interface not found` dla starszych reguł o ID 12–19.'
          ],
          resolution: [
            'Natychmiastowe obejście: wdróż przygotowane wcześniej Phase 1/2 dla `RA-IKEV2-TCP` oraz polityki zapory odwołujące się do identycznej grupy `VPN-CORP-SAML` i tras split-include `10.212.40.0/24`.',
            'Jeśli wymagany jest awaryjny rollback i sprzęt obsługuje 7.4, przywróć zaszyfrowaną kopię konfiguracji sprzed aktualizacji na przywróconą partycję 7.4.8 przez konsolę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przedsiębiorstwo działające na FortiOS 7.4.8 planuje w najbliższy weekend aktualizację w miejscu do 7.6.3 i zakłada, że istniejące polityki SSL VPN będą działać do czasu wdrożenia IPsec w kolejnym kwartale. Co wydarzy się naprawdę i jak zaplanować przejście?',
          a: 'Bezpośrednia odpowiedź: aktualizacja do FortiOS 7.6.3 natychmiast usuwa funkcjonalność trybu tunelowego SSL VPN i porzuca polityki trybu tunelowego `ssl.root` bez żadnej automatycznej migracji, powodując całkowitą awarię dostępu zdalnego.\n\nMechanika architektoniczna i przykład: w FortiOS 7.6.3 tryb tunelowy `sslvpnd` został usunięty ze wszystkich modeli (tryb web pozostaje wyłącznie jako Agentless VPN na wspieranych modelach >2GB; dodatkowo w 7.6.0 usunięto oba tryby na modelach <=2 GB RAM). Musisz wcześniej przygotować równoległą bramę dial-up `RA-IKEV2-TCP` (np. na drugorzędnym IP `wan1` `198.51.100.11` z `set ike-version 2`, `set transport tcp`, `set ike-tcp-port 443`, `set auth-ike-saml-port 9443`), wypchnąć przez EMS dwuprofilową konfigurację FortiClient 7.4.4+, zmigrować 100% aktywnych użytkowników jeszcze na 7.4.x oraz wymusić bramkę zerowych trafień `show firewall policy | grep ssl.root` przed aktualizacją.\n\nTypowy błąd i pytanie uzupełniające: ustawienie `ike-tcp-port 443` bez sprawdzenia `admin-sport` lub zewnętrznych VIP-ów HTTPS powoduje cichą kolizję portów na TCP/443.\n\nKryteria oceny: kandydat wskazuje bezmigracyjne usunięcie w 7.6.3 (oraz rozróżnienie 7.6.0 na <=2 GB), równoległe wdrożenie na 7.4.x, zapobieganie kolizji nasłuchu TCP/443 oraz wdrożenie klienta EMS przed zmianą firmware.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego IPsec-over-TCP/443 doświadcza spadków przepustowości na hotelowym Wi-Fi z utratą pakietów w porównaniu z UDP/4500 IPsec i jak skonfigurować FortiClient + FortiGate, aby połączyć zalety obu?',
          a: 'Bezpośrednia odpowiedź: IPsec-over-TCP wprowadza blokowanie head-of-line TCP-over-TCP, gdy wewnętrzne aplikacje TCP retransmitują jednocześnie z zewnętrznym tunelem TCP, a ramkowany w TCP protokół ESP omija czyste sprzętowe odciążanie UDP na NPU.\n\nMechanika i konfiguracja: skonfiguruj FortiGate z trybem podwójnym lub osobnymi bramami Phase 1 — albo ustaw FortiClient 7.4.1+ w trybie transportu `Auto` (`<transport_mode>2</transport_mode>`), aby stacje domyślnie negocjowały akcelerowany sprzętowo UDP/4500 i automatycznie przechodziły na TCP/443 tylko za restrykcyjnymi proxy/portalami. Utrzymuj dostrojony `tcp-mss` (`1350–1360` na polityce VPN), aby zapobiec zewnętrznej fragmentacji.\n\nTypowy błąd: wymuszenie na stałe `transport_mode = 1` (tylko TCP) dla wszystkich użytkowników, co niepotrzebnie podwaja obciążenie CPU w centrali.\n\nKryteria oceny: wyjaśnia interakcję przeciążenia TCP-over-TCP, różnicę między offloadem NP7 UDP a CPU TCP oraz przełączanie w trybie FortiClient Auto transport.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Równoległe przełączenie przed 7.6.3 ze SSL VPN na Dial-Up IKEv2 po TCP/443',
        objectives: [
          'Przenieść port administracyjny HTTPS FortiGate i zweryfikować powiązania gniazd bez utraty dostępu OOB.',
          'Skonfigurować IKEv2 Dial-Up IPsec po TCP/443 z Mode-Cfg split tunneling oraz EAP/SAML.',
          'Zasymulować konflikt portu TCP/443 i wykonać deterministyczny rollback.'
        ],
        steps: [
          'Zweryfikuj dostęp OOB przez `mgmt` (`10.250.0.10/24`), następnie przenieś `admin-sport` na `8443` i ustaw `ike-tcp-port 443`.',
          'Utwórz `RA-IKEV2-TCP` na `wan1` (`198.51.100.10`), przydzielając pulę `10.212.40.10–250` oraz split-include `10.20.10.0/24`.',
          'Potwierdź, że `diagnose sys tcpsock | grep :443` wskazuje na przejęcie portu 443 przez IKE i przetestuj sesję FortiClient 7.4.4+.',
          'Wstrzyknięcie awarii: tymczasowo dodaj testowy VIP mapujący `198.51.100.10:443` lub przywróć `admin-sport 443`, zaobserwuj błąd handshake w `diagnose debug application ike -1`, po czym wykonaj polecenia wycofania zmian do stanu bazowego.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: forti-b3-forticlient-ems-ikev2-rollout
  // =========================================================================
  regTopic(
    'forti-b3-forticlient-ems-ikev2-rollout',
    {
      title: 'Розгортання FortiClient 7.4.4+ і EMS: видалення IKEv1, Entra/Okta SAML + сертифікатна автентифікація і відкат кілець',
      designBrief: 'Сплануйте корпоративне оновлення FortiClient EMS зі старого SSL VPN / IKEv1 до FortiClient 7.4.4+ з IKEv2 SAML + перевіркою машинного сертифіката по поетапних кільцях із детермінованим відкатом клієнта та профілю.',
      overview: 'Міграція шлюзу FortiGate — це лише половина переходу до віддаленого доступу 7.6.3: сумісність програмного забезпечення кінцевих точок і таймінги IdP визначають, чи залишаться на зв’язку тисячі ноутбуків. FortiClient 7.4.1 додав IPsec поверх TCP (`<transport_mode>1</transport_mode>` або `2`), тоді як FortiClient 7.4.4+ повністю видалив підтримку IPsec IKEv1. Ба більше, поєднання браузерної MFA від Entra ID / Okta SAML із IKEv2 EAP/XAuth накладає жорсткі вікна тайм-аутів IKE та залежності перенаправлення браузера, які треба перевірити на поетапних кільцях EMS із попередньо закешованими офлайн-інсталяторами для відкату.',
      keyConcepts: [
        {
          term: 'Видалення IKEv1 у FortiClient 7.4.4+',
          detail: 'Будь-який застарілий site-to-client або dial-up профіль IPsec, що все ще використовує `<version>1</version>` (IKEv1 Aggressive/Main Mode), миттєво ламається після автооновлення кінцевих точок до FortiClient 7.4.4+. Перевірте кожен XML-профіль Remote Access в EMS на наявність `<version>2</version>` до масового запуску клієнта.'
        },
        {
          term: 'Схема XML EMS для IKEv2 + TCP/443 + SAML',
          detail: 'У FortiClient EMS підключення IPsec SAML досі потребує `<xauth><enabled>1</enabled></xauth>` поруч із `<version>2</version>`, `<transport_mode>2</transport_mode>` (Auto: спершу UDP, резерв TCP/443), `<tcp_port>443</tcp_port>` та `<sso_enabled>1</sso_enabled>`, щоб клієнт запускав зовнішній або вбудований браузерний потік IdP усередині IKE_AUTH.'
        },
        {
          term: 'Таймінги SAML MFA і пастка `remoteauth-timeout`',
          detail: 'Під час Entra ID / Okta SAML + FIDO2/Push MFA користувачі нерідко витрачають 25–60 секунд на підтвердження запиту. Типовий `remoteauth-timeout` на FortiGate (5 секунд) або таймери рукостискання `ike` передчасно скидають сесію IKE_AUTH, якщо їх не підлаштувати (`set remoteauth-timeout 60` у `config system global`) і не узгодити з тайм-аутом SAML в EMS.'
        },
        {
          term: 'Стратегія кілець розгортання EMS і співіснування подвійних профілів',
          detail: 'Призначайте Ring 0 (IT/NetOps, 2%), Ring 1 (ранні користувачі, 10%), Ring 2 (корпоративні хвилі) та Ring 3 (відрядження/філії/виробництво). Роздайте новий профіль `CORP-IKEV2-AUTO` поруч зі старим профілем SSL VPN ДО видалення SSL VPN або оновлення FortiGate до 7.6.3, і зафіксуйте в EMS перевірений золотий інсталятор 7.4.x.'
        }
      ],
      architectureDetails: [
        'Топологія та потік ідентичності: керована кінцева точка (FortiClient 7.4.4+, Windows/macOS, зареєстрована в EMS `10.250.20.30`) -> ініціює IKEv2 `IKE_SA_INIT` до `vpn.example.invalid` (`198.51.100.10`, UDP/4500 або резерв TCP/443) -> отримує запит EAP/SAML -> відкриває сесію Entra/Okta IdP через `:9443/remote/saml/login` -> IdP повертає підписаний SAML Assertion + SID груп Entra -> `samld` передає членство в групах до `iked` -> FortiGate видає IP `10.212.40.x` і перевіряє тег телеметрії EMS ZTNA (`Corp-Domain-Compliant`) у політиці фаєрвола.',
        'Інтерфейси GUI та CLI: в EMS (`Endpoint Profiles > Remote Access`) переконайтеся, що XML-перегляд містить `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>`, а Deployment Package має версію `7.4.x`. На FortiGate інспектуйте `get system global | grep remoteauth`, `diagnose debug application samld -1` та `diagnose vpn ike gateway list` для перевірки ідентичності EAP і збігу груп SAML.',
        'Подвійна схема машинний сертифікат + SAML користувача: там, де політика безпеки забороняє спільний статичний PSK у профілях клієнта, застосовуйте машинні сертифікати PKI (`set authmethod signature` + `set peertype dialup` / перевірка сертифіката peer) АБО SAML-автентифікацію користувача + перевірку тега пристрою EMS ZTNA на політиці від тунелю до LAN, щоб викрадені облікові дані на некерованому ноутбуку все одно відхилялися.',
        'Передумови та попередження про операційний ризик: ніколи не виштовхуйте оновлення FortiClient 7.4.4+ через EMS, поки не переконаєтеся, що не лишилося жодного активного профілю IKEv1 (`<version>1</version>`). Ніколи не запускайте примусове автоматичне перезавантаження в робочі години для Ring 2/3 без явних вікон відкладення в MDM/Intune (увімкнений `reboot_prompt`) і не задавайте SAML `external_browser`, не переконавшись, що політики стандартного браузера ОС дозволяють callback на `localhost`/кастомний порт.',
        'Детермінований відкат: (1) Якщо Ring 1 повідомляє про тайм-аути SAML MFA або збій split-tunnel, перепризначте політику EMS для Ring 1 назад на базовий профіль зі старим SSL VPN + опційним IKEv2 за 5 хвилин (відкат XML-профілю не потребує перезавантаження); (2) Якщо баг бінарника 7.4.x ламає мережеві драйвери, перемкніть Deployment Policy в EMS назад на закешований N-1 інсталятор `7.4.x` з увімкненим `Allow Downgrade` (або запустіть Win32-скрипт видалення/перевстановлення через Intune); (3) Перевірте на пілотній станції `Get-NetRoute` і доступність корпоративного ERP.'
      ],
      cliTitles: [
        'XML-профіль FortiClient EMS IPsec IKEv2 Auto-Transport (UDP/TCP 443) + SAML',
        'Налаштування тайм-ауту SAML на FortiGate, діагностика кінцевої точки і команди відкату'
      ],
      expected: 'Simulated evidence: `diagnose endpoint fctems test-connectivity 1` повертає `Connection test succeeded`, `diagnose firewall dynamic list` прив’язує IP клієнта `10.212.40.12` із тегом `EMS_ALL_Corp_Compliant`, а Windows `Get-NetRoute` показує маршрут `10.20.0.0/16` через інтерфейс `CORP-IKEV2-AUTO-443` із DNS-запитами на `10.20.5.53`.',
      troubleshooting: [
        {
          symptom: 'Користувач проходить MFA Entra ID у браузері, браузер показує "Authentication Successful", але FortiClient завмирає на 45% і завершується помилкою "Credential or SSLVPN/IKE timeout".',
          causes: [
            'На FortiGate досі встановлено типовий `remoteauth-timeout` 5 секунд, тоді як проходження SAML + MFA зайняло 28 секунд.',
            'Брандмауер або проксі на кінцевій точці блокує зворотний виклик до `vpn.example.invalid:9443`, або `ike-saml-port` відрізняється між FortiGate (`config system global`) і XML EMS (`<ike_saml_port>`).',
            'Simulated evidence: `diagnose debug application samld -1` показує `samld_process_req: no matching pending session or expired`.'
          ],
          resolution: [
            'Встановіть `set remoteauth-timeout 60` у `config system global` на FortiGate.',
            'Перевірте точний збіг TCP-порту між `get system global | grep auth-ike-saml-port` і `<ike_saml_port>` в XML EMS, а також дозвіл у Local-In Policy для TCP/9443.'
          ]
        },
        {
          symptom: 'Після того як EMS встановлює FortiClient 7.4.4 на Ring 1, користувачі застарілого філійного dial-up отримують помилку "IKEv1 is not supported".',
          causes: [
            'Старий профіль EMS зберіг `<version>1</version>` (IKEv1) із шаблонів до 7.4; FortiClient 7.4.4+ прибрав підтримку IKEv1.',
            'Simulated evidence: файл `ike.log` у FortiClient фіксує `IKEv1 protocol deprecated in current client version; connection aborted`.'
          ],
          resolution: [
            'Відкотіть профіль EMS для Ring 1 або переведіть XML-підключення в EMS на `<version>2</version>` відповідно до шлюзу Phase 1 на FortiGate із `set ike-version 2`.',
            'Ніколи не просувайте Ring 2, доки автоматичний аудит XML в EMS не підтвердить відсутність профілів `<version>1</version>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому при переході з локального RADIUS/LDAP на Entra ID SAML поверх IKEv2 обов’язково налаштовувати тайм-аути SAML + MFA на FortiGate, і що зламається за типових значень?',
          a: 'Пряма відповідь: типовий `remoteauth-timeout` на FortiGate (5 секунд) спливає, поки користувач проходить у браузері Conditional Access та MFA-перевірку Entra/Okta, через що `samld` і `iked` скидають незавершений контекст IKE_AUTH до повернення твердження SAML.\n\nМеханіка та приклад: задайте `set remoteauth-timeout 60` у `config system global` і узгодьте `<ike_saml_port>` в XML EMS (`9443` або консолідований `443` на 7.6.1+) з `auth-ike-saml-port`. Також переконайтеся, що `use_external_browser` дорівнює `1` для апаратних токенів FIDO2/Passkey.\n\nТипова помилка: звинувачувати атрибути Entra ID або розбіжність PSK, коли користувач просто витратив 15 секунд на схвалення MFA.\n\nКритерії оцінювання: пов’язує `remoteauth-timeout` із часом життя стану `samld`/`iked`, вказує `use_external_browser` для повторного використання FIDO2/SSO та наводить команду перевірки `diagnose debug application samld -1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як спроєктувати розгортання EMS за кільцями для 2,500 кінцевих точок, щоб невдале оновлення до FortiClient 7.4.4+ ніколи не залишило віддалених працівників без зв’язку?',
          a: 'Пряма відповідь: розділіть доставку профілів і оновлення бінарних файлів, розгорніть подвійні профілі (старий SSL VPN + новий IKEv2 Auto), поки FortiGate ще працює на 7.4.x, і рухайтеся через 4 кільця з телеметричними воротами й завчасно кешованими інсталяторами N-1 для відкату.\n\nМеханіка та приклад: Ring 0 (25 інженерів NetOps) перевіряє IKEv2 UDP/4500, резерв через проксі TCP/443, SAML MFA та split-DNS через `Get-NetRoute`; Ring 1 (200 працівників зі змішаними ОС) працює 5 робочих днів перед хвилями Ring 2/3. Ніколи не запускайте FortiClient 7.4.4+, доки бодай один XML-профіль містить `<version>1</version>` (IKEv1).\n\nТипова помилка: оновлювати FortiGate до 7.6.3 та FortiClient до 7.4.4 в одне вікно обслуговування, не лишаючи робочого резерву в разі збою SAML чи TCP/443.\n\nКритерії оцінювання: розмежовує ризики шлюзу, бінарного клієнта та XML-профілю, вимагає аудит IKEv1 та визначає детермінований відкат до N-1.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Лабораторна: підготовка двопрофільного кільця EMS і налаштування таймінгу IKEv2 SAML MFA',
        objectives: [
          'Провести аудит XML-профілю EMS на сумісність із видаленням IKEv1 та резервом Auto-транспорту.',
          'Налаштувати `remoteauth-timeout` на FortiGate і перевірки тегів постави EMS ZTNA на політиці IPsec.',
          'Зімітувати збій тайм-ауту MFA і виконати відкат профілю.'
        ],
        steps: [
          'Перевірте наявність `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>` та `<ike_saml_port>9443</ike_saml_port>` в XML-профілі EMS.',
          'Задайте `remoteauth-timeout 60` на FortiGate та увімкніть `ztna-ems-tag "EMS_ALL_Corp_Compliant"` на політиці 110.',
          'Перевірте `diagnose endpoint fctems test-connectivity 1` та `diagnose firewall dynamic list`.',
          'Внесення збою: тимчасово встановіть `remoteauth-timeout 2` під час імітованого 10-секундного схвалення MFA, щоб побачити закінчення строку `samld`, потім поверніть `60` (або відкотіть перевірку тега ZTNA в політиці) для підтвердження чистого відновлення.'
        ]
      }
    },
    {
      title: 'Wdrożenie FortiClient 7.4.4+ i EMS: usunięcie IKEv1, uwierzytelnianie Entra/Okta SAML + certyfikaty i rollback pierścieni',
      designBrief: 'Zaplanuj korporacyjną aktualizację FortiClient EMS ze starszego SSL VPN / IKEv1 do FortiClient 7.4.4+ IKEv2 SAML + weryfikacja certyfikatu maszyny przez etapowe pierścienie z deterministycznym rollbackiem klienta i profilu.',
      overview: 'Migracja bramy FortiGate to tylko połowa przejścia na dostęp zdalny w 7.6.3: zgodność oprogramowania na stacjach końcowych oraz czasy odpowiedzi IdP decydują o tym, czy tysiące laptopów utrzymają łączność. FortiClient 7.4.1 wprowadził IPsec po TCP (`<transport_mode>1</transport_mode>` lub `2`), natomiast FortiClient 7.4.4+ całkowicie usunął obsługę IPsec IKEv1. Ponadto połączenie przeglądarkowego MFA z Entra ID / Okta SAML z IKEv2 EAP/XAuth wymusza ścisłe okna timeoutów IKE oraz zależności przekierowań przeglądarki, które muszą zostać przetestowane w stopniowanych pierścieniach wdrożeniowych EMS z lokalnie buforowanymi instalatorami powrotu.',
      keyConcepts: [
        {
          term: 'Usunięcie IKEv1 w FortiClient 7.4.4+',
          detail: 'Każdy starszy profil site-to-client lub dial-up IPsec wciąż używający `<version>1</version>` (IKEv1 Aggressive/Main Mode) natychmiast przestaje działać po automatycznej aktualizacji stacji do FortiClient 7.4.4+. Przeprowadź audyt każdego profilu XML Remote Access w EMS pod kątem `<version>2</version>` przed wypchnięciem binariów.'
        },
        {
          term: 'Schemat XML EMS dla IKEv2 + TCP/443 + SAML',
          detail: 'W FortiClient EMS połączenie IPsec SAML nadal wymaga `<xauth><enabled>1</enabled></xauth>` obok `<version>2</version>`, `<transport_mode>2</transport_mode>` (Auto: najpierw UDP, fallback TCP/443), `<tcp_port>443</tcp_port>` oraz `<sso_enabled>1</sso_enabled>`, aby klient wywołał zewnętrzny lub wbudowany przepływ przeglądarki IdP w fazie IKE_AUTH.'
        },
        {
          term: 'Czasy SAML MFA i pułapka `remoteauth-timeout`',
          detail: 'Podczas logowania Entra ID / Okta SAML + FIDO2/Push MFA użytkownicy często potrzebują 25–60 sekund na zatwierdzenie monitu. Domyślny `remoteauth-timeout` na FortiGate (5 sekund) lub timery uzgadniania `ike` przedwcześnie zrywają sesję IKE_AUTH, chyba że zostaną dostrojone (`set remoteauth-timeout 60` w `config system global`) i dopasowane do timeoutu SAML w EMS.'
        },
        {
          term: 'Strategia pierścieni EMS i współistnienie dwóch profili',
          detail: 'Przypisz Ring 0 (IT/NetOps, 2%), Ring 1 (pierwsi testerzy, 10%), Ring 2 (fale korporacyjne) i Ring 3 (podróżni/oddziały/zakłady). Wypchnij nowy profil `CORP-IKEV2-AUTO` równolegle ze starym profilem SSL VPN PRZED usunięciem SSL VPN lub aktualizacją FortiGate do 7.6.3 i przypnij w EMS sprawdzony złoty instalator 7.4.x.'
        }
      ],
      architectureDetails: [
        'Topologia i przepływ tożsamości: zarządzana stacja końcowa (FortiClient 7.4.4+, Windows/macOS, zarejestrowana w EMS `10.250.20.30`) -> inicjuje IKEv2 `IKE_SA_INIT` do `vpn.example.invalid` (`198.51.100.10`, UDP/4500 lub fallback TCP/443) -> otrzymuje żądanie EAP/SAML -> otwiera sesję IdP Entra/Okta przez `:9443/remote/saml/login` -> IdP zwraca podpisany SAML Assertion + identyfikatory SID grup Entra -> `samld` przekazuje przynależność do grup do `iked` -> FortiGate przydziela IP `10.212.40.x` i sprawdza tag telemetrii ZTNA EMS (`Corp-Domain-Compliant`) w regule zapory.',
        'Powierzchnie inspekcji GUI i CLI: w EMS (`Endpoint Profiles > Remote Access`) upewnij się, że podgląd XML zawiera `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>`, a pakiet wdrożeniowy ma wersję `7.4.x`. Na FortiGate sprawdzaj `get system global | grep remoteauth`, `diagnose debug application samld -1` oraz `diagnose vpn ike gateway list` pod kątem tożsamości EAP i dopasowania grup SAML.',
        'Dwuskładnikowy model certyfikat maszyny + SAML użytkownika: tam, gdzie polityka zabrania współdzielonego statycznego PSK w profilach klientów, użyj certyfikatów maszynowych PKI (`set authmethod signature` + `set peertype dialup` / walidacja certyfikatu peera) LUB uwierzytelniania użytkownika SAML + egzekwowania tagu urządzenia EMS ZTNA w polityce z tunelu do LAN, aby skradzione poświadczenia na niezarządzanym laptopie nadal były odrzucane.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wypychaj aktualizacji FortiClient 7.4.4+ przez EMS przed zweryfikowaniem, że nie pozostały żadne aktywne profile IKEv1 (`<version>1</version>`). Nigdy nie wymuszaj automatycznego restartu w godzinach pracy na Ring 2/3 bez jawnych okien odroczenia MDM/Intune (włączony `reboot_prompt`) i nie ustawiaj SAML `external_browser` bez sprawdzenia, czy polityki domyślnej przeglądarki OS zezwalają na callback na `localhost`/port niestandardowy.',
        'Deterministyczna procedura wycofania zmian: (1) Jeśli Ring 1 zgłasza timeouty SAML MFA lub awarię split-tunnel, przepnij politykę EMS dla Ring 1 z powrotem na bazowy profil ze starym SSL VPN + opcjonalnym IKEv2 w ciągu 5 minut (wycofanie profilu XML nie wymaga restartu); (2) Jeśli błąd wersji binarnej 7.4.x uszkodzi sterowniki sieciowe, przełącz Deployment Policy w EMS z powrotem na lokalny instalator N-1 `7.4.x` z włączonym `Allow Downgrade` (lub uruchom skrypt Intune Win32 odinstalowania/reinstalacji); (3) Zweryfikuj na stacji pilotażowej `Get-NetRoute` i łączność z korporacyjnym ERP.'
      ],
      cliTitles: [
        'Profil XML FortiClient EMS IPsec IKEv2 Auto-Transport (UDP/TCP 443) + SAML',
        'Strojenie timeoutu SAML na FortiGate, diagnostyka stacji końcowej i polecenia rollbacku'
      ],
      expected: 'Simulated evidence: `diagnose endpoint fctems test-connectivity 1` zwraca `Connection test succeeded`, `diagnose firewall dynamic list` wiąże IP klienta `10.212.40.12` z tagiem `EMS_ALL_Corp_Compliant`, a Windows `Get-NetRoute` pokazuje trasę `10.20.0.0/16` kierowaną przez interfejs `CORP-IKEV2-AUTO-443` z zapytaniami DNS trafiającymi do `10.20.5.53`.',
      troubleshooting: [
        {
          symptom: 'Użytkownik kończy MFA Entra ID w przeglądarce, przeglądarka wyświetla "Authentication Successful", ale FortiClient zatrzymuje się na 45% i zgłasza błąd "Credential or SSLVPN/IKE timeout".',
          causes: [
            'Parametr `remoteauth-timeout` na FortiGate wciąż ma domyślną wartość 5 sekund, podczas gdy SAML + MFA trwało 28 sekund.',
            'Zapora lub proxy na stacji blokuje wywołanie zwrotne do `vpn.example.invalid:9443` albo `ike-saml-port` różni się między FortiGate (`config system global`) i XML EMS (`<ike_saml_port>`).',
            'Simulated evidence: `diagnose debug application samld -1` wypisuje `samld_process_req: no matching pending session or expired`.'
          ],
          resolution: [
            'Ustaw `set remoteauth-timeout 60` w sekcji `config system global` na FortiGate.',
            'Zweryfikuj identyczność portu TCP między `get system global | grep auth-ike-saml-port` a `<ike_saml_port>` w XML EMS oraz wpis w Local-In Policy dopuszczający TCP/9443.'
          ]
        },
        {
          symptom: 'Po wypchnięciu przez EMS klienta FortiClient 7.4.4 do Ring 1 użytkownicy starszego oddziałowego dial-up otrzymują błąd "IKEv1 is not supported".',
          causes: [
            'Starszy profil EMS zachował `<version>1</version>` (IKEv1) z szablonów sprzed wersji 7.4; FortiClient 7.4.4+ usunął obsługę IKEv1.',
            'Simulated evidence: plik `ike.log` klienta FortiClient zapisuje `IKEv1 protocol deprecated in current client version; connection aborted`.'
          ],
          resolution: [
            'Wycofaj profil EMS dla Ring 1 lub zmień XML połączenia w EMS na `<version>2</version>` dopasowane do bramy Phase 1 na FortiGate z `set ike-version 2`.',
            'Nigdy nie promuj Ring 2, dopóki automatyczny audyt XML w EMS nie potwierdzi zera pozostałych profili `<version>1</version>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy przejściu z lokalnego RADIUS/LDAP na Entra ID SAML po IKEv2 trzeba dostroić timeouty SAML + MFA na FortiGate i co przestaje działać przy wartościach domyślnych?',
          a: 'Bezpośrednia odpowiedź: domyślny `remoteauth-timeout` na FortiGate (5 sekund) wygasa, gdy użytkownik zatwierdza w przeglądarce reguły Conditional Access i MFA Entra/Okta, powodując usunięcie oczekującego kontekstu IKE_AUTH przez `samld` i `iked`, zanim wróci asercja SAML.\n\nMechanika i przykład: ustaw `set remoteauth-timeout 60` w `config system global` oraz zsynchronizuj `<ike_saml_port>` w XML EMS (`9443` lub skonsolidowany `443` w 7.6.1+) z `auth-ike-saml-port`. Upewnij się też, że `use_external_browser` ma wartość `1` dla kluczy sprzętowych FIDO2/Passkey.\n\nTypowy błąd: szukanie problemu w poświadczeniach Entra ID lub niezgodności PSK, gdy użytkownik po prostu potrzebował 15 sekund na zatwierdzenie MFA.\n\nKryteria oceny: wiąże `remoteauth-timeout` z czasem życia stanu `samld`/`iked`, wskazuje `use_external_browser` dla ponownego użycia FIDO2/SSO i podaje komendę weryfikacji `diagnose debug application samld -1`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zaprojektować wdrożenie pierścieniowe w EMS dla 2,500 stacji końcowych, aby wadliwa aktualizacja FortiClient 7.4.4+ nigdy nie odcięła pracowników zdalnych?',
          a: 'Bezpośrednia odpowiedź: oddziel dystrybucję profili od aktualizacji binarnych, wdróż podwójne profile (stary SSL VPN + nowy IKEv2 Auto), gdy FortiGate działa jeszcze na 7.4.x, i przechodź przez 4 bramkowane telemetrią pierścienie z lokalnie buforowanym instalatorem N-1 do wycofania.\n\nMechanika i przykład: Ring 0 (25 inżynierów NetOps) waliduje IKEv2 UDP/4500, fallback przez proxy TCP/443, SAML MFA oraz split-DNS w `Get-NetRoute`; Ring 1 (200 pracowników ze zróżnicowanym OS) działa przez 5 dni roboczych przed falami Ring 2/3. Nigdy nie wypychaj FortiClient 7.4.4+, jeśli jakiekolwiek połączenie XML zawiera `<version>1</version>` (IKEv1).\n\nTypowy błąd: aktualizowanie FortiGate do 7.6.3 i FortiClient do 7.4.4 w ten sam weekend serwisowy bez żadnego działającego rozwiązania zapasowego na wypadek awarii SAML lub TCP/443.\n\nKryteria oceny: oddziela ryzyko bramy, paczki binarnej i profilu XML, nakazuje audyt IKEv1 oraz określa deterministyczny powrót do N-1.',
          difficulty: 'Architect'
        }
      ],
      labExercise: {
        title: 'Lab: Przygotowanie dwuprofilowego pierścienia EMS i strojenie czasów IKEv2 SAML MFA',
        objectives: [
          'Przeprowadzić audyt profilu XML EMS pod kątem wycofania IKEv1 i fallbacku transportu Auto.',
          'Skonfigurować `remoteauth-timeout` na FortiGate oraz sprawdzanie tagów postawy EMS ZTNA na regule IPsec.',
          'Zasymulować awarię timeoutu MFA i wykonać wycofanie profilu.'
        ],
        steps: [
          'Sprawdź `<version>2</version>`, `<transport_mode>2</transport_mode>`, `<tcp_port>443</tcp_port>` oraz `<ike_saml_port>9443</ike_saml_port>` w profilu XML EMS.',
          'Ustaw `remoteauth-timeout 60` na FortiGate i włącz `ztna-ems-tag "EMS_ALL_Corp_Compliant"` na polityce 110.',
          'Zweryfikuj `diagnose endpoint fctems test-connectivity 1` i `diagnose firewall dynamic list`.',
          'Wstrzyknięcie awarii: tymczasowo ustaw `remoteauth-timeout 2` podczas symulowanego 10-sekundowego zatwierdzania MFA, aby zaobserwować wygaśnięcie `samld`, następnie przywróć `60` (lub wycofaj tag ZTNA z reguły) i potwierdź poprawne działanie.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: forti-b3-sdwan-active-passive-sla
  // =========================================================================
  regTopic(
    'forti-b3-sdwan-active-passive-sla',
    {
      title: 'Інженерія SD-WAN Performance SLA: активні проти пасивних зондів, гістерезис, `sla-fail-log-period` і `preserve-session-route`',
      designBrief: 'Усуньте осциляцію перемикань SD-WAN і зависле утримання застарілих TCP-сесій шляхом точного налаштування активних/пасивних SLA-зондів, порогів відмови/відновлення, періодичності логування SLA та `preserve-session-route`.',
      overview: 'Збої SD-WAN рідко спричинені повним обривом каналу; зазвичай їх викликають хронічні часткові деградації ISP (brownout), коли затримка чи втрата пакетів коливаються прямо на межі порогів SLA, провокуючи безперервний флапінг шляхів, або ж застарілі TCP-сесії, що не хочуть залишати деградований канал ISP. Володіння механікою FortiOS Performance SLA — зокрема режимами Active проти Passive та Prefer-Passive, асиметричним гістерезисом `failtime` проти `recoverytime`, телеметрією `sla-fail-log-period` для FortiAnalyzer та поведінкою `preserve-session-route` на рівні інтерфейсу — дає інженерам детермінований контроль як над новими, так і над активними сесіями.',
      keyConcepts: [
        {
          term: 'Активні, пасивні та Prefer-Passive зонди (`probe-type` / `detect-mode`)',
          detail: 'Активний режим безперервно надсилає синтетичні ICMP/HTTP/DNS/TWAMP-зонди. Пасивний режим (`detect-mode passive`) аналізує реальний TCP-трафік — RTT між SYN/SYN-ACK і повторні передачі — без генерації синтетичних зондів (вимагає `set passive-wan-health-measurement enable` у політиці фаєрвола!). Режим Prefer-Passive використовує пасивні метрики, поки йде трафік, і переходить на активні зонди в періоди простою.'
        },
        {
          term: 'Асиметричний гістерезис відмови (`interval`, `failtime`, `recoverytime`)',
          detail: 'Налаштування `interval 500` ms, `failtime 4` (відмова за 2.0s) і `recoverytime 12` (вимога 6.0s чистих зондів перед поверненням) запобігає швидким коливанням туди-сюди на нестабільних широкосмугових каналах. Також задайте `sla-fail-log-period 30` і `sla-pass-log-period 300`, щоб FortiAnalyzer фіксував тривалі порушення SLA без переповнення диска.'
        },
        {
          term: '`preserve-session-route` проти перерахунку «брудних» (dirty) сесій',
          detail: 'За замовчуванням (`preserve-session-route disable`), коли учасник SD-WAN не вкладається в SLA або змінюється пріоритет маршруту, FortiGate позначає відповідні активні сесії як dirty і повторно оцінює форвардинг (розриваючи пошкоджені потоки або плавно переносячи не-NAT оверлеї IPsec). Увімкнення `preserve-session-route enable` на WAN-інтерфейсі закріплює наявні NAT-сесії за цим ISP, доки існує валідний маршрут — це запобігає зміні IP посеред виклику, але блокує зворотний перехід до закриття сесій.'
        },
        {
          term: 'Детермінізм утримання (Hold-Down) та `tie-break`',
          detail: 'У правилах SD-WAN (`config service`) параметр `set tie-break cfg` зберігає налаштований порядок `priority-members`, тоді як `fib-best-match` передає рішення динамічному вибору маршруту BGP/OSPF (критично в зонах оверлеїв). Поєднуйте це з `set hold-down-time`, щоб щойно відновлений канал стабілізувався перед прийманням потоків.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: філійний FortiGate `BR-04` (LAN `10.40.10.0/24`) підключений до `ISP1` Fiber (`wan1`, `198.51.100.2/30`, основна вартість 10) та `ISP2` LTE/Broadband (`wan2`, `203.0.113.2/30`, лімітована вартість 50). Performance SLA `SLA-SAAS-PROBE` перевіряє `192.0.2.10` (синтетичний регіональний респондер зондів) через `http` або `twamp` (`latency 80ms`, `jitter 20ms`, `packetloss 2%`) разом із вимірюванням `prefer-passive` на `POLICY-CORP-OUT`.',
        'Інтерфейси GUI та CLI: переглядайте метрики SLA в реальному часі в `Network > SD-WAN > Performance SLAs` та в CLI через `diagnose sys sdwan health-check`, `diagnose sys sdwan sla-log SLA-SAAS-PROBE` (10-хвилинний енергозалежний журнал у RAM), `diagnose sys sdwan service4` та `diagnose sys session list` (перевіряйте прапорці `dirty` / `may_dirty` / індекс інтерфейсу).',
        'Застереження щодо SNAT при `preserve-session-route`: якщо довгоживуча TLS-сесія резервного копіювання використовує SNAT на `wan1` (`198.51.100.2`), і `wan1` лише деградує (без фізичного link-down), вимкнення `preserve-session-route` перекине сесію на `wan2` (`203.0.113.2`) — що миттєво зірве TCP-з’єднання на віддаленому SaaS-сервері через зміну публічної IP джерела! Для інтернет-каналів із NAT режим `preserve-session-route enable` (або явний `snat-hairpin` / `kill-session` при збої SLA) уникає напівмертвих тихих сокетів; для приватних оверлеїв без NAT режим `disable` дозволяє сесіям безшовно мігрувати.',
        'Передумови та попередження про операційний ризик: пасивне вимірювання SLA бачить лише TCP-потоки, що потрапляють у політики з `set passive-wan-health-measurement enable` І БЕЗ повного розвантаження NP7, яке блокує пасивну статистику — перевіряйте release notes обладнання/збірки, перш ніж покладатися лише на `passive` для голосових каналів із перевагою UDP. Ніколи не ставте `sla-fail-log-period 1` на 500 філіях, інакше потік логів до FortiAnalyzer лавиноподібно виросте.',
        'Детермінований відкат: (1) Якщо надто агресивний `failtime` викликає флапінг WAN, негайно збільште `recoverytime` (наприклад, до `20`) та `hold-down-time 30` у правилі SD-WAN; (2) Якщо `preserve-session-route enable` утримує завислі SaaS-сесії на каналі з brownout, вимкніть його (`set preserve-session-route disable` на `wan1`) або скиньте лише зачеплені сесії призначення (`diagnose sys session filter dst ...` -> `diagnose sys session clear`); (3) Перевірте, що `diagnose sys sdwan service4` відображає очікуваного пріоритетного учасника.'
      ],
      cliTitles: [
        'Гістерезис SD-WAN Performance SLA, періоди логування SLA та закріплення маршруту на інтерфейсі',
        'Інспекція гістерезису SLA, 10-хвилинного журналу в RAM і локалізація завислих сесій'
      ],
      expected: 'Simulated evidence: `diagnose sys sdwan health-check SLA-SAAS-PROBE` виводить `Member(1): state(dead/out-of-sla), packet-loss(4.0%), latency(92.4ms)` та `Member(2): state(alive), SLA(0x1)`. `diagnose sys sdwan sla-log SLA-SAAS-PROBE` показує 30-секундні інтервали фіксації збоїв (`logid 0113022925`), тоді як `diagnose sys sdwan service4 10` спрямовує нові з’єднання через Member 2 (`wan2`) і затримує повернення на 6 секунд (`recoverytime 12` * 500ms) + `hold-down-time 30`s.',
      troubleshooting: [
        {
          symptom: 'Філійний фаєрвол перемикається на резервний LTE (`wan2`), але наявні клієнти Microsoft Teams / HTTPS API залишаються завислими на 3+ хвилини, тоді як зовсім нові вкладки браузера швидко відкриваються через `wan2`.',
          causes: [
            'На `wan1` налаштовано `set preserve-session-route enable`, І `wan1` не впав фізично в link-down (лише не пройшов Performance SLA через перевантаження на боці ISP), тому маршрут `wan1` лишився в FIB і тримав наявні сесії прив’язаними.',
            'Simulated evidence: `diagnose sys session list` показує для старіших потоків `oif=wan1`, тоді як для нових — `oif=wan2`.'
          ],
          resolution: [
            'Для інтернет-каналів із NAT, схильних до brownout, або очищуйте сесії конкретних призначень через automation stitch при збої SLA (`logid 0113022925`), або вимкніть `preserve-session-route` на `wan1`, щоб FortiOS позначив застарілі NAT-потоки як dirty (`session-reroute`), змусивши клієнтів негайно перепідключитися через `wan2`.'
          ]
        },
        {
          symptom: 'Performance SLA у режимі `detect-mode passive` весь день показує 0% втрат і `--` затримки, хоча користувачі скаржаться на повільні вебзастосунки.',
          causes: [
            'У відповідній політиці фаєрвола бракує `set passive-wan-health-measurement enable`, АБО трафік не є TCP (UDP/QUIC), який пасивна інспекція TCP RTT ігнорує.',
            'Simulated evidence: `diagnose sys sdwan health-check` виводить `passive(0)` вимірів, а в `show firewall policy` відсутній параметр `passive-wan-health-measurement`.'
          ],
          resolution: [
            'Увімкніть `set passive-wan-health-measurement enable` у політиці ТА переведіть SLA в `prefer-passive` (у парі з активним TWAMP/HTTP-зондом), щоб у періоди простою та для UDP-трафіку завжди лишалася жива активна телеметрія.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну взаємодію між `preserve-session-route enable`, SNAT і м’яким brownout Performance SLA в SD-WAN (фізичний лінк лишається UP).',
          a: 'Пряма відповідь: коли провайдер зазнає м’якого brownout (SLA провалено, але лінк і маршрут за замовчуванням лишаються UP), `preserve-session-route enable` утримує наявні встановлені сесії прив’язаними до деградованого WAN-інтерфейсу; на здоровий резервний лінк спрямовуються лише нові сесії.\n\nКомпроміс і приклад: на інтернет-каналі з NAT (`wan1` проти `wan2`) вимкнення `preserve-session-route` позначає наявні сесії як dirty і перекидає пакети в `wan2` — що миттєво змінює публічну SNAT IP посеред TCP-потоку, і віддалений сервер усе одно надсилає TCP RST. Увімкнення `preserve-session-route` рятує незачеплені сесії при коротких збоях, тоді як на приватних оверлеях без NAT (`OVERLAY-HUB1`) його вимкнення дозволяє TCP-потокам плавно переходити без конфлікту IP джерела.\n\nТипова помилка: залишати `preserve-session-route enable` на оверлейних IPsec-тунелях, замикаючи довгоживучі ERP-сесії на каналі з втратами.\n\nКритерії оцінювання: розрізняє відкликання маршруту при link-down і м’який SLA brownout, протиставляє зміну публічної NAT-IP та міграцію сесій у не-NAT оверлеях.',
          difficulty: 'Principal'
        },
        {
          q: 'Як параметри `interval`, `failtime`, `recoverytime` та `sla-fail-log-period` запобігають штормам флапінгу SD-WAN і насиченню журналів FortiAnalyzer на 300 філіях?',
          a: 'Пряма відповідь: асиметричний гістерезис (`failtime` коротший за `recoverytime`) забезпечує швидке перемикання при тривалих втратах, але вимагає довшої стабільності перед поверненням, а `sla-fail-log-period` обмежує частоту надсилання повторюваних логів перевірки стану.\n\nМеханіка та приклад: `interval 500` + `failtime 4` запускає перемикання за 2.0s; `recoverytime 12` (6.0s) + `hold-down-time 30` гарантують, що канал ISP лишається чистим перед поверненням трафіку. Встановлення `sla-fail-log-period 30` генерує один підсумковий SLA-лог у FAZ кожні 30 секунд під час інциденту замість логування кожного збою 500ms-зонда.\n\nТипова помилка: виставляти однакові `failtime 2` та `recoverytime 2` (1s/1s), розгойдуючи трафік на кожному дрібному сплеску джитеру ISP.\n\nКритерії оцінювання: точно рахує таймінги відмови/відновлення, інтегрує `hold-down-time` і пов’язує `sla-fail-log-period` з обсягом запису у FAZ.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: налаштування гістерезису SD-WAN SLA та порівняння поведінки `preserve-session-route`',
        objectives: [
          'Налаштувати Performance SLA `prefer-passive` TWAMP/HTTP з асиметричним гістерезисом відмови/відновлення та `sla-fail-log-period`.',
          'Простежити поведінку активних і нових сесій під ін’єкцією 5% втрати пакетів при перемиканні `preserve-session-route`.'
        ],
        steps: [
          'Налаштуйте `SLA-SAAS-PROBE` (`interval 500`, `failtime 4`, `recoverytime 12`, `sla-fail-log-period 30`) на `wan1` (вартість 10) та `wan2` (вартість 50).',
          'Запустіть один тривалий TCP-потік і періодичні короткі HTTPS-зонди до `192.0.2.50`.',
          'Внесіть 5% втрат пакетів на `wan1`; зафіксуйте `diagnose sys sdwan health-check` і `diagnose sys sdwan sla-log SLA-SAAS-PROBE`, що показують failover через 2s.',
          'Перемкніть `set preserve-session-route` (`enable` проти `disable`) на `wan1`, щоб порівняти закріплення інтерфейсу в `diagnose sys session list`, потім зніміть втрати на `wan1` і перевірте демпфоване повернення 6s+30s.'
        ]
      }
    },
    {
      title: 'Inżynieria SD-WAN Performance SLA: sondy aktywne vs pasywne, histereza, `sla-fail-log-period` i `preserve-session-route`',
      designBrief: 'Wyeliminuj oscylacje przełączeń SD-WAN oraz ciche przywiązanie przestarzałych sesji TCP poprzez strojenie sond aktywnych/pasywnych SLA, progów awarii/powrotu, logowania zdarzeń SLA i `preserve-session-route`.',
      overview: 'Awarie SD-WAN rzadko wynikają z całkowicie zerwanych łączy; częściej powodują je przewlekłe degradacje ISP (brownouty), podczas których opóźnienie lub utrata pakietów krąży na krawędzi progów SLA, wywołując ciągły flapping ścieżek, albo stare sesje TCP odmawiające zejścia ze zdegradowanego łącza ISP. Opanowanie mechaniki FortiOS Performance SLA — w szczególności sondowania Active vs Passive vs Prefer-Passive, asymetrycznej histerezy `failtime` vs `recoverytime`, telemetrii `sla-fail-log-period` dla FortiAnalyzer oraz zachowania `preserve-session-route` na poziomie interfejsu — daje inżynierom deterministyczną kontrolę nad nowymi i aktywnymi sesjami.',
      keyConcepts: [
        {
          term: 'Sondy aktywne, pasywne i Prefer-Passive (`probe-type` / `detect-mode`)',
          detail: 'Tryb aktywny nieprzerwanie wysyła syntetyczne sondy ICMP/HTTP/DNS/TWAMP. Tryb pasywny (`detect-mode passive`) bada rzeczywisty ruch TCP (RTT między SYN/SYN-ACK oraz retransmisje) przy zerowym ruchu syntetycznym (wymaga `set passive-wan-health-measurement enable` na polityce zapory!). Tryb Prefer-Passive korzysta z metryk pasywnych, gdy płynie ruch, i wraca do sond aktywnych podczas bezczynności.'
        },
        {
          term: 'Asymetryczna histereza przełączania (`interval`, `failtime`, `recoverytime`)',
          detail: 'Ustawienie `interval 500` ms, `failtime 4` (awaria w 2.0s) i `recoverytime 12` (wymóg 6.0s czystych sond przed powrotem) zapobiega oscylacjom na niestabilnych łączach szerokopasmowych. Dostrój także `sla-fail-log-period 30` i `sla-pass-log-period 300`, aby FortiAnalyzer rejestrował długotrwałe naruszenia SLA bez zalewania dysku.'
        },
        {
          term: '`preserve-session-route` vs ponowna ocena brudnych (dirty) sesji',
          detail: 'Domyślnie (`preserve-session-route disable`), gdy członek SD-WAN traci SLA lub zmienia się priorytet trasy, FortiGate oznacza pasujące aktywne sesje jako dirty i przelicza przekazywanie (zrywając uszkodzone przepływy albo płynnie przenosząc nienatowane nakładki IPsec). Włączenie `preserve-session-route enable` na interfejsie WAN przypina istniejące sesje NAT do tego ISP, dopóki w FIB istnieje ważna trasa — co zapobiega zmianie IP w trakcie połączenia, lecz blokuje powrót aż do zamknięcia sesji.'
        },
        {
          term: 'Determinizm czasu wstrzymania (Hold-Down) i `tie-break`',
          detail: 'W regułach SD-WAN (`config service`) `set tie-break cfg` zachowuje skonfigurowaną kolejność `priority-members`, podczas gdy `fib-best-match` oddaje pierwszeństwo dynamicznemu wyborowi trasy BGP/OSPF (kluczowe w strefach nakładkowych). Łącz to z `set hold-down-time`, aby świeżo odzyskany członek ustabilizował się przed przejęciem ruchu.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: oddziałowy FortiGate `BR-04` (LAN `10.40.10.0/24`) podpięty jest do `ISP1` Fiber (`wan1`, `198.51.100.2/30`, główny koszt 10) i `ISP2` LTE/Broadband (`wan2`, `203.0.113.2/30`, koszt taryfowy 50). Performance SLA `SLA-SAAS-PROBE` bada `192.0.2.10` (syntetyczny regionalny responder sond) używając `http` lub `twamp` (`latency 80ms`, `jitter 20ms`, `packetloss 2%`) obok pomiaru `prefer-passive` na `POLICY-CORP-OUT`.',
        'Powierzchnie inspekcji GUI i CLI: oglądaj metryki SLA w czasie rzeczywistym w `Network > SD-WAN > Performance SLAs` oraz w CLI przez `diagnose sys sdwan health-check`, `diagnose sys sdwan sla-log SLA-SAAS-PROBE` (10-minutowy ulotny dziennik w RAM), `diagnose sys sdwan service4` oraz `diagnose sys session list` (sprawdzaj flagi `dirty` / `may_dirty` / indeks interfejsu).',
        'Pułapka SNAT przy `preserve-session-route`: jeśli długotrwała sesja TLS backupu korzysta z SNAT na `wan1` (`198.51.100.2`), a `wan1` jedynie ulega degradacji (bez link-down), wyłączenie `preserve-session-route` przerzuca sesję na `wan2` (`203.0.113.2`) — co i tak zrywa połączenie TCP na zdalnym serwerze SaaS z powodu zmiany publicznego źródłowego IP! Dla łącz internetowych z NAT `preserve-session-route enable` (albo jawny `snat-hairpin` / `kill-session` przy awarii SLA) unika na wpół martwych gniazd; dla prywatnych nakładek bez NAT `disable` pozwala sesjom przełączać się bezszwowo.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: pasywny pomiar SLA widzi wyłącznie przepływy TCP pasujące do reguł zapory z `set passive-wan-health-measurement enable` ORAZ BEZ pełnego offloadu NP7 blokującego statystyki pasywne — zweryfikuj notatki wydania sprzętu/kompilacji przed poleganiem wyłącznie na `passive` dla łączy głosowych UDP. Nigdy nie ustawiaj `sla-fail-log-period 1` na 500 oddziałach, inaczej strumień logów do FortiAnalyzer gwałtownie wzrośnie.',
        'Deterministyczna procedura wycofania zmian: (1) Jeśli agresywny `failtime` wywołuje flapping WAN, natychmiast zwiększ `recoverytime` (np. do `20`) oraz `hold-down-time 30` na regule SD-WAN; (2) Jeśli `preserve-session-route enable` więzi zablokowane sesje SaaS na degradowanym łączu, wyłącz go (`set preserve-session-route disable` na `wan1`) lub wyczyść wyłącznie dotknięte sesje docelowe (`diagnose sys session filter dst ...` -> `diagnose sys session clear`); (3) Potwierdź w `diagnose sys sdwan service4` oczekiwany priorytetowy interfejs.'
      ],
      cliTitles: [
        'Histereza SD-WAN Performance SLA, okresy logowania SLA i przywiązanie trasy do interfejsu',
        'Inspekcja histerezy SLA, 10-minutowego logu ulotnego SLA i diagnostyka zablokowanych sesji'
      ],
      expected: 'Simulated evidence: `diagnose sys sdwan health-check SLA-SAAS-PROBE` wyświetla `Member(1): state(dead/out-of-sla), packet-loss(4.0%), latency(92.4ms)` oraz `Member(2): state(alive), SLA(0x1)`. `diagnose sys sdwan sla-log SLA-SAAS-PROBE` rejestruje 30-sekundowe interwały awarii (`logid 0113022925`), podczas gdy `diagnose sys sdwan service4 10` kieruje nowe połączenia przez Member 2 (`wan2`) i wstrzymuje powrót przez 6 sekund (`recoverytime 12` * 500ms) + `hold-down-time 30`s.',
      troubleshooting: [
        {
          symptom: 'Zapora oddziałowa przełącza się na zapasowe LTE (`wan2`), lecz działający klienci Microsoft Teams / HTTPS API pozostają zamrożeni przez ponad 3 minuty, podczas gdy zupełnie nowe karty przeglądarki ładują się błyskawicznie przez `wan2`.',
          causes: [
            'Na `wan1` skonfigurowano `set preserve-session-route enable`, ORAZ `wan1` nie spadł fizycznie do link-down (jedynie przekroczył próg Performance SLA wskutek przeciążenia ISP), więc trasa `wan1` pozostała w FIB i utrzymała istniejące sesje.',
            'Simulated evidence: `diagnose sys session list` pokazuje starsze przepływy z `oif=wan1`, a nowe z `oif=wan2`.'
          ],
          resolution: [
            'Dla łącz internetowych z NAT doświadczających brownoutów albo usuwaj konkretne sesje docelowe przez automation stitch po błędzie SLA (`logid 0113022925`), albo wyłącz `preserve-session-route` na `wan1`, aby FortiOS oznaczył stare natowane przepływy jako dirty (`session-reroute`), wymuszając natychmiastowe ponowne połączenie przez `wan2`.'
          ]
        },
        {
          symptom: 'Performance SLA w trybie `detect-mode passive` wykazuje przez całe popołudnie 0% utraty i `--` opóźnienia, mimo skarg użytkowników na powolne aplikacje webowe.',
          causes: [
            'Pasująca polityka zapory nie ma `set passive-wan-health-measurement enable` LUB ruch nie jest protokołem TCP (UDP/QUIC), który pasywna inspekcja TCP RTT ignoruje.',
            'Simulated evidence: `diagnose sys sdwan health-check` wyświetla `passive(0)` próbek, a `show firewall policy` nie zawiera `passive-wan-health-measurement`.'
          ],
          resolution: [
            'Włącz `set passive-wan-health-measurement enable` na polityce ORAZ przełącz SLA na `prefer-passive` (w parze z aktywną sondą TWAMP/HTTP), aby okresy bezczynności i ruch UDP zawsze zachowywały żywą telemetrię aktywną.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną interakcję między `preserve-session-route enable`, SNAT oraz miękkim brownoutem Performance SLA SD-WAN (łącze fizycznie pozostaje UP).',
          a: 'Bezpośrednia odpowiedź: podczas miękkiego brownoutu ISP (SLA zawodzi, ale łącze i trasa domyślna pozostają UP) parametr `preserve-session-route enable` utrzymuje już nawiązane sesje przypięte do zdegradowanego interfejsu WAN; wyłącznie nowe sesje trafiają na sprawne łącze zapasowe.\n\nKompromis i przykład: na łączu internetowym z NAT (`wan1` vs `wan2`) wyłączenie `preserve-session-route` oznacza obecne sesje jako dirty i przerzuca pakiety przez `wan2` — co natychmiast zmienia publiczny adres SNAT w połowie strumienia TCP, powodując wysłanie TCP RST przez serwer zdalny. Włączenie `preserve-session-route` chroni niezakłócone sesje podczas krótkich wahań, natomiast w prywatnych nakładkach bez NAT (`OVERLAY-HUB1`) jego wyłączenie pozwala przepływom TCP przejść płynnie bez konfliktu adresu źródłowego.\n\nTypowy błąd: zostawienie `preserve-session-route enable` na tunelach nakładkowych IPsec, co więzi długotrwałe sesje ERP na łączu z utratą pakietów.\n\nKryteria oceny: odróżnia wycofanie trasy przy link-down od miękkiego brownoutu SLA oraz zestawia zmianę publicznego IP NAT z migracją sesji w nakładkach bez NAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `interval`, `failtime`, `recoverytime` oraz `sla-fail-log-period` zapobiegają burzom przełączeń SD-WAN i nasyceniu logów FortiAnalyzer w 300 oddziałach?',
          a: 'Bezpośrednia odpowiedź: asymetryczna histereza (`failtime` krótszy niż `recoverytime`) przełącza szybko przy trwałej stracie, ale wymaga dłuższej stabilności przed powrotem, natomiast `sla-fail-log-period` ogranicza wysyłkę powtarzających się logów health-check.\n\nMechanika i przykład: `interval 500` + `failtime 4` wyzwala przełączenie w 2.0s; `recoverytime 12` (6.0s) + `hold-down-time 30` gwarantują, że ISP jest czysty przed powrotem ruchu. Ustawienie `sla-fail-log-period 30` generuje jeden zbiorczy log naruszenia SLA w FAZ co 30s podczas awarii zamiast logowania każdej nieudanej sondy co 500ms.\n\nTypowy błąd: ustawianie równych `failtime 2` i `recoverytime 2` (1s/1s), powodujące oscylację ruchu przy każdym krótkim skoku jittera ISP.\n\nKryteria oceny: wylicza dokładne czasy awarii/powrotu, uwzględnia `hold-down-time` i łączy `sla-fail-log-period` z wolumenem zapisu w FAZ.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Strojenie histerezy SD-WAN SLA i porównanie zachowania `preserve-session-route`',
        objectives: [
          'Skonfigurować Performance SLA `prefer-passive` TWAMP/HTTP z asymetryczną histerezą awarii/powrotu oraz `sla-fail-log-period`.',
          'Zaobserwować zachowanie aktywnych i nowych sesji pod wstrzykniętą 5% utratą pakietów przy przełączaniu `preserve-session-route`.'
        ],
        steps: [
          'Skonfiguruj `SLA-SAAS-PROBE` (`interval 500`, `failtime 4`, `recoverytime 12`, `sla-fail-log-period 30`) dla `wan1` (koszt 10) i `wan2` (koszt 50).',
          'Uruchom jeden długotrwały strumień TCP oraz okresowe krótkie sondy HTTPS do `192.0.2.50`.',
          'Wstrzyknij 5% utraty pakietów na `wan1`; zanotuj `diagnose sys sdwan health-check` oraz `diagnose sys sdwan sla-log SLA-SAAS-PROBE` pokazujące failover po 2s.',
          'Przełącz `set preserve-session-route` (`enable` vs `disable`) na `wan1`, porównując przywiązanie interfejsu w `diagnose sys session list`, następnie usuń straty na `wan1` i sprawdź tłumiony powrót 6s+30s.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-sdwan-app-steering-dns-isdb',
    {
      title: 'Керування трафіком за Application і ISDB у SD-WAN: кеш `app-id` першого пакета, DNS Snooping і фолбек у Implicit Rule',
      designBrief: 'Гарантуйте точність SD-WAN маршрутизації SaaS/UCaaS із першого пакета через ISDB і прогрів кешу Application Control (`internet-service-app-ctrl`), діагностуючи небажане падіння у правило implicit.',
      overview: 'Глибокі L7-сигнатури Application Control (`internet-service-app-ctrl`) не можуть розпізнати програму на початковому TCP SYN-пакеті, бо TLS SNI чи HTTP-корисного навантаження ще не надійшло. Не розуміючи 3-кортежного кешу застосунків SD-WAN у FortiOS (`dstip/dport/proto -> app-id`), DNS snooping та різниці між ISDB і користувацьким SaaS-матчингом, інженери спостерігають, як початкові потоки колаборації провалюються в правило `implicit` (широкосмуговий `wan2` замість оптоволокна `wan1`) або рвуться посеред сесії через неможливість прозоро перемкнути TCP SNAT.',
      keyConcepts: [
        {
          term: 'Парадокс першого пакета (`app-id` проти ISDB)',
          detail: 'Об’єкти ISDB (`Microsoft-Office365`, `Zoom`) заповнюють IP/port базу ядра FortiGate із FortiGuard ДО приходу трафіку, забезпечуючи детермінований збіг SD-WAN правила на **першому пакеті** (SYN). Натомість `internet-service-app-ctrl` (App Control ID) покладається на інспекцію пакетів 3–5 демоном `ipsengine` (ClientHello SNI): пакет 1 спершу потрапляє у резервне/implicit правило, а далі записує трійку `(dst-ip, dst-port, proto)` в кеш SD-WAN App-ID для НАСТУПНИХ сесій.'
        },
        {
          term: '3-кортежний кеш App-ID і вимога прогріву `app-ctrl`',
          detail: 'Щойно `ipsengine` класифікує `198.51.100.80:443/tcp` як `Microsoft.Teams`, він наповнює кеш SD-WAN ядра (`diagnose sys sdwan internet-service-app-ctrl-list`). Перше з’єднання залишається на резервному каналі (якщо не перемаршрутизувати зі зламом NAT!), тоді як З’єднання №2+ точно скеровується вже на SYN — доки не спливе TTL кешу або CDN не змінить IP.'
        },
        {
          term: 'Пастки DNS Snooping (`dns-match-ip` / FQDN)',
          detail: 'Використання wildcard FQDN або DNS snooping у правилах SD-WAN ламається, якщо клієнти використовують DoH/DoT (`8.8.8.8:443` / DoH у браузері) в обхід DNS-інспекції FortiGate або якщо клієнтський кеш DNS живе довше за таблицю DNS TTL у FortiGate (`diagnose firewall fqdn list`).'
        },
        {
          term: 'Пастка провалу в Implicit SD-WAN правило',
          detail: 'Якщо правило SD-WAN посилається на Application Control ID, але відповідна політика фаєрвола не має активного сенсора **Application Control** (чи `utm-status enable`), FortiGate НІКОЛИ не заповнює кеш застосунків — 100% сесій тихо провалюються до нижнього правила `implicit` (`load-balance-mode`).'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: філія `BR-08` скеровує `Microsoft-Office365` і `Teams` (`198.51.100.0/24` — модельовані SaaS VIP) через `wan1` (Fiber), а фоновий трафік — через `wan2` (Broadband) за правилом implicit. Внутрішній DNS (`10.80.5.53`) іде через FortiGate (`wan1`/`wan2`), а вихідна політика фаєрвола `30` підключає `application-list "CORP-APP-MONITOR"` і `ssl-ssh-profile "certificate-inspection"`.',
        'Поверхні інспекції GUI і CLI: перевіряйте ISDB через `diagnose internet-service id <id>` і `diagnose firewall internet-service match <vdom> <ip> <mask>`, живий кеш SD-WAN застосунків через `diagnose sys sdwan internet-service-app-ctrl-list`, а вибрані правила — через `diagnose sys sdwan service4` та `diagnose sys session list` (`sdwan_mbr_seq`, `service_id`).',
        'Чому для App Steering потрібен хоча б Certificate Inspection: зашифрований TLS 1.3 досі передає Server Name Indication (SNI) у ClientHello — додавання мінімум `certificate-inspection` разом з `application-list` (у режимі Flow) гарантує, що `ipsengine` витягне SNI без потреби в повному MitM Deep Inspection лише заради SD-WAN.',
        'Передумови та застереження щодо операційних ризиків: ніколи не ставте App-ID правило SD-WAN вище правила ISDB/підмережі без перевірки, що `application-list` підв’язано до КОЖНОЇ вихідної політики цієї зони — інакше правило ніколи не спрацює. Стережіться браузерного Encrypted Client Hello (ECH) чи DoH, які обходять SNI/DNS; блокуйте DoH (`Firefox/Chrome canary`), якщо покладаєтеся на FQDN/App steering.',
        'Детермінована процедура відкату: (1) якщо App-ID пропускає нові SaaS-потоки через ротацію CDN IP або відсутній сенсор, перемкніть критичні SaaS-правила назад на **ISDB**-об’єкти (`set internet-service-enable enable`, `set internet-service-name "Microsoft-Teams"`), які спрацьовують із Пакета 1 без прогріву кешу; (2) очистьте застарілі записи за хибної класифікації (`diagnose sys sdwan internet-service-app-ctrl-flush`); (3) переконайтеся у зростанні лічильників у `diagnose sys sdwan service4`.'
      ],
      cliTitles: [
        'Правило SD-WAN ISDB + правило App-ID з обов’язковою прив’язкою UTM у політиці',
        'Інспекція ISDB, прогріву кешу App-ID і діагностика фолбеку в Implicit-правило'
      ],
      expected: 'Simulated evidence: `diagnose firewall internet-service match` знаходить `Microsoft-Office365` на Пакеті 1 (`service_id=1`). Для правила App-Control 2 (`Zoom.Meeting`) Сесія 1 потрапляє на `service_id=0` (implicit), одночасно заповнюючи `diagnose sys sdwan internet-service-app-ctrl-list` (`198.51.100.90:443/6 -> app 41468`), а Сесія 2+ одразу збігається з `service_id=2` на SYN.',
      troubleshooting: [
        {
          symptom: 'Правило SD-WAN `APPCTRL-ZOOM-STEER` увесь тиждень показує 0 спрацювань, тоді як трафік Zoom зливається на лімітований LTE `wan2` через правило implicit.',
          causes: [
            'Вихідна політика фаєрвола 30 має `utm-status disable` або не містить `application-list` / `certificate-inspection`, тому `ipsengine` не класифікує L7 App-ID, а 3-кортежний кеш порожній.',
            'Клієнти використовують DoH у браузері (`port 443`) або кастомний QUIC, що блокує парсинг TLS SNI без сканування UDP/443.',
            'Simulated evidence: `diagnose sys sdwan internet-service-app-ctrl-list` повертає нуль рядків, а `diagnose sys session list` показує `service_id=0`.'
          ],
          resolution: [
            'Призначте `application-list "CORP-APP-MONITOR"` і `ssl-ssh-profile "certificate-inspection"` у режимі Flow до політики 30.',
            'Перевірте чинність ліцензій FortiGuard ISDB/AppDB (`diagnose autoupdate versions`) і переконайтеся, що `internet-service-app-ctrl-list` наповнюється після 1–2 тестових підключень.'
          ]
        },
        {
          symptom: 'FQDN-правило SD-WAN для `*.saas.example.invalid` працює для ноутбуків Windows на корпоративному DNS, але не спрацьовує для Mac з iCloud Private Relay чи DoH у браузері.',
          causes: [
            'Клієнти розв’язують SaaS A-записи всередині шифрованих тунелів DoH/MASQUE в обхід DNS snooping на FortiGate (`dns-session-helper` / `dnsfilter`), залишаючи кеш wildcard FQDN порожнім для цих адрес.',
            'Simulated evidence: `diagnose firewall fqdn list` не містить CDN IP, видимого у `diagnose sys session list`.'
          ],
          resolution: [
            'Замініть wildcard FQDN-керування на об’єкти FortiGuard **ISDB** (`internet-service-name`) там, де вони доступні, або блокуйте DoH (`DoH` App-Control / примусовий відкат з QUIC `UDP/443`), щоб клієнти ходили крізь корпоративний DNS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому SD-WAN правило на базі Application Control не скеровує НАЙПЕРШЕ TCP-з’єднання до нової IP-адреси SaaS, тоді як правило ISDB спрацьовує з Пакета 1?',
          a: 'Пряма відповідь: FortiOS не може знати L7 Application ID на Пакеті 1 (TCP SYN), бо TLS SNI та HTTP payload іще не надійшли — тому З’єднання 1 провалюється в нижче/implicit правило і наповнює 3-кортежний кеш `(IP, port, proto)` для З’єднання 2+, тоді як ISDB заздалегідь завантажує таблиці IP/портів із FortiGuard.\n\nМеханіка і приклад: `ipsengine` інспектує ClientHello SNI на Пакетах 3–4 (потрібен `application-list` + `certificate-inspection` у політиці фаєрвола!) і записує `(198.51.100.90, 443, TCP) -> AppID 41468` у `diagnose sys sdwan internet-service-app-ctrl-list`. Наступні потоки влучають у Правило 2 уже на SYN.\n\nТипова помилка: забути ввімкнути `application-list` у політиці фаєрвола, через що 100% з’єднань (а не лише перше) потрапляють в implicit.\n\nКритерії оцінювання: чітко протиставляє заздалегідь завантажені таблиці ISDB L3/L4 та L7 прогрів 3-кортежного кешу `ipsengine` і вказує обов’язковий UTM-сенсор у політиці.',
          difficulty: 'Principal'
        },
        {
          q: 'Як команда `diagnose sys session list` за 10 секунд підтверджує, чи трафік пішов за явним SD-WAN правилом, чи провалився у правило implicit?',
          a: 'Пряма відповідь: перевірте поля `sdwan_service_id` (або `service_id`) і `sdwan_mbr_seq` у виводі `diagnose sys session list` — значення `service_id=0` однозначно доводить провал у правило implicit.\n\nМеханіка і приклад: звірте `service_id` із `diagnose sys sdwan service4` (`Service(1)` тощо). Якщо `service_id=0`, перевіряйте об’єкти source/destination, збіг ISDB (`diagnose firewall internet-service match`), SLA-відповідність (`sla(0x1)`) та порядок правил.\n\nТипова помилка: думати, що явне SD-WAN правило спрацювало лише тому, що пакет вийшов через `wan1` (який може бути обраний простим хешем implicit-правила!).\n\nКритерії оцінювання: називає сигнатуру `service_id=0` і пояснює, чому сам лише вихідний інтерфейс не доводить спрацювання явного правила.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: доказ збігу ISDB на 1-му пакеті проти прогріву кешу App-Control та фолбеку в Implicit',
        objectives: [
          'Простежити фолбек Сесії 1 проти точного керування Сесії 2+ за допомогою `diagnose sys sdwan internet-service-app-ctrl-list`.',
          'Довести, як відсутність `application-list` у політиці фаєрвола ламає App-ID SD-WAN маршрутизацію.'
        ],
        steps: [
          'Налаштуйте SD-WAN Rule 1 (`ISDB`) і Rule 2 (`internet-service-app-ctrl`), а також Політику 30 з `application-list` + `certificate-inspection`.',
          'Очистьте кеш (`diagnose sys sdwan internet-service-app-ctrl-flush`) та ініціюйте два послідовні HTTPS-з’єднання до тестового SaaS.',
          'Перевірте `diagnose sys session list` для З’єднання 1 (`service_id=0`) та З’єднання 2 (`service_id=2`), підтвердивши 3-кортежний запис у `internet-service-app-ctrl-list`.',
          'Ін’єкція збою: приберіть `application-list` із Політики 30, очистьте кеш і переконайтеся, що обидві сесії стабільно падають у `service_id=0`; відновіть `application-list` для відкату.'
        ]
      }
    },
    {
      title: 'Sterowanie ruchem w SD-WAN wg Application i ISDB: pamięć podręczna `app-id` pierwszego pakietu, DNS Snooping i spadek do reguły Implicit',
      designBrief: 'Zapewnij precyzyjne kierowanie SaaS/UCaaS w SD-WAN od pierwszego pakietu za pomocą ISDB oraz rozgrzewania pamięci Application Control (`internet-service-app-ctrl`), diagnozując niepożądane spadki do reguły implicit.',
      overview: 'Głębokie sygnatury warstwy L7 Application Control (`internet-service-app-ctrl`) nie rozpoznają aplikacji w pierwszym pakiecie TCP SYN, ponieważ nie dotarł jeszcze TLS SNI ani ładunek HTTP. Bez znajomości 3-krotkowej pamięci podręcznej aplikacji SD-WAN w FortiOS (`dstip/dport/proto -> app-id`), DNS snooping oraz różnic między ISDB a dopasowaniem SaaS inżynierowie widzą, jak pierwsze przepływy wpadają do reguły `implicit` (`wan2` zamiast światłowodu `wan1`) lub zrywają się w trakcie sesji.',
      keyConcepts: [
        {
          term: 'Paradoks pierwszego pakietu (`app-id` vs ISDB)',
          detail: 'Obiekty ISDB (`Microsoft-Office365`, `Zoom`) wypełniają bazę IP/port w jądrze FortiGate z FortiGuard PRZED nadejściem ruchu, umożliwiając deterministyczne dopasowanie reguły SD-WAN od **pierwszego pakietu** (SYN). Natomiast `internet-service-app-ctrl` (App Control ID) wymaga inspekcji pakietów 3–5 przez `ipsengine` (ClientHello SNI): pakiet 1 wpada w regułę zapasową/implicit, po czym uczy 3-krotkę `(dst-ip, dst-port, proto)` do pamięci podręcznej SD-WAN dla KOLEJNYCH sesji.'
        },
        {
          term: 'Pamięć podręczna 3-tuple App-ID i wymóg rozgrzewki `app-ctrl`',
          detail: 'Gdy `ipsengine` rozpozna `198.51.100.80:443/tcp` jako `Microsoft.Teams`, zapisuje wpis w pamięci jądra SD-WAN (`diagnose sys sdwan internet-service-app-ctrl-list`). Pierwsze połączenie zostaje na łączu zapasowym (o ile nie zostanie przełączone z zerwaniem NAT!), a połączenie nr 2+ trafia już dokładnie na SYN aż do wygaśnięcia TTL lub rotacji IP w CDN.'
        },
        {
          term: 'Pułapki DNS Snooping (`dns-match-ip` / FQDN)',
          detail: 'Reguły oparte na wildcard FQDN lub DNS snooping zawodzą, gdy klienci korzystają z DoH/DoT (`8.8.8.8:443` / DoH w przeglądarce) z pominięciem inspekcji DNS na FortiGate, albo gdy cache DNS klienta żyje dłużej niż tabela TTL DNS w FortiGate (`diagnose firewall fqdn list`).'
        },
        {
          term: 'Pułapka spadku do domyślnej reguły Implicit SD-WAN',
          detail: 'Jeśli reguła SD-WAN odwołuje się do Application Control ID, ale dopasowana polityka zapory nie posiada aktywnego sensora **Application Control** (lub `utm-status enable`), FortiGate NIGDY nie wypełni pamięci aplikacji — 100% sesji cicho spada do dolnej reguły `implicit` (`load-balance-mode`).'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: oddział `BR-08` kieruje `Microsoft-Office365` i `Teams` (`198.51.100.0/24` symulowane VIP-y SaaS) przez `wan1` (światłowód), a ruch masowy przez `wan2` (Broadband) regułą implicit. Wewnętrzny DNS (`10.80.5.53`) przechodzi przez FortiGate (`wan1`/`wan2`), a polityka wychodząca `30` podpina `application-list "CORP-APP-MONITOR"` oraz `ssl-ssh-profile "certificate-inspection"`.',
        'Powierzchnie inspekcji GUI i CLI: badaj dopasowanie ISDB przez `diagnose internet-service id <id>` i `diagnose firewall internet-service match <vdom> <ip> <mask>`, nauczoną pamięć aplikacji SD-WAN przez `diagnose sys sdwan internet-service-app-ctrl-list` oraz wybrane reguły przez `diagnose sys sdwan service4` i `diagnose sys session list` (`sdwan_mbr_seq`, `service_id`).',
        'Dlaczego przynajmniej Certificate Inspection jest wymagany do sterowania aplikacjami: nawet szyfrowany TLS 1.3 nadal odkrywa Server Name Indication (SNI) w ClientHello — dołączenie minimum `certificate-inspection` obok `application-list` (w trybie Flow) pozwala `ipsengine` odczytać SNI bez potrzeby pełnej inspekcji MitM Deep Inspection wyłącznie dla SD-WAN.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie stawiaj reguły App-ID SD-WAN powyżej reguły ISDB/podsieci bez weryfikacji, czy KAŻDA polityka wychodząca tej strefy zawiera `application-list` — inaczej reguła nie zadziała. Uważaj na Encrypted Client Hello (ECH) lub DoH omijające SNI/DNS; blokuj DoH (`Firefox/Chrome canary`) przy zależności od FQDN/App steering.',
        'Deterministyczna procedura wycofania: (1) jeśli sterowanie App-ID gubi nowe sesje SaaS przez rotację IP CDN albo brak sensora, przełącz krytyczne usługi z powrotem na wpisy **ISDB** (`set internet-service-enable enable`, `set internet-service-name "Microsoft-Teams"`), które dopasowują Pakiet 1 bez rozgrzewki cache; (2) przy błędnej klasyfikacji wyczyść pamięć (`diagnose sys sdwan internet-service-app-ctrl-flush`); (3) sprawdź przyrost liczników w `diagnose sys sdwan service4`.'
      ],
      cliTitles: [
        'Reguła SD-WAN ISDB + reguła App-ID z wymaganym podpięciem UTM w polityce',
        'Inspekcja dopasowania ISDB, rozgrzewki pamięci App-ID i diagnostyka reguły Implicit'
      ],
      expected: 'Simulated evidence: `diagnose firewall internet-service match` dopasowuje `Microsoft-Office365` na Pakiecie 1 (`service_id=1`). Dla reguły App-Control 2 (`Zoom.Meeting`) Sesja 1 wpada na `service_id=0` (implicit), jednocześnie wpisując do `diagnose sys sdwan internet-service-app-ctrl-list` rekord (`198.51.100.90:443/6 -> app 41468`), dzięki czemu Sesja 2+ trafia w `service_id=2` od pakietu SYN.',
      troubleshooting: [
        {
          symptom: 'Reguła SD-WAN `APPCTRL-ZOOM-STEER` wykazuje zero trafień przez cały tydzień, podczas gdy Zoom ucieka na limitowane LTE `wan2` przez regułę implicit.',
          causes: [
            'Polityka wychodząca 30 ma `utm-status disable` albo nie ma `application-list` / `certificate-inspection`, przez co `ipsengine` nigdy nie rozpoznaje L7 App-ID i pamięć 3-tuple jest pusta.',
            'Klienci używają DoH w przeglądarce (`port 443`) lub niestandardowego QUIC bez skanowania UDP/443.',
            'Simulated evidence: `diagnose sys sdwan internet-service-app-ctrl-list` zwraca zero wierszy, a `diagnose sys session list` pokazuje `service_id=0`.'
          ],
          resolution: [
            'Dołącz `application-list "CORP-APP-MONITOR"` oraz `ssl-ssh-profile "certificate-inspection"` w trybie Flow do polityki 30.',
            'Zweryfikuj ważność baz FortiGuard ISDB/AppDB (`diagnose autoupdate versions`) i potwierdź pojawienie się wpisów w `internet-service-app-ctrl-list` po 1–2 testach.'
          ]
        },
        {
          symptom: 'Reguła FQDN SD-WAN dla `*.saas.example.invalid` działa na laptopach Windows z korporacyjnym DNS, lecz zawodzi na Macach z iCloud Private Relay / DoH.',
          causes: [
            'Urządzenia rozwiązują rekordy A SaaS wewnątrz szyfrowanych tuneli DoH/MASQUE z pominięciem DNS snooping na FortiGate (`dns-session-helper` / `dnsfilter`), pozostawiając pamięć wildcard FQDN pustą.',
            'Simulated evidence: `diagnose firewall fqdn list` nie zawiera rozwiązanego IP CDN widocznego w `diagnose sys session list`.'
          ],
          resolution: [
            'Zastąp wildcardowe reguły FQDN obiektami FortiGuard **ISDB** (`internet-service-name`) tam, gdzie istnieją, lub zablokuj DoH (`DoH` App-Control / kontrola QUIC `UDP/443`), wymuszając korporacyjny DNS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego reguła SD-WAN oparta na Application Control nie przekieruje PIERWSZEGO połączenia TCP do nowego IP SaaS, podczas gdy reguła ISDB kieruje Pakiet 1?',
          a: 'Bezpośrednia odpowiedź: FortiOS nie zna L7 Application ID na Pakiecie 1 (TCP SYN), bo nie dotarły jeszcze TLS SNI ani dane HTTP — więc Połączenie 1 spada do niższej/implicit reguły, ucząc jednocześnie pamięć 3-tuple `(IP, port, proto)` dla Połączenia 2+, podczas gdy ISDB wstępnie ładuje mapowania IP/port z FortiGuard.\n\nMechanizm i przykład: `ipsengine` bada ClientHello SNI w Pakietach 3–4 (wymaga `application-list` + `certificate-inspection` na polityce zapory!) i zapisuje `(198.51.100.90, 443, TCP) -> AppID 41468` w `diagnose sys sdwan internet-service-app-ctrl-list`. Kolejne sesje dopasowują Regułę 2 już na SYN.\n\nTypowy błąd: brak `application-list` na polityce zapory, co powoduje spadek 100% połączeń — nie tylko pierwszego — do reguły implicit.\n\nKryteria oceny: wyraźnie zestawia wstępnie załadowane tabele ISDB L3/L4 z rozgrzewką pamięci 3-tuple `ipsengine` L7 i wskazuje wymóg sensora UTM w polityce.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak polecenie `diagnose sys session list` potwierdza w 10 sekund, czy ruch trafił w jawną regułę SD-WAN, czy spadł do reguły implicit?',
          a: 'Bezpośrednia odpowiedź: sprawdź pola `sdwan_service_id` (lub `service_id`) oraz `sdwan_mbr_seq` w `diagnose sys session list` — wartość `service_id=0` jednoznacznie dowodzi przejścia do reguły implicit.\n\nMechanizm i przykład: skoreluj `service_id` z `diagnose sys sdwan service4` (`Service(1)` itd.). Jeśli `service_id=0`, sprawdź obiekty źródłowe/docelowe, dopasowanie ISDB (`diagnose firewall internet-service match`), spełnienie SLA (`sla(0x1)`) i kolejność reguł.\n\nTypowy błąd: założenie, że jawna reguła zadziałała, wyłącznie dlatego że pakiet wyszedł przez `wan1` (co mogło wyniknąć z hasha reguły implicit!).\n\nKryteria oceny: wskazuje sygnaturę `service_id=0` i wyjaśnia, dlaczego sam interfejs wyjściowy nie dowodzi dopasowania reguły.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Udowodnienie pierwszego pakietu ISDB vs rozgrzewki pamięci App-Control i spadku Implicit',
        objectives: [
          'Zaobserwować spadek Sesji 1 vs kierowanie Sesji 2+ przy użyciu `diagnose sys sdwan internet-service-app-ctrl-list`.',
          'Wykazać, jak brak `application-list` w polityce zapory psuje sterowanie App-ID w SD-WAN.'
        ],
        steps: [
          'Skonfiguruj SD-WAN Rule 1 (`ISDB`) i Rule 2 (`internet-service-app-ctrl`) oraz Politykę 30 z `application-list` + `certificate-inspection`.',
          'Wyczyść pamięć (`diagnose sys sdwan internet-service-app-ctrl-flush`) i zainicjuj dwa kolejne połączenia HTTPS do testowego SaaS.',
          'Sprawdź `diagnose sys session list` dla Połączenia 1 (`service_id=0`) i Połączenia 2 (`service_id=2`), weryfikując wpis 3-tuple w `internet-service-app-ctrl-list`.',
          'Wstrzyknięcie błędu: usuń `application-list` z Polityki 30, wyczyść pamięć i potwierdź, że obie sesje spadają na stałe do `service_id=0`; przywróć `application-list` w ramach rollbacku.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-advpn2-brownout-asymmetry',
    {
      title: 'Збіжність ADVPN 2.0 при brownout, закріплення BGP Community і відновлення асиметричного звороту',
      designBrief: 'Синхронізуйте телеметрію граничних shortcut-каналів ADVPN 2.0 із тегуванням маршрутів BGP community на хабі (`route-map-out-preferable` + `route-tag`), щоб деградовані оверлеї симетрично виводилися з експлуатації на обох напрямках.',
      overview: 'Під час прихованого brownout (високий джитер або 4% втрат пакетів без розриву BGP TCP чи падіння тунелю) філіальний FortiGate швидко переводить вихідний трафік з Overlay 1 на Overlay 2 за локальним Performance SLA. Проте без самовідновлюваного BGP у SD-WAN (`config neighbor` SLA tracking + `route-map-out-preferable`) та зондування шляхів ADVPN 2.0 (`advpn-version 2`), Hub або віддалений spoke продовжує штовхати зворотні пакети деградованим Overlay 1 — спричиняючи жорстку односторонню асиметрію голосу та БД.',
      keyConcepts: [
        {
          term: 'ADVPN 2.0 Edge Discovery проти тригера Shortcut в ADVPN 1.0',
          detail: 'ADVPN 1.0 запускав динамічні shortcuts сліпо за ICMP/трафіком через Hub без розуміння наскрізної якості SLA між ISP1 та ISP2. ADVPN 2.0 (`set advpn-version 2` у FortiOS 7.4.2+/7.6) вбудовує безперервні граничні зонди керування шляхом прямо поверх shortcut-лінкiв, дозволяючи філіям обирати й перемикати прямі тунелі за прямою телеметрією SLA.'
        },
        {
          term: 'Самовідновлюваний BGP у SD-WAN (`route-map-out-preferable` і `route-tag`)',
          detail: 'На філії `config system sdwan -> config neighbor` прив’язує кожного BGP-сусіда (`10.255.1.1` на ISP1, `10.255.2.1` на ISP2) до Performance SLA (`sla-id 1`). Коли ISP1 відповідає SLA, BGP анонсує LAN філії з `route-map-out-preferable` (`community 65100:101`); при порушенні SLA BGP перемикається на `route-map-out` (`community 65100:999`) — без розриву TCP-сесії BGP!'
        },
        {
          term: 'Керування зворотним трафіком хаба через `route-tag` + SD-WAN правила',
          detail: 'На хабі вхідний `route-map-in` перетворює community `65100:101` -> `set set-route-tag 101` та `65100:999` -> `set set-route-tag 999`. Правила SD-WAN на хабі збігаються за `set route-tag` або `tie-break fib-best-match` + пріоритетом BGP хаба, дзеркально синхронізуючи зворотний маршрут із живим каналом філії.'
        },
        {
          term: 'Розрив і перебудова Shortcut під час brownout',
          detail: 'Якщо наявний прямий shortcut ADVPN 2.0 через ISP1 потрапляє у brownout, комбінація `preserve-session-route disable` на тунельних інтерфейсах оверлею та `net-device disable` + `tie-break fib-best-match` переводить трафік на shortcut через ISP2 (або тимчасово через Hub) замість зависання на деградованій Child SA.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: корпоративний ADVPN 2.0 із двома ISP (`AS 65100`): Hub `HUB1` термінує `H1-ISP1` (`10.255.1.1/24` dial-up) і `H1-ISP2` (`10.255.2.1/24`). Філії (`BR-01` `10.101.0.0/24`, `BR-02` `10.102.0.0/24`) піднімають iBGP по обох оверлеях (Hub є Route Reflector без підміни next-hop!). Performance SLA `HUB-OVERLAY-HC` зондує `10.255.255.1` (Loopback хаба) обома тунелями.',
        'Поверхні інспекції GUI і CLI: перевіряйте граничні шляхи ADVPN 2.0 та shortcuts через `diagnose vpn ike gateway list`, `get vpn ipsec tunnel summary`, `diagnose sys sdwan health-check HUB-OVERLAY-HC`, `get router info bgp neighbors 10.255.1.1 advertised-routes` та `get router info routing-table 10.102.0.0/24` (контролюйте `route tag` на хабі).',
        'Смертельна пастка `next-hop-self` на Route Reflector: НІКОЛИ не вмикайте `set next-hop-self enable` на Hub Route Reflector для spoke-to-spoke iBGP-префіксів! Це перезапише next-hop `BR-02` на тунельну IP хаба, примусивши весь трафік між філіями йти шпилькою (hairpin) через Hub навіть після підняття прямого ADVPN 2.0 shortcut. Залишайте оригінальний next-hop філії.',
        'Передумови та застереження щодо операційних ризиків: зміна `advpn-version` або `net-device disable` на живих dial-up шлюзах хаба розірве тунелі всім підключеним філіям одночасно. Завжди перевіряйте переходи community `route-map-out-preferable` на пілотній філії та вмикайте `set soft-reconfiguration enable` на BGP-пірах, щоб оновлення політик не скидали BGP TCP (`Established`).',
        'Детермінована процедура відкату: (1) якщо флапінг community розгойдує BGP на хабі під час коливань ISP, збільште `recoverytime` (`12–20`) і `hold-down-time` (`30`s) у `config system sdwan -> config health-check`; (2) якщо правила `route-tag` на хабі некоректно перекидають зворотний трафік, приберіть `route-map-out-preferable` на пілотній філії та виконайте `execute router clear bgp ip 10.255.1.1 soft out`; (3) підтвердьте симетричне зростання лічильників `enc`/`dec` на `H1-ISP2`.'
      ],
      cliTitles: [
        'Закріплення BGP community на філії ADVPN 2.0 (`route-map-out-preferable`)',
        'Зіставлення community у `route-tag` на хабі, аудит збіжності ADVPN 2.0 та відкат'
      ],
      expected: 'Simulated evidence: ін’єкція 4% втрат на `ISP1` утримує BGP `Established`, тоді як `get router info bgp neighbors 10.255.1.1 advertised-routes` за 2.0s міняє community для `10.101.0.0/24` із `65100:101` на `65100:999`. На хабі `get router info bgp network 10.101.0.0/24` миттєво обирає `10.255.2.x` (`localpref 200`, `route tag 101`), відновлюючи симетричний трафік поверх `ISP2` shortcuts.',
      troubleshooting: [
        {
          symptom: 'Під час втрат на ISP1 філія чисто шле VoIP через `H1-ISP2`, але зворотні відповіді хаба далі йдуть асиметрично через деградований `H1-ISP1`, спричиняючи односторонній звук.',
          causes: [
            'На філії пропущено `config system sdwan -> config neighbor` або задано хибний `sla-id`, тож BGP не перемкнувся з `route-map-out-preferable` на `route-map-out` під час brownout.',
            'На хабі у `route-map-in` бракувало `set-local-preference 50` для `65100:999` (або правило SD-WAN хаба не збігалося за `route-tag 101`), залишивши RIB хаба на `H1-ISP1`.',
            'Simulated evidence: `get router info bgp network 10.101.0.0/24` на хабі все ще показує `65100:101` та `best` next-hop через `H1-ISP1`.'
          ],
          resolution: [
            'Звірте точний збіг IP сусіда BGP із `config system sdwan -> config neighbor` (`edit "10.255.1.1"`) та `sla-id 1`.',
            'Переконайтеся, що вхідна route-map хаба знижує `local-preference` для `65100:999` нижче здорового `ISP2` (`50 < 200`) і виставляє окремі значення `route-tag`.'
          ]
        },
        {
          symptom: 'Міжфіліальні shortcuts ADVPN 2.0 піднялися (`get vpn ipsec tunnel summary` показує `H1-ISP2_0` UP), але ping/RDP між `BR-01` і `BR-02` продовжують іти через Hub.',
          causes: [
            'На Hub BGP Route Reflector у `neighbor-group` увімкнено `set next-hop-self enable`, який перезаписує next-hop `BR-02` на IP хаба замість збереження оверлейної IP філії `BR-02`.',
            'Simulated evidence: на `BR-01` вивід `get router info bgp network 10.102.0.0/24` показує `next-hop 10.255.2.1` (Hub) замість `10.255.2.102` (`BR-02`).'
          ],
          resolution: [
            'Вимкніть `next-hop-self` на spoke-to-spoke `neighbor-group` у Hub RR (`set next-hop-self disable` для збереження оригінального next-hop філії) і виконайте `execute router clear bgp all soft`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як самовідновлюваний BGP у SD-WAN (`route-map-out-preferable`) усуває асиметричний brownout між Spoke і Hub БЕЗ розриву BGP-сесій?',
          a: 'Пряма відповідь: він напряму прив’язує стан локального SD-WAN Performance SLA (`config neighbor -> sla-id`) до вибору вихідної BGP route-map, динамічно міняючи community (`65100:101` -> `65100:999`) через soft BGP-оновлення зі збереженням TCP/BGP `Established`.\n\nМеханіка і приклад: коли `ISP1` перевищує 2% втрат протягом `failtime 4`, філія змінює `route-map-out-preferable` на `route-map-out` (`65100:999`). Вхідна route-map хаба знижує `local-preference` (`200 -> 50`) і оновлює `route-tag`, переводячи зворотну маршрутизацію та SD-WAN правила хаба на `ISP2` за ~2 секунди без очікування hold-timer.\n\nТипова помилка: закручувати BGP hold-timers до 3 секунд, що викликає CPU-спричинені флапи BGP на сотнях філій.\n\nКритерії оцінювання: пояснює `route-map-out-preferable` проти `route-map-out`, симетрію `route-tag`/`local-preference` на хабі та чому BGP TCP лишається активним.',
          difficulty: 'Architect'
        },
        {
          q: 'Що ламає пряму маршрутизацію через ADVPN 2.0 shortcut, якщо Hub Route Reflector використовує `set next-hop-self enable` у бік філій?',
          a: 'Пряма відповідь: `next-hop-self` перезаписує оверлейну IP наступного переходу Spoke B на IP хаба, через що FIB на Spoke A заволікає пакети назад крізь Hub навіть за наявності активної IPsec shortcut SA.\n\nМеханіка і приклад: щоб ADVPN shortcut перехоплював трафік, `get router info bgp network <Spoke-B-LAN>` на Spoke A мусить показувати тунельну/loopback IP самого Spoke B як BGP next-hop, прив’язуючи маршрут до нового динамічного інтерфейсу `H1-ISP2_0`.\n\nТипова помилка: копіювати шаблон MPLS PE `next-hop-self` на ADVPN Route Reflector.\n\nКритерії оцінювання: формулює правило збереження BGP next-hop для ADVPN RR і наводить точну команду перевірки `get router info bgp network`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: забезпечення двосторонньої симетрії під час brownout ADVPN 2.0',
        objectives: [
          'Прив’язати Performance SLA `HUB-OVERLAY-HC` філії до BGP-пірів через `config system sdwan -> config neighbor`.',
          'Налаштувати `route-map-out-preferable` (`65100:101`) проти `route-map-out` (`65100:999`) і перетворення `route-tag` на хабі.',
          'Інжектувати 4% втрат на `ISP1` і довести симетричний перехід на `ISP2` без розриву BGP.'
        ],
        steps: [
          'Підніміть Hub + 2 філії з подвійними ISP-оверлеями (`10.255.1.0/24`, `10.255.2.0/24`) та підтвердьте утворення shortcuts `advpn-version 2`.',
          'Налаштуйте `route-map-out-preferable` на `BR-01` і збіг community `HUB-FROM-SPOKE` на хабі.',
          'Ін’єкція збою: внесіть 4% втрат на `ISP1`; переконайтеся, що BGP на `BR-01` лишається Established (`get router info bgp summary`), а на хабі `get router info bgp network 10.101.0.0/24` переносить пріоритет на `10.255.2.101` (`tag 101`).',
          'Приберіть втрати, зафіксуйте стабілізоване повернення після `recoverytime 12` і перевірте відкат через `unset route-map-out-preferable` + `soft out`.'
        ]
      }
    },
    {
      title: 'Konwergencja ADVPN 2.0 podczas brownoutu, przypięcie społeczności BGP i odzyskanie symetrii powrotu',
      designBrief: 'Zsynchronizuj brzegową telemetrię skrótów ADVPN 2.0 z tagowaniem tras społecznościami BGP na Hubie (`route-map-out-preferable` + `route-tag`), aby zdegradowane nakładki wycofywały się symetrycznie w obu kierunkach.',
      overview: 'Podczas cichego brownoutu (wysoki jitter lub 4% strat pakietów bez zerwania sesji TCP BGP ani tunelu) oddziałowy FortiGate szybko przerzuca ruch wychodzący z Overlay 1 na Overlay 2 dzięki lokalnemu Performance SLA. Jednak bez samonaprawiającego się BGP w SD-WAN (`config neighbor` SLA tracking + `route-map-out-preferable`) i sond ścieżek ADVPN 2.0 (`advpn-version 2`), Hub albo zdalny oddział nadal odsyła pakiety powrotne uszkodzonym Overlay 1 — powodując ostrą asymetrię głosu i baz danych.',
      keyConcepts: [
        {
          term: 'ADVPN 2.0 Edge Discovery vs wyzwalacz Shortcut w ADVPN 1.0',
          detail: 'ADVPN 1.0 inicjował dynamiczne skróty ślepo na podstawie ICMP/ruchu przez Hub bez wiedzy o jakości SLA end-to-end na ISP1 vs ISP2. ADVPN 2.0 (`set advpn-version 2` w FortiOS 7.4.2+/7.6) wbudowuje ciągłe brzegowe sondy zarządzania ścieżką bezpośrednio na łączach shortcut, umożliwiając oddziałom wybór i przełączanie skrótów według bieżącej telemetrii SLA.'
        },
        {
          term: 'Samonaprawiający się BGP w SD-WAN (`route-map-out-preferable` i `route-tag`)',
          detail: 'W oddziale `config system sdwan -> config neighbor` wiąże każdego sąsiada BGP (`10.255.1.1` na ISP1, `10.255.2.1` na ISP2) z Performance SLA (`sla-id 1`). Gdy ISP1 spełnia SLA, BGP ogłasza podsieci LAN z `route-map-out-preferable` (`community 65100:101`); przy awarii SLA BGP przechodzi na `route-map-out` (`community 65100:999`) — bez rozrywania sesji TCP BGP!'
        },
        {
          term: 'Sterowanie ruchem powrotnym na Hubie przez `route-tag` + reguły SD-WAN',
          detail: 'Na Hubie wejściowa `route-map-in` zamienia społeczność `65100:101` -> `set set-route-tag 101` oraz `65100:999` -> `set set-route-tag 999`. Reguły SD-WAN Huba dopasowują `set route-tag` lub `tie-break fib-best-match` + preferencję BGP Huba, aby ścieżka powrotna natychmiast odzwierciedlała zdrową nakładkę oddziału.'
        },
        {
          term: 'Zamykanie i odbudowa Shortcut podczas brownoutu',
          detail: 'Jeśli istniejący bezpośredni skrót ADVPN 2.0 po ISP1 wpada w brownout, połączenie `preserve-session-route disable` na tunelach nakładki oraz `net-device disable` + `tie-break fib-best-match` przenosi ruch na skrót po ISP2 (lub tymczasowo przez Hub) zamiast zawieszenia na zdegradowanej Child SA.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: korporacyjna sieć dual-ISP ADVPN 2.0 (`AS 65100`): Hub `HUB1` kończy `H1-ISP1` (`10.255.1.1/24` dial-up) i `H1-ISP2` (`10.255.2.1/24`). Oddziały (`BR-01` `10.101.0.0/24`, `BR-02` `10.102.0.0/24`) prowadzą iBGP na obu nakładkach (Hub działa jako Route Reflector z zachowaniem oryginalnego next-hop!). Performance SLA `HUB-OVERLAY-HC` sonduje `10.255.255.1` (Loopback Huba) przez oba tunele.',
        'Powierzchnie inspekcji GUI i CLI: badaj brzegowe ścieżki ADVPN 2.0 i skróty przez `diagnose vpn ike gateway list`, `get vpn ipsec tunnel summary`, `diagnose sys sdwan health-check HUB-OVERLAY-HC`, `get router info bgp neighbors 10.255.1.1 advertised-routes` oraz `get router info routing-table 10.102.0.0/24` (sprawdź `route tag` na Hubie).',
        'Śmiertelna pułapka `next-hop-self` na Route Reflectorze: NIGDY nie ustawiaj `set next-hop-self enable` na Hub Route Reflectorze dla prefiksów spoke-to-spoke iBGP! Spowoduje to nadpisanie next-hop `BR-02` adresem Huba i wymusi hairpin całego ruchu międzyoddziałowego przez Hub nawet po zestawieniu bezpośredniego skrótu ADVPN 2.0.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana `advpn-version` lub `net-device disable` na produkcyjnych bramach dial-up Huba rozłączy jednocześnie wszystkie podpięte oddziały. Testuj przejścia społeczności `route-map-out-preferable` najpierw na kanarkowym oddziale i upewnij się, że `set soft-reconfiguration enable` jest aktywne na peerach BGP, aby odświeżanie polityk nie resetowało TCP BGP (`Established`).',
        'Deterministyczna procedura wycofania: (1) jeśli flapowanie społeczności wywołuje oscylacje BGP na Hubie podczas wahań ISP, wydłuż `recoverytime` (`12–20`) i `hold-down-time` (`30`s) w `config system sdwan -> config health-check`; (2) jeśli reguły `route-tag` na Hubie kierują ruch powrotny błędnie, usuń `route-map-out-preferable` na oddziale pilotażowym i wykonaj `execute router clear bgp ip 10.255.1.1 soft out`; (3) sprawdź symetryczny przyrost liczników `enc`/`dec` na `H1-ISP2`.'
      ],
      cliTitles: [
        'Przypinanie społeczności BGP w oddziale ADVPN 2.0 (`route-map-out-preferable`)',
        'Mapowanie społeczności na `route-tag` na Hubie, audyt konwergencji ADVPN 2.0 i rollback'
      ],
      expected: 'Simulated evidence: wstrzyknięcie 4% strat na `ISP1` utrzymuje BGP `Established`, podczas gdy `get router info bgp neighbors 10.255.1.1 advertised-routes` przełącza społeczność dla `10.101.0.0/24` z `65100:101` na `65100:999` w ciągu 2.0s. Na Hubie `get router info bgp network 10.101.0.0/24` natychmiast wybiera `10.255.2.x` (`localpref 200`, `route tag 101`), przywracając symetryczny ruch dwukierunkowy po skrótach `ISP2`.',
      troubleshooting: [
        {
          symptom: 'Podczas strat pakietów na ISP1 oddział poprawnie wysyła VoIP przez `H1-ISP2`, lecz odpowiedzi z Huba nadal wracają asymetrycznie po wadliwym `H1-ISP1`, powodując jednostronny dźwięk.',
          causes: [
            'W oddziale pominięto `config system sdwan -> config neighbor` lub podano błędny `sla-id`, przez co BGP nie przełączył `route-map-out-preferable` na `route-map-out` podczas brownoutu.',
            'Na Hubie w `route-map-in` zabrakło `set-local-preference 50` dla `65100:999` (lub reguła SD-WAN Huba nie dopasowała `route-tag 101`), utrzymując RIB Huba na `H1-ISP1`.',
            'Simulated evidence: `get router info bgp network 10.101.0.0/24` na Hubie nadal wyświetla `65100:101` oraz `best` next-hop przez `H1-ISP1`.'
          ],
          resolution: [
            'Zweryfikuj dokładne dopasowanie IP sąsiada BGP z `config system sdwan -> config neighbor` (`edit "10.255.1.1"`) i `sla-id 1`.',
            'Potwierdź, że wejściowa route-map Huba obniża `local-preference` dla `65100:999` poniżej zdrowego `ISP2` (`50 < 200`) i przypisuje rozłączne wartości `route-tag`.'
          ]
        },
        {
          symptom: 'Skróty spoke-to-spoke ADVPN 2.0 zestawiają się (`get vpn ipsec tunnel summary` pokazuje `H1-ISP2_0` UP), lecz ping/RDP między `BR-01` i `BR-02` wciąż przechodzą przez Hub.',
          causes: [
            'Na Hubie `neighbor-group` BGP Route Reflectora ma `set next-hop-self enable`, nadpisując next-hop `BR-02` adresem Huba zamiast zachowania nakładkowego IP `BR-02`.',
            'Simulated evidence: na `BR-01` polecenie `get router info bgp network 10.102.0.0/24` pokazuje `next-hop 10.255.2.1` (Hub) zamiast `10.255.2.102` (`BR-02`).'
          ],
          resolution: [
            'Wyłącz `next-hop-self` na spoke-to-spoke `neighbor-group` w Hub RR (`set next-hop-self disable`, aby zachować oryginalny next-hop oddziału) i wykonaj `execute router clear bgp all soft`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób samonaprawiający się BGP w SD-WAN (`route-map-out-preferable`) rozwiązuje asymetrię brownoutu między Spoke i Hub BEZ zrywania sesji BGP?',
          a: 'Bezpośrednia odpowiedź: wiąże stan lokalnego SD-WAN Performance SLA (`config neighbor -> sla-id`) bezpośrednio z wyborem wychodzącej route-map BGP, dynamicznie podmieniając społeczności (`65100:101` -> `65100:999`) miękkim aktualizacjami BGP przy zachowaniu TCP/BGP `Established`.\n\nMechanizm i przykład: gdy `ISP1` przekracza 2% strat przez `failtime 4`, oddział przełącza `route-map-out-preferable` na `route-map-out` (`65100:999`). Wejściowa route-map Huba obniża `local-preference` (`200 -> 50`) i zmienia `route-tag`, przerzucając routing powrotny oraz reguły SD-WAN Huba na `ISP2` w ~2 sekundy — zero czekania na hold-timer.\n\nTypowy błąd: skracanie BGP hold timers do 3 sekund, co grozi flapami BGP napędzanymi CPU na setkach oddziałów.\n\nKryteria oceny: tłumaczy `route-map-out-preferable` vs `route-map-out`, symetrię `route-tag`/`local-preference` na Hubie oraz utrzymanie sesji TCP BGP.',
          difficulty: 'Architect'
        },
        {
          q: 'Co psuje przekazywanie po skrótach ADVPN 2.0, jeśli Hub Route Reflector ma włączone `set next-hop-self enable` w stronę oddziałów?',
          a: 'Bezpośrednia odpowiedź: `next-hop-self` nadpisuje nakładkowy adres IP Spoke B adresem Huba, przez co FIB na Spoke A kieruje pakiety z powrotem przez Hub nawet po zestawieniu bezpośredniego skrótu IPsec.\n\nMechanizm i przykład: aby skrót ADVPN przyciągał ruch, `get router info bgp network <Spoke-B-LAN>` na Spoke A musi wskazywać IP tunelu/loopbacka Spoke B jako next-hop BGP, wiążąc trasę z nowym dynamicznym interfejsem `H1-ISP2_0`.\n\nTypowy błąd: kopiowanie generycznych szablonów MPLS PE z `next-hop-self` na ADVPN Route Reflector.\n\nKryteria oceny: wskazuje regułę zachowania next-hop BGP dla ADVPN RR i podaje dokładną komendę dowodową `get router info bgp network`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Wymuszenie dwukierunkowej symetrii podczas brownoutu ADVPN 2.0',
        objectives: [
          'Powiązać Performance SLA `HUB-OVERLAY-HC` oddziału z peerami BGP przez `config system sdwan -> config neighbor`.',
          'Skonfigurować `route-map-out-preferable` (`65100:101`) vs `route-map-out` (`65100:999`) i konwersję `route-tag` na Hubie.',
          'Wstrzyknąć 4% strat na `ISP1` i udowodnić symetryczne przejście na `ISP2` bez rozłączenia BGP.'
        ],
        steps: [
          'Zestaw Hub + 2 oddziały na dwóch nakładkach ISP (`10.255.1.0/24`, `10.255.2.0/24`) i sprawdź powstawanie skrótów `advpn-version 2`.',
          'Skonfiguruj `route-map-out-preferable` na `BR-01` i dopasowanie społeczności `HUB-FROM-SPOKE` na Hubie.',
          'Wstrzyknięcie awarii: zasymuluj 4% strat pakietów na `ISP1`; potwierdź, że BGP na `BR-01` pozostaje Established (`get router info bgp summary`), a na Hubie `get router info bgp network 10.101.0.0/24` przenosi preferencję na `10.255.2.101` (`tag 101`).',
          'Usuń straty, zweryfikuj tłumiony powrót po `recoverytime 12` i przetestuj rollback przez `unset route-map-out-preferable` + `soft out`.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fgcp-upgrade-maintenance-deep',
    {
      title: 'Безперервне оновлення FGCP HA: послідовність, Session Pickup, OOB Mgmt і таймінги переривання (Abort)',
      designBrief: 'Виконуйте безперервне (uninterruptible) оновлення прошивки кластерів FGCP Active-Passive або Active-Active із виділеним OOB-керуванням, синхронізацією безз’єднаннєвих сесій, гейтами скасування перед кожним кроком і детермінованим відновленням.',
      overview: 'Кластерне оновлення FGCP `uninterruptible` координує вузли по черзі, обмежуючи втрату трафіку коротким моментом перемикання Primary -> Secondary замість тривалого простою на перезавантаження. Проте сліпе натискання Upgrade у GUI без перевірки `ha-mgmt-status`, `upgrade-mode uninterruptible`, `session-pickup-connectionless`, збіжності LACP/GARP на комутаторі та проміжних кроків Upgrade Path регулярно завершується розколотим кластером, скиданням UDP/SIP/VPN сесій або втратою доступу до завислого при завантаженні Secondary.',
      keyConcepts: [
        {
          term: 'Послідовність безперервного оновлення (`set upgrade-mode uninterruptible`)',
          detail: 'У FortiOS 7.4.1–7.6+ параметр `set upgrade-mode uninterruptible` замінює застарілий `set uninterruptible-upgrade enable`. Кроки: 1) Primary надсилає образ на Secondary; 2) Secondary перезавантажується на цільовій прошивці; 3) щойно Secondary повертається в кластер, Primary передає йому роль Primary (шле GARP і підхоплює сесії) та перезавантажується сам; 4) за `override disable` оновлений колишній Primary лишається у ролі Secondary!'
        },
        {
          term: 'Виділене Out-of-Band HA-керування (`ha-mgmt-status enable`)',
          detail: 'Задає унікальну для кожного вузла IP/шлюз керування (окремо від спільного VIP кластера) на інтерфейсах `mgmt` (`ha-mgmt-interfaces`). Це дає змогу підключатися по SSH прямо до Secondary ДО, ПІД ЧАС і ПІСЛЯ його перезавантаження — життєво необхідно, якщо Secondary зависне через помилку конфігурації чи завантаження.'
        },
        {
          term: 'Обмеження Session Pickup (`session-pickup-connectionless` і `session-pickup-expectation`)',
          detail: 'Базовий `session-pickup enable` синхронізує лише TCP та IPsec SA (з опційною затримкою `session-pickup-delay` ~30s). Увімкнення `session-pickup-connectionless` синхронізує UDP/ICMP (критично для DNS/QUIC/RTP), а `session-pickup-expectation` — очікувані сесії session-helper (SIP/FTP) за рахунок вищого трафіку heartbeat.'
        },
        {
          term: 'Ланцюжок Upgrade Path і гейт прийняття рішення Abort',
          detail: 'Кожен багатоетапний перехід (наприклад, 7.2.8 -> 7.4.6 -> 7.6.4) виконує два повні цикли Secondary-потім-Primary. Ви ПОВИННІ точно розрахувати час одного хопу плюс 30-хвилинний запас на холодне відновлення; якщо після Хопу 1 Secondary має розсинхронізацію або губить тестовий трафік — зупиніться ДО завантаження Хопу 2.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: корпоративна HA-пара ядра `FW-DC-A` (Priority 200) та `FW-DC-B` (Priority 100) у режимі FGCP `a-p` (`group-id 12`). Продуктивні транки на `lag-core` (`port1`/`port2`, активний LACP, `lacp-ha-secondary enable`), подвійні heartbeats на `ha1`/`ha2` і виділений OOB `mgmt` (`10.250.10.11/24` на A, `10.250.10.12/24` на B, GW `10.250.10.1`).',
        'Поверхні інспекції GUI і CLI: перевіряйте готовність HA в `System > HA` або через `get system ha status`, `diagnose sys ha checksum show`, `diagnose sys ha dump-by group` і `diagnose debug config-error-log read`. Переходьте з CLI Primary прямо на Secondary командою `execute ha manage <index> <admin>`.',
        'Нюанс LACP і GARP при перемиканні: оскільки порти Passive-вузла FGCP зазвичай тримають link-down або стримують LACP до промоції, ставте `lacp-mode active` і перевіряйте швидку збіжність `lacp-ha-secondary` на суміжному комутаторі. Налаштуйте `set link-failed-signal enable` (або `set arps 5` / `arp-interval 8`), щоб Core-комутатори миттєво оновили віртуальні MAC-адреси.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не запускайте оновлення HA, поки `diagnose sys ha checksum show` показує `out-of-sync`, у FortiManager висять незавершені блокування пакетів або без зашифрованих бекапів ОБОХ вузлів І локально збереженого `.out` бінарника поточної версії на jump-хості. Ніколи не запускайте `upgrade-mode simultaneous` у продакшені без узгодженого повного простою.',
        'Детермінована процедура відкату: (1) Гейт зупинки після ребута Secondary на Хопі 1: якщо Secondary видає критичні помилки `config-error-log` або провалює перевірки, НЕ оновлюйте Primary — ізолюйте Secondary, завантажте його з альтернативного розділу флеш-пам’яті (`execute set-next-reboot secondary`) або відновіть збережений конфіг через `mgmt` OOB; (2) якщо Primary уже оновився і сервіс зламався, перемкніть через `diagnose sys ha reset-uptime` ЛИШЕ якщо неушкоджений вузол має стару версію, інакше виконайте переключення розділів на обох вузлах (`execute set-next-reboot`) + відновлення конфіга.'
      ],
      cliTitles: [
        'Загартований профіль FGCP HA FortiOS 7.4/7.6 для безперервного оновлення',
        'Передпольотна перевірка синхронізації, команди поетапного оновлення та валідація/скасування'
      ],
      expected: 'Simulated evidence: `get system ha status` підтверджує `Configuration Status: synchronized`, `HA Health Status: OK`, обидва heartbeat `ha1`/`ha2` у стані `alive`, а `diagnose sys flash list` показує Boot Image `FGT-7.4.8` у primary і чисто підготовлений `FGT-7.6.4` у secondary. Після оновлення Secondary та передачі ролі Primary кількість TCP і UDP (`session-pickup-connectionless`) сесій синхронізована за 1–2 секунди.',
      troubleshooting: [
        {
          symptom: 'Під час `uninterruptible` оновлення Secondary перезавантажується в 7.6.4, перебирає роль Primary, і 40% QUIC/VoIP/UDP сесій падають на 15 секунд, поки TCP витримує.',
          causes: [
            '`session-pickup-connectionless` залишився вимкненим (`disable` за замовчуванням), тож UDP/ICMP потоки не реплікувалися на Secondary до перемикання.',
            'Аплінк LACP на комутаторі збирався кілька секунд, оскільки порти Secondary не слали LACP PDU до моменту промоції.',
            'Simulated evidence: `show system ha | grep session-pickup` показує лише `set session-pickup enable` без `connectionless`.'
          ],
          resolution: [
            'Увімкніть `set session-pickup-connectionless enable` до наступних вікон обслуговування (переконавшись у запасі смуги heartbeat).',
            'Перевірте наявність `lacp-ha-secondary enable` та інтенсивного GARP (`set arps 5`) на агрегованих транках.'
          ]
        },
        {
          symptom: 'Primary оновлює Secondary, Secondary стартує на 7.6.4, але Primary відмовляється віддавати роль і кластер застрягає у змішаній версії.',
          causes: [
            'Secondary втратив моніторений інтерфейс (`monitor "lag-core"`) або провалив checksum sync через помилку конвертації конфігурації (`config-error-log`) у новій прошивці.',
            'Simulated evidence: `diagnose sys ha dump-by vcluster` показує нижчу вагу здоров’я `vcluster 1` на Secondary через неактивний моніторений порт.'
          ],
          resolution: [
            'Зайдіть напряму на Secondary через його `ha-mgmt-interfaces` IP (`10.250.10.12`) і виконайте `diagnose debug config-error-log read` та `get system interface physical`.',
            'Виправте LACP/порт або скасуйте оновлення, перемкнувши Secondary назад на N-1 розділ флешу (`execute set-next-reboot ...` + `execute reboot`), щоб повернути симетрію кластера.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Fortinet рекомендує `override disable` під час безперервного оновлення FGCP, і який вузол залишається Primary після завершення робіт?',
          a: 'Пряма відповідь: за `override disable` час безперервної роботи HA (`HA Uptime`) має вищий пріоритет за `Priority`, тому весь кластер оновлюється лише з ОДНИМ перемиканням ролі замість двох.\n\nМеханіка і приклад: спершу оновлюється і ребутиться Secondary (FW-B, uptime скидається в 0). Коли FW-B повертається здоровим, FW-A передає йому роль Primary (Перемикання №1) і сам іде на перезавантаження для оновлення. Після завантаження FW-A має менший uptime, ніж FW-B (>5 хв різниці), тому при вимкненому `override` FW-A лишається Secondary, уникаючи другого розривного перехоплення ролі.\n\nТипова помилка: вмикати `override enable` постійно, що спричиняє друге раптове перемикання за кілька хвилин після буту FW-A (часто до повної стабілізації BGP/IPsec).\n\nКритерії оцінювання: чітко описує послідовність 1 перемикання, пояснює 5-хвилинне вікно HA uptime і згадує `diagnose sys ha reset-uptime` для контрольованого зворотного переведення.',
          difficulty: 'Principal'
        },
        {
          q: 'У вас є зашифрований бекап із FortiOS 7.4.8 і пара HA на 7.6.4, яка натрапила на критичний баг. Чи можна просто завантажити конфіг 7.4.8 поверх 7.6.4, і як `ha-mgmt-interfaces` рятує при відкаті розділу?',
          a: 'Пряма відповідь: ніколи не заливайте бекап 7.4.8 прямо на образ 7.6.4 — зміни CLI-схеми зламають парсинг. Спершу завантажте відповідний N-1 розділ флешу (`execute set-next-reboot`), і лише потім відновлюйте конфіг 7.4.8.\n\nМеханіка і приклад: завдяки `ha-mgmt-status enable` кожен вузол має незалежну IP-адресу керування (`10.250.10.11` / `.12`), що дозволяє ізолювати вузли, перевірити `diagnose sys flash list`, перемкнути завантажувальні розділи та відновити бекапи окремо на кожному боксі по OOB навіть коли heartbeat зламаний розбіжністю версій.\n\nТипова помилка: відновлювати старий бекап конфігурації до даунгрейду розділу прошивки.\n\nКритерії оцінювання: дотримується порядку «спершу розділ прошивки -> потім сумісний бекап» і описує OOB-відновлення кожного вузла.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: відпрацювання готовності безперервного оновлення FGCP та відкату розділу',
        objectives: [
          'Налаштувати `upgrade-mode uninterruptible`, `ha-mgmt-interfaces` і `session-pickup-connectionless`.',
          'Виконати передпольотний аудит розділів флеш-пам’яті, контрольних сум HA та `diagnose sys ha dump-by group`.',
          'Змоделювати відмову порту Secondary після ребута та виконати OOB-відкат завантажувального розділу.'
        ],
        steps: [
          'Налаштуйте `FW-DC-A` (Priority 200) і `FW-DC-B` (Priority 100) із heartbeat `ha1`/`ha2` та OOB IP `10.250.10.11` / `.12`.',
          'Перевірте, що `get system ha status` показує `synchronized`, і зафіксуйте `diagnose sys flash list` на обох вузлах через `execute ha manage`.',
          'Увімкніть `session-pickup-connectionless` і запустіть тестовий UDP-потік крізь кластер.',
          'Ін’єкція збою: опустіть моніторений лінк на `FW-DC-B` (`port2` down), щоб побачити, чому Primary не віддає роль, проінспектуйте `diagnose sys ha dump-by vcluster` та відпрацюйте вибір розділу через `execute set-next-reboot`.'
        ]
      }
    },
    {
      title: 'Nieprzerwana aktualizacja FGCP HA: sekwencja, Session Pickup, OOB Mgmt i okno przerwania (Abort)',
      designBrief: 'Wykonuj bezprzerwowe (uninterruptible) aktualizacje firmware klastrów FGCP Active-Passive lub Active-Active z dedykowanym zarządzaniem OOB, synchronizacją sesji bezpołączeniowych, bramkami abort i deterministycznym rollbackiem.',
      overview: 'Nieprzerwana aktualizacja klastra FGCP `uninterruptible` koordynuje węzły sekwencyjnie, redukując przerwę w ruchu do krótkiego przełączenia Primary -> Secondary zamiast pełnego przestoju na restart. Jednak bezmyślne kliknięcie Upgrade w GUI bez weryfikacji `ha-mgmt-status`, `upgrade-mode uninterruptible`, `session-pickup-connectionless`, zbieżności LACP/GARP na przełącznikach oraz kolejnych przeskoków Upgrade Path często kończy się rozbiciem klastra, utratą sesji UDP/SIP/VPN lub brakiem dostępu do zawieszonego Secondary.',
      keyConcepts: [
        {
          term: 'Sekwencja nieprzerwanej aktualizacji (`set upgrade-mode uninterruptible`)',
          detail: 'W FortiOS 7.4.1–7.6+ opcja `set upgrade-mode uninterruptible` zastępuje starsze `set uninterruptible-upgrade enable`. Kolejność: 1) Primary wysyła obraz na Secondary; 2) Secondary restartuje się z nowym firmware; 3) po powrocie Secondary do klastra Primary przekazuje mu rolę Primary (wysyłając GARP i przejmując sesje) i sam się restartuje; 4) przy `override disable` zaktualizowany dawny Primary zostaje Secondary!'
        },
        {
          term: 'Dedykowane zarządzanie Out-of-Band HA (`ha-mgmt-status enable`)',
          detail: 'Przypisuje unikalne dla każdej jednostki IP i bramę zarządzania (oddzielne od wspólnego VIP klastra) na interfejsach `mgmt` (`ha-mgmt-interfaces`). Pozwala połączyć się po SSH bezpośrednio z Secondary PRZED, W TRAKCIE i PO jego restarcie — kluczowe, jeśli Secondary utknie z błędem konfiguracji lub rozruchu.'
        },
        {
          term: 'Limity Session Pickup (`session-pickup-connectionless` i `session-pickup-expectation`)',
          detail: 'Domyślne `session-pickup enable` synchronizuje tylko TCP i IPsec SA (z opcjonalnym opóźnieniem `session-pickup-delay` ~30s). Włączenie `session-pickup-connectionless` synchronizuje UDP/ICMP (krytyczne dla DNS/QUIC/RTP), a `session-pickup-expectation` — sesje oczekiwane przez helpery (SIP/FTP), kosztem większego ruchu heartbeat.'
        },
        {
          term: 'Ścieżka aktualizacji (Upgrade Path) i bramka decyzji Abort',
          detail: 'Każda wieloskokowa aktualizacja (np. 7.2.8 -> 7.4.6 -> 7.6.4) wykonuje dwa pełne cykle Secondary-potem-Primary. Musisz wyliczyć dokładny czas na przeskok plus 30 minut marginesu na zimne przywrócenie; jeśli po Skoku 1 Secondary zgłasza błędy synchronizacji lub traci ruch, przerwij PRZED wgraniem Skoku 2.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: korporacyjna para rdzeniowa HA `FW-DC-A` (Priority 200) i `FW-DC-B` (Priority 100) w trybie FGCP `a-p` (`group-id 12`). Tranki produkcyjne na `lag-core` (`port1`/`port2`, aktywny LACP, `lacp-ha-secondary enable`), podwójne heartbeaty na `ha1`/`ha2` oraz dedykowany OOB `mgmt` (`10.250.10.11/24` na A, `10.250.10.12/24` na B, GW `10.250.10.1`).',
        'Powierzchnie inspekcji GUI i CLI: sprawdzaj gotowość HA w `System > HA` lub przez `get system ha status`, `diagnose sys ha checksum show`, `diagnose sys ha dump-by group` oraz `diagnose debug config-error-log read`. Przechodź z CLI Primary wprost na Secondary poleceniem `execute ha manage <index> <admin>`.',
        'Pułapka LACP i GARP na przełącznikach: ponieważ porty jednostki pasywnej FGCP zwykle pozostają w stanie link-down lub wstrzymują LACP do czasu promocji, ustaw `lacp-mode active` i potwierdź szybką konwergencję `lacp-ha-secondary` na przełącznikach. Ustaw `set link-failed-signal enable` (lub `set arps 5` / `arp-interval 8`), aby przełączniki Core natychmiast wyczyściły tablice MAC.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie zaczynaj aktualizacji HA, gdy `diagnose sys ha checksum show` wykazuje `out-of-sync`, w FortiManager wiszą niezapisane blokady pakietów albo bez zaszyfrowanych kopii OBU węzłów ORAZ dopasowanych plików `.out` obecnej wersji na serwerze jump-host. Nigdy nie używaj `upgrade-mode simultaneous` w produkcji bez zgody na pełny przestój.',
        'Deterministyczna procedura wycofania: (1) Bramka przerwania po restarcie Secondary na Skoku 1: jeśli Secondary wykazuje błędy `config-error-log` lub nie przechodzi testów, NIE aktualizuj Primary — odłącz Secondary, uruchom go z zapasowej partycji flash (`execute set-next-reboot secondary`) albo przywróć konfigurację sprzed zmiany przez OOB `mgmt`; (2) jeśli Primary też został już zaktualizowany i ruch padł, wykonaj przełączenie partycji na obu jednostkach (`execute set-next-reboot`) i odtwórz kompatybilną kopię konfiguracji.'
      ],
      cliTitles: [
        'Utwardzony profil FGCP HA FortiOS 7.4/7.6 do aktualizacji bezprzerwowej',
        'Sprawdzenie spójności przed oknem, komendy aktualizacji etapowej i walidacja / abort'
      ],
      expected: 'Simulated evidence: `get system ha status` potwierdza `Configuration Status: synchronized`, `HA Health Status: OK`, oba heartbeaty `ha1`/`ha2` w stanie `alive`, a `diagnose sys flash list` wskazuje Boot Image `FGT-7.4.8` w primary oraz gotowy `FGT-7.6.4` w secondary. Po aktualizacji Secondary i przejęciu roli Primary liczniki TCP oraz UDP (`session-pickup-connectionless`) pozostają zsynchronizowane w 1–2 sekundy.',
      troubleshooting: [
        {
          symptom: 'Podczas aktualizacji `uninterruptible` Secondary uruchamia się na 7.6.4, przejmuje rolę Primary i 40% sesji QUIC/VoIP/UDP zrywa na 15 sekund, podczas gdy TCP działa dalej.',
          causes: [
            'Parametr `session-pickup-connectionless` pozostał wyłączony (domyślnie `disable`), więc przepływy UDP/ICMP nie były replikowane na Secondary przed przełączeniem.',
            'LACP na przełączniku nadrzędnym zbierał się kilka sekund z powodu wstrzymania LACP PDU na portach Secondary przed promocją.',
            'Simulated evidence: `show system ha | grep session-pickup` wyświetla tylko `set session-pickup enable` bez `connectionless`.'
          ],
          resolution: [
            'Włącz `set session-pickup-connectionless enable` przed kolejnymi oknami serwisowymi (sprawdzając najpierw zapas pasma łącza heartbeat).',
            'Zapewnij `lacp-ha-secondary enable` oraz szybkie rozgłaszanie GARP (`set arps 5`) na zagregowanych trankach.'
          ]
        },
        {
          symptom: 'Primary aktualizuje Secondary, Secondary wstaje na 7.6.4, ale Primary nie chce oddać roli i klaster zawisa w stanie mieszanych wersji.',
          causes: [
            'Secondary stracił monitorowany interfejs (`monitor "lag-core"`) albo nie przeszedł synchronizacji sum kontrolnych przez błąd konwersji konfiguracji (`config-error-log`) na nowym firmware.',
            'Simulated evidence: `diagnose sys ha dump-by vcluster` pokazuje niższą wagę zdrowia `vcluster 1` na Secondary z powodu niedziałającego monitorowanego portu.'
          ],
          resolution: [
            'Zaloguj się bezpośrednio na Secondary przez IP `ha-mgmt-interfaces` (`10.250.10.12`) i uruchom `diagnose debug config-error-log read` oraz `get system interface physical`.',
            'Napraw port/LACP lub wycofaj aktualizację, uruchamiając Secondary ze starszej partycji N-1 (`execute set-next-reboot ...` + `execute reboot`), przywracając jednolitą wersję w klastrze.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Fortinet zaleca `override disable` podczas bezprzerwowej aktualizacji FGCP i który węzeł kończy prace jako Primary?',
          a: 'Bezpośrednia odpowiedź: przy `override disable` parametr HA Uptime wygrywa z Priority, dzięki czemu aktualizacja przechodzi z zaledwie JEDNYM przełączeniem roli zamiast dwóch.\n\nMechanizm i przykład: najpierw aktualizuje i restartuje się Secondary (FW-B, uptime spada do 0). Gdy FW-B wraca zdrowy, FW-A oddaje mu rolę Primary (Przełączenie nr 1) i sam restartuje się w celu aktualizacji. Po powrocie FW-A jednostka FW-B ma przewagę >5 minut HA uptime, więc przy wyłączonym `override` FW-A pozostaje jako Secondary bez drugiego zakłócenia ruchu.\n\nTypowy błąd: stałe włączenie `override enable`, wywołujące drugie nieplanowane przełączenie chwilę po starcie FW-A — często przed pełną zbieżnością BGP/IPsec.\n\nKryteria oceny: dokładnie opisuje sekwencję 1 przełączenia, wyjaśnia 5-minutowe okno HA uptime i wymienia `diagnose sys ha reset-uptime` do kontrolowanego powrotu.',
          difficulty: 'Principal'
        },
        {
          q: 'Masz zaszyfrowaną kopię zapasową z FortiOS 7.4.8 oraz klaster HA na 7.6.4 dotknięty poważnym błędem. Czy można wgrać konfigurację 7.4.8 wprost na 7.6.4, i jak `ha-mgmt-interfaces` ratuje sytuację przy cofaniu partycji?',
          a: 'Bezpośrednia odpowiedź: nigdy nie wgrywaj kopii 7.4.8 bezpośrednio na obraz 7.6.4 — zmiany składni CLI zablokują parsowanie. Zawsze najpierw uruchom pasującą starszą partycję N-1 (`execute set-next-reboot`), a dopiero potem przywróć kompatybilny backup 7.4.8.\n\nMechanizm i przykład: ponieważ `ha-mgmt-status enable` daje każdemu węzłowi niezależny adres zarządzania (`10.250.10.11` / `.12`), możesz odizolować węzły, sprawdzić `diagnose sys flash list`, przełączyć partycje rozruchowe i odtworzyć kopie osobno po OOB nawet przy rozbitych heartbeatach HA.\n\nTypowy błąd: przywracanie starego pliku konfiguracji przed obniżeniem partycji firmware.\n\nKryteria oceny: egzekwuje kolejność «najpierw partycja firmware -> potem dopasowany backup» i wyjaśnia odzyskiwanie OOB per węzeł.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Próba gotowości bezprzerwowej aktualizacji FGCP oraz wycofania partycji',
        objectives: [
          'Skonfigurować `upgrade-mode uninterruptible`, `ha-mgmt-interfaces` i `session-pickup-connectionless`.',
          'Przeprowadzić audyt partycji flash, sum kontrolnych HA i `diagnose sys ha dump-by group` przed oknem.',
          'Zasymulować awarię portu na Secondary po restarcie i wykonać przywrócenie partycji przez OOB.'
        ],
        steps: [
          'Skonfiguruj `FW-DC-A` (Priority 200) i `FW-DC-B` (Priority 100) z heartbeatami `ha1`/`ha2` oraz OOB IP `10.250.10.11` / `.12`.',
          'Potwierdź `synchronized` w `get system ha status` i zapisz `diagnose sys flash list` na obu jednostkach przez `execute ha manage`.',
          'Włącz `session-pickup-connectionless` i wygeneruj stanowy ruch UDP przez klaster.',
          'Wstrzyknięcie usterki: wyłącz monitorowany link na `FW-DC-B` (`port2` down), aby zaobserwować blokadę oddania roli Primary, sprawdź `diagnose sys ha dump-by vcluster` i przećwicz wybór partycji przez `execute set-next-reboot`.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fgcp-splitbrain-debug',
    {
      title: 'Діагностика FGCP Split-Brain: втрата Heartbeat, флап Override, шторм Virtual-MAC і `dump-by` дебаг',
      designBrief: 'Діагностуйте й локалізуйте active-active split-brain у кластері FGCP, коли обидва вузли стають Primary і запускають дублювання Virtual MAC по вищестоячих комутаторах.',
      overview: 'FGCP split-brain виникає, коли канали heartbeat (`hbdev`) рвуться або падають нижче `hb-lost-threshold`, тоді як обидва FortiGate лишаються увімкненими та підключеними до бойової мережі. Обидва бокси незалежно обирають себе Primary (стан `work`) та шлють Gratuitous ARP з однаковим FGCP Virtual MAC (`00:09:0f:09:xx:yy`), спричиняючи масовий MAC flapping на комутаторах, асиметричні обриви TCP та скидання IPsec/BGP. Не менш підступним є «override flapping», коли `override enable` у парі з нестабільним монітореним портом викликає безперервний пінг-понг Primary.',
      keyConcepts: [
        {
          term: 'Колізія Virtual MAC у FGCP (`00:09:0f:09:<group>:<vcluster>`)',
          detail: 'У FGCP Virtual MAC кодує `group-id` кластера та індекс інтерфейсу. Два окремі кластери з однаковим `group-id` в одному L2-домені — або кластер у стані split-brain, де обидва вузли стали Primary — вкидають ідентичний source MAC із двох різних портів комутатора, забиваючи CAM-таблицю та логи MAC-move.'
        },
        {
          term: 'Чутливість Heartbeat (`hb-interval` і `hb-lost-threshold`)',
          detail: 'Типові значення: `hb-interval` = 2 (200ms) і `hb-lost-threshold` = 6 (~1.2s). Прокидання heartbeat через перевантажені бойові транки чи єдину патч-панель загрожує хибним split-brain під час мікросплесків. Завжди виділяйте >=2 фізично рознесені кабелі (або окремий резервний шлях `hbdev-second-fail` в ізольованому VLAN).'
        },
        {
          term: 'Осциляція Override + Link-Monitor ("Flapping Primary")',
          detail: 'Коли `override enable` поєднаний із `monitor` на нестабільній WAN-оптиці, кожен флап запускає миттєве перехоплення ролі; коли ж `pingserver-monitor-interface` або `ha-direct` періодично відвалюються, `set pingserver-flip-timeout` (типово 60s–1800s) стримує часте безперервне переобрання.'
        },
        {
          term: 'Форензіка `diagnose sys ha dump-by`',
          detail: '`diagnose sys ha dump-by group` розкриває серійний номер кожного члена, живий прапорець `override`, `priority`, `ha_uptime`, вагу `mondev` і лічильники `hb_packet_rx/tx`; `diagnose sys ha dump-by vcluster` точно показує, чому вузол програв вибори або перестав бачити heartbeat сусіда.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: два FortiGate 600F (`FW-A`, `FW-B`, `group-id 24`), підключені у вищестоячі резервні Core-комутатори (`SW-CORE-1`/`SW-CORE-2` MLAG/vPC). Внутрішній VLAN 100 (`10.100.0.1/24`), зовнішній VLAN 200 (`198.51.100.1/29`), OOB керування `10.250.10.11` / `.12`, канали heartbeat `ha1`/`ha2` (UDP/Ethernet `0x8890` / `0x8893` по окремому волокну/DAC).',
        'Поверхні інспекції GUI і CLI: на ОБОХ вузлах через незалежні `ha-mgmt-interfaces` запустіть `get system ha status`, `diagnose sys ha dump-by group`, `diagnose sys ha dump-by vcluster`, `diagnose sys ha history read` та `diagnose hardware nic ha1` (перевірка RX/TX і CRC-помилок SFP на лінках heartbeat).',
        'Пастка L2-комутатора та кількох кластерів: якщо два різні кластери FGCP (`PROD` і `DMZ`) увімкнені в один плоский VLAN комутатора зі стандартним `group-id 0`, обидва формують ідентичний Virtual MAC (`00:09:0f:09:00:xx`), створюючи фантомний split-brain навіть при цілих heartbeat! Обов’язково задавайте унікальний `group-id` кожному кластеру (`1–255` або різні `vcluster`).',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не висмикуйте кабелі наосліп з обох боксів і не перезавантажуйте вузол до перевірки через OOB `mgmt`, який саме вузол тримає живі аплінки BGP/IPsec/ARP та чисті лічильники `ha1`/`ha2`. Виклик `diagnose sys ha reset-uptime` під час активного split-brain лише прискорює MAC-шторм.',
        'Детермінована процедура локалізації та відкату: (1) підтвердьте подвійний Primary через OOB на обох вузлах (`get system ha status` показує `Primary` на обох) та `%MAC_MOVE` на комутаторах; (2) миттєво карантинізуйте деградований Secondary (`FW-B`), вимкнувши його робочі порти через OOB CLI (`config system interface -> set status down`) АБО коректно погасивши `FW-B`, залишивши `FW-A` єдиним Primary; (3) усуньте пошкодження `ha1`/`ha2` і підтвердьте приріст `hb_rx` перед поверненням портів `FW-B`; (4) переконайтеся у зникненні переміщень CAM на комутаторах.'
      ],
      cliTitles: [
        'Профілактика Split-Brain: подвійні рознесені Heartbeat, унікальний Group-ID та Flip-Timeout',
        'OOB-діагностика Split-Brain, `dump-by` форензіка та детермінований карантин вузла'
      ],
      expected: 'Simulated evidence: до локалізації `diagnose sys ha dump-by group` на FW-A показує лише `FW-A` (`seq=0, state=work`), а на FW-B — лише `FW-B` (`seq=0, state=work`) зі зростанням `hb1 rx_err`. Після ізоляції робочих портів FW-B і заміни несправного трансивера `ha1` обидва вузли в `dump-by group` показують `FW-A (work)` і `FW-B (standby)` зі стабільним Virtual MAC `00:09:0f:09:18:xx`.',
      troubleshooting: [
        {
          symptom: 'Core-комутатори пишуть безперервні логи `%MAC_MOVE` для `00:09:0f:09:00:01` кожні 500ms, але `get system ha status` у Кластері 1 показує ОБИДВА вузли здоровими та синхронізованими!',
          causes: [
            'Другий незалежний кластер FGCP (наприклад, DMZ-пара) увімкнули в той самий VLAN/L2-комутатор із тим самим стандартним `group-id 0`, що породило ідентичний Virtual MAC `00:09:0f:09:00:xx`.',
            'Simulated evidence: `diagnose hardware deviceinfo nic port1` на обох кластерах показує однаковий `Current_HWaddr 00:09:0f:09:00:01`.'
          ],
          resolution: [
            'Призначте унікальний `set group-id` (наприклад, `24` проти `25`) кожному кластеру у спільному L2-домені під час короткого вікна (увага: зміна `group-id` змінює Virtual MAC і викликає GARP).'
          ]
        },
        {
          symptom: 'BGP і HTTPS трафік рветься кожні 90 секунд, поки роль Primary нескінченно стрибає туди-сюди між FW-A і FW-B.',
          causes: [
            '`override enable` поєднаний із мерехтливим `monitor` портом або `pingserver-monitor-interface` із низьким `pingserver-flip-timeout`.',
            'Simulated evidence: `diagnose sys ha history read` фіксує почергові записи `HA state change: standby -> work` та `work -> standby` кожні 90 секунд.'
          ],
          resolution: [
            'Виставте `set override disable` у `config system ha` (або підніміть `pingserver-flip-timeout` до `600`+) і виправте проблемну оптику чи ціль link-monitor перед поверненням.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо обидва FortiGate у кластері FGCP одночасно показують `Primary (work)`, чому перевіряти SNMP/HTTPS на робочому VIP марно, і яка ваша точна 3-крокова процедура локалізації?',
          a: 'Пряма відповідь: коли обидва вузли оголошують Primary, Virtual MAC спільного VIP стрибає між портами комутатора, тому підключення через VIP випадково б’є у один із вузлів або падає; тріаж слід вести виключно через незалежні OOB IP `ha-mgmt-interfaces`.\n\nПослідовність локалізації: 1) зайдіть по SSH через OOB IP на обидва вузли та порівняйте `get system ha status`, `diagnose sys ha dump-by group` і `diagnose hardware deviceinfo nic ha1/ha2`; 2) визначте вузол із живими аплінками/BGP/сесіями й коректно вимкніть робочі інтерфейси (або вимкніть живлення) деградованого вузла через OOB, миттєво зупинивши MAC flapping; 3) відновіть `hbdev` (перевірте SFP і транк VLAN для EtherType `0x8890`/`0x8893`), поверніть ізольований вузол і переконайтеся в єдиному Primary.\n\nТипова помилка: перезавантажувати той вузол, на який випадково вдалося зайти по VIP — часто це вбиває здоровий вузол або запускає подвійну бурю перемикань.\n\nКритерії оцінювання: вимагає OOB-інспекції обох вузлів, пояснює CAM-колізію Virtual MAC і дає детерміновану безпечну локалізацію.',
          difficulty: 'Principal'
        },
        {
          q: 'Що розкриває `diagnose sys ha dump-by group`, чого не видно у `get system ha status`, і чому два абсолютно справні кластери можуть викликати флап Virtual MAC?',
          a: 'Пряма відповідь: `diagnose sys ha dump-by group` виводить точні ваги вирішальних критеріїв вибору по кожному члену (`mondev`, `ha_uptime`, `priority`, `serial`, прапорець `override`) і сирі стани послідовності heartbeat, тоді як `get system ha status` дає лише зведення. Два здорові кластери флапають Virtual MAC, якщо поділяють однаковий `group-id` в одному L2-сегменті.\n\nМеханіка і приклад: FGCP кодує `group-id` у Virtual MAC `00:09:0f:09:<group-hex>:<intf>`. Призначення `group-id 24` Кластеру A та `group-id 25` Кластеру B гарантує глобально різні L2 Virtual MAC навіть на спільних DMZ або провайдерських комутаторах.\n\nТипова помилка: залишати `group-id 0` кільком парам, підключеним у той самий DMZ/ISP комутатор.\n\nКритерії оцінювання: пояснює tie-breaker’и `dump-by group` і формування Virtual MAC `00:09:0f:09` із `group-id`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: відтворення Split-Brain через обрив Heartbeat, інспекція `dump-by` та безпечний карантин',
        objectives: [
          'Проінспектувати призначення Virtual MAC (`00:09:0f:09:<group-id>`) і вивід `diagnose sys ha dump-by`.',
          'Змоделювати ізоляцію heartbeat без втрати OOB-керування (`ha-mgmt-interfaces`).',
          'Виконати детермінований карантин вузла та підтвердити чисте переобрання при відновленні.'
        ],
        steps: [
          'Налаштуйте `FW-A` і `FW-B` з `group-id 24`, `hbdev "ha1" 50 "ha2" 50` та OOB-інтерфейсами `mgmt` `10.250.10.11` / `.12`.',
          'Зніміть базові `diagnose sys ha dump-by group` і `diagnose hardware deviceinfo nic port1` із Virtual MAC.',
          'Ін’єкція збою: роз’єднайте обидва `ha1` і `ha2` в ізольованій лабораторії при живому `mgmt`; зафіксуйте входження обох вузлів у стан `work` у `dump-by group` і тишу в `diagnose sniffer packet ha1`.',
          'Ізолюйте робочі порти `FW-B` через OOB CLI, відновіть `ha1`/`ha2`, перевірте RX/TX кадри на `0x8890`/`0x8893`, поверніть порти `FW-B` і переконайтеся, що `FW-B` перейшов у `standby`.'
        ]
      }
    },
    {
      title: 'Diagnostyka FGCP Split-Brain: utrata Heartbeat, flapping Override, burze Virtual-MAC i `dump-by` debug',
      designBrief: 'Diagnozuj i izoluj stan active-active split-brain w klastrze FGCP, gdy oba węzły przyjmują rolę Primary i wywołują duplikację Virtual MAC na przełącznikach nadrzędnych.',
      overview: 'Split-brain FGCP występuje, gdy łącza heartbeat (`hbdev`) zawiodą lub spadną poniżej `hb-lost-threshold`, podczas gdy oba urządzenia FortiGate pozostają zasilone i wpięte do sieci produkcyjnej. Obie jednostki wybierają się nawzajem na Primary (`work`) i rozgłaszają przez GARP identyczne Virtual MAC FGCP (`00:09:0f:09:xx:yy`), powodując ciężki MAC flapping na przełącznikach, asymetryczne zrywanie TCP i resety IPsec/BGP. Równie podstępny jest "override flapping", gdy `override enable` z niestabilnym portem monitorowanym wywołuje ciągłe przełączanie roli Primary.',
      keyConcepts: [
        {
          term: 'Kolizja Virtual MAC w FGCP (`00:09:0f:09:<group>:<vcluster>`)',
          detail: 'W FGCP adres Virtual MAC koduje `group-id` klastra oraz indeks interfejsu. Dwa niezależne klastry współdzielące ten sam `group-id` w jednej domenie L2 — albo klaster w split-brain, gdzie oba węzły ogłaszają Primary — zalewają przełącznik identycznymi źródłowymi MAC z dwóch różnych portów, wysycając CAM i logi MAC-move.'
        },
        {
          term: 'Czułość Heartbeat (`hb-interval` i `hb-lost-threshold`)',
          detail: 'Domyślnie `hb-interval` wynosi 2 (200ms), a `hb-lost-threshold` 6 (~1.2s). Puszczanie heartbeatów przez obciążone tranki produkcyjne lub wspólny panel krosowy grozi fałszywym split-brainem podczas mikrowybuchów. Stosuj zawsze >=2 fizycznie rozdzielone kable (lub oddzielną ścieżkę zapasową `hbdev-second-fail` w wydzielonym VLAN).'
        },
        {
          term: 'Oscylacja Override + Link-Monitor ("Flapping Primary")',
          detail: 'Gdy `override enable` działa razem z `monitor` na niestabilnej wkładce WAN, każde mignięcie linku wywołuje natychmiastowe przejęcie roli; przy niestabilnym `pingserver-monitor-interface` parametr `set pingserver-flip-timeout` (domyślnie 60s–1800s) zapobiega ciągłym reelekcjom.'
        },
        {
          term: 'Analiza powłamaniowa/diagnostyczna `diagnose sys ha dump-by`',
          detail: '`diagnose sys ha dump-by group` ujawnia numery seryjne, bieżące `override`, `priority`, `ha_uptime`, wagę `mondev` i liczniki `hb_packet_rx/tx`; `diagnose sys ha dump-by vcluster` wskazuje dokładnie, dlaczego jednostka przegrała elekcję lub przestała odbierać heartbeaty partnera.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: para FortiGate 600F (`FW-A`, `FW-B`, `group-id 24`) spięta z redundantnymi przełącznikami Core (`SW-CORE-1`/`SW-CORE-2` MLAG/vPC). Wewnątrz VLAN 100 (`10.100.0.1/24`), zewnątrz VLAN 200 (`198.51.100.1/29`), OOB `10.250.10.11` / `.12`, heartbeaty `ha1`/`ha2` (UDP/Ethernet `0x8890` / `0x8893` po dedykowanym światłowodzie/DAC).',
        'Powierzchnie inspekcji GUI i CLI: na OBU węzłach przez niezależne `ha-mgmt-interfaces` uruchom `get system ha status`, `diagnose sys ha dump-by group`, `diagnose sys ha dump-by vcluster`, `diagnose sys ha history read` oraz `diagnose hardware nic ha1` (sprawdza błędy RX/TX i CRC na interfejsach heartbeat).',
        'Pułapka przełącznika L2 i wielu klastrów: jeśli dwa niezależne klastry FGCP (`PROD` i `DMZ`) zostaną podłączone do tego samego płaskiego VLAN-u L2 z domyślnym `group-id 0`, oba wygenerują identyczny Virtual MAC (`00:09:0f:09:00:xx`), tworząc pozorny split-brain mimo zdrowych heartbeatów! Zawsze przypisuj unikalne `group-id` każdemu klastrowi (`1–255` lub różne ID `vcluster`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie odłączaj kabli na ślepo z obu urządzeń ani nie restartuj aktywnej jednostki przed weryfikacją przez OOB `mgmt`, która jednostka faktycznie posiada stabilne łącza BGP/IPsec/ARP i czyste liczniki `ha1`/`ha2`. Wywołanie `diagnose sys ha reset-uptime` w trakcie czynnego split-brainu tylko nasila burzę MAC.',
        'Deterministyczna procedura opanowania i wycofania: (1) potwierdź dual-Primary przez OOB na obu węzłach (`get system ha status` pokazuje `Primary` na obu) oraz `%MAC_MOVE` na przełącznikach; (2) natychmiast odizoluj zdegradowany Secondary (`FW-B`) zamykając jego porty danych przez OOB CLI (`config system interface -> set status down`) ALBO wyłączając zasilanie `FW-B`, zostawiając `FW-A` jako jedyny Primary; (3) napraw uszkodzony link `ha1`/`ha2` i potwierdź przyrost `hb_rx` przed podniesieniem portów `FW-B`; (4) sprawdź brak ruchów CAM na Core.'
      ],
      cliTitles: [
        'Zapobieganie Split-Brain: podwójne rozdzielone Heartbeaty, unikalny Group-ID i Flip-Timeout',
        'Diagnostyka Split-Brain przez OOB, `dump-by` oraz deterministyczna kwarantanna węzła'
      ],
      expected: 'Simulated evidence: przed izolacją `diagnose sys ha dump-by group` na FW-A wyświetla tylko `FW-A` (`seq=0, state=work`), a na FW-B tylko `FW-B` (`seq=0, state=work`) z rosnącym `hb1 rx_err`. Po wyłączeniu portów danych FW-B i wymianie wadliwego modułu `ha1` oba węzły pokazują `FW-A (work)` i `FW-B (standby)` w `dump-by group` przy stabilnym Virtual MAC `00:09:0f:09:18:xx`.',
      troubleshooting: [
        {
          symptom: 'Przełączniki Core rejestrują ciągłe flapy `%MAC_MOVE` dla `00:09:0f:09:00:01` co 500ms, mimo że `get system ha status` w Klastrze 1 raportuje OBA węzły zdrowe i zsynchronizowane!',
          causes: [
            'Drugi niezależny klaster FGCP (np. zapory DMZ) został wpięty w ten sam VLAN/przełącznik L2 z domyślnym `group-id 0`, generując identyczny Virtual MAC `00:09:0f:09:00:xx`.',
            'Simulated evidence: `diagnose hardware deviceinfo nic port1` na obu klastrach pokazuje identyczny `Current_HWaddr 00:09:0f:09:00:01`.'
          ],
          resolution: [
            'Przypisz unikalne `set group-id` (np. `24` vs `25`) każdemu klastrowi we wspólnej domenie L2 w krótkim oknie serwisowym (uwaga: zmiana `group-id` zmienia Virtual MAC i wysyła GARP).'
          ]
        },
        {
          symptom: 'Ruch BGP i HTTPS zrywa co 90 sekund, gdy rola Primary nieustannie przeskakuje między FW-A i FW-B.',
          causes: [
            'Włączone `override enable` współpracuje z przerywającym portem `monitor` lub `pingserver-monitor-interface` z krótkim `pingserver-flip-timeout`.',
            'Simulated evidence: `diagnose sys ha history read` zapisuje naprzemienne komunikaty `HA state change: standby -> work` i `work -> standby` co 90 sekund.'
          ],
          resolution: [
            'Ustaw `set override disable` w `config system ha` (lub podnieś `pingserver-flip-timeout` do `600`+) i usuń usterkę fizycznej optyki lub celu link-monitor przed ponownym uzbrojeniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli oba FortiGate w klastrze FGCP raportują jednocześnie `Primary (work)`, dlaczego sprawdzanie SNMP/HTTPS na produkcyjnym VIP nie ma sensu, i jaka jest dokładna 3-etapowa sekwencja opanowania awarii?',
          a: 'Bezpośrednia odpowiedź: gdy obie jednostki pełnią rolę Primary, Virtual MAC wspólnego VIP skacze między portami przełącznika, więc zarządzanie po VIP losowo trafia w jeden z boksów lub ginie; diagnostykę musisz prowadzić przez niezależne adresy OOB `ha-mgmt-interfaces`.\n\nSekwencja opanowania: 1) zaloguj się po SSH przez OOB na oba urządzenia i porównaj `get system ha status`, `diagnose sys ha dump-by group` oraz `diagnose hardware deviceinfo nic ha1/ha2`; 2) ustal, który węzeł utrzymuje stabilne uplinki/BGP/sesje, i zamknij porty produkcyjne (lub wyłącz) zdegradowany węzeł po OOB, natychmiast zatrzymując flapping MAC; 3) napraw uszkodzony tor `hbdev` (wkładki/VLAN dla EtherType `0x8890`/`0x8893`), podłącz węzeł z powrotem i potwierdź stan pojedynczego Primary.\n\nTypowy błąd: restart jednostki osiągniętej przypadkiem przez VIP, co często zabija zdrowszy węzeł lub wywołuje burzę podwójnych przełączeń.\n\nKryteria oceny: wymaga inspekcji OOB per węzeł, wyjaśnia kolizję CAM Virtual MAC i podaje deterministyczną, bezpieczną izolację.',
          difficulty: 'Principal'
        },
        {
          q: 'Co ujawnia `diagnose sys ha dump-by group`, czego nie pokazuje `get system ha status`, i dlaczego dwa zdrowe klastry wciąż mogą wywołać flapping Virtual MAC?',
          a: 'Bezpośrednia odpowiedź: `diagnose sys ha dump-by group` pokazuje dokładne wagi kryteriów elekcji każdego członka (`mondev`, `ha_uptime`, `priority`, `serial`, flagę `override`) oraz surowe liczniki heartbeatów, podczas gdy `get system ha status` podaje jedynie ogólne podsumowanie. Dwa zdrowe klastry powodują flapping Virtual MAC, gdy dzielą to samo `group-id` w jednej domenie rozgłoszeniowej L2.\n\nMechanizm i przykład: FGCP koduje `group-id` w Virtual MAC `00:09:0f:09:<group-hex>:<intf>`. Nadanie `group-id 24` Klastrowi A i `group-id 25` Klastrowi B zapewnia globalnie unikalne adresy L2 Virtual MAC nawet na wspólnym przełączniku DMZ lub operatorskim.\n\nTypowy błąd: zostawienie `group-id 0` w wielu parach wpiętych do tego samego przełącznika DMZ/ISP.\n\nKryteria oceny: wyjaśnia rozstrzyganie elekcji w `dump-by group` i wyliczanie Virtual MAC `00:09:0f:09` z `group-id`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Odtworzenie Split-Brain przez przerwanie Heartbeat, analiza `dump-by` i bezpieczna kwarantanna',
        objectives: [
          'Sprawdzić przypisanie Virtual MAC (`00:09:0f:09:<group-id>`) i wyniki `diagnose sys ha dump-by`.',
          'Zasymulować izolację heartbeat bez zakłócania zarządzania OOB (`ha-mgmt-interfaces`).',
          'Przeprowadzić deterministyczną kwarantannę węzła i zweryfikować czystą ponowną elekcję.'
        ],
        steps: [
          'Skonfiguruj `FW-A` i `FW-B` z `group-id 24`, `hbdev "ha1" 50 "ha2" 50` oraz interfejsami OOB `mgmt` `10.250.10.11` / `.12`.',
          'Zbierz bazowe `diagnose sys ha dump-by group` i `diagnose hardware deviceinfo nic port1` pokazujące Virtual MAC.',
          'Wstrzyknięcie awarii: rozłącz oba `ha1` i `ha2` w odizolowanym labie zachowując `mgmt`; zaobserwuj przejście obu jednostek w stan `work` w `dump-by group` i ciszę w `diagnose sniffer packet ha1`.',
          'Odizoluj porty danych `FW-B` z CLI OOB, przywróć `ha1`/`ha2`, zweryfikuj ramki RX/TX na `0x8890`/`0x8893`, przywróć porty `FW-B` i potwierdź przejście `FW-B` w `standby`.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fgsp-vs-virtual-clustering',
    {
      title: 'Синхронізація сесій FGSP між маршрутизованими ЦОД проти Multi-VDOM розподілу в Virtual Clustering',
      designBrief: 'Обирайте між L3-синхронізацією сесій FGSP на незалежних фаєрволах/ЦОД і розподілом VDOM у FGCP Virtual Clustering, уникаючи асиметричних пасток L7-проксі та перетину NAT.',
      overview: 'Організації, що переростають один Active-Passive кластер, нерідко плутають Active-Active FGCP, Virtual Clustering (`vcluster`) і FortiGate Session Life Support Protocol (FGSP). Virtual Clustering ділить навантаження між кількома VDOM на парі кластера FGCP (`vcluster 1` Primary на FW-A, `vcluster 2` Primary на FW-B) у межах одного L2/стійки. Натомість FGSP синхронізує таблиці сесій поверх IP/UDP (`UDP/708`) між до 16 повністю автономних FortiGate (або FGCP-кластерів), рознесених по L3-мережі чи різних ЦОД за ECMP/BGP балансувальниками — вимагаючи суворого контролю пулів NAT, інспекції `wad` та асиметричного повернення.',
      keyConcepts: [
        {
          term: 'FGCP Virtual Clustering (`config vcluster`)',
          detail: 'Вимагає режиму Multi-VDOM (`set vdom-mode multi-vdom`). Задає два віртуальні кластери (`vcluster 1` і `vcluster 2`) з протилежними пріоритетами, щоб FW-A тримав Primary для виробничих VDOM, а FW-B — Primary для DMZ/партнерських VDOM. Примітка: `vcluster-id 1` завжди обслуговує `root` і керування кластером.'
        },
        {
          term: 'Архітектура FGSP (`config system cluster-sync`)',
          detail: 'У FGSP НЕМАЄ виборів Primary, НЕМАЄ обов’язкової синхронізації конфігу (керуйте через FortiManager/Ansible!) і НЕМАЄ Virtual MAC. Автономні вузли (або два кластери FGCP у DC1 і DC2) синхронізують TCP/UDP/NAT/expectation сесії через `peerip` (`UDP/708`), щоб при зміщенні зворотного потоку через ECMP/BGP на Peer B той міг пропустити вже відкритий потік без дропу.'
        },
        {
          term: 'Пастки асиметричної L7-інспекції та проксі в FGSP',
          detail: 'Синхронізовані сесії FGSP чудово працюють для stateful L4 форвардингу і NPU fastpath, але **Proxy-інспекція (`wad`)**, **Deep SSL Inspection** і **перетин портів NAT** ламаються на асиметричних шляхах, бо стан TLS-сесії та TCP-буфери `wad` лишаються на Peer A. Налаштовуйте `session-sync-filter` обережно й не допускайте `wad` чи спільних пулів SNAT на асиметричних лінках FGSP.'
        },
        {
          term: 'Пастка Inter-VDOM Link у Virtual Clustering',
          detail: 'Якщо `VDOM-PROD` (`vcluster 1` на FW-A) передає трафік через `vdom-link` у `VDOM-DMZ` (`vcluster 2` на FW-B), кожен пакет перетинає backplane/лінк HA між FW-A і FW-B, додаючи затримку й з’їдаючи смугу heartbeat — тримайте тісно пов’язані VDOM в одному `vcluster`!'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: Варіант A (один ЦОД Multi-VDOM Virtual Cluster): FW-A (`priority 200` у `vcluster 1` для `root`/`PROD-VDOM`, `priority 100` у `vcluster 2`) та FW-B (`priority 100` у `vcluster 1`, `priority 200` у `vcluster 2` для `PARTNER-VDOM`). Варіант B (двоцентровий маршрутизований ECMP FGSP): `FW-DC1` (`10.254.1.1/30`) і `FW-DC2` (`10.254.1.2/30`) обмінюються префіксами BGP ECMP (`10.40.0.0/16`) та синхронізують сесії через виділений `sync-l3` (`UDP/708`, RTT <10 ms) із різними пулами SNAT (`198.51.100.64/27` на DC1 проти `.96/27` на DC2).',
        'Поверхні інспекції GUI і CLI: для Virtual Clustering перевіряйте `get system ha status`, `diagnose sys ha dump-by vcluster` та `config global -> config system ha -> config vcluster`. Для FGSP перевіряйте `show system cluster-sync`, `diagnose sys cluster-sync list` та `diagnose sys session list` (шукайте прапорець `synced`).',
        'Виділений лінк синхронізації FGSP і `standalone-config-sync`: хоча FGSP не нав’язує синхронізацію конфіга FGCP, FortiOS підтримує опційний `set standalone-config-sync enable` (через `group-id` + `hbdev` або L3 `cluster-sync`) — однак у багатоцентровому FGSP чистіше керувати спільними пакетами через FortiManager, бо `standalone-config-sync` вимагає абсолютно однакових імен портів на обох сайтах.',
        'Передумови та застереження щодо операційних ризиків: ніколи не розраховуйте потужність учасників FGSP чи Virtual Clustering лише на 50% навантаження — відмова одного вузла миттєво переносить 100% усіх VDOM чи ECMP-потоків на вцілілий вузол. Ніколи не призначайте перетинні пули SNAT вузлам FGSP, якщо детерміноване розбиття портів не захищає зворотні пакети.',
        'Детермінована процедура відкату: (1) у Virtual Clustering, якщо `vcluster 2` на FW-B перевантажує CPU чи vdom-link, підніміть пріоритет `FW-A` у `vcluster 2` (`set priority 250`) або зберіть обидва VDOM у `vcluster 1`; (2) в FGSP за асиметричних дропів L7-інспекції між DC1/DC2 приберіть ECMP або додайте BGP `AS-PATH` prepend / `MED` на DC2 для симетрії через DC1, вимикаючи `sync-l3` лише після стабілізації.'
      ],
      cliTitles: [
        'FGCP Virtual Clustering (`vcluster 1` + `vcluster 2`) проти FGSP L3 Session Sync (`cluster-sync`)',
        'Перевірка володіння Virtual Cluster, синхронізованих сесій FGSP і контроль відкату'
      ],
      expected: 'Simulated evidence: `diagnose sys ha dump-by vcluster` підтверджує `vcluster 1` (`PROD-VDOM`) активним на FW-A та `vcluster 2` (`PARTNER-VDOM`) активним на FW-B. У стенді FGSP `diagnose sys cluster-sync list` показує `peer 10.254.1.2 UP` зі зростанням `sync_tx`/`sync_rx`, а `diagnose sys session list` на `FW-DC2` містить TCP-потік із прапорцем `synced` від `FW-DC1`, готовий до асиметричного звороту.',
      troubleshooting: [
        {
          symptom: 'Два фаєрволи в різних ЦОД із синхронізацією сесій FGSP (`UDP/708`) скидають асиметричні HTTPS-потоки щоразу, коли вмикається Deep SSL Inspection або Proxy Web Filter.',
          causes: [
            'FGSP синхронізує L4-кортежі сесій, прив’язки NAT та IPsec SA — він НЕ може реплікувати живі user-space TCP-буфери проксі `wad` чи динамічні ключі стану TLS MitM між DC1 і DC2.',
            'Simulated evidence: `diagnose debug flow` на DC2 виводить `reverse path / proxy state missing, drop`, коли серверний SYN-ACK або HTTP-пакет асиметрично заходить на DC2.'
          ],
          resolution: [
            'Приберіть асиметрію для L7-шляхів: забезпечте симетричну BGP-маршрутизацію (`AS-path`/community affinity per flow) або обмежуйте асиметричні сегменти FGSP виключно до Flow/L4-правил без `wad` і без Deep SSL inspection.'
          ]
        },
        {
          symptom: 'Після увімкнення Virtual Clustering для `PROD-VDOM` (vcluster 1) і `DMZ-VDOM` (vcluster 2) швидкість через `vdom-link` падає вдвічі, а лінк heartbeat завантажений на 80%.',
          causes: [
            'Трафік, що заходить у `DMZ-VDOM` на FW-B, перетинає `vdom-link` у `PROD-VDOM` на FW-A крізь внутрішній міжшасійний канал/heartbeat HA на кожному пакеті.',
            'Simulated evidence: `diagnose hardware deviceinfo nic ha1` показує високу утилізацію TX/RX, що збігається з трафіком `vdom-link`.'
          ],
          resolution: [
            'Розміщуйте тісно взаємодіючі через `vdom-link` VDOM в межах ОДНОГО `vcluster`, залишаючи `vcluster 2` суто для ізольованих тенантів із власними виходами.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому FGSP ламається при використанні Proxy-UTM або Deep SSL Inspection на асиметричних маршрутах, і як безпечно збудувати пару active-active FortiGate між двома ЦОД?',
          a: 'Пряма відповідь: FGSP синхронізує поверх UDP/708 стан сесій Layer 4 і таблиці NAT, а не TCP-буфери user-space проксі `wad` чи ключі живого TLS MitM — тож якщо потік із Deep Inspection виходить через DC1 і повертається через DC2, DC2 не може його розшифрувати чи зібрати.\n\nАрхітектурне рішення: використовуйте BGP `local-preference` / `MED` + окремі пули SNAT (`198.51.100.64/27` в DC1, `.96/27` в DC2) для виходу в інтернет, щоб відповіді завжди верталися до вихідного ЦОД, а асиметричний FGSP залишайте для внутрішнього L4 East-West транзиту (або ставте в кожному ЦОД локальний FGCP HA під спільним керуванням FortiManager).\n\nТипова помилка: ділити один пул SNAT між двома ЦОД в FGSP за ECMP із увімкненим Deep SSL.\n\nКритерії оцінювання: пояснює межу між L4-синхронізацією та L7 TLS/WAD-станом, наводить роздільні пули SNAT для інтернет-симетрії й поєднує FGSP із FortiManager.',
          difficulty: 'Architect'
        },
        {
          q: 'Коли варто обрати FGCP Virtual Clustering замість режиму Active-Active FGCP?',
          a: 'Пряма відповідь: обирайте Virtual Clustering, коли ви оперуєте кількома незалежними VDOM і хочете детерміновано керувати тим, який фізичний бокс форвардить кожен VDOM, тоді як Active-Active FGCP тримає всю маршрутизацію на одному Primary і віддає Secondary лише CPU-завдання L7 UTM.\n\nМеханіка і приклад: у Virtual Clustering (`vcluster 1` для `root` + `PROD`, `vcluster 2` для `PARTNER`) обидва пристрої активно маршрутизують та апаратно розвантажують через NP7 свої VDOM на лінійній швидкості. Однак уникайте рознесення двох VDOM, зв’язаних високошвидкісним `vdom-link`, у різні vcluster і закладайте запас потужності 100% на один вузол.\n\nТипова помилка: розраховувати, що Virtual Clustering подвоює допустиму пікову ємність вище ліміту одного шасі при відмові.\n\nКритерії оцінювання: протиставляє A/A UTM CPU offload та per-VDOM NPU маршрутизацію Virtual Clustering, вказує проблему `vdom-link` hairpin і вимагає N+1 резерву потужності.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: порівняння володіння VDOM у Virtual Clustering та L3-синхронізації сесій FGSP',
        objectives: [
          'Налаштувати пріоритети `vcluster 1` і `vcluster 2` для двох VDOM та дослідити `diagnose sys ha dump-by vcluster`.',
          'Налаштувати FGSP `cluster-peer` поверх L3 `/30` інтерконекту та перевірити прапорець `synced` у `diagnose sys session list`.',
          'Продемонструвати симетрію роздільних пулів SNAT проти збою перетинних SNAT.'
        ],
        steps: [
          'У парі Multi-VDOM призначте `root` + `PROD-VDOM` у `vcluster 1` (пріоритет FW-A 200), а `PARTNER-VDOM` у `vcluster 2` (пріоритет FW-B 200).',
          'Перевірте через `diagnose sys ha dump-by vcluster` розділене активне володіння VDOM.',
          'На автономній парі FGSP (`10.254.1.1` / `.2`) налаштуйте `cluster-peer` та підтвердьте UDP/708 синхронізацію (`diagnose sys cluster-sync list`).',
          'Ін’єкція збою: увімкніть Deep SSL Inspection на асиметричному тестовому потоці FGSP, щоб спостерігати дроп, потім виконайте відкат через закріплення симетрії окремими пулами SNAT.'
        ]
      }
    },
    {
      title: 'Synchronizacja sesji FGSP między trasowanymi DC vs podział obciążenia Multi-VDOM w Virtual Clustering',
      designBrief: 'Wybieraj świadomie między synchronizacją sesji L3 FGSP w niezależnych zaporach/DC a podziałem obciążeń per VDOM w FGCP Virtual Clustering, unikając asymetrycznych pułapek proxy L7 oraz kolizji NAT.',
      overview: 'Zespoły wyrastające ponad pojedynczą parę Active-Passive często mylą Active-Active FGCP, Virtual Clustering (`vcluster`) oraz FortiGate Session Life Support Protocol (FGSP). Virtual Clustering dzieli ruch wielu VDOM między dwóch członków klastra FGCP (`vcluster 1` Primary na FW-A, `vcluster 2` Primary na FW-B) w jednej szafie/domenie L2. Z kolei FGSP synchronizuje tablice sesji po IP/UDP (`UDP/708`) między maksymalnie 16 autonomicznymi FortiGate (lub klastrami FGCP) w sieciach trasowanych L3 lub dwóch Data Center za ECMP/BGP — wymagając ścisłej kontroli pul NAT, inspekcji `wad` i ruchu powrotnego.',
      keyConcepts: [
        {
          term: 'FGCP Virtual Clustering (`config vcluster`)',
          detail: 'Wymaga trybu Multi-VDOM (`set vdom-mode multi-vdom`). Tworzy dwa wirtualne klastry (`vcluster 1` i `vcluster 2`) z odwrotnymi priorytetami, aby FW-A był Primary dla VDOM-ów produkcyjnych, a FW-B dla VDOM-ów DMZ/partnerskich. Uwaga: `vcluster-id 1` zawsze obsługuje `root` oraz zarządzanie klastrem.'
        },
        {
          term: 'Architektura FGSP (`config system cluster-sync`)',
          detail: 'FGSP NIE ma elekcji Primary, NIE synchronizuje automatycznie konfiguracji (zarządzaj przez FortiManager/Ansible!) i NIE używa Virtual MAC. Samodzielne węzły (lub pary FGCP w DC1 i DC2) synchronizują sesje TCP/UDP/NAT/expectation po `peerip` (`UDP/708`), dzięki czemu przy asymetrycznym powrocie pakietów przez ECMP/BGP na Peer B ten przekazuje zestawiony przepływ bez odrzucenia.'
        },
        {
          term: 'Pułapki asymetrycznej inspekcji L7 i proxy w FGSP',
          detail: 'Zsynchronizowane sesje FGSP działają świetnie dla przekazywania L4 i NPU fastpath, lecz **inspekcja oparta na proxy (`wad`)**, **Deep SSL Inspection** oraz **nakładające się porty NAT** zawodzą na ścieżkach asymetrycznych, bo stan sesji TLS i bufory TCP w `wad` żyją w RAM-ie Peer A. Ostrożnie stosuj `session-sync-filter` i unikaj `wad` czy wspólnych pul SNAT przy asymetrii FGSP.'
        },
        {
          term: 'Pułapka łączy Inter-VDOM Link w Virtual Clustering',
          detail: 'Jeśli `VDOM-PROD` (`vcluster 1` na FW-A) wysyła ruch przez `vdom-link` do `VDOM-DMZ` (`vcluster 2` na FW-B), każdy pakiet musi pokonać łącze HA backplane między FW-A i FW-B, dokładając opóźnień i zjadając pasmo heartbeat — trzymaj ściśle komunikujące się VDOM-y w tym samym `vcluster`!'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: Opcja A (jeden DC Multi-VDOM Virtual Cluster): FW-A (`priority 200` w `vcluster 1` z `root`/`PROD-VDOM`, `priority 100` w `vcluster 2`) i FW-B (`priority 100` w `vcluster 1`, `priority 200` w `vcluster 2` z `PARTNER-VDOM`). Opcja B (trasowane dwa DC ECMP FGSP): `FW-DC1` (`10.254.1.1/30`) i `FW-DC2` (`10.254.1.2/30`) wymieniają prefiksy BGP ECMP (`10.40.0.0/16`) i synchronizują sesje po wydzielonym `sync-l3` (`UDP/708`, RTT <10 ms) przy odrębnych pulach SNAT (`198.51.100.64/27` w DC1 vs `.96/27` w DC2).',
        'Powierzchnie inspekcji GUI i CLI: dla Virtual Clustering sprawdzaj `get system ha status`, `diagnose sys ha dump-by vcluster` oraz `config global -> config system ha -> config vcluster`. Dla FGSP używaj `show system cluster-sync`, `diagnose sys cluster-sync list` i `diagnose sys session list` (szukaj flagi `synced`).',
        'Dedykowany link synchronizacji FGSP i `standalone-config-sync`: mimo że FGSP nie narzuca synchronizacji konfiguracji FGCP, FortiOS oferuje opcjonalny `set standalone-config-sync enable` (z `group-id` + `hbdev` lub L3 `cluster-sync`) — jednak w wieloośrodkowym FGSP czystsze jest zarządzanie wspólnymi pakietami przez FortiManager, gdyż `standalone-config-sync` wymaga identycznego nazewnictwa interfejsów w obu ośrodkach.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wymiaruj ani par FGSP, ani Virtual Clustering na zaledwie 50% wydajności — awaria jednej jednostki przenosi natychmiast 100% wszystkich VDOM-ów lub przepływów ECMP na ocalały węzeł. Nigdy nie przydzielaj nakładających się pul SNAT węzłom FGSP bez deterministycznego podziału portów.',
        'Deterministyczna procedura wycofania: (1) w Virtual Clustering, jeśli `vcluster 2` na FW-B przeciąża CPU lub `vdom-link`, podnieś priorytet `FW-A` w `vcluster 2` (`set priority 250`) albo przenieś oba VDOM-y do `vcluster 1`; (2) w FGSP przy asymetrycznych odrzuceniach inspekcji L7 między DC1/DC2 wycofaj ECMP lub dodaj BGP `AS-PATH` prepend / `MED` na DC2 wymuszając symetrię przez DC1, a `sync-l3` wyłącz dopiero po ustabilizowaniu ruchu.'
      ],
      cliTitles: [
        'FGCP Virtual Clustering (`vcluster 1` + `vcluster 2`) vs FGSP L3 Session Sync (`cluster-sync`)',
        'Weryfikacja właściciela Virtual Cluster, zsynchronizowanych sesji FGSP i kontrola rollbacku'
      ],
      expected: 'Simulated evidence: `diagnose sys ha dump-by vcluster` potwierdza `vcluster 1` (`PROD-VDOM`) aktywny na FW-A oraz `vcluster 2` (`PARTNER-VDOM`) aktywny na FW-B. W labie FGSP `diagnose sys cluster-sync list` pokazuje `peer 10.254.1.2 UP` z rosnącym `sync_tx`/`sync_rx`, a `diagnose sys session list` na `FW-DC2` zawiera przepływ TCP z flagą `synced` z `FW-DC1`, gotowy na asymetryczny powrót.',
      troubleshooting: [
        {
          symptom: 'Dwie zapory Data Center z włączoną synchronizacją sesji FGSP (`UDP/708`) zrywają asymetryczne przepływy HTTPS przy każdym włączeniu Deep SSL Inspection lub Proxy Web Filter.',
          causes: [
            'FGSP synchronizuje krotki sesji L4, wiązania NAT i IPsec SA — nie potrafi replikować działających buforów proxy TCP w przestrzeni użytkownika (`wad`) ani dynamicznych kluczy sesji TLS MitM między DC1 i DC2.',
            'Simulated evidence: `diagnose debug flow` na DC2 drukuje `reverse path / proxy state missing, drop`, gdy serwerowe SYN-ACK lub ładunek HTTP docierają asymetrycznie do DC2.'
          ],
          resolution: [
            'Wyeliminuj asymetrię dla ścieżek L7: wymuś symetryczny routing BGP (powinowactwo `AS-path`/community per przepływ) albo ogranicz segmenty asymetryczne FGSP do reguł bezstanowych/Flow L4 bez proxy `wad` i bez Deep SSL.'
          ]
        },
        {
          symptom: 'Po włączeniu Virtual Clustering na `PROD-VDOM` (vcluster 1) i `DMZ-VDOM` (vcluster 2) przepustowość przez `vdom-link` spada o połowę, a obciążenie łącza heartbeat rośnie do 80%.',
          causes: [
            'Ruch wchodzący do `DMZ-VDOM` na FW-B przechodzi przez `vdom-link` do `PROD-VDOM` na FW-A przez magistralę HA / łącze heartbeat na każdym pakiecie.',
            'Simulated evidence: `diagnose hardware deviceinfo nic ha1` wykazuje wysokie wysycenie TX/RX zbieżne z wolumenem ruchu `vdom-link`.'
          ],
          resolution: [
            'Umieszczaj blisko sprzężone przez `vdom-link` VDOM-y w tym samym `vcluster`, rezerwując `vcluster 2` wyłącznie dla odizolowanych dzierżawców wychodzących niezależnie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego FGSP zawodzi w połączeniu z Proxy-UTM lub Deep SSL Inspection przy asymetrycznym routingu, i jak bezpiecznie zaprojektować dual-DC active-active FortiGate?',
          a: 'Bezpośrednia odpowiedź: FGSP synchronizuje po UDP/708 stan sesji warstwy 4 i krotki NAT, a nie bufory TCP proxy `wad` w przestrzeni użytkownika ani klucze dynamicznego TLS MitM — więc jeśli przepływ z Deep Inspection wyjdzie przez DC1 i wróci przez DC2, DC2 nie może go odszyfrować ani złożyć.\n\nRozwiązanie architektoniczne: zastosuj BGP `local-preference` / `MED` + rozłączne pule SNAT (`198.51.100.64/27` w DC1, `.96/27` w DC2) dla wyjścia do Internetu, aby odpowiedzi wracały do źródłowego DC, natomiast asymetryczną synchronizację FGSP ogranicz do wewnętrznego tranzytu L4 East-West (lub zastosuj lokalne klastry FGCP HA w każdym DC spięte FortiManagerem).\n\nTypowy błąd: współdzielenie jednej puli SNAT między dwoma DC w FGSP za ECMP z włączonym Deep SSL.\n\nKryteria oceny: wyjaśnia ograniczenie synchronizacji L4 wobec stanu L7 TLS/WAD, wskazuje oddzielne pule SNAT dla symetrii internetowej i łączy FGSP z FortiManagerem.',
          difficulty: 'Architect'
        },
        {
          q: 'Kiedy wybrać FGCP Virtual Clustering zamiast trybu Active-Active FGCP?',
          a: 'Bezpośrednia odpowiedź: wybierz Virtual Clustering, gdy prowadzisz wiele niezależnych VDOM-ów i chcesz deterministycznie sterować tym, które fizyczne urządzenie obsługuje każdy VDOM, podczas gdy Active-Active FGCP utrzymuje cały routing na jednym Primary i odciąża na Secondary jedynie pracę CPU dla L7 UTM.\n\nMechanizm i przykład: w Virtual Clustering (`vcluster 1` dla `root` + `PROD`, `vcluster 2` dla `PARTNER`) obie jednostki aktywnie trasują i odciążają sprzętowo przez NP7 swoje VDOM-y z pełną prędkością liniową. Unikaj jednak rozdzielania VDOM-ów połączonych intensywnym `vdom-link` do różnych vclusterów i wymiaruj oba urządzenia na 100% przeżycia awarii.\n\nTypowy błąd: zakładanie, że Virtual Clustering podwaja gwarantowaną pojemność awaryjną ponad jedno urządzenie.\n\nKryteria oceny: odróżnia A/A UTM CPU offload od per-VDOM NPU routingu w Virtual Clustering, przytacza problem hairpin `vdom-link` i narzuca wymiarowanie N+1.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Porównanie właściciela VDOM w Virtual Clustering i synchronizacji sesji L3 FGSP',
        objectives: [
          'Skonfigurować priorytety `vcluster 1` i `vcluster 2` dla dwóch VDOM-ów oraz zinterpretować `diagnose sys ha dump-by vcluster`.',
          'Skonfigurować `cluster-peer` FGSP przez połączenie L3 `/30` i zweryfikować flagę `synced` w `diagnose sys session list`.',
          'Wykazać symetrię odrębnych pul SNAT względem błędu nakładających się pul SNAT.'
        ],
        steps: [
          'W parze Multi-VDOM przypisz `root` + `PROD-VDOM` do `vcluster 1` (FW-A priorytet 200) oraz `PARTNER-VDOM` do `vcluster 2` (FW-B priorytet 200).',
          'Zweryfikuj przez `diagnose sys ha dump-by vcluster` rozdzielenie aktywnej własności VDOM.',
          'Na samodzielnej parze FGSP (`10.254.1.1` / `.2`) skonfiguruj `cluster-peer` i potwierdź synchronizację UDP/708 (`diagnose sys cluster-sync list`).',
          'Wstrzyknięcie błędu: włącz Deep SSL Inspection dla asymetrycznego testu FGSP w celu obserwacji zrzucenia ruchu, po czym wycofaj zmianę przypisując symetryczną preferencję DC odrębnymi pulami SNAT.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fmg-adom-upgrade-matrix',
    {
      title: 'Матриця оновлення ADOM у FortiManager 7.6: змішані версії 7.0–7.6, порядок оновлення та готовність парсингу',
      designBrief: 'Керуйте різнорідними парками FortiOS 7.0/7.2/7.4/7.6 під керуванням FortiManager 7.6 із суворою послідовністю спершу FMG, перевірками ADOM Upgrade Readiness і контролем цілісності бази даних.',
      overview: 'Оновлення фаєрволів FortiGate попереду FortiManager — або спроба встановити пакет політик ADOM 7.4 на щойно оновлений FortiGate 7.6 — ламає синхронізацію FGFM і пошкоджує інсталяцію політик через застарілий CLI-синтаксис (зокрема видалення тунельного SSL VPN у 7.6.3 або зміну синтаксису `uninterruptible-upgrade`). FortiManager 7.6 підтримує одночасне керування кількома попередніми версіями ADOM (типово 7.0, 7.2, 7.4 і 7.6 згідно з точною матрицею мінорних версій), дозволяючи оновити FortiManager ПЕРШИМ, утримувати філіальні ADOM на 7.4 під час пілотів у 7.6 ADOM і перевірити кожен застарілий CLI-об’єкт через `ADOM Upgrade Readiness` перед підвищенням версії ADOM.',
      keyConcepts: [
        {
          term: 'Обов’язковий порядок оновлення (FAZ -> FMG -> FortiGate -> ADOM)',
          detail: 'Завжди оновлюйте **FortiAnalyzer першим**, **FortiManager другим**, **пристрої FortiGate третіми** (поетапними хвилями через ADOM або Firmware Manager), а **версію ADOM ОСТАННЬОЮ**, щойно 100% пристроїв усередині цього ADOM працюватимуть на цільовому мажорному/мінорному релізі FortiOS.'
        },
        {
          term: 'Вікно сумісності змішаних ADOM у FortiManager 7.6',
          detail: 'FortiManager 7.6.x здатний одночасно обслуговувати `7.2` ADOM, `7.4` ADOM і `7.6` ADOM — у межах чинної Fortinet ADOM Version Support Matrix (наприклад, підтримка 7.0 ADOM завершується у пізніших сервісних релізах 7.6!). Перед оновленням FMG завжди звіряйтеся з точними Release Notes 7.6.x та ADOM Version Matrix.'
        },
        {
          term: 'Передоновлювальні перевірки цілісності бази (`pm2`, `dvm`, `cdb`)',
          detail: 'Перед оновленням прошивки FortiManager АБО підвищенням ADOM із 7.4 на 7.6 запустіть у CLI FMG `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` і `diagnose cdb check adom-integrity`. Пошкоджені посилання чи «сирітські» об’єкти слід виправити ДО оновлення, інакше конвертація схеми БД перерветься.'
        },
        {
          term: 'Інструмент ADOM Upgrade Readiness та умова блокування Workspace',
          detail: 'У FortiManager 7.6 увімкнений у режимі Workspace ADOM ПОВИНЕН бути явно **заблокований (Locked)** перед запуском `ADOM Upgrade Readiness` (`System Settings > ADOMs > More > ADOM Upgrade Readiness`). Readiness перевіряє пакети політик і CLI-шаблони на застарілий синтаксис 7.6 (наприклад, proxy-політики на 2GB моделях, старі команди SSL VPN) без зміни бойових пристроїв.'
        }
      ],
      architectureDetails: [
        'Топологія та адресація: центральний FortiManager 7.6 (`FMG-01`, `10.250.5.20/24`) у парі з FortiAnalyzer 7.6 (`FAZ-01`, `10.250.5.21/24`) керує 120 FortiGate, поділеними на три ADOM: `ADOM-RETAIL-72` (FortiOS 7.2.x), `ADOM-CORP-74` (FortiOS 7.4.x) і `ADOM-PILOT-76` (FortiOS 7.6.x). Керування FGFM працює по TCP/541 крізь ізольований OOB/оверлей.',
        'Поверхні інспекції GUI і CLI: переглядайте версії ADOM і розбіжності прошивок пристроїв у `Device Manager` та `System Settings > All ADOMs`. У CLI FMG перевіряйте стан БД і підтримувані ADOM через `get system status`, `diagnose dvm adom list`, `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` і `diagnose cdb check adom-integrity`.',
        'Пастка незворотного підвищення ADOM: підвищення ADOM із `7.4` на `7.6` є ОДНОСТОРОННІМ — кнопки відкату бази ADOM не існує! Якщо підняти `ADOM-CORP-74` до `7.6`, коли 60 філій ще працюють на FortiOS `7.4.8`, інсталяція пакетів на ці філії 7.4 впаде з помилками синтаксису (`set upgrade-mode` / SSL VPN / схеми інспекції). Переводьте оновлені пристрої у завчасно створений пілотний ADOM `7.6` або дочекайтеся оновлення останньої філії в ADOM перед його промоцією.',
        'Передумови та застереження щодо операційних ризиків: завжди знімайте І повний зашифрований бекап FortiManager (`execute backup all-settings`), І знімок гіпервізора (для VM, на чисто зупиненому FMG) перед оновленням FMG чи промоцією ADOM. Ніколи не оновлюйте FortiManager за наявності незатверджених сесій Workflow або активних блокувань Workspace у будь-якому ADOM.',
        'Детермінована процедура відкату: (1) якщо `diagnose pm2 check-integrity` виявляє пошкодження до початку робіт — виправте або відновіть чистий бекап ДО оновлення; (2) якщо підвищення ADOM до `7.6` розкрило несподівані збої CLI-шаблонів у бойових пакетах, НЕ тисніть Install — відновіть передоновлювальний конфіг-бекап FortiManager (`execute restore all-settings`) АБО відкотіть снапшот VM, а пілотні FortiGate 7.6 перенесіть у окремий `ADOM-PILOT-76`, зберігши `ADOM-CORP-74` недоторканим.'
      ],
      cliTitles: [
        'Передоновлювальний аудит цілісності FortiManager 7.6 та інвентаризація ADOM',
        'Зашифрований бекап FMG, перевірка ADOM Upgrade Readiness і детермінований відкат'
      ],
      expected: 'Simulated evidence: `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` і `diagnose cdb check adom-integrity` повертають `0 errors`. `diagnose dvm adom list` підтверджує співіснування `ADOM-CORP-74` (`version=7.4`) та `ADOM-PILOT-76` (`version=7.6`), а `ADOM Upgrade Readiness` чисто підсвічує застарілі політики `ssl.root` до міграції.',
      troubleshooting: [
        {
          symptom: 'У режимі FortiManager 7.6 Workspace пункти меню `ADOM Upgrade` та `ADOM Upgrade Readiness` неактивні (сірі) або миттєво видають помилку.',
          causes: [
            'Цільовий ADOM розблоковано — FortiManager 7.6 у режимі Workspace вимагає явно заблокувати ADOM перед запуском Readiness або ADOM Upgrade.',
            'Інший адміністратор тримає блокування пристрою/політики або незавершену сесію Workflow у цьому ADOM.',
            'Simulated evidence: `diagnose dvm adom list` або індикатор Workspace у GUI показує `Unlocked` чи блокування іншим адміном.'
          ],
          resolution: [
            'Закрийте/затвердьте відкриті сесії Workflow, перейдіть у `System Settings > All ADOMs`, явно натисніть **Lock** на ADOM і запустіть `More > ADOM Upgrade Readiness`.'
          ]
        },
        {
          symptom: 'Після оновлення 10 філіальних FortiGate на 7.6.4 за старого ADOM 7.4 Policy Package Install падає з `invalid command` на строфах `set upgrade-mode` / `ssl`.',
          causes: [
            'ADOM 7.4 у FortiManager генерує синтаксис CLI FortiOS 7.4, який було видалено чи змінено у FortiOS 7.6.x.',
            'Simulated evidence: FMG Install Log повідомляє `copy failed: node_check_object fail! for ssl.root` або `command parse error before uninterruptible-upgrade`.'
          ],
          resolution: [
            'Перемістіть пілотні FortiGate 7.6.4 у виділений ADOM `7.6` (`ADOM-PILOT-76`) після бекапу та клонування потрібних пакетів політик, залишивши `ADOM-CORP-74` незмінним для решти пристроїв 7.4 до завершення оновлення всієї групи.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не можна підвищувати ADOM із 7.4 на 7.6 одразу після оновлення самого FortiManager до 7.6, якщо половина філій ще працює на FortiOS 7.4?',
          a: 'Пряма відповідь: підвищення версії ADOM є незворотним (одностороннім) і перемикає генератор синтаксису FortiManager на CLI 7.6 — що ламає інсталяцію політик на решту FortiGate 7.4, тоді як FortiManager 7.6 нативно продовжує обслуговувати `7.4` ADOM доки не оновиться останній пристрій у ньому.\n\nМеханіка і стратегія: дотримуйтеся порядку FAZ -> FMG -> FortiGates -> ADOM. Створіть окремий пілотний `7.6` ADOM і переносьте туди оновлені філії АБО спершу оновіть 100% філій у `7.4` ADOM до 7.6, заблокуйте ADOM, пройдіть `ADOM Upgrade Readiness` і лише тоді підвищуйте версію ADOM.\n\nТипова помилка: оновлювати версію ADOM одразу після апгрейду FMG через візуальну невідповідність цифр у GUI.\n\nКритерії оцінювання: пояснює односторонній ризик промоції ADOM, співіснування кількох версій ADOM на FMG 7.6 і точну черговість FAZ -> FMG -> FGT -> ADOM.',
          difficulty: 'Principal'
        },
        {
          q: 'Які три CLI-команди перевірки цілісності FortiManager мають пройти без помилок перед оновленням FMG чи промоцією ADOM, і чому `ADOM Upgrade Readiness` відмовляє у режимі Workspace?',
          a: 'Пряма відповідь: виконайте `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` та `diagnose cdb check adom-integrity` для виявлення пошкоджених вказівників БД до конвертації схеми; у режимі Workspace `ADOM Upgrade Readiness` лишається заблокованим, доки ADOM не буде явно взято під Lock.\n\nМеханіка і приклад: ці `diagnose` команди є лише читанням; будь-яка прихована аномалія БД може зірвати апгрейд FMG посеред конвертації, вимагаючи повного відновлення `.dat` бекапу.\n\nТипова помилка: пропускати перевірки цілісності `pm2`, покладаючись виключно на снапшот гіпервізора без тестування консистентності БД.\n\nКритерії оцінювання: точно називає перевірки `pm2`/`dvm`/`cdb` і обов’язковий Workspace Lock перед Readiness.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: передпольотний аудит цілісності FMG 7.6 і підготовка змішаного ADOM',
        objectives: [
          'Виконати перевірки цілісності `pm2`, `dvm`, `cdb` та зняти зашифрований бекап FMG.',
          'Заблокувати ADOM `7.4` у режимі Workspace і розшифрувати звіт парсингу `ADOM Upgrade Readiness`.',
          'Підготувати окремий пілотний ADOM `7.6` без поломки інсталяцій на філії `7.4`.'
        ],
        steps: [
          'Виконайте `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` та `diagnose cdb check adom-integrity` у CLI FMG і зафіксуйте нуль помилок.',
          'Збережіть зашифрований бекап командою `execute backup all-settings sftp ...`.',
          'Візьміть Lock на `ADOM-CORP-74` і запустіть `ADOM Upgrade Readiness` на 7.6; випишіть усі знайдені застарілі правила `ssl.root` або `2GB proxy`.',
          'Ін’єкція збою: спробуйте встановити 7.4 пакет із `ssl.root` на тестову VM 7.6.3, щоб побачити відхилення CLI парсером у Install Log, потім перенесіть VM 7.6.3 в `ADOM-PILOT-76` та перевірте чистий Install Preview.'
        ]
      }
    },
    {
      title: 'Macierz aktualizacji ADOM w FortiManager 7.6: mieszane wersje 7.0–7.6, kolejność i gotowość parsowania',
      designBrief: 'Zarządzaj heterogeniczną flotą FortiOS 7.0/7.2/7.4/7.6 spod FortiManager 7.6 z zachowaniem ścisłej kolejności aktualizacji od FMG, kontroli ADOM Upgrade Readiness oraz audytu spójności baz danych.',
      overview: 'Aktualizacja zapór FortiGate przed FortiManagerem — albo próba wgrania pakietu polityk ADOM 7.4 na świeżo zaktualizowany FortiGate 7.6 — zrywa synchronizację FGFM i psuje instalacje polityk przez usuniętą składnię CLI (jak wycofanie trybu tunelowego SSL VPN w 7.6.3 czy zmiana `uninterruptible-upgrade`). FortiManager 7.6 obsługuje jednocześnie wiele starszych wersji ADOM (typowo 7.0, 7.2, 7.4 i 7.6 zależnie od dokładnej macierzy wydań), pozwalając zaktualizować najpierw FortiManagera, utrzymać oddziały w ADOM 7.4 przy pilotażu w ADOM 7.6 oraz wyłapać przestarzałe obiekty narzędziem `ADOM Upgrade Readiness` przed promocją ADOM.',
      keyConcepts: [
        {
          term: 'Obowiązkowa kolejność aktualizacji (FAZ -> FMG -> FortiGate -> ADOM)',
          detail: 'Zawsze aktualizuj **FortiAnalyzer jako pierwszy**, **FortiManager jako drugi**, **urządzenia FortiGate jako trzecie** (falami przez ADOM lub Firmware Manager), a **wersję ADOM NA KOŃCU**, gdy 100% urządzeń w tym ADOM działa już na docelowej głównej/pobocznej wersji FortiOS.'
        },
        {
          term: 'Okno współistnienia mieszanych ADOM w FortiManager 7.6',
          detail: 'FortiManager 7.6.x potrafi jednocześnie zarządzać `7.2` ADOM, `7.4` ADOM i `7.6` ADOM — zgodnie z dokładną Fortinet ADOM Version Support Matrix (np. wsparcie dla 7.0 ADOM wygasa w późniejszych wydaniach utrzymaniowych 7.6!). Przed aktualizacją FMG zawsze sprawdzaj Release Notes 7.6.x i macierz wsparcia ADOM.'
        },
        {
          term: 'Kontrole integralności baz przed aktualizacją (`pm2`, `dvm`, `cdb`)',
          detail: 'Przed aktualizacją firmware FortiManagera LUB podniesieniem ADOM z 7.4 do 7.6 wykonaj w CLI FMG `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` oraz `diagnose cdb check adom-integrity`. Osierocone obiekty i niespójne referencje muszą zostać usunięte PRZED aktualizacją, inaczej konwersja schematu bazy zostanie przerwana.'
        },
        {
          term: 'Narzędzie ADOM Upgrade Readiness i wymóg blokady Workspace',
          detail: 'W FortiManager 7.6 ADOM działający w trybie Workspace MUSI być jawnie **zablokowany (Locked)** przed uruchomieniem `ADOM Upgrade Readiness` (`System Settings > ADOMs > More > ADOM Upgrade Readiness`). Narzędzie skanuje pakiety polityk i szablony CLI pod kątem przestarzałej składni 7.6 (np. reguły proxy 2GB, stare komendy SSL VPN) bez modyfikacji urządzeń produkcyjnych.'
        }
      ],
      architectureDetails: [
        'Topologia i adresacja: centralny FortiManager 7.6 (`FMG-01`, `10.250.5.20/24`) wraz z FortiAnalyzer 7.6 (`FAZ-01`, `10.250.5.21/24`) zarządza 120 urządzeniami FortiGate w trzech ADOM: `ADOM-RETAIL-72` (FortiOS 7.2.x), `ADOM-CORP-74` (FortiOS 7.4.x) i `ADOM-PILOT-76` (FortiOS 7.6.x). Kanał FGFM działa na TCP/541 po izolowanej sieci OOB/nakładce.',
        'Powierzchnie inspekcji GUI i CLI: sprawdzaj wersje ADOM oraz rozbieżności firmware w `Device Manager` i `System Settings > All ADOMs`. W CLI FMG badaj kondycję bazy i obsługiwane wersje ADOM przez `get system status`, `diagnose dvm adom list`, `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` i `diagnose cdb check adom-integrity`.',
        'Pułapka nieodwracalnej promocji ADOM: podniesienie ADOM z `7.4` do `7.6` jest JEDNOKIERUNKOWE — nie istnieje przycisk cofnięcia bazy ADOM! Jeśli podniesiesz `ADOM-CORP-74` do `7.6`, gdy 60 oddziałów wciąż ma FortiOS `7.4.8`, instalacja pakietów polityk na te oddziały 7.4 zawiedzie na błędach składni CLI (`set upgrade-mode` / SSL VPN / schematy inspekcji). Przenieś zaktualizowane urządzenia do osobnego pilotażowego ADOM `7.6` lub zaktualizuj najpierw ostatni oddział przed promocją ADOM.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zawsze wykonaj ZARÓWNO pełny szyfrowany backup FortiManagera (`execute backup all-settings`), jak i migawkę hiperwizora (dla VM przy czysto zatrzymanym FMG) przed aktualizacją FMG lub promocją ADOM. Nigdy nie aktualizuj FMG, gdy w dowolnym ADOM wiszą niezatwierdzone sesje Workflow lub otwarte blokady Workspace.',
        'Deterministyczna procedura wycofania: (1) jeśli `diagnose pm2 check-integrity` wykaże błędy przed startem, napraw bazę albo przywróć zdrowy backup PRZED aktualizacją; (2) jeśli promocja ADOM do `7.6` ujawni nieoczekiwane błędy szablonów CLI w pakietach produkcyjnych, NIE instaluj — przywróć backup sprzed promocji (`execute restore all-settings`) ALBO cofnij migawkę VM, przenosząc pilotażowe FortiGate 7.6 do osobnego `ADOM-PILOT-76` z zachowaniem nienaruszonego `ADOM-CORP-74`.'
      ],
      cliTitles: [
        'Przedaktualizacyjny audyt spójności FortiManager 7.6 i przegląd inwentarza ADOM',
        'Szyfrowany backup FMG, test ADOM Upgrade Readiness i deterministyczne przywracanie'
      ],
      expected: 'Simulated evidence: `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` i `diagnose cdb check adom-integrity` zwracają `0 errors`. `diagnose dvm adom list` potwierdza współistnienie `ADOM-CORP-74` (`version=7.4`) i `ADOM-PILOT-76` (`version=7.6`), a `ADOM Upgrade Readiness` wyraźnie flaguje przestarzałe reguły `ssl.root` przed migracją.',
      troubleshooting: [
        {
          symptom: 'W trybie FortiManager 7.6 Workspace opcje `ADOM Upgrade` i `ADOM Upgrade Readiness` są wyszarzone albo natychmiast zwracają błąd.',
          causes: [
            'Docelowy ADOM jest odblokowany — FortiManager 7.6 w trybie Workspace wymaga jawnego założenia blokady (Lock) na ADOM przed uruchomieniem Readiness lub ADOM Upgrade.',
            'Inny administrator utrzymuje blokadę urządzenia/polityki lub niezatwierdzoną sesję Workflow w tym ADOM.',
            'Simulated evidence: `diagnose dvm adom list` lub ikona kłódki w GUI wskazuje `Unlocked` albo aktywną blokadę innego użytkownika.'
          ],
          resolution: [
            'Zamknij/zatwierdź oczekujące sesje Workflow, wejdź w `System Settings > All ADOMs`, jawnie wybierz **Lock** na ADOM, a następnie uruchom `More > ADOM Upgrade Readiness`.'
          ]
        },
        {
          symptom: 'Po aktualizacji 10 oddziałowych FortiGate do 7.6.4 przy pozostawionym ADOM 7.4 instalacja Policy Package kończy się błędem `invalid command` na liniach `set upgrade-mode` / `ssl`.',
          causes: [
            'ADOM 7.4 w FortiManagerze generuje składnię CLI FortiOS 7.4, która została wycofana lub zmieniona w FortiOS 7.6.x.',
            'Simulated evidence: dziennik FMG Install Log zwraca `copy failed: node_check_object fail! for ssl.root` lub `command parse error before uninterruptible-upgrade`.'
          ],
          resolution: [
            'Przenieś pilotażowe FortiGate 7.6.4 do dedykowanego ADOM `7.6` (`ADOM-PILOT-76`) po wykonaniu kopii i sklonowaniu wymaganych pakietów polityk, utrzymując `ADOM-CORP-74` dla niezaktualizowanych urządzeń 7.4 aż do przejścia całej kohorty.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIE wolno promować ADOM z 7.4 do 7.6 od razu po aktualizacji FortiManagera do 7.6, skoro połowa oddziałów nadal używa FortiOS 7.4?',
          a: 'Bezpośrednia odpowiedź: promocja ADOM jest nieodwracalna (jednokierunkowa) i przełącza generator składni FortiManagera na CLI 7.6 — co psuje instalacje polityk na pozostałe urządzenia FortiGate 7.4, podczas gdy FortiManager 7.6 natywnie obsługuje dalej `7.4` ADOM aż do aktualizacji wszystkich węzłów.\n\nMechanizm i strategia: stosuj kolejność FAZ -> FMG -> FortiGates -> ADOM. Utwórz osobny pilotażowy ADOM `7.6` dla migrujących oddziałów ALBO zaktualizuj 100% urządzeń w `7.4` ADOM do 7.6, załóż blokadę ADOM, uruchom `ADOM Upgrade Readiness` i dopiero wtedy promuj ADOM.\n\nTypowy błąd: promocja ADOM tuż po aktualizacji FMG z powodu pozornej niezgodności numerów wersji w GUI.\n\nKryteria oceny: wyjaśnia ryzyko jednokierunkowej promocji ADOM, współistnienie wersji ADOM w FMG 7.6 oraz kolejność FAZ -> FMG -> FGT -> ADOM.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie trzy polecenia integralności CLI FortiManagera muszą zakończyć się bez błędów przed aktualizacją FMG lub promocją ADOM, i dlaczego `ADOM Upgrade Readiness` zawodzi w trybie Workspace?',
          a: 'Bezpośrednia odpowiedź: wykonaj `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` oraz `diagnose cdb check adom-integrity`, aby wykryć uszkodzone wskaźniki bazy przed migracją schematu; w trybie Workspace narzędzie `ADOM Upgrade Readiness` pozostaje zablokowane dopóki ADOM nie ma założonej jawnej blokady Lock.\n\nMechanizm i przykład: komendy `diagnose` działają wyłącznie do odczytu; niespójność bazy wykryta dopiero w trakcie aktualizacji może zatrzymać konwersję FMG, wymuszając odtworzenie pełnego backupu `.dat`.\n\nTypowy błąd: pomijanie kontroli `pm2` i poleganie wyłącznie na migawce VM bez testu spójności bazy.\n\nKryteria oceny: wymienia kontrole `pm2`/`dvm`/`cdb` i wymóg blokady Workspace dla testów Readiness.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przedaktualizacyjny audyt spójności FMG 7.6 i przygotowanie mieszanego ADOM',
        objectives: [
          'Wykonać kontrole integralności `pm2`, `dvm` i `cdb` oraz zaszyfrowany backup FMG.',
          'Zablokować ADOM `7.4` w trybie Workspace i zinterpretować wyniki parsowania `ADOM Upgrade Readiness`.',
          'Przygotować oddzielny pilotażowy ADOM `7.6` bez psucia wdrożeń oddziałów `7.4`.'
        ],
        steps: [
          'Uruchom `diagnose pm2 check-integrity all`, `diagnose dvm check-integrity` i `diagnose cdb check adom-integrity` w CLI FMG, potwierdzając zero błędów.',
          'Wykonaj szyfrowaną kopię zapasową poleceniem `execute backup all-settings sftp ...`.',
          'Załóż Lock na `ADOM-CORP-74` i uruchom `ADOM Upgrade Readiness` z celem 7.6; odnotuj wykryte przestarzałe reguły `ssl.root` lub `2GB proxy`.',
          'Wstrzyknięcie błędu: spróbuj wgrać pakiet 7.4 zawierający `ssl.root` na testowy VM 7.6.3, obserwując odrzucenie przez parser CLI w Install Log, a następnie przenieś VM 7.6.3 do `ADOM-PILOT-76` i zweryfikuj czysty Install Preview.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fmg-workspace-locking-install',
    {
      title: 'Блокування FortiManager Workspace, diff у Install Preview і гейти валідації Policy Package',
      designBrief: 'Обирайте між режимами блокування Per-ADOM, Per-Policy і Workflow Workspace, впроваджуючи обов’язкові перевірки Policy Consistency Check та інспекцію CLI-різниці Install Preview перед накатом на пристрій.',
      overview: 'У багатокористувацьких середовищах FortiManager одночасне редагування без блокувань Workspace непомітно перезаписує чужі Policy Packages або зміни Device Manager. Правильний вибір гранулярності Workspace — Per-ADOM (`normal`), Per-Policy/Object (`per-policy`) чи `workflow` з рев’ю — балансує швидкість релізів і конкуренцію за спільні об’єкти. Не менш критично відокремлювати `Save` у базі даних від `Install Wizard`, запускати `Policy Consistency Check` та обов’язково перевіряти по-пристроєвий `Install Preview`, щоб випадкова прив’язка інтерфейсу або `Install Device Settings (only)` не видалили маршрути чи правила доступу.',
      keyConcepts: [
        {
          term: 'Гранулярність Workspace (`normal` проти `per-policy` проти `workflow`)',
          detail: '`workspace-mode normal` блокує весь ADOM під одного адміна (просто, але велика черга у великих командах). `per-policy` (`set workspace-mode per-policy` або налаштування Per-ADOM) дає змогу Адміну A заблокувати Policy Package X, поки Адмін B редагує Device Manager чи Package Y — проте редагування спільних об’єктів ADOM усе одно блокує конфлікти. `workflow` додає обов’язкову сесію змін із diff та схваленням Approver перед комітом у базу ADOM.'
        },
        {
          term: 'Спільні об’єкти ADOM проти конкуренції на рівні пакетів',
          detail: 'Навіть у режимі `per-policy` редагування спільного `Firewall Address` або `Normalized Interface`, що використовується у 20 регіональних пакетах, блокує суміжні зміни; стандартизуйте іменовані префікси для регіонів (`BR04_LAN`) окремо від глобальних read-only об’єктів (`CORP_DNS`).'
        },
        {
          term: 'Install Preview проти Policy Check (`Policy Consistency Check`)',
          detail: '`Policy Consistency Check` шукає перекриті правила, дублікати адрес і відсутні UTM-об’єкти в БД FMG. **Install Preview** рендерить точні дельта-рядки CLI, які FortiManager штовхне по FGFM на КОЖЕН цільовий пристрій — виявляючи відсутні динамічні прив’язки або несподівані команди `delete` до зміни бойового трафіку.'
        },
        {
          term: 'Межі встановлення Device Settings проти Policy Package',
          detail: '`Install Device Settings (only)` шле ЛИШЕ правки Device Manager (статичні маршрути, BGP, IP інтерфейсів), залишаючи зміни Policy Package у черзі (`Modified`); `Install Policy Package & Device Settings` штовхає обидві бази разом. Ніколи не пропихайте незавершені маршрутні правки іншого інженера разом із чужою політикою без інспекції Device Preview diff.'
        }
      ],
      architectureDetails: [
        'Топологія та операційний процес: команда із 6 інженерів SecOps/NetOps керує 80 філіями у двох регіональних пакетах (`PKG-EMEA`, `PKG-AMER`) всередині `ADOM-CORP-76` із `workspace-mode workflow` (або `per-policy`). Інженер A відкриває сесію, редагує `PKG-EMEA`, зберігає, проходить `Policy Consistency Check`, подає на схвалення і запускає `Install Wizard -> Install Preview` спочатку на одній пілотній філії (`BR-01`) перед регіональним накатом.',
        'Поверхні інспекції GUI і CLI: налаштовуйте workspace глобально (`config system global -> set workspace-mode {disabled | normal | workflow | per-adom}`) або переглядайте блокування через GUI (`ADOM Lock` / `Session List > View Diff`) і CLI (`diagnose system admin-session list`, `diagnose cdb lock list`, `diagnose dvm device list`).',
        'Небезпека примусового зняття Lock (`Unlock` override): зрив чужого блокування адміністратором `Super_User` миттєво знищує ВСІ незбережені правки власника без злиття! Завжди з’ясуйте власника (`diagnose system admin-session list`), зв’яжіться з ним для збереження або експорту diff, і використовуйте примусове розблокування виключно для завислих сесій.',
        'Передумови та застереження щодо операційних ризиків: ніколи не натискайте `Install Wizard > Install Now` наосліп без відкриття **Install Preview** хоча б для пілотного пристрою та перевірки відсутності неочікуваних `unset`, `delete` чи правок менеджмент-інтерфейсу (`port1`/`mgmt`). Якщо прев’ю збирається видалити десятки бойових правил — СТОП: це ознака розсинхронізованого імпорту чи перетертої прив’язки пакета.',
        'Детермінована процедура відкату: (1) якщо інженер виявив помилкову зміну спільного об’єкта ДО інсталяції, натисніть `Revert` (розблокувати без збереження) або відхиліть Workflow-сесію; (2) якщо невірний Policy Package уже накатвся на `BR-01`, відкрийте `Device Manager > Revision History`, поверніть попередню ревізію пакета/пристрою (`Revision Diff -> Revert`) і виконайте повторний Install ВИКЛЮЧНО на `BR-01` після перевірки чистого Install Preview.'
      ],
      cliTitles: [
        'Налаштування режиму FortiManager Workspace та інспекція активних блокувань / адмін-сесій',
        'Перевірка виконання завдання Install через FMG JSON-RPC API та аварійне очищення Lock'
      ],
      expected: 'Simulated evidence: `diagnose cdb lock list` показує, що Інженер A тримає lock виключно на `PKG-EMEA`, поки `PKG-AMER` лишається вільним для редагування (`per-policy` або окремий ADOM). Вивід Install Preview у GUI / JSON-RPC для `BR-01` рендерить точно `+ edit 42` (`allow HTTPS to 10.40.10.20`) без жодного `delete` у секціях керування чи маршрутизації.',
      troubleshooting: [
        {
          symptom: 'Інженер B відкриває Install Wizard для накату термінового правила на `BR-12`, але Install Preview несподівано містить видаленого BGP-сусіда і змінений статичний маршрут `wan1`.',
          causes: [
            'Інженер A раніше відредагував `BR-12` у Device Manager без інсталяції (`Device DB: Modified`); вибір `Install Policy Package & Device Settings` забирає ВСІ неінстальовані зміни Device Manager на `BR-12`, а не лише правило Інженера B.',
            'Simulated evidence: CLI-різниця Install Preview містить рядки `- config router bgp` поза межами заявки Інженера B.'
          ],
          resolution: [
            'Негайно скасуйте Install Wizard (`Cancel`). Огляньте Revision Diff у Device Manager для `BR-12`, щоб визначити неінстальовану зміну Інженера A: або відкотіть/розділіть її, або погодьте з Інженером A перед виконанням `Install Policy Package (only)` чи повного накату.'
          ]
        },
        {
          symptom: 'CI/CD-пайплайн Ansible чи Terraform падає на FortiManager із помилкою `adom is locked by another user` під час термінового інциденту.',
          causes: [
            'Адміністратор у GUI відкрив `ADOM-CORP-76` у режимі Workspace, захопив lock і пішов в офлайн без розблокування, утримуючи `diagnose cdb lock list` до закінчення `admin-lock-timeout`.',
            'Simulated evidence: FMG JSON-RPC повертає помилку `-10134: Workspace lock failed`, а `diagnose cdb lock list` показує активну сесію `admin_gui`.'
          ],
          resolution: [
            'Уточніть у `admin_gui`, чи є незбережені зміни; якщо їх можна скинути або зберегти, виконайте коміт чи `execute system admin-session kill <id>` для чистого зняття lock, а в CI/CD реалізуйте атомарний цикл lock/commit/unlock у блоках `finally`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `Install Policy Package & Device Settings` може накотити зміни, яких ви навіть не чіпали, і які дві перевірки у FortiManager відловлюють це до падіння філії?',
          a: 'Пряма відповідь: FortiManager розділяє Device Manager DB (маршрути, інтерфейси, BGP) і ADOM Policy Package DB; інсталяція на пристрій штовхає ВСІ накопичені в черзі дельти з ОБОХ баз, якщо не звузити область дії.\n\nЗахисні перевірки: 1) перевірте `Device Manager > Config Status` (`Modified` проти `Synchronized`) перед стартом; 2) завжди відкривайте **Install Preview** для цільового пристрою та інспектуйте кожен згенерований рядок CLI (`+`, `-`, `config router`, `config system interface`) — ніколи не обмежуйтеся самим `Policy Consistency Check`.\n\nТипова помилка: думати, що `Policy Consistency Check` перевіряє по-пристроєві CLI-видалення або відкладені зміни маршрутизації у Device Manager.\n\nКритерії оцінювання: розділяє Device DB і Policy Package DB, протиставляє Install Preview та Policy Check і називає статус `Modified`.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка експлуатаційна різниця між зривом блокування Workspace (`Unlock` override) і відхиленням сесії Workflow, та як конвеєри автоматизації мають працювати з Workspace mode?',
          a: 'Пряма відповідь: примусове зняття блокування Workspace миттєво видаляє незбережені правки з RAM без аудиту diff, тоді як режим Workflow зберігає іменовані сесії змін, чиї diff можна переглянути, відхилити або перепорядкувати. Пайплайни автоматизації зобов’язані явно робити lock, правки, save/commit та unlock усередині `try/finally`.\n\nМеханіка і приклад: у режимі Workflow враховуйте залежності між сесіями (якщо Сесія 42 використовує об’єкт із Сесії 41, відхилення Сесії 41 зірве і Сесію 42).\n\nТипова помилка: вмикати `workspace-mode normal` без оновлення Terraform/Ansible провайдерів для керування циклом lock/unlock.\n\nКритерії оцінювання: протиставляє сирий lock та аудійованість Workflow і описує життєвий цикл автоматизації lock/commit/unlock.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: застосування блокувань Workspace і вилов прихованих дельт Device DB через Install Preview',
        objectives: [
          'Увімкнути `workspace-mode workflow` і перевіряти активні блокування командою `diagnose cdb lock list`.',
          'Змоделювати паралельну зміну Device Manager проти Policy Package та спіймати зайву дельту в Install Preview.'
        ],
        steps: [
          'Увімкніть `workspace-mode workflow` на лабораторному FortiManager та відкрийте Сесію 1 (додайте статичний маршрут для `BR-01` у Device Manager, збережіть, але НЕ інсталюйте).',
          'Відкрийте Сесію 2, додайте Policy Rule 55 у `PKG-EMEA` та запустіть Install Wizard для `BR-01`.',
          'Огляньте **Install Preview** і переконайтеся, що статичний маршрут із Сесії 1 з’явився поруч із Правилом 55.',
          'Ін’єкція збою: протестуйте відсутню прив’язку Normalized Interface для `BR-01`, зафіксуйте помилку валідації, скасуйте Install, приберіть небажану дельту Device DB та завершіть чистий прев’ю й інсталяцію.'
        ]
      }
    },
    {
      title: 'Blokady FortiManager Workspace, diff w Install Preview oraz bramki walidacji pakietów polityk',
      designBrief: 'Dobieraj tryby blokad Per-ADOM, Per-Policy i Workflow Workspace, egzekwując obowiązkowy Policy Consistency Check oraz inspekcję różnic CLI w Install Preview przed wdrożeniem na urządzenie.',
      overview: 'W wieloosobowych zespołach FortiManager równoległa edycja bez blokad Workspace po cichu nadpisuje pakiety polityk lub zmiany Device Managera innych inżynierów. Wybór właściwej ziarnistości Workspace — Per-ADOM (`normal`), Per-Policy/Object (`per-policy`) lub `workflow` z akceptacją — równoważy tempo zmian i kolizje wspólnych obiektów. Równie kluczowe jest oddzielenie `Save` w bazie od `Install Wizard`, uruchamianie `Policy Consistency Check` i sprawdzanie per urządzenie **Install Preview**, aby pominięte mapowanie interfejsu lub `Install Device Settings (only)` nie skasowało tras lub reguł.',
      keyConcepts: [
        {
          term: 'Ziarnistość trybów Workspace (`normal` vs `per-policy` vs `workflow`)',
          detail: '`workspace-mode normal` blokuje cały ADOM dla jednego administratora (proste, lecz powoduje przestoje w większych zespołach). `per-policy` (`set workspace-mode per-policy` lub nadpisania per ADOM) pozwala Adminowi A zablokować Policy Package X, gdy Admin B edytuje Device Managera albo Package Y — choć edycja wspólnych obiektów ADOM nadal blokuje konflikty. `workflow` dodaje sesje zmian z podglądem diff i akceptacją Approvera przed zapisem do bazy ADOM.'
        },
        {
          term: 'Wspólne obiekty ADOM vs kolizje na poziomie pakietu',
          detail: 'Nawet w trybie `per-policy` modyfikacja wspólnego `Firewall Address` czy `Normalized Interface` używanego w 20 pakietach regionalnych tworzy blokady między zespołami; ustandaryzuj oddzielne prefiksy per region (`BR04_LAN`) i globalne obiekty read-only (`CORP_DNS`).'
        },
        {
          term: 'Install Preview vs Policy Check (`Policy Consistency Check`)',
          detail: '`Policy Consistency Check` sprawdza zasłonięte reguły, duplikaty adresów i brakujące obiekty UTM w bazie FMG. **Install Preview** generuje dokładne linie delta CLI, które FortiManager wyśle przez FGFM do KAŻDEGO docelowego urządzenia — wyłapując brakujące mapowania dynamiczne lub nieoczekiwane komendy `delete` przed zmianą w ruchu produkcyjnym.'
        },
        {
          term: 'Zakres instalacji Device Settings vs Policy Package',
          detail: '`Install Device Settings (only)` wysyła WYŁĄCZNIE zmiany z Device Managera (trasy statyczne, BGP, adresy IP interfejsów), zostawiając edycje Policy Package w kolejce (`Modified`); `Install Policy Package & Device Settings` instaluje obie bazy naraz. Nigdy nie wypychaj oczekujących zmian routingu kolegi razem ze swoją regułą bez inspekcji Device Preview diff.'
        }
      ],
      architectureDetails: [
        'Topologia i obieg pracy: 6-osobowy zespół SecOps/NetOps utrzymuje 80 oddziałów w dwóch pakietach regionalnych (`PKG-EMEA`, `PKG-AMER`) wewnątrz `ADOM-CORP-76` z `workspace-mode workflow` (lub `per-policy`). Inżynier A otwiera sesję, zmienia `PKG-EMEA`, zapisuje, przechodzi `Policy Consistency Check`, zgłasza do zatwierdzenia i odpala `Install Wizard -> Install Preview` na kanarkowym oddziale `BR-01` przed wdrożeniem regionalnym.',
        'Powierzchnie inspekcji GUI i CLI: ustaw tryb workspace globalnie (`config system global -> set workspace-mode {disabled | normal | workflow | per-adom}`) albo sprawdzaj aktywne blokady w GUI (`ADOM Lock` / `Session List > View Diff`) i CLI (`diagnose system admin-session list`, `diagnose cdb lock list`, `diagnose dvm device list`).',
        'Ryzyko siłowego zdjęcia blokady (`Unlock` override): złamanie cudzej blokady przez `Super_User` natychmiast kasuje WSZYSTKIE niezapisane zmiany właściciela w pamięci bez scalenia! Zawsze najpierw ustal właściciela (`diagnose system admin-session list`), poproś o zapisanie/eksport diff i rezerwuj siłowe odblokowanie wyłącznie dla zawieszonych sesji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie klikaj `Install Wizard > Install Now` w ciemno bez otwarcia **Install Preview** przynajmniej na jednostce pilotażowej i sprawdzenia braku niepożądanych `unset`, `delete` albo zmian interfejsu zarządzającego (`port1`/`mgmt`). Jeśli podgląd chce usunąć dziesiątki działających reguł — STOP: oznacza to niespójny import urządzenia lub nadpisany pakiet.',
        'Deterministyczna procedura wycofania: (1) jeśli zauważono błędną edycję wspólnego obiektu PRZED instalacją, kliknij `Revert` (odblokuj bez zapisu) lub odrzuć oczekującą sesję Workflow; (2) jeśli wadliwy Policy Package zdążył trafić na `BR-01`, wejdź w `Device Manager > Revision History`, cofnij rewizję pakietu lub urządzenia (`Revision Diff -> Revert`) i zainstaluj ponownie WYŁĄCZNIE na `BR-01` po sprawdzeniu czystego Install Preview.'
      ],
      cliTitles: [
        'Konfiguracja trybu FortiManager Workspace oraz inspekcja aktywnych blokad i sesji adminów',
        'Weryfikacja zadania Install przez FMG JSON-RPC API i awaryjne czyszczenie blokad'
      ],
      expected: 'Simulated evidence: `diagnose cdb lock list` pokazuje blokadę Inżyniera A ograniczoną do `PKG-EMEA`, gdy `PKG-AMER` pozostaje edytowalny (`per-policy` lub osobny ADOM). Wyjście Install Preview (GUI / JSON-RPC) dla `BR-01` renderuje dokładnie `+ edit 42` (`allow HTTPS to 10.40.10.20`) oraz zero poleceń `delete` dla interfejsów zarządzających czy routingu.',
      troubleshooting: [
        {
          symptom: 'Inżynier B otwiera Install Wizard, aby wypchnąć pilną regułę na `BR-12`, a Install Preview nieoczekiwanie zawiera usuniętego sąsiada BGP i zmienioną trasę statyczną `wan1`.',
          causes: [
            'Inżynier A wcześniej zmodyfikował `BR-12` w Device Managerze bez instalacji (`Device DB: Modified`); opcja `Install Policy Package & Device Settings` grupuje WSZYSTKIE oczekujące zmiany Device Managera na `BR-12`, nie tylko regułę Inżyniera B.',
            'Simulated evidence: różnica CLI Install Preview pokazuje linie `- config router bgp` spoza zakresu zgłoszenia Inżyniera B.'
          ],
          resolution: [
            'Natychmiast kliknij `Cancel` w Install Wizard. Sprawdź Revision Diff w Device Managerze dla `BR-12`, aby odnaleźć oczekującą zmianę Inżyniera A — cofnij/oddziel ją albo uzyskaj zgodę Inżyniera A przed uruchomieniem `Install Policy Package (only)` lub pełnej instalacji.'
          ]
        },
        {
          symptom: 'Potok CI/CD Ansible lub Terraform kończy się na FortiManagerze błędem `adom is locked by another user` w trakcie pilnej awarii.',
          causes: [
            'Administrator GUI otworzył `ADOM-CORP-76` w trybie Workspace, założył blokadę i wyszedł bez odblokowania, pozostawiając wpis w `diagnose cdb lock list` do wygaśnięcia `admin-lock-timeout`.',
            'Simulated evidence: FMG JSON-RPC zwraca błąd `-10134: Workspace lock failed`, a `diagnose cdb lock list` wykazuje aktywną sesję `admin_gui`.'
          ],
          resolution: [
            'Potwierdź z `admin_gui`, czy istnieją niezapisane zmiany; jeśli można je odrzucić lub zapisać, wykonaj commit albo `execute system admin-session kill <id>` i obuduj potoki CI/CD atomowym blokiem `lock -> commit -> finally unlock`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `Install Policy Package & Device Settings` potrafi wypchnąć zmiany, których nigdy nie dotykałeś, i jakie dwie kontrole w FortiManagerze wyłapią to przed odcięciem oddziału?',
          a: 'Bezpośrednia odpowiedź: FortiManager rozdziela Device Manager DB (trasy, interfejsy, BGP) od ADOM Policy Package DB; instalacja na urządzenie wypycha WSZYSTKIE zakolejkowane delty z OBU baz naraz, jeśli nie zawęzisz zakresu.\n\nKontrole prewencyjne: 1) sprawdź `Device Manager > Config Status` (`Modified` vs `Synchronized`) przed startem; 2) zawsze otwieraj **Install Preview** dla docelowego urządzenia i sprawdzaj każdą wygenerowaną linię CLI (`+`, `-`, `config router`, `config system interface`) — nie ufaj ślepo samemu `Policy Consistency Check`.\n\nTypowy błąd: przekonanie, że `Policy Consistency Check` weryfikuje per urządzenie usunięcia CLI czy oczekujące zmiany routingu z Device Managera.\n\nKryteria oceny: rozróżnia Device DB od Policy Package DB, zestawia Install Preview z Policy Check i wskazuje status `Modified`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica operacyjna między złamaniem blokady Workspace (`Unlock` override) a odrzuceniem sesji Workflow, i jak potoki automatyzacji powinny współdziałać z Workspace?',
          a: 'Bezpośrednia odpowiedź: siłowe odblokowanie Workspace błyskawicznie kasuje niezapisane zmiany w RAM właściciela bez śladu diff, natomiast tryb Workflow przechowuje nazwane sesje zmian, których diffy można recenzować, odrzucać lub zmieniać ich kolejność. Potoki automatyzacji muszą jawnie wywoływać lock, edycję, save/commit i unlock w bloku `try/finally`.\n\nMechanizm i przykład: w Workflow pilnuj łańcucha zależności (gdy Sesja 42 używa obiektu utworzonego w Sesji 41, odrzucenie Sesji 41 zablokuje też Sesję 42).\n\nTypowy błąd: włączenie `workspace-mode normal` bez dostosowania providerów Terraform/Ansible do cyklu lock/unlock.\n\nKryteria oceny: kontrastuje surową blokadę z audytowalnością Workflow oraz opisuje cykl automatyzacji lock/commit/unlock.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Egzekwowanie blokad Workspace i wykrywanie ukrytych zmian Device DB w Install Preview',
        objectives: [
          'Włączyć `workspace-mode workflow` i sprawdzać aktywne blokady poleceniem `diagnose cdb lock list`.',
          'Zasymulować równoległą zmianę w Device Managerze vs Policy Package i wychwycić niechcianą deltę w Install Preview.'
        ],
        steps: [
          'Włącz `workspace-mode workflow` w labowym FortiManagerze i otwórz Sesję 1 (edycja trasy statycznej `BR-01` w Device Managerze, zapisana bez instalacji).',
          'Otwórz Sesję 2, dodaj Policy Rule 55 do `PKG-EMEA` i uruchom Install Wizard dla `BR-01`.',
          'Sprawdź **Install Preview** i upewnij się, że zmiana trasy statycznej z Sesji 1 pojawia się obok Reguły 55.',
          'Wstrzyknięcie usterki: przetestuj brakujące mapowanie Normalized Interface dla `BR-01`, anuluj instalację po błędzie walidacji, cofnij niechcianą deltę Device DB i dokończ czysty podgląd oraz instalację.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-fmg-drift-revision-recovery',
    {
      title: 'Дрейф конфігурації у FortiManager і відновлення: Retrieve проти Auto-Update, ADOM Revision Revert проти Local Restore',
      designBrief: 'Узгоджуйте екстрені локальні правки на FortiGate без стирання робочих правил та обирайте точний інструмент відновлення — Retrieve/Import, ADOM Revision Revert або локальний `execute restore config` — залежно від радіусу ураження.',
      overview: 'Коли черговий інженер о 02:00 ночі заходить прямо в GUI FortiGate для додавання правила чи правки BGP, FortiManager позначає пристрій як `Modified` (`Out-of-Sync`). Розуміння тристороннього поділу між **Auto-Update** (автоматично оновлює ревізії Device DB у FMG), **Retrieve Config** (ручне стягування), **Policy Package Import** (оновлення спільної бази ADOM Policy DB), **ADOM Revision Revert** і прямим **`execute restore config`** на FortiGate рятує від найчастішої катастрофи FortiManager: сліпого запуску Re-Install, що зносить екстрений фікс, або відкату всього ADOM Revision, що перетирає затверджені зміни 20 інших філій.',
      keyConcepts: [
        {
          term: 'Auto-Update проти ручного Retrieve проти синхронізації Policy Package',
          detail: 'Типово (`auto-update enable` по FGFM) після локальної зміни на FortiGate FMG автоматично створює нову ревізію Device Manager (`R+1`), тож `Device Settings` стають `Synchronized` — ОДНАК **Policy Package Status** переходить у `Modified` (`Out-of-Sync`)! Auto-Update НІКОЛИ сам не оновлює ADOM Policy Package; без **Import Policy** чи ручного перенесення наступний накат FMG УСЕ ОДНО видалить локальне правило.'
        },
        {
          term: 'Ризик `Retrieve Config` та `Import Policy` для спільних об’єктів',
          detail: '`Retrieve Config` у Device Manager оновлює лише Device DB у FMG до стану живого FortiGate, тоді як `Import Policy` затягує живі правила в базу ADOM Policy & Objects DB — що може перезаписати або перейменувати спільні об’єкти ADOM (`CORP_WEB`), якщо адмін локально змінив наявний об’єкт замість створення нового.'
        },
        {
          term: 'Відкат ревізії ADOM Database проти ревізії окремого пристрою',
          detail: 'Відкат **ADOM Revision** повертає ВСЮ базу Policy & Objects цього ADOM (`УСІ` пакети політик і спільні об’єкти в ADOM) до старішої мітки часу, знищуючи свіжі затверджені зміни інших сайтів! Відкат **Single-Device Revision** (`Device Manager > Revision History > Revert`) відкочує лише Device DB одного пристрою — і все одно потребує Install для застосування на живому боксі.'
        },
        {
          term: 'Аварійний `execute restore config` за недоступності FMG',
          detail: 'Якщо невдалий пуш FMG обірвав FGFM TCP/541 зв’язок до віддаленого FortiGate (`status: offline` у FMG), FMG не зможе накатати відкат! Оператор має зайти на FortiGate через OOB/консоль (`execute restore config` із попереднього бекапу), а після повернення FGFM виконати `Retrieve Config` у FMG, щоб FMG не штовхнув зламану ревізію повторно.'
        }
      ],
      architectureDetails: [
        'Тристороння модель стану: Стан 1 = живий running config FortiGate (`show firewall policy`); Стан 2 = Device Manager DB у FMG (`Revision R14`); Стан 3 = ADOM Policy & Objects DB у FMG (`PKG-BRANCH-CORP v12`). Узгодження дрейфу ЗАВЖДИ починається з порівняння всіх трьох станів (`View Diff` між базою `R13`, екстреною живою правкою `R14` та `PKG-BRANCH-CORP v12`) до рішення про імпорт, ручну реплікацію або перезапис.',
        'Поверхні інспекції GUI і CLI: перевіряйте статус конфігурації пристрою (`Synchronized` vs `Modified` vs `Conflict`) і пакета (`Installed` vs `Modified`) у `Device Manager > Managed Devices`. У CLI FMG використовуйте `diagnose dvm device list`, `diagnose fgfm session-list`, а на FortiGate — `get system central-management` / `diagnose fdsm central-mgmt-status`.',
        'Чому ручна реплікація часто безпечніша за `Import Policy`: коли локально додали лише 1–2 екстрені правила фаєрвола, перегляд `Revision Diff` у Device Manager і чисте ручне додавання цих правил в ADOM Policy Package (з корпоративним неймінгом і мапінгами) значно безпечніше, ніж `Import Policy`, який здатен занести дублікати адрес або збити UUID правил у спільних пакетах.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не дозволяйте безконтрольні локальні правки `Read-Write` на керованих FMG пристроях без аварійної SOP; виставляйте `config system central-management -> set mode backup` лише там, де FMG працює суто як архів (`normal` є стандартом для активного керування). Ніколи не запускайте `ADOM Revision Revert` для виправлення помилки на одному сайті у спільному ADOM.',
        'Детермінована процедура відкату: (1) якщо на `BR-09` виявлено несанкціоновану локальну правку, відкрийте `Device Manager > Revision Diff` (`R13` проти `R14`); якщо правка зайва — запустіть `Install Policy Package` ТІЛЬКИ для `BR-09`, упевнившись у Install Preview, що видаляється лише несанкціонована дельта; (2) якщо пуш FMG відрізав `BR-09` від FGFM, відновіть `BR-09` локально через OOB/консоль (`execute restore config ...`), дочекайтеся відновлення FGFM, виконайте **Retrieve Config** у FMG для узгодження Device DB і виправте Policy Package до наступного пушу.'
      ],
      cliTitles: [
        'Режим централізованого керування та команди перевірки дрейфу на FortiGate і FortiManager',
        'Потік аварійного локального відновлення FortiGate + пост-відновлювального узгодження в FMG'
      ],
      expected: 'Simulated evidence: на `BR-09` вивід `diagnose fdsm central-mgmt-status` переходить із `Disconnected` назад у `Registered / Connected` після OOB `execute restore config`. Після запуску **Retrieve Config** у FortiManager Device Manager пристрій `BR-09` показує `Config Status: Synchronized`, тоді як `Policy Package Status` чітко сигналізує `Modified`, підсвічуючи точну дельту одного правила перед ручним узгодженням пакета.',
      troubleshooting: [
        {
          symptom: 'Черговий інженер додав екстрену Firewall Policy `91` прямо в GUI `BR-09` о 02:00. FortiManager показує Device Config `Synchronized`, тож інший інженер думає, що FMG підхопив правило, пушить інше правило о 09:00 і стирає Policy `91`!',
          causes: [
            'FMG `Auto-Update` тихо створив нову ревізію Device Manager із Policy `91` (зробивши Device Config Status `Synchronized`), але `Policy Package Status` став `Out-of-Sync` / `Modified`. Накат із ADOM Policy Package перезаписав живий фаєрвол станом ADOM без Policy `91`.',
            'Simulated evidence: `Install Log` завдання о 09:00 у FMG показує `- delete 91` у `config firewall policy`.'
          ],
          resolution: [
            'Негайно відкрийте `BR-09 > Revision History` у FMG Device Manager, перегляньте Auto-Update ревізію `R+1` до перезапису о 09:00, перенесіть точну конфігурацію Policy `91` у спільний ADOM Policy Package (або тимчасово відновіть ревізію до 09:00), перевірте `+ edit 91` в Install Preview і встановіть на `BR-09`.'
          ]
        },
        {
          symptom: 'Щоб скасувати одну помилкову правку об’єкта для `BR-05`, адмін відновлює вчорашній ADOM Revision, і 30 інших філій раптом стають `Modified` із загубленими вчорашніми змінами.',
          causes: [
            'Знімок ADOM Revision зберігає УСЮ базу Policy & Objects ADOM; його відкат скидає всі пакети політик та об’єкти для всіх пристроїв у цьому ADOM.',
            'Simulated evidence: журнал `ADOM Revisions` містить `Revert ADOM revision to Rev-18`, відкидаючи коміти Rev-19 і Rev-20 сусідніх пакетів.'
          ],
          resolution: [
            'Миттєво знайдіть останню передвідкатну ревізію ADOM (`Rev-20`) в `ADOM Revisions` (FMG зберігає історію знімків!), відновіть `Rev-20`, щоб повернути затверджений стан 30 філій, і точково внесіть компенсаційну правку виключно в пакет/об’єкт `BR-05`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому FortiManager може показувати `Config Status: Synchronized` одразу після локального редагування політики фаєрвола на FortiGate — і чому наступний Install все одно видалить це екстрене правило?',
          a: 'Пряма відповідь: бо `Auto-Update` у FortiManager підтягує локальні зміни у **Device Manager Revision DB** (роблячи Device Config Status `Synchronized`), а НЕ в **ADOM Policy & Objects Package DB** (яка переходить у `Out-of-Sync`), тож наступний накат Policy Package перезаписує FortiGate згідно з ADOM-пакетом.\n\nМеханіка і виправлення: завжди контролюйте **Policy Package Status** окремо від Device Config Status. Перегляньте Auto-Update `Revision Diff` у Device Manager, вручну відтворіть схвалене правило (або виконайте точковий `Import Policy`) в ADOM Policy Package, перевірте Install Preview і встановіть.\n\nТипова помилка: побачити `Synchronized` у Device Manager і вирішити, що FMG автоматично оновив ADOM Policy Package.\n\nКритерії оцінювання: чітко розрізняє синхронізацію Device DB через Auto-Update та володіння даними ADOM Policy Package DB.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли невдалий накат FortiManager обірвав зв’язок керування (`FGFM TCP/541`) з філіальним FortiGate, що станеться, якщо відновити локальний бекап через консоль, не оновивши FortiManager після цього?',
          a: 'Пряма відповідь: відновлення локального бекапу поверне з’єднання FGFM, після чого FortiManager побачить розбіжність контрольних сум (`Out-of-Sync`) і — щойно адмін запустить Install — знову накотить ту саму зламану конфігурацію.\n\nПорядок відновлення: 1) виконайте `execute restore config` на FortiGate через OOB/консоль; 2) дочекайтеся перепідключення `diagnose fdsm central-mgmt-status`; 3) одразу запустіть **Retrieve Config** у FMG Device Manager і виправте/відкотіть дефектне правило в ADOM Policy Package ДО наступної інсталяції.\n\nТипова помилка: виправити пристрій локально і забути стягнути/виправити проблемну дельту в базі політик FMG.\n\nКритерії оцінювання: вибудовує ланцюжок «локальний OOB restore -> перепідключення FGFM -> обов’язковий FMG Retrieve + правка Package до наступного пушу».',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Узгодження локального дрейфу (пастка `Auto-Update`) та імітація OOB Restore Sync',
        objectives: [
          'Розрізнити `Device Config Status` і `Policy Package Status` після локальної правки в GUI FortiGate.',
          'Порівняти `View Diff` у ревізії Auto-Update та узгодити її в ADOM Policy Package без колізії об’єктів.'
        ],
        steps: [
          'Переконайтеся, що `BR-09` має статус `Synchronized` із FMG (встановлено `PKG-BRANCH`).',
          'Зайдіть напряму в CLI/GUI `BR-09` і додайте Політику `91`, що дозволяє `10.90.0.0/24 -> 10.20.5.53` UDP/53.',
          'Спостерігайте, як `Auto-Update` синхронізує Device Config Status у FMG, поки `Policy Package Status` стає `Modified`. Відкрийте `Install Preview` і зафіксуйте пропозицію `delete 91`!',
          'Скасуйте Install, перегляньте `Revision Diff` і скопіюйте Політику `91` у `PKG-BRANCH`, повторно запустіть `Install Preview` із нулем видалень і виконайте чисте встановлення.'
        ]
      }
    },
    {
      title: 'Dryf konfiguracji w FortiManager i odzyskiwanie: Retrieve vs Auto-Update, ADOM Revision Revert vs Local Restore',
      designBrief: 'Uzgodnij awaryjne lokalne poprawki na FortiGate bez kasowania reguł produkcyjnych i dobierz właściwy mechanizm odzyskiwania — Retrieve/Import, ADOM Revision Revert lub lokalny `execute restore config` — według zasięgu wpływu.',
      overview: 'Gdy inżynier dyżurny o 02:00 w nocy loguje się wprost do GUI FortiGate, aby dodać regułę lub naprawić BGP, FortiManager oznacza urządzenie jako `Modified` (`Out-of-Sync`). Zrozumienie trójstronnego podziału między **Auto-Update** (który automatycznie zapisuje rewizję Device DB w FMG), **Retrieve Config** (ręczne pobranie), **Policy Package Import** (aktualizacja współdzielonej bazy ADOM Policy DB), **ADOM Revision Revert** oraz bezpośrednim **`execute restore config`** na FortiGate chroni przed najczęstszą katastrofą FMG: ślepym Re-Installem usuwającym awaryjną poprawkę albo cofnięciem rewizji całego ADOM kasującym zatwierdzone zmiany 20 innych oddziałów.',
      keyConcepts: [
        {
          term: 'Auto-Update vs ręczny Retrieve vs synchronizacja Policy Package',
          detail: 'Domyślnie (`auto-update enable` przez FGFM) po lokalnej edycji na FortiGate FMG sam tworzy nową rewizję Device Managera (`R+1`), więc `Device Settings` pokazują `Synchronized` — JEDNAK **Policy Package Status** zmienia się na `Modified` (`Out-of-Sync`)! Auto-Update NIGDY nie aktualizuje sam ADOM Policy Package; bez **Import Policy** lub ręcznego odwzorowania kolejny push FMG NADAL usunie lokalną regułę.'
        },
        {
          term: 'Ryzyko `Retrieve Config` i `Import Policy` dla wspólnych obiektów',
          detail: 'Wykonanie `Retrieve Config` w Device Managerze synchronizuje Device DB w FMG ze stanem żywego FortiGate, natomiast `Import Policy` wciąga reguły do bazy ADOM Policy & Objects DB — co może nadpisać lub zmienić nazwy wspólnych obiektów ADOM (`CORP_WEB`), jeśli lokalnie edytowano istniejący obiekt zamiast utworzyć nowy.'
        },
        {
          term: 'ADOM Database Revision Revert vs przywrócenie rewizji pojedynczego urządzenia',
          detail: 'Cofnięcie **ADOM Revision** przywraca CAŁĄ bazę Policy & Objects tego ADOM (`WSZYSTKIE` pakiety polityk i wspólne obiekty), niszcząc nowsze zatwierdzone zmiany dla innych oddziałów! Cofnięcie **rewizji urządzenia** (`Device Manager > Revision History > Revert`) cofa wyłącznie Device DB tego jednego urządzenia — i nadal wymaga zadania Install na żywym urządzeniu.'
        },
        {
          term: 'Awaryjny `execute restore config`, gdy FMG jest nieosiągalny',
          detail: 'Jeśli błędny push FMG zerwie łączność FGFM TCP/541 ze zdalnym FortiGate (`status: offline` w FMG), FMG nie wypchnie rollbacku! Operator musi zalogować się na FortiGate po OOB/konsoli (`execute restore config` z kopii sprzed zmiany), a po odzyskaniu FGFM wykonać `Retrieve Config` w FMG, aby FMG nie nadpisał ponownie uszkodzonej konfiguracji.'
        }
      ],
      architectureDetails: [
        'Trójstanowy model prawdy: Stan 1 = działający config na FortiGate (`show firewall policy`); Stan 2 = baza Device Manager DB w FMG (`Revision R14`); Stan 3 = baza ADOM Policy & Objects DB w FMG (`PKG-BRANCH-CORP v12`). Uzgadnianie dryfu ZAWSZE porównuje wszystkie trzy stany (`View Diff` między bazową `R13`, awaryjną `R14` i `PKG-BRANCH-CORP v12`) przed decyzją o imporcie, ręcznej replikacji lub nadpisaniu.',
        'Powierzchnie inspekcji GUI i CLI: sprawdzaj status konfiguracji (`Synchronized` vs `Modified` vs `Conflict`) i pakietu (`Installed` vs `Modified`) w `Device Manager > Managed Devices`. W CLI FMG badaj historię rewizji przez `diagnose dvm device list`, `diagnose fgfm session-list`, a na FortiGate przez `get system central-management` / `diagnose fdsm central-mgmt-status`.',
        'Dlaczego ręczna replikacja często wygrywa z `Import Policy`: gdy lokalnie dopisano jedynie 1–2 awaryjne reguły zapory, obejrzenie `Revision Diff` w Device Managerze i ręczne wpisanie tych reguł do ADOM Policy Package (z firmowym nazewnictwem i mapowaniami) jest znacznie bezpieczniejsze niż `Import Policy`, który bywa przyczyną duplikacji adresów lub zmiany UUID reguł we wspólnych pakietach.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie zostawiaj otwartych lokalnych zmian `Read-Write` na zarządzanych przez FMG zaporach bez udokumentowanej awaryjnej SOP; ustawiaj `config system central-management -> set mode backup` wyłącznie tam, gdzie FMG jest archiwizatorem read-only (`normal` to standard aktywnego zarządzania). Nigdy nie używaj `ADOM Revision Revert` do cofania pomyłki w jednym oddziale współdzielonego ADOM.',
        'Deterministyczna procedura wycofania: (1) w razie nieautoryzowanej edycji lokalnej na `BR-09` porównaj `Device Manager > Revision Diff` (`R13` vs `R14`); jeśli zmiana jest zbędna, uruchom `Install Policy Package` WYŁĄCZNIE dla `BR-09` po sprawdzeniu w Install Preview, że usuwana jest tylko ta delta; (2) jeśli push FMG odciął `BR-09` od FGFM, odtwórz `BR-09` lokalnie przez OOB/konsolę (`execute restore config ...`), poczekaj na połączenie FGFM, kliknij **Retrieve Config** w FMG i napraw Policy Package przed kolejnym pushem.'
      ],
      cliTitles: [
        'Tryb zarządzania centralnego i komendy inspekcji dryfu na FortiGate oraz FortiManagerze',
        'Przepływ awaryjnego lokalnego odtworzenia FortiGate + uzgodnienia z FMG po odzyskaniu'
      ],
      expected: 'Simulated evidence: na `BR-09` wynik `diagnose fdsm central-mgmt-status` zmienia się z `Disconnected` z powrotem na `Registered / Connected` po OOB `execute restore config`. Po wykonaniu **Retrieve Config** w FortiManager Device Managerze status `BR-09` wykazuje `Config Status: Synchronized`, a `Policy Package Status` wyraźnie sygnalizuje `Modified`, pokazując dokładną różnicę jednej reguły przed ręcznym uzgodnieniem.',
      troubleshooting: [
        {
          symptom: 'Dyżurny inżynier dodał awaryjną regułę `91` wprost przez GUI `BR-09` o 02:00. FortiManager pokazuje Device Config `Synchronized`, więc kolega zakłada, że FMG wchłonął regułę, robi push innej reguły o 09:00 i kasuje Policy `91`!',
          causes: [
            'FMG `Auto-Update` po cichu utworzył nową rewizję Device Managera z Policy `91` (ustawiając Device Config Status na `Synchronized`), ale `Policy Package Status` przeszedł w `Out-of-Sync` / `Modified`. Kolejny push pakietu z ADOM nadpisał zaporę stanem ADOM bez Policy `91`.',
            'Simulated evidence: `Install Log` zadania z 09:00 pokazuje `- delete 91` w `config firewall policy`.'
          ],
          resolution: [
            'Natychmiast otwórz `BR-09 > Revision History` w FMG Device Managerze, podejrzyj rewizję Auto-Update `R+1` sprzed nadpisania o 09:00, skopiuj dokładną definicję Policy `91` do wspólnego ADOM Policy Package (lub tymczasowo przywróć rewizję sprzed 09:00 w pilnym przypadku), zweryfikuj `+ edit 91` w Install Preview i zainstaluj na `BR-09`.'
          ]
        },
        {
          symptom: 'Aby cofnąć jedną błędną edycję obiektu dla `BR-05`, administrator przywraca wczorajszą rewizję ADOM, przez co 30 innych oddziałów nagle staje się `Modified` z utraconymi wczorajszymi regułami.',
          causes: [
            'Migawka ADOM Revision obejmuje CAŁĄ bazę Policy & Objects ADOM; jej przywrócenie resetuje każdy pakiet polityk i obiekt dla wszystkich urządzeń w tym ADOM.',
            'Simulated evidence: dziennik `ADOM Revisions` zapisuje `Revert ADOM revision to Rev-18`, gubiąc commity Rev-19 i Rev-20 sąsiednich pakietów.'
          ],
          resolution: [
            'Błyskawicznie wskaż najnowszą rewizję sprzed cofnięcia (`Rev-20`) w `ADOM Revisions` (FMG zachowuje historię migawek!), przywróć `Rev-20`, aby odtworzyć zatwierdzony stan 30 oddziałów, a następnie nanieś celowaną ręczną poprawkę wyłącznie na pakiet/obiekt `BR-05`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego FortiManager potrafi pokazywać `Config Status: Synchronized` zaraz po lokalnej edycji reguły zapory na FortiGate — i dlaczego kolejny Install nadal skasuje tę awaryjną regułę?',
          a: 'Bezpośrednia odpowiedź: ponieważ `Auto-Update` w FortiManagerze pobiera lokalne zmiany do **Device Manager Revision DB** (ustawiając Device Config Status jako `Synchronized`), a NIE do **ADOM Policy & Objects Package DB** (która staje się `Out-of-Sync`), więc następna instalacja pakietu nadpisze zaporę zawartością pakietu ADOM.\n\nMechanizm i naprawa: zawsze sprawdzaj **Policy Package Status** osobno od Device Config Status. Obejrzyj `Revision Diff` Auto-Update w Device Managerze, odtwórz ręcznie zatwierdzoną regułę (lub użyj ograniczonego `Import Policy`) w pakiecie ADOM, zweryfikuj Install Preview i wyślij.\n\nTypowy błąd: zauważenie `Synchronized` w Device Managerze i założenie, że FMG automatycznie zaimportował regułę do ADOM Policy Package.\n\nKryteria oceny: wyraźnie oddziela synchronizację Device DB przez Auto-Update od własności danych w ADOM Policy Package DB.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy zły push z FortiManagera zerwie połączenie zarządzające (`FGFM TCP/541`) z oddziałowym FortiGate, co się stanie, jeśli wgrasz lokalny backup przez konsolę bez późniejszej aktualizacji FortiManagera?',
          a: 'Bezpośrednia odpowiedź: wgranie lokalnego backupu przywróci tunel FGFM, po czym FortiManager wykryje niezgodność sum kontrolnych (`Out-of-Sync`) i — gdy administrator kliknie Install — ponownie wypchnie tę samą zepsutą konfigurację.\n\nSekwencja odzyskiwania: 1) wykonaj `execute restore config` na FortiGate przez OOB/konsolę; 2) poczekaj na ponowne połączenie w `diagnose fdsm central-mgmt-status`; 3) natychmiast wykonaj **Retrieve Config** w FMG Device Managerze i napraw/cofnij wadliwą regułę w ADOM Policy Package PRZED kolejnym pushem.\n\nTypowy błąd: naprawa urządzenia lokalnie i zapomnienie o pobraniu/skorygowaniu toksycznej delty w bazie polityk FMG.\n\nKryteria oceny: łączy lokalny OOB restore -> powrót FGFM -> obowiązkowy FMG Retrieve + poprawę Package przed kolejną instalacją.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uzgadnianie lokalnego dryfu (pułapka `Auto-Update`) i symulacja synchronizacji OOB Restore',
        objectives: [
          'Rozróżnić `Device Config Status` oraz `Policy Package Status` po lokalnej zmianie w GUI FortiGate.',
          'Porównać `View Diff` w rewizji Auto-Update i zsynchronizować go z pakietem ADOM bez kolizji obiektów.'
        ],
        steps: [
          'Upewnij się, że `BR-09` ma status `Synchronized` z FMG (zainstalowany `PKG-BRANCH`).',
          'Zaloguj się bezpośrednio do CLI/GUI `BR-09` i dodaj Politykę `91` dopuszczającą `10.90.0.0/24 -> 10.20.5.53` UDP/53.',
          'Zaobserwuj, jak FMG `Auto-Update` synchronizuje Device Config Status, gdy `Policy Package Status` staje się `Modified`. Sprawdź w `Install Preview` propozycję `delete 91`!',
          'Anuluj Install, użyj `Revision Diff` do przepisania Polityki `91` do `PKG-BRANCH`, powtórz `Install Preview` bez usunięć i przeprowadź czystą instalację.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-faz-ingestion-retention-sizing',
    {
      title: 'Розрахунок обсягу прийому логів FortiAnalyzer 7.6, криві Analytics проти Archive та черги OFTPS після збоїв WAN',
      designBrief: 'Розраховуйте сховище Analytics (SQL) та Archive у FortiAnalyzer окремо по ADOM, запобігайте вичерпанню RAID/квот балакучими фаєрволами і керуйте локальним буфером `miglogd` проти сплесків прийому `oftpd` після збоїв WAN.',
      overview: 'Збої сховища FortiAnalyzer рідко стаються через відмову дисків; зазвичай вони виникають, коли інженери рахують диски за маркетинговим середнім без розділення **Analytics (індексований SQL)** та **Archive (стиснуті плоскі логи)**, залишають один балакучий ADOM без квоти або не враховують, як локальна черга `miglogd` на FortiGate заливає демон `oftpd` у FortiAnalyzer, коли 100 філій одночасно відновлюються після регіонального обриву WAN.',
      keyConcepts: [
        {
          term: 'Поділ сховища: Analytics (індексований SQL) проти Archive (стиснутий)',
          detail: 'Archive-логи лежать на диску в стислому вигляді (часто 5:1–10:1 залежно від типу логу) для довгострокового комплаєнсу (180–365 днів), тоді як Analytics розбираються в індексовані SQL-таблиці (зазвичай у 1.5–3 рази більші за стислий сирий архів!) для миттєвих запитів Log View та FortiView (типово 30–60 днів). Виставлення 365 днів для обох роздуває диск і SQL IOPS у рази.'
        },
        {
          term: 'Дискові квоти ADOM і політики витіснення High-Watermark',
          detail: 'У `System Settings > Storage Info` / `ADOM Log Storage Policy` задавайте чіткі гігабайтні квоти на кожен ADOM та окремі пропорції Analytics/Archive (`analytics-max-days`, `archive-max-days`, `disk-space`). Коли ADOM доходить до порогу очищення (типово 80–90%), FortiAnalyzer тре найстаріші логи FIFO — без ізольованих квот один фаєрвол із логуванням `accept` кожного DNS-пакета зітре аудит безпеки іншого тенанта.'
        },
        {
          term: 'Буферизація `miglogd` на FortiGate і пост-аварійний сплеск OFTPS',
          detail: 'Коли WAN-лінк до FortiAnalyzer падає, FortiGate із локальним SSD/флешем (`log-disk enable` + `upload-option store-and-upload` або `realtime`) складують невідправлені логи в черзі `/var/log`. Коли WAN піднімається, усі 100 філій одночасно вистрілюють буфер по OFTP (TCP/514 TLS) в `oftpd` FortiAnalyzer, різко навантажуючи дисковий I/O і чергу вставки SQL (`sqlplugind`).'
        },
        {
          term: 'Затримка вставки SQL проти пропускної здатності прийому (Logs/Sec і GB/Day)',
          detail: 'Пікові логи-на-секунду (LPS) під час DDoS/сканування чи повернення WAN здатні перевантажити SQL-індексацію (`sqlplugind`) навіть за напівпорожнього диска. Розрізняйте **швидкість прийому транспортом (`oftpd`)** і **чергу індексації SQL (`diagnose sql status sqlplugind`)**.'
        }
      ],
      architectureDetails: [
        'Формула ємності та адресація: 80 філій сумарно генерують 18 GB/день сирих логів (виміряно через `diagnose log device` на FAZ `10.250.5.21`). Вимога: 30 днів швидкої SQL Analytics + 180 днів Archive + 25% запасу росту/сплеску + накладні витрати RAID-6/10. Слід під Analytics: 18 GB * 30 * 1.8 (коефіцієнт розширення SQL-індексу — перевіряйте фактично спостережуване співвідношення у `System Settings > Storage`) = ~972 GB; слід під Archive (стиснення ~0.25x від сирого або фактичні GB/день): перед купівлею дисків перевіряйте реальні байти `Data` проти `Archive` у FAZ Storage Info, ніколи не вгадуйте!',
        'Поверхні інспекції GUI і CLI: на FortiAnalyzer дивіться споживання диска по пристроях/ADOM, найстаріші дати Analytics/Archive та RAID через `get system status`, `diagnose system raid status`, `diagnose log device`, `diagnose test application oftpd 3` і `diagnose sql status sqlplugind`. На FortiGate перевіряйте `diagnose test application miglogd 4` та `diagnose log fortianalyzer queue`.',
        'Приглушення шумних логів на рівні політик: перед докупівлею терабайтів FAZ проведіть аудит топ-генераторів (`diagnose log device`, сортований за MB/день): переведення внутрішніх дозволяючих правил DNS/NTP з `set logtraffic all` на `set logtraffic utm` (чи вимкнення `logtraffic-start` там, де це не потрібно) часто ріже сирий потік на 40–60% без втрати видимості інцидентів безпеки.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не розширюйте вікно Analytics заднім числом (`Rebuilding SQL DB`) на навантаженому продакшен-FAZ у робочі години — `sql-rebuild` забиває дискові IOPS і здатний затримати SOC-алерти на години. Завжди тримайте >=15–20% нерозподіленого системного резерву в пулі дисків FAZ.',
        'Детермінований відкат і локалізація переповнення: (1) якщо один шумний фаєрвол забиває диск FAZ або SQL-чергу під час атаки, тимчасово переведіть його шумне `traffic`-правило на `set logtraffic utm` або зменште в `ADOM Storage Policy` дні Analytics (`30 -> 14`), не чіпаючи Archive (`180`); (2) якщо `oftpd` завис після масового повернення філій, спершу перевірте `diagnose sql status sqlplugind` перед розглядом `diagnose test application oftpd 99` (м’який рестарт OFTP-з’єднань).'
      ],
      cliTitles: [
        'Політика збереження логів ADOM у FortiAnalyzer 7.6, ізоляція квот і черга FortiGate',
        'Діагностика прийому FortiAnalyzer, відставання SQL, стану RAID і буфера FortiGate'
      ],
      expected: 'Simulated evidence: `diagnose log device` показує прийом від `BR-01` на рівні `0.35 GB/day`, `Analytics oldest: 30 days`, `Archive oldest: 180 days`. `diagnose test application oftpd 3` відображає всі 80 FortiGate у стані `Connected` поверх TLS, а `diagnose sql status sqlplugind` показує `queue: 0` (нульова черга SQL-вставки). На FortiGate після відновлення WAN `diagnose test application miglogd 4` фіксує спорожнення дискової черги до `0 pending`.',
      troubleshooting: [
        {
          symptom: 'Аудитор комплаєнсу просить звіт Log View за 90 днів, але FortiAnalyzer повертає нуль рядків старше 30-го дня, хоча `System Settings > Storage` показує 180 днів збережених логів.',
          causes: [
            'Політика сховища ADOM тримає Analytics (SQL-індексовані, доступні напряму у Log View) лише 30 днів, тоді як Дні 31–180 стиснуті виключно в Archive-сховищі.',
            'Simulated evidence: `diagnose log device` підтверджує `Analytics range: 30 days`, `Archive range: 180 days`.'
          ],
          resolution: [
            'Не розширюйте Analytics наосліп у продакшені без запасу диска; натомість вивантажте/імпортуйте конкретний стиснутий період Archive для потрібного пристрою (`Log View > Log Browse > Download/Import` або у виділеному аналітичному ADOM/VM) та масштабуйте дні Analytics лише після розширення сховища.'
          ]
        },
        {
          symptom: 'Після 4-годинного регіонального падіння MPLS на 40 філіях WAN чисто відновився, проте дашборди FortiAnalyzer FortiView та SOC-алерти відстають від реального часу на 50 хвилин.',
          causes: [
            'Усі 40 філій накопичили логи локально в дисковій черзі `miglogd` та одночасно вилили 4-годинний буфер в `oftpd`, створивши багатомільйонну чергу SQL-вставки у `sqlplugind`.',
            'Simulated evidence: `diagnose test application oftpd 3` показує високий RX, поки `diagnose sql status sqlplugind` відображає величезну чергу очікування.'
          ],
          resolution: [
            'Перевірте, що Disk IOPS і CPU (`diagnose system top` / `diagnose system raid status`) у нормі й дайте `sqlplugind` розгребти чергу без перезавантаження FAZ (яке скидає буфери в RAM!). Надалі переведіть балакучі правила `logtraffic all` на `utm` і лімітуйте швидкість дозаливання, де підтримується.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому розрахунок сховища FortiAnalyzer за простою формулою "10 GB/день * 180 днів = 1.8 TB" провалюється в продакшені, і які три фактори треба рахувати окремо?',
          a: 'Пряма відповідь: Analytics (SQL-індексований) і Archive (стиснутий) мають зовсім різні коефіцієнти розширення/стиснення, вимоги до дискових IOPS та вікна зберігання — плюс потрібно закладати ізоляційні квоти ADOM і запас на RAID та піки.\n\nСтруктура розрахунку: 1) виміряйте обсяг Analytics GB/день (індексований SQL суттєво розширює стиснуті логи) для інтерактивного вікна (30–60 днів); 2) окремо порахуйте стиснутий Archive GB/день для довгострокового аудиту (180–365 днів); 3) додайте 20–30% буфера під сплески/ріст і перевірте корисний об’єм RAID-6/10 та стійкий LPS IOPS.\n\nТипова помилка: застосовувати коефіцієнт стиснення Archive до таблиць пошуку Analytics SQL.\n\nКритерії оцінювання: розділяє Analytics SQL і стиснутий Archive, враховує сплески LPS/IOPS і вимагає квотування ADOM.',
          difficulty: 'Principal'
        },
        {
          q: 'Куди діваються логи FortiGate під час збою WAN до FortiAnalyzer, і як після відновлення зв’язку відрізнити проблему транспорту OFTP від черги SQL-індексації?',
          a: 'Пряма відповідь: FortiGate із локальним диском буферизують невідправлені логи в `miglogd` (`store-and-upload` / черга `realtime`); після відновлення звірте `diagnose test application oftpd 3` (прийом по мережі) із `diagnose sql status sqlplugind` (черга запису в SQL).\n\nДіагностика: якщо `oftpd 3` показує активні TLS/TCP-514 з’єднання та прийом пакетів, але графіки порожні — `oftpd` справний, а `sqlplugind` наздоганяє пост-аварійний сплеск. Якщо `oftpd 3` показує пристрій відключеним — шукайте причину в `miglogd 4`, сертифікатах або NAT на FortiGate.\n\nТипова помилка: перезапускати `oftpd` (`oftpd 99`), коли вузьким місцем насправді є SQL-вставка у `sqlplugind`.\n\nКритерії оцінювання: вибудовує ланцюжок `miglogd` буфер -> прийом `oftpd` -> SQL-індексація `sqlplugind` з точними командами.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: моделювання квот зберігання ADOM і трасування ланцюжка `miglogd` -> `oftpd` -> `sqlplugind`',
        objectives: [
          'Налаштувати роздільне збереження Analytics (30d) і Archive (180d) та жорстку квоту `disk-space` на ADOM.',
          'Зімітувати втрату зв’язку з FortiAnalyzer і простежити злив локального буфера `miglogd` у `oftpd`.'
        ],
        steps: [
          'Застосуйте `config system log-storage policy` у FAZ ADOM із 30-денним Analytics, 180-денним Archive та явною квотою `disk-space`.',
          'Перевірте живу OFTP-сесію через `diagnose test application oftpd 3` та `execute log fortianalyzer test-connectivity`.',
          'Ін’єкція збою: тимчасово заблокуйте TCP/514 у бік FAZ, згенеруйте 200 тестових UTM/traffic подій на FortiGate й простежте ріст локального буфера у `diagnose test application miglogd 4`.',
          'Зніміть блокування TCP/514, дочекайтеся обнулення черги `miglogd` і підтвердьте обробку через `diagnose sql status sqlplugind` + `diagnose log device`.'
        ]
      }
    },
    {
      title: 'Wymiarowanie napływu logów FortiAnalyzer 7.6, krzywe Analytics vs Archive i kolejkowanie OFTPS po awariach WAN',
      designBrief: 'Wymiaruj oddzielnie przestrzeń Analytics (SQL) i Archive na ADOM w FortiAnalyzerze, chroń RAID/limity dyskowe przed hałaśliwymi zaporami oraz opanuj buforowanie `miglogd` kontra skoki napływu `oftpd` po powrocie WAN.',
      overview: 'Braki miejsca w FortiAnalyzerze rzadko wynikają ze zwykłej awarii dysku — pojawiają się, gdy inżynierowie szacują pojemność ze średnich marketingowych zamiast rozdzielić **Analytics (indeksowany SQL)** od **Archive (skompresowane logi)**, zostawiają jeden głośny ADOM bez limitu albo pomijają to, jak lokalne kolejkowanie `miglogd` na FortiGate zalewa demona `oftpd`, gdy 100 oddziałów podnosi się jednocześnie po awarii WAN.',
      keyConcepts: [
        {
          term: 'Podział pamięci: Analytics (indeksowany SQL) vs Archive (skompresowany)',
          detail: 'Logi Archive leżą na dysku skompresowane (często 5:1–10:1 zależnie od typu) do długiego audytu (180–365 dni), podczas gdy Analytics trafia do indeksowanych tabel SQL (typowo 1.5–3x większych niż surowy skompresowany log!) dla błyskawicznych zapytań Log View i FortiView (typowo 30–60 dni). Ustawienie 365 dni dla obu mnoży wymagania dyskowe oraz SQL IOPS.'
        },
        {
          term: 'Limity dyskowe ADOM i polityki czyszczenia High-Watermark',
          detail: 'W `System Settings > Storage Info` / `ADOM Log Storage Policy` ustawiaj jawne limity GB per ADOM oraz osobne okna Analytics/Archive (`analytics-max-days`, `archive-max-days`, `disk-space`). Gdy ADOM osiągnie próg czyszczenia (zwykle 80–90%), FortiAnalyzer kasuje najstarsze logi FIFO — bez izolacji limitów jedna zapora logująca `accept` na każdym DNS wypchnie ślad audytowy sąsiedniego dzierżawcy.'
        },
        {
          term: 'Buforowanie `miglogd` na FortiGate i wybuch OFTPS po awarii WAN',
          detail: 'Gdy łącze WAN do FortiAnalyzera pada, urządzenia FortiGate z lokalnym SSD/flash (`log-disk enable` + `upload-option store-and-upload` lub `realtime`) buforują niewysłane logi w kolejce `/var/log`. Po powrocie WAN wszystkie 100 oddziałów naraz wysyła zaległy bufor po OFTP (TCP/514 TLS) do `oftpd`, gwałtownie obciążając dysk i kolejkę zapisu SQL (`sqlplugind`).'
        },
        {
          term: 'Opóźnienie wstawiania SQL vs przepustowość odbioru (Logs/Sec i GB/Day)',
          detail: 'Szczytowe liczby logów na sekundę (LPS) przy DDoS/skanowaniu lub powrocie WAN potrafią zablokować indeksowanie SQL (`sqlplugind`) nawet przy wolnych terabajtach na dysku. Oddziel **tempo odbioru transportu (`oftpd`)** od **kolejki indeksowania SQL (`diagnose sql status sqlplugind`)**.'
        }
      ],
      architectureDetails: [
        'Formuła pojemności i adresacja: 80 oddziałów generuje łącznie 18 GB/dzień surowych logów (zmierzone przez `diagnose log device` na FAZ `10.250.5.21`). Wymóg: 30 dni szybkiego Analytics SQL + 180 dni Archive + 25% zapasu na wzrost/piki + narzut RAID-6/10. Przestrzeń Analytics: 18 GB * 30 * 1.8 (współczynnik puchnięcia indeksu SQL — sprawdzaj realny stosunek w `System Settings > Storage`) = ~972 GB; Archive (kompresja ~0.25x surowych lub zmierzone GB/dzień): przed zakupem dysków mierz rzeczywiste bajty `Data` vs `Archive` w Storage Info, nigdy nie zgaduj!',
        'Powierzchnie inspekcji GUI i CLI: sprawdzaj zużycie per urządzenie/ADOM, najstarsze dostępne daty Analytics/Archive i kondycję RAID przez `get system status`, `diagnose system raid status`, `diagnose log device`, `diagnose test application oftpd 3` i `diagnose sql status sqlplugind`. Na FortiGate kontroluj `diagnose test application miglogd 4` oraz `diagnose log fortianalyzer queue`.',
        'Wyciszanie hałaśliwych logów na warstwie polityk: przed dokupowaniem terabajtów do FAZ posortuj największych generatorów (`diagnose log device` wg MB/dzień): przestawienie wewnętrznych reguł DNS/NTP z `set logtraffic all` na `set logtraffic utm` (lub wyłączenie `logtraffic-start` tam, gdzie zbędne) często tnie wolumen o 40–60% bez utraty zdarzeń bezpieczeństwa.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie wydłużaj wstecznie okna retencji Analytics (`Rebuilding SQL DB`) na zajętym produkcyjnym FAZ w godzinach pracy — `sql-rebuild` wysyca dyskowe IOPS i potrafi opóźniać alertowanie SOC o godziny. Utrzymuj minimum 15–20% niealokowanej rezerwy systemowej w puli dysków FAZ.',
        'Deterministyczna procedura wycofania i opanowania nasycenia: (1) jeśli jeden hałaśliwy FortiGate zatyka dysk FAZ lub kolejkę SQL w czasie incydentu, tymczasowo przełącz jego głośną regułę na `set logtraffic utm` lub ogranicz w `ADOM Storage Policy` dni Analytics (`30 -> 14`), chroniąc Archive (`180`); (2) jeśli `oftpd` zawiesił się po ogromnym wybuchu po awarii WAN, najpierw zweryfikuj `diagnose sql status sqlplugind` zanim sięgniesz po `diagnose test application oftpd 99`.'
      ],
      cliTitles: [
        'Polityka retencji ADOM w FortiAnalyzer 7.6, izolacja limitów i kolejka FortiGate',
        'Diagnostyka odbioru FortiAnalyzer, opóźnień SQL, stanu RAID i bufora FortiGate'
      ],
      expected: 'Simulated evidence: `diagnose log device` raportuje `BR-01` dostarczającego `0.35 GB/day`, `Analytics oldest: 30 days`, `Archive oldest: 180 days`. `diagnose test application oftpd 3` pokazuje wszystkie 80 FortiGate `Connected` po TLS, a `diagnose sql status sqlplugind` wykazuje `queue: 0` (brak zaległości SQL). Na FortiGate po powrocie WAN `diagnose test application miglogd 4` pokazuje opróżnianie bufora dyskowego do `0 pending`.',
      troubleshooting: [
        {
          symptom: 'Audytor zgodności prosi o raport ruchu z 90 dni w Log View, a FortiAnalyzer zwraca zero wierszy powyżej 30. dnia mimo 180 dni wykazanych w `System Settings > Storage`.',
          causes: [
            'Polityka retencji ADOM przechowuje Analytics (indeksowane SQL, przeszukiwane wprost w Log View) przez 30 dni, kompresując dni 31–180 wyłącznie w przestrzeni Archive.',
            'Simulated evidence: `diagnose log device` potwierdza `Analytics range: 30 days`, `Archive range: 180 days`.'
          ],
          resolution: [
            'Nie powiększaj w ciemno Analytics na produkcji bez wolnej przestrzeni; zamiast tego pobierz/zaimportuj konkretne skompresowane okno Archive dla żądanego urządzenia (`Log View > Log Browse > Download/Import` lub na dedykowanym ADOM/VM analitycznym) i zwiększ dni Analytics dopiero po rozbudowie dysków.'
          ]
        },
        {
          symptom: 'Po 4-godzinnym regionalnym wyłączeniu MPLS na 40 oddziałach WAN wraca czysto, ale wykresy FortiAnalyzer FortiView i alerty SOC opóźniają się o 50 minut względem czasu rzeczywistego.',
          causes: [
            'Wszystkie 40 oddziałów buforowało logi lokalnie w kolejkach dyskowych `miglogd` i zrzuciło 4 godziny zaległego ruchu jednocześnie do `oftpd`, tworząc wielomilionową kolejkę wstawień SQL w `sqlplugind`.',
            'Simulated evidence: `diagnose test application oftpd 3` notuje wysoki odbiór RX przy ogromnej kolejce w `diagnose sql status sqlplugind`.'
          ],
          resolution: [
            'Zweryfikuj, czy Disk IOPS i CPU (`diagnose system top` / `diagnose system raid status`) są zdrowe i pozwól `sqlplugind` opróżnić kolejkę bez restartu FAZ (co kasuje bufory z pamięci!). Długofalowo przestaw głośne reguły `logtraffic all` na `utm` oraz ogranicz pasmo nadrabiania wysyłki tam, gdzie jest wspierane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wymiarowanie FortiAnalyzera prostym równaniem "10 GB/dzień * 180 dni = 1.8 TB" zawodzi produkcyjnie, i jakie trzy składowe musisz policzyć osobno?',
          a: 'Bezpośrednia odpowiedź: Analytics (indeksowany SQL) i Archive (skompresowany) mają zupełnie różne współczynniki rozmiaru na dysku, wymagania IOPS oraz okna retencji — ponadto musisz uwzględnić izolowane limity ADOM oraz rezerwę na RAID i szczyty LPS.\n\nRozbicie kalkulacji: 1) policz Analytics GB/dzień (indeks SQL znacznie powiększa skompresowane logi) dla okna interaktywnego (30–60 dni); 2) osobno wylicz skompresowany Archive GB/dzień dla retencji prawnej (180–365 dni); 3) dodaj 20–30% zapasu na wzrost/piki i zweryfikuj użyteczne TB RAID-6/10 oraz podtrzymywalny zapis LPS IOPS.\n\nTypowy błąd: stosowanie współczynnika kompresji Archive do tabel wyszukiwania Analytics SQL.\n\nKryteria oceny: rozdziela Analytics SQL od skompresowanego Archive, uwzględnia piki LPS/IOPS oraz izolację limitów ADOM.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdzie trafiają logi FortiGate podczas awarii WAN do FortiAnalyzera, i jak po powrocie łączności odróżnić błąd transportu OFTP od zatoru indeksowania SQL?',
          a: 'Bezpośrednia odpowiedź: urządzenia FortiGate z lokalnym dyskiem buforują niewysłane logi w kolejce `miglogd` (`store-and-upload` / `realtime`); po powrocie łącza porównaj `diagnose test application oftpd 3` (odbiór sieciowy) z `diagnose sql status sqlplugind` (kolejka zapisu do SQL).\n\nDiagnostyka: jeśli `oftpd 3` widzi aktywne połączenia TCP/514 TLS i rosnącą liczbę odebranych pakietów, podczas gdy raporty stoją w miejscu, to `oftpd` działa poprawnie, a `sqlplugind` nadrabia zator wstawiania SQL. Jeśli `oftpd 3` pokazuje urządzenie rozłączone, diagnozuj `miglogd 4`, certyfikaty lub NAT na FortiGate.\n\nTypowy błąd: restartowanie `oftpd` (`oftpd 99`), gdy wąskim gardłem jest indeksowanie w `sqlplugind`.\n\nKryteria oceny: łączy bufor `miglogd` -> odbiór `oftpd` -> indeksowanie SQL `sqlplugind` z dokładnymi poleceniami CLI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Modelowanie limitów ADOM i śledzenie potoku `miglogd` -> `oftpd` -> `sqlplugind`',
        objectives: [
          'Skonfigurować oddzielną retencję Analytics (30d) vs Archive (180d) oraz sztywny limit `disk-space` na ADOM.',
          'Zasymulować przerwę w łączności z FortiAnalyzerem i prześledzić spływ lokalnego bufora `miglogd` do `oftpd`.'
        ],
        steps: [
          'Skonfiguruj `config system log-storage policy` na ADOM FAZ z 30 dniami Analytics, 180 dniami Archive i jawnym limitem `disk-space`.',
          'Zweryfikuj żywą sesję OFTP poleceniami `diagnose test application oftpd 3` oraz `execute log fortianalyzer test-connectivity`.',
          'Wstrzyknięcie awarii: zablokuj tymczasowo TCP/514 w stronę FAZ, wygeneruj 200 syntetycznych zdarzeń UTM/traffic na FortiGate i obserwuj przyrost kolejki dyskowej przez `diagnose test application miglogd 4`.',
          'Usuń blokadę TCP/514, obserwuj opróżnienie `miglogd` do `0` i potwierdź przetworzenie w `diagnose sql status sqlplugind` + `diagnose log device`.'
        ]
      }
    }
  );

  regTopic(
    'forti-b3-faz-event-handlers-siem-soc',
    {
      title: 'SOC Event Handlers у FortiAnalyzer 7.6, фільтри кореляції, Playbooks і пересилання SIEM Syslog/CEF',
      designBrief: 'Проєктуйте стійкі до шуму SOC Event Handlers і автоматичні webhook Playbooks у FortiAnalyzer, будуючи надійний транспорт TCP/TLS (`logfwd`) у Microsoft Sentinel або Splunk SIEM.',
      overview: 'Збирання гігабайтів телеметрії FortiGate у FortiAnalyzer не дає користі безпеці, якщо SOC-аналітики тонуть у незгрупованих одиничних алертах або гублять логи дорогою до SIEM. FortiAnalyzer 7.6 поєднує кореляцію Event Handler (Basic Filter та Data Selector SQL із `group-by` агрегацією й придушенням шуму), конектори FortiSoC Playbook (автоматичні Slack/Teams/Webhook або карантин IP на FortiGate через FAZ) і вихідний `config system log-forward` (`syslog` / `cef` поверх надійного TCP/TLS). Вміння діагностувати втрати конвеєра `logfwd` гарантує передбачуваний SOC MTTD/MTTR.',
      keyConcepts: [
        {
          term: 'Типи Event Handler: Basic Filter проти Correlation (Data Selector)',
          detail: 'Basic Event Handlers збігаються за атрибутами одного логу (`logid==0100032001` або `severity>=high`) і групуються через `Group By` (`srcip`, `devid`) у ковзному вікні (`threshold` подій за `N` хвилин), щоб приглушити шторм алертів. Correlation Handlers зв’язують багатоетапні патерни (наприклад, невдалі адмін-логіни перед успішним входом із нової країни за 10 хвилин).'
        },
        {
          term: 'Тригери FortiSoC Playbook і запобіжники',
          detail: 'Playbooks прив’язуються до тригерів Event Handler (`ON_EVENT`) для збагачення IOC, створення тікетів або виклику конектора FortiGate Quarantine. Завжди додавайте **дедуплікацію**, **винятки allowlist** (jump-хости керування / шлюзи NAT) та **ручне підтвердження** на автоматичні блоки, щоб сканер уразливостей випадково не заблокував ваш FortiManager чи Core-маршрутизатор.'
        },
        {
          term: 'Надійне пересилання в SIEM (`config system log-forward`)',
          detail: 'Параметри `set fwd-server-type syslog` (або `cef`), `set fwd-reliable enable` (переводить UDP/514 на надійний TCP/TLS), `set fwd-max-delay realtime` і `set fwd-log-source-ip original_ip` проти `faz_ip` визначають, як колектори Splunk/Sentinel бачать джерело — `original_ip` зберігає IP філії за відсутності міжмережевого uRPF/NAT, а `faz_ip` уникає відкидання через anti-spoofing на маршрутизованих фаєрволах.'
        },
        {
          term: 'Фільтрація потоку пересилання (контроль вартості інжестії SIEM)',
          detail: 'Пересилання 100% `traffic`-логів у Sentinel/Splunk роздуває вартість ліцензії SIEM у рази. Застосовуйте `log-filter` у `config system log-forward`, щоб стрімити в SIEM лише `utm` (IPS/AV/Web/App), `event` (admin/HA/VPN/SD-WAN) і критичні `anomaly`, тримаючи масові `traffic`-логи в пошуку всередині FortiAnalyzer.'
        }
      ],
      architectureDetails: [
        'Топологія та конвеєр даних: філіальні FortiGate -> OFTP TLS (`TCP/514`) -> FortiAnalyzer `10.250.5.21` (`oftpd` -> Analytics DB `sqlplugind` + вихідна черга `logfwd`) -> (1) FortiSoC Event Handler `SOC-BRUTE-FORCE-ADMIN` запускає Playbook webhook (`https://soar.example.invalid/webhook`); (2) профіль `log-forward` `SIEM-SPLUNK-TLS` стрімить відфільтровані `utm` + `event` у форматі CEF/Syslog поверх надійного TCP (`port 6514`) до колектора SIEM `10.250.30.50`.',
        'Поверхні інспекції GUI і CLI: керуйте Event Handlers та Playbooks у `Incidents & Events > Event Monitor > Event Handler List` і `SOAR > Playbooks`. Інспектуйте налаштування пересилання SIEM і метрики черги демона у CLI FAZ через `get system log-forward`, `diagnose test application logfwd 2` (статистика), `diagnose test application logfwd 3` (стан підключення), `diagnose test application logfwd 4` (фільтри) та `diagnose test application logfwd 7`.',
        'Пастка спуфінгу `original_ip` (`fwd-log-source-ip`): коли вибрано `set fwd-log-source-ip original_ip`, FortiAnalyzer підставляє у вихідний пакет IP віддаленого філіального FortiGate (`10.101.0.1`)! Будь-який stateful фаєрвол чи перевірка uRPF між FAZ (`10.250.5.21`) і SIEM-колектором (`10.250.30.50`) миттєво відкидає такий пакет як підроблений — крізь маршрутизовані межі завжди вмикайте `set fwd-log-source-ip faz_ip` (ідентифікація філії все одно лишається у полях `devname`/`devid` усередині самого логу).',
        'Передумови та застереження щодо операційних ризиків: ніколи не прив’язуйте неприглушений Event Handler без `Group By` (`srcip`, `devid`) + `Notification Suppression` до автоматичного Playbook-карантину — гучний скан вразливостей засипле FortiGate тисячами API-викликів бану. Завжди спершу обкатуйте фільтри SIEM у тестовому ADOM або на неблокуючому webhook-стенді.',
        'Детермінована процедура відкату: (1) якщо Event Handler або Playbook дає хибні карантини, миттєво вимкніть Playbook (`SOAR > Playbooks > Disable`) та Event Handler, а потім очистьте хибні бани на FortiGate (`diagnose user banned-ip clear`); (2) якщо `logfwd` перевантажує SIEM чи забиває буфери FAZ, перемкніть `config system log-forward -> edit 1 -> set mode disable` (або звузьте `log-filter` виключно до `event` + `utm`) і переконайтеся, що `diagnose test application logfwd 3` чисто звільнився.'
      ],
      cliTitles: [
        'Надійне Syslog/CEF пересилання SIEM у FortiAnalyzer 7.6 із фільтрами обсягу',
        'Фільтр Event Handler, перевірка демона `logfwd` та детермінований відкат'
      ],
      expected: 'Simulated evidence: `diagnose test application logfwd 3` показує `SIEM-SPLUNK-COLLECTOR (10.250.30.50:6514)` у стані `Connected (TLS/reliable)`, `logfwd 2` відображає зростання `sent` згідно з фільтром `utm`/`event` при нулі переповнень `dropped`, а Event Handler генерує один згрупований алерт на `srcip` після 5 невдалих входів замість 50 окремих тікетів.',
      troubleshooting: [
        {
          symptom: 'SIEM (`10.250.30.50`) не отримує жодної syslog-події від FortiAnalyzer, хоча `get system log-forward` увімкнений і GUI Log View FAZ показує тисячі живих логів.',
          causes: [
            'Виставлено `fwd-log-source-ip original_ip` (UDP режим) крізь маршрутизований фаєрвол ядра з увімкненим RPF/anti-spoofing, який дропає кожен пакет з IP віддалених філій.',
            'АБО `fwd-reliable enable` / TLS-порт `6514` заблоковані проміжним фаєрволом чи впала перевірка TLS-сертифіката.',
            'Simulated evidence: `diagnose test application logfwd 3` виводить `Connecting / Disconnected`, а `logfwd 2` фіксує ріст `queue_drop` або `retry`.'
          ],
          resolution: [
            'Установіть `set fwd-log-source-ip faz_ip` і перевірте доступність TCP/6514 із CLI FAZ (`execute ping 10.250.30.50`, `diagnose sniffer` на інтерфейсі FAZ) та налаштування TLS на колекторі SIEM.'
          ]
        },
        {
          symptom: 'Автоматичний SOAR Playbook, підв’язаний до `SOC-IPS-HIGH` Event Handler, під час планового аудиту банить корпоративний сканер пентесту й основний jump-хост керування.',
          causes: [
            'В Event Handler бракувало фільтра виключень (`srcip != <bastion/scanner>`), а Playbook запускав авто-бан IP на FortiGate (`banned-ip`) без кроку підтвердження аналітиком.',
            'Simulated evidence: `diagnose user banned-ip list` на FortiGate містить `10.250.10.20` (`cause: FortiAnalyzer-Playbook`).'
          ],
          resolution: [
            'Негайно призупиніть автоматичну дію Playbook, видаліть забанену IP на FortiGate (`diagnose user banned-ip delete src4 10.250.10.20`) та додайте явну групу виключень allowlist + крок затвердження людиною перед повторним увімкненням.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `set fwd-log-source-ip original_ip` у FortiAnalyzer `config system log-forward` може спричинити 100% тиху втрату логів у SIEM навіть коли `ping` від FAZ до SIEM проходить чисто?',
          a: 'Пряма відповідь: `original_ip` підставляє у переслані syslog-пакети вихідну IP віддаленого FortiGate, через що проміжні фаєрволи чи маршрутизатори з uRPF (`reverse path check`) відкидають такі пакети, тоді як пінги з власної IP FAZ проходять без перешкод.\n\nВиправлення та верифікація: увімкніть `set fwd-log-source-ip faz_ip` разом із `set fwd-reliable enable` (TCP/TLS), щоб кожен пакет мав законну маршрутизовану IP FAZ, а `devid`/`devname` усередині Syslog/CEF-повідомлення ідентифікували філію. Перевірте доставку командою `diagnose test application logfwd 3`.\n\nТипова помилка: перевіряти мережу лише через `execute ping` із CLI FAZ, забуваючи про anti-spoofing/uRPF для `original_ip`.\n\nКритерії оцінювання: пояснює спуфінг `original_ip` + механіку дропу uRPF, наводить фікс `faz_ip` і вказує `logfwd 3`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як скоротити витрати на інжестію Splunk/Sentinel на 70% за допомогою FortiAnalyzer, не осліпивши кореляцію загроз SOC?',
          a: 'Пряма відповідь: зберігайте 100% сирих `traffic`-логів усередині FortiAnalyzer (для швидкого SQL/Archive розслідування без погігабайтних ліцензійних витрат SIEM), водночас обмежуючи фільтри `config system log-forward` виключно до `utm` (IPS/AV/Web/App), `event` (admin/VPN/HA/config) та `anomaly` логів.\n\nМеханіка і приклад: поєднайте `log-filter` (`type = utm event`) з Event Handlers у FortiAnalyzer (`Group By srcip,devid` + пороги кореляції), щоб SIEM отримував високосигнальну телеметрію безпеки та згруповані SOC-інциденти замість мільйонів записів про закриття штатних TCP/443 сесій.\n\nТипова помилка: пересилати нефільтровані `traffic`-логи в хмарний SIEM.\n\nКритерії оцінювання: формулює багаторівневе збереження (масовий трафік у FAZ проти високосигнальних `utm`/`event` у SIEM), механіку `log-filter` та придушення шуму через `Group By`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: налаштування фільтрованого надійного пересилання в SIEM та Event Handler із приглушенням',
        objectives: [
          'Налаштувати `config system log-forward` із `faz_ip`, надійним TCP та фільтрами `utm`/`event`.',
          'Перевірити лічильники конвеєра `logfwd` і збудувати згрупований Event Handler невдалих логінів із виключенням jump-хоста.'
        ],
        steps: [
          'Налаштуйте `log-forward` ID 1 у бік ізольованого syslog-приймача `10.250.30.50:6514` із `fwd-reliable enable`, `fwd-log-source-ip faz_ip` та `type = utm event`.',
          'Виконайте `diagnose test application logfwd 2` і `3`, щоб підтвердити активне з’єднання та фільтрацію `traffic`-логів за надходження синтетичних `event`-логів.',
          'Ін’єкція збою: тимчасово перемкніть `fwd-log-source-ip` на `original_ip` на модельованому шляху uRPF (або зупиніть приймач `10.250.30.50`), зафіксуйте чергу/повтори в `logfwd 3`, поверніть `faz_ip` і перевірте чистий відкат через `set mode disable`.'
        ]
      }
    },
    {
      title: 'SOC Event Handlers w FortiAnalyzer 7.6, filtry korelacji, Playbooki i przesyłanie SIEM Syslog/CEF',
      designBrief: 'Buduj odporne na szum reguły SOC Event Handlers i zautomatyzowane webhook Playbooki w FortiAnalyzerze przy niezawodnym transporcie TCP/TLS (`logfwd`) do Microsoft Sentinel lub Splunk SIEM.',
      overview: 'Gromadzenie gigabajtów telemetrii FortiGate w FortiAnalyzerze traci wartość, jeśli zespół SOC tonie w niezgrupowanych pojedynczych alertach lub gubi logi w drodze do SIEM. FortiAnalyzer 7.6 łączy korelację Event Handler (Basic Filter i Data Selector SQL z agregacją `group-by` oraz tłumieniem szumu), konektory FortiSoC Playbook (Slack/Teams/Webhook lub kwarantanna IP na FortiGate przez FAZ) oraz wychodzący `config system log-forward` (`syslog` / `cef` po niezawodnym TCP/TLS). Opanowanie tych trzech warstw i diagnostyki `logfwd` gwarantuje przewidywalne MTTD/MTTR.',
      keyConcepts: [
        {
          term: 'Typy Event Handler: Basic Filter vs Correlation (Data Selector)',
          detail: 'Basic Event Handlers dopasowują atrybuty pojedynczego logu (`logid==0100032001` lub `severity>=high`) i grupują przez `Group By` (`srcip`, `devid`) w ruchomym oknie (`threshold` zdarzeń w `N` minut), wyciszając powodzie alertów. Correlation Handlers łączą wieloetapowe sekwencje (np. nieudane logowania admina zakończone sukcesem z nowego kraju w ciągu 10 minut).'
        },
        {
          term: 'Wyzwalacze FortiSoC Playbook i bezpieczniki operacyjne',
          detail: 'Playbooki podpinane są do wyzwalaczy Event Handler (`ON_EVENT`) w celu wzbogacania IOC, tworzenia zgłoszeń lub kwarantanny na FortiGate. Zawsze dodawaj **deduplikację**, **wyjątki allowlist** (hosty przesiadkowe/bramy NAT) i **bramki akceptacji** przed automatyczną blokadą, aby skaner podatności nie zablokował FortiManagera lub routera Core.'
        },
        {
          term: 'Niezawodne przesyłanie logów SIEM (`config system log-forward`)',
          detail: 'Ustawienia `set fwd-server-type syslog` (lub `cef`), `set fwd-reliable enable` (przełącza UDP/514 na niezawodny TCP/TLS), `set fwd-max-delay realtime` i `set fwd-log-source-ip original_ip` vs `faz_ip` decydują o identyfikacji źródła przez Splunk/Sentinel — `original_ip` zachowuje IP oddziału przy braku zapór/uRPF po drodze, podczas gdy `faz_ip` eliminuje odrzucenia anti-spoofing na trasowanych zaporach.'
        },
        {
          term: 'Filtrowanie strumienia przekazywania (kontrola kosztów SIEM)',
          detail: 'Przekazywanie 100% logów `traffic` do Sentinel/Splunk drastycznie zawyża opłaty licencyjne SIEM. Stosuj reguły `log-filter` w `config system log-forward`, aby wysyłać wyłącznie `utm` (IPS/AV/Web/App), `event` (admin/HA/VPN/SD-WAN) i wysokie `anomaly` do SIEM, zachowując masowy `traffic` do przeszukiwania w FortiAnalyzerze.'
        }
      ],
      architectureDetails: [
        'Topologia i potok danych: oddziałowe FortiGate -> OFTP TLS (`TCP/514`) -> FortiAnalyzer `10.250.5.21` (`oftpd` -> Analytics DB `sqlplugind` + wychodząca kolejka `logfwd`) -> (1) FortiSoC Event Handler `SOC-BRUTE-FORCE-ADMIN` wyzwala Playbook webhook (`https://soar.example.invalid/webhook`); (2) profil `log-forward` `SIEM-SPLUNK-TLS` wysyła filtrowane `utm` + `event` w CEF/Syslog po niezawodnym TCP (`port 6514`) do kolektora SIEM `10.250.30.50`.',
        'Powierzchnie inspekcji GUI i CLI: zarządzaj Event Handlerami i Playbookami w `Incidents & Events > Event Monitor > Event Handler List` oraz `SOAR > Playbooks`. Sprawdzaj konfigurację przekazywania SIEM i kolejki demona w CLI FAZ przez `get system log-forward`, `diagnose test application logfwd 2` (statystyki), `diagnose test application logfwd 3` (status połączeń), `diagnose test application logfwd 4` (filtry) i `diagnose test application logfwd 7`.',
        'Pułapka spoofingu `original_ip` (`fwd-log-source-ip`): przy `set fwd-log-source-ip original_ip` FortiAnalyzer tworzy pakiety ze źródłowym IP zdalnego oddziałowego FortiGate (`10.101.0.1`)! Każda zapora stanowa lub weryfikacja uRPF między FAZ (`10.250.5.21`) a kolektorem SIEM (`10.250.30.50`) natychmiast odrzuca takie pakiety jako sfałszowane — przez granice trasowane zawsze stosuj `set fwd-log-source-ip faz_ip` (kolumna `devname`/`devid` w treści syslogu i tak zachowuje nazwę oddziału).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie łącz nietłumionego Event Handlera bez `Group By` (`srcip`, `devid`) + `Notification Suppression` z automatyczną akcją kwarantanny Playbooka — głośny skan podatności wywoła tysiące równoczesnych blokad API na FortiGate. Testuj filtry SIEM najpierw w wydzielonym ADOM testowym lub na nieblokującym webhooku.',
        'Deterministyczna procedura wycofania: (1) jeśli Event Handler albo Playbook wywołuje fałszywe kwarantanny, natychmiast wyłącz Playbook (`SOAR > Playbooks > Disable`) i Event Handler, a następnie wyczyść błędne bany na FortiGate (`diagnose user banned-ip clear`); (2) jeśli `logfwd` zalewa SIEM lub zatyka bufory FAZ, ustaw `config system log-forward -> edit 1 -> set mode disable` (lub zawęź `log-filter` do `event` + `utm`) i potwierdź wyczyszczenie w `diagnose test application logfwd 3`.'
      ],
      cliTitles: [
        'Niezawodne przekazywanie Syslog/CEF SIEM w FortiAnalyzer 7.6 z filtrami wolumenu',
        'Wzorzec filtra Event Handler, weryfikacja demona `logfwd` i deterministyczny rollback'
      ],
      expected: 'Simulated evidence: `diagnose test application logfwd 3` wykazuje `SIEM-SPLUNK-COLLECTOR (10.250.30.50:6514)` w stanie `Connected (TLS/reliable)`, `logfwd 2` pokazuje przyrost liczników `sent` dla filtrowanych `utm`/`event` przy zerze odrzuceń `dropped`, a Event Handler emituje jeden zgrupowany alert na `srcip` po 5 nieudanych logowaniach zamiast 50 osobnych zgłoszeń.',
      troubleshooting: [
        {
          symptom: 'SIEM (`10.250.30.50`) nie dostaje żadnych zdarzeń syslog z FortiAnalyzera mimo włączonego `get system log-forward` i tysięcy żywych logów w GUI Log View FAZ.',
          causes: [
            '`fwd-log-source-ip` ustawiono na `original_ip` (tryb UDP) przez trasowaną zaporę rdzeniową wymuszającą ścisły RPF/anti-spoofing, co odrzuca pakiety ze źródłowym IP zdalnych oddziałów.',
            'LUB `fwd-reliable enable` / port TLS `6514` są blokowane przez zaporę pośrednią albo niezgodność certyfikatu TLS.',
            'Simulated evidence: `diagnose test application logfwd 3` pokazuje `Connecting / Disconnected`, a `logfwd 2` rejestruje wzrost `queue_drop` lub `retry`.'
          ],
          resolution: [
            'Ustaw `set fwd-log-source-ip faz_ip` i zweryfikuj osiągalność TCP/6514 z CLI FAZ (`execute ping 10.250.30.50`, `diagnose sniffer` na interfejsie FAZ) oraz konfigurację TLS kolektora SIEM.'
          ]
        },
        {
          symptom: 'Zautomatyzowany SOAR Playbook podpięty do `SOC-IPS-HIGH` Event Handler blokuje podczas planowanego audytu korporacyjny skaner pentestów oraz główny jump-host zarządzający.',
          causes: [
            'Event Handler nie posiadał filtra wykluczeń (`srcip != <bastion/scanner>`), a Playbook wykonywał automatyczne blokowanie IP na FortiGate (`banned-ip`) bez kroku akceptacji analityka.',
            'Simulated evidence: `diagnose user banned-ip list` na FortiGate zawiera `10.250.10.20` (`cause: FortiAnalyzer-Playbook`).'
          ],
          resolution: [
            'Natychmiast wstrzymaj automatyczną akcję Playbooka, usuń zablokowane IP na FortiGate (`diagnose user banned-ip delete src4 10.250.10.20`) i dodaj jawną grupę wykluczeń allowlist oraz krok zatwierdzenia przez człowieka przed ponownym włączeniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `set fwd-log-source-ip original_ip` w FortiAnalyzerze `config system log-forward` może wywołać 100% cichą utratę logów w SIEM, nawet gdy `ping` z FAZ do SIEM działa poprawnie?',
          a: 'Bezpośrednia odpowiedź: `original_ip` podmienia źródłowy adres IP wysyłanych pakietów syslog na IP zdalnego oddziałowego FortiGate, przez co zapory pośrednie lub routery z włączonym uRPF (`reverse path check`) odrzucają te pakiety, podczas gdy pingi nadawane z własnego IP FAZ przechodzą bez przeszkód.\n\nNaprawa i weryfikacja: ustaw `set fwd-log-source-ip faz_ip` wraz z `set fwd-reliable enable` (TCP/TLS), aby każdy pakiet niósł legalny trasowany adres IP FAZ, a pola `devid`/`devname` w treści Syslog/CEF identyfikowały oddział. Zweryfikuj dostarczenie przez `diagnose test application logfwd 3`.\n\nTypowy błąd: sprawdzanie łączności wyłącznie przez `execute ping` z CLI FAZ i przeoczenie blokowania uRPF dla `original_ip`.\n\nKryteria oceny: wyjaśnia mechanizm spoofingu `original_ip` + odrzucenia uRPF, podaje poprawkę `faz_ip` i wymienia `logfwd 3`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obniżyć koszty ingestii Splunk/Sentinel o 70% przy użyciu FortiAnalyzera bez oślepiania korelacji zagrożeń w SOC?',
          a: 'Bezpośrednia odpowiedź: utrzymuj 100% surowych logów `traffic` wewnątrz FortiAnalyzera (dla szybkich dochodzeń SQL/Archive bez opłat za każdy GB w SIEM), ograniczając jednocześnie filtry `config system log-forward` wyłącznie do `utm` (IPS/AV/Web/App), `event` (admin/VPN/HA/config) oraz `anomaly`.\n\nMechanizm i przykład: połącz `log-filter` (`type = utm event`) z Event Handlerami w FortiAnalyzerze (`Group By srcip,devid` + progi korelacji), aby SIEM otrzymywał wysokowartościową telemetrię bezpieczeństwa oraz zgrupowane incydenty SOC zamiast milionów rekordów zwykłych sesji TCP/443.\n\nTypowy błąd: globalne przekazywanie niefiltrowanych logów `traffic` do chmurowego SIEM.\n\nKryteria oceny: formułuje warstwową retencję (masowy traffic w FAZ vs wysokowartościowe `utm`/`event` w SIEM), działanie `log-filter` i wyciszanie przez `Group By`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Budowa filtrowanego niezawodnego przesyłania SIEM oraz Event Handlera z tłumieniem',
        objectives: [
          'Skonfigurować `config system log-forward` z `faz_ip`, niezawodnym TCP oraz filtrami logów `utm`/`event`.',
          'Zweryfikować liczniki potoku `logfwd` i zbudować zgrupowany Event Handler błędnych logowań z wykluczeniem jump-hosta.'
        ],
        steps: [
          'Skonfiguruj `log-forward` ID 1 do odizolowanego odbiornika syslog `10.250.30.50:6514` z `fwd-reliable enable`, `fwd-log-source-ip faz_ip` i `type = utm event`.',
          'Uruchom `diagnose test application logfwd 2` i `3`, potwierdzając aktywne połączenie i odfiltrowanie logów `traffic` przy odbiorze syntetycznych logów `event`.',
          'Wstrzyknięcie usterki: przestaw na chwilę `fwd-log-source-ip` na `original_ip` w symulowanej ścieżce uRPF (lub zatrzymaj odbiornik `10.250.30.50`), zaobserwuj alarmy kolejki/ponowień w `logfwd 3`, wróć do `faz_ip` i przetestuj czysty rollback przez `set mode disable`.'
        ]
      }
    }
  );
})();
