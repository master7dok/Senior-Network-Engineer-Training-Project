// Polish overlays for remaining 15 cloud topics (aws-acl-return .. gcp-proxy-subnet).
(function () {
  'use strict';

  const root = (window.LEARNING_I18N ??= {});
  const pl = (root.pl ??= { vendors: {} });
  pl.vendors ??= {};
  pl.vendors.cloud ??= { topics: {} };
  pl.vendors.cloud.topics ??= {};

  Object.assign(pl.vendors.cloud.topics, {
    'aws-acl-return': {
      title: 'AWS • Wyśledź bezstanową awarię portu zwrotnego',
      overview: 'Grupy bezpieczeństwa śledzą dozwolone połączenia. Sieciowa lista ACL podsieci ocenia uporządkowane reguły niezależnie w każdym kierunku. Zezwolenie dla portu nasłuchu serwera nie mówi nic o odpowiedzi kierowanej na port wybrany przez klienta.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'AWS · CLI v2 · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Ponownie powiąż pierwotną listę ACL przed usunięciem reguł testowych. Zweryfikuj inne obciążenie w tej samej podsieci, ponieważ zasięg ACL obejmuje więcej niż jeden ENI.'
        }
      ],
      architectureDetails: [
        'Klient 10.1.1.8:54122 → granica podsieci → 10.1.2.9:443. Grupa bezpieczeństwa serwera dopuszcza klienta, a zapora systemu gościa zezwala na HTTPS.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium',
        'Offline Python · Zmień port efemeryczny, przetestuj węższy zakres zwrotny i obserwuj pierwszą pasującą regułę.'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Przechwycenie po stronie serwera widzi SYN i generuje SYN-ACK. Rekord Flow Log: 10.1.2.9 10.1.1.8 443 54122 6 REJECT.',
          causes: [
            'Docelowy port klienta zmienia się na ścieżce powrotnej. Sprawdź listę ACL powiązaną z właściwą podsiecią. Samo odrzucenie w Flow Log nie wskazuje bezpośrednio reguły blokującej.'
          ],
          resolution: [
            'Użyj jednorazowych VM ze znanym nasłuchem HTTPS. Wyeksportuj powiązania obu podsieci. Odtwórz dostarczoną listę ACL wyłącznie w podsieci testowej.',
            'Dodaj zawężoną regułę zwrotną dla zmierzonego zakresu. Wyślij kilka nowych żądań i zweryfikuj porty źródłowe w logach. Udowodnij, że niepowiązana usługa pozostaje zablokowana.',
            'Oczekiwane dowody (symulacja) · Krotka odpowiedzi kończy się na porcie 54122. Reguła wychodząca zezwalająca na zweryfikowany zakres efemeryczny klienta ponad odpowiednim blokowaniem przepuszcza odpowiedź.',
            'Ponownie powiąż pierwotną listę ACL przed usunięciem reguł testowych. Zweryfikuj inne obciążenie w tej samej podsieci, ponieważ zasięg ACL obejmuje więcej niż jeden ENI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego po zaostrzeniu zabezpieczeń podsieci zawodzą tylko niektórzy klienci?',
          a: 'Ich zakresy portów efemerycznych mogą różnie przecinać reguły zezwoleń wychodzących. Porównaj udane i nieudane krotki według systemu operacyjnego oraz ewentualnej translacji po drodze.'
        },
        {
          q: 'Czy zezwolenie przychodzące w grupie bezpieczeństwa może nadpisać blokadę wychodzącą ACL?',
          a: 'Nie. Oba niezależne mechanizmy muszą zezwolić na przejście ruchu. Grupa bezpieczeństwa śledzi odpowiedzi, ale nie zmienia bezstanowej decyzji ACL podsieci.'
        }
      ],
      labExercise: {
        title: 'AWS • Wyśledź bezstanową awarię portu zwrotnego',
        objectives: [
          'Symulacja · Przechwycenie po stronie serwera widzi SYN i generuje SYN-ACK. Rekord Flow Log: 10.1.2.9 10.1.1.8 443 54122 6 REJECT.',
          'Oczekiwane dowody (symulacja) · Krotka odpowiedzi kończy się na porcie 54122. Reguła wychodząca zezwalająca na zweryfikowany zakres efemeryczny klienta ponad odpowiednim blokowaniem przepuszcza odpowiedź.'
        ],
        steps: [
          'Użyj jednorazowych VM ze znanym nasłuchem HTTPS. Wyeksportuj powiązania obu podsieci. Odtwórz dostarczoną listę ACL wyłącznie w podsieci testowej.',
          'Dodaj zawężoną regułę zwrotną dla zmierzonego zakresu. Wyślij kilka nowych żądań i zweryfikuj porty źródłowe w logach. Udowodnij, że niepowiązana usługa pozostaje zablokowana.',
          'Opcjonalne ćwiczenie offline · Zmień port efemeryczny, przetestuj węższy zakres zwrotny i obserwuj pierwszą pasującą regułę. Uruchom python acl_trace.py w katalogu roboczym, porównaj wyjście z wzorcem i przywróć pobrany przykład:\n100 allow\n* deny\n110 allow\n* deny',
          'Ponownie powiąż pierwotną listę ACL przed usunięciem reguł testowych. Zweryfikuj inne obciążenie w tej samej podsieci, ponieważ zasięg ACL obejmuje więcej niż jeden ENI.'
        ]
      }
    },
    'aws-nat-ports': {
      title: 'AWS • Zaplanuj budżet alokacji portów NAT gateway na cel',
      overview: 'Połączenia z wielu hostów mogą zbiegać się do jednego docelowego IP, portu i protokołu. Adres IPv4 w NAT gateway obsługuje do 55 000 jednoczesnych połączeń na unikalny cel. Oceniaj najruchliwszą krotkę i liczbę przydzielonych adresów niezależnie od przepustowości.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'AWS · CLI v2 · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Cofnij testowe ustawienie współbieżności aplikacji. Wygaszaj połączenia przed usunięciem dodatkowego adresu i potwierdź zatwierdzenie każdego pozostałego źródła.'
        }
      ],
      architectureDetails: [
        'Workery 10.2.8.0/24 → publiczny NAT gateway → partner 198.51.100.40 TCP/443. Adres reprezentuje wyłącznie syntetycznego partnera.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium',
        'Offline Python · Przenieś 40 workerów do innego celu, a następnie zmniejsz współbieżność na workera i przelicz szczytowe zapotrzebowanie.'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · ErrorPortAllocation Sum 84 w ciągu pięciu minut. Inne docelowe API nadal działają. Brak zmian tras.',
          causes: [
            'Sprawdź ponowne użycie połączeń, wzmacnianie ponowień po stronie klienta oraz koncentrację na jednym celu. Wylistowanie metryki ujawnia jej wymiary; sprawdź faktyczną wartość Sum w CloudWatch.'
          ],
          resolution: [
            'Oblicz minimalną liczbę adresów dla górnego progu. Porównaj z pulą połączeń po 80 połączeń na workera.',
            'W środowisku sandbox sprawdź przypisane adresy i zamodeluj drugi adres wychodzący IP. Zweryfikuj białą listę partnera przed włączeniem i ustaw alert dla niezerowych błędów.',
            'Oczekiwane dowody (symulacja) · 64 000 jednoczesnych połączeń przekracza pojemność jednego adresu. Dwa adresy dają teoretycznie 110 000 dla tej krotki. Rzeczywiste limity i kwoty bramki zweryfikuj osobno.',
            'Cofnij testowe ustawienie współbieżności aplikacji. Wygaszaj połączenia przed usunięciem dodatkowego adresu i potwierdź zatwierdzenie każdego pozostałego źródła.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego średnia przepływność bajtowa bramy jest słabym sygnałem wyczerpania portów?',
          a: 'Wiele krótkich, współbieżnych żądań potrafi wyczerpać translacje bez nasycenia pasma. Analizuj błędy alokacji portów, krotkę docelową i współczynnik ponownego użycia połączeń.'
        },
        {
          q: 'Czy dodanie drugiego NAT gateway automatycznie podzieli te sesje?',
          a: 'Trasa w podsieci wskazuje jeden wybrany cel. Zaplanuj osobne powiązania tablic tras lub dodatkowe adresy na bramie i zweryfikuj widoczne adresy źródłowe.'
        }
      ],
      labExercise: {
        title: 'AWS • Zaplanuj budżet alokacji portów NAT gateway na cel',
        objectives: [
          'Symulacja · ErrorPortAllocation Sum 84 w ciągu pięciu minut. Inne docelowe API nadal działają. Brak zmian tras.',
          'Oczekiwane dowody (symulacja) · 64 000 jednoczesnych połączeń przekracza pojemność jednego adresu. Dwa adresy dają teoretycznie 110 000 dla tej krotki. Rzeczywiste limity i kwoty bramki zweryfikuj osobno.'
        ],
        steps: [
          'Oblicz minimalną liczbę adresów dla górnego progu. Porównaj z pulą połączeń po 80 połączeń na workera.',
          'W środowisku sandbox sprawdź przypisane adresy i zamodeluj drugi adres wychodzący IP. Zweryfikuj białą listę partnera przed włączeniem i ustaw alert dla niezerowych błędów.',
          'Opcjonalne ćwiczenie offline · Przenieś 40 workerów do innego celu, zmniejsz współbieżność i uruchom python mapping_budget.py w katalogu roboczym:\n2\n2\n1',
          'Cofnij testowe ustawienie współbieżności aplikacji. Wygaszaj połączenia przed usunięciem dodatkowego adresu i potwierdź zatwierdzenie każdego pozostałego źródła.'
        ]
      }
    },
    'aws-drain': {
      title: 'AWS • Wygaszaj długie żądania podczas wdrożenia za ALB',
      overview: 'Usunięcie celu z wyboru nowych żądań i zakończenie jego procesu to odrębne działania. Load balancer może czekać na trwającą obsługę, lecz orkiestrator może wcześniej zamknąć aplikację.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'AWS · CLI v2 · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Zarejestruj sprawdzony cel, poczekaj na status healthy i wykonaj pełny raport przed wycofaniem węzła B. Przywróć pierwotny czas wygaszania.'
        }
      ],
      architectureDetails: [
        'Klient → nasłuch HTTPS na ALB → grupa docelowa → A 10.3.1.10 lub B 10.3.2.10. Oba węzły uruchamiają instrumentowany handler laboratoryjny.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Podczas wdrożeń zawodzą wyłącznie długie raporty. Węzeł A się wygasza, podczas gdy B pozostaje zdrowy.',
          causes: [
            'Skoreluj znaczniki czasu logów ALB, identyfikatory żądań backendu i moment wyjścia procesu. Oddziel zamknięcie aplikacji od limitu bezczynności połączenia przez okresowe odpowiedzi w handlerze.'
          ],
          resolution: [
            'Utrzymaj wystarczającą zdrową pojemność na B. Uruchom jedno wolne żądanie na A, wyrejestruj A i zanotuj kierowanie nowych żądań.',
            'Powtórz test z wyłączeniem procesu dopiero po wygaszeniu aplikacji. Porównaj ukończenie, przekroczenie czasu i dostępną pojemność. Przetestuj wycofanie, gdy A jest jeszcze dostępny.',
            'Oczekiwane dowody (symulacja) · W chwili t=35 proces kończy pracę o 40 sekund za wcześnie. Przy łagodnym zamknięciu i wystarczającym limicie bezczynności żądanie kończy się na A, a nowy ruch trafia na B.',
            'Zarejestruj sprawdzony cel, poczekaj na status healthy i wykonaj pełny raport przed wycofaniem węzła B. Przywróć pierwotny czas wygaszania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wygaszany cel bywa nadal widoczny na liście po ustaniu ruchu?',
          a: 'Wyświetlany stan może utrzymywać się przez czas opóźnienia wyrejestrowania. Oprócz etykiety płaszczyzny sterowania sprawdzaj liczniki połączeń aplikacji i zakończenia żądań.'
        },
        {
          q: 'Czym powinna różnić się gotowość (readiness) od sygnału łagodnego zamknięcia?',
          a: 'Gotowość steruje przyjmowaniem nowej pracy. Sygnał zamknięcia musi pozwolić na ukończenie trwających żądań przy zachowaniu górnego limitu czasu zwalniania zasobów.'
        }
      ],
      labExercise: {
        title: 'AWS • Wygaszaj długie żądania podczas wdrożenia za ALB',
        objectives: [
          'Symulacja · Podczas wdrożeń zawodzą wyłącznie długie raporty. Węzeł A się wygasza, podczas gdy B pozostaje zdrowy.',
          'Oczekiwane dowody (symulacja) · W chwili t=35 proces kończy pracę o 40 sekund za wcześnie. Przy łagodnym zamknięciu i wystarczającym limicie bezczynności żądanie kończy się na A, a nowy ruch trafia na B.'
        ],
        steps: [
          'Utrzymaj wystarczającą zdrową pojemność na B. Uruchom jedno wolne żądanie na A, wyrejestruj A i zanotuj kierowanie nowych żądań.',
          'Powtórz test z wyłączeniem procesu dopiero po wygaszeniu aplikacji. Porównaj ukończenie, przekroczenie czasu i dostępną pojemność. Przetestuj wycofanie, gdy A jest jeszcze dostępny.',
          'Zarejestruj sprawdzony cel, poczekaj na status healthy i wykonaj pełny raport przed wycofaniem węzła B. Przywróć pierwotny czas wygaszania.'
        ]
      }
    },
    'aws-forward': {
      title: 'AWS • Diagnozuj hybrydowy DNS po powiązaniach reguł i źródle endpointów',
      overview: 'Reguły wychodzące Route 53 Resolver wybierają sufiks i przekazują zapytania przez ENI endpointów. Osiągalność endpointu nie przypisuje reguły automatycznie do każdego VPC. Nadrzędny serwer DNS widzi adresy ENI endpointu.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'AWS · CLI v2 · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Usuń tymczasowe powiązanie przed skasowaniem reguły oraz dedykowanych endpointów. Potwierdź, że strefy produkcyjne nie uczestniczyły w ćwiczeniu.'
        }
      ],
      architectureDetails: [
        'Obciążenie 10.4.0.20 → resolver VPC → wychodzące endpointy 10.4.1.8 i 10.4.2.8 → łącze hybrydowe → DNS 192.0.2.53.',
        'Zaprojektuj współdzielone przekazywanie dla trzech VPC aplikacyjnych z dwiema domenami awarii. Wskaż dystrybucję reguł, własność, detekcję awarii i zapobieganie pętlom.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki w przód i powrotu, izolację awarii oraz mierzalną bramkę wycofania.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Jedno VPC otrzymuje NXDOMAIN, mimo że VM potrafi odpytać nadrzędny DNS bezpośrednio. Lista powiązań reguły wymienia tylko inne VPC.',
          causes: [
            'Bezpośrednie zapytanie DNS omija zamierzony łańcuch przekazywania. Przed zmianą list ACL sieci WAN sprawdź sufiks, powiązania reguł oraz prywatne strefy hostowane.'
          ],
          resolution: [
            'Utwórz prywatny rekord testowy wskazujący na 192.0.2.80. Odpytaj go przez domyślny resolver w dwóch VPC testowych i porównaj powiązania reguł.',
            'Powiąż wyłącznie docelowe VPC testowe i odczekaj na wygaśnięcie bufora odpowiedzi negatywnej. Zweryfikuj, że niezależny sufiks publiczny korzysta z dotychczasowej ścieżki.',
            'Oczekiwane dowody (symulacja) · Oba transporty rozwiązują kontrolowany rekord. Logi po stronie resolvera wskazują dozwolony adres IP endpointu; w miarę możliwości przetestuj osobno każdy endpoint.',
            'Usuń tymczasowe powiązanie przed skasowaniem reguły oraz dedykowanych endpointów. Potwierdź, że strefy produkcyjne nie uczestniczyły w ćwiczeniu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego logi serwera nadrzędnego pokazują inny IP niż inicjująca VM?',
          a: 'Przekazywanie generuje nowe zapytanie z interfejsu ENI endpointu. Koreluj adresy endpointów, nazwę, typ rekordu i czas UTC.'
        },
        {
          q: 'Dlaczego testować TCP, skoro zwykłe odpowiedzi są małe?',
          a: 'Obcięte pakiety (TC bit) lub większe odpowiedzi wymagają TCP. Ścieżka działająca wyłącznie po UDP może ukrywać sporadyczną awarię do momentu zmiany rozmiaru rekordu.'
        }
      ],
      labExercise: {
        title: 'AWS • Diagnozuj hybrydowy DNS po powiązaniach reguł i źródle endpointów',
        objectives: [
          'Symulacja · Jedno VPC otrzymuje NXDOMAIN, mimo że VM potrafi odpytać nadrzędny DNS bezpośrednio. Lista powiązań reguły wymienia tylko inne VPC.',
          'Oczekiwane dowody (symulacja) · Oba transporty rozwiązują kontrolowany rekord. Logi po stronie resolvera wskazują dozwolony adres IP endpointu; w miarę możliwości przetestuj osobno każdy endpoint.'
        ],
        steps: [
          'Utwórz prywatny rekord testowy wskazujący na 192.0.2.80. Odpytaj go przez domyślny resolver w dwóch VPC testowych i porównaj powiązania reguł.',
          'Powiąż wyłącznie docelowe VPC testowe i odczekaj na wygaśnięcie bufora odpowiedzi negatywnej. Zweryfikuj, że niezależny sufiks publiczny korzysta z dotychczasowej ścieżki.',
          'Usuń tymczasowe powiązanie przed skasowaniem reguły oraz dedykowanych endpointów. Potwierdź, że strefy produkcyjne nie uczestniczyły w ćwiczeniu.'
        ]
      }
    },
    'aws-s3-path': {
      title: 'AWS • Przenieś dostęp do S3 na gateway endpoint',
      overview: 'Gateway endpoint wiąże zarządzaną przez AWS trasę z listą prefiksów z wybranymi tablicami tras. Dostęp do S3 zmienia ścieżkę bez prywatnego adresu w DNS. Polityka endpointu ogranicza żądania równolegle z politykami zasobu i tożsamości.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'AWS · CLI v2 · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć testowe powiązanie tablicy tras wraz z polityką. Połącz ponownie przerwanych klientów i usuń jednorazowe zasoby po zebraniu dowodów.'
        }
      ],
      architectureDetails: [
        'Obciążenie 10.5.0.8 → tablica tras podsieci → regionalny S3 gateway endpoint → jednorazowy bucket.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Po powiązaniu obiekt zwraca HTTP 403, choć trasa przez NAT nadal istnieje, a DNS działa poprawnie.',
          causes: [
            'Bardziej szczegółowa trasa usługi wygrywa z trasą domyślną. Kod 403 oznacza odmowę autoryzacji — sprawdź jawne zakazy (deny) oraz warunki source-IP zakładające publiczny adres NAT.'
          ],
          resolution: [
            'Użyj syntetycznego obiektu oraz roli testowej mającej już uprawnienia odczytu. Zapisz poprzedni udany wynik i zatrzymaj długotrwałe transfery.',
            'Powiąż jedną tablicę tras i powtórz test. Porównaj polityki z tożsamością endpointu i zweryfikuj, że inny nieautoryzowany obiekt pozostaje niedostępny.',
            'Oczekiwane dowody (symulacja) · Pilotażowa tablica tras zawiera cel prefix-list wskazujący na vpce-…. Autoryzowane wywołanie HeadObject zwraca metadane; sprawdź ID endpointu w audycie.',
            'Przywróć testowe powiązanie tablicy tras wraz z polityką. Połącz ponownie przerwanych klientów i usuń jednorazowe zasoby po zebraniu dowodów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy host lokalny (on-premises) może korzystać z gateway endpointu przez VPN?',
          a: 'Nie zakładaj przechodniości gateway endpointu. Oceń użycie obsługiwanego interface endpointu wraz z hybrydowym DNS oraz wymaganą ścieżką sieciową.'
        },
        {
          q: 'Dlaczego planować okno serwisowe dla zmiany trasy jednej usługi?',
          a: 'Aktywne połączenia TCP mogą zostać przerwane przy zmianie trasy usługi. Wygasaj lub powtarzaj transfery idempotentne i osobno weryfikuj operacje nieidempotentne.'
        }
      ],
      labExercise: {
        title: 'AWS • Przenieś dostęp do S3 na gateway endpoint',
        objectives: [
          'Symulacja · Po powiązaniu obiekt zwraca HTTP 403, choć trasa przez NAT nadal istnieje, a DNS działa poprawnie.',
          'Oczekiwane dowody (symulacja) · Pilotażowa tablica tras zawiera cel prefix-list wskazujący na vpce-…. Autoryzowane wywołanie HeadObject zwraca metadane; sprawdź ID endpointu w audycie.'
        ],
        steps: [
          'Użyj syntetycznego obiektu oraz roli testowej mającej już uprawnienia odczytu. Zapisz poprzedni udany wynik i zatrzymaj długotrwałe transfery.',
          'Powiąż jedną tablicę tras i powtórz test. Porównaj polityki z tożsamością endpointu i zweryfikuj, że inny nieautoryzowany obiekt pozostaje niedostępny.',
          'Przywróć testowe powiązanie tablicy tras wraz z polityką. Połącz ponownie przerwanych klientów i usuń jednorazowe zasoby po zebraniu dowodów.'
        ]
      }
    },
    'az-transit': {
      title: 'Azure • Przywróć tranzyt przez bramę do podłączonego spoke',
      overview: 'Peering VNet umożliwia bezpośrednią łączność między powiązanymi sieciami. Współdzielenie bramy hub wymaga komplementarnych ustawień po obu stronach peeringu. Zweryfikuj wsparcie SKU bramy, brak własnej bramy w spoke oraz propagację tras.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Azure · portal i Azure CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Najpierw cofnij preferencję zdalnej bramy w spoke. Wyłącz tranzyt w hub dopiero po sprawdzeniu innych zależności. Potwierdź ciągłość bezpośredniego peeringu.'
        }
      ],
      architectureDetails: [
        'Router fabryki 192.0.2.1 → site VPN → brama hub 10.10.0.0/16 ↔ spoke 10.11.0.0/16 → VM .1.20.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Peering w stanie Connected. Spoke osiąga VM w hubie, lecz brak trasy 192.0.2.0/24 w spoke, mimo że hub ją otrzymuje.',
          causes: [
            'Porównaj ustawienia obu kierunków peeringu oraz efektywną tablicę tras podsieci. Wyłączona propagacja tras w podsieci może ukrywać poprawną konfigurację bramy. Sprawdź nakładanie adresacji i SKU.'
          ],
          resolution: [
            'Użyj gotowego tunelu laboratoryjnego. Zapisz ustawienia obu końców peeringu i porównaj trasy VM z routerem lokalnym.',
            'Włącz transit w hub przed zaznaczeniem zdalnej bramy w spoke. Zweryfikuj zawężony test TCP w obu kierunkach i porównaj z innym spoke bez tej opcji.',
            'Oczekiwane dowody (symulacja) · Karta NIC w spoke uczy się prefiksu oddziału przez VirtualNetworkGateway, a brzeg oddziału posiada trasę powrotną do 10.11.0.0/16.',
            'Najpierw cofnij preferencję zdalnej bramy w spoke. Wyłącz tranzyt w hub dopiero po sprawdzeniu innych zależności. Potwierdź ciągłość bezpośredniego peeringu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy włączenie tranzytu bramy czyni hub ogólnym routerem między sieciami spoke?',
          a: 'Opcja współdzielenia bramy rozszerza obsługiwane ścieżki bramy, lecz nie zapewnia dowolnego routingu spoke-to-spoke. Zaprojektuj jawny hub NVA/Azure Firewall i jego reguły.'
        },
        {
          q: 'Dlaczego podczas zmiany wyłącznie w Azure zbierać trasy z routera oddziału?',
          a: 'Nawet jeśli spoke nauczy się prefiksu oddziału, zdalny router musi nauczyć się i zaakceptować sieć spoke. Zbierz te dowody przed eskalacją do zespołu aplikacji.'
        }
      ],
      labExercise: {
        title: 'Azure • Przywróć tranzyt przez bramę do podłączonego spoke',
        objectives: [
          'Symulacja · Peering w stanie Connected. Spoke osiąga VM w hubie, lecz brak trasy 192.0.2.0/24 w spoke, mimo że hub ją otrzymuje.',
          'Oczekiwane dowody (symulacja) · Karta NIC w spoke uczy się prefiksu oddziału przez VirtualNetworkGateway, a brzeg oddziału posiada trasę powrotną do 10.11.0.0/16.'
        ],
        steps: [
          'Użyj gotowego tunelu laboratoryjnego. Zapisz ustawienia obu końców peeringu i porównaj trasy VM z routerem lokalnym.',
          'Włącz transit w hub przed zaznaczeniem zdalnej bramy w spoke. Zweryfikuj zawężony test TCP w obu kierunkach i porównaj z innym spoke bez tej opcji.',
          'Najpierw cofnij preferencję zdalnej bramy w spoke. Wyłącz tranzyt w hub dopiero po sprawdzeniu innych zależności. Potwierdź ciągłość bezpośredniego peeringu.'
        ]
      }
    },
    'az-nsg': {
      title: 'Azure • Ustal, która grupa NSG odrzuciła połączenie',
      overview: 'Gdy przypisane są zarówno NSG podsieci, jak i NSG karty NIC, zezwolenie w jednej nie unieważnia odmowy w drugiej. Ruch przychodzący trafia najpierw do NSG podsieci, a potem do NSG karty NIC. Po każdej edycji diagnozuj nowy przepływ.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Azure · portal i Azure CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Usuń wyjątek o priorytecie 210 i udowodnij, że nowe połączenie jest blokowane. Unikaj odpinania NSG całej podsieci, aby rozwiązać problem jednego hosta.'
        }
      ],
      architectureDetails: [
        'Klient 10.12.1.8:51004 → NSG podsieci → NSG karty NIC → usługa 10.12.2.10:8443.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium',
        'Offline Python · Zmień kolejność wyjątku w podsieci i ogólnego blokowania przy stałym priorytecie NIC oraz wyjaśnij brak nadpisania.'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Operator ustawił zezwolenie na karcie NIC z priorytetem 100 i nadal ma timeout. Starsza sesja klienta wciąż działa.',
          causes: [
            'Priorytety porządkują reguły tylko wewnątrz danej grupy. Istniejąca sesja stanowa jest słabym wyznacznikiem; przetestuj świeżą krotkę i sprawdź efektywne powiązania na właściwym NIC.'
          ],
          resolution: [
            'W izolowanym VNet zapisz obie listy reguł i przewidź wynik IP flow verify przed jego uruchomieniem.',
            'Utwórz zawężony wyjątek testowy. Rozpocznij nowe żądanie i przetestuj host .9 jako kontrolę odmowy. Porównaj odpowiedź z przewidywaniem polityki.',
            'Oczekiwane dowody (symulacja) · Odmowa na poziomie podsieci. Wąskie zezwolenie w podsieci o priorytecie 210 dla wskazanego hosta i portu przepuszcza ruch do kolejnego etapu oceny.',
            'Usuń wyjątek o priorytecie 210 i udowodnij, że nowe połączenie jest blokowane. Unikaj odpinania NSG całej podsieci, aby rozwiązać problem jednego hosta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy narzędzie IP flow verify dowodzi, że aplikacja faktycznie nasłuchuje?',
          a: 'Ocenia ono wyłącznie decyzję reguł bezpieczeństwa dla danej krotki. Nasłuch na hoście, zaporę systemu gościa, routing i ścieżkę powrotną potwierdź osobno.'
        },
        {
          q: 'Jak odróżnić stan starej sesji od nieskutecznej zmiany polityki?',
          a: 'Użyj nowego portu źródłowego po propagacji zmian, zapisz dopasowaną regułę i porównaj ją z pierwotną sesją. Unikaj resetowania niepowiązanych połączeń.'
        }
      ],
      labExercise: {
        title: 'Azure • Ustal, która grupa NSG odrzuciła połączenie',
        objectives: [
          'Symulacja · Operator ustawił zezwolenie na karcie NIC z priorytetem 100 i nadal ma timeout. Starsza sesja klienta wciąż działa.',
          'Oczekiwane dowody (symulacja) · Odmowa na poziomie podsieci. Wąskie zezwolenie w podsieci o priorytecie 210 dla wskazanego hosta i portu przepuszcza ruch do kolejnego etapu oceny.'
        ],
        steps: [
          'W izolowanym VNet zapisz obie listy reguł i przewidź wynik IP flow verify przed jego uruchomieniem.',
          'Utwórz zawężony wyjątek testowy. Rozpocznij nowe żądanie i przetestuj host .9 jako kontrolę odmowy. Porównaj odpowiedź z przewidywaniem polityki.',
          'Opcjonalne ćwiczenie offline · Uruchom python nsg_path.py w katalogu roboczym, porównaj wyjście z wzorcem i przywróć przykład:\nsubnet 220 deny\nsubnet 220 deny\nallowed by modeled groups\nsubnet 220 deny',
          'Usuń wyjątek o priorytecie 210 i udowodnij, że nowe połączenie jest blokowane. Unikaj odpinania NSG całej podsieci, aby rozwiązać problem jednego hosta.'
        ]
      }
    },
    'az-probe': {
      title: 'Azure • Oddziel ścieżkę sondy Standard Load Balancera od ścieżki danych',
      overview: 'Sonda zdrowia Azure Load Balancer dla IPv4 używa adresu źródłowego 168.63.129.16. Tag usługi AzureLoadBalancer obsługuje reguły dla sond. Udane żądanie z hosta zarządzającego sprawdza inne źródło i potencjalnie inną ścieżkę.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Azure · portal i Azure CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć poprzednie middleware i testowe powiązanie sondy. Zachowaj działającą zdrową instancję do czasu przejścia weryfikacji aplikacji.'
        }
      ],
      architectureDetails: [
        'Frontend 10.13.1.10:443 → pula .20 i .21:443. Sonda HTTP na port 8080 /ready. Hosty testowe są prywatne.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Wyłącznie węzeł .21 zostaje wycofany z puli. Jego lokalny adres /ready zwraca 302 po wdrożeniu warstwy logowania.',
          causes: [
            'Przekierowanie 302 nie spełnia oczekiwań sondy HTTP. Porównaj otrzymaną ścieżkę, nagłówki i kod odpowiedzi na obu węzłach. Jeśli żadne żądanie nie dociera, sprawdź NSG oraz zaporę gościa.'
          ],
          resolution: [
            'Wdróż minimalny handler statusu w puli testowej. Zwróć 302 tylko na jednym węźle i obserwuj stan zdrowia po upływie progu niepowodzeń.',
            'Przywróć kod 200 dopiero po gotowości zależności. Zweryfikuj rozkład nowych żądań na oba węzły przy użyciu ID odpowiedzi i niezależnych krotek.',
            'Oczekiwane dowody (symulacja) · Zdrowe węzły zwracają HTTP 200 na ścieżce sondy. Sprawdź metryki sond dla każdego backendu oraz osobne transakcje klientów na porcie 443.',
            'Przywróć poprzednie middleware i testowe powiązanie sondy. Zachowaj działającą zdrową instancję do czasu przejścia weryfikacji aplikacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego endpoint readiness powinien ujawniać minimum informacji?',
          a: 'Load balancer potrzebuje jedynie binarnej decyzji o dostępności. Zwracaj minimalny status bez sekretów, ogranicz dostęp do ścieżki, a szczegóły diagnostyczne zapisuj osobno w logach.'
        },
        {
          q: 'Co się stanie, gdy sonda sprawdza tylko TCP, a wszystkie wywołania API zwracają błędy?',
          a: 'Akceptacja TCP może nadal zgłaszać zdrowy stan. Dobierz bezpieczne sprawdzenie gotowości na poziomie aplikacji oraz niezależny monitoring żądań end-to-end.'
        }
      ],
      labExercise: {
        title: 'Azure • Oddziel ścieżkę sondy Standard Load Balancera od ścieżki danych',
        objectives: [
          'Symulacja · Wyłącznie węzeł .21 zostaje wycofany z puli. Jego lokalny adres /ready zwraca 302 po wdrożeniu warstwy logowania.',
          'Oczekiwane dowody (symulacja) · Zdrowe węzły zwracają HTTP 200 na ścieżce sondy. Sprawdź metryki sond dla każdego backendu oraz osobne transakcje klientów na porcie 443.'
        ],
        steps: [
          'Wdróż minimalny handler statusu w puli testowej. Zwróć 302 tylko na jednym węźle i obserwuj stan zdrowia po upływie progu niepowodzeń.',
          'Przywróć kod 200 dopiero po gotowości zależności. Zweryfikuj rozkład nowych żądań na oba węzły przy użyciu ID odpowiedzi i niezależnych krotek.',
          'Przywróć poprzednie middleware i testowe powiązanie sondy. Zachowaj działającą zdrową instancję do czasu przejścia weryfikacji aplikacji.'
        ]
      }
    },
    'az-resolver': {
      title: 'Azure • Usuń pętlę przekazywania prywatnego DNS',
      overview: 'Punkt końcowy inbound odbiera zapytania do rozwiązania w kontekście swojego VNet. Punkt outbound przekazuje pasujące zapytania dalej. Powiązanie reguły przekazywania z tym samym VNet, który zawiera jej własny cel, może utworzyć rekurencję.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Azure · portal i Azure CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Usuń testowe powiązanie spoke i regułę przekazywania przed skasowaniem izolowanych endpointów. Przywróć poprzednie ustawienia DNS i odczekaj na wygaśnięcie bufora.'
        }
      ],
      architectureDetails: [
        'Spoke 10.15.0.0/16 → zestaw reguł przekazywania → hub inbound 10.14.1.4 → powiązana strefa prywatna plant.example.test.',
        'Zaplanuj dwukierunkowe hybrydowe rozwiązywanie nazw dla dwóch prywatnych sufiksów. Rozrysuj autorytatywność i ścieżkę awarii bez możliwości odesłania zapytania do nadawcy.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki w przód i powrotu, izolację awarii oraz mierzalną bramkę wycofania.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Rozwiązywanie nazw zamiera po podpięciu zestawu reguł do wszystkich sieci VNet łącznie z hubem, a reguła wskazuje na inbound endpoint tego samego huba.',
          causes: [
            'Rozrysuj rozwiązywanie każdego sufiksu aż do źródła autorytatywnego. Powtarzający się kontekst resolvera wskazuje pętlę. Sprawdź powiązanie strefy prywatnej przed usunięciem reguły powrotnej.'
          ],
          resolution: [
            'Użyj dwóch istniejących jednorazowych VNet i strefy testowej. Rozrysuj proponowane błędne powiązanie wyłącznie na papierze.',
            'Zastosuj poprawne powiązanie wyłącznie do spoke. Przetestuj istniejący rekord i nazwę nieistniejącą, upewniając się, że brakujący rekord otrzymuje terminową odpowiedź negatywną.',
            'Oczekiwane dowody (symulacja) · Zapytanie ze spoke rozwiązuje 192.0.2.14 przez hub. Bezpośrednie zapytanie do nasłuchu inbound daje ten sam wynik, gdy jest osiągalny.',
            'Usuń testowe powiązanie spoke i regułę przekazywania przed skasowaniem izolowanych endpointów. Przywróć poprzednie ustawienia DNS i odczekaj na wygaśnięcie bufora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego doraźne zmiany peeringu nie naprawią tego incydentu DNS?',
          a: 'Rekurencyjny łańcuch wynika z powiązań zestawu reguł oraz stref prywatnych. Sama łączność sieciowa nie tworzy autorytatywnego zakończenia wyszukiwania.'
        },
        {
          q: 'Jak udowodnić, że odpowiedź negatywna jest zdrowa?',
          a: 'Celowo nieistniejąca nazwa powinna otrzymać szybką odpowiedź negatywną z docelowej strefy. Przekroczenia czasu i wielokrotne przekazywanie to odrębne klasy awarii.'
        }
      ],
      labExercise: {
        title: 'Azure • Usuń pętlę przekazywania prywatnego DNS',
        objectives: [
          'Symulacja · Rozwiązywanie nazw zamiera po podpięciu zestawu reguł do wszystkich sieci VNet łącznie z hubem, a reguła wskazuje na inbound endpoint tego samego huba.',
          'Oczekiwane dowody (symulacja) · Zapytanie ze spoke rozwiązuje 192.0.2.14 przez hub. Bezpośrednie zapytanie do nasłuchu inbound daje ten sam wynik, gdy jest osiągalny.'
        ],
        steps: [
          'Użyj dwóch istniejących jednorazowych VNet i strefy testowej. Rozrysuj proponowane błędne powiązanie wyłącznie na papierze.',
          'Zastosuj poprawne powiązanie wyłącznie do spoke. Przetestuj istniejący rekord i nazwę nieistniejącą, upewniając się, że brakujący rekord otrzymuje terminową odpowiedź negatywną.',
          'Usuń testowe powiązanie spoke i regułę przekazywania przed skasowaniem izolowanych endpointów. Przywróć poprzednie ustawienia DNS i odczekaj na wygaśnięcie bufora.'
        ]
      }
    },
    'az-appgw': {
      title: 'Azure • Napraw tożsamość TLS backendu w Application Gateway',
      overview: 'Frontendowy i backendowy TLS to dwie osobne negocjacje. W Application Gateway v2 nazwa użyta do walidacji backendu musi zgadzać się z tożsamością prezentowanego certyfikatu. Niestandardowa sonda może używać innej nazwy hosta niż ruch aplikacji.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Azure · portal i Azure CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć poprzednie sprawdzone powiązanie backendu. Usuń wyłącznie ustawienia pilotażowe i zachowaj weryfikację TLS.'
        }
      ],
      architectureDetails: [
        'Przeglądarka → brama orders.example.test → backend HTTPS 10.16.1.30:443 z SAN certyfikatu api.example.test.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Brama zwraca 502. Certyfikat frontendowy jest ważny. Zdrowie backendu zgłasza niezgodność nazwy hosta po zmianie puli backendu na adresy IP.',
          causes: [
            'Sprawdź faktyczny host sondy, ustawienia nadpisywania nazwy hosta oraz SAN certyfikatu. Sam zaufany urząd CA nie unieważnia błędnej nazwy; zweryfikuj routing nagłówka Host przed zmianą współdzielonych ustawień.'
          ],
          resolution: [
            'W izolowanej bramie skopiuj ustawienia backendu do nasłuchu testowego. Porównaj dobór certyfikatu przy wymaganym SNI oraz poprzedniej nazwie hosta.',
            'Dopasuj konfigurację sondy i żądań do zatwierdzonej tożsamości backendu. Sprawdź treść odpowiedzi, aby domyślny vhost nie imitował sukcesu.',
            'Oczekiwane dowody (symulacja) · Przy docelowym SNI i łańcuchu certyfikatów klient testowy zgłasza Verify return code: 0 (ok). Potwierdź zdrowie backendu oraz pełne żądanie przez frontend.',
            'Przywróć poprzednie sprawdzone powiązanie backendu. Usuń wyłącznie ustawienia pilotażowe i zachowaj weryfikację TLS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co jeśli brama jest zdrowa, lecz jedna ścieżka aplikacji zawodzi?',
          a: 'Sonda może trafiać w inny vhost lub ścieżkę. Porównaj faktyczną nazwę hosta w żądaniu, reguły przepisywania oraz logi backendu dla tej ścieżki.'
        },
        {
          q: 'Czy podmiana publicznego certyfikatu na nasłuchu naprawi niezaufany łańcuch backendu?',
          a: 'Te relacje zaufania są niezależne. Zweryfikuj łańcuch prezentowany przez backend oraz skonfigurowaną kotwicę zaufania (trusted root) w bramie.'
        }
      ],
      labExercise: {
        title: 'Azure • Napraw tożsamość TLS backendu w Application Gateway',
        objectives: [
          'Symulacja · Brama zwraca 502. Certyfikat frontendowy jest ważny. Zdrowie backendu zgłasza niezgodność nazwy hosta po zmianie puli backendu na adresy IP.',
          'Oczekiwane dowody (symulacja) · Przy docelowym SNI i łańcuchu certyfikatów klient testowy zgłasza Verify return code: 0 (ok). Potwierdź zdrowie backendu oraz pełne żądanie przez frontend.'
        ],
        steps: [
          'W izolowanej bramie skopiuj ustawienia backendu do nasłuchu testowego. Porównaj dobór certyfikatu przy wymaganym SNI oraz poprzedniej nazwie hosta.',
          'Dopasuj konfigurację sondy i żądań do zatwierdzonej tożsamości backendu. Sprawdź treść odpowiedzi, aby domyślny vhost nie imitował sukcesu.',
          'Przywróć poprzednie sprawdzone powiązanie backendu. Usuń wyłącznie ustawienia pilotażowe i zachowaj weryfikację TLS.'
        ]
      }
    },
    'gcp-sa-target': {
      title: 'Google Cloud • Przywróć targetowanie zapory po wymianie instancji',
      overview: 'Reguła zapory VPC może wskazywać instancje według przypisanego konta serwisowego. Rola IAM steruje osobno autoryzacją API. Wymiana VM potrafi zachować prywatny adres IP, lecz zmienić dopasowanie reguł zapory.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Google Cloud · gcloud CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć sprawdzoną wersję szablonu instancji i usuń tymczasową VM. Upewnij się, że nie pozostawiono szerokiego zezwolenia dla całej sieci.'
        }
      ],
      architectureDetails: [
        'Klient 10.21.0.5 → polityka ingress VPC → backend 10.21.1.10:8443. Pierwotna instancja używa dedykowanego konta serwisowego aplikacji.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Nowa instancja używa domyślnego konta serwisowego. Testy tras i nasłuchu przechodzą, ale logi zapory nie wykazują już oczekiwanego zezwolenia.',
          causes: [
            'Porównaj szablon z uruchomioną tożsamością gościa. Sprawdź wyższe hierarchiczne polityki zapory oraz pozostałe reguły; dodanie roli IAM nie zmienia celu reguły sieciowej.'
          ],
          resolution: [
            'Użyj testowego szablonu instancji bez dostępu do wrażliwych danych i porównaj bazową VM z tożsamością po wymianie.',
            'Popraw szablon na zatwierdzone konto o minimalnych uprawnieniach po przeglądzie jego praw API. Wdróż jedną wymianę i przetestuj ścieżkę uprawnioną oraz nieuprawnioną.',
            'Oczekiwane dowody (symulacja) · Docelowe konto jest przypięte, a reguła allow wskazuje tę tożsamość. Nowe połączenia działają, gdy cel kontrolny pozostaje niedostępny.',
            'Przywróć sprawdzoną wersję szablonu instancji i usuń tymczasową VM. Upewnij się, że nie pozostawiono szerokiego zezwolenia dla całej sieci.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przy naprawie targetu zapory należy sprawdzić uprawnienia API?',
          a: 'Przypisanie konta serwisowego zmienia również poświadczenia dostępne wewnątrz gościa. Przed wdrożeniem szablonu potwierdź zarówno uprawnienia sieciowe, jak i API.'
        },
        {
          q: 'Jak test powinien odróżnić targetowanie polityki od niedziałającego nasłuchu?',
          a: 'Porównaj lokalny test zdrowia na gościu ze zdalną łącznością i logami decyzji zapory. Przetestuj inną instancję z tym samym nasłuchem i właściwą tożsamością docelową.'
        }
      ],
      labExercise: {
        title: 'Google Cloud • Przywróć targetowanie zapory po wymianie instancji',
        objectives: [
          'Symulacja · Nowa instancja używa domyślnego konta serwisowego. Testy tras i nasłuchu przechodzą, ale logi zapory nie wykazują już oczekiwanego zezwolenia.',
          'Oczekiwane dowody (symulacja) · Docelowe konto jest przypięte, a reguła allow wskazuje tę tożsamość. Nowe połączenia działają, gdy cel kontrolny pozostaje niedostępny.'
        ],
        steps: [
          'Użyj testowego szablonu instancji bez dostępu do wrażliwych danych i porównaj bazową VM z tożsamością po wymianie.',
          'Popraw szablon na zatwierdzone konto o minimalnych uprawnieniach po przeglądzie jego praw API. Wdróż jedną wymianę i przetestuj ścieżkę uprawnioną oraz nieuprawnioną.',
          'Przywróć sprawdzoną wersję szablonu instancji i usuń tymczasową VM. Upewnij się, że nie pozostawiono szerokiego zezwolenia dla całej sieci.'
        ]
      }
    },
    'gcp-psa-range': {
      title: 'Google Cloud • Rozwiąż wyczerpanie zakresu Private Services Access',
      overview: 'Private Services Access rezerwuje przestrzeń adresową konsumenta wykorzystywaną przez producentów usług. Alokacja podsieci wymaga ciągłego wyrównanego bloku. Kolidujące trasy niestandardowe mogą zmniejszać użyteczną część mimo braku VM.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Google Cloud · gcloud CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Anuluj oczekującą alokację testową w razie utrzymywania się konfliktów. Nigdy nie usuwaj aktywnego zakresu na skróty w celu defragmentacji.'
        }
      ],
      architectureDetails: [
        'Konsument 10.22.0.0/16 ↔ peering service networking ↔ zarządzany producent. Zarezerwowana alokacja 10.50.0.0/20.',
        'Przydziel przestrzeń adresową dla zarządzanych baz danych oraz przyszłej sieci hybrydowej w dwóch regionach. Opisz dozwolone sumaryzacje, rezerwę wzrostu i własność wyjątków routingu.',
        'Przyznaj po jednym punkcie za granice zaufania, ścieżki w przód i powrotu, izolację awarii oraz mierzalną bramkę wycofania.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium',
        'Offline Python · Porównaj wyrównane alokacje /22 i /23 z czterema wykluczeniami, zmień jedno wykluczenie i uzasadnij nowy blok.'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Tworzenie usługi zarządzanej kończy się błędem alokacji, choć inwentaryzacja podaje 3 072 wolnych adresów.',
          causes: [
            'Sprawdź zasady wymiarowania producenta, istniejące podsieci producenta, wyrównanie bloków oraz trasy niestandardowe. Łączna liczba wolnych adresów nie dowodzi dostępności ciągłego bloku.'
          ],
          resolution: [
            'Rozrysuj alokację i zaznacz wykluczone prefiksy. Wskaż osobnego, nienakładającego się kandydata w regionalnym IPAM.',
            'W laboratorium przećwicz dodanie dodatkowego zakresu do istniejącego połączenia bez usuwania starych alokacji. Potwierdź działanie istniejących usług przed jakąkolwiek zmianą.',
            'Oczekiwane dowody (symulacja) · Czterej wyrównani kandydaci /22 zaczynają się w trzecim oktecie od 0, 4, 8 i 12; każdy koliduje z wykluczeniem mimo dwunastu wolnych bloków /24.',
            'Anuluj oczekującą alokację testową w razie utrzymywania się konfliktów. Nigdy nie usuwaj aktywnego zakresu na skróty w celu defragmentacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego utrzymywać zakresy producenta w korporacyjnym IPAM?',
          a: 'Ich podsieci mogą kolidować z przyszłymi trasami VPN lub peeringu, mimo że konsument nie tworzy tam zwykłych interfejsów VM.'
        },
        {
          q: 'Jak zapotrzebowanie na blok /23 zmieniłoby arkusz roboczy?',
          a: 'Górna połowa każdego wyrównanego bloku /22 pozostaje dostępna przy tych założeniach. Faktyczna alokacja nadal zależy od ograniczeń produktu i regionu.'
        }
      ],
      labExercise: {
        title: 'Google Cloud • Rozwiąż wyczerpanie zakresu Private Services Access',
        objectives: [
          'Symulacja · Tworzenie usługi zarządzanej kończy się błędem alokacji, choć inwentaryzacja podaje 3 072 wolnych adresów.',
          'Oczekiwane dowody (symulacja) · Czterej wyrównani kandydaci /22 zaczynają się w trzecim oktecie od 0, 4, 8 i 12; każdy koliduje z wykluczeniem mimo dwunastu wolnych bloków /24.'
        ],
        steps: [
          'Rozrysuj alokację i zaznacz wykluczone prefiksy. Wskaż osobnego, nienakładającego się kandydata w regionalnym IPAM.',
          'W laboratorium przećwicz dodanie dodatkowego zakresu do istniejącego połączenia bez usuwania starych alokacji. Potwierdź działanie istniejących usług przed jakąkolwiek zmianą.',
          'Opcjonalne ćwiczenie offline · Uruchom python find_blocks.py w katalogu roboczym, porównaj wynik z wzorcem i przywróć przykład:\n22 []\n23 [\'10.50.2.0/23\', \'10.50.6.0/23\', \'10.50.10.0/23\', \'10.50.14.0/23\']',
          'Anuluj oczekującą alokację testową w razie utrzymywania się konfliktów. Nigdy nie usuwaj aktywnego zakresu na skróty w celu defragmentacji.'
        ]
      }
    },
    'gcp-psc-state': {
      title: 'Google Cloud • Zweryfikuj dostarczanie aplikacji przez Private Service Connect',
      overview: 'Reguła przekazywania konsumenta wskazuje załącznik usługi (service attachment) producenta. Akceptacja połączenia potwierdza zgodę płaszczyzny sterowania. Zdrowie usługi, DNS, lokalizacja klienta i osiągalność backendu nadal wymagają osobnych dowodów.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Google Cloud · gcloud CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć poprzedni działający rekord DNS i poczekaj na migrację klientów przed usunięciem testowego endpointu. Zachowaj współdzielony attachment.'
        }
      ],
      architectureDetails: [
        'Konsument 10.23.1.8 → endpoint 10.23.1.40:443 → regionalny attachment → load balancer producenta → aplikacja.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Status ACCEPTED. Żądanie z wymuszonym adresem IP działa, lecz zwykły DNS nadal wskazuje stary endpoint.',
          causes: [
            'Izolowany test zachowuje nazwę hosta dla TLS przy podstawieniu adresu IP. Porównaj widoczność stref prywatnych oraz czas buforowania TTL przed zmianą autoryzacji producenta.'
          ],
          resolution: [
            'W laboratorium zapisz URI załącznika oraz status akceptacji przed dodaniem rekordu DNS. Przetestuj najpierw klienta z tego samego regionu.',
            'Porównaj żądania z wymuszonym adresem, zwykłym DNS i celowo niezwiązanym hostem. Popraw właściwy rekord, ponów test po wygaśnięciu TTL i osobno sprawdź dostęp międzyregionalny.',
            'Oczekiwane dowody (symulacja) · Status połączenia ACCEPTED oraz zweryfikowana odpowiedź TLS zawierająca oczekiwaną tożsamość backendu zgodną z wywołaniem przez zwykły DNS.',
            'Przywróć poprzedni działający rekord DNS i poczekaj na migrację klientów przed usunięciem testowego endpointu. Zachowaj współdzielony attachment.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dowody przekazać producentowi przy oczekującym połączeniu (PENDING)?',
          a: 'Podaj projekt konsumenta, regułę przekazywania, region, docelowy attachment i status pending. Przed analizą TLS sprawdź politykę akceptacji i limity połączeń.'
        },
        {
          q: 'Dlaczego zachować nazwę hosta w bezpośrednim teście endpointu?',
          a: 'Adres URL z gołym IP może wybrać inny vhost lub oblać weryfikację certyfikatu. Wymuszone rozwiązanie nazwy utrzymuje stały nagłówek HTTP Host oraz SNI.'
        }
      ],
      labExercise: {
        title: 'Google Cloud • Zweryfikuj dostarczanie aplikacji przez Private Service Connect',
        objectives: [
          'Symulacja · Status ACCEPTED. Żądanie z wymuszonym adresem IP działa, lecz zwykły DNS nadal wskazuje stary endpoint.',
          'Oczekiwane dowody (symulacja) · Status połączenia ACCEPTED oraz zweryfikowana odpowiedź TLS zawierająca oczekiwaną tożsamość backendu zgodną z wywołaniem przez zwykły DNS.'
        ],
        steps: [
          'W laboratorium zapisz URI załącznika oraz status akceptacji przed dodaniem rekordu DNS. Przetestuj najpierw klienta z tego samego regionu.',
          'Porównaj żądania z wymuszonym adresem, zwykłym DNS i celowo niezwiązanym hostem. Popraw właściwy rekord, ponów test po wygaśnięciu TTL i osobno sprawdź dostęp międzyregionalny.',
          'Przywróć poprzedni działający rekord DNS i poczekaj na migrację klientów przed usunięciem testowego endpointu. Zachowaj współdzielony attachment.'
        ]
      }
    },
    'gcp-nat-burst': {
      title: 'Google Cloud • Zdiagnozuj odrzucenia Cloud Public NAT na jednym workerze',
      overview: 'Cloud NAT przydziela obciążeniom krotki źródłowe. Pojedynczy worker może wyczerpać dostępne translacje podczas szczytów ruchu, nawet gdy sąsiednie VM działają poprawnie. Zamknięte połączenia nie muszą być dostępne do natychmiastowego ponownego użycia.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Google Cloud · gcloud CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Przywróć jednorazowego workera do ostatniego stabilnego limitu współbieżności. Unikaj zmian alokacji przerywających aktywne sesje bez analizy skutków.'
        }
      ],
      architectureDetails: [
        'Prywatne workery 10.24.0.10 i .11 → regionalny Public NAT → jeden zewnętrzny partner TCP/443.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Tylko bardzo obciążony worker traci nowe połączenia. DNS oraz istniejące sesje działają bez zakłóceń.',
          causes: [
            'Skoreluj spadek dostępnych krotek na VM z wdrożeniem aplikacji. Oddziel odrzucenia zasobów NAT od awarii systemu gościa oraz blokad zapory wychodzącej przed zmianą timerów.'
          ],
          resolution: [
            'Użyj dostarczonego arkusza. Porównaj 1 200 równoległych zadań otwierających unikalne połączenia z pulą ograniczoną do 200 i oszacuj zapas bez natychmiastowego ponownego użycia portów.',
            'Przeanalizuj statyczną i dynamiczną alokację portów oraz pojemność adresów NAT IP. Porównaj opóźnienie ponowień aplikacji i głębokość kolejki w pilotażu.',
            'Oczekiwane dowody (symulacja) · Powiąż dotkniętą VM z konfiguracją NAT, porównaj użycie portów i dropped_sent_packets_count według przyczyny; po włączeniu puli odrzucenia zanikają przy tej samej wydajności.',
            'Przywróć jednorazowego workera do ostatniego stabilnego limitu współbieżności. Unikaj zmian alokacji przerywających aktywne sesje bez analizy skutków.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób automatyczne ponowienia mogą ukrywać problem pojemności NAT?',
          a: 'Ponowienia mogą ostatecznie zakończyć się sukcesem, lecz zawyżają tempo zestawiania sesji i opóźnienia. Śledź błędy pierwszej próby i ukończone zadania obok odrzuceń NAT.'
        },
        {
          q: 'Jakie ryzyko wiąże się z dodaniem nowego zewnętrznego adresu NAT?',
          a: 'Partner może filtrować ruch według adresu źródłowego. Koordynuj każdy nowy adres IP oraz weryfikuj jego routing regionalny i logowanie przed dopuszczeniem ruchu.'
        }
      ],
      labExercise: {
        title: 'Google Cloud • Zdiagnozuj odrzucenia Cloud Public NAT na jednym workerze',
        objectives: [
          'Symulacja · Tylko bardzo obciążony worker traci nowe połączenia. DNS oraz istniejące sesje działają bez zakłóceń.',
          'Oczekiwane dowody (symulacja) · Powiąż dotkniętą VM z konfiguracją NAT, porównaj użycie portów i dropped_sent_packets_count według przyczyny; po włączeniu puli odrzucenia zanikają przy tej samej wydajności.'
        ],
        steps: [
          'Użyj dostarczonego arkusza. Porównaj 1 200 równoległych zadań otwierających unikalne połączenia z pulą ograniczoną do 200 i oszacuj zapas bez natychmiastowego ponownego użycia portów.',
          'Przeanalizuj statyczną i dynamiczną alokację portów oraz pojemność adresów NAT IP. Porównaj opóźnienie ponowień aplikacji i głębokość kolejki w pilotażu.',
          'Przywróć jednorazowego workera do ostatniego stabilnego limitu współbieżności. Unikaj zmian alokacji przerywających aktywne sesje bez analizy skutków.'
        ]
      }
    },
    'gcp-proxy-subnet': {
      title: 'Google Cloud • Przywróć osiągalność zdrowego regionalnego backendu',
      overview: 'Regionalny wewnętrzny Application Load Balancer oparty na Envoy używa dedykowanej podsieci proxy-only do łączenia się z backendami. Sondy zdrowia oraz połączenia danych proxy przychodzą z różnych adresów źródłowych; dopuszczenie samej podsieci klienta nie wystarcza.',
      keyConcepts: [
        {
          term: 'Zakres · 2026-12-16',
          detail: 'Google Cloud · gcloud CLI · Wyłącznie izolowana praktyka. Używaj licencjonowanych obrazów lub jednorazowego tenanta. Sprawdź wsparcie wydania i zapisz stan bazowy przed zmianą.'
        },
        {
          term: 'Ryzyko zmian i przywracanie',
          detail: 'Cofnij tymczasowe zezwolenie dopiero po powrocie do poprzednio działającej ścieżki proxy. Nigdy nie usuwaj współdzielonych podsieci proxy podczas testu pojedynczej usługi.'
        }
      ],
      architectureDetails: [
        'Klient 10.25.0.8 → wewnętrzny frontend 10.25.0.40 → regionalne proxy 10.25.8.0/23 → backend VM 10.25.2.9:8080.'
      ],
      cliTitles: [
        'Izolowany tenant · procedura konsolowa lub arkusz roboczy',
        'Weryfikacja · izolowane laboratorium'
      ],
      troubleshooting: [
        {
          symptom: 'Symulacja · Load balancer zgłasza zdrową pulę, lecz żądania zawodzą. Log odmowy wskazuje 10.25.8.32 → 10.25.2.9 TCP/8080.',
          causes: [
            'Sprawdź rolę podsieci (proxy-only), jej aktywność i region. Porównaj obserwowane źródło z zezwoleniami dla sond zdrowia oraz kontem docelowym backendu; zezwolenie dla CIDR klienta nie obejmuje warstwy proxy.'
          ],
          resolution: [
            'Użyj przygotowanego regionalnego load balancera w sandboxie. Zapisz stan zdrowia backendu, nowy ID żądania oraz log odmowy.',
            'Zastosuj wąsko ukierunkowane zezwolenie. Potwierdź dostarczanie żądań klienta, adres źródłowy na backendzie oraz dalszą blokadę bezpośredniego ruchu klienta.',
            'Oczekiwane dowody (symulacja) · Backend zgłasza zdrowie. Nowe żądania docierają do VM z aktywnego zakresu proxy, a klient otrzymuje oczekiwaną odpowiedź aplikacji.',
            'Cofnij tymczasowe zezwolenie dopiero po powrocie do poprzednio działającej ścieżki proxy. Nigdy nie usuwaj współdzielonych podsieci proxy podczas testu pojedynczej usługi.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dowody odróżniają tożsamość proxy od tożsamości klienta?',
          a: 'Partnerem gniazda TCP jest proxy. Do przypisania klienta użyj zaufanych logów load balancera oraz zatwierdzonej polityki obsługi nagłówków.'
        },
        {
          q: 'Dlaczego przetestować każdą usługę regionalną po zmianie podsieci proxy-only?',
          a: 'Wiele load balancerów może współdzielić regionalną pulę proxy. Zinwentaryzuj zależności zapór backendowych i monitoruj wszystkie usługi podczas wygaszania starych proxy.'
        }
      ],
      labExercise: {
        title: 'Google Cloud • Przywróć osiągalność zdrowego regionalnego backendu',
        objectives: [
          'Symulacja · Load balancer zgłasza zdrową pulę, lecz żądania zawodzą. Log odmowy wskazuje 10.25.8.32 → 10.25.2.9 TCP/8080.',
          'Oczekiwane dowody (symulacja) · Backend zgłasza zdrowie. Nowe żądania docierają do VM z aktywnego zakresu proxy, a klient otrzymuje oczekiwaną odpowiedź aplikacji.'
        ],
        steps: [
          'Użyj przygotowanego regionalnego load balancera w sandboxie. Zapisz stan zdrowia backendu, nowy ID żądania oraz log odmowy.',
          'Zastosuj wąsko ukierunkowane zezwolenie. Potwierdź dostarczanie żądań klienta, adres źródłowy na backendzie oraz dalszą blokadę bezpośredniego ruchu klienta.',
          'Cofnij tymczasowe zezwolenie dopiero po powrocie do poprzednio działającej ścieżki proxy. Nigdy nie usuwaj współdzielonych podsieci proxy podczas testu pojedynczej usługi.'
        ]
      }
    }
  });
})();
