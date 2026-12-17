// Phase 3 Deep Palo Alto Networks Topics (PAN-OS 11.2/12.1, Strata Cloud Manager, Prisma Access, Expedition)
(() => {
  const pan = window.LEARNING_HUB?.vendors?.find(v => v.id === 'palo-alto');
  if (!pan) return;

  const ensureSubcategory = (catId, subDef) => {
    const cat = pan.categories.find(c => c.id === catId);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (catId, subDef, topic) => {
    const sub = ensureSubcategory(catId, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
    }
  };

  // ---------------------------------------------------------------------------
  // 1. Strata Cloud Manager & Prisma Access SASE Operations
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-security-architecture',
    {
      id: 'scm-prisma-sase',
      name: 'Strata Cloud Manager & Prisma Access SASE Operations',
      summary: 'Unified NGFW and Prisma Access SASE operations in Strata Cloud Manager (SCM): hierarchy inheritance, Service Connections, Mobile Users, and Commit/Push.'
    },
    {
      id: 'pan-scm-prisma-access',
      title: 'Strata Cloud Manager & Prisma Access SASE Operations',
      level: 'Principal',
      studyTime: '3 hrs',
      tags: ['Strata Cloud Manager', 'Prisma Access', 'SASE', 'Service Connection', 'Remote Networks', 'PAN-OS 11.2/12.1'],
      overview: 'Strata Cloud Manager (SCM) unifies management for hardware/VM-Series NGFWs and Prisma Access SASE (Mobile Users, Remote Networks, and Service Connections) under a single cloud-native control plane. Senior architects must master SCM folder/snippet inheritance, BGP routing across Service Connections vs Remote Networks, and safe Commit & Push blast-radius control.',
      keyConcepts: [
        {
          term: 'SCM Hierarchy: Folders, Snippets & Variables',
          detail: 'Replaces Panorama Device Groups/Templates with hierarchical Folders (e.g., Global -> Prisma Access -> Mobile Users) and reusable Snippets, parameterized by Device/Folder Variables for zero-duplication policy scale.'
        },
        {
          term: 'Prisma Access Mobile Users (GP & Explicit Proxy)',
          detail: 'Cloud-delivered Security Processing Nodes (SPNs) across global compute locations providing GlobalProtect VPN and SWG Explicit Proxy with Cloud Identity Engine (CIE) User-ID.'
        },
        {
          term: 'Remote Networks (RN) vs Service Connections (SC)',
          detail: 'Remote Networks terminate branch IPsec tunnels into Prisma Access for internet/SaaS/east-west inspection (licensed by aggregate bandwidth), whereas Service Connections link corporate Data Centers/HQ for internal app access and BGP transit.'
        },
        {
          term: 'Autonomous Digital Experience Management (ADEM)',
          detail: 'Synthetically probes endpoint -> Wi-Fi -> ISP -> Prisma Access SPN -> SaaS application segments to isolate whether user slowness is local LAN, ISP, or SASE cloud.'
        },
        {
          term: 'Commit vs Push & Config Scope',
          detail: 'In SCM, `Commit` validates and saves candidate config to the SCM cloud repository; `Push` deploys committed changes to targeted Folders/Devices (NGFWs and/or Prisma Access compute).'
        }
      ],
      architectureDetails: [
        'Service Connections (SC) use IPsec + eBGP (with BFD optional) to exchange corporate RFC 1918 routes between HQ/DC firewalls and Prisma Access. By default, Service Connections do not pass branch-to-branch traffic unless "Enable Traffic Steering / Inter-Remote-Network" and proper BGP AS-path/summarization rules are configured.',
        'Prisma Access Mobile Users are assigned IPs from a dedicated `/16` or `/15` Infrastructure IP Pool split automatically across regional SPNs; never overlap the Mobile User IP pool with on-prem RFC 1918 subnets or Remote Network prefixes.',
        'When migrating from Panorama-managed Prisma Access to Strata Cloud Manager (SCM), Panorama becomes read-only for Prisma Access config; mixing local NGFW overrides with SCM Folder variables causes config drift.',
        'Precondition & Risk Warning: Pushing a flawed BGP export/summarization or Security Policy change to the top-level `All` or `Prisma Access` Folder affects every Mobile User and Remote Network globally in a single push. Always test changes in a dedicated `Canary / Pilot` Folder or Snippet first.',
        'Deterministic Rollback: Use SCM Configuration Snapshots (`Manage > Configuration > Snapshots`) to revert to the last known-good Commit ID, then execute a targeted `Push` to the impacted Folder/Scope.'
      ],
      cliConfigs: [
        {
          title: 'On-Premises NGFW IPsec + BGP Peering to Prisma Access Service Connection',
          platform: 'PAN-OS 11.2 / 12.1 (HQ Peer Firewall)',
          code: `# Configure Tunnel Interface & BGP Peer toward Prisma Access Service Connection
configure
set network interface tunnel units tunnel.50 ip 169.254.50.2/30
set network interface tunnel units tunnel.50 mtu 1420
set network virtual-router VR_CORP interface tunnel.50
set network virtual-router VR_CORP protocol bgp peer-group PG_PRISMA type ebgp
set network virtual-router VR_CORP protocol bgp peer-group PG_PRISMA peer SC_PRIMARY peer-as 65500
set network virtual-router VR_CORP protocol bgp peer-group PG_PRISMA peer SC_PRIMARY local-address interface tunnel.50 ip 169.254.50.2/30
set network virtual-router VR_CORP protocol bgp peer-group PG_PRISMA peer SC_PRIMARY peer-address ip 169.254.50.1
commit`
        },
        {
          title: 'HQ Firewall Verification for Prisma Access Tunnel & BGP Routes',
          platform: 'PAN-OS Operational CLI',
          code: `show vpn ike-sa gateway GW_PRISMA_SC
show vpn ipsec-sa tunnel TUN_PRISMA_SC
show routing protocol bgp peer
show routing protocol bgp rib-out peer SC_PRIMARY
show routing route type bgp`
        }
      ],
      comparisonTable: {
        title: 'Prisma Access Connectivity Objects in Strata Cloud Manager',
        headers: ['Object', 'Primary Purpose', 'Inspection / Licensing', 'Routing Behavior'],
        rows: [
          ['Service Connection (SC)', 'Connect HQ/DC apps to Prisma Access', 'No bandwidth license; internal app access', 'eBGP/static to HQ; advertises DC prefixes to MU/RN'],
          ['Remote Network (RN)', 'Connect branch offices/SD-WAN', 'Licensed by Mbps aggregate pool', 'eBGP/static; full internet & east-west security'],
          ['Mobile Users (MU)', 'Remote laptops via GlobalProtect', 'Licensed per user; regional SPN pools', 'Routes internal traffic via SC; internet via SPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Mobile Users connect to GlobalProtect in Prisma Access and reach the internet, but cannot reach internal HQ apps behind the Service Connection',
          causes: [
            'BGP peering between Prisma Access Service Connection and HQ firewall is Down, or HQ firewall is not advertising the internal application prefix.',
            'On-prem firewall lacks a return route for the Prisma Access Mobile User IP pool (`tunnel.50`), or Security Policy drops traffic from the Prisma Access zone.'
          ],
          resolution: [
            'Check `show routing protocol bgp peer` on the HQ firewall and verify Prisma Access SC status in SCM (`Monitor > Prisma Access > Service Connections`).',
            'Confirm the Mobile User IP pool is present in `show routing route` on the HQ firewall pointing to `tunnel.50`.'
          ]
        },
        {
          symptom: 'SCM Commit & Push fails with Variable/Snippet resolution error on a subset of Remote Networks',
          causes: [
            'A Snippet referenced a `$variable` that has no assigned value at the target Remote Network Folder/Device level.',
            'Duplicate IPsec Proxy ID or overlapping tunnel subnet across two Remote Network sites.'
          ],
          resolution: [
            'Inspect the SCM Push error details to identify the exact missing variable name and Folder path.',
            'Populate the variable override at the site Folder level and re-run `Commit` + `Push` to the pilot scope first.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What is the architectural difference between a Prisma Access Service Connection and a Remote Network?',
          a: 'A Service Connection links corporate data centers or cloud VPCs to Prisma Access so Mobile Users and Remote Networks can reach private internal applications; it does not consume Remote Network bandwidth licenses and is not meant for direct internet egress. A Remote Network connects branch offices/sites to Prisma Access for full internet, SaaS, and east-west security inspection.',
          difficulty: 'Senior'
        },
        {
          q: 'Why must the Prisma Access Mobile User IP pool never overlap with on-premises subnets?',
          a: 'Mobile User IP pools are dynamically carved across global Security Processing Nodes (SPNs) and advertised to HQ via Service Connection BGP. Any overlap with on-prem RFC 1918 space causes asymmetric routing, BGP route rejection, or blackholed return traffic for remote workers.',
          difficulty: 'Senior'
        },
        {
          q: 'How does Strata Cloud Manager (SCM) reduce policy sprawl compared to legacy Panorama Device Groups?',
          a: 'SCM uses a single unified Folder hierarchy combined with modular Snippets and `$variables`. Security teams attach a standardized Snippet (e.g., Baseline Threat Prevention or SaaS Control) to multiple Folders without duplicating rules, while site-specific IPs/ASNs resolve dynamically via Variables.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse HQ-to-SASE Service Connection Tunnel & BGP Verification',
        objectives: [
          'Configure an isolated PAN-OS tunnel interface (`tunnel.50`) and eBGP peer mimicking a Prisma Access Service Connection.',
          'Verify simulated Mobile User pool reachability and deterministic rollback.'
        ],
        steps: [
          'Configure `tunnel.50` (`169.254.50.2/30`) and eBGP peer `65500` on an isolated lab firewall.',
          'Verify BGP state reaches `Established` and confirm `show routing protocol bgp rib-out` advertises only the intended lab DC prefix (`198.51.100.0/24`).',
          'Simulate a policy/route fault by withdrawing the return route for the Mobile User pool (`172.31.0.0/16`) and observe traffic failure.',
          'Restore the saved snapshot config and confirm bidirectional reachability.'
        ]
      },
      references: [
        {
          label: 'Palo Alto Networks Strata Cloud Manager Documentation',
          url: 'https://docs.paloaltonetworks.com/strata-cloud-manager'
        },
        {
          label: 'Prisma Access Service Connections & Remote Networks Guide',
          url: 'https://docs.paloaltonetworks.com/prisma-access/administration/prisma-access-overview'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. GlobalProtect HIP Checks, SAML IdP Token Lifetimes & Split-Tunnel DNS
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    {
      id: 'advanced-nat-vpn-ha',
      name: 'Advanced NAT, IPsec/GlobalProtect & Active/Active HA',
      summary: 'NAT oversubscription, route-based IPsec, GlobalProtect HIP/SAML/Split-DNS engineering, and Active/Active HA.'
    },
    {
      id: 'pan-gp-hip-saml',
      title: 'GlobalProtect HIP Checks, SAML IdP Token Lifetimes & Split-Tunnel DNS',
      level: 'Senior',
      studyTime: '2.5 hrs',
      tags: ['GlobalProtect', 'HIP', 'SAML 2.0', 'Auth Cookie', 'Split-Tunnel', 'Split-DNS', 'PAN-OS 11.2/12.1'],
      overview: 'Enterprise GlobalProtect deployments rely on SAML 2.0 SSO (Okta, Entra ID, Ping) for authentication, Host Information Profiles (HIP) for endpoint posture enforcement, and Split-Tunneling + Split-DNS for scalable performance. Misaligned SAML assertion/cookie lifetimes, stale HIP reports, or DNS leaks break user connectivity and create silent security bypasses.',
      keyConcepts: [
        {
          term: 'SAML 2.0 Portal vs Gateway Authentication & Auth Cookies',
          detail: 'To avoid prompting users twice (once at Portal, once at Gateway), GlobalProtect Portal issues an encrypted Authentication Cookie after SAML login, which the Gateway accepts seamlessly until Cookie Lifetime expires.'
        },
        {
          term: 'SAML IdP Token & Clock Skew Sensitivity',
          detail: 'SAML Assertions carry `NotBefore` and `NotOnOrAfter` timestamps. NTP skew (>60–180s) between the firewall and IdP causes immediate SAML validation rejection.'
        },
        {
          term: 'HIP Objects & HIP Profiles',
          detail: 'GlobalProtect agent collects endpoint posture (OS patch level, disk encryption, EDR running, domain-joined) and sends HIP reports to the Gateway. Security Policies match HIP Profiles dynamically.'
        },
        {
          term: 'Split-Tunneling (Include/Exclude Routes & App/Domain)',
          detail: 'Include routes steer corporate prefixes into the tunnel; Exclude routes/apps/domains (e.g., Zoom/Webex media or M365) bypass the VPN tunnel directly via the local ISP.'
        },
        {
          term: 'Split-DNS & DNS Suffix Routing',
          detail: 'Configures the virtual GP adapter with internal DNS servers and specific internal domains (`corp.local`) while sending public DNS queries to the user local ISP resolver—preventing DNS leaks for internal apps.'
        }
      ],
      architectureDetails: [
        'Portal-to-Gateway Cookie Flow: Portal authenticates via SAML 2.0 -> Portal generates Auth Override Cookie (signed by a shared Portal/Gateway certificate) -> GP Client presents Cookie to Gateway -> Gateway skips SAML prompt. If the Cookie Certificate differs between Portal and Gateway, or Gateway Cookie Lifetime is shorter than user shift, users get double-prompted or stuck in SAML loops.',
        'HIP Collection vs Enforcement: In `GlobalProtect > Gateways > Agent > HIP Notification`, you can display remediation warnings before enforcing a blocking HIP Profile in Security Policy. Always verify HIP report intervals (default 60 minutes) and `HIP Match` logs before blocking.',
        'Split-Tunnel Exclude Video/SaaS Caution: Excluding domains (`*.zoom.us`) requires DNS-based split tunneling (PAN-OS inspects DNS responses on the GP client) and consumes a small client-side route table budget; never exclude broad wildcard TLDs (`*.com`).',
        'Precondition & Risk Warning: Changing SAML IdP certificates or Portal Authentication Override Cookie settings during business hours can force all active remote users to re-authenticate simultaneously, causing an IdP/Gateway login storm.',
        'Deterministic Rollback: Keep the previous SAML Server Profile and Auth Cookie certificate archived in PAN-OS config; if a new IdP metadata import breaks SAML, revert the Authentication Profile on the Portal/Gateway and commit.'
      ],
      cliConfigs: [
        {
          title: 'GlobalProtect Portal/Gateway Auth Cookie, HIP & SAML Verification',
          platform: 'PAN-OS Operational CLI (11.2 / 12.1)',
          code: `show global-protect-gateway current-user
show global-protect-gateway statistics
show user ip-user-mapping all type GP
show user hip-report-info
debug authentication on
less mp-log authd.log`
        },
        {
          title: 'Verify NTP Sync & SAML Certificate Expiration',
          platform: 'PAN-OS Operational CLI',
          code: `show ntp
show clock
show certificate
test authentication authentication-profile SAML_GP_PROFILE username testuser@corp.local`
        }
      ],
      troubleshooting: [
        {
          symptom: 'Users authenticate via SAML at the GlobalProtect Portal, then immediately get a second SAML prompt or fail at the Gateway',
          causes: [
            'Authentication Override Cookie is not enabled on both Portal and Gateway, or they use different Cookie Encryption Certificates.',
            'Portal and Gateway use different `Authentication Profile` user-attribute formats (e.g., `user@domain` vs `sAMAccountName`), causing username mismatch.'
          ],
          resolution: [
            'Verify both Portal Agent and Gateway Client Config have `Accept/Generate Cookie for Authentication Override` enabled with the exact same Certificate.',
            'Inspect `mp-log authd.log` for `cookie verification failed` or username format mismatches.'
          ]
        },
        {
          symptom: 'User has valid BitLocker/EDR installed, but Security Policy blocks access due to HIP Profile mismatch',
          causes: [
            'HIP report has not refreshed since the user fixed the compliance issue (60-minute default interval), or HIP Object vendor/version regex does not match the updated EDR version.',
            'HIP Data Collection is disabled on the Portal Agent App configuration.'
          ],
          resolution: [
            'Check `Monitor > Logs > HIP Match` and run `show user hip-report-info` on the Gateway to inspect the exact raw attributes reported by the endpoint.',
            'Trigger `Resubmit Host Profile` on the GP client or adjust the HIP Object version/operator match.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you eliminate double SAML prompts when a GlobalProtect Portal and multiple Gateways are deployed?',
          a: 'Enable Authentication Override on both the Portal (Generate Cookie) and Gateways (Accept Cookie) using a shared Certificate, and ensure the Portal and Gateways normalize usernames identically. The user completes SAML once at the Portal and presents the signed cookie to any Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can Split-Tunneling without Split-DNS break internal application access even when all RFC 1918 routes are included?',
          a: 'If the endpoint sends internal hostname queries (`erp.corp.local`) to its home ISP DNS server instead of the corporate DNS inside the tunnel, the ISP returns NXDOMAIN (or a public IP), so traffic never matches the internal VPN routes.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if an endpoint fails a HIP check mid-session—does PAN-OS drop existing TCP sessions immediately?',
          a: 'When a new HIP report updates the user/IP HIP profile in the dataplane, PAN-OS re-evaluates existing sessions if `Rematch all sessions on config/HIP change` is enabled (default behavior for policy changes/dynamic updates); otherwise, new sessions match the updated deny/quarantine rule while existing sessions may persist until cleared.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate GlobalProtect HIP Match & Auth Cookie Diagnostics',
        objectives: [
          'Inspect simulated GP user mappings, HIP report attributes, and Portal/Gateway cookie settings.',
          'Diagnose a simulated SAML clock-skew or cookie-certificate mismatch.'
        ],
        steps: [
          'Verify NTP synchronization (`show ntp`) and SAML IdP certificate validity (`show certificate`) on the lab firewall.',
          'Connect a test GP client (or inspect lab GP session) and run `show global-protect-gateway current-user`.',
          'Inspect `show user hip-report-info` and match an attribute (e.g., OS version) in a test HIP Object.',
          'Confirm rollback readiness by keeping a fallback local/LDAP emergency admin profile separate from GP SAML.'
        ]
      },
      references: [
        {
          label: 'PAN-OS GlobalProtect SAML Authentication & Cookie Override Guide',
          url: 'https://docs.paloaltonetworks.com/globalprotect'
        },
        {
          label: 'PAN-OS GlobalProtect Host Information Profile (HIP) Configuration',
          url: 'https://docs.paloaltonetworks.com/globalprotect'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. PAN-OS Dataplane CPU, Packet Buffer & Descriptor Exhaustion Triage
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-troubleshooting-interview',
    {
      id: 'cli-diagnostics-interview-qa',
      name: 'Dataplane CLI Playbook & Senior Interview Masterclass',
      summary: 'Deep PAN-OS dataplane CPU, packet buffer, descriptor exhaustion triage, packet-diag captures, and senior interview masterclass.'
    },
    {
      id: 'pan-dp-resource-exhaustion',
      title: 'PAN-OS Dataplane CPU, Packet Buffer & Descriptor Exhaustion Triage',
      level: 'Principal',
      studyTime: '3 hrs',
      tags: ['Dataplane CPU', 'Packet Buffer', 'Packet Descriptors', 'Flow Lookup', 'Content-ID', 'PAN-OS 11.2/12.1'],
      overview: 'When a Palo Alto NGFW drops packets despite moderate average throughput, the culprit is almost always dataplane (DP) CPU core saturation (often single-core elephant flows), Packet Buffer exhaustion, or Packet Descriptor exhaustion. Principal engineers must separate these three failure modes using sub-second `resource-monitor` and `show counter global` telemetry without destabilizing production.',
      keyConcepts: [
        {
          term: 'Dataplane CPU (Flow Lookup / Slowpath / Content-ID)',
          detail: 'DP cores process packet ingress, session setup (slowpath), App-ID/CTD/SSL decryption, and egress. A single high-rate encrypted or elephant flow pins to one DP core and can hit 100% on that core while aggregate DP CPU looks like 25%.'
        },
        {
          term: 'Packet Buffers vs Packet Descriptors',
          detail: 'Packet Buffers hold the actual packet payload bytes in DP memory (exhausted by microbursts, slow egress interfaces, or TCP retransmissions). Packet Descriptors are metadata pointers tracking queued/in-flight packets (exhausted by high PPS small-packet floods or SYN/UDP floods).'
        },
        {
          term: 'Packet Buffer Protection (PBP)',
          detail: 'Monitors DP packet buffer utilization; when thresholds (Alert -> Activate -> Block) trigger, PAN-OS drops new sessions or offending zone/IP flows to prevent global dataplane starvation.'
        },
        {
          term: 'Session Offload (Hardware / FPGA)',
          detail: 'On hardware appliances (PA-3400/5400/7000), established non-decrypted/non-CTD sessions offload to hardware/FPGA, freeing DP CPU cores. Disabling offload or forcing heavy Content-ID/SSL decrypt keeps packets on DP CPU.'
        },
        {
          term: 'Global Counter Deltas (`filter delta yes`)',
          detail: 'Cumulative counters mislead during triage; always clear or use `show counter global filter delta yes` across a 5–10 second window to isolate active drops (`flow_rcv_dot1q_tag_err`, `pkt_alloc_err`, `dp_ring_full`).'
        }
      ],
      architectureDetails: [
        '5-Minute SNMP Averages Hide Microbursts: A 10-second backup burst or DDoS spike can saturate Packet Buffers (hitting 85–100%) and drop voice/ERP packets while `show running resource-monitor minute` averages out to 20%. Always inspect `show running resource-monitor second last 60`.',
        'Descriptor vs Buffer Signature: High PPS of 64-byte packets (e.g., DNS/NTP amplification or small-packet SYN flood) exhausts Packet Descriptors (`packet descriptor` > 80%) before Packet Buffers fill. Conversely, large 1500-byte TCP bursts hitting a congested 1G egress interface exhaust Packet Buffers first.',
        'Single-Core DP Bottleneck: Inspect per-core DP CPU (`show running resource-monitor second last 10` shows individual `dp0` core rows). If Core 3 is at 99% while Cores 0–2 are at 15%, look for a single elephant flow (e.g., large IPsec/GRE tunnel or un-offloaded backup stream) hashing to Core 3.',
        'Precondition & Risk Warning: Never run `debug dataplane packet-diag set capture` without a strict IP/port filter (`debug dataplane packet-diag set filter`) on a busy production firewall—unfiltered captures and `log` features consume extra DP CPU and can worsen an active exhaustion event.',
        'Deterministic Rollback: If a newly enabled SSL Decryption rule or heavy Security Profile (WildFire/Vulnerability/File Blocking) pushed DP CPU into exhaustion, disable or scope down that specific Security/Decryption rule and commit; avoid disabling Zone Protection or Packet Buffer Protection globally during an active flood.'
      ],
      cliConfigs: [
        {
          title: 'Non-Intrusive Dataplane CPU, Buffer & Descriptor Triage Commands',
          platform: 'PAN-OS Operational CLI (11.2 / 12.1)',
          code: `# 1. Check 1-second vs 1-minute DP CPU, Packet Buffer & Descriptor utilization
show running resource-monitor second last 30
show running resource-monitor minute last 15

# 2. Check Packet Buffer Protection status and top offending sessions/IPs
show running packet-buffer-protection
show session info

# 3. Isolate active dataplane drop counters (run twice for delta)
show counter global filter delta yes severity drop`
        },
        {
          title: 'Targeted Flow-Basic Counter & Session Offload Inspection',
          platform: 'PAN-OS Operational CLI',
          code: `# Check session offload and top elephant sessions
show session all filter state active
show session id <SESSION_ID>

# Verify interface ring / hardware drops
show system state filter sys.s1.p*`
        }
      ],
      troubleshooting: [
        {
          symptom: 'Users report intermittent packet loss and latency spikes, yet 5-minute CPU graphs show <35% utilization',
          causes: [
            'Sub-minute microbursts saturated Packet Buffers or Packet Descriptors and recovered before the 5-minute SNMP poll.',
            'Single-core DP CPU hit 100% due to one un-offloaded elephant flow (e.g., large SSL-decrypted backup) while other DP cores sat idle.'
          ],
          resolution: [
            'Run `show running resource-monitor second last 60` during the window to inspect per-core CPU, `packet buffer`, and `packet descriptor` peaks.',
            'Correlate peak timestamps with `show counter global filter delta yes severity drop` and `show session info` to identify the offending flow or egress bottleneck.'
          ]
        },
        {
          symptom: 'New sessions fail with `pkt_alloc_err` or Packet Buffer Protection triggers `Block` state',
          causes: [
            'DDoS/flood or misbehaving internal scanner holding thousands of half-open sessions and consuming DP buffers/descriptors.',
            'Asymmetric or congested egress interface backing up DP transmit queues.'
          ],
          resolution: [
            'Run `show running packet-buffer-protection` to identify the top buffer-consuming source IP/zone.',
            'Verify Zone Protection (SYN flood RED/SYN Cookies) is active on untrusted ingress zones and rate-limit or block the offending source.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you distinguish Packet Buffer exhaustion from Packet Descriptor exhaustion in PAN-OS?',
          a: 'Packet Buffers store packet payload bytes, so large-packet bursts hitting a slow egress link or TCP retransmission queues fill Packet Buffers first. Packet Descriptors are fixed-size metadata pointers per packet, so high-PPS small-packet floods (e.g., 64-byte UDP/SYN floods) exhaust Packet Descriptors before Packet Buffers reach high utilization.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can aggregate Dataplane CPU read 30% while traffic is actively dropping?',
          a: 'A single high-throughput flow (such as an un-offloaded IPsec tunnel or SSL-decrypted replication stream) hashes to one DP CPU core. That single core can hit 100% and drop packets while the remaining DP cores remain lightly loaded, making the chassis average appear low.',
          difficulty: 'Senior'
        },
        {
          q: 'Why is `show counter global filter delta yes` preferred over plain `show counter global` during an incident?',
          a: 'Plain `show counter global` prints cumulative counters since last reboot, making old historical drops indistinguishable from the current outage. Adding `filter delta yes` shows only counters that incremented since the previous run, isolating active drop reasons immediately.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Correlate Resource-Monitor Second Snapshots with Global Drop Deltas',
        objectives: [
          'Read and interpret `show running resource-monitor second last 30` across DP cores, buffers, and descriptors.',
          'Practice safe delta counter collection (`show counter global filter delta yes severity drop`) without enabling unfiltered packet captures.'
        ],
        steps: [
          'Run `show running resource-monitor second last 30` on a lab PAN-OS firewall and record baseline DP CPU, `packet buffer`, and `packet descriptor` percentages.',
          'Run `show counter global filter delta yes severity drop` twice, 10 seconds apart, to establish a clean zero-delta baseline.',
          'Generate a controlled, authorized test stream (e.g., `iperf3` or `curl` loop) and observe per-core DP CPU vs aggregate CPU.',
          'Document the exact rollback steps if a test Security Profile or Decryption rule spikes DP CPU above 80%.'
        ]
      },
      references: [
        {
          label: 'PAN-OS Packet Buffer Protection Documentation',
          url: 'https://docs.paloaltonetworks.com/ngfw/administration/zone-protection-and-dos-protection/zone-defense/packet-buffer-protection'
        },
        {
          label: 'PAN-OS Dataplane CPU & Resource Monitoring CLI Reference',
          url: 'https://docs.paloaltonetworks.com/ngfw/pan-os-cli-quick-start/get-started-with-the-cli'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. PAN-OS Expedition Migration & Firewall Hardware Refresh Rollback
  // ---------------------------------------------------------------------------
  addTopic(
    'panos-networking-ha',
    {
      id: 'migration-hw-refresh',
      name: 'PAN-OS Expedition Migration & Hardware Refresh Engineering',
      summary: 'Cross-vendor and hardware refresh migrations using Palo Alto Expedition, App-ID/NAT validation, licensing parity, and deterministic rollback.'
    },
    {
      id: 'pan-expedition-hw-refresh',
      title: 'PAN-OS Migration (Post-Expedition EOL), Policy Optimizer & Hardware Refresh Rollback',
      level: 'Senior',
      studyTime: '2.5 hrs',
      tags: ['Migration', 'Expedition EOL', 'Policy Optimizer', 'Hardware Refresh', 'App-ID', 'Device State', 'Rollback', 'PAN-OS 11.1/11.2'],
      overview: 'Palo Alto Expedition (1.x/2.x) reached End of Life (EOL) in January 2025. Modern 2026–2027 migrations from legacy firewalls (Cisco ASA/FTD, Check Point, FortiGate) or hardware refreshes (PA-3200/5200 to PA-3400/5400) rely on structured XML/API or Strata Cloud Manager migration workflows, native Policy Optimizer App-ID conversion, Master Key parity, and deterministic physical/logical rollback.',
      keyConcepts: [
        {
          term: 'Migration Tooling After Expedition EOL (Jan 2025)',
          detail: 'Palo Alto Expedition 1.x/2.x are retired and TAC-unsupported as of January 2025. Current migrations use validated API/XML object normalization (or Palo Alto Professional Services / Strata Cloud Manager CLARA for cloud firewall policies) paired with native PAN-OS/Panorama Policy Optimizer.'
        },
        {
          term: 'Port-Based Rules to App-ID Transition',
          detail: 'Migrated rules start as port/service-based (`application: any`, `service: TCP/443`). Never flip hundreds of rules to strict `application-default` on cutover night without running Policy Optimizer shadow-log analysis first.'
        },
        {
          term: 'Hardware Refresh Interface & Master Key Parity',
          detail: 'Moving from PA-3200 to PA-3400 changes interface naming/SFP+ density and requires matching Master Key (`request system master-key`) before importing encrypted Device State or Panorama templates.'
        },
        {
          term: 'Dynamic Updates & Content Version Alignment',
          detail: 'Target hardware must run equal or newer Apps & Threats / Antivirus / WildFire content versions before importing XML/Device State, or commit fails on unknown App-IDs/Threat IDs.'
        },
        {
          term: 'Staged Cutover & Deterministic Rollback',
          detail: 'Keep old hardware powered on with interfaces shut down (or upstream switch ports disabled) during the maintenance window so rollback is a single cable/port-channel flip rather than an emergency XML rebuild.'
        }
      ],
      architectureDetails: [
        'Pre-Import Config Hygiene: Before importing migrated XML or Device State onto Panorama/PAN-OS, remove unused/shadowed objects, deduplicate address groups, and verify NAT rule ordering—because legacy vendors (like ASA object NAT vs twice-NAT) evaluate NAT differently from PAN-OS first-match NAT policy.',
        'Hardware Refresh via Panorama vs Standalone Device State: If Panorama-managed, build a new Template Stack for the new hardware model (e.g., `PA-5410`), clone the Device Group, and pre-stage the new firewalls on a bench. If standalone, export `Device State` (includes local certs/keys + running config), remap physical interface/HA bindings in XML, and import.',
        'Master Key Trap: If the replacement firewall has a different Master Key than the source firewall, encrypted passwords (IPsec PSKs, BGP MD5, RADIUS secrets, private keys) will fail to decrypt after XML import. Always align the Master Key or re-enter secrets before cutover.',
        'Precondition & Risk Warning: Never decommission or wipe the legacy firewall during the cutover window, and never perform an in-place PAN-OS major version jump + hardware swap simultaneously without bench-testing `commit validate` on the target hardware.',
        'Deterministic Rollback: 1) Shut down dataplane ports on the new firewall (or disable its switch-side port-channels); 2) Re-enable the legacy firewall switch ports; 3) Clear ARP/MAC tables on adjacent core switches (`clear arp`, `clear mac address-table`) and verify BGP/IPsec reconvergence.'
      ],
      cliConfigs: [
        {
          title: 'Pre-Cutover Hardware Refresh Validation & Master Key Alignment',
          platform: 'PAN-OS Operational / Configure CLI',
          code: `# 1. Verify software, content versions & hardware interface readiness on new chassis
show system info
show interface hardware
request content upgrade check

# 2. Align Master Key (if migrating encrypted secrets via XML/Device State)
request system master-key-set new-master-key <KEY>

# 3. Validate imported candidate config before cutover
configure
commit validate
exit`
        },
        {
          title: 'Cutover & Rollback Verification Checklist Commands',
          platform: 'PAN-OS Operational CLI',
          code: `show high-availability state
show routing route
show routing protocol bgp peer
show vpn ike-sa
show session all filter count yes`
        }
      ],
      troubleshooting: [
        {
          symptom: 'Commit fails on the replacement PA-3400/5400 after importing Device State or migrated XML',
          causes: [
            'Target firewall has older Apps & Threats content version than the source config, causing `unknown application` errors.',
            'Interface names (e.g., `ethernet1/21` on old chassis vs 16-port new chassis) or Master Key mismatch.'
          ],
          resolution: [
            'Download and install the latest Apps & Threats dynamic update on the replacement firewall via MGT before importing config.',
            'Remap interface references in XML and run `commit validate` on the staging bench prior to the maintenance window.'
          ]
        },
        {
          symptom: 'Cutover completes and BGP establishes, but IPsec tunnels or RADIUS authentication fail on the new hardware',
          causes: [
            'Master Key mismatch corrupted imported IPsec Pre-Shared Keys and RADIUS/TACACS+ secrets.',
            'ISP/peer ARP cache still points to the legacy firewall MAC address (missing gratuitous ARP or virtual MAC).'
          ],
          resolution: [
            'Re-enter the affected IPsec PSK / RADIUS secret or align the Master Key and re-commit.',
            'Send gratuitous ARP (`test arp gratuitous ...`) or clear ARP on the upstream router/switch.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why should you keep migrated rules port-based initially before forcing strict App-ID on cutover night (and why is Expedition no longer the recommended path)?',
          a: 'Legacy firewalls do not distinguish sub-applications (e.g., `ssl` vs `web-browsing` vs `ms-office365`), so forcing strict `application-default` blindly breaks undocumented enterprise apps. Furthermore, Palo Alto Expedition reached End of Life (EOL) in January 2025. Import clean port-based rules first, observe production traffic logs, and transition to App-ID natively via PAN-OS/Panorama Policy Optimizer.',
          difficulty: 'Senior'
        },
        {
          q: 'What happens if you import a PAN-OS XML configuration onto a new firewall with a different Master Key?',
          a: 'All encrypted secrets (IPsec PSKs, BGP MD5 keys, RADIUS/LDAP bind passwords, private key passphrases) fail to decrypt on the target firewall, silently breaking VPNs and authentication even if the commit succeeds.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you design a 15-minute deterministic rollback for a core firewall hardware refresh?',
          a: 'Pre-stage and `commit validate` the new HA pair offline on the bench, keep the legacy HA pair powered and connected to dedicated switch ports, and migrate via switch port-channel/VLAN enable-disable. If acceptance tests fail, disable the new firewall switch ports, re-enable the legacy ports, and flush upstream ARP/MAC tables.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Rehearse Config Export, Content Parity Check & Commit Validate',
        objectives: [
          'Verify PAN-OS content/software parity and run `commit validate` on a staged candidate configuration.',
          'Practice a deterministic rollback by reverting to a saved named configuration snapshot.'
        ],
        steps: [
          'Save a baseline snapshot (`save config to baseline-pre-refresh.xml`) on the lab firewall.',
          'Inspect `show system info` to record PAN-OS version, App-ID version, and Threat version.',
          'Import a sanitized lab XML snippet (or add a staged test rule/interface) and run `commit validate` to catch schema/reference errors without activating.',
          'Load `baseline-pre-refresh.xml` and commit to confirm clean deterministic rollback.'
        ]
      },
      references: [
        {
          label: 'Palo Alto Networks Expedition Migration Tool Documentation',
          url: 'https://docs.paloaltonetworks.com/strata-cloud-manager'
        },
        {
          label: 'PAN-OS Upgrade & Hardware Migration Best Practices',
          url: 'https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-upgrade'
        }
      ]
    }
  );
})();
