// Localized Batch 2 additions across cloud (12) and aruba (8)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, JSON/SQL/KQL snippets, protocol names, and industry acronyms remain strictly in English.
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

  for (const vendorId of ['cloud', 'aruba']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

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

  // =========================================================================
  // NEW CATEGORY (1)
  // =========================================================================
  regCat(
    'cloud',
    'cloud-security-observability',
    {
      name: 'Безпека хмарних мереж, інспекція та спостережуваність потоків',
      summary: 'Хмарна stateful-фільтрація (AWS Network Firewall Suricata/TLS), VPC/VNet Flow Logs v2/v5, Traffic Analytics і міжзонний egress FinOps.'
    },
    {
      name: 'Bezpieczeństwo sieci chmurowych, inspekcja i obserwowalność przepływów',
      summary: 'Natywna chmurowa inspekcja stanowa (AWS Network Firewall Suricata/TLS), VPC/VNet Flow Logs v2/v5, Traffic Analytics oraz między-AZ FinOps ruchu wychodzącego.'
    }
  );

  // =========================================================================
  // NEW SUBCATEGORIES (6)
  // =========================================================================
  regSub(
    'cloud',
    'aws-vpc-transit-core',
    {
      name: 'Адресація AWS VPC, вихідний трафік і транзитна маршрутизація',
      summary: 'Планування CIDR VPC, пули AWS VPC IPAM, 1:1 публічне зіставлення IGW, ліміти портів NAT Gateway проти VPC Endpoints та ізоляція таблиць маршрутизації TGW.'
    },
    {
      name: 'Adresacja AWS VPC, ruch wychodzący i routing tranzytowy',
      summary: 'Planowanie CIDR VPC, pule AWS VPC IPAM, mapowanie publiczne 1:1 IGW, limity portów NAT Gateway vs VPC Endpoints oraz izolacja tablic routingu TGW.'
    }
  );

  regSub(
    'cloud',
    'aws-hybrid-global-wan',
    {
      name: 'Архітектура AWS Direct Connect і Cloud WAN',
      summary: 'Private/Transit VIF у Direct Connect, MACsec, BGP communities і відмовостійкість BFD, а також AWS Cloud WAN Core Networks, Segments і Network Function Groups.'
    },
    {
      name: 'Architektura AWS Direct Connect i Cloud WAN',
      summary: 'Private/Transit VIF w Direct Connect, MACsec, społeczności BGP i przełączanie BFD oraz AWS Cloud WAN Core Networks, Segments i Network Function Groups.'
    }
  );

  regSub(
    'cloud',
    'azure-vnet-hybrid-core',
    {
      name: 'Маршрутизація Azure VNet, NVA HA, ExpressRoute і vWAN',
      summary: 'System Routes проти UDR, HA NVA за Standard ILB (DSR/Floating IP), ExpressRoute FastPath і MACsec, vWAN Routing Intent та Private Link DNS / SNAT.'
    },
    {
      name: 'Routing Azure VNet, NVA HA, ExpressRoute i vWAN',
      summary: 'System Routes vs UDR, HA NVA za Standard ILB (DSR/Floating IP), ExpressRoute FastPath i MACsec, vWAN Routing Intent oraz Private Link DNS / SNAT.'
    }
  );

  regSub(
    'cloud',
    'aws-network-firewall-inspection',
    {
      name: 'AWS Network Firewall і stateful-інспекція',
      summary: 'Розподілені проти централізованих топологій AWS Network Firewall, порядок правил Suricata Strict проти Action та особливості інспекції TLS.'
    },
    {
      name: 'AWS Network Firewall i inspekcja stanowa',
      summary: 'Rozproszone vs scentralizowane topologie AWS Network Firewall, kolejność reguł Suricata Strict vs Action oraz pułapki inspekcji TLS.'
    }
  );

  regSub(
    'cloud',
    'cloud-flow-observability-finops',
    {
      name: 'Хмарні Flow Logs, Traffic Analytics і мережевий FinOps',
      summary: 'AWS VPC Flow Logs v5, Azure VNet Flow Logs і Traffic Analytics, міжзонні петлі та атрибуція витрат передачі даних.'
    },
    {
      name: 'Chmurowe Flow Logs, Traffic Analytics i sieciowy FinOps',
      summary: 'AWS VPC Flow Logs v5, Azure VNet Flow Logs i Traffic Analytics, pętle między-AZ oraz atrybucja kosztów transferu danych.'
    }
  );

  regSub(
    'aruba',
    'aos-cx-evpn-vxlan',
    {
      name: 'Кампусна й дата-центрова фабрика AOS-CX EVPN-VXLAN',
      summary: 'Андерлей OSPF/eBGP на AOS-CX 8325/8360/6300, маршрути BGP EVPN Type-2/3/5, Anycast Active Gateway і Symmetric IRB.'
    },
    {
      name: 'Fabryka kampusowa i DC AOS-CX EVPN-VXLAN',
      summary: 'Underlay OSPF/eBGP na AOS-CX 8325/8360/6300, trasy BGP EVPN Type-2/3/5, Anycast Active Gateway oraz Symmetric IRB.'
    }
  );

  // =========================================================================
  // TOPIC 1: cloud / cloud-aws-vpc-cidr-ipam
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-vpc-cidr-ipam',
    {
      title: 'Планування CIDR в AWS VPC, вторинні CIDR, управління VPC IPAM та запобіжники від перекриттів',
      designBrief: 'Структуруйте неперекривні багаторегіональні ієрархії IPv4/IPv6 у AWS за допомогою пулів VPC IPAM, вторинних CIDR RFC 6598 для подів EKS та обмежень між RFC 1918.',
      overview: 'Корпоративні збої мереж AWS часто закладаються ще в Day 0, коли команди розгортають типові `172.31.0.0/16` або неузгоджені `/16` VPC, що згодом стикаються під час підключення Transit Gateway, Cloud WAN чи злиття M&A. AWS VPC IPAM автоматизує ієрархічний розподіл пулів в AWS Organizations, контролює унікальність CIDR і поєднується з вторинними CIDR VPC (`100.64.0.0/10` RFC 6598) для масштабування щільності подів Kubernetes (EKS) без вичерпання дефіцитного простору RFC 1918.',
      keyConcepts: [
        {
          term: 'Обмеження первинних і вторинних CIDR у VPC',
          detail: 'Кожен IPv4 CIDR в AWS VPC має бути від `/16` до `/28` і резервує 5 IP у кожній підмережі (`.0` мережа, `.1` маршрутизатор VPC, `.2` DNS, `.3` майбутнє, broadcast). Критично: якщо первинний CIDR належить до `10.0.0.0/8`, AWS забороняє додавати вторинні CIDR із `172.16.0.0/12`, `192.168.0.0/16` або `198.19.0.0/16` — проте дозволяє інші блоки `10.0.0.0/8` або RFC 6598 (`100.64.0.0/10`).'
        },
        {
          term: 'Вторинні CIDR RFC 6598 для мережі подів EKS',
          detail: 'Виділення RFC 6598 (`100.64.0.0/10`) як вторинного CIDR VPC спеціально для `AWS VPC CNI` custom networking у EKS тримає поди поза дефіцитним корпоративним простором RFC 1918, тоді як вузли лишаються в підмережах `10.x`. Важливо: ви МУСИТЕ створити VPC спершу з RFC 1918, бо VPC із первинним `100.64.0.0/10` не зможе згодом додати вторинний RFC 1918.'
        },
        {
          term: 'Ієрархічні пули та області (Scopes) AWS VPC IPAM',
          detail: 'IPAM визначає Private Scope із верхньорівневим пулом (наприклад, корпоративний `10.0.0.0/8`), регіональними підпулами (`us-east-1: 10.64.0.0/12`, `eu-central-1: 10.80.0.0/12`) та пулами середовищ (`prod`, `nonprod`), спільними через AWS Resource Access Manager (RAM) з увімкненим `auto-import`.'
        },
        {
          term: 'Запобігання перекриттям CIDR і правила алокації',
          detail: 'IPAM примусово задає `allocation-min-netmask` / `allocation-max-netmask` (наприклад, `/20`–`/24` для spoke VPC) і блокує дубльовані виділення в межах того ж IPAM Scope. Для немаршрутизованих локальних діапазонів Pod/NAT (`100.64.0.0/10`) створіть окремий немаршрутизований пул IPAM або виключіть їх із поширення TGW.'
        }
      ],
      architectureDetails: [
        'Сумаризована регіональна ієрархія CIDR: виділяйте суміжні блоки `/12` або `/13` на кожен AWS Region (ніколи не розкидайте фрагменти `/24` між регіонами), щоб прикордонні маршрутизатори Transit Gateway, Cloud WAN і Direct Connect сумаризували регіональні анонси в один агрегатний префікс замість вичерпання лімітів BGP RIB (100 маршрутів на Direct Connect VIF).',
        'Ціль `local` у таблиці маршрутизації VPC і перевірка існуючих маршрутів: прив’язка вторинного CIDR автоматично додає невидаляємий маршрут `local` у кожну таблицю маршрутизації VPC. AWS відхиляє прив’язку вторинного CIDR, якщо будь-яка таблиця VPC уже має статичний/поширений маршрут, що збігається з перекритим підпрефіксом або є специфічнішим, або якщо конфліктує активний VPC Peering.',
        'Передумови перед зміною пулів IPAM або вторинних CIDR: перевірте наявні таблиці маршрутизації Transit Gateway, Cloud WAN і Direct Connect на наявність маршрутів `100.64.0.0/10` чи цільових RFC 1918; підтвердьте клас первинного CIDR VPC (`10/8` проти `172.16/12`); перевірте, чи потребують вузли EKS SNAT (`AWS_VPC_K8S_CNI_EXTERNALSNAT=false`), коли поди працюють у немаршрутизованому `100.64.0.0/10`.',
        'Попередження про операційний ризик: відв’язування вторинного CIDR або зміна виділення пулу IPAM завершиться збоєм, якщо в цьому CIDR залишається бодай один ENI, Lambda hyperplane ENI чи підмережа; натомість поширення `100.64.0.0/16` з кількох EKS VPC у спільний TGW створює тихі між-VPC колізії IP.',
        'Детермінована процедура відкату: (1) якщо щойно доданий вторинний CIDR конфліктує з пірингом або локальними маршрутами, не створюйте підмережі й не поширюйте його в TGW — негайно виконайте `aws ec2 disassociate-vpc-cidr-block --association-id <assoc-id>` і звільніть алокацію IPAM (`release-ipam-pool-allocation`); (2) підтвердьте повернення `describe-vpcs` і таблиць TGW до базового стану.'
      ],
      cliTitles: [
        'Розгортання ієрархічних пулів AWS VPC IPAM і виділення неперекривного Spoke VPC',
        'Аудит перекриттів IPAM, асоціацій CIDR VPC та зарезервованих підмереж (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `describe-vpcs` показує первинний `10.64.0.0/22` (`associated`) поряд із вторинним `100.64.0.0/18` (`associated`). `get-ipam-pool-allocations` підтверджує суміжне виділення `/22` з `10.64.0.0/12`, а `get-ipam-resource-cidrs` із фільтром `overlap-status=overlapping` повертає нуль колізій між корпоративними VPC.',
      comparisonTable: {
        title: 'Матриця стратегій вторинних CIDR та адресації AWS VPC IPv4',
        headers: ['Варіант адресації', 'Дозволено з первинним 10.0.0.0/8?', 'Маршрутизується через TGW / DX?', 'Основний корпоративний сценарій'],
        rows: [
          ['Той самий блок RFC 1918 (напр. 10.x)', 'Так (квота 5, розширюється до 50)', 'Так (за відсутності перекриття)', 'Розширення вичерпаних підмереж прикладного VPC'],
          ['Інший блок RFC 1918 (172.16 / 192.168)', 'Ні (заблоковано валідацією AWS)', 'Не застосовується', 'Потребує перебудови VPC або ізоляції PrivateLink/NAT'],
          ['RFC 6598 CGNAT (100.64.0.0/10)', 'Так (спершу потрібен первинний RFC 1918)', 'Лише без перекриття; зазвичай SNAT локально', 'Custom networking подів EKS VPC CNI та транзит Private NAT'],
          ['IPv6 ULA / GUA (/56 на VPC)', 'Так (Dual-stack або підмережі IPv6-only)', 'Так (GUA через Egress-Only IGW / TGW)', 'Необмежене масштабування й усунення вичерпання портів NAT44']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виконання `associate-vpc-cidr-block` із `172.20.0.0/16` на VPC `10.64.0.0/20` завершується помилкою `InvalidVpcRange`.',
          causes: [
            'AWS забороняє додавати вторинний CIDR з іншого блоку RFC 1918 (`172.16/12` або `192.168/16`), коли первинний CIDR VPC належить до `10.0.0.0/8`.',
            'Або таблиця маршрутизації VPC вже містить статичний/поширений маршрут, що збігається чи специфічніший за запропонований вторинний CIDR.'
          ],
          resolution: [
            'Запитайте вторинний CIDR із того самого пулу IPAM `10.0.0.0/8` або використайте RFC 6598 (`100.64.0.0/10`) для простору подів/контейнерів/NAT.',
            'Перевірте `describe-route-tables` на наявність конфліктних статичних маршрутів перед повторною спробою асоціації.'
          ]
        },
        {
          symptom: 'Поди EKS з IP `100.64.x.x` не можуть достукатися до локальних БД через Direct Connect, хоча робочі вузли (`10.64.x.x`) працюють.',
          causes: [
            'Параметр `AWS_VPC_K8S_CNI_EXTERNALSNAT` встановлено в `true` без анонсування `100.64.0.0/10` в on-prem, або TGW/DX не мають зворотних маршрутів для вторинного CIDR.',
            'Кілька EKS VPC повторно використали однакові вторинні блоки `100.64.0.0/16`, створивши неоднозначність зворотного маршруту на спільному хабі.'
          ],
          resolution: [
            'Встановіть `AWS_VPC_K8S_CNI_EXTERNALSNAT=false` (типово), щоб робочі вузли виконували SNAT вихідного трафіку подів у ENI IP вузла RFC 1918 для зовнішніх/on-prem напрямків.',
            'Залишайте `100.64.0.0/16` локальним у межах VPC і виключеним із поширення в TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AWS блокує додавання `172.16.0.0/16` як вторинного CIDR до VPC із первинним `10.10.0.0/16`, але дозволяє `100.64.0.0/16`?',
          a: 'AWS застосовує правила поділу адрес між VPC і керованими сервісами, які забороняють змішування різних діапазонів RFC 1918 в одному VPC (`10/8`, `172.16/12`, `192.168/16`), а також блокують `172.31.0.0/16` і `198.19.0.0/16`. Водночас RFC 6598 (`100.64.0.0/10`) явно дозволено поруч з існуючим первинним блоком RFC 1918 — це стандартний шаблон для мережі подів EKS і транзитних підмереж Private NAT.',
          difficulty: 'Senior'
        },
        {
          q: 'У кластері AWS EKS із вторинними підмережами `100.64.0.0/16`, що зламається, якщо створити VPC із `100.64.0.0/16` як ПЕРВИННИМ CIDR?',
          a: 'AWS дозволяє додавати RFC 6598 (`100.64.0.0/10`) як вторинний CIDR до RFC 1918 VPC, але забороняє додавати вторинний RFC 1918 CIDR до VPC, чий первинний CIDR не належить до RFC 1918 (`100.64.0.0/10` або публічний простір). Ви не зможете пізніше додати підмережі вузлів `10.x` і муситимете перебудовувати VPC.',
          difficulty: 'Principal'
        },
        {
          q: 'Як AWS VPC IPAM запобігає перекриттю CIDR між сотнями автономних продуктових команд без ручних таблиць?',
          a: 'IPAM призначає єдиний Private Scope під керуванням центрального мережевого акаунту й ділить підпули через AWS RAM. Вбудований аудит `overlap-status` безперервно імпортує живі CIDR VPC і підмереж з усіх акаунтів Organization, а CloudFormation/Terraform програмно виділяють неперекривні блоки через `ipv4-ipam-pool-id` із примусовими межами масок min/max.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова дворівневої ієрархії IPAM і валідація вторинного RFC 6598',
        objectives: [
          'Налаштувати регіональний пул IPAM з обмеженнями масок `/20`–`/24`.',
          'Перевірити поведінку дозволених проти заборонених вторинних CIDR у RFC 1918 VPC.'
        ],
        steps: [
          'У тестовому акаунті AWS створіть IPAM Private Scope, регіональний пул `/16` і виділіть spoke VPC `/22`.',
          'Спробуйте (або перевірте за правилами валідації) асоціювати вторинний блок `172.16.0.0/24` проти `100.64.0.0/22`.',
          'Перегляньте `describe-vpcs` і `describe-route-tables`, щоб підтвердити автоматичний маршрут `local` для обох CIDR.',
          'Відв’яжіть тестовий вторинний CIDR і чисто звільніть виділення пулу IPAM.'
        ]
      }
    },
    {
      title: 'Planowanie CIDR w AWS VPC, wtórne CIDR, zarządzanie VPC IPAM i zabezpieczenia przed nakładaniem',
      designBrief: 'Uporządkuj nienakładające się wieloregionowe hierarchie IPv4/IPv6 w AWS za pomocą pul VPC IPAM, wtórnych CIDR RFC 6598 dla podów EKS i reguł ograniczających mieszanie RFC 1918.',
      overview: 'Korporacyjne awarie sieci w AWS często zaczynają się w Day 0, gdy zespoły wdrażają domyślne `172.31.0.0/16` lub nieskoordynowane `/16` VPC, które później kolidują podczas integracji Transit Gateway, Cloud WAN lub fuzji M&A. AWS VPC IPAM automatyzuje hierarchiczny przydział pul w AWS Organizations, egzekwuje unikalność CIDR oraz łączy się z wtórnymi CIDR VPC (`100.64.0.0/10` RFC 6598), aby skalować gęstość podów Kubernetes (EKS) bez wyczerpywania cennej przestrzeni RFC 1918.',
      keyConcepts: [
        {
          term: 'Ograniczenia podstawowych i wtórnych bloków CIDR VPC',
          detail: 'Każdy blok IPv4 CIDR w AWS VPC musi mieścić się między `/16` a `/28` i rezerwuje 5 adresów IP w każdej podsieci (`.0` sieć, `.1` router VPC, `.2` DNS, `.3` przyszłe użycie, broadcast). Kluczowe: jeśli podstawowy CIDR należy do `10.0.0.0/8`, AWS blokuje dodawanie wtórnych CIDR z `172.16.0.0/12`, `192.168.0.0/16` czy `198.19.0.0/16` — dopuszcza natomiast inne bloki `10.0.0.0/8` lub RFC 6598 (`100.64.0.0/10`).'
        },
        {
          term: 'Wtórne bloki CIDR RFC 6598 dla sieci podów EKS',
          detail: 'Przypisanie RFC 6598 (`100.64.0.0/10`) jako wtórnego CIDR VPC dedykowanego dla custom networking `AWS VPC CNI` w EKS zdejmuje pody z rzadkiej przestrzeni korporacyjnej RFC 1918, podczas gdy węzły pozostają w podsieciach `10.x`. Uwaga: MUSISZ utworzyć VPC najpierw z RFC 1918, ponieważ VPC utworzone z podstawowym `100.64.0.0/10` nie może później dodać wtórnego RFC 1918.'
        },
        {
          term: 'Hierarchiczne pule i zakresy (Scopes) AWS VPC IPAM',
          detail: 'IPAM definiuje Private Scope zawierający pulę najwyższego poziomu (np. korporacyjną `10.0.0.0/8`), podpule regionalne (`us-east-1: 10.64.0.0/12`, `eu-central-1: 10.80.0.0/12`) oraz pule środowiskowe (`prod`, `nonprod`) udostępniane przez AWS Resource Access Manager (RAM) z włączonym `auto-import`.'
        },
        {
          term: 'Zapobieganie nakładaniu CIDR i reguły alokacji',
          detail: 'IPAM egzekwuje `allocation-min-netmask` / `allocation-max-netmask` (np. `/20` do `/24` dla spoke VPC) i blokuje duplikaty przydziałów wewnątrz tego samego IPAM Scope. Dla nieroutowalnych lokalnych zakresów Pod/NAT (`100.64.0.0/10`) wydziel osobną nieroutowalną pulę IPAM lub pomiń propagację do TGW.'
        }
      ],
      architectureDetails: [
        'Sumaryzowalna hierarchia regionalna CIDR: przydzielaj ciągłe bloki `/12` lub `/13` na każdy region AWS (nigdy nie rozpraszaj wycinków `/24` między regionami), aby routery brzegowe Transit Gateway, Cloud WAN i Direct Connect sumaryzowały ogłoszenia regionalne do pojedynczych prefiksów agregatowych zamiast wyczerpywać limity BGP RIB (100 tras na Direct Connect VIF).',
        'Cel `local` w tablicy routingu VPC i kontrola istniejących tras: dowiązanie wtórnego CIDR automatycznie wstrzykuje nieusuwalną trasę `local` do każdej tablicy routingu w VPC. AWS odrzuca przypisanie wtórnego CIDR, jeśli dowolna tablica routingu VPC ma już trasę statyczną/propagowaną pasującą lub bardziej szczegółową od nakładającego się podprefiksu albo koliduje z aktywnym VPC Peering.',
        'Warunki wstępne przed zmianą pul IPAM lub wtórnych CIDR: zbadaj obecne tablice routingu Transit Gateway, Cloud WAN i Direct Connect pod kątem tras `100.64.0.0/10` lub docelowych RFC 1918; potwierdź klasę podstawowego CIDR VPC (`10/8` vs `172.16/12`); sprawdź, czy węzły EKS wymagają SNAT (`AWS_VPC_K8S_CNI_EXTERNALSNAT=false`), gdy pody działają w nieroutowalnym `100.64.0.0/10`.',
        'Ostrzeżenie o ryzyku operacyjnym: odłączenie wtórnego CIDR lub zmiana alokacji puli IPAM nie powiedzie się, jeśli wewnątrz tego CIDR pozostał choć jeden ENI, Lambda hyperplane ENI lub podsieć; z kolei propagacja `100.64.0.0/16` z wielu EKS VPC do wspólnego TGW wywołuje ciche kolizje IP między VPC.',
        'Deterministyczna procedura rollbacku: (1) jeśli nowo dodany wtórny CIDR koliduje z peeringiem lub trasami lokalnymi, nie twórz podsieci ani nie propaguj go do TGW — natychmiast uruchom `aws ec2 disassociate-vpc-cidr-block --association-id <assoc-id>` i zwolnij alokację IPAM (`release-ipam-pool-allocation`); (2) zweryfikuj powrót `describe-vpcs` i tablic TGW do stanu bazowego.'
      ],
      cliTitles: [
        'Utworzenie hierarchicznych pul AWS VPC IPAM i przydział nienakładającego się Spoke VPC',
        'Audyt nakładania IPAM, powiązań CIDR VPC oraz zarezerwowanych podsieci (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `describe-vpcs` wyświetla podstawowy `10.64.0.0/22` (`associated`) obok wtórnego `100.64.0.0/18` (`associated`). `get-ipam-pool-allocations` potwierdza ciągłe przydzielenie `/22` z `10.64.0.0/12`, natomiast `get-ipam-resource-cidrs` przefiltrowane przez `overlap-status=overlapping` zwraca zero kolidujących korporacyjnych VPC.',
      comparisonTable: {
        title: 'Macierz strategii wtórnych CIDR i adresacji AWS VPC IPv4',
        headers: ['Wybór adresacji', 'Dozwolone z podstawowym 10.0.0.0/8?', 'Routowalne przez TGW / DX?', 'Główny przypadek użycia'],
        rows: [
          ['Ten sam blok RFC 1918 (np. 10.x)', 'Tak (limit 5, rozszerzalny do 50)', 'Tak (jeśli nienakładający się)', 'Rozbudowa wyczerpanych podsieci aplikacyjnego VPC'],
          ['Inny blok RFC 1918 (172.16 / 192.168)', 'Nie (blokowane przez walidację AWS)', 'Nie dotyczy', 'Wymaga przebudowy VPC lub izolacji PrivateLink/NAT'],
          ['RFC 6598 CGNAT (100.64.0.0/10)', 'Tak (wymaga najpierw podstawowego RFC 1918)', 'Tylko bez kolizji; zwykle lokalny SNAT', 'Custom networking podów EKS VPC CNI i tranzyt Private NAT'],
          ['IPv6 ULA / GUA (/56 na VPC)', 'Tak (Dual-stack lub podsieci IPv6-only)', 'Tak (GUA przez Egress-Only IGW / TGW)', 'Nieograniczona skala i eliminacja wyczerpania portów NAT44']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wywołanie `associate-vpc-cidr-block` z `172.20.0.0/16` na VPC `10.64.0.0/20` kończy się błędem `InvalidVpcRange`.',
          causes: [
            'AWS zabrania przypisywania wtórnego CIDR z innego bloku RFC 1918 (`172.16/12` lub `192.168/16`), gdy podstawowy CIDR VPC należy do `10.0.0.0/8`.',
            'Lub tablica routingu VPC zawiera już trasę statyczną/propagowaną równą albo bardziej szczegółową niż proponowany wtórny CIDR.'
          ],
          resolution: [
            'Pobierz wtórny CIDR z tej samej puli IPAM `10.0.0.0/8` lub zastosuj RFC 6598 (`100.64.0.0/10`) dla przestrzeni podów/kontenerów/NAT.',
            'Sprawdź `describe-route-tables` pod kątem kolidujących tras statycznych przed ponowną próbą powiązania.'
          ]
        },
        {
          symptom: 'Pody EKS z adresami `100.64.x.x` nie osiągają lokalnych baz danych po Direct Connect, mimo że węzły robocze (`10.64.x.x`) działają poprawnie.',
          causes: [
            '`AWS_VPC_K8S_CNI_EXTERNALSNAT` ustawiono na `true` bez rozgłaszania `100.64.0.0/10` lokalnie albo TGW/DX nie ma tras powrotnych dla wtórnego CIDR.',
            'Wiele EKS VPC użyło ponownie identycznych wtórnych bloków `100.64.0.0/16`, powodując niejednoznaczność routingu powrotnego na wspólnym hubie.'
          ],
          resolution: [
            'Ustaw `AWS_VPC_K8S_CNI_EXTERNALSNAT=false` (domyślnie), aby węzły wykonywały SNAT ruchu wychodzącego podów do adresów ENI węzłów RFC 1918 dla celów poza VPC/lokalnych.',
            'Utrzymuj `100.64.0.0/16` lokalnie w VPC i wyklucz z propagacji w TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AWS blokuje dodanie `172.16.0.0/16` jako wtórnego CIDR do VPC z podstawowym `10.10.0.0/16`, natomiast zezwala na `100.64.0.0/16`?',
          a: 'AWS egzekwuje reguły partycjonowania adresów między VPC i usługami zarządzanymi, które zabraniają mieszania różnych zakresów RFC 1918 w jednym VPC (`10/8`, `172.16/12`, `192.168/16`), a także blokują `172.31.0.0/16` i `198.19.0.0/16`. Natomiast RFC 6598 (`100.64.0.0/10`) jest jawnie dopuszczony obok istniejącego podstawowego bloku RFC 1918 — stanowiąc standardowy wzorzec dla custom pod networking w EKS i podsieci tranzytowych Private NAT.',
          difficulty: 'Senior'
        },
        {
          q: 'W klastrze AWS EKS z wtórnymi podsieciami `100.64.0.0/16` — co przestanie być możliwe, jeśli utworzysz VPC z `100.64.0.0/16` jako PODSTAWOWYM CIDR na początku?',
          a: 'AWS pozwala dodać RFC 6598 (`100.64.0.0/10`) jako wtórny CIDR do VPC RFC 1918, ale zabrania dodania wtórnego CIDR RFC 1918 do VPC, którego podstawowy CIDR nie pochodzi z RFC 1918 (`100.64.0.0/10` lub przestrzeń publiczna). Nie dołączysz później podsieci węzłów `10.x` i konieczna będzie przebudowa VPC.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób AWS VPC IPAM zapobiega nakładaniu się CIDR pomiędzy setkami autonomicznych zespołów produktowych bez ręcznych arkuszy?',
          a: 'IPAM ustanawia jeden Private Scope zarządzany przez centralne konto sieciowe i udostępnia podpule przez AWS RAM. Wbudowany audyt `overlap-status` stale importuje aktywne CIDR VPC i podsieci ze wszystkich kont Organization, a CloudFormation/Terraform przydzielają programowo nienakładające się bloki przez `ipv4-ipam-pool-id` z wymuszonymi limitami min/max maski.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa dwupoziomowej hierarchii IPAM i walidacja wtórnego przydziału RFC 6598',
        objectives: [
          'Skonfigurować regionalną pulę IPAM z ograniczeniami przydziału `/20`–`/24`.',
          'Zweryfikować zachowanie dozwolonych vs zablokowanych wtórnych CIDR w VPC RFC 1918.'
        ],
        steps: [
          'W koncie piaskownicy AWS utwórz IPAM Private Scope, regionalną pulę `/16` i przydziel spoke VPC `/22`.',
          'Przetestuj (lub zweryfikuj według reguł walidacji) dowiązanie wtórnego bloku `172.16.0.0/24` vs `100.64.0.0/22`.',
          'Sprawdź `describe-vpcs` i `describe-route-tables`, potwierdzając nieusuwalną trasę `local` dla podstawowego i wtórnego CIDR.',
          'Odłącz testowy wtórny CIDR i czysto zwolnij alokację w puli IPAM.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: cloud / cloud-aws-igw-natgw-privatelink
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-igw-natgw-privatelink',
    {
      title: '1:1 публічне зіставлення IGW, розподіл портів NAT Gateway проти Interface/Gateway VPC Endpoints',
      designBrief: 'Порівнюйте безстановий 1:1 EIP-мапінг IGW, ліміти NAT Gateway у 55 тис. портів на призначення (та масштабування до 8 EIP) і Gateway проти Interface VPC Endpoints.',
      overview: 'Розуміння точної межі пересилання між Internet Gateway (IGW), NAT Gateway, Gateway VPC Endpoint та Interface VPC Endpoint запобігає тихим обривам Інтернету, збоям через вичерпання портів NAT і неконтрольованим рахункам за обробку даних NAT. На відміну від класичних периметрових фаєрволів, AWS IGW виконує безстанове зіставлення 1:1 публічної та приватної IP-адреси безпосередньо на AWS Hyperplane, тоді як зональний NAT Gateway запроваджує жорсткий ліміт 55 000 портів на призначення та плату `$0.045/GB`.',
      keyConcepts: [
        {
          term: 'Безстанове зіставлення 1:1 Internet Gateway (IGW)',
          detail: 'IGW — це не віртуальна машина, а горизонтально масштабований край AWS VPC. Інстанс EC2 у публічній підмережі бачить в ОС лише свою приватну IP; IGW переписує приватну IP <-> призначену Public IP / Elastic IP (1:1 NAT) ЛИШЕ якщо інстанс має публічну IP/EIP І його таблиця маршрутизації підмережі веде `0.0.0.0/0 -> igw-...`.'
        },
        {
          term: 'Ліміт розподілу портів NAT Gateway (55 000 з’єднань/призначення)',
          detail: 'Одна Elastic IP на NAT Gateway підтримує до **55 000 одночасних з’єднань до одного IP:порту призначення** (і можна додати до **8 Elastic IP** на один NAT Gateway -> 440 000 з’єднань до одного призначення). Висококонкурентні мікросервіси, що б’ють в один зовнішній API без пулу з’єднань, швидко вичерпують порти й генерують `ErrorPortAllocation` у CloudWatch.'
        },
        {
          term: 'Gateway VPC Endpoints (S3 і DynamoDB)',
          detail: 'Gateway Endpoints додають маршрут за prefix-list (`pl-... -> vpce-...`) безпосередньо в обрані таблиці маршрутизації VPC. Трафік залишається в регіональній мережі AWS з **вартістю $0.00/год та $0.00/GB** — повністю оминаючи NAT Gateways і IGW (примітка: доступний лише всередині VPC, ніколи через TGW/DX/VPN).'
        },
        {
          term: 'Interface VPC Endpoints (AWS PrivateLink)',
          detail: 'Interface Endpoints створюють Elastic Network Interfaces (ENI) всередині ваших підмереж із приватним DNS (`*.execute-api`, `ecr.api`, `secretsmanager`, власні NLB). На відміну від Gateway Endpoints, Interface Endpoints ДОСЯЖНІ через Transit Gateway, Direct Connect і Site-to-Site VPN із погодинною платою за ENI та `$0.01/GB`.'
        }
      ],
      architectureDetails: [
        'Зональна ізоляція відмов для NAT Gateways: NAT Gateway працює в одній Availability Zone. Розміщення одного NAT Gateway в AZ-a і скерування туди приватних таблиць маршрутизації AZ-b/AZ-c додає міжзонну плату (`$0.01/GB` в кожен бік) І перетворює AZ-a на єдину точку відмови. Продуктивні архітектури розгортають по одному NAT Gateway у кожній AZ з окремими таблицями підмереж.',
        'Пастка симетрії зворотного шляху NAT Gateway: розміщення NAT Gateway у підмережі, чия таблиця маршрутизації спрямовує `0.0.0.0/0` на інший NAT Gateway (або не має `igw-...`), миттєво ламає вихідний трафік. Публічні NAT Gateways МУСЯТЬ стояти в публічній підмережі (`0.0.0.0/0 -> igw-...`); Private NAT Gateways (`connectivity-type=private`) не потребують IGW і маршрутизуються через TGW/VGW.',
        'Передумови перед міграцією вихідного трафіку або додаванням VPC Endpoints: перевірте `enableDnsHostnames=true` та `enableDnsSupport=true` у VPC перед увімкненням Private DNS на Interface Endpoints; перевірте S3 Bucket Policies і KMS Key Policies на наявність обмежень `aws:SourceVpce` / `aws:SourceIp` (перехід із NAT Gateway EIP на Gateway Endpoint змінює ідентичність джерела для S3 із публічного EIP на приватний VPC/VPCE!).',
        'Попередження про операційний ризик: додавання Gateway VPC Endpoint до живої таблиці маршрутизації змінює шлях для ВСІХ сесій S3/DynamoDB в асоційованих підмережах — якщо політика бакета S3 дозволяє лише публічний Elastic IP NAT Gateway (`aws:SourceIp`), трафік миттєво отримає `403 AccessDenied` через Gateway Endpoint, доки не буде дозволено `aws:SourceVpce` чи `aws:SourceVpc`.',
        'Детермінована процедура відкату: (1) якщо виклики S3/AWS API падають після прив’язки Endpoint або Endpoint Policy, відв’яжіть ID таблиці маршрутизації VPC від Gateway Endpoint (`modify-vpc-endpoint --remove-route-table-ids`) або вимкніть `private-dns-enabled` на Interface Endpoint (`modify-vpc-endpoint --no-private-dns-enabled`); (2) переконайтеся, що `0.0.0.0/0 -> nat-...` працює чисто, і очистіть кеші DNS.'
      ],
      cliTitles: [
        'Масштабування вторинних EIP NAT Gateway і прив’язка S3 Gateway / Interface Endpoints',
        'Діагностика помилок виділення портів NAT і пріоритету маршрутів (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `describe-route-tables` для `$PRIV_RTB_AZA` показує `pl-63a5400a -> vpce-...` (`active`) для S3 поруч із `0.0.0.0/0 -> nat-...` (`active`) в AZ-a. CloudWatch `ErrorPortAllocation` повертає `Sum: 0` після розширення NAT Gateway другим Elastic IP (`associate-nat-gateway-address`), подвоюючи місткість портів на одне призначення з 55 000 до 110 000.',
      comparisonTable: {
        title: 'Порівняння примітивів виходу в Інтернет та сервіси AWS',
        headers: ['Компонент', 'Досяжність з on-prem?', 'Обмеження пропускної здатності / портів', 'Модель вартості та головна пастка'],
        rows: [
          ['Internet Gateway (IGW)', 'Ні (лише публічні підмережі VPC)', 'Горизонтальне масштабування; без ліміту портів NAT', 'Безкоштовно; інстанс МУСИТЬ мати Public IP/EIP + `0.0.0.0/0 -> igw`'],
          ['NAT Gateway (Public)', 'Лише через TGW / Central Egress VPC', '55 тис. з’єднань/призначення/EIP (макс. 8 EIP); до 100 Gbps', 'Погодинно + `$0.045/GB`; домен відмови однієї AZ'],
          ['Gateway Endpoint (S3/DDB)', 'Ні (лише локально у VPC)', 'Без обмеження смуги/портів; магістраль AWS', '`$0/год` та `$0/GB`; ламає правила бакета за публічним `aws:SourceIp`'],
          ['Interface Endpoint (PrivateLink)', 'Так (через TGW / DX / VPN)', 'До 100 Gbps burst на ENI в AZ', 'Погодинно/AZ + `$0.01/GB`; потребує Private DNS + SG порт 443']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Мікросервіси в приватних підмережах періодично зазнають таймаутів вихідних HTTPS-запитів до одного зовнішнього платіжного API, тоді як інші зовнішні напрямки працюють стабільно.',
          causes: [
            'Помилка `ErrorPortAllocation` на NAT Gateway вичерпала ліміт 55 000 одночасних з’єднань до єдиного IP:порту призначення.',
            'Застосунок допускає витік сокетів HTTP keepalive/TIME_WAIT або не використовує connection pooling.'
          ],
          resolution: [
            'Перевірте метрики CloudWatch `AWS/NATGateway`: `ErrorPortAllocation` та `ConnectionAttemptCount`.',
            'Додайте до 8 Elastic IP на NAT Gateway (`associate-nat-gateway-address`) або розгорніть позональні NAT Gateways і HTTP connection pooling.'
          ]
        },
        {
          symptom: 'Після додавання S3 Gateway VPC Endpoint до приватних таблиць маршрутизації завдання ECS/EC2 раптово отримують `403 AccessDenied` від S3.',
          causes: [
            'Політика цільового S3 бакета дозволяла лише публічний Elastic IP NAT Gateway через `aws:SourceIp`, який більше не збігається після переходу трафіку на приватний Gateway Endpoint.',
            'Або сам Gateway Endpoint Policy не містить дозволу `s3:GetObject` / `s3:PutObject` для цього бакета.'
          ],
          resolution: [
            'Оновіть S3 Bucket Policy, щоб дозволити `aws:SourceVpce` або `aws:SourceVpc` замість залежності лише від публічних EIP NAT.',
            'Для негайного відновлення тимчасово вилучіть ID приватної таблиці маршрутизації з Gateway Endpoint (`modify-vpc-endpoint`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інстанс EC2 у публічній підмережі (`0.0.0.0/0 -> igw-...`) із відкритими Security Groups і NACL може взагалі не мати виходу в Інтернет?',
          a: 'AWS Internet Gateway виконує безстановий 1:1 NAT лише тоді, коли ENI має призначену Public IPv4-адресу або Elastic IP. Якщо інстанс запущено в публічній підмережі без `AssociatePublicIpAddress=true` (і без EIP), IGW відкидає вихідні пакети з його приватної RFC 1918 адреси через відсутність публічного зіставлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому локальні сервери через Direct Connect не можуть використовувати S3 Gateway VPC Endpoint у підключеному Hub VPC і як це вирішити?',
          a: 'Gateway VPC Endpoints додають маршрути prefix-list лише в локальні таблиці маршрутизації VPC і не можуть анонсуватися чи використовуватися ззовні VPC (DX, VPN, TGW). Щоб звертатися до S3 приватно з on-prem через Direct Connect/VPN, розгорніть **AWS PrivateLink Interface Endpoint для S3** у Hub/Shared-Services VPC (`com.amazonaws.<region>.s3`) із Private DNS або приватними DNS-іменами ендпоінта.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аналіз лімітів портів NAT Gateway і маршрутизації S3 Gateway Endpoint',
        objectives: [
          'Перевірити пріоритет маршруту prefix-list S3 Gateway Endpoint над `0.0.0.0/0 -> nat`.',
          'Опитати метрики вичерпання портів NAT Gateway у CloudWatch і прив’язку вторинних EIP.'
        ],
        steps: [
          'У тестовому VPC із публічною та приватною підмережами розгорніть NAT Gateway в AZ-a та перевірте `0.0.0.0/0 -> igw` на публічній підмережі.',
          'Прив’яжіть S3 Gateway VPC Endpoint до приватної таблиці маршрутизації й переконайтеся, що маршрут `pl-...` з’являється автоматично.',
          'Перегляньте `ErrorPortAllocation` і `PacketsDropCount` у CloudWatch та задокументуйте перевірку політики бакета `aws:SourceIp` проти `aws:SourceVpce`.'
        ]
      }
    },
    {
      title: 'Mapowanie publiczne 1:1 w IGW, alokacja portów NAT Gateway vs Interface/Gateway VPC Endpoints',
      designBrief: 'Porównaj bezstanowe mapowanie 1:1 EIP w IGW, limity NAT Gateway wynoszące 55 tys. portów na cel (i skalowanie do 8 EIP) oraz Gateway vs Interface VPC Endpoints.',
      overview: 'Zrozumienie dokładnej granicy przekazywania między Internet Gateway (IGW), NAT Gateway, Gateway VPC Endpoint oraz Interface VPC Endpoint zapobiega cichym zanikom Internetu, awariom wyczerpania portów NAT i nadmiernym rachunkom za transfer danych NAT. W odróżnieniu od klasycznych zapór brzegowych, AWS IGW wykonuje bezstanowe mapowanie 1:1 adresu publicznego i prywatnego bezpośrednio na AWS Hyperplane, podczas gdy strefowy NAT Gateway wprowadza twardy limit 55 000 portów na cel oraz opłatę `$0.045/GB`.',
      keyConcepts: [
        {
          term: 'Bezstanowe mapowanie 1:1 Internet Gateway (IGW)',
          detail: 'IGW nie jest maszyną wirtualną — skaluje się horyzontalnie na brzegu AWS VPC. Instancja EC2 w podsieci publicznej widzi w systemie wyłącznie swój prywatny adres IP; IGW przepisuje prywatne IP <-> przypisane Public IP / Elastic IP (1:1 NAT) TYLKO wtedy, gdy instancja ma publiczne IP/EIP ORAZ tablica routingu jej podsieci wskazuje `0.0.0.0/0 -> igw-...`.'
        },
        {
          term: 'Limit alokacji portów NAT Gateway (55 000 połączeń/cel)',
          detail: 'Pojedynczy adres Elastic IP na NAT Gateway obsługuje do **55 000 jednoczesnych połączeń do jednego docelowego IP:portu** (można przypisać do **8 Elastic IP** na jeden NAT Gateway -> 440 000 połączeń do jednego celu). Intensywne mikroserwisy wywołujące jeden zewnętrzny API bez puli połączeń szybko wyczerpują porty i generują `ErrorPortAllocation` w CloudWatch.'
        },
        {
          term: 'Gateway VPC Endpoints (S3 i DynamoDB)',
          detail: 'Gateway Endpoints wstrzykują trasę prefix-list (`pl-... -> vpce-...`) bezpośrednio do wybranych tablic routingu VPC. Ruch pozostaje w regionalnej sieci AWS przy **koszcie $0.00/h oraz $0.00/GB** — całkowicie omijając NAT Gateways i IGW (uwaga: dostępne wyłącznie w obrębie VPC, nigdy przez TGW/DX/VPN).'
        },
        {
          term: 'Interface VPC Endpoints (AWS PrivateLink)',
          detail: 'Interface Endpoints tworzą interfejsy ENI wewnątrz podsieci z prywatnymi rekordami DNS (`*.execute-api`, `ecr.api`, `secretsmanager`, własne NLB). W przeciwieństwie do Gateway Endpoints, Interface Endpoints SĄ osiągalne przez Transit Gateway, Direct Connect oraz Site-to-Site VPN za opłatą godzinową ENI plus `$0.01/GB`.'
        }
      ],
      architectureDetails: [
        'Strefowa izolacja awarii dla NAT Gateways: NAT Gateway rezyduje w pojedynczej Availability Zone. Umieszczenie jednego NAT Gateway w AZ-a i skierowanie do niego prywatnych tablic routingu AZ-b/AZ-c nalicza opłaty między-AZ (`$0.01/GB` w każdą stronę) ORAZ czyni AZ-a pojedynczym punktem awarii. Produkcja wdraża osobny NAT Gateway na każdą AZ z lokalnymi tablicami podsieci.',
        'Pułapka symetrii ścieżki powrotnej NAT Gateway: umieszczenie NAT Gateway w podsieci, której tablica routingu kieruje `0.0.0.0/0` do innego NAT Gateway (lub nie ma `igw-...`), natychmiast zrywa ruch wychodzący. Publiczne NAT Gateways MUSZĄ stać w podsieci publicznej (`0.0.0.0/0 -> igw-...`); Private NAT Gateways (`connectivity-type=private`) nie wymagają IGW i kierują ruch przez TGW/VGW.',
        'Warunki wstępne przed migracją ruchu wychodzącego lub dodaniem VPC Endpoints: sprawdź `enableDnsHostnames=true` i `enableDnsSupport=true` na VPC przed włączeniem Private DNS na Interface Endpoints; przejrzyj S3 Bucket Policies oraz KMS Key Policies pod kątem `aws:SourceVpce` / `aws:SourceIp` (przełączenie z EIP NAT Gateway na Gateway Endpoint zmienia tożsamość źródła widoczną dla S3 z publicznego EIP na prywatne VPC/VPCE!).',
        'Ostrzeżenie o ryzyku operacyjnym: dodanie Gateway VPC Endpoint do aktywnej tablicy routingu zmienia trasę dla WSZYSTKICH sesji S3/DynamoDB w powiązanych podsieciach — jeśli polityka koszyka S3 dopuszcza jedynie publiczny Elastic IP NAT Gateway (`aws:SourceIp`), ruch natychmiast otrzyma `403 AccessDenied` przez Gateway Endpoint aż do dodania `aws:SourceVpce` lub `aws:SourceVpc`.',
        'Deterministyczna procedura rollbacku: (1) jeśli wywołania S3/AWS API zawodzą po przypisaniu Endpointu lub Endpoint Policy, odłącz ID tablicy routingu VPC od Gateway Endpoint (`modify-vpc-endpoint --remove-route-table-ids`) lub wyłącz `private-dns-enabled` na Interface Endpoint (`modify-vpc-endpoint --no-private-dns-enabled`); (2) upewnij się, że `0.0.0.0/0 -> nat-...` działa poprawnie i wyczyść pamięci podręczne DNS.'
      ],
      cliTitles: [
        'Skalowanie wtórnych EIP NAT Gateway oraz podpięcie S3 Gateway / Interface Endpoints',
        'Diagnostyka błędów alokacji portów NAT i kolejności tras (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `describe-route-tables` dla `$PRIV_RTB_AZA` wykazuje `pl-63a5400a -> vpce-...` (`active`) dla S3 obok `0.0.0.0/0 -> nat-...` (`active`) w AZ-a. CloudWatch `ErrorPortAllocation` zwraca `Sum: 0` po rozszerzeniu NAT Gateway drugim Elastic IP (`associate-nat-gateway-address`), podwajając pojemność portów na jeden cel z 55 000 do 110 000.',
      comparisonTable: {
        title: 'Porównanie prymitywów ruchu wychodzącego i dostępu do usług w AWS',
        headers: ['Komponent', 'Dostępny z on-prem?', 'Limit przepustowości / portów', 'Model kosztów i główna pułapka'],
        rows: [
          ['Internet Gateway (IGW)', 'Nie (tylko podsieci publiczne VPC)', 'Skalowany horyzontalnie; bez limitu portów NAT', 'Darmowy; instancja MUSI mieć Public IP/EIP + `0.0.0.0/0 -> igw`'],
          ['NAT Gateway (Public)', 'Wyłącznie przez TGW / Central Egress VPC', '55 tys. połączeń/cel/EIP (maks. 8 EIP); do 100 Gbps', 'Godzinowo + `$0.045/GB`; domena awarii jednej AZ'],
          ['Gateway Endpoint (S3/DDB)', 'Nie (tylko lokalnie w VPC)', 'Brak limitu pasma/portów; szkielet AWS', '`$0/h` i `$0/GB`; psuje reguły koszyków oparte o publiczne `aws:SourceIp`'],
          ['Interface Endpoint (PrivateLink)', 'Tak (przez TGW / DX / VPN)', 'Do 100 Gbps burst na ENI w AZ', 'Godzinowo/AZ + `$0.01/GB`; wymaga Private DNS + SG port 443']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Mikroserwisy w podsieciach prywatnych okresowo doświadczają timeoutów wychodzących połączeń HTTPS do jednego zewnętrznego API płatniczego, podczas gdy inne cele internetowe działają normalnie.',
          causes: [
            'Błąd `ErrorPortAllocation` w NAT Gateway wyczerpał limit 55 000 jednoczesnych połączeń do pojedynczego docelowego IP:portu.',
            'Aplikacja gubi gniazda HTTP keepalive/TIME_WAIT lub wyłączyła pulę połączeń (connection pooling).'
          ],
          resolution: [
            'Sprawdź metryki CloudWatch `AWS/NATGateway`: `ErrorPortAllocation` oraz `ConnectionAttemptCount`.',
            'Przypisz do 8 adresów Elastic IP do NAT Gateway (`associate-nat-gateway-address`) lub wdróż strefowe NAT Gateways oraz pulę połączeń HTTP.'
          ]
        },
        {
          symptom: 'Po dodaniu S3 Gateway VPC Endpoint do prywatnych tablic routingu zadania ECS/EC2 nagle otrzymują `403 AccessDenied` z S3.',
          causes: [
            'Polityka docelowego koszyka S3 zezwalała tylko na publiczny Elastic IP NAT Gateway przez `aws:SourceIp`, który przestaje pasować po przejściu ruchu na prywatny Gateway Endpoint.',
            'Lub sama Gateway Endpoint Policy pomija `s3:GetObject` / `s3:PutObject` dla tego koszyka.'
          ],
          resolution: [
            'Zaktualizuj S3 Bucket Policy, dopuszczając `aws:SourceVpce` lub `aws:SourceVpc` zamiast polegać wyłącznie na publicznych EIP NAT.',
            'Dla szybkiego obejścia tymczasowo usuń ID prywatnej tablicy routingu z Gateway Endpoint (`modify-vpc-endpoint`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego instancja EC2 w podsieci publicznej (`0.0.0.0/0 -> igw-...`) z otwartymi Security Groups i NACL może nadal nie mieć wyjścia do Internetu?',
          a: 'AWS Internet Gateway wykonuje bezstanowy NAT 1:1 wyłącznie wtedy, gdy ENI posiada przypisany adres Public IPv4 lub Elastic IP. Jeśli instancja uruchomiona w podsieci publicznej nie ma `AssociatePublicIpAddress=true` (ani EIP), IGW odrzuca pakiety wychodzące z jej prywatnego adresu RFC 1918 z braku publicznego mapowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego serwery lokalne po Direct Connect nie mogą użyć S3 Gateway VPC Endpoint w podpiętym Hub VPC i jak to rozwiązać?',
          a: 'Gateway VPC Endpoints wstrzykują trasy prefix-list wyłącznie do lokalnych tablic routingu VPC i nie mogą być ogłaszane ani używane spoza VPC (DX, VPN, TGW). Aby łączyć się z S3 prywatnie z on-premises przez Direct Connect/VPN, wdróż **AWS PrivateLink Interface Endpoint dla S3** w Hub/Shared-Services VPC (`com.amazonaws.<region>.s3`) z Private DNS lub prywatnymi nazwami DNS endpointu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: korelacja limitów portów NAT Gateway i weryfikacja routingu S3 Gateway Endpoint',
        objectives: [
          'Sprawdzić pierwszeństwo trasy prefix-list S3 Gateway Endpoint nad `0.0.0.0/0 -> nat`.',
          'Odpytać metryki wyczerpania portów NAT Gateway w CloudWatch i dowiązanie wtórnego EIP.'
        ],
        steps: [
          'W piaskownicy VPC z podsieciami publiczną i prywatną wdróż NAT Gateway w AZ-a i zweryfikuj `0.0.0.0/0 -> igw` w podsieci publicznej.',
          'Przypisz S3 Gateway VPC Endpoint do prywatnej tablicy routingu i potwierdź automatyczne pojawienie się trasy `pl-...`.',
          'Przejrzyj `ErrorPortAllocation` i `PacketsDropCount` w CloudWatch oraz udokumentuj weryfikację polityki koszyka `aws:SourceIp` vs `aws:SourceVpce`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: cloud / cloud-aws-tgw-rt-propagation
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-tgw-rt-propagation',
    {
      title: 'Таблиці маршрутизації AWS Transit Gateway: Association проти Propagation, маршрути Blackhole і RAM Sharing',
      designBrief: 'Забезпечуйте сувору мультитенантну сегментацію доменів Transit Gateway через розмежування Association і Propagation, явні маршрути blackhole та спільний доступ AWS RAM.',
      overview: 'AWS Transit Gateway (TGW) з єдиною стандартною таблицею маршрутизації перетворює всі підключені VPC на плоску мережу «кожен до кожного». Корпоративні посадкові зони вимикають `default-route-table-association` та `default-route-table-propagation`, будуючи ізольовані таблиці TGW (`Prod`, `NonProd`, `SharedServices`, `Inspection`) на базі явних **Associations** (де входять пакети), вибіркових **Propagations** (які префікси вивчаються), статичних запобіжників **Blackhole** і міжакаунтного спільного доступу **AWS Resource Access Manager (RAM)**.',
      keyConcepts: [
        {
          term: 'Association (пошук на вході) проти Propagation (анонс префікса)',
          detail: 'Кожне підключення TGW може бути **асоційоване** ЩОНАЙБІЛЬШЕ З ОДНІЄЮ таблицею маршрутизації TGW — це визначає, яка таблиця шукає маршрут, коли пакети заходять із цього VPC/VPN/DX. Натомість підключення може **поширювати (propagate)** свої CIDR/BGP-префікси у НУЛЬ, ОДНУ або БАГАТО таблиць TGW.'
        },
        {
          term: 'Статичні маршрути Blackhole для ізоляції тенантів',
          detail: 'Навіть якщо таблиця spoke VPC або BGP-сусід випадково поширить агрегат чи несанкціонований префікс, додавання статичного маршруту `blackhole` (наприклад, `10.90.0.0/16 -> blackhole` у таблиці `NonProd` або на супермережі) детерміновано відкидає міжсередовищні витоки на площині пересилання TGW.'
        },
        {
          term: 'Розділення таблиці підмережі VPC і таблиці маршрутизації TGW',
          detail: 'Пам’ятайте про два незалежні пошуки: (1) усередині таблиці підмережі Spoke VPC RFC 1918 (`10.0.0.0/8`) має вказувати на `tgw-...`, І (2) усередині таблиці TGW зворотний трафік повинен мати поширений або статичний маршрут назад до Spoke Attachment. Обидва рівні мають збігатися для двобічного потоку.'
        },
        {
          term: 'Міжакаунтний спільний доступ AWS RAM і підтвердження підключень',
          detail: 'Центральний акаунт Network ділиться TGW через AWS Resource Access Manager (`ram`) з OU організації. Акаунти spoke створюють свої підключення VPC до спільного TGW; якщо не ввімкнено `AutoAcceptSharedAttachments=enable`, центральний акаунт мусить явно прийняти кожне підключення перед асоціацією з сегментованою таблицею TGW.'
        }
      ],
      architectureDetails: [
        'Шаблон сегментації (Hub-and-Shared-Services без інспекції проти інспекції): асоціюйте `Prod-Spokes` з `RT-Prod`, `NonProd-Spokes` із `RT-NonProd` та `Shared-Services` (DNS/AD) із `RT-Shared`. Поширюйте ЛИШЕ `Shared-Services` + `DX-Gateway` у `RT-Prod` і `RT-NonProd`, тоді як у `RT-Shared` поширюйте `Prod` + `NonProd` + `DX`. Результат: `Prod` і `NonProd` бачать `Shared-Services` та On-Prem, але `Prod <-> NonProd` повністю ізольовані.',
        'Розміщення підмереж підключення TGW у різних акаунтах та симетрія AZ: TGW створює ENI в ОДНІЙ підмережі кожної обраної Availability Zone у Spoke VPC (виділені підмережі `/28` для TGW). Навіть якщо зараз навантажень в AZ-c немає, пропуск AZ-c при підключенні спричинить міжзонні стрибки TGW або чорні діри при появі навантажень в AZ-c.',
        'Передумови перед зміною асоціацій чи поширень TGW: вимкніть `DefaultRouteTableAssociation` і `DefaultRouteTablePropagation` під час створення TGW (або вручну відв’яжіть підключення від стандартної таблиці до міграції); перевірте політику `AutoAcceptSharedAttachments`; проаудуйте перекриття spoke CIDR перед увімкненням поширення у будь-яку спільну таблицю.',
        'Попередження про операційний ризик: увімкнення поширення нового M&A VPC із дублікатом CIDR у спільну таблицю маршрутизації TGW тихо створює чорну діру або перехоплює наявні продуктивні маршрути; крім того, переприв’язка асоційованої таблиці TGW на активному підключенні короткочасно скидає транзитні пакети до завершення стану `associated`.',
        'Детермінована процедура відкату: (1) зніміть знімок поточних асоціацій, поширень та статичних/blackhole маршрутів (`get-transit-gateway-route-table-associations`, `search-transit-gateway-routes`); (2) якщо перемикання порушує зв’язність чи відкриває витік між тенантами, негайно додайте специфічний запобіжник `create-transit-gateway-route --blackhole` або поверніть попередню прив’язку `associate-transit-gateway-route-table` і перевірте через `search-transit-gateway-routes`.'
      ],
      cliTitles: [
        'Створення ізольованих таблиць TGW, вимкнення дефолтних і додавання запобіжника Blackhole',
        'Аудит асоціацій, поширень і пошук за найдовшим префіксом у TGW (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `get-transit-gateway-route-table-associations` підтверджує асоціацію `$PROD_SPOKE_ATT_ID` виключно з `$RT_PROD_ID`. `search-transit-gateway-routes` у `$RT_NONPROD_ID` для `10.64.12.5/32` знаходить `DestinationCidrBlock: 10.64.0.0/14, Type: static, State: blackhole`, доводячи детерміновану L3-ізоляцію між доменами Prod і NonProd.',
      comparisonTable: {
        title: 'Примітиви маршрутизації та поведінка ізоляції AWS Transit Gateway',
        headers: ['Механізм TGW', 'Кратність на підключення', 'Напрямок / ефект пересилання', 'Операційна пастка'],
        rows: [
          ['Route Table Association', 'Макс. 1 на підключення', 'Обирає таблицю TGW на вході У TGW', 'Забута відв’язка від Default RT залишає плоский доступ'],
          ['Route Table Propagation', 'Від 0 до N таблиць на підключення', 'Встановлює CIDR/BGP підключення у цільові таблиці', 'Поширення в хибну таблицю дає тихий асиметричний обхід'],
          ['Static Blackhole Route', 'На CIDR призначення в таблиці TGW', 'Явно відкидає збіжні пакети при пошуку TGW', 'Чисто перекриває ширші агрегатні маршрути (`0.0.0.0/0`)'],
          ['AWS RAM Sharing', 'Рівень Org / OU / Account', 'Дозволяє spoke-акаунтам підключатися до центрального TGW', 'Spokes не можуть правити центральні таблиці TGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Shared-Services (`10.100.0.0/16`) отримує TCP SYN від щойно підключеного Prod Spoke (`10.65.4.0/22`), але Prod Spoke ніколи не отримує SYN-ACK.',
          causes: [
            'Підключення Prod Spoke було асоційовано з `RT-Prod` (де є поширення `Shared-Services`), але забули ввімкнути поширення З Prod Spoke У `RT-Shared`.',
            'Або таблиця підмережі Shared-Services VPC спрямовує `10.0.0.0/8` у локальний NAT/піринг замість `tgw-...`.'
          ],
          resolution: [
            'Виконайте `search-transit-gateway-routes` у `RT-Shared` для `10.65.4.5/32`; увімкніть поширення `$PROD_SPOKE_ATT_ID` у `$RT_SHARED_ID`.',
            'Перевірте `describe-route-tables` у Shared-Services VPC, щоб `10.0.0.0/8 -> tgw-...` був присутній і активний.'
          ]
        },
        {
          symptom: 'Spoke-акаунт створив TGW VPC підключення через AWS RAM, проте трафік не йде, бо підключення застрягло в `pendingAcceptance`.',
          causes: [
            'Параметр `AutoAcceptSharedAttachments` вимкнено на TGW у центральному акаунті Network.',
            'Конвеєр автоматичного прийняття EventBridge / Terraform завершився з помилкою чи не мав прав IAM.'
          ],
          resolution: [
            'Виконайте `aws ec2 accept-transit-gateway-vpc-attachment` у центральному акаунті Network.',
            'Одразу асоціюйте та поширте прийняте підключення до його цільової таблиці TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо щойно підключений spoke VPC досягає центрального DNS (`10.100.0.10`) ЛИШЕ в один бік (DNS-запити видно в дампі на DNS-сервері), чому зворотний трафік губиться на Transit Gateway?',
          a: 'У TGW **Association** керує вихідним пошуком зі spoke (`RT-Prod` знає `10.100.0.0/16 -> SharedServices-Att`), тоді як **Propagation** керує зворотною досяжністю в асоційованій таблиці призначення (`RT-Shared`). Якщо ви асоціювали новий spoke з `RT-Prod` і поширили `SharedServices` у `RT-Prod`, але забули поширити новий spoke CIDR у `RT-Shared`, DNS-відповідь входить у `RT-Shared` і скидається через відсутність зворотного маршруту.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні проєкти TGW додають явні маршрути `blackhole` для супермереж RFC 1918, навіть коли в `RT-NonProd` немає поширень `Prod`?',
          a: 'Глибокоешелонований захист: якщо згодом інженер додасть маршрут за замовчуванням (`0.0.0.0/0 -> Inspection/Egress`) у `RT-NonProd` або підключить Direct Connect Gateway, що анонсує `10.0.0.0/8` з on-prem, пакети non-prod до непоширеного CIDR `Prod` збіглися б із `0.0.0.0/0` чи `10.0.0.0/8` і зайво петляли б. Конкретні маршрути `blackhole` детерміновано відкидають міжтенантний трафік на вході TGW.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: матриця сегментації Transit Gateway із запобіжником Blackhole',
        objectives: [
          'Побудувати окремі таблиці `RT-Prod`, `RT-NonProd` і `RT-Shared` із вимкненими дефолтами.',
          'Перевірити двобічну досяжність до `Shared` і детерміноване скидання `blackhole` між `Prod` і `NonProd`.'
        ],
        steps: [
          'Створіть TGW із `DefaultRouteTableAssociation=disable` і `DefaultRouteTablePropagation=disable` у тестовому акаунті (або на проєктній схемі).',
          'Асоціюйте `Spoke-Prod`, `Spoke-NonProd` та `Spoke-Shared` зі своїми таблицями й налаштуйте асиметричні поширення виключно через `RT-Shared`.',
          'Додайте маршрути `blackhole` у `RT-Prod` для CIDR `NonProd` і навпаки, після чого перевірте через `search-transit-gateway-routes` та VPC Reachability Analyzer.'
        ]
      }
    },
    {
      title: 'Tablice routingu AWS Transit Gateway: Association vs Propagation, trasy Blackhole i AWS RAM Sharing',
      designBrief: 'Wymuszaj ścisłą wielodostępową segmentację domen Transit Gateway przez rozdzielenie Association i Propagation, jawne trasy blackhole oraz współdzielenie AWS RAM.',
      overview: 'AWS Transit Gateway (TGW) z pojedynczą domyślną tablicą routingu zmienia wszystkie podpięte VPC w płaską sieć każdy-z-każdym. Korporacyjne strefy lądowania wyłączają `default-route-table-association` oraz `default-route-table-propagation`, projektując odizolowane tablice TGW (`Prod`, `NonProd`, `SharedServices`, `Inspection`) sterowane przez jawne **Associations** (gdzie trafiają pakiety na wejściu), selektywne **Propagations** (które prefiksy są rozgłaszane), statyczne zabezpieczenia **Blackhole** oraz międzykontowe współdzielenie **AWS Resource Access Manager (RAM)**.',
      keyConcepts: [
        {
          term: 'Association (przeszukanie na wejściu) vs Propagation (rozgłoszenie prefiksów)',
          detail: 'Każde przyłącze TGW może być **powiązane (associated)** z CO NAJWYŻEJ JEDNĄ tablicą routingu TGW — decyduje to, która tablica sprawdza trasę przy wejściu pakietu z tego VPC/VPN/DX. Natomiast przyłącze może **propagować (propagate)** swoje prefiksy CIDR/BGP do ZERA, JEDNEJ lub WIELU tablic TGW.'
        },
        {
          term: 'Statyczne trasy Blackhole dla izolacji najemców',
          detail: 'Nawet jeśli tablica spoke VPC lub sąsiad BGP przypadkiem rozgłosi agregat bądź nieuprawniony prefiks, dodanie statycznej trasy `blackhole` (np. `10.90.0.0/16 -> blackhole` w tablicy `NonProd` lub na supernetach) deterministycznie odrzuca wycieki międzyśrodowiskowe bezpośrednio w płaszczyźnie przekazywania TGW.'
        },
        {
          term: 'Rozdzielenie tablicy podsieci VPC i tablicy routingu TGW',
          detail: 'Pamiętaj o dwóch niezależnych przeszukaniach: (1) wewnątrz tablicy podsieci Spoke VPC zakres RFC 1918 (`10.0.0.0/8`) musi wskazywać `tgw-...`, ORAZ (2) wewnątrz tablicy TGW ruch powrotny musi mieć propagowaną lub statyczną trasę do Spoke Attachment. Oba elementy muszą być spójne.'
        },
        {
          term: 'Międzykontowe współdzielenie AWS RAM i akceptacja przyłączy',
          detail: 'Centralne konto Network udostępnia TGW przez AWS Resource Access Manager (`ram`) jednostkom OU w Organization. Konta spoke tworzą przyłącza VPC do współdzielonego TGW; o ile nie ustawiono `AutoAcceptSharedAttachments=enable`, konto Network musi jawnie zaakceptować każde przyłącze przed powiązaniem z odizolowaną tablicą TGW.'
        }
      ],
      architectureDetails: [
        'Wzorzec segmentacji (Hub-and-Shared-Services bez inspekcji vs z inspekcją): powiąż `Prod-Spokes` z `RT-Prod`, `NonProd-Spokes` z `RT-NonProd`, a `Shared-Services` (DNS/AD) z `RT-Shared`. Propaguj WYŁĄCZNIE `Shared-Services` + `DX-Gateway` do `RT-Prod` i `RT-NonProd`, natomiast do `RT-Shared` propaguj `Prod` + `NonProd` + `DX`. Efekt: `Prod` i `NonProd` osiągają `Shared-Services` i On-Prem, lecz `Prod <-> NonProd` pozostają w pełni odizolowane.',
        'Umiejscowienie podsieci przyłącza TGW między kontami i symetria AZ: TGW tworzy ENI w JEDNEJ podsieci w każdej wybranej Availability Zone w Spoke VPC (dedykowane podsieci `/28` dla TGW). Nawet jeśli w AZ-c nie ma jeszcze obciążeń, pominięcie AZ-c podczas podpinania wywoła skoki między-AZ lub czarne dziury przy późniejszym uruchomieniu zasobów w AZ-c.',
        'Warunki wstępne przed zmianą asocjacji lub propagacji TGW: wyłącz `DefaultRouteTableAssociation` i `DefaultRouteTablePropagation` przy tworzeniu TGW (albo ręcznie odłącz przyłącza od tablicy domyślnej przed migracją); zweryfikuj politykę `AutoAcceptSharedAttachments`; sprawdź nakładanie się CIDR spoke przed włączeniem propagacji do jakiejkolwiek tablicy wspólnej.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie propagacji nowego M&A VPC z duplikatem CIDR do wspólnej tablicy routingu TGW po cichu tworzy czarną dziurę lub przechwytuje istniejące trasy produkcyjne; ponadto zmiana powiązanej tablicy TGW na aktywnym przyłączu chwilowo zrywa ruch tranzytowy do momentu osiągnięcia stanu `associated`.',
        'Deterministyczna procedura rollbacku: (1) wykonaj migawkę obecnych asocjacji, propagacji oraz tras statycznych/blackhole (`get-transit-gateway-route-table-associations`, `search-transit-gateway-routes`); (2) jeśli przełączenie zrywa łączność lub otwiera wyciek między najemcami, natychmiast dodaj szczegółową trasę `create-transit-gateway-route --blackhole` albo przywróć poprzednie powiązanie `associate-transit-gateway-route-table` i zweryfikuj przez `search-transit-gateway-routes`.'
      ],
      cliTitles: [
        'Utworzenie odizolowanych tablic TGW, wyłączenie domyślnych i wymuszenie Blackhole',
        'Audyt asocjacji, propagacji i wyszukiwania najdłuższego prefiksu TGW (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `get-transit-gateway-route-table-associations` potwierdza powiązanie `$PROD_SPOKE_ATT_ID` wyłącznie z `$RT_PROD_ID`. `search-transit-gateway-routes` w `$RT_NONPROD_ID` dla `10.64.12.5/32` dopasowuje `DestinationCidrBlock: 10.64.0.0/14, Type: static, State: blackhole`, dowodząc deterministycznej izolacji L3 między domenami Prod i NonProd.',
      comparisonTable: {
        title: 'Prymitywy routingu i zachowanie izolacji AWS Transit Gateway',
        headers: ['Mechanizm TGW', 'Krotność na przyłącze', 'Kierunek / efekt przekazywania', 'Pułapka operacyjna'],
        rows: [
          ['Route Table Association', 'Maks. 1 na przyłącze', 'Wybiera tablicę TGW przy wejściu DO TGW', 'Brak odpięcia od Default RT zostawia płaski dostęp'],
          ['Route Table Propagation', '0 do N tablic na przyłącze', 'Instaluje CIDR/BGP przyłącza w tablicach docelowych', 'Propagacja do złej tablicy powoduje ciche obejście asymetryczne'],
          ['Static Blackhole Route', 'Na docelowy CIDR w tablicy TGW', 'Jawnie odrzuca pasujące pakiety przy przeszukaniu TGW', 'Czysto nadpisuje szersze trasy agregatowe (`0.0.0.0/0`)'],
          ['AWS RAM Sharing', 'Poziom Org / OU / Account', 'Umożliwia kontom spoke podpinanie VPC do centralnego TGW', 'Spokes nie mogą edytować centralnych tablic TGW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Shared-Services (`10.100.0.0/16`) odbiera TCP SYN z nowo podpiętego Prod Spoke (`10.65.4.0/22`), lecz Prod Spoke nigdy nie otrzymuje SYN-ACK.',
          causes: [
            'Przyłącze Prod Spoke zostało powiązane z `RT-Prod` (gdzie propaguje się `Shared-Services`), ale pominięto propagację Z Prod Spoke DO `RT-Shared`.',
            'Lub tablica podsieci Shared-Services VPC kieruje `10.0.0.0/8` do lokalnego NAT/peeringu zamiast `tgw-...`.'
          ],
          resolution: [
            'Wykonaj `search-transit-gateway-routes` na `RT-Shared` dla `10.65.4.5/32`; włącz propagację `$PROD_SPOKE_ATT_ID` do `$RT_SHARED_ID`.',
            'Sprawdź `describe-route-tables` w Shared-Services VPC, aby upewnić się, że `10.0.0.0/8 -> tgw-...` jest aktywne.'
          ]
        },
        {
          symptom: 'Konto spoke utworzyło przyłącze TGW VPC przez AWS RAM, lecz ruch stoi, bo przyłącze utknęło w `pendingAcceptance`.',
          causes: [
            'Opcja `AutoAcceptSharedAttachments` jest wyłączona na TGW na centralnym koncie Network.',
            'Zautomatyzowany potok EventBridge / Terraform nie zaakceptował przyłącza lub brakowało mu uprawnień IAM.'
          ],
          resolution: [
            'Uruchom `aws ec2 accept-transit-gateway-vpc-attachment` na centralnym koncie Network.',
            'Natychmiast powiąż i rozpropaguj zaakceptowane przyłącze do docelowej tablicy TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli nowo podpięte spoke VPC osiąga centralny DNS (`10.100.0.10`) WYŁĄCZNIE jednokierunkowo (zapytania DNS docierają w zrzucie na serwerze DNS), dlaczego ruch powrotny ginie na Transit Gateway?',
          a: 'W TGW **Association** steruje przeszukaniem wychodzącym ze spoke (`RT-Prod` zna `10.100.0.0/16 -> SharedServices-Att`), podczas gdy **Propagation** steruje osiągalnością powrotną w powiązanej tablicy docelowej (`RT-Shared`). Jeśli powiązałeś nowy spoke z `RT-Prod` i rozpropagowałeś `SharedServices` do `RT-Prod`, ale zapomniałeś rozpropagować CIDR nowego spoke do `RT-Shared`, odpowiedź DNS wchodzi do `RT-Shared` i zostaje odrzucona z braku trasy powrotnej.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego korporacyjne projekty TGW dodają jawne trasy `blackhole` dla supernetów RFC 1918, nawet gdy `RT-NonProd` nie ma propagacji dla `Prod`?',
          a: 'Obrona warstwowa: jeśli później inżynier doda trasę domyślną (`0.0.0.0/0 -> Inspection/Egress`) do `RT-NonProd` lub podepnie Direct Connect Gateway ogłaszający `10.0.0.0/8` z on-prem, pakiety non-prod do niepropagowanego CIDR `Prod` dopasowałyby się do `0.0.0.0/0` lub `10.0.0.0/8` i niepotrzebnie zawróciły. Konkretne trasy `blackhole` deterministycznie odrzucają ruch między najemcami już na wejściu TGW.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: matryca segmentacji Transit Gateway z zabezpieczeniem Blackhole',
        objectives: [
          'Zbudować osobne tablice `RT-Prod`, `RT-NonProd` i `RT-Shared` przy wyłączonych ustawieniach domyślnych.',
          'Zweryfikować dwukierunkową osiągalność do `Shared` oraz deterministyczne odrzucenia `blackhole` między `Prod` i `NonProd`.'
        ],
        steps: [
          'Utwórz TGW z `DefaultRouteTableAssociation=disable` i `DefaultRouteTablePropagation=disable` na koncie testowym (lub na schemacie projektowym).',
          'Powiąż `Spoke-Prod`, `Spoke-NonProd` i `Spoke-Shared` z ich tablicami i połącz asymetryczne propagacje wyłącznie przez `RT-Shared`.',
          'Dodaj trasy `blackhole` w `RT-Prod` dla CIDR `NonProd` i odwrotnie, a następnie zweryfikuj przez `search-transit-gateway-routes` oraz AWS VPC Reachability Analyzer.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: cloud / cloud-aws-dx-vif-bgp-bfd
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-dx-vif-bgp-bfd',
    {
      title: 'AWS Direct Connect: Private проти Transit VIF, MACsec, BGP AS-Path/Communities і перемикання BFD',
      designBrief: 'Проєктуйте active/active та active/passive відмовостійкість Direct Connect із Transit VIF, L2 MACsec (CKN/CAK), BGP communities AWS 7224:7x00 і субсекундним BFD.',
      overview: 'AWS Direct Connect (DX) забезпечує виділені оптоволоконні канали 1G–100G між колокаційними маршрутизаторами клієнта та вузлами AWS DX. Побудова операторської гібридної надійності потребує вибору між **Private VIF** (один VPC VGW) і **Transit VIF** (мульти-VPC Transit Gateway через DX Gateway), шифрування каналу за **IEEE 802.1AE MACsec**, детермінованого керування зворотним трафіком AWS через **Longest Prefix Match -> LocalPref BGP Communities (`7224:7100`–`7300`) -> AS-Path** та поєднання **Bidirectional Forwarding Detection (BFD)** із двома локаціями DX.',
      keyConcepts: [
        {
          term: 'Private VIF проти Transit VIF проти Public VIF',
          detail: '**Private VIF** підключається до одного VPC Virtual Private Gateway (або до 20 VPC через DX Gateway без транзиту TGW). **Transit VIF** підключається ЛИШЕ до Direct Connect Gateway (`dxgw`), прикріпленого до 6 Transit Gateways — підтримуючи jumbo-кадри (`8500` байтів на TGW). **Public VIF** анонсує публічні префікси сервісів AWS (`S3`, `DynamoDB`, VPN).'
        },
        {
          term: 'Вибір шляху BGP в AWS і вхідні Communities (`7224:7100` / `7200` / `7300`)',
          detail: 'AWS оцінює вхідні маршрути в on-prem у чіткому порядку: (1) Longest Prefix Match; (2) AWS Local Preference через BGP Communities (`7224:7300` High, `7224:7200` Medium, `7224:7100` Low у межах одного регіону); (3) довжина AS-Path; (4) Origin/MED. Увага: Private/Transit VIF розривають BGP-сесію при перевищенні **100 префіксів** від клієнта!'
        },
        {
          term: 'Direct Connect MACsec (канальне шифрування IEEE 802.1AE)',
          detail: 'Доступне на **10G та 100G Dedicated Connections** (не на Hosted Connections <10G), MACsec шифрує L2-кадри від вашого колокаційного маршрутизатора до порту AWS DX за ключами CKN/CAK в AWS Secrets Manager (режим `must-encrypt` проти `should-encrypt`).'
        },
        {
          term: 'Асинхронний BFD і рівні відмовостійкості DX',
          detail: 'Типовий BGP hold-timer в AWS DX становить **90 секунд** (`30s` keepalive), що породжує багатохвилинні чорні діри при обривах у транспорті оператора без падіння фізичного SFP. Увімкнення **Async BFD** (`300ms` × `3` = виявлення `<1s`) на маршрутизаторі клієнта автоматично активує BFD з боку AWS.'
        }
      ],
      architectureDetails: [
        'Пастка жорсткого ліміту 100 префіксів BGP на VIF від клієнта до AWS: AWS негайно розриває BGP-сесію (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`), якщо локальний маршрутизатор анонсує >100 префіксів на Private або Transit VIF! Завжди сумаризуйте підмережі в охайні агрегати `/16`–`/20` через prefix-list і ставте запобіжники `maximum-prefix`.',
        'Детермінована маршрутизація Active/Passive проти Active/Active: щоб задати Primary DX-Location-A і Standby DX-Location-B в одному AWS Region, покладайтеся на AWS Community `7224:7300` (High) на Location-A і `7224:7100` (Low) на Location-B замість самого AS-Path prepending — та синхронізуйте вихідний `local-preference` на on-prem маршрутизаторах для симетрії stateful-фаєрволів.',
        'Передумови перед зміною BGP, Communities або MACsec на DX: переконайтеся у наявності >=2 незалежних локацій DX / операторів для SLA максимальної стійкості; перевірте, що `AllowedPrefixes` на асоціації TGW -> DXGW охоплює всі супермережі VPC; розгортайте MACsec спершу в режимі `should-encrypt` і переводьте у `must-encrypt` лише після підтвердження `LinkState=up`.',
        'Попередження про операційний ризик: анонс специфічніших маршрутів `/24` через резервний VPN чи вторинний DX переважає `AS-Path` prepending І BGP communities `7224:7300` на основному каналі 10G DX, бо **Longest Prefix Match завжди перемагає першим**; аналогічно ротація ключів MACsec CKN/CAK із хибною довжиною hex миттєво кладе фізичний канал DX.',
        'Детермінована процедура відкату: (1) збережіть резервну копію вихідного `route-map` на колокаційному маршрутизаторі до зміни communities, сумаризацій або таймерів BFD; (2) якщо BGP скидається чи трафік іде асиметрично, миттєво поверніть `route-map` і виконайте `clear ip bgp ... soft out`, або тимчасово поверніть DX MACsec із `must-encrypt` на `should-encrypt` (`associate-mac-sec-key`) для відновлення передачі.'
      ],
      cliTitles: [
        'Перевірка AWS DX Transit VIF + DXGW і прив’язка ключів MACsec',
        'Політика BGP клієнтського маршрутизатора: Community 7224:7300, ліміт <100 префіксів і BFD'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `describe-virtual-interfaces` показує `virtualInterfaceType: transit`, `mtu: 8500` та `bgpPeers[].bgpStatus: up`. На маршрутизаторі клієнта `show bfd neighbors` звітує `Up` (`300ms x 3`), `show bgp summary` підтверджує `<=100` агрегатних префіксів із community `7224:7300`, а стан шифрування MACsec — `up` із `encryptionMode: must_encrypt`.',
      comparisonTable: {
        title: 'Матриця типів VIF і засобів відмовостійкості AWS Direct Connect',
        headers: ['Функція / тип VIF', 'Цільовий шлюз AWS', 'Макс. префіксів Клієнт->AWS', 'MTU і ключова архітектурна примітка'],
        rows: [
          ['Private VIF', 'VGW або DXGW (до 20 VPC)', '100 префіксів (скидає сесію при перевищенні)', '1500 або 9001 jumbo; без транзиту TGW чи між-VPC'],
          ['Transit VIF', 'DXGW -> до 6 Transit Gateways', '100 префіксів (AWS->Клієнт до 200 через DXGW)', '1500 або 8500 jumbo; стандарт для корпоративних хабів'],
          ['Public VIF', 'Публічні сервіси AWS / VPN', '1000 префіксів (потребує власних публічних ASN/IP)', 'Лише 1500 MTU; несе S3 / DynamoDB / VPN публічно'],
          ['MACsec (802.1AE)', 'Лише 10G / 100G Dedicated DX порти', 'Не застосовується (L2 шифрування)', 'Не підтримується на Hosted VIF <10G; ротація CKN/CAK']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP через Direct Connect Transit VIF падає кожні кілька хвилин із `NOTIFICATION Cease / Maximum Prefix` у логах клієнтського маршрутизатора.',
          causes: [
            'Локальна редистрибуція OSPF/BGP вилила >100 маршрутів `/32` чи `/24` на VIF, перевищивши жорсткий ліміт AWS у 100 префіксів.',
            'У фільтрі `RM-TO-AWS` бракувало суворого обмежувального prefix-list сумаризації.'
          ],
          resolution: [
            'Застосуйте суворий вихідний prefix-list сумаризації BGP (`<=100` маршрутів, оптимально 5–20 супермереж) перед перезапуском BGP.',
            'Використайте `show ip bgp neighbors 169.254.10.1 advertised-routes` для перевірки кількості перед увімкненням.'
          ]
        },
        {
          symptom: 'Основний канал 10G DX має community `7224:7300` (High-Pref), але AWS усе одно шле трафік до конкретної підмережі заводу через резервний VPN або другий DX.',
          causes: [
            'Резервний шлях анонсує специфічніший префікс (наприклад, `/24`), ніж агрегат основного DX (`/16`), виграючи за Longest Prefix Match до оцінки communities.',
            'Або `AllowedPrefixes` на асоціації DXGW->TGW пропускає цільовий блок VPC.'
          ],
          resolution: [
            'Забезпечте однакову довжину префіксів на основному DX, резервному DX і резервному Site-to-Site VPN.',
            'Перевірте включення всіх цільових супермереж VPC у `AllowedPrefixes` на DXGW та таблиці TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AWS Direct Connect повністю розриває BGP-сесію, щойно клієнт анонсує 101-й префікс на Private або Transit VIF?',
          a: 'AWS встановлює жорсткий ліміт у 100 IPv4 BGP-маршрутів від клієнта на кожен Private/Transit VIF для захисту площини керування граничних маршрутизаторів DX. Щойно надходить 101-й префікс, AWS негайно надсилає BGP NOTIFICATION і закриває піринг — спричиняючи повний гібридний збій до сумаризації нижче 100 маршрутів.',
          difficulty: 'Principal'
        },
        {
          q: 'У AWS Direct Connect: якщо Link A анонсує `10.50.0.0/16` із community `7224:7300` (High Preference), а Link B анонсує `10.50.10.0/24` із `7224:7100` (Low Preference), який канал обере AWS для `10.50.10.5`?',
          a: 'AWS обере Link B (`7224:7100`), оскільки **Longest Prefix Match** (`/24` перемагає `/16`) завжди оцінюється ДО Local Preference / BGP communities AWS (`7224:7x00`). Завжди анонсуйте ідентичну деталізацію префіксів при керуванні active/passive перемиканням.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому операційна різниця між `should-encrypt` і `must-encrypt` під час впровадження MACsec на 10G каналі AWS Direct Connect?',
          a: 'У режимі `should-encrypt` протокол MKA погоджує MACsec при збігу ключів CKN/CAK, але відкочується до нешифрованого пересилання у разі помилки ключів — ідеально для вікна міграції. У режимі `must-encrypt` будь-який збій MKA чи розбіжність ключів миттєво блокує весь трафік на каналі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: керування BGP Community у Direct Connect, ліміт 100 префіксів і перевірка BFD',
        objectives: [
          'Перевірити `AllowedPrefixes` Transit VIF, MTU (`8500`) і політику `7224:7300`.',
          'Протестувати швидке перемикання BFD разом із сумаризацією prefix-list.'
        ],
        steps: [
          'Складіть дворівневу схему DX (Локація-A Primary `7224:7300`, Локація-B Secondary `7224:7100`) із сумаризацією 40 внутрішніх підмереж `/24` у 4 агрегати `/19`.',
          'На лабораторному пірі FRR/IOS-XE підтвердьте, що `bfd interval 300 min_rx 300 multiplier 3` переводить `show bfd peers` у стан `Up`.',
          'Перевірте запити `describe-virtual-interfaces` та `describe-direct-connect-gateway-associations` і задокументуйте кроки відкату на випадок перевищення ліміту префіксів.'
        ]
      }
    },
    {
      title: 'AWS Direct Connect: Private vs Transit VIF, MACsec, BGP AS-Path/Communities i przełączanie BFD',
      designBrief: 'Projektuj odporność active/active oraz active/passive w Direct Connect z Transit VIF, L2 MACsec (CKN/CAK), społecznościami BGP AWS 7224:7x00 i subsekundowym BFD.',
      overview: 'AWS Direct Connect (DX) zapewnia dedykowane łącza światłowodowe 1G–100G między kolokacyjnymi routerami klienta a punktami AWS DX. Zbudowanie niezawodności klasy operatorskiej wymaga wyboru między **Private VIF** (pojedynczy VPC VGW) a **Transit VIF** (wiele VPC przez Transit Gateway i DX Gateway), szyfrowania warstwy 2 przez **IEEE 802.1AE MACsec**, deterministycznego sterowania ruchem powrotnym AWS za pomocą **Longest Prefix Match -> LocalPref BGP Communities (`7224:7100`–`7300`) -> AS-Path** oraz użycia **Bidirectional Forwarding Detection (BFD)** w wielu lokalizacjach DX.',
      keyConcepts: [
        {
          term: 'Private VIF vs Transit VIF vs Public VIF',
          detail: '**Private VIF** łączy się z jednym VPC Virtual Private Gateway (lub do 20 VPC przez DX Gateway bez tranzytu TGW). **Transit VIF** łączy się WYŁĄCZNIE z Direct Connect Gateway (`dxgw`) podpiętym do maksymalnie 6 Transit Gateways — obsługując ramki jumbo (`8500` bajtów na TGW). **Public VIF** rozgłasza publiczne prefiksy usług AWS (`S3`, `DynamoDB`, VPN).'
        },
        {
          term: 'Wybór ścieżki BGP w AWS i przychodzące Communities (`7224:7100` / `7200` / `7300`)',
          detail: 'AWS ocenia trasy do on-premises w ścisłej kolejności: (1) Longest Prefix Match; (2) AWS Local Preference przez BGP Communities (`7224:7300` High, `7224:7200` Medium, `7224:7100` Low w tym samym regionie); (3) długość AS-Path; (4) Origin/MED. Uwaga: Private/Transit VIF zrywają sesję BGP po przekroczeniu **100 prefiksów** klienta!'
        },
        {
          term: 'Direct Connect MACsec (szyfrowanie łącza IEEE 802.1AE)',
          detail: 'Dostępne na **10G i 100G Dedicated Connections** (niedostępne na Hosted Connections <10G), MACsec szyfruje ramki L2 między Twoim routerem kolokacyjnym a portem AWS DX z użyciem kluczy CKN/CAK w AWS Secrets Manager (tryb `must-encrypt` vs `should-encrypt`).'
        },
        {
          term: 'Asynchroniczny BFD i poziomy odporności DX',
          detail: 'Domyślny czas BGP hold-time w AWS DX wynosi **90 sekund** (`30s` keepalive), wywołując wielominutowe czarne dziury przy cięciach transmisji operatorskiej bez zaniku linku SFP. Włączenie **Async BFD** (`300ms` × `3` = wykrycie `<1s`) na routerze klienta automatycznie aktywuje BFD po stronie AWS.'
        }
      ],
      architectureDetails: [
        'Pułapka twardego limitu 100 prefiksów BGP na VIF od klienta do AWS: AWS natychmiast zrywa sesję BGP (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`), gdy router klienta ogłosi >100 prefiksów na Private lub Transit VIF! Zawsze agreguj podsieci do czystych podsumowań `/16`–`/20` przez prefix-list i stosuj limity `maximum-prefix`.',
        'Deterministyczny routing Active/Passive vs Active/Active: aby wymusić Primary DX-Location-A i Standby DX-Location-B w tym samym regionie AWS, stosuj AWS Community `7224:7300` (High) w Location-A i `7224:7100` (Low) w Location-B zamiast samego AS-Path prepending — oraz dopasuj wychodzący `local-preference` w on-prem dla symetrii stanowych zapór.',
        'Warunki wstępne przed zmianą BGP, Communities lub MACsec na DX: potwierdź >=2 niezależne lokalizacje DX / operatorów dla SLA maksymalnej odporności; zweryfikuj, że `AllowedPrefixes` na skojarzeniu TGW -> DXGW obejmuje wszystkie supernety VPC; wdrażaj MACsec najpierw w trybie `should-encrypt` i przełącz na `must-encrypt` dopiero po potwierdzeniu `LinkState=up`.',
        'Ostrzeżenie o ryzyku operacyjnym: ogłoszenie bardziej szczegółowych tras `/24` przez zapasowy VPN lub drugi DX nadpisuje `AS-Path` prepending ORAZ społeczności BGP `7224:7300` na głównym łączu 10G DX, ponieważ **Longest Prefix Match wygrywa zawsze jako pierwszy**; podobnie rotacja kluczy MACsec CKN/CAK z błędną długością hex natychmiast wyłącza fizyczne łącze DX.',
        'Deterministyczna procedura rollbacku: (1) zachowaj kopię wychodzącej `route-map` na routerze kolokacyjnym przed zmianą communities, agregacji czy timerów BFD; (2) jeśli BGP zresetuje się lub ruch płynie asymetrycznie, natychmiast przywróć `route-map` i wykonaj `clear ip bgp ... soft out`, albo tymczasowo cofnij DX MACsec z `must-encrypt` do `should-encrypt` (`associate-mac-sec-key`) dla odzyskania łączności.'
      ],
      cliTitles: [
        'Inspekcja AWS DX Transit VIF + DXGW i przypisanie klucza MACsec',
        'Polityka BGP routera brzegowego: Community 7224:7300, limit <100 prefiksów i BFD'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `describe-virtual-interfaces` zwraca `virtualInterfaceType: transit`, `mtu: 8500` oraz `bgpPeers[].bgpStatus: up`. Router klienta `show bfd neighbors` raportuje `Up` (`300ms x 3`), `show bgp summary` potwierdza `<=100` zagregowanych prefiksów z community `7224:7300`, a stan szyfrowania MACsec to `up` w trybie `encryptionMode: must_encrypt`.',
      comparisonTable: {
        title: 'Macierz typów VIF oraz funkcji odporności AWS Direct Connect',
        headers: ['Funkcja / typ VIF', 'Docelowa brama AWS', 'Maks. prefiksów Klient->AWS', 'MTU i kluczowa uwaga architektoniczna'],
        rows: [
          ['Private VIF', 'VGW lub DXGW (do 20 VPC)', '100 prefiksów (zrywa sesję po przekroczeniu)', '1500 lub 9001 jumbo; brak tranzytu TGW i między-VPC'],
          ['Transit VIF', 'DXGW -> do 6 Transit Gateways', '100 prefiksów (AWS->Klient maks. 200 przez DXGW)', '1500 lub 8500 jumbo; standard dla korporacyjnych hubów'],
          ['Public VIF', 'Publiczne usługi AWS / VPN', '1000 prefiksów (wymaga własnych publicznych ASN/IP)', 'Wyłącznie 1500 MTU; przenosi publiczne endpointy S3/VPN'],
          ['MACsec (802.1AE)', 'Wyłącznie porty 10G / 100G Dedicated DX', 'Nie dotyczy (szyfrowanie L2)', 'Brak wsparcia na Hosted VIF <10G; paruj z rotacją CKN/CAK']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP na Direct Connect Transit VIF zrywa się co kilka minut z komunikatem `NOTIFICATION Cease / Maximum Prefix` w logach routera klienta.',
          causes: [
            'Lokalna redystrybucja OSPF/BGP wyciekła >100 tras `/32` lub `/24` na VIF, przekraczając twardy limit 100 prefiksów AWS.',
            'Filtr `RM-TO-AWS` nie miał ścisłego ograniczenia sumaryzującego w prefix-list.'
          ],
          resolution: [
            'Wdróż ścisłe wychodzące prefix-listy sumaryzujące BGP (`<=100` tras, najlepiej 5–20 supernetów) przed ponownym zestawieniem BGP.',
            'Sprawdź `show ip bgp neighbors 169.254.10.1 advertised-routes`, by zweryfikować liczbę tras przed odblokowaniem.'
          ]
        },
        {
          symptom: 'Główne łącze 10G DX posiada community `7224:7300` (High-Pref), lecz AWS nadal kieruje ruch do wybranej podsieci fabryki przez zapasowy VPN lub drugi DX.',
          causes: [
            'Ścieżka zapasowa rozgłasza bardziej szczegółowy prefiks (np. `/24`) niż agregat głównego DX (`/16`), wygrywając na Longest Prefix Match przed oceną communities.',
            'Lub `AllowedPrefixes` na skojarzeniu DXGW->TGW pomija docelowy blok VPC.'
          ],
          resolution: [
            'Zachowaj identyczne długości prefiksów na głównym DX, zapasowym DX i zapasowym Site-to-Site VPN.',
            'Zweryfikuj, czy `AllowedPrefixes` w DXGW zawiera wszystkie docelowe supernety VPC oraz tablice TGW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AWS Direct Connect całkowicie zrywa sesję BGP w chwili, gdy klient rozgłosi 101. prefiks na Private lub Transit VIF?',
          a: 'AWS narzuca twardy limit 100 prefiksów IPv4 BGP ogłaszanych przez klienta na każdy Private/Transit VIF w celu ochrony płaszczyzny sterowania routerów brzegowych DX. Po odebraniu 101. prefiksu AWS natychmiast wysyła BGP NOTIFICATION i zrywa peering — powodując całkowitą awarię hybrydową aż do sumaryzacji poniżej 100 tras.',
          difficulty: 'Principal'
        },
        {
          q: 'W AWS Direct Connect: jeśli Link A rozgłasza `10.50.0.0/16` ze społecznością `7224:7300` (High Preference), a Link B rozgłasza `10.50.10.0/24` z `7224:7100` (Low Preference), które łącze wybierze AWS dla `10.50.10.5`?',
          a: 'AWS wybierze Link B (`7224:7100`), ponieważ **Longest Prefix Match** (`/24` wygrywa z `/16`) jest zawsze oceniane PRZED Local Preference / społecznościami BGP AWS (`7224:7x00`). Zawsze ogłaszaj identyczną szczegółowość prefiksów przy sterowaniu failoverem active/passive.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica operacyjna między `should-encrypt` a `must-encrypt` przy wdrażaniu MACsec na łączu 10G AWS Direct Connect?',
          a: 'W trybie `should-encrypt` MKA negocjuje MACsec przy zgodnych kluczach CKN/CAK, ale wraca do nieszyfrowanego przekazywania przy niezgodności kluczy — idealne podczas okna migracyjnego. W trybie `must-encrypt` każdy błąd MKA lub rozbieżność kluczy natychmiast blokuje cały ruch na łączu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: sterowanie BGP Community w Direct Connect, strażnik 100 prefiksów i test BFD',
        objectives: [
          'Zweryfikować `AllowedPrefixes` Transit VIF, MTU (`8500`) oraz politykę `7224:7300`.',
          'Przetestować szybkie przełączanie BFD w połączeniu z sumaryzacją prefix-list.'
        ],
        steps: [
          'Przygotuj dwulokalizacyjną architekturę DX (Lokalizacja-A Primary `7224:7300`, Lokalizacja-B Secondary `7224:7100`) sumaryzującą 40 wewnętrznych podsieci `/24` do 4 agregatów `/19`.',
          'Na routerze laboratoryjnym FRR/IOS-XE potwierdź, że `bfd interval 300 min_rx 300 multiplier 3` podnosi `show bfd peers` do stanu `Up`.',
          'Przejrzyj zapytania `describe-virtual-interfaces` oraz `describe-direct-connect-gateway-associations` i udokumentuj procedurę rollbacku na wypadek resetu od limitu prefiksów.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: cloud / cloud-aws-network-firewall-suricata
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-network-firewall-suricata',
    {
      title: 'AWS Network Firewall: розподілена проти централізованої інспекції, порядок правил Suricata та нюанси TLS',
      designBrief: 'Проєктуйте AWS Network Firewall у TGW Inspection VPC проти розподілених VPC, уникайте пасток Action Order через Suricata Strict Order і плануйте TLS-інспекцію.',
      overview: 'AWS Network Firewall (ANFW) надає керовану масштабовану stateful-інспекцію L3–L7 на базі Suricata без супроводу EC2-аплаєнсів. Проте інциденти часто виникають через нерозуміння двоетапного конвеєра (**Stateless -> Stateful**), вибір **Action Order** замість **Strict Order** для stateful-груп правил, хибне налаштування **Default Drop Established** до появи заголовків HTTP/TLS або увімкнення TLS-розшифрування без урахування certificate pinning та асиметрії.',
      keyConcepts: [
        {
          term: 'Розподілений Edge VPC проти централізованого TGW Inspection VPC',
          detail: 'У **Distributed Mode** кожен VPC з IGW вставляє ендпоінти ANFW прямо між IGW (`Ingress Routing` edge association) і підмережами Public/NAT — ідеально для ізольованих публічних програм без плати за TGW. У **Centralized Mode** один Inspection VPC за TGW (`ApplianceModeSupport=enable`) перевіряє East-West, Egress і гібридний DX так само, як GWLB.'
        },
        {
          term: 'Stateless-рушій проти Stateful-рушія Suricata',
          detail: 'Кожен пакет спочатку потрапляє до **Stateless Engine** (швидке зіставлення 5-кортежу: `pass`, `drop` або `forward to stateful`). Увага: `pass` у stateless-правилі повністю оминає stateful-інспекцію Suricata (включно з фільтрацією доменів!), а stateless-правила НЕ відстежують зворотний трафік — потрібно дозволяти обидва напрямки або передавати в `aws:forward_to_sfe`.'
        },
        {
          term: 'Порядок stateful-правил: Action Order проти Strict Order',
          detail: 'За типовим **Action Order** AWS Network Firewall оцінює ВСІ правила `pass` з усіх груп ПЕРЕД будь-яким правилом `drop`/`reject` — через що широке `pass` може ненавмисно обійти явне `drop`! Переведення Firewall Policy на **Strict Order** оцінює правила послідовно за цілочисловим пріоритетом (`1..65535`), як у класичному фаєрволі зверху вниз.'
        },
        {
          term: 'Default Drop Established і пастки інспекції TLS',
          detail: 'У Suricata `Strict Order` зі списками дозволених доменів (`tls.sni` / `http.host`) вибір `Drop all` відкине початковий TCP SYN ще до появи SNI! Використовуйте `Drop established` або `Application drop established (server-directed only)`, щоб TCP-рукостискання завершилось, SNI/Host перевірився і несанкціоновані домени впали. `TLSInspectionConfiguration` розшифровує трафік через ACM/KMS, але ламає mTLS і cert-pinned CLI-інструменти без винятків.'
        }
      ],
      architectureDetails: [
        'Шаблон таблиці маршрутизації IGW Edge (розподілений Ingress/Egress): прив’яжіть окрему таблицю VPC безпосередньо до Internet Gateway (`edge association`) із записом `<public-subnet-cidr> -> fw-vpce-azX` для вхідного трафіку до NAT GW / ALB, тоді як таблиця Public/NAT підмережі веде `0.0.0.0/0 -> fw-vpce-azX`, а таблиця Firewall підмережі — `0.0.0.0/0 -> igw-...`.',
        'Чому TLS-інспекція ламає сертифікат-закріплені CLI/агенти: увімкнення вихідної SSL/TLS forward-proxy інспекції підставляє внутрішній CA сертифікат з AWS Certificate Manager (`ACM Private CA`). Пакетні менеджери (`pip`, `npm`, `apt`), AWS SDK, Docker і сховища Java провалюють перевірку TLS, доки кореневий Private CA не буде доданий у сховища довіри ОС/контейнерів АБО ці домени не винесені в правила `bypass` TLS.',
        'Передумови перед зміною порядку stateful-правил або ввімкненням TLS-інспекції: зауважте, що Firewall Policy не можна перемкнути з `Action Order` на `Strict Order` на місці — потрібно прив’язати НОВУ Firewall Policy із `STRICT_ORDER` і новими `STRICT_ORDER` групами правил; переконайтеся, що всі підключення TGW Inspection VPC мають `ApplianceModeSupport=enable`; активуйте журналювання Alert + Flow у CloudWatch/S3 ДО ввімкнення дій `drop`.',
        'Попередження про операційний ризик: вибір `Application drop established (bidirectional)` для протоколів, де сервер надсилає початковий банер (SSH, SMTP, SQL) або до того, як ACK оновлення вікна TCP зіставляться з L7-правилом `pass`, може несподівано розривати валідні сесії; так само `Drop all` у Strict Order без явного дозволу TCP-рукостискання скидає 100% трафіку доменного allowlist.',
        'Детермінована процедура відкату: (1) завжди тестуйте нові групи правил Suricata спершу в режимі лише логування `Alert established` / `Alert all`; (2) якщо продуктивні сесії зламалися після прив’язки нової Firewall Policy, виконайте `aws network-firewall associate-firewall-policy`, щоб миттєво повернути ARN попередньої базової політики, або обійдіть запис таблиці маршрутизації Firewall VPC Endpoint назад на `natgw`/`tgw`.'
      ],
      cliTitles: [
        'Створення Strict-Order Stateful Suricata Rule Group і Firewall Policy',
        'Перевірка AZ-мапінгу Firewall Endpoint, порядку політик і TLS-конфігурації (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `describe-firewall` звітує `Status: READY` із `SyncStates` у стані `IN_SYNC` у `us-east-1a` та `us-east-1b`, показуючи окремі `EndpointId` на кожну AZ. `describe-firewall-policy` підтверджує `Order: STRICT_ORDER` і `StatelessDefaultActions: ["aws:forward_to_sfe"]`, дозволяючи пріоритету Suricata `100` блокувати TCP/22 та чисто пропускати TLS SNI `github.com`.',
      comparisonTable: {
        title: 'Порівняння параметрів оцінки правил і топологій AWS Network Firewall',
        headers: ['Параметр проєктування', 'Варіант A', 'Варіант B', 'Рекомендація архітектора'],
        rows: [
          ['Stateful Ordering', 'Action Order (усі `pass` перед `drop`)', 'Strict Order (пріоритет 1..65535 зверху вниз)', 'Завжди використовуйте `Strict Order` для передбачуваності'],
          ['Stateless Default', '`aws:pass` (повністю оминає Suricata!)', '`aws:forward_to_sfe` (передає в Stateful)', 'Обирайте `aws:forward_to_sfe` окрім явного L4-обходу'],
          ['Strict Default Drop', '`aws:drop_all` (ламає TCP SYN до SNI)', '`aws:drop_established` / server-directed app-drop', 'Використовуйте `drop_established` або спершу `alert_established`'],
          ['Шаблон топології', 'Distributed (IGW Edge RT у кожному VPC)', 'Centralized (TGW Inspection VPC + Appliance Mode)', 'Централізуйте для East-West/DX; розподіляйте для ізольованих периметрів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Явне правило Suricata `drop` для забороненого домену чи порту ігнорується, бо інша група правил містить ширше правило `pass`.',
          causes: [
            'Firewall Policy використовує `DEFAULT_ACTION_ORDER` (Action Order), де AWS Network Firewall оцінює КОЖНЕ правило `pass` у всіх групах правил раніше за БУДЬ-ЯКЕ `drop`/`reject`.',
            'Або Stateless-правило спрацювало за `aws:pass` раніше, взагалі оминувши рушій Suricata.'
          ],
          resolution: [
            'Мігруйте на нову Firewall Policy, зібрану з `RuleOrder: STRICT_ORDER`, і призначте явні числові пріоритети (`10`, `20`, `100`).',
            'Переконайтеся, що Stateless-правила передають інспектований трафік через `aws:forward_to_sfe` замість `aws:pass`.'
          ]
        },
        {
          symptom: 'Увімкнення `aws:drop_all` у Strict Order разом із allowlist за `http.host` / `tls.sni` блокує 100% вихідних HTTPS-з’єднань.',
          causes: [
            'Пакети TCP SYN та SYN-ACK не містять заголовків HTTP Host або TLS SNI, тож `aws:drop_all` відкидає початковий TCP SYN ще до передачі SNI клієнтом.',
            'Або `Application drop established (bidirectional)` відкинув банер сервера чи пакети оновлення TCP-вікна.'
          ],
          resolution: [
            'Перемкніть Stateful Default Actions із `aws:drop_all` на `aws:drop_established` (або server-directed application drop), щоб 3-стороннє TCP-рукостискання завершилось для аналізу SNI.',
            'Спершу перевірте логами `aws:alert_established` точний збіг потоків Suricata.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому широке правило `pass` у Rule Group B може несподівано перекрити високопріоритетне `drop` у Rule Group A всередині AWS Network Firewall?',
          a: 'Коли Firewall Policy використовує типовий для AWS **Action Order**, числові пріоритети між різними діями ігноруються: фаєрвол спершу оцінює ВСІ правила `pass`, потім `drop`, `reject` і `alert`. Перехід на **Strict Order** примушує детерміновану оцінку зверху вниз за пріоритетом (`1` перед `100`) незалежно від дії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому встановлення `aws:drop_all` як Stateful Default Action ламає фільтрацію доменів (`tls.sni`) у Strict Order?',
          a: 'Доменні правила аналізують корисне навантаження L7 (`TLS ClientHello` SNI або `HTTP Host`), яке прибуває ЛИШЕ ПІСЛЯ завершення 3-стороннього TCP-рукостискання. `aws:drop_all` миттєво відкидає початковий пакет TCP SYN, бо він ще не несе SNI. Використання `aws:drop_established` пропускає TCP-рукостискання, щоб фаєрвол перевірив SNI й заблокував недозволені потоки після встановлення сесії.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: політика Suricata у Strict Order і перевірка маршрутів ендпоінтів IGW/TGW',
        objectives: [
          'Порівняти оцінку правил Action Order проти Strict Order у тестовій Firewall Policy.',
          'Перевірити Stateless `aws:forward_to_sfe` та `aws:drop_established` для списку дозволених TLS SNI.'
        ],
        steps: [
          'Створіть групу stateful-правил Suricata `STRICT_ORDER`, яка дозволяє `tls.sni` `amazonaws.com` і блокує `tcp any any -> any 22`.',
          'Прикріпіть її до тестової Firewall Policy з `aws:forward_to_sfe` та `aws:drop_established` і перегляньте `describe-firewall-policy`.',
          'Перевірте таблиці маршрутизації підмережі фаєрволу та TGW/IGW, щоб гарантувати двобічну симетрію через `vpce-...` тієї ж AZ.'
        ]
      }
    },
    {
      title: 'AWS Network Firewall: inspekcja rozproszona vs scentralizowana, kolejność reguł Suricata i pułapki TLS',
      designBrief: 'Projektuj AWS Network Firewall w TGW Inspection VPC vs rozproszonych VPC, unikaj pułapek Action Order przez Suricata Strict Order i planuj inspekcję TLS.',
      overview: 'AWS Network Firewall (ANFW) dostarcza zarządzaną, automatycznie skalowalną inspekcję stanową L3–L7 opartą na Suricata bez utrzymywania maszyn EC2. Jednak awarie produkcyjne często wynikają z niezrozumienia dwuetapowego potoku (**Stateless -> Stateful**), wyboru **Action Order** zamiast **Strict Order** dla grup reguł stanowych, błędnej konfiguracji **Default Drop Established** przed nadejściem nagłówków HTTP/TLS lub włączenia deszyfrowania TLS bez uwzględnienia certificate pinning oraz asymetrii.',
      keyConcepts: [
        {
          term: 'Rozproszone Edge VPC vs scentralizowane TGW Inspection VPC',
          detail: 'W trybie **Distributed Mode** każde VPC z IGW wstawia endpointy ANFW bezpośrednio między IGW (`Ingress Routing` edge association) a podsieciami Public/NAT — idealne dla odizolowanych aplikacji publicznych bez opłat TGW. W trybie **Centralized Mode** jedno Inspection VPC za TGW (`ApplianceModeSupport=enable`) inspektuje ruch East-West, Egress i hybrydowy DX tak samo jak GWLB.'
        },
        {
          term: 'Silnik Stateless vs stanowy silnik Suricata',
          detail: 'Każdy pakiet najpierw trafia do **Stateless Engine** (szybkie dopasowanie 5-krotki: `pass`, `drop` lub `forward to stateful`). Ostrzeżenie: ustawienie `pass` w regule stateless całkowicie pomija inspekcję stanową Suricata (w tym filtrowanie domen!), a reguły stateless NIE śledzą ruchu powrotnego — trzeba dopuszczać oba kierunki lub kierować do `aws:forward_to_sfe`.'
        },
        {
          term: 'Kolejność reguł stanowych: Action Order vs Strict Order',
          detail: 'W domyślnym **Action Order** AWS Network Firewall ocenia WSZYSTKIE reguły `pass` ze wszystkich grup reguł PRZED jakąkolwiek regułą `drop`/`reject` — przez co szerokie `pass` może przypadkowo ominąć jawne `drop`! Przełączenie Firewall Policy na **Strict Order** ocenia reguły sekwencyjnie według priorytetu liczbowego (`1..65535`), zgodnie z klasyczną logiką zapory od góry do dołu.'
        },
        {
          term: 'Default Drop Established i ograniczenia inspekcji TLS',
          detail: 'W Suricata `Strict Order` z listami dozwolonych domen (`tls.sni` / `http.host`) wybór `Drop all` odrzuci początkowy pakiet TCP SYN zanim jeszcze pojawi się SNI! Stosuj `Drop established` lub `Application drop established (server-directed only)`, aby uzgodnienie TCP zakończyło się, SNI/Host został zbadany i nieautoryzowane domeny zostały odrzucone. `TLSInspectionConfiguration` deszyfruje ruch przez ACM/KMS, lecz przerywa mTLS i narzędzia z cert-pinning bez wyjątków.'
        }
      ],
      architectureDetails: [
        'Wzorzec tablicy routingu IGW Edge (rozproszony Ingress/Egress): powiąż dedykowaną tablicę routingu VPC bezpośrednio z Internet Gateway (`edge association`) z wpisem `<public-subnet-cidr> -> fw-vpce-azX` dla ruchu przychodzącego do NAT GW / ALB, podczas gdy tablica podsieci Public/NAT kieruje `0.0.0.0/0 -> fw-vpce-azX`, a tablica podsieci Firewall `0.0.0.0/0 -> igw-...`.',
        'Dlaczego inspekcja TLS przerywa działanie narzędzi CLI/agentów z certificate pinning: włączenie wychodzącej inspekcji SSL/TLS forward-proxy podstawia wewnętrzny certyfikat CA z AWS Certificate Manager (`ACM Private CA`). Menedżery pakietów (`pip`, `npm`, `apt`), AWS SDK, Docker oraz magazyny Java odrzucą TLS, dopóki root Private CA nie trafi do zaufanych magazynów OS/kontenerów LUB te domeny nie znajdą się w regułach TLS `bypass`.',
        'Warunki wstępne przed zmianą kolejności reguł stanowych lub włączeniem inspekcji TLS: pamiętaj, że Firewall Policy nie można przełączyć w locie między `Action Order` a `Strict Order` — musisz podpiąć NOWĄ Firewall Policy ze `STRICT_ORDER` i nowymi grupami `STRICT_ORDER`; zweryfikuj `ApplianceModeSupport=enable` na wszystkich przyłączach TGW Inspection VPC oraz włącz logowanie Alert + Flow do CloudWatch/S3 PRZED włączeniem akcji `drop`.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `Application drop established (bidirectional)` dla protokołów, w których serwer wysyła wstępny baner (SSH, SMTP, SQL) lub zanim aktualizacje okna TCP dopasują się do reguły L7 `pass`, może nieoczekiwanie zrywać poprawne sesje; podobnie `Drop all` w Strict Order bez jawnego zezwolenia na uścisk dłoni TCP blokuje 100% ruchu na liście dozwolonych domen.',
        'Deterministyczna procedura rollbacku: (1) zawsze testuj nowe grupy reguł Suricata najpierw w trybie samego logowania `Alert established` / `Alert all`; (2) jeśli sesje produkcyjne zawiodą po podpięciu nowej Firewall Policy, wykonaj `aws network-firewall associate-firewall-policy`, aby natychmiast przywrócić ARN poprzedniej polityki bazowej, lub omiń wpis tablicy routingu Firewall VPC Endpoint z powrotem na `natgw`/`tgw`.'
      ],
      cliTitles: [
        'Utworzenie grupy reguł stanowych Suricata Strict-Order oraz Firewall Policy',
        'Weryfikacja mapowania Firewall Endpoint w AZ, kolejności polityk i TLS (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `describe-firewall` zwraca `Status: READY` ze wszystkimi `SyncStates` w stanie `IN_SYNC` dla `us-east-1a` i `us-east-1b`, prezentując odrębne `EndpointId` na strefę AZ. `describe-firewall-policy` potwierdza `Order: STRICT_ORDER` oraz `StatelessDefaultActions: ["aws:forward_to_sfe"]`, dzięki czemu priorytet Suricata `100` blokuje TCP/22 i czysto przepuszcza TLS SNI `github.com`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów oceny reguł i topologii AWS Network Firewall',
        headers: ['Parametr projektowy', 'Opcja A', 'Opcja B', 'Rekomendacja architekta'],
        rows: [
          ['Kolejność reguł stanowych', 'Action Order (wszystkie `pass` przed `drop`)', 'Strict Order (priorytet 1..65535 od góry)', 'Zawsze wdrażaj `Strict Order` dla przewidywalności'],
          ['Domyślna akcja Stateless', '`aws:pass` (całkowicie omija Suricata!)', '`aws:forward_to_sfe` (przekazuje do Stateful)', 'Stosuj `aws:forward_to_sfe` poza jawnym ominięciem L4'],
          ['Strict Default Drop', '`aws:drop_all` (zrywa TCP SYN przed SNI)', '`aws:drop_established` / server-directed app-drop', 'Stosuj `drop_established` lub najpierw `alert_established`'],
          ['Wzorzec topologii', 'Distributed (IGW Edge RT w każdym VPC)', 'Centralized (TGW Inspection VPC + Appliance Mode)', 'Centralizuj dla East-West/DX; rozpraszaj dla izolowanych brzegów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jawna reguła Suricata `drop` dla zablokowanej domeny lub portu jest ignorowana, ponieważ inna grupa reguł zawiera szerszą regułę `pass`.',
          causes: [
            'Firewall Policy używa `DEFAULT_ACTION_ORDER` (Action Order), w którym AWS Network Firewall ocenia KAŻDĄ regułę `pass` ze wszystkich grup reguł przed JAKĄKOLWIEK regułą `drop`/`reject`.',
            'Lub reguła Stateless dopasowała `aws:pass` wcześniej, całkowicie omijając silnik Suricata.'
          ],
          resolution: [
            'Przełącz się na nową Firewall Policy skonfigurowaną z `RuleOrder: STRICT_ORDER` i nadaj jawne priorytety liczbowe (`10`, `20`, `100`).',
            'Zweryfikuj, czy reguły Stateless używają `aws:forward_to_sfe` zamiast `aws:pass` dla ruchu poddawanego inspekcji.'
          ]
        },
        {
          symptom: 'Włączenie `aws:drop_all` w Strict Order wraz z listą dozwolonych `http.host` / `tls.sni` zrywa 100% wychodzących połączeń HTTPS.',
          causes: [
            'Pakiety TCP SYN i SYN-ACK nie zawierają jeszcze nagłówków HTTP Host ani TLS SNI, więc `aws:drop_all` odrzuca początkowy TCP SYN przed wysłaniem SNI przez klienta.',
            'Lub `Application drop established (bidirectional)` odrzucił baner serwera bądź pakiety aktualizacji okna TCP.'
          ],
          resolution: [
            'Zmień Stateful Default Actions z `aws:drop_all` na `aws:drop_established` (lub server-directed application drop), aby 3-krokowy uścisk dłoni TCP zakończył się dla inspekcji SNI.',
            'Przetestuj najpierw z logowaniem `aws:alert_established`, by potwierdzić dokładne dopasowanie przepływów Suricata.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego szeroka reguła `pass` w Rule Group B potrafi nieoczekiwanie zablokować działanie reguły `drop` o wysokim priorytecie w Rule Group A wewnątrz AWS Network Firewall?',
          a: 'Gdy Firewall Policy działa w domyślnym dla AWS trybie **Action Order**, priorytety liczbowe między różnymi akcjami są ignorowane: zapora ocenia najpierw WSZYSTKIE reguły `pass`, następnie `drop`, `reject` i `alert`. Przejście na **Strict Order** wymusza deterministyczną ocenę od góry do dołu według priorytetu (`1` przed `100`) niezależnie od akcji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie `aws:drop_all` jako Stateful Default Action psuje filtrowanie po domenach (`tls.sni`) w trybie Strict Order?',
          a: 'Reguły filtrowania domen analizują warstwę L7 (`TLS ClientHello` SNI lub `HTTP Host`), która pojawia się DOPIERO PO zakończeniu 3-etapowego uzgodnienia TCP. `aws:drop_all` natychmiast odrzuca początkowy pakiet TCP SYN, ponieważ nie zawiera on jeszcze SNI. Użycie `aws:drop_established` przepuszcza uzgodnienie TCP, by zapora mogła odczytać SNI i odrzucić nieautoryzowane sesje po nawiązaniu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: polityka Suricata w Strict Order i weryfikacja tras endpointów IGW/TGW',
        objectives: [
          'Porównać ocenę reguł Action Order vs Strict Order w testowej Firewall Policy.',
          'Zweryfikować Stateless `aws:forward_to_sfe` i `aws:drop_established` dla list dozwolonych TLS SNI.'
        ],
        steps: [
          'Utwórz grupę reguł stanowych Suricata `STRICT_ORDER` zezwalającą na `tls.sni` `amazonaws.com` i blokującą `tcp any any -> any 22`.',
          'Przypisz ją do testowej Firewall Policy z `aws:forward_to_sfe` oraz `aws:drop_established` i sprawdź wynik `describe-firewall-policy`.',
          'Zweryfikuj tablice routingu podsieci zapory i TGW/IGW pod kątem dwukierunkowej symetrii przez `vpce-...` w tej samej strefie AZ.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: cloud / cloud-aws-cloudwan-corenetwork
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-aws-cloudwan-corenetwork',
    {
      title: 'AWS Cloud WAN: Segments, Network Function Groups і динамічна автоматизація політик проти TGW Mesh',
      designBrief: 'Замініть ручну решітку міжрегіонального пірингу Transit Gateway декларативними JSON-політиками Cloud WAN Core Network, тегованими Segments і Network Function Groups.',
      overview: 'Супровід 5+ регіонів AWS за допомогою Transit Gateway вимагає підтримки повної решітки міжрегіонального пірингу `N*(N-1)/2` і ручного ведення статичних маршрутів у кожній регіональній таблиці TGW. **AWS Cloud WAN** об’єднує це в єдину глобальну **Core Network**, керовану версійованою декларативною JSON-політикою **Core Network Policy**: підключення прив’язуються автоматично за тегами ресурсів (`Segment=Prod`), ізольовані **Segments** замінюють порегіональні таблиці маршрутизації, а **Network Function Groups (NFGs)** чисто вставляють регіональні фаєрволи інспекції (`send-via`) без ручної статичної маршрутизації.',
      keyConcepts: [
        {
          term: 'Global Network, Core Network Edge (CNE) і версіонування політик',
          detail: 'Cloud WAN розгортає керовані **Core Network Edges (CNE)** у вибраних регіонах AWS, з’єднані глобальною магістраллю AWS (діапазон `ASN` у політиці). Кожне редагування створює незмінну версію політики (`LIVE` проти `LATEST`), яку ви перевіряєте й переглядаєте (`ChangeSet`) перед глобальним застосуванням.'
        },
        {
          term: 'Сегменти за тегами й політики підключення (Attachment Policies)',
          detail: 'Замість ручного виклику `associate-transit-gateway-route-table` для кожного VPC, політики підключення Cloud WAN оцінюють теги ресурсів (наприклад, `env=prod` -> сегмент `prod`, `env=dev` -> `dev`) і автоматично будують динамічну маршрутизацію BGP/сегментів у всіх регіонах.'
        },
        {
          term: 'Network Function Groups (NFGs) та вставка сервісів `send-via`',
          detail: 'NFG групують регіональні підключення Inspection VPC (із GWLB + NGFW або AWS Network Firewall) у єдину логічну сутність (`Inspection-NFG`). Дії сегментів (`send-via` для East-West або `send-to` для виходу в Інтернет) автоматично скеровують трафік до найближчого здорового регіонального NFG із вбудованою симетрією Appliance Mode.'
        },
        {
          term: 'Cloud WAN проти багаторегіональної решітки Transit Gateway Mesh',
          detail: 'Обирайте **TGW** для однорегіональних розгортань або точного позонального/попрефіксного статичного blackhole-контролю чи наявних інтеграцій TGW Connect/SD-WAN. Обирайте **Cloud WAN** для 2+ регіонів із потребою в динамічній міжрегіональній маршрутизації, тегованій сегментації та декларативному CI/CD-відкаті.'
        }
      ],
      architectureDetails: [
        'Динамічна міжрегіональна маршрутизація без статичних маршрутів пірингу: у решітці TGW додавання нового VPC у `eu-west-1` потребує оновлення статичних маршрутів у TGW регіонів `us-east-1`, `us-west-2` та `ap-southeast-1`. Cloud WAN автоматично й динамічно обмінюється префіксами сегментів між усіма Core Network Edges поверх MP-BGP — скорочуючи підключення нового регіону до одного тегу на VPC.',
        'Інтеграція пірингу з таблицями маршрутизації TGW (шлях міграції): корпорації у brownfield-середовищі не змінюють усі TGW за одну ніч. Cloud WAN підтримує **Transit Gateway Peering** (`create-transit-gateway-peering`), відображаючи успадковані таблиці маршрутизації TGW (`TransitGatewayRouteTableAttachment`) у сегменти Cloud WAN під час поетапної міграції.',
        'Передумови перед виконанням Core Network Policy в Cloud WAN: перевірте неперекривні діапазони ASN Core Network (`inside-cidr-blocks`, наприклад `169.254.x.x` або RFC 6598 для Connect-підключень, і різні `asn-ranges` для edge-локацій); переконайтеся, що `require-attachment-acceptance` увімкнено на сегменті `Prod`, щоб недовірені теги не могли самовільно увійти до продакшену; перегляньте `ChangeSet` до запуску `execute-core-network-change-set`.',
        'Попередження про операційний ризик: зміна `segment-actions` (`share` або `send-via` NFG) у живій Core Network Policy застосовується глобально в кожному регіоні цього сегмента одночасно; вилучення edge-локації з `edge-locations` розриває всі підключення в тому регіоні.',
        'Детермінована процедура відкату: (1) оскільки Cloud WAN зберігає незмінні нумеровані версії політик (`version-id`), якщо нове застосування порушує маршрутизацію чи інспекцію NFG, негайно відновіть попередню справну версію (`restore-core-network-policy-version`) і виконайте її `ChangeSet` (`execute-core-network-change-set`) без ручного переписування JSON.'
      ],
      cliTitles: [
        'Декларативна політика AWS Cloud WAN Core Network (Segments + сервісна вставка NFG)',
        'Перевірка версій політик Cloud WAN, Change Sets та маршрутів сегментів (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `list-core-network-policy-versions` показує версію `4` (`LIVE`), яка чисто вставляє `InspectionNFG` для потоків `prod -> shared` (режим `send-via` `single-hop`). `get-network-routes` для `prod` в `us-east-1` динамічно перелічує локальні підключення `us-east-1` та віддалені `eu-central-1` через глобальну магістраль AWS без ручних міжрегіональних статичних маршрутів.',
      comparisonTable: {
        title: 'Порівняння AWS Cloud WAN і багаторегіонального Transit Gateway Mesh',
        headers: ['Критерій', 'Багаторегіональний TGW Mesh', 'AWS Cloud WAN Core Network', 'Переможець / тригер вибору'],
        rows: [
          ['Міжрегіональна маршрутизація', 'Статичні маршрути пірингу в кожній таблиці TGW', 'Динамічна автоматична маршрутизація між CNE', 'Cloud WAN для >=2 регіонів'],
          ['Управління політиками', 'Імперативний CLI / стан Terraform на регіон', 'Єдина версійована JSON-політика + ChangeSet + миттєвий відкат', 'Cloud WAN для аудиту й GitOps'],
          ['Вставка фаєрволів', 'Ручний Appliance Mode + статичні маршрути в кожній таблиці', 'Network Function Groups (`send-via` / `send-to`)', 'Cloud WAN спрощує регіональну інспекцію'],
          ['Вартість в 1 регіоні', 'Нижча погодинна база для одного регіону', 'Вища фіксована погодинна вартість CNE на локацію', 'TGW за суворо однорегіональної архітектури']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно приєднаний VPC із тегом `Segment=prod` перебуває у статусі `PENDING_ATTACHMENT_ACCEPTANCE` і не отримує жодних маршрутів сегмента.',
          causes: [
            'У сегменті `prod` задано `"require-attachment-acceptance": true`, очікуючи схвалення команди мережевих операцій.',
            'Або регістр ключа/значення тегу на VPC не збігся з правилом `attachment-policies` (`segment=prod` замість `Segment=prod`).'
          ],
          resolution: [
            'Виконайте `aws networkmanager list-attachments --core-network-id "$CORE_NET_ID"` для перевірки `State` та призначеного сегмента.',
            'Схваліть через `aws networkmanager accept-attachment --attachment-id "$ATT_ID"` після перевірки відсутності перекриття CIDR.'
          ]
        },
        {
          symptom: 'Міжрегіональний трафік `prod -> shared` обривається, коли `InspectionNFG` існує лише в `us-east-1` і відсутній в `eu-central-1`.',
          causes: [
            'У режимі `send-via` (`single-hop` або `dual-hop`), якщо edge-локація не має підключення NFG, трафік падає або потребує перевизначення `edge-location`.',
            'Inspection VPC усередині NFG не має `appliance-mode-support` або зворотного маршруту `0.0.0.0/0 -> gwlbe`.'
          ],
          resolution: [
            'Розгорніть Inspection VPC у кожному активному CNE-регіоні в складі `InspectionNFG` (або налаштуйте `with-edge-override` на вибраний регіон інспекції).',
            'Перевірте `ApplianceModeSupport` підключення Inspection VPC і здоров’я GWLB/ANFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим Network Function Groups (NFG) у Cloud WAN відрізняються від стандартних таблиць маршрутизації TGW Inspection VPC?',
          a: 'У TGW вставка регіональних фаєрволів у трьох регіонах потребує ручного ведення статичних маршрутів `0.0.0.0/0` та RFC 1918 у кількох таблицях кожного регіонального TGW. Cloud WAN NFG абстрагує регіональні Inspection VPC в одну групу (`InspectionNFG`), а декларативна дія `send-via` автоматично спрямовує трафік крізь локальний/найближчий здоровий вузол інспекції із детермінованою симетрією single-hop або dual-hop.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому продуктивні сегменти Cloud WAN завжди повинні мати `"require-attachment-acceptance": true`, навіть за тегованих політик підключення?',
          a: 'Якщо `require-attachment-acceptance` вимкнено, будь-який адміністратор spoke-акаунту, що позначить тестовий VPC із перекритим CIDR тегом `Segment=prod`, миттєво увійде в продуктивну опорну мережу і може зламати маршрутизацію. Увімкнення підтвердження гарантує обов’язковий гейт перевірки перед інжекцією маршрутів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: валідація двосегментної політики Cloud WAN і відкат ChangeSet',
        objectives: [
          'Скласти декларативну JSON-політику Cloud WAN із сегментами `prod`/`shared` та `InspectionNFG`.',
          'Відпрацювати перевірку `get-core-network-change-set` та відкат версії політики.'
        ],
        steps: [
          'Опишіть JSON-політику Cloud WAN для `us-east-1` (`ASN 64520`) та `eu-central-1` (`ASN 64521`) із правилами прив’язки за тегами.',
          'Провалідуйте JSON у AWS Network Manager (`put-core-network-policy` у пісочниці) без перемикання продуктивного трафіку.',
          'Огляньте `get-core-network-change-set` і задокументуйте однокомандний відкат `restore-core-network-policy-version`.'
        ]
      }
    },
    {
      title: 'AWS Cloud WAN: Segments, Network Function Groups i dynamiczna automatyzacja polityk vs TGW Mesh',
      designBrief: 'Zastąp ręczną siatkę peeringu międzyregionowego Transit Gateway deklaratywnymi politykami JSON Cloud WAN Core Network, segmentami opartymi na tagach i Network Function Groups.',
      overview: 'Zarządzanie 5+ regionami AWS z Transit Gateway wymaga utrzymywania pełnej siatki peeringów `N*(N-1)/2` oraz ręcznego dopisywania tras statycznych w każdej regionalnej tablicy TGW. **AWS Cloud WAN** redukuje ten narzut do jednej globalnej **Core Network** sterowanej wersjonowaną, deklaratywną polityką JSON **Core Network Policy**: przyłącza przypisują się automatycznie przez tagi zasobów (`Segment=Prod`), odizolowane **Segments** zastępują per-regionalne tablice routingu, a **Network Function Groups (NFGs)** czysto wpinają regionalne zapory inspekcyjne (`send-via`) bez ręcznego routingu statycznego.',
      keyConcepts: [
        {
          term: 'Global Network, Core Network Edge (CNE) i wersjonowanie polityk',
          detail: 'Cloud WAN uruchamia zarządzane **Core Network Edges (CNE)** w wybranych regionach AWS połączone globalnym szkieletem AWS (zakres `ASN` w polityce). Każda zmiana generuje niezmienną wersję polityki (`LIVE` vs `LATEST`), którą weryfikujesz i podglądasz (`ChangeSet`) przed globalnym wdrożeniem.'
        },
        {
          term: 'Segmenty sterowane tagami i polityki przyłączania (Attachment Policies)',
          detail: 'Zamiast ręcznego wywoływania `associate-transit-gateway-route-table` dla każdego VPC, Attachment Policies w Cloud WAN oceniają tagi zasobów (np. `env=prod` -> segment `prod`, `env=dev` -> `dev`) i automatycznie zestawiają dynamiczny routing BGP/segmentów między wszystkimi regionami.'
        },
        {
          term: 'Network Function Groups (NFGs) i wstawianie usług `send-via`',
          detail: 'NFG grupują regionalne przyłącza Inspection VPC (z GWLB + NGFW lub AWS Network Firewall) w jedną logiczną konstrukcję (`Inspection-NFG`). Akcje segmentów (`send-via` dla East-West lub `send-to` dla wyjścia do Internetu) automatycznie kierują ruch do najbliższego zdrowego regionalnego NFG z wbudowaną symetrią Appliance Mode.'
        },
        {
          term: 'Cloud WAN vs wieloregionowa siatka Transit Gateway Mesh',
          detail: 'Wybierz **TGW** dla wdrożeń jednoregionowych lub precyzyjnych projektów z per-AZ/per-prefiksowymi statycznymi trasami blackhole oraz gotową integracją TGW Connect/SD-WAN. Wybierz **Cloud WAN** dla 2+ regionów wymagających automatycznego routingu międzyregionowego, segmentacji tagami i deklaratywnego rollbacku CI/CD.'
        }
      ],
      architectureDetails: [
        'Dynamiczny routing międzyregionowy bez tras statycznych peeringu: w siatce peeringów TGW dodanie nowego VPC w `eu-west-1` wymaga aktualizacji tras statycznych w TGW w `us-east-1`, `us-west-2` i `ap-southeast-1`. Cloud WAN automatycznie wymienia prefiksy segmentów między wszystkimi Core Network Edges przez MP-BGP — sprowadzając wdrożenie nowego regionu do pojedynczego tagu na VPC.',
        'Integracja peeringu tablic routingu TGW (ścieżka migracji): organizacje brownfield nie wymieniają TGW z dnia na dzień. Cloud WAN wspiera **Transit Gateway Peering** (`create-transit-gateway-peering`), mapując starsze tablice TGW (`TransitGatewayRouteTableAttachment`) do segmentów Cloud WAN podczas etapowych przełączeń.',
        'Warunki wstępne przed uruchomieniem Core Network Policy w Cloud WAN: zweryfikuj nienakładające się zakresy ASN Core Network (`inside-cidr-blocks`, np. `169.254.x.x` lub RFC 6598 dla przyłączy Connect oraz rozłączne `asn-ranges` między lokalizacjami edge); potwierdź włączenie `require-attachment-acceptance` w segmentach `Prod`, aby nieuprawnione tagi nie dołączyły samoczynnie do produkcji; sprawdź `ChangeSet` przed `execute-core-network-change-set`.',
        'Ostrzeżenie o ryzyku operacyjnym: edycja `segment-actions` (`share` lub `send-via` NFG) w aktywnej Core Network Policy działa globalnie dla każdego regionu tego segmentu naraz; usunięcie lokalizacji z `edge-locations` zrywa wszystkie przyłącza w tym regionie.',
        'Deterministyczna procedura rollbacku: (1) ponieważ Cloud WAN przechowuje niezmienne numerowane wersje polityk (`version-id`), jeśli wdrożenie nowej polityki zaburza routing lub inspekcję NFG, natychmiast przywróć poprzednią działającą wersję (`restore-core-network-policy-version`) i uruchom jej zestaw zmian (`execute-core-network-change-set`) bez ręcznego przepisywania JSON.'
      ],
      cliTitles: [
        'Deklaratywna polityka AWS Cloud WAN Core Network (Segments + wstawianie usług NFG)',
        'Inspekcja wersji polityk Cloud WAN, Change Sets i tras segmentów (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `list-core-network-policy-versions` wykazuje wersję `4` (`LIVE`) czysto wpinającą `InspectionNFG` dla przepływów `prod -> shared` (tryb `send-via` `single-hop`). `get-network-routes` dla `prod` w `us-east-1` dynamicznie prezentuje lokalne przyłącza `us-east-1` i zdalne `eu-central-1` po globalnym szkielecie AWS bez ręcznych międzyregionowych tras statycznych.',
      comparisonTable: {
        title: 'Porównanie AWS Cloud WAN vs wieloregionowej siatki Transit Gateway Mesh',
        headers: ['Kryterium', 'Wieloregionowy TGW Mesh', 'AWS Cloud WAN Core Network', 'Zwycięzca / czynnik wyboru'],
        rows: [
          ['Routing międzyregionowy', 'Statyczne trasy peeringu w każdej tablicy TGW', 'Dynamiczny automatyczny routing między CNE', 'Cloud WAN dla >=2 regionów'],
          ['Zarządzanie polityką', 'Imperatywne CLI / stan Terraform na region', 'Jedna wersjonowana polityka JSON + ChangeSet + 1-klik rollback', 'Cloud WAN dla audytu i GitOps'],
          ['Wstawianie zapór', 'Ręczny Appliance Mode + statyczne trasy w każdej tablicy', 'Network Function Groups (`send-via` / `send-to`)', 'Cloud WAN upraszcza inspekcję regionalną'],
          ['Skala jednoregionowa', 'Niższy bazowy koszt godzinowy w 1 regionie', 'Wyższy stały koszt godzinowy CNE na lokalizację', 'TGW przy pozostaniu ściśle w 1 regionie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo podpięte VPC z tagiem `Segment=prod` widnieje jako `PENDING_ATTACHMENT_ACCEPTANCE` i nie otrzymuje tras segmentu.',
          causes: [
            'Segment `prod` ma ustawione `"require-attachment-acceptance": true`, czekając na zatwierdzenie przez zespół operacji sieciowych.',
            'Lub wielkość liter klucza/wartości tagu na VPC nie pasowała do reguły `attachment-policies` (`segment=prod` vs `Segment=prod`).'
          ],
          resolution: [
            'Uruchom `aws networkmanager list-attachments --core-network-id "$CORE_NET_ID"`, aby sprawdzić `State` i dopasowany segment.',
            'Zaakceptuj przez `aws networkmanager accept-attachment --attachment-id "$ATT_ID"` po upewnieniu się co do braku kolizji CIDR.'
          ]
        },
        {
          symptom: 'Ruch międzyregionowy `prod -> shared` ginie, gdy `InspectionNFG` istnieje tylko w `us-east-1`, a brakuje go w `eu-central-1`.',
          causes: [
            'W trybie `send-via` (`single-hop` lub `dual-hop`), jeśli lokalizacja edge nie ma przyłącza NFG, ruch odpada albo wymaga reguły `with-edge-override`.',
            'Inspection VPC wewnątrz NFG nie ma `appliance-mode-support` lub brakuje trasy powrotnej `0.0.0.0/0 -> gwlbe`.'
          ],
          resolution: [
            'Wdróż Inspection VPC w każdym aktywnym regionie CNE w ramach `InspectionNFG` (lub skonfiguruj `with-edge-override` wskazujący na wybrany region inspekcji).',
            'Zweryfikuj `ApplianceModeSupport` przyłącza Inspection VPC oraz kondycję GWLB/ANFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym Network Function Groups (NFG) w Cloud WAN różnią się od standardowych tablic routingu TGW Inspection VPC?',
          a: 'W TGW wpinanie regionalnych zapór w trzech regionach wymaga ręcznego utrzymania tras statycznych `0.0.0.0/0` i RFC 1918 w wielu tablicach każdego regionalnego TGW. Cloud WAN NFG abstrahuje regionalne Inspection VPC do jednej grupy (`InspectionNFG`), a deklaratywna akcja `send-via` automatycznie kieruje ruch przez lokalny/najbliższy zdrowy węzeł inspekcji z deterministyczną symetrią single-hop lub dual-hop.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego produkcyjne segmenty Cloud WAN powinny zawsze mieć `"require-attachment-acceptance": true`, nawet przy zautomatyzowanych politykach tagowania?',
          a: 'Jeśli `require-attachment-acceptance` ma wartość false, dowolny administrator konta spoke, który otaguje błędne lub kolidujące adresowo VPC jako `Segment=prod`, natychmiast wejdzie do produkcyjnej sieci szkieletowej i może zakłócić routing. Utrzymanie akceptacji wymusza bramkę zatwierdzenia przed wstrzyknięciem tras.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja dwusegmentowej polityki Cloud WAN i procedura rollbacku ChangeSet',
        objectives: [
          'Zbudować deklaratywną politykę JSON Cloud WAN z segmentami `prod`/`shared` i `InspectionNFG`.',
          'Przećwiczyć walidację `get-core-network-change-set` oraz cofnięcie wersji polityki.'
        ],
        steps: [
          'Opracuj politykę JSON Cloud WAN obejmującą `us-east-1` (`ASN 64520`) i `eu-central-1` (`ASN 64521`) z regułami przypisania po tagach.',
          'Zwaliduj dokument JSON w AWS Network Manager (`put-core-network-policy` w piaskownicy) bez przełączania ruchu produkcyjnego.',
          'Sprawdź `get-core-network-change-set` i udokumentuj jednopoleniowy rollback `restore-core-network-policy-version`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: cloud / cloud-azure-vnet-udr-effective
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-vnet-udr-effective',
    {
      title: 'Azure VNet: System Routes проти UDR, Service Endpoints проти Private Link і діагностика Effective Routes',
      designBrief: 'Усувайте несподівані обходи маршрутів в Azure через аудит NIC Effective Routes, пріоритет System/BGP/UDR та уникнення асиметрії Service Endpoints.',
      overview: 'Маршрутизація Azure VNet нерідко дивує інженерів із класичних мереж, адже Azure автоматично вставляє **Default System Routes** (`VNetLocal`, `VNetPeering`, `Internet`), **Optional System Routes** (від BGP ExpressRoute/VPN і Service Endpoints) та **User-Defined Routes (UDR)** у площину даних кожного NIC ВМ. Володіння логікою `show-effective-route-table` — Longest Prefix Match, потім джерело (`User > BGP > System`), та вибором **Service Endpoints проти Private Endpoints** — критичне для безвідмовних мереж Azure.',
      keyConcepts: [
        {
          term: 'Пріоритет вибору маршруту Azure (LPM -> UDR > BGP > System)',
          detail: 'Azure ЗАВЖДИ спершу обирає **Longest Prefix Match (LPM)** серед усіх маршрутів на NIC. Лише за ІДЕНТИЧНОЇ довжини префікса застосовується пріоритет джерела: **User-Defined Route (UDR)** перемагає **BGP**, який перемагає **System Default** (`VNetPeering` / `Internet`).'
        },
        {
          term: 'Типовий System `0.0.0.0/0 -> Internet` і перекриття Forced Tunneling',
          detail: 'Кожна підмережа Azure за замовчуванням маршрутизує `0.0.0.0/0 -> Internet`, доки UDR або BGP не змінять це. Пастка: UDR `0.0.0.0/0 -> VirtualAppliance` (`10.0.1.4`) спрямовує Інтернет на фаєрвол, ПРОТЕ системний маршрут пірингу VNet `/16` (`10.2.0.0/16 -> VNetPeering`) усе одно перемагає `/0` UDR (LPM!) — дозволяючи обхід East-West без явного `/16` UDR.'
        },
        {
          term: 'Service Endpoints проти Private Link (Private Endpoint)',
          detail: '**Service Endpoints** тримають трафік на магістралі Microsoft до публічної IP PaaS, додаючи `/32` або service-tag системні маршрути (`VirtualNetworkServiceEndpoint`) у підмережу — що ламає forced-tunneling/інспекцію NVA, бо `/32` б’є `0.0.0.0/0` UDR! **Private Endpoints** створюють приватний RFC 1918 NIC у вашому VNet (`10.x.x.x`), який інспектується UDR і досяжний через ExpressRoute/VPN.'
        },
        {
          term: 'NIC Effective Routes і типи наступного переходу (`VirtualAppliance`, `None`)',
          detail: '`az network nic show-effective-route-table` показує точну зведену RIB на віртуальному комутаторі гіпервізора для NIC — включно зі станом `Invalid`, маршрутами `None` (скидання blackhole) та `User`-маршрутами, що перекривають `VnetLocal` або `VnetPeering`.'
        }
      ],
      architectureDetails: [
        'Чому UDR може перекривати `VnetLocal` (попередження про ізоляцію всередині підмережі): ви можете прикріпити UDR із CIDR самої підмережі (`10.1.1.0/24 -> VirtualAppliance 10.0.1.4`) для інспекції потоків ВМ-до-ВМ у межах підмережі — УВАГА: якщо застосувати такий UDR до підмережі самого NVA, виникне петля! Завжди тримайте NVA в окремих підмережах без внутрішньопідмережевих UDR.',
        'Вимога `/32` наступного переходу та IP Forwarding: щоразу, коли UDR вказує `--next-hop-type VirtualAppliance`, Azure відкидає пакети на цільовому NIC NVA, доки ОБИДВА параметри не ввімкнені: (1) `Enable IP Forwarding` на об’єкті Azure NVA NIC І (2) маршрутизація ядра ОС (`net.ipv4.ip_forward=1`) усередині ВМ фаєрволу.',
        'Передумови перед зміною таблиць маршрутизації підмереж: експортуйте поточні ефективні маршрути NIC (`az network nic show-effective-route-table`); переконайтеся, що `GatewaySubnet` НІКОЛИ не отримує UDR `0.0.0.0/0 -> VirtualAppliance` чи `None` (що вбиває площину керування ExpressRoute/VPN Gateway); підтвердьте `EnableIPForwarding=true` на цільових NIC NVA.',
        'Попередження про операційний ризик: прикріплення Route Table із `DisableBgpRoutePropagation=true` до прикладної підмережі миттєво прибирає ВСІ BGP-маршрути ExpressRoute/VPN — викликаючи негайний обрив on-prem, доки їх не замінять явні агрегатні UDR (`10.0.0.0/8 -> NVA`); натомість увімкнення Storage Service Endpoint тихо оминає інспекцію NVA для Azure Storage.',
        'Детермінована процедура відкату: (1) перед редагуванням UDR збережіть стан таблиці (`az network route-table show`) і прив’язки підмережі; (2) якщо зв’язність впала після прив’язки/зміни UDR, відв’яжіть Route Table від підмережі (`az network vnet subnet update --remove routeTable`) або видаліть конфліктний маршрут (`az network route-table route delete`) та перевірте `show-effective-route-table`.'
      ],
      cliTitles: [
        'Створення симетричних East-West та Egress UDR і перевірка IP Forwarding на NVA',
        'Діагностика Effective Routes, правил NSG та Next Hop на живому NIC (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show-effective-route-table` на `$VM_NIC_NAME` показує `State: Active, Source: User, AddressPrefix: 10.2.0.0/16, NextHop: VirtualAppliance (10.0.1.10)`, перекриваючи `Source: Default, NextHop: VNetPeering` того самого `/16` префікса. `show-next-hop` підтверджує `VirtualAppliance 10.0.1.10` замість `VNetPeering`, доводячи проходження East-West трафіку через Hub NVA.',
      comparisonTable: {
        title: 'Матриця зв’язності Azure PaaS і пріоритету маршрутів',
        headers: ['Шаблон / джерело маршруту', 'Інжектований ефективний префікс', 'Чи проходить Hub NVA через UDR 0.0.0.0/0?', 'Досяжність із on-premises?'],
        rows: [
          ['User-Defined Route (UDR)', 'Будь-який (`/0` до `/32`)', 'Перемагає System/BGP за рівного префікса', 'Так (якщо скеровано на NVA/Gateway)'],
          ['VNet Peering System Route', 'CIDR сусіднього VNet (`/16` тощо)', 'Оминає `/0` UDR! Потрібен UDR `/16`', 'Ні (окрім Gateway Transit + NVA/ARS)'],
          ['Service Endpoint (`Storage`/`SQL`)', 'Публічні PaaS `/32` та service-префікси', 'НІ — `/32` перебиває `/0` UDR напряму в магістраль MS', 'Ні (лише локально для підмережі VNet)'],
          ['Private Endpoint (`Private Link`)', 'Одиничний приватний IP (`/32` у VNet)', 'Так (через `/32` або UDR підмережі; інспектується)', 'Так (через ExpressRoute / VPN / Private DNS)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Spoke-A (`10.1.0.0/16`) має UDR `0.0.0.0/0 -> VirtualAppliance (10.0.1.10)`, але трафік до Spoke-B (`10.2.0.0/16`) повністю оминає Hub-фаєрвол.',
          causes: [
            'Spoke-A та Spoke-B мають прямий піринг або системний маршрут `VNetPeering` для `10.2.0.0/16`, який перебиває `0.0.0.0/0` за Longest Prefix Match (`/16 > /0`).',
            'Або Spoke-B не має дзеркального UDR `10.1.0.0/16 -> VirtualAppliance`, створюючи асиметрію на звороті.'
          ],
          resolution: [
            'Виконайте `az network nic show-effective-route-table` на NIC обох боків — Spoke-A і Spoke-B.',
            'Додайте явний `10.2.0.0/16 -> VirtualAppliance` у Spoke-A та `10.1.0.0/16 -> VirtualAppliance` у Spoke-B із точною довжиною префікса пірингу.'
          ]
        },
        {
          symptom: 'Увімкнення Azure Storage Service Endpoint у підмережі з forced-tunneling припиняє видимість Blob Storage на фаєрволі попри `0.0.0.0/0 -> VirtualAppliance`.',
          causes: [
            'Service Endpoint інжектує системні маршрути `VirtualNetworkServiceEndpoint` для публічних діапазонів Azure Storage `/24`–`/32`, перебиваючи UDR `0.0.0.0/0` за LPM.',
            'Одночасно фаєрвол Storage може відхиляти підмережу без явного дозволу.'
          ],
          resolution: [
            'Замініть Service Endpoints на **Private Endpoints** в інспектованій підмережі (`EnablePrivateEndpointNetworkPolicies=Enabled` для UDR/NSG).',
            'Перевірте ефективні маршрути, щоб упевнитися, що шлях `/32` Private Endpoint прямує через Hub NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому UDR `0.0.0.0/0 -> VirtualAppliance` не змушує трафік пірингових VNet і Service Endpoints іти через Hub-фаєрвол?',
          a: 'Azure завжди оцінює **Longest Prefix Match (LPM)** перед джерелом маршруту (`User > BGP > System`). Прямий VNet peering додає `/16` System Routes, а Service Endpoints додають публічні PaaS `/24`–`/32` System Routes — обидва специфічніші за `0.0.0.0/0`, тож оминають NVA, доки не буде додано UDR такої самої довжини префікса або переходу на Private Endpoints.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо на підмережі spoke VNet, підключеній до ExpressRoute, установити `DisableBgpRoutePropagation=true` без додавання замінних UDR?',
          a: 'Azure перестає додавати BGP-маршрути ExpressRoute/VPN в ефективну таблицю маршрутизації кожного NIC цієї підмережі. Без UDR `10.0.0.0/8` чи `0.0.0.0/0 -> VirtualAppliance` локальний on-prem трафік або відкидається, або виходить через типовий системний маршрут `Internet`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння Effective Routes до і після явного Peer UDR та Service Endpoint',
        objectives: [
          'Простежити пріоритет вибору в `show-effective-route-table` між System, BGP та UDR.',
          'Довести, як Service Endpoints перекривають UDR `0.0.0.0/0` порівняно з Private Endpoints.'
        ],
        steps: [
          'У тестовій топології Hub-and-Spoke викличте `az network nic show-effective-route-table` на Spoke ВМ до застосування UDR.',
          'Прив’яжіть `0.0.0.0/0 -> VirtualAppliance` і переконайтеся в `az network watcher show-next-hop`, що `VNetPeering` `/16` усе одно перемагає.',
          'Додайте відповідний `/16` UDR на обох spoke-підмережах і підтвердьте перехід `NextHopType` із `VNetPeering` на `VirtualAppliance`.'
        ]
      }
    },
    {
      title: 'Azure VNet: System Routes vs UDR, Service Endpoints vs Private Link i diagnostyka Effective Routes',
      designBrief: 'Eliminuj zaskakujące obejścia routingu w Azure dzięki audytowi NIC Effective Routes, priorytetom System/BGP/UDR i unikaniu pułapek Service Endpoints.',
      overview: 'Routing w Azure VNet często zaskakuje inżynierów sieci tradycyjnych, ponieważ platforma automatycznie wstrzykuje **Default System Routes** (`VNetLocal`, `VNetPeering`, `Internet`), **Optional System Routes** (z BGP ExpressRoute/VPN i Service Endpoints) oraz **User-Defined Routes (UDR)** bezpośrednio do płaszczyzny danych każdej karty NIC maszyny VM. Opanowanie rozstrzygania `show-effective-route-table` — Longest Prefix Match, a następnie źródło (`User > BGP > System`) oraz rozróżnienie **Service Endpoints vs Private Endpoints** — jest kluczowe dla bezawaryjnej pracy w Azure.',
      keyConcepts: [
        {
          term: 'Kolejność wyboru tras w Azure (LPM -> UDR > BGP > System)',
          detail: 'Azure ZAWSZE wybiera najpierw **Longest Prefix Match (LPM)** wśród wszystkich tras na karcie NIC. Dopiero przy IDENTYCZNEJ długości prefiksu stosuje priorytet źródła: **User-Defined Route (UDR)** wygrywa z **BGP**, a **BGP** wygrywa z **System Default** (`VNetPeering` / `Internet`).'
        },
        {
          term: 'Domyślny System `0.0.0.0/0 -> Internet` i nadpisanie Forced Tunneling',
          detail: 'Każda podsieć Azure kieruje domyślnie `0.0.0.0/0 -> Internet`, dopóki UDR lub BGP tego nie zmieni. Pułapka: UDR `0.0.0.0/0 -> VirtualAppliance` (`10.0.1.4`) kieruje ruch internetowy do zapory, ALE systemowa trasa peeringu `/16` (`10.2.0.0/16 -> VNetPeering`) NADAL pokonuje `/0` UDR (LPM!) — dopuszczając obejście East-West bez jawnego `/16` UDR.'
        },
        {
          term: 'Service Endpoints vs Private Link (Private Endpoint)',
          detail: '**Service Endpoints** utrzymują ruch na szkielecie Microsoftu do publicznego IP PaaS poprzez wstrzyknięcie `/32` lub tras tagów usług (`VirtualNetworkServiceEndpoint`) do podsieci — co psuje forced-tunneling i inspekcję NVA, bo `/32` wygrywa z `0.0.0.0/0` UDR! **Private Endpoints** umieszczają prywatny NIC RFC 1918 w Twoim VNet (`10.x.x.x`), inspektowany przez UDR i dostępny z ExpressRoute/VPN.'
        },
        {
          term: 'NIC Effective Routes i typy następnego przeskoku (`VirtualAppliance`, `None`)',
          detail: '`az network nic show-effective-route-table` ujawnia dokładną scaloną tablicę RIB egzekwowaną na vSwitchu hiperwizora dla karty NIC — łącznie ze stanem `Invalid`, trasami `None` (odrzucenie blackhole) oraz trasami `User` nadpisującymi `VnetLocal` lub `VnetPeering`.'
        }
      ],
      architectureDetails: [
        'Dlaczego UDR może nadpisać `VnetLocal` (ostrzeżenie o izolacji wewnątrz podsieci): możesz przypisać UDR odpowiadający własnemu CIDR podsieci (`10.1.1.0/24 -> VirtualAppliance 10.0.1.4`) w celu inspekcji przepływów VM-do-VM w tej samej podsieci — UWAGA: przypisanie takiego UDR do podsieci samego NVA wywoła pętlę! Zawsze izoluj NVA w dedykowanych podsieciach bez UDR wewnątrzpodsieciowych.',
        'Wymóg `/32` następnego przeskoku oraz IP Forwarding: ilekroć UDR ustawia `--next-hop-type VirtualAppliance`, Azure odrzuca pakiety na docelowym NIC NVA, jeśli nie są spełnione OBA warunki: (1) włączone `Enable IP Forwarding` na obiekcie Azure NIC NVA ORAZ (2) przekazywanie IP w systemie gościa (`net.ipv4.ip_forward=1`) wewnątrz VM zapory.',
        'Warunki wstępne przed zmianą tablic routingu podsieci: wyeksportuj bieżące trasy efektywne NIC (`az network nic show-effective-route-table`); upewnij się, że `GatewaySubnet` NIGDY nie otrzyma UDR `0.0.0.0/0 -> VirtualAppliance` lub `None` (co zabija płaszczyznę sterowania ExpressRoute/VPN Gateway); potwierdź `EnableIPForwarding=true` na docelowych kartach NIC NVA.',
        'Ostrzeżenie o ryzyku operacyjnym: podpięcie Route Table z `DisableBgpRoutePropagation=true` do podsieci aplikacyjnej natychmiast usuwa WSZYSTKIE trasy BGP z ExpressRoute/VPN — powodując nagłą awarię połączeń on-prem, dopóki nie zostaną zastąpione jawnymi agregatowymi UDR (`10.0.0.0/8 -> NVA`); z kolei włączenie Storage Service Endpoint po cichu omija inspekcję NVA dla Azure Storage.',
        'Deterministyczna procedura rollbacku: (1) przed edycją UDR wykonaj migawkę tablicy (`az network route-table show`) i powiązania podsieci; (2) jeśli łączność zaniknie po podpięciu lub edycji UDR, odłącz Route Table od podsieci (`az network vnet subnet update --remove routeTable`) albo usuń konfliktującą trasę (`az network route-table route delete`) i zweryfikuj ponownie `show-effective-route-table`.'
      ],
      cliTitles: [
        'Utworzenie symetrycznych UDR East-West i Egress oraz weryfikacja IP Forwarding na NVA',
        'Diagnostyka Effective Routes, reguł NSG i Next Hop na żywym NIC (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show-effective-route-table` na `$VM_NIC_NAME` wykazuje `State: Active, Source: User, AddressPrefix: 10.2.0.0/16, NextHop: VirtualAppliance (10.0.1.10)` nadpisujące `Source: Default, NextHop: VNetPeering` dla dokładnie tego samego prefiksu `/16`. `show-next-hop` potwierdza `VirtualAppliance 10.0.1.10` zamiast `VNetPeering`, dowodząc przejścia ruchu East-West przez Hub NVA.',
      comparisonTable: {
        title: 'Macierz łączności usług Azure PaaS i pierwszeństwa tras',
        headers: ['Wzorzec / źródło trasy', 'Wstrzyknięty prefiks efektywny', 'Przechodzi przez Hub NVA przy UDR 0.0.0.0/0?', 'Dostępność z on-premises?'],
        rows: [
          ['User-Defined Route (UDR)', 'Dowolny (`/0` do `/32`)', 'Wygrywa z System/BGP dla równego prefiksu', 'Tak (jeśli kierowana do NVA/Gateway)'],
          ['VNet Peering System Route', 'CIDR sąsiedniego VNet (`/16` itp.)', 'Omija `/0` UDR! Wymaga jawnego `/16` UDR', 'Nie (chyba że Gateway Transit + NVA/ARS)'],
          ['Service Endpoint (`Storage`/`SQL`)', 'Publiczne PaaS `/32` i prefiksy usług', 'NIE — `/32` wygrywa z `/0` UDR prosto do szkieletu MS', 'Nie (funkcja wyłącznie lokalna dla podsieci VNet)'],
          ['Private Endpoint (`Private Link`)', 'Pojedyncze prywatne IP (`/32` w VNet)', 'Tak (przez `/32` lub UDR podsieci; inspektowalne)', 'Tak (przez ExpressRoute / VPN / Private DNS)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Spoke-A (`10.1.0.0/16`) ma UDR `0.0.0.0/0 -> VirtualAppliance (10.0.1.10)`, lecz ruch do Spoke-B (`10.2.0.0/16`) całkowicie omija zaporę Hub.',
          causes: [
            'Spoke-A i Spoke-B mają bezpośredni peering albo trasę systemową `VNetPeering` dla `10.2.0.0/16`, która wygrywa z `0.0.0.0/0` dzięki Longest Prefix Match (`/16 > /0`).',
            'Lub Spoke-B nie posiada wzajemnego UDR `10.1.0.0/16 -> VirtualAppliance`, powodując asymetryczne ominięcie na powrocie.'
          ],
          resolution: [
            'Uruchom `az network nic show-effective-route-table` na kartach NIC obu stron — Spoke-A i Spoke-B.',
            'Dodaj jawne trasy `10.2.0.0/16 -> VirtualAppliance` w Spoke-A i `10.1.0.0/16 -> VirtualAppliance` w Spoke-B o dokładnej długości prefiksu peeringu.'
          ]
        },
        {
          symptom: 'Włączenie Azure Storage Service Endpoint w podsieci z forced-tunneling wyłącza widoczność ruchu Blob Storage na zaporze pomimo `0.0.0.0/0 -> VirtualAppliance`.',
          causes: [
            'Service Endpoint wstrzykuje trasy systemowe `VirtualNetworkServiceEndpoint` dla publicznych zakresów Azure Storage `/24`–`/32`, nadpisując UDR `0.0.0.0/0` przez Longest Prefix Match.',
            'Zapora konta Storage może jednocześnie odrzucać podsieć bez jawnego zezwolenia.'
          ],
          resolution: [
            'Zastąp Service Endpoints przez **Private Endpoints** w inspektowalnej podsieci (`EnablePrivateEndpointNetworkPolicies=Enabled` dla UDR/NSG).',
            'Sprawdź trasy efektywne, aby potwierdzić, że ścieżka `/32` Private Endpoint kieruje się czysto przez Hub NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego UDR `0.0.0.0/0 -> VirtualAppliance` nie wymusza przejścia przez zaporę Hub dla sąsiednich VNet po peeringu oraz Service Endpoints?',
          a: 'Azure zawsze ocenia **Longest Prefix Match (LPM)** przed porównaniem źródła trasy (`User > BGP > System`). Bezpośredni peering VNet wstrzykuje trasy systemowe `/16`, a Service Endpoints wstrzykują publiczne trasy PaaS `/24`–`/32` — oba są bardziej szczegółowe niż `0.0.0.0/0`, omijając NVA całkowicie, dopóki nie dopasujesz ich równie szczegółowym UDR lub nie zastąpisz Private Endpoints.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, jeśli na podsieci spoke VNet podpiętej do ExpressRoute ustawisz `DisableBgpRoutePropagation=true` bez dodania zastępczych UDR?',
          a: 'Azure przestanie wstrzykiwać trasy BGP ExpressRoute/VPN do tablicy tras efektywnych każdej karty NIC w tej podsieci. Bez UDR `10.0.0.0/8` lub `0.0.0.0/0 -> VirtualAppliance` ruch on-premises zostanie odrzucony albo skierowany domyślną trasą systemową do `Internet`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie Effective Routes przed i po jawnym Peer UDR oraz Service Endpoint',
        objectives: [
          'Prześledzić rozstrzyganie priorytetów w `show-effective-route-table` między System, BGP i UDR.',
          'Wykazać, jak Service Endpoints nadpisują UDR `0.0.0.0/0` w porównaniu z Private Endpoints.'
        ],
        steps: [
          'W piaskownicy Hub-and-Spoke uruchom `az network nic show-effective-route-table` na VM w Spoke przed przypisaniem UDR.',
          'Podepnij `0.0.0.0/0 -> VirtualAppliance` i zaobserwuj w `az network watcher show-next-hop`, że `VNetPeering` `/16` nadal wygrywa.',
          'Dodaj pasujący `/16` UDR na obu spoke i zweryfikuj zmianę `NextHopType` z `VNetPeering` na `VirtualAppliance`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: cloud / cloud-azure-nva-ilb-ha
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-nva-ilb-ha',
    {
      title: 'Azure HA NVA за Internal Standard Load Balancer: Floating IP DSR і пастки пробників SLB',
      designBrief: 'Розгортайте active/active NGFW NVA за Azure Internal Standard Load Balancer із HA Ports (`0`), Floating IP (DSR), гігієною зонда `168.63.129.16` та симетрією потоків.',
      overview: 'На відміну від AWS GWLB (що огортає пакети в Geneve), класичні кластери високої доступності NVA в Azure працюють за **Azure Internal Standard Load Balancer (ILB)** з увімкненими **HA Ports (`protocol=All`, `port=0`)** і **Floating IP (Direct Server Return)**. Оскільки Standard ILB виконує безстановий 5-кортежний хеш БЕЗ зміни адрес джерела/призначення при Floating IP, типові помилки — блокування пробників `168.63.129.16`, асиметрія подвійного ILB без SNAT чи зонди на порт SSH — регулярно виводять хаб із ладу.',
      keyConcepts: [
        {
          term: 'Standard Internal LB HA Ports (`All / Port 0`) і Floating IP (DSR)',
          detail: '**HA Ports** створює одне правило балансування для ВСІХ потоків TCP та UDP на всіх портах напряму на NIC NVA. Увімкнення **Floating IP** не дає ILB переписувати IP призначення на власний IP NVA — тож транзитний пакет (`10.2.1.5`) через UDR (`NextHop: ILB Frontend 10.0.1.10`) прибуває на NVA із незмінним початковим призначенням (`10.2.1.5`)!'
        },
        {
          term: 'Джерело пробників Azure WireServer (`168.63.129.16`)',
          detail: 'Усі health probes Azure Standard Load Balancer надходять із віртуального IP платформи Microsoft **`168.63.129.16`**. Якщо фаєрвол ОС NVA, ACL керуючого інтерфейсу чи UDR перенаправляє або блокує `168.63.129.16` (наприклад, відповідь виходить не через той NIC, на якому прийшов зонд!), усі бекенди падають і трафік зупиняється.'
        },
        {
          term: 'Асиметрія сесій Dual-NVA: SNAT проти Single-NIC / Single-ILB',
          detail: 'Якщо NVA має окремі NIC Untrust (`10.0.0.x`) і Trust (`10.0.1.x`) за двома різними External та Internal Standard LB, прямий трафік (`Web -> Untrust LB -> NVA1`) і зворотний (`App -> Trust ILB -> NVA2`) можуть захешуватися на РІЗНІ NVA! Запобігайте асиметрії через єдиний Trust ILB / Azure GWLB, SNAT на виході або active/passive синхронізацію.'
        },
        {
          term: 'Azure Gateway Load Balancer (GWLB) проти Internal Standard LB',
          detail: 'Для прозорої інспекції без SNAT **Azure Gateway Load Balancer (VXLAN UDP/10800 і 10801)** прозоро приєднується до публічного Standard LB або NIC ВМ зі збереженням клієнтських IP. Standard ILB лишається основою для внутрішніх East-West UDR (`NextHop: VirtualAppliance -> ILB VIP`).'
        }
      ],
      architectureDetails: [
        'Чому дизайн із єдиним Trust ILB переважає Dual-ILB для East-West: при двох окремих LB (один на Untrust, другий на Trust) незалежний 5-кортежний хеш не гарантує потрапляння обох напрямків East-West чи гібридної сесії на один NVA без SNAT. Маршрутизація East-West і Hybrid через єдиний Trust ILB VIP (`10.0.1.10`) симетрично хешує обидва напрямки на той самий NVA.',
        'Обов’язкові правила NSG і маршрутизації для зонда `168.63.129.16`: Standard Load Balancer є **secure by default** — кожен NSG підмережі NVA ПОВИНЕН явно дозволяти вхід від тегу сервісу `AzureLoadBalancer` (`168.63.129.16`), І якщо `0.0.0.0/0` на NVA веде через Untrust (`eth0`), додайте всередині ОС статичний маршрут `168.63.129.16/32` назад у шлюз підмережі Trust (`eth1`), щоб відповіді зонда не падали на RPF!',
        'Передумови перед розгортанням чи перемиканням HA NVA за Standard ILB: використовуйте Standard SKU (Basic LB виводиться з експлуатації та не підтримує зони); увімкніть `Zone-Redundant` frontend IP (`zones 1 2 3`); встановіть `EnableIPForwarding=true` на кожному dataplane NIC NVA; прив’яжіть порт зонда (наприклад, TCP/8080 на dataplane NVA) виключно до готовності площини даних та політик (не до завантаження SSH!).',
        'Попередження про операційний ризик: використання порту керування SSH/HTTPS (TCP/22 або TCP/443 на mgmt) як health probe ILB змушує ILB спрямовувати продуктивний трафік на щойно перезавантажений фаєрвол, чий демон керування стартував на 90 секунд РАНІШЕ за завантаження правил dataplane — створюючи чорну діру на 50% потоків хабу під час оновлень.',
        'Детермінована процедура відкату: (1) для безпечного виведення одного NVA зупиніть його відповідник зонда ILB, щоб `DipDown` чисто вилучив вузол через `unhealthyThreshold * interval`; (2) якщо зміна правил чи зонда ILB ламає пересилання, поверніть конфігурацію пулу/зонда через Bicep/CLI (`az network lb probe update`) або тимчасово переведіть UDR spoke `VirtualAppliance` напряму на приватний IP здорового NVA (`10.0.1.4`) на час діагностики.'
      ],
      cliTitles: [
        'Розгортання Zone-Redundant Internal Standard LB з HA Ports, Floating IP та виділеним зондом',
        'Діагностика статусу зондів Standard LB (`DipAvailability`) і IP Forwarding на NIC (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `az network lb show` звітує `Proto: All, Port: 0, FloatingIP: true` на frontend `10.0.1.10`. `az monitor metrics list --metric DipAvailability` показує `100.0` у середньому на обох екземплярах NVA, а `ipConfigurations` підтверджує `enableIPForwarding: true` на Trust/Untrust NIC.',
      comparisonTable: {
        title: 'Порівняння шаблонів високої доступності NVA в Azure',
        headers: ['Шаблон', 'Механізм симетрії', 'Зберігає IP джерела клієнта?', 'Обмеження / режим відмови'],
        rows: [
          ['Єдиний Trust ILB (HA Ports + Floating IP)', '5-кортежний хеш на одному ILB VIP (`10.0.1.10`)', 'Так (для East-West з боку Trust)', 'Dual-NIC North-South все одно потребує SNAT на Untrust'],
          ['Dual ILB + SNAT на вихідному NIC', 'SNAT прив’язує зворотний шлях до IP цього NVA', 'Ні (застосунок бачить Trust IP NVA)', 'Приховує клієнтський IP; потрібен `X-Forwarded-For`'],
          ['Azure Gateway Load Balancer (GWLB)', 'VXLAN (UDP/10800-10801) ланцюг на Public LB', 'Так (прозорий bump-in-the-wire)', 'Для Public LB / зовнішнього входу ВМ, не для UDR spoke'],
          ['Active/Passive API Failover (SDN)', 'API NVA змінює next-hop IP в UDR при збої', 'Так (один активний NVA)', 'Повільне перемикання (30–90 с API) проти <10 с Standard ILB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обидва NVA працюють і SSH доступний, але `DipAvailability` дорівнює `0%`, і жоден трафік spoke не проходить крізь `10.0.1.10`.',
          causes: [
            'NSG підмережі NVA або локальний фаєрвол ОС відкидає вхідні TCP-зонди від WireServer IP Azure `168.63.129.16`.',
            'На багатоінтерфейсному NVA із маршрутом `0.0.0.0/0` на Untrust (`eth0`) відповіді зонда для Trust (`eth1`) виходять через `eth0` і скидаються перевіркою RPF Azure.'
          ],
          resolution: [
            'Дозвольте в NSG вхідний тег сервісу `AzureLoadBalancer` до порту зонда в підмережі NVA.',
            'Додайте в ОС NVA статичний маршрут хоста `168.63.129.16/32` через шлюз локальної підмережі Trust (`eth1`).'
          ]
        },
        {
          symptom: '50% вихідних / East-West TCP-з’єднань зависають одразу після SYN-ACK при масштабуванні з 1 до 2 NVA за окремими Trust і Untrust ILB.',
          causes: [
            'Untrust LB захешував вихідний SYN на NVA1, тоді як Trust ILB захешував зворотний SYN-ACK на NVA2 — і NVA2 відкинув невідомий асиметричний потік.',
            'На щойно створеному Azure NIC NVA2 забули увімкнути `enableIPForwarding`.'
          ],
          resolution: [
            'Спершу перевірте `enableIPForwarding=true` на всіх NIC NVA2.',
            'Увімкніть SNAT на вихідному інтерфейсі NVA або консолідуйте East-West і Hybrid за одним одноруким/Trust ILB VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому двоінтерфейсний Azure NVA за Internal Standard Load Balancer мусить мати явний маршрут ОС для `168.63.129.16/32` через Trust-інтерфейс?',
          a: 'Зонди здоров’я Azure Standard LB надходять із `168.63.129.16` на кожен опитуваний NIC. Якщо типовий маршрут `0.0.0.0/0` на NVA веде через Untrust NIC (`eth0`), відповідь на зонд Trust ILB (`eth1`) вийде через `eth0` асиметрично — провалюючи перевірку платформи Azure і ставлячи `DipAvailability = 0%`. Статичний маршрут `168.63.129.16/32` у бік шлюзу Trust (`eth1`) зберігає симетрію зонда.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому налаштування health probe Standard ILB на TCP/22 (SSH) небезпечне під час оновлень фаєрволів NVA?',
          a: 'Демони керування Linux/NGFW (`sshd`) часто запускаються на 60–120 секунд раніше, ніж рушій площини даних завантажить політики безпеки й маршрути BGP. Опитуючи TCP/22, ILB передчасно оголошує NVA здоровим і скидає 50% продуктивних потоків у чорну діру, доки dataplane ініціалізується. Завжди перевіряйте виділений dataplane-порт готовності політик.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: створення та перевірка зондів Internal Standard LB HA Ports',
        objectives: [
          'Налаштувати HA Ports (`All / 0`), Floating IP (`true`) і моніторинг `DipAvailability`.',
          'Перевірити симетрію маршрутизації `168.63.129.16` та `enableIPForwarding` на двох NVA.'
        ],
        steps: [
          'Розгорніть Standard Internal LB з HA Ports і Floating IP у тестовому Hub VNet.',
          'Перевірте `enableIPForwarding=true` на обох NIC NVA і дозвіл `AzureLoadBalancer` (`168.63.129.16`) у NSG.',
          'Зімітуйте зупинку dataplane-зонда на NVA1 і простежте зниження `DipAvailability` до 50% за 10 с із безперервною роботою NVA2.'
        ]
      }
    },
    {
      title: 'Azure HA NVA za Internal Standard Load Balancer: Floating IP DSR i pułapki sond SLB',
      designBrief: 'Wdrażaj klastry NGFW NVA active/active za Azure Internal Standard Load Balancer z HA Ports (`0`), Floating IP (DSR), higieną sondy `168.63.129.16` i symetrią przepływów.',
      overview: 'W przeciwieństwie do AWS GWLB (enkapsulującego pakiety w Geneve), klasyczne klastry HA NVA w Azure działają za **Azure Internal Standard Load Balancer (ILB)** z trybem **HA Ports (`protocol=All`, `port=0`)** oraz **Floating IP (Direct Server Return)**. Ponieważ Standard ILB wykonuje bezstanowe haszowanie 5-krotki BEZ modyfikacji źródłowego/docelowego IP przy Floating IP, subtelne błędy — blokowanie sond `168.63.129.16`, asymetria podwójnego ILB bez SNAT czy sondowanie portu SSH — regularnie odcinają całe huby.',
      keyConcepts: [
        {
          term: 'Standard Internal LB HA Ports (`All / Port 0`) i Floating IP (DSR)',
          detail: '**HA Ports** tworzy pojedynczą regułę równoważenia kierującą WSZYSTKIE przepływy TCP i UDP na wszystkich portach prosto do NIC NVA. Włączenie **Floating IP** powstrzymuje ILB przed nadpisaniem docelowego IP na IP NVA — dzięki czemu pakiet tranzytowy (`10.2.1.5`) kierowany przez UDR (`NextHop: ILB Frontend 10.0.1.10`) trafia do NVA z nienaruszonym oryginalnym celem (`10.2.1.5`)!'
        },
        {
          term: 'Źródło sond Azure WireServer (`168.63.129.16`)',
          detail: 'Każda sonda kondycji Azure Standard Load Balancer pochodzi z wirtualnego adresu IP platformy Microsoft **`168.63.129.16`**. Jeśli zapora systemu NVA, ACL interfejsu zarządzania lub UDR przekieruje bądź odrzuci `168.63.129.16` (np. odpowiedź wyjdzie innym NIC niż ten sondowany!), wszystkie backendy padają i ruch spada do zera.'
        },
        {
          term: 'Asymetria sesji Dual-NVA: SNAT vs Single-NIC / Single-ILB',
          detail: 'Gdy NVA posiada osobne karty Untrust (`10.0.0.x`) i Trust (`10.0.1.x`) za dwoma różnymi External i Internal Standard LB, ruch wychodzący (`Web -> Untrust LB -> NVA1`) i powrotny (`App -> Trust ILB -> NVA2`) potrafią trafić na RÓŻNE NVA! Zapobiegaj asymetrii przez pojedynczy Trust ILB / Azure GWLB, SNAT na wyjściu lub synchronizację active/passive.'
        },
        {
          term: 'Azure Gateway Load Balancer (GWLB) vs Internal Standard LB',
          detail: 'Dla czystej inspekcji bez SNAT **Azure Gateway Load Balancer (VXLAN UDP/10800 i 10801)** dopina się przezroczyście do publicznego Standard LB lub NIC VM z zachowaniem źródłowego IP klienta. Standard ILB pozostaje podstawą dla wewnętrznych UDR East-West (`NextHop: VirtualAppliance -> ILB VIP`).'
        }
      ],
      architectureDetails: [
        'Dlaczego pojedynczy Trust ILB przewyższa Dual-ILB w ruchu East-West: przy dwóch osobnych LB (jeden na Untrust, drugi na Trust) niezależne haszowanie 5-krotki nie gwarantuje trafienia obu kierunków sesji East-West lub hybrydowej na ten sam NVA bez SNAT. Kierowanie ruchu East-West i Hybrid przez pojedynczy Trust ILB VIP (`10.0.1.10`) symetrycznie haszuje oba kierunki na dokładnie ten sam egzemplarz NVA.',
        'Obowiązkowe reguły NSG i routingu dla sondy `168.63.129.16`: Standard Load Balancer jest **secure by default** — każdy NSG podsieci NVA MUSI jawnie zezwalać na ruch przychodzący z tagu usługi `AzureLoadBalancer` (`168.63.129.16`), ORAZ jeśli `0.0.0.0/0` w NVA wychodzi przez Untrust (`eth0`), musisz dodać w systemie NVA trasę statyczną `168.63.129.16/32` przez bramę podsieci Trust (`eth1`), by odpowiedzi sond nie odpadały na RPF!',
        'Warunki wstępne przed wdrożeniem lub przełączeniem HA NVA za Standard ILB: użyj Standard SKU (Basic LB jest wycofywany i niestrefowy); włącz `Zone-Redundant` frontend IP (`zones 1 2 3`); ustaw `EnableIPForwarding=true` na każdym dataplane NIC NVA; podepnij port sondy (np. TCP/8080 na dataplane NVA) wyłącznie do gotowości płaszczyzny danych i reguł (nigdy do wczesnego startu SSH!).',
        'Ostrzeżenie o ryzyku operacyjnym: użycie portu zarządzania SSH/HTTPS (TCP/22 lub TCP/443 na mgmt) jako sondy ILB sprawia, że ILB kieruje ruch produkcyjny do świeżo zrestartowanej zapory, której demon zarządzania wstał 90 sekund PRZED załadowaniem polityk dataplane — powodując czarną dziurę dla 50% ruchu huba podczas aktualizacji.',
        'Deterministyczna procedura rollbacku: (1) aby bezpiecznie opróżnić jeden NVA bez zrywania sesji, zatrzymaj jego lokalny responder sondy ILB, by `DipDown` wyłączył go czysto po `unhealthyThreshold * interval`; (2) jeśli zmiana reguły lub sondy ILB psuje przekazywanie, cofnij definicję puli/sondy przez Bicep/CLI (`az network lb probe update`) albo tymczasowo skieruj UDR spoke `VirtualAppliance` bezpośrednio na prywatne IP zdrowego NVA (`10.0.1.4`) na czas diagnostyki.'
      ],
      cliTitles: [
        'Wdrożenie Zone-Redundant Internal Standard LB z HA Ports, Floating IP i dedykowaną sondą',
        'Diagnostyka stanu sond Standard LB (`DipAvailability`) i IP Forwarding na NIC (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `az network lb show` zwraca `Proto: All, Port: 0, FloatingIP: true` kierujące na frontend `10.0.1.10`. `az monitor metrics list --metric DipAvailability` wykazuje średnią `100.0` na obu instancjach NVA, a `ipConfigurations` potwierdza `enableIPForwarding: true` na kartach Trust/Untrust.',
      comparisonTable: {
        title: 'Porównanie wzorców wysokiej dostępności NVA w Azure',
        headers: ['Wzorzec', 'Mechanizm symetrii', 'Zachowuje źródłowe IP klienta?', 'Ograniczenie / tryb awarii'],
        rows: [
          ['Pojedynczy Trust ILB (HA Ports + Floating IP)', 'Hasz 5-krotki na jednym ILB VIP (`10.0.1.10`)', 'Tak (dla East-West po stronie Trust)', 'Dual-NIC North-South nadal wymaga SNAT na Untrust'],
          ['Dual ILB + SNAT na wyjściowym NIC', 'SNAT przypina ruch powrotny do IP tego NVA', 'Nie (aplikacja widzi Trust IP NVA)', 'Ukrywa IP klienta; wymaga `X-Forwarded-For`'],
          ['Azure Gateway Load Balancer (GWLB)', 'Łańcuch VXLAN (UDP/10800-10801) na Public LB', 'Tak (przezroczysty bump-in-the-wire)', 'Dla Public LB / wejścia zewnętrznego VM, nie dla UDR spoke'],
          ['Active/Passive API Failover (SDN)', 'API NVA przestawia next-hop IP w UDR przy awarii', 'Tak (pojedynczy aktywny NVA)', 'Wolne przełączanie (30–90 s API) vs <10 s Standard ILB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oba NVA działają i SSH odpowiada, jednak `DipAvailability` wynosi `0%`, a żaden ruch spoke nie przechodzi przez `10.0.1.10`.',
          causes: [
            'NSG podsieci NVA lub lokalna zapora OS odrzuca przychodzące sondy TCP z adresu WireServer Azure `168.63.129.16`.',
            'Na wielokartowym NVA z domyślną trasą `0.0.0.0/0` przez Untrust (`eth0`) odpowiedzi sond dla Trust (`eth1`) wychodzą przez `eth0` i są odrzucane przez RPF platformy Azure.'
          ],
          resolution: [
            'Upewnij się, że NSG dopuszcza tag usługi `AzureLoadBalancer` na porcie sondy w podsieci NVA.',
            'Dodaj w systemie NVA trasę statyczną hosta `168.63.129.16/32` wskazującą bramę lokalnej podsieci Trust (`eth1`).'
          ]
        },
        {
          symptom: '50% połączeń wychodzących / East-West TCP zawiesza się zaraz po SYN-ACK przy skalowaniu z 1 do 2 NVA za osobnymi Trust i Untrust ILB.',
          causes: [
            'Untrust LB zahaszował wychodzący SYN na NVA1, podczas gdy Trust ILB zahaszował powrotny SYN-ACK na NVA2 — NVA2 odrzuca nieznany przepływ asymetryczny.',
            'Na nowo utworzonym Azure NIC NVA2 zapomniano włączyć `enableIPForwarding`.'
          ],
          resolution: [
            'Najpierw sprawdź `enableIPForwarding=true` na wszystkich NIC NVA2.',
            'Włącz SNAT na interfejsie wyjściowym NVA albo skonsoliduj ruch East-West i Hybrid za pojedynczym Trust ILB VIP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwukartowy NVA w Azure za Internal Standard Load Balancer musi mieć jawną trasę OS dla `168.63.129.16/32` przez interfejs Trust?',
          a: 'Sondy kondycji Azure Standard LB pochodzą z `168.63.129.16` na każdym sondowanym NIC. Jeśli domyślna trasa `0.0.0.0/0` na NVA wychodzi przez NIC Untrust (`eth0`), odpowiedź na sondę Trust ILB (`eth1`) wychodzi przez `eth0` asymetrycznie — oblewając walidację platformy Azure i ustawiając `DipAvailability = 0%`. Trasa statyczna `168.63.129.16/32` do bramy Trust (`eth1`) utrzymuje symetrię odpowiedzi sond.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie sondy Standard ILB na TCP/22 (SSH) jest groźne podczas aktualizacji zapór NVA?',
          a: 'Demony zarządzania Linux/NGFW (`sshd`) często uruchamiają się 60–120 sekund przed tym, jak silnik płaszczyzny danych skompiluje reguły bezpieczeństwa i trasy BGP. Sondowanie TCP/22 przedwcześnie oznacza NVA jako zdrowy i kieruje 50% ruchu produkcyjnego w czarną dziurę aż do startu dataplane. Zawsze sonduj dedykowany port dataplane powiązany z gotowością polityk.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa i test sond Internal Standard LB HA Ports',
        objectives: [
          'Skonfigurować HA Ports (`All / 0`), Floating IP (`true`) i monitoring `DipAvailability`.',
          'Zweryfikować symetrię routingu `168.63.129.16` oraz `enableIPForwarding` między dwoma NVA.'
        ],
        steps: [
          'Wdróż Standard Internal LB z HA Ports i Floating IP w testowym Hub VNet.',
          'Potwierdź `enableIPForwarding=true` na obu NIC NVA oraz zezwolenie `AzureLoadBalancer` (`168.63.129.16`) w NSG.',
          'Zasymuluj wyłączenie sondy dataplane na NVA1 i zaobserwuj spadek `DipAvailability` do 50% w 10 s przy płynnym przejęciu przez NVA2.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: cloud / cloud-azure-er-fastpath-macsec
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-er-fastpath-macsec',
    {
      title: 'Azure ExpressRoute: Direct проти Provider, обмеження FastPath, Private/Microsoft Peering та LocalPref/Weight',
      designBrief: 'Оптимізуйте пропускну здатність і затримку ExpressRoute за допомогою ExpressRoute Direct (10G/100G) з MACsec, обходу FastPath на ErGw3Az і симетрії BGP Weight.',
      overview: 'Azure ExpressRoute з’єднує корпоративні WAN напряму з маршрутизаторами Microsoft Enterprise Edge (MSEE) через резервовані сесії BGP L3 в обхід публічного Інтернету. Вихід за межі пропускної здатності віртуального шлюзу потребує **ExpressRoute FastPath** (який програмує потоки MSEE -> хост ВМ в обхід ВМ шлюзу ExpressRoute), вибору **ExpressRoute Direct** (`10G`/`100G`) для шифрування **IEEE 802.1AE MACsec** та керування active/active чи active/passive балансуванням через **Connection Routing Weight** і **AS-Path**.',
      keyConcepts: [
        {
          term: 'ExpressRoute Provider Circuit проти ExpressRoute Direct (10G / 100G)',
          detail: '**Provider Circuits** (50 Mbps–10 Gbps через Equinix/Megaport/оператора) ділять фізичні порти Microsoft із іншими орендарями й НЕ підтримують MACsec. **ExpressRoute Direct** виділяє окремі парні фізичні порти 10G або 100G прямо в маршрутизатори Microsoft MSEE — відкриваючи сумарні канали >10G, шифрування MACsec L2 та масштабування FastPath до 100 Gbps.'
        },
        {
          term: 'Обхід ExpressRoute FastPath і архітектурні обмеження',
          detail: 'Зазвичай кожен пакет між on-prem і ВМ Azure проходить крізь ВМ шлюзу ExpressRoute у `GatewaySubnet` (`Standard`/`HighPerf`/`UltraPerformance`/`ErGw3Az`). Увімкнення **FastPath** (потребує `UltraPerformance` або `ErGw3Az`) програмує потоки напряму з MSEE на хости ВМ — знижуючи затримку та навантаження CPU шлюзу. **Критичні обмеження**: FastPath ігнорує UDR на `GatewaySubnet` і має нюанси для пірингу spoke та Private Endpoints залежно від SKU.'
        },
        {
          term: 'Azure Private Peering проти Microsoft Peering',
          detail: '**Private Peering** обмінюється приватними префіксами RFC 1918 (`2 сесії BGP`: Primary та Secondary MSEE) у VNet Azure. **Microsoft Peering** обмінюється публічними префіксами (потребує власного публічного NAT клієнта і перевірки RPKI/WHOIS) для публічних ендпоінтів M365/PaaS — сьогодні здебільшого замінений локальним виходом в Інтернет для M365.'
        },
        {
          term: 'BGP AS-Path проти Azure Connection Routing Weight',
          detail: 'На MSEE в бік on-prem для eBGP-пірів вибір шляху визначається через **Azure Connection Routing Weight** (`200` проти `0` на ресурсі ExpressRoute Connection) -> **довжина AS-Path** -> **MED**. Щоб гарантовано віддати перевагу Circuit-A перед Circuit-B з Azure до on-prem, призначте вищий `routing-weight` на Circuit-A або коротший AS-Path.'
        }
      ],
      architectureDetails: [
        'Двомаршрутизаторна схема Active-Active: кожен канал ExpressRoute включає ДВА фізичні/логічні лінки (`Primary` та `Secondary`) до двох різних маршрутизаторів MSEE в одній точці пірингу. Ніколи не термінуйте обидві BGP-сесії на одному шасі CE — завжди підключайте Primary до CE-1 і Secondary до CE-2, поєднуючи з другою географічно рознесеною локацією ExpressRoute.',
        'Нюанс FastPath + Spoke Peering і UDR: класичний ExpressRoute FastPath оминає ExpressRoute Gateway лише для ВМ усередині напряму підключеного VNet (та за підтримуваних комбінацій Direct/ErGw3Az — для пірингових spoke, але з обмеженнями щодо `GatewaySubnet` UDR та Private Link!). Перевіряйте шлях пакетами на ВМ і лічильниками шлюзу, перш ніж покладатися на FastPath для NVA-трафіку.',
        'Передумови перед увімкненням MACsec, FastPath або фільтрів маршрутів: перевірте SKU шлюзу `UltraPerformance` або зонально-стійкий `ErGw3Az` перед увімкненням `ExpressRouteGatewayBypass`; переконайтеся, що `GatewaySubnet` має розмір `/27` або більше (ніколи `/29`); підтвердьте стан `Provisioned` і `Connected` обох BGP-сесій Primary/Secondary MSEE перед переведенням MACsec у `must-encrypt`.',
        'Попередження про операційний ризик: анонс `0.0.0.0/0` через ExpressRoute Private Peering миттєво примушує ВСІ ВМ у підключених VNet (і Hub NVA без явних публічних винятків!) слати інтернет-трафік назад в on-prem — І ламає площину керування ExpressRoute Gateway, якщо `GatewaySubnet` втрачає прямий вихід.',
        'Детермінована процедура відкату: (1) збережіть поточні значення `RoutingWeight`, SKU шлюзу та `route-map` на CE-маршрутизаторі; (2) якщо FastPath оминає необхідну інспекцію NVA чи ламає Private Link, негайно вимкніть `express-route-gateway-bypass` на з’єднанні (`az network vpn-connection update --express-route-gateway-bypass false`); (3) у разі витоку `0.0.0.0/0` відфільтруйте анонс на CE-маршрутизаторі та зробіть `clear ip bgp` soft-out.'
      ],
      cliTitles: [
        'Розгортання зонально-стійкого ExpressRoute Gateway, FastPath і Connection Routing Weight',
        'Інспекція ExpressRoute BGP Peering, вивчених маршрутів, таблиці ARP і MACsec (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `list-route-tables-summary` виводить обох BGP-сусідів MSEE — `Primary` та `Secondary` (`State/PfxRcd > 0`, стабільний `Up/Down`). `list-route-tables` показує супермережі Azure Hub/Spoke, анонсовані в on-prem, поруч із вивченими локальними префіксами, а з’єднання ExpressRoute підтверджує `expressRouteGatewayBypass: true` (`ErGw3Az`) із `routingWeight: 200`.',
      comparisonTable: {
        title: 'Порівняння SKU шлюзів Azure ExpressRoute і архітектури FastPath',
        headers: ['Компонент / SKU', 'Пропускна здатність і підтримка AZ', 'Підтримка FastPath?', 'Головне корпоративне обмеження'],
        rows: [
          ['Standard / HighPerf GW', '1–2 Gbps; без AZ', 'Ні', 'Застарілий; вразливий до збою однієї зони'],
          ['UltraPerformance GW', 'До 10 Gbps; без AZ', 'Так', 'Висока смуга, відсутня зональна стійкість AZ'],
          ['ErGw3Az / ErGwScale', 'До 10–40 Gbps; Zone-Redundant', 'Так', 'Рекомендований SKU 2026; мінімум `/27` GatewaySubnet'],
          ['ExpressRoute Direct (10G/100G)', 'Виділені порти MSEE 10G/100G', 'Так (із ErGw3Az/vWAN)', 'Відкриває IEEE 802.1AE MACsec і канали до 40G']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ExpressRoute Private Peering показує `Provisioned`, проте on-prem не досягає ВМ Azure (`list-route-tables-summary` показує `Idle` або `Active` на Primary MSEE).',
          causes: [
            'Тег VLAN (802.1Q / QinQ), IP підмережі `/30` пірингу або MD5-хеш BGP на CE-маршрутизаторі не збігається з налаштуваннями Microsoft MSEE.',
            'Збій L2 ARP між обладнанням оператора / CE та MSEE (`list-arp-tables` порожня).'
          ],
          resolution: [
            'Виконайте `az network express-route list-arp-tables` для `Primary` і `Secondary`, щоб перевірити L2 MAC-розв’язання до діагностики BGP.',
            'Звірте точну пару `/30` (`Primary` — перший `/30`, `Secondary` — другий `/30`), VLAN ID та клієнтський ASN.'
          ]
        },
        {
          symptom: 'Після переходу на `ErGw3Az` і ввімкнення FastPath (`--express-route-gateway-bypass true`) трафік з on-prem до spoke оминає UDR Hub-фаєрволу.',
          causes: [
            'FastPath скеровує пакети напряму між MSEE та хостами цільових ВМ в обхід ВМ шлюзу ExpressRoute і `GatewaySubnet` UDR залежно від SKU/пірингу.',
            'Або піринг spoke VNet не має узгодженого `UseRemoteGateways` / UDR Hub NVA.'
          ],
          resolution: [
            'Перегляньте ефективні маршрути NIC ВМ і журнали сесій Hub NVA, щоб підтвердити факт обходу NVA.',
            'Вимкніть FastPath (`--express-route-gateway-bypass false`), якщо трафік обов’язково мусить іти через `GatewaySubnet` UDR -> Hub NVA, або перейдіть на Azure vWAN Routing Intent.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому архітектурна різниця між ExpressRoute Provider та ExpressRoute Direct щодо MACsec і масштабу FastPath?',
          a: 'Provider-канали ділять граничні порти Microsoft між кількома клієнтами на точці обміну (Equinix/Megaport), тому L2-шифрування IEEE 802.1AE **MACsec** недоступне, а швидкість обмежена 10 Gbps. **ExpressRoute Direct** виділяє парні фізичні порти MSEE 10 Gbps або 100 Gbps виключно вашій організації, відкриваючи лінійне шифрування MACsec і високошвидкісний FastPath.',
          difficulty: 'Principal'
        },
        {
          q: 'Як детерміновано скерувати зворотний трафік з Azure до on-premises через Circuit-A замість Circuit-B, коли обидва анонсують однаковий префікс `/16`?',
          a: 'Задайте вищий **Connection Routing Weight** в Azure (наприклад, `200` на Connection-A проти `0` на Connection-B), щоб шлюз ExpressRoute обрав Connection-A, АБО коротший BGP **AS-Path** на Circuit-A до MSEE. Пам’ятайте, що Longest Prefix Match усе одно переможе обидва механізми, якщо Circuit-B анонсує специфічніший `/24`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: діагностика таблиць маршрутів MSEE ExpressRoute та аудит FastPath',
        objectives: [
          'Інтерпретувати виводи діагностики MSEE `list-route-tables` і `list-arp-tables`.',
          'Перевірити перемикання `ErGw3Az` + `routing-weight` та компроміси UDR у FastPath.'
        ],
        steps: [
          'Задокументуйте парні `/30` IP пірингу, зовнішні/внутрішні теги QinQ та ваги маршрутизації `200` проти `100` для географічно резервованого ExpressRoute.',
          'Виконайте (або перевірте синтаксис) `az network express-route list-arp-tables` і `list-route-tables-summary` на `Primary` та `Secondary`.',
          'Перевірте кроки відкату (`--express-route-gateway-bypass false`), якщо FastPath обходить обов’язкову інспекцію NVA.'
        ]
      }
    },
    {
      title: 'Azure ExpressRoute: Direct vs Provider, limity FastPath, Private/Microsoft Peering i LocalPref/Weight',
      designBrief: 'Optymalizuj przepustowość i opóźnienia ExpressRoute przez ExpressRoute Direct (10G/100G) z MACsec, ominięcie FastPath na ErGw3Az i symetrię BGP Weight.',
      overview: 'Azure ExpressRoute łączy korporacyjne sieci WAN bezpośrednio z routerami Microsoft Enterprise Edge (MSEE) poprzez nadmiarowe sesje L3 BGP z pominięciem publicznego Internetu. Przekroczenie limitów bramy wirtualnej wymaga włączenia **ExpressRoute FastPath** (programującego przepływy MSEE -> host VM z pominięciem VM bramy ExpressRoute), wyboru **ExpressRoute Direct** (`10G`/`100G`), gdy wymagane jest szyfrowanie **IEEE 802.1AE MACsec**, oraz deterministycznego sterowania ruchem przez **Connection Routing Weight** i **AS-Path**.',
      keyConcepts: [
        {
          term: 'ExpressRoute Provider Circuit vs ExpressRoute Direct (10G / 100G)',
          detail: '**Provider Circuits** (50 Mbps–10 Gbps przez Equinix/Megaport/Telco) współdzielą porty brzegowe Microsoftu z innymi klientami i NIE obsługują MACsec. **ExpressRoute Direct** daje dedykowane podwójne fizyczne porty 10G lub 100G wprost do routerów Microsoft MSEE — odblokowując łącza >10G, szyfrowanie MACsec L2 i skalowanie FastPath do 100 Gbps.'
        },
        {
          term: 'Ominięcie ExpressRoute FastPath i limity architektoniczne',
          detail: 'Zwykle każdy pakiet między on-prem a VM w Azure przechodzi przez VM bramy ExpressRoute w `GatewaySubnet` (`Standard`/`HighPerf`/`UltraPerformance`/`ErGw3Az`). Włączenie **FastPath** (wymaga `UltraPerformance` lub `ErGw3Az`) programuje ruch bezpośrednio z MSEE do hostów VM — redukując opóźnienia i obciążenie CPU bramy. **Krytyczne limity**: FastPath ignoruje UDR na `GatewaySubnet` i ma ograniczenia dla peeringu spoke oraz Private Endpoints zależne od SKU.'
        },
        {
          term: 'Azure Private Peering vs Microsoft Peering',
          detail: '**Private Peering** wymienia prywatne prefiksy RFC 1918 (`2 sesje BGP`: Primary i Secondary MSEE) do VNet w Azure. **Microsoft Peering** wymienia publiczne prefiksy (wymaga własnego publicznego NAT klienta i walidacji RPKI/WHOIS) dla publicznych endpointów M365/PaaS — dziś zazwyczaj zastępowany lokalnym wyjściem internetowym dla M365.'
        },
        {
          term: 'BGP AS-Path vs Azure Connection Routing Weight',
          detail: 'Na MSEE w kierunku on-prem dla sesji eBGP wybór trasy określają **Azure Connection Routing Weight** (`200` vs `0` na zasobie ExpressRoute Connection) -> **długość AS-Path** -> **MED**. Aby deterministycznie preferować Circuit-A nad Circuit-B z Azure do on-prem, ustaw wyższą wagę `routing-weight` na Circuit-A lub krótszy AS-Path.'
        }
      ],
      architectureDetails: [
        'Architektura Active-Active na dwóch routerach: każdy obwód ExpressRoute zawiera DWA fizyczne/logiczne łącza (`Primary` i `Secondary`) do dwóch różnych routerów MSEE w tej samej lokalizacji peeringu. Nigdy nie kończ obu sesji BGP na jednym routerze CE — zawsze podpinaj Primary do CE-1 i Secondary do CE-2, parując z drugą geograficznie rozdzieloną lokalizacją ExpressRoute.',
        'Pułapka FastPath + Spoke Peering i UDR: standardowy ExpressRoute FastPath omija ExpressRoute Gateway wyłącznie dla VM wewnątrz bezpośrednio połączonego VNet (oraz przy wspieranych konfiguracjach Direct/ErGw3Az dla spoke po peeringu, jednak z zastrzeżeniami dotyczącymi UDR na `GatewaySubnet` i Private Link!). Weryfikuj rzeczywistą ścieżkę pakietów przed oparciem ruchu NVA na FastPath.',
        'Warunki wstępne przed włączeniem MACsec, FastPath lub filtrów tras: zweryfikuj SKU bramy `UltraPerformance` lub strefowo-odporne `ErGw3Az` przed włączeniem `ExpressRouteGatewayBypass`; upewnij się, że `GatewaySubnet` ma rozmiar `/27` lub większy (nigdy `/29`); potwierdź stan `Provisioned` i `Connected` obu sesji BGP Primary/Secondary MSEE przed przełączeniem MACsec w tryb `must-encrypt`.',
        'Ostrzeżenie o ryzyku operacyjnym: rozgłoszenie `0.0.0.0/0` przez ExpressRoute Private Peering natychmiast wymusza na WSZYSTKICH VM w podpiętych VNet (oraz Hub NVA bez jawnych wyjątków publicznych!) odsyłanie ruchu internetowego z powrotem do on-prem — ORAZ psuje płaszczyznę sterowania ExpressRoute Gateway, jeśli `GatewaySubnet` straci bezpośrednie wyjście.',
        'Deterministyczna procedura rollbacku: (1) zachowaj migawkę obecnych ustawień `RoutingWeight`, SKU bramy oraz `route-map` na routerze CE; (2) jeśli FastPath omija wymaganą inspekcję NVA lub psuje Private Link, natychmiast wyłącz `express-route-gateway-bypass` na połączeniu (`az network vpn-connection update --express-route-gateway-bypass false`); (3) przy wycieku `0.0.0.0/0` odfiltruj ogłoszenie na routerze CE i wykonaj `clear ip bgp` soft-out.'
      ],
      cliTitles: [
        'Wdrożenie strefowej bramy ExpressRoute Gateway, FastPath i Connection Routing Weight',
        'Inspekcja ExpressRoute BGP Peering, wyuczonych tras, tablicy ARP i MACsec (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `list-route-tables-summary` wykazuje obu sąsiadów BGP MSEE — `Primary` i `Secondary` (`State/PfxRcd > 0`, stabilny czas `Up/Down`). `list-route-tables` wyświetla supernety Azure Hub/Spoke rozgłoszone do on-prem wraz z wyuczonymi prefiksami lokalnymi, a połączenie ExpressRoute potwierdza `expressRouteGatewayBypass: true` (`ErGw3Az`) z `routingWeight: 200`.',
      comparisonTable: {
        title: 'Porównanie SKU bram Azure ExpressRoute i architektury FastPath',
        headers: ['Komponent / SKU', 'Przepustowość i obsługa AZ', 'Wsparcie FastPath?', 'Główne ograniczenie korporacyjne'],
        rows: [
          ['Standard / HighPerf GW', '1–2 Gbps; brak AZ', 'Nie', 'Przestarzałe; podatne na awarię pojedynczej strefy'],
          ['UltraPerformance GW', 'Do 10 Gbps; brak AZ', 'Tak', 'Duża przepustowość, brak redundancji Availability Zone'],
          ['ErGw3Az / ErGwScale', 'Do 10–40 Gbps; Zone-Redundant', 'Tak', 'Zalecane SKU w 2026 r.; minimum `/27` GatewaySubnet'],
          ['ExpressRoute Direct (10G/100G)', 'Dedykowane porty MSEE 10G/100G', 'Tak (z ErGw3Az/vWAN)', 'Odblokowuje IEEE 802.1AE MACsec i obwody do 40G']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ExpressRoute Private Peering zgłasza `Provisioned`, jednak on-prem nie osiąga maszyn VM w Azure (`list-route-tables-summary` pokazuje `Idle` lub `Active` na Primary MSEE).',
          causes: [
            'Tag VLAN (802.1Q / QinQ), adresacja `/30` podsieci peeringu lub klucz MD5 BGP na routerze CE nie zgadza się z konfiguracją Microsoft MSEE.',
            'Awaria warstwy L2 ARP między urządzeniem operatorskim / CE a MSEE (`list-arp-tables` puste).'
          ],
          resolution: [
            'Uruchom `az network express-route list-arp-tables` dla `Primary` i `Secondary`, aby potwierdzić rozwiązywanie MAC L2 przed diagnostyką BGP.',
            'Sprawdź dokładną parę `/30` (`Primary` używa pierwszego `/30`, `Secondary` drugiego `/30`), VLAN ID oraz ASN klienta.'
          ]
        },
        {
          symptom: 'Po przejściu na `ErGw3Az` i włączeniu FastPath (`--express-route-gateway-bypass true`) ruch z on-prem do spoke omija UDR zapory Hub.',
          causes: [
            'FastPath kieruje ruch bezpośrednio między MSEE a hostami docelowych VM z pominięciem VM bramy ExpressRoute i UDR `GatewaySubnet` zależnie od SKU/peeringu.',
            'Lub peering spoke VNet nie ma spójnego `UseRemoteGateways` / UDR Hub NVA.'
          ],
          resolution: [
            'Sprawdź trasy efektywne kart NIC VM i logi sesji Hub NVA, by potwierdzić ominięcie NVA.',
            'Wyłącz FastPath (`--express-route-gateway-bypass false`), gdy ruch musi przechodzić przez `GatewaySubnet` UDR -> Hub NVA, albo przejdź na Azure vWAN Routing Intent.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica architektoniczna między łączem ExpressRoute Provider a ExpressRoute Direct w kontekście MACsec i skali FastPath?',
          a: 'Łącza Provider współdzielą porty brzegowe Microsoftu między wieloma najemcami w punkcie wymiany (Equinix/Megaport), przez co szyfrowanie L2 IEEE 802.1AE **MACsec** jest niedostępne, a przepustowość kończy się na 10 Gbps. **ExpressRoute Direct** przydziela dedykowane podwójne fizyczne porty MSEE 10 Gbps lub 100 Gbps wyłącznie Twojej organizacji, umożliwiając szyfrowanie liniowe MACsec i wysokoprzepustowy FastPath.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak deterministycznie skierować ruch powrotny z Azure do on-premises przez Circuit-A zamiast Circuit-B, gdy oba rozgłaszają identyczny prefiks `/16`?',
          a: 'Użyj **Connection Routing Weight** w Azure (np. `200` na Connection-A vs `0` na Connection-B), aby ExpressRoute Gateway preferował Connection-A, ALBO krótszej ścieżki **AS-Path** BGP na Circuit-A przy MSEE. Pamiętaj, że Longest Prefix Match nadal nadpisze oba mechanizmy, jeśli Circuit-B ogłosi bardziej szczegółowy prefiks `/24`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: diagnostyka tablic routingu MSEE ExpressRoute i audyt FastPath',
        objectives: [
          'Zinterpretować wyniki diagnostyki MSEE `list-route-tables` oraz `list-arp-tables`.',
          'Zweryfikować przełączanie `ErGw3Az` + `routing-weight` oraz kompromisy UDR w FastPath.'
        ],
        steps: [
          'Udokumentuj podwójne adresy peeringu `/30`, zewnętrzne/wewnętrzne tagi QinQ oraz wagi routingu `200` vs `100` dla dwumiejskiego wdrożenia ExpressRoute.',
          'Wykonaj (lub przejrzyj składnię) `az network express-route list-arp-tables` i `list-route-tables-summary` dla ścieżek `Primary` i `Secondary`.',
          'Zweryfikuj procedurę rollbacku (`--express-route-gateway-bypass false`) na wypadek ominięcia obowiązkowej inspekcji NVA przez FastPath.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: cloud / cloud-azure-vwan-routing-intent
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-vwan-routing-intent',
    {
      title: 'Azure Virtual WAN Routing Intent: політики, Hub Route Tables проти Effective Routes та інтеграція SaaS NVA',
      designBrief: 'Замініть крихкі ручні таблиці маршрутизації vWAN Hub декларативним Routing Intent (`Internet Traffic` і `Private Traffic`) через Azure Firewall або інтегровані SaaS NVA.',
      overview: 'До появи **Azure Virtual WAN Routing Intent** скерування трафіку spoke-до-spoke, spoke-до-філії та в Інтернет через фаєрвол у vWAN Hub вимагало складних ручних статичних маршрутів у `defaultRouteTable` і кастомних таблицях хаба — що легко ламалося при міжрегіональному міжхабовому трафіку. **Routing Intent** перетворює vWAN на декларативний рушій політик: увімкнення `Internet Traffic` та/або `Private Traffic` автоматично й симетрично перепрограмовує всі таблиці Hub, поширення ExpressRoute/VPN і міжхабові лінки через Azure Firewall чи інтегровані SaaS NVA.',
      keyConcepts: [
        {
          term: 'Політики Routing Intent: Internet Traffic проти Private Traffic',
          detail: 'Політика **Internet Traffic** спрямовує `0.0.0.0/0` з усіх VNet spokes (і опційно філій за `PropagateDefaultRoute=true`) на Hub Firewall/NVA. Політика **Private Traffic** перехоплює RFC 1918 (`10/8`, `172.16/12`, `192.168/16`) між VNet-VNet, VNet-філія (ER/VPN) ТА Hub-to-Hub крізь Hub Firewall/NVA.'
        },
        {
          term: 'Hub Route Tables (`defaultRouteTable` / `noneRouteTable`) проти Routing Intent',
          detail: 'Коли Routing Intent увімкнено, ручне статичне перенаправлення у `defaultRouteTable` замінюється керованими політиками Azure, а ефективні маршрути `defaultRouteTable` автоматично вказують `NextHop: Azure Firewall / SaaS NVA`. Для spoke VNet, що мусять оминати інспекцію чи бути ізольованими, асоціюйте їх із `noneRouteTable` або виключіть префікси в налаштуваннях.'
        },
        {
          term: 'SaaS-інтегровані NVA всередині Virtual Hub (Palo Alto / Check Point / Fortinet / SD-WAN)',
          detail: 'На відміну від самостійних ВМ NVA у зовнішньому VNet, **vWAN Integrated NVA** розгортаються безпосередньо всередині керованого Microsoft Virtual Hub (ресурс `NetworkVirtualAppliance` у scale units), нативно піряться за BGP із Virtual Hub Router (`ASN 65515`) і виступають валідним next-hop для Routing Intent поряд з Azure Firewall.'
        },
        {
          term: 'Ефективні маршрути Hub і симетрія інспекції між кількома хабами',
          detail: 'У мультихабових розгортаннях vWAN, коли `Private Traffic` Routing Intent активний на ОБОХ Hub-1 і Hub-2, потоки від Spoke Hub-1 до Spoke Hub-2 симетрично проходять Hub-1 Firewall -> Inter-Hub -> Hub-2 Firewall без асиметричного обходу.'
        }
      ],
      architectureDetails: [
        'Чому змішування старих ручних статичних маршрутів vWAN із Routing Intent завершується збоєм: Azure блокує увімкнення Routing Intent, якщо до `defaultRouteTable` досі прив’язані старі політики Secured Hub або конфліктні ручні статичні маршрути. Перехід від ручної маршрутизації Secured Hub вимагає спершу очистити старі ручні правила `0.0.0.0/0` / RFC 1918.',
        'Оминання приватної інспекції для вибраних навантажень (`Routing Intent Bypass`): не кожен потік варто пропускати крізь stateful-фаєрвол (наприклад, резервні копії великого обсягу чи чутливі до затримок сховища ExpressRoute). Плануйте винятки префіксів або окремі таблиці ізоляції заздалегідь, щоб не перевантажити scale units NVA.',
        'Передумови перед увімкненням vWAN Routing Intent: переконайтеся, що Azure Firewall (`az network firewall`) або інтегрований SaaS NVA уже розгорнутий і здоровий усередині цільового Virtual Hub; підтвердьте відсутність конфліктних оголошень `0.0.0.0/0` з ExpressRoute/VPN, якщо не узгоджено forced-tunneling; перевірте `get-effective-routes` на Hub Router (`defaultRouteTable`) до й після змін.',
        'Попередження про операційний ризик: перемикання `Private Traffic` Routing Intent на живому Virtual Hub запускає короткочасне перепрограмування маршрутів для КОЖНОГО підключеного spoke VNet і шлюзу ExpressRoute/VPN одночасно — здатне розірвати активні stateful-сесії, що раніше йшли напряму в обхід фаєрволу.',
        'Детермінована процедура відкату: (1) експортуйте визначення `az network vhub route-table` і JSON-стан `routing-intent` перед застосуванням; (2) якщо після увімкнення Routing Intent падає зв’язність spoke-to-spoke або з філіями, видаліть чи скоригуйте ресурс `routing-intent` (`az network vhub routing-intent delete`) у вікні змін і переконайтеся, що `get-effective-routes` відновив пряме пересилання Virtual Hub.'
      ],
      cliTitles: [
        'Налаштування Azure vWAN Routing Intent для інспекції Private та Internet через Hub Firewall',
        'Інспекція Effective Routes Virtual Hub і стану Routing Intent (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `routing-intent show` звітує `provisioningState: Succeeded` із політиками `InternetTrafficPolicy` і `PrivateTrafficPolicy`, спрямованими на `$HUB_FW_OR_NVA_ID`. `get-effective-routes` у `defaultRouteTable` показує `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` і `0.0.0.0/0` зі стрибком на Hub Firewall/NVA для всіх поширених spokes і філій.',
      comparisonTable: {
        title: 'Порівняння Azure vWAN Routing Intent, ручного Secured Hub і DIY Hub VNet',
        headers: ['Архітектурна модель', 'Налаштування інспекції East-West і філій', 'Симетрія між кількома хабами', 'Операційне навантаження'],
        rows: [
          ['vWAN + Routing Intent', 'Декларативний перемикач `PrivateTraffic` + `Internet`', 'Нативне симетричне проходження фаєрволів між хабами', 'Найнижче — автопрограмує spokes і філії'],
          ['Застарілий vWAN Secured Hub', 'Ручні статичні маршрути в `defaultRouteTable`', 'Складна ручна координація міжхабової статики', 'Середнє/високе — крихке при масштабуванні хабів'],
          ['DIY Hub VNet + Route Server', 'Попідмережеві UDR на кожному spoke + ILB + ARS BGP', 'Потребує зовнішніх пірингів / петель ExpressRoute', 'Найвище — повний супровід UDR і HA NVA'],
          ['vWAN Integrated SaaS NVA', 'NVA всередині Virtual Hub + Routing Intent', 'Нативний BGP/Routing Intent у vHub', 'Низьке — Microsoft керує масштабом vHub і життєвим циклом NVA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виконання `routing-intent create` завершується помилкою `Conflict` або `ExistingStaticRoutesNotAllowed` у Virtual Hub.',
          causes: [
            'У `defaultRouteTable` чи кастомних таблицях хаба залишилися старі статичні політики Secured Hub або ручні статичні маршрути (`0.0.0.0/0`, RFC 1918).',
            'Цільовий Hub Firewall / SaaS NVA ще створюється або розташований в іншому Virtual Hub.'
          ],
          resolution: [
            'Експортуйте та вилучіть застарілі ручні статичні маршрути Secured Hub або політики Azure Firewall Manager на цьому хабі.',
            'Переконайтеся, що цільовий Firewall/NVA належить саме цьому Virtual Hub, і повторіть `routing-intent create`.'
          ]
        },
        {
          symptom: 'ВМ spoke виходять в Інтернет через Routing Intent, але трафік філій ExpressRoute оминає Hub Firewall.',
          causes: [
            'У Routing Intent увімкнено лише `InternetTrafficPolicy` без `PrivateTrafficPolicy`.',
            'Або підключення ExpressRoute Gateway у Virtual Hub не поширюється/не асоційоване з `defaultRouteTable`.'
          ],
          resolution: [
            'Перевірте `az network vhub routing-intent show` і додайте політику призначення `PrivateTraffic`.',
            'Виконайте `get-effective-routes` у `defaultRouteTable` і підтвердьте, що вивчені префікси ExpressRoute маршрутизуються через Hub Firewall/NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Azure Virtual WAN Routing Intent спрощує інспекцію Private Traffic між кількома хабами порівняно зі старими ручними таблицями Virtual Hub?',
          a: 'Раніше інспекція трафіку між хабами вимагала ручного ведення статичних маршрутів RFC 1918 і кастомних таблиць у кожному Virtual Hub — де найменша помилка спричиняла асиметричний обхід міжхабових каналів. Routing Intent автоматично спрямовує `PrivateTraffic` (`10/8`, `172.16/12`, `192.168/16`) крізь Firewall або SaaS NVA кожного хаба для всіх spokes, філій і міжхабових шляхів однією декларативною політикою.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна розгорнути звичайну сторонню ВМ NVA у зовнішньому VNet і вказати її ILB IP як `nextHop` у Virtual WAN Routing Intent?',
          a: 'Ні — `nextHop` у Routing Intent приймає ЛИШЕ **Azure Firewall усередині Virtual Hub** або сертифікований Microsoft **Integrated SaaS NVA**, розгорнутий нативно всередині Virtual Hub (ресурс `NetworkVirtualAppliance`). Зовнішні DIY Hub NVA підключаються через spoke-піринг чи BGP без володіння Routing Intent.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит Effective Routes у Virtual Hub і переходів Routing Intent',
        objectives: [
          'Порівняти `get-effective-routes` у `defaultRouteTable` з увімкненим і вимкненим `PrivateTraffic` Routing Intent.',
          'Перевірити детермінований сценарій видалення/відкату політики.'
        ],
        steps: [
          'У пісочниці Azure (або шаблоні архітектури vWAN) перегляньте `az network vhub get-effective-routes` на Standard Virtual Hub.',
          'Застосуйте `InternetTrafficPolicy` і `PrivateTrafficPolicy` на Hub Firewall/NVA.',
          'Підтвердьте, що `show-effective-route-table` на NIC spoke VNet спрямовує `0.0.0.0/0` та RFC 1918 через Hub router -> Firewall, і занотуйте кроки відкату.'
        ]
      }
    },
    {
      title: 'Azure Virtual WAN Routing Intent: polityki, Hub Route Tables vs Effective Routes i integracja SaaS NVA',
      designBrief: 'Zastąp kruche ręczne tablice routingu vWAN Hub deklaratywnym Routing Intent (`Internet Traffic` i `Private Traffic`) przez Azure Firewall lub zintegrowane SaaS NVA.',
      overview: 'Przed wprowadzeniem **Azure Virtual WAN Routing Intent** kierowanie ruchu spoke-do-spoke, spoke-do-oddziału oraz do Internetu przez zaporę w vWAN Hub wymagało złożonych ręcznych tras statycznych w `defaultRouteTable` i własnych tablicach huba — co łatwo zawodziło przy ruchu między wieloma hubami. **Routing Intent** zmienia vWAN w deklaratywny silnik polityk: włączenie `Internet Traffic` i/lub `Private Traffic` automatycznie i symetrycznie przeprogramowuje każdą tablicę Hub, propagacje ExpressRoute/VPN oraz łącza Inter-Hub przez Azure Firewall lub zintegrowane SaaS NVA.',
      keyConcepts: [
        {
          term: 'Polityki Routing Intent: Internet Traffic vs Private Traffic',
          detail: 'Włączenie **Internet Traffic Policy** kieruje `0.0.0.0/0` ze wszystkich VNet spokes (i opcjonalnie oddziałów z `PropagateDefaultRoute=true`) do Hub Firewall/NVA. Włączenie **Private Traffic Policy** przechwytuje RFC 1918 (`10/8`, `172.16/12`, `192.168/16`) w relacjach VNet-VNet, VNet-oddział (ER/VPN) ORAZ Hub-do-Hub przez Hub Firewall/NVA.'
        },
        {
          term: 'Hub Route Tables (`defaultRouteTable` / `noneRouteTable`) vs Routing Intent',
          detail: 'Gdy Routing Intent jest aktywne, ręczne statyczne przekierowania w `defaultRouteTable` zastępują zarządzane przez Azure Routing Policies, a trasy efektywne `defaultRouteTable` automatycznie wskazują `NextHop: Azure Firewall / SaaS NVA`. Jeśli wybrany spoke VNet ma pozostać odizolowany lub omijać inspekcję, powiąż go z `noneRouteTable` albo wyklucz prefiks w konfiguracji.'
        },
        {
          term: 'SaaS-Integrated NVA wewnątrz Virtual Hub (Palo Alto / Check Point / Fortinet / SD-WAN)',
          detail: 'W przeciwieństwie do wolnostojących VM NVA w zewnętrznym VNet, **vWAN Integrated NVA** wdrażają się bezpośrednio wewnątrz zarządzanego przez Microsoft Virtual Hub (zasób `NetworkVirtualAppliance` w scale units), nawiązują natywny BGP z Virtual Hub Router (`ASN 65515`) i działają jako prawidłowy next-hop w Routing Intent na równi z Azure Firewall.'
        },
        {
          term: 'Effective Routes Huba i symetria inspekcji między wieloma hubami',
          detail: 'W topologiach multi-hub vWAN z `Private Traffic` Routing Intent aktywnym na OBU Hub-1 i Hub-2, przepływy ze Spoke Hub-1 do Spoke Hub-2 przechodzą symetrycznie przez Hub-1 Firewall -> Inter-Hub -> Hub-2 Firewall bez asymetrycznych obejść.'
        }
      ],
      architectureDetails: [
        'Dlaczego mieszanie starszych ręcznych tras statycznych vWAN z Routing Intent zawodzi: Azure blokuje włączenie Routing Intent, jeśli do `defaultRouteTable` nadal podpięte są starsze polityki Secured Hub lub konfliktujące ręczne trasy statyczne. Migracja z ręcznego Secured Hub wymaga najpierw wyczyszczenia starych reguł `0.0.0.0/0` / RFC 1918.',
        'Omijanie inspekcji prywatnej dla wybranych obciążeń (`Routing Intent Bypass`): nie każdy ruch powinien obciążać stanową zaporę (np. wielogigabitowe replikacje backupów lub wrażliwe na opóźnienia ścieżki ExpressRoute). Planuj wykluczenia prefiksów lub wydzielone tabele izolacji z wyprzedzeniem, by nie nasycić scale units NVA.',
        'Warunki wstępne przed włączeniem vWAN Routing Intent: upewnij się, że Azure Firewall (`az network firewall`) lub zintegrowane SaaS NVA działa już w docelowym Virtual Hub; potwierdź brak kolidującego ogłoszenia `0.0.0.0/0` z ExpressRoute/VPN bez spójnego forced-tunnelingu; zweryfikuj `get-effective-routes` na Hub Router (`defaultRouteTable`) przed i po zmianie.',
        'Ostrzeżenie o ryzyku operacyjnym: przełączenie `Private Traffic` Routing Intent na żywym Virtual Hub wyzwala chwilowe przeprogramowanie routingu dla KAŻDEGO podpiętego spoke VNet i bramy ExpressRoute/VPN jednocześnie — potencjalnie zrywając aktywne sesje stanowe omijające wcześniej zaporę.',
        'Deterministyczna procedura rollbacku: (1) wyeksportuj obecne definicje `az network vhub route-table` i stan JSON `routing-intent` przed edycją; (2) jeśli łączność spoke-to-spoke lub z oddziałami załamie się po włączeniu Routing Intent, usuń lub cofnij zasób `routing-intent` (`az network vhub routing-intent delete`) w oknie zmiany i potwierdź przywrócenie bezpośredniego przekazywania w `get-effective-routes`.'
      ],
      cliTitles: [
        'Konfiguracja Azure vWAN Routing Intent dla inspekcji Private i Internet przez Hub Firewall',
        'Inspekcja Effective Routes Virtual Hub i stanu Routing Intent (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `routing-intent show` raportuje `provisioningState: Succeeded` z obiema politykami `InternetTrafficPolicy` i `PrivateTrafficPolicy` kierującymi na `$HUB_FW_OR_NVA_ID`. `get-effective-routes` na `defaultRouteTable` wyświetla `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` oraz `0.0.0.0/0` wskazujące na Hub Firewall/NVA dla wszystkich propagowanych spokes i oddziałów.',
      comparisonTable: {
        title: 'Porównanie Azure vWAN Routing Intent vs ręcznego Secured Hub vs DIY Hub VNet',
        headers: ['Model architektury', 'Konfiguracja inspekcji East-West i oddziałów', 'Symetria w architekturze multi-hub', 'Narzut operacyjny'],
        rows: [
          ['vWAN + Routing Intent', 'Deklaratywny przełącznik `PrivateTraffic` + `Internet`', 'Natywny symetryczny przelot przez zapory między hubami', 'Najniższy — automatycznie programuje spokes i oddziały'],
          ['Starszy vWAN Secured Hub', 'Ręczne trasy statyczne w `defaultRouteTable`', 'Złożona ręczna koordynacja tras statycznych między hubami', 'Średni/wysoki — podatny na błędy przy rozbudowie'],
          ['DIY Hub VNet + Route Server', 'Per-podsieciowe UDR na każdym spoke + ILB + ARS BGP', 'Wymaga zewnętrznych peeringów / nawrotów ExpressRoute', 'Najwyższy — pełne utrzymanie UDR i HA NVA'],
          ['vWAN Integrated SaaS NVA', 'NVA wewnątrz Virtual Hub + Routing Intent', 'Natywny BGP/Routing Intent wewnątrz vHub', 'Niski — Microsoft zarządza skalowaniem vHub i cyklem NVA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wywołanie `routing-intent create` kończy się błędem `Conflict` lub `ExistingStaticRoutesNotAllowed` na Virtual Hub.',
          causes: [
            'Stare statyczne polityki Secured Hub lub ręczne trasy statyczne (`0.0.0.0/0`, RFC 1918) pozostały w `defaultRouteTable` albo własnych tablicach huba.',
            'Docelowy Hub Firewall / SaaS NVA nadal się tworzy lub znajduje się w innym Virtual Hub.'
          ],
          resolution: [
            'Wyeksportuj i usuń stare ręczne trasy statyczne Secured Hub lub polityki Azure Firewall Manager w tym hubie.',
            'Potwierdź, że docelowy Firewall/NVA należy dokładnie do tego Virtual Hub i powtórz `routing-intent create`.'
          ]
        },
        {
          symptom: 'Maszyny spoke osiągają Internet przez Routing Intent, lecz ruch oddziałów ExpressRoute omija Hub Firewall.',
          causes: [
            'W Routing Intent włączono wyłącznie `InternetTrafficPolicy` bez `PrivateTrafficPolicy`.',
            'Lub połączenie ExpressRoute Gateway w Virtual Hub nie propaguje się / nie jest powiązane z `defaultRouteTable`.'
          ],
          resolution: [
            'Sprawdź `az network vhub routing-intent show` i dodaj politykę docelową `PrivateTraffic`.',
            'Uruchom `get-effective-routes` na `defaultRouteTable` i potwierdź kierowanie wyuczonych prefiksów ExpressRoute przez Hub Firewall/NVA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Azure Virtual WAN Routing Intent upraszcza inspekcję Private Traffic między wieloma hubami w porównaniu ze starszymi ręcznymi tablicami Virtual Hub?',
          a: 'Wcześniej inspekcja ruchu między hubami wymagała ręcznego utrzymania statycznych tras RFC 1918 oraz własnych tablic w każdym Virtual Hub — gdzie drobny błąd powodował asymetryczne ominięcie łącz inter-hub. Routing Intent automatycznie wymusza przejście `PrivateTraffic` (`10/8`, `172.16/12`, `192.168/16`) przez Firewall lub SaaS NVA każdego huba dla wszystkich spokes, oddziałów i ścieżek między hubami jedną deklaratywną polityką.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy możesz wdrożyć zwykłą wolnostojącą VM NVA w zewnętrznym VNet i wskazać jej adres ILB jako `nextHop` w Virtual WAN Routing Intent?',
          a: 'Nie — pole `nextHop` w Routing Intent akceptuje WYŁĄCZNIE **Azure Firewall wewnątrz Virtual Hub** albo certyfikowany przez Microsoft **Integrated SaaS NVA** wdrożony natywnie wewnątrz Virtual Hub (zasób `NetworkVirtualAppliance`). Zewnętrzne DIY Hub NVA łączą się przez peering spoke lub sesję BGP bez przejmowania Routing Intent.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt Effective Routes w Virtual Hub i przejść Routing Intent',
        objectives: [
          'Porównać `get-effective-routes` w `defaultRouteTable` z włączonym i wyłączonym `PrivateTraffic` Routing Intent.',
          'Przećwiczyć deterministyczne usunięcie/rollback polityki.'
        ],
        steps: [
          'W piaskownicy Azure (lub szablonie architektury vWAN) przeanalizuj `az network vhub get-effective-routes` na Standard Virtual Hub.',
          'Wdróż `InternetTrafficPolicy` i `PrivateTrafficPolicy` kierujące na Hub Firewall/NVA.',
          'Potwierdź, że `show-effective-route-table` na karcie NIC VM w spoke kieruje `0.0.0.0/0` i RFC 1918 przez Hub router -> Firewall, i udokumentuj kroki rollbacku.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: cloud / cloud-azure-privatelink-nat-snat
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-azure-privatelink-nat-snat',
    {
      title: 'Архітектура DNS-зон Azure Private Endpoint і вичерпання портів SNAT на Standard LB проти NAT Gateway',
      designBrief: 'Централізуйте зони Azure Private Link `privatelink.*` із Private Resolver та усуньте вичерпання портів SNAT Standard Load Balancer за допомогою Azure NAT Gateway (64 512 портів/IP).',
      overview: 'Корпоративні робочі навантаження Azure часто стикаються з двома системними збоями платформи: фрагментацією розв’язання DNS **`privatelink.*`** у мережах hub-and-spoke і **вичерпанням портів SNAT**, коли висококонкурентні мікросервіси ділять вихідний пул Azure Standard Load Balancer. Централізація Azure Private DNS Zones у зв’язці з Azure DNS Private Resolver зберігає валідність TLS-сертифікатів у хмарі й on-prem, тоді як **Azure NAT Gateway** (`64 512` динамічних портів SNAT на Public IP, до `16` IP) остаточно замінює фіксований SNAT на Standard LB і застарілий Default Outbound Access.',
      keyConcepts: [
        {
          term: 'CNAME-розв’язання Private Endpoint і централізовані зони `privatelink.*`',
          detail: 'Розгортання Private Endpoint для `acct.blob.core.windows.net` створює публічний CNAME на `acct.privatelink.blob.core.windows.net` і запис `A` у пов’язаній Private DNS Zone (`privatelink.blob.core.windows.net -> 10.20.4.8`). НІКОЛИ не створюйте дублікати зон `privatelink.blob.core.windows.net` у кожній підписці spoke — тримайте ОДНУ центральну зону Private DNS на кожен тип PaaS у підписці Hub Connectivity і лінкуйте spoke VNet + Resolver VNet.'
        },
        {
          term: 'Пастка фіксованого розподілу портів SNAT у Standard Load Balancer',
          detail: 'Коли ВМ користується правилом Outbound Rule на Standard Load Balancer (типовий розподіл), Azure попередньо нарізає фіксовані блоки портів SNAT на бекенд-ВМ (`1 024` порти при `<=50` ВМ; падає до `128` портів при `>1 000` ВМ!). Одна навантажена ВМ, що відкриває `1 100` одночасних вихідних з’єднань до одного вузла, скидає пакети, поки 99% портів сусідніх ВМ простоюють!'
        },
        {
          term: 'Динамічний пул SNAT в Azure NAT Gateway (64 512 портів/IP)',
          detail: 'Azure NAT Gateway надає до **64 512 портів SNAT на кожен Public IP** (до **16 Public IP** або префікс `/28` -> >1 млн портів SNAT), які динамічно поділяються за запитом між УСІМА ВМ у прикріплених підмережах — без штучного ділення на ВМ і з повною заміною Default Outbound Access.'
        },
        {
          term: 'Мережеві політики Private Endpoint (підтримка NSG та UDR)',
          detail: 'Раніше Private Endpoints повністю оминали NSG і UDR підмережі (`Disabled`). Сучасні підмережі слід переводити на `--private-endpoint-network-policies Enabled` (або `NetworkSecurityGroupEnabled`/`RouteTableEnabled`), щоб Hub-фаєрволи й NSG стабільно контролювали доступ до Private Endpoint.'
        }
      ],
      architectureDetails: [
        'Запобігання розщепленню зон Private DNS через Azure Policy: якщо продуктові команди у Terraform розгортають власні Private DNS Zones (`privatelink.blob.core.windows.net`) у spoke-підписках, spoke A не зможе розв’язати Storage Private Endpoint spoke B. Налаштуйте Azure Policy (`DeployIfNotExists` / `Deny`), яка спрямовує всі `PrivateDnsZoneGroup` виключно до центральної Hub Private DNS Zone.',
        'Ієрархія пріоритетів виходу з підмереж Azure: запам’ятайте точний порядок Azure для виходу в Інтернет: (1) Public IP на рівні NIC ВМ -> (2) **Azure NAT Gateway**, прикріплений до підмережі -> (3) Outbound Rule Standard Load Balancer. Прив’язка NAT Gateway до підмережі АВТОМАТИЧНО перекриває SNAT Standard LB для вихідного трафіку, не зачіпаючи вхідного балансування Standard LB!',
        'Передумови перед підключенням NAT Gateway або централізацією Private DNS: перевірте, що NAT Gateway і підмережа належать одному регіону та сумісній конфігурації зони доступності (`Zone-redundant` чи узгоджена зона); переконайтеся, що VNet-лінки `PrivateDnsZone` не вмикають авто-реєстрацію без потреби; оновіть зовнішні allowlist IP у партнерів на новий Public IP/Prefix NAT Gateway ДО перемикання.',
        'Попередження про операційний ризик: прив’язка Azure NAT Gateway до живої підмережі миттєво змінює вихідну публічну IP-адресу для КОЖНОЇ ВМ у цій підмережі — що ламає зовнішні API з білим списком IP та обриває активні SNAT-сесії через попередній IP Standard LB; так само створення прилінкуваної зони `privatelink.*` без перенесення існуючих записів PaaS породжує `NXDOMAIN`.',
        'Детермінована процедура відкату: (1) перед міграцією вихідного SNAT збережіть попереднє Outbound Rule Standard LB і перелік партнерських allowlist; (2) якщо зовнішні сервіси відхиляють новий Public IP NAT Gateway, відв’яжіть NAT Gateway від підмережі (`az network vnet subnet update --remove natGateway`) для миттєвого повернення на Standard LB; (3) при регресіях Private DNS приберіть помилковий VNet-лінк або запис `A` (`az network private-dns record-set a delete`) і дочекайтеся спливу TTL (`10–300с`).'
      ],
      cliTitles: [
        'Розгортання Azure NAT Gateway і прив’язка до Spoke-підмереж (усунення вичерпання SNAT)',
        'Аудит метрик вичерпання портів SNAT і прив’язок Private DNS Zone (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `az monitor metrics list` на `$SLB_RESOURCE_ID` раніше фіксував сплески збоїв SNAT (`ConnectionState eq Failed > 0`) при пікових запитах API; після підключення `$NATGW_PROD` лічильник `NATGW` `SNATConnectionCount` показує динамічний розподіл у межах 64 512 портів без жодних втрат. `private-dns link vnet list` підтверджує чисте підключення Hub Resolver VNet і Spoke VNet до єдиної центральної зони `privatelink.blob.core.windows.net`.',
      comparisonTable: {
        title: 'Порівняння механізмів вихідного SNAT і приватного доступу Azure',
        headers: ['Сервіс / механізм', 'Модель виділення портів SNAT', 'Дозволено вхідні з’єднання?', 'Вердикт щодо масштабу та вартості'],
        rows: [
          ['Default Outbound Access (Legacy)', 'Неявна нестатична IP Microsoft', 'Ні', 'Виводиться з експлуатації (заблоковано в нових підмережах)'],
          ['Standard LB Outbound Rule', 'Фіксовані блоки на ВМ (128–1 024 порти)', 'Так (за наявності вхідних правил LB)', 'Схильний до вичерпання SNAT при сплеску на одній ВМ'],
          ['Azure NAT Gateway', 'Динамічні 64 512 портів/IP на всю підмережу (до 16 IP)', 'Ні (лише вихідний stateful)', 'Еталонний продуктивний SNAT; нуль простою портів'],
          ['Azure Private Endpoint', 'Повністю усуває SNAT (внутрішній NIC у VNet)', 'Споживач -> PaaS через приватну IP', 'Мінімальна затримка, поза публічним Інтернетом, потрібен Central Private DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Поди AKS або ВМ App Service за Standard Load Balancer отримують таймаути вихідного HTTPS під час пакетних завдань, тоді як CPU й мережева смуга <15%.',
          causes: [
            'Фіксований розподіл портів SNAT Standard LB (`1 024` або менше на ВМ) вичерпався на окремих вузлах (`SnatConnectionCount ConnectionState=Failed > 0`).',
            'Короткоживучі TCP-з’єднання утримуються в `TIME_WAIT` / idle timeout (`4–10 хв`) і не звільняються вчасно.'
          ],
          resolution: [
            'Перевірте `SnatConnectionCount` із фільтром `ConnectionState eq Failed` в Azure Monitor.',
            'Прив’яжіть **Azure NAT Gateway** (`64 512` динамічних портів/IP) до робочої підмережі та оновіть allowlist зовнішніх сервісів на IP NAT Gateway.'
          ]
        },
        {
          symptom: 'Локальні сервери on-prem розв’язують `proddata.blob.core.windows.net` у публічну IP Azure (`20.x.x.x`), тоді як ВМ у Hub VNet бачать `10.20.4.8`.',
          causes: [
            'Локальний DNS не має умовного перенаправлення (conditional forwarder) для `blob.core.windows.net` на Inbound Endpoint Azure DNS Private Resolver (`10.10.0.4`), АБО зона `privatelink.blob.core.windows.net` не прилінкувана до Resolver VNet.',
            'Зверніть увагу: перенаправляйте саме `blob.core.windows.net`, щоб CNAME-ланцюжок коректно розв’язався всередині Azure Resolver.'
          ],
          resolution: [
            'Налаштуйте в AD/BIND умовне перенаправлення `blob.core.windows.net` -> Inbound IP Azure Private Resolver.',
            'Перевірте `private-dns link vnet list`, щоб упевнитися в лінку зони `privatelink.blob.core.windows.net` до Resolver VNet.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ВМ Azure за Standard Load Balancer може вичерпати порти SNAT уже на 1 100 одночасних з’єднаннях до одного API, навіть коли 10 інших ВМ у тому ж пулі недовантажені?',
          a: 'Standard Load Balancer статично нарізає порти SNAT на кожен екземпляр бекенд-ВМ (наприклад, по `1 024` порти для малих пулів і ще менше при масштабуванні). Вільні порти ВМ 2–10 НЕ можуть бути позичені першою ВМ. Azure NAT Gateway вирішує це динамічним пулом у `64 512` портів на Public IP для всієї підмережі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому розгортання дубльованих Private DNS Zones `privatelink.blob.core.windows.net` у кожній підписці spoke ламає централізоване розв’язання з on-premises?',
          a: 'Azure VNet може бути прилінкуваний щонайбільше до ОДНІЄЇ Private DNS Zone з однаковою назвою (`privatelink.blob.core.windows.net`). Якщо Spoke-1 і Spoke-2 створять локальні зони, Hub Private DNS Resolver зможе прилінкуватися лише до ОДНІЄЇ з них — залишаючи Private Endpoints інших spokes невидимими для on-prem. Завжди централізуйте одну зону `privatelink.*` на сервіс у підписці Hub Connectivity.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: централізація `privatelink` DNS і міграція вихідного SNAT на Azure NAT Gateway',
        objectives: [
          'Перевірити масштабування портів SNAT Standard LB проти NAT Gateway та пріоритет виходу.',
          'Підтвердити прив’язку централізованої Private DNS Zone і Private Endpoint Network Policies.'
        ],
        steps: [
          'Підключіть Azure NAT Gateway до тестової підмережі навантажень і переконайтеся в зміні вихідної IP через схвалений тестовий вузол.',
          'Опитайте `SNATConnectionCount` в Azure Monitor і ввімкніть `--private-endpoint-network-policies Enabled` на підмережі ендпоінта.',
          'Прилінкуйте централізовану зону `privatelink.blob.core.windows.net` до spoke і hub resolver VNet та перевірте приватну відповідь `10.x`.'
        ]
      }
    },
    {
      title: 'Architektura stref DNS Azure Private Endpoint oraz wyczerpanie portów SNAT w Standard LB vs NAT Gateway',
      designBrief: 'Scentralizuj strefy Azure Private Link `privatelink.*` z Private Resolver i wyeliminuj wyczerpanie portów SNAT na Standard Load Balancer dzięki Azure NAT Gateway (64 512 portów/IP).',
      overview: 'Korporacyjne obciążenia w Azure zderzają się z dwiema częstymi awariami warstwy platformowej: rozdrobnionym rozwiązywaniem DNS **`privatelink.*`** między hub-and-spoke oraz **wyczerpaniem portów SNAT**, gdy intensywne mikroserwisy współdzielą pulę wychodzącą Azure Standard Load Balancer. Centralizacja Azure Private DNS Zones wraz z Azure DNS Private Resolver zachowuje poprawność certyfikatów TLS w chmurze i on-prem, natomiast **Azure NAT Gateway** (`64 512` dynamicznych portów SNAT na Public IP, do `16` IP) trwale zastępuje sztywny SNAT z Standard LB oraz wycofywany Default Outbound Access.',
      keyConcepts: [
        {
          term: 'Rozwiązywanie CNAME Private Endpoint i scentralizowane strefy `privatelink.*`',
          detail: 'Wdrożenie Private Endpoint dla `acct.blob.core.windows.net` tworzy publiczny rekord CNAME wskazujący na `acct.privatelink.blob.core.windows.net` oraz rekord `A` w powiązanej Private DNS Zone (`privatelink.blob.core.windows.net -> 10.20.4.8`). NIGDY nie twórz zduplikowanych stref `privatelink.blob.core.windows.net` per subskrypcja spoke — utrzymuj JEDNĄ centralną strefę Private DNS per usługa PaaS w subskrypcji Hub Connectivity i linkuj VNet spokes + Resolver VNet.'
        },
        {
          term: 'Pułapka sztywnego przydziału portów SNAT w Standard Load Balancer',
          detail: 'Gdy VM korzysta z reguły Outbound Rule w Standard Load Balancer (domyślna alokacja), Azure z góry przydziela stałe bloki portów SNAT na maszynę backendową (`1 024` porty przy `<=50` VM; spada do `128` portów przy `>1 000` VM!). Jedna obciążona VM otwierająca `1 100` jednoczesnych połączeń do tego samego celu traci pakiety, podczas gdy 99% portów sąsiednich VM leży odłogiem!'
        },
        {
          term: 'Dynamiczna pula SNAT w Azure NAT Gateway (64 512 portów/IP)',
          detail: 'Azure NAT Gateway przydziela do **64 512 portów SNAT na każdy Public IP** (do **16 Public IP** lub prefiks `/28` -> >1 mln portów SNAT) dynamicznie na żądanie dla WSZYSTKICH VM w podpiętych podsieciach — bez sztywnych podziałów per VM i czysto zastępując wycofywany Default Outbound Access.'
        },
        {
          term: 'Polityki sieciowe Private Endpoint (obsługa NSG i UDR)',
          detail: 'Dawniej Private Endpoints całkowicie omijały NSG i UDR podsieci (`Disabled`). Nowoczesne podsieci powinny ustawiać `--private-endpoint-network-policies Enabled` (lub `NetworkSecurityGroupEnabled`/`RouteTableEnabled`), by zapory Hub i NSG spójnie kontrolowały ruch do Private Endpoint.'
        }
      ],
      architectureDetails: [
        'Zapobieganie rozbiciu stref Private DNS przez Azure Policy: jeśli zespoły produktowe w Terraform tworzą własne Private DNS Zones (`privatelink.blob.core.windows.net`) w subskrypcjach spoke, spoke A nie rozwiąże Storage Private Endpoint ze spoke B. Wymuś przez Azure Policy (`DeployIfNotExists` / `Deny`) rejestrację wszystkich `PrivateDnsZoneGroup` wyłącznie w centralnej Hub Private DNS Zone.',
        'Hierarchia pierwszeństwa ruchu wychodzącego w podsieciach Azure: zapamiętaj dokładną kolejność wyjścia do Internetu: (1) Public IP bezpośrednio na karcie NIC VM -> (2) **Azure NAT Gateway** podpięty do podsieci -> (3) Outbound Rule Standard Load Balancer. Podłączenie NAT Gateway do podsieci AUTOMATYCZNIE nadpisuje domyślny SNAT Standard LB dla wyjścia, nie naruszając równoważenia przychodzącego Standard LB!',
        'Warunki wstępne przed podpięciem NAT Gateway lub centralizacją Private DNS: potwierdź zgodność regionu i strefy dostępności NAT Gateway oraz podsieci (`Zone-redundant` vs spójna strefa); upewnij się, że linki VNet w `PrivateDnsZone` nie włączają zbędnej autorejestracji; dopisz nowy Public IP/Prefix NAT Gateway do zewnętrznych list dozwolonych IP u partnerów PRZED przełączeniem.',
        'Ostrzeżenie o ryzyku operacyjnym: przypisanie Azure NAT Gateway do aktywnej podsieci natychmiast zmienia wychodzący publiczny adres IP dla KAŻDEJ VM w tej podsieci — zrywając integracje API chronione listą IP oraz czynne sesje SNAT na dotychczasowym IP Standard LB; podobnie podpięcie strefy `privatelink.*` bez migracji istniejących wpisów PaaS skutkuje błędami `NXDOMAIN`.',
        'Deterministyczna procedura rollbacku: (1) przed migracją ruchu wychodzącego zachowaj poprzednią Outbound Rule Standard LB oraz listę zewnętrznych allowlist; (2) jeśli partnerzy zewnętrzni odrzucają nowy Public IP NAT Gateway, odłącz NAT Gateway od podsieci (`az network vnet subnet update --remove natGateway`), aby ruch natychmiast wrócił na Standard LB; (3) przy regresjach Private DNS usuń błędny link VNet lub wpis `A` (`az network private-dns record-set a delete`) i odczekaj krótki TTL (`10–300 s`).'
      ],
      cliTitles: [
        'Wdrożenie Azure NAT Gateway i podpięcie do podsieci Spoke (naprawa wyczerpania SNAT)',
        'Audyt metryk wyczerpania portów SNAT oraz powiązań Private DNS Zone (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `az monitor metrics list` dla `$SLB_RESOURCE_ID` wcześniej rejestrował błędy SNAT (`ConnectionState eq Failed > 0`) przy skokach ruchu API; po podłączeniu `$NATGW_PROD` metryka `NATGW` `SNATConnectionCount` wykazuje płynne dynamiczne wykorzystanie w puli 64 512 portów bez zrzutów. `private-dns link vnet list` potwierdza spójne dowiązanie Hub Resolver VNet oraz Spoke VNet do jednej centralnej strefy `privatelink.blob.core.windows.net`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów wychodzącego SNAT i prywatnego dostępu w Azure',
        headers: ['Usługa / mechanizm', 'Model przydziału portów SNAT', 'Czy dozwolony ruch przychodzący?', 'Werdykt dotyczący skali i kosztów'],
        rows: [
          ['Default Outbound Access (Legacy)', 'Niejawne niestatyczne IP Microsoftu', 'Nie', 'Wycofywane (zablokowane w nowych podsieciach)'],
          ['Standard LB Outbound Rule', 'Stałe bloki per VM (128–1 024 porty)', 'Tak (jeśli istnieją reguły przychodzące LB)', 'Podatne na wyczerpanie SNAT przy spiętrzeniu na jednej VM'],
          ['Azure NAT Gateway', 'Dynamiczne 64 512 portów/IP współdzielone w podsieci (do 16 IP)', 'Nie (wyłącznie stanowy ruch wychodzący)', 'Wzorcowy produkcyjny SNAT; zero marnowanych portów'],
          ['Azure Private Endpoint', 'Eliminuje SNAT całkowicie (wewnętrzny NIC w VNet)', 'Konsument -> PaaS po prywatnym IP', 'Najniższe opóźnienie, poza publicznym Internetem, wymaga Central Private DNS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pody AKS lub maszyny App Service za Standard Load Balancer tracą wychodzące połączenia HTTPS przez timeout podczas zadań wsadowych przy użyciu CPU i sieci <15%.',
          causes: [
            'Sztywny przydział portów SNAT na maszynę w Standard LB (`1 024` lub mniej) wyczerpał się na pojedynczych węzłach (`SnatConnectionCount ConnectionState=Failed > 0`).',
            'Krótkotrwałe połączenia TCP zalegają w `TIME_WAIT` / idle timeout (`4–10 min`) bez szybkiego zwalniania.'
          ],
          resolution: [
            'Sprawdź `SnatConnectionCount` z filtrem `ConnectionState eq Failed` w Azure Monitor.',
            'Podepnij **Azure NAT Gateway** (`64 512` dynamicznych portów/IP) do podsieci obciążeń i zaktualizuj zewnętrzne listy dozwolonych IP.'
          ]
        },
        {
          symptom: 'Serwery on-premises rozwiązują `proddata.blob.core.windows.net` do publicznego IP Azure (`20.x.x.x`), podczas gdy VM w Hub VNet otrzymują `10.20.4.8`.',
          causes: [
            'Lokalny DNS nie posiada warunkowego przekazywania (conditional forwarder) dla `blob.core.windows.net` do Inbound Endpoint Azure DNS Private Resolver (`10.10.0.4`), LUB strefa `privatelink.blob.core.windows.net` nie jest podpięta do Resolver VNet.',
            'Uwaga: przekieruj właśnie domenę `blob.core.windows.net`, by łańcuch CNAME został rozwiązany poprawnie wewnątrz Azure Resolver.'
          ],
          resolution: [
            'Skonfiguruj w lokalnym AD/BIND przekazywanie warunkowe `blob.core.windows.net` -> Inbound IP Azure Private Resolver.',
            'Sprawdź `private-dns link vnet list`, czy strefa `privatelink.blob.core.windows.net` jest podpięta do Resolver VNet.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego maszyna VM w Azure za Standard Load Balancer potrafi wyczerpać porty SNAT już przy 1 100 jednoczesnych połączeniach do jednego API, mimo że 10 innych VM w tej samej puli nic nie robi?',
          a: 'Standard Load Balancer przydziela porty SNAT statycznie z góry per instancja VM w puli backendowej (np. po `1 024` porty dla małych pul i jeszcze mniej przy większych). Wolne porty maszyn 2–10 NIE mogą zostać pożyczone przez VM 1. Azure NAT Gateway rozwiązuje ten problem dynamiczną pulą `64 512` portów na Public IP współdzieloną w całej podsieci.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego tworzenie zduplikowanych Private DNS Zones `privatelink.blob.core.windows.net` w każdej subskrypcji spoke psuje centralne rozwiązywanie nazw z on-premises?',
          a: 'Azure VNet może być powiązany z maksymalnie JEDNĄ Private DNS Zone o tej samej nazwie (`privatelink.blob.core.windows.net`). Jeśli Spoke-1 i Spoke-2 utworzą własne strefy lokalne, Hub Private DNS Resolver podepnie się tylko do JEDNEJ z nich — ukrywając Private Endpoints pozostałych spoke przed ruchem z on-prem. Zawsze utrzymuj jedną centralną strefę `privatelink.*` na usługę w subskrypcji Hub Connectivity.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: centralizacja `privatelink` DNS i migracja wychodzącego SNAT do Azure NAT Gateway',
        objectives: [
          'Zweryfikować skalowanie portów SNAT Standard LB vs NAT Gateway oraz pierwszeństwo wyjścia.',
          'Potwierdzić linkowanie scentralizowanej Private DNS Zone i Private Endpoint Network Policies.'
        ],
        steps: [
          'Podepnij Azure NAT Gateway do testowej podsieci obciążeń i potwierdź zmianę wychodzącego publicznego IP wobec zatwierdzonego celu testowego.',
          'Sprawdź `SNATConnectionCount` w Azure Monitor i włącz `--private-endpoint-network-policies Enabled` w podsieci endpointu.',
          'Powiąż scentralizowaną strefę `privatelink.blob.core.windows.net` ze spoke i hub resolver VNet oraz zweryfikuj prywatną odpowiedź `10.x`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: cloud / cloud-finops-flowlogs-observability
  // =========================================================================
  regTopic(
    'cloud',
    'cloud-finops-flowlogs-observability',
    {
      title: 'AWS VPC Flow Logs v5 / Azure VNet Flow Logs + Traffic Analytics, міжзонний FinOps і діагностика вихідного трафіку',
      designBrief: 'Виявляйте тихі скидання пакетів і багатомільйонні міжзонні витоки трафіку за допомогою AWS VPC Flow Logs v5 (`traffic-path`/`pkt-dstaddr`) та Azure VNet Flow Logs + Traffic Analytics.',
      overview: 'Хмарна мережева інженерія не обмежується досяжністю — невидимий **міжзонний трансфер даних (`$0.02/GB` в обидва боки)**, неконтрольований вихід через NAT Gateway (`$0.045/GB`) і шумні скани `REJECT` регулярно подвоюють місячні рахунки, приховуючи інциденти безпеки. Використання кастомних полів **AWS VPC Flow Logs v5** (`pkt-srcaddr`, `pkt-dstaddr`, `flow-direction`, `traffic-path`) та **Azure VNet Flow Logs + Traffic Analytics** (наступник NSG Flow Logs, що виводяться з експлуатації) перетворює сирі метадані L3/L4 на точні докази для FinOps і безпеки.',
      keyConcepts: [
        {
          term: 'Кастомні поля AWS VPC Flow Logs v5 (`pkt-*` і `traffic-path`)',
          detail: 'Типові Flow Logs v2 показують лише `srcaddr`/`dstaddr` (після NAT/ENI) й приховують сервісний контекст AWS. **Формат v5** додає `pkt-srcaddr`/`pkt-dstaddr` (справжні IP подів/клієнтів за NAT/NLB/EKS), `az-id`, `flow-direction` (`ingress`/`egress`), `pkt-dst-aws-service` (`S3`, `EC2`) і `traffic-path` (`1`=внутрішній VPC, `2`=IGW, `7`=TGW, `8`=VPC Endpoint) — миттєво викриваючи витік S3 через NAT Gateway замість Gateway Endpoint!'
        },
        {
          term: 'Azure VNet Flow Logs v2 проти застарілих NSG Flow Logs',
          detail: 'Microsoft виводить з експлуатації **NSG Flow Logs** (створення вимкнено з червня 2025, повне закриття — вересень 2027) на користь **VNet Flow Logs** на рівні Virtual Network / Subnet / NIC. VNet Flow Logs фіксують УСІ IP-потоки навіть у підмережах без NSG і через Private Endpoints/Load Balancers у форматі Parquet/JSON із фазою потоку (`B`/`C`/`E`).'
        },
        {
          term: 'Azure Traffic Analytics та аналітика загроз / міжзонного трафіку',
          detail: 'Увімкнення **Traffic Analytics** (агрегація 10 або 60 хвилин) передає VNet Flow Logs у Log Analytics для збагачення сирих IP топологією Azure — виявляючи головні міжрегіональні/міжзонні пари, відкриті порти та збіги зі шкідливими IP від Microsoft Threat Intelligence.'
        },
        {
          term: 'Атрибуція витрат міжзонного трафіку та виходу (FinOps)',
          detail: 'Кожен міжзонний пакет в AWS (`us-east-1a -> us-east-1b`) або Azure (`Zone 1 -> Zone 2`) створює витрати на трансфер (`~$0.01/GB` вихід + `$0.01/GB` вхід = `$0.02/GB` сумарно, плюс `$0.02/GB` на TGW!). Flow Logs, партиціоновані за `az-id` і `bytes`, дозволяють FinOps-командам точно підрахувати GB/міс на пару сервісів і впровадити AZ-афінність.'
        }
      ],
      architectureDetails: [
        'Чому Parquet + S3 партиціонування вигідніше за сирі текстові логи в CloudWatch на масштабі: стримінг багатогігабітних Flow Logs у CloudWatch Logs коштує `$0.50/GB` за прийом даних — часто дорожче за сам міжзонний витік! Запис AWS Flow Logs v5 прямо в S3 у форматі **Apache Parquet** із **Hive-сумісними погодинними партиціями** дає змогу виконувати SQL-запити AWS Athena за копійки.',
        'Розшифрування `traffic-path` і `pkt-dst-aws-service` для вилову витоків NAT: SQL-запит Athena `WHERE pkt_dst_aws_service = \'S3\' AND traffic_path = \'2\'` (шлях IGW/NAT GW) миттєво підраховує, скільки терабайтів бекапів S3 сплачують `$0.045/GB` обробки NAT замість `$0/GB` через Gateway Endpoint (`traffic_path = \'8\'`).',
        'Передумови перед увімкненням Flow Logs або Traffic Analytics в організації: виключіть шумні перевірки здоров’я чи застосовуйте інтервал `60 хвилин` на багатотерабайтних хабах (тарифікація обробки Traffic Analytics та прийому в Log Analytics росте лінійно з обсягом); задайте правила життєвого циклу S3 (`30–90 днів`) та Storage Account; надайте сервісні права KMS/CMK.',
        'Попередження про операційний ризик: увімкнення неагрегованих 1-хвилинних Flow Logs і Traffic Analytics на 40 Gbps Central Inspection Hub без лімітів зберігання генерує рахунки за Log Analytics / S3 (`>$10 тис./міс`), що перевищують сам витік FinOps.',
        'Детермінована процедура відкату: (1) якщо витрати на збір Flow Logs різко зросли, вимкніть чи приглушіть високооб’ємну підписку (`aws ec2 delete-flow-logs` / `az network watcher flow-log update --enabled false`) або збільште інтервал агрегації з `60s` до `600s` (`10 хв`), а Traffic Analytics із `10m` до `60m`; (2) архіви Parquet збережіть офлайн для подальшого SQL-розбору.'
      ],
      cliTitles: [
        'Увімкнення AWS VPC Flow Logs v5 (Parquet у S3) і SQL-пошук витоків Cross-AZ / NAT',
        'Увімкнення Azure VNet Flow Logs + Traffic Analytics та запит топ-джерел (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): запит Athena до VPC Flow Logs v5 повертає `pkt_dst_aws_service: S3, traffic_path: 2, total_gb: 14,820.45`, одразу викриваючи відсутність S3 Gateway Endpoint (~$667/міс лише за обробку NAT), тоді як KQL `NTANetAnalytics` ранжує найбільші вихідні потоки (`SrcIp -> DestIp`) і блокування `FlowStatus_s: D`.',
      comparisonTable: {
        title: 'Порівняння спостережуваності AWS VPC Flow Logs v5 та Azure VNet Flow Logs',
        headers: ['Можливість', 'AWS VPC Flow Logs (v5)', 'Azure VNet Flow Logs + Traffic Analytics', 'Вплив на FinOps і діагностику'],
        rows: [
          ['Оригінальний IP пода/клієнта (до NAT)', 'Поля `pkt-srcaddr` / `pkt-dstaddr`', 'Фіксує внутрішні NIC ВМ і Private Endpoints', 'Виявляє справжнє джерело за NAT GW / NLB / EKS'],
          ['Атрибуція шляху', '`traffic-path` (`1`..`8`) + `pkt-dst-aws-service`', 'Топологія Traffic Analytics + Public IP контекст', 'Ловить витоки S3/Storage в обхід Endpoint'],
          ['Рекомендований формат/сховище', 'S3 Apache Parquet + погодинні Hive-партиції', 'Storage Account + Log Analytics (60m TA)', 'Мінімізує ціну логів порівняно з сирим CloudWatch'],
          ['Застарілі технології', 'Переходьте з типового v2 на кастомний v5', 'Мігруйте З NSG Flow Logs (закриття 2025–2027)', 'Забезпечує сумісність автоматизованих аудитів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Запити Athena до Flow Logs показують у `srcaddr` IP самого NAT Gateway, приховуючи, який саме мікросервіс EC2 створив вихідний спалах у 20 ТБ.',
          causes: [
            'Flow Logs були налаштовані в типовому форматі **Version 2** (лише `srcaddr`/`dstaddr`), який фіксує перетрансльований ENI NAT на публічній підмережі.',
            'Або логування ввімкнули тільки на підмережі NAT Gateway замість рівня всього VPC чи приватних підмереж.'
          ],
          resolution: [
            'Перестворіть VPC Flow Log із кастомним форматом **v5**, включивши `${pkt-srcaddr}` і `${pkt-dstaddr}` на рівні VPC.',
            'Зіставте `pkt-srcaddr` із власниками подів EKS / інстансів EC2 в Athena.'
          ]
        },
        {
          symptom: 'Azure NSG Flow Logs не створюються в нових підписках або пропускають трафік у підмережах без NSG.',
          causes: [
            'Azure виводить з експлуатації NSG Flow Logs (створення вимкнено з червня 2025), і NSG Flow Logs сліпі в підмережах без прикріпленого NSG.',
            'Брандмауер Storage Account блокує доступ довіреного сервісу Microsoft Network Watcher.'
          ],
          resolution: [
            'Розгорніть **Azure VNet Flow Logs** (`az network watcher flow-log create --vnet ...`) замість NSG Flow Logs.',
            'Дозвольте `AzureServices` / довірений доступ Network Watcher у фаєрволі цільового Storage Account.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AWS VPC Flow Logs v2 не допомагають знайти приватний EC2-інстанс за гігантським рахунком NAT Gateway, і які поля v5 це виправляють?',
          a: 'Типові логи v2 записують лише `${srcaddr}` та `${dstaddr}` — тож на зовнішньому ENI NAT Gateway у `${srcaddr}` стоїть IP самого NAT Gateway, ховаючи окремі приватні інстанси. Додавання полів v5 **`${pkt-srcaddr}`**, **`${pkt-dstaddr}`**, **`${traffic-path}`** і **`${pkt-dst-aws-service}`** розкриває справжній інстанс-ініціатор і точний маршрут виходу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Microsoft запровадила Azure VNet Flow Logs на заміну NSG Flow Logs?',
          a: 'NSG Flow Logs фіксували потоки лише там, де підключено Network Security Group, залишаючи сліпі зони в незахищених підмережах, шлюзах ExpressRoute/VPN і старіших Private Endpoints — до того ж NSG Flow Logs заплановано до виведення (2025–2027). VNet Flow Logs рівномірно працюють на рівні VNet/Subnet/NIC для всього трафіку віртуальної мережі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: увімкнення VPC Flow Logs v5 / VNet Flow Logs і FinOps-аудит Cross-AZ',
        objectives: [
          'Налаштувати Flow Logs v5 у Parquet (`pkt-*` + `traffic-path`) та VNet Flow Logs v2.',
          'Виявити міжзонний трансфер даних і витоки S3 через NAT Gateway засобами SQL/KQL.'
        ],
        steps: [
          'Створіть AWS VPC Flow Log v5 із записом у S3 Parquet із Hive-партиціями (або перевірте рядок форматування у тестовому VPC).',
          'Перевірте SQL-запит Athena з групуванням `SUM(bytes)` за `traffic_path` та `az_id` для виявлення нелокального трафіку між AZ.',
          'Перевірте `az network watcher flow-log list` в Azure, щоб переконатися в переході з NSG Flow Logs на VNet Flow Logs.'
        ]
      }
    },
    {
      title: 'AWS VPC Flow Logs v5 / Azure VNet Flow Logs + Traffic Analytics, między-AZ FinOps i analiza ruchu wychodzącego',
      designBrief: 'Wykrywaj ciche zrzuty pakietów i kosztowne wycieki między-AZ dzięki AWS VPC Flow Logs v5 (`traffic-path`/`pkt-dstaddr`) oraz Azure VNet Flow Logs + Traffic Analytics.',
      overview: 'Inżynieria sieci chmurowych nie kończy się na osiągalności — niewidoczny **międzystrefowy transfer danych (`$0.02/GB` w obie strony)**, niekontrolowany ruch przez NAT Gateway (`$0.045/GB`) i szumiące skany `REJECT` potrafią podwoić miesięczne rachunki przy jednoczesnym maskowaniu incydentów bezpieczeństwa. Wykorzystanie niestandardowych pól **AWS VPC Flow Logs v5** (`pkt-srcaddr`, `pkt-dstaddr`, `flow-direction`, `traffic-path`) oraz **Azure VNet Flow Logs + Traffic Analytics** (następcy wycofywanych NSG Flow Logs) zamienia surowe metadane L3/L4 w precyzyjne dowody dla FinOps i bezpieczeństwa.',
      keyConcepts: [
        {
          term: 'Niestandardowe pola AWS VPC Flow Logs v5 (`pkt-*` i `traffic-path`)',
          detail: 'Domyślne Flow Logs v2 pokazują jedynie `srcaddr`/`dstaddr` (widok po NAT/ENI) i ukrywają kontekst usług AWS. **Format v5** dodaje `pkt-srcaddr`/`pkt-dstaddr` (prawdziwe IP podów/klientów za NAT/NLB/EKS), `az-id`, `flow-direction` (`ingress`/`egress`), `pkt-dst-aws-service` (`S3`, `EC2`) i `traffic-path` (`1`=wewnątrz VPC, `2`=IGW, `7`=TGW, `8`=VPC Endpoint) — natychmiast ujawniając ruch S3 wyciekający przez NAT Gateway zamiast Gateway Endpoint!'
        },
        {
          term: 'Azure VNet Flow Logs v2 vs wycofywane NSG Flow Logs',
          detail: 'Microsoft wycofuje **NSG Flow Logs** (tworzenie wyłączone od czerwca 2025, pełne wygaszenie we wrześniu 2027) na rzecz **VNet Flow Logs** podpinanych bezpośrednio na poziomie Virtual Network / Subnet / NIC. VNet Flow Logs rejestrują WSZYSTKIE przepływy IP — nawet w podsieciach bez NSG oraz przez Private Endpoints/Load Balancers — w formacie Parquet/JSON ze stanem przepływu (`B`/`C`/`E`).'
        },
        {
          term: 'Azure Traffic Analytics i wykrywanie ruchu złośliwego / między-AZ',
          detail: 'Włączenie **Traffic Analytics** (agregacja 10- lub 60-minutowa) przesyła VNet Flow Logs do Log Analytics, wzbogacając surowe adresy IP o topologię Azure — wskazując głównych rozmówców międzyregionowych/między-AZ, otwarte porty publiczne i trafienia ze złośliwych IP według Microsoft Threat Intelligence.'
        },
        {
          term: 'Atrybucja kosztów między-AZ oraz ruchu wychodzącego (FinOps)',
          detail: 'Każdy pakiet przechodzący między strefami w AWS (`us-east-1a -> us-east-1b`) lub Azure (`Zone 1 -> Zone 2`) generuje opłaty za transfer (`~$0.01/GB` wyjście + `$0.01/GB` wejście = `$0.02/GB` łącznie, plus `$0.02/GB` w TGW!). Flow Logs partycjonowane według `az-id` i `bytes` pozwalają zespołom FinOps policzyć dokładne GB/mies. na parę usług i wymusić lokalność strefową.'
        }
      ],
      architectureDetails: [
        'Dlaczego Parquet + partycjonowanie S3 bije surowe logi tekstowe w CloudWatch w dużej skali: strumieniowanie wielogigabitowych Flow Logs do CloudWatch Logs kosztuje `$0.50/GB` za przyjęcie danych — często więcej niż sam wyciek między-AZ! Zapisywanie AWS Flow Logs v5 bezpośrednio do S3 w formacie **Apache Parquet** z **partycjami godzinowymi zgodnymi z Hive** pozwala na bezserwerowe zapytania AWS Athena za ułamek kosztu CloudWatch.',
        'Dekodowanie `traffic-path` i `pkt-dst-aws-service` do łapania wycieków NAT: zapytanie SQL w Athena `WHERE pkt_dst_aws_service = \'S3\' AND traffic_path = \'2\'` (ścieżka IGW/NAT GW) natychmiast wylicza, ile terabajtów kopii S3 płaci `$0.045/GB` za przetwarzanie NAT zamiast `$0/GB` przez Gateway Endpoint (`traffic_path = \'8\'`).',
        'Warunki wstępne przed włączeniem Flow Logs lub Traffic Analytics w całej organizacji: odfiltruj głośne sondy kondycji lub ustaw ostrożnie interwał `60-minutowy` na wieloterabajtowych hubach (koszt przetwarzania Traffic Analytics i Log Analytics rośnie liniowo z wolumenem); skonfiguruj reguły retencji cyklu życia S3 (`30–90 dni`) oraz Storage Account; nadaj uprawnienia KMS/CMK dla usług logujących.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie niezagregowanych 1-minutowych Flow Logs i Traffic Analytics na 40 Gbps Central Inspection Hub bez limitów retencji generuje rachunki za Log Analytics / S3 (`>$10 tys./mies.`), przekraczające koszt badanego wycieku FinOps.',
        'Deterministyczna procedura rollbacku: (1) jeśli koszty zbierania Flow Logs gwałtownie rosną, wyłącz lub ogranicz głośną subskrypcję (`aws ec2 delete-flow-logs` / `az network watcher flow-log update --enabled false`) albo zmień `max-aggregation-interval` z `60s` na `600s` (`10 min`) i interwał Traffic Analytics z `10m` na `60m`; (2) zachowaj archiwa Parquet offline do analizy SQL po incydencie.'
      ],
      cliTitles: [
        'Włączenie AWS VPC Flow Logs v5 (Parquet w S3) i zapytanie SQL o wycieki Cross-AZ / NAT',
        'Włączenie Azure VNet Flow Logs + Traffic Analytics i analiza topowych rozmówców (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): zapytanie Athena na VPC Flow Logs v5 zwraca `pkt_dst_aws_service: S3, traffic_path: 2, total_gb: 14,820.45`, natychmiast ujawniając brakujący S3 Gateway Endpoint (~$667/mies. samego przetwarzania NAT), podczas gdy KQL `NTANetAnalytics` szereguje największe przepływy wychodzące (`SrcIp -> DestIp`) i odrzucenia `FlowStatus_s: D`.',
      comparisonTable: {
        title: 'Porównanie obserwowalności AWS VPC Flow Logs v5 i Azure VNet Flow Logs',
        headers: ['Możliwość', 'AWS VPC Flow Logs (v5)', 'Azure VNet Flow Logs + Traffic Analytics', 'Wpływ na FinOps i diagnostykę'],
        rows: [
          ['Oryginalne IP poda/klienta (przed NAT)', 'Pola `pkt-srcaddr` / `pkt-dstaddr`', 'Rejestruje wewnętrzne NIC VM i Private Endpoints', 'Ujawnia prawdziwego nadawcę za NAT GW / NLB / EKS'],
          ['Atrybucja ścieżki', '`traffic-path` (`1`..`8`) + `pkt-dst-aws-service`', 'Topologia Traffic Analytics + kontekst Public IP', 'Wychwytuje wycieki S3/Storage omijające Endpointy'],
          ['Zalecany format i magazyn', 'S3 Apache Parquet + partycje godzinowe Hive', 'Storage Account + Log Analytics (60m TA)', 'Minimalizuje koszt logowania względem surowego CloudWatch'],
          ['Wycofywane rozwiązania', 'Przejdź z domyślnego v2 na własne v5', 'Migruj Z NSG Flow Logs (wygaszane 2025–2027)', 'Chroni ciągłość zautomatyzowanych audytów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapytania Athena na Flow Logs wskazują IP samego NAT Gateway jako `srcaddr`, ukrywając, która instancja EC2 wygenerowała 20 TB ruchu wychodzącego.',
          causes: [
            'Flow Logs skonfigurowano w domyślnym formacie **Version 2** (tylko `srcaddr`/`dstaddr`), który w podsieci publicznej zapisuje przetłumaczony ENI NAT.',
            'Lub logowanie włączono wyłącznie na podsieci NAT Gateway zamiast na całym VPC czy podsieciach prywatnych.'
          ],
          resolution: [
            'Utwórz ponownie VPC Flow Log w niestandardowym formacie **v5**, dodając `${pkt-srcaddr}` i `${pkt-dstaddr}` na poziomie VPC.',
            'Skoreluj `pkt-srcaddr` z właścicielami podów EKS / instancji EC2 w Athena.'
          ]
        },
        {
          symptom: 'Azure NSG Flow Logs nie dają się wdrożyć w nowych subskrypcjach lub pomijają ruch w podsieciach bez NSG.',
          causes: [
            'Azure wycofuje NSG Flow Logs (tworzenie zablokowane od czerwca 2025), a NSG Flow Logs nie widzą ruchu w podsieciach bez przypisanego NSG.',
            'Zapora Storage Account blokuje dostęp zaufanej usługi Microsoft Network Watcher.'
          ],
          resolution: [
            'Wdróż **Azure VNet Flow Logs** (`az network watcher flow-log create --vnet ...`) zamiast NSG Flow Logs.',
            'Zezwól na dostęp `AzureServices` / zaufanego Network Watcher w zaporze docelowego Storage Account.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AWS VPC Flow Logs v2 zawodzą przy ustalaniu, która prywatna instancja EC2 wygenerowała wysoki rachunek NAT Gateway, i które pola v5 rozwiązują ten problem?',
          a: 'Domyślne logi v2 rejestrują wyłącznie `${srcaddr}` i `${dstaddr}` — więc na zewnętrznym ENI NAT Gateway pole `${srcaddr}` zawiera IP samego NAT Gateway, maskując poszczególne prywatne instancje. Dodanie pól v5 **`${pkt-srcaddr}`**, **`${pkt-dstaddr}`**, **`${traffic-path}`** oraz **`${pkt-dst-aws-service}`** ujawnia prawdziwą instancję inicjującą i dokładną ścieżkę wyjścia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Microsoft wprowadził Azure VNet Flow Logs jako następcę NSG Flow Logs?',
          a: 'NSG Flow Logs rejestrowały ruch wyłącznie tam, gdzie przypięto Network Security Group, pozostawiając martwe pola w podsieciach bez NSG, na bramach ExpressRoute/VPN i starszych Private Endpoints — ponadto NSG Flow Logs zaplanowano do wycofania (2025–2027). VNet Flow Logs działają jednolicie w warstwie VNet/Subnet/NIC dla całego ruchu sieci wirtualnej.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: włączenie VPC Flow Logs v5 / VNet Flow Logs i audyt FinOps Cross-AZ',
        objectives: [
          'Skonfigurować Flow Logs v5 w Parquet (`pkt-*` + `traffic-path`) oraz VNet Flow Logs v2.',
          'Zidentyfikować międzystrefowy transfer danych i wycieki S3 przez NAT Gateway za pomocą SQL/KQL.'
        ],
        steps: [
          'Utwórz AWS VPC Flow Log v5 zapisujący do S3 Parquet z partycjami Hive (lub zweryfikuj ciąg formatu w testowym VPC).',
          'Przetestuj zapytanie SQL w Athena grupujące `SUM(bytes)` po `traffic_path` i `az_id`, aby wykryć ruch przekraczający strefy AZ.',
          'Sprawdź `az network watcher flow-log list` w Azure, potwierdzając migrację ze starych NSG Flow Logs do VNet Flow Logs.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: aruba / aruba-cx-vsx-upgrade-splitbrain
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-cx-vsx-upgrade-splitbrain',
    {
      title: 'AOS-CX VSX: послідовність Live Upgrade, `vsx-sync`, ISL Link-Up Delay, Keepalive UDP/7678 і Active Gateway',
      designBrief: 'Проводьте безперебійні оновлення VSX (`vsx update-software`), запобігаючи split-brain через виділений UDP/7678 Keepalive, ISL linkup-delay і синхронізацію Active Gateway.',
      overview: 'Aruba Virtual Switching Extension (VSX) підтримує дві повністю незалежні площини керування (`Primary` і `Secondary`), синхронізовані через OVSDB (`vsx-sync`) поверх L2 Inter-Switch Link (ISL) та контрольовані позасмуговим **Keepalive (`UDP/7678`)**. Таке розділення уможливлює справжні **безшовні Live Upgrades (`vsx update-software`)** і активний **Active Gateway** L3 — проте помилки в `linkup-delay`, прокладання Keepalive крізь ISL або пропущені класи `vsx-sync` здатні спричинити split-brain.',
      keyConcepts: [
        {
          term: 'Запобігання Split-Brain у VSX (ISL проти Keepalive UDP/7678)',
          detail: 'Якщо **ISL** падає, а **Keepalive (UDP/7678)** залишається UP, вузол **Secondary** бачить, що Primary живий (`Keepalive=UP`), і **адміністративно вимикає всі свої VSX MC-LAG**, щоб уникнути дублювання MAC/IP (Primary лишається активним). Якщо ж Keepalive ТАКОЖ падає разом із ISL або до нього, ЖОДЕН комутатор не знає стан сусіда — виникає **Dual-Active Split-Brain**!'
        },
        {
          term: 'Послідовність Live Upgrade VSX (`vsx update-software`)',
          detail: 'Запуск `vsx update-software` з Primary автоматично спершу оновлює **Secondary** (плавно виводить MC-LAG через LACP, перезавантажує Secondary на новий образ AOS-CX, чекає ISL + `linkup-delay` + збіжності маршрутів), перевіряє `vsx-sync` і `Peer Sync`, після чого чисто оновлює **Primary**, поки трафік тримається на Secondary.'
        },
        {
          term: 'Таймер утримання ISL `linkup-delay` при перезавантаженні',
          detail: 'Після ребуту комутатора VSX фізичні порти піднімаються на секунди раніше, ніж встановляться суміжності OSPF/BGP і синхронізуються таблиці MAC/ARP через ISL. `linkup-delay` (типово `180` с, налаштовується `0–1800с`) тримає даунлінки VSX MC-LAG вимкненими до повної стабілізації площини керування — запобігаючи чорним дірам.'
        },
        {
          term: 'Вибіркові класи `vsx-sync` і синхронізація Active Gateway',
          detail: '`vsx-sync` дзеркалює класи конфігурації OVSDB (`vlans`, `stp-global`, `mclag-interfaces`, `bgp`, `ospf`, `active-gateways`, `loop-protect`) з Primary на Secondary. Параметр `active-gateway ip <gw> mac <vmac>` синхронізує однаковий anycast virtual MAC/IP на обох SVI, забезпечуючи локальну маршрутизацію без затримок VRRP.'
        }
      ],
      architectureDetails: [
        'Правило незалежності шляху Keepalive: НІКОЛИ не маршрутизуйте VSX Keepalive (`UDP/7678`) через ISL або через підключений нижній комутатор доступу цієї ж пари VSX! Термінуйте Keepalive на виділених портах `mgmt` VRF або незалежному L3 `/30` лінку, щоб фізичний обрив ISL не розірвав Keepalive одночасно.',
        'Ризик одиночних портів (Orphan Ports) при відновленні split-brain: сервери/фаєрволи, підключені ЛИШЕ до Secondary VSX (без MC-LAG), залишаються UP при вимкненні MC-LAG на Secondary через падіння ISL, проте втрачають зв’язок із боку Primary, якщо VLAN проходили лише через зниклий ISL. Завжди підключайте критичні вузли через VSX LAG (`lag <id> multi-chassis`).',
        'Передумови перед запуском `vsx update-software`: перевірте у `show vsx status`, що `ISL State: In-Sync`, `Keepalive State: Keepalive-Established` і `Config Sync: In-Sync`; переконайтеся у наявності >=2 робочих лінків LACP в ISL LAG; виключіть одиночні критичні аплінки (`show lacp interfaces multi-chassis`); збережіть іменовані checkpoint (`checkpoint PRE_VSX_UPGRADE`) на ОБОХ Primary і Secondary; звірте матрицю сумісності версії `.swi` для Live Upgrade.',
        'Попередження про операційний ризик: запуск `vsx update-software`, коли `Keepalive State` перебуває в `Init` або `Failed`, чи редагування `active-gateway mac` / `system-mac` у робочий час миттєво створює загрозу split-brain або лавину ARP/L2-флуду в ядрі мережі.',
        'Детермінована процедура відкату: (1) якщо Secondary після ребуту під час Live Upgrade не повертається в `ISL In-Sync` або виникають помилки маршрутизації, перервіть оновлення до перезавантаження Primary (AOS-CX блокує прогресію автоматично при збої перевірок Secondary); (2) завантажте Secondary зі старого flash-банку (`boot system secondary` / `primary`) під версію Primary; (3) при дрейфі конфігурації виконайте `checkpoint rollback PRE_VSX_UPGRADE` на обох вузлах і перевірте `show vsx status`.'
      ],
      cliTitles: [
        'Посилення VSX Keepalive (UDP/7678), `linkup-delay`, `vsx-sync` та Active Gateway',
        'Передопераційний аудит VSX і команди Live Software Upgrade (лише читання + Exec)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show vsx status` показує `ISL State: In-Sync`, `Keepalive State: Keepalive-Established`, `Config Sync Status: In-Sync` і `Software Upgrade Status: Idle`. `show vsx config-consistency` виводить нуль розбіжностей по VLAN, STP і `active-gateway`, а `show lacp interfaces multi-chassis` підтверджує active-active пересилання через обидва шасі.',
      comparisonTable: {
        title: 'Матриця сценаріїв відмов VSX і поведінки при Split-Brain',
        headers: ['Подія відмови', 'Дія Primary VSX', 'Дія Secondary VSX', 'Вплив на трафік'],
        rows: [
          ['ISL Down + Keepalive UP', 'Лишається Active; тримає всі MC-LAG UP', 'Бачить живий Primary -> вимикає ВСІ VSX MC-LAG', 'Нуль split-brain; orphan-порти Secondary ізольовані'],
          ['Keepalive Down + ISL UP', 'Лишається Active; тривога Keepalive', 'Лишається Active (синхронізація через ISL); тривога Keepalive', 'Без втрат зараз, але наступний обрив ISL дасть split-brain!'],
          ['ISL Down І Keepalive Down', 'Лишається Active (`Split-Brain`)', 'Лишається Active (`Split-Brain`)', 'Критичний конфлікт MAC/IP та асиметричні втрати'],
          ['VSX Live Upgrade (ребут `Secondary`)', 'Бере 100% трафіку чисто на себе', 'Перезавантажується, чекає `linkup-delay 180s` для BGP/MAC', 'Субсекундне перемикання LACP; майже нульові втрати']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після заміни оптичного патчкорда на ISL комутатори доступу втрачають 50% трафіку на 3 хвилини або не повертаються одразу.',
          causes: [
            'Таймер `linkup-delay-timer` (`180s`) навмисно утримує VSX MC-LAG на відновленому вузлі до завершення синхронізації OSPF/BGP/MAC.',
            'Або `vsx-sync` не спрацював через невідповідність VLAN на одному з MC-LAG інтерфейсів у `show vsx config-consistency`.'
          ],
          resolution: [
            'Перевірте `show vsx status` (`Linkup Delay Timer: Running`) — дочекайтеся спливу `180s` замість примусового підняття портів.',
            'Перегляньте `show vsx config-consistency` і виправте розбіжності VLAN чи STP на портах MC-LAG.'
          ]
        },
        {
          symptom: 'Команда `vsx update-software` безпечно переривається, не торкаючись Primary-комутатора.',
          causes: [
            '`Keepalive State` не перебував у `Keepalive-Established` (UDP/7678 заблоковано VRF/ACL або невірний source IP), тому запобіжник VSX відхилив Live Upgrade.',
            'Або `show vsx config-consistency` зафіксував критичну розбіжність OVSDB чи попередження про один лінк в ISL.'
          ],
          resolution: [
            'Перевірте зв’язок до піра Keepalive у його виділеному VRF (`ping 192.168.254.2 vrf keepalive`) і дозвіл UDP/7678.',
            'Виправте помилки `vsx config-consistency` та переконайтеся, що обидва лінки ISL LAG у стані `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть точну поведінку площини керування в Aruba VSX, якщо спершу впаде ISL при живому Keepalive (UDP/7678), проти ситуації, коли спершу зникне Keepalive, а потім впаде ISL.',
          a: 'Якщо **ISL падає при живому Keepalive**, Secondary отримує Keepalive-пакети від Primary, розуміє, що Primary працює, і негайно **вимикає всі свої порти VSX MC-LAG**, щоб не допустити split-brain. Натомість якщо **спершу зникає Keepalive** (створюючи сліпу зону), а **потім падає ISL**, ЖОДЕН не чує іншого — **обидва лишаються активними (dual-active split-brain)** із дубльованими MAC Active Gateway.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо у VSX потрібен `linkup-delay-timer` (типово 180 с) під час `vsx update-software` і перезавантаження шасі?',
          a: 'Після перезавантаження фізичні інтерфейси MC-LAG піднімаються швидше, ніж сходяться динамічні протоколи маршрутизації (`OSPF`/`BGP`) та синхронізуються L2 MAC/ARP через ISL. Без `linkup-delay` комутатори доступу миттєво захешували б 50% трафіку на щойно завантажений вузол VSX, який ще не вивчив зовнішні маршрути — створюючи чорну діру. Утримання MC-LAG на 180 с гарантує повну збіжність до початку пересилання.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: передопераційний аудит VSX Live Upgrade і перевірка сценаріїв Split-Brain',
        objectives: [
          'Перевірити `vsx-sync`, ізоляцію Keepalive у виділеному VRF та паритет `active-gateway`.',
          'Відпрацювати `show vsx config-consistency` і відкат завантаження з альтернативного flash-банку.'
        ],
        steps: [
          'Виконайте `show vsx status` і `show vsx config-consistency` на лабораторній парі VSX (або парі AOS-CX OVA).',
          'Переконайтеся, що Keepalive працює у виділеному `vrf keepalive` чи `mgmt`, а не через VLAN ISL.',
          'Збережіть checkpoint (`checkpoint PRE_UPGRADE`) на обох комутаторах і задокументуйте команди відновлення `boot system` на альтернативний образ.'
        ]
      }
    },
    {
      title: 'AOS-CX VSX: sekwencja Live Upgrade, `vsx-sync`, ISL Link-Up Delay, Keepalive UDP/7678 i Active Gateway',
      designBrief: 'Realizuj bezprzerwowe aktualizacje VSX (`vsx update-software`), zapobiegając split-brain przez dedykowany UDP/7678 Keepalive, ISL linkup-delay i synchronizację Active Gateway.',
      overview: 'Aruba Virtual Switching Extension (VSX) utrzymuje dwie w pełni niezależne płaszczyzny sterowania (`Primary` i `Secondary`), synchronizowane w OVSDB (`vsx-sync`) przez warstwowe łącze Inter-Switch Link (ISL) oraz nadzorowane pozapasmowym łączem **Keepalive (`UDP/7678`)**. Ta separacja umożliwia bezuderzeniowe **Live Upgrades (`vsx update-software`)** oraz aktywny routing L3 **Active Gateway** — lecz błędny `linkup-delay`, puszczenie Keepalive przez ISL czy pominięcie klas `vsx-sync` mogą wywołać rozłam split-brain.',
      keyConcepts: [
        {
          term: 'Ochrona przed Split-Brain w VSX (ISL vs Keepalive UDP/7678)',
          detail: 'Gdy **ISL** ulegnie awarii przy działającym **Keepalive (UDP/7678)**, przełącznik **Secondary** wie, że Primary żyje (`Keepalive=UP`) i **administracyjnie wyłącza wszystkie swoje porty VSX MC-LAG**, by wyeliminować duplikację MAC/IP (Primary zostaje aktywny). Jeśli jednak Keepalive RÓWNIEŻ padnie przed lub równocześnie z ISL, ŻADEN peer nie widzi stanu drugiego — dochodzi do **Dual-Active Split-Brain**!'
        },
        {
          term: 'Sekwencja Live Upgrade VSX (`vsx update-software`)',
          detail: 'Wydanie `vsx update-software` z Primary automatycznie aktualizuje najpierw **Secondary** (płynnie odciąża MC-LAG przez LACP, restartuje Secondary na nowym obrazie AOS-CX, czeka na ISL + `linkup-delay` + konwergencję routingu), sprawdza `vsx-sync` i `Peer Sync`, a następnie płynnie aktualizuje **Primary**, gdy cały ruch obsługuje Secondary.'
        },
        {
          term: 'Timer wstrzymania ISL `linkup-delay` po restarcie',
          detail: 'Po restarcie przełącznika VSX porty fizyczne podnoszą się na sekundy przed pełnym zestawieniem sąsiedztw OSPF/BGP oraz synchronizacją tablic MAC/ARP przez ISL. `linkup-delay` (domyślnie `180` s, regulowane `0–1800 s`) utrzymuje łącza VSX MC-LAG w dół aż do ustabilizowania płaszczyzny sterowania — eliminując chwilowe czarne dziury.'
        },
        {
          term: 'Selektywne klasy `vsx-sync` i synchronizacja Active Gateway',
          detail: '`vsx-sync` replikuje klasy konfiguracji OVSDB (`vlans`, `stp-global`, `mclag-interfaces`, `bgp`, `ospf`, `active-gateways`, `loop-protect`) z Primary do Secondary. Konfiguracja `active-gateway ip <gw> mac <vmac>` synchronizuje identyczny anycastowy wirtualny MAC/IP na obu SVI, zapewniając lokalny routing bez opóźnień VRRP.'
        }
      ],
      architectureDetails: [
        'Zasada niezależności ścieżki Keepalive: NIGDY nie prowadź ruchu VSX Keepalive (`UDP/7678`) przez ISL ani przez przełącznik dostępowy podłączony do tej samej pary VSX! Zakończ Keepalive na dedykowanych portach `mgmt` VRF lub osobnym łączu L3 `/30`, aby fizyczne przerwanie ISL nie odcięło jednocześnie Keepalive.',
        'Ryzyko portów osieroconych (Orphan Ports) podczas odzyskiwania ze split-brain: serwery/zapory podłączone WYŁĄCZNIE do Secondary VSX (bez MC-LAG) pozostają UP, gdy Secondary wyłączy VSX MC-LAG po awarii ISL, lecz stają się nieosiągalne ze strony Primary, jeśli VLAN-y przechodziły tylko przez zerwany ISL. Każdą krytyczną infrastrukturę podłączaj dwutorowo przez VSX LAG (`lag <id> multi-chassis`).',
        'Warunki wstępne przed uruchomieniem `vsx update-software`: potwierdź w `show vsx status` stany `ISL State: In-Sync`, `Keepalive State: Keepalive-Established` i `Config Sync: In-Sync`; zweryfikuj co najmniej dwa sprawne łącza LACP w ISL LAG; wyklucz pojedyncze krytyczne uplink-i (`show lacp interfaces multi-chassis`); zapisz nazwane checkpointy (`checkpoint PRE_VSX_UPGRADE`) na OBU urządzeniach Primary i Secondary oraz sprawdź macierz zgodności wersji `.swi` dla Live Upgrade.',
        'Ostrzeżenie o ryzyku operacyjnym: wywołanie `vsx update-software`, gdy `Keepalive State` ma stan `Init` lub `Failed`, albo modyfikacja `active-gateway mac` / `system-mac` w godzinach produkcyjnych grozi natychmiastowym split-brain lub zalaniem sieci szkieletowej ruchem ARP/L2.',
        'Deterministyczna procedura rollbacku: (1) jeśli Secondary po restarcie w trakcie Live Upgrade nie powróci do `ISL In-Sync` lub wystąpią błędy routingu, przerwij procedurę przed restartem Primary (AOS-CX automatycznie blokuje dalszy postęp przy niesprawnym Secondary); (2) uruchom ponownie Secondary z zapasowego banku flash (`boot system secondary` / `primary`) zgodnego z wersją Primary; (3) przy rozbieżności konfiguracji wykonaj `checkpoint rollback PRE_VSX_UPGRADE` na obu urządzeniach i zweryfikuj `show vsx status`.'
      ],
      cliTitles: [
        'Utwardzenie VSX Keepalive (UDP/7678), `linkup-delay`, `vsx-sync` i Active Gateway',
        'Audyt wstępny VSX oraz polecenia Live Software Upgrade (tylko do odczytu + Exec)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show vsx status` wykazuje `ISL State: In-Sync`, `Keepalive State: Keepalive-Established`, `Config Sync Status: In-Sync` oraz `Software Upgrade Status: Idle`. `show vsx config-consistency` zgłasza zero rozbieżności w VLAN-ach, STP i `active-gateway`, a `show lacp interfaces multi-chassis` potwierdza aktywne przekazywanie przez oba przełączniki.',
      comparisonTable: {
        title: 'Macierz scenariuszy awarii VSX i zachowania przy Split-Brain',
        headers: ['Zdarzenie awaryjne', 'Działanie Primary VSX', 'Działanie Secondary VSX', 'Wpływ na ruch'],
        rows: [
          ['ISL Down + Keepalive UP', 'Pozostaje Active; utrzymuje wszystkie MC-LAG UP', 'Wykrywa żywy Primary -> wyłącza WSZYSTKIE VSX MC-LAG', 'Zero split-brain; orphan porty na Secondary odizolowane'],
          ['Keepalive Down + ISL UP', 'Pozostaje Active; alarm Keepalive', 'Pozostaje Active (sync przez ISL); alarm Keepalive', 'Brak strat teraz, ale kolejna awaria ISL wywoła split-brain!'],
          ['ISL Down ORAZ Keepalive Down', 'Pozostaje Active (`Split-Brain`)', 'Pozostaje Active (`Split-Brain`)', 'Poważny konflikt MAC/IP i asymetryczne straty pakietów'],
          ['VSX Live Upgrade (restart `Secondary`)', 'Przejmuje czysto 100% ruchu', 'Restartuje się, czeka `linkup-delay 180s` na BGP/MAC', 'Subsekundowe przełączenie LACP; niemal zerowe straty']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wymianie patchcordu światłowodowego na ISL przełączniki dostępowe tracą 50% ruchu na 3 minuty lub nie wracają natychmiast do równoważenia.',
          causes: [
            'Timer `linkup-delay-timer` (`180s`) celowo wstrzymuje porty VSX MC-LAG na podnoszącym się peerze aż do zakończenia synchronizacji OSPF/BGP/MAC.',
            'Lub `vsx-sync` nie powiódł się przez niezgodność VLAN na jednym z portów MC-LAG widoczną w `show vsx config-consistency`.'
          ],
          resolution: [
            'Sprawdź `show vsx status` (`Linkup Delay Timer: Running`) — odczekaj wygaśnięcie `180s` zamiast ręcznego wymuszania portów.',
            'Przejrzyj `show vsx config-consistency` i usuń brakujące VLAN-y lub niezgodności STP na portach MC-LAG.'
          ]
        },
        {
          symptom: 'Wywołanie `vsx update-software` przerywa się bezpiecznie przed dotknięciem przełącznika Primary.',
          causes: [
            '`Keepalive State` nie był w stanie `Keepalive-Established` (UDP/7678 zablokowane przez VRF/ACL lub błędne source IP), przez co strażnik VSX odmówił Live Upgrade.',
            'Lub `show vsx config-consistency` zgłosił krytyczną niespójność OVSDB albo ostrzeżenie o pojedynczym łączu ISL.'
          ],
          resolution: [
            'Sprawdź łączność z peerem Keepalive w jego dedykowanym VRF (`ping 192.168.254.2 vrf keepalive`) i przepuść UDP/7678.',
            'Napraw błędy `vsx config-consistency` i potwierdź stan `Up` na dwóch łączach ISL LAG przed ponownym uruchomieniem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Opisz dokładne zachowanie płaszczyzny sterowania w Aruba VSX, gdy najpierw padnie ISL przy działającym Keepalive (UDP/7678), vs gdy najpierw zniknie Keepalive, a potem padnie ISL.',
          a: 'Gdy **ISL padnie przy działającym Keepalive**, Secondary odbiera pakiety Keepalive z Primary, wie, że Primary działa, i natychmiast **wyłącza wszystkie swoje porty VSX MC-LAG**, zapobiegając split-brain. Natomiast jeśli **najpierw padnie Keepalive** (tworząc martwą strefę), a **potem padnie ISL**, ŻADEN z nich nie słyszy drugiego — **oba pozostają aktywne (dual-active split-brain)** ze zduplikowanymi adresami MAC Active Gateway.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego VSX stosuje `linkup-delay-timer` (domyślnie 180 s) podczas `vsx update-software` i odtwarzania obudowy?',
          a: 'Po restarcie fizyczne porty MC-LAG wstają szybciej niż kończy się konwergencja routingu dynamicznego (`OSPF`/`BGP`) oraz synchronizacja tablic L2 MAC/ARP przez ISL. Bez `linkup-delay` przełączniki dostępowe natychmiast zahaszowałyby 50% ruchu na świeżo uruchomiony przełącznik VSX przed poznaniem tras nadrzędnych — tworząc czarną dziurę. Wstrzymanie MC-LAG na 180 s gwarantuje pełną konwergencję przed przekazywaniem ruchu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt przedaktualizacyjny VSX Live Upgrade i weryfikacja scenariuszy Split-Brain',
        objectives: [
          'Zweryfikować `vsx-sync`, izolację Keepalive w dedykowanym VRF oraz spójność `active-gateway`.',
          'Przećwiczyć `show vsx config-consistency` i rollback startu z zapasowego banku flash.'
        ],
        steps: [
          'Sprawdź `show vsx status` oraz `show vsx config-consistency` na laboratoryjnej parze VSX (lub parze AOS-CX OVA).',
          'Potwierdź, że Keepalive działa w dedykowanym `vrf keepalive` lub `mgmt`, a nie przez VLAN na ISL.',
          'Zapisz nazwane checkpointy (`checkpoint PRE_UPGRADE`) na obu urządzeniach i udokumentuj dokładne kroki odtworzenia przez `boot system` na poprzedni obraz.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: aruba / aruba-cx-vsf-stack-failover
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-cx-vsf-stack-failover',
    {
      title: 'AOS-CX VSF 6200/6300: виявлення розщеплення MAD, топологія Ring проти Chain, Auto-Stacking і заміна RMA',
      designBrief: 'Проєктуйте стійкі стеки доступу AOS-CX 6200/6300 VSF із замкненим кільцем Ring, захистом MAD (`vsf split-detect mgmt`), Auto-Stacking і безпомилковою заміною RMA.',
      overview: 'Aruba **Virtual Switching Framework (VSF)** об’єднує до **8 комутаторів доступу Aruba CX 6200** або **10 комутаторів Aruba CX 6300** у **єдину площину керування** (`Conductor`, `Standby` і `Members`) із однією IP-адресою та єдиною базою OVSDB. Оскільки стек VSF поділяє єдиний «мозок», каблювання у відкритий **ланцюг (Chain)** замість замкненого **кільця (Ring)**, ігнорування **Multi-Active Detection (MAD)** або помилка підготовки **RMA-учасника** призводять до повної зупинки поверху або конфлікту дублікатів IP.',
      keyConcepts: [
        {
          term: 'Ролі Conductor / Standby / Member і єдина площина керування',
          detail: 'VSF обирає одного **Conductor** (активна площина керування) та одного **Standby** (гарячий резерв синхронізованого стану для перемикання при збої Conductor). На відміну від VSX, при оновленні ПЗ стек перезавантажується разом, а сам VSF призначений суворо для рівня доступу (6200/6300), НІКОЛИ не для ядра/ЦОД.'
        },
        {
          term: 'Фізична топологія Ring проти Daisy-Chain',
          detail: 'Завжди замикайте петлю VSF фізично (`M1 -> M2 -> M3 -> M1` через виділені порти VSF 10G/25G/50G SFP+/SFP28/SFP56). У розімкнутому **ланцюгу (Chain)** вихід із ладу одного трансивера або ребут `M2` розрізає стек навпіл — провокуючи аварію **Split Stack**!'
        },
        {
          term: 'Виявлення розщеплення VSF (MAD: `vsf split-detect mgmt`)',
          detail: 'Якщо одночасно обриваються два лінки VSF, стек ділиться на два ізольовані фрагменти, кожен із яких вважає себе Conductor (`Dual-Active Split`). Увімкнення **MAD** (`vsf split-detect mgmt` через OOB-порт керування) дозволяє фрагменту без початкового Conductor розпізнати розщеплення і **вимкнути всі порти даних** (`vsf-split` стан), рятуючи мережу від L2/L3 петель і конфліктів IP.'
        },
        {
          term: 'Auto-Stacking проти попередньої підготовки RMA-учасника',
          detail: 'Функція **Auto-Stacking** (`vsf auto-stack`) автоматично виявляє сусідів у кільці, нумерує учасників і збирає лінки VSF із коробки. Під час заміни **Member RMA**, однак, новий комутатор МУСИТЬ мати сумісну версію AOS-CX, ідентичний код моделі `type <J-number>` та оновлений `mac-address` (і чистий factory startup-config), інакше не приєднається до стеку!'
        }
      ],
      architectureDetails: [
        'Розподіл парних аплінків між Conductor і Standby: підключіть перший аплінк від Member 1 (`Conductor`), а другий від Member 2 (`Standby`) в єдиний LACP LAG (`lag 1`) до пари агрегації VSX! Ніколи не термінуйте обидва аплінки на одному Member 1, і обов’язково підключіть обидва OOB-порти (`Conductor` та `Standby`) до OOB-комутатора для роботи `vsf split-detect mgmt`.',
        'Симетрія пропускної здатності лінків VSF: на CX 6300M/6300F використовуйте найшвидші порти SFP28/SFP56 (`1/1/49`–`1/1/52` чи `1/1/25`–`1/1/28`) у 2-портових лінках VSF (`vsf link 1` / `vsf link 2`). Змішування 1G міді чи різних швидкостей трансиверів на лінках VSF створює перепідписку між учасниками.',
        'Передумови перед заміною несправного учасника VSF (RMA): зафіксуйте виводи `show vsf` і `show vsf detail` (точний ID учасника, `SKU`, поточна версія `AOS-CX` та номери VSF-портів); автономно оновіть RMA-комутатор до тієї ж версії AOS-CX, що працює на стеку; звірте паритет `vsf member <id> type` і заплануйте коротке сервісне вікно.',
        'Попередження про операційний ризик: під’єднання заводського або попередньо налаштованого комутатора зі старим `vsf member 1` чи іншою мажорною версією AOS-CX прямо до живого кільця VSF спричиняє відхилення лінку (`Version Mismatch` / `Type Mismatch`) або небезпечну боротьбу за роль Conductor.',
        'Детермінована процедура відкату: (1) збережіть `checkpoint PRE_VSF_RMA` перед зміною прив’язки MAC `vsf member`; (2) якщо RMA-комутатор не входить у стек (`Not Present` або `Version Mismatch`), негайно від’єднайте його VSF-патчкорди — решта кільця безпечно працюватиме в тимчасовому режимі `Chain`, поки ви оновите/очистите RMA-пристрій автономно через консоль перед повторним вставлянням.'
      ],
      cliTitles: [
        'Налаштування кільця AOS-CX 6300 VSF, пріоритету Conductor/Standby і Management MAD',
        'Перевірка топології VSF (Ring проти Chain), статусу MAD і версій учасників (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show vsf` виводить `Topology: Ring`, `Split Detection: Enabled (Mgmt)`, де Member `1` (`Conductor`), Member `2` (`Standby`) та Member `3` (`Member`) усі перебувають у стані `Active` зі статусом `Up` на обох лінках VSF 1 і 2. Відключення одного патчкорда змінює стан на `Topology: Chain` без переривання трафіку користувачів і без split-brain.',
      comparisonTable: {
        title: 'Порівняння стекування AOS-CX VSF і архітектури VSX',
        headers: ['Атрибут', 'VSF (доступ 6200 / 6300)', 'VSX (ядро / ЦОД 6400 / 83xx / 9300)', 'Операційний наслідок'],
        rows: [
          ['Модель площини керування', 'Єдина площина (`Conductor` + `Standby`)', 'Дві незалежні площини (`vsx-sync`)', 'VSF оновлюється з ребутом стеку; VSX робить Live Upgrade'],
          ['Макс. учасників', '8 (6200) / 10 (6300)', 'Суворо пара (2 комутатори)', 'VSF масштабує щільні комутаційні шафи'],
          ['Міжкомутаторні лінки', 'Замкнене фізичне кільце Ring на портах VSF', 'Виділений LACP LAG ISL + OOB UDP/7678 Keepalive', 'Розірваний Chain ділить стек; ISL+Keepalive захищають VSX'],
          ['Захист від Split-Brain', '`vsf split-detect mgmt` (MAD блокує фрагмент)', 'Secondary глушить MC-LAG при ISL down + Keepalive UP', 'Обидві технології вимагають OOB-шлях перевірки']
        ]
      },
      troubleshooting: [
        {
          symptom: 'PoE-телефони та точки доступу одного поверху зникають одразу після аварії VSF-лінку, а `show vsf` показує два фрагменти або `Split Stack`.',
          causes: [
            'Стек був з’єднаний у **ланцюг (Chain)** замість замкненого **кільця (Ring)** (або впали два лінки одночасно), відрізавши Member 3 від Conductor Member 1.',
            'MAD (`vsf split-detect mgmt`) спрацював і чисто вимкнув порти даних на вторинному фрагменті (а без MAD обидва фрагменти створили б дублікати IP шлюзів!).'
          ],
          resolution: [
            'Перегляньте `show vsf topology` і `show vsf link detail` для пошуку пошкодженого трансивера/DAC VSF.',
            'Відновіть фізичне кільце Ring і переконайтеся, що `vsf split-detect mgmt` увімкнений через OOB-порти Conductor і Standby.'
          ]
        },
        {
          symptom: 'Щойно змонтований RMA-комутатор вмикається в шафі, але `show vsf` показує `Not Present` або `Version Mismatch` для Member 3.',
          causes: [
            'Замінний комутатор прийшов із іншою версією AOS-CX, несумісною з активним стеком, або мав стару стартову конфігурацію.',
            'Або `vsf member 3 mac-address` досі тримає MAC-адресу старого несправного шасі (чи інший SKU `type`).'
          ],
          resolution: [
            'Звірте точний SKU (`type`) та оновіть `vsf member 3 mac-address <new-mac>` після автономної прошивки збіжної версії AOS-CX.',
            'Виконайте `erase startup-config` (`zeroconfig`) на автономному RMA-комутаторі перед підключенням портів VSF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому каблювання стеку AOS-CX 6300 VSF у незамкнений ланцюг (`M1-M2-M3`) неприйнятне в продакшені?',
          a: 'У ланцюгу відмова одного трансивера VSF або ребут/заміна середнього комутатора `M2` повністю відрізає `M3` від Conductor (`M1`). Із ввімкненим `vsf split-detect mgmt` `M3` заблокує всі порти користувачів; без MAD `M3` стане активним split-brain із дубльованими SVI/IP. Замкнене фізичне **кільце (Ring)** (`M3 -> M1`) переживає вихід з ладу будь-якого одного лінку чи учасника без розщеплення.',
          difficulty: 'Senior'
        },
        {
          q: 'Які три обов’язкові перевірки треба виконати перед фізичним підключенням RMA-комутатора в живий стек AOS-CX VSF?',
          a: 'Автономно перевірте три речі до підключення кабелів VSF: (1) точний апаратний SKU (`JL`-номер) відповідає існуючому `vsf member <id> type`; (2) RMA-комутатор прошитий до тієї самої версії AOS-CX, що працює на Conductor; (3) комутатор очищений (`erase startup-config`), а новий `mac-address` оновлено в конфігурації `vsf member <id>` на Conductor.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка кільця VSF, Management MAD та чекліст заміни RMA',
        objectives: [
          'Перевірити стан Ring проти Chain через `show vsf topology` і `show vsf detail`.',
          'Задокументувати оновлення MAC при RMA та вирівнювання прошивки.'
        ],
        steps: [
          'Огляньте `show vsf` і `show vsf link detail` на 3-членному лабораторному стеку CX 6300 (або симуляторі AOS-CX).',
          'Налаштуйте `vsf split-detect mgmt` та підтвердьте досяжність OOB-керування від Conductor і Standby.',
          'Зімітуйте розрив VSF Link 2 між Member 3 і Member 1: переконайтеся у переході `Topology` в `Chain` без втрати даних, потім відновіть `Ring`.'
        ]
      }
    },
    {
      title: 'AOS-CX VSF 6200/6300: wykrywanie podziału MAD, okablowanie Ring vs Chain, Auto-Stacking i wymiana RMA',
      designBrief: 'Buduj odporne stosy dostępowe AOS-CX 6200/6300 VSF z zamkniętym okablowaniem Ring, ochroną MAD (`vsf split-detect mgmt`), Auto-Stacking i bezbłędną wymianą RMA.',
      overview: 'Aruba **Virtual Switching Framework (VSF)** wirtualizuje do **8 przełączników dostępowych Aruba CX 6200** lub **10 Aruba CX 6300** w **jedną wspólną płaszczyznę sterowania** (`Conductor`, `Standby` i `Members`) zarządzaną przez jeden adres IP i jedną bazę OVSDB. Ponieważ stos VSF dzieli jeden „mózg”, okablowanie w otwarty **łańcuch (Chain)** zamiast zamkniętego **pierścienia (Ring)**, brak **Multi-Active Detection (MAD)** czy błędne przygotowanie jednostki **RMA** powodują paraliż piętra lub konflikty adresów IP.',
      keyConcepts: [
        {
          term: 'Role Conductor / Standby / Member i pojedyncza płaszczyzna sterowania',
          detail: 'VSF wybiera jednego **Conductor** (aktywna płaszczyzna sterowania) oraz jednego **Standby** (gorący zapas zsynchronizowanego stanu do płynnego przejęcia przy awarii Conductor). W odróżnieniu od VSX aktualizacje oprogramowania restartują cały stos razem, a VSF służy wyłącznie do szaf dostępowych (6200/6300), NIGDY w rdzeniu/DC.'
        },
        {
          term: 'Topologia fizyczna Ring vs Daisy-Chain',
          detail: 'Zawsze zamykaj fizyczną pętlę VSF (`M1 -> M2 -> M3 -> M1` przez dedykowane porty VSF 10G/25G/50G SFP+/SFP28/SFP56). W otwartym **łańcuchu (Daisy-Chain)** awaria pojedynczego modułu optycznego lub restart `M2` przecina stos na dwie części — wywołując awarię **Split Stack**!'
        },
        {
          term: 'Wykrywanie podziału VSF (MAD: `vsf split-detect mgmt`)',
          detail: 'Jeśli dwa łącza VSF ulegną awarii naraz, stos dzieli się na dwa odizolowane fragmenty, z których każdy uważa się za Conductor (`Dual-Active Split`). Konfiguracja **MAD** (`vsf split-detect mgmt` przez port OOB zarządzania) pozwala fragmentowi bez oryginalnego Conductor wykryć podział i **wyłączyć wszystkie porty danych** (stan `vsf-split`), chroniąc sieć przed pętlami L2/L3 i kolizjami IP.'
        },
        {
          term: 'Auto-Stacking vs prekonfiguracja wymiany RMA członka stosu',
          detail: 'AOS-CX **Auto-Stacking** (`vsf auto-stack`) automatycznie odkrywa sąsiadów w pierścieniu, numeruje członków i zestawia łącza VSF zaraz po wyjęciu z pudełka. Przy wymianie **Member RMA** zamiennik MUSI jednak mieć zgodną wersję AOS-CX, identyczny `type <J-number>` oraz zaktualizowany `mac-address` (i czysty stan fabryczny), inaczej nie dołączy do stosu!'
        }
      ],
      architectureDetails: [
        'Rozkład podwójnych uplinków między Conductor i Standby: podepnij pierwszy uplink z Member 1 (`Conductor`), a drugi z Member 2 (`Standby`) w jeden wspólny LACP LAG (`lag 1`) do pary agregacyjnej VSX! Nigdy nie kończ obu uplinków wyłącznie na Member 1 i podłącz oba porty OOB (`Conductor` oraz `Standby`) do przełącznika OOB dla `vsf split-detect mgmt`.',
        'Symetria przepustowości łącz VSF: na CX 6300M/6300F używaj najszybszych dedykowanych portów SFP28/SFP56 (`1/1/49`–`1/1/52` lub `1/1/25`–`1/1/28`) w 2-portowych łączach VSF (`vsf link 1` / `vsf link 2`). Mieszanie 1G miedzi lub różnych prędkości optyki na łączach VSF wywołuje wąskie gardła między członkami.',
        'Warunki wstępne przed wymianą uszkodzonego członka VSF (RMA): zapisz wyniki `show vsf` i `show vsf detail` (dokładne ID członka, `SKU`, aktualną wersję `AOS-CX` i numery portów VSF); zaktualizuj jednostkę RMA w trybie autonomicznym dokładnie do wersji AOS-CX działającej na stosie; potwierdź zgodność `vsf member <id> type` i zaplanuj krótkie okno serwisowe.',
        'Ostrzeżenie o ryzyku operacyjnym: wpięcie fabrycznego lub wcześniej skonfigurowanego przełącznika noszącego konfliktowe `vsf member 1` albo inną główną wersję AOS-CX wprost do działającego pierścienia VSF wywołuje odrzucenie łącza (`Version Mismatch` / `Type Mismatch`) lub ryzykowną kolizję roli Conductor.',
        'Deterministyczna procedura rollbacku: (1) zapisz `checkpoint PRE_VSF_RMA` przed zmianą powiązań MAC `vsf member`; (2) jeśli jednostka RMA nie dołączy czysto (`Not Present` lub `Version Mismatch`), natychmiast wypnij jej przewody VSF — pozostała część pierścienia będzie bezpiecznie pracować tymczasowo w trybie `Chain`, gdy offline uaktualnisz/wyzerujesz jednostkę RMA przez konsolę przed ponownym wpięciem.'
      ],
      cliTitles: [
        'Konfiguracja pierścienia AOS-CX 6300 VSF, priorytetu Conductor/Standby i Management MAD',
        'Inspekcja topologii VSF (Ring vs Chain), statusu MAD i wersji członków (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show vsf` raportuje `Topology: Ring`, `Split Detection: Enabled (Mgmt)`, gdzie Member `1` (`Conductor`), Member `2` (`Standby`) i Member `3` (`Member`) mają stan `Active` oraz `Status: Up` na obu łączach VSF 1 i 2. Odpięcie jednego patchcordu zmienia topologię na `Chain` bez utraty ruchu użytkowników ani split-brain.',
      comparisonTable: {
        title: 'Porównanie stosowania AOS-CX VSF i architektury VSX',
        headers: ['Atrybut', 'VSF (dostęp 6200 / 6300)', 'VSX (rdzeń / DC 6400 / 83xx / 9300)', 'Konsekwencja operacyjna'],
        rows: [
          ['Model płaszczyzny sterowania', 'Jedna płaszczyzna (`Conductor` + `Standby`)', 'Dwie niezależne płaszczyzny (`vsx-sync`)', 'VSF restartuje cały stos przy aktualizacji; VSX robi Live Upgrade'],
          ['Maks. członków', '8 (6200) / 10 (6300)', 'Ściśle para (2 przełączniki)', 'VSF skaluje gęste szafy dostępowe'],
          ['Łączność między przełącznikami', 'Zamknięty pierścień fizyczny Ring na portach VSF', 'Dedykowany LACP LAG ISL + OOB UDP/7678 Keepalive', 'Przerwany Chain dzieli stos; ISL+Keepalive chronią VSX'],
          ['Ochrona przed Split-Brain', '`vsf split-detect mgmt` (MAD wyłącza fragment)', 'Secondary wyłącza MC-LAG przy ISL down + Keepalive UP', 'Oba wymagają niezależnej ścieżki weryfikacji OOB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Telefony PoE i punkty dostępowe na jednym piętrze znikają natychmiast po alarmie łącza VSF, a `show vsf` wykazuje dwa fragmenty lub `Split Stack`.',
          causes: [
            'Stos okablowano jako **łańcuch (Chain)** zamiast zamkniętego **pierścienia (Ring)** (lub padły dwa łącza jednocześnie), odcinając Member 3 od Conductor Member 1.',
            'MAD (`vsf split-detect mgmt`) wykrył podział i czysto wyłączył porty danych na fragmencie wtórnym (bez MAD oba fragmenty powodowałyby duplikację adresów IP bram!).'
          ],
          resolution: [
            'Sprawdź `show vsf topology` i `show vsf link detail`, by zlokalizować uszkodzony moduł optyczny/DAC VSF.',
            'Przywróć fizyczny pierścień Ring i upewnij się, że `vsf split-detect mgmt` działa przez porty OOB Conductor i Standby.'
          ]
        },
        {
          symptom: 'Świeżo zamontowany przełącznik zamienny RMA uruchamia się w szafie, lecz `show vsf` pokazuje `Not Present` lub `Version Mismatch` dla Member 3.',
          causes: [
            'Jednostka zamienna przyszła z inną wersją AOS-CX niezgodną z działającym stosem albo miała starą konfigurację startową.',
            'Lub `vsf member 3 mac-address` nadal wskazuje adres MAC starej uszkodzonej obudowy (bądź inny kod `type`).'
          ],
          resolution: [
            'Zweryfikuj dokładny kod SKU (`type`) i zaktualizuj `vsf member 3 mac-address <new-mac>` po autonomicznym wgraniu pasującej wersji AOS-CX.',
            'Wykonaj `erase startup-config` (`zeroconfig`) na autonomicznym urządzeniu RMA przed podłączeniem portów VSF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego okablowanie stosu AOS-CX 6300 VSF jako otwartego łańcucha (`M1-M2-M3`) jest niedopuszczalne w środowisku produkcyjnym?',
          a: 'W otwartym łańcuchu utrata pojedynczego modułu VSF lub restart/wymiana środkowego przełącznika `M2` całkowicie odcina `M3` od Conductor (`M1`). Przy aktywnym `vsf split-detect mgmt` `M3` wyłączy wszystkie porty użytkowników; bez MAD `M3` stanie się wrogim przełącznikiem split-brain ze zduplikowanymi SVI/IP. Zamknięcie fizycznego **pierścienia (Ring)** (`M3 -> M1`) pozwala stosowi przetrwać awarię dowolnego jednego łącza lub członka.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie trzy obowiązkowe kontrole musisz wykonać przed fizycznym wpięciem jednostki RMA do działającego stosu AOS-CX VSF?',
          a: 'Sprawdź trzy rzeczy offline przed podpięciem kabli VSF: (1) dokładny model sprzętowy (`JL` part number) zgadza się z dotychczasowym `vsf member <id> type`; (2) przełącznik RMA ma wgraną dokładnie tę samą wersję AOS-CX co działający Conductor; (3) wykonano czyste `erase startup-config` oraz zaktualizowano `vsf member <id> mac-address` na Conductorze.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja pierścienia VSF, Management MAD i kontrola wstępna wymiany RMA',
        objectives: [
          'Zweryfikować stan Ring vs Chain przez `show vsf topology` i `show vsf detail`.',
          'Udokumentować aktualizację adresu MAC dla RMA oraz ujednolicenie wersji oprogramowania.'
        ],
        steps: [
          'Sprawdź `show vsf` i `show vsf link detail` na 3-członowym stosie laboratoryjnym CX 6300 (lub symulatorze AOS-CX).',
          'Skonfiguruj `vsf split-detect mgmt` i zweryfikuj osiągalność zarządzania OOB z Conductor oraz Standby.',
          'Zasymuluj odłączenie VSF Link 2 między Member 3 a Member 1: potwierdź przejście `Topology` w `Chain` bez utraty danych, a potem przywróć `Ring`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: aruba / aruba-cx-evpn-vxlan-campus
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-cx-evpn-vxlan-campus',
    {
      title: 'AOS-CX 8325/8360 EVPN-VXLAN: андерлей OSPF, BGP EVPN L2VNI/L3VNI Anycast Gateway та Symmetric IRB',
      designBrief: 'Будуйте масштабовані кампусні й ЦОД-фабрики AOS-CX EVPN-VXLAN з андерлеєм OSPF/eBGP, VSX Anycast VTEP, маршрутами BGP EVPN Type-2/3/5, L3VNI Symmetric IRB та Active Gateway.',
      overview: 'Сучасні кампусні ядра та ЦОД HPE Aruba (CX 8325, 8360, 9300, 6300) замінюють L2-транки STP оверлейними фабриками **BGP EVPN + VXLAN** (RFC 7432 / RFC 8365). Андерлейний IGP (OSPF Area 0 або eBGP) дає чисту ECMP-досяжність між loopback-адресами VTEP; MP-BGP (`l2vpn evpn`) розповсюджує маршрути MAC/IP **Type-2**, BUM **Type-3** і префікси L3 **Type-5**; а **Symmetric IRB** (`L2VNI` + `L3VNI` на кожен VRF тенанта) у парі з **Active Gateway** (anycast SVI) забезпечує мобільність навантажень по всій фабриці.',
      keyConcepts: [
        {
          term: 'Андерлей OSPF + Loopback VTEP і VSX Anycast VTEP IP',
          detail: 'В AOS-CX `interface vxlan 1` термінує тунелі на виділеному `/32` Loopback (`source ip 10.255.1.1`), анонсованому в OSPF Area 0 (`ip ospf network point-to-point` на P2P-лінках для швидкого SPF без DR/BDR!). На парі **VSX** у ролі leaf/border VTEP ОБИДВА вузли VSX поділяють ідентичний **Virtual-IP (`virtual-ip 10.255.1.100`)** на `interface vxlan 1`, щоб віддалені вузли бачили один логічний VTEP!'
        },
        {
          term: 'Типи маршрутів BGP EVPN (Type-2, Type-3 і Type-5)',
          detail: '**Type-2 (MAC/IP Advertisement)** переносить вивчений MAC клієнта + опційну `/32` IP + мітки `L2VNI` / `L3VNI`. **Type-3 (Inclusive Multicast Ethernet Tag)** будує дерева вхідної реплікації для ARP/BUM трафіку в кожному `L2VNI` (усуваючи PIM multicast в андерлеї!). **Type-5 (IP Prefix)** чисто анонсує зовнішні та агрегатні підмережі всередині VRF `L3VNI` без потреби в MAC-адресах хостів.'
        },
        {
          term: 'Symmetric IRB (`L2VNI` + `L3VNI`) проти Asymmetric IRB',
          detail: 'За **Asymmetric IRB** кожен leaf-комутатор мусить мати КОЖЕН VLAN усієї фабрики (погане масштабування). За **Symmetric IRB** вхідний leaf маршрутизує з джерела `VLAN-10 (L2VNI 10010)` у спільний **VRF тенанта (`L3VNI 50001`)**, інкапсулює через VXLAN із `L3VNI 50001`, а вихідний leaf маршрутизує у цільовий `VLAN-20 (L2VNI 10020)` — тож на кожному leaf потрібні лише його локальні VLAN!'
        },
        {
          term: 'Розподілений Active Gateway та ARP Suppression',
          detail: 'Кожен leaf VTEP має однакові `active-gateway ip` і `active-gateway mac` (`02:02:00:00:00:01`) на кожному SVI для локальної маршрутизації першого стрибка без петель. Увімкнення **`arp-suppression`** на `evpn` VLAN дозволяє локальним leaf-комутаторам відповідати на ARP-запити напряму з таблиці Type-2 MAC/IP замість лавинного розсилання через VXLAN.'
        }
      ],
      architectureDetails: [
        'Обов’язковий андерлей Jumbo MTU (>=9000 байтів): VXLAN додає 50 байтів (Ethernet + IP + UDP/4789 + заголовок VXLAN; 54 байти при збереженні 802.1Q) поверх кадрів 1500 байтів. Кожен фізичний лінк spine-leaf, порт LACP та `system interface-mtu` ПОВИННІ бути налаштовані на `9198` (або >=`9000` jumbo) разом із `ip mtu 9198` на L3-інтерфейсах андерлею — інакше великі пакети тихо відкидаються!',
        'Особливість VSX VTEP Loopback та ізоляції аплінків: на парі VSX VTEP із спільним `virtual-ip` `10.255.1.100`, якщо один вузол VSX втрачає ВСІ свої аплінки до Spine при живому ISL, віддалені Spine досі шлють VXLAN до `10.255.1.100` (на здоровий вузол VSX), що передає кадр по ISL до одиночних хостів — а ізольований вузол виходить через L3 ISL SVI!',
        'Передумови перед розгортанням змін EVPN-VXLAN: підтвердьте стабільність андерлею OSPF/BGP ECMP (`show ip ospf neighbors` Full і `ip mtu 9198` через `ping <remote-vtep-lo> size 8900 df-bit`); забезпечте унікальні `Route Distinguisher (RD)` на VTEP (`rd auto`) та узгоджені `Route Target (RT)` імпорти між leaf-комутаторами (`route-target both 65100:10010`); перевірте `send-community extended` на ОБОХ Spine Route Reflectors.',
        'Попередження про операційний ризик: пропуск `send-community extended` на BGP Spine Route Reflector вирізає розширені спільноти EVPN (Encapsulation Type VXLAN + Router MAC + RT) — маршрути видно в `show bgp l2vpn evpn`, але вони НІКОЛИ не встановлюються у таблиці VXLAN/MAC/VRF; так само розбіжність номера `L3VNI` між leaf-комутаторами миттєво кладе міжвланівський трафік у чорну діру.',
        'Детермінована процедура відкату: (1) розгортайте EVPN-VXLAN по одному VNI (`vlan <id> -> vni <id>`) спочатку в тестовому VRF і зніміть `checkpoint PRE_EVPN_CUTOVER`; (2) якщо L2 або Symmetric IRB L3 пересилання ламається після редагування VNI/RT/BGP, виконайте `checkpoint rollback PRE_EVPN_CUTOVER` або приберіть нову прив’язку `vni` в `interface vxlan 1` (`no vni <id>`) та звірте `show evpn evi` й `show interface vxlan 1`.'
      ],
      cliTitles: [
        'AOS-CX 8325/8360 EVPN-VXLAN Symmetric IRB: андерлей OSPF, BGP EVPN, L2VNI/L3VNI та Active Gateway',
        'CLI верифікації площини керування і площини даних EVPN-VXLAN (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show bgp l2vpn evpn summary` підтверджує стан `Established` до Spine Route Reflectors. `show interface vxlan 1` показує `VTEP Source: 10.255.0.11`, `vni 10110 -> VLAN 110` (`Operational`) і `vni 50001 -> VRF TENANT-CORP (routing)`. `show evpn mac-ip` наповнюється віддаленими Type-2 MAC/IP записами з розширеними спільнотами Router MAC для Symmetric IRB.',
      comparisonTable: {
        title: 'Типи маршрутів BGP EVPN та поведінка IRB на AOS-CX',
        headers: ['Маршрут / режим EVPN', 'Корисне навантаження control plane', 'Призначення у data plane', 'Типова пастка відмови'],
        rows: [
          ['Route Type-2 (MAC/IP)', 'MAC + опційна `/32` IP + L2VNI/L3VNI', 'Unicast L2-комутація та хост L3 Symmetric IRB', 'Без `send-community extended` зникає Router MAC'],
          ['Route Type-3 (IMET)', 'VTEP IP + L2VNI', 'Будує список Head-End Replication для BUM', 'Розбіжність VLAN/VNI блокує побудову тунелю Type-3'],
          ['Route Type-5 (IP Prefix)', 'Префікс підмережі (напр. `10.110.0.0/24`) + L3VNI', 'Зовнішня / VRF-рівнева L3 маршрутизація на Border Leaf', 'Забутий `redistribute connected` / `route-target` у VRF'],
          ['Symmetric проти Asymmetric IRB', 'Маршрутизація через спільний `L3VNI` (`vrf` VNI)', 'На leaf потрібні лише локальні VLAN (масштаб)', 'Незбіг ID `L3VNI` на leaf створює чорну діру L3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хости на Leaf-1 (`VLAN 110`) пінгують локальний `active-gateway`, а `show bgp l2vpn evpn` отримує Type-2 від Leaf-2 (`VLAN 120`), проте маршрутизований трафік через VXLAN не проходить.',
          causes: [
            'На BGP EVPN пірингу бракує `send-community extended` (на Leaf або Spine Route Reflector), що стирає EVPN Router MAC і Encapsulation спільноти, потрібні для Symmetric IRB.',
            'Або номер `vni 50001` (`routing`) в `interface vxlan 1` чи `route-target` у `vrf TENANT-CORP` не збігаються між Leaf-1 та Leaf-2.'
          ],
          resolution: [
            'Перегляньте деталі префікса Type-2/Type-5 у `show bgp l2vpn evpn` і переконайтеся, що присутні `RT`, `Router MAC` та `Encapsulation: VXLAN`.',
            'Звірте ідентичність `vni 50001` + `routing` в `interface vxlan 1` на кожному VTEP у складі `TENANT-CORP`.'
          ]
        },
        {
          symptom: 'Короткі ICMP-пінги (`64` байти) проходять через VXLAN, але сесії SSH/HTTPS/TLS між кінцевими вузлами на різних VTEP зависають.',
          causes: [
            'Інтерфейси андерлею spine-leaf залишилися зі стандартним MTU `1500` замість jumbo (`9198`), відкидаючи 1500-байтові кадри після додавання 50-байтового заголовка VXLAN.',
            'Path MTU Discovery (`ICMP Fragmentation Needed`) заблоковано в андерлеї.'
          ],
          resolution: [
            'Перевірте jumbo-шлях андерлею напряму: `ping 10.255.0.12 source 10.255.0.11 datagram-size 8900 do-not-fragment`.',
            'Задайте `mtu 9198` та `ip mtu 9198` узгоджено на всіх фізичних портах андерлею й L3-інтерфейсах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AOS-CX EVPN-VXLAN використовує Symmetric IRB (`L3VNI` на кожен VRF) замість Asymmetric IRB у великих кампусних або дата-центрових фабриках?',
          a: 'Asymmetric IRB маршрутизує вже на вхідному leaf одразу в цільовий `L2VNI`, змушуючи КОЖЕН leaf у фабриці створювати КОЖЕН VLAN і SVI — марнуючи шкалу VLAN та пам’ять ARP/MAC TCAM. **Symmetric IRB** інкапсулює маршрутизовані пакети через спільний **`L3VNI`**, прив’язаний до VRF тенанта, тому кожен leaf тримає лише VLAN, локально підключені до його власних портів доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'У парі AOS-CX VSX, що працює як border або aggregation VTEP, навіщо обидва комутатори налаштовують однаковий `virtual-ip` під `interface vxlan 1`?',
          a: 'Нижні сервери чи комутатори доступу підключаються до обох вузлів VSX через MC-LAG, тож зворотний трафік із віддалених VTEP може потрапити на будь-якого з двох пірів. Використання спільного Anycast **`virtual-ip`** під `interface vxlan 1` показує всю пару VSX як один логічний VTEP в анонсах EVPN Type-2/3/5 та інкапсуляції VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка маршрутів EVPN Type-2/3/5, Jumbo MTU андерлею та Symmetric IRB',
        objectives: [
          'Перевірити jumbo MTU андерлею OSPF (`ping ... datagram-size 8900 df-bit`) перед запуском VXLAN.',
          'Простежити інсталяцію Type-2 MAC/IP та Type-5 префіксів із `L3VNI` Symmetric IRB.'
        ],
        steps: [
          'Налаштуйте два симуляторні VTEP AOS-CX (`10.255.0.11` / `10.255.0.12`) із пірингом BGP `l2vpn evpn` та `send-community extended`.',
          'Зіставте `VLAN 110 -> vni 10110` (`L2VNI`), `VLAN 120 -> vni 10120` та `VRF TENANT-CORP -> vni 50001` (`routing` L3VNI).',
          'Перевірте наповнення `show evpn mac-ip`, `show vxlan tunnel-table` і `show arp-suppression cache` між VTEP.'
        ]
      }
    },
    {
      title: 'AOS-CX 8325/8360 EVPN-VXLAN: underlay OSPF, BGP EVPN L2VNI/L3VNI Anycast Gateway i Symmetric IRB',
      designBrief: 'Projektuj skalowalne fabryki kampusowe i DC AOS-CX EVPN-VXLAN z warstwą underlay OSPF/eBGP, VSX Anycast VTEP, trasami BGP EVPN Type-2/3/5, L3VNI Symmetric IRB oraz Active Gateway.',
      overview: 'Nowoczesne rdzenie kampusowe i centra danych HPE Aruba (CX 8325, 8360, 9300, 6300) zastępują trunki L2 STP nakładkowymi fabrykami **BGP EVPN + VXLAN** (RFC 7432 / RFC 8365). Warstwa underlay IGP (OSPF Area 0 lub eBGP) dostarcza czyste ECMP między loopbackami VTEP; MP-BGP (`l2vpn evpn`) rozsyła trasy MAC/IP **Type-2**, BUM **Type-3** oraz prefiksy L3 **Type-5**; natomiast **Symmetric IRB** (`L2VNI` + `L3VNI` na VRF najemcy) w parze z **Active Gateway** (anycast SVI) umożliwia mobilność obciążeń w całej fabryce.',
      keyConcepts: [
        {
          term: 'Underlay OSPF + Loopback VTEP oraz VSX Anycast VTEP IP',
          detail: 'W AOS-CX `interface vxlan 1` zakańcza tunele na dedykowanym `/32` Loopback (`source ip 10.255.1.1`) ogłaszanym w OSPF Area 0 (`ip ospf network point-to-point` na łączach P2P dla szybkiego SPF bez DR/BDR!). Na parze **VSX** pełniącej rolę leaf/border VTEP OBA węzły VSX dzielą identyczny **Virtual-IP (`virtual-ip 10.255.1.100`)** na `interface vxlan 1`, dzięki czemu zdalne liście widzą jeden logiczny VTEP!'
        },
        {
          term: 'Typy tras BGP EVPN (Type-2, Type-3 i Type-5)',
          detail: '**Type-2 (MAC/IP Advertisement)** przenosi wyuczony MAC endpointu + opcjonalny `/32` IP + etykiety `L2VNI` / `L3VNI`. **Type-3 (Inclusive Multicast Ethernet Tag)** buduje drzewa replikacji wejściowej dla ruchu ARP/BUM w każdym `L2VNI` (eliminując multicast PIM w underlay!). **Type-5 (IP Prefix)** czysto ogłasza zewnętrzne i agregatowe podsieci w VRF `L3VNI` bez potrzeby przechowywania MAC hostów.'
        },
        {
          term: 'Symmetric IRB (`L2VNI` + `L3VNI`) vs Asymmetric IRB',
          detail: 'W **Asymmetric IRB** każdy przełącznik leaf musi posiadać KAŻDY VLAN w całej fabryce (słaba skalowalność). W **Symmetric IRB** wejściowy leaf routuje ze źródłowego `VLAN-10 (L2VNI 10010)` do wspólnego **VRF najemcy (`L3VNI 50001`)**, enkapsuluje po VXLAN używając `L3VNI 50001`, a wyjściowy leaf routuje do docelowego `VLAN-20 (L2VNI 10020)` — dzięki czemu liście utrzymują wyłącznie lokalne VLAN-y!'
        },
        {
          term: 'Rozproszony Active Gateway i ARP Suppression',
          detail: 'Każdy leaf VTEP utrzymuje identyczne `active-gateway ip` oraz `active-gateway mac` (`02:02:00:00:00:01`) na każdym SVI, oferując lokalny routing pierwszego skoku bez nawrotów. Włączenie **`arp-suppression`** na VLAN-ach `evpn` pozwala lokalnym liściom odpowiadać proxy na zapytania ARP bezpośrednio z tablic Type-2 MAC/IP zamiast rozsyłać broadcasty przez VXLAN.'
        }
      ],
      architectureDetails: [
        'Obowiązkowe Jumbo MTU w warstwie underlay (>=9000 bajtów): VXLAN dokłada 50 bajtów (Ethernet + IP + UDP/4789 + nagłówek VXLAN; 54 bajty z zachowanym tagiem 802.1Q) do ramek 1500-bajtowych. Każde fizyczne łącze spine-leaf, port LACP i `system interface-mtu` MUSZĄ być ustawione na `9198` (lub >=`9000` jumbo) razem z `ip mtu 9198` na interfejsach L3 underlay — w przeciwnym razie większe pakiety giną po cichu!',
        'Pułapka VSX VTEP Loopback i izolacji uplinków: na parze VSX VTEP współdzielącej `virtual-ip` `10.255.1.100`, jeśli jeden peer VSX utraci WSZYSTKIE uplinki do Spine przy działającym ISL, zdalne Spine nadal ślą ruch VXLAN do `10.255.1.100` (trafiający na zdrowy peer VSX), który przekazuje ruch przez ISL do pojedynczo podpiętych hostów — a odizolowany peer wychodzi przez L3 ISL SVI!',
        'Warunki wstępne przed wdrożeniem zmian EVPN-VXLAN: zweryfikuj stabilność ECMP underlay OSPF/BGP (`show ip ospf neighbors` Full i `ip mtu 9198` testowane przez `ping <remote-vtep-lo> size 8900 df-bit`); zapewnij unikalny `Route Distinguisher (RD)` na VTEP (`rd auto`) i spójne importy `Route Target (RT)` na liściach (`route-target both 65100:10010`); potwierdź `send-community extended` na OBU Spine Route Reflectors.',
        'Ostrzeżenie o ryzyku operacyjnym: pominięcie `send-community extended` na Spine BGP Route Reflector usuwa rozszerzone społeczności EVPN (Encapsulation Type VXLAN + Router MAC + RT) — trasy pojawiają się w `show bgp l2vpn evpn`, lecz NIGDY nie trafiają do tablic VXLAN/MAC/VRF; podobnie niezgodność numeru `L3VNI` między liśćmi po cichu wrzuca ruch między-VLAN-owy w czarną dziurę.',
        'Deterministyczna procedura rollbacku: (1) wdrażaj EVPN-VXLAN pojedynczymi VNI (`vlan <id> -> vni <id>`) najpierw na testowym VRF i zapisz `checkpoint PRE_EVPN_CUTOVER`; (2) jeśli przekazywanie L2 lub Symmetric IRB L3 zawiedzie po edycji VNI/RT/BGP, wykonaj `checkpoint rollback PRE_EVPN_CUTOVER` albo odepnij nowe mapowanie `vni` pod `interface vxlan 1` (`no vni <id>`) i sprawdź `show evpn evi` oraz `show interface vxlan 1`.'
      ],
      cliTitles: [
        'AOS-CX 8325/8360 EVPN-VXLAN Symmetric IRB: underlay OSPF, BGP EVPN, L2VNI/L3VNI i Active Gateway',
        'CLI weryfikacji płaszczyzny sterowania i danych EVPN-VXLAN (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show bgp l2vpn evpn summary` potwierdza sesje `Established` ze Spine Route Reflectors. `show interface vxlan 1` wykazuje `VTEP Source: 10.255.0.11`, `vni 10110 -> VLAN 110` (`Operational`) oraz `vni 50001 -> VRF TENANT-CORP (routing)`. `show evpn mac-ip` wypełnia wpisy Type-2 MAC/IP ze społecznościami Router MAC dla Symmetric IRB.',
      comparisonTable: {
        title: 'Typy tras BGP EVPN i zachowanie IRB na AOS-CX',
        headers: ['Trasa / tryb EVPN', 'Zawartość płaszczyzny sterowania', 'Rola w płaszczyźnie danych', 'Typowa pułapka awarii'],
        rows: [
          ['Route Type-2 (MAC/IP)', 'MAC + opcjonalny `/32` IP + L2VNI/L3VNI', 'Przełączanie unicast L2 i host L3 Symmetric IRB', 'Brak `send-community extended` gubi Router MAC'],
          ['Route Type-3 (IMET)', 'VTEP IP + L2VNI', 'Buduje listę Head-End Replication dla BUM', 'Niezgodność VLAN/VNI blokuje tunel Type-3'],
          ['Route Type-5 (IP Prefix)', 'Prefiks podsieci (np. `10.110.0.0/24`) + L3VNI', 'Routing zewnętrzny / poziom VRF na Border Leaf', 'Pominięte `redistribute connected` / `route-target` w VRF'],
          ['Symmetric vs Asymmetric IRB', 'Routing przez wspólny `L3VNI` (`vrf` VNI)', 'Liście potrzebują tylko lokalnych VLAN-ów (skala)', 'Różne ID `L3VNI` między liśćmi tworzą czarną dziurę L3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty na Leaf-1 (`VLAN 110`) pingują lokalny `active-gateway`, a `show bgp l2vpn evpn` odbiera trasy Type-2 z Leaf-2 (`VLAN 120`), lecz ruch routowany przez VXLAN ginie.',
          causes: [
            'Sesja BGP EVPN nie ma `send-community extended` (na Leaf lub Spine Route Reflector), obcinając społeczności EVPN Router MAC i Encapsulation wymagane dla Symmetric IRB.',
            'Lub numer `vni 50001` (`routing`) w `interface vxlan 1` albo `route-target` w `vrf TENANT-CORP` różnią się między Leaf-1 a Leaf-2.'
          ],
          resolution: [
            'Sprawdź szczegóły wpisu Type-2/Type-5 w `show bgp l2vpn evpn` i upewnij się, że obecne są `RT`, `Router MAC` oraz `Encapsulation: VXLAN`.',
            'Zweryfikuj identyczność `vni 50001` + `routing` pod `interface vxlan 1` na każdym VTEP w `TENANT-CORP`.'
          ]
        },
        {
          symptom: 'Krótkie pingi ICMP (`64` bajty) przechodzą przez VXLAN, natomiast sesje SSH/HTTPS/TLS między końcówkami na różnych VTEP zawieszają się.',
          causes: [
            'Interfejsy underlay spine-leaf pozostały na domyślnym MTU `1500` zamiast jumbo (`9198`), odrzucając ramki 1500B po dodaniu 50-bajtowego narzutu VXLAN.',
            'Path MTU Discovery (`ICMP Fragmentation Needed`) jest zablokowane w warstwie underlay.'
          ],
          resolution: [
            'Przetestuj bezpośrednio ścieżkę jumbo underlay: `ping 10.255.0.12 source 10.255.0.11 datagram-size 8900 do-not-fragment`.',
            'Ustaw spójnie `mtu 9198` oraz `ip mtu 9198` na wszystkich fizycznych łączach underlay i interfejsach L3.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AOS-CX EVPN-VXLAN stosuje Symmetric IRB (`L3VNI` per VRF) zamiast Asymmetric IRB w dużych fabrykach kampusowych i centrach danych?',
          a: 'Asymmetric IRB routuje na wejściowym liściu od razu do docelowego `L2VNI`, zmuszając KAŻDY przełącznik leaf w fabryce do tworzenia KAŻDEGO VLAN-u i SVI — marnując skalę VLAN i tablicę ARP/MAC TCAM. **Symmetric IRB** enkapsuluje ruch routowany przy użyciu wspólnego **`L3VNI`** przypisanego do VRF najemcy, więc każdy liść utrzymuje wyłącznie VLAN-y podłączone lokalnie do jego portów dostępowych.',
          difficulty: 'Principal'
        },
        {
          q: 'W parze AOS-CX VSX pełniącej funkcję border lub aggregation VTEP, dlaczego oba węzły konfigurują ten sam `virtual-ip` w `interface vxlan 1`?',
          a: 'Serwery podrzędne lub przełączniki dostępowe łączą się dwutorowo z oboma węzłami VSX przez MC-LAG, więc ruch powrotny ze zdalnych VTEP może trafić na dowolny z nich. Współdzielenie jednego anycastowego **`virtual-ip`** w `interface vxlan 1` sprawia, że cała para VSX prezentuje się jako jeden logiczny VTEP w ogłoszeniach EVPN Type-2/3/5 oraz enkapsulacji VXLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja tras EVPN Type-2/3/5, Jumbo MTU w underlay i Symmetric IRB',
        objectives: [
          'Potwierdzić jumbo MTU underlay OSPF (`ping ... datagram-size 8900 df-bit`) przed zestawieniem VXLAN.',
          'Prześledzić instalację tras Type-2 MAC/IP i Type-5 z `L3VNI` Symmetric IRB.'
        ],
        steps: [
          'Skonfiguruj dwa symulatorowe VTEP AOS-CX (`10.255.0.11` / `10.255.0.12`) w sesji BGP `l2vpn evpn` z `send-community extended`.',
          'Zmapuj `VLAN 110 -> vni 10110` (`L2VNI`), `VLAN 120 -> vni 10120` oraz `VRF TENANT-CORP -> vni 50001` (`routing` L3VNI).',
          'Zweryfikuj poprawne wypełnienie `show evpn mac-ip`, `show vxlan tunnel-table` i `show arp-suppression cache` między VTEP.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 16: aruba / aruba-central-hierarchy-multi-edit
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-central-hierarchy-multi-edit',
    {
      title: 'Aruba Central: UI Groups проти Template Groups і Multi-Edit, змінні, сповіщення про дрейф і Firmware Compliance',
      designBrief: 'Обирайте між Aruba Central UI Groups + MultiEdit проти Template Groups + Variables, усувайте дрейф і збої синтаксису шаблонів та контролюйте Firmware Compliance.',
      overview: 'HPE Aruba Networking Central пропонує три моделі конфігурування комутаторів — **UI Groups**, **MultiEdit** (усередині UI Groups) і **Template Groups** із CSV-**змінними (Variables)** — і вибір хибної моделі або переміщення пристроїв між типами груп без підготовки призводить до миттєвого затирання конфігурацій чи блокування синхронізації. Старші інженери розуміють, як UI-форми зливаються з MultiEdit CLI, чому одна несумісна для моделі команда ламає Template Group і як **Config Status** та **Firmware Compliance** підтримують стабільність парку.',
      keyConcepts: [
        {
          term: 'UI Groups проти Template Groups (взаємна виключність)',
          detail: 'В Aruba Central група комутаторів є АБО **UI Group** (форми GUI + редактор MultiEdit CLI), АБО **Template Group** (текстові шаблони + CSV-змінні `%_sys_ip%`, `%hostname%`). Template Groups не мають жодних GUI-меню комутатора і не підтримують MultiEdit — оптимально для масової уніфікації 500+ філій 6200/6300.'
        },
        {
          term: 'Режим MultiEdit (потужний CLI-інструмент у UI Group)',
          detail: 'Доступний **ЛИШЕ всередині UI Groups**, **MultiEdit** відображає живу конфігурацію AOS-CX для одного чи кількох комутаторів із підсвіткою синтаксису, автодоповненням і перевіркою відмінностей — даючи змогу налаштовувати просунуті функції поза GUI (BGP route-maps, EVPN) без втрати управління UI Group.'
        },
        {
          term: 'Змінні шаблонів (Variables) і діагностика збоїв синхронізації',
          detail: 'Template Groups генерують конфіги через токени `%variable%` та умови `%if ...%`. **Пастка**: якщо ОДИН рядок CLI у шаблоні не пройде валідацію парсера AOS-CX на цільовому комутаторі (наприклад, неіснуючий порт SFP28 на 24-портовій моделі), комутатор переходить у `Failed` / `Synchronization Pending` і блокує всі наступні пуші.'
        },
        {
          term: 'Дрейф конфігурації (Config Drift), локальний блок CLI і Firmware Compliance',
          detail: 'Після підключення до Central (`aruba-central` connected) локальний запис CLI заблоковано (`aruba-central support-mode` тимчасово розблоковує CLI для аварійного втручання — генеруючи попередження **Config Drift**!). **Firmware Compliance** планує автоматизовані поетапні оновлення AP/Switch/Gateway у вікна обслуговування.'
        }
      ],
      architectureDetails: [
        'Правило безпечної міграції груп (захист від затирання конфігурації при перенесенні): переміщення AOS-CX комутатора з UI Group у Template Group (або навпаки) без підготовки миттєво пушить базову конфігурацію цільової групи — перезаписуючи VLAN, аплінки та SVI керування! Завжди попередньо наповнюйте цільову групу, знімайте локальний `checkpoint` і перевіряйте хмарний шлях до Central.',
        'Навігація в UI для щоденної роботи: `Global > Organization > Groups` (створення UI/Template груп); `<Group> > Devices > Switches > Config` (перемикач `UI` / `MultiEdit` угорі праворуч); `<Group> > Devices > Switches > Config Status` (точна діагностика рядка помилки `In Sync` проти `Failed`); `Global > Firmware` (базова версія `Compliance` та вікна автоперезавантаження).',
        'Передумови перед пушем редагувань шаблону чи Firmware Compliance: перевіряйте синтаксис MultiEdit спершу на одному канарійковому комутаторі; переконайтеся, що умови `%if _sys_model==...%` охоплюють усі апаратні SKU в групі; перевірте TLS-досяжність `aruba-central` (`show aruba-central`), DNS і NTP; суворо обмежуйте розклад Firmware Compliance затвердженими вікнами обслуговування.',
        'Попередження про операційний ризик: увімкнення `Auto` Firmware Compliance глобально без перевірки розкладів по групах примусово перезавантажує комутатори доступу й точки доступу вдень; так само постійно залишений `aruba-central support-mode` без перенесення правок у Central призводить до затирання аварійних змін під час наступної синхронізації.',
        'Детермінована процедура відкату: (1) якщо коміт MultiEdit чи Template ламає зв’язність або видає збій `Config Status`, відкрийте `Audit > Config Status`, знайдіть відхилений рядок і поверніть шаблон до попередньої версії Git/Central; (2) якщо втрачено зв’язок із хмарою (`show aruba-central` disconnected), підключіться через консоль, тимчасово увімкніть `aruba-central support-mode` і виконайте `checkpoint rollback <pre-change>` перед відновленням синхронізації Central.'
      ],
      cliTitles: [
        'Фрагмент AOS-CX Template Group з умовами за моделлю та змінними',
        'Перевірка агента Aruba Central, блокування дрейфу й аварійний відкат через Support-Mode'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show aruba-central` показує `Connection status: connected`, `Server URL: ...central.arubanetworks.com` і `Configuration state: In-Sync`. У Central `Config Status` підтверджує нуль помилок парсера для всіх змінних (`%_sys_hostname%`, `%_sys_mgmt_ip%`), а Firmware Compliance планує оновлення групи чітко на неділю о `02:00`.',
      comparisonTable: {
        title: 'Порівняння режимів керування комутаторами в Aruba Central',
        headers: ['Критерій', 'UI Group (GUI-форми)', 'UI Group + MultiEdit', 'Template Group + Variables'],
        rows: [
          ['Інтерфейс налаштування', 'Візуальні меню та перемикачі WebUI', 'Живий мульти-пристрійний CLI у UI Group', 'Текстові шаблони (`%var%`) + завантаження CSV'],
          ['Покриття функцій CLI AOS-CX', 'Підмножина, винесена в UI Central', '100% команд AOS-CX CLI', '100% команд AOS-CX CLI'],
          ['Масштабування на 500+ сайтів', 'Ручні налаштування по групах в UI', 'Зручно для 5–50 кастомних комутаторів', 'Найкраще для 100–5 000 типових філій'],
          ['Зміна типу групи', 'Вільне перемикання MultiEdit', 'Єдиний стан із UI Group', 'Переміщення UI <-> Template перезаписує конфіг!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор AOS-CX 6200 в Aruba Central показує `Synchronization Failed` / `Config Error` після додавання нового фрагмента SNMP/ACL.',
          causes: [
            'Template Group надіслав синтаксис чи номер інтерфейсу (напр. `1/1/52` на 24-портовій моделі), непідтримуваний цим апаратним SKU чи версією AOS-CX.',
            'Або на комутаторі залишився увімкненим `aruba-central support-mode`, який блокує застосування конфігурації Central.'
          ],
          resolution: [
            'Відкрийте `<Group> > Devices > Switches > Config Status` в Aruba Central, щоб побачити точний рядок CLI, відхилений парсером комутатора.',
            'Огорніть модель-залежні порти в умови `%if _sys_model=...%` (або перевірте `no aruba-central support-mode`).'
          ]
        },
        {
          symptom: 'Комутатор, перенесений до нової Template Group, миттєво втрачає SSH та аплінк одразу після підключення до Central.',
          causes: [
            'У цільовій Template Group бракувало транкових VLAN аплінка чи `ip route 0.0.0.0/0` керування — Central перезаписав конфіг і перерізав власний тунель у хмару.',
            'Відсутній рядок змінних у завантаженому CSV для серійного номера / MAC цього комутатора.'
          ],
          resolution: [
            'Підключіться через консоль, перевірте `show aruba-central`, тимчасово увімкніть `aruba-central support-mode` та виконайте `checkpoint rollback`.',
            'Виправте відсутні рядки шаблону/CSV-змінні перед вимкненням `support-mode`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Aruba Central UI Group доступний MultiEdit, тоді як у Template Group функція MultiEdit повністю вимкнена?',
          a: 'У UI Groups Central підтримує структуровану схему, де UI-форми та команди MultiEdit CLI симетрично транслюються в OVSDB-конфігурацію комутатора — дозволяючи вводити CLI-команди, яких ще немає в інтерфейсі. Натомість Template Groups працюють виключно рендерингом плоских текстових шаблонів + CSV-змінних; змішування UI/MultiEdit із текстовими шаблонами створювало б нерозв’язні конфлікти злиття.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо інженер увімкне `aruba-central support-mode` на керованому через Central комутаторі AOS-CX під час аварії та забуде вимкнути його?',
          a: 'Увімкнення `support-mode` відкриває локальний запис у CLI і призупиняє примусове застосування політики з Central — утворюючи розбіжність (`Config Drift`) між комутатором і шаблоном групи. Пізніше вимкнення `support-mode` або пуш оновлення з Central перезапише ці локальні аварійні зміни, якщо їх не перенесено в Central завчасно.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка синтаксису MultiEdit, умов шаблону та відновлення Support-Mode',
        objectives: [
          'Розрізнити процеси UI Group + MultiEdit і Template Group із CSV-змінними.',
          'Відпрацювати діагностику `Config Status` та безпечне аварійне відновлення через `aruba-central support-mode`.'
        ],
        steps: [
          'Складіть фрагмент Template Group з умовами `%if _sys_model=...%` для захисту аплінків 24- і 48-портових моделей.',
          'Переконайтеся, що всі обов’язкові CSV-змінні (`_sys_hostname`, `_sys_mgmt_ip`, `_sys_gw`) заповнені до призначення пристрою.',
          'Перегляньте `show aruba-central` і задокументуйте точні кроки локального відкату через `checkpoint rollback`, якщо невдалий пуш переріже зв’язок із Central.'
        ]
      }
    },
    {
      title: 'Aruba Central: UI Groups vs Template Groups i Multi-Edit, zmienne, alerty dryfu oraz Firmware Compliance',
      designBrief: 'Wybieraj świadomie między Aruba Central UI Groups + MultiEdit a Template Groups + Variables, eliminuj dryf konfiguracji i błędy składni oraz zarządzaj Firmware Compliance.',
      overview: 'HPE Aruba Networking Central oferuje trzy modele konfiguracji przełączników — **UI Groups**, **MultiEdit** (wewnątrz UI Groups) i **Template Groups** ze **zmiennymi CSV (Variables)** — a wybór niewłaściwego modelu lub bezrefleksyjne przenoszenie urządzeń między typami grup wywołuje natychmiastowe nadpisanie konfiguracji bądź blokadę synchronizacji. Doświadczeni administratorzy rozumieją, jak formularze UI łączą się z MultiEdit CLI, dlaczego pojedyncza błędna linia niszczy Template Group oraz jak **Config Status** i **Firmware Compliance** pilnują stabilności floty.',
      keyConcepts: [
        {
          term: 'UI Groups vs Template Groups (wzajemne wykluczanie)',
          detail: 'W Aruba Central grupa przełączników jest ALBO **UI Group** (formularze GUI + edytor MultiEdit CLI), ALBO **Template Group** (szablony tekstowe + zmienne CSV takie jak `%_sys_ip%`, `%hostname%`). Template Groups nie posiadają menu GUI dla przełącznika ani trybu MultiEdit — idealne do masowej standaryzacji 500+ oddziałów na 6200/6300.'
        },
        {
          term: 'Tryb MultiEdit (narzędzie CLI w UI Group)',
          detail: 'Dostępny **WYŁĄCZNIE wewnątrz UI Groups**, **MultiEdit** prezentuje aktywną konfigurację AOS-CX dla jednego lub wielu przełączników jednocześnie z kolorowaniem składni, autouzupełnianiem i podglądem różnic — umożliwiając konfigurację zaawansowanych opcji spoza GUI (BGP route-maps, EVPN) bez utraty zarządzania UI Group.'
        },
        {
          term: 'Zmienne szablonów (Variables) i diagnostyka błędów synchronizacji',
          detail: 'Template Groups renderują konfiguracje za pomocą tokenów `%variable%` oraz warunków `%if ...%`. **Pułapka**: jeśli choć JEDNA linia CLI w szablonie nie przejdzie walidacji parsera AOS-CX na docelowym przełączniku (np. nieistniejący port SFP28 na modelu 24-portowym), przełącznik wpada w stan `Failed` / `Synchronization Pending` i blokuje kolejne wdrożenia.'
        },
        {
          term: 'Dryf konfiguracji (Config Drift), lokalna blokada CLI i Firmware Compliance',
          detail: 'Po połączeniu z Central (`aruba-central` connected) lokalny zapis CLI jest zablokowany (`aruba-central support-mode` tymczasowo odblokowuje CLI na czas awarii — zgłaszając ostrzeżenie **Config Drift**!). **Firmware Compliance** planuje automatyczne etapowe aktualizacje AP/Switch/Gateway w oknach serwisowych.'
        }
      ],
      architectureDetails: [
        'Zasada bezpiecznego przenoszenia między grupami (ochrona przed utratą konfiguracji): przeniesienie przełącznika AOS-CX z UI Group do Template Group (lub odwrotnie) bez przygotowania natychmiast wypycha bazową konfigurację grupy docelowej — nadpisując VLAN-y, uplinki i SVI zarządzające! Zawsze wcześniej przygotuj grupę docelową, wykonaj lokalny `checkpoint` i zweryfikuj osiągalność chmury Central.',
        'Ścieżki nawigacji w UI dla codziennych operacji: `Global > Organization > Groups` (tworzenie grup UI/Template); `<Group> > Devices > Switches > Config` (przełącznik `UI` / `MultiEdit` w prawym górnym rogu); `<Group> > Devices > Switches > Config Status` (dokładna diagnostyka linii błędu `In Sync` vs `Failed`); `Global > Firmware` (poziom `Compliance` i okna automatycznego restartu).',
        'Warunki wstępne przed wypchnięciem zmian szablonu lub Firmware Compliance: przetestuj składnię MultiEdit najpierw na jednym przełączniku pilotażowym; upewnij się, że warunki `%if _sys_model==...%` pokrywają każdy model sprzętowy w grupie; sprawdź połączenie TLS `aruba-central` (`show aruba-central`), DNS i NTP; ustaw harmonogram Firmware Compliance ściśle w zatwierdzonych oknach serwisowych.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `Auto` Firmware Compliance globalnie bez weryfikacji okien w grupach wywoła natychmiastowe dzienne restarty przełączników dostępowych i AP; podobnie pozostawienie `aruba-central support-mode` bez przeniesienia poprawek do Central prowadzi do nadpisania ratunkowych zmian przy najbliższej synchronizacji.',
        'Deterministyczna procedura rollbacku: (1) jeśli commit MultiEdit lub Template zrywa łączność albo wywołuje błąd `Config Status`, otwórz `Audit > Config Status`, odszukaj odrzuconą linię i przywróć szablon do poprzedniej wersji Git/Central; (2) w razie utraty łączności z chmurą (`show aruba-central` disconnected) wejdź przez konsolę, tymczasowo włącz `aruba-central support-mode` i wykonaj `checkpoint rollback <pre-change>` przed przywróceniem synchronizacji Central.'
      ],
      cliTitles: [
        'Fragment AOS-CX Template Group z logiką warunkową modelu i zmiennymi',
        'Status agenta Aruba Central, blokada dryfu i ratunkowe odtworzenie Support-Mode'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show aruba-central` zwraca `Connection status: connected`, `Server URL: ...central.arubanetworks.com` oraz `Configuration state: In-Sync`. `Config Status` w Central potwierdza zero błędów parsera dla wszystkich zmiennych (`%_sys_hostname%`, `%_sys_mgmt_ip%`), podczas gdy Firmware Compliance planuje aktualizację grupy czysto na niedzielę o `02:00`.',
      comparisonTable: {
        title: 'Porównanie trybów zarządzania przełącznikami w Aruba Central',
        headers: ['Cecha', 'UI Group (Formularze GUI)', 'UI Group + MultiEdit', 'Template Group + Variables'],
        rows: [
          ['Interfejs konfiguracji', 'Wizualne menu i przełączniki WebUI', 'Wielourządzeniowy edytor CLI w UI Group', 'Szablony tekstowe (`%var%`) + import CSV'],
          ['Pokrycie funkcji CLI AOS-CX', 'Podzbiór wyeksponowany w UI Central', '100% poleceń AOS-CX CLI', '100% poleceń AOS-CX CLI'],
          ['Powtarzalność dla 500+ lokalizacji', 'Ręczne klikanie na grupę w UI', 'Dobre dla 5–50 niestandardowych przełączników', 'Najlepsze dla 100–5 000 ustandaryzowanych oddziałów'],
          ['Wpływ zmiany typu grupy', 'Swobodne przełączanie MultiEdit', 'Współdzieli stan spójnie z UI Group', 'Przeniesienie UI <-> Template nadpisuje konfigurację!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik AOS-CX 6200 w Aruba Central zgłasza `Synchronization Failed` / `Config Error` po wdrożeniu nowej sekcji SNMP/ACL.',
          causes: [
            'Template Group wysłał składnię lub numer interfejsu (np. `1/1/52` na przełączniku 24-portowym) nieobsługiwany przez ten model SKU lub wersję AOS-CX.',
            'Lub na przełączniku pozostał włączony `aruba-central support-mode`, blokując synchronizację z Central.'
          ],
          resolution: [
            'Otwórz `<Group> > Devices > Switches > Config Status` w Aruba Central, aby zobaczyć dokładną linię CLI odrzuconą przez parser przełącznika.',
            'Otocz porty specyficzne dla modelu warunkami `%if _sys_model=...%` (lub upewnij się co do `no aruba-central support-mode`).'
          ]
        },
        {
          symptom: 'Przełącznik przeniesiony do nowej Template Group traci SSH i uplink natychmiast po połączeniu z Central.',
          causes: [
            'Docelowa Template Group nie zawierała VLAN-ów na trunku uplinkowym lub `ip route 0.0.0.0/0` zarządzania — Central nadpisał konfigurację i odciął własny tunel do chmury.',
            'Brakujący wiersz zmiennych w pliku CSV dla numeru seryjnego / MAC tego przełącznika.'
          ],
          resolution: [
            'Zaloguj się przez konsolę, sprawdź `show aruba-central`, włącz tymczasowo `aruba-central support-mode` i uruchom `checkpoint rollback`.',
            'Uzupełnij brakujące linie szablonu / zmienne CSV przed wyłączeniem `support-mode`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Aruba Central UI Group można korzystać z MultiEdit, podczas gdy w Template Group tryb MultiEdit jest całkowicie zablokowany?',
          a: 'W UI Groups Central utrzymuje ustrukturyzowany schemat, w którym formularze UI oraz polecenia MultiEdit CLI przekładają się symetrycznie na konfigurację OVSDB przełącznika — pozwalając sięgać do CLI po opcje jeszcze nieobecne w UI. Template Groups działają wyłącznie przez renderowanie płaskich szablonów tekstowych + zmiennych CSV; mieszanie edycji UI/MultiEdit z szablonem tekstowym tworzyłoby nierozwiązywalne konflikty scalania.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli inżynier uruchomi `aruba-central support-mode` na przełączniku AOS-CX zarządzanym przez Central podczas awarii i zapomni go wyłączyć?',
          a: 'Włączenie `support-mode` odblokowuje lokalny zapis w CLI i wstrzymuje egzekwowanie polityki z Central — pozostawiając przełącznik w stanie rozbieżności (`Config Drift`) wobec grupy. Późniejsze wyłączenie `support-mode` lub wypchnięcie aktualizacji z Central nadpisze te lokalne zmiany awaryjne, jeśli nie zostały wcześniej odzwierciedlone w Central.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja składni MultiEdit, warunków szablonów i odtwarzania Support-Mode',
        objectives: [
          'Rozróżnić przepływ pracy UI Group + MultiEdit od Template Group ze zmiennymi CSV.',
          'Przećwiczyć diagnostykę `Config Status` oraz bezpieczne odtwarzanie przez `aruba-central support-mode`.'
        ],
        steps: [
          'Przygotuj fragment Template Group z warunkami `%if _sys_model=...%` chroniącymi porty uplinkowe modeli 24- i 48-portowych.',
          'Potwierdź kompletność wymaganych zmiennych CSV (`_sys_hostname`, `_sys_mgmt_ip`, `_sys_gw`) przed przypisaniem urządzenia.',
          'Przeanalizuj `show aruba-central` i udokumentuj kroki lokalnego rollbacku przez `checkpoint rollback` na wypadek odcięcia łączności z Central.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 17: aruba / aruba-aos10-microbranch-overlay
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-aos10-microbranch-overlay',
    {
      title: 'Aruba AOS-10 Microbranch проти Tunneled/Bridge SSID: рольова пересилка та відмовостійкість WAN-аплінків',
      designBrief: 'Замінюйте фізичні шлюзи малих філій точками доступу AOS-10 Microbranch з IPsec-оверлеями під керуванням Central, режимами CL2/DL3/NAT і SLA-резервуванням WAN.',
      overview: 'В **AOS-10** точка доступу **EdgeConnect Microbranch** замінює окремий шлюз філії в невеликих офісах, клініках і домашніх офісах керівників, термінуючи **IPsec SD-WAN оверлеї безпосередньо на AP** у напрямку кластерів **VPN Concentrator (VPNC)** у ЦОД під оркестрацією Aruba Central. На відміну від звичайних кампусних AP, Microbranch AP підтримують три окремі режими пересилки на рівні SSID/ролі — **Centralized L2 (CL2)**, **Distributed L3 (DL3)** і **Distributed L3 NATed** — із моніторингом SLA подвійних WAN-каналів.',
      keyConcepts: [
        {
          term: 'Campus AP (Bridge/Tunneled) проти Microbranch AP',
          detail: 'Стандартні **Campus AP** працюють у режимах `AP-Only` (локальний Bridge) або `AP + Gateway` (тунель GRE/IPsec чи Mixed) усередині корпоративної LAN. **Microbranch AP** підключаються прямо до неконтрольованого широкосмугового чи LTE-каналу, виконують stateful PEF-фаєрволінг, локальний DHCP/NAT і PBR на самій точці доступу та будують IPsec до Hub VPNC без локального шлюзу.'
        },
        {
          term: 'Режими пересилання Microbranch: CL2 проти DL3 проти DL3 NATed',
          detail: '**Centralized L2 (CL2)** передає трафік клієнтів через GRE-over-IPsec на Hub VPNC (який тримає підмережу/DHCP/шлюз — зручно для збереження IP при роумінгу в 2–3-точкових мікрофіліях). **Distributed L3 (DL3)** робить AP локальним L3-шлюзом, спрямовуючи корпоративні префікси в IPsec через **Route Orchestration**, а Інтернет — локально. **DL3 NATed** ізолює гостьові SSID через локальний source-NAT прямо у WAN AP.'
        },
        {
          term: 'Кластер VPNC і хмарна оркестрація маршрутів (Cloud Route Orchestrator)',
          detail: 'Aruba Central **Cloud Route Orchestrator** автоматично вивчає підмережі DL3 Microbranch та обмінюється ними з BGP/OSPF-пірами Hub VPNC (використовуючи **VRRP VIP** для CL2 і резервовані IPsec-тунелі до Primary/Secondary VPNC ЦОД), усуваючи ручні статичні криптомапи.'
        },
        {
          term: 'Подвійні WAN-аплінки (Ethernet + USB LTE/5G) і SLA-перемикання',
          detail: 'Microbranch AP безперервно тестують основний WAN (`E0` Ethernet) проти резервного (`USB LTE` або `E1` Ethernet) синтетичними **WAN Health Checks** (ICMP/HTTP-зонди до ЦОД чи Інтернету). При втратах чи високій затримці IPsec-тунелі та локальний NAT автоматично переходять на стільниковий/резервний канал.'
        }
      ],
      architectureDetails: [
        'Пастка роумінгу CL2 проти DL3 у багатоточковій мікрофілії: у невеликій філії з 2–3 Microbranch AP на локальному комутаторі режим **DL3** дає окремі підмережі на кожній AP без спеціального налаштування, що рве L2-роумінг! Для філій із кількома AP та вимогою збереження IP обирайте **Centralized L2 (CL2)** на VPNC або локальний AOS-10 Gateway.',
        'MTU і примусове зменшення TCP MSS поверх домашнього Broadband/LTE: кабельні PPPoE (`1492` MTU) та 4G/5G LTE (`1428` MTU) мінус заголовки IPsec/GRE Microbranch (`~60–80` байтів) залишають ефективний payload MTU близько `1350–1380` байтів. Завжди вмикайте TCP MSS clamping (`1350`) на тунелях Microbranch/VPNC для безперебійного TLS.',
        'Передумови перед розгортанням груп Microbranch AP: виділіть для Microbranch AP **окрему групу AOS-10 Microbranch** (НІКОЛИ не змішуйте Campus AP і Microbranch AP в одній групі!); перевірте ліцензування кластера Hub VPNC (`Foundation`/`Advanced` SD-Branch + ліцензії Central AP) та статичні публічні IP (`UDP 4500/500`) на WAN VPNC; узгодьте неперекривні CIDR у Route Orchestrator.',
        'Попередження про операційний ризик: переведення активної Campus AP у групу Microbranch перетворює її порт аплінка на маршрутизований WAN/NAT-інтерфейс із негайним обривом транкового LAN-бріджингу та перезавантаженням; так само пропуск локальних правил виходу DNS/SaaS загонить 100% відеодзвінків Zoom/M365 у Hub VPNC.',
        'Детермінована процедура відкату: (1) залишайте базову групу Campus/Bridge AP недоторканою та переносіть спершу лише 1–2 пілотні AP; (2) якщо тунелі IPsec не піднімаються (`show crypto ipsec sa` порожня) або клієнти не отримують маршрутів, перемістіть пілотну AP назад до попередньої групи (`Devices > Access Points > Move`) або перемкніть PBR на локальний вихід DL3 NAT під час перевірки дозволів `UDP/4500` на VPNC.'
      ],
      cliTitles: [
        'Шляхи конфігурації AOS-10 Microbranch в Aruba Central і верифікація IPsec/маршрутів на VPNC',
        'CLI діагностики аплінка, оверлейних тунелів та ролей клієнтів на Microbranch AP (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show ap uplink` на Microbranch AP показує `eth0` Active (`SLA: Up, Loss: 0%, RTT: 14ms`) і `usb-lte` Standby (`Ready`). `show ap tunnel summary` відображає подвійні тунелі IPsec (`UP`) до Primary та Secondary кластерів VPNC, а `show user-table` підтверджує `Role: corp-employee` (`DL3`) і `Role: guest-nat` (`DL3-NAT`).',
      comparisonTable: {
        title: 'Порівняння режимів пересилання AOS-10 Microbranch',
        headers: ['Режим пересилання', 'Розташування Default Gateway', 'Збереження IP при роумінгу між AP', 'Найкращий корпоративний сценарій'],
        rows: [
          ['Centralized L2 (CL2)', 'Hub VPNC (VRRP VIP)', 'Так (безшовно між AP через VPNC)', 'Малі клініки/філії з 2–3 AP без локального L3'],
          ['Distributed L3 (DL3)', 'Сама точка Microbranch AP', 'Локально в межах підмережі однієї AP', 'Одиночні AP у філіях із локальним виходом SaaS + Corp IPsec'],
          ['Distributed L3 NATed', 'Microbranch AP (з NAT)', 'Лише локальний NAT', 'Гостьовий Wi-Fi, підрядники або ізольований вихід в Інтернет'],
          ['Campus Tunneled/Bridge', 'Локальний комутатор / GW-кластер', 'Повноцінний кампусний роумінг', 'Звичайні офіси й кампуси з локальним Gateway/LAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Microbranch AP виходить онлайн в Aruba Central (`eth0` інтернет працює), але клієнти `Corp-SSID` не досягають серверів ЦОД (`show crypto ipsec sa` порожня).',
          causes: [
            'Вищестоящий провайдер, готель чи домашній NAT-маршрутизатор блокує вихідний IPsec NAT-T (`UDP/4500`) або IKE (`UDP/500`) до публічного IP Hub VPNC.',
            'Або на Hub VPNC не призначено відповідну групу Microbranch чи порушена довіра сертифікатів у Central.'
          ],
          resolution: [
            'Виконайте `show ap tunnel summary` на Microbranch AP і `show crypto isakmp sa` на VPNC Gateway.',
            'Переконайтеся, що периметровий фаєрвол ЦОД пропускає `UDP/500` і `UDP/4500` на WAN VIP VPNC, та перевірте стан route-orchestration.'
          ]
        },
        {
          symptom: 'Дзвінки Teams/Zoom або завантаження SaaS зависають на Microbranch `DL3` SSID, тоді як невеликі вебсторінки відкриваються.',
          causes: [
            'Відсутнє затискання TCP MSS (`1350`) поверх PPPoE/LTE WAN + накладних витрат IPsec, що викликає чорну діру PMTUD.',
            'Або `Corp-SSID` не має правил локального виходу SaaS, ганяючи весь медіатрафік M365/Zoom через резервний LTE-канал до VPNC.'
          ],
          resolution: [
            'Увімкніть TCP MSS clamping (`1350` байтів) на інтерфейсах WAN / тунелів Microbranch.',
            'Перевірте, що рольовий PBR спрямовує довірені SaaS (`M365`/`Zoom`) локально через `eth0`, залишаючи корпоративний RFC 1918 для IPsec VPNC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чим відрізняються Centralized L2 (CL2) і Distributed L3 (DL3) для філії з 2 точками AOS-10 Microbranch порівняно з домашнім офісом з 1 AP?',
          a: 'У **CL2** підмережа клієнта й шлюз за замовчуванням живуть на Hub VPNC через GRE-over-IPsec — тож ноутбук під час переходу між AP1 і AP2 у 2-точковій клініці зберігає IP без обривів, хоча весь трафік тунелюється в хаб. У **DL3** кожна Microbranch AP виступає власним локальним L3-шлюзом із Route Orchestration — ідеально для 1-AP офісу з локальним виходом у SaaS, але незручно при роумінгу між різними підмережами AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Microbranch AP НІКОЛИ не можна змішувати зі звичайною групою Campus AP в Aruba Central?',
          a: 'Групи Campus AP і Microbranch AP застосовують принципово несумісні персони пристроїв: Microbranch перетворює AP на stateful WAN-маршрутизатор із NAT, DHCP-серверами, локальним PBR і оркестрацією IPsec до VPNC. Переміщення живої Campus AP у групу Microbranch миттєво зламає існуючий транковий кампусний бріджинг VLAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: проєктування Microbranch CL2 проти DL3 PBR та SLA-перемикання WAN',
        objectives: [
          'Розподілити корпоративний і гостьовий трафік між режимами `DL3` PBR, `DL3 NATed` і `CL2`.',
          'Налаштувати пороги WAN Health Check та перевірити IPsec-піринг VPNC `UDP/4500`.'
        ],
        steps: [
          'Складіть шаблон AOS-10 Microbranch із `eth0` Primary + `USB LTE` Backup і синтетичним SLA-перемиканням за RTT/втратами.',
          'Визначте рольові політики PBR: `10.0.0.0/8` -> VPNC IPsec (`MSS 1350`) та `SaaS/Internet` -> локальний вихід.',
          'Задокументуйте перевірки `show ap uplink`, `show ap tunnel summary` та VPNC `show crypto ipsec sa`.'
        ]
      }
    },
    {
      title: 'Aruba AOS-10 Microbranch vs Tunneled/Bridge SSID: przekazywanie oparte na rolach i failover uplinków WAN',
      designBrief: 'Zastępuj fizyczne bramy małych oddziałów punktami dostępowymi AOS-10 Microbranch łączącymi nakładki IPsec pod kontrolą Central, tryby CL2/DL3/NAT oraz przełączanie WAN SLA.',
      overview: 'W **AOS-10** punkt dostępowy **EdgeConnect Microbranch** eliminuje dedykowaną bramę oddziałową w małych biurach, przychodniach i gabinetach domowych, zakańczając **tunele nakładkowe IPsec SD-WAN bezpośrednio na AP** w kierunku klastrów **VPN Concentrator (VPNC)** w centrum danych pod orkiestracją Aruba Central. W odróżnieniu od standardowych kampusowych AP, punkty Microbranch obsługują trzy tryby przekazywania per SSID/rola — **Centralized L2 (CL2)**, **Distributed L3 (DL3)** i **Distributed L3 NATed** — ze SLA monitorowaniem dwóch łączy WAN.',
      keyConcepts: [
        {
          term: 'Campus AP (Bridge/Tunneled) vs Microbranch AP',
          detail: 'Standardowe **Campus AP** pracują jako `AP-Only` (lokalny Bridge) lub `AP + Gateway` (tunel GRE/IPsec bądź Mixed) wewnątrz firmowego LAN. **Microbranch AP** stoją bezpośrednio na niezaufanym łączu szerokopasmowym/LTE, uruchamiają stanową zaporę PEF, lokalny DHCP/NAT oraz PBR na samym AP i budują IPsec do Hub VPNC bez lokalnej bramy.'
        },
        {
          term: 'Tryby przekazywania Microbranch: CL2 vs DL3 vs DL3 NATed',
          detail: '**Centralized L2 (CL2)** mostkuje ruch klienta przez GRE-over-IPsec wprost do Hub VPNC (który utrzymuje podsieć/DHCP/bramę — idealne do zachowania IP przy roamingu w małych 2–3-AP oddziałach). **Distributed L3 (DL3)** czyni AP lokalną bramą domyślną L3, kierując prefiksy korporacyjne przez IPsec w **Route Orchestration**, a Internet lokalnie. **DL3 NATed** izoluje gości przez lokalny source-NAT prosto na WAN AP.'
        },
        {
          term: 'Klaster VPNC i chmurowa orkiestracja tras (Cloud Route Orchestrator)',
          detail: 'Aruba Central **Cloud Route Orchestrator** automatycznie uczy się podsieci DL3 Microbranch i wymienia je z peerami BGP/OSPF Hub VPNC (używając **VRRP VIP** dla CL2 oraz nadmiarowych tuneli IPsec do Primary/Secondary VPNC DC), eliminując ręczne statyczne mapy kryptograficzne.'
        },
        {
          term: 'Podwójne uplinki WAN (Ethernet + USB LTE/5G) i failover SLA',
          detail: 'Microbranch AP stale kontrolują główny WAN (`E0` Ethernet) vs zapasowy (`USB LTE` lub `E1` Ethernet) przez syntetyczne **WAN Health Checks** (sondy ICMP/HTTP do DC lub Internetu). Przy stratach lub przekroczeniu opóźnień tunele IPsec i lokalny NAT automatycznie przełączają się na łącze komórkowe/zapasowe.'
        }
      ],
      architectureDetails: [
        'Pułapka roamingu CL2 vs DL3 w wielo-AP mikrooddziale: w małym oddziale z 2–3 Microbranch AP na lokalnym przełączniku tryb **DL3** przydziela osobne podsieci per AP bez specjalnego strojenia, co zrywa roaming L2! Dla mikrooddziałów z kilkoma AP wymagających zachowania adresu IP wybierz **Centralized L2 (CL2)** do VPNC lub wdróż lokalną bramę AOS-10.',
        'MTU i wymuszenie TCP MSS na domowym łączu Broadband/LTE: łącza PPPoE (`1492` MTU) i 4G/5G LTE (`1428` MTU) minus nagłówki IPsec/GRE Microbranch (`~60–80` bajtów) zostawiają użyteczne MTU około `1350–1380` bajtów. Zawsze konfiguruj TCP MSS clamping (`1350`) na tunelach Microbranch/VPNC, aby sesje TLS i SaaS nie zawieszały się.',
        'Warunki wstępne przed wdrożeniem grup Microbranch AP: umieść Microbranch AP w **dedykowanej grupie AOS-10 Microbranch** (NIGDY nie mieszaj Campus AP i Microbranch AP w jednej grupie!); zweryfikuj licencje klastra Hub VPNC (`Foundation`/`Advanced` SD-Branch + licencje Central AP) oraz statyczne publiczne IP (`UDP 4500/500`) na WAN VPNC; sprawdź brak kolizji CIDR w Route Orchestrator.',
        'Ostrzeżenie o ryzyku operacyjnym: przeniesienie aktywnego Campus AP do grupy Microbranch rekonfiguruje jego uplink w stanowy router WAN/NAT — co natychmiast zrywa lokalny trunk LAN i restartuje AP; podobnie pominięcie reguł lokalnego wyjścia DNS/SaaS wymusza przejście 100% ruchu Zoom/M365 przez tunele Hub VPNC.',
        'Deterministyczna procedura rollbacku: (1) utrzymuj bazową grupę Campus/Bridge AP nienaruszoną i migruj najpierw tylko 1–2 pilotażowe AP; (2) jeśli tunele IPsec nie wstają (`show crypto ipsec sa` puste) lub klienci nie uzyskują łączności, przenieś pilotażowy AP z powrotem do poprzedniej grupy w Central (`Devices > Access Points > Move`) lub przełącz PBR na lokalne wyjście DL3 NAT na czas weryfikacji reguł `UDP/4500` na VPNC.'
      ],
      cliTitles: [
        'Ścieżki konfiguracji AOS-10 Microbranch w Aruba Central i weryfikacja IPsec/tras na VPNC',
        'CLI diagnostyki uplinków, tuneli nakładkowych i ról klientów na Microbranch AP (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show ap uplink` na Microbranch AP wykazuje `eth0` Active (`SLA: Up, Loss: 0%, RTT: 14ms`) oraz `usb-lte` Standby (`Ready`). `show ap tunnel summary` listuje dwa tunele IPsec (`UP`) do klastrów Primary i Secondary VPNC, podczas gdy `show user-table` potwierdza `Role: corp-employee` (`DL3`) oraz `Role: guest-nat` (`DL3-NAT`).',
      comparisonTable: {
        title: 'Porównanie trybów przekazywania AOS-10 Microbranch',
        headers: ['Tryb przekazywania', 'Lokalizacja Default Gateway', 'Zachowanie IP przy roamingu między AP', 'Najlepszy przypadek korporacyjny'],
        rows: [
          ['Centralized L2 (CL2)', 'Hub VPNC (VRRP VIP)', 'Tak (płynny między AP przez VPNC)', 'Małe kliniki/oddziały 2–3 AP bez lokalnego L3'],
          ['Distributed L3 (DL3)', 'Sam punkt Microbranch AP', 'Lokalnie w podsieci pojedynczego AP', 'Pojedyncze AP w oddziałach z lokalnym wyjściem SaaS + Corp IPsec'],
          ['Distributed L3 NATed', 'Microbranch AP (z NAT)', 'Wyłącznie lokalny NAT', 'Wi-Fi dla gości, podwykonawców lub izolowany Internet'],
          ['Campus Tunneled/Bridge', 'Lokalny przełącznik / klaster GW', 'Pełny płynny roaming kampusowy', 'Typowe biura i kampusy z lokalną bramą/LAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Microbranch AP melduje się online w Aruba Central (`eth0` Internet działa), lecz klienci `Corp-SSID` nie osiągają serwerów w centrum danych (`show crypto ipsec sa` puste).',
          causes: [
            'Nadrzędny operator, sieć hotelowa lub router NAT oddziału blokuje wychodzący IPsec NAT-T (`UDP/4500`) bądź IKE (`UDP/500`) do publicznego IP Hub VPNC.',
            'Lub Hub VPNC nie ma przypisanej odpowiedniej grupy Microbranch albo zawodzi zaufanie certyfikatów w Central.'
          ],
          resolution: [
            'Uruchom `show ap tunnel summary` na Microbranch AP oraz `show crypto isakmp sa` na bramie VPNC.',
            'Upewnij się, że zapora brzegowa DC przepuszcza `UDP/500` i `UDP/4500` do WAN VIP VPNC, i sprawdź stan route-orchestration.'
          ]
        },
        {
          symptom: 'Rozmowy Teams/Zoom lub wysyłanie plików SaaS zamierają na Microbranch `DL3` SSID, podczas gdy lekkie strony WWW otwierają się powoli.',
          causes: [
            'Brak zaciskania TCP MSS (`1350`) na łączu PPPoE/LTE WAN + narzut IPsec powodujący czarną dziurę PMTUD.',
            'Lub `Corp-SSID` nie posiada reguł lokalnego wyjścia SaaS, kierując cały ruch multimedialny M365/Zoom przez zapasowe łącze LTE do VPNC.'
          ],
          resolution: [
            'Włącz TCP MSS clamping (`1350` bajtów) na interfejsach WAN / tunelowych Microbranch.',
            'Sprawdź, czy PBR oparty na rolach wypuszcza zaufane SaaS (`M365`/`Zoom`) lokalnie przez `eth0`, zostawiając korporacyjny RFC 1918 dla tunelu IPsec VPNC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym różnią się Centralized L2 (CL2) i Distributed L3 (DL3) w oddziale z 2 punktami AOS-10 Microbranch w porównaniu z biurem domowym z 1 AP?',
          a: 'W trybie **CL2** podsieć klienta i brama domyślna mieszkają na Hub VPNC przez GRE-over-IPsec — więc laptop przechodzący między AP1 a AP2 w dwupunktowej przychodni zachowuje swój adres IP bez przerw, choć cały ruch wędruje do huba. W trybie **DL3** każdy Microbranch AP pełni funkcję własnej lokalnej bramy L3 z Route Orchestration — świetne dla oddziału 1-AP z lokalnym wyjściem SaaS, lecz kłopotliwe przy roamingu między podsieciami różnych AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego punktów Microbranch AP NIGDY nie wolno mieszać w tej samej grupie co standardowe Campus AP w Aruba Central?',
          a: 'Grupy Campus AP i Microbranch AP stosują fundamentalnie niekompatybilne persony urządzeń: Microbranch zamienia AP w stanowy router brzegowy WAN z NAT, serwerami DHCP, lokalnym PBR i orkiestracją IPsec do VPNC. Przeniesienie żywego Campus AP do grupy Microbranch natychmiast przerwie dotychczasowe mostkowanie trunkowanych VLAN-ów kampusowych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: projektowanie Microbranch CL2 vs DL3 PBR i failoveru WAN SLA',
        objectives: [
          'Rozdzielić ruch korporacyjny i dla gości między trybami `DL3` PBR, `DL3 NATed` i `CL2`.',
          'Skonfigurować progi WAN Health Check i zweryfikować peering IPsec VPNC `UDP/4500`.'
        ],
        steps: [
          'Zaprojektuj szablon AOS-10 Microbranch z `eth0` Primary + `USB LTE` Backup i syntetycznym przełączaniem SLA według RTT/strat.',
          'Zdefiniuj polityki oparte na rolach PBR: `10.0.0.0/8` -> VPNC IPsec (`MSS 1350`) oraz `SaaS/Internet` -> wyjście lokalne.',
          'Udokumentuj weryfikację poleceniami `show ap uplink`, `show ap tunnel summary` i na VPNC `show crypto ipsec sa`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 18: aruba / aruba-wifi-roaming-80211kvr-tshoot
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-wifi-roaming-80211kvr-tshoot',
    {
      title: 'Внутрішня механіка роумінгу клієнтів: пороги RSSI, 802.11k Neighbor Reports, 802.11r FT (OtD проти OtA) і 802.11v',
      designBrief: 'Усувайте «липких клієнтів» та обриви VoIP при роумінгу, аналізуючи пороги сканування клієнта, 802.11k, збої 802.11r Over-the-DS проти Over-the-Air, 802.11v BTM і хмарний KMS.',
      overview: 'Саме клієнт — а не точка доступу — завжди ухвалює остаточне рішення про роумінг. Розуміння того, чому мобільний пристрій тримається за слабку точку доступу `-80 dBm` («sticky client»), як **802.11k** скорочує позаканальне сканування з >500 мс до `<50 мс`, чому **802.11r Fast BSS Transition Over-the-DS (OtD)** тихо ламається на окремих драйверах Intel/Zebra/IoT порівняно з **Over-the-Air (OtA)** і як **802.11v BTM (`ClientMatch`)** з **AOS-10 Cloud KMS** утримують затримку перемикання голосу/VDI в межах `<50 мс`, відрізняє профі бездротової діагностики.',
      keyConcepts: [
        {
          term: 'Тригери роумінгу клієнта й асиметрія «липких клієнтів»',
          detail: 'Корпоративні Wi-Fi NIC зазвичай починають сканування, лише коли RSSI падає нижче порога ОС (наприклад, `-70 dBm` у macOS/iOS, `-75 dBm` у Windows/Android) І сусідня AP показує сигнал на `+8…+12 dB` сильніше. Надмірно гучні AP (`21–24 dBm`) обманюють клієнта хорошим `-68 dBm` на прийом, тоді як його радіо `14 dBm` не може доставити ACK назад!'
        },
        {
          term: '802.11k Neighbor Reports (відмова від сліпого сканування)',
          detail: 'Без 802.11k клієнт сканує 25+ каналів у 5 і 6 GHz (`~20–40 мс` на канал = `>600 мс` переривання голосу!). Із **802.11k** поточна AP надсилає стислий **Neighbor Report** із точними каналами/BSSID сусідніх AP — клієнт опитує лише 3–4 канали за `<50 мс` (життєво необхідно для **6 GHz**, де 59 каналів!).'
        },
        {
          term: '802.11r Fast BSS Transition: Over-the-Air (OtA) проти Over-the-DS (OtD)',
          detail: '802.11r виключає повний 4-пакетний обмін EAP-TLS/RADIUS при переході завдяки кешованим ключам `PMK-R1`. **Over-the-Air (OtA)** надсилає FT Auth напряму до нової AP в ефірі; **Over-the-DS (OtD)** тунелює кадри FT Action крізь СТАРУ AP по кабелю — що часто зривається на драйверах або при ослабленому сигналі старої AP! Рекомендація: **OtA** (`no ft-over-ds`) і стендовий тест перед увімкненням 11r.'
        },
        {
          term: '802.11v BSS Transition Management (BTM) і AOS-10 KMS',
          detail: 'Aruba **ClientMatch** відстежує SNR, ретраї та «липкість» клієнтів, надсилаючи кадри **802.11v BTM Request**, щоб ввічливо скерувати пристрій до кращої AP. В AOS-10 **Aruba Central Key Management Service (KMS)** заздалегідь розсилає OKC PMKID і ключі 802.11r R1 сусіднім AP за картою AirMatch через хмару.'
        }
      ],
      architectureDetails: [
        'Чому роумінг у 6 GHz провалюється без RNR + 802.11k: сліпе сканування всіх п’ятдесяти дев’яти 20-MHz каналів у 6 GHz триває понад 1.5 секунди! Wi-Fi 6E/7 покладається на **Reduced Neighbor Reports (RNR)** у маяках 2.4/5 GHz, а також на **802.11k Neighbor Reports** і **PSC (Preferred Scanning Channels)** для переходів до `<50 мс`.',
        'Розбір повільного роумінгу у Wireshark (ефірний дамп проти дротового RADIUS): зробіть синхронний дамп на цільовому каналі та в ClearPass Access Tracker. Якщо `Reassociation -> 4-Way Handshake` займає `<40 мс` БЕЗ нового `Access-Request` у RADIUS — **швидкий роумінг 11r/OKC спрацював**. Якщо видно `EAPOL Start` і повний EAP-TLS (`250–900 мс`) — кешування KMS або 11r/OKC не спрацювало!',
        'Передумови перед налаштуванням профілів роумінгу (11k/11r/11v/TX Power): перевірте перекриття сот (`-65 dBm` primary / `-70 dBm` secondary у 5/6 GHz); вирівняйте потужність TX точок доступу (`12–17 dBm` 5 GHz) під клієнта; протестуйте драйвери корпоративних ноутбуків/сканерів у тестовому SSID перед увімкненням `802.11r` (деякі медичні та Zebra-пристрої відхиляють FT AKM у маяках!); переконайтеся, що AirMatch / ClientMatch активні в Central.',
        'Попередження про операційний ризик: увімкнення `802.11r` на існуючому WPA2-Enterprise SSID змінює RSN Information Element (додає AKM `FT-802.1X`) у маяках — через що старі Windows/IoT/сканери без підтримки FT **повністю втрачають початкове підключення** (`Reason: Invalid AKMP`); надмірно агресивне примусове роз’єднання в `802.11v` обриває живі SIP-дзвінки.',
        'Детермінована процедура відкату: (1) завжди обкатуйте зміни 802.11r на пілотному SSID або одному поверсі перед кампусом; (2) якщо старі пристрої перестали підключатися чи перемикатися після ввімкнення 802.11r/OtD, негайно вимкніть `802.11r` (залишаючи **OKC + 802.11k/v**) або вимкніть `over-the-ds` (`OtA` лише) у профілі SSID Central та підтвердьте перепідключення через `show ap debug client-table`.'
      ],
      cliTitles: [
        'Профіль роумінгу AOS-10/Central: 802.11k, 802.11v, 802.11r (OtA) і збалансована потужність TX',
        'Діагностика історії роумінгу клієнта, кешу ключів PMK/FT та ClientMatch (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show ap debug key-cache` підтверджує попереднє розміщення ключів `PMK-R1` / `OKC` на сусідніх AP із `AirMatch` через Central KMS. `show ap debug client-table` показує активні прапори `KVR` із рівнем `-62…-66 dBm`, а `show ap client-match history` фіксує успішне перенаправлення `BTM Success` (`<35 мс`) без повторних EAP-TLS у ClearPass.',
      comparisonTable: {
        title: 'Матриця стандартів швидкого роумінгу 802.11k / 802.11r / 802.11v і OKC',
        headers: ['Стандарт / функція', 'Механізм рівня кадру', 'Перевага щодо затримки', 'Реальна пастка сумісності'],
        rows: [
          ['802.11k (Neighbor Report)', 'AP передає звужений список сусідніх каналів/BSSID', 'Скорочує сканування з >600 мс до <50 мс', 'Потребує коректної видимості сусідів AirMatch/RRM'],
          ['802.11r Over-the-Air (OtA)', 'Кадри FT Auth летять напряму на нову AP', 'Без звернення до RADIUS (<30 мс перехід)', 'Старі IoT/сканери можуть відкидати FT AKM у маяках!'],
          ['802.11r Over-the-DS (OtD)', 'Кадри FT Action ретранслюються через стару AP по кабелю', 'Без сканування ефіру до переходу', 'Часті збої на драйверах Intel/macOS/Zebra при слабкому RSSI'],
          ['802.11v (BTM) + ClientMatch', 'AP пропонує/скеровує клієнта на кращу AP', 'Лікує «липкі» ноутбуки/сканери `-80 dBm`', 'ОС клієнта може ігнорувати ввічливий BTM без Disassoc Imminent']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дзвінки Teams/VoIP заїкаються на 1.5 секунди при переході між поверхами попри увімкнені `802.11r` і `802.11k`.',
          causes: [
            'Точки доступу використовують `802.11r Over-the-DS (OtD)`, а Wi-Fi драйвер клієнта губить кадри OtD і падає у повну повторну автентифікацію EAP-TLS (`~1 с+`).',
            'Або затримка синхронізації KMS / блокування трафіку завадила цільовій AP заздалегідь отримати ключ `PMK-R1` клієнта.'
          ],
          resolution: [
            'Перемкніть 802.11r з Over-the-DS на **Over-the-Air (`no dot11r-ft-over-ds`)** та перевірте `show ap debug key-cache` + ClearPass Access Tracker (відсутність нового `Access-Request`).',
            'Зніміть ефірний дамп і порівняйте інтервал `Auth/Reassoc` із кадрами `EAPOL`.'
          ]
        },
        {
          symptom: 'Усі старі сканери штрих-кодів або медичні інфузійні насоси масово від’єднуються з `Authentication Failed` після ввімкнення 802.11r на робочому SSID.',
          causes: [
            '802.11r додає FT AKM (`00-0F-AC:3` / `:4`) в RSN IE маяка SSID, і застарілі супліканти не можуть розпарсити його навіть при збереженні звичайного AKM.',
            'Wi-Fi драйвер пристрою взагалі не підтримує 802.11r.'
          ],
          resolution: [
            'Негайно виконайте `no dot11r-enable` на цьому SSID (користуйтеся **OKC + 802.11k + 802.11v** або виділіть окремий SSID для сучасних голосових пристроїв з 11r).',
            'Підтвердьте повторну асоціацію сканерів командою `show ap association`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому інженери Wi-Fi часто вимикають 802.11r Over-the-DS (OtD) на користь Over-the-Air (OtA), хоча на папері OtD виглядає привабливо?',
          a: 'У Over-the-DS клієнт мусить просити свою **вмираючу стару AP** (часто вже на рівні `-78 dBm` із високими ретраями) переслати кадри FT Action по кабелю до нової AP — і багато драйверів Windows/Intel/IoT мають нестабільну реалізацію OtD, мовчки відкочуючись у повільну повну 802.1X автентифікацію. Over-the-Air (OtA) спілкується напряму з потужною новою AP і працює значно надійніше.',
          difficulty: 'Principal'
        },
        {
          q: 'Як 802.11k та Reduced Neighbor Reports (RNR) усувають затримку сканування 59 каналів у діапазоні 6 GHz під час роумінгу?',
          a: 'Діапазон 6 GHz містить до п’ятдесяти дев’яти 20-MHz каналів; сліпе активне опитування всіх каналів зайняло б понад 1.5 секунди з обривами дзвінків. RNR (у маяках 2.4/5 GHz) та **802.11k Neighbor Reports** видають клієнту точний короткий перелік сусідніх каналів 5/6 GHz, скорочуючи сканування до 3–4 каналів за <50 мс.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит часової шкали роумінгу (802.11k/r/v + ClearPass Access Tracker)',
        objectives: [
          'Відрізняти швидкі роумінги KMS/OKC/FT (<50 мс) від повільних повних повторних EAP-TLS автентифікацій.',
          'Перевірити `show ap debug key-cache` і `show ap client-match history`.'
        ],
        steps: [
          'Пройдіть із тестовим ноутбуком між двома лабораторними AP, запустивши безперервний `ping -i 0.05` і спостерігаючи за ClearPass Access Tracker.',
          'Перевірте, чи реєструє ClearPass новий запит `EAP-TLS` (ознака промаху швидкого роумінгу), чи записів у RADIUS нуль (успіх OKC/11r).',
          'Перегляньте `show ap debug key-cache` та `show ap client-match history` для підтвердження синхронізації KMS і BTM steering.'
        ]
      }
    },
    {
      title: 'Mechanika roamingu klientów: progi RSSI sticky, raporty 802.11k, 802.11r FT (OtD vs OtA) i 802.11v',
      designBrief: 'Eliminuj „lepkich klientów” oraz przerwy VoIP podczas roamingu, analizując progi skanowania klienta, 802.11k, błędy 802.11r Over-the-DS vs Over-the-Air, 802.11v BTM i chmurowy KMS.',
      overview: 'To klient — nie punkt dostępowy — zawsze podejmuje ostateczną decyzję o roamingu. Zrozumienie, dlaczego urządzenie trzyma się słabego AP `-80 dBm` („sticky client”), jak **802.11k** skraca skanowanie poza kanałem z >500 ms do `<50 ms`, dlaczego **802.11r Fast BSS Transition Over-the-DS (OtD)** cicho zawodzi na niektórych sterownikach Intel/Zebra/IoT w porównaniu z **Over-the-Air (OtA)** oraz jak **802.11v BTM (`ClientMatch`)** z **AOS-10 Cloud KMS** utrzymują opóźnienia przełączeń głosu/VDI poniżej `<50 ms`, odróżnia zaawansowanego diagnostę Wi-Fi.',
      keyConcepts: [
        {
          term: 'Wyzwalacze roamingu klienta i asymetria „lepkich klientów”',
          detail: 'Korporacyjne karty Wi-Fi zazwyczaj zaczynają skanować dopiero po spadku RSSI poniżej progu OS (np. `-70 dBm` w macOS/iOS, `-75 dBm` w Windows/Android) ORAZ gdy sąsiedni AP jest o `+8…+12 dB` silniejszy. Zbyt głośne AP (`21–24 dBm`) oszukują klienta silnym `-68 dBm` w dół, podczas gdy jego radio `14 dBm` nie potrafi odesłać ACK w górę!'
        },
        {
          term: '802.11k Neighbor Reports (koniec ślepego skanowania)',
          detail: 'Bez 802.11k klient skanuje 25+ kanałów w pasmach 5 i 6 GHz (`~20–40 ms` na kanał = `>600 ms` zakłóceń dźwięku!). Z **802.11k** obecny AP przesyła zwięzły **Neighbor Report** z dokładnymi kanałami i BSSID sąsiednich AP — klient sprawdza tylko 3–4 kanały w `<50 ms` (niezbędne w **6 GHz**, gdzie jest 59 kanałów!).'
        },
        {
          term: '802.11r Fast BSS Transition: Over-the-Air (OtA) vs Over-the-DS (OtD)',
          detail: '802.11r omija pełną 4-pakietową wymianę EAP-TLS/RADIUS podczas przejścia dzięki zbuforowanym kluczom `PMK-R1`. **Over-the-Air (OtA)** wysyła FT Auth wprost do nowego AP drogą radiową; **Over-the-DS (OtD)** tuneluje ramki FT Action przez STARY AP po kablu — co często zawodzi przy błędach sterowników lub słabym sygnale starego AP! Zalecenie: **OtA** (`no ft-over-ds`) oraz testy stołowe przed włączeniem 11r.'
        },
        {
          term: '802.11v BSS Transition Management (BTM) i AOS-10 KMS',
          detail: 'Aruba **ClientMatch** monitoruje SNR, retransmisje i „lepkość” klientów, wysyłając ramki **802.11v BTM Request**, aby nakłonić oporny terminal do przejścia na lepszy AP. W AOS-10 usługa **Aruba Central Key Management Service (KMS)** proaktywnie rozsyła klucze OKC PMKID i 802.11r R1 do sąsiednich AP z AirMatch przez chmurę.'
        }
      ],
      architectureDetails: [
        'Dlaczego roaming w 6 GHz zawodzi bez RNR + 802.11k: ślepe skanowanie wszystkich pięćdziesięciu dziewięciu kanałów 20 MHz w paśmie 6 GHz trwa ponad 1,5 sekundy! Wi-Fi 6E/7 polega na **Reduced Neighbor Reports (RNR)** w beaconach 2.4/5 GHz oraz **802.11k Neighbor Reports** i **PSC (Preferred Scanning Channels)**, aby utrzymać przełączenia poniżej 50 ms.',
        'Analiza wolnego roamingu w Wireshark (zrzut radiowy vs przewodowy RADIUS): wykonaj równoległy zrzut na kanale docelowym i w ClearPass Access Tracker. Jeśli `Reassociation -> 4-Way Handshake` trwa `<40 ms` BEZ nowego `Access-Request` w RADIUS — **szybki roaming 11r/OKC zadziałał**. Jeśli widzisz `EAPOL Start` i pełne EAP-TLS (`250–900 ms`) — buforowanie KMS lub 11r/OKC zawiodło!',
        'Warunki wstępne przed strojeniem profili roamingu (11k/11r/11v/TX Power): potwierdź nakładanie komórek (`-65 dBm` primary / `-70 dBm` secondary w 5/6 GHz); dopasuj moc TX AP (`12–17 dBm` 5 GHz) do nadajnika klienta; przetestuj sterowniki laptopów i skanerów w grupie testowej przed włączeniem `802.11r` (część urządzeń Zebra/medycznych odrzuca FT AKM w beaconach!); potwierdź działanie AirMatch / ClientMatch w Central.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `802.11r` na działającym SSID WPA2-Enterprise zmienia RSN Information Element (dodając AKM `FT-802.1X`) w beaconach — co sprawia, że starsze suplikanty Windows/IoT/skanerów nieobsługujące FT **całkowicie tracą możliwość początkowego połączenia** (`Reason: Invalid AKMP`); zbyt agresywne wymuszanie rozłączeń w `802.11v` zrywa trwające połączenia SIP.',
        'Deterministyczna procedura rollbacku: (1) zawsze testuj zmiany 802.11r na pilotażowym SSID lub jednym piętrze przed całym kampusem; (2) jeśli starsze urządzenia przestają się łączyć lub przełączać po włączeniu 802.11r/OtD, natychmiast wyłącz `802.11r` (zostawiając **OKC + 802.11k/v**) albo wyłącz `over-the-ds` (tylko `OtA`) w profilu SSID Central i potwierdź powrót klientów w `show ap debug client-table`.'
      ],
      cliTitles: [
        'Profil roamingu AOS-10/Central: 802.11k, 802.11v, 802.11r (OtA) i zrównoważona moc TX',
        'Diagnostyka historii roamingu klienta, bufora kluczy PMK/FT i ClientMatch (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show ap debug key-cache` potwierdza wczesne rozesłanie kluczy `PMK-R1` / `OKC` na sąsiednich AP z `AirMatch` przez Central KMS. `show ap debug client-table` wykazuje aktywne flagi `KVR` z RSSI `-62…-66 dBm`, a `show ap client-match history` rejestruje płynne przełączenie `BTM Success` (`<35 ms`) bez ponownego EAP-TLS w ClearPass.',
      comparisonTable: {
        title: 'Macierz standardów szybkiego roamingu 802.11k / 802.11r / 802.11v i OKC',
        headers: ['Standard / funkcja', 'Mechanizm ramkowy', 'Zysk opóźnienia', 'Rzeczywista pułapka kompatybilności'],
        rows: [
          ['802.11k (Neighbor Report)', 'AP wysyła zawężoną listę sąsiednich kanałów/BSSID', 'Skraca skanowanie z >600 ms do <50 ms', 'Wymaga spójnej widoczności sąsiadów z AirMatch/RRM'],
          ['802.11r Over-the-Air (OtA)', 'Ramki FT Auth trafiają wprost do nowego AP', 'Brak zapytania do RADIUS (<30 ms przejście)', 'Starsze karty IoT/skanerów mogą odrzucać FT AKM w beaconie!'],
          ['802.11r Over-the-DS (OtD)', 'Ramki FT Action przesyłane przez stary AP po kablu', 'Bez skanowania eteru przed przejściem', 'Częste awarie w sterownikach Intel/macOS/Zebra lub przy słabym RSSI'],
          ['802.11v (BTM) + ClientMatch', 'AP sugeruje/kieruje klienta do lepszego AP', 'Leczy „lepkie” laptopy/skanery `-80 dBm`', 'System klienta może zignorować uprzejme BTM bez Disassoc Imminent']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rozmowy Teams/VoIP zacinają się na 1,5 sekundy przy przechodzeniu między piętrami mimo włączonych `802.11r` i `802.11k`.',
          causes: [
            'AP używają `802.11r Over-the-DS (OtD)`, a sterownik Wi-Fi klienta gubi ramki OtD i cofa się do pełnego uwierzytelniania EAP-TLS (`~1 s+`).',
            'Lub opóźnienie synchronizacji KMS / blokada sieciowa uniemożliwiła wcześniejsze dostarczenie klucza `PMK-R1` do docelowego AP.'
          ],
          resolution: [
            'Przełącz 802.11r z Over-the-DS na **Over-the-Air (`no dot11r-ft-over-ds`)** oraz sprawdź `show ap debug key-cache` i ClearPass Access Tracker (brak nowego `Access-Request`).',
            'Wykonaj zrzut radiowy i porównaj czas `Auth/Reassoc` względem ramek `EAPOL`.'
          ]
        },
        {
          symptom: 'Wszystkie starsze skanery kodów kreskowych lub pompy medyczne masowo rozłączają się z błędem `Authentication Failed` po włączeniu 802.11r na produkcyjnym SSID.',
          causes: [
            '802.11r dopisuje zestawy FT AKM (`00-0F-AC:3` / `:4`) w elemencie RSN IE beacona SSID, czego starsze suplikanty nie potrafią sparsować mimo pozostawienia zwykłego AKM.',
            'Sterownik Wi-Fi urządzenia w ogóle nie obsługuje 802.11r.'
          ],
          resolution: [
            'Natychmiast przywróć `no dot11r-enable` na tym SSID (stosuj **OKC + 802.11k + 802.11v** lub wydziel osobne SSID dla nowoczesnych terminali głosowych z 11r).',
            'Potwierdź ponowne podłączenie skanerów poleceniem `show ap association`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego inżynierowie Wi-Fi często wyłączają 802.11r Over-the-DS (OtD) na rzecz Over-the-Air (OtA), mimo że na papierze OtD wygląda schludniej?',
          a: 'W Over-the-DS klient musi prosić swój **słabnący stary AP** (często już na `-78 dBm` z wysokimi retransmisjami) o przekazanie ramek FT Action po kablu do nowego AP — a wiele sterowników Windows/Intel/IoT ma wadliwe implementacje OtD, które po cichu wracają do wolnego pełnego uwierzytelniania 802.1X. Over-the-Air (OtA) rozmawia bezpośrednio z silnym nowym AP i jest znacznie stabilniejsze.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób 802.11k i Reduced Neighbor Reports (RNR) rozwiązują problem opóźnienia skanowania 59 kanałów 6 GHz podczas roamingu?',
          a: 'Pasmo 6 GHz mieści aż pięćdziesiąt dziewięć kanałów 20 MHz; ślepe aktywne skanowanie wszystkich zajęłoby ponad 1,5 sekundy z przerwaniem głosu. RNR (w beaconach 2.4/5 GHz) oraz **802.11k Neighbor Reports** dostarczają dokładną krótką listę sąsiednich kanałów 5/6 GHz, skracając sondowanie do 3–4 kanałów poniżej 50 ms.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt osi czasu roamingu (802.11k/r/v + ClearPass Access Tracker)',
        objectives: [
          'Odróżnić szybkie przełączenia KMS/OKC/FT (<50 ms) od wolnych pełnych uwierzytelnień EAP-TLS.',
          'Zweryfikować `show ap debug key-cache` oraz `show ap client-match history`.'
        ],
        steps: [
          'Przejdź z testowym laptopem między dwoma AP w laboratorium przy ciągłym `ping -i 0.05` i podglądzie ClearPass Access Tracker.',
          'Sprawdź, czy ClearPass rejestruje nowe uwierzytelnienie `EAP-TLS` (błąd szybkiego roamingu), czy zero logów RADIUS (sukces OKC/11r).',
          'Zbadaj `show ap debug key-cache` i `show ap client-match history`, potwierdzając synchronizację KMS oraz sterowanie BTM.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 19: aruba / aruba-clearpass-eaptls-ocsp-crl
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-clearpass-eaptls-ocsp-crl',
    {
      title: 'ClearPass EAP-TLS: авторизація, ротація CA у Trust List, таймаути OCSP Responder та Device Profiling',
      designBrief: 'Посилюйте ClearPass EAP-TLS через безпростійну ротацію CA у Trust List, захист від таймаутів OCSP за допомогою CRL fallback і кореляцію Device Profiling.',
      overview: 'Безпарольна автентифікація **EAP-TLS** є золотим стандартом 802.1X — проте в реальній експлуатації PKI цілі кампуси зупиняються при закінченні терміну проміжних CA, коли в **Certificate Trust List** ClearPass забули проміжний CA або коли **OCSP Responder** стає недоступним за режиму `OCSP: Required`! Володіння джерелами авторизації ClearPass (`[Endpoints Repository]`, AD `UserAccountControl`), безпечним резервом **OCSP + CRL fallback**, ротацією CA без простоїв та багатоколекторним профілюванням рятує мережу від критичних інцидентів NAC.',
      keyConcepts: [
        {
          term: 'Certificate Trust List (CTL) і прапори використання CA (`Usage: EAP`)',
          detail: 'У `Administration > Certificates > Trust List` ClearPass перевіряє клієнтські сертифікати ЛИШЕ за Root і Intermediate CA, які явно імпортовані та ввімкнені з **`Usage: EAP`** (запис зі статусом `Disabled` чи лише `RADIUS` тихо валиться з `Unknown CA`!). Під час ротації CA додайте НОВІ Root + Intermediate CA з `Usage: EAP` за тижні до перемикання поруч зі старими.'
        },
        {
          term: 'Режими перевірки OCSP і пастка таймауту OCSP Responder',
          detail: 'У `Configuration > Authentication > Methods > EAP-TLS` параметр **`Verify Certificate using OCSP`** має чотири режими: `None`, `Optional`, `Required` і **`Required (CRL fallback)`**. **КРИТИЧНА ПАСТКА**: вибір `Required` без CRL fallback призводить до миттєвої відмови 100% кампусних логінів 802.1X щоразу, коли внутрішній OCSP Responder сповільнюється чи втрачає зв’язок на HTTP/80!'
        },
        {
          term: 'Джерела авторизації понад автентифікацію (`EAP-TLS` != перевірка AD)',
          detail: 'EAP-TLS підтверджує криптографічний підпис і чинність сертифіката, але НЕ перевіряє, чи не звільнено користувача і не заблоковано ноутбук в Active Directory! Завжди прив’язуйте **Authorization Source** (`Active Directory` / `Entra ID` / `[Endpoints Repository]`) до сервісу EAP-TLS для перевірки `UserAccountControl` і `memberOf`.'
        },
        {
          term: 'Багатоколекторний Device Profiling і захист від спуфінгу MAC',
          detail: 'ClearPass **Profiler** збирає пасивний `DHCP` (`ip helper-address` на ClearPass!), `HTTP User-Agent`, атрибути `RADIUS`, `SNMP` та `OnGuard` для класифікації безголових пристроїв (`Printers`, `Cameras`, `HVAC`). Ніколи не авторизуйте MAB лише за MAC OUI — вимагайте `Endpoint:Category` + `Endpoint:Conflict == False` (виявлення підміни MAC принтера ноутбуком!).'
        }
      ],
      architectureDetails: [
        'Безпростійна ротація Root/Intermediate CA PKI та серверного сертифіката RADIUS: перш ніж замінити RADIUS Server Certificate на ClearPass (`Administration > Certificates > Certificate Store`), переконайтеся, що ВСІ корпоративні кінцеві пристрої (Windows/macOS/iOS) уже довіряють НОВОМУ Issuing + Root CA через GPO/MDM — інакше клієнти відхилять TLS-рукостискання ClearPass (`Validate server certificate` error)! Для клієнтських сертифікатів заздалегідь додайте новий Root + Intermediate CA у Trust List (`Usage: EAP`), щоб старі й нові сертифікати працювали паралельно.',
        'Досяжність OCSP Responder по HTTP/80 і `Override OCSP URL`: ClearPass опитує URL із поля `AIA` (`Authority Information Access`), вшитий у сертифікат клієнта (`http://pki.corp.local/ocsp`), з КОЖНОГО вузла Subscriber! Перевірте, що фаєрволи дозволяють HTTP/80 (або HTTPS) від усіх Subscribers до OCSP Responder — або вкажіть **`Override OCSP URL from Client`** на високодоступний внутрішній OCSP VIP.',
        'Передумови перед зміною методу EAP-TLS, OCSP або Trust List: звірте базову затримку EAP-TLS у `System > Monitoring > Access Tracker` (`<50 мс` норма); підтвердьте синхронізацію NTP на всіх Subscribers (`system ntp status`, розбіг `<1 с`, бо дрейф часу ламає `thisUpdate`/`nextUpdate` в OCSP!); протестуйте нові CA у Trust List на канарійковому SSID/порту; перевірте доступність HTTP `CDP` перед увімкненням `Required (CRL fallback)`.',
        'Попередження про операційний ризик: перемикання `Verify Certificate using OCSP` на суворий режим **`Required`** (без CRL fallback), коли OCSP Responder працює на одному незарезервованому IIS-сервері, або пропуск завантаження нового Intermediate CA миттєво спричиняє загальнокампусний блекаут 802.1X (`EAP-TLS Alert: Certificate Unknown / Revocation Check Failed`).',
        'Детермінована процедура відкату: (1) якщо після змін OCSP чи CA масово ростуть збої EAP-TLS, перегляньте `Access Tracker > Input / Alerts` на `OCSP error` або `Unable to verify issuer`; (2) тимчасово перемкніть метод EAP-TLS `Verify Certificate using OCSP` з `Required` на `Required (CRL fallback)` або `Optional` у `Configuration > Authentication > Methods > EAP-TLS`, поки відновлюєте OCSP Responder чи імпортуєте відсутній Intermediate CA у Trust List; (3) підтвердьте повернення `ACCEPT` у `Access Tracker` протягом 60 секунд.'
      ],
      cliTitles: [
        'Робочий процес налаштування ClearPass EAP-TLS, ротації Trust List CA та OCSP',
        'CLI-діагностика ClearPass: досяжність OCSP/CRL, дрейф NTP і тестування EAP-TLS'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `Access Tracker` реєструє `Auth Method: EAP-TLS`, `Status: ACCEPT`, `OCSP Response: Good (cached)`, а `Authorization` перевіряє `Active Directory` (`Enabled`) і `Certificate:Subject-SAN`. При імітації відключення основного OCSP Responder режим `Required (CRL fallback)` безшовно перевіряє локально кешований CRL (`HTTP 200`), утримуючи нульову кількість відмов автентифікації.',
      comparisonTable: {
        title: 'Порівняння режимів перевірки відкликання сертифікатів OCSP у ClearPass EAP-TLS',
        headers: ['Режим OCSP', 'Поведінка при живому OCSP', 'Поведінка при збої / таймауті OCSP', 'Баланс безпеки й доступності'],
        rows: [
          ['None', 'Повністю пропускає перевірку відкликання', 'Пропускає навіть відкликані сертифікати', 'Небезпечно — уникайте в продакшені'],
          ['Optional', 'Опитує OCSP за наявності відповіді', 'Тихо пропускає перевірку при недоступному OCSP', 'Висока доступність, допускає відкликаний сертифікат під час збою'],
          ['Required', 'Вимагає живого вердикту OCSP Good', 'БЛОКУЄ ВСІ ЛОГІНИ 802.1X!', 'Небезпечно без багаторегіонального HA OCSP'],
          ['Required (CRL fallback)', 'Вимагає живого вердикту OCSP Good', 'Автоматично переходить на локально кешований CRL', 'Найкращий баланс zero-trust та відмовостійкості']
        ]
      },
      troubleshooting: [
        {
          symptom: '100% дротових і бездротових корпоративних ноутбуків раптово не проходять 802.1X із помилкою `EAP-TLS: Certificate validation failed / OCSP request timed out` в Access Tracker.',
          causes: [
            'Метод EAP-TLS працює в режимі `OCSP: Required` (без CRL fallback), а корпоративний OCSP Responder впав або втратив доступність по HTTP/80 від ClearPass Subscribers.',
            'Або розсинхронізація NTP на одному з ClearPass Subscribers зробила мітки часу OCSP `nextUpdate` недійсними.'
          ],
          resolution: [
            'Перевірте доступність OCSP з ClearPass CLI (`network curl`) і стан часу (`system ntp status`).',
            'Перемкніть `Verify Certificate using OCSP` на `Required (CRL fallback)` із плановим завантаженням CRL з CDP та відновіть OCSP Responder.'
          ]
        },
        {
          symptom: 'Щойно видані ноутбукам сертифікати провалюють EAP-TLS з `Alert: Unknown CA`, тоді як пристрої з торішніми сертифікатами працюють нормально.',
          causes: [
            'PKI випустив нові сертифікати від щойно ротованого проміжного Intermediate CA, який НЕ додали до `Administration > Certificates > Trust List` із прапором `Usage: EAP`.',
            'Або Intermediate CA додали лише на Publisher, а реплікація БД до Subscribers затрималась.'
          ],
          resolution: [
            'Перевірте `Administration > Certificates > Trust List` на наявність обох — нового Root та Intermediate CA зі статусом `Enabled = Yes` і `Usage = EAP`.',
            'Переконайтеся командою `cluster status` у здоровій реплікації Publisher -> Subscriber.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому переведення перевірки OCSP у ClearPass EAP-TLS на режим `Required` (без CRL fallback) може спричинити загальнокорпоративний збій під час дрібного обслуговування PKI?',
          a: 'У режимі `OCSP: Required` ClearPass мусить отримувати підписану відповідь `Good` по HTTP/80 від OCSP Responder для кожної автентифікації (після спливу кешу). Якщо OCSP-сервер перезавантажився, завис або заблокований фаєрволом, ClearPass блокує ВСІ дротові й бездротові логіни. Режим **`Required (CRL fallback)`** насамперед перевіряє OCSP, але при збої безпечно перемикається на локально кешований CRL.',
          difficulty: 'Principal'
        },
        {
          q: 'Якої єдиної найчастішої помилки припускаються інженери при заміні простроченого серверного RADIUS-сертифіката ClearPass (для 802.1X PEAP/EAP-TLS)?',
          a: 'Встановлюють новий RADIUS-сертифікат, підписаний новим Root/Intermediate CA, на ClearPass ДО того, як новий CA розіслано через MDM/GPO до сховищ довіри та профілів валідації RADIUS (`Validate server certificate`) на всіх ноутбуках. Кінцеві пристрої негайно відхиляють Server Hello ClearPass ще до початку клієнтської автентифікації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: захист EAP-TLS через OCSP + CRL Fallback і валідація CA у Trust List',
        objectives: [
          'Налаштувати `Required (CRL fallback)` і перевірити `Usage: EAP` на Root + Intermediate CA.',
          'Розрізняти коди помилок `Access Tracker` для таймауту OCSP і відсутнього Intermediate CA.'
        ],
        steps: [
          'У лабораторній ВМ ClearPass клонуйте метод `[EAP TLS]` і задайте `Verify Certificate using OCSP = Required (CRL fallback)`.',
          'Перегляньте `Administration > Certificates > Trust List` і переконайтеся, що для Root та Intermediate CA увімкнено `Usage: EAP`.',
          'Перевірте наявність Authorization Sources AD/Endpoints у сервісі EAP-TLS та проконтролюйте тестовий `ACCEPT` у `Access Tracker`.'
        ]
      }
    },
    {
      title: 'ClearPass EAP-TLS: autoryzacja, rotacja CA w Trust List, timeouty OCSP Responder i Device Profiling',
      designBrief: 'Utwardzaj uwierzytelnianie ClearPass EAP-TLS przez bezprzerwową rotację CA w Trust List, ochronę przed timeoutem OCSP przez CRL fallback oraz korelację Device Profiling.',
      overview: 'Bezhasłowe uwierzytelnianie **EAP-TLS** to złoty standard korporacyjnego 802.1X — jednak w praktyce operacyjnej PKI całe kampusy stają przy wygaśnięciu pośrednich urzędów CA, pominięciu Intermediate CA na liście **Certificate Trust List** w ClearPass lub awarii **OCSP Responder** przy trybie `OCSP: Required`! Opanowanie źródeł autoryzacji ClearPass (`[Endpoints Repository]`, AD `UserAccountControl`), bezpiecznego **OCSP + CRL fallback**, bezprzerwowej rotacji CA oraz profilowania wielokolektorowego chroni przed paraliżem NAC.',
      keyConcepts: [
        {
          term: 'Certificate Trust List (CTL) i flagi użycia CA (`Usage: EAP`)',
          detail: 'W `Administration > Certificates > Trust List` ClearPass weryfikuje certyfikaty klientów WYŁĄCZNIE wobec Root i Intermediate CA jawnie zaimportowanych i włączonych z **`Usage: EAP`** (wpis `Disabled` lub z samym `RADIUS` po cichu odrzuca z `Unknown CA`!). Przy rotacji CA wgraj NOWE Root + Intermediate CA z `Usage: EAP` na tygodnie przed migracją obok starych urzędów.'
        },
        {
          term: 'Tryby weryfikacji OCSP i pułapka timeoutu OCSP Responder',
          detail: 'W `Configuration > Authentication > Methods > EAP-TLS` opcja **`Verify Certificate using OCSP`** udostępnia cztery tryby: `None`, `Optional`, `Required` i **`Required (CRL fallback)`**. **KRYTYCZNA PUŁAPKA**: ustawienie `Required` bez fallbacku CRL blokuje 100% kampusowych logowań 802.1X, ilekroć wewnętrzny serwer OCSP zwolni lub straci osiągalność na HTTP/80!'
        },
        {
          term: 'Źródła autoryzacji ponad samo uwierzytelnianie (`EAP-TLS` != test AD)',
          detail: 'EAP-TLS potwierdza podpis kryptograficzny i ważność certyfikatu, lecz NIE sprawdza, czy pracownik nadal pracuje albo laptop nie został zablokowany w Active Directory! Zawsze podepnij **Authorization Source** (`Active Directory` / `Entra ID` / `[Endpoints Repository]`) do usługi EAP-TLS, by zweryfikować `UserAccountControl` i `memberOf` przed wydaniem roli.'
        },
        {
          term: 'Wielokolektorowy Device Profiling i ochrona przed spoofingiem MAC',
          detail: 'ClearPass **Profiler** zbiera pasywny `DHCP` (`ip helper-address` na ClearPass!), `HTTP User-Agent`, atrybuty `RADIUS`, `SNMP` i `OnGuard`, aby klasyfikować urządzenia bez suplikanta (`Printers`, `Cameras`, `HVAC`). Nigdy nie autoryzuj MAB wyłącznie po MAC OUI — wymagaj `Endpoint:Category` + `Endpoint:Conflict == False` (wykrywanie podrobionego MAC drukarki na laptopie!).'
        }
      ],
      architectureDetails: [
        'Bezprzerwowa rotacja CA PKI oraz certyfikatu serwera RADIUS: przed wymianą RADIUS Server Certificate w ClearPass (`Administration > Certificates > Certificate Store`) upewnij się, że WSZYSTKIE końcówki Windows/macOS/iOS ufają już NOWEMU Issuing + Root CA poprzez GPO/MDM — inaczej terminale odrzucą uścisk TLS z ClearPass (błąd `Validate server certificate`)! Dla certyfikatów klienckich dodaj nowy Root + Intermediate CA do Trust List (`Usage: EAP`) z wyprzedzeniem, by stare i nowe działały równolegle.',
        'Osiągalność HTTP/80 do OCSP Responder oraz `Override OCSP URL`: ClearPass odpytuje adres URL z pola `AIA` (`Authority Information Access`) osadzonego w certyfikacie klienta (`http://pki.corp.local/ocsp`) z KAŻDEGO węzła Subscriber! Dopilnuj reguł zapór dla HTTP/80 (lub HTTPS) ze wszystkich Subscribers do OCSP Responder — albo użyj **`Override OCSP URL from Client`** na wysoce dostępny wewnętrzny VIP OCSP.',
        'Warunki wstępne przed edycją metody EAP-TLS, OCSP lub Trust List: sprawdź bazowe opóźnienie EAP-TLS w `System > Monitoring > Access Tracker` (`<50 ms` norma); zweryfikuj synchronizację NTP na wszystkich Subscribers (`system ntp status`, odchylenie `<1 s`, bo dryf zegara unieważnia pola `thisUpdate`/`nextUpdate` w OCSP!); przetestuj nowe CA w Trust List na pilotażowym SSID/porcie oraz potwierdź osiągalność HTTP `CDP` przed włączeniem `Required (CRL fallback)`.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `Verify Certificate using OCSP` na ścisłe **`Required`** (bez fallbacku CRL), gdy OCSP Responder działa na pojedynczym niereplikowanym serwerze IIS — lub pominięcie dodania nowego Intermediate CA — wywołuje natychmiastowy kampusowy blackout 802.1X (`EAP-TLS Alert: Certificate Unknown / Revocation Check Failed`).',
        'Deterministyczna procedura rollbacku: (1) jeśli po zmianach OCSP lub CA skaczą błędy EAP-TLS, sprawdź w `Access Tracker > Input / Alerts` komunikaty `OCSP error` lub `Unable to verify issuer`; (2) tymczasowo przełącz metodę EAP-TLS `Verify Certificate using OCSP` z `Required` na `Required (CRL fallback)` lub `Optional` w `Configuration > Authentication > Methods > EAP-TLS` na czas naprawy OCSP albo dogrania brakującego Intermediate CA do Trust List; (3) potwierdź powrót `ACCEPT` w `Access Tracker` w ciągu 60 sekund.'
      ],
      cliTitles: [
        'Przepływ konfiguracji ClearPass EAP-TLS, rotacji CA w Trust List oraz OCSP',
        'Diagnostyka CLI ClearPass: osiągalność OCSP/CRL, dryf NTP i testy EAP-TLS'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `Access Tracker` rejestruje `Auth Method: EAP-TLS`, `Status: ACCEPT`, `OCSP Response: Good (cached)`, a `Authorization` ocenia `Active Directory` (`Enabled`) oraz `Certificate:Subject-SAN`. Przy zasymulowanym wyłączeniu głównego OCSP Responder tryb `Required (CRL fallback)` płynnie weryfikuje lokalnie zbuforowany CRL (`HTTP 200`), utrzymując zero odrzuceń uwierzytelniania.',
      comparisonTable: {
        title: 'Porównanie trybów sprawdzania unieważnienia certyfikatów OCSP w ClearPass EAP-TLS',
        headers: ['Tryb OCSP', 'Zachowanie przy sprawnym OCSP', 'Zachowanie przy awarii / timeoucie OCSP', 'Kompromis bezpieczeństwo vs dostępność'],
        rows: [
          ['None', 'Całkowicie pomija sprawdzanie unieważnienia', 'Wpuszcza także unieważnione certyfikaty', 'Niebezpieczne — unikaj na produkcji'],
          ['Optional', 'Odpytuje OCSP, jeśli odpowiada', 'Po cichu omija test, gdy OCSP niedostępny', 'Wysoka dostępność, lecz wpuszcza odwołany certyfikat podczas awarii'],
          ['Required', 'Wymusza żywą odpowiedź OCSP Good', 'BLOKUJE WSZYSTKIE LOGOWANIA 802.1X!', 'Ryzykowne bez wieloregionowego HA OCSP'],
          ['Required (CRL fallback)', 'Wymusza żywą odpowiedź OCSP Good', 'Automatycznie przechodzi na lokalnie buforowany CRL', 'Najlepsza równowaga zero-trust i odporności']
        ]
      },
      troubleshooting: [
        {
          symptom: '100% przewodowych i bezprzewodowych laptopów firmowych nagle odpada na 802.1X z błędem `EAP-TLS: Certificate validation failed / OCSP request timed out` w Access Tracker.',
          causes: [
            'Metoda EAP-TLS działa w trybie `OCSP: Required` (bez fallbacku CRL), a firmowy OCSP Responder padł lub stracił łączność HTTP/80 z ClearPass Subscribers.',
            'Lub rozjazd zegara NTP na jednym z ClearPass Subscribers unieważnił znaczniki czasu OCSP `nextUpdate`.'
          ],
          resolution: [
            'Sprawdź osiągalność OCSP z CLI ClearPass (`network curl`) oraz stan zegara (`system ntp status`).',
            'Zmień `Verify Certificate using OCSP` na `Required (CRL fallback)` z harmonogramem pobierania CRL z CDP i przywróć działanie OCSP Responder.'
          ]
        },
        {
          symptom: 'Nowo wystawione certyfikaty na laptopach oblewają EAP-TLS błędem `Alert: Unknown CA`, podczas gdy urządzenia ze starszymi certyfikatami działają poprawnie.',
          causes: [
            'PKI wystawiło nowe certyfikaty ze świeżo zrotowanego Intermediate CA, którego NIE dodano do `Administration > Certificates > Trust List` z flagą `Usage: EAP`.',
            'Lub Intermediate CA dodano wyłącznie na Publisherze przy zaciętej replikacji bazy do Subscribers.'
          ],
          resolution: [
            'Sprawdź `Administration > Certificates > Trust List` pod kątem obecności nowego Root i Intermediate CA z `Enabled = Yes` oraz `Usage = EAP`.',
            'Zweryfikuj poleceniem `cluster status` poprawność replikacji Publisher -> Subscriber.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełączenie sprawdzania OCSP w ClearPass EAP-TLS na tryb `Required` (bez CRL fallback) może wywołać całkowitą awarię firmy podczas drobnych prac serwisowych PKI?',
          a: 'W trybie `OCSP: Required` ClearPass musi uzyskać podpisaną odpowiedź `Good` po HTTP/80 od OCSP Responder przy każdym uwierzytelnieniu (po wygaśnięciu bufora). Jeśli serwer OCSP się restartuje, zawiesi lub zostanie przycięty na zaporze, ClearPass blokuje WSZYSTKIE logowania przewodowe i bezprzewodowe. Wybór **`Required (CRL fallback)`** sprawdza najpierw OCSP, lecz podczas jego niedostępności bezpiecznie opiera się na lokalnie zbuforowanym CRL.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest najczęstszy błąd popełniany przy wymianie wygasłego serwerowego certyfikatu RADIUS w ClearPass (dla 802.1X PEAP/EAP-TLS)?',
          a: 'Zainstalowanie na ClearPass nowego certyfikatu RADIUS podpisanego przez nowy Root/Intermediate CA ZANIM ten nowy CA zostanie wypchnięty przez MDM/GPO do magazynów zaufania i profili walidacji RADIUS (`Validate server certificate`) na końcówkach użytkowników. Urządzenia natychmiast odrzucają Server Hello z ClearPass jeszcze przed wysłaniem własnych poświadczeń.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: utwardzenie EAP-TLS przez OCSP + CRL Fallback oraz walidacja CA w Trust List',
        objectives: [
          'Skonfigurować `Required (CRL fallback)` i zweryfikować `Usage: EAP` na Root + Intermediate CA.',
          'Rozróżnić kody błędów `Access Tracker` dla timeoutu OCSP vs brakującego Intermediate CA.'
        ],
        steps: [
          'W laboratoryjnej VM ClearPass sklonuj metodę `[EAP TLS]` i ustaw `Verify Certificate using OCSP = Required (CRL fallback)`.',
          'Sprawdź `Administration > Certificates > Trust List`, upewniając się, że Root i Intermediate CA mają włączone `Usage: EAP`.',
          'Zweryfikuj podpięcie źródeł autoryzacji AD/Endpoints w usłudze EAP-TLS i potwierdź testowy `ACCEPT` w `Access Tracker`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 20: aruba / aruba-clearpass-ubt-dynamic-seg
  // =========================================================================
  regTopic(
    'aruba',
    'aruba-clearpass-ubt-dynamic-seg',
    {
      title: 'Aruba Dynamic Segmentation і User-Based Tunneling (GRE/PAPI) із CX-комутатора на Gateway, ролі та MTU',
      designBrief: 'Тунелюйте недовірені дротові порти з AOS-CX через PAPI/GRE (`UBT`) на шлюзи Aruba Mobility Gateways для єдиних ролей ClearPass, контролюючи MTU андерлею.',
      overview: 'Aruba **Dynamic Segmentation** усуває розростання VLAN у поверхових шафах, поєднуючи **комутатори AOS-CX**, **ClearPass Policy Manager** і **Aruba Mobility Gateways** (AOS-8/AOS-10). Після автентифікації дротового пристрою ClearPass видає **`Aruba-User-Role`** (локальну Downloadable User Role **DUR** або тунельовану **User-Based Tunneling `UBT`**): UBT застосовує **PAPI (`UDP/8211`)** для початкового керування і **GRE (`IP Protocol 47`)** для інкапсуляції кадрів користувача прямо в stateful-фаєрвол PEF на Gateway — вимагаючи **MTU >=1540+ байтів** по всьому кампусу.',
      keyConcepts: [
        {
          term: 'Локальна комутація (DUR) проти User-Based Tunneling (UBT)',
          detail: 'У **Local Mode (DUR)** ClearPass передає завантажувану роль по HTTPS (`443`) на комутатор AOS-CX, який пересилає трафік локально зі stateless ACL (`port-access role`). У **UBT Mode** комутатор інкапсулює L2-кадри клієнта у GRE прямо до кластера Aruba Gateway — забезпечуючи дротовому IoT/гостям повноцінний L7 DPI фаєрвол і єдині дротові/бездротові ролі без протягування VLAN!'
        },
        {
          term: 'Площина керування UBT (PAPI UDP/8211) і даних (GRE Proto 47)',
          detail: 'Комутатор AOS-CX через **`ubt-source-interface`** (зазвичай Loopback0 у `vrf default`) реєструється на Primary та Backup Gateways по **PAPI (`UDP/8211`)**. Після автентифікації клієнта й отримання ролі UBT (`gateway-role <name>` + `ubt-gateway-zone`) комутатор піднімає **GRE-тунель (`IP Proto 47`)** до активного бакета Gateway.'
        },
        {
          term: 'Примусове призначення ролей ClearPass: `Aruba-User-Role` проти `ubt-gateway-role`',
          detail: 'ClearPass повертає `Aruba-User-Role = <cx-local-ubt-role>` (наприклад, `ubt-iot-camera`), налаштовану на AOS-CX, яка посилається на **`gateway-role <gw-pef-role>`** на Mobility Gateway. Найменша помилка в назві локальної ролі чи ролі PEF на шлюзі скидає пристрій у `deny-all` або `logon`!'
        },
        {
          term: 'Накладні витрати MTU у кампусному андерлеї та фрагментація',
          detail: 'GRE у UBT додає **24–28 байтів** (зовнішній IP + GRE + опційні ключ/лічильник) до 1500-байтового Ethernet/802.1Q кадру (`~1532–1550 байтів`). Кожен транзитний лінк ядра, розподілу й шлюзу між `ubt-source-interface` комутатора та Mobility Gateway МУСИТЬ мати jumbo MTU (`>=1578` або `9198` байтів), інакше повнорозмірний TLS/SMB трафік тихо зникатиме!'
        }
      ],
      architectureDetails: [
        'Гібридна кампусна практика Local + Tunneled (ніколи не тунелюйте все наосліп!): тунелювання гігабітних робочих станцій, CAD-ПК і серверів бекапу крізь Mobility Gateways миттєво перевантажує CPU/пропускну здатність шлюзів. Найкращий підхід: тримайте довірені **корпоративні ПК** локально комутованими через **DUR** (`Colorless Ports` + локальні VLAN/ACL), а **UBT** використовуйте точково для **IoT (камери, СКУД, HVAC), гостьових портів і підрядників**.',
        'Висока доступність кластера Gateway і балансування бакетів (`AOS-10` / `AOS-8`): AOS-CX UBT звертається до `primary-controller` і `backup-controller` (або кластера Gateway AOS-10 в Aruba Central), розподіляючи клієнтів по активних і резервних бакетах. Гарантуйте симетричну L3-маршрутизацію від Loopback `ubt-source-interface` кожного комутатора до ВСІХ членів кластера Gateway.',
        'Передумови перед увімкненням UBT на комутаторах доступу AOS-CX: перевірте `>=1600` (оптимально `9198`) IP MTU наскрізь від доступу через ядро до Gateway (`ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`); дозвольте **PAPI (`UDP/8211`)** і **GRE (`IP Protocol 47`)** на всіх кампусних ACL/фаєрволах; завчасно створіть парні політики `user-role` у PEF на Mobility Gateway; перевірте доступ до ClearPass (`443`, `1812/2083`, `CoA 3799`).',
        'Попередження про операційний ризик: увімкнення `ubt` чи повернення ClearPass ролі `UBT`, коли `UDP/8211` чи `GRE Proto 47` заблоковані ACL ядра або лінки застрягли на `1500` MTU, створює оманливу ситуацію: ClearPass Access Tracker звітує **`ACCEPT`**, `ping` інколи проходить, але TLS/HTTPS-дані мертві!',
        'Детермінована процедура відкату: (1) оскільки UBT керується ролями в ClearPass, ви можете миттєво відключити тунелювання для проблемної групи пристроїв без правок на комутаторі — замініть в ClearPass Enforcement Profile роль `ubt-iot-role` на локальну `DUR` / `Aruba-User-Role` і надішліть **RADIUS CoA** (`Session Bounce / Reauth`); (2) на самому комутаторі виконайте `no ubt zone <name>` або `checkpoint rollback PRE_UBT` для повернення на локальний VLAN.'
      ],
      cliTitles: [
        'Налаштування зони UBT, локальної UBT-ролі та порт-доступу на AOS-CX',
        'Перевірка PAPI control-plane, GRE-тунелів, ролей клієнтів та Path MTU (лише читання)'
      ],
      expected: 'Змодельовані докази (офлайн-лабораторна модель): `show ubt zone CAMPUS-UBT` звітує `Status: Up`, `Primary Controller: 10.255.10.11 (Bootstrap: Success)` через PAPI UDP/8211. `show ubt users` виводить MAC IP-камери з роллю `UBT-IOT-CAMERA`, `Gateway Role: gw-iot-camera` і `Tunnel State: Up` (GRE Proto 47), а `ping ... datagram-size 1600 do-not-fragment` проходить без фрагментації.',
      comparisonTable: {
        title: 'Aruba Dynamic Segmentation: локальний DUR проти User-Based Tunneling (UBT)',
        headers: ['Критерій', 'Локальна комутація (ClearPass DUR)', 'User-Based Tunneling (UBT)', 'Правило вибору архітектора'],
        rows: [
          ['Шлях площини даних', 'Комутується локально на комутаторі доступу', 'Інкапсулюється у GRE (Proto 47) до Gateway', 'Local DUR для Corp ПК; UBT для IoT/Гостей'],
          ['Протоколи площини керування', 'RADIUS (1812) / RadSec + HTTPS-завантаження DUR', 'RADIUS + PAPI (`UDP/8211`) до Gateway', 'UBT вимагає дозволу PAPI + GRE крізь ядро'],
          ['Глибина політик', 'Stateless L2–L4 ACL комутатора (`port-access`)', 'Повноцінний Stateful PEF L7 DPI фаєрвол на Gateway', 'Обирайте UBT там, де потрібні L7 AppRF і stateful-контроль'],
          ['MTU кампусного андерлею', 'Достатньо стандартного 1500B', 'Потребує `>=1560–9198B` jumbo MTU по всій трасі', 'Лінки ядра 1500B ламають TLS/SMB усередині UBT!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ClearPass Access Tracker звітує `ACCEPT` із роллю `UBT-IOT-CAMERA`, але `show ubt users` на CX-комутаторі показує `Tunnel State: Down` / `Bootstrap Failed`.',
          causes: [
            'ACL ядра чи фаєрвол блокує **PAPI (`UDP/8211`)** або **GRE (`IP Protocol 47`)** між `ubt-source-interface` комутатора (`loopback 0`) та IP шлюзу Gateway.',
            'Або роль `ubt-gateway-role gw-iot-camera` відсутня з точною назвою в конфігурації PEF на Mobility Gateway.'
          ],
          resolution: [
            'Виконайте `show ubt zone CAMPUS-UBT` для перевірки PAPI-реєстрації та доступності `UDP/8211` і `GRE 47`.',
            'Звірте точний регістр назви між `ubt-gateway-role` на комутаторі та `user-role` на Gateway (`show rights`).'
          ]
        },
        {
          symptom: 'UBT-клієнти отримують DHCP і відповідають на малі ICMP-пінги, але HTTPS/SMB/RTSP-потоки зависають усередині GRE-тунелю.',
          causes: [
            'Один або кілька L3-лінків ядра/розподілу на трасі від комутатора до Gateway мають IP MTU `1500` замість jumbo (`>=1600`/`9198`), відкидаючи GRE-інкапсульовані кадри (`DF=1`).',
            'Проміжний фаєрвол блокує `ICMP Fragmentation Needed` (Type 3 Code 4).'
          ],
          resolution: [
            'Перевірте jumbo-шлях командою `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`.',
            'Підніміть фізичний/SVI MTU до `9198` на транзитних лінках кампусу (або задайте TCP MSS clamp `1380` на шлюзі).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому HPE Aruba рекомендує поєднувати локальні ClearPass Downloadable User Roles (DUR) для корпоративних ПК із User-Based Tunneling (UBT) для IoT/гостей замість тунелювання 100% дротових портів?',
          a: 'Тунелювання кожного високошвидкісного робочого столу, інженерної станції й локального друку через Mobility Gateways створює зайву петлю трафіку й перевантажує CPU/ліцензії шлюзів. Утримання довірених ПК на локальній комутації через **DUR** масштабує дротову швидкість ASIC, тоді як **UBT** (`GRE/PAPI`) резервують для недовірених IoT, медичних приладів і гостьових портів зі stateful L7 PEF інспекцією без розведення VLAN по шафах.',
          difficulty: 'Principal'
        },
        {
          q: 'Дротова камера за UBT показує `Authenticated` у ClearPass і відповідає на `ping`, проте відеопотік RTSP та HTTPS-інтерфейс не відкриваються. Яку першу команду перевірки андерлею виконати на AOS-CX?',
          a: 'Виконайте нефрагментований jumbo-пінг (`ping <gateway-ip> source <ubt-source-lo> datagram-size 1600 do-not-fragment`), щоб перевірити запас MTU під інкапсуляцію GRE на кожному лінку ядра кампусу. GRE у UBT додає 24–28 байтів до 1500-байтових кадрів, тому один 1500-байтовий транзитний L3-лінк тихо скидає повні TLS/відеопакети, поки дрібні пінги проходять.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: запуск ролі AOS-CX UBT, перевірка PAPI/GRE та аудит Jumbo MTU',
        objectives: [
          'Перевірити реєстрацію PAPI (`UDP/8211`) та стан тунелю GRE (`Proto 47`) через `show ubt zone` і `show ubt users`.',
          'Підтвердити відповідність ClearPass `Aruba-User-Role` / `ubt-gateway-role` та нефрагментованого `1600B` MTU.'
        ],
        steps: [
          'Налаштуйте `ubt zone CAMPUS-UBT` та `port-access role UBT-IOT-CAMERA` на лабораторному комутаторі AOS-CX до кластера Gateway.',
          'Перевірте успішність `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment` крізь транзитні лінки кампусу.',
          'Переконайтеся, що ClearPass видає `UBT-IOT-CAMERA`, перегляньте `show ubt users` + Gateway `show datapath ubt-user-table` і відпрацюйте миттєвий відкат CoA на локальний DUR.'
        ]
      }
    },
    {
      title: 'Aruba Dynamic Segmentation i User-Based Tunneling (GRE/PAPI) z przełącznika CX do Gateway, role i MTU',
      designBrief: 'Tuneluj niezaufane porty przewodowe z AOS-CX przez PAPI/GRE (`UBT`) do bram Aruba Mobility Gateways dla jednolitych ról ClearPass przy pilnowaniu MTU underlay.',
      overview: 'Aruba **Dynamic Segmentation** likwiduje rozrost VLAN-ów w szafach dostępowych dzięki współpracy **przełączników AOS-CX**, **ClearPass Policy Manager** oraz **Aruba Mobility Gateways** (AOS-8/AOS-10). Po uwierzytelnieniu końcówki przewodowej ClearPass przydziela **`Aruba-User-Role`** (lokalną Downloadable User Role **DUR** lub tunelowaną **User-Based Tunneling `UBT`**): UBT wykorzystuje **PAPI (`UDP/8211`)** do zestawienia sterowania i **GRE (`IP Protocol 47`)** do enkapsulacji ramek użytkownika prosto do stanowej zapory PEF na Gateway — wymagając **MTU >=1540+ bajtów** w całym kampusie.',
      keyConcepts: [
        {
          term: 'Przełączanie lokalne (DUR) vs User-Based Tunneling (UBT)',
          detail: 'W trybie **Local Mode (DUR)** ClearPass wysyła pobieralną rolę po HTTPS (`443`) na przełącznik AOS-CX, który przełącza ruch lokalnie z bezstanowymi ACL (`port-access role`). W trybie **UBT** przełącznik zamyka ramki L2 klienta w tunelach GRE wprost do klastra Aruba Gateway — dając przewodowym urządzeniom IoT/gościom pełną stanową zaporę L7 DPI i wspólne role przewodowe/bezprzewodowe bez rozciągania VLAN-ów!'
        },
        {
          term: 'Płaszczyzna sterowania UBT (PAPI UDP/8211) i danych (GRE Proto 47)',
          detail: 'Przełącznik AOS-CX przez **`ubt-source-interface`** (zwykle Loopback0 w `vrf default`) rejestruje się na Primary i Backup Gateways po **PAPI (`UDP/8211`)**. Po uwierzytelnieniu klienta i otrzymaniu roli UBT (`gateway-role <name>` + `ubt-gateway-zone`) przełącznik zestawia **tunel GRE (`IP Proto 47`)** niosący ruch do aktywnego koszyka Gateway.'
        },
        {
          term: 'Egzekwowanie w ClearPass: `Aruba-User-Role` vs `ubt-gateway-role`',
          detail: 'ClearPass zwraca `Aruba-User-Role = <cx-local-ubt-role>` (np. `ubt-iot-camera`) zdefiniowaną na AOS-CX, wskazującą na **`gateway-role <gw-pef-role>`** na Mobility Gateway. Najmniejsza literówka w nazwie roli lokalnej przełącznika lub roli PEF na bramie zrzuca użytkownika do `deny-all` albo `logon`!'
        },
        {
          term: 'Narzut MTU w sieci kampusowej underlay i pułapka fragmentacji',
          detail: 'UBT GRE dokłada **24–28 bajtów** (zewnętrzny IP + GRE + opcjonalne pola sekwencji/klucza) do 1500-bajtowych ramek Ethernet + 802.1Q (`~1532–1550 bajtów`). Każde łącze rdzenia, dystrybucji i bramy między `ubt-source-interface` przełącznika a Mobility Gateway MUSI wspierać jumbo MTU (`>=1578` lub `9198` bajtów), inaczej UBT po cichu gubi pełne ramki TLS/SMB!'
        }
      ],
      architectureDetails: [
        'Hybrydowa najlepsza praktyka kampusowa Local + Tunneled (nigdy nie tuneluj wszystkiego ślepo!): tunelowanie wysokoprzepustowych stacji roboczych, PC CAD i serwerów backupów przez Mobility Gateways błyskawicznie dławi przepustowość i CPU bram. Najlepsza praktyka: utrzymuj zaufane **komputery firmowe** przełączane lokalnie przez **DUR** (`Colorless Ports` + lokalne VLAN/ACL), a **UBT** rezerwuj dla **IoT (kamery, HVAC, kontrola dostępu), portów gościnnych i niezaufanych wykonawców** wymagających L7 PEF.',
        'Wysoka dostępność klastra Gateway i równoważenie koszyków (`AOS-10` / `AOS-8`): AOS-CX UBT kieruje się do `primary-controller` i `backup-controller` (lub klastra Gateway AOS-10 w Aruba Central), rozkładając końcówki na aktywne i zapasowe koszyki. Zapewnij symetryczną osiągalność L3 od Loopbacka `ubt-source-interface` każdego przełącznika do WSZYSTKICH węzłów klastra Gateway.',
        'Warunki wstępne przed włączeniem UBT na przełącznikach dostępowych AOS-CX: potwierdź `>=1600` (docelowo `9198`) IP MTU od dostępu przez rdzeń aż do bramy (`ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`); zezwól na **PAPI (`UDP/8211`)** i **GRE (`IP Protocol 47`)** dwukierunkowo na wszystkich ACL/zaporach kampusu; utwórz wcześniej pasujące polityki `user-role` PEF na Mobility Gateway oraz przetestuj łączność z ClearPass (`443`, `1812/2083`, `CoA 3799`).',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `ubt` lub zwrócenie roli ClearPass `UBT`, gdy `UDP/8211` bądź `GRE Proto 47` są zablokowane przez ACL w rdzeniu albo łącza utknęły na `1500` MTU, pozwala końcówkom pokazywać **`Authenticated` w ClearPass Access Tracker przy zepsutej transmisji TCP/TLS** (`ping` bywa pozytywny, HTTPS zamiera!).',
        'Deterministyczna procedura rollbacku: (1) ponieważ UBT jest sterowany rolami w ClearPass, możesz natychmiast ominąć UBT dla problematycznej grupy urządzeń bez zmian na przełącznikach — zmień w ClearPass Enforcement Profile rolę z `ubt-iot-role` z powrotem na lokalną `DUR` / `Aruba-User-Role` i wyślij **RADIUS CoA** (`Session Bounce / Reauth`); (2) po stronie przełącznika cofnij `no ubt zone <name>` lub wykonaj `checkpoint rollback PRE_UBT` dla powrotu na lokalny VLAN.'
      ],
      cliTitles: [
        'Konfiguracja strefy UBT, lokalnej roli UBT i port-access na przełączniku AOS-CX',
        'Weryfikacja sterowania PAPI, tuneli GRE, ról klientów oraz Path MTU (tylko do odczytu)'
      ],
      expected: 'Symulowany wynik (model laboratoryjny offline): `show ubt zone CAMPUS-UBT` zgłasza `Status: Up`, `Primary Controller: 10.255.10.11 (Bootstrap: Success)` przez PAPI UDP/8211. `show ubt users` wyświetla uwierzytelniony MAC kamery IP przypisany do `Role: UBT-IOT-CAMERA`, `Gateway Role: gw-iot-camera` i `Tunnel State: Up` (GRE Proto 47), a `ping ... datagram-size 1600 do-not-fragment` przechodzi bez fragmentacji.',
      comparisonTable: {
        title: 'Aruba Dynamic Segmentation: lokalny DUR vs User-Based Tunneling (UBT)',
        headers: ['Atrybut', 'Przełączanie lokalne (ClearPass DUR)', 'User-Based Tunneling (UBT)', 'Zasada wyboru architekta'],
        rows: [
          ['Ścieżka płaszczyzny danych', 'Przełączana lokalnie na przełączniku dostępowym', 'Enkapsulowana w GRE (Proto 47) do Gateway', 'Local DUR dla PC firmowych; UBT dla IoT/Gości'],
          ['Protokoły sterowania', 'RADIUS (1812) / RadSec + pobranie DUR po HTTPS', 'RADIUS + PAPI (`UDP/8211`) do Gateway', 'UBT wymaga przepuszczenia PAPI + GRE przez rdzeń'],
          ['Głębia polityk', 'Bezstanowe ACL L2–L4 przełącznika (`port-access`)', 'Pełna stanowa zapora PEF L7 DPI na Gateway', 'Wybierz UBT tam, gdzie potrzeba L7 AppRF i inspekcji stanowej'],
          ['MTU sieci kampusowej underlay', 'Wystarcza standardowe 1500B', 'Wymaga `>=1560–9198B` jumbo MTU na całej trasie', 'Łącza rdzenia 1500B zrywają ruch TLS/SMB w tunelach UBT!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ClearPass Access Tracker wykazuje `ACCEPT` ze zwrotem `UBT-IOT-CAMERA`, lecz `show ubt users` na przełączniku CX podaje `Tunnel State: Down` / `Bootstrap Failed`.',
          causes: [
            'ACL rdzenia lub zapora blokuje **PAPI (`UDP/8211`)** albo **GRE (`IP Protocol 47`)** między `ubt-source-interface` przełącznika (`loopback 0`) a IP bramy Gateway.',
            'Lub `ubt-gateway-role gw-iot-camera` nie istnieje pod identyczną nazwą w konfiguracji PEF na Mobility Gateway.'
          ],
          resolution: [
            'Uruchom `show ubt zone CAMPUS-UBT`, aby sprawdzić stan rejestracji PAPI oraz osiągalność `UDP/8211` i `GRE 47`.',
            'Zweryfikuj dokładną wielkość znaków między `ubt-gateway-role` na przełączniku a `user-role` na Gateway (`show rights`).'
          ]
        },
        {
          symptom: 'Klienci UBT pobierają DHCP i odpowiadają na małe pingi ICMP, lecz sesje HTTPS/SMB/wideo zatrzymują się w tunelu GRE.',
          causes: [
            'Co najmniej jedno łącze L3 rdzenia/dystrybucji na trasie z przełącznika do Gateway ma IP MTU `1500` zamiast jumbo (`>=1600`/`9198`), odrzucając pakiety z nagłówkiem GRE (`DF=1`).',
            'Pośrednia zapora blokuje `ICMP Fragmentation Needed` (Type 3 Code 4).'
          ],
          resolution: [
            'Przetestuj ścieżkę jumbo poleceniem `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment`.',
            'Podnieś fizyczne/SVI MTU do `9198` na łączach tranzytowych kampusu (albo wymuś TCP MSS clamp `1380` na bramie).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego HPE Aruba zaleca łączenie lokalnych ClearPass Downloadable User Roles (DUR) dla komputerów firmowych z User-Based Tunneling (UBT) dla IoT/gości zamiast tunelowania 100% portów przewodowych?',
          a: 'Tunelowanie każdego szybkiego desktopu, stacji inżynierskiej i lokalnego druku przez Mobility Gateways tworzy zbędne zawracanie ruchu oraz przeciąża CPU i przepustowość bram. Utrzymanie zaufanych komputerów przełączanych lokalnie przez **DUR** wykorzystuje pełną wydajność ASIC, a **UBT** (`GRE/PAPI`) rezerwuje się dla niezaufanych portów IoT, sprzętu medycznego i gości wymagających stanowej inspekcji L7 PEF bez rozciągania VLAN-ów.',
          difficulty: 'Principal'
        },
        {
          q: 'Przewodowa kamera za UBT widnieje jako `Authenticated` w ClearPass i odpowiada na `ping`, ale strumień RTSP oraz panel HTTPS nie otwierają się. Jakie pierwsze polecenie weryfikacji underlay uruchomisz na AOS-CX?',
          a: 'Uruchom niefragmentowany test jumbo ping (`ping <gateway-ip> source <ubt-source-lo> datagram-size 1600 do-not-fragment`), by potwierdzić zapas MTU pod narzut GRE na każdym łączu rdzenia kampusu. UBT GRE dodaje 24–28 bajtów do ramek 1500B, więc pojedyncze tranzytowe łącze L3 o MTU 1500 po cichu zrzuca pełne pakiety TLS/wideo, podczas gdy krótkie pingi przechodzą.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: uruchomienie roli AOS-CX UBT, weryfikacja PAPI/GRE i test Jumbo MTU',
        objectives: [
          'Potwierdzić bootstrap PAPI (`UDP/8211`) oraz stan tunelu GRE (`Proto 47`) w `show ubt zone` i `show ubt users`.',
          'Zweryfikować spójność ClearPass `Aruba-User-Role` / `ubt-gateway-role` i niefragmentowane MTU `1600B`.'
        ],
        steps: [
          'Skonfiguruj `ubt zone CAMPUS-UBT` i `port-access role UBT-IOT-CAMERA` na laboratoryjnym przełączniku AOS-CX do klastra Gateway.',
          'Sprawdź poprawność `ping <gw-ip> source <lo0> datagram-size 1600 do-not-fragment` na łączach tranzytowych kampusu.',
          'Potwierdź zwrot `UBT-IOT-CAMERA` z ClearPass, zbadaj `show ubt users` + na Gateway `show datapath ubt-user-table` oraz przetestuj natychmiastowe wycofanie roli przez CoA do lokalnego DUR.'
        ]
      }
    }
  );
})();
