/**
 * Batch 1 Deep Core Engineering Topics: TCP Congestion, QUIC/HTTP3, IPv6 Transition & OSPFv3 Design
 * Safely appends 4 topics into existing window.LEARNING_HUB.vendors.find(v => v.id === 'core-engineering').
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  const core = (window.LEARNING_HUB && window.LEARNING_HUB.vendors || []).find(v => v.id === 'core-engineering');
  if (!core) return;

  const ensureCategory = (catDef) => {
    let cat = core.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      core.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (catDef, subDef) => {
    const cat = ensureCategory(catDef);
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catDef, subDef, topic) => {
    const sub = ensureSubcategory(catDef, subDef);
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      core.estimatedHours = (core.estimatedHours || 0) + 3;
    }
  };

  const transportCat = {
    id: 'transport-ipv6-protocols',
    name: 'Transport Protocols (TCP/QUIC) & Enterprise IPv6',
    icon: '🚀',
    summary: 'Deep transport mechanics (TCP FSM, RFC 7323 window scaling, SACK, CUBIC vs BBR, QUIC/HTTP3 over UDP/443) and IPv6 transition architectures (NAT64/DNS64, 464XLAT, Happy Eyeballs v2).'
  };

  const routingCat = {
    id: 'routing-ospf-bgp-evpn',
    name: 'Routing — OSPF, BGP & EVPN-VXLAN',
    icon: '🛣️',
    summary: 'OSPFv2/v3 state machines, LSAs, BGP best path, RPKI ROV, and EVPN-VXLAN overlay fabrics.'
  };

  // ---------------------------------------------------------------------------
  // 1. core-tcp-state-congestion
  // ---------------------------------------------------------------------------
  addTopic(
    transportCat,
    {
      id: 'tcp-quic-transport',
      name: 'TCP Congestion Control, QUIC & HTTP/3 Transport',
      summary: 'TCP state transitions, SYN/Accept queues, RFC 7323/2018 options, CUBIC vs BBR, Fast Retransmit vs RTO, QUIC RFC 9000, and NGFW inspection tradeoffs.'
    },
    {
      id: 'core-tcp-state-congestion',
      title: 'TCP FSM, Handshake Queues, Window Scaling (RFC 7323), SACK, CUBIC vs BBR & Proxy Caveats',
      level: 'Principal',
      studyTime: '3.5h',
      tags: ['TCP', 'RFC 9293', 'RFC 7323', 'SACK', 'CUBIC', 'BBR', 'RTO', 'SYN-Proxy'],
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate long-fat-network TCP stalls by auditing SYN/Accept queue overflows, verifying RFC 7323 Window Scaling/SACK end-to-end, pairing BBR with fq qdisc pacing, and isolating SYN-proxy/LB blind spots.',
      overview: 'A single-digit packet loss rate or a missing TCP option negotiated in the initial SYN can slash WAN throughput from 10 Gbps to under 5 Mbps. Senior network and systems architects must master the full TCP Finite State Machine (RFC 9293), kernel SYN vs Accept queue limits, RFC 7323 Window Scaling, Selective Acknowledgments (SACK RFC 2018), loss-based CUBIC (RFC 9438) vs model-based BBR congestion control, Fast Retransmit vs RTO backoff, and why inline SYN proxies, full-proxy load balancers, and ECMP packet reordering distort classic diagnostic assumptions.',
      keyConcepts: [
        {
          term: 'TCP Finite State Machine (CLOSE_WAIT vs TIME_WAIT)',
          detail: 'Active closer sends `FIN` -> `FIN_WAIT_1` -> `FIN_WAIT_2` -> `TIME_WAIT` (`2*MSL`, 60s on Linux) to absorb delayed segments and protect port reuse. Passive closer enters `CLOSE_WAIT` upon receiving `FIN` and stays there until the local application calls `close()` -> `LAST_ACK`. Growing `CLOSE_WAIT` sockets indicate an application socket leak; `TIME_WAIT` buildup indicates high short-lived connection churn.'
        },
        {
          term: '3-Way Handshake Limits (SYN Queue vs Accept Queue)',
          detail: 'Incoming `SYN` lands in the half-open `SYN` queue (`tcp_max_syn_backlog`, `SYN_RECV`). Once the client returns `ACK`, the kernel promotes the socket to the `Accept` queue (`min(listen(backlog), net.core.somaxconn)`). If `Accept` overflows, Linux silently drops the `ACK` (or sends `RST` if `tcp_abort_on_overflow=1`), forcing client `SYN-ACK` retries while `nstat` increments `TcpExtListenOverflows`.'
        },
        {
          term: 'Window Scaling (RFC 7323) & BDP Math',
          detail: 'The 16-bit TCP header Window field maxes at 65,535 bytes—capping single-flow throughput at ~5.2 Mbps on a 100 ms RTT link (`65535*8 / 0.1s`). RFC 7323 negotiates a bit-shift multiplier (`wscale` 0–14, up to 1 GiB) ONLY inside `SYN` and `SYN-ACK`. If a middlebox strips `wscale`, or a capture misses the handshake, endpoints fall back to 64 KiB windows or Wireshark misinterprets window sizes.'
        },
        {
          term: 'SACK (RFC 2018), Fast Retransmit vs RTO',
          detail: 'Without SACK, dropping 2 segments in one RTT stalls throughput across multiple RTTs or triggers a coarse Retransmission Timeout (`RTO >= 200 ms`, collapsing `cwnd` to 1 MSS Slow Start). SACK lets the receiver explicitly list non-contiguous blocks received so the sender repairs multiple holes in a single RTT via Fast Retransmit (3 Dup ACKs or RACK-TLP time-based detection) without resetting `cwnd` to 1.'
        },
        {
          term: 'CUBIC (RFC 9438) vs BBR Congestion Control',
          detail: 'CUBIC grows `cwnd` as a cubic function of elapsed time until packet loss occurs—filling deep router buffers (bufferbloat) and suffering steeply under small random loss (`0.1%` loss on a 100 ms 10G path cripples CUBIC). BBR estimates Bottleneck Bandwidth (`BtlBw`) and Minimum RTT (`RTprop`), pacing packets at `BtlBw * RTprop` to keep queues nearly empty and sustain high throughput over moderately lossy WANs.'
        }
      ],
      architectureDetails: [
        'Out-of-Order Delivery vs True Loss: Per-packet load balancing or asymmetric ECMP path flaps can cause >3 packets to overtake earlier segments, triggering spurious 3-Dup-ACK Fast Retransmits (`TcpExtTCPSackReorder` / `TcpExtTCPTSReorder` vs `TcpExtTCPLossFailures`). Linux Dynamic Reordering (`tcp_reordering`) adapts thresholds up to 127+ to prevent false `cwnd` reductions.',
        'SYN Proxy & Full-Proxy Load Balancer Blind Spots: Inline DDoS scrubbers and firewalls with SYN-flood protection answer client `SYN` locally via SYN-cookies—often downgrading/omitting `wscale` or `SACK` if misconfigured—and mask real backend RTT (`SYN -> SYN-ACK` measures only client-to-proxy distance). Full-proxy ADCs (F5/Envoy) run two completely separate TCP state machines with independent congestion control, MSS, and `rwnd`.',
        'Preconditions & Operational Risk Warning: Enabling BBR (`net.ipv4.tcp_congestion_control=bbr`) without pairing `net.core.default_qdisc=fq` (Fair Queue pacing) degrades BBR pacing accuracy and causes microburst tail drops against shallow carrier token-bucket policers. Furthermore, BBRv1 can aggressively out-compete CUBIC flows on deep-buffered bottlenecks (improved in BBRv2/v3). Disabling `net.ipv4.tcp_timestamps=0` breaks RFC 7323 PAWS protection on >1G paths and prevents SYN cookies from encoding `wscale`/`SACK` options. Setting `tcp_tw_recycle` (removed in Linux 4.12) or reckless `tcp_tw_reuse` on NAT gateways breaks connections behind shared carrier NATs.',
        'Deterministic Rollback: Export current sysctl state (`sysctl -a | grep -E "tcp_|rmem|wmem|somaxconn|qdisc" > /tmp/sysctl-tcp-backup.txt`) before modifying kernel settings. To revert immediately, run `sysctl -w net.ipv4.tcp_congestion_control=cubic net.core.default_qdisc=fq_codel`, remove `/etc/sysctl.d/99-tcp-tuning.conf`, and run `sysctl --system`.'
      ],
      cliConfigs: [
        {
          title: 'Production Linux TCP High-BDP & BBR Tuning (with Pre-Backup & Rollback)',
          platform: 'Linux Kernel 5.15+ / sysctl (Lab / Staged Rollout)',
          code: `# 0. Precondition: Capture baseline sysctl values for deterministic rollback
sysctl -a 2>/dev/null | grep -E "tcp_congestion_control|default_qdisc|somaxconn|tcp_rmem|tcp_wmem|tcp_window_scaling|tcp_sack|tcp_timestamps" > /root/tcp-baseline.bak

# 1. Enable Fair Queue (fq) pacing + BBR congestion control & RFC 7323 / SACK options
cat <<'EOF' > /etc/sysctl.d/99-wan-tcp-tuning.conf
net.core.default_qdisc = fq
net.ipv4.tcp_congestion_control = bbr
net.ipv4.tcp_window_scaling = 1
net.ipv4.tcp_timestamps = 1
net.ipv4.tcp_sack = 1
net.core.somaxconn = 4096
net.ipv4.tcp_max_syn_backlog = 8192
net.core.rmem_max = 33554432
net.core.wmem_max = 33554432
net.ipv4.tcp_rmem = 4096 131072 33554432
net.ipv4.tcp_wmem = 4096 65536 33554432
EOF
sysctl --system

# Rollback:
# rm -f /etc/sysctl.d/99-wan-tcp-tuning.conf && sysctl -w net.ipv4.tcp_congestion_control=cubic net.core.default_qdisc=fq_codel && sysctl --system`
        },
        {
          title: 'Live TCP Socket State, Queue Overflow, Window Scale & Retransmit Diagnostics',
          platform: 'Linux iproute2 / nstat / tcpdump (Diagnostic Only)',
          code: `# 1. Inspect listening Accept queue usage (Recv-Q = queued waiting accept(), Send-Q = effective backlog)
ss -lnt '( sport = :443 or sport = :8443 )'

# 2. Inspect per-socket congestion control, RTT, cwnd, wscale, unacked & retrans counters
ss -tinmp dst 198.51.100.20

# 3. Check kernel counters for Listen Overflows, SYN drops, SACK reordering & RTO timeouts
nstat -az TcpExtListenOverflows TcpExtListenDrops TcpExtTCPFastRetrans TcpExtTCPTimeouts TcpExtTCPSackReorder

# 4. Verify Window Scale (wscale), SACK Permitted & Timestamps in initial 3-way handshake
tcpdump -ni eth0 -c 6 -S "tcp[tcpflags] & tcp-syn != 0 and port 443"`
        }
      ],
      expected: 'Simulated evidence (offline kernel model): `ss -tinmp` reports `bbr wscale:7,7 rto:240 rtt:38.2/1.4 mss:1448 cwnd:142 pacing_rate 425Mbps`; `nstat` shows `TcpExtListenOverflows 0` and `TcpExtTCPTimeouts 0`; `tcpdump` confirms `options [mss 1460,sackOK,TS val ...,nop,wscale 7]` on both `SYN` and `SYN-ACK`.',
      comparisonTable: {
        title: 'TCP Loss Recovery & Congestion Control Mechanics Comparison',
        headers: ['Mechanism', 'Trigger Condition', 'Impact on cwnd / Latency', 'Common Failure / Diagnostic Trap'],
        rows: [
          ['Fast Retransmit (Dup ACK / RACK)', '3 Dup ACKs or RACK reorder-window expiry', 'Reduces `cwnd` moderately (~0.7x CUBIC); recovers in ~1 RTT', 'Per-packet ECMP reordering can mimic packet loss'],
          ['RTO Timeout', 'No ACKs arrive before RTO timer expires', 'Collapses `cwnd = 1 MSS` (Slow Start); multi-100ms stall', 'Tail drops on shallow switches or bursty micro-policers'],
          ['CUBIC (RFC 9438)', 'Any packet drop (`Ecn` or loss)', 'Fills bottleneck queues until drop -> high bufferbloat', 'Throughput collapses on high-BDP WAN with >0.1% random loss'],
          ['BBR (Bottleneck BW & RTT)', 'Continuous `BtlBw` & `RTprop` probing', 'Keeps bottleneck buffer nearly empty; steady pacing', 'Needs `fq` qdisc; BBRv1 can starve CUBIC on deep-buffer links']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Single-stream TCP copy over a 10 Gbps / 80 ms RTT dark-fiber WAN stalls near ~6.5 Mbps despite zero interface errors or drops',
          causes: [
            'RFC 7323 Window Scaling (`tcp_window_scaling=0` or middlebox stripping `wscale` in `SYN`/`SYN-ACK`) capped receive window at 65,535 bytes (`65535 * 8 / 0.08s = 6.55 Mbps`).',
            'Or socket buffer ceiling (`tcp_rmem` max / application explicit `SO_RCVBUF`) is stuck at 64–128 KiB (`BDP = 10 Gbps * 0.08s = 100 MB` needed for full line rate).'
          ],
          resolution: [
            'Capture the 3-way handshake with `tcpdump` and inspect `wscale` in both `SYN` and `SYN-ACK`; check `ss -tinmp` to confirm `wscale:N,M` is non-zero.',
            'Enable `tcp_window_scaling=1` and raise `tcp_rmem` / `tcp_wmem` max to at least `2 * BDP` (or remove hardcoded `SO_RCVBUF` in app code so Linux autotuning operates).'
          ]
        },
        {
          symptom: 'Clients experience intermittent 1s / 3s connection establishment hangs under traffic bursts while server CPU is only 30%',
          causes: [
            'Server `Accept` queue (`somaxconn` or app `listen(backlog)`) is overflowing (`Recv-Q > Send-Q` in `ss -lnt`), causing the kernel to drop final handshake `ACK`s or `SYN`s silently.',
            'Or upstream SYN-proxy/firewall hits embryonic connection table limits.'
          ],
          resolution: [
            'Check `nstat -az TcpExtListenOverflows TcpExtListenDrops` and `ss -lnt` on the target port.',
            'Raise `net.core.somaxconn` AND the application server listen backlog (e.g., NGINX `listen 443 backlog=4096;`), since the kernel caps at `min(somaxconn, app_backlog)`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does a large pileup of sockets in `CLOSE_WAIT` indicate a fundamentally different bug than a pileup in `TIME_WAIT`?',
          a: '`CLOSE_WAIT` occurs on the passive-closing host after receiving the remote peer’s `FIN` and sending `ACK`; the kernel waits indefinitely for the local application process to call `close()` before sending its own `FIN`. Thus thousands of `CLOSE_WAIT` sockets mean a local application bug (leaked file descriptors, blocked worker thread, missing `finally { close() }`). By contrast, `TIME_WAIT` (`2*MSL`) sits on the active closer AFTER the 4-way close finishes to protect delayed duplicate packets from corrupting a new connection on the same 4-tuple—indicating high short-lived connection churn (lack of HTTP keep-alive or connection pooling).',
          difficulty: 'Principal'
        },
        {
          q: 'Why can switching a high-BDP WAN file-transfer server from CUBIC to BBR raise throughput 10x on a link with 0.2% packet loss, and what prerequisite does Linux BBR require?',
          a: 'Loss-based CUBIC treats every packet drop as queue saturation and slashes `cwnd` by 30% (`beta=0.7`), then slowly climbs back; at 80–100 ms RTT with 0.2% random loss, CUBIC never recovers enough `cwnd` to approach 10G line rate. Model-based BBR decouples congestion pacing from isolated packet drops by measuring `BtlBw` and `RTprop`, pacing traffic smoothly at `BtlBw * RTprop` without filling router buffers. In Linux, BBR requires `net.core.default_qdisc=fq` (Fair Queue) so the kernel enforces hardware/timer-based pacing rather than bursting full windows back-to-back.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if a firewall or packet capture misses the initial TCP `SYN` and `SYN-ACK` packets when analyzing Window Scaling (RFC 7323)?',
          a: 'The Window Scale shift factor (`0–14`) is transmitted ONLY in the `SYN` and `SYN-ACK` segments and never repeated in subsequent data/ACK headers. If a stateful firewall fails over mid-flow without full TCP state sync—or if an engineer opens a packet capture taken mid-transfer—neither the firewall nor Wireshark knows the multiplier, causing Wireshark to display unscaled 16-bit window values (appearing tiny) and stateful window enforcement to wrongly drop packets.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Compare CUBIC vs BBR Over Simulated Lossy WAN (`tc netem`) & Verify RFC 7323',
        objectives: [
          'Demonstrate how 64 KiB window limits vs RFC 7323 scaling affect high-RTT throughput.',
          'Measure CUBIC vs BBR throughput and RTT latency under `50 ms` delay + `0.2%` packet loss.'
        ],
        steps: [
          'Create two Linux network namespaces connected via a `veth` pair and add `tc qdisc replace dev veth1 root netem delay 50ms loss 0.2%`.',
          'Run `iperf3` under `cubic` while monitoring `ss -tinmp` (`cwnd`, `retrans`, `rtt`); record sustained throughput.',
          'Switch sender to `fq` + `bbr` (`sysctl -w net.core.default_qdisc=fq net.ipv4.tcp_congestion_control=bbr`), repeat `iperf3`, and compare throughput and RTT stability.',
          'Rollback `tc qdisc del dev veth1 root` and restore `cubic` + `fq_codel`.'
        ]
      },
      references: [
        { label: 'IETF RFC 9293 (Transmission Control Protocol — TCP)', url: 'https://www.rfc-editor.org/info/rfc9293/' },
        { label: 'IETF RFC 7323 (TCP Extensions for High Performance — Window Scaling & Timestamps)', url: 'https://www.rfc-editor.org/info/rfc7323/' },
        { label: 'IETF RFC 2018 (TCP Selective Acknowledgment Options — SACK)', url: 'https://www.rfc-editor.org/info/rfc2018/' },
        { label: 'IETF RFC 9438 (CUBIC for Fast Long-Distance Networks)', url: 'https://www.rfc-editor.org/info/rfc9438/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. core-quic-http3-tls13
  // ---------------------------------------------------------------------------
  addTopic(
    transportCat,
    {
      id: 'tcp-quic-transport',
      name: 'TCP Congestion Control, QUIC & HTTP/3 Transport',
      summary: 'TCP state transitions, SYN/Accept queues, RFC 7323/2018 options, CUBIC vs BBR, Fast Retransmit vs RTO, QUIC RFC 9000, and NGFW inspection tradeoffs.'
    },
    {
      id: 'core-quic-http3-tls13',
      title: 'QUIC (RFC 9000), HTTP/3 over UDP/443, Connection Migration, 0-RTT Risks & NGFW Tradeoffs',
      level: 'Principal',
      studyTime: '3h',
      tags: ['QUIC', 'HTTP/3', 'RFC 9000', 'RFC 9114', 'TLS 1.3', '0-RTT', 'UDP 443', 'NGFW'],
      reviewDate: '2026-12-17',
      designBrief: 'Architect HTTP/3 over QUIC edge listeners with DCID-aware L4 balancing, 1200B path-MTU validation, safe 0-RTT anti-replay controls, and clean NGFW UDP/443 fallback without silent Happy Eyeballs stalls.',
      overview: 'QUIC (RFC 9000) and HTTP/3 (RFC 9114) move reliable, encrypted, multiplexed transport from kernel TCP into user-space UDP/443 with TLS 1.3 integrated directly into the handshake. While QUIC eliminates cross-stream TCP head-of-line blocking, accelerates setup to 1-RTT (or 0-RTT), and preserves live downloads across Wi-Fi-to-5G roaming via Connection IDs, it simultaneously breaks traditional NGFW visibility, stateless L4 ECMP assumptions, and TCP-based idle teardown—forcing network architects to choose explicitly between inspecting HTTP/2 over TCP vs allowing opaque UDP/443.',
      keyConcepts: [
        {
          term: 'QUIC Handshake & Eliminating Transport HoL Blocking',
          detail: 'HTTP/2 over TCP shares one byte stream: losing a single TCP packet stalls every multiplexed HTTP stream at the receiver kernel until retransmitted. QUIC implements independent reliability per stream inside encrypted UDP frames—dropping a packet in Stream 4 delays only Stream 4 while Stream 8 delivers immediately.'
        },
        {
          term: 'Integrated TLS 1.3 (1-RTT) & Header Encryption',
          detail: 'QUIC embeds TLS 1.3 `CRYPTO` frames directly in its handshake (1-RTT total for transport + crypto setup vs 2-RTT for TCP + TLS 1.3). Nearly all transport metadata—packet numbers, ACKs, stream IDs, and connection-close frames—are AEAD-encrypted, preventing OSSification by middleboxes.'
        },
        {
          term: 'Connection IDs (CIDs) & Seamless Roaming Migration',
          detail: 'QUIC identifies sessions by explicit variable-length Connection IDs (`DCID`/`SCID`) instead of the IP/Port 4-tuple. When a laptop moves from corporate Wi-Fi to LTE (changing client IP/NAT port), it transmits packets carrying the same server CID; the server verifies the new path with `PATH_CHALLENGE` / `PATH_RESPONSE` frames without tearing down TLS or HTTP/3 streams.'
        },
        {
          term: '0-RTT Early Data & Replay Attack Risk',
          detail: 'Returning clients holding a TLS 1.3 resumption ticket can transmit HTTP requests inside the very first Initial flight (`0-RTT`). However, `0-RTT` data is NOT forward-secret and CAN be captured and replayed by an on-path attacker—so servers MUST reject `0-RTT` for non-idempotent operations (`POST`, payments, auth mutations) or enforce strict single-use anti-replay caches.'
        },
        {
          term: 'NGFW Inspection, Amplification Guard & UDP/443 Policy Tradeoffs',
          detail: 'Because QUIC encrypts transport headers and lacks TCP `SYN`/`FIN`/`RST`, NGFWs cannot perform traditional SSL Forward Proxy MITM without terminating/downgrading QUIC, experience bloated UDP session tables waiting on 60s+ idle timers, and struggle with CID migration across stateful firewall clusters. Enterprises requiring DLP/IPS commonly block `UDP/443` cleanly so browsers fall back to inspectable HTTP/2 over `TCP/443`.'
        }
      ],
      architectureDetails: [
        'QUIC Path MTU & 1200-Byte Initial Padding: RFC 9000 mandates that all QUIC Initial packets (client flight and amplification-bounded replies) are padded to at least 1200 bytes to verify minimum IPv6-compatible MTU upfront and prevent UDP amplification attacks (servers cannot send >3x bytes received before validating client source address ownership). Networks with broken <1200B tunnel MTUs silently drop QUIC Initials before any handshake completes.',
        'L4 Load Balancers & Connection Migration Hazards: Standard stateless 5-tuple ECMP hashes break when a roaming client NAT-rebinds to a new source port, routing subsequent packets to a different backend server that lacks the TLS/QUIC state. Production QUIC clusters encode a server/worker routing token inside the server-chosen `DCID` so L4 balancers (Envoy/Katran/Maglev) route consistently by `DCID` rather than 5-tuple.',
        'Preconditions & Operational Risk Warning: When blocking `UDP/443` on enterprise NGFWs to enforce TLS/HTTP2 DLP inspection, silently dropping `UDP/443` (instead of sending ICMP Port Unreachable or stripping `Alt-Svc` headers) forces browsers to rely on Happy Eyeballs race timers (~300 ms fallback delay on every cold origin load) and breaks native QUIC-only apps (e.g., some mobile APIs or HTTP/3 telemetry clients). Conversely, enabling `0-RTT` (`ssl_early_data on`) across state-changing API routes without application-layer `Early-Data: 1` validation creates critical replay vulnerabilities.',
        'Deterministic Rollback: Keep `ssl_early_data off;` by default until API gateways enforce idempotency checks on `Early-Data` headers. On edge proxies/firewalls, rollback HTTP/3 advertisement immediately by removing `listen 443 quic` and the `Alt-Svc: h3=":443"` response header (or setting `Alt-Svc: clear`), and revert firewall `UDP/443` block/allow policies from version-controlled security rules.'
      ],
      cliConfigs: [
        {
          title: 'NGINX HTTP/3 (QUIC UDP/443) + Safe Alt-Svc & Disabled 0-RTT Replay Exposure',
          platform: 'NGINX 1.25+ / Linux Edge Reverse Proxy',
          code: `server {
    listen 443 ssl;
    listen [::]:443 ssl;
    listen 443 quic reuseport;
    listen [::]:443 quic reuseport;

    server_name api.corp.example;

    # TLS 1.3 required by RFC 9001 for QUIC
    ssl_protocols TLSv1.3;
    ssl_certificate     /etc/pki/tls/certs/api.corp.example.fullchain.pem;
    ssl_certificate_key /etc/pki/tls/private/api.corp.example.key;

    # Security Guardrail: disable 0-RTT early data unless backend explicitly rejects non-idempotent Early-Data: 1
    ssl_early_data off;

    # Advertise HTTP/3 cleanly; set 'Alt-Svc: clear' to roll back browser QUIC usage immediately
    add_header Alt-Svc 'h3=":443"; ma=86400' always;
    add_header QUIC-Status $http3 always;

    location / {
        proxy_pass http://backend_api_pool;
        proxy_http_version 1.1;
    }
}
# Rollback: comment out 'listen ... quic' lines, change Alt-Svc to 'clear', and run: nginx -t && systemctl reload nginx`
        },
        {
          title: 'Verify HTTP/3 QUIC Handshake, Initial Padding (1200B), CID & Fallback Diagnostics',
          platform: 'Linux curl / tshark / tcpdump (Diagnostic Only)',
          code: `# 1. Test explicit HTTP/3 negotiation and inspect protocol version & timing
curl -I --http3-only -w "http_version=%{http_version} time_connect=%{time_connect}s time_total=%{time_total}s\n" https://api.corp.example/health

# 2. Test graceful fallback when UDP/443 is blocked (HTTP/2 over TCP/443)
curl -I --http3 -w "http_version=%{http_version}\n" https://api.corp.example/health

# 3. Capture UDP/443 QUIC Initial packets (verify >=1200B padding & Initial DCID/SCID)
tshark -i eth0 -f "udp port 443" -Y "quic" -V -c 10

# 4. Check kernel UDP socket buffer & packet drops on QUIC edge proxy
ss -unap | grep ":443"
nstat -az UdpInErrors UdpRcvbufErrors`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `curl --http3-only` outputs `HTTP/3 200`, `http_version=3`, and `quic-status: h3`; `tshark` decodes `QUIC Initial` frame padded to `>=1200` bytes carrying `DCID`/`SCID` and embedded TLS 1.3 `ClientHello` SNI; when `UDP/443` is blocked on the lab firewall, `curl --http3` falls back cleanly to `http_version=2` over `TCP/443`.',
      comparisonTable: {
        title: 'HTTP/2 over TCP+TLS 1.3 vs HTTP/3 over QUIC (RFC 9000 / 9114)',
        headers: ['Feature', 'HTTP/2 (TCP + TLS 1.3)', 'HTTP/3 (QUIC over UDP/443)'],
        rows: [
          ['Handshake RTT', '2-RTT cold (1 TCP + 1 TLS 1.3)', '1-RTT cold (transport + TLS 1.3 combined); 0-RTT resumed'],
          ['Stream Multiplexing', 'Single TCP stream -> HoL blocking on packet loss', 'Independent QUIC streams -> zero cross-stream HoL blocking'],
          ['Network Roaming', 'Bound to 4-tuple -> drops on Wi-Fi to 5G switch', 'Connection ID (`DCID`) migration survives IP/port changes'],
          ['NGFW Visibility & MITM', 'TCP flags + clear TLS SNI + mature TLS decryption proxies', 'Encrypted headers; enterprise NGFWs often block UDP/443 to force H2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Users experience slow initial page loads (~300–500 ms extra delay) whenever accessing external SaaS apps across the corporate NGFW',
          causes: [
            'The NGFW silently drops `UDP/443` (QUIC) without sending ICMP Port Unreachable or disabling `Alt-Svc` via decrypted HTTP headers, forcing browsers to race QUIC and wait out the Happy Eyeballs fallback timer before switching to `TCP/443`.'
          ],
          resolution: [
            'Verify with `tshark -f "udp port 443"` whether client QUIC Initial packets receive zero response while TCP/443 succeeds 300ms later.',
            'Either explicitly allow QUIC for trusted non-DLP destinations, OR configure the NGFW application block rule on `quic` to inject an immediate deny/ICMP unreachable (and strip `Alt-Svc` on decrypted HTTP/2) so browsers bypass QUIC immediately.'
          ]
        },
        {
          symptom: 'HTTP/3 connections fail to establish over a site-to-site IPsec/GRE tunnel while HTTP/2 works normally',
          causes: [
            'QUIC Initial packets are padded to >=1200 bytes with Don’t Fragment (`DF=1`) set (or tunnel MTU drops below 1200B), and intermediate routers fail to deliver ICMP Packet Too Big/Frag Needed.'
          ],
          resolution: [
            'Check tunnel effective MTU (`ip route get <dest>`); ensure effective IP path MTU >= 1280 bytes and permit ICMP Type 3 Code 4 (IPv4) / ICMPv6 Type 2 (IPv6).',
            'Test `ping -M do -s 1200 <target>` across the tunnel to confirm 1228B+ frames traverse unfragmented.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does HTTP/3 over QUIC eliminate head-of-line (HoL) blocking that affects HTTP/2 over TCP, and where can HoL blocking still occur?',
          a: 'HTTP/2 multiplexes concurrent streams inside a single TCP byte stream; if one TCP segment carrying Stream A is lost, the receiver OS kernel buffers all subsequent segments (even complete frames for Stream B and C) until the gap is retransmitted. QUIC places per-stream sequencing and retransmission inside encrypted user-space UDP frames, so losing a packet in Stream A only pauses Stream A while Streams B and C deliver immediately. However, HoL blocking can still happen at the application layer if HTTP/3 QPACK header-table updates depend on a lost encoder stream packet, or inside single-stream bulk transfers.',
          difficulty: 'Principal'
        },
        {
          q: 'What security risk makes QUIC `0-RTT` early data dangerous for API endpoints, and how should architects mitigate it?',
          a: 'QUIC `0-RTT` allows a returning client to attach application data to its very first Initial packet using a cached PSK before the server confirms freshness. Because an on-path attacker can capture and replay that first UDP datagram to the server multiple times, `0-RTT` lacks replay protection and forward secrecy. Architects mitigate this by disabling `ssl_early_data`, or strictly rejecting `0-RTT` (`HTTP 425 Too Early`) for all non-idempotent methods (`POST`, `PUT`, `DELETE`, auth/financial calls) and using single-use anti-replay bloom filters on edge gateways.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do many security-regulated enterprises deliberately block `UDP/443` (QUIC) on perimeter firewalls, and what happens to browsers when they do?',
          a: 'Enterprise NGFWs rely on TLS Forward Proxy MITM, App-ID, and IPS/DLP inspection built around TCP state machines and readable TCP/TLS flows. QUIC encrypts transport headers, cannot be transparently MITM-decrypted by legacy TCP SSL proxies, and bypasses TCP-based DLP rules. When enterprises block `UDP/443`, modern browsers detect the UDP failure via Happy Eyeballs racing and transparently fall back to HTTP/2 or HTTP/1.1 over `TCP/443`—where the NGFW can inspect and decrypt traffic normally.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect QUIC Initial Frames, Connection IDs & Enterprise HTTP/2 Fallback',
        objectives: [
          'Verify QUIC 1200B Initial padding, Connection IDs, and HTTP/3 negotiation using `curl` and `tshark`.',
          'Observe browser/client fallback latency when `UDP/443` is blocked silently vs rejected cleanly.'
        ],
        steps: [
          'Configure an isolated NGINX/Caddy lab container listening on both `TCP/443` and `UDP/443` with `Alt-Svc: h3=":443"`.',
          'Run `tshark` filtering `udp.port == 443` while invoking `curl --http3-only`; verify Initial packet length >= 1200B and inspect `DCID`/`SCID`.',
          'Add an `iptables`/`nftables` `DROP` on `UDP/443` and measure fallback timing with `curl --http3`, then replace `DROP` with `REJECT --reject-with icmp-port-unreachable` and compare connection setup time.',
          'Rollback firewall rules and container config cleanly.'
        ]
      },
      references: [
        { label: 'IETF RFC 9000 (QUIC: A UDP-Based Multiplexed and Secure Transport)', url: 'https://www.rfc-editor.org/info/rfc9000/' },
        { label: 'IETF RFC 9114 (HTTP/3)', url: 'https://www.rfc-editor.org/info/rfc9114/' },
        { label: 'IETF RFC 8446 (The Transport Layer Security Protocol Version 1.3)', url: 'https://www.rfc-editor.org/info/rfc8446/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. core-ipv6-nat64-464xlat
  // ---------------------------------------------------------------------------
  addTopic(
    transportCat,
    {
      id: 'ipv6-transition-nat64',
      name: 'Enterprise IPv6 Transition, NAT64/DNS64 & 464XLAT',
      summary: 'Dual-Stack operational debt vs IPv6-only networks with NAT64/DNS64 (RFC 6146/6147), 464XLAT (RFC 6877), PREF64, and Happy Eyeballs v2 (RFC 8305).'
    },
    {
      id: 'core-ipv6-nat64-464xlat',
      title: 'Enterprise IPv6 Transition: Dual-Stack vs NAT64/DNS64 (RFC 6146/6147), 464XLAT & Happy Eyeballs v2',
      level: 'Principal',
      studyTime: '3h',
      tags: ['IPv6', 'Dual-Stack', 'NAT64', 'DNS64', '464XLAT', 'CLAT', 'PLAT', 'Happy Eyeballs', 'RFC 8305'],
      reviewDate: '2026-12-17',
      designBrief: 'Transition campuses from Dual-Stack operational bloat to IPv6-only access backed by PREF64/DNS64, stateful PLAT NAT64, endpoint CLAT (464XLAT), and 20B translation MTU headroom.',
      overview: 'Running enterprise Dual-Stack indefinitely doubles routing tables, firewall rulebases, IPAM records, and troubleshooting complexity while never solving RFC 1918 IPv4 exhaustion across cloud/Kubernetes estates. Modern large-scale campuses and mobile carriers instead deploy IPv6-only client/Pod access networks paired with stateful NAT64 (RFC 6146), DNS64 (RFC 6147), and 464XLAT (RFC 6877) for legacy IPv4-literal applications—while guarding against the silent failure-masking of Happy Eyeballs v2 (RFC 8305) during migration.',
      keyConcepts: [
        {
          term: 'Dual-Stack vs IPv6-Only + Transition',
          detail: 'Dual-Stack operates IPv4 and IPv6 end-to-end on every VLAN/VRF—simple for gradual onboarding, but doubles ACLs, ARP+ND scale, DHCPv4+SLAAC/DHCPv6 maintenance, and leaves RFC 1918 overlap unresolved. IPv6-only internal access eliminates internal IPv4 management and concentrates IPv4 addresses solely at border NAT64/PLAT gateways.'
        },
        {
          term: 'NAT64 (RFC 6146) & DNS64 (RFC 6147)',
          detail: 'When an IPv6-only host queries `legacy.example` that publishes only an `A` record (`198.51.100.10`), the **DNS64** resolver synthesizes an `AAAA` record embedding the 32-bit IPv4 into the NAT64 prefix (`64:ff9b::198.51.100.10`, RFC 6052 Well-Known Prefix `64:ff9b::/96` or a Network-Specific Prefix). The **NAT64** gateway receives IPv6 packets for `64:ff9b::/96`, translates headers statefully to IPv4, and tracks 5-tuples in its Binding Information Base (BIB).'
        },
        {
          term: '464XLAT (CLAT + PLAT, RFC 6877)',
          detail: 'Pure DNS64/NAT64 fails when legacy apps hardcode IPv4 literals (`192.0.2.50`) or use IPv4-only socket APIs (`AF_INET`) skipping DNS! **464XLAT** places a stateless **CLAT** (Customer-side Translator, SIIT `1:1` header translation using RFC 7335 `192.0.0.0/29`) on the endpoint/CPE to translate `IPv4 -> IPv6` toward `64:ff9b::/96`, which the network **PLAT** (stateful NAT64) translates back to public IPv4 (`IPv4 -> IPv6 -> IPv4`).'
        },
        {
          term: 'Happy Eyeballs v2 (RFC 8305)',
          detail: 'Dual-stack clients query `AAAA` and `A` concurrently; if `A` returns first, the client waits `50 ms` (Resolution Delay) for `AAAA`, interleaves IPv6/IPv4 candidates, and staggers TCP connection attempts every `250 ms` (Connection Attempt Delay), adopting whichever completes first. This prevents 75s hangs on broken IPv6 paths—at the cost of silently hiding broken IPv6 networks from Ops teams!'
        },
        {
          term: 'DNSSEC & PREF64 (RFC 8781) Interaction',
          detail: 'Because DNS64 rewrites DNS answers (`A` -> synthesized `AAAA`), a DNSSEC-validating stub resolver on the endpoint will reject synthesized records as tampered! Deploying `PREF64` in IPv6 Router Advertisements (or DHCPv6/PvD) lets the endpoint OS learn the NAT64 prefix directly and perform local synthesis/CLAT translation without breaking end-to-end DNSSEC.'
        }
      ],
      architectureDetails: [
        'IPv6-to-IPv4 Header Overhead & MTU Planning: An IPv6 header is 40 bytes (vs 20 bytes for IPv4), so translating IPv4 -> IPv6 across CLAT/NAT64 increases packet size by 20 bytes. Ensure the IPv6 access fabric supports at least `1500`–`1520` MTU (or enforces `1280` minimum MTU / ICMPv6 Packet Too Big Type 2 generation) so translated 1500B IPv4 payloads do not silently blackhole.',
        'Well-Known Prefix (`64:ff9b::/96`) vs Network-Specific Prefix (NSP): `64:ff9b::/96` MUST NOT be used to reach RFC 1918 private IPv4 destinations per RFC 6052/6146 restrictions (some stacks refuse translating `64:ff9b::10.0.0.0/8`), and MUST NEVER be leaked to the global Internet DFZ. Internal enterprise IPv4-only legacy servers accessed from IPv6-only clients should use a dedicated `/96` carved from your own GUA/ULA space (NSP).',
        'Preconditions & Operational Risk Warning: Turning off IPv4 (moving a subnet from Dual-Stack to IPv6-Only) before auditing IPv4-literal dependencies (legacy VPNs, printers, license servers, container registries) and deploying CLAT (native in Android/iOS/macOS/Windows 11/Linux `clatd`) + `PREF64` breaks IPv4-hardcoded clients immediately. Under-sizing the NAT64 IPv4 egress pool or `BIB` session limits causes global port exhaustion across the campus. Never deploy DNS64 on authoritative-only servers or for zones already holding valid `AAAA` records pointing to reachable IPv6 targets.',
        'Deterministic Rollback: Stage IPv6-only + NAT64 on a dedicated canary VLAN/SSID (`100%` reversible via DHCPv4 re-enablement). Keep DHCPv4 scopes paused-ready rather than deleted during pilot phases, retain DNS64 `exclude` ACLs / non-DNS64 fallback resolver IPs, and revert Router Advertisements (`no ipv6 nd ra pref64` / `AdvNAT64Prefix` removal) + restore Dual-Stack DHCPv4 immediately if legacy apps fail.'
      ],
      cliConfigs: [
        {
          title: 'Linux Jool Stateful NAT64 + BIND9 DNS64 + radvd PREF64 Lab Configuration',
          platform: 'Linux (Jool NAT64 + BIND9 + radvd)',
          code: `# 1. Enable IPv4/IPv6 forwarding and load stateful Jool NAT64 kernel instance
sysctl -w net.ipv4.ip_forward=1
sysctl -w net.ipv6.conf.all.forwarding=1
modprobe jool
jool instance add "corp-nat64" --netfilter --pool6 64:ff9b::/96
jool -i "corp-nat64" pool4 add --tcp 198.51.100.10 10000-65000
jool -i "corp-nat64" pool4 add --udp 198.51.100.10 10000-65000
jool -i "corp-nat64" pool4 add --icmp 198.51.100.10 10000-65000

# 2. BIND9 DNS64 recursive resolver snippet (/etc/bind/named.conf.options)
# dns64 64:ff9b::/96 {
#     clients { any; };
#     mapped { !10.0.0.0/8; !192.168.0.0/16; any; };
#     exclude { 64:ff9b::/96; };
# };

# 3. radvd PREF64 announcement (/etc/radvd.conf) so endpoints discover NAT64 prefix for local CLAT
# interface eth0 {
#     AdvSendAdvert on;
#     prefix 2001:db8:10::/64 { AdvOnLink on; AdvAutonomous on; };
#     nat64prefix 64:ff9b::/96 { AdvValidLifetime 1800; };
# };

# Rollback:
# jool instance remove "corp-nat64"`
        },
        {
          title: 'Verify DNS64 Synthesis, NAT64 BIB Session State & Happy Eyeballs v2 Timing',
          platform: 'Linux / dig / jool / curl (Diagnostic Only)',
          code: `# 1. Verify DNS64 synthesizes AAAA (64:ff9b::<hex-ipv4>) ONLY when authoritative AAAA is absent
dig @2001:db8:53::53 ipv4only.arpa AAAA +short
dig @2001:db8:53::53 ipv4only.arpa A +short

# 2. Test IPv6-only data plane across NAT64 and inspect active BIB / session translations
ping -6 -c 3 64:ff9b::192.0.2.1
jool -i "corp-nat64" session display --tcp --numeric | head -n 20
jool -i "corp-nat64" stats display

# 3. Measure Happy Eyeballs v2 behavior vs strict IPv6-only reachability
curl -6 -v --max-time 5 https://dualstack.corp.example/
curl -v --happy-eyeballs-timeout-ms 250 https://dualstack.corp.example/`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `dig` against DNS64 for an IPv4-only hostname (`192.0.2.1`) returns synthesized `64:ff9b::c000:201`; `jool session display` records `(2001:db8:10::42#51234 -> 64:ff9b::c000:201#443) <-> (198.51.100.10#10412 -> 192.0.2.1#443)`; `curl -6` fails cleanly when IPv6 path MTU/routing is broken even though default Happy Eyeballs falls back to IPv4 in ~250 ms.',
      comparisonTable: {
        title: 'Enterprise IPv6 Transition Architectures Compared',
        headers: ['Architecture', 'Client Addressing', 'IPv4-Literal App Support', 'Operational & Scaling Profile'],
        rows: [
          ['Dual-Stack', 'IPv4 + IPv6 everywhere', 'Native (uses IPv4 directly)', 'Doubles ACLs, routing, IPAM, DHCPv4+ND surface; keeps RFC 1918 debt'],
          ['IPv6-Only + NAT64/DNS64', 'IPv6 only on access', 'Fails (apps bypass DNS -> no `64:ff9b::/96`)', 'Cleanest L2/L3 fabric; requires DNS64 + NAT64 border gateway'],
          ['IPv6-Only + 464XLAT', 'IPv6 on wire + local CLAT IPv4', 'Full support via stateless CLAT -> PLAT', 'Gold standard for mobile/enterprise IPv6-only; relies on OS/CPE CLAT + PREF64']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-stack enterprise users report zero complaints, yet IPv6 observability shows 95% of traffic still flowing over legacy IPv4',
          causes: [
            'Happy Eyeballs v2 (RFC 8305) is silently masking a broken IPv6 path (missing default route, blocked ICMPv6 Type 2 PTB, or asymmetric IPv6 firewall policy) by falling back to IPv4 in 250 ms.'
          ],
          resolution: [
            'Do not rely on Dual-Stack user complaints to validate IPv6 health! Run explicit `curl -6` / `ping -6` synthetic monitoring from every subnet.',
            'Capture `icmpv6.type == 2` and IPv6 TCP SYNs on the perimeter firewall to fix the broken IPv6 leg before shifting subnets to IPv6-only.'
          ]
        },
        {
          symptom: 'A legacy desktop agent fails with "Network Unreachable" on an IPv6-only VLAN even though web browsers reach the same IPv4-only server via NAT64/DNS64',
          causes: [
            'The desktop agent connects to a hardcoded IPv4 literal (e.g., `198.51.100.50:8443`) or calls `getaddrinfo` with `AF_INET` only, bypassing DNS64 synthesis.',
            'The client OS lacks an active CLAT daemon (or `PREF64` RA option was omitted, preventing automatic CLAT activation).'
          ],
          resolution: [
            'Verify whether the router advertises `PREF64` (`radvd` / IOS-XE RA) and confirm whether the endpoint OS activated its local CLAT interface (`192.0.0.x`).',
            'Either enable OS/CPE CLAT (`464XLAT`) + `PREF64`, migrate the client app to hostname DNS lookup, or isolate legacy non-CLAT endpoints until retired.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does pure NAT64/DNS64 fail for legacy IPv4-literal applications, and how does 464XLAT solve it?',
          a: 'DNS64 only intercepts DNS `AAAA` queries for hostnames that lack native IPv6 records, returning a synthesized `64:ff9b::/96` IPv6 address. If an application hardcodes an IPv4 literal (`http://192.0.2.10`) or binds exclusively to IPv4 sockets (`AF_INET`), it never sends a DNS query—so it has no IPv6 destination and fails. 464XLAT introduces a stateless CLAT translator on the endpoint/CPE that assigns a local IPv4 address (`192.0.0.0/29`), statelessly translates outgoing IPv4 packets into IPv6 (`64:ff9b::<dst_ipv4>`), and lets the upstream stateful PLAT (NAT64) translate them back to IPv4.',
          difficulty: 'Principal'
        },
        {
          q: 'How does Happy Eyeballs v2 (RFC 8305) prevent IPv6 rollout outages, and why is it a double-edged sword for network architects?',
          a: 'Happy Eyeballs v2 issues concurrent `AAAA` and `A` lookups, waits up to 50 ms if `A` arrives first, interleaves IPv6 and IPv4 candidates, and launches staggered TCP `SYN` attempts 250 ms apart—picking the fastest successful handshake. While this protects end users from 75-second timeouts on broken IPv6 paths, it also masks severe IPv6 routing, firewall, or PMTUD failures behind healthy IPv4 fallback—lulling teams into false confidence until IPv4 is turned off.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does DNS64 conflict with validating DNSSEC stub resolvers, and how does RFC 8781 (`PREF64`) resolve the conflict?',
          a: 'DNS64 synthesizes an `AAAA` record on the recursive resolver that was never signed by the domain’s authoritative DNSSEC zone key. If the endpoint runs a strict DNSSEC-validating stub resolver, it rejects the unsigned/mismatched `AAAA` record as spoofed. Advertising the NAT64 prefix directly in Router Advertisements (`PREF64`, RFC 8781) lets the endpoint learn the prefix natively, validate the authentic `A` record via DNSSEC, and synthesize `64:ff9b::/96` locally on the host.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build an IPv6-Only Client Network with Jool NAT64, DNS64 & Happy Eyeballs Diagnostics',
        objectives: [
          'Demonstrate DNS64 `AAAA` synthesis and Jool stateful `NAT64` translation from an IPv6-only namespace to an IPv4-only server.',
          'Observe why IPv4 literals fail without CLAT (`464XLAT`) and verify Happy Eyeballs fallback.'
        ],
        steps: [
          'Create three Linux namespaces (`v6client` with `2001:db8:10::2/64` only, `nat64gw` dual-homed with Jool `64:ff9b::/96`, and `v4server` with `192.0.2.10/24`).',
          'Configure BIND9/Unbound DNS64 on `nat64gw` and verify `dig AAAA v4only.lab` returns `64:ff9b::c000:20a`.',
          'Run `curl http://v4only.lab` from `v6client` (succeeds via NAT64), then test `curl http://192.0.2.10` (fails without CLAT, demonstrating the exact 464XLAT requirement).',
          'Tear down the Jool instance and test namespaces cleanly.'
        ]
      },
      references: [
        { label: 'IETF RFC 6146 (Stateful NAT64: Network Address and Protocol Translation from IPv6 to IPv4)', url: 'https://www.rfc-editor.org/info/rfc6146/' },
        { label: 'IETF RFC 6147 (DNS64: DNS Extensions for Network Address Translation from IPv6 to IPv4)', url: 'https://www.rfc-editor.org/info/rfc6147/' },
        { label: 'IETF RFC 6877 (464XLAT: Combination of Stateful and Stateless Translation)', url: 'https://www.rfc-editor.org/info/rfc6877/' },
        { label: 'IETF RFC 8305 (Happy Eyeballs Version 2: Better Connectivity Using Concurrency)', url: 'https://www.rfc-editor.org/info/rfc8305/' }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. core-ospfv3-ipv6-design
  // ---------------------------------------------------------------------------
  addTopic(
    routingCat,
    {
      id: 'ospfv3-ipv6-routing',
      name: 'OSPFv3 Address Families & IPv6 IGP Design',
      summary: 'OSPFv3 RFC 5340 Link/Intra-Area-Prefix LSAs, RFC 5838 Address Families, FE80 link-local next-hops, prefix suppression, and NSSA summarization.'
    },
    {
      id: 'core-ospfv3-ipv6-design',
      title: 'OSPFv3 (RFC 5340), Address Families (RFC 5838), FE80 Next-Hops, Prefix Suppression & NSSA Summarization',
      level: 'Principal',
      studyTime: '3h',
      tags: ['OSPFv3', 'RFC 5340', 'RFC 5838', 'IPv6', 'FE80', 'Prefix Suppression', 'NSSA', 'FRRouting'],
      reviewDate: '2026-12-17',
      designBrief: 'Engineer dual-AF OSPFv3 cores using FE80 link-local unnumbered transit links, Type 8/9 PRC stability, safe NSSA Forwarding-Address preservation under prefix-suppression, and ABR summary boundaries.',
      overview: 'OSPFv3 (RFC 5340) is not merely "OSPFv2 with 128-bit addresses"—it completely decouples graph topology calculation from IP prefix advertisement, runs directly over IPv6 link-local addresses (`FE80::/10`), and supports multiple Address Families (`ipv4 unicast` + `ipv6 unicast`) via RFC 5838 Instance IDs. Senior routing architects must understand Type 8 Link-LSAs and Type 9 Intra-Area-Prefix-LSAs, why `FE80::` next-hops enable unnumbered P2P cores, how `prefix-suppression` interacts dangerously with NSSA Forwarding Addresses, and how to summarize cleanly at ABR/NSSA boundaries.',
      keyConcepts: [
        {
          term: 'Topology-to-Prefix Separation (Type 1/2 vs Type 8 & Type 9 LSAs)',
          detail: 'In OSPFv3, Type 1 Router-LSAs (`0x2001`) and Type 2 Network-LSAs (`0x2002`) carry ZERO IP prefixes—only Router-IDs and 32-bit Interface IDs! IPv6 prefixes are isolated in **Type 8 Link-LSAs** (`0x0008`, link-local scope advertising link-local `FE80::` address + prefixes) and **Type 9 Intra-Area-Prefix-LSAs** (`0x2009`, area scope). Adding or flapping a stub subnet triggers only Partial Route Calculation (PRC), never a full Dijkstra SPF!'
        },
        {
          term: 'OSPFv3 Address Families (RFC 5838) & Instance ID',
          detail: 'RFC 5838 uses the OSPFv3 packet header `Instance ID` field (`0–31` = IPv6 unicast, `64–95` = IPv4 unicast, `32–63`/`96–127` = multicast) so one OSPFv3 process carries separate IPv6 and IPv4 topologies. Crucial catch: even the `ipv4 unicast` Address Family sends OSPFv3 Hellos over IPv6 link-local `FE80::` (`FF02::5`), requiring IPv6 link-local to be active on participating interfaces!'
        },
        {
          term: 'Link-Local (FE80::) Next-Hops & Unnumbered P2P Cores',
          detail: 'OSPFv3 installs the neighbor’s link-local `FE80::` address (learned from Hello source + Type 8 Link-LSA) + egress interface as the RIB/FIB next-hop. Consequently, point-to-point core transit links do NOT even need global unicast `/127` addresses—just `ipv6 enable`—eliminating transit address consumption and external reachability to core router links.'
        },
        {
          term: 'Prefix Suppression & Forwarding Address (FA) Hazard',
          detail: 'Configuring `prefix-suppression` suppresses transit interface prefixes from Type 9 Intra-Area-Prefix-LSAs (keeping loopbacks and passive user subnets), cutting LSDB size and shrinking attack surface. WARNING: If an NSSA ASBR uses a transit interface IP as the Type-7 Forwarding Address (`FA`) while `prefix-suppression` is active on that interface, the ABR cannot resolve the `FA` in Area 0/NSSA and drops the translated Type-5 external route!'
        },
        {
          term: 'NSSA Translation & Summarization (Type 7 -> Type 5)',
          detail: 'In an OSPFv3 NSSA, local ASBRs originate Type 7 LSAs (`0x2007`); the highest Router-ID ABR translates them into Type 5 AS-External-LSAs (`0x4005`). ABRs summarize inter-area Type 3 prefixes via `area <id> range <prefix>` and summarize NSSA Type 7->5 routes via `summary-prefix` on the translating ABR (or `no-redistribution` / `nssa translate type7 suppress-fa` when prefix suppression hides transit subnets).'
        }
      ],
      architectureDetails: [
        'Router-ID & Authentication Differences from OSPFv2: OSPFv3 still requires a 32-bit Router-ID (`10.255.0.1`)—if an interface lacks an IPv4 address on an IPv6-only router, OSPFv3 will NOT start unless `router-id` is statically configured! Clear-text/MD5 TLVs are removed; OSPFv3 relies on IPsec AH/ESP (RFC 4552) or native HMAC-SHA Authentication Trailers (RFC 7166).',
        'Why RFC 5838 IPv4-over-OSPFv3 Still Uses IPv6 Link-Local Transport: On an interface configured for `ospfv3 1 ipv4 area 0`, the protocol sends Hello/DBD/LSU packets inside IPv6 headers sourced from `FE80::` to `FF02::5`, while advertising IPv4 prefixes in Type 9 / Type 3 / Type 5 LSAs and computing IPv4 next-hops from the Type 8 Link-LSA (carrying an IPv4 address in its Link-Local field or mapped tunnel). Forgetting `ipv6 enable` on an interface leaves the IPv4 AF silently down.',
        'Preconditions & Operational Risk Warning: Before deploying `prefix-suppression` across an OSPFv3 area containing NSSA ASBRs, verify whether external Type-7 LSAs carry a non-zero Forwarding Address (`FA`) pointing to a suppressed transit link—failing to verify this causes silent external blackholes across the backbone after Type-7-to-Type-5 translation. Additionally, changing `router-id` or RFC 5838 `instance-id` drops all active adjacencies immediately. On `ipv6 enable` unnumbered transit links, note that ICMPv6 TTL-exceeded traceroutes will source from the loopback only if `ip6 icmp error-interval` / loopback source-interface is configured; otherwise traceroute sources from `FE80::` or unrouted links.',
        'Deterministic Rollback: Snapshot running OSPFv3 config and current `show ospfv3 neighbor` / `show ipv6 route ospf` baselines. To revert a broken NSSA summarization or `prefix-suppression` blackhole immediately, run `no prefix-suppression` on the affected interface/process (or configure `area <id> nssa translate type7 suppress-fa` on the translating ABR) and confirm Type-5 LSA installation with `show ospfv3 database external`.'
      ],
      cliConfigs: [
        {
          title: 'OSPFv3 Address Families (RFC 5838), Prefix Suppression & NSSA Summarization',
          platform: 'Cisco IOS-XE 17.15 (Multi-AF OSPFv3)',
          code: `router ospfv3 10
 router-id 10.255.0.1
 auto-cost reference-bandwidth 1000000
 prefix-suppression
 !
 address-family ipv6 unicast
  passive-interface default
  no passive-interface HundredGigE1/0/1
  no passive-interface HundredGigE1/0/2
  area 10 nssa translate type7 suppress-fa
  area 10 range 2001:db8:10::/48
  summary-prefix 2001:db8:900::/48
 !
 address-family ipv4 unicast
  passive-interface default
  no passive-interface HundredGigE1/0/1
  no passive-interface HundredGigE1/0/2
  area 10 range 10.10.0.0 255.255.0.0
!
interface HundredGigE1/0/1
 description P2P-CORE-UPLINK-UNNUMBERED-V6
 ipv6 enable
 ospfv3 network point-to-point
 ospfv3 10 ipv6 area 0
 ospfv3 10 ipv4 area 0
!
! Rollback: remove 'prefix-suppression' or 'summary-prefix' under router ospfv3 10 if NSSA FA reachability fails`
        },
        {
          title: 'FRRouting (ospf6d) OSPFv3 IPv6 Design & Verification Commands',
          platform: 'FRRouting (FRR) ospf6d & Cisco IOS-XE Verification',
          code: `! --- FRRouting (FRR) /etc/frr/frr.conf ---
interface eth1
 ipv6 ospf6 network point-to-point
 ipv6 ospf6 area 0.0.0.10
!
router ospf6
 ospf6 router-id 10.255.0.2
 auto-cost reference-bandwidth 1000000
 area 0.0.0.10 nssa
 area 0.0.0.10 range 2001:db8:10::/48

# --- Verification Commands (FRR vtysh & IOS-XE) ---
# FRR: inspect neighbors, Link-LSAs (Type 8), Intra-Area-Prefix (Type 9), NSSA (Type 7)
show ipv6 ospf6 neighbor
show ipv6 ospf6 database link
show ipv6 ospf6 database intra-prefix
show ipv6 ospf6 database nssa
show ipv6 route ospf6

# IOS-XE equivalent:
# show ospfv3 neighbor
# show ospfv3 database link
# show ospfv3 database prefix
# show ospfv3 database nssa-external`
        }
      ],
      expected: 'Simulated evidence (offline routing model): `show ospfv3 neighbor` reports `FULL/ -` over `HundredGigE1/0/1` with neighbor Link-Local `FE80::20C:29FF:FE12:3401`; `show ipv6 route ospf` shows remote loopback `2001:db8:ffff::2/128 via FE80::20C:29FF:FE12:3401, HundredGigE1/0/1` with zero transit `/64` link prefixes in the LSDB; NSSA ABR summarizes Area 10 prefixes into `2001:db8:10::/48` and `2001:db8:900::/48` with reachable Type-5 routes.',
      comparisonTable: {
        title: 'OSPFv2 (RFC 2328) vs OSPFv3 (RFC 5340 / RFC 5838)',
        headers: ['Attribute', 'OSPFv2', 'OSPFv3'],
        rows: [
          ['Transport & Next-Hop', 'IPv4 Proto 89 (`224.0.0.5`/`.6`); IPv4 next-hops', 'IPv6 Link-Local `FE80::` (`FF02::5`/`.6`); `FE80::` next-hops'],
          ['Router & Network LSAs', 'Carry IP subnets directly -> prefix flap triggers full SPF', 'Carry topology/Interface-IDs only; prefixes moved to Type 8 & Type 9 -> PRC only'],
          ['Address Families', 'IPv4 unicast only', 'IPv6 + IPv4 unicast/multicast via RFC 5838 Instance ID'],
          ['Authentication', 'Built-in Clear/MD5/SHA inside OSPF header', 'IPsec AH/ESP (RFC 4552) or HMAC-SHA trailer (RFC 7166)'],
          ['Interface Addressing', 'Requires matching IPv4 subnet on P2P link (or `ip unnumbered`)', 'Native unnumbered P2P via `ipv6 enable` (`FE80::` only)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'OSPFv3 Type-7 external routes appear inside NSSA Area 10 (`show ospfv3 database nssa`), but are completely missing as Type-5 routes in Area 0',
          causes: [
            'The NSSA ASBR selected a transit interface prefix as the Type-7 Forwarding Address (`FA`), AND `prefix-suppression` hid that transit prefix from Type-9 LSAs—making the `FA` unreachable on the ABR, so the ABR refuses to install or translate the LSA.',
            'Or two ABRs exist and only the lower Router-ID ABR is configured for translation, while the highest-RID ABR lacks `translate type7 always`.'
          ],
          resolution: [
            'Inspect `show ospfv3 database nssa` (or `show ipv6 ospf6 database nssa`) and check the `Forwarding Address` field.',
            'Verify whether the `FA` prefix exists in the ABR’s routing table; either exclude the ASBR loopback/interface from `prefix-suppression`, or configure `area 10 nssa translate type7 suppress-fa` on the translating ABR so Type-5 LSAs carry `::` (0.0.0.0 equivalent) and route toward the ABR.'
          ]
        },
        {
          symptom: 'OSPFv3 `address-family ipv4 unicast` neighbor never comes up on an IPv4-configured GigabitEthernet link while OSPFv2 works',
          causes: [
            'IPv6 link-local addressing (`ipv6 enable`) is missing on the interface, preventing OSPFv3 from generating `FE80::` Hellos to `FF02::5`.',
            'Or mismatched RFC 5838 `Instance ID` / `auto` IPv6 unicast capability negotiation between peers.'
          ],
          resolution: [
            'Run `show ipv6 interface brief` on both peers and ensure `FE80::` is `UP/UP` (add `ipv6 enable` even on pure IPv4-AF OSPFv3 interfaces).',
            'Verify `show ospfv3 interface` confirms identical Area ID, Instance ID (`64` default for IPv4 unicast), MTU, and Hello/Dead timers.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does adding a new /64 loopback or edge subnet to an OSPFv3 router trigger only a Partial Route Calculation (PRC) instead of a full SPF run across the area?',
          a: 'Unlike OSPFv2—which embeds IP subnets directly inside Type 1 Router-LSAs and forces every router in the area to run full Dijkstra SPF whenever a link subnet changes—OSPFv3 separates topology from IP reachability. Type 1 and Type 2 LSAs contain only Router-IDs and Interface IDs, while IPv6 prefixes reside in Type 9 Intra-Area-Prefix-LSAs. When an edge prefix is added or withdrawn without changing router-to-router links, routers update only the leaf prefix attachment via O(1) Partial Route Calculation.',
          difficulty: 'Principal'
        },
        {
          q: 'How can enabling `prefix-suppression` in an OSPFv3 NSSA silently blackhole redistributed external routes, and how do you fix it?',
          a: 'In an NSSA, an ASBR normally sets a non-zero Forwarding Address (FA) in its Type-7 LSA pointing to one of its global IPv6 interface addresses. If `prefix-suppression` suppresses that transit interface prefix from Type-9 LSAs, the translating ABR cannot resolve a route to the FA—so per OSPFv3 rules it refuses to translate/install the route in Area 0. You resolve this by configuring `area <id> nssa translate type7 suppress-fa` on the ABR (clearing the FA to `::` in the resulting Type-5 LSA) or ensuring the ASBR’s FA points to an unsuppressed Loopback.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must an interface running OSPFv3 RFC 5838 `address-family ipv4 unicast` still have IPv6 link-local (`FE80::`) enabled?',
          a: 'RFC 5838 multiplexes IPv4 and IPv6 topologies inside the single OSPFv3 protocol engine using distinct Instance IDs (`64–95` for IPv4 unicast), but ALL OSPFv3 control-plane packets (Hellos, DBDs, LSRs, LSUs) still ride inside IPv6 packets sourced from `FE80::` to `FF02::5`/`FF02::6`. Without an active IPv6 link-local address (`ipv6 enable`), the interface cannot transmit or receive OSPFv3 Hellos.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Deploy Unnumbered OSPFv3 with Prefix Suppression & NSSA Summarization in FRR',
        objectives: [
          'Bring up an OSPFv3 adjacency over link-local `FE80::` addresses without assigning global IPv6 transit prefixes.',
          'Observe Type 8 Link-LSAs vs Type 9 Intra-Area-Prefix-LSAs and verify NSSA Type-7-to-Type-5 summarization.'
        ],
        steps: [
          'Connect three FRRouting containers (`R1` Backbone Area 0, `ABR` Area 0 + Area 10 NSSA, `ASBR` Area 10 NSSA) with link-local IPv6 enabled on transit interfaces.',
          'Configure `ospf6` with `router-id`, verify `show ipv6 ospf6 neighbor` reaches `FULL`, and confirm `show ipv6 route ospf6` installs `FE80::` next-hops.',
          'Redistribute 4 contiguous `/64` static subnets on `ASBR`, configure `area 0.0.0.10 range` / summarization on `ABR`, and inspect `show ipv6 ospf6 database nssa` vs `external` in Area 0.',
          'Rollback test summarization and static routes cleanly.'
        ]
      },
      references: [
        { label: 'IETF RFC 5340 (OSPF for IPv6)', url: 'https://www.rfc-editor.org/info/rfc5340/' },
        { label: 'IETF RFC 5838 (Support of Address Families in OSPFv3)', url: 'https://www.rfc-editor.org/info/rfc5838/' },
        { label: 'FRRouting OSPFv3 (ospf6d) Official Documentation', url: 'https://docs.frrouting.org/en/latest/ospf6d.html' }
      ]
    }
  );
})();
