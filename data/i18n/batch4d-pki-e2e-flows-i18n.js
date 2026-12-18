// Localized Batch 4D additions under services (8 Enterprise PKI + 4 E2E Packet Flow Scenarios A-D)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, OpenSSL/certutil/kubectl/cilium/aws syntax, protocol names, and acronyms remain strictly in English.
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

  ensureVendor('uk', 'services');
  ensureVendor('pl', 'services');

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'services').categories[id] = ukCat;
    ensureVendor('pl', 'services').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'services').subcategories[id] = ukSub;
    ensureVendor('pl', 'services').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'services').topics[id] = ukTopic;
    ensureVendor('pl', 'services').topics[id] = plTopic;
  };

  regCat(
    'enterprise-pki-certificates',
    {
      name: 'Корпоративний PKI, життєвий цикл сертифікатів та автоматизація видачі',
      summary: 'Дворівневий Offline Root + Sub-CA, X.509/SAN/EKU та OpenSSL-форензика, CRL/OCSP і завершення публічного OCSP, протоколи SCEP/NDES/EST/ACME, 802.1X EAP-TLS, проксі TLS Sub-CA, підготовка до 47-денних сертифікатів та реагування на компрометацію Sub-CA.'
    },
    {
      name: 'Korporacyjny PKI, cykl życia certyfikatów i automatyzacja wydawania',
      summary: 'Dwupoziomowe Offline Root + Sub-CA, X.509/SAN/EKU i diagnostyka OpenSSL, CRL/OCSP oraz wygaszenie publicznego OCSP, SCEP/NDES/EST/ACME, 802.1X EAP-TLS, proxy TLS Sub-CA, gotowość na 47-dniowe certyfikaty i reakcja na kompromitację Sub-CA.'
    }
  );

  regCat(
    'e2e-enterprise-packet-flows',
    {
      name: 'Наскрізні корпоративні сценарії проходження пакета (Scenarios A–D)',
      summary: 'Покрокове трасування заголовків L2/L3/DNS/NAT/TLS/HA крізь філії, SD-WAN, NGFW, AWS TGW/ALB/EKS, Zscaler/Cloudflare SSE, Infoblox Anycast, F5 BIG-IP SNAT, Check Point SecureXL та Cilium eBPF BGP + EVPN-VXLAN.'
    },
    {
      name: 'Kompleksowe scenariusze przepływu pakietów w sieci firmowej (Scenarios A–D)',
      summary: 'Śledzenie krok po kroku nagłówków L2/L3/DNS/NAT/TLS/HA przez oddziały, SD-WAN, NGFW, AWS TGW/ALB/EKS, Zscaler/Cloudflare SSE, Infoblox Anycast, F5 BIG-IP SNAT, Check Point SecureXL oraz Cilium eBPF BGP + EVPN-VXLAN.'
    }
  );

  regSub(
    'pki-ca-enrollment-revocation',
    {
      name: 'Two-Tier CA, X.509/SAN, CRL/OCSP, SCEP/EST/ACME, EAP-TLS і політика коротких сертифікатів',
      summary: 'Повний інженерний цикл PKI: від CAPolicy.inf і KB5014754 до автоматизації DNS-01/EST та аварійного відкликання Sub-CA без втрати звʼязності.'
    },
    {
      name: 'Two-Tier CA, X.509/SAN, CRL/OCSP, SCEP/EST/ACME, EAP-TLS i zarządzanie krótkimi certyfikatami',
      summary: 'Pełny cykl inżynierski PKI: od CAPolicy.inf i KB5014754 po automatyzację DNS-01/EST oraz awaryjne unieważnienie Sub-CA bez paraliżu infrastruktury.'
    }
  );

  regSub(
    'e2e-multi-vendor-packet-flows',
    {
      name: 'Покрокові L2/L3/DNS/NAT/TLS/HA траси між Campus, NGFW, SSE, Cloud та Kubernetes',
      summary: 'Чотири еталонні наскрізні сценарії A–D для глибокої підготовки до співбесід Principal Network Architect та пошуку вузьких місць у проді.'
    },
    {
      name: 'Ścieżki pakietów L2/L3/DNS/NAT/TLS/HA między Campus, NGFW, SSE, Cloud i Kubernetes',
      summary: 'Cztery referencyjne scenariusze end-to-end A–D do rozmów na poziomie Principal Network Architect oraz izolacji awarii w produkcji.'
    }
  );

  // 1. svc-pki-two-tier-offline-root-subca
  regTopic(
    'svc-pki-two-tier-offline-root-subca',
    {
      title: 'Дворівневий корпоративний PKI: ізольований Offline Root CA, AD CS Issuing Sub-CA, HSM і `CAPolicy.inf`',
      designBrief: 'Проєктуйте Two-Tier PKI із вимкненим Offline Root CA та онлайн Issuing Sub-CA, прибирайте недоступні ldap:// розширення до встановлення через CAPolicy.inf і контролюйте вікна дійсності.',
      overview: 'Одинарний онлайн Root CA перетворює злам домену на катастрофу рівня всього підприємства. **Дворівневий PKI** відокремлює ізольований **Offline Root CA (`Tier 1`)** від онлайн **Enterprise Sub-CA (`Tier 2`)**. Типова помилка на старті — інсталяція AD CS *без* попереднього **`CAPolicy.inf`** і заміна HTTP-шляхів **`CDP`/`AIA`** на дефолтний **`ldap://`**, що блокує Linux-комутатори, фаєрволи й віддалені хости.',
      keyConcepts: [
        { term: 'Offline Root CA (`20 років`) проти Online Issuing Sub-CA (`5–10 років`)', detail: 'Root CA вимкнений і не входить у домен (`Root CRL: 6–12 міс.`), підписуючи лише Sub-CA та власні CRL.' },
        { term: '`CAPolicy.inf` до встановлення ролі', detail: 'Файл зчитується виключно під час інсталяції та оновлення CA, задаючи довжини ключів, OID-політики та чисті межі CRL.' },
        { term: 'HTTP `CDP`/`AIA` проти пастки `ldap://` і `https://`', detail: 'Використовуйте чистий **`http://pki.corp.example/pki/...`** (`ніколи https://`, щоб не створити циклічну залежність перевірки TLS при завантаженні CRL!).' },
        { term: 'Скорочення терміну кінцевих сертифікатів (`Validity Truncation`)', detail: 'Sub-CA не може видати сертифікат, довший за власний `NotAfter` — оновлюйте Sub-CA на 50% ресурсу (`за 2.5–3 роки до завершення`).' }
      ],
      architectureDetails: [
        'Регулярна піврічна «церемонія Root CA» для перепідписання та публікації свіжого Root CRL на HTTP-сервери.',
        'Розділення Sub-CA за зонами ризику (`Користувачі` vs `Мережева інфраструктура`).',
        'Передумови та попередження про ризик: не ставте AD CS на Domain Controller і не вписуйте `https://` у CDP/AIA; перевірте `CAPolicy.inf` *до* `Install-AdcsCertificationAuthority`.',
        'Детермінований відкат: робіть холодний знімок та **`certutil -backup`** перед будь-яким оновленням Sub-CA або зміною розширень.'
      ],
      cliTitles: [
        'Конфіг `CAPolicy.inf` для Offline Root і переналаштування чистих HTTP AIA/CDP шляхів (`certutil`)',
        'Перевірка вбудованих CDP/AIA-розширень і HTTP-доступності CRL (`openssl` + `curl`)'
      ],
      expected: 'Simulated evidence: `openssl x509 -text` показує чисті `URI:http://pki.corp.example/pki/...` без `ldap://`/`file://`, а `curl -I` повертає `200 OK`.',
      comparisonTable: {
        title: 'Рівні дворівневого корпоративного PKI',
        headers: ['Компонент', 'Мережевий стан', 'Термін сертифіката / CRL', 'Ключове правило безпеки'],
        rows: [
          ['**Tier 1: Offline Root CA**', 'Вимкнений / Air-Gapped', '`20 р.` серт / `6–12 міс.` Root CRL', 'Не входить в AD; підписує лише Sub-CA і Root CRL'],
          ['**Tier 2: Issuing Sub-CA**', 'Онлайн (Член домену)', '`5–10 р.` серт / `7d` Base + `1d` Delta', 'Оновлювати на 50% ресурсу проти скорочення leaf-сертів'],
          ['**HTTP `CDP`/`AIA` вузли**', 'Відмовостійкий IIS/CDN', 'Простий **HTTP (`80`)** всюди', 'Ніколи `https://` (циклічний глухий кут TLS!)']
        ]
      },
      troubleshooting: [
        { symptom: 'Комутатори Cisco, Linux і PAN-OS зависають на 15–30 секунд під час TLS/802.1X валідації', causes: ['У сертифікатах першим стоїть недоступний із DMZ/комутаторів внутрішній шлях **`ldap:///CN=...`**.'], resolution: ['Поставте `http://pki.corp.example/pki/` першим або вилучіть `ldap://` із не-AD шаблонів, перевидайте CRL і проблемні сертифікати.'] },
        { symptom: 'Нові дворічні сертифікати EAP-TLS раптом видаються зі строком дії лише 4 місяці', causes: ['До завершення власного сертифіката **Issuing Sub-CA** залишилося 4 місяці, і AD CS урізав термін leaf-сертифікатів.'], resolution: ['Проведіть Renewal Issuing Sub-CA на Offline Root CA негайно.'] }
      ],
      interviewQA: [
        { q: 'Чому URL-адреси **CDP (CRL)** і **AIA (CA Issuers)** зобовʼязані працювати по відкритому **`http://`**, а не `https://`?', a: 'Бо якщо клієнту доведеться встановлювати HTTPS-сесію для перевірки CRL самого HTTPS-сертифіката, виникає циклічна залежність; цілісність CRL захищена криптографічним підписом CA.', difficulty: 'Principal' },
        { q: 'Що станеться у проді, якщо вчасно не оновити Issuing Sub-CA на середині його терміну служби?', a: 'Усі нові leaf-сертифікати уріжуться до дати `NotAfter` самого Sub-CA, створюючи раптове масове закінчення терміну дії в один день.', difficulty: 'Senior' },
        { q: 'Чому не можна розгортати AD CS на контролері домену AD і навіщо готувати `CAPolicy.inf` заздалегідь?', a: 'Це змішує Tier-0 ідентичність із PKI та ускладнює бекапи/міграції; `CAPolicy.inf` зчитується тільки при встановленні або оновленні CA для фіксації параметрів ключа й CRL.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит `CAPolicy.inf`, HTTP CDP/AIA і розрахунок точки оновлення Sub-CA',
        objectives: ['Виявляти сховані `ldap://`/`https://` пастки у `openssl x509 -text`.', 'Розраховувати дату оновлення Sub-CA без урізання терміну.'],
        steps: ['Перевірте AIA/CDP у тестовому сертифікаті й підтвердіть `curl -I` HTTP 200.', 'Визначте крайній строк оновлення Sub-CA під 2-річні шаблони.']
      }
    },
    {
      title: 'Dwupoziomowe PKI w firmie: izolowane Offline Root CA, AD CS Issuing Sub-CA, HSM i `CAPolicy.inf`',
      designBrief: 'Projektuj Two-Tier PKI rozdzielające wyłączone Offline Root CA od online Issuing Sub-CA, usuwaj nieosiągalne ldap:// z CAPolicy.inf przed instalacją i planuj odnowienia bez przycinania ważności.',
      overview: 'Pojedyncze online Root CA sprawia, że przejęcie domeny AD kompromituje zaufanie w całej firmie. **Dwupoziomowe PKI** izoluje wyłączone **Offline Root CA (`Tier 1`)** od produkcyjnego **Issuing Sub-CA (`Tier 2`)**. Najczęstszy błąd wdrożeniowy to instalacja AD CS *bez* wcześniejszego **`CAPolicy.inf`** oraz pozostawienie ścieżek **`ldap://`**, co zawiesza urządzenia Linux, przełączniki i firewalle.',
      keyConcepts: [
        { term: 'Offline Root CA (`20 lat`) vs Online Issuing Sub-CA (`5–10 lat`)', detail: 'Root CA pozostaje odłączony od sieci (`Root CRL: 6–12 mies.`), podpisując wyłącznie Sub-CA i własne listy CRL.' },
        { term: '`CAPolicy.inf` przed instalacją roli', detail: 'AD CS odczytuje ten plik wyłącznie podczas instalacji oraz odnowienia CA — definiuje on klucze, polityki OID i limity CRL.' },
        { term: 'HTTP `CDP`/`AIA` zamiast pułapki `ldap://` i `https://`', detail: 'Stosuj jawne **`http://pki.corp.example/pki/...`** (nigdy `https://`, aby uniknąć pętli walidacji TLS podczas pobierania CRL!).' },
        { term: 'Przycinanie ważności (`Validity Truncation`)', detail: 'Sub-CA nie wyda certyfikatu dłuższego niż jego własny `NotAfter` — odnawiaj Sub-CA w połowie cyklu życia (`2.5–3 lata` przed wygaśnięciem).' }
      ],
      architectureDetails: [
        'Półroczna procedura utrzymania („ceremonia Root CA”) do podpisywania i publikacji świeżego Root CRL na serwerach HTTP.',
        'Separacja Sub-CA według promienia rażenia (`Użytkownicy/MDM` vs `Infrastruktura/TLS`).',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie instaluj AD CS na Kontrolerze Domeny i nie wpisuj `https://` w CDP/AIA; zweryfikuj `CAPolicy.inf` *przed* `Install-AdcsCertificationAuthority`.',
        'Deterministyczny rollback: wykonuj migawkę i **`certutil -backup`** przed każdym odnowieniem Sub-CA lub zmianą rozszerzeń.'
      ],
      cliTitles: [
        'Plik `CAPolicy.inf` dla Offline Root oraz publikacja czystych ścieżek HTTP AIA/CDP (`certutil`)',
        'Audyt rozszerzeń CDP/AIA oraz dostępności HTTP CRL (`openssl` + `curl`)'
      ],
      expected: 'Simulated evidence: `openssl x509 -text` wyświetla czyste `URI:http://pki.corp.example/pki/...` bez `ldap://`/`file://`, a `curl -I` zwraca `200 OK`.',
      comparisonTable: {
        title: 'Architektura warstw Two-Tier PKI',
        headers: ['Komponent', 'Stan sieciowy', 'Ważność certyfikatu / CRL', 'Kluczowa zasada'],
        rows: [
          ['**Tier 1: Offline Root CA**', 'Wyłączone / Air-Gapped', '`20 lat` cert / `6–12 mies.` Root CRL', 'Poza AD; podpisuje tylko Sub-CA i Root CRL'],
          ['**Tier 2: Issuing Sub-CA**', 'Online (w domenie AD)', '`5–10 lat` cert / `7d` Base + `1d` Delta', 'Odnawiać w 50% ważności, by uniknąć skracania certyfikatów końcowych'],
          ['**Węzły HTTP `CDP`/`AIA`**', 'Redundantny IIS/CDN', 'Czysty **HTTP (`80`)** wszędzie', 'Zakaz `https://` w AIA/CDP (zapętlenie TLS!)']
        ]
      },
      troubleshooting: [
        { symptom: 'Przełączniki Cisco, serwery Linux i PAN-OS zawieszają walidację TLS/802.1X na 15–30 sekund', causes: ['Certyfikaty wskazują na niedostępny z DMZ/przełączników adres **`ldap:///CN=...`** na pierwszym miejscu CDP/AIA.'], resolution: ['Ustaw `http://pki.corp.example/pki/` jako pierwszy (lub usuń `ldap://`), opublikuj nowy CRL i wymień wadliwe certyfikaty.'] },
        { symptom: 'Nowo wystawiane 2-letnie certyfikaty EAP-TLS otrzymują ważność zaledwie 4 miesięcy', causes: ['Certyfikat **Issuing Sub-CA** wygasa za 4 miesiące i AD CS skraca wszystkie nowe certyfikaty do jego daty `NotAfter`.'], resolution: ['Odnów Issuing Sub-CA na Offline Root CA bez zwłoki.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego adresy **CDP (CRL)** i **AIA (CA Issuers)** muszą korzystać ze zwykłego **`http://`**, a nie `https://`?', a: 'Pobieranie CRL po HTTPS wymagałoby wcześniejszego zaufania i walidacji certyfikatu serwera CDP, tworząc pętlę zależności; autentyczność samego CRL gwarantuje podpis kryptograficzny CA.', difficulty: 'Principal' },
        { q: 'Co się stanie w środowisku produkcyjnym, jeśli zaniedbasz odnowienie Issuing Sub-CA w połowie jego życia?', a: 'Wszystkie nowo wydawane certyfikaty zostaną po cichu przycięte do daty wygaśnięcia Sub-CA, powodując nagłe zbiorcze wygaśnięcie w jednym terminie.', difficulty: 'Senior' },
        { q: 'Dlaczego AD CS nie powinno stać na Kontrolerze Domeny AD i dlaczego `CAPolicy.inf` musi powstać PRZED instalacją?', a: 'Łączy to blast radius Tier-0 tożsamości z PKI i utrudnia odtwarzanie; `CAPolicy.inf` jest wczytywane wyłącznie przy setupie/odnowieniu CA do utrwalenia kluczy i polityk CRL.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Audyt `CAPolicy.inf`, osiągalności HTTP CDP/AIA i progu odnowienia Sub-CA',
        objectives: ['Wykrywać ukryte pułapki `ldap://`/`https://` przez `openssl x509 -text`.', 'Wyznaczać datę odnowienia Sub-CA bez skracania certyfikatów końcowych.'],
        steps: ['Zweryfikuj rozszerzenia AIA/CDP w przykładowym certyfikacie i sprawdź `curl -I` HTTP 200.', 'Oblicz termin odnowienia Sub-CA dla 2-letnich profili EAP-TLS.']
      }
    }
  );

  // 2. svc-pki-x509-chain-san-eku-openssl
  regTopic(
    'svc-pki-x509-chain-san-eku-openssl',
    {
      title: 'Побудова ланцюга довіри X.509: `SAN` проти CN, помилки `EKU`, пропущений Intermediate CA та `openssl`',
      designBrief: 'Швидко діагностуйте розриви TLS через openssl s_client, усувайте відсутній Intermediate Sub-CA і застарілий CN без SAN та правильно налаштовуйте EKU для mTLS/EAP-TLS.',
      overview: 'Більшість збоїв TLS/mTLS спричинені трьома помилками збирання сертифікатів: (1) забутий **Intermediate Sub-CA** у `fullchain.pem` (браузер Chrome це часто маскує кешем або AIA, а Python/Go/curl падають із **`code 21`**!), (2) **`CN` без `Subject Alternative Name (SAN)`** та (3) відсутній **`EKU`** (`serverAuth` / `clientAuth`) у взаємній автентифікації.',
      keyConcepts: [
        { term: 'Неповний ланцюг (`Missing Intermediate CA`) і маскування в Chrome', detail: 'Перевіряйте сервер утилітою `openssl s_client -CAfile corp-root-only.pem`: код `21` викриває пропущений проміжний сертифікат, який десктопний браузер непомітно підвантажив через AIA.' },
        { term: '`SAN` обовʼязковий замість застарілого `Common Name (CN)`', detail: 'Сучасні стеки TLS ігнорують `CN`; усі FQDN і IP мають бути явно вписані в **`X509v3 Subject Alternative Name`**.' },
        { term: 'Extended Key Usage (`EKU`): `serverAuth` vs `clientAuth`', detail: 'Клієнти 802.1X та mTLS вимагають `clientAuth (1.3.6.1.5.5.7.3.2)`, а RADIUS/веб-сервери — `serverAuth (1.3.6.1.5.5.7.3.1)`.' },
        { term: 'Порядок ланцюга: `Leaf -> Sub-CA(s)` без Root CA', detail: 'Додавання самого Root CA у відповідь сервера даремно збільшує розмір TLS handshake.' }
      ],
      architectureDetails: [
        'Wildcard `*.corp.example` збігається виключно з одним лівим субдоменом (`не v2.app.corp.example` і не голим `corp.example`!).',
        'Зіставлення SHA-256 публічних ключів `cert` і `key` до заливки на F5/Nginx.',
        'Передумови та попередження про ризик: завжди перевіряйте `Verify return code: 0 (ok)` через `-CAfile root-only.pem` на тестовому стенді до переключення бойового профілю.',
        'Детермінований відкат: тримайте попередню пару `cert + key + intermediate` як альтернативний SSL-профіль або Secret.'
      ],
      cliTitles: [
        'Повна перевірка ланцюга X.509, SAN/EKU та збігу ключів через `openssl`',
        'Шаблон конфігу OpenSSL для генерації CSR із Dual-EKU і Multi-SAN'
      ],
      expected: 'Simulated evidence: `openssl s_client -CAfile root-only.pem` виявляє `Verify return code: 21` при відсутності проміжного CA та переходить у `0 (ok)` після збирання `Leaf + Intermediate`.',
      comparisonTable: {
        title: 'Типові сигнатури збоїв ланцюга X.509',
        headers: ['Помилка / Код', 'Першопричина', 'Чому браузер іноді мовчить', 'Виправлення'],
        rows: [
          ['`Verify return code: 21`', 'Сервер не віддає **Intermediate Sub-CA**', 'Десктоп-браузери кешують Sub-CA або тягнуть AIA', 'Зібрати `fullchain.pem = Leaf + Sub-CA`'],
          ['`NET::ERR_CERT_COMMON_NAME_INVALID`', 'Є лише `CN` без **`SAN`** або глибший субдомен під wildcard', 'Ніколи не маскується', 'Перевидати CSR із явним `DNS:` / `IP:` у `SAN`'],
          ['`unsupported certificate purpose` (`26`)', 'Відсутній **`serverAuth`** чи **`clientAuth`** в `EKU`', 'Падає миттєво у mTLS / 802.1X', 'Взяти шаблон CA із потрібними OID `EKU`'],
          ['`Verify return code: 19`', 'Клієнт не довіряє самому **Root CA**', 'BYOD без MDM або Python `certifi`', 'Розповсюдити Root CA через MDM / системне сховище']
        ]
      },
      troubleshooting: [
        { symptom: 'У Chrome зелений замочок, а Python CI, `curl` та iOS падають із `unable to verify local issuer certificate`', causes: ['На Nginx/F5 підключено тільки `leaf.crt` без проміжного Sub-CA (`code 21`), що Chrome замаскував через AIA.'], resolution: ['Додайте Intermediate Sub-CA одразу після `leaf.crt` у `fullchain.pem`, перевірте через `-CAfile root-only.pem` і перевантажте профіль.'] },
        { symptom: 'mTLS між сервісами падає з `unsupported certificate purpose` попри правильний SAN', causes: ['Клієнтський сертифікат містить лише `serverAuth` без **`clientAuth`**.'], resolution: ['Перевидайте сертифікат за шаблоном із `clientAuth` (або `serverAuth + clientAuth`).'] }
      ],
      interviewQA: [
        { q: 'Чому неповний ланцюг без **Intermediate CA** часто нормально відкривається в Chrome, але падає в Python, Go і `curl`?', a: 'Браузери вміють довантажувати проміжний CA через розширення **AIA** або з локального кешу, тоді як OpenSSL/Python/Go цього не роблять і миттєво зупиняються з `verify code 21`.', difficulty: 'Principal' },
        { q: 'Чому wildcard-сертифікат `*.corp.example` не підходить для `app.eu.corp.example` та кореня `corp.example`?', a: 'За RFC 6125 зірочка `*` закриває рівно один лівий сегмент домену; для другого рівня потрібен `*.eu.corp.example`, а для кореня — явний запис `DNS:corp.example`.', difficulty: 'Senior' },
        { q: 'Як перевірити збіг приватного ключа і повноту ланцюга ДО застосування сертифіката на F5 чи Ingress?', a: 'Порівняти SHA-256 хеші `openssl x509 -pubkey` та `openssl pkey -pubout` і перевірити стенд командою `openssl s_client -CAfile root-only.pem` на `Verify return code: 0`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Виявлення пропущеного Intermediate CA і помилок EKU у OpenSSL',
        objectives: ['Знаходити прихований `code 21` через `-CAfile root-only.pem`.', 'Складати CSR із коректним `SAN` і `serverAuth, clientAuth`.'],
        steps: ['Звірте SHA-256 відкритого ключа сертифіката й ключа.', 'Перевірте `DNS.1/DNS.2/IP.1` та `EKU` у `san-csr.cnf`.']
      }
    },
    {
      title: 'Budowanie łańcucha zaufania X.509: `SAN` vs CN, błędy `EKU`, brakujący Intermediate CA i `openssl`',
      designBrief: 'Błyskawicznie diagnozuj błędy łańcucha TLS narzędziem openssl s_client, usuwaj brakujący Intermediate Sub-CA i stary CN bez SAN oraz dopasowuj EKU do mTLS/EAP-TLS.',
      overview: 'Większość awarii TLS/mTLS wynika z trzech błędów wdrożenia: (1) pominięty **Intermediate Sub-CA** w `fullchain.pem` (Chrome maskuje to przez AIA/cache, lecz Python/Go/curl padają z **`code 21`**!), (2) **`CN` bez `Subject Alternative Name (SAN)`** oraz (3) brakujący **`EKU`** (`serverAuth` / `clientAuth`) przy uwierzytelnianiu wzajemnym.',
      keyConcepts: [
        { term: 'Niepełny łańcuch (`Missing Intermediate CA`) i maskowanie w Chrome', detail: 'Testuj wyłącznie z `openssl s_client -CAfile corp-root-only.pem`: kod `21` natychmiast ujawnia brak pośredniego CA ukrywany przez przeglądarki.' },
        { term: '`SAN` obowiązkowy zamiast przestarzałego `Common Name (CN)`', detail: 'Współczesne biblioteki TLS ignorują `CN`; wszystkie FQDN i IP muszą znaleźć się w **`X509v3 Subject Alternative Name`**.' },
        { term: 'Extended Key Usage (`EKU`): `serverAuth` vs `clientAuth`', detail: 'Klienci 802.1X i mTLS wymagają `clientAuth (1.3.6.1.5.5.7.3.2)`, a serwery RADIUS/WWW — `serverAuth (1.3.6.1.5.5.7.3.1)`.' },
        { term: 'Kolejność w łańcuchu: `Leaf -> Sub-CA(s)` bez Root CA', detail: 'Wysyłanie samego Root CA przez serwer niepotrzebnie obciąża handshake TLS.' }
      ],
      architectureDetails: [
        'Wildcard `*.corp.example` pasuje wyłącznie do jednej etykiety po lewej (`nie v2.app.corp.example` ani gołego `corp.example`!).',
        'Porównywanie sum SHA-256 klucza publicznego z certyfikatu i klucza prywatnego przed wdrożeniem na F5/Nginx.',
        'Warunki wstępne i ostrzeżenie o ryzyku: potwierdź `Verify return code: 0 (ok)` przez `-CAfile root-only.pem` na środowisku testowym przed przełączeniem produkcji.',
        'Deterministyczny rollback: zachowaj poprzedni zestaw `cert + key + intermediate` jako zapasowy profil SSL lub Secret.'
      ],
      cliTitles: [
        'Pełna weryfikacja łańcucha X.509, SAN/EKU oraz zgodności kluczy w `openssl`',
        'Szablon konfiguracji OpenSSL dla CSR z Dual-EKU i Multi-SAN'
      ],
      expected: 'Simulated evidence: `openssl s_client -CAfile root-only.pem` ujawnia `Verify return code: 21` przy braku pośredniego CA i przechodzi na `0 (ok)` po poprawnym złożeniu `Leaf + Intermediate`.',
      comparisonTable: {
        title: 'Typowe sygnatury błędów łańcucha X.509',
        headers: ['Błąd / Kod', 'Przyczyna źródłowa', 'Dlaczego przeglądarka czasem działa', 'Rozwiązanie'],
        rows: [
          ['`Verify return code: 21`', 'Serwer nie wysyła **Intermediate Sub-CA**', 'Przeglądarki dociągają z AIA lub mają w cache', 'Zbuduj `fullchain.pem = Leaf + Sub-CA`'],
          ['`NET::ERR_CERT_COMMON_NAME_INVALID`', 'Tylko `CN` bez **`SAN`** lub zbyt głęboka subdomena pod wildcardem', 'Nigdy nie jest ukrywany', 'Wystaw nowy CSR z jawnym `DNS:` / `IP:` w `SAN`'],
          ['`unsupported certificate purpose` (`26`)', 'Brak **`serverAuth`** lub **`clientAuth`** w `EKU`', 'Natychmiastowy błąd w mTLS / 802.1X', 'Użyj szablonu CA z wymaganymi OID `EKU`'],
          ['`Verify return code: 19`', 'Klient nie ufa samemu **Root CA**', 'BYOD bez MDM lub Python `certifi`', 'Wypchnij Root CA przez MDM / magazyn systemowy']
        ]
      },
      troubleshooting: [
        { symptom: 'W Chrome kłódka świeci na zielono, ale Python CI, `curl` i aplikacja iOS wyrzucają `unable to verify local issuer certificate`', causes: ['Na Nginx/F5 wgrano sam `leaf.crt` bez pośredniego Sub-CA (`code 21`), co Chrome ukrył przez AIA.'], resolution: ['Dopisz Intermediate Sub-CA pod `leaf.crt` w `fullchain.pem`, zweryfikuj przez `-CAfile root-only.pem` i przeładuj usługę.'] },
        { symptom: 'Połączenie mTLS między serwisami kończy się `unsupported certificate purpose` mimo poprawnego SAN', causes: ['Certyfikat klienta ma wyłącznie `serverAuth` bez **`clientAuth`**.'], resolution: ['Wystaw ponownie certyfikat z szablonu zawierającego `clientAuth` (lub oba EKU).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego konfiguracja TLS pozbawiona **Intermediate CA** często działa w Chrome, a zawodzi w Pythonie, Go i `curl`?', a: 'Przeglądarki potrafią pobrać brakujący certyfikat pośredni przez adres **AIA** lub skorzystać z lokalnego cache; biblioteki OpenSSL/Python/Go nie robią tego i natychmiast zgłaszają `verify code 21`.', difficulty: 'Principal' },
        { q: 'Dlaczego certyfikat `*.corp.example` odrzuci adres `app.eu.corp.example` oraz domenę główną `corp.example`?', a: 'Zgodnie z RFC 6125 symbol `*` obejmuje dokładnie jedną etykietę z lewej; głęboka subdomena wymaga `*.eu.corp.example`, a domena główna osobnego wpisu `DNS:corp.example`.', difficulty: 'Senior' },
        { q: 'Jak przed podmianą na F5 lub Ingressie sprawdzić zgodność klucza prywatnego i kompletność łańcucha?', a: 'Porównać skróty SHA-256 `openssl x509 -pubkey` i `openssl pkey -pubout` oraz przetestować na stagingu `openssl s_client -CAfile root-only.pem` oczekując `Verify return code: 0`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Wykrywanie brakującego Intermediate CA i błędów EKU w OpenSSL',
        objectives: ['Demaskować ukryty błąd `code 21` parametrem `-CAfile root-only.pem`.', 'Skonfigurować CSR z `SAN` i `serverAuth, clientAuth`.'],
        steps: ['Porównaj skróty SHA-256 klucza publicznego z certyfikatu i klucza prywatnego.', 'Zweryfikuj `DNS.1/DNS.2/IP.1` oraz `EKU` w `san-csr.cnf`.']
      }
    }
  );

  // 3. svc-pki-crl-ocsp-stapling-deprecation
  regTopic(
    'svc-pki-crl-ocsp-stapling-deprecation',
    {
      title: 'Механіка відкликання: `CDP`/CRL, OCSP проти OCSP Stapling, закриття публічного OCSP та ізольовані зони',
      designBrief: 'Розмежовуйте CRL, OCSP і OCSP Stapling, адаптуйте Nginx після закриття OCSP у Let’s Encrypt і запобігайте зупинкам 802.1X/VPN через прострочений Root CRL NextUpdate.',
      overview: 'У 2025 році **Let’s Encrypt повністю закрив сервіс OCSP** через витік метаданих користувачів і крихкість `Must-Staple`, перейшовши на **CRLs + короткі сертифікати**. У приватному PKI (AD CS, ISE, ClearPass, VPN) CRL та OCSP залишаються критичними: прострочений `NextUpdate` навіть на рідкісному **Offline Root CRL** або недоступний `http://pki.corp.example/` у суворому режимі **`Hard-Fail`** миттєво блокує всіх клієнтів!',
      keyConcepts: [
        { term: 'Base + Delta CRL проти OCSP Responder', detail: 'CRL публікує список відкликаних серійних номерів із чітким терміном `NextUpdate`; OCSP відповідає точково в реальному часі.' },
        { term: 'OCSP Stapling (`TLS Status Request`)', detail: 'Сам веб-сервер кешує підписану відповідь OCSP і підкладає її клієнту у TLS handshake, не змушуючи браузер стукати в CA.' },
        { term: 'Закриття OCSP у Let’s Encrypt і пастка `Must-Staple`', detail: 'У сучасних сертифікатах Let’s Encrypt немає AIA OCSP URI — вимикайте `ssl_stapling on;` та не запитуйте `OCSP Must-Staple`!' },
        { term: '`Soft-Fail` проти `Hard-Fail` у NAC / VPN', detail: '`Hard-Fail` зупиняє підроблені відкликані сертифікати, але перетворює будь-який збій IIS/CDP або прострочений `NextUpdate` на загальнокорпоративний аутідж!' }
      ],
      architectureDetails: [
        'Прострочення **`NextUpdate` на Offline Root CRL** вбиває довіру до всього живого Issuing Sub-CA, хоч би той мав іще 8 років терміну.',
        'Налаштуйте проактивний моніторинг `NextUpdate` (`< 14 днів`), а не лише терміну дії leaf-сертифікатів!',
        'Передумови та попередження про ризик: вимикайте `Must-Staple` перед міграцією Let’s Encrypt та не ставте `Hard-Fail` на ISE/VPN, доки всі сегменти мережі стабільно не бачать HTTP CDP/OCSP.',
        'Детермінований відкат: при аварійному блокуванні негайно оновіть і розповсюдьте CRL (`certutil -crl`), а за згодою CISO тимчасово опустіть перевірку з `Hard-Fail` до `Best-Effort` на час ремонту.'
      ],
      cliTitles: [
        'Перевірка дати `NextUpdate` у CRL та стану OCSP Stapling (`curl` + `openssl`)',
        'Прямий запит до внутрішнього OCSP-відповідача (`openssl ocsp`)'
      ],
      expected: 'Simulated evidence: `openssl crl -noout -lastupdate -nextupdate` показує актуальний запас часу до `NextUpdate`, а `openssl ocsp` коректно фіксує `Cert Status: good` / `revoked`.',
      comparisonTable: {
        title: 'Механізми перевірки відкликання сертифікатів (2026–2027)',
        headers: ['Механізм', 'Трафік клієнта', 'Ризики приватності й доступності', 'Поточний статус'],
        rows: [
          ['**Base + Delta CRL (`HTTP`)**', 'Періодичне завантаження списку', 'Без витоку історії; критично пильнувати `NextUpdate`', '**База публічного PKI** + основа приватного PKI'],
          ['**Прямий OCSP**', 'Запит у CA на кожну сесію', 'Розкриває IP/домен провайдеру CA; падає в ізольованих мережах', '**Закрито на Let’s Encrypt**; працює в приватному AD CS'],
          ['**OCSP Stapling**', 'Сервер прикріплює відповідь у TLS', 'Повна відмова з `Must-Staple` при падінні responder', 'Прибирати на Let’s Encrypt; опціонально для інших CA'],
          ['**Короткі сертифікати (`<= 7–47d`)**', 'Для `6–10d` не потребують CRL/OCSP', 'Потрібна бездоганна 100% автоматизація ACME', 'Цільовий вектор сучасного Web PKI']
        ]
      },
      troubleshooting: [
        { symptom: 'Усі ПК Windows і 802.1X клієнти одночасно відмовили в автентифікації EAP-TLS у понеділок о 00:01', causes: ['Минув **`NextUpdate` 6-місячного Offline Root CRL** — Root CA не вмикали для підпису нового CRL!'], resolution: ['Увімкніть Offline Root CA, виконайте `certutil -crl`, оновіть `.crl` на HTTP-серверах і поставте алертування на `NextUpdate`.'] },
        { symptom: 'Логи Nginx забиті попередженнями `OCSP responder not specified` після оновлення Let’s Encrypt', causes: ['Let’s Encrypt прибрав OCSP URL із сертифікатів, а конфіг тримав `ssl_stapling on;`.'], resolution: ['Видаліть `ssl_stapling on` та переконайтеся у відсутності прапорців `Must-Staple`.'] }
      ],
      interviewQA: [
        { q: 'Чому Let’s Encrypt закрив сервіс **OCSP** на користь **CRL і коротких сертифікатів**, та що змінити в Nginx?', a: 'OCSP розкривав IP та відвідувані домени клієнтів, погано масштабувався і створював аварії через `Must-Staple`. На оновлених сертах Let’s Encrypt потрібно прибрати `ssl_stapling on` та не вмикати `Must-Staple`.', difficulty: 'Principal' },
        { q: 'Чому прострочений **`NextUpdate` на Offline Root CRL** паралізує весь ланцюг видачі, навіть коли Sub-CA та клієнтські сертифікати ще роками дійсні?', a: 'Строгий валідатор мусить підтвердити невідкликаність *кожної* ланки ланцюга (включно із Sub-CA!); якщо Root CRL прострочений, перевірка Sub-CA падає з `RevocationOffline`.', difficulty: 'Principal' },
        { q: 'Який компроміс між **Soft-Fail** і **Hard-Fail** перевіркою відкликання на NAC/VPN?', a: '`Hard-Fail` надійно блокує скомпрометовані ключі, але збій CDP/OCSP покладе всю компанію; `Soft-Fail` рятує аптайм при збої PKI-сервера, але дозволяє обхід при блокуванні CRL.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Моніторинг дедлайнів `NextUpdate` у CRL та аудит OCSP Stapling',
        objectives: ['Витягувати `NextUpdate` через `openssl crl`.', 'Відрізняти CRL-only відповіді від активного OCSP Stapling.'],
        steps: ['Отримайте дати Base/Root CRL через `openssl crl -noout -lastupdate -nextupdate`.', 'Перевірте поведінку `openssl s_client -status`.']
      }
    },
    {
      title: 'Mechanika odwołania certyfikatów: `CDP`/CRL, OCSP vs OCSP Stapling, wygaszenie OCSP i strefy izolowane',
      designBrief: 'Rozróżniaj CRL, OCSP i OCSP Stapling, dostosuj konfigurację Nginx po wyłączeniu OCSP przez Let’s Encrypt oraz chroń 802.1X/VPN przed wygaśnięciem NextUpdate na Root CRL.',
      overview: 'W 2025 r. **Let’s Encrypt zamknął usługę OCSP** z powodu wycieków prywatności i kruchości `Must-Staple`, przechodząc na **CRL i krótkie certyfikaty**. W prywatnym PKI (AD CS, ISE, ClearPass, VPN) CRL/OCSP nadal są kluczowe: wygaśnięcie `NextUpdate` na **Offline Root CRL** lub brak dostępu do `http://pki.corp.example/` w trybie **`Hard-Fail`** natychmiast odcina użytkowników!',
      keyConcepts: [
        { term: 'Base + Delta CRL vs Responder OCSP', detail: 'CRL to podpisana lista unieważnionych numerów seryjnych z datą `NextUpdate`; OCSP odpowiada w czasie rzeczywistym na zapytania o pojedynczy certyfikat.' },
        { term: 'OCSP Stapling (`TLS Status Request`)', detail: 'Serwer buforuje podpisany status OCSP i dokleja go do handshake’u TLS, odciążając CA i ukrywając historię przeglądania.' },
        { term: 'Koniec OCSP w Let’s Encrypt i pułapka `Must-Staple`', detail: 'Nowe certyfikaty Let’s Encrypt nie mają adresu AIA OCSP — usuń `ssl_stapling on;` i nie żądaj `OCSP Must-Staple`!' },
        { term: '`Soft-Fail` vs `Hard-Fail` w NAC / VPN', detail: '`Hard-Fail` zatrzymuje skradzione certyfikaty, ale zamienia awarię serwera IIS CDP lub wygaśnięcie `NextUpdate` w globalną awarię logowania!' }
      ],
      architectureDetails: [
        'Wygaśnięcie **`NextUpdate` na Offline Root CRL** unieważnia zaufanie do całego działającego Issuing Sub-CA mimo kilku lat jego własnej ważności.',
        'Monitoruj proaktywnie `NextUpdate` (`< 14 dni`), a nie tylko wygasanie certyfikatów serwerów!',
        'Warunki wstępne i ostrzeżenie o ryzyku: wyłącz `Must-Staple` przy odnowieniach Let’s Encrypt i nie uruchamiaj `Hard-Fail` na ISE/VPN przed potwierdzeniem osiągalności HTTP CDP/OCSP.',
        'Deterministyczny rollback: przy blokadzie wywołanej starym CRL natychmiast wygeneruj i opublikuj nowy (`certutil -crl`), a za zgodą CISO tymczasowo złagodź check z `Hard-Fail` do `Best-Effort` na czas naprawy.'
      ],
      cliTitles: [
        'Kontrola daty `NextUpdate` w CRL oraz statusu OCSP Stapling (`curl` + `openssl`)',
        'Bezpośrednie zapytanie do wewnętrznego respondera OCSP (`openssl ocsp`)'
      ],
      expected: 'Simulated evidence: `openssl crl -noout -lastupdate -nextupdate` potwierdza zapas ważności `NextUpdate`, a `openssl ocsp` zwraca `Cert Status: good` / `revoked`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów unieważniania certyfikatów (2026–2027)',
        headers: ['Mechanizm', 'Komunikacja klienta', 'Prywatność i ryzyko awarii', 'Aktualny status branżowy'],
        rows: [
          ['**Base + Delta CRL (`HTTP`)**', 'Okresowe pobranie listy', 'Brak wycieku odwiedzanych stron; pilnować `NextUpdate`', '**Podstawa Web PKI** + fundament prywatnego PKI'],
          ['**Bezpośredni OCSP**', 'Zapytanie do CA przy każdej sesji', 'Ujawnia IP/domenę dostawcy CA; nie działa offline', '**Zamknięty w Let’s Encrypt**; używany w prywatnym AD CS'],
          ['**OCSP Stapling**', 'Serwer dokleja odpowiedź w TLS', 'Pełna blokada przy `Must-Staple` i awarii CA', 'Wyłączyć na Let’s Encrypt; opcjonalny dla innych CA'],
          ['**Krótkie certyfikaty (`<= 7–47d`)**', 'Dla `6–10d` brak potrzeby CRL/OCSP', 'Wymaga niezawodnej automatyzacji ACME', 'Docelowy standard nowoczesnego Web PKI']
        ]
      },
      troubleshooting: [
        { symptom: 'Wszystkie stacje Windows i porty 802.1X jednocześnie odmawiają EAP-TLS w poniedziałek o 00:01', causes: ['Upłynął **`NextUpdate` 6-miesięcznego Offline Root CRL**, ponieważ nikt nie uruchomił Root CA w celu odnowienia listy!'], resolution: ['Włącz Offline Root CA, wykonaj `certutil -crl`, skopiuj `.crl` na serwery HTTP CDP i dodaj monitoring `NextUpdate`.'] },
        { symptom: 'Logi Nginx zapełniają się ostrzeżeniami `OCSP responder not specified` po odnowieniu Let’s Encrypt', causes: ['Let’s Encrypt usunął adresy OCSP z certyfikatów, a vhost zachował `ssl_stapling on;`.'], resolution: ['Usuń `ssl_stapling on` i `ssl_stapling_verify on` oraz wyklucz flagi `Must-Staple`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Let’s Encrypt wycofał **OCSP** na rzecz **CRL i krótkich certyfikatów** oraz co wymaga korekty w Nginx?', a: 'OCSP zdradzał adresy IP oraz odwiedzane domeny, tworzył wąskie gardła i awarie `Must-Staple`. W Nginx należy usunąć `ssl_stapling on` oraz wyłączyć `Must-Staple` przy certyfikatach ACME.', difficulty: 'Principal' },
        { q: 'Wyjaśnij, dlaczego wygasły **`NextUpdate` na Offline Root CRL** blokuje wszystkie certyfikaty końcowe mimo wieloletniej ważności Sub-CA.', a: 'Ścisła walidacja wymaga potwierdzenia statusu *każdego* ogniwa łańcucha (w tym Issuing Sub-CA); wygasły Root CRL powoduje błąd `RevocationOffline` dla całego Sub-CA.', difficulty: 'Principal' },
        { q: 'Jaki jest kompromis między **Soft-Fail** a **Hard-Fail** w bramkach VPN/NAC?', a: '`Hard-Fail` gwarantuje odrzucenie odwołanych certyfikatów, ale awaria serwera CRL/OCSP odcina całą firmę; `Soft-Fail` chroni dostępność podczas awarii PKI kosztem potencjalnego obejścia przy zablokowaniu dostępu do CRL.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Monitoring progów `NextUpdate` w CRL i audyt OCSP Stapling',
        objectives: ['Wyciągać `NextUpdate` narzędziem `openssl crl`.', 'Rozróżniać certyfikaty CRL-only od odpowiedzi z OCSP Stapling.'],
        steps: ['Pobierz i sprawdź daty Base/Root CRL przez `openssl crl -noout -lastupdate -nextupdate`.', 'Przeanalizuj wynik `openssl s_client -status`.']
      }
    }
  );

  // 4. svc-pki-scep-ndes-est-acme-automation
  regTopic(
    'svc-pki-scep-ndes-est-acme-automation',
    {
      title: 'Протоколи автоматизованої видачі: `SCEP`/`NDES` проти `EST` (RFC 7030) та `ACME` (RFC 8555)',
      designBrief: 'Обирайте оптимальний протокол під парк пристроїв (Intune, Catalyst IOS-XE, Linux/K8s), будуйте безпечний CNAME DNS-01 без повного доступу до зони та замінюйте NDES там, де доречно.',
      overview: 'Ручна генерація CSR створює нічні збої. Інфраструктура автоматизується трьома протоколами: **`SCEP`/`NDES`** (класичний HTTP-міст до Intune/MDM і старих комутаторів), **`EST` (`RFC 7030`)** (сучасна заміна по HTTPS із перевипуском через mTLS для Catalyst 9000/SD-WAN/IoT) і **`ACME` (`RFC 8555`)** (`Certbot`, `cert-manager`, `step-ca`) із перевірками `HTTP-01`, `DNS-01` і `TLS-ALPN-01`.',
      keyConcepts: [
        { term: '`SCEP` / `NDES` (паролі виклику та MDM-міст)', detail: 'Транспортується по HTTP із CMS-конвертом; потребує окремих коннекторів без відкриття самого AD CS назовні.' },
        { term: '`EST` (`RFC 7030` — наступник SCEP поверх HTTPS)', detail: 'Використовує TLS 1.2+ (`/.well-known/est`) і безшовний **`simplereenroll`** наявним mTLS-сертифікатом на пристроях Cisco/Aruba/IoT.' },
        { term: '`ACME` (`HTTP-01` проти `DNS-01` проти `TLS-ALPN-01`)', detail: '`HTTP-01` вимагає публічного порту `80` (без wildcard!); **`DNS-01` (`_acme-challenge TXT`)** підтримує wildcards і закриті внутрішні сервери!' },
        { term: 'Внутрішній корпоративний `ACME` (`step-ca` / Vault / AD CS ACME)', detail: 'Дає Kubernetes (`cert-manager`) і Linux-серверам автоматичні 30–90-денні приватні сертифікати.' }
      ],
      architectureDetails: [
        'Делегування **`CNAME _acme-challenge.app.corp.example -> app.acme-sandbox.corp.example`** не дозволяє веб-серверам змінювати бойову зону `corp.example`!',
        'Прокидання Intune NDES/Certificate Connector виключно по вихідному каналу без відкритих портів у DMZ.',
        'Передумови та попередження про ризик: виключайте `/.well-known/acme-challenge/` із редиректів SSO (Cloudflare Access/F5 APM) перед `HTTP-01` і тестуйте затримку реплікації DNS для `DNS-01` спочатку на Staging CA.',
        'Детермінований відкат: атомарні pre-reload тести й сповіщення про збій автопродовження на `33%` залишку.'
      ],
      cliTitles: [
        'Перевірка безпечного CNAME DNS-01 та Staging `--dry-run` через `certbot`',
        'Налаштування Trustpoint `EST` (`auto-enroll 80`) на Cisco IOS-XE'
      ],
      expected: 'Simulated evidence: `certbot --dry-run` проходить у делегованій зоні `acme-sandbox`, а `show crypto pki certificates` на IOS-XE показує `CORP-EST-CA` з `auto-enroll 80`.',
      comparisonTable: {
        title: 'Порівняння протоколів автоматизації PKI',
        headers: ['Протокол', 'Транспорт', 'Wildcard / Ізольовані мережі?', 'Цільові платформи'],
        rows: [
          ['**`SCEP` / `NDES`**', 'HTTP + CMS (challenge password)', 'Внутрішні MDM/мережі через NDES', 'Intune MDM, Jamf, старі Cisco IOS'],
          ['**`EST` (`RFC 7030`)**', '**HTTPS (`TLS 1.2+` + `mTLS`)**', 'Внутрішня інфраструктура та IoT', 'Cisco Catalyst 9k/SD-WAN, Aruba, промисловий IoT'],
          ['**`ACME HTTP-01`**', 'ACME HTTPS + відкритий `:80`', '**Ні** (потрібен публічний порт 80)', 'Зовнішні веб-сервери'],
          ['**`ACME DNS-01`**', 'ACME HTTPS + API запис `TXT`', '**Так (Wildcards + приватні зони)**', 'K8s `cert-manager`, Infoblox/Route53/Cloudflare']
        ]
      },
      troubleshooting: [
        { symptom: 'Оновлення ACME `HTTP-01` падає кожні 60 днів за Cloudflare Access чи F5 APM SSO', causes: ['Шлюз SSO перехопив `/.well-known/acme-challenge/*` і відповів `302 Redirect` на сторінку логіну IdP.'], resolution: ['Перейдіть на **`ACME DNS-01`** (через делегований CNAME) або зробіть виняток без авторизації саме для `/.well-known/acme-challenge/*`.'] },
        { symptom: 'Нові ноутбуки в Intune перестали отримувати SCEP-сертифікати через NDES', causes: ['Стандартний NDES IIS має сувору привʼязку до одного шаблону або конфлікт прав модуля Intune Policy.'], resolution: ['Перевірте журнали `NDES` в Event Viewer та реєстр `MSCEP` / права облікового запису NDES на шаблон у AD CS.'] }
      ],
      interviewQA: [
        { q: 'Чому **`EST (RFC 7030)`** переважає застарілий **`SCEP`** на сучасних комутаторах Catalyst і SD-WAN?', a: 'EST працює напряму поверх HTTPS і виконує автоматичне перевипускання `simplereenroll` за чинним mTLS-сертифікатом пристрою без відкритих HTTP-паролів виклику.', difficulty: 'Principal' },
        { q: 'Як увімкнути **`ACME DNS-01`** на десятках серверів, не видаючи їм API-ключів із правом правки бойової DNS-зони `corp.example`?', a: 'Делегувати `_acme-challenge.app.corp.example` через **`CNAME`** в ізольовану пісочницю `acme-sandbox.corp.example` і видати серверам обмежений токен лише на TXT у цій пісочниці.', difficulty: 'Principal' },
        { q: 'Коли інженер зобовʼязаний обрати **`DNS-01`** замість `HTTP-01`?', a: 'Для будь-яких wildcard-сертифікатів (`*.corp.example`), серверів за закритими фаєрволами без публічного порту `80` або сайтів за SSO-авторизацією.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Ізоляція ACME `DNS-01` через CNAME та аудит EST автопродовження',
        objectives: ['Захистити основну зону DNS делегуванням `_acme-challenge`.', 'Перевірити параметри `auto-enroll` та Staging ACME.'],
        steps: ['Протестуйте `dig _acme-challenge...` через CNAME у `acme-sandbox`.', 'Перевірте `enrollment url` і `revocation-check` у конфізі IOS-XE EST.']
      }
    },
    {
      title: 'Protokoły automatyzacji wydawania: `SCEP`/`NDES` vs `EST` (RFC 7030) i `ACME` (RFC 8555)',
      designBrief: 'Dobieraj protokół enrollmentu pod flotę urządzeń (Intune, Catalyst IOS-XE, Linux/K8s), zabezpieczaj DNS-01 delegacją CNAME bez uprawnień do całej strefy i zastępuj NDES tam, gdzie warto.',
      overview: 'Ręczne wklejanie CSR kończy się nocnymi awariami. Współczesna automatyzacja opiera się na trzech standardach: **`SCEP`/`NDES`** (klasyczny most HTTP dla Intune/MDM i starszych switchy), **`EST` (`RFC 7030`)** (następca po HTTPS z odnawianiem przez mTLS dla Catalyst 9000/SD-WAN/IoT) oraz **`ACME` (`RFC 8555`)** (`Certbot`, `cert-manager`, `step-ca`) z wyzwaniami `HTTP-01`, `DNS-01` i `TLS-ALPN-01`.',
      keyConcepts: [
        { term: '`SCEP` / `NDES` (hasła wyzwania i most MDM)', detail: 'Działa po HTTP w kopercie CMS; wymaga wystawienia dedykowanego konektora bez bezpośredniej ekspozycji AD CS w internecie.' },
        { term: '`EST` (`RFC 7030` — następca SCEP po HTTPS)', detail: 'Korzysta z TLS 1.2+ (`/.well-known/est`) i bezpiecznego **`simplereenroll`** przy użyciu obecnego certyfikatu mTLS na sprzęcie Cisco/Aruba/IoT.' },
        { term: '`ACME` (`HTTP-01` vs `DNS-01` vs `TLS-ALPN-01`)', detail: '`HTTP-01` wymaga otwartego portu `80` (bez wildcardów!); **`DNS-01` (`_acme-challenge TXT`)** obsługuje wildcardy i odizolowane serwery!' },
        { term: 'Wewnętrzny korporacyjny `ACME` (`step-ca` / Vault / AD CS ACME)', detail: 'Zapewnia klastrom Kubernetes (`cert-manager`) i hostom Linux automatyczne prywatne certyfikaty na 30–90 dni.' }
      ],
      architectureDetails: [
        'Delegacja **`CNAME _acme-challenge.app.corp.example -> app.acme-sandbox.corp.example`** chroni produkcyjną strefę `corp.example` przed nadpisaniem przez token serwera WWW!',
        'Konektor Intune NDES/Certificate Connector powinien komunikować się wyłącznie wychodząco bez otwartych portów DMZ.',
        'Warunki wstępne i ostrzeżenie o ryzyku: wyłącz przekierowania SSO (Cloudflare Access/F5 APM) dla `/.well-known/acme-challenge/` przed `HTTP-01` oraz testuj opóźnienia propagacji `DNS-01` najpierw na Staging CA.',
        'Deterministyczny rollback: testy konfiguracji przed przeładowaniem oraz alarmowanie przy nieudanym odnowieniu poniżej `33%` ważności.'
      ],
      cliTitles: [
        'Weryfikacja bezpiecznego CNAME DNS-01 oraz Staging `--dry-run` przez `certbot`',
        'Konfiguracja Trustpoint `EST` (`auto-enroll 80`) na Cisco IOS-XE'
      ],
      expected: 'Simulated evidence: `certbot --dry-run` przechodzi w oddelegowanej strefie `acme-sandbox`, a `show crypto pki certificates` na IOS-XE wykazuje `CORP-EST-CA` z `auto-enroll 80`.',
      comparisonTable: {
        title: 'Porównanie protokołów automatyzacji PKI',
        headers: ['Protokół', 'Transport', 'Wildcard / Sieci wewnętrzne?', 'Główne zastosowania'],
        rows: [
          ['**`SCEP` / `NDES`**', 'HTTP + CMS (hasło wyzwania)', 'Wewnętrzne MDM/switche przez NDES', 'Intune MDM, Jamf, starsze Cisco IOS'],
          ['**`EST` (`RFC 7030`)**', '**HTTPS (`TLS 1.2+` + `mTLS`)**', 'Infrastruktura wewnętrzna i IoT', 'Cisco Catalyst 9k/SD-WAN, Aruba, bramki przemysłowe'],
          ['**`ACME HTTP-01`**', 'ACME HTTPS + otwarty port `:80`', '**Nie** (wymaga publicznego portu 80)', 'Publiczne serwery WWW'],
          ['**`ACME DNS-01`**', 'ACME HTTPS + wpis `TXT` przez API', '**Tak (Wildcardy + strefy prywatne)**', 'K8s `cert-manager`, Infoblox/Route53/Cloudflare']
        ]
      },
      troubleshooting: [
        { symptom: 'Odnowienie ACME `HTTP-01` zawodzi co 60 dni za bramką Cloudflare Access lub F5 APM SSO', causes: ['Bramka SSO przechwyciła `/.well-known/acme-challenge/*` i zwróciła `302 Redirect` do ekranu logowania IdP.'], resolution: ['Przełącz na **`ACME DNS-01`** (przez delegowany CNAME) lub wyłącz wymóg logowania ściśle dla `/.well-known/acme-challenge/*`.'] },
        { symptom: 'Nowe laptopy w Intune przestały pobierać certyfikaty SCEP przez NDES', causes: ['Domyślny serwer NDES IIS obsługuje sztywno jeden szablon lub doszło do błędu uprawnień Intune Policy Module.'], resolution: ['Sprawdź logi `NDES` w Event Viewer, wpisy rejestru `MSCEP` oraz uprawnienia konta NDES do szablonu AD CS.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego **`EST (RFC 7030)`** przewyższa starszy **`SCEP`** na nowoczesnych przełącznikach Catalyst i w SD-WAN?', a: 'EST działa natywnie po HTTPS i obsługuje bezhasłowe odnawianie `simplereenroll` przez uwierzytelnianie mTLS dotychczasowym certyfikatem urządzenia.', difficulty: 'Principal' },
        { q: 'Jak wdrożyć **`ACME DNS-01`** na 50 serwerach bez oddawania im uprawnień do modyfikacji głównej strefy DNS `corp.example`?', a: 'Oddelegować `_acme-challenge.app.corp.example` przez **`CNAME`** do odizolowanej strefy `acme-sandbox.corp.example` i ograniczyć klucz API serwera WWW wyłącznie do rekordów TXT w tej piaskownicy.', difficulty: 'Principal' },
        { q: 'Kiedy inżynier musi wybrać **`DNS-01`** zamiast `HTTP-01`?', a: 'Zawsze przy certyfikatach wildcard (`*.corp.example`), hostach wewnętrznych za zaporami bez portu `80` oraz aplikacjach ukrytych za logowaniem SSO.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Izolacja ACME `DNS-01` przez CNAME i audyt odnawiania EST',
        objectives: ['Zabezpieczyć strefę produkcyjną delegacją `_acme-challenge`.', 'Zweryfikować `auto-enroll` i tryb Staging ACME.'],
        steps: ['Prześledź `dig _acme-challenge...` przez CNAME do `acme-sandbox`.', 'Sprawdź `enrollment url` i `revocation-check` w Trustpoincie IOS-XE EST.']
      }
    }
  );

  // 5. svc-pki-eap-tls-adcs-intune-nac
  regTopic(
    'svc-pki-eap-tls-adcs-intune-nac',
    {
      title: 'Корпоративний NAC PKI: сертифікати AD CS + Intune/Jamf для `802.1X EAP-TLS` (Cisco ISE та Aruba ClearPass)',
      designBrief: 'Інтегруйте корпоративний PKI із 802.1X EAP-TLS без збоїв KB5014754 Strong Mapping, суворих лімітів Apple 398 днів та невдалих перевірок CRL на PSN/ClearPass.',
      overview: 'Безпарольний **`802.1X EAP-TLS`** забезпечує взаємну перевірку сертифікатів між клієнтом і ISE/ClearPass. Три головні причини раптових відмов у великих мережах: (1) вимкнені SID URI-розширення **`KB5014754` Strong Certificate Mapping** у SCEP-профілях Windows, (2) серверні RADIUS-сертифікати з терміном `> 397 днів` або без `SAN`, що миттєво відкидаються macOS/iOS, та (3) відсутність AD компʼютерного запису для Cloud-Only **Entra-ID** ноутбуків.',
      keyConcepts: [
        { term: 'Двостороння валідація: Суплікант <-> RADIUS (ISE / ClearPass)', detail: 'Клієнт звіряє Root + точний FQDN RADIUS-сервера (`ніколи не знімайте Validate Server Cert!` — інакше Evil-Twin перехопить довіру); ISE/ClearPass перевіряє клієнтський `clientAuth` + CRL.' },
        { term: 'Microsoft Strong Certificate Mapping (`KB5014754` — SID URI у SAN)', detail: 'Контролери домену вимагають `URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>` всередині SCEP-сертифікатів для безпечної привʼязки користувача/пристрою.' },
        { term: 'Окремий RADIUS EAP-сертифікат і `<= 397` днів для Apple', detail: 'Не змішуйте адмін-портал GUI із RADIUS EAP сертифікатом і тримайте термін `<= 397` днів із повним Sub-CA.' },
        { term: 'Хмарні Entra-Joined ПК vs `TEAP` (`EAP-Chaining`)', detail: 'Чисті Entra-пристрої не мають компʼютера в локальному AD — налаштуйте інтеграцію MDM API (Intune/Jamf) або auth за SAN сертифіката замість жорсткого AD Computer Lookup.' }
      ],
      architectureDetails: [
        'Машинні сертифікати дають підключення Wi-Fi/LAN ще до входу користувача в Windows; **`TEAP`** поєднує перевірку компʼютера та користувача в одному TLS-тунелі.',
        'Пряме завантаження HTTP CDP на PSN-вузлах ISE/ClearPass без залежності від зовнішніх проксі.',
        'Передумови та попередження про ризик: розповсюдьте новий Root/Sub-CA через Intune/GPO на >99% парку до заміни PKI й перевірте `curl -I` до HTTP CDP прямо з підмережі NAC.',
        'Детермінований відкат: тримайте пілотні групи в Intune для нових Wi-Fi/EAP-TLS профілів і резервний профіль сертифіката на ISE/CPPM.'
      ],
      cliTitles: [
        'Перевірка машинного сертифіката `EAP-TLS`, `clientAuth` і `KB5014754` SID (`certutil` / `openssl`)',
        'Перевірка досяжності HTTP CDP-списку з підмережі ISE/ClearPass'
      ],
      expected: 'Simulated evidence: `certutil -store My` підтверджує наявність `Client Authentication` EKU і `URI:...sid:...`, а ISE/ClearPass показує `Authentication Succeeded (EAP-TLS)` після успішного завантаження CRL по HTTP.',
      comparisonTable: {
        title: 'Матриця відмов `802.1X EAP-TLS`',
        headers: ['Етап збою', 'Симптом', 'Першопричина PKI', 'Виправлення'],
        rows: [
          ['**Клієнт відхиляє RADIUS**', 'Запит `"Trust certificate?"` або розрив на етапі TLS', 'RADIUS-серт без Sub-CA, >397d для Apple або без Root/FQDN у MDM', 'MDM: Root CA + явні RADIUS SAN; серт `<= 397d` з `fullchain`'],
          ['**NAC відхиляє клієнта**', '`Unknown CA` або `CRL Download Failed` в ISE/CPPM', 'У Trust Store немає Sub-CA або закритий порт `80` на CDP', 'Імпорт Root+Sub-CA і дозвіл HTTP `:80` до CDP'],
          ['**Збій Strong Mapping (`KB5014754`)**', 'AD відхиляє валідний SCEP-сертифікат', 'Бракує `URI:tag:microsoft.com,2022-09-14:sid:...` у SAN', 'Додати SID URI у шаблон Intune SCEP'],
          ['**Cloud-Only Entra ПК**', 'TLS пройшов, але `Authorization Denied`', 'Політика NAC шукає неіснуючий AD-компʼютер', 'Використовувати **MDM API / SAN-мапінг** замість AD Computer lookup']
        ]
      },
      troubleshooting: [
        { symptom: 'Ноутбуки Windows масово перестають заходити в `EAP-TLS` Wi-Fi після увімкнення посиленої перевірки на DC', causes: ['Старі SCEP-сертифікати з Intune/NDES не містять розширення **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** (`KB5014754`).'], resolution: ['Оновіть SCEP-профіль у Intune для додавання SID URI та перевипустіть машинні сертифікати.'] },
        { symptom: 'macOS та iOS перестали пускати в корпоративний Wi-Fi після заміни RADIUS-сертифіката ISE/ClearPass, хоча Windows працює', causes: ['Новий серверний сертифікат має термін дії **`> 398 днів`** або в профілі MDM iOS/macOS не прописаний точний SAN/Sub-CA.'], resolution: ['Перевидайте EAP-сертифікат строком `<= 397 днів` із `serverAuth` EKU та повним проміжним ланцюгом.'] }
      ],
      interviewQA: [
        { q: 'Чому в профілі `802.1X EAP-TLS` потрібно фіксувати **І Root CA, І точні FQDN RADIUS-серверів**?', a: 'Привʼязка лише публічного CA без списку імен дозволяє точці доступу Evil-Twin підкласти будь-який довірений сертифікат (наприклад, чужого домену) й обдурити суплікант.', difficulty: 'Principal' },
        { q: 'Що ламає `EAP-TLS` для **хмарних Entra-Joined** ноутбуків у класичній політиці Cisco ISE / Aruba ClearPass?', a: 'TLS проходить чисто, але подальший крок авторизації шукає обʼєкт компʼютера в локальному on-prem AD (де його немає); такі пристрої авторизують за SAN/сертифікатом та інтеграцією Intune MDM API.', difficulty: 'Principal' },
        { q: 'Які жорсткі вимоги Apple iOS/macOS часто ламають RADIUS-сертифікати після ручної заміни?', a: 'Максимальний термін дії серверного сертифіката `<= 398 днів` (безпечно `<= 397`), наявність точного `DNS:` у SAN та присутність `serverAuth` в EKU.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Перевірка машинного сертифіката `EAP-TLS` і доступності CRL для NAC',
        objectives: ['Знаходити `clientAuth` EKU і `KB5014754` SID URI у SAN.', 'Перевіряти ліміти Apple `<= 397` днів для RADIUS-сертів.'],
        steps: ['Перегляньте розширення сертифіката через `openssl x509 -text`.', 'Підтвердіть HTTP 200 до `CDP` із мережі NAC без проксі.']
      }
    },
    {
      title: 'Korporacyjne NAC PKI: certyfikaty AD CS + Intune/Jamf dla `802.1X EAP-TLS` (Cisco ISE i Aruba ClearPass)',
      designBrief: 'Integruj firmowe PKI z 802.1X EAP-TLS bez wpadek KB5014754 Strong Mapping, limitu 398 dni Apple oraz niedostępnego CRL na węzłach PSN/ClearPass.',
      overview: 'Bezhasłowy **`802.1X EAP-TLS`** opiera się na wzajemnym uwierzytelnianiu certyfikatami między hostem a ISE/ClearPass. Trzy najczęstsze przyczyny masowych blokad w firmach to: (1) brak rozszerzenia SID URI **`KB5014754` Strong Mapping** w SCEP dla Windows, (2) certyfikaty RADIUS ważne `> 397 dni` lub bez pełnego łańcucha odrzucane przez Apple iOS/macOS oraz (3) brak konta komputerowego AD dla stacji **Entra-ID Cloud-Only**.',
      keyConcepts: [
        { term: 'Walidacja obustronna: Suplikant <-> RADIUS (ISE / ClearPass)', detail: 'Klient sprawdza Root + jawne FQDN serwera RADIUS (`nigdy nie odznaczaj Validate Server Cert!` — ryzyko ataku Evil-Twin); ISE/ClearPass weryfikuje certyfikat klienta + CRL.' },
        { term: 'Microsoft Strong Certificate Mapping (`KB5014754` — SID URI w SAN)', detail: 'Kontrolery domeny wymagają `URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>` w certyfikatach SCEP przy mapowaniu AD.' },
        { term: 'Osobny certyfikat RADIUS EAP i limit `<= 397` dni dla Apple', detail: 'Oddziel certyfikat EAP od GUI administratora i utrzymuj ważność `<= 397` dni z pełnym łańcuchem Sub-CA.' },
        { term: 'Urządzenia Cloud-Only Entra vs `TEAP` (`EAP-Chaining`)', detail: 'Laptopy Entra-joined nie mają konta w lokalnym AD — użyj integracji MDM API (Intune/Jamf) lub mapowania ról po samym SAN.' }
      ],
      architectureDetails: [
        'Certyfikaty maszynowe dają dostęp przed logowaniem użytkownika w Windows; **`TEAP`** weryfikuje jednocześnie maszynę i użytkownika w jednym tunelu TLS.',
        'Bezpośrednie pobieranie HTTP CDP przez węzły ISE/ClearPass bez pętli proxy.',
        'Warunki wstępne i ostrzeżenie o ryzyku: wypchnij Root/Sub-CA przez Intune/GPO na >99% floty przed podmianą PKI i przetestuj `curl -I` do HTTP CDP z podsieci NAC.',
        'Deterministyczny rollback: pilotuj nowe profile Wi-Fi/EAP-TLS w Intune per grupa testowa i zachowaj zapasowy certyfikat EAP na ISE/CPPM.'
      ],
      cliTitles: [
        'Inspekcja maszynowego certyfikatu `EAP-TLS`, `clientAuth` oraz `KB5014754` SID (`certutil` / `openssl`)',
        'Weryfikacja osiągalności listy HTTP CDP z podsieci ISE/ClearPass'
      ],
      expected: 'Simulated evidence: `certutil -store My` potwierdza `Client Authentication` EKU i `URI:...sid:...`, a ISE/ClearPass rejestruje `Authentication Succeeded (EAP-TLS)` po pobraniu CRL przez HTTP.',
      comparisonTable: {
        title: 'Macierz awarii `802.1X EAP-TLS`',
        headers: ['Etap błędu', 'Objaw', 'Przyczyna PKI', 'Naprawa'],
        rows: [
          ['**Klient odrzuca RADIUS**', 'Okno `"Trust certificate?"` lub zerwanie TLS', 'Brak Sub-CA, >397d dla Apple lub brak przypięcia Root/FQDN w MDM', 'MDM: Root CA + jawne SAN RADIUS; cert `<= 397d` z `fullchain`'],
          ['**NAC odrzuca klienta**', '`Unknown CA` lub `CRL Download Failed` w ISE/CPPM', 'Brak Sub-CA w Trust Store lub zablokowany port `80` do CDP', 'Wgraj Root+Sub-CA i otwórz HTTP `:80` do CDP'],
          ['**Błąd Strong Mapping (`KB5014754`)**', 'AD odrzuca poprawny certyfikat SCEP', 'Brak `URI:tag:microsoft.com,2022-09-14:sid:...` w SAN', 'Zaktualizuj szablon Intune SCEP o SID URI'],
          ['**Laptop Cloud-Only Entra**', 'TLS przechodzi, ale `Authorization Denied`', 'Polityka NAC wymaga nieistniejącego obiektu AD', 'Przełącz na **MDM API / mapowanie po SAN** zamiast AD lookup']
        ]
      },
      troubleshooting: [
        { symptom: 'Laptopy Windows tracą `EAP-TLS` Wi-Fi zaraz po wymuszeniu Strong Mapping na Kontrolerach Domeny', causes: ['Wcześniejsze certyfikaty SCEP z Intune/NDES nie zawierają wpisu **`URI:tag:microsoft.com,2022-09-14:sid:<ObjectSID>`** (`KB5014754`).'], resolution: ['Zaktualizuj profil SCEP w Intune o atrybut SID URI i odnów certyfikaty na końcówkach.'] },
        { symptom: 'macOS i iOS odrzucają sieć korporacyjną po wymianie certyfikatu RADIUS ISE/ClearPass mimo działania Windows', causes: ['Nowy certyfikat serwera wystawiono na **`> 398 dni`** lub brakuje jawnego wpisu nazwy w profilu MDM Apple.'], resolution: ['Wystaw certyfikat EAP na `<= 397 dni` z `serverAuth` EKU i pełnym łańcuchem pośrednim.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego profil `802.1X EAP-TLS` musi przypinać **ZARÓWNO zaufany Root CA, JAK i dokładne nazwy serwerów RADIUS**?', a: 'Samo zaufanie do publicznego Root CA bez weryfikacji nazwy pozwala fałszywemu AP Evil-Twin przedstawić dowolny ważny certyfikat i przechwycić negocjację EAP.', difficulty: 'Principal' },
        { q: 'Co powoduje odrzucenie laptopów **Cloud-Only Entra-ID** w klasycznej polityce Cisco ISE / Aruba ClearPass?', a: 'Faza TLS przechodzi, lecz reguła autoryzacji szuka konta komputera w lokalnym AD; stacje czysto chmurowe wymagają sprawdzania przez MDM API (Intune/Jamf) lub atrybuty SAN.', difficulty: 'Principal' },
        { q: 'Jakie wymogi Apple iOS/macOS najczęściej powodują awarię po odnowieniu certyfikatu serwera RADIUS?', a: 'Okres ważności przekraczający `398 dni` (bezpiecznie `<= 397 dni`), brak pełnego pośredniego CA, brak `serverAuth` EKU lub brak zgodnego `DNS:` w SAN.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Audyt certyfikatu `EAP-TLS` na hoście i test dostępności CRL dla NAC',
        objectives: ['Weryfikować `clientAuth` EKU i `KB5014754` SID URI w SAN.', 'Sprawdzać zgodność certyfikatów RADIUS z limitem `<= 397` dni dla Apple.'],
        steps: ['Przejrzyj rozszerzenia certyfikatu za pomocą `openssl x509 -text`.', 'Potwierdź HTTP 200 dla ścieżki `CDP` z podsieci NAC bez proxy.']
      }
    }
  );

  // 6. svc-pki-tls-proxy-subca-pinning-rotation
  regTopic(
    'svc-pki-tls-proxy-subca-pinning-rotation',
    {
      title: 'PKI для проксі TLS-інспекції: виділений Issuing Sub-CA (`pathlen:0`), пінінг і безболісна ротація',
      designBrief: 'Видавайте фаєрволам і SSE-проксі ізольований Sub-CA з pathlen:0 та обовʼязковим Forward Untrust CA, вирішуйте помилки CLI-сховищ/mTLS та змінюйте Sub-CA без апдейту Root CA на ПК.',
      overview: 'Усі проксі розшифровки HTTPS (`PAN-OS`, `FortiGate`, `Zscaler`, `Netskope`) підписують синтетичні сертифікати на льоту від свого **Proxy Sub-CA**. Кілька критичних правил безпеки: (1) видавайте окремий Sub-CA із **`CA:TRUE, pathlen:0`** від вашого корпоративного Root CA (тоді заміна самого Sub-CA не вимагає пушу нового Root на тисячі ПК!), (2) на PAN-OS обовʼязково розділяйте **Forward Trust** і **Forward Untrust**, та (3) виключайте вихідний **client `mTLS`** і pinning у No-Decrypt.',
      keyConcepts: [
        { term: 'Виділений Sub-CA з `CA:TRUE, pathlen:0`', detail: 'Обмежує проксі лише підписом кінцевих leaf-сертів без права створювати дочірні CA та успадковує довіру до вже встановленого на ПК Enterprise Root CA.' },
        { term: 'Пара `Forward Trust` та `Forward Untrust` (Palo Alto)', detail: 'Forward Untrust гарантує, що прострочені або підроблені зовнішні сайти залишаться у браузері червоним попередженням, а не «відмиються» довіреним сертифікатом!' },
        { term: 'Приватні сховища CLI (`certifi`, Java `cacerts`, Node, Git)', detail: 'Python/Node/Java ігнорують системний Trust Store ОС — MDM має пушити `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS` і `keytool` імпорт.' },
        { term: 'Фізична межа MITM: вихідний клієнтський `mTLS` і Pinning', detail: 'Проксі не може перепідписати запит приватним ключем користувача у client-mTLS — такі партнерські домени завжди йдуть у **No-Decrypt**.' }
      ],
      architectureDetails: [
        'Безпечна ротація `Forward-Trust-SubCA-v2` від того ж Root CA вимагає лише віддачі проміжного сертифіката проксі у `ServerHello`.',
        'Перевірка поведінки через `expired.badssl.com` перед введенням SSL Decryption.',
        'Передумови та попередження про ризик: переконайтеся, що Proxy Sub-CA має `CA:TRUE` + `Certificate Sign`, налаштуйте окремий Untrust CA і перенесіть відомі mTLS-партнерки у No-Decrypt.',
        'Детермінований відкат: тримайте попередній `Forward Trust` сертифікат у резерві на PAN-OS/SSE для миттєвого коміту відкату.'
      ],
      cliTitles: [
        'Перевірка `CA:TRUE, pathlen:0` у Proxy Sub-CA та інжекту в Python/Node/Git',
        'Імпорт корпоративного Root CA у Java `cacerts` через `keytool`'
      ],
      expected: 'Simulated evidence: `openssl x509` підтверджує `CA:TRUE, pathlen:0`, браузер і Python (`REQUESTS_CA_BUNDLE`) проходять без помилок, а прострочені сайти отримують Untrust-попередження.',
      comparisonTable: {
        title: 'Типові збої TLS-проксування та способи усунення',
        headers: ['Збій', 'Помилка на клієнті', 'Причина', 'Виправлення'],
        rows: [
          ['**Немає `CA:TRUE` на проксі-серті**', '`CA_CERT_USED_AS_END_ENTITY` всюди', 'Завантажено звичайний server cert замість Sub-CA', 'Видати Sub-CA з `CA:TRUE, pathlen:0, keyCertSign`'],
          ['**Ламається вихідний `mTLS`**', 'Партнер віддає `400 No required SSL certificate`', 'Проксі обірвав клієнтську автентифікацію MITM-ом', 'Додати партнерський mTLS FQDN у **Do-Not-Decrypt**'],
          ['**Браузер ОК, `pip`/`npm` падають**', '`CERTIFICATE_VERIFY_FAILED` у консолі', 'Рантайми тримають власний бандл CA', 'Налаштувати MDM env (`REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`)'],
          ['**Немає `Untrust` CA**', 'Недійсні сайти виглядають довіреними!', 'Proxy використав Trust CA для поганих сайтів', 'Додати окремий самопідписаний **Forward Untrust CA**']
        ]
      },
      troubleshooting: [
        { symptom: 'B2B-портал із клієнтським сертифікатом (`mTLS`) перестав пускати користувачів одразу після запуску SSL Forward Proxy', causes: ['Проксі перехопив TLS і не зміг відтворити підпис приватним ключем клієнта.'], resolution: ['Внесіть домен партнера в першочергове правило **SSL No-Decrypt**.'] },
        { symptom: '`expired.badssl.com` відкривається із зеленим замком крізь фаєрвол', causes: ['Забули призначити ізольований **Forward Untrust CA** для невалідних зовнішніх сертифікатів.'], resolution: ['Згенеруйте окремий не-довірений `Forward Untrust` сертифікат виключно на фаєрволі й привʼяжіть його в налаштуваннях Decryption.'] }
      ],
      interviewQA: [
        { q: 'Чому проксі TLS-інспекції принципово не здатен пропускати крізь себе вихідний **клієнтський `mTLS`**?', a: 'Сервер вимагає підпис рукостискання приватним ключем самого клієнта; проксі, розриваючи TLS на дві сесії, не володіє цим приватним ключем, тому будь-які зовнішні mTLS-ресурси мають іти в No-Decrypt.', difficulty: 'Principal' },
        { q: 'Навіщо Proxy Sub-CA обмеження **`pathlen:0`** і навіщо на PAN-OS другий **Forward Untrust CA**?', a: '`pathlen:0` не дозволяє фаєрволу випускати нові проміжні CA в разі зламу; **Forward Untrust CA** не дає фаєрволу підписувати довіреним ключем прострочені/фішингові зовнішні сайти.', difficulty: 'Principal' },
        { q: 'Чому заміна простроченого Proxy Sub-CA минає без доналаштування ноутбуків, якщо він підписаний стабільним **Enterprise Root CA**?', a: 'Ноутбуки вже тримають довгостроковий Root CA у MDM, тож достатньо, щоб оновлений `Sub-CA v2` передавався проксі-сервером у ланцюзі `ServerHello`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Аудит обмежень Proxy Sub-CA та перевірка через `badssl.com`',
        objectives: ['Підтвердити `CA:TRUE, pathlen:0` на ключі фаєрвола.', 'Перевірити інжект довіри для CLI і виключення mTLS.'],
        steps: ['Виконайте `openssl x509 -noout -text` на тестовому Sub-CA.', 'Проведіть контрольний чеклист на `expired`/`self-signed`/`pinning` сценаріях.']
      }
    },
    {
      title: 'PKI dla proxy inspekcji TLS: dedykowane Issuing Sub-CA (`pathlen:0`), pinning i rotacja bez przestojów',
      designBrief: 'Wydawaj firewallom i proxy SSE odizolowane Sub-CA z pathlen:0 oraz obowiązkowym Forward Untrust CA, rozwiązuj błędy magazynów CLI/mTLS i rotuj Sub-CA bez aktualizacji Root CA na stacjach.',
      overview: 'Każde proxy deszyfracji TLS (`PAN-OS`, `FortiGate`, `Zscaler`, `Netskope`) wystawia syntetyczne certyfikaty w locie własnym **Proxy Sub-CA**. Kluczowe reguły: (1) używaj osobnego Sub-CA z **`CA:TRUE, pathlen:0`** pod firmowym Root CA (wtedy rotacja Sub-CA nie wymaga dystrybucji nowego Roota na laptopy!), (2) na PAN-OS utrzymuj osobne **Forward Trust** i **Forward Untrust** oraz (3) wykluczaj wychodzący **client `mTLS`** i pinning do No-Decrypt.',
      keyConcepts: [
        { term: 'Dedykowane Sub-CA z `CA:TRUE, pathlen:0`', detail: 'Ogranicza proxy do podpisywania wyłącznie certyfikatów końcowych i dziedziczy zaufanie już obecnego na hoście Enterprise Root CA.' },
        { term: 'Para `Forward Trust` oraz `Forward Untrust` (Palo Alto)', detail: 'Forward Untrust dba o to, by wygasłe lub fałszywe witryny nadal wyświetlały ostrzeżenie zamiast zielonej kłódki!' },
        { term: 'Prywatne magazyny CLI (`certifi`, Java `cacerts`, Node, Git)', detail: 'Python/Node/Java pomijają magazyn OS — MDM musi ustawiać `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS` i import `keytool`.' },
        { term: 'Fizyczna granica MITM: wychodzący `mTLS` klienta i Pinning', detail: 'Proxy nie podrobi podpisu prywatnego klucza klienta w mTLS — takie domeny partnerskie muszą trafić do **No-Decrypt**.' }
      ],
      architectureDetails: [
        'Bezpieczna rotacja `Forward-Trust-SubCA-v2` spod tego samego Root CA wymaga jedynie wysyłania pośredniego CA przez proxy w `ServerHello`.',
        'Test kontrolny na `expired.badssl.com` przed włączeniem inspekcji TLS na produkcji.',
        'Warunki wstępne i ostrzeżenie o ryzyku: sprawdź `CA:TRUE` + `Certificate Sign` na Sub-CA, podepnij osobny Untrust CA i wyklucz znane portale mTLS do No-Decrypt.',
        'Deterministyczny rollback: przechowuj poprzedni `Forward Trust` w zapasie na PAN-OS/SSE dla natychmiastowego cofnięcia.'
      ],
      cliTitles: [
        'Weryfikacja `CA:TRUE, pathlen:0` na Proxy Sub-CA i ustawień dla Python/Node/Git',
        'Import firmowego Root CA do Java `cacerts` przez `keytool`'
      ],
      expected: 'Simulated evidence: `openssl x509` wykazuje `CA:TRUE, pathlen:0`, przeglądarka i Python (`REQUESTS_CA_BUNDLE`) ufają połączeniom, a wygasłe domeny pokazują ostrzeżenie Untrust.',
      comparisonTable: {
        title: 'Typowe błędy proxy TLS i sposoby naprawy',
        headers: ['Problem', 'Komunikat klienta', 'Przyczyna', 'Rozwiązanie'],
        rows: [
          ['**Brak `CA:TRUE` na certyfikacie proxy**', '`CA_CERT_USED_AS_END_ENTITY` wszędzie', 'Wgrano zwykły certyfikat serwera zamiast Sub-CA', 'Wystawić Sub-CA z `CA:TRUE, pathlen:0, keyCertSign`'],
          ['**Zerwany wychodzący `mTLS`**', 'Partner zwraca `400 No required SSL certificate`', 'Proxy przerwało autentykację kliencką przez MITM', 'Dodać FQDN mTLS partnera do **Do-Not-Decrypt**'],
          ['**Przeglądarka OK, `pip`/`npm` padają**', '`CERTIFICATE_VERIFY_FAILED` w terminalu', 'Narzędzia CLI mają własne zbiory CA', 'Wypchnąć przez MDM `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`'],
          ['**Brak `Untrust` CA**', 'Wygasłe/fałszywe witryny są zaufane!', 'Proxy podpisało zły certyfikat zaufanym Trust CA', 'Skonfigurować osobny **Forward Untrust CA**']
        ]
      },
      troubleshooting: [
        { symptom: 'Portal B2B wymagający certyfikatu klienckiego (`mTLS`) przestał działać po włączeniu SSL Forward Proxy', causes: ['Proxy przechwyciło sesję TLS i nie mogło odtworzyć podpisu prywatnym kluczem stacji roboczej.'], resolution: ['Wpisz adres partnera do reguły **SSL No-Decrypt** najwyższego priorytetu.'] },
        { symptom: '`expired.badssl.com` otwiera się jako zaufana strona przez firewall', causes: ['Brak lub błędne podpięcie **Forward Untrust CA** dla nieważnych certyfikatów zewnętrznych.'], resolution: ['Wygeneruj izolowany, niezaufany certyfikat `Forward Untrust` na firewallu i przypisz go w profilu Decryption.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego proxy inspekcji TLS nie może technicznie odszyfrowywać ruchu wychodzącego z **klienckim `mTLS`**?', a: 'Zewnętrzny serwer żąda podpisu złożonego kluczem prywatnym klienta nad bieżącą sesją TLS; pośredniczące proxy nie posiada tego klucza, więc wywołania mTLS muszą omijać inspekcję w No-Decrypt.', difficulty: 'Principal' },
        { q: 'Po co w Proxy Sub-CA ustawiać **`pathlen:0`** oraz dlaczego na PAN-OS potrzebny jest drugi **Forward Untrust CA**?', a: '`pathlen:0` uniemożliwia firewallowi wystawianie kolejnych pośrednich CA; **Forward Untrust CA** zapobiega „wybielaniu” wygasłych lub podejrzanych stron zewnętrznych zaufanym certyfikatem firmowym.', difficulty: 'Principal' },
        { q: 'Dlaczego rotacja wygasającego Proxy Sub-CA przechodzi bez zmian na końcówkach, jeśli pochodzi ze stabilnego **Enterprise Root CA**?', a: 'Urządzenia już ufają długoterminowemu Root CA wdrożonemu przez MDM — wystarczy, że proxy wysyła odnowiony `Sub-CA v2` w odpowiedzi `ServerHello`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Audyt ograniczeń Proxy Sub-CA oraz testy na `badssl.com`',
        objectives: ['Potwierdzić `CA:TRUE, pathlen:0` na kluczu firewalla.', 'Zweryfikować wstrzykiwanie zaufania w CLI i wyjątki mTLS.'],
        steps: ['Sprawdź `openssl x509 -noout -text` na przykładowym Sub-CA.', 'Przeprowadź listę kontrolną dla `expired`, `self-signed` i `pinning`.']
      }
    }
  );

  // 7. svc-pki-short-lived-47day-governance
  regTopic(
    'svc-pki-short-lived-47day-governance',
    {
      title: 'Управління Public vs Private PKI, графік CA/B Forum `SC-081v3` (`200 -> 100 -> 47` днів) і готовність до коротких циклів',
      designBrief: 'Підготуйте команди до графіка CA/Browser Forum Ballot SC-081v3 (200 -> 100 -> 47 днів публічних TLS-сертів і 10-денного ліміту повторного використання DCV до 2029-03-15), розмежуйте Public і Private PKI та налаштуйте ACME + звірку RAM-серійників.',
      overview: 'Згідно з **CA/Browser Forum Ballot `SC-081v3`** (розділи `4.2.1` та `6.3.2` Baseline Requirements), максимальна тривалість **публічних довірених TLS-сертифікатів** зменшується за точним графіком: **`200 днів` (`2026-03-15`) -> `100 днів` (`2027-03-15`) -> `47 днів` (`2029-03-15`)**, а строк повторного використання перевірки домену/IP (**`DCV reuse`**) стискається до **`200 -> 100 -> 10 днів`**. Важливо розрізняти межі: `SC-081v3` зобовʼязує лише **публічні Web PKI CA** (НЕ приватну корпоративну PKI), тоді як інтервали рекомендованого поновлення (`~2/3` строку чи ACME `ARI`) і короткі профілі (наприклад, `6-day` ACME) є **операційною практикою або політикою конкретного CA**, а не єдиним стандартом галузі.',
      keyConcepts: [
        { term: 'Графік `SC-081v3` (`BR 4.2.1 & 6.3.2`): валідність і `DCV reuse`', detail: 'До `2026-03-15`: `398d` / `398d` DCV; **`2026-03-15`**: `200d` валідність / `200d` DCV reuse; **`2027-03-15`**: `100d` / `100d`; **`2029-03-15`**: **`47d` максимум дії сертифіката** та **`10d` повторного використання Domain/IP валідації**. До 2029 р. навіть позапланове перевидання вимагатиме автоматичної `HTTP-01`/`DNS-01` перевірки!' },
        { term: 'Валідність vs `DCV reuse` vs ідентифікація (`OV/EV`) vs вікно поновлення', detail: 'Чотири окремі параметри: (1) валідність серта (`398->200->100->47d`), (2) `Domain/IP DCV reuse` (`398->200->100->10d`), (3) повторне використання організаційної перевірки `Subject Identity` (`OV/EV`, окремо до `398d`), та (4) рекомендований момент поновлення (`~2/3` життя / `ARI` RFC 9773 — операційний буфер або політика CA, не вимога BR).' },
        { term: 'Public PKI (`CT` обовʼязково) vs Private PKI (`SC-081v3` не діє)', detail: '`SC-081v3` і публічні логи **Certificate Transparency (`CT`)** стосуються лише **публічних CA**. Приватні внутрішні центри (`AD CS`, `Vault`, `step-ca`) не підпадають під `SC-081v3`, не світять `.internal` назви в `crt.sh`, але враховують політики ОС (зокрема ліміт Apple `397/398` днів).' },
        { term: 'Розбіжність файлу на диску й сертифіката в RAM + пропорційні алерти (`< 33%`)', detail: 'Статичний поріг `<= 30 днів` шумить безперервно на 47-денних і коротших профілях; використовуйте відсоткові алерти (`< 33%` / `< 15%`) і перевіряйте `DISK_SERIAL == LIVE_SERIAL` після `--deploy-hook`!' }
      ],
      architectureDetails: [
        'Пристрої без нативного ACME (старі фаєрволи/аплаєнси) переводять за **F5/Cloudflare/ALB** або оновлюють скриптами **Ansible/REST API**.',
        'Автоматизуйте `DNS-01`/`HTTP-01` та `ACME Renewal Information (ARI)` під обмеження конкретного CA (`rate limits`, власні короткі профілі), а інвентаризацію ведіть сканерами портів і API хмар (`ACM`/`Key Vault`).',
        'Передумови та попередження про ризик: завжди тестуйте reload-хуки й звіряйте `DISK_SERIAL == LIVE_SERIAL` у живій памʼяті після оновлення сертифіката.',
        'Детермінований відкат: тримайте попередню версію сертифіката в секретах/сховищі і валідуйте `openssl s_client` одразу після reload.'
      ],
      cliTitles: [
        'Звірка серійного номера на диску й у живому сокеті RAM (`DISK_SERIAL` vs `LIVE_SERIAL`)',
        'Аудит витоків внутрішніх імен у публічні CT-логи (`crt.sh` JSON API)'
      ],
      expected: 'Simulated evidence: `DISK_SERIAL == LIVE_SERIAL` підтверджує успішний reload Nginx/HAProxy у RAM, відсоткові алерти `< 33%` не шумлять під графіком `200d`/`100d`/`47d`, а CT-аудит чистий від внутрішніх імен.',
      comparisonTable: {
        title: 'Віхи CA/B Forum `SC-081v3`, Public vs Private PKI та операційні межі',
        headers: ['Віха / Правило', 'Макс. дія публічного TLS (`BR 6.3.2`)', 'Макс. `DCV reuse` Домен/IP (`BR 4.2.1`)', 'OV/EV Ідентифікація та примітки'],
        rows: [
          ['**До `2026-03-15`**', '`398` днів', '`398` днів', 'Орг. ідентифікація `398d`; публічне `CT`-логування обовʼязкове'],
          ['**`2026-03-15` (Фаза 1)**', '**`200` днів**', '**`200` днів**', '`OV/EV` окремо (`до 398d`); час поновлення лишається рекомендацією (`~2/3` / `ARI`)'],
          ['**`2027-03-15` (Фаза 2)**', '**`100` днів**', '**`100` днів**', 'Ручні заявки/Excel перестають масштабуватися без `ACME`/`CLM`'],
          ['**`2029-03-15` (Фаза 3)**', '**`47` днів**', '**`10` днів** (`суворий DCV`)', 'Кеш DCV згорає за `10d`; **внутрішня Private PKI поза дією `SC-081v3` і `CT`**']
        ]
      },
      troubleshooting: [
        { symptom: 'Моніторинг бʼє тривогу `"Сертифікат спливає за 2 години"`, попри оновлений файл у `/etc/letsencrypt/live/`', causes: ['Клієнт ACME оновив PEM на диску, але забув **`--deploy-hook`**, тому веб-сервер тримає старий сертифікат у RAM.'], resolution: ['Порівняйте `DISK_SERIAL` vs `LIVE_SERIAL` через `openssl s_client`, перевантажте демон та інтегруйте перевірку у deploy hook.'] },
        { symptom: 'Пентестери знайшли 120 внутрішніх назв БД і стейджингів без доступу до корпоративної мережі', causes: ['Для внутрішніх доменів замовили публічні Let’s Encrypt сертифікати, що зафіксувало всі хости в публічних **Certificate Transparency (`CT`)** логах.'], resolution: ['Перенесіть внутрішні сервіси на приватний ACME-центр (`step-ca` / AD CS / Vault), ізольований від публічних CT-логів і `SC-081v3`.'] }
      ],
      interviewQA: [
        { q: 'Які точні дати й ліміти задає **Ballot `SC-081v3`** CA/Browser Forum для терміну дії публічного TLS та повторного використання DCV?', a: 'З **`2026-03-15`**: дія `200d` / `DCV reuse` `200d`; **`2027-03-15`**: `100d` / `100d`; **`2029-03-15`**: **`47d` максимум публічного TLS** і **`10d` повторне використання Domain/IP DCV** (`BR 6.3.2 & 4.2.1`). Перевірка організації OV/EV (`до 398d`) та рекомендований поріг поновлення (`~2/3` / `ARI` як операційна практика, а не стандарт) є окремими.', difficulty: 'Principal' },
        { q: 'Чи зобовʼязує **Ballot `SC-081v3`** скоротити до `47` днів внутрішні сертифікати Active Directory / `802.1X` Private PKI?', a: '**Ні.** `SC-081v3` і вимоги **Certificate Transparency (`CT`)** поширюються виключно на **публічні довірені Web PKI сертифікати**. Внутрішні CA керуються політикою безпеки компанії та лімітами ОС клієнтів (наприклад, Apple `397/398` днів).', difficulty: 'Principal' },
        { q: 'Як файл на диску може показувати нову дату дії, поки користувачі в браузері отримують помилку простроченого сертифіката?', a: 'Сервер завантажує TLS-сертифікат у **RAM** при старті або reload — без `--deploy-hook` для Nginx/HAProxy/F5 демон роздає прострочений обʼєкт із памʼяті.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Звірка серійника у RAM проти диска і відсоткові алерти під `SC-081v3`',
        objectives: ['Виявляти незастосовані сертифікати порівнянням `DISK_SERIAL` і `LIVE_SERIAL`.', 'Налаштувати відсоткові пороги `< 33%` / `< 15%` та розмежувати Public vs Private PKI.'],
        steps: ['Запустіть звірку серійників між локальним PEM і `openssl s_client`.', 'Розрахуйте дні тривоги для циклів `200d`, `100d`, `47d` і `7d` без фіксованих 30-денних правил.']
      }
    },
    {
      title: 'Zarządzanie Public vs Private PKI, harmonogram CA/B Forum `SC-081v3` (`200 -> 100 -> 47` dni) i gotowość operacyjna',
      designBrief: 'Przygotuj zespoły na harmonogram CA/Browser Forum Ballot SC-081v3 (200 -> 100 -> 47 dni ważności TLS oraz 10 dni limitu ponownego użycia DCV od 2029-03-15), oddziel Public od Private PKI i zautomatyzuj ACME z kontrolą numerów seryjnych w RAM.',
      overview: 'Zgodnie z **CA/Browser Forum Ballot `SC-081v3`** (sekcje `4.2.1` i `6.3.2` Baseline Requirements), maksymalny czas ważności **publicznie zaufanych certyfikatów TLS** maleje według ścisłego harmonogramu: **`200 dni` (`2026-03-15`) -> `100 dni` (`2027-03-15`) -> `47 dni` (`2029-03-15`)**, a okres ponownego użycia walidacji domeny/IP (**`DCV reuse`**) skraca się do **`200 -> 100 -> 10 dni`**. Należy ściśle rozróżniać zakres: `SC-081v3` wiąże wyłącznie **publiczne urzędy Web PKI** (NIE prywatne PKI), natomiast zalecane okno odnowienia (`np. ~2/3 życia` lub `ARI`) oraz krótsze profile (`np. 6-dniowe ACME`) to **praktyka operacyjna lub polityka konkretnego CA**, a nie powszechny wymóg normy.',
      keyConcepts: [
        { term: 'Harmonogram `SC-081v3` (`BR 4.2.1 & 6.3.2`): ważność i `DCV reuse`', detail: 'Przed `2026-03-15`: `398d` / `398d` DCV; **`2026-03-15`**: `200d` ważności / `200d` DCV reuse; **`2027-03-15`**: `100d` / `100d`; **`2029-03-15`**: **`47d` maksymalnej ważności certyfikatu** oraz **`10d` ponownego użycia walidacji Domain/IP**. Od 2029 r. nawet nagłe odnowienia wymagają ciągłej automatyzacji `HTTP-01`/`DNS-01`.' },
        { term: 'Ważność vs `DCV reuse` vs tożsamość (`OV/EV`) vs okno odnowienia', detail: 'Rozdziel cztery zegary: (1) ważność certyfikatu (`398->200->100->47d`), (2) `Domain/IP DCV reuse` (`398->200->100->10d`), (3) ponowne użycie walidacji tożsamości organizacji `Subject Identity` (`OV/EV`, odrębnie do `398d`), oraz (4) zalecany moment odnowienia (`~2/3` ważności / `ARI` RFC 9773 — bufor operacyjny lub polityka CA, nie obowiązkowy przepis BR).' },
        { term: 'Public PKI (obowiązkowe `CT`) vs Private PKI (poza `SC-081v3`)', detail: '`SC-081v3` oraz publiczne rejestry **Certificate Transparency (`CT`)** dotyczą wyłącznie **publicznego Web PKI**. Prywatne wewnętrzne CA (`AD CS`, `Vault`, `step-ca`) nie podlegają `SC-081v3`, nie ujawniają nazw `.internal` w `crt.sh`, ale respektują limity systemów klienckich (np. Apple `397/398` dni).' },
        { term: 'Rozjazd pliku na dysku z RAM oraz alerty procentowe (`< 33%` / `< 15%`)', detail: 'Sztywny próg `<= 30 dni` generuje ciągły alarm przy certyfikatach 47-dniowych i krótszych; stosuj progi procentowe (`< 33%` / `< 15%`) oraz sprawdzanie `DISK_SERIAL == LIVE_SERIAL` po każdym reloadzie.' }
      ],
      architectureDetails: [
        'Urządzenia bez natywnego ACME (starsze firewalle) chowa się za **F5/Cloudflare/ALB** albo automatyzuje przez **Ansible/REST API**.',
        'Zautomatyzuj wyzwania `DNS-01`/`HTTP-01` oraz `ACME Renewal Information (ARI)` z uwzględnieniem limitów wybranego CA (`rate limits`), łącząc skanowanie portów z API chmurowym (`ACM`/`Key Vault`).',
        'Warunki wstępne i ostrzeżenie o ryzyku: zawsze testuj skrypty przeładowania i sprawdzaj `DISK_SERIAL == LIVE_SERIAL` w pamięci tuż po rotacji.',
        'Deterministyczny rollback: utrzymuj poprzedni certyfikat w skarbcu/sekretach oraz wykonuj test `openssl s_client` automatycznie po reloadzie.'
      ],
      cliTitles: [
        'Porównanie numeru seryjnego na dysku z żywym gniazdem TLS w RAM (`DISK_SERIAL` vs `LIVE_SERIAL`)',
        'Audyt wycieku nazw wewnętrznych do publicznych logów CT (`crt.sh` JSON API)'
      ],
      expected: 'Simulated evidence: `DISK_SERIAL == LIVE_SERIAL` potwierdza wczytanie nowego certyfikatu do RAM, progi `< 33%` eliminują fałszywe alarmy w cyklach `200d`/`100d`/`47d`, a audyt CT jest wolny od nazw wewnętrznych.',
      comparisonTable: {
        title: 'Kamienie milowe CA/B Forum `SC-081v3`, Public vs Private PKI i granice operacyjne',
        headers: ['Etap / Reguła', 'Maks. ważność publicznego TLS (`BR 6.3.2`)', 'Maks. `DCV reuse` Domena/IP (`BR 4.2.1`)', 'Walidacja OV/EV i uwagi'],
        rows: [
          ['**Przed `2026-03-15`**', '`398` dni', '`398` dni', 'Tożsamość organizacji `398d`; publiczne logi `CT` obowiązkowe'],
          ['**`2026-03-15` (Faza 1)**', '**`200` dni**', '**`200` dni**', 'Tożsamość OV/EV osobno (`do 398d`); okno odnowienia pozostaje zaleceniem (`~2/3` / `ARI`)'],
          ['**`2027-03-15` (Faza 2)**', '**`100` dni**', '**`100` dni**', 'Ręczne arkusze i tickety ITSM przestają być wykonalne bez `ACME`/`CLM`'],
          ['**`2029-03-15` (Faza 3)**', '**`47` dni**', '**`10` dni** (`ścisły DCV`)', 'Dane DCV wygasają po `10d`; **wewnętrzne Private PKI zwolnione z `SC-081v3` i `CT`**']
        ]
      },
      troubleshooting: [
        { symptom: 'Monitoring alarmuje `"Certyfikat wygasa za 2 godziny"` mimo świeżego pliku w `/etc/letsencrypt/live/`', causes: ['Klient ACME odnowił PEM na dysku, lecz zabrakło **`--deploy-hook`**, przez co serwer WWW serwuje stary certyfikat z RAM.'], resolution: ['Porównaj `DISK_SERIAL` i `LIVE_SERIAL` przez `openssl s_client`, przeładuj demona i dopisz weryfikację do deploy hooka.'] },
        { symptom: 'Pentesterzy poznali 120 wewnętrznych nazw baz i środowisk testowych bez wejścia do sieci LAN', causes: ['Dla nazw wewnętrznych wystawiono publiczne certyfikaty Let’s Encrypt, co ujawniło hosty w publicznych rejestrach **Certificate Transparency (`CT`)**.'], resolution: ['Przenieś wewnętrzne serwisy na prywatne CA z obsługą ACME (`step-ca` / AD CS / Vault), odizolowane od publicznych logów CT i `SC-081v3`.'] }
      ],
      interviewQA: [
        { q: 'Jakie dokładne daty i limity wprowadza **Ballot `SC-081v3`** CA/Browser Forum dla ważności publicznych TLS oraz ponownego użycia DCV?', a: 'Od **`2026-03-15`**: ważność `200d` / `DCV reuse` `200d`; **`2027-03-15`**: `100d` / `100d`; **`2029-03-15`**: **`47d` maksymalnej ważności TLS** i **`10d` maksymalnego ponownego użycia Domain/IP DCV** (`BR 6.3.2 & 4.2.1`). Walidacja tożsamości OV/EV (`do 398d`) i zalecany termin odnowienia (`~2/3` / `ARI` jako praktyka operacyjna, nie wymóg normy) są rozdzielone.', difficulty: 'Principal' },
        { q: 'Czy **Ballot `SC-081v3`** nakazuje skrócenie wewnętrznych certyfikatów Active Directory / `802.1X` Private PKI do `47` dni?', a: '**Nie.** `SC-081v3` oraz polityki **Certificate Transparency (`CT`)** obejmują wyłącznie **publicznie zaufane certyfikaty Web PKI**. Wewnętrzne CA podlegają politykom firmy oraz limitom systemów klienckich (np. limit Apple `397/398` dni).', difficulty: 'Principal' },
        { q: 'Jak plik na dysku może mieć świeżą datę wygaśnięcia, podczas gdy przeglądarka zgłasza wygasły certyfikat?', a: 'Serwer ładuje certyfikat do pamięci **RAM** przy starcie lub przeładowaniu — brak działającego `--deploy-hook` powoduje dalsze serwowanie starego certyfikatu z pamięci.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Kontrola numeru seryjnego RAM vs dysk oraz progi procentowe `SC-081v3`',
        objectives: ['Wykrywać nieprzeładowane demony porównaniem `DISK_SERIAL` z `LIVE_SERIAL`.', 'Przeliczyć alerty procentowe `< 33%` / `< 15%` i oddzielić Public vs Private PKI.'],
        steps: ['Porównaj numer seryjny pliku PEM z gniazdem `openssl s_client`.', 'Wyznacz dni alertu dla okresów `200d`, `100d`, `47d` i `7d` bez sztywnych progów 30-dniowych.']
      }
    }
  );

  // 8. svc-pki-emergency-subca-revocation-recovery
  regTopic(
    'svc-pki-emergency-subca-revocation-recovery',
    {
      title: 'Реагування на інциденти PKI: компрометація Issuing Sub-CA, екстрене відкликання та відновлення',
      designBrief: 'Локалізуйте витік ключа Issuing Sub-CA без знищення Offline Root CA, підніміть паралельний Sub-CA v2 і правильно впорядкуйте перевипуск перед публікацією Root CRL.',
      overview: 'Панічне відкликання `Sub-CA v1` на Offline Root CA *до* підняття заміни **`Sub-CA v2`** і перевипуску критичних мережевих/VPN/NAC сертифікатів заблокує доступ адміністраторам до самої інфраструктури! У **Two-Tier PKI** незачеплений Offline Root CA рятує підприємство від заміни довіри на всіх пристроях — але вимагає чіткого порядку: **Ізоляція v1 -> Розгортання Sub-CA v2 -> Перевипуск Tier-0/NAC/ПК -> Відкликання v1 у Root CRL -> Примусове очищення кешів CRL**.',
      keyConcepts: [
        { term: 'Перевага Two-Tier PKI: Root CA залишається чистим', detail: 'Не потрібно перешивати Root Trust Store на десятках тисяч ноутбуків та ОТ-пристроїв — достатньо випустити `Sub-CA v2` старим Root CA.' },
        { term: 'Порядок: Міграція на `v2` -> Відкликання `v1`', detail: 'Спершу розгорніть загартований `Sub-CA v2`, переведіть туди інфраструктуру (`ISE`/`VPN`/`F5`), далі відкличте `Sub-CA v1` (`reason: keyCompromise`) на Offline Root CA.' },
        { term: 'Інерція кешованого 6-місячного Root CRL', detail: 'Доки на хостах лежить старий кеш Root CRL, вони не знатимуть про відкликання `v1` — форсуйте скидання через MDM (`certutil -urlcache * delete`).' },
        { term: 'Профілактика: неекспортовані ключі в апаратному HSM', detail: 'Фіксація ключа Sub-CA всередині FIPS 140-2/3 HSM виключає крадіжку приватного ключа через резервну копію VM.' }
      ],
      architectureDetails: [
        'Пріоритет перевипуску: (1) IdP/PKI веб-сервери, (2) VPN/ISE/ClearPass/NGFW, (3) LTM/Ingress, (4) кінцеві станції через Intune/GPO.',
        'Наявність позасмугового аварійного доступу (`OOB console / break-glass SSH keys`), щоб відкликання NAC/admin-сертів не відрізало інженерів.',
        'Передумови та попередження про ризик: ніколи не підключайте Offline Root CA напряму в уражену мережу; переносьте `.req`/`.crl` у чистому режимі та перевірте `Sub-CA v2` CDP/AIA перед стартом масового перевипуску.',
        'Детермінований відкат / резервний доступ: збережені аварійні SSH/console доступи гарантують можливість ремонту вузлів при помилковій ротації.'
      ],
      cliTitles: [
        'Відкликання скомпрометованого `Sub-CA v1` (`reason 1`) і публікація нового Root CRL',
        'Примусове очищення закешованих Root CRL на кінцевих станціях Windows (`certutil`)'
      ],
      expected: 'Simulated evidence: `openssl crl -text` виводить серійний номер `Sub-CA v1` у `Revoked Certificates (Key Compromise)`, а вузли на `Sub-CA v2` безперешкодно працюють із тим самим Offline Root CA.',
      comparisonTable: {
        title: 'Компрометація Sub-CA проти компрометації єдиного Root CA',
        headers: ['Сценарій', 'Радіус ураження', 'Потрібно міняти Root CA на всіх ПК?', 'Складність відновлення'],
        rows: [
          ['**Компрометація Sub-CA у Two-Tier**', 'Лише листки `Sub-CA v1`', '**Ні** (Offline Root лишається довіреним)', 'Середня — створити `Sub-CA v2`, мігрувати, відкликати `v1`'],
          ['**Компрометація єдиного Online Root**', '**Повний крах довіри мережі**', '**Так** (треба вилучати старий Root на кожному ПК і OT)', 'Катастрофічна — місяці ручної зачистки й перезаливок']
        ]
      },
      troubleshooting: [
        { symptom: 'Сертифікати скомпрометованого `Sub-CA v1` все ще проходять перевірку на ПК через 3 дні після відкликання', causes: ['Станції тримають у локальному кеші попередній 6-місячний Root CRL до настання його `NextUpdate`.'], resolution: ['Запустіть через MDM `certutil -urlcache * delete` і `certutil -setreg chain\\ChainCacheResyncFiletime @now` на Windows та перезавантажте кеш CRL на NAC/фаєрволах.'] },
        { symptom: 'Інженери втратили доступ до інтерфейсів керування комутаторів/NGFW під час екстреного відкликання', causes: ['Керування пускало лише по клієнтським сертам `Sub-CA v1` без резервних break-glass SSH/TACACS+ ключів.'], resolution: ['Скористайтеся OOB-консоллю для встановлення сертифікатів `Sub-CA v2` на мережеве обладнання перед відкликанням `v1`.'] }
      ],
      interviewQA: [
        { q: 'Чому архітектура **Two-Tier PKI** рятує компанію при компрометації Issuing Sub-CA на відміну від зламу єдиного Root CA?', a: 'Ізольований Offline Root CA залишається недоторканим і довіреним — достатньо розгорнути новий `Sub-CA v2` під ним, перенести вузли та відкликати `v1` у Root CRL без заміни Root-сертифікатів на всьому парку.', difficulty: 'Principal' },
        { q: 'Чому клієнти можуть приймати сертифікати відкликаного `Sub-CA v1` навіть після публікації нового Root CRL?', a: 'Через кешування попереднього CRL до його `NextUpdate`; потрібне примусове очищення кешу на клієнтах (`ChainCacheResyncFiletime @now`) або використання OCSP із коротким вікном оновлення.', difficulty: 'Principal' },
        { q: 'Чому критичну інфраструктуру (`NGFW`, `ISE`, комутатори) перевипускають на `Sub-CA v2` ДО відкликання `Sub-CA v1` (де дозволяє ситуація)?', a: 'Передчасне відкликання `v1` здатне миттєво обвалити VPN і 802.1X по всій мережі, відрізавши сам транспорт доставки нових сертифікатів `v2`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Складання плану реагування на компрометацію Sub-CA та очищення кешу CRL',
        objectives: ['Упорядкувати етапи `Ізоляція -> Sub-CA v2 -> Міграція інфри -> Відкликання v1 -> Очищення кешу`.', 'Перевіряти список відкликання в DER CRL через OpenSSL.'],
        steps: ['Прочитайте симульований CRL після `certutil -revoke ... 1`.', 'Складіть матрицю пріоритетів перевипуску Tier-0 інфраструктури перед робочими станціями.']
      }
    },
    {
      title: 'Reagowanie na incydenty PKI: kompromitacja Issuing Sub-CA, awaryjne odwołanie i odbudowa',
      designBrief: 'Ogranicz skutki wycieku klucza Issuing Sub-CA bez unieważniania Offline Root CA, uruchom równoległe Sub-CA v2 i zachowaj właściwą kolejność migracji przed publikacją Root CRL.',
      overview: 'Paniczne odwołanie `Sub-CA v1` na Offline Root CA *przed* postawieniem następcy **`Sub-CA v2`** i wymianą certyfikatów na VPN/NAC/firewallach odetnie administratorów od zarządzania siecią! W modelu **Two-Tier PKI** nietknięty Offline Root CA chroni przed wymianą zaufania na wszystkich końcówkach, wymaga jednak ścisłej sekwencji: **Izolacja v1 -> Budowa Sub-CA v2 -> Re-enrollment Tier-0/NAC -> Odwołanie v1 w Root CRL -> Czyszczenie cache CRL**.',
      keyConcepts: [
        { term: 'Przewaga Two-Tier PKI: Root CA pozostaje bezpieczny', detail: 'Brak konieczności aktualizacji Root Trust Store na dziesiątkach tysięcy urządzeń — wystarczy wystawić `Sub-CA v2` tym samym Root CA.' },
        { term: 'Sekwencja: Migracja na `v2` -> Odwołanie `v1`', detail: 'Najpierw uruchom wzmocnione `Sub-CA v2`, przenieś infrastrukturę (`ISE`/`VPN`/`F5`), dopiero potem odwołaj `Sub-CA v1` (`reason: keyCompromise`) na Offline Root CA.' },
        { term: 'Bezwładność buforowanego 6-miesięcznego Root CRL', detail: 'Dopóki stacje trzymają stary cache Root CRL, nie wykryją odwołania `v1` — wymuś odświeżenie przez MDM (`certutil -urlcache * delete`).' },
        { term: 'Prewencja: nieeksportowalne klucze w sprzętowym HSM', detail: 'Przechowywanie klucza Sub-CA w FIPS 140-2/3 HSM uniemożliwia jego kradzież przez wykradzenie migawki maszyny wirtualnej.' }
      ],
      architectureDetails: [
        'Priorytet re-enrollmentu: (1) serwery IdP/PKI HTTP, (2) VPN/ISE/ClearPass/NGFW, (3) LB/Ingress, (4) floty stacji przez Intune/GPO.',
        'Obowiązkowy zapasowy dostęp awaryjny (`OOB console / break-glass SSH keys`), by odwołanie certyfikatów nie zablokowało zarządzania sprzętem.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie wpinaj Offline Root CA bezpośrednio do zainfekowanego LAN; przenoś pliki `.req`/`.crl` higienicznie i zweryfikuj ścieżki CDP/AIA na `Sub-CA v2`.',
        'Deterministyczny rollback / dostęp ratunkowy: udokumentowane konta OOB chronią przed pełnym odcięciem przy błędnej rotacji.'
      ],
      cliTitles: [
        'Odwołanie skompromitowanego `Sub-CA v1` (`reason 1`) i wygenerowanie nowego Root CRL',
        'Wymuszenie wyczyszczenia buforowanego Root CRL na stacjach Windows (`certutil`)'
      ],
      expected: 'Simulated evidence: `openssl crl -text` wypisuje numer seryjny `Sub-CA v1` w sekcji `Revoked Certificates (Key Compromise)`, a stacje z `Sub-CA v2` działają bez zmian na dotychczasowym Root CA.',
      comparisonTable: {
        title: 'Kompromitacja Sub-CA vs kompromitacja pojedynczego Root CA',
        headers: ['Scenariusz', 'Promień rażenia', 'Wymaga wymiany Root CA na wszystkich hostach?', 'Złożoność odtworzenia'],
        rows: [
          ['**Wyciek Sub-CA w Two-Tier**', 'Ograniczony do certyfikatów z `Sub-CA v1`', '**Nie** (Offline Root pozostaje zaufany)', 'Średnia — postawić `Sub-CA v2`, migrować, odwołać `v1`'],
          ['**Wyciek pojedynczego Online Root**', '**Totalny upadek zaufania w firmie**', '**Tak** (usunięcie starego Roota z każdego PC i OT)', 'Katastrofalna — wielomiesięczna odbudowa i reset urządzeń']
        ]
      },
      troubleshooting: [
        { symptom: 'Certyfikaty ze skompromitowanego `Sub-CA v1` nadal przechodzą walidację 3 dni po publikacji Root CRL', causes: ['Stacje robocze buforują poprzedni 6-miesięczny Root CRL aż do wygaśnięcia jego daty `NextUpdate`.'], resolution: ['Wypchnij przez MDM `certutil -urlcache * delete` oraz `certutil -setreg chain\\ChainCacheResyncFiletime @now` na Windows i odśwież cache CRL na NAC/firewallach.'] },
        { symptom: 'Administratorzy stracili dostęp zarządzający do switchy/firewalli podczas awaryjnego odwołania Sub-CA', causes: ['Logowanie wymagało wyłącznie certyfikatów `Sub-CA v1` bez zapasowych kluczy SSH/konsoli OOB.'], resolution: ['Wgraj certyfikaty `Sub-CA v2` przez awaryjną konsolę OOB przed unieważnieniem `v1`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego architektura **Two-Tier PKI** chroni firmę przy wycieku Issuing Sub-CA w porównaniu z pojedynczym Root CA?', a: 'Odłączony Offline Root CA pozostaje bezpieczny i zaufany — wystarczy wygenerować `Sub-CA v2` pod starym Rootem, przełączyć usługi i odwołać `v1` w Root CRL bez wymiany zaufania Root na całej flocie.', difficulty: 'Principal' },
        { q: 'Dlaczego klienci mogą wciąż akceptować certyfikaty odwołanego `Sub-CA v1` po opublikowaniu awaryjnego Root CRL?', a: 'Klienci buforują poprzedni CRL aż do upłynięcia jego `NextUpdate`; wymagane jest wymuszenie wyczyszczenia cache (`ChainCacheResyncFiletime @now`) lub użycie OCSP z krótkim oknem ważności.', difficulty: 'Principal' },
        { q: 'Dlaczego infrastrukturę sieciową (`NGFW`, `ISE`, przełączniki) migruje się na `Sub-CA v2` PRZED odwołaniem `Sub-CA v1` (gdy sytuacja pozwala)?', a: 'Zbyt wczesne odwołanie `v1` potrafi jednocześnie zerwać VPN i 802.1X, odcinając kanał potrzebny do wdrożenia nowych certyfikatów `v2`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Plan reakcji na wyciek Sub-CA i czyszczenie cache CRL',
        objectives: ['Ułożyć sekwencję `Izolacja -> Sub-CA v2 -> Migracja infra -> Odwołanie v1 -> Purge CRL`.', 'Sprawdzać listę odwołań w DER CRL przez OpenSSL.'],
        steps: ['Odczytaj symulowany CRL po `certutil -revoke ... 1`.', 'Zbuduj kolejność priorytetów migracji infrastruktury Tier-0 przed stacjami roboczymi.']
      }
    }
  );

  // 9. svc-e2e-flow-branch-sdwan-ngfw-aws-k8s
  regTopic(
    'svc-e2e-flow-branch-sdwan-ngfw-aws-k8s',
    {
      title: 'Сценарій A (наскрізний): Філія -> Catalyst -> SD-WAN/ISP -> NGFW -> AWS TGW -> ALB/NGFW -> EKS -> RDS',
      designBrief: 'Простежте кожну трансформацію заголовків, MSS 1360, NAT, Firewall-зон і TGW Appliance Mode від кампусної філії до AWS EKS та бази RDS.',
      overview: '**Сценарій A** розбирає наскрізну гібридну трасу користувача філії (`10.50.10.25 -> orders.cloud.corp.example`): Catalyst 9300 (`802.1X`/SVI) -> SD-WAN IPsec (**MSS `1360B`**) -> Хаб NGFW -> Direct Connect / **AWS TGW (обовʼязковий `Appliance Mode` на Inspection VPC!)** -> **Internal ALB (термінація TLS, `X-Forwarded-For`, новий вихідний TCP із ALB ENI!)** -> EKS Pod -> RDS (`5432`).',
      keyConcepts: [
        { term: 'Кроки 1–3: Філія -> SD-WAN (`MSS 1360`) -> Хаб NGFW', detail: 'Infoblox пересилає DNS на Route 53 Inbound Resolver; SD-WAN затискає MSS до `1360B`, щоб TLS `ServerHello` не впав на MTU оверлею.' },
        { term: 'Кроки 4–5: NGFW та AWS TGW `ApplianceModeSupport: enable`', detail: 'Без **`Appliance Mode`** на Inspection VPC TGW маршрутизує відповідь із `AZ-b` через інший NGFW у `AZ-b` замість `AZ-a` — миттєвий 50% асиметричний дроп!' },
        { term: 'Кроки 6–8: Internal ALB -> EKS Pod -> RDS (`5432`)', detail: 'ALB розриває TCP/TLS (кладе `10.50.10.25` у `XFF`) і відкриває власний TCP від **ALB ENI** до Pod IP, а Pod — до RDS SG.' },
        { term: 'Контрольні точки діагностики зворотного шляху', detail: 'TGW Route Table `Association` vs `Propagation`, TargetGroup `/healthz`, симетрія NGFW та `MSS 1360`.' }
      ],
      architectureDetails: [
        'Чому дрібний `curl`/ping проходить, а повний TLS-логін зависає (необрізаний `ServerHello` без `MSS 1360`).',
        'Повна фізика 50% таймауту між двома AZ при вимкненому `Appliance Mode` на TGW Inspection Attachment.',
        'Передумови та попередження про ризик: переконайтеся у форвардингу DNS на Route 53 Resolver, увімкненому `ApplianceModeSupport=enable` і `tcp adjust-mss 1360` на всіх тунелях.',
        'Детермінований відкат: керування трафіком через BGP `AS-PATH` / `Local-Pref` і ваги Route 53 / Target Groups.'
      ],
      cliTitles: [
        'Покрокова діагностика сценарію A (`dig` + `sdwan` + PAN-OS `show session` + `aws ec2` + `kubectl`)',
        'Аудит таблиць маршрутизації AWS Transit Gateway (`search-transit-gateway-routes`)'
      ],
      expected: 'Simulated evidence: `dig` повертає IP ALB `10.120.2.50`, PAN-OS показує двосторонні лічильники `c2s/s2c`, AWS CLI підтверджує `ApplianceModeSupport: "enable"`, а `EndpointSlices` містять живі Pod IP.',
      comparisonTable: {
        title: 'Матриця ізоляції вузлів у Сценарії A',
        headers: ['Ділянка', 'Вузол', 'Трансформація пакета', 'Типова поломка'],
        rows: [
          ['**1–2**', 'Switch + SD-WAN', 'IPsec/OMP + **`MSS 1360`**', 'Зависання TLS без MSS clamping'],
          ['**4**', 'Hub NGFW', 'Стейтфул інспекція `c2s/s2c`', 'Асиметрія зворотного трафіку'],
          ['**5**', 'AWS TGW + GWLB', 'Балансування AZ (**`Appliance Mode`**)', '50% таймаутів при виклику Pod в іншому AZ'],
          ['**6–8**', 'ALB -> EKS -> RDS', 'ALB міняє `src` на **ENI IP** -> Pod -> RDS `5432`', 'Помилка `502` TargetGroup або SG на RDS']
        ]
      },
      troubleshooting: [
        { symptom: 'Рівно 50% запитів із філії до EKS ALB падають по таймауту після запуску GWLB/NGFW в AWS', causes: ['На TGW Attachment для Inspection VPC залишився **`ApplianceModeSupport: disable`**, через що зворотний потік із AZ-b пішов на чужий NGFW у AZ-b.'], resolution: ['Увімкніть `ApplianceModeSupport=enable` на Inspection VPC attachment у TGW.'] },
        { symptom: 'Малий `/healthz` відкривається, але логін застосунку зависає на TLS handshake', causes: ['На тунелях SD-WAN забули обмежити TCP MSS (`1360`), і великі пакети сертифікатів губляться на оверлеї.'], resolution: ['Задайте `ip tcp adjust-mss 1360` і підтвердіть `ping ... size 1350 df-bit`.'] }
      ],
      interviewQA: [
        { q: 'У Сценарії A поясніть точну фізику **50% випадкових таймаутів**, якщо на AWS TGW Inspection VPC забути ввімкнути **`Appliance Mode`**.', a: 'За замовчуванням TGW тримає маршрутизацію в межах одного AZ: вхід із `AZ-a` йде на `NGFW-A` і до Pod у `AZ-b`, але відповідь з `AZ-b` TGW скеровує на `NGFW-B`, у якого немає стану сесії і який тихо скидає `SYN-ACK`.', difficulty: 'Principal' },
        { q: 'Який вихідний IP побачать логи **EKS Pod** та **RDS**, і чому там не буде адреси користувача філії (`10.50.10.25`)?', a: 'Internal ALB — це L7 зворотний проксі: він ховає `10.50.10.25` у `X-Forwarded-For` і відкриває нове TCP-зʼєднання від **ENI IP самого ALB (`10.120.2.x`)** до Pod (`10.120.4.80`), а вже Pod підключається до RDS `5432`.', difficulty: 'Senior' },
        { q: 'Як за 60 секунд розмежувати, де зламався шлях: DNS, MTU SD-WAN, Firewall чи ALB Target Health?', a: '1) `dig` -> перевірка Route 53, 2) `ping ... size 1350 df-bit` -> тунельний MTU, 3) NGFW `show session all` -> двосторонні `c2s/s2c`, 4) `kubectl get endpointslices` та TargetGroup Health.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Наскрізний гібридний чеклист Сценарію A (Філія -> AWS -> RDS)',
        objectives: ['Привʼязувати симптоми до точного вузла 1–8.', 'Перевіряти `ApplianceModeSupport` та зміну Source IP на ALB.'],
        steps: ['Пропишіть усі 5-tuple трансформації від `10.50.10.25` до `RDS:5432`.', 'Розкладіть причини `50% AZ fail`, `TLS hang` та `502 Bad Gateway`.']
      }
    },
    {
      title: 'Scenariusz A (End-to-End): Oddział -> Catalyst -> SD-WAN/ISP -> NGFW -> AWS TGW -> ALB/NGFW -> EKS -> RDS',
      designBrief: 'Prześledź każdą zmianę nagłówków, MSS 1360, NAT, stref Firewalla oraz TGW Appliance Mode od przełącznika w oddziale do EKS i bazy RDS w AWS.',
      overview: '**Scenariusz A** analizuje kompletny przepływ hybrydowy użytkownika oddziału (`10.50.10.25 -> orders.cloud.corp.example`): Catalyst 9300 (`802.1X`/SVI) -> SD-WAN IPsec (**MSS `1360B`**) -> Hub NGFW -> Direct Connect / **AWS TGW (obowiązkowy `Appliance Mode` na Inspection VPC!)** -> **Internal ALB (terminacja TLS, `X-Forwarded-For`, nowe połączenie TCP z ENI ALB!)** -> EKS Pod -> RDS (`5432`).',
      keyConcepts: [
        { term: 'Kroki 1–3: Oddział -> SD-WAN (`MSS 1360`) -> Hub NGFW', detail: 'Infoblox przekazuje DNS do Route 53 Inbound Resolver; SD-WAN przycina MSS do `1360B`, aby `ServerHello` TLS nie utknął na MTU nakładki.' },
        { term: 'Kroki 4–5: NGFW oraz AWS TGW `ApplianceModeSupport: enable`', detail: 'Bez **`Appliance Mode`** na Inspection VPC ruch zwrotny z `AZ-b` trafia do obcego firewalla `NGFW-B` zamiast stanowego `NGFW-A` — natychmiastowe 50% odrzuceń!' },
        { term: 'Kroki 6–8: Internal ALB -> EKS Pod -> RDS (`5432`)', detail: 'ALB zrywa TCP/TLS (`10.50.10.25` ląduje w `XFF`) i inicjuje nową sesję od **ALB ENI** do Pod IP, a Pod łączy się z RDS SG.' },
        { term: 'Punkty kontrolne izolacji ścieżki powrotnej', detail: 'Tablice TGW `Association` vs `Propagation`, TargetGroup `/healthz`, symetria NGFW i `MSS 1360`.' }
      ],
      architectureDetails: [
        'Dlaczego mały `curl`/ping przechodzi, a logowanie HTTPS wisi (nieprzycięty `ServerHello` bez `MSS 1360`).',
        'Dokładny mechanizm 50% timeoutów między strefami AZ przy wyłączonym `Appliance Mode` na TGW.',
        'Warunki wstępne i ostrzeżenie o ryzyku: potwierdź przekierowanie DNS do Route 53 Resolver, aktywne `ApplianceModeSupport=enable` oraz `tcp adjust-mss 1360` na tunelach.',
        'Deterministyczny rollback: sterowanie przez BGP `AS-PATH` / `Local-Pref` oraz wagi Route 53 / Target Groups.'
      ],
      cliTitles: [
        'Krokowa diagnostyka Scenariusza A (`dig` + `sdwan` + PAN-OS `show session` + `aws ec2` + `kubectl`)',
        'Audyt tablic trasowania AWS Transit Gateway (`search-transit-gateway-routes`)'
      ],
      expected: 'Simulated evidence: `dig` zwraca adres ALB `10.120.2.50`, PAN-OS wykazuje dwukierunkowe liczniki `c2s/s2c`, AWS CLI potwierdza `ApplianceModeSupport: "enable"`, a `EndpointSlices` wskazują żywe Pody.',
      comparisonTable: {
        title: 'Macierz izolacji błędów w Scenariuszu A',
        headers: ['Etap', 'Urządzenie', 'Zmiana w pakiecie', 'Klasyczna awaria'],
        rows: [
          ['**1–2**', 'Switch + SD-WAN', 'IPsec/OMP + **`MSS 1360`**', 'Zawieszanie TLS bez MSS clamping'],
          ['**4**', 'Hub NGFW', 'Stanowa inspekcja `c2s/s2c`', 'Asymetryczny powrót poza firewallem'],
          ['**5**', 'AWS TGW + GWLB', 'Rozkład między AZ (**`Appliance Mode`**)', '50% awarii przy Podzie w drugim AZ'],
          ['**6–8**', 'ALB -> EKS -> RDS', 'ALB podmienia `src` na **ENI IP** -> Pod -> RDS `5432`', 'Błąd `502` TargetGroup lub blokada SG na RDS']
        ]
      },
      troubleshooting: [
        { symptom: 'Dokładnie 50% żądań z oddziału do EKS ALB wygasa po uruchomieniu GWLB/NGFW w AWS', causes: ['Na załączniku TGW dla Inspection VPC zostało **`ApplianceModeSupport: disable`**, przez co powrót z AZ-b poszedł przez NGFW w AZ-b.'], resolution: ['Włącz `ApplianceModeSupport=enable` na załączniku Inspection VPC w Transit Gateway.'] },
        { symptom: 'Lekkie `/healthz` odpowiada, ale logowanie aplikacji zamarza na handshake TLS', causes: ['Na tunelach SD-WAN zabrakło przycinania TCP MSS (`1360`), więc większe pakiety certyfikatów gubią się po drodze.'], resolution: ['Włącz `ip tcp adjust-mss 1360` na interfejsach tunelowych i sprawdź `ping ... size 1350 df-bit`.'] }
      ],
      interviewQA: [
        { q: 'Wyjaśnij w Scenariuszu A przyczynę **50% losowych timeoutów**, gdy na TGW Inspection VPC zabraknie **`Appliance Mode`**.', a: 'Domyślnie TGW preferuje lokalną strefę AZ: ruch z `AZ-a` idzie przez `NGFW-A` do Poda w `AZ-b`, lecz odpowiedź z `AZ-b` TGW kieruje przez `NGFW-B`, który nie zna sesji i odrzuca `SYN-ACK`.', difficulty: 'Principal' },
        { q: 'Jaki adres źródłowy zobaczą logi **EKS Pod** oraz **RDS**, i dlaczego nie będzie to adres stacji oddziałowej (`10.50.10.25`)?', a: 'Internal ALB jest odwrotnym proxy L7: zapisuje `10.50.10.25` w nagłówku `X-Forwarded-For`, zrywa pierwotny TCP i nawiązuje nowe połączenie ze swojego **ENI IP (`10.120.2.x`)** do Poda (`10.120.4.80`), który z kolei łączy się z RDS `5432`.', difficulty: 'Senior' },
        { q: 'Jak w 60 sekund rozdzielić usterkę między DNS, MTU SD-WAN, Firewall a ALB Target Health?', a: '1) `dig` -> Route 53, 2) `ping ... size 1350 df-bit` -> MTU tunelu, 3) NGFW `show session all` -> liczniki `c2s/s2c`, 4) `kubectl get endpointslices` i stan TargetGroup.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Kompleksowa checklista Scenariusza A (Oddział -> AWS -> RDS)',
        objectives: ['Przypisywać objawy do precyzyjnego przeskoku 1–8.', 'Weryfikować `ApplianceModeSupport` i zmianę Source IP na ALB.'],
        steps: ['Rozpisz transformacje 5-tuple od `10.50.10.25` do `RDS:5432`.', 'Dopasuj `50% AZ fail`, `TLS hang` i `502 Bad Gateway` do właściwych warstw.']
      }
    }
  );

  // 10. svc-e2e-flow-remote-sse-zia-zpa-datacenter
  regTopic(
    'svc-e2e-flow-remote-sse-zia-zpa-datacenter',
    {
      title: 'Сценарій B (наскрізний): Ноутбук (`ZCC`/`WARP`) -> ZIA/Cloudflare SSE -> ZPA/`cloudflared` -> ЦОД Core -> Сервер',
      designBrief: 'Порівнюйте дві паралельні площини трафіку на віддаленому ноутбуці: інтернет-дешифрацію SSE проти синтетичної/локальної ZTNA-маршрутизації через вихідні конектори.',
      overview: '**Сценарій B** розкриває подвійну маршрутизацію на віддаленому ПК: **Площина 1 (SaaS)** іде через `DTLS UDP/443` у найближчий PoP SSE, розшифровується (`Proxy Sub-CA`) і перевіряється CASB/DLP; **Площина 2 (приватний `erp.corp.internal`)** перехоплюється через синтетичний **`100.64.x.y`** (ZPA) або Local Domain Fallback (WARP), спускається у ЦОД через **вихідний App Connector / `cloudflared`** і бʼє в бекенд із **`src IP = IP конектора (10.20.1.50)`**!',
      keyConcepts: [
        { term: 'Площина 1: Інтернет-SaaS крізь SSE (`DTLS 443` + MITM)', detail: 'Трафік розшифровується проксі-центром із підміною сертифіката від Enterprise/SSE Sub-CA та виходить у SaaS із публічного NAT IP вузла SSE.' },
        { term: 'Площина 2: Приватний ZTNA (`100.64.x.y` або Fallback) -> Service Edge', detail: 'ZPA видає локальний stub `100.64.12.34` для затягування потоку в драйвер (WARP — резолвить внутрішній DNS після видалення CIDR з Exclude).' },
        { term: 'Вихідний Connector / `cloudflared` -> Ядро ЦОД -> Сервер', detail: 'Сам конектор у ЦОД резолвить `erp.corp.internal -> 10.20.50.10` і відкриває нову LAN-сесію до сервера з власної адреси `10.20.1.50`.' },
        { term: 'Пастка **DoH (`DNS-over-HTTPS`)** у браузері та підміна Source IP', detail: 'Ввімкнений Chrome DoH шле запити `erp.corp.internal` на `8.8.8.8` і дає `NXDOMAIN`, а сервер бачить не домашній IP працівника, а IP конектора!' }
      ],
      architectureDetails: [
        'Оновлення правил внутрішніх фаєрволів ЦОД: міняємо пули старого VPN на **підмережу App Connectors / `cloudflared` (`10.20.1.0/24`)**.',
        'Вимкнення DoH у Chrome/Edge політиками MDM + `NXDOMAIN` на канарку `use-application-dns.net`.',
        'Передумови та попередження про ризик: у ZIA PAC тримайте `100.64.0.0/16 DIRECT`, перевіряйте `UDP/443` на готельному Wi-Fi і тримайте мінімум 2 App Connectors із перевіреним доступом до внутрішнього DNS.',
        'Детермінований відкат: виведення окремих проблемних FQDN назад у групу старого VPN без переривання інших застосунків.'
      ],
      cliTitles: [
        'Клієнтська перевірка обох площин Сценарію B (`openssl`, `100.64.x.y`, канарка DoH)',
        'Діагностика вихідного тунелю і LAN-досяжності на App Connector / `cloudflared`'
      ],
      expected: 'Simulated evidence: зовнішній SaaS показує емітента Proxy Sub-CA (Площина 1), `erp.corp.internal` резолвиться у `100.64.12.34` (Площина 2), а конектор тримає `ESTABLISHED 443/7844` і дотягується до `10.20.50.10`.',
      comparisonTable: {
        title: 'Сценарій B: Площина 1 (SSE) проти Площини 2 (Приватний ZTNA)',
        headers: ['Крок', 'Площина 1: SaaS (`ZIA`/`Gateway`)', 'Площина 2: Приватний (`ZPA`/`cloudflared`)', 'Часта помилка'],
        rows: [
          ['**DNS на ПК**', 'Публічний IP / Cloud VIP', 'Синтетичний `100.64.x.y` або приватний через Fallback', 'Браузерний **DoH** шле в публіку -> `NXDOMAIN`'],
          ['**Тунель до краю**', 'DTLS `UDP/443` (резерв TLS `TCP/443`)', 'TLS/QUIC до Service Edge / Access PoP', 'Різаний `UDP/443` скидає в повільний TCP fallback'],
          ['**Обробка на краю**', 'SSL Decrypt + CASB/DLP', 'IdP + Posture -> склейка в тунель конектора', 'Невірні групи IdP або блокування по EDR posture'],
          ['**IP на цільовому сервері**', 'Публічний NAT IP вузла SSE', '**Внутрішній LAN IP Конектора (`10.20.1.50`)**', 'Фаєрвол ЦОД усе ще чекає старий VPN-пул!']
        ]
      },
      troubleshooting: [
        { symptom: 'У Chrome `erp.corp.internal` дає `NXDOMAIN`, хоча `nslookup` у терміналі повертає `100.64.12.34`', causes: ['У Chrome увімкнений **Secure DNS (DoH)** поверх порту `443`, обходячи перехоплення ZPA/ZCC.'], resolution: ['Заблокуйте браузерний DoH політиками GPO/MDM, віддавайте `NXDOMAIN` на `use-application-dns.net` і блокуйте зовнішні DoH-сервери в SSE.'] },
        { symptom: 'Власник ERP скаржиться, що всі 2,000 віддалених інженерів світяться в логах під одним IP `10.20.1.50`', causes: ['Конектори ZTNA виступають локальними проксі-ініціаторами з ЦОД (`src = 10.20.1.50`), а не маршрутизують домашні чи VPN-адреси ноутбуків.'], resolution: ['Звіряйте користувачів за аудит-логами ZTNA або заголовками `XFF`/JWT (`Cf-Access-Jwt-Assertion`).'] }
      ],
      interviewQA: [
        { q: 'У Сценарії B поясніть, чому `nslookup` на ноутбуці бачить **`100.64.12.34`**, а фаєрвол за ЦОД-конектором — **`10.20.1.50`**.', a: '`100.64.12.34` — це локальний синтетичний маркер драйвера на ноутбуці для перенаправлення трафіку в ZPA; на боці ЦОД вихідний App Connector сам резолвить реальну адресу `10.20.50.10` і відкриває нове зʼєднання від свого IP `10.20.1.50`.', difficulty: 'Principal' },
        { q: 'Як **DNS-over-HTTPS (DoH)** у браузері ламає ZPA/NPA та як закрити цю проблему централізовано?', a: 'DoH ховає DNS-запити всередині шифрованого HTTPS до `8.8.8.8`/`1.1.1.1` повз агент ZTNA, повертаючи `NXDOMAIN` для внутрішніх доменів; вимикається через Intune/GPO + `use-application-dns.net` + заборона публічних DoH у SWG.', difficulty: 'Principal' },
        { q: 'Яке обовʼязкове правило на внутрішньому фаєрволі ЦОД міняється при переїзді з AnyConnect VPN на ZTNA-конектори?', a: 'Джерелом дозволу стає **підмережа App Connectors / `cloudflared` / Publishers (`10.20.1.0/24`)** замість клієнтських VPN-пулів, плюс доступ конекторів до внутрішніх DNS.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Аудит двох площин Сценарію B (`ZIA/WARP` проти `ZPA/cloudflared`)',
        objectives: ['Відділяти браузерні збої DoH від блокувань `Конектор -> Сервер`.', 'Простежувати трансляцію адрес `100.64.x.y` і конекторного NAT.'],
        steps: ['Зіставте `openssl s_client` (Площина 1) і `nslookup` (Площина 2).', 'Розпишіть IP/Port на кожному стрибку від домашнього Wi-Fi до `10.20.50.10`.']
      }
    },
    {
      title: 'Scenariusz B (End-to-End): Laptop (`ZCC`/`WARP`) -> ZIA/Cloudflare SSE -> ZPA/`cloudflared` -> Core DC -> Serwer',
      designBrief: 'Porównuj dwie równoległe płaszczyzny ruchu na laptopie zdalnym: internetową inspekcję TLS SSE kontra syntetyczny/lokalny routing ZTNA przez wychodzące konektory.',
      overview: '**Scenariusz B** pokazuje podwójną ścieżkę na zdalnej stacji: **Płaszczyzna 1 (SaaS)** idzie tunelem `DTLS UDP/443` do najbliższego PoP SSE, jest deszyfrowana (`Proxy Sub-CA`) i badana przez CASB/DLP; **Płaszczyzna 2 (wewnętrzne `erp.corp.internal`)** jest przechwytywana przez syntetyczne **`100.64.x.y`** (ZPA) lub Local Domain Fallback (WARP), schodzi do DC przez **wychodzący App Connector / `cloudflared`** i uderza w serwer z **`src IP = IP konektora (10.20.1.50)`**!',
      keyConcepts: [
        { term: 'Płaszczyzna 1: Publiczny SaaS przez SSE (`DTLS 443` + MITM)', detail: 'Ruch podlega deszyfracji z użyciem firmowego Proxy Sub-CA i wychodzi do SaaS z publicznego adresu NAT węzła PoP SSE.' },
        { term: 'Płaszczyzna 2: Prywatne ZTNA (`100.64.x.y` lub Fallback) -> Service Edge', detail: 'ZPA przydziela lokalny stub `100.64.12.34` wciągający ruch do sterownika (WARP kieruje przez wewnętrzny DNS po wyjęciu CIDR z Exclude).' },
        { term: 'Wychodzący Connector / `cloudflared` -> Core DC -> Serwer', detail: 'Sam konektor w DC rozwiązuje `erp.corp.internal -> 10.20.50.10` i otwiera świeżą sesję LAN ze swojego adresu `10.20.1.50`.' },
        { term: 'Pułapka **DoH (`DNS-over-HTTPS`)** w przeglądarce oraz zmiana Source IP', detail: 'Włączony DoH w Chrome wysyła `erp.corp.internal` do `8.8.8.8` i dostaje `NXDOMAIN`, a logi serwera widzą adres konektora zamiast IP laptopa!' }
      ],
      architectureDetails: [
        'Aktualizacja zapór wewnętrznych w DC: zamiana starych pul VPN na **podsieć App Connectors / `cloudflared` (`10.20.1.0/24`)**.',
        'Wyłączenie DoH w Chrome/Edge przez polityki MDM + `NXDOMAIN` dla domeny kanarka `use-application-dns.net`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zostaw `100.64.0.0/16 DIRECT` w ZIA PAC, testuj zachowanie `UDP/443` na publicznym Wi-Fi i utrzymuj co najmniej 2 App Connectors ze sprawdzonym DNS.',
        'Deterministyczny rollback: wycofanie pojedynczych FQDN ze segmentu ZTNA z powrotem do równoległej grupy starego VPN.'
      ],
      cliTitles: [
        'Kliencka kontrola obu płaszczyzn Scenariusza B (`openssl`, `100.64.x.y`, kanarek DoH)',
        'Diagnostyka tunelu wychodzącego i osiągalności LAN na App Connector / `cloudflared`'
      ],
      expected: 'Simulated evidence: publiczny SaaS prezentuje wystawcę Proxy Sub-CA (Płaszczyzna 1), `erp.corp.internal` zwraca `100.64.12.34` (Płaszczyzna 2), a konektor trzyma sesje `443/7844` i łączy się z `10.20.50.10`.',
      comparisonTable: {
        title: 'Scenariusz B: Płaszczyzna 1 (SSE) vs Płaszczyzna 2 (Prywatne ZTNA)',
        headers: ['Etap', 'Płaszczyzna 1: SaaS (`ZIA`/`Gateway`)', 'Płaszczyzna 2: Prywatne (`ZPA`/`cloudflared`)', 'Częsta usterka'],
        rows: [
          ['**DNS na hoście**', 'Publiczny IP / Cloud VIP', 'Syntetyczny `100.64.x.y` lub prywatny przez Fallback', '**DoH** w przeglądarce omija agenta -> `NXDOMAIN`'],
          ['**Tunel do brzegu**', 'DTLS `UDP/443` (fallback TLS `TCP/443`)', 'TLS/QUIC do Service Edge / Access PoP', 'Blokada `UDP/443` wymusza wolniejszy TCP fallback'],
          ['**Przetwarzanie brzegowe**', 'SSL Decrypt + CASB/DLP', 'IdP + Posture -> spięcie do tunelu konektora', 'Zła grupa IdP lub brak zgodności EDR posture'],
          ['**IP na docelowym serwerze**', 'Publiczny NAT IP PoP SSE', '**Wewnętrzny LAN IP Konektora (`10.20.1.50`)**', 'Firewall w DC nadal oczekuje starej puli VPN!']
        ]
      },
      troubleshooting: [
        { symptom: 'W Chrome `erp.corp.internal` daje `NXDOMAIN`, mimo że `nslookup` w konsoli zwraca `100.64.12.34`', causes: ['Przeglądarka miała aktywny **Secure DNS (DoH)** przez port `443`, omijając lokalny sterownik ZPA/ZCC.'], resolution: ['Wyłącz DoH przez GPO/MDM, zwracaj `NXDOMAIN` dla `use-application-dns.net` i blokuj publiczne resolvery DoH w SSE.'] },
        { symptom: 'Właściciel ERP zgłasza, że wszyscy 2000 pracowników zdalnych widnieją w logach pod jednym IP `10.20.1.50`', causes: ['Konektory ZTNA działają jako lokalne proxy wychodzące z DC (`src = 10.20.1.50`) zamiast trasować surowe IP laptopów.'], resolution: ['Koreluj tożsamość przez logi ZTNA albo wstrzykiwane nagłówki `XFF`/JWT (`Cf-Access-Jwt-Assertion`).'] }
      ],
      interviewQA: [
        { q: 'Wyjaśnij w Scenariuszu B, dlaczego `nslookup` na laptopie zwraca **`100.64.12.34`**, a firewall przed serwerem w DC widzi **`10.20.1.50`**.', a: '`100.64.12.34` to lokalny syntetyczny adres wciągający pakiety do sterownika ZPA na laptopie; w centrum danych wychodzący App Connector rozwiązuje prawdziwy adres `10.20.50.10` i inicjuje nowe połączenie ze swojego IP `10.20.1.50`.', difficulty: 'Principal' },
        { q: 'Jak **DNS-over-HTTPS (DoH)** psuje działanie ZPA/NPA i jak zablokować to w całej firmie?', a: 'DoH szyfruje zapytania DNS wewnątrz HTTPS do `8.8.8.8`/`1.1.1.1` poza kontrolą agenta ZTNA, powodując `NXDOMAIN` dla zasobów wewnętrznych; blokuje się go przez Intune/GPO + `use-application-dns.net` + wycięcie adresów DoH w SWG.', difficulty: 'Principal' },
        { q: 'Jaka reguła na wewnętrznym firewallu w DC ulega zmianie przy przejściu ze starego VPN na konektory ZTNA?', a: 'Źródłem dopuszczonym do serwerów aplikacji staje się **podsieć App Connectors / `cloudflared` / Publishers (`10.20.1.0/24`)** zamiast starych pul VPN klientów, plus zapytania DNS z konektorów do wewnętrznego DNS.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Audyt dwóch płaszczyzn Scenariusza B (`ZIA/WARP` vs `ZPA/cloudflared`)',
        objectives: ['Oddzielić omijanie DoH w przeglądarce od blokad `Konektor -> Serwer`.', 'Prześledzić translację `100.64.x.y` i źródłowy NAT na konektorze.'],
        steps: ['Porównaj wyniki `openssl s_client` (Płaszczyzna 1) i `nslookup` (Płaszczyzna 2).', 'Rozpisz adresy IP/porty każdego odcinka od domowego Wi-Fi do `10.20.50.10`.']
      }
    }
  );

  // 11. svc-e2e-flow-campus-ise-infoblox-f5-checkpoint
  regTopic(
    'svc-e2e-flow-campus-ise-infoblox-f5-checkpoint',
    {
      title: 'Сценарій C (наскрізний): Кампус `802.1X` ISE -> Infoblox Anycast -> F5 SNAT -> Check Point `SecureXL` -> SaaS',
      designBrief: 'Простежте шлях від входу 802.1X/dACL на Catalyst 9300 через ECMP-балансування Anycast DNS, розділені TCP-стеки F5 BIG-IP та Pre-NAT Check Point R82 до зовнішнього SaaS.',
      overview: '**Сценарій C** поєднує повний кампусно-периметровий стек: **Catalyst 9300 (`802.1X EAP-TLS` + `dACL`)** -> **Infoblox BGP Anycast `10.255.53.53` (обовʼязковий `L3+L4` ECMP хеш, щоб не рвати `TCP/53`!)** -> **F5 BIG-IP LTM (`TMM` + `SNAT AutoMap` + `XFF`)** -> **Check Point R82 (`SecureXL` + Pre-NAT Policy + Hide NAT + `local.arp`)**. Кожен стрибок несе власну типову виробничу пастку!',
      keyConcepts: [
        { term: 'Крок 1: Catalyst 9300 + ISE `EAP-TLS` + `dACL` + Option 82', detail: 'ISE підтверджує сертифікат і призначає `VLAN 120` + `dACL`, а релей DHCP видає Anycast DNS `10.255.53.53`.' },
        { term: 'Крок 2: Infoblox Anycast `/32` BGP RHI та `L3+L4` ECMP', detail: 'Per-packet ECMP розриває великі відповіді `TCP/53` між двома вузлами Infoblox — на комутаторах ядра обовʼязковий по-потоковий `L3+L4` хеш!' },
        { term: 'Крок 3: F5 BIG-IP `TMM` + `SNAT AutoMap`', detail: 'F5 термінує клієнтський TLS і відкриває серверну сесію зі свого Floating Self-IP `10.30.20.5`, щоб бекенди не штовхали `SYN-ACK` повз F5 прямо на шлюз!' },
        { term: 'Крок 4: Check Point R82 `Pre-NAT` + `SecureXL` + `Proxy ARP`', detail: 'Політика безпеки перевіряється до Hide NAT (`10.120.x -> SaaS`), далі `SecureXL` прискорює 99%+ пакетів, якщо правила не містять Time Objects (`F2F`).' }
      ],
      architectureDetails: [
        '`tcpdump -s 0 -ni 0.0:nnnp` на F5 поєднує клієнтську й серверну половини потоку разом із причиною RST в `f5ethtrailer`.',
        'Check Point оцінює Security Policy строго Pre-NAT (на відміну від PAN-OS Pre-NAT IP / Post-NAT Zone!).',
        'Передумови та попередження про ризик: перевіряйте `L3+L4` ECMP-алгоритм, наявність `SNAT AutoMap` при one-arm F5 та заповненість `local.arp` на Check Point для Manual NAT.',
        'Детермінований відкат: Monitor Mode у ISE, відключення Virtual Server в AS3/F5, повернення ревізії політики SmartConsole у Check Point.'
      ],
      cliTitles: [
        'Мультивендорний чек сценарію C (`show authentication`, `dig +tcp`, F5 `0.0:nnnp`, `fwaccel stats`)',
        'Перевірка `SNAT AutoMap` / `XFF` у F5 BIG-IP та `local.arp` у Check Point R82'
      ],
      expected: 'Simulated evidence: Catalyst показує `Authc Success`, `dig +tcp` без обриву відповідає від `10.255.53.53`, F5 `0.0:nnnp` звʼязує `10.30.10.100` із SNAT `10.30.20.5`, а `fwaccel stats -s` тримає >90% прискорення.',
      comparisonTable: {
        title: 'Сценарій C: Контрольні точки чотирьох вендорів',
        headers: ['Крок', 'Пристрій', 'Створюваний стан', 'Типова прихована пастка'],
        rows: [
          ['**1**', 'Catalyst 9300 + ISE', '`EAP-TLS`, `dACL`, `DHCP Snooping`', 'Option 82 `giaddr=0` дроп або прострочений CRL'],
          ['**2**', 'Infoblox Anycast (`10.255.53.53`)', 'BGP `/32` + ECMP `L3+L4`', 'Per-packet ECMP ламає великі `TCP/53` DNS-відповіді!'],
          ['**3**', 'F5 BIG-IP LTM', 'Два TCP-стеки + `SNAT AutoMap`', 'Відсутність SNAT спричиняє асиметричну відповідь серверів'],
          ['**4**', 'Check Point R82', '`SecureXL` + Pre-NAT Policy + Hide NAT', 'Відсутній `local.arp` або Time Objects (`F2F`)']
        ]
      },
      troubleshooting: [
        { symptom: 'Малий `dig A` проходить, а великі `TXT` або AD SRV по `TCP/53` періодично рвуться на `10.255.53.53`', causes: ['Ядро використало per-packet ECMP балансування замість `L3+L4` flow hash до двох Anycast-серверів Infoblox.'], resolution: ['Увімкніть **`L3+L4` ECMP hashing** (`include-ports source destination`) на L3-маршрутизаторах ядра.'] },
        { symptom: 'F5 `0.0:nnnp` фіксує вихідний `SYN` до `10.30.20.21`, але жоден `SYN-ACK` не повертається на F5', causes: ['На Virtual Server вимкнено **`SNAT AutoMap`**, і бекенд відповідає напряму на шлюз у обхід F5.'], resolution: ['Увімкніть **`SNAT AutoMap`** (або SNAT Pool + `X-Forwarded-For`) на Virtual Server.'] }
      ],
      interviewQA: [
        { q: 'У Сценарії C перелічіть точні `Source -> Dest` IP на вході й виході з **F5 BIG-IP (`SNAT AutoMap`)** та **Check Point Hide NAT**.', a: 'ПК->F5: `10.120.0.45 -> 10.30.10.100:443`; F5->Пул: `10.30.20.5 (Floating Self-IP) -> 10.30.20.21:8443` (+ `XFF`); Кампус->Check Point->SaaS: до NAT `10.120.0.45 -> SaaS`, після Hide NAT `CheckPoint_Ext_VIP -> SaaS`.', difficulty: 'Principal' },
        { q: 'Навіщо у F5 BIG-IP команда `tcpdump -ni 0.0:nnnp` використовує інтерфейс `0.0` і модифікатори `:nnnp`?', a: '`0.0` слухає всі TMM-потоки комутаційної матриці одразу, `:nnn` додає системні заголовки `f5ethtrailer` із назвою VS та причиною RST, а `:p` автоматично зшиває клієнтську й серверну частини однієї сесії.', difficulty: 'Principal' },
        { q: 'Чому додавання `Time Object` у правило Check Point R82 здатне просадити пропускну здатність і підняти навантаження CPU `fwk`?', a: 'Правила з розкладом часу вимагають динамічної перевірки на активних зʼєднаннях, що переводить їх у повільний шлях `F2F` поза прискоренням **SecureXL**.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Схема перетворень пакетів Сценарію C (4 вендори)',
        objectives: ['Зіставляти потоки F5 (`0.0:nnnp`) і пре-NAT правила Check Point.', 'Запобігати розривам `TCP/53` Anycast та асиметрії F5.'],
        steps: ['Накресліть 5-tuple на кожній межі `ПК -> F5 -> Check Point -> SaaS`.', 'Обґрунтуйте обовʼязковість `SNAT AutoMap` у one-arm схемі F5.']
      }
    },
    {
      title: 'Scenariusz C (End-to-End): Kampus `802.1X` ISE -> Infoblox Anycast -> F5 SNAT -> Check Point `SecureXL` -> SaaS',
      designBrief: 'Prześledź ruch od uwierzytelnienia 802.1X/dACL na Catalyst 9300 przez ECMP Anycast DNS, podwójny stos TCP F5 BIG-IP i Pre-NAT w Check Point R82 do zewnętrznego SaaS.',
      overview: '**Scenariusz C** spina cztery kluczowe platformy: **Catalyst 9300 (`802.1X EAP-TLS` + `dACL`)** -> **Infoblox BGP Anycast `10.255.53.53` (wymagany hash ECMP `L3+L4`, by nie rwać `TCP/53`!)** -> **F5 BIG-IP LTM (`TMM` + `SNAT AutoMap` + `XFF`)** -> **Check Point R82 (`SecureXL` + Polityka Pre-NAT + Hide NAT + `local.arp`)**.',
      keyConcepts: [
        { term: 'Krok 1: Catalyst 9300 + ISE `EAP-TLS` + `dACL` + Option 82', detail: 'ISE weryfikuje certyfikat i nadaje `VLAN 120` + `dACL`, a DHCP przekazuje adres Anycast DNS `10.255.53.53`.' },
        { term: 'Krok 2: Infoblox Anycast `/32` BGP RHI i `L3+L4` ECMP', detail: 'ECMP per-packet rozrywa długie odpowiedzi `TCP/53` między dwoma węzłami Infoblox — przełączniki rdzeniowe muszą haszować po `L3+L4`!' },
        { term: 'Krok 3: F5 BIG-IP `TMM` + `SNAT AutoMap`', detail: 'F5 kończy TLS klienta i otwiera nową sesję serwerową ze swojego Floating Self-IP `10.30.20.5`, by serwery nie odsyłały `SYN-ACK` bokiem przez bramę domyślną!' },
        { term: 'Krok 4: Check Point R82 `Pre-NAT` + `SecureXL` + `Proxy ARP`', detail: 'Polityka bezpieczeństwa ocenia ruch PRZED Hide NAT (`10.120.x -> SaaS`), a `SecureXL` odciąża 99%+ pakietów, o ile reguły nie wymuszą `F2F` (np. Time Objects).' }
      ],
      architectureDetails: [
        '`tcpdump -s 0 -ni 0.0:nnnp` na F5 łączy nogę kliencką z serwerową wraz z kodem przyczyny RST w `f5ethtrailer`.',
        'Check Point ocenia Security Policy ściśle Pre-NAT (odwrotnie niż PAN-OS Pre-NAT IP / Post-NAT Zone!).',
        'Warunki wstępne i ostrzeżenie o ryzyku: zweryfikuj algorytm haszowania ECMP `L3+L4`, `SNAT AutoMap` przy trybie one-arm F5 oraz wpisy `local.arp` dla Manual NAT w Check Point.',
        'Deterministyczny rollback: Monitor Mode na ISE, wyłączenie Virtual Servera w AS3/F5 oraz powrót do rewizji bazy polityk w SmartConsole.'
      ],
      cliTitles: [
        'Weryfikacja wielowendorowa Scenariusza C (`show authentication`, `dig +tcp`, F5 `0.0:nnnp`, `fwaccel stats`)',
        'Kontrola `SNAT AutoMap` / `XFF` na F5 BIG-IP oraz `local.arp` w Check Point R82'
      ],
      expected: 'Simulated evidence: Catalyst pokazuje `Authc Success`, `dig +tcp` pobiera odpowiedź z `10.255.53.53` bez resetu, F5 `0.0:nnnp` paruje `10.30.10.100` ze SNAT `10.30.20.5`, a `fwaccel stats -s` utrzymuje >90% akceleracji.',
      comparisonTable: {
        title: 'Scenariusz C: Punkty kontrolne czterech wendorów',
        headers: ['Krok', 'Urządzenie', 'Stan i funkcja', 'Najczęstsza pułapka'],
        rows: [
          ['**1**', 'Catalyst 9300 + ISE', '`EAP-TLS`, `dACL`, `DHCP Snooping`', 'Odrzucenie Option 82 `giaddr=0` lub wygasły CRL'],
          ['**2**', 'Infoblox Anycast (`10.255.53.53`)', 'BGP `/32` + ECMP `L3+L4`', 'ECMP per-packet zrywa duże odpowiedzi `TCP/53`!'],
          ['**3**', 'F5 BIG-IP LTM', 'Dwa stosy TCP + `SNAT AutoMap`', 'Brak SNAT tworzy trójkąt asymetryczny poza F5'],
          ['**4**', 'Check Point R82', '`SecureXL` + Pre-NAT Policy + Hide NAT', 'Brak `local.arp` lub Time Objects (`F2F`)']
        ]
      },
      troubleshooting: [
        { symptom: 'Krótkie `dig A` działa, ale duże rekordy `TXT` lub AD SRV po `TCP/53` przerywa resetem na `10.255.53.53`', causes: ['Rdzeń zastosował rozkład ECMP per-packet zamiast `L3+L4` flow hash między dwoma serwerami Infoblox Anycast.'], resolution: ['Wymuś **`L3+L4` ECMP hashing** (`include-ports source destination`) na przełącznikach L3 rdzenia.'] },
        { symptom: 'F5 `0.0:nnnp` pokazuje wychodzący `SYN` do `10.30.20.21`, lecz brak powrotu `SYN-ACK` na F5', causes: ['Virtual Server nie ma **`SNAT AutoMap`**, więc serwer odsyła odpowiedź wprost przez swoją bramę domyślną z pominięciem F5.'], resolution: ['Włącz **`SNAT AutoMap`** (lub SNAT Pool + `X-Forwarded-For`) na Virtual Serverze.'] }
      ],
      interviewQA: [
        { q: 'W Scenariuszu C podaj dokładne pary `Source -> Dest` na wejściu i wyjściu z **F5 BIG-IP (`SNAT AutoMap`)** oraz **Check Point Hide NAT**.', a: 'Stacja->F5: `10.120.0.45 -> 10.30.10.100:443`; F5->Pula: `10.30.20.5 (Floating Self-IP) -> 10.30.20.21:8443` (+ `XFF`); Kampus->Check Point->SaaS: przed NAT `10.120.0.45 -> SaaS`, po Hide NAT `CheckPoint_Ext_VIP -> SaaS`.', difficulty: 'Principal' },
        { q: 'Dlaczego na F5 BIG-IP używamy `tcpdump -ni 0.0:nnnp` zamiast zwykłego `tcpdump -i eth0`?', a: '`0.0` przechwytuje wszystkie pasma TMM naraz, `:nnn` dodaje metadane **`f5ethtrailer`** (nazwa VS i powód RST), a `:p` automatycznie kojarzy ruch kliencki z odpowiadającym mu strumieniem serwerowym.', difficulty: 'Principal' },
        { q: 'Dlaczego dodanie `Time Object` w regule Check Point R82 potrafi drastycznie podbić CPU `fwk`?', a: 'Reguły czasowe wymagają dynamicznej weryfikacji aktywnych sesji, co zrzuca ruch z **SecureXL** do wolnej ścieżki programowej `F2F`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Mapa transformacji nagłówków Scenariusza C (4 wendorów)',
        objectives: ['Korelować obie nogi F5 (`0.0:nnnp`) i politykę Pre-NAT Check Point.', 'Zapobiegać zrywaniu `TCP/53` Anycast oraz asymetrii na F5.'],
        steps: ['Rozrysuj 5-tuple na każdym odcinku `Stacja -> F5 -> Check Point -> SaaS`.', 'Uzasadnij konieczność `SNAT AutoMap` przy topologii one-arm F5.']
      }
    }
  );

  // 12. svc-e2e-flow-k8s-cilium-bgp-evpn-ngfw-core
  regTopic(
    'svc-e2e-flow-k8s-cilium-bgp-evpn-ngfw-core',
    {
      title: 'Сценарій D (наскрізний): K8s Gateway API -> Cilium eBPF -> BGP ToR Leaf -> EVPN Spine/Border -> NGFW -> Ядро',
      designBrief: 'Поєднайте Data Center EVPN-VXLAN (Arista/Juniper) з Kubernetes Cilium eBPF: відстежуйте анонси `/32` VIP (`externalTrafficPolicy: Local`), межі GoBGP Control Plane і eBPF Hubble.',
      overview: '**Сценарій D** зшиває фабрику ЦОД і Kubernetes: ядро -> NGFW між VRF -> **EVPN Border Leaf (`Type 5`)** -> Spine -> **ToR Leaf**, що отримують `/32` ECMP-маршрути від **`CiliumBGPAdvertisement` (`cilium.io/v2`)**. Ключова правда: Cilium GoBGP **лише анонсує назовні** і ніколи не пише отримані BGP-маршрути у Linux FIB, а `externalTrafficPolicy: Local` зберігає реальний IP клієнта без міжвузлового SNAT!',
      keyConcepts: [
        { term: 'Border Leaf `Type 5` -> NGFW -> Spine/ToR VRF `CORP_K8S`', detail: 'Трафік перетинає інспекцію NGFW на межі VRF `CORP_CORE <-> CORP_K8S` і входить у VXLAN L3VNI до стійкових ToR Leaf.' },
        { term: 'Cilium BGP Control Plane (`cilium.io/v2`) — суто вихідний анонс', detail: 'Cilium не програмує Linux `ip route` із прийнятих BGP-префіксів! Звʼязність між стійками йде через шлюз ToR Leaf Anycast та EVPN Spine.' },
        { term: '`externalTrafficPolicy: Local` проти `Cluster` (умови та винятки)', detail: '`Local` (`Cilium 1.17+ v2`) оголошує `10.240.80.10/32` лише з вузлів із живим `Ready` Pod — оминаючи міжвузловий SNAT. **Винятки:** зняття маршруту в BGP (`preStop` + ToR FIB) не миттєве, крах вузла при активному GR створює blackhole до закінчення таймера (OSS GoBGP не має BFD), а upstream SNAT (`F5`/NGFW) усе одно ховає IP без `PROXY`/`XFF`.' },
        { term: 'Cilium eBPF (`bpf_sock` / `Hubble`) та бюджет MTU', detail: 'Обходить `iptables`, а при вкладеному EVPN+Cilium оверлеї потребує Jumbo MTU (`9000+`) в underlay або `native-routing` + `rp_filter=2`.' }
      ],
      architectureDetails: [
        'Чому зміна локального ASN у Cilium GoBGP не лікує міжстійкову маршрутизацію між Rack 1 і Rack 2.',
        'Обовʼязкова узгодженість: `maximum-paths` на ToR Leaf для ECMP + симетрія пари Border Leaf перед NGFW.',
        'Передумови та попередження про ризик: перевіряйте версію Cilium (`cilium.io/v2` у `1.17+` vs `v2alpha1` у `1.16`), `rp_filter=2` на робочих вузлах та вичерпання VXLAN/WireGuard MTU.',
        'Детермінований відкат: керуйте канарковим зсувом через ваги `HTTPRoute` чи вузький `/24` VIP пул, не ламаючи BGP-піринги ToR.'
      ],
      cliTitles: [
        'Перевірка Сценарію D: ToR Leaf `show bgp vrf` + `cilium bgp` + `hubble observe`',
        'Перевірка `rp_filter` та MTU інтерфейсів на робочих вузлах Kubernetes'
      ],
      expected: 'Simulated evidence: ToR Leaf бачить ECMP `/32` лише від вузлів із живими подами (`Local`), `cilium bgp peers` — `Established`, а `hubble observe` не містить `DROPPED` чи `POLICY_DENIED`.',
      comparisonTable: {
        title: 'Сценарій D: Карта меж фабрики ЦОД та Cilium eBPF',
        headers: ['Шар', 'Механізм', 'Адреси', 'Найчастіший збій'],
        rows: [
          ['**1. Border Leaf + NGFW**', 'EVPN `Type 5` <-> NGFW Policy', 'Core `10.50.x.x -> 10.240.80.10`', 'Асиметричне повернення через інший Border Leaf'],
          ['**2. Spine -> ToR Leaf**', 'VXLAN L3VNI + ToR eBGP ECMP', 'VTEP інкапсуляція underlay', 'Пропущений `route-target` або `maximum-paths 1`'],
          ['**3. Cilium BGP CP**', 'Вихідний GoBGP (`v2` у `1.17+`)', 'Анонс `/32` VIP + PodCIDR назовні', 'Очікування, що Cilium пропише вхідні BGP-маршрути в ядро Linux!'],
          ['**4. Worker eBPF (`Hubble`)**', '`bpf_sock` / Native чи Overlay', 'Зберігає `10.50.x.x` (`Local`)', '`rp_filter=1` або подвійний VXLAN MTU blackhole']
        ]
      },
      troubleshooting: [
        { symptom: 'Клієнти отримують періодичні `Timeout / Refused` після зменшення реплік `payments-gw` з 3 до 1', causes: ['Використано `Cluster` із кешованим next-hop або задовгі таймери BGP/Envoy drain.'], resolution: ['Перейдіть на **`externalTrafficPolicy: Local`**, короткі BGP-таймери та `preStop` drain у Envoy/Gateway.'] },
        { symptom: 'Трафік між Pod Rack 1 і Rack 2 зникає попри наявність усіх `PodCIDR` у BGP на обох ToR', causes: ['Суворий **`rp_filter = 1`** на нодах або відсутній експорт `Type 5` між стійками.'], resolution: ['Перевірте `show bgp evpn route-type ip-prefix` на Spine/ToR та поставте `rp_filter=2` (`loose`).'] }
      ],
      interviewQA: [
        { q: 'У Сценарії D поясніть, чому перемикання K8s Service на **`externalTrafficPolicy: Local`** прибирає зайвий хоп і які умови потрібні для збереження IP клієнта без втрат?', a: 'У `Cluster` ToR шле пакети на будь-яку ноду й Cilium мусить робити SNAT+пересилання на вузол із подом; у `Local` `/32` VIP анонсують лише ноди з Ready-подами. Проте IP клієнта зберігається лише без upstream SNAT (`F5`/NGFW), а відсутність втрат потребує `preStop` довше за конвергенцію ToR BGP `WITHDRAW` і врахування таймерів GR при відмовах вузла.', difficulty: 'Principal' },
        { q: 'Якщо ноди в Rack-2 не можуть звʼязатися з подами в Rack-1, чому зміна **ASN у Cilium BGP** не допоможе, і де шукати корінь проблеми?', a: 'Cilium BGP працює **виключно на вихідний анонс** і не додає BGP-маршрутів у Linux FIB; ноди йдуть у сусідню стійку через свій шлюз **ToR Leaf + EVPN-VXLAN Spine (`Type 5`)**, тому перевіряти треба саме ToR VRF/EVPN та `rp_filter`.', difficulty: 'Principal' },
        { q: 'Чому **Hubble (`hubble observe --verdict DROPPED`)** діагностує проблеми швидше за сирий `tcpdump`?', a: 'Hubble читає події безпосередньо з eBPF-кілець ядра, одразу підписуючи мітки Pod-ів, Service та точний код вердикту (`POLICY_DENIED` vs мережевий дроп).', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Трасування Сценарію D (`EVPN Border -> ToR BGP -> Cilium Hubble`)',
        objectives: ['Звіряти ToR ECMP next-hops із `cilium bgp routes advertised`.', 'Відділяти `rp_filter`/MTU від eBPF політик у Hubble.'],
        steps: ['Порівняйте `show bgp vrf CORP_K8S` на ToR із живими репліками подів.', 'Намалюйте межі від `Border Leaf -> NGFW -> Spine -> ToR -> eBPF Socket-LB -> Pod`.']
      }
    },
    {
      title: 'Scenariusz D (End-to-End): K8s Gateway API -> Cilium eBPF -> BGP ToR Leaf -> EVPN Spine/Border -> NGFW -> Core',
      designBrief: 'Połącz fabrykę Data Center EVPN-VXLAN (Arista/Juniper) z Kubernetes Cilium eBPF: analizuj rozgłaszanie `/32` VIP (`externalTrafficPolicy: Local`), granice GoBGP Control Plane i Hubble.',
      overview: '**Scenariusz D** spina sieć Data Center z Kubernetesem: Core -> NGFW między VRF -> **EVPN Border Leaf (`Type 5`)** -> Spine -> **ToR Leaf**, odbierające `/32` trasy ECMP z **`CiliumBGPAdvertisement` (`cilium.io/v2`)**. Kluczowy fakt: Cilium GoBGP **wyłącznie rozgłasza trasy na zewnątrz** i nie wpisuje tras BGP do Linux FIB, a `externalTrafficPolicy: Local` zachowuje oryginalne IP klienta bez międzywęzłowego SNAT!',
      keyConcepts: [
        { term: 'Border Leaf `Type 5` -> NGFW -> Spine/ToR VRF `CORP_K8S`', detail: 'Ruch przechodzi inspekcję NGFW na granicy VRF `CORP_CORE <-> CORP_K8S` i wpada do VXLAN L3VNI w stronę ToR Leaf.' },
        { term: 'Cilium BGP Control Plane (`cilium.io/v2`) — tylko w górę', detail: 'Cilium nie programuje Linux `ip route` z odebranych tras BGP! Łączność między szafami działa przez bramę ToR Leaf Anycast oraz EVPN Spine.' },
        { term: '`externalTrafficPolicy: Local` vs `Cluster` (warunki i wyjątki)', detail: '`Local` (`Cilium 1.17+ v2`) ogłasza `10.240.80.10/32` tylko z węzłów z aktywnym Podem `Ready` — pomijając międzywęzłowy SNAT. **Wyjątki:** wycofanie BGP (`preStop` + ToR FIB) nie jest natychmiastowe, pad węzła przy GR tworzy blackhole do końca timera (OSS GoBGP nie ma BFD), a wcześniejszy SNAT (`F5`/NGFW) i tak maskuje IP bez `PROXY`/`XFF`.' },
        { term: 'Cilium eBPF (`bpf_sock` / `Hubble`) i budżet MTU', detail: 'Omija `iptables`, a przy nakładce EVPN+Cilium wymaga Jumbo MTU (`9000+`) w underlay lub `native-routing` + `rp_filter=2`.' }
      ],
      architectureDetails: [
        'Dlaczego zmiana lokalnego ASN w Cilium GoBGP nie rozwiązuje routingu PodCIDR między Rack 1 a Rack 2.',
        'Obowiązkowe zgranie: `maximum-paths` na ToR Leaf dla ECMP oraz symetria pary Border Leaf przed NGFW.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zweryfikuj wersję Cilium (`cilium.io/v2` w `1.17+` vs `v2alpha1` w `1.16`), `rp_filter=2` na węzłach roboczych i zapas MTU.',
        'Deterministyczny rollback: steruj ruchem kanarkowym przez wagi `HTTPRoute` lub izolowaną pulę `/24` bez ruszania sesji BGP na liściach.'
      ],
      cliTitles: [
        'Kontrola Scenariusza D: ToR Leaf `show bgp vrf` + `cilium bgp` + `hubble observe`',
        'Sprawdzenie `rp_filter` oraz MTU interfejsów na węzłach Kubernetes'
      ],
      expected: 'Simulated evidence: ToR Leaf widzi ECMP `/32` wyłącznie od węzłów z żywymi Podami (`Local`), `cilium bgp peers` ma stan `Established`, a `hubble observe` nie zgłasza `DROPPED` ani `POLICY_DENIED`.',
      comparisonTable: {
        title: 'Scenariusz D: Mapa warstw Data Center i Cilium eBPF',
        headers: ['Warstwa', 'Mechanizm', 'Adresacja', 'Typowa awaria'],
        rows: [
          ['**1. Border Leaf + NGFW**', 'EVPN `Type 5` <-> Polityka NGFW', 'Core `10.50.x.x -> 10.240.80.10`', 'Asymetryczny powrót przez drugi Border Leaf'],
          ['**2. Spine -> ToR Leaf**', 'VXLAN L3VNI + ToR eBGP ECMP', 'Enkapsulacja VTEP w underlay', 'Brak importu `route-target` lub `maximum-paths 1`'],
          ['**3. Cilium BGP CP**', 'Wychodzący GoBGP (`v2` w `1.17+`)', 'Rozgłasza `/32` VIP + PodCIDR', 'Błędne założenie, że Cilium zapisze odebrane trasy BGP do jądra Linux!'],
          ['**4. Worker eBPF (`Hubble`)**', '`bpf_sock` / Native lub Overlay', 'Zachowuje `10.50.x.x` (`Local`)', '`rp_filter=1` lub podwójna czarna dziura VXLAN MTU']
        ]
      },
      troubleshooting: [
        { symptom: 'Klienci dostają losowe `Timeout / Refused` po zmniejszeniu replik `payments-gw` z 3 do 1', causes: ['Tryb `Cluster` z nieświeżym next-hopem lub zbyt długie timery BGP/drainowania Envoy.'], resolution: ['Zastosuj **`externalTrafficPolicy: Local`**, krótkie timery BGP oraz hooki `preStop` dla Envoy/Gateway.'] },
        { symptom: 'Ruch Pod-do-Pod między Rack 1 i Rack 2 zanika mimo poprawnych `PodCIDR` w BGP na obu ToR', causes: ['Restrykcyjny **`rp_filter = 1`** na węzłach roboczych lub brak tras `Type 5` w fabryce EVPN.'], resolution: ['Zweryfikuj `show bgp evpn route-type ip-prefix` na Spine/ToR oraz ustaw `rp_filter=2` (`loose`).'] }
      ],
      interviewQA: [
        { q: 'W Scenariuszu D wyjaśnij, dlaczego przełączenie K8s Service na **`externalTrafficPolicy: Local`** usuwa zbędny przeskok i jakie warunki muszą być spełnione dla zachowania IP klienta?', a: 'W trybie `Cluster` ToR wysyła ruch na losowy węzeł, zmuszając Cilium do SNAT i przesłania dalej; w `Local` `/32` VIP rozgłaszają wyłącznie węzły z Ready Podami. Jednak oryginalne IP zachowa się tylko bez wcześniejszego SNAT (`F5`/NGFW), a ograniczenie strat wymaga `preStop` dłuższego od zbieżności BGP `WITHDRAW` i kontroli timerów GR.', difficulty: 'Principal' },
        { q: 'Dlaczego przy braku łączności między Rack-2 a Podami w Rack-1 zmiana **ASN w Cilium BGP** nie naprawi problemu i gdzie leży prawdziwa przyczyna?', a: 'Cilium BGP działa **wyłącznie w trybie rozgłaszania wychodzącego** i nie instaluje tras przychodzących w Linux FIB; ruch międzyszafowy zależy od bramy **ToR Leaf + EVPN-VXLAN Spine (`Type 5`)** oraz ustawień `rp_filter` węzła.', difficulty: 'Principal' },
        { q: 'Dlaczego **Hubble (`hubble observe --verdict DROPPED`)** izoluje błędy szybciej niż klasyczny `tcpdump`?', a: 'Hubble czyta zdarzenia bezpośrednio z buforów eBPF, od razu łącząc je z etykietami Podów, Service oraz dokładnym powodem odrzucenia (`POLICY_DENIED` vs problem sieciowy).', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Śledzenie Scenariusza D (`EVPN Border -> ToR BGP -> Cilium Hubble`)',
        objectives: ['Korelować next-hopy ECMP na ToR z `cilium bgp routes advertised`.', 'Odróżniać `rp_filter`/MTU od blokad polityki eBPF w Hubble.'],
        steps: ['Porównaj `show bgp vrf CORP_K8S` na ToR z lokalizacją żywych Podów.', 'Rozrysuj etapy: `Border Leaf -> NGFW -> Spine -> ToR -> eBPF Socket-LB -> Pod`.']
      }
    }
  );
})();
