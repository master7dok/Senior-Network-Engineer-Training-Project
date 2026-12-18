/**
 * Offline Cisco Enterprise Engineering Calculators, STP Drill Grader & Hub Renderer.
 * Dual-mode module: runs under Node CommonJS for unit tests and in offline file:// browsers via <script defer>.
 */
((root) => {
  'use strict';

  const C9300_POE_PROFILES = {
    'C9300-48P': { family: 'C9300', stackPower: true, maxChassisPoeW: 1440, defaultPsuW: 715, baseOverheadW: 278 },
    'C9300-48U': { family: 'C9300', stackPower: true, maxChassisPoeW: 1800, defaultPsuW: 1100, baseOverheadW: 278 },
    'C9300-48H': { family: 'C9300', stackPower: true, maxChassisPoeW: 2880, defaultPsuW: 1100, baseOverheadW: 278 },
    'C9300X-48HX': { family: 'C9300X', stackPower: true, maxChassisPoeW: 3290, defaultPsuW: 1100, baseOverheadW: 510 },
    'C9300L-48P-4X': { family: 'C9300L', stackPower: false, maxChassisPoeW: 1440, defaultPsuW: 715, baseOverheadW: 210 },
    'C9300LM-48U-4Y': { family: 'C9300LM', stackPower: false, maxChassisPoeW: 1620, defaultPsuW: 1000, baseOverheadW: 280 },
    'C9200-48P': { family: 'C9200', stackPower: false, maxChassisPoeW: 740, defaultPsuW: 600, baseOverheadW: 230 }
  };

  const OPTICAL_PRESETS = {
    '10GBASE-SR': { wavelengthNm: 850, txPowerDbm: -4.0, txMinDbm: -7.3, txMaxDbm: -1.0, rxSensitivityDbm: -9.9, rxOverloadDbm: -1.0, fiberLossPerKm: 3.0, defaultDistKm: 0.25 },
    '10GBASE-LR': { wavelengthNm: 1310, txPowerDbm: -5.0, txMinDbm: -8.2, txMaxDbm: 0.5, rxSensitivityDbm: -14.4, rxOverloadDbm: 0.5, fiberLossPerKm: 0.35, defaultDistKm: 6.0 },
    '10GBASE-ER': { wavelengthNm: 1550, txPowerDbm: 1.0, txMinDbm: -4.7, txMaxDbm: 4.0, rxSensitivityDbm: -15.8, rxOverloadDbm: -1.0, fiberLossPerKm: 0.25, defaultDistKm: 30.0 },
    '25GBASE-SR': { wavelengthNm: 850, txPowerDbm: -4.0, txMinDbm: -8.4, txMaxDbm: 2.4, rxSensitivityDbm: -10.3, rxOverloadDbm: 2.4, fiberLossPerKm: 3.0, defaultDistKm: 0.07 },
    '25GBASE-LR': { wavelengthNm: 1310, txPowerDbm: -4.0, txMinDbm: -7.0, txMaxDbm: 2.0, rxSensitivityDbm: -13.3, rxOverloadDbm: 2.0, fiberLossPerKm: 0.35, defaultDistKm: 8.0 },
    '100GBASE-SR4': { wavelengthNm: 850, txPowerDbm: -4.0, txMinDbm: -8.4, txMaxDbm: 2.4, rxSensitivityDbm: -10.3, rxOverloadDbm: 2.4, fiberLossPerKm: 3.0, defaultDistKm: 0.08 },
    '100GBASE-LR4': { wavelengthNm: 1310, txPowerDbm: -4.3, txMinDbm: -4.3, txMaxDbm: 4.5, rxSensitivityDbm: -10.6, rxOverloadDbm: 4.5, fiberLossPerKm: 0.35, defaultDistKm: 8.0 },
    '100GBASE-ER4L': { wavelengthNm: 1310, txPowerDbm: 0.0, txMinDbm: -2.5, txMaxDbm: 4.5, rxSensitivityDbm: -16.9, rxOverloadDbm: -3.5, fiberLossPerKm: 0.35, defaultDistKm: 30.0 }
  };

  const STP_DRILLS = [
    {
      id: 'stp-priority-sysid',
      title: {
        en: 'Drill 1 · Root Election & Extended System ID Tiebreaker (VLAN 20)',
        uk: 'Вправа 1 · Вибір Root Bridge та Extended System ID (VLAN 20)',
        pl: 'Ćwiczenie 1 · Wybór Root Bridge i Extended System ID (VLAN 20)'
      },
      prompt: {
        en: 'SW-A (Core1): priority 4096, base MAC 0011.2200.aaaa | SW-B (Core2): priority 4096, base MAC 0011.2200.bbbb | SW-C (Access3): default priority, base MAC 0000.1100.0001. Which switch wins Root for VLAN 20, what is its Bridge ID Priority value, and which upstream port on SW-C is Root Port if both 25G uplinks have equal cost 800?',
        uk: 'SW-A (Core1): priority 4096, MAC 0011.2200.aaaa | SW-B (Core2): priority 4096, MAC 0011.2200.bbbb | SW-C (Access3): типова priority, MAC 0000.1100.0001. Хто стане Root у VLAN 20, яке значення Priority (з SysIDExt) та який 25G-аплінк SW-C стане Root Port (Gi1/0/1->SW-A чи Gi1/0/2->SW-B)?',
        pl: 'SW-A (Core1): priority 4096, MAC 0011.2200.aaaa | SW-B (Core2): priority 4096, MAC 0011.2200.bbbb | SW-C (Access3): domyślne priority, MAC 0000.1100.0001. Kto zostanie Root dla VLAN 20, jaka jest wartość Priority (z SysIDExt) i który uplink 25G na SW-C zostanie Root Portem?'
      },
      answer: { rootId: 'SW-A', rootPort: 'Port to SW-A (Core1)', alternatePort: 'Port to SW-B (Core2)' },
      options: {
        roots: ['SW-A', 'SW-B', 'SW-C'],
        rps: ['Port to SW-A (Core1)', 'Port to SW-B (Core2)'],
        alts: ['Port to SW-B (Core2)', 'Port to SW-A (Core1)', 'None (All Designated)']
      },
      explanation: {
        en: 'SW-A wins Root with Bridge ID 4116 (4096 + VLAN 20 Extended SysID) and lower MAC 0011.2200.aaaa than SW-B (0011.2200.bbbb). SW-C cannot hijack Root despite its ultra-low MAC 0000.1100.0001 because default priority (32768 + 20 = 32788) is checked BEFORE MAC. SW-C selects direct link to SW-A (cost 800) as Root Port, and places link to SW-B (cost 800 via SW-B->SW-A = 1600) in Discarding/Alternate.',
        uk: 'SW-A перемагає з Bridge ID 4116 (4096 + 20) та меншим MAC 0011.2200.aaaa проти SW-B (0011.2200.bbbb). Типовий SW-C (32788) програє попри найнижчий MAC, бо спочатку порівнюється priority. Root Port на SW-C — лінк до SW-A (вартість 800), лінк до SW-B стає Alternate.',
        pl: 'SW-A wygrywa jako Root z Bridge ID 4116 (4096 + 20) oraz niższym MAC 0011.2200.aaaa od SW-B (0011.2200.bbbb). SW-C (32788) przegrywa mimo najniższego MAC, bo priority sprawdzane jest PRZED MAC. SW-C wybiera bezpośredni port do SW-A jako Root Port, a łącze do SW-B jako Alternate.'
      }
    },
    {
      id: 'stp-long-vs-short-cost',
      title: {
        en: 'Drill 2 · Multi-Speed 10G/25G/100G Path Cost (802.1t Long vs Default Short)',
        uk: 'Вправа 2 · Вартість шляху 10G/25G/100G (802.1t Long проти типова Short)',
        pl: 'Ćwiczenie 2 · Koszt ścieżki 10G/25G/100G (802.1t Long vs domyślny Short)'
      },
      prompt: {
        en: 'SW-Core is Root. Access switch SW-X connects via Link-1 (direct 25G SFP28 to SW-Core) and Link-2 (through intermediate SW-Dist over 100G + 100G). With `spanning-tree pathcost method long` enabled everywhere (25G=800, 100G=200), which port becomes Root Port on SW-X? (Contrast with short mode where 10G/25G/100G all equal cost 2!)',
        uk: 'SW-Core є Root. Комутатор SW-X має Link-1 (прямий 25G до SW-Core) та Link-2 (через SW-Dist: два кроки по 100G). За `spanning-tree pathcost method long` (25G=800, 100G=200) який порт стане Root Port на SW-X?',
        pl: 'SW-Core jest Rootem. SW-X ma Link-1 (bezpośrednie 25G do SW-Core) oraz Link-2 (przez SW-Dist: 100G + 100G). Przy `spanning-tree pathcost method long` (25G=800, 100G=200) który port zostanie Root Portem na SW-X?'
      },
      answer: { rootId: 'SW-Core', rootPort: 'Link-2 (via SW-Dist 100G+100G = 400)', alternatePort: 'Link-1 (direct 25G = 800)' },
      options: {
        roots: ['SW-Core', 'SW-Dist', 'SW-X'],
        rps: ['Link-1 (direct 25G = 800)', 'Link-2 (via SW-Dist 100G+100G = 400)'],
        alts: ['Link-1 (direct 25G = 800)', 'Link-2 (via SW-Dist 100G+100G = 400)']
      },
      explanation: {
        en: 'Under 802.1t Long pathcost (20,000,000 Mbps / bw): 100G = 200 (2 hops = 400 total cost) beats direct 25G (cost = 800)! By contrast, Cisco legacy Short mode caps >=10G links at cost 2, so direct 25G (cost 2) would beat 100G+100G (cost 4). Always verify `spanning-tree pathcost method long` consistently across all multi-speed campus switches.',
        uk: 'У 802.1t Long (20,000,000 / Мбіт/с): два кроки по 100G (200+200 = 400) дешевші за прямий 25G (800)! Натомість у Short-режимі всі >=10G мають вартість 2, тож 2<4 і переміг би 25G. У різношвидкісних кампусах узгоджуйте `spanning-tree pathcost method long`.',
        pl: 'W trybie 802.1t Long (20,000,000 / Mb/s): dwa skoki 100G (200+200 = 400) mają niższy koszt niż bezpośrednie 25G (800)! W domyślnym trybie Short wszystkie >=10G mają koszt 2 (2 vs 4). Zawsze ujednolicaj `spanning-tree pathcost method long` w sieci.'
      }
    },
    {
      id: 'stp-sender-portid-tie',
      title: {
        en: 'Drill 3 · Parallel Uplinks & Sender Port-ID Tiebreaker',
        uk: 'Вправа 3 · Паралельні аплінки та вибір за Sender Port-ID',
        pl: 'Ćwiczenie 3 · Równoległe uplinki i rozstrzygnięcie Sender Port-ID'
      },
      prompt: {
        en: 'Access SW-4 connects with TWO non-bundled parallel 10G links to SW-Root: SW-4 Tw1/0/47 -> SW-Root Gi1/0/20 (Sender Port Priority 128.20), and SW-4 Tw1/0/48 -> SW-Root Gi1/0/5 (Sender Port Priority 128.5). Which port on SW-4 becomes Root Port?',
        uk: 'SW-4 має ДВА неагреговані лінки 10G до SW-Root: Tw1/0/47 -> SW-Root Gi1/0/20 (PortID 128.20), і Tw1/0/48 -> SW-Root Gi1/0/5 (PortID 128.5). Який порт на SW-4 стане Root Port?',
        pl: 'SW-4 ma DWA niespinowane łącza 10G do SW-Root: Tw1/0/47 -> SW-Root Gi1/0/20 (PortID 128.20) oraz Tw1/0/48 -> SW-Root Gi1/0/5 (PortID 128.5). Który port na SW-4 zostanie Root Portem?'
      },
      answer: { rootId: 'SW-Root', rootPort: 'Tw1/0/48 (receives lower Sender PortID 128.5)', alternatePort: 'Tw1/0/47 (receives higher Sender PortID 128.20)' },
      options: {
        roots: ['SW-Root', 'SW-4'],
        rps: ['Tw1/0/48 (receives lower Sender PortID 128.5)', 'Tw1/0/47 (receives higher Sender PortID 128.20)'],
        alts: ['Tw1/0/47 (receives higher Sender PortID 128.20)', 'Tw1/0/48 (receives lower Sender PortID 128.5)']
      },
      explanation: {
        en: 'When Root Path Cost and Upstream Sender BID tie (same neighbor SW-Root), STP breaks the tie using SENDER (upstream) Port Priority + Port Number FIRST — NOT local port number! `128.5` (from SW-Root Gi1/0/5) beats `128.20`, so SW-4 Tw1/0/48 wins Root Port even though 48 > 47.',
        uk: 'При рівній вартості шляху та одному відправнику (SW-Root) STP СПОЧАТКУ порівнює Port-ID ВІДПРАВНИКА (сусіда), а не локальний номер порту! `128.5` (від Gi1/0/5) менше за `128.20`, тому виграє SW-4 Tw1/0/48 попри 48 > 47.',
        pl: 'Gdy koszt i BID sąsiada (SW-Root) są równe, STP NAJPIERW porównuje Port-ID NADAWCY (sąsiada), a nie lokalny numer portu! `128.5` (z Gi1/0/5) wygrywa z `128.20`, więc Tw1/0/48 na SW-4 zostaje Root Portem mimo 48 > 47.'
      }
    },
    {
      id: 'stp-designated-port-segment',
      title: {
        en: 'Drill 4 · Designated Port Selection on Shared Segment (SW-D1 vs SW-D2)',
        uk: 'Вправа 4 · Вибір Designated Port на сегменті між SW-D1 та SW-D2',
        pl: 'Ćwiczenie 4 · Wybór Designated Port na segmencie między SW-D1 i SW-D2'
      },
      prompt: {
        en: 'SW-Root (priority 4096) connects via equal 25G uplinks (RPC 800 each) to SW-D1 (priority 16384, MAC 0011.1111.aaaa) and SW-D2 (priority 16384, MAC 0011.1111.bbbb). A direct 10G cross-link connects SW-D1 Gi1/0/10 to SW-D2 Gi1/0/2. On that SW-D1 <-> SW-D2 segment (VLAN 10 Rapid-PVST+), which side wins Designated Port and which becomes Alternate/Discarding?',
        uk: 'SW-Root (priority 4096) підключений рівними 25G-аплінками (RPC 800) до SW-D1 (priority 16384, MAC 0011.1111.aaaa) і SW-D2 (priority 16384, MAC 0011.1111.bbbb). Між SW-D1 Gi1/0/10 та SW-D2 Gi1/0/2 є лінк 10G. У VLAN 10 Rapid-PVST+ хто матиме Designated Port, а хто Alternate/Discarding?',
        pl: 'SW-Root (priority 4096) łączy się równymi uplinkami 25G (RPC 800) do SW-D1 (priority 16384, MAC 0011.1111.aaaa) oraz SW-D2 (priority 16384, MAC 0011.1111.bbbb). Bezpośrednie łącze 10G łączy SW-D1 Gi1/0/10 i SW-D2 Gi1/0/2. W VLAN 10 Rapid-PVST+ kto dostaje Designated Port, a kto Alternate/Discarding?'
      },
      answer: { rootId: 'SW-Root', rootPort: 'Uplinks to SW-Root (RPC 800) on SW-D1 & SW-D2; SW-D1 Gi1/0/10 is Designated', alternatePort: 'SW-D2 Gi1/0/2 (loses tie on Sender BID MAC -> Alternate/Discarding)' },
      options: {
        roots: ['SW-Root', 'SW-D1', 'SW-D2'],
        rps: ['Uplinks to SW-Root (RPC 800) on SW-D1 & SW-D2; SW-D1 Gi1/0/10 is Designated', 'SW-D2 Gi1/0/2 becomes Designated because port 2 < port 10'],
        alts: ['SW-D2 Gi1/0/2 (loses tie on Sender BID MAC -> Alternate/Discarding)', 'SW-D1 Gi1/0/10 (loses tie because 10 > 2)']
      },
      explanation: {
        en: 'For the SW-D1 <-> SW-D2 segment: both advertise equal Root Path Cost (800) toward SW-Root, so Designated Port selection checks lowest SENDER Bridge ID next — BEFORE port IDs! SW-D1 (16394, 0011.1111.aaaa) beats SW-D2 (16394, 0011.1111.bbbb), making SW-D1 Gi1/0/10 Designated Forwarding and SW-D2 Gi1/0/2 Alternate/Discarding. Note: Per-VLAN RPVST+ assumes VLAN-scoped root/cost trees, whereas MSTP would bind VLAN 10 inside one MSTI (or CIST) region instance.',
        uk: 'На сегменті SW-D1 <-> SW-D2 обидва комутатори мають однаковий RPC (800) до SW-Root, тож вибір Designated Port далі порівнює найменший Sender BID — РАНІШЕ за номери портів! SW-D1 (MAC ...aaaa) перемагає SW-D2 (...bbbb): Gi1/0/10 стає Designated, а SW-D2 Gi1/0/2 — Alternate. В RPVST+ це діє окремо на VLAN, тоді як в MSTP — лише в межах інстанції MSTI/CIST.',
        pl: 'Na segmencie SW-D1 <-> SW-D2 oba przełączniki ogłaszają równy RPC (800) do SW-Root, więc wybór Designated Port najpierw sprawdza najniższy Sender BID — PRZED numerami portów! SW-D1 (MAC ...aaaa) wygrywa z SW-D2 (...bbbb): Gi1/0/10 zostaje Designated, a SW-D2 Gi1/0/2 Alternate. W RPVST+ dotyczy to pojedynczego VLAN, w MSTP — całej instancji MSTI/CIST.'
      }
    },
    {
      id: 'stp-port-priority-mst-assumption',
      title: {
        en: 'Drill 5 · Upstream Port Priority Tuning & Rapid-PVST+ vs MSTP Scope',
        uk: 'Вправа 5 · Тюнінг Port Priority на Root і відмінність RPVST+ від MSTP',
        pl: 'Ćwiczenie 5 · Strojenie Port Priority na Roocie oraz różnica RPVST+ vs MSTP'
      },
      prompt: {
        en: 'Access SW-A attaches to SW-Root via TWO non-bundled 10G links: SW-Root Gi1/0/1 (default priority 128) -> SW-A Gi1/0/1, and SW-Root Gi1/0/2 -> SW-A Gi1/0/2. On SW-Root Gi1/0/2 you configure `spanning-tree vlan 10,20 port-priority 64` (under Rapid-PVST+). Assuming equal speed/cost, which port on SW-A becomes Root Port for VLAN 10, and would `spanning-tree vlan` change forwarding in an MSTP region?',
        uk: 'SW-A підключений до SW-Root двома неагрегованими лінками 10G: Gi1/0/1 (priority 128) і Gi1/0/2. На SW-Root Gi1/0/2 задано `spanning-tree vlan 10,20 port-priority 64` (Rapid-PVST+). За рівних вартостей який порт SW-A стане Root Port у VLAN 10 і чи подіє команда `spanning-tree vlan ...` в MSTP?',
        pl: 'SW-A łączy się z SW-Root dwoma niespinowanymi łączami 10G: Gi1/0/1 (priority 128) oraz Gi1/0/2. Na SW-Root Gi1/0/2 ustawiasz `spanning-tree vlan 10,20 port-priority 64` (Rapid-PVST+). Który port na SW-A zostanie Root Portem w VLAN 10 i czy komenda `spanning-tree vlan` działa w MSTP?'
      },
      answer: { rootId: 'SW-Root', rootPort: 'SW-A Gi1/0/2 (Upstream Sender PortID 64.2 beats 128.1); RPVST+ only — MSTP uses `spanning-tree mst <inst> port-priority`', alternatePort: 'SW-A Gi1/0/1 (Sender PortID 128.1 -> Alternate/Discarding)' },
      options: {
        roots: ['SW-Root', 'SW-A'],
        rps: ['SW-A Gi1/0/2 (Upstream Sender PortID 64.2 beats 128.1); RPVST+ only — MSTP uses `spanning-tree mst <inst> port-priority`', 'SW-A Gi1/0/1 (lower port number 1 wins regardless of port-priority 64 on neighbor)'],
        alts: ['SW-A Gi1/0/1 (Sender PortID 128.1 -> Alternate/Discarding)', 'SW-A Gi1/0/2 (becomes Alternate in VLAN 10)']
      },
      explanation: {
        en: 'Configuring `port-priority 64` on the UPSTREAM sender port (SW-Root Gi1/0/2) lowers advertised Port-ID from `128.2` to `64.2`, beating `128.1` and steering SW-A Gi1/0/2 to Root Port in VLANs 10 & 20. Crucially, configuring port-priority locally on SW-A does NOT steer SW-A (upstream sender wins!); and under MSTP (`spanning-tree mode mst`), per-VLAN commands have no instance steering effect unless configured per MST instance (`spanning-tree mst <id> port-priority 64`).',
        uk: 'Зміна `port-priority 64` на ВІДПРАВНИКУ (SW-Root Gi1/0/2) зменшує Sender Port-ID з `128.2` до `64.2`, перемагаючи `128.1`, тож SW-A обирає Gi1/0/2 як Root Port у VLAN 10 і 20. Важливо: налаштування `port-priority` на самому SW-A не змінить Root Port (виграє верхній сусід!), а в режимі MSTP потрібна команда для інстанції `spanning-tree mst <id> port-priority 64`.',
        pl: 'Ustawienie `port-priority 64` po stronie NADAWCY (SW-Root Gi1/0/2) obniża Sender Port-ID z `128.2` na `64.2`, pokonując `128.1`, więc SW-A wybiera Gi1/0/2 jako Root Port dla VLAN 10 i 20. Lokalna zmiana na SW-A nic nie daje (decyduje Port-ID sąsiada!), a w trybie MSTP wymagana jest komenda instancji `spanning-tree mst <id> port-priority 64`.'
      }
    }
  ];

  const reqNum = (val, name, { min = -Infinity, max = Infinity } = {}) => {
    if (val === '' || val === null || val === undefined || (typeof val === 'string' && val.trim() === '')) {
      throw new Error(`${name} must be a finite number`);
    }
    const n = Number(val);
    if (!Number.isFinite(n)) throw new Error(`${name} must be a finite number`);
    if (n < min || n > max) throw new Error(`${name} (${n}) must be between ${min} and ${max}`);
    return n;
  };

  function calcOpticalBudget(input) {
    const wavelengthNm = input.wavelengthNm !== undefined ? reqNum(input.wavelengthNm, 'wavelengthNm', { min: 650, max: 1625 }) : 1310;
    const txNominal = input.txPowerDbm !== undefined ? reqNum(input.txPowerDbm, 'txPowerDbm', { min: -40, max: 20 }) : reqNum(input.txMinDbm, 'txMinDbm', { min: -40, max: 20 });
    const txMin = reqNum(input.txMinDbm ?? txNominal, 'txMinDbm', { min: -40, max: 20 });
    const txMax = reqNum(input.txMaxDbm ?? txNominal, 'txMaxDbm', { min: -40, max: 20 });
    if (txMin > txMax) throw new Error('txMinDbm must not exceed txMaxDbm');

    const rxSens = reqNum(input.rxSensitivityDbm, 'rxSensitivityDbm', { min: -50, max: 10 });
    const rxOverload = reqNum(input.rxOverloadDbm, 'rxOverloadDbm', { min: -40, max: 20 });
    if (rxSens >= rxOverload) throw new Error('rxSensitivityDbm must be lower than rxOverloadDbm');

    const distKm = reqNum(input.distanceKm, 'distanceKm', { min: 0, max: 500 });
    const lossPerKm = reqNum(input.fiberLossPerKm, 'fiberLossPerKm', { min: 0, max: 10 });
    const connCount = reqNum(input.connectorCount ?? 2, 'connectorCount', { min: 0, max: 100 });
    const connLoss = reqNum(input.connectorLossDb ?? 0.5, 'connectorLossDb', { min: 0, max: 5 });
    const spliceCount = reqNum(input.spliceCount ?? 0, 'spliceCount', { min: 0, max: 500 });
    const spliceLoss = reqNum(input.spliceLossDb ?? 0.1, 'spliceLossDb', { min: 0, max: 2 });
    const marginReq = reqNum(input.safetyMarginDb ?? 3.0, 'safetyMarginDb', { min: 0, max: 15 });

    const totalFiberLossDb = +(distKm * lossPerKm).toFixed(2);
    const totalConnectorLossDb = +(connCount * connLoss).toFixed(2);
    const totalSpliceLossDb = +(spliceCount * spliceLoss).toFixed(2);
    const totalPathLossDb = +(totalFiberLossDb + totalConnectorLossDb + totalSpliceLossDb).toFixed(2);

    // dBm (absolute optical power) minus dB (relative attenuation) = dBm:
    const expectedRxDbm = +(txMin - totalPathLossDb).toFixed(2);
    const expectedRxMaxDbm = +(txMax - totalPathLossDb).toFixed(2);
    const marginDb = +(expectedRxDbm - rxSens).toFixed(2);
    const deficitDb = marginDb < 0 ? +Math.abs(marginDb).toFixed(2) : 0;
    const headroomToOverloadDb = +(rxOverload - expectedRxMaxDbm).toFixed(2);

    let status = 'PASS';
    let recommendation = 'Worst-case optical budget meets dynamic range (Tx min/max) and aging margin.';
    if (expectedRxDbm < rxSens && expectedRxMaxDbm > rxOverload) {
      status = 'FAIL_RANGE_AND_OVERLOAD';
      recommendation = `Simultaneous failure: worst-case min RX (${expectedRxDbm} dBm < ${rxSens} dBm) misses sensitivity AND worst-case max RX (${expectedRxMaxDbm} dBm > ${rxOverload} dBm) risks overload.`;
    } else if (expectedRxMaxDbm > rxOverload) {
      status = 'OVERLOAD';
      const minAtten = +((expectedRxMaxDbm - rxOverload) + 2.0).toFixed(1);
      recommendation = `Receiver overload detected (${expectedRxMaxDbm} dBm max > ${rxOverload} dBm limit). Insert >= ${minAtten} dB inline optical attenuator or switch to shorter-reach optics.`;
    } else if (expectedRxDbm < rxSens) {
      status = 'FAIL_LOW_RX';
      recommendation = `Worst-case RX (${expectedRxDbm} dBm) falls ${deficitDb} dB below sensitivity (${rxSens} dBm; negative margin ${marginDb} dB). Inspect/clean endfaces, verify polarity, or upgrade optics/span reach.`;
    } else if (marginDb < marginReq) {
      status = 'WARN_LOW_MARGIN';
      recommendation = `Link stays above sensitivity but margin (${marginDb} dB) is below target (${marginReq} dB). Dirty connectors or fusion repairs could push link into negative margin and CRC errors.`;
    }

    return {
      wavelengthNm,
      txMinDbm: txMin,
      txMaxDbm: txMax,
      totalFiberLossDb,
      totalConnectorLossDb,
      totalSpliceLossDb,
      totalPathLossDb,
      expectedRxDbm,
      expectedRxMaxDbm,
      marginDb,
      negativeMarginDeficitDb: deficitDb,
      headroomToOverloadDb,
      status,
      assumptions: 'Units: dBm = absolute power, dB = attenuation/margin. Worst-case low-RX uses Tx_min; overload checks Tx_max. Does not model chromatic/modal dispersion, PMD, or FEC threshold curves.',
      recommendation
    };
  }

  function deratePsuWatts(nominalW, voltage) {
    if (nominalW === 1900 && voltage === 115) return 1500;
    return nominalW;
  }

  function calcPoeBudget(input) {
    const profile = C9300_POE_PROFILES[input.model];
    if (!profile) throw new Error(`Unsupported Catalyst model: ${input.model}`);
    const voltage = Number(input.inputVoltage ?? 230);
    if (voltage !== 115 && voltage !== 230) throw new Error('inputVoltage must be 115 or 230');
    const p1Nominal = reqNum(input.primaryPsuWatts, 'primaryPsuWatts', { min: 350, max: 3000 });
    const p2Nominal = reqNum(input.secondaryPsuWatts ?? 0, 'secondaryPsuWatts', { min: 0, max: 3000 });
    const circuitAFailed = Boolean(input.circuitAFailed);
    const circuitBFailed = Boolean(input.circuitBFailed);
    const afPorts = reqNum(input.afPorts ?? 0, 'afPorts', { min: 0, max: 96 });
    const atPorts = reqNum(input.atPorts ?? 0, 'atPorts', { min: 0, max: 96 });
    const upoePorts = reqNum(input.upoePorts ?? 0, 'upoePorts', { min: 0, max: 96 });
    const bt8Ports = reqNum(input.bt8Ports ?? 0, 'bt8Ports', { min: 0, max: 96 });
    const totalPoePorts = afPorts + atPorts + upoePorts + bt8Ports;
    const maxSwitchPorts = profile.family === 'C9200' ? 48 : 96;
    if (totalPoePorts > maxSwitchPorts) throw new Error(`Total requested PoE ports (${totalPoePorts}) exceed chassis port limit (${maxSwitchPorts})`);

    const reservePct = reqNum(input.reservePct ?? 10, 'reservePct', { min: 0, max: 50 });
    const powerNegotiation = String(input.powerNegotiation || 'static-class'); // 'static-class' | 'lldp-med'
    const nominalDutyPct = reqNum(input.nominalDutyPct ?? 65, 'nominalDutyPct', { min: 10, max: 100 });

    const p1NominalEff = deratePsuWatts(p1Nominal, voltage);
    const p2NominalEff = p2Nominal > 0 ? deratePsuWatts(p2Nominal, voltage) : 0;
    const p1Eff = circuitAFailed ? 0 : p1NominalEff;
    const p2Eff = circuitBFailed ? 0 : p2NominalEff;

    const combinedPsuW = p1Eff + p2Eff;
    const maxCombinedPoe = Math.max(0, Math.min(profile.maxChassisPoeW, combinedPsuW - profile.baseOverheadW));

    let survivingPsuW = 0;
    if (p1Eff > 0 && p2Eff > 0) {
      survivingPsuW = Math.min(p1Eff, p2Eff);
    } else if (p1Eff > 0 || p2Eff > 0) {
      survivingPsuW = 0; // Single live PSU left -> zero N+1 redundancy remaining
    }
    const maxNPlusOnePoe = survivingPsuW > 0 ? Math.max(0, Math.min(profile.maxChassisPoeW, survivingPsuW - profile.baseOverheadW)) : 0;

    // Static IEEE class maximum allocation vs nominal expected steady-state consumption
    const maxClassDemandW = +(afPorts * 15.4 + atPorts * 30.0 + upoePorts * 60.0 + bt8Ports * 90.0).toFixed(1);
    const nominalDemandW = +(maxClassDemandW * (nominalDutyPct / 100)).toFixed(1);
    const rawDemandW = powerNegotiation === 'lldp-med' ? nominalDemandW : maxClassDemandW;
    const demandWithReserveW = +(rawDemandW * (1 + reservePct / 100)).toFixed(1);
    const utilizationCombinedPct = maxCombinedPoe > 0 ? +((rawDemandW / maxCombinedPoe) * 100).toFixed(1) : (rawDemandW > 0 ? 999 : 0);

    let status = 'PASS';
    if (combinedPsuW === 0 || maxCombinedPoe === 0 && rawDemandW > 0) {
      status = 'FAIL_TOTAL_AC_LOSS';
    } else if (demandWithReserveW > maxCombinedPoe) {
      status = 'FAIL_OVER_BUDGET';
    } else if (p1Eff === 0 || p2Eff === 0 || demandWithReserveW > maxNPlusOnePoe) {
      status = 'WARN_NO_REDUNDANCY';
    }

    const warnings = [];
    if (circuitAFailed || circuitBFailed) {
      warnings.push(`UPS/AC feed loss simulated (${circuitAFailed ? 'Feed-A down' : ''}${circuitAFailed && circuitBFailed ? ' & ' : ''}${circuitBFailed ? 'Feed-B down' : ''}): available chassis PoE budget drops to ${maxCombinedPoe}W.`);
    }
    if (voltage === 115 && (p1Nominal === 1900 || p2Nominal === 1900)) {
      warnings.push('PWR-C1-1900WAC-P derates from 1900W (230V) to 1500W on 115V AC feeds.');
    }
    if (powerNegotiation === 'lldp-med') {
      warnings.push(`Using LLDP-MED/CDP negotiated nominal draw (${nominalDutyPct}% = ${nominalDemandW}W); boot-time inrush still spikes toward static class max (${maxClassDemandW}W).`);
    }
    if (profile.family === 'C9300LM') {
      warnings.push('C9300LM uses distinct 600W/1000W PSUs incompatible with standard C9300 PWR-C1 modules and lacks StackPower.');
    }
    if (profile.family === 'C9300L') {
      warnings.push('C9300L supports local internal RPS/PSU redundancy only; StackPower backplane cables are unsupported.');
    }

    return {
      model: input.model,
      stackPowerSupported: profile.stackPower,
      platformReservedW: profile.baseOverheadW,
      maxChassisPoeW: profile.maxChassisPoeW,
      effectivePsu1W: p1Eff,
      effectivePsu2W: p2Eff,
      combinedPsuW,
      availablePoeBudgetW: maxCombinedPoe,
      maxCombinedPoeW: maxCombinedPoe,
      maxNPlusOnePoeW: maxNPlusOnePoe,
      maxClassDemandW,
      nominalDemandW,
      rawDemandW,
      demandWithReserveW,
      utilizationCombinedPct,
      powerNegotiation,
      status,
      assumptions: 'Subtracts platform system overhead from AC feed before enforcing chassis PoE backplane ceiling; assumes <45C intake without StackPower pooling.',
      warnings
    };
  }

  function calcEtherChannelCapacity(input) {
    const sw1 = reqNum(input.switch1Members, 'switch1Members', { min: 0, max: 16 });
    const sw2 = reqNum(input.switch2Members ?? 0, 'switch2Members', { min: 0, max: 16 });
    let speed = null;
    if (Array.isArray(input.memberSpeedsGbps)) {
      if (input.memberSpeedsGbps.length === 0) throw new Error('memberSpeedsGbps must not be empty');
      const cleaned = input.memberSpeedsGbps.map((s, idx) => reqNum(s, `memberSpeedsGbps[${idx}]`, { min: 1, max: 400 }));
      const unique = Array.from(new Set(cleaned));
      if (unique.length > 1) {
        throw new Error(`Mixed member speeds (${unique.join('/')} Gbps) rejected: EtherChannel/MEC requires identical interface speeds.`);
      }
      speed = unique[0];
    } else {
      speed = reqNum(input.memberSpeedGbps, 'memberSpeedGbps', { min: 1, max: 400 });
    }

    const totalMembers = sw1 + sw2;
    if (totalMembers === 0) throw new Error('Total bundle members must be >= 1');
    const failedMembers = reqNum(input.failedMembers ?? 0, 'failedMembers', { min: 0, max: totalMembers });
    const maxBundle = reqNum(input.maxBundle ?? 8, 'maxBundle', { min: 1, max: 16 });
    const minLinks = reqNum(input.minLinks ?? 1, 'minLinks', { min: 1, max: 16 });
    const hashSkewFactor = reqNum(input.hashSkewFactor ?? 1.0, 'hashSkewFactor', { min: 1.0, max: 8.0 });
    const offeredLoadGbps = input.offeredLoadGbps !== undefined ? reqNum(input.offeredLoadGbps, 'offeredLoadGbps', { min: 0, max: 6400 }) : null;
    const mode = String(input.mode || 'lacp-active');
    const hashMode = String(input.hashMode || 'src-dst-mixed-ip-port');

    const upMembers = totalMembers - failedMembers;
    const activeMembers = Math.min(upMembers, maxBundle);
    const hotStandbyMembers = Math.max(0, upMembers - activeMembers);
    const minLinksMet = activeMembers >= minLinks;
    const operationalActiveMembers = minLinksMet ? activeMembers : 0;
    const activeCapacityGbps = operationalActiveMembers * speed;
    const nominalBundleCapacityGbps = Math.min(totalMembers, maxBundle) * speed;
    const singleFlowMaxGbps = operationalActiveMembers > 0 ? speed : 0;
    const symmetricMec = sw2 === 0 || sw1 === sw2;
    const nMinusOneCapacityGbps = minLinksMet && (activeMembers - 1) >= minLinks ? (activeMembers - 1) * speed : 0;

    // Model uneven hashing skew across active physical members
    const effectiveSkewedThroughputGbps = activeCapacityGbps > 0 ? +(activeCapacityGbps / hashSkewFactor).toFixed(2) : 0;
    const singleMemberOversubscribed = offeredLoadGbps !== null && operationalActiveMembers > 0
      ? (offeredLoadGbps / operationalActiveMembers) * hashSkewFactor > speed
      : false;
    const totalOversubscribed = offeredLoadGbps !== null && offeredLoadGbps > activeCapacityGbps;

    const risks = [];
    if (mode === 'on') risks.push('Static `mode on` disables LACP Partner ID verification and causes split-brain L2 loops on mismatched SVL/vPC legs.');
    if (!minLinksMet) risks.push(`Up members (${activeMembers}) below configured min-links (${minLinks}) — entire Port-Channel drops out of service (0 Gbps)!`);
    if (failedMembers > 0 && minLinksMet) risks.push(`Degraded state: ${failedMembers} failed member(s) reduced bundle capacity from ${nominalBundleCapacityGbps} Gbps to ${activeCapacityGbps} Gbps.`);
    if (!symmetricMec) risks.push(`Asymmetric MEC legs (${sw1} on SW1 vs ${sw2} on SW2) increase SVL cross-chassis east-west transit.`);
    if (hashMode === 'src-dst-ip') risks.push('`src-dst-ip` risks hash polarization in multi-tier topologies and pins single-client storage flows to 1 physical link.');
    if (hashSkewFactor > 1.2 || singleMemberOversubscribed) risks.push(`Uneven hashing (${hashSkewFactor}x skew) saturates individual physical members before aggregate capacity (${effectiveSkewedThroughputGbps} Gbps usable).`);

    return {
      totalMembers,
      failedMembers,
      activeMembers: operationalActiveMembers,
      hotStandbyMembers,
      nominalBundleCapacityGbps,
      activeCapacityGbps,
      effectiveSkewedThroughputGbps,
      nMinusOneCapacityGbps,
      singleFlowMaxGbps,
      minLinksMet,
      symmetricMec,
      singleMemberOversubscribed,
      totalOversubscribed,
      assumptions: 'Assumes uniform member interface speed, single-flow capped to one member speed, and optional hash-skew derating.',
      risks
    };
  }

  function calcOversubscription(input) {
    const accessPorts = reqNum(input.accessPorts, 'accessPorts', { min: 1, max: 384 });
    const accessPortGbps = reqNum(input.accessPortGbps, 'accessPortGbps', { min: 0.1, max: 100 });
    const uplinkCount = reqNum(input.uplinkCount, 'uplinkCount', { min: 1, max: 16 });
    const uplinkSpeedGbps = reqNum(input.uplinkSpeedGbps, 'uplinkSpeedGbps', { min: 1, max: 400 });
    const concurrencyPct = reqNum(input.concurrencyPct ?? 25, 'concurrencyPct', { min: 0.1, max: 100 });

    const totalAccessGbps = +(accessPorts * accessPortGbps).toFixed(2);
    const totalUplinkGbps = +(uplinkCount * uplinkSpeedGbps).toFixed(2);
    const effectiveDemandGbps = +(totalAccessGbps * (concurrencyPct / 100)).toFixed(2);
    const nominalRatio = +(totalAccessGbps / totalUplinkGbps).toFixed(2);
    const effectiveRatio = +(effectiveDemandGbps / totalUplinkGbps).toFixed(2);
    const nMinusOneUplinkGbps = uplinkCount > 1 ? +((uplinkCount - 1) * uplinkSpeedGbps).toFixed(2) : 0;
    const nMinusOneEffectiveRatio = nMinusOneUplinkGbps > 0 ? +(effectiveDemandGbps / nMinusOneUplinkGbps).toFixed(2) : Infinity;

    return {
      totalAccessGbps,
      totalUplinkGbps,
      effectiveDemandGbps,
      nominalRatio,
      effectiveRatio,
      nMinusOneUplinkGbps,
      nMinusOneEffectiveRatio,
      exceedsUplinkUnderConcurrency: effectiveDemandGbps > totalUplinkGbps,
      degradesOnSingleUplinkLoss: nMinusOneUplinkGbps === 0 || effectiveDemandGbps > nMinusOneUplinkGbps,
      assumptions: 'Steady-state directional aggregate model; excludes transient sub-millisecond UADP shared-buffer microbursts.'
    };
  }

  function ipToInt(ip) {
    const parts = ip.split('.');
    if (parts.length !== 4) throw new Error(`Invalid IPv4 address: ${ip}`);
    let val = 0;
    for (const p of parts) {
      if (!/^(0|[1-9]\d{0,2})$/.test(p)) throw new Error(`Invalid IPv4 octet: ${p}`);
      const n = Number(p);
      if (n < 0 || n > 255) throw new Error(`Octet out of range: ${n}`);
      val = (val * 256) + n;
    }
    return val >>> 0;
  }

  function intToIp(num) {
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
  }

  function calcSubnetPlan(input) {
    const raw = String(input.cidr || '').trim();
    const m = /^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/.exec(raw);
    if (!m) throw new Error(`Invalid IPv4 CIDR notation: ${raw}`);
    const prefix = reqNum(m[2], 'prefix', { min: 0, max: 32 });
    if (!Number.isInteger(prefix)) throw new Error('Prefix length must be an integer');
    const hostsNeeded = reqNum(input.hostsNeeded ?? 0, 'hostsNeeded', { min: 0, max: 16777214 });

    const ipInt = ipToInt(m[1]);
    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const totalAddresses = Math.pow(2, 32 - prefix);
    const broadcastInt = (networkInt + totalAddresses - 1) >>> 0;
    const wildcardInt = (~maskInt) >>> 0;

    let usableHosts = Math.max(0, totalAddresses - 2);
    let firstUsable = prefix <= 30 ? intToIp((networkInt + 1) >>> 0) : '';
    let lastUsable = prefix <= 30 ? intToIp((broadcastInt - 1) >>> 0) : '';
    if (prefix === 32) {
      usableHosts = 1;
      firstUsable = intToIp(networkInt);
      lastUsable = intToIp(networkInt);
    } else if (prefix === 31) {
      usableHosts = 2; // RFC 3021 P2P transit
      firstUsable = intToIp(networkInt);
      lastUsable = intToIp(broadcastInt);
    }

    let minPrefix = null;
    for (let p = 32; p >= 8; p--) {
      const cap = p === 32 ? 1 : p === 31 ? 2 : Math.pow(2, 32 - p) - 2;
      if (cap >= hostsNeeded) {
        minPrefix = p;
        break;
      }
    }

    return {
      inputIp: m[1],
      prefix,
      network: `${intToIp(networkInt)}/${prefix}`,
      netmask: intToIp(maskInt),
      wildcard: intToIp(wildcardInt),
      broadcast: prefix === 31 || prefix === 32 ? 'N/A (RFC 3021 / Host Route)' : intToIp(broadcastInt),
      firstUsable,
      lastUsable,
      totalAddresses,
      usableHosts,
      recommendedMinPrefixForNeed: minPrefix,
      fitsNeededHosts: usableHosts >= hostsNeeded,
      assumptions: 'IPv4 CIDR calculation honoring RFC 3021 (/31 = 2 usable transit IPs) and /32 host loopbacks.'
    };
  }

  function calcUpgradeWavePlan(input) {
    const totalSwitches = reqNum(input.totalSwitches, 'totalSwitches', { min: 1, max: 20000 });
    const siteCount = reqNum(input.siteCount, 'siteCount', { min: 1, max: 5000 });
    const parallelBatch = reqNum(input.parallelPerWindow ?? 8, 'parallelPerWindow', { min: 1, max: 200 });
    const windowHours = reqNum(input.windowHours ?? 4, 'windowHours', { min: 1, max: 24 });
    const rollbackMin = reqNum(input.rollbackMinutesPerWave ?? 25, 'rollbackMinutesPerWave', { min: 5, max: 240 });
    const canarySwitches = reqNum(input.canaryCount ?? 0, 'canaryCount', { min: 0, max: totalSwitches });
    const maxFailureDomainPct = reqNum(input.maxFailureDomainPct ?? 10, 'maxFailureDomainPct', { min: 1, max: 100 });
    const timeZones = reqNum(input.timeZones ?? 1, 'timeZones', { min: 1, max: 24 });
    const redundantPairConcurrent = Boolean(input.redundantPairConcurrent);
    const method = String(input.method || 'c9300-xfsu');

    const perSwitchMinMap = { 'c9200-cold': 18, 'c9300-xfsu': 9, 'c9500-svl-issu': 24 };
    const unitMin = perSwitchMinMap[method];
    if (!unitMin) throw new Error(`Unknown upgrade method: ${method}`);

    const availableWindowMin = windowHours * 60;
    const prePostOverheadMin = 45; // pre-snapshot + post-verification + stop-gate buffer
    const usableExecMin = Math.max(0, availableWindowMin - prePostOverheadMin - rollbackMin);
    const maxSwitchesSequentialOneStream = Math.floor(usableExecMin / unitMin);
    const remainingFleetSwitches = Math.max(0, totalSwitches - canarySwitches);
    const canaryWindows = canarySwitches > 0 ? 1 : 0;
    const fleetWindowsNeeded = remainingFleetSwitches > 0 ? Math.ceil(remainingFleetSwitches / parallelBatch) : 0;
    const totalWindowsNeeded = canaryWindows + fleetWindowsNeeded;
    const estimatedExecTimePerWaveMin = unitMin + prePostOverheadMin;
    const totalWaveWithRollbackMin = estimatedExecTimePerWaveMin + rollbackMin;
    const failureDomainPct = +((parallelBatch / totalSwitches) * 100).toFixed(2);
    const exceedsFailureDomain = failureDomainPct > maxFailureDomainPct;
    const fitsWindowWithSerialVerification = parallelBatch === 1
      ? totalWaveWithRollbackMin <= availableWindowMin
      : (unitMin * 2 + prePostOverheadMin + rollbackMin) <= availableWindowMin;

    const risks = [];
    if (redundantPairConcurrent) risks.push('CRITICAL: Parallel reboot of paired redundant switches violates HA blast-radius isolation — serialize Pair-A then Pair-B!');
    if (exceedsFailureDomain) risks.push(`Parallel batch (${parallelBatch} = ${failureDomainPct}%) exceeds failure-domain cap (${maxFailureDomainPct}%).`);
    if (!fitsWindowWithSerialVerification) risks.push(`Maintenance window (${availableWindowMin}m) cannot fit upgrade + ${prePostOverheadMin}m verification + ${rollbackMin}m rollback reserve.`);
    if (timeZones > 1) risks.push(`Multi-timezone schedule spans ${timeZones} zones — anchor change-freeze & local daylight shifts in UTC.`);

    return {
      totalSwitches,
      siteCount,
      method,
      canarySwitches,
      unitMinPerDevice: unitMin,
      rollbackMinutesPerWave: rollbackMin,
      totalWindowsNeeded,
      usableExecMin,
      maxSwitchesSequentialOneStream,
      estimatedTimePerWaveMin: estimatedExecTimePerWaveMin,
      totalWaveWithRollbackMin,
      failureDomainPct,
      exceedsFailureDomain,
      fitsWindowWithSerialVerification,
      timeZones,
      risks,
      notes: (method === 'c9300-xfsu'
        ? 'Assumes pre-staged `install add` + verified `show xfsu eligibility`; FPGA upgrades or 802.1D fall back to cold reload.'
        : method === 'c9500-svl-issu'
          ? 'SVL ISSU upgrades pair sequentially; verify dual-path DAD and OSPF/BGP NSF before `install commit`.'
          : 'Cold reload in Install Mode (~18m total cycle incl. PoE phone/AP re-bootstrap).') + ` Includes ${rollbackMin}m rollback buffer.`
    };
  }

  function gradeStpScenario(input) {
    const drill = STP_DRILLS.find((d) => d.id === input.scenarioId);
    if (!drill) throw new Error(`Unknown STP drill scenario: ${input.scenarioId}`);
    const rootMatch = String(input.chosenRootId || '') === drill.answer.rootId;
    const rpMatch = String(input.chosenRpPort || '') === drill.answer.rootPort;
    const altMatch = String(input.alternatePort || '') === drill.answer.alternatePort;
    return {
      passed: rootMatch && rpMatch && altMatch,
      rootMatch,
      rpMatch,
      altMatch,
      expected: drill.answer,
      explanation: drill.explanation
    };
  }

  const I18N = {
    en: {
      hubTitle: 'Cisco Enterprise Expert Hub & Calculators',
      hubDesc: 'Direct navigation across Cisco 9200–9600 hardware internals, SVL/StackWise HA, L2/Optics/PoE, 2,000-switch lifecycle campaigns, interactive labs, and verified engineering calculators.',
      disclaimer: 'Engineering Notice: These calculators provide simplified first-order mathematical pre-checks and boundary guardrails—NOT a complete physical layer, optical dispersion, thermal/airflow PSU, or production switch design sign-off.',
      pathHeader: 'Structured Cisco Expert Study Path',
      calcHeader: 'Interactive Cisco Engineering Calculators (7 Offline Tools)',
      calculateBtn: 'Calculate & Validate',
      assumptionsLabel: 'Formula, Assumptions & Platform Limits:',
      drillBtn: 'Grade Topology Answer',
      correctBadge: 'PASS — Exact STP Election & Tiebreaker Match',
      wrongBadge: 'REVIEW — Re-check Priority, Path Cost & Sender Port-ID',
      nav: ['Cisco Catalog', '1. HW & ASICs', '2. StackWise / SVL / STP', '3. VLAN / FHS / Fiber / PoE / OT', '4. IOS-XE Lifecycle & Capstone', '5. Triage Simulator', '6. C9500 Capstone & Python Labs', '7. Expert Panels'],
      summaries: [
        '1. Optical Link Budget & RX Overload Calculator (dB / dBm, Tx Min/Max)',
        '2. Catalyst 9300/9300X PoE, Circuit Failover & LLDP vs Class Planner',
        '3. EtherChannel / MEC Capacity, Hash Skew, Failed Member & Min-Links',
        '4. Access-to-Core Oversubscription & N-1 Uplink Ratio Calculator',
        '5. Campus IPv4 Subnet & Usable Host Calculator (incl. /31 P2P)',
        '6. 2,000-Switch Firmware Campaign Wave, Rollback & Blast-Radius Planner',
        '7. Interactive STP Root, Designated Port, Path Cost & Port-Priority Drills (5 Scenarios)'
      ]
    },
    uk: {
      hubTitle: 'Експертний хаб та інженерні калькулятори Cisco',
      hubDesc: 'Швидка навігація за архітектурою Catalyst 9200–9600, StackWise/SVL HA, L2/оптикою/PoE, кампаніями оновлення 2 000 комутаторів, симуляторами та перевіреними калькуляторами.',
      disclaimer: 'Інженерне застереження: калькулятори виконують спрощену попередню математичну перевірку й НЕ замінюють повноцінне фізичне оптичне, теплове, електротехнічне проєктування чи стендову валідацію.',
      pathHeader: 'Структурований маршрут Cisco Expert',
      calcHeader: 'Інтерактивні інженерні калькулятори Cisco (7 офлайн-інструментів)',
      calculateBtn: 'Розрахувати та перевірити',
      assumptionsLabel: 'Формули, припущення та обмеження платформи:',
      drillBtn: 'Перевірити відповідь STP',
      correctBadge: 'ВІРНО — Точний вибір Root Bridge та портів STP',
      wrongBadge: 'ПЕРЕВІРТЕ — Звірте пріоритет, вартість шляху та Sender Port-ID',
      nav: ['Каталог Cisco', '1. Залізо й ASIC', '2. StackWise / SVL / STP', '3. VLAN / FHS / Оптика / PoE / OT', '4. Життєвий цикл IOS-XE й Capstone', '5. Симулятор інцидентів', '6. Проєкти C9500 й Python', '7. Панелі співбесіди'],
      summaries: [
        '1. Калькулятор оптичного бюджету та перевантаження RX (dB / dBm, Tx Min/Max)',
        '2. Планувальник PoE Catalyst 9300/9300X, відмови лінії AC та LLDP проти класу',
        '3. Аналізатор EtherChannel / MEC, перекосу хешу, відмови учасника й min-links',
        '4. Калькулятор перепідписки Access-to-Core та відмови N-1 аплінку',
        '5. Калькулятор IPv4-підмереж та адрес (включно з /31 P2P)',
        '6. Оцінювач хвиль оновлення ПЗ, резерву відкату й радіусу ураження',
        '7. Інтерактивні вправи STP: Root, Designated Port, Path Cost і Port-Priority (5 сценаріїв)'
      ]
    },
    pl: {
      hubTitle: 'Centrum Eksperta Cisco i Kalkulatory Inżynierskie',
      hubDesc: 'Bezpośrednia nawigacja po sprzęcie Catalyst 9200–9600, HA StackWise/SVL, L2/optyce/PoE, kampaniach aktualizacji 2 000 przełączników, symulatorach oraz zweryfikowanych kalkulatorach.',
      disclaimer: 'Uwaga inżynierska: kalkulatory wykonują uproszczoną wstępną weryfikację matematyczną i NIE zastępują pełnego projektu fizycznego, optycznego, termicznego ani testów laboratoryjnych.',
      pathHeader: 'Ustrukturyzowana ścieżka Cisco Expert',
      calcHeader: 'Interaktywne kalkulatory inżynierskie Cisco (7 narzędzi offline)',
      calculateBtn: 'Oblicz i zweryfikuj',
      assumptionsLabel: 'Wzory, założenia i ograniczenia platformy:',
      drillBtn: 'Sprawdź odpowiedź STP',
      correctBadge: 'POPRAWNIE — Zgodny wybór Root Bridge i portów STP',
      wrongBadge: 'DO POPRAWY — Sprawdź priority, koszt ścieżki oraz Sender Port-ID',
      nav: ['Katalog Cisco', '1. Sprzęt i ASIC', '2. StackWise / SVL / STP', '3. VLAN / FHS / Optyka / PoE / OT', '4. Cykl życia IOS-XE i Capstone', '5. Symulator awarii', '6. Projekty C9500 i Python', '7. Panele rekrutacyjne'],
      summaries: [
        '1. Kalkulator budżetu optycznego i przeciążenia RX (dB / dBm, Tx Min/Max)',
        '2. Planer PoE Catalyst 9300/9300X, awarii obwodu AC i LLDP vs klasy mocy',
        '3. Analizator EtherChannel / MEC, asymetrii haszowania, awarii członka i min-links',
        '4. Kalkulator oversubscription Access-to-Core i awarii uplinku N-1',
        '5. Kalkulator podsieci IPv4 i hostów (w tym /31 P2P)',
        '6. Estymator fal aktualizacji firmware, bufora rollbacku i domeny awarii',
        '7. Interaktywne ćwiczenia STP: Root, Designated Port, Path Cost i Port-Priority (5 scenariuszy)'
      ]
    }
  };

  function renderCiscoTools(work, state, esc, note) {
    const lang = state.lang === 'uk' || state.lang === 'pl' ? state.lang : 'en';
    const t = I18N[lang];
    const presetOpts = Object.keys(OPTICAL_PRESETS).map((k) => `<option value="${k}"${k === '10GBASE-ER' ? ' selected' : ''}>${k} (${OPTICAL_PRESETS[k].wavelengthNm}nm)</option>`).join('');
    const modelOpts = Object.keys(C9300_POE_PROFILES).map((k) => `<option value="${k}">${k}</option>`).join('');

    work.innerHTML = `
      <article>
        <h2>${esc(t.hubTitle)}</h2>
        <p>${esc(t.hubDesc)}</p>
        <p class="callout">${esc(t.disclaimer)}</p>
        <h3>${esc(t.pathHeader)}</h3>
        <p>
          <a class="btn" href="#/vendor/cisco">${esc(t.nav[0])}</a>
          <a class="btn" href="#/category/cisco/cisco-hw-forwarding">${esc(t.nav[1])}</a>
          <a class="btn" href="#/category/cisco/campus-switching">${esc(t.nav[2])}</a>
          <a class="btn" href="#/category/cisco/cisco-physical-poe-l2sec">${esc(t.nav[3])}</a>
          <a class="btn" href="#/category/cisco/cisco-lifecycle-capstone">${esc(t.nav[4])}</a>
          <a class="btn" href="#/academy/tshoot">${esc(t.nav[5])}</a>
          <a class="btn" href="#/academy/projects">${esc(t.nav[6])}</a>
          <a class="btn" href="#/academy/panels">${esc(t.nav[7])}</a>
          <a class="btn" href="#/academy/routing">${esc({ en: 'Routing & BGP/OSPF Simulators →', uk: 'Симулятори BGP / OSPF / LPM →', pl: 'Symulatory BGP / OSPF / LPM →' }[lang])}</a>
          <a class="btn" href="#/academy/nac">${esc({ en: 'ISE NAC Policy & 802.1X Simulators →', uk: 'Симулятори політик ISE NAC та 802.1X →', pl: 'Symulatory Polityk ISE NAC i 802.1X →' }[lang])}</a>
        </p>
      </article>

      <article>
        <h3>${esc(t.calcHeader)}</h3>

        <details open id="c5a-opt-box">
          <summary><b>${esc(t.summaries[0])}</b></summary>
          <p><label>Preset <select id="c5a-opt-preset">${presetOpts}</select></label>
             <label>Tx Min (dBm) <input id="c5a-opt-tx" type="number" step="0.1" value="-4.7"></label>
             <label>Tx Max (dBm) <input id="c5a-opt-txmax" type="number" step="0.1" value="4.0"></label>
             <label>Rx Sens (dBm) <input id="c5a-opt-sens" type="number" step="0.1" value="-15.8"></label>
             <label>Rx Max (dBm) <input id="c5a-opt-max" type="number" step="0.1" value="-1.0"></label>
             <label>Dist (km) <input id="c5a-opt-km" type="number" step="0.01" value="0.05"></label>
             <label>Loss/km <input id="c5a-opt-lpk" type="number" step="0.05" value="0.25"></label>
             <label>Conn pairs <input id="c5a-opt-conn" type="number" value="2"></label>
             <label>Splices <input id="c5a-opt-spl" type="number" value="0"></label>
             <label>Margin (dB) <input id="c5a-opt-mar" type="number" step="0.5" value="3.0"></label></p>
          <p><button class="btn" id="c5a-opt-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-opt-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Expected_RX_Min = Tx_min - (km*loss_km + conn*0.5 + splice*0.1); checks both negative aging margin and Tx_max RX overload (&gt; Rx_Max).</small></p>
        </details>

        <details id="c5a-poe-box">
          <summary><b>${esc(t.summaries[1])}</b></summary>
          <p><label>Model <select id="c5a-poe-model">${modelOpts}</select></label>
             <label>AC Volts <select id="c5a-poe-volt"><option value="230">230V</option><option value="115">115V</option></select></label>
             <label>PSU 1 (W) <select id="c5a-poe-p1"><option value="715">715W</option><option value="1100" selected>1100W</option><option value="1900">1900W</option><option value="350">350W</option></select></label>
             <label>PSU 2 (W) <select id="c5a-poe-p2"><option value="0">None</option><option value="715">715W</option><option value="1100" selected>1100W</option><option value="1900">1900W</option></select></label>
             <label>Policy <select id="c5a-poe-neg"><option value="static-class">Static IEEE Class Max</option><option value="lldp-med">LLDP-MED Nominal Draw</option></select></label>
             <label>Feed Loss <select id="c5a-poe-circ"><option value="none">Both Feeds Healthy</option><option value="A">Circuit A Failed</option><option value="B">Circuit B Failed</option></select></label>
             <label>15.4W af <input id="c5a-poe-af" type="number" value="0"></label>
             <label>30W at <input id="c5a-poe-at" type="number" value="16"></label>
             <label>60W UPOE <input id="c5a-poe-upoe" type="number" value="8"></label>
             <label>90W bt8 <input id="c5a-poe-bt" type="number" value="8"></label></p>
          <p><button class="btn" id="c5a-poe-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-poe-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Subtracts Catalyst chassis base overhead, enforces hardware PoE backplane cap, models 115V derating + circuit failure, and separates static class vs LLDP nominal draw.</small></p>
        </details>

        <details id="c5a-ec-box">
          <summary><b>${esc(t.summaries[2])}</b></summary>
          <p><label>SW1 Ports <input id="c5a-ec-s1" type="number" value="2"></label>
             <label>SW2 Ports <input id="c5a-ec-s2" type="number" value="2"></label>
             <label>Failed <input id="c5a-ec-fail" type="number" value="0"></label>
             <label>Speed (Gbps) <input id="c5a-ec-spd" type="number" value="25"></label>
             <label>Max-Bundle <input id="c5a-ec-max" type="number" value="8"></label>
             <label>Min-Links <input id="c5a-ec-min" type="number" value="2"></label>
             <label>Hash Skew <input id="c5a-ec-skew" type="number" step="0.1" value="1.0"></label>
             <label>Mode <select id="c5a-ec-mode"><option value="lacp-active">LACP Active</option><option value="on">Static Mode On</option></select></label>
             <label>Hash <select id="c5a-ec-hash"><option value="src-dst-mixed-ip-port">src-dst-mixed-ip-port</option><option value="src-dst-ip">src-dst-ip</option></select></label></p>
          <p><button class="btn" id="c5a-ec-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-ec-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Assumes identical interface speeds (mixed speeds rejected), caps any single TCP/UDP flow to 1 link speed, and evaluates <code>min-links</code> bundle cutoffs.</small></p>
        </details>

        <details id="c5a-os-box">
          <summary><b>${esc(t.summaries[3])}</b></summary>
          <p><label>Access Ports <input id="c5a-os-ap" type="number" value="48"></label>
             <label>Port Gbps <input id="c5a-os-ag" type="number" step="0.5" value="2.5"></label>
             <label>Uplinks <input id="c5a-os-ul" type="number" value="2"></label>
             <label>Uplink Gbps <input id="c5a-os-ug" type="number" value="25"></label>
             <label>Concurrency % <input id="c5a-os-cp" type="number" value="35"></label></p>
          <p><button class="btn" id="c5a-os-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-os-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Evaluates steady-state nominal and N-1 uplink loss ratios under target concurrency; excludes sub-millisecond egress queue bursts.</small></p>
        </details>

        <details id="c5a-sub-box">
          <summary><b>${esc(t.summaries[4])}</b></summary>
          <p><label>CIDR <input id="c5a-sub-cidr" type="text" value="10.48.20.1/23"></label>
             <label>Hosts Needed <input id="c5a-sub-need" type="number" value="380"></label></p>
          <p><button class="btn" id="c5a-sub-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-sub-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Strict IPv4 CIDR arithmetic with RFC 3021 /31 P2P transit (2 usable hosts) and /32 loopback support.</small></p>
        </details>

        <details id="c5a-wav-box">
          <summary><b>${esc(t.summaries[5])}</b></summary>
          <p><label>Switches <input id="c5a-wav-sw" type="number" value="2000"></label>
             <label>Sites <input id="c5a-wav-sites" type="number" value="50"></label>
             <label>Parallel/Win <input id="c5a-wav-par" type="number" value="25"></label>
             <label>Win Hours <input id="c5a-wav-hr" type="number" value="4"></label>
             <label>Rollback (m) <input id="c5a-wav-rb" type="number" value="25"></label>
             <label>Zones <input id="c5a-wav-tz" type="number" value="4"></label>
             <label>Method <select id="c5a-wav-m"><option value="c9300-xfsu">C9300 xFSU (~9m)</option><option value="c9200-cold">C9200 Cold (~18m)</option><option value="c9500-svl-issu">C9500 SVL ISSU (~24m)</option></select></label></p>
          <p><button class="btn" id="c5a-wav-run">${esc(t.calculateBtn)}</button></p>
          <pre class="cli-pre" id="c5a-wav-out" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Reserves 45m pre/post snapshot+verification plus rollback buffer inside each UTC-anchored maintenance window; never reboot redundant pairs concurrently.</small></p>
        </details>

        <details open id="c5a-stp-box">
          <summary><b>${esc(t.summaries[6])}</b></summary>
          <p><label>Scenario <select id="c5a-stp-sc">${STP_DRILLS.map((d) => `<option value="${esc(d.id)}">${esc(d.title[lang] || d.title.en)}</option>`).join('')}</select></label></p>
          <p id="c5a-stp-prompt"></p>
          <p><label>Root Bridge <select id="c5a-stp-root"></select></label>
             <label>Root Port <select id="c5a-stp-rp"></select></label>
             <label>Alternate Port <select id="c5a-stp-alt"></select></label></p>
          <p><button class="btn" id="c5a-stp-grade">${esc(t.drillBtn)}</button></p>
          <div id="c5a-stp-res"></div>
          <p><small><b>${esc(t.assumptionsLabel)}</b> Rapid-PVST+ drills evaluate per-VLAN BID/pathcost/Sender-PortID assumptions; MSTP environments apply identical logic per MSTI/CIST instance rather than individual VLANs.</small></p>
        </details>
      </article>
      ${note('cisco5a:lab-notes', lang === 'uk' ? 'Особистий план міграції та нотатки (C9200/C9300/C9500):' : lang === 'pl' ? 'Osobisty plan migracji i notatki (C9200/C9300/C9500):' : 'Personal Campus Architecture & Upgrade Scratchpad:')}
    `;

    const val = (id) => work.querySelector('#' + id).value;
    const setOut = (id, fn) => {
      try {
        work.querySelector('#' + id).textContent = JSON.stringify(fn(), null, 2);
      } catch (err) {
        work.querySelector('#' + id).textContent = 'Validation error: ' + err.message;
      }
    };

    work.querySelector('#c5a-opt-preset').onchange = () => {
      const p = OPTICAL_PRESETS[val('c5a-opt-preset')];
      if (!p) return;
      work.querySelector('#c5a-opt-tx').value = p.txMinDbm;
      work.querySelector('#c5a-opt-txmax').value = p.txMaxDbm;
      work.querySelector('#c5a-opt-sens').value = p.rxSensitivityDbm;
      work.querySelector('#c5a-opt-max').value = p.rxOverloadDbm;
      work.querySelector('#c5a-opt-lpk').value = p.fiberLossPerKm;
      work.querySelector('#c5a-opt-km').value = p.defaultDistKm;
    };

    const runOpt = () => {
      const p = OPTICAL_PRESETS[val('c5a-opt-preset')];
      return setOut('c5a-opt-out', () => calcOpticalBudget({
        wavelengthNm: p ? p.wavelengthNm : 1310,
        txMinDbm: val('c5a-opt-tx'), txMaxDbm: val('c5a-opt-txmax'),
        rxSensitivityDbm: val('c5a-opt-sens'), rxOverloadDbm: val('c5a-opt-max'),
        distanceKm: val('c5a-opt-km'), fiberLossPerKm: val('c5a-opt-lpk'),
        connectorCount: val('c5a-opt-conn'), spliceCount: val('c5a-opt-spl'), safetyMarginDb: val('c5a-opt-mar')
      }));
    };
    const runPoe = () => {
      const circ = val('c5a-poe-circ');
      return setOut('c5a-poe-out', () => calcPoeBudget({
        model: val('c5a-poe-model'), inputVoltage: val('c5a-poe-volt'),
        primaryPsuWatts: val('c5a-poe-p1'), secondaryPsuWatts: val('c5a-poe-p2'),
        circuitAFailed: circ === 'A', circuitBFailed: circ === 'B',
        powerNegotiation: val('c5a-poe-neg'),
        afPorts: val('c5a-poe-af'), atPorts: val('c5a-poe-at'), upoePorts: val('c5a-poe-upoe'), bt8Ports: val('c5a-poe-bt')
      }));
    };
    const runEc = () => setOut('c5a-ec-out', () => calcEtherChannelCapacity({
      switch1Members: val('c5a-ec-s1'), switch2Members: val('c5a-ec-s2'),
      failedMembers: val('c5a-ec-fail'), memberSpeedGbps: val('c5a-ec-spd'),
      maxBundle: val('c5a-ec-max'), minLinks: val('c5a-ec-min'), hashSkewFactor: val('c5a-ec-skew'),
      mode: val('c5a-ec-mode'), hashMode: val('c5a-ec-hash')
    }));
    const runOs = () => setOut('c5a-os-out', () => calcOversubscription({
      accessPorts: val('c5a-os-ap'), accessPortGbps: val('c5a-os-ag'),
      uplinkCount: val('c5a-os-ul'), uplinkSpeedGbps: val('c5a-os-ug'), concurrencyPct: val('c5a-os-cp')
    }));
    const runSub = () => setOut('c5a-sub-out', () => calcSubnetPlan({
      cidr: val('c5a-sub-cidr'), hostsNeeded: val('c5a-sub-need')
    }));
    const runWav = () => setOut('c5a-wav-out', () => calcUpgradeWavePlan({
      totalSwitches: val('c5a-wav-sw'), siteCount: val('c5a-wav-sites'),
      parallelPerWindow: val('c5a-wav-par'), windowHours: val('c5a-wav-hr'),
      rollbackMinutesPerWave: val('c5a-wav-rb'), timeZones: val('c5a-wav-tz'), method: val('c5a-wav-m')
    }));

    const syncDrill = () => {
      const d = STP_DRILLS.find((x) => x.id === val('c5a-stp-sc')) || STP_DRILLS[0];
      work.querySelector('#c5a-stp-prompt').textContent = d.prompt[lang] || d.prompt.en;
      work.querySelector('#c5a-stp-root').innerHTML = d.options.roots.map((o) => `<option>${esc(o)}</option>`).join('');
      work.querySelector('#c5a-stp-rp').innerHTML = d.options.rps.map((o) => `<option>${esc(o)}</option>`).join('');
      work.querySelector('#c5a-stp-alt').innerHTML = d.options.alts.map((o) => `<option>${esc(o)}</option>`).join('');
      work.querySelector('#c5a-stp-res').innerHTML = '';
    };

    work.querySelector('#c5a-opt-run').onclick = runOpt;
    work.querySelector('#c5a-poe-run').onclick = runPoe;
    work.querySelector('#c5a-ec-run').onclick = runEc;
    work.querySelector('#c5a-os-run').onclick = runOs;
    work.querySelector('#c5a-sub-run').onclick = runSub;
    work.querySelector('#c5a-wav-run').onclick = runWav;
    work.querySelector('#c5a-stp-sc').onchange = syncDrill;
    work.querySelector('#c5a-stp-grade').onclick = () => {
      const g = gradeStpScenario({
        scenarioId: val('c5a-stp-sc'),
        chosenRootId: val('c5a-stp-root'),
        chosenRpPort: val('c5a-stp-rp'),
        alternatePort: val('c5a-stp-alt')
      });
      work.querySelector('#c5a-stp-res').innerHTML = `<p><b>${esc(g.passed ? t.correctBadge : t.wrongBadge)}</b></p><p>${esc(g.explanation[lang] || g.explanation.en)}</p>`;
    };

    runOpt(); runPoe(); runEc(); runOs(); runSub(); runWav(); syncDrill();
  }

  const exported = {
    C9300_POE_PROFILES,
    OPTICAL_PRESETS,
    STP_DRILLS,
    calcOpticalBudget,
    calcPoeBudget,
    calcEtherChannelCapacity,
    calcOversubscription,
    calcSubnetPlan,
    calcUpgradeWavePlan,
    gradeStpScenario,
    renderCiscoTools
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = exported;
  }
  if (root && typeof root === 'object') {
    root.CISCO_EXPERT_TOOLS = exported;
    root.renderCiscoTools = renderCiscoTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
