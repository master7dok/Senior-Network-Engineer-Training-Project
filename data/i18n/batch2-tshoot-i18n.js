// Complete EN / UK / PL localization overlays for all 15 Troubleshooting-First Simulator scenarios
// and Troubleshooting Simulator UI chrome labels.
// Strictly preserves canonical CLI commands, simulated evidence outputs, and protocol acronyms in English.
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

  root.tshootUi = {
    en: {
      selectLabel: 'Troubleshooting Incident',
      resetBtn: 'Reset Scenario',
      storageUnavailable: 'Local storage unavailable; progress kept for current session.',
      defaultNotice: 'Stage 1: Read only the incomplete symptom below before choosing diagnostic probes.',
      stage1Title: 'Stage 1 · Incomplete Incident Symptom',
      incidentLabel: 'Incident:',
      severityLabel: 'Severity:',
      domainLabel: 'Domain:',
      reportedSymptomLabel: 'Reported Symptom:',
      reportedTopologyLabel: 'Known Topology & Scope:',
      constraintsLabel: 'Operational Constraints:',
      startStage2Btn: 'Start Stage 2: Select Diagnostic Probes',
      stage2Title: 'Stage 2 · Branching Diagnostic Probes (Simulated Evidence)',
      triageClockLabel: 'Simulated Triage Clock:',
      elapsedMinLabel: 'min elapsed',
      probesRunLabel: 'Probes Run:',
      unhelpfulProbesLabel: 'MTTR-Wasting Probes:',
      highSignalSummary: 'High-Signal Evidence',
      lowSignalSummary: 'Unhelpful / MTTR-Wasting Probe (+{min} min)',
      commandExecutedLabel: 'Command Executed:',
      observedOutputLabel: 'Observed Output (Simulated evidence):',
      diagnosticAnalysisLabel: 'Diagnostic Analysis:',
      emptyProbesHint: 'Select at least one discriminating diagnostic probe above to collect simulated evidence.',
      startStage3Btn: 'Advance to Stage 3: Select Root Cause Hypothesis',
      stage3Title: 'Stage 3 · Root Cause Hypothesis Selection',
      stage3Prompt: 'Compare the Stage 2 simulated evidence against each candidate root cause before authorizing remediation.',
      confirmedRootCause: 'Confirmed Root Cause',
      rejectedHypothesis: 'Rejected Hypothesis',
      stage4Title: 'Stage 4 · Safe Corrective Action, Verification & Prevention',
      stage4Prompt: 'Select the safe corrective engineering action honoring all preconditions and production constraints:',
      approvedSafeAction: 'Approved Safe Action',
      riskyIncompleteAction: 'Risky / Incomplete Action',
      runbookSummary: 'Preconditions, Safe Configuration, Rollback & Prevention Runbook',
      preconditionsHeading: 'Preconditions',
      riskWarningLabel: 'Operational Risk Warning:',
      fixHeading: 'Corrective Configuration / Procedure',
      rollbackHeading: 'Deterministic Rollback Procedure',
      verificationHeading: 'Post-Change Verification (Simulated evidence)',
      preventionHeading: 'Prevention & Architecture Hardening',
      debriefLabel: 'Incident Triage Debrief:',
      totalMttrLabel: 'Total Simulated MTTR',
      unhelpfulCountLabel: 'Unhelpful Probes',
      hypAttemptsLabel: 'Hypothesis Attempts',
      fixAttemptsLabel: 'Safe Fix Attempts',
      noticeStage2Unlocked: 'Stage 2 unlocked: Choose discriminating probes while avoiding MTTR-wasting guesses.',
      noticeLowSignal: 'Low-signal probe (+{min} min MTTR): review why it failed to isolate the fault, then pick a discriminating probe.',
      noticeHighSignal: 'High-signal evidence collected (+{min} min). Review the simulated output before advancing to Stage 3.',
      noticeEvidenceGate: 'Evidence gate: Run at least one high-signal diagnostic probe before locking a root cause hypothesis.',
      noticeStage3Unlocked: 'Stage 3 unlocked: Select the root cause hypothesis strictly supported by your Stage 2 evidence.',
      noticeHypConfirmed: 'Root cause confirmed! Stage 4 unlocked: select the safe corrective action and review rollback/prevention.',
      noticeHypRejected: 'Hypothesis contradicts Stage 2 evidence (+4 min MTTR). Inspect the rejection note and re-evaluate.',
      noticeComplete: 'Scenario complete: Safe remediation, deterministic rollback, verification, and prevention runbook unlocked.',
      noticeUnsafeAction: 'Unsafe or incomplete action rejected (+5 min MTTR). Review operational risk feedback.'
    },
    uk: {
      selectLabel: 'Інцидент для діагностики',
      resetBtn: 'Скинути сценарій',
      storageUnavailable: 'Локальне сховище недоступне; прогрес зберігається лише в поточній сесії.',
      defaultNotice: 'Етап 1: спершу ознайомтеся з неповним симптомом нижче, перш ніж обирати діагностичні проби.',
      stage1Title: 'Етап 1 · Неповний симптом інциденту',
      incidentLabel: 'Інцидент:',
      severityLabel: 'Критичність:',
      domainLabel: 'Домен:',
      reportedSymptomLabel: 'Зафіксований симптом:',
      reportedTopologyLabel: 'Відома топологія та межі:',
      constraintsLabel: 'Операційні обмеження:',
      startStage2Btn: 'Перейти до етапу 2: вибір діагностичних проб',
      stage2Title: 'Етап 2 · Розгалужені діагностичні проби (симульовані дані)',
      triageClockLabel: 'Симульований час тріажу:',
      elapsedMinLabel: 'хв витрачено',
      probesRunLabel: 'Виконано проб:',
      unhelpfulProbesLabel: 'Хибні проби (втрата MTTR):',
      highSignalSummary: 'Високосигнальний доказ',
      lowSignalSummary: 'Неінформативна / марна проба (+{min} хв)',
      commandExecutedLabel: 'Виконана команда:',
      observedOutputLabel: 'Спостережений вивід (Simulated evidence):',
      diagnosticAnalysisLabel: 'Діагностичний аналіз:',
      emptyProbesHint: 'Виберіть принаймні одну дискримінаційну діагностичну пробу вище, щоб зібрати симульовані докази.',
      startStage3Btn: 'Перейти до етапу 3: вибір гіпотези першопричини',
      stage3Title: 'Етап 3 · Вибір гіпотези першопричини',
      stage3Prompt: 'Зіставте симульовані докази етапу 2 з кожною можливою першопричиною перед погодженням виправлення.',
      confirmedRootCause: 'Підтверджена першопричина',
      rejectedHypothesis: 'Відхилена гіпотеза',
      stage4Title: 'Етап 4 · Безпечне виправлення, верифікація та профілактика',
      stage4Prompt: 'Оберіть безпечну інженерну дію, що дотримується всіх передумов та обмежень продакшну:',
      approvedSafeAction: 'Схвалена безпечна дія',
      riskyIncompleteAction: 'Ризикована або неповна дія',
      runbookSummary: 'Передумови, безпечна конфігурація, відкат і план профілактики',
      preconditionsHeading: 'Передумови',
      riskWarningLabel: 'Попередження про операційний ризик:',
      fixHeading: 'Коригувальна конфігурація / процедура',
      rollbackHeading: 'Детермінована процедура відкату',
      verificationHeading: 'Перевірка після змін (Simulated evidence)',
      preventionHeading: 'Профілактика та зміцнення архітектури',
      debriefLabel: 'Підсумок розбору інциденту:',
      totalMttrLabel: 'Загальний симульований MTTR',
      unhelpfulCountLabel: 'Марних проб',
      hypAttemptsLabel: 'Спроб гіпотез',
      fixAttemptsLabel: 'Спроб виправлення',
      noticeStage2Unlocked: 'Етап 2 розблоковано: обирайте дискримінаційні проби та уникайте здогадок, що збільшують MTTR.',
      noticeLowSignal: 'Низькосигнальна проба (+{min} хв MTTR): розберіть, чому вона не ізолювала збій, і оберіть точну перевірку.',
      noticeHighSignal: 'Зібрано високосигнальний доказ (+{min} хв). Проаналізуйте вивід перед переходом до етапу 3.',
      noticeEvidenceGate: 'Барʼєр доказів: виконайте принаймні одну високосигнальну діагностичну пробу перед фіксацією гіпотези.',
      noticeStage3Unlocked: 'Етап 3 розблоковано: оберіть гіпотезу першопричини, суворо підтверджену доказами етапу 2.',
      noticeHypConfirmed: 'Першопричину підтверджено! Етап 4 розблоковано: оберіть безпечне виправлення та перевірте відкат і профілактику.',
      noticeHypRejected: 'Гіпотеза суперечить доказам етапу 2 (+4 хв MTTR). Перегляньте причину відхилення та оцініть повторно.',
      noticeComplete: 'Сценарій завершено: безпечне виправлення, детермінований відкат, верифікація та план профілактики розблоковані.',
      noticeUnsafeAction: 'Небезпечну або неповну дію відхилено (+5 хв MTTR). Перегляньте зауваження щодо операційного ризику.'
    },
    pl: {
      selectLabel: 'Incydent diagnostyczny',
      resetBtn: 'Resetuj scenariusz',
      storageUnavailable: 'Magazyn lokalny niedostępny; postęp zachowany tylko dla bieżącej sesji.',
      defaultNotice: 'Etap 1: przeczytaj niepełny objaw poniżej przed wybraniem sond diagnostycznych.',
      stage1Title: 'Etap 1 · Niepełny objaw incydentu',
      incidentLabel: 'Incydent:',
      severityLabel: 'Krytyczność:',
      domainLabel: 'Domena:',
      reportedSymptomLabel: 'Zgłoszony objaw:',
      reportedTopologyLabel: 'Znana topologia i zakres:',
      constraintsLabel: 'Ograniczenia operacyjne:',
      startStage2Btn: 'Przejdź do etapu 2: wybierz sondy diagnostyczne',
      stage2Title: 'Etap 2 · Rozgałęzione sondy diagnostyczne (dane symulowane)',
      triageClockLabel: 'Symulowany czas triażu:',
      elapsedMinLabel: 'min upłynęło',
      probesRunLabel: 'Wykonane sondy:',
      unhelpfulProbesLabel: 'Sondy marnujące MTTR:',
      highSignalSummary: 'Dowód wysokosygnałowy',
      lowSignalSummary: 'Sonda mało użyteczna / strata MTTR (+{min} min)',
      commandExecutedLabel: 'Wykonane polecenie:',
      observedOutputLabel: 'Zaobserwowany wynik (Simulated evidence):',
      diagnosticAnalysisLabel: 'Analiza diagnostyczna:',
      emptyProbesHint: 'Wybierz powyżej co najmniej jedną rozstrzygającą sondę diagnostyczną, aby zebrać symulowane dowody.',
      startStage3Btn: 'Przejdź do etapu 3: wybierz hipotezę przyczyny źródłowej',
      stage3Title: 'Etap 3 · Wybór hipotezy przyczyny źródłowej',
      stage3Prompt: 'Porównaj symulowane dowody z etapu 2 z każdą potencjalną przyczyną źródłową przed autoryzacją naprawy.',
      confirmedRootCause: 'Potwierdzona przyczyna źródłowa',
      rejectedHypothesis: 'Odrzucona hipoteza',
      stage4Title: 'Etap 4 · Bezpieczna naprawa, weryfikacja i prewencja',
      stage4Prompt: 'Wybierz bezpieczne działanie inżynierskie spełniające wszystkie warunki wstępne i ograniczenia produkcyjne:',
      approvedSafeAction: 'Zatwierdzone bezpieczne działanie',
      riskyIncompleteAction: 'Ryzykowne lub niepełne działanie',
      runbookSummary: 'Warunki wstępne, bezpieczna konfiguracja, wycofanie zmian i prewencja',
      preconditionsHeading: 'Warunki wstępne',
      riskWarningLabel: 'Ostrzeżenie o ryzyku operacyjnym:',
      fixHeading: 'Konfiguracja naprawcza / procedura',
      rollbackHeading: 'Deterministyczna procedura wycofania (Rollback)',
      verificationHeading: 'Weryfikacja po zmianie (Simulated evidence)',
      preventionHeading: 'Prewencja i wzmocnienie architektury',
      debriefLabel: 'Podsumowanie triażu incydentu:',
      totalMttrLabel: 'Łączny symulowany MTTR',
      unhelpfulCountLabel: 'Nieprzydatne sondy',
      hypAttemptsLabel: 'Próby hipotez',
      fixAttemptsLabel: 'Próby naprawy',
      noticeStage2Unlocked: 'Etap 2 odblokowany: wybieraj rozstrzygające sondy i unikaj strzałów zwiększających MTTR.',
      noticeLowSignal: 'Sonda niskosygnałowa (+{min} min MTTR): przeanalizuj, dlaczego nie wyizolowała usterki, i wybierz trafniejszą weryfikację.',
      noticeHighSignal: 'Zebrano dowód wysokosygnałowy (+{min} min). Przeanalizuj wynik przed przejściem do etapu 3.',
      noticeEvidenceGate: 'Bramka dowodowa: uruchom co najmniej jedną wysokosygnałową sondę diagnostyczną przed wyborem hipotezy.',
      noticeStage3Unlocked: 'Etap 3 odblokowany: wskaż hipotezę przyczyny źródłowej ściśle potwierdzoną dowodami z etapu 2.',
      noticeHypConfirmed: 'Przyczyna źródłowa potwierdzona! Etap 4 odblokowany: wybierz bezpieczną naprawę oraz sprawdź wycofanie i prewencję.',
      noticeHypRejected: 'Hipoteza przeczy dowodom z etapu 2 (+4 min MTTR). Sprawdź uzasadnienie odrzucenia i oceń ponownie.',
      noticeComplete: 'Scenariusz ukończony: bezpieczna naprawa, deterministyczny rollback, weryfikacja i prewencja zostały odblokowane.',
      noticeUnsafeAction: 'Niebezpieczne lub niepełne działanie odrzucone (+5 min MTTR). Zapoznaj się z oceną ryzyka operacyjnego.'
    }
  };

  const reg = (id, ukObj, plObj) => {
    root.uk.tshootSim[id] = ukObj;
    root.pl.tshootSim[id] = plObj;
  };

  // 1. panos-nat-zone-drop
  reg(
    'panos-nat-zone-drop',
    {
      title: 'PAN-OS Pre/Post-NAT та асиметричне відкидання між зонами',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Зовнішні партнери без проблем відкривають https://portal.corp.example.test (203.0.113.50:443). Корпоративні користувачі кампуса із зони Trust (10.20.10.0/24), які резолвлять той самий публічний FQDN, скаржаться на таймаути зʼєднання (зависання TCP SYN_SENT) після перемикання на міжмережевий екран 20 хвилин тому.',
        reportedTopology:
          'Клієнт (10.20.10.25, Zone: Trust) -> PA-3220 Active/Passive HA -> Публікований вебзастосунок (192.168.50.20, Zone: DMZ; публічний VIP: 203.0.113.50 на Untrust). DNS для всіх повертає 203.0.113.50.',
        initialConstraints:
          'Не переривати активні сесії зовнішніх партнерів на 203.0.113.50. Перемикання HA або перезавантаження міжмережевого екрана в робочі години заборонено.'
      },
      stage2Probes: {
        'pan-probe-policy-nat': {
          label: 'Виконати test nat-policy-match і test security-policy-match',
          analysis:
            'Високосигнальна знахідка: PAN-OS оцінює Security Policy за PRE-NAT IP-адресою (203.0.113.50) та POST-NAT зоною призначення (DMZ). Оскільки правило доступу було націлене на 192.168.50.20 замість 203.0.113.50, внутрішні hairpin-зʼєднання потрапляють у interzone-default і блокуються.'
        },
        'pan-probe-session-counter': {
          label: 'Перевірити глобальні лічильники дропів і зворотний маршрут повернення',
          analysis:
            'Високосигнальна знахідка: підтверджує зростання flow_policy_deny на кожному внутрішньому SYN і показує, що навіть після дозволу pre-NAT 203.0.113.50 -> DMZ зворотний трафік із DMZ до 10.20.10.25 піде напряму через core switch замість firewall без hairpin DIPP SNAT або Split DNS.'
        },
        'pan-probe-ha-failover': {
          label: 'Примусово перемкнути HA на пасивний вузол firewall',
          analysis:
            'Марна проба (+12 хв MTTR): перемикання HA-вузлів переносить ту саму конфігурацію NAT і Security Policy на резервний вузол, короткочасно бʼє по здорових сесіях партнерів і витрачає 12 хвилин без аналізу порядку оцінки політик.'
        },
        'pan-probe-disable-threat': {
          label: 'Вимкнути профілі Threat/SSL Inspection на зовнішньому правилі',
          analysis:
            'Марна проба (+7 хв MTTR): інспекція контенту виконується вже ПІСЛЯ дозволу Security Policy і TCP 3-way handshake. Оскільки зʼєднання не проходить етап SYN_SENT, журнали Threat порожні.'
        }
      },
      stage3Hypotheses: {
        'pan-hyp-1': {
          label: 'Правило безпеки збігається з post-NAT IP (192.168.50.20) замість pre-NAT VIP (203.0.113.50) у post-NAT зоні DMZ, а також відсутній hairpin SNAT або Split DNS для симетричного повернення.',
          feedback:
            'Підтверджено доказами етапу 2: test security-policy-match спрацьовує на interzone-default (flow_policy_deny), бо PAN-OS вимагає pre-NAT IP призначення (203.0.113.50) разом із post-NAT зоною (DMZ), а відповідь із 192.168.50.20 до 10.20.10.25 має залишатися симетричною через firewall (або через Split DNS).'
        },
        'pan-hyp-2': {
          label: 'Зник звʼязок синхронізації сесій HA2 в парі PA-3220, що призвело до втрати асиметричного стану.',
          feedback:
            'Спростовано доказами етапу 2: flow_policy_deny зростав на початковому SYN ще до створення сесії, а перемикання HA не змінило симптом.'
        },
        'pan-hyp-3': {
          label: 'На маршрутизаторі провайдера застарів ARP-кеш для 203.0.113.50 на інтерфейсі Untrust.',
          feedback:
            'Спростовано доказами етапів 1 і 2: зовнішні партнери стабільно підключаються до 203.0.113.50:443, що доводить справність Untrust.'
        }
      },
      stage4Remediation: {
        actions: {
          'pan-act-safe': {
            label: 'Оновити Security Policy на pre-NAT VIP (203.0.113.50) -> зона DMZ ТА додати точковий DIPP source NAT на hairpin-правило Trust->Untrust (або впровадити Split DNS після перевірки).',
            feedback:
              'Коректне детерміноване виправлення: відповідає логіці обробки пакетів у PAN-OS (pre-NAT IP + post-NAT zone) і гарантує симетричне повернення через firewall без впливу на партнерський трафік.'
          },
          'pan-act-any': {
            label: 'Створити тимчасове правило Trust-to-Any permit all без змін у NAT.',
            feedback:
              'Небезпечно й неефективно: надмірно широкий доступ порушує принцип найменших привілеїв, а прямі відповіді сервера 192.168.50.20 -> 10.20.10.25 без SNAT однаково ламають симетрію TCP.'
          },
          'pan-act-reboot': {
            label: 'Очистити всі активні сесії firewall (`clear session all`) для скидання таблиць NAT.',
            feedback:
              'Деструктивно й безрезультатно: розриває всі здорові сесії партнерів і не змінює порядок оцінки політик.'
          }
        },
        preconditions: [
          'Експортувати іменований знімок конфігурації (`save config to pre-hairpin-fix-20261217.xml`).',
          'Переконатися, чи потребує внутрішній застосунок реальної IP клієнта (X-Forwarded-For / Split DNS), чи допускає DIPP hairpin SNAT на firewall.',
          'Перевірити в `show config diff`, що правило для зовнішніх партнерів залишається незмінним.'
        ],
        riskWarning:
          'Ніколи не вмикайте source NAT на зовнішньому правилі DNAT (Untrust-to-Untrust) без явної вимоги: це приховує реальні IP зовнішніх партнерів і ламає IP-allowlist.',
        preventionSummary:
          'Додати в CI передкомітну перевірку, що кожен DNAT VIP у PAN-OS має відповідний тест `test security-policy-match` із pre-NAT IP, та стандартизувати Split DNS для внутрішніх клієнтів кампуса.'
      }
    },
    {
      title: 'PAN-OS Pre/Post-NAT i asymetryczne odrzucanie między strefami',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zewnętrzni partnerzy bez problemu łączą się z https://portal.corp.example.test (203.0.113.50:443). Użytkownicy kampusu ze strefy Trust (10.20.10.0/24) rozwiązujący ten sam publiczny FQDN zgłaszają timeouty połączeń (zawieszenie na TCP SYN_SENT) od czasu przełączenia zapory 20 minut temu.',
        reportedTopology:
          'Klient (10.20.10.25, Zone: Trust) -> PA-3220 Active/Passive HA -> Publikowana aplikacja WWW (192.168.50.20, Zone: DMZ; publiczny VIP: 203.0.113.50 na Untrust). DNS zwraca 203.0.113.50 wszystkim klientom.',
        initialConstraints:
          'Nie przerywać aktywnych sesji partnerów zewnętrznych na 203.0.113.50. Przełączenie HA ani restart zapory w godzinach pracy są zabronione.'
      },
      stage2Probes: {
        'pan-probe-policy-nat': {
          label: 'Uruchom test nat-policy-match i test security-policy-match',
          analysis:
            'Trafienie wysokosygnałowe: PAN-OS ocenia Security Policy według adresu IP PRE-NAT (203.0.113.50) oraz strefy docelowej POST-NAT (DMZ). Ponieważ reguła zezwalająca dopasowywała 192.168.50.20 zamiast 203.0.113.50, wewnętrzny ruch hairpin trafia do interzone-default i jest odrzucany.'
        },
        'pan-probe-session-counter': {
          label: 'Sprawdź globalne liczniki odrzuceń i ścieżkę powrotną',
          analysis:
            'Trafienie wysokosygnałowe: potwierdza przyrost flow_policy_deny dla każdego wewnętrznego SYN i wykazuje, że nawet po dopuszczeniu pre-NAT 203.0.113.50 -> DMZ ruch powrotny z serwera DMZ do 10.20.10.25 ominąłby zaporę przez core switch bez hairpin DIPP SNAT lub Split DNS.'
        },
        'pan-probe-ha-failover': {
          label: 'Wymuś przełączenie HA na pasywny węzeł zapory',
          analysis:
            'Nieprzydatna sonda (+12 min MTTR): failover HA replikuje identyczną konfigurację NAT i Security Policy na węzeł zapasowy, zakłóca zdrowe sesje partnerów i marnuje 12 minut bez analizy kolejności reguł.'
        },
        'pan-probe-disable-threat': {
          label: 'Usuń profil Threat/SSL Inspection z reguły zewnętrznej',
          analysis:
            'Nieprzydatna sonda (+7 min MTTR): inspekcja zagrożeń działa dopiero PO akceptacji przez Security Policy i pełnym handshake TCP. Ruch nie wychodzi poza SYN_SENT, więc logi Threat są puste.'
        }
      },
      stage3Hypotheses: {
        'pan-hyp-1': {
          label: 'Reguła bezpieczeństwa dopasowuje adres post-NAT (192.168.50.20) zamiast pre-NAT VIP (203.0.113.50) w strefie post-NAT DMZ oraz brakuje hairpin SNAT lub Split DNS dla symetrycznego powrotu.',
          feedback:
            'Potwierdzone dowodami z etapu 2: test security-policy-match trafia w interzone-default (flow_policy_deny), ponieważ PAN-OS wymaga docelowego IP pre-NAT (203.0.113.50) ze strefą post-NAT (DMZ), a ruch powrotny z 192.168.50.20 do 10.20.10.25 musi wracać symetrycznie przez zaporę (lub użyć Split DNS).'
        },
        'pan-hyp-2': {
          label: 'Łącze synchronizacji sesji HA2 pary PA-3220 uległo awarii, powodując utratę stanu przy asymetrii.',
          feedback:
            'Obalone dowodami z etapu 2: licznik flow_policy_deny rósł na początkowym pakiecie SYN przed utworzeniem sesji, a failover HA nie zmienił objawów.'
        },
        'pan-hyp-3': {
          label: 'Pamięć ARP routera ISP dla adresu 203.0.113.50 na interfejsie Untrust jest nieaktualna.',
          feedback:
            'Obalone dowodami z etapów 1 i 2: partnerzy zewnętrzni łączą się z 203.0.113.50:443 bez błędów, co potwierdza sprawność interfejsu Untrust.'
        }
      },
      stage4Remediation: {
        actions: {
          'pan-act-safe': {
            label: 'Zaktualizuj Security Policy na pre-NAT VIP (203.0.113.50) -> strefa DMZ ORAZ dodaj ukierunkowany DIPP source NAT w regule hairpin Trust->Untrust (lub wdróż Split DNS po walidacji).',
            feedback:
              'Poprawne deterministyczne rozwiązanie: jest zgodne z logiką przetwarzania pakietów PAN-OS (pre-NAT IP + post-NAT zone) i gwarantuje symetryczną ścieżkę powrotną przez zaporę bez ingerencji w ruch partnerów.'
          },
          'pan-act-any': {
            label: 'Utwórz tymczasową regułę Trust-to-Any permit all bez zmian w NAT.',
            feedback:
              'Niebezpieczne i nieskuteczne: nadmiernie otwarty dostęp łamie zasadę najmniejszych uprawnień, a bezpośrednie odpowiedzi z 192.168.50.20 do 10.20.10.25 bez SNAT i tak zrywają symetrię TCP.'
          },
          'pan-act-reboot': {
            label: 'Wyczyść wszystkie aktywne sesje zapory (`clear session all`), aby zresetować tablice NAT.',
            feedback:
              'Zakłócające i nieskuteczne: zrywa wszystkie zdrowe sesje partnerów zewnętrznych i nie zmienia kolejności ewaluacji polityk.'
          }
        },
        preconditions: [
          'Wyeksportuj nazwany snapshot konfiguracji (`save config to pre-hairpin-fix-20261217.xml`).',
          'Potwierdź, czy aplikacja wewnętrzna wymaga prawdziwego IP klienta (X-Forwarded-For / Split DNS), czy akceptuje DIPP hairpin SNAT na zaporze.',
          'Zweryfikuj na podglądzie commita (`show config diff`), że reguła dla partnerów pozostaje nienaruszona.'
        ],
        riskWarning:
          'Nigdy nie włączaj source NAT w zewnętrznej regule DNAT (Untrust-to-Untrust), jeśli nie jest to wprost wymagane; ukrywa to źródłowe IP partnerów i psuje białe listy IP.',
        preventionSummary:
          'Dodaj w pipeline CI walidację `test security-policy-match` z adresem pre-NAT dla każdego VIP DNAT w PAN-OS oraz ustandaryzuj wewnętrzny Split DNS dla użytkowników kampusu.'
      }
    }
  );

  // 2. cisco-svl-lacp-dad
  reg(
    'cisco-svl-lacp-dad',
    {
      title: 'Деградація Cisco Catalyst StackWise Virtual LACP Partner/DAD',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після нічного перекомутування оптики на парі дистрибуції C9500-SVL-01 стек доступу C9300-ACC-04 фіксує 50% втрат пакетів у користувацьких VLAN і регулярні сповіщення `%SW_MATM-4-MACFLAP_NOTIF`. Статус усіх чотирьох 25G трансиверів показує `connected`.',
        reportedTopology:
          'Дистрибуція: пара Catalyst 9500 StackWise Virtual (Switch 1 + Switch 2, domain 10). Доступ: стек Catalyst 9300 (`Po1`: `Tw1/1/1`, `Tw1/1/2` до SVL-SW1 та `Tw2/1/1`, `Tw2/1/2` до SVL-SW2).',
        initialConstraints:
          'Заборонено перезавантажувати активний комутатор дистрибуції в робочий час. Необхідно зберегти віддалену SSH-доступність керування.'
      },
      stage2Probes: {
        'svl-probe-dad': {
          label: 'Перевірити стан лінка SVL і Dual-Active Detection (DAD)',
          analysis:
            'Високосигнальна знахідка: одночасно впали і лінк SVL, і лінк fast-hello DAD, через що пара перейшла в неконтрольований стан split-brain dual-active, де Switch 1 та Switch 2 працюють як два незалежні LACP-вузли.'
        },
        'svl-probe-lacp': {
          label: 'Перевірити EtherChannel та Partner ID сусідів LACP на нижчому C9300',
          analysis:
            'Високосигнальна знахідка: C9300 отримує два конфліктні LACP Partner System ID (`00a3.8e11.2200` від SW1 проти `f4bd.9e44.1100` від розщепленого SW2). LACP переводить лінки SW2 у `(s)` suspended або спричиняє MAC-флапи.'
        },
        'svl-probe-loadbalance': {
          label: 'Змінити алгоритм хешування балансування port-channel',
          analysis:
            'Марна проба (+6 хв MTTR): зміна хешування EtherChannel впливає лише на активні `(P)` лінки. Призупинені `(s)` порти не передають кадри, а зміна хешування під час інциденту лише створює зайвий шум.'
        },
        'svl-probe-clear-mac': {
          label: 'Повторно очищувати таблицю MAC-адрес на C9300',
          analysis:
            'Марна проба (+5 хв MTTR): очищення CAM-таблиці лише тимчасово маскує симптоми, знищує форензику форвардингу й провокує unknown-unicast flooding.'
        }
      },
      stage3Hypotheses: {
        'svl-hyp-1': {
          label: 'Одночасна відмова лінка керування SVL і DAD спричинила split-brain dual-active у C9500 із різними LACP Partner System ID.',
          feedback:
            'Підтверджено доказами етапу 2: обидва інтерфейси `show stackwise-virtual link` і `dual-active-detection` у стані Down, що породжує два окремі Partner System ID (`00a3.8e11.2200` і `f4bd.9e44.1100`) на `Po1`.'
        },
        'svl-hyp-2': {
          label: 'На стеку доступу C9300 налаштовано `channel-group 1 mode on` замість активного LACP.',
          feedback:
            'Спростовано доказами етапу 2: `show etherchannel summary` прямо показує `LACP`, а `show lacp neighbor` відображає LACP PDU та стан `(s)` невідповідності партнера.'
        },
        'svl-hyp-3': {
          label: 'Зміщення пріоритету кореневого моста STP на комутаторі доступу у VLAN 20.',
          feedback:
            'Спростовано доказами етапу 2: порти `Tw2/1/1(s)` і `Tw2/1/2(s)` заблоковані ще на рівні керування LACP до того, як STP обробляє трафік.'
        }
      },
      stage4Remediation: {
        actions: {
          'svl-act-safe': {
            label: 'Безпечно ізолювати аплінки/SVI розщепленого SW2 для зупинки split-brain форвардингу, відновити фізичну комутацію SVL + DAD, підтвердити відновлення DAD і контрольовано повернути SW2.',
            feedback:
              'Коректне детерміноване виправлення: усунення конфлікту active-active захищає трафік на SW1, поки фізичні лінки SVL і DAD відновлюються перед контрольованим приєднанням SW2.'
          },
          'svl-act-force': {
            label: 'Перевести `Po1` у режим `mode on` (статичний EtherChannel) на C9300 і C9500.',
            feedback:
              'Небезпечний антипатерн: вимкнення LACP знімає захист за Partner ID і обʼєднує один port-channel між двома split-brain комутаторами, створюючи масштабні L2-петлі й чорні діри.'
          },
          'svl-act-reload-sw1': {
            label: 'Негайно перезавантажити активний Switch 1 без перевірки стану SW2.',
            feedback:
              'Порушує обмеження та поглиблює аварію: обриває весь уцілілий трафік на SW1, поки лінки SVL/DAD залишаються фізично розʼєднаними.'
          }
        },
        preconditions: [
          'Перевірити незалежний консольний (OOB) доступ до ОБОХ шасі C9500 (`SW1` і `SW2`).',
          'Підтвердити, яке шасі зараз утримує робочі сусідства BGP/OSPF з ядром/WAN (`SW1`).',
          'Залучити інженерів у ЦОД для перевірки рівнів Rx/Tx оптики (`show interfaces HundredGigE1/0/49 transceiver`) і фізичної карти патчів SVL та DAD.'
        ],
        riskWarning:
          'Відновлення лінка SVL, коли обидва комутатори перебувають у стані Active, запускає автоматичне розвʼязання Dual-Active (зазвичай переведення шасі з нижчим пріоритетом у Recovery/Reload). Спочатку приглушіть порти вторинного шасі перед відновленням оптики.',
        preventionSummary:
          'Вимагати рознесені в різних трасах подвійні лінки SVL плюс окремий виділений fast-hello DAD лінк на кожній парі StackWise Virtual, моніторити `CISCO-STACKWISE-MIB` / DAD syslog-алерти та вимагати фінальну перевірку `show stackwise-virtual` після оптичних робіт.'
      }
    },
    {
      title: 'Degradacja LACP Partner / DAD w Cisco Catalyst StackWise Virtual',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po nocnym przełączeniu światłowodów na parze dystrybucyjnej C9500-SVL-01 stos dostępowy C9300-ACC-04 zgłasza 50% utraty pakietów w VLAN-ach użytkowników oraz powtarzające się alarmy `%SW_MATM-4-MACFLAP_NOTIF`. Status fizyczny wszystkich czterech uplinków 25G pokazuje `connected`.',
        reportedTopology:
          'Dystrybucja: para Catalyst 9500 StackWise Virtual (Switch 1 + Switch 2, domena 10). Dostęp: stos Catalyst 9300 (`Po1`: `Tw1/1/1`, `Tw1/1/2` do SVL-SW1 oraz `Tw2/1/1`, `Tw2/1/2` do SVL-SW2).',
        initialConstraints:
          'Nie przeładowywać aktywnego przełącznika dystrybucyjnego w godzinach produkcyjnych. Zachować zdalny dostęp zarządzający SSH.'
      },
      stage2Probes: {
        'svl-probe-dad': {
          label: 'Sprawdź stan łącza SVL oraz Dual-Active Detection (DAD)',
          analysis:
            'Trafienie wysokosygnałowe: zarówno łącze SVL, jak i łącze fast-hello DAD są w stanie Down, co wprowadziło parę w niewykryty stan split-brain dual-active, gdzie Switch 1 i Switch 2 działają jako niezależni partnerzy LACP.'
        },
        'svl-probe-lacp': {
          label: 'Sprawdź EtherChannel i Partner ID sąsiadów LACP na dolnym C9300',
          analysis:
            'Trafienie wysokosygnałowe: C9300 odbiera dwa sprzeczne LACP Partner System ID (`00a3.8e11.2200` z SW1 vs `f4bd.9e44.1100` z odseparowanego SW2). LACP zawiesza `(s)` porty SW2 lub wywołuje flapy MAC i straty pakietów.'
        },
        'svl-probe-loadbalance': {
          label: 'Zmień algorytm hashowania load-balance dla port-channel',
          analysis:
            'Nieprzydatna sonda (+6 min MTTR): zmiana hashowania EtherChannel dotyczy wyłącznie aktywnych `(P)` członków. Zawieszone `(s)` porty nie przesyłają ramek, a zmiana hashowania w trakcie awarii wprowadza zbędne zamieszanie.'
        },
        'svl-probe-clear-mac': {
          label: 'Czyść cyklicznie tablicę adresów MAC na C9300',
          analysis:
            'Nieprzydatna sonda (+5 min MTTR): czyszczenie tablicy CAM jedynie maskuje objawy na kilka sekund, niszczy dowody diagnostyczne i wywołuje zalewanie unknown-unicast.'
        }
      },
      stage3Hypotheses: {
        'svl-hyp-1': {
          label: 'Jednoczesna awaria łącza sterującego SVL i DAD wywołała split-brain dual-active na C9500 z dwoma rozbieżnymi LACP Partner System ID.',
          feedback:
            'Potwierdzone dowodami z etapu 2: zarówno `show stackwise-virtual link`, jak i `dual-active-detection` są Down, co generuje dwa różne Partner System ID (`00a3.8e11.2200` i `f4bd.9e44.1100`) na `Po1`.'
        },
        'svl-hyp-2': {
          label: 'Stos dostępowy C9300 ma ustawione `channel-group 1 mode on` zamiast aktywnego LACP.',
          feedback:
            'Obalone dowodami z etapu 2: `show etherchannel summary` wprost wskazuje `LACP`, a `show lacp neighbor` pokazuje ramki LACP PDU i zawieszenie `(s)` z powodu niezgodności partnera.'
        },
        'svl-hyp-3': {
          label: 'Dryft priorytetu root bridge STP na przełączniku dostępowym w VLAN 20.',
          feedback:
            'Obalone dowodami z etapu 2: porty `Tw2/1/1(s)` i `Tw2/1/2(s)` są zawieszone w płaszczyźnie sterowania LACP jeszcze zanim STP zacznie przetwarzać na nich ruch.'
        }
      },
      stage4Remediation: {
        actions: {
          'svl-act-safe': {
            label: 'Bezpiecznie odizoluj uplinki/SVI rozłączonego SW2 aby zatrzymać split-brain, przywróć fizyczne krosowanie SVL + DAD, potwierdź sprawność DAD i wykonaj kontrolowane dołączenie SW2.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: wyeliminowanie konfliktu active-active chroni ruch na SW1 podczas odtwarzania fizycznych łączy SVL i DAD przed kontrolowanym restartem/powrotem SW2.'
          },
          'svl-act-force': {
            label: 'Przełącz `Po1` na `mode on` (statyczny EtherChannel) na C9300 i C9500.',
            feedback:
              'Niebezpieczny antywzorzec: wyłączenie LACP usuwa ochronę Partner ID i spina jedną wiązkę dostępową z dwoma osobnymi przełącznikami split-brain, tworząc pętle L2 i czarne dziury.'
          },
          'svl-act-reload-sw1': {
            label: 'Zrestartuj natychmiast aktywny Switch 1 bez weryfikacji stanu SW2.',
            feedback:
              'Łamie ograniczenie i wydłuża awarię: przerywa cały ocalały ruch na SW1 przy wciąż fizycznie odłączonych łączach SVL/DAD.'
          }
        },
        preconditions: [
          'Zweryfikuj niezależny dostęp konsolowy OOB do OBU obudów C9500 (`SW1` i `SW2`).',
          'Potwierdź, które chassis utrzymuje aktywne sesje BGP/OSPF z rdzeniem i WAN (`SW1`).',
          'Zaangażuj zespół DC do weryfikacji mocy optycznych (`show interfaces HundredGigE1/0/49 transceiver`) i mapy krosowań SVL oraz DAD.'
        ],
        riskWarning:
          'Przywrócenie łącza SVL, gdy oba przełączniki są w stanie Active, wyzwala automatyczne mechanizmy Dual-Active (zwykle restart/recovery niższego priorytetu). Zawsze wcześniej wyłącz porty drugiego chassis przed podpięciem SVL.',
        preventionSummary:
          'Wymagaj podwójnych łączy SVL w rozdzielonych trasach kablowych oraz dedykowanego łącza fast-hello DAD na każdej parze StackWise Virtual, monitoruj `CISCO-STACKWISE-MIB` i wymagaj odbioru `show stackwise-virtual` po pracach światłowodowych.'
      }
    }
  );

  // 3. aruba-clearpass-eaptls-coa
  reg(
    'aruba-clearpass-eaptls-coa',
    {
      title: 'Збій HPE Aruba ClearPass EAP-TLS / RADIUS CoA',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Нові корпоративні ноутбуки Windows 11 проходять автентифікацію на комутаторах Aruba CX 6300M, отримують початкову роль `Onboard-Quarantine` (VLAN 90), успішно проходять перевірку Intune/OnGuard, але назавжди залишаються у VLAN 90, доки користувач фізично не перепідключить кабель.',
        reportedTopology:
          'Клієнт -> Aruba CX 6300M (`pl-krk-acc-05`, Mgmt: 192.0.2.35) -> Кластер ClearPass (Publisher: 198.51.100.11, Subscriber/VIP: 198.51.100.12).',
        initialConstraints:
          'Не обходити перевірки posture і не переводити неперевірені ноутбуки напряму у виробничий корпоративний VLAN.'
      },
      stage2Probes: {
        'cppm-probe-tracker': {
          label: 'Перевірити ClearPass Access Tracker та журнал Enforcement CoA',
          analysis:
            'Високосигнальна знахідка: автентифікація за сертифікатом EAP-TLS і перевірка posture ОБИДВІ пройшли успішно! Збій виникає саме тоді, коли ClearPass надсилає RFC 5176 RADIUS CoA (UDP/3799) для переведення порту — відповідь CoA ACK не надходить і відсутній Acct-Session-Id.'
        },
        'cppm-probe-cx-aaa': {
          label: 'Перевірити конфігурацію RADIUS dynamic-authorization і accounting на Aruba CX',
          analysis:
            'Високосигнальна знахідка: на Aruba AOS-CX динамічна авторизація RADIUS (CoA UDP/3799) типово вимкнена без `radius-dyn-authorization enable`, відповідного VRF/ключа сервера та RADIUS accounting (`Acct-Session-Id`).'
        },
        'cppm-probe-reissue-cert': {
          label: 'Перевипустити машинний сертифікат ноутбука в AD CS',
          analysis:
            'Марна проба (+10 хв MTTR): початкова автентифікація EAP-TLS вже завершилася успішно й видала роль карантину; перевипуск сертифікатів витрачає 10 хвилин і не створює зворотного каналу CoA.'
        },
        'cppm-probe-eap-timers': {
          label: 'Збільшити таймаут EAP-Request на комутаторі 802.1X',
          analysis:
            'Марна проба (+5 хв MTTR): таймери EAP регулюють початковий 802.1X handshake, а не зміну ролі посеред сесії через ClearPass CoA.'
        }
      },
      stage3Hypotheses: {
        'cppm-hyp-1': {
          label: 'На комутаторі Aruba CX відсутні RADIUS Dynamic Authorization (CoA UDP/3799) та RADIUS port-access accounting, тому CoA-запити від ClearPass тихо відкидаються.',
          feedback:
            'Підтверджено доказами етапу 2: Access Tracker фіксує таймаут CoA і відсутній Acct-Session-Id, а `show port-access clients` показує `CoA Dropped (Unconfigured): 6`.'
        },
        'cppm-hyp-2': {
          label: 'Суплікант Windows 11 відхилив SAN-поле RADIUS-сертифіката ClearPass.',
          feedback:
            'Спростовано доказами етапу 2: Access Tracker зафіксував `EAP-TLS Status: ACCEPT` і призначив початкову роль `Onboard-Quarantine`.'
        },
        'cppm-hyp-3': {
          label: 'Вичерпався пул DHCP у корпоративному виробничому VLAN.',
          feedback:
            'Спростовано доказами етапів 1 і 2: після перепідключення кабелю клієнт одразу потрапляє у робочий VLAN і отримує IP, що доводить справність DHCP.'
        }
      },
      stage4Remediation: {
        actions: {
          'cppm-act-safe': {
            label: 'Увімкнути `radius-dyn-authorization enable`, задати спільні секрети та VRF для вузлів ClearPass (198.51.100.11 та .12), налаштувати `aaa accounting port-access` і дозволити UDP/3799 в control-plane ACL.',
            feedback:
              'Коректне детерміноване виправлення: активує RFC 5176 CoA та кореляцію Acct-Session-Id в AOS-CX, щоб ClearPass автоматично переводив здорові пристрої без перепідключення кабелю.'
          },
          'cppm-act-bypass': {
            label: 'Прибрати `Onboard-Quarantine` у ClearPass і завжди видавати Corporate-Data VLAN під час першого входу.',
            feedback:
              'Порушення політики безпеки: пропускає некомплаєнтні або скомпрометовані пристрої одразу до корпоративних ресурсів.'
          },
          'cppm-act-reauth': {
            label: 'Глобально виставити `reauth-period 60` секунд на всіх 48 комутаторах доступу.',
            feedback:
              'Надмірне навантаження на control-plane: бомбардує ClearPass повними EAP-TLS переавтентифікаціями кожні 60с замість подієвого CoA.'
          }
        },
        preconditions: [
          'Зберегти checkpoint конфігурації AOS-CX (`copy running-config checkpoint pre-coa-fix`).',
          'Перевірити точні IP вузлів ClearPass, що надсилають CoA (Publisher, Subscriber, VIP), спільні секрети та VRF доступності UDP/3799.',
          'Спочатку перевірити на одному пілотному комутаторі (`pl-krk-acc-05`) перед масовим тиражуванням.'
        ],
        riskWarning:
          'Переконайтеся, що VRF у `radius-server host ...` збігається з інтерфейсом, через який приходить CoA: запит CoA у `mgmt` VRF при привʼязці RADIUS до `default` VRF тихо відкидається комутатором AOS-CX.',
        preventionSummary:
          'Додати перевірку `radius-dyn-authorization` і `aaa accounting port-access` в автоматизовані шаблони аудиту конфігурацій та обовʼязково тестувати повний цикл CoA при запуску нових обʼєктів.'
      }
    },
    {
      title: 'Awaria HPE Aruba ClearPass EAP-TLS / RADIUS CoA',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Nowo wdrożone laptopy z Windows 11 uwierzytelniają się na przełącznikach Aruba CX 6300M, otrzymują początkową rolę `Onboard-Quarantine` (VLAN 90), przechodzą pozytywnie weryfikację posture Intune/OnGuard, ale pozostają w VLAN 90 bez końca, chyba że użytkownik odłączy kabel Ethernet.',
        reportedTopology:
          'Punkt końcowy -> Aruba CX 6300M (`pl-krk-acc-05`, Mgmt: 192.0.2.35) -> Klaster ClearPass (Publisher: 198.51.100.11, Subscriber/VIP: 198.51.100.12).',
        initialConstraints:
          'Nie wolno omijać kontroli posture ani umieszczać niezweryfikowanych laptopów bezpośrednio w produkcyjnym VLAN-ie korporacyjnym.'
      },
      stage2Probes: {
        'cppm-probe-tracker': {
          label: 'Sprawdź ClearPass Access Tracker i logi Enforcement CoA',
          analysis:
            'Trafienie wysokosygnałowe: uwierzytelnianie certyfikatem EAP-TLS oraz ocena posture ZAKOŃCZYŁY SIĘ SUKCESEM! Awaria występuje dokładnie w momencie wysłania przez ClearPass komunikatu RFC 5176 RADIUS CoA (UDP/3799) w celu odbicia portu — brak odpowiedzi CoA ACK i brak Acct-Session-Id.'
        },
        'cppm-probe-cx-aaa': {
          label: 'Sprawdź konfigurację RADIUS dynamic-authorization i accounting na Aruba CX',
          analysis:
            'Trafienie wysokosygnałowe: w systemie Aruba AOS-CX dynamiczna autoryzacja RADIUS (CoA UDP/3799) jest domyślnie wyłączona bez `radius-dyn-authorization enable`, dopasowania VRF/sekretu oraz włączonego RADIUS accounting (`Acct-Session-Id`).'
        },
        'cppm-probe-reissue-cert': {
          label: 'Wystaw ponownie certyfikat maszyny z AD CS dla laptopa',
          analysis:
            'Nieprzydatna sonda (+10 min MTTR): początkowe uwierzytelnianie EAP-TLS już się powiodło i przydzieliło rolę kwarantanny; ponowne wydawanie certyfikatów marnuje 10 minut bez naprawy kanału zwrotnego CoA.'
        },
        'cppm-probe-eap-timers': {
          label: 'Zwiększ timeout żądań EAP-Request na porcie 802.1X przełącznika',
          analysis:
            'Nieprzydatna sonda (+5 min MTTR): timery EAP dotyczą początkowego uzgadniania 802.1X, a nie zmiany roli w trakcie trwania sesji przez ClearPass CoA.'
        }
      },
      stage3Hypotheses: {
        'cppm-hyp-1': {
          label: 'Przełącznik Aruba CX nie ma skonfigurowanego RADIUS Dynamic Authorization (CoA UDP/3799) ani port-access accounting, więc żądania CoA z ClearPass są cicho odrzucane.',
          feedback:
            'Potwierdzone dowodami z etapu 2: Access Tracker wskazuje timeout CoA i brak Acct-Session-Id, a `show port-access clients` potwierdza `CoA Dropped (Unconfigured): 6`.'
        },
        'cppm-hyp-2': {
          label: 'Suplikant Windows 11 odrzucił pole SAN certyfikatu RADIUS serwera ClearPass.',
          feedback:
            'Obalone dowodami z etapu 2: Access Tracker odnotował `EAP-TLS Status: ACCEPT` i zastosował początkową rolę `Onboard-Quarantine`.'
        },
        'cppm-hyp-3': {
          label: 'Wyczerpanie puli adresów DHCP w produkcyjnym VLAN-ie korporacyjnym.',
          feedback:
            'Obalone dowodami z etapów 1 i 2: odłączenie i ponowne podpięcie kabla natychmiast przenosi klienta do produkcyjnego VLAN-u z adresem IP, co dowodzi sprawności DHCP.'
        }
      },
      stage4Remediation: {
        actions: {
          'cppm-act-safe': {
            label: 'Włącz `radius-dyn-authorization enable`, skonfiguruj zgodne klucze i VRF dla węzłów ClearPass (198.51.100.11 i .12), włącz `aaa accounting port-access` oraz dopuść UDP/3799 w ACL płaszczyzny sterowania.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: uruchamia RFC 5176 CoA i korelację Acct-Session-Id na AOS-CX, dzięki czemu ClearPass automatycznie awansuje zdrowe urządzenia bez przepinania kabli.'
          },
          'cppm-act-bypass': {
            label: 'Usuń `Onboard-Quarantine` z polityki ClearPass i przydzielaj Corporate-Data VLAN od razu przy pierwszym uwierzytelnieniu.',
            feedback:
              'Naruszenie polityki bezpieczeństwa: dopuszcza niezgodne lub zagrożone stacje robocze bezpośrednio do sieci korporacyjnej.'
          },
          'cppm-act-reauth': {
            label: 'Ustaw globalnie `reauth-period 60` sekund na wszystkich 48 przełącznikach dostępowych.',
            feedback:
              'Nadmierne obciążenie i zły UX: zalewa ClearPass pełnymi sesjami EAP-TLS co 60s na tysiącach portów zamiast sterowanego zdarzeniami CoA.'
          }
        },
        preconditions: [
          'Zapisz checkpoint konfiguracji AOS-CX (`copy running-config checkpoint pre-coa-fix`).',
          'Zweryfikuj dokładne adresy IP węzłów ClearPass wysyłających CoA (Publisher/Subscriber/VIP), wspólne sekrety oraz osiągalność VRF dla UDP/3799.',
          'Wykonaj pilotaż na jednym przełączniku dostępowym (`pl-krk-acc-05`) przed wdrożeniem w kolejnych lokalizacjach.'
        ],
        riskWarning:
          'Upewnij się, że VRF w `radius-server host ...` odpowiada interfejsowi docierającemu do ClearPass; pakiet CoA przychodzący w `mgmt` VRF przy RADIUS powiązanym z `default` VRF jest cicho odrzucany przez AOS-CX.',
        preventionSummary:
          'Dodaj walidację `radius-dyn-authorization` i `aaa accounting port-access` do zautomatyzowanych szablonów zgodności w Pythonie oraz testuj pełny cykl kwarantanna->produkcja CoA przy odbiorze każdego oddziału.'
      }
    }
  );

  // 4. aws-tgw-cross-az-drop
  reg(
    'aws-tgw-cross-az-drop',
    {
      title: 'Асиметричне відкидання зворотного трафіку між AZ в AWS Transit Gateway',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Офісні клієнти з on-prem (10.50.0.0/16 через Direct Connect Gateway -> TGW) стабільно підключаються до сервісів у `eu-central-1a` (10.120.10.0/24), але ~50% зʼєднань до підмереж у `eu-central-1b` (10.120.20.0/24) зависають після TCP SYN-ACK.',
        reportedTopology:
          'On-Prem (10.50.0.0/16) -> DXGW -> AWS TGW (`tgw-0abc123`) -> Inspection VPC (`10.250.0.0/16` зі stateful AWS Network Firewall / PAN-OS GWLB у AZ-a та AZ-b) -> Spoke VPC (`10.120.0.0/16`).',
        initialConstraints:
          'Весь East-West і гібридний трафік МУСИТЬ проходити через stateful Inspection VPC; обхід інспекції суворо заборонено політикою безпеки.'
      },
      stage2Probes: {
        'aws-probe-tgw-attach': {
          label: 'Перевірити атрибути TGW VPC attachment для Inspection VPC',
          analysis:
            'Високосигнальна знахідка: `ApplianceModeSupport` має значення `disable` (стандарт AWS)! Без увімкненого Appliance Mode на приєднанні Inspection VPC маршрутизатор TGW надає перевагу локальній AZ: прямий SYN іде через Inspection AZ-a, а зворотний SYN-ACK — через Inspection AZ-b.'
        },
        'aws-probe-flowlogs': {
          label: 'Зіставити логи потоків firewall у Inspection VPC між AZ-a та AZ-b',
          analysis:
            'Високосигнальна знахідка: доводить асиметричний крос-AZ маршрут! Прямий пакет потрапив у TGW в AZ-a -> Inspection AZ-a -> Ціль в AZ-b. Зворотний SYN-ACK пішов із Цілі в AZ-b -> TGW AZ-b -> Inspection AZ-b, де stateful firewall не має стану сесії й відкидає пакет.'
        },
        'aws-probe-sg-wideopen': {
          label: 'Відкрити Security Group 0.0.0.0/0 на Spoke VPC',
          analysis:
            'Марна проба (+8 хв MTTR): цільовий інстанс в AZ-b уже надіслав `SYN-ACK` (отже Spoke SG пропустив `SYN` і `SYN-ACK`). Послаблення SG ігнорує крос-AZ асиметрію TGW і знижує рівень безпеки.'
        },
        'aws-probe-dx-bgp': {
          label: 'Оновити BGP-сесії Direct Connect на маршрутизаторі DXGW',
          analysis:
            'Марна проба (+9 хв MTTR): `eu-central-1a` бездоганно працює через ті самі префікси BGP Direct Connect, що виключає помилку анонсування маршрутів DXGW.'
        }
      },
      stage3Hypotheses: {
        'aws-hyp-1': {
          label: 'На TGW-приєднанні Inspection VPC вимкнено `ApplianceModeSupport: enable`, через що локальна маршрутизація TGW спрямовує прямий і зворотний трафік у різні AZ stateful firewall.',
          feedback:
            'Підтверджено доказами етапу 2: `ApplianceModeSupport` має значення `disable`, а логи потоків показують `SYN` на `eni-0a111` (AZ-a) і відкинутий out-of-state `SYN-ACK` на `eni-0b222` (AZ-b).'
        },
        'aws-hyp-2': {
          label: 'У таблиці маршрутів приватної підмережі `eu-central-1b` бракує зворотного маршруту до 10.50.0.0/16.',
          feedback:
            'Спростовано доказами етапу 2: інтерфейс інспекції AZ-b `eni-0b222` отримав `SYN-ACK` від `10.120.20.44`, отже таблиця маршрутів Spoke AZ-b уже надіслала пакет до TGW.'
        },
        'aws-hyp-3': {
          label: 'Stateless Network ACL (NACL) у `eu-central-1b` блокує ефемерні порти повернення TCP.',
          feedback:
            'Спростовано доказами етапу 2: `SYN-ACK` успішно вийшов із підмережі Spoke й дістався до Inspection VPC AZ-b, де був відхилений саме через брак TCP-стану.'
        }
      },
      stage4Remediation: {
        actions: {
          'aws-act-safe': {
            label: 'Змінити TGW attachment для Inspection VPC, увімкнувши Appliance Mode (`--options ApplianceModeSupport=enable`), щоб TGW фіксував двонапрямний хеш потоку в межах однієї AZ інспекції.',
            feedback:
              'Коректне детерміноване виправлення: AWS TGW Appliance Mode стабільно хешує 5-tuple в одну AZ для прямого й зворотного трафіку без обходу stateful-інспекції.'
          },
          'aws-act-bypass': {
            label: 'Поширити маршрути Spoke VPC напряму в таблицю маршрутів Hybrid TGW в обхід Inspection VPC.',
            feedback:
              'Порушує обовʼязкове обмеження безпеки: прибирає stateful firewall-інспекцію з усього гібридного трафіку.'
          },
          'aws-act-singleaz': {
            label: 'Видалити підмережу приєднання TGW у `eu-central-1b` з Inspection VPC.',
            feedback:
              'Знижує відмовостійкість: прибирає резервування AZ-b і підвищує ризик втрати трафіку AZ-b при деградації AZ-a.'
          }
        },
        preconditions: [
          'Експортувати поточний JSON параметрів приєднання TGW і таблиць маршрутизації як базовий стан.',
          'Зафіксувати зміни в Terraform / IaC, щоб наступний pipeline apply не відкотив налаштування.',
          'Переконатися, що здорові ENI stateful firewall присутні в усіх активних AZ Inspection VPC до перемикання Appliance Mode.'
        ],
        riskWarning:
          'Увімкнення `ApplianceModeSupport` змінює хешування вибору AZ у TGW для крос-AZ потоків інспекції; застосовуйте зміну через IaC у затверджене вікно змін.',
        preventionSummary:
          'Примусово вимагати `appliance_mode_support = "enable"` через політику OPA/Sentinel на кожному TGW-приєднанні Inspection VPC та запускати синтетичні крос-AZ проби (`AZ-a` і `AZ-b`) після деплою.'
      }
    },
    {
      title: 'Asymetryczne odrzucanie ruchu powrotnego między AZ w AWS Transit Gateway',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Klienci z oddziałów on-premises (10.50.0.0/16 przez Direct Connect Gateway -> TGW) łączą się poprawnie z zasobami w `eu-central-1a` (10.120.10.0/24), ale ~50% połączeń do podsieci Spoke VPC w `eu-central-1b` (10.120.20.0/24) zawiesza się po TCP SYN-ACK.',
        reportedTopology:
          'On-Prem (10.50.0.0/16) -> DXGW -> AWS TGW (`tgw-0abc123`) -> Inspection VPC (`10.250.0.0/16` ze stateful AWS Network Firewall / PAN-OS GWLB w AZ-a i AZ-b) -> Spoke VPC (`10.120.0.0/16`).',
        initialConstraints:
          'Cały ruch East-West oraz hybrydowy MUSI przechodzić przez stateful Inspection VPC; ominięcie inspekcji jest surowo zabronione polityką bezpieczeństwa.'
      },
      stage2Probes: {
        'aws-probe-tgw-attach': {
          label: 'Sprawdź atrybuty przyłączenia TGW VPC dla Inspection VPC',
          analysis:
            'Trafienie wysokosygnałowe: `ApplianceModeSupport` ma wartość `disable` (domyślne ustawienie AWS)! Bez włączonego Appliance Mode na przyłączeniu Inspection VPC, TGW preferuje lokalną AZ: pakiet SYN trafia do Inspection AZ-a, a powrotny SYN-ACK do Inspection AZ-b.'
        },
        'aws-probe-flowlogs': {
          label: 'Porównaj logi przepływów zapory w Inspection VPC między AZ-a i AZ-b',
          analysis:
            'Trafienie wysokosygnałowe: dowodzi asymetrycznej ścieżki cross-AZ! Pakiet wyszedł z TGW w AZ-a -> Inspection AZ-a -> Cel w AZ-b. Powrotny SYN-ACK przeszedł z Celu w AZ-b -> TGW AZ-b -> Inspection AZ-b, gdzie stateful firewall nie ma stanu sesji i odrzuca pakiet.'
        },
        'aws-probe-sg-wideopen': {
          label: 'Otwórz reguły Security Group 0.0.0.0/0 w Spoke VPC',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): instancja w AZ-b wysłała już `SYN-ACK` (co dowodzi, że SG Spoke przepuściła `SYN` i `SYN-ACK`). Osłabianie SG ignoruje asymetrię TGW cross-AZ i pogarsza bezpieczeństwo.'
        },
        'aws-probe-dx-bgp': {
          label: 'Zresetuj sesje BGP Direct Connect na routerze DXGW',
          analysis:
            'Nieprzydatna sonda (+9 min MTTR): podsieć `eu-central-1a` działa poprawnie przez dokładnie te same prefiksy BGP Direct Connect, co wyklucza błąd rozgłaszania tras DXGW.'
        }
      },
      stage3Hypotheses: {
        'aws-hyp-1': {
          label: 'Przyłączenie TGW Inspection VPC nie ma włączonego `ApplianceModeSupport: enable`, przez co lokalny routing AZ w TGW kieruje ruch tam i z powrotem przez różne AZ zapór stateful.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `ApplianceModeSupport` jest ustawione na `disable`, a logi wskazują `SYN` na `eni-0a111` (AZ-a) oraz odrzucony out-of-state `SYN-ACK` na `eni-0b222` (AZ-b).'
        },
        'aws-hyp-2': {
          label: 'Brakuje trasy powrotnej dla 10.50.0.0/16 w tablicy routingu prywatnej podsieci `eu-central-1b`.',
          feedback:
            'Obalone dowodami z etapu 2: ENI inspekcji AZ-b `eni-0b222` odebrało `SYN-ACK` z `10.120.20.44`, więc tablica tras Spoke AZ-b już przekazała odpowiedź do TGW.'
        },
        'aws-hyp-3': {
          label: 'Bezstanowa lista NACL w `eu-central-1b` blokuje efemeryczne porty powrotne TCP.',
          feedback:
            'Obalone dowodami z etapu 2: `SYN-ACK` opuścił podsieć Spoke i dotarł do ENI zapory Inspection VPC w AZ-b przed odrzuceniem z powodu braku stanu TCP.'
        }
      },
      stage4Remediation: {
        actions: {
          'aws-act-safe': {
            label: 'Zmodyfikuj przyłączenie TGW Inspection VPC, włączając Appliance Mode (`--options ApplianceModeSupport=enable`), aby TGW utrzymywał symetryczne hashowanie przepływów w ramach tej samej AZ inspekcji.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: TGW Appliance Mode spójnie hashuje krotkę 5-tuple między AZ zarówno dla ruchu wychodzącego, jak i powrotnego bez obchodzenia zapory.'
          },
          'aws-act-bypass': {
            label: 'Rozpropaguj trasy Spoke VPC bezpośrednio do tablicy TGW Hybrid z pominięciem Inspection VPC.',
            feedback:
              'Narusza obowiązkowe ograniczenie bezpieczeństwa: całkowicie usuwa inspekcję stateful firewall z ruchu hybrydowego.'
          },
          'aws-act-singleaz': {
            label: 'Usuń podsieć przyłączenia TGW `eu-central-1b` z Inspection VPC.',
            feedback:
              'Obniża dostępność: usuwa nadmiarowość w AZ-b i grozi przerwaniem ruchu do AZ-b przy degradacji AZ-a.'
          }
        },
        preconditions: [
          'Wyeksportuj bieżący JSON przyłączenia TGW oraz tablic tras jako punkt odniesienia.',
          'Zsynchronizuj zmianę ze stanem Terraform / IaC, aby kolejne uruchomienie pipeline nie cofnęło poprawki.',
          'Zweryfikuj zdrowe ENI zapór stateful we wszystkich aktywnych AZ Inspection VPC przed przełączeniem Appliance Mode.'
        ],
        riskWarning:
          'Włączenie `ApplianceModeSupport` zmienia sposób wyboru hashów AZ przez TGW dla przepływów inspekcji cross-AZ; wdrażaj zmianę przez IaC w zatwierdzonym oknie serwisowym.',
        preventionSummary:
          'Wymuś `appliance_mode_support = "enable"` regułą OPA/Sentinel dla każdego przyłączenia TGW Inspection VPC i włącz syntetyczne testy kanarkowe w `AZ-a` oraz `AZ-b` po wdrożeniu.'
      }
    }
  );

  // 5. k8s-cilium-ebpf-mtu
  reg(
    'k8s-cilium-ebpf-mtu',
    {
      title: 'Відкидання в Kubernetes Cilium eBPF Identity Policy та VXLAN MTU',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після розгортання `CiliumNetworkPolicy` і канарейкового релізу (`orders-api-v2`) на воркерах у кластері VXLAN поди `orders-api-v2` миттєво отримують таймаут до `payments-svc:8443`, тоді як наявні `orders-api` відповідають на `/healthz`, але зависають на міжвузлових gRPC-запитах `>1500B`.',
        reportedTopology:
          'Node-1 (`eth0` MTU 1500): поди `orders-api` і `orders-api-v2` (`ns: prod-app`) -> VXLAN-оверлей Cilium (`cilium_vxlan`) -> Node-2 (`eth0` MTU 1500): `payments-svc` (`ns: prod-pay`, порт 8443).',
        initialConstraints:
          'Заборонено замінювати `CiliumNetworkPolicy` правилами `allow-all` або вимикати eBPF-політики в робочих namespace.'
      },
      stage2Probes: {
        'cilium-probe-monitor': {
          label: 'Запустити cilium-dbg monitor --type drop і перевірити ідентичності endpoint',
          analysis:
            'Високосигнальна знахідка: Cilium призначає унікальний security identity (`48102`) за повним набором міток пода. Оскільки `CiliumNetworkPolicy` на `payments-svc` вимагала `track: stable`, поди `orders-api-v2` (`track: canary`) блокуються прямо в eBPF із кодом `Policy denied`.'
        },
        'cilium-probe-mtu': {
          label: 'Порівняти MTU cilium_vxlan з underlay eth0 і зняти трафік VXLAN',
          analysis:
            'Високосигнальна знахідка: інкапсуляція VXLAN додає 50 байтів заголовків. При MTU `1500` на `eth0` MTU оверлею має бути `1450` (якщо underlay не підтримує jumbo frames >= 1550). Зовнішні пакети 1550B з DF=1 тихо губляться, що пояснює роботу `/healthz` і збій `>1450B` gRPC!'
        },
        'cilium-probe-restart': {
          label: 'Перезапустити всі поди DaemonSet Cilium',
          analysis:
            'Марна проба (+10 хв MTTR): перезапуск `cilium-agent` не змінює селектори міток `CiliumNetworkPolicy` або MTU інтерфейсів Linux і лише ризикує короткими збоями datapath.'
        },
        'cilium-probe-coredns': {
          label: 'Перевірити логи подів CoreDNS на помилки резолвінгу payments-svc',
          analysis:
            'Марна проба (+5 хв MTTR): DNS уже працює (`orders-api` підключається до `/healthz`, а `orders-api-v2` шле TCP SYN безпосередньо на IP пода `10.244.2.40:8443`).'
        }
      },
      stage3Hypotheses: {
        'cilium-hyp-1': {
          label: 'Подвійна причина: селектор eBPF identity (`track: stable`) блокує `orders-api-v2` (`track: canary`), а `cilium_vxlan` MTU 1500 поверх 1500-байтного underlay спричиняє втрату 1550B VXLAN-пакетів.',
          feedback:
            'Підтверджено доказами етапу 2: `cilium-dbg monitor` фіксує `Policy denied` для identity `48102` (`track=canary`), а `ip -d link` і `tcpdump` доводять перевищення 1500B underlay пакетами 1550B.'
        },
        'cilium-hyp-2': {
          label: 'Правила DNAT kube-proxy iptables відкидають порт 8443 між вузлами.',
          feedback:
            'Спростовано доказами етапу 2: пакети вже дійшли до IP бекенд-пода `10.244.2.40:8443` і були оцінені політикою eBPF та інкапсуляцією VXLAN у Cilium.'
        },
        'cilium-hyp-3': {
          label: 'Закінчився термін дії TLS-сертифіката gRPC-ендпоінта payments-svc.',
          feedback:
            'Спростовано доказами етапу 2: `/healthz` на `orders-api` проходить по тому ж порту, а `orders-api-v2` блокується ще на TCP `SYN` (`Policy denied`) до початку TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'cilium-act-safe': {
            label: 'Оновити `fromEndpoints` у `CiliumNetworkPolicy` для дозволу авторизованого канарейкового селектора (`stable`/`canary`) ТА задати в Cilium `mtu: 1450` (або узгоджений jumbo MTU >= 1550 на всьому underlay).',
            feedback:
              'Коректне детерміноване виправлення: зберігає zero-trust ізоляцію eBPF на основі identity та чітко враховує 50-байтний оверхед VXLAN.'
          },
          'cilium-act-allowall': {
            label: 'Видалити `CiliumNetworkPolicy` у `prod-pay`, дозволивши всім подам кластера звертатися до `payments-svc`.',
            feedback:
              'Порушує обмеження: знімає всю L3/L4 сегментацію навколо платіжного сервісу й залишає проблему 1500B VXLAN MTU.'
          },
          'cilium-act-native-no-route': {
            label: 'Сліпо перемкнути `routing-mode: native` без перевірки маршрутизації pod-CIDR в underlay/VPC.',
            feedback:
              'Високий ризик повної відмови: без BGP або VPC-маршрутів для pod-CIDR вимкнення VXLAN миттєво зламає весь міжвузловий трафік подів.'
          }
        },
        preconditions: [
          'Експортувати поточний YAML `CiliumNetworkPolicy` і ConfigMap `cilium-config` (`kubectl -n kube-system get cm cilium-config -o yaml > cilium-config-bak.yaml`).',
          'Перевірити наскрізне MTU underlay-мережі (`ping -M do -s 1472 <node2-ip>`) перед вибором `1450` оверлею чи `1550+` jumbo.',
          'Підтвердити, що канарейковий реліз `orders-api-v2` схвалено в запиті на зміну.'
        ],
        riskWarning:
          'Зміна MTU Cilium (`cilium-config`) потребує контрольованого rolling-перезапуску `cilium-agent` і залежних подів (`kubectl rollout restart`), щоб veth-інтерфейси успадкували `1450` MTU.',
        preventionSummary:
          'Перевіряти селектори міток у CI через `cilium policy validate` + Hubble під час кожного canary-деплою та автоматизувати міжвузлові перевірки PMTUD/MTU (`1450B`) у готовності кластера.'
      }
    },
    {
      title: 'Odrzucenia w Kubernetes Cilium eBPF Identity Policy i VXLAN MTU',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po wdrożeniu `CiliumNetworkPolicy` oraz wydania kanarkowego (`orders-api-v2`) w klastrze z tunelem VXLAN pody `orders-api-v2` natychmiast dostają timeout przy połączeniu z `payments-svc:8443`, podczas gdy dotychczasowe `orders-api` przechodzą `/healthz`, ale zawieszają się na większych wywołaniach gRPC `>1500B` między węzłami.',
        reportedTopology:
          'Node-1 (`eth0` MTU 1500): pody `orders-api` i `orders-api-v2` (`ns: prod-app`) -> nakładka Cilium VXLAN (`cilium_vxlan`) -> Node-2 (`eth0` MTU 1500): `payments-svc` (`ns: prod-pay`, port 8443).',
        initialConstraints:
          'Nie wolno zastępować `CiliumNetworkPolicy` regułami `allow-all` ani wyłączać wymuszania polityk eBPF w przestrzeniach produkcyjnych.'
      },
      stage2Probes: {
        'cilium-probe-monitor': {
          label: 'Uruchom cilium-dbg monitor --type drop i sprawdź tożsamości endpointów',
          analysis:
            'Trafienie wysokosygnałowe: Cilium przydziela osobną tożsamość bezpieczeństwa (`48102`) na podstawie pełnego zestawu etykiet poda. Ponieważ `CiliumNetworkPolicy` wymagała `track: stable`, ruch z `orders-api-v2` (`track: canary`) jest odrzucany bezpośrednio w eBPF jako `Policy denied`.'
        },
        'cilium-probe-mtu': {
          label: 'Porównaj MTU cilium_vxlan z underlay eth0 i przechwyć pakiety VXLAN',
          analysis:
            'Trafienie wysokosygnałowe: VXLAN dodaje 50 bajtów narzutu enkapsulacji. Przy `eth0` MTU `1500` interfejs `cilium_vxlan` musi mieć `1450` (o ile underlay nie obsługuje jumbo >= 1550). Ramki zewnętrzne 1550B z DF=1 giną bez śladu — stąd małe `/healthz` działa, a `>1450B` gRPC staje!'
        },
        'cilium-probe-restart': {
          label: 'Usuń i odtwórz wszystkie pody DaemonSet Cilium',
          analysis:
            'Nieprzydatna sonda (+10 min MTTR): restart `cilium-agent` nie zmienia selektorów etykiet w `CiliumNetworkPolicy` ani ustawień MTU interfejsów Linux, a grozi chwilowymi przerwami w płaszczyźnie danych.'
        },
        'cilium-probe-coredns': {
          label: 'Sprawdź logi podów CoreDNS pod kątem błędów rozwiązywania payments-svc',
          analysis:
            'Nieprzydatna sonda (+5 min MTTR): rozwiązywanie nazw działa (`orders-api` łączy się z `/healthz`, a `orders-api-v2` wysyła TCP SYN prosto na rozwiązane IP poda `10.244.2.40:8443`).'
        }
      },
      stage3Hypotheses: {
        'cilium-hyp-1': {
          label: 'Podwójna przyczyna: selektor tożsamości eBPF (`track: stable`) blokuje `orders-api-v2` (`track: canary`), a `cilium_vxlan` MTU 1500 na warstwie spodniej 1500B powoduje utratę ramek VXLAN 1550B.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `cilium-dbg monitor` wykazuje `Policy denied` dla tożsamości `48102` (`track=canary`), a `ip -d link` i `tcpdump` dowodzą przekroczenia 1500B underlay przez pakiety 1550B.'
        },
        'cilium-hyp-2': {
          label: 'Reguły DNAT kube-proxy iptables odrzuciły port 8443 między węzłami.',
          feedback:
            'Obalone dowodami z etapu 2: pakiety dotarły już do docelowego IP poda `10.244.2.40:8443` i podlegały ewaluacji polityki eBPF oraz enkapsulacji VXLAN w Cilium.'
        },
        'cilium-hyp-3': {
          label: 'Wygaśnięcie certyfikatu TLS na endpointcie gRPC payments-svc.',
          feedback:
            'Obalone dowodami z etapu 2: `/healthz` z `orders-api` przechodzi przez ten sam port, a `orders-api-v2` jest odrzucane już na pakiecie TCP `SYN` (`Policy denied`) zanim rozpocznie się TLS.'
        }
      },
      stage4Remediation: {
        actions: {
          'cilium-act-safe': {
            label: 'Rozszerz `fromEndpoints` w `CiliumNetworkPolicy` o zatwierdzony selektor kanarkowy (`stable`/`canary`) ORAZ ustaw w Cilium `mtu: 1450` (lub spójne jumbo MTU >= 1550 na całym underlay).',
            feedback:
              'Poprawne deterministyczne rozwiązanie: utrzymuje izolację zero-trust opartą na tożsamości eBPF i precyzyjnie uwzględnia 50-bajtowy narzut VXLAN.'
          },
          'cilium-act-allowall': {
            label: 'Usuń `CiliumNetworkPolicy` w `prod-pay`, otwierając `payments-svc` dla wszystkich podów w klastrze.',
            feedback:
              'Narusza ograniczenie: likwiduje segmentację L3/L4 wokół usług płatniczych i nadal pozostawia czarną dziurę 1500B VXLAN MTU.'
          },
          'cilium-act-native-no-route': {
            label: 'Przełącz w ciemno `routing-mode: native` bez sprawdzenia routingu pod-CIDR w sieci spodniej/VPC.',
            feedback:
              'Wysokie ryzyko awarii: bez tras pod-CIDR w BGP lub chmurowym VPC wyłączenie VXLAN natychmiast przerywa cały ruch podów między węzłami.'
          }
        },
        preconditions: [
          'Wyeksportuj bieżący YAML `CiliumNetworkPolicy` oraz ConfigMap `cilium-config` (`kubectl -n kube-system get cm cilium-config -o yaml > cilium-config-bak.yaml`).',
          'Zweryfikuj end-to-end MTU sieci spodniej (`ping -M do -s 1472 <node2-ip>`) przed wyborem `1450` w nakładce lub `1550+` jumbo.',
          'Potwierdź autoryzację wdrożenia kanarkowego `orders-api-v2` w zgłoszeniu zmiany.'
        ],
        riskWarning:
          'Zmiana MTU w Cilium (`cilium-config`) wymaga kontrolowanego restartu kroczącego `cilium-agent` oraz nowo uruchamianych podów roboczych (`kubectl rollout restart`), aby interfejsy veth przejęły wartość `1450`.',
        preventionSummary:
          'Waliduj selektory etykiet w CI narzędziem `cilium policy validate` + Hubble przed każdym wdrożeniem kanarkowym i egzekwuj automatyczne sondy MTU (`1450B`) między węzłami w testach gotowości klastra.'
      }
    }
  );

  // 6. panos-ha-splitbrain-failover
  reg(
    'panos-ha-splitbrain-failover',
    {
      title: 'Split-Brain Palo Alto Active/Passive HA та втрата синхронізації HA2',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після переміщення пасивного міжмережевого екрана DC-FW-02 в іншу стійку 15 хвилин тому в серверних та офісних VLAN спостерігаються зависання TCP на 15-25 секунд, сповіщення про рух MAC/ARP для шлюзу VIP 10.10.0.1 на core-комутаторах і обриви сесій при зміні маршруту.',
        reportedTopology:
          'Пара комутаторів ядра (C9500-SVL, шлюз VLAN 10 VIP: 10.10.0.1, VMAC 00:1b:17:00:01:10) <-> пара PA-5410 Active/Passive HA (DC-FW-01 primary, DC-FW-02 passive; HA1 eth1/21, HA2 eth1/22, OOB MGT: 10.250.1.11 та .12).',
        initialConstraints:
          'Не вимикати живлення DC-FW-01 і не перезавантажувати комутатори ядра в робочі години. Зберегти активні сесії на DC-FW-01 під час відновлення детермінованого HA та синхронізації сесій.'
      },
      stage2Probes: {
        'panha-probe-ha-all': {
          label: 'Перевірити стан HA-кластера, лінки HA1/HA2 і телеметрію обох вузлів',
          analysis:
            'Високосигнальна знахідка: ОБИДВА вузли DC-FW-01 і DC-FW-02 одночасно перебувають у стані `active` (Active/Active split-brain!). Через падіння HA1 і відсутність HA1-Backup на MGT вузол DC-FW-02 підвищив себе до Active, а HA2 також не працює — синхронізація сесій повністю зупинена.'
        },
        'panha-probe-mac-counters': {
          label: 'Перевірити лічильники відкидань HA, LLDP і флапінг VMAC на комутаторі ядра',
          analysis:
            'Високосигнальна знахідка: доводить фізичне перехресне підключення (`eth1/21 HA1 <-> eth1/22 HA2`) під час переїзду в стійці, що поклало одночасно HA1 і HA2: обидва firewall оголошують однаковий VMAC `00:1b:17:00:01:10` у `Po11` та `Po12` і дропають усі пакети синхронізації HA2.'
        },
        'panha-probe-clear-arp': {
          label: 'Очистити таблиці ARP і MAC на комутаторі ядра C9500-SVL',
          analysis:
            'Марна проба (+8 хв MTTR): обидва split-brain firewall продовжують слати Gratuitous ARP і кадри з тим самим VMAC `00:1b:17:00:01:10`. Очищення CAM/ARP лише провокує unknown-unicast flooding.'
        },
        'panha-probe-commit-sync': {
          label: 'Запустити синхронізацію конфігурації з DC-FW-01 через commit force',
          analysis:
            'Марна проба (+11 хв MTTR): синхронізація конфігурації вимагає живого каналу керування HA1. Спроба синку при неробочому HA1 марнує 11 хвилин і посилює розбіжність конфігів.'
        }
      },
      stage3Hypotheses: {
        'panha-hyp-1': {
          label: 'Перехресно підʼєднані лінки HA1/HA2 без резервного каналу HA1-Backup спричинили Active/Active split-brain із флапінгом VMAC і зупинили синхронізацію сесій HA2.',
          feedback:
            'Підтверджено доказами етапу 2: `show high-availability all` показує обидва вузли `active`, LLDP виявляє перехрещення `eth1/21 <-> eth1/22`, лічильник `ha_sess_sync_drop` зростає, а VMAC `001b.1700.0110` стрибає між `Po11` і `Po12`.'
        },
        'panha-hyp-2': {
          label: 'На port-channel Po12 комутатора ядра C9500-SVL вийшов з ладу оптичний трансивер у VLAN 10.',
          feedback:
            'Спростовано доказами етапу 2: порт `Po12` активно передає кадри з VMAC `00:1b:17:00:01:10` від split-brain вузла `DC-FW-02`, чим і викликає MAC-флап.'
        },
        'panha-hyp-3': {
          label: 'Під час коміту на PAN-OS було знижено тайм-аути сесій (`tcp-timeout`), що обриває неактивні зʼєднання.',
          feedback:
            'Спростовано доказами етапу 2: 15-25-секундні зависання прямо збігаються з флапінгом VMAC між двома активними firewall без синхронізації сесій (`ha_sess_sync_drop`).'
        }
      },
      stage4Remediation: {
        actions: {
          'panha-act-safe': {
            label: 'Негайно перевести DC-FW-02 у `suspend` через OOB MGT для зупинки VMAC-флапінгу, виправити фізичне підключення HA1/HA2, налаштувати HA1-Backup на MGT і HA2 keepalive, переконатися в синхронізації, а потім повернути DC-FW-02 у passive.',
            feedback:
              'Коректне детерміноване виправлення: ізоляція DC-FW-02 миттєво відновлює єдине активне пересилання на DC-FW-01, зупиняє флапінг VMAC і гарантує справність HA1/HA1-Backup/HA2 перед відновленням резервування.'
          },
          'panha-act-preempt-zero': {
            label: 'Увімкнути агресивний HA preempt із hold-time 0 на обох вузлах без перекомутації кабелів.',
            feedback:
              'Небезпечний антипатерн: preemption працює лише за наявності живого HA1; при розірваному HA1 обидва вузли все одно вважають себе єдиними активними без HA2-синхронізації.'
          },
          'panha-act-shut-fw01': {
            label: 'Вимкнути data-plane порти DC-FW-01, щоб увесь виробничий трафік узяв DC-FW-02.',
            feedback:
              'Порушує обмеження й обриває сесії: знищує всі активні сесії на DC-FW-01 (через неробочий HA2 sync) і залишає DC-FW-02 без резервування.'
          }
        },
        preconditions: [
          'Переконатися в незалежному OOB MGT SSH/GUI доступі до обох шасі `DC-FW-01` (10.250.1.11) і `DC-FW-02` (10.250.1.12).',
          'Зберегти знімки конфігурації (`save config to pre-ha-recovery.xml`) на обох пристроях.',
          'Скоординувати з черговим інженером ЦОД трасування та маркування патч-кордів `eth1/21` (HA1) і `eth1/22` (HA2).'
        ],
        riskWarning:
          'Ніколи не підключайте кабель HA1 «на гарячу», поки обидва firewall перебувають у стані Active, не перевівши спершу вторинний вузол у `suspend`: раптове відновлення HA1 може спричинити неконтрольоване перемикання ролі та втрату несинхронізованих сесій.',
        preventionSummary:
          'Запровадити обовʼязковий виділений HA1-Backup на кожній HA-парі (через OOB MGT або окрему трасу), вмикати HA2 keepalive, маркувати HA-кабелі кольором і налаштувати моніторинг алертів `HA Peer Unknown` / `HA2 Sync Down`.'
      }
    },
    {
      title: 'Split-Brain Palo Alto Active/Passive HA i utrata synchronizacji HA2',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po przeniesieniu pasywnej zapory DC-FW-02 do innej szafy 15 minut temu w sieciach kampusowych i serwerowych występują 15–25-sekundowe zawieszenia TCP, powtarzające się alarmy zmiany MAC/ARP dla bramy VIP 10.10.0.1 na przełącznikach rdzeniowych oraz zrywanie sesji przy zmianie ścieżki.',
        reportedTopology:
          'Para przełączników rdzenia (C9500-SVL, brama VLAN 10 VIP: 10.10.0.1, VMAC 00:1b:17:00:01:10) <-> para PA-5410 Active/Passive HA (DC-FW-01 primary, DC-FW-02 passive; HA1 eth1/21, HA2 eth1/22, OOB MGT: 10.250.1.11 i .12).',
        initialConstraints:
          'Nie wyłączać zasilania DC-FW-01 ani nie restartować przełączników rdzeniowych w godzinach pracy. Zachować zdrowe aktywne sesje na DC-FW-01 podczas przywracania pojedynczego węzła Active i synchronizacji HA2.'
      },
      stage2Probes: {
        'panha-probe-ha-all': {
          label: 'Sprawdź stan klastra HA, łącza HA1/HA2 oraz telemetrię obu węzłów',
          analysis:
            'Trafienie wysokosygnałowe: OBA węzły DC-FW-01 i DC-FW-02 są równocześnie w stanie `active` (Active/Active split-brain!). Z powodu zerwania HA1 i braku HA1-Backup na porcie MGT, DC-FW-02 awansował się na Active przy aktywnych portach danych, a leżące łącze HA2 uniemożliwia synchronizację sesji.'
        },
        'panha-probe-mac-counters': {
          label: 'Zweryfikuj liczniki odrzuceń HA, sąsiadów LLDP i flapy VMAC na rdzeniu',
          analysis:
            'Trafienie wysokosygnałowe: udowadnia fizyczne skrzyżowanie kabli (`eth1/21 HA1 <-> eth1/22 HA2`) podczas prac w szafie, co wyłączyło zarówno HA1, jak i HA2: obie zapory rozgłaszają ten sam VMAC `00:1b:17:00:01:10` na `Po11` i `Po12` oraz gubią pakiety HA2.'
        },
        'panha-probe-clear-arp': {
          label: 'Wyczyść tablice ARP i MAC na przełączniku rdzeniowym C9500-SVL',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): obie zapory split-brain wciąż wysyłają Gratuitous ARP i ramki z identycznym VMAC `00:1b:17:00:01:10`. Czyszczenie tablic CAM/ARP wywołuje jedynie zalewanie unknown-unicast.'
        },
        'panha-probe-commit-sync': {
          label: 'Wymuś synchronizację konfiguracji z DC-FW-01 poleceniem commit force',
          analysis:
            'Nieprzydatna sonda (+11 min MTTR): synchronizacja konfiguracji wymaga sprawnego kanału sterującego HA1. Próba pushu przy zerwanym HA1 marnuje 11 minut i grozi rozjazdem konfiguracji.'
        }
      },
      stage3Hypotheses: {
        'panha-hyp-1': {
          label: 'Skrzyżowane krosowanie łączy HA1/HA2 bez kanału HA1-Backup wywołało Active/Active split-brain z flapowaniem VMAC i przerwało synchronizację sesji HA2.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `show high-availability all` pokazuje oba węzły jako `active`, LLDP potwierdza skrzyżowanie `eth1/21 <-> eth1/22`, rośnie `ha_sess_sync_drop`, a VMAC `001b.1700.0110` skacze między `Po11` i `Po12`.'
        },
        'panha-hyp-2': {
          label: 'Wiązka Po12 na przełączniku rdzeniowym C9500-SVL uległa awarii wkładki optycznej w VLAN 10.',
          feedback:
            'Obalone dowodami z etapu 2: interfejs `Po12` aktywnie transmituje ramki z VMAC `00:1b:17:00:01:10` ze split-brainowego `DC-FW-02`, co bezpośrednio powoduje flapy MAC.'
        },
        'panha-hyp-3': {
          label: 'Podczas commita na PAN-OS obniżono globalne timeouty sesji (`tcp-timeout`), zrywając bezczynne połączenia.',
          feedback:
            'Obalone dowodami z etapu 2: 15–25-sekundowe zacięcia korelują bezpośrednio z flapowaniem VMAC między dwiema zaporami Active pozbawionymi synchronizacji (`ha_sess_sync_drop`).'
        }
      },
      stage4Remediation: {
        actions: {
          'panha-act-safe': {
            label: 'Natychmiast zawieś DC-FW-02 przez OOB MGT aby zatrzymać flapy VMAC, popraw fizyczne połączenia HA1/HA2, skonfiguruj HA1-Backup na MGT oraz HA2 keepalive, potwierdź synchronizację, a następnie przywróć DC-FW-02 jako passive.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: odizolowanie DC-FW-02 natychmiast przywraca pojedyncze przekazywanie przez DC-FW-01, zatrzymuje flapy VMAC i weryfikuje HA1/HA1-Backup/HA2 przed powrotem redundancji.'
          },
          'panha-act-preempt-zero': {
            label: 'Włącz agresywny preemption HA z hold-time 0 na obu zaporach bez przepinania okablowania.',
            feedback:
              'Niebezpieczny antywzorzec: preemption wymaga działającego łącza HA1; przy zerwanym HA1 oba urządzenia nadal uznają się za jedyne aktywne bez synchronizacji HA2.'
          },
          'panha-act-shut-fw01': {
            label: 'Wyłącz porty data-plane na DC-FW-01, aby cały ruch produkcyjny przejął DC-FW-02.',
            feedback:
              'Łamie ograniczenie i zrywa ruch: przerywa wszystkie aktywne sesje na DC-FW-01 (ponieważ synchronizacja HA2 leży) i zostawia DC-FW-02 bez żadnej redundancji.'
          }
        },
        preconditions: [
          'Zweryfikuj niezależny dostęp OOB MGT SSH/GUI do obu zapór: `DC-FW-01` (10.250.1.11) oraz `DC-FW-02` (10.250.1.12).',
          'Zapisz kopie bezpieczeństwa konfiguracji (`save config to pre-ha-recovery.xml`) na obu urządzeniach.',
          'Skoordynuj ze wsparciem DC identyfikację i opisanie przewodów `eth1/21` (HA1) oraz `eth1/22` (HA2).'
        ],
        riskWarning:
          'Nigdy nie podpinaj łącza HA1 na gorąco, gdy oba węzły pracują w stanie Active, bez wcześniejszego zawieszenia wtórnej zapory (`request high-availability state suspend`); niekontrolowana elekcja HA może przerwać niezsynchronizowane sesje na DC-FW-01.',
        preventionSummary:
          'Wymuś dedykowany HA1-Backup na każdej parze HA (przez OOB MGT lub oddzielny tor), włącz keepalive HA2, oznaczaj kable HA kolorami i monitoruj alerty `HA Peer Unknown` / `HA2 Sync Down` w SNMP/Panorama.'
      }
    }
  );

  // 7. ipsec-ikev2-proxyid-mtu
  reg(
    'ipsec-ikev2-proxyid-mtu',
    {
      title: 'Невідповідність Proxy-ID та чорна діра MSS/PMTUD у IKEv2 IPsec між PAN-OS і Cisco ASA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після міграції партнерського VPN з IKEv1 на IKEv2 між PA-3260 і Cisco ASA малі ICMP-пінги (56 байт) із Corp VLAN 10 (10.30.10.0/24) на 172.24.10.50 проходять, проте HTTPS/API запити з 10.30.10.0/24 зависають після TLS ClientHello, а Finance VLAN 20 (10.30.20.0/24) взагалі не має звʼязку з 172.24.10.50.',
        reportedTopology:
          'Підмережі HQ (10.30.10.0/24 і 10.30.20.0/24) -> PA-3260 (`tunnel.12`, зовн. 198.51.100.10) ==[IKEv2 IPsec через ISP]==> Cisco ASA партнера (Outside 203.0.113.20, Policy Crypto-Map) -> ERP партнера (172.24.10.0/24).',
        initialConstraints:
          'Заборонено повертатися до застарілого IKEv1 3DES/SHA1. Не можна порушувати роботу інших активних IPsec-тунелів на інтерфейсі ethernet1/1.'
      },
      stage2Probes: {
        'vpn-probe-sa-proxyid': {
          label: 'Перевірити стан IKEv2 / IPsec SA та Traffic Selectors (Proxy-ID) на PAN-OS і ASA',
          analysis:
            'Високосигнальна знахідка: PAN-OS налаштовано з універсальним route-based Proxy-ID (`0.0.0.0/0`), тоді як партнерський Cisco ASA використовує policy-based crypto-map: він звузив першу Child SA до `10.30.10.0/24` і відхиляє `10.30.20.0/24` помилкою `TS_UNACCEPTABLE` через брак явних Proxy-ID на PAN-OS.'
        },
        'vpn-probe-mtu-mss': {
          label: 'Протестувати Path MTU із DF-бітом через tunnel.12 і перевірити MTU / TCP MSS',
          analysis:
            'Високосигнальна знахідка: `tunnel.12` досі має MTU `1500` без обмеження TCP MSS! Оверхед IKEv2 AES-GCM/UDP-4500 NAT-T (~62-76 байт) поверх 1460B MSS TLS ClientHello перевищує 1500B, а відкидання ICMP Frag Needed провайдером створює чорну діру PMTUD для HTTPS при робочих малих пінгах.'
        },
        'vpn-probe-psk-rekey': {
          label: 'Змінити IKEv2 PSK та очистити IKE SA шлюзу',
          analysis:
            'Марна проба (+9 хв MTTR): автентифікація Phase 1 IKEv2 уже була справною (`Established`); скидання шлюзу без потреби перериває активний трафік і не виправляє Phase 2 Proxy-ID або MTU/MSS.'
        },
        'vpn-probe-nat-exempt': {
          label: 'Перевірити App-ID у Security Policy для ssl/web-browsing',
          analysis:
            'Марна проба (+7 хв MTTR): Security Policy вже дозволяє TCP/443; дроп відбувається через фрагментаційну чорну діру інкапсуляції IPsec і відмову Phase 2 Traffic Selector.'
        }
      },
      stage3Hypotheses: {
        'vpn-hyp-1': {
          label: 'Wildcard Proxy-ID (`0.0.0.0/0`) у PAN-OS викликає `TS_UNACCEPTABLE` на ASA для `10.30.20.0/24`, а MTU 1500 на `tunnel.12` без TCP MSS clamping (`1350-1360`) створює чорну діру для TLS ClientHello.',
          feedback:
            'Підтверджено доказами етапу 2: `TS_UNACCEPTABLE` блокує Child SA для `10.30.20.0/24`, а 100% втрата `df yes size 1400` за MTU 1500 доводить ESP MTU / PMTUD чорну діру для `10.30.10.0/24`.'
        },
        'vpn-hyp-2': {
          label: 'Міжмережевий екран провайдера партнера блокує пакети UDP/4500 NAT-Traversal між HQ і партнером.',
          feedback:
            'Спростовано доказами етапу 2: IKEv2 SA встановлено (`Established`), і пакети по 56 та 1280 байт стабільно проходять через Child SA для `10.30.10.0/24`.'
        },
        'vpn-hyp-3': {
          label: 'Асиметрична маршрутизація на ядрі HQ спрямовує `10.30.20.0/24` в Інтернет замість `tunnel.12`.',
          feedback:
            'Спростовано доказами етапу 2: трафік із `10.30.20.15` точно досягав PA-3260 і ініціював переговори IKEv2 Child SA (`TS_UNACCEPTABLE`).'
        }
      },
      stage4Remediation: {
        actions: {
          'vpn-act-safe': {
            label: 'Додати явні пари Proxy-ID на PAN-OS (`10.30.10.0/24 <-> 172.24.10.0/24` та `10.30.20.0/24 <-> 172.24.10.0/24`), що відповідають ACL ASA, ТА знизити MTU `tunnel.12` до `1400` із TCP MSS adjustment (`1350`).',
            feedback:
              'Коректне детерміноване виправлення: узгоджує Phase 2 Traffic Selectors із policy-based ASA (до міграції обох сторін на VTI) і втримує розмір TCP-сегментів нижче ліміту інкапсуляції ESP+NAT-T.'
          },
          'vpn-act-revert-ikev1': {
            label: 'Повернути весь партнерський тунель на IKEv1 3DES/SHA1, щоб уникнути суворих селекторів IKEv2.',
            feedback:
              'Порушення політик безпеки й обмежень: повертає застарілу криптографію IKEv1/3DES і все одно не усуває фрагментацію при MTU 1500 на `tunnel.12`.'
          },
          'vpn-act-ignore-df-global': {
            label: 'Глобально вимкнути обробку DF-біта на зовнішньому інтерфейсі PA-3260 без додавання Proxy-ID.',
            feedback:
              'Неповно й ризиковано: залишає `10.30.20.0/24` неробочою (`TS_UNACCEPTABLE`) і змушує фрагментувати зовнішні пакети на всіх сторонніх тунелях.'
          }
        },
        preconditions: [
          'Підтвердити точні підмережі crypto-map ACL на стороні Cisco ASA партнера (`10.30.10.0/24`, `10.30.20.0/24` <-> `172.24.10.0/24`).',
          'Експортувати іменований знімок PAN-OS (`save config to pre-vpn-proxyid-mtu.xml`).',
          'Переконатися, що `tcp-mss-adjustment` обмежено лише зоною/інтерфейсами `VPN-Partner`, без впливу на LAN.'
        ],
        riskWarning:
          'Додавання Proxy-ID до активного IPsec-тунелю PAN-OS спричиняє коротке переузгодження Phase 2 Child SA (~1-2 секунди) на `tun-partner-asa`; виконуйте у погоджене з партнером вікно.',
        preventionSummary:
          'Стандартизувати route-based VTI під час інтеграцій із Cisco ASA 9.7+/FTD, задавати `MTU 1400 + TCP MSS 1350` у всіх шаблонах тунелів і включати DF-пінг великим пакетом та перевірку всіх підмереж у приймальне тестування VPN.'
      }
    },
    {
      title: 'Niezgodność Proxy-ID oraz czarna dziura MSS/PMTUD w IKEv2 IPsec (PAN-OS <-> Cisco ASA)',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po migracji partnerskiego VPN z IKEv1 na IKEv2 między HQ PA-3260 a Cisco ASA partnera małe pingi ICMP (56 B) z Corp VLAN 10 (10.30.10.0/24) do ERP partnera (172.24.10.50) działają, ale połączenia HTTPS/API z 10.30.10.0/24 zawieszają się po TLS ClientHello, a Finance VLAN 20 (10.30.20.0/24) nie ma żadnej łączności z 172.24.10.50.',
        reportedTopology:
          'Podsieci HQ (10.30.10.0/24 i 10.30.20.0/24) -> PA-3260 (`tunnel.12`, zewn. 198.51.100.10) ==[IKEv2 IPsec przez ISP]==> Cisco ASA partnera (Outside 203.0.113.20, Policy Crypto-Map) -> ERP partnera (172.24.10.0/24).',
        initialConstraints:
          'Nie wolno wracać do przestarzałego IKEv1 3DES/SHA1. Nie zakłócać innych aktywnych tuneli IPsec na interfejsie ethernet1/1.'
      },
      stage2Probes: {
        'vpn-probe-sa-proxyid': {
          label: 'Sprawdź stany IKEv2 / IPsec SA oraz selektory ruchu (Proxy-ID) na PAN-OS i ASA',
          analysis:
            'Trafienie wysokosygnałowe: PAN-OS skonfigurowano z domyślnym route-based wildcard Proxy-ID (`0.0.0.0/0`), podczas gdy Cisco ASA partnera używa policy-based crypto-map i zawęziła pierwsze Child SA do `10.30.10.0/24`, odrzucając `10.30.20.0/24` błędem `TS_UNACCEPTABLE` z powodu braku jawnych wpisów Proxy-ID na PAN-OS.'
        },
        'vpn-probe-mtu-mss': {
          label: 'Przetestuj Path MTU z bitem DF przez tunnel.12 i sprawdź MTU / TCP MSS',
          analysis:
            'Trafienie wysokosygnałowe: `tunnel.12` nadal ma MTU `1500` bez przycinania TCP MSS! Narzut IKEv2 AES-GCM/UDP-4500 NAT-T (~62-76 B) na ramkach 1460B MSS TLS ClientHello przekracza 1500B, a blokowanie ICMP Frag Needed po drodze tworzy czarną dziurę PMTUD dla HTTPS przy działających krótkich pingach.'
        },
        'vpn-probe-psk-rekey': {
          label: 'Zmień klucz PSK IKEv2 i wyczyść sesję IKE SA bramy',
          analysis:
            'Nieprzydatna sonda (+9 min MTTR): faza 1 IKEv2 była już sprawna (`Established`); czyszczenie bramy niepotrzebnie zrywa bieżący ruch bez naprawy selektorów fazy 2 i MTU/MSS.'
        },
        'vpn-probe-nat-exempt': {
          label: 'Zweryfikuj dopasowanie App-ID ssl/web-browsing w Security Policy',
          analysis:
            'Nieprzydatna sonda (+7 min MTTR): polityka bezpieczeństwa już przepuszcza TCP/443; pakiety giną przez czarną dziurę MTU enkapsulacji IPsec oraz odrzucenie selektora fazy 2.'
        }
      },
      stage3Hypotheses: {
        'vpn-hyp-1': {
          label: 'Wildcard Proxy-ID (`0.0.0.0/0`) w PAN-OS powoduje `TS_UNACCEPTABLE` na ASA dla `10.30.20.0/24`, a MTU 1500 na `tunnel.12` bez przycinania TCP MSS (`1350-1360`) tworzy czarną dziurę dla pakietów TLS ClientHello.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `TS_UNACCEPTABLE` blokuje Child SA dla `10.30.20.0/24`, a 100% strat przy `df yes size 1400` i MTU 1500 dowodzi czarnej dziury ESP MTU / PMTUD dla `10.30.10.0/24`.'
        },
        'vpn-hyp-2': {
          label: 'Zapora dostawcy ISP partnera blokuje ruch UDP/4500 NAT-Traversal między HQ a partnerem.',
          feedback:
            'Obalone dowodami z etapu 2: IKEv2 SA ma status Established, a pakiety 56-bajtowe i 1280-bajtowe bez problemu przechodzą przez Child SA dla `10.30.10.0/24`.'
        },
        'vpn-hyp-3': {
          label: 'Asymetryczny routing w rdzeniu HQ kieruje `10.30.20.0/24` w stronę Internetu zamiast `tunnel.12`.',
          feedback:
            'Obalone dowodami z etapu 2: ruch z `10.30.20.15` dotarł bezpośrednio do PA-3260 i wywołał negocjację IKEv2 Child SA (`TS_UNACCEPTABLE`).'
        }
      },
      stage4Remediation: {
        actions: {
          'vpn-act-safe': {
            label: 'Skonfiguruj jawne pary Proxy-ID na PAN-OS (`10.30.10.0/24 <-> 172.24.10.0/24` i `10.30.20.0/24 <-> 172.24.10.0/24`) zgodne z ACL ASA ORAZ obniż MTU `tunnel.12` do `1400` z korektą TCP MSS (`1350`).',
            feedback:
              'Poprawne deterministyczne rozwiązanie: dopasowuje selektory fazy 2 do policy-based ASA (do czasu migracji obu stron na VTI) i utrzymuje segmenty TCP bezpiecznie poniżej limitu enkapsulacji ESP+NAT-T.'
          },
          'vpn-act-revert-ikev1': {
            label: 'Cofnij cały tunel partnerski do IKEv1 3DES/SHA1, aby ominąć rygorystyczne selektory IKEv2.',
            feedback:
              'Naruszenie polityki bezpieczeństwa i ograniczeń: przywraca przestarzałą kryptografię IKEv1/3DES i nadal nie naprawia fragmentacji MTU 1500 na `tunnel.12`.'
          },
          'vpn-act-ignore-df-global': {
            label: 'Wyłącz globalnie obsługę bitu DF na zewnętrznym interfejsie PA-3260 bez dodawania Proxy-ID.',
            feedback:
              'Niepełne i ryzykowne: pozostawia `10.30.20.0/24` z błędem `TS_UNACCEPTABLE` i wymusza fragmentację zewnętrznych pakietów IP dla wszystkich pozostałych tuneli.'
          }
        },
        preconditions: [
          'Potwierdź dokładne podsieci ACL crypto-map po stronie Cisco ASA partnera (`10.30.10.0/24`, `10.30.20.0/24` <-> `172.24.10.0/24`).',
          'Wyeksportuj nazwany snapshot konfiguracji PAN-OS (`save config to pre-vpn-proxyid-mtu.xml`).',
          'Zweryfikuj, że `tcp-mss-adjustment` jest przypisane wyłącznie do strefy/interfejsów `VPN-Partner`, bez wpływu na ruch LAN.'
        ],
        riskWarning:
          'Dodanie Proxy-ID do działającego tunelu IPsec na PAN-OS powoduje krótką renegocjację Child SA fazy 2 (~1–2 sekundy) na `tun-partner-asa`; wprowadź zmianę w oknie uzgodnionym z NOC partnera.',
        preventionSummary:
          'Standaryzuj route-based VTI przy połączeniach z Cisco ASA 9.7+/FTD, wymuszaj `MTU 1400 + TCP MSS 1350` w szablonach tuneli IPsec oraz wymagaj dużego pingu z bitem DF i testu każdej podsieci przy odbiorze VPN.'
      }
    }
  );

  // 8. aruba-wireless-roaming-80211r
  reg(
    'aruba-wireless-roaming-80211r',
    {
      title: 'Проблема "липких" клієнтів і таймаут деривації ключів 802.11r FT в Aruba AOS-10',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Працівники складу зі сканерами Zebra Android на SSID `WH-Corp` (802.1X WPA2-Enterprise) фіксують 6–8-секундні зависання WMS-терміналів під час переходу між проходами. Сканери тримаються за віддалену AP-WH-01 аж до -85 dBm, після чого обриваються й проходять повне повторне підключення.',
        reportedTopology:
          'Сканери Zebra (5 GHz 802.11ax/ac) -> Кластер Aruba AP-635 (AOS-10.6 під керуванням Aruba Central, Bridge/Mixed Tunnel Mode) -> Aruba CX 6300M -> Кластер ClearPass 6.11 RADIUS (ЦОД).',
        initialConstraints:
          'Заборонено переводити `WH-Corp` на Open або статичний PSK SSID. Потрібно забезпечити безперервну роботу сканерів упродовж зміни.'
      },
      stage2Probes: {
        'wlan-probe-auth-trace': {
          label: 'Перевірити auth-trace-buf і події роумінгу на AP AOS-10 для MAC сканера',
          analysis:
            'Високосигнальна знахідка: сканери чекають до `-85 dBm` перед роумінгом, потім запускають `802.11r FT-over-DS`, що завершується таймаутом обміну ключами `R0KH/R1KH` (заблокована між-AP UDP-доставка ключів або помилка драйвера Zebra), провокуючи повільний 5.4-секундний відкат на повний EAP-TLS через WAN!'
        },
        'wlan-probe-rf-wlan-profile': {
          label: 'Перевірити прапорці 802.11r/k/v у SSID, базові швидкості й потужність AP ARM',
          analysis:
            'Високосигнальна знахідка: надмірна потужність передавача (`21-24 dBm`) і низька базова швидкість `6 Mbps` роздувають комірки з 90% перекриттям, через що сканери тримаються AP-WH-01 до `-85 dBm`. При вимкнених `802.11k/v` та `OKC` і несправному `FT-over-DS` кожен роумінг викликає обрив.'
        },
        'wlan-probe-dhcp-lease': {
          label: 'Скоротити тривалість оренди DHCP у VLAN 45 з 8 годин до 10 хвилин',
          analysis:
            'Марна проба (+8 хв MTTR): під час роумінгу між точками доступу в одному SSID/VLAN клієнти зберігають свою IP-адресу; скорочення DHCP-оренди додає зайвого трафіку оновлення без впливу на RF або ключі 802.11r.'
        },
        'wlan-probe-reboot-aps': {
          label: 'Одночасно перезавантажити всі точки доступу AP-635 на складі',
          analysis:
            'Марна проба (+12 хв MTTR): масове перезавантаження паралізує роботу всього складу та відновлює ту саму потужність 24 dBm і збійний профіль FT-over-DS.'
        }
      },
      stage3Hypotheses: {
        'wlan-hyp-1': {
          label: 'Надмірна потужність Tx (21-24 dBm) і базова швидкість 6 Mbps утримують клієнтів до -85 dBm, а збій обміну R0KH/R1KH у 802.11r FT-over-DS (за вимкнених 802.11k/v/OKC) змушує щоразу робити повний EAP-TLS через WAN за 5.4с.',
          feedback:
            'Підтверджено доказами етапу 2: `auth-trace-buf` фіксує `RSSI -85 dBm`, `ft-auth-timeout` і `5,420 ms` fallback, а `rf-summary` підтверджує 21-24 dBm та вимкнені `802.11k/v/OKC`.'
        },
        'wlan-hyp-2': {
          label: 'Перевантаження CPU сервера ClearPass RADIUS спричинило втрату первинних пакетів 802.1X.',
          feedback:
            'Спростовано доказами етапу 2: ClearPass стабільно обробив повний відкат EAP-TLS; збій виникав саме під час `ft-over-ds-req` обміну `R0KH/R1KH` до відкату.'
        },
        'wlan-hyp-3': {
          label: 'Брак бюджету PoE+ на комутаторах Aruba CX періодично вимикав радіомодулі 5 GHz.',
          feedback:
            'Спростовано доказами етапу 2: точки доступу безперервно працювали в ефірі на повній потужності 24 dBm без скидань радіо.'
        }
      },
      stage4Remediation: {
        actions: {
          'wlan-act-safe': {
            label: 'Нормалізувати потужність 5 GHz ARM (`9-15 dBm` / `12-17 dBm`), підняти базові швидкості до `12/24 Mbps`, увімкнути `802.11k` + `802.11v` + `OKC` + `ClientMatch` і перевести `802.11r` в `FT-over-Air` (або перевірити L2/L3 R0KH/R1KH) спочатку на пілотній зоні.',
            feedback:
              'Коректне детерміноване виправлення: коректні межі комірок стимулюють роумінг на `-67/-70 dBm`, 802.11k/v передають сканерам списки сусідів, а FT-over-Air + OKC прибирають багатосекундні таймаути ключів.'
          },
          'wlan-act-deauth-kick': {
            label: 'Увімкнути жорстке скидання клієнтів deauth при `-72 dBm` без виправлення FT чи потужності Tx.',
            feedback:
              'Деструктивний антипатерн: примусові deauth-кадри при радіусі клітинки 24 dBm провокують пінг-понг розриви й падіння TCP-сесій WMS.'
          },
          'wlan-act-open-ssid': {
            label: 'Вимкнути WPA2-Enterprise 802.1X і перевести сканери Zebra на відкритий SSID із MAC-фільтрацією.',
            feedback:
              'Порушує обмеження безпеки: прибирає шифрування в ефірі та взаємну автентифікацію за сертифікатами.'
          }
        },
        preconditions: [
          'Експортувати резервну копію профілів `WH-Corp` WLAN та RF в Aruba Central.',
          'Перевірити матрицю сумісності прошивки сканерів Zebra для `802.11r FT-over-Air`, `802.11k`, `802.11v` та `OKC`.',
          'Переконатися, що ACL керівного VLAN дозволяють обмін мобільності/ключів AOS-10 між точками доступу/шлюзами.'
        ],
        riskWarning:
          'Зміна режиму `802.11r` (`FT-over-DS` -> `FT-over-Air` або OKC) короткочасно переініціалізує BSSID на пілотних AP (~2-3с обриву); проводьте пілот на одному проході складу під час зміни черги.',
        preventionSummary:
          'Проводити активну прогулянкову валідацію роумінгу в Ekahau (контролюючи перекриття `-67 dBm` та перехід FT/OKC `<50 мс`) і закріпити `802.11k/v` + обмежені діапазони ARM у стандартних шаблонах Aruba Central.'
      }
    },
    {
      title: 'Problem lepkich klientów (sticky roaming) i timeout derywacji kluczy 802.11r FT w Aruba AOS-10',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Operatorzy magazynu ze skanerami kodów Zebra Android w sieci `WH-Corp` (802.1X WPA2-Enterprise) doświadczają 6–8-sekundowych zacięć terminali WMS przy przechodzeniu między alejkami. Skanery trzymają się odległego AP-WH-01 aż do poziomu -85 dBm, po czym zrywają połączenie i wykonują pełne ponowne łączenie.',
        reportedTopology:
          'Skanery Zebra (5 GHz 802.11ax/ac) -> Klaster Aruba AP-635 (AOS-10.6 z Aruba Central, tryb Bridge/Mixed Tunnel) -> Aruba CX 6300M -> Klaster ClearPass 6.11 RADIUS (DC).',
        initialConstraints:
          'Nie wolno degradować `WH-Corp` do otwartego SSID ani statycznego klucza PSK. Należy utrzymać ciągłość pracy skanerów podczas zmian magazynowych.'
      },
      stage2Probes: {
        'wlan-probe-auth-trace': {
          label: 'Sprawdź auth-trace-buf i zdarzenia roamingu na AP AOS-10 dla MAC skanera',
          analysis:
            'Trafienie wysokosygnałowe: skanery czekają z roamingiem aż do `-85 dBm`, po czym próbują `802.11r FT-over-DS`, które przekracza czas wymiany kluczy `R0KH/R1KH` (zablokowana dystrybucja UDP między AP lub błąd sterownika Zebra), wymuszając powolny 5,4-sekundowy powrót do pełnego EAP-TLS przez WAN!'
        },
        'wlan-probe-rf-wlan-profile': {
          label: 'Zweryfikuj flagi 802.11r/k/v w SSID, prędkości bazowe i moc ARM punktów AP',
          analysis:
            'Trafienie wysokosygnałowe: maksymalna moc nadawania (`21-24 dBm`) i niska prędkość bazowa `6 Mbps` tworzą przerośnięte komórki z 90% nakładaniem, utrzymując skanery na AP-WH-01 do `-85 dBm`. Przy wyłączonych `802.11k/v` i `OKC` oraz niedziałającym `FT-over-DS` każdy roaming powoduje wielosekundową przerwę.'
        },
        'wlan-probe-dhcp-lease': {
          label: 'Skróć czas dzierżawy DHCP w VLAN 45 z 8 godzin do 10 minut',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): klienci wędrujący między AP w tym samym SSID/VLAN zachowują ten sam adres IP; skracanie dzierżawy DHCP zwiększa jedynie ruch odnowień bez wpływu na RF i wymianę kluczy 802.11r.'
        },
        'wlan-probe-reboot-aps': {
          label: 'Zrestartuj równocześnie wszystkie AP-635 w klastrze magazynowym',
          analysis:
            'Nieprzydatna sonda (+12 min MTTR): masowy restart AP przerywa pracę kompletacji w całym magazynie i po uruchomieniu przywraca dokładnie tę samą moc 24 dBm oraz błędny profil FT-over-DS.'
        }
      },
      stage3Hypotheses: {
        'wlan-hyp-1': {
          label: 'Zbyt duża moc nadawania (21-24 dBm) i bazowe 6 Mbps powodują klejenie do -85 dBm, a awaria wymiany R0KH/R1KH w 802.11r FT-over-DS (przy wyłączonych 802.11k/v/OKC) wymusza każdorazowo 5,4-sekundowe pełne EAP-TLS przez WAN.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `auth-trace-buf` wykazuje `RSSI -85 dBm`, `ft-auth-timeout` i fallback `5,420 ms`, a `rf-summary` potwierdza moc 21-24 dBm oraz wyłączone `802.11k/v/OKC`.'
        },
        'wlan-hyp-2': {
          label: 'Wysycenie CPU serwera ClearPass RADIUS odrzuciło początkowe pakiety 802.1X.',
          feedback:
            'Obalone dowodami z etapu 2: ClearPass obsłużył pełny fallback EAP-TLS poprawnie; błąd występował na etapie żądania `ft-over-ds-req` R0KH/R1KH przed fallbackiem.'
        },
        'wlan-hyp-3': {
          label: 'Brak budżetu mocy PoE+ na uplinkach Aruba CX okresowo wyłączał radia 5 GHz.',
          feedback:
            'Obalone dowodami z etapu 2: punkty AP działały nieprzerwanie, nadając z pełną mocą 24 dBm bez zdarzeń resetu radia.'
        }
      },
      stage4Remediation: {
        actions: {
          'wlan-act-safe': {
            label: 'Skaluj moc 5 GHz ARM (`9-15 dBm` / `12-17 dBm`), podnieś minimalne prędkości bazowe do `12/24 Mbps`, włącz `802.11k` + `802.11v` + `OKC` + `ClientMatch` i przełącz `802.11r` na `FT-over-Air` (lub zapewnij łączność L2/L3 R0KH/R1KH) w pilotażowej strefie magazynu.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: właściwy rozmiar komórek zachęca do roamingu przy `-67/-70 dBm`, 802.11k/v dostarcza raporty sąsiadów, a FT-over-Air + OKC eliminuje wielosekundowe timeouty wymiany kluczy.'
          },
          'wlan-act-deauth-kick': {
            label: 'Ustaw agresywne rozłączanie klientów ramką deauth przy `-72 dBm` bez korekty FT i mocy Tx.',
            feedback:
              'Zakłócający antywzorzec: nagłe wyrzucanie klientów przy komórkach 24 dBm wywołuje efekt ping-ponga i zrywa sesje TCP systemu WMS.'
          },
          'wlan-act-open-ssid': {
            label: 'Wyłącz WPA2-Enterprise 802.1X i przenieś skanery Zebra na otwarty SSID z filtrowaniem MAC.',
            feedback:
              'Narusza ograniczenie bezpieczeństwa: usuwa szyfrowanie w warstwie radiowej oraz silne wzajemne uwierzytelnianie certyfikatami.'
          }
        },
        preconditions: [
          'Wyeksportuj kopię zapasową profili WLAN `WH-Corp` i RF z Aruba Central.',
          'Zweryfikuj kompatybilność firmware skanerów Zebra z `802.11r FT-over-Air`, `802.11k`, `802.11v` oraz `OKC`.',
          'Potwierdź, że listy ACL w VLAN-ie zarządzającym przepuszczają ruch wymiany kluczy/mobilności AOS-10 między punktami AP i bramami.'
        ],
        riskWarning:
          'Zmiana trybu `802.11r` (`FT-over-DS` -> `FT-over-Air` lub OKC) powoduje krótką reinicjalizację BSSID na pilotażowych AP (~2–3s rozłączenia); wdrażaj pilotaż w jednej alejce podczas przekazania zmiany.',
        preventionSummary:
          'Wykonuj powykonawczy pomiar spacerowy Ekahau (weryfikując nakładanie komórek `-67 dBm` i przejścia FT/OKC `<50 ms`) oraz wymuś `802.11k/v` z ograniczonymi widełkami mocy ARM w szablonach Aruba Central.'
      }
    }
  );

  // 9. cisco-ise-eaptls-coa-failover
  reg(
    'cisco-ise-eaptls-coa-failover',
    {
      title: 'Відмова Cisco ISE PSN Failover та RADIUS CoA Port Bounce під час оновлення EAP-TLS',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час планового патчингу основного Policy Service Node ISE-PSN-01 провідні клієнти на комутаторах Catalyst 9300 перейшли на ISE-PSN-02. Нові робочі станції отримують початковий `Quarantine-AuthZ`, проходять перевірку комплаєнсу, але залишаються в карантині назавжди; частина IP-телефонів також зазнала 30-секундних затримок при перезавантаженні ISE-PSN-01.',
        reportedTopology:
          'Клієнти -> комутатори доступу Catalyst 9300 (Loopback0 Mgmt: 10.20.4.15) -> кластер Cisco ISE 3.3 (ISE-PSN-01: 10.1.50.11 [на патчингу], ISE-PSN-02: 10.1.50.12 [активний]).',
        initialConstraints:
          'Не вимикати контроль 802.1X/MAB і не переводити порти в постійний `authentication open`. Залишати ISE-PSN-01 поза мережею до завершення патчингу безпеки.'
      },
      stage2Probes: {
        'ise-probe-switch-aaa': {
          label: 'Перевірити RADIUS dynamic-author, dead-criteria та статус серверів на Catalyst 9300',
          analysis:
            'Високосигнальна знахідка: хоча `10.1.50.12` (`ISE-PSN-02`) додано до auth/acct, його ВЗАГАЛІ НЕМАЄ в секції `aaa server radius dynamic-author`! Крім того, відсутні `dead-criteria` і `automate-tester`, через що комутатори чекали 30с на мертвому `ISE-PSN-01` при кожному вході.'
        },
        'ise-probe-coa-debug': {
          label: 'Перевірити ISE Live Logs на PSN-02 і лічильники CoA на комутаторі',
          analysis:
            'Високосигнальна знахідка: підтверджує, що Catalyst 9300 відкидає кожен CoA-пакет від `10.1.50.12` (`ISE-PSN-02`) з помилкою `COA_INVALID_CLIENT`, залишаючи комплаєнтні клієнти в `Quarantine-AuthZ`.'
        },
        'ise-probe-ad-join': {
          label: 'Перевірити підключення ISE-PSN-02 до домену Active Directory',
          analysis:
            'Марна проба (+9 хв MTTR): початковий EAP-TLS уже успішно проходить на ISE-PSN-02 й переводить клієнтів у `Quarantine-AuthZ`; доменна інтеграція не впливає на білий список CoA-клієнтів UDP/1700.'
        },
        'ise-probe-test-aaa': {
          label: 'Виконати статичну перевірку test aaa group radius',
          analysis:
            'Марна проба (+7 хв MTTR): `test aaa` перевіряє лише вихідні запити UDP/1812 від комутатора до PSN і ніяк не тестує вхідні CoA UDP/1700 від `10.1.50.12` назад до комутатора.'
        }
      },
      stage3Hypotheses: {
        'ise-hyp-1': {
          label: 'Секція `aaa server radius dynamic-author` на Catalyst 9300 не містить `ISE-PSN-02` (10.1.50.12), тому CoA відхиляються, а відсутність `dead-criteria`/`automate-tester` затримувала перемикання з мертвого `ISE-PSN-01`.',
          feedback:
            'Підтверджено доказами етапу 2: логи `COA_INVALID_CLIENT` доводять відсутність `10.1.50.12` у `dynamic-author`, а `show running-config` показує брак `dead-criteria` та `automate-tester`.'
        },
        'ise-hyp-2': {
          label: 'Вузол ISE PAN не зміг реплікувати політики posture на `ISE-PSN-02`.',
          feedback:
            'Спростовано доказами етапу 2: журнали Live Logs на `ISE-PSN-02` зафіксували оцінку posture й надсилання CoA-запиту на `10.20.4.15:1700`.'
        },
        'ise-hyp-3': {
          label: 'Синтаксична помилка в dACL `Corp-Full-Access` завадила комутатору розпарсити правило.',
          feedback:
            'Спростовано доказами етапу 2: комутатор відкинув сам CoA-пакет на етапі перевірки клієнта UDP/1700 (`COA_INVALID_CLIENT`) ще до передачі dACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'ise-act-safe': {
            label: 'Додати всі вторинні PSN (`10.1.50.12` тощо) з відповідними ключами до `aaa server radius dynamic-author`, увімкнути `dead-criteria time 5 tries 3` + `automate-tester` та звірити `ip radius source-interface Loopback0` із NAD в ISE.',
            feedback:
              'Коректне детерміноване виправлення: дозволяє `ISE-PSN-02` надсилати RFC 3576/5176 CoA на UDP/1700 і скорочує час виявлення відмови PSN із ~30с до <10с.'
          },
          'ise-act-open-auth': {
            label: 'Застосувати `authentication open` на всіх портах доступу під час патчингу ISE.',
            feedback:
              'Порушує обмеження безпеки: допускає неавторизовані пристрої у виробничі VLAN при будь-якому збої 802.1X.'
          },
          'ise-act-short-reauth': {
            label: 'Виставити `authentication timer reauthenticate 60` секунд глобально замість налаштування CoA.',
            feedback:
              'Ризик перевантаження: засипає єдиний працюючий `ISE-PSN-02` повними EAP-TLS сесіями кожні 60 секунд із тисяч портів.'
          }
        },
        preconditions: [
          'Зробити архівну копію конфігурації комутаторів (`copy running-config flash:pre-ise-coa-bak.cfg`).',
          'Переконатися в точному CoA-порті (`1700` Cisco типово або `3799` RFC 5176) у налаштуваннях NAD в ISE.',
          'Перевірити, що `Loopback0` `10.20.4.15` збігається з IP NAD у Cisco ISE та проходить крізь control-plane ACL.'
        ],
        riskWarning:
          'Налаштуйте для тестового користувача `automate-tester` окреме тихе правило в ISE, щоб регулярні health-проби не засмічували журнали Live Logs хибними тривогами `Authentication Failed`.',
        preventionSummary:
          'Впровадити IaC-перевірку відповідності, щоб кожен комутатор містив 100% вузлів ISE PSN у `aaa group server radius` і `aaa server radius dynamic-author`, та виконувати контрольний тест перемикання перед кожним обслуговуванням PSN.'
      }
    },
    {
      title: 'Awaria failover Cisco ISE PSN i RADIUS CoA Port Bounce podczas odnawiania EAP-TLS',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas planowanego łatania podstawowego węzła ISE-PSN-01 stacje na przełącznikach Catalyst 9300 przełączyły uwierzytelnianie na ISE-PSN-02. Nowe komputery trafiają do `Quarantine-AuthZ`, przechodzą kontrolę zgodności, lecz pozostają w kwarantannie bezterminowo; część telefonów IP zanotowała też 30-sekundowe przerwy przy restarcie ISE-PSN-01.',
        reportedTopology:
          'Urządzenia -> przełączniki dostępowe Catalyst 9300 (Loopback0 Mgmt: 10.20.4.15) -> klaster Cisco ISE 3.3 (ISE-PSN-01: 10.1.50.11 [w trakcie łatania], ISE-PSN-02: 10.1.50.12 [aktywny]).',
        initialConstraints:
          'Nie wyłączać egzekwowania 802.1X/MAB ani nie ustawiać trwałego `authentication open`. Pozostawić ISE-PSN-01 wyłączony do zakończenia aktualizacji bezpieczeństwa.'
      },
      stage2Probes: {
        'ise-probe-switch-aaa': {
          label: 'Sprawdź konfigurację RADIUS dynamic-author, dead-criteria i status serwerów na Catalyst 9300',
          analysis:
            'Trafienie wysokosygnałowe: chociaż `10.1.50.12` (`ISE-PSN-02`) jest wpisany do auth/acct, POMINIĘTO go całkowicie w sekcji `aaa server radius dynamic-author`! Brak też `dead-criteria` i `automate-tester`, co powodowało 30-sekundowe przestoje na martwym `ISE-PSN-01` przed przełączeniem.'
        },
        'ise-probe-coa-debug': {
          label: 'Zweryfikuj ISE Live Logs na PSN-02 i liczniki CoA na przełączniku',
          analysis:
            'Trafienie wysokosygnałowe: potwierdza, że Catalyst 9300 odrzuca każdy pakiet CoA z `10.1.50.12` (`ISE-PSN-02`) komunikatem `COA_INVALID_CLIENT`, blokując zgodne urządzenia w `Quarantine-AuthZ`.'
        },
        'ise-probe-ad-join': {
          label: 'Sprawdź status połączenia ISE-PSN-02 z domeną Active Directory',
          analysis:
            'Nieprzydatna sonda (+9 min MTTR): początkowe EAP-TLS przechodzi już pomyślnie przez ISE-PSN-02 i nadaje `Quarantine-AuthZ`; łączność AD nie wpływa na listę zaufanych nadawców CoA UDP/1700.'
        },
        'ise-probe-test-aaa': {
          label: 'Uruchom statyczny test test aaa group radius',
          analysis:
            'Nieprzydatna sonda (+7 min MTTR): `test aaa` bada tylko wychodzące zapytania UDP/1812 z przełącznika do PSN, nie sprawdzając przychodzących pakietów CoA UDP/1700 z `10.1.50.12`.'
        }
      },
      stage3Hypotheses: {
        'ise-hyp-1': {
          label: 'W sekcji `aaa server radius dynamic-author` na Catalyst 9300 brakuje `ISE-PSN-02` (10.1.50.12), co powoduje odrzucanie CoA, a brak `dead-criteria`/`automate-tester` opóźnił failover z niedostępnego `ISE-PSN-01`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: logi `COA_INVALID_CLIENT` dowodzą braku `10.1.50.12` w `dynamic-author`, a `show running-config` potwierdza brak `dead-criteria` i `automate-tester`.'
        },
        'ise-hyp-2': {
          label: 'Węzeł ISE PAN nie zreplikował polityk posture do `ISE-PSN-02`.',
          feedback:
            'Obalone dowodami z etapu 2: Live Logs na `ISE-PSN-02` bezpośrednio oceniły posture i wysłały żądanie CoA do `10.20.4.15:1700`.'
        },
        'ise-hyp-3': {
          label: 'Błąd składni listy dACL `Corp-Full-Access` uniemożliwił przełącznikowi jej analizę.',
          feedback:
            'Obalone dowodami z etapu 2: przełącznik odrzucił sam pakiet CoA już na autoryzacji klienta UDP/1700 (`COA_INVALID_CLIENT`) przed zastosowaniem jakiegokolwiek profilu autoryzacji lub dACL.'
        }
      },
      stage4Remediation: {
        actions: {
          'ise-act-safe': {
            label: 'Dodaj wszystkie zapasowe PSN (`10.1.50.12` itd.) z pasującym kluczem w `aaa server radius dynamic-author`, włącz `dead-criteria time 5 tries 3` + `automate-tester` i potwierdź zgodność `ip radius source-interface Loopback0` z definicją NAD w ISE.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: autoryzuje `ISE-PSN-02` do wysyłania RFC 3576/5176 CoA na UDP/1700 i skraca czas wykrycia niedostępności PSN z ~30s do poniżej 10s.'
          },
          'ise-act-open-auth': {
            label: 'Włącz `authentication open` globalnie na portach dostępowych podczas aktualizacji ISE.',
            feedback:
              'Narusza ograniczenie bezpieczeństwa: wpuszcza nieautoryzowane urządzenia do produkcyjnych sieci VLAN przy każdym błędzie 802.1X.'
          },
          'ise-act-short-reauth': {
            label: 'Skonfiguruj globalnie `authentication timer reauthenticate 60` zamiast naprawy CoA.',
            feedback:
              'Zagrożenie skalowalności: zalewa ocalały węzeł `ISE-PSN-02` pełnymi sesjami EAP-TLS co 60 sekund z tysięcy portów.'
          }
        },
        preconditions: [
          'Zarchiwizuj konfigurację przełącznika (`copy running-config flash:pre-ise-coa-bak.cfg`).',
          'Potwierdź dokładny port CoA (`1700` domyślnie w Cisco lub `3799` RFC 5176) w ustawieniach NAD w ISE.',
          'Zweryfikuj, że `Loopback0` `10.20.4.15` zgadza się z adresem NAD w Cisco ISE i przechodzi przez ACL płaszczyzny sterowania.'
        ],
        riskWarning:
          'Dopasuj konto sondy `automate-tester` do dedykowanej reguły testowej w ISE, aby okresowe testy żywotności nie zaśmiecały Live Logs fałszywymi alarmami `Authentication Failed`.',
        preventionSummary:
          'Egzekwuj w testach zgodności IaC obecność 100% węzłów ISE PSN zarówno w `aaa group server radius`, jak i w `aaa server radius dynamic-author`, oraz przeprowadzaj test kanarkowy failover przed każdym oknem łatania PSN.'
      }
    }
  );

  // 10. bgp-aspath-localpref-leak
  reg(
    'bgp-aspath-localpref-leak',
    {
      title: 'Аварія через витік маршрутів і Local-Preference / AS-Path у Dual-Homed BGP',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Через кілька хвилин після зміни політик BGP на BR-02 увесь вихідний трафік підприємства пішов із 10G каналу ISP-Primary (BR-01) на 1G резервний канал ISP-Backup (BR-02), спричинивши 35% втрат пакетів. Водночас NOC ISP-Backup повідомив про сильний транзитний трафік від AS 65100.',
        reportedTopology:
          'Корпоративна AS 65010 (PI-префікс: 198.51.100.0/24) -> BR-01 (10G eBGP -> ISP-Primary AS 65100) та BR-02 (1G eBGP -> ISP-Backup AS 65200, Peer: 203.0.113.2); між BR-01 і BR-02 піднято iBGP.',
        initialConstraints:
          'Не демонтувати постійно резервування ISP-Backup. Уникати розриву внутрішніх iBGP-сесій і зайвого флапінгу маршрутів на BR-01.'
      },
      stage2Probes: {
        'bgp-probe-route-map': {
          label: 'Перевірити прийняті/анонсовані маршрути BGP та вхідні/вихідні route-map на BR-02',
          analysis:
            'Високосигнальна знахідка: два критичні дефекти політик на `BR-02`: (1) `ISP-BACKUP-IN` задає `local-preference 250` (вище за `150` на `BR-01`), перетягуючи 100% вихідного трафіку на 1G лінк; (2) `ISP-BACKUP-OUT` не має фільтра, витікаючи префіксами `AS 65100` до `AS 65200` (небажаний транзит!).'
        },
        'bgp-probe-bestpath': {
          label: 'Перевірити вибір найкращого шляху BGP на BR-01 і в iBGP-ядрі',
          analysis:
            'Високосигнальна знахідка: доводить, що 10G eBGP-сесія `BR-01` до `ISP-Primary` повністю здорова, однак сам `BR-01` обирає шлях через `BR-02` по iBGP виключно через `LocalPref 250 > 150`.'
        },
        'bgp-probe-ospf-metric': {
          label: 'Підвищити метрику OSPF на транзитному лінку ядра до BR-02',
          analysis:
            'Марна проба (+8 хв MTTR): BGP оцінює `Local-Preference` (крок 2) набагато раніше, ніж IGP-метрику до next-hop (крок 8). Зміна OSPF не перебʼє `LocalPref 250`.'
        },
        'bgp-probe-qos-shape': {
          label: 'Застосувати жорсткий вихідний QoS policer на 1G WAN-інтерфейсі BR-02',
          analysis:
            'Марна проба (+10 хв MTTR): обмеження швидкості перевантаженого 1G каналу не поверне трафік на 10G основний канал і не зупинить витік маршрутів до AS 65200.'
        }
      },
      stage3Hypotheses: {
        'bgp-hyp-1': {
          label: 'Політика `ISP-BACKUP-IN` на BR-02 призначає `local-preference 250` (перебиваючи `150` на BR-01), а порожній фільтр `ISP-BACKUP-OUT` зливає префікси `AS 65100` в `AS 65200`, створюючи неавторизований транзит.',
          feedback:
            'Підтверджено доказами етапу 2: `advertised-routes` показує експорт префіксів `65100` до `203.0.113.2`, а `show ip bgp 8.8.8.0/24` на BR-01 підтверджує домінування `LocalPref 250` над `150`.'
        },
        'bgp-hyp-2': {
          label: 'Фізичний 10G лінк ISP-Primary на BR-01 упав і відкликав усі маршрути BGP.',
          feedback:
            'Спростовано доказами етапу 2: `BR-01# show ip bgp 8.8.8.0/24` підтверджує наявність валідного зовнішнього шляху `65100` із `LocalPref 150`.'
        },
        'bgp-hyp-3': {
          label: 'На BR-01 відсутня опція `next-hop-self` в iBGP.',
          feedback:
            'Спростовано доказами етапу 2: `BR-01` чітко бачить доступний next-hop (`10.255.0.2`), і весь трафік активно йде через `BR-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'bgp-act-safe': {
            label: 'Привʼязати суворий вихідний `prefix-list OWN-PI-PREFIX` + `as-path access-list` (`^$`) до `ISP-BACKUP-OUT`, виставити в `ISP-BACKUP-IN` `local-preference 80` (плюс AS-Path prepend на вихід) і виконати `clear ip bgp 203.0.113.2 soft`.',
            feedback:
              'Коректне детерміноване виправлення: миттєво зупиняє витік маршрутів через soft Route Refresh, повертає вихідний трафік на 10G BR-01 (`LocalPref 150 > 80`) і зберігає резервування 1G.'
          },
          'bgp-act-hard-clear-all': {
            label: 'Виконати `clear ip bgp *` на BR-01 і BR-02 перед виправленням route-map.',
            feedback:
              'Множник аварії: обриває всі здорові eBGP та iBGP сесії глобально без виправлення політики, через що маршрути знову сходяться в той самий витік.'
          },
          'bgp-act-remove-peer': {
            label: 'Повністю видалити сусіда BGP `neighbor 203.0.113.2`.',
            feedback:
              'Порушує вимогу відмовостійкості: знищує dual-homed резервування WAN, хоча коректний фільтр зберігає резервний канал.'
          }
        },
        preconditions: [
          'Зберегти поточну конфігурацію `BR-02` (`copy running-config flash:pre-bgp-fix.cfg`).',
          'Підтвердити точний власний PI-префікс (`198.51.100.0/24`) і переконатися в стабільності `ISP-Primary` на `BR-01`.',
          'Переконатися в підтримці Route Refresh / `soft-reconfiguration inbound` для `203.0.113.2`.'
        ],
        riskWarning:
          'Ніколи не запускайте жорсткий `clear ip bgp` без `soft` у продакшні без крайньої потреби; завжди спершу застосуйте виправлений `prefix-list` і `as-path` фільтр, і лише потім запускайте `clear ip bgp 203.0.113.2 soft`.',
        preventionSummary:
          'Впровадити ліміти `maximum-prefix`, суворі вихідні фільтри `^$` AS-Path + власний `prefix-list` на всіх eBGP-шаблонах, RPKI ROA та перевірку політик BGP у Batfish перед комітом.'
      }
    },
    {
      title: 'Awaria wycieku tras i Local-Preference / AS-Path w Dual-Homed BGP',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Kilka minut po zmianie polityki BGP na routerze BR-02 cały ruch wychodzący przedsiębiorstwa uciekł z łącza 10G ISP-Primary (BR-01) na zapasowe łącze 1G ISP-Backup (BR-02), powodując 35% strat pakietów. Jednocześnie NOC ISP-Backup zgłosił duży ruch tranzytowy pochodzący z AS 65100.',
        reportedTopology:
          'AS przedsiębiorstwa 65010 (Prefiks PI: 198.51.100.0/24) -> BR-01 (10G eBGP -> ISP-Primary AS 65100) i BR-02 (1G eBGP -> ISP-Backup AS 65200, Peer: 203.0.113.2); pełna siatka iBGP między BR-01 i BR-02.',
        initialConstraints:
          'Nie wyłączać trwale redundancji ISP-Backup. Unikać zrywania wewnętrznych sesji iBGP oraz zbędnego flapowania tras na BR-01.'
      },
      stage2Probes: {
        'bgp-probe-route-map': {
          label: 'Sprawdź trasy odbierane/rozgłaszane BGP oraz route-mapy wejścia/wyjścia na BR-02',
          analysis:
            'Trafienie wysokosygnałowe: dwa krytyczne błędy polityk na `BR-02`: (1) `ISP-BACKUP-IN` ustawia `local-preference 250` (wyżej niż `150` na `BR-01`), przeciągając 100% ruchu na łącze 1G; (2) `ISP-BACKUP-OUT` nie ma żadnego filtra, wyciekając prefiksy `AS 65100` do `AS 65200` (niezamierzony tranzyt!).'
        },
        'bgp-probe-bestpath': {
          label: 'Zweryfikuj wybór najlepszej ścieżki BGP na BR-01 i w rdzeniu iBGP',
          analysis:
            'Trafienie wysokosygnałowe: dowodzi, że sesja 10G eBGP na `BR-01` do `ISP-Primary` jest w pełni sprawna, a sam `BR-01` wybiera `BR-02` po iBGP wyłącznie przez `LocalPref 250 > 150`.'
        },
        'bgp-probe-ospf-metric': {
          label: 'Zwiększ koszt OSPF na łączu tranzytowym rdzenia do BR-02',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): BGP porównuje `Local-Preference` (krok 2) znacznie przed metryką IGP do next-hopa (krok 8). Zmiana kosztów OSPF nie pokona `LocalPref 250`.'
        },
        'bgp-probe-qos-shape': {
          label: 'Nałóż restrykcyjny policer QoS na wychodzącym interfejsie 1G WAN w BR-02',
          analysis:
            'Nieprzydatna sonda (+10 min MTTR): ograniczanie pasma na przeciążonym łączu 1G nie przeniesie ruchu na łącze główne 10G ani nie zatrzyma wycieku tras do AS 65200.'
        }
      },
      stage3Hypotheses: {
        'bgp-hyp-1': {
          label: 'Polityka `ISP-BACKUP-IN` na BR-02 nadaje `local-preference 250` (przebijając `150` z BR-01), a pusty filtr `ISP-BACKUP-OUT` wycieka prefiksy `AS 65100` do `AS 65200`, tworząc niezamierzony tranzyt.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `advertised-routes` pokazuje eksport prefiksów `65100` do `203.0.113.2`, a `show ip bgp 8.8.8.0/24` na BR-01 potwierdza wygraną `LocalPref 250` nad `150`.'
        },
        'bgp-hyp-2': {
          label: 'Fizyczne łącze 10G ISP-Primary na BR-01 rozłączyło się i wycofało wszystkie prefiksy BGP.',
          feedback:
            'Obalone dowodami z etapu 2: `BR-01# show ip bgp 8.8.8.0/24` potwierdza obecność poprawnej ścieżki zewnętrznej `65100` z `LocalPref 150`.'
        },
        'bgp-hyp-3': {
          label: 'Brakuje opcji `next-hop-self` na sesji iBGP routera BR-01.',
          feedback:
            'Obalone dowodami z etapu 2: `BR-01` poprawnie rozwiązuje next-hop (`10.255.0.2`), a ruch płynnie kieruje się przez `BR-02`.'
        }
      },
      stage4Remediation: {
        actions: {
          'bgp-act-safe': {
            label: 'Podepnij ścisły wyjściowy `prefix-list OWN-PI-PREFIX` + `as-path access-list` (`^$`) pod `ISP-BACKUP-OUT`, ustaw w `ISP-BACKUP-IN` `local-preference 80` (oraz AS-Path prepend na wyjściu) i wykonaj `clear ip bgp 203.0.113.2 soft`.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: natychmiast zatrzymuje wyciek tras poprzez łagodne odświeżenie Route Refresh, wraca z ruchem wychodzącym na 10G BR-01 (`LocalPref 150 > 80`) i utrzymuje gotowość łącza zapasowego 1G.'
          },
          'bgp-act-hard-clear-all': {
            label: 'Uruchom `clear ip bgp *` na BR-01 oraz BR-02 przed poprawką route-map.',
            feedback:
              'Mnożnik awarii: zrywa wszystkie zdrowe sesje eBGP i iBGP globalnie bez zmiany błędnej polityki, przez co trasy odtwarzają ten sam wyciek.'
          },
          'bgp-act-remove-peer': {
            label: 'Usuń trwale sąsiedztwo BGP `neighbor 203.0.113.2`.',
            feedback:
              'Narusza wymaganie niezawodności: likwiduje dual-homed redundancję WAN, mimo że naprawa filtrów bezpiecznie przywraca łącze zapasowe.'
          }
        },
        preconditions: [
          'Zapisz bieżącą konfigurację `BR-02` (`copy running-config flash:pre-bgp-fix.cfg`).',
          'Potwierdź dokładny prefiks PI przedsiębiorstwa (`198.51.100.0/24`) oraz stabilność `ISP-Primary` na `BR-01`.',
          'Zweryfikuj obsługę Route Refresh / `soft-reconfiguration inbound` dla sąsiada `203.0.113.2`.'
        ],
        riskWarning:
          'Nigdy nie wykonuj twardego `clear ip bgp` bez `soft` na produkcji, jeśli działa Route Refresh; zawsze najpierw wdróż poprawiony `prefix-list` oraz filtr `as-path`, a dopiero potem uruchom `clear ip bgp 203.0.113.2 soft`.',
        preventionSummary:
          'Egzekwuj limity `maximum-prefix`, ścisłe filtry eksportu `^$` AS-Path + własny `prefix-list` w każdym szablonie eBGP, wpisy RPKI ROA oraz symulację polityk BGP w Batfish przed wdrożeniem zmian.'
      }
    }
  );

  // 11. ospf-area-mtu-stub-adj
  reg(
    'ospf-area-mtu-stub-adj',
    {
      title: 'Зависання суміжності Multi-Area OSPF через MTU у ExStart і прапорець Stub',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Під час підключення філії та DMZ до опорного ABR CORE-SW-01 обидва нові сусідства OSPF не зійшлися: маршрутизатор філії RTR-BRANCH-02 (Area 20) не встановлює маршрути, а міжмережевий екран DMZ FW-DMZ-03 (Area 30) не формує сусідство попри робочий L3-пінг.',
        reportedTopology:
          'CORE-SW-01 (ABR: Area 0 Backbone, Area 20 на Ten1/0/5 -> RTR-BRANCH-02 10.200.1.2/30; Area 30 Stub на Ten1/0/6 -> FW-DMZ-03 10.200.2.2/30).',
        initialConstraints:
          'Не змінювати налаштування jumbo MTU на магістралі Area 0. Зберегти ізоляцію Area 30 Stub без інжекції зовнішніх Type-5 LSA в DMZ.'
      },
      stage2Probes: {
        'ospf-probe-adj-debug': {
          label: 'Перевірити таблицю сусідів OSPF і налагодити події суміжності / Hello на CORE-SW-01',
          analysis:
            'Високосигнальна знахідка: одразу викриває обидва збої: `RTR-BRANCH-02` зависає в `EXSTART` через розбіжність DBD MTU (`9216` проти `1500`), тоді як пакети від `FW-DMZ-03` відкидаються на етапі Hello через невідповідність прапорця `E-bit` (`Area 30 Stub` на ABR проти Normal на FW-DMZ-03).'
        },
        'ospf-probe-intf-area': {
          label: 'Зіставити IP MTU інтерфейсів і конфігурацію OSPF-зон на обох лінках',
          analysis:
            'Високосигнальна знахідка: підтверджує розбіжність IP MTU (`9216` проти `1500`) на `Ten1/0/5` і відсутність ключового слова `stub` для Area 30 на `FW-DMZ-03`.'
        },
        'ospf-probe-rid-reset': {
          label: 'Змінити OSPF Router-ID на RTR-BRANCH-02 і перезапустити процес OSPF',
          analysis:
            'Марна проба (+7 хв MTTR): Router ID (`10.255.20.2` і `10.255.0.1`) уже були унікальними; перезапуск процесу перериває сусідства, але не вирівнює MTU або прапорець Stub.'
        },
        'ospf-probe-timers': {
          label: 'Змінити інтервали OSPF Hello та Dead на Ten1/0/6',
          analysis:
            'Марна проба (+6 хв MTTR): таймери 10/40 уже збігалися; RFC 2328 вимагає точного збігу поля опцій `E-bit` (Stub) до переходу в `INIT`.'
        }
      },
      stage3Hypotheses: {
        'ospf-hyp-1': {
          label: 'Ten1/0/5 зависає в `EXSTART` через невідповідність IP MTU (9216 vs 1500), а Ten1/0/6 відхиляє Hello від FW-DMZ-03 через розбіжність прапорця Area 30 Stub (`E-bit`).',
          feedback:
            'Підтверджено доказами етапу 2: `debug ip ospf adj/hello` прямо фіксує `DBD MTU mismatch (1500 vs 9216)` та `Mismatched hello options (E-bit=1 vs Stub E-bit=0)`.'
        },
        'ospf-hyp-2': {
          label: 'Список доступу на Ten1/0/6 блокує мультикаст IP Protocol 89 (OSPF) 224.0.0.5.',
          feedback:
            'Спростовано доказами етапу 2: CORE-SW-01 прямо залогував отримання Hello-пакета від `10.200.2.2` перед відкиданням через прапорець `E-bit`.'
        },
        'ospf-hyp-3': {
          label: 'Невідповідність типу мережі OSPF (`broadcast` проти `point-to-point`) заблокувала вибори DR/BDR на Ten1/0/5.',
          feedback:
            'Спростовано доказами етапу 2: `Ten1/0/5` уже пройшов етап `2WAY` і зупинився саме на перевірці `Interface MTU` у `EXSTART`.'
        }
      },
      stage4Remediation: {
        actions: {
          'ospf-act-safe': {
            label: 'Вирівняти `ip mtu 1500` на `CORE-SW-01 Ten1/0/5` (або узгодити наскрізний MTU WAN-каналу) ТА налаштувати `area 30 stub` на `FW-DMZ-03` для збігу Hello `E-bit` із `CORE-SW-01`.',
            feedback:
              'Коректне детерміноване виправлення: усуває реальну L3-розбіжність MTU (без маскування чорних дір через mtu-ignore) і зберігає Stub-ізоляцію Area 30.'
          },
          'ospf-act-mtuignore-nostub': {
            label: 'Застосувати `ip ospf mtu-ignore` на `Ten1/0/5` і видалити `area 30 stub` на `CORE-SW-01`.',
            feedback:
              'Порушує обмеження й приховує дефект: прибирання `stub` відкриває проникнення зовнішніх Type-5 LSA в DMZ, а `mtu-ignore` маскує розсинхрон MTU, що пізніше ламає великі пакети.'
          },
          'ospf-act-all-area0': {
            label: 'Перенести обидва інтерфейси `Ten1/0/5` і `Ten1/0/6` в Area 0.',
            feedback:
              'Ламає архітектуру й обмеження: скасовує ізоляцію stub-зони та все одно залишає зависання в `EXSTART` через MTU 9216 vs 1500.'
          }
        },
        preconditions: [
          'Зберегти поточні конфігурації `CORE-SW-01`, `RTR-BRANCH-02` та `FW-DMZ-03`.',
          'Перевірити, чи WAN-канал філії на `Ten1/0/5` розраховано на стандартний 1500B MTU перед зміною `ip mtu`.',
          'Звірити, чи `Area 30` на `CORE-SW-01` є звичайною `stub` або `stub no-summary` (`FW-DMZ-03` достатньо `area 30 stub`).'
        ],
        riskWarning:
          'Одразу після перевірки збіжності вимикайте `debug ip ospf adj/hello` (`undebug all`), щоб не навантажувати CPU комутатора.',
        preventionSummary:
          'Закріпити стандарти L3 MTU за роллю лінка (`1500` WAN vs `9000/9216` ЦОД) у шаблонах портів, перевіряти прапорці OSPF (`Stub`/`NSSA`) перед впровадженням і уникати `mtu-ignore` у постійній експлуатації.'
      }
    },
    {
      title: 'Zawieszenie sąsiedztwa Multi-Area OSPF z powodu MTU w ExStart i flagi Stub',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Podczas podłączania nowego oddziału i DMZ do rdzeniowego ABR CORE-SW-01 dwie nowe sesje OSPF nie osiągają zbieżności: router oddziałowy RTR-BRANCH-02 (Area 20) nie instaluje tras, a zapora DMZ FW-DMZ-03 (Area 30) nie buduje sąsiedztwa mimo działającego pingu L3.',
        reportedTopology:
          'CORE-SW-01 (ABR: Area 0 Backbone, Area 20 na Ten1/0/5 -> RTR-BRANCH-02 10.200.1.2/30; Area 30 Stub na Ten1/0/6 -> FW-DMZ-03 10.200.2.2/30).',
        initialConstraints:
          'Nie zmieniać ustawień jumbo MTU na łączach szkieletu Area 0. Zachować izolację Area 30 Stub bez wstrzykiwania zewnętrznych LSA Type-5 do zapory DMZ.'
      },
      stage2Probes: {
        'ospf-probe-adj-debug': {
          label: 'Sprawdź stan sąsiadów OSPF i włącz debugowanie sąsiedztwa / Hello na CORE-SW-01',
          analysis:
            'Trafienie wysokosygnałowe: od razu wskazuje obie przyczyny: `RTR-BRANCH-02` wisi w stanie `EXSTART` z powodu niezgodności MTU DBD (`9216` vs `1500`), natomiast pakiety z `FW-DMZ-03` są odrzucane w Hello z powodu niezgodności flagi `E-bit` (`Area 30 Stub` na ABR vs zwykły obszar na FW-DMZ-03).'
        },
        'ospf-probe-intf-area': {
          label: 'Porównaj wartości IP MTU interfejsów i definicje obszarów OSPF na obu łączach',
          analysis:
            'Trafienie wysokosygnałowe: potwierdza niezgodne IP MTU (`9216` vs `1500`) na `Ten1/0/5` oraz brak słowa kluczowego `stub` dla obszaru 30 na `FW-DMZ-03`.'
        },
        'ospf-probe-rid-reset': {
          label: 'Zmień Router-ID OSPF na RTR-BRANCH-02 i zrestartuj proces OSPF',
          analysis:
            'Nieprzydatna sonda (+7 min MTTR): identyfikatory Router ID (`10.255.20.2` i `10.255.0.1`) były już unikalne; restart procesu zakłóca działające sesje bez wyrównania MTU czy flagi Stub.'
        },
        'ospf-probe-timers': {
          label: 'Zmodyfikuj interwały OSPF Hello i Dead na Ten1/0/6',
          analysis:
            'Nieprzydatna sonda (+6 min MTTR): timery 10/40 już się zgadzały; RFC 2328 wymaga identycznego bitu opcji `E-bit` (Stub) jeszcze przed wejściem w stan `INIT`.'
        }
      },
      stage3Hypotheses: {
        'ospf-hyp-1': {
          label: 'Ten1/0/5 wisi w `EXSTART` z powodu niezgodności IP MTU 9216 vs 1500, natomiast Ten1/0/6 odrzuca pakiety Hello od FW-DMZ-03 z powodu niezgodności flagi Area 30 Stub (`E-bit`).',
          feedback:
            'Potwierdzone dowodami z etapu 2: `debug ip ospf adj/hello` wprost zgłasza `DBD MTU mismatch (1500 vs 9216)` oraz `Mismatched hello options (E-bit=1 vs Stub E-bit=0)`.'
        },
        'ospf-hyp-2': {
          label: 'Lista ACL na Ten1/0/6 blokuje ruch multicast IP Protocol 89 (OSPF) 224.0.0.5.',
          feedback:
            'Obalone dowodami z etapu 2: CORE-SW-01 zalogował odebranie pakietu Hello z `10.200.2.2` przed odrzuceniem go z powodu niezgodnego pola `E-bit`.'
        },
        'ospf-hyp-3': {
          label: 'Niezgodność typu sieci OSPF (`broadcast` vs `point-to-point`) zablokowała wybór DR/BDR na Ten1/0/5.',
          feedback:
            'Obalone dowodami z etapu 2: `Ten1/0/5` przeszedł już przez stan `2WAY` i zatrzymał się na weryfikacji `Interface MTU` w fazie `EXSTART`.'
        }
      },
      stage4Remediation: {
        actions: {
          'ospf-act-safe': {
            label: 'Wyrównaj `ip mtu 1500` na `CORE-SW-01 Ten1/0/5` (lub ujednolić MTU na całej ścieżce WAN) ORAZ dodaj `area 30 stub` na `FW-DMZ-03` dla zgodności bitu `E-bit` z `CORE-SW-01`.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: usuwa rzeczywistą niezgodność MTU L3 (bez maskowania czarnych dziur flagą mtu-ignore) oraz utrzymuje izolację Stub w obszarze 30.'
          },
          'ospf-act-mtuignore-nostub': {
            label: 'Ustaw `ip ospf mtu-ignore` na `Ten1/0/5` i usuń `area 30 stub` z `CORE-SW-01`.',
            feedback:
              'Narusza ograniczenie i maskuje ryzyko: usunięcie `stub` wpuszcza zewnętrzne LSA Type-5 do strefy DMZ, a `mtu-ignore` ukrywa rozjazd MTU mogący później zrywać większe pakiety.'
          },
          'ospf-act-all-area0': {
            label: 'Przenieś oba interfejsy `Ten1/0/5` i `Ten1/0/6` do obszaru Area 0.',
            feedback:
              'Łamie architekturę i ograniczenie: znosi separację strefową i nadal zatrzymuje sąsiedztwo w `EXSTART` z powodu rozbieżności MTU 9216 vs 1500.'
          }
        },
        preconditions: [
          'Zapisz bieżące konfiguracje na `CORE-SW-01`, `RTR-BRANCH-02` i `FW-DMZ-03`.',
          'Potwierdź, że łącze WAN oddziału na `Ten1/0/5` używa standardowego MTU 1500B przed zmianą `ip mtu`.',
          'Sprawdź, czy `Area 30` na `CORE-SW-01` to zwykły `stub` czy `stub no-summary` (na `FW-DMZ-03` wystarczy samo `area 30 stub`).'
        ],
        riskWarning:
          'Wyłącz `debug ip ospf adj/hello` (`undebug all`) natychmiast po osiągnięciu zbieżności; pozostawione debugowanie pakietów obciąża CPU przełącznika.',
        preventionSummary:
          'Egzekwuj spójne standardy L3 MTU przypisane do roli łącza (`1500` WAN vs `9000/9216` DC) w szablonach konfiguracji, weryfikuj flagi obszarów (`Stub`/`NSSA`) przed wdrożeniem i unikaj `mtu-ignore` w docelowej produkcji.'
      }
    }
  );

  // 12. azure-expressroute-asym-udr
  reg(
    'azure-expressroute-asym-udr',
    {
      title: 'Асиметричне відкидання в Azure ExpressRoute FastPath проти примусового 0.0.0.0/0 через NVA',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Після підключення нового SAP Spoke VNet (`10.82.10.0/24`) до ExpressRoute UltraPerformance Gateway (`ErGW-Ultra` із увімкненим FastPath) за хабовим Azure Firewall NVA (`10.80.1.4`) трафік між Azure-споками працює справно, але 100% потоків від SAP до on-premises ERP (`10.10.5.20:3200`) перериваються за таймаутом після TCP SYN.',
        reportedTopology:
          'On-Premises ERP (10.10.0.0/16) <-> ExpressRoute Circuit <-> Hub GatewaySubnet (`ErGW-Ultra` + FastPath) -> Hub NVA (`10.80.1.4`) <-> VNet Peering <-> Spoke-SAP (`10.82.10.0/24`).',
        initialConstraints:
          'Увесь гібридний трафік між Azure Spokes та On-Premises МУСИТЬ проходити stateful-інспекцію на Hub NVA (`10.80.1.4`). Обхід міжмережевого екрана заборонено.'
      },
      stage2Probes: {
        'az-probe-effective-routes': {
          label: 'Перевірити Effective Route Table на NIC SAP-VM та UDR на GatewaySubnet',
          analysis:
            'Високосигнальна знахідка: через увімкнений `BGP Route Propagation` на `rt-spoke-sap` префікс `/16` від ExpressRoute (`10.10.0.0/16`) перемагає маршрут `0.0.0.0/0 -> NVA` за правилом Longest Prefix Match! Вихідний `SYN` оминає NVA прямо в `ErGW`, а зворотний `SYN-ACK` через UDR на `GatewaySubnet` потрапляє до NVA `10.80.1.4` без стану сесії (додатково FastPath може ігнорувати UDR).'
        },
        'az-probe-nva-flow': {
          label: 'Перевірити логи Hub NVA і Azure Network Watcher Next-Hop',
          analysis:
            'Високосигнальна знахідка: підтверджує, що NVA ніколи не бачив вихідний `SYN` (бо `/16` BGP пішов в обхід NVA на `ErGW`), а відкидав саме зворотний `SYN-ACK`, який повернувся через UDR на `GatewaySubnet`.'
        },
        'az-probe-nsg-check': {
          label: 'Перевірити правила NSG у Spoke-SAP-Subnet',
          analysis:
            'Марна проба (+8 хв MTTR): NSG уже дозволяє сесію; пакет не блокувався на рівні NSG, а обійшов NVA на виході й був відкинутий NVA як позастановий на зворотному шляху.'
        },
        'az-probe-reset-er-bgp': {
          label: 'Перезапустити приватний BGP-піринг ExpressRoute',
          analysis:
            'Марна проба (+13 хв MTTR): перепідняття BGP на ExpressRoute знову поширює той самий `/16` маршрут у `rt-spoke-sap`, пошкоджуючи робочі споки на час реконвергенції.'
        }
      },
      stage3Hypotheses: {
        'az-hyp-1': {
          label: 'Увімкнений BGP Route Propagation на `rt-spoke-sap` дозволяє `/16` маршрутам ExpressRoute перемагати `0.0.0.0/0 -> NVA` за LPM (обходячи NVA на виході), а UDR на `GatewaySubnet` заганяє зворотний трафік на NVA без стану (плюс конфлікт FastPath із UDR).',
          feedback:
            'Підтверджено доказами етапу 2: `Effective Routes` показує `10.10.0.0/16 -> VirtualNetworkGateway`, що перебиває `0.0.0.0/0 -> 10.80.1.4`, а логи NVA фіксують нуль `SYN` і дроп `SYN-ACK` із `GatewaySubnet`.'
        },
        'az-hyp-2': {
          label: 'Локальний корпоративний firewall заблокував `10.82.10.0/24` до виходу в ExpressRoute.',
          feedback:
            'Спростовано доказами етапу 2: вузол `10.10.5.20:3200` відповів `SYN-ACK`, який дійшов назад через ExpressRoute до `GatewaySubnet` і Hub NVA.'
        },
        'az-hyp-3': {
          label: 'У VNet Peering між Hub і Spoke не ввімкнено `UseRemoteGateways`.',
          feedback:
            'Спростовано доказами етапу 2: у таблиці ефективних маршрутів `sap-app01-nic` чітко присутні маршрути BGP від `VirtualNetworkGateway`.'
        }
      },
      stage4Remediation: {
        actions: {
          'az-act-safe': {
            label: 'Вимкнути BGP Route Propagation (`--disable-bgp-route-propagation true`) на `rt-spoke-sap` (плюс явний UDR `10.10.0.0/16 -> 10.80.1.4`), зберегти `10.82.0.0/16 -> 10.80.1.4` на `GatewaySubnet` і вимкнути FastPath на контрольованому зʼєднанні ER (або перейти на vWAN Routing Intent).',
            feedback:
              'Коректне детерміноване виправлення: симетрично спрямовує і прямий, і зворотний гібридний трафік крізь Hub NVA `10.80.1.4` та усуває обхід UDR через FastPath.'
          },
          'az-act-remove-gw-udr': {
            label: 'Видалити UDR `10.82.0.0/16 -> 10.80.1.4` з `GatewaySubnet`.',
            feedback:
              'Порушує обовʼязкове обмеження безпеки: прибирає інспекцію Hub NVA для всього гібридного трафіку ExpressRoute <-> `Spoke-SAP`.'
          },
          'az-act-snat-nva': {
            label: 'Увімкнути Source NAT на Hub NVA для гібридного трафіку, не вимикаючи поширення BGP на споку.',
            feedback:
              'Неефективно: вихідний `SYN` від `sap-app01` усе одно оминає NVA за маршрутом `/16` BGP, тому NVA не створює сесію.'
          }
        },
        preconditions: [
          'Експортувати JSON поточних таблиць маршрутизації `rt-spoke-sap` і `rt-gw-subnet`.',
          'Переконатися, що політика Hub NVA (`10.80.1.4`) дозволяє `10.82.10.0/24 <-> 10.10.0.0/16` TCP/3200.',
          'Узгодити зміну зі станом Terraform/Bicep, щоб уникнути дрейфу конфігурації.'
        ],
        riskWarning:
          'Вимкнення BGP Route Propagation на таблиці маршрутів Spoke миттєво видаляє всі маршрути `VirtualNetworkGateway` на привʼязаних підмережах; переконайтеся, що `0.0.0.0/0` або явні префікси `10.10.0.0/16 -> 10.80.1.4` уже присутні ДО перемикання прапорця.',
        preventionSummary:
          'Закріпити `disable_bgp_route_propagation = true` через Azure Policy для модулів Route Table усіх споків, перевіряти `show-effective-route-table` у CI/CD і розглядати Azure Virtual WAN Secured Hub Routing Intent для масштабування.'
      }
    },
    {
      title: 'Asymetria Azure ExpressRoute FastPath vs wymuszony tunel 0.0.0.0/0 przez NVA',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Po podpięciu nowej podsieci SAP Spoke VNet (`10.82.10.0/24`) do bramy ExpressRoute UltraPerformance (`ErGW-Ultra` z włączonym FastPath) za centralnym Azure Firewall NVA (`10.80.1.4`) ruch między spokami w Azure działa poprawnie, lecz 100% połączeń SAP do on-premises ERP (`10.10.5.20:3200`) kończy się timeoutem po TCP SYN.',
        reportedTopology:
          'On-Premises ERP (10.10.0.0/16) <-> ExpressRoute Circuit <-> Hub GatewaySubnet (`ErGW-Ultra` + FastPath) -> Hub NVA (`10.80.1.4`) <-> VNet Peering <-> Spoke-SAP (`10.82.10.0/24`).',
        initialConstraints:
          'Cały ruch hybrydowy między Azure Spoke a On-Premises MUSI być stanowo inspekcjonowany przez Hub NVA (`10.80.1.4`). Omijanie zapory jest zabronione.'
      },
      stage2Probes: {
        'az-probe-effective-routes': {
          label: 'Sprawdź Effective Route Table na karcie NIC VM SAP oraz UDR na GatewaySubnet',
          analysis:
            'Trafienie wysokosygnałowe: włączona propagacja tras BGP (`BGP Route Propagation`) w `rt-spoke-sap` powoduje, że prefiks `/16` z ExpressRoute (`10.10.0.0/16`) wygrywa z UDR `0.0.0.0/0 -> NVA` przez Longest Prefix Match! Wychodzący `SYN` omija NVA prosto do `ErGW`, a powrotny `SYN-ACK` trafia przez UDR na `GatewaySubnet` do NVA `10.80.1.4` bez stanu sesji (ponadto FastPath omija wybrane UDR na GatewaySubnet).'
        },
        'az-probe-nva-flow': {
          label: 'Sprawdź logi Hub NVA oraz Azure Network Watcher Next-Hop',
          analysis:
            'Trafienie wysokosygnałowe: dowodzi, że NVA nie otrzymał pakietu `SYN` (trasa BGP `/16` ominęła zaporę), a odrzucił właśnie powrotny `SYN-ACK` dostarczony przez UDR z `GatewaySubnet`.'
        },
        'az-probe-nsg-check': {
          label: 'Zweryfikuj reguły NSG w podsieci Spoke-SAP-Subnet',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): reguły NSG już dopuszczają ten ruch; pakiety nie giną na NSG, lecz omijają Hub NVA na wyjściu i są odrzucane bezstanowo na powrocie.'
        },
        'az-probe-reset-er-bgp': {
          label: 'Zresetuj sesję BGP prywatnego peeringu ExpressRoute',
          analysis:
            'Nieprzydatna sonda (+13 min MTTR): ponowne nawiązanie BGP na ExpressRoute rozgłasza ten sam prefiks `/16` do `rt-spoke-sap`, przerywając przy okazji ruch innych zdrowych spoków.'
        }
      },
      stage3Hypotheses: {
        'az-hyp-1': {
          label: 'Włączona propagacja BGP na `rt-spoke-sap` pozwala trasom `/16` ExpressRoute wygrywać z `0.0.0.0/0 -> NVA` przez LPM (omijając NVA na wyjściu), a UDR na `GatewaySubnet` kieruje ruch powrotny do NVA bez stanu sesji (dodatkowy konflikt FastPath z UDR).',
          feedback:
            'Potwierdzone dowodami z etapu 2: `Effective Routes` wykazuje `10.10.0.0/16 -> VirtualNetworkGateway` przed `0.0.0.0/0 -> 10.80.1.4`, a logi NVA pokazują brak `SYN` i odrzucenie `SYN-ACK` z `GatewaySubnet`.'
        },
        'az-hyp-2': {
          label: 'Zapora lokalna on-premises zablokowała ruch z `10.82.10.0/24` przed wejściem na ExpressRoute.',
          feedback:
            'Obalone dowodami z etapu 2: serwer `10.10.5.20:3200` wysłał odpowiedź `SYN-ACK` z powrotem przez ExpressRoute aż do `GatewaySubnet` i Hub NVA.'
        },
        'az-hyp-3': {
          label: 'W peeringu VNet między Hub a Spoke brakuje flagi `UseRemoteGateways`.',
          feedback:
            'Obalone dowodami z etapu 2: `sap-app01-nic` widzi rozpropagowane trasy BGP `VirtualNetworkGateway` przez peering VNet.'
        }
      },
      stage4Remediation: {
        actions: {
          'az-act-safe': {
            label: 'Wyłącz BGP Route Propagation (`--disable-bgp-route-propagation true`) na `rt-spoke-sap` (plus jawny UDR `10.10.0.0/16 -> 10.80.1.4`), utrzymaj `10.82.0.0/16 -> 10.80.1.4` na `GatewaySubnet` i wyłącz FastPath na inspekcjonowanym połączeniu ER (lub wdróż Azure vWAN Routing Intent).',
            feedback:
              'Poprawne deterministyczne rozwiązanie: wymusza symetryczne przejście obu kierunków ruchu hybrydowego przez Hub NVA `10.80.1.4` i eliminuje omijanie UDR przez FastPath.'
          },
          'az-act-remove-gw-udr': {
            label: 'Usuń UDR `10.82.0.0/16 -> 10.80.1.4` z `GatewaySubnet`.',
            feedback:
              'Łamie obowiązkowe ograniczenie bezpieczeństwa: zdejmuje inspekcję Hub NVA z ruchu hybrydowego między ExpressRoute a `Spoke-SAP`.'
          },
          'az-act-snat-nva': {
            label: 'Włącz Source NAT na Hub NVA dla ruchu hybrydowego bez wyłączania propagacji BGP na spoku.',
            feedback:
              'Nieskuteczne: wychodzący `SYN` z `sap-app01` wciąż omija zaporę po trasie BGP `/16`, więc NVA nadal nie rejestruje stanu sesji.'
          }
        },
        preconditions: [
          'Wyeksportuj JSON bieżących tablic tras `rt-spoke-sap` oraz `rt-gw-subnet`.',
          'Potwierdź, że polityka Hub NVA (`10.80.1.4`) zezwala na `10.82.10.0/24 <-> 10.10.0.0/16` TCP/3200.',
          'Zsynchronizuj aktualizację ze stanem Terraform/Bicep, aby uniknąć dryfu konfiguracji.'
        ],
        riskWarning:
          'Wyłączenie BGP Route Propagation na tablicy tras Spoke usuwa jednocześnie wszystkie wyuczone prefiksy `VirtualNetworkGateway` na podpiętych podsieciach; upewnij się, że `0.0.0.0/0` lub jawne `10.10.0.0/16 -> 10.80.1.4` są już obecne PRZED przełączeniem tej opcji.',
        preventionSummary:
          'Wymuś `disable_bgp_route_propagation = true` przez Azure Policy w modułach tablic tras spoków, weryfikuj `show-effective-route-table` w bramkach CI/CD i rozważ Azure Virtual WAN Secured Hub Routing Intent.'
      }
    }
  );

  // 13. enterprise-split-dns-forwarder
  reg(
    'enterprise-split-dns-forwarder',
    {
      title: 'Цикл умовного форвардера Split-DNS та валідації DNSSEC в Active Directory / Infoblox',
      severity: 'P2 - Високий',
      stage1: {
        ticketSummary:
          'Після увімкнення перевірки DNSSEC на внутрішніх рекурсивних серверах Infoblox NIOS (10.1.10.53) співробітники отримують `SERVFAIL` при зверненні до партнерського порталу `portal.partner-logistics.example`, а внутрішні сервіси для `erp.corp.example.test` періодично отримують зовнішній DMZ VIP (203.0.113.80) замість внутрішнього IP 10.20.80.15.',
        reportedTopology:
          'Клієнти кампуса -> Infoblox NIOS Internal View (10.1.10.53, DNSSEC Validation ON) -> умовні форвардери: `corp.example.test` -> AD DCs (10.1.10.10, 10.1.10.11, fallback 8.8.8.8); `partner-logistics.example` -> приватний DNS партнерського VPN (172.30.5.53).',
        initialConstraints:
          'Не вимикати глобально валідацію DNSSEC для зовнішнього Інтернету. Не публікувати внутрішні RFC 1918 адреси (`10.20.80.15`) у публічному DNS.'
      },
      stage2Probes: {
        'dns-probe-dnssec-cd': {
          label: 'Виконати запит партнерського FQDN із +dnssec проти +cd (Checking Disabled) на Infoblox',
          analysis:
            'Високосигнальна знахідка: із прапорцем `+cd` запит проходить миттєво (`172.30.50.25`), а з валідацією повертає `SERVFAIL` (`EDE 9/6`)! Оскільки публічна батьківська зона має запис `DS`, але приватний split-horizon DNS `172.30.5.53` віддає непідписані внутрішні записи, Infoblox відкидає їх як скомпрометовані.'
        },
        'dns-probe-corp-leak': {
          label: 'Перевірити порядок fallback-форвардерів і логи запитів для erp.corp.example.test',
          analysis:
            'Високосигнальна знахідка: наявність публічного резолвера `8.8.8.8` (і дозволена рекурсія при таймауті) у списку форвардера `corp.example.test` призвела до витоку внутрішніх запитів у публічний DNS під час короткого таймауту AD DC — і кеш Infoblox отруївся зовнішнім DMZ VIP `203.0.113.80`.'
        },
        'dns-probe-flush-clients': {
          label: 'Очистити локальний кеш DNS на клієнтських ПК через скрипт',
          analysis:
            'Марна проба (+7 хв MTTR): проблема сидить у валідації DNSSEC та кеші рекурсивного сервера Infoblox 10.1.10.53, а не в локальному кеші Windows-станцій.'
        },
        'dns-probe-disable-edns': {
          label: 'Вимкнути EDNS0 / UDP-пакети понад 512B на міжмережевому екрані кампуса',
          analysis:
            'Марна проба (+10 хв MTTR): DNSSEC потребує EDNS0 (`UDP 1232B` + TCP/53 fallback). Обрізання EDNS0 масово ламає здорові публічні домени з DNSSEC.'
        }
      },
      stage3Hypotheses: {
        'dns-hyp-1': {
          label: 'Валідація DNSSEC в Infoblox відкидає непідписані приватні split-horizon відповіді `partner-logistics.example` як `SERVFAIL`, а `8.8.8.8` / рекурсивний fallback у форвардері `corp.example.test` витікає в публічний DNS, повертаючи зовнішні VIP.',
          feedback:
            'Підтверджено доказами етапу 2: `+cd` повертає `172.30.50.25` (доводячи відмову DNSSEC на непідписаній внутрішній зоні), а syslog показує fallback на `8.8.8.8` із відповіддю `203.0.113.80`.'
        },
        'dns-hyp-2': {
          label: 'IPsec VPN до партнерського DNS `172.30.5.53` повністю розірвано.',
          feedback:
            'Спростовано доказами етапу 2: і `dig @10.1.10.53 ... +cd`, і `dig @172.30.5.53` стабільно отримали `172.30.50.25` через тунель.'
        },
        'dns-hyp-3': {
          label: 'У зоні Active Directory `corp.example.test` відкотився серійний номер SOA, видаливши внутрішні A-записи.',
          feedback:
            'Спростовано доказами етапу 2: `10.1.10.10`/`10.1.10.11` досі зберігають `10.20.80.15`; адреса `203.0.113.80` потрапила в кеш виключно через fallback на `8.8.8.8`.'
        }
      },
      stage4Remediation: {
        actions: {
          'dns-act-safe': {
            label: 'Прибрати `8.8.8.8` і увімкнути суворий `Forward-Only` для `corp.example.test` виключно на внутрішні AD DC (або secondary-зону на Infoblox), ТА додати точковий DNSSEC Negative Trust Anchor (NTA) для `partner-logistics.example`.',
            feedback:
              'Коректне детерміноване виправлення: зберігає глобальну перевірку DNSSEC для Інтернету, легітимно виключаючи непідписану приватну split-DNS зону партнера, та повністю закриває витік внутрішніх імен у публічний DNS.'
          },
          'dns-act-disable-dnssec': {
            label: 'Глобально вимкнути перевірку DNSSEC у всьому Infoblox Grid (`dnssec-validation no`).',
            feedback:
              'Порушує обмеження безпеки: знімає криптографічний захист DNSSEC для всього інтернет-трафіку.'
          },
          'dns-act-hosts-gpo': {
            label: 'Розіслати статичні записи у `/etc/hosts` та Windows `hosts` через GPO для обох доменів.',
            feedback:
              'Немасштабований антипатерн: ігнорує DNS TTL, не охоплює не-доменні/Linux/мобільні вузли та ускладнює DR-перемикання VIP.'
          }
        },
        preconditions: [
          'Зняти резервну копію Infoblox Grid (`Grid > Grid Manager > Backup`) перед зміною DNS Views і Trust Anchors.',
          'Переконатися, що обидва AD DC (`10.1.10.10`, `10.1.10.11` і резервний DC) доступні по UDP/TCP 53 з Infoblox.',
          'Підтвердити з командою партнера, що `172.30.5.53` навмисно віддає непідписану внутрішню split-зону через VPN.'
        ],
        riskWarning:
          'Перемикання умовного форвардера в режим `Forward-Only` повністю забороняє рекурсивний fallback: переконайтеся, що прописано мінімум два резервовані AD DC у різних зонах відмови перед видаленням `8.8.8.8`.',
        preventionSummary:
          'Ніколи не змішувати публічні резолвери у списках внутрішніх умовних форвардерів (обовʼязковий `forward only`), контролювати NTA під час підключення нових партнерських split-DNS зон і запускати синтетичні канаркові перевірки внутрішніх vs зовнішніх VIP-відповідей.'
      }
    },
    {
      title: 'Pętla warunkowego forwardera Split-DNS i walidacji DNSSEC w Active Directory / Infoblox',
      severity: 'P2 - Wysoki',
      stage1: {
        ticketSummary:
          'Po włączeniu walidacji DNSSEC na wewnętrznych serwerach rekurencyjnych Infoblox NIOS (10.1.10.53) pracownicy otrzymują `SERVFAIL` przy łączeniu z portalem partnera `portal.partner-logistics.example`, a wewnętrzne aplikacje pytające o `erp.corp.example.test` losowo dostają zewnętrzny DMZ VIP (203.0.113.80) zamiast wewnętrznego adresu 10.20.80.15.',
        reportedTopology:
          'Stacje kampusu -> Infoblox NIOS Internal View (10.1.10.53, DNSSEC Validation ON) -> Forwardery warunkowe: `corp.example.test` -> AD DCs (10.1.10.10, 10.1.10.11, zapasowy 8.8.8.8); `partner-logistics.example` -> prywatny DNS w VPN partnera (172.30.5.53).',
        initialConstraints:
          'Nie wyłączać globalnie walidacji DNSSEC dla zapytań internetowych. Nie ujawniać wewnętrznych adresów RFC 1918 (`10.20.80.15`) na publicznych serwerach autorytatywnych.'
      },
      stage2Probes: {
        'dns-probe-dnssec-cd': {
          label: 'Odpytaj partnerski FQDN z +dnssec vs +cd (Checking Disabled) na Infoblox',
          analysis:
            'Trafienie wysokosygnałowe: z flagą `+cd` zapytanie zwraca poprawnie `172.30.50.25`, podczas gdy walidacja zwraca `SERVFAIL` (`EDE 9/6`)! Ponieważ publiczna strefa nadrzędna publikuje rekord `DS`, lecz prywatny serwer split-horizon `172.30.5.53` zwraca niepodpisane rekordy wewnętrzne, Infoblox odrzuca je jako sfałszowane.'
        },
        'dns-probe-corp-leak': {
          label: 'Sprawdź kolejność zapasowych forwarderów i logi zapytań dla erp.corp.example.test',
          analysis:
            'Trafienie wysokosygnałowe: umieszczenie publicznego resolvera `8.8.8.8` (oraz dopuszczenie rekurencji przy taimoucie) na liście forwardera `corp.example.test` spowodowało wyciek zapytań wewnętrznych na zewnątrz podczas chwilowego timeoutu AD DC — zatruwając pamięć podręczną Infoblox publicznym VIP-em `203.0.113.80`.'
        },
        'dns-probe-flush-clients': {
          label: 'Wyczyść pamięć podręczną DNS na końcówkach Windows w kampusie',
          analysis:
            'Nieprzydatna sonda (+7 min MTTR): problem dotyczy walidacji DNSSEC i zatrutej pamięci podręcznej serwera Infoblox 10.1.10.53, a nie lokalnego cache stacji roboczych.'
        },
        'dns-probe-disable-edns': {
          label: 'Wyłącz EDNS0 / pakiety UDP > 512B na zaporze kampusu',
          analysis:
            'Nieprzydatna sonda (+10 min MTTR): DNSSEC wymaga EDNS0 (`UDP 1232B` + fallback TCP/53). Obcinanie EDNS0 masowo psuje poprawne publiczne domeny zabezpieczone DNSSEC.'
        }
      },
      stage3Hypotheses: {
        'dns-hyp-1': {
          label: 'Walidacja DNSSEC w Infoblox odrzuca niepodpisane prywatne odpowiedzi split-horizon z `partner-logistics.example` jako `SERVFAIL`, a obecność `8.8.8.8` i fallback rekurencyjny w forwarderze `corp.example.test` wyciekają zapytania wewnętrzne do publicznego DNS.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `+cd` rozwiązuje `172.30.50.25` (dowód błędu walidacji na niepodpisanej strefie prywatnej), a syslog pokazuje fallback na `8.8.8.8` zwracający `203.0.113.80`.'
        },
        'dns-hyp-2': {
          label: 'Tunel IPsec VPN do partnerskiego DNS `172.30.5.53` jest całkowicie zerwany.',
          feedback:
            'Obalone dowodami z etapu 2: zarówno `dig @10.1.10.53 ... +cd`, jak i `dig @172.30.5.53` zwróciły `172.30.50.25` poprawnie przez tunel.'
        },
        'dns-hyp-3': {
          label: 'Numer seryjny strefy Active Directory `corp.example.test` cofnął się, kasując wewnętrzne rekordy A.',
          feedback:
            'Obalone dowodami z etapu 2: kontrolery `10.1.10.10`/`10.1.10.11` nadal posiadają `10.20.80.15`; adres `203.0.113.80` trafił do pamięci podręcznej wyłącznie przez fallback na `8.8.8.8`.'
        }
      },
      stage4Remediation: {
        actions: {
          'dns-act-safe': {
            label: 'Usuń `8.8.8.8` i włącz tryb `Forward-Only` dla `corp.example.test` wskazujący wyłącznie na wewnętrzne AD DC (lub strefę zapasową w Infoblox) ORAZ dodaj ukierunkowany wyjątek DNSSEC Negative Trust Anchor (NTA) dla `partner-logistics.example`.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: utrzymuje globalną ochronę DNSSEC dla Internetu, bezpiecznie zwalnia znaną niepodpisaną strefę prywatną VPN partnera i całkowicie eliminuje wyciek wewnętrznych nazw do publicznego DNS.'
          },
          'dns-act-disable-dnssec': {
            label: 'Wyłącz globalnie walidację DNSSEC na całym klastrze Infoblox Grid (`dnssec-validation no`).',
            feedback:
              'Narusza ograniczenie bezpieczeństwa: pozbawia całą sieć ochrony kryptograficznej DNSSEC dla zapytań internetowych.'
          },
          'dns-act-hosts-gpo': {
            label: 'Rozpowszechnij statyczne wpisy w plikach `/etc/hosts` i Windows `hosts` przez GPO dla obu domen.',
            feedback:
              'Nieskalowalny antywzorzec: omija TTL DNS, nie obejmuje urządzeń mobilnych/Linux spoza domeny i utrudnia przełączenia DR VIP.'
          }
        },
        preconditions: [
          'Wykonaj kopię zapasową Infoblox Grid (`Grid > Grid Manager > Backup`) przed zmianą widoków DNS i kotwic zaufania.',
          'Potwierdź osiągalność co najmniej dwóch wewnętrznych kontrolerów AD DC (`10.1.10.10`, `10.1.10.11` + DC zapasowy) po UDP/TCP 53 z Infoblox.',
          'Potwierdź z zespołem partnera, że `172.30.5.53` celowo serwuje niepodpisaną strefę wewnętrzną przez prywatny tunel VPN.'
        ],
        riskWarning:
          'Przełączenie forwardera warunkowego w tryb `Forward-Only` całkowicie blokuje rezerwowe zapytania do rootów/rekurencji; przed usunięciem `8.8.8.8` zapewnij co najmniej dwa nadmiarowe AD DC w oddzielnych strefach awarii.',
        preventionSummary:
          'Nigdy nie mieszaj publicznych resolverów na listach wewnętrznych forwarderów warunkowych (wymagany `forward only`), weryfikuj wyjątki NTA przy każdym nowym połączeniu partnerskim split-DNS oraz monitoruj kanarkowo odpowiedzi wewnętrzne vs zewnętrzne VIP.'
      }
    }
  );

  // 14. f5-ltm-snat-exhaustion-health
  reg(
    'f5-ltm-snat-exhaustion-health',
    {
      title: 'Вичерпання портів SNAT Automap і флапінг HTTP-монітора на F5 BIG-IP LTM',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Під час пікового навантаження розпродажу (~70 000 одночасних зʼєднань) на віртуальному сервері vs_checkout_443 (203.0.113.99:443) користувачі отримують TCP Reset та HTTP 503. Водночас кожні 45 секунд усі здорові бекенди в пулі (10.60.20.11-14:8443) по черзі падають і піднімаються в LTM.',
        reportedTopology:
          'Клієнти з Інтернету -> F5 BIG-IP Active/Standby (`vs_checkout_443` зі SNAT Automap, Self-IP `10.60.20.2` на VLAN-Backend) -> Пул `pool_checkout_8443` (`10.60.20.11-14:8443`, Default GW: Core Switch `10.60.20.1`).',
        initialConstraints:
          'Не знімати термінацію TLS із F5 і не відкривати сервери 10.60.20.11-14 напряму в Інтернет. Під час акції не можна переводити шлюз серверів із комутатора ядра `.1` на Self-IP F5.'
      },
      stage2Probes: {
        'f5-probe-snat-ltm-log': {
          label: 'Перевірити /var/log/ltm і статистику портів SNAT-трансляції на BIG-IP',
          analysis:
            'Високосигнальна знахідка: `SNAT Automap` транслює всі 70 тис. сесій через ОДИН Self-IP (`10.60.20.2`), вичерпуючи ліміт ~64 тис. ефемерних портів TCP на бекенд (`01010201:3: Inet port exhaustion`)! Кожне спрацьовування монітора вибиває одного члена пулу й миттєво переповнює решту.'
        },
        'f5-probe-monitor-tcpdump': {
          label: 'Перевірити рядок запиту, таймери HTTP-монітора та трафік на бекенд',
          analysis:
            'Високосигнальна знахідка: агресивний монітор `5s/16s` бʼє у важкий маршрут бази даних `/checkout/db-health` без заголовків HTTP/1.1 `Host`/`Connection: close`, отримує таймаут під навантаженням і шле RST, хибно маркуючи живі вузли як DOWN.'
        },
        'f5-probe-failover-standby': {
          label: 'Перемкнути активний BIG-IP на резервний вузол Standby',
          analysis:
            'Марна проба (+10 хв MTTR): плаваючий Self-IP `10.60.20.2` переїжджає на інший вузол без змін — ліміт одного IP `SNAT Automap` і агресивний монітор повторюються ідентично.'
        },
        'f5-probe-clientssl': {
          label: 'Вимкнути TLS 1.3 у профілі clientssl на vs_checkout_443',
          analysis:
            'Марна проба (+8 хв MTTR): шифри на клієнтській стороні ніяк не впливають на кількість серверних IP у SNAT або затримку бекенд-проби `/checkout/db-health`.'
        }
      },
      stage3Hypotheses: {
        'f5-hyp-1': {
          label: 'Одноадресний `SNAT Automap` (10.60.20.2) вичерпав ~64 тис. ефемерних портів на пару IP:port, а агресивний монітор `5s/16s` до важкого `/checkout/db-health` вибиває навантажені вузли пулу.',
          feedback:
            'Підтверджено доказами етапу 2: `/var/log/ltm` фіксує `Inet port exhaustion on 10.60.20.2` (`63,480` зʼєднань), а `tcpdump` показує розрив монітора `mon_checkout_deep` через повільну БД.'
        },
        'f5-hyp-2': {
          label: 'На зовнішньому VLAN-Untrust спрацював апаратний захист від SYN-флуду.',
          feedback:
            'Спростовано доказами етапу 2: запити пройшли клієнтський рівень LTM TMM і дійшли до виділення серверного SNAT (`01010201:3`), де скінчилися порти.'
        },
        'f5-hyp-3': {
          label: 'Конфлікт ARP плаваючого Self-IP у мережі VLAN-Backend.',
          feedback:
            'Спростовано доказами етапу 2: монітор `mon_checkout_deep` стабільно встановлює HTTP-обмін із `10.60.20.12:8443` і натикається саме на затримку БД, а не на втрату L2 ARP.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5-act-safe': {
            label: 'Замінити `SNAT Automap` на `vs_checkout_443` на **SNAT Pool** із 6 адрес (розширивши запас портів у 6 разів) ТА змінити монітор на легкий `/healthz` із `HTTP/1.1`, `Connection: Close`, `interval 10 / timeout 31` (`3x+1`) і `slow-ramp-time`.',
            feedback:
              'Коректне детерміноване виправлення: збільшує доступність портів на кожен бекенд до ~380 000+ без зміни шлюзу серверів `.1` та усуває хибний флапінг під піковим навантаженням.'
          },
          'f5-act-snat-none': {
            label: 'Негайно виставити `source-address-translation { type none }` на `vs_checkout_443`.',
            feedback:
              'Ламає зворотну маршрутизацію й порушує обмеження: бекенди відповідають через Core Switch `10.60.20.1` в обхід F5, спричиняючи 100% асиметричних обривів.'
          },
          'f5-act-icmp-only': {
            label: 'Замінити HTTP-монітор на `gateway_icmp` (лише ping) і залишити `SNAT Automap`.',
            feedback:
              'Неповно й небезпечно: ping відповідає навіть при падінні Tomcat JVM, а вичерпання портів `SNAT Automap` на одному IP так і залишається.'
          }
        },
        preconditions: [
          'Зберегти UCS-резерв BIG-IP (`tmsh save sys ucs /var/local/ucs/pre-snat-fix.ucs`).',
          'Зарезервувати 6 вільних адрес у VLAN-Backend (`10.60.20.21-10.60.20.26`), перевіривши їхню відсутність в ARP/IPAM.',
          'Підтвердити, що ACL на бекендах дозволяють усю групу `10.60.20.21-26`.'
        ],
        riskWarning:
          'Заміна `automap` на `snatpool` діє лише для НОВИХ зʼєднань і не обриває поточні сесії на `10.60.20.2`; переконайтеся, що профіль HTTP вставляє заголовок `X-Forwarded-For` для збереження клієнтських IP.',
        preventionSummary:
          'Розраховувати розмір SNAT-пулу (`пікові_сесії_на_бекенд / 40000`) перед кожним запуском високонавантаженого VIP, дотримуватися правил `HTTP/1.1 Connection: Close` та `3x+1` у моніторах і налаштувати алерт на `01010201` у BIG-IP.'
      }
    },
    {
      title: 'Wyczerpanie portów SNAT Automap i flapowanie monitora HTTP na F5 BIG-IP LTM',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Podczas szczytowego obciążenia wyprzedaży (~70 000 jednoczesnych sesji) na serwerze wirtualnym vs_checkout_443 (203.0.113.99:443) klienci dostają TCP Reset i błędy HTTP 503. Co 45 sekund wszystkie cztery zdrowe serwery w puli (10.60.20.11-14:8443) cyklicznie zmieniają stan na Down/Up w LTM.',
        reportedTopology:
          'Klienci z Internetu -> Para F5 BIG-IP Active/Standby (`vs_checkout_443` ze SNAT Automap, Self-IP `10.60.20.2` w VLAN-Backend) -> Pula `pool_checkout_8443` (`10.60.20.11-14:8443`, Brama domyślna: Core Switch `10.60.20.1`).',
        initialConstraints:
          'Nie wyłączać terminacji TLS na F5 ani nie wystawiać serwerów 10.60.20.11-14 bezpośrednio do Internetu. Nie można przenosić bramy domyślnej serwerów z przełącznika rdzeniowego `.1` na F5 w trakcie sprzedaży.'
      },
      stage2Probes: {
        'f5-probe-snat-ltm-log': {
          label: 'Sprawdź /var/log/ltm i użycie portów translacji SNAT na BIG-IP',
          analysis:
            'Trafienie wysokosygnałowe: `SNAT Automap` kieruje wszystkie 70 tys. sesji przez JEDEN adres Self-IP (`10.60.20.2`), uderzając w limit ~64 tys. efemerycznych portów TCP na docelowy serwer (`01010201:3: Inet port exhaustion`)! Każdy spadek jednego członka puli natychmiast przepełnia pozostałe trzy.'
        },
        'f5-probe-monitor-tcpdump': {
          label: 'Zbadaj zapytanie monitora HTTP, timery oraz zrzut tcpdump do backendu',
          analysis:
            'Trafienie wysokosygnałowe: agresywny monitor `5s/16s` odpytuje ciężki endpoint bazodanowy `/checkout/db-health` bez nagłówków HTTP/1.1 `Host`/`Connection: close`, przekracza timeout pod obciążeniem i zrywa połączenie RST, oznaczając zdrowe węzły jako DOWN.'
        },
        'f5-probe-failover-standby': {
          label: 'Przełącz aktywną jednostkę BIG-IP na węzeł Standby',
          analysis:
            'Nieprzydatna sonda (+10 min MTTR): pływający adres Self-IP `10.60.20.2` przenosi się identycznie na drugi węzeł — wyczerpanie jednego adresu `SNAT Automap` oraz agresywny monitor działają tam dokładnie tak samo.'
        },
        'f5-probe-clientssl': {
          label: 'Wyłącz TLS 1.3 w profilu clientssl na vs_checkout_443',
          analysis:
            'Nieprzydatna sonda (+8 min MTTR): negocjacja szyfrów po stronie klienta nie ma wpływu na liczbę adresów SNAT po stronie serwerowej ani na czas odpowiedzi `/checkout/db-health`.'
        }
      },
      stage3Hypotheses: {
        'f5-hyp-1': {
          label: 'Jednoadresowy `SNAT Automap` (10.60.20.2) wyczerpał ~64 tys. portów efemerycznych na serwer docelowy, a agresywny monitor `5s/16s` dla ciężkiego `/checkout/db-health` wywołuje flapowanie obciążonych członków puli.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `/var/log/ltm` wyraźnie zgłasza `Inet port exhaustion on 10.60.20.2` (`63,480` połączeń), a `tcpdump` ujawnia przekroczenia czasu przez monitor `mon_checkout_deep`.'
        },
        'f5-hyp-2': {
          label: 'Ochrona przed SYN-flood na zewnętrznym VLAN-Untrust odrzuca nowych kupujących.',
          feedback:
            'Obalone dowodami z etapu 2: ruch przeszedł przez frontend TMM i dotarł aż do alokacji SNAT po stronie backendu (`01010201:3`), gdzie zabrakło portów.'
        },
        'f5-hyp-3': {
          label: 'Konflikt ARP pływającego Self-IP na VLAN-Backend.',
          feedback:
            'Obalone dowodami z etapu 2: monitor `mon_checkout_deep` bez problemu wymienia pakiety HTTP z `10.60.20.12:8443` i napotyka wyłącznie opóźnienie bazy danych, a nie utratę ARP.'
        }
      },
      stage4Remediation: {
        actions: {
          'f5-act-safe': {
            label: 'Zastąp `SNAT Automap` na `vs_checkout_443` przez 6-adresowy **SNAT Pool** (6-krotne zwiększenie puli portów) ORAZ zmień monitor na lekki `/healthz` z `HTTP/1.1`, `Connection: Close`, `interval 10 / timeout 31` (`3x+1`) i `slow-ramp-time`.',
            feedback:
              'Poprawne deterministyczne rozwiązanie: zwiększa pojemność SNAT na każdy backend do ponad 380 000 portów przy zachowaniu bramy `.1` oraz eliminuje fałszywe alarmy monitora pod obciążeniem.'
          },
          'f5-act-snat-none': {
            label: 'Ustaw natychmiast `source-address-translation { type none }` na `vs_checkout_443`.',
            feedback:
              'Zrywa ruch powrotny i łamie ograniczenie: serwery odpowiadają przez Core Switch `10.60.20.1` z pominięciem F5, co daje 100% asymetrycznych błędów.'
          },
          'f5-act-icmp-only': {
            label: 'Zamień monitor HTTP na samo `gateway_icmp` (ping) przy zachowaniu `SNAT Automap`.',
            feedback:
              'Niepełne i niebezpieczne: ping odpowiada mimo zawieszenia JVM Tomcata, a wyczerpanie portów na jednym IP `SNAT Automap` pozostaje nierozwiązane.'
          }
        },
        preconditions: [
          'Zapisz archiwum UCS BIG-IP (`tmsh save sys ucs /var/local/ucs/pre-snat-fix.ucs`).',
          'Zarezerwuj 6 wolnych adresów w VLAN-Backend (`10.60.20.21-10.60.20.26`), potwierdzając ich brak w ARP/IPAM.',
          'Upewnij się, że zapory i listy serwerów zezwalają na cały zakres `10.60.20.21-26`.'
        ],
        riskWarning:
          'Zmiana `automap` na `snatpool` dotyczy nowych połączeń bez przerywania istniejących sesji na `10.60.20.2`; zweryfikuj aktywne wstawianie nagłówka `X-Forwarded-For` w profilu HTTP dla rejestracji IP klienta.',
        preventionSummary:
          'Szacuj rozmiar puli SNAT (`szczytowe_sesje_na_backend / 40000`) przed uruchomieniem dużych VIP-ów, stosuj `HTTP/1.1 Connection: Close` i zasadę `3x+1` w monitorach oraz ustaw alert na ID `01010201` w syslogu BIG-IP.'
      }
    }
  );

  // 15. fortigate-sdwan-sla-brownout
  reg(
    'fortigate-sdwan-sla-brownout',
    {
      title: 'Деградація FortiGate SD-WAN Performance SLA (packet-loss brownout) і дроп промислового мультикасту PIM-SM',
      severity: 'P1 - Критичний',
      stage1: {
        ticketSummary:
          'Завод PL-BIE зазнає сильних затримок ERP через FortiGate 200F SD-WAN: оператор фіксує 14% втрат пакетів у MPLS-мережі, проте FortiGate утримує весь ERP-трафік на `wan1` (MPLS) замість перемикання на здоровий `wan2` (DIA IPsec). Водночас мультикаст-потоки SCADA (`239.10.20.30`) між `port5` (OT-Sensors) і `port6` (Control-Room) зникають за 120 секунд.',
        reportedTopology:
          'FortiGate 200F заводу PL-BIE (`wan1` MPLS через локальний CE `192.0.2.1` + `wan2` DIA IPsec `HQ-IPsec2` -> Loopback HQ `10.255.0.1`; `port5` OT-Sensors `10.61.5.0/24` -> `port6` Control-Room `10.61.6.0/24`).',
        initialConstraints:
          'Заборонено обʼєднувати `port5` (OT-Sensors) та `port6` (Control-Room) у плоский L2-комутатор/VLAN. Не можна дозволяти необмежений `any-to-any` мультикаст між зонами.'
      },
      stage2Probes: {
        'fgt-probe-sdwan-health': {
          label: 'Перевірити показники SD-WAN health-check SLA, цілі проб і правила service4',
          analysis:
            'Високосигнальна знахідка: `SLA_HQ_ERP` зондує `192.0.2.1` (сусідній MPLS CE маршрутизатор за 1 стрибок), а не віддалений HQ `10.255.0.1`! Тому `wan1` показує фальшиві `0% втрат` під час 14% аварії всередині MPLS-хмари, а `HQ-IPsec2` взагалі не бачить `192.0.2.1`.'
        },
        'fgt-probe-pim-mcast': {
          label: 'Перевірити стан сусідів PIM-SM / RP і політики мультикасту на FortiGate',
          analysis:
            'Високосигнальна знахідка: після розділення `port5` і `port6` на маршрутизовані L3-зони FortiGate маршрутизація мультикасту (`PIM-SM` + RP) та `firewall multicast-policy` не були налаштовані, через що міжзонні потоки `239.10.20.30` блокуються.'
        },
        'fgt-probe-clear-sessions': {
          label: 'Глобально очистити всі активні сесії на FortiGate',
          analysis:
            'Марна проба (+9 хв MTTR): очищення сесій обриває робочі транзакції ERP і SCADA, а нові сесії одразу повертаються на `wan1`, бо проба досі рапортує `0% втрат` на `192.0.2.1`.'
        },
        'fgt-probe-disable-npu': {
          label: 'Вимкнути апаратне прискорення NPU на політиці SD-WAN',
          analysis:
            'Марна проба (+11 хв MTTR): вимкнення ASIC-офлоаду лише піднімає навантаження CPU з 8% до 44%, не виправляючи ані сліпу ціль SLA, ані відсутній PIM-SM.'
        }
      },
      stage3Hypotheses: {
        'fgt-hyp-1': {
          label: 'SD-WAN SLA зондує локальний CE-шлюз (192.0.2.1) замість віддаленого HQ (10.255.0.1), ігноруючи 14% втрат у ядрі MPLS, а міжзонний мультикаст SCADA падає через вимкнений `multicast-routing` (PIM-SM) і відсутній `multicast-policy`.',
          feedback:
            'Підтверджено доказами етапу 2: `diagnose sys sdwan health-check` фіксує `server=192.0.2.1` з `0% втрат` на `wan1`, а `show router multicast` і `multicast-policy` підтверджують відсутність PIM-SM та дозволу.'
        },
        'fgt-hyp-2': {
          label: 'На тунелі DIA IPsec `HQ-IPsec2` не пройшла фаза 1 IKEv2 з HQ.',
          feedback:
            'Спростовано доказами етапу 2: `HQ-IPsec2` позначено як `dead` лише тому, що `SLA_HQ_ERP` намагався пінгувати локальний шлюз MPLS `192.0.2.1` крізь оверлей DIA.'
        },
        'fgt-hyp-3': {
          label: 'Помилка IGMP snooping на комутаторі `port5` перетворила `239.10.20.30` на широкомовний шторм.',
          feedback:
            'Спростовано доказами етапу 2: `port5` і `port6` — це окремі L3-інтерфейси на FortiGate, де саме `set multicast-routing disable` блокує міжзонну маршрутизацію.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgt-act-safe': {
            label: 'Перенацілити `SLA_HQ_ERP` на віддалений loopback HQ `10.255.0.1` через обидва канали зі суворими порогами (`packet-loss 2`, `latency 100`) і гістерезисом, ТА увімкнути `PIM-SM` + точковий `multicast-policy` лише для `239.10.20.30/32` (`port5 -> port6`).',
            feedback:
              'Коректне детерміноване виправлення: вимірює реальну наскрізну якість до HQ (перемикаючи на `HQ-IPsec2`) і зберігає сувору L3-сегментацію Purdue між OT-датчиками та диспетчерською.'
          },
          'fgt-act-bridge-ot': {
            label: 'Обʼєднати `port5` і `port6` у програмний switch-інтерфейс (`set type switch`) для вільного L2-мультикасту.',
            feedback:
              'Порушує вимоги Purdue/IEC 62443: руйнує L3-сегментацію між OT-датчиками та робочими станціями операторів.'
          },
          'fgt-act-allowall-mcast': {
            label: 'Назавжди вимкнути `wan1` і дозволити `224.0.0.0/4` на всіх інтерфейсах у `multicast-policy`.',
            feedback:
              'Небезпечно й надлишково: позбавляє канал резервування після відновлення MPLS та відкриває мультикаст-флудінг крізь усі зони включно з WAN.'
          }
        },
        preconditions: [
          'Зберегти резервну копію конфігурації FortiGate (`execute backup config flash pre-sdwan-mcast.cfg`).',
          'Переконатися, що loopback `10.255.0.1` на HQ FortiGate відповідає на ICMP/TWAMP проби через обидва канали (`wan1` і `HQ-IPsec2`).',
          'Звірити точну групу SCADA `239.10.20.30/32`, джерела `10.61.5.0/24` та отримувачів `10.61.6.0/24`.'
        ],
        riskWarning:
          'Задайте коректні таймери гістерезису (`interval 1000`, `failtime 5`, `recoverytime 10`), щоб короткочасний джитер не викликав постійного перестрибування сесій між `wan1` і `wan2`.',
        preventionSummary:
          'Заборонити IP-адреси сусіднього CE-шлюзу в шаблонах FortiManager SD-WAN SLA (вимагати віддалений loopback HQ) і додавати регресійні перевірки PIM-SM + `multicast-policy` при переведенні ОТ-мереж на сегментовані межі Purdue.'
      }
    },
    {
      title: 'Degradacja FortiGate SD-WAN Performance SLA (brownout) i utrata przemysłowego multicastu PIM-SM',
      severity: 'P1 - Krytyczny',
      stage1: {
        ticketSummary:
          'Zakład PL-BIE zgłasza duże opóźnienia ERP przez FortiGate 200F SD-WAN mimo że operator MPLS potwierdza 14% utraty pakietów — FortiGate nadal utrzymuje wszystkie sesje ERP na `wan1` (MPLS) zamiast przełączyć ruch na zdrowy `wan2` (DIA IPsec). Jednocześnie strumień multicast SCADA (`239.10.20.30`) między `port5` (OT-Sensors) i `port6` (Control-Room) zanika po 120 sekundach.',
        reportedTopology:
          'FortiGate 200F zakładu PL-BIE (`wan1` MPLS przez lokalny CE `192.0.2.1` + `wan2` DIA IPsec `HQ-IPsec2` -> Loopback HQ `10.255.0.1`; `port5` OT-Sensors `10.61.5.0/24` -> `port6` Control-Room `10.61.6.0/24`).',
        initialConstraints:
          'Nie wolno łączyć `port5` (OT-Sensors) i `port6` (Control-Room) w jeden płaski przełącznik L2/VLAN. Zabronione jest otwieranie nieograniczonego multicastu `any-to-any` między strefami.'
      },
      stage2Probes: {
        'fgt-probe-sdwan-health': {
          label: 'Sprawdź pomiary SD-WAN health-check SLA, cele sond i reguły service4',
          analysis:
            'Trafienie wysokosygnałowe: `SLA_HQ_ERP` odpytuje `192.0.2.1` (lokalny router CE MPLS oddalony o 1 skok), zamiast zdalnego respondera HQ `10.255.0.1`! W efekcie `wan1` raportuje fałszywe `0% strat` przy 14% awarii głęboko w rdzeniu MPLS, a `HQ-IPsec2` nie osiąga lokalnego `192.0.2.1`.'
        },
        'fgt-probe-pim-mcast': {
          label: 'Zweryfikuj sąsiadów PIM-SM / RP oraz polityki multicast na FortiGate',
          analysis:
            'Trafienie wysokosygnałowe: po odseparowaniu `port5` i `port6` jako routowanych stref L3 na FortiGate nie włączono routingu multicast (`PIM-SM` + RP) ani `firewall multicast-policy`, przez co międzystrefowy ruch `239.10.20.30` jest odrzucany.'
        },
        'fgt-probe-clear-sessions': {
          label: 'Wyczyść globalnie wszystkie aktywne sesje na FortiGate',
          analysis:
            'Nieprzydatna sonda (+9 min MTTR): zrywa pracujące sesje ERP i SCADA na zakładzie, a nowe sesje natychmiast wybierają `wan1`, ponieważ sonda lokalnego CE wciąż pokazuje `0% strat`.'
        },
        'fgt-probe-disable-npu': {
          label: 'Wyłącz akcelerację sprzętową NPU na polityce SD-WAN',
          analysis:
            'Nieprzydatna sonda (+11 min MTTR): wyłączenie akceleracji ASIC podnosi jedynie użycie CPU z 8% do 44% bez naprawy błędnego celu SLA czy brakującego PIM-SM.'
        }
      },
      stage3Hypotheses: {
        'fgt-hyp-1': {
          label: 'Sonda SD-WAN SLA bada lokalną bramę CE (192.0.2.1) zamiast zdalnego HQ (10.255.0.1), nie widząc 14% strat w rdzeniu MPLS, a międzystrefowy multicast SCADA ginie z powodu wyłączonego `multicast-routing` (PIM-SM) i braku `multicast-policy`.',
          feedback:
            'Potwierdzone dowodami z etapu 2: `diagnose sys sdwan health-check` wskazuje `server=192.0.2.1` z `0% strat` na `wan1`, a `show router multicast` i `multicast-policy` potwierdzają brak PIM-SM oraz reguły zezwalającej.'
        },
        'fgt-hyp-2': {
          label: 'Tunel DIA IPsec `HQ-IPsec2` nie zestawił 1. fazy IKEv2 z centralą HQ.',
          feedback:
            'Obalone dowodami z etapu 2: `HQ-IPsec2` oznaczono jako `dead` wyłącznie dlatego, że `SLA_HQ_ERP` próbował pingować lokalną bramę MPLS `192.0.2.1` przez nakładkę DIA.'
        },
        'fgt-hyp-3': {
          label: 'Błąd IGMP snooping na przełączniku `port5` wywołał burzę rozgłoszeniową dla `239.10.20.30`.',
          feedback:
            'Obalone dowodami z etapu 2: `port5` i `port6` są oddzielnymi interfejsami L3 rozdzielonymi przez FortiGate, gdzie to właśnie `set multicast-routing disable` blokuje przekazywanie między strefami.'
        }
      },
      stage4Remediation: {
        actions: {
          'fgt-act-safe': {
            label: 'Skieruj `SLA_HQ_ERP` na zdalny loopback HQ `10.255.0.1` przez oba łącza z progami (`packet-loss 2`, `latency 100`) i histerezą ORAZ włącz `PIM-SM` + precyzyjny `multicast-policy` wyłącznie dla `239.10.20.30/32` (`port5 -> port6`).',
            feedback:
              'Poprawne deterministyczne rozwiązanie: mierzy rzeczywistą jakość ścieżki do HQ (płynnie przełączając na `HQ-IPsec2`) i utrzymuje pełną izolację warstw Purdue między czujnikami OT a sterownią.'
          },
          'fgt-act-bridge-ot': {
            label: 'Zmostkuj `port5` i `port6` w programowy przełącznik (`set type switch`), aby multicast L2 przechodził swobodnie.',
            feedback:
              'Narusza wymogi Purdue/IEC 62443: likwiduje segmentację L3 między czujnikami OT a stacjami dyspozytorskimi.'
          },
          'fgt-act-allowall-mcast': {
            label: 'Wyłącz trwale `wan1` i otwórz `224.0.0.0/4` między wszystkimi interfejsami w `multicast-policy`.',
            feedback:
              'Niebezpieczne i zbyt permisywne: trwale odbiera przepustowość MPLS po naprawie łącza i otwiera zalewanie multicastem przez wszystkie strefy w tym WAN.'
          }
        },
        preconditions: [
          'Zapisz kopię konfiguracji FortiGate (`execute backup config flash pre-sdwan-mcast.cfg`).',
          'Potwierdź, że loopback HQ FortiGate `10.255.0.1` odpowiada na sondy ICMP/TWAMP przez oba tory (`wan1` oraz `HQ-IPsec2`).',
          'Zweryfikuj dokładny adres grupy SCADA `239.10.20.30/32`, źródła `10.61.5.0/24` i odbiorców `10.61.6.0/24`.'
        ],
        riskWarning:
          'Skonfiguruj histerezę przełączania (`interval 1000`, `failtime 5`, `recoverytime 10`), aby chwilowy jitter nie powodował ciągłych przeskoków sesji między `wan1` a `wan2`.',
        preventionSummary:
          'Zakaż stosowania adresów sąsiednich bram CE w szablonach FortiManager SD-WAN SLA (wymagaj zdalnych loopbacków w HQ) i włącz weryfikację PIM-SM + `multicast-policy` przy każdej modernizacji płaskich sieci OT do izolowanych stref Purdue.'
      }
    }
  );
})();
