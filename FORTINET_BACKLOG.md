# Fortinet backlog · 16 December 2026

Generated with `node fortinet-test.cjs --report`. The comparison point is 6fac746. HTTP success refers to the current access check for each URL, including older links. It does not validate every claim or command.

|Measure|Checkpoint|Current|
|---|---:|---:|
|categories|6|24|
|subcategories|8|32|
|topics|22|113|
|questions|41|351|
|incidents|22|146|
|blocks|37|338|
|withConfigStanza|6|50|
|exercises|22|113|
|applianceExtensions|0|52|
|designs|2|40|
|panels|0|5|
|minutes|1980|5776.5|
|cardHours|51|103|
|urls|19|120|
|http200|19|120|
|pl|7|113|
|uk|7|113|

Blocks include GUI workflows, synthetic inputs and verification plans. withConfigStanza counts blocks with a line starting with config. The hours card rounds the core study times. Exercises include simulations and architecture work. Optional appliance extensions add 60–120 minutes each. Six Python fixtures have automated run evidence. No appliances were used.

## Remaining acceptance work

- Verify all fragments against the exact CLI, hardware and entitlement combinations on disposable licensed systems. Check output and cleanup for all 28 diagnostic procedures. Run the three designs against distinct failure domains.
- Verify the independent hands-on builds on isolated equipment. Keep practical GUI procedures separate from executable CLI counts.
- Extend incident-specific negative tests, output transcripts and prevention notes. Complete the expanded interview rubric for each prompt and editorial review of overlapping concepts.
- Finish PL and UK technical overlays. Keep English CLI and code identical. Test Ansible and Terraform with reviewed dependencies.
- Review the model-specific recommended patch, PSIRT, support lifecycle, versions and certification details again before deployment or booking.

## Additional verification · researched concepts, live work pending

- [ ] FortiManager and FortiAnalyzer API integration against licensed test instances · no execution evidence yet
- [ ] Encrypted backup scheduling and live recovery automation · no execution evidence yet
- [ ] Switch-interface conversion with loopback management · no execution evidence yet
- [ ] Zone migration and IPv6 neighbor evidence · no execution evidence yet
- [ ] VIP groups and double NAT across SD-WAN · no execution evidence yet
- [ ] AS-path, community and redistribution loop policy · no execution evidence yet
- [ ] Virtual cluster failure domains · no execution evidence yet
- [ ] FortiGuard contract validation · no execution evidence yet
- [ ] OT protocol trace interpretation on sanitized captures · no execution evidence yet
- [ ] SASE entitlement and CASB policy verification · no execution evidence yet

## Implemented register

Each row has passed static validation. Browser checks run separately. Source titles and HTTP results are in fortinet-links.txt. Appliance commands require independent review.

|Topic ID|Lesson|Source access|Run evidence|Remaining work|
|---|---|---|---|---|
|fortios-spu-np7-offload|FortiOS 7.4/7.6 Architecture & SPU/NP7 Hardware Offloading|1 HTTP 200|No execution claim|validate lab and release|
|fortios-policy-inspection-ztna|Firewall Policies, Flow vs Proxy Inspection, SSL & ZTNA|3 HTTP 200|No execution claim|validate lab and release|
|forti-ot-iec62443-nis2|FortiGate OT / IEC 62443 / NIS2 Zero-Trust Segmentation, Virtual Patching & Audit|2 HTTP 200|No execution claim|validate lab and release|
|forti-b3-ztna-agentless-vs-ikev2|Remote Access Architecture Matrix: IKEv2 TCP/443 vs ZTNA Access Proxy vs Agentless VPN vs FortiSASE|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-np7-proxy-flow-2gb-limits|FortiOS 7.4/7.6 Flow vs Proxy Inspection Matrix, 2 GB RAM Deprecations & NP7 Offload Counters|4 HTTP 200|No execution claim|validate lab and release|
|fortinet-sdwan-advpn2|Fortinet SD-WAN (SLA Probes, Rules) & ADVPN 2.0 Dynamic Shortcuts|1 HTTP 200|No execution claim|validate lab and release|
|forti-advpn2-loopback|FortiOS 7.4/7.6 ADVPN 2.0 on Loopback & BGP-per-Overlay Design, NP7 Offload & Licensing Caveats|2 HTTP 200|No execution claim|validate lab and release|
|ipsec-remote-access-fortios76|IPsec Site-to-Site & Remote Access (FortiOS 7.6 SSL-VPN Deprecation)|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-sslvpn-ikev2-tcp443-migration|FortiOS 7.6.3+ SSL VPN Tunnel Mode Removal & Dial-Up IKEv2 over TCP/443 Migration|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-forticlient-ems-ikev2-rollout|FortiClient 7.4.4+ & EMS Rollout: IKEv1 Removal, Entra/Okta SAML + Cert Auth & Ring Rollback|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-sdwan-active-passive-sla|SD-WAN Performance SLA Engineering: Active vs Passive Probes, Hysteresis, `sla-fail-log-period` & `preserve-session-route`|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-sdwan-app-steering-dns-isdb|SD-WAN Application & ISDB Steering: First-Packet `app-id` Cache, DNS Snooping & Implicit Rule Fallback|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-advpn2-brownout-asymmetry|ADVPN 2.0 Brownout Convergence, BGP Community Pinning & Asymmetric Return Recovery|4 HTTP 200|No execution claim|validate lab and release|
|fortinet-fgcp-ha|FGCP High Availability: A/P, A/A, Election, Session Pickup & Split-Brain|2 HTTP 200|No execution claim|validate lab and release|
|fortimanager-fortianalyzer|Centralized Management: FortiManager ADOMs & FortiAnalyzer|2 HTTP 200|No execution claim|validate lab and release|
|fortigate-cli-troubleshooting|FortiGate CLI Troubleshooting & Senior Interview Playbook|2 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fgcp-upgrade-maintenance-deep|FGCP HA Uninterruptible Firmware Upgrades: Sequence, Session Pickup, OOB Mgmt & Abort Timing|4 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fgcp-splitbrain-debug|FGCP Split-Brain Triage: Heartbeat Loss, Override Flapping, Virtual-MAC Storms & `dump-by` Debug|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fgsp-vs-virtual-clustering|FGSP Session Sync Across Routed DCs vs Virtual Clustering Multi-VDOM Load Sharing|3 HTTP 200|No execution claim|validate lab and release|
|forti-central-snat|Central SNAT and source identity|1 HTTP 200|No execution claim|validate lab and release|
|forti-vip-publish|VIP port forwarding and server return paths|1 HTTP 200|No execution claim|validate lab and release|
|forti-vdom-path|Inter-VDOM service handoff|1 HTTP 200|No execution claim|validate lab and release|
|fg-fgcp-udp|FGCP pickup for mixed TCP and UDP workloads|1 HTTP 200|No execution claim|validate lab and release|
|fg-debug-fastpath|Explain an empty debug flow on an accelerated session|1 HTTP 200|No execution claim|validate lab and release|
|fg-sla-return|Coordinate SD-WAN egress and BGP return preference|1 HTTP 200|No execution claim|validate lab and release|
|fg-ipsec-rekey|Diagnose a single subnet lost at IPsec rekey|1 HTTP 200|No execution claim|validate lab and release|
|fg-api-vdom|Keep an incomplete VDOM inventory from triggering deletions|1 HTTP 200|Offline Python passed|live scope review|
|fg-route-leak|Prove an outbound BGP allow list blocks more specifics|1 HTTP 200|No execution claim|validate lab and release|
|fm-revision-drift|Reconcile an emergency rule without losing a concurrent edit|1 HTTP 200|No execution claim|validate lab and release|
|fm-object-conflict|Resolve an imported object name collision across factories|1 HTTP 200|No execution claim|validate lab and release|
|fm-interface-map|Prove normalized interface mappings before a hardware refresh|1 HTTP 200|No execution claim|validate lab and release|
|fm-adom-restore|Choose a recovery scope after a shared object regression|1 HTTP 200|No execution claim|validate lab and release|
|fm-workspace-lock|Resolve concurrent policy ownership without discarding changes|1 HTTP 200|No execution claim|validate lab and release|
|fm-install-scope|Separate device routing changes from policy installation|1 HTTP 200|No execution claim|validate lab and release|
|ft-size|Select hardware and prove capacity under failure|1 HTTP 200|No execution claim|validate lab and release|
|ft-trial|Build an isolated FortiGate-VM range|1 HTTP 200|No execution claim|validate lab and release|
|ft-admin|Stage management access without locking out operators|1 HTTP 200|No execution claim|validate lab and release|
|ft-relay|Trace VLAN tagging and DHCP relay across a routed core|2 HTTP 200|No execution claim|validate lab and release|
|ft-clock|Recover the monitoring timeline before correlating incidents|2 HTTP 200|No execution claim|validate lab and release|
|ft-cpu|Distinguish a busy inspection worker from link saturation|1 HTTP 200|No execution claim|validate lab and release|
|ft-memory|Conserve mode and recovery hysteresis|1 HTTP 200|No execution claim|validate lab and release|
|ft-upgrade|Gate a fleet upgrade by model, dependencies and rollback time|6 HTTP 200|Offline Python passed|live scope review|
|ft-tls|Separate CA trust, pinning and inspection exclusions|2 HTTP 200|No execution claim|validate lab and release|
|ft-content|Prove file, DLP and sandbox coverage independently|1 HTTP 200|No execution claim|validate lab and release|
|ft-ratings|Diagnose DNS filtering versus web categorization|2 HTTP 200|No execution claim|validate lab and release|
|ft-ips|Resolve a signature regression with bounded exceptions|2 HTTP 200|No execution claim|validate lab and release|
|ft-spa|Trace FortiSASE private access and stale endpoint posture|1 HTTP 200|No execution claim|validate lab and release|
|ft-azure|Restore symmetric Azure transit during HA movement|2 HTTP 200|No execution claim|validate lab and release|
|ft-aws|Trace a GWLB inspection chain across availability zones|1 HTTP 200|No execution claim|validate lab and release|
|ft-delta|Detect reordered policies in sanitized exports|1 HTTP 200|Offline Python passed|live scope review|
|ft-facts|Read address inventory with an explicit Ansible gate|1 HTTP 200|No execution claim|validate lab and release|
|ft-hcl|Review Terraform address ownership before adoption|1 HTTP 200|No execution claim|validate lab and release|
|ft-fabric|Contain duplicate Security Fabric actions|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-order|First-match segmentation • Find a shadowed exception|2 HTTP 200|No execution claim|validate lab and release|
|ft-r-ipv6|Dual-stack parity • IPv6 follows a different authorization path|2 HTTP 200|No execution claim|validate lab and release|
|ft-r-identity|FSSO • Reconcile identity, LDAP group and source mapping|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-local|Local-in policy • Separate device services from forwarding|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-isdb|Internet Service Database • Prove classification before shaping|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-session|Session helpers • Reconstruct DNS and negotiated service state|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-pool|SNAT pools • Size translated ports for concurrent clients|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-reflect|Hairpin VIP • Preserve symmetric return for an internal publisher|2 HTTP 200|No execution claim|validate lab and release|
|ft-r-overlap|Overlapping IPsec sites • Model double translation|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-exempt|Central NAT • Preserve VPN identity across dual Internet exits|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-ecmp|Dual ISP • Resolve distance, priority and ECMP|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-pbr|Policy routing • Restore return-path validity|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-ospf|OSPF over IPsec • Separate neighbor formation from failure detection|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-bgp|BGP • Bound redistribution and resolve next hops|2 HTTP 200|No execution claim|validate lab and release|
|ft-r-vrf|VRF boundaries • Audit a shared-service route leak|1 HTTP 200|No execution claim|validate lab and release|
|ft-r-pim|Multicast • Trace receiver joins and source RPF|1 HTTP 200|No execution claim|validate lab and release|
|ftw-ike|Negotiate IKEv2 across provider NAT|2 HTTP 200|No execution claim|validate lab and release|
|ftw-selectors|Translate Cisco crypto ACLs into interoperable Child SAs|1 HTTP 200|No execution claim|validate lab and release|
|ftw-cloud|Build redundant cloud VPN paths without losing return routes|1 HTTP 200|No execution claim|validate lab and release|
|ftw-advpn|Compare hub transit with ADVPN 2.0 shortcuts|1 HTTP 200|No execution claim|validate lab and release|
|ftw-mtu|Recover large transfers over an encrypted path|1 HTTP 200|No execution claim|validate lab and release|
|ftw-remote|Migrate FortiClient access before the 7.6.3 boundary|1 HTTP 200|No execution claim|validate lab and release|
|ftw-zones|Separate internet underlays from private overlay policy|1 HTTP 200|No execution claim|validate lab and release|
|ftw-brownout|Detect application brownouts without chasing a dead probe|1 HTTP 200|No execution claim|validate lab and release|
|ftw-quality|Choose the correct metric for collaboration traffic|1 HTTP 200|No execution claim|validate lab and release|
|ftw-cost|Keep a metered backup available without paying for normal traffic|1 HTTP 200|No execution claim|validate lab and release|
|ftw-distribution|Explain uneven session distribution on equal links|1 HTTP 200|No execution claim|validate lab and release|
|ftw-wan-wave|Migrate Cisco WAN branches using FortiManager deployment waves|1 HTTP 200|No execution claim|validate lab and release|
|ftw-election|Predict the FGCP primary after maintenance|2 HTTP 200|No execution claim|validate lab and release|
|ftw-heartbeat|Contain a suspected split brain without creating another outage|1 HTTP 200|No execution claim|validate lab and release|
|ftw-cluster-mode|Choose active-passive, active-active or virtual clustering|2 HTTP 200|No execution claim|validate lab and release|
|ftw-sync|Localize configuration drift without forcing synchronization|1 HTTP 200|No execution claim|validate lab and release|
|ftw-fgsp|Separate session sharing from cloud traffic steering|1 HTTP 200|No execution claim|validate lab and release|
|ftw-ha-release|Prove service continuity through an FGCP firmware upgrade|1 HTTP 200|No execution claim|validate lab and release|
|ftc-mgmt|Separate management traffic from tenant forwarding|1 HTTP 200|No execution claim|validate lab and release|
|ftc-quota|Budget a shared firewall for independent tenants|1 HTTP 200|No execution claim|validate lab and release|
|ftc-vlink|Trace one shared-service request across two VDOMs|1 HTTP 200|No execution claim|validate lab and release|
|ftc-adom|Register a branch without overwriting local intent|1 HTTP 200|No execution claim|validate lab and release|
|ftc-preview|Stop a bad package install at the per-device preview|2 HTTP 200|Offline Python passed|live scope review|
|ftc-workflow|Preserve ordered approval history during an urgent change|1 HTTP 200|No execution claim|validate lab and release|
|ftc-ztp|Resolve template precedence before zero-touch deployment|1 HTTP 200|No execution claim|validate lab and release|
|ftc-intake|Recover missing logs after a branch appliance replacement|1 HTTP 200|No execution claim|validate lab and release|
|ftc-storage|Size searchable and archived log retention separately|1 HTTP 200|No execution claim|validate lab and release|
|ftc-soc|Correlate traffic, security and event records before escalating|2 HTTP 200|Offline Python passed|live scope review|
|ftc-switch-owner|Translate an Aruba CX access block into managed FortiSwitch intent|1 HTTP 200|No execution claim|validate lab and release|
|ftc-mclag|Audit a dual-homed FortiLink topology before losing a peer|1 HTTP 200|No execution claim|validate lab and release|
|ftc-desk|Preserve voice and workstation admission on a shared edge port|1 HTTP 200|No execution claim|validate lab and release|
|ftc-ssid-path|Choose FortiAP forwarding for local staff and isolated guests|1 HTTP 200|No execution claim|validate lab and release|
|ftc-enterprise-roam|Test WPA3-Enterprise adoption against a mobile scanner fleet|1 HTTP 200|No execution claim|validate lab and release|
|ftc-ot-visibility|Build a passive industrial protocol baseline before enforcement|1 HTTP 200|No execution claim|validate lab and release|
|ftc-plant|Design a two-hall manufacturing plant with an industrial DMZ|1 HTTP 200|No execution claim|validate lab and release|
|ftc-plant-restore|Recover a manufacturing application after staged segmentation|1 HTTP 200|No execution claim|validate lab and release|
|ft-project-hq|Headquarters • Prove independent firewall and carrier recovery|1 HTTP 200|No execution claim|validate lab and release|
|ft-project-wan|International SD-WAN • Stage a regional rollout and survive path degradation|1 HTTP 200|Offline Python passed|live scope review|
|ft-project-plant|Manufacturing • Approve a controlled IT/OT maintenance window|1 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fmg-adom-upgrade-matrix|FortiManager 7.6 ADOM Upgrade Matrix: Mixed 7.0–7.6 Versions, Upgrade Order & Parse Readiness|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fmg-workspace-locking-install|FortiManager Workspace Locking, Install Preview Diffs & Policy Package Validation Gates|4 HTTP 200|No execution claim|validate lab and release|
|forti-b3-fmg-drift-revision-recovery|FortiManager Configuration Drift & Recovery: Retrieve vs Auto-Update, ADOM Revision Revert vs Local Restore|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-faz-ingestion-retention-sizing|FortiAnalyzer 7.6 Log Ingestion Sizing, Analytics vs Archive Curves & WAN-Outage OFTPS Queueing|3 HTTP 200|No execution claim|validate lab and release|
|forti-b3-faz-event-handlers-siem-soc|FortiAnalyzer 7.6 SOC Event Handlers, Correlation Filters, Playbooks & SIEM Syslog/CEF Forwarding|3 HTTP 200|No execution claim|validate lab and release|
