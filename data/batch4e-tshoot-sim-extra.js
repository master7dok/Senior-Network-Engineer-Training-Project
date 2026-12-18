// Batch 4E: +20 Offline 4-Stage Interactive Troubleshooting Scenarios (Total 50 scenarios)
// + 8 Principal Security, SSE, DDI, CDN, PKI & End-to-End Interview Panels (Total 39 panels).
// Simulated evidence only; preserves 100% offline file:// compatibility.
(() => {
  'use strict';

  const scenarios = (window.TSHOOT_SIM_SCENARIOS ??= []);

  const PREVENTION_SUMMARIES = {
    'f5-cmp-irule-session-pinning': 'Run CI/CD iRule linting rejecting `$::` global array lookups (`table` / `static::` only) and alert on per-TMM CPU skew > 2x.',
    'f5-http2-grpc-alpn-downgrade': 'Pair client and server `http2` profiles intentionally with ALPN negotiation checks and synthetic gRPC `RST_STREAM` CI probes before cutover.',
    'f5-ecv-monitor-keepalive-halfopen': 'Require explicit `Host:` headers and `Connection: close` inside every HTTP/1.1 ECV monitor template and verify with `curl` pre-deployment.',
    'cp-securexl-time-object-f2f': 'Enforce pre-install checks via `mgmt_cli` prohibiting time-objects or broad F2F triggers above high-pps baseline access rules; alert on SecureXL acceleration rate drops.',
    'cp-manual-nat-missing-local-arp': 'Automate Terraform/Ansible reconciliation ensuring every Manual Static/Hide NAT IP within connected subnets has a matching `add arp proxy` / `local.arp` entry.',
    'cp-vpn-ts-unacceptable-supernet': 'Standardize route-based VTI (`vpnt*`) for multi-vendor peers or explicitly match per-subnet `One tunnel per encryption domain` when connecting to StrongSwan/PAN-OS/ASA.',
    'zscaler-chrome-doh-zpa-nxdomain': 'Block public DoH canary domains via enterprise browser policy/GPO (`DnsOverHttpsMode = off`) and monitor ZCC DNS interception telemetry continuously.',
    'zscaler-vpn-10064-tunnel2-conflict': 'Reserve `100.64.0.0/10` cleanly between ZCC/ZPA and legacy VPN split-tunnels, permit ZIA/ZPA `UDP/443`, and disable Chrome QUIC interception conflicts.',
    'zscaler-gre-recursive-loop-branch': 'Pin Zscaler ZEN `/32` endpoints exclusively via physical WAN underlay next-hops (`static` or separate VRF), never via default GRE route, and apply `ip tcp adjust-mss 1360`.',
    'ddi-msdcs-missing-ad-delegation': 'Add a DDI cutover gate verifying `_msdcs.<forest>` NS delegation, NetBIOS/Kerberos SRV records (`_kerberos._tcp`), and AD replication pre/post DNS switch.',
    'ddi-iosxe-option82-giaddr-zero': 'Use `no ip dhcp snooping information option` on pure L2 access switches lacking relay agent `giaddr` OR enable `ip dhcp relay information trust-all` consistently in templates.',
    'ddi-anycast-tcp53-ecmp-split': 'Configure symmetric L3+L4 (`src/dst IP + TCP/UDP port`) ECMP hashing across all core switches/routers serving Anycast DDI VIPs and audit `TCP/53` health probes.',
    'cf-flexible-ssl-301-redirect-loop': 'Enforce `Full (Strict)` + origin CA/Let’s Encrypt certificates and Authenticated Origin Pulls (mTLS) in Terraform defaults—never allow zone-wide `Flexible` mode.',
    'akamai-origin-shield-utm-cache-miss': 'Configure explicit marketing-parameter stripping (`utm_*`, `fbclid`, `gclid`) in Property Manager Cache Key rules and verify `X-Cache` hit ratio in staging.',
    'netskope-publisher-green-lan-blocked': 'Include synthetic TCP/DNS port reachability assertions from Publisher OS interfaces to every NPA target app in post-deploy checks alongside control-plane UI status.',
    'pki-missing-intermediate-python-ios': 'Test full X.509 chain bundles (`leaf + intermediate Sub-CA`) with non-AIA Python `requests` / `openssl s_client -verify_return_error` in TLS deployment pipelines.',
    'pki-offline-root-crl-nextupdate-expired': 'Track Offline Root & Sub-CA CRL `NextUpdate` dates in SIEM/Prometheus with 60/30-day tickets and schedule twice-yearly HSM Root signing ceremonies.',
    'e2e-aws-tgw-missing-appliance-mode': 'Mandate `ApplianceModeSupport=enable` in AWS Terraform/CloudFormation TGW Inspection VPC modules and validate symmetric AZ hashing during chaos drills.',
    'e2e-f5-onearm-missing-snat-triangle': 'Standardize SNAT Pools (`X-Forwarded-For` HTTP header preservation) on all one-arm ADC Virtual Servers unless backend routing terminates on the load balancer.',
    'e2e-k8s-cilium-local-etp-rpfilter': 'Set `rp_filter=2` (`all=0`) in golden node cloud-init/DaemonSet baselines, size `preStop` drains beyond ToR BGP `WITHDRAW` convergence, and monitor `hubble observe`.'
  };

  const makeScenario = (s) => ({
    ...s,
    stage4Remediation: {
      ...s.stage4Remediation,
      preventionSummary: s.stage4Remediation.preventionSummary || PREVENTION_SUMMARIES[s.id] || s.stage4Remediation.riskWarning
    }
  });

  const extraBatch4 = [
    // 31. F5 CMP pinning
    makeScenario({
      id: 'f5-cmp-irule-session-pinning',
      title: 'F5 BIG-IP TMM Core-0 Saturation (CMP Demotion) via Global iRule Variables',
      severity: 'P1 - Critical',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / CMP',
      stage1: {
        ticketSummary:
          'During peak checkout traffic (`8 Gbps`), users report sporadic 504 timeouts on `vs_checkout_443`. Appliance total CPU shows only `14%`, yet checkout transactions stall while unrelated DNS/API Virtual Servers run cleanly.',
        reportedTopology:
          'Active-Standby F5 BIG-IP i5800 (8 TMM threads via DAG CMP) serving `vs_checkout_443` with a newly deployed security telemetry iRule referencing `$::rate_tracker` arrays.',
        initialConstraints:
          'Do not fail over the HA cluster mid-peak without proving root cause, and preserve checkout session availability during triage.'
      },
      stage2Probes: [
        {
          id: 'f5cmp-probe-tmm',
          label: 'Inspect per-TMM CPU utilization and Virtual Server CMP demotion reason',
          command: 'tmsh show sys tmm-info\ntmsh show ltm virtual vs_checkout_443 all-properties | grep -i cmp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\ntmm0 (CPU 0): 99.4% busy (packets dropped in TMM0 RX ring)\ntmm1..tmm7  : 1.8% - 2.3% busy\n\nvs_checkout_443:\n  CMP Mode: Disabled (Demoted: Global variable ::rate_tracker referenced in iRule)',
          analysis:
            'High-signal hit: Total CPU looks low (`14%`) only because `tmm1..tmm7` sit nearly idle while `tmm0` runs at `99.4%`—the global Tcl namespace `$::rate_tracker` forced TMOS to demote `vs_checkout_443` off Clustered Multiprocessing (`CMP`) onto TMM0 alone!'
        },
        {
          id: 'f5cmp-probe-pool',
          label: 'Check pool member availability and ECV health monitor status',
          command: 'tmsh show ltm pool pool_checkout_8443 members',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nAll 8 pool members: Availability available | State enabled\nCurrent Conns spread evenly (180-195 per node), backend RTT < 12ms.',
          analysis:
            'High-signal confirmation: Backend application nodes are completely healthy—the bottleneck sits purely inside `tmm0` on the BIG-IP.'
        },
        {
          id: 'f5cmp-probe-ha',
          label: 'Verify DSC ConfigSync and HA failover status',
          command: 'tmsh show cm sync-status',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nColor: green | Status: In Sync | Active/Standby stable.',
          analysis: 'Unhelpful probe (+8 min MTTR): Failing over to an identical Standby with the exact same iRule simply pegs `tmm0` on the Standby appliance.'
        },
        {
          id: 'f5cmp-probe-mgmt',
          label: 'Check Linux control-plane `top` memory & REST daemon usage',
          command: 'top -b -n 1 | head -n 15',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nLinux control plane CPU 4%, plenty of free RAM; restjavad healthy.',
          analysis: 'Unhelpful probe (+10 min MTTR): TMM data-plane cores execute independently of Linux host scheduling.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'f5cmp-hyp-1',
          label: 'A global Tcl variable (`$::` prefix) inside the new iRule broke CMP multi-core distribution, pinning `vs_checkout_443` solely to `tmm0` (`99.4%` saturated).',
          isCorrect: true,
          feedback: 'Verified by Stage 2 evidence: `show ltm virtual` explicitly confirms CMP demotion due to `::rate_tracker` while `tmm0` sits at `99.4%`.'
        },
        {
          id: 'f5cmp-hyp-2',
          label: 'Hardware DAG hashing failed on the upstream switch trunk, sending all checkout packets to one NIC.',
          isCorrect: false,
          feedback: 'Disproved: TMOS explicitly logged CMP software demotion on the Virtual Server (`CMP Mode: Disabled`).'
        },
        {
          id: 'f5cmp-hyp-3',
          label: 'Checkout backend servers exhausted ephemeral SNAT ports on the BIG-IP Self-IP.',
          isCorrect: false,
          feedback: 'Disproved: Pool members show healthy `< 200` concurrent connections and zero `tm.rstcause` SNAT errors.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'f5cmp-act-safe',
            label: 'Replace `$::rate_tracker` with CMP-safe `static::` variables + `table` session storage (or temporarily detach the noisy iRule on `vs_checkout_443` to restore CMP immediately), verify `CMP Enabled` across all 8 TMMs.',
            isSafe: true,
            feedback: 'Correct fix: restores multi-core DAG CMP immediately (`tmm0..7` balanced ~12% each) without risking dual-appliance blackout.'
          },
          {
            id: 'f5cmp-act-failover',
            label: 'Force immediate ConfigSync + HA failover to Standby appliance.',
            isSafe: false,
            feedback: 'Ineffective & disruptive: Standby shares the identical non-CMP iRule and instantly saturates its own `tmm0` while resetting un-mirrored checkout TLS handshakes.'
          },
          {
            id: 'f5cmp-act-reboot',
            label: 'Run `bigstart restart tmm` during checkout peak.',
            isSafe: false,
            feedback: 'Severe outage: kills ALL unrelated healthy Virtual Servers simultaneously without removing the offending `$::` iRule.'
          }
        ],
        preconditions: [
          'Save UCS archive prior to editing iRules (`tmsh save sys ucs pre-cmp-fix.ucs`).',
          'Confirm whether telemetry requires per-TMM `static::` read-only config vs cluster-wide `table` subtable.'
        ],
        riskWarning: 'Never use `$::global_var` in production F5 iRules; always migrate mutable shared state to the CMP-safe `table` command and immutable constants to `static::`.',
        fixCommands: 'tmsh modify ltm virtual vs_checkout_443 rules none\n# Refactor iRule to use CMP-safe `table` / `static::` -> test in staging -> re-attach:\ntmsh show ltm virtual vs_checkout_443 all-properties | grep -i cmp\ntmsh show sys tmm-info',
        rollbackCommands: 'tmsh load sys ucs pre-cmp-fix.ucs no-license'
      }
    }),

    // 32. F5 HTTP/2 + gRPC mismatch
    makeScenario({
      id: 'f5-http2-grpc-alpn-downgrade',
      title: 'F5 BIG-IP gRPC API `RST_STREAM` Outage from Missing Server-Side HTTP/2 Profile',
      severity: 'P2 - High',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / HTTP2',
      stage1: {
        ticketSummary:
          'New Kubernetes microservice exposing **gRPC over TLS (`ALPN h2`)** returns `502` / `PROTOCOL_ERROR` immediately whenever routed through `vs_grpc_api_443`, though direct Pod curl `--http2` succeeds.',
        reportedTopology:
          'gRPC clients -> `vs_grpc_api_443` (ClientSSL + HTTP + HTTP/2 client profile) -> HTTPS pool `pool_k8s_grpc_8443` (ServerSSL active).',
        initialConstraints:
          'Must maintain end-to-end TLS encryption (`ClientSSL` + `ServerSSL`) and preserve HTTP/2 binary framing to backend gRPC listeners.'
      },
      stage2Probes: [
        {
          id: 'f5h2-probe-vs',
          label: 'Inspect assigned `http2` and SSL profiles (`clientside` vs `serverside`) on `vs_grpc_api_443`',
          command: 'tmsh list ltm virtual vs_grpc_api_443 profiles',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nprofiles {\n  clientssl_corp { context clientside }\n  serverssl_k8s  { context serverside }\n  http {}\n  http2_client   { context clientside }\n}',
          analysis:
            'High-signal hit: `http2_client` runs solely on `clientside`—meaning BIG-IP accepts HTTP/2 from clients, converts it down to **HTTP/1.1**, and talks plain HTTP/1.1 inside ServerSSL to a strict gRPC (`h2`-only) backend!'
        },
        {
          id: 'f5h2-probe-tcpdump',
          label: 'Capture `0.0:nnnp` ALPN & RST cause between TMM and pool member',
          command: 'tcpdump -s 0 -ni 0.0:nnnp host 10.30.50.10 or host 10.244.8.20 -c 30',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nClientHello -> ClientSSL ALPN [h2] OK\nServerSSL ClientHello -> NO ALPN extension advertised; backend immediately sends HTTP/1.1 error / RST_STREAM!',
          analysis: 'High-signal hit: Confirms F5 omitted `h2` ALPN on the serverside TLS leg because `http2` profile was missing on `serverside` context.'
        },
        {
          id: 'f5h2-probe-snat',
          label: 'Check SNAT AutoMap counters',
          command: 'tmsh show ltm snat-translation',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nActive translations incrementing smoothly; return packets reach BIG-IP.',
          analysis: 'Unhelpful probe (+8 min MTTR): Network symmetry is intact; failure is L7 HTTP/2->1.1 protocol downgrade.'
        },
        {
          id: 'f5h2-probe-cookie',
          label: 'Inspect HTTP cookie persistence table',
          command: 'tmsh show ltm persistence persist-records',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nNo cookie persistence errors; gRPC traffic is rejected on initial stream.',
          analysis: 'Unhelpful probe (+9 min MTTR): gRPC fails on protocol framing, not pool persistence.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'f5h2-hyp-1',
          label: 'BIG-IP only had `http2` bound to `clientside`, downgrading gRPC streams to HTTP/1.1 on the `serverside` ServerSSL leg where backends require HTTP/2.',
          isCorrect: true,
          feedback: 'Verified: `tmsh list ltm virtual` shows `http2` configured only in `clientside` context and `tcpdump` lacks serverside `h2` ALPN.'
        },
        {
          id: 'f5h2-hyp-2',
          label: 'ClientSSL certificate SAN rejected gRPC endpoints.',
          isCorrect: false,
          feedback: 'Disproved: ClientSSL handshake succeeded (`ALPN h2` negotiated cleanly on frontend).'
        },
        {
          id: 'f5h2-hyp-3',
          label: 'Backend Kubernetes pods dropped packets due to missing SNAT.',
          isCorrect: false,
          feedback: 'Disproved: Bidirectional TCP packets reached BIG-IP cleanly; rejection occurs after ServerSSL handshake.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'f5h2-act-safe',
            label: 'Bind an HTTP/2 profile in `serverside` context (`http2_server`) alongside MRF/HTTP2-compatible `http` profile (`activation-modes alpn`), enabling full `h2` end-to-end.',
            isSafe: true,
            feedback: 'Correct fix: negotiates `h2` ALPN cleanly on both ClientSSL and ServerSSL legs so gRPC streams pass uninterrupted.'
          },
          {
            id: 'f5h2-act-del-http',
            label: 'Delete the `http` and `http2` profiles completely and switch Virtual Server to `Performance L4`.',
            isSafe: false,
            feedback: 'Loss of control: drops SSL offload, WAF/telemetry headers (`XFF`), and still breaks HTTP/2 L7 multiplexing over a single TCP connection.'
          },
          {
            id: 'f5h2-act-disable-ssl',
            label: 'Remove `serverside` TLS (`ServerSSL`) altogether.',
            isSafe: false,
            feedback: 'Policy violation: breaks mandatory end-to-end encryption and still fails against TLS-only gRPC pods.'
          }
        ],
        preconditions: [
          'Confirm TMOS version (`14.1+` / `17.1`) supports MRF HTTP/2 full-proxy `serverside` ALPN (`activation-modes { alpn }`).',
          'Test against a staging Virtual Server cloned to one gRPC pool member first.'
        ],
        riskWarning: 'Do not attach an `http2_server` profile (`activation-modes always`) to shared HTTP/1.1-only pools without confirming `ALPN` fallback behavior.',
        fixCommands: 'tmsh create ltm profile http2 http2_server { activation-modes { alpn } }\ntmsh modify ltm virtual vs_grpc_api_443 profiles add { http2_server { context serverside } }',
        rollbackCommands: 'tmsh modify ltm virtual vs_grpc_api_443 profiles delete { http2_server }'
      }
    }),

    // 33. F5 ECV monitor false down
    makeScenario({
      id: 'f5-ecv-monitor-keepalive-halfopen',
      title: 'F5 BIG-IP ECV Monitor Marking Healthy Origin Pool Down (`Connection: close` / Host Mismatch)',
      severity: 'P1 - Critical',
      vendorDomain: 'F5 BIG-IP TMOS 17.1 LTM / Health Monitors',
      stage1: {
        ticketSummary:
          'Immediately after updating the backend health probe on `pool_erp_https` to a custom ECV `https` monitor, BIG-IP marks ALL 4 ERP pool members `Offline (Enabled)` with zero user traffic allowed, yet `curl -k https://10.30.20.11:8443/health` from management returns `200 OK`.',
        reportedTopology:
          'F5 BIG-IP LTM (`10.30.20.5` non-floating Self-IP) monitoring Nginx/Envoy SNI backends (`10.30.20.11-.14:8443`).',
        initialConstraints:
          'Do not switch back to bare `tcp` / `gateway_icmp` monitors permanently (risks dead-app false positive); isolate why `bigd` fails the HTTP check.'
      },
      stage2Probes: [
        {
          id: 'f5ecv-probe-mon',
          label: 'Inspect exact ECV `send` / `recv` strings and `bigd` debug telemetry',
          command: 'tmsh list ltm monitor https mon_erp_health\ncat /var/log/monitors/Common_mon_erp_health* | tail -n 20',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nsend "GET /health HTTP/1.1\\r\\n\\r\\n"\nrecv "HTTP/1.1 200 OK"\n\n# bigd log:\nSSL_connect ok -> Sent 24B -> Backend replied "HTTP/1.1 400 Bad Request" (missing Host header in HTTP/1.1)!',
          analysis:
            'High-signal hit: HTTP/1.1 strictly requires a `Host:` header (RFC 7230) AND `Connection: Close\\r\\n\\r\\n`! Sending `GET /health HTTP/1.1` without `Host:` made Nginx/Envoy reject every monitor probe with `400 Bad Request`!'
        },
        {
          id: 'f5ecv-probe-curl',
          label: 'Test manual `curl` against pool member mimicking raw HTTP/1.1 vs Host header',
          command: 'curl -skI https://10.30.20.11:8443/health\nopenssl s_client -connect 10.30.20.11:8443 -quiet',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\ncurl injects Host: 10.30.20.11:8443 automatically -> 200 OK.\nRaw s_client with bare "GET /health HTTP/1.1" -> 400 Bad Request.',
          analysis: 'High-signal hit: Explains why CLI `curl` worked while `bigd` ECV failed—`curl` synthesized the `Host:` header automatically.'
        },
        {
          id: 'f5ecv-probe-route',
          label: 'Check Self-IP routing toward `10.30.20.0/24`',
          command: 'tmsh show net route',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence: '# (Simulated evidence)\nDirectly connected subnet on VLAN 3020; zero routing drops.',
          analysis: 'Unhelpful probe (+7 min MTTR): SSL handshake in `bigd` already proved reachability.'
        },
        {
          id: 'f5ecv-probe-snat',
          label: 'Inspect Virtual Server SNAT settings',
          command: 'tmsh list ltm virtual vs_erp_443 source-address-translation',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nsource-address-translation { type automap }.',
          analysis: 'Unhelpful probe (+9 min MTTR): Health monitors (`bigd`) originate from non-floating Self-IPs independent of Virtual Server SNAT.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'f5ecv-hyp-1',
          label: 'The HTTP/1.1 ECV `send` string lacked mandatory `Host:` and `Connection: Close\\r\\n\\r\\n` headers, causing Nginx/Envoy to reject `bigd` probes with `400 Bad Request`.',
          isCorrect: true,
          feedback: 'Verified: `bigd` logs confirm `HTTP/1.1 400 Bad Request` directly matching the omitted `Host:` header.'
        },
        {
          id: 'f5ecv-hyp-2',
          label: 'Pool members require floating Self-IP routing for health monitors.',
          isCorrect: false,
          feedback: 'Disproved: BIG-IP intentionally monitors using each unit’s non-floating Self-IP (`10.30.20.5`), and TCP+SSL already connected cleanly.'
        },
        {
          id: 'f5ecv-hyp-3',
          label: 'Backend certificate expired on all four nodes simultaneously.',
          isCorrect: false,
          feedback: 'Disproved: `SSL_connect ok` succeeded; HTTP payload failed after TLS establishment.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'f5ecv-act-safe',
            label: 'Update ECV `send` string cleanly to `"GET /health HTTP/1.1\\r\\nHost: erp.corp.example\\r\\nConnection: Close\\r\\n\\r\\n"` and verify `200 OK` status before pool restoration.',
            isSafe: true,
            feedback: 'Correct fix: satisfies strict HTTP/1.1 RFC 7230 `Host:` validation and closes monitor sockets cleanly with `Connection: Close`.'
          },
          {
            id: 'f5ecv-act-icmp',
            label: 'Replace HTTPS ECV with `gateway_icmp` ping monitor permanently.',
            isSafe: false,
            feedback: 'Dangerous degradation: an app crash returning 500 or hung TLS socket still answers ICMP pings, leaving broken nodes active in the pool.'
          },
          {
            id: 'f5ecv-act-recv-empty',
            label: 'Leave `recv` string blank on the monitor.',
            isSafe: false,
            feedback: 'Masks failures: F5 marks the node `Up` even on `400 Bad Request` or `503 Service Unavailable`!'
          }
        ],
        preconditions: [
          'Verify whether backend Nginx/ALB also demands TLS SNI hostname inside the `https` monitor (`server-name erp.corp.example` in TMOS 15+).'
        ],
        riskWarning: 'Always test custom HTTP/1.1 `send` strings (`including Host + Connection: Close + \\r\\n\\r\\n`) on a staged pool monitor before cutting over production.',
        fixCommands: 'tmsh modify ltm monitor https mon_erp_health send "GET /health HTTP/1.1\\r\\nHost: erp.corp.example\\r\\nConnection: Close\\r\\n\\r\\n" recv "200 OK"\ntmsh show ltm pool pool_erp_https members',
        rollbackCommands: 'tmsh modify ltm pool pool_erp_https monitor https'
      }
    }),

    // 34. Check Point SecureXL F2F time object
    makeScenario({
      id: 'cp-securexl-time-object-f2f',
      title: 'Check Point R82 `fwk0` 100% CPU Spike (`F2F` Acceleration Drop) After Time-Object Rule Edit',
      severity: 'P1 - Critical',
      vendorDomain: 'Check Point R82 Quantum Gateway / SecureXL',
      stage1: {
        ticketSummary:
          'Following last night’s Security Policy install adding a `Business-Hours` schedule rule near top of policy, perimeter Check Point R82 throughput collapsed from `12 Gbps` to `1.8 Gbps` with high packet loss and `fwk` CPU alarms.',
        reportedTopology:
          'Check Point R82 ClusterXL Active/Standby gateway (`8` NIC queues, `2` SND + `10` `fwk` CoreXL instances) inspecting internet egress.',
        initialConstraints:
          'Do not disable firewall inspection (`fwaccel off` or `Accept Any` bypass); restore SecureXL hardware/KPPAK acceleration cleanly.'
      },
      stage2Probes: [
        {
          id: 'cpsxl-probe-stats',
          label: 'Run `fwaccel stats -s` and `fwaccel stats -p` to inspect F2F (Slowpath) percentage & reasons',
          command: 'fwaccel stats -s\nfwaccel stats -p',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nAccelerated conns/Total conns : 12% (Dropped from 96%!)\nF2F (Firewall Path) bytes      : 88.1%\nF2F Reason Breakdown: Dynamic Time-Object Rule Match (Rule #4)',
          analysis:
            'High-signal hit: SecureXL dropped from `96%` accelerated down to `12%`, pushing `88%` of internet traffic through slowpath `F2F` on `fwk` instances because `Rule #4` uses a `Time Object` spanning broad traffic!'
        },
        {
          id: 'cpsxl-probe-top',
          label: 'Check CoreXL SND vs `fwk` CPU distribution (`cpview` / `mpstat`)',
          command: 'fw ctl affinity -l\ntop -b -n 1 | grep -E "fwk|ksoftirq"',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nSND CPUs (0-1): 22%\nfwk0..fwk9    : 98-100% CPU saturated processing F2F packets!',
          analysis: 'High-signal confirmation: Classic CoreXL exhaustion driven by SecureXL F2F fallback—SND cores are fine while `fwk` workers choke.'
        },
        {
          id: 'cpsxl-probe-cphaprob',
          label: 'Verify ClusterXL state & HA sync counters',
          command: 'cphaprob state',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nMember 1: Active | Member 2: Standby | pnote OK.',
          analysis: 'Unhelpful probe (+8 min MTTR): Failing over forces Member 2 into the identical `88% F2F` exhaustion.'
        },
        {
          id: 'cpsxl-probe-ethtool',
          label: 'Check physical NIC speed and Multi-Queue (`mq_mconfig`) rings',
          command: 'mq_mconfig -show',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nAll 25G uplinks Up; zero RX ring hardware CRC errors.',
          analysis: 'Unhelpful probe (+9 min MTTR): NICs are healthy; software path F2F demotion is saturating `fwk` CPU.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'cpsxl-hyp-1',
          label: 'Adding a `Time Object` to broad Rule #4 disabled SecureXL template offloading, forcing 88% of flows onto `F2F` (`fwk` CPU saturation).',
          isCorrect: true,
          feedback: 'Verified by Stage 2 evidence: `fwaccel stats` explicitly reports `F2F 88.1%` driven by dynamic Time-Object evaluation alongside `100% fwk` utilization.'
        },
        {
          id: 'cpsxl-hyp-2',
          label: 'ClusterXL split-brain caused symmetric double-processing across Active and Standby nodes.',
          isCorrect: false,
          feedback: 'Disproved: `cphaprob state` confirms clean Active/Standby state.'
        },
        {
          id: 'cpsxl-hyp-3',
          label: 'CoreXL SND affinity misallocation starved NIC Rx interrupts.',
          isCorrect: false,
          feedback: 'Disproved: SND cores sit at `22%`; `fwk` cores are saturated by F2F packets.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'cpsxl-act-safe',
            label: 'Remove the broad `Time Object` from Rule #4 (or narrow it strictly to specific low-volume user/service objects below fast-path high-volume allow rules), install policy, and confirm `fwaccel stats -s` restores `>90%` acceleration.',
            isSafe: true,
            feedback: 'Correct deterministic fix: immediately restores `SecureXL` KPPAK/UPPAK template acceleration and slashes `fwk` CPU below 30%.'
          },
          {
            id: 'cpsxl-act-fwaccel-off',
            label: 'Run `fwaccel off` temporarily to stabilize CPU queuing.',
            isSafe: false,
            feedback: 'Catastrophic collapse: turning SecureXL completely off pushes 100% of traffic through `F2F`, dropping throughput even lower.'
          },
          {
            id: 'cpsxl-act-accept-all',
            label: 'Insert `Any -> Any -> Accept` without logging at Rule #1.',
            isSafe: false,
            feedback: 'Severe security breach: bypasses entire enterprise security policy.'
          }
        ],
        preconditions: [
          'Verify SmartConsole revision history prior to `Install Policy`.',
          'Remember existing active connections require a session table timeout (`or surgical clear`) to re-qualify for SecureXL templates cleanly.'
        ],
        riskWarning: 'Avoid Time Objects, broad `User/Domain` wildcards, or `Detailed Log` on ultra-high-throughput rules above CoreXL/SecureXL baseline rules.',
        fixCommands: '# In SmartConsole: scope or remove Time Object from Rule #4 -> Install Policy\n# On Gaia Expert shell verify recovery:\nfwaccel stats -s\ntop -b -n 1 | grep fwk',
        rollbackCommands: '# Revert to previous published SmartConsole policy revision & Install Policy.'
      }
    }),

    // 35. Check Point manual NAT missing local.arp
    makeScenario({
      id: 'cp-manual-nat-missing-local-arp',
      title: 'Check Point R82 Manual Static NAT Drop Due to Missing Gaia Proxy ARP (`local.arp`)',
      severity: 'P1 - Critical',
      vendorDomain: 'Check Point R82 Quantum / NAT & Proxy ARP',
      stage1: {
        ticketSummary:
          'A newly published DMZ server (`172.16.40.25`) behind Manual Static NAT VIP `198.51.100.77` is unreachable from external internet clients (`no SYN arrives at Check Point` in traffic logs), even though the server works from internal subnets and identical Automated Hide NAT VIPs work fine.',
        reportedTopology:
          'ISP Upstream Router (`198.51.100.1/24`) -> Check Point R82 External Interface (`eth0: 198.51.100.2/24`) -> DMZ (`172.16.40.0/24`).',
        initialConstraints:
          'Keep Manual Static NAT (`needs specific dual-port rule`) rather than deleting policy; do not change External Interface physical IP.'
      },
      stage2Probes: [
        {
          id: 'cpnat-probe-arp',
          label: 'Inspect Gaia Proxy ARP table (`$FWDIR/conf/local.arp`) and upstream ARP resolution on external subnet',
          command: 'cat $FWDIR/conf/local.arp\nfw ctl arp',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n$FWDIR/conf/local.arp:\n(EMPTY - automatic Proxy ARP is disabled or Manual NAT not added under Global Properties / Gaia Proxy ARP!)\nfw ctl arp -> does NOT list 198.51.100.77!',
          analysis:
            'High-signal hit: Unlike Automatic Static/Hide NAT (which injects Proxy ARP dynamically when Global Properties `"Merge manual proxy ARP"` + `"Automatic ARP"` allow), **Manual NAT rules require explicit Gaia `Proxy ARP` / `$FWDIR/conf/local.arp`** bound to `eth0`! The ISP router broadcasts `Who has 198.51.100.77?` and never receives an ARP reply!'
        },
        {
          id: 'cpnat-probe-tcpdump',
          label: 'Capture external interface `eth0` for ARP Who-Has & incoming TCP SYN',
          command: 'tcpdump -nni eth0 host 198.51.100.77 -c 20',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nARP, Request who-has 198.51.100.77 tell 198.51.100.1, length 46\n(ZERO ARP Replies from Check Point; ZERO TCP SYN packets received)',
          analysis: 'High-signal hit: Proves conclusively the upstream ISP router cannot resolve `198.51.100.77` to Check Point’s MAC address!'
        },
        {
          id: 'cpnat-probe-fwmonitor',
          label: 'Run `fw monitor` inside gateway kernel',
          command: 'fw monitor -e "accept host(172.16.40.25);"',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\n0 packets captured.',
          analysis: 'Unhelpful probe (+8 min MTTR): Packets never enter the kernel because L2 ARP fails on the wire upstream.'
        },
        {
          id: 'cpnat-probe-route',
          label: 'Verify DMZ internal return routing on Gaia',
          command: 'clish -c "show route"',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\n172.16.40.0/24 directly connected on eth2.',
          analysis: 'Unhelpful probe (+9 min MTTR): Internal path works cleanly.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'cpnat-hyp-1',
          label: 'Manual NAT VIP `198.51.100.77` lacks an explicit Proxy ARP binding (`local.arp` / Gaia `add arp proxy`), so Check Point ignores upstream ISP ARP requests.',
          isCorrect: true,
          feedback: 'Verified: `tcpdump` captures unanswered ISP `ARP Request who-has 198.51.100.77` while `fw ctl arp` shows no proxy entry.'
        },
        {
          id: 'cpnat-hyp-2',
          label: 'Anti-Spoofing on `eth0` dropped the inbound packet.',
          isCorrect: false,
          feedback: 'Disproved: Zero IP packets ever reached `eth0` (`ARP failed first`).'
        },
        {
          id: 'cpnat-hyp-3',
          label: 'Check Point Security Policy checked Post-NAT DMZ IP instead of Pre-NAT VIP.',
          isCorrect: false,
          feedback: 'Disproved: Policy isn’t reached until L2 ARP delivers the TCP SYN to `eth0`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'cpnat-act-safe',
            label: 'Add `add arp proxy ipv4-address 198.51.100.77 interface eth0` in Gaia/SmartConsole (`local.arp`), publish/save config, and confirm Check Point Security Policy permits Pre-NAT destination `198.51.100.77`.',
            isSafe: true,
            feedback: 'Correct fix: immediately enables Check Point to answer ISP ARP (`198.51.100.77 -> eth0 MAC`) and accept Pre-NAT policy traffic cleanly.'
          },
          {
            id: 'cpnat-act-secondary-ip',
            label: 'Assign `198.51.100.77/24` directly as an interface alias IP on `eth0`.',
            isSafe: false,
            feedback: 'Bad practice: pollutes routing/HA cluster topology (`pnote`/ClusterXL monitoring complexity) instead of clean Proxy ARP for NAT.'
          },
          {
            id: 'cpnat-act-disable-as',
            label: 'Disable Anti-Spoofing on `eth0`.',
            isSafe: false,
            feedback: 'Security degradation & ineffective: does not reply to ARP Who-Has.'
          }
        ],
        preconditions: [
          'Confirm `198.51.100.77` is inside `eth0` connected subnet and unused by any other host on the ISP VLAN.',
          'On ClusterXL, configure Proxy ARP using the Virtual Cluster MAC/interface consistently across both cluster members.'
        ],
        riskWarning: 'Verify Security Policy matches the **Pre-NAT** public VIP `198.51.100.77` (Check Point evaluates rules Pre-NAT, unlike PAN-OS post-NAT zones!).',
        fixCommands: 'clish -c "add arp proxy ipv4-address 198.51.100.77 interface eth0"\nclish -c "save config"\nfw ctl arp',
        rollbackCommands: 'clish -c "delete arp proxy ipv4-address 198.51.100.77 interface eth0"\nclish -c "save config"'
      }
    }),

    // 36. Check Point VPN TS_UNACCEPTABLE
    makeScenario({
      id: 'cp-vpn-ts-unacceptable-supernet',
      title: 'Check Point R82-to-StrongSwan IPsec Site-to-Site Failing Phase 2 (`TS_UNACCEPTABLE`)',
      severity: 'P2 - High',
      vendorDomain: 'Check Point R82 VPN / IKEv2 Encryption Domain',
      stage1: {
        ticketSummary:
          'A newly built IKEv2 site-to-site VPN between HQ Check Point R82 and a partner Linux StrongSwan gateway completes IKE Phase 1 (`UP`), yet Phase 2 Child SA immediately tears down with zero encrypted traffic passing.',
        reportedTopology:
          'Check Point R82 Encryption Domain (`10.10.0.0/16` summary vs `10.10.10.0/24` + `10.10.20.0/24`) -> Partner StrongSwan configured strictly with two `/24` selectors (`leftsubnet=10.10.10.0/24,10.10.20.0/24`).',
        initialConstraints:
          'Partner refuses changing their StrongSwan `leftsubnet` selectors (`strict policy-based compliance`). Fix cleanly from Check Point side without breaking other VPN communities.'
      },
      stage2Probes: [
        {
          id: 'cpvpn-probe-elg',
          label: 'Inspect Check Point `vpnd.elg` / `ike.elg` debug logs for Phase 2 IKEv2 Notify errors',
          command: 'grep -iE "TS_UNACCEPTABLE|subnet|10.10." $FWDIR/log/vpnd.elg | tail -n 25',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nIKEv2 Phase 1 SA Established cleanly.\nSending IKEv2 CREATE_CHILD_SA TSi=[10.10.0.0/16] ...\nReceived Notify Payload: TS_UNACCEPTABLE from Partner 203.0.113.88!',
          analysis:
            'High-signal hit: Check Point’s default **Supernetting (`Group` summarization)** collapsed `10.10.10.0/24` and `10.10.20.0/24` into `10.10.0.0/16` inside `TSi`, which StrongSwan rejected with **`TS_UNACCEPTABLE`**!'
        },
        {
          id: 'cpvpn-probe-tu',
          label: 'Inspect negotiated tunnel selectors via `vpn tu` CLI utility',
          command: 'vpn tu list',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nIKE SA exists for 203.0.113.88; ZERO Phase 2 IPsec SAs installed.',
          analysis: 'High-signal confirmation: Confirms Phase 1 stays healthy while Phase 2 selector negotiation failed.'
        },
        {
          id: 'cpvpn-probe-psk',
          label: 'Verify IKEv2 Pre-Shared Secret & Cipher Suite matching',
          command: 'cat $FWDIR/conf/crypt.def | head -n 10',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nAES-256 / SHA-256 / DH Group 14 active; Phase 1 already succeeded.',
          analysis: 'Unhelpful probe (+8 min MTTR): Phase 1 already proved PSK and IKE proposals match.'
        },
        {
          id: 'cpvpn-probe-nat',
          label: 'Check NAT rules for internal-to-partner traffic',
          command: 'fw tab -t fwx_alloc -s',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nExempt rule present above Hide NAT; zero NAT translation bug.',
          analysis: 'Unhelpful probe (+9 min MTTR): Packets cannot cross a Child SA that failed to negotiate.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'cpvpn-hyp-1',
          label: 'Check Point VPN Supernetting (`user.def` / per-community `"One VPN tunnel per Gateway pair"`) summarized `/24` networks into `10.10.0.0/16`, triggering `TS_UNACCEPTABLE` against StrongSwan’s explicit `/24` selectors.',
          isCorrect: true,
          feedback: 'Verified: `vpnd.elg` shows `TSi=[10.10.0.0/16]` rejected with `TS_UNACCEPTABLE` by StrongSwan.'
        },
        {
          id: 'cpvpn-hyp-2',
          label: 'DPD packet loss tore down IKE Phase 1.',
          isCorrect: false,
          feedback: 'Disproved: `vpn tu list` confirms Phase 1 IKE SA remains up.'
        },
        {
          id: 'cpvpn-hyp-3',
          label: 'ISP blocked UDP/4500 NAT-T.',
          isCorrect: false,
          feedback: 'Disproved: IKEv2 CREATE_CHILD_SA & Notify messages exchanged bidirectionally cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'cpvpn-act-safe',
            label: 'Disable **IKEv2 Supernetting** / switch VPN Community tunnel management cleanly to `"One VPN tunnel per each pair of subnets"` (`or custom user.def / subnet_for_range_and_peer`) scoped to this third-party interoperable community, install policy, and verify `vpn tu` Child SAs.',
            isSafe: true,
            feedback: 'Correct fix: Check Point proposes exact `/24` traffic selectors matching StrongSwan cleanly without touching other Star/Mesh Check Point communities.'
          },
          {
            id: 'cpvpn-act-all-ip',
            label: 'Set Encryption Domain to `Any` (`0.0.0.0/0`).',
            isSafe: false,
            feedback: 'Severe outage: widens selector to `0.0.0.0/0` (fails TS check AND risks hijacking internet routing into the partner tunnel!).'
          },
          {
            id: 'cpvpn-act-ikev1',
            label: 'Downgrade partner to IKEv1 Aggressive Mode.',
            isSafe: false,
            feedback: 'Security regression & mismatch: partner runs IKEv2 strictly.'
          }
        ],
        preconditions: [
          'Always scope subnet-pair tunnel mode per specific interoperable VPN Community (`never alter global behavior unless intended across all peers`).'
        ],
        riskWarning: 'Interoperating Check Point with Cisco/PAN-OS/StrongSwan policy-based VPNs frequently exposes Check Point’s default supernetting (`One tunnel per gateway pair` -> `0.0.0.0/0` or summarized CIDR).',
        fixCommands: '# SmartConsole -> Interoperable VPN Community -> Tunnel Management -> "One VPN tunnel per each pair of subnets" -> Install Policy\nvpn tu list\n# Expected: Phase 2 SAs established for 10.10.10.0/24 and 10.10.20.0/24',
        rollbackCommands: '# Revert VPN Community Tunnel Management setting & Install Policy.'
      }
    }),

    // 37. Zscaler Chrome DoH breaking ZPA
    makeScenario({
      id: 'zscaler-chrome-doh-zpa-nxdomain',
      title: 'Zscaler ZPA Private App `NXDOMAIN` in Chrome Caused by Browser DoH Bypass',
      severity: 'P2 - High',
      vendorDomain: 'Zscaler Client Connector (ZCC) / ZPA DNS',
      stage1: {
        ticketSummary:
          'Remote engineers report `https://git.corp.internal` immediately fails with **`DNS_PROBE_FINISHED_NXDOMAIN`** inside Chrome, yet running `nslookup git.corp.internal` and `ssh git.corp.internal` in terminal works cleanly!',
        reportedTopology:
          'Windows 11 managed laptops running ZCC (`ZIA Tunnel 2.0 + ZPA Active`) -> `git.corp.internal` defined in ZPA Application Segment (`100.64.x.x` synthetic interception).',
        initialConstraints:
          'Keep ZPA zero-trust architecture intact; do not leak internal DNS zones into public DNS servers.'
      },
      stage2Probes: [
        {
          id: 'zsdoh-probe-cli',
          label: 'Compare terminal `nslookup` vs Chrome `chrome://net-export` / DoH canary lookup',
          command: 'nslookup git.corp.internal\nnslookup use-application-dns.net',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nnslookup git.corp.internal     -> Address: 100.64.15.22 (ZPA intercepted!)\nnslookup use-application-dns.net -> Returns IP instead of NXDOMAIN; Chrome Secure DNS (DoH) Auto mode active -> dns.google!',
          analysis:
            'High-signal hit: OS/terminal queries hit ZPA cleanly (`100.64.15.22`), whereas Chrome wrapped its DNS lookup inside encrypted HTTPS (`DoH` to `dns.google`) bypassing ZPA’s OS DNS interception hook (`returning public Internet NXDOMAIN for .internal`)!'
        },
        {
          id: 'zsdoh-probe-logs',
          label: 'Inspect `ZSATunnel.log` and ZPA App Connector health',
          command: '# ZCC Export Logs -> ZSATunnel.log\n# ZPA Admin Portal -> Diagnostics -> Live Logs',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nZPA Live Logs show SSH sessions from the same laptop succeeding; ZERO browser HTTP DNS entries hit ZCC ZPA DNS proxy!',
          analysis: 'High-signal confirmation: Confirms ZPA + App Connectors are 100% healthy; Chrome skipped ZCC DNS altogether.'
        },
        {
          id: 'zsdoh-probe-pac',
          label: 'Verify `100.64.0.0/16` DIRECT rule in ZIA App Profile PAC',
          command: '# Review App Profile PAC lines for 100.64.0.0/16',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nif (isInNet(ip, "100.64.0.0", "255.255.0.0")) return "DIRECT"; already present.',
          analysis: 'Unhelpful probe (+8 min MTTR): PAC already passes synthetic IPs cleanly (`SSH works`).'
        },
        {
          id: 'zsdoh-probe-connector',
          label: 'Restart ZPA App Connector services in datacenter',
          command: 'sudo systemctl status zpa-connector',
          signal: 'low',
          mttrDeltaMin: 11,
          simulatedEvidence: '# (Simulated evidence)\nConnectors healthy; SSH already proves end-to-end tunnel is up.',
          analysis: 'Unhelpful probe (+11 min MTTR): Disconnecting App Connectors impacts active SSH engineers for zero gain.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'zsdoh-hyp-1',
          label: 'Chrome **DNS-over-HTTPS (DoH)** bypassed the endpoint ZPA DNS resolver, asking public `dns.google` for `git.corp.internal` (`NXDOMAIN`).',
          isCorrect: true,
          feedback: 'Verified: Terminal `nslookup` resolves `100.64.15.22` cleanly via ZPA while Chrome DoH skips OS DNS completely.'
        },
        {
          id: 'zsdoh-hyp-2',
          label: 'ZIA PAC file forwarded `100.64.15.22` into ZIA public proxy.',
          isCorrect: false,
          feedback: 'Disproved: Chrome never obtained `100.64.15.22` (`NXDOMAIN` occurred at DNS resolution).'
        },
        {
          id: 'zsdoh-hyp-3',
          label: 'ZPA App Connector cannot reach internal AD DNS.',
          isCorrect: false,
          feedback: 'Disproved: `ssh git.corp.internal` routed through the exact same ZPA segment works cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'zsdoh-act-safe',
            label: 'Push Intune/GPO policy disabling Chrome/Edge Secure DNS (`DnsOverHttpsMode = off`), ensure `use-application-dns.net` resolves `NXDOMAIN`, and enable ZIA **Block Public DoH** URL/Cloud App rules.',
            isSafe: true,
            feedback: 'Correct enterprise fix: forces all browser lookups back through OS/ZCC DNS interception cleanly without touching App Connectors.'
          },
          {
            id: 'zsdoh-act-pubdns',
            label: 'Publish `git.corp.internal -> 10.20.30.40` RFC 1918 A-records into public Cloudflare/Route53 DNS.',
            isSafe: false,
            feedback: 'Dangerous hygiene violation & broken: leaks internal topology publicly and still bypasses ZPA synthetic `100.64.x.y` interception!'
          },
          {
            id: 'zsdoh-act-tunnel1',
            label: 'Downgrade ZCC globally from Tunnel 2.0 to Tunnel 1.0.',
            isSafe: false,
            feedback: 'Ineffective & weakens posture: browser DoH over port 443 still bypasses system DNS if unblocked.'
          }
        ],
        preconditions: [
          'Verify GPO/Intune ADMX templates for Chrome, Edge, and Firefox (`DisableDoH`).'
        ],
        riskWarning: 'Do not accidentally block Zscaler’s own ZCC DoH/control-plane traffic when adding public DoH endpoints (`dns.google`, `cloudflare-dns.com`) to ZIA URL blocks.',
        fixCommands: '# Windows Registry / Intune Policy Validation (Read-Only):\nreg query HKLM\\SOFTWARE\\Policies\\Google\\Chrome /v DnsOverHttpsMode\n# Expected: DnsOverHttpsMode REG_SZ off\n# Verify Chrome now resolves git.corp.internal -> 100.64.15.22',
        rollbackCommands: '# Revert DnsOverHttpsMode policy per pilot AD group if required.'
      }
    }),

    // 38. Zscaler Tunnel 2.0 100.64 + UDP/443 conflict
    makeScenario({
      id: 'zscaler-vpn-10064-tunnel2-conflict',
      title: 'ZCC Tunnel 2.0 DTLS Fallback & Legacy VPN `100.64.0.0/10` Routing Overlap',
      severity: 'P2 - High',
      vendorDomain: 'Zscaler ZCC Tunnel 2.0 / DTLS & Routing',
      stage1: {
        ticketSummary:
          'Users running a temporary legacy split-tunnel AnyConnect VPN alongside newly upgraded **ZCC Tunnel 2.0** experience constant SSH stalls and lose access to ZPA internal portals whenever the VPN is connected.',
        reportedTopology:
          'Remote endpoints -> Hotel/Corporate Wi-Fi (`UDP/443` throttled by ISP!) + legacy VPN pushing `100.64.0.0/10` -> ZCC Tunnel 2.0.',
        initialConstraints:
          'Legacy VPN remains needed for 4 more weeks during phased cutover; restore smooth ZPA + SSH performance immediately.'
      },
      stage2Probes: [
        {
          id: 'zs2-probe-log',
          label: 'Inspect `ZSATunnel.log` and Windows routing table (`route print`) while legacy VPN is connected',
          command: 'route print 100.64*\n# Inspect ZSATunnel.log for DTLS handshake & TLS fallback messages',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nZSATunnel.log: DTLS UDP/443 handshake timeout -> falling back to TLS TCP/443 (TCP-over-TCP jitter!).\nroute print: AnyConnect installed `100.64.0.0 mask 255.192.0.0` with LOWER interface metric than ZCC ZPA adapter!',
          analysis:
            'High-signal hit: Two distinct faults surfaced simultaneously: (1) blocked/throttled `UDP/443` forced Tunnel 2.0 onto TCP-over-TCP `TLS/443` fallback, AND (2) legacy AnyConnect hijacked **`100.64.0.0/10`** away from ZCC’s ZPA synthetic `100.64.0.0/16` driver!'
        },
        {
          id: 'zs2-probe-mtu',
          label: 'Verify ZCC virtual adapter MTU & VPN gateway bypass entry',
          command: 'Get-NetIPInterface -InterfaceAlias "*Zscaler*" | Select-Object InterfaceAlias, NlMtu',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nZscaler TUN MTU: 1380 | App Profile VPN Trusted Gateway Bypass did NOT list the VPN headend IP (`198.51.100.250`)!',
          analysis: 'High-signal hit: ZCC was encapsulating AnyConnect’s own `UDP/443` outer tunnel packets inside Z-Tunnel 2.0 (`double encapsulation!`).'
        },
        {
          id: 'zs2-probe-ad',
          label: 'Test SAML login to Okta/Entra',
          command: '# Check ZSATray.log SAML token expiry',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence: '# (Simulated evidence)\nSAML token valid; authentication is green.',
          analysis: 'Unhelpful probe (+7 min MTTR): Session failure is transport & route conflict, not auth.'
        },
        {
          id: 'zs2-probe-dns',
          label: 'Flush local Windows DNS cache (`ipconfig /flushdns`)',
          command: 'ipconfig /flushdns',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nZPA still returns 100.64.x.y, which immediately gets blackholed into AnyConnect.',
          analysis: 'Unhelpful probe (+9 min MTTR): Flushing DNS never repairs overlapping `100.64` OS route metrics.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'zs2-hyp-1',
          label: 'AnyConnect hijacked `100.64.0.0/10` (clashing with ZPA `100.64.0.0/16`), ZCC lacked the VPN headend IP in Bypass (double-tunneling), and `UDP/443` throttling forced TCP-over-TCP TLS fallback.',
          isCorrect: true,
          feedback: 'Verified: `route print` proves `100.64.0.0/10` overlap and `ZSATunnel.log` shows `DTLS -> TLS` fallback.'
        },
        {
          id: 'zs2-hyp-2',
          label: 'ZCC MTU `1380` is too small for IPv4 TCP.',
          isCorrect: false,
          feedback: 'Disproved: `1380` is optimal for DTLS overhead—real drops stem from double-encapsulating AnyConnect and TCP-over-TCP congestion.'
        },
        {
          id: 'zs2-hyp-3',
          label: 'ZPA Private Service Edges dropped expired SAML assertions.',
          isCorrect: false,
          feedback: 'Disproved: ZSATray confirms active SAML auth.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'zs2-act-safe',
            label: 'Add AnyConnect headend IP (`198.51.100.250`) to ZCC **VPN Trusted Gateway Bypass**, remove `100.64.0.0/16` from AnyConnect split-include (or use distinct ZPA pool), and permit `UDP/443` to Zscaler Service Edges.',
            isSafe: true,
            feedback: 'Correct clean coexistence fix: eliminates double-tunneling, restores ZPA `100.64` routing priority, and re-establishes low-jitter `DTLS UDP/443`.'
          },
          {
            id: 'zs2-act-exclude-10064',
            label: 'Put `100.64.0.0/16` into ZCC Packet Filter Bypass.',
            isSafe: false,
            feedback: 'Breaks ZPA completely: excluding ZPA’s own synthetic CGNAT block stops ZCC from steering ZPA packets.'
          },
          {
            id: 'zs2-act-disable-zpa',
            label: 'Turn off ZPA globally for 4 weeks.',
            isSafe: false,
            feedback: 'Breaks migration schedule unnecessarily.'
          }
        ],
        preconditions: [
          'Inventory all active AnyConnect split-tunnel networks and external VPN gateway VIPs before migrating a wave to Tunnel 2.0.'
        ],
        riskWarning: 'Never tag `UDP/443` destined for Zscaler Service Edges as consumer QUIC to be dropped by corporate/branch firewalls.',
        fixCommands: '# Verify post-fix clean DTLS + non-overlapping 100.64 route:\nroute print 100.64*\n# Confirm ZSATunnel.log prints: DTLS connection established (UDP/443)',
        rollbackCommands: '# Move affected VPN pilot AD group back to prior App Profile while correcting headend bypass list.'
      }
    }),

    // 39. Zscaler GRE recursive loop + MSS
    makeScenario({
      id: 'zscaler-gre-recursive-loop-branch',
      title: 'Branch Router GRE Tunnel to Zscaler ZEN Flapping (`Recursive Route` + `1436B` MSS Drop)',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE / Zscaler GRE Branch Steering',
      stage1: {
        ticketSummary:
          'Immediately after configuring default route `0.0.0.0/0 -> Tunnel10` toward Zscaler ZEN (`165.225.x.10`), the branch router logs `%TUN-5-RECURDOWN: Tunnel10 temporarily disabled due to recursive routing` every 60 seconds, and TLS pages stall whenever the tunnel briefly recovers.',
        reportedTopology:
          'Cisco IOS-XE C8300 branch edge (`Gi0/0/0` ISP gateway `198.51.100.1`) -> `Tunnel10` GRE (`dest 165.225.200.10`) -> Zscaler ZIA ZEN.',
        initialConstraints:
          'Maintain branch internet steering via Zscaler GRE without hairpinning through HQ datacenter.'
      },
      stage2Probes: [
        {
          id: 'zsgre-probe-route',
          label: 'Inspect routing table lookup for Zscaler GRE destination `165.225.200.10` and `Tunnel10` config',
          command: 'show ip route 165.225.200.10\nshow running-config interface Tunnel10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nRouting entry for 0.0.0.0/0 (supernet):\n  Known via "static", distance 1 -> via Tunnel10\n(NO /32 static route for 165.225.200.10 via 198.51.100.1!)\ninterface Tunnel10: missing ip tcp adjust-mss!',
          analysis:
            'High-signal hit: As soon as `Tunnel10` comes up, `0.0.0.0/0 -> Tunnel10` captures `165.225.200.10` itself (`recursive loop!`), forcing IOS-XE to tear down `Tunnel10`; plus zero `ip tcp adjust-mss 1436` leaves TLS packets fragmented/dropped!'
        },
        {
          id: 'zsgre-probe-ping',
          label: 'Run DF-bit ping sweep (`1472` vs `1448` bytes) across physical ISP vs GRE tunnel',
          command: 'ping 165.225.200.10 source Gi0/0/0 size 1472 df-bit',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence: '# (Simulated evidence)\nPhysical ISP 1472 df-bit OK; inner GRE max unfragmented IP packet = 1476B (1436B TCP MSS).',
          analysis: 'High-signal hit: Confirms standard `1500B` ISP MTU minus `24B` GRE = `1476B` MTU / **`1436B` MSS ceiling**.'
        },
        {
          id: 'zsgre-probe-nat',
          label: 'Check branch router NAT overload pool',
          command: 'show ip nat statistics',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nZero NAT exhaustion; branch uses single GRE source IP.',
          analysis: 'Unhelpful probe (+8 min MTTR): Failure is GRE underlay recursion before packets leave.'
        },
        {
          id: 'zsgre-probe-zscaler-auth',
          label: 'Check Zscaler ZEN GRE Provisioning ticket status',
          command: '# ZIA Portal -> Administration -> GRE Tunnels',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nGRE provisioned on ZIA side; keepalive misses match router %TUN-5-RECURDOWN timestamps.',
          analysis: 'Unhelpful probe (+9 min MTTR): Zscaler side waits on router tunnel stability.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'zsgre-hyp-1',
          label: 'Default route `0.0.0.0/0 -> Tunnel10` had no pinned `/32` underlay host route for `165.225.200.10` (recursive loop), and missing `ip tcp adjust-mss 1436` stalls TLS payloads.',
          isCorrect: true,
          feedback: 'Verified: `show ip route 165.225.200.10` fell back to `0.0.0.0/0 -> Tunnel10`, explaining `%TUN-5-RECURDOWN`.'
        },
        {
          id: 'zsgre-hyp-2',
          label: 'Zscaler GRE requires IPsec ESP encap overhead of `1360` MSS.',
          isCorrect: false,
          feedback: 'Partial/incorrect: Unencrypted GRE uses `24B` (`1436` MSS), whereas the immediate tunnel collapse is caused by recursive routing.'
        },
        {
          id: 'zsgre-hyp-3',
          label: 'ISP router dropped GRE protocol `47` packets asymmetrically.',
          isCorrect: false,
          feedback: 'Disproved: `%TUN-5-RECURDOWN` proves IOS-XE itself detected route recursion.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'zsgre-act-safe',
            label: 'Anchor `ip route 165.225.200.10 255.255.255.255 198.51.100.1` (or isolate physical underlay in `Front-Door VRF`), and apply `ip mtu 1476` + `ip tcp adjust-mss 1436` on `Tunnel10`.',
            isSafe: true,
            feedback: 'Correct fix: eliminates GRE route recursion permanently and clamps TCP MSS cleanly beneath the `24B` GRE header.'
          },
          {
            id: 'zsgre-act-keepalive-off',
            label: 'Remove GRE `keepalive` to silence flap syslogs.',
            isSafe: false,
            feedback: 'Severe mistake: route recursion still breaks forwarding and hiding keepalive prevents backup GRE tunnel failover!'
          },
          {
            id: 'zsgre-act-static-all',
            label: 'Delete `Tunnel10` and point `0.0.0.0/0` straight at the ISP.',
            isSafe: false,
            feedback: 'Security bypass: unprotects branch internet traffic instead of fixing GRE routing.'
          }
        ],
        preconditions: [
          'Always place external GRE/IPsec tunnel destinations in a dedicated **Front-Door VRF (`fvrf`)** or explicit `/32` underlay static routes pointing to physical ISP next hops.'
        ],
        riskWarning: 'Verify both Primary AND Secondary Zscaler ZEN VIPs have pinned `/32` underlay routes before redirecting default branch traffic.',
        fixCommands: 'configure terminal\nip route 165.225.200.10 255.255.255.255 198.51.100.1 name ZIA_ZEN_PRIMARY\ninterface Tunnel10\n ip mtu 1476\n ip tcp adjust-mss 1436\nend\nshow ip route 165.225.200.10',
        rollbackCommands: 'no ip route 0.0.0.0 0.0.0.0 Tunnel10'
      }
    }),

    // 40. DDI Missing _msdcs delegation
    makeScenario({
      id: 'ddi-msdcs-missing-ad-delegation',
      title: 'Enterprise DDI DNS Cutover Breaking Windows Logins (`_msdcs` Delegation Missing)',
      severity: 'P1 - Critical',
      vendorDomain: 'Infoblox NIOS / BlueCat Integrity & AD DNS',
      stage1: {
        ticketSummary:
          'Ten minutes after migrating campus DNS Option 006 from Microsoft AD DNS (`10.10.0.10`) onto the new Infoblox/BlueCat Anycast VIP (`10.255.53.53`), laptops hang 3+ minutes at Windows login, GPO updates fail, and `nltest /dsgetdc:corp.example` errors with `ERROR_NO_SUCH_DOMAIN`.',
        reportedTopology:
          'Campus clients -> New DDI Anycast (`10.255.53.53`, authoritative for `corp.example`) -> Active Directory Domain Controllers (`10.10.0.10`, `10.10.0.11`).',
        initialConstraints:
          'Keep DDI authoritative for general `corp.example` records (`BGP Anycast` resilience); restore AD DC locator SRV resolution cleanly.'
      },
      stage2Probes: [
        {
          id: 'ddims-probe-dig',
          label: 'Query `_ldap._tcp.dc._msdcs.corp.example SRV` and `NS _msdcs.corp.example` on new DDI vs old AD DNS',
          command: 'dig @10.255.53.53 _ldap._tcp.dc._msdcs.corp.example SRV\ndig @10.10.0.10 _ldap._tcp.dc._msdcs.corp.example SRV',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n@10.255.53.53 -> status: NXDOMAIN! (corp.example SOA returned with ZERO _msdcs delegation or sub-zone!)\n@10.10.0.10   -> status: NOERROR; returns dc01.corp.example:389 & dc02.corp.example:389',
          analysis:
            'High-signal hit: When importing `corp.example` into Infoblox/BlueCat, NetOps omitted the **`_msdcs.corp.example`** (`and _sites/_tcp/_udp`) **Zone Delegation / Conditional Forwarder** pointing down to Domain Controllers—so the DDI gave authoritative `NXDOMAIN` to all DC locator requests!'
        },
        {
          id: 'ddims-probe-a',
          label: 'Test standard `corp.example` web `A` record resolution against Anycast VIP',
          command: 'dig @10.255.53.53 erp.corp.example A +short',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence: '# (Simulated evidence)\n10.30.10.100 (erp.corp.example resolves cleanly in 1ms)',
          analysis: 'High-signal contrast: Proves Anycast VIP is healthy and serving `A` records—only AD service discovery (`_msdcs`) is missing.'
        },
        {
          id: 'ddims-probe-dhcp',
          label: 'Check DHCP Option 006 and Option 015 suffix on client',
          command: 'ipconfig /all | findstr /I "DNS"',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence: '# (Simulated evidence)\nDNS Server: 10.255.53.53 | Primary DNS Suffix: corp.example.',
          analysis: 'Unhelpful probe (+7 min MTTR): Clients already received the right DNS server and suffix.'
        },
        {
          id: 'ddims-probe-ldap',
          label: 'Test TCP 389 reachability to DC `10.10.0.10` by raw IP',
          command: 'nc -zv 10.10.0.10 389',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nConnection to 10.10.0.10 389 port [tcp/ldap] succeeded!',
          analysis: 'Unhelpful probe (+9 min MTTR): Network firewall to DC is open; laptops simply cannot resolve which DC to talk to via DNS SRV!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'ddims-hyp-1',
          label: 'New DDI owns `corp.example` authoritatively without delegating/forwarding **`_msdcs.corp.example`** (`_sites/_tcp/_udp`) back to AD Domain Controllers, returning `NXDOMAIN` for DC Locator SRVs.',
          isCorrect: true,
          feedback: 'Verified: `dig @10.255.53.53 _ldap._tcp.dc._msdcs.corp.example SRV` returns `NXDOMAIN` while `10.10.0.10` returns valid DCs.'
        },
        {
          id: 'ddims-hyp-2',
          label: 'Anycast BGP ECMP dropped TCP port 389 LDAP logins.',
          isCorrect: false,
          feedback: 'Disproved: LDAP port 389 connects directly by IP; DNS SRV returns `NXDOMAIN`.'
        },
        {
          id: 'ddims-hyp-3',
          label: 'Infoblox blocked Kerberos GSS-TSIG updates.',
          isCorrect: false,
          feedback: 'Disproved: Missing SRV delegation breaks read lookups immediately, independent of dynamic update credentials.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'ddims-act-safe',
            label: 'Create explicit **DNS Delegations / Forward Zones** on DDI for `_msdcs.corp.example` (`and _sites/_tcp/_udp.corp.example`) pointing to AD Domain Controllers (`10.10.0.10`, `10.10.0.11`), validate `dig @10.255.53.53 _ldap._tcp.dc._msdcs.corp.example SRV` returns `NOERROR`.',
            isSafe: true,
            feedback: 'Correct enterprise architecture fix: restores DC Locator SRV discovery immediately while retaining Anycast DDI control over `corp.example`.'
          },
          {
            id: 'ddims-act-revert-dc',
            label: 'Decommission DDI DNS and move all zones permanently back onto Domain Controllers.',
            isSafe: false,
            feedback: 'Architectural regression: sacrifices BGP Anycast HA, RPZ security, and API automation over one missing sub-zone delegation.'
          },
          {
            id: 'ddims-act-static-srv',
            label: 'Manually type 4 static SRV records into DDI without delegating `_msdcs`.',
            isSafe: false,
            feedback: 'Brittle time-bomb: breaks dynamically whenever a Domain Controller is promoted, demoted, or moves AD Sites.'
          }
        ],
        preconditions: [
          'Always run an automated pre-cutover `dig` parity script comparing `_msdcs` SRV, SOA, and PTR answers between old and new DNS VIPs before switching DHCP Option 006.'
        ],
        riskWarning: 'Verify DDI Anycast members can reach DC port `53` (`UDP/TCP`) cleanly across firewall boundaries for delegated `_msdcs` recursion.',
        fixCommands: '# Verify post-delegation SRV resolution across Anycast VIP:\ndig @10.255.53.53 _ldap._tcp.dc._msdcs.corp.example SRV +short\n# On Windows workstation:\nnltest /dsgetdc:corp.example',
        rollbackCommands: '# Temporarily restore prior DNS VIP in DHCP Option 006 on pilot VLAN if delegation propagation stalls.'
      }
    }),

    // 41. IOS-XE Option 82 giaddr 0
    makeScenario({
      id: 'ddi-iosxe-option82-giaddr-zero',
      title: 'Catalyst 9300 `ip dhcp snooping` Option 82 `giaddr 0.0.0.0` Causing Zero Leases on New Switch',
      severity: 'P1 - Critical',
      vendorDomain: 'Cisco IOS-XE / Infoblox & BlueCat DHCP',
      stage1: {
        ticketSummary:
          'Employees plugging into a newly commissioned Catalyst 9300 access closet (`ASW-04`, VLAN 120) never receive DHCP IP addresses. Assigning a static `10.120.0.99/23` IP works immediately, and neighboring `ASW-03` on the exact same core SVI VLAN 120 pulls DHCP leases cleanly.',
        reportedTopology:
          'Client -> Catalyst 9300 `ASW-04` (`ip dhcp snooping` enabled!) -> Trunk uplink -> Distribution SVI `Vlan120` (`ip helper-address 10.10.67.11 10.10.67.12`) -> BlueCat/Infoblox DHCP.',
        initialConstraints:
          'Must keep `ip dhcp snooping` active on access switches to block rogue DHCP servers (`cannot shut off DHCP Snooping globally`).'
      },
      stage2Probes: [
        {
          id: 'opt82-probe-cfg',
          label: 'Compare `ASW-04` DHCP Snooping config and `show ip dhcp snooping` against working `ASW-03`',
          command: 'show ip dhcp snooping | include information|trust\n# On Core Distribution SVI:\nshow running-config interface Vlan120',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nASW-04# show ip dhcp snooping:\n  Insertion of option 82 is enabled   <-- DEFAULT ON IOS-XE!\n  Uplink Port-Channel1: trusted YES\nASW-03# (working switch):\n  Insertion of option 82 is DISABLED (no ip dhcp snooping information option)\nCore SVI Vlan120:\n  (missing `ip dhcp relay information trusted`!)',
          analysis:
            'High-signal hit: Because `ASW-04` kept IOS-XE’s default `ip dhcp snooping information option`, `ASW-04` injected **Option 82** while leaving **`giaddr = 0.0.0.0`**! When the L2 broadcast hit the Core SVI (without `relay information trusted`) and/or strict RFC-3046 DHCP server, the packet was discarded!'
        },
        {
          id: 'opt82-probe-debug',
          label: 'Capture DHCP packets or inspect `show ip dhcp snooping statistics` on `ASW-04` & Core',
          command: 'show ip dhcp snooping statistics\n# Or check distribution syslog/counters for Option 82 drops',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nASW-04 sends DHCPDISCOVER with Option 82 (Circuit-ID) + giaddr 0.0.0.0.\nDistribution relay drops packet: "DHCPD: inconsistent relay information; giaddr is zero with option 82".',
          analysis: 'High-signal proof: Confirms exact RFC 3046 zero-`giaddr` Option 82 rejection at the distribution SVI relay!'
        },
        {
          id: 'opt82-probe-pool',
          label: 'Inspect free IP leases in VLAN 120 scope on BlueCat/Infoblox',
          command: '# Check scope utilization for 10.120.0.0/23',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nScope has 180 free leases; neighboring ASW-03 leases work fine.',
          analysis: 'Unhelpful probe (+8 min MTTR): Neighboring switch proves scope and reachability are healthy.'
        },
        {
          id: 'opt82-probe-po',
          label: 'Verify trunk allowed VLANs on `ASW-04` uplink',
          command: 'show interfaces trunk | include Po1|120',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nVLAN 120 forwarding cleanly; static IP worked immediately.',
          analysis: 'Unhelpful probe (+9 min MTTR): Static IP test already proved L2 VLAN trunking works.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'opt82-hyp-1',
          label: '`ASW-04` has default `ip dhcp snooping information option` inserting Option 82 with `giaddr 0.0.0.0`, causing the distribution SVI relay (`lacking relay information trusted`) / DHCP server to drop packets.',
          isCorrect: true,
          feedback: 'Verified: `ASW-04` has Option 82 enabled while working `ASW-03` disables it, and distribution logs confirm zero-`giaddr` Option 82 drops.'
        },
        {
          id: 'opt82-hyp-2',
          label: 'The uplink Port-Channel on `ASW-04` is untrusted for DHCP Snooping.',
          isCorrect: false,
          feedback: 'Disproved: Stage 2 shows `Port-Channel1: trusted YES`, and drop occurs on outbound client DISCOVER, not DHCPOFFER.'
        },
        {
          id: 'opt82-hyp-3',
          label: 'DHCP Failover peers ran out of split leases.',
          isCorrect: false,
          feedback: 'Disproved: Working switch `ASW-03` pulls leases smoothly on the identical VLAN.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'opt82-act-safe',
            label: 'Configure `no ip dhcp snooping information option` on `ASW-04` (aligning with campus baseline `ASW-03` while keeping `ip dhcp snooping` rogue-server defense active!), OR pair `ip dhcp relay information trusted` with DDI zero-giaddr policy if Option 82 Circuit-ID tracking is explicitly required.',
            isSafe: true,
            feedback: 'Correct fix: restores campus DHCP leases in seconds while preserving full rogue-DHCP protection on `ASW-04`!'
          },
          {
            id: 'opt82-act-shut-snoop',
            label: 'Run `no ip dhcp snooping` across all Catalyst switches.',
            isSafe: false,
            feedback: 'Security violation: exposes the entire campus to rogue DHCP spoofing attacks and breaks DAI.'
          },
          {
            id: 'opt82-act-static',
            label: 'Assign static IPs manually across the closet.',
            isSafe: false,
            feedback: 'Unscalable workaround: fails to fix the broken relay path.'
          }
        ],
        preconditions: [
          'Verify golden IOS-XE access template includes `no ip dhcp snooping information option` unless NAC explicitly ingests Option 82 Circuit-ID.'
        ],
        riskWarning: 'Do NOT forget to keep `ip dhcp snooping trust` strictly on verified uplink trunks (`Po1`) and untrusted on all user access ports.',
        fixCommands: 'configure terminal\nno ip dhcp snooping information option\nend\nwrite memory\nshow ip dhcp snooping | include information',
        rollbackCommands: 'configure terminal\nip dhcp snooping information option\nend'
      }
    }),

    // 42. Anycast TCP/53 ECMP split
    makeScenario({
      id: 'ddi-anycast-tcp53-ecmp-split',
      title: 'Infoblox/BlueCat Anycast VIP `TCP/53` Resets from Core Per-Packet ECMP Hashing',
      severity: 'P2 - High',
      vendorDomain: 'Enterprise BGP Anycast DDI / Core Switching ECMP',
      stage1: {
        ticketSummary:
          'Standard UDP `A`-record queries to DNS Anycast VIP `10.255.53.53` succeed in `< 2ms`, yet large DNS responses switching to **`TCP/53`** (large TXT/SPF, DNSSEC signed answers, zone transfers) fail with `communications error: connection reset` intermittently across sites.',
        reportedTopology:
          'Core Router -> 2 equal-cost BGP Anycast paths advertising `10.255.53.53/32` (`DDI-Node1` `10.10.53.11` & `DDI-Node2` `10.10.53.12`).',
        initialConstraints:
          'Preserve Active-Active BGP Anycast ECMP redundancy across both DDI nodes without shutting down either node permanently.'
      },
      stage2Probes: [
        {
          id: 'any-probe-cef',
          label: 'Inspect Core Router CEF / ECMP load-sharing algorithm & `show ip route 10.255.53.53`',
          command: 'show ip route 10.255.53.53\nshow ip cef exact-route 10.120.0.45 10.255.53.53\nshow running-config | include load-sharing|ecmp|cef',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nshow ip route 10.255.53.53: Two equal-cost BGP paths (10.10.53.11, 10.10.53.12)\nCore config:\n  ip load-sharing per-packet   <-- CONFIGURED ON UPLINK PORT-CHANNEL / CEF TEST!',
          analysis:
            'High-signal hit: Core switch uses **`per-packet` load-sharing**! Stateless single-packet `UDP/53` queries succeed on whichever DDI node receives the query—whereas multi-packet **`TCP/53` (`SYN` -> Node 1, `ACK + Query` -> Node 2)** splits mid-handshake across two separate servers, causing Node 2 to send `TCP RST`!'
        },
        {
          id: 'any-probe-dig',
          label: 'Run `dig +tcp @10.255.53.53` repeatedly vs direct unicast node IPs',
          command: 'dig +tcp @10.255.53.53 corp.example TXT\ndig +tcp @10.10.53.11 corp.example TXT',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\n@10.10.53.11 -> NOERROR (100% stable)\n@10.255.53.53 -> ;; communications error: connection reset (fails ~50% per-packet!)',
          analysis: 'High-signal contrast: Proves individual DDI servers are healthy over TCP/53 and failure triggers strictly over Anycast ECMP.'
        },
        {
          id: 'any-probe-fw',
          label: 'Check if firewall blocks TCP port `53`',
          command: '# Check ACL permits toward 10.255.53.53 tcp/53',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nTCP/53 explicitly permitted; `TCP RST` originates from DDI Node 2.',
          analysis: 'Unhelpful probe (+8 min MTTR): ACL isn’t blocking—DDI Node 2 actively resets unknown TCP segments.'
        },
        {
          id: 'any-probe-bgp',
          label: 'Check BGP Anycast hold-timers',
          command: 'show ip bgp summary | include 10.10.53',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nBoth BGP Anycast sessions established for 45 days (`zero flaps`).',
          analysis: 'Unhelpful probe (+10 min MTTR): BGP sessions are rock solid.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'any-hyp-1',
          label: 'Per-packet ECMP load sharing on the core router sprays packets of the same `TCP/53` flow between `DDI-Node1` and `DDI-Node2`, triggering immediate `TCP RST`.',
          isCorrect: true,
          feedback: 'Verified: `per-packet` load-sharing splits multi-packet TCP state across independent Anycast nodes while unicast `10.10.53.11` passes 100%.'
        },
        {
          id: 'any-hyp-2',
          label: 'One of the Anycast BGP neighbors is flapping every second.',
          isCorrect: false,
          feedback: 'Disproved: BGP uptime is 45 days.'
        },
        {
          id: 'any-hyp-3',
          label: 'DDI DNS servers lack a `TCP/53` listener.',
          isCorrect: false,
          feedback: 'Disproved: Direct `dig +tcp @10.10.53.11` succeeds 100%.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'any-act-safe',
            label: 'Replace per-packet load-sharing with symmetric flow-based **`L3+L4` CEF/ECMP hashing (`ip cef load-sharing algorithm include-ports source destination` + remove `per-packet` on interfaces)**, then verify 20/20 `dig +tcp @10.255.53.53` runs succeed.',
            isSafe: true,
            feedback: 'Correct fix: guarantees every packet of a `TCP/53` 5-tuple lands consistently on one DDI node while still load-balancing distinct client flows across both nodes!'
          },
          {
            id: 'any-act-shut-node2',
            label: 'Shut down Anycast BGP on `DDI-Node2` permanently.',
            isSafe: false,
            feedback: 'Eliminates HA: turns an Active-Active Anycast design into a single point of failure.'
          },
          {
            id: 'any-act-mtu',
            label: 'Disable EDNS0 on DDI to force smaller UDP answers.',
            isSafe: false,
            feedback: 'Breaks DNSSEC/large SRV responses and still leaves DNS-over-TCP broken.'
          }
        ],
        preconditions: [
          'Verify all L3 switches/routers along the Anycast ECMP path use flow-based `L3+L4` hashing (`never per-packet`) before cutting over Anycast VIPs.'
        ],
        riskWarning: 'Remember changing CEF load-sharing algorithms briefly re-hashes existing ECMP buckets; test during a controlled window and monitor active BGP/TCP connections.',
        fixCommands: 'configure terminal\ninterface Port-channel10\n no ip load-sharing per-packet\nip cef load-sharing algorithm include-ports source destination\nend\nshow ip cef exact-route 10.120.0.45 10.255.53.53',
        rollbackCommands: '# Restore previous CEF algorithm or weight one BGP Anycast path higher (`Local-Preference`) temporarily.'
      }
    }),

    // 43. Cloudflare Flexible SSL 301 loop
    makeScenario({
      id: 'cf-flexible-ssl-301-redirect-loop',
      title: 'Cloudflare `Flexible` SSL Mode Triggering Global `ERR_TOO_MANY_REDIRECTS` Outage',
      severity: 'P1 - Critical',
      vendorDomain: 'Cloudflare Edge SSL/TLS & Nginx Origin',
      stage1: {
        ticketSummary:
          'Thirty seconds after flipping `shop.corp.example` DNS to **Orange-Cloud (`Proxied`)** on Cloudflare, 100% of external customers hit **`ERR_TOO_MANY_REDIRECTS`**. Direct `/etc/hosts` testing against the Nginx origin IP works normally.',
        reportedTopology:
          'Customer Browser -> Cloudflare Anycast Edge (`SSL Mode = Flexible`) -> Origin Public VIP `203.0.113.40` (Nginx forcing HTTP port 80 -> `301 https://`).',
        initialConstraints:
          'Keep HTTPS enforced end-to-end (`zero cleartext HTTP allowed`) and preserve Orange-Cloud WAF/CDN protection.'
      },
      stage2Probes: [
        {
          id: 'cfssl-probe-curl',
          label: 'Trace redirect headers (`curl -sI`) + test origin port 443 directly (`--resolve`)',
          command: 'curl -sI https://shop.corp.example/ | grep -iE "HTTP/|location:|cf-ray"\ncurl -skI --resolve shop.corp.example:443:203.0.113.40 https://shop.corp.example/',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\ncurl https://shop.corp.example/ -> HTTP/2 301 | location: https://shop.corp.example/ | cf-ray: 8f11...-WAW\ncurl --resolve :443:203.0.113.40 -> HTTP/2 200 OK (Valid DigiCert SAN cert covering shop.corp.example!)',
          analysis:
            'High-signal hit: Cloudflare SSL defaulted to **`Flexible`**, so Cloudflare proxied inbound HTTPS as **plain HTTP port `80`** toward Nginx -> Nginx replied **`301 https://shop.corp.example/`** -> infinite loop, even though Nginx already serves valid HTTPS on `443`!'
        },
        {
          id: 'cfssl-probe-cert',
          label: 'Inspect origin port 443 certificate SAN and expiry via `openssl` before switching to `Full (Strict)`',
          command: 'openssl s_client -connect 203.0.113.40:443 -servername shop.corp.example </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates -ext subjectAltName',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nsubject=CN=shop.corp.example | issuer=DigiCert | NotAfter=2027-06-01 | X509v3 SAN: DNS:shop.corp.example',
          analysis: 'High-signal check: Proves switching straight to `Full (Strict)` will NOT throw `526 Invalid Certificate` because the origin SAN and CA chain are valid!'
        },
        {
          id: 'cfssl-probe-waf',
          label: 'Check Cloudflare Security Events for WAF block logs',
          command: '# Query Cloudflare Security Events by cf-ray',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nZero WAF blocks; edge returns Origin 301 cleanly.',
          analysis: 'Unhelpful probe (+8 min MTTR): WAF didn’t block—origin Nginx issued the `301` due to HTTP/80 arrival.'
        },
        {
          id: 'cfssl-probe-purge',
          label: 'Purge Everything in Cloudflare CDN Cache',
          command: '# Purge cache for shop.corp.example',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nLoop persists immediately on first fresh origin fetch.',
          analysis: 'Unhelpful probe (+10 min MTTR): Origin generates a new `301` every time Cloudflare arrives on port `80`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'cfssl-hyp-1',
          label: 'Cloudflare **`Flexible`** SSL downgraded the origin leg to HTTP/80, causing Nginx’s `80->443` redirect to loop infinitely.',
          isCorrect: true,
          feedback: 'Verified: `curl -I` loops `301 -> https://` while `--resolve :443` proves Nginx answers `200 OK` with a valid cert on HTTPS.'
        },
        {
          id: 'cfssl-hyp-2',
          label: 'Origin TLS certificate expired, triggering `HTTP 526`.',
          isCorrect: false,
          feedback: 'Disproved: Status returned is `301` loop (`Flexible`), not `526`, and `openssl` confirms `NotAfter=2027-06-01`.'
        },
        {
          id: 'cfssl-hyp-3',
          label: 'WAF Custom Rule redirected HTTP requests.',
          isCorrect: false,
          feedback: 'Disproved: Security Events are empty; `cf-ray` passes cleanly through to Nginx port `80`.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'cfssl-act-safe',
            label: 'Switch Cloudflare SSL/TLS encryption mode from `Flexible` to **`Full (Strict)`** (now verified safe by `openssl` SAN check!), confirm `HTTP/2 200` externally, and optionally add **Authenticated Origin Pulls (mTLS)**.',
            isSafe: true,
            feedback: 'Correct fix: resolves the redirect loop in seconds AND secures Edge-to-Origin over validated TLS.'
          },
          {
            id: 'cfssl-act-no-https-origin',
            label: 'Disable Nginx’s `80 -> 443` HTTPS redirect on the origin and keep `Flexible` active.',
            isSafe: false,
            feedback: 'Unacceptable security hole: exposes all customer credentials and cookies in cleartext HTTP across the internet backbone!'
          },
          {
            id: 'cfssl-act-off',
            label: 'Turn Cloudflare SSL completely `Off`.',
            isSafe: false,
            feedback: 'Breaks HTTPS for browsers and HSTS clients.'
          }
        ],
        preconditions: [
          'Always verify origin port `443` SAN + trust (`openssl s_client`) BEFORE setting `Full (Strict)` so you do not swap `301` loop for `HTTP 526`.'
        ],
        riskWarning: 'If other legacy subdomains in the same zone only listen on HTTP/80, create scoped Configuration Rules (`SSL = Full` / temporary override) per subdomain rather than leaving the zone root on `Flexible`.',
        fixCommands: '# Verify post-change external headers:\ncurl -sI https://shop.corp.example/ | head -n 5\n# Expected: HTTP/2 200',
        rollbackCommands: '# If a missed legacy subdomain throws 526 under Full (Strict), apply scoped hostname rule = Full while upgrading its origin cert.'
      }
    }),

    // 44. Akamai Origin Shield / UTM Cache Miss
    makeScenario({
      id: 'akamai-origin-shield-utm-cache-miss',
      title: 'Akamai Cache Stampede & Origin CPU 100% from Unstripped `?utm_*` Query Strings',
      severity: 'P1 - Critical',
      vendorDomain: 'Akamai Property Manager / Cache Key & Origin Shield',
      stage1: {
        ticketSummary:
          'Every time marketing sends a newsletter linking to `https://shop.corp.example/promo/banner.json?utm_source=...&fbclid=...`, Akamai edge hit ratio plunges from `94%` down to `8%` and origin web servers peg at `100% CPU`!',
        reportedTopology:
          'Global users -> Akamai Edge PoPs -> Tiered Distribution Origin Shield -> Origin Web Cluster.',
        initialConstraints:
          'Marketing requires tracking parameters (`utm_source`, `fbclid`) preserved in browser URLs/analytics—do NOT redirect-strip them out of the browser URL!'
      },
      stage2Probes: [
        {
          id: 'akam-probe-pragma',
          label: 'Send `Pragma: akamai-x-cache-on, akamai-x-get-cache-key` against two different `utm_source` values',
          command: 'curl -sI -H "Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key" "https://shop.corp.example/promo/banner.json?utm_source=nl1&fbclid=aaa"\ncurl -sI -H "Pragma: akamai-x-cache-on, akamai-x-get-cache-key" "https://shop.corp.example/promo/banner.json?utm_source=nl2&fbclid=bbb"',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nReq 1: X-Cache: TCP_MISS | X-Check-Cacheable: YES | X-Cache-Key: /L/123/987/1h/origin.corp.example/promo/banner.json?utm_source=nl1&fbclid=aaa\nReq 2: X-Cache: TCP_MISS | X-Cache-Key: /L/123/987/1h/origin.corp.example/promo/banner.json?utm_source=nl2&fbclid=bbb',
          analysis:
            'High-signal hit: Even though `X-Check-Cacheable: YES`, Akamai’s default **Cache Key** includes every unique `utm_source` and `fbclid` string—turning every single subscriber click into a brand-new `TCP_MISS` forwarded straight to the origin!'
        },
        {
          id: 'akam-probe-shield',
          label: 'Check whether `X-Cache-Remote` indicates Tiered Distribution (Origin Shield) active',
          command: 'curl -sI -H "Pragma: akamai-x-cache-remote-on" https://shop.corp.example/promo/banner.json | grep -i x-cache-remote',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence: '# (Simulated evidence)\nX-Cache-Remote: TCP_MISS from origin-shield-eu.deploy.akamaitechnologies.com',
          analysis: 'High-signal context: Origin Shield IS running, yet cannot coalesce cache hits because every user’s Cache Key differs!'
        },
        {
          id: 'akam-probe-waf',
          label: 'Check Akamai App & API Protector rate-limit logs',
          command: '# Query Security Events for burst blocks',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nZero rate-control blocks; clean GET 200 traffic hammering origin.',
          analysis: 'Unhelpful probe (+8 min MTTR): Legitimate subscribers are causing cache-miss overload, not WAF attacks.'
        },
        {
          id: 'akam-probe-ttl',
          label: 'Raise Caching TTL from 1 hour to 24 hours without touching Cache Key',
          command: '# Property Manager -> Caching TTL=24h',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nFirst hit for ?fbclid=random_xyz still misses origin regardless of 24h TTL!',
          analysis: 'Unhelpful step (+10 min MTTR): Extending TTL does nothing when each `fbclid` hash appears only once!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'akam-hyp-1',
          label: 'Akamai’s default **Cache Key** incorporates arbitrary marketing query parameters (`utm_*`, `fbclid`), fragmenting cache efficiency to `~8%` and slamming Origin Shield -> Origin.',
          isCorrect: true,
          feedback: 'Verified: `X-Cache-Key` exposes distinct `?utm_source=` & `?fbclid=` strings forcing `TCP_MISS` per link click.'
        },
        {
          id: 'akam-hyp-2',
          label: 'Backend injected `Set-Cookie` on JSON responses.',
          isCorrect: false,
          feedback: 'Disproved: `X-Check-Cacheable: YES` proves the asset is cacheable.'
        },
        {
          id: 'akam-hyp-3',
          label: 'Origin Shield failed to deploy globally.',
          isCorrect: false,
          feedback: 'Disproved: `X-Cache-Remote` confirms Origin Shield parent responds cleanly.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'akam-act-safe',
            label: 'Add **Cache ID Modification** rule in Property Manager ignoring marketing query parameters (`utm_*`, `fbclid`, `gclid`) from the **Cache Key** (`still forwarded intact to origin/browser JS analytics!`), verify on **Akamai Staging** via `akamai-x-get-cache-key`, then activate on **Production**.',
            isSafe: true,
            feedback: 'Correct fix: drops origin RPS by >90% immediately (`X-Cache: TCP_HIT` across distinct `utm_source` clicks) while leaving browser URLs intact for marketing analytics.'
          },
          {
            id: 'akam-act-301-strip',
            label: 'Force an Edge `301` redirect stripping all query strings out of browser URLs.',
            isSafe: false,
            feedback: 'Breaks marketing campaign attribution & client-side analytics.'
          },
          {
            id: 'akam-act-no-query-global',
            label: 'Strip ALL query strings across the entire zone (`including ?page=2&sort=price&token=`).',
            isSafe: false,
            feedback: 'Breaks pagination, search filters, and API queries globally!'
          }
        ],
        preconditions: [
          'Always verify `X-Cache-Key` on **Akamai Staging** before activating Production (`5–10m` propagation window).'
        ],
        riskWarning: 'Only strip known tracking parameters (`or whitelist explicitly functional parameters on dynamic search paths`) so pagination/filtering (`?page=2`) does not serve stale page-1 content!',
        fixCommands: '# Verify on Staging BEFORE Production activation:\ncurl -sI --resolve shop.corp.example:443:<STAGING_IP> -H "Pragma: akamai-x-cache-on, akamai-x-get-cache-key" "https://shop.corp.example/promo/banner.json?utm_source=test123"\n# Expected X-Cache-Key excludes ?utm_source=test123 cleanly!',
        rollbackCommands: 'akamai property-manager activate --property shop-corp-example --propver <PREV_VER> --network PRODUCTION --note "Rollback Cache ID edit"'
      }
    }),

    // 45. Netskope Publisher Green yet timed out
    makeScenario({
      id: 'netskope-publisher-green-lan-blocked',
      title: 'Netskope NPA Publisher Showing `Connected (Green)` While Private App Times Out',
      severity: 'P2 - High',
      vendorDomain: 'Netskope Private Access (NPA) / Publisher Diagnostics',
      stage1: {
        ticketSummary:
          'Following datacenter migration of internal GitLab (`gitlab.corp.internal:22` & `:443`), remote users running `NSClient` fail with `Connection Timed Out`. However, Netskope Tenant UI shows both Datacenter Publishers **Connected (Green)**.',
        reportedTopology:
          '`NSClient` -> NewEdge Stitcher -> DC Publishers (`10.20.1.51`, `10.20.1.52`) -> Internal Core Firewall -> New GitLab Server Subnet (`10.20.90.15`).',
        initialConstraints:
          'Maintain strict Zero-Trust internal firewall zoning (`no Any->Any internal permits`). Isolate why Publisher-to-Backend fails.'
      },
      stage2Probes: [
        {
          id: 'npa-probe-pub',
          label: 'Run `dig` and `nc -zv` directly inside the DC Publisher appliance toward `gitlab.corp.internal`',
          command: 'ss -tnp | grep 443\ndig +short gitlab.corp.internal\nnc -zv gitlab.corp.internal 443',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nss -tnp | grep 443 -> ESTABLISHED to NewEdge Stitcher\ndig +short gitlab.corp.internal -> 10.20.90.15 (DNS OK!)\nnc -zv gitlab.corp.internal 443 -> Connection timed out! (Zero reply from 10.20.90.15)',
          analysis:
            'High-signal hit: `Green (Connected)` only tests the **outbound link from Publisher to NewEdge**! Inside the DC, the new subnet `10.20.90.15` sits behind an internal firewall that only permits the *legacy* VPN IP pool (`10.99.0.0/16`)—dropping SYN packets from `10.20.1.51/.52`!'
        },
        {
          id: 'npa-probe-nsdiag',
          label: 'Run `nsdiag -s` and `nsdiag -f` on affected laptop',
          command: 'nsdiag -s\nnsdiag -f tcp://gitlab.corp.internal:443',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\nNPA Tunnel Connected; `gitlab.corp.internal` matches Private App segment cleanly -> handed to NewEdge Stitcher.',
          analysis: 'High-signal confirmation: Proves endpoint steering and user authorization succeeded; drop sits downstream of Publisher.'
        },
        {
          id: 'npa-probe-reinstall',
          label: 'Reinstall `NSClient` on affected laptops',
          command: '# Re-push NSClient MSI package',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nFresh endpoint still times out cleanly reaching Stitcher.',
          analysis: 'Unhelpful probe (+9 min MTTR): Fault is inside the datacenter firewall, not laptop endpoint.'
        },
        {
          id: 'npa-probe-reboot-pub',
          label: 'Reboot both Netskope Publishers simultaneously',
          command: 'sudo reboot',
          signal: 'low',
          mttrDeltaMin: 12,
          simulatedEvidence: '# (Simulated evidence)\nDisconnects all OTHER healthy private apps across the enterprise while leaving GitLab still broken.',
          analysis: 'Disruptive red herring (+12 min MTTR): Publisher Stitcher tunnels are already `ESTABLISHED`.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'npa-hyp-1',
          label: 'Datacenter firewall protecting migrated `10.20.90.15` lacks permit rules from the NPA **Publisher IPs (`10.20.1.51-.52`)** on `22/443`, even though Publisher->NewEdge cloud control plane is `Green`.',
          isCorrect: true,
          feedback: 'Verified: `nsdiag -f` reaches NewEdge cleanly and `dig` resolves `10.20.90.15` on the Publisher, yet `nc -zv` from Publisher IP times out.'
        },
        {
          id: 'npa-hyp-2',
          label: 'NPA Publisher failed TLS registration with NewEdge Stitchers.',
          isCorrect: false,
          feedback: 'Disproved: `ss -tnp` confirms active `ESTABLISHED` TLS `443` links.'
        },
        {
          id: 'npa-hyp-3',
          label: 'Endpoint Steering Exception bypassed `gitlab.corp.internal`.',
          isCorrect: false,
          feedback: 'Disproved: `nsdiag -f` confirms traffic entered NPA.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'npa-act-safe',
            label: 'Add least-privilege internal firewall permit from Publisher subnet (`10.20.1.51-.52`) -> GitLab (`10.20.90.15`) ports `22, 443`, re-run `nc -zv` from both Publishers (`succeeded`), and verify remote user login.',
            isSafe: true,
            feedback: 'Correct fix: unblocks Publisher->Backend connectivity with zero broad `Any->Any` exposure.'
          },
          {
            id: 'npa-act-any',
            label: 'Permit `Publisher Subnet -> Any IP Any Port` inside datacenter.',
            isSafe: false,
            feedback: 'Zero-trust violation: grants lateral blast radius from Publishers to every server regardless of NPA policy.'
          },
          {
            id: 'npa-act-dnat',
            label: 'Open TCP `443` inbound from the Internet straight to `10.20.90.15`.',
            isSafe: false,
            feedback: 'Defeats ZTNA completely and exposes private GitLab to the internet.'
          }
        ],
        preconditions: [
          'Include a standard `"Check Publisher IP permit on destination subnet"` step in every DC app migration checklist.'
        ],
        riskWarning: 'Remember Publishers also require internal DNS (`UDP/TCP 53`) permits to resolve private FQDNs.',
        fixCommands: '# Verify from BOTH DC Publishers after internal FW rule deploy:\ndig +short gitlab.corp.internal\nnc -zv 10.20.90.15 443\nnc -zv 10.20.90.15 22',
        rollbackCommands: '# Remove newly added internal FW rule on target firewall if migration aborts.'
      }
    }),

    // 46. PKI Missing Intermediate CA
    makeScenario({
      id: 'pki-missing-intermediate-python-ios',
      title: 'Missing Intermediate Sub-CA Breaking Python/iOS (`Verify Code 21`) While Chrome Works',
      severity: 'P2 - High',
      vendorDomain: 'Enterprise PKI / OpenSSL & Nginx TLS Chain',
      stage1: {
        ticketSummary:
          'After renewing the TLS certificate on `api.corp.example`, Chrome and Edge display a clean green padlock—yet ALL Python microservices, `curl` CI webhooks, and iOS mobile clients crash immediately with `SSLCertVerificationError: unable to get local issuer certificate`.',
        reportedTopology:
          'Python/iOS/Browser clients -> Nginx reverse proxy (`api.corp.example:443`) -> Backend API (`signed by Enterprise Issuing Sub-CA -> Offline Root CA`).',
        initialConstraints:
          'Fix server TLS compliance permanently without disabling SSL validation (`verify=False` forbidden!) on clients.'
      },
      stage2Probes: [
        {
          id: 'pkiint-probe-sclient',
          label: 'Run `openssl s_client` against a clean Root-only CA trust file (`-CAfile root-only.pem`)',
          command: 'openssl s_client -connect api.corp.example:443 -servername api.corp.example -CAfile corp-root-only.pem -showcerts </dev/null',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nCertificate chain\n 0 s:CN = api.corp.example\n   i:CN = Corp-Issuing-SubCA\n---\nVerify return code: 21 (unable to verify the first certificate)  <-- ONLY DEPTH 0 SENT!',
          analysis:
            'High-signal hit: Nginx presents ONLY `depth=0 (leaf)` without the `Corp-Issuing-SubCA` intermediate (`depth=1`)! Desktop Chrome masked the outage via AIA chasing / cached intermediates, whereas Python/curl/iOS refuse to chase AIA and crash with `Verify code 21`!'
        },
        {
          id: 'pkiint-probe-conf',
          label: 'Inspect Nginx `ssl_certificate` file contents (`grep -c BEGIN CERTIFICATE`)',
          command: 'grep -c "BEGIN CERTIFICATE" /etc/nginx/ssl/api.corp.example.pem',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence: '# (Simulated evidence)\n1  <-- Single leaf cert only; Sub-CA intermediate missing!',
          analysis: 'High-signal proof: Confirms ops uploaded `leaf.crt` alone instead of `fullchain.pem` (`leaf + Sub-CA`).'
        },
        {
          id: 'pkiint-probe-san',
          label: 'Check leaf certificate SAN and expiry dates',
          command: 'openssl x509 -in /etc/nginx/ssl/api.corp.example.pem -noout -dates -ext subjectAltName',
          signal: 'low',
          mttrDeltaMin: 7,
          simulatedEvidence: '# (Simulated evidence)\nDNS:api.corp.example valid until 2027-11-01.',
          analysis: 'Unhelpful probe (+7 min MTTR): Leaf cert dates and SAN are valid; chain completeness failed.'
        },
        {
          id: 'pkiint-probe-root',
          label: 'Re-push Enterprise Root CA onto Python containers',
          command: '# Rebuild Docker image with Root CA already present',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nContainers ALREADY have Corp-Root-CA installed—still returns code 21!',
          analysis: 'Unhelpful probe (+10 min MTTR): Root trust cannot bridge a missing Intermediate Sub-CA link!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'pkiint-hyp-1',
          label: 'Nginx serves only the leaf certificate (`depth=0`) without the **Issuing Sub-CA intermediate**, failing non-AIA stacks (`code 21`) while Chrome hides it via cache/AIA.',
          isCorrect: true,
          feedback: 'Verified: `grep -c BEGIN CERTIFICATE` returns `1` and `openssl s_client -CAfile root-only.pem` prints `Verify return code: 21`.'
        },
        {
          id: 'pkiint-hyp-2',
          label: 'Python containers do not trust the Enterprise Root CA.',
          isCorrect: false,
          feedback: 'Disproved: Testing specifically against `-CAfile corp-root-only.pem` still fails `code 21` (`missing depth=1 Sub-CA`).'
        },
        {
          id: 'pkiint-hyp-3',
          label: 'Nginx needs `Verify=False` or TLS 1.2 downgrade.',
          isCorrect: false,
          feedback: 'Disproved & insecure: protocol version is unrelated to missing certificate chain.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'pkiint-act-safe',
            label: 'Construct proper `fullchain.pem` (`leaf.pem` followed immediately by `Corp-Issuing-SubCA.pem`, excluding Root), validate `nginx -t` + `openssl s_client -CAfile root-only.pem` (`Verify return code: 0 (ok)`), and `systemctl reload nginx`.',
            isSafe: true,
            feedback: 'Correct fix: restores immediate `Verify return code: 0` compliance across Python, `curl`, iOS, and browsers alike.'
          },
          {
            id: 'pkiint-act-verify-false',
            label: 'Patch Python services with `requests.get(..., verify=False)`.',
            isSafe: false,
            feedback: 'Critical security vulnerability: disables all TLS authenticity validation and breaks iOS App Transport Security.'
          },
          {
            id: 'pkiint-act-push-subca',
            label: 'Push Issuing Sub-CA onto every external mobile device root store manually.',
            isSafe: false,
            feedback: 'Architecturally wrong: RFC 5246 requires servers to serve their intermediate chain cleanly.'
          }
        ],
        preconditions: [
          'Always place **Leaf first**, followed by **Intermediate Sub-CA** (`never reverse order, and omit Root CA`).'
        ],
        riskWarning: 'Verify both disk serial and live RAM serial (`openssl s_client`) match after reloading Nginx/F5.',
        fixCommands: 'cat api-leaf.pem corp-issuing-subca.pem > /etc/nginx/ssl/api.corp.example.fullchain.pem\nnginx -t && systemctl reload nginx\nopenssl s_client -connect api.corp.example:443 -CAfile corp-root-only.pem </dev/null | grep "Verify return code"',
        rollbackCommands: '# Restore previous archived fullchain.pem & reload nginx.'
      }
    }),

    // 47. Expired Offline Root CRL
    makeScenario({
      id: 'pki-offline-root-crl-nextupdate-expired',
      title: 'Expired Offline Root CA `NextUpdate` CRL Triggering Global `802.1X EAP-TLS` Outage',
      severity: 'P1 - Critical',
      vendorDomain: 'Enterprise AD CS Two-Tier PKI / Cisco ISE & ClearPass',
      stage1: {
        ticketSummary:
          'At 00:05 Monday morning, all wired & wireless **`802.1X EAP-TLS`** endpoints across 15 offices simultaneously fail authentication with `RADIUS Rejection: Revocation Status Offline`. Leaf certificates and the Issuing Sub-CA still have 3+ years of validity remaining.',
        reportedTopology:
          'Two-Tier PKI (`Offline Root CA` 6-month Root CRL -> `Online Issuing Sub-CA` 7-day CRL -> `http://pki.corp.example/pki/`) authenticating `EAP-TLS` against Cisco ISE / Aruba ClearPass (`Hard-Fail CRL Check` enabled).',
        initialConstraints:
          'Do not lower network security permanently or disable 802.1X; restore valid cryptographic chain trust cleanly.'
      },
      stage2Probes: [
        {
          id: 'pkicrl-probe-crl',
          label: 'Inspect `LastUpdate` and `NextUpdate` on BOTH Root CA CRL and Issuing Sub-CA CRL via HTTP CDP',
          command: 'curl -s http://pki.corp.example/pki/Corp-Root-CA.crl -o root.crl && openssl crl -inform DER -in root.crl -noout -lastupdate -nextupdate\ncurl -s http://pki.corp.example/pki/Corp-Issuing-SubCA.crl -o sub.crl && openssl crl -inform DER -in sub.crl -noout -lastupdate -nextupdate',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nCorp-Root-CA.crl         -> nextUpdate=Dec 18 00:00:00 2026 GMT  <-- EXPIRED 5 MINUTES AGO!\nCorp-Issuing-SubCA.crl   -> nextUpdate=Dec 25 00:00:00 2026 GMT  (Valid)',
          analysis:
            'High-signal root cause: The **Offline Root CA’s 6-month CRL (`Corp-Root-CA.crl`) just passed its `nextUpdate` timestamp**! Because NAC strict revocation checks every CA in the chain, an expired Root CRL marks the live `Issuing Sub-CA` untrusted (`Revocation Status Offline`)!'
        },
        {
          id: 'pkicrl-probe-ise',
          label: 'Inspect ISE / ClearPass RADIUS Live Log detailed failure reason & CRL download logs',
          command: '# Cisco ISE Operations -> RADIUS -> Live Logs (Failure Reason 12516 / CRL expired)',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nFailure Reason: 12516 EAP-TLS failed SSL/TLS handshake because Root CA CRL nextUpdate expired.',
          analysis: 'High-signal confirmation: Matches HTTP `Corp-Root-CA.crl` timestamp down to the minute.'
        },
        {
          id: 'pkicrl-probe-iis',
          label: 'Restart IIS web service hosting `pki.corp.example`',
          command: 'iisreset',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nIIS already answered HTTP 200—simply serving an expired Root CRL file.',
          analysis: 'Unhelpful probe (+8 min MTTR): Web delivery works; the cryptographic signature timestamp inside the file expired.'
        },
        {
          id: 'pkicrl-probe-reissue',
          label: 'Re-enroll a test workstation certificate from Issuing Sub-CA',
          command: 'certutil -pulse',
          signal: 'low',
          mttrDeltaMin: 11,
          simulatedEvidence: '# (Simulated evidence)\nFresh leaf certificate STILL fails 802.1X because its parent Sub-CA fails Root CRL check!',
          analysis: 'Unhelpful probe (+11 min MTTR): Leaf renewal cannot bypass an expired parent Root CRL.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'pkicrl-hyp-1',
          label: 'The **Offline Root CA’s CRL passed `nextUpdate`**, causing strict NAC (`Hard-Fail`) validators to treat the Issuing Sub-CA’s revocation status as offline/untrusted.',
          isCorrect: true,
          feedback: 'Verified: `openssl crl -noout -nextupdate` confirms `Corp-Root-CA.crl` expired at 00:00 while Sub-CA CRL and HTTP IIS stay up.'
        },
        {
          id: 'pkicrl-hyp-2',
          label: 'Online Issuing Sub-CA AD CS service crashed.',
          isCorrect: false,
          feedback: 'Disproved: Sub-CA CRL shows valid future `nextUpdate` and `certutil -pulse` still mints leaf certs.'
        },
        {
          id: 'pkicrl-hyp-3',
          label: 'Campus switch RADIUS shared secrets expired.',
          isCorrect: false,
          feedback: 'Disproved: ISE Live Logs show RADIUS requests arriving cleanly and aborting inside EAP-TLS chain check.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'pkicrl-act-safe',
            label: 'Power on the air-gapped **Offline Root CA**, run `certutil -crl` to sign a fresh Root CRL, publish the new `.crl` securely to `http://pki.corp.example/pki/`, verify `nextUpdate` + flush NAC/ISE CRL caches (`and configure 30-day advance CRL NextUpdate alerts!`).',
            isSafe: true,
            feedback: 'Correct recovery: restores 802.1X trust across the entire enterprise within minutes without sacrificing `Hard-Fail` revocation security.'
          },
          {
            id: 'pkicrl-act-online-root',
            label: 'Join Offline Root CA permanently to the network/AD domain.',
            isSafe: false,
            feedback: 'Destroys Two-Tier PKI security boundary completely.'
          },
          {
            id: 'pkicrl-act-mab',
            label: 'Switch all corporate 802.1X ports globally to unauthenticated MAB.',
            isSafe: false,
            feedback: 'Severe NAC bypass allowing rogue MAC spoofing everywhere.'
          }
        ],
        preconditions: [
          'Verify accurate NTP/UTC clock on the Offline Root CA before running `certutil -crl` (`wrong BIOS clock produces backdated invalid CRL!`).'
        ],
        riskWarning: 'Always monitor **ALL CRL `NextUpdate` dates (Root AND Sub-CA)** in Prometheus/SIEM with `< 30-day` alerts—not just certificate `NotAfter` dates!',
        fixCommands: '# On Air-Gapped Root CA (verify clock first!):\nw32tm /query /status\ncertutil -crl\n# After copying Corp-Root-CA.crl to HTTP CDP server verify:\ncurl -s http://pki.corp.example/pki/Corp-Root-CA.crl | openssl crl -inform DER -noout -nextupdate',
        rollbackCommands: '# Keep archived prior CRL backed up before overwriting CDP HTTP folder.'
      }
    }),

    // 48. E2E AWS TGW Missing Appliance Mode
    makeScenario({
      id: 'e2e-aws-tgw-missing-appliance-mode',
      title: 'Scenario A Fault: AWS TGW Inspection VPC Missing `Appliance Mode` Causing 50% AZ Drop',
      severity: 'P1 - Critical',
      vendorDomain: 'AWS Transit Gateway / GWLB / Hybrid NGFW',
      stage1: {
        ticketSummary:
          'Following centralization of east-west & hybrid inspection through an AWS **Inspection VPC (GWLB + Dual-AZ PAN-OS)**, branch users connecting to EKS ALB report **~50% of requests freeze/timeout randomly**, while single-AZ EC2 test hosts work 100%.',
        reportedTopology:
          'Branch -> Direct Connect (`DXGW` in TGW) -> `Spoke TGW RT` -> **Inspection VPC (`AZ-a` & `AZ-b` firewalls)** -> App VPC (`ALB/EKS` across `AZ-a` and `AZ-b`).',
        initialConstraints:
          'Must keep multi-AZ Inspection VPC active for HA (`cannot force everything permanently into 1 AZ`).'
      },
      stage2Probes: [
        {
          id: 'tgwam-probe-cli',
          label: 'Inspect AWS TGW VPC Attachment options on Inspection VPC (`ApplianceModeSupport`)',
          command: 'aws ec2 describe-transit-gateway-vpc-attachments --filters Name=vpc-id,Values=vpc-0inspect123 --query "TransitGatewayVpcAttachments[].Options"',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\n[\n  {\n    "DnsSupport": "enable",\n    "ApplianceModeSupport": "disable"   <-- DEFAULT OFF!\n  }\n]',
          analysis:
            'High-signal root cause: With **`ApplianceModeSupport: "disable"`**, TGW keeps traffic in the *local* AZ wherever possible! A flow from Branch (`DX AZ-a` -> `FW AZ-a`) hitting a Pod/ALB in `AZ-b` returns from `AZ-b` through `FW AZ-b`—which has NO session state and silently drops return packets!'
        },
        {
          id: 'tgwam-probe-fw',
          label: 'Compare PAN-OS `show session all` counters on `NGFW-AZ-a` vs `NGFW-AZ-b`',
          command: 'show session all filter destination 10.120.2.50\nshow counter global filter delta yes | match flow_tcp_non_syn',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nNGFW-AZ-a: session active, c2s bytes rising, s2c bytes = 0!\nNGFW-AZ-b: counter `flow_tcp_non_syn_drop` climbing rapidly on SYN-ACKs from AZ-b!',
          analysis: 'High-signal confirmation: Textbook asymmetric firewall split (`SYN` hit `AZ-a`, `SYN-ACK` hit `AZ-b` -> `non_syn_drop`).'
        },
        {
          id: 'tgwam-probe-dx',
          label: 'Check Direct Connect BGP MED and prefix counts',
          command: 'show ip bgp summary',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nDirect Connect BGP stable; symmetric prefixes received.',
          analysis: 'Unhelpful probe (+8 min MTTR): Asymmetry sits strictly inside AWS TGW cross-AZ routing, not DX BGP.'
        },
        {
          id: 'tgwam-probe-sg',
          label: 'Check EKS Pod Security Groups',
          command: 'aws ec2 describe-security-groups --group-ids sg-0eksapp',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nSecurity groups permit ALB ENIs cleanly (`SYN-ACK` left AZ-b!).',
          analysis: 'Unhelpful probe (+10 min MTTR): `NGFW-AZ-b` counter already showed `SYN-ACK` arrived from AZ-b!'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'tgwam-hyp-1',
          label: 'Inspection VPC’s TGW attachment lacked **`ApplianceModeSupport=enable`**, causing cross-AZ return flows (`AZ-b -> DX AZ-a`) to hit `NGFW-AZ-b` instead of stateful `NGFW-AZ-a`.',
          isCorrect: true,
          feedback: 'Verified: `describe-transit-gateway-vpc-attachments` reports `ApplianceModeSupport: "disable"` and `NGFW-AZ-b` logs `flow_tcp_non_syn_drop`.'
        },
        {
          id: 'tgwam-hyp-2',
          label: 'TGW Spoke Route Table bypassed Inspection VPC completely.',
          isCorrect: false,
          feedback: 'Disproved: Both `NGFW-AZ-a` (`SYN`) and `NGFW-AZ-b` (`SYN-ACK`) observed traffic.'
        },
        {
          id: 'tgwam-hyp-3',
          label: 'Branch SD-WAN MSS clamping broke TLS.',
          isCorrect: false,
          feedback: 'Disproved: Single-AZ tests work 100%, while cross-AZ connections fail even before data phase (`SYN-ACK non_syn_drop`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'tgwam-act-safe',
            label: 'Run `aws ec2 modify-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0abc --options ApplianceModeSupport=enable`, confirm `Available` state, and verify `c2s/s2c` symmetry on `NGFW-AZ-a` and `0` `non_syn_drop`.',
            isSafe: true,
            feedback: 'Correct zero-rearchitecture fix: TGW now hashes each 5-tuple deterministically to the same inspection AZ in both directions!'
          },
          {
            id: 'tgwam-act-session-sync',
            label: 'Try enabling PAN-OS HA Active/Active across separate AWS AZs over GWLB.',
            isSafe: false,
            feedback: 'Unsupported & unnecessary complexity: GWLB scales statelessly per flow across independent NGFWs—TGW `Appliance Mode` is AWS’s required fix.'
          },
          {
            id: 'tgwam-act-1az',
            label: 'Delete `NGFW-AZ-b` completely and route everything into `AZ-a`.',
            isSafe: false,
            feedback: 'Destroys Multi-AZ high availability.'
          }
        ],
        preconditions: [
          'Modifying `ApplianceModeSupport` rebalances existing cross-AZ inspection hashes (`execute during maintenance/confirm GWLB health`).'
        ],
        riskWarning: 'Always enforce `ApplianceModeSupport=enable` inside Terraform modules for every AWS TGW Inspection VPC attachment.',
        fixCommands: 'aws ec2 modify-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0abc --options ApplianceModeSupport=enable\naws ec2 describe-transit-gateway-vpc-attachments --transit-gateway-attachment-ids tgw-attach-0abc --query "TransitGatewayVpcAttachments[].Options"',
        rollbackCommands: 'aws ec2 modify-transit-gateway-vpc-attachment --transit-gateway-attachment-id tgw-attach-0abc --options ApplianceModeSupport=disable'
      }
    }),

    // 49. E2E F5 One-Arm Missing SNAT
    makeScenario({
      id: 'e2e-f5-onearm-missing-snat-triangle',
      title: 'Scenario C Fault: F5 One-Arm Virtual Server Missing `SNAT AutoMap` Causing Asymmetric SYN-ACK Drop',
      severity: 'P1 - Critical',
      vendorDomain: 'F5 BIG-IP LTM / Scenario C Campus->CheckPoint Topology',
      stage1: {
        ticketSummary:
          'After deploying a new one-arm F5 LTM Virtual Server `vs_hr_443` (`10.30.10.110`) for HR web servers (`10.30.20.31/24`), F5 marks pool health checks `Green`, yet 100% of campus users (`10.120.0.45`) time out connecting!',
        reportedTopology:
          'Campus PC (`10.120.0.45`) -> Core Router -> One-Arm F5 (`10.30.10.110` VIP / `10.30.20.5` Self-IP) -> Pool `10.30.20.31` (Default Gateway = Core Router `10.30.20.1`, NOT F5!).',
        initialConstraints:
          'Cannot change the HR servers’ default gateway (`shared VLAN 3020 hosts direct management apps`). Preserve real user IP telemetry in web logs.'
      },
      stage2Probes: [
        {
          id: 'f5snat-probe-tcpdump',
          label: 'Run `tcpdump -ni 0.0:nnnp` on F5 comparing clientside VIP vs serverside pool leg',
          command: 'tcpdump -s 0 -ni 0.0:nnnp host 10.30.10.110 or host 10.30.20.31 -c 20',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nIN  (clientside): 10.120.0.45.54112 -> 10.30.10.110.443 [SYN]\nOUT (serverside): 10.120.0.45.54112 -> 10.30.20.31.8443 [SYN]  <-- ORIGINAL SOURCE IP PRESERVED!\n(ZERO SYN-ACK ever returns to F5; server sent SYN-ACK directly to Core Router 10.30.20.1 -> 10.120.0.45, dropped as unexpected packet!)',
          analysis:
            'High-signal hit: Virtual Server has **`SNAT = None`**! Because F5 sent `SYN` with source `10.120.0.45`, the backend server (`gw = 10.30.20.1`) sent its `SYN-ACK` straight back to the Core Router (`sourced from 10.30.20.31`) bypassing F5—and the campus PC dropped a `SYN-ACK` from `.31` when it asked `.110` (`Triangle Route Asymmetry`)!'
        },
        {
          id: 'f5snat-probe-vs',
          label: 'Inspect `source-address-translation` and HTTP `insert-xforwarded-for` on `vs_hr_443`',
          command: 'tmsh list ltm virtual vs_hr_443 source-address-translation profiles',
          signal: 'high',
          mttrDeltaMin: 3,
          simulatedEvidence:
            '# (Simulated evidence)\nsource-address-translation { none }\nprofiles { http {} ... } (XFF disabled)',
          analysis: 'High-signal proof: Confirms `SNAT None` + missing `XFF` header insertion.'
        },
        {
          id: 'f5snat-probe-mon',
          label: 'Inspect pool health monitor traffic',
          command: 'tmsh show ltm pool pool_hr_8443 members',
          signal: 'low',
          mttrDeltaMin: 8,
          simulatedEvidence: '# (Simulated evidence)\nMonitors use F5 Self-IP `10.30.20.5` -> server replies directly on same VLAN -> Green!',
          analysis: 'Unhelpful probe (+8 min MTTR): Health monitors worked precisely because they already used F5’s local Self-IP on VLAN 3020!'
        },
        {
          id: 'f5snat-probe-fw',
          label: 'Inspect Check Point / Core ACLs for `10.120.0.45 -> 10.30.10.110`',
          command: '# Check core firewall logs',
          signal: 'low',
          mttrDeltaMin: 10,
          simulatedEvidence: '# (Simulated evidence)\nInitial SYN to VIP permitted cleanly.',
          analysis: 'Unhelpful probe (+10 min MTTR): Client SYN already arrived at F5.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'f5snat-hyp-1',
          label: 'One-arm F5 VS lacks **`SNAT AutoMap`** (or SNAT Pool), causing backend `10.30.20.31` to return `SYN-ACK` straight to Core Router `10.30.20.1` instead of F5 (**Asymmetric Triangle Drop**).',
          isCorrect: true,
          feedback: 'Verified: `0.0:nnnp` captures outbound `10.120.0.45 -> 10.30.20.31` with zero return `SYN-ACK`, and `tmsh` confirms `source-address-translation { none }`.'
        },
        {
          id: 'f5snat-hyp-2',
          label: 'Pool members are down on port 8443.',
          isCorrect: false,
          feedback: 'Disproved: Health monitors (`from Self-IP`) pass 100%.'
        },
        {
          id: 'f5snat-hyp-3',
          label: 'ClientSSL profile cipher suite failed.',
          isCorrect: false,
          feedback: 'Disproved: Failure happens on TCP 3-way handshake before TLS begins (`wait on pool SYN-ACK`).'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'f5snat-act-safe',
            label: 'Enable **`SNAT AutoMap`** (or a dedicated SNAT Pool if `> 64k` concurrent connections per port) AND enable **`insert-xforwarded-for enabled`** in the HTTP profile so HR web logs still capture real client IP `10.120.0.45`.',
            isSafe: true,
            feedback: 'Correct fix: enforces symmetric serverside return via F5 immediately while preserving user IP visibility via `X-Forwarded-For`.'
          },
          {
            id: 'f5snat-act-gw',
            label: 'Change default gateway on HR server VLAN 3020 across the datacenter mid-day.',
            isSafe: false,
            feedback: 'Violates constraint & breaks parallel direct-management apps on shared VLAN.'
          },
          {
            id: 'f5snat-act-npath',
            label: 'Switch to DSR/nPath routing without configuring VIP loopback on backend hosts.',
            isSafe: false,
            feedback: 'Breaks TLS termination AND still drops packets unless backends own VIP loopbacks.'
          }
        ],
        preconditions: [
          'Verify whether HR server OS/Nginx trusts F5 Self-IPs for `X-Forwarded-For` (`real_ip_from`).',
          'For Virtual Servers exceeding ~50,000 concurrent connections to a single pool member port, allocate a multi-IP **SNAT Pool** rather than single-IP AutoMap.'
        ],
        riskWarning: 'Only disable SNAT (`SNAT None`) in inline two-arm designs where BIG-IP itself serves as the pool servers’ default gateway.',
        fixCommands: 'tmsh modify ltm virtual vs_hr_443 source-address-translation { type automap }\ntmsh modify ltm profile http http_hr_xff insert-xforwarded-for enabled\ntmsh save sys config',
        rollbackCommands: 'tmsh modify ltm virtual vs_hr_443 source-address-translation { type none }'
      }
    }),

    // 50. E2E K8s Cilium + EVPN rp_filter & ETP
    makeScenario({
      id: 'e2e-k8s-cilium-local-etp-rpfilter',
      title: 'Scenario D Fault: Cilium BGP + EVPN-VXLAN Cross-Rack Drop from `rp_filter=1` & Missing `ETP: Local`',
      severity: 'P1 - Critical',
      vendorDomain: 'Kubernetes Cilium eBPF / Arista EVPN-VXLAN Fabric',
      stage1: {
        ticketSummary:
          'On a bare-metal Kubernetes cluster spanning Rack 1 and Rack 2 behind Arista EVPN-VXLAN ToR leaves (`Scenario D`), Pods on Rack 2 cannot reach Pods in Rack 1 (`inter-rack PodCIDR drops`), and external Gateway API logs show every caller’s source IP overwritten with worker node IPs!',
        reportedTopology:
          'Border Leaf (`NGFW`) -> EVPN Spine (`Type 5`) -> `ToR-Leaf-1` (`Rack 1`, `10.244.1.0/24`) & `ToR-Leaf-2` (`Rack 2`, `10.244.2.0/24`) running Cilium 1.17 native-routing + BGP Control Plane (`cilium.io/v2`).',
        initialConstraints:
          'Do not switch Cilium to VXLAN overlay encapsulation if native routing can be fixed cleanly, and keep strict multi-tenant EVPN VRF isolation intact.'
      },
      stage2Probes: [
        {
          id: 'cil-probe-sys',
          label: 'Inspect `cilium bgp routes`, `hubble observe --verdict DROPPED`, worker `rp_filter` & Service `externalTrafficPolicy`',
          command: 'sysctl net.ipv4.conf.all.rp_filter net.ipv4.conf.default.rp_filter\nkubectl get svc payments-gw -o jsonpath="{.spec.externalTrafficPolicy}"\nhubble observe --verdict DROPPED -c 10',
          signal: 'high',
          mttrDeltaMin: 2,
          simulatedEvidence:
            '# (Simulated evidence)\nnet.ipv4.conf.all.rp_filter = 1   <-- STRICT RPF ENABLED ON OS!\nexternalTrafficPolicy: Cluster     <-- SNATs client IP across nodes!\nhubble / kernel dmesg: martian / RPF drops on inter-rack Pod traffic returning via asymmetric bond/ToR!',
          analysis:
            'High-signal dual discovery: (1) Linux **`rp_filter = 1`** (strict) dropped valid asymmetric native-routing / Cilium eBPF inter-rack packets, AND (2) **`externalTrafficPolicy: Cluster`** forced ToR ECMP hits onto empty nodes that SNATted the client IP before forwarding across nodes!'
        },
        {
          id: 'cil-probe-evpn',
          label: 'Verify ToR Leaf `CORP_K8S` VRF BGP EVPN Type-5 routes across Rack 1 & Rack 2',
          command: 'show bgp vrf CORP_K8S 10.244.1.0/24\nshow bgp vrf CORP_K8S 10.240.80.10/32',
          signal: 'high',
          mttrDeltaMin: 4,
          simulatedEvidence:
            '# (Simulated evidence)\n10.244.1.0/24 present in ToR-2 VRF via EVPN Type-5.\n10.240.80.10/32 announced by ALL 8 worker nodes instead of just the 2 hosting Pods!',
          analysis: 'High-signal confirmation: Confirms underlay ToR EVPN routing IS intact (and proves why changing Cilium GoBGP ASN is pointless!).'
        },
        {
          id: 'cil-probe-asn',
          label: 'Inspect whether Rack 1 and Rack 2 worker nodes share the same Cilium GoBGP local ASN (`65150`)',
          command: 'kubectl get ciliumbgpclusterconfig -o yaml | grep localASN',
          signal: 'low',
          mttrDeltaMin: 9,
          simulatedEvidence: '# (Simulated evidence)\nBoth racks advertise outbound to ToR leaves cleanly (`EVPN Type-5 already imported routes on ToRs`).',
          analysis: 'Trap avoided (+9 min MTTR): Remember Cilium BGP Control Plane NEVER programs inbound routes into Linux FIB anyway—changing per-rack localASN does NOT solve Linux `rp_filter` drops!'
        },
        {
          id: 'cil-probe-iptables',
          label: 'Inspect `iptables -t nat -L KUBE-SERVICES`',
          command: 'iptables -t nat -L KUBE-SERVICES',
          signal: 'low',
          mttrDeltaMin: 11,
          simulatedEvidence: '# (Simulated evidence)\nEmpty — Cilium eBPF replaced kube-proxy completely (`bpf_sock`).',
          analysis: 'Unhelpful probe (+11 min MTTR): `kube-proxy` is bypassed in Cilium eBPF mode.'
        }
      ],
      stage3Hypotheses: [
        {
          id: 'cil-hyp-1',
          label: 'Worker Linux **`rp_filter = 1`** dropped inter-rack eBPF/native-routed packets, while Service **`externalTrafficPolicy: Cluster`** masked client IPs via cross-node SNAT.',
          isCorrect: true,
          feedback: 'Verified: `sysctl` confirms `rp_filter = 1`, `ToR-2` already holds `10.244.1.0/24` via EVPN, and Service `Cluster` policy confirms forced SNAT.'
        },
        {
          id: 'cil-hyp-2',
          label: 'Identical Cilium `localASN` prevented worker nodes from installing Rack 1 routes in Linux kernel FIB.',
          isCorrect: false,
          feedback: 'Disproved by architecture: Cilium BGP Control Plane is strictly outbound-only (`never writes Linux FIB`). Worker reachability relies on ToR default gateway + EVPN Spine.'
        },
        {
          id: 'cil-hyp-3',
          label: '`kube-proxy` iptables MASQUERADE dropped packets.',
          isCorrect: false,
          feedback: 'Disproved: Cilium eBPF Socket-LB replaces `kube-proxy` completely.'
        }
      ],
      stage4Remediation: {
        actions: [
          {
            id: 'cil-act-safe',
            label: 'Set worker OS sysctl **`net.ipv4.conf.*.rp_filter=2`** (`loose` / Cilium-compatible across interfaces), set Service **`externalTrafficPolicy: Local`** (so only nodes with Ready Pods announce `/32` VIPs when no upstream SNAT hides caller IPs), add `preStop` drain delay covering ToR BGP `WITHDRAW` convergence, and verify `hubble observe` shows zero drops.',
            isSafe: true,
            feedback: 'Correct fix: restores asymmetric/eBPF native routing across racks and avoids cross-node K8s SNAT (provided upstream firewalls do not SNAT first and Pod `preStop` outlasts ToR BGP withdrawal convergence).'
          },
          {
            id: 'cil-act-change-asn',
            label: 'Change Rack-1 vs Rack-2 `CiliumBGPClusterConfig` `localASN` expecting GoBGP to install Linux routes.',
            isSafe: false,
            feedback: 'Technical misconception: Cilium GoBGP never installs kernel routes and changing ASN cannot cure `rp_filter=1` drops or Service `Cluster` SNAT.'
          },
          {
            id: 'cil-act-hostnetwork',
            label: 'Convert all app Pods to `hostNetwork: true`.',
            isSafe: false,
            feedback: 'Breaks Pod network isolation, port allocation, and NetworkPolicy enforcement.'
          }
        ],
        preconditions: [
          'Persist `net.ipv4.conf.*.rp_filter = 2` inside node sysctl DaemonSet / `/etc/sysctl.d/99-cilium.conf` so reboots never revert to strict `1`.',
          'Confirm ToR Leaf `maximum-paths` ECMP supports all hosting worker nodes when using `ETP: Local`.'
        ],
        riskWarning: 'When switching a LoadBalancer Service to `externalTrafficPolicy: Local`, ensure at least 2 Pods sit across redundant racks/nodes so a single Pod restart does not withdraw `/32` VIP completely.',
        fixCommands: 'sysctl -w net.ipv4.conf.all.rp_filter=2 net.ipv4.conf.default.rp_filter=2\nkubectl patch svc payments-gw -p \'{"spec":{"externalTrafficPolicy":"Local"}}\'\n# Verify on ToR Leaf & Hubble:\ncilium bgp routes advertised ipv4 unicast\nhubble observe --to-ip 10.244.1.15 -c 10',
        rollbackCommands: 'kubectl patch svc payments-gw -p \'{"spec":{"externalTrafficPolicy":"Cluster"}}\''
      }
    })
  ];

  scenarios.push(...extraBatch4);

  // +8 Principal Interview Panels (Total 39 panels, each referencing 4 verified Batch 4 topics)
  window.INTERVIEW_PANELS = window.INTERVIEW_PANELS || [];
  const extraPanels = [
    {
      id: 'f5-adc-tmm-as3',
      title: 'Principal · F5 BIG-IP TMM, CMP, AS3 & Packet Forensics',
      brief:
        'An 8-core BIG-IP hits 99% on `tmm0` with an iRule, a new gRPC Virtual Server returns HTTP/1.1 errors, and an ECV HTTPS monitor marks all healthy backends Down. Give a structured 1-minute leadership plan without blindly failing over.',
      answer:
        'Separate TMM/CMP software demotion (`$::` global vars -> `table`/`static::`), L7 HTTP/2 ALPN serverside termination, and `bigd` RFC 7230 `Host:` monitor defects cleanly. Never reboot `tmm` or force HA failover onto an identically misconfigured Standby; capture `0.0:nnnp` + `f5ethtrailer`, fix declarations in AS3 GitOps, and keep UCS snapshots ready for deterministic rollback.',
      topics: 'svc-f5-tmm-cmp-architecture svc-f5-http2-grpc-tcp-profiles svc-f5-ltm-persistence-monitors-deep svc-f5-tcpdump-f5ethtrailer-upgrades'.split(' ')
    },
    {
      id: 'checkpoint-r82-securexl-nat',
      title: 'Principal · Check Point R82 SecureXL, CoreXL & NAT Operations',
      brief:
        'After a midnight SmartConsole policy push, gateway CPU pegs at 100% (`fwk`), one Manual Static NAT VIP stops answering from the internet, and a new IPsec partner fails Phase 2. Lay out your triage order.',
      answer:
        'Run `fwaccel stats -s/-p` to separate SecureXL `F2F` demotion (Time objects / unordered cleanup rules) from Gaia Proxy ARP omissions (`local.arp` missing for Manual NAT, verified by `tcpdump` ARP Who-Has) and VPN `TS_UNACCEPTABLE` supernetting mismatches (`vpnd.elg`). Remember Check Point evaluates Security Policy strictly Pre-NAT before address translation.',
      topics: 'svc-cp-packet-flow-securexl svc-cp-corexl-snd-sizing svc-cp-nat-order-proxyarp svc-cp-ipsec-vpn-communities'.split(' ')
    },
    {
      id: 'sse-zscaler-netskope-migration',
      title: 'Principal · SSE Architecture: Zscaler vs Netskope ZTNA & SSL',
      brief:
        'Your enterprise is moving 5,000 remote engineers from split-tunnel VPN to Zero-Trust SSE (`ZCC Tunnel 2.0`/`NSClient` + Private Access), yet Chrome DoH breaks internal apps and Python CLI throws TLS errors. Defend your rollout recovery plan.',
      answer:
        'Separate DNS interception from SSL proxy trust and L3/L4 steering overlaps: disable browser DoH (`use-application-dns.net NXDOMAIN`) so ZPA `100.64.x.y` / Local Domain Fallback fires, exclude third-party VPN headends from `Tunnel 2.0` / CFW while keeping `100.64` `DIRECT`, inject Proxy Sub-CA bundles into `certifi`/`NODE_EXTRA_CA_CERTS`, and verify internal DNS + firewall permits directly from DC App Connectors/Publishers.',
      topics: 'svc-zscaler-zcc-tunnel-modes svc-zscaler-zia-ssl-bypass-nss svc-netskope-casb-instance-detection-headers svc-netskope-npa-publisher-ztna-comparison'.split(' ')
    },
    {
      id: 'ddi-infoblox-bluecat-cutover',
      title: 'Principal · Enterprise DDI Migration (Infoblox / BlueCat / AD)',
      brief:
        'A campus DDI cutover just caused 3-minute Windows login stalls, `ASW-04` phones lack DHCP leases, and large `TCP/53` queries reset over the new Anycast VIP. Prioritize fixes without abandoning Anycast DDI.',
      answer:
        'Triage three independent dependencies cleanly: (1) restore AD `_msdcs` sub-zone delegation/forwarding to Domain Controllers for `nltest`/SRV, (2) resolve Catalyst `ip dhcp snooping` Option 82 `giaddr 0.0.0.0` relay drops, and (3) change core router ECMP from `per-packet` to **`L3+L4`** flow hashing so `TCP/53` sessions stay pinned per Anycast DDI node.',
      topics: 'svc-infoblox-dns-anycast-bgp-views svc-infoblox-dhcp-failover-option82-ipam svc-bluecat-bam-bdds-xha-architecture svc-ddi-infoblox-bluecat-ad-migration'.split(' ')
    },
    {
      id: 'edge-cdn-cloudflare-akamai',
      title: 'Principal · Edge Security & CDN (Cloudflare & Akamai WAF/GTM)',
      brief:
        'Onboarding a high-volume storefront onto Edge CDN just triggered `ERR_TOO_MANY_REDIRECTS` and an origin CPU spike during a marketing email blast (`?utm_source=`), while an automated Terraform WAF apply dropped legacy rules. Detail immediate recovery.',
      answer:
        'Move SSL mode cleanly from `Flexible` to **`Full (Strict)`** (plus Authenticated Origin Pulls mTLS after confirming origin cert SAN), configure **Cache ID / Cache Key stripping** for `utm_*`/`fbclid` tested on Staging with `Pragma: akamai-x-get-cache-key`, restore overwritten WAF rules from revision history + `cf-terraforming` import, and front dynamic multi-DC origins via CDN -> GTM chaining.',
      topics: 'svc-cf-ssl-strict-authenticated-origin-pulls svc-cf-waf-gateway-terraform-gitops svc-akamai-property-manager-caching-origin-shield svc-akamai-gtm-edge-dns-failover'.split(' ')
    },
    {
      id: 'pki-two-tier-47day-ir',
      title: 'Principal · Enterprise PKI Lifecycle, 802.1X EAP-TLS & IR',
      brief:
        'All corporate `802.1X EAP-TLS` auth just failed Monday morning despite valid leaf certs, Python webhooks break with `code 21`, and CA/Browser 47-day TLS lifespans are approaching. Present immediate triage and long-term CLM architecture.',
      answer:
        'Boot the Offline Root CA (verified UTC clock) to resign and publish a fresh **Root CRL** onto plain `http://` CDP servers (`NextUpdate` monitoring `<30d`!), bind the omitted Intermediate Sub-CA into `fullchain.pem` (`Verify return code: 0` via `-CAfile root-only.pem`), adapt `KB5014754` SID SANs + `<=397d` RADIUS certs for Apple/ISE/ClearPass, and automate renewals via ACME (`DNS-01` delegated CNAMEs) / EST with `<33%` proportional expiry alerts.',
      topics: 'svc-pki-two-tier-offline-root-subca svc-pki-x509-chain-san-eku-openssl svc-pki-crl-ocsp-stapling-deprecation svc-pki-short-lived-47day-governance'.split(' ')
    },
    {
      id: 'e2e-hybrid-cloud-packet-flow',
      title: 'Architect · End-to-End Hybrid Packet Flow (Branch -> AWS -> SSE)',
      brief:
        'Walk an executive panel through two outages simultaneously: 50% timeouts between a European branch SD-WAN site and multi-AZ AWS EKS ALB, and `NXDOMAIN`/source-IP confusion on remote ZPA/WARP users.',
      answer:
        'Map every L2/L3/NAT/TLS transformation hop-by-hop: in AWS hybrid Inspection VPCs, enable **`ApplianceModeSupport=enable`** on TGW attachments (`prevents AZ-b SYN-ACK hitting NGFW-B`) alongside `1360B` IPsec MSS clamping; on remote SSE/ZTNA, trace synthetic `100.64.x.y` client stubs vs outbound App Connector / `cloudflared` (`10.20.1.50` LAN source IP), disabling browser DoH so private names resolve cleanly.',
      topics: 'svc-e2e-flow-branch-sdwan-ngfw-aws-k8s svc-e2e-flow-remote-sse-zia-zpa-datacenter svc-cf-magic-wan-gre-ipsec-mss svc-netskope-newedge-steering-gre-ipsec'.split(' ')
    },
    {
      id: 'e2e-campus-dc-k8s-fabric',
      title: 'Architect · Full-Stack Campus-to-K8s EVPN Packet Architecture',
      brief:
        'Compare how traffic from an 802.1X campus user reaches legacy apps behind F5 + Check Point vs bare-metal Kubernetes Ingress running Cilium eBPF BGP on Arista EVPN-VXLAN ToR leaves.',
      answer:
        'Contrast L7 split-TCP termination (`F5 SNAT AutoMap + Check Point Pre-NAT SecureXL`) against eBPF `Socket-LB` (`externalTrafficPolicy: Local` avoiding cross-node SNAT + preserving client IP via `/32` BGP ECMP). Emphasize that Cilium BGP Control Plane is **outbound-only** (`ToR EVPN Type-5 + worker rp_filter=2 handle inter-rack Pod reachability`), while core switches require `L3+L4` ECMP for Anycast `TCP/53`.',
      topics: 'svc-e2e-flow-campus-ise-infoblox-f5-checkpoint svc-e2e-flow-k8s-cilium-bgp-evpn-ngfw-core svc-f5-as3-do-declarative-cicd svc-pki-tls-proxy-subca-pinning-rotation'.split(' ')
    }
  ];

  window.INTERVIEW_PANELS.push(...extraPanels);
})();
