// Batch 5D.3 Cisco ACI Expert Masterclass — Module J Localization (13 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names, object identifiers, protocol names, IP addresses, VNIDs, and acronyms in English.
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
    ensureVendor('uk', vendorId).categories[id] ??= ukCat;
    ensureVendor('pl', vendorId).categories[id] ??= plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] ??= ukSub;
    ensureVendor('pl', vendorId).subcategories[id] ??= plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'aci-expert-masterclass',
    {
      name: 'Cisco ACI: майстер-клас рівня Expert',
      summary:
        'Професійна архітектура Cisco Application Centric Infrastructure (ACI), обʼєктна модель APIC 6.0(x), просування leaf-spine iVXLAN, control plane COOP/IS-IS/MP-BGP, мікросегментація тенантів, маршрутизація L3Out, інтеграція VMM, Multi-Pod/Multi-Site NDO та інженерія міграції з Catalyst на ACI.'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura Cisco Application Centric Infrastructure (ACI), model obiektowy APIC 6.0(x), przekazywanie leaf-spine iVXLAN, płaszczyzna sterowania COOP/IS-IS/MP-BGP, mikrosegmentacja dzierżawców, trasowanie L3Out, integracja VMM, Multi-Pod/Multi-Site NDO oraz inżynieria migracji z Catalyst do ACI.'
    }
  );

  regSub(
    'cisco',
    'aci-ops-automation-lifecycle',
    {
      name: 'J. Усунення несправностей, автоматизація та життєвий цикл',
      summary:
        'Інтерпретація несправностей APIC (faultInst, faultDelegate), аналіз оцінок здоровʼя та аудитних/подієвих журналів (aaaModLR, eventRecord), діагностика портів, оптики DOM/DDM, FEC, LACP і вичерпання TCAM, багаторівнева діагностика пакетів, збої виявлення фабрики та відновлення кластера APIC (acidiag avread), виявлення дрейфу конфігурації й знімків, запити REST API та офлайн-фікстури, межі IaC (Python, Ansible cisco.aci, Terraform), планування оновлень, GIR та групи обслуговування, чеклісти CAB/techsupport і карта CLI-команд за ролями пристроїв.'
    },
    {
      name: 'J. Diagnostyka, automatyzacja i cykl życia',
      summary:
        'Interpretacja błędów APIC (faultInst, faultDelegate), analiza ocen zdrowia i dzienników audytu/zdarzeń (aaaModLR, eventRecord), diagnostyka portów, optyki DOM/DDM, FEC, LACP i wyczerpania TCAM, wielowarstwowy packet-walk, awarie wykrywania fabryki i odzyskiwanie klastra APIC (acidiag avread), wykrywanie dryfu konfiguracji i migawek, zapytania REST API i testy na fiksturach offline, granice własności IaC (Python, Ansible cisco.aci, Terraform), planowanie aktualizacji, GIR i grupy konserwacyjne, listy kontrolne CAB/techsupport oraz mapa poleceń CLI według ról urządzeń.'
    }
  );

  // =========================================================================
  // 1. aci5d3-ops-fault-lifecycle-interpretation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-fault-lifecycle-interpretation',
    {
      title: 'Інтерпретація несправностей APIC (faultInst, faultDelegate, критичність, життєвий цикл та реальні коди проти косметичних тривог)',
      designBrief:
        'Відокремлюйте реальні відмови data/control plane від успадкованих зведених обʼєктів і нешкідливих тривог обслуговування в EuroForge DC-ALPHA, аналізуючи faultInst, faultDelegate, стани життєвого циклу та коди помилок.',
      overview:
        'Чергові інженери часто витрачають критичні хвилини інциденту на перегляд зведених попереджень або сигналів незадіяних портів замість ізоляції кореневого Managed Object (MO). У Cisco ACI активна проблема виникає як дочірній обʼєкт **`faultInst`** безпосередньо на збійному MO (наприклад, порті leaf, `fvRsPathAtt` чи `bgpPeerEntry`), тоді як батьківські контейнери (`fvAEPg`, `fvTenant`, `fabricPod`) відображають зведені вказівники **`faultDelegate`**. Розуміння переходів **`lc`** (`soaking`, `raised`, `clearing`, `retaining`), зваженої критичності (`severity`) і кодів помилок дає змогу швидко відрізнити реальний збій `TEN-PRODUCTION` від косметичного шуму.',
      keyConcepts: [
        {
          term: 'faultInst (кореневий обʼєкт) проти faultDelegate (поширеного зведення)',
          detail: '`faultInst` привʼязаний безпосередньо до зламаного ресурсу (наприклад, `topology/pod-1/node-111/sys/phys-[eth1/10]/fault-F0532`), тоді як `faultDelegate` зʼявляється на батьківських обʼєктах (`EPG-DB`, `TEN-PRODUCTION`), щоб адміністратори тенантів бачили вплив. Завжди переходьте за `affected` DN до кореневого `faultInst` перед початком дій.'
        },
        {
          term: 'Кінцевий автомат життєвого циклу (soaking -> raised -> clearing -> retaining)',
          detail: 'Помилка спершу потрапляє в `soaking` для відсіювання коротких збоїв; якщо проблема триває довше таймера, `lc` переходить у `raised` і знижує `healthInst`. Після усунення стан змінюється на `clearing`, а потім на `retaining` (`severity="cleared"`), залишаючись видимим певний час для аудиту перед очищенням.'
        },
        {
          term: 'Високопріоритетні коди помилок проти косметичних тривог',
          detail: 'Критичні коди на кшталт `F0467` (помилка розгортання VLAN/домену EPG), `F1543` (падіння піра BGP на `ALPHA-BL-105`) або `F0479` (насичення Policy CAM) потребують негайного втручання. Водночас `F0532` (`link-down`) на вільному, не вимкненому порту або `F1518` під час планового перезапуску NTP-сервера можуть бути нешкідливими після звірки з проєктом.'
        },
        {
          term: 'Підтвердження (`ack="yes"`) проти усунення першопричини',
          detail: 'Встановлення `ack="yes"` приховує тривогу зі списків непідтверджених під час передачі зміни, проте **ніколи** не усуває першопричину і не відновлює програмування TCAM. Не підтверджуйте `F0467` або `F1543` під час активного інциденту без зафіксованого тікета та відповідального інженера.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ієрархія поширення несправностей: від фізичного порту leaf до delegate у тенанті',
          detail:
            'Як один кореневий `faultInst` на `ALPHA-LEAF-101` (`Node 111`) відображається в MIT:\n```\n[Node 111 eth1/10 Down] --> faultInst (code=F0532, lc=raised, sev=major)\n                                |\n        +-----------------------+-----------------------+\n        | (Фізичне зведення)                            | (Логічне зведення EPG)\n        v                                               v\n  [fabricNode 111]                                [EPG-DB (TEN-PRODUCTION)]\n   faultDelegate -> affected: eth1/10              faultDelegate -> affected: eth1/10\n   healthInst знижується                           healthInst знижується\n```'
        },
        {
          title: 'Правило сортування: відфільтровуйте `retaining` і `cleared` на старті інциденту',
          detail: 'Під час P1-інциденту запит `moquery -c faultInst` без фільтрів змушує операторів помилково сприймати вже усунені записи `retaining` за активні збої. Явна фільтрація за `fault.Inst.lc=="raised"` і групування за `code` усуває хибні сліди.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед приглушенням чи підтвердженням тривог завжди перевіряйте `code`, `lc`, `severity`, `created`, `lastTransition` та `affected` DN на `APIC-ALPHA-01`. Операційний ризик: спроба прибрати косметичні сигнали `F0532` сліпим видаленням `fvRsPathAtt` або відключенням портів без перевірки `IPG-VPC-SRV-LACP` може обірвати резервні плечі vPC або підготовлені аплінки `Node 111/112`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо під час розбору косметичної тривоги випадково перевели порт у `adminSt="down"` або змінили політику критичності (`faultSevAssignP`), поверніть відповідний `fabricRsOosPath` чи `faultSevAssignP` у попередній стан через GUI/REST APIC і переконайтеся, що `faultInst` перейшов у `retaining` без обриву лінків `EPG-DB`.'
        }
      ],
      cliTitles: [
        'Контролер APIC: відокремлення активних raised faultInst від retaining і трасування faultDelegate до першопричини',
        'Leaf-комутатор: звірка несправностей APIC F0532 / F1543 із живим станом порту та BGP на leaf'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на `APIC-ALPHA-01` фільтр `fault.Inst.lc=="raised"` відсікає очищений шум `retaining` і показує активні кореневі MO, а `faultDelegate` вказує `affected` DN на `Node 111` або `Node 115`; на leaf-комутаторі `show interface` і `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` підтверджують фізичний і маршрутизаційний стан.',
      comparisonTable: {
        title: 'Обʼєкти несправностей ACI та операційна класифікація при тріажі',
        headers: ['Обʼєкт / стан', 'Розташування в MIT', 'Впливає на Health Score?', 'Дія оператора'],
        rows: [
          ['`faultInst` (`lc="soaking"`)', 'Кореневий збійний MO', 'Ні (очікує таймер)', 'Спостерігайте за флапами; ескалуйте при переході в `raised`'],
          ['`faultInst` (`lc="raised"`)', 'Кореневий збійний MO', 'Так (зважено за `severity`)', 'Головна ціль тріажу; читайте `code`, `descr` і `affected`'],
          ['`faultDelegate`', 'Батьківський MO / Tenant / EPG', 'Відображає штраф дочірнього MO', 'Використовуйте `affected` DN для переходу до кореневого `faultInst`'],
          ['`faultInst` (`lc="retaining"`)', 'Кореневий MO (після виправлення)', 'Ні (`severity="cleared"`)', 'Підтвердження недавнього відновлення; не плутайте з активним збоєм']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оператори бачать 18 попереджень у вкладці Faults для TEN-PRODUCTION і не розуміють, чи відмовили 18 різних сервісів',
          causes: [
            'Один фізичний обрив порту `Node 111 Eth1/10` створив один кореневий `faultInst` (`F0532`) і безліч зведених `faultDelegate` на `EPG-DB`, `EPG-ERP-MFG`, `AP-ERP-3TIER` і `TEN-PRODUCTION`.',
            'Перегляд без розмежування `faultInst` і `faultDelegate` зарахував поширені зведення як окремі збої.'
          ],
          resolution: [
            'Виконайте `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` на `APIC-ALPHA-01` для підрахунку унікальних кореневих проблем.',
            'Усуньте одну фізичну несправність `Node 111 Eth1/10` (оптика/патчкорд), і всі залежні `faultDelegate` очистяться автоматично.'
          ]
        },
        {
          symptom: 'Команда експлуатації позначає критичний код F0467 на EPG-APP як `ack="yes"`, припускаючи, що порт-група VM відновилася сама',
          causes: [
            'Підтвердження `ack="yes"` лише прибрало запис із непідтверджених фільтрів, тоді як `VMM-DOM-VMWARE` досі не мав потрібного VLAN у `VP-VMM-DYN`.',
            'Нові VM ESXi в `EPG-APP` залишаються ізольованими, бо `policyelem` не запрограмував інкапсуляцію на `Node 111/112`.'
          ],
          resolution: [
            'Виконайте `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` без фільтрації `ack`, щоб знайти підтверджені, але не вирішені помилки.',
            'Виправте привʼязку пулу VLAN для `VMM-DOM-VMWARE` / `VP-VMM-DYN` і перевірте перехід `F0467` у `lc="retaining"` та наявність VLAN у `show vlan extended` на `Node 111/112`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка операційна різниця між `faultInst` і `faultDelegate` під час діагностики збою в `TEN-PRODUCTION`?',
          a: 'B1-B2: `faultInst` — це фактична помилка на обʼєкті, що зламався, тоді як `faultDelegate` є зведеним вказівником на батьківських обʼєктах на кшталт Tenant або EPG. Деталі Senior: В EuroForge `DC-ALPHA` при падінні `Node 111 Eth1/10` обʼєкт `faultInst` (`F0532`) створюється на `topology/pod-1/node-111/sys/phys-[eth1/10]`. Оскільки `EPG-DB` має статичну привʼязку до цього порту, APIC формує `faultDelegate` під `EPG-DB`, атрибут `affected` якого посилається на `Eth1/10`. Розбирати десять делегатів як десять інцидентів — типова втрата часу. Уточнення: Чи зникає `faultDelegate` автоматично після виправлення кореневого `faultInst`? Так, щойно першопричина мине етап `clearing`, делегат очищується сам.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому під час активного інциденту варто фільтрувати за `lc=="raised"`, а не лише за `severity!="cleared"`?',
          a: 'B1-B2: `lc=="raised"` показує лише поточні активні несправності без тих, що ще чекають таймер `soaking` або вже усунені в `retaining`. Деталі Senior: Хоча `severity!="cleared"` відкидає очищені помилки, явний фільтр `lc=="raised"` дає точний зріз активних проблем, які зараз зменшують `healthInst`, не змішуючи їх із короткочасними станами `soaking` чи перехідним `clearing`. Уточнення: Що буде, якщо несправність флапає швидше за таймер `soaking`? Вона багаторазово заходить у `soaking` без переходу в `raised`, тому для переривчастих збоїв потрібно перевіряти `eventRecord` і `faultRecord`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Наведіть два приклади тривог ACI, які виглядають серйозно в панелях моніторингу, але можуть бути косметичними, проти двох кодів із прямим ризиком для data plane.',
          a: 'B1-B2: Тривоги `link-down` на незадіяних невимкнених портах або попередження NTP під час планового перезапуску NTP-сервера можуть бути косметичними, тоді як `F0467` і `F1543` безпосередньо ламають трафік. Деталі Senior: Залишені `admin up` резервні порти під час попереднього кросування дають `F0532` (`port-down`) без шкоди для трафіку (краще переводити їх у `admin down` або `Out-Of-Service`). Натомість `F0467` (`invalid-vlan`/`missing-domain` на `EPG-DB`) блокує програмування інкапсуляції на `Node 111/112`, а `F1543` на `ALPHA-BL-105` сигналізує про падіння BGP до `WAN-RTR-01`. Уточнення: Як коректно прибрати шум від вільних підготовлених портів без видалення шаблонів `IPG`? Перевести порт у `Out-Of-Service` (`fabricRsOosPath`) або `admin down` до моменту підключення.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час передачі зміни колега каже: «Усі помилки `TEN-PRODUCTION` підтверджені (`acknowledged`), отже мережа чиста». Чому це твердження небезпечне?',
          a: 'B1-B2: Підтвердження (`ack="yes"`) лише приховує тривогу зі списків непідтверджених — воно не виправляє проблему і не відновлює просування пакетів. Деталі Senior: Прапорець `ack="yes"` є суто адміністративною позначкою, яка не повертає `healthInst` до `100` і не знімає помилки `F0467` чи `F1543` у `policyelem`. Підтверджена тривога `F0479` (переповнення Policy TCAM) продовжує блокувати нові правила, зникаючи зі стандартних фільтрів. Передача зміни має базуватися на повному запиті `fault.Inst.lc=="raised"` незалежно від `ack`. Уточнення: Чи може занадто широка політика `faultSuppressPolicy` приховати реальну деградацію? Так, надмірне приглушення засліплює моніторинг і SIEM.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція кореневих faultInst від зведених faultDelegate у DC-ALPHA',
        objectives: [
          'Розрізняти кореневі `lc="raised"` записи `faultInst`, стани `retaining` та зведення `faultDelegate`.',
          'Зіставляти логічну помилку `F0467` або `F0532` з фізичним портом чи політикою домену на leaf.'
        ],
        steps: [
          'Виконайте `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` на `APIC-ALPHA-01` і зафіксуйте унікальні `code` та `dn`.',
          'Виконайте `moquery -c faultDelegate -f \'fault.Delegate.dn*"TEN-PRODUCTION"\'` і простежте кожен `affected` до кореневого `faultInst`.',
          'Перевірте фізичний стан або VLAN безпосередньо на `Node 111` через `show interface` чи `show vlan extended`.'
        ]
      }
    },
    {
      title: 'Interpretacja błędów APIC (faultInst, faultDelegate, krytyczność, cykl życia oraz błędy realne vs alarmy kosmetyczne)',
      designBrief:
        'Oddzielaj realne awarie płaszczyzny danych i sterowania od rozpropagowanych podsumowań oraz niegroźnych alarmów utrzymaniowych w EuroForge DC-ALPHA, analizując faultInst, faultDelegate, stany cyklu życia i kody błędów.',
      overview:
        'Inżynierowie dyżurni często tracą cenne minuty incydentu na analizę rozpropagowanych podsumowań lub alarmów nieużywanych portów zamiast izolacji źródłowego obiektu Managed Object (MO). W Cisco ACI aktywna usterka powstaje jako obiekt potomny **`faultInst`** przypięty bezpośrednio do uszkodzonego MO (np. interfejsu leaf, `fvRsPathAtt` lub `bgpPeerEntry`), podczas gdy kontenery nadrzędne (`fvAEPg`, `fvTenant`, `fabricPod`) prezentują wskaźniki zbiorcze **`faultDelegate`**. Opanowanie przejść **`lc`** (`soaking`, `raised`, `clearing`, `retaining`), wag krytyczności (`severity`) i kodów błędów pozwala szybko oddzielić realne awarie `TEN-PRODUCTION` od szumu kosmetycznego.',
      keyConcepts: [
        {
          term: 'faultInst (obiekt źródłowy) vs faultDelegate (propagowane podsumowanie)',
          detail: '`faultInst` rezyduje bezpośrednio na uszkodzonym zasobie (np. `topology/pod-1/node-111/sys/phys-[eth1/10]/fault-F0532`), natomiast `faultDelegate` pojawia się na obiektach nadrzędnych (`EPG-DB`, `TEN-PRODUCTION`), aby operatorzy dzierżawców widzieli wpływ awarii. Zawsze podążaj za `affected` DN do źródłowego `faultInst` przed podjęciem działań.'
        },
        {
          term: 'Maszyna stanów cyklu życia (soaking -> raised -> clearing -> retaining)',
          detail: 'Błąd najpierw wchodzi w `soaking`, aby odfiltrować krótkie zakłócenia; jeśli warunek trwa dłużej niż timer, `lc` przechodzi w `raised` i obniża `healthInst`. Po naprawie stan zmienia się na `clearing`, a następnie na `retaining` (`severity="cleared"`), pozostając widoczny na czas retencji przed usunięciem.'
        },
        {
          term: 'Kody błędów wysokiego ryzyka vs alarmy kosmetyczne',
          detail: 'Krytyczne kody jak `F0467` (błąd wdrożenia VLAN/domeny EPG), `F1543` (spadek sąsiada BGP na `ALPHA-BL-105`) lub `F0479` (wysycenie Policy CAM) wymagają natychmiastowej reakcji. Z kolei `F0532` (`link-down`) na nieużywanym, niewyłączonym porcie czy `F1518` podczas planowanego restartu serwera NTP mogą być niegroźne po weryfikacji projektu.'
        },
        {
          term: 'Potwierdzenie (`ack="yes"`) vs usunięcie przyczyny źródłowej',
          detail: 'Ustawienie `ack="yes"` ukrywa alarm z filtrów niepotwierdzonych na czas przekazania zmiany, lecz **nigdy** nie usuwa przyczyny źródłowej ani nie przywraca programowania TCAM. Nigdy nie potwierdzaj `F0467` ani `F1543` podczas czynnej awarii bez udokumentowanego zgłoszenia i właściciela naprawy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Hierarchia propagacji błędów: od fizycznego portu leaf do obiektu delegate w dzierżawcy',
          detail:
            'Jak pojedynczy źródłowy `faultInst` na `ALPHA-LEAF-101` (`Node 111`) rozchodzi się w MIT:\n```\n[Node 111 eth1/10 Down] --> faultInst (code=F0532, lc=raised, sev=major)\n                                |\n        +-----------------------+-----------------------+\n        | (Agregacja fizyczna)                          | (Agregacja logiczna EPG)\n        v                                               v\n  [fabricNode 111]                                [EPG-DB (TEN-PRODUCTION)]\n   faultDelegate -> affected: eth1/10              faultDelegate -> affected: eth1/10\n   healthInst spada                                healthInst spada\n```'
        },
        {
          title: 'Zasada selekcji: odfiltruj `retaining` i `cleared` na początku incydentu',
          detail: 'Podczas incydentu P1 zapytanie `moquery -c faultInst` bez filtrów często myli historyczne rekordy `retaining` z aktywnymi awariami. Jawne filtrowanie po `fault.Inst.lc=="raised"` oraz grupowanie po `code` eliminuje pogoń za nieaktualnymi alarmami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed wyciszaniem lub potwierdzaniem alarmów zawsze sprawdź `code`, `lc`, `severity`, `created`, `lastTransition` oraz `affected` DN na `APIC-ALPHA-01`. Ryzyko operacyjne: próba uciszenia kosmetycznych alarmów `F0532` poprzez ślepe usuwanie `fvRsPathAtt` lub wyłączanie portów bez sprawdzenia `IPG-VPC-SRV-LACP` grozi odcięciem zapasowych ramion vPC lub przygotowanych uplinków `Node 111/112`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli w trakcie weryfikacji alarmu kosmetycznego przypadkowo przełączono port w `adminSt="down"` lub zmieniono politykę ważności (`faultSevAssignP`), przywróć odpowiedni obiekt `fabricRsOosPath` bądź `faultSevAssignP` przez GUI/REST APIC i potwierdź przejście `faultInst` do `retaining` bez przerywania łączności `EPG-DB`.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: oddzielenie aktywnych raised faultInst od retaining i śledzenie faultDelegate do przyczyny',
        'Przełącznik Leaf: korelacja błędów APIC F0532 / F1543 z bieżącym stanem portu oraz sesji BGP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na `APIC-ALPHA-01` warunek `fault.Inst.lc=="raised"` pomija wyczyszczony szum `retaining` i ujawnia aktywne źródłowe MO, a `faultDelegate` wskazuje `affected` DN na `Node 111` lub `Node 115`; na przełączniku leaf `show interface` i `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` potwierdzają korelację fizyczną i BGP.',
      comparisonTable: {
        title: 'Obiekty błędów ACI i klasyfikacja operacyjna podczas triażu',
        headers: ['Obiekt / stan', 'Położenie w MIT', 'Wpływa na Health Score?', 'Działanie operatora'],
        rows: [
          ['`faultInst` (`lc="soaking"`)', 'Źródłowy uszkodzony MO', 'Nie (trwa odliczanie)', 'Obserwuj wahania; eskaluj po przejściu w `raised`'],
          ['`faultInst` (`lc="raised"`)', 'Źródłowy uszkodzony MO', 'Tak (ważony przez `severity`)', 'Główny cel triażu; sprawdź `code`, `descr` i `affected`'],
          ['`faultDelegate`', 'Nadrzędny MO / Tenant / EPG', 'Odzwierciedla karę obiektu potomnego', 'Odczytaj `affected` DN, aby przejść do źródłowego `faultInst`'],
          ['`faultInst` (`lc="retaining"`)', 'Źródłowy MO (po naprawie)', 'Nie (`severity="cleared"`)', 'Potwierdzenie niedawnej naprawy; nie myl z aktywną awarią']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Operatorzy widzą 18 alertów w zakładce Faults dzierżawcy TEN-PRODUCTION i nie wiedzą, czy padło 18 niezależnych systemów',
          causes: [
            'Pojedyncza awaria portu `Node 111 Eth1/10` wygenerowała jeden źródłowy `faultInst` (`F0532`) oraz wiele obiektów `faultDelegate` na `EPG-DB`, `EPG-ERP-MFG`, `AP-ERP-3TIER` i `TEN-PRODUCTION`.',
            'Analiza bez rozróżnienia `faultInst` vs `faultDelegate` policzyła rozpropagowane podsumowania jako osobne awarie.'
          ],
          resolution: [
            'Wykonaj `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` na `APIC-ALPHA-01`, aby policzyć rzeczywiste unikalne błędy źródłowe.',
            'Usuń pojedynczą usterkę fizyczną `Node 111 Eth1/10` (wkładka/patchcord), a wszystkie zależne `faultDelegate` wyczyszczą się samoczynnie.'
          ]
        },
        {
          symptom: 'Zespół operacyjny oznacza krytyczny kod F0467 na EPG-APP jako `ack="yes"`, zakładając samoczynne naprawienie port-grupy VM',
          causes: [
            'Potwierdzenie `ack="yes"` wyłącznie ukryło alarm z domyślnych list niepotwierdzonych, podczas gdy `VMM-DOM-VMWARE` wciąż nie miał właściwego VLAN w `VP-VMM-DYN`.',
            'Nowe maszyny ESXi w `EPG-APP` pozostają odcięte, ponieważ `policyelem` nie zaprogramował enkapsulacji na `Node 111/112`.'
          ],
          resolution: [
            'Uruchom `moquery -c faultInst -f \'fault.Inst.code=="F0467"\'` bez odfiltrowywania `ack`, aby wykryć potwierdzone, lecz nierozwiązane usterki.',
            'Skoryguj powiązanie puli VLAN dla `VMM-DOM-VMWARE` / `VP-VMM-DYN` i zweryfikuj przejście `F0467` do `lc="retaining"` oraz obecność VLAN w `show vlan extended` na `Node 111/112`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest praktyczna różnica między `faultInst` a `faultDelegate` podczas diagnozowania awarii w `TEN-PRODUCTION`?',
          a: 'B1-B2: `faultInst` to rzeczywisty błąd na obiekcie, który uległ awarii, natomiast `faultDelegate` jest wskaźnikiem zbiorczym propagowanym do obiektów nadrzędnych, takich jak Tenant czy EPG. Szczegóły Senior: W EuroForge `DC-ALPHA` awaria `Node 111 Eth1/10` tworzy `faultInst` (`F0532`) w `topology/pod-1/node-111/sys/phys-[eth1/10]`. Ponieważ `EPG-DB` ma statyczne powiązanie z tym portem, APIC dodaje `faultDelegate` pod `EPG-DB`, którego atrybut `affected` wskazuje z powrotem na `Eth1/10`. Traktowanie dziesięciu delegatów jako dziesięciu awarii marnuje czas triażu. Kontynuacja: Czy usunięcie przyczyny źródłowej `faultInst` automatycznie kasuje `faultDelegate`? Tak, po przejściu błędu przez `clearing` delegaty znikają samoczynnie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w trakcie aktywnego incydentu warto filtrować po `lc=="raised"`, zamiast polegać wyłącznie na `severity!="cleared"`?',
          a: 'B1-B2: `lc=="raised"` pokazuje tylko aktualnie aktywne usterki, pomijając błędy czekające jeszcze w `soaking` oraz już naprawione w `retaining`. Szczegóły Senior: Choć `severity!="cleared"` wyklucza wyczyszczone błędy, jawny warunek `lc=="raised"` daje precyzyjny obraz usterek realnie obniżających teraz `healthInst`, bez mieszania ze stanami przejściowymi `soaking` czy `clearing`. Kontynuacja: Co się dzieje, gdy błąd faluje szybciej niż timer `soaking`? Wielokrotnie wchodzi i wychodzi z `soaking` bez przejścia w `raised`, więc przy niestabilności trzeba badać `eventRecord` i `faultRecord`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podaj dwa przykłady alarmów ACI wyglądających poważnie na dashboardach, które bywają kosmetyczne, oraz dwa kody o bezpośrednim wpływie na płaszczyznę danych.',
          a: 'B1-B2: Alarmy `link-down` na wolnych, niewyłączonych portach lub ostrzeżenia NTP w trakcie planowego restartu serwera NTP mogą być kosmetyczne, podczas gdy `F0467` i `F1543` bezpośrednio przerywają ruch. Szczegóły Senior: Niewyłączone (`admin up`) porty zapasowe czekające na podłączenie serwerów generują `F0532` (`port-down`) bez wpływu na produkcję (zaleca się `admin down` lub `Out-Of-Service`). Natomiast `F0467` (`invalid-vlan`/`missing-domain` na `EPG-DB`) blokuje enkapsulację na `Node 111/112`, a `F1543` na `ALPHA-BL-105` oznacza zerwanie BGP z `WAN-RTR-01`. Kontynuacja: Jak czysto wyciszyć nieużywane porty bez usuwania szablonów `IPG`? Umieścić port w `Out-Of-Service` (`fabricRsOosPath`) lub `admin down` do czasu wdrożenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas przekazania dyżuru kolega twierdzi: „wszystkie błędy `TEN-PRODUCTION` są potwierdzone (`acknowledged`), więc sieć jest zdrowa”. Dlaczego to niebezpieczne założenie?',
          a: 'B1-B2: Potwierdzenie błędu (`ack="yes"`) wyłącznie ukrywa go z list niepotwierdzonych — nie naprawia usterki ani nie przywraca ruchu. Szczegóły Senior: Flaga `ack="yes"` to jedynie adnotacja administracyjna, która nie podnosi `healthInst` do `100` ani nie usuwa przyczyn `F0467` czy `F1543` w `policyelem`. Potwierdzony `F0479` (wysycenie Policy TCAM) nadal blokuje nowe kontrakty, znikając z podstawowych widoków dyżurnych. Przekazanie zmiany wymaga pełnego sprawdzenia `fault.Inst.lc=="raised"` niezależnie od `ack`. Kontynuacja: Czy zbyt szeroka polityka `faultSuppressPolicy` może ukryć realną awarię? Tak, nadmierne wyciszanie oślepia monitoring i SIEM.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolowanie źródłowych faultInst od propagowanych faultDelegate w DC-ALPHA',
        objectives: [
          'Rozróżnić źródłowe wpisy `faultInst` ze stanem `lc="raised"`, rekordy `retaining` oraz podsumowania `faultDelegate`.',
          'Powiązać błąd logiczny `F0467` lub `F0532` z fizycznym interfejsem lub polityką domeny na przełączniku leaf.'
        ],
        steps: [
          'Wykonaj `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` na `APIC-ALPHA-01` i zanotuj unikalne `code` oraz `dn`.',
          'Wykonaj `moquery -c faultDelegate -f \'fault.Delegate.dn*"TEN-PRODUCTION"\'` i powiąż każdy `affected` ze źródłowym `faultInst`.',
          'Zweryfikuj stan portu lub VLAN bezpośrednio na `Node 111` poleceniami `show interface` lub `show vlan extended`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-ops-health-scores-audit-events
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-health-scores-audit-events',
    {
      title: 'Розрахунок Health Score фабрики/тенанта/EPG, журнали аудиту (aaaModLR) і криміналістика подій (eventRecord)',
      designBrief:
        'Відтворюйте хронологію інцидентів у EuroForge DC-ALPHA, поєднуючи зважену ієрархію healthInst із незмінними журналами змін aaaModLR та операційними подіями eventRecord.',
      overview:
        'Коли в EuroForge о `02:14 UTC` деградує `AP-ERP-3TIER`, досвідчені інженери не покладаються лише на відсоток на панелі керування. Обʼєкт **`healthInst`** обчислює зважені штрафи (`cur`, `prev`, `twScore`, `maxSev`) від портів leaf і EPG до `TEN-PRODUCTION` і `fabricTopology`, але оцінка `100` ніколи не гарантує, що контракти чи зовнішні фаєрволи пропускають пакети. Повноцінна криміналістика зіставляє три потоки телеметрії: **`aaaModLR`** (хто і що змінив у MIT), **`eventRecord`** (флапи лінків, міграції MAC, переходи BGP) та **`faultRecord`** (історичні помилки, що вже зникли з живого `faultInst`).',
      keyConcepts: [
        {
          term: 'Ієрархічний розрахунок Health Score (healthInst та healthRecord)',
          detail: 'Кожен відстежуваний MO (`fvAEPg`, `fvCtx`, `fvTenant`, `fabricPod`) має дочірній `healthInst` (`cur` `0–100`, `prev`, `maxSev`, `twScore`). Штрафи від активних помилок зменшують оцінку власника, а батьківські обʼєкти агрегують оцінки дочірніх — тож деградація одного `EPG-DB` знижує здоровʼя всього `TEN-PRODUCTION`.'
        },
        {
          term: 'Чому Health Score 100 != працюючий Data Plane',
          detail: '`healthInst` вимірює **виявлені помилки конфігурації або обладнання**, а не успішність проходження трафіку. Відсутній контракт `CON-WEB-TO-APP`, помилкова маска шлюзу в `BD-WEB-101` або блокування на `WAN-RTR-01` чи `FW-ALPHA-HA` залишають `healthInst` на рівні `100`, поки трафік падає.'
        },
        {
          term: 'Аудиторський слід aaaModLR (`user`, `trig`, `txId`, `changeSet`)',
          detail: '`aaaModLR` фіксує кожну транзакцію запису в APIC MIT: `user` (наприклад, `admin`, `ansible-svc`, `ndo-sync`), `trig` (`gui`, `rest`, `cli`), `affected` DN, `ind` (`creation`, `modification`, `deletion`), точну різницю атрибутів `changeSet` та `txId` для групування змін.'
        },
        {
          term: 'Операційна криміналістика через eventRecord та faultRecord',
          detail: 'Оскільки `faultInst` видаляється після таймера `retaining`, переривчасті збої (флап `Eth1/10` або стрибки MAC `fvCEp` між leaf-вузлами) лишають сліди лише в кільцевих буферах `eventRecord` і `faultRecord`, що вимагає безперервного експорту Syslog на SIEM через `mgmt:oob`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Трьохпотокова кореляція часової шкали інциденту',
          detail:
            'Зіставлення доказів інциденту `02:14 UTC` на `APIC-ALPHA-01`:\n```\n  02:13:52Z  aaaModLR    user=automation-ci trig=rest ind=modification txId=1729401\n                         affected=uni/tn-TEN-PRODUCTION/brc-CON-APP-TO-DB\n  02:14:01Z  faultRecord code=F0467 / severity=major (або 0 помилок при тихому drop!)\n  02:14:03Z  eventRecord cause=oper-state-change / ep-move / bgp-neighbor-down\n  02:14:05Z  healthInst  EPG-DB cur: 100 -> 72 (або лишається 100 при TCAM deny)\n```'
        },
        {
          title: 'Політики зважування оцінки здоровʼя (`healthScorePolicy` / `fabricHealthEvalP`)',
          detail: 'APIC дозволяє змінювати ваги критичності та правила агрегації оцінок здоровʼя, однак штучне заниження ваг задля «зелених дашбордів» приховує реальну деградацію. Стандартна експлуатація зберігає типову шкалу Cisco і відстежує зміну `chng` для кожного тенанта.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте синхронізацію NTP на `APIC-ALPHA-01/02/03`, комутаторах і SIEM перед кореляцією міток часу `aaaModLR` та `eventRecord`. Операційний ризик: покладання лише на локальні кільцеві буфери APIC без зовнішнього Syslog-експорту загрожує втратою історичних доказів через ротацію журналу під час активних VMM/CI змін.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: коли `aaaModLR` виявляє проблемний `txId` і `changeSet` (наприклад, змінений порт у `vzEntry` для `CON-APP-TO-DB`), відновіть точні попередні значення з `changeSet` (або знімку `configSnapshot`) точковим JSON/GUI-виправленням замість глобального відкату всього тенанта.'
        }
      ],
      cliTitles: [
        'Контролер APIC: перевірка ієрархічних оцінок healthInst і недавніх змін aaaModLR',
        'Контролер APIC: запит історичних кільцевих журналів eventRecord та faultRecord'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `healthInst` показує `cur`, `prev`, `chng` і `maxSev` для `TEN-PRODUCTION` та дочірніх EPG; `aaaModLR` розкриває `user`, `trig`, `txId` і `changeSet`; `eventRecord` і `faultRecord` виявляють давні флапи портів або помилки, що вже зникли з `faultInst`.',
      comparisonTable: {
        title: 'Класи телеметрії криміналістики ACI та особливості зберігання',
        headers: ['Клас MO', 'Основний сигнал', 'Типовий тригер', 'Обмеження при розслідуванні'],
        rows: [
          ['`healthInst`', 'Зважене здоровʼя `cur`/`prev` (`0–100`)', 'Привʼязані критичності `faultInst`', 'Залишається `100` при відсутніх контрактах чи зовнішніх ACL'],
          ['`aaaModLR`', 'Хто й що змінив (`user`, `txId`, `changeSet`)', 'Записи через GUI, REST, CLI, Ansible, Terraform, NDO', 'Кільцевий локальний буфер перезаписується без Syslog на SIEM'],
          ['`eventRecord`', 'Операційні події (лінк, EP move, BGP)', 'Зміни стану control/data plane', 'Високий потік подій VMM швидко витісняє старі записи'],
          ['`faultRecord`', 'Історія переходів помилок', 'Зміни станів `soaking`/`raised`/`clearing`', 'Фіксує лише помилки — ніколи не логує тихі логічні промахи']
        ]
      },
      troubleshooting: [
        {
          symptom: 'О 02:14 UTC повністю зникає трафік TCP/8443 між EPG-WEB і EPG-APP, але healthInst TEN-PRODUCTION дорівнює 100 без активних помилок',
          causes: [
            'Оператор або скрипт змінив фільтр `vzEntry` у `CON-WEB-TO-APP` (або зняв `fvRsCons` на `EPG-WEB`), що є синтаксично коректним у MIT і не породжує помилок.',
            'Через режим `enforced` у `VRF-PROD` апаратний TCAM на leaf миттєво блокує трафік без зниження `healthInst`.'
          ],
          resolution: [
            'Виконайте `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=20` навколо `02:14 UTC` для аналізу `changeSet` на `CON-WEB-TO-APP` і `EPG-WEB`.',
            'Поверніть порт `8443` у `vzEntry` або привʼязку `fvRsCons` і перевірте `show zoning-rule` на `Node 111`.'
          ]
        },
        {
          symptom: 'Серверна команда скаржиться на нічні 10-секундні зависання БД ERP, але вранці healthInst становить 100 і `show faults` порожній',
          causes: [
            'Короткочасні фізичні флапи або дублювання IP/MAC (`ep-move`) усунулися до ранку й вийшли за межі таймера `retaining`.',
            'Сліди збереглися лише в історичних журналах `eventRecord` і `faultRecord` або на зовнішньому SIEM.'
          ],
          resolution: [
            'Виконайте запити `moquery -c eventRecord` і `moquery -c faultRecord` з відбором за часом для `EPG-DB` / `Node 111` / `Node 112`.',
            'Перевірте лічильники помилок (`show interface eth1/10 counters errors` на `Node 111`) та увімкніть постійний експорт Syslog на SIEM через `mgmt:oob`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ACI обчислює оцінки `healthInst` для EPG, Application Profile та Tenant?',
          a: 'B1-B2: Несправності знімають зважені бали з ураженого обʼєкта, а батьківські обʼєкти на кшталт Tenant агрегують ці нижчі оцінки вгору. Деталі Senior: Кожен MO містить `healthInst` (`cur`, `prev`, `twScore`, `maxSev`). Помилки `critical`, `major`, `minor` і `warning` віднімають штрафні бали за налаштованими вагами, а контейнери `fvAp`, `fvTenant` і `fabricPod` обʼєднують оцінки дочірніх вузлів, дозволяючи швидко виявити проблемний сегмент. Уточнення: Чи перестає підтверджена помилка (`ack="yes"`) знижувати `healthInst`? Ні — підтвердження лише прибирає тривогу з непідтвердженої черги, тоді як активний `raised` продовжує штрафувати оцінку.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `TEN-PRODUCTION` може мати `healthInst = 100` під час повної зупинки трафіку застосунку?',
          a: 'B1-B2: Оцінка здоровʼя знижується лише тоді, коли ACI виявляє несправність, а не коли коректна конфігурація випадково блокує трафік. Деталі Senior: Видалення `CON-WEB-TO-APP`, помилка порту в `vzEntry` або налаштування підмережі `BD-WEB-101` як `private` замість `public` не створюють синтаксичних помилок чи `faultInst` — тож `healthInst` лишається `100`, поки TCAM або маршрутизація L3Out відкидають пакети. Так само збої на `WAN-RTR-01` чи `FW-ALPHA-HA` невидимі для `healthInst` тенанта. Уточнення: Що перевіряти першим, коли `healthInst=100`, а звʼязку немає? Недавні записи `aaaModLR`, `show endpoint` і `show zoning-rule` на вхідному leaf.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які саме атрибути в `aaaModLR` доводять, чи збій спричинила ручна правка в GUI, плейбук Ansible чи NDO?',
          a: 'B1-B2: `aaaModLR` записує імʼя користувача, канал змін (GUI/REST/CLI), шлях обʼєкта та старі/нові значення атрибутів. Деталі Senior: Поля `user` (`ops-jdoe`, `ansible-svc`, `ndo-sync`), `trig` (`gui` проти `rest`), `sessionId`, `txId`, `ind` (`creation`/`modification`/`deletion`) і `changeSet` точно ізолюють виконавця та зміст правки. Групування за `txId` показує всі дочірні MO однієї атомарної REST-транзакції. Уточнення: Як захистити історію `aaaModLR` від перезапису на завантажених фабриках? Пересилати `audit`, `events` і `faults` через `mgmt:oob` Syslog на незмінний корпоративний SIEM.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер бачить в `eventRecord` події `ep-move` кожні 30 секунд для `10.103.1.50` між `Node 111` і `Node 113`, хоча `healthInst` дорівнює `100`. Що відбувається?',
          a: 'B1-B2: Події `ep-move` означають, що та сама MAC або IP-адреса постійно зʼявляється на різних leaf-портах, зазвичай через дублікат IP, хибний NIC-темінг або L2-петлю — ще до спрацювання порога помилки. Деталі Senior: Поки `Rogue EP Control` не заблокує кінцеву точку, швидкі переміщення можуть бути помітні лише в `eventRecord` і `epm`, але вже викликати втрату половини потоків. Перевірка `eventRecord` разом із `show endpoint` виявляє помилки агрегації чи петлі на ранньому етапі. Уточнення: Які функції ACI захищають від швидкого флапінгу кінцевих точок? `Rogue Endpoint Control` та `MCP` (MisCabling Protocol).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення тихого збою та переривчастого флапу через aaaModLR, eventRecord і healthInst',
        objectives: [
          'Пояснити, чому `healthInst=100` не виключає блокування контрактами.',
          'Зіставити `txId` і `changeSet` у `aaaModLR` із мітками часу `eventRecord`.'
        ],
        steps: [
          'Перевірте `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'` та зафіксуйте `cur` і `maxSev`.',
          'Витягніть останні 15 записів `aaaModLR` і визначте `user`, `trig`, `ind` і `changeSet` для зразкової зміни в тенанті.',
          'Порівняйте `moquery -c eventRecord` і `moquery -c faultRecord`, щоб розмежувати правки адміністраторів і мережеві події.'
        ]
      }
    },
    {
      title: 'Obliczanie Health Score fabryki/dzierżawcy/EPG, dzienniki audytu (aaaModLR) i analiza eventRecord',
      designBrief:
        'Odtwarzaj osie czasu incydentów w EuroForge DC-ALPHA, łącząc hierarchiczne wagi healthInst z niezmiennymi zapisami zmian aaaModLR oraz zdarzeniami operacyjnymi eventRecord.',
      overview:
        'Gdy w EuroForge o `02:14 UTC` spada wydajność `AP-ERP-3TIER`, doświadczeni inżynierowie nie opierają się wyłącznie na jednym procencie na ekranie. **`healthInst`** wylicza ważone kary (`cur`, `prev`, `twScore`, `maxSev`) od portów leaf i EPG po `TEN-PRODUCTION` i `fabricTopology`, lecz wynik `100` nigdy nie dowodzi przepuszczania pakietów przez kontrakty czy zapory zewnętrzne. Rzetelna analiza powłamaniowa i awaryjna koreluje trzy strumienie: **`aaaModLR`** (kto i co zmienił w MIT), **`eventRecord`** (wahania łączy, migracje MAC, zmiany BGP) oraz **`faultRecord`** (historyczne błędy usunięte już z żywego `faultInst`).',
      keyConcepts: [
        {
          term: 'Hierarchiczne wyliczanie Health Score (healthInst i healthRecord)',
          detail: 'Każdy śledzony MO (`fvAEPg`, `fvCtx`, `fvTenant`, `fabricPod`) ma obiekt potomny `healthInst` (`cur` `0–100`, `prev`, `maxSev`, `twScore`). Błędy odejmują punkty karne od obiektu źródłowego, a obiekty nadrzędne agregują oceny w górę — więc awaria pojedynczego `EPG-DB` obniża ocenę całego `TEN-PRODUCTION`.'
        },
        {
          term: 'Dlaczego Health Score 100 != działająca płaszczyzna danych',
          detail: '`healthInst` mierzy **wykryte anomalie konfiguracji lub sprzętu**, a nie sukces przesyłania pakietów. Brakujący kontrakt `CON-WEB-TO-APP`, błędna maska bramy w `BD-WEB-101` lub blokady na `WAN-RTR-01` czy `FW-ALPHA-HA` pozostawiają `healthInst` na poziomie `100`, mimo że ruch ginie.'
        },
        {
          term: 'Ślad audytowy aaaModLR (`user`, `trig`, `txId`, `changeSet`)',
          detail: '`aaaModLR` rejestruje każdą transakcję zapisu w APIC MIT: `user` (np. `admin`, `ansible-svc`, `ndo-sync`), `trig` (`gui`, `rest`, `cli`), `affected` DN, `ind` (`creation`, `modification`, `deletion`), dokładne różnice `changeSet` oraz `txId` grupujące zmiany wieloobiektowe.'
        },
        {
          term: 'Analiza operacyjna z użyciem eventRecord oraz faultRecord',
          detail: 'Ponieważ `faultInst` wygasa po upływie `retaining`, przerywane awarie (wahania `Eth1/10` lub przeskoki MAC `fvCEp` między przełącznikami leaf) zostawiają ślad jedynie w buforach kołowych `eventRecord` i `faultRecord`, co wymusza ciągły eksport Syslog do SIEM po `mgmt:oob`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Trójstrumieniowa korelacja osi czasu incydentu',
          detail:
            'Łączenie dowodów awarii o `02:14 UTC` na `APIC-ALPHA-01`:\n```\n  02:13:52Z  aaaModLR    user=automation-ci trig=rest ind=modification txId=1729401\n                         affected=uni/tn-TEN-PRODUCTION/brc-CON-APP-TO-DB\n  02:14:01Z  faultRecord code=F0467 / severity=major (lub 0 błędów przy cichym drop!)\n  02:14:03Z  eventRecord cause=oper-state-change / ep-move / bgp-neighbor-down\n  02:14:05Z  healthInst  EPG-DB cur: 100 -> 72 (lub zostaje 100 przy TCAM deny)\n```'
        },
        {
          title: 'Polityki ważenia ocen zdrowia (`healthScorePolicy` / `fabricHealthEvalP`)',
          detail: 'APIC umożliwia modyfikację wag ważności i reguł agregacji, jednak sztuczne zaniżanie wag w celu uzyskania „zielonych ekranów” maskuje realną degradację. Standardem operacyjnym jest zachowanie domyślnych wag Cisco oraz obserwacja delt (`chng`) dla każdego dzierżawcy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj synchronizację NTP na `APIC-ALPHA-01/02/03`, przełącznikach i SIEM przed korelowaniem znaczników czasu `aaaModLR` z `eventRecord`. Ryzyko operacyjne: poleganie wyłącznie na lokalnych buforach kołowych APIC bez eksportu Syslog grozi nadpisaniem kluczowych dowodów w ciągu kilku dni przy dużym ruchu VMM lub CI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: gdy `aaaModLR` wskaże winny `txId` i `changeSet` (np. zmieniony port docelowy `vzEntry` w `CON-APP-TO-DB`), odtwórz dokładnie poprzednie wartości z `changeSet` (lub migawki `configSnapshot`) i wprowadź punktową poprawkę JSON/GUI zamiast wycofywania całego dzierżawcy.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: inspekcja hierarchicznych ocen healthInst oraz ostatnich zmian aaaModLR',
        'Kontroler APIC: odpytanie historycznych dzienników kołowych eventRecord i faultRecord'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `healthInst` zwraca `cur`, `prev`, `chng` i `maxSev` dla `TEN-PRODUCTION` i podrzędnych EPG; `aaaModLR` ujawnia dokładnego `user`, `trig`, `txId` i `changeSet`; `eventRecord` oraz `faultRecord` pokazują historyczne wahania portów lub usterki usunięte już z `faultInst`.',
      comparisonTable: {
        title: 'Klasy telemetrii śledczej ACI i charakterystyka retencji',
        headers: ['Klasa MO', 'Główny sygnał', 'Typowy wyzwalacz', 'Ograniczenie analizy'],
        rows: [
          ['`healthInst`', 'Ważone zdrowie `cur`/`prev` (`0–100`)', 'Przypisane wagi `faultInst`', 'Pozostaje `100` przy brakujących kontraktach lub blokadach zewnętrznych'],
          ['`aaaModLR`', 'Kto i co zmienił (`user`, `txId`, `changeSet`)', 'Zapisy z GUI, REST, CLI, Ansible, Terraform, NDO', 'Lokalny bufor kołowy nadpisuje się bez eksportu Syslog do SIEM'],
          ['`eventRecord`', 'Zdarzenia operacyjne (łącze, EP move, BGP)', 'Zmiany stanu control/data plane', 'Duży ruch zdarzeń VMM szybko wypiera starsze wpisy'],
          ['`faultRecord`', 'Historyczne migawki cyklu życia błędów', 'Przejścia `soaking`/`raised`/`clearing`', 'Zapisuje wyłącznie błędy — nigdy nie rejestruje cichych błędów logiki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'O 02:14 UTC ruch TCP/8443 między EPG-WEB a EPG-APP całkowicie zamiera, lecz healthInst TEN-PRODUCTION wynosi 100 przy braku błędów',
          causes: [
            'Operator lub skrypt zmodyfikował filtr `vzEntry` w `CON-WEB-TO-APP` (lub usunął `fvRsCons` z `EPG-WEB`), co jest poprawne składniowo w MIT i nie generuje błędu.',
            'W trybie `enforced` dla `VRF-PROD` sprzętowy TCAM przełącznika leaf natychmiast zrzuca pakiety bez obniżenia `healthInst`.'
          ],
          resolution: [
            'Wykonaj `moquery -c aaaModLR -x order-by="aaaModLR.created|desc" page=0 page-size=20` wokół `02:14 UTC`, aby sprawdzić `changeSet` na `CON-WEB-TO-APP` lub `EPG-WEB`.',
            'Przywróć port `8443` w `vzEntry` lub powiązanie `fvRsCons` i potwierdź wpis w `show zoning-rule` na `Node 111`.'
          ]
        },
        {
          symptom: 'Zespół serwerowy zgłasza nocne 10-sekundowe zacięcia bazy ERP, jednak rano healthInst wynosi 100 i `show faults` jest puste',
          causes: [
            'Krótkie wahania fizyczne lub powielone adresy IP/MAC (`ep-move`) ustąpiły przed ranem i przekroczyły czas `retaining`.',
            'Ślad pozostał wyłącznie w historycznych dziennikach `eventRecord` i `faultRecord` albo w zewnętrznym systemie SIEM.'
          ],
          resolution: [
            'Odpytaj `moquery -c eventRecord` oraz `moquery -c faultRecord` według nocnych znaczników czasu dla `EPG-DB` / `Node 111` / `Node 112`.',
            'Zweryfikuj liczniki błędów (`show interface eth1/10 counters errors` na `Node 111`) i włącz stały eksport Syslog do SIEM przez `mgmt:oob`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób ACI wylicza oceny `healthInst` dla EPG, Application Profile oraz dzierżawcy (Tenant)?',
          a: 'B1-B2: Błędy odejmują ważone punkty od uszkodzonego obiektu, a obiekty nadrzędne takie jak Tenant agregują te niższe wyniki w górę. Szczegóły Senior: Każdy MO ma `healthInst` (`cur`, `prev`, `twScore`, `maxSev`). Błędy `critical`, `major`, `minor` i `warning` nakładają kary zgodnie z wagami, a kontenery `fvAp`, `fvTenant` oraz `fabricPod` łączą oceny potomków, co pozwala szybko zlokalizować zdegradowany obszar. Kontynuacja: Czy potwierdzony błąd (`ack="yes"`) przestaje obniżać `healthInst`? Nie — potwierdzenie ukrywa go jedynie z list niepotwierdzonych, a aktywny `raised` nadal obniża wynik.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `TEN-PRODUCTION` może utrzymywać `healthInst = 100` podczas całkowitego braku łączności aplikacji?',
          a: 'B1-B2: Ocena zdrowia spada tylko wtedy, gdy ACI wykryje usterkę, a nie gdy poprawna składniowo konfiguracja blokuje ruch. Szczegóły Senior: Usunięcie `CON-WEB-TO-APP`, błędny port w `vzEntry` czy ustawienie podsieci `BD-WEB-101` jako `private` zamiast `public` nie wywołuje błędów składni ani `faultInst` — zatem `healthInst` zostaje na `100`, podczas gdy TCAM lub routing L3Out zrzuca pakiety. Również awarie na `WAN-RTR-01` czy `FW-ALPHA-HA` są niewidoczne dla `healthInst` dzierżawcy. Kontynuacja: Co sprawdzić w pierwszej kolejności przy `healthInst=100` i braku ruchu? Ostatnie wpisy `aaaModLR`, `show endpoint` i `show zoning-rule` na wejściowym leafie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Które konkretne atrybuty w `aaaModLR` pozwalają udowodnić, czy awarię wywołała ręczna zmiana w GUI, skrypt Ansible czy NDO?',
          a: 'B1-B2: `aaaModLR` zapisuje nazwę użytkownika, kanał zmiany (GUI/REST/CLI), ścieżkę obiektu oraz poprzednie i nowe wartości atrybutów. Szczegóły Senior: Pola `user` (`ops-jdoe`, `ansible-svc`, `ndo-sync`), `trig` (`gui` vs `rest`), `sessionId`, `txId`, `ind` (`creation`/`modification`/`deletion`) i `changeSet` dokładnie wskazują aktora oraz zakres modyfikacji. Grupowanie po `txId` ujawnia wszystkie obiekty zmienione w jednej atomowej transakcji REST. Kontynuacja: Jak chronić historię `aaaModLR` przed nadpisaniem na obciążonych fabrykach? Przesyłać `audit`, `events` i `faults` przez `mgmt:oob` Syslog do niezmiennego systemu SIEM.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier zauważa w `eventRecord` zdarzenia `ep-move` co 30 sekund dla `10.103.1.50` między `Node 111` i `Node 113`, mimo że `healthInst` wynosi `100`. Co się dzieje?',
          a: 'B1-B2: Zdarzenia `ep-move` oznaczają szybkie pojawianie się tego samego adresu MAC lub IP na dwóch różnych portach leaf, zwykle z powodu duplikatu IP, błędnego teamingu NIC albo pętli L2 — jeszcze przed wyzwoleniem progu błędu. Szczegóły Senior: Dopóki `Rogue EP Control` nie odizoluje punktu końcowego, szybkie przeskoki mogą być widoczne wyłącznie w `eventRecord` i `epm`, jednocześnie zrywając połowę przepływów. Korelacja `eventRecord` z `show endpoint` wcześnie wykrywa błędy agregacji bez LACP lub pętle. Kontynuacja: Jakie mechanizmy ACI chronią przed szybkim falowaniem punktów końcowych? `Rogue Endpoint Control` oraz `MCP` (MisCabling Protocol).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtwarzanie cichej awarii i przerywanych wahań przy użyciu aaaModLR, eventRecord i healthInst',
        objectives: [
          'Wyjaśnić, dlaczego `healthInst=100` nie wyklucza odrzucania ruchu przez kontrakty.',
          'Skorelować `txId` oraz `changeSet` z `aaaModLR` ze znacznikami czasu `eventRecord`.'
        ],
        steps: [
          'Sprawdź `moquery -c healthInst -f \'health.Inst.dn*"TEN-PRODUCTION"\'` i zapisz wartości `cur` oraz `maxSev`.',
          'Pobierz 15 najnowszych rekordów `aaaModLR` i zidentyfikuj `user`, `trig`, `ind` i `changeSet` dla przykładowej zmiany.',
          'Zestaw `moquery -c eventRecord` z `moquery -c faultRecord`, odróżniając edycje administratorów od zdarzeń łączy i EP.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-ops-interface-hardware-tcam-tshoot
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-interface-hardware-tcam-tshoot',
    {
      title: 'Діагностика фізичних портів, оптики DOM/DDM, CRC/FEC, LLDP/LACP та вичерпання апаратного Policy TCAM на leaf',
      designBrief:
        'Виявляйте деградацію оптики рівня L1, розбіжності FEC, блокування LACP і вичерпання апаратного Policy TCAM на комутаторах EuroForge N9K-C93180YC-FX3 до переростання у збій застосунків.',
      overview:
        'Не кожен збій в ACI криється в політиках тенантів. Проблеми фізичного рівня — забруднені оптичні конектори на `ALPHA-LEAF-101` (`Node 111`), несумісність **25G/100G Forward Error Correction (FEC)** (`RS-FEC` проти `FC-FEC`/`off`), відхилення **DOM/DDM** або призупинення портів LACP (`suspend-individual`) — тихо руйнують лінки `EPG-DB` і `L3OUT-WAN-BGP`. На рівні ASIC у `N9K-C93180YC-FX3` надмірна кількість контрактів і широких діапазонів портів може вичерпати **Policy CAM / TCAM** (`F0479` / `F1385`), блокуючи нові `zoning-rule`.',
      keyConcepts: [
        {
          term: 'Тріаж оптики DOM/DDM та лічильників CRC/FCS',
          detail: 'Команда `show interface transceiver details` на leaf показує потужність Tx/Rx (dBm), струм лазера і температуру (`Lo-Alarm` нижче чутливості приймача). Зіставляйте просідання Rx зі `show interface eth1/10 counters errors` (`CRC`, `FCS-Err`), щоб виявити зношений SFP28/QSFP28 або брудний патчкорд.'
        },
        {
          term: 'Невідповідність 25G/100G FEC (RS-FEC проти FC-FEC проти Auto)',
          detail: 'Інтерфейси 25G SFP28 і 100G QSFP28 (`Node 115/116` `Eth1/47-48` до `WAN-RTR-01/02`) потребують однакового режиму FEC (`cl91-rs-fec`, `cl74-fc-fec` або `disable-fec`). Розбіжність FEC між ACI leaf і WAN-маршрутизатором часто залишає лінк у `down` або сипле помилки CRC навіть при ідеальному рівні оптичного сигналу.'
        },
        {
          term: 'Сусідство LLDP і стани агрегації LACP Port-Channel',
          detail: 'Для `IPG-VPC-SRV-LACP` перевіряйте кабелювання через `show lldp neighbors` і стан бандлу через `show port-channel summary` (`P` активний проти `s` призупиненого / `I` індивідуального). Порт у стані `I` під час PXE-завантаження або хибного тімінгу сервера створює ризик петель чи асиметричних втрат.'
        },
        {
          term: 'Апаратні ресурси leaf та вичерпання Policy TCAM',
          detail: 'ASIC CloudScale (`FX3`/`EX`) мають скінченні таблиці для Policy TCAM (`actrlRule` / `zoning-rule`), L2/L3 кінцевих точок і VLAN. Декартове множення (багато EPG x багато контрактів x незручні маски портів) викликає тривоги `F0479`/`F1385` (`eqptcapacityPolOTcam`) і зриває програмування нових контрактів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Апаратний конвеєр діагностики leaf від оптики до ASIC Policy CAM',
          detail:
            'Перевірка `Node 111` (`N9K-C93180YC-FX3`) знизу вгору:\n```\n  [L1 SFP28/QSFP28]  show interface transceiver details  (Tx/Rx dBm, Temp, Bias)\n          |\n  [L1/L2 Фреймінг]   show interface eth1/10 counters errors (CRC, FCS, FEC/PCS)\n          |\n  [L2 Контроль]      show lldp neighbors & show port-channel summary (LACP P/I/s)\n          |\n  [ASIC TCAM/Масштаб] show system internal policy-mgr stats / moquery eqptcapacity*\n```'
        },
        {
          title: 'Як декартове множення контрактів спалює Policy TCAM на leaf',
          detail: 'Кожен `zoning-rule` споживає комірки Policy CAM пропорційно до `(кількість consumer EPG) x (provider EPG) x (фільтри x розкладення діапазонів L4-портів)`. Застосування `vzAny` або `Preferred Group` для спільних сервісів, стиснення фільтрів на FX3 та обʼєднання діапазонів різко зменшують навантаження на `Node 111..116`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `show interface transceiver details` і `show system internal policy-mgr stats` на `Node 111..116` перед додаванням багатозвʼязних контрактів або зміною FEC у `IPG-L3OUT-WAN`. Операційний ризик: зміна режиму FEC (`cl91-rs-fec` проти `disable-fec`) на активному `IPG` миттєво розриває фізичний лінк, а ігнорування `F0479` блокує нові контракти `TEN-PRODUCTION`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо зміна `fabricHIfPol` (швидкість/FEC) у `IPG-L3OUT-WAN` зірвала підняття лінку до `WAN-RTR-01`, негайно поверніть FEC у `inherit`/`auto`. Якщо розгортання нового контракту викликало насичення TCAM `F0479`, відвʼяжіть додані `fvRsCons`/`fvRsProv` або консолідуйте фільтри перед повторним пушем.'
        }
      ],
      cliTitles: [
        'Leaf-комутатор: перевірка DOM/DDM оптики, лічильників CRC, LLDP та стану LACP',
        'APIC і Leaf: аудит утилізації Policy TCAM та апаратних масштабів zoning-rule',
        'Leaf-комутатор: локальна статистика policy-mgr і кількість правил zoning-rule на Node 111'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface eth1/10 transceiver details` показує точний рівень Rx (наприклад, `-2.8 dBm` норма проти `-18.4 dBm` аварія) і лічильники `CRC`/`FCS`; `show port-channel summary` підтверджує `(P)` активний LACP; `eqptcapacityPolUsage5min` і `policy-mgr stats` підтверджують запас Policy TCAM.',
      comparisonTable: {
        title: 'Ознаки несправностей апаратного та фізичного рівнів на leaf',
        headers: ['Підсистема', 'Основна команда Leaf/APIC', 'Ознака відмови', 'Типова першопричина'],
        rows: [
          ['Оптика (DOM/DDM)', '`show interface eth1/x transceiver details`', 'Rx нижче `-14 dBm` або `Lo-Alarm`', 'Брудний конектор, залом кабелю, деградація SFP28/QSFP28'],
          ['25G/100G FEC і кадри', '`show interface eth1/x counters errors`', 'Порт `down` або зростання `CRC`/`FCS-Err`', 'Розбіжність FEC (`RS-FEC` проти `off`) або дефектний DAC'],
          ['LACP / плече vPC', '`show port-channel summary`', 'Стан `(I)` або `(s)` замість `(P)`', 'Сервер не шле LACP або помилкова політика `IPG`'],
          ['Leaf Policy TCAM', '`moquery -c eqptcapacityPolUsage5min` / `F0479`', 'Заповнення >85% або помилка `F0467`', 'Декартове розмноження контрактів і фрагментованих фільтрів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий 25G аплінк на ALPHA-BL-105 (Node 115) Eth1/47 до WAN-RTR-01 лишається `notconnect` або флапає з CRC попри нормальне оптичне світло (-3.1 dBm)',
          causes: [
            'Рівень сигналу в нормі, але `Node 115` використовує `cl91-rs-fec`, тоді як на `WAN-RTR-01` FEC вимкнено або зафіксовано `fc-fec`.',
            'Або встановлена несертифікована оптика без коректного EEPROM/DOM на `Eth1/47`.'
          ],
          resolution: [
            'Перевірте `show interface eth1/47` і `transceiver details` на `Node 115`, а також налаштування FEC на `WAN-RTR-01`.',
            'Узгодьте режим FEC у `fabricHIfPol` для `IPG-L3OUT-WAN` із `WAN-RTR-01` і переконайтеся, що `CRC` припинили зростати.'
          ]
        },
        {
          symptom: 'Розгортання нового контракту в TEN-PRODUCTION підіймає F0479 / F0467 лише на ALPHA-LEAF-101 (Node 111), тоді як Node 113 проходить чисто',
          causes: [
            '`Node 111` обслуговує найбільше привʼязок `EPG-WEB`/`APP`/`DB` і `VMM-DOM-VMWARE`, вичерпавши локальний Policy TCAM раніше за `Node 113`.',
            'Багато контрактів мають широкі небезперервні порти й дублюють `vzFilter` без `Preferred Group` або `vzAny`.'
          ],
          resolution: [
            'Перевірте `moquery -c eqptcapacityPolUsage5min` для `Node 111` і `show system internal policy-mgr stats`.',
            'Консолідуйте спільні сервіси (`CON-SHARED-DNS-AD`) через `vzAny` або `Preferred Group`, приберіть застарілі `fvRsPathAtt` і за потреби увімкніть стиснення фільтрів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо `show interface eth1/47 transceiver details` показує чудові `-3.0 dBm` Rx на лінку 25G/100G, чому інтерфейс може лишатися в `down` або втрачати кадри?',
          a: 'B1-B2: Хороший рівень світла доводить лише цілісність волокна — розбіжності швидкості, автоузгодження чи Forward Error Correction (FEC) все одно можуть зірвати підняття лінку. Деталі Senior: На 25G SFP28 і 100G QSFP28 між `ALPHA-BL-105` і `WAN-RTR-01` несумісні режими FEC (`RS-FEC` Clause 91 проти `FC-FEC` Clause 74 чи вимкненого) зривають синхронізацію PCS або породжують масові CRC попри чистий DOM. Уточнення: Де налаштовується FEC в ACI? У Link Level Policy (`fabricHIfPol`), привʼязаній до `IPG-L3OUT-WAN`.',
          difficulty: 'Foundation'
        },
        {
          q: 'На `Node 111` команда `show port-channel summary` показує `Eth1/10(I)` замість `Eth1/10(P)`. Що означає `(I)` і чим це загрожує?',
          a: 'B1-B2: `(I)` означає «Individual» — LACP не узгодився з сервером, тому порт випав із агрегації або працює як поодинокий лінк. Деталі Senior: Коли `IPG-VPC-SRV-LACP` вимагає `LACP Active`, а підключений сервер Linux чи ESXi не шле LACP PDU (наприклад, під час PXE або хибного тімінгу), ACI переводить порт у `(I)` при вимкненому `suspend-individual` або в `(s)` suspended при увімкненому. Одне плече vPC у `(I)` поруч з іншим у `(P)` створює ризик дублювання чи асиметричної втрати кадрів. Уточнення: Коли `suspend-individual` вимикають навмисно? Лише для проєктів PXE-завантаження із подальшим підняттям LACP у ОС.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому вичерпання Policy TCAM може статися на одному leaf (`Node 111`) раніше за інші комутатори в `DC-ALPHA`?',
          a: 'B1-B2: Policy TCAM програмується індивідуально на кожному leaf лише для тих EPG та контрактів, які реально розгорнуті на цьому комутаторі. Деталі Senior: За режиму `On-Demand` або статичних привʼязок `Node 111` (із хостами `VCENTER-ALPHA-01` і `EPG-WEB`/`APP`/`DB`) завантажує набагато більше `zoning-rule`, ніж малонавантажений `Node 114`. Коли комбінація споживачів, постачальників і діапазонів портів перевищує ємність ASIC, `F0479`/`F1385` спрацьовує спершу на `Node 111`. Уточнення: Які архітектурні кроки найшвидше звільняють TCAM? `vzAny`, `Preferred Group`, обʼєднання фільтрів і видалення мертвих `fvRsPathAtt`.',
          difficulty: 'Senior'
        },
        {
          q: 'На `Node 111 Eth1/10` (`IPG-VPC-SRV-LACP`) зростають `CRC`, тоді як парний порт на `Node 112` чистий. Як безпечно стабілізувати БД ERP?',
          a: 'B1-B2: Оскільки сервер підключений через здоровий vPC, можна коректно вивести пошкоджене плече `Node 111`, щоб трафік перейшов на `Node 112` на час заміни оптики. Деталі Senior: Спершу підтвердьте на `Node 112`, що `Eth1/10` перебуває в стані `(P)` Up без помилок. Далі адміністративно переведіть `Node 111 Eth1/10` у `Out-Of-Service` (`fabricRsOosPath`) замість висмикування оптики наживо — це прибирає втрати під час очікування таймауту LACP — замініть SFP28/патчкорд, перевірте відсутність CRC і поверніть порт у роботу. Уточнення: Що, якби сервер був підключений одним кабелем до `Node 113`? Тоді ізоляція означала б повний простій і вимагала б аварійного вікна.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит оптики, агрегації LACP і запасу Policy TCAM на Node 111',
        objectives: [
          'Перевірити рівні Rx/Tx DOM/DDM, лічильники CRC та прапорці `(P)` LACP на `ALPHA-LEAF-101`.',
          'Оцінити запас Policy TCAM через `eqptcapacityPolUsage5min` і `policy-mgr stats`.'
        ],
        steps: [
          'Виконайте `show interface eth1/10 transceiver details` та `show interface eth1/10 counters errors` на `Node 111`.',
          'Перевірте `show lldp neighbors` та `show port-channel summary` для підтвердження сусідства і активного бандлу.',
          'Запитайте `moquery -c eqptcapacityPolUsage5min` на `APIC-ALPHA-01` і `show system internal policy-mgr stats` на `Node 111`.'
        ]
      }
    },
    {
      title: 'Diagnostyka portów fizycznych, optyki DOM/DDM, CRC/FEC, LLDP/LACP oraz wyczerpania Policy TCAM na leaf',
      designBrief:
        'Wykrywaj degradację optyki warstwy L1, niezgodności FEC, zawieszenia LACP oraz wyczerpanie sprzętowego Policy TCAM na przełącznikach EuroForge N9K-C93180YC-FX3 przed eskalacją awarii aplikacji.',
      overview:
        'Nie każda awaria w ACI leży w politykach dzierżawców. Usterki warstwy fizycznej — zabrudzone złącza na `ALPHA-LEAF-101` (`Node 111`), niezgodność **25G/100G Forward Error Correction (FEC)** (`RS-FEC` vs `FC-FEC`/`off`), przekroczenie progów **DOM/DDM** czy zawieszenie portów LACP (`suspend-individual`) — po cichu degradują łącza `EPG-DB` i `L3OUT-WAN-BGP`. W warstwie ASIC przełączników `N9K-C93180YC-FX3` nadmiar kontraktów i rozdrobnionych filtrów może wyczerpać **Policy CAM / TCAM** (`F0479` / `F1385`), blokując nowe wpisy `zoning-rule`.',
      keyConcepts: [
        {
          term: 'Diagnostyka optyki DOM/DDM oraz liczników CRC/FCS',
          detail: 'Polecenie `show interface transceiver details` na leafie raportuje moc Tx/Rx (dBm), prąd lasera i temperaturę (`Lo-Alarm` poniżej czułości odbiornika). Koreluj spadki Rx z `show interface eth1/10 counters errors` (`CRC`, `FCS-Err`), aby namierzyć wadliwy SFP28/QSFP28 lub zabrudzony światłowód.'
        },
        {
          term: 'Niezgodności 25G/100G FEC (RS-FEC vs FC-FEC vs Auto)',
          detail: 'Łącza 25G SFP28 i 100G QSFP28 (`Node 115/116` `Eth1/47-48` do `WAN-RTR-01/02`) wymagają zgodnego trybu FEC (`cl91-rs-fec`, `cl74-fc-fec` lub `disable-fec`). Rozbieżność FEC między leafem ACI a routerem WAN często zostawia port w stanie `down` lub generuje błędy CRC mimo prawidłowej mocy optycznej.'
        },
        {
          term: 'Sąsiedztwo LLDP oraz stany agregacji LACP Port-Channel',
          detail: 'Dla `IPG-VPC-SRV-LACP` potwierdzaj okablowanie przez `show lldp neighbors`, a stan kanału przez `show port-channel summary` (`P` aktywny vs `s` zawieszony / `I` indywidualny). Port w stanie `I` przy rozruchu PXE lub błędnym teamingu grozi pętlami lub cichą utratą ramek.'
        },
        {
          term: 'Zasoby sprzętowe leaf i wyczerpanie Policy TCAM',
          detail: 'Układy CloudScale (`FX3`/`EX`) mają skończone tablice dla Policy TCAM (`actrlRule` / `zoning-rule`), punktów końcowych L2/L3 i sieci VLAN. Eksplozja kombinacji (wiele EPG x wiele kontraktów x szerokie zakresy portów) wywołuje alarmy `F0479`/`F1385` (`eqptcapacityPolOTcam`) i blokuje nowe reguły.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sprzętowy potok diagnostyczny przełącznika leaf od optyki do ASIC Policy CAM',
          detail:
            'Inspekcja `Node 111` (`N9K-C93180YC-FX3`) od warstwy L1 do TCAM:\n```\n  [L1 SFP28/QSFP28]  show interface transceiver details  (Tx/Rx dBm, Temp, Bias)\n          |\n  [L1/L2 Ramkowanie] show interface eth1/10 counters errors (CRC, FCS, FEC/PCS)\n          |\n  [L2 Sterowanie]    show lldp neighbors & show port-channel summary (LACP P/I/s)\n          |\n  [ASIC TCAM/Skala]  show system internal policy-mgr stats / moquery eqptcapacity*\n```'
        },
        {
          title: 'Jak iloczyn kartezjański kontraktów zużywa Policy TCAM na leafie',
          detail: 'Każda reguła `zoning-rule` zajmuje wpisy Policy CAM proporcjonalnie do `(liczba EPG konsumentów) x (EPG dostawców) x (wpisy filtrów x rozwinięcie masek portów L4)`. Stosowanie `vzAny` lub `Preferred Group` dla usług wspólnych oraz kompresja filtrów na FX3 wyraźnie oszczędzają TCAM na `Node 111..116`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: sprawdź `show interface transceiver details` oraz `show system internal policy-mgr stats` na `Node 111..116` przed wdrażaniem rozległych kontraktów lub zmianą FEC w `IPG-L3OUT-WAN`. Ryzyko operacyjne: zmiana trybu FEC (`cl91-rs-fec` vs `disable-fec`) na działającym `IPG` natychmiast zrywa łącze fizyczne, a ignorowanie `F0479` blokuje nowe kontrakty `TEN-PRODUCTION`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli zmiana `fabricHIfPol` (prędkość/FEC) w `IPG-L3OUT-WAN` zerwała negocjację z `WAN-RTR-01`, natychmiast przywróć FEC do `inherit`/`auto`. Gdy wdrożenie kontraktu wysyci TCAM (`F0479`), odepnij nowo dodane powiązania `fvRsCons`/`fvRsProv` lub skonsoliduj filtry przed ponownym wdrożeniem.'
        }
      ],
      cliTitles: [
        'Przełącznik Leaf: inspekcja optyki DOM/DDM, liczników CRC, LLDP oraz stanu agregacji LACP',
        'APIC i Leaf: audyt wykorzystania Policy TCAM oraz sprzętowej skali zoning-rule',
        'Przełącznik Leaf: lokalne statystyki policy-mgr i liczba reguł zoning-rule na Node 111'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface eth1/10 transceiver details` podaje dokładną moc Rx (np. `-2.8 dBm` zdrowe vs `-18.4 dBm` alarm) oraz liczniki `CRC`/`FCS`; `show port-channel summary` potwierdza `(P)` aktywne LACP; `eqptcapacityPolUsage5min` i `policy-mgr stats` potwierdzają bezpieczny zapas Policy TCAM.',
      comparisonTable: {
        title: 'Sygnatury usterek warstwy fizycznej i sprzętowej na przełączniku leaf',
        headers: ['Podsystem', 'Podstawowe polecenie Leaf/APIC', 'Objaw awarii', 'Typowa przyczyna źródłowa'],
        rows: [
          ['Optyka (DOM/DDM)', '`show interface eth1/x transceiver details`', 'Moc Rx poniżej `-14 dBm` lub `Lo-Alarm`', 'Brudne złącze, zagięty patchcord, zużyty SFP28/QSFP28'],
          ['25G/100G FEC i ramki', '`show interface eth1/x counters errors`', 'Port `down` lub rosnące `CRC`/`FCS-Err`', 'Niezgodny FEC (`RS-FEC` vs `off`) lub wadliwy kabel DAC'],
          ['LACP / ramię vPC', '`show port-channel summary`', 'Stan `(I)` lub `(s)` zamiast `(P)`', 'Brak LACP na serwerze lub błędna polityka `IPG`'],
          ['Leaf Policy TCAM', '`moquery -c eqptcapacityPolUsage5min` / `F0479`', 'Zajętość >85% lub błąd `F0467`', 'Eksplozja kombinacji kontraktów i rozproszonych filtrów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy uplink 25G na ALPHA-BL-105 (Node 115) Eth1/47 do WAN-RTR-01 pozostaje `notconnect` lub faluje z błędami CRC mimo prawidłowego światła Rx (-3.1 dBm)',
          causes: [
            'Poziom optyczny jest dobry, lecz `Node 115` negocjuje `cl91-rs-fec`, podczas gdy `WAN-RTR-01` ma wyłączony FEC lub wymuszony `fc-fec`.',
            'Lub w `Eth1/47` włożono nieobsługiwaną wkładkę z błędnym EEPROM/DOM.'
          ],
          resolution: [
            'Sprawdź `show interface eth1/47` i `transceiver details` na `Node 115` oraz konfigurację FEC na `WAN-RTR-01`.',
            'Wyrównaj ustawienie FEC w `fabricHIfPol` dla `IPG-L3OUT-WAN` do `WAN-RTR-01` i upewnij się, że licznik `CRC` przestał rosnąć.'
          ]
        },
        {
          symptom: 'Wdrożenie nowego kontraktu w TEN-PRODUCTION wywołuje F0479 / F0467 wyłącznie na ALPHA-LEAF-101 (Node 111), podczas gdy Node 113 działa poprawnie',
          causes: [
            '`Node 111` utrzymuje najwięcej powiązań `EPG-WEB`/`APP`/`DB` i `VMM-DOM-VMWARE`, wyczerpując lokalny Policy TCAM szybciej niż `Node 113`.',
            'Liczne kontrakty stosują nieciągłe zakresy portów i powielone filtry `vzFilter` bez użycia `Preferred Group` ani `vzAny`.'
          ],
          resolution: [
            'Sprawdź `moquery -c eqptcapacityPolUsage5min` na `Node 111` oraz `show system internal policy-mgr stats`.',
            'Skonsoliduj usługi wspólne (`CON-SHARED-DNS-AD`) przez `vzAny` lub `Preferred Group`, usuń martwe `fvRsPathAtt` i włącz kompresję filtrów jeśli wspierana.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli `show interface eth1/47 transceiver details` wykazuje zdrowe `-3.0 dBm` Rx na łączu 25G/100G, dlaczego port może nadal nie wstawać lub gubić ramki?',
          a: 'B1-B2: Dobre światło potwierdza tylko ciągłość włókna; niezgodność prędkości, autonegocjacji lub Forward Error Correction (FEC) nadal potrafi zablokować łącze. Szczegóły Senior: Na portach 25G SFP28 i 100G QSFP28 między `ALPHA-BL-105` i `WAN-RTR-01` niedopasowane tryby FEC (`RS-FEC` Clause 91 vs `FC-FEC` Clause 74 vs brak) uniemożliwiają synchronizację PCS lub generują lawinę błędów CRC mimo czystego DOM. Kontynuacja: Gdzie w ACI zmienia się FEC? W polityce Link Level (`fabricHIfPol`) przypiętej do `IPG-L3OUT-WAN`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Na `Node 111` polecenie `show port-channel summary` wyświetla `Eth1/10(I)` zamiast `Eth1/10(P)`. Co oznacza `(I)` i jakie niesie ryzyko?',
          a: 'B1-B2: `(I)` oznacza „Individual” — LACP nie wynegocjował kanału z serwerem, więc port wypadł z agregacji lub działa jako pojedyncze łącze. Szczegóły Senior: Gdy `IPG-VPC-SRV-LACP` używa `LACP Active`, a serwer Linux lub host ESXi nie wysyła ramek LACP (np. przy starcie PXE lub błędnym teamingu), ACI przełącza port w `(I)` przy wyłączonym `suspend-individual` lub w `(s)` przy włączonym. Jedno ramię vPC w `(I)` przy drugim w `(P)` grozi duplikacją ramek lub asymetrycznymi czarnymi dziurami. Kontynuacja: Kiedy celowo wyłącza się `suspend-individual`? Wyłącznie tymczasowo przy architekturach rozruchu PXE.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego wyczerpanie Policy TCAM może wystąpić na jednym przełączniku leaf (`Node 111`) wcześniej niż na pozostałych w `DC-ALPHA`?',
          a: 'B1-B2: Policy TCAM jest programowany lokalnie na każdym leafie wyłącznie dla tych EPG i kontraktów, które faktycznie na nim działają. Szczegóły Senior: W modelu `On-Demand` lub przy powiązaniach statycznych `Node 111` (obsługujący hosty `VCENTER-ALPHA-01` oraz `EPG-WEB`/`APP`/`DB`) pobiera znacznie więcej reguł `zoning-rule` niż lekko obciążony `Node 114`. Gdy kombinacja konsumentów, dostawców i zakresów portów przekroczy pojemność ASIC, `F0479`/`F1385` uderza najpierw w `Node 111`. Kontynuacja: Co najszybciej odzyskuje miejsce w TCAM? Konsolidacja przez `vzAny`, `Preferred Group`, łączenie filtrów i czyszczenie starych `fvRsPathAtt`.',
          difficulty: 'Senior'
        },
        {
          q: 'Na `Node 111 Eth1/10` (`IPG-VPC-SRV-LACP`) rosną błędy `CRC`, podczas gdy drugie ramię na `Node 112` jest czyste. Jak bezpiecznie ustabilizować bazę ERP?',
          a: 'B1-B2: Ponieważ serwer ma podwójne połączenie vPC, można kontrolowanie wyłączyć wadliwe ramię `Node 111`, aby ruch przeszedł czysto na `Node 112` na czas wymiany optyki. Szczegóły Senior: Najpierw potwierdź na `Node 112`, że `Eth1/10` ma stan `(P)` Up bez błędów. Następnie przełącz `Node 111 Eth1/10` administracyjnie w `Out-Of-Service` (`fabricRsOosPath`) zamiast wyciągać światłowód na gorąco — unikając strat w oknie wygasania LACP — wymień wkładkę SFP28/kabel, sprawdź brak błędów CRC i przywróć port. Kontynuacja: Co gdyby serwer był podpięty pojedynczo do `Node 113`? Odizolowanie portu oznaczałoby twardą przerwę i wymagałoby okna serwisowego.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt optyki, kanału LACP i zapasu Policy TCAM na Node 111',
        objectives: [
          'Zweryfikować poziomy Rx/Tx DOM/DDM, liczniki CRC i flagi `(P)` LACP na `ALPHA-LEAF-101`.',
          'Zmierzyć zapas Policy TCAM przez `eqptcapacityPolUsage5min` oraz `policy-mgr stats`.'
        ],
        steps: [
          'Wykonaj `show interface eth1/10 transceiver details` oraz `show interface eth1/10 counters errors` na `Node 111`.',
          'Sprawdź `show lldp neighbors` i `show port-channel summary`, aby potwierdzić sąsiedztwo i aktywny port-channel.',
          'Odpytaj `moquery -c eqptcapacityPolUsage5min` na `APIC-ALPHA-01` oraz `show system internal policy-mgr stats` na `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-ops-endpoint-policy-routing-triage
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-endpoint-policy-routing-triage',
    {
      title: 'Структурований багаторівневий тріаж інцидентів (Physical -> EP -> контракт zoning-rule -> L3Out RIB/FIB)',
      designBrief:
        'Виконуйте детерміновану 4-рівневу діагностику проходження пакета через вхідні leaf, spine, border leaf і WAN-RTR-01 у EuroForge для швидкої локалізації тихих втрат трафіку.',
      overview:
        'Коли команда застосунків повідомляє «ERP DB не досягає зовнішнього білінгу через `L3OUT-WAN-BGP`», хаотичні перевірки забирають години. Старші інженери ACI дотримуються суворого **4-рівневого packet-walk**: **(1) Фізика та інкапсуляція** (`show interface`, `show vlan extended` на `Node 111`), **(2) Кінцеві точки та COOP** (`show endpoint` на leaf + `show coop internal info repo ep` на `ALPHA-SPINE-101`), **(3) Політика контрактів у TCAM** (`show zoning-rule scope <vrf-vnid>` за `pcTag`/`sclass`) і **(4) Маршрутизація L3Out RIB/FIB та зовнішній піринг** (`show ip route vrf`, `show bgp` на `ALPHA-BL-105` і `WAN-RTR-01`).',
      keyConcepts: [
        {
          term: 'Рівень 1 і 2: вхідна класифікація та інкапсуляція (show vlan extended)',
          detail: 'Переконайтеся, що вхідний порт leaf піднятий без помилок і відображає `vlan-103` на `BD-DB-103` та `EPG-DB` у `show vlan extended`. Без активної привʼязки `fvRsPathAtt` або VMM вхідні кадри відкидаються одразу на порту.'
        },
        {
          term: 'Рівень 2/3: локальна таблиця EPM на leaf проти каталогу COOP на Spine',
          detail: 'На вхідному `Node 111` перевірте `show endpoint ip 10.103.1.40` на наявність локального прапорця (`L`), інкапсуляції та `sclass` (`pcTag`). Для віддалених вузлів зʼясуйте, чи знає `Node 111` віддалений (`R`) TEP, або перевірте запис у `ALPHA-SPINE-101` через `show coop internal info repo ep`.'
        },
        {
          term: 'Рівень 3/4 політик: зіставлення sclass / pcTag із правилом zoning-rule',
          detail: 'Кожен EPG і External EPG (`EXTEPG-CORP-WAN`) отримує `pcTag` (`sclass`) у межах VRF. На leaf команда `show zoning-rule scope <vrf-vnid>` показує точний апаратний `permit` чи `implicit deny` між `src-epg`, `dst-epg` і `filter` ID (`show zoning-filter`).'
        },
        {
          term: 'Рівень 3 зовнішній: Border Leaf RIB/FIB проти WAN-RTR-01',
          detail: 'Для потоку через `L3OUT-WAN-BGP` на `ALPHA-BL-105` (`Node 115`) перевірте три умови: (a) `WAN-RTR-01` анонсує префікс у `VRF-PROD`, (b) підмережа `BD-ERP-104` має прапорець `public` і привʼязку до `L3OUT-WAN-BGP`, та (c) `EXTEPG-CORP-WAN` класифікує зовнішній префікс (`l3extSubnet`) для призначення `pcTag`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотирирівнева траса пакета EuroForge через Leaf, Spine і WAN Router',
          detail:
            'Детермінований маршрут тріажу (`EPG-ERP-MFG` на `Node 111` <-> `WAN-RTR-01` через `Node 115`):\n```\n[1. Фізика/Encap @ Node 111]   show interface eth1/10 ; show vlan extended\n           |\n[2. EP/COOP @ Leaf/Spine]      Node 111: show endpoint ip 10.104.1.20\n           |                   Spine 101: show coop internal info repo ep key 10.104.1.20\n[3. TCAM контракту @ Leaf]    show vrf TEN-PRODUCTION:VRF-PROD -> show zoning-rule scope 2818049\n           |\n[4. L3Out RIB/FIB @ BL/WAN]    Node 115: show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD\n                               WAN-RTR-01: show bgp ipv4 unicast summary ; show ip route\n```'
        },
        {
          title: 'Три тихі пастки L3Out (`public` підмережа, звʼязок BD->L3Out, префікс ExtEPG)',
          detail: 'BGP на L3Out може бути `Established`, а трафік — повністю стояти, якщо бракує однієї з трьох деталей: (1) підмережа `BD-ERP-104` не позначена `Advertised Externally` (`public`), (2) `BD-ERP-104` не має `fvRsBDToOut` на `L3OUT-WAN-BGP`, або (3) `EXTEPG-CORP-WAN` не містить `172.16.0.0/12` у `External Subnets for External EPG`, через що пакети отримують хибний `pcTag`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди виконуйте лише читальні перевірки `show endpoint`, `show zoning-rule`, `show coop` і `show ip route` на точних вузлах до зміни контрактів чи префіксів `EXTEPG`. Операційний ризик: додавання `0.0.0.0/0` із класифікацією безпеки в `EXTEPG` без аудиту перекриття з конкретними `l3extSubnet` може непомітно перекласифікувати трафік корпоративного WAN під інший `pcTag`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо додавання `l3extSubnet` або зміна `fvRsBDToOut` на `BD-ERP-104` порушили наявний обмін через `L3OUT-WAN-BGP`, негайно видаліть доданий обʼєкт через GUI/REST APIC і перевірте повернення базової кількості маршрутів у `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` та `WAN-RTR-01`.'
        }
      ],
      cliTitles: [
        'Leaf-комутатор (Node 111): перевірка інкапсуляції L1/L2, вивчення endpoint і TCAM zoning-rule',
        'Spine-комутатор (ALPHA-SPINE-101): перевірка запису в репозиторії COOP',
        'Border Leaf (Node 115) і зовнішній WAN-маршрутизатор (WAN-RTR-01): звірка L3Out RIB/BGP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на `Node 111` `show vlan extended` мапить `vlan-104` на `BD-ERP-104`, `show endpoint` показує `10.104.1.20` із прапорцем `L` і `sclass`, а `show zoning-rule` показує `permit`; на `ALPHA-SPINE-101` COOP вказує на TEP `Node 111`; на `Node 115` і `WAN-RTR-01` обидві таблиці підтверджують обмін `10.104.1.0/24` і `172.16.0.0/12`.',
      comparisonTable: {
        title: 'Чотирирівнева матриця діагностики проходження пакета в ACI',
        headers: ['Рівень тріажу', 'Роль пристрою', 'Головна команда перевірки', 'Ознака відкидання пакета'],
        rows: [
          ['1. Фізика й Encap', 'Вхідний Leaf (`Node 111`)', '`show interface` / `show vlan extended`', 'Порт down, CRC або відсутній `vlan-104` на leaf'],
          ['2. Endpoint і COOP', 'Вхідний Leaf + Spine (`101`)', '`show endpoint` / `show coop internal info repo ep`', 'Невивчений EP (`0` записів) або застарілий TEP у COOP'],
          ['3. Контракт TCAM', 'Вхідний / Border Leaf', '`show zoning-rule scope <vnid>` / `show zoning-filter`', 'Відсутнє правило `permit` для `(srcPcTag, dstPcTag, filter)`'],
          ['4. L3Out RIB і FIB', 'Border Leaf (`115`) + `WAN-RTR-01`', '`show ip route vrf` / `show bgp ipv4 unicast`', 'Немає `public` експорту BD, `fvRsBDToOut` або впав BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'WAN-RTR-01 показує BGP Established з ALPHA-BL-105 і 172.16.10.0/24 є в VRF-PROD на Node 115, але трафік EPG-ERP-MFG (10.104.1.20) до 172.16.10.5 не йде',
          causes: [
            'Підмережа `BD-ERP-104` (`10.104.1.1/24`) залишилася `private` замість `public` або `BD-ERP-104` не привʼязана до `L3OUT-WAN-BGP` (`fvRsBDToOut`), тому `WAN-RTR-01` не знає маршруту до `10.104.1.0/24`.',
            'Або в `EXTEPG-CORP-WAN` відсутній префікс `172.16.0.0/12`, через що `zoning-rule` дропає трафік у TCAM.'
          ],
          resolution: [
            'Перевірте `show bgp ipv4 unicast` на `WAN-RTR-01` на наявність `10.104.1.0/24`; якщо немає, увімкніть `public` на `BD-ERP-104` і привʼяжіть `fvRsBDToOut -> L3OUT-WAN-BGP`.',
            'Перевірте `show zoning-rule scope 2818049` на `Node 111` і `Node 115`, щоб підтвердити `permit` між `EXTEPG-CORP-WAN` і `EPG-ERP-MFG`.'
          ]
        },
        {
          symptom: 'Хост 10.101.1.10 (EPG-WEB) на Node 113 не може звʼязатися з 10.102.1.20 (EPG-APP) на Node 111 попри наявний permit у zoning-rule',
          causes: [
            '`10.102.1.20` не надсилав ARP/трафік або в `BD-APP-102` вимкнено `unicast routing` / неправильний `limitIpLearnToSubnet`, тому `10.102.1.20` відсутній у COOP на `ALPHA-SPINE-101`.',
            'Або статична привʼязка `EPG-APP` на `Node 111` веде на невірний порт.'
          ],
          resolution: [
            'Виконайте `show endpoint ip 10.102.1.20` на `Node 111` та `show coop internal info repo ep key 10.102.1.20` на `ALPHA-SPINE-101`.',
            'Ініціюйте ARP/GARP із `10.102.1.20` (перевіривши `unicastRoute=yes` на `BD-APP-102`), щоб `Node 111` вивчив хост і опублікував його в COOP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які чотири впорядковані рівні ви перевіряєте, коли кінцева точка ACI не досягає зовнішнього IP через `L3OUT-WAN-BGP`?',
          a: 'B1-B2: Перевіряйте (1) фізичний порт і VLAN-інкапсуляцію, (2) вивчення кінцевої точки та COOP на Spine, (3) контрактний TCAM `zoning-rule` на leaf і (4) таблиці маршрутизації Border Leaf та WAN-маршрутизатора. Деталі Senior: На `Node 111` `show interface` і `show vlan extended` підтверджують вхід у `EPG-ERP-MFG`. `show endpoint` і `show coop internal info repo ep` на `ALPHA-SPINE-101` доводять актуальність локації. `show zoning-rule scope <vnid>` перевіряє `permit` між `pcTag` `EPG-ERP-MFG` і `EXTEPG-CORP-WAN`. Насамкінець `Node 115` і `WAN-RTR-01` підтверджують взаємний обмін маршрутами BGP. Уточнення: Який рівень ламається найтихіше? Пропуск `fvRsBDToOut` або `l3extSubnet` в `EXTEPG`, бо BGP при цьому залишається `Established`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `show endpoint` на `Node 111` може не показувати віддалених (`R`) записів для активного сервера на `Node 113`, але трафік при цьому працює?',
          a: 'B1-B2: У ACI leaf кешують віддалені кінцеві точки (`R`) лише коли обмінюються з ними трафіком; без локального кешу трафік іде через проксі COOP на Spine. Деталі Senior: Коли `Node 111` відправляє пакет до `10.102.1.20` без локального `R`-запису, він інкапсулює кадр на Anycast Spine Proxy TEP (`ALPHA-SPINE-101/102`), який робить пошук у COOP і перенаправляє пакет на `Node 113`. Зворотні пакети на `Node 111` створюють кешований запис `R` (якщо не вимкнено dataplane learning). Уточнення: Що буде, якщо `10.102.1.20` відсутній і в COOP? При `unk-ucast: proxy` Spine відкине кадр (або запустить ARP-gleaning для локальної підмережі).',
          difficulty: 'Intermediate'
        },
        {
          q: 'На `Node 115` `show zoning-rule` містить `permit` для `CON-WAN-TO-WEB`, але зовнішні користувачі з `172.16.10.5` не доходять до `10.101.1.10`. Які три обʼєкти L3Out слід перевірити?',
          a: 'B1-B2: Перевірте, чи підмережа BD позначена як `public`, чи привʼязаний BD до `L3OUT-WAN-BGP`, і чи додана `172.16.0.0/12` в `EXTEPG-CORP-WAN`. Деталі Senior: По-перше, `fvSubnet` `10.101.1.1/24` у `BD-WEB-101` повинен мати `scope="public"` (`Advertised Externally`). По-друге, `BD-WEB-101` потребує `fvRsBDToOut -> L3OUT-WAN-BGP`. По-третє, `EXTEPG-CORP-WAN` повинен класифікувати `172.16.0.0/12` із прапорцем `External Subnets for External EPG` для призначення `pcTag`. Уточнення: Яка команда на `WAN-RTR-01` одразу перевіряє перші два пункти? `show bgp ipv4 unicast` або `show ip route 10.101.1.0 255.255.255.0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час переривчастого збою контракту потрібно перевіряти `show zoning-rule` І на вхідному leaf (`Node 111`), І на вихідному/border leaf (`Node 115`)?',
          a: 'B1-B2: Застосування політики відбувається або на вхідному, або на вихідному leaf залежно від того, чи відомі там обидва `pcTag`. Деталі Senior: Якщо вхідний leaf (`Node 111`) уже закешував `pcTag` призначення (або класифікував L3Out префікс), правило `zoning-rule` спрацьовує на вході. Якщо ж `Node 111` не знає `pcTag` отримувача і шле пакет через Spine Proxy, перевірка TCAM переноситься на вихідний leaf (`Node 115` чи `Node 113`). Перегляд лише одного комутатора може приховати несинхронізоване або `On-Demand` правило на парному вузлі. Уточнення: Як точно довести влучання в `permit` чи `deny` на апаратному рівні? Лічильники влучень `zoning-rule`, Atomic Counters або ELAM (`vsh_lc`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поетапний 4-рівневий packet-walk між EPG-ERP-MFG (Node 111) і WAN-RTR-01',
        objectives: [
          'Простежити шлях пакета від інкапсуляції на порту leaf через COOP і TCAM `zoning-rule` до таблиці BGP на `ALPHA-BL-105`.',
          'Відрізнити відмову TCAM контракту від пропущеного експорту `BD` `public` чи `l3extSubnet`.'
        ],
        steps: [
          'На `Node 111` перевірте `show vlan extended`, `show endpoint ip 10.104.1.20` та `show zoning-rule scope 2818049`.',
          'На `ALPHA-SPINE-101` виконайте `show coop internal info repo ep key 10.104.1.20` для звірки TEP.',
          'На `Node 115` і `WAN-RTR-01` порівняйте `show bgp ipv4 unicast` для підтвердження двостороннього обміну `10.104.1.0/24` <-> `172.16.0.0/12`.'
        ]
      }
    },
    {
      title: 'Ustrukturyzowany wielowarstwowy triaż incydentów (Physical -> EP -> kontrakt zoning-rule -> L3Out RIB/FIB)',
      designBrief:
        'Przeprowadzaj deterministyczną 4-warstwową analizę przejścia pakietu przez wejściowe leaf, spine, border leaf oraz WAN-RTR-01 w EuroForge w celu błyskawicznej lokalizacji cichych strat ruchu.',
      overview:
        'Gdy zespół aplikacyjny zgłasza „ERP DB nie sięga zewnętrznego billingu przez `L3OUT-WAN-BGP`”, chaotyczne strzelanie marnuje godziny. Starsi inżynierowie ACI realizują ścisły **4-warstwowy packet-walk**: **(1) Fizyka i enkapsulacja** (`show interface`, `show vlan extended` na `Node 111`), **(2) Nauka EP i COOP** (`show endpoint` na leaf + `show coop internal info repo ep` na `ALPHA-SPINE-101`), **(3) Polityka kontraktów w TCAM** (`show zoning-rule scope <vrf-vnid>` po `pcTag`/`sclass`) oraz **(4) L3Out RIB/FIB i BGP** (`show ip route vrf`, `show bgp` na `ALPHA-BL-105` i `WAN-RTR-01`).',
      keyConcepts: [
        {
          term: 'Warstwa 1 i 2: klasyfikacja wejściowa i enkapsulacja (show vlan extended)',
          detail: 'Potwierdź, że port wejściowy leaf jest `up` bez błędów oraz mapuje `vlan-103` na `BD-DB-103` i `EPG-DB` w `show vlan extended`. Bez aktywnego powiązania `fvRsPathAtt` lub VMM ramki są po cichu zrzucane już na porcie.'
        },
        {
          term: 'Warstwa 2/3: lokalna tablica EPM na leaf vs katalog COOP na Spine',
          detail: 'Na wejściowym `Node 111` sprawdź `show endpoint ip 10.103.1.40` pod kątem flagi lokalnej (`L`), enkapsulacji i `sclass` (`pcTag`). Dla odległych hostów zweryfikuj pamięć zdalną (`R`) lub wpis na `ALPHA-SPINE-101` poprzez `show coop internal info repo ep`.'
        },
        {
          term: 'Warstwa 3/4 polityk: mapowanie sclass / pcTag na regułę zoning-rule',
          detail: 'Każde EPG i External EPG (`EXTEPG-CORP-WAN`) otrzymuje `pcTag` (`sclass`) w ramach VRF. Na leafie `show zoning-rule scope <vrf-vnid>` ujawnia sprzętowy `permit` lub `implicit deny` między `src-epg`, `dst-epg` i `filter` ID (`show zoning-filter`).'
        },
        {
          term: 'Warstwa 3 zewnętrzna: Border Leaf RIB/FIB vs WAN-RTR-01',
          detail: 'Dla ruchu przez `L3OUT-WAN-BGP` na `ALPHA-BL-105` (`Node 115`) zweryfikuj trzy warunki: (a) `WAN-RTR-01` rozgłasza prefiks do `VRF-PROD`, (b) podsieć `BD-ERP-104` ma flagę `public` i dowiązanie do `L3OUT-WAN-BGP`, oraz (c) `EXTEPG-CORP-WAN` klasyfikuje zdalny prefiks (`l3extSubnet`), nadając `pcTag`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Czterowarstwowa ścieżka pakietu EuroForge przez Leaf, Spine i WAN Router',
          detail:
            'Deterministyczny triaż (`EPG-ERP-MFG` na `Node 111` <-> `WAN-RTR-01` przez `Node 115`):\n```\n[1. Fizyka/Encap @ Node 111]  show interface eth1/10 ; show vlan extended\n           |\n[2. EP/COOP @ Leaf/Spine]      Node 111: show endpoint ip 10.104.1.20\n           |                   Spine 101: show coop internal info repo ep key 10.104.1.20\n[3. TCAM kontraktu @ Leaf]     show vrf TEN-PRODUCTION:VRF-PROD -> show zoning-rule scope 2818049\n           |\n[4. L3Out RIB/FIB @ BL/WAN]    Node 115: show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD\n                               WAN-RTR-01: show bgp ipv4 unicast summary ; show ip route\n```'
        },
        {
          title: 'Trzy ciche pułapki L3Out (podsieć `public`, łącze BD->L3Out, prefiks ExtEPG)',
          detail: 'L3Out może pokazywać BGP `Established` przy zerowym ruchu, jeśli brakuje jednego z trzech elementów: (1) podsieć `BD-ERP-104` nie ma flagi `Advertised Externally` (`public`), (2) `BD-ERP-104` nie ma `fvRsBDToOut` do `L3OUT-WAN-BGP`, lub (3) `EXTEPG-CORP-WAN` nie zawiera `172.16.0.0/12` w `External Subnets for External EPG`, przez co pakiety dostają błędny `pcTag`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze wykonuj najpierw wyłącznie odczytowe sprawdzenia `show endpoint`, `show zoning-rule`, `show coop` i `show ip route` na właściwych węzłach przed zmianą kontraktów lub prefiksów `EXTEPG`. Ryzyko operacyjne: dodanie `0.0.0.0/0` z klasyfikacją bezpieczeństwa w `EXTEPG` bez audytu nakładania na dokładniejsze `l3extSubnet` może niepostrzeżenie przeklasyfikować ruch WAN pod niewłaściwy `pcTag`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli dodanie `l3extSubnet` lub edycja `fvRsBDToOut` na `BD-ERP-104` zakłóci istniejące przepływy `L3OUT-WAN-BGP`, natychmiast usuń dodany obiekt przez GUI/REST APIC i zweryfikuj powrót bazowej liczby tras w `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` i `WAN-RTR-01`.'
        }
      ],
      cliTitles: [
        'Przełącznik Leaf (Node 111): weryfikacja enkapsulacji L1/L2, nauki endpointów i reguł TCAM zoning-rule',
        'Przełącznik Spine (ALPHA-SPINE-101): weryfikacja wpisu w repozytorium COOP',
        'Border Leaf (Node 115) i zewnętrzny router WAN (WAN-RTR-01): porównanie L3Out RIB/BGP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na `Node 111` `show vlan extended` mapuje `vlan-104` na `BD-ERP-104`, `show endpoint` pokazuje `10.104.1.20` z flagą `L` i `sclass`, a `show zoning-rule` wyświetla `permit`; na `ALPHA-SPINE-101` COOP wskazuje TEP `Node 111`; na `Node 115` i `WAN-RTR-01` obie tablice potwierdzają wymianę `10.104.1.0/24` i `172.16.0.0/12`.',
      comparisonTable: {
        title: 'Czterowarstwowa matryca diagnozy przejścia pakietu w ACI',
        headers: ['Warstwa triażu', 'Rola urządzenia', 'Główne polecenie weryfikacji', 'Objaw odrzucenia pakietu'],
        rows: [
          ['1. Fizyka i Encap', 'Wejściowy Leaf (`Node 111`)', '`show interface` / `show vlan extended`', 'Port down, błędy CRC lub brak `vlan-104` na leafie'],
          ['2. Endpoint i COOP', 'Wejściowy Leaf + Spine (`101`)', '`show endpoint` / `show coop internal info repo ep`', 'Brak nauki EP (`0` wpisów) lub nieaktualny TEP w COOP'],
          ['3. Kontrakt TCAM', 'Wejściowy / Border Leaf', '`show zoning-rule scope <vnid>` / `show zoning-filter`', 'Brak reguły `permit` dla `(srcPcTag, dstPcTag, filter)`'],
          ['4. L3Out RIB i FIB', 'Border Leaf (`115`) + `WAN-RTR-01`', '`show ip route vrf` / `show bgp ipv4 unicast`', 'Brak eksportu `public` BD, `fvRsBDToOut` lub zerwany BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'WAN-RTR-01 raportuje BGP Established z ALPHA-BL-105 i 172.16.10.0/24 jest w VRF-PROD na Node 115, ale ruch z EPG-ERP-MFG (10.104.1.20) do 172.16.10.5 nie przechodzi',
          causes: [
            'Podsieć `BD-ERP-104` (`10.104.1.1/24`) pozostała jako `private` zamiast `public` albo `BD-ERP-104` nie ma dowiązania `fvRsBDToOut` do `L3OUT-WAN-BGP`, więc `WAN-RTR-01` nie zna `10.104.1.0/24`.',
            'Albo w `EXTEPG-CORP-WAN` brakuje prefiksu `172.16.0.0/12`, co powoduje zrzucanie ruchu przez `zoning-rule`.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast` na `WAN-RTR-01` pod kątem `10.104.1.0/24`; jeśli jej brak, włącz `public` na `BD-ERP-104` i przypnij `fvRsBDToOut -> L3OUT-WAN-BGP`.',
            'Sprawdź `show zoning-rule scope 2818049` na `Node 111` i `Node 115`, potwierdzając regułę `permit` między `EXTEPG-CORP-WAN` a `EPG-ERP-MFG`.'
          ]
        },
        {
          symptom: 'Host 10.101.1.10 (EPG-WEB) na Node 113 nie osiąga 10.102.1.20 (EPG-APP) na Node 111 mimo obecności reguły permit w zoning-rule',
          causes: [
            '`10.102.1.20` nie wysyłał ARP/ruchu albo `BD-APP-102` ma wyłączone `unicast routing` / błędny `limitIpLearnToSubnet`, przez co `10.102.1.20` brak w COOP na `ALPHA-SPINE-101`.',
            'Albo statyczne powiązanie `EPG-APP` na `Node 111` wskazuje na niewłaściwy port.'
          ],
          resolution: [
            'Wykonaj `show endpoint ip 10.102.1.20` na `Node 111` oraz `show coop internal info repo ep key 10.102.1.20` na `ALPHA-SPINE-101`.',
            'Wywołaj ARP/GARP z `10.102.1.20` (potwierdziwszy `unicastRoute=yes` w `BD-APP-102`), aby `Node 111` nauczył się hosta i wysłał go do COOP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie cztery kolejne warstwy sprawdzasz, gdy punkt końcowy ACI nie może połączyć się z zewnętrznym IP przez `L3OUT-WAN-BGP`?',
          a: 'B1-B2: Sprawdź (1) port fizyczny i enkapsulację VLAN, (2) naukę endpointu oraz bazę COOP na Spine, (3) sprzętowy TCAM `zoning-rule` na leafie i (4) tablice trasowania Border Leaf oraz routera WAN. Szczegóły Senior: Na `Node 111` `show interface` i `show vlan extended` potwierdzają klasyfikację do `EPG-ERP-MFG`. `show endpoint` i `show coop internal info repo ep` na `ALPHA-SPINE-101` dowodzą znajomości lokalizacji. `show zoning-rule scope <vnid>` weryfikuje `permit` między `pcTag` `EPG-ERP-MFG` a `EXTEPG-CORP-WAN`. Na koniec `Node 115` i `WAN-RTR-01` potwierdzają dwustronną wymianę tras BGP. Kontynuacja: Która warstwa zawodzi najciszej? Brak `fvRsBDToOut` lub `l3extSubnet` w `EXTEPG`, bo BGP nadal pozostaje `Established`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `show endpoint` na `Node 111` może nie pokazywać zdalnych (`R`) wpisów dla aktywnego serwera na `Node 113`, podczas gdy ruch działa?',
          a: 'B1-B2: W ACI przełączniki leaf buforują zdalne endpointy (`R`) tylko podczas aktywnej komunikacji; bez lokalnego wpisu ruch idzie przez proxy COOP na Spine. Szczegóły Senior: Gdy `Node 111` kieruje pakiet do `10.102.1.20` bez lokalnego `R`, enkapsuluje go do Anycast Spine Proxy TEP (`ALPHA-SPINE-101/102`), który odpytuje COOP i przekazuje pakiet na `Node 113`. Ruch powrotny tworzy lokalny wpis `R` na `Node 111` (o ile nie wyłączono dataplane learning). Kontynuacja: Co się stanie, jeśli `10.102.1.20` brakuje także w COOP? Przy `unk-ucast: proxy` Spine zrzuci ramkę (lub wyzwoli ARP-gleaning w lokalnej podsieci).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Na `Node 115` polecenie `show zoning-rule` wyświetla `permit` dla `CON-WAN-TO-WEB`, lecz klienci z `172.16.10.5` nie docierają do `10.101.1.10`. Jakie trzy obiekty L3Out musisz sprawdzić?',
          a: 'B1-B2: Zweryfikuj, czy podsieć BD ma zakres `public`, czy BD jest podpięty do `L3OUT-WAN-BGP`, oraz czy `172.16.0.0/12` wpisano w `EXTEPG-CORP-WAN`. Szczegóły Senior: Po pierwsze `fvSubnet` `10.101.1.1/24` w `BD-WEB-101` musi mieć `scope="public"` (`Advertised Externally`). Po drugie `BD-WEB-101` potrzebuje `fvRsBDToOut -> L3OUT-WAN-BGP`. Po trzecie `EXTEPG-CORP-WAN` musi mieć `172.16.0.0/12` z flagą `External Subnets for External EPG` dla przypisania `pcTag`. Kontynuacja: Jakie polecenie na `WAN-RTR-01` natychmiast sprawdza dwa pierwsze punkty? `show bgp ipv4 unicast` lub `show ip route 10.101.1.0 255.255.255.0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przy niestabilności kontraktu musisz sprawdzać `show zoning-rule` ZARÓWNO na leafie wejściowym (`Node 111`), jak i na wyjściowym/border leafie (`Node 115`)?',
          a: 'B1-B2: Egzekwowanie polityki zachodzi na leafie wejściowym lub wyjściowym w zależności od tego, gdzie znane są oba `pcTag`. Szczegóły Senior: Gdy wejściowy leaf (`Node 111`) ma już w pamięci `pcTag` celu (lub klasyfikuje prefiks L3Out), egzekwuje `zoning-rule` przy wejściu. Jeśli jednak `Node 111` nie zna `pcTag` celu i kieruje pakiet przez Spine Proxy, sprawdzenie TCAM spada na wyjściowy leaf (`Node 115` lub `Node 113`). Inspekcja tylko jednego przełącznika może przeoczyć opóźnione reguły `On-Demand` na drugim końcu. Kontynuacja: Jak ostatecznie potwierdzić trafienia `permit` vs `deny` w sprzęcie? Liczniki trafień `zoning-rule`, Atomic Counters lub ELAM (`vsh_lc`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: 4-warstwowy packet-walk między EPG-ERP-MFG (Node 111) i WAN-RTR-01',
        objectives: [
          'Prześledzić drogę pakietu od enkapsulacji portu leaf przez COOP i TCAM `zoning-rule` po tablicę BGP na `ALPHA-BL-105`.',
          'Odróżnić blokadę TCAM kontraktu od brakującego eksportu `BD` `public` lub `l3extSubnet`.'
        ],
        steps: [
          'Na `Node 111` sprawdź `show vlan extended`, `show endpoint ip 10.104.1.20` oraz `show zoning-rule scope 2818049`.',
          'Na `ALPHA-SPINE-101` wykonaj `show coop internal info repo ep key 10.104.1.20`, aby potwierdzić TEP.',
          'Na `Node 115` i `WAN-RTR-01` porównaj `show bgp ipv4 unicast` w celu weryfikacji wymiany `10.104.1.0/24` <-> `172.16.0.0/12`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-ops-fabric-discovery-apic-connectivity
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-fabric-discovery-apic-connectivity',
    {
      title: 'Збої виявлення фабрики (розбіжність Infra VLAN 3967, вимкнений LLDP, вичерпання пулу DHCP, розходження кластера APIC)',
      designBrief:
        'Усувайте затримки початкового розгортання та заміни leaf за RMA, спричинені конфліктами Infra VLAN 3967, обривом LLDP, нестачею TEP DHCP або розходженням кластера APIC.',
      overview:
        'Виявлення фабрики ACI спирається на чіткий ланцюжок: **APIC-ALPHA-01** передає **Infra VLAN (`3967`)** і дані шасі через **LLDP** до початкового leaf `ALPHA-LEAF-101` (`Node 111`), отримує TEP-адреси з **`10.0.0.0/16`**, послідовно реєструє комутатори (`Node 111 -> Spines 101/102 -> Leaves 112..116`) та обʼєднує 3-вузловий кластер APIC. Якщо розширення Pod або RMA-вузол застрягає на етапі реєстрації, причина зазвичай криється в одному з чотирьох збоїв: **невідповідності Infra VLAN `3967`**, **вимкненому LLDP**, **вичерпанні пулу TEP DHCP** або **розходженні кластера APIC**.',
      keyConcepts: [
        {
          term: 'Розбіжність Infra VLAN 3967 (APIC CIMC/VIC проти Leaf і зовнішніх транків)',
          detail: 'Усі контролери (`APIC-ALPHA-01/02/03`) і комутатори повинні використовувати однаковий незмінний **Infra VLAN (`3967`)**. Помилковий тег на карті VIC чи потрапляння `vlan 3967` у зовнішній транк Catalyst/Nexus блокує трафік керування або заносить сторонні BPDU в інфраструктуру фабрики.'
        },
        {
          term: 'Залежність від LLDP під час початкового завантаження',
          detail: 'Для обміну назвою фабрики та Infra VLAN до появи IP-звʼязності ACI використовує пропрієтарні LLDP TLV. Вимкнений LLDP або підключення APIC через проміжний L2-комутатор (який поглинає LLDP) повністю зриває виявлення `fabricNode`.'
        },
        {
          term: 'Вичерпання пулу TEP DHCP (`10.0.0.0/16`) та зупинка dhcpd',
          detail: 'Внутрішній `dhcpd` на APIC роздає TEP-адреси з `10.0.0.0/16` для spine, leaf і VTEP/AVE. Занадто малий пул (`/24` замість `/16`), завислі оренди після серійних RMA або хибний Pod ID залишають вузол у стані `discovering` без робочого TEP у `acidiag fnvread`.'
        },
        {
          term: 'Розходження кластера APIC при приєднанні вузлів 2 і 3',
          detail: 'APIC-02 і APIC-03 приєднуються до APIC-01 через **мережу TEP**, а не через OOB `10.250.0.0/24`. Якщо `APIC-ALPHA-02` увімкнений у ще незареєстрований leaf або має інший `Fabric Name` / `Infra VLAN` / `Cluster Size`, він утворює окремий ізольований кластер (`clusterSize: 1`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Точки відмови виявлення фабрики ACI (ізоляція крок за кроком)',
          detail:
            'Де обривається завантаження та RMA в `DC-ALPHA`:\n```\n[APIC-ALPHA-01] ==(bond0 / VLAN 3967 + LLDP)==> [Seed Leaf Node 111]\n   X Збій 1: хибний Infra VLAN у CIMC/LOM        X Збій 2: LLDP вимкнений або проміжний світч\n   X Збій 3: вичерпаний пул TEP у dhcpd            |\n                                            (Аплінки фабрики)\n                                                   v\n[APIC-ALPHA-02] <===(TEP 10.0.0.0/16)=== [ALPHA-SPINE-101/102] ===> [Node 112..116]\n   X Збій 4: розбіжність Cluster Size / Fabric Name -> Split Cluster Divergence!\n```'
        },
        {
          title: 'Заміна leaf за RMA та перевʼязка серійного номера (`fabricNodeIdentP`)',
          detail: 'Під час заміни зламаного `Node 114` ACI привʼязує ідентичність вузла до **серійного номера** в `fabricNodeIdentP`. Доки старий серійний номер не знято або не замінено в Fabric Membership, нове шасі зʼявляється як незареєстрований кандидат.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед монтажем `APIC-ALPHA-02/03` чи розширенням `Pod 2` перевірте збіг `Infra VLAN 3967`, `Pod ID`, `Fabric Name` і `Cluster Size=3` із маніфестом `DC-ALPHA`. Операційний ризик: змінити `Infra VLAN` або `TEP Pool` після запуску фабрики **неможливо без повного скидання (`setup-clean-config`)**, а подача зовнішнього транку з `vlan 3967` на порт leaf руйнує площину керування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо новий `APIC-ALPHA-02` завантажився з хибним `Infra VLAN` чи `Cluster Size` і відокремився, негайно відʼєднайте його фабричні лінки, очистіть лише проблемний контролер (`acidiag touch clean` + перезавантаження через CIMC), введіть точні параметри `DC-ALPHA` і підтвердьте входження до `clusterSize=3` через `acidiag avread`.'
        }
      ],
      cliTitles: [
        'Контролер APIC: перевірка Fabric Node Vector (fnvread), зареєстрованих вузлів і кандидатів',
        'Початковий Leaf (Node 111): перевірка сусідства LLDP з APIC, Infra VLAN і локального TEP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` показує всі вузли `101..102` і `111..116` у стані `active` з адресами `10.0.0.x`; `dhcpClient` підтверджує дійсні оренди з `10.0.0.0/16`; `Node 111` бачить `APIC-ALPHA-01` у `show lldp neighbors` і піднятий TEP у `show ip interface vrf overlay-1`.',
      comparisonTable: {
        title: 'Сценарії збоїв виявлення фабрики ACI та матриця перевірки',
        headers: ['Режим відмови', 'Точний симптом', 'Команда діагностики', 'Шлях усунення'],
        rows: [
          ['Розбіжність Infra VLAN `3967`', '`fnvread` порожній; leaf не отримує TEP', '`show lldp neighbors` / CIMC VIC', 'Узгодити `Infra VLAN` (`3967`); очистити розбіжний APIC'],
          ['Вимкнений LLDP / проміжний світч', 'Початковий leaf не бачить APIC; затримка', '`show lldp neighbors` на `Node 111`', 'Підключити APIC напряму до leaf; увімкнути LLDP'],
          ['Вичерпання TEP DHCP', 'Новий leaf застряг у `discovering` без TEP', '`moquery -c dhcpClient` / `acidiag fnvread`', 'Очистити застарілі RMA-привʼязки або перевірити пул `/16`'],
          ['Розходження кластера APIC', 'APIC-02 показує `clusterSize=1` в `avread`', '`acidiag avread` на обох APIC', 'Виконати `touch clean` на розбіжному APIC-02 і перепідключити']
        ]
      },
      troubleshooting: [
        {
          symptom: 'RMA-заміна для ALPHA-LEAF-104 (Node 114) підключена до ALPHA-SPINE-101/102, але не отримує політики і не стає Node 114',
          causes: [
            'Старий серійний номер `Node 114` досі закріплений у `fabricNodeIdentP`, тому нове шасі висить як незареєстрований кандидат.',
            'Або відповідні порти на `ALPHA-SPINE-101/102` перевели в `Out-Of-Service` перед заміною.'
          ],
          resolution: [
            'Виконайте `acidiag fnvread` і `moquery -c fabricNodeIdentP` на `APIC-ALPHA-01`, порівнявши старий та новий серійні номери.',
            'Виведіть старий серійний номер з експлуатації (або замініть серійний номер для `Node 114` за процедурою RMA) та підтвердьте перехід у `active`.'
          ]
        },
        {
          symptom: 'Новий APIC-ALPHA-03 відкриває GUI на 10.250.0.13, проте APIC-ALPHA-01 не бачить його в System > Controllers',
          causes: [
            '`APIC-ALPHA-03` ініціалізували з `Cluster Size = 1` або з іншою назвою `Fabric Name` / `Infra VLAN`, що спричинило розходження кластера.',
            'Або `Node 113`, куди підʼєднаний `APIC-ALPHA-03`, ще не зареєстрований у `Fabric Membership` і не має доступу до мережі TEP `10.0.0.0/16`.'
          ],
          resolution: [
            'Порівняйте `acidiag avread` на `APIC-ALPHA-01` та `APIC-ALPHA-03` (`fabricName`, `clusterSize`, `tepAddress`).',
            'Переконайтеся, що `Node 113` є `active` у `fnvread`, очистіть `APIC-ALPHA-03` (`acidiag touch clean` + перезавантаження) і введіть ідентичні параметри `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підключення контролера APIC через зовнішній Catalyst або Nexus 5000 замість прямого підключення до ACI leaf ламає виявлення?',
          a: 'B1-B2: Виявлення ACI покладається на покрокові повідомлення LLDP і виділений Infra VLAN `3967`, які проміжні комутатори перехоплюють або спотворюють. Деталі Senior: APIC очікує прямого лінку на leaf (`Node 111/112/113`), щоб LLDP TLV доходили напряму до комутатора і leaf тегував службовий трафік у `VLAN 3967` (`overlay-1`). Проміжний L2-комутатор споживає LLDP локально та може випустити `VLAN 3967` у зовнішній STP. Уточнення: `APIC-ALPHA-02` приєднується до `01` через OOB `10.250.0.0/24` чи через мережу TEP? Виключно через `10.0.0.0/16` TEP, ніколи через OOB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що показує `acidiag fnvread`, якщо leaf або spine не зміг отримати TEP-адресу по DHCP під час завантаження?',
          a: 'B1-B2: Комутатор застрягає в стані `discovering` або `inactive` без дійсної адреси TEP `10.0.0.x`, і політики на нього не завантажуються. Деталі Senior: Під час старту `Node 112` виявляє `ALPHA-SPINE-101` через LLDP і шле DHCPDISCOVER через `Infra VLAN 3967` до `dhcpd` на `APIC-ALPHA-01`. При вичерпанні пулу або конфлікті Infra VLAN `fnvread` показує `0.0.0.0` чи відсутність `active`. Уточнення: Чи можна нерозривно змінити розмір пулу TEP `10.0.0.0/16` після запуску? Ні — пул TEP незмінний після ініціалізації, тому Cisco рекомендує `/16` одразу.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що станеться, якщо `Infra VLAN 3967` випадково збігається з VLAN на старому транку Catalyst, підключеному до `Node 114`?',
          a: 'B1-B2: Перетин `VLAN 3967` змішує зовнішні L2-кадри із внутрішнім керуванням ACI (`overlay-1`), загрожуючи стабільності фабрики та безпеці. Деталі Senior: Хоча порти доступу ізолюють локальні VLAN, випадковий збіг чи прокидання інфраструктурного VLAN через хибні інтеграції може зіштовхнути STP BPDU чи сторонній DHCP із внутрішньою мережею виявлення. Використання вільного резервного ID (`3967`), забороненого на всіх зовнішніх транках, виключає такі колізії. Уточнення: Що робити, якщо `3967` вже зайнятий у кампусній мережі? Обрати інший вільний VLAN (наприклад, `3999`) у день першого запуску APIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час розширення інженер налаштовує `APIC-ALPHA-03` на консолі з `Pod 1` і `10.250.0.13`, але `acidiag avread` показує `clusterSize: 1`. Як виправити це чисто?',
          a: 'B1-B2: `APIC-ALPHA-03` сформував окремий 1-вузловий кластер через невідповідність `Cluster Size`, `Fabric Name` або `Infra VLAN`, чи через незареєстрований leaf. Деталі Senior: Доки `Node 113` не стане `active` у `fnvread`, `APIC-ALPHA-03` не бачить `APIC-ALPHA-01` через TEP `10.0.0.0/16`, а розбіжність у єдиному символі конфігурації блокує злиття. Ніколи не обʼєднуйте дві різні бази вручну: підтвердьте активність `Node 113`, виконайте `acidiag touch clean` на `APIC-ALPHA-03`, перезавантажте та задайте точні параметри `DC-ALPHA` (`clusterSize=3`). Уточнення: Чи постраждає при цьому робочий кворум `01` і `02`? Ні — `2/3` кворум лишається у режимі читання-запису, доки `03` синхронізує шарди.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит виявлення фабрики, узгодженості LLDP/Infra VLAN та реєстрації FNV',
        objectives: [
          'Перевірити реєстрацію TEP усіх spine і leaf через `acidiag fnvread` і `dhcpClient`.',
          'Простежити залежність LLDP та `overlay-1` TEP на початковому leaf `Node 111`.'
        ],
        steps: [
          'Виконайте `acidiag fnvread` та `moquery -c fabricNodeIdentP` на `APIC-ALPHA-01`, перевіривши статус `active`.',
          'Перевірте `moquery -c dhcpClient` і звірте видані адреси `10.0.0.0/16` із `fnvread`.',
          'На `Node 111` перегляньте `show lldp neighbors` і `show ip interface vrf overlay-1` для підтвердження передумов виявлення.'
        ]
      }
    },
    {
      title: 'Awarie wykrywania fabryki (niezgodność Infra VLAN 3967, wyłączone LLDP, wyczerpanie puli DHCP, rozjazd klastra APIC)',
      designBrief:
        'Rozwiązuj zatrzymania uruchamiania fabryki i wymian RMA przełączników leaf wynikające z niezgodności Infra VLAN 3967, zerwań LLDP, braku adresów TEP DHCP oraz rozjazdu klastra APIC.',
      overview:
        'Wykrywanie fabryki ACI opiera się na ścisłym łańcuchu rozruchowym: **APIC-ALPHA-01** rozgłasza **Infra VLAN (`3967`)** i tożsamość obudowy przez **LLDP** do startowego leafa `ALPHA-LEAF-101` (`Node 111`), otrzymuje adresację TEP z **`10.0.0.0/16`**, rejestruje kolejno przełączniki (`Node 111 -> Spines 101/102 -> Leaves 112..116`) i formuje 3-węzłowy klaster APIC. Gdy rozbudowa Pod lub przełącznik RMA utknie w rejestracji, przyczyna niemal zawsze sprowadza się do jednej z czterech awarii: **niezgodności Infra VLAN `3967`**, **wyłączonego LLDP**, **wyczerpania puli TEP DHCP** albo **rozjazdu klastra APIC**.',
      keyConcepts: [
        {
          term: 'Niezgodność Infra VLAN 3967 (CIMC/VIC APIC vs Leaf i trunki zewnętrzne)',
          detail: 'Każdy kontroler (`APIC-ALPHA-01/02/03`) i każdy przełącznik musi mieć ten sam niezmienny **Infra VLAN (`3967`)**. Błędny tag na VIC lub przeniknięcie `vlan 3967` na zewnętrzny trunk Catalyst/Nexus przerywa ruch sterujący lub wprowadza obce ramki STP do fabryki.'
        },
        {
          term: 'Zależność od ramek LLDP podczas startu fabryki',
          detail: 'Wykrywanie ACI wykorzystuje rozszerzenia LLDP do wymiany nazwy fabryki i Infra VLAN jeszcze przed powstaniem łączności IP. Wyłączenie LLDP lub wpięcie APIC przez pośredni przełącznik L2 (pochłaniający LLDP) całkowicie zatrzymuje rejestrację `fabricNode`.'
        },
        {
          term: 'Wyczerpanie puli TEP DHCP (`10.0.0.0/16`) i zawieszenie dhcpd',
          detail: 'Wewnętrzny `dhcpd` na APIC przydziela adresy TEP z `10.0.0.0/16` dla spine, leaf i VTEP/AVE. Zbyt mała pula (`/24` zamiast `/16`), wiszące dzierżawy po wielokrotnych RMA lub błędne Pod ID zatrzymują przełączniki w stanie `discovering` bez adresu TEP w `acidiag fnvread`.'
        },
        {
          term: 'Rozjazd klastra APIC podczas dołączania węzłów 2 i 3',
          detail: 'APIC-02 i APIC-03 łączą się z APIC-01 przez **sieć TEP**, nigdy przez OOB `10.250.0.0/24`. Jeśli `APIC-ALPHA-02` wpięto w niezarejestrowany jeszcze leaf lub ma inną nazwę `Fabric Name` / `Infra VLAN` / `Cluster Size`, tworzy osobny klaster (`clusterSize: 1`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Punkty awarii wykrywania fabryki ACI (izolacja krok po kroku)',
          detail:
            'Gdzie zatrzymuje się rozruch i wymiana RMA w `DC-ALPHA`:\n```\n[APIC-ALPHA-01] ==(bond0 / VLAN 3967 + LLDP)==> [Seed Leaf Node 111]\n   X Błąd 1: zły Infra VLAN w CIMC/LOM            X Błąd 2: wyłączone LLDP lub switch pośredni\n   X Błąd 3: wyczerpana pula TEP w dhcpd           |\n                                            (Uplinki fabryki)\n                                                   v\n[APIC-ALPHA-02] <===(TEP 10.0.0.0/16)=== [ALPHA-SPINE-101/102] ===> [Node 112..116]\n   X Błąd 4: niezgodny Cluster Size / Fabric Name -> Split Cluster Divergence!\n```'
        },
        {
          title: 'Wymiana leafa RMA i ponowne powiązanie numeru seryjnego (`fabricNodeIdentP`)',
          detail: 'Przy wymianie uszkodzonego `Node 114` ACI wiąże tożsamość węzła z jego **numerem seryjnym** w `fabricNodeIdentP`. Dopóki stary numer seryjny nie zostanie usunięty lub zaktualizowany w Fabric Membership, nowa obudowa zgłasza się jako niezarejestrowany kandydat.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed instalacją `APIC-ALPHA-02/03` lub rozbudową `Pod 2` zweryfikuj zgodność `Infra VLAN 3967`, `Pod ID`, `Fabric Name` oraz `Cluster Size=3` z dokumentem wdrożeniowym `DC-ALPHA`. Ryzyko operacyjne: zmiana `Infra VLAN` lub `TEP Pool` po inicjalizacji fabryki jest **niemożliwa bez pełnego czyszczenia (`setup-clean-config`)**, a wpuszczenie zewnętrznego trunka z `vlan 3967` na leaf korumpuje płaszczyznę sterowania.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli nowo zainstalowany `APIC-ALPHA-02` wystartował z błędnym `Infra VLAN` lub `Cluster Size` i się rozjechał, natychmiast odłącz jego łącza fabryczne, wyczyść wyłącznie błędny kontroler (`acidiag touch clean` + restart przez CIMC), wpisz identyczne parametry `DC-ALPHA` i potwierdź dołączenie do `clusterSize=3` przez `acidiag avread`.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: inspekcja Fabric Node Vector (fnvread), węzłów zarejestrowanych i kandydatów',
        'Startowy Leaf (Node 111): weryfikacja sąsiedztwa LLDP z APIC, Infra VLAN i lokalnego TEP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag fnvread` wymienia węzły `101..102` i `111..116` w stanie `active` z adresami `10.0.0.x`; `dhcpClient` pokazuje ważne dzierżawy z `10.0.0.0/16`; `Node 111` widzi `APIC-ALPHA-01` w `show lldp neighbors` i aktywny TEP w `show ip interface vrf overlay-1`.',
      comparisonTable: {
        title: 'Tryby awarii wykrywania fabryki ACI i matryca weryfikacji',
        headers: ['Tryb awarii', 'Dokładny objaw', 'Polecenie diagnostyczne', 'Ścieżka naprawy'],
        rows: [
          ['Niezgodność Infra VLAN `3967`', '`fnvread` pusty; leaf bez TEP', '`show lldp neighbors` / CIMC VIC', 'Wyrównać `Infra VLAN` (`3967`); wyczyścić rozjechany APIC'],
          ['Wyłączone LLDP / switch pośredni', 'Leaf startowy nie widzi APIC; zastój', '`show lldp neighbors` na `Node 111`', 'Podpiąć APIC bezpośrednio do leafa; włączyć LLDP'],
          ['Wyczerpanie puli TEP DHCP', 'Nowy leaf utknął w `discovering` bez IP', '`moquery -c dhcpClient` / `acidiag fnvread`', 'Usunąć stare wpisy RMA lub sprawdzić planowanie puli `/16`'],
          ['Rozjazd klastra APIC', 'APIC-02 pokazuje `clusterSize=1` w `avread`', '`acidiag avread` na obu APIC', 'Wykonać `touch clean` na rozjechanym APIC-02 i dołączyć ponownie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik RMA dla ALPHA-LEAF-104 (Node 114) jest podpięty do ALPHA-SPINE-101/102, ale nie pobiera polityk ani nie pojawia się jako Node 114',
          causes: [
            'Stary numer seryjny `Node 114` jest nadal przypisany w `fabricNodeIdentP`, przez co nowe urządzenie wisi jako niezarejestrowany kandydat.',
            'Lub porty uplink na `ALPHA-SPINE-101/102` zostały wycofane do `Out-Of-Service` przed wymianą.'
          ],
          resolution: [
            'Wykonaj `acidiag fnvread` i `moquery -c fabricNodeIdentP` na `APIC-ALPHA-01`, porównując stary i nowy numer seryjny.',
            'Wycofaj uszkodzony numer seryjny z `Fabric Membership` (lub podmień go zgodnie z procedurą RMA dla `Node 114`) i potwierdź stan `active`.'
          ]
        },
        {
          symptom: 'Nowy APIC-ALPHA-03 uruchamia GUI niezależnie pod 10.250.0.13, lecz APIC-ALPHA-01 nie widzi go w System > Controllers',
          causes: [
            '`APIC-ALPHA-03` zainicjowano z `Cluster Size = 1` lub różną nazwą `Fabric Name` / `Infra VLAN`, co wywołało rozjazd klastra.',
            'Lub `Node 113` (do którego podpięto `APIC-ALPHA-03`) nie został jeszcze zarejestrowany w `Fabric Membership`, odcinając go od sieci TEP `10.0.0.0/16`.'
          ],
          resolution: [
            'Uruchom `acidiag avread` na `APIC-ALPHA-01` i `APIC-ALPHA-03`, porównując `fabricName`, `clusterSize` i `tepAddress`.',
            'Upewnij się, że `Node 113` jest `active` w `fnvread`, wyczyść `APIC-ALPHA-03` (`acidiag touch clean` + restart) i wpisz identyczne ustawienia `DC-ALPHA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podłączenie kontrolera APIC przez zewnętrzny przełącznik Catalyst lub Nexus 5000 zamiast bezpośrednio do leafa ACI przerywa wykrywanie?',
          a: 'B1-B2: Wykrywanie fabryki ACI opiera się na ramkach LLDP między sąsiadami i dedykowanym Infra VLAN `3967`, które pośrednie przełączniki pochłaniają lub zakłócają. Szczegóły Senior: APIC wymaga bezpośrednich portów na leafach (`Node 111/112/113`), aby TLV LLDP docierały wprost do przełącznika, a ten znakował ruch kontrolera w `VLAN 3967` (`overlay-1`). Przełącznik pośredni konsumuje LLDP lokalnie i grozi wyciekiem `VLAN 3967` do zewnętrznego STP. Kontynuacja: Czy `APIC-ALPHA-02` dołącza do `01` przez OOB `10.250.0.0/24` czy przez sieć TEP? Wyłącznie przez sieć `10.0.0.0/16` TEP, nigdy przez OOB.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co pokazuje `acidiag fnvread`, gdy przełącznik leaf lub spine nie otrzyma adresu TEP przez DHCP podczas startu?',
          a: 'B1-B2: Przełącznik zatrzymuje się w stanie `discovering` lub `inactive` bez poprawnego adresu TEP `10.0.0.x` i nie otrzymuje polityk. Szczegóły Senior: Po uruchomieniu `Node 112` wykrywa `ALPHA-SPINE-101` przez LLDP i wysyła DHCPDISCOVER w `Infra VLAN 3967` do `dhcpd` na `APIC-ALPHA-01`. Gdy pula jest wyczerpana lub niezgodny Infra VLAN blokuje przekazanie, `fnvread` pokazuje `0.0.0.0` lub brak stanu `active`. Kontynuacja: Czy można bezprzerwowo zmienić rozmiar puli TEP `10.0.0.0/16` po uruchomieniu fabryki? Nie — rozmiar puli TEP jest niezmienny po inicjalizacji, stąd zalecenie `/16` od dnia zero.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli `Infra VLAN 3967` przypadkowo pokrywa się z VLAN-em na starszym trunku Catalyst wpiętym do `Node 114`?',
          a: 'B1-B2: Pokrycie `VLAN 3967` miesza zewnętrzny ruch L2 z wewnętrzną płaszczyzną sterowania ACI (`overlay-1`), zagrażając stabilności i bezpieczeństwu fabryki. Szczegóły Senior: Choć porty dostępowe izolują VLAN-y, przypadkowa kolizja lub błędne rozciągnięcie może zderzyć obce STP BPDU lub obcy serwer DHCP z mechanizmami rozruchowymi ACI. Wybór dedykowanego nieużywanego VLAN-u (`3967`), zakazanego na zewnętrznych trunkach, zapobiega takim konfliktom. Kontynuacja: Co zrobić, jeśli `3967` jest już używany w sieci kampusowej przed wdrożeniem ACI? Wybrać inny wolny VLAN (np. `3999`) podczas pierwszego uruchomienia APIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas rozbudowy inżynier konfiguruje `APIC-ALPHA-03` z konsoli z `Pod 1` i `10.250.0.13`, ale `acidiag avread` pokazuje `clusterSize: 1`. Jak to bezpiecznie naprawić?',
          a: 'B1-B2: `APIC-ALPHA-03` utworzył osobny jedno-węzłowy klaster z powodu niezgodności `Cluster Size`, `Fabric Name` lub `Infra VLAN`, albo niezarejestrowanego leafa. Szczegóły Senior: Dopóki `Node 113` nie ma stanu `active` w `fnvread`, `APIC-ALPHA-03` nie widzi `APIC-ALPHA-01` przez `10.0.0.0/16` TEP, a różnica choćby jednego znaku blokuje dołączenie. Nigdy nie łącz dwóch rozjechanych baz ręcznie: potwierdź `Node 113` w `fnvread`, wykonaj `acidiag touch clean` na `APIC-ALPHA-03`, zrestartuj go i wpisz dokładnie parametry `DC-ALPHA` (`clusterSize=3`). Kontynuacja: Czy istniejące kworum `01` i `02` pozostaje nienaruszone? Tak — `2/3` nadal działa w trybie zapisu i odczytu, aż `03` zsynchronizuje szardy.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt wykrywania fabryki, zgodności LLDP/Infra VLAN oraz rejestracji FNV',
        objectives: [
          'Zweryfikować rejestrację TEP wszystkich przełączników spine i leaf przez `acidiag fnvread` i `dhcpClient`.',
          'Prześledzić łańcuch zależności LLDP i `overlay-1` TEP na startowym przełączniku `Node 111`.'
        ],
        steps: [
          'Wykonaj `acidiag fnvread` i `moquery -c fabricNodeIdentP` na `APIC-ALPHA-01`, potwierdzając stan `active`.',
          'Sprawdź `moquery -c dhcpClient`, porównując dzierżawy `10.0.0.0/16` z wynikami `fnvread`.',
          'Na `Node 111` sprawdź `show lldp neighbors` oraz `show ip interface vrf overlay-1`, aby potwierdzić warunki brzegowe wykrywania.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-ops-apic-cluster-health-acidbg-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-apic-cluster-health-acidbg-recovery',
    {
      title: 'Стан кластера APIC (acidiag avread), режим Minority Read-Only, відновлення розділених контролерів та ризики SSD/часу',
      designBrief:
        'Перевіряйте кворум 3-вузлового кластера APIC, переживайте перехід у режим Minority Read-Only без зупинки data plane, безпечно відновлюйте розділені вузли та запобігайте зносу SSD і розбіжності NTP.',
      overview:
        'У 3-вузловому кластері (`APIC-ALPHA-01/02/03`) кворум вимагає **2 із 3 контролерів** (`>=2`). Втрата одного APIC залишає кластер у режимі читання-запису (`2/3`), тоді як втрата **двох APIC** переводить уцілілий вузол у **Minority Read-Only Mode** — блокуючи записи через GUI/REST і оновлення VMM, поки `ALPHA-LEAF-101..104` продовжують просувати пакети (`headless mode`). Крім кворуму, тихі вороги — **знос SSD/NVMe або переповнення `/data`** та **розсинхронізація NTP** — порушують реплікацію шардів (`acidiag rvread`), сертифікати PKI й автентифікацію.',
      keyConcepts: [
        {
          term: 'Читання acidiag avread та acidiag rvread',
          detail: '`acidiag avread` показує `clusterSize`, `operSize`, `active`, `health`, `chassisId` і `applianceId` (`255` = `Fully Fit`). `acidiag rvread` перевіряє лідерів та репліки всіх 32 шардів даних — для повної відмовостійкості кожен шард має містити `1 leader + 2 replicas` (`state=1`).'
        },
        {
          term: 'Режим Minority Read-Only (1 з 3) та стійкість Headless',
          detail: 'Коли `APIC-ALPHA-02` і `03` падають одночасно, `APIC-ALPHA-01` переходить у **Read-Only Mode** для захисту цілісності MIT від split-brain. Просування пакетів, TCAM `zoning-rule` і BGP/COOP продовжують працювати, але **створення нових порт-груп у `VCENTER-ALPHA-01` і записи Ansible/REST блокуються**, доки не повернеться другий APIC.'
        },
        {
          term: 'Безпечне відновлення розділених контролерів (Decommission / Recommission)',
          detail: 'Ніколи не очищайте навмання ізольований APIC, якщо інший контролер міг зберігати новіші транзакції. Відновлення вимагає звірки кворуму (`avread`), ремонту або виведення мертвого вузла (`Remove`/`Commission`) і синхронізації шардів від здорових лідерів.'
        },
        {
          term: 'Ризики розбіжності часу NTP та заповнення / зносу SSD на APIC',
          detail: 'Мітки транзакцій шардів, сертифікати X.509, токени `aaaLogin` і порядок `aaaModLR` залежать від точного **NTP (`ntpq -p`)**. А неротовані архіви в `/data/techsupport` чи знос NVMe/SSD викликають збої бази даних APIC (`Data Layer`) і несподівані перезавантаження.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стани кворуму 3-вузлового кластера APIC і перехід у Minority Read-Only',
          detail:
            'Матриця кворуму EuroForge `APIC-ALPHA-01/02/03`:\n```\n  [3/3 Здоровий]    avread: Fully Fit (255)   -> Read-Write + Повна 3-реплікова надмірність\n  [2/3 Деградований] avread: Data Layer Partial -> Read-Write (Кворум=2 є; ремонтуйте 3-й)\n  [1/3 Меншість]    avread: Minority Read-Only -> Записи GUI/REST/VMM ЗАБЛОКОВАНІ!\n                                                 * Data Plane Leaf/Spine ПРАЦЮЄ (Headless)\n  [0/3 Повна втрата] APIC недоступний          -> Data Plane Leaf/Spine ПРАЦЮЄ (Headless)\n```'
        },
        {
          title: 'Чому одночасне перезавантаження всіх 3 APIC затримує відновлення',
          detail: 'При нерівномірному зникненні живлення контролери можуть завантажитись із різними епохами запису шардів. Послідовний запуск вузлів із контролем `acidiag avread` та `acidiag rvread` дозволяє кластеру чисто обрати лідерів без ручного втручання при split-brain.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що `acidiag avread` дає `Fully Fit` (`255`), `ntpq -p` показує синхронізацію (`*`), а зайнятість `/data` нижча за `80%` перед оновленням чи заміною контролера. Операційний ризик: запуск **`acidiag touch clean`** або **`eraseconfig`** одночасно на двох APIC — чи на єдиному вузлі з актуальною базою — незворотно знищує політики фабрики.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: підтримуйте регулярні зашифровані зовнішні копії **`configExportP`** на SFTP/SCP через `mgmt:oob` (`10.250.0.0/24`). Якщо APIC вийшов із ладу через SSD при збереженні кворуму `2/3`, замініть його по RMA і повторно введіть у кластер (`recommission`), щоб живі `2/3` автоматично відновили всі 32 шарди без ручного імпорту.'
        }
      ],
      cliTitles: [
        'Контролер APIC: перевірка кворуму (avread), реплік шардів (rvread) і синхронізації NTP',
        'Контролер APIC: перевірка місця на диску (/data), старих techsupport і помилок Data Layer'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` виводить `clusterSize=3`, `operSize=3`, `active=yes`, `health=(255) Fully Fit`; `acidiag rvread policymgr` показує 3 репліки з 1 лідером на кожному шарді; `ntpq -p` підтверджує `*` піра і `df -h` показує достатній запас `/data`.',
      comparisonTable: {
        title: 'Сценарії збоїв кластера APIC та операційний вплив',
        headers: ['Стан кластера', 'Є кворум?', 'Записи GUI/REST/VMM', 'Data Plane Leaf/Spine', 'Правильна дія відновлення'],
        rows: [
          ['`3/3` Здоровий', 'Так (`3/3`)', 'Дозволено', 'Штатне просування', 'Плановий моніторинг і зовнішній `configExportP`'],
          ['`2/3` Деградований', 'Так (`2/3`)', 'Дозволено', 'Штатне просування', 'Діагностика/RMA збійного APIC; контроль `avread`'],
          ['`1/3` Minority', 'Ні (`1/3`)', 'Заблоковано (Read-Only)', 'Штатне просування (Headless)', 'Відновити 2-й здоровий APIC; не стирати базу силоміць'],
          ['Зсув NTP / `/data` повний', 'Нестабільно', 'Помилки Auth/TLS/шардів', 'Штатне просування (до рестарту)', 'Відновити NTP (`ntpq -p`); видалити старі `/data/techsupport`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI APIC-ALPHA-01 відкривається в режимі Read-Only із попередженням про втрату кворуму; VCENTER-ALPHA-01 не створює нові порт-групи',
          causes: [
            '`APIC-ALPHA-02` і `APIC-ALPHA-03` одночасно втратили TEP-звʼязність або перезавантажилися, залишивши `APIC-ALPHA-01` у меншості `1/3`.',
            'Наявні робочі навантаження `TEN-PRODUCTION` продовжують працювати, але зміни MIT і VMM навмисно заблоковані.'
          ],
          resolution: [
            'Виконайте `acidiag avread` на `APIC-ALPHA-01` через OOB/CIMC, щоб зʼясувати, які контролери недоступні (`active=no`).',
            'Відновіть живлення/фабричні лінки `APIC-ALPHA-02` (перевірте також `Node 112`), щоб повернути кворум `2/3` і вийти з Read-Only.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 періодично випадає з кворуму, а входи в GUI зриваються з помилками токенів/сертифікатів при справних TEP-лінках',
          causes: [
            'Значний зсув годинника NTP на `APIC-ALPHA-02` ламає вікна дії X.509, токени `aaaLogin` та міжузлову реплікацію.',
            'Або розділ `/data` на `APIC-ALPHA-02` заповнився на 100% через неочищені `techsupport` чи деградацію SSD.'
          ],
          resolution: [
            'Перевірте `ntpq -p` і `df -h /data /data/techsupport` на всіх трьох APIC через SSH/CIMC.',
            'Відновіть доступ до NTP (контракт `mgmt:oob` для `UDP/123`), очистіть старі архіви `/data/techsupport` або замініть контролер за RMA при помилках SSD.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо `APIC-ALPHA-02` і `APIC-ALPHA-03` одночасно вийдуть із ладу, що станеться з `APIC-ALPHA-01` і з поточним трафіком `TEN-PRODUCTION`?',
          a: 'B1-B2: `APIC-ALPHA-01` перейде в режим Minority Read-Only без можливості змінювати політики, тоді як увесь поточний трафік серверів на leaf і spine працюватиме штатно. Деталі Senior: Оскільки APIC винесено за межі шляху даних, `ALPHA-LEAF-101..104` зберігають стан `policyelem`, TCAM `zoning-rule` і таблиці BGP/COOP (**headless mode**). Сам `APIC-ALPHA-01` блокує запис для захисту від split-brain — тож призупиняються лише записи Ansible/Terraform та створення нових порт-груп `VCENTER-ALPHA-01`, доки не повернеться другий контролер (`2/3`). Уточнення: Що деградує при тривалому падінні всіх APIC? Динамічне створення порт-груп VMM і телеметрія REST API, але не наявний L2/L3 трафік.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка різниця між `acidiag avread` та `acidiag rvread` під час діагностики кластера APIC?',
          a: 'B1-B2: `avread` показує загальне членство й здоровʼя контролерів у кластері, а `rvread` показує лідерів і репліки окремих шардів бази даних. Деталі Senior: `acidiag avread` перевіряє видимість усіх 3 вузлів через TEP (`clusterSize=3`, `operSize=3`, `health=255 Fully Fit`). `acidiag rvread` (або `acidiag rvread policymgr`) заглиблюється у 32 шарди даних, показуючи, чи не втратив якийсь шард лідера та чи не зависла синхронізація після перезавантаження. Уточнення: Чи можна починати оновлення прошивки APIC, якщо `avread` показує `operSize=2` або `rvread` синхронізує шарди? Ніколи — дочекайтеся `Fully Fit` (`255`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому зсув часу NTP або заповнений розділ `/data/techsupport` можуть імітувати split-brain кластера APIC?',
          a: 'B1-B2: Невірний час ламає токени й сертифікати безпеки, а повний диск зупиняє запис у базу APIC — через що вузол провалює перевірки здоровʼя і випадає з кворуму. Деталі Senior: Внутрішній TLS між APIC, токени `aaaLogin` та узгодження шардів покладаються на точний UTC-час; розбіжність у кілька хвилин зриває зʼєднання та руйнує порядок `aaaModLR`. Подібно до цього, накопичені локальні бандли `techsupport` заповнюють `/data` і валять сервіси БД на контролері. Уточнення: Який порт повинен дозволяти `mgmt:oob` для NTP? `UDP/123`.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час збою живлення два APIC недоступні, а єдиний `APIC-ALPHA-01` перейшов у Read-Only. Хтось пропонує стерти й підняти `APIC-ALPHA-02` як новий `clusterSize=1`, щоб прискорити відновлення. Чому слід зупинити це?',
          a: 'B1-B2: Створення `02` як окремого кластера породить другу конфліктну базу APIC, яку неможливо просто злити, з ризиком перезапису продакшн-політик. Деталі Senior: Поява свіжого контролера `clusterSize=1` на `Node 112` з `Infra VLAN 3967` вносить конкуруючий центр керування в ту саму фабрику. Правильно відновити апаратну звʼязність `APIC-ALPHA-02` або коректно вивести/ввести його в наявний кластер `APIC-ALPHA-01` (коли повернеться кворум `2/3`), а не запускати ізольований острівець. Уточнення: Що є головною страховкою при одночасній втраті дисків усіх трьох APIC? Регулярні зашифровані зовнішні копії `configExportP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит кворуму APIC (avread), лідерства шардів (rvread), NTP і стану дисків',
        objectives: [
          'Інтерпретувати вивід `acidiag avread` та `acidiag rvread` у 3-вузловому кластері.',
          'Перевірити синхронізацію NTP та вільне місце на `/data` для запобігання деградації кластера.'
        ],
        steps: [
          'Виконайте `acidiag avread` на `APIC-ALPHA-01` і підтвердьте `clusterSize=3`, `operSize=3` і `health=255` (`Fully Fit`).',
          'Виконайте `acidiag rvread policymgr` і переконайтеся, що кожен шард має 3 репліки (`1 leader + 2 followers`).',
          'Перевірте `ntpq -p` і запас місця через `df -h /data /data/techsupport` перед будь-яким обслуговуванням.'
        ]
      }
    },
    {
      title: 'Kondycja klastra APIC (acidiag avread), tryb Minority Read-Only, odzyskiwanie podzielonych kontrolerów oraz ryzyka SSD/czasu',
      designBrief:
        'Weryfikuj kworum 3-węzłowego klastra APIC, przetrwaj przejście w tryb Minority Read-Only bez przerywania płaszczyzny danych, bezpiecznie odzyskuj rozdzielone węzły oraz zapobiegaj awariom SSD i rozjazdom NTP.',
      overview:
        'W klastrze 3-węzłowym (`APIC-ALPHA-01/02/03`) kworum wymaga **2 z 3 kontrolerów** (`>=2`). Utrata jednego APIC utrzymuje tryb zapisu i odczytu (`2/3`), lecz awaria **dwóch APIC** przełącza ocalały węzeł w **Minority Read-Only Mode** — blokując zapisy GUI/REST i aktualizacje VMM, podczas gdy `ALPHA-LEAF-101..104` nadal przekazują ruch (`headless mode`). Oprócz kworum cichymi zabójcami są **zużycie SSD/NVMe lub pełny `/data`** oraz **dryf zegara NTP**, które psują replikację szardów (`acidiag rvread`), certyfikaty PKI i logowanie.',
      keyConcepts: [
        {
          term: 'Interpretacja acidiag avread i acidiag rvread',
          detail: '`acidiag avread` zwraca `clusterSize`, `operSize`, `active`, `health`, `chassisId` i `applianceId` (`255` = `Fully Fit`). `acidiag rvread` bada liderów i repliki we wszystkich 32 szardach danych — pełna odporność wymaga `1 leader + 2 replicas` (`state=1`) dla każdego szardu.'
        },
        {
          term: 'Tryb Minority Read-Only (1 z 3) oraz przetrwanie Headless',
          detail: 'Gdy `APIC-ALPHA-02` i `03` znikają jednocześnie, `APIC-ALPHA-01` wchodzi w **Read-Only Mode**, chroniąc spójność MIT przed split-brain. Przekazywanie pakietów, TCAM `zoning-rule` oraz BGP/COOP działają dalej, jednak **nowe port-grupy `VCENTER-ALPHA-01` i zapisy Ansible/REST są zablokowane** do powrotu drugiego APIC.'
        },
        {
          term: 'Bezpieczne odzyskiwanie podzielonych kontrolerów (Decommission / Recommission)',
          detail: 'Nigdy nie czyść na ślepo odizolowanego APIC, jeśli inny kontroler mógł zapisać nowsze transakcje. Naprawa wymaga weryfikacji większości (`avread`), usunięcia lub naprawy martwego węzła (`Remove`/`Commission`) i automatycznej resynchronizacji szardów od zdrowych liderów.'
        },
        {
          term: 'Ryzyko rozjazdu zegara NTP oraz wyczerpania / awarii SSD na APIC',
          detail: 'Znaczniki czasu szardów, certyfikaty X.509, tokeny `aaaLogin` i kolejność `aaaModLR` wymagają ścisłej **synchronizacji NTP (`ntpq -p`)**. Z kolei nieczyszczone archiwa `/data/techsupport` lub zużycie NVMe/SSD powodują zacięcia bazy APIC (`Data Layer`) i niespodziewane restarty.'
        }
      ],
      architectureDetails: [
        {
          title: 'Stany kworum 3-węzłowego klastra APIC i przejście w Minority Read-Only',
          detail:
            'Matryca kworum EuroForge `APIC-ALPHA-01/02/03`:\n```\n  [3/3 Zdrowy]      avread: Fully Fit (255)   -> Read-Write + pełna redundancja 3 replik\n  [2/3 Zdegradowany] avread: Data Layer Partial -> Read-Write (kworum=2; napraw 3. węzeł)\n  [1/3 Mniejszość]  avread: Minority Read-Only -> Zapisy GUI/REST/VMM ZABLOKOWANE!\n                                                 * Data Plane Leaf/Spine DZIAŁA (Headless)\n  [0/3 Pełna utrata] APIC niedostępny          -> Data Plane Leaf/Spine DZIAŁA (Headless)\n```'
        },
        {
          title: 'Dlaczego jednoczesny restart wszystkich 3 APIC opóźnia odzyskanie klastra',
          detail: 'Przy nierównomiernym zaniku zasilania kontrolery mogą wstać z różnymi epokami zapisu szardów. Sekwencyjne podnoszenie kontrolerów z obserwacją `acidiag avread` i `acidiag rvread` pozwala na czysty wybór liderów szardów zamiast ręcznego rozwiązywania split-brain.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź `acidiag avread` = `Fully Fit` (`255`), zsynchronizowany `ntpq -p` (`*`) i zajętość `/data` poniżej `80%` przed aktualizacją lub wymianą kontrolera. Ryzyko operacyjne: uruchomienie **`acidiag touch clean`** lub **`eraseconfig`** jednocześnie na dwóch APIC — albo na jedynym ocalałym węźle z bazą — bezpowrotnie kasuje polityki fabryki.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utrzymuj automatyczne szyfrowane kopie **`configExportP`** na zewnętrznym SFTP/SCP przez `mgmt:oob` (`10.250.0.0/24`). Gdy APIC ulegnie awarii SSD przy zachowanym kworum `2/3`, wymień go w RMA i włącz ponownie (`recommission`), aby zdrowe `2/3` samo odbudowało 32 szardy bez ręcznego importu.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: weryfikacja kworum klastra (avread), replik szardów (rvread) oraz NTP',
        'Kontroler APIC: kontrola miejsca na dysku (/data), starych paczek techsupport i błędów Data Layer'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `acidiag avread` zwraca `clusterSize=3`, `operSize=3`, `active=yes`, `health=(255) Fully Fit`; `acidiag rvread policymgr` wykazuje 3 repliki i 1 lidera na szard; `ntpq -p` potwierdza `*`, a `df -h` bezpieczny zapas w `/data`.',
      comparisonTable: {
        title: 'Scenariusze awarii klastra APIC i wpływ operacyjny',
        headers: ['Stan klastra', 'Kworum spełnione?', 'Zapisy GUI/REST/VMM', 'Data Plane Leaf/Spine', 'Prawidłowe działanie naprawcze'],
        rows: [
          ['`3/3` Zdrowy', 'Tak (`3/3`)', 'Dozwolone', 'Normalne przekazywanie', 'Rutynowy monitoring i zewnętrzny `configExportP`'],
          ['`2/3` Zdegradowany', 'Tak (`2/3`)', 'Dozwolone', 'Normalne przekazywanie', 'Diagnostyka/RMA uszkodzonego APIC; kontrola `avread`'],
          ['`1/3` Minority', 'Nie (`1/3`)', 'Zablokowane (Read-Only)', 'Normalne przekazywanie (Headless)', 'Przywróć 2. zdrowy APIC; nie czyść bazy siłowo'],
          ['Dryf NTP / pełny `/data`', 'Niestabilnie', 'Błędy Auth/TLS/szardów', 'Normalne przekazywanie (do restartu)', 'Napraw NTP (`ntpq -p`); usuń stare `/data/techsupport`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI APIC-ALPHA-01 otwiera się w trybie Read-Only z ostrzeżeniem o utracie kworum; VCENTER-ALPHA-01 nie tworzy nowych port-grup',
          causes: [
            '`APIC-ALPHA-02` i `APIC-ALPHA-03` utraciły jednocześnie łączność TEP lub zrestartowały się, zostawiając `APIC-ALPHA-01` w mniejszości `1/3`.',
            'Istniejące obciążenia `TEN-PRODUCTION` działają, lecz zapisy MIT i wdrożenia VMM są celowo zablokowane.'
          ],
          resolution: [
            'Uruchom `acidiag avread` na `APIC-ALPHA-01` przez OOB/CIMC, aby ustalić niedostępne węzły (`active=no`).',
            'Przywróć zasilanie/łącza fabryczne `APIC-ALPHA-02` (sprawdź też `Node 112`), aby odzyskać kworum `2/3` i wyjść z Read-Only.'
          ]
        },
        {
          symptom: 'APIC-ALPHA-02 okresowo wypada z kworum, a logowania do GUI zrywają się z błędami tokenów/certyfikatów mimo sprawnych łączy TEP',
          causes: [
            'Duży rozjazd zegara NTP na `APIC-ALPHA-02` psuje okna ważności X.509, tokeny `aaaLogin` oraz konsensus między kontrolerami.',
            'Lub partycja `/data` na `APIC-ALPHA-02` osiągnęła 100% przez nieusuwane paczki `techsupport` albo usterkę SSD.'
          ],
          resolution: [
            'Sprawdź `ntpq -p` oraz `df -h /data /data/techsupport` na wszystkich trzech APIC przez SSH/CIMC.',
            'Napraw łączność NTP (kontrakt `mgmt:oob` na `UDP/123`), usuń stare `/data/techsupport` albo wymień kontroler w ramach RMA przy błędach SSD.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli `APIC-ALPHA-02` i `APIC-ALPHA-03` wyłączą się jednocześnie, co dzieje się z `APIC-ALPHA-01` i bieżącym ruchem `TEN-PRODUCTION`?',
          a: 'B1-B2: `APIC-ALPHA-01` przechodzi w tryb Minority Read-Only bez możliwości zmian konfiguracji, podczas gdy cały bieżący ruch serwerowy na leafach i spine działa normalnie. Szczegóły Senior: Ponieważ APIC leży poza ścieżką danych, `ALPHA-LEAF-101..104` zachowują stan `policyelem`, TCAM `zoning-rule` oraz tablice BGP/COOP (**tryb headless**). `APIC-ALPHA-01` blokuje zapisy dla ochrony przed split-brain, więc wstrzymane zostają tylko zapisy Ansible/Terraform i tworzenie port-grup `VCENTER-ALPHA-01` do czasu powrotu drugiego kontrolera (`2/3`). Kontynuacja: Co ulega degradacji przy długiej utracie wszystkich APIC? Dynamiczne tworzenie port-grup VMM i odpytywanie REST API, ale nie istniejący ruch L2/L3.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest różnica między `acidiag avread` a `acidiag rvread` podczas diagnozowania klastra APIC?',
          a: 'B1-B2: `avread` pokazuje ogólne członkostwo i kondycję kontrolerów w klastrze, natomiast `rvread` pokazuje liderów i repliki poszczególnych szardów bazy danych. Szczegóły Senior: `acidiag avread` weryfikuje widoczność wszystkich 3 urządzeń po TEP (`clusterSize=3`, `operSize=3`, `health=255 Fully Fit`). `acidiag rvread` (lub `acidiag rvread policymgr`) schodzi do 32 szardów danych, sprawdzając, czy każdy szard ma lidera i czy żaden nie utknął w synchronizacji po restarcie. Kontynuacja: Czy wolno zaczynać aktualizację APIC, gdy `avread` zwraca `operSize=2` lub `rvread` synchronizuje szardy? Nigdy — poczekaj na `Fully Fit` (`255`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego rozjazd zegara NTP lub przepełniona partycja `/data/techsupport` mogą przypominać split-brain klastra APIC?',
          a: 'B1-B2: Błędny zegar unieważnia tokeny i certyfikaty bezpieczeństwa, a pełny dysk blokuje zapis do bazy APIC — przez co węzeł nie przechodzi testów kondycji i wypada z kworum. Szczegóły Senior: Wewnętrzny TLS klastra, tokeny `aaaLogin` oraz replikacja szardów polegają na spójnym czasie UTC; kilkuminutowy dryf zrywa sesje i psuje kolejność `aaaModLR`. Analogicznie, nieczyszczone zbiory `techsupport` potrafią zapełnić `/data` i zawiesić procesy bazy na jednym kontrolerze. Kontynuacja: Jaki port musi przepuszczać `mgmt:oob` dla NTP? `UDP/123`.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas awarii zasilania dwa APIC są nieosiągalne, a jedyny `APIC-ALPHA-01` pracuje w Read-Only. Ktoś proponuje wyczyścić i postawić `APIC-ALPHA-02` jako nowy `clusterSize=1`, by szybciej odzyskać zapis. Dlaczego musisz to powstrzymać?',
          a: 'B1-B2: Postawienie `02` jako samodzielnego klastra tworzy drugą sprzeczną bazę APIC, której nie da się prosto scalić i która grozi nadpisaniem polityk produkcyjnych. Szczegóły Senior: Świeży kontroler `clusterSize=1` podpięty do `Node 112` w `Infra VLAN 3967` wprowadza konkurencyjne źródło polityk w tej samej fabryce. Właściwą drogą jest przywrócenie sprzętu `APIC-ALPHA-02` albo kontrolowane wycofanie/ponowne włączenie do istniejącego klastra `APIC-ALPHA-01` (gdy wróci kworum `2/3`), nigdy tworzenie obcej wyspy. Kontynuacja: Co stanowi ostateczne zabezpieczenie na wypadek jednoczesnej utraty dysków wszystkich 3 APIC? Harmonogramowane szyfrowane kopie zewnętrzne `configExportP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt kworum APIC (avread), przywództwa szardów (rvread), NTP i przestrzeni dyskowej',
        objectives: [
          'Zinterpretować wyniki `acidiag avread` oraz `acidiag rvread` w 3-węzłowym klastrze.',
          'Zweryfikować synchronizację NTP i wolne miejsce na `/data`, aby zapobiec cichej degradacji klastra.'
        ],
        steps: [
          'Wykonaj `acidiag avread` na `APIC-ALPHA-01` i potwierdź `clusterSize=3`, `operSize=3` i `health=255` (`Fully Fit`).',
          'Wykonaj `acidiag rvread policymgr` i sprawdź, czy każdy szard ma 3 repliki (`1 leader + 2 followers`).',
          'Zweryfikuj synchronizację `ntpq -p` i zapas miejsca `df -h /data /data/techsupport` przed jakąkolwiek pracą planową.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-ops-config-drift-snapshots-compare
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-config-drift-snapshots-compare',
    {
      title: 'Виявлення дрейфу конфігурації між тенантами/політиками доступу, порівняння знімків APIC і гігієна резервних копій',
      designBrief:
        'Усувайте незадокументовані ручні правки в GUI та розходження з NDO/IaC у EuroForge DC-ALPHA за допомогою Snapshot Diff, аудиту aaaModLR і зашифрованого зовнішнього резервування configExportP.',
      overview:
        'У багатокомандній експлуатації ACI **дрейф конфігурації** виникає, коли аварійні правки в GUI обходять конвеєри Terraform/Ansible, коли розтягнуті схеми **`NDO-CLUSTER-01`** розходяться з локальними змінами на APIC, або коли на `Node 111..116` накопичуються клоновані політики (`IPG-HOTFIX`). Своєчасне виявлення дрейфу перед вікном змін поєднує **APIC Snapshot Diff (`configSnapshot`)**, аудит **`aaaModLR` (`trig="gui"` проти `trig="rest"`)** і жорстку гігієну зашифрованого зовнішнього експорту **`configExportP`**.',
      keyConcepts: [
        {
          term: 'Три головні джерела дрейфу конфігурації в ACI',
          detail: 'Дрейф потрапляє в `DC-ALPHA` через: (1) ручні правки в GUI під час інцидентів (`trig="gui"`), (2) локальні редагування обʼєктів під керуванням `NDO-CLUSTER-01` (`TEN-PRODUCTION`), та (3) занедбані дублікати Access Policies (`SWP`/`IFP`/`IPG`) після міграцій.'
        },
        {
          term: 'Порівняння знімків APIC до та після зміни (Snapshot Diff)',
          detail: 'Зняття `configSnapshot` перед кожною зміною CAB дає змогу запустити **Snapshot Diff** в APIC і побачити точні додані, змінені чи видалені MO — виявляючи паралельні правки інших команд чи `NDO-CLUSTER-01` ще до рішення про відкат.'
        },
        {
          term: 'Гігієна зашифрованого зовнішнього резервування (`configExportP`)',
          detail: 'Локальні `configSnapshot` зберігаються на самому кластері APIC і не рятують при втраті всіх трьох контролерів. Продакшн-стандарт вимагає регулярного **`configExportP`** (`json`/`xml`, **шифрування AES-паролем**, щоб зберегти ключі BGP/AAA/PKI) на зовнішній SCP/SFTP через `mgmt:oob` (`10.250.0.0/24`).'
        },
        {
          term: 'Очищення застарілих знімків проти переповнення сховища',
          detail: 'Залишені сотні локальних `configSnapshot` на APIC сповільнюють бекапи та споживають диск контролера. Обмежуйте локальну ротацію (`maxSnapshotCount`), зберігаючи довгострокові архіви поза кластером у Git або зашифрованому SFTP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Робочий цикл виявлення дрейфу та зашифрованого резервування EuroForge',
          detail:
            'Звʼязок між живим APIC MIT, Git/IaC і зовнішнім сховищем:\n```\n  [Щоденний configExportP (AES)] --mgmt:oob SFTP--> [Зовнішнє сховище EuroForge]\n\n  [Живий APIC MIT] <---(1) Snapshot Diff---> [Знімок до зміни CAB]\n        |\n        +---(2) Аудит aaaModLR (trig=="gui" на IaC/NDO тенанті)\n        |\n        +---(3) terraform plan / ansible --check ---> Точний список відхилень\n```'
        },
        {
          title: 'Чому незашифрований експорт вирізає секрети (`globalAesPassphrase`)',
          detail: 'Без `configGlobalAesPassphrase` (або пароля експорту) APIC вирізає чи маскує паролі, MD5-ключі BGP, спільні секрети SNMP і приватні ключі `pkiKeyRing`. Відновлення з незашифрованої копії на новому кластері тихо зламає піринг `L3OUT-WAN-BGP` і вхід TACACS+.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що AES-пароль експорту збережений у корпоративному сховищі паролів (`PAM`), і перевірте відновлення на тестовому стенді до аварії. Операційний ризик: запуск `terraform apply` або NDO `Deploy` поверх дрейфу в `TEN-PRODUCTION` без попереднього diff може **видалити** додані вручну аварійні привʼязки `fvRsPathAtt` чи контракти.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо Snapshot Diff виявив небажаний дрейф під час вікна змін, спершу збережіть поточний стан піддерева через REST `GET`, а потім виконайте точкове JSON-виправлення або ізольований відкат тенанта (`configRollbackP` лише на `TEN-DEVELOPMENT`), не зачіпаючи інші тенанти.'
        }
      ],
      cliTitles: [
        'Контролер APIC: аудит наявних знімків, політик експорту та ручних правок GUI (aaaModLR)',
        'Робоча станція автоматизації: вивантаження JSON і порівняння з еталоном у Git (лише читання)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `configSnapshot` і `configExportP` показують локальні знімки та зашифрований AES експорт; `aaaModLR` висвітлює ручні правки `trig=="gui"` у `TEN-PRODUCTION`; `jq -S` + `diff -u` виявляють точні відхилення від еталонного JSON у Git.',
      comparisonTable: {
        title: 'Порівняння механізмів виявлення дрейфу та резервування в ACI',
        headers: ['Механізм', 'Місце зберігання', 'Зберігає секрети/ключі?', 'Найкраще застосування'],
        rows: [
          ['`configSnapshot`', 'Локальний кластер APIC', 'Так (внутрішній стан MIT)', 'Швидкий Snapshot Diff до/після змін і локальний відкат'],
          ['`configExportP` (Зашифрований)', 'Зовнішній SCP/SFTP (`mgmt:oob`)', 'Так (із паролем AES)', 'Аварійне відновлення (DR) та довготривалий аудит'],
          ['`configExportP` (Без шифрування)', 'Зовнішній SCP/SFTP', 'Ні (паролі/ключі вирізані)', 'Лише огляд несекретної топології — непридатний для DR'],
          ['REST `GET` + Git `diff`', 'Репозиторій Git / CI', 'Конфігурація JSON/XML', 'Виявлення дрейфу IaC/GUI у `TEN-PRODUCTION` та Access Policies']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після відновлення кластера APIC із зовнішнього бекапу не підіймаються сесії L3OUT-WAN-BGP та відмовляє TACACS+',
          causes: [
            'Політика `configExportP` не мала шифрування AES (`configGlobalAesPassphrase`), тому APIC вирізав ключі BGP MD5, секрети TACACS+ і приватні ключі PKI.',
            'Усі логічні EPG відновилися, але обʼєкти із секретами залишилися порожніми.'
          ],
          resolution: [
            'Налаштуйте в `configExportP` надійний AES-пароль, зафіксований у PAM EuroForge, і перевірте тестовий експорт.',
            'Вручну введіть відсутні паролі пірів `L3OUT-WAN-BGP` та ключ TACACS+ для відновлення роботи.'
          ]
        },
        {
          symptom: 'Команда `terraform plan` для TEN-PRODUCTION пропонує видалити три статичні привʼязки `fvRsPathAtt`, які зараз обслуговують трафік ERP',
          causes: [
            'Під час минулого P1-інциденту інженер додав три `fvRsPathAtt` вручну через GUI (`trig="gui"`), утворивши дрейф поза `terraform.tfstate`.',
            'Terraform вважає ці живі привʼязки зайвими й планує видалити їх для відповідності HCL-коду.'
          ],
          resolution: [
            'Перевірте `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'` і переконайтеся, що ці порти реально потрібні продакшну.',
            'Імпортуйте живі `fvRsPathAtt` у `terraform.tfstate` (`terraform import`) і опишіть їх у HCL до запуску `terraform apply`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `configSnapshot` і `configExportP`, і навіщо в продакшні потрібні обидва механізми?',
          a: 'B1-B2: `configSnapshot` зберігається на самому APIC для швидких Snapshot Diff і відкатів, а `configExportP` вивантажує зашифровані копії на зовнішній сервер для аварійного відновлення. Деталі Senior: Локальний `configSnapshot` незамінний перед CAB-зміною, бо дозволяє бачити точний diff і робити точковий `configRollbackP`. Проте при фізичній втраті всього кластера APIC локальні знімки гинуть разом із ним, тому регулярний зашифрований AES-експорт `configExportP` по `mgmt:oob` на SFTP обовʼязковий. Уточнення: Що буде, якщо не ввімкнути AES-шифрування в `configExportP`? APIC не експортує паролі, BGP-ключі та приватні PKI-ключі.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як швидко виявити, що хтось обійшов Ansible/Terraform і вніс аварійну ручну правку в `TEN-PRODUCTION` через GUI?',
          a: 'B1-B2: Перевірте `aaaModLR` із фільтром `trig=="gui"` або запустіть сухий прогін `ansible-playbook --check` чи `terraform plan`. Деталі Senior: Запит `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui" and aaa.ModLR.affected*"TEN-PRODUCTION"\'` миттєво показує логін, час і точний `changeSet`. Поєднання цього з `terraform plan` або REST `GET` diff проти Git знаходить і свіжий, і давній дрейф. Уточнення: Чи варто одразу запускати `terraform apply`, щоб «прибрати» дрейф? Ні — спершу зʼясуйте, чи не тримає ручна правка живий продакшн-трафік, і імпортуйте її в код.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому в розгортаннях `NDO-CLUSTER-01` виникає небезпечний дрейф, якщо локальні адміністратори редагують розтягнуті шаблони напряму на APIC?',
          a: 'B1-B2: Локальні правки на обʼєктах під керуванням NDO порушують синхронізацію, і наступний деплой із NDO може непомітно перезаписати або видалити локальну зміну. Деталі Senior: В EuroForge `NDO-CLUSTER-01` (`10.250.0.50`) володіє розтягнутими схемами (`TEN-PRODUCTION`, `VRF-PROD`). Якщо змінити контракт такого EPG напряму на `APIC-ALPHA-01`, APIC прийме правку, але в базі NDO залишиться стара схема, і наступне розгортання затре локальний хотфікс. Уточнення: Як запобігти цьому? Обмежити локальний RBAC або налаштувати алерти по `aaaModLR` на не-NDO записи.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер пропонує відкотити глобальний `configRollbackP` до вчорашнього чи місячного знімка, щоб «почистити накопичений дрейф» у `TEN-DEVELOPMENT`. Чому це погана ідея?',
          a: 'B1-B2: Глобальний відкат повертає всю фабрику в минуле, знищуючи тижні коректних змін у всіх тенантах, політиках доступу та керуванні. Деталі Senior: Навіть ізольований відкат `TEN-DEVELOPMENT` зітре легітимну роботу розробників за весь період. Очищення старого дрейфу робиться через **Snapshot Diff** або Git JSON diff, перевірку відсутності живого трафіку (`show endpoint`) і точкове видалення підтверджених зайвих обʼєктів у плановому вікні. Уточнення: Чи варто робити свіжий `configSnapshot` перед чищенням? Завжди — це безпечна точка повернення.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит дрейфу через aaaModLR, Snapshot Diff і канонічне порівняння JSON',
        objectives: [
          'Виявляти позапроцесні правки `trig=="gui"` у керованому політиками тенанті.',
          'Перевіряти AES-шифрування `configExportP` та канонічний `jq -S` diff JSON.'
        ],
        steps: [
          'Перевірте `moquery -c configExportP`, переконавшись у наявності AES-шифрування та доступності OOB-сервера.',
          'Запитайте `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'` для перегляду недавніх ручних правок GUI.',
          'Вивантажте `uni/tn-TEN-PRODUCTION.json?rsp-subtree=full` через REST `GET`, відсортуйте ключі через `jq -S` і порівняйте з еталонним JSON.'
        ]
      }
    },
    {
      title: 'Wykrywanie dryfu konfiguracji między dzierżawcami/politykami dostępu, porównywanie migawek APIC i higiena kopii zapasowych',
      designBrief:
        'Eliminuj nieudokumentowane poprawki GUI oraz rozjazdy z NDO/IaC w EuroForge DC-ALPHA przy pomocy Snapshot Diff, audytu aaaModLR i szyfrowanego eksportu zewnętrznego configExportP.',
      overview:
        'W wielozespołowej eksploatacji ACI **dryf konfiguracji** powstaje, gdy awaryjne poprawki w GUI omijają potoki Terraform/Ansible, gdy rozciągnięte schematy **`NDO-CLUSTER-01`** rozjeżdżają się z lokalnymi zmianami na APIC lub gdy na `Node 111..116` narastają klonowane polityki dostępu (`IPG-HOTFIX`). Wykrywanie dryfu przed oknem zmian łączy **APIC Snapshot Diff (`configSnapshot`)**, audyt **`aaaModLR` (`trig="gui"` vs `trig="rest"`)** oraz rygorystyczną higienę szyfrowanego eksportu **`configExportP`**.',
      keyConcepts: [
        {
          term: 'Trzy główne źródła dryfu konfiguracji w ACI',
          detail: 'Dryf wnika do `DC-ALPHA` poprzez: (1) ręczne poprawki w GUI podczas incydentów (`trig="gui"`), (2) lokalne edycje obiektów zarządzanych przez `NDO-CLUSTER-01` (`TEN-PRODUCTION`) oraz (3) porzucone duplikaty Access Policies (`SWP`/`IFP`/`IPG`) po migracjach.'
        },
        {
          term: 'Porównywanie migawek APIC przed i po zmianie (Snapshot Diff)',
          detail: 'Utworzenie `configSnapshot` przed każdą zmianą CAB pozwala uruchomić **Snapshot Diff** w APIC, aby zobaczyć dokładnie dodane, zmienione i usunięte MO — wyłapując równoległe prace innych zespołów lub `NDO-CLUSTER-01` przed podjęciem decyzji o wycofaniu.'
        },
        {
          term: 'Higiena szyfrowanych kopii zewnętrznych (`configExportP`)',
          detail: 'Lokalne `configSnapshot` zostają na klastrze APIC i nie chronią przed jednoczesną utratą dysków wszystkich 3 kontrolerów. Standard produkcyjny wymaga harmonogramu **`configExportP`** (`json`/`xml`, **szyfrowanego hasłem AES** w celu zachowania kluczy BGP/AAA/PKI) wysyłanego przez `mgmt:oob` (`10.250.0.0/24`) na zewnętrzny serwer SCP/SFTP.'
        },
        {
          term: 'Czyszczenie starych migawek vs wyczerpanie pamięci masowej',
          detail: 'Pozostawianie setek lokalnych `configSnapshot` na APIC spowalnia tworzenie kopii i zużywa miejsce na kontrolerach. Utrzymuj ograniczoną retencję lokalną (`maxSnapshotCount`), przenosząc długoterminową archiwizację poza klaster do Git lub szyfrowanego SFTP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ wykrywania dryfu i szyfrowanego backupu EuroForge',
          detail:
            'Domknięcie pętli między żywym APIC MIT, Git/IaC a magazynem zewnętrznym:\n```\n  [Codzienny configExportP (AES)] --mgmt:oob SFTP--> [Zewnętrzny sejf backupowy EuroForge]\n\n  [Żywy APIC MIT] <---(1) Snapshot Diff---> [Migawka bazowa sprzed zmiany]\n        |\n        +---(2) Audyt aaaModLR (trig=="gui" w dzierżawcy IaC/NDO)\n        |\n        +---(3) terraform plan / ansible --check ---> Dokładna lista rozbieżności\n```'
        },
        {
          title: 'Dlaczego nieszyfrowany eksport usuwa sekrety (`globalAesPassphrase`)',
          detail: 'Bez `configGlobalAesPassphrase` (lub hasła na poziomie eksportu) APIC usuwa albo maskuje hasła, klucze MD5 BGP, ciągi SNMP i prywatne klucze `pkiKeyRing`. Odtworzenie nieszyfrowanej kopii na nowym klastrze po cichu zrywa sesje `L3OUT-WAN-BGP` i logowanie TACACS+.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: upewnij się, że hasło szyfrowania AES jest bezpiecznie zapisane w skarbcu korporacyjnym (`PAM`), oraz przetestuj odtworzenie z eksportu na środowisku testowym przed sytuacją kryzysową. Ryzyko operacyjne: uruchomienie `terraform apply` lub NDO `Deploy` na zdryfowanym `TEN-PRODUCTION` bez wcześniejszego diffu może **usunąć** ręcznie dodane awaryjne wiązania `fvRsPathAtt` lub kontrakty.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: gdy Snapshot Diff ujawni nieoczekiwany dryf w oknie zmiany, najpierw wyeksportuj zdryfowane poddrzewo przez REST `GET` dla dokumentacji, a następnie zastosuj punktową poprawkę JSON lub wycofanie ograniczone do jednego dzierżawcy (`configRollbackP` na `TEN-DEVELOPMENT`) bez naruszania sąsiednich dzierżawców.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: audyt istniejących migawek, polityk eksportu oraz ręcznych edycji GUI (aaaModLR)',
        'Stacja automatyzacji: pobranie zrzutu JSON i porównanie z wzorcem w Git (tylko odczyt)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `configSnapshot` i `configExportP` pokazują lokalne migawki i szyfrowane AES eksporty zewnętrzne; `aaaModLR` wskazuje ręczne edycje `trig=="gui"` w `TEN-PRODUCTION`; `jq -S` + `diff -u` ujawniają dokładne różnice atrybutów względem wzorca Git.',
      comparisonTable: {
        title: 'Porównanie mechanizmów wykrywania dryfu i kopii zapasowych w ACI',
        headers: ['Mechanizm', 'Miejsce składowania', 'Zachowuje sekrety/klucze?', 'Najlepsze zastosowanie'],
        rows: [
          ['`configSnapshot`', 'Lokalny klaster APIC', 'Tak (wewnętrzny stan MIT)', 'Szybki Snapshot Diff przed/po zmianie i punktowe wycofanie'],
          ['`configExportP` (Szyfrowany)', 'Zewnętrzny SCP/SFTP (`mgmt:oob`)', 'Tak (z hasłem AES)', 'Odzyskiwanie po awarii (DR) i długoterminowa archiwizacja'],
          ['`configExportP` (Nieszyfrowany)', 'Zewnętrzny SCP/SFTP', 'Nie (hasła/klucze usunięte)', 'Wyłącznie podgląd jawnej topologii — nieprzydatny do DR'],
          ['REST `GET` + Git `diff`', 'Repozytorium Git / CI', 'Konfiguracja JSON/XML', 'Wykrywanie dryfu IaC/GUI w `TEN-PRODUCTION` i Access Policies']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po odtworzeniu klastra APIC z zewnętrznej kopii nie wstają sesje L3OUT-WAN-BGP i odrzucane są logowania TACACS+',
          causes: [
            'Polityka `configExportP` nie posiadała szyfrowania AES (`configGlobalAesPassphrase`), przez co APIC pominął hasła BGP MD5, sekrety TACACS+ i klucze prywatne PKI.',
            'Wszystkie logiczne EPG zostały odtworzone, ale pola z sekretami pozostały puste.'
          ],
          resolution: [
            'Skonfiguruj w `configExportP` silne hasło AES zapisane w PAM EuroForge i zweryfikuj próbny eksport.',
            'Ręcznie uzupełnij brakujące hasła sąsiadów `L3OUT-WAN-BGP` i klucz TACACS+, aby natychmiast przywrócić łączność.'
          ]
        },
        {
          symptom: 'Polecenie `terraform plan` dla TEN-PRODUCTION planuje usunięcie trzech statycznych powiązań `fvRsPathAtt`, które aktualnie przenoszą ruch ERP',
          causes: [
            'Podczas wcześniejszego incydentu P1 inżynier dodał trzy `fvRsPathAtt` ręcznie przez GUI (`trig="gui"`), powodując dryf poza `terraform.tfstate`.',
            'Terraform uznaje te żywe powiązania za niezarządzany nadmiar i chce je skasować zgodnie z kodem HCL.'
          ],
          resolution: [
            'Sprawdź `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'` i potwierdź, że porty są produkcyjnie wymagane.',
            'Zaimportuj żywe `fvRsPathAtt` do `terraform.tfstate` (`terraform import`) i dopisz je do HCL przed uruchomieniem `terraform apply`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między `configSnapshot` a `configExportP` i dlaczego w produkcji potrzebujesz obu?',
          a: 'B1-B2: `configSnapshot` zostaje na klastrze APIC do szybkiego Snapshot Diff i wycofywania zmian, natomiast `configExportP` wysyła szyfrowane kopie na zewnętrzny serwer dla odzyskiwania po katastrofie. Szczegóły Senior: Lokalne `configSnapshot` są idealne przed każdą zmianą CAB, umożliwiając podgląd różnic i wycofanie ograniczone do dzierżawcy (`configRollbackP`). Jeśli jednak wszystkie 3 APIC utracą dyski lub szafę, lokalne migawki giną razem z nimi — stąd obowiązkowe są szyfrowane AES eksporty `configExportP` przez `mgmt:oob` na SFTP. Kontynuacja: Co się dzieje bez szyfrowania AES w `configExportP`? APIC pomija hasła, klucze BGP i prywatne klucze PKI.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak szybko wykryć, że ktoś ominął Ansible/Terraform i wprowadził awaryjną ręczną zmianę w `TEN-PRODUCTION` przez GUI?',
          a: 'B1-B2: Sprawdź `aaaModLR` z filtrem `trig=="gui"` lub uruchom próbny przebieg `ansible-playbook --check` / `terraform plan`. Szczegóły Senior: Zapytanie `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui" and aaa.ModLR.affected*"TEN-PRODUCTION"\'` natychmiast ujawnia użytkownika, czas i `changeSet`. Zestawienie tego z `terraform plan` lub diffem REST `GET` względem Git wykrywa zarówno świeży, jak i starszy dryf. Kontynuacja: Czy należy od razu odpalić `terraform apply`, aby „naprawić” dryf? Nie — najpierw sprawdź, czy ręczna zmiana nie podtrzymuje ruchu produkcyjnego, i wciągnij ją do kodu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego we wdrożeniach `NDO-CLUSTER-01` powstaje groźny dryf, gdy lokalni administratorzy edytują rozciągnięte szablony bezpośrednio na APIC?',
          a: 'B1-B2: Lokalne edycje obiektów zarządzanych przez NDO rozsynchronizowują fabrykę, więc następne wdrożenie z NDO może niespodziewanie nadpisać lub usunąć lokalną zmianę. Szczegóły Senior: W EuroForge `NDO-CLUSTER-01` (`10.250.0.50`) jest właścicielem rozciągniętych schematów (`TEN-PRODUCTION`, `VRF-PROD`). Ręczna modyfikacja kontraktu takiego EPG na `APIC-ALPHA-01` zostaje przyjęta lokalnie, lecz NDO nadal trzyma stary schemat i przy kolejnym deployu nadpisze poprawkę. Kontynuacja: Jak temu zapobiegać? Ograniczyć lokalne uprawnienia RBAC lub uruchomić alerty na `aaaModLR` dla zapisów spoza konta NDO.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier proponuje wycofanie globalnego `configRollbackP` do zeszłomiesięcznej migawki, aby „posprzątać narosły dryf” w `TEN-DEVELOPMENT`. Dlaczego to błędne narzędzie?',
          a: 'B1-B2: Globalne wycofanie cofa całą fabrykę w czasie, niszcząc tygodnie poprawnych zmian we wszystkich dzierżawcach, politykach dostępu i zarządzaniu. Szczegóły Senior: Nawet wycofanie ograniczone do `TEN-DEVELOPMENT` skasowałoby całą legalną pracę wykonaną tam w ciągu miesiąca. Czyszczenie starego dryfu polega na analizie **Snapshot Diff** lub diffu Git JSON, potwierdzeniu braku aktywnego ruchu (`show endpoint`) oraz punktowym usunięciu wyłącznie zbędnych obiektów w zaplanowanym oknie. Kontynuacja: Czy warto zrobić świeży `configSnapshot` przed sprzątaniem? Zawsze — daje bezpieczny punkt powrotu.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt dryfu przez aaaModLR, Snapshot Diff oraz kanoniczne porównywanie JSON',
        objectives: [
          'Wykrywać pozaprocesowe edycje `trig=="gui"` w dzierżawcy zarządzanym przez polityki.',
          'Zweryfikować szyfrowanie AES `configExportP` i kanoniczne porównanie `jq -S` JSON.'
        ],
        steps: [
          'Sprawdź `moquery -c configExportP`, potwierdzając szyfrowanie AES i osiągalność serwera OOB.',
          'Odpytaj `moquery -c aaaModLR -f \'aaa.ModLR.trig=="gui"\'`, aby przejrzeć ostatnie ręczne zmiany w GUI.',
          'Pobierz `uni/tn-TEN-PRODUCTION.json?rsp-subtree=full` przez REST `GET`, posortuj klucze w `jq -S` i porównaj z wzorcem JSON.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-ops-rest-api-queries-json-xml
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-rest-api-queries-json-xml',
    {
      title: 'Автоматизація APIC REST API (GET MO/Class запити, query-target-filter, rsp-subtree=full, JSON проти XML і офлайн-фікстури)',
      designBrief:
        'Будуйте безпечні та передбачувані конвеєри запитів APIC REST API через class/MO-ендпоінти, вирази query-target-filter, семантику JSON/XML та модульні тести на офлайн-фікстурах JSON.',
      overview:
        'Кожен клік у GUI APIC, виклик `moquery` чи завдання Ansible/Terraform перетворюється на **HTTPS REST API** операції до MIT. Для аудитів лише для читання й автоматизації точне обмеження запитів до `/api/node/class/<class>.json` та `/api/node/mo/<dn>.json` (`query-target`, `query-target-filter`, `rsp-subtree`, `rsp-subtree-include`, `order-by`, `page-size`) знижує навантаження на контролер і робить скрипти детермінованими. У EuroForge парсери спершу перевіряють у CI на **офлайн-фікстурах JSON** (`tests/fixtures/*.json`, `Device tested: 0`) до звернення до живого `APIC-ALPHA-01`.',
      keyConcepts: [
        {
          term: 'Запити класів (/api/node/class) проти запитів DN (/api/node/mo)',
          detail: 'Запити класу (`/api/node/class/faultInst.json`) витягують усі екземпляри класу MO у всьому MIT, тоді як запити MO (`/api/node/mo/uni/tn-TEN-PRODUCTION.json`) обмежуються одним піддеревом DN — значно швидше й безпечніше для операцій у межах конкретного тенанта.'
        },
        {
          term: 'Точні параметри запиту (query-target, query-target-filter, rsp-subtree)',
          detail: 'Поєднуйте `query-target=subtree` (нащадки) або `children` із `query-target-filter=and(eq(faultInst.lc,"raised"),ne(faultInst.severity,"cleared"))`. Застосовуйте `rsp-subtree=full` лише до вузьких тенантних DN (ніколи на `/api/node/mo/uni.json`) і додавайте `rsp-subtree-include=faults,health` для телеметрії.'
        },
        {
          term: 'Особливості JSON (масив `imdata`) проти XML (елементи `imdata`)',
          detail: 'JSON повертає `{"totalCount":"...","imdata":[{"fvAEPg":{"attributes":{...},"children":[...]}}]}` — зручно для Python `dict`, `jq` і CI-фікстур. XML (`<imdata><fvAEPg .../></imdata>`) досі трапляється у знімках `configSnapshot` і XPath-інструментах, тому парсер має відповідати суфіксу `.json` або `.xml`.'
        },
        {
          term: 'Офлайн-тестування на фікстурах до живого запуску на APIC',
          detail: 'Ніколи не тестуйте помилки обходу JSON безпосередньо на `APIC-ALPHA-01`. Збережіть знеособлені відповіді `imdata` у локальні фікстури (`fixtures/faultInst_sample.json`) і перевірте граничні випадки в `pytest`/`unittest` (`imdata: []`, відсутній ключ `children`, `totalCount: "0"`) офлайн (`Device tested: 0`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр обмеження REST-запитів APIC і офлайн-валідації в CI',
          detail:
            'Безпечний цикл запитів (`Робоча станція` -> `APIC-ALPHA-01`):\n```\n[1. Офлайн юніт-тест]  tests/fixtures/apic_ten_prod.json --> pytest парсер (0 викликів APIC)\n           |\n[2. Автентифікація]    POST /api/aaaLogin.json -> токен APIC-cookie (оновлення < 600s)\n           |\n[3. Обмежений GET]     GET /api/node/mo/uni/tn-TEN-PRODUCTION.json\n                           ?query-target=subtree&target-subtree-class=fvAEPg\n                           &rsp-subtree-include=health,faults&page-size=100\n           |\n[4. Вихід]             POST /api/aaaLogout.json (охайне закриття сесії)\n```'
        },
        {
          title: 'Чому нескладований `rsp-subtree=full` на `uni` загрожує продуктивності APIC',
          detail: 'Запит `/api/node/mo/uni.json?rsp-subtree=full` змушує `nginx` і `policyMgr` серіалізувати десятки тисяч MO одночасно, перевантажуючи памʼять контролера й викликаючи таймаути. Завжди звужуйте область через `target-subtree-class`, `query-target-filter` та пагінацію `page`/`page-size`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: тестуйте URL запитів `GET` із правами лише на читання (RBAC read-only) та перевіряйте TLS-довіру (`verify=True` до внутрішнього CA EuroForge) перед плановим опитуванням. Операційний ризик: неконтрольовані цикли опитування (щосекундний `faultInst` без `page-size` і `aaaLogout`) вичерпують ліміти активних сесій `aaa` на APIC і гальмують GUI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: запити `GET` не змінюють стан MIT; якщо автоматизований скрипт спричинив навантаження на `nginx`/CPU APIC чи вичерпав сесії, негайно зупиніть cron/CI-завдання на робочій станції, закрийте завислі сесії (`aaaLogout`) і перетестуйте парсер офлайн на фікстурах із пагінацією.'
        }
      ],
      cliTitles: [
        'Робоча станція автоматизації: обмежені APIC REST GET-запити (JSON проти XML і пагінація)',
        'Робоча станція автоматизації: офлайн-тест Python на фікстурі для розбору imdata JSON'
      ],
      expected:
        'Simulated evidence (Device tested: 0): обмежений `GET` повертає пагінований `imdata` у JSON/XML лише з `lc="raised"` або EPG `TEN-PRODUCTION` із `healthInst`; офлайн-тест Python перевіряє обробку порожніх `children` і `imdata` без підключення до `APIC-ALPHA-01`.',
      comparisonTable: {
        title: 'Модифікатори запитів APIC REST та порівняння форматів',
        headers: ['Параметр / формат', 'Поведінка / структура виводу', 'Навантаження на APIC', 'Рекомендована практика'],
        rows: [
          ['`query-target=self`', 'Лише атрибути цільового MO', 'Мінімальне', 'Базовий варіант для перевірки стану одного обʼєкта'],
          ['`query-target=subtree`', 'Цільовий MO та всі нащадки', 'Середнє–високе', 'Поєднуйте з `target-subtree-class` і `page-size`'],
          ['`rsp-subtree=full`', 'Повне вкладене дерево дітей', 'Високе на широких DN', 'Лише на окремих Tenant/AP/BD DN — ніколи на `uni`'],
          ['`.json` проти `.xml`', 'Список словників `imdata` проти XML-дерева', 'Порівнянне', '`.json` для Python/CI; `.xml` для застарілих дифінгів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Python-скрипт телеметрії APIC падає з KeyError: "children" при запиті здоровʼя EPG у TEN-DEVELOPMENT',
          causes: [
            'У JSON-відповідях APIC обʼєкти без дочірніх елементів повністю опускають ключ `"children"` замість того, щоб повертати `"children": []`.',
            'Скрипт тестували лише на ідеальному прикладі, де кожен `fvAEPg` мав дочірні обʼєкти.'
          ],
          resolution: [
            'Використовуйте безпечний доступ (`item["fvAEPg"].get("children", [])`) у всьому коді обходу JSON.',
            'Додайте в CI офлайн-фікстуру (`epg_no_children.json`), щоб перевіряти відсутність `children` і `totalCount="0"` до релізу.'
          ]
        },
        {
          symptom: 'Тривалий скрипт REST-аудиту працює 8 хвилин, а потім усі наступні GET-запити отримують HTTP 403 Forbidden',
          causes: [
            'Стандартний токен `aaaLogin` в APIC спливає через 600 секунд (`10 хвилин`), якщо його не оновлювати через `/api/aaaRefresh.json`.',
            'Або скрипт перевикористав прострочену cookie без повторного входу.'
          ],
          resolution: [
            'Викликайте `GET /api/aaaRefresh.json` до завершення `refreshTimeoutSeconds` (кожні 300–450 с) або обробляйте `403` із контрольованим перелогіном і `aaaLogout`.',
            'Увімкніть `page-size`, щоб великі вибірки вкладалися в час життя токена.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому практична різниця між `/api/node/class/fvAEPg.json` та `/api/node/mo/uni/tn-TEN-PRODUCTION.json?query-target=subtree&target-subtree-class=fvAEPg`?',
          a: 'B1-B2: Класовий запит витягує всі EPG з усіх тенантів фабрики, тоді як запит піддерева MO забирає лише EPG усередині `TEN-PRODUCTION`. Деталі Senior: Обмежені запити `/api/node/mo/...` зменшують навантаження на серіалізацію в APIC, прибирають потребу фільтрувати чужі DN на клієнті та захищають від випадкових операцій над `TEN-DEVELOPMENT` або `common`. Додавання `page=0&page-size=100` запобігає таймаутам. Уточнення: Що додає `rsp-subtree-include=faults,health`? Вкладає активні `faultInst`/`faultDelegate` та `healthInst` прямо у відповідь.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Python-скрипти до APIC у продакшні часто ламаються з `KeyError: "children"` або `403`, хоча перші тести проходили?',
          a: 'B1-B2: APIC не передає ключ `"children"`, коли у вузла немає дочірніх обʼєктів, а токени сесії спливають через 10 хвилин без оновлення. Деталі Senior: JSON-серіалізатор APIC просто опускає `"children"` замість `[]`, тому пряме звернення `obj["children"]` падає на порожніх EPG — обовʼязково пишіть `.get("children", [])`. Крім того, `aaaLogin` діє за замовчуванням `600s` (`refreshTimeoutSeconds`), тож довші скрипти повинні періодично викликати `/api/aaaRefresh.json`. Уточнення: Як зловити баг відсутності `"children"` без живого APIC? Написати офлайн `pytest`-фікстури з порожніми дітьми та `imdata: []`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть ризик продуктивності для `GET /api/node/mo/uni.json?rsp-subtree=full` і як його безпечно замінити.',
          a: 'B1-B2: Запуск `rsp-subtree=full` на корені `uni` змушує APIC вивантажити майже всю конфігурацію фабрики за один раз, перевантажуючи памʼять і викликаючи таймаут. Деталі Senior: У великих фабриках на кшталт `DC-ALPHA` + `DC-BETA` дерево `uni` налічує десятки тисяч обʼєктів тенантів, VMM та доступу. Замість цього вказуйте точний DN (`uni/tn-TEN-PRODUCTION`), обмежуйте `target-subtree-class`, використовуйте `rsp-subtree=children` за можливості й пагінуйте через `page` + `page-size`. Уточнення: Що буде, якщо скрипт відкриє 50 одночасних сесій без `aaaLogout`? Він вичерпає ліміт активних `aaa`-сесій до настання таймауту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як побудувати офлайн-перевірку в CI для REST-автоматизації EuroForge, якщо CI-раннери не мають мережевого доступу до `APIC-ALPHA-01`?',
          a: 'B1-B2: Збережіть знеособлені зразки JSON-відповідей APIC як локальні тестові фікстури та проганяйте юніт-тести парсерів і генераторів запитів офлайн. Деталі Senior: Відокремте транспорт (`requests.Session` / `aaaLogin`) від логіки обробки (розбір `imdata`, валідація прапорців `fvSubnet`, формування корисного навантаження `status="created,modified"`). CI запускає `pytest` із замоканими HTTP-відповідями на `tests/fixtures/*.json`, перевіряючи схему, стійкість до відсутніх ключів і відсутність випадкових `"status": "deleted"` до запуску людиною в CAB. Уточнення: Що слід обовʼязково очистити з фікстур перед комітом у Git? Реальні паролі, токени, приватні ключі й продакшн-секрети.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова пагінованих APIC REST-запитів і офлайн-тестів на фікстурах Python',
        objectives: [
          'Сформувати коректні запити з `query-target-filter`, `target-subtree-class` і `rsp-subtree-include`.',
          'Перевірити логіку розбору JSON офлайн на синтетичних фікстурах `imdata` (`Device tested: 0`).'
        ],
        steps: [
          'Порівняйте структуру `imdata` для `/api/node/class/faultInst.json` і `/api/node/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=full`.',
          'Створіть офлайн-фікстуру з одним `lc="raised"`, одним `retaining` та обʼєктом без ключа `"children"`.',
          'Запустіть `unittest`/`pytest`, переконавшись, що парсер витягує лише `lc="raised"` без `KeyError`.'
        ]
      }
    },
    {
      title: 'Automatyzacja APIC REST API (zapytania GET MO/Class, query-target-filter, rsp-subtree=full, JSON vs XML i fikstury offline)',
      designBrief:
        'Buduj bezpieczne i przewidywalne potoki zapytań APIC REST API przy użyciu końcówek class i MO, wyrażeń query-target-filter, semantyki JSON/XML oraz testów jednostkowych na fiksturach offline.',
      overview:
        'Każde kliknięcie w GUI APIC, wywołanie `moquery` czy zadanie Ansible/Terraform kompiluje się do operacji **HTTPS REST API** na MIT. W audytach tylko do odczytu oraz automatyzacji precyzyjne zawężanie `/api/node/class/<class>.json` i `/api/node/mo/<dn>.json` (`query-target`, `query-target-filter`, `rsp-subtree`, `rsp-subtree-include`, `order-by`, `page-size`) chroni CPU kontrolera i zapewnia determinizm. W EuroForge parsery testuje się najpierw w CI na **fiksturach JSON offline** (`tests/fixtures/*.json`, `Device tested: 0`) przed dotknięciem żywego `APIC-ALPHA-01`.',
      keyConcepts: [
        {
          term: 'Zapytania klas (/api/node/class) vs zapytania DN (/api/node/mo)',
          detail: 'Zapytania klasowe (`/api/node/class/faultInst.json`) pobierają wszystkie obiekty danej klasy w całym MIT, podczas gdy zapytania MO (`/api/node/mo/uni/tn-TEN-PRODUCTION.json`) celują w jedno poddrzewo DN — znacznie szybciej i bezpieczniej dla zadań w konkretnym dzierżawcy.'
        },
        {
          term: 'Precyzyjne parametry zapytań (query-target, query-target-filter, rsp-subtree)',
          detail: 'Łącz `query-target=subtree` (potomkowie) lub `children` z `query-target-filter=and(eq(faultInst.lc,"raised"),ne(faultInst.severity,"cleared"))`. Stosuj `rsp-subtree=full` wyłącznie na wąskich DN dzierżawców (nigdy na `/api/node/mo/uni.json`) i dodawaj `rsp-subtree-include=faults,health` dla telemetrii.'
        },
        {
          term: 'Różnice JSON (tablica `imdata`) vs XML (elementy `imdata`)',
          detail: 'JSON zwraca `{"totalCount":"...","imdata":[{"fvAEPg":{"attributes":{...},"children":[...]}}]}` — idealny dla słowników Pythona, `jq` i fikstur CI. XML (`<imdata><fvAEPg .../></imdata>`) nadal występuje w eksportach `configSnapshot` i narzędziach XPath, więc parser musi pasować do rozszerzenia `.json` lub `.xml`.'
        },
        {
          term: 'Testowanie na fiksturach offline przed uruchomieniem na APIC',
          detail: 'Nigdy nie debuguj błędów przechodzenia JSON bezpośrednio na `APIC-ALPHA-01`. Zapisz zanonimizowane odpowiedzi `imdata` w lokalnych fiksturach (`fixtures/faultInst_sample.json`) i przetestuj w `pytest`/`unittest` przypadki brzegowe (`imdata: []`, brak klucza `children`, `totalCount: "0"`) offline (`Device tested: 0`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok zawężania zapytań APIC REST i walidacji offline w CI',
          detail:
            'Bezpieczny przepływ zapytań (`Stacja automatyzacji` -> `APIC-ALPHA-01`):\n```\n[1. Test jednostkowy offline] tests/fixtures/apic_ten_prod.json --> parser pytest (0 wywołań APIC)\n           |\n[2. Uwierzytelnienie]       POST /api/aaaLogin.json -> token APIC-cookie (odśwież < 600s)\n           |\n[3. Zawężony GET]           GET /api/node/mo/uni/tn-TEN-PRODUCTION.json\n                                ?query-target=subtree&target-subtree-class=fvAEPg\n                                &rsp-subtree-include=health,faults&page-size=100\n           |\n[4. Wylogowanie]            POST /api/aaaLogout.json (czyste zamknięcie sesji)\n```'
        },
        {
          title: 'Dlaczego nieograniczone `rsp-subtree=full` na `uni` zagraża wydajności APIC',
          detail: 'Wywołanie `/api/node/mo/uni.json?rsp-subtree=full` zmusza `nginx` i `policyMgr` do jednoczesnej serializacji dziesiątek tysięcy MO, wysycając pamięć kontrolera i powodując przekroczenia czasu HTTPS. Zawsze zawężaj zakres przez `target-subtree-class`, `query-target-filter` i stronicowanie `page`/`page-size`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: testuj adresy `GET` kontem RBAC tylko do odczytu oraz wymuszaj zaufanie TLS (`verify=True` wobec wewnętrznego CA EuroForge) przed uruchomieniem harmonogramu odpytywania. Ryzyko operacyjne: niekontrolowane pętle odpytywania (co sekundę `faultInst` bez `page-size` i `aaaLogout`) wyczerpują limity sesji `aaa` w APIC i spowalniają GUI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapytania `GET` nie modyfikują stanu MIT; jeśli skrypt odpytujący obciąży `nginx`/CPU APIC lub wyczerpie limit sesji, natychmiast zatrzymaj zadanie cron/CI na stacji automatyzacji, zamknij wiszące sesje (`aaaLogout`) i popraw parser offline na fiksturach ze stronicowaniem.'
        }
      ],
      cliTitles: [
        'Stacja automatyzacji: zawężone zapytania APIC REST GET (JSON vs XML i stronicowanie)',
        'Stacja automatyzacji: test offline w Pythonie na fiksturze dla parsowania imdata JSON'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zawężony `GET` zwraca stronicowany `imdata` w JSON/XML zawierający wyłącznie błędy `lc="raised"` lub EPG `TEN-PRODUCTION` z `healthInst`; test offline w Pythonie potwierdza obsługę braku `children` i pustych `imdata` bez kontaktu z `APIC-ALPHA-01`.',
      comparisonTable: {
        title: 'Modyfikatory zapytań APIC REST oraz porównanie formatów',
        headers: ['Parametr / format', 'Zachowanie / struktura wyjścia', 'Koszt dla kontrolera', 'Zalecana praktyka'],
        rows: [
          ['`query-target=self`', 'Zwraca tylko atrybuty docelowego MO', 'Minimalny', 'Domyślny wybór do sprawdzania jednego obiektu'],
          ['`query-target=subtree`', 'Zwraca docelowy MO oraz potomków', 'Średni–wysoki', 'Łącz z `target-subtree-class` i `page-size`'],
          ['`rsp-subtree=full`', 'Zagnieżdża pełną hierarchię dzieci', 'Wysoki przy szerokim DN', 'Ogranicz do jednego Tenant/AP/BD — nigdy na `uni`'],
          ['`.json` vs `.xml`', 'Lista słowników `imdata` vs drzewo XML', 'Zbliżony', '`.json` dla Pythona/CI; `.xml` dla starszych porównań']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt telemetrii Python APIC przerywa działanie z KeyError: "children" przy odpytywaniu zdrowia EPG w TEN-DEVELOPMENT',
          causes: [
            'W odpowiedziach `.json` APIC obiekty bez dzieci całkowicie pomijają klucz `"children"`, zamiast zwracać `"children": []`.',
            'Skrypt przetestowano wyłącznie na optymistycznym przykładzie, gdzie każdy `fvAEPg` posiadał obiekty potomne.'
          ],
          resolution: [
            'Stosuj bezpieczne pobieranie (`item["fvAEPg"].get("children", [])`) w całej logice przechodzenia JSON.',
            'Dodaj do CI fiksturę offline (`epg_no_children.json`), aby wyłapywać brak `children` oraz `totalCount="0"` przed wdrożeniem.'
          ]
        },
        {
          symptom: 'Długo działający skrypt audytu REST działa 8 minut, po czym każde kolejne wywołanie GET dostaje HTTP 403 Forbidden',
          causes: [
            'Domyślny token `aaaLogin` wygasa po 600 sekundach (`10 minut`), jeśli nie zostanie odświeżony przez `/api/aaaRefresh.json`.',
            'Lub skrypt używał wygasłego ciasteczka bez ponownego logowania.'
          ],
          resolution: [
            'Wywołuj `GET /api/aaaRefresh.json` przed upływem `refreshTimeoutSeconds` (co 300–450 s) lub obsługuj `403` kontrolowanym ponownym logowaniem i `aaaLogout`.',
            'Ustaw `page-size`, aby duże audyty kończyły się przed wygaśnięciem tokenu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest praktyczna różnica między `/api/node/class/fvAEPg.json` a `/api/node/mo/uni/tn-TEN-PRODUCTION.json?query-target=subtree&target-subtree-class=fvAEPg`?',
          a: 'B1-B2: Zapytanie klasowe pobiera wszystkie EPG ze wszystkich dzierżawców fabryki, a zapytanie poddrzewa MO pobiera wyłącznie EPG wewnątrz `TEN-PRODUCTION`. Szczegóły Senior: Zawężone zapytania `/api/node/mo/...` zmniejszają obciążenie serializacji po stronie APIC, eliminują konieczność filtrowania obcych DN po stronie klienta i chronią przed przypadkowym naruszeniem `TEN-DEVELOPMENT` lub `common`. Dodanie `page=0&page-size=100` zapobiega przekroczeniom czasu. Kontynuacja: Co dodaje parametr `rsp-subtree-include=faults,health`? Dołącza aktywne obiekty `faultInst`/`faultDelegate` i `healthInst` bezpośrednio do odpowiedzi.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego skrypty Python APIC często kończą się w produkcji błędem `KeyError: "children"` lub `403`, mimo że wstępne testy przeszły?',
          a: 'B1-B2: APIC pomija klucz `"children"`, gdy obiekt nie ma dzieci, a tokeny sesji wygasają po 10 minutach bez odświeżenia. Szczegóły Senior: Serializator JSON w APIC nie emituje pustej listy `[]`, więc bezpośredni odczyt `obj["children"]` wysypuje się na nowych EPG — obowiązkowe jest `.get("children", [])`. Ponadto token `aaaLogin` ma domyślnie `600s` ważności (`refreshTimeoutSeconds`), więc dłuższe skrypty muszą wywoływać `/api/aaaRefresh.json`. Kontynuacja: Jak wykryć problem braku `"children"` bez żywego APIC? Przygotować testy `pytest` z fiksturami offline mającymi puste dzieci i `imdata: []`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij ryzyko wydajnościowe wywołania `GET /api/node/mo/uni.json?rsp-subtree=full` oraz sposób jego bezpiecznego zastąpienia.',
          a: 'B1-B2: Uruchomienie `rsp-subtree=full` na korzeniu `uni` wymusza na APIC zrzut niemal całej konfiguracji fabryki naraz, co obciąża pamięć kontrolera i powoduje timeouty. Szczegóły Senior: W dużych fabrykach takich jak `DC-ALPHA` + `DC-BETA` drzewo `uni` zawiera dziesiątki tysięcy obiektów dzierżawców, VMM i polityk dostępu. Zamiast tego kieruj zapytania w dokładny DN (`uni/tn-TEN-PRODUCTION`), zawężaj `target-subtree-class`, używaj `rsp-subtree=children`, gdy wystarczy jeden poziom, oraz stronicuj przez `page` i `page-size`. Kontynuacja: Co się dzieje, gdy skrypt otworzy 50 równoległych sesji bez `aaaLogout`? Wyczerpie limity sesji `aaa` do czasu ich wygaśnięcia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zaprojektować zestaw testów offline w CI dla automatyzacji REST EuroForge, gdy agenty CI nie mają dostępu sieciowego do `APIC-ALPHA-01`?',
          a: 'B1-B2: Zapisz zanonimizowane przykładowe odpowiedzi JSON z APIC jako lokalne fikstury testowe i uruchamiaj testy jednostkowe parserów oraz generatorów payloadów offline. Szczegóły Senior: Oddziel warstwę transportu (`requests.Session` / `aaaLogin`) od logiki domenowej (parsowanie `imdata`, walidacja flag `fvSubnet`, budowanie `status="created,modified"`). CI uruchamia `pytest` z mockami HTTP ładującymi `tests/fixtures/*.json`, weryfikując poprawność schematu, odporność na brakujące klucze i brak niezamierzonych `"status": "deleted"` przed wykonaniem w oknie CAB. Kontynuacja: Jakie dane trzeba bezwzględnie wyczyścić z fikstur przed wrzuceniem do Git? Prawdziwe hasła, tokeny sesji, klucze prywatne i sekrety produkcyjne.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa stronicowanych zapytań APIC REST i testów offline w Pythonie na fiksturach',
        objectives: [
          'Konstruować bezpieczne zapytania z `query-target-filter`, `target-subtree-class` oraz `rsp-subtree-include`.',
          'Zweryfikować logikę parsowania JSON offline na syntetycznych fiksturach `imdata` (`Device tested: 0`).'
        ],
        steps: [
          'Porównaj strukturę `imdata` dla `/api/node/class/faultInst.json` oraz `/api/node/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=full`.',
          'Utwórz fiksturę offline zawierającą jeden `lc="raised"`, jeden `retaining` oraz obiekt bez klucza `"children"`.',
          'Uruchom `unittest`/`pytest`, sprawdzając, czy parser wybiera wyłącznie `lc="raised"` bez błędu `KeyError`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-ops-python-ansible-terraform-iac
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-python-ansible-terraform-iac',
    {
      title: 'Корпоративний IaC для ACI: патерни Python SDK/Requests, Ansible cisco.aci проти Terraform CiscoDevNet/aci та межі володіння станом',
      designBrief:
        'Обирайте правильний інструмент автоматизації для кожного шару ACI в EuroForge DC-ALPHA та запроваджуйте жорсткі межі володіння станом MO між Python, Ansible cisco.aci, Terraform CiscoDevNet/aci і NDO.',
      overview:
        'Автоматизація Cisco ACI зазнає катастрофічних збоїв не через синтаксичні помилки, а через **конфлікти розділеного володіння** — коли Terraform керує `fvTenant TEN-PRODUCTION`, Ansible пушить туди контракти `fvAEPg`, а `NDO-CLUSTER-01` перезаписує розтягнуті схеми. Розуміння сильних сторін **Python `requests`**, **Ansible `cisco.aci`** (безстанових декларативних модулів із резервом `aci_rest`) і **Terraform `CiscoDevNet/aci`** (суворого графа життєвого циклу `terraform.tfstate`) дозволяє вибудувати безпечні кордони без ризику випадкового видалення продакшн-обʼєктів.',
      keyConcepts: [
        {
          term: 'Патерни Python `requests` / SDK (аудит, телеметрія та кастомні сценарії)',
          detail: 'Python `requests.Session` ідеальний для **перевірок лише для читання** (аудит дрейфу, звіти ємності TCAM, збагачення `faultInst`), передзмінної валідації та нестандартних пакетних задач без підтримки важких файлів стану. Чистий REST JSON поверх `requests` дає повний контроль над таймаутами й `aaaRefresh`.'
        },
        {
          term: 'Колекція Ansible `cisco.aci` (ідемпотентність без стану та Day-2 операції)',
          detail: 'Модулі `cisco.aci` (`aci_tenant`, `aci_bd`, `aci_epg`, `aci_epg_to_contract`, `aci_rest`) щоразу опитують живий APIC і застосовують дельту ідемпотентно (`state: present` / `absent`). Без локального state-файлу Ansible легко співіснує з brownfield-середовищем і підтримує сухий прогін `--check --diff`.'
        },
        {
          term: 'Провайдер Terraform `CiscoDevNet/aci` (суворий життєвий цикл і state-граф)',
          detail: 'Terraform зберігає кожен створений MO у `terraform.tfstate`, будує граф залежностей і автоматично **видаляє** ресурси, прибрані з `.tf`-файлів. Це потребує жорсткої ізоляції (`prevent_destroy = true` на VRF/BD `TEN-PRODUCTION`) та віддаленого блокування стану.'
        },
        {
          term: 'Золоте правило: одне джерело істини на піддерево MO',
          detail: 'Ніколи не давайте двом інструментам керувати одним MO чи циклом життя батько-дитина. В EuroForge: **Terraform** (або **NDO**) володіє базовими тенантами/VRF/BD (`TEN-DEVELOPMENT`), **Ansible `cisco.aci`** виконує Day-2 привʼязки портів і обслуговування, а **Python** проводить read-only аудит.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця володіння станом IaC EuroForge по шарах фабрики',
          detail:
            'Чітке розмежування відповідальності (`APIC-ALPHA-01` MIT):\n```\n  [NDO-CLUSTER-01]          --> Володіє Multi-Site розтягнутими тенантами/VRF/глобальними контрактами\n  [Terraform CiscoDevNet]   --> Володіє локальною базою greenfield (TEN-DEVELOPMENT, VRF-DEV)\n  [Ansible cisco.aci]       --> Виконує Day-2 привʼязки портів / GIR-групи (state: present)\n  [Python requests (RO)]    --> Аудит faultInst, eqptcapacity, aaaModLR і JSON-дрейфу (Read-Only)\n  * ПРАВИЛО: Жодного перетину володіння MO між Terraform .tfstate і NDO/Ansible!\n```'
        },
        {
          title: 'Пастка `status="deleted"` у Terraform і ризик перейменування ресурсів',
          detail: 'Якщо Terraform керує `aci_application_epg`, а інший скрипт змінює його атрибути поза станом, `terraform apply` примусово відкотить їх. Ба більше, просте перейменування блоку ресурсу в HCL без `moved {}` запускає **знищення і перестворення**, миттєво скидаючи `fvRsPathAtt` та `zoning-rule` у TCAM!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди перевіряйте `terraform plan` (на відсутність `-/+ destroy and then create replacement` чи `- destroy`) або `ansible-playbook --check --diff` і робіть `configSnapshot` APIC перед запуском IaC. Операційний ризик: запуск Terraform проти brownfield `TEN-PRODUCTION` під керуванням `NDO-CLUSTER-01` без імпорту чи розмежування може видалити `VRF-PROD` або `BD-WEB-101`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: не видаляйте збійний ресурс Terraform вручну в GUI APIC, поки він є у state; замість цього відкотіть коміт у Git, перевірте план через `terraform plan`, або відновіть передзмінний `configSnapshot` (`configRollbackP` у межах ураженого тенанта) з подальшим `terraform refresh` / `import`.'
        }
      ],
      cliTitles: [
        'Робоча станція автоматизації: сухий прогін Ansible cisco.aci (--check --diff) для привʼязки порту',
        'Робоча станція автоматизації: перевірка Terraform CiscoDevNet/aci plan із захистом prevent_destroy'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ansible-playbook --check --diff` показує точну дельту `fvRsPathAtt` для `Node 113 Eth1/5` без зміни `APIC-ALPHA-01`; `terraform plan` підтверджує відсутність небажаних дій `- destroy` чи `-/+ replace` щодо `VRF-DEV` перед виконанням у CAB.',
      comparisonTable: {
        title: 'Порівняння Python, Ansible cisco.aci та Terraform CiscoDevNet/aci',
        headers: ['Критерій', 'Python `requests`', 'Ansible `cisco.aci`', 'Terraform `CiscoDevNet/aci`'],
        rows: [
          ['Модель стану', 'Без стану (власний код)', 'Без стану (живий запит APIC на кожному кроці)', 'Зі станом (граф `terraform.tfstate`)'],
          ['Сумісність із Brownfield', 'Висока (точкові `GET`/`POST`)', 'Висока (торкається лише описаних MO)', 'Низька без `terraform import` / `data` джерел'],
          ['Попередній перегляд (Dry-Run)', 'Власна read-only логіка', 'Вбудований `--check --diff`', '`terraform plan` із графом залежностей'],
          ['Ідеальна роль в EuroForge', 'Аудити, звіти дрейфу, телеметрія', 'Day-2 привʼязки портів, GIR/обслуговування', 'Розгортання нових тенантів/BD/Access з нуля']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Запуск `terraform apply` для додавання нового EPG у TEN-DEVELOPMENT планує знищити і заново створити `BD-DEV-201`',
          causes: [
            'Ідентифікатор ресурсу в HCL перейменували (наприклад, `bd_201` -> `bd_dev`) без блока `moved {}`, або змінився незмінний батьківський DN.',
            'Без `prevent_destroy = true` Terraform видалить `BD-DEV-201` і розірве всі активні підключення під час застосування.'
          ],
          resolution: [
            'Негайно зупиніться — ніколи не погоджуйте `terraform plan` із `-/+` або `- destroy` на живих BD чи VRF.',
            'Додайте блок `moved { from = ... to = ... }` (або `terraform state mv`), встановіть `lifecycle { prevent_destroy = true }` на базових `fvTenant`/`fvCtx`/`fvBD` і повторіть `terraform plan`.'
          ]
        },
        {
          symptom: 'Плейбук Ansible `cisco.aci` проходить у режимі `--check`, але падає під час реального запуску з помилкою підпису або 400 у `aci_rest`',
          causes: [
            'Сертифікатна автентифікація (`private_key` + `certificate_name`) зіткнулася зі зсувом часу на робочій станції або сирий JSON у `aci_rest` мав помилку в `dn`/атрибуті.',
            'Режим `--check` пропускає частину серверних перевірок звʼязків MIT, які спрацьовують лише при реальному `POST`.'
          ],
          resolution: [
            'Перевірте NTP-синхронізацію між робочою станцією та `APIC-ALPHA-01` для підписів `APIC-Request-Signature`.',
            'Валідуйте сирий JSON `aci_rest` офлайн за схемою MIM і віддавайте перевагу типізованим модулям (`aci_bd`, `aci_epg`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли EuroForge варто обирати Ansible `cisco.aci` замість Terraform `CiscoDevNet/aci` для автоматизації ACI?',
          a: 'B1-B2: Terraform кращий для створення і керування життєвим циклом базової інфраструктури, а Ansible — для Day-2 операцій, підключення портів і brownfield-середовищ без центрального state-файлу. Деталі Senior: Оскільки Terraform видаляє все, що прибрали з коду, він ідеальний для нових ізольованих стеків (`TEN-DEVELOPMENT`, `VRF-DEV`, `BD-DEV-201`). Натомість Ansible `cisco.aci` змінює лише конкретні MO (`state: present`), тому безпечніший для заявок на привʼязку портів (`aci_static_binding_to_epg`) або сценаріїв GIR. Уточнення: Коли чистий Python `requests` кращий за обидва? Для швидких read-only аудитів, перевірки дрейфу і збору телеметрії.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що станеться, якщо Terraform керує `TEN-PRODUCTION`, а оператор додає контракт EPG через Ansible `cisco.aci` чи GUI APIC?',
          a: 'B1-B2: Якщо Terraform не ізольований від тих дочірніх MO, він почне конфліктувати за атрибути або відкотить ручні правки під час наступного запуску. Деталі Senior: Коли Terraform володіє перекритим `aci_epg_to_contract` чи батьківським ресурсом, `terraform plan` бачить позапроцесні зміни як дрейф і намагається їх стерти, а видалення батька знищить і дочірні обʼєкти Ansible. Чітко розділяйте зони відповідальності (наприклад, `data`-блоки для читання `TEN-PRODUCTION` у Terraform і окреме керування `fvRsPathAtt` в Ansible). Уточнення: Який мета-аргумент Terraform блокує випадкове видалення критичних VRF/BD? `lifecycle { prevent_destroy = true }`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому перейменування ресурсу в HCL-файлі Terraform викликає збій у ACI без правильної роботи зі станом?',
          a: 'B1-B2: Terraform сприймає нове імʼя блоку як команду «видалити старий обʼєкт і створити новий», що миттєво обриває живі Bridge Domain чи EPG. Деталі Senior: У ACI видалення і перестворення `aci_bridge_domain` (`BD-WEB-101`) або `aci_l3_outside` (`L3OUT-WAN-BGP`) скидає таблиці `policyelem`, рве eBGP із `WAN-RTR-01` і відключає кінцеві точки `EPG-WEB`. Завжди перевіряйте `terraform plan` на `-/+` і використовуйте `moved {}` чи `terraform state mv` при рефакторингу коду. Уточнення: Що буде в Ansible, якщо змінити `name` YAML-завдання? Нічого — Ansible привʼязується до APIC DN (`tenant`, `bd`), а не до назви кроку.',
          difficulty: 'Senior'
        },
        {
          q: 'У `DC-ALPHA` оркестратор `NDO-CLUSTER-01` розгортає розтягнуті схеми `TEN-PRODUCTION`. Команда DevOps просить запускати Terraform напряму проти `APIC-ALPHA-01` для контрактів `TEN-PRODUCTION`. Ваша відповідь?',
          a: 'B1-B2: Заборонити прямі записи Terraform на `APIC-ALPHA-01` для обʼєктів під керуванням NDO; націлювати автоматизацію на API/провайдер NDO або виділити локальний нерозтягнутий тенант. Деталі Senior: Запис Terraform прямо в `APIC-ALPHA-01` для схем NDO створює тристоронній конфлікт між `terraform.tfstate`, базою схем NDO та MIT на APIC — наступний деплой NDO перетре контракти Terraform, а `terraform apply` почне воювати з NDO. Для розтягнутих політик єдиним джерелом істини має бути **NDO (`CiscoDevNet/mso`)**. Уточнення: Чи безпечно використовувати в Terraform лише читальні `data "aci_tenant"` до `APIC-ALPHA-01`? Так — `data`-джерела лише читають без володіння станом.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння Ansible --check --diff і Terraform Plan із межами володіння станом',
        objectives: [
          'Перевірити поведінку сухого прогону Ansible `cisco.aci` проти графа стану `terraform plan`.',
          'Застосувати `prevent_destroy = true` і читальні `data`-джерела для уникнення колізій між інструментами.'
        ],
        steps: [
          'Опишіть задачу Ansible `cisco.aci` для привʼязки `EPG-WEB` (`vlan-101`) на `Node 113` і перевірте логіку `--check --diff`.',
          'Розгляньте HCL-блок Terraform для `VRF-DEV` із `lifecycle { prevent_destroy = true }` та `data "aci_tenant"` для `TEN-PRODUCTION`.',
          'Сформуйте матрицю володіння між `NDO-CLUSTER-01`, Terraform, Ansible та читальними скриптами Python.'
        ]
      }
    },
    {
      title: 'Korporacyjny IaC dla ACI: wzorce Python SDK/Requests, Ansible cisco.aci vs Terraform CiscoDevNet/aci i granice własności stanu',
      designBrief:
        'Dobieraj właściwe narzędzie automatyzacji do każdej warstwy ACI w EuroForge DC-ALPHA i egzekwuj ścisłe granice własności MO między Pythonem, Ansible cisco.aci, Terraform CiscoDevNet/aci i NDO.',
      overview:
        'Automatyzacja Cisco ACI zawodzi krytycznie nie przez literówki, lecz przez **konflikty współdzielonej własności** — gdy Terraform zarządza `fvTenant TEN-PRODUCTION`, Ansible dopisuje tam kontrakty `fvAEPg`, a `NDO-CLUSTER-01` nadpisuje rozciągnięte schematy. Zrozumienie, gdzie najlepiej sprawdza się **czysty Python `requests`**, **Ansible `cisco.aci`** (bezstanowe moduły deklaratywne z zapasem `aci_rest`) oraz **Terraform `CiscoDevNet/aci`** (ścisły graf cyklu życia `terraform.tfstate`), pozwala wyznaczyć twarde granice chroniące produkcję przed przypadkowym usunięciem.',
      keyConcepts: [
        {
          term: 'Wzorce Python `requests` / SDK (audyty, telemetria i własne przepływy)',
          detail: 'Python `requests.Session` świetnie nadaje się do **audytów tylko do odczytu** (kontrola dryfu, raporty zajętości TCAM, wzbogacanie `faultInst`), walidacji przed zmianą oraz zadań wsadowych bez ciężkich plików stanu. Czysty REST JSON na `requests` daje pełną kontrolę nad limitami czasu i `aaaRefresh`.'
        },
        {
          term: 'Kolekcja Ansible `cisco.aci` (bezstanowa idempotencja i operacje Day-2)',
          detail: 'Moduły `cisco.aci` (`aci_tenant`, `aci_bd`, `aci_epg`, `aci_epg_to_contract`, `aci_rest`) przy każdym uruchomieniu odpytują żywy APIC i wdrażają deltę idempotentnie (`state: present` / `absent`). Brak lokalnego pliku stanu ułatwia pracę na środowiskach brownfield i obsługuje próbne `--check --diff`.'
        },
        {
          term: 'Provider Terraform `CiscoDevNet/aci` (ścisły cykl życia i graf stanu)',
          detail: 'Terraform zapisuje każdy utworzony MO w `terraform.tfstate`, buduje graf zależności i automatycznie **usuwa** zasoby wykasowane z plików `.tf`. Wymaga to twardej izolacji (`prevent_destroy = true` dla VRF/BD w `TEN-PRODUCTION`) oraz zdalnego blokowania stanu.'
        },
        {
          term: 'Złota zasada: jedno źródło prawdy na poddrzewo MO',
          detail: 'Nigdy nie pozwalaj dwóm narzędziom zarządzać tym samym MO ani zależnością rodzic-dziecko. W EuroForge: **Terraform** (lub **NDO**) odpowiada za fundamenty greenfield (`TEN-DEVELOPMENT`), **Ansible `cisco.aci`** realizuje wiązania portów Day-2 i konserwacje, a **Python** wykonuje odczytowe audyty zgodności.'
        }
      ],
      architectureDetails: [
        {
          title: 'Matryca własności stanu IaC EuroForge dla warstw fabryki',
          detail:
            'Czysty podział odpowiedzialności (`APIC-ALPHA-01` MIT):\n```\n  [NDO-CLUSTER-01]          --> Właściciel rozciągniętych Tenant/VRF/Global Contracts Multi-Site\n  [Terraform CiscoDevNet]   --> Właściciel lokalnych fundamentów greenfield (TEN-DEVELOPMENT, VRF-DEV)\n  [Ansible cisco.aci]       --> Realizuje Day-2 wiązania portów / grupy GIR (state: present)\n  [Python requests (RO)]    --> Audyt faultInst, eqptcapacity, aaaModLR i dryfu JSON (tylko odczyt)\n  * ZASADA: Zero nakładania własności MO między Terraform .tfstate a NDO/Ansible!\n```'
        },
        {
          title: 'Pułapka `status="deleted"` w Terraform i ryzyko zmiany nazw bloków',
          detail: 'Jeśli Terraform zarządza `aci_application_epg`, a inny skrypt zmieni go poza stanem, `terraform apply` wymusi cofnięcie zmian. Co więcej, zwykła zmiana nazwy zasobu w HCL bez bloku `moved {}` wyzwala **usunięcie i ponowne utworzenie**, natychmiast czyszcząc `fvRsPathAtt` oraz `zoning-rule` w sprzętowym TCAM!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze weryfikuj `terraform plan` (szukając `-/+ destroy and then create replacement` lub `- destroy`) albo `ansible-playbook --check --diff` oraz wykonaj `configSnapshot` APIC przed każdym wdrożeniem IaC. Ryzyko operacyjne: uruchomienie Terraform na istniejącym `TEN-PRODUCTION` zarządzanym przez `NDO-CLUSTER-01` bez importu czy rozdzielenia stanu grozi skasowaniem `VRF-PROD` lub `BD-WEB-101`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nie usuwaj uszkodzonego zasobu Terraform ręcznie w GUI APIC, dopóki figuruje on w stanie; zamiast tego wycofaj commit w Git, sprawdź deltę w `terraform plan` albo przywróć przedzmianowy `configSnapshot` (`configRollbackP` na właściwym dzierżawcy) i wykonaj `terraform refresh` / `import`.'
        }
      ],
      cliTitles: [
        'Stacja automatyzacji: próbny przebieg Ansible cisco.aci (--check --diff) dla statycznego wiązania portu',
        'Stacja automatyzacji: weryfikacja planu Terraform CiscoDevNet/aci z blokadą prevent_destroy'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ansible-playbook --check --diff` prezentuje dokładną deltę `fvRsPathAtt` dla `Node 113 Eth1/5` bez modyfikacji `APIC-ALPHA-01`; `terraform plan` potwierdza brak niepożądanych akcji `- destroy` lub `-/+ replace` na `VRF-DEV` przed zatwierdzeniem CAB.',
      comparisonTable: {
        title: 'Porównanie Python, Ansible cisco.aci oraz Terraform CiscoDevNet/aci',
        headers: ['Kryterium', 'Python `requests`', 'Ansible `cisco.aci`', 'Terraform `CiscoDevNet/aci`'],
        rows: [
          ['Model stanu', 'Bezstanowy (własny kod)', 'Bezstanowy (odpytywanie APIC przy każdym zadaniu)', 'Stanowy (graf `terraform.tfstate`)'],
          ['Tolerancja Brownfield', 'Wysoka (punktowe `GET`/`POST`)', 'Wysoka (dotyka tylko zadeklarowanych MO)', 'Niska bez `terraform import` / źródeł `data`'],
          ['Podgląd próbny (Dry-Run)', 'Własna logika tylko do odczytu', 'Wbudowany `--check --diff`', '`terraform plan` z grafem zależności'],
          ['Idealna rola w EuroForge', 'Audyty, raporty dryfu, telemetria', 'Wiązania portów Day-2, zadania GIR', 'Budowa nowych dzierżawców/BD/Access od zera']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Uruchomienie `terraform apply` w celu dodania nowego EPG w TEN-DEVELOPMENT planuje zniszczenie i odtworzenie `BD-DEV-201`',
          causes: [
            'Zmieniono identyfikator zasobu w HCL (np. `bd_201` -> `bd_dev`) bez bloku `moved {}` albo zmieniono niezmienny DN rodzica.',
            'Bez `prevent_destroy = true` Terraform usunie `BD-DEV-201` i rozłączy aktywne punkty końcowe podczas wdrożenia.'
          ],
          resolution: [
            'Zatrzymaj się natychmiast — nigdy nie akceptuj `terraform plan` pokazującego `-/+` lub `- destroy` na działających BD czy VRF.',
            'Dodaj blok `moved { from = ... to = ... }` (lub `terraform state mv`), ustaw `lifecycle { prevent_destroy = true }` na bazowych `fvTenant`/`fvCtx`/`fvBD` i powtórz `terraform plan`.'
          ]
        },
        {
          symptom: 'Playbook Ansible `cisco.aci` przechodzi w trybie `--check`, ale zawodzi przy właściwym uruchomieniu z błędem podpisu lub 400 w `aci_rest`',
          causes: [
            'Uwierzytelnianie certyfikatem (`private_key` + `certificate_name`) napotkało dryf zegara na stacji roboczej lub surowy JSON w `aci_rest` zawierał literówkę w `dn`/atrybucie.',
            'Tryb `--check` pomija część walidacji relacji MIT po stronie serwera, które uruchamiają się dopiero przy `POST`.'
          ],
          resolution: [
            'Sprawdź synchronizację NTP między stacją roboczą a `APIC-ALPHA-01` dla podpisu `APIC-Request-Signature`.',
            'Waliduj surowe ładunki `aci_rest` offline i preferuj typowane moduły (`aci_bd`, `aci_epg`) zamiast surowego `aci_rest`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy EuroForge powinno wybrać Ansible `cisco.aci` zamiast Terraform `CiscoDevNet/aci` do automatyzacji ACI?',
          a: 'B1-B2: Terraform służy do budowania i zarządzania pełnym cyklem życia fundamentów, natomiast Ansible lepiej obsługuje operacje Day-2, wiązania portów oraz środowiska brownfield bez centralnego pliku stanu. Szczegóły Senior: Ponieważ Terraform kasuje wszystko usunięte z kodu, świetnie sprawdza się przy nowych stosach (`TEN-DEVELOPMENT`, `VRF-DEV`, `BD-DEV-201`). Ansible `cisco.aci` modyfikuje wyłącznie wskazane MO (`state: present`), dzięki czemu jest bezpieczniejszy przy zgłoszeniach portowych (`aci_static_binding_to_epg`) czy automatyzacji GIR. Kontynuacja: Kiedy czysty Python `requests` jest lepszy od obu? Do szybkich audytów tylko do odczytu, wykrywania dryfu i agregacji telemetrii.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie, jeśli Terraform zarządza `TEN-PRODUCTION`, a operator doda kontrakt EPG przez Ansible `cisco.aci` lub GUI APIC?',
          a: 'B1-B2: Jeśli Terraform nie jest odizolowany od tych obiektów potomnych, dojdzie do konfliktów atrybutów lub nadpisania zmian ręcznych przy kolejnym uruchomieniu. Szczegóły Senior: Gdy Terraform jest właścicielem wspólnego `aci_epg_to_contract` lub obiektu nadrzędnego, `terraform plan` traktuje zmiany spoza stanu jako dryf i je cofa, a usunięcie rodzica kasuje też obiekty utworzone przez Ansible. Granice muszą być ścisłe (np. odczytowe `data` w Terraform dla `TEN-PRODUCTION` i osobne zarządzanie `fvRsPathAtt` w Ansible). Kontynuacja: Jaki meta-argument Terraform blokuje przypadkowe skasowanie krytycznych VRF i BD? `lifecycle { prevent_destroy = true }`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego zmiana nazwy zasobu w pliku HCL Terraform powoduje przerwę w ACI bez odpowiedniej migracji stanu?',
          a: 'B1-B2: Terraform interpretuje nową nazwę bloku jako „usuń stary obiekt i utwórz nowy”, co na chwilę zrywa żywe Bridge Domain lub EPG. Szczegóły Senior: W ACI usunięcie i odtworzenie `aci_bridge_domain` (`BD-WEB-101`) lub `aci_l3_outside` (`L3OUT-WAN-BGP`) czyści tablice `policyelem`, zrywa sesje eBGP z `WAN-RTR-01` i rozłącza hosty `EPG-WEB`. Zawsze sprawdzaj `terraform plan` pod kątem `-/+` i używaj `moved {}` lub `terraform state mv` przy refaktoryzacji. Kontynuacja: Co się stanie w Ansible po zmianie `name` zadania YAML? Nic — Ansible identyfikuje obiekty po DN w APIC (`tenant`, `bd`), a nie po nazwie zadania.',
          difficulty: 'Senior'
        },
        {
          q: 'W `DC-ALPHA` orkiestrator `NDO-CLUSTER-01` wdraża rozciągnięte schematy `TEN-PRODUCTION`. Zespół DevOps prosi o uruchamianie Terraform bezpośrednio na `APIC-ALPHA-01` dla kontraktów `TEN-PRODUCTION`. Jak odpowiesz?',
          a: 'B1-B2: Odmów bezpośrednich zapisów Terraform na `APIC-ALPHA-01` dla obiektów zarządzanych przez NDO; skieruj automatyzację na API/provider NDO lub wydziel lokalnego nierozciągniętego dzierżawcę. Szczegóły Senior: Zapisywanie przez Terraform wprost do `APIC-ALPHA-01` w obszarze NDO tworzy trójstronny konflikt między `terraform.tfstate`, bazą schematów NDO oraz MIT na APIC — kolejne wdrożenie NDO nadpisze kontrakty Terraform, a `terraform apply` spróbuje odwrócić NDO. Jedynym źródłem prawdy dla rozciągniętych polityk musi pozostać **NDO (`CiscoDevNet/mso`)**. Kontynuacja: Czy Terraform może bezpiecznie odczytywać `TEN-PRODUCTION` przez `data "aci_tenant"`? Tak — bloki `data` tylko odczytują bez przejmowania własności stanu.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie Ansible --check --diff i Terraform Plan z granicami własności stanu',
        objectives: [
          'Zweryfikować zachowanie próbnego uruchomienia Ansible `cisco.aci` względem grafu stanu `terraform plan`.',
          'Zastosować `prevent_destroy = true` i odczytowe źródła `data`, aby uniknąć kolizji między narzędziami.'
        ],
        steps: [
          'Przygotuj zadanie Ansible `cisco.aci` wiążące `EPG-WEB` (`vlan-101`) na `Node 113` i przeanalizuj działanie `--check --diff`.',
          'Przejrzyj blok HCL Terraform dla `VRF-DEV` z `lifecycle { prevent_destroy = true }` oraz `data "aci_tenant"` dla `TEN-PRODUCTION`.',
          'Opracuj matrycę własności między `NDO-CLUSTER-01`, Terraform, Ansible i skryptami odczytowymi Python.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-ops-upgrade-planning-compat-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-upgrade-planning-compat-matrix',
    {
      title: 'Планування оновлення ПЗ APIC і комутаторів (спершу контролери, потім непарні/парні групи leaf, сумісність заліза й застереження)',
      designBrief:
        'Плануйте детерміноване оновлення APIC 6.0(x) і Nexus 9000 ACI для EuroForge DC-ALPHA із контролерами на першому кроці, перевіркою матриць сумісності, CIMC/EPLD і непарно-парними групами.',
      overview:
        'Оновлення Cisco ACI без звірки матриць версій і поколінь обладнання здатне заблокувати реєстрацію комутаторів або зламати `VMM-DOM-VMWARE`. Cisco вимагає суворої послідовності: **(1) передзмінний аудит здоровʼя та сумісності**, **(2) оновлення кластера APIC першим** (`APIC-ALPHA-01/02/03` по черзі до `Fully Fit`), і **(3) оновлення комутаторів непарними/парними групами обслуговування** (`Spines` + `Odd Leaves` -> перевірка -> `Even Leaves`). Інженери також мають враховувати підтримку поколінь ASIC (`-EX` проти `-FX`/`-FX3`/`-GX`), матриці депрекації **FEX** і вимоги **CIMC/BIOS/EPLD** (`DOC_RELEASE_DEPENDENT`).',
      keyConcepts: [
        {
          term: 'Обовʼязкова першість контролерів APIC при оновленні',
          detail: 'Контролери APIC (`APIC-ALPHA-01/02/03`) ЗАВЖДИ оновлюються до цільової версії (`6.0(x)`) раніше за комутатори — новіший APIC підтримує керування старішим ПЗ комутаторів у перехідному вікні, тоді як зворотний порядок не підтримується й ламає завантаження політик OpFlex.'
        },
        {
          term: 'Підготовка до оновлення: матриця сумісності, VMM і CIMC/BIOS',
          detail: 'Перевіряйте моделі комутаторів (`N9K-C93180YC-FX3`, `N9K-C9508`), покоління серверів APIC (M2/M3/L3/M4/L4), версії vSphere/VDS `VCENTER-ALPHA-01` та `NDO-CLUSTER-01` в офіційній **ACI Upgrade/Downgrade Support Matrix** до завантаження образів у репозиторій APIC.'
        },
        {
          term: 'Апаратні обмеження та застереження щодо FEX (`DOC_RELEASE_DEPENDENT`)',
          detail: 'Перше покоління leaf ACI (не-EX/класичні) втратило підтримку ПЗ до `6.0(x)`, а певні моделі **Nexus 2000 FEX** і ранні `-EX` мають реліз-залежні обмеження масштабу. Завжди перевіряйте примітки до конкретного релізу `6.0(x)`.'
        },
        {
          term: 'Прошивка EPLD і бюджетування вікна обслуговування',
          detail: 'Оновлення **EPLD** (FPGA/логіка плати) вимагає окремого перезавантаження або узгодженого розширеного вікна; ніколи не вмикайте раптове оновлення EPLD у стислі вікна без перевіреної стійкості vPC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Етапність оновлення ACI в EuroForge (Контролери -> Непарні -> Парні)',
          detail:
            'Детермінований план впровадження в `DC-ALPHA` (`Pod 1`):\n```\n  [Етап 0: Перевірка]    avread=255, fnvread active, 0 критичних помилок, configExportP AES, CIMC OK\n           |\n  [Етап 1: APIC]         Оновлення APIC-ALPHA-01/02/03 -> Очікування кластера "Fully Fit" (255)\n           |\n  [Етап 2: Maint-Odd]    Node 101 (Spine 1) + Leaves 111, 113, 115 (BL-105)\n                         -> Перевірка конвергенції vPC/BGP/Endpoints на парних вузлах\n           |\n  [Етап 3: Maint-Even]   Node 102 (Spine 2) + Leaves 112, 114, 116 (BL-106)\n                         -> Фінальний аудит healthInst, fnvread і BGP WAN-RTR-01\n```'
        },
        {
          title: 'Чому важливі проміжні кроки між великими релізами',
          detail: 'Перехід через кілька гілок релізів (наприклад, `4.2(x)` -> `6.0(x)`) нерідко вимагає проміжного кроку (`5.2(x)`), бо міграції схеми бази APIC та оновлення BIOS/bootflash комутаторів перевіряються Cisco лише на валідованих маршрутах.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: виконайте передзмінні перевірки Cisco (`faultInst`, `acidiag avread`, `df -h`, NTP, симетрія vPC, сумісність `CIMC`) і звірте MD5/SHA контрольні суми `.iso`/`.bin` у репозиторії APIC до початку вікна CAB. Операційний ризик: розміщення обох партнерів vPC (`Node 111` і `Node 112`) або обох Border Leaf (`Node 115` і `Node 116`) в **одну групу обслуговування** спричиняє повний простій серверів і `L3OUT-WAN-BGP`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: оновлення прошивки **не** відкочуються через `configRollbackP`. Якщо непарна група показала серйозний дефект після релізу, негайно зупиніть подальші групи (не оновлюйте парні leaf на збійний реліз!), зберіть `techsupport` і виконайте контрольований **даунгрейд** прошивки через `maintMaintGrp` на перевірену попередню версію згідно з матрицею.'
        }
      ],
      cliTitles: [
        'Контролер APIC: аудит поточних версій ПЗ контролерів і комутаторів, груп обслуговування та помилок',
        'Контролер APIC: перевірка непарно-парного розподілу вузлів і базових критичних помилок до старту'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `firmwareCtrlrRunning` і `firmwareRunning` показують точні версії `6.0(x)`/`5.2(x)` по кожному вузлу; `maintMaintGrp` підтверджує чистий поділ Odd (`101, 111, 113, 115`) і Even (`102, 112, 114, 116`); `acidiag avread` підтверджує `Fully Fit` без критичних перешкод.',
      comparisonTable: {
        title: 'Етапи оновлення ACI, правила послідовності та контрольні ворота',
        headers: ['Етап оновлення', 'Цільові вузли', 'Ключова передумова', 'Контрольний барʼєр перед наступним етапом'],
        rows: [
          ['0. Передзмінний аудит', 'Усі APIC + комутатори + VMM', 'Матриця сумісності, `configExportP`, CIMC/BIOS, `/data`', 'Нуль критичних помилок; `avread=255`'],
          ['1. Кластер APIC', '`APIC-ALPHA-01/02/03`', 'Послідовне перезавантаження; перевірена сума `.iso`', 'Усі 3 APIC на новій версії й `Fully Fit` (`255`)'],
          ['2. Непарна група (Odd)', '`101, 111, 113, 115`', 'Парні vPC-вузли (`112, 114, 116`) здорові', 'Непарні `active`, `L3OUT-WAN-BGP` up, vPC у `(P)`'],
          ['3. Парна група (Even)', '`102, 112, 114, 116`', 'Непарна група стабільна під навантаженням', 'Повна перевірка `healthInst`, `fnvread` і WAN BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після оновлення APIC-ALPHA-01/02/03 до 6.0(x) два старі leaf Gen-1 у тестовій стійці не можуть завантажити політики або позначаються несумісними',
          causes: [
            'Застарілі комутатори Nexus 9000 ACI першого покоління (не-EX/FX/GX) зняті з підтримки до `6.0(x)` і не підтримують прошивку `6.0(x)` (`DOC_RELEASE_DEPENDENT`).',
            'Матрицю апаратної сумісності пропустили під час планування.'
          ],
          resolution: [
            'Виконайте `moquery -c fabricNode` для аудиту точних рядків `model` на всіх подах до вибору цільового релізу.',
            'Замініть застарілі непідтримувані комутатори перед переходом на `6.0(x)` або зафіксуйте фабрику на максимально підтримуваній версії за матрицею Cisco.'
          ]
        },
        {
          symptom: 'Оновлення прошивки APIC зависає на APIC-ALPHA-02 зі статусом `Upgrade Failed` або недоступністю після перезавантаження',
          causes: [
            'Застаріла прошивка `CIMC`/BIOS на `APIC-ALPHA-02`, пошкоджений файл ISO чи нестача місця в `/firmware` / `/data`.',
            'Або інженер запустив оновлення комутаторів, не дочекавшись повернення кворуму APIC у `Fully Fit`.'
          ],
          resolution: [
            'Підключіться до KVM-консолі `CIMC` на `APIC-ALPHA-02` для огляду повідомлень завантаження та переконайтеся, що `01/03` тримають кворум `2/3`.',
            'Перевірте сумісність CIMC, очистьте застарілі `/data/techsupport` і старі образи, звірте контрольну суму ISO та повторіть оновлення після стабілізації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Cisco ACI контролери APIC завжди оновлюються перед leaf- і spine-комутаторами?',
          a: 'B1-B2: APIC керує фабрикою і підтримує зворотну сумісність зі старішими прошивками комутаторів, тоді як старі APIC не вміють безпечно керувати новішими комутаторами. Деталі Senior: Cisco тестує режим `новіший APIC -> старіший Switch` на час перехідного вікна, щоб `policyMgr` коректно транслював політики, доки `APIC-ALPHA-01/02/03` завершать ребут. Оновлення leaf уперед створює ризик несумісності схем OpFlex і збоїв завантаження. Уточнення: Чи можна запускати оновлення непарних leaf, поки `APIC-ALPHA-03` ще перезавантажується? Ні — дочекайтеся `acidiag avread` = `Fully Fit` (`255`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому групи обслуговування EuroForge поділяють комутатори на непарні (`101, 111, 113, 115`) та парні (`102, 112, 114, 116`) замість оновлення всіх leaf чи всіх spine разом?',
          a: 'B1-B2: Поділ на непарні та парні гарантує, що один spine і один комутатор із кожної пари vPC та Border Leaf залишається в роботі, поки партнер перезавантажується. Деталі Senior: У `DC-ALPHA` `Node 111/112` утворюють vPC для `VCENTER-ALPHA-01` і `EPG-DB`, `Node 115/116` резервують `L3OUT-WAN-BGP`, а `ALPHA-SPINE-101/102` тримають ECMP/COOP. Непарна група перекидає навантаження на парну по всіх рівнях, обмежуючи простій лише одиночно підключеними портами. Уточнення: Що станеться, якщо оновити `ALPHA-SPINE-101` і `102` одночасно? Повна зупинка між-leaf звʼязності та COOP у `DC-ALPHA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які зовнішні компоненти поза APIC і комутаторами Nexus можуть зламатися, якщо їх пропустити в перевірці сумісності оновлення ACI?',
          a: 'B1-B2: Обовʼязково звіряйте версії `VCENTER-ALPHA-01` (vSphere/VDS), `NDO-CLUSTER-01` та серверного `CIMC`/BIOS на APIC. Деталі Senior: Перехід APIC на `6.0(x)` при застарілому `NDO` зриває деплой схем між `DC-ALPHA` та `DR-GAMMA`; несумісний vSphere/VDS ламає інтеграцію `VMM-DOM-VMWARE`; старий `CIMC`/BIOS призводить до зависань контролера на ребуті. Також перевіряйте покоління leaf (`-EX`/`-FX3`/`-GX`) і моделі `FEX` (`DOC_RELEASE_DEPENDENT`). Уточнення: Коли виконувати оновлення `EPLD`? В окремому запланованому циклі перезавантаження або в узгодженому розширеному вікні за рекомендацією Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Непарні комутатори успішно оновилися до `6.0(x)`, але після вікна `L3OUT-WAN-BGP` на `Node 115` почав періодично падати. Чи можна відновити `Node 115` через `configRollbackP`?',
          a: 'B1-B2: Ні — `configRollbackP` відкочує лише базу конфігурацій MIT, а не образи прошивки у bootflash комутатора. Деталі Senior: Версії прошивок керуються політиками `firmwareFwP` і `maintMaintGrp`, а не знімками `configSnapshot`. Якщо баг у `6.0(x)` зачепив `Node 115`, негайно зупиніть оновлення парної групи (щоб `Node 116` стабільно тримав `WAN-RTR-02` на старій версії), зберіть `techsupport` із `Node 115` і проведіть контрольований даунгрейд прошивки на `Node 115` за матрицею підтримки. Уточнення: Чому зупинка парної групи тут критична? Збереження `Node 116` і `Node 112` на стабільній версії зберігає повну резервність на час розслідування.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інвентаризація прошивок перед оновленням, аудит непарно-парних груп і перевірка готовності',
        objectives: [
          'Зібрати поточні версії ПЗ контролерів і комутаторів через `firmwareCtrlrRunning` і `firmwareRunning`.',
          'Перевірити, що непарна та парна `maintMaintGrp` ніколи не обʼєднують партнерів vPC (`111+112`) чи Border Leaf (`115+116`).'
        ],
        steps: [
          'Виконайте `moquery -c firmwareCtrlrRunning` та `moquery -c fabricNode` на `APIC-ALPHA-01`, зафіксувавши моделі й версії.',
          'Перевірте `moquery -c maintMaintGrp` на взаємне виключення Odd (`101, 111, 113, 115`) і Even (`102, 112, 114, 116`).',
          'Запустіть `acidiag avread` і перевірку критичних/мажорних `faultInst` для підтвердження чистого стартового стану.'
        ]
      }
    },
    {
      title: 'Planowanie aktualizacji APIC i przełączników (najpierw kontrolery, potem grupy nieparzyste/parzyste leaf, kompatybilność sprzętu i zastrzeżenia)',
      designBrief:
        'Planuj deterministyczne aktualizacje APIC 6.0(x) i Nexus 9000 ACI w EuroForge DC-ALPHA z zachowaniem pierwszeństwa kontrolerów, weryfikacją macierzy kompatybilności, CIMC/EPLD oraz grup nieparzystych/parzystych.',
      overview:
        'Aktualizacja Cisco ACI bez sprawdzenia macierzy wersji i ograniczeń generacji sprzętu grozi zatrzymaniem rejestracji przełączników lub awarią `VMM-DOM-VMWARE`. Cisco wymusza ścisłą kolejność: **(1) audyt przedaktualizacyjny**, **(2) aktualizacja klastra APIC jako pierwsza** (`APIC-ALPHA-01/02/03` sekwencyjnie do `Fully Fit`), oraz **(3) aktualizacja przełączników naprzemiennymi grupami nieparzystymi/parzystymi** (`Spines` + `Odd Leaves` -> weryfikacja -> `Even Leaves`). Należy też sprawdzić obsługę generacji ASIC (`-EX` vs `-FX`/`-FX3`/`-GX`), wycofania **FEX** oraz wymagania **CIMC/BIOS/EPLD** (`DOC_RELEASE_DEPENDENT`).',
      keyConcepts: [
        {
          term: 'Obowiązkowe pierwszeństwo kontrolerów APIC podczas aktualizacji',
          detail: 'Kontrolery APIC (`APIC-ALPHA-01/02/03`) MUSZĄ zostać podniesione do wersji docelowej (`6.0(x)`) przed przełącznikami — nowszy APIC bez problemu zarządza starszym oprogramowaniem przełączników w oknie przejściowym, natomiast kolejność odwrotna jest niewspierana i psuje pobieranie polityk OpFlex.'
        },
        {
          term: 'Gotowość przed aktualizacją: macierz kompatybilności, VMM oraz CIMC/BIOS',
          detail: 'Zweryfikuj modele przełączników (`N9K-C93180YC-FX3`, `N9K-C9508`), generację sprzętu APIC (M2/M3/L3/M4/L4), wersję vSphere/VDS `VCENTER-ALPHA-01` i `NDO-CLUSTER-01` w oficjalnej **ACI Upgrade/Downgrade Support Matrix** przed wgraniem obrazów do repozytorium APIC.'
        },
        {
          term: 'Zastrzeżenia sprzętowe i wycofania FEX (`DOC_RELEASE_DEPENDENT`)',
          detail: 'Pierwsza generacja przełączników leaf ACI (non-EX/klasyczne) utraciła wsparcie przed `6.0(x)`, a konkretne modele **Nexus 2000 FEX** i starsze `-EX` mają ograniczenia skali zależne od wydania. Zawsze sprawdzaj dokumentację docelowej wersji `6.0(x)`.'
        },
        {
          term: 'Oprogramowanie układowe EPLD i budżetowanie okna serwisowego',
          detail: 'Aktualizacja **EPLD** (logika FPGA na płytach) wymaga osobnego restartu lub uzgodnionego dłuższego okna; nigdy nie włączaj nieplanowanego wgrywania EPLD w ciasnym oknie bez potwierdzonej redundancji vPC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Etapowa sekwencja aktualizacji ACI w EuroForge (Kontrolery -> Nieparzyste -> Parzyste)',
          detail:
            'Deterministyczne wdrożenie w `DC-ALPHA` (`Pod 1`):\n```\n  [Etap 0: Kontrola]     avread=255, fnvread active, 0 błędów krytycznych, configExportP AES, CIMC OK\n           |\n  [Etap 1: APIC]         Aktualizacja APIC-ALPHA-01/02/03 -> Oczekiwanie na klaster "Fully Fit" (255)\n           |\n  [Etap 2: Maint-Odd]    Node 101 (Spine 1) + Leaves 111, 113, 115 (BL-105)\n                         -> Weryfikacja konwergencji vPC/BGP/Endpoints na parzystych\n           |\n  [Etap 3: Maint-Even]   Node 102 (Spine 2) + Leaves 112, 114, 116 (BL-106)\n                         -> Końcowy audyt healthInst, fnvread oraz BGP WAN-RTR-01\n```'
        },
        {
          title: 'Dlaczego wieloetapowe ścieżki między dużymi wydaniami są kluczowe',
          detail: 'Przeskok przez wiele gałęzi wydań (np. `4.2(x)` -> `6.0(x)`) wymaga często etapu pośredniego (`5.2(x)`), ponieważ migracje schematu bazy APIC oraz aktualizacje BIOS/bootflash przełączników są testowane wyłącznie wzdłuż zatwierdzonych ścieżek Cisco.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: wykonaj kontrole przedaktualizacyjne Cisco (`faultInst`, `acidiag avread`, `df -h`, NTP, symetria vPC, kompatybilność `CIMC`) i zweryfikuj sumy kontrolne MD5/SHA obrazów `.iso`/`.bin` w repozytorium APIC przed oknem CAB. Ryzyko operacyjne: umieszczenie obu partnerów vPC (`Node 111` i `Node 112`) lub obu Border Leaf (`Node 115` i `Node 116`) w **jednej grupie konserwacyjnej** powoduje całkowitą przerwę serwerów i `L3OUT-WAN-BGP`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: aktualizacji firmware **nie** cofa się poprzez `configRollbackP`. Jeśli grupa nieparzysta wykaże poważną usterkę po aktualizacji, natychmiast wstrzymaj kolejne grupy (nie aktualizuj parzystych na wadliwą wersję!), zbierz `techsupport` i przeprowadź kontrolowany **downgrade** przez `maintMaintGrp` do poprzedniej sprawdzonej wersji zgodnie z macierzą.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: audyt bieżących wersji firmware kontrolerów i przełączników, grup konserwacyjnych i błędów',
        'Kontroler APIC: weryfikacja podziału węzłów nieparzyste/parzyste i bazowych błędów krytycznych'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `firmwareCtrlrRunning` i `firmwareRunning` wykazują dokładne wersje `6.0(x)`/`5.2(x)` na węzeł; `maintMaintGrp` potwierdza czysty podział Odd (`101, 111, 113, 115`) i Even (`102, 112, 114, 116`); `acidiag avread` potwierdza `Fully Fit` bez błędów blokujących.',
      comparisonTable: {
        title: 'Fazy aktualizacji ACI, zasady kolejności i bramki weryfikacyjne',
        headers: ['Faza aktualizacji', 'Węzły docelowe', 'Kluczowy warunek wstępny', 'Bramka przed następną fazą'],
        rows: [
          ['0. Audyt wstępny', 'Wszystkie APIC + przełączniki + VMM', 'Macierz kompatybilności, `configExportP`, CIMC/BIOS, `/data`', 'Zero błędów krytycznych; `avread=255`'],
          ['1. Klaster APIC', '`APIC-ALPHA-01/02/03`', 'Sekwencyjny restart; zweryfikowana suma `.iso`', 'Wszystkie 3 APIC na nowej wersji i `Fully Fit` (`255`)'],
          ['2. Grupa nieparzysta (Odd)', '`101, 111, 113, 115`', 'Parzyste węzły vPC (`112, 114, 116`) zdrowe', 'Nieparzyste `active`, `L3OUT-WAN-BGP` up, vPC w `(P)`'],
          ['3. Grupa parzysta (Even)', '`102, 112, 114, 116`', 'Grupa nieparzysta stabilna pod ruchem', 'Pełna kontrola `healthInst`, `fnvread` i WAN BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po aktualizacji APIC-ALPHA-01/02/03 do 6.0(x) dwa starsze przełączniki leaf Gen-1 w szafie testowej nie pobierają polityk lub zgłaszają brak wsparcia',
          causes: [
            'Przełączniki Nexus 9000 ACI pierwszej generacji (non-EX/FX/GX) utraciły wsparcie przed `6.0(x)` i nie obsługują firmware `6.0(x)` (`DOC_RELEASE_DEPENDENT`).',
            'Pominięto sprawdzenie macierzy kompatybilności sprzętu podczas planowania.'
          ],
          resolution: [
            'Uruchom `moquery -c fabricNode`, aby spisać dokładne modele (`model`) na wszystkich Podach przed wyborem docelowego wydania.',
            'Wymień nieobsługiwane przełączniki przed migracją na `6.0(x)` albo zatrzymaj fabrykę na najwyższym wydaniu wspieranym w macierzy Cisco.'
          ]
        },
        {
          symptom: 'Aktualizacja firmware APIC zatrzymuje się na APIC-ALPHA-02 z błędem `Upgrade Failed` lub brakiem łączności po restarcie',
          causes: [
            'Przestarzałe `CIMC`/BIOS na `APIC-ALPHA-02`, uszkodzony obraz ISO albo brak miejsca w `/firmware` / `/data`.',
            'Lub operator uruchomił aktualizację przełączników przed odzyskaniem przez klaster APIC stanu `Fully Fit`.'
          ],
          resolution: [
            'Podłącz konsolę KVM `CIMC` na `APIC-ALPHA-02`, aby odczytać logi startowe i potwierdź utrzymanie kworum `2/3` przez `01/03`.',
            'Zweryfikuj wersję CIMC, usuń stare paczki `/data/techsupport` i obrazy, sprawdź sumę kontrolną ISO i ponów proces po ustabilizowaniu klastra.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Cisco ACI kontrolery APIC muszą być zawsze aktualizowane przed przełącznikami leaf i spine?',
          a: 'B1-B2: APIC zarządza fabryką i zachowuje zgodność wsteczną ze starszym oprogramowaniem przełączników, natomiast starszy APIC nie obsługuje bezpiecznie nowszych przełączników. Szczegóły Senior: Cisco testuje wyłącznie kolejność `nowszy APIC -> starszy Switch` na czas okna migracji, dzięki czemu `policyMgr` poprawnie tłumaczy polityki po aktualizacji `APIC-ALPHA-01/02/03`. Aktualizacja leafa przed APIC grozi niezgodnością schematów OpFlex lub zatrzymaniem rozruchu. Kontynuacja: Czy wolno zaczynać grupę nieparzystą leafów, gdy `APIC-ALPHA-03` jeszcze się restartuje? Nigdy — poczekaj na `acidiag avread` = `Fully Fit` (`255`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego grupy konserwacyjne EuroForge dzielą przełączniki na nieparzyste (`101, 111, 113, 115`) i parzyste (`102, 112, 114, 116`) zamiast aktualizować wszystkie leaf lub spine naraz?',
          a: 'B1-B2: Podział na nieparzyste i parzyste gwarantuje, że jeden spine oraz po jednym przełączniku z każdej pary vPC i Border Leaf pozostają w sieci podczas restartu partnerów. Szczegóły Senior: W `DC-ALPHA` `Node 111/112` tworzą parę vPC dla `VCENTER-ALPHA-01` i `EPG-DB`, `Node 115/116` zapewniają redundancję `L3OUT-WAN-BGP`, a `ALPHA-SPINE-101/102` przenoszą ECMP/COOP. Podział Odd/Even ogranicza skutki przeładunku wyłącznie do portów podłączonych pojedynczo. Kontynuacja: Co się stanie przy jednoczesnej aktualizacji `ALPHA-SPINE-101` i `102`? Całkowita utrata komunikacji między leafami i COOP w `DC-ALPHA`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie komponenty zewnętrzne poza APIC i przełącznikami Nexus mogą zawieść, jeśli zostaną pominięte przy sprawdzaniu macierzy kompatybilności ACI?',
          a: 'B1-B2: Koniecznie trzeba zweryfikować wersje `VCENTER-ALPHA-01` (vSphere/VDS), `NDO-CLUSTER-01` oraz `CIMC`/BIOS kontrolerów APIC. Szczegóły Senior: Podniesienie APIC do `6.0(x)` przy zbyt starym `NDO` zrywa wdrażanie schematów między `DC-ALPHA` i `DR-GAMMA`; niezgodny vSphere/VDS psuje integrację `VMM-DOM-VMWARE`; nieaktualny `CIMC`/BIOS może zawiesić restart APIC. Trzeba też sprawdzić generacje leaf (`-EX`/`-FX3`/`-GX`) i modele `FEX` (`DOC_RELEASE_DEPENDENT`). Kontynuacja: Kiedy planować aktualizacje `EPLD`? W oddzielnym zaplanowanym restarcie lub w wydłużonym oknie zgodnym z dokumentacją Cisco.',
          difficulty: 'Senior'
        },
        {
          q: 'Nieparzyste przełączniki zaktualizowały się poprawnie do `6.0(x)`, ale po oknie `L3OUT-WAN-BGP` na `Node 115` zaczyna przerywać. Czy możesz przywrócić `Node 115` przy pomocy `configRollbackP`?',
          a: 'B1-B2: Nie — `configRollbackP` cofa wyłącznie konfigurację bazy MIT, nigdy obrazów firmware zapisanych w pamięci bootflash przełącznika. Szczegóły Senior: Wersjami oprogramowania zarządzają polityki `firmwareFwP` i `maintMaintGrp`, a nie migawki `configSnapshot`. Jeśli błąd w nowym `6.0(x)` dotknie `Node 115`, natychmiast wstrzymaj grupę parzystą (aby `Node 116` stabilnie przenosił ruch `WAN-RTR-02` na starszej wersji), zbierz `techsupport` z `Node 115` i wykonaj kontrolowany downgrade na `Node 115` zgodnie z macierzą wsparcia. Kontynuacja: Dlaczego natychmiastowe wstrzymanie grupy parzystej jest kluczowe? Utrzymuje `Node 116` i `Node 112` na stabilnej wersji z pełną redundancją na czas analizy.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inwentaryzacja firmware przed aktualizacją, audyt grup Odd/Even i bramka gotowości',
        objectives: [
          'Zinwentaryzować bieżące wersje oprogramowania kontrolerów i przełączników przez `firmwareCtrlrRunning` oraz `firmwareRunning`.',
          'Potwierdzić, że grupy nieparzyste i parzyste `maintMaintGrp` nigdy nie łączą partnerów vPC (`111+112`) ani Border Leaf (`115+116`).'
        ],
        steps: [
          'Wykonaj `moquery -c firmwareCtrlrRunning` i `moquery -c fabricNode` na `APIC-ALPHA-01`, zapisując modele i wersje.',
          'Sprawdź `moquery -c maintMaintGrp` pod kątem rozłączności grup Odd (`101, 111, 113, 115`) i Even (`102, 112, 114, 116`).',
          'Uruchom `acidiag avread` i sprawdź brak krytycznych/poważnych błędów `faultInst` przed rozpoczęciem prac.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-ops-maintenance-groups-gir-impact
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-maintenance-groups-gir-impact',
    {
      title: 'Graceful Insertion & Removal (GIR) / групи обслуговування (maintMaintGrp), радіус впливу vPC проти одноплечового підключення та межі відкату',
      designBrief:
        'Мінімізуйте втрати пакетів під час перезавантаження leaf і border leaf Nexus 9000 через Graceful Insertion & Removal (GIR) і maintMaintGrp, точно оцінюючи вплив на vPC та поодинокі порти.',
      overview:
        'Жорстке перезавантаження leaf чи border leaf спричиняє раптові таймаути BGP і обриви LACP. Механізм **Graceful Insertion & Removal (GIR)** в ACI — інтегрований у **`maintMaintGrp` / `maintMaintP` (`graceful=yes`)** — завчасно відводить трафік перед ребутом: підвищує метрики IS-IS, коректно гасить зовнішні сесії BGP і вимикає порти доступу, щоб парні комутатори (`Node 112`/`Node 116`) плавно перехопили потік. Чітке розрізнення **подвійного vPC та одиночного підключення** і **обмежень відкату прошивок** захищає від сюрпризів у вікні змін.',
      keyConcepts: [
        {
          term: 'Як GIR (`graceful=yes`) відводить control і data plane перед перезавантаженням',
          detail: 'Коли `maintMaintP` із Graceful Maintenance (`GIR`) запускається на `ALPHA-BL-105` (`Node 115`), ACI встановлює перевантаження IS-IS до spine, коректно закриває BGP/OSPF із `WAN-RTR-01` та опускає серверні порти до скидання ASIC — різко зменшуючи втрати проти раптового вимкнення.'
        },
        {
          term: 'Вплив на vPC Dual-Homed (`Node 111/112`) проти Single-Homed (`Node 113`)',
          detail: 'Сервери в vPC на `Node 111/112` (`IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP`) перемикаються на живого партнера (`Node 112`) за долі секунди (не гарантовано без жодної втрати, але без тривалого простою). Натомість поодиноко підключені хости (`Node 113 Eth1/5`) отримують **повний жорсткий простій** на весь час перезавантаження (~5–15 хв).'
        },
        {
          term: 'Узгодження Odd/Even груп та зупинка для перевірки (`runMode`)',
          detail: 'Налаштовуйте `maintMaintP` із `runMode="pauseOnlyOnFailures"` або явними паузами між непарною та парною групами, перевіряючи стан vPC і резервного L3Out на вцілілій половині до продовження.'
        },
        {
          term: 'Межі відкату / даунгрейду прошивки',
          detail: 'Зниження версії через `maintMaintGrp` потребує перевірки **Downgrade Support Matrix** і викликає **другий повний цикл перезавантаження**, тож поодиноко підключені вузли зазнають другого простою.'
        }
      ],
      architectureDetails: [
        {
          title: 'Часова шкала GIR на подвійних vPC і поодиноких підключеннях',
          detail:
            'Порівняння радіуса ураження під час перезавантаження `MaintGrp-Odd` (`Node 111` і `Node 115`):\n```\n  [До GIR]       WAN-RTR-01 <-> Node 115 (Активний) & WAN-RTR-02 <-> Node 116 (Активний)\n                 Server DB  <-> Node 111 (vPC Leg 1)  & Node 112 (vPC Leg 2)\n                 Single Host <-> Node 113 Eth1/5 (ЛИШЕ 1 ШЛЯХ!)\n\n  [GIR Isolate]  1. Node 115 плавно гасить BGP/IS-IS -> Трафік переходить на Node 116\n                 2. Node 111 чисто кладе vPC Leg 1  -> Трафік переходить на Node 112\n                 3. Node 113 Eth1/5 ПАДАЄ            -> ПОВНИЙ ПРОСТІЙ для single-homed хоста!\n\n  [GIR Insert]   Вузол стартує -> Перевірка underlay/policyelem -> Повертає порти та BGP\n```'
        },
        {
          title: 'Чому `graceful=yes` критично важливий саме на Border Leaf (`ALPHA-BL-105/106`)',
          detail: 'Без GIR на `Node 115` раптове перезавантаження залишає `WAN-RTR-01` слати пакети в мертву сесію до завершення 180-секундного таймера BGP hold (або BFD). З GIR `Node 115` завчасно надсилає BGP-закриття і відводить маршрути на `Node 116` до вимкнення лінків.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `show port-channel summary` на `Node 112` і `Node 114`, переконавшись, що всі парні плечі vPC перебувають у `(P)` Up *до* запуску GIR на непарних вузлах, і попередьте власників single-homed серверів (`Node 113 Eth1/5`). Операційний ризик: залишений після перезавантаження прапорець ручної ізоляції (`fabricNodeBlk` / GIR `isolate`) лишає порти й BGP вимкненими, удвічі знижуючи резервування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо вузол завис чи поводиться нестабільно під час повернення з GIR, залиште його ізольованим у режимі обслуговування (`maintUpgJob` зупинено), щоб парні vPC/Border-вузли безпечно тримали трафік під час діагностики через консоль/OOB і ухвалення рішення щодо ремонту або даунгрейду.'
        }
      ],
      cliTitles: [
        'Контролер APIC: перевірка груп обслуговування (maintMaintGrp), політики GIR та завдань оновлення',
        'Вцілілий парний Leaf (Node 112) і Border Leaf (Node 116): контроль vPC та BGP під час GIR непарних'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `maintMaintP` підтверджує `graceful: yes` для GIR; під час перезавантаження `MaintGrp-Odd` `Node 112` утримує vPC плечі `(P)` Up для `EPG-DB` і `VCENTER-ALPHA-01`, а `Node 116` підтримує активний eBGP (`Established`) з `WAN-RTR-02`.',
      comparisonTable: {
        title: 'Радіус впливу та поведінка GIR / груп обслуговування',
        headers: ['Тип підключення / роль', 'Поведінка при ребуті з GIR', 'Очікуваний вплив на трафік', 'Обовʼязкова попередня перевірка'],
        rows: [
          ['vPC Dual-Homed (`Node 111/112`)', 'Чисте вимкнення порту на `111`; перехід на `112`', 'Субсекундне перемикання LACP (не zero-drop)', 'Перевірити `(P)` Up на `Node 112` завчасно'],
          ['Single-Homed (`Node 113 Eth1/5`)', 'Порт падає на час ребуту `113`', 'Повний простій (~5–15 хв)', 'Погодити вікно простою з власником сервісу'],
          ['Border Leaf (`Node 115/116`)', 'IS-IS overload + згортання BGP перед ребутом', 'Мінімальний зсув на `Node 116` до `WAN-RTR-02`', 'Підтвердити `WAN-RTR-02` <-> `Node 116` BGP `Established`'],
          ['Даунгрейд прошивки', 'Вимагає другого повного ребуту', 'Повторює вплив на vPC/single-homed', 'Перевірити сумісність у Downgrade Matrix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер із одним підключенням на Node 113 Eth1/5 втрачає звʼязок на 12 хвилин під час MaintGrp-Odd, тоді як EPG-DB на Node 111/112 працює безперебійно',
          causes: [
            'Сервер на `Node 113 Eth1/5` (`IPG-ACC-SINGLE`) має лише один кабель до `ALPHA-LEAF-103`; жодні налаштування GIR не збережуть звʼязок під час ребуту єдиного комутатора.',
            'В оцінці ризиків CAB помилково припустили, що GIR робить оновлення безперервним для будь-яких портів.'
          ],
          resolution: [
            'Чітко розмежовуйте радіус ураження vPC та single-homed у планах CAB і плануйте вікна простою для одноплечових листів.',
            'Довгостроково: переведіть критичні сервери на подвійний vPC між `Node 113/114` (`IPG-VPC-SRV-LACP`).'
          ]
        },
        {
          symptom: 'Після перезавантаження Node 115 у GIR-обслуговуванні порти доступу лишаються вимкненими, а піри BGP у стані Idle',
          causes: [
            'Залишилося ручне блокування в режимі обслуговування (`fabricNodeBlk` / GIR `isolate`) або `maintMaintP` чекає ручного підтвердження повернення.',
            'Або `Node 115` не пройшов перевірку готовності `policyelem` / `fnvread` після старту.'
          ],
          resolution: [
            'Перевірте `moquery -c maintUpgJob` і `acidiag fnvread` на `APIC-ALPHA-01`, щоб переконатися, що `Node 115` `active` і на цільовій прошивці.',
            'Зніміть ізоляцію GIR (виведіть вузол із maintenance mode) та підтвердьте відновлення `Established` у `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що саме робить Graceful Insertion and Removal (GIR) перед перезавантаженням leaf або border leaf?',
          a: 'B1-B2: GIR плавно переводить маршрутизацію та серверний трафік на резервні вузли до перезавантаження, уникаючи різких чорних дір. Деталі Senior: Коли `maintMaintP` працює з `graceful=yes` на `ALPHA-BL-105` (`Node 115`), ACI вмикає перевантаження IS-IS до spine, коректно закриває BGP/OSPF із `WAN-RTR-01` і опускає серверні порти, щоб vPC-сервери (`Node 111/112`) та `WAN-RTR-01/02` переключилися на `Node 112` і `Node 116` до скидання ASIC. Уточнення: Чи врятує GIR від простою одноплечовий сервер на `Node 113 Eth1/5`? Ні — поодинокі порти завжди втрачають звʼязок на час ребуту свого leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому перед запуском `MaintGrp-Odd` (`Node 111, 113, 115`) необхідно перевірити `show port-channel summary` на парних комутаторах (`Node 112, 114, 116`)?',
          a: 'B1-B2: Якщо парне плече vPC уже не працює або неправильно налаштоване, перезавантаження непарного комутатора повністю відріже подвійний сервер. Деталі Senior: Тихі проблеми LACP або кабелю на резервному плечі часто непомітні, поки основне плече (`Node 111 Eth1/10`) передає трафік. Перевірка `(P)` Up на `Node 112` та `Established` у `show bgp` на `Node 116` доводить реальну надмірність *до* ізоляції непарної групи. Уточнення: Що робити, якщо `Node 112 Eth1/10` у стані `(s)`? Спершу полагодити парне плече перед ребутом `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи захистить GIR Border Leaf (`Node 115`), якщо `WAN-RTR-01` зʼєднаний лише з `Node 115`, а `WAN-RTR-02` у цей час вимкнений на обслуговування?',
          a: 'B1-B2: Ні — GIR плавно відводить трафік, що працює лише тоді, коли альтернативний активний шлях (`Node 116` <-> `WAN-RTR-02`) справді існує. Деталі Senior: GIR не створює резервування, а лише впорядковує збіжність на сусідні шляхи. Якщо `WAN-RTR-02` вимкнений, коректне виведення `Node 115` усе одно відкличе маршрути `TEN-PRODUCTION` від корпоративного WAN на весь час перезавантаження `Node 115`. Завжди узгоджуйте графік робіт із командами `WAN-RTR-01/02` і `FW-ALPHA-HA`. Уточнення: Що буде, якщо забути повернути вузол із ручного GIR-ізолювання? Порти та BGP залишаться вимкненими.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час оновлення `MaintGrp-Odd` вузол `Node 111` зависає на завантаженні й не повертається у `fnvread`, тоді як `Node 112` стабільно тримає `EPG-DB`. Що робити першим: відкочувати `Node 111` чи зупинити `MaintGrp-Even`?',
          a: 'B1-B2: Негайно зупинити `MaintGrp-Even`, щоб `Node 112` залишався онлайн і здоровим, а потім розбиратися з `Node 111` через консоль без ризику подвійної відмови. Деталі Senior: Ніколи не дозволяйте розкладу перейти до `MaintGrp-Even` (`Node 112, 114, 116`), доки непарний вузол не відновився — інакше впадуть обидва плеча vPC і обидва Border Leaf одночасно. Поки `Node 112` несе `EPG-DB` на стабільній старій прошивці, ви маєте час оглянути CIMC/консоль `Node 111`, зібрати логи та вирішити між відновленням і даунгрейдом. Уточнення: Чому тут не допоможе `configRollbackP`? Бо проблема `Node 111` на рівні завантаження/прошивки, а не політик MIT.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит політик GIR і готовності vPC/BGP до перезавантаження в DC-ALPHA',
        objectives: [
          'Перевірити налаштування `maintMaintP` (`graceful=yes`) і непарно-парні `maintMaintGrp` на `APIC-ALPHA-01`.',
          'Підтвердити готовність вцілілого vPC (`Node 112`) і Border Leaf (`Node 116`) до ізоляції непарних вузлів.'
        ],
        steps: [
          'Запитайте `moquery -c maintMaintGrp` і `moquery -c maintMaintP`, переконавшись у `graceful=yes`.',
          'Перевірте `show port-channel summary` і `show vpc extended` на `Node 112` для підтвердження здорових парних плечей.',
          'Виконайте `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` на `Node 116` для перевірки резерву WAN.'
        ]
      }
    },
    {
      title: 'Graceful Insertion & Removal (GIR) / grupy konserwacyjne (maintMaintGrp), promień rażenia vPC vs single-homed oraz limity wycofania',
      designBrief:
        'Minimalizuj straty pakietów przy restartach przełączników leaf i border leaf Nexus 9000 dzięki Graceful Insertion & Removal (GIR) i maintMaintGrp, precyzyjnie oceniając wpływ na vPC i porty pojedyncze.',
      overview:
        'Twardy restart przełącznika leaf lub border leaf wywołuje nagłe wygaśnięcia BGP i zerwania LACP. Mechanizm **Graceful Insertion & Removal (GIR)** w ACI — zintegrowany z **`maintMaintGrp` / `maintMaintP` (`graceful=yes`)** — elegancko odprowadza ruch przed restartem, podnosząc metryki IS-IS, zamykając sesje BGP i wyłączając porty serwerowe przed resetem ASIC, aby partnerzy (`Node 112`/`Node 116`) przejęli ruch płynnie. Rozróżnienie **odporności vPC vs przerw single-homed** i **limitów downgrade’u firmware** chroni przed niespodziankami w oknie zmian.',
      keyConcepts: [
        {
          term: 'Jak GIR (`graceful=yes`) odprowadza płaszczyzny sterowania i danych przed restartem',
          detail: 'Gdy `maintMaintP` z trybem Graceful (`GIR`) działa na `ALPHA-BL-105` (`Node 115`), ACI ogłasza przeciążenie IS-IS do spine, elegancko zamyka BGP/OSPF z `WAN-RTR-01` i opuszcza porty hostów przed restartem — ograniczając czarne dziury względem nagłej utraty zasilania.'
        },
        {
          term: 'Wpływ na vPC Dual-Homed (`Node 111/112`) vs Single-Homed (`Node 113`)',
          detail: 'Serwery podłączone przez vPC na `Node 111/112` (`IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP`) przełączają się na ocalałego partnera (`Node 112`) w ułamku sekundy (nie jest to gwarantowany brak strat, lecz uniknięcie przerwy). Natomiast hosty pojedyncze (`Node 113 Eth1/5`) doznają **pełnej twardej przerwy** na czas restartu (~5–15 min).'
        },
        {
          term: 'Wyrównanie grup Odd/Even i pauzy weryfikacyjne (`runMode`)',
          detail: 'Konfiguruj `maintMaintP` z `runMode="pauseOnlyOnFailures"` lub jawnymi przerwami między grupą nieparzystą a parzystą, weryfikując stan vPC oraz zapasowego L3Out na ocalałej połowie przed dalszym krokiem.'
        },
        {
          term: 'Granice wycofania / downgrade’u oprogramowania układowego',
          detail: 'Cofnięcie wersji przez downgrade w `maintMaintGrp` wymaga sprawdzenia **Downgrade Support Matrix** i wywołuje **drugi pełny restart przełącznika** — co oznacza drugie okno przerwy dla hostów single-homed.'
        }
      ],
      architectureDetails: [
        {
          title: 'Oś czasu odprowadzenia i powrotu GIR dla połączeń vPC i pojedynczych',
          detail:
            'Porównanie promienia rażenia podczas restartu `MaintGrp-Odd` (`Node 111` i `Node 115`):\n```\n  [Przed GIR]    WAN-RTR-01 <-> Node 115 (Aktywny) & WAN-RTR-02 <-> Node 116 (Aktywny)\n                 Server DB  <-> Node 111 (vPC Leg 1) & Node 112 (vPC Leg 2)\n                 Single Host <-> Node 113 Eth1/5 (TYLKO 1 ŚCIEŻKA!)\n\n  [GIR Isolate]  1. Node 115 odprowadza BGP/IS-IS -> Ruch przechodzi na Node 116\n                 2. Node 111 zamyka vPC Leg 1     -> Ruch przechodzi na Node 112\n                 3. Node 113 Eth1/5 PADA          -> TWARDA PRZERWA dla hosta single-homed!\n\n  [GIR Insert]   Węzeł wstaje -> Sprawdza underlay/policyelem -> Przywraca porty i BGP\n```'
        },
        {
          title: 'Dlaczego `graceful=yes` ma kluczowe znaczenie na Border Leaf (`ALPHA-BL-105/106`)',
          detail: 'Bez GIR na `Node 115` nagły restart zostawia `WAN-RTR-01` wysyłający pakiety w martwą sesję aż do upływu 180 s timera BGP hold (lub BFD). Z GIR `Node 115` wysyła zamknięcie BGP i kieruje ruch na `Node 116` natychmiast przed wyłączeniem interfejsów.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: sprawdź `show port-channel summary` na `Node 112` i `Node 114`, potwierdzając stan `(P)` Up na wszystkich parzystych ramionach vPC *przed* wywołaniem GIR na nieparzystych, oraz uprzedź właścicieli hostów pojedynczych (`Node 113 Eth1/5`). Ryzyko operacyjne: pozostawienie ręcznej blokady Maintenance Mode (`fabricNodeBlk` / GIR `isolate`) po restarcie zatrzymuje porty i BGP wyłączone, zmniejszając redundancję o połowę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli węzeł zawiesi się lub wykaże niestabilność podczas powrotu z GIR, utrzymaj go w izolacji Maintenance Mode (`maintUpgJob` wstrzymany), aby ocalałe węzły parzyste vPC/Border bezpiecznie przenosiły produkcję na czas diagnostyki przez konsolę/OOB lub kontrolowanego downgrade’u.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: inspekcja grup konserwacyjnych (maintMaintGrp), polityki GIR i aktywnych zadań',
        'Ocalały parzysty Leaf (Node 112) i Border Leaf (Node 116): weryfikacja vPC i BGP podczas GIR nieparzystych'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `maintMaintP` potwierdza `graceful: yes` dla GIR; podczas restartu `MaintGrp-Odd` `Node 112` utrzymuje ramiona vPC `(P)` Up dla `EPG-DB` i `VCENTER-ALPHA-01`, a `Node 116` utrzymuje sesję eBGP (`Established`) z `WAN-RTR-02`.',
      comparisonTable: {
        title: 'Promień rażenia i zachowanie GIR / grup konserwacyjnych',
        headers: ['Typ połączenia / rola', 'Zachowanie przy restarcie z GIR', 'Oczekiwany wpływ na ruch', 'Obowiązkowa kontrola wstępna'],
        rows: [
          ['vPC Dual-Homed (`Node 111/112`)', 'Czyste zamknięcie portu na `111`; przejęcie na `112`', 'Subsekundowe przełączenie LACP (nie zero-drop)', 'Potwierdź `(P)` Up na `Node 112` przed startem'],
          ['Single-Homed (`Node 113 Eth1/5`)', 'Port opada na czas restartu `113`', 'Pełna przerwa (~5–15 min)', 'Powiadom właściciela; zaplanuj okno przestoju'],
          ['Border Leaf (`Node 115/116`)', 'Przeciążenie IS-IS + wygaszenie BGP przed resetem', 'Minimalne przejście na `Node 116` do `WAN-RTR-02`', 'Sprawdź `WAN-RTR-02` <-> `Node 116` BGP `Established`'],
          ['Downgrade firmware', 'Wymaga drugiego pełnego restartu', 'Powtarza wpływ na vPC/single-homed', 'Zweryfikuj zgodność w Downgrade Matrix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer podłączony pojedynczo do Node 113 Eth1/5 traci łączność na 12 minut podczas MaintGrp-Odd, podczas gdy EPG-DB na Node 111/112 działa bez przerwy',
          causes: [
            'Serwer na `Node 113 Eth1/5` (`IPG-ACC-SINGLE`) ma wyłącznie jeden uplink do `ALPHA-LEAF-103`; żadne ustawienia GIR nie utrzymają ruchu przez restartowany pojedynczy przełącznik.',
            'Ocena ryzyka CAB błędnie założyła, że GIR zapewnia bezprzerwową pracę dla wszystkich portów.'
          ],
          resolution: [
            'Wyraźnie rozdzielaj promień rażenia vPC i single-homed w planach CAB i rezerwuj okna przestoju dla przełączników z hostami pojedynczymi.',
            'Docelowo: podłącz kluczowe serwery dwoma łączami vPC do `Node 113/114` (`IPG-VPC-SRV-LACP`).'
          ]
        },
        {
          symptom: 'Po restarcie Node 115 w trybie konserwacji GIR jego porty dostępowe pozostają wyłączone, a sąsiedzi BGP w stanie Idle',
          causes: [
            'Pozostała aktywna ręczna blokada konserwacyjna (`fabricNodeBlk` / GIR `isolate`) lub `maintMaintP` zatrzymało się, czekając na ręczne przywrócenie.',
            'Lub `Node 115` nie przeszedł po starcie weryfikacji `policyelem` / `fnvread`.'
          ],
          resolution: [
            'Sprawdź `moquery -c maintUpgJob` i `acidiag fnvread` na `APIC-ALPHA-01`, potwierdzając stan `active` i docelową wersję na `Node 115`.',
            'Zdejmij izolację GIR (wyjdź z maintenance mode) i potwierdź powrót `Established` w `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dokładnie robi Graceful Insertion and Removal (GIR) przed restartem przełącznika leaf lub border leaf?',
          a: 'B1-B2: GIR płynnie przekierowuje ruch routingu i serwerów na sąsiednie węzły przed restartem, unikając gwałtownych czarnych dziur. Szczegóły Senior: Gdy `maintMaintP` uruchamia się z `graceful=yes` na `ALPHA-BL-105` (`Node 115`), ACI podnosi metrykę przeciążenia IS-IS w stronę spine, zamyka sesje BGP/OSPF z `WAN-RTR-01` i opuszcza interfejsy hostów, aby serwery vPC (`Node 111/112`) i `WAN-RTR-01/02` przeniosły ruch na `Node 112` i `Node 116` przed resetem ASIC. Kontynuacja: Czy GIR chroni przed przerwą serwer podpięty pojedynczo do `Node 113 Eth1/5`? Nie — hosty single-homed zawsze tracą łączność na czas restartu swojego leafa.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przed uruchomieniem `MaintGrp-Odd` (`Node 111, 113, 115`) trzeba sprawdzić `show port-channel summary` na przełącznikach parzystych (`Node 112, 114, 116`)?',
          a: 'B1-B2: Jeśli parzyste ramię vPC jest już wyłączone lub źle skonfigurowane, restart nieparzystego przełącznika całkowicie odetnie serwer dual-homed. Szczegóły Senior: Ciche usterki LACP lub okablowania po zapasowej stronie bywają niewidoczne, dopóki ramię `Node 111 Eth1/10` przenosi ruch. Kontrola `(P)` Up na `Node 112` oraz `Established` w `show bgp` na `Node 116` potwierdza realną redundancję *zanim* GIR odizoluje `Node 111` i `Node 115`. Kontynuacja: Co zrobić, jeśli `Node 112 Eth1/10` ma stan `(s)`? Naprawić parzyste ramię przed restartem `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy GIR zabezpieczy Border Leaf (`Node 115`), jeśli `WAN-RTR-01` zestawia BGP tylko z `Node 115`, a `WAN-RTR-02` jest wyłączony na prace serwisowe?',
          a: 'B1-B2: Nie — GIR odprowadza ruch, co działa wyłącznie wtedy, gdy alternatywna aktywna ścieżka (`Node 116` <-> `WAN-RTR-02`) rzeczywiście istnieje. Szczegóły Senior: GIR nie tworzy redundancji, a jedynie przyspiesza zbieżność na pozostałe łącza. Jeśli `WAN-RTR-02` nie działa, wyizolowanie `Node 115` nadal wycofa wszystkie trasy `TEN-PRODUCTION` z korporacyjnego WAN na cały czas restartu `Node 115`. Zawsze koordynuj okna z zespołami `WAN-RTR-01/02` i `FW-ALPHA-HA`. Kontynuacja: Co się dzieje, jeśli zapomnisz wycofać ręczną izolację GIR po starcie `Node 115`? Węzeł zostaje wyłączony z ruchu z opuszczonymi portami.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas aktualizacji `MaintGrp-Odd` przełącznik `Node 111` zawiesza się przy starcie i nie wraca do `fnvread`, podczas gdy `Node 112` bez problemu obsługuje `EPG-DB`. Co robisz najpierw: downgrade `Node 111` czy zatrzymanie `MaintGrp-Even`?',
          a: 'B1-B2: Natychmiast wstrzymaj `MaintGrp-Even`, aby `Node 112` pozostał online i zdrowy, a następnie diagnozuj `Node 111` przez konsolę bez ryzyka podwójnej awarii. Szczegóły Senior: Nigdy nie pozwól harmonogramowi przejść do `MaintGrp-Even` (`Node 112, 114, 116`), dopóki węzeł nieparzysty nie wstanie — inaczej wyłączysz obie strony vPC i oba Border Leaf naraz. Gdy `Node 112` utrzymuje `EPG-DB` na stabilnej starszej wersji, masz czas na konsolę CIMC `Node 111`, zebranie logów i decyzję między naprawą a downgrade’em. Kontynuacja: Dlaczego `configRollbackP` nie pomoże tu na `Node 111`? Bo awaria dotyczy rozruchu/firmware, a nie polityk MIT.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt polityk GIR i gotowości przełączania vPC/BGP przed restartem w DC-ALPHA',
        objectives: [
          'Zweryfikować konfigurację `maintMaintP` (`graceful=yes`) i grup Odd/Even `maintMaintGrp` na `APIC-ALPHA-01`.',
          'Potwierdzić gotowość ocalałego vPC (`Node 112`) i Border Leaf (`Node 116`) przed izolacją węzłów nieparzystych.'
        ],
        steps: [
          'Odpytaj `moquery -c maintMaintGrp` i `moquery -c maintMaintP`, potwierdzając `graceful=yes`.',
          'Wykonaj `show port-channel summary` oraz `show vpc extended` na `Node 112`, sprawdzając parzyste ramiona.',
          'Sprawdź `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` na `Node 116`, potwierdzając zapasowy routing WAN.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-ops-change-control-tac-escalation
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-change-control-tac-escalation',
    {
      title: 'Чеклісти продакшн CAB, точкові read-only пакети доказів (область techsupport) і детерміновані межі відкату',
      designBrief:
        'Стандартизуйте перед- і постзмінні перевірки CAB, точковий збір read-only архівів techsupport для Cisco TAC і чіткі пороги між відкатом та ескалацією в EuroForge DC-ALPHA.',
      overview:
        'Висока доступність ACI спирається на дисципліну **Change Advisory Board (CAB)** перед будь-якими правками у `TEN-PRODUCTION` чи `L3OUT-WAN-BGP` та грамотну ескалацію до **Cisco TAC**, якщо інцидент не піддається першій лінії. Збір неконтрольованого `techsupport` зі всієї фабрики під час P1 забиває диск APIC `/data`, тоді як точковий **`dbgexpTechSupP`** (лише **`APIC` + уражені вузли `Node 111`/`115`**) швидко дає потрібні дані. Не менш важливо знати **детерміновані межі відкату** — коли `configRollbackP` рятує ситуацію, а коли потрібно зупинитися і передати кейс TAC.',
      keyConcepts: [
        {
          term: 'Передзмінний чекліст готовності CAB (read-only база)',
          detail: 'Перед кожним вікном CAB у EuroForge фіксують пʼять артефактів: (1) `acidiag avread` (`255 Fully Fit`) і `fnvread`, (2) базову кількість `faultInst` (`lc="raised"`), (3) `healthInst` цільових тенантів, (4) свіжий `configSnapshot` + зашифрований `configExportP`, і (5) явні критерії та таймбокс відкату.'
        },
        {
          term: 'Гігієна точкового збору `techsupport` (`dbgexpTechSupP`)',
          detail: 'Не запускайте повний збір із 20 вузлів під час аварії без прямого запиту TAC. Створюйте **`on-demand` `dbgexpTechSupP`** виключно для **кластера APIC + конкретних уражених leaf (`Node 111`, `Node 115`)** з експортом по `mgmt:oob` (`10.250.0.0/24`) і видаляйте старі бандли з `/data/techsupport`.'
        },
        {
          term: 'Пакет доказів для ескалації в Cisco TAC',
          detail: 'Якісний Sev-1 кейс до TAC містить: точні версії ПЗ (`firmwareRunning`), `acidiag avread` & `fnvread`, час інциденту в `UTC`, проблемні IP/VLAN/EPG, витяг останніх змін `aaaModLR`, точкові архіви `techsupport` та вже зняті `show`/`moquery`.'
        },
        {
          term: 'Детермінована межа між відкатом і зупинкою для ескалації',
          detail: 'Робіть **відкат** одразу, якщо недавня правка MIT (`aaaModLR` `txId`) зламала трафік і Snapshot Diff не містить сторонніх правок. **Зупиніть відкат і ескалуйте в TAC** при збоях ASIC, переході APIC у `1/3` Read-Only, пошкодженні прошивки або втраті ключів порт-груп `VCENTER-ALPHA-01`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ворота виконання CAB та прийняття рішення про ескалацію TAC в EuroForge',
          detail:
            'Детермінований операційний цикл:\n```\n  [Pre-CAB Gate]   avread=255 + база faults + configSnapshot + таймбокс відкату\n         |\n  [Виконання]      Застосування Terraform/Ansible/GUI/MaintGrp\n         |\n  [Перевірка]      Звірка healthInst, faults, show endpoint, show bgp -> OK (Закрити CAB)\n         | (ЗБІЙ у межах таймбоксу!)\n         v\n  [Аналіз межі]    Чиста регресія MIT? --ТАК--> Snapshot Diff -> Точковий відкат\n                                        --НІ (HW/Кворум/Прошивка/VMM Key)--> СТОП!\n                                        Збір точкового dbgexpTechSupP -> Cisco TAC\n```'
        },
        {
          title: 'Гігієна сховища: запобігання переповненню `/data/techsupport`',
          detail: 'Кожен архів `on-demand` `techsupport` на APIC важить кілька гігабайтів у `/data/techsupport`. Серійний збір без автоматичного вивантаження на SCP або ручного чищення здатен забити `/data` на `APIC-ALPHA-01` і спровокувати зупинку бази кластера.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `df -h /data/techsupport` на `APIC-ALPHA-01` і доступність зовнішнього SCP/SFTP по `mgmt:oob` до запуску `dbgexpTechSupP`. Операційний ризик: одночасний запуск збору `techsupport` по всіх вузлах фабрики під час оновлення ПЗ або високого CPU перевантажує контролери й затримує діагностику.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: дотримуйтеся погодженого таймбоксу CAB — якщо перевірка (`show zoning-rule`, `show bgp`, синтетичний тест) не пройшла й `aaaModLR` вказує на ваш `txId`, проаналізуйте Snapshot Diff і відкотіть лише цільовий тенант/піддерево (`configRollbackP` або Git revert), перевіривши відновлення `healthInst`.'
        }
      ],
      cliTitles: [
        'Контролер APIC: перед-/постзмінний чекліст CAB і статус точкового techsupport',
        'Leaf-комутатор і APIC: збір read-only доказів для TAC на рівні окремого leaf'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `avread`, `fnvread` і `configSnapshot` фіксують перевірену базу CAB; `dbgexpTechSupStatus` підтверджує вивантаження точкового архіву `APIC + Node 111/115` по `mgmt:oob` без переповнення `/data/techsupport`; `show tech-support brief` знімає стислий звіт leaf.',
      comparisonTable: {
        title: 'Матриця вибору: Відкат проти Зупинки й Ескалації в TAC',
        headers: ['Ознака першопричини', 'Безпечна дія', 'Чому саме так', 'Необхідні докази'],
        rows: [
          ['Помилковий `CON-WEB-TO-APP` / `fvBD` (`aaaModLR`)', 'Snapshot Diff -> точковий відкат', 'Чиста регресія MIT; детерміноване скасування', '`aaaModLR` `txId` + знімок до змін'],
          ['Випадкове видалення `VMM-DOM-VMWARE`', 'Стоп глобальний відкат; правка у vCenter', 'Відкат створює нові ключі порт-груп (`moref`)', 'Аудит vNIC у vCenter + стан `fvCEp`'],
          ['APIC `1/3` Minority Read-Only / збій шардів', 'Зупинити записи; відновити пару + TAC', 'База APIC заблокована; стирання небезпечне', '`acidiag avread`, `rvread`, точковий `dbgexpTechSupP`'],
          ['Падіння комутатора / ASIC / зависання прошивки', 'Ізоляція GIR / пауза MaintGrp -> TAC', 'Проблема ПЗ/заліза не лікується відкатом MIT', 'Leaf `show version`, консоль, точковий `techsupport`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Експорт P1 techsupport (`dbgexpTechSupP`) обривається посередині з помилкою export-failed, а GUI APIC гальмує',
          causes: [
            'Обрано опцію «Всі вузли фабрики» замість обмеження лише на `APIC` + уражені `Node 111`/`115`, що вичерпало простір у `/data/techsupport`.',
            'Або контракт `mgmt:oob` (`vzOOBBrCP`) / фаєрвол заблокував `TCP/22` SCP/SFTP до сервера збору логів.'
          ],
          resolution: [
            'Перевірте `df -h /data/techsupport` на `APIC-ALPHA-01` і видаліть застарілі локальні архіви.',
            'Створіть точковий `on-demand` `dbgexpTechSupP` лише для `APIC` + `Node 111/115` і перевірте звʼязність `TCP/22` по OOB.'
          ]
        },
        {
          symptom: 'Зміна CAB у `L3OUT-WAN-BGP` не проходить перевірку, і команда витрачає 40 хвилин на аналіз різниці, бо немає свіжого знімка',
          causes: [
            'На етапі підготовки CAB пропустили створення нового `configSnapshot` безпосередньо перед початком робіт, тож довелося звірятися зі старим нічним експортом.',
            'За два дні в дифі накопичилися сторонні правки з `TEN-DEVELOPMENT` і політик доступу.'
          ],
          resolution: [
            'Запровадьте жорсткий гейт CAB: знімайте `configSnapshot` (`cab-<ticket>-pre`) безпосередньо перед першим кроком і перевіряйте його наявність у `moquery -c configSnapshot`.',
            'За відсутності свіжого знімка витягніть `aaaModLR` за конкретний `txId` вікна змін і відкотіть лише ті обʼєкти.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які пʼять перевірок обовʼязково входять до передзмінного чекліста EuroForge CAB перед редагуванням `TEN-PRODUCTION`?',
          a: 'B1-B2: Перевірте здоровʼя кластера APIC, статус комутаторів, поточні помилки/оцінку здоровʼя, свіжий знімок до змін та зафіксовані умови відкату з таймбоксом. Деталі Senior: Конкретно: (1) `acidiag avread` (`255 Fully Fit`) і `fnvread` (`all active`), (2) базові `faultInst` (`lc="raised"`) та `healthInst` для `TEN-PRODUCTION`, (3) свіжий `configSnapshot` + перевірений шифрований `configExportP`, (4) перевірка резервності vPC/BGP (`Node 112`, `Node 116`), і (5) чіткий таймбокс і критерії відкату (`show zoning-rule`, `show bgp`). Уточнення: Навіщо робити знімок *безпосередньо перед* зміною, якщо є нічні бекапи? Щоб Snapshot Diff містив лише вашу дельту CAB без сторонніх денних правок.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому під час P1-інциденту потрібно обмежувати `dbgexpTechSupP` кластером APIC і конкретними ураженими leaf (`Node 111`, `Node 115`), а не обирати «Всі вузли»?',
          a: 'B1-B2: Збір techsupport з усієї фабрики триває значно довше, забиває диск контролера і затримує передачу реально потрібних для Cisco TAC логів. Деталі Senior: У багатоподовій фабриці всефабричний `dbgexpTechSupP` генерує гігантські архіви в `/data/techsupport`, ризикуючи переповнити `/data` на `APIC-ALPHA-01` і навантажити CPU під час збою. Точкова вибірка `APIC` + `Node 111/115` швидко дає повну діагностику шардів, політик та ASIC. Уточнення: Що слід перевірити на APIC перед запуском навіть точкового збору? Вільне місце `df -h /data/techsupport` і доступність SCP/SFTP по `mgmt:oob`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Назвіть три ситуації, коли потрібно зупинитися й ескалувати до Cisco TAC замість запуску APIC `configRollbackP`.',
          a: 'B1-B2: Апаратні збої ASIC, проблеми кворуму/бази APIC і помилки завантаження прошивок не лікуються відкатом знімків конфігурації. Деталі Senior: Зокрема: (1) збій ядра чи паритету ASIC на `Node 111`, (2) режим APIC `1/3` Minority Read-Only чи зависла реплікація шардів (`acidiag rvread`), і (3) провалене оновлення прошивки/EPLD. Крім того, після видалення `VMM-DOM-VMWARE` сліпий відкат створює новий ключ `moref` порт-групи, залишаючи VM у `VCENTER-ALPHA-01` відʼєднаними — тут потрібне узгоджене виправлення у vCenter. Уточнення: Чи варто знімати `techsupport` *до* перезавантаження зламаного вузла? Так — ребут стирає оперативний стан ASIC/ядра, потрібний TAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівник запитує, чому автоматизований конвеєр не може відмовитися від знімків CAB і покладатися лише на «Git revert + `terraform apply`» як засіб відкату. Поясніть ризик.',
          a: 'B1-B2: `Git revert + terraform apply` працює лише тоді, коли Terraform володіє 100% обʼєктів, а кластер APIC і state-файл неушкоджені. Деталі Senior: Якщо частковий збій пошкодить `terraform.tfstate`, якщо всередині вікна стався дрейф від `NDO`/GUI або граф залежностей Terraform упреться в `prevent_destroy`, зовнішній відкат застрягне — натомість вбудований APIC `configSnapshot` Diff + точковий `configRollbackP` працює всередині самого APIC навіть за недоступності CI/Git. Найкраща практика поєднує GitOps із нативними знімками APIC. Уточнення: У чому GitOps сильніший за знімки APIC? У рецензуванні змін колегами та офлайн-перевірці в CI до запуску.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання передзмінного чекліста CAB та налаштування точкового пакету TAC',
        objectives: [
          'Сформувати повторювану 5-пунктову перевірку CAB (`avread`, `fnvread`, `faultInst`, `healthInst`, `configSnapshot`).',
          'Перевірити точковий `dbgexpTechSupP`, обмежений лише APIC і ураженими вузлами.'
        ],
        steps: [
          'Виконайте `acidiag avread`, `acidiag fnvread` і `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` як базовий зріз T-0.',
          'Перевірте `moquery -c configSnapshot` і `moquery -c dbgexpTechSupP` на наявність знімка та точкового вибору вузлів.',
          'Задокументуйте точні тригери відкату та межу ескалації до TAC для не-MIT відмов.'
        ]
      }
    },
    {
      title: 'Listy kontrolne CAB w produkcji, zawężone paczki dowodowe (zakres techsupport) i deterministyczne granice wycofania',
      designBrief:
        'Standaryzuj kontrole przed- i powdrożeniowe CAB, celowane zbieranie paczek techsupport tylko do odczytu dla Cisco TAC oraz wyraźne progi decyzji wycofaj vs eskaluj w EuroForge DC-ALPHA.',
      overview:
        'Wysoka dostępność ACI zależy od dyscypliny **Change Advisory Board (CAB)** przed dotknięciem `TEN-PRODUCTION` lub `L3OUT-WAN-BGP` oraz czystej higieny eskalacji do **Cisco TAC**, gdy incydent opiera się pierwszej linii. Zbieranie pełnofabrycznego `techsupport` ze wszystkich węzłów podczas P1 zapycha `/data` na APIC, natomiast zawężony **`dbgexpTechSupP`** (**`APIC` + konkretne uszkodzone `Node 111`/`115`**) szybko dostarcza komplet danych. Kluczowa jest też znajomość **granic deterministycznego wycofania** — kiedy `configRollbackP` naprawia regresję, a kiedy należy przerwać i eskalować do TAC.',
      keyConcepts: [
        {
          term: 'Przedzmianowa lista kontrolna gotowości CAB (baza tylko do odczytu)',
          detail: 'Każde okno CAB w EuroForge zabezpiecza pięć elementów przed startem: (1) `acidiag avread` (`255 Fully Fit`) i `fnvread`, (2) bazową liczbę `faultInst` (`lc="raised"`), (3) `healthInst` docelowych dzierżawców, (4) świeży `configSnapshot` + szyfrowany `configExportP` oraz (5) jawne kryteria wycofania i limit czasu (timebox).'
        },
        {
          term: 'Higiena zawężonego zbierania `techsupport` (`dbgexpTechSupP`)',
          detail: 'Unikaj uruchamiania zrzutu z 20 przełączników podczas awarii, chyba że TAC wyraźnie tego zażąda. Twórz **`on-demand` `dbgexpTechSupP`** obejmujący wyłącznie **klaster APIC + konkretne dotknięte leaf (`Node 111`, `Node 115`)**, wysyłany po `mgmt:oob` (`10.250.0.0/24`), i usuwaj stare archiwa z `/data/techsupport`.'
        },
        {
          term: 'Pakiet dowodowy dla eskalacji do Cisco TAC',
          detail: 'Kompletne zgłoszenie Sev-1 do TAC zawiera: dokładne wersje firmware (`firmwareRunning`), `acidiag avread` & `fnvread`, dokładne znaczniki czasu `UTC`, problematyczne IP/VLAN/EPG, ostatnie wpisy `aaaModLR`, zawężone archiwa `techsupport` oraz wyniki już wykonanych komend `show`/`moquery`.'
        },
        {
          term: 'Deterministyczna granica między wycofaniem a zatrzymaniem i eskalacją',
          detail: 'Wykonaj **wycofanie** natychmiast, gdy świeża zmiana MIT (`aaaModLR` `txId`) przerwała ruch, a Snapshot Diff nie wykazuje równoległych zmian. **Zatrzymaj wycofanie i eskaluj do TAC** przy awariach ASIC, trybie APIC `1/3` Read-Only, uszkodzonym firmware lub utraconych kluczach port-grup `VCENTER-ALPHA-01`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bramka realizacji CAB i decyzji o eskalacji do TAC w EuroForge',
          detail:
            'Deterministyczny cykl operacyjny:\n```\n  [Bramka Pre-CAB] avread=255 + baza błędów + configSnapshot + limit czasu wycofania\n         |\n  [Wykonanie]      Wdrożenie Terraform/Ansible/GUI/MaintGrp\n         |\n  [Weryfikacja]    Porównanie healthInst, błędów, show endpoint, show bgp -> OK (Zamknij CAB)\n         | (AWARIA w limicie czasu!)\n         v\n  [Analiza granic] Czysta regresja MIT? --TAK--> Snapshot Diff -> Punktowe wycofanie\n                                        --NIE (HW/Kworum/Firmware/VMM Key)--> STOP!\n                                        Zbierz zawężony dbgexpTechSupP -> Cisco TAC\n```'
        },
        {
          title: 'Higiena pamięci masowej: zapobieganie przepełnieniu `/data/techsupport`',
          detail: 'Każda paczka `on-demand` `techsupport` na APIC potrafi zająć kilka gigabajtów w `/data/techsupport`. Wielokrotne zrzuty bez eksportu na SCP lub ręcznego sprzątania mogą zapełnić `/data` na `APIC-ALPHA-01` i wywołać zatrzymanie bazy klastra.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: sprawdź `df -h /data/techsupport` na `APIC-ALPHA-01` oraz osiągalność zewnętrznego SCP/SFTP przez `mgmt:oob` przed wywołaniem `dbgexpTechSupP`. Ryzyko operacyjne: uruchomienie zrzutu `techsupport` ze wszystkich węzłów jednocześnie podczas aktualizacji firmware lub wysokiego CPU spowalnia kontrolery i opóźnia diagnostykę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przestrzegaj uzgodnionego w CAB limitu czasu — jeśli weryfikacja (`show zoning-rule`, `show bgp`, test aplikacji) zawiedzie, a `aaaModLR` wskazuje Twój `txId`, przejrzyj Snapshot Diff i wycofaj wyłącznie właściwego dzierżawcę/poddrzewo (`configRollbackP` lub Git revert), potwierdzając powrót `healthInst`.'
        }
      ],
      cliTitles: [
        'Kontroler APIC: bazowa kontrola CAB przed/po zmianie i weryfikacja statusu zawężonego techsupport',
        'Przełącznik Leaf i APIC: zbieranie dowodów tylko do odczytu dla TAC na pojedynczym leafie'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `avread`, `fnvread` i `configSnapshot` dokumentują zweryfikowaną bazę CAB; `dbgexpTechSupStatus` potwierdza eksport zawężonej paczki `APIC + Node 111/115` po `mgmt:oob` bez przepełnienia `/data/techsupport`; `show tech-support brief` zbiera zwięzły stan leafa.',
      comparisonTable: {
        title: 'Macierz decyzyjna: Wycofanie vs Zatrzymanie i Eskalacja do TAC',
        headers: ['Sygnatura przyczyny źródłowej', 'Bezpieczne działanie', 'Dlaczego', 'Wymagane dowody'],
        rows: [
          ['Błędny `CON-WEB-TO-APP` / `fvBD` (`aaaModLR`)', 'Snapshot Diff -> punktowe wycofanie', 'Czysta regresja MIT; deterministyczne cofnięcie', '`aaaModLR` `txId` + migawka sprzed zmiany'],
          ['Przypadkowe usunięcie `VMM-DOM-VMWARE`', 'Stop globalny rollback; korekta w vCenter', 'Rollback tworzy nowe klucze port-grup (`moref`)', 'Audyt vNIC w vCenter + stan `fvCEp`'],
          ['APIC `1/3` Minority Read-Only / błąd szardu', 'Wstrzymaj zapisy; odzyskaj parę + TAC', 'Baza APIC zablokowana; czyszczenie groźne', '`acidiag avread`, `rvread`, zawężony `dbgexpTechSupP`'],
          ['Awaria przełącznika / ASIC / zawieszenie firmware', 'Izolacja GIR / pauza MaintGrp -> TAC', 'Usterka sprzętu/SW poza zasięgiem MIT rollback', 'Leaf `show version`, konsola, zawężony `techsupport`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Eksport P1 techsupport (`dbgexpTechSupP`) przerywa się w połowie z błędem export-failed, a GUI APIC zwalnia',
          causes: [
            'Wybrano opcję „Wszystkie węzły w fabryce” zamiast ograniczenia do `APIC` + uszkodzonych `Node 111`/`115`, co wyczerpało miejsce w `/data/techsupport`.',
            'Lub kontrakt `mgmt:oob` (`vzOOBBrCP`) / zapora zablokowała port `TCP/22` SCP/SFTP do serwera odbiorczego.'
          ],
          resolution: [
            'Sprawdź `df -h /data/techsupport` na `APIC-ALPHA-01` i usuń nieaktualne paczki lokalne.',
            'Utwórz zawężony `on-demand` `dbgexpTechSupP` wyłącznie dla `APIC` + `Node 111/115` i sprawdź łączność `TCP/22` po OOB.'
          ]
        },
        {
          symptom: 'Zmiana CAB w `L3OUT-WAN-BGP` nie przechodzi testów, a zespół traci 40 minut na analizę różnic, bo brakuje świeżej migawki',
          causes: [
            'Podczas przygotowania CAB pominięto utworzenie `configSnapshot` tuż przed wdrożeniem, zmuszając do porównania z wczorajszym eksportem nocnym.',
            'Przez dwie doby w diffie nazbierały się równoległe edycje z `TEN-DEVELOPMENT` i polityk dostępu.'
          ],
          resolution: [
            'Wprowadź twardą bramkę CAB: twórz `configSnapshot` (`cab-<ticket>-pre`) i weryfikuj go w `moquery -c configSnapshot` *przed* pierwszym krokiem zmiany.',
            'Gdy brak świeżej migawki, odczytaj `aaaModLR` dla dokładnego `txId` okna CAB i wycofaj tylko te konkretne MO.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie pięć sprawdzeń należy do każdej przedzmianowej listy kontrolnej CAB w EuroForge przed edycją `TEN-PRODUCTION`?',
          a: 'B1-B2: Zweryfikuj kondycję klastra APIC, status przełączników, aktywne błędy/Health Score, świeżą migawkę sprzed zmiany oraz udokumentowany warunek wycofania z limitem czasu. Szczegóły Senior: Konkretnie: (1) `acidiag avread` (`255 Fully Fit`) i `fnvread` (`all active`), (2) bazowe `faultInst` (`lc="raised"`) oraz `healthInst` `TEN-PRODUCTION`, (3) świeży `configSnapshot` + zweryfikowany szyfrowany `configExportP`, (4) sprawdzenie redundancji vPC/BGP (`Node 112`, `Node 116`) i (5) dokładny limit czasu oraz kryteria wycofania (`show zoning-rule`, `show bgp`). Kontynuacja: Po co robić migawkę *tuż przed* zmianą, skoro działają nocne kopie? Aby Snapshot Diff pokazał wyłącznie Twoją deltę CAB bez dobowych zmian innych zespołów.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego podczas incydentu P1 należy zawężać `dbgexpTechSupP` do klastra APIC i dotkniętych przełączników (`Node 111`, `Node 115`), zamiast wybierać „Wszystkie węzły”?',
          a: 'B1-B2: Zbieranie techsupport ze wszystkich przełączników trwa znacznie dłużej, zapełnia dysk kontrolera i opóźnia przekazanie logów, których faktycznie potrzebuje Cisco TAC. Szczegóły Senior: W rozbudowanej fabryce zrzut ze wszystkich węzłów tworzy ogromne archiwa w `/data/techsupport`, grożąc przepełnieniem `/data` na `APIC-ALPHA-01` i obciążeniem CPU podczas awarii. Zawężenie do `APIC` + `Node 111/115` szybko dostarcza komplet logów szardów, polityk i ASIC. Kontynuacja: Co sprawdzić na APIC przed uruchomieniem nawet zawężonej paczki? Wolne miejsce `df -h /data/techsupport` i dostępność SCP/SFTP po `mgmt:oob`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Podaj trzy sytuacje, w których MUSISZ przerwać i eskalować do Cisco TAC zamiast uruchamiać `configRollbackP` na APIC.',
          a: 'B1-B2: Awarie sprzętu lub ASIC, problemy z kworum/bazą APIC oraz błędy rozruchu firmware nie są naprawiane przez cofanie konfiguracji. Szczegóły Senior: W szczególności: (1) awarie jądra/parzystości ASIC na `Node 111`, (2) tryb APIC `1/3` Minority Read-Only lub zablokowana replikacja szardów (`acidiag rvread`), oraz (3) nieudana aktualizacja firmware/EPLD. Ponadto po skasowaniu `VMM-DOM-VMWARE` ślepy rollback tworzy nowy klucz `moref` port-grupy, zostawiając VM w `VCENTER-ALPHA-01` odpięte — co wymaga naprawy po stronie vCenter. Kontynuacja: Czy nadal warto zebrać `techsupport` *przed* restartem uszkodzonego węzła? Tak — restart czyści ulotny stan ASIC/jądra potrzebny TAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Menedżer pyta, dlaczego potok automatyzacji nie może zrezygnować z migawek CAB i polegać wyłącznie na „Git revert + `terraform apply`” jako planie wycofania. Wyjaśnij ryzyko.',
          a: 'B1-B2: `Git revert + terraform apply` działa tylko wtedy, gdy Terraform jest właścicielem 100% obiektów, a klaster APIC i plik stanu są w pełni sprawne. Szczegóły Senior: Jeśli częściowy błąd uszkodzi `terraform.tfstate`, jeśli w trakcie okna wystąpił dryf `NDO`/GUI albo graf Terraform zablokuje się na `prevent_destroy`, zewnętrzne wycofanie utknie — natomiast natywny APIC `configSnapshot` Diff + punktowy `configRollbackP` działa wewnątrz APIC nawet przy awarii runnerów CI czy serwera Git. Najlepsza praktyka łączy GitOps z natywnymi migawkami APIC. Kontynuacja: W czym GitOps przewyższa migawki APIC? W przeglądzie kodu (peer review) oraz automatycznym testowaniu w CI przed wykonaniem.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja przedzmianowej listy CAB i zawężania pakietu dowodowego TAC',
        objectives: [
          'Złożyć powtarzalną 5-punktową kontrolę CAB (`avread`, `fnvread`, `faultInst`, `healthInst`, `configSnapshot`).',
          'Zweryfikować zawężony `dbgexpTechSupP` ograniczony do APIC i dotkniętych węzłów.'
        ],
        steps: [
          'Uruchom `acidiag avread`, `acidiag fnvread` i `moquery -c faultInst -f \'fault.Inst.lc=="raised"\'` jako bazę T-0 CAB.',
          'Sprawdź `moquery -c configSnapshot` i `moquery -c dbgexpTechSupP`, potwierdzając obecność migawki i zawężoną listę węzłów.',
          'Udokumentuj dokładne wyzwalacze wycofania oraz granicę eskalacji do TAC dla awarii spoza MIT.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. aci5d3-ops-device-role-command-map
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-ops-device-role-command-map',
    {
      title: 'Довідник read-only CLI-команд і ролей пристроїв: APIC (moquery, acidiag), Leaf (show endpoint, show zoning-rule), Spine (show coop) і зовнішній WAN-маршрутизатор (show bgp)',
      designBrief:
        'Усуньте плутанину між контекстами CLI під час P1-інцидентів, чітко розмежувавши read-only команди для APIC, Leaf, Spine, зовнішнього WAN-маршрутизатора та робочої станції автоматизації.',
      overview:
        'Одна з найчастіших помилок інженерів при переході з Catalyst/NX-OS на Cisco ACI — запуск апаратних команд leaf на APIC або пошук `acidiag avread` на spine-комутаторі. Кожна роль у EuroForge `DC-ALPHA` має власний операційний контекст: **APIC (`APIC-ALPHA-01`)** володіє MIT (`moquery`, `acidiag`, `show faults`), **Leaf (`Node 111`, `Node 115`)** — локальними хостами, інкапсуляціями VLAN, TCAM-контрактами й VRF RIB/BGP (`show endpoint`, `show zoning-rule`, `show ip route vrf`), **Spine (`ALPHA-SPINE-101`)** — каталогом COOP і IS-IS (`show coop`, `show isis`), **зовнішній WAN-маршрутизатор (`WAN-RTR-01`)** — зовнішнім eBGP (`show bgp`), а **робоча станція** — сухими прогонами IaC/REST.',
      keyConcepts: [
        {
          term: 'Контекст контролера APIC (`APIC-ALPHA-01/02/03`)',
          detail: 'APIC — це **центр політик і кластерного кворуму**, а не комутатор пересилання. Виконуйте тут `acidiag avread`, `acidiag rvread`, `acidiag fnvread`, `moquery -c <class>`, `show faults` і `ntpq -p`. Не шукайте на APIC апаратних таблиць `show zoning-rule` чи `show endpoint`.'
        },
        {
          term: 'Контекст Leaf і Border Leaf (`Node 111..116`)',
          detail: 'Leaf обслуговують хости (`111..114`) та `L3OUT-WAN-BGP` (`115..116`). Виконуйте `show interface transceiver details`, `show port-channel summary`, `show vlan extended`, `show endpoint`, `show vrf`, `show zoning-rule scope <vnid>`, `show zoning-filter`, `show ip route vrf` і `show bgp ipv4 unicast summary vrf`. Також працює локальний `moquery` по конкретному дереву `sys/`.'
        },
        {
          term: 'Контекст комутатора Spine (`ALPHA-SPINE-101/102`)',
          detail: 'Spine забезпечують **IS-IS андерлей**, **каталог кінцевих точок COOP** і **MP-BGP EVPN** route reflection — вони **не** вивчають хости на портах доступу й не застосовують `zoning-rule`. Використовуйте `show coop internal info repo ep`, `show isis adjacency` та `show bgp l2vpn evpn summary`.'
        },
        {
          term: 'Контексти зовнішнього маршрутизатора (`WAN-RTR-01`) і робочої станції',
          detail: 'На `WAN-RTR-01` (`AS 65500`, IOS-XE/NX-OS) стандартні команди (`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`) перевіряють, що саме ACI реально оголосив назовні. На **робочій станції** запускайте `curl` `GET`, `pytest`, `ansible-playbook --check --diff` і `terraform plan`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Міжрольова карта read-only CLI-команд EuroForge',
          detail:
            'Де саме виконується кожна команда в `DC-ALPHA`:\n```\n  [Робоча станція]        curl GET /api/node/... | python3 audit.py | terraform plan | ansible --check\n           |\n  [APIC-ALPHA-01/02/03]   acidiag avread | acidiag fnvread | moquery -c faultInst/aaaModLR/healthInst\n           |\n  [ALPHA-SPINE-101/102]   show coop internal info repo ep | show isis adjacency | show bgp l2vpn evpn\n           |\n  [ALPHA-LEAF-101/BL-105] show interface transceiver | show vlan extended | show endpoint\n                          show zoning-rule scope <vnid> | show ip route vrf | show bgp ipv4 vrf\n           |\n  [WAN-RTR-01 (AS 65500)] show bgp ipv4 unicast summary | show ip route | show bfd neighbors\n```'
        },
        {
          title: 'Логічний MIT (`APIC moquery`) проти конкретного MIT комутатора (`Leaf moquery`)',
          detail: 'Обидва рівні підтримують `moquery`, але читають різні дерева: на APIC це загальнофабрична логічна політика (`uni/...`), тоді як на `Node 111` `moquery` запитує локальні обʼєкти `sys/`, доводячи, чи справді `policyelem` матеріалізував налаштування в апаратному стані цього leaf.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: завжди перевіряйте запрошення SSH (`apic1#` проти `leaf-111#` проти `spine-101#` проти `WAN-RTR-01#`) і рівень привілеїв read-only перед вставкою діагностичних команд. Операційний ризик: сліпе виконання глибоких внутрішніх `vsh_lc` / `elam` або невідфільтрованих `moquery` під високим CPU може перевантажити консоль; починайте з базових фільтрованих `show` та `moquery`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: read-only команди (`show`, `moquery`, `acidiag avread`, `terraform plan`) не змінюють стан системи; якщо діагностичний вивід завис через відсутність фільтра, коректно перервіть сесію (`Ctrl+C`) та повторіть команду із звуженим фільтром (`-f`, `scope`, `grep`).'
        }
      ],
      cliTitles: [
        'APIC і Spine: рольові read-only перевірки (кворум/MIT на APIC проти COOP/IS-IS на Spine)',
        'Leaf (Node 111 / Node 115) і зовнішній WAN-маршрутизатор (WAN-RTR-01): перевірка просування, політик і BGP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кожна команда виконується у своєму домені — APIC звітує про кластер і MIT, Spine показує IS-IS/COOP/EVPN, Leaf перевіряє VLAN/endpoints/TCAM `zoning-rule`/VRF RIB, а `WAN-RTR-01` підтверджує прийом маршрутів eBGP.',
      comparisonTable: {
        title: 'Довідкова матриця read-only діагностичних команд за ролями пристроїв',
        headers: ['Роль пристрою', 'Основна зона відповідальності', 'Ключові read-only команди', 'Команди, що НЕ належать цій ролі'],
        rows: [
          ['**APIC** (`APIC-ALPHA-01`)', 'Логіка MIT, кворум, помилки, REST API', '`acidiag avread`, `acidiag fnvread`, `moquery -c faultInst`, `show faults`', '`show endpoint`, `show zoning-rule`, `show coop`'],
          ['**Leaf / BL** (`Node 111`, `115`)', 'Вивчення EP, VLAN encap, TCAM, L3Out', '`show endpoint`, `show zoning-rule`, `show vlan extended`, `show ip route vrf`', '`acidiag avread`, `show coop internal info repo`'],
          ['**Spine** (`ALPHA-SPINE-101`)', 'IS-IS Clos, каталог COOP, MP-BGP EVPN', '`show coop internal info repo ep`, `show isis adjacency`, `show bgp l2vpn evpn`', '`show zoning-rule`, `acidiag avread`'],
          ['**Зовнішній WAN** (`WAN-RTR-01`)', 'Зовнішній eBGP (`AS 65500`), корпоративний WAN', '`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`', '`moquery`, `acidiag`, `show zoning-rule`'],
          ['**Робоча станція** (CI/Ops)', 'Опитування REST, тести, сухі прогони IaC', '`curl` GET, `pytest`, `ansible-playbook --check`, `terraform plan`', 'Прямий CLI ASIC/COOP комутатора']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Молодший інженер підключається до APIC-ALPHA-01 і не може знайти `show endpoint` або `show zoning-rule` для діагностики EPG-DB',
          causes: [
            'Таблиці кінцевих точок (`EPM`) і апаратний TCAM `zoning-rule` знаходяться на **Leaf-комутаторах** (`Node 111/112`), а не на контролері APIC.',
            'APIC зберігає лише логічний облік `fvCEp` у MIT (`moquery -c fvCEp`), тоді як перевірка таблиць пересилання вимагає SSH на цільовий leaf.'
          ],
          resolution: [
            'Виконайте `moquery -c fvCEp -f \'fv.CEp.ip=="10.103.1.40"\'` на `APIC-ALPHA-01`, щоб дізнатися, на якому leaf (`Node 111`) живе хост.',
            'Підключіться до `Node 111` по SSH і запустіть `show endpoint ip 10.103.1.40` та `show zoning-rule scope 2818049` безпосередньо на leaf.'
          ]
        },
        {
          symptom: 'Команда `show endpoint` на ALPHA-SPINE-101 не видає записів для 10.103.1.40, через що команда підозрює втрату трафіку на Spine',
          causes: [
            'Spine не ведуть локальних таблиць хостів `EPM` (`show endpoint`) — вони зберігають загальнофабричну відповідність MAC/IP до TEP у репозиторії **COOP**.',
            'Запуск leaf-команди `show endpoint` на spine створює хибнонегативний результат.'
          ],
          resolution: [
            'Виконайте `show coop internal info repo ep key 10.103.1.40` на `ALPHA-SPINE-101` для перевірки запису COOP.',
            'Перевірте `show isis adjacency` на `ALPHA-SPINE-101`, переконавшись у справності лінків андерлею до `Node 111..116`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На якій ролі пристрою виконується `acidiag avread`, на якій `show zoning-rule`, а на якій `show coop internal info repo ep`?',
          a: 'B1-B2: `acidiag avread` виконується на контролері APIC, `show zoning-rule` — на Leaf-комутаторах, а `show coop internal info repo ep` — на Spine-комутаторах. Деталі Senior: Кожна роль має команди свого рівня: APIC відповідає за кворум (`avread`, `fnvread`) і намір MIT (`moquery`); Leaf — за апаратний TCAM контрактів (`show zoning-rule`) і локальний EPM (`show endpoint`); Spine — за проксі-каталог COOP (`show coop`) і андерлей IS-IS (`show isis adjacency`). Уточнення: Що запускається на `WAN-RTR-01`? Звичайні маршрутизаторні команди на кшталт `show bgp ipv4 unicast summary` та `show ip route`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи можна запускати `moquery` безпосередньо на Nexus 9000 ACI Leaf, і чим його вивід відрізняється від `moquery` на APIC?',
          a: 'B1-B2: Так — на APIC `moquery` запитує логічну базу політик усієї фабрики, тоді як на Leaf він запитує лише локальні обʼєкти конкретного комутатора. Деталі Senior: На `APIC-ALPHA-01` `moquery -c fvBD` читає логічний `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`. На `Node 111` `moquery -c l2BD` або `actrlRule` перевіряє скомпільований `sys/` MIT, доставлений процесом `policyMgr` по OpFlex — доводячи, чи дійсно намір APIC матеріалізувався на цьому leaf. Уточнення: Коли Leaf `moquery` особливо корисний? Коли на APIC помилки зникли, а поведінка конкретного комутатора все ще відстає.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому під час збою `L3OUT-WAN-BGP` перевірки `show bgp ipv4 unicast summary` лише на `ALPHA-BL-105` недостатньо без перевірки `WAN-RTR-01`?',
          a: 'B1-B2: `ALPHA-BL-105` показує лише сторону ACI Border Leaf; перевірка `WAN-RTR-01` доводить, що маршрути справді прийняті зовнішнім корпоративним WAN без фільтрації чи асиметрії. Деталі Senior: `Node 115` може мати статус `Established` і надсилати `10.101.1.0/24`, поки `WAN-RTR-01` відкидає префікс через вхідний `route-map` або віддає перевагу іншому маршруту через `WAN-RTR-02` (`AS_PATH`/MED). Порівняння обох таблиць миттєво виявляє межу проблеми. Уточнення: Яка команда на Spine показує розповсюдження префіксів `WAN-RTR-01` всередині фабрики? `show bgp l2vpn evpn` на `ALPHA-SPINE-101`.',
          difficulty: 'Senior'
        },
        {
          q: 'Ви керуєте P1-дзвінком із Linux-адміністратором, WAN-інженером та спеціалістом з автоматизації ACI. Як паралельно розподілити read-only перевірки між усіма пʼятьма ролями?',
          a: 'B1-B2: Призначте кожному спеціалісту точну read-only команду його рівня, щоб ізолювати причину за лічені хвилини замість послідовного пошуку. Деталі Senior: Паралельно: (1) ACI Ops перевіряє `APIC-ALPHA-01` (`acidiag avread`, `faultInst`, недавні правки `aaaModLR`), (2) мережевий інженер перевіряє `Node 111` (`show interface`, `show endpoint`, `show zoning-rule`) і `ALPHA-SPINE-101` (`show coop`, `show isis`), (3) WAN-інженер перевіряє `WAN-RTR-01` (`show bgp`, `show ip route`), а (4) інженер автоматизації запускає read-only REST/Git diff на робочій станції для пошуку дрейфу. Кореляція відповідей одразу вкаже точний рівень збою. Уточнення: Чому спершу дозволені лише read-only команди? Щоб кілька інженерів не внесли суперечливі зміни до встановлення першопричини.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Скрізне read-only тренування по ролях APIC, Spine, Leaf і WAN-RTR-01',
        objectives: [
          'Відпрацювати швидке перемикання між контекстами APIC, Spine, Leaf і зовнішнього маршрутизатора без плутанини команд.',
          'Зіставити логічний `fvCEp` на APIC із конкретним `show endpoint` на Leaf і записом COOP на Spine.'
        ],
        steps: [
          'На `APIC-ALPHA-01` запустіть `acidiag avread` та `moquery -c fvCEp`, знайшовши `10.103.1.40` (`Node 111`).',
          'На `Node 111` виконайте `show endpoint ip 10.103.1.40` і `show zoning-rule scope 2818049`.',
          'На `ALPHA-SPINE-101` перевірте `show coop internal info repo ep key 10.103.1.40`, а на `WAN-RTR-01` — `show bgp ipv4 unicast summary`.'
        ]
      }
    },
    {
      title: 'Mapa poleceń CLI tylko do odczytu i ról urządzeń: APIC (moquery, acidiag), Leaf (show endpoint, show zoning-rule), Spine (show coop) i zewnętrzny router WAN (show bgp)',
      designBrief:
        'Wyeliminuj pomyłki kontekstów CLI podczas incydentów P1, precyzyjnie rozdzielając polecenia diagnostyczne tylko do odczytu dla APIC, Leaf, Spine, zewnętrznego routera WAN oraz stacji automatyzacji.',
      overview:
        'Jednym z najczęstszych błędów przy przechodzeniu z Catalyst/NX-OS na Cisco ACI jest uruchamianie sprzętowych komend leaf na APIC lub szukanie `acidiag avread` na przełączniku spine. Każda rola w EuroForge `DC-ALPHA` udostępnia inny kontekst operacyjny: **APIC (`APIC-ALPHA-01`)** zarządza MIT (`moquery`, `acidiag`, `show faults`), **Leaf (`Node 111`, `Node 115`)** — lokalnymi endpointami, enkapsulacją VLAN, kontraktami TCAM i VRF RIB/BGP (`show endpoint`, `show zoning-rule`, `show ip route vrf`), **Spine (`ALPHA-SPINE-101`)** — katalogiem COOP i IS-IS (`show coop`, `show isis`), **zewnętrzny router WAN (`WAN-RTR-01`)** — zewnętrznym eBGP (`show bgp`), a **stacja automatyzacji** — próbnymi przebiegami IaC/REST.',
      keyConcepts: [
        {
          term: 'Kontekst kontrolera APIC (`APIC-ALPHA-01/02/03`)',
          detail: 'APIC jest **mózgiem polityk i kworum klastra**, nigdy przełącznikiem przekazującym pakiety. Wykonuj tu `acidiag avread`, `acidiag rvread`, `acidiag fnvread`, `moquery -c <class>`, `show faults` i `ntpq -p`. Nie szukaj na APIC sprzętowych tablic `show zoning-rule` ani `show endpoint`.'
        },
        {
          term: 'Kontekst Leaf i Border Leaf (`Node 111..116`)',
          detail: 'Przełączniki leaf obsługują hosty (`111..114`) i `L3OUT-WAN-BGP` (`115..116`). Uruchamiaj `show interface transceiver details`, `show port-channel summary`, `show vlan extended`, `show endpoint`, `show vrf`, `show zoning-rule scope <vnid>`, `show zoning-filter`, `show ip route vrf` i `show bgp ipv4 unicast summary vrf`. Działa tu też lokalny `moquery` po drzewie `sys/`.'
        },
        {
          term: 'Kontekst przełącznika Spine (`ALPHA-SPINE-101/102`)',
          detail: 'Przełączniki spine prowadzą **trasowany underlay IS-IS**, **katalog COOP** i refleksję tras **MP-BGP EVPN** — **nie** uczą się hostów na portach dostępowych i nie egzekwują `zoning-rule`. Stosuj `show coop internal info repo ep`, `show isis adjacency` i `show bgp l2vpn evpn summary`.'
        },
        {
          term: 'Konteksty zewnętrznego routera (`WAN-RTR-01`) i stacji automatyzacji',
          detail: 'Na `WAN-RTR-01` (`AS 65500`, IOS-XE/NX-OS) standardowe CLI (`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`) weryfikuje, co ACI faktycznie ogłosiło na zewnątrz. Na **stacji automatyzacji** uruchamiaj `curl` `GET`, `pytest`, `ansible-playbook --check --diff` oraz `terraform plan`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Międzyrolowa mapa poleceń CLI tylko do odczytu w EuroForge',
          detail:
            'Gdzie wykonuje się każde polecenie w `DC-ALPHA`:\n```\n  [Stacja automatyzacji]  curl GET /api/node/... | python3 audit.py | terraform plan | ansible --check\n           |\n  [APIC-ALPHA-01/02/03]   acidiag avread | acidiag fnvread | moquery -c faultInst/aaaModLR/healthInst\n           |\n  [ALPHA-SPINE-101/102]   show coop internal info repo ep | show isis adjacency | show bgp l2vpn evpn\n           |\n  [ALPHA-LEAF-101/BL-105] show interface transceiver | show vlan extended | show endpoint\n                          show zoning-rule scope <vnid> | show ip route vrf | show bgp ipv4 vrf\n           |\n  [WAN-RTR-01 (AS 65500)] show bgp ipv4 unicast summary | show ip route | show bfd neighbors\n```'
        },
        {
          title: 'Logiczny MIT (`APIC moquery`) vs konkretny MIT przełącznika (`Leaf moquery`)',
          detail: 'Oba poziomy wspierają `moquery`, lecz odpytują różne drzewa: APIC bada fabryczną politykę logiczną (`uni/...`), natomiast `moquery` na `Node 111` sprawdza lokalne obiekty `sys/` tego przełącznika, dowodząc, czy `policyelem` rzeczywiście zaprogramował intencję w sprzęcie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zawsze weryfikuj znak zachęty SSH (`apic1#` vs `leaf-111#` vs `spine-101#` vs `WAN-RTR-01#`) i uprawnienia tylko do odczytu przed wklejeniem poleceń diagnostycznych. Ryzyko operacyjne: bezrefleksyjne uruchamianie głębokich komend wewnętrznych `vsh_lc` / `elam` lub niefiltrowanych `moquery` przy wysokim CPU może spowolnić konsolę sterującą; zaczynaj od filtrowanych `show` i `moquery`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: polecenia tylko do odczytu (`show`, `moquery`, `acidiag avread`, `terraform plan`) nie zmieniają stanu systemu; jeśli wyjście zablokuje terminal z powodu braku filtra, przerwij sesję (`Ctrl+C`) i ponów polecenie z zawężonym filtrem (`-f`, `scope`, `grep`).'
        }
      ],
      cliTitles: [
        'APIC i Spine: rolowe kontrole tylko do odczytu (kworum/MIT na APIC vs COOP/IS-IS na Spine)',
        'Leaf (Node 111 / Node 115) i zewnętrzny router WAN (WAN-RTR-01): przekazywanie, polityki i BGP'
      ],
      expected:
        'Simulated evidence (Device tested: 0): każde polecenie działa w swojej domenie — APIC raportuje stan klastra i MIT, Spine pokazuje IS-IS/COOP/EVPN, Leaf sprawdza VLAN/endpointy/TCAM `zoning-rule`/VRF RIB, a `WAN-RTR-01` potwierdza odbiór tras eBGP.',
      comparisonTable: {
        title: 'Tabela referencyjna poleceń diagnostycznych tylko do odczytu według ról',
        headers: ['Rola urządzenia', 'Główna odpowiedzialność', 'Kluczowe polecenia tylko do odczytu', 'Polecenia NIE należące do tej roli'],
        rows: [
          ['**APIC** (`APIC-ALPHA-01`)', 'Logika MIT, kworum, błędy, REST API', '`acidiag avread`, `acidiag fnvread`, `moquery -c faultInst`, `show faults`', '`show endpoint`, `show zoning-rule`, `show coop`'],
          ['**Leaf / BL** (`Node 111`, `115`)', 'Nauka EP, VLAN encap, TCAM, L3Out', '`show endpoint`, `show zoning-rule`, `show vlan extended`, `show ip route vrf`', '`acidiag avread`, `show coop internal info repo`'],
          ['**Spine** (`ALPHA-SPINE-101`)', 'IS-IS Clos, katalog COOP, MP-BGP EVPN', '`show coop internal info repo ep`, `show isis adjacency`, `show bgp l2vpn evpn`', '`show zoning-rule`, `acidiag avread`'],
          ['**Zewnętrzny WAN** (`WAN-RTR-01`)', 'Zewnętrzny eBGP (`AS 65500`), sieć WAN', '`show bgp ipv4 unicast summary`, `show ip route`, `show bfd neighbors`', '`moquery`, `acidiag`, `show zoning-rule`'],
          ['**Stacja robocza** (CI/Ops)', 'Odpytywanie REST, testy, próbne IaC', '`curl` GET, `pytest`, `ansible-playbook --check`, `terraform plan`', 'Bezpośrednie CLI ASIC/COOP przełącznika']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Młodszy inżynier loguje się na APIC-ALPHA-01 i nie może znaleźć `show endpoint` ani `show zoning-rule` podczas diagnozy EPG-DB',
          causes: [
            'Tablice endpointów (`EPM`) i sprzętowy TCAM `zoning-rule` rezydują na **przełącznikach Leaf** (`Node 111/112`), a nie na kontrolerze APIC.',
            'APIC przechowuje jedynie logiczny rejestr `fvCEp` w MIT (`moquery -c fvCEp`), natomiast inspekcja tablic przekazywania wymaga SSH na docelowy leaf.'
          ],
          resolution: [
            'Wykonaj `moquery -c fvCEp -f \'fv.CEp.ip=="10.103.1.40"\'` na `APIC-ALPHA-01`, aby ustalić, na którym leafie (`Node 111`) znajduje się host.',
            'Zaloguj się po SSH na `Node 111` i uruchom `show endpoint ip 10.103.1.40` oraz `show zoning-rule scope 2818049` bezpośrednio na przełączniku.'
          ]
        },
        {
          symptom: 'Polecenie `show endpoint` na ALPHA-SPINE-101 nie zwraca wpisów dla 10.103.1.40, przez co zespół podejrzewa gubienie ruchu na Spine',
          causes: [
            'Przełączniki Spine nie prowadzą lokalnych tablic hostów `EPM` (`show endpoint`) — utrzymują ogólnofabryczne mapowanie MAC/IP do TEP w repozytorium **COOP**.',
            'Uruchamianie komendy leafowej `show endpoint` na spine daje wynik fałszywie negatywny.'
          ],
          resolution: [
            'Wykonaj `show coop internal info repo ep key 10.103.1.40` na `ALPHA-SPINE-101`, aby sprawdzić wpis COOP.',
            'Sprawdź `show isis adjacency` na `ALPHA-SPINE-101`, potwierdzając aktywne łącza underlay do `Node 111..116`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na jakiej roli urządzenia uruchamia się `acidiag avread`, na jakiej `show zoning-rule`, a na jakiej `show coop internal info repo ep`?',
          a: 'B1-B2: `acidiag avread` uruchamia się na kontrolerze APIC, `show zoning-rule` na przełącznikach Leaf, a `show coop internal info repo ep` na przełącznikach Spine. Szczegóły Senior: Każda rola wystawia polecenia swojej płaszczyzny: APIC zarządza kworum (`avread`, `fnvread`) i intencją MIT (`moquery`); Leaf egzekwuje sprzętowy TCAM kontraktów (`show zoning-rule`) i lokalny EPM (`show endpoint`); Spine utrzymuje katalog proxy COOP (`show coop`) i underlay IS-IS (`show isis adjacency`). Kontynuacja: Co uruchamia się na `WAN-RTR-01`? Standardowe komendy routera takie jak `show bgp ipv4 unicast summary` oraz `show ip route`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy można uruchomić `moquery` na przełączniku Nexus 9000 ACI Leaf, i czym jego wynik różni się od `moquery` na APIC?',
          a: 'B1-B2: Tak — na APIC `moquery` odpytuje logiczną bazę polityk całej fabryki, natomiast na Leaf odpytuje wyłącznie lokalne obiekty konkretnego przełącznika. Szczegóły Senior: Na `APIC-ALPHA-01` `moquery -c fvBD` czyta logiczny `uni/tn-TEN-PRODUCTION/BD-BD-WEB-101`. Na `Node 111` `moquery -c l2BD` lub `actrlRule` sprawdza skompilowany `sys/` MIT dostarczony przez `policyMgr` po OpFlex — dowodząc, czy intencja APIC faktycznie zmaterializowała się w sprzęcie tego leafa. Kontynuacja: Kiedy `moquery` na leafie jest szczególnie przydatne? Gdy na APIC błędy ustąpiły, ale zachowanie jednego przełącznika nadal wydaje się niespójne.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego podczas awarii `L3OUT-WAN-BGP` sprawdzenie `show bgp ipv4 unicast summary` wyłącznie na `ALPHA-BL-105` nie wystarcza bez kontroli `WAN-RTR-01`?',
          a: 'B1-B2: `ALPHA-BL-105` pokazuje tylko perspektywę Border Leaf ACI; sprawdzenie `WAN-RTR-01` potwierdza, czy trasy zostały przyjęte w sieci korporacyjnej bez filtrowania lub asymetrii. Szczegóły Senior: `Node 115` może mieć stan `Established` i rozgłaszać `10.101.1.0/24`, podczas gdy `WAN-RTR-01` odrzuca prefiks przez przychodzącą `route-map` albo wybiera inną ścieżkę przez `WAN-RTR-02` (`AS_PATH`/MED). Zestawienie obu tablic RIB natychmiast wskazuje granicę problemu. Kontynuacja: Która komenda na Spine sprawdza rozgłoszenie tras `WAN-RTR-01` wewnątrz fabryki? `show bgp l2vpn evpn` na `ALPHA-SPINE-101`.',
          difficulty: 'Senior'
        },
        {
          q: 'Prowadzisz mostek incydentowy P1 z administratorem Linux, inżynierem WAN i specjalistą automatyzacji ACI. Jak równolegle przydzielisz zadania tylko do odczytu wszystkim pięciu rolom?',
          a: 'B1-B2: Przydziel każdemu specjaliście dokładną komendę tylko do odczytu dla jego warstwy, aby zlokalizować usterkę w kilka minut zamiast sekwencyjnego szukania. Szczegóły Senior: Równolegle: (1) ACI Ops sprawdza `APIC-ALPHA-01` (`acidiag avread`, `faultInst`, ostatnie zmiany `aaaModLR`), (2) inżynier fabryki sprawdza `Node 111` (`show interface`, `show endpoint`, `show zoning-rule`) i `ALPHA-SPINE-101` (`show coop`, `show isis`), (3) inżynier WAN weryfikuje `WAN-RTR-01` (`show bgp`, `show ip route`), a (4) inżynier automatyzacji uruchamia read-only REST/Git diff na stacji roboczej w poszukiwaniu dryfu. Korelacja wyników od razu wskaże dokładną warstwę awarii. Kontynuacja: Dlaczego najpierw dozwolone są tylko polecenia do odczytu? Aby kilku inżynierów nie wprowadziło sprzecznych zmian przed ustaleniem przyczyny.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przekrojowy trening tylko do odczytu na rolach APIC, Spine, Leaf i WAN-RTR-01',
        objectives: [
          'Przećwiczyć sprawne przełączanie między kontekstami APIC, Spine, Leaf i zewnętrznego routera bez mylenia komend.',
          'Zestawić logiczny `fvCEp` na APIC z lokalnym `show endpoint` na Leaf i wpisem COOP na Spine.'
        ],
        steps: [
          'Na `APIC-ALPHA-01` uruchom `acidiag avread` i `moquery -c fvCEp`, lokalizując `10.103.1.40` (`Node 111`).',
          'Na `Node 111` wykonaj `show endpoint ip 10.103.1.40` i `show zoning-rule scope 2818049`.',
          'Na `ALPHA-SPINE-101` sprawdź `show coop internal info repo ep key 10.103.1.40`, a na `WAN-RTR-01` — `show bgp ipv4 unicast summary`.'
        ]
      }
    }
  );
})();
