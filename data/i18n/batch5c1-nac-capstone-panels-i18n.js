// Batch 5C.1 Enterprise NAC, Cisco ISE 3.4, 802.1X & TrustSec Capstone & Interview Panels Localization:
// Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and Object.assign for:
// - Architecture Assignments #15-19 (arch-nac-*)
// - Interview Panels #52-57 (cisco-nac-*)
// Preserves all CLI commands, IOS-XE/ISE/AOS-CX syntax, protocol keywords, and acronyms in canonical English.
(() => {
  'use strict';

  const root = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  root.uk ??= { vendors: {}, roadmap: null };
  root.pl ??= { vendors: {}, roadmap: null };

  root.uk.academyProjects ??= {};
  root.uk.academyProjects.architectureAssignments ??= {};
  root.uk.interviewPanels ??= {};

  root.pl.academyProjects ??= {};
  root.pl.academyProjects.architectureAssignments ??= {};
  root.pl.interviewPanels ??= {};

  Object.assign(root.uk.academyProjects.architectureAssignments, {
    'arch-nac-greenfield-50site-eaptls-teap': {
      title: 'Greenfield 50-майданчиковий дизайн Enterprise 802.1X, EAP-TLS, TEAP та розподіленого кластера ISE 3.4 PAN/MnT/PSN',
      roleFocus: 'Principal Enterprise Identity & NAC Architect · Cisco ISE 3.4 та Catalyst 9000 IOS-XE 17.15',
      businessDrivers:
        'Замінити застарілі спільні ключі (PSK), вразливі схеми PEAP-MSCHAPv2, які відмовляють під Windows 11 Credential Guard, і некеровані плоскі VLAN доступу на 50 глобальних майданчиках (~35 000 кінцевих точок) розподіленою архітектурою Cisco ISE 3.4. Впровадити безпарольний EAP-TLS та ланцюжок TEAP (RFC 7170) машина+користувач на базі дворівневого корпоративного PKI (AD CS + Intune SCEP / Jamf), шаблонів комутаторів IBNS 2.0 C3PL та поетапного підключення без блокування користувачів.',
      requirements: [
        'Розподіл персон ISE 3.4 і ліміти WAN-затримки: розгорнути виділені Primary/Secondary `PAN` (`DC-EU` та `DC-US`) із 3-м незалежним вузлом **Health-Check Witness** (`MnT` або окрема VM-свідок в іншому домені відмов) перед активацією PAN Auto-Failover; додати active/active колектори логів `MnT` і регіональні пари `PSN` (`EMEA`, `AMER`, `APAC`), утримуючи локальний RADIUS RTT NAD-to-PSN `<50 ms`, а реплікацію WAN PAN-to-PSN строго `<300 ms`.',
        'Усунення збою Credential Guard через EAP-TLS і TEAP Chaining (`RFC 7170`): прибрати `PEAP-MSCHAPv2` (який падає через ізоляцію NTLM-хешів у Windows Credential Guard) на користь `EAP-TLS` (TLS 1.2/1.3 за `RFC 9190` де клієнти підтримують) і **`TEAP`** із **EAP Chaining** машина+користувач в одному тунелі TLS (`Domain Computer + Domain User` проти `Corp Laptop + Contractor` проти `BYOD`) із підтримкою шифрів TLS 1.3 в `ISE 3.4`.',
        'Дворівневий PKI (`AD CS` + `Intune SCEP` / `Jamf`) і Strong Mapping (`KB5014754`): видавати X.509 сертифікати машин і користувачів із резервованих Online Sub-CA під офлайн Root CA. Додати **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** у шаблони SCEP/AD CS для суворого зіставлення сертифікатів (`KB5014754`), перевіряти чисто хмарні **Entra-ID** ноутбуки через **Intune MDM API + Certificate SAN** замість AD `SamAccountName`, а сертифікати `EAP Authentication` на ISE видавати строком `<=397` днів із повним ланцюжком Sub-CA та закріпленням імен (`ise-psn*.corp.example`) в MDM для Apple iOS/macOS.',
        'Живучість OCSP/CRL та некрихке відкликання: публікувати `CDP` через чистий не-проксійований `http://pki.corp.example/pki/*.crl`, доступний із підмережі кожного PSN, і налаштувати кешування CRL / мʼякий fallback у `Certificate Authentication Profile` ISE (уникаючи жорсткого блокування OCSP без резерву, яке зупиняє 100% входів 802.1X під час планового обслуговування PKI).',
        'Стандарт комутаторів IBNS 2.0 `C3PL` та безболісний перехід: налаштувати порти Catalyst 9200/9300/9500 (`IOS-XE 17.15`) на одночасний запуск `dot1x (priority 10)` + `mab (priority 20)` в `event session-started`, нативну групу `aaa group server radius` із `ip radius source-interface Loopback0` та `automate-tester`, а також обовʼязковий шлях `Monitor Mode -> Low-Impact (PREAUTH_ACL) -> Closed Mode` із `AAA_DOWN` Critical Auth і відкатом шаблону за `<30 хв`.'
      ],
      constraints: [
        'Розмежування персон ISE 3.4 та ресурси: не поєднуйте `PAN`, `MnT` і навантажені `PSN` на малій спільній VM у масштабі 50 майданчиків / 35 000 точок; нестача RAM/IOPS або WAN `>300 ms` зірве реплікацію конфігурації PAN і запити Live Logs.',
        'Дисципліна перевірки сервера на клієнті: ніколи не вимикайте `"Validate Server Certificate"` у профілях Windows GPO / Intune / Jamf — завжди закріплюйте ОБИДВА параметри: Enterprise Root CA та явний список SAN `ise-psn*.corp.example` проти фейкових точок доступу Evil-Twin.',
        'Передумови нульового блокування: НЕ активуйте `access-session closed` у перший день і не пропускайте перевірку `KB5014754` SID SAN — кожна шафа має довести `>99%` точності класифікації в Monitor/Low-Impact перед переходом у Closed Mode.'
      ],
      deliverables: [
        'Глобальний HLD розподіленого розгортання ISE 3.4 (`PAN` + `Witness`, `MnT`, регіональні `PSN`, бюджет затримок WAN та інтеграція `pxGrid`).',
        'Специфікація `EAP-TLS` / `TEAP` і профілів PKI (`AD CS`, `Intune SCEP`, `KB5014754` SID URI, правила Apple `<=397d` EAP leaf та стійкість HTTP `CDP`/OCSP).',
        'Уніфікований шаблон конфігурації Catalyst 9000 `IBNS 2.0 (C3PL)` для режимів `Monitor`, `Low-Impact (PREAUTH_ACL)`, `Closed`, `Multi-Domain` Phone+PC та `AAA_DOWN` Critical Auth.',
        'Runbook запуску пілотного майданчика і приймальних випробувань (`# (Simulated evidence)` для TEAP chaining, Entra-only auth, відмови OCSP і відкату за `<30 хв`).'
      ],
      gradingRubric: [
        {
          criterion: 'Архітектура розподілених персон ISE 3.4 та затримок WAN',
          weight: '25%',
          expectation: 'Чітко розносить `PAN`, `MnT` і регіональні `PSN`, вимагає 3-й Health-Check Witness для PAN Auto-Failover і дотримується `<300 ms` реплікації WAN та `<50 ms` локального RADIUS RTT.'
        },
        {
          criterion: 'TEAP Chaining, PKI (`KB5014754`) та стійкість Apple/OCSP',
          weight: '30%',
          expectation: 'Коректно замінює `PEAP-MSCHAPv2` під Credential Guard, вбудовує `KB5014754` ObjectSID URI, обробляє Entra-only через MDM API, дотримується `<=397d` + закріплених SAN для Apple і уникає єдиної точки відмови OCSP.'
        },
        {
          criterion: 'Точність IBNS 2.0 C3PL та етапного запуску без блокувань',
          weight: '25%',
          expectation: 'Використовує паралельний `dot1x` + `mab` в `event session-started`, нативний `automate-tester`/`deadtime`, `PREAUTH_ACL` у Low-Impact, правила `Multi-Domain` Phone+PC і відновлення `aaa-available`.'
        },
        {
          criterion: 'Безпека відкату та імітовані докази приймання',
          weight: '20%',
          expectation: 'Визначає чіткі стоп-гейти, відкат `<30 хв` (`open` Monitor override / `configure replace`), синтетичну адресацію і відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Розгортається 10-вузловий кластер ISE 3.4 (`2x PAN` Primary/Secondary у `DC-EU`/`DC-US` + `2x MnT` + `1x Witness` у хмарі/Colo + `6x регіональних PSN` у EMEA/AMER/APAC). Кінцеві точки отримують машинні й користувацькі сертифікати від `AD CS` / `Intune SCEP` (`KB5014754` SID SAN, чистий HTTP `CDP`) і проходять автентифікацію через `TEAP` EAP-Chaining (`Machine EAP-TLS` + `User EAP-TLS`, усуваючи відмови `PEAP-MSCHAPv2` при Credential Guard). Хмарні Entra-ноутбуки без AD авторизуються через ISE Intune MDM API. Комутатори Catalyst 9200/9300/9500 працюють за єдиним шаблоном `IBNS 2.0 C3PL` із паралельним `dot1x`+`mab` через хвилі `Monitor -> Low-Impact -> Closed` із `AAA_DOWN` Critical Auth (`VLAN 900`) і відкатом `<30 хв`.',
        addressingMatrix: [
          'Адмін- та Auth-вузли ISE 3.4: DC-EU PAN-1 10.200.50.11, MnT-1 10.200.50.12 | DC-US PAN-2 10.201.50.11, MnT-2 10.201.50.12 | Witness-3 10.202.50.15 (кворум PAN Auto-Failover)',
          'Регіональні PSN (<50 ms локальний RTT): EMEA PSN-1/2 10.200.50.21-22 | AMER PSN-3/4 10.201.50.21-22 | APAC PSN-5/6 10.203.50.21-22',
          'PKI і видача сертифікатів (corp.example): Offline Root CA (ізольований) | Issuing Sub-CA 1/2 | CDP HTTP http://pki.corp.example/pki/subca.crl | Intune SCEP NDES 10.200.60.30',
          'Джерело RADIUS на NAD і Critical Auth: Switch Lo0 10.250.<Site>.0/24 -> локальна пара PSN (UDP 1812/1813, CoA UDP 1700) | Critical Data VLAN 900 + Voice VLAN 110',
          'Стандарт EAP Server Cert SAN: DNS:ise-psn01.corp.example..ise-psn06.corp.example (строк <=397d, serverAuth EKU, привʼязаний ланцюжок Sub-CA)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== GREENFIELD 50-МАЙДАНЧИКОВА АРХІТЕКТУРА ISE 3.4 І TEAP/EAP-TLS ===\n' +
          '  [Offline Root CA] ---> [AD CS Sub-CA + Intune SCEP] ---> (http://pki.corp.example CRL)\n' +
          '                                  |\n' +
          '  [DC-EU: PAN-1 + MnT-1] ===(<120ms)===[Witness-3 (Colo)]===(<120ms)===[DC-US: PAN-2 + MnT-2]\n' +
          '           | Config Sync                                                     |\n' +
          '  [EMEA PSNs .21-.22]           [AMER PSNs .21-.22]                 [APAC PSNs .21-.22]\n' +
          '           | RADIUS UDP 1812/1813 + CoA UDP 1700 (<25ms RTT)\n' +
          '  [50 майданчиків: C9300/C9200 IBNS 2.0 C3PL Concurrent dot1x+mab -> TEAP Chaining / MAB]\n\n' +
          '=== ПРИЙМАЛЬНА ВАЛІДАЦІЯ БЕЗ БЛОКУВАННЯ (SIMULATED EVIDENCE) ===\n' +
          '1. Доказ TEAP Chaining і Credential Guard: ноутбук Windows 11 (`Credential Guard ON`) автентифікується через `TEAP`; ISE Live Logs фіксують `Machine Authentication Passed (EAP-TLS, KB5014754 SID verified)` + `User Authentication Passed (EAP-TLS)` -> Політика `Corp-Full-SGT-10`, тоді як особистий сертифікат на робочому ноутбуці потрапляє в `TEAP-Partial-Chain-Quarantine`.\n' +
          '2. Перевірка Cloud-Only Entra та Apple macOS: ноутбук Entra-joined (без облікового запису AD) проходить `EAP-TLS` + перевірку Intune MDM `Compliant=true`; суплікент iOS/macOS перевіряє `<=397d` `ise-psn01.corp.example` SAN + закріплений Root CA без попереджень.\n' +
          '3. Стійкість при відмові OCSP-відповідача: блокування порту `80/443` OCSP за наявності актуального кешованого HTTP CRL (`pki.corp.example`) зберігає `100%` успішність нових входів `EAP-TLS`.\n' +
          '4. Швидкість паралельного MAB та відкат `<30 хв`: підключення IP-телефона + ПК (`Multi-Domain`) авторизує Voice `VLAN 110` (`MAB <1s`) + ПК `TEAP`; повернення `Low-Impact` у `Monitor` через верхнє правило ISE або `configure replace flash:pre-nac.cfg force` відновлює відкритий доступ за `<15 хв`.'
      }
    },
    'arch-nac-brownfield-2000sw-phased-rollout': {
      title: 'Brownfield-мережа на 2 000 комутаторів: хвилі переходу Monitor -> Low-Impact -> Closed Mode, аудит портів та відкат <30 хв',
      roleFocus: 'Principal Campus NAC Rollout & Operations Architect · Catalyst 9200/9300/9500 та ISE 3.4',
      businessDrivers:
        'Перевести існуючу 50-майданчикову інфраструктуру (~2 000 комутаторів доступу Catalyst 9200/9300/9500 і старих 3850 зі змішаним IBNS 1.0, статичним port-security та неавтентифікованими портами) у керований режим ISE 3.4 Closed Mode без масових блокувань користувачів, обривів VoIP-дзвінків або зупинок офісів при заводах. Запровадити автоматизований аудит портів, безпечні дії CoA та відпрацьований відкат `<30 хв` на кожній хвилі.',
      requirements: [
        'Автоматизований передпусковий аудит портів і конфігурацій: запустити read-only виявлення Python/Catalyst Center на всіх 2 000 комутаторах перед змінами — виявити старий синтаксис `IBNS 1.0` (`authentication order dot1x mab`), конфлікти статичного `switchport port-security` на портах 802.1X, застарілий глобальний `ip device tracking` (що спричиняє хибні дублікати IP у Windows; замінити на SISF `device-tracking policy` `security-level glean`), відсутній `ip dhcp snooping`, розбіжність NTP `>5s` і пропущені IP окремих PSN в `aaa server radius dynamic-author`.',
        'Хвиля 1 — `Monitor Mode` (`authentication open`, нуль блокувань): перевести шафи на `IBNS 2.0 C3PL` із паралельним `dot1x`+`mab` БЕЗ `access-session closed` (разом із правилом `ISE Monitor Allow-All` і `device-sensor accounting` для TLV `CDP`/`LLDP`/`DHCP`). Провести 14-денний період спостереження для інвентаризації тихих пристроїв, некерованих настільних міні-свічів (`multi-auth` пастки) і прогалин клієнтських суплікентів.',
        'Хвиля 2 — `Low-Impact Mode` (`PREAUTH_ACL` + динамічний `dACL`): залишити `authentication open`, але привʼязати локальний **`PREAUTH_ACL`** (який дозволяє `DHCP`, `DNS`, `AD/KDC`, HTTP `CDP/OCSP` та `ISE PSN/CWA`, блокуючи ERP/ЦОД до отримання `Access-Accept` `dACL` або `SGT`). Довести частку некласифікованих `Unknown` MAB-пристроїв до `<0.5%` за 7-денний період.',
        'Хвиля 3 — `Closed Mode` (`access-session closed`) за кільцями ризику: активувати `access-session closed` строго хвилями (`Ring 0 IT Pilot` -> `Ring 1 Corp Branches` -> `Ring 2 HQ & R&D` -> `Ring 3 Plant Admin/Warehouse`), перевіряючи роботу `Multi-Domain` (`1x Voice + 1x Data`) і `AAA_DOWN` Critical Auth на кожному стеку перед переходом далі.',
        'Безпека CoA (`Reauth` проти `Port-Bounce`) і детермінований відкат `<30 хв`: стандартизувати єдиний VLAN доступу + `dACL`/`SGT`, щоб ISE надсилав неруйнівний **`CoA-Reauthenticate`** замість **`CoA-Port-Bounce`** на портах `Phone + PC` (запобігаючи падінню робочої станції при перепрофілюванні телефона). Зберігати checkpoint-архіви конфігурацій у flash і тримати верхнє аварійне правило ISE `Monitor-Bypass` для відкату хвилі за `<30 хв`.'
      ],
      constraints: [
        'Обмеження Multi-Domain проти Multi-Auth: режим `authentication host-mode multi-domain` допускає ЛИШЕ `1` Voice MAC + `1` Data MAC на фізичний порт; каскадні міні-комутатори або док-станції з кількома MAC-адресами блокуватимуться без переведення на `multi-auth` чи усунення.',
        'Конфлікт `port-security` та `IBNS 1.0`: залишення `switchport port-security` разом із IBNS 2.0 `802.1X` провокує err-disable або гонки станів на Catalyst 9000; обовʼязкове чисте перетворення на `IBNS 2.0` (`authentication convert-to new-style` / шаблон C3PL).',
        'Дисципліна Hard Stop і Soak: заборонено переводити сайт із `Low-Impact` у `Closed Mode`, якщо `Unknown MAB > 0.5%`, якщо `show aaa servers` фіксує хоч один `DEAD` PSN або за менше ніж 60 хвилин до кінця вікна робіт.'
      ],
      deliverables: [
        'Чекліст передпускового аудиту 2 000 комутаторів і матриця виправлень Legacy -> IBNS 2.0 (`C3PL` + SISF `device-tracking`).',
        'Трифазний план переходу (`Monitor` -> `Low-Impact PREAUTH_ACL` -> `Closed` + винятки `Multi-Domain`/`Multi-Auth`) із кількісними гейтами для кілець 0–3.',
        'Стандарт управління CoA на ISE (матриця `Reauth` проти `Port-Bounce` для захисту `Phone + PC` і налаштування довіри `UDP 1700`).',
        'Runbook приймання хвилі й відкату за `<30 хв` (`# (Simulated evidence)` для швидкості паралельного `MAB`, переходу `PREAUTH_ACL`, ізольованого CoA для `Phone+PC` та аварійного повернення).'
      ],
      gradingRubric: [
        {
          criterion: 'Передпусковий аудит та гігієна переходу IBNS 1.0 -> 2.0',
          weight: '25%',
          expectation: 'Виявляє `IBNS 1.0`, конфлікти `port-security`, пастку дублікатів IP від старого `ip device tracking`, пропущені PSN в `dynamic-author` і розбіжності NTP/DHCP snooping до початку робіт.'
        },
        {
          criterion: 'Методологія хвиль Monitor -> Low-Impact -> Closed',
          weight: '30%',
          expectation: 'Чітко розділяє `Monitor` (`open`), `Low-Impact` (`open` + обмежений `PREAUTH_ACL`) і `Closed` (`access-session closed`) із soak-періодами, порогом `<0.5%` невідомих і вибором `Multi-Domain`/`Multi-Auth`.'
        },
        {
          criterion: 'Безпека CoA та вибір єдиного VLAN проти Port-Bounce',
          weight: '25%',
          expectation: 'Виключає побічні збої `CoA-Port-Bounce` на портах `Phone + PC` завдяки `dACL`/`SGT` + `CoA-Reauth`, перевіряючи TLV `device-sensor` і шлях `UDP 1700`.'
        },
        {
          criterion: 'Бюджет відкату (<30 хв) та імітована валідація',
          weight: '20%',
          expectation: 'Встановлює жорсткі Stop Gates, дворівневий відкат (правило винятку в ISE + `configure replace` на Catalyst) та відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Трансформація 2 000 комутаторів проходить у чотири оборотні етапи: (1) автоматизований аудит замінює старий `IBNS 1.0`, прибирає конфліктний `port-security` на портах 802.1X, активує `device-tracking policy security-level glean` і вписує всі IP PSN у `dynamic-author`. (2) Хвиля 1 (`Monitor Mode`) розгортає `IBNS 2.0 C3PL` без `access-session closed` + `device-sensor` на 14 днів. (3) Хвиля 2 (`Low-Impact Mode`) вмикає `PREAUTH_ACL` для базових служб (`DHCP/DNS/AD/CDP/ISE`) до видачі `dACL`/`SGT` і використовує `CoA-Reauth` у єдиному VLAN для захисту зʼєднань `Phone + PC`. (4) Хвиля 3 (`Closed Mode`) активує `access-session closed` по кільцях 0–3 за умови `<0.5%` невідомих пристроїв і забезпеченого відкату `<30 хв`.',
        addressingMatrix: [
          'Охоплення хвиль: 50 майданчиків | ~2 000 комутаторів (C9200/C9300/C9500) | ~48 000 портів | Ring 0 IT Pilot (2) -> Ring 1 Corp (20) -> Ring 2 HQ/R&D (16) -> Ring 3 Офіси заводів (12)',
          'Pre-Auth Low-Impact ACL (PREAUTH_ACL): Permit DHCP (67/68), DNS (53 -> 10.200.10.53), AD/KDC (10.200.20.0/24), HTTP CRL (10.200.60.10:80), ISE PSNs (10.200.50.0/24); Deny Corp/DC до auth',
          'Розподіл Host-Mode: Робоче місце Phone+PC -> multi-domain (1 Voice + 1 Data) | Перевірена док-станція -> multi-auth | Принтер/камера -> single-host MAB',
          'Політика CoA: Дротовий Phone+PC та єдиний Data VLAN -> CoA-Reauthenticate (0s розриву лінка) | Окрема міграція зі staging VLAN IoT -> лише CoA-Port-Bounce | UDP 1700 для всіх PSN',
          'Бюджет відкату (<30 хв): Рівень A правило ISE "Emergency-Monitor-Allow" + CoA-Reauth (<5 хв) | Рівень B Catalyst `configure replace flash:pre-nac-wave.cfg force` (<15 хв)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== КОНВЕЄР ПОЕТАПНОГО ЗАПУСКУ NAC НА 2 000 КОМУТАТОРІВ ===\n' +
          '  [Скрипт пре-аудиту] ---> [Хвиля 1: Monitor (open)] ---> [Хвиля 2: Low-Impact (PREAUTH_ACL)] ---> [Хвиля 3: Closed]\n' +
          '    - Зняти IBNS 1.0          - 14d пасивний профайлінг    - База DHCP/DNS/AD/ISE                - access-session closed\n' +
          '    - IPDT -> SISF glean      - Довести <0.5% Unknown      - Замінити на dACL/SGT після auth     - AAA_DOWN Critical Auth\n' +
          '    - Аудит dynamic-author    - Виявити міні-свічі         - Перевірити Phone+PC CoA-Reauth      - Відкат <30 хв готовий\n\n' +
          '=== ПРИЙМАЛЬНА ПЕРЕВІРКА І ВІДКАТ (SIMULATED EVIDENCE) ===\n' +
          '1. Гейт пре-аудиту: Python-чекліст перевіряє `2 000` конфігурацій -> виявляє `142` застарілі порти `IBNS 1.0`, `38` конфліктів `port-security` і `19` відсутніх записів `PSN-2` у `dynamic-author` ще до старту Хвилі 1.\n' +
          '2. Перехід Low-Impact `PREAUTH_ACL` і паралельний auth: до завершення 802.1X на `Gi1/0/14` `PREAUTH_ACL` пропускає DHCP/DNS/ISE і блокує `10.200.100.0/24` ERP ЦОД; після `TEAP` `Access-Accept` накладається `xACSACLx-IP-CORP` (`MAB` принтери проходять за `<1 s`).\n' +
          '3. Нерозривний CoA для Phone + PC: оновлення профілю телефона шле `CoA-Reauthenticate` (`show aaa dynamic-author statistics` `CoA-ACK +1`); фізичний лінк лишається `up/up`, а підключений ноутбук тримає активну TCP-сесію ERP без обриву.\n' +
          '4. Відкат за `<30 хв`: при `2%` неочікуваних збоїв суплікентів у Ring 1 спрацьовує Hard Stop Gate -> активація `Emergency-Monitor-Allow` в ISE + `configure replace flash:pre-nac-wave.cfg force` відновлює доступ за `12 хв`.'
      }
    },
    'arch-nac-ot-manufacturing-trustsec': {
      title: 'Промисловий OT NAC і мікросегментація TrustSec на заводах (Purdue L1–L3, не-802.1X PLC, пасивний профайлінг і межі SXP/SGACL)',
      roleFocus: 'Principal Industrial OT Security & Cisco TrustSec Architect · Catalyst IE3x00, C9200/C9300/C9500 та ISE 3.4',
      businessDrivers:
        'Захистити 12 безперервних виробничих заводів із тисячами контролерів PLC без 802.1X, приводів, ЧПК-верстатів, камер машинного зору та панелей HMI на рівнях Purdue L1–L3 (комутатори `Catalyst IE3300/IE3400` у шафах, `C9200`/`C9300` у цехах і ядра `C9500`) під керуванням Cisco ISE 3.4 і TrustSec. Забезпечити точну ізоляцію East-West між виробничими комірками та серверами SCADA/Historian L3, зберігаючи детермінізм циклічних промислових протоколів (`PROFINET`/`EtherNet/IP`) без переповнення TCAM чи зупинок ліній через CoA.',
      requirements: [
        'Правила безпеки OT (заборона активного сканування та незапланованого Port Bounce): заборонити активні сканери вразливостей (`Nmap`/`Nessus`/запис SNMP) у зонах PLC L1/L2 та глобальний `CoA-Port-Bounce` на активних портах комірок, де розрив лінка на 1–2 с зриває watchdog-таймери `CIP`/`PROFINET` і зупиняє конвеєр.',
        'Пасивний OT-профайлінг через Catalyst `Device Sensor` + `pxGrid 2.0` (`Cyber Vision`/`Claroty`/`Nozomi`): передавати TLV `CDP`, `LLDP`, `DHCP` через `device-sensor accounting` разом із пасивним SPAN/TAP DPI-аналізом індустріальних протоколів в ISE 3.4 через `pxGrid 2.0`. Вимагати багатокритеріального Certainty Factor (`OUI + локація порту + модель PLC + пасивний протокол`) у поєднанні з `host-mode single-host` MAB, `port-security`/привʼязкою до групи ISE, статичним `arp access-list` (`DAI`) + `IPSG` і SISF `device-tracking` (`glean`) проти підміни MAC.',
        'Групування TrustSec SGT і внутрішньо-VLAN контроль `SGACL`: призначати функціональні SGT на рівень комірки (`SGT 100 PLC-Cell-A`, `SGT 101 PLC-Cell-B`, `SGT 110 HMI-Operators`, `SGT 120 SCADA-Historian`, `SGT 130 OT-Admin`), а не на окремі пристрої. Перед ввімкненням `cts role-based enforcement` пройти етап `cts role-based monitor` і явно прописати `cts role-based enforcement vlan-list <ot_vlans>` на `C9300`/`C9500`, щоб горизонтальні атаки всередині одного VLAN не обходили SGACL.',
        'Межі платформ і TCAM (`IE3x00` / `C9200` проти `C9300` / `C9500` + `SXP` / `IDMZ NGFW`): враховувати апаратні обмеження — `C9200` (`UADP Mini`) має вузьку Security ACL/SGACL TCAM і неповну підтримку inline TrustSec відносно `C9300`/`C9500`, а `IE3300`/`IE3400` та цехові польові комутатори не завжди передають inline `0x8909` CMD. Передавати привʼязки SGT через проміжні вузли за допомогою **`SXP v4/v5` (`TCP/64999`)** на розподільчі `C9300`/`C9500` та транслювати `SGT`/ідентичність на фаєрволи `FTD`/`PAN-OS` у L3.5 IDMZ через `pxGrid`/`SXP`.',
        'Автономна живучість цеху при обриві WAN: розмістити резервований **локальний OT `PSN`** усередині L3 Plant Operations, збільшити TTL кешу `CTS Environment Data` (`>= 72–168` годин) і налаштувати безпечний `AAA_DOWN` fallback для дозволених портів комірок, щоб обрив WAN або втрата PAN у штаб-квартирі не зупиняли виробництво L1–L3 і не вимикали вже завантажені SGACL.'
      ],
      constraints: [
        'Обмеження Catalyst 9200/IE та TCAM: не розгортайте матрицю SGACL 50x50 (`2 500+` ACE) на комутаторах `C9200` і не перевантажуйте таблиці SXP (`show platform hardware fed switch active fwd-asic resource tcam utilization`); глибоку L7-інспекцію (`Modbus`/`OPC-UA`/`CIP`) виносьте на NGFW у L3.5 IDMZ, тримаючи SGACL на комутаторах компактними.',
        'Транзитний барʼєр CMD (`0x8909`): заголовок inline TrustSec CMD додає 8 байтів, які не-CTS комутатори або операторські L2 канали відкидають — не вмикайте `cts manual` поверх неперевірених проміжних L2 транків.',
        'Передпусковий гейт безпеки: обовʼязковий 30-денний прогін `cts role-based monitor` + пасивний `Monitor Mode` із підписом інженерів АСУ ТП (Controls Engineering) перед увімкненням блокувальних `Deny` SGACL або `Closed Mode` на живій лінії.'
      ],
      deliverables: [
        'HLD OT NAC і мікросегментації TrustSec для рівнів Purdue L1–L3.5 із розмежуванням ролей `IE3300/3400`, `C9200/C9300/C9500`, локального L3 `PSN` та `IDMZ NGFW`.',
        'Специфікація пасивного профайлінгу і захисту MAB від спуфінгу (`device-sensor` + `pxGrid 2.0` `Cyber Vision`/`Claroty` + статичні списки `DAI`/`IPSG` для PLC).',
        'Матриця SGT TrustSec, топологія `SXP (TCP/64999)` і бюджет ємності TCAM `UADP` для SGACL (`vlan-list` + живучість `CTS` TTL).',
        'Чекліст безпечного запуску в OT та неруйнівної валідації (`# (Simulated evidence)` для дропу всередині VLAN, передачі SXP на фаєрвол, нульового CoA bounce та відкату за `<30 хв`).'
      ],
      gradingRubric: [
        {
          criterion: 'Промислова безпека й пасивний профайлінг OT',
          weight: '30%',
          expectation: 'Забороняє активне сканування і `CoA-Port-Bounce` на живих PLC, поєднує `device-sensor` із `pxGrid` OT-сенсорами (`Cyber Vision`/`Claroty`) та зміцнює MAB через `single-host`/статичний MAC + `DAI`/`IPSG`.'
        },
        {
          criterion: 'Дизайн SGT/SGACL та реалізм меж TCAM платформ',
          weight: '30%',
          expectation: 'Активує `cts role-based enforcement vlan-list` для ізоляції всередині VLAN, зʼєднує не-CMD вузли `IE`/`C9200` через `SXP TCP/64999` + `pxGrid` NGFW та береже TCAM `C9200`/`C9300` груповими SGT.'
        },
        {
          criterion: 'Локальна живучість цеху та стійкість до ізоляції WAN',
          weight: '20%',
          expectation: 'Розміщує локальний L3 OT `PSN`, задає тривалі TTL для `CTS Environment Data` і доводить збереження завантажених у TCAM SGACL + `Critical Auth` при обриві WAN.'
        },
        {
          criterion: 'Гейти впровадження, відкат та імітовані докази',
          weight: '20%',
          expectation: 'Дотримується етапу `cts role-based monitor` -> enforcement, забезпечує відкат за `<30 хв` (`Permit IP` / `no cts role-based enforcement`) і надає перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Заводи сегментуються за рівнями Purdue L1–L3.5: захищені комутатори `IE3300/3400` і шафи `C9200`/`C9300` пасивно передають TLV `device-sensor` і контекст `Cyber Vision`/`Claroty` через `pxGrid 2.0` на резервований **локальний L3 OT `PSN`** (автономний при обриві WAN), застосовуючи жорсткий `single-host` MAB + статичні `DAI`/`IPSG` без `CoA-Port-Bounce`. Групові теги TrustSec (`SGT 100–130`) переносяться inline `CMD` на аплайнках `C9300`/`C9500` і через **`SXP v4/v5 (TCP/64999)`** від не-CMD комутаторів і до NGFW у L3.5 `IDMZ`. Після 30-денного режиму `monitor` на `C9300`/`C9500` вмикається `cts role-based enforcement vlan-list` із завантаженням SGACL TCAM `<40%` і кешем `7+` днів.',
        addressingMatrix: [
          'OT-підмережі Purdue (на завод N=1..12): L1/L2 Cell-A PLC 10.60.<N>.0/24 (VLAN 300) | Cell-B Robotics 10.60.<N>.128/25 (VLAN 301) | L3 SCADA/Historian 10.61.<N>.0/24 | Локальний OT PSN 10.61.<N>.21 | L3.5 IDMZ NGFW 10.62.<N>.0/24',
          'Розподіл TrustSec SGT: SGT 100 PLC-Cell-A | SGT 101 PLC-Cell-B | SGT 110 HMI-Line | SGT 120 SCADA-Historian-L3 | SGT 130 OT-Maint-Jump | SGT 0 Unknown (Drop до OT)',
          'Транспорт SXP і Inline: C9300 <-> C9500 транки Inline CMD (0x8909) | IE3300/C9200 не-CMD -> C9500 SXP Speaker (TCP/64999) | C9500 -> IDMZ NGFW SXP + pxGrid 2.0',
          'Бюджет TCAM і кешу: C9300/C9500 Security/SGACL TCAM <40% | CTS Environment Data TTL 7 діб (604 800s) | CoA Type: лише No CoA / Reauth (нуль Port-Bounce)',
          'Статичний захист OT DAI/IPSG: `arp access-list PLC_CELL_A` + `ip arp inspection filter ... static` + `switchport port-security maximum 1` на портах не-802.1X PLC'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ТОПОЛОГІЯ OT MANUFACTURING NAC І TRUSTSEC SGT/SXP ===\n' +
          '  [Cell-A PLC 10.60.1.15 (MAB+DAI+SGT 100)]      [Cell-B CNC 10.60.1.140 (MAB+SGT 101)]\n' +
          '             | (Zero CoA-Bounce, Passive Sensor)              |\n' +
          '  [IE3400 / C9200 (Non-CMD)]---(SXP TCP/64999)--->[C9300/C9500 Core (Inline CMD + SGACL vlan-list 300)]\n' +
          '                                                              |                   |\n' +
          '                                               [Local L3 OT PSN .21]     [L3.5 IDMZ NGFW (pxGrid/SXP)]\n\n' +
          '=== ПЕРЕВІРКА БЕЗПЕКИ OT І TRUSTSEC (SIMULATED EVIDENCE) ===\n' +
          '1. Ізоляція горизонтального трафіку у VLAN: підміна пристрою у `VLAN 300` (`Unknown SGT 0` або `Cell-B SGT 101`) зі спробою TCP/44818 (`EtherNet/IP`) до `Cell-A PLC` (`SGT 100`) збільшує лічильник `Deny` у `show cts role-based counters` на `C9300` (`cts role-based enforcement vlan-list 300` активний), тоді як `SGT 110 HMI -> SGT 100 PLC` проходить вільно.\n' +
          '2. Аудит SXP і бюджету TCAM: `show cts sxp connections brief` підтверджує `On` (`TCP/64999`) до `IDMZ NGFW` та `IE3400`; `show platform hardware fed switch active fwd-asic resource tcam utilization` показує `Security ACL/SGACL TCAM` на рівні `32%` (`0` переповнень).\n' +
          '3. Нульовий CoA Bounce і пасивна безпека: перекласифікація тестового PLC через потік `pxGrid` `Cyber Vision` оновлює профіль в ISE через `No CoA / Reauth` із `0 ms` втрати носія (`last link flap` на `Gi1/0/5` без змін).\n' +
          '4. Автономність при обриві WAN і відкат `<30 хв`: ізоляція WAN зберігає локальний L3 `PSN` + 7-денний кеш `CTS` із `0` збоями PLC; `no cts role-based enforcement vlan-list 300` / оновлення матриці `Permit IP` в ISE знімає блокування за `5 хв`.'
      }
    },
    'arch-nac-ha-psn-vip-coa-blackout': {
      title: 'Відмовостійка багаторегіональна архітектура ISE 3.4: F5 VIP SNAT проти нативного RADIUS, маршрутизація CoA (UDP 3799 vs 1700) і WAN Critical-Auth',
      roleFocus: 'Principal NAC Availability & ADC Integration Architect · Cisco ISE 3.4, F5 BIG-IP та Catalyst 9000/9800',
      businessDrivers:
        'Усунути хронічні періодичні зриви `EAP-TLS` (`5440 Endpoint abandoned EAP session`), тихі відмови карантину `CoA` за балансувальниками навантаження, розходження бази даних через split-brain PAN та 45-секундні затримки на порт під час відмов вузлів ISE або обривів WAN у багаторегіональній мережі з дротовими Catalyst 9000 і контролерами Catalyst 9800 WLC.',
      requirements: [
        'ADR: Нативний multi-server RADIUS на Catalyst проти F5 BIG-IP L4 VIP: перевести всі дротові комутатори `C9200`/`C9300`/`C9500` на нативний `aaa group server radius` (`load-balance method least-outstanding batch-size 25` + `automate-tester` + `deadtime 5`) напряму до регіональних IP PSN, усуваючи точку відмови ADC і асиметрію CoA. Використовувати F5 BIG-IP RADIUS VIP виключно там, де концентрація `C9800` WLC / VPN реально потребує абстракції VIP.',
        'Усунення пасток F5 BIG-IP Persistence і SNAT: для WLC/VPN за F5 BIG-IP заборонити чистий Round-Robin і чисту persistence за Source-IP (яка привʼязує весь `C9800` WLC до одного PSN!). Налаштувати **`Calling-Station-Id` + `Framed-IP`/`State` iRule/RADIUS persistence (таймаут `>=120 s`)**, щоб багатопакетний обмін `EAP-TLS`/`TEAP` лишався на одному PSN для клієнта за рівномірного розподілу сесій. Вимкнути `SNAT AutoMap` через L3 direct-return (або узгодити `NAS-IP-Address` + профілі F5/NAD), щоб ISE бачив реальний IP комутатора/WLC.',
        'Узгодження маршрутизації та портів CoA (`UDP 1700` проти `UDP 3799`): уніфікувати порти CoA — Catalyst IOS-XE `aaa server radius dynamic-author` типово слухає **`UDP 1700`**, тоді як `RFC 5176` / `C9800` / мульти-вендорні системи часто використовують **`UDP 3799`**. Виставити відповідний порт в ISE `Network Devices -> Advanced Settings`, контролювати правила фаєрвола та додати **КОЖЕН фізичний IP PSN** у `dynamic-author` на комутаторах/WLC (або маршрутизувати зворотний CoA через F5), адже PSN ініціює CoA зі свого реального IP, а не з VIP.',
        'Запобігання split-brain ISE PAN: впровадити **3-вузловий кворум** (`Primary PAN` + `Secondary PAN` + незалежний вузол `Health-Check Witness`) перед увімкненням PAN Auto-Failover (`MnT` залишається active/active), пояснивши ризик розходження БД політик при двовузловому WAN-розділенні.',
        'Швидке виявлення мертвих PSN і виживання при блекауті WAN (`Voice` + `Data`): задати `radius-server dead-criteria time 5 tries 3`, `deadtime 5` і `automate-tester username ise-probe probe-on`, щоб мертвий PSN позначався `DEAD` за `~15s`. В IBNS 2.0 `AAA_DOWN` активувати `CRITICAL_DATA_TMPL` (`VLAN 900` + обмежений `ACL_CRITICAL_AUTH`), зберігати `Voice VLAN` через `authentication event server dead action authorize voice` і гарантувати повернення через **`event aaa-available` -> `clear-session`**.'
      ],
      constraints: [
        'Закон закріплення багатопакетного EAP: будь-який L4 балансувальник, що розкидає послідовні кадри `Access-Challenge`/`Access-Request` однієї сесії `EAP-TLS` на різні PSN, спричиняє миттєву відмову TLS-контексту.',
        'Правило фаєрволів та асиметричного CoA: якщо F5 виконує SNAT вхідного RADIUS (`WLC -> F5 -> PSN`), а PSN шле CoA (`PSN -> WLC`) напряму в обхід F5, контролер чи фаєрвол відкине CoA без прямого маршруту та явної довіри до фізичних IP PSN.',
        'Баланс безпеки та відновлення Critical-Auth: заборонено ставити `permit ip any any` в `ACL_CRITICAL_AUTH` на критичних портах, але й пропуск `aaa-available clear-session` назавжди залишить філії у Critical VLAN після відновлення WAN.'
      ],
      deliverables: [
        'ADR відмовостійкості ISE 3.4: порівняння нативного `least-outstanding` на дротових Catalyst проти F5 BIG-IP `Calling-Station-Id` VIP для WLC.',
        'Специфікація F5 RADIUS Persistence, No-SNAT маршрутизації та довіри/портів `CoA` (`UDP 1700` проти `3799`).',
        'Профіль Catalyst 9000 `dead-criteria` / `automate-tester` та IBNS 2.0 `AAA_DOWN` + `Voice` + `aaa-available` відновлення.',
        'Runbook випробувань відмов HA і розділення мережі (`# (Simulated evidence)` для падіння PSN, виводу пулу F5, захисту від split-brain PAN, CoA портів і відновлення з Critical-Auth).'
      ],
      gradingRubric: [
        {
          criterion: 'Володіння вибором Native NAD Server-Group vs F5 VIP і SNAT',
          weight: '30%',
          expectation: 'Обирає нативний `least-outstanding` для дротових комутаторів, вирішує злипання WLC на одному PSN через `Calling-Station-Id` persistence (`>=120s`) та усуває приховування IP через SNAT.'
        },
        {
          criterion: 'Маршрутизація CoA та узгодження UDP 3799 vs 1700',
          weight: '25%',
          expectation: 'Вносить кожен фізичний IP PSN у `dynamic-author`, узгоджує Catalyst `UDP 1700` і `RFC 5176 UDP 3799` між NAD/ISE/фаєрволами та прибирає асиметричні NAT-дропи CoA.'
        },
        {
          criterion: 'Кворум PAN і стійкий Critical-Auth при блекауті WAN',
          weight: '25%',
          expectation: 'Вимагає 3-й Witness-вузол для PAN Auto-Failover, налаштовує `dead-criteria`/`automate-tester` (`~15s`), зберігає Voice VLAN в `AAA_DOWN` і обовʼязково додає `aaa-available clear-session`.'
        },
        {
          criterion: 'Операційна безпека та імітовані докази',
          weight: '20%',
          expectation: 'Застосовує обмежений `ACL_CRITICAL_AUTH`, відкат конфігів F5/AAA за `<30 хв` (`configure replace` / повернення пулу) і відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Дротові комутатори Catalyst переведено на нативний `aaa group server radius` (`load-balance method least-outstanding batch-size 25`, `deadtime 5`, `automate-tester`) безпосередньо до регіональних PSN, а контролери `C9800` WLC обслуговуються через F5 BIG-IP (`No SNAT` маршрутизований L3 VIP із `Calling-Station-Id` persistence `180s`). Узгоджено порти CoA (`UDP 1700` на дротових Catalyst 9K, `UDP 3799` на `C9800` за RFC 5176) із додаванням кожного фізичного IP PSN у `dynamic-author`. Перемикання Primary/Secondary PAN спирається на ізольований 3-й Health-Check Witness (`DC-COLO`), а філії використовують `dead-criteria time 5 tries 3` + `CRITICAL_DATA_TMPL` (`VLAN 900` + збереження `Voice` + `aaa-available clear-session`).',
        addressingMatrix: [
          'Кворум ISE і регіональні PSN: DC-EU PAN-1 10.200.50.11 | DC-US PAN-2 10.201.50.11 | Colo Witness-3 10.202.50.15 | EMEA PSN .21-.22 | AMER PSN .21-.22',
          'F5 RADIUS VIP для WLC (No SNAT / Calling-Station-Id 180s): VIP 10.200.55.10:1812/1813 -> Pool PSN-EU-1 (.21) + PSN-EU-2 (.22) | WLC Source 10.200.40.10',
          'Довіра й порти CoA: Catalyst 9K Wired `dynamic-author` UDP 1700 -> .21, .22, .21(US), .22(US) | C9800 WLC RFC 5176 UDP 3799 -> усі фізичні PSN',
          'Детекція мертвих серверів на NAD: `radius-server dead-criteria time 5 tries 3` | `deadtime 5` | `automate-tester username ise-probe probe-on` (~15s mark-dead)',
          'Філіальний Critical-Auth: VLAN 900 (CRITICAL_DATA_TMPL + ACL_CRITICAL_AUTH) | Voice VLAN 110 збережено | `event aaa-available clear-session`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== БАГАТОРЕГІОНАЛЬНА ТОПОЛОГІЯ ISE HA, F5 VIP І CRITICAL-AUTH ===\n' +
          '  [C9300 Wired Closets]--(Native least-outstanding, CoA UDP 1700)----+---> [PSN-EU-1 .21]  [PAN-1 .11]\n' +
          '                                                                     |                     |\n' +
          '  [C9800 WLC Cluster]----(F5 VIP .55.10, Calling-Station-Id, NoSNAT)-+---> [PSN-EU-2 .22]  [Witness-3 .15]\n' +
          '                         <--(CoA UDP 3799 Direct from Physical PSN IP)--+                   |\n' +
          '  [Branch WAN Blackout] -> deadtime 5 + CRITICAL_DATA_TMPL (VLAN 900 + Voice 110)          [PAN-2 .11]\n\n' +
          '=== ЧЕКЛІСТ ВІДМОВ HA ТА COA (SIMULATED EVIDENCE) ===\n' +
          '1. Тест F5 Calling-Station-Id і парності CoA: `200` бездротових клієнтів за одним `C9800` WLC розподіляються ~50/50 між `PSN-1` та `PSN-2` (`0` помилок `5440 EAP abandoned`); карантин ANC надсилає CoA `UDP 3799` з `.22` напряму на WLC із `CoA-ACK` (`0` дропів SNAT).\n' +
          '2. Збій дротового PSN і швидкість `automate-tester`: блокування `UDP 1812` до `PSN-1` переводить `PSN-1` у `DEAD` у `show aaa servers` за `15s` і перемикає сесії на `PSN-2` (без 45s зависань на порт).\n' +
          '3. Блекаут WAN і відновлення Critical-Auth: відключення WAN до обох PSN переводить нові ноутбуки в `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`), залишаючи телефони `Voice VLAN 110` на звʼязку; відновлення WAN запускає `aaa-available` `clear-session`, повертаючи `SGT 10` за `60s`.\n' +
          '4. Захист від split-brain PAN при WAN-розділенні й відкат: ізоляція каналу `DC-EU` зберігає звʼязок `Witness-3` із `PAN-1` -> `PAN-2` лишається `Secondary` (`0` розходжень БД); відкат за `<15 хв` через `configure replace flash:pre-ha-nac.cfg force`.'
      }
    },
    'arch-nac-multivendor-clearpass-ise-migration': {
      title: 'Мультивендорна трансформація NAC: міграція Catalyst+ISE <-> Aruba CX+ClearPass, мапінг dACL/SGT -> DUR та інтеграція з pxGrid/NGFW',
      roleFocus: 'Principal Multivendor NAC & Segmentation Architect · Cisco ISE 3.4, Aruba ClearPass 6.12, AOS-CX 10.13 та Catalyst 9000',
      businessDrivers:
        'Уніфікувати політики доступу в обʼєднаній після злиття мережі, що поєднує штаб-квартиру `Catalyst 9300/9500 + Cisco ISE 3.4` і придбані майданчики `HPE Aruba AOS-CX 6300/8360 + ClearPass 6.12`, провівши контрольовану багатохвильову міграцію до стандартизованої мультивендорної архітектури без перевипуску 25 000 сертифікатів `EAP-TLS`, збоїв `DUR`/`dACL` чи втрати контексту користувачів на фаєрволах `PAN-OS` / `Firepower`.',
      requirements: [
        'Розділена міграція control plane і заміни комутаторів: суворо заборонити одночасну заміну платформи NAC (`ISE <-> ClearPass`) І комутаторів доступу (`Catalyst <-> AOS-CX`) в одне вікно робіт. Спочатку виконати **Хвилю A (переключення NAC control plane)** на існуючому залізі, а **Хвилю B (оновлення комутаторів)** — лише після 14-денного стабільного періоду.',
        'Безперервність X.509 `EAP-TLS` сертифікатів і довіри: уникнути перевипуску 25 000 клієнтських сертифікатів шляхом імпорту однакового Enterprise Root + Issuing Sub-CA у Trust List ОБОХ систем (ISE і ClearPass) та випуску серверних RADIUS-сертифікатів від спільного Sub-CA з SAN, що збігаються із закріпленими іменами в MDM (`nac-radius*.corp.example` / `ise-psn*.corp.example`).',
        'Трансляція політик (`dACL`/`SGT` <-> ClearPass `DUR` і `UBT`): зіставити `dACL` Cisco (`ip:inacl` всередині `Access-Accept`) із **Downloadable User Roles (`DUR`)** ClearPass на `AOS-CX` — обовʼязково налаштувавши доступність **`HTTPS (TCP/443)`** від `AOS-CX` до ClearPass Policy Manager (`CPPM`) і довіру до HTTPS-сертифіката CPPM (`crypto pki ta-profile` на `AOS-CX`), адже `AOS-CX` витягує `DUR` окремо після RADIUS `Access-Accept`! Задокументувати відсутність прямої сумісності між Cisco `0x8909` CMD SGT та Aruba `UBT` (`GRE/PAPI`), вимагаючи L3-стику через NGFW.',
        'Крос-вендорна узгодженість CoA, `TACACS+` і черговості методів: узгодити порти CoA (`UDP 1700` Catalyst проти `UDP 3799` ClearPass/AOS-CX за RFC 5176), усюди ввімкнути `RADIUS Accounting` (обовʼязково для відстеження сесій CoA у ClearPass), зіставити `AOS-CX` `aaa authentication port-access auth-precedence` із паралельним `IBNS 2.0 C3PL` та перенести `ISE TACACS+ Command Sets` у ClearPass TACACS+ Enforcement Profiles.',
        'Безперервність контексту на фаєрволах (`pxGrid 2.0` / `SXP` / ClearPass `User-ID` і `FSSO`): уникнути сліпих зон у політиках `Palo Alto PAN-OS` та `Cisco Firepower (FTD)` під час перехідного періоду, запустивши паралельні потоки ідентичності (`ISE pxGrid 2.0` + `ClearPass Syslog/REST User-ID` або AD/GlobalProtect) у спільні зони NGFW до вимкнення старого NAC.'
      ],
      constraints: [
        'Пастка HTTPS-залежності ClearPass `DUR`: на відміну від Cisco `dACL`, що передаються прямо в пакеті RADIUS UDP `1812`, `AOS-CX` завантажує ClearPass `DUR` асинхронно по **`HTTPS TCP/443`** — блокування `443` або відсутній `ta-profile` кореневого/Sub-CA сертифіката CPPM на `AOS-CX` зриває призначення ролі в 100% випадків попри успішний RADIUS Accept.',
        'Несумісність дротового SGT <-> Aruba Role: спроба прокинути кадри Cisco TrustSec `0x8909` CMD у транки `AOS-CX` відкидає чи обрізає теги — забезпечуйте крос-вендорну мікросегментацію на маршрутизованих межах NGFW через `pxGrid`/`SXP`/`User-ID` до уніфікації комутаторів.',
        'Ризик split-brain Publisher/PAN: ніколи не вмикайте автоматичне підвищення ClearPass Standby Publisher або ISE PAN Auto-Failover через двовузловий WAN-канал без суворого кворуму/ізоляції.'
      ],
      deliverables: [
        'Виконавчий ADR-порівняння (`Cisco ISE 3.4` проти `Aruba ClearPass 6.12`) щодо мультивендорної підтримки NAD (`DUR` проти `dACL`/`SGT`), ліцензування TACACS+, екосистеми `pxGrid`/Extensions та TCO.',
        'План відокремлених хвиль міграції (`Хвиля 0 паритет PKI` -> `Хвиля 1 пілотний перехід NAC` -> `Хвиля 2 заміна комутаторів` -> `Хвиля 3 переключення фідів фаєрвола`).',
        'Матриця відповідності атрибутів і протоколів (`IBNS 2.0` <-> `AOS-CX Port-Access`, `dACL/SGT` <-> `DUR/UBT`, `UDP 1700` <-> `3799`, `pxGrid` <-> `PAN-OS User-ID`).',
        'План перевірки співіснування та відкату за `<30 хв` (`# (Simulated evidence)` для `EAP-TLS` без перевипуску, завантаження `DUR TCP/443`, парності `CoA` та збереження `User-ID` на NGFW).'
      ],
      gradingRubric: [
        {
          criterion: 'Розділена послідовність міграції та виконавчий ADR',
          weight: '25%',
          expectation: 'Чітко відокремлює перемикання control plane NAC від заміни комутаторів по різних хвилях та обʼєктивно порівнює `ISE` (`TrustSec`/`SD-Access`) і `ClearPass` (мультивендорний `DUR`/вбудований `TACACS+`).'
        },
        {
          criterion: 'Мапінг dACL/SGT <-> ClearPass DUR/UBT і неперервність PKI',
          weight: '30%',
          expectation: 'Враховує залежність `DUR` від `HTTPS TCP/443` + `ta-profile`, уникає несумісності `0x8909` CMD проти `UBT` та зберігає наявні 25 000 клієнтських сертифікатів `EAP-TLS`.'
        },
        {
          criterion: 'Узгодження CoA, Auth-Precedence і контексту фаєрвола',
          weight: '25%',
          expectation: 'Зводить `UDP 1700` і `3799`, вимагає `RADIUS Accounting`, зіставляє `C3PL` із `AOS-CX auth-precedence` і зберігає фіди `pxGrid`/`User-ID` на `PAN-OS`/`FTD` без збоїв змішаних політик.'
        },
        {
          criterion: 'Дисципліна відкату та імітована валідація',
          weight: '20%',
          expectation: 'Тримає дубльовані записи NAD в обох NAC для повернення за `<15 хв`, включає негативні тести ізоляції та відтворювані перевірки `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Міграція без перевипуску клієнтських сертифікатів будується на імпорті спільного Enterprise Root/Issuing Sub-CA в `Cisco ISE 3.4` (`DC-EU`) та `Aruba ClearPass 6.12` (`Publisher/Subscribers`) із випуском RADIUS-сертифікатів під спільні закріплені в MDM SAN (`nac-radius.corp.example`). Переключення NAC (Хвиля 1 через `Monitor -> Low-Impact -> Enforced`) відокремлене від заміни комутаторів (Хвиля 2 `Catalyst -> AOS-CX`). На `AOS-CX` налаштовано `crypto pki ta-profile` і доступ `TCP/443` до ClearPass для `DUR`, `RADIUS Accounting` + `UDP 3799` CoA, а паралельні потоки `ISE pxGrid` і `ClearPass User-ID` живлять `PAN-OS` NGFW із відкатом групи серверів за `<15 хв`.',
        addressingMatrix: [
          'Співіснуючі кластери NAC: Cisco ISE 3.4 PSNs 10.200.50.21-22 (CoA 1700/3799) | Aruba ClearPass 6.12 Pub/Sub 10.204.50.11-12 (CoA 3799 + DUR HTTPS TCP/443)',
          'Спільна довіра PKI (нуль перевипуску клієнтам): Enterprise Sub-CA імпортований в ISE та CPPM | RADIUS EAP Cert SAN: DNS:nac-radius01..04.corp.example (<=397d)',
          'DUR та фіди фаєрвола: AOS-CX -> ClearPass HTTPS 443 (`ta-profile CPPM_WEB`) | ISE pxGrid 2.0 + CPPM Syslog/API -> PAN-OS HA (10.251.10.4-5)',
          'Таблиця трансляції політик: ISE `Corp-SGT-10 / dACL` <-> CPPM `DUR_CORP_ROLE` | ISE `IoT-MAB-dACL` <-> CPPM `DUR_IOT_RESTRICTED` або `UBT_IOT_GW`',
          'Якір відкату: синхронні секрети NAD в обох кластерах ISE і ClearPass -> повернення `aaa group` / `radius-server host` за `<15 хв`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== МУЛЬТИВЕНДОРНА ТОПОЛОГІЯ МІГРАЦІЇ ISE <-> CLEARPASS ===\n' +
          '  [Shared Enterprise AD CS / Intune PKI (Zero Endpoint Re-Enroll)]\n' +
          '                 | (Trust List + SAN Parity)\n' +
          '  [Cisco ISE 3.4 (PSNs .21-.22)] <====(Coexistence)====> [Aruba ClearPass 6.12 (Pub/Sub .11-.12)]\n' +
          '         | Catalyst 9300 (dACL/SGT)                             | AOS-CX 6300 (DUR HTTPS 443 + CoA 3799)\n' +
          '         +-------> [pxGrid 2.0 / SXP] --------> [PAN-OS NGFW] <------ [CPPM User-ID Context] <-------+\n\n' +
          '=== ПРИЙМАЛЬНЕ ТЕСТУВАННЯ СПІВІСНУВАННЯ ТА МІГРАЦІЇ (SIMULATED EVIDENCE) ===\n' +
          '1. Переключення `EAP-TLS` без перевипуску: перенаправлення тестової шафи `AOS-CX-04` з `ISE` на `ClearPass` успішно автентифікує робочі ноутбуки Intune `EAP-TLS` із першого підключення (`Access Tracker: Accept`) без запитів довіри чи заміни сертифікатів.\n' +
          '2. Перевірка HTTPS `DUR` і CoA у ClearPass: `show port-access clients` на `AOS-CX` відображає `DUR_CORP_ROLE (Downloaded)` через `TCP/443` (`CPPM_WEB` `ta-profile` валідний); `CoA-Reauth` по `UDP 3799` оновлює роль після фіксації сесії через `RADIUS Accounting-Start`.\n' +
          '3. Неперервність `User-ID` на межі NGFW: потоки від користувача `Catalyst SGT 10` (`pxGrid`) та користувача `AOS-CX DUR_CORP_ROLE` (`CPPM User-ID`) обидва зіставляються з групою `corp-users` на `PAN-OS` (`show user ip-user-mapping all`), тоді як `Guest` блокується до `OT` (`негативний контроль PASS`).\n' +
          '4. Тренувальний відкат за `<15 хв`: повернення `aaa group server radius` на `AOS-CX-04` назад до попереднього профілю `ISE` відновлює стару авторизацію `dACL` за `8 хв` (`configure replace` / checkpoint rollback).'
      }
    }
  });

  Object.assign(root.uk.interviewPanels, {
    'cisco-nac-eap-teap-pki-panel': {
      title: 'Principal · EAP-TLS SAN/EKU, збій PEAP під Credential Guard -> TEAP Chaining і таймаут OCSP/CRL',
      brief:
        'Після оновлення бази безпеки Windows 11 і ротації PKI ноутбуки миттєво втрачають корпоративний Wi-Fi `PEAP-MSCHAPv2`, свіжі SCEP-пристрої проходять TLS, але падають на зіставленні з AD за `KB5014754`, пристрої Apple macOS/iOS тихо обривають `EAP-TLS` із новим сертифікатом ISE PSN за живого Windows, а коротке обслуговування OCSP блокує 100% входів у кампусі. Дай 1-хвилинний Principal-тріаж і рішення.',
      answer:
        'Розділи всі чотири рівні PKI та EAP: (1) Windows 11 Credential Guard ізолює хеші NTLM у VBS/LSA, назавжди ламаючи `PEAP-MSCHAPv2` — мігруй на **`EAP-TLS`** або **`TEAP` (`RFC 7170`)** із внутрішнім ланцюжком **`EAP-TLS` chaining** (`Machine Cert + User Cert` в одному зовнішньому тунелі TLS 1.2/1.3 на ISE 3.4); (2) суворе зіставлення `KB5014754` вимагає розширення **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** у SAN шаблону AD CS / Intune SCEP (а чисто хмарні пристрої Entra ID маршрутизуй через Intune MDM API + Certificate SAN замість AD `SamAccountName`); (3) Apple відхиляє серверні сертифікати `EAP Authentication` строком `>397/398` днів, без EKU `serverAuth`, без точного `DNS:` SAN чи без повного ланцюжка Intermediate Sub-CA — закріплюй в MDM ОБИДВА: Root CA і явний список імен `ise-psn*.corp.example`; і (4) не залишай ISE `Certificate Authentication Profile` у режимі жорсткого скидання `Hard-Fail OCSP` без резерву — налаштуй чистий HTTP `CDP` (`http://pki.corp.example/...` без перехоплення проксі) та кешування CRL із плавним fallback.'
    },
    'cisco-nac-ibns2-rollout-triage-panel': {
      title: 'Senior · IBNS 2.0 C3PL паралельний 802.1X/MAB, Multi-Domain Phone+PC та перехід Monitor -> Low-Impact -> Closed',
      brief:
        'Під час міграції на IBNS 2.0 на `Catalyst 9300` (`IOS-XE 17.15`) зчитувачі перепусток і принтери чекають 90 секунд при підключенні, підключення ноутбука за IP-телефоном Cisco зриває роботу ПК або блокує порт, а керівництво вимагає перескочити одразу з відкритих портів у `Closed Mode` у понеділок зранку. Проведи тріаж і захисти безпечну послідовність.',
      answer:
        'Виправ логіку IBNS 2.0 та впорядкуй хвилі: (1) послідовна схема 802.1X-потім-MAB чекає `3x 30s` таймерів `tx-period` — запускай одночасно `10 authenticate using dot1x priority 10` та `20 authenticate using mab priority 20` в `event session-started`, щоб MAB авторизував IoT за `<1 s`, доки 802.1X слухає EAPOL; (2) на портах із `1x IP Phone + 1x PC` задай `authentication host-mode multi-domain` (`multi-auth` лише для хабів/док-станцій із багатьма MAC) і ЗАБОРОНИ `CoA-Port-Bounce` на цих портах, адже скидання фізичного лінка обриває й телефонну розмову, і сесію ноутбука — використовуй єдиний VLAN + `dACL`/`SGT` із `CoA-Reauth`; (3) заветуй стрибок у `Closed Mode`: проводь шафи через **`Monitor Mode`** (`authentication open` + дозвільне правило) -> **`Low-Impact Mode`** (`open` + `PREAUTH_ACL` для DHCP/DNS/AD/CDP/ISE до видачі `dACL`) -> **`Closed Mode`** (`access-session closed`) лише після `<0.5%` невідомих і перевіреного `AAA_DOWN` Critical Auth.'
    },
    'cisco-nac-profiling-dacl-coa-panel': {
      title: 'Senior · Ризики спуфінгу MAB, Randomized MAC (LAA), масштаб dACL TCAM та поломка CoA UDP 3799/1700 + SNAT',
      brief:
        'Аудитор відключає коридорну IP-камеру і клонує її MAC на ноутбук для обходу MAB, сучасні BYOD-смартфони щодня повертаються як `Unknown` через `Randomized MAC`, шафи `Catalyst 9200/9300` сигналять про переповнення Security ACL TCAM через детальні `dACL`, а CoA-карантини ISE падають по таймауту через F5 VIP / фаєрвол. Розвʼяжи всі чотири проблеми.',
      answer:
        'Закрий усі чотири вразливості й обмеження: (1) проти спуфінгу MAB заміни профайлінг за одним OUI (`CF=10`) на багатосенсорний `Device Sensor` (`CDP`/`LLDP`/`DHCP Option 55/60`), зафіксуй порти через `single-host` + `port-security`/групу ISE, звузь `dACL`/`SGT` камери виключно до IP/RTSP-портів NVR та увімкни `DAI` + `IPSG`; (2) `LAA` Randomized MAC (другий hex-символ `2/6/A/E`) ламає привʼязку за MAC — переводь BYOD на `802.1X EAP-TLS`/`PEAP` або портал `CWA`, привʼязаний до користувача/сертифіката; (3) довгі унікальні `dACL` (`xACSACLx`) вичерпують `UADP` Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`) — консолідуй у попередньо налаштовані **Named Switch ACL** або **TrustSec SGT/SGACL**; і (4) полагодь CoA, узгодивши **`UDP 1700` (стандарт Catalyst) проти `UDP 3799` (RFC 5176 / C9800 / ClearPass)** між NAD, ISE і фаєрволами, додавши КОЖЕН фізичний IP PSN під `aaa server radius dynamic-author` (а не лише F5 VIP!) та прибравши `SNAT`, що маскує реальний IP комутатора/WLC.'
    },
    'cisco-nac-trustsec-macsec-panel': {
      title: 'Principal · Ключі й MTU 802.1AE MACsec MKA проти TrustSec Inline CMD, SXP TCP/64999 і SGACL TCAM на C9200/C9300',
      brief:
        'Увімкнення `802.1AE MACsec` + `TrustSec Inline CMD` на оптиці між будівлями ламає OSPF і великі TLS-потоки, хости всередині одного VLAN у `SGT 10` пробиваються до `SGT 20` попри правило Deny в SGACL, сесії `SXP` падають крізь фаєрвол, а комутатори `C9200`/`C9300` попереджають про брак SGACL TCAM. Поясни кожен механізм і лікування.',
      answer:
        'Розмежуй канальне шифрування, точку застосування SGACL, транспорт SXP та ASIC TCAM: (1) `802.1AE MACsec` (узгодження ключів `MKA` CKN/CAK, `GCM-AES-128/256`, накладні витрати `~32B` SecTAG+ICV) разом із `TrustSec CMD` (`8B` EtherType `0x8909`) розширюють кадр на `~40B` — підніми фізичний MTU проміжних L2/Metro-E каналів (`>=1548–1600B` або jumbo `9000B`), узгодь ключі `MKA`/SCI й памʼятай, що проміжні не-CTS комутатори обрізають `0x8909` CMD (а MACsec працює лише hop-by-hop); (2) SGACL застосовуються на виході ЛИШЕ для L3-маршрутизованих потоків, доки явно не ввімкнеш **`cts role-based enforcement vlan-list <vlans>`** для трафіку всередині VLAN (і переконайся, що `cts role-based monitor` вимкнений після перевірки!); (3) `SXP` працює по **`TCP/64999`** — відкрий двосторонній `64999`, узгодь паролі/версії (`SXPv4`/`v5`) і будуй ієрархію Speaker/Listener на агрегації замість full mesh; (4) групуй матрицю SGACL за функціональними ролями, контролюючи `show platform hardware fed switch active fwd-asic resource tcam utilization` і межі `Catalyst 9200` відносно `C9300`/`C9500`.'
    },
    'cisco-nac-ha-wan-critical-auth-panel': {
      title: 'Principal · Розділення PAN/MnT/PSN ISE при аварії WAN, Critical-Auth VLAN виживання та збереження голосу',
      brief:
        'Обрив WAN ізолює 12 філій від головного ЦОД: Secondary PAN самовільно підвищується і розходиться з Primary PAN, комутатори зависають по 45 секунд на кожному порту перед переходом на PSN-2, нові ноутбуки в філіях блокуються, IP-телефони втрачають Voice VLAN, а після відновлення WAN філії назавжди застрягають у Critical VLAN. Виправ усі пʼять збоїв.',
      answer:
        'Застосуй усі пʼять механізмів HA й живучості: (1) НІКОЛИ не вмикай ISE PAN Automatic Failover лише на двох вузлах — обовʼязковий 3-й незалежний **Health-Check Witness** в окремому домені відмов (регіональні PSN продовжують автентифікацію автономно навіть без PAN); (2) прибери 45-секундне гальмування на порт через `radius-server dead-criteria time 5 tries 3`, `deadtime 5` і `automate-tester username ise-probe probe-on` в `aaa group server radius` (`load-balance method least-outstanding`), щоб мертвий PSN позначався один раз за `~15s`; (3) в IBNS 2.0 `AAA_DOWN` (`match result-type aaa-timeout`) активуй `CRITICAL_DATA_TMPL` (`VLAN 900` + обмежений `ACL_CRITICAL_AUTH`, не `permit ip any any`) І збережи IP-телефони через `authentication event server dead action authorize voice`; та (4) обовʼязково додай **`event aaa-available` -> `clear-session`** (або `reinitialize`), щоб після відновлення WAN/PSN порти автоматично поверталися до повного 802.1X/dACL/SGT.'
    },
    'cisco-nac-ot-clearpass-arch-panel': {
      title: 'Architect · Безпека OT NAC на 50 заводах, міграція на ClearPass DUR та виконавчі компроміси',
      brief:
        'Захисти дорожню карту перед CISO та VP Operations: (1) чому `Closed Mode 802.1X`, `CoA-Port-Bounce` і активне сканування Nessus/Nmap заборонені в цехах PLC L1/L2, (2) як заводи витримують 72-годинний блекаут WAN, (3) що ламається при трансляції `Catalyst+ISE dACL/SGT` у `Aruba AOS-CX+ClearPass DUR`, і (4) як провести міграцію без масової заміни сертифікатів чи простою.',
      answer:
        'Сформулюй комплексну відповідь рівня Architect: (1) промислові PLC (`PROFINET`/`EtherNet/IP`) не мають 802.1X-суплікентів, падають від активних порт-сканів і зривають захисні таймери при 1–2s флапі `CoA-Port-Bounce` — захищай L1/L2 пасивним `Device Sensor` + `Cyber Vision`/`Claroty`/`Nozomi` через `pxGrid`, жорстким `single-host` MAB + `port-security`/статичним `DAI`/`IPSG` та L3.5 IDMZ NGFW; (2) локальні L3 OT `PSN`/Subscribers + локальні DHCP/DNS + `7-денний` кеш `CTS` і безпечний `Critical Auth` утримують виробництво автономно при ізоляції WAN; (3) міграція `dACL/SGT` у `AOS-CX + ClearPass DUR` потребує **`HTTPS TCP/443`** доступу та довіреного веб-CA (`crypto pki ta-profile`) на `AOS-CX`, обовʼязкового `RADIUS Accounting` для CoA `UDP 3799` (проти `UDP 1700` Catalyst) і трансляції через NGFW `pxGrid`/`User-ID`, бо Cisco `0x8909` CMD не сумісний напряму з Aruba `UBT`; і (4) розділяй міграцію NAC (`Хвиля A`) та заміну комутаторів (`Хвиля B`), імпортувавши спільний Enterprise PKI Sub-CA в обидві системи NAC без перевипуску клієнтських сертифікатів.'
    }
  });

  Object.assign(root.pl.academyProjects.architectureAssignments, {
    'arch-nac-greenfield-50site-eaptls-teap': {
      title: 'Projekt Greenfield 50-lokalizacyjnego systemu Enterprise 802.1X, EAP-TLS, TEAP i rozproszonego klastra ISE 3.4 PAN/MnT/PSN',
      roleFocus: 'Principal Enterprise Identity & NAC Architect · Cisco ISE 3.4 i Catalyst 9000 IOS-XE 17.15',
      businessDrivers:
        'Zastąpienie przestarzałych kluczy współdzielonych (PSK), zawodnych wdrożeń PEAP-MSCHAPv2 blokowanych przez Windows 11 Credential Guard oraz płaskich sieci VLAN dostępowych w 50 globalnych lokalizacjach (~35 000 punktów końcowych) rozproszoną architekturą Cisco ISE 3.4. Wdrożenie bezhasłowego EAP-TLS oraz łańcuchowania TEAP (RFC 7170) maszyna+użytkownik w oparciu o dwupoziomowe korporacyjne PKI (AD CS + Intune SCEP / Jamf), szablony IBNS 2.0 C3PL i etapowe podłączanie bez blokad użytkowników.',
      requirements: [
        'Rozmieszczenie person ISE 3.4 i limity opóźnień WAN: wdrożenie dedykowanych węzłów Primary/Secondary `PAN` (`DC-EU` i `DC-US`) z 3. niezależnym węzłem **Health-Check Witness** (`MnT` lub dedykowana VM-świadek w osobnej domenie awarii) przed włączeniem PAN Auto-Failover; uruchomienie aktywnych kolektorów logów `MnT` oraz regionalnych par `PSN` (`EMEA`, `AMER`, `APAC`) utrzymujących lokalny RADIUS RTT NAD-to-PSN `<50 ms` i replikację WAN PAN-to-PSN poniżej `<300 ms`.',
        'Rozwiązanie błędu Credential Guard przez EAP-TLS i TEAP Chaining (`RFC 7170`): wycofanie `PEAP-MSCHAPv2` (przerywanego przez izolację skrótów NTLM w Windows Credential Guard) na rzecz `EAP-TLS` (TLS 1.2/1.3 wg `RFC 9190` tam, gdzie wspierają to suplikanty) oraz **`TEAP`** realizującego **EAP Chaining** maszyna+użytkownik w jednym tunelu TLS (`Domain Computer + Domain User` vs `Corp Laptop + Contractor` vs `BYOD`) ze wsparciem szyfrów TLS 1.3 w `ISE 3.4`.',
        'Dwupoziomowe PKI (`AD CS` + `Intune SCEP` / `Jamf`) i Strong Mapping (`KB5014754`): wystawianie certyfikatów X.509 urządzeń i użytkowników z redundantnych Online Sub-CA podpiętych pod odseparowany Offline Root CA. Osadzenie **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** w szablonach SCEP/AD CS dla silnego mapowania (`KB5014754`), obsługa wyłącznie chmurowych laptopów **Entra-ID** przez **Intune MDM API + Certificate SAN** zamiast wyszukiwania w AD `SamAccountName`, oraz utrzymanie certyfikatów `EAP Authentication` ISE `<=397` dni z pełnym łańcuchem Sub-CA i listą nazw (`ise-psn*.corp.example`) w MDM dla Apple iOS/macOS.',
        'Odporność OCSP/CRL i łagodna weryfikacja unieważnień: publikacja `CDP` po nieszyfrowanym i nieprzechwytywanym przez proxy `http://pki.corp.example/pki/*.crl` osiągalnym z każdej podsieci PSN oraz konfiguracja buforowania CRL / łagodnego fallbacku w ISE `Certificate Authentication Profile` (bez twardego odrzucania przy chwilowej niedostępności OCSP, co blokuje 100% logowań 802.1X podczas prac PKI).',
        'Standard przełączników IBNS 2.0 `C3PL` i bezkolizyjne wdrażanie: ustandaryzowanie portów Catalyst 9200/9300/9500 (`IOS-XE 17.15`) na równoległe `dot1x (priority 10)` + `mab (priority 20)` w `event session-started`, natywnej grupy `aaa group server radius` z `ip radius source-interface Loopback0` i `automate-tester`, oraz ścieżki `Monitor Mode -> Low-Impact (PREAUTH_ACL) -> Closed Mode` z `AAA_DOWN` Critical Auth i wycofaniem szablonu w `<30 min`.'
      ],
      constraints: [
        'Separacja person ISE 3.4 i skalowanie: nigdy nie łącz `PAN`, `MnT` i obciążonych `PSN` na małej współdzielonej maszynie w skali 50 lokalizacji / 35 000 końcówek; niedobór RAM/IOPS lub WAN `>300 ms` zakłóci replikację bazy PAN i podgląd Live Logs.',
        'Dyscyplina weryfikacji serwera po stronie klienta: nigdy nie wyłączaj `"Validate Server Certificate"` w profilach Windows GPO / Intune / Jamf — zawsze przypinaj OBA elementy: Enterprise Root CA oraz jawne SAN `ise-psn*.corp.example` przeciwko atakom Evil-Twin.',
        'Warunki wstępne braku blokad: NIE włączaj `access-session closed` w pierwszym dniu ani nie pomijaj weryfikacji `KB5014754` SID SAN — każda szafa musi wykazać `>99%` skutecznej klasyfikacji w Monitor/Low-Impact przed przejściem do Closed Mode.'
      ],
      deliverables: [
        'Globalny projekt HLD rozproszonego wdrożenia ISE 3.4 (`PAN` + `Witness`, `MnT`, regionalne `PSN`, budżet opóźnień WAN oraz integracja `pxGrid`).',
        'Specyfikacja profili `EAP-TLS` / `TEAP` i PKI (`AD CS`, `Intune SCEP`, `KB5014754` SID URI, reguły Apple `<=397d` dla certyfikatu EAP oraz odporność HTTP `CDP`/OCSP).',
        'Ujednolicony wzorzec konfiguracji Catalyst 9000 `IBNS 2.0 (C3PL)` obejmujący `Monitor`, `Low-Impact (PREAUTH_ACL)`, `Closed`, `Multi-Domain` Phone+PC i `AAA_DOWN` Critical Auth.',
        'Runbook wdrożenia lokalizacji pilotażowej i testów akceptacyjnych (`# (Simulated evidence)` dla TEAP chaining, Entra-only auth, awarii OCSP i wycofania w `<30 min`).'
      ],
      gradingRubric: [
        {
          criterion: 'Architektura rozproszonych person ISE 3.4 i budżet WAN',
          weight: '25%',
          expectation: 'Prawidłowo rozdziela `PAN`, `MnT` i regionalne `PSN`, wymaga 3. węzła Health-Check Witness dla PAN Auto-Failover oraz pilnuje `<300 ms` replikacji WAN i `<50 ms` lokalnego RTT RADIUS.'
        },
        {
          criterion: 'TEAP Chaining, PKI (`KB5014754`) i odporność Apple/OCSP',
          weight: '30%',
          expectation: 'Zastępuje `PEAP-MSCHAPv2` pod Credential Guard, osadza `KB5014754` ObjectSID URI, obsługuje Entra-only przez MDM API, wymusza `<=397d` + przypięte SAN dla Apple i eliminuje pojedynczy punkt awarii OCSP.'
        },
        {
          criterion: 'Poprawność IBNS 2.0 C3PL i etapowania bez blokad',
          weight: '25%',
          expectation: 'Stosuje równoległe `dot1x` + `mab` w `event session-started`, natywny `automate-tester`/`deadtime`, `PREAUTH_ACL` w Low-Impact, reguły `Multi-Domain` Phone+PC i odzyskiwanie `aaa-available`.'
        },
        {
          criterion: 'Bezpieczeństwo rollbacku i symulowana walidacja',
          weight: '20%',
          expectation: 'Definiuje bramki Stop Gate, powrót `<30 min` (`open` Monitor override / `configure replace`), syntetyczną adresację i powtarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Wdrożenie 10-węzłowego klastra ISE 3.4 (`2x PAN` Primary/Secondary w `DC-EU`/`DC-US` + `2x MnT` + `1x Witness` w chmurze/Colo + `6x regionalnych PSN` dla EMEA/AMER/APAC). Punkty końcowe pobierają certyfikaty maszyn i użytkowników z `AD CS` / `Intune SCEP` (`KB5014754` SID SAN, czysty HTTP `CDP`) i uwierzytelniają się przez `TEAP` EAP-Chaining (`Machine EAP-TLS` + `User EAP-TLS`, usuwając błędy `PEAP-MSCHAPv2` przy Credential Guard). Laptopy Entra-only korzystają z ISE Intune MDM API. Szafy Catalyst 9200/9300/9500 działają w standardzie `IBNS 2.0 C3PL` z równoległym `dot1x`+`mab` przez fale `Monitor -> Low-Impact -> Closed`, z `AAA_DOWN` Critical Auth (`VLAN 900`) i rollbackiem `<30 min`.',
        addressingMatrix: [
          'Węzły administracyjne i auth ISE 3.4: DC-EU PAN-1 10.200.50.11, MnT-1 10.200.50.12 | DC-US PAN-2 10.201.50.11, MnT-2 10.201.50.12 | Witness-3 10.202.50.15 (kworum PAN Auto-Failover)',
          'Regionalne PSN (<50 ms lokalny RTT): EMEA PSN-1/2 10.200.50.21-22 | AMER PSN-3/4 10.201.50.21-22 | APAC PSN-5/6 10.203.50.21-22',
          'PKI i dystrybucja (corp.example): Offline Root CA (odizolowany) | Issuing Sub-CA 1/2 | CDP HTTP http://pki.corp.example/pki/subca.crl | Intune SCEP NDES 10.200.60.30',
          'Źródło RADIUS NAD i Critical Auth: Switch Lo0 10.250.<Site>.0/24 -> lokalna para PSN (UDP 1812/1813, CoA UDP 1700) | Critical Data VLAN 900 + Voice VLAN 110',
          'Standard EAP Server Cert SAN: DNS:ise-psn01.corp.example..ise-psn06.corp.example (ważność <=397d, serverAuth EKU, dołączony łańcuch Sub-CA)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== ARCHITEKTURA GREENFIELD 50 LOKALIZACJI ISE 3.4 I TEAP/EAP-TLS ===\n' +
          '  [Offline Root CA] ---> [AD CS Sub-CA + Intune SCEP] ---> (http://pki.corp.example CRL)\n' +
          '                                  |\n' +
          '  [DC-EU: PAN-1 + MnT-1] ===(<120ms)===[Witness-3 (Colo)]===(<120ms)===[DC-US: PAN-2 + MnT-2]\n' +
          '           | Config Sync                                                     |\n' +
          '  [EMEA PSNs .21-.22]           [AMER PSNs .21-.22]                 [APAC PSNs .21-.22]\n' +
          '           | RADIUS UDP 1812/1813 + CoA UDP 1700 (<25ms RTT)\n' +
          '  [50 lokalizacji: C9300/C9200 IBNS 2.0 C3PL Concurrent dot1x+mab -> TEAP Chaining / MAB]\n\n' +
          '=== WALIDACJA AKCEPTACYJNA BEZ BLOKAD (SIMULATED EVIDENCE) ===\n' +
          '1. Dowód TEAP Chaining i Credential Guard: laptop Windows 11 (`Credential Guard ON`) loguje się przez `TEAP`; ISE Live Logs pokazują `Machine Authentication Passed (EAP-TLS, KB5014754 SID verified)` + `User Authentication Passed (EAP-TLS)` -> Polityka `Corp-Full-SGT-10`, podczas gdy certyfikat prywatny na firmowym laptopie trafia do `TEAP-Partial-Chain-Quarantine`.\n' +
          '2. Weryfikacja Cloud-Only Entra i Apple macOS: laptop Entra-joined (bez obiektu w AD) przechodzi `EAP-TLS` + odpytanie Intune MDM `Compliant=true`; suplikant iOS/macOS akceptuje `<=397d` `ise-psn01.corp.example` SAN + przypięty Root CA bez monitów zaufania.\n' +
          '3. Odporność na awarię OCSP: zablokowanie portu `80/443` OCSP przy ważnym buforowanym HTTP CRL (`pki.corp.example`) zachowuje `100%` skuteczności nowych logowań `EAP-TLS`.\n' +
          '4. Szybkość równoległego MAB i rollback `<30 min`: podłączenie telefonu IP + PC (`Multi-Domain`) autoryzuje Voice `VLAN 110` (`MAB <1s`) + PC `TEAP`; cofnięcie `Low-Impact` do `Monitor` regułą nadrzędną ISE lub `configure replace flash:pre-nac.cfg force` przywraca otwarty dostęp w `<15 min`.'
      }
    },
    'arch-nac-brownfield-2000sw-phased-rollout': {
      title: 'Środowisko Brownfield 2 000 przełączników: fale przejścia Monitor -> Low-Impact -> Closed Mode, audyt portów i rollback <30 min',
      roleFocus: 'Principal Campus NAC Rollout & Operations Architect · Catalyst 9200/9300/9500 i ISE 3.4',
      businessDrivers:
        'Przekształcenie istniejącej infrastruktury 50 lokalizacji (~2 000 przełączników Catalyst 9200/9300/9500 i starszych 3850 z mieszanym IBNS 1.0, statycznym port-security i otwartymi portami) do deterministycznego trybu Closed Mode ISE 3.4 bez masowych blokad użytkowników, zrywania połączeń VoIP czy przestojów biur przy zakładach produkcyjnych. Wdrożenie zautomatyzowanego audytu portów, bezpiecznego CoA oraz przećwiczonego wycofania `<30 min` dla każdej fali.',
      requirements: [
        'Zautomatyzowany audyt wstępny portów i konfiguracji: wykonanie inspekcji read-only w Pythonie/Catalyst Center na wszystkich 2 000 przełącznikach przed zmianą portów — wskazanie starej składni `IBNS 1.0` (`authentication order dot1x mab`), konfliktów statycznego `switchport port-security` na portach 802.1X, starego globalnego `ip device tracking` (wywołującego fałszywe konflikty IP w Windows; zamiana na SISF `device-tracking policy` `security-level glean`), brakującego `ip dhcp snooping`, odchyłki NTP `>5s` oraz pominiętych pojedynczych IP PSN w `aaa server radius dynamic-author`.',
        'Fala 1 — `Monitor Mode` (`authentication open`, brak blokowania): konwersja szaf na `IBNS 2.0 C3PL` z równoległym `dot1x`+`mab` BEZ `access-session closed` (z regułą `ISE Monitor Allow-All` i `device-sensor accounting` dla TLV `CDP`/`LLDP`/`DHCP`). Przeprowadzenie 14-dniowej obserwacji w celu wykrycia cichych urządzeń, niezarządzanych mini-switchy biurkowych (`multi-auth`) oraz braków suplikantów.',
        'Fala 2 — `Low-Impact Mode` (`PREAUTH_ACL` + dynamiczny `dACL`): utrzymanie `authentication open` przy jednoczesnym nałożeniu **`PREAUTH_ACL`** na przełączniku (przepuszczającego `DHCP`, `DNS`, `AD/KDC`, HTTP `CDP/OCSP` i `ISE PSN/CWA`, a blokującego podsieci ERP/DC do momentu otrzymania `Access-Accept` z `dACL` lub `SGT`). Zredukowanie nierozpoznanych urządzeń `Unknown` MAB do `<0.5%` podczas 7-dniowego okna obserwacji.',
        'Fala 3 — `Closed Mode` (`access-session closed`) falami wg kręgów ryzyka: aktywacja `access-session closed` w kręgach (`Ring 0 IT Pilot` -> `Ring 1 Corp Branches` -> `Ring 2 HQ & R&D` -> `Ring 3 Plant Admin/Warehouse`), weryfikując `Multi-Domain` (`1x Voice + 1x Data`) oraz `AAA_DOWN` Critical Auth na każdym stosie przed przejściem do kolejnego kręgu.',
        'Bezpieczeństwo CoA (`Reauth` vs `Port-Bounce`) i deterministyczny rollback `<30 min`: ustandaryzowanie jednego VLAN dostępowego + `dACL`/`SGT`, aby ISE wysyłał bezinwazyjny **`CoA-Reauthenticate`** zamiast **`CoA-Port-Bounce`** na portach `Phone + PC` (co chroni sesję laptopa przy zmianie profilu telefonu). Utrzymanie punktów przywracania we flash i reguły awaryjnej ISE `Monitor-Bypass` dla cofnięcia fali w `<30 min`.'
      ],
      constraints: [
        'Rzeczywistość Multi-Domain vs Multi-Auth: `authentication host-mode multi-domain` akceptuje WYŁĄCZNIE `1` Voice MAC + `1` Data MAC na porcie fizycznym; kaskadowe mini-switche lub stacje dokujące z wieloma adresami MAC będą blokowane bez przełączenia na `multi-auth` lub usunięcia.',
        'Konflikt `port-security` z `IBNS 1.0`: pozostawienie `switchport port-security` przy IBNS 2.0 `802.1X` powoduje blokady err-disable lub wyścigi stanów na Catalyst 9000; wymagana jest czysta migracja do `IBNS 2.0` (`authentication convert-to new-style` / szablon C3PL).',
        'Rygor Hard Stop i Soak: zakaz przejścia z `Low-Impact` do `Closed Mode`, gdy `Unknown MAB > 0.5%`, `show aaa servers` zgłasza jakikolwiek `DEAD` PSN lub w ostatnich 60 minutach okna serwisowego.'
      ],
      deliverables: [
        'Lista kontrolna audytu 2 000 przełączników i macierz konwersji Legacy -> IBNS 2.0 (`C3PL` + SISF `device-tracking`).',
        'Trzyetapowy plan wdrożenia (`Monitor` -> `Low-Impact PREAUTH_ACL` -> `Closed` + wyjątki `Multi-Domain`/`Multi-Auth`) z mierzalnymi bramkami wyjścia dla kręgów 0–3.',
        'Standard zarządzania CoA w ISE (macierz `Reauth` vs `Port-Bounce` chroniąca `Phone + PC` i reguły zaufania `UDP 1700`).',
        'Runbook akceptacji fali i wycofania w `<30 min` (`# (Simulated evidence)` dla czasu równoległego `MAB`, przejścia `PREAUTH_ACL`, bezprzerwowego CoA `Phone+PC` oraz powrotu awaryjnego).'
      ],
      gradingRubric: [
        {
          criterion: 'Audyt wstępny i higiena przejścia IBNS 1.0 -> 2.0',
          weight: '25%',
          expectation: 'Wychwytuje `IBNS 1.0`, kolizje `port-security`, błędy duplikatów IP ze starego `ip device tracking`, brakujące PSN w `dynamic-author` oraz braki NTP/DHCP snooping przed cięciem.'
        },
        {
          criterion: 'Rygor fal Monitor -> Low-Impact -> Closed',
          weight: '30%',
          expectation: 'Oddziela `Monitor` (`open`), `Low-Impact` (`open` + zawężony `PREAUTH_ACL`) i `Closed` (`access-session closed`) z okresami obserwacji, progiem `<0.5%` nieznanych i doborem `Multi-Domain`/`Multi-Auth`.'
        },
        {
          criterion: 'Bezpieczeństwo CoA i wybór jednego VLAN vs Port-Bounce',
          weight: '25%',
          expectation: 'Eliminuje uboczne rozłączenia `CoA-Port-Bounce` na portach `Phone + PC` przez `dACL`/`SGT` + `CoA-Reauth`, weryfikując TLV `device-sensor` i ruch `UDP 1700`.'
        },
        {
          criterion: 'Budżet wycofania (<30 min) i symulowana walidacja',
          weight: '20%',
          expectation: 'Określa jednoznaczne Stop Gates, dwuwarstwowy rollback (obejście polityki ISE + `configure replace` na Catalyst) oraz odtwarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Transformacja 2 000 przełączników przebiega w czterech odwracalnych krokach: (1) automatyczny audyt zastępuje stary `IBNS 1.0`, usuwa kolizyjny `port-security` z portów 802.1X, wdraża `device-tracking policy security-level glean` i dopisuje wszystkie IP PSN do `dynamic-author`. (2) Fala 1 (`Monitor Mode`) uruchamia `IBNS 2.0 C3PL` bez `access-session closed` + `device-sensor` na 14 dni. (3) Fala 2 (`Low-Impact Mode`) nakłada `PREAUTH_ACL` dla usług startowych (`DHCP/DNS/AD/CDP/ISE`) przed zastosowaniem `dACL`/`SGT`, stosując `CoA-Reauth` w jednolitym VLAN dla ochrony par `Phone + PC`. (4) Fala 3 (`Closed Mode`) włącza `access-session closed` w kręgach 0–3 przy `<0.5%` nieznanych urządzeń z gwarantowanym powrotem `<30 min`.',
        addressingMatrix: [
          'Zakres fal: 50 lokalizacji | ~2 000 przełączników (C9200/C9300/C9500) | ~48 000 portów | Ring 0 IT Pilot (2) -> Ring 1 Corp (20) -> Ring 2 HQ/R&D (16) -> Ring 3 Biura zakładów (12)',
          'Pre-Auth Low-Impact ACL (PREAUTH_ACL): Permit DHCP (67/68), DNS (53 -> 10.200.10.53), AD/KDC (10.200.20.0/24), HTTP CRL (10.200.60.10:80), ISE PSNs (10.200.50.0/24); Deny Corp/DC przed auth',
          'Przydział Host-Mode: Stanowisko Phone+PC -> multi-domain (1 Voice + 1 Data) | Zweryfikowana stacja dokująca -> multi-auth | Drukarka/kamera -> single-host MAB',
          'Polityka CoA: Przewodowy Phone+PC i jednolity Data VLAN -> CoA-Reauthenticate (0s zaniku linku) | Przeniesienie z VLAN kwarantanny IoT -> wyłącznie CoA-Port-Bounce | UDP 1700 wszystkie PSN',
          'Budżet rollbacku (<30 min): Warstwa A reguła ISE "Emergency-Monitor-Allow" + CoA-Reauth (<5 min) | Warstwa B Catalyst `configure replace flash:pre-nac-wave.cfg force` (<15 min)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== POTOK ETAPOWEGO WDROŻENIA NAC NA 2 000 PRZEŁĄCZNIKÓW ===\n' +
          '  [Skrypt Pre-Audytu] ---> [Fala 1: Monitor (open)] ---> [Fala 2: Low-Impact (PREAUTH_ACL)] ---> [Fala 3: Closed]\n' +
          '    - Usuń IBNS 1.0          - 14d pasywny profiling     - Zezwól DHCP/DNS/AD/ISE              - access-session closed\n' +
          '    - IPDT -> SISF glean     - Zbij <0.5% Unknown       - Podmień na dACL/SGT po auth         - AAA_DOWN Critical Auth\n' +
          '    - Audyt dynamic-author   - Wskaż mini-switche        - Test Phone+PC CoA-Reauth            - Rollback <30m gotowy\n\n' +
          '=== AKCEPTACJA I WERYFIKACJA ROLLBACKU (SIMULATED EVIDENCE) ===\n' +
          '1. Bramka Pre-Audytu: skrypt Pythona sprawdza `2 000` konfiguracji -> wykrywa `142` stare porty `IBNS 1.0`, `38` konfliktów `port-security` i `19` brakujących wpisów `PSN-2` w `dynamic-author` przed startem Fali 1.\n' +
          '2. Dowód Low-Impact `PREAUTH_ACL` i równoległego auth: przed ukończeniem 802.1X na `Gi1/0/14` `PREAUTH_ACL` przepuszcza DHCP/DNS/ISE, blokując `10.200.100.0/24` ERP DC; po `TEAP` `Access-Accept` nakładany jest `xACSACLx-IP-CORP` (drukarki `MAB` przechodzą w `<1 s`).\n' +
          '3. Bezinwazyjny CoA dla Phone + PC: aktualizacja profilu telefonu wysyła `CoA-Reauthenticate` (`show aaa dynamic-author statistics` `CoA-ACK +1`); łącze fizyczne pozostaje `up/up`, a podłączony laptop utrzymuje sesję TCP ERP bez zerwania.\n' +
          '4. Wykonanie rollbacku `<30 min`: symulacja `2%` nieoczekiwanych błędów suplikanta w Ring 1 uruchamia Hard Stop Gate -> aktywacja `Emergency-Monitor-Allow` w ISE + `configure replace flash:pre-nac-wave.cfg force` przywraca pełny dostęp w `12 min`.'
      }
    },
    'arch-nac-ot-manufacturing-trustsec': {
      title: 'Przemysłowy OT NAC i mikrosegmentacja TrustSec w zakładach (Purdue L1–L3, PLC bez 802.1X, pasywny profiling i limity SXP/SGACL)',
      roleFocus: 'Principal Industrial OT Security & Cisco TrustSec Architect · Catalyst IE3x00, C9200/C9300/C9500 i ISE 3.4',
      businessDrivers:
        'Zabezpieczenie 12 ciągłych zakładów produkcyjnych posiadających tysiące sterowników PLC bez 802.1X, napędów, maszyn CNC, kamer wizyjnych i paneli HMI w warstwach Purdue L1–L3 (przełączniki szafowe `Catalyst IE3300/IE3400`, dostępowe `C9200`/`C9300` i rdzenie `C9500`) pod kontrolą Cisco ISE 3.4 i TrustSec. Zapewnienie izolacji East-West między gniazdami produkcyjnymi a serwerami SCADA/Historian L3 przy zachowaniu deterministycznego sterowania (`PROFINET`/`EtherNet/IP`) bez wyczerpania TCAM lub zatrzymań linii wywołanych CoA.',
      requirements: [
        'Zasady bezpieczeństwa OT (zakaz aktywnego skanowania i nieplanowanego Port Bounce): bezwzględny zakaz aktywnego skanowania podatności (`Nmap`/`Nessus`/zapis SNMP) w strefach PLC L1/L2 oraz zakaz globalnego `CoA-Port-Bounce` na aktywnych portach gniazd, gdzie 1–2s zanik linku zrywa timery watchdog `CIP`/`PROFINET` i zatrzymuje linie.',
        'Pasywny profiling OT przez Catalyst `Device Sensor` + `pxGrid 2.0` (`Cyber Vision`/`Claroty`/`Nozomi`): przesyłanie TLV `CDP`, `LLDP`, `DHCP` przez `device-sensor accounting` wraz z pasywną analizą DPI ze SPAN/TAP do ISE 3.4 po `pxGrid 2.0`. Wymaganie wielokryterialnego Certainty Factor (`OUI + lokalizacja portu + model PLC + pasywny protokół`) w połączeniu z `host-mode single-host` MAB, `port-security`/blokadą grupy w ISE, statycznym `arp access-list` (`DAI`) + `IPSG` i SISF `device-tracking` (`glean`) przeciwko podszywaniu MAC.',
        'Grupowanie SGT TrustSec i egzekwowanie `SGACL` wewnątrz VLAN: przypisywanie funkcjonalnych SGT na poziom gniazda (`SGT 100 PLC-Cell-A`, `SGT 101 PLC-Cell-B`, `SGT 110 HMI-Operators`, `SGT 120 SCADA-Historian`, `SGT 130 OT-Admin`) zamiast osobnych SGT na każde urządzenie. Przejście przez `cts role-based monitor` przed `cts role-based enforcement` oraz jawne ustawienie `cts role-based enforcement vlan-list <ot_vlans>` na `C9300`/`C9500`, aby ruch boczny w obrębie tego samego VLAN nie omijał SGACL.',
        'Granice sprzętowe i TCAM (`IE3x00` / `C9200` vs `C9300` / `C9500` + `SXP` / `IDMZ NGFW`): respektowanie limitów platform — `C9200` (`UADP Mini`) ma mniejszą pamięć Security ACL/SGACL TCAM i okrojone wsparcie inline TrustSec wobec `C9300`/`C9500`, a `IE3300`/`IE3400` i starsze switche polowe nie przenoszą inline `0x8909` CMD. Przenoszenie mapowań SGT przez węzły bez CMD realizuje **`SXP v4/v5` (`TCP/64999`)** do dystrybucji `C9300`/`C9500` oraz `pxGrid`/`SXP` do zapor `FTD`/`PAN-OS` w L3.5 IDMZ.',
        'Lokalna przetrwalność zakładu podczas awarii WAN: umieszczenie redundantnego **lokalnego OT `PSN`** w strefie L3 Plant Operations, wydłużenie TTL pamięci podręcznej `CTS Environment Data` (`>= 72–168` godzin) i bezpieczny fallback `AAA_DOWN` dla autoryzowanych portów linii, aby odcięcie WAN lub awaria PAN w centrali nie zakłóciły produkcji L1–L3 ani załadowanych reguł SGACL w TCAM.'
      ],
      constraints: [
        'Limity Catalyst 9200/IE i TCAM: nigdy nie wdrażaj macierzy SGACL 50x50 (`2 500+` reguł ACE) na przełącznikach `C9200` ani nie przepełniaj tablic SXP (`show platform hardware fed switch active fwd-asic resource tcam utilization`); szczegółową inspekcję L7 (`Modbus`/`OPC-UA`/`CIP`) pozostaw zaporom NGFW w L3.5 IDMZ, utrzymując zwięzłe SGACL na przełącznikach.',
        'Zasada tranzytu CMD (`0x8909`): nagłówek inline TrustSec CMD dodaje 8 bajtów odrzucanych przez przełączniki bez CTS lub łącza operatorskie — nigdy nie włączaj `cts manual` na niezweryfikowanych tranzytach L2.',
        'Bramka bezpieczeństwa przed egzekwowaniem: wymagany 30-dniowy okres `cts role-based monitor` + pasywny `Monitor Mode` z akceptacją działu Automatyki (Controls Engineering) przed włączeniem blokujących SGACL `Deny` lub `Closed Mode` na żywej linii.'
      ],
      deliverables: [
        'HLD OT NAC i segmentacji TrustSec dla warstw Purdue L1–L3.5 z podziałem ról `IE3300/3400`, `C9200/C9300/C9500`, lokalnego L3 `PSN` i `IDMZ NGFW`.',
        'Specyfikacja pasywnego profilowania i ochrony MAB przed spoofingiem (`device-sensor` + `pxGrid 2.0` `Cyber Vision`/`Claroty` + statyczne reguły `DAI`/`IPSG` dla PLC).',
        'Macierz SGT TrustSec, topologia `SXP (TCP/64999)` oraz budżet zajętości TCAM `UADP` dla SGACL (`vlan-list` + przetrwalność `CTS` TTL).',
        'Lista kontrolna bezpiecznego uruchomienia OT i nieniszczącej walidacji (`# (Simulated evidence)` dla zrzutu SGACL wewnątrz VLAN, propagacji SXP do zapory, zerowego CoA bounce i rollbacku `<30 min`).'
      ],
      gradingRubric: [
        {
          criterion: 'Bezpieczeństwo przemysłowe i architektura pasywnego profilowania',
          weight: '30%',
          expectation: 'Zabrania aktywnego skanowania i `CoA-Port-Bounce` na żywych PLC, łączy `device-sensor` z `pxGrid` OT (`Cyber Vision`/`Claroty`) i wzmacnia MAB przez `single-host`/statyczny MAC + `DAI`/`IPSG`.'
        },
        {
          criterion: 'Projekt SGT/SGACL i realizm ograniczeń TCAM platform',
          weight: '30%',
          expectation: 'Wymusza `cts role-based enforcement vlan-list` dla izolacji wewnątrz VLAN, spina węzły bez CMD (`IE`/`C9200`) przez `SXP TCP/64999` + `pxGrid` NGFW i chroni TCAM `C9200`/`C9300` przez grupowe SGT.'
        },
        {
          criterion: 'Lokalna przetrwalność zakładu i odporność na podział WAN',
          weight: '20%',
          expectation: 'Lokuje wewnętrzny L3 OT `PSN`, wydłuża TTL `CTS Environment Data` i dowodzi utrzymania reguł SGACL w TCAM oraz `Critical Auth` po utracie WAN.'
        },
        {
          criterion: 'Bramki uruchomienia, rollback i symulowane dowody',
          weight: '20%',
          expectation: 'Prowadzi od `cts role-based monitor` do egzekwowania, zapewnia rollback `<30 min` (`Permit IP` / `no cts role-based enforcement`) oraz dostarcza dowody `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Zakłady podzielono zgodnie z modelem Purdue L1–L3.5: przemysłowe przełączniki `IE3300/3400` i szafy `C9200`/`C9300` przekazują pasywne TLV `device-sensor` oraz kontekst `Cyber Vision`/`Claroty` przez `pxGrid 2.0` do redundantnego **lokalnego L3 OT `PSN`** (niezależnego od zaników WAN), utrzymując zablokowany `single-host` MAB + statyczny `DAI`/`IPSG` bez `CoA-Port-Bounce`. Funkcjonalne SGT (`SGT 100–130`) rozchodzą się przez inline `CMD` na uplinkach `C9300`/`C9500` oraz **`SXP v4/v5 (TCP/64999)`** ze switchy bez CMD i do zapory L3.5 `IDMZ NGFW`. Po 30 dniach `monitor` na `C9300`/`C9500` włącza się `cts role-based enforcement vlan-list` przy zajętości SGACL TCAM `<40%` i 7-dniowej pamięci podręcznej.',
        addressingMatrix: [
          'Podsieci Purdue OT (na zakład N=1..12): L1/L2 Cell-A PLC 10.60.<N>.0/24 (VLAN 300) | Cell-B Robotics 10.60.<N>.128/25 (VLAN 301) | L3 SCADA/Historian 10.61.<N>.0/24 | Lokalny OT PSN 10.61.<N>.21 | L3.5 IDMZ NGFW 10.62.<N>.0/24',
          'Przydział TrustSec SGT: SGT 100 PLC-Cell-A | SGT 101 PLC-Cell-B | SGT 110 HMI-Line | SGT 120 SCADA-Historian-L3 | SGT 130 OT-Maint-Jump | SGT 0 Unknown (Drop do OT)',
          'Transport SXP i Inline: C9300 <-> C9500 trunki Inline CMD (0x8909) | IE3300/C9200 bez CMD -> C9500 SXP Speaker (TCP/64999) | C9500 -> IDMZ NGFW SXP + pxGrid 2.0',
          'Budżet TCAM i cache: C9300/C9500 Security/SGACL TCAM <40% | CTS Environment Data TTL 7 dni (604 800s) | CoA Type: wyłącznie No CoA / Reauth (zero Port-Bounce)',
          'Statyczna ochrona OT DAI/IPSG: `arp access-list PLC_CELL_A` + `ip arp inspection filter ... static` + `switchport port-security maximum 1` na portach PLC bez 802.1X'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== TOPOLOGIA OT MANUFACTURING NAC I TRUSTSEC SGT/SXP ===\n' +
          '  [Cell-A PLC 10.60.1.15 (MAB+DAI+SGT 100)]      [Cell-B CNC 10.60.1.140 (MAB+SGT 101)]\n' +
          '             | (Zero CoA-Bounce, Passive Sensor)              |\n' +
          '  [IE3400 / C9200 (Non-CMD)]---(SXP TCP/64999)--->[C9300/C9500 Core (Inline CMD + SGACL vlan-list 300)]\n' +
          '                                                              |                   |\n' +
          '                                               [Local L3 OT PSN .21]     [L3.5 IDMZ NGFW (pxGrid/SXP)]\n\n' +
          '=== WERYFIKACJA BEZPIECZEŃSTWA OT I TRUSTSEC (SIMULATED EVIDENCE) ===\n' +
          '1. Test izolacji ruchu bocznego w VLAN: podstawienie laptopa w `VLAN 300` (`Unknown SGT 0` lub `Cell-B SGT 101`) próbującego TCP/44818 (`EtherNet/IP`) do `Cell-A PLC` (`SGT 100`) podbija licznik `Deny` w `show cts role-based counters` na `C9300` (`cts role-based enforcement vlan-list 300` aktywny), gdy ruch `SGT 110 HMI -> SGT 100 PLC` przechodzi czysto.\n' +
          '2. Audyt SXP i budżetu TCAM: `show cts sxp connections brief` wykazuje `On` (`TCP/64999`) do `IDMZ NGFW` i `IE3400`; `show platform hardware fed switch active fwd-asic resource tcam utilization` raportuje `Security ACL/SGACL TCAM` na `32%` (`0` przepełnień).\n' +
          '3. Zero CoA Bounce i pasywne bezpieczeństwo: przeklasyfikowanie testowego PLC przez strumień `pxGrid` `Cyber Vision` aktualizuje profil w ISE przez `No CoA / Reauth` przy `0 ms` zaniku łącza (`last link flap` na `Gi1/0/5` bez zmian).\n' +
          '4. Odporność na cięcie WAN i rollback `<30 min`: odłączenie WAN centrali zachowuje lokalne uwierzytelnianie L3 `PSN` + 7-dniową pamięć `CTS` z `0` przerwami PLC; `no cts role-based enforcement vlan-list 300` / odświeżenie `Permit IP` w ISE cofa blokadę w `5 min`.'
      }
    },
    'arch-nac-ha-psn-vip-coa-blackout': {
      title: 'Wysokodostępna wieloregionalna architektura ISE 3.4: F5 VIP SNAT vs natywny RADIUS, routing CoA (UDP 3799 vs 1700) i WAN Critical-Auth',
      roleFocus: 'Principal NAC Availability & ADC Integration Architect · Cisco ISE 3.4, F5 BIG-IP i Catalyst 9000/9800',
      businessDrivers:
        'Wyeliminowanie chronicznych losowych zrywów `EAP-TLS` (`5440 Endpoint abandoned EAP session`), cichych niepowodzeń kwarantanny `CoA` za load balancerami, rozjechania bazy przez split-brain PAN oraz 45-sekundowych opóźnień na port podczas awarii węzłów ISE lub zaniku WAN w wieloregionalnej firmie z przełącznikami Catalyst 9000 i kontrolerami Catalyst 9800 WLC.',
      requirements: [
        'ADR: Natywny multi-server RADIUS na Catalyst vs F5 BIG-IP L4 VIP: przeniesienie wszystkich przewodowych przełączników `C9200`/`C9300`/`C9500` na natywny `aaa group server radius` (`load-balance method least-outstanding batch-size 25` + `automate-tester` + `deadtime 5`) wprost do regionalnych adresów PSN — usunięcie pojedynczego punktu awarii ADC i asymetrii CoA. Pozostawienie F5 BIG-IP RADIUS VIP wyłącznie tam, gdzie skala `C9800` WLC / VPN wymusza abstrakcję VIP.',
        'Eliminacja pułapek Persistence i SNAT na F5 BIG-IP: dla ruchu WLC/VPN za F5 BIG-IP zakazanie zwykłego Round-Robin i zwykłej persistence po Source-IP (która przypina cały `C9800` WLC do jednego PSN!). Konfiguracja **`Calling-Station-Id` + `Framed-IP`/`State` iRule/RADIUS persistence (timeout `>=120 s`)**, utrzymującej wielopakietową wymianę `EAP-TLS`/`TEAP` na jednym PSN per klient przy równym podziale obciążenia. Wyłączenie `SNAT AutoMap` przez routing L3 direct-return (lub uzgodnienie `NAS-IP-Address` + konfiguracji F5/NAD), aby ISE rejestrował prawdziwe IP przełącznika/WLC.',
        'Deterministyczny routing i wyrównanie portów CoA (`UDP 1700` vs `UDP 3799`): ujednolicenie portów CoA — Catalyst IOS-XE `aaa server radius dynamic-author` domyślnie używa **`UDP 1700`**, podczas gdy `RFC 5176` / `C9800` / inne systemy często wymagają **`UDP 3799`**. Ustawienie właściwego portu w ISE `Network Devices -> Advanced Settings`, kontrola zapór oraz wpisanie **KAŻDEGO fizycznego IP PSN** pod `dynamic-author` na przełącznikach/WLC (albo zwrot CoA przez F5), bo PSN inicjuje CoA ze swojego fizycznego IP, a nie z VIP.',
        'Ochrona przed split-brain ISE PAN: wymuszenie **3-węzłowego kworum** (`Primary PAN` + `Secondary PAN` + niezależny węzeł `Health-Check Witness`) przed włączeniem PAN Auto-Failover (`MnT` pozostaje active/active), dokumentując ryzyko rozbieżności baz polityk przy podziale dwuwęzłowym przez WAN.',
        'Szybka detekcja martwego PSN i przetrwalność przy zaniku WAN (`Voice` + `Data`): ustawienie `radius-server dead-criteria time 5 tries 3`, `deadtime 5` i `automate-tester username ise-probe probe-on`, aby martwy PSN oznaczał się jako `DEAD` w `~15s`. W IBNS 2.0 `AAA_DOWN` aktywowanie `CRITICAL_DATA_TMPL` (`VLAN 900` + zawężony `ACL_CRITICAL_AUTH`), ochrona telefonów `Voice VLAN` przez `authentication event server dead action authorize voice` oraz wymuszenie powrotu przez **`event aaa-available` -> `clear-session`**.'
      ],
      constraints: [
        'Zasada lepkości wielopakietowego EAP: każdy load balancer L4 rozrzucający kolejne ramki `Access-Challenge`/`Access-Request` jednej sesji `EAP-TLS` na dwa różne PSN powoduje natychmiastowy błąd kontekstu TLS.',
        'Reguła zapór i asymetrycznego CoA: jeśli F5 robi SNAT przychodzącego RADIUS (`WLC -> F5 -> PSN`), a PSN wysyła CoA (`PSN -> WLC`) bezpośrednio z pominięciem F5, WLC lub zapora odrzuci CoA bez jawnej trasy oraz zaufania do fizycznych IP PSN.',
        'Równowaga bezpieczeństwa i powrotu z Critical-Auth: nigdy nie dawaj `permit ip any any` w `ACL_CRITICAL_AUTH` na chronionych portach, ale brak `aaa-available clear-session` uwięzi oddziały w Critical VLAN długo po powrocie WAN.'
      ],
      deliverables: [
        'ADR wysokiej dostępności ISE 3.4 porównujący natywny `least-outstanding` na Catalyst z F5 BIG-IP `Calling-Station-Id` VIP dla WLC.',
        'Specyfikacja F5 RADIUS Persistence, routingu No-SNAT oraz zaufania/portów `CoA` (`UDP 1700` vs `3799`).',
        'Profil Catalyst 9000 `dead-criteria` / `automate-tester` i schemat przetrwania IBNS 2.0 `AAA_DOWN` + `Voice` + `aaa-available`.',
        'Runbook testów awarii HA i podziału WAN (`# (Simulated evidence)` dla padu PSN, opróżniania puli F5, blokady split-brain PAN, zgodności portów CoA i powrotu z Critical-Auth).'
      ],
      gradingRubric: [
        {
          criterion: 'Dobór Native NAD Server-Group vs F5 VIP i obsługa SNAT',
          weight: '30%',
          expectation: 'Wybiera natywny `least-outstanding` dla przełączników przewodowych, usuwa przyklejenie całego WLC do jednego PSN przez `Calling-Station-Id` persistence (`>=120s`) i eliminuje maskowanie IP przez SNAT.'
        },
        {
          criterion: 'Routing CoA oraz zgodność UDP 3799 vs 1700',
          weight: '25%',
          expectation: 'Dodaje każdy fizyczny IP PSN w `dynamic-author`, uzgadnia Catalyst `UDP 1700` z `RFC 5176 UDP 3799` na NAD/ISE/zaporach i usuwa asymetryczne zrzuty NAT dla CoA.'
        },
        {
          criterion: 'Kworum PAN i inżynieria Critical-Auth przy zaniku WAN',
          weight: '25%',
          expectation: 'Wymaga 3. węzła Witness dla PAN Auto-Failover, stroi `dead-criteria`/`automate-tester` (`~15s`), zachowuje Voice VLAN podczas `AAA_DOWN` i wymusza `aaa-available clear-session`.'
        },
        {
          criterion: 'Bezpieczeństwo operacyjne i symulowane dowody',
          weight: '20%',
          expectation: 'Stosuje zawężony `ACL_CRITICAL_AUTH`, wycofanie konfiguracji F5/AAA w `<30 min` (`configure replace` / przywrócenie puli) i odtwarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Przełączniki przewodowe Catalyst korzystają bezpośrednio z natywnego `aaa group server radius` (`load-balance method least-outstanding batch-size 25`, `deadtime 5`, `automate-tester`) do regionalnych PSN, a kontrolery `C9800` WLC stoją za F5 BIG-IP (`No SNAT` L3 VIP z `Calling-Station-Id` persistence `180s`). Porty CoA są uzgodnione (`UDP 1700` na przewodowych Catalyst 9K, `UDP 3799` na `C9800` wg RFC 5176) wraz z listą wszystkich fizycznych PSN w `dynamic-author`. Awaryjne przełączenie Primary/Secondary PAN kontroluje 3. niezależny Health-Check Witness (`DC-COLO`), zaś oddziały chroni `dead-criteria time 5 tries 3` + `CRITICAL_DATA_TMPL` (`VLAN 900` + ochrona `Voice` + `aaa-available clear-session`).',
        addressingMatrix: [
          'Kworum ISE i regionalne PSN: DC-EU PAN-1 10.200.50.11 | DC-US PAN-2 10.201.50.11 | Colo Witness-3 10.202.50.15 | EMEA PSN .21-.22 | AMER PSN .21-.22',
          'WLC F5 RADIUS VIP (No SNAT / Calling-Station-Id 180s): VIP 10.200.55.10:1812/1813 -> Pool PSN-EU-1 (.21) + PSN-EU-2 (.22) | WLC Source 10.200.40.10',
          'Zaufanie i porty CoA: Catalyst 9K Wired `dynamic-author` UDP 1700 -> .21, .22, .21(US), .22(US) | C9800 WLC RFC 5176 UDP 3799 -> wszystkie fizyczne PSN',
          'Detekcja awarii na NAD: `radius-server dead-criteria time 5 tries 3` | `deadtime 5` | `automate-tester username ise-probe probe-on` (~15s mark-dead)',
          'Oddziałowy Critical-Auth: VLAN 900 (CRITICAL_DATA_TMPL + ACL_CRITICAL_AUTH) | Voice VLAN 110 utrzymany | `event aaa-available clear-session`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== WIELOREGIONALNA TOPOLOGIA ISE HA, F5 VIP I CRITICAL-AUTH ===\n' +
          '  [C9300 Wired Closets]--(Native least-outstanding, CoA UDP 1700)----+---> [PSN-EU-1 .21]  [PAN-1 .11]\n' +
          '                                                                     |                     |\n' +
          '  [C9800 WLC Cluster]----(F5 VIP .55.10, Calling-Station-Id, NoSNAT)-+---> [PSN-EU-2 .22]  [Witness-3 .15]\n' +
          '                         <--(CoA UDP 3799 Direct from Physical PSN IP)--+                   |\n' +
          '  [Branch WAN Blackout] -> deadtime 5 + CRITICAL_DATA_TMPL (VLAN 900 + Voice 110)          [PAN-2 .11]\n\n' +
          '=== LISTA KONTROLNA AWARII HA I COA (SIMULATED EVIDENCE) ===\n' +
          '1. Test F5 Calling-Station-Id i zgodności CoA: `200` klientów Wi-Fi za jednym `C9800` WLC rozkłada się ~50/50 między `PSN-1` i `PSN-2` (`0` błędów `5440 EAP abandoned`); kwarantanna ANC wysyła CoA `UDP 3799` z `.22` wprost do WLC z `CoA-ACK` (`0` zrzutów SNAT).\n' +
          '2. Awaria przewodowego PSN i szybkość `automate-tester`: blokada `UDP 1812` do `PSN-1` oznacza `PSN-1` jako `DEAD` w `show aaa servers` w ciągu `15s` i przekierowuje sesje na `PSN-2` (bez 45s przestojów per port).\n' +
          '3. Zanik WAN Critical-Auth i powrót: odcięcie WAN od obu PSN przenosi nowe laptopy do `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`), zachowując telefony `Voice VLAN 110`; powrót WAN wyzwala `aaa-available` `clear-session`, przywracając `SGT 10` w `60s`.\n' +
          '4. Blokada split-brain PAN i rollback: izolacja łącza `DC-EU` utrzymuje dostępność `Witness-3` z `PAN-1` -> `PAN-2` pozostaje `Secondary` (`0` rozjazdów bazy); powrót F5/NAD w `<15 min` przez `configure replace flash:pre-ha-nac.cfg force`.'
      }
    },
    'arch-nac-multivendor-clearpass-ise-migration': {
      title: 'Wielowendorowa transformacja NAC: migracja Catalyst+ISE <-> Aruba CX+ClearPass, mapowanie dACL/SGT -> DUR i integracja pxGrid/NGFW',
      roleFocus: 'Principal Multivendor NAC & Segmentation Architect · Cisco ISE 3.4, Aruba ClearPass 6.12, AOS-CX 10.13 i Catalyst 9000',
      businessDrivers:
        'Ujednolicenie kontroli dostępu w środowisku po przejęciach łączącym centralę `Catalyst 9300/9500 + Cisco ISE 3.4` oraz oddziały `HPE Aruba AOS-CX 6300/8360 + ClearPass 6.12`, realizując bezpieczną wielofalową migrację do ustandaryzowanej architektury NAC bez ponownego wydawania 25 000 certyfikatów `EAP-TLS`, awarii `DUR`/`dACL` oraz utraty widoczności tożsamości na zaporach `PAN-OS` / `Firepower`.',
      requirements: [
        'Rozdzielona strategia migracji control plane vs sprzętu: bezwzględny zakaz równoczesnej wymiany platformy NAC (`ISE <-> ClearPass`) ORAZ przełączników dostępowych (`Catalyst <-> AOS-CX`) w jednej nocy wdrożeniowej. Najpierw wykonaj **Falę A (przełączenie control plane NAC)** na istniejących przełącznikach, a **Falę B (wymianę sprzętu)** dopiero po 14 dniach stabilnej pracy.',
        'Ciągłość certyfikatów X.509 `EAP-TLS` i zaufania: uniknięcie re-enrollmentu 25 000 urządzeń przez zaimportowanie identycznego Enterprise Root + Issuing Sub-CA do Trust List OBU systemów (ISE i ClearPass) oraz wystawienie nowych certyfikatów RADIUS ze wspólnego Sub-CA o SAN zgodnych z przypiętymi nazwami w MDM (`nac-radius*.corp.example` / `ise-psn*.corp.example`).',
        'Translacja polityk (`dACL`/`SGT` <-> ClearPass `DUR` i `UBT`): odwzorowanie Cisco `dACL` (`ip:inacl` w `Access-Accept`) na **Downloadable User Roles (`DUR`)** ClearPass w `AOS-CX` — z obowiązkowym udostępnieniem **`HTTPS (TCP/443)`** z `AOS-CX` do ClearPass Policy Manager (`CPPM`) i zaufaniem dla certyfikatu HTTPS CPPM (`crypto pki ta-profile` na `AOS-CX`), ponieważ `AOS-CX` pobiera `DUR` osobnym żądaniem po RADIUS `Access-Accept`! Udokumentowanie braku natywnej zgodności liniowej między Cisco `0x8909` CMD SGT a Aruba `UBT` (`GRE/PAPI`), co wymaga styku L3 na NGFW.',
        'Wyrównanie CoA, `TACACS+` i kolejności metod na switchu: ujednolicenie portów CoA (`UDP 1700` domyślnie na Catalyst vs `UDP 3799` ClearPass/AOS-CX wg RFC 5176), obowiązkowe włączenie `RADIUS Accounting` (niezbędne dla śledzenia sesji CoA w ClearPass), zestrojenie `AOS-CX` `aaa authentication port-access auth-precedence` z `IBNS 2.0 C3PL` oraz konwersja `ISE TACACS+ Command Sets` do profili ClearPass TACACS+.',
        'Ciągłość kontekstu na zaporach (`pxGrid 2.0` / `SXP` / ClearPass `User-ID` i `FSSO`): wyeliminowanie luk polityk na `Palo Alto PAN-OS` i `Cisco Firepower (FTD)` podczas koegzystencji poprzez równoległe strumienie tożsamości (`ISE pxGrid 2.0` + `ClearPass Syslog/REST User-ID` lub AD/GlobalProtect) do wspólnych stref NGFW przed wyłączeniem starego NAC.'
      ],
      constraints: [
        'Pułapka zależności HTTPS ClearPass `DUR`: inaczej niż Cisco `dACL` przenoszone w pakiecie RADIUS UDP `1812`, `AOS-CX` pobiera `DUR` z ClearPass asynchronicznie przez **`HTTPS TCP/443`** — zablokowanie `443` lub brak `ta-profile` dla CA certyfikatu HTTPS CPPM na `AOS-CX` powoduje 100% awarii ról mimo poprawnego RADIUS Accept.',
        'Brak bezpośredniego mapowania SGT <-> Aruba Role w kablu: przesyłanie ramek Cisco TrustSec `0x8909` CMD na trunki `AOS-CX` skutkuje obcięciem lub odrzuceniem tagów — egzekwuj mikrosegmentację między dostawcami na trasowanych zaporach NGFW karmionych z `pxGrid`/`SXP`/`User-ID` aż do ujednolicenia warstwy przełączników.',
        'Ryzyko split-brain Publisher/PAN: nigdy nie włączaj automatycznego awansu ClearPass Standby Publisher ani ISE PAN Auto-Failover nad łączem WAN pomiędzy dwoma węzłami bez ścisłego kworum/fencingu.'
      ],
      deliverables: [
        'Wykonawczy ADR (`Cisco ISE 3.4` vs `Aruba ClearPass 6.12`) obejmujący obsługę NAD wielu producentów (`DUR` vs `dACL`/`SGT`), licencjonowanie TACACS+, integracje `pxGrid`/Extensions i TCO.',
        'Plan odseparowanych fal migracji (`Fala 0 parytet PKI` -> `Fala 1 pilotaż NAC` -> `Fala 2 wymiana switchy` -> `Fala 3 przełączenie feedów zapory`).',
        'Macierz mapowania atrybutów i protokołów (`IBNS 2.0` <-> `AOS-CX Port-Access`, `dACL/SGT` <-> `DUR/UBT`, `UDP 1700` <-> `3799`, `pxGrid` <-> `PAN-OS User-ID`).',
        'Runbook testów współistnienia i rollbacku `<30 min` (`# (Simulated evidence)` dla `EAP-TLS` bez re-enrollmentu, pobrania `DUR TCP/443`, zgodności `CoA` oraz ciągłości `User-ID` na NGFW).'
      ],
      gradingRubric: [
        {
          criterion: 'Rozdzielona sekwencja migracji i wykonawczy ADR',
          weight: '25%',
          expectation: 'Oddziela cięcie control plane NAC od wymiany sprzętu sieciowego w osobnych falach oraz rzeczowo waży `ISE` (`TrustSec`/`SD-Access`) wobec `ClearPass` (wielowendorowy `DUR`/wbudowany `TACACS+`).'
        },
        {
          criterion: 'Translacja dACL/SGT <-> ClearPass DUR/UBT i ciągłość PKI',
          weight: '30%',
          expectation: 'Rozwiązuje zależność `DUR` od `HTTPS TCP/443` + `ta-profile`, unika niekompatybilności `0x8909` CMD vs `UBT` i płynnie zachowuje istniejące 25 000 certyfikatów `EAP-TLS`.'
        },
        {
          criterion: 'CoA, Auth-Precedence i integracja kontekstu zapory',
          weight: '25%',
          expectation: 'Wyrównuje `UDP 1700` vs `3799`, wymusza `RADIUS Accounting`, mapuje `C3PL` na `AOS-CX auth-precedence` i utrzymuje strumienie `pxGrid`/`User-ID` w `PAN-OS`/`FTD` bez luk przy politykach mieszanych.'
        },
        {
          criterion: 'Dyscyplina rollbacku i symulowana walidacja',
          weight: '20%',
          expectation: 'Utrzymuje równoległe definicje NAD w obu systemach NAC dla powrotu `<15 min`, definiuje testy negatywnej izolacji i dostarcza powtarzalne testy `# (Simulated evidence)`.'
        }
      ],
      referenceSolution: {
        hldSummary:
          'Migracja bez ponownego wydawania certyfikatów końcówek bazuje na współdzieleniu Enterprise Root/Issuing Sub-CA przez `Cisco ISE 3.4` (`DC-EU`) i `Aruba ClearPass 6.12` (`Publisher/Subscribers`) oraz wystawieniu serwerowych certyfikatów RADIUS pasujących do nazw SAN w MDM (`nac-radius.corp.example`). Przełączenie NAC (Fala 1 przez `Monitor -> Low-Impact -> Enforced`) jest oddzielone od wymiany sprzętu (Fala 2 `Catalyst -> AOS-CX`). Na `AOS-CX` wdrożono `crypto pki ta-profile` i ruch `TCP/443` do ClearPass pod `DUR`, `RADIUS Accounting` + `UDP 3799` CoA, a równoległe feedy `ISE pxGrid` i `ClearPass User-ID` zasilają klaster `PAN-OS` NGFW z powrotem grupy serwerów w `<15 min`.',
        addressingMatrix: [
          'Współistniejące klastry NAC: Cisco ISE 3.4 PSNs 10.200.50.21-22 (CoA 1700/3799) | Aruba ClearPass 6.12 Pub/Sub 10.204.50.11-12 (CoA 3799 + DUR HTTPS TCP/443)',
          'Wspólne zaufanie PKI (brak re-enrollu): Enterprise Sub-CA wgrany do ISE i CPPM | RADIUS EAP Cert SAN: DNS:nac-radius01..04.corp.example (<=397d)',
          'DUR i strumienie do zapór: AOS-CX -> ClearPass HTTPS 443 (`ta-profile CPPM_WEB`) | ISE pxGrid 2.0 + CPPM Syslog/API -> PAN-OS HA (10.251.10.4-5)',
          'Mapa translacji polityk: ISE `Corp-SGT-10 / dACL` <-> CPPM `DUR_CORP_ROLE` | ISE `IoT-MAB-dACL` <-> CPPM `DUR_IOT_RESTRICTED` lub `UBT_IOT_GW`',
          'Kotwica rollbacku: zsynchronizowane sekrety NAD w obu klastrach ISE i ClearPass -> cofnięcie `aaa group` / `radius-server host` w `<15 min`'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '=== WIELOWENDOROWA TOPOLOGIA MIGRACJI ISE <-> CLEARPASS ===\n' +
          '  [Shared Enterprise AD CS / Intune PKI (Zero Endpoint Re-Enroll)]\n' +
          '                 | (Trust List + SAN Parity)\n' +
          '  [Cisco ISE 3.4 (PSNs .21-.22)] <====(Coexistence)====> [Aruba ClearPass 6.12 (Pub/Sub .11-.12)]\n' +
          '         | Catalyst 9300 (dACL/SGT)                             | AOS-CX 6300 (DUR HTTPS 443 + CoA 3799)\n' +
          '         +-------> [pxGrid 2.0 / SXP] --------> [PAN-OS NGFW] <------ [CPPM User-ID Context] <-------+\n\n' +
          '=== AKCEPTACJA WSPÓŁISTNIENIA I MIGRACJI (SIMULATED EVIDENCE) ===\n' +
          '1. Przełączenie `EAP-TLS` bez re-enrollmentu: przepięcie testowej szafy `AOS-CX-04` z grupy `ISE` na `ClearPass` uwierzytelnia istniejące laptopy Intune `EAP-TLS` przy pierwszej próbie (`Access Tracker: Accept`) bez monitu o certyfikat.\n' +
          '2. Dowód ClearPass `DUR` HTTPS i CoA: `show port-access clients` na `AOS-CX` potwierdza `DUR_CORP_ROLE (Downloaded)` po `TCP/443` (`CPPM_WEB` `ta-profile` zweryfikowany); wysłanie `CoA-Reauth` przez `UDP 3799` aktualizuje rolę po utworzeniu sesji w `RADIUS Accounting-Start`.\n' +
          '3. Ciągłość `User-ID` na wspólnym NGFW: ruch od użytkownika `Catalyst SGT 10` (`pxGrid`) oraz użytkownika `AOS-CX DUR_CORP_ROLE` (`CPPM User-ID`) mapuje się na grupę `corp-users` w `PAN-OS` (`show user ip-user-mapping all`), podczas gdy `Guest` pozostaje zablokowany do `OT` (`kontrola negatywna PASS`).\n' +
          '4. Test powrotu w `<15 min`: cofnięcie grupy `aaa group server radius` na `AOS-CX-04` z powrotem na przygotowany wpis `ISE` przywraca poprzednią autoryzację `dACL` w `8 min` (`configure replace` / rollback checkpointu).'
      }
    }
  });

  Object.assign(root.pl.interviewPanels, {
    'cisco-nac-eap-teap-pki-panel': {
      title: 'Principal · EAP-TLS SAN/EKU, błąd PEAP w Credential Guard -> TEAP Chaining i timeout OCSP/CRL',
      brief:
        'Po wdrożeniu Windows 11 Credential Guard i rotacji PKI laptopy natychmiast tracą korporacyjne Wi-Fi `PEAP-MSCHAPv2`, nowo wydane certyfikaty SCEP przechodzą TLS lecz odpadają przy mapowaniu w AD po `KB5014754`, urządzenia Apple macOS/iOS po cichu zrywają `EAP-TLS` z odnowionym certyfikatem ISE PSN mimo działania Windows, a drobne okno serwisowe OCSP blokuje 100% logowań w kampusie. Przedstaw 1-minutowy triaż Principal i naprawę.',
      answer:
        'Rozdziel wszystkie cztery warstwy PKI i EAP: (1) Windows 11 Credential Guard izoluje skróty NTLM w VBS/LSA, trwale blokując `PEAP-MSCHAPv2` — zmigruj na **`EAP-TLS`** lub **`TEAP` (`RFC 7170`)** z wewnętrznym **`EAP-TLS` chaining** (`Machine Cert + User Cert` w jednym tunelu TLS 1.2/1.3 na ISE 3.4); (2) silne mapowanie `KB5014754` wymaga osadzenia **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** w SAN szablonu AD CS / Intune SCEP (a urządzenia wyłącznie chmurowe Entra ID kieruj przez Intune MDM API + Certificate SAN zamiast AD `SamAccountName`); (3) Apple odrzuca certyfikaty serwerowe `EAP Authentication` o ważności `>397/398` dni, bez EKU `serverAuth`, bez pasującego `DNS:` SAN lub bez łańcucha Intermediate Sub-CA — zawsze przypinaj w MDM OBA elementy: Root CA oraz jawne SAN `ise-psn*.corp.example`; i (4) nie zostawiaj ISE `Certificate Authentication Profile` w trybie `Hard-Fail OCSP` bez zapasu — wystaw czyste HTTP `CDP` (`http://pki.corp.example/...` bez przechwytywania przez proxy) i włącz buforowanie CRL z łagodnym fallbackiem.'
    },
    'cisco-nac-ibns2-rollout-triage-panel': {
      title: 'Senior · IBNS 2.0 C3PL równoległy 802.1X/MAB, Multi-Domain Phone+PC i Monitor -> Low-Impact -> Closed',
      brief:
        'Podczas wdrożenia IBNS 2.0 na `Catalyst 9300` (`IOS-XE 17.15`) czytniki kart i drukarki czekają 90 sekund na sieć po podpięciu, podłączenie laptopa za telefonem IP Cisco zrywa pracę PC lub powoduje błąd autoryzacji, a zarząd naciska na przeskok z otwartych portów od razu do `Closed Mode` w poniedziałek rano. Przeprowadź triaż i obroń bezpieczną sekwencję.',
      answer:
        'Napraw politykę IBNS 2.0 i uporządkuj etapy: (1) sekwencyjne 802.1X-potem-MAB czeka `3x 30s` timerów EAPOL `tx-period` — uruchom równolegle `10 authenticate using dot1x priority 10` oraz `20 authenticate using mab priority 20` w `event session-started`, aby MAB autoryzował urządzenia IoT w `<1 s`, gdy 802.1X nadal nasłuchuje; (2) na portach z `1x IP Phone + 1x PC` ustaw `authentication host-mode multi-domain` (`multi-auth` tylko dla hubów/stacji dokujących z wieloma MAC) i ZAKAŻ `CoA-Port-Bounce`, bo zrzut łącza fizycznego rozłącza jednocześnie rozmowę VoIP i sesję laptopa — stosuj jeden VLAN + `dACL`/`SGT` z `CoA-Reauth`; (3) zawetuj skok w `Closed Mode`: przeprowadź szafy przez **`Monitor Mode`** (`authentication open` + reguła przepuszczająca) -> **`Low-Impact Mode`** (`open` + `PREAUTH_ACL` dla DHCP/DNS/AD/CDP/ISE przed wydaniem `dACL`) -> **`Closed Mode`** (`access-session closed`) dopiero przy `<0.5%` nieznanych końcówek i sprawdzonym `AAA_DOWN` Critical Auth.'
    },
    'cisco-nac-profiling-dacl-coa-panel': {
      title: 'Senior · Ryzyka spoofingu MAB, Randomized MAC (LAA), skala dACL TCAM i błędy CoA UDP 3799/1700 + SNAT',
      brief:
        'Audytor wypina kamerę IP na korytarzu i klonuje jej MAC na laptopie, omijając MAB; nowoczesne telefony BYOD codziennie wracają jako `Unknown` (`Randomized MAC`); szafy `Catalyst 9200/9300` zgłaszają przepełnienie Security ACL TCAM po rozbudowanych `dACL`; a akcje kwarantanny CoA w ISE przekraczają czas oczekiwania przez F5 VIP / zaporę. Rozwiąż wszystkie cztery problemy.',
      answer:
        'Zamknij wszystkie cztery luki i ograniczenia: (1) przeciwko spoofingowi MAB zastąp profilowanie samym OUI (`CF=10`) wielosensorowym `Device Sensor` (`CDP`/`LLDP`/`DHCP Option 55/60`), zablokuj porty przez `single-host` + `port-security`/grupę ISE, zawęź `dACL`/`SGT` kamery wyłącznie do IP/portów RTSP rejestratora NVR i włącz `DAI` + `IPSG`; (2) `LAA` Randomized MAC (drugi znak hex `2/6/A/E`) rozbija pamiętanie MAC — przenoś BYOD na `802.1X EAP-TLS`/`PEAP` lub onboarding `CWA` powiązany z tożsamością/certyfikatem; (3) długie unikalne `dACL` (`xACSACLx`) wyczerpują `UADP` Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`) — skonsoliduj reguły do lokalnych **Named Switch ACL** lub **TrustSec SGT/SGACL**; oraz (4) napraw CoA wyrównując **`UDP 1700` (domyślny dla Catalyst) vs `UDP 3799` (RFC 5176 / C9800 / ClearPass)** między NAD, ISE i zaporami, dopisując KAŻDY fizyczny IP PSN w `aaa server radius dynamic-author` (a nie tylko F5 VIP!) oraz usuwając `SNAT` ukrywający prawdziwe IP przełącznika/WLC.'
    },
    'cisco-nac-trustsec-macsec-panel': {
      title: 'Principal · Klucze i MTU 802.1AE MACsec MKA vs TrustSec Inline CMD, SXP TCP/64999 i SGACL TCAM na C9200/C9300',
      brief:
        'Włączenie `802.1AE MACsec` + `TrustSec Inline CMD` na łączach światłowodowych między budynkami zrywa OSPF i duże sesje TLS, hosty w tym samym VLAN z `SGT 10` łączą się z `SGT 20` mimo jawnej reguły SGACL Deny, sesje `SXP` spadają przez zaporę, a `C9200`/`C9300` ostrzegają o limicie SGACL TCAM. Wyjaśnij przyczyny i naprawy.',
      answer:
        'Oddziel enkapsulację w warstwie 2, punkt egzekwowania SGACL, transport SXP i TCAM układu ASIC: (1) `802.1AE MACsec` (negocjacja `MKA` CKN/CAK, `GCM-AES-128/256`, narzut `~32B` SecTAG+ICV) razem z `TrustSec CMD` (`8B` EtherType `0x8909`) powiększają ramkę o `~40B` — podnieś fizyczne MTU łączy L2/Metro-E (`>=1548–1600B` lub jumbo `9000B`), uzgodnij łańcuchy kluczy `MKA`/SCI i pamiętaj, że przełączniki pośrednie bez CTS zrzucają `0x8909` CMD (a MACsec działa wyłącznie hop-by-hop); (2) SGACL egzekwują politykę na wyjściu WYŁĄCZNIE dla ruchu trasowanego L3, dopóki jawnie nie skonfigurujesz **`cts role-based enforcement vlan-list <vlans>`** dla ruchu wewnątrz VLAN (oraz wyłączysz `cts role-based monitor` po testach!); (3) `SXP` używa **`TCP/64999`** — otwórz dwukierunkowo `64999`, zestroj hasła/wersje (`SXPv4`/`v5`) i buduj hierarchię Speaker/Listener w agregacji zamiast pełnej siatki; (4) grupuj macierz SGACL według ról funkcjonalnych, kontrolując `show platform hardware fed switch active fwd-asic resource tcam utilization` i ostrzejsze limity `Catalyst 9200` wobec `C9300`/`C9500`.'
    },
    'cisco-nac-ha-wan-critical-auth-panel': {
      title: 'Principal · Podział PAN/MnT/PSN ISE przy awarii WAN, Critical-Auth VLAN i ochrona głosu VoIP',
      brief:
        'Przecięcie WAN odcina 12 oddziałów od głównego DC: Secondary PAN samoczynnie przejmuje rolę Primary i rozjeżdża się z pierwszym PAN, przełączniki czekają po 45 sekund na każdy port przed przejściem na PSN-2, nowo podłączane laptopy są blokowane, telefony tracą Voice VLAN, a po powrocie WAN oddziały na stałe utknęły w Critical VLAN. Usuń wszystkie pięć błędów.',
      answer:
        'Wdróż wszystkie pięć mechanizmów HA i przetrwalności: (1) NIGDY nie włączaj ISE PAN Automatic Failover na samych dwóch węzłach — wymagany jest 3. niezależny **Health-Check Witness** w osobnej domenie awarii (regionalne PSN dalej uwierzytelniają lokalnie nawet przy odciętym PAN); (2) usuń 45-sekundowe zacięcia na port przez `radius-server dead-criteria time 5 tries 3`, `deadtime 5` i `automate-tester username ise-probe probe-on` w `aaa group server radius` (`load-balance method least-outstanding`), co oznacza martwy PSN raz na `~15s`; (3) w IBNS 2.0 `AAA_DOWN` (`match result-type aaa-timeout`) wywołaj `CRITICAL_DATA_TMPL` (`VLAN 900` + zawężony `ACL_CRITICAL_AUTH`, nigdy szerokie `permit ip any any`) ORAZ zachowaj telefony IP przez `authentication event server dead action authorize voice`; oraz (4) dodaj **`event aaa-available` -> `clear-session`** (lub `reinitialize`), aby odzyskane PSN automatycznie wyprowadziły porty z Critical VLAN z powrotem do pełnego 802.1X/dACL/SGT.'
    },
    'cisco-nac-ot-clearpass-arch-panel': {
      title: 'Architect · Bezpieczeństwo OT NAC w 50 zakładach, migracja na ClearPass DUR i kompromisy zarządcze',
      brief:
        'Obroń plan przed CISO i VP Operations: (1) dlaczego `Closed Mode 802.1X`, `CoA-Port-Bounce` i aktywne skany Nessus/Nmap są zakazane w strefach PLC L1/L2, (2) jak zakłady przetrwają 72-godzinną awarię WAN, (3) co psuje się przy przenoszeniu `Catalyst+ISE dACL/SGT` na `Aruba AOS-CX+ClearPass DUR`, oraz (4) jak przeprowadzić migrację bez wymiany certyfikatów na końcówkach ani przestojów.',
      answer:
        'Przedstaw architektoniczną obronę klasy Principal/Architect: (1) sterowniki PLC (`PROFINET`/`EtherNet/IP`) nie posiadają suplikantów 802.1X, zawieszają się pod aktywnym skanowaniem portów i przerywają produkcję na 1–2s klapnięciu `CoA-Port-Bounce` — zabezpieczaj L1/L2 pasywnym `Device Sensor` + `Cyber Vision`/`Claroty`/`Nozomi` przez `pxGrid`, zablokowanym `single-host` MAB + `port-security`/statycznym `DAI`/`IPSG` i zaporami L3.5 IDMZ; (2) lokalne L3 OT `PSN`/Subscribers + lokalne DHCP/DNS + `7-dniowy` cache `CTS` i bezpieczny `Critical Auth` utrzymują linie w pracy podczas izolacji WAN; (3) migracja `dACL/SGT` na `AOS-CX + ClearPass DUR` wymaga dostępu **`HTTPS TCP/443`** i zaufanego certyfikatu web CA (`crypto pki ta-profile`) na `AOS-CX`, włączonego `RADIUS Accounting` dla CoA `UDP 3799` (vs `UDP 1700` Catalyst) oraz translacji przez zapory `pxGrid`/`User-ID`, ponieważ Cisco `0x8909` CMD nie współdziała natywnie z Aruba `UBT`; i (4) rozdziel migrację NAC (`Fala A`) od wymiany przełączników (`Fala B`), importując wspólny Enterprise PKI Sub-CA do obu systemów NAC bez ponownego wydawania certyfikatów klientom.'
    }
  });
})();
